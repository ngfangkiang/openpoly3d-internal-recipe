// Asset: medieval_castle_drawbridge | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Vinyl-chibi medieval stone castle gatehouse with articulated drawbridge, moat plinth, twin asymmetric turrets & portcullis.
// Rig: static_diorama + autonomous drawbridge_pivot, portcullis_pivot, and skinned pennant flag.

export const meta = {
    id: 'medieval_castle_drawbridge',
    name: 'Medieval Castle Drawbridge',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'articulated_drawbridge', 'night_windows', 'equippable_sockets'],
    sceneTags: ['castle', 'drawbridge', 'gatehouse', 'medieval', 'fortress', 'bridge', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_slate', options: ['royal_slate', 'crimson_keep', 'emerald_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bridgeLength: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.4, step: 0.3 },
        towerHeight: { type: 'number', group: 'proportion', default: 4.6, min: 3.8, max: 5.4, step: 0.4 },
        hasPortcullisAndFlags: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.1, min: 0, max: 1, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Royal Slate Gatehouse',
            values: { colorway: 'royal_slate', accentColor: '', bridgeLength: 2.8, towerHeight: 4.6, hasPortcullisAndFlags: true, openAmount: 0.1, nightMode: false }
        },
        compact_min: {
            label: 'Outpost Watchgate',
            values: { colorway: 'royal_slate', accentColor: '', bridgeLength: 2.2, towerHeight: 3.8, hasPortcullisAndFlags: false, openAmount: 0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Citadel Keep',
            values: { colorway: 'crimson_keep', accentColor: '', bridgeLength: 3.4, towerHeight: 5.4, hasPortcullisAndFlags: true, openAmount: 0.25, nightMode: false }
        },
        night_or_state: {
            label: 'Torchlit Siege Night',
            values: { colorway: 'emerald_bastion', accentColor: '#FF9E2C', bridgeLength: 2.8, towerHeight: 5.0, hasPortcullisAndFlags: true, openAmount: 0.82, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Bare Barbican',
            values: { colorway: 'crimson_keep', accentColor: '#FF9E2C', bridgeLength: 3.1, towerHeight: 4.2, hasPortcullisAndFlags: false, openAmount: 0, nightMode: false }
        }
    },
    relatedAssets: ['golden_medieval_tavern', 'stylized_treasure_chest', 'golden_vinyl_ranger', 'golden_armored_steed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeVfxAlphaGradient, registerMaterialEffect, registerStyleUpdater,
        mountPivotAtLocal, makeOffsetGroup, makeBonePivot, bindAutoSkinByAxis,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_slate', 'crimson_guild', 'crimson_keep', 'emerald_bastion'], 'royal_slate');
    const resolvedColorway = colorway === 'crimson_guild' ? 'crimson_keep' : colorway;
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bridgeLength = clamp(options.bridgeLength, 2.2, 3.4, 2.8);
    const towerHeight = clamp(options.towerHeight, 3.8, 5.4, 4.6);
    const hasPortcullisAndFlags = options.hasPortcullisAndFlags !== undefined ? Boolean(options.hasPortcullisAndFlags) : true;
    const openAmount = clamp(options.openAmount, 0, 1, 0.1);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({
        colorway: resolvedColorway,
        accentColor,
        bridgeLength,
        towerHeight,
        hasPortcullisAndFlags,
        openAmount,
        nightMode
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway: resolvedColorway
    });

    const PALETTES = {
        royal_slate: {
            stone: '#7D8591', stoneDark: '#5A616C', plaster: '#EDE3D2',
            timber: '#7A502C', woodDeck: '#9C6B3F', roof: '#34537A',
            banner: '#2F6FD6', water: '#3C98C8', glow: '#FF9E2C'
        },
        crimson_keep: {
            stone: '#83807E', stoneDark: '#5E5A58', plaster: '#F0E6D8',
            timber: '#684123', woodDeck: '#926037', roof: '#8E323C',
            banner: '#C93B4B', water: '#388FB8', glow: '#FF9E2C'
        },
        emerald_bastion: {
            stone: '#76827D', stoneDark: '#535F5B', plaster: '#E8E4D5',
            timber: '#654527', woodDeck: '#8D6239', roof: '#2D674A',
            banner: '#3B8C5A', water: '#3296A8', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[resolvedColorway] || PALETTES.royal_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gateW = 5.4;
    const gateD = 2.25;
    const towerW = 1.62;
    const towerD = 1.72;
    const plinthH = 0.28;
    const moatWallH = 0.56;
    const deckY = plinthH + moatWallH;
    const plinthD = gateD + bridgeLength + 1.32;
    const gateZ = -plinthD * 0.5 + 0.44 + gateD * 0.5;
    const gateFrontZ = gateZ + gateD * 0.5;
    const gateBackZ = gateZ - gateD * 0.5;
    const hingeZ = gateFrontZ + 0.05;
    const landingD = 0.72;
    const landingZ = hingeZ + bridgeLength + landingD * 0.36;
    const centerSpanW = gateW - towerW * 1.42;
    const bridgeHouseH = Math.min(towerHeight * 0.72, 3.35);
    const archW = 1.86;
    const archH = 2.02;

    const L = strictLayout({
        plinthW: gateW + 1.15,
        plinthH,
        plinthD,
        moatWallH,
        deckY,
        gateW,
        gateD,
        gateZ,
        gateFrontZ,
        gateBackZ,
        towerW,
        towerD,
        towerH: towerHeight,
        towerX: gateW * 0.5 - towerW * 0.46,
        centerSpanW,
        bridgeHouseH,
        archW,
        archH,
        hingeZ,
        bridgeLen: bridgeLength,
        bridgeW: archW - 0.14,
        bridgeThick: 0.14,
        landingD,
        landingZ,
        rTowerRoof: towerW * 0.74,
        roofConeH: 1.75,
        hoardingH: 0.86,
        pitchH: 0.96,
        roofThick: 0.13,
        roofSag: 0.08,
        chainX: (archW - 0.14) * 0.46,
        chainWallY: deckY + archH + 0.58,
        openAngleRad: -openAmount * 1.42,
        rightDeckY: deckY + towerHeight * 0.88 + 0.14,
        leftDeckY: deckY + towerHeight + 0.14
    });

    const matStone = makeMat('mat_castle_stone', 'stone_mineral', {
        color: pal.stone, roughness: roleProfile.roughnessLadder.primary || 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_castle_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matPlaster = makeMat('mat_castle_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.84, metalness: 0.02
    });
    const matTimber = makeMat('mat_castle_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02
    });
    const matWoodDeck = makeMat('mat_castle_deck', 'wood_natural', {
        color: pal.woodDeck, roughness: 0.70, metalness: 0.02, weathering: 'subtle'
    });
    const matRoof = makeMat('mat_castle_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.58, metalness: 0.06, microKind: 'roof_tiles'
    });
    const matBanner = makeMat('mat_castle_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matIron = makeMat('mat_castle_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_castle_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGrass = makeMat('mat_castle_grass', 'primary_surface', {
        color: '#56A846', roughness: 0.84, metalness: 0.02
    });
    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 128, wrap: 'repeat', seed: 19, colorRamp: ['#226B96', '#3C98C8', '#6EC5EA', '#C4F1FF']
    });
    const matWater = makeMat('mat_castle_moat_water', 'glass_clear', {
        color: pal.water, map: causticsTex, roughness: 0.14, metalness: 0.12,
        transparent: true, opacity: 0.88, depthWrite: false
    });
    registerMaterialEffect(matWater, { scrollUV: [0.035, 0.02] });

    const matGlow = makeMat('mat_castle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_castle_stone) matByName.mat_castle_stone.color.set(p.stone);
        if (matByName.mat_castle_stone_dark) matByName.mat_castle_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_castle_plaster) matByName.mat_castle_plaster.color.set(p.plaster);
        if (matByName.mat_castle_timber) matByName.mat_castle_timber.color.set(p.timber);
        if (matByName.mat_castle_deck) matByName.mat_castle_deck.color.set(p.woodDeck);
        if (matByName.mat_castle_roof) matByName.mat_castle_roof.color.set(p.roof);
        if (matByName.mat_castle_banner) matByName.mat_castle_banner.color.set(p.banner);
        if (matByName.mat_castle_moat_water) matByName.mat_castle_moat_water.color.set(p.water);
        if (matByName.mat_castle_glow) {
            matByName.mat_castle_glow.color.set(g);
            setDayEmissive(matByName.mat_castle_glow, g, 0.22);
            setNightEmissive(matByName.mat_castle_glow, g, 1.55);
        }
    });

    // 1. Miniature Diorama Plinth, Moat Channel & Front Landing Abutment
    const plinth = markNamedPart(makeMesh(
        'castle_moat_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10, 2, 2.4),
        matStoneDark
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const gateFoundation = markNamedPart(makeMesh(
        'gatehouse_foundation',
        makeRoundedBox(L.gateW + 0.36, L.moatWallH + 0.04, L.gateD + 0.28, 0.07, 2, 2.45),
        matStoneDark
    ));
    gateFoundation.position.set(0, L.plinthH + L.moatWallH * 0.5 - 0.02, L.gateZ);
    animGroup.add(gateFoundation);

    const landingPier = markNamedPart(makeMesh(
        'front_landing_pier',
        makeRoundedBox(L.archW + 0.96, L.moatWallH + 0.02, L.landingD, 0.06, 2, 2.45),
        matStoneDark
    ));
    landingPier.position.set(0, L.plinthH + L.moatWallH * 0.5 - 0.01, L.landingZ);
    animGroup.add(landingPier);

    const landingCap = makeMesh(
        'front_landing_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.archW + 1.06, 0.12, L.landingD + 0.08, 0.03, 2, 2.5)),
        matStone
    );
    landingCap.position.set(0, L.deckY - 0.04, L.landingZ);
    animGroup.add(landingCap);

    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.52, 0.24, 0.04, 2, 2.5, 0.88));
    for (const sgn of [-1, 1]) {
        const bol = makeMesh(`landing_bollard_${sgn > 0 ? 'l' : 'r'}`, bollardGeo, matStone);
        bol.position.set(sgn * (L.archW * 0.5 + 0.30), L.deckY + 0.22, L.landingZ + 0.06);
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    const moatZStart = L.gateFrontZ + 0.08;
    const moatZEnd = L.landingZ - L.landingD * 0.5 + 0.04;
    const moatDepth = Math.max(0.6, moatZEnd - moatZStart);
    const moatCenterZ = (moatZStart + moatZEnd) * 0.5;
    const moatWater = markNamedPart(makeMesh(
        'moat_water_surface',
        makeRoundedBox(L.plinthW - 0.42, 0.16, moatDepth, 0.03, 1, 2.5),
        matWater,
        false
    ));
    moatWater.position.set(0, L.plinthH + 0.16, moatCenterZ);
    animGroup.add(moatWater);

    const sideBankGeo = makeRoundedBox(0.32, 0.36, moatDepth + 0.18, 0.05, 2, 2.45);
    for (const sgn of [-1, 1]) {
        const bank = makeMesh(`moat_bank_${sgn > 0 ? 'l' : 'r'}`, sideBankGeo, matStoneDark);
        bank.position.set(sgn * (L.plinthW * 0.5 - 0.24), L.plinthH + 0.16, moatCenterZ);
        animGroup.add(bank);
    }
    sideBankGeo.dispose();

    // 2. Twin Asymmetric Bastion Towers
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.34, 0.22, 0.03, 1, 2.5));
    const slitFrameGeo = makeRecessedPanel(0.34, 0.72, 0.14, 0.06, 0.08, 0.015);
    const slitGlowGeo = makeRoundedBox(0.18, 0.54, 0.04, 0.01, 1, 2.6);
    const buttressGeo = makeRoundedBox(0.34, 1.45, 0.38, 0.04, 2, 2.45, 0.76);

    for (const [ti, sgn, isLeft, tH] of [
        [0, 1, true, L.towerH],
        [1, -1, false, L.towerH * 0.88]
    ]) {
        const tag = isLeft ? 'l' : 'r';
        const tx = sgn * L.towerX;
        const tz = L.gateZ + 0.10;

        const basePlinth = makeMesh(
            `tower_${tag}_plinth`,
            makeRoundedBox(L.towerW + 0.22, 0.68, L.towerD + 0.22, 0.06, 2, 2.45, 0.92),
            matStoneDark
        );
        basePlinth.position.set(tx, L.deckY + 0.32, tz);
        animGroup.add(basePlinth);

        const shaft = markNamedPart(makeMesh(
            `tower_${tag}_shaft`,
            makeRoundedBox(L.towerW, tH, L.towerD, 0.09, 2, 2.45, 0.90),
            matStone
        ));
        shaft.position.set(tx, L.deckY + tH * 0.5 - 0.02, tz);
        animGroup.add(shaft);

        const crown = markNamedPart(makeMesh(
            `tower_${tag}_crown`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.22, 0.30, L.towerD + 0.22, 0.05, 2, 2.5)),
            matStoneDark
        ));
        crown.position.set(tx, L.deckY + tH + 0.06, tz);
        animGroup.add(crown);

        const crownTopY = L.deckY + tH + 0.21;
        const halfCW = (L.towerW + 0.18) * 0.5 - 0.14;
        const halfCD = (L.towerD + 0.18) * 0.5 - 0.14;
        for (const [mi, mx, mz, ry] of [
            [1, -halfCW * 0.62, halfCD, 0], [2, halfCW * 0.62, halfCD, 0],
            [3, -halfCW * 0.62, -halfCD, 0], [4, halfCW * 0.62, -halfCD, 0],
            [5, halfCW, -halfCD * 0.52, Math.PI * 0.5], [6, halfCW, halfCD * 0.52, Math.PI * 0.5],
            [7, -halfCW, -halfCD * 0.52, Math.PI * 0.5], [8, -halfCW, halfCD * 0.52, Math.PI * 0.5]
        ]) {
            const merlon = makeMesh(`tower_${tag}_merlon_${mi}`, merlonGeo, matStone);
            merlon.position.set(tx + mx, crownTopY + 0.15, tz + mz);
            merlon.rotation.y = ry;
            animGroup.add(merlon);
        }

        // Front & rear arrow-slit windows proud of tapered shaft
        const winY = L.deckY + tH * 0.62;
        const taperAtWin = 1 - 0.10 * ((winY - L.deckY) / tH);
        const frontZ = tz + L.towerD * 0.5 * taperAtWin + 0.03;
        const backZ = tz - L.towerD * 0.5 * taperAtWin - 0.03;
        for (const [wi, wz, ry] of [[1, frontZ, 0], [2, backZ, Math.PI]]) {
            const wf = makeMesh(`tower_${tag}_slit_frame_${wi}`, slitFrameGeo, matStoneDark);
            wf.position.set(tx, winY, wz);
            wf.rotation.y = ry;
            const wg = makeMesh(`tower_${tag}_slit_glow_${wi}`, slitGlowGeo, matGlow, false);
            wg.position.set(tx, winY, wz + (ry === 0 ? 0.01 : -0.01));
            wg.rotation.y = ry;
            animGroup.add(wf, wg);
        }

        // Rear stone buttress for back-3/4 silhouette richness
        const buttress = makeMesh(`tower_${tag}_rear_buttress`, buttressGeo, matStoneDark);
        buttress.position.set(tx + sgn * 0.18, L.deckY + 0.70, tz - L.towerD * 0.5 - 0.06);
        animGroup.add(buttress);

        // Quoin corner accent stones on outer faces
        const quoinGeo = makeRoundedBox(0.24, 0.28, 0.24, 0.03, 1, 2.5);
        for (let qi = 0; qi < 3; qi++) {
            const qy = L.deckY + 1.05 + qi * 0.92;
            const qt = 1 - 0.10 * ((qy - L.deckY) / tH);
            const quoin = makeMesh(`tower_${tag}_quoin_${qi}`, quoinGeo, matStoneDark);
            quoin.position.set(tx + sgn * (L.towerW * 0.5 * qt - 0.04), qy, tz + L.towerD * 0.5 * qt - 0.04);
            animGroup.add(quoin);
        }
        quoinGeo.dispose();

        // Left tower: tall conical slate roof + brass finial; Right tower: open crenellated watch platform
        if (isLeft) {
            const conePts = [
                [0, 0],
                [L.rTowerRoof, 0.04],
                [L.rTowerRoof * 0.86, L.roofConeH * 0.22],
                [L.rTowerRoof * 0.54, L.roofConeH * 0.56],
                [L.rTowerRoof * 0.22, L.roofConeH * 0.86],
                [0.05, L.roofConeH],
                [0, L.roofConeH + 0.02]
            ];
            const coneGeo = makeLatheProfile(conePts, 16);
            const turretRoof = markNamedPart(makeMesh('tower_l_conical_roof', coneGeo, matRoof));
            turretRoof.position.set(tx, crownTopY + 0.14, tz);
            animGroup.add(turretRoof);

            const finialY = crownTopY + 0.14 + L.roofConeH;
            const finialPts = [[0, 0], [0.11, 0.04], [0.12, 0.14], [0.04, 0.24], [0.03, 0.56], [0, 0.62]];
            const finial = makeMesh('tower_l_brass_finial', makeLatheProfile(finialPts, 10), matBrass);
            finial.position.set(tx, finialY - 0.04, tz);
            animGroup.add(finial);

            if (hasPortcullisAndFlags) {
                const flagPivot = makeBonePivot('flag_pivot', animGroup, [tx, finialY + 0.44, tz], {
                    role: 'flag_wind', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
                    limitsDeg: { y: [-35, 35], z: [-15, 15] }
                });
                const flagGeo = makeSubdividedSheet(1.18, 0.46, 0.024, {
                    segX: 10, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
                    curveZ: 0.08, pleatAmp: 0.03, pleatCount: 2, centered: false
                });
                flagGeo.rotateZ(-Math.PI * 0.5);
                flagGeo.translate(0, 0.23, 0);
                const flagRig = bindAutoSkinByAxis('royal_pennant_flag', flagGeo, matBanner, {
                    boneCount: 3, bonePrefix: 'flag_', axis: 'x', pinRoot: true, parent: flagPivot
                });
                flagRig.mesh.receiveShadow = false;
                markNamedPart(flagRig.mesh);
            }
        } else {
            const deckFloor = makeMesh(
                'tower_r_watch_deck',
                makeRoundedBox(L.towerW - 0.10, 0.10, L.towerD - 0.10, 0.02, 1, 2.5),
                matStoneDark
            );
            deckFloor.position.set(tx, crownTopY - 0.02, tz);
            animGroup.add(deckFloor);

            if (hasPortcullisAndFlags) {
                const brazierStand = makeMesh(
                    'watch_brazier_stand',
                    makeLatheProfile([[0, 0], [0.24, 0.02], [0.14, 0.26], [0.30, 0.44], [0.26, 0.50], [0, 0.46]], 12),
                    matIron
                );
                brazierStand.position.set(tx + 0.10, crownTopY + 0.01, tz - 0.06);
                const brazierEmber = makeMesh(
                    'watch_brazier_ember',
                    makeSmoothBlob(0.20, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.05, scaleY: 0.85, scaleZ: 1.05, seed: 7 }),
                    matGlow,
                    false
                );
                brazierEmber.position.set(tx + 0.10, crownTopY + 0.52, tz - 0.06);
                animGroup.add(brazierStand, brazierEmber);
            }
        }
    }
    merlonGeo.dispose();
    slitFrameGeo.dispose();
    slitGlowGeo.dispose();
    buttressGeo.dispose();

    // 3. Central Gatehouse Bridge, Vaulted Archway & Timber Hoarding Gallery
    const pierW = (L.centerSpanW - L.archW) * 0.5 + 0.32;
    const pierGeo = makeRoundedBox(pierW, L.archH + 0.16, L.gateD, 0.05, 2, 2.45);
    for (const sgn of [-1, 1]) {
        const pier = makeMesh(`gate_arch_pier_${sgn > 0 ? 'l' : 'r'}`, pierGeo, matStone);
        pier.position.set(sgn * (L.archW * 0.5 + pierW * 0.5 - 0.04), L.deckY + (L.archH + 0.16) * 0.5 - 0.02, L.gateZ);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    // Recessed shadowed gate vestibule interior (prevents BLIND_SEALED_DOOR)
    const tunnelCeiling = makeMesh(
        'gate_tunnel_ceiling',
        makeRoundedBox(L.archW + 0.16, 0.24, L.gateD - 0.06, 0.03, 1, 2.5),
        matStoneDark
    );
    tunnelCeiling.position.set(0, L.deckY + L.archH + 0.08, L.gateZ);
    animGroup.add(tunnelCeiling);

    const innerGateAlcove = markNamedPart(makeMesh(
        'gate_vestibule_doors',
        makeRecessedPanel(L.archW - 0.06, L.archH - 0.06, 0.34, 0.14, 0.22, 0.02),
        matTimber
    ));
    innerGateAlcove.position.set(0, L.deckY + (L.archH - 0.06) * 0.5, L.gateZ - 0.26);
    animGroup.add(innerGateAlcove);

    // Sculpted arched lintel header on both front (+Z) and rear (-Z)
    const archHalfW = L.archW * 0.5 + 0.20;
    const archOuterPts = [
        [-archHalfW, 0],
        [-archHalfW, 0.82],
        [archHalfW, 0.82],
        [archHalfW, 0],
        [L.archW * 0.5, 0]
    ];
    for (let k = 0; k <= 8; k++) {
        const ang = (k / 8) * Math.PI;
        archOuterPts.push([Math.cos(ang) * (L.archW * 0.5), Math.sin(ang) * 0.44]);
    }
    archOuterPts.push([-L.archW * 0.5, 0]);
    const archHeaderGeo = makeBeveledExtrude(archOuterPts, 0.26, 0.025, { axis: 'z', cornerRadius: 0.02 });
    for (const [ai, az] of [[1, L.gateFrontZ - 0.10], [2, L.gateBackZ + 0.10]]) {
        const ah = makeMesh(`gate_arch_header_${ai}`, archHeaderGeo, matStoneDark);
        ah.position.set(0, L.deckY + L.archH - 0.44, az);
        animGroup.add(ah);
    }
    archHeaderGeo.dispose();

    const keystone = makeMesh(
        'gate_front_keystone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.40, 0.34, 0.03, 2, 2.5, 1.18)),
        matStone
    );
    keystone.position.set(0, L.deckY + L.archH + 0.06, L.gateFrontZ + 0.02);
    animGroup.add(keystone);

    // Upper gatehouse timber-framed hoarding gallery + flared roof
    const upperWallY = L.deckY + L.archH + 0.18;
    const upperStoneCourse = makeMesh(
        'gatehouse_upper_wall',
        makeRoundedBox(L.centerSpanW + 0.44, L.hoardingH, L.gateD + 0.16, 0.06, 2, 2.45, 0.96),
        matPlaster
    );
    upperStoneCourse.position.set(0, upperWallY + L.hoardingH * 0.5, L.gateZ);
    animGroup.add(upperStoneCourse);

    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.30, 0.32, 0.03, 1, 2.5));
    for (const cx of [-0.95, -0.32, 0.32, 0.95]) {
        for (const sz of [-1, 1]) {
            const corbel = makeMesh(`hoarding_corbel_${cx > 0 ? 'p' : 'n'}_${Math.round(Math.abs(cx) * 10)}_${sz > 0 ? 'f' : 'b'}`, corbelGeo, matTimber);
            corbel.position.set(cx, upperWallY - 0.06, L.gateZ + sz * (L.gateD * 0.5 + 0.02));
            animGroup.add(corbel);
        }
    }
    corbelGeo.dispose();

    const beamGeo = makeRoundedBox(0.16, L.hoardingH + 0.04, 0.16, 0.02, 1, 2.5);
    for (const bx of [-0.95, 0, 0.95]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`hoarding_beam_${bx}_${sz}`, beamGeo, matTimber);
            b.position.set(bx, upperWallY + L.hoardingH * 0.5, L.gateZ + sz * (L.gateD * 0.5 + 0.06));
            animGroup.add(b);
        }
    }
    beamGeo.dispose();

    // Central gatehouse flared roof (ridgeAxis: 'x' for +Z front eaves)
    const gateRoofY = upperWallY + L.hoardingH - 0.04;
    const gateRoofW = L.centerSpanW + 0.72;
    const gateRoofD = L.gateD + 0.76;
    const gateRoof = markNamedPart(makeMesh(
        'gatehouse_flared_roof',
        makeFlaredRoof(gateRoofW, L.pitchH, gateRoofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    gateRoof.position.set(0, gateRoofY, L.gateZ);
    animGroup.add(gateRoof);

    const gateRidge = makeMesh(
        'gatehouse_ridge_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(gateRoofW + 0.12, 0.16, 0.18, 0.03, 2, 2.5)),
        matTimber
    );
    gateRidge.position.set(0, gateRoofY + L.pitchH + 0.04, L.gateZ);
    animGroup.add(gateRidge);

    // Gables sealed cleanly via evalFlaredRoofY(..., 'x')
    const gHalfD = (L.gateD + 0.10) * 0.5;
    const gablePts = [[-gHalfD, -0.02]];
    for (let k = 0; k <= 6; k++) {
        const gz = -gHalfD + (k / 6) * gHalfD * 2;
        const gy = evalFlaredRoofY(gateRoofW * 0.44, gz, gateRoofW, L.pitchH, gateRoofD, L.roofSag, 'x') + 0.03;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16, 0.02, { axis: 'x', cornerRadius: 0.02 });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`gatehouse_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.centerSpanW * 0.5 + 0.12), gateRoofY, L.gateZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // 512px Medieval Heraldic Shield Plaque mounted above the front gate arch
    const crestPlaque = markNamedPart(makeMesh(
        'gatehouse_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.72, 0.14, 0.03, 2, 2.5)),
        matTimber
    ));
    crestPlaque.position.set(0, upperWallY + L.hoardingH * 0.5, L.gateFrontZ + 0.12);
    animGroup.add(crestPlaque);

    const heraldryMat = makeCanvasDecal('mat_castle_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.roof, primaryColor: '#E6B84C', accentColor: pal.banner
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('gatehouse_heraldry_decal', crestPlaque, heraldryMat, [0.58, 0.58], {
        face: '+z', surfaceOffset: 0.008, parent: animGroup
    });

    // Rear gatehouse winch drum housing (back-3/4 storytelling detail)
    const winchBox = makeMesh(
        'rear_winch_housing',
        makeRoundedBox(1.12, 0.58, 0.36, 0.04, 2, 2.5),
        matTimber
    );
    winchBox.position.set(0, upperWallY + 0.38, L.gateBackZ - 0.18);
    const winchWheel = makeMesh(
        'rear_winch_wheel',
        makeLatheProfile([[0, -0.06], [0.28, -0.06], [0.30, 0], [0.28, 0.06], [0, 0.06]], 14),
        matIron
    );
    winchWheel.rotation.z = Math.PI * 0.5;
    winchWheel.position.set(0.62, upperWallY + 0.38, L.gateBackZ - 0.18);
    animGroup.add(winchBox, winchWheel);

    // 4. Optional Sliding Iron Portcullis & Front Hanging Lantern
    if (hasPortcullisAndFlags) {
        const portcullisPivot = mountPivotAtLocal('portcullis_pivot', animGroup, [0, L.deckY + L.archH * 0.58, L.gateFrontZ - 0.18], {
            role: 'portcullis_slide', kind: 'prismatic_slide', axes: ['y'],
            limitsMeters: { y: [-0.95, 0.45] }, defaultOpenRatio: 1 - openAmount
        });
        const portOffset = makeOffsetGroup(portcullisPivot, 'portcullis_slide_offset', {
            pos: [0, (1 - openAmount) * 0.36, 0]
        });
        const barGeo = makeRoundedBox(0.065, L.archH * 0.72, 0.065, 0.014, 1, 2.5);
        for (let bi = -2; bi <= 2; bi++) {
            const bar = makeMesh(`portcullis_vbar_${bi + 3}`, barGeo, matIron);
            bar.position.set(bi * 0.34, 0, 0);
            portOffset.add(bar);
        }
        barGeo.dispose();

        const crossGeo = makeRoundedBox(L.archW - 0.16, 0.075, 0.055, 0.012, 1, 2.5);
        for (const [ci, cy] of [[1, -0.46], [2, 0.02], [3, 0.48]]) {
            const cb = makeMesh(`portcullis_hbar_${ci}`, crossGeo, matIron);
            cb.position.set(0, cy, 0.018);
            portOffset.add(cb);
        }
        crossGeo.dispose();
        markNamedPart(portcullisPivot);

        // Front right tower wrought-iron hanging lantern
        const lx = -L.towerX;
        const ly = L.deckY + 2.45;
        const lzWall = L.gateZ + 0.10 + L.towerD * 0.46;
        makeStrutBetween('lantern_bracket_arm', [lx, ly, lzWall - 0.04], [lx, ly, lzWall + 0.46], 0.028, matIron, { parent: animGroup, embed: 0.03 });
        makeStrutBetween('lantern_bracket_brace', [lx, ly - 0.28, lzWall - 0.04], [lx, ly, lzWall + 0.30], 0.022, matIron, { parent: animGroup, embed: 0.03 });
        makeStrutBetween('lantern_chain', [lx, ly, lzWall + 0.38], [lx, ly - 0.22, lzWall + 0.38], 0.014, matIron, { parent: animGroup, embed: 0.015 });
        const lanternCap = makeMesh('lantern_cap', makeRoundedBox(0.26, 0.10, 0.26, 0.02, 1, 2.5, 0.7), matIron);
        lanternCap.position.set(lx, ly - 0.24, lzWall + 0.38);
        const lanternCore = makeMesh('lantern_glass_core', makeRoundedBox(0.18, 0.26, 0.18, 0.02, 1, 2.5), matGlow, false);
        lanternCore.position.set(lx, ly - 0.40, lzWall + 0.38);
        const lanternBot = makeMesh('lantern_base', makeRoundedBox(0.22, 0.07, 0.22, 0.02, 1, 2.5), matIron);
        lanternBot.position.set(lx, ly - 0.55, lzWall + 0.38);
        animGroup.add(lanternCap, lanternCore, lanternBot);
    }

    // 5. Articulated Heavy Timber & Iron-Strapped Drawbridge Deck
    const drawbridgePivot = mountPivotAtLocal('drawbridge_pivot', animGroup, [0, L.deckY, L.hingeZ], {
        role: 'drawbridge_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    });
    const drawbridgeOffset = makeOffsetGroup(drawbridgePivot, 'drawbridge_open_offset', {
        rot: [L.openAngleRad, 0, 0]
    });

    const beamSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, L.bridgeThick + 0.06, L.bridgeLen, 0.03, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const sb = makeMesh(`drawbridge_stringer_${sgn > 0 ? 'l' : 'r'}`, beamSideGeo, matTimber);
        sb.position.set(sgn * (L.bridgeW * 0.5 - 0.06), L.bridgeThick * 0.5 - 0.02, L.bridgeLen * 0.5);
        drawbridgeOffset.add(sb);
    }
    beamSideGeo.dispose();

    const plankCount = 7;
    const plankStep = (L.bridgeLen - 0.16) / plankCount;
    const plankGeo = makeRoundedBox(L.bridgeW - 0.14, L.bridgeThick, plankStep - 0.03, 0.025, 2, 2.5);
    for (let pi = 0; pi < plankCount; pi++) {
        const plank = makeMesh(`drawbridge_plank_${pi + 1}`, plankGeo, matWoodDeck);
        const pz = 0.08 + plankStep * (pi + 0.5);
        plank.position.set(0, L.bridgeThick * 0.5 + (rand() - 0.5) * 0.008, pz);
        plank.rotation.z = (rand() - 0.5) * 0.018;
        drawbridgeOffset.add(plank);
    }
    plankGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.02, 0.032, 0.14, 0.008, 1, 2.5));
    const rivetGeo = makeRoundedBox(0.055, 0.045, 0.055, 0.015, 1, 2.4);
    for (const [si, zFrac] of [[1, 0.16], [2, 0.52], [3, 0.86]]) {
        const sz = L.bridgeLen * zFrac;
        const strap = makeMesh(`drawbridge_iron_strap_${si}`, strapGeo, matIron);
        strap.position.set(0, L.bridgeThick + 0.012, sz);
        drawbridgeOffset.add(strap);
        for (const rx of [-L.bridgeW * 0.42, 0, L.bridgeW * 0.42]) {
            const rv = makeMesh(`drawbridge_rivet_${si}_${Math.round(rx * 10)}`, rivetGeo, matBrass);
            rv.position.set(rx, L.bridgeThick + 0.032, sz);
            drawbridgeOffset.add(rv);
        }
    }
    strapGeo.dispose();
    rivetGeo.dispose();

    // Twin iron hinge knuckles & chain anchor rings
    const knuckleGeo = makeRoundedBox(0.18, 0.18, 0.22, 0.04, 2, 2.4);
    const ringGeo = makeRoundedBox(0.14, 0.18, 0.16, 0.04, 2, 2.4);
    const ringLocalZ = L.bridgeLen * 0.84;
    const ringLocalY = L.bridgeThick + 0.08;
    for (const sgn of [-1, 1]) {
        const kn = makeMesh(`drawbridge_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matIron);
        kn.position.set(sgn * (L.bridgeW * 0.5 - 0.06), L.bridgeThick * 0.5, 0.02);
        const rg = makeMesh(`drawbridge_chain_ring_${sgn > 0 ? 'l' : 'r'}`, ringGeo, matBrass);
        rg.position.set(sgn * L.chainX, ringLocalY, ringLocalZ);
        drawbridgeOffset.add(kn, rg);
    }
    knuckleGeo.dispose();
    ringGeo.dispose();

    // Dynamic-length taut hoist chains bridging gatehouse chain slots to rotated drawbridge rings
    const cosA = Math.cos(L.openAngleRad);
    const sinA = Math.sin(L.openAngleRad);
    const ringWorldY = L.deckY + ringLocalY * cosA - ringLocalZ * sinA;
    const ringWorldZ = L.hingeZ + ringLocalY * sinA + ringLocalZ * cosA;
    const chainSlotGeo = makeRoundedBox(0.22, 0.22, 0.14, 0.03, 1, 2.5);
    const linkGeo = makeRoundedBox(0.085, 0.085, 0.085, 0.024, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const cx = sgn * L.chainX;
        const slot = makeMesh(`chain_wall_slot_${sgn > 0 ? 'l' : 'r'}`, chainSlotGeo, matIron);
        slot.position.set(cx, L.chainWallY, L.gateFrontZ + 0.06);
        animGroup.add(slot);

        const pA = [cx, L.chainWallY, L.gateFrontZ + 0.04];
        const pB = [cx, ringWorldY, ringWorldZ];
        makeStrutBetween(`drawbridge_hoist_chain_${sgn > 0 ? 'l' : 'r'}`, pA, pB, 0.034, matIron, {
            parent: animGroup, embed: 0.025
        });

        for (let li = 1; li <= 4; li++) {
            const t = li / 5;
            const bead = makeMesh(`chain_link_${sgn > 0 ? 'l' : 'r'}_${li}`, linkGeo, matIron);
            bead.position.set(cx, pA[1] + (pB[1] - pA[1]) * t, pA[2] + (pB[2] - pA[2]) * t);
            animGroup.add(bead);
        }
    }
    chainSlotGeo.dispose();
    linkGeo.dispose();

    // 6. Grounded Vinyl Foliage Bushes (strictly clamped inside plinth corners)
    const bushGeo = makeSmoothBlob(0.32, { wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.2, scaleY: 0.82, scaleZ: 1.1, seed: 11 });
    for (const [bi, bx, bz] of [
        [1, L.plinthW * 0.5 - 0.56, L.landingZ + 0.02],
        [2, -(L.plinthW * 0.5 - 0.56), L.gateBackZ - 0.12]
    ]) {
        const bush = makeMesh(`castle_shrub_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.18, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 7. Standard Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.deckY, L.landingZ + 0.12], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [-L.towerX, L.rightDeckY + 0.02, L.gateZ + 0.10], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [L.towerX, L.deckY + 1.85, L.gateZ + 0.10 + L.towerD * 0.48], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_gatehouse_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(drawbridgeOffset, { name: 'col_drawbridge_deck', type: 'box', parentNode: drawbridgeOffset, layer: 'mechanism' });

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