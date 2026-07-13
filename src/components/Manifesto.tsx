import { Reveal } from "./ui/Reveal";
import { Eyebrow } from "./ui/Eyebrow";
import { Icon } from "./ui/Icon";
import { manifesto } from "../data/content";

export function Manifesto() {
  return (
    <section className="relative overflow-hidden bg-navy-deep py-20 text-white md:py-24">
      <div className="bg-pinstripe pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -right-16 top-10 h-72 w-72 rounded-full bg-gold/10 blur-[100px]" />

      <div className="relative mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[0.85fr_1.15fr]">
        {/* EDITAR: trocar o placeholder por uma foto real da equipe/bastidores
            (<img src="/foto-equipe.jpg" ... /> em public/) — pessoas compram de pessoas. */}
        <Reveal direction="right">
          <div className="relative rounded-xl border border-gold/30 bg-gradient-to-b from-[#13284f] to-[#0d1d3d] p-5 shadow-deep">
            <span className="corner corner-tl" />
            <span className="corner corner-tr" />
            <span className="corner corner-bl" />
            <span className="corner corner-br" />
            <div
              className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-3 rounded-lg text-white/50"
              style={{
                background:
                  "repeating-linear-gradient(135deg,#0a1830 0 14px,#0c1c39 14px 28px)",
              }}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 text-gold">
                <Icon name="handshake" size={28} />
              </span>
              <span className="max-w-[24ch] text-center text-[0.85rem]">
                〔EDITAR: foto real da equipe ou dos bastidores〕
              </span>
            </div>
            <p className="mt-4 text-center text-[0.82rem] text-white/55">
              Bastidores do trabalho com as OSCs
            </p>
          </div>
        </Reveal>

        <Reveal direction="left">
          <Eyebrow>Por que a MGX Academy existe</Eyebrow>
          <h2 className="max-w-[22ch] text-[clamp(1.7rem,3.2vw,2.45rem)]">
            O impacto do setor é enorme. O acesso ao conhecimento ainda não é.
          </h2>
          <div className="mt-6 grid gap-4 text-[1.02rem] leading-relaxed text-white/80">
            {manifesto.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <p className="mt-5 font-serif text-[1.05rem] italic text-gold-bright">
            {manifesto.signature}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {manifesto.chips.map((chip) => (
              <span
                key={chip}
                className="flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-[0.8rem] font-semibold text-gold-bright"
              >
                <Icon name="check" size={14} />
                {chip}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
