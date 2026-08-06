import { ArrowUpRight, Star } from "lucide-react";

import { CountUp } from "@/components/CountUp";
import { Reveal } from "@/components/Reveal";
import { Shine } from "@/components/Shine";
import { site } from "@/lib/site";

const REVIEWS = [
  {
    name: "Ivoney Paulino",
    meta: "3 avaliações",
    when: "3 semanas atrás",
    text: "Excelente atendimento e preço justo, nota 10, super recomendo.",
  },
  {
    name: "Adinoel Luis Alves",
    meta: "1 avaliação",
    when: "2 meses atrás",
    text: "Atendimento nota 10, ambiente de espera aconchegante, pessoal bem capacitado.",
  },
  {
    name: "Erli Gaspar",
    meta: "2 avaliações · 15 fotos",
    when: "4 meses atrás",
    text: "Segunda vez que faço aferição, fui indicado por um colega. Desde a primeira vez fiquei satisfeito, equipe super competente, educada e honesta, recomendo.",
  },
  {
    name: "Anderson Costa",
    meta: "Local Guide · 29 avaliações",
    when: "4 meses atrás",
    text: "Já sou cliente da Del há várias renovações de aferição. Sempre bem atencioso, cobra somente o necessário. Serviço nota 10, super indico.",
  },
  {
    name: "Andréa Andrade",
    meta: "Local Guide · 46 avaliações",
    when: "3 meses atrás",
    text: "Ótimo serviço, galera educada e atenciosa, super recomendo.",
  },
];

/* Textos do bloco de atendimentos, usados no celular e no desktop */
/* Sem "em média": com o "+" no número, os dois juntos se contradiziam */
const STATS_LABEL = "atendimentos por mês";
const STATS_TEXT =
  "Boa parte da nossa agenda vem de indicação e de clientes que renovam a aferição conosco há anos.";

type Review = (typeof REVIEWS)[number];

function Stars() {
  return (
    <div
      className="flex justify-center gap-0.5 sm:justify-start"
      aria-label="5 de 5 estrelas"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-4 fill-brand text-brand" />
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    // min-h no celular: iguala a altura ao card de atendimentos logo abaixo.
    // No tablet e no desktop quem controla a altura é a grade.
    <figure className="flex h-full min-h-[258px] flex-col rounded-3xl border border-steel-200 bg-white p-5 text-center shadow-card transition-all duration-300 hover:border-brand/50 sm:min-h-0 sm:p-7 sm:text-left lg:hover:-translate-y-1">
      <Stars />

      <blockquote className="mt-4 flex-1 text-[14px] leading-snug text-ink-500 sm:mt-5 sm:text-[15px] sm:leading-relaxed">
        {review.text}
      </blockquote>

      <figcaption className="mt-5 flex items-center justify-center gap-3 border-t border-steel-200 pt-4 sm:mt-6 sm:justify-start sm:pt-5">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-sm font-bold text-brand-300">
          {review.name.charAt(0)}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">{review.name}</p>
          <p className="truncate text-xs text-steel-500">
            {review.meta} · {review.when}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

/**
 * Grupo do carrossel do celular. Todo o vão fica no padding esquerdo de cada
 * item — nunca em `gap` nem no fim do grupo — para o espaço na emenda entre os
 * dois grupos ser idêntico ao interno e o laço não dar salto.
 */
function ReviewTrack({ clone = false }: { clone?: boolean }) {
  return (
    <ul
      aria-hidden={clone || undefined}
      className={
        "flex shrink-0 items-stretch" + (clone ? " motion-reduce:hidden" : "")
      }
    >
      {REVIEWS.map((review) => (
        /*
         * Largura calculada para o card ficar exatamente do tamanho do card de
         * atendimentos logo abaixo: a tela inteira menos o respiro lateral da
         * página. O pl-5 do próprio item cobre um dos lados.
         */
        <li
          key={review.name}
          className="w-[calc(100vw-1.25rem)] shrink-0 pl-5"
        >
          <ReviewCard review={review} />
        </li>
      ))}
    </ul>
  );
}

export function Testimonials() {
  return (
    <section id="depoimentos" className="section section-light">
      <div className="container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl text-center sm:text-left">
            <p className="eyebrow eyebrow-light">Depoimentos</p>
            <h2 className="section-title mt-4">
              Quem já passou pela nossa bancada{" "}
              <Shine tone="light">volta e indica</Shine>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-steel-600">
              Avaliações reais publicadas no perfil da Delservice no Google.
            </p>
          </Reveal>

          {/* text-center no pai: o link é inline-flex e só centraliza pelo
              alinhamento de texto do contêiner */}
          <Reveal delay={100} className="text-center sm:text-left">
            <a
              href={site.googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink underline-offset-4 transition-colors hover:text-brand hover:underline"
            >
              Ver avaliações no Google
              <ArrowUpRight className="size-4" />
            </a>
          </Reveal>
        </div>

        {/* ---------- Tablet e desktop: grade ---------- */}
        <div className="mt-14 hidden gap-5 [&>*]:min-w-0 sm:grid sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((review, i) => (
            <Reveal key={review.name} delay={i * 70} className="h-full">
              <ReviewCard review={review} />
            </Reveal>
          ))}

          <Reveal delay={350} className="h-full">
            <div className="flex h-full flex-col justify-center rounded-3xl bg-ink p-7 text-white">
              <p className="font-display text-5xl font-bold leading-none text-brand-300 tabular-nums">
                <CountUp to={site.monthlyClients} prefix="+" />
              </p>
              <p className="mt-3 text-lg font-semibold">{STATS_LABEL}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-steel-400">
                {STATS_TEXT}
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* ---------- Celular: carrossel infinito, sangrando nas bordas ---------- */}
      <div className="group relative mt-12 overflow-hidden sm:hidden">
        <div className="flex w-max animate-marquee group-hover:paused motion-reduce:animate-none">
          <ReviewTrack />
          <ReviewTrack clone />
        </div>

        {/* Esmaecimento estreito: com o card ocupando a largura da página, um
            gradiente largo cobriria o próprio conteúdo do card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-white to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-5 bg-gradient-to-l from-white to-transparent"
        />
      </div>

      {/* ---------- Celular: faixa fixa de atendimentos ---------- */}
      <div className="container sm:hidden">
        <div className="mt-5 flex min-h-[258px] flex-col justify-center rounded-3xl bg-ink px-6 py-7 text-center text-white">
          <p className="font-display text-5xl font-bold leading-none text-brand-300 tabular-nums">
            <CountUp to={site.monthlyClients} prefix="+" />
          </p>
          <p className="mt-3 text-lg font-semibold">{STATS_LABEL}</p>
          <p className="mt-2 text-[15px] leading-relaxed text-steel-400">
            {STATS_TEXT}
          </p>
        </div>
      </div>
    </section>
  );
}
