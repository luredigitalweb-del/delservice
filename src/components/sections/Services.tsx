import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  CircuitBoard,
  Clock3,
  Cog,
  Disc3,
  Gauge,
  LayoutDashboard,
  Plus,
  ShoppingCart,
} from "lucide-react";

import { RingMark } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import { Shine } from "@/components/Shine";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/site";

/** Serviço de maior prioridade comercial — recebe o painel de destaque. */
const FEATURED = {
  icon: Gauge,
  title: "Aferição e certificação de cronotacógrafo",
  text: "O ensaio que mantém seu veículo regular perante o Inmetro, executado do início ao fim na nossa estrutura, sem intermediário e sem encaminhar o veículo para terceiros.",
  included: [
    "Ensaio em bancada própria, dentro do sistema metrológico",
    "Selagem e emissão da documentação de conformidade",
    "Horário agendado para reduzir a parada do veículo",
    "Registro da data da próxima verificação",
  ],
  message:
    "Quero fazer a aferição do cronotacógrafo. Qual o prazo e o valor?",
};

const SERVICES = [
  {
    icon: Cog,
    title: "Manutenção de cronotacógrafos",
    text: "Diagnóstico e reparo do equipamento e de suas partes, com peças adequadas e teste final em bancada antes da liberação do veículo.",
    message: "Meu cronotacógrafo está com problema. Vocês podem avaliar?",
  },
  {
    icon: ShoppingCart,
    title: "Venda de cronotacógrafos novos",
    text: "Equipamentos novos das principais marcas do mercado, com instalação, configuração e verificação inicial feitas pela nossa própria equipe.",
    message: "Quero comprar um cronotacógrafo novo. Quais marcas vocês têm?",
  },
  {
    icon: Disc3,
    title: "Bobinas e discos diagrama",
    text: "Acessórios e consumíveis originais para manter o registro do veículo em dia, com pronta entrega para frotas e motoristas autônomos.",
    message: "Preciso de bobinas / discos diagrama. Quais valores?",
  },
  {
    icon: LayoutDashboard,
    title: "Painéis automotivos (cluster)",
    text: "Reparo de painéis e instrumentos, corrigindo falhas de leitura, iluminação e comunicação com os demais módulos do veículo.",
    message: "Preciso de reparo no painel (cluster) do meu veículo.",
  },
  {
    icon: CircuitBoard,
    title: "Manutenção elétrica do sistema",
    text: "Chicotes, sensores, conexões e alimentação do cronotacógrafo. São a causa mais comum de falha intermitente no registro.",
    message: "Preciso de manutenção elétrica no sistema do cronotacógrafo.",
  },
];

