import { trustLogos } from "../data/content";

export function TrustMarquee() {
  // duplicate the list so the -50% translate loops seamlessly
  const items = [...trustLogos, "Lei 13.019/2014", "Transferegov", ...trustLogos];

  return (
    <section
      aria-label="Experiência da equipe"
      className="border-y border-[#E6E0D2] bg-paper py-8"
    >
      <div className="mx-auto max-w-[1120px] px-6">
        <p className="mb-5 text-center text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-muted">
          Conteúdo de quem já atuou em projetos e plataformas vinculados a
        </p>
      </div>

      <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="animate-marquee flex w-max items-center gap-12 group-hover:[animation-play-state:paused]">
          {items.map((logo, i) => (
            <span
              key={`${logo}-${i}`}
              className="flex items-center gap-12 whitespace-nowrap font-serif text-[1.35rem] font-semibold text-ink/55"
            >
              {logo}
              <span className="text-gold" aria-hidden>
                ◆
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
