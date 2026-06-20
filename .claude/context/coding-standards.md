# Padrões de Código (Padrão 2026)

## Regras de Ouro
1. **Nunca usar emojis em produção:** Utilizar `lucide-react` ou caracteres tipográficos Unicode (ex: `†`).
2. **Nunca usar hex fixo no JSX/CSS:** Utilizar sempre `var(--token-name)` de `globals.css`.
3. **Contraste WCAG AA obrigatório:** `var(--text3)` (#6B7280) é o nível mais claro permitido em body text.
4. **Imagens Otimizadas:** Uso de `next/image` é obrigatório. Nunca utilizar `<img>` direto. Para compatibilidade com a Vercel, atentar ao case-sensitive de caminhos e usar redimensionamento adequado.
5. **Semântica HTML no `Steps`:** O componente de passos utiliza `<div>`, nunca `<ol><li>`, para evitar erros de hidratação (hydration errors).
6. **Responsividade Universal:** As interfaces devem funcionar perfeitamente em mobile (ex: `overflow-x-auto` para tabelas) e textos devem possuir alinhamento justificado (`text-align: justify`).

## Qualidade e TypeScript
- Modo `strict: true` ativado. Sem implícito `any`.
- Remoção completa de `console.log` ou `print()` em produção; uso obrigatório de logger estruturado.
- Otimização de importações para remover *dead code* e handlers não utilizados.
- Respostas diretas e técnicas nos PRs e commits. Foco no "porquê", não no "o quê".
