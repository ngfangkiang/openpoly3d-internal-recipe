// Asset: glowing_floor_message_rune | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Description: An ancient magical ground rune projection representing a tactical floor warning or glowing messenger seal.
// Features a dark slate protective bezel base, spinning runic rings, a floating message prism core, and vertical light-wisps.

export const meta = {
    id: 'glowing_floor_message_rune',
    name: 'Glowing Floor Message Rune',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.20, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'night_beacon', 'signifier'],
    sceneTags: ['vfx', 'rune', 'magic', 'glowing', 'sign', 'floor', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 32, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'magic_magenta', options: ['magic_magenta', 'arcane_cyan', 'warm_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.30, step: 0.10 },
        shardCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasVortexShell: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Runic Messenger Seal', values: { colorway: 'magic_magenta', accentColor: '', radius: 1.0, shardCount: 5, hasVortexShell: true, nightMode: false } },
        compact_min: { label: 'Compact Floor Beacon', values: { colorway: 'arcane_cyan', accentColor: '', radius: 0.80, shardCount: 3, hasVortexShell: false, nightMode: false } },
        grand_max: { label: 'Ancient Royal Seal', values: { colorway: 'warm_amber', accentColor: '', radius: 1.30, shardCount: 7, hasVortexShell: true, nightMode: false } },
        night_or_state: { label: 'Night Astral Pulse', values: { colorway: 'magic_magenta', accentColor: '#FF3B6B', radius: 1.05, shardCount: 5, hasVortexShell: true, nightMode: true } },
        alt_silhouette: { label: 'Amber Beacon Beacon', values: { colorway: 'warm_amber', accentColor: '#FF9E2C', radius: 1.15, shardCount: 5, hasVortexShell: false, nightMode: false } }
    },
    relatedAssets: ['golden_arcane_vortex_rune', 'stylized_treasure_chest', 'golden_aegis_greatsword', 'golden_aegis_wings'],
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

    const colorway = pick(options.colorway, ['magic_magenta', 'arcane_cyan', 'warm_amber'], 'magic_magenta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.80, 1.30, 1.0);
    const shardCount = clampInt(options.shardCount, 3, 7, 5);
    const hasVortexShell = options.hasVortexShell !== undefined ? Boolean(options.hasVortexShell) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, shardCount, hasVortexShell, nightMode });

    const PALETTES = {
        magic_magenta: { ramp: ['#FFFFFF', '#FF8AD8', '#FF3B6B', '#4D081F'], glow: '#FF3B6B', stone: '#3C2B35' },
        arcane_cyan: { ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#1A0B4E'], glow: '#00E5FF', stone: '#2B3540' },
        warm_amber: { ramp: ['#FFFFFF', '#FFE066', '#FF9E2C', '#592000'], glow: '#FF9E2C', stone: '#3E342B' }
    };
    const pal = PALETTES[colorway] || PALETTES.magic_magenta;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        ringInnerR: radius * 0.52,
        ringOuterR: radius * 0.94,
        vortexH: radius * 1.30,
        coreY: radius * 0.68
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_vfx_backing', 'stone_mineral', { color: '#12161A', roughness: 0.92, metalness: 0.04 });
    const matStone = makeMat('mat_vfx_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.06 });
    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_vfx_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_vfx_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlame, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.24, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.90 : 1.00,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.00, nightEmissive: glowHex, nightEmissiveIntensity: 1.90, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.70,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.70, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, { scrollUV: [0.32, 0], pulseHz: 1.3, pulseAmpRange: [0.78, 1.28] });
    registerMaterialEffect(matVortexMask, { scrollUV: [0, -1.1], pulseHz: 1.7, pulseAmpRange: [0.72, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.magic_magenta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vfx_stone) matByName.mat_vfx_stone.color.set(p.stone);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_rune_mask', 0.90, 1.70],
            ['mat_vfx_glyph_mask', 0.80, 1.60],
            ['mat_vfx_vortex_mask', 0.75, 1.50],
            ['mat_vfx_core_solid', 1.00, 1.90],
            ['mat_vfx_halo_blend', 0.70, 1.40]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // Outer Dark Slate Bezel / Shadow Backing for Contrast
    const backingGeo = makeLatheProfile([[0, 0], [L.ringOuterR * 1.05, 0], [L.ringOuterR * 1.05, 0.012], [L.ringInnerR * 0.48, 0.012], [0, 0.008]], 24);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    // Outer spinning runic glyph band
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.020, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerDiscGeo = new THREE.RingGeometry(L.ringInnerR * 0.75, L.ringOuterR, 28);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    // Inner counter-rotating ring carrying message indicators
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.12, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.8 }
    }));
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.ringInnerR * 0.80, L.ringInnerR * 1.05, 0.10, { arcDeg: 100, startDeg: a * 120, waveCount: 3 });
        const arcM = makeMesh(`vfx_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcM.userData.allowFloat = true;
        ringInnerPivot.add(arcM);
        arcGeo.dispose();
    }

    // Floating message shards (ancient signifier obelisks around the rune)
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.10 * L.R, 0)));
    for (let i = 0; i < shardCount; i++) {
        const ang = (i / shardCount) * Math.PI * 2;
        const sh = makeMesh(`vfx_message_shard_${i + 1}`, shardGeo, matStone);
        sh.position.set(Math.cos(ang) * L.ringOuterR * 0.84, 0.20 + (i % 2) * 0.15, Math.sin(ang) * L.ringOuterR * 0.84);
        sh.rotation.set(0.20, ang, 0.15);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
    }
    shardGeo.dispose();

    // Central hovering holo-prism core (representing the message / trigger block)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.06, 0.06] },
        idleMotion: { spinRpm: 15, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.85 }
    }));
    // Central hexagonal prism core representation via clean facets
    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(0.20 * L.R, 1));
    const shellPair = makeVolumetricShellPair('vfx_energy_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(shellPair.group);
    orbGeo.dispose();

    // Outer orbiting warning nodes
    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.05 * L.R, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.35;
        const mote = makeMesh(`vfx_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.32 * L.R, (m % 2 === 0 ? 0.12 : -0.12) * L.R, Math.sin(ma) * 0.32 * L.R);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    // Volumetric wisp cyclone (representing the active reading zone of the message)
    if (hasVortexShell) {
        const vortexGeo = makeErodedVortexGeo(0.30 * L.R, 0.72 * L.R, L.vortexH, { radialSeg: 18, heightSeg: 6, twistTurns: 1.10 });
        const vortexMesh = markNamedPart(makeMesh('vfx_vortex_funnel', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, 0.03, 0);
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