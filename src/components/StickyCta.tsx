import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "./ui/Button";

export function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.body.scrollHeight - window.innerHeight;
      // show after the hero, hide near the very bottom (CTA final already visible)
      setShow(y > 700 && y < max - 700);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/20 bg-navy-deep/90 px-5 py-3 backdrop-blur-xl md:hidden"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="leading-tight">
              <div className="font-serif text-[1.1rem] font-bold text-white">
                A Academy está nascendo
              </div>
              <div className="text-[0.72rem] text-white/60">
                acompanhe desde o início
              </div>
            </div>
            <Button href="#lista" size="sm" magnetic={false}>
              Quero fazer parte
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
