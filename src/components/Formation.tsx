import { Reveal } from "./ui/Reveal";
import { SectionHead } from "./ui/SectionHead";
import { Icon } from "./ui/Icon";
import { Button } from "./ui/Button";
import { firstTraining } from "../data/content";

export function Formation() {
  return (
    <section id="treinamento" className="bg-paper-2 py-20 md:py-24">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <SectionHead
              eyebrow={firstTraining.eyebrow}
              title={firstTraining.title}
              text={firstTraining.text}
            />

            <Reveal className="mt-8">
              <ul className="grid gap-4">
                {firstTraining.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-4 rounded-lg border border-[#E6E0D2] bg-white px-5 py-4"
                  >
                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-gold/12 text-gold">
                      <Icon name="check" size={20} />
                    </span>
                    <span className="text-[0.97rem] text-ink">{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* card CTA — leva à Lista Fundadora */}
          <Reveal direction="left">
            <aside className="relative overflow-hidden rounded-2xl bg-navy p-8 text-white shadow-card sm:p-9">
              <span className="corner corner-tl" />
              <span className="corner corner-tr" />
              <span className="corner corner-bl" />
              <span className="corner corner-br" />
              <div className="bg-pinstripe pointer-events-none absolute inset-0 opacity-40" />

              <div className="relative">
                <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold-bright">
                  <span className="animate-pulse-ring inline-block h-1.5 w-1.5 rounded-full bg-gold" />
                  {firstTraining.ctaTitle}
                </span>
                <p className="text-[1.02rem] leading-relaxed text-white/85">
                  {firstTraining.ctaText}
                </p>
                <div className="mt-7 grid gap-3">
                  <Button href="#lista" size="md" className="w-full">
                    {firstTraining.ctaButton}
                  </Button>
                  <p className="text-center text-[0.8rem] text-white/55">
                    Sem spam — só o aviso e as novidades que importam.
                  </p>
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
