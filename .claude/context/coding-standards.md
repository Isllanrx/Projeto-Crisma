---
updated: 2026-06-20
---

# Padrões de Código

## Estilo visual
- **Cores**: sempre via CSS custom properties (`var(--primary)`) — nunca hex fixo no JSX/CSS
- **Ícones**: sempre `lucide-react` — nunca emoji em código de produção
- **Fontes**: `var(--font-cinzel)` para marca/hero; `var(--font-lora)` para conteúdo/headings; `system-ui, sans-serif` para UI chrome
- **Estilos**: inline `style={{}}` para tokens dinâmicos; Tailwind para layout responsivo (`hidden md:block`, `hover:shadow-md`, etc.)

## Contraste mínimo
Todos os textos devem passar WCAG AA (4.5:1 corpo, 3:1 grande):
- `var(--text3)` (#6B7280) é o nível MAIS CLARO permitido em backgrounds brancos
- Nunca usar `var(--text3)` em textos menores que 14px em backgrounds coloridos
- `var(--gold)` (#B45309) e `var(--primary)` (#5B21B6) passam em backgrounds claros

## Componentes

`ContentBlock` — `type: "definition" | "tip" | "warn" | "verse" | "info"`
```tsx
<ContentBlock type="verse" label="João 3,16">
  "Porque Deus amou o mundo..."
</ContentBlock>
```

`Steps` — cada filho direto = um step numerado (não usar `<li>` aqui — wrapper usa `<div>`)
```tsx
<Steps>
  <div>Primeiro passo</div>
  <li>Também funciona com li</li>  {/* OK — Steps usa div, não ol */}
</Steps>
```

`TwoCol` — para comparações lado a lado (ex: AT vs NT)

## Conteúdo (`src/content/`)
- Arquivos exportam um default component React sem props
- Imagens: `<Image src="/imagens/encontroN/imageN.png" alt="..." width={280} height={200} />`
- Usar sempre `next/image` — nunca `<img>` direto
- Não usar `"use client"` nos arquivos de conteúdo (são Server Components por padrão)

## TypeScript
- `strict: true` — sem `any` implícito
- Props tipadas com interface explícita
- `Cor` e `Encontro` importados de `@/data/encontros`
- Ícones Lucide: tipagem `React.ComponentType<{ size?: number; strokeWidth?: number; color?: string }>`

## Armadilhas conhecidas
- `params` em App Router Next.js 16 é `Promise<{id: string}>` — sempre `await params`
- Dynamic import de content pode falhar silenciosamente se arquivo não existir — envolver em try/catch
- `Steps` usa `<div>` como wrapper (não `<ol><li>`) — para evitar aninhamento inválido de `<li>` dentro de `<li>`
- `LessonCard` e componentes que não usam hooks não precisam de `"use client"` — mantê-los como Server Components para performance
