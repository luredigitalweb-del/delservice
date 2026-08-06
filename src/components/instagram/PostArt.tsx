import { RingMark } from "@/components/Logo";
import { site } from "@/lib/site";

export type PostVariant =
  | "afericao"
  | "horario"
  | "agenda"
  | "pac"
  | "aniversario"
  | "visita"
  | "painel";

function Watermark({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
      <RingMark
        className={tone === "light" ? "size-5 text-steel-400" : "size-5 text-white/50"}
        strokeWidth={4}
      />
      {/* Inline, não flex — mesma linha de base para os dois pesos (ver Logo.tsx) */}
      <span className="whitespace-nowrap text-[10px] leading-[1.15]">
        <span
          className={
            tone === "light" ? "font-black text-brand" : "font-black text-brand-400"
          }
        >
          DEL
        </span>
        <span
          className={
            tone === "light" ? "font-light text-steel-600" : "font-light text-white"
          }
        >
          Service
        </span>
      </span>
    </div>
  );
}

/** Criativos do feed reproduzidos em CSS, no padrão visual da marca. */
export function PostArt({ variant }: { variant: PostVariant }) {
  if (variant === "afericao") {
    return (
      <div className="relative aspect-square overflow-hidden bg-ink">
        <div className="ring-mesh absolute inset-0 text-white/10" />
        <div className="absolute -left-10 -top-10 size-44 rounded-full bg-brand/30 blur-3xl" />
        <div className="relative flex h-full flex-col justify-center px-6">
          <p className="text-[9px] font-bold uppercase tracking-[0.28em] text-brand-400">
            Autorizado pelo Inmetro
          </p>
          <p className="mt-3 text-[27px] font-black uppercase leading-[0.95] text-white">
            Aferição de
            <br />
            cronotacógrafo
          </p>
          <div className="mt-4 h-px w-16 bg-brand" />
          <p className="mt-4 max-w-[85%] text-[11px] leading-snug text-steel-300">
            Certificação em estrutura própria de ensaio. Seu veículo em
            conformidade e liberado para rodar.
          </p>
          <span className="mt-5 w-fit rounded-full bg-brand px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">
            Agende pelo WhatsApp
          </span>
        </div>
        <Watermark tone="dark" />
      </div>
    );
  }

  if (variant === "horario") {
    return (
      <div className="relative aspect-square overflow-hidden bg-steel-100">
        <div className="ring-mesh absolute inset-0 text-steel-300/50" />
        <div className="relative flex h-full flex-col justify-center px-6">
          <p className="text-[9px] font-bold uppercase tracking-[0.28em] text-brand">
            Atendimento
          </p>
          <p className="mt-2 text-[25px] font-black uppercase leading-[0.95] text-ink">
            Horário de
            <br />
            funcionamento
          </p>
          <ul className="mt-5 space-y-1.5">
            {site.hours.map((h) => (
              <li
                key={h.days}
                className="flex items-center justify-between gap-2 rounded-md bg-white px-3 py-1.5"
              >
                <span className="text-[10px] font-semibold text-ink">
                  {h.days}
                </span>
                <span className="text-[10px] font-bold text-brand">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
        <Watermark />
      </div>
    );
  }

  if (variant === "agenda") {
    return (
      <div className="relative aspect-square overflow-hidden bg-brand">
        <div className="ring-mesh absolute inset-0 text-white/20" />
        <div className="relative flex h-full flex-col justify-center px-6 text-white">
          <p className="text-[9px] font-bold uppercase tracking-[0.28em] text-white/80">
            Osasco e região
          </p>
          <p className="mt-3 text-[34px] font-black uppercase leading-[0.9]">
            Agenda
            <br />
            aberta
          </p>
          <p className="mt-4 max-w-[80%] text-[11px] leading-snug text-white/90">
            Venha nos visitar, conheça nossos serviços e faça um orçamento sem
            compromisso.
          </p>
          <span className="mt-5 w-fit rounded-full bg-ink px-4 py-1.5 text-[11px] font-bold tracking-wide">
            (11) 99896-0506
          </span>
        </div>
        <Watermark tone="dark" />
      </div>
    );
  }

  if (variant === "pac") {
    return (
      <div className="relative aspect-square overflow-hidden bg-ink">
        <div className="absolute inset-0 bg-gradient-to-br from-brand/25 via-transparent to-transparent" />
        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
          <RingMark className="size-24 text-steel-500" strokeWidth={3} />
          <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.3em] text-brand-400">
            Posto autorizado
          </p>
          <p className="mt-2 text-[22px] font-black uppercase leading-tight text-white">
            PAC Cronotacógrafo
          </p>
          <p className="mt-3 text-[11px] leading-snug text-steel-400">
            Credenciados dentro do sistema metrológico brasileiro desde{" "}
            {site.pacYear}.
          </p>
        </div>
        <Watermark tone="dark" />
      </div>
    );
  }

  if (variant === "aniversario") {
    const years = new Date().getFullYear() - site.foundedYear;
    return (
      <div className="relative aspect-square overflow-hidden bg-white">
        <div className="ring-mesh absolute inset-0 text-steel-200" />
        <div className="relative flex h-full flex-col items-center justify-center text-center">
          <p className="font-display text-[86px] font-bold leading-none text-brand">
            {years}
          </p>
          <p className="-mt-1 text-[26px] font-light tracking-[0.2em] text-steel-600">
            ANOS
          </p>
          <div className="mt-4 h-px w-20 bg-brand" />
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
            Parabéns, Delservice
          </p>
        </div>
        <Watermark />
      </div>
    );
  }

  if (variant === "visita") {
    return (
      <div className="relative aspect-square overflow-hidden bg-steel-100">
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-ink" />
        <div className="ring-mesh absolute inset-0 text-steel-400/30" />
        <div className="relative flex h-full flex-col justify-between p-6">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.28em] text-brand">
              Estamos te esperando
            </p>
            <p className="mt-2 text-[28px] font-black uppercase leading-[0.95] text-ink">
              Nos faça
              <br />
              uma visita
            </p>
          </div>
          <div className="text-white">
            <p className="text-[11px] font-semibold leading-snug">
              {site.address.street}, {site.address.district}
            </p>
            <p className="text-[11px] leading-snug text-steel-400">
              {site.address.city} / {site.address.state}, CEP{" "}
              {site.address.zip}
            </p>
          </div>
        </div>
        <Watermark tone="dark" />
      </div>
    );
  }

  return (
    <div className="relative aspect-square overflow-hidden bg-ink-800">
      <div className="ring-mesh absolute inset-0 text-white/10" />
      <div className="relative flex h-full flex-col justify-center px-6">
        <p className="text-[9px] font-bold uppercase tracking-[0.28em] text-brand-400">
          Serviço técnico
        </p>
        <p className="mt-3 text-[26px] font-black uppercase leading-[0.95] text-white">
          Painel
          <br />
          automotivo
        </p>
        <div className="mt-4 h-px w-16 bg-brand" />
        <p className="mt-4 max-w-[85%] text-[11px] leading-snug text-steel-300">
          Reparo de cluster com diagnóstico eletrônico e teste antes da entrega.
        </p>
        <div className="mt-5 flex gap-1.5">
          {[38, 62, 84, 55].map((h, i) => (
            <span
              key={i}
              style={{ height: `${h * 0.35}px` }}
              className="w-3 rounded-sm bg-brand-400/80"
            />
          ))}
        </div>
      </div>
      <Watermark tone="dark" />
    </div>
  );
}
