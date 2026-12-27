import { Dialog } from "@base-ui/react/dialog";
import { track } from "../../track";
import { CloseIcon, HeartIcon } from "../draw-icons/icons/ui-icons";

const SPONSOR_URL = "https://github.com/sponsors/ronykax";
const DISCORD_URL = "https://discord.ronykax.com";

function trackSponsorClick() {
  track("sponsor_clicked", { location: "copy_dialog" });
}

interface CopiedDialogProps {
  clipboardBlocked: boolean;
  command: string;
  onOpenChange: (open: boolean) => void;
  open: boolean;
}

export function CopiedDialog({
  clipboardBlocked,
  command,
  open,
  onOpenChange,
}: CopiedDialogProps) {
  return (
    <Dialog.Root onOpenChange={onOpenChange} open={open}>
      <Dialog.Portal>
        <Dialog.Backdrop className="bg-soot/50 fixed inset-0 z-40 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="bg-sun text-soot fixed top-1/2 left-1/2 z-50 w-[min(27rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-[2rem] p-7 font-sans antialiased shadow-[0_10px_0_#a87900] transition-[scale,opacity] duration-200 ease-out outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-90 data-starting-style:opacity-0">
          <Dialog.Close
            aria-label="Close"
            className="hover:bg-soot/10 focus-ring absolute top-5 right-5 inline-flex size-10 cursor-pointer items-center justify-center rounded-xl transition-colors"
          >
            <CloseIcon className="size-5" />
          </Dialog.Close>
          <Dialog.Title className="text-soot pr-12 text-4xl leading-none font-extrabold tracking-[-0.03em]">
            {clipboardBlocked ? "Copy it by hand" : "Copied"}
          </Dialog.Title>
          <Dialog.Description className="mt-3 text-lg leading-snug font-medium">
            {clipboardBlocked
              ? "Your browser blocked the clipboard. Run this command in your project."
              : "Run it in your project, then tell your agent what to make."}{" "}
            Questions?{" "}
            <a
              className="focus-ring font-bold underline underline-offset-3"
              href={DISCORD_URL}
              rel="noopener"
              target="_blank"
            >
              Ask on Discord
            </a>
            .
          </Dialog.Description>
          {clipboardBlocked && (
            <code className="bg-soot mt-5 block rounded-2xl px-4 py-3 font-mono text-sm break-all text-white select-all">
              {command}
            </code>
          )}
          <a
            className="bg-soot hover:bg-soot/85 focus-ring mt-7 flex h-14 items-center justify-center gap-2 rounded-2xl text-lg font-bold text-white transition-colors"
            href={SPONSOR_URL}
            onClick={trackSponsorClick}
            rel="noopener"
            target="_blank"
          >
            <HeartIcon className="size-5" />
            Sponsor on GitHub
          </a>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
