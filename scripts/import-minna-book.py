"""Render the supplied Minna volume 1 PDF as faithful, bounded-size web assets.

Usage: python scripts/import-minna-book.py <source.pdf>
Requires Poppler's pdftoppm on PATH and Pillow. Only learning pages 21–200
(printed pages 2–181) are published; front matter and the blank last page are omitted.
"""
import io
import subprocess
import sys
from pathlib import Path
from PIL import Image

target = Path(__file__).resolve().parents[1] / 'public/books/minna-1'
target.mkdir(parents=True, exist_ok=True)
for page in range(21, 201):
    rendered = subprocess.run(['pdftoppm', '-f', str(page), '-l', str(page), '-singlefile', '-scale-to', '1800', '-png', sys.argv[1]], check=True, capture_output=True)
    with Image.open(io.BytesIO(rendered.stdout)) as image:
        image.save(target / f'{page:03}.webp', 'WEBP', quality=85, method=5)
print(f'Rendered 180 learning pages to {target}')
