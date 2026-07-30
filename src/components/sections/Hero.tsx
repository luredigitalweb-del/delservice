import { ArrowRight, ShieldCheck } from "lucide-react";

import { RingMark } from "@/components/Logo";
import { Shine } from "@/components/Shine";
import { Button } from "@/components/ui/button";
import { site, whatsappLink } from "@/lib/site";

export function Hero() {
  const years = new Date().getFullYear() - site.foundedYear;

  const stats = [
    { value: `${years}+`, label: "anos de atuação" },
    { value: site.pacYear, label: "credenciamento PAC" },
    { value: site.monthlyClients, label: "atendimentos por mês" },
    { value: "100%", label: "foco em cronotacógrafo" },
    { value: "2003", label: "fundação da empresa" },
    { value: "11", label: "cidades atendidas" },
  ];

  /*
   * Cada grupo repete os mesmos itens. O separador tem margem lateral igual
   * nos dois lados, então o espaçamento entre grupos é idêntico ao interno —
   * é o que faz o translate de -50% emendar sem salto.
   */
  const TickerGroup = ({ clone = false }: { clone?: boolean }) => (
    <ul
      aria-hidden={clone || undefined}
      className={
        "flex shrink-0 items-center" + (clone ? " motion-reduce:hidden" : "")
      }
    >
      {stats.map((stat) => (
        // items-center: com items-baseline o rótulo pequeno ficava colado na
        // base do número, em vez de centrado com ele.
        <li key={stat.label} className="flex shrink-0 items-center">
          <span className="font-display text-[1.55rem] font-bold leading-none text-brand-400 tabular-nums sm:text-[1.85rem]">
            {stat.value}
          </span>
          <span className="ml-2.5 whitespace-nowrap text-[11px] font-medium uppercase leading-none tracking-[0.14em] text-steel-300">
            {stat.label}
          </span>
          <span
            aria-hidden="true"
            className="mx-8 h-3.5 w-px shrink-0 bg-white/20 sm:mx-10"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <section
      id="topo"
      /* 100svh: cobre a primeira tela inteira. Como é min-height, o conteúdo
         ainda pode crescer em telas muito baixas em vez de ser cortado. */
      className="curve-b relative isolate flex min-h-[100svh] scroll-mt-28 flex-col overflow-hidden bg-ink pb-8 pt-24 text-white md:pb-10 md:pt-28"
    >
      {/* Profundidade: leve clareamento ao centro, base fechada para o ticker */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-ink-800 via-ink-700/60 to-ink"
      />

      <div
        aria-hidden="true"
        className="ring-mesh pointer-events-none absolute inset-0 -z-10 text-white/[0.05]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/2 -z-10 size-[460px] -translate-y-1/2 rounded-full bg-brand/20 blur-[150px]"
      />

      {/*
        A centralização fica no wrapper e a rotação no filho, de propósito:
        a animação de rotação declara `transform` inteiro e, no mesmo elemento,
        apagaria o translate que centraliza — o anel cairia meia altura.
        Tamanho em svh para o anel caber inteiro na hero em qualquer tela.
      */}
      <div
        aria-hidden="true"
        /* animate-hero-fade anima só opacidade — o translate de centralização sobrevive */
        /* Oculto no celular: na tela estreita o anel passa por trás do texto
           e atrapalha a leitura. A partir de 640px ele volta. */
        className="pointer-events-none absolute -right-[14%] top-1/2 -z-10 hidden -translate-y-1/2 animate-hero-fade [animation-delay:250ms] sm:right-0 sm:block lg:right-[3%]"
      >
        {/* Sem a foto atrás, o anel pode ganhar presença sem roubar o texto */}
        <RingMark
          className="size-[44svh] animate-ring-spin text-white/[0.17] sm:size-[56svh] lg:size-[66svh]"
          strokeWidth={1.4}
        />
      </div>

      {/* ---------- Conteúdo ---------- */}
      <div className="container relative flex flex-1 flex-col justify-center">
        {/* Centralizado no celular; a partir de 640px volta ao alinhamento
            à esquerda, que é como a versão desktop já estava aprovada. */}
        <div className="max-w-3xl text-center sm:text-left">
          <span className="eyebrow eyebrow-dark animate-hero-rise backdrop-blur-sm [animation-delay:80ms]">
            <ShieldCheck className="size-4" />
            PAC · Posto Autorizado desde {site.pacYear}
          </span>

          {/* Máscara: o título sobe de dentro da própria linha */}
          <div className="mt-5 overflow-hidden pb-1">
            <h1 className="headline animate-hero-mask text-white [animation-delay:200ms]">
              Aferição de <Shine>tacógrafo</Shine> no padrão{" "}
              <Shine>Inmetro</Shine>
            </h1>
          </div>

          <p className="mx-auto mt-4 max-w-2xl animate-hero-rise text-[15px] leading-relaxed text-steel-200 [animation-delay:420ms] sm:mx-0 sm:text-base md:text-lg">
            Sem retrabalho e sem risco de multa. Ensaio e certificação em
            estrutura própria, para transportadoras, frotas, ônibus, transporte
            escolar e motoristas autônomos.
          </p>

          <div className="mt-7 flex animate-hero-rise flex-col gap-3 [animation-delay:540ms] sm:flex-row">
            <Button asChild size="lg" variant="brand">
              <a
                href={whatsappLink(
                  "Preciso de aferição de cronotacógrafo. Pode me passar prazo e valor?",
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Solicitar orçamento no WhatsApp
                <ArrowRight />
              </a>
            </Button>
            {/* No celular fica abaixo do laranja e mais estreito que ele;
                a partir de 640px volta a ficar lado a lado. */}
            <Button
              asChild
              size="lg"
              variant="outlineDark"
              className="mx-auto w-4/5 sm:mx-0 sm:w-auto"
            >
              <a href="#servicos">Conhecer os serviços</a>
            </Button>
          </div>
        </div>

      </div>

      {/* ---------- Números em carrossel infinito, sangrando nas bordas ---------- */}
      <div className="group relative mt-7 animate-hero-rise border-t border-white/15 pt-5 [animation-delay:1000ms]">
        <div className="overflow-hidden">
          <div className="flex w-max animate-marquee group-hover:paused motion-reduce:w-full motion-reduce:animate-none motion-reduce:justify-center">
            <TickerGroup />
            <TickerGroup clone />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-ink to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-ink to-transparent sm:w-24"
        />
      </div>
    </section>
  );
}
