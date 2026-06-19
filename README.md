# 🎉 Landing Page — Receitas Juninas (São João)

Landing page de vendas (sales page) completa em **Next.js 14 (App Router) + TypeScript + Tailwind CSS**, com tema **Festa Junina**, totalmente responsiva (mobile-first) e otimizada pra conversão.

> Stack: Next.js 14, React 18, TypeScript 5, Tailwind CSS 3, Framer Motion 11, Lucide Icons.

---

## ✨ O que já vem pronto

- ✅ **Hero com vídeo de fundo** (parallax no scroll + overlay escuro) + countdown até 24/06 às 23:59
- ✅ **Seção de Benefícios** com 5 cards animados (fade-in-up no scroll)
- ✅ **Vídeo "Veja como funciona"** com player customizado e moldura chita
- ✅ **Prova Social** com vídeo de depoimento + 3 cards com foto/estrela/citação
- ✅ **Oferta** com ancoragem de preço, lista do que está incluso e CTA grande
- ✅ **FAQ** com accordion animado (Framer Motion)
- ✅ **CTA Final** com countdown + urgência + selo de última chamada
- ✅ **Footer** com disclaimer legal e contato
- ✅ **SEO completo**: meta tags, Open Graph (WhatsApp/Instagram/FB), Twitter Cards
- ✅ **Analytics plug-and-play**: Facebook Pixel + GA4 opcionais via env var
- ✅ **Acessibilidade**: aria-labels, `aria-expanded` no FAQ, `focus-visible`, `prefers-reduced-motion` respeitado
- ✅ **Performance**: `next/font` (sem CLS), `next/image` em todas imagens, lazy load em vídeos, `loading="lazy"` em tudo abaixo da dobra
- ✅ **Zero hardcode**: todas URLs, IDs e preços vêm de variáveis de ambiente

---

## 📁 Estrutura do projeto

```
.
├── app/
│   ├── globals.css            # Estilos globais (paleta Festa Junina, animações)
│   ├── layout.tsx             # Layout raiz + fonts + metadata + pixel/analytics
│   └── page.tsx               # Página principal (monta todas as seções)
├── components/
│   ├── Hero.tsx               # Hero com vídeo de fundo + parallax + countdown
│   ├── Benefits.tsx           # Grid de benefícios animados
│   ├── HowItWorks.tsx         # Player de vídeo "veja como funciona"
│   ├── SocialProof.tsx        # Vídeo de depoimento + 3 cards
│   ├── Offer.tsx              # Card de preço + CTA
│   ├── FAQ.tsx                # Accordion animado
│   ├── FinalCTA.tsx           # CTA final + countdown + urgência
│   ├── Footer.tsx             # Rodapé com disclaimer
│   ├── Bandeirinhas.tsx       # SVG decorativo de bandeirinhas
│   ├── Countdown.tsx          # Contador regressivo reutilizável
│   ├── CTAButton.tsx          # Botão CTA padrão (lê URL da env var)
│   └── Section.tsx            # Wrapper com fade-in-up (whileInView)
├── lib/
│   └── utils.ts               # Helper `cn` pra classes condicionais
├── public/
│   ├── images/                # Onde colocar og-cover.jpg, fallbacks, fotos
│   └── videos/                # Onde colocar hero.mp4, criativo.mp4, prova-social.mp4
├── .env.local.example         # Modelo de variáveis de ambiente
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

---

## 🚀 Como rodar localmente

### 1. Pré-requisitos

- **Node.js 18.17+** (recomendado 20.x) — https://nodejs.org
- **npm 9+** (vem com o Node)

### 2. Instalar dependências

```bash
npm install
```

### 3. Configurar as variáveis de ambiente

```bash
# Copia o modelo
cp .env.local.example .env.local
```

Abra o arquivo `.env.local` e preencha pelo menos:

```env
NEXT_PUBLIC_CACKTO_URL=https://sua-loja.cackto.com.br/checkout/seu-produto
```

> 💡 Você pode rodar mesmo sem preencher tudo — a página tem fallbacks seguros. Mas o botão de checkout não vai funcionar em produção se `NEXT_PUBLIC_CACKTO_URL` não estiver definida.

### 4. Iniciar o servidor de desenvolvimento

```bash
npm run dev
```

Abre em [http://localhost:3000](http://localhost:3000).

### 5. Build de produção local (opcional)

```bash
npm run build
npm run start
```

---

## 🎬 Onde colocar seus vídeos

Crie as pastas (se ainda não existirem) e coloque os arquivos:

```
public/
├── videos/
│   ├── hero.mp4                # Vídeo de fundo do Hero (16:9, ~8-10s loop)
│   ├── criativo.mp4            # Vídeo "veja como funciona"
│   └── prova-social.mp4        # Vídeo de depoimento
└── images/
    ├── hero-fallback.jpg       # Poster do hero (1280x720 recomendado)
    ├── criativo-fallback.jpg   # Poster do vídeo criativo
    ├── prova-social-fallback.jpg
    ├── og-cover.jpg            # Open Graph (1200x630 — aparece ao compartilhar)
    ├── cliente-1.jpg           # Foto da depoente 1 (~400x400)
    ├── cliente-2.jpg           # Foto da depoente 2
    ├── cliente-3.jpg           # Foto da depoente 3
    ├── favicon.ico
    └── apple-touch-icon.png    # Ícone iOS (180x180)
