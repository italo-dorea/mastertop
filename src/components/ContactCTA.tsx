import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const CONTACTS = [
  {
    label: "WhatsApp",
    value: "(71) 99945-4369",
    href: "https://wa.me/5571999454369",
    external: true,
    valueClass: "text-2xl sm:text-3xl",
  },
  {
    label: "E-mail",
    value: "comercial@mastertopempreendimentos.com.br",
    href: "mailto:comercial@mastertopempreendimentos.com.br",
    external: false,
    valueClass: "text-sm min-[400px]:text-base sm:text-xl break-all",
  },
];

export default function ContactCTA() {
  return (
    <section className="theme-navy relative overflow-hidden py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-8">
        <ScrollReveal direction="left">
          <h2 className="text-3xl font-bold leading-tight text-white [text-wrap:balance] sm:text-4xl md:text-5xl">
            Vamos conversar?
          </h2>
          <p className="mt-5 max-w-[34rem] text-base leading-relaxed text-slate-300 [text-wrap:pretty] sm:text-lg">
            Quer saber mais sobre nossas entregas, tirar dúvidas ou propor uma parceria? Estamos à disposição para ouvir você.
          </p>
          <p className="mt-8 max-w-[34rem] text-lg font-bold leading-snug text-mastertop-gold !text-left [text-wrap:balance] sm:text-xl">
            Uma reputação construída com transparência e eficácia
          </p>
        </ScrollReveal>

        <ScrollReveal direction="right" delay={150}>
          <ul className="divide-y divide-white/15 border-y border-white/15">
            {CONTACTS.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-end justify-between gap-4 py-6 transition-colors duration-500 hover:text-mastertop-gold sm:py-8"
                >
                  <span className="min-w-0">
                    <span className="block text-xs font-bold uppercase tracking-widest text-mastertop-gold">
                      {c.label}
                    </span>
                    <span className={`mt-2 block font-bold leading-tight text-white transition-colors duration-500 group-hover:text-mastertop-gold ${c.valueClass}`}>
                      {c.value}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="mb-1 h-6 w-6 shrink-0 text-white/60 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-mastertop-gold"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
}
