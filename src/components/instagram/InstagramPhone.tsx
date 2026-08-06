import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

/**
 * Recorte do topo da segunda captura: ela repete a barra de status, o cabeçalho
 * e as abas que já aparecem na primeira. São 235px de 739px de largura.
 * Margem negativa em % resolve sobre a LARGURA do contêiner, então o recorte
 * acompanha qualquer tamanho de tela sem recalcular.
 */
const CROP_TOP = "31.8%";

/** Velocidade da rolagem automática, em pixels por segundo. */
const SCROLL_SPEED = 26;

/**
 * iPhone com o perfil real do @delserviceoficial.
 * O conteúdo são capturas de tela do próprio perfil, não uma reconstrução.
 * Rola sozinho e aceita rolagem manual: passar o ponteiro sobre a tela pausa
 * a animação e devolve o controle para o usuário.
 */
export function InstagramPhone({ className }: { className?: string }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [autoplay, setAutoplay] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  const running = autoplay && !hovered && visible;

  /*
   * Sem isto o laço de animação seguia rodando com a seção fora da tela,
   * gastando quadro a cada 16ms durante a página inteira. Em celular isso
   * disputa diretamente com a rolagem e é sentido como travamento.
   */
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "200px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = scroller.current;
    if (!el || !running) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let last = performance.now();

    const step = (now: number) => {
      const delta = now - last;
      last = now;

      const max = el.scrollHeight - el.clientHeight;
      if (max > 0) {
        const next = el.scrollTop + (delta / 1000) * SCROLL_SPEED;
        /* Ao chegar no fim, volta ao topo e recomeça */
        el.scrollTop = next >= max ? 0 : next;
      }

      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [running]);

  return (
    <div className={cn("flex flex-col items-center gap-5", className)}>
      {/* max-w em vez de largura fixa: em telas muito estreitas o aparelho
          encolhe em vez de vazar para fora da área visível. */}
      <div className="relative w-full max-w-[292px] sm:max-w-[320px]">
        {/* Botões laterais */}
        <span
          aria-hidden="true"
          className="absolute -left-[3px] top-[110px] h-8 w-[3px] rounded-l bg-ink-500"
        />
        <span
          aria-hidden="true"
          className="absolute -left-[3px] top-[158px] h-14 w-[3px] rounded-l bg-ink-500"
        />
        <span
          aria-hidden="true"
          className="absolute -right-[3px] top-[140px] h-20 w-[3px] rounded-r bg-ink-500"
        />

        {/* Chassi */}
        <div className="w-full rounded-[3.1rem] bg-gradient-to-b from-steel-600 via-ink-600 to-steel-700 p-[3px] shadow-phone">
          <div className="rounded-[2.95rem] bg-ink-900 p-[9px]">
            <div className="relative h-[600px] overflow-hidden rounded-[2.35rem] bg-black sm:h-[640px]">
              {/* Dynamic island sobre o vão da barra de status da captura */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-2 z-30 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black"
              />

              <div
                ref={scroller}
                onPointerEnter={() => setHovered(true)}
                onPointerLeave={() => setHovered(false)}
                className="no-scrollbar h-full overflow-y-auto overscroll-contain"
              >
                {/* width/height reservam o espaço antes do download: sem isso
                    o scrollHeight usado pela rolagem automática nasce errado */}
                <img
                  src="/instagram/perfil-1.jpg"
                  alt={`Perfil ${site.instagram} no Instagram: cabeçalho, biografia, destaques e primeiras publicações`}
                  width={640}
                  height={1316}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full"
                />

                {/* Continuação da grade, sem repetir cabeçalho e abas */}
                <div className="overflow-hidden">
                  <img
                    src="/instagram/perfil-2.jpg"
                    alt={`Publicações do perfil ${site.instagram}`}
                    width={640}
                    height={1386}
                    loading="lazy"
                    decoding="async"
                    style={{ marginTop: `-${CROP_TOP}` }}
                    className="block h-auto w-full"
                  />
                </div>
              </div>

              {/* Barra de gestos do iPhone */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1.5 left-1/2 z-20 h-[4px] w-[110px] -translate-x-1/2 rounded-full bg-white/60"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex w-full flex-col items-center gap-2 text-center">
        <button
          type="button"
          onClick={() => setAutoplay((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[13px] font-medium text-steel-300 transition-colors hover:border-brand hover:text-brand-300"
        >
          {autoplay ? <Pause className="size-4" /> : <Play className="size-4" />}
          {autoplay ? "Pausar rolagem" : "Retomar rolagem"}
        </button>

        {/* No celular não existe cursor: a instrução muda com o tipo de tela */}
        <p className="max-w-[280px] text-[12px] leading-snug text-steel-500">
          <span className="sm:hidden">
            Arraste a tela para rolar você mesmo
          </span>
          <span className="hidden sm:inline">
            Passe o cursor sobre a tela para rolar você mesmo
          </span>
        </p>
      </div>
    </div>
  );
}
