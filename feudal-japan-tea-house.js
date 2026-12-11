// Asset: feudal_japan_tea_house | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Edo chashitsu tea house with flared irimoya eaves, recessed shoji, noren curtain, engawa veranda & asymmetric stone lantern/bonsai garden.

export const meta = {
    id: 'feudal_japan_tea_house',
    name: 'Japanese Tea House',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'tea_house', 'chashitsu', 'feudal_japan', 'japanese', 'east_asian', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'kyoto_cedar', options: ['kyoto_cedar', 'vermilion_shrine', 'matcha_garden'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.4, step: 0.35 },
        roofStyle: { type: 'select', group: 'structure', default: 'irimoya_tiered', options: ['irimoya_tiered', 'single_eave'] },
        hasGardenLanternAndBonsai: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Kyoto Cedar Tea House', values: { colorway: 'kyoto_cedar', accentColor: '', footprintWidth: 4.6, roofStyle: 'irimoya_tiered', hasGardenLanternAndBonsai: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Matcha Hut', values: { colorway: 'matcha_garden', accentColor: '', footprintWidth: 4.0, roofStyle: 'single_eave', hasGardenLanternAndBonsai: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Vermilion Pavilion', values: { colorway: 'vermilion_shrine', accentColor: '', footprintWidth: 5.4, roofStyle: 'irimoya_tiered', hasGardenLanternAndBonsai: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Chashitsu', values: { colorway: 'kyoto_cedar', accentColor: '#FF9E2C', footprintWidth: 4.6, roofStyle: 'single_eave', hasGardenLanternAndBonsai: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Bare Pavilion', values: { colorway: 'vermilion_shrine', accentColor: '#FFB84D', footprintWidth: 5.05, roofStyle: 'irimoya_tiered', hasGardenLanternAndBonsai: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['feudal_japan_torii_gate', 'feudal_japan_stone_lantern', 'feudal_japan_tea_set', 'feudal_japan_koi_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['kyoto_cedar', 'vermilion_shrine', 'matcha_garden'], 'kyoto_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.4, 4.6);
    const roofStyle = pick(options.roofStyle, ['irimoya_tiered', 'single_eave'], 'irimoya_tiered');
    const hasGardenLanternAndBonsai = options.hasGardenLanternAndBonsai !== undefined ? Boolean(options.hasGardenLanternAndBonsai) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasGardenLanternAndBonsai, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        kyoto_cedar: {
            plaster: '#F3EAD8', timber: '#5C3A21', cedar: '#8D5B34', stone: '#767E87',
            moss: '#559648', roof: '#3B4654', noren: '#2D4B73', foliage: '#C9423E',
            brass: '#D4A24C', glow: '#FF9E2C'
        },
        vermilion_shrine: {
            plaster: '#F6EFE2', timber: '#A8322D', cedar: '#6B3E24', stone: '#7C818A',
            moss: '#4F8F46', roof: '#2E3A46', noren: '#B8333A', foliage: '#E37B8F',
            brass: '#E0B252', glow: '#FFB84D'
        },
        matcha_garden: {
            plaster: '#EDE8D6', timber: '#4D3624', cedar: '#7F5936', stone: '#6E7773',
            moss: '#4A8C43', roof: '#345045', noren: '#3B6E52', foliage: '#3B8A4E',
            brass: '#CCA04E', glow: '#FFAC38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.kyoto_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        isTiered: roofStyle === 'irimoya_tiered',
        hasGarden: hasGardenLanternAndBonsai,
        plinthW: (footprintWidth + 1.95) * S,
        plinthH: 0.24 * S,
        plinthD: 5.65 * S,
        fndW: (footprintWidth + 0.34) * S,
        fndH: 0.26 * S,
        fndD: 3.64 * S,
        deckY: 0.48 * S,
        wallW: footprintWidth * S,
        wallH: 2.38 * S,
        wallD: 3.30 * S,
        wallTaper: roleProfile.wallTaper || 0.94,
        roofW: (footprintWidth + 1.40) * S,
        roofD: 4.72 * S,
        pitchH: 1.46 * S,
        roofThick: 0.15 * S,
        roofSag: 0.15 * S,
        upperW: footprintWidth * 0.62 * S,
        upperH: 0.78 * S,
        upperD: 1.92 * S,
        upperRoofW: (footprintWidth * 0.68 + 0.95) * S,
        upperRoofD: 3.04 * S,
        upperPitchH: 1.04 * S
    });

    const matPlaster = makeMat('mat_tea_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02, weathering: 'subtle' });
    const matTimber = makeMat('mat_tea_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03, weathering: 'subtle' });
    const matCedar = makeMat('mat_tea_cedar', 'wood_natural', { color: pal.cedar, roughness: 0.76, metalness: 0.02 });
    const matStone = makeMat('mat_tea_stone', 'stone_mineral', { color: pal.stone, roughness: 0.89, metalness: 0.02, weathering: 'subtle' });
    const matMoss = makeMat('mat_tea_moss', 'primary_surface', { color: pal.moss, roughness: 0.88, metalness: 0.01 });
    const matRoof = makeMat('mat_tea_roof', 'primary_surface', { color: pal.roof, roughness: 0.54, metalness: 0.08, microKind: 'roof_tiles' });
    const matNoren = makeMat('mat_tea_noren', 'cloth_accent', { color: pal.noren, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matFoliage = makeMat('mat_tea_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.78, metalness: 0.02 });
    const matBrass = makeMat('mat_tea_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_tea_iron', 'metal_hardware', { color: '#343A42', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matWater = makeMat('mat_tea_water', 'glass_clear', { color: '#6EC8D9', roughness: 0.10, metalness: 0.14 });
    const matGlow = makeMat('mat_tea_shoji_glow', 'emissive_core', {
        color: '#FFF4DC', roughness: 0.22, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.38 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.38, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.kyoto_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tea_plaster) matByName.mat_tea_plaster.color.set(p.plaster);
        if (matByName.mat_tea_timber) matByName.mat_tea_timber.color.set(p.timber);
        if (matByName.mat_tea_cedar) matByName.mat_tea_cedar.color.set(p.cedar);
        if (matByName.mat_tea_stone) matByName.mat_tea_stone.color.set(p.stone);
        if (matByName.mat_tea_moss) matByName.mat_tea_moss.color.set(p.moss);
        if (matByName.mat_tea_roof) matByName.mat_tea_roof.color.set(p.roof);
        if (matByName.mat_tea_noren) matByName.mat_tea_noren.color.set(p.noren);
        if (matByName.mat_tea_foliage) matByName.mat_tea_foliage.color.set(p.foliage);
        if (matByName.mat_tea_brass) matByName.mat_tea_brass.color.set(p.brass);
        if (matByName.mat_tea_shoji_glow) {
            setDayEmissive(matByName.mat_tea_shoji_glow, g, 0.24);
            setNightEmissive(matByName.mat_tea_shoji_glow, g, 1.38);
        }
    });

    // ---- 1. Miniature Diorama Plinth, Stone Foundation & Engawa Veranda ----
    const plinthStone = markNamedPart(makeMesh('tea_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinthStone.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthStone);

    const mossTop = makeMesh('tea_plinth_moss_turf', makeRoundedBox(L.plinthW - 0.16 * S, 0.06 * S, L.plinthD - 0.16 * S, 0.03 * S, 2, 2.45), matMoss);
    mossTop.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(mossTop);

    const stoneFnd = markNamedPart(makeMesh('tea_stone_foundation', makeRoundedBox(L.fndW, L.fndH, L.fndD, 0.05 * S, 2, 2.5, 0.96), matStone));
    stoneFnd.position.set(0, L.plinthH + L.fndH * 0.5 - 0.01 * S, 0);
    animGroup.add(stoneFnd);

    const deckFrontW = L.wallW + 0.80 * S;
    const deckFrontD = 0.86 * S;
    const deckFrontX = 0.24 * S;
    const deckFrontZ = L.wallD * 0.5 + 0.34 * S;
    const engawaFront = markNamedPart(makeMesh('tea_engawa_front', bakeConvexEdgeHighlight(makeRoundedBox(deckFrontW, 0.10 * S, deckFrontD, 0.025 * S, 2, 2.45)), matCedar));
    engawaFront.position.set(deckFrontX, L.deckY + 0.03 * S, deckFrontZ);
    animGroup.add(engawaFront);

    const deckLeftD = L.wallD - 0.18 * S;
    const engawaLeft = makeMesh('tea_engawa_left', bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.10 * S, deckLeftD, 0.025 * S, 2, 2.45)), matCedar);
    engawaLeft.position.set(L.wallW * 0.5 + 0.30 * S, L.deckY + 0.03 * S, -0.09 * S);
    animGroup.add(engawaLeft);

    const pierGeo = makeRoundedBox(0.18 * S, 0.28 * S, 0.18 * S, 0.03 * S, 1, 2.5);
    for (const [pi, px, pz] of [
        [1, -L.wallW * 0.5 + 0.08 * S, deckFrontZ + 0.28 * S],
        [2, 0.24 * S, deckFrontZ + 0.28 * S],
        [3, L.wallW * 0.5 + 0.48 * S, deckFrontZ + 0.28 * S],
        [4, L.wallW * 0.5 + 0.48 * S, -L.wallD * 0.35]
    ]) {
        const pier = makeMesh(`tea_veranda_pier_${pi}`, pierGeo, matStone);
        pier.position.set(px, L.plinthH + 0.12 * S, pz);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const stepX = -0.32 * S;
    const stepTop = makeMesh('tea_entry_step_top', makeRoundedBox(1.24 * S, 0.12 * S, 0.34 * S, 0.025 * S, 2, 2.45), matCedar);
    stepTop.position.set(stepX, L.plinthH + 0.17 * S, deckFrontZ + 0.54 * S);
    const stepBot = makeMesh('tea_entry_step_bot', makeRoundedBox(1.38 * S, 0.11 * S, 0.34 * S, 0.03 * S, 2, 2.45), matStone);
    stepBot.position.set(stepX, L.plinthH + 0.065 * S, deckFrontZ + 0.84 * S);
    animGroup.add(stepTop, stepBot);

    const railY = L.deckY + 0.46 * S;
    const railLowY = L.deckY + 0.24 * S;
    const frontRailStart = 0.48 * S;
    const frontRailEnd = L.wallW * 0.5 + 0.54 * S;
    const frontRailLen = frontRailEnd - frontRailStart;
    const frontRailZ = deckFrontZ + 0.34 * S;

    const railFrontTop = makeMesh('tea_rail_front_top', makeRoundedBox(frontRailLen, 0.07 * S, 0.08 * S, 0.02 * S, 1, 2.5), matTimber);
    railFrontTop.position.set((frontRailStart + frontRailEnd) * 0.5, railY, frontRailZ);
    const railFrontLow = makeMesh('tea_rail_front_low', makeRoundedBox(frontRailLen - 0.06 * S, 0.055 * S, 0.06 * S, 0.015 * S, 1, 2.5), matTimber);
    railFrontLow.position.set((frontRailStart + frontRailEnd) * 0.5, railLowY, frontRailZ);
    animGroup.add(railFrontTop, railFrontLow);

    const balusterGeo = makeRoundedBox(0.065 * S, 0.42 * S, 0.065 * S, 0.015 * S, 1, 2.5);
    const frontPostCount = 4;
    for (let i = 0; i < frontPostCount; i++) {
        const bx = frontRailStart + (i / (frontPostCount - 1)) * frontRailLen;
        const post = makeMesh(`tea_baluster_f_${i + 1}`, balusterGeo, matTimber);
        post.position.set(bx, L.deckY + 0.26 * S, frontRailZ);
        animGroup.add(post);
    }

    const sideRailX = L.wallW * 0.5 + 0.54 * S;
    const sideRailStart = -L.wallD * 0.46;
    const sideRailEnd = frontRailZ - 0.06 * S;
    const sideRailLen = sideRailEnd - sideRailStart;
    const railSideTop = makeMesh('tea_rail_side_top', makeRoundedBox(0.08 * S, 0.07 * S, sideRailLen, 0.02 * S, 1, 2.5), matTimber);
    railSideTop.position.set(sideRailX, railY, (sideRailStart + sideRailEnd) * 0.5);
    const railSideLow = makeMesh('tea_rail_side_low', makeRoundedBox(0.06 * S, 0.055 * S, sideRailLen - 0.06 * S, 0.015 * S, 1, 2.5), matTimber);
    railSideLow.position.set(sideRailX, railLowY, (sideRailStart + sideRailEnd) * 0.5);
    animGroup.add(railSideTop, railSideLow);

    for (let i = 0; i < 4; i++) {
        const bz = sideRailStart + (i / 3) * (sideRailLen - 0.16 * S);
        const post = makeMesh(`tea_baluster_l_${i + 1}`, balusterGeo, matTimber);
        post.position.set(sideRailX, L.deckY + 0.26 * S, bz);
        animGroup.add(post);
    }
    balusterGeo.dispose();

    // ---- 2. Tapered Shikkui Plaster Walls & Timber Post-and-Beam Frame ----
    const wallBaseY = L.deckY + 0.04 * S;
    const wallMesh = markNamedPart(makeMesh('tea_walls_main', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const wainscot = makeMesh('tea_cedar_wainscot', makeRoundedBox(L.wallW + 0.07 * S, 0.58 * S, L.wallD + 0.07 * S, 0.04 * S, 2, 2.5, 0.985), matCedar);
    wainscot.position.set(0, wallBaseY + 0.29 * S, 0);
    animGroup.add(wainscot);

    const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.04 * S, 0.20 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`tea_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    cornerPostGeo.dispose();

    const tieBeamY = wallBaseY + L.wallH - 0.18 * S;
    const tieTaper = 1 - (1 - L.wallTaper) * ((tieBeamY - wallBaseY) / L.wallH);
    const tieBeamFront = makeMesh('tea_tie_beam_f', makeRoundedBox(L.wallW * tieTaper + 0.14 * S, 0.14 * S, 0.14 * S, 0.02 * S, 1, 2.5), matTimber);
    tieBeamFront.position.set(0, tieBeamY, L.wallD * 0.5 * tieTaper + 0.03 * S);
    const tieBeamBack = makeMesh('tea_tie_beam_b', makeRoundedBox(L.wallW * tieTaper + 0.14 * S, 0.14 * S, 0.14 * S, 0.02 * S, 1, 2.5), matTimber);
    tieBeamBack.position.set(0, tieBeamY, -(L.wallD * 0.5 * tieTaper + 0.03 * S));
    animGroup.add(tieBeamFront, tieBeamBack);

    // Front Porch Corner Pillars supporting deep eaves
    const porchPostH = L.wallH - 0.06 * S;
    const porchPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, porchPostH, 0.16 * S, 0.025 * S, 1, 2.5));
    for (const [idx, px, pz] of [
        [1, -L.wallW * 0.5 + 0.04 * S, deckFrontZ + 0.28 * S],
        [2, L.wallW * 0.5 + 0.46 * S, deckFrontZ + 0.28 * S]
    ]) {
        const pp = makeMesh(`tea_porch_pillar_${idx}`, porchPostGeo, matTimber);
        pp.position.set(px, L.deckY + 0.06 * S + porchPostH * 0.5, pz);
        animGroup.add(pp);
    }
    porchPostGeo.dispose();

    // ---- 3. Recessed Shoji Entrance, Noren Curtain & 4-Side Windows ----
    const entryX = -0.32 * S;
    const doorFrame = markNamedPart(makeMesh('tea_shoji_entry_frame', makeRecessedPanel(1.38 * S, 1.78 * S, 0.26 * S, 0.10 * S, 0.19 * S, 0.02 * S), matTimber));
    doorFrame.position.set(entryX, wallBaseY + 0.89 * S, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(doorFrame);

    const shojiPanelGeo = makeRoundedBox(0.56 * S, 1.54 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    for (const [si, dx] of [[1, -0.30 * S], [2, 0.30 * S]]) {
        const sp = makeMesh(`tea_shoji_door_${si}`, shojiPanelGeo, matGlow, false);
        sp.position.set(entryX + dx, wallBaseY + 0.89 * S, L.wallD * 0.5 + 0.05 * S);
        animGroup.add(sp);
    }
    shojiPanelGeo.dispose();

    const mullionVGeo = makeRoundedBox(0.032 * S, 1.54 * S, 0.025 * S, 0.006 * S, 1, 2.5);
    for (const mx of [-0.56 * S, 0, 0.56 * S]) {
        const mv = makeMesh(`tea_door_mullion_v_${mx === 0 ? 'c' : (mx > 0 ? 'l' : 'r')}`, mullionVGeo, matTimber);
        mv.position.set(entryX + mx, wallBaseY + 0.89 * S, L.wallD * 0.5 + 0.08 * S);
        animGroup.add(mv);
    }
    mullionVGeo.dispose();

    const mullionHGeo = makeRoundedBox(1.16 * S, 0.032 * S, 0.025 * S, 0.006 * S, 1, 2.5);
    for (let k = 0; k < 3; k++) {
        const mh = makeMesh(`tea_door_mullion_h_${k + 1}`, mullionHGeo, matTimber);
        mh.position.set(entryX, wallBaseY + 0.52 * S + k * 0.38 * S, L.wallD * 0.5 + 0.085 * S);
        animGroup.add(mh);
    }
    mullionHGeo.dispose();

    // Hanging Noren Curtain above entrance
    const norenRodY = wallBaseY + 1.72 * S;
    const norenRodZ = L.wallD * 0.5 + 0.22 * S;
    makeStrutBetween('tea_noren_rod', [entryX - 0.72 * S, norenRodY, norenRodZ], [entryX + 0.72 * S, norenRodY, norenRodZ], 0.022 * S, matCedar, { parent: animGroup, embed: 0.02 * S });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`tea_noren_hook_${sgn > 0 ? 'l' : 'r'}`, [entryX + sgn * 0.64 * S, norenRodY, L.wallD * 0.5 + 0.04 * S], [entryX + sgn * 0.64 * S, norenRodY, norenRodZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }
    const norenGeo = makeSubdividedSheet(0.36 * S, 0.52 * S, 0.016 * S, { segX: 4, segY: 5, pleatAmp: 0.012 * S, pleatCount: 2, centered: false });
    for (const [ni, dx] of [[1, -0.40 * S], [2, 0], [3, 0.40 * S]]) {
        const flap = markNamedPart(makeMesh(`tea_noren_flap_${ni}`, norenGeo, matNoren));
        flap.position.set(entryX + dx, norenRodY - 0.01 * S, norenRodZ + 0.01 * S);
        flap.rotation.x = -0.06 + (rand() - 0.5) * 0.05;
        animGroup.add(flap);
    }
    norenGeo.dispose();

    // Front-right & Left & Back Recessed Shoji Windows
    const winY = wallBaseY + 1.30 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const winFrameGeo = makeRecessedPanel(1.06 * S, 0.96 * S, 0.20 * S, 0.08 * S, 0.12 * S, 0.018 * S);
    const winGlassGeo = makeRoundedBox(0.86 * S, 0.76 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(1.18 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, L.wallW * 0.25, L.wallD * 0.5 * taperAtWin + 0.03 * S, 0, -slopeZ],
        [2, L.wallW * 0.5 * taperAtWin + 0.03 * S, 0.15 * S, Math.PI * 0.5, -slopeX],
        [3, -0.25 * S, -(L.wallD * 0.5 * taperAtWin + 0.03 * S), Math.PI, -slopeZ]
    ]) {
        const wf = makeMesh(`tea_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`tea_win_shoji_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`tea_win_sill_${wi}`, winSillGeo, matCedar);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.48 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winSillGeo.dispose();

    // Right (-X) Wall Signature Circular Moon Window (Marumado)
    const moonX = -(L.wallW * 0.5 * taperAtWin + 0.05 * S);
    const rMoon = 0.52 * S;
    const moonRingGeo = makeLatheProfile([
        [rMoon * 0.78, -0.07 * S], [rMoon, -0.07 * S],
        [rMoon * 1.04, 0], [rMoon, 0.07 * S],
        [rMoon * 0.78, 0.07 * S], [rMoon * 0.78, -0.07 * S]
    ], 24);
    const moonRing = markNamedPart(makeMesh('tea_marumado_ring', moonRingGeo, matTimber));
    moonRing.position.set(moonX, winY, 0);
    moonRing.rotation.z = Math.PI * 0.5;
    const moonDiscGeo = makeLatheProfile([[0, -0.02 * S], [rMoon * 0.80, -0.02 * S], [rMoon * 0.80, 0.02 * S], [0, 0.02 * S]], 20);
    const moonDisc = makeMesh('tea_marumado_shoji', moonDiscGeo, matGlow, false);
    moonDisc.position.set(moonX + 0.01 * S, winY, 0);
    moonDisc.rotation.z = Math.PI * 0.5;
    animGroup.add(moonRing, moonDisc);
    for (const dz of [-0.18 * S, 0, 0.18 * S]) {
        const barH = Math.sqrt(Math.max(0.01, (rMoon * 0.78) ** 2 - dz * dz)) * 2;
        makeStrutBetween(`tea_marumado_bar_${dz === 0 ? 'c' : (dz > 0 ? 'f' : 'b')}`, [moonX - 0.03 * S, winY - barH * 0.5, dz], [moonX - 0.03 * S, winY + barH * 0.5, dz], 0.016 * S, matCedar, { parent: animGroup, embed: 0.02 * S });
    }

    // Back-wall protective awning (Hisashi) & tea crates for back_34 richness
    const rearAwning = makeMesh('tea_rear_hisashi', makeRoundedBox(1.56 * S, 0.09 * S, 0.58 * S, 0.025 * S, 2, 2.45), matRoof);
    rearAwning.position.set(-0.25 * S, winY + 0.62 * S, -(L.wallD * 0.5 + 0.24 * S));
    rearAwning.rotation.x = -0.26;
    animGroup.add(rearAwning);
    const teaCrate = makeMesh('tea_rear_storage_crate', makeRoundedBox(0.68 * S, 0.44 * S, 0.46 * S, 0.03 * S, 2, 2.5), matCedar);
    teaCrate.position.set(L.wallW * 0.28, L.plinthH + 0.24 * S, -(L.wallD * 0.5 + 0.48 * S));
    teaCrate.rotation.y = 0.08;
    animGroup.add(teaCrate);

    // ---- 4. Sweeping Flared Kawara Roof & Optional Irimoya Second Tier ----
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMain = markNamedPart(makeMesh('tea_roof_main', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMain.position.set(0, roofBaseY, 0);
    animGroup.add(roofMain);

    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`tea_gable_main_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.wallW * 0.45), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Exposed Under-Eave Rafter Brackets (Taruki) on front & back
    const rafterGeo = makeRoundedBox(0.10 * S, 0.11 * S, 0.56 * S, 0.02 * S, 1, 2.5);
    const rafterCount = 5;
    for (let i = 0; i < rafterCount; i++) {
        const rx = -L.wallW * 0.40 + (i / (rafterCount - 1)) * (L.wallW * 0.80);
        for (const sz of [-1, 1]) {
            const raf = makeMesh(`tea_eave_rafter_${sz > 0 ? 'f' : 'b'}_${i + 1}`, rafterGeo, matTimber);
            raf.position.set(rx, roofBaseY - 0.06 * S, sz * (L.wallD * 0.5 + 0.18 * S));
            raf.rotation.x = sz * 0.18;
            animGroup.add(raf);
        }
    }
    rafterGeo.dispose();

    let topRidgeY = roofBaseY + L.pitchH + 0.08 * S;
    let topRidgeHalfW = L.roofW * 0.5;

    if (L.isTiered) {
        const upperBaseY = roofBaseY + L.pitchH * 0.58;
        const upperBox = markNamedPart(makeMesh('tea_upper_story', makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.05 * S, 2, 2.45, 0.95), matPlaster));
        upperBox.position.set(0, upperBaseY + L.upperH * 0.5, 0);
        animGroup.add(upperBox);

        const upperWin = makeMesh('tea_upper_clerestory_glow', makeRoundedBox(L.upperW * 0.56, 0.34 * S, L.upperD + 0.05 * S, 0.02 * S, 1, 2.6), matGlow, false);
        upperWin.position.set(0, upperBaseY + L.upperH * 0.52, 0);
        animGroup.add(upperWin);

        const upperRoofY = upperBaseY + L.upperH - 0.05 * S;
        const roofUpper = markNamedPart(makeMesh('tea_roof_upper', makeFlaredRoof(L.upperRoofW, L.upperPitchH, L.upperRoofD, 0.13 * S, 0.13 * S, { ridgeAxis: 'x' }), matRoof));
        roofUpper.position.set(0, upperRoofY, 0);
        animGroup.add(roofUpper);

        const ugHalfD = L.upperD * 0.47;
        const ugPts = [[-ugHalfD, -0.02 * S]];
        for (let k = 0; k <= 6; k++) {
            const gz = -ugHalfD + (k / 6) * ugHalfD * 2;
            const gy = evalFlaredRoofY(L.upperW * 0.47, gz, L.upperRoofW, L.upperPitchH, L.upperRoofD, 0.13 * S, 'x') + 0.03 * S;
            ugPts.push([gz, gy]);
        }
        ugPts.push([ugHalfD, -0.02 * S]);
        const ugGeo = makeBeveledExtrude(ugPts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.015 * S });
        for (const sgn of [-1, 1]) {
            const ug = makeMesh(`tea_gable_upper_${sgn > 0 ? 'l' : 'r'}`, ugGeo, matPlaster);
            ug.position.set(sgn * (L.upperW * 0.45), upperRoofY, 0);
            animGroup.add(ug);
        }
        ugGeo.dispose();

        topRidgeY = upperRoofY + L.upperPitchH + 0.06 * S;
        topRidgeHalfW = L.upperRoofW * 0.5;
    }

    const ridgeBeam = markNamedPart(makeMesh('tea_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(topRidgeHalfW * 2 + 0.18 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matRoof));
    ridgeBeam.position.set(0, topRidgeY, 0);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0.02 * S], [0.09 * S, 0.14 * S],
        [0.13 * S, 0.24 * S], [0.05 * S, 0.34 * S], [0, 0.38 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`tea_ridge_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sgn * (topRidgeHalfW + 0.04 * S), topRidgeY + 0.06 * S, 0);
        fin.rotation.z = -sgn * 0.18;
        animGroup.add(fin);
    }
    finialGeo.dispose();

    // ---- 5. 512px Civilization Motif Decals (Wadang Medallion & Tea House Plaque) ----
    const wadangMat = makeCanvasDecal('mat_tea_wadang_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.roof, primaryColor: pal.brass, accentColor: pal.plaster
        });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.22 });

    const crestPlaque = makeMesh('tea_eave_medallion_disc', makeLatheProfile([
        [0, -0.025 * S], [0.26 * S, -0.025 * S], [0.27 * S, 0.025 * S], [0, 0.025 * S]
    ], 20), matTimber);
    crestPlaque.position.set(0, roofBaseY + 0.18 * S, L.roofD * 0.5 - 0.14 * S);
    crestPlaque.rotation.x = Math.PI * 0.5;
    animGroup.add(crestPlaque);
    mountSurfaceDecal('tea_wadang_decal', crestPlaque, wadangMat, [0.46 * S, 0.46 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const signPlaque = markNamedPart(makeMesh('tea_sign_plaque', makeRoundedBox(0.38 * S, 0.74 * S, 0.06 * S, 0.015 * S, 2, 2.5), matCedar));
    signPlaque.position.set(entryX + 0.94 * S, wallBaseY + 1.38 * S, L.wallD * 0.5 + 0.05 * S);
    animGroup.add(signPlaque);

    const signMat = makeCanvasDecal('mat_tea_calligraphy', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E8D6B5';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#4A2E1A';
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#1E1A17';
        ctx2d.font = 'bold 118px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('茶', w * 0.5, h * 0.32, w * 0.72);
        ctx2d.fillText('屋', w * 0.5, h * 0.62, w * 0.72);
        ctx2d.fillStyle = '#C9382E';
        ctx2d.fillRect(w * 0.58, h * 0.76, w * 0.20, h * 0.11);
    }, { width: 256, height: 512, roughness: 0.58, metalness: 0.04 });
    mountSurfaceDecal('tea_sign_decal', signPlaque, signMat, [0.32 * S, 0.66 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // ---- 6. Asymmetric Hanging Cho-chin Paper Lantern on Front-Right Eave ----
    const chochinX = -L.wallW * 0.44;
    const chochinZ = deckFrontZ + 0.34 * S;
    const chochinTopY = roofBaseY - 0.12 * S;
    makeStrutBetween('tea_chochin_cord', [chochinX, chochinTopY + 0.16 * S, chochinZ], [chochinX, chochinTopY - 0.14 * S, chochinZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const chochinGeo = makeLatheProfile([
        [0, -0.22 * S], [0.11 * S, -0.20 * S], [0.18 * S, -0.09 * S],
        [0.19 * S, 0], [0.18 * S, 0.09 * S], [0.11 * S, 0.20 * S], [0, 0.22 * S]
    ], 16);
    const chochinBody = markNamedPart(makeMesh('tea_chochin_lantern', chochinGeo, matGlow, false));
    chochinBody.position.set(chochinX, chochinTopY - 0.34 * S, chochinZ);
    const capGeo = makeLatheProfile([[0, -0.03 * S], [0.12 * S, -0.03 * S], [0.12 * S, 0.03 * S], [0, 0.03 * S]], 14);
    const chochinCapT = makeMesh('tea_chochin_cap_top', capGeo, matIron);
    chochinCapT.position.set(chochinX, chochinTopY - 0.12 * S, chochinZ);
    const chochinCapB = makeMesh('tea_chochin_cap_bot', capGeo, matIron);
    chochinCapB.position.set(chochinX, chochinTopY - 0.56 * S, chochinZ);
    animGroup.add(chochinBody, chochinCapT, chochinCapB);
    capGeo.dispose();

    // ---- 7. Optional Asymmetric Stone Lantern (Ishidoro), Bonsai Tree & Tsukubai Water Basin ----
    if (L.hasGarden) {
        const lanternX = Math.max(-(L.plinthW * 0.5 - 0.46 * S), -L.wallW * 0.44);
        const lanternZ = Math.min(L.plinthD * 0.5 - 0.46 * S, deckFrontZ + 0.88 * S);
        const lanternBaseGeo = makeLatheProfile([
            [0, 0], [0.28 * S, 0], [0.24 * S, 0.12 * S], [0.12 * S, 0.22 * S],
            [0.11 * S, 0.68 * S], [0.24 * S, 0.78 * S], [0.25 * S, 0.86 * S], [0, 0.86 * S]
        ], 12);
        const lanternBase = markNamedPart(makeMesh('tea_stone_lantern_base', lanternBaseGeo, matStone));
        lanternBase.position.set(lanternX, L.plinthH + 0.02 * S, lanternZ);
        const lanternCore = makeMesh('tea_stone_lantern_glow', makeRoundedBox(0.24 * S, 0.24 * S, 0.24 * S, 0.03 * S, 1, 2.5), matGlow, false);
        lanternCore.position.set(lanternX, L.plinthH + 0.99 * S, lanternZ);
        const lanternCapGeo = makeLatheProfile([
            [0, 0], [0.34 * S, 0.02 * S], [0.28 * S, 0.12 * S], [0.10 * S, 0.24 * S],
            [0.07 * S, 0.30 * S], [0, 0.36 * S]
        ], 12);
        const lanternCap = makeMesh('tea_stone_lantern_cap', lanternCapGeo, matStone);
        lanternCap.position.set(lanternX, L.plinthH + 1.10 * S, lanternZ);
        animGroup.add(lanternBase, lanternCore, lanternCap);

        // Miniature Cloud-Puff Vinyl Maple/Pine Bonsai on Front-Left Plinth
        const treeX = Math.min(L.plinthW * 0.5 - 0.62 * S, L.wallW * 0.5 + 0.58 * S);
        const treeZ = Math.min(L.plinthD * 0.5 - 0.62 * S, deckFrontZ + 0.68 * S);
        const trunkPts = [
            [treeX, L.plinthH, treeZ],
            [treeX + 0.08 * S, L.plinthH + 0.52 * S, treeZ + 0.04 * S],
            [treeX - 0.06 * S, L.plinthH + 1.06 * S, treeZ - 0.05 * S],
            [treeX + 0.05 * S, L.plinthH + 1.48 * S, treeZ + 0.03 * S]
        ];
        const bonsaiTrunk = markNamedPart(makeMesh('tea_bonsai_trunk', makeTaperedTube(trunkPts, [0.16 * S, 0.11 * S, 0.08 * S, 0.05 * S], 12, 10), matTimber));
        animGroup.add(bonsaiTrunk);

        const puffSpecs = [
            [1, treeX + 0.06 * S, L.plinthH + 1.62 * S, treeZ + 0.02 * S, 0.42 * S, 1.35, 0.72, 1.25],
            [2, treeX - 0.30 * S, L.plinthH + 1.32 * S, treeZ + 0.16 * S, 0.34 * S, 1.28, 0.74, 1.18],
            [3, treeX + 0.34 * S, L.plinthH + 1.24 * S, treeZ - 0.12 * S, 0.32 * S, 1.24, 0.76, 1.20],
            [4, treeX - 0.05 * S, L.plinthH + 1.94 * S, treeZ - 0.04 * S, 0.28 * S, 1.22, 0.70, 1.15]
        ];
        for (const [ci, cx, cy, cz, rPuff, sx, sy, sz] of puffSpecs) {
            const puff = makeMesh(`tea_bonsai_canopy_${ci}`, makeSmoothBlob(rPuff, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 40 + ci }), matFoliage);
            puff.position.set(cx, cy, cz);
            animGroup.add(puff);
        }

        // Stepping Stones (Tobi-ishi) clamped inside front plinth
        const stoneStepGeo = makeRoundedBox(0.56 * S, 0.07 * S, 0.36 * S, 0.03 * S, 2, 2.4);
        for (const [si, sx, sz, ry] of [
            [1, stepX + 0.12 * S, Math.min(L.plinthD * 0.5 - 0.26 * S, deckFrontZ + 1.16 * S), 0.12],
            [2, stepX + 0.74 * S, Math.min(L.plinthD * 0.5 - 0.30 * S, deckFrontZ + 1.04 * S), -0.18]
        ]) {
            const st = makeMesh(`tea_stepping_stone_${si}`, stoneStepGeo, matStone);
            st.position.set(sx, L.plinthH + 0.04 * S, sz);
            st.rotation.y = ry;
            animGroup.add(st);
        }
        stoneStepGeo.dispose();

        // Rear-Left Tsukubai Bamboo Water Basin
        const basinX = Math.min(L.plinthW * 0.5 - 0.48 * S, L.wallW * 0.5 + 0.42 * S);
        const basinZ = -(L.wallD * 0.5 + 0.38 * S);
        const basinGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.28 * S, 0.16 * S], [0.26 * S, 0.32 * S],
            [0.20 * S, 0.32 * S], [0.18 * S, 0.24 * S], [0, 0.24 * S]
        ], 14);
        const basin = makeMesh('tea_tsukubai_basin', basinGeo, matStone);
        basin.position.set(basinX, L.plinthH + 0.02 * S, basinZ);
        const waterDisc = makeMesh('tea_tsukubai_water', makeLatheProfile([[0, 0], [0.19 * S, 0], [0.19 * S, 0.03 * S], [0, 0.03 * S]], 12), matWater, false);
        waterDisc.position.set(basinX, L.plinthH + 0.27 * S, basinZ);
        animGroup.add(basin, waterDisc);
        makeStrutBetween('tea_tsukubai_bamboo_post', [basinX + 0.22 * S, L.plinthH + 0.02 * S, basinZ - 0.14 * S], [basinX + 0.22 * S, L.plinthH + 0.52 * S, basinZ - 0.14 * S], 0.028 * S, matMoss, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('tea_tsukubai_bamboo_spout', [basinX + 0.22 * S, L.plinthH + 0.46 * S, basinZ - 0.14 * S], [basinX + 0.02 * S, L.plinthH + 0.38 * S, basinZ - 0.02 * S], 0.022 * S, matMoss, { parent: animGroup, embed: 0.02 * S });
    }

    // ---- 8. Standard Hardware Sockets & Colliders ----
    addSocket('front_entry', animGroup, [stepX, L.plinthH + 0.05 * S, deckFrontZ + 1.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, topRidgeY + 0.14 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.5 + 0.46 * S, L.deckY + 1.68 * S, deckFrontZ + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinthStone, stoneFnd, engawaFront, engawaLeft], { name: 'col_tea_house_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([wallMesh, roofMain], { name: 'col_tea_house_structure', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}