# Aditya Govil Portfolio

A personal developer portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Lucide React. It showcases software engineering projects, technical skills, education, experience, and contact information.

## Local Development

Use Node.js 24 and npm.

Clone the repository:

```bash
git clone https://github.com/Aditya-govil007/aditya-govil-portfolio.git
cd aditya-govil-portfolio
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000/) to view the portfolio.

## Project Checks

Run the following commands to verify the project:

```bash
npm run lint
npm run typecheck
npm run build
```

To serve the production build locally:

```bash
npm start
```

After building, run the contact-route tests:

```bash
npm run test:contact
```

These tests exercise the compiled contact route using mocked Resend responses. They use synthetic settings and do not send actual emails.

## Project Structure

- `src/app/` contains the homepage, ZWIGATO case study, contact API route, root layout, metadata routes, and styles.
- `src/components/` contains portfolio sections and shared UI components.
- `src/content/` defines the typed portfolio, project, career, and skills content.
- `src/lib/` contains helpers for contact validation, email delivery, rate limiting, and site metadata.
- `public/` contains the résumé PDF and social preview image.
- `tests/` contains contact-route tests.

## Résumé

The homepage provides a downloadable résumé through `/resume.pdf`.

To update the downloadable résumé, replace:

```text
public/resume.pdf
```

The download is served directly from the public directory.

## Project Links

Project links are maintained in:

```text
src/content/projects.ts
```

For each project:

- Set `repository` to the source repository.
- Set `liveDemo.href` to the verified public frontend URL.
- Set `apiDocumentation` to the verified public API documentation URL when available.
- Set an optional `liveDemo.note` for access details such as sign-in requirements.
- Omit unavailable or unverified links.

## SEO and Social Previews

Once the production URL is confirmed, configure `SITE_URL` as an environment variable in the Vercel Production environment.

Use the HTTPS origin alone, without a route, query string, or fragment.

For example:

```env
SITE_URL=https://your-domain.com
```

After rebuilding with a valid `SITE_URL`:

- The homepage and ZWIGATO case study publish their respective canonical URLs.
- Open Graph and Twitter metadata use the branded image at `/social-preview.png`.
- `/sitemap.xml` lists both pages.
- `/robots.txt` advertises the sitemap.

Builds without a valid `SITE_URL`, as well as Vercel Preview builds, emit `noindex`, omit URL-based social metadata and canonical URLs, and leave the sitemap empty.

The favicon, browser icon, Apple touch icon, and social preview image are served locally in either case.

## Contact Form and Email Delivery

The contact form submits to:

```text
POST /api/contact
```

The server validates submissions and sends plain-text messages using the official Resend Node.js SDK.

The sender and recipient addresses are configured through server-side environment variables. Replies go to the validated email address provided by the visitor.

### Local Email Delivery Setup

1. Create a gitignored `.env.local` file using `.env.example` as a reference.
2. Set `RESEND_API_KEY` to a Resend API key with sending access.
3. Configure the sender and recipient:

```env
RESEND_API_KEY=your_resend_api_key
CONTACT_FROM_EMAIL=onboarding@resend.dev
CONTACT_TO_EMAIL=your_resend_account_email
```

The `onboarding@resend.dev` sender is restricted to testing with your Resend account email as the recipient.

4. Restart the development server.
5. Submit the contact form and verify email delivery and the Reply-To address in your inbox.

Keep API keys and credentials in your local environment. Never commit `.env.local` or expose secrets in source control, chat, or logs.

### Production Email Setup

Before enabling public email delivery:

1. Verify a domain you own in Resend.
2. Configure the following environment variables in Vercel:

```env
RESEND_API_KEY=your_production_resend_api_key
CONTACT_FROM_EMAIL=your_verified_domain_sender
CONTACT_TO_EMAIL=your_recipient_email
```

3. Ensure the API key is authorized to send from your verified domain.
4. Do not use the `NEXT_PUBLIC_` prefix for these server-side variables.
5. Ensure `RESEND_DEBUG` is not set to `true`, since the SDK can log raw provider errors in debug mode.
6. Rebuild after changing these settings because the homepage reads contact-form availability at build time.
7. Verify successful email delivery from the deployed environment once deployment is approved.

Without the required production settings, the contact form remains offline and offers direct email as an alternative.

### Contact Form Rate Limiting

The application includes basic rate limiting:

- Five delivery attempts per IP address.
- Thirty total delivery attempts per application instance.
- A ten-minute rate-limit window.

Additional details:

- Local requests and requests without a valid Vercel IP share one five-attempt bucket.
- In-memory counters reset when an instance restarts.
- Counters operate independently across application instances.
- Vercel Firewall tracks rate-limit counters separately in each region, so traffic across multiple regions can exceed the limit for a single region.

Before enabling public contact-form delivery, configure a Vercel Firewall rate limit for `POST /api/contact`, keyed by source IP, and verify it in a preview environment.

### Contact Information

The contact email address, GitHub account, and optional verified LinkedIn URL are configured in:

```text
src/content/portfolio.ts
```

## Useful Resources

- [Resend Domain Verification](https://resend.com/docs/dashboard/domains/introduction)
- [Resend Email Sending API](https://resend.com/docs/api-reference/emails/send-email)
- [Vercel Firewall Rate Limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting)
