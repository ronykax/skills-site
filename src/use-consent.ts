import posthog from "posthog-js";
import { useCallback, useState } from "react";
import "./analytics";

export function useConsent() {
  const [pending, setPending] = useState(
    () => posthog.get_explicit_consent_status() === "pending"
  );

  const accept = useCallback(() => {
    posthog.opt_in_capturing();
    setPending(false);
  }, []);

  const reject = useCallback(() => {
    posthog.opt_out_capturing();
    setPending(false);
  }, []);

  return { pending, accept, reject };
}
