// Carga los ficheros en orden. Son scripts clásicos para que la web funcione con doble clic, sin servidor.
function showLoadError(message) {
    let box = document.getElementById('load-error');
    if (!box) {
        box = document.body.appendChild(document.createElement('pre'));
        box.id = 'load-error';
    }
    box.textContent += `${message}\n`;
}

async function loadApp() {
    const { base, app } = window.APP_SCRIPTS;
    const files = [...base, ...window.ASSET_FILES, ...app];
    // async = false: se descargan en paralelo pero se ejecutan en el orden de la lista
    await Promise.all(files.map((src) => new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = src;
        script.async = false;
        script.onload = resolve;
        script.onerror = () => { showLoadError(`No existe el fichero ${src}`); resolve(); };
        document.body.appendChild(script);
    })));
    // Un asset que no se registra tiene un error (ver la consola del navegador)
    window.ASSET_FILES.filter((src) => !src.startsWith('asset/obra/') && !REGISTERED_FILES.has(src))
        .forEach((src) => showLoadError(`Error en ${src}: revisa la consola (F12)`));
    startApp();
}
