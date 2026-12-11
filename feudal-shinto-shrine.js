// Asset: feudal_shinto_shrine | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Miniature Diorama Shinto Shrine (Honden/Haiden) with Sweeping Flared Roof & Chigi/Katsuogi Finials

export const meta = {
    id: 'feudal_shinto_shrine',
    name: 'Shinto Shrine',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'shrine', 'shinto', 'feudal_japan', 'temple', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vermilion_cedar', options: ['vermilion_cedar', 'hinoki_gold', 'moss_twilight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'shinmei_chigi', options: ['shinmei_chigi', 'nagare_clean'] },
        hasLanternAndEma: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vermilion Cedar Shrine',
            values: { colorway: 'vermilion_cedar', accentColor: '', footprintWidth: 4.6, roofStyle: 'shinmei_chigi', hasLanternAndEma: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Quiet Forest Hokora',
            values: { colorway: 'hinoki_gold', accentColor: '', footprintWidth: 4.0, roofStyle: 'nagare_clean', hasLanternAndEma: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Taisha Sanctuary',
            values: { colorway: 'vermilion_cedar', accentColor: '#FFB830', footprintWidth: 5.2, roofStyle: 'shinmei_chigi', hasLanternAndEma: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Twilight',
            values: { colorway: 'moss_twilight', accentColor: '#FF9E2C', footprintWidth: 4.9, roofStyle: 'shinmei_chigi', hasLanternAndEma: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Hinoki Nagare Pavilion',
            values: { colorway: 'hinoki_gold', accentColor: '#FF9E2C', footprintWidth: 4.3, roofStyle: 'nagare_clean', hasLanternAndEma: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['feudal_torii_gate', 'feudal_stone_lantern', 'feudal_sakura_tree', 'feudal_tea_house'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vermilion_cedar', 'hinoki_gold', 'moss_twilight'], 'vermilion_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const roofStyle = pick(options.roofStyle, ['shinmei_chigi', 'nagare_clean'], 'shinmei_chigi');
    const hasLanternAndEma = options.hasLanternAndEma !== undefined ? Boolean(options.hasLanternAndEma) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasLanternAndEma, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vermilion_cedar: {
            plaster: '#F4EDE0', vermilion: '#C9382B', timber: '#6B4426',
            roof: '#3B424C', stone: '#78808A', foliage: '#E88DA4', glow: '#FF9E2C'
        },
        hinoki_gold: {
            plaster: '#F5EFE2', vermilion: '#B87B44', timber: '#7C532E',
            roof: '#4A574B', stone: '#838784', foliage: '#4F9A4E', glow: '#FFB84C'
        },
        moss_twilight: {
            plaster: '#EAE3D6', vermilion: '#A83232', timber: '#543824',
            roof: '#2D3A46', stone: '#6A7574', foliage: '#3B7A4B', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vermilion_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallWBase = footprintWidth - 0.6;
    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.5) * S,
        plinthLowerH: 0.22 * S,
        plinthUpperH: 0.24 * S,
        plinthD: 5.1 * S,
        verandaW: (wallWBase + 0.86) * S,
        verandaH: 0.16 * S,
        verandaD: 3.92 * S,
        wallW: wallWBase * S,
        wallH: 2.38 * S,
        wallD: 2.86 * S,
        wallTaper: roleProfile.wallTaper || 0.94,
        roofW: (wallWBase + 1.18) * S,
        roofD: 4.35 * S,
        pitchH: 1.72 * S,
        roofThick: 0.17 * S,
        roofSag: 0.14 * S,
        porchW: 2.15 * S,
        porchD: 1.24 * S,
        rGiboshi: 0.068 * S,
        rBell: 0.11 * S,
        rRope: 0.042 * S
    });

    const matPlaster = makeMat('mat_shrine_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.84, metalness: 0.02 });
    const matVermilion = makeMat('mat_shrine_vermilion', 'secondary_trim', { color: pal.vermilion, roughness: 0.44, metalness: 0.05 });
    const matTimber = makeMat('mat_shrine_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03 });
    const matRoof = makeMat('mat_shrine_roof', 'primary_surface', { color: pal.roof, roughness: 0.58, metalness: 0.08, microKind: 'roof_tiles' });
    const matStone = makeMat('mat_shrine_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', { color: '#D8A646', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matPaper = makeMat('mat_shrine_paper', 'cloth_accent', { color: '#FAF6EE', roughness: 0.80, metalness: 0.0 });
    const matRope = makeMat('mat_shrine_rope', 'cloth_accent', { color: '#D2B478', roughness: 0.84, metalness: 0.0, microKind: 'woven_basket' });
    const matFoliage = makeMat('mat_shrine_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.78, metalness: 0.02 });
    const matGlow = makeMat('mat_shrine_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vermilion_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shrine_plaster) matByName.mat_shrine_plaster.color.set(p.plaster);
        if (matByName.mat_shrine_vermilion) matByName.mat_shrine_vermilion.color.set(p.vermilion);
        if (matByName.mat_shrine_timber) matByName.mat_shrine_timber.color.set(p.timber);
        if (matByName.mat_shrine_roof) matByName.mat_shrine_roof.color.set(p.roof);
        if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
        if (matByName.mat_shrine_foliage) matByName.mat_shrine_foliage.color.set(p.foliage);
        if (matByName.mat_shrine_glow) {
            matByName.mat_shrine_glow.color.set(g);
            setDayEmissive(matByName.mat_shrine_glow, g, 0.22);
            setNightEmissive(matByName.mat_shrine_glow, g, 1.45);
        }
    });

    // 1. Stepped Stone Foundation Plinth
    const plinthLower = markNamedPart(makeMesh('shrine_plinth_lower', makeRoundedBox(L.plinthW, L.plinthLowerH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinthLower.position.set(0, L.plinthLowerH * 0.5, 0);
    animGroup.add(plinthLower);

    const upperPlinthW = L.verandaW + 0.24 * S;
    const upperPlinthD = L.verandaD + 0.22 * S;
    const upperPlinthBaseY = L.plinthLowerH - 0.02 * S;
    const plinthUpper = makeMesh('shrine_plinth_upper', makeRoundedBox(upperPlinthW, L.plinthUpperH, upperPlinthD, 0.06 * S, 2, 2.45), matStone);
    plinthUpper.position.set(0, upperPlinthBaseY + L.plinthUpperH * 0.5, -0.14 * S);
    animGroup.add(plinthUpper);

    // 2. Raised Wooden Veranda (Engawa) & Stone Steps
    const verandaBaseY = upperPlinthBaseY + L.plinthUpperH - 0.02 * S;
    const verandaZ = -0.14 * S;
    const verandaDeck = markNamedPart(makeMesh('shrine_veranda_deck', makeRoundedBox(L.verandaW, L.verandaH, L.verandaD, 0.04 * S, 2, 2.5), matTimber));
    verandaDeck.position.set(0, verandaBaseY + L.verandaH * 0.5, verandaZ);
    animGroup.add(verandaDeck);

    const verandaTopY = verandaBaseY + L.verandaH;
    const verandaFrontZ = verandaZ + L.verandaD * 0.5;
    const verandaBackZ = verandaZ - L.verandaD * 0.5;

    const stepW = 1.46 * S;
    for (let si = 0; si < 3; si++) {
        const sH = 0.14 * S;
        const sD = 0.28 * S;
        const sY = L.plinthLowerH - 0.01 * S + (2 - si) * 0.13 * S + sH * 0.5;
        const sZ = verandaFrontZ + 0.12 * S + si * 0.26 * S;
        const stepMesh = makeMesh(`shrine_front_step_${si + 1}`, makeRoundedBox(stepW + si * 0.08 * S, sH, sD, 0.03 * S, 2, 2.5), matStone);
        stepMesh.position.set(0, sY, sZ);
        animGroup.add(stepMesh);
    }

    // 3. Vermilion Balustrade (Koran) with Brass Giboshi Finials
    const giboshiGeo = makeLatheProfile([
        [0, 0],
        [L.rGiboshi * 0.72, 0],
        [L.rGiboshi * 0.72, 0.03 * S],
        [L.rGiboshi * 0.56, 0.05 * S],
        [L.rGiboshi, 0.095 * S],
        [L.rGiboshi * 0.82, 0.145 * S],
        [L.rGiboshi * 0.26, 0.185 * S],
        [0, 0.20 * S]
    ], 12);
    const railH = 0.46 * S;
    const railX = L.verandaW * 0.5 - 0.10 * S;
    const railFrontZ = verandaFrontZ - 0.10 * S;
    const railBackZ = verandaBackZ + 0.10 * S;
    const postGeoRail = makeRoundedBox(0.11 * S, railH + 0.04 * S, 0.11 * S, 0.02 * S, 1, 2.5);

    const railPostCoords = [
        [-railX, railFrontZ], [railX, railFrontZ],
        [-railX, railBackZ], [railX, railBackZ],
        [-railX, verandaZ], [railX, verandaZ],
        [0, railBackZ],
        [-0.86 * S, railFrontZ], [0.86 * S, railFrontZ]
    ];
    for (const [pi, [px, pz]] of railPostCoords.entries()) {
        const post = makeMesh(`balustrade_post_${pi + 1}`, postGeoRail, matVermilion);
        post.position.set(px, verandaTopY + railH * 0.5 - 0.02 * S, pz);
        animGroup.add(post);
        if (pi < 4 || pi >= 7) {
            const cap = makeMesh(`balustrade_giboshi_${pi + 1}`, giboshiGeo, matBrass);
            cap.position.set(px, verandaTopY + railH - 0.01 * S, pz);
            animGroup.add(cap);
        }
    }
    postGeoRail.dispose();
    giboshiGeo.dispose();

    const sideRailLen = railFrontZ - railBackZ;
    for (const [si, sx] of [-railX, railX].entries()) {
        for (const [ti, ryOff] of [0.22 * S, 0.41 * S].entries()) {
            const sr = makeMesh(`balustrade_side_rail_${si}_${ti}`, makeRoundedBox(0.075 * S, 0.065 * S, sideRailLen, 0.016 * S, 1, 2.5), matVermilion);
            sr.position.set(sx, verandaTopY + ryOff, (railFrontZ + railBackZ) * 0.5);
            animGroup.add(sr);
        }
    }
    for (const [ti, ryOff] of [0.22 * S, 0.41 * S].entries()) {
        const br = makeMesh(`balustrade_back_rail_${ti}`, makeRoundedBox(railX * 2, 0.065 * S, 0.075 * S, 0.016 * S, 1, 2.5), matVermilion);
        br.position.set(0, verandaTopY + ryOff, railBackZ);
        animGroup.add(br);
    }
    const frontRailSpan = railX - 0.86 * S;
    if (frontRailSpan > 0.14 * S) {
        for (const [si, sgn] of [-1, 1].entries()) {
            for (const [ti, ryOff] of [0.22 * S, 0.41 * S].entries()) {
                const fr = makeMesh(`balustrade_front_rail_${si}_${ti}`, makeRoundedBox(frontRailSpan, 0.065 * S, 0.075 * S, 0.016 * S, 1, 2.5), matVermilion);
                fr.position.set(sgn * (0.86 * S + frontRailSpan * 0.5), verandaTopY + ryOff, railFrontZ);
                animGroup.add(fr);
            }
        }
    }

    // 4. Main Sanctuary Hall (Tapered Plaster Walls, Timber Dado & Vermilion Columns)
    const hallZ = -0.24 * S;
    const wallBaseY = verandaTopY - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('shrine_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, hallZ);
    animGroup.add(wallMesh);

    const dadoMesh = makeMesh('shrine_timber_dado', makeRoundedBox(L.wallW + 0.06 * S, 0.36 * S, L.wallD + 0.06 * S, 0.04 * S, 2, 2.5), matTimber);
    dadoMesh.position.set(0, wallBaseY + 0.18 * S, hallZ);
    animGroup.add(dadoMesh);

    const nageshiTop = makeMesh('shrine_nageshi_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.08 * S, 0.15 * S, L.wallD + 0.08 * S, 0.03 * S, 1, 2.5)), matVermilion);
    nageshiTop.position.set(0, wallBaseY + L.wallH - 0.24 * S, hallZ);
    animGroup.add(nageshiTop);

    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.04 * S, 0.20 * S, 0.04 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const col = makeMesh(`shrine_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matVermilion);
            col.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, hallZ + sz * (L.wallD * 0.48));
            animGroup.add(col);
        }
    }
    colGeo.dispose();

    // 5. Recessed Front Sanctuary Doors, Offering Box (Saisen-bako), Suzu Bell & Shimenawa
    const wallFrontZ = hallZ + L.wallD * 0.5;
    const doorFrame = markNamedPart(makeMesh('shrine_sanctuary_door', makeRecessedPanel(1.36 * S, 1.66 * S, 0.26 * S, 0.11 * S, 0.19 * S, 0.02 * S), matVermilion));
    doorFrame.position.set(0, wallBaseY + 0.85 * S, wallFrontZ + 0.05 * S);
    animGroup.add(doorFrame);

    const doorGlow = makeMesh('shrine_door_shoji_glow', makeRoundedBox(1.06 * S, 1.38 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    doorGlow.position.set(0, wallBaseY + 0.85 * S, wallFrontZ + 0.05 * S);
    animGroup.add(doorGlow);

    const muntinV = makeMesh('shrine_door_muntin_v', makeRoundedBox(0.06 * S, 1.40 * S, 0.05 * S, 0.01 * S, 1, 2.5), matTimber);
    muntinV.position.set(0, wallBaseY + 0.85 * S, wallFrontZ + 0.08 * S);
    animGroup.add(muntinV);
    for (const [mi, my] of [0.52 * S, 0.96 * S, 1.28 * S].entries()) {
        const mh = makeMesh(`shrine_door_muntin_h_${mi + 1}`, makeRoundedBox(1.08 * S, 0.045 * S, 0.045 * S, 0.01 * S, 1, 2.5), matTimber);
        mh.position.set(0, wallBaseY + my, wallFrontZ + 0.08 * S);
        animGroup.add(mh);
    }

    // Saisen-bako Offering Box
    const saisenBody = markNamedPart(makeMesh('shrine_saisen_box', makeRoundedBox(0.84 * S, 0.44 * S, 0.46 * S, 0.03 * S, 2, 2.5), matTimber));
    saisenBody.position.set(0, verandaTopY + 0.21 * S, wallFrontZ + 0.40 * S);
    animGroup.add(saisenBody);
    for (let bi = -1; bi <= 1; bi++) {
        const slat = makeMesh(`saisen_slat_${bi + 2}`, makeRoundedBox(0.76 * S, 0.035 * S, 0.055 * S, 0.008 * S, 1, 2.5), matTimber);
        slat.position.set(0, verandaTopY + 0.43 * S, wallFrontZ + 0.40 * S + bi * 0.11 * S);
        animGroup.add(slat);
    }

    // Braided Shimenawa Rope & White Paper Shide
    const shimY = wallBaseY + 1.82 * S;
    const shimZ = wallFrontZ + 0.24 * S;
    const shimenawaGeo = makeTaperedTube([
        [-0.86 * S, shimY + 0.06 * S, shimZ - 0.04 * S],
        [-0.42 * S, shimY - 0.05 * S, shimZ + 0.03 * S],
        [0, shimY - 0.09 * S, shimZ + 0.06 * S],
        [0.42 * S, shimY - 0.05 * S, shimZ + 0.03 * S],
        [0.86 * S, shimY + 0.06 * S, shimZ - 0.04 * S]
    ], [0.038 * S, 0.072 * S, 0.092 * S, 0.072 * S, 0.038 * S], 18, 10);
    const shimenawa = markNamedPart(makeMesh('shrine_shimenawa_rope', shimenawaGeo, matRope));
    animGroup.add(shimenawa);

    const shidePts = [
        [-0.035 * S, 0.02 * S], [0.035 * S, 0.02 * S],
        [0.055 * S, -0.07 * S], [0.005 * S, -0.09 * S],
        [0.050 * S, -0.17 * S], [0.005 * S, -0.22 * S],
        [-0.040 * S, -0.16 * S], [0.005 * S, -0.12 * S],
        [-0.045 * S, -0.06 * S]
    ];
    const shideGeo = makeBeveledExtrude(shidePts, 0.018 * S, 0.004 * S, { axis: 'z' });
    for (const [si, [sx, syOff]] of [[-0.44 * S, -0.05 * S], [0, -0.09 * S], [0.44 * S, -0.05 * S]].entries()) {
        const shide = makeMesh(`shrine_shide_${si + 1}`, shideGeo, matPaper);
        shide.position.set(sx, shimY + syOff - 0.04 * S, shimZ + 0.06 * S);
        animGroup.add(shide);
    }
    shideGeo.dispose();

    // Hanging Brass Suzu Bell & Bell Rope
    const bellY = wallBaseY + 1.56 * S;
    const bellZ = wallFrontZ + 0.42 * S;
    const suzuBell = makeMesh('shrine_suzu_bell', makeSmoothBlob(L.rBell, { wSeg: 12, hSeg: 10, amp: 0.04, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0 }), matBrass);
    suzuBell.position.set(0, bellY, bellZ);
    animGroup.add(suzuBell);
    makeStrutBetween('suzu_hang_rod', [0, wallBaseY + 1.98 * S, bellZ], [0, bellY + 0.06 * S, bellZ], 0.022 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
    const bellRope = makeMesh('shrine_suzu_rope', makeTaperedTube([
        [0, bellY - 0.06 * S, bellZ],
        [0, bellY - 0.36 * S, bellZ + 0.02 * S],
        [0, bellY - 0.68 * S, bellZ + 0.04 * S],
        [0, verandaTopY + 0.56 * S, bellZ + 0.02 * S]
    ], [L.rRope * 0.7, L.rRope, L.rRope * 1.15, L.rRope * 0.65], 12, 8), matRope);
    animGroup.add(bellRope);

    // 6. Side & Rear Shoji Windows (4-View Polish, Taper-Aligned)
    const winFrameGeo = makeRecessedPanel(0.92 * S, 0.84 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlowGeo = makeRoundedBox(0.70 * S, 0.64 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(1.04 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.32 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const sideWinSpecs = [
        [1, L.wallW * 0.5 * taperAtWin + 0.02 * S, hallZ, Math.PI * 0.5, -slopeX],
        [2, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), hallZ, -Math.PI * 0.5, -slopeX],
        [3, 0, hallZ - (L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ]
    ];
    for (const [wi, wx, wz, ry, tilt] of sideWinSpecs) {
        const wf = makeMesh(`shrine_win_frame_${wi}`, winFrameGeo, matVermilion);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`shrine_win_glow_${wi}`, winGlowGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`shrine_win_sill_${wi}`, winSillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.42 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlowGeo.dispose();
    winSillGeo.dispose();

    // 7. Sweeping Flared Roof, Gables, Porch Canopy & Chigi/Katsuogi Structure Knob
    const roofBaseY = wallBaseY + L.wallH - 0.08 * S;
    const mainRoof = markNamedPart(makeMesh('shrine_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    mainRoof.position.set(0, roofBaseY, hallZ);
    animGroup.add(mainRoof);

    const ridgeBeam = markNamedPart(makeMesh('shrine_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matRoof));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.08 * S, hallZ);
    animGroup.add(ridgeBeam);

    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`shrine_ridge_cap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.28 * S, 0.30 * S, 0.03 * S, 2, 2.5), matBrass);
        cap.position.set(sgn * (L.roofW * 0.5 + 0.06 * S), roofBaseY + L.pitchH + 0.09 * S, hallZ);
        animGroup.add(cap);
    }

    // Watertight Gable Walls matched to evalFlaredRoofY(..., 'x')
    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gb = makeMesh(`shrine_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        gb.position.set(sgn * (L.wallW * 0.45), roofBaseY, hallZ);
        animGroup.add(gb);
    }
    gableGeo.dispose();

    // Front Porch Canopy (Kohai) & Supporting Pillars
    const porchPostZ = verandaFrontZ - 0.16 * S;
    const porchPostX = 0.96 * S;
    const porchRoofY = wallBaseY + 2.02 * S;
    const porchRoof = markNamedPart(makeMesh('shrine_porch_canopy', makeRoundedBox(L.porchW, 0.15 * S, L.porchD, 0.04 * S, 2, 2.4), matRoof));
    porchRoof.position.set(0, porchRoofY, wallFrontZ + 0.48 * S);
    porchRoof.rotation.x = 0.24;
    animGroup.add(porchRoof);

    const porchPostH = porchRoofY - verandaTopY + 0.06 * S;
    for (const sgn of [-1, 1]) {
        const pp = makeMesh(`shrine_porch_pillar_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.16 * S, porchPostH, 0.16 * S, 0.03 * S, 2, 2.5), matVermilion);
        pp.position.set(sgn * porchPostX, verandaTopY + porchPostH * 0.5 - 0.02 * S, porchPostZ);
        animGroup.add(pp);
        makeStrutBetween(`porch_eave_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * porchPostX, verandaTopY + porchPostH - 0.42 * S, wallFrontZ],
            [sgn * porchPostX, verandaTopY + porchPostH - 0.12 * S, porchPostZ],
            0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    // Front Emblem Plaque + 512px Civilization Motif Decal (East Asian Wadang)
    const plaqueBoard = markNamedPart(makeMesh('shrine_emblem_plaque', makeRoundedBox(0.68 * S, 0.56 * S, 0.10 * S, 0.02 * S, 2, 2.5), matTimber));
    plaqueBoard.position.set(0, porchRoofY + 0.14 * S, wallFrontZ + 0.96 * S);
    animGroup.add(plaqueBoard);

    const wadangMat = makeCanvasDecal('mat_shrine_wadang_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: '#2B221D', primaryColor: '#E6B84C', accentColor: pal.vermilion });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('shrine_wadang_crest', plaqueBoard, wadangMat, [0.46 * S, 0.46 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Structure Knob: roofStyle ('shinmei_chigi' vs 'nagare_clean')
    const ridgeTopY = roofBaseY + L.pitchH + 0.16 * S;
    if (roofStyle === 'shinmei_chigi') {
        const chigiGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 1.05 * S, 0.16 * S, 0.02 * S, 2, 2.5));
        const chigiTipGeo = makeRoundedBox(0.13 * S, 0.18 * S, 0.18 * S, 0.02 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const chigi = makeMesh(`shrine_chigi_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, chigiGeo, matTimber);
                chigi.position.set(sx * (L.roofW * 0.36), ridgeTopY + 0.16 * S, hallZ + sz * 0.05 * S);
                chigi.rotation.x = sz * 0.56;
                animGroup.add(chigi);

                const tip = makeMesh(`shrine_chigi_tip_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, chigiTipGeo, matBrass);
                tip.position.set(sx * (L.roofW * 0.36), ridgeTopY + 0.52 * S, hallZ + sz * 0.30 * S);
                tip.rotation.x = sz * 0.56;
                animGroup.add(tip);
            }
        }
        chigiGeo.dispose();
        chigiTipGeo.dispose();

        const katsuogiGeo = makeLatheProfile([
            [0, -0.34 * S], [0.095 * S, -0.34 * S],
            [0.125 * S, -0.18 * S], [0.132 * S, 0],
            [0.125 * S, 0.18 * S], [0.095 * S, 0.34 * S], [0, 0.34 * S]
        ], 12);
        for (const [ki, kx] of [-0.92 * S, 0, 0.92 * S].entries()) {
            const katsu = makeMesh(`shrine_katsuogi_${ki + 1}`, katsuogiGeo, matTimber);
            katsu.position.set(kx, ridgeTopY + 0.14 * S, hallZ);
            katsu.rotation.x = Math.PI * 0.5;
            animGroup.add(katsu);
            const band = makeMesh(`shrine_katsuogi_band_${ki + 1}`, makeRoundedBox(0.28 * S, 0.28 * S, 0.08 * S, 0.04 * S, 1, 2.5), matBrass);
            band.position.set(kx, ridgeTopY + 0.14 * S, hallZ);
            animGroup.add(band);
        }
        katsuogiGeo.dispose();
    } else {
        const finialBase = makeMesh('shrine_nagare_finial', makeLatheProfile([
            [0, 0], [0.18 * S, 0], [0.14 * S, 0.12 * S], [0.20 * S, 0.24 * S],
            [0.12 * S, 0.38 * S], [0.04 * S, 0.52 * S], [0, 0.58 * S]
        ], 12), matBrass);
        finialBase.position.set(0, ridgeTopY + 0.02 * S, hallZ);
        animGroup.add(finialBase);
    }

    // 8. Hero Asymmetric Diorama Accents (Clamped Strictly Inside Plinth Bounds)
    const plinthHalfW = L.plinthW * 0.5;
    const plinthHalfD = L.plinthD * 0.5;

    // Permanent back-left mossy garden boulders for 4-view diorama charm
    const rockGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 17 });
    const backRock = makeMesh('shrine_garden_rock', rockGeo, matStone);
    backRock.position.set(plinthHalfW - 0.42 * S, L.plinthLowerH + 0.12 * S, -(plinthHalfD - 0.44 * S));
    animGroup.add(backRock);
    rockGeo.dispose();

    if (hasLanternAndEma) {
        // Right Front Corner: Sculpted Stone Lantern (Ishidoro)
        const lx = -(plinthHalfW - 0.44 * S);
        const lz = plinthHalfD - 0.46 * S;
        const lBaseY = L.plinthLowerH - 0.02 * S;
        const lanternBase = markNamedPart(makeMesh('shrine_toro_base', makeRoundedBox(0.54 * S, 0.16 * S, 0.54 * S, 0.04 * S, 2, 2.5), matStone));
        lanternBase.position.set(lx, lBaseY + 0.08 * S, lz);
        const lanternPost = makeMesh('shrine_toro_pillar', makeLatheProfile([
            [0, 0], [0.15 * S, 0], [0.11 * S, 0.16 * S], [0.10 * S, 0.52 * S], [0.16 * S, 0.64 * S], [0, 0.64 * S]
        ], 10), matStone);
        lanternPost.position.set(lx, lBaseY + 0.14 * S, lz);
        const lanternChamber = makeMesh('shrine_toro_firebox', makeRoundedBox(0.36 * S, 0.34 * S, 0.36 * S, 0.03 * S, 2, 2.5), matStone);
        lanternChamber.position.set(lx, lBaseY + 0.94 * S, lz);
        const lanternCore = makeMesh('shrine_toro_glow', makeRoundedBox(0.24 * S, 0.22 * S, 0.39 * S, 0.02 * S, 1, 2.5), matGlow, false);
        lanternCore.position.set(lx, lBaseY + 0.94 * S, lz);
        const lanternCoreSide = makeMesh('shrine_toro_glow_side', makeRoundedBox(0.39 * S, 0.22 * S, 0.24 * S, 0.02 * S, 1, 2.5), matGlow, false);
        lanternCoreSide.position.set(lx, lBaseY + 0.94 * S, lz);
        const lanternRoof = makeMesh('shrine_toro_roof', makeFlaredRoof(0.64 * S, 0.28 * S, 0.64 * S, 0.08 * S, 0.04 * S, { ridgeAxis: 'x' }), matStone);
        lanternRoof.position.set(lx, lBaseY + 1.09 * S, lz);
        const lanternJewel = makeMesh('shrine_toro_finial', makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 8, amp: 0.05, scaleY: 1.35 }), matStone);
        lanternJewel.position.set(lx, lBaseY + 1.40 * S, lz);
        animGroup.add(lanternBase, lanternPost, lanternChamber, lanternCore, lanternCoreSide, lanternRoof, lanternJewel);

        // Left Front Corner: Ema Wooden Prayer Plaque Stand + Stylized Sakura/Pine Shrub
        const ex = plinthHalfW - 0.56 * S;
        const ez = plinthHalfD - 0.52 * S;
        const emaPostH = 0.96 * S;
        for (const [epi, edx] of [-0.30 * S, 0.30 * S].entries()) {
            const ep = makeMesh(`shrine_ema_post_${epi + 1}`, makeRoundedBox(0.08 * S, emaPostH, 0.08 * S, 0.015 * S, 1, 2.5), matTimber);
            ep.position.set(ex + edx, lBaseY + emaPostH * 0.5, ez);
            animGroup.add(ep);
        }
        const emaRail = makeMesh('shrine_ema_rail', makeRoundedBox(0.66 * S, 0.06 * S, 0.06 * S, 0.012 * S, 1, 2.5), matTimber);
        emaRail.position.set(ex, lBaseY + 0.72 * S, ez);
        const emaRoof = markNamedPart(makeMesh('shrine_ema_roof', makeRoundedBox(0.84 * S, 0.09 * S, 0.34 * S, 0.02 * S, 2, 2.5), matRoof));
        emaRoof.position.set(ex, lBaseY + emaPostH + 0.03 * S, ez);
        animGroup.add(emaRail, emaRoof);

        const emaPlaqueGeo = makeRoundedBox(0.14 * S, 0.16 * S, 0.035 * S, 0.008 * S, 1, 2.5);
        for (const [qi, qdx] of [-0.18 * S, 0, 0.18 * S].entries()) {
            const plaque = makeMesh(`shrine_ema_plaque_${qi + 1}`, emaPlaqueGeo, matPaper);
            plaque.position.set(ex + qdx, lBaseY + 0.56 * S, ez + 0.02 * S);
            plaque.rotation.z = (rand() - 0.5) * 0.12;
            animGroup.add(plaque);
            makeStrutBetween(`shrine_ema_cord_${qi + 1}`,
                [ex + qdx, lBaseY + 0.72 * S, ez + 0.01 * S],
                [ex + qdx, lBaseY + 0.63 * S, ez + 0.02 * S],
                0.008 * S, matVermilion, { parent: animGroup, embed: 0.01 * S });
        }
        emaPlaqueGeo.dispose();

        // Cloud-Puff Vinyl Shrub tucked near left side of plinth
        const sx = plinthHalfW - 0.36 * S;
        const sz = 0.75 * S;
        const shrubOffsets = [
            [0, 0.24 * S, 0, 0.28 * S],
            [-0.14 * S, 0.36 * S, -0.08 * S, 0.22 * S],
            [0.10 * S, 0.30 * S, 0.12 * S, 0.20 * S]
        ];
        for (const [bi, [ox, oy, oz, rB]] of shrubOffsets.entries()) {
            const puff = makeMesh(`shrine_shrub_puff_${bi + 1}`, makeSmoothBlob(rB, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.15, scaleY: 0.88, scaleZ: 1.1, seed: 31 + bi }), matFoliage);
            puff.position.set(sx + ox, L.plinthLowerH + oy - 0.04 * S, sz + oz);
            animGroup.add(puff);
        }
    }

    // 9. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthLowerH, plinthHalfD - 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, ridgeTopY + 0.22 * S, hallZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, porchRoofY + 0.14 * S, wallFrontZ + 1.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthLower, { name: 'col_shrine_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallMesh, { name: 'col_shrine_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(mainRoof, { name: 'col_shrine_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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