# Crisma — Formação para a Confirmação

Site de acompanhamento das aulas de Crisma (Confirmação Católica) para jovens catequizandos e catequistas. Construído sob a **Arquitetura Padrão 2026** (Feature-Sliced Design) com Next.js 16.2.9 e React 19, implantado nativamente na Vercel.

## 🚀 Novidades e Melhorias (100% UI/UX)
- **Gamificação Integrada:** Quiz interativo de 15 questões (fáceis, médias, difíceis) ao final de cada módulo com tracking de progresso (acertos e erros).
- **Tema Claro/Escuro:** Suporte completo via `next-themes` respeitando a paleta de cores litúrgicas da Igreja Católica em ambos os modos (WCAG AA).
- **Paginação Inteligente:** Conteúdo renderizado nativamente no Server e fatiado fluidamente no Client via `PaginationWrapper` preservando indexação SEO.
- **Responsividade Absoluta:** Tabelas otimizadas para Mobile (`overflow-x-auto`), imagens redimensionadas globalmente para melhor experiência de leitura e textos rigorosamente justificados.
- **Topbar Simplificada:** Foco em usabilidade mobile contendo apenas Botão Home, Título do Módulo e Chaveador de Temas.

## 💻 Desenvolvimento

```bash
npm run dev        # http://localhost:3000
npm run build      # build de produção
npm run lint       # ESLint
```

## 📂 Arquitetura Multi-Agentes (Padrão 2026)
O repositório é autogerenciado por IA seguindo a convenção global consolidada na pasta `.claude/`. Todas as decisões técnicas (`decisions/`), planejamento estratégico (`plans/`) e regras de segurança (`context/`) residem ali. Consulte o `CLAUDE.md` e o `AGENTS.md` na raiz para injetar as diretivas base.

## 🖼️ Extração de imagens e conversão

Os documentos-fonte ficam em `../documentos_crisma/`. Execute de dentro da raiz:

```bash
# Extrai imagens dos DOCX/PPTX para public/imagens/
python conversor/extract_images.py

# Converte todos os documentos para Markdown (requer Docling)
pip install -r conversor/requirements.txt
python conversor/convert_docs.py
```

## 🎨 Design System

Tema litúrgico via CSS custom properties definido em `src/app/globals.css`:

| Variável | Uso |
|----------|-----|
| `--primary` / `--primary-dim` | Roxo litúrgico (principal) |
| `--gold` / `--gold-bright` | Dourado (acentos, h2 border) |
| `--primary-deep` | Roxo escuro (hero, sidebar header) |
| `--text` / `--text2` / `--text3` | Hierarquia de texto (contraste WCAG AA) |

- **Fontes:** Cinzel (marca/hero) · Lora (conteúdo/headings) · Inter (UI)
- **Ícones:** lucide-react (Uso mandatório no lugar de emojis)

## 📦 Deploy
A integração Contínua com a Vercel é direta. Alterações de paths em caixa-alta (Linux) foram mitigadas globalmente e a flag `unoptimized: true` foi provisionada no `next.config.ts`.
