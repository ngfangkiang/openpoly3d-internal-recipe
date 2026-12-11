// Asset: gravity_well_orb | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Pivot: bottom-center (locked)

export const meta = {
    id: 'gravity_well_orb',
    name: 'Gravity Well Orb',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'night_beacon'],
    sceneTags: ['vfx', 'gravity', 'orb', 'singularity', 'vortex', 'scifi', 'arcane'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'void_violet', options: ['void_violet', 'quantum_cyan', 'solar_singularity'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 0.95, min: 0.70, max: 1.30, step: 0.15 },
        debrisCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasAccretionVortex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Void Singularity', values: { colorway: 'void_violet', accentColor: '', radius: 0.95, debrisCount: 6, hasAccretionVortex: true, nightMode: false } },
        compact_min: { label: 'Compact Containment Orb', values: { colorway: 'quantum_cyan', accentColor: '', radius: 0.70, debrisCount: 4, hasAccretionVortex: false, nightMode: false } },
        grand_max: { label: 'Grand Solar Collapse', values: { colorway: 'solar_singularity', accentColor: '', radius: 1.30, debrisCount: 8, hasAccretionVortex: true, nightMode: false } },
        night_or_state: { label: 'Night Event Horizon', values: { colorway: 'void_violet', accentColor: '#B366FF', radius: 1.00, debrisCount: 6, hasAccretionVortex: true, nightMode: true } },
        alt_silhouette: { label: 'Quantum Gyro Core', values: { colorway: 'quantum_cyan', accentColor: '#00E5FF', radius: 1.15, debrisCount: 8, hasAccretionVortex: false, nightMode: false } }
    },
    relatedAssets: ['arcane_portal_rift', 'plasma_shockwave_ring', 'quantum_shield_dome', 'void_crystal_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeLatheProfile, makeRoundedBox, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['void_violet', 'quantum_cyan', 'solar_singularity'], 'void_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.70, 1.30, 0.95);
    const debrisCount = clampInt(options.debrisCount, 4, 8, 6);
    const hasAccretionVortex = options.hasAccretionVortex !== undefined ? Boolean(options.hasAccretionVortex) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, debrisCount, hasAccretionVortex, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        void_violet: {
            ramp: ['#FFFFFF', '#DFC2FF', '#7B2CBF', '#1B0738'],
            glow: '#A855F7',
            core: '#12091F',
            metal: '#2D3342',
            brass: '#C99A4E',
            rock: '#3B3447'
        },
        quantum_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#0E1A40'],
            glow: '#00E5FF',
            core: '#081526',
            metal: '#2E3A4A',
            brass: '#D4A24C',
            rock: '#364354'
        },
        solar_singularity: {
            ramp: ['#FFFFFF', '#FFE680', '#FF6B00', '#3D0C02'],
            glow: '#FF9E2C',
            core: '#1C0B05',
            metal: '#3A322E',
            brass: '#D8A84E',
            rock: '#4A3D36'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.void_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rOuter: radius * 0.96,
        rInner: radius * 0.56,
        rOrb: radius * 0.25,
        rGimbalOuter: radius * 0.62,
        rGimbalInner: radius * 0.44,
        coreY: radius * 0.86,
        vortexH: radius * 1.48
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texAccretion = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texVortex = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSwirlFlipbook = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_gravity_backing', 'stone_mineral', {
        color: '#141821', roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matRock = makeMat('mat_gravity_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.05, microTexture: true, microKind: 'stone'
    });
    const matGyroMetal = makeMat('mat_gravity_gyro_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86, microTexture: true, microKind: 'metal'
    });
    const matBrassTrim = makeMat('mat_gravity_brass_trim', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.84
    });
    const matSingularityCore = makeMat('mat_gravity_core_solid', 'emissive_core', {
        color: pal.core, roughness: 0.10, metalness: 0.35,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matHorizonHalo = makeMat('mat_gravity_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.38,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matArcSolid = makeMat('mat_gravity_arc_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_gravity_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAccretionMask = makeMat('mat_gravity_accretion_mask', 'emissive_core', {
        color: '#FFFFFF', map: texAccretion, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.76,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.76, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_gravity_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVortex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.70,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.70, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matSwirlFlipbook = makeMat('mat_gravity_swirl_flipbook', 'emissive_core', {
        color: '#FFFFFF', map: texSwirlFlipbook, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.84,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.84, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const fxPreset = roleProfile.materialEffects || { scrollUV: [0, -1.2], pulseHz: 1.5, pulseAmpRange: [0.75, 1.3], flipbookFps: 16 };
    registerMaterialEffect(matAccretionMask, { scrollUV: [0.45, 0], pulseHz: fxPreset.pulseHz, pulseAmpRange: fxPreset.pulseAmpRange });
    registerMaterialEffect(matVortexMask, { scrollUV: [0, -1.35], pulseHz: fxPreset.pulseHz * 1.15, pulseAmpRange: [0.72, 1.35] });
    registerMaterialEffect(matSwirlFlipbook, { flipbookGrid: [4, 4], flipbookFps: fxPreset.flipbookFps || 16, pulseHz: 1.4, pulseAmpRange: [0.80, 1.30] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.void_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gravity_rock) matByName.mat_gravity_rock.color.set(p.rock);
        if (matByName.mat_gravity_gyro_metal) matByName.mat_gravity_gyro_metal.color.set(p.metal);
        if (matByName.mat_gravity_brass_trim) matByName.mat_gravity_brass_trim.color.set(p.brass);
        if (matByName.mat_gravity_core_solid) matByName.mat_gravity_core_solid.color.set(p.core);
        if (matByName.mat_gravity_halo_blend) matByName.mat_gravity_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_gravity_core_solid', 0.28, 0.55],
            ['mat_gravity_halo_blend', 0.72, 1.45],
            ['mat_gravity_arc_solid', 0.92, 1.75],
            ['mat_gravity_rune_mask', 0.80, 1.55],
            ['mat_gravity_accretion_mask', 0.76, 1.50],
            ['mat_gravity_vortex_mask', 0.70, 1.45],
            ['mat_gravity_swirl_flipbook', 0.84, 1.60]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rOuter * 1.04, 0],
        [L.rOuter * 1.02, 0.020 * L.R],
        [L.rInner * 0.62, 0.024 * L.R],
        [L.rInner * 0.34, 0.010 * L.R],
        [0, 0.008 * L.R]
    ], 28);
    const backing = markNamedPart(makeMesh('gravity_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const clampGeo = makeRoundedBox(0.14 * L.R, 0.062 * L.R, 0.22 * L.R, 0.016 * L.R, 2, 2.3);
    const rivetGeo = makeLatheProfile([[0, 0], [0.026 * L.R, 0], [0.026 * L.R, 0.018 * L.R], [0.014 * L.R, 0.026 * L.R], [0, 0.026 * L.R]], 10);
    for (let c = 0; c < 4; c++) {
        const ang = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rClamp = L.rOuter * 0.92;
        const anchorClamp = makeMesh(`gravity_anchor_clamp_${c + 1}`, clampGeo, matGyroMetal);
        anchorClamp.position.set(Math.cos(ang) * rClamp, 0.031 * L.R, Math.sin(ang) * rClamp);
        anchorClamp.rotation.set(0, -ang + Math.PI * 0.5, 0);
        animGroup.add(anchorClamp);

        const rivet = makeMesh(`gravity_anchor_rivet_${c + 1}`, rivetGeo, matBrassTrim);
        rivet.position.set(Math.cos(ang) * (rClamp - 0.03 * L.R), 0.056 * L.R, Math.sin(ang) * (rClamp - 0.03 * L.R));
        animGroup.add(rivet);
    }
    clampGeo.dispose();
    rivetGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.028 * L.R, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const groundDiscGeo = new THREE.RingGeometry(L.rInner * 0.68, L.rOuter * 0.94, 28);
    groundDiscGeo.rotateX(-Math.PI * 0.5);
    const groundDisc = makeMesh('gravity_ground_rune_disc', groundDiscGeo, matRuneMask, false);
    groundDisc.userData.allowFloat = true;
    ringOuterPivot.add(groundDisc);
    groundDiscGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.105 * L.R, 0)));
    for (let i = 0; i < debrisCount; i++) {
        const ang = (i / debrisCount) * Math.PI * 2;
        const orbitR = L.rOuter * (0.78 + (i % 2) * 0.11);
        const orbitY = (0.30 + (i % 3) * 0.28) * L.R;
        const shard = makeMesh(`gravity_debris_shard_${i + 1}`, shardGeo, matRock);
        shard.position.set(Math.cos(ang) * orbitR, orbitY, Math.sin(ang) * orbitR);
        shard.rotation.set(0.32 + (i % 2) * 0.24, -ang, 0.22 - (i % 3) * 0.15);
        shard.scale.set(1.0, 1.35, 0.78);
        shard.userData.allowFloat = true;
        ringOuterPivot.add(shard);
    }
    shardGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -26, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.85 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rOrb * 1.48, L.rInner * 1.16, 0.11 * L.R, {
            arcDeg: 102, startDeg: a * 120, waveCount: 3, waveAmp: 0.018 * L.R
        });
        const arcMesh = makeMesh(`gravity_accretion_arc_${a + 1}`, arcGeo, matAccretionMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    const outerGimbalOffset = makeOffsetGroup(ringInnerPivot, 'gimbal_outer_offset', { rot: [0.36, 0, 0.22] });
    const outerLoopPts = [];
    for (let k = 0; k < 24; k++) {
        const th = (k / 24) * Math.PI * 2;
        outerLoopPts.push([Math.cos(th) * L.rGimbalOuter, 0, Math.sin(th) * L.rGimbalOuter]);
    }
    const outerGimbalGeo = makeTaperedTube(outerLoopPts, 0.032 * L.R, 28, 6, {
        closed: true, profile: 'rect', aspect: 0.58, normalHint: [0, 1, 0]
    });
    const outerGimbal = markNamedPart(makeMesh('gravity_gimbal_outer', outerGimbalGeo, matGyroMetal));
    outerGimbal.userData.allowFloat = true;
    outerGimbalOffset.add(outerGimbal);
    outerGimbalGeo.dispose();

    const nodeGeo = makeRoundedBox(0.072 * L.R, 0.052 * L.R, 0.072 * L.R, 0.012 * L.R, 2, 2.3);
    for (let n = 0; n < 4; n++) {
        const na = (n / 4) * Math.PI * 2;
        const gNode = makeMesh(`gravity_gimbal_node_${n + 1}`, nodeGeo, matBrassTrim);
        gNode.position.set(Math.cos(na) * L.rGimbalOuter, 0, Math.sin(na) * L.rGimbalOuter);
        gNode.rotation.set(0, -na, 0);
        gNode.userData.allowFloat = true;
        outerGimbalOffset.add(gNode);
    }
    nodeGeo.dispose();

    if (hasAccretionVortex) {
        const vortexGeo = makeErodedVortexGeo(0.24 * L.R, 0.72 * L.R, L.vortexH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.35, waistPinch: 0.62
        });
        const vortexMesh = markNamedPart(makeMesh('gravity_vortex_funnel', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, -L.coreY + 0.04 * L.R, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        for (let p = 0; p < 2; p++) {
            const sgnY = p === 0 ? 1 : -1;
            const lensPts = [];
            for (let s = 0; s <= 12; s++) {
                const t = s / 12;
                const phi = -Math.PI * 0.42 + t * Math.PI * 0.84;
                const rArc = L.rOrb * 1.95;
                lensPts.push([Math.sin(phi) * rArc, sgnY * Math.cos(phi) * rArc * 0.72, (p === 0 ? 0.10 : -0.10) * L.R * Math.sin(phi * 2)]);
            }
            const lensGeo = makeTaperedTube(lensPts, [0.008 * L.R, 0.042 * L.R, 0.008 * L.R], 16, 4, {
                profile: 'ribbon', aspect: 0.25, vfxFadeEnds: true, normalHint: [0, 0, 1]
            });
            const lensMesh = makeMesh(`gravity_lensing_arc_${p + 1}`, lensGeo, matAccretionMask, false);
            lensMesh.userData.allowFloat = true;
            ringInnerPivot.add(lensMesh);
            lensGeo.dispose();
        }
    }

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 32, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const innerGimbalOffset = makeOffsetGroup(rotorPivot, 'gimbal_inner_offset', { rot: [-0.46, 0.52, -0.28] });
    const innerLoopPts = [];
    for (let k = 0; k < 22; k++) {
        const th = (k / 22) * Math.PI * 2;
        innerLoopPts.push([Math.cos(th) * L.rGimbalInner, 0, Math.sin(th) * L.rGimbalInner]);
    }
    const innerGimbalGeo = makeTaperedTube(innerLoopPts, 0.022 * L.R, 24, 6, {
        closed: true, profile: 'rect', aspect: 0.65, normalHint: [0, 1, 0]
    });
    const innerGimbal = markNamedPart(makeMesh('gravity_gimbal_inner', innerGimbalGeo, matGyroMetal));
    innerGimbal.userData.allowFloat = true;
    innerGimbalOffset.add(innerGimbal);
    innerGimbalGeo.dispose();

    const finGeo = makeRoundedBox(0.095 * L.R, 0.036 * L.R, 0.036 * L.R, 0.008 * L.R, 2, 2.2);
    for (let f = 0; f < 3; f++) {
        const fa = (f / 3) * Math.PI * 2;
        const rFin = L.rGimbalInner - 0.035 * L.R;
        const fin = makeMesh(`gravity_emitter_fin_${f + 1}`, finGeo, matBrassTrim);
        fin.position.set(Math.cos(fa) * rFin, 0, Math.sin(fa) * rFin);
        fin.rotation.set(0, -fa, 0);
        fin.userData.allowFloat = true;
        innerGimbalOffset.add(fin);
    }
    finGeo.dispose();

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.95 }
    }));

    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rOrb, 2));
    const shellPair = makeVolumetricShellPair('gravity_singularity_core', orbGeo, matSingularityCore, matHorizonHalo, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(shellPair.group);
    orbGeo.dispose();

    const photonPts = [];
    for (let k = 0; k < 24; k++) {
        const th = (k / 24) * Math.PI * 2;
        photonPts.push([Math.cos(th) * L.rOrb * 1.18, 0, Math.sin(th) * L.rOrb * 1.18]);
    }
    const photonGeo = makeTaperedTube(photonPts, 0.016 * L.R, 24, 6, { closed: true, profile: 'round', normalHint: [0, 1, 0] });
    const photonRing = markNamedPart(makeMesh('gravity_photon_ring', photonGeo, matArcSolid, false));
    photonRing.rotation.set(0.18, 0, -0.14);
    photonRing.userData.allowFloat = true;
    floatPivot.add(photonRing);
    photonGeo.dispose();

    const swirlGeo = new THREE.RingGeometry(L.rOrb * 1.12, L.rOrb * 1.76, 24);
    swirlGeo.rotateX(-Math.PI * 0.5);
    const swirlAura = makeMesh('gravity_swirl_aura', swirlGeo, matSwirlFlipbook, false);
    swirlAura.rotation.set(0.14, 0, 0.10);
    swirlAura.userData.allowFloat = true;
    floatPivot.add(swirlAura);
    swirlGeo.dispose();

    for (let b = 0; b < 3; b++) {
        const ba = (b / 3) * Math.PI * 2 + 0.4;
        const pA = [Math.cos(ba) * L.rOrb * 0.92, (b === 1 ? 0.06 : -0.05) * L.R, Math.sin(ba) * L.rOrb * 0.92];
        const pB = [Math.cos(ba + 0.55) * L.rGimbalInner * 0.86, (b % 2 === 0 ? 0.18 : -0.16) * L.R, Math.sin(ba + 0.55) * L.rGimbalInner * 0.86];
        const boltGeo = makeLightningBoltGeo(pA, pB, {
            segments: 7, jaggedness: 0.048 * L.R, radius: 0.015 * L.R, branches: 1, seed: 13 + b * 9
        });
        const boltMesh = makeMesh(`gravity_arc_bolt_${b + 1}`, boltGeo, matArcSolid, false);
        boltMesh.userData.allowFloat = true;
        floatPivot.add(boltMesh);
        boltGeo.dispose();
    }

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.046 * L.R, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.35;
        const mote = makeMesh(`gravity_quantum_mote_${m + 1}`, moteGeo, matArcSolid, false);
        mote.position.set(Math.cos(ma) * L.rOrb * 1.62, (m % 2 === 0 ? 0.16 : -0.15) * L.R, Math.sin(ma) * L.rOrb * 1.62);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_gravity_well_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}