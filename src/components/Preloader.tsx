import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const prefersReduced =
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export function Preloader() {
  // Skip the intro entirely when the page loads in a background tab —
  // rAF is paused there, so the exit animation would never run.
  const [done, setDone] = useState(
    () => typeof document !== "undefined" && document.visibilityState === "hidden",
  );

  useEffect(() => {
    if (prefersReduced || done) {
      setDone(true);
      return;
    }
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => setDone(true), 1500);
    // safety: if the tab is hidden mid-intro, finish immediately
    const onVis = () => {
      if (document.visibilityState === "hidden") setDone(true);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      clearTimeout(t);
      document.removeEventListener("visibilitychange", onVis);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  if (prefersReduced) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-navy-deep"
        >
          <div className="bg-pinstripe pointer-events-none absolute inset-0 opacity-40" />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-baseline gap-2 text-white"
          >
            <span className="font-sans text-[2.4rem] font-extrabold tracking-[0.02em]">
              MGX
            </span>
            <span className="text-[0.8rem] font-medium uppercase tracking-[0.34em] text-gold">
              Academy
            </span>
          </motion.div>

          {/* drawing gold line */}
          <div className="relative mt-5 h-px w-44 overflow-hidden bg-white/10">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full bg-gradient-to-r from-transparent via-gold to-gold-bright"
            />
          </div>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="relative mt-4 text-[0.72rem] uppercase tracking-[0.24em] text-white/45"
          >
            Educação para o terceiro setor
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
