import { Button } from "@base-ui/react/button";
import { useConsent } from "../../use-consent";

const buttonClass =
  "inline-flex h-8 cursor-pointer items-center rounded-full px-3.5 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400";

export function ConsentBanner() {
  const { pending, accept, reject } = useConsent();

  if (!pending) {
    return null;
  }

  return (
    <section
      aria-label="Cookie consent"
      className="bg-background text-foreground ring-foreground/10 fixed inset-x-4 bottom-4 z-50 flex flex-col gap-3 rounded-2xl p-4 text-sm shadow-lg ring-1 sm:left-auto sm:w-80"
    >
      <p>
        Cookies help me see what's working and make this site better for you.
      </p>
      <div className="flex justify-end gap-2">
        <Button
          className={`${buttonClass} bg-foreground/8 hover:bg-foreground/12`}
          onClick={reject}
        >
          Reject
        </Button>
        <Button
          className={`${buttonClass} bg-foreground text-background hover:bg-foreground/85`}
          onClick={accept}
        >
          Accept
        </Button>
      </div>
    </section>
  );
}
