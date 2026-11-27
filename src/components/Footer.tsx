import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, Clock } from "lucide-react";

const INSTITUCIONAL = [
  { href: "/institucional", label: "Quem somos" },
  { href: "/institucional#missao", label: "Missão, visão e valores" },
  { href: "/institucional#sustentabilidade", label: "Sustentabilidade" },
  { href: "/institucional#inovacao", label: "Inovação" },
  { href: "/institucional#seguranca", label: "Segurança" },
];

const NAVEGACAO = [
  { href: "/", label: "Home" },
  { href: "/obras", label: "Obras" },
  { href: "/servicos", label: "Serviços" },
  { href: "/projeto-imobiliario", label: "Projeto Imobiliário" },
  { href: "/trabalhe-conosco", label: "Trabalhe Conosco" },
  { href: "/contato", label: "Fale com a gente" },
];

const linkClass =
  "inline-block py-1 text-mastertop-blue/80 transition-colors duration-300 hover:text-mastertop-gold-dark focus-visible:text-mastertop-gold-dark";

export default function Footer() {
  return (
    <footer className="bg-white text-mastertop-blue border-t border-mastertop-blue/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 mb-12">
          {/* Marca */}
          <div>
            <Link href="/" aria-label="Mastertop Empreendimentos, página inicial" className="inline-block">
              <Image
                src="/logo-app.webp"
                alt="Logo Mastertop Empreendimentos"
                width={200}
                height={110}
                className="h-20 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-mastertop-blue/80 font-sans">
              Com soluções completas em engenharia e construção civil, atuamos em todas as etapas dos projetos: da concepção à operação.
            </p>
            <a
              href="https://www.instagram.com/mastertopempreendimentos/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-mastertop-blue/15 px-4 py-2 text-sm font-semibold text-mastertop-blue transition-colors duration-300 hover:bg-mastertop-blue hover:text-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
              @mastertopempreendimentos
            </a>
          </div>

          {/* Institucional */}
          <nav aria-label="Institucional">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-mastertop-blue">Institucional</h2>
            <ul className="space-y-1 font-sans text-sm">
              {INSTITUCIONAL.map((l) => (
                <li key={l.href}><Link href={l.href} className={linkClass}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>

          {/* Navegação */}
          <nav aria-label="Navegação do site">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-mastertop-blue">Navegação</h2>
            <ul className="space-y-1 font-sans text-sm">
              {NAVEGACAO.map((l) => (
                <li key={l.href}><Link href={l.href} className={linkClass}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>

          {/* Contato */}
          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-mastertop-blue">Contato</h2>
            <ul className="space-y-4 font-sans text-sm text-mastertop-blue/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 shrink-0 text-mastertop-gold-dark" size={18} aria-hidden="true" />
                <a href="https://maps.app.goo.gl/vG33Tskj4pPj9nKx5" target="_blank" rel="noopener noreferrer" className="justify-mobile block transition-colors duration-300 hover:text-mastertop-gold-dark">
                  Av. Ayrton Senna, n° 831, SL 04<br />Petrópolis, Dias D&apos;Ávila/BA<br />CEP: 42850-000
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="shrink-0 text-mastertop-gold-dark" size={18} aria-hidden="true" />
                <a href="https://wa.me/5571999454369" target="_blank" rel="noopener noreferrer" className="transition-colors duration-300 hover:text-mastertop-gold-dark">(71) 99945-4369 (WhatsApp)</a>
              </li>
              <li className="flex items-center gap-3 min-w-0">
                <Mail className="shrink-0 text-mastertop-gold-dark" size={18} aria-hidden="true" />
                <a href="mailto:comercial@mastertopempreendimentos.com.br" className="min-w-0 break-all transition-colors duration-300 hover:text-mastertop-gold-dark">comercial@mastertopempreendimentos.com.br</a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="shrink-0 text-mastertop-gold-dark" size={18} aria-hidden="true" />
                <span>Segunda a Sexta: 08:00 às 18:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-2 border-t border-mastertop-blue/10 pt-8 text-xs text-mastertop-blue/70 font-sans md:flex-row">
          <p>&copy; {new Date().getFullYear()} - Mastertop Empreendimentos</p>
        </div>
      </div>
    </footer>
  );
}
