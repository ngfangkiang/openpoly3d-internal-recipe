// Asset: victorian_house | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Victorian Townhouse — Vinyl-Chibi Miniature Diorama with Turret, Veranda & Slate Roof

export const meta = {
    id: 'victorian_house',
    name: 'Victorian Townhouse',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'victorian', 'house', 'townhouse', 'gothic', 'manor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'slate_sage', options: ['slate_sage', 'crimson_brick', 'plum_manor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        floors: { type: 'number', group: 'proportion', default: 2, min: 1, max: 2, step: 1 },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        hasTurretAndPorch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Painted Lady Townhouse', values: { colorway: 'slate_sage', accentColor: '', floors: 2, footprintWidth: 4.8, hasTurretAndPorch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Victorian Cottage', values: { colorway: 'slate_sage', accentColor: '', floors: 1, footprintWidth: 4.2, hasTurretAndPorch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Brick Manor', values: { colorway: 'crimson_brick', accentColor: '', floors: 2, footprintWidth: 5.4, hasTurretAndPorch: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Gaslight Plum Manor', values: { colorway: 'plum_manor', accentColor: '#FF9E2C', floors: 2, footprintWidth: 5.1, hasTurretAndPorch: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Turreted Garden Villa', values: { colorway: 'crimson_brick', accentColor: '#FFBE42', floors: 1, footprintWidth: 4.8, hasTurretAndPorch: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['victorian_gas_streetlamp', 'gothic_wrought_iron_gate', 'victorian_clock_tower', 'ornate_carriage_coach'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['slate_sage', 'crimson_brick', 'plum_manor'], 'slate_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const floors = clampInt(options.floors, 1, 2, 2);
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.4, 4.8);
    const hasTurretAndPorch = options.hasTurretAndPorch !== undefined ? Boolean(options.hasTurretAndPorch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, floors, footprintWidth, hasTurretAndPorch, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        slate_sage: { wall: '#8CA397', trim: '#F4ECDD', stone: '#6E747E', roof: '#344252', wood: '#5A3A24', brick: '#8B4A3C', glow: '#FF9E2C' },
        crimson_brick: { wall: '#9A483E', trim: '#F3E9D8', stone: '#686E78', roof: '#2E3540', wood: '#4E311E', brick: '#7A3830', glow: '#FFAB3B' },
        plum_manor: { wall: '#6F5870', trim: '#EAE0D2', stone: '#5B606A', roof: '#2B3142', wood: '#432B1D', brick: '#68444B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_sage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallHBase = floors === 2 ? 4.15 : 2.38;
    const L = strictLayout({
        S,
        floors,
        plinthW: (footprintWidth + 1.55) * S,
        plinthH: 0.28 * S,
        plinthD: (hasTurretAndPorch ? 5.65 : 4.75) * S,
        wallW: footprintWidth * S,
        wallH: wallHBase * S,
        wallD: 3.65 * S,
        wallTaper: 0.94,
        dadoH: 0.62 * S,
        roofW: (footprintWidth + 0.86) * S,
        roofD: 4.45 * S,
        pitchH: 2.05 * S,
        roofThick: 0.16 * S,
        roofSag: 0.08 * S,
        porchD: 1.05 * S,
        porchH: 0.22 * S,
        rTurret: 0.86 * S,
        turretH: (wallHBase + 0.72) * S,
        spireH: 2.05 * S
    });

    const matWall = makeMat('mat_vic_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.84, metalness: 0.02,
        microKind: roleProfile.primaryMicroKind || 'wood', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_vic_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.70, metalness: 0.03, microKind: 'wood'
    });
    const matStone = makeMat('mat_vic_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matBrick = makeMat('mat_vic_brick', 'stone_mineral', {
        color: pal.brick, roughness: 0.87, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matRoof = makeMat('mat_vic_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.56, metalness: 0.08, microKind: 'roof_tiles'
    });
    const matWood = makeMat('mat_vic_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matIron = makeMat('mat_vic_iron', 'metal_hardware', {
        color: '#2C313A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_vic_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGrass = makeMat('mat_vic_grass', 'primary_surface', {
        color: '#4E8C4A', roughness: 0.86, metalness: 0.02
    });
    const matGlow = makeMat('mat_vic_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_sage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vic_wall) matByName.mat_vic_wall.color.set(p.wall);
        if (matByName.mat_vic_trim) matByName.mat_vic_trim.color.set(p.trim);
        if (matByName.mat_vic_stone) matByName.mat_vic_stone.color.set(p.stone);
        if (matByName.mat_vic_brick) matByName.mat_vic_brick.color.set(p.brick);
        if (matByName.mat_vic_roof) matByName.mat_vic_roof.color.set(p.roof);
        if (matByName.mat_vic_wood) matByName.mat_vic_wood.color.set(p.wood);
        if (matByName.mat_vic_window_glow) {
            matByName.mat_vic_window_glow.color.set(g);
            setDayEmissive(matByName.mat_vic_window_glow, g, 0.18);
            setNightEmissive(matByName.mat_vic_window_glow, g, 1.45);
        }
    });

    // ---- 1. Plinth & Garden Grounds ----
    const plinth = markNamedPart(makeMesh('vic_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const lawnPad = makeMesh('vic_lawn_pad', makeRoundedBox(L.plinthW - 0.34 * S, 0.04 * S, L.plinthD - 0.34 * S, 0.02 * S, 1, 2.5), matGrass);
    lawnPad.position.set(0, L.plinthH + 0.012 * S, 0);
    animGroup.add(lawnPad);

    const wallBaseY = L.plinthH - 0.02 * S;
    const houseZ = hasTurretAndPorch ? -0.26 * S : 0;

    // ---- 2. Main Tapered House Massing & Trim ----
    const wallMesh = markNamedPart(makeMesh('vic_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matWall));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, houseZ);
    animGroup.add(wallMesh);

    const stoneDado = makeMesh('vic_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, L.dadoH, L.wallD + 0.10 * S, 0.04 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, wallBaseY + L.dadoH * 0.5, houseZ);
    animGroup.add(stoneDado);

    const dadoCap = makeMesh('vic_dado_watertable', makeRoundedBox(L.wallW + 0.16 * S, 0.08 * S, L.wallD + 0.16 * S, 0.02 * S, 1, 2.5), matTrim);
    dadoCap.position.set(0, wallBaseY + L.dadoH + 0.02 * S, houseZ);
    animGroup.add(dadoCap);

    const evalWallTaper = (yWorld) => 1 - (1 - L.wallTaper) * Math.max(0, Math.min(1, (yWorld - wallBaseY) / L.wallH));
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    // Corner pilasters / quoins
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.02 * S, 0.20 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            if (hasTurretAndPorch && sx > 0 && sz > 0) continue;
            const pil = makeMesh(`vic_corner_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matTrim);
            pil.position.set(sx * (L.wallW * 0.485), wallBaseY + L.wallH * 0.5, houseZ + sz * (L.wallD * 0.485));
            animGroup.add(pil);
        }
    }
    pilasterGeo.dispose();

    // Mid-floor belt cornice when 2 floors
    if (L.floors === 2) {
        const beltY = wallBaseY + L.wallH * 0.50;
        const tBelt = evalWallTaper(beltY);
        const beltCornice = makeMesh('vic_belt_cornice', makeRoundedBox(L.wallW * tBelt + 0.20 * S, 0.14 * S, L.wallD * tBelt + 0.20 * S, 0.03 * S, 2, 2.4), matTrim);
        beltCornice.position.set(0, beltY, houseZ);
        animGroup.add(beltCornice);
    }

    // Upper eave frieze cornice
    const eaveY = wallBaseY + L.wallH - 0.06 * S;
    const tEave = evalWallTaper(eaveY);
    const eaveCornice = makeMesh('vic_eave_cornice', makeRoundedBox(L.wallW * tEave + 0.24 * S, 0.16 * S, L.wallD * tEave + 0.24 * S, 0.03 * S, 2, 2.4), matTrim);
    eaveCornice.position.set(0, eaveY, houseZ);
    animGroup.add(eaveCornice);

    // ---- 3. Steep Pitched Flared Slate Roof & Gable Walls ----
    const roofBaseY = wallBaseY + L.wallH - 0.05 * S;
    const roofMesh = markNamedPart(makeMesh('vic_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, houseZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('vic_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.10 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTrim);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, houseZ);
    animGroup.add(ridgeBeam);

    // Wrought-iron roof ridge cresting & finials
    const crestBar = makeMesh('vic_ridge_crest_bar', makeRoundedBox(L.roofW - 0.36 * S, 0.045 * S, 0.045 * S, 0.01 * S, 1, 2.5), matIron);
    crestBar.position.set(0, roofBaseY + L.pitchH + 0.28 * S, houseZ);
    animGroup.add(crestBar);
    const finialGeo = makeLatheProfile([[0, 0], [0.055 * S, 0.02 * S], [0.03 * S, 0.14 * S], [0.065 * S, 0.22 * S], [0.018 * S, 0.38 * S], [0, 0.46 * S]], 8);
    const crestCount = 5;
    for (let i = 0; i < crestCount; i++) {
        const fx = -L.roofW * 0.42 + (i / (crestCount - 1)) * (L.roofW * 0.84);
        const fin = makeMesh(`vic_ridge_finial_${i + 1}`, finialGeo, matIron);
        fin.position.set(fx, roofBaseY + L.pitchH + 0.12 * S, houseZ);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    // Left & Right Gable Walls (exact evalFlaredRoofY with 'x' ridgeAxis + 0.03*S embed)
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
        const gable = makeMesh(`vic_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWall);
        gable.position.set(sgn * (L.wallW * 0.44), roofBaseY, houseZ);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // Front & Rear Attic Dormer Windows
    const buildDormer = (tag, dzSign, dxPos) => {
        const dormGroup = makeGroup(`vic_dormer_${tag}`);
        const dW = 0.96 * S, dH = 0.92 * S, dD = 0.95 * S;
        const dY = roofBaseY + L.pitchH * 0.42;
        const dZ = houseZ + dzSign * (L.roofD * 0.27);
        const dBody = makeMesh(`vic_dormer_body_${tag}`, makeRoundedBox(dW, dH, dD, 0.03 * S, 2, 2.4), matWall);
        dBody.position.set(dxPos, dY, dZ);
        const dRoof = makeMesh(`vic_dormer_roof_${tag}`, makeFlaredRoof(dW + 0.28 * S, 0.56 * S, dD + 0.26 * S, 0.09 * S, 0.03 * S, { ridgeAxis: 'z' }), matRoof);
        dRoof.position.set(dxPos, dY + dH * 0.46, dZ + dzSign * 0.04 * S);
        const dWin = makeMesh(`vic_dormer_win_${tag}`, makeRecessedPanel(0.56 * S, 0.62 * S, 0.14 * S, 0.06 * S, 0.08 * S, 0.014 * S), matTrim);
        dWin.position.set(dxPos, dY - 0.02 * S, dZ + dzSign * (dD * 0.5 + 0.02 * S));
        if (dzSign < 0) dWin.rotation.y = Math.PI;
        const dGlass = makeMesh(`vic_dormer_glass_${tag}`, makeRoundedBox(0.40 * S, 0.46 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
        dGlass.position.set(dxPos, dY - 0.02 * S, dZ + dzSign * (dD * 0.5 + 0.04 * S));
        dormGroup.add(dBody, dRoof, dWin, dGlass);
        animGroup.add(dormGroup);
    };
    buildDormer('front', 1, hasTurretAndPorch ? -0.45 * S : 0);
    buildDormer('back', -1, 0.35 * S);

    // ---- 4. Front Entry Vestibule, Door & Victorian Heraldic Crest ----
    const doorX = hasTurretAndPorch ? -0.42 * S : -0.55 * S;
    const doorZ = houseZ + L.wallD * 0.5 * evalWallTaper(wallBaseY + 1.05 * S) + 0.06 * S;
    const doorFrame = markNamedPart(makeMesh('vic_front_door_frame', makeRecessedPanel(1.12 * S, 1.92 * S, 0.28 * S, 0.10 * S, 0.20 * S, 0.02 * S), matTrim));
    doorFrame.position.set(doorX, wallBaseY + 0.98 * S, doorZ);
    animGroup.add(doorFrame);

    const doorLeaf = makeMesh('vic_front_door_leaf', makeRoundedBox(0.86 * S, 1.48 * S, 0.08 * S, 0.02 * S, 1, 2.5), matWood);
    doorLeaf.position.set(doorX, wallBaseY + 0.80 * S, doorZ - 0.02 * S);
    animGroup.add(doorLeaf);

    const doorTransom = makeMesh('vic_front_door_transom', makeRoundedBox(0.82 * S, 0.28 * S, 0.05 * S, 0.015 * S, 1, 2.5), matGlow, false);
    doorTransom.position.set(doorX, wallBaseY + 1.72 * S, doorZ + 0.01 * S);
    animGroup.add(doorTransom);

    const doorKnob = makeMesh('vic_door_knob', makeSmoothBlob(0.05 * S, { wSeg: 8, hSeg: 6, amp: 0.0 }), matBrass);
    doorKnob.position.set(doorX + 0.28 * S, wallBaseY + 0.86 * S, doorZ + 0.05 * S);
    animGroup.add(doorKnob);

    const crestMat = makeCanvasDecal('mat_vic_house_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.roof, primaryColor: '#E6B84C', accentColor: pal.trim });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('vic_lintel_crest', doorFrame, crestMat, [0.36 * S, 0.36 * S], {
        face: '+z', offsetUV: [0, 0.84 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // ---- 5. Ground-Floor Front Bay Window (Opposite Door) ----
    const bayX = hasTurretAndPorch ? -L.wallW * 0.30 : L.wallW * 0.26;
    const bayBaseZ = houseZ + L.wallD * 0.5;
    if (!hasTurretAndPorch) {
        const bayBox = markNamedPart(makeMesh('vic_bay_window_body', makeRoundedBox(1.32 * S, 1.58 * S, 0.56 * S, 0.04 * S, 2, 2.4), matWall));
        bayBox.position.set(bayX, wallBaseY + 1.18 * S, bayBaseZ + 0.22 * S);
        const bayRoof = makeMesh('vic_bay_window_roof', makeRoundedBox(1.48 * S, 0.14 * S, 0.72 * S, 0.03 * S, 2, 2.4), matRoof);
        bayRoof.position.set(bayX, wallBaseY + 2.02 * S, bayBaseZ + 0.26 * S);
        bayRoof.rotation.x = 0.22;
        const bayWin = makeMesh('vic_bay_window_frame', makeRecessedPanel(0.96 * S, 1.06 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.015 * S), matTrim);
        bayWin.position.set(bayX, wallBaseY + 1.24 * S, bayBaseZ + 0.50 * S);
        const bayGlass = makeMesh('vic_bay_window_glass', makeRoundedBox(0.76 * S, 0.86 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
        bayGlass.position.set(bayX, wallBaseY + 1.24 * S, bayBaseZ + 0.52 * S);
        animGroup.add(bayBox, bayRoof, bayWin, bayGlass);
    }

    // ---- 6. Tall Victorian Sash Windows (All 4 Elevations) ----
    const winFrameGeo = makeRecessedPanel(0.78 * S, 1.12 * S, 0.18 * S, 0.07 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.58 * S, 0.92 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const sillGeo = makeRoundedBox(0.92 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const headerGeo = makeRoundedBox(0.96 * S, 0.12 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const mullionGeo = makeRoundedBox(0.56 * S, 0.045 * S, 0.05 * S, 0.008 * S, 1, 2.5);

    const addWallWindow = (idx, face, alongOffset, yPos) => {
        const t = evalWallTaper(yPos);
        let wx = 0, wz = houseZ, ry = 0, tilt = 0;
        if (face === '+z') {
            wx = alongOffset; wz = houseZ + L.wallD * 0.5 * t + 0.02 * S; ry = 0; tilt = -slopeZ;
        } else if (face === '-z') {
            wx = alongOffset; wz = houseZ - (L.wallD * 0.5 * t + 0.02 * S); ry = Math.PI; tilt = -slopeZ;
        } else if (face === '+x') {
            wx = L.wallW * 0.5 * t + 0.02 * S; wz = houseZ + alongOffset; ry = Math.PI * 0.5; tilt = -slopeX;
        } else {
            wx = -(L.wallW * 0.5 * t + 0.02 * S); wz = houseZ + alongOffset; ry = -Math.PI * 0.5; tilt = -slopeX;
        }
        const nx = Math.sin(ry), nz = Math.cos(ry);
        const wf = makeMesh(`vic_win_frame_${idx}`, winFrameGeo, matTrim);
        wf.position.set(wx, yPos, wz); wf.rotation.set(0, ry, 0); wf.rotateX(tilt);
        const wg = makeMesh(`vic_win_glass_${idx}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + nx * 0.02 * S, yPos, wz + nz * 0.02 * S); wg.rotation.set(0, ry, 0); wg.rotateX(tilt);
        const wm = makeMesh(`vic_win_mullion_${idx}`, mullionGeo, matTrim);
        wm.position.set(wx + nx * 0.045 * S, yPos + 0.04 * S, wz + nz * 0.045 * S); wm.rotation.set(0, ry, 0); wm.rotateX(tilt);
        const ws = makeMesh(`vic_win_sill_${idx}`, sillGeo, matTrim);
        ws.position.set(wx + nx * 0.04 * S, yPos - 0.58 * S, wz + nz * 0.04 * S); ws.rotation.y = ry;
        const wh = makeMesh(`vic_win_header_${idx}`, headerGeo, matTrim);
        wh.position.set(wx + nx * 0.04 * S, yPos + 0.59 * S, wz + nz * 0.04 * S); wh.rotation.y = ry;
        animGroup.add(wf, wg, wm, ws, wh);
    };

    const gndWinY = wallBaseY + 1.38 * S;
    const upWinY = wallBaseY + 3.12 * S;
    let wIdx = 1;
    // Ground floor windows
    if (hasTurretAndPorch) {
        addWallWindow(wIdx++, '+z', -L.wallW * 0.30, gndWinY);
    }
    addWallWindow(wIdx++, '-z', -L.wallW * 0.24, gndWinY);
    addWallWindow(wIdx++, '-z', L.wallW * 0.24, gndWinY);
    addWallWindow(wIdx++, '+x', -0.45 * S, gndWinY);
    addWallWindow(wIdx++, '-x', 0.25 * S, gndWinY);
    // Second floor windows
    if (L.floors === 2) {
        addWallWindow(wIdx++, '+z', -L.wallW * 0.28, upWinY);
        addWallWindow(wIdx++, '+z', hasTurretAndPorch ? 0.18 * S : L.wallW * 0.24, upWinY);
        addWallWindow(wIdx++, '-z', -L.wallW * 0.24, upWinY);
        addWallWindow(wIdx++, '-z', L.wallW * 0.24, upWinY);
        addWallWindow(wIdx++, '+x', -0.45 * S, upWinY);
        addWallWindow(wIdx++, '-x', 0.25 * S, upWinY);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose(); headerGeo.dispose(); mullionGeo.dispose();

    // Rear service door awning (back_34 detail)
    const backDoor = makeMesh('vic_back_door', makeRecessedPanel(0.84 * S, 1.56 * S, 0.20 * S, 0.08 * S, 0.12 * S, 0.016 * S), matWood);
    backDoor.position.set(0, wallBaseY + 0.80 * S, houseZ - L.wallD * 0.5 - 0.03 * S);
    backDoor.rotation.y = Math.PI;
    animGroup.add(backDoor);

    // ---- 7. Hero Asymmetry: Octagonal Corner Turret, Wrap Veranda Porch & Tall Chimney ----
    let turretGroup = null;
    if (hasTurretAndPorch) {
        // A. Octagonal Corner Turret (+X, +Z corner)
        turretGroup = makeGroup('vic_corner_turret');
        const tx = L.wallW * 0.44;
        const tz = houseZ + L.wallD * 0.42;
        const rT = L.rTurret;
        const turretShaftGeo = makeLatheProfile([
            [0, 0], [rT * 1.08, 0], [rT * 1.08, L.dadoH], [rT * 1.02, L.dadoH + 0.05 * S],
            [rT * 0.98, L.turretH * 0.5], [rT * 0.94, L.turretH - 0.14 * S],
            [rT * 1.08, L.turretH - 0.04 * S], [rT * 1.08, L.turretH], [0, L.turretH]
        ], 8);
        const turretShaft = markNamedPart(makeMesh('vic_turret_shaft', turretShaftGeo, matWall));
        turretShaft.position.set(tx, wallBaseY, tz);
        turretGroup.add(turretShaft);

        const turretDadoGeo = makeLatheProfile([[0, 0], [rT * 1.12, 0], [rT * 1.12, L.dadoH], [0, L.dadoH]], 8);
        const turretDado = makeMesh('vic_turret_dado', turretDadoGeo, matStone);
        turretDado.position.set(tx, wallBaseY, tz);
        turretGroup.add(turretDado);

        const turretSpireGeo = makeLatheProfile([
            [0, 0], [rT * 1.24, 0], [rT * 1.16, 0.16 * S], [rT * 0.72, L.spireH * 0.48],
            [rT * 0.30, L.spireH * 0.82], [0.06 * S, L.spireH], [0, L.spireH]
        ], 8);
        const turretSpire = markNamedPart(makeMesh('vic_turret_spire', turretSpireGeo, matRoof));
        turretSpire.position.set(tx, wallBaseY + L.turretH - 0.04 * S, tz);
        turretGroup.add(turretSpire);

        const spireFinial = makeMesh('vic_turret_finial', makeLatheProfile([
            [0, 0], [0.07 * S, 0.04 * S], [0.03 * S, 0.24 * S], [0.08 * S, 0.36 * S], [0.02 * S, 0.62 * S], [0, 0.74 * S]
        ], 8), matIron);
        spireFinial.position.set(tx, wallBaseY + L.turretH + L.spireH - 0.06 * S, tz);
        turretGroup.add(spireFinial);

        // Turret upper windows (facing +Z, +X/+Z, +X)
        const tWinY = wallBaseY + L.turretH - 0.78 * S;
        const tWinGeo = makeRecessedPanel(0.46 * S, 0.76 * S, 0.14 * S, 0.05 * S, 0.08 * S, 0.012 * S);
        const tGlassGeo = makeRoundedBox(0.32 * S, 0.60 * S, 0.04 * S, 0.008 * S, 1, 2.5);
        for (const [ti, angDeg] of [[1, 0], [2, 45], [3, 90]]) {
            const rad = (angDeg * Math.PI) / 180;
            const twx = tx + Math.sin(rad) * (rT * 0.94);
            const twz = tz + Math.cos(rad) * (rT * 0.94);
            const twf = makeMesh(`vic_turret_win_${ti}`, tWinGeo, matTrim);
            twf.position.set(twx, tWinY, twz); twf.rotation.y = rad;
            const twg = makeMesh(`vic_turret_glass_${ti}`, tGlassGeo, matGlow, false);
            twg.position.set(twx + Math.sin(rad) * 0.03 * S, tWinY, twz + Math.cos(rad) * 0.03 * S); twg.rotation.y = rad;
            turretGroup.add(twf, twg);
        }
        tWinGeo.dispose(); tGlassGeo.dispose();
        animGroup.add(turretGroup);

        // B. Covered Victorian Front Veranda Porch (clamped strictly inside plinthD)
        const porchW = L.wallW * 0.66;
        const porchCenterX = -L.wallW * 0.16;
        const porchFrontZ = Math.min(L.plinthD * 0.5 - 0.54 * S, houseZ + L.wallD * 0.5 + L.porchD);
        const porchDepth = porchFrontZ - (houseZ + L.wallD * 0.5);
        const porchCenterZ = houseZ + L.wallD * 0.5 + porchDepth * 0.5;

        const porchDeck = markNamedPart(makeMesh('vic_porch_deck', makeRoundedBox(porchW, L.porchH, porchDepth + 0.12 * S, 0.03 * S, 2, 2.4), matWood));
        porchDeck.position.set(porchCenterX, L.plinthH + L.porchH * 0.5 - 0.01 * S, porchCenterZ);
        animGroup.add(porchDeck);

        const porchRoofY = wallBaseY + 2.18 * S;
        const porchRoof = makeMesh('vic_porch_roof', makeRoundedBox(porchW + 0.24 * S, 0.14 * S, porchDepth + 0.34 * S, 0.03 * S, 2, 2.4), matRoof);
        porchRoof.position.set(porchCenterX, porchRoofY, porchCenterZ + 0.06 * S);
        porchRoof.rotation.x = 0.20;
        animGroup.add(porchRoof);

        const rCol = 0.065 * S;
        const colH = porchRoofY - (L.plinthH + L.porchH) + 0.04 * S;
        const colGeo = makeLatheProfile([
            [0, 0], [rCol * 1.45, 0], [rCol * 1.45, 0.12 * S], [rCol * 0.95, 0.22 * S],
            [rCol * 0.85, colH * 0.55], [rCol * 1.12, colH - 0.14 * S], [rCol * 1.35, colH], [0, colH]
        ], 10);
        const colXs = [porchCenterX - porchW * 0.44, doorX - 0.58 * S, doorX + 0.58 * S, porchCenterX + porchW * 0.44];
        const colZ = porchFrontZ - 0.06 * S;
        for (let ci = 0; ci < colXs.length; ci++) {
            const col = makeMesh(`vic_porch_col_${ci + 1}`, colGeo, matTrim);
            col.position.set(colXs[ci], L.plinthH + L.porchH - 0.02 * S, colZ);
            animGroup.add(col);
        }
        colGeo.dispose();

        // Porch balustrade railing segments (bridged with vertical balusters, clear of entry stairs)
        const railYTop = L.plinthH + L.porchH + 0.56 * S;
        const railYBot = L.plinthH + L.porchH + 0.12 * S;
        const addRailingSpan = (tag, xA, xB, zPos) => {
            const spanW = Math.abs(xB - xA);
            if (spanW < 0.24 * S) return;
            const midX = (xA + xB) * 0.5;
            const topR = makeMesh(`vic_rail_top_${tag}`, makeRoundedBox(spanW, 0.065 * S, 0.075 * S, 0.015 * S, 1, 2.5), matTrim);
            topR.position.set(midX, railYTop, zPos);
            const botR = makeMesh(`vic_rail_bot_${tag}`, makeRoundedBox(spanW, 0.055 * S, 0.065 * S, 0.012 * S, 1, 2.5), matTrim);
            botR.position.set(midX, railYBot, zPos);
            animGroup.add(topR, botR);
            const balCount = Math.max(2, Math.floor(spanW / (0.20 * S)));
            for (let b = 1; b < balCount; b++) {
                const bx = xA + (b / balCount) * (xB - xA);
                makeStrutBetween(`vic_baluster_${tag}_${b}`, [bx, railYBot, zPos], [bx, railYTop, zPos], 0.018 * S, matTrim, { parent: animGroup, embed: 0.015 * S });
            }
        };
        addRailingSpan('left', colXs[0], colXs[1], colZ);
        addRailingSpan('right', colXs[2], colXs[3], colZ);

        // Front stone steps strictly inside plinth
        const stepZ1 = Math.min(L.plinthD * 0.5 - 0.22 * S, porchFrontZ + 0.18 * S);
        const step1 = makeMesh('vic_front_step_1', makeRoundedBox(1.16 * S, L.porchH * 0.55, 0.32 * S, 0.025 * S, 1, 2.5), matStone);
        step1.position.set(doorX, L.plinthH + L.porchH * 0.26, stepZ1);
        animGroup.add(step1);

        // C. Tall Asymmetric Victorian Brick Chimney (-X, -Z rear corner)
        const chimX = -L.wallW * 0.34;
        const chimZ = houseZ - L.wallD * 0.28;
        const chimH = L.wallH + L.pitchH + 0.55 * S;
        const chimney = markNamedPart(makeMesh('vic_brick_chimney', makeRoundedBox(0.68 * S, chimH, 0.68 * S, 0.04 * S, 2, 2.5, 0.90), matBrick));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCrown = makeMesh('vic_chimney_crown', makeRoundedBox(0.84 * S, 0.18 * S, 0.84 * S, 0.03 * S, 2, 2.5), matStone);
        chimCrown.position.set(chimX, wallBaseY + chimH + 0.04 * S, chimZ);
        animGroup.add(chimney, chimCrown);

        const rPot = 0.095 * S;
        const potGeo = makeLatheProfile([[0, 0], [rPot, 0], [rPot * 0.88, 0.26 * S], [rPot * 1.15, 0.32 * S], [rPot * 1.05, 0.38 * S], [0, 0.38 * S]], 10);
        for (const [pi, dx] of [[1, -0.15 * S], [2, 0.15 * S]]) {
            const pot = makeMesh(`vic_chimney_pot_${pi}`, potGeo, matBrick);
            pot.position.set(chimX + dx, wallBaseY + chimH + 0.10 * S, chimZ);
            animGroup.add(pot);
        }
        potGeo.dispose();
    } else {
        // Compact porch awning & step when turret/veranda disabled
        const miniAwning = makeMesh('vic_entry_awning', makeRoundedBox(1.48 * S, 0.12 * S, 0.68 * S, 0.03 * S, 2, 2.4), matRoof);
        miniAwning.position.set(doorX, wallBaseY + 2.04 * S, doorZ + 0.30 * S);
        miniAwning.rotation.x = 0.26;
        animGroup.add(miniAwning);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`vic_awning_brace_${sgn > 0 ? 'l' : 'r'}`, [doorX + sgn * 0.56 * S, wallBaseY + 1.56 * S, doorZ - 0.04 * S], [doorX + sgn * 0.56 * S, wallBaseY + 1.96 * S, doorZ + 0.52 * S], 0.035 * S, matTrim, { parent: animGroup, embed: 0.025 * S });
        }
        const entryStep = makeMesh('vic_entry_step', makeRoundedBox(1.24 * S, 0.14 * S, 0.44 * S, 0.025 * S, 1, 2.5), matStone);
        entryStep.position.set(doorX, L.plinthH + 0.06 * S, Math.min(L.plinthD * 0.5 - 0.30 * S, doorZ + 0.26 * S));
        animGroup.add(entryStep);
    }

    // ---- 8. Plinth-Clamped Victorian Gas Lamp & Vinyl Garden Shrubs ----
    const lampX = Math.max(-L.plinthW * 0.5 + 0.36 * S, -L.wallW * 0.48);
    const lampZ = L.plinthD * 0.5 - 0.38 * S;
    const rLamp = 0.055 * S;
    const lampPost = markNamedPart(makeMesh('vic_garden_lamp_post', makeLatheProfile([
        [0, 0], [rLamp * 2.1, 0], [rLamp * 1.8, 0.14 * S], [rLamp * 0.9, 0.35 * S],
        [rLamp * 0.7, 1.48 * S], [rLamp * 1.5, 1.58 * S], [0, 1.62 * S]
    ], 10), matIron));
    lampPost.position.set(lampX, L.plinthH - 0.01 * S, lampZ);
    const lampGlobe = makeMesh('vic_garden_lamp_globe', makeRoundedBox(0.22 * S, 0.28 * S, 0.22 * S, 0.04 * S, 2, 2.3), matGlow, false);
    lampGlobe.position.set(lampX, L.plinthH + 1.72 * S, lampZ);
    const lampCap = makeMesh('vic_garden_lamp_cap', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.06 * S, 0.12 * S], [0, 0.18 * S]], 8), matIron);
    lampCap.position.set(lampX, L.plinthH + 1.84 * S, lampZ);
    animGroup.add(lampPost, lampGlobe, lampCap);

    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.84, scaleZ: 1.12 });
    const bushCoords = [
        [Math.min(L.plinthW * 0.5 - 0.42 * S, L.wallW * 0.44), L.plinthD * 0.5 - 0.42 * S],
        [Math.max(-L.plinthW * 0.5 + 0.42 * S, -L.wallW * 0.46), houseZ - L.wallD * 0.42],
        [Math.min(L.plinthW * 0.5 - 0.42 * S, L.wallW * 0.46), houseZ - L.wallD * 0.44]
    ];
    for (let bi = 0; bi < bushCoords.length; bi++) {
        const bush = makeMesh(`vic_garden_bush_${bi + 1}`, bushGeo, matGrass);
        bush.position.set(bushCoords[bi][0], L.plinthH + 0.16 * S, bushCoords[bi][1]);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [doorX, L.plinthH, Math.min(L.plinthD * 0.5 - 0.18 * S, doorZ + 0.95 * S)], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.34 * S, houseZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [doorX + 0.76 * S, wallBaseY + 1.62 * S, doorZ + 0.08 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinth, wallMesh], { name: 'col_vic_house_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_vic_house_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (turretGroup) {
        addAutoCollider(turretGroup, { name: 'col_vic_house_turret', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}