// Asset: singularity_orb | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Volumetric Singularity Orb VFX with Event Horizon Core, Counter-Rotating Accretion Arcs & Relativistic Polar Jets
// Archetype: vfx_signifier | Rig: rotary_mechanism | Pivot: center (locked)

export const meta = {
    id: 'singularity_orb',
    name: 'Singularity Orb',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.20, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['volumetric_vfx', 'rotary_singularity', 'gravity_well', 'night_beacon'],
    sceneTags: ['vfx', 'singularity', 'orb', 'black_hole', 'gravity', 'vortex', 'arcane', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'void_violet', options: ['void_violet', 'event_horizon', 'astral_cyan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        ringTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasPolarJets: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Void Singularity', values: { colorway: 'void_violet', accentColor: '', radius: 1.0, ringTiers: 2, shardCount: 6, hasPolarJets: true, nightMode: false } },
        compact_min: { label: 'Compact Gravity Core', values: { colorway: 'astral_cyan', accentColor: '', radius: 0.75, ringTiers: 1, shardCount: 4, hasPolarJets: false, nightMode: false } },
        grand_max: { label: 'Supermassive Quasar', values: { colorway: 'event_horizon', accentColor: '', radius: 1.35, ringTiers: 3, shardCount: 8, hasPolarJets: true, nightMode: false } },
        night_or_state: { label: 'Night Horizon Surge', values: { colorway: 'void_violet', accentColor: '#C04DFF', radius: 1.05, ringTiers: 2, shardCount: 6, hasPolarJets: true, nightMode: true } },
        alt_silhouette: { label: 'Solar Astrolabe Collapse', values: { colorway: 'event_horizon', accentColor: '#FF9E2C', radius: 1.20, ringTiers: 3, shardCount: 8, hasPolarJets: false, nightMode: false } }
    },
    relatedAssets: ['arcane_portal_gate', 'gravity_beacon_pylon', 'astral_mage_staff', 'void_rift_vortex'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeRoundedBox, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        inferPropVfxRoleProfile, registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['void_violet', 'event_horizon', 'astral_cyan'], 'void_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const ringTiers = clampInt(options.ringTiers, 1, 3, 2);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasPolarJets = options.hasPolarJets !== undefined ? Boolean(options.hasPolarJets) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, ringTiers, shardCount, hasPolarJets, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        void_violet: {
            ramp: ['#FFFFFF', '#E5B8FF', '#9B30FF', '#24054A'],
            glow: '#B84DFF',
            alloy: '#262A36',
            brass: '#C99A4E',
            stone: '#2E2B3D'
        },
        event_horizon: {
            ramp: ['#FFFFFF', '#FFE08A', '#FF6A1A', '#4D0F08'],
            glow: '#FF8C24',
            alloy: '#282524',
            brass: '#D4A24C',
            stone: '#38302D'
        },
        astral_cyan: {
            ramp: ['#FFFFFF', '#A8F9FF', '#0095FF', '#0B1B4D'],
            glow: '#00E5FF',
            alloy: '#202B38',
            brass: '#B8C4D0',
            stone: '#2A3542'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.void_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S: radius,
        rCore: 0.30 * radius,
        rPolarCollar: 0.16 * radius,
        polarY: 0.27 * radius,
        rInnerRing: 0.56 * radius,
        rMidRing: 0.78 * radius,
        rOuterRing: 0.98 * radius,
        rShardOrbit: 0.84 * radius,
        rMoteOrbit: 0.42 * radius,
        jetHeight: 0.62 * radius,
        rJetBot: 0.08 * radius,
        rJetTop: 0.26 * radius
    });

    const texAccretion = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texLensing = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texJet = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texArcFlipbook = makeVfxFlipbookTexture('electric_arc', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matVoidCore = makeMat('mat_singularity_core', 'emissive_core', {
        color: '#080710', roughness: 0.08, metalness: 0.45,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.35 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16, nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });
    const matPhotonHalo = makeMat('mat_photon_halo', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matDarkAlloy = makeMat('mat_containment_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matBrassTrim = makeMat('mat_containment_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matShardStone = makeMat('mat_gravity_shard', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, microKind: 'stone'
    });
    const matAccretionMask = makeMat('mat_accretion_mask', 'emissive_core', {
        color: '#FFFFFF', map: texAccretion, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matLensingMask = makeMat('mat_lensing_mask', 'emissive_core', {
        color: '#FFFFFF', map: texLensing, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matJetMask = makeMat('mat_polar_jet_mask', 'emissive_core', {
        color: '#FFFFFF', map: texJet, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matArcMask = makeMat('mat_arc_flipbook_mask', 'emissive_core', {
        color: '#FFFFFF', map: texArcFlipbook, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matMoteGlow = makeMat('mat_plasma_mote', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });

    registerMaterialEffect(matAccretionMask, { scrollUV: [0.65, 0], pulseHz: 1.6, pulseAmpRange: [0.75, 1.35] });
    registerMaterialEffect(matLensingMask, { scrollUV: [-0.40, 0], pulseHz: 1.3, pulseAmpRange: [0.75, 1.25] });
    registerMaterialEffect(matJetMask, { scrollUV: [0, -1.6], pulseHz: 1.9, pulseAmpRange: [0.75, 1.35] });
    registerMaterialEffect(matArcMask, { flipbookGrid: [4, 4], flipbookFps: roleProfile.materialEffects.flipbookFps || 18, pulseHz: 2.2, pulseAmpRange: [0.80, 1.40] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.void_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_containment_alloy) matByName.mat_containment_alloy.color.set(p.alloy);
        if (matByName.mat_containment_brass) matByName.mat_containment_brass.color.set(p.brass);
        if (matByName.mat_gravity_shard) matByName.mat_gravity_shard.color.set(p.stone);
        if (matByName.mat_photon_halo) matByName.mat_photon_halo.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_singularity_core', 0.16, 0.35],
            ['mat_photon_halo', 0.78, 1.55],
            ['mat_accretion_mask', 0.85, 1.65],
            ['mat_lensing_mask', 0.75, 1.50],
            ['mat_polar_jet_mask', 0.80, 1.60],
            ['mat_arc_flipbook_mask', 0.90, 1.75],
            ['mat_plasma_mote', 0.90, 1.70]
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
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const orbGeo = new THREE.IcosahedronGeometry(L.rCore, 2);
    const shellPair = makeVolumetricShellPair('singularity_event_horizon', orbGeo, matVoidCore, matPhotonHalo, { coreScale: 0.76 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(shellPair.group);
    orbGeo.dispose();

    const polarPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        polarPts.push([Math.cos(a) * L.rPolarCollar, 0, Math.sin(a) * L.rPolarCollar]);
    }
    const polarRingGeo = makeTaperedTube(polarPts, 0.022 * L.S, 20, 8, { closed: true, profile: 'rect', aspect: 0.72 });
    for (const [idx, sgn] of [1, -1].entries()) {
        const pCollar = markNamedPart(makeMesh(`polar_containment_ring_${idx === 0 ? 'north' : 'south'}`, polarRingGeo, matDarkAlloy));
        pCollar.position.set(0, sgn * L.polarY, 0);
        pCollar.userData.allowFloat = true;
        corePivot.add(pCollar);
    }
    polarRingGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.044 * L.S, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.42;
        const mote = makeMesh(`plasma_mote_${m + 1}`, moteGeo, matMoteGlow, false);
        mote.position.set(
            Math.cos(ma) * L.rMoteOrbit,
            (m % 2 === 0 ? 0.14 : -0.11) * L.S + (rand() - 0.5) * 0.05 * L.S,
            Math.sin(ma) * L.rMoteOrbit
        );
        mote.rotation.set(rand() * 0.6, ma, rand() * 0.6);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const innerTiltOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_tilt_offset', { rot: [0.22, 0, -0.14], pos: [0, 0, 0] });

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInnerRing * 0.76, L.rInnerRing * 1.14, 0.11 * L.S, {
            arcDeg: 106, startDeg: a * 120, waveCount: 3, waveAmp: 0.025 * L.S
        });
        const arcM = makeMesh(`accretion_sector_arc_${a + 1}`, arcGeo, matAccretionMask, false);
        arcM.userData.allowFloat = true;
        innerTiltOffset.add(arcM);
        arcGeo.dispose();
    }

    const claspGeo = makeRoundedBox(0.085 * L.S, 0.068 * L.S, 0.085 * L.S, 0.016 * L.S, { segments: 2, smoothness: 2.2 });
    for (let g = 0; g < 3; g++) {
        const startRad = (g * 120 + 18) * Math.PI / 180;
        const spanRad = 84 * Math.PI / 180;
        const segPts = [];
        for (let s = 0; s <= 10; s++) {
            const ang = startRad + (s / 10) * spanRad;
            segPts.push([Math.cos(ang) * L.rInnerRing, 0, Math.sin(ang) * L.rInnerRing]);
        }
        const gimbalGeo = makeTaperedTube(segPts, 0.026 * L.S, 14, 8, { profile: 'rect', aspect: 0.65 });
        const gimbalMesh = makeMesh(`inner_gimbal_arc_${g + 1}`, gimbalGeo, matDarkAlloy);
        gimbalMesh.userData.allowFloat = true;
        innerTiltOffset.add(gimbalMesh);
        gimbalGeo.dispose();

        const midAng = startRad + spanRad * 0.5;
        const clasp = makeMesh(`inner_gimbal_clasp_${g + 1}`, claspGeo, matBrassTrim);
        clasp.position.set(Math.cos(midAng) * L.rInnerRing, 0, Math.sin(midAng) * L.rInnerRing);
        clasp.rotation.y = -midAng;
        clasp.userData.allowFloat = true;
        innerTiltOffset.add(clasp);
    }
    claspGeo.dispose();

    const finGeo = makeRoundedBox(0.16 * L.S, 0.042 * L.S, 0.095 * L.S, 0.010 * L.S, { segments: 2, smoothness: 2.2, taper: 0.72 });
    const heroFin = markNamedPart(makeMesh('gravity_telemetry_fin', finGeo, matBrassTrim));
    heroFin.position.set(L.rInnerRing * 1.08, 0.03 * L.S, 0.08 * L.S);
    heroFin.rotation.set(0.12, -0.25, 0.35);
    heroFin.userData.allowFloat = true;
    innerTiltOffset.add(heroFin);
    finGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.095 * L.S, 1)));
    const collarGeo = makeRoundedBox(0.12 * L.S, 0.034 * L.S, 0.12 * L.S, 0.009 * L.S, { segments: 2, smoothness: 2.2 });
    for (let i = 0; i < shardCount; i++) {
        const ang = (i / shardCount) * Math.PI * 2 + 0.18;
        const elev = ((i % 3) - 1) * 0.16 * L.S + (rand() - 0.5) * 0.04 * L.S;
        const orbitR = L.rShardOrbit * (0.94 + (i % 2) * 0.12);
        const sx = Math.cos(ang) * orbitR;
        const sz = Math.sin(ang) * orbitR;
        const rx = (rand() - 0.5) * 0.35 + 0.22;
        const rz = (rand() - 0.5) * 0.35 - 0.15;

        const shard = makeMesh(`gravity_monolith_shard_${i + 1}`, shardGeo, matShardStone);
        shard.position.set(sx, elev, sz);
        shard.rotation.set(rx, -ang, rz);
        shard.scale.set(0.85, 1.45, 0.85);
        shard.userData.allowFloat = true;
        ringOuterPivot.add(shard);

        const band = makeMesh(`shard_containment_band_${i + 1}`, collarGeo, matBrassTrim);
        band.position.set(sx, elev, sz);
        band.rotation.set(rx, -ang, rz);
        band.userData.allowFloat = true;
        ringOuterPivot.add(band);
    }
    shardGeo.dispose();
    collarGeo.dispose();

    if (ringTiers >= 2) {
        const midTiltOffset = makeOffsetGroup(ringOuterPivot, 'lensing_tier_offset', { rot: [-0.46, 0.32, 0.26], pos: [0, 0, 0] });
        const vaneGeo = makeRoundedBox(0.055 * L.S, 0.036 * L.S, 0.14 * L.S, 0.008 * L.S, { segments: 2, smoothness: 2.2 });
        for (let a = 0; a < 3; a++) {
            const lensGeo = makeShockwaveRingGeo(L.rMidRing * 0.88, L.rMidRing * 1.12, 0.08 * L.S, {
                arcDeg: 102, startDeg: a * 120 + 20, waveCount: 2, waveAmp: 0.018 * L.S
            });
            const lensM = makeMesh(`lensing_halo_arc_${a + 1}`, lensGeo, matLensingMask, false);
            lensM.userData.allowFloat = true;
            midTiltOffset.add(lensM);
            lensGeo.dispose();

            const va = (a * 120 + 71) * Math.PI / 180;
            const vane = makeMesh(`lensing_stabilizer_vane_${a + 1}`, vaneGeo, matDarkAlloy);
            vane.position.set(Math.cos(va) * L.rMidRing, 0, Math.sin(va) * L.rMidRing);
            vane.rotation.y = -va;
            vane.userData.allowFloat = true;
            midTiltOffset.add(vane);
        }
        vaneGeo.dispose();
    }

    if (ringTiers >= 3) {
        const outerTiltOffset = makeOffsetGroup(ringOuterPivot, 'astrolabe_tier_offset', { rot: [0.58, -0.44, -0.34], pos: [0, 0, 0] });
        const pylonGeo = makeRoundedBox(0.095 * L.S, 0.095 * L.S, 0.13 * L.S, 0.016 * L.S, { segments: 2, smoothness: 2.2 });
        for (let q = 0; q < 4; q++) {
            const startRad = (q * 90 + 12) * Math.PI / 180;
            const spanRad = 66 * Math.PI / 180;
            const arcPts = [];
            for (let s = 0; s <= 10; s++) {
                const ang = startRad + (s / 10) * spanRad;
                arcPts.push([Math.cos(ang) * L.rOuterRing, 0, Math.sin(ang) * L.rOuterRing]);
            }
            const cageGeo = makeTaperedTube(arcPts, 0.028 * L.S, 14, 8, { profile: 'rect', aspect: 0.70 });
            const cageMesh = makeMesh(`outer_astrolabe_arc_${q + 1}`, cageGeo, matDarkAlloy);
            cageMesh.userData.allowFloat = true;
            outerTiltOffset.add(cageMesh);
            cageGeo.dispose();

            const pa = q * Math.PI * 0.5;
            const pylon = makeMesh(`astrolabe_anchor_pylon_${q + 1}`, pylonGeo, matBrassTrim);
            pylon.position.set(Math.cos(pa) * L.rOuterRing, 0, Math.sin(pa) * L.rOuterRing);
            pylon.rotation.y = -pa;
            pylon.userData.allowFloat = true;
            outerTiltOffset.add(pylon);
        }
        pylonGeo.dispose();

        for (const [bIdx, sgn] of [1, -1].entries()) {
            const boltGeo = makeLightningBoltGeo(
                [sgn * L.rOuterRing * 0.92, 0, 0],
                [sgn * L.rCore * 1.10, sgn * 0.08 * L.S, 0.06 * L.S],
                { segments: 8, jaggedness: 0.065 * L.S, radius: 0.016 * L.S, branches: 1, seed: 41 + bIdx * 17 }
            );
            const boltMesh = makeMesh(`astrolabe_discharge_arc_${bIdx + 1}`, boltGeo, matArcMask, false);
            boltMesh.userData.allowFloat = true;
            outerTiltOffset.add(boltMesh);
            boltGeo.dispose();
        }
    }

    if (hasPolarJets) {
        const jetGeo = makeErodedVortexGeo(L.rJetBot, L.rJetTop, L.jetHeight, { radialSeg: 18, heightSeg: 7, twistTurns: 1.35, waistPinch: 0.22 });
        const capGeo = makeRoundedBox(0.11 * L.S, 0.055 * L.S, 0.11 * L.S, 0.014 * L.S, { segments: 2, smoothness: 2.2, taper: 0.78 });
        for (const [jIdx, sgn] of [1, -1].entries()) {
            const jetMesh = markNamedPart(makeMesh(`relativistic_polar_jet_${jIdx === 0 ? 'north' : 'south'}`, jetGeo, matJetMask, false));
            jetMesh.position.set(0, sgn * (L.polarY + 0.02 * L.S), 0);
            if (sgn < 0) jetMesh.rotation.z = Math.PI;
            jetMesh.userData.allowFloat = true;
            ringInnerPivot.add(jetMesh);

            const cap = makeMesh(`polar_emitter_nozzle_${jIdx === 0 ? 'north' : 'south'}`, capGeo, matBrassTrim);
            cap.position.set(0, sgn * (L.polarY + 0.045 * L.S), 0);
            if (sgn < 0) cap.rotation.z = Math.PI;
            cap.userData.allowFloat = true;
            corePivot.add(cap);

            const pBoltGeo = makeLightningBoltGeo(
                [0, sgn * L.polarY, 0],
                [sgn * L.rInnerRing * 0.85, sgn * 0.12 * L.S, sgn * 0.18 * L.S],
                { segments: 7, jaggedness: 0.055 * L.S, radius: 0.014 * L.S, branches: 1, seed: 83 + jIdx * 29 }
            );
            const pBolt = makeMesh(`polar_gravity_arc_${jIdx + 1}`, pBoltGeo, matArcMask, false);
            pBolt.userData.allowFloat = true;
            ringInnerPivot.add(pBolt);
            pBoltGeo.dispose();
        }
        jetGeo.dispose();
        capGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'], provides: 'vfx_status' });
    addAutoCollider(animGroup, { name: 'col_singularity_orb', type: 'sphere', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}