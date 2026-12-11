// Asset: rts_watermill | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Vinyl-chibi RTS resource watermill with articulated rotary waterwheel, stone millstream, flared gable roof, and optional sluice flume & grain sacks.

export const meta = {
    id: 'rts_watermill',
    name: 'RTS Watermill',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotating_waterwheel', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'watermill', 'rts', 'resource', 'mill', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_blue', options: ['royal_blue', 'crimson_keep', 'emerald_grove'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.0, min: 3.4, max: 4.6, step: 0.3 },
        wheelPaddles: { type: 'number', group: 'structure', default: 10, min: 8, max: 12, step: 2 },
        hasSluiceAndSacks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Blue Watermill', values: { colorway: 'royal_blue', accentColor: '', footprintWidth: 4.0, wheelPaddles: 10, hasSluiceAndSacks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Creek Mill', values: { colorway: 'royal_blue', accentColor: '', footprintWidth: 3.4, wheelPaddles: 8, hasSluiceAndSacks: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Crimson Millhouse', values: { colorway: 'crimson_keep', accentColor: '', footprintWidth: 4.6, wheelPaddles: 12, hasSluiceAndSacks: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Night Mill', values: { colorway: 'emerald_grove', accentColor: '#FF9E2C', footprintWidth: 4.0, wheelPaddles: 12, hasSluiceAndSacks: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide River Mill', values: { colorway: 'crimson_keep', accentColor: '#FF9E2C', footprintWidth: 4.3, wheelPaddles: 8, hasSluiceAndSacks: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_lumber_mill', 'rts_stone_quarry', 'rts_watch_tower', 'rts_resource_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_blue', 'crimson_keep', 'emerald_grove'], 'royal_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.4, 4.6, 4.0);
    const wheelPaddles = clampInt(options.wheelPaddles, 8, 12, 10);
    const hasSluiceAndSacks = options.hasSluiceAndSacks !== undefined ? Boolean(options.hasSluiceAndSacks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, wheelPaddles, hasSluiceAndSacks, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_blue: { plaster: '#EFE5D4', timber: '#7A4F2B', darkWood: '#52331A', stone: '#76808C', roof: '#2F6FD6', banner: '#2F6FD6', trim: '#E6B84C', glow: '#FF9E2C' },
        crimson_keep: { plaster: '#F3E9DD', timber: '#694123', darkWood: '#482B16', stone: '#6D737E', roof: '#B83642', banner: '#C93B4B', trim: '#E6B84C', glow: '#FF9E2C' },
        emerald_grove: { plaster: '#ECE7D9', timber: '#6E4928', darkWood: '#4C3018', stone: '#6E7874', roof: '#2E7D4E', banner: '#3B8C5A', trim: '#E6B84C', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallWVal = footprintWidth * 0.74 * S;
    const wallDVal = 3.25 * S;
    const wallHVal = 2.65 * S;
    const plinthHVal = 0.30 * S;
    const bldgXVal = -0.62 * S;
    const rWheelVal = 1.16 * S;
    const wheelThickVal = 0.54 * S;
    const wheelXVal = bldgXVal + wallWVal * 0.5 + 0.48 * S;
    const wheelYVal = plinthHVal + rWheelVal - 0.06 * S;
    const channelWVal = wheelThickVal + 0.46 * S;
    const plinthWVal = wallWVal + 2.75 * S;
    const plinthDVal = wallDVal + 1.38 * S;

    const L = strictLayout({
        S,
        plinthW: plinthWVal, plinthH: plinthHVal, plinthD: plinthDVal,
        bldgX: bldgXVal,
        wallW: wallWVal, wallH: wallHVal, wallD: wallDVal,
        wallBaseY: plinthHVal - 0.02 * S,
        roofW: wallWVal + 0.78 * S, roofD: wallDVal + 0.86 * S,
        pitchH: 1.78 * S, roofThick: 0.16 * S, roofSag: 0.10 * S,
        rWheel: rWheelVal, wheelThick: wheelThickVal,
        wheelX: wheelXVal, wheelY: wheelYVal,
        channelW: channelWVal, channelX: wheelXVal + 0.04 * S,
        wallTaper: roleProfile.wallTaper ? Math.min(0.95, Math.max(0.92, roleProfile.wallTaper)) : 0.94
    });

    const matPlaster = makeMat('mat_mill_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.85, metalness: 0.02 });
    const matTimber = makeMat('mat_mill_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matDarkWood = makeMat('mat_mill_darkwood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.03 });
    const matStone = makeMat('mat_mill_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRoof = makeMat('mat_mill_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matBanner = makeMat('mat_mill_banner', 'cloth_accent', { color: pal.banner, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matSack = makeMat('mat_mill_sack', 'cloth_accent', { color: '#CEB082', roughness: 0.88, metalness: 0.01, microKind: 'woven_basket' });
    const matGrass = makeMat('mat_mill_grass', 'primary_surface', { color: '#56A846', roughness: 0.86, metalness: 0.02 });
    const matIron = makeMat('mat_mill_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_mill_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matWater = makeMat('mat_mill_water', 'glass_clear', { color: '#3CA8DF', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.86 });
    const matFoam = makeMat('mat_mill_foam', 'secondary_trim', { color: '#EAF6FC', roughness: 0.36, metalness: 0.04 });
    const matGlow = makeMat('mat_mill_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mill_plaster) matByName.mat_mill_plaster.color.set(p.plaster);
        if (matByName.mat_mill_timber) matByName.mat_mill_timber.color.set(p.timber);
        if (matByName.mat_mill_darkwood) matByName.mat_mill_darkwood.color.set(p.darkWood);
        if (matByName.mat_mill_stone) matByName.mat_mill_stone.color.set(p.stone);
        if (matByName.mat_mill_roof) matByName.mat_mill_roof.color.set(p.roof);
        if (matByName.mat_mill_banner) matByName.mat_mill_banner.color.set(p.banner);
        if (matByName.mat_mill_glow) {
            matByName.mat_mill_glow.color.set(g);
            setDayEmissive(matByName.mat_mill_glow, g, 0.20);
            setNightEmissive(matByName.mat_mill_glow, g, 1.45);
        }
    });

    // 1. Plinth & Stone Millstream Trough
    const plinth = markNamedPart(makeMesh('watermill_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const turfW = L.plinthW - L.channelW - 0.52 * S;
    const turfMesh = makeMesh('watermill_turf_pad', makeRoundedBox(turfW, 0.07 * S, L.plinthD - 0.30 * S, 0.03 * S, 2, 2.5), matGrass);
    turfMesh.position.set(-L.plinthW * 0.5 + turfW * 0.5 + 0.14 * S, L.plinthH + 0.02 * S, 0);
    animGroup.add(turfMesh);

    const curbH = 0.28 * S;
    const curbW = 0.22 * S;
    const outerCurbX = L.channelX + L.channelW * 0.5 + curbW * 0.42;
    const innerCurbX = L.channelX - L.channelW * 0.5 - curbW * 0.32;
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(curbW, curbH, L.plinthD - 0.22 * S, 0.04 * S, 2, 2.45));
    const outerCurb = markNamedPart(makeMesh('millstream_curb_outer', curbGeo, matStone));
    outerCurb.position.set(outerCurbX, L.plinthH + curbH * 0.5 - 0.02 * S, 0);
    const innerCurb = makeMesh('millstream_curb_inner', curbGeo, matStone);
    innerCurb.position.set(innerCurbX, L.plinthH + curbH * 0.5 - 0.02 * S, 0);
    animGroup.add(outerCurb, innerCurb);
    curbGeo.dispose();

    const waterMesh = markNamedPart(makeMesh('millstream_water', makeRoundedBox(L.channelW + 0.06 * S, 0.14 * S, L.plinthD - 0.26 * S, 0.02 * S, 1, 2.5), matWater, false));
    waterMesh.position.set(L.channelX, L.plinthH + 0.06 * S, 0);
    animGroup.add(waterMesh);

    const foamGeo = makeRoundedBox(L.channelW * 0.64, 0.035 * S, 0.22 * S, 0.015 * S, 1, 2.6);
    for (const [fi, fz] of [[-1.35 * S], [-0.42 * S], [0.55 * S], [1.42 * S]].entries()) {
        const fm = makeMesh(`water_foam_${fi + 1}`, foamGeo, matFoam, false);
        fm.position.set(L.channelX + (fi % 2 === 0 ? -0.05 : 0.05) * S, L.plinthH + 0.135 * S, fz[0]);
        animGroup.add(fm);
    }
    foamGeo.dispose();

    // 2. Main Millhouse Walls, Stone Dado & Timber Framing
    const wallMesh = markNamedPart(makeMesh('watermill_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(L.bldgX, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDado = markNamedPart(makeMesh('watermill_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, 0.72 * S, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone));
    stoneDado.position.set(L.bldgX, L.wallBaseY + 0.36 * S, 0);
    animGroup.add(stoneDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.wallH + 0.04 * S, 0.22 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`mill_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(L.bldgX + sx * (L.wallW * 0.48), L.wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    const midBeamY = L.wallBaseY + 1.56 * S;
    const taperMid = 1 - (1 - L.wallTaper) * ((midBeamY - L.wallBaseY) / L.wallH);
    const girdleBeam = makeMesh('mill_girdle_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * taperMid + 0.12 * S, 0.15 * S, L.wallD * taperMid + 0.12 * S, 0.025 * S, 1, 2.55)), matTimber);
    girdleBeam.position.set(L.bldgX, midBeamY, 0);
    animGroup.add(girdleBeam);

    // 3. Flared Roof & Gables (ridgeAxis: 'x')
    const roofBaseY = L.wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('watermill_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(L.bldgX, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('watermill_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matDarkWood);
    ridgeBeam.position.set(L.bldgX, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`watermill_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(L.bldgX + sgn * (L.wallW * 0.45), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Front dormer grain-hoist beam & pulley (+Z roof slope)
    const hoistY = roofBaseY + L.pitchH * 0.56;
    const hoistZ = L.wallD * 0.5 + 0.52 * S;
    const hoistDormer = makeMesh('mill_hoist_dormer', makeRoundedBox(0.92 * S, 0.72 * S, 0.78 * S, 0.04 * S, 2, 2.5), matTimber);
    hoistDormer.position.set(L.bldgX + 0.22 * S, hoistY, L.wallD * 0.5 - 0.02 * S);
    animGroup.add(hoistDormer);
    const hoistRoof = makeMesh('mill_hoist_cap', makeRoundedBox(1.12 * S, 0.12 * S, 1.05 * S, 0.03 * S, 2, 2.45), matRoof);
    hoistRoof.position.set(L.bldgX + 0.22 * S, hoistY + 0.42 * S, L.wallD * 0.5 + 0.10 * S);
    hoistRoof.rotation.x = 0.16;
    animGroup.add(hoistRoof);
    makeStrutBetween('mill_hoist_beam', [L.bldgX + 0.22 * S, hoistY + 0.22 * S, L.wallD * 0.5 - 0.18 * S], [L.bldgX + 0.22 * S, hoistY + 0.22 * S, hoistZ + 0.22 * S], 0.065 * S, matDarkWood, { parent: animGroup, embed: 0.04 * S });
    const pulleyWheel = makeMesh('mill_hoist_pulley', makeLatheProfile([[0, -0.05 * S], [0.13 * S, -0.05 * S], [0.10 * S, 0], [0.13 * S, 0.05 * S], [0, 0.05 * S]], 14), matIron);
    pulleyWheel.rotation.z = Math.PI * 0.5;
    pulleyWheel.position.set(L.bldgX + 0.22 * S, hoistY + 0.06 * S, hoistZ + 0.08 * S);
    animGroup.add(pulleyWheel);
    makeStrutBetween('mill_hoist_rope', [L.bldgX + 0.22 * S, hoistY + 0.06 * S, hoistZ + 0.08 * S], [L.bldgX + 0.22 * S, hoistY - 0.52 * S, hoistZ + 0.08 * S], 0.016 * S, matSack, { parent: animGroup, embed: 0.02 * S });

    // 4. Front Entry Door, Porch Awning, Lantern & Windows
    const doorX = L.bldgX - 0.34 * S;
    const doorFrame = markNamedPart(makeMesh('watermill_front_door', makeRecessedPanel(1.02 * S, 1.66 * S, 0.24 * S, 0.10 * S, 0.16 * S, 0.02 * S), matDarkWood));
    doorFrame.position.set(doorX, L.wallBaseY + 0.84 * S, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(doorFrame);

    const doorStep = makeMesh('watermill_door_step', makeRoundedBox(1.22 * S, 0.16 * S, 0.44 * S, 0.03 * S, 2, 2.5), matStone);
    doorStep.position.set(doorX, L.plinthH + 0.06 * S, L.wallD * 0.5 + 0.22 * S);
    animGroup.add(doorStep);

    const porchRoof = makeMesh('watermill_porch_awning', makeRoundedBox(1.44 * S, 0.12 * S, 0.68 * S, 0.03 * S, 2, 2.4), matRoof);
    porchRoof.position.set(doorX, L.wallBaseY + 1.84 * S, L.wallD * 0.5 + 0.32 * S);
    porchRoof.rotation.x = 0.26;
    animGroup.add(porchRoof);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`porch_brace_${sgn > 0 ? 'l' : 'r'}`, [doorX + sgn * 0.54 * S, L.wallBaseY + 1.36 * S, L.wallD * 0.5], [doorX + sgn * 0.54 * S, L.wallBaseY + 1.76 * S, L.wallD * 0.5 + 0.52 * S], 0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    // Hanging porch lantern (night focal accent)
    const lantX = doorX + 0.58 * S;
    const lantZ = L.wallD * 0.5 + 0.34 * S;
    makeStrutBetween('porch_lantern_chain', [lantX, L.wallBaseY + 1.78 * S, lantZ], [lantX, L.wallBaseY + 1.54 * S, lantZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lantCap = makeMesh('porch_lantern_cap', makeRoundedBox(0.20 * S, 0.06 * S, 0.20 * S, 0.015 * S, 1, 2.5), matIron);
    lantCap.position.set(lantX, L.wallBaseY + 1.52 * S, lantZ);
    const lantCore = markNamedPart(makeMesh('porch_lantern_core', makeRoundedBox(0.14 * S, 0.20 * S, 0.14 * S, 0.02 * S, 1, 2.5), matGlow, false));
    lantCore.position.set(lantX, L.wallBaseY + 1.40 * S, lantZ);
    const lantBase = makeMesh('porch_lantern_base', makeRoundedBox(0.18 * S, 0.05 * S, 0.18 * S, 0.015 * S, 1, 2.5), matIron);
    lantBase.position.set(lantX, L.wallBaseY + 1.29 * S, lantZ);
    animGroup.add(lantCap, lantCore, lantBase);

    // Guild crest plaque above front door (512px drawCivilizationMotif)
    const crestMat = makeCanvasDecal('mat_mill_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.darkWood, primaryColor: pal.trim, accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('watermill_lintel_crest', doorFrame, crestMat, [0.42 * S, 0.42 * S], { face: '+z', offsetUV: [0, 0.54 * S], surfaceOffset: 0.012 * S, parent: animGroup });

    // Glowing mullioned windows (front, back, left)
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.84 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.64 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.88 * S, 0.09 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const winY = L.wallBaseY + 1.54 * S;
    const taperWin = 1 - (1 - L.wallTaper) * ((winY - L.wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const winSpecs = [
        [1, L.bldgX + L.wallW * 0.24, L.wallD * 0.5 * taperWin + 0.02 * S, 0, -slopeZ],
        [2, L.bldgX - 0.12 * S, -(L.wallD * 0.5 * taperWin + 0.02 * S), Math.PI, -slopeZ],
        [3, L.bldgX - (L.wallW * 0.5 * taperWin + 0.02 * S), 0.18 * S, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const wf = makeMesh(`mill_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`mill_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`mill_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.42 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose();

    // Asymmetric stone chimney on -X/-Z slope (back-3/4 & top-down focal anchor)
    const chimX = L.bldgX - L.wallW * 0.30;
    const chimZ = -L.wallD * 0.24;
    const chimH = L.wallH + L.pitchH + 0.38 * S;
    const chimney = markNamedPart(makeMesh('watermill_chimney', makeRoundedBox(0.64 * S, chimH, 0.64 * S, 0.05 * S, 2, 2.5, 0.88), matStone));
    chimney.position.set(chimX, L.wallBaseY + chimH * 0.5, chimZ);
    const chimCap = makeMesh('watermill_chimney_cap', makeRoundedBox(0.80 * S, 0.16 * S, 0.80 * S, 0.04 * S, 2, 2.5), matStone);
    chimCap.position.set(chimX, L.wallBaseY + chimH + 0.04 * S, chimZ);
    animGroup.add(chimney, chimCap);

    // 5. Stationary Axle Bearing Pier & Wall Housing (+X Millstream Side)
    const pierH = L.wheelY - L.plinthH + 0.14 * S;
    const axlePier = markNamedPart(makeMesh('wheel_axle_pier', makeRoundedBox(0.36 * S, pierH, 0.54 * S, 0.04 * S, 2, 2.45, 0.86), matStone));
    axlePier.position.set(outerCurbX, L.plinthH + pierH * 0.5 - 0.02 * S, 0);
    const bearingCapOuter = makeMesh('wheel_bearing_outer', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.32 * S, 0.03 * S, 1, 2.5)), matIron);
    bearingCapOuter.position.set(outerCurbX, L.wheelY, 0);
    const wallBearingX = L.bldgX + L.wallW * 0.5;
    const bearingWall = makeMesh('wheel_bearing_wall', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.42 * S, 0.44 * S, 0.03 * S, 1, 2.5)), matIron);
    bearingWall.position.set(wallBearingX + 0.04 * S, L.wheelY, 0);
    animGroup.add(axlePier, bearingCapOuter, bearingWall);

    // Stationary bridge axle shaft connecting wall to outer pier through wheel hub
    makeStrutBetween('wheel_axle_shaft', [wallBearingX - 0.14 * S, L.wheelY, 0], [outerCurbX + 0.06 * S, L.wheelY, 0], 0.10 * S, matIron, { parent: animGroup, embed: 0.04 * S });

    // 6. Articulated Rotary Waterwheel (rotor_pivot — Zeroed Rest Pose, Centered at Local [0,0,0])
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.wheelX, L.wheelY, 0], {
        role: 'waterwheel_rotor',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x' }
    }));

    const rHub = 0.24 * S;
    const rRimOut = L.rWheel * 0.88;
    const rRimIn = L.rWheel * 0.68;
    const rimSideX = L.wheelThick * 0.42;

    const hubGeo = makeLatheProfile([
        [0, -L.wheelThick * 0.54], [rHub * 0.78, -L.wheelThick * 0.54],
        [rHub, -L.wheelThick * 0.44], [rHub, L.wheelThick * 0.44],
        [rHub * 0.78, L.wheelThick * 0.54], [0, L.wheelThick * 0.54]
    ], 16);
    const hubMesh = markNamedPart(makeMesh('waterwheel_hub', hubGeo, matDarkWood));
    hubMesh.rotation.z = -Math.PI * 0.5;
    rotorPivot.add(hubMesh);

    const brassCapGeo = makeLatheProfile([[0, -0.05 * S], [rHub * 0.56, -0.05 * S], [rHub * 0.42, 0.06 * S], [0, 0.06 * S]], 12);
    const brassCap = makeMesh('waterwheel_hub_cap', brassCapGeo, matBrass);
    brassCap.rotation.z = -Math.PI * 0.5;
    brassCap.position.set(L.wheelThick * 0.54, 0, 0);
    rotorPivot.add(brassCap);

    // Sculpted beveled hollow wooden rims (makeBeveledExtrude along X with circular hole)
    const rimSegs = 24;
    const outerCircle = [];
    const innerCircle = [];
    for (let i = 0; i < rimSegs; i++) {
        const ang = (i / rimSegs) * Math.PI * 2;
        outerCircle.push([Math.cos(ang) * rRimOut, Math.sin(ang) * rRimOut]);
        innerCircle.push([Math.cos(ang) * rRimIn, Math.sin(ang) * rRimIn]);
    }
    const rimGeo = makeBeveledExtrude(outerCircle, 0.11 * S, 0.02 * S, { axis: 'x', holes: [innerCircle] });
    for (const [ri, rx] of [-rimSideX, rimSideX].entries()) {
        const rim = makeMesh(`waterwheel_rim_${ri === 0 ? 'in' : 'out'}`, rimGeo, matTimber);
        rim.position.set(rx, 0, 0);
        rotorPivot.add(rim);
    }
    rimGeo.dispose();

    // Radial spokes (4 crossed pairs = 8 spoke arms)
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, rRimOut * 1.84, 0.13 * S, 0.02 * S, 1, 2.5));
    for (let s = 0; s < 4; s++) {
        const ang = (s / 4) * Math.PI;
        for (const [si, rx] of [-rimSideX * 0.92, rimSideX * 0.92].entries()) {
            const sp = makeMesh(`waterwheel_spoke_${s + 1}_${si === 0 ? 'in' : 'out'}`, spokeGeo, matDarkWood);
            sp.position.set(rx, 0, 0);
            sp.rotation.x = ang;
            rotorPivot.add(sp);
        }
    }
    spokeGeo.dispose();

    // Parametric paddles (driven by wheelPaddles structure knob: 8 / 10 / 12)
    const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelThick, 0.28 * S, 0.075 * S, 0.018 * S, 1, 2.5));
    const bracketGeo = makeRoundedBox(L.wheelThick + 0.04 * S, 0.07 * S, 0.095 * S, 0.012 * S, 1, 2.5);
    const rPaddleMid = (rRimIn + L.rWheel) * 0.51;
    for (let p = 0; p < wheelPaddles; p++) {
        const ang = (p / wheelPaddles) * Math.PI * 2;
        const py = Math.cos(ang) * rPaddleMid;
        const pz = Math.sin(ang) * rPaddleMid;
        const pad = makeMesh(`waterwheel_paddle_${p + 1}`, paddleGeo, matTimber);
        pad.position.set(0, py, pz);
        pad.rotation.x = ang;
        rotorPivot.add(pad);

        if (p % 2 === 0) {
            const brk = makeMesh(`waterwheel_bracket_${p + 1}`, bracketGeo, matIron);
            brk.position.set(0, Math.cos(ang) * (rRimOut - 0.04 * S), Math.sin(ang) * (rRimOut - 0.04 * S));
            brk.rotation.x = ang;
            rotorPivot.add(brk);
        }
    }
    paddleGeo.dispose();
    bracketGeo.dispose();

    // 7. Structure Knob Assembly: Elevated Millrace Sluice Flume + Grain Sacks + Barrel + Faction Banner
    if (hasSluiceAndSacks) {
        const sluiceY = L.wheelY + L.rWheel * 0.86;
        const sluiceLen = 1.62 * S;
        const sluiceZ = -L.plinthD * 0.5 + sluiceLen * 0.5 + 0.16 * S;
        const sluiceTrough = markNamedPart(makeMesh('millrace_sluice_flume', makeRecessedPanel(L.wheelThick * 0.86, 0.24 * S, sluiceLen, 0.06 * S, 0.14 * S, 0.016 * S, { upAxis: '+y' }), matTimber));
        sluiceTrough.position.set(L.wheelX, sluiceY, sluiceZ);
        sluiceTrough.rotation.x = 0.08;
        animGroup.add(sluiceTrough);

        const sluiceWater = makeMesh('millrace_sluice_water', makeRoundedBox(L.wheelThick * 0.68, 0.06 * S, sluiceLen - 0.06 * S, 0.015 * S, 1, 2.5), matWater, false);
        sluiceWater.position.set(L.wheelX, sluiceY + 0.04 * S, sluiceZ);
        sluiceWater.rotation.x = 0.08;
        animGroup.add(sluiceWater);

        // Timber trestle supports anchored firmly on inner/outer curbs
        const trestleZ = -L.plinthD * 0.5 + 0.44 * S;
        makeStrutBetween('sluice_trestle_in', [innerCurbX, L.plinthH + 0.18 * S, trestleZ], [L.wheelX - L.wheelThick * 0.34, sluiceY - 0.08 * S, trestleZ], 0.065 * S, matDarkWood, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('sluice_trestle_out', [outerCurbX, L.plinthH + 0.18 * S, trestleZ], [L.wheelX + L.wheelThick * 0.34, sluiceY - 0.08 * S, trestleZ], 0.065 * S, matDarkWood, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('sluice_trestle_cross', [innerCurbX, L.plinthH + 0.85 * S, trestleZ], [outerCurbX, L.plinthH + 0.85 * S, trestleZ], 0.045 * S, matTimber, { parent: animGroup, embed: 0.03 * S });

        // Grain sacks & wooden flour barrel clamped strictly inside front -X plinth
        const sackBaseX = Math.max(-L.plinthW * 0.5 + 0.52 * S, L.bldgX - L.wallW * 0.5 + 0.24 * S);
        const sackBaseZ = Math.min(L.plinthD * 0.5 - 0.48 * S, L.wallD * 0.5 + 0.24 * S);
        const sackGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 1.22, scaleZ: 0.96 });
        for (const [si, dx, dz, tilt] of [[1, 0, 0, 0.12], [2, 0.34 * S, 0.08 * S, -0.15]]) {
            const sk = makeMesh(`grain_sack_${si}`, sackGeo, matSack);
            sk.position.set(sackBaseX + dx, L.plinthH + 0.25 * S, sackBaseZ + dz);
            sk.rotation.z = tilt;
            animGroup.add(sk);
        }
        sackGeo.dispose();

        const rBarrel = 0.22 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [rBarrel * 0.84, 0], [rBarrel, 0.28 * S], [rBarrel * 0.84, 0.56 * S], [0, 0.56 * S]
        ], 14);
        const barrelX = Math.max(-L.plinthW * 0.5 + 0.42 * S, L.bldgX - L.wallW * 0.5 - 0.26 * S);
        const barrelZ = 0.85 * S;
        const barrel = markNamedPart(makeMesh('flour_barrel', barrelGeo, matTimber));
        barrel.position.set(barrelX, L.plinthH + 0.02 * S, barrelZ);
        animGroup.add(barrel);

        const hoopGeo = makeLatheProfile([[rBarrel * 0.90, 0], [rBarrel * 0.98, 0], [rBarrel * 0.98, 0.045 * S], [rBarrel * 0.90, 0.045 * S]], 14);
        for (const [hi, hy] of [0.12 * S, 0.40 * S].entries()) {
            const hoop = makeMesh(`barrel_hoop_${hi + 1}`, hoopGeo, matIron);
            hoop.position.set(barrelX, L.plinthH + hy, barrelZ);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        // RTS Faction Banner pole on front-left plinth corner
        const poleX = -L.plinthW * 0.5 + 0.42 * S;
        const poleZ = L.plinthD * 0.5 - 0.44 * S;
        makeStrutBetween('faction_banner_pole', [poleX, L.plinthH - 0.02 * S, poleZ], [poleX, L.plinthH + 2.38 * S, poleZ], 0.036 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
        const finial = makeMesh('faction_banner_finial', makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
        finial.position.set(poleX, L.plinthH + 2.42 * S, poleZ);
        const crossbar = makeMesh('faction_banner_bar', makeRoundedBox(0.56 * S, 0.045 * S, 0.045 * S, 0.01 * S, 1, 2.5), matBrass);
        crossbar.position.set(poleX + 0.24 * S, L.plinthH + 2.22 * S, poleZ);
        const clothGeo = makeSubdividedSheet(0.46 * S, 0.92 * S, 0.022 * S, { segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72, pleatAmp: 0.025 * S, pleatCount: 2, centered: false });
        const bannerCloth = markNamedPart(makeMesh('faction_banner_cloth', clothGeo, matBanner));
        bannerCloth.position.set(poleX + 0.26 * S, L.plinthH + 2.20 * S, poleZ);
        animGroup.add(finial, crossbar, bannerCloth);
    }

    // 8. Plinth Bushes & Back Woodpile (Back-3/4 Polish)
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.24, scaleY: 0.80, scaleZ: 1.12 });
    const bushCoords = [
        [L.bldgX + L.wallW * 0.34, L.wallD * 0.5 + 0.28 * S],
        [Math.max(-L.plinthW * 0.5 + 0.44 * S, L.bldgX - L.wallW * 0.5 - 0.16 * S), -L.wallD * 0.32]
    ];
    for (const [bi, [bx, bz]] of bushCoords.entries()) {
        const bush = makeMesh(`watermill_bush_${bi + 1}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.18 * S, bz);
        bush.rotation.y = (rand() - 0.5) * 0.6;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const logGeo = makeRoundedBox(0.68 * S, 0.15 * S, 0.16 * S, 0.05 * S, 1, 2.5);
    const logZ = -(L.wallD * 0.5 + 0.24 * S);
    for (const [li, dx, dy] of [[1, 0, 0.08 * S], [2, 0.18 * S, 0.08 * S], [3, 0.09 * S, 0.21 * S]]) {
        const lg = makeMesh(`back_woodlog_${li}`, logGeo, matTimber);
        lg.position.set(L.bldgX + 0.42 * S + dx, L.plinthH + dy, logZ);
        lg.rotation.y = (rand() - 0.5) * 0.14;
        animGroup.add(lg);
    }
    logGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [doorX, L.plinthH + 0.14 * S, L.wallD * 0.5 + 0.46 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.bldgX, roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [L.channelX, L.plinthH + 0.08 * S, -L.plinthD * 0.5], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.channelX, L.plinthH + 0.08 * S, L.plinthD * 0.5], [0, 0, 0], { accepts: ['pipe_port'] });

    addCollider({
        name: 'col_mill_base', type: 'box', parentNode: animGroup,
        center: [L.bldgX, L.wallBaseY + L.wallH * 0.5, 0],
        halfExtents: [L.wallW * 0.52, L.wallH * 0.52, L.wallD * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_mill_roof', type: 'box', parentNode: animGroup,
        center: [L.bldgX, roofBaseY + L.pitchH * 0.5, 0],
        halfExtents: [L.roofW * 0.50, L.pitchH * 0.52, L.roofD * 0.48],
        layer: 'architecture'
    });
    addAutoCollider(rotorPivot, { name: 'col_waterwheel', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}