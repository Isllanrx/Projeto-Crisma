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

## Gamificação e Progresso
- **Navegação Condicional:** O avanço entre módulos não é livre. O usuário é forçado a interagir com o conteúdo via `PagedContent` (paginação simulada no cliente) e deve obrigatoriamente responder e visualizar o resultado do `<Quiz />` para desbloquear a navegação ao próximo encontro.
- O Quiz e a Paginação compartilham responsabilidades de exibição condicionada, integrando leitura e avaliação no mesmo fluxo.

## Media & Imagens
- **Padronização Cinematográfica (`EnhancedImage`):** Para manter coesão visual em fotos de múltiplos tamanhos/aspectos, usa-se o wrapper dinâmico `EnhancedImage` que aplica desfoque (`blur`) do próprio conteúdo da imagem nas bordas vazias (efeito background estendido), operando estritamente com `aspect-ratio: 16/9` e `object-fit: contain` sob `max-width: 560px`.
- LCP images devem utilizar a tag estrita `priority={true}` do `next/image` e contornar avisos de distorção no DevTools adicionando inline `style={{width:"auto", height:"auto"}}` quando encapsuladas.
