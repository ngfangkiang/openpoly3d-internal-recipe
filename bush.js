// Asset: bush | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl-chibi layered forest bush with gnarled stems, berry clusters, mossy stones & night firefly buds
export const meta = {
    id: 'bush',
    name: 'Stylized Forest Bush',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'foliage_cover', 'forageable_berries', 'equippable_sockets'],
    sceneTags: ['bush', 'shrub', 'foliage', 'nature', 'forest', 'berries', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_lush', options: ['spring_lush', 'autumn_amber', 'winter_frost', 'blossom_sakura'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.25, step: 0.05 },
        canopyTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasBerriesAndStones: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spring Berry Bush', values: { season: 'spring_lush', accentColor: '', foliageSpread: 1.0, canopyTiers: 2, hasBerriesAndStones: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sprout Shrub', values: { season: 'spring_lush', accentColor: '', foliageSpread: 0.80, canopyTiers: 1, hasBerriesAndStones: false, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Autumn Hedge Cluster', values: { season: 'autumn_amber', accentColor: '', foliageSpread: 1.22, canopyTiers: 3, hasBerriesAndStones: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Firefly Blossom Bush', values: { season: 'blossom_sakura', accentColor: '#FF9E2C', foliageSpread: 1.05, canopyTiers: 2, hasBerriesAndStones: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frosted Tall Thicket', values: { season: 'winter_frost', accentColor: '#00E5FF', foliageSpread: 1.15, canopyTiers: 3, hasBerriesAndStones: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['oak_tree', 'mossy_boulder', 'wooden_fence_post', 'wildflower_patch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeSmoothBlob, makeTaperedTube, makeBeveledExtrude,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_lush', 'autumn_amber', 'winter_frost', 'blossom_sakura'], 'spring_lush');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageSpread = clamp(options.foliageSpread, 0.78, 1.25, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 1, 3, 2);
    const hasBerriesAndStones = options.hasBerriesAndStones !== undefined ? Boolean(options.hasBerriesAndStones) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.3, 1.0);

    setAppliedOptions({ season, accentColor, foliageSpread, canopyTiers, hasBerriesAndStones, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring_lush: {
            leafDeep: '#2E6F40', leafMid: '#4FA342', leafBright: '#79C753',
            soil: '#6E4E37', bark: '#6A4428', stone: '#7C858F',
            berry: '#D93848', shroomCap: '#D64545', grassBase: '#3A7D38', grassTip: '#76C14F',
            glow: '#FFCC4D'
        },
        autumn_amber: {
            leafDeep: '#9E3D22', leafMid: '#D66B28', leafBright: '#F0A83C',
            soil: '#664935', bark: '#5C3B24', stone: '#7E7872',
            berry: '#B8283A', shroomCap: '#C97B2E', grassBase: '#8C5B2B', grassTip: '#D69A42',
            glow: '#FF9E2C'
        },
        winter_frost: {
            leafDeep: '#3A5E68', leafMid: '#6E9AA6', leafBright: '#DDEEF5',
            soil: '#6B747E', bark: '#54463E', stone: '#8B96A3',
            berry: '#C93B4B', shroomCap: '#5D8AA8', grassBase: '#587882', grassTip: '#C8E2EC',
            glow: '#6BE6FF'
        },
        blossom_sakura: {
            leafDeep: '#C4688A', leafMid: '#E892B2', leafBright: '#FAD0DF',
            soil: '#6B4E3D', bark: '#5C3B2E', stone: '#838894',
            berry: '#FF5C8A', shroomCap: '#E07A9A', grassBase: '#4B8B4A', grassTip: '#9CD17B',
            glow: '#FFB347'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_lush;
    const berryHex = resolveHex(accentColor, pal.berry);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spreadR: 0.44 * foliageSpread * S,
        moundR: 0.48 * foliageSpread * S,
        moundH: 0.14 * S,
        stemH: 0.34 * S,
        rStemBase: 0.068 * S,
        rPuffT1: 0.30 * foliageSpread * S,
        rPuffT2: 0.25 * foliageSpread * S,
        rPuffT3: 0.20 * foliageSpread * S,
        tier1Y: 0.32 * S,
        tier2Y: 0.56 * S,
        tier3Y: 0.76 * S,
        canopyTopY: (canopyTiers === 1 ? 0.60 : canopyTiers === 2 ? 0.80 : 0.96) * S,
        rBerry: 0.044 * S,
        rFirefly: 0.028 * S
    });

    const matSoil = makeMat('mat_bush_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.01,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.52, aoTop: 0.96
    });
    const matBark = makeMat('mat_bush_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.82, metalness: 0.02,
        microKind: 'bark', aoMode: 'warm', aoBottom: 0.56, aoTop: 0.96
    });
    const matLeafDeep = makeMat('mat_bush_leaf_deep', 'primary_surface', {
        color: pal.leafDeep, roughness: 0.64, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.62, aoTop: 1.0, weathering: roleProfile.weatheringPreset
    });
    const matLeafMid = makeMat('mat_bush_leaf_mid', 'primary_surface', {
        color: pal.leafMid, roughness: 0.54, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.68, aoTop: 1.0
    });
    const matLeafBright = makeMat('mat_bush_leaf_bright', 'secondary_trim', {
        color: pal.leafBright, roughness: 0.46, metalness: 0.03,
        aoMode: 'warm', aoBottom: 0.74, aoTop: 1.0
    });
    const matStone = makeMat('mat_bush_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.58, aoTop: 0.98
    });
    const matBerry = makeMat('mat_bush_berry', 'cloth_accent', {
        color: berryHex, roughness: 0.16, metalness: 0.06,
        clearcoat: 0.65, clearcoatRoughness: 0.12, aoMode: 'warm', aoBottom: 0.76, aoTop: 1.0
    });
    const matShroomCap = makeMat('mat_bush_shroom_cap', 'secondary_trim', {
        color: pal.shroomCap, roughness: 0.38, metalness: 0.03, aoMode: 'warm'
    });
    const matShroomStem = makeMat('mat_bush_shroom_stem', 'organic_skin', {
        color: '#FFF2DC', roughness: 0.68, metalness: 0.02, aoMode: 'warm'
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 128, baseColor: pal.grassBase, tipColor: pal.grassTip, seed: 42
    });
    const matGrassClump = makeMat('mat_bush_grass_clump', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.76, metalness: 0.02, aoBottom: 0.48, aoTop: 1.0
    });
    const matFirefly = makeMat('mat_bush_firefly', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_lush;
        const bHex = rHex(applied.accentColor, p.berry);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bush_soil) matByName.mat_bush_soil.color.set(p.soil);
        if (matByName.mat_bush_bark) matByName.mat_bush_bark.color.set(p.bark);
        if (matByName.mat_bush_leaf_deep) matByName.mat_bush_leaf_deep.color.set(p.leafDeep);
        if (matByName.mat_bush_leaf_mid) matByName.mat_bush_leaf_mid.color.set(p.leafMid);
        if (matByName.mat_bush_leaf_bright) matByName.mat_bush_leaf_bright.color.set(p.leafBright);
        if (matByName.mat_bush_stone) matByName.mat_bush_stone.color.set(p.stone);
        if (matByName.mat_bush_berry) matByName.mat_bush_berry.color.set(bHex);
        if (matByName.mat_bush_shroom_cap) matByName.mat_bush_shroom_cap.color.set(p.shroomCap);
        if (matByName.mat_bush_firefly) {
            matByName.mat_bush_firefly.color.set(gHex);
            setDayEmissive(matByName.mat_bush_firefly, gHex, 0.18);
            setNightEmissive(matByName.mat_bush_firefly, gHex, 1.55);
        }
    });

    // 1. Grounded soil plinth mound
    const moundGeo = makeSmoothBlob(L.moundR, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(9, 6), amp: 0.08, freq: 2.2,
        scaleX: 1.06, scaleY: 0.28, scaleZ: 1.02, seed: 11
    });
    const soilMound = markNamedPart(makeMesh('bush_soil_mound', moundGeo, matSoil));
    soilMound.position.set(0, L.moundH * 0.72, 0);
    animGroup.add(soilMound);

    // 2. Flared central woody core + 4 radiating gnarled stems
    const coreStemGeo = makeTaperedTube(
        [[0, L.moundH * 0.35, 0], [0.02 * S, L.moundH + L.stemH * 0.45, -0.01 * S], [-0.01 * S, L.moundH + L.stemH, 0.02 * S]],
        [L.rStemBase * 1.45, L.rStemBase * 0.92, L.rStemBase * 0.55],
        lodSeg(8, 5), lodSeg(8, 6), { capEnds: true }
    );
    const coreStem = markNamedPart(makeMesh('bush_stem_core', coreStemGeo, matBark));
    animGroup.add(coreStem);

    const branchAngles = [0.35, 1.88, 3.45, 5.05];
    for (let bi = 0; bi < branchAngles.length; bi++) {
        const ang = branchAngles[bi];
        const reach = L.spreadR * (0.64 + (bi % 2) * 0.12);
        const bTopY = L.tier1Y + 0.08 * S + (bi % 2) * 0.05 * S;
        const brGeo = makeTaperedTube(
            [
                [Math.cos(ang) * 0.02 * S, L.moundH * 0.65, Math.sin(ang) * 0.02 * S],
                [Math.cos(ang) * reach * 0.52, L.moundH + L.stemH * 0.42, Math.sin(ang) * reach * 0.52],
                [Math.cos(ang) * reach, bTopY, Math.sin(ang) * reach]
            ],
            [L.rStemBase * 0.85, L.rStemBase * 0.56, L.rStemBase * 0.30],
            lodSeg(7, 5), lodSeg(7, 5), { capEnds: true }
        );
        const brMesh = makeMesh(`bush_branch_${bi + 1}`, brGeo, matBark);
        animGroup.add(brMesh);
    }

    // 3. Layered Cloud-Puff Vinyl Canopy (Tier 1 -> Tier 2 -> Tier 3)
    const puffSegW = lodSeg(13, 9);
    const puffSegH = lodSeg(9, 7);
    const tier1Specs = [
        { ang: 0.25, rad: 0.68, yOff: 0.00, rMul: 1.06, sx: 1.12, sy: 0.86, sz: 1.04, seed: 21 },
        { ang: 1.48, rad: 0.72, yOff: 0.03, rMul: 0.98, sx: 1.05, sy: 0.88, sz: 1.12, seed: 22 },
        { ang: 2.72, rad: 0.66, yOff: -0.01, rMul: 1.04, sx: 1.14, sy: 0.84, sz: 1.02, seed: 23 },
        { ang: 3.96, rad: 0.70, yOff: 0.02, rMul: 0.96, sx: 1.04, sy: 0.88, sz: 1.10, seed: 24 },
        { ang: 5.20, rad: 0.65, yOff: 0.01, rMul: 1.02, sx: 1.10, sy: 0.85, sz: 1.06, seed: 25 }
    ];
    for (let i = 0; i < tier1Specs.length; i++) {
        const sp = tier1Specs[i];
        const pGeo = makeSmoothBlob(L.rPuffT1 * sp.rMul, {
            wSeg: puffSegW, hSeg: puffSegH, amp: 0.10, freq: 2.4,
            scaleX: sp.sx, scaleY: sp.sy, scaleZ: sp.sz, seed: sp.seed
        });
        const puff = markNamedPart(makeMesh(`bush_puff_t1_${i + 1}`, pGeo, i % 2 === 0 ? matLeafDeep : matLeafMid));
        puff.position.set(
            Math.cos(sp.ang) * L.spreadR * sp.rad,
            L.tier1Y + sp.yOff * S,
            Math.sin(sp.ang) * L.spreadR * sp.rad
        );
        puff.rotation.set((rand() - 0.5) * 0.14, sp.ang, (rand() - 0.5) * 0.14);
        animGroup.add(puff);
    }

    if (canopyTiers >= 2) {
        const tier2Specs = [
            { x: 0.16, y: 0.02, z: 0.14, rMul: 1.06, sx: 1.10, sy: 0.88, sz: 1.04, mat: matLeafMid, seed: 31 },
            { x: -0.18, y: 0.04, z: 0.10, rMul: 0.98, sx: 1.04, sy: 0.90, sz: 1.08, mat: matLeafBright, seed: 32 },
            { x: -0.10, y: 0.01, z: -0.18, rMul: 1.04, sx: 1.12, sy: 0.86, sz: 1.02, mat: matLeafMid, seed: 33 },
            { x: 0.17, y: 0.00, z: -0.14, rMul: 0.96, sx: 1.06, sy: 0.88, sz: 1.06, mat: matLeafDeep, seed: 34 }
        ];
        for (let i = 0; i < tier2Specs.length; i++) {
            const sp = tier2Specs[i];
            const pGeo = makeSmoothBlob(L.rPuffT2 * sp.rMul, {
                wSeg: puffSegW, hSeg: puffSegH, amp: 0.10, freq: 2.5,
                scaleX: sp.sx, scaleY: sp.sy, scaleZ: sp.sz, seed: sp.seed
            });
            const puff = markNamedPart(makeMesh(`bush_puff_t2_${i + 1}`, pGeo, sp.mat));
            puff.position.set(sp.x * foliageSpread * S, L.tier2Y + sp.y * S, sp.z * foliageSpread * S);
            puff.rotation.set((rand() - 0.5) * 0.12, i * 1.4, (rand() - 0.5) * 0.12);
            animGroup.add(puff);
        }
    }

    if (canopyTiers >= 3) {
        const tier3Specs = [
            { x: -0.05, y: 0.04, z: 0.04, rMul: 1.08, sx: 1.08, sy: 0.90, sz: 1.04, mat: matLeafBright, seed: 41 },
            { x: 0.11, y: -0.02, z: -0.06, rMul: 0.92, sx: 1.04, sy: 0.88, sz: 1.08, mat: matLeafMid, seed: 42 },
            { x: -0.12, y: -0.03, z: -0.08, rMul: 0.88, sx: 1.06, sy: 0.86, sz: 1.02, mat: matLeafBright, seed: 43 }
        ];
        for (let i = 0; i < tier3Specs.length; i++) {
            const sp = tier3Specs[i];
            const pGeo = makeSmoothBlob(L.rPuffT3 * sp.rMul, {
                wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.11, freq: 2.6,
                scaleX: sp.sx, scaleY: sp.sy, scaleZ: sp.sz, seed: sp.seed
            });
            const puff = markNamedPart(makeMesh(`bush_puff_t3_${i + 1}`, pGeo, sp.mat));
            puff.position.set(sp.x * foliageSpread * S, L.tier3Y + sp.y * S, sp.z * foliageSpread * S);
            puff.rotation.set((rand() - 0.5) * 0.12, i * 2.1, (rand() - 0.5) * 0.12);
            animGroup.add(puff);
        }
    }

    // 4. Sculpted Stylized Leaf Sprigs (4-view silhouette accents)
    const leafPts = [
        [0, 0], [0.048 * S, 0.045 * S], [0.055 * S, 0.115 * S],
        [0.026 * S, 0.175 * S], [0, 0.210 * S],
        [-0.026 * S, 0.175 * S], [-0.055 * S, 0.115 * S], [-0.048 * S, 0.045 * S]
    ];
    const leafSprigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.022 * S, 0.008 * S, { cornerRadius: 0.008 * S }));
    const sprigList = [
        { pos: [L.spreadR * 0.86, L.tier1Y + 0.08 * S, L.spreadR * 0.44], rot: [0.42, 0.95, -0.35], mat: matLeafBright },
        { pos: [-L.spreadR * 0.82, L.tier1Y + 0.10 * S, L.spreadR * 0.48], rot: [0.38, -0.92, 0.36], mat: matLeafBright },
        { pos: [L.spreadR * 0.46, L.tier1Y + 0.12 * S, -L.spreadR * 0.84], rot: [-0.45, 2.55, -0.28], mat: matLeafMid },
        { pos: [-L.spreadR * 0.52, L.tier1Y + 0.09 * S, -L.spreadR * 0.80], rot: [-0.40, -2.42, 0.30], mat: matLeafBright }
    ];
    if (canopyTiers >= 3) {
        sprigList.push(
            { pos: [0.04 * S, L.tier3Y + 0.14 * S, 0.06 * S], rot: [0.22, 0.40, -0.18], mat: matLeafBright },
            { pos: [-0.08 * S, L.tier3Y + 0.12 * S, -0.05 * S], rot: [-0.24, -2.15, 0.20], mat: matLeafMid }
        );
    }
    for (let si = 0; si < sprigList.length; si++) {
        const sp = sprigList[si];
        const sprig = makeMesh(`bush_leaf_sprig_${si + 1}`, leafSprigGeo, sp.mat);
        sprig.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        sprig.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        animGroup.add(sprig);
    }

    // 5. Hero Asymmetric Sprout Twig + Crown Leaf (always-on silhouette accent)
    const heroTwigStart = [L.spreadR * 0.35, (canopyTiers >= 2 ? L.tier2Y : L.tier1Y) + 0.04 * S, L.spreadR * 0.18];
    const heroTwigMid = [L.spreadR * 0.62, (canopyTiers >= 2 ? L.tier2Y : L.tier1Y) + 0.18 * S, L.spreadR * 0.30];
    const heroTwigEnd = [L.spreadR * 0.78, (canopyTiers >= 2 ? L.tier2Y : L.tier1Y) + 0.28 * S, L.spreadR * 0.36];
    const heroTwig = markNamedPart(makeMesh(
        'bush_hero_twig',
        makeTaperedTube([heroTwigStart, heroTwigMid, heroTwigEnd], [0.024 * S, 0.017 * S, 0.010 * S], 6, 6, { capEnds: true }),
        matBark
    ));
    animGroup.add(heroTwig);

    const heroLeaf = makeMesh('bush_hero_leaf', leafSprigGeo, matLeafBright);
    heroLeaf.position.set(heroTwigEnd[0] - 0.01 * S, heroTwigEnd[1] - 0.01 * S, heroTwigEnd[2]);
    heroLeaf.rotation.set(0.32, 0.78, -0.52);
    animGroup.add(heroLeaf);
    leafSprigGeo.dispose();

    // 6. Grounded Understory Grass Clumps
    const grassSpecs = [
        [L.moundR * 0.68, L.moundH * 0.42, L.moundR * 0.56, 0.35],
        [-L.moundR * 0.56, L.moundH * 0.42, -L.moundR * 0.64, 2.25]
    ];
    for (let gi = 0; gi < grassSpecs.length; gi++) {
        const [gx, gy, gz, gry] = grassSpecs[gi];
        const clump = makeGroundFoliageClump(`bush_grass_clump_${gi + 1}`, matGrassClump, {
            blades: 5, width: 0.16 * S, height: 0.20 * S, tiltDeg: 24, shadow: false
        });
        clump.position.set(gx, gy, gz);
        clump.rotation.y = gry;
        animGroup.add(clump);
    }

    // 7. Localized Night Firefly / Dewdrop Buds (<= 5% surface area accent)
    const fireflyGeo = makeSmoothBlob(L.rFirefly, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: 71 });
    const fireflyCoords = [
        [L.spreadR * 0.66, L.tier1Y + 0.14 * S, L.spreadR * 0.58],
        [-L.spreadR * 0.58, (canopyTiers >= 2 ? L.tier2Y : L.tier1Y) + 0.08 * S, L.spreadR * 0.54],
        [L.spreadR * 0.24, (canopyTiers >= 2 ? L.tier2Y : L.tier1Y) + 0.12 * S, -L.spreadR * 0.62]
    ];
    for (let fi = 0; fi < fireflyCoords.length; fi++) {
        const fc = fireflyCoords[fi];
        const bud = makeMesh(`bush_firefly_bud_${fi + 1}`, fireflyGeo, matFirefly, false);
        bud.position.set(fc[0], fc[1], fc[2]);
        animGroup.add(bud);
    }
    fireflyGeo.dispose();

    // 8. Optional Berry Clusters, Mossy Accent Stones & Asymmetric Mushroom Duo
    if (hasBerriesAndStones) {
        const berryGeo = makeSmoothBlob(L.rBerry, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 0.94, scaleZ: 1.0, seed: 55 });
        const berryClusters = [
            { cx: L.spreadR * 0.52, cy: L.tier1Y + 0.05 * S, cz: L.spreadR * 0.78 },
            { cx: -L.spreadR * 0.74, cy: L.tier1Y + 0.09 * S, cz: L.spreadR * 0.42 },
            { cx: -L.spreadR * 0.24, cy: (canopyTiers >= 2 ? L.tier2Y : L.tier1Y) + 0.04 * S, cz: -L.spreadR * 0.76 }
        ];
        let bIdx = 1;
        for (const cl of berryClusters) {
            const offsets = [[0, 0.025 * S, 0], [0.052 * S, -0.015 * S, 0.024 * S], [-0.048 * S, -0.020 * S, 0.020 * S]];
            for (const [ox, oy, oz] of offsets) {
                const berry = makeMesh(`bush_berry_${bIdx++}`, berryGeo, matBerry);
                berry.position.set(cl.cx + ox, cl.cy + oy, cl.cz + oz);
                animGroup.add(berry);
            }
        }
        berryGeo.dispose();

        // Chiseled mossy boulders grounded on -X/+Z perimeter
        const stone1Geo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.14 * S, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 61
        })), 0.08);
        const stone1 = markNamedPart(makeMesh('bush_mossy_stone_1', stone1Geo, matStone));
        stone1.position.set(-L.moundR * 0.76, 0.085 * S, L.moundR * 0.54);
        stone1.rotation.set(0.06, 0.45, -0.05);
        animGroup.add(stone1);

        const stone2Geo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.095 * S, {
            wSeg: 7, hSeg: 5, amp: 0.14, scaleX: 1.15, scaleY: 0.74, scaleZ: 1.10, seed: 62
        })), 0.08);
        const stone2 = makeMesh('bush_mossy_stone_2', stone2Geo, matStone);
        stone2.position.set(-L.moundR * 0.54, 0.062 * S, L.moundR * 0.78);
        stone2.rotation.set(-0.05, 1.2, 0.04);
        animGroup.add(stone2);

        // Asymmetric vinyl toadstool duo on +X/-Z perimeter
        const shroomStemGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.028 * S, 0.04 * S], [0.020 * S, 0.09 * S], [0.022 * S, 0.125 * S], [0, 0.125 * S]
        ], 10);
        const shroomCapGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0.004 * S], [0.072 * S, 0.022 * S], [0.056 * S, 0.052 * S], [0.028 * S, 0.068 * S], [0, 0.072 * S]
        ], 12);
        const shroomSpecs = [
            { x: L.moundR * 0.74, y: 0.03 * S, z: -L.moundR * 0.46, sc: 1.0, tiltZ: -0.10 },
            { x: L.moundR * 0.58, y: 0.03 * S, z: -L.moundR * 0.64, sc: 0.74, tiltZ: 0.12 }
        ];
        for (let mi = 0; mi < shroomSpecs.length; mi++) {
            const ms = shroomSpecs[mi];
            const st = makeMesh(`bush_shroom_stem_${mi + 1}`, shroomStemGeo, matShroomStem);
            st.position.set(ms.x, ms.y, ms.z);
            st.scale.setScalar(ms.sc);
            st.rotation.z = ms.tiltZ;
            const cap = makeMesh(`bush_shroom_cap_${mi + 1}`, shroomCapGeo, matShroomCap);
            cap.position.set(ms.x - Math.sin(ms.tiltZ) * 0.11 * S * ms.sc, ms.y + Math.cos(ms.tiltZ) * 0.11 * S * ms.sc, ms.z);
            cap.scale.setScalar(ms.sc);
            cap.rotation.z = ms.tiltZ;
            animGroup.add(st, cap);
        }
        shroomStemGeo.dispose();
        shroomCapGeo.dispose();
    }

    // Standard sockets & analytical collider
    addSocket('front_entry', animGroup, [0, 0, L.moundR + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.canopyTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'pickup'] });
    addSocket('forage_spot', animGroup, [L.spreadR * 0.56, L.tier1Y + 0.06 * S, L.spreadR * 0.78], [0, 0, 0], { accepts: ['pickup', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_bush_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}