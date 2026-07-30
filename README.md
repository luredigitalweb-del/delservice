# Delservice — Landing Page

Landing page de conversão para a **Delservice**, Posto Autorizado de Ensaio de
Cronotacógrafos (PAC) em Osasco/SP.

## Stack

- Vite + React 18 + TypeScript
- Tailwind CSS + shadcn/ui (Radix)
- lucide-react

## Como rodar

```bash
npm install
npm run dev     # http://localhost:8080
npm run build   # gera /dist
npm run preview
```

## Estrutura

```
src/
  components/
    instagram/      simulador de iPhone com o feed do @delserviceoficial
    sections/       seções da página, na ordem em que aparecem
    ui/             componentes shadcn (button, accordion)
    Logo.tsx        logotipo e anel de ticks em SVG
    Navbar.tsx      navbar flutuante
    Reveal.tsx      animação de entrada por IntersectionObserver
  lib/site.ts       telefone, endereço, horários e cidades atendidas
  pages/Index.tsx   composição da landing
```

## Onde editar

| O que | Arquivo |
| --- | --- |
| WhatsApp, endereço, horários, cidades | `src/lib/site.ts` |
| Serviços e textos dos cards | `src/components/sections/Services.tsx` |
| Depoimentos do Google | `src/components/sections/Testimonials.tsx` |
| Posts do simulador de Instagram | `src/components/instagram/InstagramPhone.tsx` |
| Criativos dos posts (arte em CSS) | `src/components/instagram/PostArt.tsx` |
| Perguntas frequentes | `src/components/sections/Faq.tsx` |
| Cores da marca | `tailwind.config.ts` (`brand`, `ink`, `steel`) |

## Design

- Seções alternando fundo **preto** e **branco**, com detalhes no **vermelho
  alaranjado** (`#D33302`) e escala de **cinza**.
- Padrão de anéis do cronotacógrafo (`.ring-mesh`) como assinatura visual,
  retirado do manual da marca.
- Tipografia **Encode Sans Semi Condensed**, substituta livre da **Metroflex
  Uni** do manual (comercial). A pilha em `tailwind.config.ts` já declara
  `"Metroflex Uni"` em primeiro lugar: ao licenciar a fonte, basta adicionar o
  `@font-face` e ela assume automaticamente, sem tocar em mais nada.

  | Manual | Peso CSS |
  | --- | --- |
  | Metroflex Uni Light | 300 |
  | Metroflex Uni Regular | 400 |
  | Metroflex Uni Medium | 500 |
  | Metroflex Uni Bold | 700 |
  | Metroflex Uni Heavy | 900 |
- Sem emojis, conforme diretriz de comunicação da empresa.

## Fotos reais da empresa

Coloque os arquivos em `public/fotos/` com estes nomes exatos (o site já
aponta para eles):

| Arquivo | Onde aparece |
| --- | --- |
| `estrutura-interna.jpg` | Seção "A Delservice", ao lado da linha do tempo |
| `fachada.jpg` | Seção "Atendimento", acima do mapa |

Enquanto não existirem, o componente `Photo` exibe um painel neutro da marca
no lugar — sem ícone de imagem quebrada. Detalhes em `public/fotos/LEIA-ME.txt`.

## Substituir os criativos do Instagram por fotos reais

Os criativos do feed e os blocos de destaque são feitos em CSS para não depender
de imagens. Para usar fotos reais da empresa, coloque os arquivos em `public/` e
troque o conteúdo de `PostArt.tsx` por `<img src="/foto.jpg" />` mantendo o
`aspect-square`.
