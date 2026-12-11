// Asset: quicksand_swirl_pool | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Description: A spiraling sand vortex signifier with counter-rotating dust rings and floating sandstone shards.

export const meta = {
    id: 'quicksand_swirl_pool',
    name: 'Quicksand Swirl Pool',
    pack: 'arid_desert',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'hazard_zone'],
    sceneTags: ['vfx', 'desert', 'sand', 'trap', 'hazard', 'vortex'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 32, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'desert_ochre', options: ['desert_ochre', 'dusty_amber', 'terracotta_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.55, step: 0.15 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasDustVortex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Quicksand Vortex', values: { colorway: 'desert_ochre', accentColor: '', radius: 1.15, shardCount: 6, hasDustVortex: true, nightMode: false } },
        compact_min: { label: 'Mini Sand Pit', values: { colorway: 'dusty_amber', accentColor: '', radius: 0.85, shardCount: 4, hasDustVortex: false, nightMode: false } },
        grand_max: { label: 'Chasm Maelstrom', values: { colorway: 'terracotta_red', accentColor: '', radius: 1.55, shardCount: 8, hasDustVortex: true, nightMode: false } },
        night_or_state: { label: 'Bioluminescent Silt', values: { colorway: 'desert_ochre', accentColor: '#00FFCC', radius: 1.25, shardCount: 6, hasDustVortex: true, nightMode: true } },
        alt_silhouette: { label: 'Amber Dust Trap', values: { colorway: 'dusty_amber', accentColor: '#FFA500', radius: 1.35, shardCount: 8, hasDustVortex: false, nightMode: false } }
    },
    relatedAssets: ['arid_desert_ruin_pillar', 'sandstone_spire_cluster', 'desert_tomb_entrance', 'dust_devil_vortex'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeFaceted, bakeConvexEdgeHighlight, makeLatheProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['desert_ochre', 'dusty_amber', 'terracotta_red'], 'desert_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.85, 1.55, 1.15);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasDustVortex = options.hasDustVortex !== undefined ? Boolean(options.hasDustVortex) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, shardCount, hasDustVortex, nightMode });

    const PALETTES = {
        desert_ochre: { ramp: ['#FFF8E7', '#EEDC82', '#C68E17', '#4E3608'], glow: '#FFF5D6', stone: '#5A4E40' },
        dusty_amber: { ramp: ['#FFF0D0', '#FFA500', '#B06500', '#3B1A00'], glow: '#FFAE19', stone: '#4D3B31' },
        terracotta_red: { ramp: ['#FFEDEB', '#D35400', '#8E1C00', '#2E0500'], glow: '#FF5E3A', stone: '#4D3636' }
    };
    const pal = PALETTES[colorway] || PALETTES.desert_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rimOuterR: radius * 1.05,
        swirlOuterR: radius * 0.95,
        swirlInnerR: radius * 0.45,
        vortexH: radius * 1.20,
        coreY: radius * 0.60
    });

    const texSandSwirl = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texDustRibbon = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texVortexFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBasin = makeMat('mat_vfx_sand_basin', 'stone_mineral', { color: '#1F1A15', roughness: 0.95, metalness: 0.02 });
    const matShards = makeMat('mat_vfx_sandstone_shards', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.05 });
    
    const matSwirlMask = makeMat('mat_vfx_swirl_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSandSwirl, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.30, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matRibbonMask = makeMat('mat_vfx_ribbon_mask', 'emissive_core', {
        color: '#FFFFFF', map: texDustRibbon, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.25, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_vfx_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVortexFlame, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.28, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.15, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.0, transparent: true, opacity: 0.32,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.50,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.50, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerMaterialEffect(matSwirlMask, { scrollUV: [0.15, 0], pulseHz: 0.8, pulseAmpRange: [0.85, 1.15] });
    registerMaterialEffect(matRibbonMask, { scrollUV: [0.45, 0], pulseHz: 1.2, pulseAmpRange: [0.80, 1.20] });
    registerMaterialEffect(matVortexMask, { scrollUV: [0, -1.5], pulseHz: 1.6, pulseAmpRange: [0.75, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.desert_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vfx_sandstone_shards) matByName.mat_vfx_sandstone_shards.color.set(p.stone);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_swirl_mask', 0.65, 1.45],
            ['mat_vfx_ribbon_mask', 0.55, 1.35],
            ['mat_vfx_vortex_mask', 0.60, 1.40],
            ['mat_vfx_core_solid', 0.85, 1.70],
            ['mat_vfx_halo_blend', 0.50, 1.25]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // Step 1: Dark Ground Basin/Pit Shadow (Provides daylight readability contrast)
    const basinGeo = makeLatheProfile([[0, 0], [L.rimOuterR * 1.05, 0], [L.rimOuterR * 1.05, 0.012], [L.swirlInnerR * 0.40, 0.012], [0, 0.008]], 24);
    const basin = markNamedPart(makeMesh('vfx_daylight_backing', basinGeo, matBasin));
    animGroup.add(basin);
    basinGeo.dispose();

    // Step 2: Main Ground Quicksand Swirl (Rotates slowly clockwise)
    const sandSwirlPivot = markNamedPart(mountPivotAtLocal('sand_swirl_pivot', animGroup, [0, 0.020, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const swirlDiscGeo = new THREE.RingGeometry(L.swirlInnerR * 0.65, L.swirlOuterR, 28);
    swirlDiscGeo.rotateX(-Math.PI * 0.5);
    const swirlDisc = makeMesh('vfx_ground_swirl_disc', swirlDiscGeo, matSwirlMask, false);
    swirlDisc.userData.allowFloat = true;
    sandSwirlPivot.add(swirlDisc);
    swirlDiscGeo.dispose();

    // Step 3: Fast-Swirling Dust Ribbon Segments (Rotates counter-clockwise with a slight vertical bob)
    const dustRibbonPivot = markNamedPart(mountPivotAtLocal('dust_ribbon_pivot', animGroup, [0, 0.12, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.95 }
    }));
    for (let a = 0; a < 3; a++) {
        const ribbonGeo = makeShockwaveRingGeo(L.swirlInnerR * 0.85, L.swirlInnerR * 1.15, 0.15, { arcDeg: 110, startDeg: a * 120, waveCount: 3 });
        const ribbonM = makeMesh(`vfx_dust_ribbon_${a + 1}`, ribbonGeo, matRibbonMask, false);
        ribbonM.userData.allowFloat = true;
        dustRibbonPivot.add(ribbonM);
        ribbonGeo.dispose();
    }

    // Step 4: Surrounding Sandstone Shards (Pushed out as outer barriers/guides)
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.12 * L.R, 0)));
    for (let i = 0; i < shardCount; i++) {
        const ang = (i / shardCount) * Math.PI * 2;
        const sh = makeMesh(`vfx_sand_shard_${i + 1}`, shardGeo, matShards);
        sh.position.set(Math.cos(ang) * L.rimOuterR * 0.88, 0.20 + (i % 2) * 0.15, Math.sin(ang) * L.rimOuterR * 0.88);
        sh.rotation.set(0.20, ang, 0.15);
        sh.userData.allowFloat = true;
        sandSwirlPivot.add(sh);
    }
    shardGeo.dispose();

    // Step 5: Hovering Volumetric Core (Bioluminescent or high-tension silt mass)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.06, 0.06] },
        idleMotion: { spinRpm: 15, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.8 }
    }));
    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(0.20 * L.R, 1));
    const shellPair = makeVolumetricShellPair('vfx_dust_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(shellPair.group);
    coreGeo.dispose();

    // Step 6: Inner Vortex Funnel (Swirling sands/dust funnel in the center)
    if (hasDustVortex) {
        const vortexGeo = makeErodedVortexGeo(0.26 * L.R, 0.72 * L.R, L.vortexH, { radialSeg: 20, heightSeg: 8, twistTurns: 1.35 });
        const vortexMesh = markNamedPart(makeMesh('vfx_sand_funnel', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, 0.03, 0);
        vortexMesh.userData.allowFloat = true;
        dustRibbonPivot.add(vortexMesh);
        vortexGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_sand_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}