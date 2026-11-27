import Link from "next/link";
import { ArrowRight } from "lucide-react";
import DepthFrame from "./DepthFrame";

interface HeroProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
}

// Hero em azul da marca, sem depender de JavaScript para aparecer (melhora o LCP).
export default function Hero({ title, subtitle, ctaText, ctaLink }: HeroProps) {
  return (
    <section className="theme-navy relative w-full overflow-hidden pt-32 pb-20 sm:pt-40 lg:pt-44 lg:pb-28">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Texto */}
        <div>
          <div className="animate-fade-in-up">
            <span className="font-subheading text-sm font-bold uppercase tracking-widest text-mastertop-gold">
              Engenharia & Construção
            </span>
            <h1 className="mt-3 max-w-[680px] bg-gradient-to-r from-white to-[#9B9B9B] bg-clip-text text-4xl font-bold leading-tight tracking-tight text-transparent [text-wrap:balance] sm:text-5xl xl:text-6xl">
              {title}
            </h1>
          </div>

          <p className="animate-fade-in-up delay-100 mt-8 max-w-[680px] text-base leading-relaxed text-slate-300 [text-wrap:pretty] sm:text-lg">
            {subtitle}
          </p>

          <div className="animate-fade-in-up delay-200 mt-10 flex flex-wrap items-center gap-4">
            <Link
              href={ctaLink}
              className="group flex items-center gap-2 rounded-xl bg-mastertop-gold px-6 py-3 text-base font-semibold text-mastertop-dark shadow-lg transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white hover:scale-105 active:scale-[0.98]"
            >
              {ctaText}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link
              href="/institucional"
              className="group flex items-center gap-2 rounded-xl px-4 py-3 text-base font-semibold text-white/85 transition-colors duration-500 hover:text-white"
            >
              Quem Somos
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Foto de obra (flutua levemente, com camadas atrás) */}
        <div className="relative">
          <div className="animate-float">
            <DepthFrame side="left">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
                <img
                  src="/images/obras/obra-escoramento-metalico-800.webp"
                  srcSet="/images/obras/obra-escoramento-metalico-520.webp 520w, /images/obras/obra-escoramento-metalico-800.webp 800w, /images/obras/obra-escoramento-metalico.webp 1040w"
                  sizes="(min-width: 1024px) 560px, calc(100vw - 32px)"
                  alt="Obra de escoramento metálico da Mastertop"
                  width={1040}
                  height={780}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </DepthFrame>
          </div>
        </div>
      </div>
    </section>
  );
}
