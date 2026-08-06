/**
 * Dados oficiais da Delservice usados em toda a landing page.
 * Centralizados aqui para alterar telefone, horários e endereço em um único lugar.
 */

export const WHATSAPP_NUMBER = "5511998960506";
export const WHATSAPP_DISPLAY = "(11) 99896-0506";

/**
 * Abertura fixa de TODA mensagem de WhatsApp do site: a equipe identifica a
 * origem do contato já na primeira linha, antes de ler o pedido.
 * O argumento deve trazer só o assunto — a saudação vem daqui.
 */
const OPENING = "Olá! Vim pelo site.";

export function whatsappLink(
  subject = "Gostaria de falar sobre cronotacógrafo.",
) {
  const text = `${OPENING} ${subject}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const site = {
  name: "Delservice",
  legalName: "Delservice Tacógrafos",
  tagline: "Posto Autorizado de Cronotacógrafo",
  instagram: "@delserviceoficial",
  instagramUrl: "https://www.instagram.com/delserviceoficial/",
  website: "https://www.delservice.com.br/",
  googleUrl: "https://www.google.com/search?q=delservice",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Av.+Presidente+M%C3%A9dici,+1735+-+Osasco+-+SP,+06268-000",
  mapsEmbed:
    "https://www.google.com/maps?q=Av.%20Presidente%20M%C3%A9dici%2C%201735%20-%20Osasco%20-%20SP%2C%2006268-000&output=embed",
  address: {
    street: "Av. Presidente Médici, 1735",
    district: "Jd. Aliança",
    city: "Osasco",
    state: "SP",
    zip: "06268-000",
  },
  hours: [
    { days: "Segunda a quinta", time: "08h00 às 18h00" },
    { days: "Sexta-feira", time: "08h00 às 17h00" },
    { days: "Sábado e domingo", time: "Fechado" },
  ],
  foundedYear: 2003,
  pacYear: 2011,
  /* Exibido sempre como "+ de 200": o volume varia mês a mês e um número
     exato ficaria desatualizado sem ninguém perceber. */
  monthlyClients: 200,
  cities: [
    "Osasco",
    "São Paulo (Zona Oeste)",
    "Barueri",
    "Carapicuíba",
    "Santana de Parnaíba",
    "Caieiras",
    "Perus",
    "Jandira",
    "Itapevi",
    "Taboão da Serra",
    "Embu das Artes",
  ],
} as const;
