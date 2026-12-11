// Asset: pumice_porous_rock | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Description: A lightweight, highly vesicular volcanic rock with a chiseled, highly porous structure and deep warm magma glowing veins inside its cavities.

export const meta = {
    id: 'pumice_porous_rock',
    name: 'Pumice Porous Rock',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_scatter', 'destructible_obstacle', 'climbable_surface'],
    sceneTags: ['rock', 'pumice', 'volcanic', 'lava', 'stone', 'scatter', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ash_amber', options: ['ash_amber', 'obsidian_crimson', 'basalt_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rockScaleX: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        porosityRatio: { type: 'number', group: 'structure', default: 0.75, min: 0.40, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Scoria Ash Pumice', values: { colorway: 'ash_amber', accentColor: '', rockScaleX: 1.0, porosityRatio: 0.75, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pebble Scoria', values: { colorway: 'ash_amber', accentColor: '', rockScaleX: 0.8, porosityRatio: 0.45, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Colossal Volcanic Crag', values: { colorway: 'obsidian_crimson', accentColor: '', rockScaleX: 1.25, porosityRatio: 0.95, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Magma Vent', values: { colorway: 'ash_amber', accentColor: '#FF5E00', rockScaleX: 1.0, porosityRatio: 0.80, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Void Basalt Block', values: { colorway: 'basalt_violet', accentColor: '#BF5CFF', rockScaleX: 1.15, porosityRatio: 0.55, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_arcane_vortex_rune', 'stylized_treasure_chest', 'golden_dungeon_arch_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeImplicitBlob, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ash_amber', 'obsidian_crimson', 'basalt_violet'], 'ash_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rockScaleX = clamp(options.rockScaleX, 0.75, 1.35, 1.0);
    const porosityRatio = clamp(options.porosityRatio, 0.40, 1.0, 0.75);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ colorway, accentColor, rockScaleX, porosityRatio, nightMode, scale: S });

    const PALETTES = {
        ash_amber: { stone: '#8A8279', trim: '#5C544C', core: '#FF7C24', glow: '#FF8F2B' },
        obsidian_crimson: { stone: '#36343F', trim: '#1E1B24', core: '#E63030', glow: '#FF3C3C' },
        basalt_violet: { stone: '#4A485A', trim: '#2E2B3D', core: '#9837FF', glow: '#B560FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ash_amber;
    const coreHex = resolveHex(accentColor, pal.core);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.8 * rockScaleX * S,
        baseH: 1.6 * S,
        baseD: 1.6 * S
    });

    const matStone = makeMat('mat_pumice_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.90,
        metalness: 0.05,
        microKind: 'stone',
        aoBottom: 0.52
    });

    const matMagma = makeMat('mat_pumice_magma', 'emissive_core', {
        color: coreHex,
        roughness: 0.22,
        metalness: 0.15,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 2.50 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 2.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ash_amber;
        const c = rHex(applied.accentColor, p.core);
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pumice_stone) {
            matByName.mat_pumice_stone.color.set(p.stone);
        }
        if (matByName.mat_pumice_magma) {
            matByName.mat_pumice_magma.color.set(c);
            setDayEmissive(matByName.mat_pumice_magma, g, 0.45);
            setNightEmissive(matByName.mat_pumice_magma, g, 2.50);
        }
    });

    // --- Build Vesicular / Porous Rock Body using Implicit Blobs (SDF marching) ---
    const primitives = [
        // Base main massing capsules
        { op: 'add', pos: [0, 0.45 * L.S, 0], r: [0.72 * rockScaleX * L.S, 0.55 * L.S, 0.72 * L.S] },
        { op: 'add', pos: [0.36 * rockScaleX * L.S, 0.90 * L.S, 0.18 * L.S], r: [0.54 * rockScaleX * L.S, 0.45 * L.S, 0.54 * L.S] },
        { op: 'add', pos: [-0.45 * rockScaleX * L.S, 0.72 * L.S, -0.18 * L.S], r: [0.45 * rockScaleX * L.S, 0.40 * L.S, 0.45 * L.S] },
        { op: 'add', pos: [-0.18 * rockScaleX * L.S, 1.18 * L.S, 0.09 * L.S], r: [0.36 * rockScaleX * L.S, 0.32 * L.S, 0.36 * L.S] }
    ];

    // Vesicular cavities (carved spheres). Density controlled by porosityRatio parameter
    const basePores = [
        // Large hollow chambers exposing inner glowing core
        { pos: [0, 0.45 * L.S, 0.62 * L.S], r: 0.32 * L.S },
        { pos: [-0.45 * rockScaleX * L.S, 0.72 * L.S, 0.36 * L.S], r: 0.26 * L.S },
        { pos: [0.45 * rockScaleX * L.S, 0.64 * L.S, -0.36 * L.S], r: 0.28 * L.S },
        { pos: [0.18 * rockScaleX * L.S, 1.18 * L.S, 0.26 * L.S], r: 0.22 * L.S },
        { pos: [-0.26 * rockScaleX * L.S, 1.08 * L.S, -0.36 * L.S], r: 0.20 * L.S },
        // Secondary vesicular holes
        { pos: [-0.62 * rockScaleX * L.S, 0.36 * L.S, -0.18 * L.S], r: 0.18 * L.S },
        { pos: [0.62 * rockScaleX * L.S, 0.45 * L.S, 0.26 * L.S], r: 0.20 * L.S },
        { pos: [0, 1.35 * L.S, -0.18 * L.S], r: 0.16 * L.S },
        { pos: [0.36 * rockScaleX * L.S, 0.90 * L.S, 0.54 * L.S], r: 0.15 * L.S }
    ];

    const activePoresCount = Math.floor(basePores.length * porosityRatio);
    for (let i = 0; i < activePoresCount; i++) {
        primitives.push({
            op: 'sub',
            pos: basePores[i].pos,
            r: basePores[i].r
        });
    }

    // Build the outer chiseled stone shell
    const rawRockGeo = makeImplicitBlob(primitives, {
        resolution: 42,
        blend: 0.18,
        noiseAmp: 0.035 * L.S,
        noiseFreq: 3.4
    });
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRockGeo));
    rawRockGeo.dispose();

    const rockMesh = markNamedPart(makeMesh('pumice_stone_outer', rockGeo, matStone));
    // Embed rock slightly into floor plinth level
    rockMesh.position.set(0, -0.04 * L.S, 0);
    animGroup.add(rockMesh);

    // --- Inner Glowing Magma Core (visible through chiseled pores/cavities) ---
    const magmaPrimitives = [
        { op: 'add', pos: [0, 0.45 * L.S, 0], r: [0.65 * rockScaleX * L.S, 0.48 * L.S, 0.65 * L.S] },
        { op: 'add', pos: [0.32 * rockScaleX * L.S, 0.82 * L.S, 0.15 * L.S], r: [0.46 * rockScaleX * L.S, 0.38 * L.S, 0.46 * L.S] },
        { op: 'add', pos: [-0.38 * rockScaleX * L.S, 0.65 * L.S, -0.15 * L.S], r: [0.38 * rockScaleX * L.S, 0.34 * L.S, 0.38 * L.S] }
    ];
    // Slightly smaller glowing body to sit inside carved craters
    const rawMagmaGeo = makeImplicitBlob(magmaPrimitives, {
        resolution: 32,
        blend: 0.22,
        noiseAmp: 0.02 * L.S,
        noiseFreq: 4.5
    });
    const magmaGeo = makeFaceted(rawMagmaGeo);
    rawMagmaGeo.dispose();

    const magmaMesh = markNamedPart(makeMesh('pumice_magma_inner', magmaGeo, matMagma, false));
    magmaMesh.position.set(0, -0.04 * L.S, 0);
    animGroup.add(magmaMesh);

    // --- Add Volcanic Rock Crystals/Basalt Spire Accents for Asymmetry ---
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.18 * L.S, 0.54 * L.S, 5)));
    for (const [ci, cx, cy, cz, rx, ry, rz] of [
        [1, -0.54 * rockScaleX * L.S, 0.18 * L.S, 0.54 * L.S, 0.25, 0.45, -0.22],
        [2, 0.62 * rockScaleX * L.S, 0.24 * L.S, -0.45 * L.S, -0.15, -0.32, 0.18]
    ]) {
        const crystal = makeMesh(`pumice_basalt_spire_${ci}`, crystalGeo, matStone);
        crystal.position.set(cx, cy, cz);
        crystal.rotation.set(rx, ry, rz);
        animGroup.add(crystal);
    }
    crystalGeo.dispose();

    // Sockets & Colliders conforming to static diorama environment rules
    addSocket('rock_summit', animGroup, [0, L.baseH * 0.96, 0], [0, 0, 0], { accepts: ['prop_small', 'character_npc'] });
    addAutoCollider(animGroup, { name: 'col_pumice_rock', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}