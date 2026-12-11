// Asset: koi_fish_feeding_dock | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Japanese koi pond feeding dock diorama with stone-rimmed pond, timber deck, balustrades, swimming koi, lily pads, optional flared canopy, stone lantern & pellet dispenser.

export const meta = {
    id: 'koi_fish_feeding_dock',
    name: 'Koi Fish Feeding Dock',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['dock', 'koi', 'pond', 'garden', 'feudal_japan', 'feeding_station', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vermilion_cedar', options: ['vermilion_cedar', 'hinoki_moss', 'indigo_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dockWidth: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 3.8, step: 0.3 },
        hasCanopyShelter: { type: 'boolean', group: 'structure', default: true },
        hasLanternAndFeeder: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vermilion Koi Dock',
            values: { colorway: 'vermilion_cedar', accentColor: '', dockWidth: 3.2, hasCanopyShelter: true, hasLanternAndFeeder: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Garden Pier',
            values: { colorway: 'hinoki_moss', accentColor: '', dockWidth: 2.6, hasCanopyShelter: false, hasLanternAndFeeder: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Indigo Pavilion',
            values: { colorway: 'indigo_slate', accentColor: '', dockWidth: 3.8, hasCanopyShelter: true, hasLanternAndFeeder: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Lantern Pier',
            values: { colorway: 'vermilion_cedar', accentColor: '#FF9E2C', dockWidth: 3.5, hasCanopyShelter: false, hasLanternAndFeeder: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Zen Covered Shelter',
            values: { colorway: 'hinoki_moss', accentColor: '#FFB347', dockWidth: 2.9, hasCanopyShelter: true, hasLanternAndFeeder: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['stone_garden_lantern', 'arched_koi_footbridge', 'bamboo_water_fountain', 'japanese_tea_pavilion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vermilion_cedar', 'hinoki_moss', 'indigo_slate'], 'vermilion_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dockWidth = clamp(options.dockWidth, 2.6, 3.8, 3.2);
    const hasCanopyShelter = options.hasCanopyShelter !== undefined ? Boolean(options.hasCanopyShelter) : true;
    const hasLanternAndFeeder = options.hasLanternAndFeeder !== undefined ? Boolean(options.hasLanternAndFeeder) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, dockWidth, hasCanopyShelter, hasLanternAndFeeder, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vermilion_cedar: {
            lacquer: '#C43A31', timber: '#9C6B3F', darkWood: '#5E3B22',
            stone: '#7B838E', roof: '#34404E', water: '#2A7B88', pondBed: '#1B4952',
            foliage: '#4C9A46', lotus: '#F48FB1', glow: '#FF9E2C'
        },
        hinoki_moss: {
            lacquer: '#A96B38', timber: '#B88958', darkWood: '#6B492A',
            stone: '#7A857C', roof: '#3B5648', water: '#2E837E', pondBed: '#1D4D4A',
            foliage: '#56A846', lotus: '#F8BBD0', glow: '#FFB84D'
        },
        indigo_slate: {
            lacquer: '#2F4D75', timber: '#8D6442', darkWood: '#4C3321',
            stone: '#6D7684', roof: '#2B3544', water: '#246D8A', pondBed: '#163E52',
            foliage: '#3D8C52', lotus: '#FF9EB5', glow: '#FFA73B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vermilion_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (dockWidth + 1.50) * S,
        plinthH: 0.24 * S,
        plinthD: 4.50 * S,
        rimH: 0.16 * S,
        rimT: 0.24 * S,
        waterY: 0.30 * S,
        dockW: dockWidth * S,
        dockD: 2.35 * S,
        dockRearZ: -1.86 * S,
        dockFrontZ: 0.49 * S,
        deckY: 0.68 * S,
        deckThick: 0.08 * S,
        railH: 0.86 * S,
        canopyPostH: 2.32 * S,
        canopyD: 1.56 * S,
        canopyCenterZ: -1.16 * S,
        roofW: (dockWidth + 0.72) * S,
        roofD: 2.18 * S,
        pitchH: 0.88 * S,
        roofThick: 0.12 * S,
        roofSag: Math.max(0.08, roleProfile.roofSag || 0.12) * S,
        openBayHalfW: 0.66 * S
    });

    const matStone = makeMat('mat_dock_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matPondBed = makeMat('mat_dock_pond_bed', 'stone_mineral', { color: pal.pondBed, roughness: 0.90, metalness: 0.02 });
    const matTimber = makeMat('mat_dock_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matDarkWood = makeMat('mat_dock_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.03 });
    const matLacquer = makeMat('mat_dock_lacquer', 'primary_surface', { color: pal.lacquer, roughness: 0.44, metalness: 0.05 });
    const matRoof = makeMat('mat_dock_roof', 'primary_surface', { color: pal.roof, roughness: 0.58, metalness: 0.06, microKind: 'roof_tiles' });
    const matBrass = makeMat('mat_dock_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matWater = makeMat('mat_dock_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.76, depthWrite: false, side: THREE.FrontSide, renderOrder: 2
    });
    const matGlass = makeMat('mat_dock_glass', 'glass_clear', {
        color: '#CFEFF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide, renderOrder: 3
    });
    const matFoliage = makeMat('mat_dock_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.82, metalness: 0.02 });
    const matLotus = makeMat('mat_dock_lotus', 'cloth_accent', { color: pal.lotus, roughness: 0.50, metalness: 0.02 });
    const matKoiOrange = makeMat('mat_koi_orange', 'organic_skin', { color: '#F26419', roughness: 0.34, metalness: 0.04 });
    const matKoiWhite = makeMat('mat_koi_white', 'organic_skin', { color: '#FFF6E5', roughness: 0.34, metalness: 0.04 });
    const matKoiGold = makeMat('mat_koi_gold', 'organic_skin', { color: '#F5B82E', roughness: 0.32, metalness: 0.08 });
    const matPellet = makeMat('mat_koi_pellets', 'primary_surface', { color: '#8C5828', roughness: 0.80, metalness: 0.02 });
    const matLanternGlow = makeMat('mat_dock_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vermilion_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dock_lacquer) matByName.mat_dock_lacquer.color.set(p.lacquer);
        if (matByName.mat_dock_timber) matByName.mat_dock_timber.color.set(p.timber);
        if (matByName.mat_dock_dark_wood) matByName.mat_dock_dark_wood.color.set(p.darkWood);
        if (matByName.mat_dock_stone) matByName.mat_dock_stone.color.set(p.stone);
        if (matByName.mat_dock_roof) matByName.mat_dock_roof.color.set(p.roof);
        if (matByName.mat_dock_water) matByName.mat_dock_water.color.set(p.water);
        if (matByName.mat_dock_pond_bed) matByName.mat_dock_pond_bed.color.set(p.pondBed);
        if (matByName.mat_dock_foliage) matByName.mat_dock_foliage.color.set(p.foliage);
        if (matByName.mat_dock_lotus) matByName.mat_dock_lotus.color.set(p.lotus);
        if (matByName.mat_dock_lantern_glow) {
            matByName.mat_dock_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_dock_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_dock_lantern_glow, g, 1.55);
        }
    });

    const pondGroup = makeGroup('pond_basin_group');
    animGroup.add(pondGroup);

    const pondBasin = markNamedPart(makeMesh(
        'pond_stone_basin',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.45),
        matStone
    ));
    pondBasin.position.set(0, L.plinthH * 0.5, 0);
    pondGroup.add(pondBasin);

    const innerW = L.plinthW - L.rimT * 2 + 0.04 * S;
    const innerD = L.plinthD - L.rimT * 2 + 0.04 * S;
    const pondBed = makeMesh(
        'pond_inner_bed',
        makeRoundedBox(innerW, 0.05 * S, innerD, 0.02 * S, 1, 2.5),
        matPondBed
    );
    pondBed.position.set(0, L.plinthH + 0.015 * S, 0);
    pondGroup.add(pondBed);

    const rimTopY = L.plinthH + L.rimH - 0.02 * S;
    const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.02 * S, L.rimH, L.rimT, 0.04 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const rimFB = makeMesh(`pond_rim_${sz > 0 ? 'front' : 'rear'}`, rimFBGeo, matStone);
        rimFB.position.set(0, L.plinthH + L.rimH * 0.5 - 0.02 * S, sz * (L.plinthD * 0.5 - L.rimT * 0.5));
        pondGroup.add(rimFB);
    }
    rimFBGeo.dispose();

    const sideRimLen = L.plinthD - L.rimT * 2 - 0.01 * S;
    const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rimT - 0.014 * S, L.rimH - 0.012 * S, sideRimLen, 0.036 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const rimLR = makeMesh(`pond_rim_${sx > 0 ? 'left' : 'right'}`, rimLRGeo, matStone);
        rimLR.position.set(sx * (L.plinthW * 0.5 - L.rimT * 0.5), L.plinthH + (L.rimH - 0.012 * S) * 0.5 - 0.02 * S, 0);
        pondGroup.add(rimLR);
    }
    rimLRGeo.dispose();

    const waterSurface = markNamedPart(makeMesh(
        'water_surface',
        makeRoundedBox(innerW, 0.04 * S, innerD, 0.012 * S, 1, 2.5),
        matWater,
        false
    ));
    waterSurface.position.set(0, L.waterY, 0);
    pondGroup.add(waterSurface);

    const deckGroup = makeGroup('dock_deck_group');
    animGroup.add(deckGroup);

    const pilingH = L.deckY - L.plinthH + 0.04 * S;
    const rPiling = 0.095 * S;
    const pilingGeo = makeLatheProfile([
        [0, 0], [rPiling * 1.12, 0], [rPiling * 1.06, pilingH * 0.28],
        [rPiling * 0.96, pilingH * 0.85], [rPiling * 0.92, pilingH], [0, pilingH]
    ], 12);
    const pilingXs = [-L.dockW * 0.42, 0, L.dockW * 0.42];
    const pilingZs = [L.dockRearZ + 0.24 * S, L.dockFrontZ - 0.22 * S];
    for (const [xi, px] of pilingXs.entries()) {
        for (const [zi, pz] of pilingZs.entries()) {
            const piling = makeMesh(`dock_piling_${xi}_${zi}`, pilingGeo, matDarkWood);
            piling.position.set(px, L.plinthH - 0.02 * S, pz);
            deckGroup.add(piling);
        }
    }
    pilingGeo.dispose();

    const stringerGeo = makeRoundedBox(0.12 * S, 0.14 * S, L.dockD - 0.08 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const str = makeMesh(`dock_stringer_${sx > 0 ? 'l' : 'r'}`, stringerGeo, matDarkWood);
        str.position.set(sx * (L.dockW * 0.42), L.deckY - L.deckThick * 0.5 - 0.07 * S, (L.dockRearZ + L.dockFrontZ) * 0.5);
        deckGroup.add(str);
    }
    stringerGeo.dispose();

    const bearerGeo = makeRoundedBox(L.dockW - 0.14 * S, 0.11 * S, 0.11 * S, 0.02 * S, 1, 2.5);
    for (const [bi, bz] of [L.dockRearZ + 0.24 * S, L.dockFrontZ - 0.22 * S].entries()) {
        const bearer = makeMesh(`dock_bearer_${bi + 1}`, bearerGeo, matDarkWood);
        bearer.position.set(0, L.deckY - L.deckThick * 0.5 - 0.13 * S, bz);
        deckGroup.add(bearer);
    }
    bearerGeo.dispose();

    const plankCount = 8;
    const plankStep = L.dockD / plankCount;
    const plankDepth = plankStep - 0.028 * S;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dockW, L.deckThick, plankDepth, 0.018 * S, 2, 2.45));
    for (let i = 0; i < plankCount; i++) {
        const pz = L.dockRearZ + (i + 0.5) * plankStep;
        const plank = makeMesh(`dock_plank_${i + 1}`, plankGeo, matTimber);
        plank.position.set(0, L.deckY, pz);
        plank.rotation.set((rand() - 0.5) * 0.018, (rand() - 0.5) * 0.008, (rand() - 0.5) * 0.014);
        deckGroup.add(plank);
    }
    plankGeo.dispose();

    const frontTrim = markNamedPart(makeMesh(
        'dock_front_fascia',
        bakeConvexEdgeHighlight(makeRoundedBox(L.dockW + 0.08 * S, 0.12 * S, 0.09 * S, 0.022 * S, 2, 2.5)),
        matLacquer
    ));
    frontTrim.position.set(0, L.deckY - 0.02 * S, L.dockFrontZ + 0.04 * S);
    deckGroup.add(frontTrim);

    const stepW = Math.min(1.28 * S, L.dockW * 0.56);
    const step1 = makeMesh('dock_rear_step_1', makeRoundedBox(stepW, 0.18 * S, 0.28 * S, 0.03 * S, 2, 2.5), matStone);
    step1.position.set(0, rimTopY + 0.06 * S, L.dockRearZ - 0.18 * S);
    const step2 = makeMesh('dock_rear_step_2', makeRoundedBox(stepW + 0.12 * S, 0.14 * S, 0.26 * S, 0.03 * S, 2, 2.5), matStone);
    step2.position.set(0, L.plinthH + 0.07 * S, L.dockRearZ - 0.26 * S);
    deckGroup.add(step1, step2);

    const rFinial = 0.075 * S;
    const giboshiGeo = makeLatheProfile([
        [0, 0], [rFinial * 0.92, 0], [rFinial * 1.05, 0.04 * S],
        [rFinial * 0.72, 0.07 * S], [rFinial * 1.02, 0.14 * S],
        [rFinial * 0.62, 0.21 * S], [rFinial * 0.16, 0.26 * S], [0, 0.28 * S]
    ], 12);

    const railX = L.dockW * 0.5 - 0.10 * S;
    const postRearZ = L.dockRearZ + 0.16 * S;
    const postFrontZ = L.dockFrontZ - 0.12 * S;
    const newelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.railH, 0.13 * S, 0.026 * S, 2, 2.5));
    const railSideLen = postFrontZ - postRearZ - 0.10 * S;
    const railSideTopGeo = makeRoundedBox(0.095 * S, 0.085 * S, railSideLen, 0.02 * S, 2, 2.5);
    const railSideLowGeo = makeRoundedBox(0.068 * S, 0.065 * S, railSideLen, 0.016 * S, 1, 2.5);
    const balusterGeo = makeRoundedBox(0.055 * S, L.railH - 0.14 * S, 0.055 * S, 0.012 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const px = sx * railX;

        const frontPost = makeMesh(`rail_post_front_${sideTag}`, newelGeo, matLacquer);
        frontPost.position.set(px, L.deckY + L.railH * 0.5 - 0.02 * S, postFrontZ);
        deckGroup.add(frontPost);

        const frontCap = makeMesh(`giboshi_front_${sideTag}`, giboshiGeo, matBrass);
        frontCap.position.set(px, L.deckY + L.railH - 0.03 * S, postFrontZ);
        deckGroup.add(frontCap);

        if (!hasCanopyShelter) {
            const rearPost = makeMesh(`rail_post_rear_${sideTag}`, newelGeo, matLacquer);
            rearPost.position.set(px, L.deckY + L.railH * 0.5 - 0.02 * S, postRearZ);
            deckGroup.add(rearPost);

            const rearCap = makeMesh(`giboshi_rear_${sideTag}`, giboshiGeo, matBrass);
            rearCap.position.set(px, L.deckY + L.railH - 0.03 * S, postRearZ);
            deckGroup.add(rearCap);
        }

        const midZ = (postFrontZ + postRearZ) * 0.5;
        const topRail = makeMesh(`rail_top_${sideTag}`, railSideTopGeo, matLacquer);
        topRail.position.set(px, L.deckY + L.railH - 0.08 * S, midZ);
        const lowRail = makeMesh(`rail_low_${sideTag}`, railSideLowGeo, matDarkWood);
        lowRail.position.set(px, L.deckY + 0.24 * S, midZ);
        deckGroup.add(topRail, lowRail);

        for (let bi = 0; bi < 3; bi++) {
            const bz = postRearZ + ((bi + 1) / 4) * (postFrontZ - postRearZ);
            const bal = makeMesh(`baluster_${sideTag}_${bi + 1}`, balusterGeo, matTimber);
            bal.position.set(px, L.deckY + (L.railH - 0.14 * S) * 0.5, bz);
            deckGroup.add(bal);
        }

        const innerPostX = sx * Math.max(L.openBayHalfW, railX - 0.72 * S);
        const retSpan = Math.abs(px - innerPostX);
        if (retSpan > 0.26 * S) {
            const innerPost = makeMesh(`rail_post_bay_${sideTag}`, newelGeo, matLacquer);
            innerPost.position.set(innerPostX, L.deckY + L.railH * 0.5 - 0.02 * S, postFrontZ);
            const innerCap = makeMesh(`giboshi_bay_${sideTag}`, giboshiGeo, matBrass);
            innerCap.position.set(innerPostX, L.deckY + L.railH - 0.03 * S, postFrontZ);
            const retMidX = (px + innerPostX) * 0.5;
            const retTop = makeMesh(`rail_front_top_${sideTag}`, makeRoundedBox(retSpan - 0.06 * S, 0.082 * S, 0.092 * S, 0.02 * S, 2, 2.5), matLacquer);
            retTop.position.set(retMidX, L.deckY + L.railH - 0.08 * S, postFrontZ);
            const retLow = makeMesh(`rail_front_low_${sideTag}`, makeRoundedBox(retSpan - 0.06 * S, 0.062 * S, 0.064 * S, 0.015 * S, 1, 2.5), matDarkWood);
            retLow.position.set(retMidX, L.deckY + 0.24 * S, postFrontZ);
            const retBal = makeMesh(`baluster_front_${sideTag}`, balusterGeo, matTimber);
            retBal.position.set(retMidX, L.deckY + (L.railH - 0.14 * S) * 0.5, postFrontZ);
            deckGroup.add(innerPost, innerCap, retTop, retLow, retBal);
        }
    }
    newelGeo.dispose();
    railSideTopGeo.dispose();
    railSideLowGeo.dispose();
    balusterGeo.dispose();
    giboshiGeo.dispose();

    let canopyTopY = L.deckY + L.railH + 0.26 * S;
    if (hasCanopyShelter) {
        const canopyGroup = makeGroup('dock_canopy_group');
        animGroup.add(canopyGroup);

        const colFrontZ = L.canopyCenterZ + L.canopyD * 0.44;
        const colRearZ = postRearZ;
        const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.canopyPostH, 0.16 * S, 0.032 * S, 2, 2.5));
        const baseCollarGeo = makeRoundedBox(0.21 * S, 0.14 * S, 0.21 * S, 0.03 * S, 2, 2.5);
        const colBaseY = L.deckY - 0.02 * S;
        const headerY = colBaseY + L.canopyPostH - 0.08 * S;

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            for (const [zi, cz] of [[0, colRearZ], [1, colFrontZ]]) {
                const col = makeMesh(`canopy_col_${sideTag}_${zi}`, colGeo, matLacquer);
                col.position.set(sx * railX, colBaseY + L.canopyPostH * 0.5, cz);
                const collar = makeMesh(`canopy_collar_${sideTag}_${zi}`, baseCollarGeo, matBrass);
                collar.position.set(sx * railX, L.deckY + 0.07 * S, cz);
                canopyGroup.add(col, collar);
            }
            const sideBeam = makeMesh(
                `canopy_side_beam_${sideTag}`,
                makeRoundedBox(0.13 * S, 0.16 * S, colFrontZ - colRearZ + 0.28 * S, 0.025 * S, 2, 2.5),
                matDarkWood
            );
            sideBeam.position.set(sx * railX, headerY, (colRearZ + colFrontZ) * 0.5);
            canopyGroup.add(sideBeam);

            makeStrutBetween(
                `canopy_brace_${sideTag}`,
                [sx * railX, headerY - 0.42 * S, colFrontZ],
                [sx * (railX - 0.42 * S), headerY, colFrontZ],
                0.042 * S,
                matDarkWood,
                { parent: canopyGroup, embed: 0.03 * S }
            );
        }
        colGeo.dispose();
        baseCollarGeo.dispose();

        const frontHeader = markNamedPart(makeMesh(
            'canopy_front_header',
            bakeConvexEdgeHighlight(makeRoundedBox(L.dockW + 0.14 * S, 0.18 * S, 0.15 * S, 0.026 * S, 2, 2.5)),
            matDarkWood
        ));
        frontHeader.position.set(0, headerY + 0.02 * S, colFrontZ);
        canopyGroup.add(frontHeader);

        const rearHeader = makeMesh(
            'canopy_rear_header',
            makeRoundedBox(L.dockW + 0.10 * S, 0.16 * S, 0.14 * S, 0.024 * S, 2, 2.5),
            matDarkWood
        );
        rearHeader.position.set(0, headerY + 0.02 * S, colRearZ);
        canopyGroup.add(rearHeader);

        const roofBaseY = headerY + 0.08 * S;
        const roofCenterZ = (colRearZ + colFrontZ) * 0.5;
        const roofMesh = markNamedPart(makeMesh(
            'canopy_flared_roof',
            makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
            matRoof
        ));
        roofMesh.position.set(0, roofBaseY, roofCenterZ);
        canopyGroup.add(roofMesh);

        const ridgeBeam = makeMesh(
            'canopy_ridge_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.14 * S, 0.18 * S, 0.20 * S, 0.04 * S, 2, 2.5)),
            matDarkWood
        );
        ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.04 * S, roofCenterZ);
        canopyGroup.add(ridgeBeam);

        const capGeo = makeRoundedBox(0.14 * S, 0.26 * S, 0.24 * S, 0.03 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            const cap = makeMesh(`canopy_ridge_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
            cap.position.set(sx * (L.roofW * 0.5 + 0.06 * S), roofBaseY + L.pitchH + 0.08 * S, roofCenterZ);
            canopyGroup.add(cap);
        }
        capGeo.dispose();

        const gHalfD = (colFrontZ - colRearZ) * 0.5;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(railX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.018 * S });
        for (const sx of [-1, 1]) {
            const gable = makeMesh(`canopy_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
            gable.position.set(sx * (railX - 0.01 * S), roofBaseY, roofCenterZ);
            canopyGroup.add(gable);
        }
        gableGeo.dispose();

        const wadangMat = makeCanvasDecal('mat_dock_wadang_crest', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
                bgColor: pal.darkWood, primaryColor: '#E6B84C', accentColor: pal.lacquer
            });
        }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16, clipCircle: true });
        const crestPlaque = makeMesh('canopy_crest_plaque', makeRoundedBox(0.38 * S, 0.38 * S, 0.06 * S, 0.02 * S, 2, 2.5), matLacquer);
        crestPlaque.position.set(0, headerY + 0.06 * S, colFrontZ + 0.09 * S);
        canopyGroup.add(crestPlaque);
        mountSurfaceDecal('canopy_wadang_decal', crestPlaque, wadangMat, [0.30 * S, 0.30 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: canopyGroup
        });

        canopyTopY = roofBaseY + L.pitchH + 0.16 * S;
        addAutoCollider(canopyGroup, { name: 'col_dock_canopy', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    if (hasLanternAndFeeder) {
        const propsGroup = makeGroup('dock_hero_props_group');
        animGroup.add(propsGroup);

        const lanX = -(L.plinthW * 0.5 - L.rimT - 0.42 * S);
        const lanZ = L.plinthD * 0.5 - L.rimT - 0.46 * S;
        const stoneBaseY = L.plinthH;
        const rLanBase = 0.24 * S;
        const toroBase = markNamedPart(makeMesh(
            'stone_lantern_pedestal',
            makeLatheProfile([
                [0, 0], [rLanBase, 0], [rLanBase * 0.92, 0.14 * S],
                [rLanBase * 0.48, 0.24 * S], [rLanBase * 0.42, 0.62 * S],
                [rLanBase * 0.88, 0.72 * S], [rLanBase * 0.84, 0.82 * S], [0, 0.82 * S]
            ], 8),
            matStone
        ));
        toroBase.position.set(lanX, stoneBaseY, lanZ);
        propsGroup.add(toroBase);

        const fireboxY = stoneBaseY + 0.82 * S;
        const fireboxCore = makeMesh('stone_lantern_glow', makeRoundedBox(0.22 * S, 0.26 * S, 0.22 * S, 0.03 * S, 2, 2.5), matLanternGlow, false);
        fireboxCore.position.set(lanX, fireboxY + 0.13 * S, lanZ);
        propsGroup.add(fireboxCore);

        const mullionGeo = makeRoundedBox(0.055 * S, 0.28 * S, 0.055 * S, 0.012 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const mul = makeMesh(`stone_lantern_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, mullionGeo, matStone);
                mul.position.set(lanX + sx * 0.12 * S, fireboxY + 0.13 * S, lanZ + sz * 0.12 * S);
                propsGroup.add(mul);
            }
        }
        mullionGeo.dispose();

        const rRoof = 0.34 * S;
        const toroCap = makeMesh(
            'stone_lantern_cap',
            makeLatheProfile([
                [0, 0], [rRoof, 0], [rRoof * 0.95, 0.05 * S],
                [rRoof * 0.56, 0.16 * S], [rRoof * 0.22, 0.26 * S],
                [rRoof * 0.26, 0.31 * S], [rRoof * 0.10, 0.39 * S], [0, 0.42 * S]
            ], 8),
            matStone
        );
        toroCap.position.set(lanX, fireboxY + 0.26 * S, lanZ);
        propsGroup.add(toroCap);

        const feedX = railX - 0.38 * S;
        const feedZ = postFrontZ - 0.42 * S;
        const standH = 0.72 * S;
        const feedStand = markNamedPart(makeMesh(
            'koi_feeder_stand',
            makeRoundedBox(0.42 * S, standH, 0.38 * S, 0.035 * S, 2, 2.45, 0.90),
            matTimber
        ));
        feedStand.position.set(feedX, L.deckY + standH * 0.5 - 0.01 * S, feedZ);
        propsGroup.add(feedStand);

        const feedTop = makeMesh('koi_feeder_collar', makeRoundedBox(0.46 * S, 0.08 * S, 0.42 * S, 0.02 * S, 2, 2.5), matLacquer);
        feedTop.position.set(feedX, L.deckY + standH + 0.01 * S, feedZ);
        propsGroup.add(feedTop);

        const rGlobe = 0.16 * S;
        const pelletFill = makeMesh(
            'koi_feeder_pellets',
            makeLatheProfile([
                [0, 0], [rGlobe * 0.76, 0.02 * S], [rGlobe * 0.88, 0.10 * S],
                [rGlobe * 0.80, 0.19 * S], [rGlobe * 0.55, 0.23 * S], [0, 0.24 * S]
            ], 12),
            matPellet
        );
        pelletFill.position.set(feedX, L.deckY + standH + 0.04 * S, feedZ);
        propsGroup.add(pelletFill);

        const feedGlobe = makeMesh(
            'koi_feeder_globe',
            makeLatheProfile([
                [0, 0], [rGlobe * 0.82, 0.01 * S], [rGlobe, 0.12 * S],
                [rGlobe * 0.98, 0.22 * S], [rGlobe * 0.78, 0.30 * S], [0, 0.32 * S]
            ], 14),
            matGlass,
            false
        );
        feedGlobe.position.set(feedX, L.deckY + standH + 0.03 * S, feedZ);
        propsGroup.add(feedGlobe);

        const globeLid = makeMesh(
            'koi_feeder_lid',
            makeLatheProfile([
                [0, 0], [rGlobe * 0.86, 0], [rGlobe * 0.82, 0.04 * S],
                [rGlobe * 0.25, 0.09 * S], [0, 0.12 * S]
            ], 12),
            matBrass
        );
        globeLid.position.set(feedX, L.deckY + standH + 0.33 * S, feedZ);
        propsGroup.add(globeLid);

        const chute = makeMesh('koi_feeder_chute', makeRoundedBox(0.14 * S, 0.10 * S, 0.12 * S, 0.02 * S, 1, 2.5), matBrass);
        chute.position.set(feedX, L.deckY + standH * 0.58, feedZ + 0.19 * S);
        propsGroup.add(chute);

        const signMat = makeCanvasDecal('mat_koi_feeder_sign', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.lacquer;
            ctx2d.lineWidth = 18;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#F26419';
            ctx2d.beginPath();
            ctx2d.ellipse(w * 0.5, h * 0.38, w * 0.24, h * 0.12, -0.15, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.70, h * 0.35);
            ctx2d.lineTo(w * 0.84, h * 0.24);
            ctx2d.lineTo(w * 0.82, h * 0.48);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = '#3B2618';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('KOI FEED', w * 0.5, h * 0.78, w - 80);
        }, { width: 256, height: 256, roughness: 0.42, metalness: 0.05 });
        mountSurfaceDecal('koi_feeder_plaque', feedStand, signMat, [0.28 * S, 0.28 * S], {
            face: '+z', offsetUV: [0, -0.06 * S], surfaceOffset: 0.008 * S, parent: propsGroup
        });

        const rBucket = 0.13 * S;
        const bucket = markNamedPart(makeMesh(
            'koi_food_bucket',
            makeLatheProfile([
                [0, 0], [rBucket * 0.82, 0], [rBucket, 0.24 * S],
                [rBucket * 0.90, 0.24 * S], [rBucket * 0.78, 0.04 * S], [0, 0.04 * S]
            ], 12),
            matTimber
        ));
        bucket.position.set(feedX - 0.36 * S, L.deckY + 0.02 * S, feedZ + 0.14 * S);
        const bucketHoop = makeMesh(
            'koi_bucket_hoop',
            makeLatheProfile([[rBucket * 0.88, 0.06 * S], [rBucket * 0.96, 0.06 * S], [rBucket * 0.98, 0.11 * S], [rBucket * 0.90, 0.11 * S]], 12),
            matBrass
        );
        bucketHoop.position.copy(bucket.position);
        const bucketFill = makeMesh(
            'koi_bucket_pellets',
            makeLatheProfile([[0, 0], [rBucket * 0.84, 0], [rBucket * 0.82, 0.05 * S], [0, 0.06 * S]], 10),
            matPellet
        );
        bucketFill.position.set(bucket.position.x, L.deckY + 0.18 * S, bucket.position.z);
        propsGroup.add(bucket, bucketHoop, bucketFill);

        const hangX = -railX + 0.24 * S;
        const hangZ = hasCanopyShelter ? (L.canopyCenterZ + L.canopyD * 0.44 + 0.18 * S) : (postFrontZ + 0.16 * S);
        const hangTopY = hasCanopyShelter ? (L.deckY + L.canopyPostH - 0.12 * S) : (L.deckY + L.railH + 0.86 * S);

        if (!hasCanopyShelter) {
            const lanPole = makeMesh('lantern_timber_pole', makeRoundedBox(0.11 * S, 1.02 * S, 0.11 * S, 0.02 * S, 2, 2.5), matDarkWood);
            lanPole.position.set(-railX, L.deckY + L.railH + 0.42 * S, postFrontZ);
            propsGroup.add(lanPole);
            makeStrutBetween(
                'lantern_cross_arm',
                [-railX, hangTopY, postFrontZ],
                [hangX, hangTopY, hangZ + 0.06 * S],
                0.032 * S,
                matDarkWood,
                { parent: propsGroup, embed: 0.025 * S }
            );
        } else {
            makeStrutBetween(
                'lantern_eaves_arm',
                [-railX, hangTopY, L.canopyCenterZ + L.canopyD * 0.44],
                [hangX, hangTopY, hangZ],
                0.028 * S,
                matBrass,
                { parent: propsGroup, embed: 0.025 * S }
            );
        }

        const rChochin = 0.13 * S;
        const chochinY = hangTopY - 0.44 * S;
        makeStrutBetween('chochin_cord', [hangX, hangTopY, hangZ], [hangX, chochinY + 0.28 * S, hangZ], 0.012 * S, matBrass, { parent: propsGroup, embed: 0.02 * S });
        const chochinBody = markNamedPart(makeMesh(
            'hanging_paper_lantern',
            makeLatheProfile([
                [0, 0], [rChochin * 0.56, 0], [rChochin * 0.95, 0.06 * S],
                [rChochin, 0.15 * S], [rChochin * 0.94, 0.24 * S],
                [rChochin * 0.56, 0.29 * S], [0, 0.29 * S]
            ], 12),
            matLanternGlow,
            false
        ));
        chochinBody.position.set(hangX, chochinY, hangZ);
        const capBot = makeMesh('chochin_cap_bot', makeRoundedBox(0.14 * S, 0.04 * S, 0.14 * S, 0.012 * S, 1, 2.5), matDarkWood);
        capBot.position.set(hangX, chochinY - 0.01 * S, hangZ);
        const capTop = makeMesh('chochin_cap_top', makeRoundedBox(0.14 * S, 0.04 * S, 0.14 * S, 0.012 * S, 1, 2.5), matDarkWood);
        capTop.position.set(hangX, chochinY + 0.29 * S, hangZ);
        propsGroup.add(chochinBody, capBot, capTop);
    }

    const pondLifeGroup = makeGroup('pond_life_group');
    animGroup.add(pondLifeGroup);

    const koiConfigs = [
        { name: 'koi_kohaku', x: -0.22 * S, z: L.dockFrontZ + 0.68 * S, ry: 2.55, len: 0.46 * S, mat: matKoiOrange, finMat: matKoiWhite },
        { name: 'koi_sanke', x: 0.36 * S, z: L.dockFrontZ + 0.88 * S, ry: -2.42, len: 0.42 * S, mat: matKoiWhite, finMat: matKoiOrange },
        { name: 'koi_ogon', x: 0.04 * S, z: L.dockFrontZ + 1.18 * S, ry: 3.05, len: 0.38 * S, mat: matKoiGold, finMat: matKoiGold }
    ];
    for (const kc of koiConfigs) {
        const koiGrp = makeGroup(kc.name);
        koiGrp.position.set(kc.x, L.waterY - 0.006 * S, kc.z);
        koiGrp.rotation.y = kc.ry;
        pondLifeGroup.add(koiGrp);

        const hl = kc.len * 0.5;
        const koiBody = markNamedPart(makeMesh(
            `${kc.name}_body`,
            makeTaperedTube(
                [[0, 0, -hl], [0.025 * S, 0.008 * S, -hl * 0.35], [-0.018 * S, 0.014 * S, hl * 0.25], [0, 0.006 * S, hl]],
                [0.018 * S, 0.056 * S, 0.068 * S, 0.028 * S],
                12,
                10,
                { aspect: 1.18, normalHint: [0, 1, 0] }
            ),
            kc.mat
        ));
        const tailPts = [[0, 0], [-0.085 * S, 0.075 * S], [-0.05 * S, 0], [-0.085 * S, -0.075 * S]];
        const koiTail = makeMesh(`${kc.name}_tail`, makeBeveledExtrude(tailPts, 0.018 * S, 0.005 * S, { axis: 'y' }), kc.finMat);
        koiTail.position.set(0, 0.005 * S, -hl - 0.01 * S);
        koiTail.rotation.y = -Math.PI * 0.5;
        const dorsalPts = [[-0.08 * S, 0], [0.06 * S, 0], [0.02 * S, 0.055 * S], [-0.06 * S, 0.04 * S]];
        const koiDorsal = makeMesh(`${kc.name}_dorsal`, makeBeveledExtrude(dorsalPts, 0.016 * S, 0.004 * S, { axis: 'x' }), kc.finMat);
        koiDorsal.position.set(0, 0.045 * S, 0);
        koiGrp.add(koiBody, koiTail, koiDorsal);
    }

    const lilyDefs = [
        { x: -0.92 * S, z: L.dockFrontZ + 0.54 * S, r: 0.24 * S, rot: 0.6, lotus: true },
        { x: -0.62 * S, z: L.dockFrontZ + 1.12 * S, r: 0.19 * S, rot: 2.1, lotus: false },
        { x: 0.88 * S, z: L.dockFrontZ + 0.64 * S, r: 0.26 * S, rot: -1.1, lotus: true },
        { x: 1.14 * S, z: L.dockFrontZ + 1.08 * S, r: 0.20 * S, rot: 1.4, lotus: false },
        { x: 0.62 * S, z: L.dockFrontZ + 1.32 * S, r: 0.16 * S, rot: -2.4, lotus: false }
    ];
    for (const [li, ld] of lilyDefs.entries()) {
        const clampedX = clamp(ld.x, -(L.plinthW * 0.5 - L.rimT - ld.r - 0.06 * S), L.plinthW * 0.5 - L.rimT - ld.r - 0.06 * S, ld.x);
        const clampedZ = clamp(ld.z, L.dockFrontZ + ld.r + 0.06 * S, L.plinthD * 0.5 - L.rimT - ld.r - 0.06 * S, ld.z);
        const padPts = [[0, 0]];
        for (let k = 0; k <= 12; k++) {
            const ang = 0.22 + (k / 12) * (Math.PI * 2 - 0.44);
            padPts.push([Math.cos(ang) * ld.r, Math.sin(ang) * ld.r]);
        }
        const pad = makeMesh(`lily_pad_${li + 1}`, makeBeveledExtrude(padPts, 0.022 * S, 0.006 * S, { axis: 'y' }), matFoliage);
        pad.position.set(clampedX, L.waterY + 0.014 * S, clampedZ);
        pad.rotation.y = ld.rot;
        pondLifeGroup.add(pad);

        if (ld.lotus) {
            const rLotus = 0.095 * S;
            const flower = makeMesh(
                `lotus_blossom_${li + 1}`,
                makeLatheProfile([
                    [0, 0], [rLotus * 0.72, 0.01 * S], [rLotus, 0.06 * S],
                    [rLotus * 0.65, 0.11 * S], [rLotus * 0.30, 0.13 * S], [0, 0.09 * S]
                ], 8),
                matLotus
            );
            flower.position.set(clampedX, L.waterY + 0.024 * S, clampedZ);
            pondLifeGroup.add(flower);
        }
    }

    const rockConfigs = [
        { x: L.plinthW * 0.5 - L.rimT - 0.28 * S, z: L.plinthD * 0.5 - L.rimT - 0.28 * S, r: 0.24 * S, sy: 0.68 },
        { x: L.plinthW * 0.5 - L.rimT - 0.44 * S, z: -L.plinthD * 0.5 + L.rimT + 0.34 * S, r: 0.28 * S, sy: 0.78 },
        { x: -(L.plinthW * 0.5 - L.rimT - 0.36 * S), z: -L.plinthD * 0.5 + L.rimT + 0.38 * S, r: 0.26 * S, sy: 0.72 }
    ];
    for (const [ri, rc] of rockConfigs.entries()) {
        const rock = makeMesh(`pond_boulder_${ri + 1}`, makeSmoothBlob(rc.r, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.2, scaleY: rc.sy, scaleZ: 1.05, seed: 41 + ri * 17 }), matStone);
        rock.position.set(rc.x, L.plinthH + rc.r * rc.sy * 0.55, rc.z);
        pondLifeGroup.add(rock);
    }

    const bushDefs = [
        { x: -(L.plinthW * 0.5 - L.rimT - 0.38 * S), z: -L.plinthD * 0.5 + L.rimT + 0.42 * S, r: 0.34 * S, y: rimTopY + 0.16 * S },
        { x: -(L.plinthW * 0.5 - L.rimT - 0.28 * S), z: -L.plinthD * 0.5 + L.rimT + 0.86 * S, r: 0.26 * S, y: rimTopY + 0.12 * S },
        { x: L.plinthW * 0.5 - L.rimT - 0.34 * S, z: -L.plinthD * 0.5 + L.rimT + 0.46 * S, r: 0.30 * S, y: rimTopY + 0.15 * S }
    ];
    for (const [bi, bd] of bushDefs.entries()) {
        const bush = makeMesh(`garden_shrub_${bi + 1}`, makeSmoothBlob(bd.r, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.82, scaleZ: 1.12, seed: 83 + bi * 13 }), matFoliage);
        bush.position.set(bd.x, bd.y, bd.z);
        pondLifeGroup.add(bush);
    }

    addSocket('front_entry', animGroup, [0, L.deckY + L.deckThick * 0.5, L.dockFrontZ - 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, canopyTopY, hasCanopyShelter ? L.canopyCenterZ : 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('feeding_spot', animGroup, [0, L.waterY + 0.04 * S, L.dockFrontZ + 0.78 * S], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });

    addAutoCollider(pondGroup, { name: 'col_pond_basin', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(deckGroup, { name: 'col_dock_platform', type: 'box', parentNode: animGroup, layer: 'architecture' });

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