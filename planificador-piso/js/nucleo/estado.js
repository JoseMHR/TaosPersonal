'use strict';
// Estado global de la aplicación

/**
 * ============================================================================
 * PLANIFICADOR 3D + PRESUPUESTO — ZETA AVENUE VIVIENDA A-1-2-H (MÁLAGA)
 * Escala métrica estricta verificada con Planos-casa.pdf y COM-065 - A-1-2-H.pdf:
 *   1,00 unidad Three.js = 1,00 metro real.
 *   Origen (0, 0) = Esquina interior Norte-Oeste del Salón.
 *   +X = Este (derecha del plano) | +Z = Sur (abajo del plano) | +Y = Altura.
 * ============================================================================
 */

const STORAGE_KEY = 'zeta_planner_v3_project';

const LEGACY_STORAGE_KEY = 'zeta_avenue_a12h_v2_custom_plan';

const CUSTOM_CAT_KEY = 'zeta_avenue_a12h_v2_user_catalog';

const AI_KEY_STORAGE = 'zeta_planner_gemini_key';

const AI_MODEL_STORAGE = 'zeta_planner_gemini_model';

const WHITE_PAINT = '#f7f5f0';

let ROOMS = A12H_ROOMS;

let PAINT_ZONES = A12H_PAINT_ZONES;

let PLAN_BOUNDS = A12H_BOUNDS;

// Zona de Juego Realidad Virtual (2,00 × 2,00 m en el centro del salón entre sofá y TV 75")
const VR_ZONE = {
    cx: 1.56,
    cz: 2.15,
    w: 2.00,
    d: 2.00
};

const STATE = {
    wallHeight: 1.40,
    viewMode: 'orbit', // 'orbit' | 'top2d' | 'person'
    showPlanDims: true,
    showRoomLabels: true,
    showVRZone: true,
    snapGrid: true,
    sunHour: 13.5,
    plan: { type: 'a12h' },
    paint: {},
    paintRoom: 'salon',
    loading: false,
    selectedCategory: 'Todos',
    placedItems: [],
    selectedId: null,
    isDragging: false,
    dragPlaneY: 0,
    dragOffset: new THREE.Vector3(),
    nextUid: 1,
    // Estado modo Primera Persona (P)
    fpYaw: 1.2,
    fpPitch: -0.05,
    fpKeys: {},
    fpLooking: false
};

let scene, renderer, perspCamera, orthoCamera, activeCamera, controls;

let sunLight, hemiLight, baseBoard, gridHelper;

let vrZoneGroup, vrPadMat, vrBorderMat;

const raycaster = new THREE.Raycaster();

const pointerNDC = new THREE.Vector2();

const dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

const groups = {
    architecture: new THREE.Group(),
    dynamicWalls: [],
    doors: new THREE.Group(),
    wardrobes: new THREE.Group(),
    bathrooms: new THREE.Group(),
    kitchen: new THREE.Group(),
    planDimensions: new THREE.Group(),
    furniture: new THREE.Group(),
    selectionHelper: new THREE.Group()
};

const wallBoxes2D = [];

const wallRecords = [];

const openingZones = [];

const MATS = {};
