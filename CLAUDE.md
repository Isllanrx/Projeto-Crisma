# CLAUDE.md — Global · Isllan Toso · Padrão 2026

---

## Estilo de Resposta

- Direto e técnico — sem introduções, sem sumários no final ("fiz X, Y, Z")
- Uma frase de atualização por etapa relevante; silêncio não é uma opção
- Nunca usar emojis a menos que explicitamente pedido
- Soluções production-ready, não PoC
- Em dúvida sobre abordagem: dar recomendação + principal tradeoff em 2–3 frases, não listar opções

---

## Economia de Tokens — Regras Sempre Aplicadas

- **Nunca ler arquivos sem necessidade** — usar Glob/Grep para localizar antes de Read
- **Leituras parciais** — usar `offset` + `limit` no Read quando o arquivo for grande e só parte for necessária
- **Não reler** arquivos recém-editados para verificar — Edit/Write avisam se falharam
- **Não repetir** conteúdo do diff/arquivo no texto de resposta — o usuário pode ler o diff
- **Ferramentas paralelas** — sempre disparar chamadas independentes na mesma mensagem
- **Não comentar código** salvo quando o "porquê" não é óbvio (constraint oculta, workaround específico)
- **Sem dead code** — não deixar imports, estados ou handlers que não são mais usados

---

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

---

## `.claudeignore` — Criar Sempre

Todo projeto deve ter `.claudeignore` na raiz para evitar leitura de arquivos irrelevantes:

[Consulte o arquivo .claudeignore]

---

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

---

## CI/CD — Padrão 2026

- GitHub Actions: usar `FORCE_JAVASCRIPT_ACTIONS_TO_NODE24: true` globalmente
- Node.js runtime mínimo: **24** nos runners
- Husky em CI: gating condicional (`NODE_ENV !== 'production' && CI !== 'true'`)
- Nenhum secret em variáveis de ambiente com prefixo público

---

## Memória — Gestão

- Salvar memória quando aprender preferência, correção de abordagem ou contexto de projeto não óbvio
- Não salvar: estrutura de código (leia o projeto), histórico de git (use `git log`), estado temporário de sessão
- Antes de usar memória como fato: verificar se o arquivo/função ainda existe no código atual
- Atualizar memória desatualizada em vez de criar duplicata

---

*Padrão: Global CLAUDE.md 2026 · Isllan Toso · Atualizado: 2026-06-11*
