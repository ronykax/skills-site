import { Dialog } from "@base-ui/react/dialog";
import checkSticker from "../../assets/make-stickers/stickers/check.svg";
import questionMarkSticker from "../../assets/make-stickers/stickers/question-mark.svg";
import { track } from "../../track";
import { CloseIcon, PlusIcon } from "./icons";
import { PROMPT_TEXT_PATH } from "./prompt";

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

const promptTextLink = (
  <a
    className="underline decoration-dotted underline-offset-2 hover:decoration-current focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400"
    href={PROMPT_TEXT_PATH}
    rel="noopener"
    target="_blank"
  >
    prompt as plain text
  </a>
);

interface CopiedDialogProps {
  copied: boolean;
  onOpenChange: (open: boolean) => void;
  open: boolean;
}

export function CopiedDialog({
  copied,
  open,
  onOpenChange,
}: CopiedDialogProps) {
  const sticker = copied ? checkSticker : questionMarkSticker;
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
            height={sticker.height}
            src={sticker.src}
            width={sticker.width}
          />
          <Dialog.Title className="mt-3 pr-10 text-2xl font-bold tracking-tight [font-variation-settings:'ROND'_100]">
            {copied ? "Prompt copied" : "Couldn't copy the prompt"}
          </Dialog.Title>
          <Dialog.Description className="mt-2 leading-relaxed opacity-60">
            {copied ? (
              <>
                Paste it into your agent to start making stickers. Nothing on
                your clipboard? Open the {promptTextLink} and copy it from
                there.
              </>
            ) : (
              <>
                Your browser blocked the clipboard. Open the {promptTextLink},
                then copy it into your agent to start making stickers.
              </>
            )}
          </Dialog.Description>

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
