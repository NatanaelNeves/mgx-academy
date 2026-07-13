import { Reveal, RevealGroup, RevealItem } from "./ui/Reveal";
import { SectionHead } from "./ui/SectionHead";
import { Icon } from "./ui/Icon";
import { vision } from "../data/content";

export function Vision() {
  return (
    <section className="relative overflow-hidden bg-navy-deep py-20 text-white md:py-24">
      <div className="bg-pinstripe pointer-events-none absolute inset-0 opacity-50" />
      <div className="animate-drift pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-gold/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1120px] px-6">
        <SectionHead
          center
          tone="gold"
          eyebrow="O que vem por aí"
          title="Estamos apenas começando"
          text="O primeiro treinamento é só o primeiro tijolo. A plataforma vai crescer passo a passo — e quem entra agora acompanha tudo de perto:"
        />

        <RevealGroup className="mx-auto mt-11 grid max-w-[900px] grid-cols-1 gap-4 sm:grid-cols-2">
          {vision.map((item) => (
            <RevealItem
              key={item.text}
              className="flex items-center gap-4 rounded-lg border border-white/10 bg-white/5 px-5 py-4 transition-colors duration-300 hover:border-gold/35 hover:bg-white/[0.07]"
            >
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-gold/12 text-gold">
                <Icon name={item.icon} size={22} />
              </span>
              <span className="text-[0.98rem] text-white/85">{item.text}</span>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-10 text-center">
          <p className="mx-auto max-w-[46ch] font-serif text-[1.15rem] italic text-gold-bright">
            Vale a pena entrar agora — justamente porque isso está só começando.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