export function Services() {
  const [open, setOpen] = useState(0);

  return (
    <section id="servicos" className="section section-dark curve-t curve-b">
      <div
        aria-hidden="true"
        className="ring-mesh pointer-events-none absolute inset-0 text-white/[0.04]"
      />

      <div className="container relative">
        {/* Centralizado só no celular; no desktop segue à esquerda */}
        <Reveal className="max-w-3xl text-center sm:text-left">
          <p className="eyebrow eyebrow-dark">Serviços</p>
          <h2 className="section-title mt-4 text-white">
            Tudo o que envolve o cronotacógrafo do seu veículo em{" "}
            <Shine>um só lugar</Shine>
          </h2>
        </Reveal>

        {/* min-w-0 nas colunas: sem isso o item da grade não encolhe abaixo da
            largura mínima do conteúdo e o card vaza para fora da tela */}
        <div className="mt-12 grid gap-6 [&>*]:min-w-0 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8">
          {/* ---------- Painel do serviço principal ---------- */}
          <Reveal>
            <div className="relative flex h-full min-w-0 flex-col overflow-hidden rounded-4xl border border-brand/40 bg-gradient-to-br from-brand/[0.18] via-ink-700 to-ink-800 p-6 sm:p-10">
              <RingMark
                className="pointer-events-none absolute -right-20 -top-20 size-64 animate-ring-spin text-white/[0.09]"
                strokeWidth={2}
              />

              <div className="relative flex flex-1 flex-col">
                <p className="eyebrow eyebrow-dark self-center sm:self-start">
                  <FEATURED.icon className="size-4" />
                  Serviço principal
                </p>

                <h3 className="mt-6 text-center text-[1.6rem] font-bold leading-tight text-white sm:text-left sm:text-[1.85rem]">
                  {FEATURED.title}
                </h3>

                <p className="mt-4 text-center text-[15px] leading-relaxed text-steel-300 sm:text-left">
                  {FEATURED.text}
                </p>

                <ul className="mt-7 space-y-3 border-t border-white/10 pt-7">
                  {FEATURED.included.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand text-white">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      <span className="text-[15px] leading-snug text-steel-200">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* mt-auto empurra o CTA para a base, alinhando com a lista */}
                <div className="mt-auto pt-9">
                  <Button asChild size="lg" variant="brand" className="w-full">
                    <a
                      href={whatsappLink(FEATURED.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Pedir orçamento
                      <span className="hidden sm:inline">da aferição</span>
                      <ArrowUpRight />
                    </a>
                  </Button>
                  <p className="mt-3.5 text-center text-xs text-steel-400">
                    Resposta de quem executa o serviço · Segunda a sexta
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* ---------- Lista expansível dos demais serviços ---------- */}
          <Reveal delay={120}>
            {/* overflow-hidden recorta o rodapé sangrado nos cantos arredondados */}
            <div className="flex h-full flex-col overflow-hidden rounded-4xl border border-white/10 bg-ink-800/60 px-6 pt-3 sm:px-8">
              <ul>
                {SERVICES.map((service, i) => {
                  const isOpen = open === i;
                  return (
                    <li
                      key={service.title}
                      className="border-b border-white/[0.08] last:border-b-0"
                    >
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? -1 : i)}
                        aria-expanded={isOpen}
                        aria-controls={`servico-${i}`}
                        className="group flex w-full items-center gap-4 py-5 text-left"
                      >
                        <span
                          className={cn(
                            "grid size-11 shrink-0 place-items-center rounded-xl border transition-colors",
                            isOpen
                              ? "border-brand bg-brand text-white"
                              : "border-white/10 bg-ink-700 text-brand-400 group-hover:border-brand/60",
                          )}
                        >
                          <service.icon className="size-5" />
                        </span>

                        <span
                          className={cn(
                            "flex-1 text-[17px] font-bold leading-snug transition-colors",
                            isOpen
                              ? "text-white"
                              : "text-steel-200 group-hover:text-white",
                          )}
                        >
                          {service.title}
                        </span>

                        <Plus
                          aria-hidden="true"
                          className={cn(
                            "size-5 shrink-0 text-brand-400 transition-transform duration-300",
                            isOpen && "rotate-45",
                          )}
                        />
                      </button>

                      {/*
                        grid-rows de 0fr para 1fr anima altura automática sem
                        precisar medir o conteúdo em JavaScript.
                      */}
                      <div
                        id={`servico-${i}`}
                        aria-hidden={!isOpen}
                        className={cn(
                          "grid overflow-hidden transition-all duration-300 ease-out",
                          isOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0",
                        )}
                      >
                        <div className="min-h-0 pl-[60px]">
                          <p className="pb-4 text-[15px] leading-relaxed text-steel-400">
                            {service.text}
                          </p>
                          <a
                            href={whatsappLink(service.message)}
                            target="_blank"
                            rel="noopener noreferrer"
                            /* Fora do foco quando fechado, para não virar
                               armadilha de teclado */
                            tabIndex={isOpen ? 0 : -1}
                            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-400 underline-offset-4 transition-colors hover:text-brand-300 hover:underline"
                          >
                            Pedir orçamento no WhatsApp
                            <ArrowUpRight className="size-4" />
                          </a>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/*
                Faixa horizontal: texto à esquerda, botão à direita. Sangra até
                as bordas do painel (-mx compensa o padding do container) para
                ser o rodapé da lista, não uma caixa dentro de outra caixa.
              */}
              <div className="-mx-6 mt-auto flex flex-col gap-4 border-t border-white/10 bg-brand/[0.06] px-6 py-6 sm:-mx-8 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8">
                <div>
                  <h3 className="text-[16px] font-bold leading-snug text-white">
                    Seu caso não está na lista?
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-[13px] text-steel-400">
                    <Clock3 className="size-3.5 shrink-0" />
                    Resposta da equipe técnica, sem atendimento automático
                  </p>
                </div>

                <Button asChild variant="outlineDark" className="shrink-0">
                  <a
                    href={whatsappLink(
                      "Tenho uma demanda específica com cronotacógrafo e queria saber se vocês atendem. Meu veículo é:",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Falar agora
                    <ArrowUpRight />
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
