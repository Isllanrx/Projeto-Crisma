@AGENTS.md
# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Projeto

Site de acompanhamento das aulas de **Crisma** (Confirmação Católica) para jovens catequizandos (12–30 anos) e catequistas da paróquia. Front-end estático hospedado na Vercel. Conteúdo originado de 21 documentos (DOCX/PPTX) em `../documentos_crisma/` — nunca editar esses arquivos.

## Comandos

```bash
npm run dev        # localhost:3000
npm run build      # build de produção (SSG, 25 páginas)
npm run lint       # ESLint

# Conversor (rodar de dentro de projeto/)
python conversor/extract_images.py         # extrai imagens DOCX/PPTX → public/imagens/
python conversor/convert_docs.py           # converte todos com Docling → conversor/converted/
python conversor/convert_docs.py 1 5       # converte apenas os IDs indicados

# Instalar dependências do conversor (uma vez)
pip install -r conversor/requirements.txt
```

## Arquitetura

Ver `.claude/context/architecture.md` para detalhes completos.

**Fluxo de dados:**
```
../documentos_crisma/*.docx/pptx
  → conversor/extract_images.py  → public/imagens/encontroN/
  → conversor/convert_docs.py    → conversor/converted/encontro-NN.md
  → src/content/encontro-NN.tsx  ← JSX criado manualmente a partir do MD
  → app/encontro/[id]/page.tsx   ← dynamic import do content
```

## Design System

**Tema litúrgico moderno** — ver `.claude/context/coding-standards.md`.

- Ícones: **lucide-react** — sempre; nunca emoji
- Fontes: Cinzel (marca), Lora (conteúdo), Inter/system-ui (UI)
- Cores: CSS custom properties em `globals.css`; mapeamento em `src/data/encontros.ts → corMap`
- Contraste mínimo WCAG AA em todos os textos

**Nunca usar:**
- Hex fixo no JSX (`#5B21B6`) — usar `var(--primary)`
- Emoji em código de produção — usar Lucide ou caracteres Unicode tipográficos (`†`)
- `<img>` direto — sempre `next/image`

## Os 21 Encontros

| ID | Título | Seção |
|----|--------|-------|
| 1  | A Crisma | Iniciação Cristã |
| 2  | Quaresma | Iniciação Cristã |
| 3  | A Santa Missa | Iniciação Cristã |
| 4  | Liturgia | Liturgia e Fé |
| 5  | Espiritualidade | Liturgia e Fé |
| 6  | Maria | Liturgia e Fé |
| 7  | Os Sacramentos | Sacramentos |
| 8  | Dízimo | Sacramentos |
| 9  | Vocações | Sacramentos |
| 10 | A Bíblia | Sagrada Escritura |
| 11 | Parábolas | Sagrada Escritura |
| 12 | Missões de Outubro | Sagrada Escritura |
| 13 | Promessas | Vida Cristã |
| 14 | Novembro — Almas | Vida Cristã |
| 15 | Advento e Natal | Vida Cristã |
| 16 | Antigo Testamento | História e Teologia |
| 17 | Novo Testamento | História e Teologia |
| 18 | Cartas e Apocalipse | História e Teologia |
| 19 | Reforma Protestante | História e Teologia |
| 20 | Escatologia | Escatologia e Missão |
| 21 | Missão do Crismado | Escatologia e Missão |

## Armadilhas

- `params` no App Router Next.js 16 é `Promise<{id: string}>` — sempre `await params`
- Dynamic import de content falha silenciosamente se o arquivo não existir; tratar com try/catch
- Imagens DOCX ficam em `word/media/`, PPTX em `ppt/media/` dentro do ZIP
- `Steps` usa `<div>` como wrapper — não `<ol><li>` — para evitar aninhamento inválido de `<li>`
- `Cor` type é union literal — não usar string genérica nos metadados
- Ícones Lucide: incluir `color?: string` na tipagem ao usar em `React.ComponentType<...>`

## Deploy

Vercel detecta Next.js automaticamente. Conectar repositório GitHub ao projeto Vercel. Zero configuração adicional necessária.
