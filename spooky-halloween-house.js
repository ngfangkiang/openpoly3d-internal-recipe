// Asset: spooky_halloween_house | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Miniature vinyl_chibi Halloween Victorian haunted house with flared gothic eaves, asymmetric witch spire, porch lantern & jack-o'-lanterns.

export const meta = {
    id: 'spooky_halloween_house',
    name: 'Spooky Halloween House',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['halloween', 'haunted_house', 'victorian', 'gothic', 'spooky', 'pumpkin', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_plum', options: ['midnight_plum', 'pumpkin_manor', 'haunted_moss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        floors: { type: 'number', group: 'proportion', default: 2, min: 1, max: 2, step: 1 },
        hasWitchTowerAndPumpkins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Midnight Haunted Manor', values: { colorway: 'midnight_plum', accentColor: '', footprintWidth: 4.6, floors: 2, hasWitchTowerAndPumpkins: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Spooky Cottage', values: { colorway: 'pumpkin_manor', accentColor: '', footprintWidth: 4.0, floors: 1, hasWitchTowerAndPumpkins: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Witch Estate', values: { colorway: 'midnight_plum', accentColor: '#C75BFF', footprintWidth: 5.2, floors: 2, hasWitchTowerAndPumpkins: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'All Hallows Eve', values: { colorway: 'pumpkin_manor', accentColor: '#FF8C1A', footprintWidth: 4.9, floors: 2, hasWitchTowerAndPumpkins: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cursed Moss Bungalow', values: { colorway: 'haunted_moss', accentColor: '#39FF88', footprintWidth: 4.9, floors: 1, hasWitchTowerAndPumpkins: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_iron_fence_gate', 'glowing_jack_o_lantern_cluster', 'haunted_wrought_iron_lamp', 'spooky_witch_cauldron'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_plum', 'pumpkin_manor', 'haunted_moss'], 'midnight_plum');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const floors = clampInt(options.floors, 1, 2, 2);
    const hasWitchTowerAndPumpkins = options.hasWitchTowerAndPumpkins !== undefined ? Boolean(options.hasWitchTowerAndPumpkins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, floors, hasWitchTowerAndPumpkins, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        midnight_plum: { wall: '#4B3E5E', timber: '#332430', stone: '#5C6170', roof: '#262038', foliage: '#4E3B59', glow: '#FF9424' },
        pumpkin_manor: { wall: '#5D4648', timber: '#3B251D', stone: '#666368', roof: '#2E222A', foliage: '#6B4828', glow: '#FF8C1A' },
        haunted_moss: { wall: '#3C4D48', timber: '#2A2F2A', stone: '#586360', roof: '#212E2C', foliage: '#3B5C40', glow: '#39FF88' }
    };
    const pal = PALETTES[colorway] || PALETTES.midnight_plum;
    const glowHex = resolveHex(accentColor, pal.glow);

    const floorH = 1.65 * S;
    const wallHVal = (floors === 2 ? 3.55 : 2.35) * S;
    const L = strictLayout({
        S,
        floors,
        plinthW: (footprintWidth + 1.35) * S,
        plinthH: 0.26 * S,
        plinthD: 5.0 * S,
        wallW: footprintWidth * S,
        wallH: wallHVal,
        wallD: 3.45 * S,
        floorH,
        roofW: (footprintWidth + 0.92) * S,
        roofD: 4.35 * S,
        pitchH: 2.15 * S,
        roofThick: 0.16 * S,
        roofSag: 0.14 * S,
        porchX: -0.38 * S,
        rTower: 0.78 * S,
        towerH: wallHVal + 1.25 * S
    });

    const matWall = makeMat('mat_house_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.86, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matTimber = makeMat('mat_house_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
    });
    const matStone = makeMat('mat_house_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matRoof = makeMat('mat_house_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles'
    });
    const matIron = makeMat('mat_house_iron', 'metal_hardware', {
        color: '#2B303A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_house_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPumpkin = makeMat('mat_house_pumpkin', 'organic_skin', {
        color: '#E86A17', roughness: 0.44, metalness: 0.02
    });
    const matFoliage = makeMat('mat_house_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.84, metalness: 0.02
    });
    const matGlow = makeMat('mat_house_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_plum;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_house_wall) matByName.mat_house_wall.color.set(p.wall);
        if (matByName.mat_house_timber) matByName.mat_house_timber.color.set(p.timber);
        if (matByName.mat_house_stone) matByName.mat_house_stone.color.set(p.stone);
        if (matByName.mat_house_roof) matByName.mat_house_roof.color.set(p.roof);
        if (matByName.mat_house_foliage) matByName.mat_house_foliage.color.set(p.foliage);
        if (matByName.mat_house_glow) {
            matByName.mat_house_glow.color.set(g);
            setDayEmissive(matByName.mat_house_glow, g, 0.28);
            setNightEmissive(matByName.mat_house_glow, g, 1.55);
        }
    });

    // 1. Plinth & Stepped Stone Foundation
    const plinth = markNamedPart(makeMesh('house_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTop = makeMesh('house_plinth_cap', makeRoundedBox(L.plinthW - 0.14 * S, 0.06 * S, L.plinthD - 0.14 * S, 0.03 * S, 1, 2.5), matFoliage);
    plinthTop.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(plinthTop);

    const wallBaseY = L.plinthH + 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('house_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, 0.93), matWall));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDado = makeMesh('house_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, 0.54 * S, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, wallBaseY + 0.27 * S, 0);
    animGroup.add(stoneDado);

    // Corner Victorian timber pilasters
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.wallH + 0.02 * S, 0.22 * S, 0.035 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`house_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    pilasterGeo.dispose();

    // Story belt cornice for 2-floor manor
    if (L.floors === 2) {
        const beltY = wallBaseY + L.wallH * 0.52;
        const beltTaper = 1 - 0.07 * 0.52;
        const belt = makeMesh('house_belt_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * beltTaper + 0.24 * S, 0.16 * S, L.wallD * beltTaper + 0.24 * S, 0.04 * S, 2, 2.5)), matTimber);
        belt.position.set(0, beltY, 0);
        animGroup.add(belt);
    }

    // 2. Steep Flared Gothic Roof (ridgeAxis: 'x') + Matching Gable Infills
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('house_gothic_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('house_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.07 * S, 0);
    animGroup.add(ridgeBeam);

    // Wrought-iron gothic ridge cresting finials
    const finialGeo = makeLatheProfile([[0, 0], [0.065 * S, 0.02 * S], [0.03 * S, 0.14 * S], [0.055 * S, 0.24 * S], [0.018 * S, 0.36 * S], [0, 0.46 * S]], 8);
    for (const [fi, fx] of [[1, -L.roofW * 0.34], [2, 0], [3, L.roofW * 0.34]]) {
        const fin = makeMesh(`house_ridge_finial_${fi}`, finialGeo, matIron);
        fin.position.set(fx, roofBaseY + L.pitchH + 0.16 * S, 0);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const gHalfD = L.wallD * 0.465;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.04 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`house_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWall);
        g.position.set(sgn * (L.wallW * 0.445), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Front Attic Dormer (+Z roof slope)
    const dormerY = roofBaseY + L.pitchH * 0.44;
    const dormerZ = L.wallD * 0.30;
    const dormerBody = markNamedPart(makeMesh('house_attic_dormer', makeRoundedBox(1.04 * S, 0.96 * S, 1.05 * S, 0.04 * S, 2, 2.5), matWall));
    dormerBody.position.set(L.porchX, dormerY, dormerZ);
    animGroup.add(dormerBody);

    const dormerRoof = makeMesh('house_dormer_roof', makeFlaredRoof(1.36 * S, 0.72 * S, 1.28 * S, 0.11 * S, 0.06 * S, { ridgeAxis: 'z' }), matRoof);
    dormerRoof.position.set(L.porchX, dormerY + 0.44 * S, dormerZ + 0.06 * S);
    animGroup.add(dormerRoof);

    const dormerWin = makeMesh('house_dormer_win_frame', makeRecessedPanel(0.56 * S, 0.56 * S, 0.14 * S, 0.07 * S, 0.08 * S, 0.015 * S), matTimber);
    dormerWin.position.set(L.porchX, dormerY + 0.04 * S, dormerZ + 0.52 * S);
    const dormerGlass = makeMesh('house_dormer_win_glow', makeRoundedBox(0.40 * S, 0.40 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    dormerGlass.position.set(L.porchX, dormerY + 0.04 * S, dormerZ + 0.54 * S);
    animGroup.add(dormerWin, dormerGlass);

    // 3. Recessed Gothic Front Door, Porch Awning & Columns (+Z)
    const doorFrame = markNamedPart(makeMesh('house_front_door', makeRecessedPanel(1.12 * S, 1.78 * S, 0.26 * S, 0.11 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(L.porchX, wallBaseY + 0.89 * S, L.wallD * 0.5 + 0.05 * S);
    animGroup.add(doorFrame);

    const doorKnocker = makeMesh('house_door_knocker', makeRoundedBox(0.14 * S, 0.16 * S, 0.06 * S, 0.03 * S, 1, 2.5), matBrass);
    doorKnocker.position.set(L.porchX + 0.24 * S, wallBaseY + 0.92 * S, L.wallD * 0.5 + 0.10 * S);
    animGroup.add(doorKnocker);

    const porchStep = makeMesh('house_porch_step', makeRoundedBox(1.62 * S, 0.14 * S, 0.68 * S, 0.03 * S, 2, 2.5), matStone);
    porchStep.position.set(L.porchX, L.plinthH + 0.07 * S, L.wallD * 0.5 + 0.36 * S);
    animGroup.add(porchStep);

    const porchAwning = makeMesh('house_porch_roof', makeFlaredRoof(1.76 * S, 0.52 * S, 0.98 * S, 0.10 * S, 0.05 * S, { ridgeAxis: 'z' }), matRoof);
    porchAwning.position.set(L.porchX, wallBaseY + 1.84 * S, L.wallD * 0.5 + 0.40 * S);
    animGroup.add(porchAwning);

    for (const sgn of [-1, 1]) {
        const colX = L.porchX + sgn * 0.68 * S;
        const colZ = L.wallD * 0.5 + 0.64 * S;
        makeStrutBetween(`house_porch_col_${sgn > 0 ? 'l' : 'r'}`, [colX, L.plinthH + 0.10 * S, colZ], [colX, wallBaseY + 1.88 * S, colZ], 0.065 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    // 512px Gothic Halloween Crest Decal on Door Lintel
    const crestMat = makeCanvasDecal('mat_house_gothic_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.roof });
        ctx2d.save();
        ctx2d.fillStyle = '#FFE082';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.46, w * 0.18, 0.3, Math.PI * 1.75);
        ctx2d.arc(w * 0.56, h * 0.43, w * 0.14, Math.PI * 1.65, 0.4, true);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#1B1626';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.52);
        ctx2d.quadraticCurveTo(w * 0.35, h * 0.36, w * 0.24, h * 0.54);
        ctx2d.quadraticCurveTo(w * 0.38, h * 0.56, w * 0.5, h * 0.62);
        ctx2d.quadraticCurveTo(w * 0.62, h * 0.56, w * 0.76, h * 0.54);
        ctx2d.quadraticCurveTo(w * 0.65, h * 0.36, w * 0.5, h * 0.52);
        ctx2d.fill();
        ctx2d.restore();
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('house_lintel_crest', doorFrame, crestMat, [0.46 * S, 0.46 * S], { face: '+z', offsetUV: [0, 0.60 * S], surfaceOffset: 0.014 * S, parent: animGroup });

    // 4. Glowing Gothic Windows & Crooked Shutters on All 4 Sides
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.94 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.74 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.90 * S, 0.09 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const shutterGeo = makeRoundedBox(0.24 * S, 0.90 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    const mullionVGeo = makeRoundedBox(0.05 * S, 0.74 * S, 0.05 * S, 0.01 * S, 1, 2.6);
    const mullionHGeo = makeRoundedBox(0.56 * S, 0.05 * S, 0.05 * S, 0.01 * S, 1, 2.6);

    const slopeZ = Math.atan2(L.wallD * 0.5 * 0.07, L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * 0.07, L.wallH);
    const winSpecs = [];
    const f1Y = wallBaseY + 1.24 * S;
    winSpecs.push([1, 1.05 * S, f1Y, 'front', true]);
    winSpecs.push([2, -0.85 * S, f1Y, 'back', false]);
    winSpecs.push([3, 0.85 * S, f1Y, 'back', false]);
    winSpecs.push([4, 0, f1Y, 'right', false]);
    if (!hasWitchTowerAndPumpkins) winSpecs.push([5, 0, f1Y, 'left', false]);
    if (L.floors === 2) {
        const f2Y = wallBaseY + L.wallH * 0.76;
        winSpecs.push([6, -1.05 * S, f2Y, 'front', true]);
        winSpecs.push([7, 0.95 * S, f2Y, 'front', true]);
        winSpecs.push([8, 0, f2Y, 'back', false]);
        winSpecs.push([9, 0, f2Y, 'right', false]);
    }

    for (const [wi, offsetAlong, wy, side, addShutters] of winSpecs) {
        const taper = 1 - 0.07 * ((wy - wallBaseY) / L.wallH);
        let wx = 0, wz = 0, ry = 0, tilt = -slopeZ;
        if (side === 'front') { wx = offsetAlong; wz = L.wallD * 0.5 * taper + 0.02 * S; ry = 0; tilt = -slopeZ; }
        else if (side === 'back') { wx = offsetAlong; wz = -(L.wallD * 0.5 * taper + 0.02 * S); ry = Math.PI; tilt = -slopeZ; }
        else if (side === 'left') { wx = L.wallW * 0.5 * taper + 0.02 * S; wz = offsetAlong; ry = Math.PI * 0.5; tilt = -slopeX; }
        else { wx = -(L.wallW * 0.5 * taper + 0.02 * S); wz = offsetAlong; ry = -Math.PI * 0.5; tilt = -slopeX; }

        const nx = Math.sin(ry), nz = Math.cos(ry);
        const wf = makeMesh(`house_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, wy, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);

        const wg = makeMesh(`house_win_glow_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + nx * 0.02 * S, wy, wz + nz * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);

        const mv = makeMesh(`house_win_mullion_v_${wi}`, mullionVGeo, matTimber);
        mv.position.set(wx + nx * 0.055 * S, wy, wz + nz * 0.055 * S);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(tilt);

        const mh = makeMesh(`house_win_mullion_h_${wi}`, mullionHGeo, matTimber);
        mh.position.set(wx + nx * 0.055 * S, wy + 0.08 * S, wz + nz * 0.055 * S);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(tilt);

        const ws = makeMesh(`house_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + nx * 0.05 * S, wy - 0.47 * S, wz + nz * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, mv, mh, ws);

        if (addShutters) {
            for (const ss of [-1, 1]) {
                const sh = makeMesh(`house_shutter_${wi}_${ss > 0 ? 'l' : 'r'}`, shutterGeo, matTimber);
                sh.position.set(wx + ss * 0.50 * S, wy, wz + 0.04 * S);
                sh.rotation.set(tilt, ry, ss * (0.04 + rand() * 0.04));
                animGroup.add(sh);
            }
        }
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose(); shutterGeo.dispose(); mullionVGeo.dispose(); mullionHGeo.dispose();

    // Rear Cellar Bulkhead (-Z back_34 storytelling)
    const cellar = makeMesh('house_rear_cellar', makeRoundedBox(1.15 * S, 0.56 * S, 0.62 * S, 0.04 * S, 2, 2.5), matStone);
    cellar.position.set(0, wallBaseY + 0.28 * S, -(L.wallD * 0.5 + 0.24 * S));
    const cellarDoor = makeMesh('house_cellar_hatch', makeRoundedBox(1.06 * S, 0.10 * S, 0.68 * S, 0.025 * S, 2, 2.5), matTimber);
    cellarDoor.position.set(0, wallBaseY + 0.54 * S, -(L.wallD * 0.5 + 0.26 * S));
    cellarDoor.rotation.x = -0.34;
    animGroup.add(cellar, cellarDoor);

    // Asymmetric Crooked Stone Chimney (-X rear slope)
    const chimX = -L.wallW * 0.32, chimZ = -L.wallD * 0.22;
    const chimH = L.wallH + L.pitchH + 0.48 * S;
    const chimney = markNamedPart(makeMesh('house_chimney', makeRoundedBox(0.68 * S, chimH, 0.68 * S, 0.05 * S, 2, 2.5, 0.86), matStone));
    chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
    chimney.rotation.z = 0.03;
    const chimCap = makeMesh('house_chimney_cap', makeRoundedBox(0.86 * S, 0.16 * S, 0.86 * S, 0.04 * S, 2, 2.5), matStone);
    chimCap.position.set(chimX - 0.04 * S, wallBaseY + chimH + 0.04 * S, chimZ);
    chimCap.rotation.z = 0.03;
    animGroup.add(chimney, chimCap);

    const potGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.09 * S, 0.24 * S], [0.12 * S, 0.28 * S], [0.09 * S, 0.30 * S], [0, 0.30 * S]], 10);
    for (const [pi, dx] of [[1, -0.14 * S], [2, 0.14 * S]]) {
        const pot = makeMesh(`house_chimney_pot_${pi}`, potGeo, matTimber);
        pot.position.set(chimX - 0.04 * S + dx, wallBaseY + chimH + 0.10 * S, chimZ);
        pot.rotation.z = (pi === 1 ? -0.05 : 0.06);
        animGroup.add(pot);
    }
    potGeo.dispose();

    // 5. Porch Lantern Post (strictly inside plinth bounds)
    const postX = L.porchX - 1.05 * S;
    const postZ = Math.min(L.plinthD * 0.5 - 0.34 * S, L.wallD * 0.5 + 0.48 * S);
    const lampBase = makeMesh('house_lamp_base', makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.03 * S, 1, 2.5), matStone);
    lampBase.position.set(postX, L.plinthH + 0.07 * S, postZ);
    animGroup.add(lampBase);
    makeStrutBetween('house_lamp_post', [postX, L.plinthH + 0.10 * S, postZ], [postX, L.plinthH + 1.56 * S, postZ], 0.038 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('house_lamp_arm', [postX, L.plinthH + 1.52 * S, postZ], [postX + 0.34 * S, L.plinthH + 1.52 * S, postZ], 0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('house_lamp_chain', [postX + 0.30 * S, L.plinthH + 1.52 * S, postZ], [postX + 0.30 * S, L.plinthH + 1.32 * S, postZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    const lanternCap = makeMesh('house_lantern_cap', makeLatheProfile([[0, 0], [0.14 * S, 0], [0.10 * S, 0.09 * S], [0, 0.14 * S]], 8), matBrass);
    lanternCap.position.set(postX + 0.30 * S, L.plinthH + 1.24 * S, postZ);
    const lanternCore = makeMesh('house_lantern_glow', makeRoundedBox(0.16 * S, 0.20 * S, 0.16 * S, 0.04 * S, 1, 2.5), matGlow, false);
    lanternCore.position.set(postX + 0.30 * S, L.plinthH + 1.15 * S, postZ);
    animGroup.add(lanternCap, lanternCore);

    // 6. Autumn Cloud-Puff Shrubs (clamped inside plinth)
    const bushGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.80, scaleZ: 1.12 });
    const bushCoords = [
        [1, -L.wallW * 0.42, Math.min(L.plinthD * 0.5 - 0.38 * S, L.wallD * 0.5 + 0.30 * S)],
        [2, L.wallW * 0.40, -(L.wallD * 0.5 + 0.26 * S)],
        [3, -L.wallW * 0.44, -(L.wallD * 0.5 + 0.24 * S)]
    ];
    for (const [bi, bx, bz] of bushCoords) {
        const b = makeMesh(`house_autumn_bush_${bi}`, bushGeo, matFoliage);
        b.position.set(bx, L.plinthH + 0.20 * S, bz);
        b.rotation.y = rand() * Math.PI;
        animGroup.add(b);
    }
    bushGeo.dispose();

    // 7. Structure Knob: Asymmetric Witch Spire Tower, Glowing Jack-o'-Lanterns & Gravestone
    let towerMesh = null;
    if (hasWitchTowerAndPumpkins) {
        const twX = L.wallW * 0.46;
        const twZ = L.wallD * 0.22;
        const towerGeo = makeLatheProfile([
            [0, 0],
            [L.rTower * 1.08, 0],
            [L.rTower * 1.04, 0.48 * S],
            [L.rTower * 0.96, L.towerH * 0.55],
            [L.rTower * 1.02, L.towerH - 0.14 * S],
            [L.rTower * 1.10, L.towerH],
            [0, L.towerH]
        ], 8);
        towerMesh = markNamedPart(makeMesh('house_witch_tower', towerGeo, matWall));
        towerMesh.position.set(twX, wallBaseY, twZ);
        animGroup.add(towerMesh);

        const towerBaseRing = makeMesh('house_tower_stone_base', makeLatheProfile([[0, 0], [L.rTower * 1.14, 0], [L.rTower * 1.12, 0.54 * S], [0, 0.54 * S]], 8), matStone);
        towerBaseRing.position.set(twX, wallBaseY, twZ);
        animGroup.add(towerBaseRing);

        // Flared crooked Witch-Hat Spire Roof
        const spireH = 2.45 * S;
        const spireGeo = makeLatheProfile([
            [0, 0],
            [L.rTower * 1.48, 0],
            [L.rTower * 1.24, spireH * 0.18],
            [L.rTower * 0.72, spireH * 0.48],
            [L.rTower * 0.28, spireH * 0.78],
            [0.06 * S, spireH * 0.96],
            [0, spireH]
        ], 8);
        const spireMesh = markNamedPart(makeMesh('house_witch_spire_roof', spireGeo, matRoof));
        spireMesh.position.set(twX, wallBaseY + L.towerH - 0.06 * S, twZ);
        spireMesh.rotation.z = -0.05;
        animGroup.add(spireMesh);

        const spireFinial = makeMesh('house_spire_finial', makeLatheProfile([[0, 0], [0.06 * S, 0.02 * S], [0.03 * S, 0.16 * S], [0.08 * S, 0.28 * S], [0.02 * S, 0.42 * S], [0, 0.56 * S]], 8), matBrass);
        spireFinial.position.set(twX + 0.12 * S, wallBaseY + L.towerH + spireH - 0.12 * S, twZ);
        spireFinial.rotation.z = -0.05;
        animGroup.add(spireFinial);

        // Tower upper glowing window (+Z & +X)
        const twWinY = wallBaseY + L.towerH - 0.72 * S;
        for (const [ti, ang] of [[1, 0], [2, Math.PI * 0.5]]) {
            const tx = twX + Math.sin(ang) * (L.rTower * 0.98);
            const tz = twZ + Math.cos(ang) * (L.rTower * 0.98);
            const twf = makeMesh(`house_tower_win_${ti}`, makeRecessedPanel(0.46 * S, 0.68 * S, 0.14 * S, 0.06 * S, 0.07 * S, 0.015 * S), matTimber);
            twf.position.set(tx, twWinY, tz);
            twf.rotation.y = ang;
            const twg = makeMesh(`house_tower_glow_${ti}`, makeRoundedBox(0.32 * S, 0.52 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
            twg.position.set(tx + Math.sin(ang) * 0.02 * S, twWinY, tz + Math.cos(ang) * 0.02 * S);
            twg.rotation.y = ang;
            animGroup.add(twf, twg);
        }

        // Glowing Jack-o'-Lantern Trio (clamped strictly inside plinth footprint)
        const maxPx = L.plinthW * 0.5 - 0.36 * S;
        const maxPz = L.plinthD * 0.5 - 0.36 * S;
        const pumpkins = [
            [1, Math.min(maxPx, 0.78 * S), Math.min(maxPz, L.wallD * 0.5 + 0.46 * S), 0.24 * S, -0.18],
            [2, Math.min(maxPx, 1.24 * S), Math.min(maxPz, L.wallD * 0.5 + 0.36 * S), 0.19 * S, 0.22],
            [3, Math.max(-maxPx, L.porchX - 0.66 * S), Math.min(maxPz, L.wallD * 0.5 + 0.48 * S), 0.20 * S, -0.30]
        ];
        const jackFaceMat = makeCanvasDecal('mat_jack_o_lantern_face', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#FFF3B0';
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.22, h * 0.44); ctx2d.lineTo(w * 0.34, h * 0.26); ctx2d.lineTo(w * 0.44, h * 0.44); ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.56, h * 0.44); ctx2d.lineTo(w * 0.66, h * 0.26); ctx2d.lineTo(w * 0.78, h * 0.44); ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.18, h * 0.60);
            ctx2d.lineTo(w * 0.32, h * 0.72); ctx2d.lineTo(w * 0.42, h * 0.62);
            ctx2d.lineTo(w * 0.50, h * 0.74); ctx2d.lineTo(w * 0.58, h * 0.62);
            ctx2d.lineTo(w * 0.68, h * 0.72); ctx2d.lineTo(w * 0.82, h * 0.60);
            ctx2d.lineTo(w * 0.70, h * 0.84); ctx2d.lineTo(w * 0.50, h * 0.86); ctx2d.lineTo(w * 0.30, h * 0.84);
            ctx2d.closePath(); ctx2d.fill();
        }, { width: 256, height: 256, roughness: 0.18, metalness: 0.02, emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true });

        for (const [ji, px, pz, rPump, yaw] of pumpkins) {
            const pBody = makeMesh(`house_pumpkin_${ji}`, makeSmoothBlob(rPump, { wSeg: 12, hSeg: 8, amp: 0.07, scaleX: 1.18, scaleY: 0.84, scaleZ: 1.14, seed: ji * 19 }), matPumpkin);
            pBody.position.set(px, L.plinthH + rPump * 0.74, pz);
            pBody.rotation.y = yaw;
            animGroup.add(pBody);

            const stem = makeMesh(`house_pumpkin_stem_${ji}`, makeTaperedTube([[0, 0, 0], [0.02 * S, rPump * 0.45, 0], [0.06 * S, rPump * 0.75, -0.02 * S]], [rPump * 0.16, rPump * 0.12, rPump * 0.08], 5, 6), matFoliage);
            stem.position.set(px, L.plinthH + rPump * 1.38, pz);
            animGroup.add(stem);

            mountSurfaceDecal(`house_pumpkin_face_${ji}`, pBody, jackFaceMat, [rPump * 1.45, rPump * 1.10], { face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup });
        }

        // Crooked Mini Gravestone beside front-right bush (inside plinth)
        const gravePts = [[-0.18 * S, 0], [-0.19 * S, 0.38 * S], [-0.11 * S, 0.50 * S], [0, 0.54 * S], [0.11 * S, 0.50 * S], [0.19 * S, 0.38 * S], [0.18 * S, 0]];
        const grave = makeMesh('house_gravestone', makeBeveledExtrude(gravePts, 0.09 * S, 0.018 * S, { cornerRadius: 0.02 * S }), matStone);
        grave.position.set(Math.max(-maxPx, -L.wallW * 0.30), L.plinthH + 0.01 * S, Math.min(maxPz, L.wallD * 0.5 + 0.42 * S));
        grave.rotation.set(0.05, 0.24, -0.10);
        animGroup.add(grave);
    }

    // 8. Standard Sockets & Colliders (Building Bounded-Autonomy Protocol)
    addSocket('front_entry', animGroup, [L.porchX, L.plinthH + 0.14 * S, L.wallD * 0.5 + 0.52 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.20 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.porchX + 0.72 * S, wallBaseY + 1.48 * S, L.wallD * 0.5 + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, wallMesh], { name: 'col_house_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_house_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (towerMesh) {
        addAutoCollider(towerMesh, { name: 'col_house_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}