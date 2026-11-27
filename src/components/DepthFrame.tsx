import type { ReactNode } from "react";

interface DepthFrameProps {
  children: ReactNode;
  /** Lado para onde as camadas se deslocam atrás da foto. */
  side?: "left" | "right";
  className?: string;
}

// Classes escritas por extenso para o Tailwind detectá-las no build.
const LAYERS = {
  left: {
    back: "-translate-x-6 translate-y-6 sm:-translate-x-8 sm:translate-y-8 group-hover:-translate-x-10 group-hover:translate-y-10",
    mid: "-translate-x-3 translate-y-3 sm:-translate-x-4 sm:translate-y-4 group-hover:-translate-x-5 group-hover:translate-y-5",
  },
  right: {
    back: "translate-x-6 translate-y-6 sm:translate-x-8 sm:translate-y-8 group-hover:translate-x-10 group-hover:translate-y-10",
    mid: "translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 group-hover:translate-x-5 group-hover:translate-y-5",
  },
} as const;

const EASE = "transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

// Camadas deslocadas atrás da foto (azul e dourado), criando relevo em degraus.
// No hover as camadas se abrem com a curva de "massa e mola" do site.
export default function DepthFrame({ children, side = "left", className = "" }: DepthFrameProps) {
  const l = LAYERS[side];
  return (
    <div className={`group relative isolate ${className}`}>
      <span aria-hidden="true" className={`absolute inset-0 -z-20 rounded-2xl bg-mastertop-blue/25 ${l.back} ${EASE}`} />
      <span aria-hidden="true" className={`absolute inset-0 -z-10 rounded-2xl bg-mastertop-gold ${l.mid} ${EASE}`} />
      {children}
    </div>
  );
}
