import { Dialog } from "@base-ui/react/dialog";
import drawIconsLogo from "../../assets/draw-icons/logo.svg";
import checkSticker from "../../assets/make-stickers/stickers/check.svg";
import { track } from "../../track";
import { ArrowRightIcon, CloseIcon, PlusIcon } from "./icons";

const SPONSOR_URL = "https://github.com/sponsors/ronykax";
const REPOSITORY_URL = "https://github.com/ronykax/skills";

const SPONSOR_SLOTS = [
  { shape: "42% 58% 52% 48% / 55% 44% 56% 45%", tilt: "-rotate-6" },
  { shape: "55% 45% 40% 60% / 45% 58% 42% 55%", tilt: "rotate-3" },
  { shape: "48% 52% 60% 40% / 52% 40% 60% 48%", tilt: "-rotate-2" },
];

function trackSponsorClick() {
  track("sponsor_clicked", { location: "dialog" });
}

function trackRelatedSkillClick() {
  track("related_skill_clicked", { skill: "draw-icons" });
}

interface CopiedDialogProps {
  onOpenChange: (open: boolean) => void;
  open: boolean;
}

export function CopiedDialog({ open, onOpenChange }: CopiedDialogProps) {
  return (
    <Dialog.Root onOpenChange={onOpenChange} open={open}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[2px] transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="text-foreground fixed top-1/2 left-1/2 z-50 w-[min(26rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-[1.75rem] bg-white p-6 font-sans shadow-sm ring-1 ring-black/6 transition-[scale,opacity] duration-200 ease-out outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
          <Dialog.Close
            aria-label="Close"
            className="bg-surface absolute top-4 right-4 inline-flex size-8 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400"
          >
            <CloseIcon className="size-4" />
          </Dialog.Close>

          <img
            alt=""
            className="pointer-events-none mb-3 size-16 select-none"
            height={checkSticker.height}
            src={checkSticker.src}
            width={checkSticker.width}
          />
          <Dialog.Title className="mt-3 pr-10 text-2xl font-bold tracking-tight [font-variation-settings:'ROND'_100]">
            Prompt copied
          </Dialog.Title>
          <Dialog.Description className="mt-1 leading-relaxed opacity-60">
            Paste it into your agent to start making stickers.
          </Dialog.Description>

          <h3 className="mt-7 text-sm font-semibold opacity-50">
            You might also like
          </h3>
          <a
            className="bg-surface/60 group mt-2.5 flex items-center gap-3 rounded-2xl p-3 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400"
            href="/draw-icons"
            onClick={trackRelatedSkillClick}
          >
            <img
              alt=""
              className="size-9 shrink-0"
              height={drawIconsLogo.height}
              src={drawIconsLogo.src}
              width={drawIconsLogo.width}
            />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="font-semibold">draw-icons</span>
              <span className="text-sm text-pretty opacity-60">
                Icons that match your app's style
              </span>
            </span>
            <ArrowRightIcon className="mr-2 size-5 opacity-40 transition-transform group-hover:translate-x-0.5" />
          </a>

          <h3 className="mt-7 text-sm font-semibold opacity-50">
            Sponsor spots are open
          </h3>
          <ul className="mt-3.5 grid grid-cols-3 gap-3">
            {SPONSOR_SLOTS.map((slot) => (
              <li key={slot.shape}>
                <a
                  aria-label="Sponsor ronykax/skills on GitHub"
                  className={`flex aspect-5/4 items-center justify-center border-2 border-dashed border-zinc-300 text-zinc-400 transition-[rotate,border-color,color] duration-300 ease-out hover:rotate-0 hover:border-fuchsia-400 hover:text-fuchsia-600 focus-visible:rotate-0 focus-visible:border-fuchsia-400 focus-visible:text-fuchsia-600 focus-visible:outline-none ${slot.tilt}`}
                  href={SPONSOR_URL}
                  onClick={trackSponsorClick}
                  rel="noopener"
                  style={{ borderRadius: slot.shape }}
                  target="_blank"
                >
                  <PlusIcon className="size-5" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3.5 text-sm leading-relaxed text-pretty opacity-60">
            Put your logo here and on the{" "}
            <a
              className="font-semibold underline decoration-dotted underline-offset-2 hover:decoration-current focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400"
              href={REPOSITORY_URL}
              onClick={trackSponsorClick}
              rel="noopener"
              target="_blank"
            >
              GitHub repository
            </a>
            , in front of everyone who copies the prompt.
          </p>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
