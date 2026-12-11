// Asset: mediterranean_villa | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Blueprint: 2-story vinyl_chibi Mediterranean villa on a travertine plinth with flared terracotta roof,
// arched portico, upper balcony, asymmetric stone chimney, side timber pergola, plunge pool, and cypress accents.

export const meta = {
    id: 'mediterranean_villa',
    name: 'Mediterranean Villa',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'villa', 'mediterranean', 'house', 'resort', 'greco_roman', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_cream', options: ['terracotta_cream', 'aegean_cobalt', 'tuscan_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.0, min: 4.2, max: 5.8, step: 0.4 },
        hasSidePergolaAndPool: { type: 'boolean', group: 'structure', default: true },
        hasUpperBalconyAndChimney: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terracotta Villa', values: { colorway: 'terracotta_cream', accentColor: '', footprintWidth: 5.0, hasSidePergolaAndPool: true, hasUpperBalconyAndChimney: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Aegean Cottage', values: { colorway: 'aegean_cobalt', accentColor: '', footprintWidth: 4.2, hasSidePergolaAndPool: false, hasUpperBalconyAndChimney: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Tuscan Estate', values: { colorway: 'tuscan_ochre', accentColor: '', footprintWidth: 5.8, hasSidePergolaAndPool: true, hasUpperBalconyAndChimney: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Poolside Villa', values: { colorway: 'terracotta_cream', accentColor: '#FF9E2C', footprintWidth: 5.0, hasSidePergolaAndPool: true, hasUpperBalconyAndChimney: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cliffside Balcony Villa', values: { colorway: 'aegean_cobalt', accentColor: '#48D1CC', footprintWidth: 5.4, hasSidePergolaAndPool: false, hasUpperBalconyAndChimney: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['roman_marble_fountain', 'terracotta_olive_planter', 'mediterranean_stone_arch', 'coastal_pergola_lounger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_cream', 'aegean_cobalt', 'tuscan_ochre'], 'terracotta_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.8, 5.0);
    const hasSidePergolaAndPool = options.hasSidePergolaAndPool !== undefined ? Boolean(options.hasSidePergolaAndPool) : true;
    const hasUpperBalconyAndChimney = options.hasUpperBalconyAndChimney !== undefined ? Boolean(options.hasUpperBalconyAndChimney) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway, accentColor, footprintWidth, hasSidePergolaAndPool,
        hasUpperBalconyAndChimney, nightMode, scale: S
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_cream: { plaster: '#F6EDE0', stone: '#D5C9B6', timber: '#7A4F2B', roof: '#C25B3A', shutter: '#3F7D6A', blossom: '#E45A84', water: '#2BB8C8', glow: '#FF9E2C' },
        aegean_cobalt: { plaster: '#F4F7FA', stone: '#CBD3DC', timber: '#684730', roof: '#2F6FD6', shutter: '#2458A8', blossom: '#EE628C', water: '#22C2DC', glow: '#FFBE4F' },
        tuscan_ochre: { plaster: '#EFE0BD', stone: '#C6B69C', timber: '#633F22', roof: '#A9462A', shutter: '#4D6B3C', blossom: '#E87358', water: '#2DA8B2', glow: '#FF9A28' }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const houseW = footprintWidth * S;
    const houseD = 3.8 * S;
    const floor1H = 1.78 * S;
    const floor2H = 1.66 * S;
    const houseH = floor1H + floor2H;
    const terraceW = hasSidePergolaAndPool ? 2.25 * S : 0;
    const houseX = -terraceW * 0.5;
    const plinthH = 0.26 * S;
    const wallBaseY = plinthH - 0.02 * S;
    const roofBaseY = wallBaseY + houseH - 0.06 * S;
    const wallTaper = roleProfile.wallTaper || 0.94;
    const roofSag = 0.09 * S;

    const L = strictLayout({
        S,
        houseW, houseD, floor1H, floor2H, houseH, houseX, terraceW,
        plinthW: houseW + terraceW + 1.16 * S, plinthH, plinthD: houseD + 1.56 * S,
        wallBaseY, roofBaseY, wallTaper,
        roofW: houseW + 0.88 * S, roofD: houseD + 0.88 * S, pitchH: 1.48 * S, roofThick: 0.18 * S, roofSag,
        doorX: houseX - houseW * 0.14
    });

    const matPlaster = makeMat('mat_villa_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02 });
    const matStone = makeMat('mat_villa_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matTimber = makeMat('mat_villa_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.02 });
    const matRoof = makeMat('mat_villa_roof', 'primary_surface', { color: pal.roof, roughness: 0.58, metalness: 0.06, microKind: 'roof_tiles' });
    const matShutter = makeMat('mat_villa_shutter', 'secondary_trim', { color: pal.shutter, roughness: 0.64, metalness: 0.03, microKind: 'wood' });
    const matBrass = makeMat('mat_villa_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_villa_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.55, hdrMetalness: 0.86 });
    const matFoliage = makeMat('mat_villa_foliage', 'primary_surface', { color: '#4B8E44', roughness: 0.82, metalness: 0.02 });
    const matBlossom = makeMat('mat_villa_blossom', 'cloth_accent', { color: pal.blossom, roughness: 0.74, metalness: 0.02 });
    const matWater = makeMat('mat_villa_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.18,
        emissive: pal.water, emissiveIntensity: nightMode ? 0.42 : 0.04,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.04, nightEmissive: pal.water, nightEmissiveIntensity: 0.42
    });
    const matGlow = makeMat('mat_villa_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_villa_plaster) matByName.mat_villa_plaster.color.set(p.plaster);
        if (matByName.mat_villa_stone) matByName.mat_villa_stone.color.set(p.stone);
        if (matByName.mat_villa_timber) matByName.mat_villa_timber.color.set(p.timber);
        if (matByName.mat_villa_roof) matByName.mat_villa_roof.color.set(p.roof);
        if (matByName.mat_villa_shutter) matByName.mat_villa_shutter.color.set(p.shutter);
        if (matByName.mat_villa_blossom) matByName.mat_villa_blossom.color.set(p.blossom);
        if (matByName.mat_villa_water) {
            matByName.mat_villa_water.color.set(p.water);
            setDayEmissive(matByName.mat_villa_water, p.water, 0.04);
            setNightEmissive(matByName.mat_villa_water, p.water, 0.42);
        }
        if (matByName.mat_villa_window_glow) {
            matByName.mat_villa_window_glow.color.set(g);
            setDayEmissive(matByName.mat_villa_window_glow, g, 0.20);
            setNightEmissive(matByName.mat_villa_window_glow, g, 1.45);
        }
    });

    const taperAtY = (y) => 1 - (1 - L.wallTaper) * Math.max(0, Math.min(1, (y - L.wallBaseY) / L.houseH));
    const slopeZ = Math.atan2(L.houseD * 0.5 * (1 - L.wallTaper), L.houseH);
    const slopeX = Math.atan2(L.houseW * 0.5 * (1 - L.wallTaper), L.houseH);

    // 1. Travertine Diorama Plinth & Main Stucco Volume
    const plinth = markNamedPart(makeMesh('villa_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallMesh = markNamedPart(makeMesh('villa_walls', makeRoundedBox(L.houseW, L.houseH, L.houseD, 0.08 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(L.houseX, L.wallBaseY + L.houseH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDado = markNamedPart(makeMesh('villa_stone_dado', makeRoundedBox(L.houseW + 0.12 * S, 0.50 * S, L.houseD + 0.12 * S, 0.05 * S, 2, 2.5), matStone));
    stoneDado.position.set(L.houseX, L.wallBaseY + 0.25 * S, 0);
    animGroup.add(stoneDado);

    const beltY = L.wallBaseY + L.floor1H;
    const tBelt = taperAtY(beltY);
    const beltCourse = makeMesh('villa_belt_course', bakeConvexEdgeHighlight(makeRoundedBox(L.houseW * tBelt + 0.16 * S, 0.15 * S, L.houseD * tBelt + 0.16 * S, 0.035 * S, 2, 2.5)), matStone);
    beltCourse.position.set(L.houseX, beltY, 0);
    animGroup.add(beltCourse);

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.26 * S, 0.28 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            for (let qi = 0; qi < 3; qi++) {
                const qy = L.wallBaseY + 0.72 * S + qi * 0.88 * S;
                const tq = taperAtY(qy);
                const q = makeMesh(`villa_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${qi}`, quoinGeo, matStone);
                q.position.set(L.houseX + sx * (L.houseW * 0.5 * tq - 0.06 * S), qy, sz * (L.houseD * 0.5 * tq - 0.06 * S));
                animGroup.add(q);
            }
        }
    }
    quoinGeo.dispose();

    // 2. Flared Terracotta Roof, Gables & Ridge Finials
    const roofMesh = markNamedPart(makeMesh('villa_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(L.houseX, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('villa_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.10 * S, 0.22 * S, 0.24 * S, 0.05 * S, 2, 2.5)), matRoof);
    ridgeBeam.position.set(L.houseX, L.roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.11 * S, 0.08 * S], [0.07 * S, 0.18 * S], [0.09 * S, 0.24 * S], [0, 0.30 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`villa_ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matStone);
        fin.position.set(L.houseX + sx * (L.roofW * 0.48), L.roofBaseY + L.pitchH + 0.14 * S, 0);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const gHalfD = L.houseD * 0.47 * L.wallTaper;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.houseW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`villa_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(L.houseX + sgn * (L.houseW * 0.44 * L.wallTaper), L.roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // 3. Recessed Front Entry Portico, Columns, Steps & 512px Civilization Medallion
    const doorY = L.wallBaseY + 0.80 * S;
    const tDoor = taperAtY(doorY);
    const frontWallZAtDoor = L.houseD * 0.5 * tDoor;
    const doorFrame = markNamedPart(makeMesh('villa_front_door', makeRecessedPanel(1.12 * S, 1.56 * S, 0.28 * S, 0.11 * S, 0.20 * S, 0.02 * S), matTimber));
    doorFrame.position.set(L.doorX, doorY, frontWallZAtDoor + 0.08 * S);
    animGroup.add(doorFrame);

    const doorKnob = makeMesh('villa_door_handle', makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
    doorKnob.position.set(L.doorX + 0.30 * S, doorY - 0.04 * S, frontWallZAtDoor + 0.15 * S);
    animGroup.add(doorKnob);

    const step1 = makeMesh('villa_entry_step_1', makeRoundedBox(1.58 * S, 0.10 * S, 0.56 * S, 0.025 * S, 1, 2.5), matStone);
    step1.position.set(L.doorX, L.plinthH + 0.05 * S, frontWallZAtDoor + 0.34 * S);
    const step2 = makeMesh('villa_entry_step_2', makeRoundedBox(1.36 * S, 0.10 * S, 0.34 * S, 0.025 * S, 1, 2.5), matStone);
    step2.position.set(L.doorX, L.plinthH + 0.15 * S, frontWallZAtDoor + 0.22 * S);
    animGroup.add(step1, step2);

    const colGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.14 * S, 0.10 * S], [0.10 * S, 0.16 * S],
        [0.085 * S, 1.40 * S], [0.13 * S, 1.50 * S], [0.14 * S, 1.58 * S], [0, 1.58 * S]
    ], 14);
    const porticoColZ = frontWallZAtDoor + 0.58 * S;
    for (const sx of [-1, 1]) {
        const col = makeMesh(`villa_portico_col_${sx > 0 ? 'l' : 'r'}`, colGeo, matStone);
        col.position.set(L.doorX + sx * 0.68 * S, L.plinthH - 0.01 * S, porticoColZ);
        animGroup.add(col);
    }
    colGeo.dispose();

    const porticoLintel = markNamedPart(makeMesh('villa_portico_lintel', bakeConvexEdgeHighlight(makeRoundedBox(1.74 * S, 0.24 * S, 0.84 * S, 0.035 * S, 2, 2.5)), matStone));
    porticoLintel.position.set(L.doorX, L.plinthH + 1.66 * S, frontWallZAtDoor + 0.34 * S);
    animGroup.add(porticoLintel);

    const porticoRoof = makeMesh('villa_portico_roof', makeRoundedBox(1.88 * S, 0.14 * S, 0.94 * S, 0.04 * S, 2, 2.4), matRoof);
    porticoRoof.position.set(L.doorX, L.plinthH + 1.84 * S, frontWallZAtDoor + 0.38 * S);
    porticoRoof.rotation.x = 0.22;
    animGroup.add(porticoRoof);

    const plaqueMesh = makeMesh('villa_lintel_plaque', makeRoundedBox(0.52 * S, 0.28 * S, 0.06 * S, 0.015 * S, 1, 2.5), matStone);
    plaqueMesh.position.set(L.doorX, L.plinthH + 1.66 * S, frontWallZAtDoor + 0.78 * S);
    animGroup.add(plaqueMesh);

    const motifMat = makeCanvasDecal('mat_villa_sunburst_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.stone, primaryColor: '#D4A24C', accentColor: pal.roof });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.38, metalness: 0.18 });
    mountSurfaceDecal('villa_lintel_medallion', plaqueMesh, motifMat, [0.24 * S, 0.24 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup });

    // 4. Multi-Facade Recessed Windows, Shutters & Flower Boxes
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.86 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.88 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const shutterGeo = makeRoundedBox(0.24 * S, 0.78 * S, 0.05 * S, 0.015 * S, 1, 2.5);

    const winY1 = L.wallBaseY + 1.04 * S;
    const winY2 = L.wallBaseY + L.floor1H + 0.86 * S;
    const tW1 = taperAtY(winY1);
    const tW2 = taperAtY(winY2);

    const windowDefs = [
        [1, L.houseX + L.houseW * 0.25, winY1, L.houseD * 0.5 * tW1 + 0.02 * S, 0, -slopeZ, true],
        [2, L.houseX - L.houseW * 0.22, winY2, L.houseD * 0.5 * tW2 + 0.02 * S, 0, -slopeZ, true],
        [3, L.houseX + L.houseW * 0.22, winY2, L.houseD * 0.5 * tW2 + 0.02 * S, 0, -slopeZ, true],
        [4, L.houseX - L.houseW * 0.22, winY1, -(L.houseD * 0.5 * tW1 + 0.02 * S), Math.PI, -slopeZ, true],
        [5, L.houseX + L.houseW * 0.22, winY1, -(L.houseD * 0.5 * tW1 + 0.02 * S), Math.PI, -slopeZ, false],
        [6, L.houseX, winY2, -(L.houseD * 0.5 * tW2 + 0.02 * S), Math.PI, -slopeZ, true],
        [7, L.houseX - (L.houseW * 0.5 * tW1 + 0.02 * S), winY1, 0, -Math.PI * 0.5, -slopeX, false],
        [8, L.houseX - (L.houseW * 0.5 * tW2 + 0.02 * S), winY2, 0, -Math.PI * 0.5, -slopeX, true],
        [9, L.houseX + (L.houseW * 0.5 * tW2 + 0.02 * S), winY2, 0, Math.PI * 0.5, -slopeX, true]
    ];

    for (const [wi, wx, wy, wz, ry, tilt, hasShutters] of windowDefs) {
        const wf = makeMesh(`villa_win_frame_${wi}`, winFrameGeo, matStone);
        wf.position.set(wx, wy, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`villa_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, wy, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`villa_win_sill_${wi}`, sillGeo, matStone);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, wy - 0.44 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);

        if (hasShutters) {
            for (const ss of [-1, 1]) {
                const sh = makeMesh(`villa_shutter_${wi}_${ss > 0 ? 'l' : 'r'}`, shutterGeo, matShutter);
                const offLat = ss * 0.52 * S;
                const offOut = 0.06 * S;
                sh.position.set(
                    wx + Math.cos(ry) * offLat + Math.sin(ry) * offOut,
                    wy,
                    wz - Math.sin(ry) * offLat + Math.cos(ry) * offOut
                );
                sh.rotation.set(0, ry, 0);
                sh.rotateX(tilt);
                animGroup.add(sh);
            }
        }
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose(); shutterGeo.dispose();

    // 5. Optional Upper Balcony & Asymmetric Stone Chimney
    if (hasUpperBalconyAndChimney) {
        const balW = L.houseW * 0.52;
        const balD = 0.78 * S;
        const balX = L.houseX + L.houseW * 0.20;
        const balY = beltY + 0.14 * S;
        const balZ = L.houseD * 0.5 * tBelt + balD * 0.5 - 0.06 * S;

        const balDeck = markNamedPart(makeMesh('villa_balcony_deck', makeRoundedBox(balW, 0.14 * S, balD, 0.03 * S, 2, 2.5), matStone));
        balDeck.position.set(balX, balY, balZ);
        animGroup.add(balDeck);

        const corbelGeo = makeRoundedBox(0.18 * S, 0.28 * S, 0.52 * S, 0.03 * S, 1, 2.5);
        for (const cx of [-balW * 0.38, 0, balW * 0.38]) {
            const corb = makeMesh(`villa_balcony_corbel_${cx < 0 ? 'r' : cx > 0 ? 'l' : 'c'}`, corbelGeo, matStone);
            corb.position.set(balX + cx, balY - 0.18 * S, balZ - 0.12 * S);
            animGroup.add(corb);
        }
        corbelGeo.dispose();

        const railH = 0.56 * S;
        const postGeo = makeRoundedBox(0.11 * S, railH, 0.11 * S, 0.02 * S, 1, 2.5);
        const frontRailZ = balZ + balD * 0.5 - 0.07 * S;
        for (const sx of [-1, 1]) {
            const np = makeMesh(`villa_balcony_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matStone);
            np.position.set(balX + sx * (balW * 0.5 - 0.07 * S), balY + 0.06 * S + railH * 0.5, frontRailZ);
            animGroup.add(np);
        }
        postGeo.dispose();

        const topRailF = makeMesh('villa_balcony_rail_front', makeRoundedBox(balW - 0.04 * S, 0.07 * S, 0.09 * S, 0.02 * S, 1, 2.5), matStone);
        topRailF.position.set(balX, balY + 0.06 * S + railH, frontRailZ);
        animGroup.add(topRailF);

        for (const sx of [-1, 1]) {
            const sideRail = makeMesh(`villa_balcony_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.09 * S, 0.07 * S, balD - 0.08 * S, 0.02 * S, 1, 2.5), matStone);
            sideRail.position.set(balX + sx * (balW * 0.5 - 0.07 * S), balY + 0.06 * S + railH, balZ - 0.02 * S);
            animGroup.add(sideRail);
        }

        const balusterGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.042 * S, 0.16 * S], [0.026 * S, 0.34 * S], [0.034 * S, 0.52 * S], [0, 0.52 * S]
        ], 8);
        const bCount = 5;
        for (let bi = 0; bi < bCount; bi++) {
            const bx = balX - (balW * 0.36) + (bi / (bCount - 1)) * (balW * 0.72);
            const bMesh = makeMesh(`villa_baluster_${bi}`, balusterGeo, matStone);
            bMesh.position.set(bx, balY + 0.06 * S, frontRailZ);
            animGroup.add(bMesh);
        }
        balusterGeo.dispose();

        // Asymmetric Stone Chimney & Twin Terracotta Pots
        const chimX = L.houseX - L.houseW * 0.30;
        const chimZ = -L.houseD * 0.22;
        const chimH = L.houseH + L.pitchH + 0.42 * S;
        const chimney = markNamedPart(makeMesh('villa_chimney', makeRoundedBox(0.68 * S, chimH, 0.68 * S, 0.05 * S, 2, 2.5, 0.88), matStone));
        chimney.position.set(chimX, L.wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('villa_chimney_cap', makeRoundedBox(0.84 * S, 0.16 * S, 0.84 * S, 0.04 * S, 2, 2.5), matStone);
        chimCap.position.set(chimX, L.wallBaseY + chimH + 0.06 * S, chimZ);
        animGroup.add(chimney, chimCap);

        const potGeo = makeLatheProfile([
            [0, 0], [0.085 * S, 0], [0.075 * S, 0.24 * S], [0.10 * S, 0.28 * S], [0.08 * S, 0.30 * S], [0, 0.26 * S]
        ], 10);
        for (const px of [-0.16 * S, 0.16 * S]) {
            const pot = makeMesh(`villa_chimney_pot_${px > 0 ? 'l' : 'r'}`, potGeo, matRoof);
            pot.position.set(chimX + px, L.wallBaseY + chimH + 0.12 * S, chimZ);
            animGroup.add(pot);
        }
        potGeo.dispose();
    }

    // 6. Optional Side Timber Pergola, Turquoise Plunge Pool & Lantern Post
    let pergolaGroup = null;
    if (hasSidePergolaAndPool) {
        pergolaGroup = markNamedPart(makeMesh('villa_pool_basin', makeRecessedPanel(1.76 * S, 0.30 * S, 2.56 * S, 0.18 * S, 0.20 * S, 0.03 * S, { upAxis: '+y' }), matStone));
        const terraceCenterX = L.houseX + L.houseW * 0.5 + L.terraceW * 0.52;
        pergolaGroup.position.set(terraceCenterX, L.plinthH + 0.13 * S, 0.12 * S);
        animGroup.add(pergolaGroup);

        const poolWater = markNamedPart(makeMesh('villa_pool_water', makeRoundedBox(1.38 * S, 0.08 * S, 2.18 * S, 0.02 * S, 1, 2.5), matWater, false));
        poolWater.position.set(terraceCenterX, L.plinthH + 0.21 * S, 0.12 * S);
        animGroup.add(poolWater);

        const outerPostX = terraceCenterX + 0.86 * S;
        const pergTopY = L.wallBaseY + L.floor1H + 0.22 * S;
        const pergPostH = pergTopY - L.plinthH;
        const pPostGeo = makeRoundedBox(0.16 * S, pergPostH, 0.16 * S, 0.03 * S, 1, 2.5);
        for (const pz of [-1.22 * S, 1.44 * S]) {
            const pp = makeMesh(`villa_pergola_post_${pz > 0 ? 'f' : 'b'}`, pPostGeo, matTimber);
            pp.position.set(outerPostX, L.plinthH + pergPostH * 0.5 - 0.02 * S, pz);
            animGroup.add(pp);
        }
        pPostGeo.dispose();

        const mainBeam = makeMesh('villa_pergola_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, 3.04 * S, 0.03 * S, 1, 2.5)), matTimber);
        mainBeam.position.set(outerPostX, pergTopY, 0.11 * S);
        animGroup.add(mainBeam);

        const rafterSpan = (outerPostX + 0.18 * S) - (L.houseX + L.houseW * 0.44);
        const rafterCenterX = (L.houseX + L.houseW * 0.44) + rafterSpan * 0.5;
        const rafterGeo = makeRoundedBox(rafterSpan, 0.12 * S, 0.12 * S, 0.02 * S, 1, 2.5);
        for (let ri = 0; ri < 5; ri++) {
            const rz = -1.16 * S + ri * 0.64 * S;
            const raf = makeMesh(`villa_pergola_rafter_${ri}`, rafterGeo, matTimber);
            raf.position.set(rafterCenterX, pergTopY + 0.12 * S, rz);
            animGroup.add(raf);
        }
        rafterGeo.dispose();

        // Bougainvillea Vine Blossoms along Pergola Edge
        const vineGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.35 });
        const flowerGeo = makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1 });
        for (let vi = 0; vi < 3; vi++) {
            const vz = -0.75 * S + vi * 0.82 * S;
            const vb = makeMesh(`villa_pergola_vine_${vi}`, vineGeo, matFoliage);
            vb.position.set(outerPostX - 0.18 * S, pergTopY + 0.24 * S, vz);
            const fl = makeMesh(`villa_pergola_blossom_${vi}`, flowerGeo, matBlossom);
            fl.position.set(outerPostX - 0.02 * S, pergTopY + 0.28 * S, vz + 0.12 * S);
            animGroup.add(vb, fl);
        }
        vineGeo.dispose(); flowerGeo.dispose();

        // Clamped Terrace Lantern Post
        const lantX = Math.min(L.plinthW * 0.5 - 0.34 * S, outerPostX - 0.18 * S);
        const lantZ = Math.min(L.plinthD * 0.5 - 0.34 * S, 1.98 * S);
        makeStrutBetween('villa_lantern_post', [lantX, L.plinthH - 0.02 * S, lantZ], [lantX, L.plinthH + 1.48 * S, lantZ], 0.04 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const lantGlobe = makeMesh('villa_lantern_globe', makeSmoothBlob(0.13 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matGlow, false);
        lantGlobe.position.set(lantX, L.plinthH + 1.56 * S, lantZ);
        const lantCap = makeMesh('villa_lantern_cap', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.06 * S, 0.10 * S], [0, 0.14 * S]], 10), matIron);
        lantCap.position.set(lantX, L.plinthH + 1.66 * S, lantZ);
        animGroup.add(lantGlobe, lantCap);
    }

    // 7. Sculpted Cypress Trees & Terracotta Amphora Planters (Plinth-Clamped)
    const trunkGeo = makeLatheProfile([[0, 0], [0.12 * S, 0], [0.07 * S, 0.52 * S], [0, 0.54 * S]], 10);
    const cyBotGeo = makeSmoothBlob(0.36 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 0.92, scaleY: 1.45, scaleZ: 0.92 });
    const cyTopGeo = makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85 });
    const cypX = -L.plinthW * 0.5 + 0.54 * S;
    for (const [ci, cz] of [[1, L.plinthD * 0.5 - 0.58 * S], [2, -L.plinthD * 0.5 + 0.58 * S]]) {
        const tr = makeMesh(`villa_cypress_trunk_${ci}`, trunkGeo, matTimber);
        tr.position.set(cypX, L.plinthH - 0.02 * S, cz);
        const cb = makeMesh(`villa_cypress_lower_${ci}`, cyBotGeo, matFoliage);
        cb.position.set(cypX, L.plinthH + 0.88 * S, cz);
        const ct = makeMesh(`villa_cypress_upper_${ci}`, cyTopGeo, matFoliage);
        ct.position.set(cypX, L.plinthH + 1.62 * S, cz);
        animGroup.add(tr, cb, ct);
    }
    trunkGeo.dispose(); cyBotGeo.dispose(); cyTopGeo.dispose();

    const amphoraGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.20 * S, 0.16 * S], [0.19 * S, 0.30 * S],
        [0.12 * S, 0.38 * S], [0.16 * S, 0.44 * S], [0.12 * S, 0.44 * S], [0, 0.36 * S]
    ], 12);
    const shrubGeo = makeSmoothBlob(0.22 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1 });
    for (const [ai, ax] of [[1, L.doorX - 1.08 * S], [2, L.doorX + 1.08 * S]]) {
        const clampedX = Math.max(-L.plinthW * 0.5 + 0.32 * S, Math.min(L.plinthW * 0.5 - 0.32 * S, ax));
        const az = Math.min(L.plinthD * 0.5 - 0.34 * S, frontWallZAtDoor + 0.48 * S);
        const pot = makeMesh(`villa_amphora_${ai}`, amphoraGeo, matRoof);
        pot.position.set(clampedX, L.plinthH - 0.01 * S, az);
        const sh = makeMesh(`villa_amphora_shrub_${ai}`, shrubGeo, matFoliage);
        sh.position.set(clampedX, L.plinthH + 0.46 * S, az);
        animGroup.add(pot, sh);
    }
    amphoraGeo.dispose(); shrubGeo.dispose();

    // 8. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH, frontWallZAtDoor + 0.66 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.houseX, L.roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.doorX + 0.68 * S, L.plinthH + 1.24 * S, porticoColZ + 0.12 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(plinth, { name: 'col_villa_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(wallMesh, { name: 'col_villa_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_villa_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (pergolaGroup) {
        addAutoCollider(pergolaGroup, { name: 'col_villa_pool_terrace', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}