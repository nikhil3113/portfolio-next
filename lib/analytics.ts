"use client";

type EventProperties = Record<string, string | number | boolean | undefined>;
type PostHogClient = (typeof import("posthog-js"))["default"];

let postHogPromise: Promise<PostHogClient> | null = null;

function createPostHogPromise(): Promise<PostHogClient> {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key) {
    return Promise.reject(new Error("PostHog key is not configured"));
  }

  return import("posthog-js")
    .then(({ default: posthog }) => {
      if (!posthog.__loaded) {
        posthog.init(key, {
          api_host:
            process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://eu.i.posthog.com",
          person_profiles: "always",
          defaults: "2025-11-30",
        });
      }

      return posthog;
    })
    .catch((error) => {
      postHogPromise = null;
      throw error;
    });
}

/**
 * Shared PostHog bootstrap. The provider calls this on idle, and tracked
 * actions call it too, so an early click initializes PostHog before capture
 * instead of silently dropping the event.
 */
export function initPostHog(): Promise<PostHogClient> {
  if (!postHogPromise) {
    postHogPromise = createPostHogPromise();
  }

  return postHogPromise;
}

/**
 * Fire-and-forget PostHog event. Analytics failures must never break the UI,
 * so the import and capture are both guarded.
 */
export function trackEvent(event: string, properties?: EventProperties) {
  if (typeof window === "undefined") return;
  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return;

  void initPostHog()
    .then((posthog) => {
      try {
        posthog.capture(event, properties);
      } catch {
        // Analytics must never affect the page.
      }
    })
    .catch(() => {
      // Analytics is optional.
    });
}
