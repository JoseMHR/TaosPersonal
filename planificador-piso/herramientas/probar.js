#!/usr/bin/env node
// Abre la web en Chrome sin ventana y comprueba que nada se ha roto. Uso: node herramientas/probar.js [captura.png]
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { pathToFileURL } = require('url');

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const CHECK = `(() => {
    const problems = [];
    const banner = document.getElementById('load-error');
    if (banner) problems.push(banner.textContent.trim());
    assetList().forEach((a) => {
        const [w, d, h] = a.size.map((v) => v / 100);
        try {
            if (!buildParametricFurnitureMesh({ archetype: a.type, w, d, h }).children.length) problems.push(a.type + ': no dibuja nada');
        } catch (e) { problems.push(a.type + ': ' + e.message); }
    });
    const ids = DEFAULT_CATALOG.map((c) => c.tplId);
    ids.filter((id, i) => ids.indexOf(id) !== i).forEach((id) => problems.push('tplId repetido en catálogo: ' + id));
    loadLayoutData({ plan: { type: 'a12h' }, items: getPersonalizedExampleLayout() });
    STATE.placedItems.forEach((i) => {
        if (checkItemCollision(i)) problems.push('Ejemplo: choca "' + i.name + '"');
        if (getBlockedOpening(i)) problems.push('Ejemplo: "' + i.name + '" bloquea ' + getBlockedOpening(i).label);
    });
    return { muebles: assetList().length, catalogo: ids.length, ejemplo: STATE.placedItems.length, problems };
})()`;

(async () => {
    const port = 9300 + Math.floor(Math.random() * 500);
    const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'planificador-'));
    const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--window-size=1600,950', '--no-first-run', '--enable-unsafe-swiftshader', 'about:blank'], { stdio: 'ignore' });
    let failed = true;
    try {
        let target;
        for (let i = 0; i < 80 && !target; i++) {
            await sleep(250);
            try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); } catch (e) {}
        }
        const ws = new WebSocket(target.webSocketDebuggerUrl);
        await new Promise((r) => ws.addEventListener('open', r));
        let id = 0;
        const pending = new Map();
        const errors = [];
        ws.addEventListener('message', (event) => {
            const m = JSON.parse(event.data);
            if (m.id) return pending.get(m.id)(m.result);
            if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
            if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push(m.params.args.map((a) => a.value || a.description).join(' '));
        });
        const send = (method, params = {}) => new Promise((resolve) => { pending.set(++id, resolve); ws.send(JSON.stringify({ id, method, params })); });
        await send('Runtime.enable');
        await send('Page.enable');
        await send('Page.navigate', { url: pathToFileURL(path.join(__dirname, '..', 'index.html')).href });
        // Espera a que la app arranque (Three.js llega de internet y puede tardar)
        const ready = "typeof STATE !== 'undefined' && !STATE.loading && STATE.placedItems.length > 0";
        for (let i = 0; i < 160 && !(await send('Runtime.evaluate', { expression: ready, returnByValue: true })).result?.value; i++) await sleep(250);
        await sleep(500);
        const { result, exceptionDetails } = await send('Runtime.evaluate', { expression: CHECK, returnByValue: true });
        if (exceptionDetails) errors.push(exceptionDetails.exception?.description || exceptionDetails.text);
        if (process.argv[2]) {
            await sleep(800);
            fs.writeFileSync(process.argv[2], Buffer.from((await send('Page.captureScreenshot')).data, 'base64'));
        }
        const report = result?.value || { problems: [] };
        const problems = [...errors, ...report.problems];
        console.log(`Muebles: ${report.muebles} · Catálogo: ${report.catalogo} · Ejemplo: ${report.ejemplo}`);
        console.log(problems.length ? `FALLOS:\n- ${problems.join('\n- ')}` : 'TODO CORRECTO');
        failed = problems.length > 0;
    } finally {
        chrome.kill();
    }
    process.exit(failed ? 1 : 0);
})();
