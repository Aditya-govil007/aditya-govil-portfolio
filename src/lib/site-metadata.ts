import "server-only";

import type { Metadata } from "next";

export const indexablePaths = ["/", "/work/zwigato"] as const;

function readSiteOrigin() {
  const configuredUrl = process.env.SITE_URL?.trim();
  if (!configuredUrl || process.env.VERCEL_ENV === "preview") return undefined;

  try {
    const url = new URL(configuredUrl);
    if (
      (url.protocol === "https:" || url.protocol === "http:") &&
      !url.username && !url.password && url.pathname === "/" && !url.search && !url.hash
    ) {
      return url;
    }
  } catch {
    // Keep URL metadata disabled until a valid site origin is configured.
  }
}

export const siteOrigin = readSiteOrigin();

const socialImage = {
  url: "/social-preview.png",
  width: 1200,
  height: 630,
  alt: "Aditya Govil, full-stack developer, beside a violet and lime wireframe.",
};

export function createPageMetadata({ path, title, description }: {
  path: (typeof indexablePaths)[number];
  title: string;
  description: string;
}): Metadata {
  return {
    title,
    description,
    alternates: siteOrigin ? { canonical: path } : undefined,
    openGraph: {
      type: "website",
      siteName: "Aditya Govil",
      title,
      description,
      url: siteOrigin ? path : undefined,
      images: siteOrigin ? [socialImage] : undefined,
    },
    twitter: {
      card: siteOrigin ? "summary_large_image" : "summary",
      title,
      description,
      images: siteOrigin ? [socialImage] : undefined,
    },
  };
}
