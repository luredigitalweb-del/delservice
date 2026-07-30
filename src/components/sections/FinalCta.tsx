import { ArrowRight, Instagram, Navigation } from "lucide-react";

import { RingMark } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import { Shine } from "@/components/Shine";
import { Button } from "@/components/ui/button";
import { WHATSAPP_DISPLAY, site, whatsappLink } from "@/lib/site";

export function FinalCta() {
  return (
    // pt reduzido: a seção anterior também é clara, então os dois paddings
    // se somavam e criavam um vão branco grande antes do painel preto.
    <section id="contato" className="section section-light pt-2 md:pt-4">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-12 text-center text-white sm:px-12 sm:py-20">
            {/* Anéis só a partir de 640px: na tela estreita eles cruzavam o
                selo e o link do rodapé do bloco */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-24 hidden text-white/20 sm:block"
            >
              <RingMark className="size-72" strokeWidth={2} />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -right-24 hidden text-white/20 sm:block"
            >
              <RingMark className="size-80" strokeWidth={2} />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-brand/20 blur-[130px]"
            />

            <div className="relative mx-auto max-w-2xl">
              {/* Selo curto no celular: o nome completo quebrava em duas linhas */}
              <p className="eyebrow eyebrow-dark">
                <span className="sm:hidden">PAC · Inmetro</span>
                <span className="hidden sm:inline">
                  Delservice · {site.tagline}
                </span>
              </p>

              <h2 className="section-title mt-5 text-white">
                Regularize seu cronotacógrafo com quem é{" "}
                <Shine>autorizado</Shine>
                <span className="hidden sm:inline"> a fazer isso</span>
              </h2>

              <p className="mt-4 text-base leading-relaxed text-steel-300 sm:mt-5 sm:text-lg">
                <span className="sm:hidden">
                  Prazo e valor direto de quem executa o serviço.
                </span>
                <span className="hidden sm:inline">
                  Envie uma mensagem agora e receba prazo e valor direto de quem
                  executa o serviço. Atendimento de segunda a sexta.
                </span>
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:mt-10 sm:flex-row">
                <Button asChild size="lg" variant="brand">
                  <a
                    href={whatsappLink(
                      "Quero solicitar um orçamento com a Delservice.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Solicitar orçamento
                    {/* O número só a partir de 640px: no celular o rótulo
                        inteiro não caberia sem estourar a largura da tela */}
                    <span className="hidden sm:inline">
                      · {WHATSAPP_DISPLAY}
                    </span>
                    <ArrowRight />
                  </a>
                </Button>
                {/* No celular o segundo botão virava mais um bloco empilhado */}
                <Button
                  asChild
                  size="lg"
                  variant="outlineDark"
                  className="hidden sm:inline-flex"
                >
                  <a
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Navigation />
                    Ver no mapa
                  </a>
                </Button>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:mt-8">
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-steel-300 underline-offset-4 transition-colors hover:text-brand-400 hover:underline sm:hidden"
                >
                  <Navigation className="size-4" />
                  Ver no mapa
                </a>

                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-steel-300 transition-colors hover:text-brand-400"
                >
                  <Instagram className="size-4" />
                  {site.instagram}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