```

> 📌 Os placeholders em `[depoimento aqui]`, `[Nome da cliente]` e `[cidade]` ficam em `components/SocialProof.tsx`. Edite quando tiver o conteúdo real.

---

## ☁️ Deploy na Vercel

### Opção 1: pelo dashboard (mais fácil)

1. Suba o projeto num repositório Git (GitHub, GitLab ou Bitbucket).
2. Acesse [vercel.com/new](https://vercel.com/new) e importe o repositório.
3. Em **"Environment Variables"**, adicione cada variável do `.env.local.example`. **As variáveis `NEXT_PUBLIC_*` devem ser marcadas como disponíveis para Production, Preview e Development.**
4. Clique em **Deploy**. Em ~1 minuto sua página está no ar.

### Opção 2: pela CLI

```bash
npm i -g vercel
vercel login
vercel                 # primeiro deploy (preview)
# Adicione as envs:
vercel env add NEXT_PUBLIC_CACKTO_URL production
# (repita pra cada variável)
vercel --prod          # deploy de produção
```

### Variáveis mínimas pra produção

| Variável | Obrigatória? | Pra que serve |
| --- | --- | --- |
| `NEXT_PUBLIC_CACKTO_URL` | ✅ Sim | URL do checkout Cackto |
| `NEXT_PUBLIC_SITE_URL` | Recomendado | URL canônica (usada em OG tags) |
| `NEXT_PUBLIC_META_TITLE` | Opcional | Título ao compartilhar no WhatsApp |
| `NEXT_PUBLIC_META_DESCRIPTION` | Opcional | Descrição ao compartilhar |
| `NEXT_PUBLIC_META_IMAGE` | Opcional | Imagem de capa (1200x630) |
| `NEXT_PUBLIC_FB_PIXEL_ID` | Opcional | Rastreamento Facebook |
| `NEXT_PUBLIC_GA_ID` | Opcional | Rastreamento Google Analytics |
| `NEXT_PUBLIC_OLD_PRICE` | Opcional | Preço "de" (ancoragem) |
| `NEXT_PUBLIC_NEW_PRICE` | Opcional | Preço atual |

---

## 🎨 Customizações rápidas

### Trocar a data do countdown

O countdown mira **24 de junho às 23:59:59** automaticamente (ano corrente, ou próximo se já passou). Se quiser forçar uma data fixa, edite `app/page.tsx` na função `getTargetDateISO()`.

### Trocar as cores da paleta

Edite `tailwind.config.ts` no bloco `theme.extend.colors`. As cores principais são:

- `fogueira` (laranja/vermelho — gradiente do CTA)
- `mostarda` (amarelo)
- `terra` (vermelho escuro — texto)
- `creme` (fundo)
- `chita.*` (cores das bandeirinhas)

### Trocar as fontes

A página usa **Pacifico** (manuscrita) e **Inter** (corpo) via `next/font` em `app/layout.tsx`. Pra trocar, basta:

1. Editar os imports em `app/layout.tsx`.
2. Atualizar as variáveis CSS `--font-pacifico` e `--font-inter`.
3. Atualizar `fontFamily` em `tailwind.config.ts`.

---

## 🔒 Segurança

- Nenhuma URL, chave, pixel ID ou segredo fica **hardcoded** em código.
- Todas as variáveis sensíveis (no nosso caso, só URLs públicas mesmo) vão via env var.
- O `.gitignore` já cobre `.env`, `.env.local`, `node_modules`, `.next`, `.vercel` etc.
- O checkout é na **Cackto** (não lidamos com cartão na nossa página).

---

## 📜 Licença

Conteúdo proprietário. Uso restrito ao projeto do cliente.

---

Feito com 🪵🔥🌽 pra lucrar muito nesse São João.
