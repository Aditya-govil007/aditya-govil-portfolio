# Aditya Govil Portfolio

A Next.js App Router project using TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [the local homepage](http://localhost:3000).

## Checks

```sh
npm run lint
npm run typecheck
npm run build
```

Run `npm start` to serve the production build locally.

After building, run `npm run test:contact` to exercise the compiled contact route with mocked Resend responses. The tests use synthetic settings and send no email.

## Project structure

- `src/app/` contains the homepage, ZWIGATO case study, contact API route, root layout, metadata routes, and styles.
- `src/components/` contains portfolio sections and shared UI.
- `src/content/` defines the typed portfolio, project, career, and skills content.
- `src/lib/` contains helpers for contact validation, delivery, rate limiting, and site metadata.
- `public/` contains the résumé PDF and social preview image.
- `tests/` contains the contact route tests.

## Resume

The homepage links to `/resume.pdf` to download the résumé. To update the download, replace `public/resume.pdf`.

## Project links

Edit each project's `urls` in `src/content/projects.ts`. Set `repository` to the source repository, `liveDemo.href` to the verified public frontend, and `apiDocumentation` to the verified public docs when available. Set an optional `liveDemo.note` for access details such as sign-in. Omit unavailable links.

## Search and social previews

Once the production URL is confirmed, set `SITE_URL` to its HTTPS origin in the Vercel Production environment and rebuild. Use the origin alone, without a route, query, or fragment. The homepage and ZWIGATO case study then publish their own canonical URLs and share the branded image at `/social-preview.png`. `/sitemap.xml` lists both pages and `/robots.txt` advertises the sitemap.

Builds without a valid `SITE_URL` and Vercel Preview builds emit `noindex`, omit URL-based social metadata and canonicals, and leave the sitemap empty. The favicon, browser icon, Apple touch icon, and social image are served locally in either case.

## Contact form

The form submits to `POST /api/contact`. The server validates the submission and sends a plain-text message through the official Resend Node.js SDK. The sender and recipient come from server configuration. Replies go to the validated address entered by the visitor.

### Local delivery test

1. Create your gitignored `.env.local` using `.env.example` as a reference. Set `RESEND_API_KEY` to a Resend key with sending access. Keep it in your local environment and out of source control, chat, and logs.
2. Set `CONTACT_FROM_EMAIL=onboarding@resend.dev` and set `CONTACT_TO_EMAIL` to the email address associated with your Resend account. That sender is restricted to testing with your account email as the recipient.
3. Restart the dev server, submit the form, and confirm delivery and the reply-to address in your inbox.

### Production setup

1. Verify a domain you own in Resend. Set `CONTACT_FROM_EMAIL` to a sender at that domain, `CONTACT_TO_EMAIL` to the intended inbox, and `RESEND_API_KEY` to a sending key authorized for that domain. Set all three as server environment variables without the `NEXT_PUBLIC_` prefix. The form stays offline if `RESEND_DEBUG=true` because the SDK can log raw provider errors in debug mode.
2. Rebuild after changing these settings because the homepage reads form availability at build time. Verify receipt from the deployed environment once deployment is approved.
3. Before enabling public delivery, configure a Vercel Firewall rate limit for `POST /api/contact`, keyed by source IP, and verify it from a preview environment. The app already allows five delivery attempts per IP and 30 total per instance in a ten-minute window. Local requests and requests without a valid Vercel IP share one five-attempt bucket. The in-memory counters reset on instance restart and run independently across instances. Vercel Firewall tracks rate-limit counters separately in each region, so traffic across multiple regions can exceed the limit for a single region.

Without those settings, the form shows that delivery is offline and offers direct email. The contact address, GitHub account, and optional verified LinkedIn URL are configured in `src/content/portfolio.ts`.

[Resend domain verification](https://resend.com/docs/dashboard/domains/introduction) · [Resend sending API](https://resend.com/docs/api-reference/emails/send-email) · [Vercel Firewall rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting)
