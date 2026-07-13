import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal, RevealGroup, RevealItem } from "./ui/Reveal";
import { SectionHead } from "./ui/SectionHead";
import { Icon } from "./ui/Icon";
import { Spotlight } from "./ui/Spotlight";
import { behindIntro, founder, guestAreas } from "../data/content";

/* Foto real (public/guilherme.jpg); se o arquivo não existir,
   cai para o avatar de iniciais sem quebrar o layout. */
function FounderPhoto() {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-28 w-28 flex-none items-center justify-center rounded-full bg-gradient-to-br from-gold to-[#9c6f23] font-serif text-[2.2rem] font-bold text-[#10213F]">
        {founder.initials}
      </div>
    );
  }

  return (
    <div className="relative h-28 w-28 flex-none">
      <img
        src={founder.photo}
        alt={founder.name}
        onError={() => setFailed(true)}
        className="h-28 w-28 rounded-full border-2 border-gold/60 object-cover shadow-card"
      />
      <span className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-gold text-navy-deep shadow-gold">
        <Icon name="check" size={16} />
      </span>
    </div>
  );
}

export function Team() {
  return (
    <section
      id="quem-somos"
      className="relative overflow-hidden bg-navy-deep py-20 text-white md:py-24"
    >
      <div className="bg-pinstripe pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -left-16 bottom-0 h-72 w-72 rounded-full bg-gold/10 blur-[100px]" />

      <div className="relative mx-auto max-w-[1120px] px-6">
        <SectionHead
          tone="gold"
          eyebrow="Quem somos"
          title="Quem está por trás da MGX Academy"
          text={behindIntro}
        />

        {/* fundador */}
        <Reveal className="mt-11">
          <Spotlight className="rounded-xl">
            <div className="relative flex flex-col gap-6 overflow-hidden rounded-xl border border-gold/30 bg-white/5 p-8 sm:flex-row sm:items-center">
              <span className="corner corner-tl" />
              <span className="corner corner-br" />
              <FounderPhoto />
              <div>
                <h3 className="text-[1.4rem] text-white">{founder.name}</h3>
                <div className="mb-3 font-sans text-[0.88rem] font-semibold text-gold">
                  {founder.role}
                </div>
                <p className="max-w-[68ch] text-[0.95rem] text-white/75">
                  {founder.bio}
                </p>
              </div>
            </div>
          </Spotlight>
        </Reveal>

        {/* especialistas convidados */}
        <Reveal className="mt-12 mb-5">
          <h3 className="font-sans text-[1.02rem] font-bold text-white">
            Especialistas convidados
          </h3>
          <p className="mt-1 max-w-[62ch] text-[0.92rem] text-white/60">
            A Academy não vai ser feita por uma pessoa só. Cada nova área terá
            especialistas convidados — gente que vive o tema na prática,
            apresentada junto com cada lançamento.
          </p>
        </Reveal>

        <RevealGroup
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
          stagger={0.06}
        >
          {guestAreas.map((g) => (
            <RevealItem key={g.area}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="flex h-full flex-col items-center gap-3 rounded-xl border border-white/12 bg-white/5 p-6 text-center transition-colors duration-300 hover:border-gold/40 hover:bg-white/[0.07]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-dashed border-gold/50 text-gold">
                  <Icon name={g.icon} size={22} />
                </span>
                <span className="text-[0.95rem] font-semibold leading-snug text-white">
                  {g.area}
                </span>
                <span className="rounded-full bg-white/8 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-white/55">
                  Em breve
                </span>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
