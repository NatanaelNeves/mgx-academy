import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "./ui/Reveal";
import { Eyebrow } from "./ui/Eyebrow";
import { faqs } from "../data/content";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-paper-2 py-20 md:py-24">
      <div className="mx-auto max-w-[1120px] px-6">
        <Reveal className="mx-auto max-w-[62ch] text-center">
          <Eyebrow tone="dark" className="justify-center">
            Dúvidas frequentes
          </Eyebrow>
          <h2 className="text-[clamp(1.7rem,3.2vw,2.45rem)]">Antes de começar</h2>
        </Reveal>

        <Reveal className="mx-auto mt-11 max-w-[760px]">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-b border-[#E1DACA]">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span
                    className={`text-[1.05rem] font-semibold transition-colors ${
                      isOpen ? "text-gold" : "text-ink"
                    }`}
                  >
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-6 w-6 flex-none items-center justify-center text-[1.5rem] leading-none text-gold"
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-8 text-[0.98rem] text-muted">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
