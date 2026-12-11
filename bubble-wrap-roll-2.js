// Asset: bubble_wrap_roll | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'bubble_wrap_roll',
    name: 'Bubble Wrap Roll',
    pack: 'warehouse_logistics',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['destructible_obstacle', 'crafting_resource_source'],
    sceneTags: ['bubble_wrap', 'packaging', 'industrial', 'warehouse', 'logistics', 'plastic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'standard_clear', options: ['standard_clear', 'anti_static_pink', 'heavy_duty_blue'] },
        rollHeight: { type: 'number', group: 'proportion', default: 0.60, min: 0.40, max: 0.90, step: 0.10 },
        rollDiameter: { type: 'number', group: 'proportion', default: 0.40, min: 0.30, max: 0.60, step: 0.05 },
        coreDiameter: { type: 'number', group: 'proportion', default: 0.12, min: 0.08, max: 0.16, step: 0.02 },
        unrolledLength: { type: 'number', group: 'structure', default: 0.45, min: 0.00, max: 1.20, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Air Roll', values: { colorway: 'standard_clear', rollHeight: 0.60, rollDiameter: 0.40, coreDiameter: 0.12, unrolledLength: 0.45, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Bubble Sleeve', values: { colorway: 'anti_static_pink', rollHeight: 0.40, rollDiameter: 0.30, coreDiameter: 0.08, unrolledLength: 0.00, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Industrial Jumbo Pack', values: { colorway: 'heavy_duty_blue', rollHeight: 0.80, rollDiameter: 0.55, coreDiameter: 0.14, unrolledLength: 0.75, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Glow Cyber Core', values: { colorway: 'standard_clear', rollHeight: 0.60, rollDiameter: 0.40, coreDiameter: 0.12, unrolledLength: 0.30, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Fully Discharged Roll', values: { colorway: 'anti_static_pink', rollHeight: 0.60, rollDiameter: 0.35, coreDiameter: 0.12, unrolledLength: 1.05, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cardboard_shipping_box', 'wooden_cargo_pallet', 'packing_tape_dispenser', 'industrial_forklift_chassis'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['standard_clear', 'anti_static_pink', 'heavy_duty_blue'], 'standard_clear');
    const rollHeight = clamp(options.rollHeight, 0.40, 0.90, 0.60);
    const rollDiameter = clamp(options.rollDiameter, 0.30, 0.60, 0.40);
    const coreDiameter = clamp(options.coreDiameter, 0.08, 0.16, 0.12);
    const unrolledLength = clamp(options.unrolledLength, 0.00, 1.20, 0.45);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, rollHeight, rollDiameter, coreDiameter, unrolledLength, nightMode, scale: S });

    const L = strictLayout({
        S,
        h: rollHeight * S,
        rOuter: (rollDiameter * 0.5) * S,
        rInner: (coreDiameter * 0.5) * S,
        wallThick: 0.008 * S
    });

    // Material parameters mapping the standard visual vinyl direction
    const COLORS = {
        standard_clear: { wrap: '#E2F4FF', core: '#A08264', bubble: '#FFFFFF', glow: '#00E5FF' },
        anti_static_pink: { wrap: '#FFD2E8', core: '#8F7155', bubble: '#FFB2D4', glow: '#FF3B6B' },
        heavy_duty_blue: { wrap: '#BBE2FF', core: '#80644C', bubble: '#94CFFF', glow: '#00AAFF' }
    };
    const pal = COLORS[colorway] || COLORS.standard_clear;

    const matWrap = makeMat('mat_bubble_wrap', 'glass_clear', {
        color: pal.wrap,
        roughness: 0.18,
        metalness: 0.05,
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide,
        depthWrite: false
    });

    const matCore = makeMat('mat_cardboard_core', 'wood_natural', {
        color: pal.core,
        roughness: 0.82,
        metalness: 0.03,
        microKind: 'cork'
    });

    const matBubble = makeMat('mat_bubble_heads', 'glass_clear', {
        color: pal.bubble,
        roughness: 0.10,
        metalness: 0.10,
        transparent: true,
        opacity: 0.78,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const matGlow = makeMat('mat_glow_indicator', 'emissive_core', {
        color: pal.glow,
        roughness: 0.20,
        metalness: 0.10,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.80 : 0.05,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.05,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.80,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = COLORS[applied.colorway] || COLORS.standard_clear;
        if (matByName.mat_bubble_wrap) matByName.mat_bubble_wrap.color.set(p.wrap);
        if (matByName.mat_cardboard_core) matByName.mat_cardboard_core.color.set(p.core);
        if (matByName.mat_bubble_heads) matByName.mat_bubble_heads.color.set(p.bubble);
        if (matByName.mat_glow_indicator) {
            matByName.mat_glow_indicator.color.set(p.glow);
            setDayEmissive(matByName.mat_glow_indicator, p.glow, 0.05);
            setNightEmissive(matByName.mat_glow_indicator, p.glow, 1.80);
        }
    });

    // 1. Central Cardboard Tube Core Cylinder
    const coreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInner - L.wallThick, 0],
        [L.rInner, 0],
        [L.rInner, L.h],
        [L.rInner - L.wallThick, L.h],
        [L.rInner - L.wallThick, 0]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('bubble_roll_core', coreGeo, matCore)));
    coreGeo.dispose();

    // 2. Main Wrapped Bubble Wrap Body (Spiral Lathe Profile Simulation)
    const steps = 32;
    const bodyPoints = [];
    const layerCount = 6.0;
    bodyPoints.push([L.rInner + 0.002 * S, 0.001 * S]);
    for (let i = 0; i <= steps; i++) {
        const frac = i / steps;
        const angle = frac * Math.PI * 2 * layerCount;
        const radius = L.rInner + (L.rOuter - L.rInner) * (frac + 0.02 * Math.sin(frac * Math.PI * 4));
        const px = Math.cos(angle) * radius;
        const pz = Math.sin(angle) * radius;
        bodyPoints.push([px, pz, radius]);
    }

    const wrapPoints = [];
    const bottomCap = [];
    const topCap = [];
    
    // Create actual concentric cylinder layers to represent clean Watertight meshes
    const rollLayers = 4;
    for (let l = 0; l < rollLayers; l++) {
        const layerFrac = (l + 1) / rollLayers;
        const rCur = L.rInner + (L.rOuter - L.rInner) * layerFrac;
        const rollGeo = makeLatheProfile([
            [rCur - 0.006 * S, 0.001 * S],
            [rCur, 0.001 * S],
            [rCur, L.h - 0.001 * S],
            [rCur - 0.006 * S, L.h - 0.001 * S]
        ], 24);
        const rollMesh = makeMesh(`bubble_roll_layer_${l}`, rollGeo, matWrap, false);
        animGroup.add(markNamedPart(rollMesh));
        rollGeo.dispose();
    }

    // 3. Procedural Bubble Heads on outer layers
    const bubbleGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    bubbleGeo.scale(1.0, 0.6, 1.0); // Flat bubble button shapes

    const radialBubbles = 16;
    const heightBubbles = Math.floor(L.h / (0.035 * S));
    for (let hIndex = 0; hIndex < heightBubbles; hIndex++) {
        const yPos = 0.025 * S + hIndex * 0.035 * S;
        for (let rIndex = 0; rIndex < radialBubbles; rIndex++) {
            const angle = (rIndex / radialBubbles) * Math.PI * 2 + (hIndex % 2 === 0 ? 0.1 : -0.1);
            const rOffset = L.rOuter + 0.0015 * S;
            const bx = Math.cos(angle) * rOffset;
            const bz = Math.sin(angle) * rOffset;

            const bMesh = makeMesh(`bubble_outer_head_h${hIndex}_r${rIndex}`, bubbleGeo, matBubble, false);
            bMesh.position.set(bx, yPos, bz);
            bMesh.rotation.set(0, -angle, 0);
            bMesh.rotation.x = Math.PI * 0.5;
            animGroup.add(bMesh);
        }
    }
    bubbleGeo.dispose();

    // 4. Unrolled Tail Section (if unrolledLength > 0)
    if (unrolledLength > 0.02) {
        const tailPath = [];
        const tailSegs = 12;
        const startX = L.rOuter;
        const startZ = 0;
        
        for (let s = 0; s <= tailSegs; s++) {
            const sf = s / tailSegs;
            const lengthOffset = sf * unrolledLength * S;
            // Generate a natural packaging unrolled drape curve resting on the floor
            const tx = startX + lengthOffset * 0.92;
            const tz = startZ + 0.03 * Math.sin(sf * Math.PI * 2) * S;
            // Drapes down to floor level (Y=0.002) as it unrolls
            const ty = Math.max(0.002 * S, (1.0 - sf) * (L.h * 0.3) + 0.002 * S);
            tailPath.push(new THREE.Vector3(tx, ty, tz));
        }

        // Draw top ribbon of the drape tail
        for (let hIndex = 0; hIndex < 3; hIndex++) {
            const hOffset = 0.08 * S + hIndex * (L.h * 0.35);
            const ribbonPoints = tailPath.map(p => new THREE.Vector3(p.x, p.y + hOffset, p.z));
            const tailRibbonGeo = makeTaperedTube(ribbonPoints, 0.002 * S, 12, 4, { profile: 'ribbon', aspect: 18 });
            const tailMesh = makeMesh(`bubble_unrolled_ribbon_${hIndex}`, tailRibbonGeo, matWrap, false);
            animGroup.add(tailMesh);
            tailRibbonGeo.dispose();
        }
    }

    // 5. Electronic Core Indicator Dot (Affordance and NightMode State Glow)
    const indicatorGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.h + 0.002 * S],
        [0.016 * S, L.h + 0.002 * S],
        [0.012 * S, L.h + 0.012 * S],
        [0, L.h + 0.014 * S]
    ], 10));
    const indicatorMesh = makeMesh('core_night_glow', indicatorGeo, matGlow);
    indicatorMesh.position.set(0, 0, L.rInner * 0.5);
    animGroup.add(indicatorMesh);
    indicatorGeo.dispose();

    // Sockets and Interactive Colliders
    addSocket('prop_handle', animGroup, [0, L.h * 0.5, 0], [0, 0, 0], { provides: 'prop_surface' });
    addAutoCollider(animGroup, { name: 'col_bubble_roll', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}