'use strict';
// Pestañas, vistas, muros, VR, cotas, Ejemplo y Vacío

function setupToolbarEvents() {
    // Pestañas laterales
    document.querySelectorAll('.side-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            document.querySelectorAll('.tab-pane').forEach((p) => p.classList.add('hidden'));
            document.getElementById(`tab-${tab}`).classList.remove('hidden');
            document.querySelectorAll('.side-tab').forEach((b) => {
                b.className = b === btn
                    ? 'side-tab py-2 px-1 rounded-xl text-[11px] font-bold bg-indigo-600 text-white transition text-center'
                    : 'side-tab py-2 px-1 rounded-xl text-[11px] font-semibold text-slate-300 hover:bg-slate-800 transition text-center';
            });
        });
    });

    // Vistas 3D | 2D | P
    document.querySelectorAll('.view-btn').forEach((btn) => {
        btn.addEventListener('click', () => switchCameraMode(btn.dataset.view));
    });

    // Muros Auto | ½ | Todo
    document.querySelectorAll('.wall-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const h = parseFloat(btn.dataset.wall);
            updateDynamicWallHeights(h);
            markWallButton(h);
            saveLayoutToStorage();
        });
    });

    // Zona VR y Cotas
    document.getElementById('btn-toggle-vr').addEventListener('click', (e) => {
        STATE.showVRZone = !STATE.showVRZone;
        const ok = evaluateVRZoneClear();
        saveLayoutToStorage();
        e.currentTarget.classList.toggle('opacity-50', !STATE.showVRZone);
        if (STATE.showVRZone) {
            showToast(ok ? '🥽 Zona VR 2×2 m libre para jugar en el salón' : '⚠️ Hay un mueble invadiendo la Zona VR 2×2 m');
        }
    });

    document.getElementById('btn-toggle-dims').addEventListener('click', (e) => {
        STATE.showPlanDims = !STATE.showPlanDims;
        groups.planDimensions.visible = STATE.showPlanDims;
        saveLayoutToStorage();
        e.currentTarget.classList.toggle('opacity-50', !STATE.showPlanDims);
    });

    document.getElementById('chk-snap').addEventListener('change', (e) => { STATE.snapGrid = e.target.checked; saveLayoutToStorage(); });
    document.getElementById('chk-labels').addEventListener('change', (e) => { STATE.showRoomLabels = e.target.checked; saveLayoutToStorage(); });
    document.getElementById('sun-slider').addEventListener('input', (e) => updateSunHour(parseFloat(e.target.value)));
    document.getElementById('sun-slider').addEventListener('change', saveLayoutToStorage);

    // Botones principales: Ejemplo y Vacío
    document.getElementById('btn-preset-example').addEventListener('click', () => {
        const wasCustom = STATE.plan.type !== 'a12h';
        loadLayoutData({ plan: { type: 'a12h' }, paint: { ...(wasCustom ? {} : STATE.paint), ...EXAMPLE_PAINT }, items: getPersonalizedExampleLayout() });
        showToast(wasCustom ? '✅ Ejemplo A-1-2-H cargado (↶ recupera tu otro proyecto)' : '✅ Cargado Ejemplo personalizado (2 despachos, cama 180+tocador, chaise ventana+TV 75"+VR, breakfast+airfryer+escurridor y terraza)');
    });

    document.getElementById('btn-clear-furniture').addEventListener('click', () => {
        loadLayoutData({ plan: STATE.plan, paint: STATE.paint, items: [] });
        showToast('🧹 Piso vacío: listo para empezar desde cero');
    });

    // Contraer / expandir el panel lateral derecho para ver el plano 3D completo
    const sidePanel = document.getElementById('side-panel');
    const togglePanelBtn = document.getElementById('btn-toggle-panel');
    if (sidePanel && togglePanelBtn) {
        const setPanelCollapsed = (collapsed) => {
            sidePanel.classList.toggle('hidden', collapsed);
            const icon = document.getElementById('panel-toggle-icon');
            const text = document.getElementById('panel-toggle-text');
            if (icon) icon.textContent = collapsed ? '❮' : '❯';
            if (text) text.textContent = collapsed ? 'Panel' : 'Ocultar panel';
            togglePanelBtn.title = collapsed ? 'Mostrar panel lateral' : 'Ocultar panel lateral';
            requestAnimationFrame(onWindowResize);
        };
        togglePanelBtn.addEventListener('click', () => {
            setPanelCollapsed(!sidePanel.classList.contains('hidden'));
        });
    }
}
