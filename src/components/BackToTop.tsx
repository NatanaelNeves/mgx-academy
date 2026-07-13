import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "./ui/Icon";

export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 1200);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.6, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 12 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -3 }}
          onClick={() =>
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
          aria-label="Voltar ao topo"
          className="fixed bottom-6 right-6 z-40 flex h-12 w-12 rotate-[-90deg] items-center justify-center rounded-full border border-gold/40 bg-navy-deep/90 text-gold shadow-deep backdrop-blur-md transition-colors hover:bg-gold hover:text-navy-deep max-md:bottom-20"
        >
          <Icon name="arrowRight" size={22} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
