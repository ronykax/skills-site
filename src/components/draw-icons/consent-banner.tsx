import { Button } from "@base-ui/react/button";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useConsent } from "../../use-consent";

const buttonClass =
  "inline-flex h-8 cursor-pointer items-center rounded-full px-3.5 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400";

export function ConsentBanner() {
  const { pending, accept, reject } = useConsent();

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {pending && (
          <motion.section
            animate={{ opacity: 1, scale: 1, y: 0 }}
            aria-label="Cookie consent"
            className="bg-background text-foreground ring-foreground/10 fixed inset-x-4 bottom-4 z-50 flex origin-bottom flex-col gap-3 rounded-2xl p-4 text-sm shadow-lg ring-1 sm:left-auto sm:w-80 sm:origin-bottom-right"
            exit={{
              opacity: 0,
              scale: 0.96,
              y: 8,
              transition: { duration: 0.15 },
            }}
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            transition={{
              type: "spring",
              bounce: 0.3,
              duration: 0.5,
              delay: 0.4,
            }}
          >
            <p>
              Cookies help me see what's working and make this site better for
              you.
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
          </motion.section>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
