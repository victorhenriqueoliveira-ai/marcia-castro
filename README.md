# Márcia Castro Imóveis — Next.js

Site institucional da imobiliária Márcia Castro, desenvolvido com Next.js 14, TypeScript e Tailwind CSS.

## Tecnologias

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **next/font** — Cormorant Garamond + Jost (Google Fonts)
- **next/image** — otimização automática de imagens

## Estrutura

```
src/
├── app/
│   ├── layout.tsx        # Root layout (fontes + metadados)
│   ├── page.tsx          # Página principal
│   └── globals.css       # Estilos globais + Tailwind
└── components/
    ├── Navbar.tsx
    ├── Hero.tsx
    ├── SearchBar.tsx
    ├── FeaturedProperties.tsx
    ├── Services.tsx
    ├── About.tsx
    ├── Testimonials.tsx
    ├── CTA.tsx
    ├── Footer.tsx
    └── WhatsAppFloat.tsx
```

## Como rodar

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Acessar em
http://localhost:3000
```

## Personalização

Antes de ir ao ar, atualize:

- **Telefone WhatsApp** — busque por `5511999999999` e substitua pelo número real
- **E-mail** — `contato@marciacastroimoveis.com.br`
- **Endereço** — `Av. Paulista, 1000 · São Paulo, SP`
- **CRECI** — `12345-F`
- **Imóveis** — substitua os dados fictícios em `FeaturedProperties.tsx`

## Deploy

O projeto está pronto para deploy na [Vercel](https://vercel.com):

```bash
npm install -g vercel
vercel
```
