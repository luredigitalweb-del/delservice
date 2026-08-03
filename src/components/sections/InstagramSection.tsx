import {
  ArrowUpRight,
  CalendarClock,
  FileCheck2,
  Instagram,
  MessageCircle,
} from "lucide-react";

import { InstagramPhone } from "@/components/instagram/InstagramPhone";
import { Reveal } from "@/components/Reveal";
import { Shine } from "@/components/Shine";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

/* Ícone no lugar do numeral: a numeração já é usada nos pilares e nas etapas */
const POINTS = [
  {
    icon: FileCheck2,
    title: "Conteúdo técnico, não promessa",
    text: "Prazos, orientações de conformidade e bastidores do processo de ensaio.",
  },
  {
    icon: CalendarClock,
    title: "Agenda e horários atualizados",
    text: "Disponibilidade da bancada e avisos de feriado ficam nos destaques.",
  },
  {
    icon: MessageCircle,
    title: "Atendimento direto",
    text: "Da publicação ao WhatsApp em um toque, com quem executa o serviço.",
  },
];


/**
 * Barra de perfil clicável. Renderizada duas vezes com visibilidade oposta:
 * no celular ela aparece depois do aparelho; a partir de 640px, acima do
 * título. Um componente só evita que as duas versões saiam do sincronismo.
 */
function ProfileBar({ className }: { className?: string }) {
  return (
    <a
      href={site.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group mx-auto w-full min-w-0 max-w-xl items-center gap-3 rounded-3xl border border-white/10 bg-white/[0.03] p-2.5 pr-3 transition-colors hover:border-brand/40 hover:bg-white/[0.06] sm:mx-0 sm:gap-5 sm:p-4 sm:pr-5",
        className,
      )}
    >
      {/* Gradiente oficial do Instagram: cor sem sair da identidade do site */}
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[linear-gradient(45deg,#F9CE34_5%,#EE2A7B_50%,#6228D7_95%)] text-white sm:size-12 sm:rounded-2xl">
        <Instagram className="size-5 sm:size-6" />
      </span>

      <span className="min-w-0 flex-1 text-left">
        <span className="block truncate text-[15px] font-bold leading-snug text-white sm:text-[17px]">
          {site.instagram}
        </span>
        <span className="block truncate text-[12px] text-steel-400 sm:text-[13px]">
          Agenda, horários e bastidores
        </span>
      </span>

      <span className="shrink-0 rounded-full border border-white/20 px-3 py-1.5 text-[12px] font-semibold text-white transition-colors group-hover:border-brand group-hover:bg-brand sm:px-4 sm:py-2 sm:text-[13px]">
        Ver perfil
      </span>
    </a>
  );
}

export function InstagramSection() {
  const years = new Date().getFullYear() - site.foundedYear;

  return (
    <section id="instagram" className="section section-dark curve-t curve-b">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 size-[460px] rounded-full bg-brand/15 blur-[140px]"
      />

      <div className="container relative">
        {/* min-w-0 nas colunas: sem isso a coluna não encolhe abaixo da largura
            mínima do conteúdo e a barra de perfil vaza para fora da tela */}
        {/* No celular o vão da grade (acima da barra de perfil) fica igual ao
            mt-7 do título logo abaixo dela. */}
        {/*
          No celular vale a ordem do DOM: barra e título, depois o aparelho,
          depois o restante. No desktop a colocação explícita recompõe as duas
          colunas, com o aparelho ocupando as duas linhas da coluna direita.
        */}
        <div className="grid items-center gap-7 [&>*]:min-w-0 sm:gap-10 lg:grid-cols-[1fr_auto] lg:gap-x-20 lg:gap-y-9">
          <Reveal className="lg:col-start-1 lg:row-start-1">
            {/* No celular esta barra reaparece abaixo do aparelho */}
            <ProfileBar className="mb-7 hidden sm:flex" />

            <h2 className="section-title text-center text-white sm:text-left">
              Acompanhe nossa <Shine>rotina técnica</Shine> de perto
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-center text-lg leading-relaxed text-steel-400 sm:mx-0 sm:text-left">
              Role o feed ao lado e veja como a Delservice se comunica: informação
              clara, sem exagero e sempre reforçando o que sustenta o serviço: a
              autorização do Inmetro.
            </p>
          </Reveal>

          {/* Simulador: no celular fica logo abaixo do título */}
          <Reveal
            delay={120}
            className="flex justify-center lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:block"
          >
            <InstagramPhone />
          </Reveal>

          <Reveal delay={60} className="lg:col-start-1 lg:row-start-2">
            {/* Posição da barra no celular: logo depois do aparelho */}
            <ProfileBar className="mb-7 flex sm:hidden" />

            {/* Linhas com fio separando, em vez da lista numerada vertical */}
            <ul className="max-w-xl">
              {POINTS.map((point) => (
                <li
                  key={point.title}
                  className="flex items-start gap-4 border-t border-white/10 py-5 last:border-b"
                >
                  <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-brand-400">
                    <point.icon className="size-[18px]" />
                  </span>
                  <div>
                    <h3 className="text-[17px] font-bold leading-snug text-white">
                      {point.title}
                    </h3>
                    <p className="mt-1 text-[15px] leading-snug text-steel-400">
                      {point.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
              <Button asChild size="lg" variant="brand" className="shrink-0">
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Seguir {site.instagram}
                  <ArrowUpRight />
                </a>
              </Button>

              <p className="text-center text-[15px] text-steel-400 sm:text-left">
                <span className="font-display text-xl font-bold text-white tabular-nums">
                  {years}
                </span>{" "}
                anos de história para acompanhar
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
