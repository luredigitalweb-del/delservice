import {
  Receipt,
  ShieldCheck,
  Target,
  Timer,
  UserCog,
  Wrench,
} from "lucide-react";

import { RingMark } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import { Shine } from "@/components/Shine";
import { site } from "@/lib/site";

const TIMELINE = [
  {
    year: "2003",
    title: "Fundação",
    text: "Início como posto autorizado Delco Remy, com análise em garantia de motores de partida e alternadores.",
  },
  {
    year: "2005",
    title: "Controle de frotas",
    text: "Representação de uma solução avançada de tacógrafos, monitorando parâmetros dos veículos.",
  },
  {
    year: "2010",
    title: "Posto de selagem",
    text: "Com o programa de verificação do Inmetro, a empresa evolui para posto de selagem.",
  },
  {
    year: site.pacYear,
    title: "Credenciamento PAC",
    text: "Posto Autorizado de Ensaio de Cronotacógrafos, dentro do sistema metrológico brasileiro.",
  },
];

/*
 * A palavra-chave carrega o diferencial e a linha de apoio explica. Seis
 * frases inteiras não funcionavam como faixa: viravam bloco de leitura.
 */
const DIFFERENTIALS = [
  { icon: Target, key: "Especialização", detail: "exclusiva em cronotacógrafos" },
  { icon: Wrench, key: "Estrutura", detail: "própria de ensaio" },
  { icon: Timer, key: "Agilidade", detail: "para devolver o veículo à operação" },
  { icon: UserCog, key: "Atendimento", detail: "técnico e personalizado" },
  { icon: Receipt, key: "Transparência", detail: "no orçamento, sem surpresa" },
  { icon: ShieldCheck, key: "Conformidade", detail: "e segurança em cada laudo" },
];

type DifferentialItem = (typeof DIFFERENTIALS)[number];

/** Um fio vertical por item, sem depender da posição na grade. */
function Differential({ item }: { item: DifferentialItem }) {
  return (
    <div className="h-full border-l-2 border-steel-200 pl-5 transition-colors duration-300 hover:border-brand">
      <item.icon className="size-5 text-brand" />
      <p className="mt-4 font-display text-[1.55rem] font-bold uppercase leading-none text-ink">
        {item.key}
      </p>
      <p className="mt-2 text-[15px] leading-snug text-steel-600">
        {item.detail}
      </p>
    </div>
  );
}

/**
 * Grupo do carrossel. Todo o vão fica no padding esquerdo de cada item — nunca
 * em `gap` nem no fim do grupo — para o espaço na emenda entre os dois grupos
 * ser idêntico ao espaço interno e o laço não dar salto.
 */
function DifferentialTrack({ clone = false }: { clone?: boolean }) {
  return (
    <ul
      aria-hidden={clone || undefined}
      className={"flex shrink-0" + (clone ? " motion-reduce:hidden" : "")}
    >
      {DIFFERENTIALS.map((item) => (
        <li key={item.key} className="w-[244px] shrink-0 pl-5">
          <Differential item={item} />
        </li>
      ))}
    </ul>
  );
}

