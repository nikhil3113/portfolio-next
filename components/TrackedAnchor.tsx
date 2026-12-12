"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { trackEvent } from "@/lib/analytics";

type EventProperties = Record<string, string | number | boolean | undefined>;

type TrackedAnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  event: string;
  eventProperties?: EventProperties;
};

/**
 * Anchor that records a PostHog event before running its own click handler.
 * Used for lead-intent actions: email, resume download, LinkedIn.
 */
export function TrackedAnchor({
  event,
  eventProperties,
  onClick,
  ...props
}: TrackedAnchorProps) {
  const handleClick = (clickEvent: MouseEvent<HTMLAnchorElement>) => {
    trackEvent(event, eventProperties);
    onClick?.(clickEvent);
  };

  return <a {...props} onClick={handleClick} />;
}
