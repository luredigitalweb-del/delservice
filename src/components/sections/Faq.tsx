import { Reveal } from "@/components/Reveal";
import { Shine } from "@/components/Shine";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { site, whatsappLink } from "@/lib/site";

const FAQ = [
  {
    q: "O que é um PAC e por que isso importa?",
    a: `PAC significa Posto Autorizado de Ensaio de Cronotacógrafos. É o estabelecimento credenciado para executar a verificação do equipamento dentro do sistema metrológico brasileiro. A Delservice é credenciada desde ${site.pacYear}, o que garante que o ensaio e a documentação do seu veículo são reconhecidos oficialmente.`,
  },
  {
    q: "De quanto em quanto tempo preciso aferir o cronotacógrafo?",
    a: "A verificação é periódica e tem validade definida pela regulamentação vigente, além de ser exigida após reparos e intervenções no equipamento. No atendimento nós conferimos a situação do seu veículo e informamos a data limite antes de qualquer serviço.",
  },
  {
    q: "Quanto tempo o veículo fica parado?",
    a: "Como o ensaio é feito em estrutura própria, na maior parte dos casos o veículo é liberado no mesmo dia. Com agendamento prévio o tempo de parada é ainda menor. É o formato que recomendamos para frotas.",
  },
  {
    q: "Vocês atendem frotas com vários veículos?",
    a: "Sim. Programamos a agenda por lotes para que a frota não pare de operar, mantendo o histórico de cada veículo e avisando quando a próxima verificação se aproxima.",
  },
  {
    q: "Vocês vendem o equipamento e os acessórios?",
    a: "Sim. Trabalhamos com cronotacógrafos novos das principais marcas, além de bobinas e discos diagrama. A instalação, a configuração e a verificação inicial são feitas pela nossa própria equipe.",
  },
  {
    q: "Como faço um orçamento?",
    a: "Fale com a gente pelo WhatsApp informando o veículo e o serviço desejado. Você recebe o valor e o prazo direto de quem executa o serviço, sem intermediário.",
  },
];

export function Faq() {
  return (
    <section id="duvidas" className="section section-dark curve-t curve-b">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow eyebrow-dark">Dúvidas frequentes</p>
            <h2 className="section-title mt-4 text-white">
              O que os clientes costumam perguntar <Shine>antes de agendar</Shine>
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-steel-400">
              Ficou alguma dúvida fora da lista? Chame no WhatsApp e fale
              diretamente com a equipe técnica.
            </p>
            <a
              href={whatsappLink("Tenho uma dúvida sobre cronotacógrafo.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex text-sm font-semibold text-brand-300 underline-offset-4 hover:underline"
            >
              Tirar dúvida agora
            </a>
          </Reveal>

          <Reveal delay={120}>
            <Accordion type="single" collapsible className="grid gap-3">
              {FAQ.map((item, i) => (
                <AccordionItem key={item.q} value={`item-${i}`}>
                  <AccordionTrigger>{item.q}</AccordionTrigger>
                  <AccordionContent>{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
