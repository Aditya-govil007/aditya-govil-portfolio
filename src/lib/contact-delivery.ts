import "server-only";

import { Resend } from "resend";
import type { ContactValues } from "@/lib/contact-fields";

export function getContactDeliveryConfig() {
  // The SDK's debug mode can log raw provider errors, including request data.
  if (process.env.RESEND_DEBUG === "true") return null;

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  return apiKey && from && to ? { apiKey, from, to } : null;
}

export async function sendContactEmail(
  config: NonNullable<ReturnType<typeof getContactDeliveryConfig>>,
  values: ContactValues,
  requestId?: string,
) {
  const resend = new Resend(config.apiKey, { baseUrl: "https://api.resend.com" });
  const { data, error } = await resend.emails.send(
    {
      from: config.from,
      to: [config.to],
      replyTo: values.email,
      subject: `Portfolio inquiry · ${values.subject}`,
      text: `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`,
    },
    {
      signal: AbortSignal.timeout(10_000),
      idempotencyKey: requestId ? `portfolio-contact/${requestId}` : undefined,
    },
  );

  return !error && typeof data?.id === "string" && data.id.length > 0;
}

