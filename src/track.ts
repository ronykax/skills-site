import type { Properties } from "posthog-js";
import posthog from "posthog-js";

export function track(event: string, properties?: Properties) {
  posthog.capture(event, properties);
}
