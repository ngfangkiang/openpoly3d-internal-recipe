// Asset: military_oil_barrel | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama

export const meta = {
    id: 'military_oil_barrel',
    name: 'Military Oil Barrel',
    pack: 'military_tactics',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['destructible', 'explosive', 'obstacle', 'prop'],
    sceneTags: ['military', 'barrel', 'hazard', 'toxic', 'tactical', 'fortification', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        hazardType: { type: 'select', group: 'style', default: 'flammable', options: ['flammable', 'toxic', 'radioactive', 'corrosive'] },
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'hazard_yellow', 'navy_grey'] },
        barrelHeight: { type: 'number', group: 'proportion', default: 0.85, min: 0.70, max: 1.05, step: 0.05 },
        bellySwell: { type: 'number', group: 'proportion', default: 0.03, min: 0.0, max: 0.06, step: 0.01 },
        hasLeakVfx: { type: 'boolean', group: 'structure', default: false },
        reinforcedBands: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Fuel Barrel', values: { hazardType: 'flammable', colorway: 'olive_drab', barrelHeight: 0.85, bellySwell: 0.03, hasLeakVfx: false, reinforcedBands: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Chemical Can', values: { hazardType: 'corrosive', colorway: 'navy_grey', barrelHeight: 0.70, bellySwell: 0.0, hasLeakVfx: false, reinforcedBands: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Reinforced Fuel Storage', values: { hazardType: 'flammable', colorway: 'desert_tan', barrelHeight: 1.05, bellySwell: 0.05, hasLeakVfx: false, reinforcedBands: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Glowing Biohazard Drum', values: { hazardType: 'toxic', colorway: 'hazard_yellow', barrelHeight: 0.85, bellySwell: 0.03, hasLeakVfx: true, reinforcedBands: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Radioactive Waste Pod', values: { hazardType: 'radioactive', colorway: 'hazard_yellow', barrelHeight: 0.90, bellySwell: 0.02, hasLeakVfx: true, reinforcedBands: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['military_fuel_tanker_truck', 'reinforced_sandbag_fort', 'tactical_barricade_wall', 'glowing_plasma_canister'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset,
        makeCanvasDecal, mountSurfaceDecal, registerMaterialEffect
    } = K;

    // Parse options with proper defaults
    const hazardType = pick(options.hazardType, ['flammable', 'toxic', 'radioactive', 'corrosive'], 'flammable');
    const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'hazard_yellow', 'navy_grey'], 'olive_drab');
    const H_raw = clamp(options.barrelHeight, 0.70, 1.05, 0.85);
    const swell = clamp(options.bellySwell, 0.0, 0.06, 0.03);
    const hasLeakVfx = options.hasLeakVfx !== undefined ? Boolean(options.hasLeakVfx) : false;
    const reinforcedBands = options.reinforcedBands !== undefined ? Boolean(options.reinforcedBands) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ hazardType, colorway, barrelHeight: H_raw, bellySwell: swell, hasLeakVfx, reinforcedBands, nightMode, scale: S });

    // Palette Definition matching the Chibi Vinyl Military/Hazard aesthetics
    const COLOR_PALETTES = {
        olive_drab: '#3B4436',     // Matte tactical military green
        desert_tan: '#C2B280',     // Desert camouflage tan
        hazard_yellow: '#E5A93C',  // Rich industrial hazard yellow
        navy_grey: '#4E5764'       // Dark naval fleet grey
    };

    const HAZARD_PALETTES = {
        flammable: { label: 'FLAMMABLE', symbol: '🔥', glow: '#FF3B6B', decalBg: '#C93B4B' },
        toxic: { label: 'TOXIC', symbol: '☠️', glow: '#00E5FF', decalBg: '#2E6F40' },
        radioactive: { label: 'RADIOACTIVE', symbol: '☢️', glow: '#56A846', decalBg: '#D4A24C' },
        corrosive: { label: 'CORROSIVE', symbol: '🧪', glow: '#FF9E2C', decalBg: '#2F6FD6' }
    };

    const baseColor = COLOR_PALETTES[colorway] || COLOR_PALETTES.olive_drab;
    const haz = HAZARD_PALETTES[hazardType] || HAZARD_PALETTES.flammable;

    // Rigid dimensions layout
    const L = strictLayout({
        S,
        rCap: 0.28 * S,
        rSwell: (0.28 + swell) * S,
        barrelH: H_raw * S,
        rimT: 0.016 * S,
        rimH: 0.024 * S
    });

    // Semantic Materials
    const matBarrel = makeMat('mat_barrel_body', 'primary_surface', {
        color: baseColor,
        roughness: 0.45,
        metalness: 0.12,
        microTexture: true,
        microKind: 'panel_lines'
    });

    const matMetallicTrim = makeMat('mat_barrel_rims', 'metal_hardware', {
        color: '#4A5059',
        roughness: 0.28,
        metalness: 0.58,
        hdrMetalness: 0.88
    });

    const matVfxGlow = makeMat('mat_barrel_glow', 'emissive_core', {
        color: haz.glow,
        roughness: 0.15,
        metalness: 0.1,
        emissive: haz.glow,
        emissiveIntensity: nightMode ? 1.6 : 0.2,
        dayEmissive: haz.glow,
        dayEmissiveIntensity: 0.2,
        nightEmissive: haz.glow,
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true,
        transparent: true,
        opacity: 0.9
    });

    // Style updates for dynamic property reloading
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const primaryHex = COLOR_PALETTES[applied.colorway] || COLOR_PALETTES.olive_drab;
        const hazInfo = HAZARD_PALETTES[applied.hazardType] || HAZARD_PALETTES.flammable;

        if (matByName.mat_barrel_body) {
            matByName.mat_barrel_body.color.set(primaryHex);
        }
        if (matByName.mat_barrel_glow) {
            matByName.mat_barrel_glow.color.set(hazInfo.glow);
            setDayEmissive(matByName.mat_barrel_glow, hazInfo.glow, 0.2);
            setNightEmissive(matByName.mat_barrel_glow, hazInfo.glow, 1.6);
        }
    });

    // 1. Primary Geometry: Sculpting the tapered / swelled oil barrel body
    // Lathe profile ensures G2 rounded aesthetic with rounded ridges
    const bodyPoints = [
        [0, 0], // Bottom-center cap close
        [L.rCap * 0.95, 0],
        [L.rCap, L.rimH], // Outer bottom rim
        [L.rCap * 0.98, L.rimH * 1.5]
    ];

    // Middle segment with swelling
    const segments = 10;
    for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const y = L.rimH * 1.5 + t * (L.barrelH - L.rimH * 3.0);
        // Swell expansion calculation
        const factor = Math.sin(t * Math.PI);
        const radius = L.rCap + (L.rSwell - L.rCap) * factor;
        bodyPoints.push([radius, y]);
    }

    bodyPoints.push(
        [L.rCap * 0.98, L.barrelH - L.rimH * 1.5],
        [L.rCap, L.barrelH - L.rimH], // Top outer rim edge
        [L.rCap * 0.95, L.barrelH],
        [0, L.barrelH] // Top cap center close
    );

    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(bodyPoints, 24));
    const barrelMesh = makeMesh('barrel_hull', barrelGeo, matBarrel);
    animGroup.add(markNamedPart(barrelMesh));
    barrelGeo.dispose();

    // 2. Secondary Geometry: Heavy reinforced bands (Chibi 1.5x hardware proportions)
    if (reinforcedBands) {
        // Lower Rib Band
        const lowerRibY = L.barrelH * 0.32;
        const rLower = L.rCap + (L.rSwell - L.rCap) * Math.sin(0.32 * Math.PI) + 0.008 * S;
        const lowerRibGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rLower * 0.98, lowerRibY - 0.016 * S],
            [rLower + 0.012 * S, lowerRibY - 0.008 * S],
            [rLower + 0.012 * S, lowerRibY + 0.008 * S],
            [rLower * 0.98, lowerRibY + 0.016 * S]
        ], 20));
        animGroup.add(makeMesh('barrel_rib_lower', lowerRibGeo, matMetallicTrim));
        lowerRibGeo.dispose();

        // Upper Rib Band
        const upperRibY = L.barrelH * 0.68;
        const rUpper = L.rCap + (L.rSwell - L.rCap) * Math.sin(0.68 * Math.PI) + 0.008 * S;
        const upperRibGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rUpper * 0.98, upperRibY - 0.016 * S],
            [rUpper + 0.012 * S, upperRibY - 0.008 * S],
            [rUpper + 0.012 * S, upperRibY + 0.008 * S],
            [rUpper * 0.98, upperRibY + 0.016 * S]
        ], 20));
        animGroup.add(makeMesh('barrel_rib_upper', upperRibGeo, matMetallicTrim));
        upperRibGeo.dispose();
    }

    // Top Rim Collar (Dram Lip reinforcement)
    const topCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCap * 0.92, L.barrelH - L.rimH],
        [L.rCap + 0.01 * S, L.barrelH - L.rimH + 0.004 * S],
        [L.rCap + 0.01 * S, L.barrelH + 0.004 * S],
        [L.rCap * 0.90, L.barrelH + 0.008 * S],
        [L.rCap * 0.88, L.barrelH - 0.004 * S]
    ], 24));
    animGroup.add(makeMesh('barrel_top_collar', topCollarGeo, matMetallicTrim));
    topCollarGeo.dispose();

    // Bottom Rim Collar
    const botCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCap * 0.92, L.rimH],
        [L.rCap + 0.01 * S, L.rimH - 0.004 * S],
        [L.rCap + 0.01 * S, -0.004 * S],
        [L.rCap * 0.90, -0.008 * S],
        [L.rCap * 0.88, 0.004 * S]
    ], 24));
    animGroup.add(makeMesh('barrel_bottom_collar', botCollarGeo, matMetallicTrim));
    botCollarGeo.dispose();

    // 3. Tertiary Detail: Realistic Barrel Cap (Bung Hole plug)
    const capPivot = L.rCap * 0.52;
    const bungCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.barrelH],
        [0.024 * S, L.barrelH],
        [0.028 * S, L.barrelH + 0.012 * S],
        [0.022 * S, L.barrelH + 0.016 * S],
        [0.0, L.barrelH + 0.016 * S]
    ], 12));
    const bungCapMesh = makeMesh('barrel_bung_cap', bungCapGeo, matMetallicTrim);
    bungCapMesh.position.set(capPivot, 0, 0);
    animGroup.add(bungCapMesh);
    bungCapGeo.dispose();

    // 4. Decals: Industrial Warning/Hazard Labels using 2D Canvas Decal
    const decalMat = makeCanvasDecal('hazard_label', (ctx, w, h) => {
        // High contrast yellow/orange/red tactical backings
        ctx.fillStyle = haz.decalBg;
        ctx.fillRect(0, 0, w, h);

        // Warning Border
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 14;
        ctx.strokeRect(15, 15, w - 30, h - 30);

        // Hazard symbol render
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 84px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(haz.symbol, w * 0.5, h * 0.35, w - 40);

        // Warning Text with strict boundary control
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '900 48px sans-serif';
        ctx.fillText(haz.label, w * 0.5, h * 0.72, w - 60);
    }, {
        width: 256,
        height: 256,
        roughness: 0.35,
        metalness: 0.0,
        transparent: false
    });

    // Mount warning sign onto the swelled belly front face (+Z)
    const midRadius = L.rCap + (L.rSwell - L.rCap) * Math.sin(0.5 * Math.PI);
    const decalMesh = mountSurfaceDecal('hazard_decal', barrelMesh, decalMat, [0.26 * S, 0.26 * S], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.005,
        offsetUV: [0, L.barrelH * 0.5]
    });
    if (decalMesh) animGroup.add(decalMesh);

    // 5. Structure Mode: Toxic leaking puddles & radioactive drip effect
    if (hasLeakVfx) {
        // Small organic leak flow running down from a realistic hole
        const leakPoints = [];
        const leakH = L.barrelH * 0.45;
        const leakRadius = L.rCap + (L.rSwell - L.rCap) * Math.sin(0.45 * Math.PI);
        const startRad = 0.28 * Math.PI; // Side offset leak
        const cosR = Math.cos(startRad);
        const sinR = Math.sin(startRad);

        // Compute flow points adhering to outer skin
        for (let j = 0; j <= 8; j++) {
            const ratio = j / 8;
            const currentY = leakH * (1.0 - ratio);
            const factor = Math.sin((currentY / L.barrelH) * Math.PI);
            const currentR = L.rCap + (L.rSwell - L.rCap) * factor + 0.005 * S;
            // Introduce slight organic wiggle path
            const wiggle = 0.02 * Math.sin(ratio * 5.0) * S;
            leakPoints.push([
                cosR * currentR + wiggle * -sinR,
                currentY,
                sinR * currentR + wiggle * cosR
            ]);
        }

        const leakGeo = makeTaperedTube(leakPoints, [0.012 * S, 0.008 * S, 0.005 * S], 14, 8, {
            profile: 'round',
            vfxFadeEnds: true
        });
        animGroup.add(makeMesh('leak_vfx_drip', leakGeo, matVfxGlow, false));
        leakGeo.dispose();

        // Floor puddle underneath the leak
        const puddlePoints = [];
        for (let a = 0; a <= 12; a++) {
            const rad = (a / 12) * Math.PI * 2.0;
            // Generate organic blob silhouette
            const rOffset = 0.03 * Math.sin(rad * 4.0) * S + 0.08 * S;
            puddlePoints.push([
                Math.cos(rad) * rOffset,
                Math.sin(rad) * rOffset
            ]);
        }
        const puddleGeo = bakeConvexEdgeHighlight(makeLatheProfile(puddlePoints, 16));
        const puddleMesh = makeMesh('leak_vfx_puddle', puddleGeo, matVfxGlow, false);
        puddleMesh.position.set(cosR * (L.rCap + 0.05 * S), 0.001 * S, sinR * (L.rCap + 0.05 * S));
        animGroup.add(puddleMesh);
        puddleGeo.dispose();
    }

    // Interactive Sockets & Autocollider
    addSocket('cargo_sling_hook', animGroup, [0, L.barrelH, 0], [0, 0, 0], { provides: 'prop_attachment' });
    addAutoCollider(animGroup, { name: 'col_barrel_body', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop' });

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