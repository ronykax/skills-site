import { Button } from "@base-ui/react/button";
import { useConsent } from "../../use-consent";

const buttonClass =
  "focus-ring h-10 cursor-pointer rounded-xl px-4 font-bold transition-colors";

export function ConsentBanner() {
  const { pending, accept, reject } = useConsent();

  if (!pending) {
    return null;
  }

  return (
    <section
      aria-label="Cookie consent"
      className="bg-soot fixed top-18 right-3 z-30 flex w-72 flex-col gap-3 rounded-3xl p-4 font-sans text-white antialiased transition-[translate,opacity] duration-300 sm:right-5 starting:-translate-y-4 starting:opacity-0"
    >
      <p className="font-medium">
        Cookies show me which parts of this page work.
      </p>
      <div className="flex gap-2">
        <Button
          className={`${buttonClass} bg-white/15 hover:bg-white/25`}
          onClick={reject}
        >
          Reject
        </Button>
        <Button
          className={`${buttonClass} text-soot bg-white hover:bg-white/85`}
          onClick={accept}
        >
          Accept
        </Button>
      </div>
    </section>
  );
}
