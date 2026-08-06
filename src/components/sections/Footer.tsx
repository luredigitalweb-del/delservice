import { Globe, Instagram, MapPin, Phone } from "lucide-react";

import { Logo } from "@/components/Logo";
import { WHATSAPP_DISPLAY, site, whatsappLink } from "@/lib/site";

const NAV = [
  { label: "Serviços", href: "#servicos" },
  { label: "A Delservice", href: "#sobre" },
  { label: "Instagram", href: "#instagram" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Atendimento", href: "#atendimento" },
  { label: "Contato", href: "#contato" },
];

const SERVICES = [
  "Aferição e certificação",
  "Manutenção de cronotacógrafos",
  "Venda de equipamentos novos",
  "Bobinas e discos diagrama",
  "Painéis automotivos",
  "Elétrica do sistema",
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="section-dark curve-t relative overflow-hidden pt-16">
      <div
        aria-hidden="true"
        className="ring-mesh pointer-events-none absolute inset-0 text-white/[0.04]"
      />

      <div className="container relative">
        {/* ---------- Celular: rodapé minimalista ---------- */}
        <div className="border-b border-white/10 pb-8 text-center sm:hidden">
          <Logo className="justify-center" />

          <p className="mx-auto mt-4 max-w-xs text-[15px] leading-snug text-steel-400">
            Posto Autorizado de Ensaio de Cronotacógrafos em Osasco desde{" "}
            {site.foundedYear}.
          </p>

          {/* Só os três contatos que levam a uma ação */}
          <div className="mt-6 flex flex-col items-center gap-3.5">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-[15px] font-semibold text-white transition-colors hover:text-brand-300"
            >
              <Phone className="size-4 shrink-0 text-brand-300" />
              {WHATSAPP_DISPLAY}
            </a>

            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-[15px] text-steel-400 transition-colors hover:text-brand-300"
            >
              <MapPin className="size-4 shrink-0 text-brand-300" />
              {site.address.street}
            </a>

            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-[15px] text-steel-400 transition-colors hover:text-brand-300"
            >
              <Instagram className="size-4 shrink-0 text-brand-300" />
              {site.instagram}
            </a>
          </div>
        </div>

        {/* ---------- Tablet e desktop: rodapé completo ---------- */}
        <div className="hidden gap-12 border-b border-white/10 pb-12 sm:grid md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-steel-400">
              Posto Autorizado de Ensaio de Cronotacógrafos, atuando em Osasco
              desde {site.foundedYear}. Conformidade, segurança e atendimento
              técnico especializado.
            </p>
          </div>

          <nav aria-label="Navegação do rodapé">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Navegação
            </h3>
            <ul className="mt-5 space-y-2.5">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[15px] text-steel-400 transition-colors hover:text-brand-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Serviços
            </h3>
            <ul className="mt-5 space-y-2.5">
              {SERVICES.map((item) => (
                <li key={item} className="text-[15px] text-steel-400">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contato
            </h3>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-[15px] text-steel-400 transition-colors hover:text-brand-300"
                >
                  <Phone className="mt-0.5 size-4 shrink-0 text-brand-300" />
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-[15px] leading-snug text-steel-400 transition-colors hover:text-brand-300"
                >
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand-300" />
                  <span>
                    {site.address.street}
                    <br />
                    {site.address.district}, {site.address.city}/
                    {site.address.state}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-[15px] text-steel-400 transition-colors hover:text-brand-300"
                >
                  <Instagram className="mt-0.5 size-4 shrink-0 text-brand-300" />
                  {site.instagram}
                </a>
              </li>
              <li>
                <a
                  href={site.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-[15px] text-steel-400 transition-colors hover:text-brand-300"
                >
                  <Globe className="mt-0.5 size-4 shrink-0 text-brand-300" />
                  delservice.com.br
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 py-6 text-center text-[13px] text-steel-500 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:py-7 sm:text-left">
          <p>Seg a qui 08h-18h · Sex 08h-17h</p>
          <p>
            {year} {site.legalName}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
