// Asset: forked_lightning_arc | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | glTF-Zero-Flicker MASK + Single-Halo Hybrid

export const meta = {
    id: 'forked_lightning_arc',
    name: 'Forked Lightning Arc',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_vfx', 'electric_arc', 'night_beacon'],
    sceneTags: ['vfx', 'lightning', 'electric', 'arc', 'storm', 'combat', 'magic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'storm_cyan', options: ['storm_cyan', 'thunder_gold', 'plasma_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        arcHeight: { type: 'number', group: 'proportion', default: 1.65, min: 1.20, max: 2.25, step: 0.15 },
        branchCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasIonFunnel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Storm Surge Arc',
            values: { colorway: 'storm_cyan', accentColor: '', arcHeight: 1.65, branchCount: 4, shardCount: 6, hasIonFunnel: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Spark Strike',
            values: { colorway: 'thunder_gold', accentColor: '', arcHeight: 1.20, branchCount: 3, shardCount: 4, hasIonFunnel: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Plasma Tempest',
            values: { colorway: 'plasma_violet', accentColor: '', arcHeight: 2.25, branchCount: 6, shardCount: 8, hasIonFunnel: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Overcharge',
            values: { colorway: 'storm_cyan', accentColor: '#00E5FF', arcHeight: 1.80, branchCount: 5, shardCount: 6, hasIonFunnel: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Solar Chain Fork',
            values: { colorway: 'thunder_gold', accentColor: '#FF9E2C', arcHeight: 1.95, branchCount: 6, shardCount: 4, hasIonFunnel: false, nightMode: false }
        }
    },
    relatedAssets: ['storm_cloud_vortex', 'arcane_shockwave_ring', 'tesla_coil_pylon', 'plasma_slash_arc'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeLightningBoltGeo, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeFaceted, bakeConvexEdgeHighlight, makeLatheProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['storm_cyan', 'thunder_gold', 'plasma_violet'], 'storm_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const arcHeight = clamp(options.arcHeight, 1.20, 2.25, 1.65);
    const branchCount = clampInt(options.branchCount, 3, 6, 4);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasIonFunnel = options.hasIonFunnel !== undefined ? Boolean(options.hasIonFunnel) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, arcHeight, branchCount, shardCount, hasIonFunnel, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        storm_cyan: {
            ramp: ['#FFFFFF', '#B8F7FF', '#00B8FF', '#121E5A'],
            glow: '#00E5FF',
            coreTint: '#E6FDFF',
            stone: '#2E3544',
            trim: '#4D607A'
        },
        thunder_gold: {
            ramp: ['#FFFFFF', '#FFF4A8', '#FF9E2C', '#5C2408'],
            glow: '#FF9E2C',
            coreTint: '#FFF9E0',
            stone: '#3E362E',
            trim: '#7A5E3A'
        },
        plasma_violet: {
            ramp: ['#FFFFFF', '#F2B8FF', '#9D3BFF', '#24084A'],
            glow: '#FF3B6B',
            coreTint: '#FFEBF5',
            stone: '#352B42',
            trim: '#694B82'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.storm_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const scale = arcHeight / 1.65;
    const L = strictLayout({
        scale,
        arcHeight,
        rOuter: 0.92 * scale,
        rInner: 0.50 * scale,
        rImpact: 0.24 * scale,
        rCore: 0.20 * scale,
        rBoltMain: 0.044 * scale,
        rBoltFork: 0.026 * scale,
        midY: arcHeight * 0.44,
        coreY: arcHeight * 0.86,
        funnelH: arcHeight * 0.72
    });

    const texGroundRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texArcFlipbook = makeVfxFlipbookTexture('electric_arc', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });
    const texVortexNoise = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_vfx_backing', 'stone_mineral', {
        color: '#171C26', roughness: 0.90, metalness: 0.04
    });
    const matStone = makeMat('mat_vfx_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.06
    });
    const matTrim = makeMat('mat_vfx_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.82
    });
    const matGroundMask = makeMat('mat_vfx_ground_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGroundRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matArcFlipbook = makeMat('mat_vfx_arc_flipbook', 'emissive_core', {
        color: '#FFFFFF', map: texArcFlipbook, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.88,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.88,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_vfx_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVortexNoise, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matBoltCore = makeMat('mat_vfx_bolt_core', 'emissive_core', {
        color: pal.coreTint, roughness: 0.10, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.95 : 1.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.95, nightUseAccent: true
    });
    const matBoltBranch = makeMat('mat_vfx_bolt_branch', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const fxPreset = roleProfile.materialEffects || { scrollUV: [0, -1.6], pulseHz: 2.0, pulseAmpRange: [0.75, 1.35], flipbookFps: 18 };
    registerMaterialEffect(matArcFlipbook, {
        flipbookGrid: [4, 4],
        flipbookFps: fxPreset.flipbookFps || 18,
        pulseHz: fxPreset.pulseHz || 2.0,
        pulseAmpRange: fxPreset.pulseAmpRange || [0.75, 1.35]
    });
    registerMaterialEffect(matVortexMask, {
        scrollUV: [0.25, -1.65],
        pulseHz: 1.7,
        pulseAmpRange: [0.70, 1.30]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.storm_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vfx_stone) matByName.mat_vfx_stone.color.set(p.stone);
        if (matByName.mat_vfx_trim) matByName.mat_vfx_trim.color.set(p.trim);
        if (matByName.mat_vfx_bolt_core) matByName.mat_vfx_bolt_core.color.set(p.coreTint);
        if (matByName.mat_vfx_bolt_branch) matByName.mat_vfx_bolt_branch.color.set(g);
        if (matByName.mat_vfx_halo_blend) matByName.mat_vfx_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_ground_mask', 0.78, 1.55],
            ['mat_vfx_arc_flipbook', 0.88, 1.70],
            ['mat_vfx_vortex_mask', 0.68, 1.45],
            ['mat_vfx_bolt_core', 1.05, 1.95],
            ['mat_vfx_bolt_branch', 0.85, 1.65],
            ['mat_vfx_halo_blend', 0.65, 1.35]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // Primary grounded daylight-contrast scorched crater base & conductor node
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rOuter * 1.04, 0],
        [L.rOuter * 1.02, 0.016 * L.scale],
        [L.rOuter * 0.78, 0.022 * L.scale],
        [L.rInner * 0.56, 0.014 * L.scale],
        [0, 0.012 * L.scale]
    ], 24);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const plateGeo = makeLatheProfile([
        [0, 0.008 * L.scale],
        [L.rImpact * 1.08, 0.008 * L.scale],
        [L.rImpact * 0.96, 0.052 * L.scale],
        [L.rImpact * 0.64, 0.068 * L.scale],
        [L.rImpact * 0.42, 0.044 * L.scale],
        [0, 0.040 * L.scale]
    ], 16);
    const impactPlate = markNamedPart(makeMesh('vfx_impact_conductor', plateGeo, matTrim));
    animGroup.add(impactPlate);
    plateGeo.dispose();

    const impactGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.105 * L.scale, 0));
    const impactGem = markNamedPart(makeMesh('vfx_impact_core_gem', impactGemGeo, matBoltCore, false));
    impactGem.position.set(0, 0.095 * L.scale, 0);
    impactGem.scale.set(1.0, 1.25, 1.0);
    animGroup.add(impactGem);
    impactGemGeo.dispose();

    // Outer ground shockwave ring & orbiting fulgurite shards
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.028 * L.scale, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const groundDiscGeo = new THREE.RingGeometry(L.rInner * 0.62, L.rOuter * 0.96, 28);
    groundDiscGeo.rotateX(-Math.PI * 0.5);
    const groundDisc = makeMesh('vfx_ground_discharge_disc', groundDiscGeo, matGroundMask, false);
    groundDisc.userData.allowFloat = true;
    ringOuterPivot.add(groundDisc);
    groundDiscGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const shockGeo = makeShockwaveRingGeo(L.rInner * 0.92, L.rOuter * 0.98, 0.14 * L.scale, {
            arcDeg: 104, startDeg: a * 120 + 12, waveCount: 4, waveAmp: 0.035 * L.scale
        });
        const shockM = makeMesh(`vfx_ground_shock_arc_${a + 1}`, shockGeo, matArcFlipbook, false);
        shockM.userData.allowFloat = true;
        ringOuterPivot.add(shockM);
        shockGeo.dispose();
    }

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.105 * L.scale, 0)));
    for (let i = 0; i < shardCount; i++) {
        const ang = (i / shardCount) * Math.PI * 2 + 0.22;
        const rOrbit = L.rOuter * (0.76 + (i % 2) * 0.14);
        const sh = makeMesh(`vfx_fulgurite_shard_${i + 1}`, shardGeo, matStone);
        sh.position.set(Math.cos(ang) * rOrbit, (0.18 + (i % 3) * 0.14) * L.scale, Math.sin(ang) * rOrbit);
        sh.rotation.set(0.32 + (i % 2) * 0.25, ang, -0.24);
        sh.scale.set(0.75, 1.45 + (i % 2) * 0.35, 0.65);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
    }
    shardGeo.dispose();

    // Mid-height counter-rotating corona arcs & primary forked lightning bolts
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.midY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 1.1 }
    }));

    for (let c = 0; c < 3; c++) {
        const coronaGeo = makeShockwaveRingGeo(L.rInner * 0.56, L.rInner * 0.92, 0.15 * L.scale, {
            arcDeg: 108, startDeg: c * 120, waveCount: 3, waveAmp: 0.03 * L.scale
        });
        const coronaM = makeMesh(`vfx_corona_arc_${c + 1}`, coronaGeo, matArcFlipbook, false);
        coronaM.rotation.set((c - 1) * 0.14, 0, (c % 2 === 0 ? 0.12 : -0.12));
        coronaM.userData.allowFloat = true;
        ringInnerPivot.add(coronaM);
        coronaGeo.dispose();
    }

    const boltMainGeo = makeLightningBoltGeo(
        [0, -L.midY + 0.10 * L.scale, 0],
        [0, L.coreY - L.midY, 0],
        { segments: 12, jaggedness: 0.15 * L.scale, radius: L.rBoltMain, branches: 3, seed: 101 }
    );
    const boltMain = markNamedPart(makeMesh('vfx_bolt_main_trunk', boltMainGeo, matBoltCore, false));
    boltMain.userData.allowFloat = true;
    ringInnerPivot.add(boltMain);
    boltMainGeo.dispose();

    for (let b = 0; b < branchCount; b++) {
        const ang = (b / branchCount) * Math.PI * 2 + 0.35;
        const startY = (L.coreY - L.midY) * (0.68 + (b % 2) * 0.24);
        const startR = 0.08 * L.scale;
        const endR = L.rOuter * (0.68 + (b % 2) * 0.18);
        const endY = -L.midY + (0.06 + (b % 3) * 0.10) * L.scale;
        const forkGeo = makeLightningBoltGeo(
            [Math.cos(ang) * startR, startY, Math.sin(ang) * startR],
            [Math.cos(ang + 0.18) * endR, endY, Math.sin(ang + 0.18) * endR],
            { segments: 10, jaggedness: 0.17 * L.scale, radius: L.rBoltFork, branches: 2, seed: 211 + b * 43 }
        );
        const forkM = makeMesh(`vfx_bolt_fork_${b + 1}`, forkGeo, matBoltBranch, false);
        forkM.userData.allowFloat = true;
        ringInnerPivot.add(forkM);
        forkGeo.dispose();
    }

    if (hasIonFunnel) {
        const funnelGeo = makeErodedVortexGeo(0.20 * L.scale, 0.64 * L.scale, L.funnelH, {
            radialSeg: 18, heightSeg: 8, twistTurns: 1.35, waistPinch: 0.24
        });
        const funnelMesh = markNamedPart(makeMesh('vfx_ion_funnel', funnelGeo, matVortexMask, false));
        funnelMesh.position.set(0, -L.midY + 0.10 * L.scale, 0);
        funnelMesh.userData.allowFloat = true;
        ringInnerPivot.add(funnelMesh);
        funnelGeo.dispose();
    }

    // Upper bobbing storm-charge plasma core (single BLEND halo cap) & spark motes
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.07, 0.07] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 1.0 }
    }));

    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const corePair = makeVolumetricShellPair('vfx_charge_core', orbGeo, matBoltCore, matHaloBlend, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(corePair.group);
    orbGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.052 * L.scale, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.40;
        const mote = makeMesh(`vfx_spark_mote_${m + 1}`, moteGeo, matBoltCore, false);
        mote.position.set(
            Math.cos(ma) * 0.34 * L.scale,
            (m % 2 === 0 ? 0.13 : -0.11) * L.scale,
            Math.sin(ma) * 0.34 * L.scale
        );
        mote.rotation.set(0.4, ma, 0.3);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    if (hasIonFunnel) {
        for (let k = 0; k < 2; k++) {
            const ka = k * Math.PI + 0.55;
            const rJump = 0.36 * L.scale;
            const crownGeo = makeLightningBoltGeo(
                [Math.cos(ka) * rJump, 0.12 * L.scale, Math.sin(ka) * rJump],
                [Math.cos(ka + Math.PI * 0.75) * rJump, -0.08 * L.scale, Math.sin(ka + Math.PI * 0.75) * rJump],
                { segments: 8, jaggedness: 0.10 * L.scale, radius: 0.020 * L.scale, branches: 1, seed: 503 + k * 59 }
            );
            const crownM = makeMesh(`vfx_crown_arc_${k + 1}`, crownGeo, matBoltBranch, false);
            crownM.userData.allowFloat = true;
            floatPivot.add(crownM);
            crownGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_vfx_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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