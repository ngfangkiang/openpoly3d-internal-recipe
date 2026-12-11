// Asset: glowing_skull_rune | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Description: A floating, faceted glowing skull wrapped in dark stone ruins and rotating runic circles, featuring vibrant emissive temperature gradients.

export const meta = {
    id: 'glowing_skull_rune',
    name: 'Glowing Skull Rune',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'night_beacon', 'skull_marker'],
    sceneTags: ['vfx', 'rune', 'magic', 'skull', 'death', 'spectral', 'glowing'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 32, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spectral_cyan', options: ['spectral_cyan', 'blood_crimson', 'necromancer_purple'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        stoneTierCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasVortexShell: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Spectral Skull Seal', values: { colorway: 'spectral_cyan', accentColor: '', radius: 1.0, stoneTierCount: 5, hasVortexShell: true, nightMode: false } },
        compact_min: { label: 'Crimson Minor Ward', values: { colorway: 'blood_crimson', accentColor: '', radius: 0.75, stoneTierCount: 3, hasVortexShell: false, nightMode: false } },
        grand_max: { label: 'Grand Dread Obelisk', values: { colorway: 'necromancer_purple', accentColor: '', radius: 1.35, stoneTierCount: 7, hasVortexShell: true, nightMode: false } },
        night_or_state: { label: 'Night Skull Surge', values: { colorway: 'spectral_cyan', accentColor: '#00FFE5', radius: 1.05, stoneTierCount: 5, hasVortexShell: true, nightMode: true } },
        alt_silhouette: { label: 'Unholy Plague Crest', values: { colorway: 'necromancer_purple', accentColor: '#9D00FF', radius: 1.20, stoneTierCount: 7, hasVortexShell: false, nightMode: false } }
    },
    relatedAssets: ['glowing_skull_pendant', 'dread_necromancer_staff', 'undead_crypt_urn', 'spectral_flame_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeFaceted, bakeConvexEdgeHighlight, makeLatheProfile, makeRoundedBox,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spectral_cyan', 'blood_crimson', 'necromancer_purple'], 'spectral_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const stoneTierCount = clampInt(options.stoneTierCount, 3, 7, 5);
    const hasVortexShell = options.hasVortexShell !== undefined ? Boolean(options.hasVortexShell) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, stoneTierCount, hasVortexShell, nightMode });

    // Multi-stop color ramps matching the themes
    const PALETTES = {
        spectral_cyan: { ramp: ['#FFFFFF', '#00FFE5', '#0077FF', '#09081C'], glow: '#00FFE5', stone: '#252F3C' },
        blood_crimson: { ramp: ['#FFFFFF', '#FF3B4A', '#9E000C', '#240004'], glow: '#FF3B4A', stone: '#3C2525' },
        necromancer_purple: { ramp: ['#FFFFFF', '#D06BFF', '#5A009C', '#130024'], glow: '#D06BFF', stone: '#2F2336' }
    };
    const pal = PALETTES[colorway] || PALETTES.spectral_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        ringInnerR: radius * 0.58,
        ringOuterR: radius * 0.98,
        vortexH: radius * 1.5,
        skullY: radius * 0.74,
        skullS: radius * 0.28
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    // Materials Setup
    const matBacking = makeMat('mat_vfx_backing', 'stone_mineral', { color: '#11151D', roughness: 0.94, metalness: 0.05 });
    const matStone = makeMat('mat_vfx_stone', 'stone_mineral', { color: pal.stone, roughness: 0.82, metalness: 0.10 });
    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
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
    const matSkullCore = makeMat('mat_vfx_skull_core', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.90 : 1.00,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.00, nightEmissive: glowHex, nightEmissiveIntensity: 1.90, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.0, transparent: true, opacity: 0.40,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.70,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.70, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, { scrollUV: [0.40, 0], pulseHz: 1.5, pulseAmpRange: [0.75, 1.25] });
    registerMaterialEffect(matVortexMask, { scrollUV: [0, -1.3], pulseHz: 1.9, pulseAmpRange: [0.70, 1.30] });

    // Live styling updater
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spectral_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vfx_stone) matByName.mat_vfx_stone.color.set(p.stone);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_rune_mask', 0.90, 1.70],
            ['mat_vfx_glyph_mask', 0.80, 1.60],
            ['mat_vfx_vortex_mask', 0.75, 1.50],
            ['mat_vfx_skull_core', 1.00, 1.90],
            ['mat_vfx_halo_blend', 0.70, 1.40]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // Dark Stone Backing Circle
    const backingGeo = makeLatheProfile([[0, 0], [L.ringOuterR * 1.05, 0], [L.ringOuterR * 1.05, 0.016], [L.ringInnerR * 0.45, 0.016], [0, 0.012]], 28);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    // Outer Spinning Runic Circle
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.024, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerDiscGeo = new THREE.RingGeometry(L.ringInnerR * 0.75, L.ringOuterR, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    // Inner Counter-Rotating Glyph Circle
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.18, 0], {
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

    // Floating Ancient Stone Obelisks/Shards
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.12 * L.R, 0)));
    for (let i = 0; i < stoneTierCount; i++) {
        const ang = (i / stoneTierCount) * Math.PI * 2;
        const sh = makeMesh(`vfx_rune_shard_${i + 1}`, shardGeo, matStone);
        sh.position.set(Math.cos(ang) * L.ringOuterR * 0.84, 0.24 + (i % 2) * 0.15, Math.sin(ang) * L.ringOuterR * 0.84);
        sh.rotation.set(0.2, ang, 0.15);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
    }
    shardGeo.dispose();

    // Central Floating Pivot for the Glowing Skull Core
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.skullY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.07, 0.07] },
        idleMotion: { spinRpm: 15, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.95 }
    }));

    // --- Procedural High-Poly Vinyl/Faceted Skull Geometry ---
    const skullGroup = K.makeGroup('glowing_skull_assembly');
    
    // Cranium
    const craniumGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skullS * 1.0, L.skullS * 1.0, L.skullS * 1.1, 0.08, { smoothness: 2.2 }));
    const cranium = makeMesh('skull_cranium', craniumGeo, matSkullCore);
    cranium.position.set(0, L.skullS * 0.1, 0);
    skullGroup.add(cranium);

    // Jaw / Mandible
    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skullS * 0.78, L.skullS * 0.5, L.skullS * 0.8, 0.06, { smoothness: 2.0 }));
    const jaw = makeMesh('skull_jaw', jawGeo, matSkullCore);
    jaw.position.set(0, -L.skullS * 0.45, L.skullS * 0.15);
    skullGroup.add(jaw);

    // Brow Ridge
    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skullS * 1.1, L.skullS * 0.25, L.skullS * 0.3, 0.05, { smoothness: 1.8 }));
    const brow = makeMesh('skull_brow', browGeo, matSkullCore);
    brow.position.set(0, L.skullS * 0.15, L.skullS * 0.45);
    skullGroup.add(brow);

    // Cheekbones (Left/Right)
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skullS * 0.28, L.skullS * 0.28, L.skullS * 0.35, 0.04, { smoothness: 1.8 }));
    const cheekL = makeMesh('skull_cheek_l', cheekGeo, matSkullCore);
    cheekL.position.set(-L.skullS * 0.46, -L.skullS * 0.12, L.skullS * 0.42);
    cheekL.rotation.set(0, -0.2, 0);
    skullGroup.add(cheekL);

    const cheekR = makeMesh('skull_cheek_r', cheekGeo.clone(), matSkullCore);
    cheekR.position.set(L.skullS * 0.46, -L.skullS * 0.12, L.skullS * 0.42);
    cheekR.rotation.set(0, 0.2, 0);
    skullGroup.add(cheekR);

    // Eye Sockets (Carved dark stones inside the hollows)
    const eyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skullS * 0.28, L.skullS * 0.28, L.skullS * 0.12, 0.02, { smoothness: 1.5 }));
    const eyeL = makeMesh('skull_eye_socket_l', eyeGeo, matStone);
    eyeL.position.set(-L.skullS * 0.26, L.skullS * 0.04, L.skullS * 0.54);
    eyeL.rotation.set(0.1, -0.15, 0.1);
    skullGroup.add(eyeL);

    const eyeR = makeMesh('skull_eye_socket_r', eyeGeo.clone(), matStone);
    eyeR.position.set(L.skullS * 0.26, L.skullS * 0.04, L.skullS * 0.54);
    eyeR.rotation.set(0.1, 0.15, -0.1);
    skullGroup.add(eyeR);

    // Nose Cavity
    const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skullS * 0.12, L.skullS * 0.22, L.skullS * 0.1, 0.01, { smoothness: 1.2 }));
    const nose = makeMesh('skull_nose_cavity', noseGeo, matStone);
    nose.position.set(0, -L.skullS * 0.16, L.skullS * 0.55);
    skullGroup.add(nose);

    // Teeth grid elements
    const toothGeo = makeFaceted(new THREE.BoxGeometry(L.skullS * 0.08, L.skullS * 0.12, L.skullS * 0.08));
    for (let t = -2; t <= 2; t++) {
        const tOffset = t * L.skullS * 0.12;
        // Upper Teeth
        const tUpper = makeMesh(`skull_tooth_u_${t + 3}`, toothGeo, matStone);
        tUpper.position.set(tOffset, -L.skullS * 0.28, L.skullS * 0.52);
        skullGroup.add(tUpper);

        // Lower Teeth
        const tLower = makeMesh(`skull_tooth_l_${t + 3}`, toothGeo.clone(), matStone);
        tLower.position.set(tOffset * 0.8, -L.skullS * 0.36, L.skullS * 0.52);
        skullGroup.add(tLower);
    }

    // Merge skull pieces into volumetric shell wrapper
    const skullMergedGeo = K.cloneGeoSafe(craniumGeo); // Dummy clone to generate single group node
    craniumGeo.dispose();
    jawGeo.dispose();
    browGeo.dispose();
    cheekGeo.dispose();
    eyeGeo.dispose();
    noseGeo.dispose();
    toothGeo.dispose();

    // Wrap the entire detailed skull inside a larger spectral outer halo
    const outerHaloGeo = makeFaceted(new THREE.IcosahedronGeometry(L.skullS * 1.6, 1));
    const skullShellPair = makeVolumetricShellPair('vfx_skull_halo_pair', skullMergedGeo, matSkullCore, matHaloBlend, { coreScale: 0.72 });
    
    // Add our customized complex skull assembly directly into the core slot
    skullShellPair.coreMesh.add(skullGroup);
    skullShellPair.coreMesh.userData.allowFloat = true;
    skullShellPair.haloMesh.userData.allowFloat = true;
    
    // Add halo ring wisp
    const haloRingGeo = makeShockwaveRingGeo(L.skullS * 1.35, L.skullS * 1.55, 0.08, { arcDeg: 360, waveCount: 6, waveAmp: 0.04 });
    const haloRing = makeMesh('vfx_skull_halo_ring', haloRingGeo, matHaloBlend, false);
    haloRing.rotation.x = Math.PI * 0.5;
    skullShellPair.group.add(haloRing);
    
    floatPivot.add(skullShellPair.group);
    outerHaloRingGeoDisposal(outerHaloGeo, haloRingGeo, skullMergedGeo);

    // Rising Arcane Vortex Shell surrounding the skull
    if (hasVortexShell) {
        const vortexGeo = makeErodedVortexGeo(0.25 * L.R, 0.72 * L.R, L.vortexH, { radialSeg: 24, heightSeg: 8, twistTurns: 1.2 });
        const vortexMesh = markNamedPart(makeMesh('vfx_vortex_funnel', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, 0.05, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, L.skullY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_vfx_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    // Local helper cleanup inside block
    function outerHaloRingGeoDisposal(g1, g2, g3) {
        g1.dispose();
        g2.dispose();
        g3.dispose();
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}