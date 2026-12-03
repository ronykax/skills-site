import { Button } from "@base-ui/react/button";
import { useCallback, useState } from "react";
import { track } from "../../track";
import { CopiedDialog } from "./copied-dialog";
import { ChevronRightIcon } from "./icons";

export function CopyPromptButton({ prompt }: { prompt: string }) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      track("prompt_copied");
    } catch {
      setCopied(false);
      track("prompt_copy_failed");
    }
    setDialogOpen(true);
  }, [prompt]);

  return (
    <>
      <Button
        className="bg-foreground text-background group inline-flex h-12 cursor-pointer items-center gap-2 rounded-full pr-5 pl-6 text-base font-semibold transition-[background-color,scale] hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400 active:scale-97"
        onClick={copy}
      >
        Get the skill
        <ChevronRightIcon className="size-4.5 transition-transform group-hover:translate-x-0.5" />
      </Button>
      <CopiedDialog
        copied={copied}
        onOpenChange={setDialogOpen}
        open={dialogOpen}
      />
    </>
  );
}
