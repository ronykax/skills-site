import { Dialog } from "@base-ui/react/dialog";
import { REPOSITORY_URL } from "../../seo";
import { track } from "../../track";
import {
  CheckBadgeIcon,
  CloseIcon,
  HeartIcon,
  PlusIcon,
} from "./icons/ui-icons";

const SPONSOR_URL = "https://github.com/sponsors/ronykax";
const DISCORD_URL = "https://discord.ronykax.com";
const SPONSOR_SLOT_COUNT = 3;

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
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[2px] transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="text-foreground fixed top-1/2 left-1/2 z-50 w-[min(26rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-[1.75rem] bg-white p-6 font-sans antialiased shadow-lg ring-1 ring-black/6 transition-[scale,opacity] duration-200 ease-out outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
          <Dialog.Close
            aria-label="Close"
            className="bg-surface absolute top-4 right-4 inline-flex size-8 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400"
          >
            <CloseIcon className="size-4" />
          </Dialog.Close>

          <Dialog.Title className="flex items-center gap-2 pr-10 text-2xl leading-tight font-semibold tracking-[-0.03em]">
            {clipboardBlocked ? (
              "Couldn't copy the command"
            ) : (
              <>
                Copied
                <CheckBadgeIcon className="size-[0.85em] shrink-0 text-emerald-600" />
              </>
            )}
          </Dialog.Title>
          <Dialog.Description className="mt-2 leading-relaxed opacity-60">
            {clipboardBlocked
              ? "Your browser blocked the clipboard. Copy the command below and run it in your project."
              : "Run it in your project to install draw-icons."}{" "}
            Have any questions?{" "}
            <a
              className="underline decoration-dotted underline-offset-2 hover:decoration-current focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400"
              href={DISCORD_URL}
              rel="noopener"
              target="_blank"
            >
              Join our Discord server
            </a>
            .
          </Dialog.Description>
          {clipboardBlocked && (
            <code className="bg-surface mt-4 block rounded-xl px-3.5 py-2.5 font-mono text-sm break-all select-all">
              {command}
            </code>
          )}

          <h3 className="mt-7 text-sm font-semibold opacity-50">
            Sponsor spots are open
          </h3>
          <ul className="mt-3 grid grid-cols-3 gap-3">
            {Array.from({ length: SPONSOR_SLOT_COUNT }, (_, slot) => (
              <li key={slot}>
                <a
                  aria-label="Sponsor ronykax/skills on GitHub"
                  className="flex aspect-5/4 items-center justify-center rounded-2xl border-2 border-dashed border-zinc-300 text-zinc-400 transition-colors hover:border-fuchsia-400 hover:bg-fuchsia-50 hover:text-fuchsia-600 focus-visible:border-fuchsia-400 focus-visible:text-fuchsia-600 focus-visible:outline-none"
                  href={SPONSOR_URL}
                  onClick={trackSponsorClick}
                  rel="noopener"
                  target="_blank"
                >
                  <PlusIcon className="size-5" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-relaxed text-pretty opacity-60">
            Put your logo here and on the{" "}
            <a
              className="font-semibold underline decoration-dotted underline-offset-2 hover:decoration-current focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400"
              href={REPOSITORY_URL}
              rel="noopener"
              target="_blank"
            >
              GitHub repository
            </a>
            , in front of everyone who installs draw-icons.
          </p>
          <a
            className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-fuchsia-700 px-4 text-base font-medium text-white transition-colors hover:bg-fuchsia-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fuchsia-700"
            href={SPONSOR_URL}
            onClick={trackSponsorClick}
            rel="noopener"
            target="_blank"
          >
            <HeartIcon aria-hidden className="size-5" />
            Sponsor on GitHub
          </a>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
