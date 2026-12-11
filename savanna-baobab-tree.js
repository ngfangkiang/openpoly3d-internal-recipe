// Asset: savanna_baobab_tree | Pack: savanna_outback | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'savanna_baobab_tree',
    name: 'Savanna Baobab Tree',
    pack: 'savanna_outback',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hero_tree', 'biome_landmark', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['tree', 'baobab', 'savanna', 'nature', 'african', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'dry_gold', options: ['dry_gold', 'wet_emerald', 'sunset_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.3, min: 3.4, max: 5.2, step: 0.3 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.1 },
        hasTreeHollowAndPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Savanna Baobab', values: { season: 'dry_gold', accentColor: '', trunkHeight: 4.3, foliageSpread: 1.0, hasTreeHollowAndPods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Scrub Baobab', values: { season: 'dry_gold', accentColor: '', trunkHeight: 3.4, foliageSpread: 0.85, hasTreeHollowAndPods: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ancient Rainy Titan', values: { season: 'wet_emerald', accentColor: '', trunkHeight: 5.2, foliageSpread: 1.25, hasTreeHollowAndPods: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Dusk Hollow Lantern', values: { season: 'sunset_ochre', accentColor: '#FFBE42', trunkHeight: 4.3, foliageSpread: 1.05, hasTreeHollowAndPods: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Bare-Trunk Baobab', values: { season: 'wet_emerald', accentColor: '#FF9E2C', trunkHeight: 4.6, foliageSpread: 1.15, hasTreeHollowAndPods: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['savanna_acacia_tree', 'savanna_watering_hole', 'savanna_stone_cairn', 'savanna_safari_outpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['dry_gold', 'wet_emerald', 'sunset_ochre'], 'dry_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.4, 5.2, 4.3);
    const foliageSpread = clamp(options.foliageSpread, 0.85, 1.25, 1.0);
    const hasTreeHollowAndPods = options.hasTreeHollowAndPods !== undefined ? Boolean(options.hasTreeHollowAndPods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, foliageSpread, hasTreeHollowAndPods, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        dry_gold: {
            soil: '#C48852', turf: '#B79C48', bark: '#8E6C54', barkDark: '#694C3A',
            leafMain: '#638C3E', leafBright: '#88AE4D', rock: '#8C7E72', pod: '#8A763B',
            grass: '#C7A64B', glow: '#FFBE42'
        },
        wet_emerald: {
            soil: '#B07544', turf: '#6EA346', bark: '#856652', barkDark: '#624838',
            leafMain: '#3E8A45', leafBright: '#65B552', rock: '#827B73', pod: '#7D7438',
            grass: '#69A844', glow: '#FFE066'
        },
        sunset_ochre: {
            soil: '#B97343', turf: '#C88D44', bark: '#94664D', barkDark: '#6C4735',
            leafMain: '#997A36', leafBright: '#C79642', rock: '#917A6D', pod: '#8E6B36',
            grass: '#D19341', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[season] || PALETTES.dry_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthH: 0.30 * S,
        rPlinth: 2.38 * S,
        rTurf: 2.16 * S,
        turfH: 0.08 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 1.18 * S,
        rTrunkBelly: 1.08 * S,
        rTrunkNeck: 0.72 * S,
        rTrunkCrown: 0.84 * S,
        canopySpread: 2.45 * foliageSpread * S,
        canopyBaseY: (0.28 + trunkHeight * 0.88) * S,
        hasTreeHollowAndPods: hasTreeHollowAndPods ? 1 : 0
    });

    const matSoil = makeMat('mat_baobab_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02 });
    const matTurf = makeMat('mat_baobab_turf', 'primary_surface', { color: pal.turf, roughness: 0.84, metalness: 0.02 });
    const matBark = makeMat('mat_baobab_bark', 'wood_natural', { color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark' });
    const matBarkDark = makeMat('mat_baobab_bark_dark', 'wood_natural', { color: pal.barkDark, roughness: 0.88, metalness: 0.02, microKind: 'bark' });
    const matLeafMain = makeMat('mat_baobab_leaf_main', 'primary_surface', { color: pal.leafMain, roughness: 0.54, metalness: 0.02, aoMode: 'warm' });
    const matLeafBright = makeMat('mat_baobab_leaf_bright', 'secondary_trim', { color: pal.leafBright, roughness: 0.46, metalness: 0.03, aoMode: 'warm' });
    const matRock = makeMat('mat_baobab_rock', 'stone_mineral', { color: pal.rock, roughness: 0.84, metalness: 0.03 });
    const matGrass = makeMat('mat_baobab_grass', 'secondary_trim', { color: pal.grass, roughness: 0.76, metalness: 0.02 });
    const matPod = makeMat('mat_baobab_pod', 'organic_skin', { color: pal.pod, roughness: 0.42, metalness: 0.04 });
    const matBrass = makeMat('mat_baobab_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.86 });
    const matGlow = makeMat('mat_baobab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.dry_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_baobab_soil) matByName.mat_baobab_soil.color.set(p.soil);
        if (matByName.mat_baobab_turf) matByName.mat_baobab_turf.color.set(p.turf);
        if (matByName.mat_baobab_bark) matByName.mat_baobab_bark.color.set(p.bark);
        if (matByName.mat_baobab_bark_dark) matByName.mat_baobab_bark_dark.color.set(p.barkDark);
        if (matByName.mat_baobab_leaf_main) matByName.mat_baobab_leaf_main.color.set(p.leafMain);
        if (matByName.mat_baobab_leaf_bright) matByName.mat_baobab_leaf_bright.color.set(p.leafBright);
        if (matByName.mat_baobab_rock) matByName.mat_baobab_rock.color.set(p.rock);
        if (matByName.mat_baobab_grass) matByName.mat_baobab_grass.color.set(p.grass);
        if (matByName.mat_baobab_pod) matByName.mat_baobab_pod.color.set(p.pod);
        if (matByName.mat_baobab_glow) {
            matByName.mat_baobab_glow.color.set(g);
            setDayEmissive(matByName.mat_baobab_glow, g, 0.24);
            setNightEmissive(matByName.mat_baobab_glow, g, 1.55);
        }
    });

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.97, L.plinthH * 0.78],
        [L.rPlinth * 0.88, L.plinthH],
        [0, L.plinthH]
    ], 20);
    const plinth = markNamedPart(makeMesh('baobab_plinth', plinthGeo, matSoil));
    animGroup.add(plinth);

    const turfGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rTurf, L.plinthH - 0.02 * S],
        [L.rTurf * 0.96, L.plinthH + L.turfH * 0.75],
        [L.rTurf * 0.82, L.plinthH + L.turfH],
        [0, L.plinthH + L.turfH * 1.05]
    ], 20);
    const turf = makeMesh('baobab_savanna_turf', turfGeo, matTurf);
    animGroup.add(turf);

    const groundY = L.plinthH + L.turfH * 0.65;
    const trunkY0 = groundY - 0.08 * S;
    const trunkProfile = [
        [0, trunkY0],
        [L.rTrunkBase, trunkY0],
        [L.rTrunkBase * 0.94, trunkY0 + L.trunkH * 0.14],
        [L.rTrunkBelly * 1.05, trunkY0 + L.trunkH * 0.34],
        [L.rTrunkBelly * 1.02, trunkY0 + L.trunkH * 0.54],
        [L.rTrunkBelly * 0.88, trunkY0 + L.trunkH * 0.72],
        [L.rTrunkNeck, trunkY0 + L.trunkH * 0.86],
        [L.rTrunkCrown, trunkY0 + L.trunkH * 0.95],
        [L.rTrunkCrown * 0.76, trunkY0 + L.trunkH],
        [0, trunkY0 + L.trunkH * 1.02]
    ];
    const evalTrunkR = (y) => {
        for (let i = 1; i < trunkProfile.length - 1; i++) {
            const [r0, y0] = trunkProfile[i];
            const [r1, y1] = trunkProfile[i + 1];
            if (y >= y0 && y <= y1) {
                const t = (y - y0) / Math.max(1e-4, y1 - y0);
                return r0 + (r1 - r0) * t;
            }
        }
        return L.rTrunkBelly;
    };

    const trunkMesh = markNamedPart(makeMesh('baobab_bottle_trunk', makeLatheProfile(trunkProfile, 20, [1.04, 1.0, 0.96]), matBark));
    animGroup.add(trunkMesh);

    const buttressAngles = [0.22, 1.25, 2.28, 3.35, 4.42, 5.45];
    for (let i = 0; i < buttressAngles.length; i++) {
        const ang = buttressAngles[i] + (rand() - 0.5) * 0.14;
        const cs = Math.cos(ang), sn = Math.sin(ang);
        const reach = L.rTrunkBase * (1.42 + (i % 2) * 0.14);
        const rootTopY = trunkY0 + L.trunkH * (0.36 + (i % 3) * 0.06);
        const rootPts = [
            [cs * L.rTrunkBelly * 0.68, rootTopY, sn * L.rTrunkBelly * 0.68],
            [cs * L.rTrunkBase * 0.98, trunkY0 + L.trunkH * 0.18, sn * L.rTrunkBase * 0.98],
            [cs * reach * 0.88, groundY + 0.16 * S, sn * reach * 0.88],
            [cs * Math.min(reach, L.rTurf * 0.90), groundY - 0.08 * S, sn * Math.min(reach, L.rTurf * 0.90)]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.30 * S, 0.34 * S, 0.24 * S, 0.14 * S], 8, 7);
        animGroup.add(makeMesh(`baobab_root_${i + 1}`, rootGeo, matBark));
    }

    const burlY = trunkY0 + L.trunkH * 0.44;
    const burlR = evalTrunkR(burlY);
    const burl = makeMesh('baobab_back_burl', makeSmoothBlob(0.36 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.82, seed: 19 }), matBarkDark);
    burl.position.set(-burlR * 0.72, burlY, -burlR * 0.58);
    burl.rotation.set(0.12, 0.65, -0.18);
    animGroup.add(burl);

    const crownOriginY = trunkY0 + L.trunkH * 0.88;
    const limbSpecs = [
        { ang: 0.35, elev: 0.62, len: 1.72, r0: 0.36, subSpread: 0.55 },
        { ang: 1.42, elev: 0.74, len: 1.64, r0: 0.34, subSpread: 0.52 },
        { ang: 2.52, elev: 0.58, len: 1.78, r0: 0.35, subSpread: 0.56 },
        { ang: 3.62, elev: 0.68, len: 1.66, r0: 0.33, subSpread: 0.50 },
        { ang: 4.72, elev: 0.60, len: 1.74, r0: 0.35, subSpread: 0.54 },
        { ang: 5.75, elev: 0.78, len: 1.48, r0: 0.31, subSpread: 0.48 }
    ];

    const podAnchors = [];
    const canopyCenters = [];
    let perchBranchPos = [0, crownOriginY + 1.2 * S, 0];

    for (let i = 0; i < limbSpecs.length; i++) {
        const sp = limbSpecs[i];
        const ang = sp.ang + (rand() - 0.5) * 0.08;
        const cs = Math.cos(ang), sn = Math.sin(ang);
        const reach = sp.len * foliageSpread * S;
        const rise = sp.len * sp.elev * S;
        const p0 = [cs * L.rTrunkCrown * 0.32, crownOriginY - 0.12 * S, sn * L.rTrunkCrown * 0.32];
        const p1 = [cs * reach * 0.46, crownOriginY + rise * 0.56, sn * reach * 0.46];
        const p2 = [cs * reach * 0.82, crownOriginY + rise * 0.94, sn * reach * 0.82];
        const p3 = [cs * reach, crownOriginY + rise * 1.06, sn * reach];
        const limbGeo = makeTaperedTube([p0, p1, p2, p3], [sp.r0 * S, sp.r0 * 0.74 * S, sp.r0 * 0.48 * S, sp.r0 * 0.28 * S], 10, 8);
        animGroup.add(markNamedPart(makeMesh(`baobab_limb_${i + 1}`, limbGeo, matBark)));

        if (i === 0) perchBranchPos = [p1[0] * 1.05, p1[1] + sp.r0 * 0.68 * S, p1[2] * 1.05];
        if (i < 5) podAnchors.push([p2[0], p2[1] - sp.r0 * 0.32 * S, p2[2]]);
        canopyCenters.push(p3);

        for (const sideSgn of [-1, 1]) {
            const subAng = ang + sideSgn * sp.subSpread;
            const scs = Math.cos(subAng), ssn = Math.sin(subAng);
            const subReach = 0.72 * foliageSpread * S;
            const s0 = [p1[0] * 0.4 + p2[0] * 0.6, p1[1] * 0.4 + p2[1] * 0.6, p1[2] * 0.4 + p2[2] * 0.6];
            const s1 = [s0[0] + scs * subReach * 0.55, s0[1] + 0.34 * S, s0[2] + ssn * subReach * 0.55];
            const s2 = [s0[0] + scs * subReach, s0[1] + 0.52 * S, s0[2] + ssn * subReach];
            const subGeo = makeTaperedTube([s0, s1, s2], [sp.r0 * 0.42 * S, sp.r0 * 0.26 * S, sp.r0 * 0.14 * S], 6, 6);
            animGroup.add(makeMesh(`baobab_sublimb_${i + 1}_${sideSgn > 0 ? 'l' : 'r'}`, subGeo, matBark));
        }
    }

    const crownTopY = crownOriginY + 1.38 * S;
    const centerPuff = markNamedPart(makeMesh('baobab_canopy_crown', makeSmoothBlob(1.18 * foliageSpread * S, {
        wSeg: 14, hSeg: 10, amp: 0.13, freq: 2.3, scaleX: 1.46, scaleY: 0.56, scaleZ: 1.38, seed: 31
    }), matLeafBright));
    centerPuff.position.set(0.08 * S, crownTopY + 0.22 * S, -0.06 * S);
    animGroup.add(centerPuff);

    let maxCanopyY = crownTopY + 0.22 * S + 1.18 * foliageSpread * 0.56 * S;
    for (let i = 0; i < canopyCenters.length; i++) {
        const c = canopyCenters[i];
        const puffR = (0.86 + (i % 3) * 0.10) * foliageSpread * S;
        const isBright = i % 2 === 1;
        const puff = markNamedPart(makeMesh(`baobab_canopy_puff_${i + 1}`, makeSmoothBlob(puffR, {
            wSeg: 14, hSeg: 10, amp: 0.14, freq: 2.4, scaleX: 1.36, scaleY: 0.54, scaleZ: 1.28, seed: 40 + i * 7
        }), isBright ? matLeafBright : matLeafMain));
        const py = c[1] + puffR * 0.18;
        puff.position.set(c[0], py, c[2]);
        puff.rotation.set((rand() - 0.5) * 0.08, i * 0.9, (rand() - 0.5) * 0.08);
        animGroup.add(puff);
        maxCanopyY = Math.max(maxCanopyY, py + puffR * 0.54);

        const capLobe = makeMesh(`baobab_canopy_lobe_${i + 1}`, makeSmoothBlob(puffR * 0.58, {
            wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.58, scaleZ: 1.18, seed: 80 + i * 5
        }), isBright ? matLeafMain : matLeafBright);
        capLobe.position.set(c[0] * 0.78, py + puffR * 0.36, c[2] * 0.78);
        animGroup.add(capLobe);
    }

    const rockSpecs = [
        { x: 1.38 * S, z: 0.86 * S, r: 0.34 * S, sx: 1.28, sy: 0.68, sz: 1.05, sd: 101 },
        { x: -1.42 * S, z: -0.92 * S, r: 0.38 * S, sx: 1.18, sy: 0.76, sz: 1.22, sd: 107 },
        { x: 0.96 * S, z: -1.48 * S, r: 0.28 * S, sx: 1.32, sy: 0.62, sz: 0.96, sd: 113 },
        { x: -1.58 * S, z: 0.42 * S, r: 0.25 * S, sx: 1.15, sy: 0.66, sz: 1.12, sd: 119 }
    ];
    for (let i = 0; i < rockSpecs.length; i++) {
        const rk = rockSpecs[i];
        const rock = makeMesh(`savanna_boulder_${i + 1}`, makeSmoothBlob(rk.r, {
            wSeg: 10, hSeg: 8, amp: 0.16, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: rk.sd
        }), matRock);
        rock.position.set(rk.x, groundY + rk.r * rk.sy * 0.42, rk.z);
        rock.rotation.y = i * 1.1;
        animGroup.add(rock);
    }

    const tuftCoords = [
        [1.56 * S, 0.12 * S], [0.58 * S, 1.54 * S], [-0.94 * S, 1.38 * S],
        [-1.36 * S, -0.32 * S], [0.22 * S, -1.62 * S], [1.34 * S, -0.84 * S]
    ];
    for (let i = 0; i < tuftCoords.length; i++) {
        const [tx, tz] = tuftCoords[i];
        for (let b = 0; b < 3; b++) {
            const ba = (b / 3) * Math.PI * 2 + i * 0.7;
            const bh = (0.34 + (b % 2) * 0.10) * S;
            const spread = 0.16 * S;
            const bladePts = [
                [tx, groundY - 0.04 * S, tz],
                [tx + Math.cos(ba) * spread * 0.55, groundY + bh * 0.58, tz + Math.sin(ba) * spread * 0.55],
                [tx + Math.cos(ba) * spread, groundY + bh, tz + Math.sin(ba) * spread]
            ];
            animGroup.add(makeMesh(`savanna_grass_${i + 1}_${b + 1}`, makeTaperedTube(bladePts, [0.045 * S, 0.032 * S, 0.010 * S], 5, 5), matGrass));
        }
    }

    if (hasTreeHollowAndPods) {
        const hollowY = trunkY0 + L.trunkH * 0.38;
        const hollowAng = 0.34;
        const rAtHollow = evalTrunkR(hollowY);
        const hx = Math.sin(hollowAng) * (rAtHollow * 0.92);
        const hz = Math.cos(hollowAng) * (rAtHollow * 0.92);

        const hollowBack = markNamedPart(makeMesh('baobab_hollow_core', makeRoundedBox(0.54 * S, 0.76 * S, 0.24 * S, 0.10 * S, 2, 2.4), matBarkDark));
        hollowBack.position.set(hx, hollowY, hz);
        hollowBack.rotation.y = hollowAng;
        animGroup.add(hollowBack);

        const archPts = [];
        for (let k = 0; k <= 10; k++) {
            const a = -Math.PI * 0.12 + (k / 10) * Math.PI * 1.24;
            archPts.push([Math.cos(a) * 0.30 * S, Math.sin(a) * 0.38 * S, 0.08 * S]);
        }
        const hollowRim = makeMesh('baobab_hollow_rim', makeTaperedTube(archPts, 0.085 * S, 10, 7), matBark);
        hollowRim.position.set(hx, hollowY + 0.02 * S, hz);
        hollowRim.rotation.y = hollowAng;
        animGroup.add(hollowRim);

        const hollowSill = makeMesh('baobab_hollow_sill', makeRoundedBox(0.68 * S, 0.12 * S, 0.32 * S, 0.04 * S, 2, 2.4), matBark);
        hollowSill.position.set(hx + Math.sin(hollowAng) * 0.06 * S, hollowY - 0.34 * S, hz + Math.cos(hollowAng) * 0.06 * S);
        hollowSill.rotation.y = hollowAng;
        animGroup.add(hollowSill);

        const lanternX = hx + Math.sin(hollowAng) * 0.14 * S;
        const lanternZ = hz + Math.cos(hollowAng) * 0.14 * S;
        const lanternBase = makeMesh('baobab_hollow_lantern_cap', makeLatheProfile([
            [0, -0.04 * S], [0.11 * S, -0.04 * S], [0.12 * S, 0.03 * S], [0.07 * S, 0.06 * S], [0, 0.06 * S]
        ], 10), matBrass);
        lanternBase.position.set(lanternX, hollowY - 0.24 * S, lanternZ);
        animGroup.add(lanternBase);

        const lanternOrb = markNamedPart(makeMesh('baobab_hollow_lantern_orb', makeSmoothBlob(0.11 * S, {
            wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 1.18, scaleZ: 1.0, seed: 55
        }), matGlow, false));
        lanternOrb.position.set(lanternX, hollowY - 0.10 * S, lanternZ);
        animGroup.add(lanternOrb);

        const podGeo = makeLatheProfile([
            [0, -0.22 * S],
            [0.08 * S, -0.18 * S],
            [0.125 * S, -0.04 * S],
            [0.115 * S, 0.10 * S],
            [0.055 * S, 0.20 * S],
            [0, 0.22 * S]
        ], 10);
        for (let i = 0; i < podAnchors.length; i++) {
            const [ax, ay, az] = podAnchors[i];
            const stemLen = (0.30 + (i % 2) * 0.10) * S;
            const podY = ay - stemLen - 0.18 * S;
            makeStrutBetween(`baobab_pod_stem_${i + 1}`, [ax, ay + 0.04 * S, az], [ax, podY + 0.19 * S, az], 0.018 * S, matBarkDark, { parent: animGroup, embed: 0.02 * S });
            const pod = makeMesh(`baobab_fruit_pod_${i + 1}`, podGeo, matPod);
            pod.position.set(ax, podY, az);
            pod.rotation.set((rand() - 0.5) * 0.12, i * 0.8, (rand() - 0.5) * 0.12);
            animGroup.add(pod);
        }
        podGeo.dispose();

        const totemX = -1.16 * S, totemZ = 1.24 * S;
        const totem = markNamedPart(makeMesh('savanna_trail_totem', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.92 * S, 0.22 * S, 0.045 * S, 2, 2.45, 0.90)), matRock));
        totem.position.set(totemX, groundY + 0.42 * S, totemZ);
        totem.rotation.y = -0.38;
        animGroup.add(totem);

        const totemBand = makeMesh('savanna_totem_band', makeRoundedBox(0.48 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5), matBrass);
        totemBand.position.set(totemX, groundY + 0.76 * S, totemZ);
        totemBand.rotation.y = -0.38;
        animGroup.add(totemBand);

        const sunburstMat = makeCanvasDecal('mat_savanna_sunburst', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.rock, primaryColor: '#E6B84C', accentColor: pal.barkDark });
        }, { width: 512, height: 512, roughness: 0.40, metalness: 0.16 });
        mountSurfaceDecal('savanna_totem_crest', totem, sunburstMat, [0.34 * S, 0.34 * S], { face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.008 * S, parent: animGroup });
    }

    addSocket('front_entry', animGroup, [0, groundY, L.rTurf * 0.82], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, maxCanopyY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('familiar_perch', animGroup, perchBranchPos, [0, 0.35, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinth, { name: 'col_baobab_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_baobab_trunk', type: 'capsule', parentNode: animGroup,
        center: [0, trunkY0 + L.trunkH * 0.5, 0], radius: L.rTrunkBelly * 0.96, height: L.trunkH, axis: 'y', layer: 'foliage'
    });
    addCollider({
        name: 'col_baobab_canopy', type: 'box', parentNode: animGroup,
        center: [0, crownTopY + 0.15 * S, 0],
        halfExtents: [L.canopySpread * 0.92, 0.78 * S, L.canopySpread * 0.90], layer: 'foliage'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}