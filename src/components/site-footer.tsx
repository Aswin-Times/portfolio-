import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { profile } from "@/content/profile";
import { ExternalLink } from "./shared";

export function SiteFooter() {
  return (
    <footer className="signature">
      <div className="shell">
        <div className="signature-top">
          <p>{profile.closing}</p>
          <div className="signature-links">
            <ExternalLink href={profile.github}>GitHub</ExternalLink>
            {profile.linkedin && <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>}
            {profile.email && <a href={"mailto:" + profile.email}>Email</a>}
            <Link className="text-link" href="/#top" prefetch={false}>Back to top <ArrowUp size={15} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="signature-name" aria-hidden="true">{profile.name}<span>.</span></div>
        <div className="signature-bottom"><span>© {new Date().getUTCFullYear()} {profile.shortName}</span><span>{profile.location}</span></div>
      </div>
    </footer>
  );
}
