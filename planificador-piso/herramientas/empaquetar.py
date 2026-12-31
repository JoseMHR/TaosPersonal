#!/usr/bin/env python3
"""Genera dist/planificador.html: todo en un solo fichero (para Canvas o para enviarlo)."""
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parent.parent


def read(name):
    return (root / name).read_text(encoding='utf-8')


def quoted_scripts(text):
    return re.findall(r"'([^']+\.js)'", text)


index = read('js/indice.js')
base, app = index.split('app: [')
files = quoted_scripts(base) + quoted_scripts(read('asset/indice.js')) + quoted_scripts(app)

html = read('index.html')
html = html.replace('<link href="css/estilos.css" rel="stylesheet">', f'<style>\n{read("css/estilos.css")}</style>')
html = html.replace(
    '<script src="js/indice.js"></script>\n<script src="asset/indice.js"></script>\n<script src="js/cargador.js"></script>\n<script type="module">',
    '<script type="module">',
)
# Los scripts clásicos necesitan THREE, así que se ejecutan dentro del módulo, después de publicarlo
payload = json.dumps([read(name) for name in files]).replace('</', '<\\/')
html = html.replace(
    '    loadApp();\n',
    f'    for (const source of {payload}) {{\n'
    "        const script = document.createElement('script');\n"
    '        script.textContent = source;\n'
    '        document.body.appendChild(script);\n'
    '    }\n'
    '    startApp();\n',
)
(root / 'dist').mkdir(exist_ok=True)
(root / 'dist' / 'planificador.html').write_text(html, encoding='utf-8')
print(f'dist/planificador.html: {len(files)} ficheros incrustados')
