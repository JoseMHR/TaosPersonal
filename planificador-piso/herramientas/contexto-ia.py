#!/usr/bin/env python3
"""Genera un único fichero con el contexto del proyecto (mapa + código) para pasárselo a una IA.

    python3 herramientas/contexto-ia.py   -> dist/contexto-ia-completo.md
"""
import re
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOP_LEVEL = re.compile(r'^(?:(?:async )?function (?P<function>[\w$]+)|(?:const|let) (?P<data>[\w$]+))')
ARROW = re.compile(r'^const [\w$]+ = (?:async )?(?:\([^)]*\)|[\w$]+) =>')


def read(path):
    return (ROOT / path).read_text(encoding='utf-8')

def project_files():
    ignored = ('dist', '__pycache__', '.DS_Store', '.git', 'node_modules')
    allowed = {'.js', '.html', '.css', '.py', '.md', '.json'}
    return sorted(
        path.relative_to(ROOT).as_posix()
        for path in ROOT.rglob('*')
        if path.is_file()
        and path.suffix.lower() in allowed
        and not any(part in ignored or part.startswith('.') for part in path.relative_to(ROOT).parts)
    )

def without_comments(source):
    return re.sub(r'(?<![:\'"\\/])//.*', '', source)


def description(path):
    text = read(path)
    if path.endswith('.py'):
        match = re.search(r'"""(.*?)(\n|""")', text)
        return match.group(1) if match else ''
    fixed = {'index.html': 'Marcado de la pantalla y arranque de Three.js', 'css/estilos.css': 'Estilos propios', 'AGENTS.md': 'Reglas y mapa del proyecto'}
    if path in fixed:
        return fixed[path]
    lines = []
    for line in text.split('\n'):
        if line.startswith(('#!', "'use strict'")):
            continue
        if not line.startswith('//') or '====' in line:
            break
        lines.append(line.lstrip('/ '))
    if lines:
        return ' '.join(lines)
    return ', '.join(m.group('function') for m in map(TOP_LEVEL.match, text.split('\n')) if m and m.group('function'))


def symbols(path):
    """Declaraciones de primer nivel: (línea, firma, comentario) de funciones y nombres de datos."""
    lines = read(path).split('\n')
    functions, data = [], []
    for number, line in enumerate(lines):
        match = TOP_LEVEL.match(line)
        if not match:
            continue
        arrow = ARROW.match(line)
        if match.group('data') and not arrow:
            data.append(match.group('data'))
            continue
        comment, index = [], number - 1
        # La cabecera del fichero (primeras líneas) no es el comentario de la función
        while index > 2 and lines[index].startswith('//') and '====' not in lines[index]:
            comment.insert(0, lines[index].lstrip('/ '))
            index -= 1
        signature = re.sub(r'\s*\{\s*$', '', line).replace('async function ', 'async ').replace('function ', '')
        if arrow:
            signature = re.sub(r'^const ([\w$]+) = (?:async )?\(?([^)=]*?)\)? =>.*', r'\1(\2)', line)
        functions.append((number + 1, signature, ' '.join(comment)))
    return functions, data


def dependencies(code_files):
    """Para cada fichero, de qué otros ficheros usa funciones o datos (todo es global)."""
    owners = {}
    for path in code_files:
        functions, data = symbols(path)
        for name in [signature.split('(')[0] for _, signature, _ in functions] + data:
            owners[name] = path
    result = {}
    for path in code_files:
        code = re.sub(r"'(?:\\.|[^'\\\n])*'", "''", without_comments(read(path)))
        used = {owner for name, owner in owners.items() if owner != path and re.search(r'(?<![.\w$])' + re.escape(name) + r'(?![\w$]|\s*:)', code)}
        result[path] = sorted(short(owner) for owner in used)
    return result


def short(path):
    return re.sub(r'^js/|^vivienda/|\.js$', '', path)


def load_order():
    base, app = read('js/indice.js').split('app: [')
    quoted = re.compile(r"'([^']+\.js)'")
    return quoted.findall(base), quoted.findall(app)


def asset_table(files):
    shared = [signature.split('(')[0] for _, signature, _ in symbols('js/muebles/formas.js')[0]]
    rows = ['| Fichero (asset/) | type | Nombre | An×Fo×Al cm | Estancia | Forma | Catálogo (precio €) |', '|---|---|---|---|---|---|---|']
    for path in files:
        if not path.startswith('asset/') or path.startswith(('asset/obra/', 'asset/_')) or path == 'asset/indice.js':
            continue
        code = without_comments(read(path))

        def field(pattern):
            match = re.search(pattern, code)
            return match.group(1) if match else ''

        used = [name for name in shared if re.search(r'\b' + name + r'\b', code)]
        call = field(r'build: (\w+\(.*\))')
        shape = 'piezas (parts)' if re.search(r'\bparts:', code) else f'`{call}`' if call else ', '.join(used) or 'propia'
        catalog = '; '.join(f'{name} ({price})' for name, price in re.findall(r"name: '((?:\\'|[^'])*)'[^}]*?price: ([\d.]+)", code))
        size = field(r'size: \[([^\]]+)\]').replace(', ', '×')
        rows.append(f"| {path[len('asset/'):]} | {field(r'type: .([^,]+).,')} | {field(r'label: .(.+).,')} | {size} | {field(r'room: .([^,]+).,')} | {shape} | {catalog} |")
    return '\n'.join(rows)


