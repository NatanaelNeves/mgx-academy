import { motion } from "framer-motion";
import { Reveal, RevealGroup, RevealItem } from "./ui/Reveal";
import { SectionHead } from "./ui/SectionHead";
import { Icon } from "./ui/Icon";
import { ecosystem } from "../data/content";

export function Platform() {
  return (
    <section id="plataforma" className="bg-paper-2 py-20 md:py-24">
      <div className="mx-auto max-w-[1120px] px-6">
        <SectionHead
          eyebrow="A plataforma"
          title="Um lugar para onde você vai voltar muitas vezes"
          text="A MGX Academy não é um curso que você faz e esquece. É uma plataforma de educação continuada: a cada visita, algo novo — uma formação, um modelo de documento, uma ferramenta. Isso é o que estamos montando, peça por peça:"
        />

        <RevealGroup
          className="mt-11 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
          stagger={0.05}
        >
          {ecosystem.map((item) => (
            <RevealItem key={item.label}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="flex h-full flex-col items-center gap-3 rounded-xl border border-[#E6E0D2] bg-white p-6 text-center transition-shadow duration-300 hover:shadow-card"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold">
                  <Icon name={item.icon} size={24} />
                </span>
                <span className="text-[0.95rem] font-semibold leading-snug text-ink">
                  {item.label}
                </span>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-8 text-center">
          <p className="mx-auto max-w-[56ch] text-[0.95rem] text-muted">
            Tudo isso está sendo construído passo a passo, em público — e quem
            entra agora acompanha cada peça chegando.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
