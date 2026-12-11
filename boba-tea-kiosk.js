// Asset: boba_tea_kiosk | Pack: southeast_asia | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'boba_tea_kiosk',
    name: 'Boba Tea Kiosk',
    pack: 'southeast_asia',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'kiosk', 'boba', 'tea_shop', 'street_food', 'southeast_asia', 'vinyl_chibi'],
    region: ['southeast_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'taro_cream', options: ['taro_cream', 'matcha_wood', 'brown_sugar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 3.5, min: 3.0, max: 4.0, step: 0.25 },
        hasRooftopCupAndStools: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Taro Cream Kiosk', values: { colorway: 'taro_cream', accentColor: '', footprintWidth: 3.5, hasRooftopCupAndStools: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Express Stall', values: { colorway: 'matcha_wood', accentColor: '', footprintWidth: 3.0, hasRooftopCupAndStools: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Brown Sugar Bar', values: { colorway: 'brown_sugar', accentColor: '', footprintWidth: 4.0, hasRooftopCupAndStools: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Market Lanterns', values: { colorway: 'taro_cream', accentColor: '#FF9E2C', footprintWidth: 3.25, hasRooftopCupAndStools: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Matcha Stand', values: { colorway: 'matcha_wood', accentColor: '#FF6B9D', footprintWidth: 3.75, hasRooftopCupAndStools: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['street_food_cart', 'neon_menu_stand', 'boba_tea_cup_prop', 'tropical_planter_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['taro_cream', 'matcha_wood', 'brown_sugar'], 'taro_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.0, 4.0, 3.5);
    const hasRooftopCupAndStools = options.hasRooftopCupAndStools !== undefined ? Boolean(options.hasRooftopCupAndStools) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasRooftopCupAndStools, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        taro_cream: {
            plaster: '#FFF6E5', timber: '#9C6B3F', darkWood: '#6E4726', stone: '#757E8A',
            roof: '#7B5EA7', awning: '#D98AB8', cup: '#E8C39E', straw: '#FF6B9D', glow: '#FF9E2C'
        },
        matcha_wood: {
            plaster: '#F6F2E4', timber: '#8C5E35', darkWood: '#5E3E24', stone: '#7C7A72',
            roof: '#467D52', awning: '#87B56B', cup: '#A9C988', straw: '#F2B84B', glow: '#FFBE42'
        },
        brown_sugar: {
            plaster: '#F5E8D8', timber: '#7A4C2A', darkWood: '#4E301B', stone: '#646B75',
            roof: '#9E4D2E', awning: '#D68646', cup: '#D4A06A', straw: '#E85D5A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.taro_cream;
    const glowHex = resolveHex(accentColor, pal.glow);
    const wallTaper = clamp(roleProfile && roleProfile.wallTaper, 0.90, 0.96, 0.94);

    const L = strictLayout({
        S,
        wallTaper,
        plinthW: (footprintWidth + 1.32) * S,
        plinthH: 0.22 * S,
        plinthD: 4.10 * S,
        wallW: footprintWidth * S,
        wallH: 2.38 * S,
        wallD: 2.52 * S,
        winW: Math.min(footprintWidth - 0.86, 2.30) * S,
        winH: 1.06 * S,
        roofW: (footprintWidth + 0.96) * S,
        roofD: 3.55 * S,
        pitchH: 1.38 * S,
        roofThick: 0.15 * S,
        roofSag: 0.12 * S,
        counterH: 0.92 * S,
        counterD: 0.44 * S
    });

    const matPlaster = makeMat('mat_kiosk_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.84, metalness: 0.02 });
    const matTimber = makeMat('mat_kiosk_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03 });
    const matDarkWood = makeMat('mat_kiosk_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.75, metalness: 0.03 });
    const matStone = makeMat('mat_kiosk_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRoof = makeMat('mat_kiosk_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.06, microKind: 'roof_tiles' });
    const matAwning = makeMat('mat_kiosk_awning', 'cloth_accent', { color: pal.awning, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matCup = makeMat('mat_kiosk_cup', 'primary_surface', { color: pal.cup, roughness: 0.42, metalness: 0.04 });
    const matStraw = makeMat('mat_kiosk_straw', 'secondary_trim', { color: pal.straw, roughness: 0.36, metalness: 0.06 });
    const matPearl = makeMat('mat_kiosk_pearl', 'secondary_trim', { color: '#261C1A', roughness: 0.16, metalness: 0.08 });
    const matIron = makeMat('mat_kiosk_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_kiosk_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_kiosk_steel', 'metal_hardware', { color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matFoliage = makeMat('mat_kiosk_foliage', 'primary_surface', { color: '#4FA348', roughness: 0.82, metalness: 0.02 });
    const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_kiosk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.taro_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kiosk_plaster) matByName.mat_kiosk_plaster.color.set(p.plaster);
        if (matByName.mat_kiosk_timber) matByName.mat_kiosk_timber.color.set(p.timber);
        if (matByName.mat_kiosk_dark_wood) matByName.mat_kiosk_dark_wood.color.set(p.darkWood);
        if (matByName.mat_kiosk_stone) matByName.mat_kiosk_stone.color.set(p.stone);
        if (matByName.mat_kiosk_roof) matByName.mat_kiosk_roof.color.set(p.roof);
        if (matByName.mat_kiosk_awning) matByName.mat_kiosk_awning.color.set(p.awning);
        if (matByName.mat_kiosk_cup) matByName.mat_kiosk_cup.color.set(p.cup);
        if (matByName.mat_kiosk_straw) matByName.mat_kiosk_straw.color.set(p.straw);
        if (matByName.mat_kiosk_glow) {
            matByName.mat_kiosk_glow.color.set(g);
            setDayEmissive(matByName.mat_kiosk_glow, g, 0.20);
            setNightEmissive(matByName.mat_kiosk_glow, g, 1.45);
        }
    });

    // 1. Plinth & Tapered Main Body
    const plinth = markNamedPart(makeMesh('kiosk_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallBaseY = L.plinthH - 0.015 * S;
    const wallMesh = markNamedPart(makeMesh('kiosk_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const dadoH = 0.84 * S;
    const dadoMesh = makeMesh('kiosk_timber_dado', makeRoundedBox(L.wallW + 0.08 * S, dadoH, L.wallD + 0.08 * S, 0.04 * S, 2, 2.5), matTimber);
    dadoMesh.position.set(0, wallBaseY + dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.wallH + 0.04 * S, 0.18 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`kiosk_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matDarkWood);
            p.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    // 2. Flared Roof, Ridge Beam, Finials & Exact Gable Fill
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('kiosk_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('kiosk_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matDarkWood);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0.02 * S], [0.08 * S, 0.14 * S], [0.12 * S, 0.22 * S], [0.04 * S, 0.30 * S], [0, 0.32 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`kiosk_ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sx * (L.roofW * 0.5 + 0.04 * S), roofBaseY + L.pitchH + 0.10 * S, 0);
        fin.rotation.z = -sx * 0.22;
        animGroup.add(fin);
    }
    finialGeo.dispose();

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
        const g = makeMesh(`kiosk_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.wallW * 0.45), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // 3. Front Service Window, Counter Ledge, Interior Equipment & Awning (+Z)
    const winBotY = wallBaseY + L.counterH;
    const winCenterY = winBotY + L.winH * 0.5;
    const taperAtWinBot = 1 - (1 - L.wallTaper) * ((winBotY - wallBaseY) / L.wallH);
    const zWallWinBot = L.wallD * 0.5 * taperAtWinBot;
    const winDepth = 0.24 * S;
    const winCenterZ = zWallWinBot + 0.07 * S;

    const serviceWindow = markNamedPart(makeMesh('kiosk_service_window', makeRecessedPanel(L.winW, L.winH, winDepth, 0.09 * S, 0.16 * S, 0.02 * S), matDarkWood));
    serviceWindow.position.set(0, winCenterY, winCenterZ);
    animGroup.add(serviceWindow);

    const interiorLightStrip = makeMesh('kiosk_interior_light', makeRoundedBox(L.winW - 0.24 * S, 0.07 * S, 0.06 * S, 0.015 * S, 1, 2.5), matGlow, false);
    interiorLightStrip.position.set(0, winBotY + L.winH - 0.14 * S, winCenterZ + 0.01 * S);
    animGroup.add(interiorLightStrip);

    const counterY = winBotY - 0.02 * S;
    const counterShelf = markNamedPart(makeMesh('kiosk_counter_shelf', bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.28 * S, 0.09 * S, L.counterD, 0.025 * S, 2, 2.4)), matTimber));
    counterShelf.position.set(0, counterY, zWallWinBot + L.counterD * 0.46);
    animGroup.add(counterShelf);

    for (const sx of [-1, 1]) {
        const bx = sx * (L.winW * 0.42);
        makeStrutBetween(`kiosk_counter_corbel_${sx > 0 ? 'l' : 'r'}`, [bx, counterY - 0.34 * S, L.wallD * 0.49], [bx, counterY - 0.02 * S, zWallWinBot + L.counterD * 0.80], 0.036 * S, matDarkWood, { parent: animGroup, embed: 0.025 * S });
    }

    // Tabletop POS & Tea Shaker Machine on Counter
    const posBase = makeMesh('kiosk_pos_base', makeRoundedBox(0.24 * S, 0.06 * S, 0.18 * S, 0.015 * S, 1, 2.5), matIron);
    posBase.position.set(-L.winW * 0.28, counterY + 0.07 * S, zWallWinBot + 0.14 * S);
    const posScreen = makeMesh('kiosk_pos_screen', makeRoundedBox(0.22 * S, 0.16 * S, 0.03 * S, 0.01 * S, 1, 2.5), matSteel);
    posScreen.position.set(-L.winW * 0.28, counterY + 0.17 * S, zWallWinBot + 0.12 * S);
    posScreen.rotation.x = -0.32;
    const shakerBody = makeMesh('kiosk_shaker_machine', makeRoundedBox(0.28 * S, 0.38 * S, 0.22 * S, 0.03 * S, 2, 2.4), matSteel);
    shakerBody.position.set(L.winW * 0.26, counterY + 0.23 * S, winCenterZ + 0.01 * S);
    const shakerCup = makeMesh('kiosk_shaker_cup', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.068 * S, 0.16 * S], [0.058 * S, 0.18 * S], [0, 0.18 * S]], 10), matBrass);
    shakerCup.position.set(L.winW * 0.26, counterY + 0.18 * S, winCenterZ + 0.09 * S);
    animGroup.add(posBase, posScreen, shakerBody, shakerCup);

    // Striped / Scalloped Front Awning
    const awningY = winBotY + L.winH + 0.16 * S;
    const awningD = 0.72 * S;
    const awningW = L.winW + 0.42 * S;
    const awningCanopy = markNamedPart(makeMesh('kiosk_awning_canopy', makeRoundedBox(awningW, 0.09 * S, awningD, 0.025 * S, 2, 2.4), matAwning));
    awningCanopy.position.set(0, awningY, zWallWinBot + awningD * 0.46);
    awningCanopy.rotation.x = 0.26;
    animGroup.add(awningCanopy);

    const scallopCount = 6;
    const scallopW = awningW / scallopCount;
    const scallopGeo = makeRoundedBox(scallopW * 0.90, 0.14 * S, 0.06 * S, 0.025 * S, 2, 2.2);
    for (let i = 0; i < scallopCount; i++) {
        const sx = -awningW * 0.5 + (i + 0.5) * scallopW;
        const sc = makeMesh(`kiosk_awning_scallop_${i + 1}`, scallopGeo, i % 2 === 0 ? matAwning : matPlaster);
        sc.position.set(sx, awningY - 0.13 * S, zWallWinBot + awningD * 0.90);
        animGroup.add(sc);
    }
    scallopGeo.dispose();

    for (const sx of [-1, 1]) {
        const ax = sx * (awningW * 0.44);
        makeStrutBetween(`kiosk_awning_brace_${sx > 0 ? 'l' : 'r'}`, [ax, awningY - 0.34 * S, zWallWinBot - 0.02 * S], [ax, awningY - 0.06 * S, zWallWinBot + awningD * 0.80], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });
    }

    // Front Fascia Signboard + 512px Boba Signage Decal
    const frontSign = markNamedPart(makeMesh('kiosk_front_sign', bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.10 * S, 0.42 * S, 0.10 * S, 0.025 * S, 2, 2.4)), matDarkWood));
    frontSign.position.set(0, roofBaseY + 0.04 * S, L.roofD * 0.44);
    animGroup.add(frontSign);

    const frontSignMat = makeCanvasDecal('mat_kiosk_front_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3B2518';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        drawCivilizationMotif(ctx2d, 110, 110, 'east_asian_wadang', { bgColor: '#3B2518', primaryColor: '#E6B84C', accentColor: pal.awning });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BOBA TEA', w * 0.56, h * 0.42, w * 0.68);
        ctx2d.fillStyle = '#FFBE42';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('FRESH PEARLS & MILK TEA', w * 0.56, h * 0.74, w * 0.68);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.12, emissive: glowHex, dayEmissive: glowHex, dayEmissiveIntensity: 0.08, nightEmissive: glowHex, nightEmissiveIntensity: 0.55 });
    mountSurfaceDecal('kiosk_front_sign_decal', frontSign, frontSignMat, [(L.winW - 0.02 * S), 0.34 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    // Twin Hanging Street Lanterns under Front Eaves
    const lanternGeo = makeLatheProfile([
        [0, 0], [0.07 * S, 0.01 * S], [0.13 * S, 0.09 * S], [0.135 * S, 0.18 * S], [0.07 * S, 0.25 * S], [0, 0.26 * S]
    ], 12);
    const capGeo = makeLatheProfile([[0, 0], [0.08 * S, 0], [0.075 * S, 0.03 * S], [0, 0.03 * S]], 10);
    for (const sx of [-1, 1]) {
        const lx = sx * (L.wallW * 0.46);
        const lz = L.roofD * 0.42;
        const lTopY = roofBaseY - 0.06 * S;
        const lBodyY = lTopY - 0.38 * S;
        makeStrutBetween(`kiosk_lantern_rod_${sx > 0 ? 'l' : 'r'}`, [lx, roofBaseY + 0.06 * S, lz], [lx, lBodyY + 0.25 * S, lz], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const lan = markNamedPart(makeMesh(`kiosk_lantern_${sx > 0 ? 'l' : 'r'}`, lanternGeo, matGlow, false));
        lan.position.set(lx, lBodyY, lz);
        const capTop = makeMesh(`kiosk_lantern_cap_t_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        capTop.position.set(lx, lBodyY + 0.24 * S, lz);
        const capBot = makeMesh(`kiosk_lantern_cap_b_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        capBot.position.set(lx, lBodyY - 0.02 * S, lz);
        animGroup.add(lan, capTop, capBot);
    }
    lanternGeo.dispose();
    capGeo.dispose();

    // 4. Back-3/4 Details: Recessed Staff Door, AC Condenser & Vent Pipe (-Z)
    const backDoor = markNamedPart(makeMesh('kiosk_back_door', makeRecessedPanel(0.92 * S, 1.76 * S, 0.22 * S, 0.09 * S, 0.15 * S, 0.02 * S), matDarkWood));
    backDoor.position.set(-L.wallW * 0.20, wallBaseY + 0.88 * S, -(L.wallD * 0.5 + 0.03 * S));
    backDoor.rotation.y = Math.PI;
    const knob = makeMesh('kiosk_back_knob', makeSmoothBlob(0.045 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
    knob.position.set(-L.wallW * 0.20 + 0.28 * S, wallBaseY + 0.88 * S, -(L.wallD * 0.5 + 0.11 * S));
    animGroup.add(backDoor, knob);

    const acY = wallBaseY + 1.48 * S;
    const acX = L.wallW * 0.26;
    const acZ = -(L.wallD * 0.5 * (1 - (1 - L.wallTaper) * 0.60) + 0.20 * S);
    const acUnit = markNamedPart(makeMesh('kiosk_ac_unit', makeRecessedPanel(0.68 * S, 0.48 * S, 0.32 * S, 0.06 * S, 0.06 * S, 0.02 * S), matSteel));
    acUnit.position.set(acX, acY, acZ);
    acUnit.rotation.y = Math.PI;
    animGroup.add(acUnit);
    for (const dx of [-0.24 * S, 0.24 * S]) {
        makeStrutBetween(`kiosk_ac_bracket_${dx > 0 ? 'l' : 'r'}`, [acX + dx, acY - 0.36 * S, -(L.wallD * 0.48)], [acX + dx, acY - 0.22 * S, acZ - 0.08 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });
    }

    const ventPipe = makeMesh('kiosk_vent_pipe', makeTaperedTube([
        [L.wallW * 0.38, wallBaseY + 0.10 * S, -(L.wallD * 0.5 + 0.06 * S)],
        [L.wallW * 0.38, roofBaseY - 0.08 * S, -(L.wallD * 0.5 + 0.06 * S)],
        [L.wallW * 0.38, roofBaseY + 0.12 * S, -(L.wallD * 0.5 - 0.10 * S)]
    ], 0.048 * S, 10, 8), matIron);
    animGroup.add(ventPipe);

    // 5. Left Side (+X): Side Pickup Window & Planter Box with Cloud-Puff Foliage
    const sideWinY = wallBaseY + 1.38 * S;
    const taperSide = 1 - (1 - L.wallTaper) * ((sideWinY - wallBaseY) / L.wallH);
    const sideX = L.wallW * 0.5 * taperSide + 0.05 * S;
    const sideWin = makeMesh('kiosk_side_window', makeRecessedPanel(0.96 * S, 0.84 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.018 * S), matDarkWood);
    sideWin.position.set(sideX, sideWinY, 0);
    sideWin.rotation.y = Math.PI * 0.5;
    const sideGlass = makeMesh('kiosk_side_glass', makeRoundedBox(0.76 * S, 0.64 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    sideGlass.position.set(sideX + 0.01 * S, sideWinY, 0);
    sideGlass.rotation.y = Math.PI * 0.5;
    const planterBox = markNamedPart(makeMesh('kiosk_planter_box', makeRoundedBox(0.38 * S, 0.34 * S, 1.18 * S, 0.03 * S, 2, 2.4), matTimber));
    planterBox.position.set(L.wallW * 0.5 + 0.20 * S, L.plinthH + 0.16 * S, 0);
    animGroup.add(sideWin, sideGlass, planterBox);

    const bushGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.0, scaleY: 0.88, scaleZ: 1.12 });
    for (const [bi, bz, bs] of [[1, -0.34 * S, 0.92], [2, 0, 1.08], [3, 0.34 * S, 0.94]]) {
        const puff = makeMesh(`kiosk_planter_bush_${bi}`, bushGeo, matFoliage);
        puff.position.set(L.wallW * 0.5 + 0.22 * S, L.plinthH + 0.42 * S, bz);
        puff.scale.setScalar(bs);
        animGroup.add(puff);
    }
    bushGeo.dispose();

    // 6. Right Side (-X): Framed Wall Menu Board + 512px Menu Decal
    const menuFrame = markNamedPart(makeMesh('kiosk_wall_menu', makeRecessedPanel(1.08 * S, 1.24 * S, 0.12 * S, 0.07 * S, 0.05 * S, 0.016 * S), matDarkWood));
    menuFrame.position.set(-(L.wallW * 0.5 * taperSide + 0.04 * S), wallBaseY + 1.38 * S, 0);
    menuFrame.rotation.y = -Math.PI * 0.5;
    animGroup.add(menuFrame);

    const menuDecalMat = makeCanvasDecal('mat_kiosk_menu_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B2421';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFBE42';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BOBA MENU', w * 0.5, 76, w - 60);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'left';
        const rows = [
            ['Brown Sugar Pearl', '$4.50'],
            ['Taro Milk Tea', '$4.80'],
            ['Matcha Latte', '$5.00'],
            ['Mango Pomelo', '$5.20'],
            ['Cheese Foam Oolong', '$4.90']
        ];
        rows.forEach(([label, price], idx) => {
            const ry = 148 + idx * 66;
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.textAlign = 'left';
            ctx2d.fillText(label, 42, ry, w * 0.62);
            ctx2d.fillStyle = '#FFBE42';
            ctx2d.textAlign = 'right';
            ctx2d.fillText(price, w - 42, ry, w * 0.24);
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.06, emissive: '#FFF6E5', dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.05, nightEmissive: '#FFBE42', nightEmissiveIntensity: 0.35 });
    mountSurfaceDecal('kiosk_menu_decal', menuFrame, menuDecalMat, [0.90 * S, 1.06 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup });

    // 7. Structure Knob: Giant Rooftop Boba Cup Mascot, Front Bar Stools & A-Frame Sign
    if (hasRooftopCupAndStools) {
        const cupX = -L.wallW * 0.24;
        const cupZ = L.roofD * 0.14;
        const cupRoofY = roofBaseY + evalFlaredRoofY(cupX, cupZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');

        const cupPedestal = makeMesh('kiosk_cup_pedestal', makeRoundedBox(0.76 * S, 0.34 * S, 0.76 * S, 0.04 * S, 2, 2.4), matDarkWood);
        cupPedestal.position.set(cupX, cupRoofY + 0.04 * S, cupZ);
        animGroup.add(cupPedestal);

        const cupBaseY = cupRoofY + 0.18 * S;
        const cupBody = markNamedPart(makeMesh('kiosk_rooftop_cup', makeLatheProfile([
            [0, 0], [0.26 * S, 0], [0.36 * S, 0.86 * S], [0.39 * S, 0.90 * S], [0.35 * S, 0.93 * S], [0, 0.93 * S]
        ], 18), matCup));
        cupBody.position.set(cupX, cupBaseY, cupZ);
        animGroup.add(cupBody);

        const cupDome = makeMesh('kiosk_rooftop_cup_lid', makeLatheProfile([
            [0, 0], [0.36 * S, 0], [0.35 * S, 0.10 * S], [0.27 * S, 0.22 * S], [0.14 * S, 0.30 * S], [0, 0.32 * S]
        ], 16), matGlass, false);
        cupDome.position.set(cupX, cupBaseY + 0.91 * S, cupZ);
        animGroup.add(cupDome);

        const cupStraw = makeMesh('kiosk_rooftop_straw', makeTaperedTube([
            [cupX, cupBaseY + 0.65 * S, cupZ],
            [cupX + 0.14 * S, cupBaseY + 1.56 * S, cupZ + 0.06 * S]
        ], 0.062 * S, 8, 10), matStraw);
        animGroup.add(cupStraw);

        const pearlGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.04 });
        for (let p = 0; p < 6; p++) {
            const ang = (p / 6) * Math.PI * 2 + 0.25;
            const pr = 0.25 * S;
            const pearl = makeMesh(`kiosk_rooftop_pearl_${p + 1}`, pearlGeo, matPearl);
            pearl.position.set(cupX + Math.cos(ang) * pr, cupBaseY + 0.11 * S, cupZ + Math.sin(ang) * pr);
            animGroup.add(pearl);
        }
        pearlGeo.dispose();

        // Two Plinth-Clamped Bar Stools
        const stoolZ = Math.min(L.wallD * 0.5 + 0.48 * S, L.plinthD * 0.5 - 0.30 * S);
        const seatGeo = makeLatheProfile([[0, 0], [0.17 * S, 0], [0.18 * S, 0.05 * S], [0.15 * S, 0.07 * S], [0, 0.07 * S]], 14);
        for (const [si, sx] of [[1, -0.52 * S], [2, 0.52 * S]]) {
            const clampedX = clamp(sx, -(L.plinthW * 0.5 - 0.32 * S), L.plinthW * 0.5 - 0.32 * S, sx);
            const seatY = L.plinthH + 0.56 * S;
            const seat = markNamedPart(makeMesh(`kiosk_stool_seat_${si}`, seatGeo, matTimber));
            seat.position.set(clampedX, seatY, stoolZ);
            animGroup.add(seat);
            for (let li = 0; li < 4; li++) {
                const a = (li / 4) * Math.PI * 2 + Math.PI * 0.25;
                makeStrutBetween(
                    `kiosk_stool_${si}_leg_${li + 1}`,
                    [clampedX + Math.cos(a) * 0.11 * S, seatY + 0.01 * S, stoolZ + Math.sin(a) * 0.11 * S],
                    [clampedX + Math.cos(a) * 0.17 * S, L.plinthH - 0.01 * S, stoolZ + Math.sin(a) * 0.17 * S],
                    0.018 * S, matIron, { parent: animGroup, embed: 0.015 * S }
                );
            }
        }
        seatGeo.dispose();

        // Plinth-Clamped Front-Left A-Frame Chalkboard Stand
        const afX = Math.min(L.wallW * 0.5 + 0.24 * S, L.plinthW * 0.5 - 0.30 * S);
        const afZ = Math.min(L.wallD * 0.5 + 0.34 * S, L.plinthD * 0.5 - 0.32 * S);
        const afPanelGeo = makeRoundedBox(0.46 * S, 0.72 * S, 0.04 * S, 0.015 * S, 1, 2.5);
        const afFront = markNamedPart(makeMesh('kiosk_aframe_front', afPanelGeo, matDarkWood));
        afFront.position.set(afX, L.plinthH + 0.34 * S, afZ + 0.09 * S);
        afFront.rotation.set(-0.22, -0.35, 0);
        const afBack = makeMesh('kiosk_aframe_back', afPanelGeo, matDarkWood);
        afBack.position.set(afX, L.plinthH + 0.34 * S, afZ - 0.09 * S);
        afBack.rotation.set(0.22, -0.35, 0);
        animGroup.add(afFront, afBack);
        afPanelGeo.dispose();

        const afDecalMat = makeCanvasDecal('mat_kiosk_aframe_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#252B28';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#FFF6E5';
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFBE42';
            ctx2d.font = 'bold 44px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('DAILY', w * 0.5, 92, w - 40);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 48px sans-serif';
            ctx2d.fillText('BOBA', w * 0.5, 160, w - 40);
            ctx2d.fillStyle = '#FF8A80';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('BUY 1 GET 1', w * 0.5, 224, w - 40);
        }, { width: 256, height: 320, roughness: 0.65, metalness: 0.02 });
        mountSurfaceDecal('kiosk_aframe_decal', afFront, afDecalMat, [0.38 * S, 0.58 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });
    }

    // 8. Standard Building Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.wallD * 0.5 + 0.45 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.16 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('cup_slot', animGroup, [0.22 * S, counterY + 0.045 * S, zWallWinBot + L.counterD * 0.52], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_kiosk_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_kiosk_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}