import { useState } from "react";
import { Reveal } from "./ui/Reveal";
import { Eyebrow } from "./ui/Eyebrow";
import { Icon } from "./ui/Icon";
import { manifesto } from "../data/content";

export function Manifesto() {
  const [videoFailed, setVideoFailed] = useState(false);
  return (
    <section className="relative overflow-hidden bg-navy-deep py-20 text-white md:py-24">
      <div className="bg-pinstripe pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -right-16 top-10 h-72 w-72 rounded-full bg-gold/10 blur-[100px]" />

      <div className="relative mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal direction="right">
          <div className="relative overflow-hidden rounded-[1.4rem] border border-gold/60 bg-gradient-to-b from-[#13284f] to-[#0d1d3d] p-[0.7rem] shadow-[0_0_0_1px_rgba(212,162,60,0.18),0_24px_70px_rgba(0,0,0,0.28)]">
            <span className="corner corner-tl" />
            <span className="corner corner-tr" />
            <span className="corner corner-bl" />
            <span className="corner corner-br" />
            <div className="relative overflow-hidden rounded-[1rem] border border-gold/35 bg-[#0c1c39]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(233,193,115,0.16),_transparent_45%)]" />
              {videoFailed ? (
                <img
                  src="/manifesto-reel.svg"
                  alt="Animação representando a construção da MGX Academy para o Terceiro Setor"
                  className="aspect-[4/5] w-full rounded-[1rem] object-cover"
                />
              ) : (
                <video
                  src="/REELS PARA INCLUIR.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster="/manifesto-reel.svg"
                  className="aspect-[4/5] w-full rounded-[1rem] object-cover"
                  onError={() => setVideoFailed(true)}
                />
              )}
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
