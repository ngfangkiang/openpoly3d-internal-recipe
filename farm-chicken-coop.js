// Asset: farm_chicken_coop | Pack: farm | OpenPoly3D V1.0 Recipe
// 2x2m grid-locked vinyl_chibi farmyard chicken coop diorama with elevated timber house, ramp, nest box & run fence.

export const meta = {
    id: 'farm_chicken_coop',
    name: 'Farm Chicken Coop',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'grid_modular_2m'],
    sceneTags: ['farm', 'chicken_coop', 'barn', 'livestock', 'rural', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'barn_red', options: ['barn_red', 'honey_oak', 'sage_cottage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coopWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.94, max: 1.16, step: 0.02 },
        coopHeight: { type: 'number', group: 'proportion', default: 0.86, min: 0.74, max: 0.98, step: 0.02 },
        roofStyle: { type: 'select', group: 'structure', default: 'gabled_shingle', options: ['gabled_shingle', 'cupola_barn'] },
        hasRunFenceAndNestBox: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Barn Red Coop', values: { colorway: 'barn_red', accentColor: '', coopWidth: 1.06, coopHeight: 0.86, roofStyle: 'gabled_shingle', hasRunFenceAndNestBox: true, nightMode: false } },
        compact_min: { label: 'Compact Oak Coop', values: { colorway: 'honey_oak', accentColor: '', coopWidth: 0.94, coopHeight: 0.74, roofStyle: 'gabled_shingle', hasRunFenceAndNestBox: false, nightMode: false } },
        grand_max: { label: 'Grand Cupola Coop', values: { colorway: 'barn_red', accentColor: '', coopWidth: 1.16, coopHeight: 0.98, roofStyle: 'cupola_barn', hasRunFenceAndNestBox: true, nightMode: false } },
        night_or_state: { label: 'Lantern Lit Coop', values: { colorway: 'sage_cottage', accentColor: '#FF9E2C', coopWidth: 1.08, coopHeight: 0.86, roofStyle: 'gabled_shingle', hasRunFenceAndNestBox: true, nightMode: true } },
        alt_silhouette: { label: 'Open Cupola Loft', values: { colorway: 'honey_oak', accentColor: '#FF9E2C', coopWidth: 1.02, coopHeight: 0.92, roofStyle: 'cupola_barn', hasRunFenceAndNestBox: false, nightMode: false } }
    },
    relatedAssets: ['farm_hay_barn', 'farm_windmill_tower', 'farm_wooden_silo', 'farm_vegetable_patch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['barn_red', 'honey_oak', 'sage_cottage'], 'barn_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coopWidth = clamp(options.coopWidth, 0.94, 1.16, 1.06);
    const coopHeight = clamp(options.coopHeight, 0.74, 0.98, 0.86);
    const roofStyle = pick(options.roofStyle, ['gabled_shingle', 'cupola_barn'], 'gabled_shingle');
    const hasRunFenceAndNestBox = options.hasRunFenceAndNestBox !== undefined ? Boolean(options.hasRunFenceAndNestBox) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, coopWidth, coopHeight, roofStyle, hasRunFenceAndNestBox, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        barn_red: { wall: '#B8423C', timber: '#6E4726', trim: '#F4ECDC', roof: '#44505E', grass: '#5CA646', glow: '#FF9E2C' },
        honey_oak: { wall: '#C48A4B', timber: '#5E3B20', trim: '#F5EFE2', roof: '#5C4438', grass: '#66A844', glow: '#FFB547' },
        sage_cottage: { wall: '#6F9478', timber: '#654428', trim: '#F2ECE0', roof: '#4A5966', grass: '#529C4A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.barn_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0, tileD: 2.0, plinthH: 0.14,
        yardW: 1.80, yardD: 1.80, yardH: 0.024, yardY: 0.16,
        stiltH: 0.36, deckThick: 0.075, deckY: 0.52,
        coopCX: -0.10, coopCZ: -0.20,
        coopW: coopWidth, coopH: coopHeight, coopD: 0.82,
        wallTaper: 0.94,
        roofW: coopWidth + 0.24, roofD: 1.06, pitchH: 0.50, roofThick: 0.07, roofSag: 0.032,
        nestW: 0.28, nestH: 0.34, nestD: 0.52,
        rEgg: 0.036, rLantern: 0.055, rWaterer: 0.095,
        wallBaseY: 0.545,
        roofBaseY: 0.545 + coopHeight - 0.025
    });

    const matGrass = makeMat('mat_coop_grass', 'primary_surface', { color: pal.grass, roughness: 0.88, metalness: 0.02 });
    const matDirt = makeMat('mat_coop_dirt', 'stone_mineral', { color: '#9C7C54', roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matStone = makeMat('mat_coop_stone', 'stone_mineral', { color: '#7D848E', roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matWall = makeMat('mat_coop_wall', 'primary_surface', { color: pal.wall, roughness: 0.68, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matTimber = makeMat('mat_coop_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matTrim = makeMat('mat_coop_trim', 'secondary_trim', { color: pal.trim, roughness: 0.62, metalness: 0.03 });
    const matRoof = makeMat('mat_coop_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.08, microKind: 'roof_tiles' });
    const matStraw = makeMat('mat_coop_straw', 'cloth_accent', { color: '#DFB958', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matMetal = makeMat('mat_coop_metal', 'metal_hardware', { color: '#4B535E', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGalv = makeMat('mat_coop_galv', 'metal_hardware', { color: '#B4C0CC', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86 });
    const matEgg = makeMat('mat_coop_egg', 'organic_skin', { color: '#FFF4E0', roughness: 0.36, metalness: 0.02 });
    const matGlow = makeMat('mat_coop_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.barn_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_coop_wall) matByName.mat_coop_wall.color.set(p.wall);
        if (matByName.mat_coop_timber) matByName.mat_coop_timber.color.set(p.timber);
        if (matByName.mat_coop_trim) matByName.mat_coop_trim.color.set(p.trim);
        if (matByName.mat_coop_roof) matByName.mat_coop_roof.color.set(p.roof);
        if (matByName.mat_coop_grass) matByName.mat_coop_grass.color.set(p.grass);
        if (matByName.mat_coop_glow) {
            matByName.mat_coop_glow.color.set(g);
            setDayEmissive(matByName.mat_coop_glow, g, 0.18);
            setNightEmissive(matByName.mat_coop_glow, g, 1.45);
        }
    });

    // 1. 2.000m x 2.000m Grid-Locked Farmyard Plinth & Yard Pad
    const plinth = markNamedPart(makeMesh('coop_grass_plinth', makeRoundedBox(L.tileW, L.plinthH, L.tileD, 0.032, 2, 2.35), matGrass));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const yardPad = markNamedPart(makeMesh('coop_yard_pad', makeRoundedBox(L.yardW, L.yardH, L.yardD, 0.012, 2, 2.4), matDirt));
    yardPad.position.set(0, L.plinthH + L.yardH * 0.5 - 0.004, 0);
    animGroup.add(yardPad);

    const stepStoneGeo = makeRoundedBox(0.24, 0.032, 0.18, 0.014, 2, 2.3);
    for (const [si, sx, sz, ry] of [[1, L.coopCX - 0.14, 0.78, 0.08], [2, L.coopCX + 0.18, 0.80, -0.12]]) {
        const st = makeMesh(`coop_step_stone_${si}`, stepStoneGeo, matStone);
        st.position.set(sx, L.yardY + 0.006, sz);
        st.rotation.y = ry;
        animGroup.add(st);
    }
    stepStoneGeo.dispose();

    const tuftGeo = makeSmoothBlob(0.10, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.15, seed: 17 });
    for (const [ti, tx, tz] of [[1, -0.78, -0.76], [2, 0.78, -0.76], [3, 0.78, 0.78]]) {
        const tuft = makeMesh(`coop_grass_tuft_${ti}`, tuftGeo, matGrass);
        tuft.position.set(tx, L.yardY + 0.04, tz);
        tuft.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // 2. Elevated Timber Stilt Frame & Floor Deck
    const stiltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, L.stiltH + 0.03, 0.085, 0.014, 1, 2.5));
    const stiltHalfX = L.coopW * 0.44;
    const stiltHalfZ = L.coopD * 0.42;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const stilt = makeMesh(`coop_stilt_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, stiltGeo, matTimber);
            stilt.position.set(L.coopCX + sx * stiltHalfX, L.yardY + L.stiltH * 0.5 - 0.005, L.coopCZ + sz * stiltHalfZ);
            animGroup.add(stilt);
        }
    }
    stiltGeo.dispose();

    makeStrutBetween('coop_rear_brace_1',
        [L.coopCX - stiltHalfX, L.yardY + 0.04, L.coopCZ - stiltHalfZ],
        [L.coopCX + stiltHalfX, L.deckY - 0.03, L.coopCZ - stiltHalfZ],
        0.022, matTimber, { parent: animGroup, embed: 0.015 });
    makeStrutBetween('coop_rear_brace_2',
        [L.coopCX + stiltHalfX, L.yardY + 0.04, L.coopCZ - stiltHalfZ],
        [L.coopCX - stiltHalfX, L.deckY - 0.03, L.coopCZ - stiltHalfZ],
        0.022, matTimber, { parent: animGroup, embed: 0.015 });
    makeStrutBetween('coop_left_brace',
        [L.coopCX - stiltHalfX, L.yardY + 0.04, L.coopCZ - stiltHalfZ],
        [L.coopCX - stiltHalfX, L.deckY - 0.03, L.coopCZ + stiltHalfZ],
        0.022, matTimber, { parent: animGroup, embed: 0.015 });

    const floorDeck = markNamedPart(makeMesh('coop_floor_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.coopW + 0.10, L.deckThick, L.coopD + 0.12, 0.018, 2, 2.45)), matTimber));
    floorDeck.position.set(L.coopCX, L.deckY, L.coopCZ);
    animGroup.add(floorDeck);

    // 3. Tapered Coop House, Trim Posts, Flared Roof & Gables
    const wallMesh = markNamedPart(makeMesh('coop_walls', makeRoundedBox(L.coopW, L.coopH, L.coopD, 0.032, 2, 2.45, L.wallTaper), matWall));
    wallMesh.position.set(L.coopCX, L.wallBaseY + L.coopH * 0.5, L.coopCZ);
    animGroup.add(wallMesh);

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.coopH + 0.01, 0.068, 0.012, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const c = makeMesh(`coop_corner_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matTrim);
            c.position.set(L.coopCX + sx * (L.coopW * 0.485), L.wallBaseY + L.coopH * 0.5, L.coopCZ + sz * (L.coopD * 0.485));
            animGroup.add(c);
        }
    }
    cornerGeo.dispose();

    const roofMesh = markNamedPart(makeMesh('coop_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(L.coopCX, L.roofBaseY, L.coopCZ);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh('coop_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.05, 0.075, 0.085, 0.016, 2, 2.45)), matTrim));
    ridgeBeam.position.set(L.coopCX, L.roofBaseY + L.pitchH + 0.025, L.coopCZ);
    animGroup.add(ridgeBeam);

    const gHalfD = L.coopD * 0.465;
    const gablePts = [[-gHalfD, -0.015]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.coopW * 0.465, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.022;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.015]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.065, 0.01, { axis: 'x', cornerRadius: 0.01 });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`coop_gable_${sgn > 0 ? 'r' : 'l'}`, gableGeo, matWall);
        g.position.set(L.coopCX + sgn * (L.coopW * 0.455), L.roofBaseY, L.coopCZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Optional Roof Cupola + Weathervane
    let roofPeakTopY = L.roofBaseY + L.pitchH + 0.065;
    if (roofStyle === 'cupola_barn') {
        const cupBaseY = L.roofBaseY + L.pitchH - 0.03;
        const cupBase = markNamedPart(makeMesh('coop_cupola_base', makeRoundedBox(0.30, 0.20, 0.30, 0.016, 2, 2.45), matTrim));
        cupBase.position.set(L.coopCX, cupBaseY + 0.10, L.coopCZ);
        animGroup.add(cupBase);

        const cupLouver = makeMesh('coop_cupola_louver', makeRecessedPanel(0.18, 0.12, 0.315, 0.025, 0.03, 0.006), matTimber);
        cupLouver.position.set(L.coopCX, cupBaseY + 0.11, L.coopCZ);
        animGroup.add(cupLouver);

        const cupRoof = makeMesh('coop_cupola_roof', makeFlaredRoof(0.40, 0.18, 0.40, 0.04, 0.016, { ridgeAxis: 'x' }), matRoof);
        cupRoof.position.set(L.coopCX, cupBaseY + 0.185, L.coopCZ);
        animGroup.add(cupRoof);

        const vaneTopY = cupBaseY + 0.185 + 0.18 + 0.20;
        makeStrutBetween('coop_weathervane_mast', [L.coopCX, cupBaseY + 0.34, L.coopCZ], [L.coopCX, vaneTopY, L.coopCZ], 0.010, matMetal, { parent: animGroup, embed: 0.015 });
        makeStrutBetween('coop_weathervane_arrow', [L.coopCX - 0.13, vaneTopY - 0.03, L.coopCZ], [L.coopCX + 0.13, vaneTopY - 0.03, L.coopCZ], 0.008, matMetal, { parent: animGroup, embed: 0.008 });
        const vaneFin = makeMesh('coop_weathervane_fin', makeRoundedBox(0.08, 0.065, 0.012, 0.004, 1, 2.4), matMetal);
        vaneFin.position.set(L.coopCX - 0.10, vaneTopY - 0.03, L.coopCZ);
        animGroup.add(vaneFin);
        roofPeakTopY = vaneTopY + 0.02;
    }

    // 4. Front Facade: Recessed Chicken Door, Slanted Ramp + Rungs, Window & Farm Sign
    const doorW = 0.30, doorH = 0.36;
    const doorX = L.coopCX - L.coopW * 0.18;
    const doorBotY = L.wallBaseY + 0.04;
    const doorY = doorBotY + doorH * 0.5;
    const frontWallZAtDoor = L.coopCZ + L.coopD * 0.5 * (1 - (1 - L.wallTaper) * ((doorBotY - L.wallBaseY) / L.coopH));
    const frontSlope = Math.atan2(L.coopD * 0.5 * (1 - L.wallTaper), L.coopH);

    const frontDoor = markNamedPart(makeMesh('coop_front_door', makeRecessedPanel(doorW, doorH, 0.09, 0.035, 0.055, 0.008), matTrim));
    frontDoor.position.set(doorX, doorY, frontWallZAtDoor + 0.032);
    frontDoor.rotation.x = -frontSlope;
    animGroup.add(frontDoor);

    const doorInner = makeMesh('coop_door_inner', makeRoundedBox(doorW - 0.08, doorH - 0.08, 0.022, 0.005, 1, 2.5), matTimber);
    doorInner.position.set(doorX, doorY, frontWallZAtDoor + 0.012);
    doorInner.rotation.x = -frontSlope;
    animGroup.add(doorInner);

    // Slanted Chicken Ramp with Traction Rungs
    const rampTopZ = L.coopCZ + L.coopD * 0.5 + 0.03;
    const rampBotZ = 0.72;
    const rampTopY = L.deckY + 0.02;
    const rampBotY = L.yardY + 0.01;
    const rampDz = rampBotZ - rampTopZ;
    const rampDy = rampTopY - rampBotY;
    const rampLen = Math.hypot(rampDz, rampDy);
    const rampAngle = Math.atan2(rampDy, rampDz);

    const rampBoard = markNamedPart(makeMesh('coop_chicken_ramp', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.036, rampLen, 0.008, 2, 2.4)), matTimber));
    rampBoard.position.set(doorX, (rampTopY + rampBotY) * 0.5, (rampTopZ + rampBotZ) * 0.5);
    rampBoard.rotation.x = rampAngle;
    animGroup.add(rampBoard);

    const rungGeo = makeRoundedBox(0.22, 0.022, 0.026, 0.005, 1, 2.4);
    for (let i = 0; i < 5; i++) {
        const t = (i + 0.5) / 5;
        const ry = rampTopY - t * rampDy + 0.016 * Math.cos(rampAngle);
        const rz = rampTopZ + t * rampDz + 0.016 * Math.sin(rampAngle);
        const rung = makeMesh(`coop_ramp_rung_${i + 1}`, rungGeo, matTrim);
        rung.position.set(doorX, ry, rz);
        rung.rotation.x = rampAngle;
        animGroup.add(rung);
    }
    rungGeo.dispose();

    // Front Window (+Z right of door) & Left Window (-X)
    const winW = 0.28, winH = 0.28;
    const winY = L.wallBaseY + L.coopH * 0.54;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - L.wallBaseY) / L.coopH);
    const sideSlope = Math.atan2(L.coopW * 0.5 * (1 - L.wallTaper), L.coopH);

    const winFrameGeo = makeRecessedPanel(winW, winH, 0.075, 0.032, 0.042, 0.007);
    const winGlassGeo = makeRoundedBox(winW - 0.07, winH - 0.07, 0.018, 0.004, 1, 2.5);
    const winSillGeo = makeRoundedBox(winW + 0.05, 0.036, 0.095, 0.008, 1, 2.4);
    const mulVGeo = makeRoundedBox(0.022, winH - 0.06, 0.016, 0.004, 1, 2.4);
    const mulHGeo = makeRoundedBox(winW - 0.06, 0.022, 0.016, 0.004, 1, 2.4);

    const frontWinX = L.coopCX + L.coopW * 0.22;
    const frontWinZ = L.coopCZ + L.coopD * 0.5 * taperAtWin + 0.024;
    const leftWinX = L.coopCX - L.coopW * 0.5 * taperAtWin - 0.024;

    for (const [wi, wx, wz, ry, tilt] of [
        [1, frontWinX, frontWinZ, 0, -frontSlope],
        [2, leftWinX, L.coopCZ, -Math.PI * 0.5, -sideSlope]
    ]) {
        const wf = makeMesh(`coop_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`coop_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.006, winY, wz + Math.cos(ry) * 0.006);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const mv = makeMesh(`coop_win_mullion_v_${wi}`, mulVGeo, matTrim);
        mv.position.set(wx + Math.sin(ry) * 0.022, winY, wz + Math.cos(ry) * 0.022);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(tilt);
        const mh = makeMesh(`coop_win_mullion_h_${wi}`, mulHGeo, matTrim);
        mh.position.set(wx + Math.sin(ry) * 0.030, winY, wz + Math.cos(ry) * 0.030);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(tilt);
        const ws = makeMesh(`coop_win_sill_${wi}`, winSillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.024, winY - winH * 0.5 - 0.012, wz + Math.cos(ry) * 0.024);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, mv, mh, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winSillGeo.dispose(); mulVGeo.dispose(); mulHGeo.dispose();

    // Wooden Farm Signboard + 512px Canvas Decal
    const signBoard = markNamedPart(makeMesh('coop_farm_sign', makeRoundedBox(0.38, 0.14, 0.032, 0.008, 2, 2.4), matTimber));
    signBoard.position.set(doorX, L.wallBaseY + L.coopH - 0.12, L.coopCZ + L.coopD * 0.5 * (1 - (1 - L.wallTaper) * 0.85) + 0.028);
    signBoard.rotation.x = -frontSlope;
    animGroup.add(signBoard);

    const signDecalMat = makeCanvasDecal('mat_coop_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#5E3B20';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8C56E';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#F6E8C8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FRESH EGGS', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 192, roughness: 0.45, metalness: 0.06, transparent: false });
    mountSurfaceDecal('coop_sign_text', signBoard, signDecalMat, [0.34, 0.115], { face: '+z', surfaceOffset: 0.005, parent: animGroup });

    // 5. Rear Clean-Out Service Door (-Z for back_34 detail)
    const rearDoorY = L.wallBaseY + L.coopH * 0.46;
    const rearTaper = 1 - (1 - L.wallTaper) * ((rearDoorY - L.wallBaseY) / L.coopH);
    const rearDoorZ = L.coopCZ - L.coopD * 0.5 * rearTaper - 0.028;
    const rearDoor = markNamedPart(makeMesh('coop_rear_service_door', makeRecessedPanel(0.46, 0.44, 0.075, 0.04, 0.038, 0.008), matTrim));
    rearDoor.position.set(L.coopCX, rearDoorY, rearDoorZ);
    rearDoor.rotation.set(frontSlope, Math.PI, 0);
    animGroup.add(rearDoor);

    const hingeGeo = makeRoundedBox(0.11, 0.028, 0.018, 0.005, 1, 2.4);
    for (const dy of [-0.12, 0.12]) {
        const h = makeMesh(`coop_rear_hinge_${dy > 0 ? 'top' : 'bot'}`, hingeGeo, matMetal);
        h.position.set(L.coopCX - 0.15, rearDoorY + dy, rearDoorZ - 0.042);
        animGroup.add(h);
    }
    hingeGeo.dispose();
    const rearLatch = makeMesh('coop_rear_latch', makeRoundedBox(0.075, 0.032, 0.024, 0.006, 1, 2.4), matMetal);
    rearLatch.position.set(L.coopCX + 0.16, rearDoorY, rearDoorZ - 0.044);
    animGroup.add(rearLatch);

    // 6. Yard Props (Hay Bale, Feed Trough & Bell Waterer — strictly inside ±0.84m)
    const hayBale = markNamedPart(makeMesh('coop_hay_bale', makeRoundedBox(0.38, 0.24, 0.24, 0.035, 2, 2.3), matStraw));
    hayBale.position.set(0.56, L.yardY + 0.11, 0.34);
    hayBale.rotation.y = -0.22;
    animGroup.add(hayBale);
    const twineGeo = makeRoundedBox(0.024, 0.252, 0.252, 0.006, 1, 2.4);
    for (const dx of [-0.10, 0.10]) {
        const tw = makeMesh(`coop_hay_twine_${dx > 0 ? 'r' : 'l'}`, twineGeo, matTimber);
        tw.position.set(0.56 + dx * Math.cos(-0.22), L.yardY + 0.11, 0.34 - dx * Math.sin(-0.22));
        tw.rotation.y = -0.22;
        animGroup.add(tw);
    }
    twineGeo.dispose();

    const watererProfile = [
        [0, 0], [L.rWaterer * 1.18, 0], [L.rWaterer * 1.18, 0.032], [L.rWaterer * 0.90, 0.038],
        [L.rWaterer * 0.86, 0.18], [L.rWaterer * 0.62, 0.23], [L.rWaterer * 0.18, 0.25], [0, 0.255]
    ];
    const waterer = markNamedPart(makeMesh('coop_bell_waterer', makeLatheProfile(watererProfile, 14), matGalv));
    waterer.position.set(0.24, L.yardY - 0.006, 0.56);
    animGroup.add(waterer);

    const feeder = markNamedPart(makeMesh('coop_feed_trough', makeRecessedPanel(0.36, 0.10, 0.16, 0.024, 0.055, 0.008, { upAxis: '+y' }), matTimber));
    feeder.position.set(-0.46, L.yardY + 0.045, 0.56);
    feeder.rotation.y = 0.14;
    animGroup.add(feeder);
    const feedGrain = makeMesh('coop_feed_grain', makeRoundedBox(0.29, 0.032, 0.10, 0.01, 1, 2.4), matStraw);
    feedGrain.position.set(-0.46, L.yardY + 0.068, 0.56);
    feedGrain.rotation.y = 0.14;
    animGroup.add(feedGrain);

    // 7. Structure Toggle: Side Nesting Box (with Eggs), Front Run Fence & Lantern Post
    if (hasRunFenceAndNestBox) {
        // Side Nesting Box mounted on +X right wall
        const nestX = L.coopCX + L.coopW * 0.5 + L.nestW * 0.44;
        const nestY = L.wallBaseY + 0.22;
        const nestBox = markNamedPart(makeMesh('coop_nesting_box', makeRecessedPanel(L.nestW, L.nestH, L.nestD, 0.032, 0.18, 0.01, { upAxis: '+y' }), matWall));
        nestBox.position.set(nestX, nestY, L.coopCZ);
        animGroup.add(nestBox);

        const nestLid = markNamedPart(makeMesh('coop_nesting_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.nestW + 0.08, 0.048, L.nestD + 0.08, 0.012, 2, 2.4)), matRoof));
        nestLid.position.set(nestX + 0.02, nestY + L.nestH * 0.5 + 0.04, L.coopCZ);
        nestLid.rotation.z = -0.26;
        animGroup.add(nestLid);

        for (const dz of [-0.16, 0.16]) {
            makeStrutBetween(`coop_nest_brace_${dz > 0 ? 'f' : 'b'}`,
                [L.coopCX + L.coopW * 0.48, L.deckY - 0.14, L.coopCZ + dz],
                [nestX + L.nestW * 0.25, nestY - L.nestH * 0.46, L.coopCZ + dz],
                0.020, matTimber, { parent: animGroup, embed: 0.018 });
        }

        const nestStraw = makeMesh('coop_nest_straw', makeRoundedBox(L.nestW - 0.07, 0.06, L.nestD - 0.08, 0.016, 1, 2.3), matStraw);
        nestStraw.position.set(nestX, nestY + 0.03, L.coopCZ);
        animGroup.add(nestStraw);

        const eggProfile = [
            [0, 0], [L.rEgg * 0.72, 0.008], [L.rEgg, 0.030], [L.rEgg * 0.88, 0.056],
            [L.rEgg * 0.54, 0.076], [0, 0.084]
        ];
        const eggGeo = makeLatheProfile(eggProfile, 10);
        for (const [ei, ex, ez, rz] of [[1, nestX + 0.02, L.coopCZ - 0.11, 0.25], [2, nestX - 0.01, L.coopCZ + 0.01, -0.30], [3, nestX + 0.03, L.coopCZ + 0.12, 0.18]]) {
            const egg = makeMesh(`coop_nest_egg_${ei}`, eggGeo, matEgg);
            egg.position.set(ex, nestY + 0.052, ez);
            egg.rotation.z = rz;
            animGroup.add(egg);
        }
        eggGeo.dispose();

        // Front-Left Chicken Run Fence (clamped strictly inside ±0.84m)
        const fencePostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.44, 0.065, 0.012, 1, 2.45));
        const fencePosts = [
            ['fl_front', -0.82, 0.82],
            ['fl_mid', -0.82, 0.34],
            ['front_mid', -0.46, 0.82],
            ['front_gate', -0.10, 0.82]
        ];
        for (const [tag, px, pz] of fencePosts) {
            const fp = makeMesh(`coop_fence_post_${tag}`, fencePostGeo, matTimber);
            fp.position.set(px, L.yardY + 0.21, pz);
            animGroup.add(fp);
        }
        fencePostGeo.dispose();

        const railHeights = [L.yardY + 0.14, L.yardY + 0.34];
        for (const [ri, ry] of railHeights.entries()) {
            makeStrutBetween(`coop_fence_rail_front_${ri + 1}`, [-0.82, ry, 0.82], [-0.10, ry, 0.82], 0.018, matTrim, { parent: animGroup, embed: 0.02 });
            makeStrutBetween(`coop_fence_rail_side_${ri + 1}`, [-0.82, ry, 0.82], [-0.82, ry, L.coopCZ + stiltHalfZ], 0.018, matTrim, { parent: animGroup, embed: 0.02 });
        }
        for (const px of [-0.64, -0.28]) {
            makeStrutBetween(`coop_fence_picket_f_${px < -0.5 ? '1' : '2'}`, [px, L.yardY, 0.82], [px, L.yardY + 0.36, 0.82], 0.014, matTrim, { parent: animGroup, embed: 0.015 });
        }
        for (const pz of [0.58, 0.12]) {
            makeStrutBetween(`coop_fence_picket_s_${pz > 0.3 ? '1' : '2'}`, [-0.82, L.yardY, pz], [-0.82, L.yardY + 0.36, pz], 0.014, matTrim, { parent: animGroup, embed: 0.015 });
        }

        // Asymmetric Farmyard Lantern Post (+X front-right corner)
        const lpX = 0.72, lpZ = 0.68, lpH = 1.12;
        const lanternPost = markNamedPart(makeMesh('coop_lantern_post', bakeConvexEdgeHighlight(makeRoundedBox(0.072, lpH, 0.072, 0.014, 1, 2.45)), matTimber));
        lanternPost.position.set(lpX, L.yardY + lpH * 0.5 - 0.01, lpZ);
        animGroup.add(lanternPost);

        const hookY = L.yardY + lpH - 0.06;
        makeStrutBetween('coop_lantern_arm', [lpX, hookY, lpZ], [lpX - 0.22, hookY, lpZ], 0.016, matMetal, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('coop_lantern_brace', [lpX, hookY - 0.14, lpZ], [lpX - 0.14, hookY, lpZ], 0.012, matMetal, { parent: animGroup, embed: 0.015 });
        makeStrutBetween('coop_lantern_chain', [lpX - 0.20, hookY, lpZ], [lpX - 0.20, hookY - 0.08, lpZ], 0.008, matMetal, { parent: animGroup, embed: 0.01 });

        const lanCap = makeMesh('coop_lantern_cap', makeLatheProfile([[0, 0], [L.rLantern * 1.25, 0], [L.rLantern * 0.85, 0.036], [0, 0.055]], 10), matMetal);
        lanCap.position.set(lpX - 0.20, hookY - 0.115, lpZ);
        animGroup.add(lanCap);

        const lanGlobe = markNamedPart(makeMesh('coop_lantern_glow', makeLatheProfile([
            [0, 0], [L.rLantern * 0.72, 0.012], [L.rLantern, 0.06], [L.rLantern * 0.82, 0.11], [0, 0.12]
        ], 12), matGlow, false));
        lanGlobe.position.set(lpX - 0.20, hookY - 0.225, lpZ);
        animGroup.add(lanGlobe);

        const lanBase = makeMesh('coop_lantern_base', makeRoundedBox(L.rLantern * 1.5, 0.026, L.rLantern * 1.5, 0.006, 1, 2.4), matMetal);
        lanBase.position.set(lpX - 0.20, hookY - 0.235, lpZ);
        animGroup.add(lanBase);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [doorX, L.yardY, 0.84], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.coopCX, roofPeakTopY, L.coopCZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [-0.46, L.yardY, 0.34], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_coop_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0], halfExtents: [L.tileW * 0.5, L.plinthH * 0.5, L.tileD * 0.5], layer: 'terrain'
    });
    const houseTotalH = (roofPeakTopY - L.yardY);
    addCollider({
        name: 'col_coop_house', type: 'box', parentNode: animGroup,
        center: [L.coopCX + (hasRunFenceAndNestBox ? 0.10 : 0), L.yardY + houseTotalH * 0.5, L.coopCZ],
        halfExtents: [L.roofW * 0.5 + (hasRunFenceAndNestBox ? 0.12 : 0), houseTotalH * 0.5, L.roofD * 0.5], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}