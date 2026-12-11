// Asset: summoning_glyph_circle | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'summoning_glyph_circle',
    name: 'Summoning Glyph Circle',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'summon_portal', 'night_beacon'],
    sceneTags: ['vfx', 'rune', 'magic', 'summon', 'arcane', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 32, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcane_cyan', options: ['arcane_cyan', 'solar_gold', 'crimson_chaos'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.4, step: 0.15 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasVortexShell: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Arcane Portal Seal', values: { colorway: 'arcane_cyan', accentColor: '', radius: 1.0, shardCount: 6, hasVortexShell: true, nightMode: false } },
        compact_min: { label: 'Compact Glyph Seal', values: { colorway: 'solar_gold', accentColor: '', radius: 0.8, shardCount: 4, hasVortexShell: false, nightMode: false } },
        grand_max: { label: 'Grand Chaos Gate', values: { colorway: 'crimson_chaos', accentColor: '', radius: 1.4, shardCount: 8, hasVortexShell: true, nightMode: false } },
        night_or_state: { label: 'Eldritch Night Surge', values: { colorway: 'arcane_cyan', accentColor: '#00E5FF', radius: 1.1, shardCount: 6, hasVortexShell: true, nightMode: true } },
        alt_silhouette: { label: 'Helios Rune Cascade', values: { colorway: 'solar_gold', accentColor: '#FF9E2C', radius: 1.2, shardCount: 8, hasVortexShell: false, nightMode: false } }
    },
    relatedAssets: ['summon_focus_crystal', 'elder_archmage_staff', 'stylized_tombstone', 'vfx_lightning_strike'],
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

    const colorway = pick(options.colorway, ['arcane_cyan', 'solar_gold', 'crimson_chaos'], 'arcane_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.8, 1.4, 1.0);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasVortexShell = options.hasVortexShell !== undefined ? Boolean(options.hasVortexShell) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, shardCount, hasVortexShell, nightMode });

    const PALETTES = {
        arcane_cyan: { ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#1A0B4E'], glow: '#00E5FF', stone: '#363E4D' },
        solar_gold: { ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'], glow: '#FF9E2C', stone: '#4A4338' },
        crimson_chaos: { ramp: ['#FFF0E6', '#FF6B4A', '#B81D24', '#2B080D'], glow: '#FF3B6B', stone: '#3A2B32' }
    };
    const pal = PALETTES[colorway] || PALETTES.arcane_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        ringInnerR: radius * 0.58,
        ringOuterR: radius * 0.98,
        vortexH: radius * 1.5,
        coreY: radius * 0.75
    });

    // Generate high-fidelity procedural alpha textures for VFX cutout
    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    // Establish materials using PBR + strict GLTF Alpha Mask/Blend rules to avoid sorting popping
    const matBacking = makeMat('mat_vfx_backing', 'stone_mineral', { color: '#11151D', roughness: 0.92, metalness: 0.04 });
    const matStone = makeMat('mat_vfx_stone', 'stone_mineral', { color: pal.stone, roughness: 0.82, metalness: 0.10 });
    
    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    
    const matGlyphMask = makeMat('mat_vfx_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    
    const matVortexMask = makeMat('mat_vfx_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlame, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 2.00 : 1.00,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.00, nightEmissive: glowHex, nightEmissiveIntensity: 2.00, nightUseAccent: true
    });
    
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.0, transparent: true, opacity: 0.35,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.70,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.70, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    // UV scroll animations for constant mystical movement
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.30, 0], pulseHz: 1.2, pulseAmpRange: [0.80, 1.25] });
    registerMaterialEffect(matVortexMask, { scrollUV: [0, -1.1], pulseHz: 1.6, pulseAmpRange: [0.75, 1.30] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vfx_stone) matByName.mat_vfx_stone.color.set(p.stone);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_rune_mask', 0.90, 1.80],
            ['mat_vfx_glyph_mask', 0.80, 1.60],
            ['mat_vfx_vortex_mask', 0.75, 1.50],
            ['mat_vfx_core_solid', 1.00, 2.00],
            ['mat_vfx_halo_blend', 0.70, 1.40]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // Daylight dark-backing pedestal for high readability on bright sand/snow maps
    const backingGeo = makeLatheProfile([[0, 0], [L.ringOuterR * 1.05, 0], [L.ringOuterR * 1.05, 0.015], [L.ringInnerR * 0.45, 0.015], [0, 0.011]], 24);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    // Outer counter-rotating ring spinning clock-wise
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.022, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerDiscGeo = new THREE.RingGeometry(L.ringInnerR * 0.75, L.ringOuterR, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    // Inner counter-rotating ring spinning counter-clockwise with a slight vertical float
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.15, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.8 }
    }));
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.ringInnerR * 0.85, L.ringInnerR * 1.05, 0.10, { arcDeg: 100, startDeg: a * 120, waveCount: 3 });
        const arcM = makeMesh(`vfx_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcM.userData.allowFloat = true;
        ringInnerPivot.add(arcM);
        arcGeo.dispose();
    }

    // Floating physical runestones orbiting the summoning gate
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.12 * L.R, 0)));
    for (let i = 0; i < shardCount; i++) {
        const ang = (i / shardCount) * Math.PI * 2;
        const sh = makeMesh(`vfx_rune_shard_${i + 1}`, shardGeo, matStone);
        sh.position.set(Math.cos(ang) * L.ringOuterR * 0.85, 0.20 + (i % 2) * 0.15, Math.sin(ang) * L.ringOuterR * 0.85);
        sh.rotation.set(0.20, ang, 0.15);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
    }
    shardGeo.dispose();

    // Volumetric energy core at the center, floating up and down
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.06, 0.06] },
        idleMotion: { spinRpm: 15, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.95 }
    }));
    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(0.24 * L.R, 1));
    const shellPair = makeVolumetricShellPair('vfx_energy_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.70 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(shellPair.group);
    orbGeo.dispose();

    // Tiny magical motes floating/orbiting the core sphere
    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.05 * L.R, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.35;
        const mote = makeMesh(`vfx_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.35 * L.R, (m % 2 === 0 ? 0.12 : -0.12) * L.R, Math.sin(ma) * 0.35 * L.R);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    // Vertical spiraling vortex funnel representing the summoning portal
    if (hasVortexShell) {
        const vortexGeo = makeErodedVortexGeo(0.25 * L.R, 0.75 * L.R, L.vortexH, { radialSeg: 20, heightSeg: 8, twistTurns: 1.30 });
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