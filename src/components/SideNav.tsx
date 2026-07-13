import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useActiveSection } from "../hooks/useActiveSection";

const items = [
  { id: "topo", label: "Início" },
  { id: "como-funciona", label: "Como funciona" },
  { id: "plataforma", label: "A plataforma" },
  { id: "catalogo", label: "Catálogo" },
  { id: "treinamento", label: "Primeiro conteúdo" },
  { id: "lista", label: "Lista Fundadora" },
];

const ids = items.map((i) => i.id);

export function SideNav() {
  const active = useActiveSection(ids, 200);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      aria-label="Navegação por seção"
      initial={false}
      animate={{ opacity: show ? 1 : 0, x: show ? 0 : 16 }}
      transition={{ duration: 0.3 }}
      className={`fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 lg:flex ${
        show ? "" : "pointer-events-none"
      }`}
    >
      {items.map((item) => {
        const isActive = active === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="group flex items-center gap-3"
            aria-current={isActive ? "true" : undefined}
          >
            <span
              className={`whitespace-nowrap rounded-md bg-navy-deep/90 px-2.5 py-1 text-[0.72rem] font-medium text-white opacity-0 shadow-card backdrop-blur-md transition-all duration-200 group-hover:opacity-100 ${
                isActive ? "text-gold-bright" : ""
              }`}
            >
              {item.label}
            </span>
            <span className="relative flex h-3 w-3 items-center justify-center">
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? "h-3 w-3 bg-gold shadow-[0_0_0_4px_rgba(212,162,60,0.2)]"
                    : "h-2 w-2 bg-gold/35 group-hover:bg-gold/70"
                }`}
              />
            </span>
          </a>
        );
      })}
    </motion.nav>
  );
}
