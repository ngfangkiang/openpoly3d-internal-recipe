// Asset: farm_chicken_coop | Pack: farm | OpenPoly3D V1.0 Recipe
// 2m grid-locked vinyl-chibi elevated chicken coop with flared gable roof, side nesting box,
// slatted ramp, cupola weathervane, and toggleable fenced run + feeder/hay/eggs yard.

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
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'grid_tile_2m'],
    sceneTags: ['farm', 'chicken_coop', 'henhouse', 'building', 'barn', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'barn_red', options: ['barn_red', 'honey_cedar', 'sage_cottage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coopWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.86, max: 1.14, step: 0.07 },
        roofPitch: { type: 'number', group: 'proportion', default: 0.52, min: 0.42, max: 0.62, step: 0.05 },
        hasRunAndFeeder: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Classic Red Coop', values: { colorway: 'barn_red', accentColor: '', coopWidth: 1.0, roofPitch: 0.52, hasRunAndFeeder: true, nightMode: false } },
        compact_min: { label: 'Compact Starter Coop', values: { colorway: 'honey_cedar', accentColor: '', coopWidth: 0.86, roofPitch: 0.42, hasRunAndFeeder: false, nightMode: false } },
        grand_max: { label: 'Grand Homestead Coop', values: { colorway: 'barn_red', accentColor: '#FF9E2C', coopWidth: 1.14, roofPitch: 0.62, hasRunAndFeeder: true, nightMode: false } },
        night_or_state: { label: 'Evening Lantern Coop', values: { colorway: 'sage_cottage', accentColor: '#FF9E2C', coopWidth: 1.0, roofPitch: 0.57, hasRunAndFeeder: true, nightMode: true } },
        alt_silhouette: { label: 'Steep Bare Henhouse', values: { colorway: 'sage_cottage', accentColor: '#FFBE42', coopWidth: 1.07, roofPitch: 0.62, hasRunAndFeeder: false, nightMode: false } }
    },
    relatedAssets: ['farm_red_barn', 'farm_wooden_windmill', 'farm_hay_wagon', 'farm_scarecrow_patch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['barn_red', 'honey_cedar', 'sage_cottage'], 'barn_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coopWidth = clamp(options.coopWidth, 0.86, 1.14, 1.0);
    const roofPitch = clamp(options.roofPitch, 0.42, 0.62, 0.52);
    const hasRunAndFeeder = options.hasRunAndFeeder !== undefined ? Boolean(options.hasRunAndFeeder) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, coopWidth, roofPitch, hasRunAndFeeder, nightMode });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        barn_red: { primary: '#B83B3B', trim: '#F4ECDC', timber: '#7A5130', roof: '#465466', glow: '#FF9E2C' },
        honey_cedar: { primary: '#C68A4A', trim: '#EFE4CE', timber: '#6B4423', roof: '#5B4638', glow: '#FFAD3B' },
        sage_cottage: { primary: '#5E8A68', trim: '#F6F0E2', timber: '#785233', roof: '#4A4E59', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.barn_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const houseW = 0.92 * coopWidth;
    const houseD = 0.74;
    const houseH = 0.74;
    const soilH = 0.14;
    const stiltH = 0.28;
    const floorH = 0.07;
    const floorY = soilH + stiltH;
    const wallBaseY = floorY + floorH * 0.5 - 0.01;
    const roofBaseY = wallBaseY + houseH - 0.04;
    const coopX = -0.14;
    const coopZ = -0.28;

    const L = strictLayout({
        tileW: 2.0, tileD: 2.0, soilH, soilTopY: soilH,
        coopX, coopZ, houseW, houseD, houseH,
        stiltH, floorH, floorY, wallBaseY, roofBaseY,
        houseFrontZ: coopZ + houseD * 0.5,
        houseBackZ: coopZ - houseD * 0.5,
        roofW: houseW + 0.22, roofD: houseD + 0.24, pitchH: roofPitch,
        roofThick: 0.08, roofSag: 0.05,
        roofTopY: roofBaseY + roofPitch + 0.05,
        nestW: 0.26, nestH: 0.34, nestD: 0.52,
        rampLen: 0.62, rampW: 0.28, rampEndZ: coopZ + houseD * 0.5 + 0.54,
        runMinX: -0.82, runMaxX: 0.82, runMinZ: 0.16, runMaxZ: 0.82,
        rPost: 0.028, rLantern: 0.048, rEgg: 0.036
    });

    const matPrimary = makeMat('mat_coop_primary', 'primary_surface', { color: pal.primary, roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matTrim = makeMat('mat_coop_trim', 'secondary_trim', { color: pal.trim, roughness: 0.68, metalness: 0.02, microKind: 'wood' });
    const matTimber = makeMat('mat_coop_timber', 'wood_natural', { color: pal.timber, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matRoof = makeMat('mat_coop_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matSoil = makeMat('mat_coop_soil', 'stone_mineral', { color: '#7D6044', roughness: 0.90, metalness: 0.0, microKind: 'stone' });
    const matGrass = makeMat('mat_coop_grass', 'primary_surface', { color: '#58A646', roughness: 0.86, metalness: 0.0 });
    const matStraw = makeMat('mat_coop_straw', 'cloth_accent', { color: '#DEB65C', roughness: 0.88, metalness: 0.0, microKind: 'woven_basket' });
    const matIron = makeMat('mat_coop_iron', 'metal_hardware', { color: '#3C434E', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86 });
    const matSteel = makeMat('mat_coop_steel', 'metal_hardware', { color: '#B4C0CC', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_coop_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matRedPlastic = makeMat('mat_coop_feeder_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.42, metalness: 0.04 });
    const matEggCream = makeMat('mat_coop_egg_cream', 'organic_skin', { color: '#FFF5E1', roughness: 0.36, metalness: 0.02 });
    const matEggBrown = makeMat('mat_coop_egg_brown', 'organic_skin', { color: '#D8A474', roughness: 0.38, metalness: 0.02 });
    const matInterior = makeMat('mat_coop_interior', 'secondary_trim', { color: '#332216', roughness: 0.90, metalness: 0.0 });
    const matGlow = makeMat('mat_coop_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.barn_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_coop_primary) matByName.mat_coop_primary.color.set(p.primary);
        if (matByName.mat_coop_trim) matByName.mat_coop_trim.color.set(p.trim);
        if (matByName.mat_coop_timber) matByName.mat_coop_timber.color.set(p.timber);
        if (matByName.mat_coop_roof) matByName.mat_coop_roof.color.set(p.roof);
        if (matByName.mat_coop_glow) {
            matByName.mat_coop_glow.color.set(g);
            setDayEmissive(matByName.mat_coop_glow, g, 0.20);
            setNightEmissive(matByName.mat_coop_glow, g, 1.50);
        }
    });

    // 1. 2.0m x 2.0m Grid-Locked Farm Base + Zoned Grass & Straw Yard
    const soilBase = markNamedPart(makeMesh('coop_base_soil', makeRoundedBox(L.tileW, L.soilH, L.tileD, 0.035, { segments: 2, smoothness: 2.4, flatAxes: ['x', 'z'] }), matSoil));
    soilBase.position.set(0, L.soilH * 0.5, 0);
    animGroup.add(soilBase);

    const grassBack = makeMesh('coop_grass_back', makeRoundedBox(1.86, 0.026, 0.96, 0.012, 1, 2.4), matGrass);
    grassBack.position.set(0, L.soilTopY + 0.005, -0.44);
    animGroup.add(grassBack);

    const strawYard = makeMesh('coop_yard_straw', makeRoundedBox(1.62, 0.020, 0.72, 0.010, 1, 2.4), matStraw);
    strawYard.position.set(0.02, L.soilTopY + 0.002, 0.44);
    animGroup.add(strawYard);

    // 2. Elevated Stilts, Cross-Braces & Floor Platform
    const stiltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, L.stiltH + 0.05, 0.075, 0.012, 1, 2.5));
    const stiltHalfX = L.houseW * 0.44;
    const stiltHalfZ = L.houseD * 0.43;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const stilt = makeMesh(`coop_stilt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stiltGeo, matTimber);
            stilt.position.set(L.coopX + sx * stiltHalfX, L.soilTopY + L.stiltH * 0.5, L.coopZ + sz * stiltHalfZ);
            animGroup.add(stilt);
        }
    }
    stiltGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `coop_under_brace_${sx > 0 ? 'l' : 'r'}`,
            [L.coopX + sx * stiltHalfX, L.soilTopY + 0.08, L.coopZ - stiltHalfZ],
            [L.coopX + sx * stiltHalfX, L.floorY - 0.04, L.coopZ + stiltHalfZ],
            0.020, matTimber, { parent: animGroup, embed: 0.02 }
        );
    }
    makeStrutBetween(
        'coop_under_brace_back',
        [L.coopX - stiltHalfX, L.soilTopY + 0.09, L.coopZ - stiltHalfZ],
        [L.coopX + stiltHalfX, L.soilTopY + 0.09, L.coopZ - stiltHalfZ],
        0.022, matTimber, { parent: animGroup, embed: 0.02 }
    );

    const floorDeck = markNamedPart(makeMesh('coop_floor_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.houseW + 0.08, L.floorH, L.houseD + 0.08, 0.018, 2, 2.5)), matTimber));
    floorDeck.position.set(L.coopX, L.floorY, L.coopZ);
    animGroup.add(floorDeck);

    // 3. Tapered Henhouse Cabin + Corner Trim Boards
    const cabinBody = markNamedPart(makeMesh('coop_cabin_body', makeRoundedBox(L.houseW, L.houseH, L.houseD, 0.032, 2, 2.45, 0.93), matPrimary));
    cabinBody.position.set(L.coopX, L.wallBaseY + L.houseH * 0.5, L.coopZ);
    animGroup.add(cabinBody);

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.houseH + 0.02, 0.068, 0.012, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const c = makeMesh(`coop_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matTrim);
            c.position.set(L.coopX + sx * (L.houseW * 0.47), L.wallBaseY + L.houseH * 0.5, L.coopZ + sz * (L.houseD * 0.47));
            animGroup.add(c);
        }
    }
    cornerGeo.dispose();

    // 4. Flared Gable Roof (ridgeAxis: 'x') + Matched Gables + Cupola & Rooster Weathervane
    const roofMesh = markNamedPart(makeMesh('coop_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(L.coopX, L.roofBaseY, L.coopZ);
    animGroup.add(roofMesh);

    const ridgeCap = makeMesh('coop_ridge_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.05, 0.075, 0.095, 0.016, 2, 2.5)), matTrim);
    ridgeCap.position.set(L.coopX, L.roofTopY, L.coopZ);
    animGroup.add(ridgeCap);

    const gHalfD = L.houseD * 0.455;
    const gablePts = [[-gHalfD, -0.015]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.houseW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.025;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.015]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.08, 0.012, { axis: 'x', cornerRadius: 0.012 });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`coop_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPrimary);
        gable.position.set(L.coopX + sgn * (L.houseW * 0.44), L.roofBaseY, L.coopZ);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // Mini Ridge Cupola + Rooster Weathervane (Hero Asymmetry)
    const cupolaX = L.coopX - 0.10;
    const cupolaBase = markNamedPart(makeMesh('coop_cupola_base', makeRoundedBox(0.20, 0.16, 0.20, 0.016, 1, 2.5, 0.92), matTrim));
    cupolaBase.position.set(cupolaX, L.roofTopY + 0.08, L.coopZ);
    const cupolaRoof = makeMesh('coop_cupola_roof', makeRoundedBox(0.27, 0.09, 0.27, 0.018, 2, 2.4, 0.55), matRoof);
    cupolaRoof.position.set(cupolaX, L.roofTopY + 0.19, L.coopZ);
    animGroup.add(cupolaBase, cupolaRoof);

    const vaneMastY0 = L.roofTopY + 0.22;
    const vaneMastY1 = vaneMastY0 + 0.24;
    makeStrutBetween('coop_weathervane_mast', [cupolaX, vaneMastY0, L.coopZ], [cupolaX, vaneMastY1, L.coopZ], 0.010, matBrass, { parent: animGroup, embed: 0.015 });
    makeStrutBetween('coop_weathervane_arrow', [cupolaX - 0.12, vaneMastY1 - 0.06, L.coopZ], [cupolaX + 0.13, vaneMastY1 - 0.06, L.coopZ], 0.008, matBrass, { parent: animGroup, embed: 0.01 });
    const roosterPts = [[-0.07, 0.0], [-0.05, 0.06], [-0.01, 0.04], [0.02, 0.08], [0.05, 0.09], [0.07, 0.06], [0.04, 0.02], [0.02, 0.0], [-0.03, -0.01]];
    const roosterGeo = makeBeveledExtrude(roosterPts, 0.016, 0.004, { axis: 'z', cornerRadius: 0.004 });
    const roosterVane = markNamedPart(makeMesh('coop_weathervane_rooster', roosterGeo, matBrass));
    roosterVane.position.set(cupolaX, vaneMastY1 - 0.04, L.coopZ);
    animGroup.add(roosterVane);

    // 5. Front Pop-Hole Doorway, Slatted Ramp, Window & Porch Lantern
    const popX = L.coopX + 0.06;
    const popY = L.wallBaseY + 0.20;
    const taperPop = 1 - 0.07 * ((popY - L.wallBaseY) / L.houseH);
    const popZ = L.coopZ + L.houseD * 0.5 * taperPop + 0.024;
    const popFrame = markNamedPart(makeMesh('coop_pophole_frame', makeRecessedPanel(0.28, 0.34, 0.10, 0.042, 0.068, 0.010), matTrim));
    popFrame.position.set(popX, popY, popZ);
    animGroup.add(popFrame);

    const popBack = makeMesh('coop_pophole_dark', makeRoundedBox(0.18, 0.24, 0.02, 0.005, 1, 2.5), matInterior);
    popBack.position.set(popX, popY, popZ - 0.015);
    animGroup.add(popBack);

    // Slatted Ramp from Pop-Hole down to Straw Yard
    const rampStartY = L.floorY + 0.01;
    const rampEndY = L.soilTopY + 0.015;
    const rampStartZ = L.houseFrontZ - 0.02;
    const rampDz = L.rampEndZ - rampStartZ;
    const rampDy = rampEndY - rampStartY;
    const rampActualLen = Math.hypot(rampDz, rampDy);
    const rampPitch = Math.atan2(-rampDy, rampDz);
    const rampBoard = markNamedPart(makeMesh('coop_ramp_board', makeRoundedBox(L.rampW, 0.034, rampActualLen, 0.008, 1, 2.5), matTimber));
    rampBoard.position.set(popX, (rampStartY + rampEndY) * 0.5, (rampStartZ + L.rampEndZ) * 0.5);
    rampBoard.rotation.x = rampPitch;
    animGroup.add(rampBoard);

    const cleatGeo = makeRoundedBox(L.rampW - 0.03, 0.022, 0.028, 0.005, 1, 2.5);
    for (let ci = 0; ci < 5; ci++) {
        const t = 0.14 + (ci / 4) * 0.72;
        const cy = rampStartY + rampDy * t + Math.cos(rampPitch) * 0.020;
        const cz = rampStartZ + rampDz * t + Math.sin(rampPitch) * 0.020;
        const cleat = makeMesh(`coop_ramp_cleat_${ci + 1}`, cleatGeo, matTrim);
        cleat.position.set(popX, cy, cz);
        cleat.rotation.x = rampPitch;
        animGroup.add(cleat);
    }
    cleatGeo.dispose();

    // Front Window (Left of Pop-Hole) + Back Window + Back Clean-Out Hatch
    const winY = L.wallBaseY + 0.48;
    const taperWin = 1 - 0.07 * ((winY - L.wallBaseY) / L.houseH);
    const slopeZ = Math.atan2(L.houseD * 0.5 * 0.07, L.houseH);
    const winFrameGeo = makeRecessedPanel(0.24, 0.24, 0.075, 0.034, 0.044, 0.008);
    const winPaneGeo = makeRoundedBox(0.16, 0.16, 0.016, 0.004, 1, 2.5);
    const mullionVGeo = makeRoundedBox(0.018, 0.16, 0.016, 0.003, 1, 2.5);
    const mullionHGeo = makeRoundedBox(0.16, 0.018, 0.016, 0.003, 1, 2.5);

    const winSpecs = [
        [1, L.coopX - L.houseW * 0.26, L.coopZ + L.houseD * 0.5 * taperWin + 0.018, 0],
        [2, L.coopX + L.houseW * 0.22, L.coopZ - L.houseD * 0.5 * taperWin - 0.018, Math.PI]
    ];
    for (const [wi, wx, wz, ry] of winSpecs) {
        const dirZ = Math.cos(ry);
        const wf = makeMesh(`coop_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(-slopeZ);
        const wp = makeMesh(`coop_win_pane_${wi}`, winPaneGeo, matGlow, false);
        wp.position.set(wx, winY, wz + dirZ * 0.004);
        wp.rotation.set(0, ry, 0);
        wp.rotateX(-slopeZ);
        const mv = makeMesh(`coop_win_mullion_v_${wi}`, mullionVGeo, matTrim);
        mv.position.set(wx, winY, wz + dirZ * 0.018);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(-slopeZ);
        const mh = makeMesh(`coop_win_mullion_h_${wi}`, mullionHGeo, matTrim);
        mh.position.set(wx, winY, wz + dirZ * 0.022);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(-slopeZ);
        animGroup.add(wf, wp, mv, mh);
    }
    winFrameGeo.dispose(); winPaneGeo.dispose(); mullionVGeo.dispose(); mullionHGeo.dispose();

    // Back Clean-Out Access Hatch (-Z for rich back_34 detail)
    const hatchY = L.wallBaseY + 0.28;
    const taperHatch = 1 - 0.07 * ((hatchY - L.wallBaseY) / L.houseH);
    const hatchZ = L.coopZ - L.houseD * 0.5 * taperHatch - 0.020;
    const backHatch = markNamedPart(makeMesh('coop_back_hatch', makeRecessedPanel(0.36, 0.40, 0.07, 0.04, 0.036, 0.008), matTimber));
    backHatch.position.set(L.coopX - 0.14, hatchY, hatchZ);
    backHatch.rotation.y = Math.PI;
    animGroup.add(backHatch);
    for (const dy of [-0.11, 0.11]) {
        const hinge = makeMesh(`coop_back_hinge_${dy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.11, 0.026, 0.018, 0.004, 1, 2.5), matIron);
        hinge.position.set(L.coopX - 0.28, hatchY + dy, hatchZ - 0.032);
        animGroup.add(hinge);
    }
    const backLatch = makeMesh('coop_back_latch', makeRoundedBox(0.03, 0.07, 0.026, 0.005, 1, 2.5), matBrass);
    backLatch.position.set(L.coopX + 0.01, hatchY, hatchZ - 0.034);
    animGroup.add(backLatch);

    // Front Porch Lantern (Right of Pop-Hole, localized <= 10% night accent)
    const lanX = L.coopX + L.houseW * 0.34;
    const lanY = L.wallBaseY + 0.52;
    const lanWallZ = L.coopZ + L.houseD * 0.5 * taperWin;
    makeStrutBetween('coop_lantern_arm', [lanX, lanY + 0.07, lanWallZ - 0.02], [lanX, lanY + 0.07, lanWallZ + 0.12], 0.010, matIron, { parent: animGroup, embed: 0.012 });
    const lanCap = makeMesh('coop_lantern_cap', makeLatheProfile([[0, 0.04], [L.rLantern * 1.25, 0.005], [L.rLantern * 0.9, 0], [0, 0]], 10), matIron);
    lanCap.position.set(lanX, lanY + 0.03, lanWallZ + 0.11);
    const lanGlass = makeMesh('coop_lantern_glass', makeLatheProfile([[0, -0.045], [L.rLantern * 0.72, -0.045], [L.rLantern * 0.85, 0.03], [0, 0.03]], 10), matGlow, false);
    lanGlass.position.set(lanX, lanY, lanWallZ + 0.11);
    const lanBase = makeMesh('coop_lantern_base', makeRoundedBox(0.08, 0.024, 0.08, 0.008, 1, 2.5), matIron);
    lanBase.position.set(lanX, lanY - 0.052, lanWallZ + 0.11);
    animGroup.add(lanCap, lanGlass, lanBase);

    // Front Eave Wooden Sign Plaque + 512px Canvas Decal
    const signPlaque = markNamedPart(makeMesh('coop_sign_plaque', makeRoundedBox(0.36, 0.13, 0.028, 0.006, 1, 2.5), matTimber));
    signPlaque.position.set(popX, L.wallBaseY + L.houseH - 0.11, L.coopZ + L.houseD * 0.47 + 0.016);
    animGroup.add(signPlaque);

    const signDecalMat = makeCanvasDecal('mat_coop_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F7EEDB';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6B4423';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#B83B3B';
        ctx2d.beginPath();
        ctx2d.ellipse(82, h * 0.5, 34, 44, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF5E1';
        ctx2d.beginPath();
        ctx2d.ellipse(82, h * 0.52, 20, 28, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#4A2C16';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FRESH EGGS', w * 0.60, h * 0.52, w * 0.68);
    }, { width: 512, height: 192, roughness: 0.46, metalness: 0.04 });
    mountSurfaceDecal('coop_sign_graphic', signPlaque, signDecalMat, [0.33, 0.105], { face: '+z', surfaceOffset: 0.005, parent: animGroup });

    // 6. Asymmetric Side Nesting Box (+X Wall) + Sloped Lid & Brass Hinges
    const nestX = L.coopX + L.houseW * 0.5 + L.nestW * 0.5 - 0.03;
    const nestY = L.wallBaseY + 0.24;
    const nestBox = markNamedPart(makeMesh('coop_nest_box', makeRoundedBox(L.nestW, L.nestH, L.nestD, 0.022, 2, 2.45, 0.94), matPrimary));
    nestBox.position.set(nestX, nestY, L.coopZ);
    animGroup.add(nestBox);

    const nestLid = markNamedPart(makeMesh('coop_nest_lid', makeRoundedBox(L.nestW + 0.08, 0.048, L.nestD + 0.08, 0.014, 2, 2.4), matRoof));
    nestLid.position.set(nestX + 0.015, nestY + L.nestH * 0.5 + 0.015, L.coopZ);
    nestLid.rotation.z = -0.22;
    animGroup.add(nestLid);

    for (const dz of [-0.15, 0.15]) {
        const nHinge = makeMesh(`coop_nest_hinge_${dz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.06, 0.016, 0.028, 0.004, 1, 2.5), matBrass);
        nHinge.position.set(L.coopX + L.houseW * 0.49, nestY + L.nestH * 0.5 + 0.055, L.coopZ + dz);
        nHinge.rotation.z = -0.22;
        animGroup.add(nHinge);
        makeStrutBetween(
            `coop_nest_brace_${dz > 0 ? 'f' : 'b'}`,
            [L.coopX + L.houseW * 0.45, L.floorY - 0.02, L.coopZ + dz],
            [nestX + 0.05, nestY - L.nestH * 0.46, L.coopZ + dz],
            0.018, matTimber, { parent: animGroup, embed: 0.02 }
        );
    }
    const nestHandle = makeMesh('coop_nest_handle', makeRoundedBox(0.024, 0.024, 0.10, 0.006, 1, 2.5), matBrass);
    nestHandle.position.set(nestX + L.nestW * 0.5 + 0.02, nestY + L.nestH * 0.44, L.coopZ);
    animGroup.add(nestHandle);

    // Left Wall (-X) Louvered Vent + Hanging Galvanized Feed Bucket
    const leftWallX = L.coopX - L.houseW * 0.5 * taperWin - 0.012;
    const leftVent = makeMesh('coop_left_vent', makeRecessedPanel(0.06, 0.20, 0.24, 0.028, 0.032, 0.006, { upAxis: '-x' }), matTrim);
    leftVent.position.set(leftWallX, winY, L.coopZ);
    animGroup.add(leftVent);

    const bucketX = L.coopX - L.houseW * 0.5 - 0.09;
    const bucketY = L.wallBaseY + 0.22;
    makeStrutBetween('coop_bucket_hook', [L.coopX - L.houseW * 0.46, bucketY + 0.12, L.coopZ + 0.14], [bucketX, bucketY + 0.11, L.coopZ + 0.14], 0.009, matIron, { parent: animGroup, embed: 0.015 });
    const bucketGeo = makeLatheProfile([[0, 0], [0.058, 0], [0.078, 0.14], [0.072, 0.14], [0.052, 0.012], [0, 0.012]], 12);
    const sideBucket = markNamedPart(makeMesh('coop_side_bucket', bucketGeo, matSteel));
    sideBucket.position.set(bucketX, bucketY - 0.04, L.coopZ + 0.14);
    animGroup.add(sideBucket);

    // Ground Foliage Tufts (Always present for organic charm)
    const tuftGeo = makeSmoothBlob(0.11, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.15 });
    for (const [ti, tx, tz] of [[1, -0.78, -0.72], [2, 0.72, -0.68], [3, -0.76, 0.04]]) {
        const tuft = makeMesh(`coop_grass_tuft_${ti}`, tuftGeo, matGrass);
        tuft.position.set(tx, L.soilTopY + 0.055, tz);
        tuft.rotation.y = rand() * Math.PI;
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // 7. Toggleable Structure: Fenced Chicken Run, Poultry Feeder, Waterer, Hay Bale & Egg Basket
    const runMeshes = [];
    if (hasRunAndFeeder) {
        const postH = 0.44;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2, postH, L.rPost * 2, 0.008, 1, 2.5));
        const postPts = [
            ['fl', L.runMinX, L.runMaxZ],
            ['fm', 0.0, L.runMaxZ],
            ['fr', L.runMaxX, L.runMaxZ],
            ['mr', L.runMaxX, L.runMinZ],
            ['ml', L.runMinX, L.runMinZ],
            ['br', L.runMaxX, -0.44]
        ];
        for (const [tag, px, pz] of postPts) {
            const p = makeMesh(`run_post_${tag}`, postGeo, matTimber);
            p.position.set(px, L.soilTopY + postH * 0.5 - 0.02, pz);
            p.rotation.z = (rand() - 0.5) * 0.04;
            animGroup.add(p);
            runMeshes.push(p);
        }
        postGeo.dispose();

        const railSegments = [
            ['front_l', [L.runMinX, L.runMaxZ], [0.0, L.runMaxZ]],
            ['front_r', [0.0, L.runMaxZ], [L.runMaxX, L.runMaxZ]],
            ['left', [L.runMinX, L.runMinZ], [L.runMinX, L.runMaxZ]],
            ['right_f', [L.runMaxX, L.runMinZ], [L.runMaxX, L.runMaxZ]],
            ['right_b', [L.runMaxX, -0.44], [L.runMaxX, L.runMinZ]]
        ];
        for (const [rTag, [ax, az], [bx, bz]] of railSegments) {
            for (const [ryTag, ry] of [['top', L.soilTopY + 0.34], ['bot', L.soilTopY + 0.10]]) {
                const rail = makeStrutBetween(`run_rail_${rTag}_${ryTag}`, [ax, ry, az], [bx, ry, bz], 0.015, matTimber, { parent: animGroup, embed: 0.012 });
                runMeshes.push(rail);
            }
            const midX = (ax + bx) * 0.5, midZ = (az + bz) * 0.5;
            const span = Math.hypot(bx - ax, bz - az);
            const steps = Math.max(2, Math.round(span / 0.22));
            for (let si = 1; si < steps; si++) {
                const u = si / steps;
                const wx = ax + (bx - ax) * u;
                const wz = az + (bz - az) * u;
                const wire = makeStrutBetween(`run_wire_${rTag}_${si}`, [wx, L.soilTopY + 0.10, wz], [wx, L.soilTopY + 0.34, wz], 0.006, matSteel, { parent: animGroup, embed: 0.008 });
                runMeshes.push(wire);
            }
            const midWire = makeStrutBetween(`run_midwire_${rTag}`, [ax, L.soilTopY + 0.22, az], [bx, L.soilTopY + 0.22, bz], 0.006, matSteel, { parent: animGroup, embed: 0.008 });
            runMeshes.push(midWire);
        }

        // Galvanized Poultry Feeder (Front-Right Yard)
        const feederX = 0.48, feederZ = 0.48;
        const feederPanGeo = makeLatheProfile([[0, 0], [0.115, 0], [0.125, 0.036], [0.108, 0.036], [0.095, 0.012], [0, 0.012]], 14);
        const feederPan = markNamedPart(makeMesh('coop_feeder_pan', feederPanGeo, matRedPlastic));
        feederPan.position.set(feederX, L.soilTopY + 0.008, feederZ);
        const feederConeGeo = makeLatheProfile([[0, 0.018], [0.072, 0.018], [0.056, 0.19], [0.080, 0.205], [0, 0.245]], 14);
        const feederCone = makeMesh('coop_feeder_cone', feederConeGeo, matSteel);
        feederCone.position.set(feederX, L.soilTopY + 0.008, feederZ);
        animGroup.add(feederPan, feederCone);
        runMeshes.push(feederPan, feederCone);

        // Mini Golden Hay Bale + Woven Egg Basket with 3 Vinyl Eggs (Front-Left Yard)
        const baleX = -0.52, baleZ = 0.50;
        const hayBale = markNamedPart(makeMesh('coop_hay_bale', makeRoundedBox(0.32, 0.20, 0.22, 0.032, 2, 2.35), matStraw));
        hayBale.position.set(baleX, L.soilTopY + 0.098, baleZ);
        hayBale.rotation.y = 0.18;
        animGroup.add(hayBale);
        runMeshes.push(hayBale);

        const strapGeo = makeRoundedBox(0.018, 0.212, 0.232, 0.005, 1, 2.5);
        for (const dx of [-0.08, 0.08]) {
            const strap = makeMesh(`coop_hay_strap_${dx > 0 ? 'l' : 'r'}`, strapGeo, matTimber);
            strap.position.set(baleX + Math.cos(0.18) * dx, L.soilTopY + 0.098, baleZ - Math.sin(0.18) * dx);
            strap.rotation.y = 0.18;
            animGroup.add(strap);
        }
        strapGeo.dispose();

        const basketX = 0.50, basketZ = 0.16;
        const basketGeo = makeLatheProfile([[0, 0], [0.095, 0], [0.125, 0.085], [0.105, 0.085], [0.082, 0.020], [0, 0.020]], 14);
        const eggBasket = markNamedPart(makeMesh('coop_egg_basket', basketGeo, matTimber));
        eggBasket.position.set(basketX, L.soilTopY + 0.008, basketZ);
        animGroup.add(eggBasket);

        const eggGeo = makeSmoothBlob(L.rEgg, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.85, scaleY: 1.18, scaleZ: 0.85 });
        const eggSpecs = [
            [1, -0.032, 0.045, 0.018, matEggCream, 0.16],
            [2, 0.034, 0.044, 0.014, matEggBrown, -0.22],
            [3, 0.002, 0.048, -0.028, matEggCream, 0.08]
        ];
        for (const [ei, ex, ey, ez, eMat, rz] of eggSpecs) {
            const egg = makeMesh(`coop_egg_${ei}`, eggGeo, eMat);
            egg.position.set(basketX + ex, L.soilTopY + ey, basketZ + ez);
            egg.rotation.z = rz;
            animGroup.add(egg);
        }
        eggGeo.dispose();
    }

    // 8. Building Bounded-Autonomy Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [popX, L.soilTopY + 0.01, L.rampEndZ + 0.08], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [cupolaX, vaneMastY1 + 0.02, L.coopZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [lanX, lanY, lanWallZ + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(soilBase, { name: 'col_coop_tile_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([cabinBody, roofMesh, nestBox], { name: 'col_coop_house', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (hasRunAndFeeder && runMeshes.length > 0) {
        addAutoCollider(runMeshes, { name: 'col_coop_run', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}