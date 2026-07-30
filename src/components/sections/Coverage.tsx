import { Clock3, MapPin, Navigation, Phone } from "lucide-react";

import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { Shine } from "@/components/Shine";
import { Button } from "@/components/ui/button";
import { WHATSAPP_DISPLAY, site, whatsappLink } from "@/lib/site";

const AUDIENCE = [
  "transportadoras",
  "frotas próprias",
  "caminhoneiros autônomos",
  "empresas de ônibus",
  "transporte escolar e vans",
  "fretamento",
  "cooperativas",
  "empresas agrícolas",
  "concessionárias",
  "oficinas parceiras",
];

/** Junta a lista em texto corrido, com "e" antes do último item. */
function toSentence(items: readonly string[]) {
  if (items.length < 2) return items.join("");
  return `${items.slice(0, -1).join(", ")} e ${items[items.length - 1]}`;
}

export function Coverage() {
  return (
    <section id="atendimento" className="section section-light pb-16 md:pb-20">
      <div className="container">
        {/* ---------- Cabeçalho ---------- */}
        <Reveal className="max-w-3xl text-center sm:text-left">
          <p className="eyebrow eyebrow-light">Atendimento</p>
          <h2 className="section-title mt-4">
            Estamos em Osasco, atendendo toda a{" "}
            <Shine tone="light">região oeste</Shine>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-steel-600">
            Ponto de fácil acesso na Av. Presidente Médici, com estrutura
            preparada para receber desde o veículo do autônomo até a programação
            completa de uma frota.
          </p>
        </Reveal>

        {/* ---------- Mapa e fachada, antes de qualquer informação ---------- */}
        <Reveal delay={100}>
          <div className="mt-12 grid gap-5 lg:grid-cols-[1.7fr_1fr]">
            <div className="min-h-[380px] overflow-hidden rounded-4xl border border-steel-200 bg-steel-100 lg:min-h-[440px]">
              <iframe
                title="Localização da Delservice em Osasco"
                src={site.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="size-full min-h-[380px] grayscale-[0.35] contrast-[1.05] lg:min-h-[440px]"
              />
            </div>

            <Photo
              src="/fotos/fachada.jpg"
              alt="Fachada da Delservice na Av. Presidente Médici, com o letreiro DELService acima do portão de acesso"
              caption="Procure por este letreiro na chegada"
              className="min-h-[260px] lg:min-h-[440px]"
            />
          </div>
        </Reveal>

        {/* ---------- Celular: card único com fios separando ---------- */}
        <Reveal delay={80}>
          <div className="mt-5 divide-y divide-steel-200 overflow-hidden rounded-4xl border border-steel-200 bg-white text-left sm:hidden">
            <div className="flex gap-3.5 p-5">
              <MapPin className="mt-0.5 size-5 shrink-0 text-brand" />
              <div className="min-w-0">
                <p className="text-[15px] font-medium leading-snug text-ink">
                  {site.address.street}
                </p>
                <p className="text-[15px] leading-snug text-steel-600">
                  {site.address.district}, {site.address.city}/
                  {site.address.state}
                </p>
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand underline-offset-4 hover:underline"
                >
                  <Navigation className="size-4" />
                  Como chegar
                </a>
              </div>
            </div>

            <div className="flex gap-3.5 p-5">
              <Clock3 className="mt-0.5 size-5 shrink-0 text-brand" />
              {/* Horários condensados: três linhas viram duas */}
              <div className="min-w-0 text-[15px] leading-snug">
                <p className="font-medium text-ink">
                  Seg a qui 08h–18h · Sex 08h–17h
                </p>
                <p className="text-steel-600">Sábado e domingo fechado</p>
              </div>
            </div>

            <div className="p-5">
              <Button asChild variant="brand" className="w-full">
                <a
                  href={whatsappLink(
                    "Quero agendar um atendimento na Delservice.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Phone />
                  {WHATSAPP_DISPLAY}
                </a>
              </Button>
            </div>
          </div>
        </Reveal>

        {/* ---------- Tablet e desktop: três colunas ---------- */}
        <Reveal delay={80}>
          <dl className="mt-5 hidden gap-px overflow-hidden rounded-4xl bg-steel-200 sm:grid md:grid-cols-3">
            <div className="bg-white p-7">
              <MapPin className="size-5 text-brand" />
              <dt className="mt-4 text-sm font-bold uppercase tracking-wider text-steel-500">
                Endereço
              </dt>
              <dd className="mt-2 text-[15px] font-medium leading-relaxed text-ink">
                {site.address.street}
                <br />
                {site.address.district}, {site.address.city}/{site.address.state}
                <br />
                CEP {site.address.zip}
              </dd>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand underline-offset-4 hover:underline"
              >
                <Navigation className="size-4" />
                Como chegar
              </a>
            </div>

            <div className="bg-white p-7">
              <Clock3 className="size-5 text-brand" />
              <dt className="mt-4 text-sm font-bold uppercase tracking-wider text-steel-500">
                Horários
              </dt>
              <dd className="mt-2 space-y-1.5">
                {site.hours.map((h) => (
                  <span key={h.days} className="block text-[15px] leading-snug">
                    <span className="font-medium text-ink">{h.days}: </span>
                    <span className="text-steel-600">{h.time}</span>
                  </span>
                ))}
              </dd>
            </div>

            <div className="flex flex-col bg-white p-7">
              <Phone className="size-5 text-brand" />
              <dt className="mt-4 text-sm font-bold uppercase tracking-wider text-steel-500">
                Contato
              </dt>
              <dd className="mt-2 flex-1">
                <span className="block text-[15px] leading-relaxed text-steel-600">
                  Fale com a equipe técnica e receba prazo e valor no mesmo
                  atendimento.
                </span>
              </dd>
              <Button asChild variant="brand" className="mt-5 w-full">
                <a
                  href={whatsappLink("Quero agendar um atendimento na Delservice.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Phone />
                  {WHATSAPP_DISPLAY}
                </a>
              </Button>
            </div>
          </dl>
        </Reveal>

        {/* ---------- Celular: número em destaque e resumo curto ---------- */}
        <Reveal delay={80}>
          <div className="mt-10 grid gap-7 border-t border-steel-200 pt-8 text-left sm:hidden">
            <div className="flex gap-4">
              <span className="font-display text-4xl font-bold leading-none text-brand tabular-nums">
                {site.cities.length}
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-bold uppercase tracking-wider text-steel-500">
                  Cidades atendidas
                </h3>
                <p className="mt-1.5 text-[15px] leading-snug text-ink-500">
                  {site.cities.slice(0, 4).join(", ")} e mais{" "}
                  {site.cities.length - 4}. Raio de 20 km a partir de Osasco.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="font-display text-4xl font-bold leading-none text-brand tabular-nums">
                {AUDIENCE.length}
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-bold uppercase tracking-wider text-steel-500">
                  Segmentos atendidos
                </h3>
                <p className="mt-1.5 text-[15px] leading-snug text-ink-500">
                  {AUDIENCE.slice(0, 4).join(", ")} e mais{" "}
                  {AUDIENCE.length - 4}. Do veículo único à frota inteira.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ---------- Tablet e desktop: listas completas ---------- */}
        <Reveal delay={80}>
          <div className="mt-14 hidden gap-10 border-t border-steel-200 pt-10 sm:grid lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-steel-500">
                Onde atendemos
              </h3>
              <p className="mt-3 text-lg leading-relaxed text-ink-500">
                {toSentence(site.cities)}.
              </p>
              <p className="mt-2 text-[15px] text-steel-500">
                Raio aproximado de 20 km a partir da unidade em Osasco.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-steel-500">
                Quem atendemos
              </h3>
              <p className="mt-3 text-lg leading-relaxed text-ink-500">
                Atendemos {toSentence(AUDIENCE)}.
              </p>
              <p className="mt-2 text-[15px] text-steel-500">
                Do veículo único à programação completa de frota.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
