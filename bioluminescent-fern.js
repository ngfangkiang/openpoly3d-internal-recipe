// Asset: bioluminescent_fern | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi alien bioluminescent fern on basalt-moss mound with layered arched fronds, glowing vein beads, and coiled fiddleheads.
export const meta = {
    id: 'bioluminescent_fern',
    name: 'Bioluminescent Fern',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'bioluminescent_glow', 'foliage_cluster'],
    sceneTags: ['fern', 'bioluminescent', 'alien', 'flora', 'nature', 'plant', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyan_abyss', options: ['cyan_abyss', 'magenta_nebula', 'amber_spore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frondSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        frondTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasSporeFiddleheads: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Cyan Fern',
            values: { colorway: 'cyan_abyss', accentColor: '', frondSpread: 1.0, frondTiers: 2, hasSporeFiddleheads: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Sprout Clump',
            values: { colorway: 'cyan_abyss', accentColor: '', frondSpread: 0.78, frondTiers: 1, hasSporeFiddleheads: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Nebula Crown Fern',
            values: { colorway: 'magenta_nebula', accentColor: '', frondSpread: 1.25, frondTiers: 3, hasSporeFiddleheads: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Midnight Glow Fern',
            values: { colorway: 'cyan_abyss', accentColor: '#00E5FF', frondSpread: 1.05, frondTiers: 2, hasSporeFiddleheads: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Amber Triple Plume',
            values: { colorway: 'amber_spore', accentColor: '#FF9E2C', frondSpread: 1.15, frondTiers: 3, hasSporeFiddleheads: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['glowing_spore_mushroom', 'alien_crystal_cluster', 'exoplanet_moss_arch', 'luminous_vine_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeImplicitBlob, makeSmoothBlob, makeFaceted,
        makeLatheProfile, makeTaperedTube, makeLoftSurface, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyan_abyss', 'magenta_nebula', 'amber_spore'], 'cyan_abyss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frondSpread = clamp(options.frondSpread, 0.75, 1.30, 1.0);
    const frondTiers = clampInt(options.frondTiers, 1, 3, 2);
    const hasSporeFiddleheads = options.hasSporeFiddleheads !== undefined ? Boolean(options.hasSporeFiddleheads) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, frondSpread, frondTiers, hasSporeFiddleheads, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cyan_abyss: {
            frond: '#1F6E6A', frondTip: '#2DA69A', stem: '#3B344D',
            soil: '#393B47', rock: '#515768', moss: '#3B8C5A',
            vein: '#38D6E8', glow: '#00E5FF'
        },
        magenta_nebula: {
            frond: '#4B2E6B', frondTip: '#7A3E8F', stem: '#3A2844',
            soil: '#3A3446', rock: '#554D66', moss: '#4A7D68',
            vein: '#F06292', glow: '#FF3B6B'
        },
        amber_spore: {
            frond: '#2E6648', frondTip: '#4E8F52', stem: '#4F3928',
            soil: '#423B34', rock: '#635C54', moss: '#56A846',
            vein: '#FFB74D', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cyan_abyss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        frondSpread,
        frondTiers,
        hasSporeFiddleheads,
        rMound: 0.44 * S,
        moundH: 0.16 * S,
        rhizomeBaseY: 0.12 * S,
        rhizomeH: 0.18 * S,
        rRhizome: 0.13 * S,
        rhizomeTopY: 0.28 * S,
        baseFrondLen: 0.66 * S * frondSpread,
        baseFrondW: 0.145 * S
    });

    const matSoil = makeMat('mat_fern_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_fern_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.03, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_fern_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02, aoBottom: 0.56
    });
    const matStem = makeMat('mat_fern_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.74, metalness: 0.03, microKind: 'bark'
    });
    const matFrond = makeMat('mat_fern_frond', 'primary_surface', {
        color: pal.frond, roughness: 0.44, metalness: 0.04, microKind: 'cloth_fold',
        aoMode: 'cool', aoBottom: 0.62, aoTop: 1.06
    });
    const matVein = makeMat('mat_fern_vein', 'secondary_trim', {
        color: pal.vein, roughness: 0.30, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.52 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.52, nightUseAccent: true
    });
    const matGlow = makeMat('mat_fern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.80, 1.22] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyan_abyss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fern_soil) matByName.mat_fern_soil.color.set(p.soil);
        if (matByName.mat_fern_rock) matByName.mat_fern_rock.color.set(p.rock);
        if (matByName.mat_fern_moss) matByName.mat_fern_moss.color.set(p.moss);
        if (matByName.mat_fern_stem) matByName.mat_fern_stem.color.set(p.stem);
        if (matByName.mat_fern_frond) matByName.mat_fern_frond.color.set(p.frond);
        if (matByName.mat_fern_vein) {
            matByName.mat_fern_vein.color.set(p.vein);
            setDayEmissive(matByName.mat_fern_vein, g, 0.10);
            setNightEmissive(matByName.mat_fern_vein, g, 0.52);
        }
        if (matByName.mat_fern_glow) {
            matByName.mat_fern_glow.color.set(g);
            setDayEmissive(matByName.mat_fern_glow, g, 0.38);
            setNightEmissive(matByName.mat_fern_glow, g, 1.65);
        }
    });

    // 1. Grounded Basalt & Soil Mound + Asymmetric Rocks + Moss Cushions
    const moundGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.10 * S, 0], rx: L.rMound, ry: L.moundH, rz: L.rMound * 0.94 },
        { op: 'add', pos: [0.18 * S, 0.08 * S, 0.12 * S], rx: 0.26 * S, ry: 0.13 * S, rz: 0.24 * S },
        { op: 'add', pos: [-0.20 * S, 0.075 * S, -0.10 * S], rx: 0.24 * S, ry: 0.12 * S, rz: 0.25 * S }
    ], { resolution: 18, blend: 0.08 * S, noiseAmp: 0.016 * S, noiseFreq: 4.5, seed: 41 });
    const moundMesh = markNamedPart(makeMesh('fern_base_mound', moundGeo, matSoil));
    moundMesh.position.set(0, 0, 0);
    animGroup.add(moundMesh);

    const rockSpecs = [
        { name: 'fern_rock_hero', pos: [0.24 * S, 0.11 * S, 0.20 * S], r: 0.13 * S, sx: 1.22, sy: 0.86, sz: 1.05, ry: 0.42 },
        { name: 'fern_rock_rear', pos: [-0.24 * S, 0.10 * S, -0.18 * S], r: 0.115 * S, sx: 1.15, sy: 0.80, sz: 1.12, ry: -0.65 },
        { name: 'fern_rock_side', pos: [-0.22 * S, 0.085 * S, 0.19 * S], r: 0.085 * S, sx: 1.10, sy: 0.78, sz: 0.95, ry: 1.10 }
    ];
    for (const rk of rockSpecs) {
        const rawRock = makeSmoothBlob(rk.r, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: Math.round(rk.r * 1000) });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock), 0.16, 0.35);
        const rockMesh = markNamedPart(makeMesh(rk.name, rockGeo, matRock));
        rockMesh.position.set(rk.pos[0], rk.pos[1], rk.pos[2]);
        rockMesh.rotation.set((rand() - 0.5) * 0.08, rk.ry, (rand() - 0.5) * 0.08);
        animGroup.add(rockMesh);
    }

    const mossSpecs = [
        [0.14 * S, 0.155 * S, -0.22 * S, 0.095 * S],
        [-0.16 * S, 0.16 * S, 0.05 * S, 0.088 * S],
        [0.24 * S, 0.145 * S, -0.02 * S, 0.082 * S],
        [-0.04 * S, 0.165 * S, 0.22 * S, 0.090 * S]
    ];
    for (const [idx, ms] of mossSpecs.entries()) {
        const mossGeo = makeSmoothBlob(ms[3], { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.12, seed: 70 + idx * 13 });
        const mossMesh = makeMesh(`fern_moss_puff_${idx + 1}`, mossGeo, matMoss);
        mossMesh.position.set(ms[0], ms[1], ms[2]);
        animGroup.add(mossMesh);
    }

    // 2. Flared Rhizome Crown & Aerial Anchor Roots
    const rhizomePts = [
        [0, 0],
        [L.rRhizome * 1.38, 0.01 * S],
        [L.rRhizome * 1.18, L.rhizomeH * 0.35],
        [L.rRhizome * 0.88, L.rhizomeH * 0.72],
        [L.rRhizome * 0.68, L.rhizomeH],
        [0, L.rhizomeH * 1.04]
    ];
    const rhizomeMesh = markNamedPart(makeMesh('fern_rhizome_crown', makeLatheProfile(rhizomePts, 12), matStem));
    rhizomeMesh.position.set(0, L.rhizomeBaseY, 0);
    animGroup.add(rhizomeMesh);

    const rootCount = 5;
    for (let i = 0; i < rootCount; i++) {
        const ang = (i / rootCount) * Math.PI * 2 + 0.35 + (rand() - 0.5) * 0.18;
        const c = Math.cos(ang), s = Math.sin(ang);
        const rootCurve = [
            [c * L.rRhizome * 0.65, L.rhizomeBaseY + L.rhizomeH * 0.45, s * L.rRhizome * 0.65],
            [c * L.rRhizome * 1.55, L.rhizomeBaseY + 0.07 * S, s * L.rRhizome * 1.55],
            [c * L.rMound * 0.68, L.moundH * 0.65, s * L.rMound * 0.68],
            [c * L.rMound * 0.78, 0.04 * S, s * L.rMound * 0.78]
        ];
        const rootGeo = makeTaperedTube(rootCurve, [0.024 * S, 0.019 * S, 0.013 * S, 0.008 * S], 8, 6);
        const rootMesh = makeMesh(`fern_anchor_root_${i + 1}`, rootGeo, matStem);
        animGroup.add(rootMesh);
    }

    // 3. Multi-Tier Sculpted Bioluminescent Fronds
    const bladeProfile = [
        [-1.0, 0.16],
        [-0.55, 0.02],
        [0.0, -0.14],
        [0.55, 0.02],
        [1.0, 0.16],
        [0.55, -0.12],
        [0.0, -0.32],
        [-0.55, -0.12]
    ];

    const tierConfigs = [
        { tier: 1, count: 6, lenMul: 1.00, wMul: 1.00, riseMul: 0.48, droopMul: 0.24, phase: 0.15, yOff: 0.0 },
        { tier: 2, count: 5, lenMul: 0.84, wMul: 0.90, riseMul: 0.74, droopMul: 0.46, phase: 0.68, yOff: 0.028 * S },
        { tier: 3, count: 4, lenMul: 0.62, wMul: 0.78, riseMul: 0.96, droopMul: 0.78, phase: 1.15, yOff: 0.052 * S }
    ];

    const nodeGeo = makeSmoothBlob(0.017 * S, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 1.0, scaleY: 0.78, scaleZ: 1.35, seed: 19 });
    const midribProfile = [[-0.5, 0.2], [0.0, 0.55], [0.5, 0.2], [0.4, -0.3], [-0.4, -0.3]];

    for (const cfg of tierConfigs) {
        if (cfg.tier > L.frondTiers) continue;
        for (let i = 0; i < cfg.count; i++) {
            const ang = cfg.phase + (i / cfg.count) * Math.PI * 2 + (rand() - 0.5) * 0.16;
            const lenVar = 0.92 + rand() * 0.16;
            const fLen = L.baseFrondLen * cfg.lenMul * lenVar;
            const fW = L.baseFrondW * cfg.wMul;
            const fRise = fLen * cfg.riseMul;
            const fTipY = fLen * cfg.droopMul;

            const frondGroup = makeGroup(`fern_frond_t${cfg.tier}_${i + 1}`);
            frondGroup.position.set(0, L.rhizomeBaseY + L.rhizomeH * 0.72 + cfg.yOff, 0);
            frondGroup.rotation.set((rand() - 0.5) * 0.06, ang, (rand() - 0.5) * 0.07);
            animGroup.add(frondGroup);

            const spinePts = [
                [0, -0.02 * S, 0.015 * S],
                [0, fRise * 0.52, fLen * 0.24],
                [0, fRise * 0.92, fLen * 0.54],
                [0, fRise * 0.84, fLen * 0.80],
                [0, fTipY, fLen]
            ];

            const stemGeo = makeTaperedTube(spinePts, [0.022 * S, 0.017 * S, 0.012 * S, 0.008 * S, 0.005 * S], 10, 6);
            const stemMesh = makeMesh(`fern_stem_t${cfg.tier}_${i + 1}`, stemGeo, matStem);
            frondGroup.add(stemMesh);

            const bladePath = [
                [0, fRise * 0.36, fLen * 0.16],
                [0, fRise * 0.76, fLen * 0.38],
                [0, fRise * 0.94, fLen * 0.60],
                [0, fRise * 0.82, fLen * 0.82],
                [0, fTipY - 0.005 * S, fLen * 1.03]
            ];
            const bladeStations = [
                { t: 0.00, profile: bladeProfile, scaleX: fW * 0.24, scaleY: 0.016 * S },
                { t: 0.22, profile: bladeProfile, scaleX: fW * 0.88, scaleY: 0.022 * S },
                { t: 0.52, profile: bladeProfile, scaleX: fW * 1.05, scaleY: 0.020 * S },
                { t: 0.80, profile: bladeProfile, scaleX: fW * 0.64, scaleY: 0.015 * S },
                { t: 1.00, profile: bladeProfile, scaleX: fW * 0.08, scaleY: 0.008 * S }
            ];
            const bladeGeo = makeLoftSurface(bladePath, bladeStations, {
                tubularSeg: 12, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
            });
            const bladeMesh = markNamedPart(makeMesh(`fern_blade_t${cfg.tier}_${i + 1}`, bladeGeo, matFrond));
            frondGroup.add(bladeMesh);

            const veinPath = bladePath.map((p) => [p[0], p[1] + 0.008 * S, p[2]]);
            const veinStations = [
                { t: 0.0, profile: midribProfile, scaleX: 0.020 * S, scaleY: 0.010 * S },
                { t: 0.5, profile: midribProfile, scaleX: 0.015 * S, scaleY: 0.009 * S },
                { t: 1.0, profile: midribProfile, scaleX: 0.005 * S, scaleY: 0.005 * S }
            ];
            const veinGeo = makeLoftSurface(veinPath, veinStations, {
                tubularSeg: 10, radialSeg: 5, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
            });
            const veinMesh = makeMesh(`fern_vein_t${cfg.tier}_${i + 1}`, veinGeo, matVein, false);
            frondGroup.add(veinMesh);

            const nodeAnchors = [
                { x: 0.0, y: fRise * 0.94 + 0.008 * S, z: fLen * 0.60, sc: 1.0 },
                { x: fW * 0.42, y: fRise * 0.78 + 0.006 * S, z: fLen * 0.42, sc: 0.82 },
                { x: -fW * 0.42, y: fRise * 0.78 + 0.006 * S, z: fLen * 0.42, sc: 0.82 }
            ];
            for (const [ni, na] of nodeAnchors.entries()) {
                const nMesh = makeMesh(`fern_dew_t${cfg.tier}_${i + 1}_${ni + 1}`, nodeGeo, matGlow, false);
                nMesh.position.set(na.x, na.y, na.z);
                nMesh.scale.setScalar(na.sc);
                frondGroup.add(nMesh);
            }
        }
    }
    nodeGeo.dispose();

    // 4. Coiled Fiddlehead Croziers & Companion Spore Stalks (Structure Knob)
    if (L.hasSporeFiddleheads) {
        const fiddleSpecs = [
            { ang: 0.52, h: 0.36 * S, lean: 0.09 * S, rOrb: 0.032 * S },
            { ang: 2.68, h: 0.29 * S, lean: 0.075 * S, rOrb: 0.027 * S },
            { ang: 4.58, h: 0.24 * S, lean: 0.065 * S, rOrb: 0.023 * S }
        ];
        for (const [fi, fs] of fiddleSpecs.entries()) {
            const fGroup = makeGroup(`fern_fiddlehead_${fi + 1}`);
            fGroup.position.set(0, L.rhizomeBaseY + L.rhizomeH * 0.78, 0);
            fGroup.rotation.y = fs.ang;
            animGroup.add(fGroup);

            const curlPts = [
                [0, -0.02 * S, 0.01 * S],
                [0, fs.h * 0.48, fs.lean * 0.35],
                [0, fs.h * 0.88, fs.lean * 0.85],
                [0, fs.h * 1.00, fs.lean * 1.38],
                [0, fs.h * 0.86, fs.lean * 1.56],
                [0, fs.h * 0.74, fs.lean * 1.24]
            ];
            const curlGeo = makeTaperedTube(curlPts, [0.020 * S, 0.017 * S, 0.014 * S, 0.012 * S, 0.010 * S, 0.009 * S], 12, 6);
            const curlMesh = markNamedPart(makeMesh(`fern_crozier_stem_${fi + 1}`, curlGeo, matStem));
            fGroup.add(curlMesh);

            const orbGeo = makeSmoothBlob(fs.rOrb, { wSeg: 8, hSeg: 7, amp: 0.06, scaleX: 1.0, scaleY: 1.05, scaleZ: 1.0, seed: 91 + fi * 7 });
            const orbMesh = markNamedPart(makeMesh(`fern_crozier_orb_${fi + 1}`, orbGeo, matGlow, false));
            orbMesh.position.set(0, fs.h * 0.78, fs.lean * 1.18);
            fGroup.add(orbMesh);
        }

        const capPts = [
            [0, 0],
            [0.036 * S, 0.004 * S],
            [0.042 * S, 0.016 * S],
            [0.026 * S, 0.034 * S],
            [0, 0.040 * S]
        ];
        const capGeo = makeLatheProfile(capPts, 10);
        const sporeSpecs = [
            { x: 0.14 * S, z: 0.28 * S, h: 0.13 * S, sc: 1.0 },
            { x: 0.06 * S, z: 0.32 * S, h: 0.095 * S, sc: 0.78 },
            { x: -0.28 * S, z: -0.02 * S, h: 0.11 * S, sc: 0.86 }
        ];
        for (const [si, sp] of sporeSpecs.entries()) {
            const stalkPts = [
                [sp.x, 0.06 * S, sp.z],
                [sp.x + 0.012 * S, 0.06 * S + sp.h * 0.52, sp.z + 0.010 * S],
                [sp.x + 0.018 * S, 0.06 * S + sp.h, sp.z + 0.015 * S]
            ];
            const stalkMesh = makeMesh(`fern_spore_stalk_${si + 1}`, makeTaperedTube(stalkPts, [0.010 * S, 0.008 * S, 0.006 * S], 6, 5), matStem);
            const capMesh = makeMesh(`fern_spore_cap_${si + 1}`, capGeo, matGlow, false);
            capMesh.position.set(sp.x + 0.018 * S, 0.06 * S + sp.h - 0.006 * S, sp.z + 0.015 * S);
            capMesh.scale.setScalar(sp.sc);
            animGroup.add(stalkMesh, capMesh);
        }
        capGeo.dispose();
    }

    // 5. Standard Sockets & Colliders
    addSocket('tile_center', animGroup, [0, L.rhizomeTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('front_entry', animGroup, [0, 0.04 * S, L.rMound + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_bioluminescent_fern', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}