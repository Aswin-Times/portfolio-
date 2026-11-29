import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource/ibm-plex-mono/400.css";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { base, indexable } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: base,
  icons: { icon: "/mark.svg" },
  robots: { index: indexable, follow: true },
};

const themeScript = '(function(){try{var t=localStorage.getItem("aswin-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch{}})()';

const introScript = `(() => {
  if (location.pathname !== "/" || location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try {
    const key = "aswin-brand-intro-seen";
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "true");
    const root = document.documentElement;
    root.dataset.brandIntro = "";
    setTimeout(() => delete root.dataset.brandIntro, 1300);
  } catch {}
})()`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body id="top">
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
