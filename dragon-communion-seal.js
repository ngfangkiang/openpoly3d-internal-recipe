// Asset: dragon_communion_seal | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Style: Dragon Communion Magma Seal

export const meta = {
    id: 'dragon_communion_seal',
    name: 'Dragon Communion Magic Seal',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'night_beacon', 'customizable_colorway'],
    sceneTags: ['vfx', 'rune', 'magic', 'dragon', 'communion', 'magma', 'lava', 'elden'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 32, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'draconic_magma', options: ['draconic_magma', 'abyssal_frost', 'golden_grace'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasVolcanicVortex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Draconic Magma Seal', values: { colorway: 'draconic_magma', accentColor: '', radius: 1.0, shardCount: 6, hasVolcanicVortex: true, nightMode: false } },
        compact_min: { label: 'Faded Grace Circle', values: { colorway: 'golden_grace', accentColor: '', radius: 0.75, shardCount: 4, hasVolcanicVortex: false, nightMode: false } },
        grand_max: { label: 'Ruined Dragon Communion Maelstrom', values: { colorway: 'draconic_magma', accentColor: '', radius: 1.35, shardCount: 8, hasVolcanicVortex: true, nightMode: false } },
        night_or_state: { label: 'Night communion Surge', values: { colorway: 'draconic_magma', accentColor: '#FF5500', radius: 1.05, shardCount: 6, hasVolcanicVortex: true, nightMode: true } },
        alt_silhouette: { label: 'Abyssal Frost Rune', values: { colorway: 'abyssal_frost', accentColor: '#00E5FF', radius: 1.20, shardCount: 8, hasVolcanicVortex: false, nightMode: false } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_aegis_greatsword', 'golden_aegis_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeFaceted, bakeConvexEdgeHighlight, makeLatheProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['draconic_magma', 'abyssal_frost', 'golden_grace'], 'draconic_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasVolcanicVortex = options.hasVolcanicVortex !== undefined ? Boolean(options.hasVolcanicVortex) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, shardCount, hasVolcanicVortex, nightMode });

    const PALETTES = {
        draconic_magma: { ramp: ['#FFFFFF', '#FFCC00', '#FF3C00', '#2B0400'], glow: '#FF3C00', stone: '#2B2523' },
        abyssal_frost: { ramp: ['#FFFFFF', '#A6F5FF', '#0077FF', '#08082B'], glow: '#00D9FF', stone: '#1E232B' },
        golden_grace: { ramp: ['#FFFFFF', '#FFEFA6', '#D49B2C', '#3D2504'], glow: '#FFCA3A', stone: '#302D27' }
    };
    const pal = PALETTES[colorway] || PALETTES.draconic_magma;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        ringInnerR: radius * 0.54,
        ringOuterR: radius * 0.98,
        vortexH: radius * 1.55,
        coreY: radius * 0.76
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texMagma = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_vfx_backing', 'stone_mineral', { color: '#1A1513', roughness: 0.92, metalness: 0.05 });
    const matStone = makeMat('mat_vfx_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.10 });
    
    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_vfx_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_vfx_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texMagma, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.25, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 2.10 : 1.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.10, nightEmissive: glowHex, nightEmissiveIntensity: 2.10, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.0, transparent: true, opacity: 0.40,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, { scrollUV: [0.40, 0], pulseHz: 1.5, pulseAmpRange: [0.80, 1.25] });
    registerMaterialEffect(matVortexMask, { scrollUV: [0, -1.5], pulseHz: 2.0, pulseAmpRange: [0.75, 1.30] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.draconic_magma;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vfx_stone) matByName.mat_vfx_stone.color.set(p.stone);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_rune_mask', 0.95, 1.85],
            ['mat_vfx_glyph_mask', 0.85, 1.65],
            ['mat_vfx_vortex_mask', 0.80, 1.60],
            ['mat_vfx_core_solid', 1.10, 2.10],
            ['mat_vfx_halo_blend', 0.75, 1.45]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const backingGeo = makeLatheProfile([[0, 0], [L.ringOuterR * 1.05, 0], [L.ringOuterR * 1.05, 0.015], [L.ringInnerR * 0.45, 0.015], [0, 0.008]], 24);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.024, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerDiscGeo = new THREE.RingGeometry(L.ringInnerR * 0.70, L.ringOuterR, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.18, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.90 }
    }));
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.ringInnerR * 0.80, L.ringInnerR * 1.10, 0.15, { arcDeg: 100, startDeg: a * 120, waveCount: 4 });
        const arcM = makeMesh(`vfx_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcM.userData.allowFloat = true;
        ringInnerPivot.add(arcM);
        arcGeo.dispose();
    }

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.12 * L.R, 0)));
    for (let i = 0; i < shardCount; i++) {
        const ang = (i / shardCount) * Math.PI * 2;
        const sh = makeMesh(`vfx_communion_magma_stone_${i + 1}`, shardGeo, matStone);
        sh.position.set(Math.cos(ang) * L.ringOuterR * 0.88, 0.24 + (i % 2) * 0.15, Math.sin(ang) * L.ringOuterR * 0.88);
        sh.rotation.set(0.20, ang, 0.15);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
    }
    shardGeo.dispose();

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.06, 0.06] },
        idleMotion: { spinRpm: 15, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 1.0 }
    }));
    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(0.25 * L.R, 1));
    const shellPair = makeVolumetricShellPair('vfx_magma_eye_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.75 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(shellPair.group);
    orbGeo.dispose();

    const lightningA = new THREE.Vector3(0, 0, 0);
    const lightningB = new THREE.Vector3(0, -L.coreY, 0);
    const lightningGeo = makeLightningBoltGeo(lightningA, lightningB, { segments: 8, jaggedness: 0.12, radius: 0.012, branches: 2 });
    const lightningM = makeMesh('vfx_dragon_lightning', lightningGeo, matCoreSolid, false);
    lightningM.userData.allowFloat = true;
    floatPivot.add(lightningM);
    lightningGeo.dispose();

    if (hasVolcanicVortex) {
        const vortexGeo = makeErodedVortexGeo(0.25 * L.R, 0.70 * L.R, L.vortexH, { radialSeg: 24, heightSeg: 12, twistTurns: 1.45 });
        const vortexMesh = markNamedPart(makeMesh('vfx_magma_vortex', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, 0.05, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_vfx_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}