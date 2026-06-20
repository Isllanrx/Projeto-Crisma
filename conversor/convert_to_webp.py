import os
from pathlib import Path
try:
    from PIL import Image
except ImportError:
    import sys
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "Pillow"])
    from PIL import Image

def convert_images_to_webp(directory="public/imagens"):
    base_dir = Path(directory)
    if not base_dir.exists():
        print(f"Diretorio {directory} não encontrado.")
        return

    count = 0
    for file_path in base_dir.rglob("*"):
        if file_path.is_file() and file_path.suffix.lower() in [".png", ".jpg", ".jpeg"]:
            webp_path = file_path.with_suffix(".webp")
            
            try:
                with Image.open(file_path) as img:
                    # Convert to RGB if it's RGBA and we are saving to webp, 
                    # actually WebP supports RGBA, so we can just save it.
                    img.save(webp_path, "WEBP", quality=85)
                print(f"Convertido: {file_path.name} -> {webp_path.name}")
                
                # Delete old file
                file_path.unlink()
                count += 1
            except Exception as e:
                print(f"Erro ao converter {file_path}: {e}")
                
    print(f"Total convertido: {count} imagens.")

if __name__ == "__main__":
    convert_images_to_webp()