export function About() {
  const years = new Date().getFullYear() - site.foundedYear;

  return (
    <section id="sobre" className="section section-light">
      <div className="container">
        {/*
          Cabeçalho centralizado e em bloco único. Os valores da empresa saíram
          daqui porque já aparecem na faixa de diferenciais no fim da seção.
        */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow eyebrow-light">A Delservice</p>

          <h2 className="section-title mt-4">
            {years} anos construindo uma{" "}
            <Shine tone="light">reputação técnica</Shine> na região
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-steel-600">
            Nascemos em {site.foundedYear} e acompanhamos toda a evolução do
            controle metrológico de veículos no Brasil. Hoje somos referência
            regional em cronotacógrafos, atendendo empresas, transportadores e
            motoristas obrigados ao uso do equipamento.
          </p>
        </Reveal>

        {/* ---------- Foto em faixa larga ---------- */}
        <Reveal delay={120}>
          <figure className="relative mt-14 overflow-hidden rounded-4xl bg-ink shadow-card">
            <img
              src="/fotos/estrutura-interna.jpg"
              alt="Interior da unidade da Delservice em Osasco: cavalos mecânicos e van escolar sobre os fossos de ensaio, com piso demarcado"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover object-[50%_58%] sm:aspect-[16/9] lg:aspect-[21/8]"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent"
            />

            <RingMark
              className="pointer-events-none absolute -right-16 -top-16 size-56 animate-ring-spin text-white/20"
              strokeWidth={2}
            />

            <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
              <span className="text-lg font-bold text-white sm:text-xl">
                Estrutura própria de ensaio
              </span>
              <span className="text-[13px] font-medium uppercase tracking-wider text-brand-300">
                Unidade Osasco / SP
              </span>
            </figcaption>
          </figure>
        </Reveal>

        {/* ---------- Trajetória na horizontal ---------- */}
        <Reveal delay={100}>
          {/* Alinhado à esquerda: a linha do tempo logo abaixo tem o fio
              vertical na margem esquerda e um selo centralizado destoaria. */}
          <div className="mt-16">
            <p className="eyebrow eyebrow-light">Nossa trajetória</p>
          </div>
        </Reveal>

        {/*
          Celular: linha vertical, com marcador, ano e título na mesma linha e
          um fio contínuo ligando os marcos.
          Tablet e desktop: mantém a grade horizontal já aprovada.
        */}
        <ol className="mt-8 grid gap-x-8 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-4">
          {TIMELINE.map((item, i) => {
            const isLast = i === TIMELINE.length - 1;
            return (
              <li key={item.year} className="relative">
                <Reveal delay={i * 90}>
                  {/* Fio vertical no celular; horizontal a partir de 1024px */}
                  {!isLast && (
                    <>
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-[6px] top-5 w-px bg-steel-200 sm:hidden"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute -right-8 left-6 top-[7px] hidden h-px bg-steel-200 lg:block"
                      />
                    </>
                  )}

                  <div className="flex gap-4 pb-8 sm:block sm:gap-0 sm:pb-0">
                    <span
                      aria-hidden="true"
                      className="relative mt-[7px] grid size-3.5 shrink-0 place-items-center rounded-full border-2 border-brand bg-white sm:mt-0"
                    >
                      <span className="size-1 rounded-full bg-brand" />
                    </span>

                    <div className="min-w-0 flex-1 sm:mt-5">
                      {/* Ano e título na mesma linha só no celular */}
                      <div className="flex flex-wrap items-baseline gap-x-2.5 sm:block">
                        <span className="font-display text-2xl font-bold leading-none text-brand sm:block sm:text-3xl">
                          {item.year}
                        </span>
                        <h3 className="text-lg font-bold leading-tight sm:mt-2.5">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-steel-600">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>

        {/* ---------- Diferenciais em palavras-chave ---------- */}
        <div className="mt-16 border-t border-steel-200 pt-10">
          <Reveal>
            {/* text-center no pai: a pílula é inline-flex e não centraliza
                por margem automática. No desktop volta à esquerda, alinhada
                com a grade de colunas logo abaixo. */}
            <div className="text-center sm:text-left">
              <p className="eyebrow eyebrow-light">O que nos diferencia</p>
            </div>
          </Reveal>

          {/* Celular: carrossel infinito */}
          <div className="group relative -mx-5 mt-8 overflow-hidden sm:hidden">
            <div className="flex w-max animate-marquee group-hover:paused motion-reduce:animate-none">
              <DifferentialTrack />
              <DifferentialTrack clone />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent"
            />
          </div>

          {/* Tablet e desktop: grade */}
          <ul className="mt-8 hidden gap-x-7 gap-y-9 sm:grid sm:grid-cols-2 lg:grid-cols-3">
            {DIFFERENTIALS.map((item, i) => (
              <li key={item.key}>
                <Reveal delay={i * 70}>
                  <Differential item={item} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
