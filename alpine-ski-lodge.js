// Asset: alpine_ski_lodge | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (static_diorama) | Vinyl Chibi Alpine Chalet Diorama
export const meta = {
    id: 'alpine_ski_lodge',
    name: 'Alpine Ski Lodge',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'ski_lodge', 'chalet', 'winter', 'arctic', 'snow', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_snow', options: ['cedar_snow', 'pine_chalet', 'crimson_alps'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.6, step: 0.35 },
        hasSkiRackAndChimney: { type: 'boolean', group: 'structure', default: true },
        hasUpperBalcony: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cedar Alpine Lodge',
            values: { colorway: 'cedar_snow', accentColor: '', footprintWidth: 4.8, hasSkiRackAndChimney: true, hasUpperBalcony: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Cozy Trail Cabin',
            values: { colorway: 'pine_chalet', accentColor: '', footprintWidth: 4.2, hasSkiRackAndChimney: false, hasUpperBalcony: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Summit Chalet',
            values: { colorway: 'crimson_alps', accentColor: '', footprintWidth: 5.6, hasSkiRackAndChimney: true, hasUpperBalcony: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Fireside Night Lodge',
            values: { colorway: 'cedar_snow', accentColor: '#FF9E2C', footprintWidth: 4.8, hasSkiRackAndChimney: true, hasUpperBalcony: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Balcony Chalet',
            values: { colorway: 'pine_chalet', accentColor: '#38D9FF', footprintWidth: 5.25, hasSkiRackAndChimney: false, hasUpperBalcony: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['alpine_ski_lift_tower', 'snowy_pine_cluster', 'wooden_snowmobile_shed', 'winter_trail_signpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_snow', 'pine_chalet', 'crimson_alps'], 'cedar_snow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.6, 4.8);
    const hasSkiRackAndChimney = options.hasSkiRackAndChimney !== undefined ? Boolean(options.hasSkiRackAndChimney) : true;
    const hasUpperBalcony = options.hasUpperBalcony !== undefined ? Boolean(options.hasUpperBalcony) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasSkiRackAndChimney, hasUpperBalcony, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_snow: { log: '#A56D3F', timber: '#5E3A20', stone: '#737D8A', roof: '#3D5166', ski: '#D64545', skiAlt: '#2F7CD6', glow: '#FF9E2C' },
        pine_chalet: { log: '#8B6540', timber: '#47301C', stone: '#687378', roof: '#2E5C4A', ski: '#E8A838', skiAlt: '#329668', glow: '#FFB845' },
        crimson_alps: { log: '#985E3A', timber: '#4E2C1A', stone: '#6B6F7A', roof: '#8A323E', ski: '#2F7CD6', skiAlt: '#F0C445', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_snow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.45) * S,
        plinthH: 0.26 * S,
        plinthD: 5.15 * S,
        wallW: footprintWidth * S,
        wallH: 2.75 * S,
        wallD: 3.55 * S,
        dadoH: 0.64 * S,
        roofW: (footprintWidth + 1.05) * S,
        roofD: 4.55 * S,
        pitchH: 2.15 * S,
        roofThick: 0.16 * S,
        roofSag: 0.08 * S,
        snowThick: 0.18 * S,
        hasSkiRackAndChimney: hasSkiRackAndChimney ? 1 : 0,
        hasUpperBalcony: hasUpperBalcony ? 1 : 0
    });

    const matLog = makeMat('mat_lodge_log', 'wood_natural', { color: pal.log, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matTimber = makeMat('mat_lodge_timber', 'secondary_trim', { color: pal.timber, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matStone = makeMat('mat_lodge_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matRoof = makeMat('mat_lodge_roof', 'primary_surface', { color: pal.roof, roughness: 0.64, metalness: 0.06, microKind: 'roof_tiles' });
    const matSnow = makeMat('mat_lodge_snow', 'primary_surface', { color: '#EEF5FB', roughness: 0.86, metalness: 0.02 });
    const matIron = makeMat('mat_lodge_iron', 'metal_hardware', { color: '#383F4A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matPine = makeMat('mat_lodge_pine', 'primary_surface', { color: '#2E6F40', roughness: 0.84, metalness: 0.02 });
    const matSkiA = makeMat('mat_lodge_ski_a', 'cloth_accent', { color: pal.ski, roughness: 0.34, metalness: 0.08 });
    const matSkiB = makeMat('mat_lodge_ski_b', 'cloth_accent', { color: pal.skiAlt, roughness: 0.34, metalness: 0.08 });
    const matGlow = makeMat('mat_lodge_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_snow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lodge_log) matByName.mat_lodge_log.color.set(p.log);
        if (matByName.mat_lodge_timber) matByName.mat_lodge_timber.color.set(p.timber);
        if (matByName.mat_lodge_stone) matByName.mat_lodge_stone.color.set(p.stone);
        if (matByName.mat_lodge_roof) matByName.mat_lodge_roof.color.set(p.roof);
        if (matByName.mat_lodge_ski_a) matByName.mat_lodge_ski_a.color.set(p.ski);
        if (matByName.mat_lodge_ski_b) matByName.mat_lodge_ski_b.color.set(p.skiAlt);
        if (matByName.mat_lodge_window_glow) {
            matByName.mat_lodge_window_glow.color.set(g);
            setDayEmissive(matByName.mat_lodge_window_glow, g, 0.24);
            setNightEmissive(matByName.mat_lodge_window_glow, g, 1.50);
        }
    });

    // Plinth base & stepped snow blanket
    const plinth = markNamedPart(makeMesh('lodge_plinth_stone', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const snowCapH = 0.09 * S;
    const plinthSnow = markNamedPart(makeMesh('lodge_plinth_snow', makeRoundedBox(L.plinthW - 0.14 * S, snowCapH, L.plinthD - 0.14 * S, 0.04 * S, 2, 2.35), matSnow));
    plinthSnow.position.set(0, L.plinthH + snowCapH * 0.35, 0);
    animGroup.add(plinthSnow);

    const plinthTopY = L.plinthH + snowCapH * 0.85;
    const wallBaseY = plinthTopY - 0.03 * S;

    // Tapered chalet walls & stone dado
    const wallMesh = markNamedPart(makeMesh('lodge_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, 0.94), matLog));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDado = markNamedPart(makeMesh('lodge_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, L.dadoH, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone));
    stoneDado.position.set(0, wallBaseY + L.dadoH * 0.5, 0);
    animGroup.add(stoneDado);

    // Chunky corner timber posts & mid-story chalet belt beam
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.04 * S, 0.24 * S, 0.04 * S, 2, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`lodge_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    const beltY = wallBaseY + 1.82 * S;
    const beltTaper = 1 - 0.06 * ((beltY - wallBaseY) / L.wallH);
    const beltBeam = makeMesh('lodge_mid_belt_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * beltTaper + 0.16 * S, 0.14 * S, L.wallD * beltTaper + 0.16 * S, 0.03 * S, 2, 2.5)), matTimber);
    beltBeam.position.set(0, beltY, 0);
    animGroup.add(beltBeam);

    // Flared alpine roof (ridgeAxis: 'x') + thick snow blanket
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('lodge_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const roofSnow = markNamedPart(makeMesh('lodge_roof_snow_blanket', makeFlaredRoof(L.roofW + 0.08 * S, L.pitchH, L.roofD + 0.08 * S, L.snowThick, L.roofSag, { ridgeAxis: 'x' }), matSnow));
    roofSnow.position.set(0, roofBaseY + 0.13 * S, 0);
    animGroup.add(roofSnow);

    const ridgeBeam = makeMesh('lodge_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.22 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    // Protruding alpine roof purlins under left/right gables
    const purlinGeo = makeRoundedBox(L.roofW + 0.18 * S, 0.14 * S, 0.14 * S, 0.03 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const pz = sz * (L.wallD * 0.34);
        const py = roofBaseY + evalFlaredRoofY(L.wallW * 0.45, pz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') - 0.12 * S;
        const purlin = makeMesh(`lodge_roof_purlin_${sz > 0 ? 'f' : 'b'}`, purlinGeo, matTimber);
        purlin.position.set(0, py, pz);
        animGroup.add(purlin);
    }
    purlinGeo.dispose();

    // Watertight gable end walls matching evalFlaredRoofY(..., 'x')
    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`lodge_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matLog);
        g.position.set(sgn * (L.wallW * 0.445), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Recessed front entry door, steps, snow-capped porch canopy & hanging lantern
    const doorX = -0.45 * S;
    const doorZ = L.wallD * 0.5 + 0.05 * S;
    const doorFrame = markNamedPart(makeMesh('lodge_front_door', makeRecessedPanel(1.12 * S, 1.76 * S, 0.26 * S, 0.11 * S, 0.18 * S, 0.022 * S), matTimber));
    doorFrame.position.set(doorX, wallBaseY + 0.88 * S, doorZ);
    animGroup.add(doorFrame);

    const doorKnob = makeMesh('lodge_door_handle', makeRoundedBox(0.06 * S, 0.16 * S, 0.07 * S, 0.02 * S, 1, 2.5), matIron);
    doorKnob.position.set(doorX + 0.34 * S, wallBaseY + 0.88 * S, doorZ + 0.02 * S);
    animGroup.add(doorKnob);

    const step1Z = Math.min(L.plinthD * 0.5 - 0.24 * S, L.wallD * 0.5 + 0.38 * S);
    const entryStep = makeMesh('lodge_entry_step', makeRoundedBox(1.36 * S, 0.14 * S, 0.44 * S, 0.03 * S, 2, 2.4), matStone);
    entryStep.position.set(doorX, plinthTopY + 0.04 * S, step1Z);
    animGroup.add(entryStep);

    const porchAwning = makeMesh('lodge_porch_awning', makeRoundedBox(1.62 * S, 0.12 * S, 0.78 * S, 0.03 * S, 2, 2.4), matRoof);
    porchAwning.position.set(doorX, wallBaseY + 1.92 * S, L.wallD * 0.5 + 0.38 * S);
    porchAwning.rotation.x = 0.26;
    animGroup.add(porchAwning);

    const porchSnow = makeMesh('lodge_porch_snow', makeRoundedBox(1.56 * S, 0.10 * S, 0.72 * S, 0.04 * S, 2, 2.3), matSnow);
    porchSnow.position.set(doorX, wallBaseY + 2.00 * S, L.wallD * 0.5 + 0.40 * S);
    porchSnow.rotation.x = 0.26;
    animGroup.add(porchSnow);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `lodge_porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [doorX + sgn * 0.64 * S, wallBaseY + 1.42 * S, L.wallD * 0.5],
            [doorX + sgn * 0.64 * S, wallBaseY + 1.84 * S, L.wallD * 0.5 + 0.64 * S],
            0.048 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // Hanging porch lantern bridged to porch awning
    const lantX = doorX + 0.52 * S;
    const lantZ = L.wallD * 0.5 + 0.52 * S;
    makeStrutBetween('lodge_lantern_chain', [lantX, wallBaseY + 1.84 * S, lantZ], [lantX, wallBaseY + 1.62 * S, lantZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lanternCap = makeMesh('lodge_lantern_cap', makeRoundedBox(0.20 * S, 0.08 * S, 0.20 * S, 0.02 * S, 1, 2.5), matIron);
    lanternCap.position.set(lantX, wallBaseY + 1.60 * S, lantZ);
    const lanternCore = makeMesh('lodge_lantern_core', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.03 * S, 1, 2.4), matGlow, false);
    lanternCore.position.set(lantX, wallBaseY + 1.48 * S, lantZ);
    animGroup.add(lanternCap, lanternCore);

    // Recessed glowing windows around all 4 facades + attic gables
    const winFrameGeo = makeRecessedPanel(0.86 * S, 0.90 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.66 * S, 0.70 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.98 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const sillSnowGeo = makeRoundedBox(0.92 * S, 0.06 * S, 0.18 * S, 0.025 * S, 1, 2.3);

    const winY = wallBaseY + 1.24 * S;
    const taperAtWin = 1 - 0.06 * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * 0.06, L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * 0.06, L.wallH);

    const winPlacements = [
        [1, 1.08 * S, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, -0.78 * S, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [3, 0.82 * S, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [4, L.wallW * 0.5 * taperAtWin + 0.02 * S, 0.20 * S, Math.PI * 0.5, -slopeX],
        [5, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0.20 * S, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winPlacements) {
        const wf = makeMesh(`lodge_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`lodge_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`lodge_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.45 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        const wSnow = makeMesh(`lodge_win_snow_${wi}`, sillSnowGeo, matSnow);
        wSnow.position.set(wx + Math.sin(ry) * 0.06 * S, winY - 0.39 * S, wz + Math.cos(ry) * 0.06 * S);
        wSnow.rotation.y = ry;
        animGroup.add(wf, wg, ws, wSnow);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose(); sillSnowGeo.dispose();

    // Gable-end attic windows (left & right)
    const atticFrameGeo = makeRecessedPanel(0.68 * S, 0.72 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.015 * S);
    const atticGlassGeo = makeRoundedBox(0.50 * S, 0.54 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const ry = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        const ax = sgn * (L.wallW * 0.445 + 0.10 * S);
        const ay = roofBaseY + L.pitchH * 0.42;
        const af = makeMesh(`lodge_attic_frame_${sgn > 0 ? 'l' : 'r'}`, atticFrameGeo, matTimber);
        af.position.set(ax, ay, 0);
        af.rotation.y = ry;
        const ag = makeMesh(`lodge_attic_glass_${sgn > 0 ? 'l' : 'r'}`, atticGlassGeo, matGlow, false);
        ag.position.set(ax + sgn * 0.02 * S, ay, 0);
        ag.rotation.y = ry;
        animGroup.add(af, ag);
    }
    atticFrameGeo.dispose(); atticGlassGeo.dispose();

    // Alpine lodge crest signboard + 512px canvas decal
    const plaqueBoard = markNamedPart(makeMesh('lodge_sign_plaque', makeRoundedBox(1.16 * S, 0.44 * S, 0.10 * S, 0.025 * S, 2, 2.5), matTimber));
    plaqueBoard.position.set(0.95 * S, wallBaseY + 2.24 * S, L.wallD * 0.5 * 0.95 + 0.06 * S);
    animGroup.add(plaqueBoard);

    const lodgeCrestMat = makeCanvasDecal('mat_lodge_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#F3D27A', accentColor: pal.roof });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SKI LODGE', w * 0.5, h * 0.80, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12 });
    mountSurfaceDecal('lodge_crest_decal', plaqueBoard, lodgeCrestMat, [1.02 * S, 0.36 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    // Optional upper alpine balcony (structure knob 1)
    if (hasUpperBalcony) {
        const balW = Math.min(L.wallW * 0.52, 2.35 * S);
        const balD = 0.72 * S;
        const balX = -0.35 * S;
        const balY = wallBaseY + 2.02 * S;
        const balZ = L.wallD * 0.5 * 0.95 + balD * 0.5 - 0.04 * S;

        const balDeck = markNamedPart(makeMesh('lodge_balcony_deck', makeRoundedBox(balW, 0.12 * S, balD, 0.025 * S, 2, 2.5), matTimber));
        balDeck.position.set(balX, balY, balZ);
        animGroup.add(balDeck);

        const railH = 0.52 * S;
        const railFrontZ = balZ + balD * 0.5 - 0.06 * S;
        const topRailF = makeMesh('lodge_balcony_rail_f', makeRoundedBox(balW + 0.04 * S, 0.08 * S, 0.09 * S, 0.02 * S, 1, 2.5), matTimber);
        topRailF.position.set(balX, balY + railH, railFrontZ);
        const railSnowF = makeMesh('lodge_balcony_rail_snow', makeRoundedBox(balW, 0.05 * S, 0.08 * S, 0.02 * S, 1, 2.3), matSnow);
        railSnowF.position.set(balX, balY + railH + 0.05 * S, railFrontZ);
        animGroup.add(topRailF, railSnowF);

        const sideRailGeo = makeRoundedBox(0.08 * S, 0.08 * S, balD, 0.02 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const sr = makeMesh(`lodge_balcony_rail_${sgn > 0 ? 'l' : 'r'}`, sideRailGeo, matTimber);
            sr.position.set(balX + sgn * (balW * 0.5 - 0.04 * S), balY + railH, balZ);
            animGroup.add(sr);
            makeStrutBetween(
                `lodge_balcony_corbel_${sgn > 0 ? 'l' : 'r'}`,
                [balX + sgn * (balW * 0.38), balY - 0.42 * S, L.wallD * 0.5 * 0.95],
                [balX + sgn * (balW * 0.38), balY - 0.04 * S, railFrontZ - 0.08 * S],
                0.045 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
            );
        }
        sideRailGeo.dispose();

        const balusterGeo = makeRoundedBox(0.065 * S, railH, 0.065 * S, 0.015 * S, 1, 2.5);
        const balusterCount = 5;
        for (let bi = 0; bi < balusterCount; bi++) {
            const u = balusterCount > 1 ? (bi / (balusterCount - 1)) - 0.5 : 0;
            const b = makeMesh(`lodge_balcony_baluster_${bi + 1}`, balusterGeo, matTimber);
            b.position.set(balX + u * (balW - 0.14 * S), balY + railH * 0.5, railFrontZ);
            animGroup.add(b);
        }
        balusterGeo.dispose();
    }

    // Frosted vinyl alpine pine tree on left-front plinth (strictly clamped inside plinth)
    const treeX = -(L.plinthW * 0.5 - 0.62 * S);
    const treeZ = L.plinthD * 0.5 - 0.68 * S;
    const rTrunkBot = 0.16 * S;
    const rTrunkTop = 0.09 * S;
    const trunkPts = [[0, 0], [rTrunkBot, 0], [rTrunkBot * 0.82, 0.22 * S], [rTrunkTop, 0.78 * S], [0, 0.78 * S]];
    const pineTrunk = markNamedPart(makeMesh('lodge_pine_trunk', makeLatheProfile(trunkPts, 10), matTimber));
    pineTrunk.position.set(treeX, plinthTopY - 0.03 * S, treeZ);
    animGroup.add(pineTrunk);

    const pineTiers = [
        { r: 0.52 * S, y: plinthTopY + 0.82 * S, sy: 0.85 },
        { r: 0.40 * S, y: plinthTopY + 1.32 * S, sy: 0.90 },
        { r: 0.26 * S, y: plinthTopY + 1.74 * S, sy: 0.98 }
    ];
    for (let ti = 0; ti < pineTiers.length; ti++) {
        const t = pineTiers[ti];
        const tier = makeMesh(`lodge_pine_canopy_${ti + 1}`, makeSmoothBlob(t.r, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.05, scaleY: t.sy, scaleZ: 1.05, seed: 21 + ti }), matPine);
        tier.position.set(treeX, t.y, treeZ);
        tier.rotation.y = (rand() - 0.5) * 0.4;
        const snowCap = makeMesh(`lodge_pine_snow_${ti + 1}`, makeSmoothBlob(t.r * 0.76, { wSeg: 10, hSeg: 6, amp: 0.08, scaleX: 1.02, scaleY: 0.46, scaleZ: 1.02, seed: 41 + ti }), matSnow);
        snowCap.position.set(treeX, t.y + t.r * t.sy * 0.44, treeZ);
        animGroup.add(tier, snowCap);
    }

    // Optional asymmetric chimney, ski rack & firewood stack (structure knob 2)
    let chimneyTopY = roofBaseY + L.pitchH + 0.45 * S;
    let chimX = L.wallW * 0.34;
    let chimZ = -L.wallD * 0.22;
    if (hasSkiRackAndChimney) {
        const chimH = L.wallH + L.pitchH + 0.52 * S;
        const chimney = markNamedPart(makeMesh('lodge_stone_chimney', makeRoundedBox(0.74 * S, chimH, 0.74 * S, 0.06 * S, 2, 2.5, 0.88), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('lodge_chimney_cap', makeRoundedBox(0.92 * S, 0.18 * S, 0.92 * S, 0.04 * S, 2, 2.5), matStone);
        chimCap.position.set(chimX, wallBaseY + chimH + 0.04 * S, chimZ);
        const chimSnow = makeMesh('lodge_chimney_snow', makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 6, amp: 0.09, scaleX: 1.35, scaleY: 0.42, scaleZ: 1.35, seed: 77 }), matSnow);
        chimSnow.position.set(chimX - 0.08 * S, wallBaseY + chimH + 0.18 * S, chimZ + 0.06 * S);
        const fluePts = [[0, 0], [0.16 * S, 0], [0.14 * S, 0.28 * S], [0.17 * S, 0.30 * S], [0, 0.30 * S]];
        const chimFlue = makeMesh('lodge_chimney_flue', makeLatheProfile(fluePts, 10), matIron);
        chimFlue.position.set(chimX, wallBaseY + chimH + 0.10 * S, chimZ);
        chimneyTopY = wallBaseY + chimH + 0.42 * S;
        animGroup.add(chimney, chimCap, chimSnow, chimFlue);

        // Outdoor ski rack clamped cleanly inside right-front plinth
        const rackX = Math.min(L.plinthW * 0.5 - 0.58 * S, L.wallW * 0.5 + 0.12 * S);
        const rackZ = L.plinthD * 0.5 - 0.64 * S;
        const rackPostGeo = makeRoundedBox(0.08 * S, 0.92 * S, 0.08 * S, 0.02 * S, 1, 2.5);
        for (const dx of [-0.42 * S, 0.42 * S]) {
            const rp = makeMesh(`lodge_ski_rack_post_${dx > 0 ? 'l' : 'r'}`, rackPostGeo, matTimber);
            rp.position.set(rackX + dx, plinthTopY + 0.44 * S, rackZ);
            animGroup.add(rp);
        }
        rackPostGeo.dispose();
        makeStrutBetween('lodge_ski_rack_bar', [rackX - 0.44 * S, plinthTopY + 0.78 * S, rackZ], [rackX + 0.44 * S, plinthTopY + 0.78 * S, rackZ], 0.036 * S, matTimber, { parent: animGroup, embed: 0.03 * S });

        const skiGeo = makeRoundedBox(0.11 * S, 1.48 * S, 0.035 * S, 0.015 * S, 2, 2.4);
        const skiConfigs = [
            { dx: -0.26 * S, mat: matSkiA, tilt: -0.14 },
            { dx: -0.12 * S, mat: matSkiA, tilt: -0.14 },
            { dx: 0.10 * S, mat: matSkiB, tilt: -0.11 },
            { dx: 0.24 * S, mat: matSkiB, tilt: -0.11 }
        ];
        for (let si = 0; si < skiConfigs.length; si++) {
            const sc = skiConfigs[si];
            const ski = makeMesh(`lodge_ski_${si + 1}`, skiGeo, sc.mat);
            ski.position.set(rackX + sc.dx, plinthTopY + 0.70 * S, rackZ + 0.08 * S);
            ski.rotation.x = sc.tilt;
            animGroup.add(ski);
        }
        skiGeo.dispose();

        // Stacked firewood logs tucked against left side wall inside plinth
        const logX = -(L.wallW * 0.5 + 0.24 * S);
        const logZ = -0.58 * S;
        const firewoodGeo = makeRoundedBox(0.32 * S, 0.14 * S, 0.62 * S, 0.05 * S, 1, 2.3);
        for (let li = 0; li < 3; li++) {
            const fw = makeMesh(`lodge_firewood_${li + 1}`, firewoodGeo, matLog);
            fw.position.set(logX + (li === 2 ? 0.02 * S : (li - 0.5) * 0.14 * S), plinthTopY + 0.07 * S + (li === 2 ? 0.12 * S : 0), logZ);
            fw.rotation.y = (rand() - 0.5) * 0.06;
            animGroup.add(fw);
        }
        firewoodGeo.dispose();
    }

    // Standard sockets obeying Building Bounded-Autonomy Protocol
    addSocket('front_entry', animGroup, [doorX, plinthTopY, step1Z + 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    if (hasSkiRackAndChimney) {
        addSocket('vfx_exhaust', animGroup, [chimX, chimneyTopY, chimZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });
    }

    // Analytical colliders
    addAutoCollider([plinth, wallMesh], { name: 'col_lodge_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_lodge_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}