import { getContactDeliveryConfig, sendContactEmail } from "@/lib/contact-delivery";
import { validateContact, type ContactResponse } from "@/lib/contact-fields";
import { contactRetryAfter } from "@/lib/contact-rate-limit";

const maxBodyBytes = 24_000;

function reply(body: ContactResponse, status: number, headers?: HeadersInit) {
  const responseHeaders = new Headers(headers);
  responseHeaders.set("Cache-Control", "no-store");
  return Response.json(body, { status, headers: responseHeaders });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readField(data: Record<string, unknown>, key: string) {
  return typeof data[key] === "string" ? data[key].trim() : "";
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return reply({ status: "error", message: "Please submit using the portfolio contact form." }, 403);
  }

  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return reply({ status: "error", message: "Submit your message as JSON." }, 415);
  }

  if (Number(request.headers.get("content-length")) > maxBodyBytes) {
    return reply({ status: "error", message: "Your message is too long." }, 413);
  }

  let payload: unknown;
  try {
    const body = await request.text();
    if (new TextEncoder().encode(body).byteLength > maxBodyBytes) {
      return reply({ status: "error", message: "Your message is too long." }, 413);
    }
    payload = JSON.parse(body);
  } catch {
    return reply({ status: "error", message: "I couldn’t read your message. Please try again." }, 400);
  }

  if (!isRecord(payload)) {
    return reply({ status: "error", message: "I couldn’t read your message. Please try again." }, 400);
  }

  if (readField(payload, "companyWebsite")) {
    return reply({ status: "error", message: "I couldn’t send this submission. Please email me directly." }, 400);
  }

  const values = {
    name: readField(payload, "name"),
    email: readField(payload, "email"),
    subject: readField(payload, "subject"),
    message: readField(payload, "message"),
  };
  const errors = validateContact(values);
  if (Object.keys(errors).length) {
    return reply({ status: "error", message: "Check the highlighted fields and try again.", errors }, 422);
  }

  const config = getContactDeliveryConfig();
  if (!config) {
    return reply({ status: "error", message: "The form is offline for now. Please email me directly." }, 503);
  }

  const retryAfter = contactRetryAfter(request.headers);
  if (retryAfter) {
    return reply(
      { status: "error", message: "Too many messages were submitted. Try again later or email me directly." },
      429,
      { "Retry-After": String(retryAfter) },
    );
  }

  const requestId = request.headers.get("idempotency-key");
  try {
    if (await sendContactEmail(config, values, requestId && /^[\da-f-]{36}$/i.test(requestId) ? requestId : undefined)) {
      return reply({ status: "sent", message: "Thanks, your message was sent." }, 200);
    }
  } catch {
    // A timeout can occur after acceptance. Keep the message available for retry.
  }

  return reply({ status: "error", message: "I couldn’t confirm that your message was sent. Try again or email me directly." }, 502);
}

