import "server-only";

import { isIP } from "node:net";

const windowMs = 10 * 60 * 1000;
const requestsPerClient = 5;
const requestsPerInstance = 30;

let windowEndsAt = 0;
let totalRequests = 0;
const clientRequests = new Map<string, number>();

export function contactRetryAfter(headers: Headers) {
  // Vercel supplies this header. Elsewhere, use one shared bucket for untrusted IPs.
  const forwardedIp = process.env.VERCEL === "1" ? headers.get("x-vercel-forwarded-for") : null;
  const client = forwardedIp && isIP(forwardedIp) ? forwardedIp : "unknown";
  const now = Date.now();

  if (now >= windowEndsAt) {
    windowEndsAt = now + windowMs;
    totalRequests = 0;
    clientRequests.clear();
  }

  const count = clientRequests.get(client) ?? 0;
  if (count >= requestsPerClient || totalRequests >= requestsPerInstance) {
    return Math.ceil((windowEndsAt - now) / 1000);
  }

  clientRequests.set(client, count + 1);
  totalRequests++;
  return 0;
}
