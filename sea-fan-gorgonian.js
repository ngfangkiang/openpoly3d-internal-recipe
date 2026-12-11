// Asset: sea_fan_gorgonian | Pack: underwater | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'sea_fan_gorgonian',
    name: 'Sea Fan Gorgonian',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['reef_scatter', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['coral', 'sea_fan', 'gorgonian', 'reef', 'underwater', 'ocean', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_reef', options: ['crimson_reef', 'amber_sunfan', 'violet_abyss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fanHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.75, max: 1.35, step: 0.15 },
        fanSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.1 },
        branchDensity: { type: 'integer', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasReefCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crimson Reef Fan', values: { colorway: 'crimson_reef', accentColor: '', fanHeight: 1.05, fanSpread: 1.0, branchDensity: 2, hasReefCluster: true, nightMode: false } },
        compact_min: { label: 'Young Reef Sprig', values: { colorway: 'crimson_reef', accentColor: '', fanHeight: 0.75, fanSpread: 0.75, branchDensity: 1, hasReefCluster: false, nightMode: false } },
        grand_max: { label: 'Grand Sunfan Colony', values: { colorway: 'amber_sunfan', accentColor: '', fanHeight: 1.35, fanSpread: 1.25, branchDensity: 3, hasReefCluster: true, nightMode: false } },
        night_or_state: { label: 'Bioluminescent Abyss', values: { colorway: 'violet_abyss', accentColor: '#00E5FF', fanHeight: 1.15, fanSpread: 1.05, branchDensity: 2, hasReefCluster: true, nightMode: true } },
        alt_silhouette: { label: 'Wide Bare Lattice', values: { colorway: 'amber_sunfan', accentColor: '#FF3B6B', fanHeight: 0.90, fanSpread: 1.25, branchDensity: 3, hasReefCluster: false, nightMode: false } }
    },
    relatedAssets: ['brain_coral_mound', 'giant_clam_pearl', 'reef_tube_sponge_cluster', 'bioluminescent_kelp_stalk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeImplicitBlob, makeTaperedTube, makeStrutBetween, makeSmoothBlob, makeLatheProfile,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_reef', 'amber_sunfan', 'violet_abyss'], 'crimson_reef');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fanHeight = clamp(options.fanHeight, 0.75, 1.35, 1.05);
    const fanSpread = clamp(options.fanSpread, 0.75, 1.25, 1.0);
    const branchDensity = clampInt(options.branchDensity, 1, 3, 2);
    const hasReefCluster = options.hasReefCluster !== undefined ? Boolean(options.hasReefCluster) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fanHeight, fanSpread, branchDensity, hasReefCluster, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_reef: { fan: '#E24A58', stem: '#7A2434', coralline: '#B56E8C', rock: '#76808C', sponge: '#E8B848', glow: '#FFB85C' },
        amber_sunfan: { fan: '#F08C32', stem: '#8C431B', coralline: '#C47B6A', rock: '#7D7E76', sponge: '#3EA898', glow: '#FFE066' },
        violet_abyss: { fan: '#8B4CD6', stem: '#442073', coralline: '#8C62A8', rock: '#5C6878', sponge: '#E05A8A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_reef;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rockH: 0.24,
        rockW: 0.68,
        rockD: 0.56,
        rockTopY: 0.21,
        stemH: 0.17 * fanHeight,
        stemTopY: 0.21 + 0.15 * fanHeight,
        fanH: fanHeight * 0.88,
        fanW: fanSpread * 1.08,
        cupDepth: 0.11 * fanSpread,
        fanTopY: 0.21 + 0.15 * fanHeight + fanHeight * 0.88,
        rStem: 0.044,
        rArm: 0.023,
        rSub: 0.013,
        rStrut: 0.0075,
        rBud: 0.019,
        primaryArms: branchDensity === 1 ? 5 : (branchDensity === 2 ? 7 : 9),
        subTiers: branchDensity + 1
    });

    const matRock = makeMat('mat_reef_rock', 'stone_mineral', {
        color: pal.rock, roughness: Math.max(0.86, roleProfile.roughnessLadder.primary || 0.88),
        metalness: 0.02, microKind: 'stone', aoMode: 'warm'
    });
    const matCoralline = makeMat('mat_coralline_crust', 'stone_mineral', {
        color: pal.coralline, roughness: 0.78, metalness: 0.02, microKind: 'stone', aoMode: 'warm'
    });
    const matStem = makeMat('mat_gorgonian_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.64, metalness: 0.04, microKind: 'bark', aoMode: 'warm'
    });
    const matFan = makeMat('mat_gorgonian_fan', 'organic_skin', {
        color: pal.fan, roughness: 0.44, metalness: 0.04, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matSponge = makeMat('mat_sponge_accent', 'primary_surface', {
        color: pal.sponge, roughness: 0.56, metalness: 0.02, microKind: 'cork', aoMode: 'warm'
    });
    const matPolyp = makeMat('mat_polyp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matPolyp, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_reef;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
        if (matByName.mat_coralline_crust) matByName.mat_coralline_crust.color.set(p.coralline);
        if (matByName.mat_gorgonian_stem) matByName.mat_gorgonian_stem.color.set(p.stem);
        if (matByName.mat_gorgonian_fan) matByName.mat_gorgonian_fan.color.set(p.fan);
        if (matByName.mat_sponge_accent) matByName.mat_sponge_accent.color.set(p.sponge);
        if (matByName.mat_polyp_glow) {
            matByName.mat_polyp_glow.color.set(g);
            setDayEmissive(matByName.mat_polyp_glow, g, 0.24);
            setNightEmissive(matByName.mat_polyp_glow, g, 1.45);
        }
    });

    const rockGeo = makeImplicitBlob([
        { op: 'add', pos: [0.0, 0.11, 0.0], r: 0.22 },
        { op: 'add', pos: [-0.18, 0.09, 0.07], r: 0.17 },
        { op: 'add', pos: [0.20, 0.08, -0.05], r: 0.16 },
        { op: 'add', pos: [0.05, 0.10, 0.16], r: 0.14 },
        { op: 'add', pos: [-0.08, 0.09, -0.15], r: 0.15 },
        { op: 'sub', pos: [-0.14, 0.17, 0.18], r: 0.065 },
        { op: 'sub', pos: [0.16, 0.16, -0.15], r: 0.06 }
    ], { resolution: lodSeg(22, 16), blend: 0.14, noiseAmp: 0.026, noiseFreq: 3.6, creaseAO: 0.28, seed: 41 });
    const rockBase = markNamedPart(makeMesh('reef_rock_base', rockGeo, matRock));
    rockBase.position.set(0, 0.02, 0);
    animGroup.add(rockBase);

    const crustGeo = makeSmoothBlob(0.14, { wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 6), amp: 0.14, scaleX: 1.45, scaleY: 0.42, scaleZ: 1.25, seed: 17 });
    const corallineCrust = markNamedPart(makeMesh('holdfast_coralline_crust', crustGeo, matCoralline));
    corallineCrust.position.set(-0.01, L.rockTopY - 0.01, 0.01);
    animGroup.add(corallineCrust);

    const fanGroup = makeGroup('gorgonian_fan_assembly');
    animGroup.add(fanGroup);

    const evalFanPt = (u, v, height, spread, cup, baseY, offsetX = 0) => {
        const ang = u * 1.16;
        const vR = Math.pow(Math.max(0.001, v), 0.9);
        const x = offsetX + Math.sin(ang) * spread * 0.54 * vR + Math.sin(v * Math.PI * 1.2 + u * 2.1) * 0.018 * spread;
        const y = baseY + Math.cos(ang * 0.72) * height * Math.pow(Math.max(0.001, v), 0.92);
        const z = Math.sin(u * Math.PI) * cup * v + Math.cos(u * 1.45) * cup * 0.45 * v * v;
        return [x, y, z];
    };

    const stemPts = [
        [0, L.rockTopY - 0.05, 0],
        [-0.008, L.rockTopY + L.stemH * 0.38, 0.008],
        [0.006, L.stemTopY + 0.02, 0.004]
    ];
    const mainStem = markNamedPart(makeMesh('gorgonian_main_stem', makeTaperedTube(
        stemPts, [L.rStem * 1.38, L.rStem * 0.92, L.rStem * 0.78], lodSeg(10, 6), lodSeg(9, 6)
    ), matStem));
    fanGroup.add(mainStem);

    for (let rIdx = 0; rIdx < 5; rIdx++) {
        const a = (rIdx / 5) * Math.PI * 2 + 0.25;
        const lenR = 0.14 + (rIdx % 2) * 0.04;
        const tendrilPts = [
            [Math.cos(a) * 0.02, L.rockTopY + 0.045, Math.sin(a) * 0.02],
            [Math.cos(a) * lenR * 0.58, L.rockTopY + 0.008, Math.sin(a) * lenR * 0.58],
            [Math.cos(a) * lenR, L.rockTopY - 0.065, Math.sin(a) * lenR]
        ];
        const tendril = makeMesh(`holdfast_tendril_${rIdx + 1}`, makeTaperedTube(
            tendrilPts, [0.021, 0.015, 0.009], lodSeg(7, 5), lodSeg(6, 5)
        ), matStem);
        fanGroup.add(tendril);
    }

    const armCount = L.primaryArms;
    const armUs = [];
    for (let i = 0; i < armCount; i++) {
        const t = i / (armCount - 1);
        const uBase = -1 + t * 2;
        const uSkew = uBase * 0.94 + (rand() - 0.5) * 0.06;
        armUs.push(uSkew);
        const armMaxV = 0.84 + Math.cos(uSkew * 1.15) * 0.16 + (i % 2 === 0 ? 0.04 : -0.02);
        const pts = [[0, L.stemTopY - 0.02, 0]];
        for (let s = 1; s <= 5; s++) {
            const v = (s / 5) * armMaxV;
            const uCur = uSkew * (0.35 + 0.65 * Math.pow(v, 0.65));
            pts.push(evalFanPt(uCur, v, L.fanH, L.fanW, L.cupDepth, L.stemTopY));
        }
        const armGeo = makeTaperedTube(
            pts, [L.rArm * 1.18, L.rArm * 0.95, L.rArm * 0.78, L.rArm * 0.60, L.rArm * 0.44, L.rArm * 0.28],
            lodSeg(12, 8), lodSeg(7, 5)
        );
        const armMesh = makeMesh(`fan_primary_arm_${i + 1}`, armGeo, i === Math.floor(armCount / 2) ? matStem : matFan);
        if (i === Math.floor(armCount / 2)) markNamedPart(armMesh);
        fanGroup.add(armMesh);
    }

    const subBranchCount = branchDensity === 1 ? 6 : (branchDensity === 2 ? 10 : 14);
    for (let b = 0; b < subBranchCount; b++) {
        const parentIdx = b % (armCount - 1);
        const uA = armUs[parentIdx];
        const uB = armUs[parentIdx + 1];
        const vStart = 0.26 + ((b * 0.19) % 0.44);
        const vEnd = Math.min(0.96, vStart + 0.30 + (b % 2) * 0.10);
        const uMid = (uA + uB) * 0.5 + (b % 2 === 0 ? 0.03 : -0.03);
        const p0 = evalFanPt(uA * (0.35 + 0.65 * Math.pow(vStart, 0.65)), vStart, L.fanH, L.fanW, L.cupDepth, L.stemTopY);
        const p1 = evalFanPt(uMid, (vStart + vEnd) * 0.52, L.fanH, L.fanW, L.cupDepth, L.stemTopY);
        const p2 = evalFanPt(uMid + (uB - uA) * 0.18, vEnd, L.fanH, L.fanW, L.cupDepth, L.stemTopY);
        const subMesh = makeMesh(`fan_sub_branch_${b + 1}`, makeTaperedTube(
            [p0, p1, p2], [L.rSub * 1.15, L.rSub * 0.82, L.rSub * 0.45], lodSeg(8, 5), lodSeg(6, 5)
        ), matFan);
        fanGroup.add(subMesh);
    }

    let strutIdx = 0;
    for (let tier = 0; tier < L.subTiers; tier++) {
        const vTier = 0.30 + (tier / Math.max(1, L.subTiers)) * 0.52;
        for (let i = 0; i < armCount - 1; i++) {
            const u0 = armUs[i] * (0.35 + 0.65 * Math.pow(vTier, 0.65));
            const u1 = armUs[i + 1] * (0.35 + 0.65 * Math.pow(vTier, 0.65));
            const vOffset = (i % 2 === 0 ? 0.035 : -0.025);
            const pA = evalFanPt(u0, vTier, L.fanH, L.fanW, L.cupDepth, L.stemTopY);
            const pB = evalFanPt(u1, Math.min(0.92, vTier + vOffset), L.fanH, L.fanW, L.cupDepth, L.stemTopY);
            strutIdx += 1;
            makeStrutBetween(`fan_lattice_vein_${strutIdx}`, pA, pB, L.rStrut, matFan, {
                parent: fanGroup, embed: 0.012, radialSeg: lodSeg(6, 5)
            });
        }
    }

    const sideFanGroup = makeGroup('gorgonian_secondary_frond');
    sideFanGroup.position.set(0.11, L.rockTopY - 0.02, -0.08);
    sideFanGroup.rotation.set(-0.14, 0.72, -0.10);
    fanGroup.add(sideFanGroup);

    const secH = L.fanH * 0.54;
    const secW = L.fanW * 0.56;
    const secStemH = 0.09 * fanHeight;
    const secStem = markNamedPart(makeMesh('secondary_frond_stem', makeTaperedTube(
        [[0, -0.04, 0], [0.005, secStemH * 0.5, 0.005], [0, secStemH, 0]],
        [L.rStem * 0.72, L.rStem * 0.54, L.rStem * 0.44], lodSeg(7, 5), lodSeg(7, 5)
    ), matStem));
    sideFanGroup.add(secStem);

    const secArms = branchDensity === 1 ? 3 : 5;
    const secUs = [];
    for (let j = 0; j < secArms; j++) {
        const uS = -0.88 + (j / (secArms - 1)) * 1.76;
        secUs.push(uS);
        const sPts = [[0, secStemH - 0.015, 0]];
        for (let k = 1; k <= 4; k++) {
            const v = (k / 4) * (0.86 + Math.cos(uS) * 0.12);
            sPts.push(evalFanPt(uS * (0.4 + 0.6 * v), v, secH, secW, L.cupDepth * 0.6, secStemH));
        }
        const sArm = makeMesh(`secondary_frond_arm_${j + 1}`, makeTaperedTube(
            sPts, [L.rArm * 0.76, L.rArm * 0.62, L.rArm * 0.48, L.rArm * 0.34, L.rArm * 0.22],
            lodSeg(9, 6), lodSeg(6, 5)
        ), matFan);
        sideFanGroup.add(sArm);
    }
    for (let j = 0; j < secArms - 1; j++) {
        const pA = evalFanPt(secUs[j] * 0.72, 0.54, secH, secW, L.cupDepth * 0.6, secStemH);
        const pB = evalFanPt(secUs[j + 1] * 0.72, 0.58, secH, secW, L.cupDepth * 0.6, secStemH);
        makeStrutBetween(`secondary_frond_vein_${j + 1}`, pA, pB, L.rStrut * 0.85, matFan, {
            parent: sideFanGroup, embed: 0.01, radialSeg: lodSeg(6, 5)
        });
    }

    const budGeo = makeSmoothBlob(L.rBud, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: 29 });
    const budCount = branchDensity === 1 ? 9 : (branchDensity === 2 ? 14 : 18);
    for (let p = 0; p < budCount; p++) {
        const uBud = armUs[p % armCount] * (0.68 + (p % 3) * 0.12);
        const vBud = 0.56 + ((p * 0.13) % 0.38);
        const [bx, by, bz] = evalFanPt(uBud, vBud, L.fanH, L.fanW, L.cupDepth, L.stemTopY);
        const bud = makeMesh(`polyp_glow_bud_${p + 1}`, budGeo, matPolyp, false);
        bud.position.set(bx, by, bz + (p % 2 === 0 ? 0.010 : -0.010));
        bud.scale.setScalar(0.78 + (p % 3) * 0.18);
        fanGroup.add(bud);
    }
    budGeo.dispose();

    if (hasReefCluster) {
        const spongeSpecs = [
            { name: 'reef_tube_sponge_1', pos: [-0.21, 0.15, 0.10], h: 0.21, rBot: 0.044, rTop: 0.056, rot: [0.14, 0.2, 0.18] },
            { name: 'reef_tube_sponge_2', pos: [-0.28, 0.13, 0.02], h: 0.15, rBot: 0.036, rTop: 0.046, rot: [-0.08, 0.5, 0.28] },
            { name: 'reef_tube_sponge_3', pos: [-0.15, 0.14, 0.17], h: 0.12, rBot: 0.032, rTop: 0.040, rot: [0.22, -0.3, 0.10] }
        ];
        for (const sp of spongeSpecs) {
            const lathePts = [
                [0, 0],
                [sp.rBot, 0.01],
                [sp.rBot * 1.12, sp.h * 0.35],
                [sp.rTop * 1.06, sp.h * 0.78],
                [sp.rTop, sp.h],
                [sp.rTop * 0.68, sp.h],
                [sp.rTop * 0.56, sp.h * 0.62],
                [0, sp.h * 0.58]
            ];
            const spMesh = makeMesh(sp.name, makeLatheProfile(lathePts, lodSeg(12, 8)), matSponge);
            spMesh.position.set(sp.pos[0], sp.pos[1] - 0.03, sp.pos[2]);
            spMesh.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
            if (sp.name === 'reef_tube_sponge_1') markNamedPart(spMesh);
            animGroup.add(spMesh);
        }

        const brainCoral = markNamedPart(makeMesh('reef_brain_coral_dome', makeSmoothBlob(0.105, {
            wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 6), amp: 0.18, freq: 4.5, scaleX: 1.18, scaleY: 0.82, scaleZ: 1.08, seed: 63
        }), matCoralline));
        brainCoral.position.set(0.21, 0.14, 0.09);
        animGroup.add(brainCoral);

        const pebbleGeo = makeSmoothBlob(0.052, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.68, scaleZ: 1.1, seed: 81 });
        for (const [pi, px, py, pz, sc] of [
            [1, 0.12, 0.06, 0.21, 1.0],
            [2, -0.06, 0.05, 0.23, 0.78],
            [3, -0.18, 0.06, -0.17, 0.92]
        ]) {
            const peb = makeMesh(`reef_pebble_${pi}`, pebbleGeo, matRock);
            peb.position.set(px, py, pz);
            peb.scale.setScalar(sc);
            peb.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
            animGroup.add(peb);
        }
        pebbleGeo.dispose();

        const pearlGeo = makeSmoothBlob(0.022, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.0, seed: 91 });
        for (const [gi, gx, gy, gz] of [[1, 0.22, 0.21, 0.10], [2, -0.21, 0.30, 0.10]]) {
            const pearl = makeMesh(`reef_biolum_node_${gi}`, pearlGeo, matPolyp, false);
            pearl.position.set(gx, gy, gz);
            animGroup.add(pearl);
        }
        pearlGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, 0.04, L.rockD * 0.54], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.fanTopY + 0.04, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(rockBase, { name: 'col_reef_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(fanGroup, { name: 'col_gorgonian_fan', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}