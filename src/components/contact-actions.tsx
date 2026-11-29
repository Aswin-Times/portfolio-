"use client";

import { Copy } from "lucide-react";
import { useState } from "react";

export function CopyEmail({ address }: { address: string }) {
  const [feedback, setFeedback] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setFeedback("Email copied");
    } catch {
      setFeedback("Select the address to copy it");
    }
  }
  return <div className="copy-action"><button type="button" className="text-link" onClick={copy}><Copy size={16} /> Copy email</button><span role="status">{feedback}</span></div>;
}
