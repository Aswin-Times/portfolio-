import type { Metadata } from "next";
import { profile } from "@/content/profile";

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const configuredUrl = process.env.SITE_URL || (vercelHost ? "https://" + vercelHost : undefined);
const indexingPreference = process.env.SITE_INDEXABLE ?? (process.env.VERCEL_ENV === "production" ? "true" : "false");

export const siteUrl = configuredUrl ? new URL(configuredUrl).origin : undefined;
export const indexable = Boolean(siteUrl && indexingPreference === "true");
export const base = siteUrl ? new URL(siteUrl) : undefined;
export const homeTitle = "ASWIN R — AI & Full-Stack Developer";

export function pageMetadata(title: string, description: string, path: string, social: string): Metadata {
  const canonical = siteUrl && new URL(path, siteUrl).href;
  const preview = "/social/" + social + ".png";

  return {
    title,
    description,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      title, description, type: "website", siteName: profile.name,
      ...(canonical ? { url: canonical, images: [{ url: preview, width: 1200, height: 630, alt: title }] } : {}),
    },
    twitter: { card: "summary_large_image", title, description, ...(canonical ? { images: [preview] } : {}) },
  };
}
