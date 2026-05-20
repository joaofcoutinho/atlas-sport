# Atlas Sports

Site institucional e catálogo da **Atlas Sports** — loja de camisas esportivas
premium (futebol e basquete). Construído com **Next.js 14 (App Router)**,
**TypeScript** e **Tailwind CSS**.

## Stack

- Next.js 14 · App Router
- TypeScript estrito
- Tailwind CSS
- `next/font` — Bebas Neue + Sora
- ESLint + Prettier

## Rodando localmente

```bash
npm install
npm run dev      # http://localhost:3000
```

Outros comandos:

```bash
npm run build    # build de produção
npm run lint     # ESLint
npm run format   # Prettier
```

## Variáveis de ambiente (`.env.local`)

| Variável                  | Descrição                            |
| ------------------------- | ------------------------------------ |
| `NEXT_PUBLIC_WA_ARTHUR`   | Telefone WhatsApp do vendedor Arthur |
| `NEXT_PUBLIC_WA_ABNER`    | Telefone WhatsApp do vendedor Abner  |
| `NEXT_PUBLIC_YT_VIDEO_ID` | ID do vídeo institucional do YouTube |

O ID do YouTube também pode ser trocado direto na constante
`YOUTUBE_VIDEO_ID` em `components/sections/VideoSection.tsx`.

## Estrutura

```
app/          layout, página única, estilos globais
components/   layout · sections · ui · icons
data/         teams (234 times) · pricing · featured
hooks/        useModal (contexto) · useSearch
lib/          gerador de URL do WhatsApp
types/        tipagens compartilhadas
```

## Funcionalidades

- **OrderModal** — bottom sheet no mobile / modal no desktop, com seleção de
  time, modelo, tamanho e checkout via WhatsApp (Arthur ou Abner).
- **Catálogo** — 234 times em 11 categorias, busca global e catálogos extras.
- **Guia de medidas** — tabelas Fã, Player, Feminino, Infantil e NBA.
- Imagens dos escudos servidas pelo CDN `atlas-sports.netlify.app`.
