export const contactFields = [
  { name: "name", label: "Name", type: "text", maxLength: 100, autoComplete: "name" },
  { name: "email", label: "Email", type: "email", maxLength: 254, autoComplete: "email" },
  { name: "subject", label: "Subject", type: "text", maxLength: 160, autoComplete: "off" },
  { name: "message", label: "Message", type: "textarea", maxLength: 3000, autoComplete: "off" },
] as const;

export type ContactField = (typeof contactFields)[number]["name"];
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactResponse =
  | { status: "sent"; message: string }
  | { status: "error"; message: string; errors?: ContactErrors };

export function validateContactField(field: (typeof contactFields)[number], rawValue: string) {
  const value = rawValue.trim();
  if (!value) return "Enter your " + field.label.toLowerCase() + ".";
  if (value.length > field.maxLength) return "Use " + field.maxLength + " characters or fewer.";
  if (field.name === "email" && !/^[^\s@<>,;:"\x00-\x1F\x7F]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(value)) {
    return "Enter an email address like you@example.com.";
  }
  if (field.name === "subject" && /[\r\n]/.test(value)) return "Keep the subject on one line.";
  if (field.name === "subject" && Array.from(value).some((character) => {
    const code = character.charCodeAt(0);
    return code < 32 || (code >= 127 && code <= 159);
  })) return "Remove control characters from the subject.";
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};

  for (const field of contactFields) {
    const error = validateContactField(field, values[field.name]);
    if (error) errors[field.name] = error;
  }

  return errors;
}

