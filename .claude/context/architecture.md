# Architecture (Padrão 2026)

## Stack Tecnológica
- **Framework:** Next.js 16.2.9
- **Biblioteca UI:** React 19
- **Bundler:** Turbopack (default)
- **Estilização:** Vanilla CSS (variáveis CSS globais no `globals.css`)
- **Hospedagem:** Vercel

## Camadas e Padrões (Feature-Sliced Design - FSD)
Em 2026, a arquitetura abandona a estrutura técnica (pastas `components`, `hooks`) em favor do **Feature-Sliced Design (FSD)**:
- `app/`: Configurações globais, providers e rotas principais.
- `widgets/`: Blocos de UI compostos e independentes.
- `features/`: Fluxos de negócios e ações de usuário (ex: Gamificação, Quiz).
- `entities/`: Modelos de negócio centrais e estado do servidor (ex: Metadados dos Encontros).
- `shared/`: Primitivas de UI e utilitários fundamentais (ex: Botões, Tipografia).

## React Server Components (RSC)
- Componentes são **Server Components** por padrão.
- `"use client"` é utilizado estritamente nas "folhas" da árvore de renderização para interatividade (eventos de navegador, formulários, animações pesadas).
- `params` e `searchParams` em Server Components são `Promise<...>` e devem sempre usar `await`.

## Data Fetching e Cache
- Eliminar cachoeiras de requisições (waterfalls).
- Utilizar os novos padrões de Cache Components (`use cache`).
- Usar `revalidateTag` e `updateTag` para invalidação granular.
