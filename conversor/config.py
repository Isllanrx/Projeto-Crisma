"""
Configuração central do conversor de documentos.
Adicione novos documentos aqui para incluí-los nas conversões.
"""

from pathlib import Path

# Diretórios base
PROJETO_DIR   = Path(__file__).parent.parent                       # .../projeto/
SITE_DIR      = PROJETO_DIR.parent                                 # .../site_crisma/
DOCS_DIR      = SITE_DIR / "documentos_crisma"                    # documentos originais
OUT_IMGS_DIR  = PROJETO_DIR / "public" / "imagens"                # destino das imagens
CONVERTED_DIR = Path(__file__).parent / "converted"               # markdowns gerados

# Registro de documentos
# Formato: id → (nome_arquivo, pasta_imagens, prefixo_media_no_zip)
#   - DOCX: prefixo = "word/media/"
#   - PPTX: prefixo = "ppt/media/"
#   - PDF: suportado pelo Docling mas sem extração de imagens via ZIP
DOCUMENTOS: dict[int, tuple[str, str, str]] = {
    1:  ("Encontro1-Crisma.docx",                 "encontro1",  "word/media/"),
    2:  ("QUARESMA-2.docx",                        "encontro2",  "word/media/"),
    3:  ("Missa-3.docx",                           "encontro3",  "word/media/"),
    4:  ("Encontro-Liturgia-4.pptx",               "encontro4",  "ppt/media/"),
    5:  ("Espiritualidade-5.docx",                 "encontro5",  "word/media/"),
    6:  ("MARIA-6.docx",                           "encontro6",  "word/media/"),
    7:  ("Sacramentos-7.docx",                     "encontro7",  "word/media/"),
    8:  ("Dízimo-8.docx",                          "encontro8",  "word/media/"),
    9:  ("Vocações-9.docx",                        "encontro9",  "word/media/"),
    10: ("Bíblia-10.docx",                         "encontro10", "word/media/"),
    11: ("Parábolas-11.docx",                      "encontro11", "word/media/"),
    12: ("Outubro-missões-12.docx",                "encontro12", "word/media/"),
    13: ("Promessas-13.docx",                       "encontro13", "word/media/"),
    14: ("Novembro-almas-14.docx",                 "encontro14", "word/media/"),
    15: ("Tempo do Natal-15.docx",                 "encontro15", "word/media/"),
    16: ("Antigo-testamento-16.docx",              "encontro16", "word/media/"),
    17: ("Novo-testamento-17.docx",                "encontro17", "word/media/"),
    18: ("Novo-testamento-2+Apocalipse-18.docx",   "encontro18", "word/media/"),
    19: ("Reforma-protestante+católica-19.docx",   "encontro19", "word/media/"),
    20: ("Escatologia-20.docx",                    "encontro20", "word/media/"),
    21: ("Missão-crismado-21.pptx",                "encontro21", "ppt/media/"),
    # Para adicionar novos documentos:
    # 22: ("NomeDoArquivo.docx", "encontro22", "word/media/"),
    # 22: ("NomeDoArquivo.pptx", "encontro22", "ppt/media/"),
}
