"use client";

import { useEffect } from "react";
import { initPostHog } from "@/lib/analytics";

/**
 * Starts PostHog after the page is idle. Tracked actions also call
 * `initPostHog`, so a click before idle still initializes PostHog first.
 */
export function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return;

    let idleHandle: number | undefined;
    let timeoutHandle: ReturnType<typeof setTimeout> | undefined;

    const init = () => {
      void initPostHog().catch(() => {
        // Analytics is optional and must not affect the page.
      });
    };

    if (typeof window.requestIdleCallback === "function") {
      idleHandle = window.requestIdleCallback(init, { timeout: 3000 });
    } else {
      timeoutHandle = setTimeout(init, 2000);
    }

    return () => {
      if (idleHandle !== undefined) window.cancelIdleCallback(idleHandle);
      if (timeoutHandle !== undefined) clearTimeout(timeoutHandle);
    };
  }, []);

  return <>{children}</>;
}
