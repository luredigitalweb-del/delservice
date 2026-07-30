import { Award, FileCheck2, GaugeCircle, Users } from "lucide-react";

import { RingMark } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import { Shine } from "@/components/Shine";
import { site } from "@/lib/site";

const PILLARS = [
  {
    icon: FileCheck2,
    title: "Autorização Inmetro",
    text: `Posto Autorizado de Ensaio de Cronotacógrafos desde ${site.pacYear}, atuando dentro do sistema metrológico brasileiro.`,
  },
  {
    icon: GaugeCircle,
    title: "Estrutura própria de ensaio",
    text: "Bancada e equipamentos próprios para a verificação, o que reduz prazo e devolve o veículo à operação mais rápido.",
  },
  {
    icon: Award,
    title: "Equipe treinada",
    text: "Técnicos com especialização exclusiva em cronotacógrafos e nos sistemas eletrônicos embarcados do veículo.",
  },
  {
    icon: Users,
    title: `${site.monthlyClients} atendimentos por mês`,
    text: "Transportadoras, frotistas, cooperativas, concessionárias, oficinas parceiras e motoristas autônomos.",
  },
];

type PillarItem = (typeof PILLARS)[number];

/**
 * Coluna editorial com fio superior, sem moldura de card: o fio muda para a
 * cor da marca no hover, marcando o item sem precisar de caixa.
 */
function Pillar({ pillar, index }: { pillar: PillarItem; index: number }) {
  return (
    <div className="group/item h-full border-t-2 border-steel-200 pt-6 transition-colors duration-300 hover:border-brand">
      <div className="flex items-start justify-between gap-3">
        <span className="font-display text-[2.75rem] font-bold leading-none text-steel-200 transition-colors duration-300 group-hover/item:text-brand/45">
          {String(index + 1).padStart(2, "0")}
        </span>
        <pillar.icon className="mt-1 size-5 shrink-0 text-brand" />
      </div>

      <h3 className="mt-5 text-lg font-bold leading-tight">{pillar.title}</h3>
      <p className="mt-2.5 text-[15px] leading-relaxed text-steel-600">
        {pillar.text}
      </p>
    </div>
  );
}

/**
 * Um grupo do carrossel. O vão fica no padding esquerdo de cada item, nunca
 * em `gap` nem no fim do grupo: assim o espaço entre o último item de um grupo
 * e o primeiro do próximo é idêntico ao espaço interno, e o deslocamento de
 * -50% emenda sem salto.
 */
function PillarTrack({ clone = false }: { clone?: boolean }) {
  return (
    <ul
      aria-hidden={clone || undefined}
      className={"flex shrink-0" + (clone ? " motion-reduce:hidden" : "")}
    >
      {PILLARS.map((pillar, i) => (
        <li key={pillar.title} className="w-[268px] shrink-0 pl-5">
          <Pillar pillar={pillar} index={i} />
        </li>
      ))}
    </ul>
  );
}

export function Credentials() {
  return (
    <section className="section section-light">
      <div className="container">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow eyebrow-light">Por que confiar</p>
          <h2 className="section-title mt-4">
            Conformidade <Shine tone="light">comprovada</Shine>, não prometida
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-steel-600">
            Não somos uma oficina mecânica comum. Somos especialistas em
            conformidade legal, metrologia e segurança de frota.
          </p>
        </Reveal>

        {/* ---------- Celular: carrossel infinito ---------- */}
        <div className="group relative -mx-5 mt-12 overflow-hidden sm:hidden">
          <div className="flex w-max animate-marquee group-hover:paused motion-reduce:animate-none">
            <PillarTrack />
            <PillarTrack clone />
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

        {/* ---------- Tablet e desktop: grade ---------- */}
        <ol className="mt-16 hidden gap-x-8 gap-y-10 sm:grid sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, i) => (
            <li key={pillar.title}>
              <Reveal delay={i * 90}>
                <Pillar pillar={pillar} index={i} />
              </Reveal>
            </li>
          ))}
        </ol>

        {/* Faixa escura fecha a seção com a credencial que sustenta tudo acima */}
        <Reveal delay={120}>
          <div className="relative mx-auto mt-16 max-w-5xl overflow-hidden rounded-4xl bg-ink px-7 py-6 text-white sm:px-10">
            <div
              aria-hidden="true"
              className="ring-mesh pointer-events-none absolute inset-0 text-white/[0.06]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-brand/20 blur-[110px]"
            />

            {/* Anel ao lado do texto mantém a altura baixa; o grupo inteiro
                fica centrado e as linhas alinhadas ao centro. */}
            {/* Anel ao lado do texto mantém a altura baixa; o grupo inteiro
                fica centrado e as linhas alinhadas ao centro. */}
            <div className="relative flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-center sm:gap-5">
              <RingMark
                className="size-10 shrink-0 animate-ring-spin text-steel-400"
                strokeWidth={3.5}
              />
              {/* max-w-4xl: largura suficiente para a segunda linha caber inteira */}
              <div className="max-w-4xl">
                <p className="text-base font-bold leading-snug sm:text-[17px]">
                  Posto Autorizado de Ensaio de Cronotacógrafos, credenciado
                  pelo Inmetro desde {site.pacYear}
                </p>
                <p className="mt-1 text-sm leading-snug text-steel-400">
                  Toda aferição sai com selagem e documentação de conformidade,
                  o que só um posto credenciado pode emitir.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
