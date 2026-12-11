// Asset: squat_stone_tower | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'squat_stone_tower',
    name: 'Squat Stone Tower',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'tower', 'medieval', 'stone', 'fortification', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_slate', options: ['granite_slate', 'sandstone_banner', 'mossy_keep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 3.4, min: 3.0, max: 4.0, step: 0.2 },
        roofStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['crenellated', 'conical_cap'] },
        hasBannerAndBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Granite Watchkeep', values: { colorway: 'granite_slate', accentColor: '', footprintWidth: 3.4, roofStyle: 'crenellated', hasBannerAndBrazier: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Bastion', values: { colorway: 'granite_slate', accentColor: '', footprintWidth: 3.0, roofStyle: 'crenellated', hasBannerAndBrazier: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Capped Citadel Keep', values: { colorway: 'sandstone_banner', accentColor: '', footprintWidth: 4.0, roofStyle: 'conical_cap', hasBannerAndBrazier: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Night Keep', values: { colorway: 'mossy_keep', accentColor: '#FF9E2C', footprintWidth: 3.6, roofStyle: 'crenellated', hasBannerAndBrazier: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Slate Spire Turret', values: { colorway: 'sandstone_banner', accentColor: '#FF9E2C', footprintWidth: 3.4, roofStyle: 'conical_cap', hasBannerAndBrazier: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_gatehouse', 'stone_curtain_wall', 'medieval_wooden_watchtower', 'iron_castle_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSubdividedSheet, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_slate', 'sandstone_banner', 'mossy_keep'], 'granite_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.0, 4.0, 3.4);
    const roofStyle = pick(options.roofStyle, ['crenellated', 'conical_cap'], 'crenellated');
    const hasBannerAndBrazier = options.hasBannerAndBrazier !== undefined ? Boolean(options.hasBannerAndBrazier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasBannerAndBrazier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_slate: { stone: '#7C8490', stoneDark: '#565E6A', timber: '#6E4726', roof: '#3B4F66', banner: '#C93B4B', moss: '#4E9A44', glow: '#FF9E2C' },
        sandstone_banner: { stone: '#B9A382', stoneDark: '#8B7558', timber: '#5E3B20', roof: '#8B3A3A', banner: '#2F6FD6', moss: '#649B46', glow: '#FFAE38' },
        mossy_keep: { stone: '#6E7974', stoneDark: '#4D5752', timber: '#593A22', roof: '#2E5C48', banner: '#C78A28', moss: '#3E8A42', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.25) * S,
        plinthH: 0.28 * S,
        plinthD: (footprintWidth + 1.25) * S,
        wallBaseY: 0.26 * S,
        baseH: 0.72 * S,
        shaftW: footprintWidth * S,
        shaftH: 3.25 * S,
        shaftD: footprintWidth * S,
        shaftTaper: 0.90,
        parapetW: (footprintWidth * 0.90 + 0.46) * S,
        parapetH: 0.24 * S,
        parapetWallH: 0.56 * S,
        merlonH: 0.38 * S,
        capH: 1.95 * S,
        doorW: 1.22 * S,
        doorH: 1.76 * S,
        doorD: 0.34 * S
    });

    const shaftHalfAtY = (y) => {
        const u = clamp((y - L.wallBaseY) / L.shaftH, 0, 1, 0);
        return L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * u);
    };

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_tower_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matTimber = makeMat('mat_tower_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02
    });
    const matRoof = makeMat('mat_tower_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.58, metalness: 0.06, microKind: 'roof_tiles'
    });
    const matBanner = makeMat('mat_tower_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_tower_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_stone_dark) matByName.mat_tower_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_tower_timber) matByName.mat_tower_timber.color.set(p.timber);
        if (matByName.mat_tower_roof) matByName.mat_tower_roof.color.set(p.roof);
        if (matByName.mat_tower_banner) matByName.mat_tower_banner.color.set(p.banner);
        if (matByName.mat_tower_moss) matByName.mat_tower_moss.color.set(p.moss);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.20);
            setNightEmissive(matByName.mat_tower_glow, g, 1.50);
        }
    });

    // 1. Plinth & Battered Stone Base
    const plinth = markNamedPart(makeMesh('tower_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const baseBattering = markNamedPart(makeMesh(
        'tower_base_battering',
        makeRoundedBox(L.shaftW + 0.34 * S, L.baseH, L.shaftD + 0.34 * S, 0.09 * S, 2, 2.45, 0.90),
        matStoneDark
    ));
    baseBattering.position.set(0, L.wallBaseY + L.baseH * 0.5, 0);
    animGroup.add(baseBattering);

    // 2. Squat Tapered Main Tower Shaft
    const shaftMesh = markNamedPart(makeMesh(
        'tower_shaft',
        makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.12 * S, 2, 2.45, L.shaftTaper),
        matStone
    ));
    shaftMesh.position.set(0, L.wallBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    // 3. Corner Ashlar Quoins (4 courses x 4 corners)
    const quoinLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.34 * S, 0.28 * S, 0.04 * S, 1, 2.5));
    const quoinShortGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, 0.42 * S, 0.04 * S, 1, 2.5));
    for (let qi = 0; qi < 4; qi++) {
        const qy = L.wallBaseY + 0.96 * S + qi * 0.58 * S;
        const halfW = shaftHalfAtY(qy);
        const geo = qi % 2 === 0 ? quoinLongGeo : quoinShortGeo;
        const dx = (qi % 2 === 0 ? 0.16 : 0.09) * S;
        const dz = (qi % 2 === 0 ? 0.09 : 0.16) * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const q = makeMesh(`tower_quoin_${qi}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, geo, matStoneDark);
                q.position.set(sx * (halfW - dx + 0.05 * S), qy, sz * (halfW - dz + 0.05 * S));
                animGroup.add(q);
            }
        }
    }
    quoinLongGeo.dispose();
    quoinShortGeo.dispose();

    // 4. Mid-Tower Stone Belt Course
    const beltY = L.wallBaseY + L.shaftH * 0.56;
    const beltSpan = shaftHalfAtY(beltY) * 2 + 0.16 * S;
    const beltCourse = makeMesh('tower_belt_course', bakeConvexEdgeHighlight(makeRoundedBox(beltSpan, 0.18 * S, beltSpan, 0.04 * S, 2, 2.5)), matStoneDark);
    beltCourse.position.set(0, beltY, 0);
    animGroup.add(beltCourse);

    // 5. Overhanging Machicolation Corbels & Parapet Deck
    const parapetBaseY = L.wallBaseY + L.shaftH - 0.06 * S;
    const parapetDeck = markNamedPart(makeMesh(
        'tower_parapet_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW, L.parapetH, L.parapetW, 0.06 * S, 2, 2.45)),
        matStoneDark
    ));
    parapetDeck.position.set(0, parapetBaseY + L.parapetH * 0.5, 0);
    animGroup.add(parapetDeck);

    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.32 * S, 0.035 * S, 1, 2.5, 0.78));
    const corbelY = parapetBaseY - 0.12 * S;
    const corbelHalf = shaftHalfAtY(corbelY) + 0.06 * S;
    const corbelOffsets = [-L.parapetW * 0.30, 0, L.parapetW * 0.30];
    for (const [fi, rotY] of [[0, 0], [1, Math.PI], [2, Math.PI * 0.5], [3, -Math.PI * 0.5]]) {
        for (const [ci, off] of corbelOffsets.entries()) {
            const c = makeMesh(`tower_corbel_${fi}_${ci}`, corbelGeo, matStoneDark);
            const sinY = Math.sin(rotY), cosY = Math.cos(rotY);
            c.position.set(sinY * corbelHalf + cosY * off, corbelY, cosY * corbelHalf - sinY * off);
            c.rotation.y = rotY;
            c.rotation.x = Math.PI;
            animGroup.add(c);
        }
    }
    corbelGeo.dispose();

    // 6. Roof / Battlement Crown (Structure Knob: roofStyle)
    const deckTopY = parapetBaseY + L.parapetH;
    let roofMountY = deckTopY + 0.16 * S;

    if (roofStyle === 'crenellated') {
        const floorInset = L.parapetW - 0.58 * S;
        const roofFloor = makeMesh('tower_roof_floor', makeRoundedBox(floorInset, 0.08 * S, floorInset, 0.02 * S, 1, 2.5), matStone);
        roofFloor.position.set(0, deckTopY + 0.02 * S, 0);
        animGroup.add(roofFloor);

        const hatch = markNamedPart(makeMesh('tower_roof_hatch', makeRoundedBox(0.92 * S, 0.12 * S, 0.92 * S, 0.03 * S, 2, 2.5), matTimber));
        hatch.position.set(-0.24 * S, deckTopY + 0.09 * S, -0.22 * S);
        const hatchRing = makeMesh('tower_hatch_ring', makeRoundedBox(0.22 * S, 0.06 * S, 0.08 * S, 0.015 * S, 1, 2.6), matIron);
        hatchRing.position.set(-0.24 * S, deckTopY + 0.17 * S, 0.08 * S);
        animGroup.add(hatch, hatchRing);

        const pThick = 0.28 * S;
        const pSpan = L.parapetW - 0.14 * S;
        const pWallLongGeo = makeRoundedBox(pSpan, L.parapetWallH, pThick, 0.04 * S, 1, 2.5);
        const pWallSideGeo = makeRoundedBox(pThick, L.parapetWallH, pSpan - pThick * 2 + 0.04 * S, 0.04 * S, 1, 2.5);
        const pWallY = deckTopY + L.parapetWallH * 0.5 - 0.03 * S;
        const pEdge = L.parapetW * 0.5 - pThick * 0.5 - 0.04 * S;
        for (const sz of [-1, 1]) {
            const pw = makeMesh(`parapet_wall_${sz > 0 ? 'f' : 'b'}`, pWallLongGeo, matStone);
            pw.position.set(0, pWallY, sz * pEdge);
            animGroup.add(pw);
        }
        for (const sx of [-1, 1]) {
            const pw = makeMesh(`parapet_wall_${sx > 0 ? 'l' : 'r'}`, pWallSideGeo, matStone);
            pw.position.set(sx * pEdge, pWallY, 0);
            animGroup.add(pw);
        }
        pWallLongGeo.dispose();
        pWallSideGeo.dispose();

        const merlonY = deckTopY + L.parapetWallH + L.merlonH * 0.5 - 0.05 * S;
        const cornerMerlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.merlonH, 0.56 * S, 0.04 * S, 1, 2.5));
        const cornerCapGeo = makeRoundedBox(0.64 * S, 0.09 * S, 0.64 * S, 0.025 * S, 1, 2.5);
        const midMerlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, L.merlonH, 0.34 * S, 0.04 * S, 1, 2.5));
        const midCapGeo = makeRoundedBox(0.76 * S, 0.09 * S, 0.42 * S, 0.025 * S, 1, 2.5);
        const mCornerPos = L.parapetW * 0.5 - 0.31 * S;

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const m = makeMesh(`merlon_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerMerlonGeo, matStone);
                m.position.set(sx * mCornerPos, merlonY, sz * mCornerPos);
                const mc = makeMesh(`merlon_cap_c_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matStoneDark);
                mc.position.set(sx * mCornerPos, merlonY + L.merlonH * 0.5 + 0.02 * S, sz * mCornerPos);
                animGroup.add(m, mc);
            }
        }
        for (const [mi, mx, mz, ry] of [
            ['f', 0, pEdge, 0],
            ['b', 0, -pEdge, 0],
            ['l', pEdge, 0, Math.PI * 0.5],
            ['r', -pEdge, 0, Math.PI * 0.5]
        ]) {
            const m = makeMesh(`merlon_mid_${mi}`, midMerlonGeo, matStone);
            m.position.set(mx, merlonY, mz);
            m.rotation.y = ry;
            const mc = makeMesh(`merlon_cap_m_${mi}`, midCapGeo, matStoneDark);
            mc.position.set(mx, merlonY + L.merlonH * 0.5 + 0.02 * S, mz);
            mc.rotation.y = ry;
            animGroup.add(m, mc);
        }
        cornerMerlonGeo.dispose();
        cornerCapGeo.dispose();
        midMerlonGeo.dispose();
        midCapGeo.dispose();
        roofMountY = deckTopY + 0.18 * S;
    } else {
        const capBase = makeMesh('tower_cap_rim', makeRoundedBox(L.parapetW - 0.16 * S, 0.28 * S, L.parapetW - 0.16 * S, 0.05 * S, 2, 2.5), matStone);
        capBase.position.set(0, deckTopY + 0.12 * S, 0);
        animGroup.add(capBase);

        const rCapBase = L.parapetW * 0.62;
        const spirePts = [
            [0, 0],
            [rCapBase, 0],
            [rCapBase * 1.02, 0.12 * S],
            [rCapBase * 0.76, L.capH * 0.34],
            [rCapBase * 0.44, L.capH * 0.68],
            [rCapBase * 0.16, L.capH * 0.92],
            [0, L.capH]
        ];
        const spireGeo = makeLatheProfile(spirePts, 8, null, 38);
        const spireMesh = markNamedPart(makeMesh('tower_conical_roof', spireGeo, matRoof));
        spireMesh.position.set(0, deckTopY + 0.20 * S, 0);
        spireMesh.rotation.y = Math.PI / 8;
        animGroup.add(spireMesh);

        const finialPole = makeMesh('tower_roof_finial', makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.12 * S, 0.10 * S], [0.04 * S, 0.18 * S],
            [0.04 * S, 0.52 * S], [0.09 * S, 0.60 * S], [0.03 * S, 0.74 * S], [0, 0.78 * S]
        ], 10), matIron);
        finialPole.position.set(0, deckTopY + 0.20 * S + L.capH - 0.06 * S, 0);
        animGroup.add(finialPole);

        const dormerBody = makeMesh('tower_roof_dormer', makeRoundedBox(0.68 * S, 0.64 * S, 0.78 * S, 0.04 * S, 1, 2.5), matTimber);
        dormerBody.position.set(0, deckTopY + 0.64 * S, rCapBase * 0.58);
        const dormerRoof = makeMesh('tower_dormer_cap', makeRoundedBox(0.84 * S, 0.16 * S, 0.92 * S, 0.03 * S, 1, 2.4), matRoof);
        dormerRoof.position.set(0, deckTopY + 0.98 * S, rCapBase * 0.62);
        dormerRoof.rotation.x = 0.18;
        const dormerGlow = makeMesh('tower_dormer_glow', makeRoundedBox(0.36 * S, 0.36 * S, 0.06 * S, 0.01 * S, 1, 2.6), matGlow, false);
        dormerGlow.position.set(0, deckTopY + 0.64 * S, rCapBase * 0.58 + 0.38 * S);
        animGroup.add(dormerBody, dormerRoof, dormerGlow);

        roofMountY = deckTopY + 0.20 * S + L.capH + 0.72 * S;
    }

    // 7. Front Fortified Recessed Doorway & Stepped Entry
    const doorZWall = L.shaftD * 0.5;
    const doorFrame = markNamedPart(makeMesh(
        'tower_door_frame',
        makeRecessedPanel(L.doorW, L.doorH, L.doorD, 0.16 * S, 0.18 * S, 0.025 * S),
        matStoneDark
    ));
    doorFrame.position.set(0, L.wallBaseY + L.doorH * 0.5, doorZWall + 0.12 * S);
    animGroup.add(doorFrame);

    const doorPlank = markNamedPart(makeMesh('tower_door_plank', makeRoundedBox(L.doorW - 0.34 * S, L.doorH - 0.24 * S, 0.10 * S, 0.02 * S, 1, 2.5), matTimber));
    doorPlank.position.set(0, L.wallBaseY + L.doorH * 0.5 - 0.04 * S, doorZWall + 0.14 * S);
    animGroup.add(doorPlank);

    for (const [hi, hy] of [['top', 0.42 * S], ['bot', -0.34 * S]]) {
        const hinge = makeMesh(`door_strap_${hi}`, makeRoundedBox(L.doorW - 0.40 * S, 0.09 * S, 0.05 * S, 0.01 * S, 1, 2.6), matIron);
        hinge.position.set(0, L.wallBaseY + L.doorH * 0.5 + hy, doorZWall + 0.19 * S);
        animGroup.add(hinge);
    }
    const doorRing = makeMesh('door_pull_ring', makeRoundedBox(0.14 * S, 0.14 * S, 0.06 * S, 0.03 * S, 1, 2.4), matBrass);
    doorRing.position.set(0.24 * S, L.wallBaseY + L.doorH * 0.48, doorZWall + 0.21 * S);
    animGroup.add(doorRing);

    const doorKeystone = makeMesh('door_lintel_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.34 * S, 0.38 * S, 0.03 * S, 1, 2.5, 1.18)), matStone);
    doorKeystone.position.set(0, L.wallBaseY + L.doorH + 0.06 * S, doorZWall + 0.14 * S);
    animGroup.add(doorKeystone);

    const step1Z = Math.min(L.plinthD * 0.5 - 0.22 * S, doorZWall + 0.36 * S);
    const step1 = makeMesh('tower_entry_step_top', makeRoundedBox(1.42 * S, 0.16 * S, 0.34 * S, 0.03 * S, 1, 2.5), matStone);
    step1.position.set(0, L.plinthH + 0.06 * S, step1Z);
    animGroup.add(step1);

    // Heraldic Shield Plaque & 512px Civilization Motif Decal above Door
    const plaqueY = L.wallBaseY + L.doorH + 0.62 * S;
    const plaqueZ = shaftHalfAtY(plaqueY) + 0.06 * S;
    const heraldryPlaque = markNamedPart(makeMesh('tower_heraldry_plaque', makeRoundedBox(0.72 * S, 0.72 * S, 0.14 * S, 0.03 * S, 1, 2.5), matStoneDark));
    heraldryPlaque.position.set(0, plaqueY, plaqueZ);
    animGroup.add(heraldryPlaque);

    const heraldryMat = makeCanvasDecal('mat_tower_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.stoneDark, primaryColor: '#E6B84C', accentColor: pal.banner });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('tower_heraldry_crest', heraldryPlaque, heraldryMat, [0.58 * S, 0.58 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // 8. Arrow Slits on All 4 Facades (Strict Tapered-Wall Clearance)
    const slitFrameGeo = makeRecessedPanel(0.46 * S, 0.94 * S, 0.22 * S, 0.11 * S, 0.11 * S, 0.02 * S);
    const slitGlowGeo = makeRoundedBox(0.20 * S, 0.68 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const slitY = L.wallBaseY + L.shaftH * 0.74;
    const slitWallHalf = shaftHalfAtY(slitY - 0.47 * S);
    const wallSlope = Math.atan2(L.shaftW * 0.5 * (1 - L.shaftTaper), L.shaftH);

    for (const [si, sx, sz, ry] of [
        ['fl', 0.78 * S, slitWallHalf + 0.05 * S, 0],
        ['fr', -0.78 * S, slitWallHalf + 0.05 * S, 0],
        ['b', 0, -(slitWallHalf + 0.05 * S), Math.PI],
        ['l', slitWallHalf + 0.05 * S, 0, Math.PI * 0.5],
        ['r', -(slitWallHalf + 0.05 * S), 0, -Math.PI * 0.5]
    ]) {
        const sf = makeMesh(`tower_slit_frame_${si}`, slitFrameGeo, matStoneDark);
        sf.position.set(sx, slitY, sz);
        sf.rotation.set(0, ry, 0);
        sf.rotateX(-wallSlope);
        const sg = makeMesh(`tower_slit_glow_${si}`, slitGlowGeo, matGlow, false);
        sg.position.set(sx + Math.sin(ry) * 0.03 * S, slitY, sz + Math.cos(ry) * 0.03 * S);
        sg.rotation.set(0, ry, 0);
        sg.rotateX(-wallSlope);
        animGroup.add(sf, sg);
    }
    slitFrameGeo.dispose();
    slitGlowGeo.dispose();

    // 9. Back-3/4 Architectural Detail: Rear Timber Hoist Beam & Iron Pulley
    const hoistY = L.wallBaseY + L.shaftH - 0.34 * S;
    const rearWallZ = -shaftHalfAtY(hoistY);
    const hoistBeam = markNamedPart(makeMesh('tower_rear_hoist_beam', makeRoundedBox(0.22 * S, 0.22 * S, 0.96 * S, 0.03 * S, 1, 2.5), matTimber));
    hoistBeam.position.set(0, hoistY, rearWallZ - 0.34 * S);
    animGroup.add(hoistBeam);
    makeStrutBetween('tower_rear_hoist_brace', [0, hoistY - 0.54 * S, rearWallZ + 0.04 * S], [0, hoistY - 0.04 * S, rearWallZ - 0.56 * S], 0.05 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    const hoistWheel = makeMesh('tower_rear_pulley', makeRoundedBox(0.10 * S, 0.24 * S, 0.24 * S, 0.08 * S, 1, 2.4), matIron);
    hoistWheel.position.set(0, hoistY - 0.16 * S, rearWallZ - 0.68 * S);
    animGroup.add(hoistWheel);

    // 10. Hero Asymmetry (Structure Knob: hasBannerAndBrazier)
    if (hasBannerAndBrazier) {
        // Side Stone Flue Buttress on -X flank
        const buttressH = L.shaftH * 0.96;
        const buttressX = -(L.shaftW * 0.5 + 0.14 * S);
        const sideButtress = markNamedPart(makeMesh(
            'tower_side_buttress',
            makeRoundedBox(0.56 * S, buttressH, 0.72 * S, 0.05 * S, 2, 2.5, 0.86),
            matStoneDark
        ));
        sideButtress.position.set(buttressX, L.wallBaseY + buttressH * 0.5, -0.36 * S);
        const buttressCap = makeMesh('tower_buttress_cap', makeRoundedBox(0.68 * S, 0.16 * S, 0.84 * S, 0.04 * S, 1, 2.5), matStone);
        buttressCap.position.set(buttressX, L.wallBaseY + buttressH + 0.06 * S, -0.36 * S);
        animGroup.add(sideButtress, buttressCap);

        // Hanging War Banner on +X upper front-left wall
        const banY = L.wallBaseY + L.shaftH * 0.76;
        const banWallX = shaftHalfAtY(banY);
        const banOffX = banWallX + 0.22 * S;
        const banZ = 0.76 * S;
        makeStrutBetween('banner_bracket_arm', [banWallX - 0.04 * S, banY + 0.56 * S, banZ], [banOffX + 0.18 * S, banY + 0.56 * S, banZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const banRod = makeMesh('banner_crossbar', makeRoundedBox(0.08 * S, 0.08 * S, 0.72 * S, 0.02 * S, 1, 2.6), matBrass);
        banRod.position.set(banOffX + 0.08 * S, banY + 0.56 * S, banZ);
        const banGeo = makeSubdividedSheet(0.56 * S, 1.32 * S, 0.04 * S, { segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.78, pleatAmp: 0.025 * S, pleatCount: 2, centered: false });
        const banCloth = markNamedPart(makeMesh('tower_war_banner', banGeo, matBanner));
        banCloth.position.set(banOffX + 0.08 * S, banY + 0.52 * S, banZ);
        banCloth.rotation.y = Math.PI * 0.5;
        animGroup.add(banRod, banCloth);

        // Plinth-Clamped Iron Brazier at front-right corner
        const brazierX = -Math.min(L.plinthW * 0.5 - 0.34 * S, L.shaftW * 0.5 + 0.28 * S);
        const brazierZ = Math.min(L.plinthD * 0.5 - 0.34 * S, L.shaftD * 0.5 + 0.28 * S);
        const brazierBase = makeMesh('tower_brazier_pedestal', makeRoundedBox(0.46 * S, 0.44 * S, 0.46 * S, 0.04 * S, 1, 2.5, 0.84), matStoneDark);
        brazierBase.position.set(brazierX, L.plinthH + 0.20 * S, brazierZ);
        const brazierBowl = markNamedPart(makeMesh('tower_brazier_bowl', makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.24 * S, 0.14 * S], [0.26 * S, 0.22 * S], [0.20 * S, 0.22 * S], [0.14 * S, 0.08 * S], [0, 0.08 * S]
        ], 10), matIron));
        brazierBowl.position.set(brazierX, L.plinthH + 0.40 * S, brazierZ);
        const brazierEmber = makeMesh('tower_brazier_ember', makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.1, scaleY: 0.72, scaleZ: 1.1 }), matGlow, false);
        brazierEmber.position.set(brazierX, L.plinthH + 0.56 * S, brazierZ);
        animGroup.add(brazierBase, brazierBowl, brazierEmber);
    }

    // 11. Diorama Plinth Shrubs & Chiseled Rocks (Strictly Clamped Inside Plinth)
    const maxPropX = L.plinthW * 0.5 - 0.34 * S;
    const maxPropZ = L.plinthD * 0.5 - 0.34 * S;
    const shrubGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.80, scaleZ: 1.15 });
    for (const [bi, bx, bz] of [
        [1, Math.min(maxPropX, L.shaftW * 0.5 + 0.22 * S), Math.min(maxPropZ, L.shaftD * 0.5 + 0.18 * S)],
        [2, Math.min(maxPropX, L.shaftW * 0.5 + 0.20 * S), -Math.min(maxPropZ, L.shaftD * 0.5 + 0.16 * S)],
        [3, -Math.min(maxPropX, L.shaftW * 0.5 + 0.20 * S), -Math.min(maxPropZ, L.shaftD * 0.5 + 0.18 * S)]
    ]) {
        const shrub = makeMesh(`tower_plinth_shrub_${bi}`, shrubGeo, matMoss);
        shrub.position.set(bx, L.plinthH + 0.16 * S, bz);
        shrub.rotation.y = (rand() - 0.5) * 1.2;
        animGroup.add(shrub);
    }
    shrubGeo.dispose();

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.18 * S, { wSeg: 7, hSeg: 6, amp: 0.16, scaleX: 1.2, scaleY: 0.75, scaleZ: 1.0 })));
    for (const [ri, rx, rz] of [
        [1, Math.min(maxPropX, L.shaftW * 0.5 + 0.18 * S), Math.min(maxPropZ, 0.85 * S)],
        [2, -Math.min(maxPropX, 0.92 * S), Math.min(maxPropZ, L.shaftD * 0.5 + 0.22 * S)]
    ]) {
        const rock = makeMesh(`tower_plinth_rock_${ri}`, rockGeo, matStoneDark);
        rock.position.set(rx, L.plinthH + 0.10 * S, rz);
        rock.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
        animGroup.add(rock);
    }
    rockGeo.dispose();

    // 12. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, Math.min(L.plinthD * 0.5 - 0.04 * S, doorZWall + 0.52 * S)], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'vfx_emitter'] });
    addSocket('wall_mount', animGroup, [0, plaqueY, plaqueZ + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_tower_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftMesh, { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(parapetDeck, { name: 'col_tower_parapet', type: 'box', parentNode: animGroup, layer: 'architecture' });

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