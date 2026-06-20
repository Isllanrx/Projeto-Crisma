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

| O que precisar            | Onde procurar                         |
| ------------------------- | ------------------------------------- |
| Cores e tokens            | `src/app/globals.css`                 |
| Metadados dos Encontros   | `src/data/encontros.ts`               |
| Conteúdo de cada encontro | `src/content/encontro-NN.tsx`         |
| Componentes de UI         | `src/components/`                     |
| Imagens extraídas         | `public/imagens/encontroN/imageN.png` |
| Arquitetura detalhada     | `.claude/context/architecture.md`     |
| Padrões de código         | `.claude/context/coding-standards.md` |

## Ao adicionar conteúdo

1. Criar `src/content/encontro-NN.tsx` exportando um default component sem props
2. Todos os Encontros já têm entrada em `src/data/encontros.ts`
3. Verificar imagens em `public/imagens/encontroN/` (rodar `python conversor/extract_images.py` se vazio)

---

# Regras Padrão 2026 — Global

## Estilo de Resposta

- Direto e técnico — sem introduções, sem sumários no final ("fiz X, Y, Z")
- Uma frase de atualização por etapa relevante; silêncio não é uma opção
- Nunca usar emojis a menos que explicitamente pedido
- Soluções production-ready, não PoC
- Em dúvida sobre abordagem: dar recomendação + principal tradeoff em 2–3 frases, não listar opções

## Economia de Tokens — Regras Sempre Aplicadas

- **Nunca ler arquivos sem necessidade** — usar Glob/Grep para localizar antes de Read
- **Leituras parciais** — usar `offset` + `limit` no Read quando o arquivo for grande e só parte for necessária
- **Não reler** arquivos recém-editados para verificar — Edit/Write avisam se falharam
- **Não repetir** conteúdo do diff/arquivo no texto de resposta — o usuário pode ler o diff
- **Ferramentas paralelas** — sempre disparar chamadas independentes na mesma mensagem
- **Não comentar código** salvo quando o "porquê" não é óbvio (constraint oculta, workaround específico)
- **Sem dead code** — não deixar imports, estados ou handlers que não são mais usados

## Padrão de Projeto — Estrutura `.claude/` (Padrão 2026)

Todo projeto deve ter essa estrutura. Criar automaticamente ao iniciar um projeto novo ou ao detectar ausência:

```
.claude/
├── context/
│   ├── architecture.md      # stack, camadas, padrões arquiteturais
│   ├── business-rules.md    # regras de domínio e invariantes de negócio
│   ├── coding-standards.md  # armadilhas conhecidas, padrões locais
│   ├── security.md          # invariantes de segurança, histórico de CVEs
│   └── glossary.md          # termos técnicos e de negócio
├── plans/
│   ├── roadmap.md           # visão de longo prazo
│   ├── backlog.md           # tarefas pendentes priorizadas
│   └── current-sprint.md    # sprint ativa com status
├── decisions/
│   └── adr-NNN-titulo.md    # Architecture Decision Records
├── reviews/
│   └── architecture-review.md
├── prompts/
│   ├── feature.md           # template para novas features
│   ├── bugfix.md            # checklist de debug
│   └── migration.md         # checklist de migration de banco
└── tasks/
    ├── active/
    └── completed/
```

**Regras dos arquivos de contexto:**

- `context/*.md` — fatos permanentes, não estado temporário
- `plans/current-sprint.md` — sempre com data `updated:` no frontmatter
- `decisions/adr-NNN.md` — registrar toda decisão arquitetural relevante com contexto + alternativas consideradas
- Nunca duplicar o que o código já expressa — documentar apenas o "porquê"

## `.claudeignore` — Criar Sempre

Todo projeto deve ter `.claudeignore` na raiz para evitar leitura de arquivos irrelevantes.

## Padrões de Código — Cross-Project

**Segurança:**

- SQL sempre parametrizado — zero concatenação/f-string em queries
- Secrets nunca em variáveis públicas (ex: `NEXT_PUBLIC_*`, `os.environ` logado)
- MIME type de uploads validado com whitelist estática
- Rate limiting em endpoints de autenticação

**Qualidade:**

- Sem `console.log` / `print()` em produção — usar logger estruturado
- Sem `any` implícito em TypeScript — modo `strict: true`
- Erros: capturar com contexto suficiente para diagnóstico, não suprimir silenciosamente
- Testes: não mockar o banco quando o teste valida comportamento de persistência

**Git:**

- Commits apenas quando explicitamente pedido
- Nunca `--no-verify`, nunca `--force` em main/master sem confirmação explícita
- Mensagens de commit: foco no "porquê", não no "o quê"

## CI/CD — Padrão 2026

- GitHub Actions: usar `FORCE_JAVASCRIPT_ACTIONS_TO_NODE24: true` globalmente
- Node.js runtime mínimo: **24** nos runners
- Husky em CI: gating condicional (`NODE_ENV !== 'production' && CI !== 'true'`)
- Nenhum secret em variáveis de ambiente com prefixo público

## Memória — Gestão

- Salvar memória quando aprender preferência, correção de abordagem ou contexto de projeto não óbvio
- Não salvar: estrutura de código (leia o projeto), histórico de git (use `git log`), estado temporário de sessão
- Antes de usar memória como fato: verificar se o arquivo/função ainda existe no código atual
- Atualizar memória desatualizada em vez de criar duplicata

_Padrão: Global CLAUDE.md 2026 · Isllan Toso · Atualizado: 2026-06-20_

---

## Memória Automática de Estado

- As rotas, tema dinâmico, justificação de textos e o quiz de gamificação foram 100% implementados e estabilizados sob as regras do Padrão 2026.
- **EnhancedImage**: Todas as imagens agora usam o wrapper `<EnhancedImage>` que fornece proporção 16:9 padronizada, fundo estendido borrado e proteção contra distorções via `object-fit: contain`. Next.js hydration warnings de aspect-ratio foram contornados com `style={{ width: "auto", height: "auto" }}` na imagem interna.
- **Navegação Restritiva (Gamificação)**: O fluxo de navegação entre módulos força o usuário a ler o texto através do `PagedContent` e concluir o `Quiz` obrigatoriamente para desbloquear o link para o "Próximo Encontro".
- **Footers e Datas**: O footer é global (componente `<Footer />`) com ano dinâmico usando Node/React APIs.
- O projeto está 100% livre de erros no `npm run build` (Turbopack SSG), com imagens otimizadas e paths linux-case-sensitive corrigidos (preparado para Vercel).
