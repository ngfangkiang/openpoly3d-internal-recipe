// Asset: black_hole_singularity_orb | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Volumetric black hole singularity orb with pitch-black event horizon, single-shell gravitational lensing halo,
// counter-rotating MASK accretion/photon arcs, Einstein lensing ribbons, orbiting debris shards, and optional polar jets.

export const meta = {
    id: 'black_hole_singularity_orb',
    name: 'Black Hole Singularity Orb',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['volumetric_vfx', 'gravity_well', 'rotary_singularity', 'night_beacon'],
    sceneTags: ['vfx', 'black_hole', 'singularity', 'orb', 'cosmic', 'gravity', 'vortex', 'scifi', 'magic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'event_horizon_violet', options: ['event_horizon_violet', 'quasar_amber', 'pulsar_cyan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        shardCount: { type: 'number', group: 'structure', default: 8, min: 4, max: 12, step: 2 },
        hasPolarJets: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Event Horizon Singularity', values: { colorway: 'event_horizon_violet', accentColor: '', radius: 1.0, shardCount: 8, hasPolarJets: true, nightMode: false } },
        compact_min: { label: 'Compact Pulsar Core', values: { colorway: 'pulsar_cyan', accentColor: '', radius: 0.75, shardCount: 4, hasPolarJets: false, nightMode: false } },
        grand_max: { label: 'Grand Quasar Maelstrom', values: { colorway: 'quasar_amber', accentColor: '', radius: 1.35, shardCount: 12, hasPolarJets: true, nightMode: false } },
        night_or_state: { label: 'Night Void Surge', values: { colorway: 'event_horizon_violet', accentColor: '#C05CFF', radius: 1.05, shardCount: 10, hasPolarJets: true, nightMode: true } },
        alt_silhouette: { label: 'Equatorial Quasar Disk', values: { colorway: 'quasar_amber', accentColor: '#FF9E2C', radius: 1.20, shardCount: 6, hasPolarJets: false, nightMode: false } }
    },
    relatedAssets: ['quantum_warp_portal_ring', 'gravity_well_containment_pylon', 'void_comet_projectile', 'starlight_nebula_orb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeTaperedTube, makeLatheProfile, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['event_horizon_violet', 'quasar_amber', 'pulsar_cyan'], 'event_horizon_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const shardCount = clampInt(options.shardCount, 4, 12, 8);
    const hasPolarJets = options.hasPolarJets !== undefined ? Boolean(options.hasPolarJets) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, shardCount, hasPolarJets, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        event_horizon_violet: {
            ramp: ['#FFFFFF', '#E2A8FF', '#8B3DFF', '#1B0738'],
            glow: '#B85CFF',
            halo: '#7B2FFF',
            stone: '#2A2D38',
            metal: '#1C202B',
            brass: '#C99B52'
        },
        quasar_amber: {
            ramp: ['#FFFFFF', '#FFE699', '#FF7A1A', '#4A0E06'],
            glow: '#FF9E2C',
            halo: '#FF5E1A',
            stone: '#382F2B',
            metal: '#221E20',
            brass: '#D9A74A'
        },
        pulsar_cyan: {
            ramp: ['#FFFFFF', '#9DF7FF', '#008CFF', '#081842'],
            glow: '#00E5FF',
            halo: '#0091FF',
            stone: '#26323D',
            metal: '#19222C',
            brass: '#B8C4D0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.event_horizon_violet;
    const glowHex = resolveHex(accentColor, pal.glow);
    const haloHex = resolveHex(accentColor, pal.halo);

    const L = strictLayout({
        R: radius,
        rCore: radius * 0.34,
        rBezelInner: radius * 0.39,
        rBezelOuter: radius * 0.44,
        rInnerDiskA: radius * 0.45,
        rInnerDiskB: radius * 0.68,
        rOuterDiskA: radius * 0.64,
        rOuterDiskB: radius * 1.06,
        rArch: radius * 0.49,
        jetH: radius * 0.92,
        polarRingY: radius * 0.46,
        rPolarRing: radius * 0.19,
        shardCount,
        hasPolarJets
    });

    const texPhoton = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texAccretion = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });
    const texJet = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texRibbon = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matEventHorizon = makeMat('mat_event_horizon', 'emissive_core', {
        color: '#06070C', roughness: 0.08, metalness: 0.38, hdrMetalness: 0.65,
        emissive: '#000000', emissiveIntensity: 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: '#000000', nightEmissiveIntensity: 0.0
    });
    const matLensingHalo = makeMat('mat_lensing_halo', 'emissive_core', {
        color: haloHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.36,
        emissive: haloHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: haloHex, dayEmissiveIntensity: 0.72,
        nightEmissive: haloHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matDarkBezel = makeMat('mat_dark_bezel', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matTrimHardware = makeMat('mat_trim_hardware', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal'
    });
    const matDebrisStone = makeMat('mat_debris_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.05,
        microTexture: true, microKind: 'stone'
    });
    const matPhotonMask = makeMat('mat_photon_mask', 'emissive_core', {
        color: '#FFFFFF', map: texPhoton, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.88,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.88,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matAccretionMask = makeMat('mat_accretion_mask', 'emissive_core', {
        color: '#FFFFFF', map: texAccretion, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matJetMask = makeMat('mat_jet_mask', 'emissive_core', {
        color: '#FFFFFF', map: texJet, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.76,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.76,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matTidalMask = makeMat('mat_tidal_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRibbon, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.16, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const fxPulseHz = roleProfile.materialEffects ? roleProfile.materialEffects.pulseHz : 1.6;
    registerMaterialEffect(matPhotonMask, { scrollUV: [0.65, 0], pulseHz: fxPulseHz, pulseAmpRange: [0.78, 1.30] });
    registerMaterialEffect(matAccretionMask, { flipbookGrid: [4, 4], flipbookFps: 16, pulseHz: 1.4, pulseAmpRange: [0.75, 1.28] });
    registerMaterialEffect(matJetMask, { scrollUV: [0, -1.65], pulseHz: 1.9, pulseAmpRange: [0.72, 1.35] });
    registerMaterialEffect(matTidalMask, { scrollUV: [0.9, -0.4], pulseHz: 2.2, pulseAmpRange: [0.70, 1.40] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.event_horizon_violet;
        const g = rHex(applied.accentColor, p.glow);
        const h = rHex(applied.accentColor, p.halo);
        if (matByName.mat_dark_bezel) matByName.mat_dark_bezel.color.set(p.metal);
        if (matByName.mat_trim_hardware) matByName.mat_trim_hardware.color.set(p.brass);
        if (matByName.mat_debris_stone) matByName.mat_debris_stone.color.set(p.stone);
        if (matByName.mat_lensing_halo) {
            matByName.mat_lensing_halo.color.set(h);
            setDayEmissive(matByName.mat_lensing_halo, h, 0.72);
            setNightEmissive(matByName.mat_lensing_halo, h, 1.45);
        }
        for (const [mName, dInt, nInt] of [
            ['mat_photon_mask', 0.88, 1.65],
            ['mat_accretion_mask', 0.80, 1.55],
            ['mat_jet_mask', 0.76, 1.50],
            ['mat_tidal_mask', 0.85, 1.60]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.85 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreGeo = new THREE.IcosahedronGeometry(L.rCore, 2);
    const singularityPair = makeVolumetricShellPair('vfx_singularity_core', coreGeo, matEventHorizon, matLensingHalo, { coreScale: 0.78 });
    singularityPair.coreMesh.userData.allowFloat = true;
    singularityPair.haloMesh.userData.allowFloat = true;
    corePivot.add(singularityPair.group);
    coreGeo.dispose();

    const bezelProfile = [
        [L.rBezelInner, -0.022 * L.R],
        [L.rBezelOuter, -0.016 * L.R],
        [L.rBezelOuter, 0.016 * L.R],
        [L.rBezelInner, 0.022 * L.R],
        [L.rBezelInner, -0.022 * L.R]
    ];
    const bezelGeo = makeLatheProfile(bezelProfile, 32);
    const bezelRing = markNamedPart(makeMesh('vfx_containment_bezel', bezelGeo, matDarkBezel));
    bezelRing.userData.allowFloat = true;
    corePivot.add(bezelRing);
    bezelGeo.dispose();

    const prongGeo = makeRoundedBox(0.055 * L.R, 0.082 * L.R, 0.088 * L.R, 0.014 * L.R, { segments: 2, smoothness: 2.2 });
    const pinGeo = makeRoundedBox(0.028 * L.R, 0.044 * L.R, 0.036 * L.R, 0.008 * L.R, { segments: 2, smoothness: 2.1 });
    for (let c = 0; c < 4; c++) {
        const ang = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rMid = (L.rBezelInner + L.rBezelOuter) * 0.5;
        const prong = makeMesh(`vfx_bezel_prong_${c + 1}`, prongGeo, matDarkBezel);
        prong.position.set(Math.cos(ang) * rMid, 0, Math.sin(ang) * rMid);
        prong.rotation.y = -ang + Math.PI * 0.5;
        prong.userData.allowFloat = true;
        corePivot.add(prong);

        const pin = makeMesh(`vfx_bezel_clasp_${c + 1}`, pinGeo, matTrimHardware);
        pin.position.set(Math.cos(ang) * (L.rBezelOuter + 0.018 * L.R), 0, Math.sin(ang) * (L.rBezelOuter + 0.018 * L.R));
        pin.rotation.y = -ang + Math.PI * 0.5;
        pin.userData.allowFloat = true;
        corePivot.add(pin);
    }
    prongGeo.dispose();
    pinGeo.dispose();

    for (const [sign, tag] of [[1, 'top'], [-1, 'bot']]) {
        const archPts = [];
        for (let s = 0; s <= 12; s++) {
            const t = (s / 12) * Math.PI;
            archPts.push([
                Math.cos(t) * L.rArch,
                sign * Math.sin(t) * L.rArch * 0.92,
                -Math.sin(t) * 0.06 * L.R
            ]);
        }
        const archGeo = makeTaperedTube(archPts, [0.016 * L.R, 0.046 * L.R, 0.016 * L.R], 20, 6, {
            profile: 'ribbon', aspect: 0.35, vfxFadeEnds: true, normalHint: [0, 0, 1]
        });
        const archMesh = markNamedPart(makeMesh(`vfx_einstein_arch_${tag}`, archGeo, matPhotonMask, false));
        archMesh.userData.allowFloat = true;
        corePivot.add(archMesh);
        archGeo.dispose();
    }

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -32, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [0.12, 0, -0.07] });

    for (let a = 0; a < 3; a++) {
        const photonArcGeo = makeShockwaveRingGeo(L.rInnerDiskA, L.rInnerDiskB, 0.075 * L.R, {
            arcDeg: 108, startDeg: a * 120, waveCount: 4, waveAmp: 0.018 * L.R, radialSeg: 18, ringSeg: 4
        });
        const photonArc = makeMesh(`vfx_photon_arc_${a + 1}`, photonArcGeo, matPhotonMask, false);
        photonArc.userData.allowFloat = true;
        ringInnerOffset.add(photonArc);
        photonArcGeo.dispose();
    }

    if (L.hasPolarJets) {
        const polarCollarProfile = [
            [L.rPolarRing * 0.72, -0.020 * L.R],
            [L.rPolarRing, -0.014 * L.R],
            [L.rPolarRing, 0.014 * L.R],
            [L.rPolarRing * 0.72, 0.020 * L.R],
            [L.rPolarRing * 0.72, -0.020 * L.R]
        ];
        const polarCollarGeo = makeLatheProfile(polarCollarProfile, 24);
        const jetGeo = makeErodedVortexGeo(0.08 * L.R, 0.28 * L.R, L.jetH, {
            radialSeg: 18, heightSeg: 8, twistTurns: 1.35, waistPinch: 0.72
        });

        for (const [sign, tag] of [[1, 'north'], [-1, 'south']]) {
            const collar = markNamedPart(makeMesh(`vfx_polar_collar_${tag}`, polarCollarGeo, matDarkBezel));
            collar.position.set(0, sign * L.polarRingY, 0);
            collar.userData.allowFloat = true;
            ringInnerPivot.add(collar);

            const jet = markNamedPart(makeMesh(`vfx_polar_jet_${tag}`, jetGeo, matJetMask, false));
            jet.position.set(0, sign * (L.polarRingY - 0.06 * L.R), 0);
            if (sign < 0) jet.rotation.x = Math.PI;
            jet.userData.allowFloat = true;
            ringInnerPivot.add(jet);
        }
        polarCollarGeo.dispose();
        jetGeo.dispose();
    }

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringOuterOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', { rot: [-0.09, 0, 0.06] });

    for (let a = 0; a < 3; a++) {
        const accGeo = makeShockwaveRingGeo(L.rOuterDiskA, L.rOuterDiskB, 0.055 * L.R, {
            arcDeg: 106, startDeg: a * 120 + 20, waveCount: 3, waveAmp: 0.022 * L.R, radialSeg: 20, ringSeg: 4
        });
        const accArc = makeMesh(`vfx_accretion_arc_${a + 1}`, accGeo, matAccretionMask, false);
        accArc.userData.allowFloat = true;
        ringOuterOffset.add(accArc);
        accGeo.dispose();
    }

    const shardGeoLarge = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.082 * L.R, 0)));
    const shardGeoSmall = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * L.R, 0)));

    for (let i = 0; i < L.shardCount; i++) {
        const ang = (i / L.shardCount) * Math.PI * 2 + (rand() - 0.5) * 0.14;
        const rOrbit = L.rOuterDiskA + (L.rOuterDiskB - L.rOuterDiskA) * (0.28 + (i % 3) * 0.30);
        const yOff = ((i % 2 === 0 ? 1 : -1) * (0.06 + (i % 3) * 0.045)) * L.R;
        const px = Math.cos(ang) * rOrbit;
        const pz = Math.sin(ang) * rOrbit;

        const isLarge = i % 2 === 0;
        const shMat = i % 3 === 0 ? matDarkBezel : matDebrisStone;
        const shard = makeMesh(`vfx_debris_shard_${i + 1}`, isLarge ? shardGeoLarge : shardGeoSmall, shMat);
        shard.position.set(px, yOff, pz);
        shard.rotation.set(0.3 + rand() * 0.8, ang + rand() * 0.6, 0.2 + rand() * 0.7);
        shard.scale.set(1.0 + (rand() - 0.5) * 0.25, 0.8 + rand() * 0.4, 1.0 + (rand() - 0.5) * 0.25);
        shard.userData.allowFloat = true;
        ringOuterOffset.add(shard);

        if (isLarge) {
            const pullAng = ang + 0.32;
            const pRim = [
                Math.cos(pullAng) * L.rBezelOuter * 1.08,
                yOff * 0.25,
                Math.sin(pullAng) * L.rBezelOuter * 1.08
            ];
            const tidalGeo = makeLightningBoltGeo([px, yOff, pz], pRim, {
                segments: 7, jaggedness: 0.06 * L.R, radius: 0.015 * L.R, branches: 1, seed: 31 + i * 17
            });
            const tidalMesh = makeMesh(`vfx_tidal_stream_${i + 1}`, tidalGeo, matTidalMask, false);
            tidalMesh.userData.allowFloat = true;
            ringOuterOffset.add(tidalMesh);
            tidalGeo.dispose();
        }
    }
    shardGeoLarge.dispose();
    shardGeoSmall.dispose();

    addSocket('vfx_origin', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(corePivot, { name: 'col_singularity_core', type: 'sphere', parentNode: corePivot, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_singularity_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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