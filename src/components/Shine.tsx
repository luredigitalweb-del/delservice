import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ShineProps = {
  children: ReactNode;
  /** "dark" para seções de fundo escuro, "light" para fundo branco. */
  tone?: "dark" | "light";
  className?: string;
};

/**
 * Palavra de destaque com varredura de brilho contínua.
 * O gradiente é recortado no texto; a cor base permanece legível caso o
 * navegador não suporte background-clip ou o usuário reduza animações.
 */
export function Shine({ children, tone = "dark", className }: ShineProps) {
  return (
    <span
      className={cn(
        "text-shine",
        tone === "light" && "text-shine-light",
        className,
      )}
    >
      {children}
    </span>
  );
}
