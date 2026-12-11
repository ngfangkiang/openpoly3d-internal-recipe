// Asset: thunderhead_storm_cloud | Pack: weather_sky_vfx_pack | OpenPoly3D V1.0 Recipe
// Sculpted cumulonimbus thunderhead with branched 3D lightning, counter-rotating squall & electric-arc bands, and rain veil.
export const meta = {
    id: 'thunderhead_storm_cloud',
    name: 'Thunderhead Storm Cloud',
    pack: 'weather_sky_vfx_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['weather_vfx', 'lightning_emitter', 'ambient_storm', 'night_beacon'],
    sceneTags: ['vfx', 'weather', 'storm', 'cloud', 'lightning', 'rain', 'sky'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tempest_slate', options: ['tempest_slate', 'monsoon_indigo', 'volcanic_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        boltCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        hasRainCurtain: { type: 'boolean', group: 'structure', default: true },
        hasAnvilCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Tempest Thunderhead', values: { colorway: 'tempest_slate', accentColor: '', radius: 1.0, boltCount: 3, hasRainCurtain: true, hasAnvilCrown: true, nightMode: false } },
        compact_min: { label: 'Compact Squall Puff', values: { colorway: 'monsoon_indigo', accentColor: '', radius: 0.75, boltCount: 1, hasRainCurtain: false, hasAnvilCrown: false, nightMode: false } },
        grand_max: { label: 'Supercell Anvil Storm', values: { colorway: 'tempest_slate', accentColor: '#FFE066', radius: 1.35, boltCount: 5, hasRainCurtain: true, hasAnvilCrown: true, nightMode: false } },
        night_or_state: { label: 'Midnight Lightning Surge', values: { colorway: 'monsoon_indigo', accentColor: '#00E5FF', radius: 1.05, boltCount: 4, hasRainCurtain: true, hasAnvilCrown: true, nightMode: true } },
        alt_silhouette: { label: 'Volcanic Ash Plume', values: { colorway: 'volcanic_ash', accentColor: '#FF9E2C', radius: 1.2, boltCount: 4, hasRainCurtain: false, hasAnvilCrown: true, nightMode: false } }
    },
    relatedAssets: ['golden_arcane_vortex_rune', 'rainbow_sunburst_cloud', 'cyclone_wind_vortex', 'aurora_sky_ribbon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, mountPivotAtLocal,
        makeSmoothBlob, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions,
        inferPropVfxRoleProfile, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tempest_slate', 'monsoon_indigo', 'volcanic_ash'], 'tempest_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const boltCount = clampInt(options.boltCount, 1, 5, 3);
    const hasRainCurtain = options.hasRainCurtain !== undefined ? Boolean(options.hasRainCurtain) : true;
    const hasAnvilCrown = options.hasAnvilCrown !== undefined ? Boolean(options.hasAnvilCrown) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, boltCount, hasRainCurtain, hasAnvilCrown, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        tempest_slate: {
            belly: '#1B2230', base: '#3C4658', mid: '#5D6B82', crown: '#A4B3C7', hail: '#D6F0FF',
            glow: '#4CC9FF', ramp: ['#FFFFFF', '#B5F3FF', '#3AA8FF', '#192B68'],
            rainRamp: ['#E2F6FF', '#8CC8E8', '#4A7CA5', '#1E324A']
        },
        monsoon_indigo: {
            belly: '#171C2E', base: '#303B5E', mid: '#4E5D88', crown: '#92A6CE', hail: '#CBEBFF',
            glow: '#00E5FF', ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#181052'],
            rainRamp: ['#DCF7FF', '#73C2E8', '#39699E', '#182848']
        },
        volcanic_ash: {
            belly: '#21191C', base: '#42363A', mid: '#635458', crown: '#998A8E', hail: '#FFD9B3',
            glow: '#FF9E2C', ramp: ['#FFFFFF', '#FFE484', '#FF6B1A', '#5E1108'],
            rainRamp: ['#FFE8CC', '#D6996A', '#8C4D33', '#361A16']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tempest_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        cloudBaseY: 0.14 * radius,
        cloudMidY: 0.36 * radius,
        anvilY: 0.64 * radius,
        coreY: 0.08 * radius,
        boltTopY: 0.06 * radius,
        boltBotY: -0.92 * radius,
        rainTopY: 0.04 * radius,
        rainH: 0.84 * radius,
        rBelly: 0.62 * radius,
        rRingOuter: 0.86 * radius,
        rRingInner: 0.50 * radius,
        rCoreOrb: 0.24 * radius,
        rBolt: 0.025 * radius
    });

    const texWind = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texBolt = makeVfxAlphaGradient('vertical_fade', { size: 128, wrap: 'clamp', steps: 4, colorRamp: pal.ramp });
    const texRain = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.rainRamp });
    const texArcFlip = makeVfxFlipbookTexture('electric_arc', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBelly = makeMat('mat_cloud_belly', 'stone_mineral', {
        color: pal.belly, roughness: 0.90, metalness: 0.04, aoMode: 'cool', aoAxis: 'y', aoBottom: 0.62, aoTop: 0.96
    });
    const matCloudBase = makeMat('mat_cloud_base', 'primary_surface', {
        color: pal.base, roughness: 0.88, metalness: 0.02, aoMode: 'cool', aoAxis: 'y', aoBottom: 0.64, aoTop: 1.04
    });
    const matCloudMid = makeMat('mat_cloud_mid', 'primary_surface', {
        color: pal.mid, roughness: 0.84, metalness: 0.02, aoMode: 'cool', aoAxis: 'y', aoBottom: 0.72, aoTop: 1.08
    });
    const matCloudCrown = makeMat('mat_cloud_crown', 'secondary_trim', {
        color: pal.crown, roughness: 0.78, metalness: 0.03, aoMode: 'warm', aoAxis: 'y', aoBottom: 0.80, aoTop: 1.12
    });
    const matHail = makeMat('mat_hail_crystal', 'glass_clear', {
        color: pal.hail, roughness: 0.12, metalness: 0.18
    });
    const matBoltCore = makeMat('mat_bolt_core', 'emissive_core', {
        color: '#FFFFFF', map: texBolt, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matWindArc = makeMat('mat_wind_arc', 'emissive_core', {
        color: '#FFFFFF', map: texWind, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.24, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matArcFlip = makeMat('mat_electric_arc', 'emissive_core', {
        color: '#FFFFFF', map: texArcFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matRainMask = makeMat('mat_rain_veil', 'emissive_core', {
        color: '#FFFFFF', map: texRain, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.28, metalness: 0.0,
        emissive: pal.hail, emissiveIntensity: nightMode ? 0.55 : 0.22,
        dayEmissive: pal.hail, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const fxCfg = roleProfile.materialEffects || { scrollUV: [0.4, 0], pulseHz: 1.6, pulseAmpRange: [0.75, 1.35], flipbookFps: 18 };
    registerMaterialEffect(matWindArc, { scrollUV: [0.42, 0], pulseHz: fxCfg.pulseHz, pulseAmpRange: fxCfg.pulseAmpRange });
    registerMaterialEffect(matArcFlip, { flipbookGrid: [4, 4], flipbookFps: fxCfg.flipbookFps || 18, pulseHz: 2.2, pulseAmpRange: [0.80, 1.40] });
    registerMaterialEffect(matRainMask, { scrollUV: [0, -2.2], pulseHz: 1.1, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tempest_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cloud_belly) matByName.mat_cloud_belly.color.set(p.belly);
        if (matByName.mat_cloud_base) matByName.mat_cloud_base.color.set(p.base);
        if (matByName.mat_cloud_mid) matByName.mat_cloud_mid.color.set(p.mid);
        if (matByName.mat_cloud_crown) matByName.mat_cloud_crown.color.set(p.crown);
        if (matByName.mat_hail_crystal) matByName.mat_hail_crystal.color.set(p.hail);
        for (const [mName, dInt, nInt] of [
            ['mat_bolt_core', 0.95, 1.85],
            ['mat_wind_arc', 0.65, 1.35],
            ['mat_electric_arc', 0.90, 1.75],
            ['mat_core_solid', 0.95, 1.80],
            ['mat_halo_blend', 0.60, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
        if (matByName.mat_rain_veil) {
            setDayEmissive(matByName.mat_rain_veil, p.hail, 0.22);
            setNightEmissive(matByName.mat_rain_veil, g, 0.55);
        }
    });

    const idleCfg = roleProfile.idleMotion || { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.7 };
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: idleCfg.bobAmpMeters || 0.06, bobHz: idleCfg.bobHz || 0.65 }
    }));

    // Dark storm-eye underbelly backing disc for daylight/snow lightning contrast
    const bellyGeo = makeLatheProfile([
        [0, -0.04 * L.R],
        [L.rBelly * 0.88, -0.04 * L.R],
        [L.rBelly * 1.04, 0.04 * L.R],
        [L.rBelly * 0.92, 0.14 * L.R],
        [0, 0.16 * L.R]
    ], 20);
    const bellyMesh = markNamedPart(makeMesh('cloud_belly_backing', bellyGeo, matBelly));
    bellyMesh.position.set(0, L.cloudBaseY - 0.06 * L.R, 0);
    bellyMesh.userData.allowFloat = true;
    floatPivot.add(bellyMesh);
    bellyGeo.dispose();

    // Primary base cloud ring (6 sculpted cumulonimbus base lobes, flat-bottomed condensation shelf)
    const baseLobes = [
        { pos: [0.58, 0.14, 0.24], r: 0.42, sx: 1.18, sy: 0.62, sz: 1.02, seed: 11 },
        { pos: [-0.62, 0.15, 0.18], r: 0.44, sx: 1.15, sy: 0.64, sz: 1.06, seed: 23 },
        { pos: [0.12, 0.13, 0.48], r: 0.40, sx: 1.24, sy: 0.58, sz: 0.96, seed: 37 },
        { pos: [-0.14, 0.14, -0.46], r: 0.43, sx: 1.22, sy: 0.60, sz: 1.02, seed: 47 },
        { pos: [0.54, 0.16, -0.34], r: 0.38, sx: 1.12, sy: 0.64, sz: 1.04, seed: 59 },
        { pos: [-0.52, 0.15, -0.36], r: 0.39, sx: 1.10, sy: 0.62, sz: 1.00, seed: 71 }
    ];
    for (const [idx, cfg] of baseLobes.entries()) {
        const g = makeSmoothBlob(cfg.r * L.R, {
            wSeg: 14, hSeg: 10, amp: 0.11, freq: 2.3, scaleX: cfg.sx, scaleY: cfg.sy, scaleZ: cfg.sz, seed: cfg.seed
        });
        const m = makeMesh(`cloud_base_lobe_${idx + 1}`, g, matCloudBase);
        m.position.set(cfg.pos[0] * L.R, cfg.pos[1] * L.R, cfg.pos[2] * L.R);
        m.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.3, (rand() - 0.5) * 0.08);
        m.userData.allowFloat = true;
        floatPivot.add(m);
        g.dispose();
    }

    // Secondary mid-body convective cumulus billows (asymmetric focal turret toward +X/+Z, full 360-degree volume)
    const midPuffs = [
        { pos: [0.18, 0.40, 0.10], r: 0.46, sx: 1.14, sy: 0.92, sz: 1.04, seed: 101 },
        { pos: [-0.36, 0.35, 0.12], r: 0.41, sx: 1.08, sy: 0.84, sz: 1.02, seed: 113 },
        { pos: [-0.08, 0.37, -0.26], r: 0.42, sx: 1.16, sy: 0.86, sz: 0.98, seed: 127 },
        { pos: [0.46, 0.31, -0.14], r: 0.34, sx: 1.06, sy: 0.78, sz: 1.04, seed: 139 },
        { pos: [-0.48, 0.29, -0.18], r: 0.33, sx: 1.04, sy: 0.76, sz: 1.00, seed: 151 }
    ];
    for (const [idx, cfg] of midPuffs.entries()) {
        const g = makeSmoothBlob(cfg.r * L.R, {
            wSeg: 14, hSeg: 10, amp: 0.13, freq: 2.5, scaleX: cfg.sx, scaleY: cfg.sy, scaleZ: cfg.sz, seed: cfg.seed
        });
        const m = makeMesh(`cloud_mid_puff_${idx + 1}`, g, matCloudMid);
        m.position.set(cfg.pos[0] * L.R, cfg.pos[1] * L.R, cfg.pos[2] * L.R);
        m.rotation.set((rand() - 0.5) * 0.10, (rand() - 0.5) * 0.35, (rand() - 0.5) * 0.10);
        m.userData.allowFloat = true;
        floatPivot.add(m);
        g.dispose();
    }

    // Volumetric storm-eye energy core (single BLEND halo wrapping opaque faceted core)
    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCoreOrb, 1));
    const corePair = makeVolumetricShellPair('vfx_storm_eye', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.70 });
    corePair.group.position.set(0, L.coreY, 0);
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(corePair.group);
    coreGeo.dispose();

    // Outer counter-rotating squall wind ring (sector-split MASK arcs)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', floatPivot, [0, L.cloudBaseY - 0.08 * L.R, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rRingOuter * 0.76, L.rRingOuter * 1.04, 0.11 * L.R, {
            radialSeg: 12, ringSeg: 2, arcDeg: 100, startDeg: a * 120, waveCount: 2, waveAmp: 0.04 * L.R
        });
        const arcM = makeMesh(`vfx_squall_arc_${a + 1}`, arcGeo, matWindArc, false);
        arcM.userData.allowFloat = true;
        ringOuterPivot.add(arcM);
        arcGeo.dispose();
    }

    // Inner counter-rotating crackling electric-arc ring (4x4 flipbook MASK arcs + static motes)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', floatPivot, [0, L.coreY - 0.14 * L.R, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 1.2 }
    }));
    for (let a = 0; a < 3; a++) {
        const elecGeo = makeShockwaveRingGeo(L.rRingInner * 0.72, L.rRingInner * 1.06, 0.14 * L.R, {
            radialSeg: 12, ringSeg: 2, arcDeg: 94, startDeg: a * 120 + 22, waveCount: 3, waveAmp: 0.03 * L.R
        });
        const elecM = makeMesh(`vfx_electric_arc_${a + 1}`, elecGeo, matArcFlip, false);
        elecM.userData.allowFloat = true;
        ringInnerPivot.add(elecM);
        elecGeo.dispose();
    }

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.048 * L.R, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_static_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * L.rRingInner * 0.92, (m % 2 === 0 ? 0.10 : -0.10) * L.R, Math.sin(ma) * L.rRingInner * 0.92);
        mote.userData.allowFloat = true;
        ringInnerPivot.add(mote);
    }
    moteGeo.dispose();

    // Branched 3D lightning bolts descending from the dark storm belly
    const boltAnchors = [
        { a: [0.02, L.boltTopY, 0.04], b: [-0.08, L.boltBotY, 0.10], seed: 301, rScale: 1.15 },
        { a: [0.34, L.boltTopY + 0.02 * L.R, 0.18], b: [0.46, L.boltBotY * 0.84, 0.24], seed: 317, rScale: 0.88 },
        { a: [-0.32, L.boltTopY + 0.02 * L.R, -0.16], b: [-0.42, L.boltBotY * 0.86, -0.22], seed: 331, rScale: 0.90 },
        { a: [0.16, L.boltTopY + 0.01 * L.R, -0.30], b: [0.24, L.boltBotY * 0.78, -0.38], seed: 349, rScale: 0.82 },
        { a: [-0.24, L.boltTopY + 0.01 * L.R, 0.28], b: [-0.34, L.boltBotY * 0.80, 0.36], seed: 367, rScale: 0.82 }
    ];
    for (let i = 0; i < boltCount; i++) {
        const cfg = boltAnchors[i];
        const pA = [cfg.a[0] * L.R, cfg.a[1], cfg.a[2] * L.R];
        const pB = [cfg.b[0] * L.R, cfg.b[1], cfg.b[2] * L.R];
        const boltGeo = makeLightningBoltGeo(pA, pB, {
            segments: 7, jaggedness: 0.13 * L.R, radius: L.rBolt * cfg.rScale, branches: i === 0 ? 3 : 2, seed: cfg.seed
        });
        const boltM = markNamedPart(makeMesh(`vfx_lightning_bolt_${i + 1}`, boltGeo, matBoltCore, false));
        boltM.userData.allowFloat = true;
        floatPivot.add(boltM);
        boltGeo.dispose();
    }

    // Optional sunlit cumulonimbus anvil crown & orbiting faceted hailstones
    if (hasAnvilCrown) {
        const anvilGeo = makeSmoothBlob(0.42 * L.R, {
            wSeg: 16, hSeg: 10, amp: 0.10, freq: 2.1, scaleX: 1.62, scaleY: 0.42, scaleZ: 1.18, seed: 211
        });
        const anvilM = markNamedPart(makeMesh('cloud_anvil_cap', anvilGeo, matCloudCrown));
        anvilM.position.set(0.08 * L.R, L.anvilY, 0.02 * L.R);
        anvilM.rotation.set(0.04, 0.18, -0.05);
        anvilM.userData.allowFloat = true;
        floatPivot.add(anvilM);
        anvilGeo.dispose();

        const crownTurrets = [
            { pos: [0.22, 0.74, 0.06], r: 0.28, sx: 1.12, sy: 0.88, sz: 1.04, seed: 223 },
            { pos: [-0.26, 0.68, -0.08], r: 0.24, sx: 1.18, sy: 0.72, sz: 1.06, seed: 229 },
            { pos: [0.02, 0.64, -0.26], r: 0.22, sx: 1.15, sy: 0.68, sz: 1.02, seed: 239 }
        ];
        for (const [idx, cfg] of crownTurrets.entries()) {
            const g = makeSmoothBlob(cfg.r * L.R, {
                wSeg: 12, hSeg: 8, amp: 0.12, freq: 2.4, scaleX: cfg.sx, scaleY: cfg.sy, scaleZ: cfg.sz, seed: cfg.seed
            });
            const m = makeMesh(`cloud_anvil_turret_${idx + 1}`, g, matCloudCrown);
            m.position.set(cfg.pos[0] * L.R, cfg.pos[1] * L.R, cfg.pos[2] * L.R);
            m.userData.allowFloat = true;
            floatPivot.add(m);
            g.dispose();
        }

        const hailGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.065 * L.R, 0)));
        for (let h = 0; h < 4; h++) {
            const ha = (h / 4) * Math.PI * 2 + 0.65;
            const hail = makeMesh(`vfx_hail_shard_${h + 1}`, hailGeo, matHail);
            hail.position.set(Math.cos(ha) * L.rRingOuter * 0.96, (0.06 + (h % 2) * 0.14) * L.R, Math.sin(ha) * L.rRingOuter * 0.96);
            hail.rotation.set(0.35 * h, ha, 0.28);
            hail.userData.allowFloat = true;
            ringOuterPivot.add(hail);
        }
        hailGeo.dispose();
    }

    // Optional downpour rain veil & sculpted 3D teardrop streaks
    if (hasRainCurtain) {
        const veilGeo = makeErodedVortexGeo(0.58 * L.R, 0.44 * L.R, L.rainH, {
            radialSeg: 18, heightSeg: 6, twistTurns: 0.18, waistPinch: 0.04
        });
        const veilM = markNamedPart(makeMesh('vfx_rain_veil', veilGeo, matRainMask, false));
        veilM.position.set(0, L.rainTopY - L.rainH, 0);
        veilM.userData.allowFloat = true;
        floatPivot.add(veilM);
        veilGeo.dispose();

        const dropGeo = makeLatheProfile([
            [0, -0.055 * L.R],
            [0.022 * L.R, -0.032 * L.R],
            [0.020 * L.R, 0.0],
            [0.008 * L.R, 0.042 * L.R],
            [0, 0.065 * L.R]
        ], 8);
        for (let d = 0; d < 6; d++) {
            const da = (d / 6) * Math.PI * 2 + 0.25;
            const rDrop = (0.28 + (d % 2) * 0.22) * L.R;
            const drop = makeMesh(`vfx_rain_drop_${d + 1}`, dropGeo, matHail, false);
            drop.position.set(Math.cos(da) * rDrop, (-0.18 - (d % 3) * 0.20) * L.R, Math.sin(da) * rDrop);
            drop.rotation.z = -0.14;
            drop.userData.allowFloat = true;
            floatPivot.add(drop);
        }
        dropGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(floatPivot, { name: 'col_storm_cloud', type: 'box', parentNode: floatPivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}