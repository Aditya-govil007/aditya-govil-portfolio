import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { siteOrigin } from "@/lib/site-metadata";
import "./globals.css";
import "./hero.css";
import "./about-skills.css";
import "./projects.css";
import "./career.css";
import "./contact.css";

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  robots: siteOrigin ? undefined : { index: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link action action--primary" href="#main-content">
          Skip to content
        </a>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}

