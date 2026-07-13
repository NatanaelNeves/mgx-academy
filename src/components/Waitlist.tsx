import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, RevealGroup, RevealItem } from "./ui/Reveal";
import { Eyebrow } from "./ui/Eyebrow";
import { Icon } from "./ui/Icon";
import { waitlist, WAITLIST_FORM_ACTION } from "../data/content";

const inputClass =
  "h-[52px] w-full rounded-md border border-[#D8D0BC] bg-white px-4 text-[0.95rem] text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-gold focus:ring-2 focus:ring-gold/25";

export function Waitlist() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    // EDITAR: quando WAITLIST_FORM_ACTION apontar para o provedor real
    // (Mailchimp/RD/Brevo/Kiwify), remova o preventDefault para enviar de fato.
    if (!WAITLIST_FORM_ACTION) {
      e.preventDefault();
      setSent(true);
    }
  };

  return (
    <section id="lista" className="bg-paper py-20 md:py-24">
      <div className="mx-auto max-w-[1120px] px-6">
        <Reveal className="mx-auto max-w-[68ch] text-center">
          <Eyebrow tone="dark" className="justify-center">
            {waitlist.eyebrow}
          </Eyebrow>
          <h2 className="text-[clamp(1.7rem,3.2vw,2.45rem)]">{waitlist.title}</h2>
          <p className="mx-auto mt-4 text-[1.05rem] text-muted">
            {waitlist.text}
          </p>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-[980px] grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          {/* benefícios */}
          <RevealGroup className="grid gap-3" stagger={0.05}>
            {waitlist.benefits.map((b) => (
              <RevealItem
                key={b.text}
                className="flex items-center gap-4 rounded-lg border border-[#E6E0D2] bg-white px-5 py-3.5"
              >
                <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-gold/12 text-gold">
                  <Icon name={b.icon} size={20} />
                </span>
                <span className="text-[0.93rem] font-medium text-ink">
                  {b.text}
                </span>
              </RevealItem>
            ))}
          </RevealGroup>

          {/* formulário */}
          <Reveal direction="left">
            <div className="rounded-2xl border border-gold/30 bg-white p-7 shadow-card sm:p-8">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-start gap-4"
                  >
                    <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-gold text-navy-deep">
                      <Icon name="check" size={22} />
                    </span>
                    <div>
                      <h3 className="mb-1 font-sans text-[1.05rem] font-bold">
                        Bem-vindo(a) à Lista Fundadora
                      </h3>
                      <p className="text-[0.95rem] text-muted">
                        {waitlist.success}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    exit={{ opacity: 0, y: -10 }}
                    action={WAITLIST_FORM_ACTION || undefined}
                    method="post"
                    onSubmit={onSubmit}
                    className="grid gap-3.5"
                  >
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder={waitlist.fields.name}
                      aria-label={waitlist.fields.name}
                      className={inputClass}
                    />
                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder={waitlist.fields.email}
                        aria-label={waitlist.fields.email}
                        className={inputClass}
                      />
                      <input
                        type="tel"
                        name="whatsapp"
                        required
                        placeholder={waitlist.fields.whatsapp}
                        aria-label={waitlist.fields.whatsapp}
                        className={inputClass}
                      />
                    </div>
                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <input
                        type="text"
                        name="organization"
                        placeholder={waitlist.fields.org}
                        aria-label={waitlist.fields.org}
                        className={inputClass}
                      />
                      <input
                        type="text"
                        name="role"
                        placeholder={waitlist.fields.role}
                        aria-label={waitlist.fields.role}
                        className={inputClass}
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn-shine relative mt-1 h-[54px] rounded-md bg-gold px-6 font-bold text-[#10213F] shadow-gold transition-[background,transform] duration-200 hover:-translate-y-0.5 hover:bg-gold-bright"
                    >
                      <span className="relative z-[2]">{waitlist.button}</span>
                    </button>
                    <p className="text-center text-[0.8rem] text-muted">
                      {waitlist.privacy}
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
