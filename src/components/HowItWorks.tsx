import { RevealGroup, RevealItem } from "./ui/Reveal";
import { SectionHead } from "./ui/SectionHead";
import { Icon } from "./ui/Icon";
import { howSteps } from "../data/content";

export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-20 md:py-24">
      <div className="mx-auto max-w-[1120px] px-6">
        <SectionHead
          eyebrow="Como funciona"
          title="Entrar é simples — e não custa nada"
          text="A plataforma está sendo construída, e o cadastro garante que você não perca nenhuma liberação:"
        />

        <RevealGroup
          className="relative mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4"
          stagger={0.08}
        >
          {/* linha conectora (desktop) */}
          <div className="pointer-events-none absolute left-0 right-0 top-[26px] hidden h-px bg-gradient-to-r from-transparent via-line to-transparent lg:block" />

          {howSteps.map((step, i) => (
            <RevealItem key={step.title} className="relative">
              <div className="flex items-start gap-4 lg:flex-col lg:gap-0">
                <div className="relative flex flex-none items-center gap-2 lg:mb-4">
                  <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-gold/40 bg-paper font-serif text-[1.15rem] font-bold text-gold shadow-[0_0_0_6px_var(--color-paper)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {i < howSteps.length - 1 && (
                    <span className="hidden text-gold/50 lg:absolute lg:-right-5 lg:top-1/2 lg:block lg:-translate-y-1/2">
                      <Icon name="arrowRight" size={16} />
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="mb-1.5 font-sans text-[1rem] font-bold text-ink">
                    {step.title}
                  </h3>
                  <p className="text-[0.9rem] leading-relaxed text-muted">
                    {step.text}
                  </p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
