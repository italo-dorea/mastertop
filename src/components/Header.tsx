"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/institucional", label: "Institucional" },
  { href: "/obras", label: "Obras" },
  { href: "/servicos", label: "Serviços" },
  { href: "/projeto-imobiliario", label: "Projeto Imobiliário" },
  { href: "/trabalhe-conosco", label: "Trabalhe Conosco" },
];


// Easing de "massa e mola" usado em todo o movimento do cabeçalho
const EASE = "ease-[cubic-bezier(0.32,0.72,0,1)]";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Trava a rolagem e fecha com Esc enquanto o menu está aberto
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const close = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-4 sm:pt-6 font-sans">
      {/* Mesma largura e margens laterais do conteúdo da página */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Ilha flutuante (vidro) */}
      <div
        className={`flex w-full items-center justify-between gap-4 rounded-full border border-mastertop-blue/10 bg-white/85 py-2 pl-4 pr-2 shadow-lg backdrop-blur-xl transition-all duration-700 ${EASE} lg:pl-5 lg:pr-3`}
      >
        <Link href="/" onClick={close} className="shrink-0" aria-label="Mastertop Empreendimentos, página inicial">
          <Image
            src="/logo-app.webp"
            alt="Mastertop Empreendimentos"
            width={96}
            height={53}
            priority
            className="h-10 w-auto sm:h-11"
          />
        </Link>

        {/* Navegação desktop */}
        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`rounded-full px-3 py-2 text-sm font-semibold transition-colors duration-500 ${
                isActive(item.href)
                  ? "bg-mastertop-blue text-white"
                  : "text-mastertop-blue hover:bg-mastertop-blue/10"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contato"
          aria-current={isActive("/contato") ? "page" : undefined}
          className="hidden rounded-full bg-mastertop-gold px-5 py-2 text-sm font-semibold text-mastertop-dark transition-transform duration-500 hover:scale-105 active:scale-[0.98] lg:block"
        >
          Contato
        </Link>

        {/* Hambúrguer que vira X */}
        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-controls="menu-mobile"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          className="relative z-[60] flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mastertop-blue text-white lg:hidden"
        >
          <span
            className={`absolute h-0.5 w-5 rounded-full bg-current transition-all duration-700 ${EASE} ${
              isOpen ? "rotate-45" : "-translate-y-1.5"
            }`}
          />
          <span
            className={`absolute h-0.5 w-5 rounded-full bg-current transition-all duration-700 ${EASE} ${
              isOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute h-0.5 w-5 rounded-full bg-current transition-all duration-700 ${EASE} ${
              isOpen ? "-rotate-45" : "translate-y-1.5"
            }`}
          />
        </button>
      </div>
      </div>

      {/* Menu mobile em tela cheia */}
      <div
        id="menu-mobile"
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-[55] flex flex-col justify-center overflow-y-auto bg-white/90 px-8 pb-10 pt-28 backdrop-blur-3xl transition-all duration-700 ${EASE} lg:hidden ${
          isOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Menu mobile" className="flex flex-col gap-1">
          {[...NAV, { href: "/contato", label: "Contato" }].map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              tabIndex={isOpen ? 0 : -1}
              aria-current={isActive(item.href) ? "page" : undefined}
              style={{ transitionDelay: isOpen ? `${100 + i * 50}ms` : "0ms" }}
              className={`block rounded-2xl px-4 py-3 text-2xl font-bold transition-all duration-700 ${EASE} ${
                isOpen ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
              } ${
                isActive(item.href) ? "bg-mastertop-blue text-white" : "text-mastertop-blue"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
