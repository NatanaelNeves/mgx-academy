import { Reveal, RevealGroup, RevealItem } from "./ui/Reveal";
import { SectionHead } from "./ui/SectionHead";
import { Icon } from "./ui/Icon";
import { roadmap } from "../data/content";

/* Poster-like gradients alternated across the roadmap cards. */
const posters = [
  "linear-gradient(160deg,#3a2f14 0%,#0d1d3d 75%)",
  "linear-gradient(160deg,#1C3160 0%,#0d1d3d 70%)",
  "linear-gradient(160deg,#14264B 0%,#091530 70%)",
  "linear-gradient(160deg,#2a2340 0%,#0d1d3d 75%)",
  "linear-gradient(160deg,#0f2c46 0%,#0a1830 70%)",
];

export function Catalog() {
  return (
    <section
      id="catalogo"
      className="rule-gold-top relative overflow-hidden bg-navy-deep py-20 text-white md:py-24"
    >
      <div className="bg-pinstripe pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute -left-20 top-0 h-80 w-80 rounded-full bg-gold/10 blur-[110px]" />

      <div className="relative mx-auto max-w-[1120px] px-6">
        <SectionHead
          tone="gold"
          eyebrow="O que está sendo construído"
          title="Um catálogo que vai crescer passo a passo"
          text="Aqui é onde os conteúdos da MGX vão morar: formações, treinamentos, materiais e ferramentas — publicados à medida que ficarem prontos. Isto é o que está na mesa agora:"
        />

        <RevealGroup
          stagger={0.06}
          className="-mx-6 mt-12 flex snap-x gap-4 overflow-x-auto px-6 pb-2 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0"
        >
          {roadmap.map((item, i) => (
            <RevealItem key={item.tag}>
              <div
                className={`group relative w-[230px] flex-none snap-start overflow-hidden rounded-lg border transition-all duration-300 hover:-translate-y-1.5 lg:w-auto ${
                  item.featured
                    ? "border-gold/50 shadow-gold hover:border-gold"
                    : "border-white/10 hover:border-gold/40"
                }`}
              >
                <div
                  className="relative flex aspect-[3/4] flex-col p-5"
                  style={{ background: posters[i % posters.length] }}
                >
                  <div className="bg-pinstripe pointer-events-none absolute inset-0 opacity-40" />
                  {item.featured && (
                    <>
                      <span className="corner corner-tl" />
                      <span className="corner corner-br" />
                    </>
                  )}
                  <div className="relative flex items-start justify-between gap-2">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-lg transition-colors duration-300 ${
                        item.featured
                          ? "bg-gold text-navy-deep"
                          : "bg-gold/12 text-gold group-hover:bg-gold group-hover:text-navy-deep"
                      }`}
                    >
                      <Icon name={item.icon} size={22} />
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.12em] backdrop-blur ${
                        item.featured
                          ? "bg-gold text-navy-deep"
                          : "border border-gold/35 bg-navy-deep/70 text-gold-bright"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <div className="relative mt-auto">
                    <h4 className="font-serif text-[1.2rem] font-semibold leading-snug text-white">
                      {item.tag}
                    </h4>
                    <span className="my-3 block h-px w-10 bg-gold/50" />
                    <p className="text-[0.85rem] leading-relaxed text-white/65">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* gatilho sóbrio de antecipação */}
        <Reveal className="mt-12">
          <div className="flex flex-col items-center gap-3 text-center">
            <p className="max-w-[54ch] text-[0.95rem] text-white/65">
              Nada aqui é promessa de data ou de tema fechado — é o que está na
              mesa de trabalho agora. Quem está na Lista Fundadora vê tudo
              chegar primeiro.
            </p>
            <a
              href="#lista"
              className="inline-flex items-center gap-2 rounded-md border border-gold/40 px-6 py-3 text-[0.92rem] font-bold text-gold-bright transition-colors hover:bg-gold hover:text-navy-deep"
            >
              Quero acompanhar de perto
              <Icon name="arrowRight" size={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
