"""
Converte documentos DOCX, PPTX e PDF para Markdown usando Docling.
O conteúdo é extraído fielmente — sem resumos ou alterações.

Instalar dependência:
    pip install docling

Uso (rodar da pasta projeto/ ou de qualquer lugar):
    python conversor/convert_docs.py          # converte todos
    python conversor/convert_docs.py 1 3      # converte apenas IDs indicados

Saída: conversor/converted/encontro-NN.md
       → Use esses markdowns para escrever src/content/encontro-NN.tsx
"""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from config import DOCS_DIR, CONVERTED_DIR, DOCUMENTOS


def converter(id_encontro: int) -> None:
    try:
        from docling.document_converter import DocumentConverter
    except ImportError:
        print("Docling não instalado. Execute: pip install docling")
        sys.exit(1)

    filename, _, _ = DOCUMENTOS[id_encontro]
    src_path = DOCS_DIR / filename

    if not src_path.exists():
        print(f"  [{id_encontro:02d}] ARQUIVO NÃO ENCONTRADO: {src_path}")
        return

    print(f"  [{id_encontro:02d}] Convertendo {filename}...")

    conv = DocumentConverter()
    result = conv.convert(str(src_path))
    markdown = result.document.export_to_markdown()

    CONVERTED_DIR.mkdir(parents=True, exist_ok=True)
    out_file = CONVERTED_DIR / f"encontro-{id_encontro:02d}.md"
    out_file.write_text(markdown, encoding="utf-8")

    print(f"  [{id_encontro:02d}] Salvo: {out_file.name} ({len(markdown):,} chars)")


def main() -> None:
    ids = [int(x) for x in sys.argv[1:]] if len(sys.argv) > 1 else list(DOCUMENTOS.keys())
    ids_validos = [i for i in sorted(ids) if i in DOCUMENTOS]
    ids_invalidos = [i for i in ids if i not in DOCUMENTOS]

    if ids_invalidos:
        print(f"IDs inválidos ignorados: {ids_invalidos}")

    print(f"Convertendo {len(ids_validos)} documento(s) com Docling...\n")
    for id_enc in ids_validos:
        converter(id_enc)

    print(f"\nMarkdowns gerados em: {CONVERTED_DIR}")
    print("Próximo passo: use os .md para criar src/content/encontro-NN.tsx")


if __name__ == "__main__":
    main()
