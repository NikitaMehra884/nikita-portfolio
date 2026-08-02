import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/**
 * Brief intro curtain. Shows once per page load, self-dismisses, and is
 * skipped entirely for reduced-motion visitors so nothing blocks content.
 */
export function LoadingScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(true);
      return;
    }
    const timer = window.setTimeout(() => setDone(true), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          aria-hidden
          className="fixed inset-0 z-[120] flex items-center justify-center bg-background"
          exit={{ opacity: 0, filter: "blur(12px)" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              className="relative flex h-20 w-20 items-center justify-center rounded-2xl gradient-border glass"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="font-display text-2xl font-semibold tracking-tight text-foreground">
                NM
              </span>
              <motion.span
                className="absolute inset-0 rounded-2xl ring-1 ring-primary/40"
                animate={{ opacity: [0.2, 0.9, 0.2], scale: [1, 1.12, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>

            <div className="h-[2px] w-44 overflow-hidden rounded-full bg-border">
              <motion.div
                className="h-full w-full origin-left bg-linear-to-r from-primary to-primary-glow"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
