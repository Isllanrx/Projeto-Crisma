# Formação para a Crisma

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](https://github.com/the-shop/mitnc/blob/main/LICENSE)

Material de estudo para o Sacramento da Confirmação, desenvolvido como plataforma web interativa para catequizandos.

## Visão Geral

Aplicação Next.js com 22 encontros de formação organizados em sete módulos temáticos. Cada encontro é composto por conteúdo paginado e encerrado com um questionário de revisão.

**Ministrado por:** Andressa Regattieri

## Módulos

| Módulo | Encontros |
|--------|-----------|
| Iniciação Cristã | E1 — E3 |
| Liturgia e Fé | E4 — E6 |
| Sacramentos | E7 — E9 |
| Sagrada Escritura | E10 — E12 |
| Vida Cristã | E13 — E15 |
| História e Teologia | E16 — E20 |
| Escatologia e Missão | E21 — E22 |

## Stack

- **Framework:** Next.js 16 (App Router, geração estática)
- **UI:** React 19 + TypeScript strict + Tailwind CSS 4
- **Ícones:** Lucide React
- **Fontes:** Cinzel, Lora, Inter via `next/font`
- **Deploy:** Vercel

## Estrutura

```
src/
  app/
    page.tsx                     # Página inicial com grade de encontros
    oracoes/page.tsx             # Página de orações
    encontro/[id]/page.tsx       # Rota dinâmica de cada encontro
  components/
    ContentBlock.tsx             # Blocos tipados (definição, versículo, aviso, etc.)
    EnhancedImage.tsx            # Imagem com fundo desfocado
    PagedContent.tsx             # Paginação por seção H2 com transição para quiz
    Quiz.tsx                     # Questionário de revisão por encontro
    Sidebar.tsx / MobileBar.tsx  # Navegação lateral e barra mobile
    ThemeToggle.tsx              # Alternância de tema claro/escuro
    Footer.tsx
  content/
    encontro-01.tsx              # Conteúdo estático de cada encontro
    ...
    encontro-22.tsx
  data/
    encontros.ts                 # Metadados e mapeamento de cores
    perguntas.ts                 # Banco de questões por encontro
conversor/
  convert_docs.py                # Conversão local de .docx para .md (uso interno)
```

## Desenvolvimento

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

## Licença

Conteúdo catequético de uso interno paroquial.
