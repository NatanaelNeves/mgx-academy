import { RevealGroup, RevealItem } from "./ui/Reveal";
import { SectionHead } from "./ui/SectionHead";
import { testimonials } from "../data/content";

export function Testimonials() {
  return (
    <section className="bg-paper-2 py-20 md:py-24">
      <div className="mx-auto max-w-[1120px] px-6">
        <SectionHead
          center
          eyebrow="Quem já trabalhou com a gente"
          title="O que dizem as organizações que acompanhamos"
          text="A Academy é nova — o trabalho por trás dela, não. Alguns resultados de quem já aplicou nosso método no dia a dia:"
        />

        <RevealGroup className="mt-11 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <RevealItem
              key={i}
              className="group flex h-full flex-col rounded-xl border border-[#E6E0D2] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-gold/12 px-3 py-1 text-[0.74rem] font-bold uppercase tracking-[0.08em] text-gold">
                {t.highlight}
              </span>

              <p className="mt-4 flex-1 text-[0.98rem] italic text-ink">
                <span className="mr-1 font-serif text-[1.4rem] leading-none text-gold">
                  &ldquo;
                </span>
                {t.quote}
              </p>

              <div className="mt-5 flex items-center gap-3 border-t border-[#E6E0D2] pt-5">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-gradient-to-br from-navy to-navy-soft font-serif text-[0.95rem] font-bold text-gold-bright">
                  {t.initials}
                </span>
                <div className="leading-tight">
                  <div className="text-[0.9rem] font-bold text-ink">
                    {t.name}
                  </div>
                  <div className="text-[0.8rem] text-muted">
                    {t.role} · {t.org}
                  </div>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
