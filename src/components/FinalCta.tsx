import { Reveal } from "./ui/Reveal";
import { Button } from "./ui/Button";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-navy-deep py-24 text-center text-white md:py-28">
      <div className="bg-pinstripe pointer-events-none absolute inset-0 opacity-50" />
      <div className="animate-drift pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/12 blur-[120px]" />

      <div className="relative mx-auto max-w-[1120px] px-6">
        <Reveal>
          <h2 className="mx-auto max-w-[20ch] text-[clamp(1.9rem,3.6vw,2.8rem)]">
            Estamos construindo isso em público. Faça parte desde o início.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-[54ch] text-white/78">
            A Academy não está lançando um curso — está lançando uma
            plataforma. O primeiro treinamento é só a primeira experiência
            dentro dela. Quem entra agora acompanha tudo desde o começo.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="#lista" size="lg">
              Quero fazer parte desde o início
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Button>
            <Button
              href="#como-funciona"
              size="lg"
              variant="ghost"
              magnetic={false}
            >
              Entenda como funciona
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
