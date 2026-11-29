import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main" className="shell not-found" tabIndex={-1}>
      <p className="eyebrow">404 / Page unavailable</p>
      <h1>Page not found.</h1>
      <Link className="button button-primary" href="/#work"><ArrowLeft size={17} /> Back to selected work</Link>
    </main>
  );
}
