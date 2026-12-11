// Asset: expanding_shockwave_ring | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Zero-Sort-Flicker MASK + Single-Shell BLEND

export const meta = {
    id: 'expanding_shockwave_ring',
    name: 'Expanding Shockwave Ring',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'combat_impact', 'rotary_shockwave', 'night_beacon'],
    sceneTags: ['vfx', 'shockwave', 'ring', 'impact', 'burst', 'combat', 'energy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 34, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'plasma_cyan', options: ['plasma_cyan', 'solar_impact', 'void_magenta', 'ember_quake'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.15, min: 0.80, max: 1.50, step: 0.10 },
        ringTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        debrisCount: { type: 'number', group: 'structure', default: 8, min: 4, max: 12, step: 2 },
        hasArcSparks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Plasma Shockwave Burst', values: { colorway: 'plasma_cyan', accentColor: '', radius: 1.15, ringTiers: 3, debrisCount: 8, hasArcSparks: true, nightMode: false } },
        compact_min: { label: 'Compact Solar Pulse', values: { colorway: 'solar_impact', accentColor: '', radius: 0.80, ringTiers: 2, debrisCount: 4, hasArcSparks: false, nightMode: false } },
        grand_max: { label: 'Grand Ember Quake', values: { colorway: 'ember_quake', accentColor: '', radius: 1.50, ringTiers: 4, debrisCount: 12, hasArcSparks: true, nightMode: false } },
        night_or_state: { label: 'Night Plasma Surge', values: { colorway: 'plasma_cyan', accentColor: '#00E5FF', radius: 1.25, ringTiers: 3, debrisCount: 8, hasArcSparks: true, nightMode: true } },
        alt_silhouette: { label: 'Void Ripple Crown', values: { colorway: 'void_magenta', accentColor: '#FF3B6B', radius: 1.30, ringTiers: 4, debrisCount: 6, hasArcSparks: false, nightMode: false } }
    },
    relatedAssets: ['arcane_portal_vortex', 'lightning_strike_pillar', 'healing_aura_circle', 'plasma_grenade_orb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeSlashArcGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['plasma_cyan', 'solar_impact', 'void_magenta', 'ember_quake'], 'plasma_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.80, 1.50, 1.15);
    const ringTiers = clampInt(options.ringTiers, 2, 4, 3);
    const debrisCount = clampInt(options.debrisCount, 4, 12, 8);
    const hasArcSparks = options.hasArcSparks !== undefined ? Boolean(options.hasArcSparks) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, ringTiers, debrisCount, hasArcSparks, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        plasma_cyan: { ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#12104A'], glow: '#00E5FF', stone: '#343D4B', rim: '#5B6A80' },
        solar_impact: { ramp: ['#FFFFFF', '#FFF2A6', '#FF9E2C', '#5C2E06'], glow: '#FF9E2C', stone: '#4B4136', rim: '#786652' },
        void_magenta: { ramp: ['#FFFFFF', '#FFA8E2', '#C92A8E', '#2A0838'], glow: '#FF3B6B', stone: '#392C44', rim: '#604B72' },
        ember_quake: { ramp: ['#FFFFFF', '#FFE066', '#FF5500', '#590012'], glow: '#FF6B2B', stone: '#3D3230', rim: '#69534E' }
    };
    const pal = PALETTES[colorway] || PALETTES.plasma_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBase: radius,
        rBacking: radius * 1.04,
        rOuterIn: radius * 0.66,
        rOuterOut: radius * 0.98,
        rInnerIn: radius * 0.34,
        rInnerOut: radius * 0.62,
        outerCrownH: radius * 0.28,
        innerY: radius * 0.11,
        plumeH: radius * 0.62,
        coreY: radius * 0.36,
        rCore: radius * 0.17,
        ringTiers,
        debrisCount,
        hasArcSparks: hasArcSparks ? 1 : 0
    });

    const texPulseFlipbook = makeVfxFlipbookTexture('shockwave_pulse', {
        cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp
    });
    const texRuneRing = makeVfxAlphaGradient('rune_ring', {
        size: 128, steps: 4, colorRamp: pal.ramp
    });
    const texCrownFlame = makeVfxAlphaGradient('stylized_flame', {
        size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp
    });
    const texArcDissolve = makeVfxAlphaGradient('dissolve_noise', {
        size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp
    });

    const matCraterDark = makeMat('mat_shock_crater_dark', 'stone_mineral', {
        color: '#171C24', roughness: 0.91, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matDebrisStone = makeMat('mat_shock_debris_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matMetalRim = makeMat('mat_shock_metal_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matGroundPulse = makeMat('mat_shock_ground_pulse', 'emissive_core', {
        color: '#FFFFFF', map: texRuneRing, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCrownMask = makeMat('mat_shock_crown_mask', 'emissive_core', {
        color: '#FFFFFF', map: texCrownFlame, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matWaveFlipbook = makeMat('mat_shock_wave_flipbook', 'emissive_core', {
        color: '#FFFFFF', map: texPulseFlipbook, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matArcMask = makeMat('mat_shock_arc_mask', 'emissive_core', {
        color: '#FFFFFF', map: texArcDissolve, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.16, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_shock_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_shock_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const fxPreset = roleProfile.materialEffects || { scrollUV: [0, -1.4], pulseHz: 1.8, pulseAmpRange: [0.75, 1.35], flipbookFps: 18 };
    registerMaterialEffect(matWaveFlipbook, {
        flipbookGrid: [4, 4],
        flipbookFps: fxPreset.flipbookFps || 18,
        pulseHz: fxPreset.pulseHz || 1.8,
        pulseAmpRange: fxPreset.pulseAmpRange || [0.75, 1.35]
    });
    registerMaterialEffect(matCrownMask, {
        scrollUV: [0.45, -1.35],
        pulseHz: 2.0,
        pulseAmpRange: [0.75, 1.35]
    });
    registerMaterialEffect(matArcMask, {
        scrollUV: [0, -2.2],
        pulseHz: 2.4,
        pulseAmpRange: [0.70, 1.40]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.plasma_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shock_debris_stone) matByName.mat_shock_debris_stone.color.set(p.stone);
        if (matByName.mat_shock_metal_rim) matByName.mat_shock_metal_rim.color.set(p.rim);
        if (matByName.mat_shock_halo_blend) matByName.mat_shock_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_shock_ground_pulse', 0.80, 1.55],
            ['mat_shock_crown_mask', 0.85, 1.65],
            ['mat_shock_wave_flipbook', 0.82, 1.60],
            ['mat_shock_arc_mask', 0.90, 1.75],
            ['mat_shock_core_solid', 0.95, 1.85],
            ['mat_shock_halo_blend', 0.65, 1.35]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight-safe dark crater backing disc + 4 grounded impact fracture ridges
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking * 0.97, 0.016],
        [L.rOuterIn * 0.92, 0.022],
        [L.rInnerIn * 0.85, 0.012],
        [0, 0.008]
    ], 28);
    const backingMesh = markNamedPart(makeMesh('vfx_impact_crater_backing', backingGeo, matCraterDark));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * L.rBase, 0.045 * L.rBase, 0.095 * L.rBase, 0.012 * L.rBase, { segments: 2, taper: 0.72 }));
    for (let r = 0; r < 4; r++) {
        const ang = (r / 4) * Math.PI * 2 + Math.PI * 0.25;
        const ridge = makeMesh(`vfx_crater_ridge_${r + 1}`, ridgeGeo, matDebrisStone);
        ridge.position.set(Math.cos(ang) * L.rBase * 0.78, 0.018 * L.rBase, Math.sin(ang) * L.rBase * 0.78);
        ridge.rotation.set(0.18, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.08);
        animGroup.add(ridge);
    }
    ridgeGeo.dispose();

    // 2. Outer rotating shockwave front (sector-split crown + ground pulse disc + radial debris)
    const spinBase = (roleProfile.idleMotion && roleProfile.idleMotion.spinRpm) ? roleProfile.idleMotion.spinRpm : 20;
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.026, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: spinBase, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const groundDiscGeo = new THREE.RingGeometry(L.rInnerIn * 0.85, L.rOuterOut, 32);
    groundDiscGeo.rotateX(-Math.PI * 0.5);
    const groundDisc = markNamedPart(makeMesh('vfx_ground_pulse_disc', groundDiscGeo, matGroundPulse, false));
    groundDisc.userData.allowFloat = true;
    ringOuterPivot.add(groundDisc);
    groundDiscGeo.dispose();

    for (let s = 0; s < 3; s++) {
        const outerCrownGeo = makeShockwaveRingGeo(L.rOuterIn, L.rOuterOut, L.outerCrownH, {
            radialSeg: 16, ringSeg: 4, waveCount: 4, waveAmp: 0.055 * L.rBase,
            arcDeg: 108, startDeg: s * 120
        });
        const crownMesh = makeMesh(`vfx_outer_shock_arc_${s + 1}`, outerCrownGeo, matCrownMask, false);
        crownMesh.userData.allowFloat = true;
        ringOuterPivot.add(crownMesh);
        outerCrownGeo.dispose();
    }

    const debrisGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.088 * L.rBase, 0)));
    for (let i = 0; i < L.debrisCount; i++) {
        const ang = (i / L.debrisCount) * Math.PI * 2 + 0.14;
        const dist = L.rOuterOut * (0.86 + (i % 2) * 0.12);
        const liftY = (0.09 + (i % 3) * 0.085) * L.rBase;
        const shard = makeMesh(`vfx_blast_debris_${i + 1}`, debrisGeo, matDebrisStone);
        shard.position.set(Math.cos(ang) * dist, liftY, Math.sin(ang) * dist);
        shard.rotation.set(0.32 + (rand() - 0.5) * 0.25, -ang, -0.42 + (rand() - 0.5) * 0.2);
        const sFactor = 0.78 + (i % 3) * 0.22;
        shard.scale.set(sFactor * 1.15, sFactor * 0.75, sFactor);
        shard.userData.allowFloat = true;
        ringOuterPivot.add(shard);
    }
    debrisGeo.dispose();

    // 3. Inner counter-rotating tiered shockwave ripples + physical chevron stabilizers + central plume
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.innerY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -spinBase * 1.55, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 1.05 }
    }));

    for (let t = 0; t < L.ringTiers; t++) {
        const frac = L.ringTiers > 1 ? t / (L.ringTiers - 1) : 0;
        const rTierIn = L.rInnerIn * (0.72 + frac * 0.92);
        const rTierOut = rTierIn + L.rBase * (0.19 - frac * 0.025);
        const tierH = L.rBase * (0.16 + (1 - frac) * 0.11);
        const tierY = frac * 0.24 * L.rBase;
        const tierMat = t % 2 === 0 ? matWaveFlipbook : matCrownMask;
        for (let a = 0; a < 3; a++) {
            const tierGeo = makeShockwaveRingGeo(rTierIn, rTierOut, tierH, {
                radialSeg: 14, ringSeg: 3, waveCount: 3 + (t % 2), waveAmp: 0.032 * L.rBase,
                arcDeg: 102, startDeg: a * 120 + t * 38
            });
            const tierMesh = makeMesh(`vfx_tier_${t + 1}_arc_${a + 1}`, tierGeo, tierMat, false);
            tierMesh.position.set(0, tierY, 0);
            tierMesh.userData.allowFloat = true;
            ringInnerPivot.add(tierMesh);
            tierGeo.dispose();
        }
    }

    const chevPts = [
        [-0.075 * L.rBase, -0.028 * L.rBase],
        [0, 0.042 * L.rBase],
        [0.075 * L.rBase, -0.028 * L.rBase],
        [0.042 * L.rBase, -0.045 * L.rBase],
        [0, 0.008 * L.rBase],
        [-0.042 * L.rBase, -0.045 * L.rBase]
    ];
    const chevGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevPts, 0.028 * L.rBase, 0.006 * L.rBase, { axis: 'y', bevelSegments: 2 }));
    for (let c = 0; c < 4; c++) {
        const ang = (c / 4) * Math.PI * 2;
        const chev = makeMesh(`vfx_shock_chevron_${c + 1}`, chevGeo, matMetalRim);
        chev.position.set(Math.cos(ang) * L.rInnerOut * 0.88, 0.06 * L.rBase, Math.sin(ang) * L.rInnerOut * 0.88);
        chev.rotation.set(0.24, -ang + Math.PI * 0.5, 0);
        chev.userData.allowFloat = true;
        ringInnerPivot.add(chev);
    }
    chevGeo.dispose();

    const plumeGeo = makeErodedVortexGeo(0.16 * L.rBase, 0.42 * L.rBase, L.plumeH, {
        radialSeg: 18, heightSeg: 6, twistTurns: 0.85, waistPinch: 0.26
    });
    const plumeMesh = markNamedPart(makeMesh('vfx_central_plume', plumeGeo, matWaveFlipbook, false));
    plumeMesh.position.set(0, 0.02, 0);
    plumeMesh.userData.allowFloat = true;
    ringInnerPivot.add(plumeMesh);
    plumeGeo.dispose();

    // 4. Optional radial 3D lightning arcs + swept pressure slash crescents
    if (L.hasArcSparks) {
        for (let b = 0; b < 4; b++) {
            const ang = (b / 4) * Math.PI * 2 + 0.42;
            const pStart = [Math.cos(ang) * L.rInnerIn * 0.85, 0.14 * L.rBase, Math.sin(ang) * L.rInnerIn * 0.85];
            const pEnd = [Math.cos(ang + 0.24) * L.rOuterOut * 0.96, 0.26 * L.rBase, Math.sin(ang + 0.24) * L.rOuterOut * 0.96];
            const boltGeo = makeLightningBoltGeo(pStart, pEnd, {
                segments: 7, jaggedness: 0.075 * L.rBase, radius: 0.015 * L.rBase, branches: 2, seed: 310 + b * 17
            });
            const boltMesh = makeMesh(`vfx_discharge_arc_${b + 1}`, boltGeo, matArcMask, false);
            boltMesh.userData.allowFloat = true;
            ringOuterPivot.add(boltMesh);
            boltGeo.dispose();
        }

        for (let g = 0; g < 3; g++) {
            const slashGeo = makeSlashArcGeo(L.rOuterIn * 0.92, L.rOuterOut * 1.06, {
                arcDeg: 112, radialSeg: 14, ringSeg: 3, archY: 0.12 * L.rBase
            });
            const slashMesh = makeMesh(`vfx_gust_crescent_${g + 1}`, slashGeo, matWaveFlipbook, false);
            slashMesh.position.set(0, 0.18 * L.rBase, 0);
            slashMesh.rotation.set(0.14, (g / 3) * Math.PI * 2 + 0.5, 0);
            slashMesh.userData.allowFloat = true;
            ringOuterPivot.add(slashMesh);
            slashGeo.dispose();
        }
    }

    // 5. Bobbing volumetric impact epicenter (single BLEND halo cap) + orbiting energy motes
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.07, 0.07] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 1.15 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const coreShell = makeVolumetricShellPair('vfx_impact_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    coreShell.coreMesh.userData.allowFloat = true;
    coreShell.haloMesh.userData.allowFloat = true;
    corePivot.add(coreShell.group);
    orbGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.044 * L.rBase, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.25;
        const mote = makeMesh(`vfx_spark_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.29 * L.rBase, (m % 2 === 0 ? 0.11 : -0.09) * L.rBase, Math.sin(ma) * 0.29 * L.rBase);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_shockwave_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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