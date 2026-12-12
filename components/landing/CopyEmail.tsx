"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { trackEvent } from "@/lib/analytics";
import { profile } from "@/lib/profile";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("Email address copied");
      trackEvent("email_copied", { source: "contact" });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy the address. Please select it manually.");
    }
  };

  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-background px-3 py-2">
      <span className="truncate font-mono text-sm text-foreground">
        {profile.email}
      </span>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email address"
        className="shrink-0 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
      >
        {copied ? (
          <Check className="h-4 w-4 text-success" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
      </button>
    </div>
  );
}
