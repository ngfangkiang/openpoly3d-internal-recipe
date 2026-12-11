// Asset: harbor_warehouse | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'harbor_warehouse',
    name: 'Harbor Warehouse',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['harbor', 'warehouse', 'dock', 'maritime', 'building', 'pirate_cove', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_timber', options: ['weathered_timber', 'harbor_red', 'navy_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.0, min: 4.4, max: 5.8, step: 0.35 },
        floors: { type: 'integer', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasCraneAndCargo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Weathered Harbor Warehouse', values: { colorway: 'weathered_timber', accentColor: '', footprintWidth: 5.0, floors: 2, hasCraneAndCargo: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Dock Shed', values: { colorway: 'weathered_timber', accentColor: '', footprintWidth: 4.4, floors: 1, hasCraneAndCargo: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Red Cargo Depot', values: { colorway: 'harbor_red', accentColor: '', footprintWidth: 5.8, floors: 2, hasCraneAndCargo: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Pier', values: { colorway: 'navy_slate', accentColor: '#FF9E2C', footprintWidth: 5.35, floors: 2, hasCraneAndCargo: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Single-Story Cargo Hall', values: { colorway: 'harbor_red', accentColor: '#FFBE42', footprintWidth: 5.0, floors: 1, hasCraneAndCargo: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_dock_crane', 'wooden_cargo_crate_stack', 'harbor_beacon_lantern', 'pirate_cargo_skiff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeRecessedPanel, makeBeveledExtrude, makeFlaredRoof, evalFlaredRoofY,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_timber', 'harbor_red', 'navy_slate'], 'weathered_timber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.4, 5.8, 5.0);
    const floors = clampInt(options.floors, 1, 2, 2);
    const hasCraneAndCargo = options.hasCraneAndCargo !== undefined ? Boolean(options.hasCraneAndCargo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, floors, hasCraneAndCargo, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_timber: { planks: '#9C734B', timber: '#5D3E24', stone: '#6E7782', roof: '#3B5066', cloth: '#C94A3B', glow: '#FF9E2C' },
        harbor_red: { planks: '#9C3D38', timber: '#4F3420', stone: '#68707A', roof: '#394652', cloth: '#E0C088', glow: '#FFBE42' },
        navy_slate: { planks: '#49617A', timber: '#473323', stone: '#646C76', roof: '#2E3B4A', cloth: '#C95A3B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_timber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallHBase = floors === 2 ? 3.85 : 2.55;
    const L = strictLayout({
        S,
        floors,
        hasCraneAndCargo,
        plinthW: (footprintWidth + 1.35) * S,
        plinthH: 0.34 * S,
        plinthD: 5.35 * S,
        deckH: 0.14 * S,
        wallW: footprintWidth * S,
        wallH: wallHBase * S,
        wallD: 3.65 * S,
        wallTaper: Math.min(0.94, roleProfile.wallTaper || 0.94),
        roofW: (footprintWidth + 0.92) * S,
        roofD: 4.55 * S,
        pitchH: (floors === 2 ? 1.82 : 1.56) * S,
        roofThick: 0.16 * S,
        roofSag: 0.08 * S,
        bayW: 1.56 * S,
        bayH: 1.88 * S,
        rBarrel: 0.24 * S,
        rBollard: 0.13 * S,
        rPulley: 0.18 * S,
        rPipe: 0.15 * S
    });

    const matPlanks = makeMat('mat_wh_planks', 'wood_natural', { color: pal.planks, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
    const matTimber = makeMat('mat_wh_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03, weathering: 'subtle' });
    const matStone = makeMat('mat_wh_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRoof = makeMat('mat_wh_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.14, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_wh_iron', 'metal_hardware', { color: '#383E48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_wh_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matCloth = makeMat('mat_wh_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_wh_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.45, depthWrite: false });
    const matGlow = makeMat('mat_wh_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_timber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wh_planks) matByName.mat_wh_planks.color.set(p.planks);
        if (matByName.mat_wh_timber) matByName.mat_wh_timber.color.set(p.timber);
        if (matByName.mat_wh_roof) matByName.mat_wh_roof.color.set(p.roof);
        if (matByName.mat_wh_cloth) matByName.mat_wh_cloth.color.set(p.cloth);
        if (matByName.mat_wh_glow) {
            matByName.mat_wh_glow.color.set(g);
            setDayEmissive(matByName.mat_wh_glow, g, 0.20);
            setNightEmissive(matByName.mat_wh_glow, g, 1.50);
        }
    });

    // 1. Stone Quay Plinth & Raised Timber Pier Deck
    const quayBase = markNamedPart(makeMesh('warehouse_quay_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matStone));
    quayBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(quayBase);

    const deckY = L.plinthH + L.deckH * 0.5 - 0.015 * S;
    const pierDeck = markNamedPart(makeMesh('warehouse_pier_deck', makeRoundedBox(L.plinthW - 0.16 * S, L.deckH, L.plinthD - 0.16 * S, 0.04 * S, 2, 2.5), matTimber));
    pierDeck.position.set(0, deckY, 0);
    animGroup.add(pierDeck);

    const deckTopY = L.plinthH + L.deckH - 0.015 * S;
    const pilingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.16 * S, 0.12 * S], [0.135 * S, 0.72 * S], [0.145 * S, 0.80 * S], [0.11 * S, 0.86 * S], [0, 0.86 * S]
    ], 10));
    const pilingXList = [-L.plinthW * 0.44, -L.plinthW * 0.18, L.plinthW * 0.18, L.plinthW * 0.44];
    for (let i = 0; i < pilingXList.length; i++) {
        const px = pilingXList[i];
        const pile = makeMesh(`dock_piling_f_${i + 1}`, pilingGeo, matTimber);
        pile.position.set(px, 0, L.plinthD * 0.5 - 0.18 * S);
        pile.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(pile);
    }
    pilingGeo.dispose();

    const plankGeo = makeRoundedBox(0.56 * S, 0.045 * S, 0.82 * S, 0.012 * S, 1, 2.5);
    for (let pi = 0; pi < 5; pi++) {
        const px = -L.wallW * 0.42 + (pi / 4) * L.wallW * 0.84;
        const board = makeMesh(`pier_apron_plank_${pi + 1}`, plankGeo, matPlanks);
        board.position.set(px, deckTopY + 0.014 * S, L.wallD * 0.5 + 0.46 * S);
        board.rotation.y = (rand() - 0.5) * 0.04;
        animGroup.add(board);
    }
    plankGeo.dispose();

    // 2. Tapered Warehouse Body, Stone Dado & Structural Framing
    const wallBaseY = deckTopY - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('warehouse_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matPlanks));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const dadoH = 0.62 * S;
    const dadoMesh = makeMesh('warehouse_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, dadoH, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone);
    dadoMesh.position.set(0, wallBaseY + dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.04 * S, 0.24 * S, 0.035 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`warehouse_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    if (floors === 2) {
        const beltY = wallBaseY + L.wallH * 0.52;
        const beltTaper = 1 - (1 - L.wallTaper) * 0.52;
        const beltBeam = makeMesh('warehouse_mid_belt_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * beltTaper + 0.16 * S, 0.20 * S, L.wallD * beltTaper + 0.16 * S, 0.03 * S, 1, 2.5)), matTimber);
        beltBeam.position.set(0, beltY, 0);
        animGroup.add(beltBeam);
    }

    // 3. Flared Roof (ridgeAxis: 'x'), Gables & Clerestory Monitor
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('warehouse_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('warehouse_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.465;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.465, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`warehouse_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlanks);
        g.position.set(sgn * (L.wallW * 0.445), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const monitorW = L.wallW * 0.48;
    const monitorY = roofBaseY + L.pitchH + 0.12 * S;
    const monitorBody = markNamedPart(makeMesh('warehouse_roof_monitor', makeRoundedBox(monitorW, 0.42 * S, 0.86 * S, 0.04 * S, 1, 2.5), matTimber));
    monitorBody.position.set(0, monitorY + 0.12 * S, 0);
    const monitorCap = makeMesh('warehouse_monitor_cap', makeRoundedBox(monitorW + 0.24 * S, 0.14 * S, 1.08 * S, 0.03 * S, 1, 2.5), matRoof);
    monitorCap.position.set(0, monitorY + 0.36 * S, 0);
    const monitorGlass = makeMesh('warehouse_monitor_glass', makeRoundedBox(monitorW - 0.18 * S, 0.18 * S, 0.90 * S, 0.015 * S, 1, 2.5), matGlow, false);
    monitorGlass.position.set(0, monitorY + 0.16 * S, 0);
    animGroup.add(monitorBody, monitorCap, monitorGlass);

    // 4. Front Recessed Cargo Loading Bay (+Z), Awning & Upper Hoist Loft
    const frontWallZ = L.wallD * 0.5;
    const cargoBay = markNamedPart(makeMesh('warehouse_cargo_bay', makeRecessedPanel(L.bayW, L.bayH, 0.30 * S, 0.13 * S, 0.22 * S, 0.025 * S), matTimber));
    cargoBay.position.set(0, wallBaseY + L.bayH * 0.5, frontWallZ + 0.04 * S);
    animGroup.add(cargoBay);

    const doorLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.40, L.bayH - 0.24 * S, 0.08 * S, 0.02 * S, 1, 2.5));
    const doorStrapGeo = makeRoundedBox(L.bayW * 0.36, 0.08 * S, 0.03 * S, 0.01 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const leaf = makeMesh(`cargo_door_leaf_${sgn > 0 ? 'l' : 'r'}`, doorLeafGeo, matPlanks);
        leaf.position.set(sgn * L.bayW * 0.21, wallBaseY + L.bayH * 0.5, frontWallZ + 0.02 * S);
        animGroup.add(leaf);
        for (const sy of [-0.42 * S, 0.42 * S]) {
            const strap = makeMesh(`cargo_door_strap_${sgn > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, doorStrapGeo, matIron);
            strap.position.set(sgn * L.bayW * 0.21, wallBaseY + L.bayH * 0.5 + sy, frontWallZ + 0.068 * S);
            animGroup.add(strap);
        }
    }
    doorLeafGeo.dispose();
    doorStrapGeo.dispose();

    const loadingRamp = makeMesh('warehouse_loading_ramp', makeRoundedBox(L.bayW + 0.18 * S, 0.10 * S, 0.52 * S, 0.02 * S, 1, 2.5), matTimber);
    loadingRamp.position.set(0, deckTopY + 0.03 * S, frontWallZ + 0.26 * S);
    loadingRamp.rotation.x = 0.14;
    animGroup.add(loadingRamp);

    const awningY = wallBaseY + L.bayH + 0.16 * S;
    const awning = markNamedPart(makeMesh('warehouse_front_awning', makeRoundedBox(L.bayW + 0.64 * S, 0.11 * S, 0.84 * S, 0.03 * S, 2, 2.45), matCloth));
    awning.position.set(0, awningY, frontWallZ + 0.38 * S);
    awning.rotation.x = 0.24;
    animGroup.add(awning);

    for (const sgn of [-1, 1]) {
        const bx = sgn * (L.bayW * 0.5 + 0.16 * S);
        makeStrutBetween(`awning_brace_${sgn > 0 ? 'l' : 'r'}`, [bx, wallBaseY + L.bayH - 0.32 * S, frontWallZ], [bx, awningY - 0.06 * S, frontWallZ + 0.68 * S], 0.042 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    }

    if (floors === 2) {
        const loftY = wallBaseY + L.wallH * 0.74;
        const loftTaper = 1 - (1 - L.wallTaper) * 0.74;
        const loftZ = L.wallD * 0.5 * loftTaper + 0.03 * S;
        const loftBay = markNamedPart(makeMesh('warehouse_loft_bay', makeRecessedPanel(1.18 * S, 1.12 * S, 0.22 * S, 0.10 * S, 0.14 * S, 0.02 * S), matTimber));
        loftBay.position.set(0, loftY, loftZ);
        const loftGlass = makeMesh('warehouse_loft_glass', makeRoundedBox(0.92 * S, 0.86 * S, 0.05 * S, 0.012 * S, 1, 2.5), matGlow, false);
        loftGlass.position.set(0, loftY, loftZ + 0.02 * S);
        const loftSill = makeMesh('warehouse_loft_sill', makeRoundedBox(1.34 * S, 0.10 * S, 0.28 * S, 0.02 * S, 1, 2.5), matTimber);
        loftSill.position.set(0, loftY - 0.58 * S, loftZ + 0.05 * S);
        animGroup.add(loftBay, loftGlass, loftSill);
    }

    // 5. Taper-Aligned Windows (Front, Back & Sides) + Rear Service Hatch
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.82 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.62 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const sillGeo = makeRoundedBox(0.88 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + (floors === 2 ? 1.46 : 1.38) * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const winSpecs = [
        [1, L.wallW * 0.34, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, -L.wallW * 0.34, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [3, L.wallW * 0.28, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [4, -L.wallW * 0.28, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [5, L.wallW * 0.5 * taperAtWin + 0.02 * S, 0.45 * S, Math.PI * 0.5, -slopeX],
        [6, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0.45 * S, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const wf = makeMesh(`warehouse_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`warehouse_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`warehouse_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.42 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();

    const rearDoor = markNamedPart(makeMesh('warehouse_rear_service_door', makeRecessedPanel(0.96 * S, 1.56 * S, 0.22 * S, 0.10 * S, 0.14 * S, 0.02 * S), matTimber));
    rearDoor.position.set(0, wallBaseY + 0.78 * S, -(L.wallD * 0.5 + 0.03 * S));
    rearDoor.rotation.y = Math.PI;
    const rearStep = makeMesh('warehouse_rear_step', makeRoundedBox(1.14 * S, 0.14 * S, 0.44 * S, 0.03 * S, 1, 2.5), matStone);
    rearStep.position.set(0, deckTopY + 0.05 * S, -(L.wallD * 0.5 + 0.24 * S));
    animGroup.add(rearDoor, rearStep);

    // 6. 512px Maritime Compass Medallion & Pier Signage Decals
    const compassMat = makeCanvasDecal('mat_wh_compass', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.20, clipCircle: true });

    const plaqueBase = markNamedPart(makeMesh('warehouse_compass_plaque', makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.36 * S, 0.04 * S], [0.33 * S, 0.07 * S], [0, 0.07 * S]
    ], 16), matBrass));
    plaqueBase.rotation.x = Math.PI * 0.5;
    plaqueBase.position.set(0, awningY + 0.44 * S, frontWallZ * (1 - (1 - L.wallTaper) * 0.58) + 0.03 * S);
    animGroup.add(plaqueBase);
    mountSurfaceDecal('warehouse_compass_decal', plaqueBase, compassMat, [0.58 * S, 0.58 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup });

    const signMat = makeCanvasDecal('mat_wh_pier_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B221A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFF3D6';
        ctx2d.font = 'bold 68px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PIER 04 CARGO', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 160, roughness: 0.46, metalness: 0.08 });

    const fasciaBoard = makeMesh('warehouse_fascia_sign', makeRoundedBox(1.62 * S, 0.42 * S, 0.09 * S, 0.02 * S, 1, 2.5), matTimber);
    fasciaBoard.position.set(0, awningY + 0.08 * S, frontWallZ + 0.78 * S);
    animGroup.add(fasciaBoard);
    mountSurfaceDecal('warehouse_fascia_decal', fasciaBoard, signMat, [1.46 * S, 0.34 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // 7. Hero Asymmetric Hoist Crane, Smokestack, Lantern Sign & Clamped Cargo
    if (hasCraneAndCargo) {
        // Projecting front roof hoist beam + pulley wheel + cargo hook
        const hoistY = roofBaseY + (floors === 2 ? 0.32 : 0.22) * S;
        const hoistZEnd = frontWallZ + 1.24 * S;
        const hoistBeam = markNamedPart(makeMesh('warehouse_hoist_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.22 * S, 1.55 * S, 0.03 * S, 1, 2.5)), matTimber));
        hoistBeam.position.set(0, hoistY, frontWallZ + 0.54 * S);
        animGroup.add(hoistBeam);
        makeStrutBetween('hoist_beam_brace', [0, hoistY - 0.56 * S, frontWallZ - 0.04 * S], [0, hoistY - 0.04 * S, hoistZEnd - 0.26 * S], 0.048 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        const pulley = makeMesh('warehouse_hoist_pulley', makeLatheProfile([
            [0, -0.05 * S], [L.rPulley, -0.05 * S], [L.rPulley * 0.76, 0], [L.rPulley, 0.05 * S], [0, 0.05 * S]
        ], 14), matIron);
        pulley.rotation.z = Math.PI * 0.5;
        pulley.position.set(0, hoistY - 0.22 * S, hoistZEnd - 0.14 * S);
        animGroup.add(pulley);
        makeStrutBetween('hoist_pulley_yoke', [0, hoistY, hoistZEnd - 0.14 * S], [0, hoistY - 0.22 * S, hoistZEnd - 0.14 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const hookTopY = hoistY - 0.88 * S;
        makeStrutBetween('hoist_rope_line', [0, hoistY - 0.24 * S, hoistZEnd - 0.14 * S], [0, hookTopY, hoistZEnd - 0.14 * S], 0.018 * S, matCloth, { parent: animGroup, embed: 0.02 * S });
        const hookGeo = makeTaperedTube([
            [0, hookTopY, hoistZEnd - 0.14 * S],
            [0, hookTopY - 0.16 * S, hoistZEnd - 0.14 * S],
            [0.09 * S, hookTopY - 0.26 * S, hoistZEnd - 0.14 * S],
            [0.14 * S, hookTopY - 0.18 * S, hoistZEnd - 0.14 * S]
        ], [0.028 * S, 0.032 * S, 0.026 * S, 0.016 * S], 10, 8);
        animGroup.add(makeMesh('warehouse_hoist_hook', hookGeo, matIron));
        hookGeo.dispose();

        // Asymmetric iron flue smokestack on -X side
        const flueX = -(L.wallW * 0.5 + 0.16 * S);
        const flueZ = -L.wallD * 0.22;
        const flueH = L.wallH + L.pitchH * 0.82;
        const flueBase = makeMesh('warehouse_flue_base', makeRoundedBox(0.46 * S, 0.92 * S, 0.46 * S, 0.04 * S, 1, 2.5), matStone);
        flueBase.position.set(flueX, wallBaseY + 0.46 * S, flueZ);
        const fluePipe = markNamedPart(makeMesh('warehouse_flue_pipe', makeLatheProfile([
            [0, 0], [L.rPipe, 0], [L.rPipe * 0.88, flueH - 0.82 * S], [L.rPipe * 1.18, flueH - 0.78 * S], [L.rPipe * 1.18, flueH - 0.70 * S], [0, flueH - 0.70 * S]
        ], 12), matIron));
        fluePipe.position.set(flueX, wallBaseY + 0.82 * S, flueZ);
        const flueCap = makeMesh('warehouse_flue_cap', makeLatheProfile([
            [0, 0], [L.rPipe * 1.45, 0], [L.rPipe * 0.35, 0.16 * S], [0, 0.18 * S]
        ], 12), matIron);
        flueCap.position.set(flueX, wallBaseY + flueH + 0.22 * S, flueZ);
        animGroup.add(flueBase, fluePipe, flueCap);
        makeStrutBetween('flue_cap_strut', [flueX, wallBaseY + flueH + 0.10 * S, flueZ], [flueX, wallBaseY + flueH + 0.24 * S, flueZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('flue_wall_bracket', [flueX + 0.24 * S, wallBaseY + L.wallH * 0.72, flueZ], [flueX, wallBaseY + L.wallH * 0.72, flueZ], 0.03 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        // Hanging harbor lantern on +X front corner
        const lantX = L.wallW * 0.44;
        const lantY = wallBaseY + 2.18 * S;
        const lantZ = frontWallZ + 0.46 * S;
        makeStrutBetween('lantern_bracket_arm', [lantX, lantY, frontWallZ - 0.04 * S], [lantX, lantY, lantZ + 0.10 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_chain', [lantX, lantY, lantZ], [lantX, lantY - 0.22 * S, lantZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        const lantCap = makeMesh('harbor_lantern_cap', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.06 * S, 0.10 * S], [0, 0.12 * S]], 10), matBrass);
        lantCap.position.set(lantX, lantY - 0.30 * S, lantZ);
        const lantCore = makeMesh('harbor_lantern_core', makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.03 * S, 1, 2.4), matGlow, false);
        lantCore.position.set(lantX, lantY - 0.41 * S, lantZ);
        const lantGlass = makeMesh('harbor_lantern_glass', makeRoundedBox(0.22 * S, 0.26 * S, 0.22 * S, 0.03 * S, 1, 2.4), matGlass, false);
        lantGlass.position.set(lantX, lantY - 0.41 * S, lantZ);
        const lantBase = makeMesh('harbor_lantern_base', makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.015 * S, 1, 2.5), matBrass);
        lantBase.position.set(lantX, lantY - 0.56 * S, lantZ);
        animGroup.add(lantCap, lantCore, lantGlass, lantBase);

        // Clamped dockside cargo crates, barrels & mooring bollard
        const maxPropX = L.plinthW * 0.5 - 0.52 * S;
        const maxPropZ = L.plinthD * 0.5 - 0.48 * S;
        const crateX = Math.min(L.wallW * 0.38, maxPropX);
        const crateZ = Math.min(frontWallZ + 0.48 * S, maxPropZ);
        const crate1 = markNamedPart(makeMesh('dock_cargo_crate_1', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.58 * S, 0.62 * S, 0.035 * S, 1, 2.5)), matPlanks));
        crate1.position.set(crateX, deckTopY + 0.28 * S, crateZ);
        crate1.rotation.y = 0.12;
        const crate2 = makeMesh('dock_cargo_crate_2', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.44 * S, 0.46 * S, 0.03 * S, 1, 2.5)), matTimber);
        crate2.position.set(crateX - 0.04 * S, deckTopY + 0.78 * S, crateZ - 0.02 * S);
        crate2.rotation.y = -0.22;
        animGroup.add(crate1, crate2);

        const barrelGeo = makeLatheProfile([
            [0, 0], [L.rBarrel * 0.84, 0], [L.rBarrel, 0.18 * S], [L.rBarrel * 1.04, 0.34 * S],
            [L.rBarrel, 0.50 * S], [L.rBarrel * 0.84, 0.66 * S], [0, 0.66 * S]
        ], 12);
        const hoopGeo = makeLatheProfile([
            [L.rBarrel * 0.92, 0], [L.rBarrel * 1.06, 0], [L.rBarrel * 1.06, 0.045 * S], [L.rBarrel * 0.92, 0.045 * S]
        ], 12);
        const barrelX = -Math.min(L.wallW * 0.36, maxPropX);
        const barrelZ = Math.min(frontWallZ + 0.42 * S, maxPropZ);
        for (const [bi, dx, dz] of [[1, 0, 0], [2, -0.44 * S, -0.18 * S]]) {
            const bx = clamp(barrelX + dx, -maxPropX, maxPropX, barrelX);
            const bz = clamp(barrelZ + dz, -maxPropZ, maxPropZ, barrelZ);
            const bar = makeMesh(`dock_barrel_${bi}`, barrelGeo, matTimber);
            bar.position.set(bx, deckTopY - 0.01 * S, bz);
            animGroup.add(bar);
            for (const hy of [0.16 * S, 0.46 * S]) {
                const hoop = makeMesh(`dock_barrel_hoop_${bi}_${hy > 0.3 * S ? 't' : 'b'}`, hoopGeo, matIron);
                hoop.position.set(bx, deckTopY + hy, bz);
                animGroup.add(hoop);
            }
        }
        barrelGeo.dispose();
        hoopGeo.dispose();

        const bollardGeo = makeLatheProfile([
            [0, 0], [L.rBollard * 1.35, 0], [L.rBollard * 1.35, 0.06 * S], [L.rBollard * 0.85, 0.09 * S],
            [L.rBollard * 0.85, 0.32 * S], [L.rBollard * 1.18, 0.36 * S], [L.rBollard * 1.05, 0.44 * S], [0, 0.44 * S]
        ], 12);
        const bollard = makeMesh('dock_mooring_bollard', bollardGeo, matIron);
        bollard.position.set(Math.min(L.plinthW * 0.38, maxPropX), deckTopY - 0.01 * S, maxPropZ);
        animGroup.add(bollard);
        bollardGeo.dispose();
    }

    // 8. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, deckTopY, frontWallZ + 0.38 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, monitorY + 0.44 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.34, wallBaseY + 1.65 * S, frontWallZ + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([quayBase, pierDeck, wallMesh], { name: 'col_warehouse_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_warehouse_roof', type: 'box', parentNode: animGroup,
        center: [0, roofBaseY + L.pitchH * 0.55, 0],
        halfExtents: [L.roofW * 0.5, L.pitchH * 0.55, L.roofD * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}