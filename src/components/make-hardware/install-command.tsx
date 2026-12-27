import { Button } from "@base-ui/react/button";
import { useCallback, useState } from "react";
import { INSTALL_COMMAND } from "../../seo";
import { track } from "../../track";
import { CopyIcon } from "../draw-icons/icons/ui-icons";
import { CopiedDialog } from "./copied-dialog";
import { MAKE_HARDWARE } from "./skill";

const COMMAND = `${INSTALL_COMMAND} --skill ${MAKE_HARDWARE.name}`;

export function InstallCommand() {
  const [clipboardBlocked, setClipboardBlocked] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(COMMAND);
      setClipboardBlocked(false);
      track("command_copied", { command: COMMAND });
    } catch {
      setClipboardBlocked(true);
      track("command_copy_failed", { command: COMMAND });
    }
    setDialogOpen(true);
  }, []);

  return (
    <>
      <Button
        aria-label="Copy the install command"
        className="bg-soot focus-ring group flex h-14 max-w-full min-w-0 cursor-pointer items-center gap-3 rounded-2xl pr-2 pl-5 text-left text-white shadow-[0_6px_0_#00000059] transition-[translate,box-shadow] duration-75 active:translate-y-1.5 active:shadow-none"
        onClick={copy}
      >
        <code className="min-w-0 flex-1 truncate font-mono text-sm font-medium">
          {COMMAND}
        </code>
        <span className="bg-sun text-soot inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl px-3.5 text-sm font-bold transition-colors group-hover:bg-white">
          <CopyIcon className="size-4" />
          Copy
        </span>
      </Button>
      <CopiedDialog
        clipboardBlocked={clipboardBlocked}
        command={COMMAND}
        onOpenChange={setDialogOpen}
        open={dialogOpen}
      />
    </>
  );
}
