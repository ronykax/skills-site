import { Button } from "@base-ui/react/button";
import { Dialog } from "@base-ui/react/dialog";
import { useEffect, useState } from "react";
import cookieSticker from "../../assets/make-stickers/stickers/cookie.svg";
import { useConsent } from "../../use-consent";

const DELAY_AFTER_LOAD_MS = 1200;

const buttonClass =
  "inline-flex h-9 cursor-pointer items-center rounded-full px-4 font-semibold transition-[background-color,scale] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400 active:scale-97";

function useShownAfterLoad() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const showLater = () => {
      timeout = setTimeout(() => setShown(true), DELAY_AFTER_LOAD_MS);
    };

    if (document.readyState === "complete") {
      showLater();
    } else {
      window.addEventListener("load", showLater, { once: true });
    }

    return () => {
      window.removeEventListener("load", showLater);
      clearTimeout(timeout);
    };
  }, []);

  return shown;
}

export function ConsentBanner() {
  const { pending, accept, reject } = useConsent();
  const shown = useShownAfterLoad();

  return (
    <Dialog.Root disablePointerDismissal modal={false} open={pending && shown}>
      <Dialog.Portal>
        <Dialog.Popup
          aria-label="Cookie consent"
          className="text-foreground fixed inset-x-4 bottom-4 z-50 flex flex-col gap-4 rounded-[1.75rem] bg-white px-5 pt-9 pb-5 font-sans shadow-md ring-1 ring-black/10 transition-[scale,opacity] duration-200 ease-out outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 sm:left-auto sm:w-84"
          finalFocus={false}
          initialFocus={false}
        >
          <img
            alt=""
            className="pointer-events-none absolute -top-8 left-4 size-16 select-none"
            height={cookieSticker.height}
            src={cookieSticker.src}
            width={cookieSticker.width}
          />
          <Dialog.Description className="leading-relaxed text-pretty">
            Cookies help me see what's working and make this site better for
            you.
          </Dialog.Description>
          <div className="flex justify-end gap-2">
            <Button
              className={`${buttonClass} bg-surface hover:bg-zinc-200`}
              onClick={reject}
            >
              Reject
            </Button>
            <Button
              className={`${buttonClass} bg-foreground text-background hover:bg-zinc-800`}
              onClick={accept}
            >
              Accept
            </Button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
