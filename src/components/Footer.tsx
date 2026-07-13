export function Footer() {
  return (
    <footer className="bg-[#08152C] py-14 text-[0.9rem] text-white/65">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="flex flex-wrap items-start justify-between gap-8 border-b border-white/10 pb-8">
          <div className="max-w-[30ch]">
            <div className="flex items-baseline gap-2">
              <b className="font-sans text-[1.3rem] font-extrabold text-white">
                MGX
              </b>
              <span className="text-[0.7rem] uppercase tracking-[0.3em] text-gold">
                Academy
              </span>
            </div>
            <p className="mt-3.5 font-serif italic text-white/80">
              Transformando projetos em impacto social.
            </p>
          </div>

          <div>
            <h4 className="mb-3 font-sans text-[0.85rem] uppercase tracking-[0.1em] text-white">
              Plataforma
            </h4>
            {[
              { href: "#plataforma", label: "A plataforma" },
              { href: "#treinamento", label: "Primeiro conteúdo" },
              { href: "#lista", label: "Lista Fundadora" },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="mb-2 block text-white/65 transition-colors hover:text-gold"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div>
            <h4 className="mb-3 font-sans text-[0.85rem] uppercase tracking-[0.1em] text-white">
              Contato
            </h4>
            {/* EDITAR: contatos reais (WhatsApp / e-mail / política) */}
            <a
              href="#"
              className="mb-2 block text-white/65 transition-colors hover:text-gold"
            >
              WhatsApp 〔(85) 0 0000-0000〕
            </a>
            <a
              href="mailto:guilherme@mgxconsultoria.com.br"
              className="mb-2 block text-white/65 transition-colors hover:text-gold"
            >
              guilherme@mgxconsultoria.com.br
            </a>
            <a
              href="#"
              className="mb-2 block text-white/65 transition-colors hover:text-gold"
            >
              Política de Privacidade (LGPD)
            </a>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-3 pt-6 text-[0.82rem] text-white/45">
          <span>
            © 2026 MGX Consultoria e Projetos. Todos os direitos reservados.
          </span>
          {/* EDITAR: CNPJ real */}
          <span>Fortaleza/CE · 〔CNPJ a inserir〕</span>
        </div>
      </div>
    </footer>
  );
}
