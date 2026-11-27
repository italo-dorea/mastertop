"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  /** Texto final, ex.: "40+", "+20", "100%". Prefixo e sufixo são preservados. */
  value: string;
  duration?: number;
  className?: string;
}

// Contagem ao entrar na tela. O HTML estático já traz o valor final (bom para SEO e
// sem salto de layout); a animação roda só no cliente, com requestAnimationFrame.
export default function CountUp({ value, duration = 1600, className }: CountUpProps) {
  const match = value.match(/^(\D*)(\d+(?:[.,]\d+)?)(\D*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<string | null>(null);

  useEffect(() => {
    if (!match || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = parseFloat(match[2].replace(",", "."));
    const decimals = match[2].includes(",") || match[2].includes(".") ? (match[2].split(/[.,]/)[1] ?? "").length : 0;
    let raf = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 4); // desacelera no final
          setDisplay((target * eased).toFixed(decimals).replace(".", ","));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration]);

  if (!match) return <span className={className}>{value}</span>;

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ""}`}>
      {match[1]}
      {display ?? match[2]}
      {match[3]}
    </span>
  );
}
