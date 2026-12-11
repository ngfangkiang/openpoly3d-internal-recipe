// Asset: tiki_totem_lagoon_treehouse | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'tiki_totem_lagoon_treehouse',
    name: 'Tiki Totem Lagoon Treehouse',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'treehouse', 'tiki', 'totem', 'lagoon', 'tropical', 'island', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lagoon_teal', options: ['lagoon_teal', 'sunset_coral', 'volcanic_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.1, max: 3.2, step: 0.2 },
        hasDockAndTorches: { type: 'boolean', group: 'structure', default: true },
        hasLookoutFlag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lagoon Teal Treehouse', values: { colorway: 'lagoon_teal', accentColor: '', trunkHeight: 2.6, hasDockAndTorches: true, hasLookoutFlag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tiki Hut', values: { colorway: 'lagoon_teal', accentColor: '', trunkHeight: 2.1, hasDockAndTorches: false, hasLookoutFlag: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Coral Sanctuary', values: { colorway: 'sunset_coral', accentColor: '', trunkHeight: 3.2, hasDockAndTorches: true, hasLookoutFlag: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Lagoon Night', values: { colorway: 'volcanic_gold', accentColor: '#FF9E2C', trunkHeight: 2.8, hasDockAndTorches: true, hasLookoutFlag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Watchtower Reef Perch', values: { colorway: 'sunset_coral', accentColor: '#00E5FF', trunkHeight: 2.4, hasDockAndTorches: false, hasLookoutFlag: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tiki_lagoon_outrigger_canoe', 'carved_totem_torch_brazier', 'tropical_bamboo_dock_bridge', 'lagoon_coral_arch_reef'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeFaceted, makeSubdividedSheet, makeStrutBetween,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, bindAutoSkinByAxis,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lagoon_teal', 'sunset_coral', 'volcanic_gold'], 'lagoon_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.1, 3.2, 2.6);
    const hasDockAndTorches = options.hasDockAndTorches !== undefined ? Boolean(options.hasDockAndTorches) : true;
    const hasLookoutFlag = options.hasLookoutFlag !== undefined ? Boolean(options.hasLookoutFlag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, hasDockAndTorches, hasLookoutFlag, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        lagoon_teal: {
            trunk: '#7C4F2E', bamboo: '#C59A5B', thatch: '#D9A84E', trim: '#22A89A',
            water: '#2BC4D8', waterDeep: '#146B7E', cloth: '#E05A47', leaf: '#45A84C', glow: '#FF9E2C'
        },
        sunset_coral: {
            trunk: '#6F4228', bamboo: '#CFA063', thatch: '#C98A3E', trim: '#E55B54',
            water: '#2FBCD1', waterDeep: '#1A5E7A', cloth: '#F2B84B', leaf: '#3F9E4A', glow: '#FFB340'
        },
        volcanic_gold: {
            trunk: '#573624', bamboo: '#B5894E', thatch: '#B87F36', trim: '#D99B2B',
            water: '#1FA5B8', waterDeep: '#10495C', cloth: '#C93B4B', leaf: '#378C46', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.lagoon_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 2.75 * S,
        plinthH: 0.28 * S,
        waterY: 0.21 * S,
        trunkBaseY: 0.24 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.82 * S,
        rTrunkMid: 0.68 * S,
        rTrunkTop: 0.74 * S,
        deckY: (0.24 + trunkHeight) * S,
        deckW: 3.65 * S,
        deckH: 0.22 * S,
        deckD: 3.45 * S,
        hutW: 2.45 * S,
        hutH: 1.95 * S,
        hutD: 2.15 * S,
        hutZ: -0.22 * S,
        roofW: 3.35 * S,
        roofD: 3.05 * S,
        pitchH: 1.52 * S,
        roofThick: 0.18 * S,
        roofSag: Math.max(0.11, roleProfile.roofSag || 0.12) * S,
        wallTaper: 0.92,
        hasDockAndTorches,
        hasLookoutFlag
    });

    const matStone = makeMat('mat_tiki_stone', 'stone_mineral', { color: '#636B73', roughness: 0.89, metalness: 0.02 });
    const matSand = makeMat('mat_tiki_sand', 'stone_mineral', { color: '#E4C58C', roughness: 0.90, metalness: 0.02 });
    const matWaterDeep = makeMat('mat_tiki_water_deep', 'primary_surface', { color: pal.waterDeep, roughness: 0.56, metalness: 0.04 });
    const matWater = makeMat('mat_tiki_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.16,
        transparent: true, opacity: 0.80, depthWrite: false, side: THREE.FrontSide
    });
    const matTrunk = makeMat('mat_tiki_trunk', 'wood_natural', { color: pal.trunk, roughness: 0.76, metalness: 0.02, microKind: 'bark' });
    const matBamboo = makeMat('mat_tiki_bamboo', 'wood_natural', { color: pal.bamboo, roughness: 0.68, metalness: 0.03, microKind: 'wood' });
    const matDarkWood = makeMat('mat_tiki_darkwood', 'wood_natural', { color: '#4B2D1A', roughness: 0.74, metalness: 0.02 });
    const matThatch = makeMat('mat_tiki_thatch', 'primary_surface', { color: pal.thatch, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matTrim = makeMat('mat_tiki_paint', 'secondary_trim', { color: pal.trim, roughness: 0.44, metalness: 0.06 });
    const matCloth = makeMat('mat_tiki_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeaf = makeMat('mat_tiki_leaf', 'primary_surface', { color: pal.leaf, roughness: 0.48, metalness: 0.02 });
    const matBrass = makeMat('mat_tiki_brass', 'metal_hardware', { color: '#C9943E', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_tiki_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lagoon_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tiki_trunk) matByName.mat_tiki_trunk.color.set(p.trunk);
        if (matByName.mat_tiki_bamboo) matByName.mat_tiki_bamboo.color.set(p.bamboo);
        if (matByName.mat_tiki_thatch) matByName.mat_tiki_thatch.color.set(p.thatch);
        if (matByName.mat_tiki_paint) matByName.mat_tiki_paint.color.set(p.trim);
        if (matByName.mat_tiki_cloth) matByName.mat_tiki_cloth.color.set(p.cloth);
        if (matByName.mat_tiki_leaf) matByName.mat_tiki_leaf.color.set(p.leaf);
        if (matByName.mat_tiki_water) matByName.mat_tiki_water.color.set(p.water);
        if (matByName.mat_tiki_water_deep) matByName.mat_tiki_water_deep.color.set(p.waterDeep);
        if (matByName.mat_tiki_glow) {
            matByName.mat_tiki_glow.color.set(g);
            setDayEmissive(matByName.mat_tiki_glow, g, 0.24);
            setNightEmissive(matByName.mat_tiki_glow, g, 1.55);
        }
    });

    // 1. Lagoon Island Diorama Plinth
    const plinthRimGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, 0.08 * S],
        [L.rPlinth * 0.98, L.plinthH],
        [L.rPlinth * 0.88, L.plinthH + 0.01 * S],
        [L.rPlinth * 0.85, 0.14 * S],
        [0, 0.14 * S]
    ], 28);
    const plinth = markNamedPart(makeMesh('lagoon_plinth_rim', plinthRimGeo, matStone));
    animGroup.add(plinth);

    const seabedGeo = makeLatheProfile([
        [0, 0.12 * S],
        [L.rPlinth * 0.86, 0.12 * S],
        [L.rPlinth * 0.86, 0.16 * S],
        [0, 0.16 * S]
    ], 24);
    const seabed = makeMesh('lagoon_seabed', seabedGeo, matWaterDeep);
    animGroup.add(seabed);

    const waterGeo = makeLatheProfile([
        [0, L.waterY - 0.02 * S],
        [L.rPlinth * 0.87, L.waterY - 0.02 * S],
        [L.rPlinth * 0.87, L.waterY],
        [0, L.waterY]
    ], 28);
    const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    animGroup.add(waterMesh);

    const sandKnollGeo = makeLatheProfile([
        [0, 0.12 * S],
        [1.62 * S, 0.12 * S],
        [1.56 * S, 0.25 * S],
        [1.24 * S, 0.34 * S],
        [0.85 * S, 0.38 * S],
        [0, 0.38 * S]
    ], 24);
    const sandKnoll = markNamedPart(makeMesh('lagoon_sand_knoll', sandKnollGeo, matSand));
    animGroup.add(sandKnoll);

    const rockConfigs = [
        [-1.85 * S, 0.22 * S, 0.85 * S, 0.42 * S, 1.25, 0.72, 1.05],
        [1.92 * S, 0.21 * S, -0.78 * S, 0.46 * S, 1.15, 0.78, 1.20],
        [-1.35 * S, 0.23 * S, -1.55 * S, 0.38 * S, 1.20, 0.68, 1.10],
        [1.42 * S, 0.22 * S, 1.32 * S, 0.34 * S, 1.10, 0.65, 1.15]
    ];
    for (const [ri, [rx, ry, rz, rad, sx, sy, sz]] of rockConfigs.entries()) {
        const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rad, { wSeg: 9, hSeg: 7, amp: 0.16, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 41 + ri * 7 })));
        const rock = makeMesh(`lagoon_rock_${ri + 1}`, rGeo, matStone);
        rock.position.set(rx, ry, rz);
        rock.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(rock);
    }

    const shrubGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.28, scaleY: 0.82, scaleZ: 1.12 });
    const shrubSpots = [
        [-1.12 * S, 0.38 * S, 0.68 * S],
        [1.18 * S, 0.38 * S, 0.58 * S],
        [-0.95 * S, 0.38 * S, -0.96 * S],
        [0.98 * S, 0.38 * S, -0.92 * S]
    ];
    for (const [si, [sx, sy, sz]] of shrubSpots.entries()) {
        const sh = makeMesh(`lagoon_shrub_${si + 1}`, shrubGeo, matLeaf);
        sh.position.set(sx, sy, sz);
        sh.rotation.y = si * 1.1;
        animGroup.add(sh);
    }
    shrubGeo.dispose();

    // 2. Hero Carved Tiki Totem Trunk & Roots
    const trunkPts = [
        [0, L.trunkBaseY],
        [L.rTrunkBase * 1.22, L.trunkBaseY],
        [L.rTrunkBase * 1.04, L.trunkBaseY + L.trunkH * 0.16],
        [L.rTrunkMid * 0.98, L.trunkBaseY + L.trunkH * 0.42],
        [L.rTrunkMid * 1.05, L.trunkBaseY + L.trunkH * 0.68],
        [L.rTrunkTop * 1.02, L.deckY + 0.08 * S],
        [0, L.deckY + 0.08 * S]
    ];
    const trunkMesh = markNamedPart(makeMesh('tiki_totem_trunk', makeLatheProfile(trunkPts, 22), matTrunk));
    animGroup.add(trunkMesh);

    const rootAngles = [-2.55, -1.65, -0.68, 0.72, 1.85];
    for (const [ri, ang] of rootAngles.entries()) {
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rTube = makeTaperedTube([
            [ca * L.rTrunkBase * 0.52, L.trunkBaseY + 0.62 * S, sa * L.rTrunkBase * 0.52],
            [ca * L.rTrunkBase * 1.12, L.trunkBaseY + 0.34 * S, sa * L.rTrunkBase * 1.12],
            [ca * L.rTrunkBase * 1.62, L.trunkBaseY + 0.04 * S, sa * L.rTrunkBase * 1.62]
        ], [0.22 * S, 0.16 * S, 0.09 * S], 10, 8);
        const rootMesh = makeMesh(`tiki_root_${ri + 1}`, rTube, matTrunk);
        animGroup.add(rootMesh);
    }

    // Carved Tiki Face Relief on Front (+Z) of Trunk
    const faceMidY = L.trunkBaseY + L.trunkH * 0.52;
    const faceZ = L.rTrunkMid * 0.94;
    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.18 * S, 0.24 * S, 0.04 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const brow = makeMesh(`tiki_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matDarkWood);
        brow.position.set(sgn * 0.24 * S, faceMidY + 0.34 * S, faceZ + 0.06 * S);
        brow.rotation.set(0.08, sgn * 0.24, -sgn * 0.26);
        animGroup.add(brow);
    }
    browGeo.dispose();

    const eyeFrameGeo = makeRoundedBox(0.28 * S, 0.22 * S, 0.14 * S, 0.04 * S, 2, 2.4);
    const eyeGlowGeo = makeRoundedBox(0.18 * S, 0.13 * S, 0.08 * S, 0.03 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const ef = makeMesh(`tiki_eye_socket_${sgn > 0 ? 'l' : 'r'}`, eyeFrameGeo, matDarkWood);
        ef.position.set(sgn * 0.25 * S, faceMidY + 0.14 * S, faceZ + 0.04 * S);
        ef.rotation.y = sgn * 0.26;
        const eg = makeMesh(`tiki_eye_glow_${sgn > 0 ? 'l' : 'r'}`, eyeGlowGeo, matGlow, false);
        eg.position.set(sgn * 0.26 * S, faceMidY + 0.14 * S, faceZ + 0.095 * S);
        eg.rotation.y = sgn * 0.26;
        animGroup.add(ef, eg);
    }
    eyeFrameGeo.dispose();
    eyeGlowGeo.dispose();

    const noseMesh = markNamedPart(makeMesh('tiki_carved_nose', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.42 * S, 0.24 * S, 0.04 * S, 2, 2.4, 0.68)), matTrim));
    noseMesh.position.set(0, faceMidY - 0.02 * S, faceZ + 0.10 * S);
    animGroup.add(noseMesh);

    const cheekGeo = makeRoundedBox(0.24 * S, 0.12 * S, 0.10 * S, 0.02 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const ch = makeMesh(`tiki_cheek_paint_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
        ch.position.set(sgn * 0.46 * S, faceMidY - 0.08 * S, faceZ - 0.06 * S);
        ch.rotation.set(0, sgn * 0.62, sgn * 0.16);
        animGroup.add(ch);
    }
    cheekGeo.dispose();

    const mouthFrame = markNamedPart(makeMesh('tiki_carved_mouth', makeRecessedPanel(0.76 * S, 0.34 * S, 0.18 * S, 0.06 * S, 0.11 * S, 0.02 * S), matDarkWood));
    mouthFrame.position.set(0, faceMidY - 0.40 * S, faceZ + 0.07 * S);
    animGroup.add(mouthFrame);

    const toothGeo = makeRoundedBox(0.11 * S, 0.17 * S, 0.07 * S, 0.02 * S, 1, 2.5);
    for (const [ti, tx] of [-0.22 * S, -0.075 * S, 0.075 * S, 0.22 * S].entries()) {
        const tooth = makeMesh(`tiki_tooth_${ti + 1}`, toothGeo, matBamboo);
        tooth.position.set(tx, faceMidY - 0.40 * S, faceZ + 0.095 * S);
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    // Rear Trunk Detail & Vine Wrap (back_34 polish)
    const rearPlaque = makeMesh('tiki_rear_plaque', makeRoundedBox(0.64 * S, 0.72 * S, 0.14 * S, 0.04 * S, 2, 2.4), matDarkWood);
    rearPlaque.position.set(0, faceMidY, -(L.rTrunkMid * 0.96));
    animGroup.add(rearPlaque);

    const tribalMedallionMat = makeCanvasDecal('mat_tiki_tribal_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: '#4B2D1A', primaryColor: '#F2C14E', accentColor: pal.trim });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('tiki_rear_medallion_decal', rearPlaque, tribalMedallionMat, [0.50 * S, 0.50 * S], { face: '-z', surfaceOffset: 0.008 * S, parent: animGroup });

    const vineGeo = wrapRibbonOnSurface((y) => {
        const u = clamp((y - L.trunkBaseY) / L.trunkH, 0, 1, 0.5);
        return L.rTrunkBase * (1.04 - 0.16 * Math.sin(u * Math.PI));
    }, L.trunkBaseY + 0.25 * S, L.deckY - 0.18 * S, { turns: 1.15, samples: 28, thickness: 0.055 * S, width: 0.10 * S, embed: 0.018 * S, startDeg: 135, profile: 'round' });
    const trunkVine = makeMesh('tiki_trunk_vine', vineGeo, matLeaf);
    animGroup.add(trunkVine);

    // 3. Elevated Bamboo Treehouse Platform & Veranda
    const deckMesh = markNamedPart(makeMesh('treehouse_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.06 * S, 2, 2.4)), matBamboo));
    deckMesh.position.set(0, L.deckY + L.deckH * 0.5, 0);
    animGroup.add(deckMesh);

    const deckRim = makeMesh('treehouse_deck_trim', makeRoundedBox(L.deckW + 0.06 * S, 0.10 * S, L.deckD + 0.06 * S, 0.03 * S, 2, 2.5), matTrim);
    deckRim.position.set(0, L.deckY + 0.05 * S, 0);
    animGroup.add(deckRim);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `deck_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * L.rTrunkTop * 0.62, L.deckY - 0.72 * S, sz * L.rTrunkTop * 0.62],
                [sx * L.deckW * 0.40, L.deckY + 0.04 * S, sz * L.deckD * 0.40],
                0.075 * S, matDarkWood, { parent: animGroup, embed: 0.04 * S }
            );
        }
    }

    const deckTopY = L.deckY + L.deckH;
    const railH = 0.68 * S;
    const railHalfX = L.deckW * 0.45;
    const railHalfZ = L.deckD * 0.45;
    const railPostGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.055 * S, railH], [0.070 * S, railH + 0.06 * S], [0, railH + 0.08 * S]
    ], 10);

    const railPosts = [
        [-railHalfX, railHalfZ],
        [-0.32 * S, railHalfZ],
        [0.62 * S, railHalfZ],
        [railHalfX, railHalfZ],
        [railHalfX, 0],
        [railHalfX, -railHalfZ],
        [0, -railHalfZ],
        [-railHalfX, -railHalfZ],
        [-railHalfX, 0]
    ];
    for (const [pi, [px, pz]] of railPosts.entries()) {
        const post = makeMesh(`veranda_post_${pi + 1}`, railPostGeo, matBamboo);
        post.position.set(px, deckTopY - 0.02 * S, pz);
        animGroup.add(post);
    }
    railPostGeo.dispose();

    const railSpans = [
        [[-railHalfX, railHalfZ], [-0.32 * S, railHalfZ]],
        [[0.62 * S, railHalfZ], [railHalfX, railHalfZ]],
        [[railHalfX, railHalfZ], [railHalfX, -railHalfZ]],
        [[railHalfX, -railHalfZ], [-railHalfX, -railHalfZ]],
        [[-railHalfX, -railHalfZ], [-railHalfX, railHalfZ]]
    ];
    for (const [ri, [[ax, az], [bx, bz]]] of railSpans.entries()) {
        makeStrutBetween(`veranda_top_rail_${ri + 1}`, [ax, deckTopY + railH - 0.05 * S, az], [bx, deckTopY + railH - 0.05 * S, bz], 0.036 * S, matBamboo, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`veranda_mid_rail_${ri + 1}`, [ax, deckTopY + railH * 0.45, az], [bx, deckTopY + railH * 0.45, bz], 0.028 * S, matBamboo, { parent: animGroup, embed: 0.02 * S });
        const mx = (ax + bx) * 0.5, mz = (az + bz) * 0.5;
        makeStrutBetween(`veranda_baluster_${ri + 1}`, [mx, deckTopY - 0.02 * S, mz], [mx, deckTopY + railH - 0.05 * S, mz], 0.026 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
    }

    // 4. Tapered Tiki Hut Cabin
    const hutBaseY = deckTopY - 0.02 * S;
    const hutWalls = markNamedPart(makeMesh('tiki_hut_walls', makeRoundedBox(L.hutW, L.hutH, L.hutD, 0.07 * S, 2, 2.45, L.wallTaper), matBamboo));
    hutWalls.position.set(0, hutBaseY + L.hutH * 0.5, L.hutZ);
    animGroup.add(hutWalls);

    const colGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.095 * S, L.hutH * 0.33], [0.115 * S, L.hutH * 0.36],
        [0.095 * S, L.hutH * 0.68], [0.115 * S, L.hutH * 0.71], [0.10 * S, L.hutH + 0.04 * S], [0, L.hutH + 0.04 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const c = makeMesh(`hut_bamboo_col_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matDarkWood);
            c.position.set(sx * L.hutW * 0.47, hutBaseY, L.hutZ + sz * L.hutD * 0.47);
            animGroup.add(c);
        }
    }
    colGeo.dispose();

    // Front Recessed Doorway (+Z)
    const doorFrame = markNamedPart(makeMesh('tiki_hut_door', makeRecessedPanel(0.92 * S, 1.44 * S, 0.24 * S, 0.09 * S, 0.16 * S, 0.02 * S), matDarkWood));
    doorFrame.position.set(0.12 * S, hutBaseY + 0.72 * S, L.hutZ + L.hutD * 0.5 + 0.05 * S);
    animGroup.add(doorFrame);

    const doorLintel = makeMesh('tiki_door_lintel', bakeConvexEdgeHighlight(makeRoundedBox(1.22 * S, 0.20 * S, 0.28 * S, 0.03 * S, 2, 2.4)), matTrim);
    doorLintel.position.set(0.12 * S, hutBaseY + 1.50 * S, L.hutZ + L.hutD * 0.5 + 0.08 * S);
    animGroup.add(doorLintel);

    const lintelBadgeMat = makeCanvasDecal('mat_tiki_lintel_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFF2CC';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        for (let i = 0; i <= 8; i++) {
            const x = (i / 8) * w;
            const y = i % 2 === 0 ? h * 0.28 : h * 0.72;
            if (i === 0) ctx2d.moveTo(x, y);
            else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, h * 0.24, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 128, roughness: 0.40, metalness: 0.12 });
    mountSurfaceDecal('tiki_door_lintel_decal', doorLintel, lintelBadgeMat, [1.06 * S, 0.14 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // Recessed Hut Windows (Sides & Rear)
    const winFrameGeo = makeRecessedPanel(0.72 * S, 0.74 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.54 * S, 0.56 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.84 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const winY = hutBaseY + 1.06 * S;
    const taperWin = 1 - (1 - L.wallTaper) * ((winY - hutBaseY) / L.hutH);
    const slopeZ = Math.atan2(L.hutD * 0.5 * (1 - L.wallTaper), L.hutH);
    const slopeX = Math.atan2(L.hutW * 0.5 * (1 - L.wallTaper), L.hutH);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, L.hutW * 0.5 * taperWin + 0.03 * S, L.hutZ, Math.PI * 0.5, -slopeX],
        [2, -(L.hutW * 0.5 * taperWin + 0.03 * S), L.hutZ, -Math.PI * 0.5, -slopeX],
        [3, 0, L.hutZ - (L.hutD * 0.5 * taperWin + 0.03 * S), Math.PI, -slopeZ]
    ]) {
        const wf = makeMesh(`hut_win_frame_${wi}`, winFrameGeo, matDarkWood);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`hut_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`hut_win_sill_${wi}`, sillGeo, matTrim);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.37 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();

    // Asymmetric Side Shade Awning & Drum Prop (-X side)
    const awning = makeMesh('veranda_side_awning', makeRoundedBox(0.68 * S, 0.09 * S, 1.32 * S, 0.02 * S, 2, 2.4), matCloth);
    awning.position.set(-(L.hutW * 0.5 + 0.24 * S), hutBaseY + 1.56 * S, L.hutZ);
    awning.rotation.z = 0.30;
    animGroup.add(awning);
    for (const dz of [-0.46 * S, 0.46 * S]) {
        makeStrutBetween(
            `awning_strut_${dz > 0 ? 'f' : 'b'}`,
            [-(L.hutW * 0.47), hutBaseY + 1.18 * S, L.hutZ + dz],
            [-(L.hutW * 0.5 + 0.48 * S), hutBaseY + 1.44 * S, L.hutZ + dz],
            0.032 * S, matBamboo, { parent: animGroup, embed: 0.03 * S }
        );
    }
    const drumMesh = makeMesh('veranda_tribal_drum', makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.20 * S, 0.22 * S], [0.17 * S, 0.42 * S], [0.19 * S, 0.46 * S], [0, 0.46 * S]
    ], 14), matDarkWood);
    drumMesh.position.set(-(L.hutW * 0.5 + 0.28 * S), deckTopY - 0.01 * S, L.hutZ + 0.15 * S);
    animGroup.add(drumMesh);

    // 5. Flared Palm-Thatch Roof & Gables
    const roofBaseY = hutBaseY + L.hutH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('tiki_thatch_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matThatch));
    roofMesh.position.set(0, roofBaseY, L.hutZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('tiki_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.22 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matDarkWood);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, L.hutZ);
    animGroup.add(ridgeBeam);

    const finialGeo = makeRoundedBox(0.10 * S, 0.52 * S, 0.10 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const tilt of [-0.42, 0.42]) {
            const fin = makeMesh(`roof_finial_${sx > 0 ? 'l' : 'r'}_${tilt > 0 ? 'a' : 'b'}`, finialGeo, matTrim);
            fin.position.set(sx * (L.roofW * 0.5 + 0.02 * S), roofBaseY + L.pitchH + 0.14 * S, L.hutZ);
            fin.rotation.x = tilt;
            animGroup.add(fin);
        }
    }
    finialGeo.dispose();

    const gHalfD = L.hutD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.hutW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`tiki_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matBamboo);
        g.position.set(sgn * (L.hutW * 0.43), roofBaseY, L.hutZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Lush Tropical Palm Tree Rising Beside Right-Rear Eave (+X, -Z)
    const palmTopX = L.deckW * 0.46 + 0.52 * S;
    const palmTopY = roofBaseY + L.pitchH + 0.95 * S;
    const palmTopZ = L.hutZ - L.hutD * 0.42 - 0.18 * S;
    const palmTrunkGeo = makeTaperedTube([
        [L.rTrunkBase * 0.65, L.trunkBaseY + 0.35 * S, -L.rTrunkBase * 0.45],
        [L.deckW * 0.42, L.deckY + 0.25 * S, L.hutZ - L.hutD * 0.38],
        [L.deckW * 0.48 + 0.28 * S, roofBaseY + 0.85 * S, palmTopZ],
        [palmTopX, palmTopY, palmTopZ]
    ], [0.24 * S, 0.19 * S, 0.15 * S, 0.11 * S], 14, 10);
    const palmTrunk = markNamedPart(makeMesh('lagoon_palm_trunk', palmTrunkGeo, matTrunk));
    animGroup.add(palmTrunk);

    const frondGeo = makeSmoothBlob(0.46 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 0.62, scaleY: 0.36, scaleZ: 1.75 });
    for (let fi = 0; fi < 5; fi++) {
        const ang = (fi / 5) * Math.PI * 2 + 0.35;
        const frond = makeMesh(`palm_canopy_frond_${fi + 1}`, frondGeo, matLeaf);
        frond.position.set(
            palmTopX + Math.sin(ang) * 0.64 * S,
            palmTopY + 0.04 * S,
            palmTopZ + Math.cos(ang) * 0.64 * S
        );
        frond.rotation.set(0.32, ang, 0);
        animGroup.add(frond);
    }
    frondGeo.dispose();

    const crownCap = makeMesh('palm_canopy_crown', makeSmoothBlob(0.38 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15 }), matLeaf);
    crownCap.position.set(palmTopX, palmTopY + 0.16 * S, palmTopZ);
    animGroup.add(crownCap);

    const cocoGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0 });
    for (const [ci, ang] of [0.4, 2.5, 4.6].entries()) {
        const coco = makeMesh(`palm_coconut_${ci + 1}`, cocoGeo, matDarkWood);
        coco.position.set(palmTopX + Math.sin(ang) * 0.16 * S, palmTopY - 0.08 * S, palmTopZ + Math.cos(ang) * 0.16 * S);
        animGroup.add(coco);
    }
    cocoGeo.dispose();

    // 6. Structure Knob 1: Lagoon Pier Dock, Rope-Bridge Ladder, Torches & Signboard
    if (hasDockAndTorches) {
        const dockW = 1.24 * S;
        const dockD = 1.18 * S;
        const dockX = 0.14 * S;
        const dockZ = 1.62 * S;
        const dockY = 0.36 * S;

        for (let pi = 0; pi < 5; pi++) {
            const plank = makeMesh(`dock_plank_${pi + 1}`, makeRoundedBox(dockW, 0.08 * S, 0.20 * S, 0.02 * S, 1, 2.4), matBamboo);
            plank.position.set(dockX, dockY, dockZ - dockD * 0.40 + pi * 0.22 * S);
            plank.rotation.y = (rand() - 0.5) * 0.04;
            animGroup.add(plank);
        }
        const pilingGeo = makeLatheProfile([[0, 0.10 * S], [0.075 * S, 0.10 * S], [0.068 * S, dockY + 0.24 * S], [0, dockY + 0.26 * S]], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pile = makeMesh(`dock_piling_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilingGeo, matDarkWood);
                pile.position.set(dockX + sx * (dockW * 0.42), 0, dockZ + sz * (dockD * 0.40));
                animGroup.add(pile);
            }
        }
        pilingGeo.dispose();

        // Slanted Bamboo Ladder from Dock up to Veranda Entry Opening
        const ladBotY = dockY + 0.02 * S;
        const ladTopY = deckTopY + 0.02 * S;
        const ladBotZ = dockZ + 0.22 * S;
        const ladTopZ = railHalfZ - 0.04 * S;
        const ladHalfW = 0.30 * S;
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `ladder_rail_${sgn > 0 ? 'l' : 'r'}`,
                [dockX + sgn * ladHalfW, ladBotY, ladBotZ],
                [dockX + sgn * ladHalfW, ladTopY, ladTopZ],
                0.042 * S, matBamboo, { parent: animGroup, embed: 0.03 * S }
            );
        }
        const rungCount = 6;
        for (let r = 1; r <= rungCount; r++) {
            const t = r / (rungCount + 1);
            const ry = ladBotY + (ladTopY - ladBotY) * t;
            const rz = ladBotZ + (ladTopZ - ladBotZ) * t;
            makeStrutBetween(`ladder_rung_${r}`, [dockX - ladHalfW, ry, rz], [dockX + ladHalfW, ry, rz], 0.030 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
        }

        // Twin Tiki Torches Clamped Inside Plinth Footprint
        const torchPoleGeo = makeLatheProfile([[0, 0.12 * S], [0.052 * S, 0.12 * S], [0.042 * S, 1.48 * S], [0, 1.48 * S]], 10);
        const torchBowlGeo = makeLatheProfile([[0, 0], [0.06 * S, 0], [0.13 * S, 0.16 * S], [0.10 * S, 0.20 * S], [0, 0.14 * S]], 12);
        const flameGeo = makeSmoothBlob(0.10 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85 });
        for (const [ti, tx, tz] of [[1, -1.05 * S, 1.72 * S], [2, 1.28 * S, 1.56 * S]]) {
            const tp = makeMesh(`tiki_torch_pole_${ti}`, torchPoleGeo, matBamboo);
            tp.position.set(tx, 0, tz);
            const tb = makeMesh(`tiki_torch_bowl_${ti}`, torchBowlGeo, matBrass);
            tb.position.set(tx, 1.44 * S, tz);
            const tf = makeMesh(`tiki_torch_flame_${ti}`, flameGeo, matGlow, false);
            tf.position.set(tx, 1.66 * S, tz);
            animGroup.add(tp, tb, tf);
        }
        torchPoleGeo.dispose();
        torchBowlGeo.dispose();
        flameGeo.dispose();

        // Hanging Tribal Signboard on Front-Right Veranda Corner
        const signX = railHalfX - 0.12 * S;
        const signY = deckTopY + 1.58 * S;
        makeStrutBetween('tiki_sign_bracket', [signX, signY, railHalfZ - 0.45 * S], [signX, signY, railHalfZ + 0.56 * S], 0.032 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('tiki_sign_post', [signX, deckTopY - 0.02 * S, railHalfZ - 0.04 * S], [signX, signY + 0.06 * S, railHalfZ - 0.04 * S], 0.045 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
        const signBoard = markNamedPart(makeMesh('tiki_hanging_sign', makeRoundedBox(0.10 * S, 0.44 * S, 0.58 * S, 0.02 * S, 2, 2.4), matDarkWood));
        signBoard.position.set(signX, signY - 0.42 * S, railHalfZ + 0.24 * S);
        animGroup.add(signBoard);
        for (const dz of [-0.16 * S, 0.16 * S]) {
            makeStrutBetween(`tiki_sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, signY, railHalfZ + 0.24 * S + dz], [signX, signY - 0.20 * S, railHalfZ + 0.24 * S + dz], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        }
        const signDecalMat = makeCanvasDecal('mat_tiki_sign_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#4B2D1A';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#F2C14E';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#FFF2CC';
            ctx2d.font = 'bold 92px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('TIKI', w * 0.5, h * 0.52, w - 72);
        }, { width: 256, height: 192, roughness: 0.42, metalness: 0.10 });
        mountSurfaceDecal('tiki_sign_face_r', signBoard, signDecalMat, [0.46 * S, 0.34 * S], { face: '+x', surfaceOffset: 0.008 * S, parent: animGroup });
        mountSurfaceDecal('tiki_sign_face_l', signBoard, signDecalMat, [0.46 * S, 0.34 * S], { face: '-x', surfaceOffset: 0.008 * S, parent: animGroup });
    }

    // 7. Structure Knob 2: Lookout Totem Flagpole, Lantern & Skinned Tribal Banner
    if (hasLookoutFlag) {
        const flagPoleX = -railHalfX + 0.06 * S;
        const flagPoleZ = -railHalfZ + 0.12 * S;
        const poleTopY = roofBaseY + L.pitchH + 1.15 * S;
        const flagPoleGeo = makeLatheProfile([
            [0, deckTopY - 0.04 * S],
            [0.065 * S, deckTopY - 0.04 * S],
            [0.048 * S, poleTopY],
            [0.095 * S, poleTopY + 0.12 * S],
            [0.075 * S, poleTopY + 0.28 * S],
            [0, poleTopY + 0.34 * S]
        ], 12);
        const flagPole = markNamedPart(makeMesh('tiki_lookout_pole', flagPoleGeo, matBamboo));
        flagPole.position.set(flagPoleX, 0, flagPoleZ);
        animGroup.add(flagPole);

        const bannerGeo = makeSubdividedSheet(0.95 * S, 0.52 * S, 0.025 * S, {
            segX: 10, segY: 5, topWidthRatio: 1.0, bottomWidthRatio: 0.85,
            pleatAmp: 0.035 * S, pleatCount: 2, centered: false
        });
        bannerGeo.translate(flagPoleX + 0.04 * S, poleTopY - 0.54 * S, flagPoleZ);
        const flagRig = bindAutoSkinByAxis('tiki_tribal_banner', bannerGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: animGroup, shadow: true
        });
        if (flagRig && flagRig.mesh) flagRig.mesh.receiveShadow = false;

        makeStrutBetween('lantern_arm', [flagPoleX, poleTopY - 0.88 * S, flagPoleZ], [flagPoleX - 0.42 * S, poleTopY - 0.88 * S, flagPoleZ + 0.24 * S], 0.024 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        const lantCap = makeMesh('lagoon_lantern_cap', makeLatheProfile([[0, 0], [0.14 * S, 0], [0.08 * S, 0.10 * S], [0, 0.12 * S]], 10), matBrass);
        lantCap.position.set(flagPoleX - 0.42 * S, poleTopY - 0.98 * S, flagPoleZ + 0.24 * S);
        const lantOrb = makeMesh('lagoon_lantern_orb', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matGlow, false);
        lantOrb.position.set(flagPoleX - 0.42 * S, poleTopY - 1.08 * S, flagPoleZ + 0.24 * S);
        animGroup.add(lantCap, lantOrb);
    }

    // 8. Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0.12 * S, deckTopY, L.hutZ + L.hutD * 0.5 + 0.28 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.18 * S, L.hutZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0.12 * S, hutBaseY + 1.50 * S, L.hutZ + L.hutD * 0.5 + 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_lagoon_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(trunkMesh, { name: 'col_tiki_trunk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider([deckMesh, hutWalls, roofMesh], { name: 'col_treehouse_hut', type: 'box', parentNode: animGroup, layer: 'architecture' });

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