import { useState } from "react";
import { MapPin, Navigation } from "lucide-react";

import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Malha de ruas sugerida em CSS: dá leitura de mapa sem baixar nada. */
const STREETS: React.CSSProperties = {
  backgroundImage: [
    "repeating-linear-gradient(0deg, transparent 0 54px, #D9D9DE 54px 56px)",
    "repeating-linear-gradient(90deg, transparent 0 72px, #D9D9DE 72px 74px)",
    "linear-gradient(115deg, transparent 0 46%, #D9D9DE 46% 47.5%, transparent 47.5%)",
  ].join(", "),
};

/**
 * Mapa carregado só quando o visitante pede.
 * O embed do Google traz mais de 1 MB de script e tiles — num celular em rede
 * móvel ele demora e ainda concorre com o restante da página. Até o toque, o
 * espaço mostra o endereço e os dois caminhos que resolvem a maioria dos casos.
 */
export function MapEmbed({ className }: { className?: string }) {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <div
        className={cn(
          "overflow-hidden rounded-4xl border border-steel-200 bg-steel-100",
          className,
        )}
      >
        <iframe
          title="Localização da Delservice em Osasco"
          src={site.mapsEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="size-full min-h-[inherit] grayscale-[0.35] contrast-[1.05]"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-4xl border border-steel-200 bg-steel-100",
        className,
      )}
    >
      <div
        aria-hidden="true"
        style={STREETS}
        className="absolute inset-0 opacity-70"
      />

      <div className="relative flex h-full min-h-[inherit] flex-col items-center justify-center gap-4 p-7 text-center">
        <span className="grid size-12 place-items-center rounded-full bg-brand text-white shadow-[0_10px_25px_-10px_rgba(232,18,27,0.9)]">
          <MapPin className="size-6" />
        </span>

        <div>
          <p className="text-[15px] font-bold leading-snug text-ink">
            {site.address.street}
          </p>
          <p className="text-[15px] leading-snug text-steel-600">
            {site.address.district}, {site.address.city}/{site.address.state}
          </p>
        </div>

        <div className="mt-1 flex flex-col gap-2.5 sm:flex-row">
          <Button
            type="button"
            variant="brand"
            size="sm"
            onClick={() => setLoaded(true)}
          >
            Ver o mapa aqui
          </Button>

          <Button asChild variant="outlineLight" size="sm">
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
              <Navigation />
              Abrir no Google Maps
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
