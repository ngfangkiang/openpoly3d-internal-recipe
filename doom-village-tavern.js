// Asset: doom_village_tavern | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Gothic Doom Village Tavern with overhanging jetty floor, steep flared slate roof,
// crooked hearth chimney, chained hanging tavern sign, wrought-iron street lantern, and cellar detail.

export const meta = {
    id: 'doom_village_tavern',
    name: 'Doom Village Tavern',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'tavern', 'doom', 'village', 'gothic', 'dark_fantasy', 'inn', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'charred_slate', options: ['charred_slate', 'blood_moon_inn', 'ash_moss_lodge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        floors: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasChimneyAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Charred Slate Tavern', values: { colorway: 'charred_slate', accentColor: '', footprintWidth: 4.6, floors: 2, hasChimneyAndSign: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ashen Waystation', values: { colorway: 'ash_moss_lodge', accentColor: '', footprintWidth: 4.0, floors: 1, hasChimneyAndSign: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Blood Moon Guildhall', values: { colorway: 'blood_moon_inn', accentColor: '', footprintWidth: 5.2, floors: 2, hasChimneyAndSign: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cursed Hearth Night', values: { colorway: 'blood_moon_inn', accentColor: '#FF6A2B', footprintWidth: 4.9, floors: 2, hasChimneyAndSign: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low-Eave Alehouse', values: { colorway: 'charred_slate', accentColor: '#FFB347', footprintWidth: 4.3, floors: 1, hasChimneyAndSign: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['doom_village_blacksmith', 'doom_village_lantern_post', 'doom_village_well', 'doom_village_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['charred_slate', 'blood_moon_inn', 'ash_moss_lodge'], 'charred_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const floors = clampInt(options.floors, 1, 2, 2);
    const hasChimneyAndSign = options.hasChimneyAndSign !== undefined ? Boolean(options.hasChimneyAndSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, floors, hasChimneyAndSign, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        charred_slate: { plaster: '#CEC5B6', timber: '#3B2A22', stone: '#585F6B', roof: '#2E394A', bush: '#3A5842', glow: '#FF8C2A' },
        blood_moon_inn: { plaster: '#D5C7BA', timber: '#342220', stone: '#525560', roof: '#5C2430', bush: '#3E4F3D', glow: '#FF6A2B' },
        ash_moss_lodge: { plaster: '#C4C2B4', timber: '#433528', stone: '#5E6663', roof: '#2B4740', bush: '#466844', glow: '#FFB840' }
    };
    const pal = PALETTES[colorway] || PALETTES.charred_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isTwoStory = floors === 2;
    const baseWallH = 2.25 * S;
    const upperWallH = isTwoStory ? 1.68 * S : 0;
    const upperWallW = (footprintWidth + 0.36) * S;
    const upperWallD = 3.88 * S;
    const activeTopW = isTwoStory ? upperWallW : footprintWidth * S;
    const activeTopD = isTwoStory ? upperWallD : 3.55 * S;

    const L = strictLayout({
        S,
        floors,
        hasChimneyAndSign,
        plinthW: (footprintWidth + 1.55) * S,
        plinthH: 0.28 * S,
        plinthD: 5.25 * S,
        wallW: footprintWidth * S,
        wallH: baseWallH,
        wallD: 3.55 * S,
        upperW: upperWallW,
        upperH: upperWallH,
        upperD: upperWallD,
        activeTopW,
        activeTopD,
        roofW: activeTopW + 0.92 * S,
        roofD: activeTopD + 0.96 * S,
        pitchH: (isTwoStory ? 2.18 : 2.02) * S,
        roofThick: 0.17 * S,
        roofSag: Math.max(roleProfile.roofSag || 0.12, 0.13) * S,
        wallTaper: roleProfile.wallTaper || 0.94,
        doorX: -0.42 * S
    });

    const matPlaster = makeMat('mat_tavern_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.86, metalness: 0.02, weathering: 'subtle'
    });
    const matTimber = makeMat('mat_tavern_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
    });
    const matOak = makeMat('mat_tavern_oak', 'wood_natural', {
        color: '#6E4726', roughness: 0.72, metalness: 0.02
    });
    const matStone = makeMat('mat_tavern_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matRoof = makeMat('mat_tavern_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.58, metalness: 0.08, microKind: 'roof_tiles'
    });
    const matIron = makeMat('mat_tavern_iron', 'metal_hardware', {
        color: '#2F343D', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tavern_brass', 'metal_hardware', {
        color: '#C8963E', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBush = makeMat('mat_tavern_bush', 'primary_surface', {
        color: pal.bush, roughness: 0.84, metalness: 0.02
    });
    const matGlow = makeMat('mat_tavern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.charred_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tavern_plaster) matByName.mat_tavern_plaster.color.set(p.plaster);
        if (matByName.mat_tavern_timber) matByName.mat_tavern_timber.color.set(p.timber);
        if (matByName.mat_tavern_stone) matByName.mat_tavern_stone.color.set(p.stone);
        if (matByName.mat_tavern_roof) matByName.mat_tavern_roof.color.set(p.roof);
        if (matByName.mat_tavern_bush) matByName.mat_tavern_bush.color.set(p.bush);
        if (matByName.mat_tavern_glow) {
            matByName.mat_tavern_glow.color.set(g);
            setDayEmissive(matByName.mat_tavern_glow, g, 0.24);
            setNightEmissive(matByName.mat_tavern_glow, g, 1.48);
        }
    });

    // 1. Stepped Cobblestone Plinth & Entry Steps
    const plinth = markNamedPart(makeMesh('tavern_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCapH = 0.08 * S;
    const plinthCap = makeMesh('tavern_plinth_cap', makeRoundedBox(L.plinthW - 0.18 * S, plinthCapH, L.plinthD - 0.18 * S, 0.03 * S, 2, 2.5), matStone);
    plinthCap.position.set(0, L.plinthH + plinthCapH * 0.5 - 0.015 * S, 0);
    animGroup.add(plinthCap);

    const deckY = L.plinthH + plinthCapH - 0.015 * S;
    const wallBaseY = deckY - 0.02 * S;

    const step1 = makeMesh('entry_step_1', makeRoundedBox(1.48 * S, 0.14 * S, 0.58 * S, 0.03 * S, 2, 2.5), matStone);
    step1.position.set(L.doorX, deckY + 0.06 * S, L.wallD * 0.5 + 0.26 * S);
    const step2 = makeMesh('entry_step_2', makeRoundedBox(1.66 * S, 0.08 * S, 0.36 * S, 0.025 * S, 2, 2.5), matStone);
    step2.position.set(L.doorX, deckY + 0.03 * S, Math.min(L.plinthD * 0.5 - 0.28 * S, L.wallD * 0.5 + 0.62 * S));
    animGroup.add(step1, step2);

    const cobbleGeo = makeRoundedBox(0.36 * S, 0.04 * S, 0.28 * S, 0.015 * S, 1, 2.5);
    for (const [ci, cx, cz, ry] of [
        [1, L.doorX + 0.85 * S, L.wallD * 0.5 + 0.52 * S, 0.18],
        [2, L.doorX - 0.92 * S, L.wallD * 0.5 + 0.46 * S, -0.22],
        [3, 0.35 * S, L.wallD * 0.5 + 0.60 * S, 0.08]
    ]) {
        const clampedX = clamp(cx, -(L.plinthW * 0.5 - 0.28 * S), L.plinthW * 0.5 - 0.28 * S, cx);
        const clampedZ = clamp(cz, -(L.plinthD * 0.5 - 0.24 * S), L.plinthD * 0.5 - 0.24 * S, cz);
        const slab = makeMesh(`cobble_slab_${ci}`, cobbleGeo, matStone);
        slab.position.set(clampedX, deckY + 0.014 * S, clampedZ);
        slab.rotation.y = ry;
        animGroup.add(slab);
    }
    cobbleGeo.dispose();

    // 2. Ground Floor Stone-and-Timber Hall
    const groundWalls = markNamedPart(makeMesh('tavern_ground_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matPlaster));
    groundWalls.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(groundWalls);

    const dadoH = 0.68 * S;
    const stoneDado = makeMesh('tavern_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, dadoH, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5, 0.96), matStone);
    stoneDado.position.set(0, wallBaseY + dadoH * 0.5, 0);
    animGroup.add(stoneDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.04 * S, 0.24 * S, 0.03 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`timber_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    const girtY = wallBaseY + L.wallH - 0.10 * S;
    const girtFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.14 * S, 0.18 * S, 0.16 * S, 0.025 * S, 1, 2.5));
    for (const [tag, sz] of [['f', 1], ['b', -1]]) {
        const girt = makeMesh(`timber_girt_${tag}`, girtFBGeo, matTimber);
        girt.position.set(0, girtY, sz * (L.wallD * 0.48));
        animGroup.add(girt);
    }
    girtFBGeo.dispose();

    // 3. Recessed Gothic Front Entry & Porch Awning
    const doorW = 1.14 * S, doorH = 1.76 * S;
    const doorFrame = markNamedPart(makeMesh('tavern_front_door', makeRecessedPanel(doorW, doorH, 0.28 * S, 0.11 * S, 0.20 * S, 0.022 * S), matTimber));
    doorFrame.position.set(L.doorX, wallBaseY + doorH * 0.5 + 0.08 * S, L.wallD * 0.5 + 0.05 * S);
    animGroup.add(doorFrame);

    const doorPanel = makeMesh('tavern_door_panel', makeRoundedBox(doorW - 0.24 * S, doorH - 0.22 * S, 0.06 * S, 0.015 * S, 1, 2.5), matOak);
    doorPanel.position.set(L.doorX, wallBaseY + doorH * 0.5 + 0.08 * S, L.wallD * 0.5 + 0.02 * S);
    animGroup.add(doorPanel);

    const hingeGeo = makeRoundedBox(0.56 * S, 0.07 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    for (const [htag, hy] of [['top', 1.24 * S], ['bot', 0.54 * S]]) {
        const hinge = makeMesh(`door_hinge_${htag}`, hingeGeo, matIron);
        hinge.position.set(L.doorX - 0.14 * S, wallBaseY + hy, L.wallD * 0.5 + 0.055 * S);
        animGroup.add(hinge);
    }
    hingeGeo.dispose();

    const doorRing = makeMesh('door_ring_pull', makeRoundedBox(0.11 * S, 0.14 * S, 0.05 * S, 0.025 * S, 1, 2.4), matBrass);
    doorRing.position.set(L.doorX + 0.26 * S, wallBaseY + 0.90 * S, L.wallD * 0.5 + 0.065 * S);
    animGroup.add(doorRing);

    const porchRoof = makeMesh('tavern_porch_awning', makeRoundedBox(1.64 * S, 0.13 * S, 0.80 * S, 0.03 * S, 2, 2.4), matRoof);
    porchRoof.position.set(L.doorX, wallBaseY + 1.98 * S, L.wallD * 0.5 + 0.38 * S);
    porchRoof.rotation.x = 0.30;
    animGroup.add(porchRoof);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [L.doorX + sgn * 0.64 * S, wallBaseY + 1.44 * S, L.wallD * 0.5],
            [L.doorX + sgn * 0.64 * S, wallBaseY + 1.88 * S, L.wallD * 0.5 + 0.64 * S],
            0.048 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // 4. Optional Overhanging Second Story (Jetty Timber Frame)
    let roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    if (isTwoStory) {
        const upperBaseY = wallBaseY + L.wallH - 0.04 * S;
        const upperWalls = markNamedPart(makeMesh('tavern_upper_walls', makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.06 * S, 2, 2.45, 0.95), matPlaster));
        upperWalls.position.set(0, upperBaseY + L.upperH * 0.5, 0);
        animGroup.add(upperWalls);

        const uPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.upperH + 0.04 * S, 0.20 * S, 0.025 * S, 1, 2.6));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const up = makeMesh(`upper_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, uPostGeo, matTimber);
                up.position.set(sx * (L.upperW * 0.48), upperBaseY + L.upperH * 0.5, sz * (L.upperD * 0.48));
                animGroup.add(up);
            }
        }
        uPostGeo.dispose();

        const uBelt = makeMesh('upper_jetty_belt', bakeConvexEdgeHighlight(makeRoundedBox(L.upperW + 0.12 * S, 0.16 * S, L.upperD + 0.12 * S, 0.025 * S, 1, 2.5)), matTimber);
        uBelt.position.set(0, upperBaseY + 0.06 * S, 0);
        animGroup.add(uBelt);

        for (const sz of [-1, 1]) {
            for (const [bi, bx] of [[1, -L.wallW * 0.34], [2, 0], [3, L.wallW * 0.34]]) {
                makeStrutBetween(
                    `jetty_corbel_${sz > 0 ? 'f' : 'b'}_${bi}`,
                    [bx, upperBaseY - 0.34 * S, sz * (L.wallD * 0.46)],
                    [bx, upperBaseY + 0.04 * S, sz * (L.upperD * 0.47)],
                    0.055 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
                );
            }
        }

        const uWinY = upperBaseY + L.upperH * 0.52;
        const uWinFrameGeo = makeRecessedPanel(0.76 * S, 0.84 * S, 0.16 * S, 0.075 * S, 0.09 * S, 0.015 * S);
        const uWinGlassGeo = makeRoundedBox(0.56 * S, 0.64 * S, 0.04 * S, 0.01 * S, 1, 2.6);
        const uSillGeo = makeRoundedBox(0.88 * S, 0.08 * S, 0.22 * S, 0.018 * S, 1, 2.5);
        const uTaper = 1 - 0.05 * 0.52;
        for (const [ui, ux, uz, ry] of [
            [1, -0.95 * S, L.upperD * 0.5 * uTaper + 0.02 * S, 0],
            [2, 0.95 * S, L.upperD * 0.5 * uTaper + 0.02 * S, 0],
            [3, 0, -(L.upperD * 0.5 * uTaper + 0.02 * S), Math.PI],
            [4, L.upperW * 0.5 * uTaper + 0.02 * S, 0, Math.PI * 0.5],
            [5, -(L.upperW * 0.5 * uTaper + 0.02 * S), 0, -Math.PI * 0.5]
        ]) {
            const uf = makeMesh(`upper_win_frame_${ui}`, uWinFrameGeo, matTimber);
            uf.position.set(ux, uWinY, uz);
            uf.rotation.y = ry;
            const ug = makeMesh(`upper_win_glass_${ui}`, uWinGlassGeo, matGlow, false);
            ug.position.set(ux + Math.sin(ry) * 0.025 * S, uWinY, uz + Math.cos(ry) * 0.025 * S);
            ug.rotation.y = ry;
            const us = makeMesh(`upper_win_sill_${ui}`, uSillGeo, matTimber);
            us.position.set(ux + Math.sin(ry) * 0.04 * S, uWinY - 0.42 * S, uz + Math.cos(ry) * 0.04 * S);
            us.rotation.y = ry;
            animGroup.add(uf, ug, us);
        }
        uWinFrameGeo.dispose(); uWinGlassGeo.dispose(); uSillGeo.dispose();

        roofBaseY = upperBaseY + L.upperH - 0.06 * S;
    }

    // 5. Steep Flared Gothic Roof, Gables, Ridge Finials & Attic Dormer
    const roofMesh = markNamedPart(makeMesh('tavern_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeY = roofBaseY + L.pitchH + 0.06 * S;
    const ridgeBeam = makeMesh('tavern_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, ridgeY, 0);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.065 * S, 0.10 * S], [0.03 * S, 0.24 * S], [0.055 * S, 0.30 * S], [0.015 * S, 0.48 * S], [0, 0.56 * S]], 8);
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`roof_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matIron);
        fin.position.set(sgn * (L.roofW * 0.46), ridgeY + 0.08 * S, 0);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const gHalfD = L.activeTopD * 0.47;
    const gablePts = [[-gHalfD, -0.03 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.activeTopW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.035 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.03 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`tavern_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.activeTopW * 0.45), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Front Attic Dormer (Asymmetric Roof Accent)
    const dormerX = -0.35 * S;
    const dormerZ = L.activeTopD * 0.30;
    const dormerFloorY = roofBaseY + L.pitchH * 0.36;
    const dormerBody = markNamedPart(makeMesh('tavern_dormer_body', makeRoundedBox(0.96 * S, 0.88 * S, 1.12 * S, 0.04 * S, 2, 2.5), matPlaster));
    dormerBody.position.set(dormerX, dormerFloorY + 0.40 * S, dormerZ);
    const dormerRoof = makeMesh('tavern_dormer_roof', makeFlaredRoof(1.18 * S, 0.56 * S, 1.32 * S, 0.10 * S, 0.04 * S, { ridgeAxis: 'z' }), matRoof);
    dormerRoof.position.set(dormerX, dormerFloorY + 0.78 * S, dormerZ + 0.06 * S);
    const dormerWin = makeMesh('tavern_dormer_win', makeRecessedPanel(0.56 * S, 0.56 * S, 0.14 * S, 0.06 * S, 0.08 * S, 0.012 * S), matTimber);
    dormerWin.position.set(dormerX, dormerFloorY + 0.42 * S, dormerZ + 0.54 * S);
    const dormerGlow = makeMesh('tavern_dormer_glow', makeRoundedBox(0.40 * S, 0.40 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    dormerGlow.position.set(dormerX, dormerFloorY + 0.42 * S, dormerZ + 0.56 * S);
    animGroup.add(dormerBody, dormerRoof, dormerWin, dormerGlow);

    // 6. Ground-Floor Recessed Windows with Iron Grates
    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.90 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.70 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.96 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const barGeo = makeRoundedBox(0.045 * S, 0.68 * S, 0.045 * S, 0.008 * S, 1, 2.5);
    const winY = wallBaseY + 1.38 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, 1.08 * S, L.wallD * 0.5 * taperAtWin + 0.025 * S, 0, -slopeZ],
        [2, -0.85 * S, -(L.wallD * 0.5 * taperAtWin + 0.025 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * taperAtWin + 0.025 * S, 0.12 * S, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.025 * S), 0.12 * S, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`tavern_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`tavern_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.025 * S, winY, wz + Math.cos(ry) * 0.025 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const wb = makeMesh(`tavern_win_bar_${wi}`, barGeo, matIron);
        wb.position.set(wx + Math.sin(ry) * 0.058 * S, winY, wz + Math.cos(ry) * 0.058 * S);
        wb.rotation.set(0, ry, 0);
        wb.rotateX(tilt);
        const ws = makeMesh(`tavern_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.045 * S, winY - 0.45 * S, wz + Math.cos(ry) * 0.045 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, wb, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose(); barGeo.dispose();

    // 7. Back-3/4 Storytelling: Cellar Hatch & Rear Firewood Stack (Clamped inside Plinth)
    const cellarZ = -(L.wallD * 0.5 + 0.34 * S);
    const cellarHatch = markNamedPart(makeMesh('back_cellar_hatch', makeRecessedPanel(1.16 * S, 0.46 * S, 0.72 * S, 0.09 * S, 0.12 * S, 0.02 * S, { upAxis: '+y' }), matOak));
    cellarHatch.position.set(0.75 * S, deckY + 0.18 * S, cellarZ);
    cellarHatch.rotation.x = -0.24;
    animGroup.add(cellarHatch);

    const logGeo = makeLatheProfile([[0, -0.38 * S], [0.085 * S, -0.38 * S], [0.09 * S, 0], [0.082 * S, 0.38 * S], [0, 0.38 * S]], 7);
    for (const [li, lx, ly, lz] of [
        [1, -1.15 * S, deckY + 0.09 * S, -(L.wallD * 0.5 + 0.24 * S)],
        [2, -0.96 * S, deckY + 0.09 * S, -(L.wallD * 0.5 + 0.24 * S)],
        [3, -1.05 * S, deckY + 0.23 * S, -(L.wallD * 0.5 + 0.24 * S)]
    ]) {
        const log = makeMesh(`rear_log_${li}`, logGeo, matTimber);
        log.position.set(lx, ly, lz);
        log.rotation.x = Math.PI * 0.5;
        log.rotation.z = (rand() - 0.5) * 0.08;
        animGroup.add(log);
    }
    logGeo.dispose();

    // 8. Gnarled Village Briar Bushes (Clamped inside Plinth)
    const bushGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.28, scaleY: 0.80, scaleZ: 1.12 });
    for (const [bi, bx, bz] of [
        [1, -(L.wallW * 0.44), L.wallD * 0.5 + 0.34 * S],
        [2, -(L.wallW * 0.46), -(L.wallD * 0.5 + 0.30 * S)],
        [3, L.wallW * 0.46, -(L.wallD * 0.5 + 0.28 * S)]
    ]) {
        const cx = clamp(bx, -(L.plinthW * 0.5 - 0.44 * S), L.plinthW * 0.5 - 0.44 * S, bx);
        const cz = clamp(bz, -(L.plinthD * 0.5 - 0.42 * S), L.plinthD * 0.5 - 0.42 * S, bz);
        const bush = makeMesh(`tavern_bush_${bi}`, bushGeo, matBush);
        bush.position.set(cx, deckY + 0.17 * S, cz);
        bush.rotation.y = (rand() - 0.5) * 0.6;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 9. 512px Heraldic Lintel Crest Decal
    const heraldryMat = makeCanvasDecal('mat_tavern_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#D4A24C', accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('tavern_lintel_crest', doorFrame, heraldryMat, [0.46 * S, 0.46 * S], {
        face: '+z', offsetUV: [0, 0.58 * S], surfaceOffset: 0.014 * S, parent: animGroup
    });

    // 10. Hero Asymmetric Accents: Crooked Chimney, Chained Hanging Tavern Sign, Street Lantern & Ale Barrels
    let chimX = L.wallW * 0.34;
    let chimZ = -L.wallD * 0.22;
    let chimTopY = roofBaseY + L.pitchH + 0.55 * S;

    if (hasChimneyAndSign) {
        const chimTotalH = (roofBaseY - wallBaseY) + L.pitchH + 0.48 * S;
        const chimLowerH = chimTotalH * 0.62;
        const chimUpperH = chimTotalH * 0.44;
        const chimBase = markNamedPart(makeMesh('tavern_chimney_base', makeRoundedBox(0.76 * S, chimLowerH, 0.76 * S, 0.05 * S, 2, 2.5, 0.90), matStone));
        chimBase.position.set(chimX, wallBaseY + chimLowerH * 0.5, chimZ);

        const chimFlue = makeMesh('tavern_chimney_flue', makeRoundedBox(0.62 * S, chimUpperH, 0.62 * S, 0.045 * S, 2, 2.5, 0.88), matStone);
        chimFlue.position.set(chimX + 0.05 * S, wallBaseY + chimLowerH + chimUpperH * 0.46, chimZ);
        chimFlue.rotation.z = -0.055;

        chimTopY = wallBaseY + chimLowerH + chimUpperH * 0.92;
        const chimCap = makeMesh('tavern_chimney_cap', makeRoundedBox(0.84 * S, 0.18 * S, 0.84 * S, 0.04 * S, 2, 2.5), matStone);
        chimCap.position.set(chimX + 0.09 * S, chimTopY, chimZ);
        chimCap.rotation.z = -0.055;

        const chimEmber = makeMesh('tavern_chimney_ember', makeRoundedBox(0.42 * S, 0.08 * S, 0.42 * S, 0.02 * S, 1, 2.5), matGlow, false);
        chimEmber.position.set(chimX + 0.09 * S, chimTopY + 0.08 * S, chimZ);
        animGroup.add(chimBase, chimFlue, chimCap, chimEmber);

        // Wrought-Iron Hanging Tavern Sign with Twin Chains + 512px Tankard/Skull Decal
        const signX = L.wallW * 0.34;
        const signArmY = wallBaseY + 2.08 * S;
        const signWallZ = L.wallD * 0.48;
        const signCenterZ = signWallZ + 0.58 * S;

        makeStrutBetween('sign_bracket_arm', [signX, signArmY, signWallZ - 0.04 * S], [signX, signArmY, signCenterZ + 0.42 * S], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('sign_bracket_brace', [signX, signArmY - 0.38 * S, signWallZ - 0.02 * S], [signX, signArmY, signCenterZ + 0.04 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.025 * S });

        const signBoard = markNamedPart(makeMesh('tavern_sign_board', makeRoundedBox(0.11 * S, 0.54 * S, 0.72 * S, 0.022 * S, 2, 2.5), matOak));
        signBoard.position.set(signX, signArmY - 0.46 * S, signCenterZ);
        animGroup.add(signBoard);

        for (const [ctag, dz] of [['f', 0.21 * S], ['b', -0.21 * S]]) {
            makeStrutBetween(
                `sign_chain_${ctag}`,
                [signX, signArmY, signCenterZ + dz],
                [signX, signArmY - 0.20 * S, signCenterZ + dz],
                0.014 * S, matIron, { parent: animGroup, embed: 0.018 * S }
            );
        }

        const signDecalMat = makeCanvasDecal('mat_tavern_sign_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#2B1F19';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#C8963E';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#D9B15F';
            ctx2d.beginPath();
            ctx2d.roundRect(w * 0.34, h * 0.24, w * 0.26, h * 0.38, 18);
            ctx2d.fill();
            ctx2d.strokeStyle = '#D9B15F';
            ctx2d.lineWidth = 16;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.62, h * 0.43, w * 0.08, -Math.PI * 0.5, Math.PI * 0.5);
            ctx2d.stroke();
            ctx2d.fillStyle = '#F5E7CE';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.41, h * 0.22, 26, 0, Math.PI * 2);
            ctx2d.arc(w * 0.51, h * 0.20, 30, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#F2DFC0';
            ctx2d.font = 'bold 46px serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('DOOM INN', w * 0.5, h * 0.82, w - 72);
        }, { width: 512, height: 384, roughness: 0.42, metalness: 0.14 });
        mountSurfaceDecal('tavern_sign_face_l', signBoard, signDecalMat, [0.62 * S, 0.44 * S], { face: '+x', surfaceOffset: 0.008 * S, parent: animGroup });
        mountSurfaceDecal('tavern_sign_face_r', signBoard, signDecalMat, [0.62 * S, 0.44 * S], { face: '-x', surfaceOffset: 0.008 * S, parent: animGroup });

        // Wrought-Iron Street Lantern Post (Strictly Clamped inside Front-Left Plinth)
        const lampX = clamp(-(L.wallW * 0.46) - 0.24 * S, -(L.plinthW * 0.5 - 0.34 * S), L.plinthW * 0.5 - 0.34 * S, -(L.wallW * 0.46));
        const lampZ = clamp(L.wallD * 0.5 + 0.48 * S, -(L.plinthD * 0.5 - 0.34 * S), L.plinthD * 0.5 - 0.34 * S, L.wallD * 0.5 + 0.48 * S);
        const lampBase = makeMesh('lantern_pedestal', makeRoundedBox(0.30 * S, 0.28 * S, 0.30 * S, 0.03 * S, 1, 2.5, 0.85), matStone);
        lampBase.position.set(lampX, deckY + 0.13 * S, lampZ);
        const lampPost = makeMesh('lantern_post', makeRoundedBox(0.08 * S, 1.92 * S, 0.08 * S, 0.018 * S, 1, 2.5), matIron);
        lampPost.position.set(lampX, deckY + 1.18 * S, lampZ);
        const lampTopY = deckY + 2.10 * S;
        makeStrutBetween('lantern_arm', [lampX, lampTopY, lampZ], [lampX + 0.32 * S, lampTopY, lampZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const lanternCap = makeMesh('lantern_cap', makeLatheProfile([[0, 0], [0.14 * S, 0], [0.06 * S, 0.11 * S], [0, 0.15 * S]], 6), matIron);
        lanternCap.position.set(lampX + 0.30 * S, lampTopY - 0.14 * S, lampZ);
        const lanternCore = makeMesh('lantern_glow_core', makeRoundedBox(0.14 * S, 0.22 * S, 0.14 * S, 0.025 * S, 1, 2.5), matGlow, false);
        lanternCore.position.set(lampX + 0.30 * S, lampTopY - 0.25 * S, lampZ);
        makeStrutBetween('lantern_chain', [lampX + 0.30 * S, lampTopY, lampZ], [lampX + 0.30 * S, lampTopY - 0.06 * S, lampZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        animGroup.add(lampBase, lampPost, lanternCap, lanternCore);

        // Oak Ale Barrels on Front-Right Terrace (Strictly Clamped inside Plinth)
        const barrelGeo = makeLatheProfile([
            [0, 0], [0.20 * S, 0], [0.23 * S, 0.14 * S], [0.25 * S, 0.32 * S],
            [0.23 * S, 0.50 * S], [0.20 * S, 0.62 * S], [0, 0.62 * S]
        ], 10);
        const hoopGeo = makeLatheProfile([
            [0.238 * S, 0.12 * S], [0.246 * S, 0.12 * S], [0.246 * S, 0.18 * S], [0.238 * S, 0.18 * S],
            [0.238 * S, 0.44 * S], [0.246 * S, 0.44 * S], [0.246 * S, 0.50 * S], [0.238 * S, 0.50 * S]
        ], 10);
        for (const [ki, kx, kz] of [
            [1, L.wallW * 0.38, L.wallD * 0.5 + 0.34 * S],
            [2, L.wallW * 0.25, L.wallD * 0.5 + 0.38 * S]
        ]) {
            const bx = clamp(kx, -(L.plinthW * 0.5 - 0.32 * S), L.plinthW * 0.5 - 0.32 * S, kx);
            const bz = clamp(kz, -(L.plinthD * 0.5 - 0.32 * S), L.plinthD * 0.5 - 0.32 * S, kz);
            const barrel = makeMesh(`ale_barrel_${ki}`, barrelGeo, matOak);
            barrel.position.set(bx, deckY - 0.01 * S, bz);
            const hoop = makeMesh(`ale_barrel_hoop_${ki}`, hoopGeo, matIron);
            hoop.position.set(bx, deckY - 0.01 * S, bz);
            animGroup.add(barrel, hoop);
        }
        barrelGeo.dispose(); hoopGeo.dispose();
    }

    // 11. Standard Building Sockets (Canonical SocketTag Enum)
    addSocket('front_entry', animGroup, [L.doorX, deckY, L.wallD * 0.5 + 0.58 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, ridgeY + 0.16 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [1.22 * S, wallBaseY + 1.98 * S, L.wallD * 0.5 + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    if (hasChimneyAndSign) {
        addSocket('vfx_exhaust', animGroup, [chimX + 0.09 * S, chimTopY + 0.12 * S, chimZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    }

    // 12. Analytical Physics Colliders (Base AABB + Pitched Roof OBBs)
    addAutoCollider([plinth, groundWalls], { name: 'col_tavern_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    const roofSlopeAng = Math.atan2(L.pitchH, L.roofD * 0.5);
    const roofSpanLen = Math.hypot(L.pitchH, L.roofD * 0.5);
    for (const [rtag, sz] of [['f', 1], ['b', -1]]) {
        addCollider({
            name: `col_tavern_roof_${rtag}`,
            type: 'box',
            parentNode: animGroup,
            center: [0, roofBaseY + L.pitchH * 0.52, sz * (L.roofD * 0.25)],
            rot: [sz * roofSlopeAng, 0, 0],
            halfExtents: [L.roofW * 0.5, L.roofThick * 0.65, roofSpanLen * 0.52],
            layer: 'architecture'
        });
    }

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