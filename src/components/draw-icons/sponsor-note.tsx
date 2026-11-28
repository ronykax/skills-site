import { Popover } from "@base-ui/react/popover";
import posthog from "posthog-js";
import { useRef } from "react";
import { QuestionIcon } from "./icons/ui-icons";

function trackOpen(open: boolean) {
  if (open) {
    posthog.capture("sponsor_note_viewed");
  }
}

export function SponsorNote() {
  const popupContainer = useRef<HTMLDivElement>(null);

  return (
    <div ref={popupContainer}>
      <p className="flex items-baseline gap-1.25">
        <span className="text-sm opacity-50">Not sponsored by</span>
        <Popover.Root onOpenChange={trackOpen}>
          <Popover.Trigger
            className="inline-flex cursor-pointer items-baseline gap-1.25 rounded-md opacity-50 transition-opacity hover:opacity-75 focus-visible:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400 data-popup-open:opacity-70"
            closeDelay={100}
            delay={150}
            openOnHover
          >
            <span className="font-logo text-sm font-black tracking-[-0.075em] uppercase italic">
              ANYONE
            </span>
            <QuestionIcon className="size-3.25 self-center" />
          </Popover.Trigger>
          <Popover.Portal container={popupContainer}>
            <Popover.Positioner side="top" sideOffset={8}>
              <Popover.Popup className="bg-foreground/65 text-background w-80 origin-(--transform-origin) rounded-2xl p-4 text-sm leading-relaxed shadow-lg backdrop-blur-md transition-[scale,opacity] duration-150 ease-out outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
                <Popover.Title className="font-semibold">
                  This spot is open
                </Popover.Title>
                <Popover.Description className="mt-1 opacity-70">
                  No company or individual sponsors this project yet. Sponsors
                  get their name or logo shown here, with a link back to their
                  site.
                </Popover.Description>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      </p>
    </div>
  );
}
