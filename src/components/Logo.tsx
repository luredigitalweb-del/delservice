import { cn } from "@/lib/utils";

type RingProps = {
  className?: string;
  /** Espessura do traço dos ticks. */
  strokeWidth?: number;
};

const TICKS = 60;

/**
 * Anel de ticks do cronotacógrafo — elemento gráfico do manual da marca.
 * Ticks maiores a cada 5 posições, alternando vermelho e cinza.
 */
export function RingMark({ className, strokeWidth = 3 }: RingProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      role="presentation"
      aria-hidden="true"
      className={cn("size-9", className)}
    >
      {Array.from({ length: TICKS }).map((_, i) => {
        const major = i % 5 === 0;
        const angle = (i / TICKS) * 360;
        const outer = 47;
        const inner = major ? 36 : 40;
        return (
          <line
            key={i}
            x1="50"
            y1={50 - outer}
            x2="50"
            y2={50 - inner}
            transform={`rotate(${angle} 50 50)`}
            strokeWidth={major ? strokeWidth + 0.6 : strokeWidth}
            strokeLinecap="butt"
            className={major ? "stroke-brand-400" : "stroke-current opacity-60"}
          />
        );
      })}
    </svg>
  );
}

type LogoProps = {
  /** "dark" para fundos escuros, "light" para fundos claros. */
  tone?: "dark" | "light";
  className?: string;
};

/**
 * Travejamento oficial: o anel de ticks fica ATRÁS do "DEL", com o centro sobre
 * a primeira letra, e o "Service" segue na mesma linha de base em peso leve.
 */
export function Logo({ tone = "dark", className }: LogoProps) {
  const dark = tone === "dark";

  return (
    <span
      className={cn("relative inline-flex h-10 items-center", className)}
      role="img"
      aria-label="Delservice"
    >
      {/* Brilho do letreiro — só em fundo escuro, bem discreto */}
      {dark && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-1/2 size-10 -translate-y-1/2 rounded-full bg-brand/25 blur-lg"
        />
      )}

      <RingMark
        className={cn(
          "pointer-events-none absolute left-0 top-1/2 size-10 -translate-y-1/2",
          dark ? "text-steel-400" : "text-steel-500",
        )}
        strokeWidth={3.4}
      />

      {/*
        Layout inline, sem flex: "DEL" e "Service" compartilham a mesma linha de
        base por composição de texto. Com `flex items-baseline` os dois pesos
        (900 e 300) escorregavam um em relação ao outro.
        O padding esquerdo posiciona o "D" sobre o anel, como no manual.
      */}
      <span className="relative whitespace-nowrap pl-2 text-[20px] leading-[1.15] tracking-tight">
        {/* Em fundo escuro o vermelho da marca é clareado para manter legibilidade */}
        <span className={cn("font-black", dark ? "text-brand-400" : "text-brand")}>
          DEL
        </span>
        <span className={cn("font-light", dark ? "text-white" : "text-steel-700")}>
          Service
        </span>
      </span>
    </span>
  );
}
