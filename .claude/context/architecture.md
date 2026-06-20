---
updated: 2026-06-20
---

# Arquitetura

## Stack
- Next.js 16 + App Router (React 19)
- Tailwind CSS + CSS custom properties (tema litúrgico em `globals.css`)
- TypeScript strict
- **lucide-react** — ícones em todos os componentes de UI (nunca emoji)
- Fontes Google: Cinzel (marca/hero), Lora (conteúdo), Inter (UI)
- Vercel (deploy estático SSG, zero config)

## Camadas

```
documentos_crisma/   ← fonte da verdade (nunca editar)
       ↓ Docling (Python)
src/content/*.tsx    ← conteúdo convertido para JSX
       ↓
src/app/encontro/[id]/page.tsx  ← rota dinâmica
src/components/      ← UI reutilizável
src/data/encontros.ts  ← metadados dos 21 encontros
```

## Roteamento
- `/` → Home (`src/app/page.tsx`) — grade de 21 LessonCards agrupada por seção
- `/encontro/[id]` → página do encontro; `generateStaticParams` pré-gera as 21 rotas
- Conteúdo carregado via dynamic import de `src/content/encontro-NN.tsx`; se não existir, exibe placeholder

## Responsividade
- Desktop ≥768px: `<Sidebar>` fixa à esquerda (`var(--sidebar-w)` = 272px) + conteúdo scrollável
- Mobile <768px: Sidebar oculta (`hidden md:block`) + `<MobileBar>` sticky no topo (`block md:hidden`)

## Design System

Variáveis CSS em `globals.css` — hierarquia completa de contraste WCAG AA:

| Token | Valor | Uso |
|-------|-------|-----|
| `--primary` | #5B21B6 | Roxo litúrgico principal |
| `--primary-dim` | #4C1D95 | Texto em roxo (h1, h2) |
| `--primary-deep` | #2E1065 | Backgrounds escuros (hero, sidebar) |
| `--primary-bg` | #EDE9FE | Background claro roxo |
| `--gold` | #B45309 | Âmbar escuro — text legível em bg claro |
| `--gold-bright` | #D97706 | Âmbar decorativo (border h2, cruz) |
| `--text` | #111827 | Contraste ~18:1 em branco |
| `--text2` | #374151 | Contraste ~9.7:1 |
| `--text3` | #6B7280 | Contraste ~4.6:1 (passa WCAG AA) |

Mapeamento de cores por seção: `src/data/encontros.ts → corMap`.

## Componentes principais

| Componente | Props | Nota |
|-----------|-------|------|
| `ContentBlock` | `type, label?, children` | type: `definition\|tip\|warn\|verse\|info` |
| `Steps` | `children` | cada filho = um item numerado |
| `TwoCol` | `children` | grid auto-fill 260px |
| `LessonCard` | `Encontro` | card com barra colorida topo |
| `Sidebar` | — | client component; usa `usePathname` |
| `MobileBar` | — | client component; usa `useRouter` |
