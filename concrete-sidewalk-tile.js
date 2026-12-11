// Asset: concrete_sidewalk_tile | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Description: A modular, highly-detailed concrete sidewalk tile with micro-texture, expansion joints, 
// surface wear options, and adjustable drainage grates. Perfectly designed for urban diorama environments.

export const meta = {
    id: 'concrete_sidewalk_tile',
    name: 'Concrete Sidewalk Tile',
    pack: 'city_pack',
    archetype: 'hex_tile', // Fits perfectly in the square/tile-grid class of strategy structures
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'urban_path', 'road_structure'],
    sceneTags: ['concrete', 'sidewalk', 'tile', 'urban', 'modern', 'modular', 'city'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'city_gray', options: ['city_gray', 'aged_ochre', 'industrial_dark'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        wearSeverity: { type: 'number', group: 'structure', default: 2, min: 1, max: 4, step: 1 },
        hasDrainageGrate: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Modern City Walkway', values: { colorway: 'city_gray', accentColor: '', elevationLevel: 1, wearSeverity: 2, hasDrainageGrate: true, nightMode: false } },
        compact_min: { label: 'Clean Suburb Slab', values: { colorway: 'city_gray', accentColor: '', elevationLevel: 1, wearSeverity: 1, hasDrainageGrate: false, nightMode: false } },
        grand_max: { label: 'Raised Plaza Walkway', values: { colorway: 'aged_ochre', accentColor: '', elevationLevel: 3, wearSeverity: 3, hasDrainageGrate: true, nightMode: false } },
        night_or_state: { label: 'Damp Rainy Street', values: { colorway: 'industrial_dark', accentColor: '#00E5FF', elevationLevel: 2, wearSeverity: 4, hasDrainageGrate: true, nightMode: true } },
        alt_silhouette: { label: 'Broken Industrial Edge', values: { colorway: 'industrial_dark', accentColor: '#FF9E2C', elevationLevel: 2, wearSeverity: 4, hasDrainageGrate: false, nightMode: false } }
    },
    relatedAssets: ['golden_medieval_tavern', 'golden_dungeon_arch_wall', 'golden_vinyl_ranger', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['city_gray', 'aged_ochre', 'industrial_dark'], 'city_gray');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 3, 1);
    const wearSeverity = clampInt(options.wearSeverity, 1, 4, 2);
    const hasDrainageGrate = options.hasDrainageGrate !== undefined ? Boolean(options.hasDrainageGrate) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, wearSeverity, hasDrainageGrate, nightMode });

    const PALETTES = {
        city_gray: { baseConcrete: '#9E9E9E', underBed: '#424242', metallic: '#607D8B', debris: '#78909C', glow: '#00E5FF' },
        aged_ochre: { baseConcrete: '#BCAAA4', underBed: '#3E2723', metallic: '#5D4037', debris: '#8D6E63', glow: '#FF9E2C' },
        industrial_dark: { baseConcrete: '#455A64', underBed: '#212121', metallic: '#37474F', debris: '#263238', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.city_gray;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.12;
    const topY = (elevationLevel - 1) * tierH;
    const L = strictLayout({ R: 1.0, skirtDepth: 0.40, tierH, topY });

    // Materials
    const matConcrete = makeMat('mat_concrete_surface', 'stone_mineral', {
        color: pal.baseConcrete,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone'
    });

    const matUnderbed = makeMat('mat_underbed_skirt', 'stone_mineral', {
        color: pal.underBed,
        roughness: 0.92,
        metalness: 0.04
    });

    const matMetallic = makeMat('mat_sidewalk_metal', 'metal_hardware', {
        color: pal.metallic,
        roughness: 0.28,
        metalness: 0.58
    });

    const matDebris = makeMat('mat_sidewalk_debris', 'stone_mineral', {
        color: pal.debris,
        roughness: 0.90,
        metalness: 0.02
    });

    const matDrainGlow = makeMat('mat_drain_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.15,
        metalness: 0.35,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.40 : 0.20,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.city_gray;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_concrete_surface) matByName.mat_concrete_surface.color.set(p.baseConcrete);
        if (matByName.mat_underbed_skirt) matByName.mat_underbed_skirt.color.set(p.underBed);
        if (matByName.mat_sidewalk_metal) matByName.mat_sidewalk_metal.color.set(p.metallic);
        if (matByName.mat_sidewalk_debris) matByName.mat_sidewalk_debris.color.set(p.debris);
        if (matByName.mat_drain_glow) {
            matByName.mat_drain_glow.color.set(g);
            setDayEmissive(matByName.mat_drain_glow, g, 0.20);
            setNightEmissive(matByName.mat_drain_glow, g, 1.40);
        }
    });

    // Helper to generate precise Pointy-Top hexagonal coordinates
    const makeHexPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3) + Math.PI / 6;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    // Sub-Bedrock/Underbed Foundation
    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 1 });
    const skirtMesh = markNamedPart(makeMesh('sidewalk_underbed_foundation', skirtGeo, matUnderbed));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    // Primary Concrete Sidewalk Cap
    const capGeo = makeBeveledExtrude(makeHexPts(L.R * 0.992), 0.08, 0.008, { axis: 'y', bevelSegments: 1 });
    const capMesh = markNamedPart(makeMesh('sidewalk_concrete_cap', capGeo, matConcrete));
    capMesh.position.set(0, -0.038, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    // Elevated Steps / Terraces for High-elevation plazas
    for (let lv = 1; lv < elevationLevel; lv++) {
        const rTier = L.R * (0.84 - (lv - 1) * 0.16);
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), L.tierH + 0.02, 0.008, { axis: 'y', bevelSegments: 1 }));
        const tMesh = markNamedPart(makeMesh(`sidewalk_step_terrace_${lv}`, tGeo, matConcrete));
        tMesh.position.set(0, (lv - 0.5) * L.tierH, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    // Secondary Details: expansion joints / pavement lines cut across the top surface
    const crackGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.BoxGeometry(0.012, 0.01, 1.60)));
    for (let j = 0; j < 3; j++) {
        const lineMesh = makeMesh(`expansion_joint_cut_${j + 1}`, crackGeo, matUnderbed);
        const ang = j * (Math.PI / 3);
        lineMesh.position.set(0, L.topY + 0.004, 0);
        lineMesh.rotation.y = ang;
        animGroup.add(lineMesh);
    }
    crackGeo.dispose();

    // Tertiary Details: Concrete wear, chipped corners, and loose rubble blocks based on wearSeverity
    if (wearSeverity >= 2) {
        const chipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.045, 0)));
        const rubbleCount = wearSeverity * 2;
        for (let i = 0; i < rubbleCount; i++) {
            const ang = (i / rubbleCount) * Math.PI * 2 + (rand() * 0.2);
            const dist = 0.40 + (i % 2) * 0.25;
            const cx = Math.cos(ang) * dist;
            const cz = Math.sin(ang) * dist;

            const rMesh = makeMesh(`concrete_rubble_chip_${i + 1}`, chipGeo, matDebris);
            rMesh.position.set(cx, L.topY + 0.01, cz);
            rMesh.scale.set(0.9 + rand() * 0.4, 0.5 + rand() * 0.3, 0.9 + rand() * 0.4);
            rMesh.rotation.set(rand() * 0.5, rand() * Math.PI, rand() * 0.5);
            animGroup.add(rMesh);
        }
        chipGeo.dispose();
    }

    // Interactive Drainage Grate
    if (hasDrainageGrate) {
        // Drainage cover frame
        const grateFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(0.28), 0.02, 0.004, { axis: 'y', bevelSegments: 1 }));
        const frameMesh = makeMesh('drainage_grate_rim', grateFrameGeo, matMetallic);
        frameMesh.position.set(0, L.topY + 0.005, 0);
        animGroup.add(frameMesh);
        grateFrameGeo.dispose();

        // Drainage bar grates
        const barGeo = bakeConvexEdgeHighlight(new THREE.BoxGeometry(0.012, 0.012, 0.34));
        for (let b = -4; b <= 4; b++) {
            if (b === 0) continue; // Skip center line
            const barMesh = makeMesh(`drainage_grate_bar_${b + 4}`, barGeo, matMetallic);
            barMesh.position.set(b * 0.04, L.topY + 0.008, 0);
            barMesh.rotation.y = Math.PI / 6;
            animGroup.add(barMesh);
        }
        barGeo.dispose();

        // Emissive light core showing under the drain (VFX Signifier element)
        const coreGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.22, 0.22, 0.015, 8));
        const coreMesh = makeMesh('drain_glowing_subsurface', coreGeo, matDrainGlow, false);
        coreMesh.position.set(0, L.topY - 0.01, 0);
        animGroup.add(coreMesh);
        coreGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'street_furniture_prop', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_concrete_sidewalk_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}