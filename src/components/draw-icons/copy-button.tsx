import { Button } from "@base-ui/react/button";
import { useCallback, useState } from "react";
import { track } from "../../track";
import { CopiedDialog } from "./copied-dialog";
import { CopyIcon } from "./icons/ui-icons";

export function CopyButton({ text }: { text: string }) {
  const [clipboardBlocked, setClipboardBlocked] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setClipboardBlocked(false);
      track("command_copied", { command: text });
    } catch {
      setClipboardBlocked(true);
      track("command_copy_failed", { command: text });
    }
    setDialogOpen(true);
  }, [text]);

  return (
    <>
      <Button
        className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-white px-3.5 font-medium transition-colors hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-zinc-400"
        onClick={copy}
      >
        <CopyIcon aria-hidden className="size-4" />
        Copy
      </Button>
      <CopiedDialog
        clipboardBlocked={clipboardBlocked}
        command={text}
        onOpenChange={setDialogOpen}
        open={dialogOpen}
      />
    </>
  );
}
