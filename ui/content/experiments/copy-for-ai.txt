"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export function DocsCopyButton({ text, label = "Copy for AI", description = label }: { text: string; label?: string; description?: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const fallback = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (status === "manual") {
      fallback.current?.focus();
      fallback.current?.select();
    }
    if (status === "copied") {
      const timer = setTimeout(() => setStatus("idle"), 2500);
      return () => clearTimeout(timer);
    }
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return <div className="docs-copy">
    <button type="button" className="docs-copy-button" onClick={copy} aria-label={description}>
      {status === "copied" ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
      {status === "copied" ? "Copied" : label}
    </button>
    <span className="docs-copy-status" role="status">{status === "copied" ? "Copied to clipboard." : status === "manual" ? "Clipboard unavailable. Copy the selected text below." : ""}</span>
    {status === "manual" && <textarea ref={fallback} className="docs-copy-fallback" aria-label={`Text to copy: ${description}`} readOnly value={text} rows={6} />}
  </div>;
}
