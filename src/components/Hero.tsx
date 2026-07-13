import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { Button } from "./ui/Button";
import { Icon } from "./ui/Icon";
import { VideoModal } from "./VideoModal";

export function Hero() {
  const [videoOpen, setVideoOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yText = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const yCard = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // mouse parallax for decorative layers
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const blobAX = useTransform(sx, [-0.5, 0.5], [-28, 28]);
  const blobAY = useTransform(sy, [-0.5, 0.5], [-22, 22]);
  const blobBX = useTransform(sx, [-0.5, 0.5], [22, -22]);
  const blobBY = useTransform(sy, [-0.5, 0.5], [18, -18]);
  const cardTiltX = useTransform(sy, [-0.5, 0.5], [6, -6]);
  const cardTiltY = useTransform(sx, [-0.5, 0.5], [-6, 6]);

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="topo"
      ref={ref}
      onMouseMove={onMouseMove}
      className="rule-gold-top relative overflow-hidden bg-navy-deep pb-24 pt-[150px] text-white"
    >
      {/* gradient + aurora blobs */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 85% -10%, rgba(28,49,96,.9), transparent 60%)",
        }}
      />
      <div className="bg-pinstripe pointer-events-none absolute inset-0 opacity-50" />
      <motion.div
        style={{ x: blobAX, y: blobAY }}
        className="animate-drift pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-gold/15 blur-[90px]"
      />
      <motion.div
        style={{ x: blobBX, y: blobBY }}
        className="animate-drift pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-navy-soft/50 blur-[100px] [animation-delay:-6s]"
      />

      <div className="relative mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div style={{ y: yText, opacity: fade }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-gold-bright"
          >
            <span className="animate-pulse-ring inline-block h-2 w-2 rounded-full bg-gold" />
            A MGX Academy está nascendo
          </motion.div>

          <motion.h1
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.045, delayChildren: 0.2 } },
            }}
            initial="hidden"
            animate="show"
            className="flex max-w-[15ch] flex-wrap text-[clamp(2.3rem,4.6vw,3.6rem)] font-semibold"
          >
            {[
              "O",
              "começo",
              "de",
              "uma",
              "nova",
              "plataforma",
              "de",
              "educação",
              "para",
              "o",
              { t: "Terceiro", gold: true },
              { t: "Setor.", gold: true },
            ].map((w, i) => {
              const word = typeof w === "string" ? w : w.t;
              const gold = typeof w !== "string" && w.gold;
              return (
                <span key={i} className="inline-block overflow-hidden pb-1">
                  <motion.span
                    variants={{
                      hidden: { y: "110%", opacity: 0 },
                      show: {
                        y: 0,
                        opacity: 1,
                        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                      },
                    }}
                    className={`mr-[0.28em] inline-block ${
                      gold ? "gold-text" : ""
                    }`}
                  >
                    {word}
                  </motion.span>
                </span>
              );
            })}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mt-6 max-w-[48ch] text-[clamp(1.05rem,1.5vw,1.2rem)] text-white/80"
          >
            A MGX Academy está sendo construída para reunir formações, cursos,
            materiais e ferramentas em um único lugar. Estamos preparando os
            primeiros conteúdos — e queremos que você acompanhe essa jornada
            desde o início.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38 }}
            className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center"
          >
            <Button href="#lista" size="md">
              Quero fazer parte
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Button>
            <button
              onClick={() => setVideoOpen(true)}
              className="group inline-flex items-center gap-3 text-[0.95rem] font-medium text-white/80 transition-colors hover:text-white"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition-colors group-hover:border-gold group-hover:bg-gold/10">
                <span className="ml-0.5 border-y-[6px] border-l-[10px] border-y-transparent border-l-white transition-colors group-hover:border-l-gold" />
              </span>
              Ver prévia da plataforma
            </button>
          </motion.div>

          <p className="mt-4 text-[0.9rem] text-white/65">
            O primeiro conteúdo será um{" "}
            <a
              href="#treinamento"
              className="font-semibold text-gold-bright underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold"
            >
              treinamento liberado sem custo
            </a>
            {" "}— quem está na lista é avisado primeiro.
          </p>

          {/* mini selos de credibilidade */}
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/12 pt-6">
            {[
              "Feita por quem vive o setor",
              "Construída em público",
              "Você acompanha desde o início",
            ].map((item) => (
              <span
                key={item}
                className="flex items-center gap-2 text-[0.85rem] text-white/70"
              >
                <span className="text-gold">
                  <Icon name="check" size={16} />
                </span>
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        {/* media card */}
        <motion.div
          style={{
            y: yCard,
            rotateX: cardTiltX,
            rotateY: cardTiltY,
            transformPerspective: 900,
          }}
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-xl border border-gold/30 bg-gradient-to-b from-[#13284f] to-[#0d1d3d] p-6 shadow-deep [transform-style:preserve-3d]"
        >
          <span className="corner corner-tl" />
          <span className="corner corner-tr" />
          <span className="corner corner-bl" />
          <span className="corner corner-br" />

          <button
            onClick={() => setVideoOpen(true)}
            className="group relative flex aspect-video w-full flex-col items-center justify-center gap-3.5 overflow-hidden rounded-lg text-white/60"
            style={{
              background:
                "repeating-linear-gradient(135deg,#0a1830 0 14px,#0c1c39 14px 28px)",
            }}
          >
            <span className="animate-pulse-ring flex h-16 w-16 items-center justify-center rounded-full bg-gold transition-transform duration-300 group-hover:scale-110">
              <span className="ml-1 border-y-[11px] border-l-[18px] border-y-transparent border-l-[#10213F]" />
            </span>
            <span className="text-sm font-medium tracking-wide">
              Conheça a MGX Academy
            </span>
            <span className="pointer-events-none absolute inset-0 bg-gold/0 transition-colors duration-300 group-hover:bg-gold/5" />
          </button>
          <div className="mt-4 text-center text-[0.85rem] text-white/60">
            Uma prévia do que estamos construindo
          </div>
        </motion.div>
      </div>

      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </section>
  );
}
