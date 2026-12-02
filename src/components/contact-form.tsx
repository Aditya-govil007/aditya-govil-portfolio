"use client";

import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import {
  contactFields, validateContact, validateContactField,
  type ContactErrors, type ContactResponse,
} from "@/lib/contact-fields";

type Submission = ContactResponse | { status: "idle" | "sending" };

export function ContactForm({ configured, email }: { configured: boolean; email: string }) {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submission, setSubmission] = useState<Submission>({ status: "idle" });
  const pending = useRef(false);
  const requestId = useRef<string | null>(null);
  const sending = submission.status === "sending";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current || !configured) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const values = {
      name: String(fields.get("name") ?? ""),
      email: String(fields.get("email") ?? ""),
      subject: String(fields.get("subject") ?? ""),
      message: String(fields.get("message") ?? ""),
    };
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    const firstInvalid = contactFields.find(({ name }) => nextErrors[name]);
    if (firstInvalid) {
      setSubmission({ status: "error", message: "Check the highlighted fields and try again." });
      const control = form.elements.namedItem(firstInvalid.name);
      if (control instanceof HTMLElement) control.focus();
      return;
    }

    pending.current = true;
    setSubmission({ status: "sending" });
    try {
      requestId.current ??= crypto.randomUUID();
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": requestId.current },
        body: JSON.stringify({ ...values, companyWebsite: fields.get("companyWebsite") }),
      });
      const result: ContactResponse = await response.json();
      if (response.ok && result.status === "sent") {
        form.reset();
        requestId.current = null;
        setSubmission(result);
      } else if (result.status === "error") {
        if (result.errors) setErrors(result.errors);
        setSubmission(result);
      } else {
        throw new Error("Unexpected response.");
      }
    } catch {
      setSubmission({
        status: "error",
        message: "I couldn’t confirm that your message was sent. Try again or email me directly.",
      });
    } finally {
      pending.current = false;
    }
  }

  return (
    <form className="panel contact-form" aria-labelledby="contact-form-title" noValidate onSubmit={handleSubmit}>
      <h3 id="contact-form-title">Send a message</h3>
      {!configured && (
        <p className="contact-form__availability" id="contact-form-availability">
          The contact form is offline for now. <a href={`mailto:${email}`}>Email me directly</a>.
        </p>
      )}

      <fieldset className="contact-form__fields" disabled={sending}>
        {contactFields.map((field) => {
          const id = `contact-${field.name}`;
          const error = errors[field.name];
          const controlProps = {
            id,
            name: field.name,
            autoComplete: field.autoComplete,
            maxLength: field.maxLength,
            required: true,
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? `${id}-error` : undefined,
            onBlur: (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
              const value = event.currentTarget.value;
              setErrors((current) => ({ ...current, [field.name]: validateContactField(field, value) }));
            },
            onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
              const value = event.currentTarget.value;
              requestId.current = null;
              if (error) {
                setErrors((current) => ({ ...current, [field.name]: validateContactField(field, value) }));
              }
              if (submission.status === "sent") setSubmission({ status: "idle" });
            },
          };
          return (
            <div className="contact-form__field" data-field={field.name} key={field.name}>
              <label htmlFor={id}>{field.label}</label>
              {field.type === "textarea"
                ? <textarea {...controlProps} rows={5} />
                : <input {...controlProps} type={field.type} />}
              {error && <p className="contact-form__error" id={`${id}-error`}>{error}</p>}
            </div>
          );
        })}
        <div hidden>
          <label htmlFor="contact-company-website">Leave this field blank</label>
          <input id="contact-company-website" name="companyWebsite" tabIndex={-1} autoComplete="off" />
        </div>
      </fieldset>

      <div className="contact-form__actions">
        <button
          className="action action--primary"
          type="submit"
          disabled={sending || !configured}
          aria-describedby={!configured ? "contact-form-availability" : undefined}
        >
          {sending ? "Sending…" : "Send message"}
          {sending ? <LoaderCircle className="contact-form__spinner" size={17} aria-hidden="true" />
            : <ArrowUpRight size={17} aria-hidden="true" />}
        </button>
        <p className="contact-form__status" role="status" aria-atomic="true" data-state={submission.status}>
          {submission.status === "sending" && "Sending your message…"}
          {(submission.status === "sent" || submission.status === "error") && submission.message}
        </p>
      </div>
    </form>
  );
}