def code_index(base, app):
    ordered = base + app
    uses = dependencies(ordered + sorted(path for path in project_files() if path.startswith('asset/obra/')))
    blocks = []
    for path in ordered + [p for p in uses if p.startswith('asset/obra/')]:
        functions, data = symbols(path)
        block = [f'### {path}', description(path)]
        if uses[path]:
            block.append(f'usa: {", ".join(uses[path])}')
        if data:
            block.append(f'datos: {", ".join(data)}')
        block += [f'- L{line} `{signature}`' + (f' — {comment}' if comment else '') for line, signature, comment in functions]
        blocks.append('\n'.join(block))
    return '\n\n'.join(blocks)


def screen_map():
    sections, current = {}, 'General'
    for line in read('index.html').split('\n'):
        comment = re.search(r'<!--\s*(.*?)\s*-->', line)
        if comment and comment.group(1).strip('= '):
            current = comment.group(1)
        sections.setdefault(current, []).extend(re.findall(r'\bid="([^"]+)"', line))
    return '\n'.join(f'- {name}: {", ".join(ids)}' for name, ids in sections.items() if ids)


def block_of(path, start):
    """Bloque de primer nivel que empieza por `start`, hasta su llave de cierre."""
    lines = read(path).split('\n')
    first = next((i for i, line in enumerate(lines) if line.startswith(start)), None)
    if first is None:
        sys.exit(f'contexto-ia.py: no encuentro "{start}" en {path}')
    last = next(i for i in range(first, len(lines)) if lines[i] in ('}', '};', '];'))
    return '\n'.join(lines[first:last + 1])


def example_layout():
    source = read('vivienda/zeta-a12h/ejemplo.js')
    items = re.findall(r"name: '([^\n]*)',\s+room: '(\w+)',\s+archetype: '(\w+)',.*?x: ([-\d.]+), z: ([-\d.]+), rotDeg: (\d+)", source, re.S)
    return '\n'.join(f'- {room}: {name} [{kind}] x={x} z={z} giro={turn}' for name, room, kind, x, z, turn in items)


def fenced(text, language='js'):
    return f'~~~{language}\n{text.rstrip()}\n~~~'


def build():
    files = project_files()
    base, app = load_order()
    tree = '\n'.join(
        f'- {path} ({len(read(path).splitlines())} líneas): {description(path)}'
        for path in files if not path.startswith('asset/')
    )
    warning = 'Este fichero incluye el código completo. Al proponer cambios indica la ruta y el bloque exacto que se sustituye.'
    sections = [
        f'# Contexto del proyecto: Planificador 3D\nGenerado el {date.today()} por herramientas/contexto-ia.py.\n\n**{warning}**',
        read('AGENTS.md').replace('# Planificador 3D (Zeta Avenue A-1-2-H)', '## Reglas y mapa (AGENTS.md)').replace('\n## ', '\n### '),
        f'## Ficheros\nasset/: un mueble por fichero (ver tabla), asset/obra/: elementos de obra, asset/_plantilla.js: modelo para uno nuevo.\n\n{tree}',
        f'## Muebles\n"Forma" indica la función de js/muebles/formas.js que reutiliza; "propia" = dibujada en su fichero. cabinetBuilder(cajones, puertas, alto de patas en m).\n\n{asset_table(files)}',
        f'## Código (en orden de carga)\nScripts clásicos: todo es global. "L12" es la línea dentro del fichero.\n\n{code_index(base, app)}',
        f'## Pantalla (ids de index.html)\n{screen_map()}',
        '## Contratos y datos',
        f'### Alta de un mueble (asset/_plantilla.js)\n{fenced(read("asset/_plantilla.js"))}',
        f'### Registro (js/muebles/registro.js)\n{fenced(block_of("js/muebles/registro.js", "function registerAsset"))}',
        f'### Proyecto guardado (.json y localStorage)\n{fenced(block_of("js/proyecto/guardado.js", "function serializeCurrentState"))}',
        f'### Plano de otra vivienda (JSON)\n{fenced(block_of("js/planos/personalizado.js", "const PLAN_TEMPLATE"))}',
        f'### Estancias de la vivienda A-1-2-H (metros; bounds = x1, x2, z1, z2)\n{fenced(block_of("vivienda/zeta-a12h/datos.js", "const A12H_ROOMS"))}',
        f'### Paleta de pintura (js/pintura.js)\n{fenced(block_of("js/pintura.js", "const PAINT_PALETTE"))}',
        f'### Distribución del botón Ejemplo\n{example_layout()}',
    ]
    languages = {'.js': 'js', '.html': 'html', '.css': 'css', '.py': 'python', '.md': 'markdown'}
    sections.append('## Código fuente completo')
    sections += [
        f'### {path}\n{fenced(read(path), languages.get(Path(path).suffix, ""))}'
        for path in files if path not in ('AGENTS.md', 'asset/indice.js')
    ]
    return '\n\n'.join(section.strip() for section in sections) + '\n'


output = ROOT / 'dist' / 'contexto-ia-completo.md'
output.parent.mkdir(exist_ok=True)
text = build()
output.write_text(text, encoding='utf-8')
print(f'{output.relative_to(ROOT)}: {len(text) // 1000} mil caracteres (~{len(text) // 4000} mil tokens)')
