# Contexto do projeto — Delservice

Documento de continuidade. Reúne as decisões tomadas, o porquê de cada uma e
os pontos em aberto. Leia antes de mexer no projeto.

---

## 1. O cliente

**Delservice Tacógrafos** — Posto Autorizado de Ensaio de Cronotacógrafos
(PAC), credenciado pelo Inmetro. Fundada em 2003, em Osasco/SP.

| | |
| --- | --- |
| WhatsApp | (11) 99896-0506 |
| Endereço | Av. Presidente Médici, 1735 — Jd. Aliança, Osasco/SP, 06268-000 |
| Instagram | @delserviceoficial |
| Site | delservice.com.br |
| Landing page | lp.delservice.com.br |
| Horários | Seg a qui 08h-18h · Sex 08h-17h · Sáb e dom fechado |

**Marcos:** 2003 fundação (Delco Remy) · 2005 representação Seva · 2010 posto
de selagem · 2011 credenciamento PAC.

### Posicionamento — o que o cliente pediu explicitamente

- **Não parecer oficina mecânica comum.** Foi o ponto mais enfatizado.
- Comunicação técnica, limpa, sem promessa exagerada nem sensacionalismo.
- Reforçar sempre a condição de **PAC autorizado pelo Inmetro**.
- **Sem emojis** em nenhum lugar.
- Vender confiança, conformidade legal e segurança — não serviço técnico.

### Serviços, na ordem de prioridade comercial

1. Aferição e certificação de cronotacógrafo ← **carro-chefe**
2. Manutenção de cronotacógrafos
3. Venda de equipamentos novos
4. Bobinas e discos diagrama
5. Painéis automotivos (cluster)
6. Manutenção elétrica do sistema

---

## 2. Stack

Vite + React 18 + TypeScript + Tailwind + shadcn/ui (Radix) + lucide-react.
Escolhida por ser a stack do Lovable, conforme pedido.

```bash
npm run dev      # http://localhost:8080
npm run build
npm run preview
```

---

## 3. Identidade visual

Extraída do manual da marca que estava na pasta do projeto.

| Token | Valor | Uso |
| --- | --- | --- |
| `brand` | `#E01F26` | cor principal, sobre fundo branco |
| `brand-400` | `#F03B42` | textos e ícones sobre fundo escuro |
| `brand-300` | `#F86D72` | links e hover no escuro |
| `ink` | `#141417` | fundo das seções escuras |
| `ink-700` | `#1E1F23` | cards dentro das seções escuras |

**Por que dois tons de vermelho:** `#E01F26` sobre fundo escuro dá 3,6:1 de
contraste, insuficiente para texto pequeno. As variantes clareadas resolvem
isso. Sobre fundo branco usa-se sempre a cor cheia.

**Tipografia:** Encode Sans Semi Condensed (Google Fonts), substituta livre da
**Metroflex Uni** do manual, que é comercial. A pilha em `tailwind.config.ts`
declara `"Metroflex Uni"` em primeiro lugar — ao licenciar a fonte, basta
adicionar o `@font-face` e ela assume sozinha.

Mapeamento de pesos: Light 300 · Regular 400 · Medium 500 · Bold 700 · Heavy 900.

**Anel de ticks do cronotacógrafo** — assinatura visual da marca, do manual.
Aparece como componente SVG (`RingMark`) e como malha de fundo (`.ring-mesh`).

---

## 4. Estrutura da página

Seções alternando fundo grafite e branco, com **curvatura** nas transições
(só as escuras recebem raio; o branco da página por baixo desenha a curva).

| # | Seção | Fundo | Observação |
| --- | --- | --- | --- |
| 1 | Topo | grafite | 100svh, sem foto de fundo |
| 2 | Por que confiar | branco | 4 pilares numerados + faixa escura de credencial |
| 3 | Serviços | grafite | painel da aferição + lista expansível |
| 4 | A Delservice | branco | foto em faixa + trajetória + diferenciais |
| 5 | Instagram | grafite | simulador de iPhone |
| 6 | Depoimentos | branco | 5 avaliações do Google |
| 7 | Como funciona | grafite | 4 etapas |
| 8 | Atendimento | branco | mapa sob demanda + contatos |
| 9 | CTA final | branco | painel preto |
| 10 | Rodapé | grafite | |

**Seção de Dúvidas removida a pedido.** O arquivo `Faq.tsx` continua no
projeto, sem uso. As seis perguntas respondiam objeções reais (prazo de
parada, periodicidade, atendimento de frota) — vale reaproveitar em algum
lugar menor se as dúvidas voltarem pelo WhatsApp.

---

## 5. Decisões que valem conhecer antes de mexer

### WhatsApp

Todos os 12 pontos de contato passam por `whatsappLink()` em `src/lib/site.ts`.
Cada botão manda um assunto diferente, e a função prefixa **"Olá! Vim pelo
site."** em toda mensagem. Alterar a abertura é mexer em uma linha só.

### Simulador de iPhone

Mostra **capturas reais do perfil**, não uma reconstrução — foi exigência do
cliente. As duas imagens em `public/instagram/` são emendadas: a segunda tem o
topo recortado em 31,8% da largura para não repetir cabeçalho e abas.

Rola sozinha por JavaScript (não por animação CSS), o que permite **rolagem
manual**: passar o cursor pausa e devolve o controle.

