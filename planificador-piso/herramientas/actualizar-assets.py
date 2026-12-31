#!/usr/bin/env python3
"""Regenera asset/indice.js con todos los .js de asset/ (los que empiezan por _ se ignoran)."""
from pathlib import Path

root = Path(__file__).resolve().parent.parent
files = sorted(
    path.relative_to(root).as_posix()
    for path in (root / 'asset').rglob('*.js')
    if path.name != 'indice.js' and not path.name.startswith('_')
)
lines = ''.join(f"    '{name}',\n" for name in files)
(root / 'asset' / 'indice.js').write_text(
    '// Generado por herramientas/actualizar-assets.py (un fichero por línea)\n'
    f'window.ASSET_FILES = [\n{lines}];\n',
    encoding='utf-8',
)
print(f'asset/indice.js: {len(files)} ficheros')
