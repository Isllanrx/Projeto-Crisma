---
name: crisma_helper
description: Assists with updating and improving the Crisma website, following styling rules, liturgical theme, Next.js 16.2.9, React 19 standards, Padrão 2026 architecture, and implementing gamification/responsive fixes.
---

# Crisma Helper Skill (Padrão 2026)

This skill guides modifications to the Crisma website according to the specific styling rules, project standards, and the 2026 Architectural Pattern.

## Project Rules to Follow (Padrão 2026)
- **Direct & Technical**: No intros or sum-ups.
- **No Emojis**: Never use emojis in production code or content files. Use `lucide-react` icons or typographic characters (e.g., `†`).
- **No Hardcoded Hex Colors**: Use CSS variables (`var(--token-name)`) defined in `globals.css`.
- **WCAG AA Contrast**: Ensure all text has sufficient contrast. The lightest allowed text color on white is `var(--text3)` (#6B7280).
- **Next.js Image**: Always use `next/image` (`<Image />`), never standard `<img>` tags.
- **HTML Semantics for Steps**: The `Steps` component uses `<div>` as its wrapper, not `<ol>` or `<li>`, to prevent hydration/nesting issues.
- **App Router Promises**: `params` and `searchParams` in server components are Promises. Always `await` them.
- **Security**: Parameterized SQL, no secrets in public variables, rate limiting on auth endpoints.
- **Quality**: No `console.log` in prod, `strict: true` TypeScript, detailed error capturing.

## Gamification Guidelines
- Implement 15 questions per module at the end of each lesson:
  - 5 Easy, 5 Medium, 5 Hard.
  - Catholic Church themed.
- Keep track of hits (acertos) and misses (erros).
- Show progress.

## Styling and Layout
- All texts should be justified (`text-justify` or `text-align: justify`).
- Handle responsiveness for tables and layout issues (`overflow-x-auto`).
- Simplify mobile topbar to include: Home button, Theme switcher, and Module title.
- Paginate module content to avoid single long vertical scrolls.
- Ensure proper Light/Dark mode support.
- Increase image sizes and guarantee Vercel deployment compatibility.

## Padrão de Projeto `.claude/`
Always refer to `.claude/context` and `.claude/decisions` for business rules and architectural details. Never repeat the code in the markdown. Focus on the "why".
