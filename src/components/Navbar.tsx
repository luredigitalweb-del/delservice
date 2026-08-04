import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";

import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/site";

const LINKS = [
  { label: "Serviços", href: "#servicos" },
  { label: "A Delservice", href: "#sobre" },
  { label: "Instagram", href: "#instagram" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Atendimento", href: "#atendimento" },
  { label: "Contato", href: "#contato" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
      <nav
        aria-label="Navegação principal"
        className={cn(
          "pointer-events-auto mx-auto flex w-full max-w-6xl items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-all duration-300 sm:px-5",
          scrolled
            ? "border-steel-200 bg-white shadow-float"
            /* backdrop-blur só a partir de 640px: a navbar fica sempre visível
               e o desfoque de fundo se refaz a cada quadro de rolagem, o que
               pesa demais em celular. Abaixo disso vai fundo sólido. */
            : "border-steel-200/80 bg-white sm:bg-white/95 sm:backdrop-blur-xl",
        )}
      >
        <a
          href="#topo"
          className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          aria-label="Delservice, ir para o início"
        >
          <Logo tone="light" />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3 py-2 text-[13px] font-medium text-steel-600 transition-colors hover:bg-steel-100 hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button
            asChild
            size="sm"
            variant="brand"
            className="hidden h-10 sm:inline-flex"
          >
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <Phone />
              Falar no WhatsApp
            </a>
          </Button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="grid size-10 place-items-center rounded-full border border-steel-300 text-ink transition-colors hover:border-brand hover:text-brand lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Menu mobile */}
      <div
        id="menu-mobile"
        className={cn(
          "pointer-events-auto mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-steel-200 bg-white transition-all duration-300 lg:hidden",
          open
            ? "max-h-[520px] opacity-100 shadow-float"
            : "pointer-events-none max-h-0 border-transparent opacity-0",
        )}
      >
        <ul className="flex flex-col p-3">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 text-[15px] font-medium text-steel-600 transition-colors hover:bg-steel-100 hover:text-brand"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="p-1 pt-2">
            <Button asChild variant="brand" className="w-full">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                <Phone />
                Falar no WhatsApp
              </a>
            </Button>
          </li>
        </ul>
      </div>
    </header>
  );
}