### Carrosséis infinitos

Quatro no site: números do topo, pilares (celular), diferenciais (celular) e
depoimentos (celular).

**A regra que faz o laço emendar sem salto:** todo o espaçamento fica no
`padding-left` de cada item — nunca em `gap` nem no fim do grupo. Assim o vão
entre o último item de um grupo e o primeiro do próximo é idêntico ao vão
interno, e o deslocamento de -50% cai no ponto exato. Quebrar isso faz o
carrossel pular a cada volta.

### Mobile

A página nasceu pensada para desktop e foi adaptada seção por seção. Padrão
adotado: **conteúdo centralizado abaixo de 640px, alinhado à esquerda a partir
daí**. Exceção: a linha do tempo, que tem fio vertical na margem esquerda.

Vários textos têm versão curta no celular (`short`) e completa no desktop.

**Armadilha recorrente:** três seções tiveram conteúdo cortado na borda direita
porque colunas de grade têm `min-width: auto` e não encolhem abaixo da largura
mínima do conteúdo. Botões com `whitespace-nowrap` e rótulo longo disparam
isso. A correção é `[&>*]:min-w-0` na grade. Se aparecer de novo, o sintoma é
sempre o mesmo.

### Desempenho

O cliente relatou travamento no celular. As causas eram de **repintura
contínua**, não de tamanho de arquivo:

1. Quatro brilhos com `filter: blur(110-150px)` → trocados por `radial-gradient`
   (classe `.glow`). Era a causa principal.
2. `backdrop-blur` da navbar → só a partir de 640px.
3. Animações decorativas desligadas no celular (bloco `@media (max-width: 639px)`
   no `index.css`).
4. `content-visibility: auto` nas seções.
5. O laço do simulador de iPhone rodava com a seção fora da tela — corrigido
   com IntersectionObserver.

`public/` caiu de 3,1 MB para 585 KB.

**O mapa do Google só carrega ao toque.** O embed traz mais de 1 MB; até o
toque, aparece um bloco leve com o endereço e o botão que abre o app.

---

## 6. Onde editar o quê

| O quê | Arquivo |
| --- | --- |
| Telefone, endereço, horários, cidades | `src/lib/site.ts` |
| Cores da marca | `tailwind.config.ts` |
| Escalas de título, badges, curvas, animações | `src/index.css` |
| Serviços | `src/components/sections/Services.tsx` |
| Depoimentos do Google | `src/components/sections/Testimonials.tsx` |
| Capturas do Instagram | `public/instagram/perfil-1.jpg` e `perfil-2.jpg` |
| Fotos da empresa | `public/fotos/` |

---

## 7. Publicação

- **GitHub:** https://github.com/luredigitalweb-del/delservice
- **Produção:** Vercel, deploy automático a cada push na `main`
- **DNS:** `lp.delservice.com.br` → CNAME para a Vercel, gerenciado no Plesk
- **Analytics:** Google Tag Manager `GTM-PQ4R7VFP`, script no `<head>` e
  noscript no `<body>`

**TTL do DNS:** estava em 86400s (24h) e foi baixado para 300s. O valor alto
fez uma troca de apontamento demorar quase um dia para propagar.

---

## 8. Pendências e pontos de atenção

### Aberto — animações não rodam na máquina de um cliente

Sintoma: elementos aparecem sem animação, no Chrome e no Edge, só naquele
computador. Celulares e outros computadores funcionam.

**Causa provável:** a opção de acessibilidade **"Efeitos de animação"** do
Windows está desligada nessa máquina. O site respeita
`prefers-reduced-motion`, e o `index.css` tem uma regra global que zera
duração de animação e transição quando ela está ativa.

Onde conferir: *Configurações → Acessibilidade → Efeitos visuais → Efeitos de
animação*.

Se confirmado, avaliar suavizar a regra: hoje ela desliga **tudo**, inclusive
os carrosséis, que ficam estáticos e podem parecer quebrados. Uma alternativa
é manter as entradas instantâneas mas deixar as faixas com rolagem horizontal
manual.

### Token do GitHub exposto

Um Personal Access Token foi compartilhado em texto puro durante a sessão e
**ainda estava ativo**. Deve ser revogado em github.com/settings/tokens.

Solução definitiva: adicionar a conta `luizgabb` como colaboradora do
repositório com permissão de escrita — aí o push usa a credencial já salva no
Windows, sem token.

### Arquivos sem uso

`Faq.tsx`, `PostArt.tsx` e `ProfileGrid.tsx` não são importados por ninguém e
não entram no bundle. Ficaram no projeto porque a exclusão seria definitiva.

### Vídeo em public/

Foi mencionado um vídeo adicionado à pasta `public/`. **Tudo que está lá vai
para produção.** Se for material de apoio, mover para fora do `public/`.

---

## 9. Objetivos do cliente para os primeiros meses

- **30 dias:** organizar a comunicação, padronizar campanhas, gerar leads
  qualificados
- **60 dias:** aumentar solicitações de orçamento e o fluxo no WhatsApp
- **90 dias:** aumentar o número de verificações e consolidar a marca como
  referência regional

**O que deixaria o cliente insatisfeito:** criativos genéricos, promessas
exageradas, pouco conhecimento do segmento, foco em curtidas em vez de
clientes reais.
