// Asset: potted_orchid | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl_chibi Phalaenopsis orchid in glazed ceramic planter with arching flower spikes, basal rosette leaves, aerial roots & optional bamboo stake.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'potted_orchid',
    name: 'Potted Phalaenopsis Orchid',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['botanical_decor', 'night_glow', 'equippable_sockets'],
    sceneTags: ['orchid', 'flower', 'plant', 'botanical', 'planter', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_magenta', options: ['royal_magenta', 'ivory_gold', 'celadon_blush', 'twilight_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 0.58, min: 0.44, max: 0.74, step: 0.06 },
        bloomCount: { type: 'integer', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasSecondSpikeAndStake: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Magenta Orchid', values: { colorway: 'royal_magenta', accentColor: '', stemHeight: 0.58, bloomCount: 5, hasSecondSpikeAndStake: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Ivory Tabletop', values: { colorway: 'ivory_gold', accentColor: '', stemHeight: 0.44, bloomCount: 3, hasSecondSpikeAndStake: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Twin-Spike Specimen', values: { colorway: 'twilight_violet', accentColor: '', stemHeight: 0.74, bloomCount: 7, hasSecondSpikeAndStake: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Moonlit Nectar Glow', values: { colorway: 'twilight_violet', accentColor: '#FF3B6B', stemHeight: 0.62, bloomCount: 5, hasSecondSpikeAndStake: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Celadon Wild Arch', values: { colorway: 'celadon_blush', accentColor: '#FF9E2C', stemHeight: 0.52, bloomCount: 4, hasSecondSpikeAndStake: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['terracotta_herb_planter', 'bonsai_maple_tree', 'zen_moss_lantern', 'ceramic_watering_can'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_magenta', 'ivory_gold', 'celadon_blush', 'twilight_violet'], 'royal_magenta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 0.44, 0.74, 0.58);
    const bloomCount = clampInt(options.bloomCount, 3, 7, 5);
    const hasSecondSpikeAndStake = options.hasSecondSpikeAndStake !== undefined ? Boolean(options.hasSecondSpikeAndStake) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, stemHeight, bloomCount, hasSecondSpikeAndStake, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_magenta: {
            petal: '#D84B8A', lip: '#8A1C54', pot: '#F4EFE6', saucer: '#DDD3C4',
            leaf: '#3B7D48', stem: '#4B8244', glow: '#FFB84D', brass: '#D4A24C'
        },
        ivory_gold: {
            petal: '#FFF6E8', lip: '#E59A2E', pot: '#3A4A5A', saucer: '#2A3642',
            leaf: '#367546', stem: '#477C42', glow: '#FFD166', brass: '#D9AE56'
        },
        celadon_blush: {
            petal: '#FAD2DD', lip: '#C9476A', pot: '#8CB0A2', saucer: '#6E9184',
            leaf: '#3E824D', stem: '#4D8748', glow: '#FF9E2C', brass: '#C99846'
        },
        twilight_violet: {
            petal: '#8C5AD6', lip: '#E63E8A', pot: '#2E3444', saucer: '#232836',
            leaf: '#2E6E46', stem: '#3D7544', glow: '#FF3B6B', brass: '#D4A24C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_magenta;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        saucerH: 0.026 * S,
        rSaucer: 0.148 * S,
        potH: 0.195 * S,
        rPotBase: 0.102 * S,
        rPotBelly: 0.146 * S,
        rPotRim: 0.138 * S,
        mossBaseY: 0.186 * S,
        stemH: stemHeight * S,
        rStemBase: 0.0095 * S,
        rStemTip: 0.0038 * S,
        rPetal: 0.044 * S,
        rBud: 0.015 * S,
        rStake: 0.0075 * S,
        bloomCount,
        hasSecondSpikeAndStake
    });

    const matPot = makeMat('mat_orchid_pot', 'secondary_trim', { color: pal.pot, roughness: 0.24, metalness: 0.06, aoBottom: 0.72 });
    const matSaucer = makeMat('mat_orchid_saucer', 'secondary_trim', { color: pal.saucer, roughness: 0.30, metalness: 0.06 });
    const matMoss = makeMat('mat_orchid_moss', 'stone_mineral', { color: '#587A3E', roughness: 0.90, metalness: 0.02, aoBottom: 0.56 });
    const matBark = makeMat('mat_orchid_bark', 'wood_natural', { color: '#6A472C', roughness: 0.86, metalness: 0.02, microKind: 'bark' });
    const matLeaf = makeMat('mat_orchid_leaf', 'primary_surface', { color: pal.leaf, roughness: 0.34, metalness: 0.04, aoBottom: 0.64 });
    const matStem = makeMat('mat_orchid_stem', 'primary_surface', { color: pal.stem, roughness: 0.44, metalness: 0.02 });
    const matRoot = makeMat('mat_orchid_root', 'organic_skin', { color: '#9EB394', roughness: 0.76, metalness: 0.02 });
    const matPetal = makeMat('mat_orchid_petal', 'organic_skin', { color: pal.petal, roughness: 0.46, metalness: 0.02, aoBottom: 0.78 });
    const matLip = makeMat('mat_orchid_lip', 'cloth_accent', { color: pal.lip, roughness: 0.42, metalness: 0.04, aoBottom: 0.74 });
    const matBamboo = makeMat('mat_orchid_bamboo', 'wood_natural', { color: '#9C7B48', roughness: 0.70, metalness: 0.02, microKind: 'bark' });
    const matBrass = makeMat('mat_orchid_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_orchid_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_magenta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_orchid_petal) matByName.mat_orchid_petal.color.set(p.petal);
        if (matByName.mat_orchid_lip) matByName.mat_orchid_lip.color.set(p.lip);
        if (matByName.mat_orchid_pot) matByName.mat_orchid_pot.color.set(p.pot);
        if (matByName.mat_orchid_saucer) matByName.mat_orchid_saucer.color.set(p.saucer);
        if (matByName.mat_orchid_leaf) matByName.mat_orchid_leaf.color.set(p.leaf);
        if (matByName.mat_orchid_stem) matByName.mat_orchid_stem.color.set(p.stem);
        if (matByName.mat_orchid_core) {
            matByName.mat_orchid_core.color.set(g);
            setDayEmissive(matByName.mat_orchid_core, g, 0.22);
            setNightEmissive(matByName.mat_orchid_core, g, 1.55);
        }
    });

    // 1. Ceramic Saucer & Sculpted Glazed Planter
    const saucerProfile = [
        [0, 0],
        [L.rSaucer * 0.84, 0],
        [L.rSaucer * 0.96, L.saucerH * 0.35],
        [L.rSaucer, L.saucerH],
        [L.rSaucer * 0.88, L.saucerH],
        [L.rSaucer * 0.80, L.saucerH * 0.42],
        [0, L.saucerH * 0.42]
    ];
    const saucer = markNamedPart(makeMesh('orchid_saucer', makeLatheProfile(saucerProfile, 24), matSaucer));
    animGroup.add(saucer);

    const potBotY = L.saucerH * 0.38;
    const potProfile = [
        [0, potBotY],
        [L.rPotBase * 0.94, potBotY],
        [L.rPotBase, potBotY + 0.016 * S],
        [L.rPotBelly * 0.94, potBotY + L.potH * 0.30],
        [L.rPotBelly, potBotY + L.potH * 0.56],
        [L.rPotBelly * 0.95, potBotY + L.potH * 0.80],
        [L.rPotRim * 0.96, potBotY + L.potH * 0.89],
        [L.rPotRim * 1.03, potBotY + L.potH * 0.95],
        [L.rPotRim, potBotY + L.potH],
        [L.rPotRim * 0.86, potBotY + L.potH],
        [L.rPotRim * 0.82, potBotY + L.potH * 0.84],
        [0, potBotY + L.potH * 0.82]
    ];
    const potMesh = markNamedPart(makeMesh('orchid_pot_body', makeLatheProfile(potProfile, 28), matPot));
    animGroup.add(potMesh);

    const collarProfile = [
        [L.rPotBelly * 0.94, potBotY + L.potH * 0.77],
        [L.rPotBelly * 0.995, potBotY + L.potH * 0.79],
        [L.rPotBelly * 0.995, potBotY + L.potH * 0.835],
        [L.rPotBelly * 0.94, potBotY + L.potH * 0.855]
    ];
    const potBand = markNamedPart(makeMesh('orchid_pot_brass_band', makeLatheProfile(collarProfile, 28), matBrass));
    animGroup.add(potBand);

    const emblemMat = makeCanvasDecal('mat_orchid_pot_emblem', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = pal.saucer;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        for (let k = 0; k < 5; k++) {
            const ang = -Math.PI * 0.5 + (k * Math.PI * 2) / 5;
            ctx2d.save();
            ctx2d.translate(cx + Math.cos(ang) * r * 0.34, cy + Math.sin(ang) * r * 0.34);
            ctx2d.rotate(ang);
            ctx2d.beginPath();
            ctx2d.ellipse(0, 0, r * 0.24, r * 0.13, 0, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.restore();
        }
        ctx2d.fillStyle = pal.petal;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.15, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.24 });
    mountSurfaceDecal('orchid_pot_crest', potMesh, emblemMat, [0.068 * S, 0.068 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, -0.012 * S], surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto', parent: animGroup
    });

    // 2. Moss Mound, Bark Chips & Cushion Tufting
    const mossMound = markNamedPart(makeMesh('orchid_moss_mound', makeSmoothBlob(L.rPotRim * 0.84, {
        wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.8, scaleX: 1.0, scaleY: 0.38, scaleZ: 1.0, seed: 11
    }), matMoss));
    mossMound.position.set(0, L.mossBaseY, 0);
    animGroup.add(mossMound);

    const cushionGeo = makeSmoothBlob(0.038 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.1, seed: 23 });
    for (const [ci, cx, cz, sy] of [
        [1, 0.056 * S, 0.044 * S, 0.95],
        [2, -0.062 * S, 0.036 * S, 0.85],
        [3, -0.044 * S, -0.058 * S, 1.05],
        [4, 0.054 * S, -0.052 * S, 0.90]
    ]) {
        const c = makeMesh(`orchid_moss_cushion_${ci}`, cushionGeo, matMoss);
        c.position.set(cx, L.mossBaseY + 0.014 * S, cz);
        c.scale.set(1, sy, 1);
        c.rotation.y = rand() * Math.PI;
        animGroup.add(c);
    }
    cushionGeo.dispose();

    const barkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.014 * S, 0.024 * S, 0.005 * S, 1, 2.3));
    for (const [bi, bx, bz, ry] of [
        [1, 0.024 * S, 0.072 * S, 0.42],
        [2, -0.068 * S, -0.012 * S, -0.65],
        [3, 0.066 * S, -0.016 * S, 1.15]
    ]) {
        const chip = makeMesh(`orchid_bark_chip_${bi}`, barkGeo, matBark);
        chip.position.set(bx, L.mossBaseY + 0.018 * S, bz);
        chip.rotation.set((rand() - 0.5) * 0.25, ry, (rand() - 0.5) * 0.25);
        animGroup.add(chip);
    }
    barkGeo.dispose();

    // 3. Basal Rosette of 6 Fleshy Sculpted Leaves (Lofted Lenticular Profiles)
    const leafProfile = [
        [-1.0, 0.0], [-0.55, 0.34], [0.0, 0.44], [0.55, 0.34],
        [1.0, 0.0], [0.55, -0.22], [0.0, -0.30], [-0.55, -0.22]
    ];
    const leafSpecs = [
        { ang: 0.35, len: 0.215 * S, wid: 0.056 * S, lift: 0.052 * S, droop: 0.048 * S, yOff: 0.018 * S },
        { ang: 2.15, len: 0.205 * S, wid: 0.054 * S, lift: 0.058 * S, droop: 0.044 * S, yOff: 0.022 * S },
        { ang: -1.45, len: 0.225 * S, wid: 0.058 * S, lift: 0.046 * S, droop: 0.052 * S, yOff: 0.016 * S },
        { ang: 1.18, len: 0.175 * S, wid: 0.048 * S, lift: 0.074 * S, droop: 0.026 * S, yOff: 0.032 * S },
        { ang: -2.42, len: 0.185 * S, wid: 0.050 * S, lift: 0.068 * S, droop: 0.030 * S, yOff: 0.030 * S },
        { ang: -0.48, len: 0.160 * S, wid: 0.044 * S, lift: 0.082 * S, droop: 0.018 * S, yOff: 0.038 * S }
    ];
    for (let li = 0; li < leafSpecs.length; li++) {
        const ls = leafSpecs[li];
        const ca = Math.cos(ls.ang), sa = Math.sin(ls.ang);
        const y0 = L.mossBaseY + ls.yOff;
        const pts = [
            [ca * 0.006 * S, y0 - 0.012 * S, sa * 0.006 * S],
            [ca * ls.len * 0.32, y0 + ls.lift * 0.85, sa * ls.len * 0.32],
            [ca * ls.len * 0.68, y0 + ls.lift - ls.droop * 0.22, sa * ls.len * 0.68],
            [ca * ls.len, y0 + ls.lift * 0.45 - ls.droop, sa * ls.len]
        ];
        const stations = [
            { t: 0.0, profile: leafProfile, scaleX: ls.wid * 0.28, scaleY: 0.012 * S },
            { t: 0.34, profile: leafProfile, scaleX: ls.wid * 0.82, scaleY: 0.011 * S },
            { t: 0.72, profile: leafProfile, scaleX: ls.wid * 1.0, scaleY: 0.009 * S },
            { t: 1.0, profile: leafProfile, scaleX: ls.wid * 0.12, scaleY: 0.004 * S }
        ];
        const leafGeo = makeLoftSurface(pts, stations, {
            tubularSeg: 10, radialSeg: 8, normalHint: [-sa, 0, ca], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
        const leafMesh = makeMesh(`orchid_leaf_${li + 1}`, leafGeo, matLeaf);
        if (li === 0) markNamedPart(leafMesh);
        animGroup.add(leafMesh);
    }

    // 4. Silvery-Green Aerial Roots Arching Over Moss
    const rootCurves = [
        [[0.012 * S, L.mossBaseY + 0.024 * S, 0.016 * S], [0.056 * S, L.mossBaseY + 0.044 * S, 0.064 * S], [0.094 * S, L.mossBaseY + 0.014 * S, 0.072 * S], [0.088 * S, L.mossBaseY - 0.006 * S, 0.058 * S]],
        [[-0.014 * S, L.mossBaseY + 0.022 * S, -0.018 * S], [-0.064 * S, L.mossBaseY + 0.040 * S, -0.046 * S], [-0.098 * S, L.mossBaseY + 0.012 * S, -0.052 * S], [-0.086 * S, L.mossBaseY - 0.008 * S, -0.044 * S]],
        [[-0.010 * S, L.mossBaseY + 0.026 * S, 0.020 * S], [-0.048 * S, L.mossBaseY + 0.048 * S, 0.078 * S], [-0.072 * S, L.mossBaseY + 0.016 * S, 0.092 * S], [-0.064 * S, L.mossBaseY - 0.006 * S, 0.076 * S]]
    ];
    for (let ri = 0; ri < rootCurves.length; ri++) {
        const rGeo = makeTaperedTube(rootCurves[ri], [0.0062 * S, 0.0054 * S, 0.0046 * S, 0.0030 * S], 12, 6);
        const rMesh = makeMesh(`orchid_aerial_root_${ri + 1}`, rGeo, matRoot);
        if (ri === 0) markNamedPart(rMesh);
        animGroup.add(rMesh);
    }

    // 5. Shared Reusable Blossom & Bud Geometries
    const petalWingGeo = makeSmoothBlob(L.rPetal, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.08, scaleY: 0.92, scaleZ: 0.22, seed: 31 });
    const sepalGeo = makeSmoothBlob(L.rPetal * 0.88, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.72, scaleY: 1.04, scaleZ: 0.22, seed: 37 });
    const lipGeo = makeSmoothBlob(L.rPetal * 0.56, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 0.86, scaleY: 1.02, scaleZ: 0.66, seed: 41 });
    const coreGeo = makeSmoothBlob(L.rPetal * 0.28, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 0.95, scaleY: 0.95, scaleZ: 0.80, seed: 43 });
    const budProfile = [
        [0, 0],
        [L.rBud * 0.68, L.rBud * 0.45],
        [L.rBud, L.rBud * 1.15],
        [L.rBud * 0.72, L.rBud * 1.85],
        [0, L.rBud * 2.35]
    ];
    const budGeo = makeLatheProfile(budProfile, 12);

    const evalArchSpike = (t, h, reachX, reachZ, startX, startZ) => {
        const yBase = L.mossBaseY - 0.015 * S;
        const p0 = [startX, yBase, startZ];
        const p1 = [startX + reachX * 0.10, yBase + h * 0.58, startZ + reachZ * 0.08];
        const p2 = [startX + reachX * 0.58, yBase + h * 1.08, startZ + reachZ * 0.54];
        const p3 = [startX + reachX, yBase + h * 0.78, startZ + reachZ];
        const u = 1 - t;
        const b0 = u * u * u, b1 = 3 * u * u * t, b2 = 3 * u * t * t, b3 = t * t * t;
        return [
            b0 * p0[0] + b1 * p1[0] + b2 * p2[0] + b3 * p3[0],
            b0 * p0[1] + b1 * p1[1] + b2 * p2[1] + b3 * p3[1],
            b0 * p0[2] + b1 * p1[2] + b2 * p2[2] + b3 * p3[2]
        ];
    };

    const buildBloomAt = (prefix, pStem, side, bloomScale, yawOffset, pitchOffset) => {
        const pBloom = [
            pStem[0] + side * 0.026 * S * bloomScale,
            pStem[1] + 0.008 * S * bloomScale,
            pStem[2] + 0.032 * S * bloomScale
        ];
        makeStrutBetween(`${prefix}_pedicel`, pStem, pBloom, [0.0036 * S, 0.0028 * S], matStem, {
            parent: animGroup, embed: 0.008 * S, radialSeg: 6
        });

        const grp = makeGroup(`${prefix}_group`);
        grp.position.set(pBloom[0], pBloom[1], pBloom[2]);
        grp.rotation.set(pitchOffset, yawOffset + side * 0.24, -side * 0.10);
        animGroup.add(grp);

        const bs = bloomScale;
        const rP = L.rPetal * bs;

        const dorsal = makeMesh(`${prefix}_sepal_top`, sepalGeo, matPetal);
        dorsal.position.set(0, rP * 0.84, -0.005 * S * bs);
        dorsal.rotation.x = -0.14;
        dorsal.scale.set(bs, bs, bs);
        grp.add(dorsal);

        for (const sgn of [-1, 1]) {
            const sep = makeMesh(`${prefix}_sepal_${sgn > 0 ? 'l' : 'r'}`, sepalGeo, matPetal);
            sep.position.set(sgn * rP * 0.68, -rP * 0.68, -0.007 * S * bs);
            sep.rotation.set(0.10, sgn * 0.12, -sgn * 2.38);
            sep.scale.set(bs * 0.94, bs * 0.94, bs * 0.94);
            grp.add(sep);

            const wing = makeMesh(`${prefix}_petal_${sgn > 0 ? 'l' : 'r'}`, petalWingGeo, matPetal);
            wing.position.set(sgn * rP * 0.92, rP * 0.14, 0.004 * S * bs);
            wing.rotation.set(-0.06, -sgn * 0.22, -sgn * 0.14);
            wing.scale.set(bs, bs, bs);
            grp.add(wing);
        }

        const lip = makeMesh(`${prefix}_labellum`, lipGeo, matLip);
        lip.position.set(0, -rP * 0.42, 0.015 * S * bs);
        lip.rotation.x = 0.34;
        lip.scale.set(bs, bs, bs);
        grp.add(lip);

        const core = makeMesh(`${prefix}_core`, coreGeo, matCore, false);
        core.position.set(0, -rP * 0.04, 0.018 * S * bs);
        core.scale.set(bs, bs, bs);
        grp.add(core);
        return grp;
    };

    const buildBudAt = (name, pStem, pNext, budScale) => {
        const dir = new THREE.Vector3(pNext[0] - pStem[0], pNext[1] - pStem[1], pNext[2] - pStem[2]).normalize();
        const bud = makeMesh(name, budGeo, matPetal);
        bud.position.set(pStem[0], pStem[1], pStem[2]);
        bud.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        bud.scale.set(budScale, budScale, budScale);
        animGroup.add(bud);
        return bud;
    };

    // 6. Primary Arching Flower Spike & Cascade of Blossoms
    const mainReachX = 0.165 * S;
    const mainReachZ = 0.185 * S;
    const mainPts = [];
    const mainRadii = [];
    for (let k = 0; k <= 16; k++) {
        const t = k / 16;
        mainPts.push(evalArchSpike(t, L.stemH, mainReachX, mainReachZ, 0.006 * S, -0.008 * S));
        mainRadii.push(L.rStemBase * (1 - t) + L.rStemTip * t);
    }
    const mainSpike = markNamedPart(makeMesh('orchid_main_spike', makeTaperedTube(mainPts, mainRadii, 20, 8), matStem));
    animGroup.add(mainSpike);

    let topBloomY = L.mossBaseY + L.stemH;
    let topBloomPos = [0, topBloomY, 0];
    for (let i = 0; i < L.bloomCount; i++) {
        const frac = L.bloomCount === 1 ? 0.65 : i / (L.bloomCount - 1);
        const t = 0.45 + frac * 0.41;
        const pStem = evalArchSpike(t, L.stemH, mainReachX, mainReachZ, 0.006 * S, -0.008 * S);
        const side = i % 2 === 0 ? 1 : -1;
        const bloomScale = 1.06 - frac * 0.22;
        const grp = buildBloomAt(`orchid_bloom_m${i + 1}`, pStem, side, bloomScale, 0.22, 0.10 + frac * 0.18);
        if (i === 0) markNamedPart(grp);
        if (pStem[1] > topBloomY - 0.04 * S || i === Math.floor(L.bloomCount * 0.4)) {
            topBloomPos = [pStem[0], pStem[1] + 0.06 * S, pStem[2]];
        }
    }

    for (const [bi, tBud, bScale] of [[1, 0.92, 0.92], [2, 0.99, 0.70]]) {
        const pA = evalArchSpike(tBud, L.stemH, mainReachX, mainReachZ, 0.006 * S, -0.008 * S);
        const pB = evalArchSpike(Math.min(1.04, tBud + 0.06), L.stemH, mainReachX, mainReachZ, 0.006 * S, -0.008 * S);
        buildBudAt(`orchid_bud_m${bi}`, pA, pB, bScale);
    }

    // 7. Optional Secondary Asymmetric Spike + Bamboo Support Stake & Brass Clips
    if (L.hasSecondSpikeAndStake) {
        const secH = L.stemH * 0.78;
        const secReachX = -0.155 * S;
        const secReachZ = 0.115 * S;
        const secPts = [];
        const secRadii = [];
        for (let k = 0; k <= 14; k++) {
            const t = k / 14;
            secPts.push(evalArchSpike(t, secH, secReachX, secReachZ, -0.018 * S, -0.014 * S));
            secRadii.push(L.rStemBase * 0.88 * (1 - t) + L.rStemTip * t);
        }
        const secSpike = markNamedPart(makeMesh('orchid_secondary_spike', makeTaperedTube(secPts, secRadii, 18, 7), matStem));
        animGroup.add(secSpike);

        const secCount = Math.max(2, Math.floor(L.bloomCount * 0.55));
        for (let i = 0; i < secCount; i++) {
            const frac = secCount === 1 ? 0.5 : i / (secCount - 1);
            const t = 0.50 + frac * 0.34;
            const pStem = evalArchSpike(t, secH, secReachX, secReachZ, -0.018 * S, -0.014 * S);
            const side = i % 2 === 0 ? -1 : 1;
            buildBloomAt(`orchid_bloom_s${i + 1}`, pStem, side, 0.92 - frac * 0.18, -0.45, 0.12 + frac * 0.16);
        }
        const pSB1 = evalArchSpike(0.95, secH, secReachX, secReachZ, -0.018 * S, -0.014 * S);
        const pSB2 = evalArchSpike(1.02, secH, secReachX, secReachZ, -0.018 * S, -0.014 * S);
        buildBudAt('orchid_bud_s1', pSB1, pSB2, 0.76);

        const pClipTop = evalArchSpike(0.50, L.stemH, mainReachX, mainReachZ, 0.006 * S, -0.008 * S);
        const stakeX = pClipTop[0] - 0.022 * S;
        const stakeZ = pClipTop[2] - 0.026 * S;
        const stakeBotY = L.mossBaseY - 0.025 * S;
        const stakeTopY = pClipTop[1] + 0.042 * S;
        const stakeSpan = stakeTopY - stakeBotY;

        const stakeProfile = [
            [0, stakeBotY],
            [L.rStake, stakeBotY],
            [L.rStake * 0.96, stakeBotY + stakeSpan * 0.32],
            [L.rStake * 1.18, stakeBotY + stakeSpan * 0.34],
            [L.rStake * 0.94, stakeBotY + stakeSpan * 0.36],
            [L.rStake * 0.90, stakeBotY + stakeSpan * 0.68],
            [L.rStake * 1.12, stakeBotY + stakeSpan * 0.70],
            [L.rStake * 0.88, stakeBotY + stakeSpan * 0.72],
            [L.rStake * 0.84, stakeTopY],
            [0, stakeTopY + 0.006 * S]
        ];
        const stakeMesh = markNamedPart(makeMesh('orchid_bamboo_stake', makeLatheProfile(stakeProfile, 12), matBamboo));
        stakeMesh.position.set(stakeX, 0, stakeZ);
        animGroup.add(stakeMesh);

        const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5));
        for (const [ci, tClip] of [[1, 0.28], [2, 0.48]]) {
            const pStem = evalArchSpike(tClip, L.stemH, mainReachX, mainReachZ, 0.006 * S, -0.008 * S);
            const pStake = [stakeX, pStem[1], stakeZ];
            makeStrutBetween(`orchid_clip_arm_${ci}`, pStake, pStem, 0.0036 * S, matBrass, {
                parent: animGroup, embed: 0.006 * S, radialSeg: 6
            });
            const clasp = makeMesh(`orchid_clip_clasp_${ci}`, clipGeo, matBrass);
            clasp.position.set((pStake[0] + pStem[0]) * 0.5, pStem[1], (pStake[2] + pStem[2]) * 0.5);
            animGroup.add(clasp);
        }
        clipGeo.dispose();
    }

    petalWingGeo.dispose();
    sepalGeo.dispose();
    lipGeo.dispose();
    coreGeo.dispose();
    budGeo.dispose();

    // 8. Sockets & Analytical Colliders
    addSocket('canopy_fx', animGroup, topBloomPos, [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider([saucer, potMesh, mossMound], { name: 'col_orchid_pot', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([mainSpike], { name: 'col_orchid_canopy', type: 'box', parentNode: animGroup, pad: 0.04 * S, layer: 'foliage' });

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