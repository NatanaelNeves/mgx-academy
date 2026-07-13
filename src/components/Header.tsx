import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "./ui/Button";
import { useActiveSection } from "../hooks/useActiveSection";

const links = [
  { href: "#plataforma", id: "plataforma", label: "A plataforma" },
  { href: "#catalogo", id: "catalogo", label: "Catálogo" },
  { href: "#treinamento", id: "treinamento", label: "Primeiro conteúdo" },
  { href: "#lista", id: "lista", label: "Lista Fundadora" },
];

const sectionIds = links.map((l) => l.id);

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-navy-deep/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1120px] items-center justify-between px-6 py-4">
          {/* Wordmark — EDITAR: trocar por <img src="logo-mgx.png" /> se preferir */}
          <a href="#topo" className="flex items-baseline gap-2 text-white">
            <span className="font-sans text-[1.5rem] font-extrabold tracking-[0.02em]">
              MGX
            </span>
            <span className="text-[0.7rem] font-medium uppercase tracking-[0.34em] text-gold">
              Academy
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => {
              const isActive = active === l.id;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  className={`group relative text-[0.92rem] font-medium transition-colors ${
                    isActive ? "text-white" : "text-white/75 hover:text-white"
                  }`}
                >
                  {l.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              );
            })}
            <Button href="#lista" size="sm" magnetic={false}>
              Quero fazer parte
            </Button>
          </nav>

          {/* Mobile toggle */}
          <button
            aria-label="Abrir menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] md:hidden"
          >
            <span
              className={`h-0.5 w-6 bg-white transition-all duration-300 ${
                open ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-6 bg-white transition-all duration-300 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-6 bg-white transition-all duration-300 ${
                open ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-white/10 bg-navy-deep/95 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-[1120px] flex-col gap-1 px-6 py-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-3 text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {l.label}
                </a>
              ))}
              <Button
                href="#lista"
                size="sm"
                className="mt-2"
                onClick={() => setOpen(false)}
              >
                Quero fazer parte
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
