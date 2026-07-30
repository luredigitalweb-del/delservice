import { useState } from "react";

import { RingMark } from "@/components/Logo";
import { cn } from "@/lib/utils";

type PhotoProps = {
  src: string;
  alt: string;
  /** Legenda sobreposta no rodapé da imagem. */
  caption?: string;
  className?: string;
};

/**
 * Foto real da empresa com moldura padrão.
 * Se o arquivo ainda não estiver em /public, cai num painel neutro da marca —
 * o layout não quebra e não aparece ícone de imagem quebrada.
 */
export function Photo({ src, alt, caption, className }: PhotoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure
      className={cn(
        "relative overflow-hidden rounded-4xl bg-ink shadow-card",
        className,
      )}
    >
      {failed ? (
        <div
          aria-label={alt}
          role="img"
          className="ring-mesh absolute inset-0 grid place-items-center text-white/[0.07]"
        >
          <RingMark className="size-20 text-steel-500" strokeWidth={2.5} />
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="size-full object-cover"
        />
      )}

      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/95 via-ink/60 to-transparent px-6 pb-5 pt-12 text-[13px] font-semibold text-white">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
