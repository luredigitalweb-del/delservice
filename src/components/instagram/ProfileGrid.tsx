import { Pin, Play } from "lucide-react";

import { RingMark } from "@/components/Logo";
import { cn } from "@/lib/utils";

type Thumb = {
  /** Fundo da miniatura. */
  bg: string;
  /** Cor do texto sobreposto. */
  fg: string;
  /** Uma ou duas palavras — a 90px nada além disso é legível. */
  lines: string[];
  badge?: "reel" | "pin";
  ring?: boolean;
};

/*
 * Miniaturas no padrão do perfil real: publicações de serviço misturadas às
 * datas comemorativas que a Delservice costuma postar. Em ~90px de largura o
 * que se lê é a mancha de cor e uma palavra, então o desenho é simplificado.
 */
const THUMBS: Thumb[] = [
  {
    bg: "bg-gradient-to-br from-steel-200 to-steel-400",
    fg: "text-ink",
    lines: ["Faça uma", "visita"],
    badge: "pin",
  },
  {
    bg: "bg-gradient-to-b from-white to-steel-200",
    fg: "text-ink",
    lines: ["Horário de", "funcionamento"],
    badge: "pin",
  },
  {
    bg: "bg-gradient-to-br from-brand to-brand-700",
    fg: "text-white",
    lines: ["Agenda", "aberta"],
    badge: "pin",
  },
  {
    bg: "bg-ink-800",
    fg: "text-white",
    lines: ["Aferição de", "cronotacógrafo"],
    ring: true,
  },
  {
    bg: "bg-gradient-to-b from-ink-700 to-ink",
    fg: "text-white",
    lines: ["PAC", "Inmetro"],
    ring: true,
    badge: "reel",
  },
  {
    bg: "bg-gradient-to-br from-steel-100 to-white",
    fg: "text-ink",
    lines: ["23", "anos"],
  },
  {
    bg: "bg-gradient-to-b from-[#1E4C8A] to-[#0F2A50]",
    fg: "text-white",
    lines: ["Novembro", "azul"],
    badge: "reel",
  },
  {
    bg: "bg-gradient-to-br from-[#E8619B] to-[#B93672]",
    fg: "text-white",
    lines: ["Outubro", "rosa"],
  },
  {
    bg: "bg-gradient-to-br from-[#E8A33D] to-[#C06A16]",
    fg: "text-white",
    lines: ["Setembro", "amarelo"],
  },
  {
    bg: "bg-ink-700",
    fg: "text-white",
    lines: ["Painéis", "automotivos"],
    badge: "reel",
  },
  {
    bg: "bg-gradient-to-b from-white to-steel-100",
    fg: "text-ink",
    lines: ["Bobinas e", "discos"],
  },
  {
    bg: "bg-gradient-to-br from-brand-600 to-ink",
    fg: "text-white",
    lines: ["Dia de", "treinamento"],
    ring: true,
  },
];

function Thumbnail({ thumb }: { thumb: Thumb }) {
  return (
    <div className="relative aspect-square overflow-hidden">
      <div className={cn("absolute inset-0", thumb.bg)} />

      {thumb.ring && (
        <RingMark
          className="absolute -right-3 -top-3 size-14 text-white/20"
          strokeWidth={5}
        />
      )}

      <div className="relative flex h-full flex-col justify-end p-1.5">
        {thumb.lines.map((line) => (
          <span
            key={line}
            className={cn(
              "block text-[8px] font-black uppercase leading-[1.15]",
              thumb.fg,
            )}
          >
            {line}
          </span>
        ))}
      </div>

      {thumb.badge === "reel" && (
        <Play className="absolute right-1 top-1 size-3 fill-white text-white drop-shadow" />
      )}
      {thumb.badge === "pin" && (
        <Pin className="absolute right-1 top-1 size-3 fill-white text-white drop-shadow" />
      )}
    </div>
  );
}

/** Grade de publicações do perfil, no formato de três colunas do Instagram. */
export function ProfileGrid() {
  return (
    <div className="grid grid-cols-3 gap-[2px]">
      {THUMBS.map((thumb, i) => (
        <Thumbnail key={`${thumb.lines.join("-")}-${i}`} thumb={thumb} />
      ))}
    </div>
  );
}
