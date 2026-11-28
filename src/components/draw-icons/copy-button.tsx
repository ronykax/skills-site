import { Button } from "@base-ui/react/button";
import posthog from "posthog-js";
import { useCallback, useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "./icons/ui-icons";

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timeout = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(timeout);
  }, [copied]);

  const copy = useCallback(async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    posthog.capture("command_copied", { command: text });
  }, [text]);

  return (
    <Button
      className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-white px-3.5 font-medium transition-colors hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-zinc-400"
      onClick={copy}
    >
      {copied ? (
        <CheckIcon aria-hidden className="size-4" />
      ) : (
        <CopyIcon aria-hidden className="size-4" />
      )}
      {copied ? "Copied" : "Copy"}
    </Button>
  );
}
