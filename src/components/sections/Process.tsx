import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { Shine } from "@/components/Shine";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/site";

/* `short` é usado no celular, onde o card tem metade da largura */
const STEPS = [
  {
    step: "01",
    title: "Contato pelo WhatsApp",
    short: "Informe a placa e receba prazo e valor.",
    text: "Você informa a placa do veículo e nós consultamos o equipamento instalado e a situação da certificação. Respondemos com prazo e valor sem enrolação.",
  },
  {
    step: "02",
    title: "Agendamento",
    short: "Agendamento com hora marcada.",
    text: "Realizamos o agendamento do atendimento para reduzir o tempo de parada do veículo. Frotas podem agendar vários veículos na mesma janela.",
  },
  {
    step: "03",
    title: "Ensaio e certificação",
    short: "Verificação na nossa estrutura.",
    text: "Executamos a verificação em estrutura própria, seguindo os procedimentos exigidos do posto autorizado, com selagem e documentação.",
  },
  {
    step: "04",
    title: "Veículo liberado",
    short: "Documentação em mãos e data da próxima.",
    text: "Seu veículo volta a rodar em conformidade, com a documentação em mãos e a data da próxima aferição registrada.",
  },
];

const PAINS = [
  "Certificação vencida ou prestes a vencer",
  "Risco de multa e retenção do veículo",
  "Dificuldade de encontrar assistência especializada",
  "Falha no equipamento parando a operação",
];

export function Process() {
  return (
    <section className="section section-dark curve-t curve-b">
      <div
        aria-hidden="true"
        className="ring-mesh pointer-events-none absolute inset-0 text-white/[0.04]"
      />

      <div className="container relative">
        <Reveal className="max-w-2xl text-center sm:text-left">
          <p className="eyebrow eyebrow-dark">Como funciona</p>
          <h2 className="section-title mt-4 text-white">
            Um processo simples para resolver um <Shine>problema sério</Shine>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-steel-400">
            Do primeiro contato à liberação do veículo, você sabe exatamente em
            que etapa está.
          </p>
        </Reveal>

        <ol className="mt-12 grid grid-cols-2 gap-4 [&>*]:min-w-0 sm:mt-14 sm:gap-5 lg:grid-cols-4">
          {STEPS.map((item, i) => (
            <li key={item.step} className="h-full">
              <Reveal delay={i * 80} className="h-full">
                <div className="group relative flex h-full flex-col rounded-3xl border border-white/10 bg-ink-700 p-5 transition-colors hover:border-brand/50 sm:p-7">
                  {/* Celular: número em selo preenchido, compacto */}
                  <span className="grid size-9 place-items-center rounded-xl bg-brand text-[13px] font-bold text-white sm:hidden">
                    {item.step}
                  </span>
                  {/* Tablet e desktop: numeral grande em marca-d'água */}
                  <span className="hidden font-display text-5xl font-bold leading-none text-white/15 transition-colors group-hover:text-brand-400/70 sm:block">
                    {item.step}
                  </span>

                  <h3 className="mt-4 text-[15px] font-bold leading-snug text-white sm:mt-5 sm:text-lg">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-[13px] leading-snug text-steel-400 sm:mt-3 sm:text-[15px] sm:leading-relaxed">
                    <span className="sm:hidden">{item.short}</span>
                    <span className="hidden sm:inline">{item.text}</span>
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={120}>
          <div className="mt-16 flex flex-col gap-8 rounded-4xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-transparent p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                Se algum destes pontos é o seu caso, fale com a gente hoje
              </h3>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {PAINS.map((pain) => (
                  <li
                    key={pain}
                    className="flex items-start gap-2.5 text-[15px] text-steel-300"
                  >
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
                    {pain}
                  </li>
                ))}
              </ul>
            </div>

            <Button asChild size="lg" variant="brand" className="shrink-0">
              <a
                href={whatsappLink(
                  "Preciso regularizar o cronotacógrafo do meu veículo. Podem me ajudar?",
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Falar com um técnico
                <ArrowRight />
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
