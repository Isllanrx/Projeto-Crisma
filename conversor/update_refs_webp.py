import os
import re
from pathlib import Path

def update_tsx_files(directory="src"):
    base_dir = Path(directory)
    if not base_dir.exists():
        print(f"Diretorio {directory} não encontrado.")
        return

    count = 0
    # Procurar imagens nos arquivos TSX e TS
    for file_path in base_dir.rglob("*.[t|j]sx"):
        if not file_path.is_file():
            continue
            
        with open(file_path, "r", encoding="utf-8") as f:
            content = f.read()
            
        # Replace .png, .jpg, .jpeg with .webp in paths like /imagens/...
        # Also could just replace all .png, .jpg, .jpeg since we know we converted everything
        new_content = re.sub(r'(\/imagens\/.*?)\.(png|jpg|jpeg)', r'\1.webp', content, flags=re.IGNORECASE)
        
        if content != new_content:
            with open(file_path, "w", encoding="utf-8") as f:
                f.write(new_content)
            print(f"Atualizado: {file_path}")
            count += 1
            
    print(f"Total de arquivos atualizados: {count}")

if __name__ == "__main__":
    update_tsx_files()
