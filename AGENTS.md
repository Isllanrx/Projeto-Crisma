<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

---

# Crisma Site — Regras para Agentes

## Framework: Next.js 16.2.9 + React 19

- `params` e `searchParams` em Server Components são `Promise<...>` — sempre `await params`
- Componentes sem hooks de cliente são Server Components por padrão — não adicionar `"use client"` desnecessariamente
- Dynamic imports de módulos `.tsx` funcionam em Server Components

## Regras de ouro

1. **Nunca emoji em produção** — usar `lucide-react` ou caracteres tipográficos Unicode (`†`)
2. **Nunca hex fixo no JSX/CSS** — sempre `var(--token-name)` de `globals.css`
3. **Contraste WCAG AA obrigatório** — `var(--text3)` (#6B7280) é o nível mais claro em body text
4. **`next/image` obrigatório** — nunca `<img>` direto
5. **`Steps` usa `<div>` — não `<ol><li>`** — evita hydration error de `<li>` aninhado

## Onde cada coisa fica

| O que precisar | Onde procurar |
|---------------|---------------|
| Cores e tokens | `src/app/globals.css` |
| Metadados dos 21 encontros | `src/data/encontros.ts` |
| Conteúdo de cada encontro | `src/content/encontro-NN.tsx` |
| Componentes de UI | `src/components/` |
| Imagens extraídas | `public/imagens/encontroN/imageN.png` |
| Arquitetura detalhada | `.claude/context/architecture.md` |
| Padrões de código | `.claude/context/coding-standards.md` |

## Ao adicionar conteúdo

1. Criar `src/content/encontro-NN.tsx` exportando um default component sem props
2. Todos os 21 encontros já têm entrada em `src/data/encontros.ts`
3. Verificar imagens em `public/imagens/encontroN/` (rodar `python conversor/extract_images.py` se vazio)
