---
name: code_review
description: Executa um Code Review sistêmico focado no Padrão 2026, Next.js 16+, Turbopack e consistência de interface.
---

# Diretrizes de Code Review (Padrão 2026)

Esta skill deve ser acionada sempre que um agente precisar validar a estabilidade e a qualidade do código da base. O Code Review deve ser sistêmico e implacável.

## 1. Regras de Compilação e Build
- **Sempre** rode `npm run build` após mudanças arquiteturais para garantir que o Turbopack e o compilador de Server Components (RSC) não acusem erro.
- O build não pode ter falhas de Type Checking (TypeScript) nem avisos severos de lint.
- Se o Turbopack relatar 'panic' em `npm run dev`, elimine qualquer coerção de tipo dinâmica em Server Components (ex: `(Component as any)()`) e prefira resolução estática ou parsing via DOM no lado do cliente.

## 2. Server Components vs Client Components
- Componentes em `src/app` devem ser Server Components por padrão. Não adicione `"use client"` a menos que haja uso de Hooks (`useState`, `useEffect`) ou manipuladores de eventos (`onClick`).
- Não passe funções ou React Nodes opacos complexos como propriedades diretamente para Client Components, a menos que serializáveis.

## 3. Segurança e Hidratação
- Para manipulações no DOM injetadas antes do React (como temas `data-theme` em `layout.tsx`), utilize `suppressHydrationWarning` na tag raiz para evitar *Hydration Mismatch*.
- Não renderize HTML aninhado inválido (ex: `<div>` dentro de `<p>`, ou aninhamentos profundos errados de `<ol>` e `<li>` em Client Components de iteração livre).

## 4. UI e UX
- Verifique se os componentes UI utilizam o design system (ex: `var(--primary)`, `var(--text)`). Nenhuma cor hex `#` hardcoded é permitida.
- Assegure a responsividade de tabelas (`overflow-x: auto`) e imagens (`object-fit: cover` com `width/height` elásticos).

## Passo a Passo da Execução:
Ao ser instruído para fazer um "code review":
1. Rode `npm run lint`.
2. Rode `npm run build`.
3. Valide as pendências na saída.
4. Notifique o usuário sobre a solidez da base e o status real da aplicação.
