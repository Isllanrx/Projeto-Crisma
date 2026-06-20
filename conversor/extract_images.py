"""
Extrai imagens embutidas dos arquivos DOCX e PPTX e salva em public/imagens/.

Uso (rodar da pasta projeto/ ou de qualquer lugar):
    python conversor/extract_images.py          # extrai todos
    python conversor/extract_images.py 1 3 5    # extrai apenas IDs indicados

Saída: projeto/public/imagens/encontroN/<imagens>
"""

import sys
import zipfile
import shutil
from pathlib import Path

# Importa configuração centralizada
sys.path.insert(0, str(Path(__file__).parent))
from config import DOCS_DIR, OUT_IMGS_DIR, DOCUMENTOS


def extrair(id_encontro: int) -> None:
    filename, pasta, media_prefix = DOCUMENTOS[id_encontro]
    src_path = DOCS_DIR / filename

    if not src_path.exists():
        print(f"  [{id_encontro:02d}] ARQUIVO NÃO ENCONTRADO: {src_path}")
        return

    out_path = OUT_IMGS_DIR / pasta
    out_path.mkdir(parents=True, exist_ok=True)

    count = 0
    with zipfile.ZipFile(src_path) as z:
        for name in z.namelist():
            if name.startswith(media_prefix):
                img_name = Path(name).name
                if not img_name:
                    continue
                dest = out_path / img_name
                with z.open(name) as src, open(dest, "wb") as dst:
                    shutil.copyfileobj(src, dst)
                count += 1

    print(f"  [{id_encontro:02d}] {filename:<45} -> {out_path.relative_to(OUT_IMGS_DIR.parent.parent)} ({count} imagens)")


def main() -> None:
    ids = [int(x) for x in sys.argv[1:]] if len(sys.argv) > 1 else list(DOCUMENTOS.keys())
    ids_validos = [i for i in sorted(ids) if i in DOCUMENTOS]
    ids_invalidos = [i for i in ids if i not in DOCUMENTOS]

    if ids_invalidos:
        print(f"IDs inválidos ignorados: {ids_invalidos}")

    print(f"Extraindo imagens de {len(ids_validos)} documento(s)...\n")
    for id_enc in ids_validos:
        extrair(id_enc)

    print(f"\nImagens salvas em: {OUT_IMGS_DIR}")


if __name__ == "__main__":
    main()
