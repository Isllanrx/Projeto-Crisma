# Crisma — Formação para a Confirmação

Site de acompanhamento das aulas de Crisma (Confirmação Católica) para jovens catequizandos e catequistas. Construído em Next.js 16 com App Router, implantado na Vercel.

## Desenvolvimento

```bash
npm run dev        # http://localhost:3000
npm run build      # build de produção
npm run lint       # ESLint
```

## Extração de imagens e conversão de conteúdo

Os documentos-fonte ficam em `../documentos_crisma/`. Execute de dentro de `projeto/`:

```bash
# Extrai imagens dos DOCX/PPTX para public/imagens/
python conversor/extract_images.py

# Converte todos os documentos para Markdown (requer Docling)
pip install -r conversor/requirements.txt
python conversor/convert_docs.py

# Converte apenas um encontro específico
python conversor/convert_docs.py 5
```

## Design System

Tema litúrgico via CSS custom properties em `src/app/globals.css`:

| Variável | Uso |
|----------|-----|
| `--primary` / `--primary-dim` | Roxo litúrgico (principal) |
| `--gold` / `--gold-bright` | Dourado (acentos, h2 border) |
| `--primary-deep` | Roxo escuro (hero, sidebar header) |
| `--text` / `--text2` / `--text3` | Hierarquia de texto (contraste WCAG AA) |

Fontes: **Cinzel** (marca/hero) · **Lora** (conteúdo/headings) · **Inter** (UI)

Ícones: **lucide-react** — usar sempre; nunca emoji em código de produção.

## Estrutura de componentes

| Componente | Descrição |
|-----------|-----------|
| `Sidebar` | Navegação lateral desktop com seções e ícones Lucide |
| `MobileBar` | Barra sticky mobile com prev/next e seletor |
| `LessonCard` | Card da home page com barra colorida superior |
| `ContentBlock` | Blocos de conteúdo: `definition`, `tip`, `warn`, `verse`, `info` |
| `Steps` | Lista numerada com círculos (ritos litúrgicos) |
| `TwoCol` | Grid de duas colunas para comparações |

## Deploy

Vercel detecta Next.js automaticamente — conectar repositório e fazer push. Zero configuração adicional.
