// Asset: isometric_cottage | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi isometric cottage diorama with 2-tier earth/turf plinth, flared gable/storybook roof, dormer, recessed porch & garden yard.

export const meta = {
    id: 'isometric_cottage',
    name: 'Isometric Cozy Cottage',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['isometric', 'cottage', 'diorama', 'house', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_thatch', options: ['meadow_thatch', 'autumn_slate', 'berry_storybook'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 3.8, min: 3.2, max: 4.4, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'flared_gable', options: ['flared_gable', 'steep_storybook'] },
        hasGardenAndChimney: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Meadow Thatch Cottage',
            values: { colorway: 'meadow_thatch', accentColor: '', footprintWidth: 3.8, roofStyle: 'flared_gable', hasGardenAndChimney: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tiny Woodland Hut',
            values: { colorway: 'meadow_thatch', accentColor: '', footprintWidth: 3.2, roofStyle: 'flared_gable', hasGardenAndChimney: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Autumn Manor',
            values: { colorway: 'autumn_slate', accentColor: '', footprintWidth: 4.4, roofStyle: 'steep_storybook', hasGardenAndChimney: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Starlight Storybook Inn',
            values: { colorway: 'berry_storybook', accentColor: '#FF9E2C', footprintWidth: 3.8, roofStyle: 'steep_storybook', hasGardenAndChimney: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Steep Ridge Lodge',
            values: { colorway: 'autumn_slate', accentColor: '#FFBE42', footprintWidth: 4.1, roofStyle: 'steep_storybook', hasGardenAndChimney: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['isometric_stone_well', 'isometric_windmill_tower', 'isometric_garden_greenhouse', 'isometric_timber_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_thatch', 'autumn_slate', 'berry_storybook'], 'meadow_thatch');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.2, 4.4, 3.8);
    const roofStyle = pick(options.roofStyle, ['flared_gable', 'steep_storybook'], 'flared_gable');
    const hasGardenAndChimney = options.hasGardenAndChimney !== undefined ? Boolean(options.hasGardenAndChimney) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasGardenAndChimney, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        meadow_thatch: {
            plaster: '#F7EFE1', timber: '#7A4E2B', stone: '#868E99', soil: '#6D4C35',
            grass: '#59AD4A', roof: '#C98A3E', trim: '#3D8458', flower: '#FF758F', glow: '#FFAE3A'
        },
        autumn_slate: {
            plaster: '#F3E6D3', timber: '#5C3921', stone: '#737B87', soil: '#5E4230',
            grass: '#7A9A42', roof: '#465B73', trim: '#C4533B', flower: '#F4A236', glow: '#FF9E2C'
        },
        berry_storybook: {
            plaster: '#FBF3EC', timber: '#663D2A', stone: '#7C7A8A', soil: '#5B3F38',
            grass: '#489E68', roof: '#A63E58', trim: '#3A74B8', flower: '#FFD166', glow: '#FFB84D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_thatch;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isSteep = roofStyle === 'steep_storybook';
    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.85) * S,
        plinthD: 5.05 * S,
        soilH: 0.30 * S,
        turfH: 0.14 * S,
        cottageX: -0.26 * S,
        cottageZ: -0.34 * S,
        wallW: footprintWidth * S,
        wallH: 2.24 * S,
        wallD: 2.95 * S,
        wallTaper: 0.93,
        roofW: (footprintWidth + 0.86) * S,
        roofD: 3.82 * S,
        pitchH: (isSteep ? 2.12 : 1.66) * S,
        roofThick: 0.17 * S,
        roofSag: (isSteep ? 0.14 : 0.10) * S,
        smoothness: clamp(roleProfile.smoothness, 2.25, 2.55, 2.42)
    });

    const groundY = L.soilH + L.turfH - 0.015 * S;
    const wallBaseY = groundY - 0.02 * S;
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const doorX = L.cottageX - L.wallW * 0.14;
    const frontWinX = L.cottageX + L.wallW * 0.25;

    const matSoil = makeMat('mat_cottage_soil', 'stone_mineral', { color: pal.soil, roughness: 0.92, metalness: 0.0, aoMode: 'warm' });
    const matStone = makeMat('mat_cottage_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', aoMode: 'warm' });
    const matPlaster = makeMat('mat_cottage_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02, aoMode: 'warm' });
    const matGrass = makeMat('mat_cottage_grass', 'primary_surface', { color: pal.grass, roughness: 0.84, metalness: 0.02, aoMode: 'warm' });
    const matTimber = makeMat('mat_cottage_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoMode: 'warm' });
    const matRoof = makeMat('mat_cottage_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.05, microKind: 'roof_tiles', aoMode: 'warm' });
    const matTrim = makeMat('mat_cottage_trim', 'secondary_trim', { color: pal.trim, roughness: 0.46, metalness: 0.04, aoMode: 'warm' });
    const matFlower = makeMat('mat_cottage_flower', 'cloth_accent', { color: pal.flower, roughness: 0.44, metalness: 0.02, aoMode: 'warm' });
    const matSmoke = makeMat('mat_cottage_smoke', 'cloth_accent', { color: '#F4F7FA', roughness: 0.82, metalness: 0.0, aoMode: 'warm' });
    const matMetal = makeMat('mat_cottage_metal', 'metal_hardware', { color: '#39404A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_cottage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_thatch;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cottage_soil) matByName.mat_cottage_soil.color.set(p.soil);
        if (matByName.mat_cottage_stone) matByName.mat_cottage_stone.color.set(p.stone);
        if (matByName.mat_cottage_plaster) matByName.mat_cottage_plaster.color.set(p.plaster);
        if (matByName.mat_cottage_grass) matByName.mat_cottage_grass.color.set(p.grass);
        if (matByName.mat_cottage_timber) matByName.mat_cottage_timber.color.set(p.timber);
        if (matByName.mat_cottage_roof) matByName.mat_cottage_roof.color.set(p.roof);
        if (matByName.mat_cottage_trim) matByName.mat_cottage_trim.color.set(p.trim);
        if (matByName.mat_cottage_flower) matByName.mat_cottage_flower.color.set(p.flower);
        if (matByName.mat_cottage_glow) {
            matByName.mat_cottage_glow.color.set(g);
            setDayEmissive(matByName.mat_cottage_glow, g, 0.24);
            setNightEmissive(matByName.mat_cottage_glow, g, 1.45);
        }
    });

    // 1. Isometric 2-Tier Cutaway Diorama Plinth
    const plinthSoil = markNamedPart(makeMesh(
        'cottage_plinth_soil',
        makeRoundedBox(L.plinthW, L.soilH, L.plinthD, 0.09 * S, 2, L.smoothness, 0.96),
        matSoil
    ));
    plinthSoil.position.set(0, L.soilH * 0.5, 0);
    animGroup.add(plinthSoil);

    const plinthTurf = markNamedPart(makeMesh(
        'cottage_plinth_turf',
        makeRoundedBox(L.plinthW + 0.08 * S, L.turfH, L.plinthD + 0.08 * S, 0.06 * S, 2, L.smoothness),
        matGrass
    ));
    plinthTurf.position.set(0, L.soilH + L.turfH * 0.5 - 0.015 * S, 0);
    animGroup.add(plinthTurf);

    // 2. Primary Cottage Shell, Stone Dado & Timber Framing
    const wallMesh = markNamedPart(makeMesh(
        'cottage_walls',
        makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, L.smoothness, L.wallTaper),
        matPlaster
    ));
    wallMesh.position.set(L.cottageX, wallBaseY + L.wallH * 0.5, L.cottageZ);
    animGroup.add(wallMesh);

    const stoneDado = markNamedPart(makeMesh(
        'cottage_stone_dado',
        makeRoundedBox(L.wallW + 0.12 * S, 0.50 * S, L.wallD + 0.12 * S, 0.06 * S, 2, L.smoothness),
        matStone
    ));
    stoneDado.position.set(L.cottageX, wallBaseY + 0.25 * S, L.cottageZ);
    animGroup.add(stoneDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.04 * S, 0.20 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`cottage_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            post.position.set(L.cottageX + sx * (L.wallW * 0.475), wallBaseY + L.wallH * 0.5, L.cottageZ + sz * (L.wallD * 0.475));
            animGroup.add(post);
        }
    }
    postGeo.dispose();

    const beltBeam = makeMesh(
        'cottage_eaves_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * 0.96 + 0.06 * S, 0.14 * S, L.wallD * 0.96 + 0.06 * S, 0.025 * S, 1, 2.5)),
        matTimber
    );
    beltBeam.position.set(L.cottageX, wallBaseY + L.wallH - 0.10 * S, L.cottageZ);
    animGroup.add(beltBeam);

    // 3. Flared Pitched Roof (ridgeAxis: 'x'), Ridge Beam & Matched Gable Walls
    const roofMesh = markNamedPart(makeMesh(
        'cottage_flared_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    roofMesh.position.set(L.cottageX, roofBaseY, L.cottageZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh(
        'cottage_ridge_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.45)),
        matTimber
    );
    ridgeBeam.position.set(L.cottageX, roofBaseY + L.pitchH + 0.05 * S, L.cottageZ);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.465;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 10; k++) {
        const gz = -gHalfD + (k / 10) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`cottage_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        gable.position.set(L.cottageX + sgn * (L.wallW * 0.445), roofBaseY, L.cottageZ);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // 4. Front Roof Dormer Window (Top-Down & Isometric Hero Silhouette)
    const dormerX = L.cottageX + L.wallW * 0.08;
    const dormerZ = L.cottageZ + L.wallD * 0.34;
    const dormerBaseY = roofBaseY + evalFlaredRoofY(dormerX - L.cottageX, dormerZ - L.cottageZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') - 0.18 * S;
    const dormerBody = markNamedPart(makeMesh('cottage_dormer_body', makeRoundedBox(0.86 * S, 0.72 * S, 0.92 * S, 0.04 * S, 2, 2.45), matPlaster));
    dormerBody.position.set(dormerX, dormerBaseY + 0.34 * S, dormerZ - 0.14 * S);
    const dormerRoof = makeMesh('cottage_dormer_roof', makeFlaredRoof(1.06 * S, 0.46 * S, 1.12 * S, 0.10 * S, 0.04 * S, { ridgeAxis: 'z' }), matRoof);
    dormerRoof.position.set(dormerX, dormerBaseY + 0.66 * S, dormerZ - 0.12 * S);
    const dormerWin = makeMesh('cottage_dormer_win', makeRecessedPanel(0.52 * S, 0.46 * S, 0.12 * S, 0.06 * S, 0.06 * S, 0.012 * S), matTimber);
    dormerWin.position.set(dormerX, dormerBaseY + 0.36 * S, dormerZ + 0.31 * S);
    const dormerGlass = makeMesh('cottage_dormer_glass', makeRoundedBox(0.36 * S, 0.30 * S, 0.03 * S, 0.008 * S, 1, 2.5), matGlow, false);
    dormerGlass.position.set(dormerX, dormerBaseY + 0.36 * S, dormerZ + 0.33 * S);
    animGroup.add(dormerBody, dormerRoof, dormerWin, dormerGlass);

    // 5. Recessed Front Door Vestibule, Porch Canopy, Step & 512px Lintel Crest
    const frontWallZ = L.cottageZ + L.wallD * 0.5;
    const doorFrame = markNamedPart(makeMesh(
        'cottage_front_door_frame',
        makeRecessedPanel(1.02 * S, 1.58 * S, 0.26 * S, 0.11 * S, 0.18 * S, 0.02 * S),
        matTimber
    ));
    doorFrame.position.set(doorX, wallBaseY + 0.80 * S, frontWallZ + 0.04 * S);
    animGroup.add(doorFrame);

    const doorPanel = makeMesh('cottage_door_slab', makeRoundedBox(0.76 * S, 1.34 * S, 0.06 * S, 0.015 * S, 1, 2.5), matTrim);
    doorPanel.position.set(doorX, wallBaseY + 0.79 * S, frontWallZ + 0.02 * S);
    const doorKnob = makeMesh('cottage_door_knob', makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.0 }), matMetal);
    doorKnob.position.set(doorX + 0.25 * S, wallBaseY + 0.78 * S, frontWallZ + 0.08 * S);
    animGroup.add(doorPanel, doorKnob);

    for (const [hi, hy] of [[1, 1.12], [2, 0.48]]) {
        const hinge = makeMesh(`cottage_door_hinge_${hi}`, makeRoundedBox(0.24 * S, 0.055 * S, 0.03 * S, 0.01 * S, 1, 2.5), matMetal);
        hinge.position.set(doorX - 0.24 * S, wallBaseY + hy * S, frontWallZ + 0.06 * S);
        animGroup.add(hinge);
    }

    const doorStep = makeMesh('cottage_door_step', makeRoundedBox(1.24 * S, 0.14 * S, 0.56 * S, 0.04 * S, 2, 2.45), matStone);
    doorStep.position.set(doorX, groundY + 0.05 * S, frontWallZ + 0.26 * S);
    animGroup.add(doorStep);

    const porchRoof = markNamedPart(makeMesh('cottage_porch_canopy', makeRoundedBox(1.44 * S, 0.12 * S, 0.68 * S, 0.035 * S, 2, 2.4), matRoof));
    porchRoof.position.set(doorX, wallBaseY + 1.78 * S, frontWallZ + 0.30 * S);
    porchRoof.rotation.x = 0.28;
    animGroup.add(porchRoof);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `cottage_porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [doorX + sgn * 0.54 * S, wallBaseY + 1.32 * S, frontWallZ - 0.02 * S],
            [doorX + sgn * 0.54 * S, wallBaseY + 1.70 * S, frontWallZ + 0.52 * S],
            0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const lintelPlaque = makeMesh('cottage_lintel_plaque', makeRoundedBox(0.42 * S, 0.34 * S, 0.05 * S, 0.012 * S, 1, 2.5), matTimber);
    lintelPlaque.position.set(doorX, wallBaseY + 1.66 * S, frontWallZ + 0.17 * S);
    animGroup.add(lintelPlaque);

    const crestMat = makeCanvasDecal('mat_cottage_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.timber, primaryColor: '#F4C95D', accentColor: pal.trim
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('cottage_lintel_crest', lintelPlaque, crestMat, [0.34 * S, 0.28 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 6. 4-Wall Recessed Windows, Shutters & Flower Planter Box
    const winY = wallBaseY + 1.28 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.80 * S, 0.16 * S, 0.075 * S, 0.09 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.58 * S, 0.62 * S, 0.035 * S, 0.01 * S, 1, 2.5);
    const mullionVGeo = makeRoundedBox(0.045 * S, 0.64 * S, 0.03 * S, 0.008 * S, 1, 2.5);
    const mullionHGeo = makeRoundedBox(0.60 * S, 0.045 * S, 0.03 * S, 0.008 * S, 1, 2.5);
    const sillGeo = makeRoundedBox(0.88 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const shutterGeo = makeRoundedBox(0.24 * S, 0.76 * S, 0.045 * S, 0.012 * S, 1, 2.5);

    const windows = [
        { id: 1, x: frontWinX, z: L.cottageZ + L.wallD * 0.5 * taperAtWin + 0.02 * S, ry: 0, tilt: -slopeZ, hasShutters: true, hasPlanter: true },
        { id: 2, x: L.cottageX - L.wallW * 0.10, z: L.cottageZ - (L.wallD * 0.5 * taperAtWin + 0.02 * S), ry: Math.PI, tilt: -slopeZ, hasShutters: true, hasPlanter: false },
        { id: 3, x: L.cottageX + L.wallW * 0.5 * taperAtWin + 0.02 * S, z: L.cottageZ + 0.10 * S, ry: Math.PI * 0.5, tilt: -slopeX, hasShutters: true, hasPlanter: false },
        { id: 4, x: L.cottageX - (L.wallW * 0.5 * taperAtWin + 0.02 * S), z: L.cottageZ + 0.08 * S, ry: -Math.PI * 0.5, tilt: -slopeX, hasShutters: false, hasPlanter: false }
    ];

    for (const w of windows) {
        const nx = Math.sin(w.ry), nz = Math.cos(w.ry);
        const tx = Math.cos(w.ry), tz = -Math.sin(w.ry);

        const wf = makeMesh(`cottage_win_frame_${w.id}`, winFrameGeo, matTimber);
        wf.position.set(w.x, winY, w.z);
        wf.rotation.set(0, w.ry, 0);
        wf.rotateX(w.tilt);

        const wg = makeMesh(`cottage_win_glass_${w.id}`, winGlassGeo, matGlow, false);
        wg.position.set(w.x + nx * 0.015 * S, winY, w.z + nz * 0.015 * S);
        wg.rotation.set(0, w.ry, 0);
        wg.rotateX(w.tilt);

        const mv = makeMesh(`cottage_win_mullion_v_${w.id}`, mullionVGeo, matTimber);
        mv.position.set(w.x + nx * 0.045 * S, winY, w.z + nz * 0.045 * S);
        mv.rotation.set(0, w.ry, 0);
        mv.rotateX(w.tilt);

        const mh = makeMesh(`cottage_win_mullion_h_${w.id}`, mullionHGeo, matTimber);
        mh.position.set(w.x + nx * 0.056 * S, winY, w.z + nz * 0.056 * S);
        mh.rotation.set(0, w.ry, 0);
        mh.rotateX(w.tilt);

        const ws = makeMesh(`cottage_win_sill_${w.id}`, sillGeo, matTimber);
        ws.position.set(w.x + nx * 0.05 * S, winY - 0.41 * S, w.z + nz * 0.05 * S);
        ws.rotation.y = w.ry;

        animGroup.add(wf, wg, mv, mh, ws);

        if (w.hasShutters) {
            for (const sgn of [-1, 1]) {
                const sh = makeMesh(`cottage_shutter_${w.id}_${sgn > 0 ? 'l' : 'r'}`, shutterGeo, matTrim);
                sh.position.set(w.x + tx * sgn * 0.50 * S + nx * 0.05 * S, winY, w.z + tz * sgn * 0.50 * S + nz * 0.05 * S);
                sh.rotation.set(0, w.ry + sgn * 0.14, 0);
                animGroup.add(sh);
            }
        }

        if (w.hasPlanter) {
            const box = makeMesh('cottage_window_box', makeRoundedBox(0.84 * S, 0.22 * S, 0.24 * S, 0.03 * S, 1, 2.45, 0.88), matTimber);
            box.position.set(w.x + nx * 0.11 * S, winY - 0.54 * S, w.z + nz * 0.11 * S);
            box.rotation.y = w.ry;
            animGroup.add(box);
            for (let fi = -1; fi <= 1; fi++) {
                const fl = makeMesh(`cottage_win_flower_${fi + 2}`, makeSmoothBlob(0.095 * S, { wSeg: 8, hSeg: 6, amp: 0.12 }), matFlower);
                fl.position.set(w.x + tx * fi * 0.22 * S + nx * 0.12 * S, winY - 0.39 * S, w.z + tz * fi * 0.22 * S + nz * 0.12 * S);
                animGroup.add(fl);
            }
        }
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); mullionVGeo.dispose(); mullionHGeo.dispose(); sillGeo.dispose(); shutterGeo.dispose();

    // 7. Back-3/4 Storytelling: Firewood Rack & Oak Rain Barrel (Clamped on Plinth)
    const maxPropX = L.plinthW * 0.5 - 0.36 * S;
    const maxPropZ = L.plinthD * 0.5 - 0.36 * S;

    const logGeo = makeLatheProfile([[0, -0.26 * S], [0.068 * S, -0.25 * S], [0.072 * S, 0], [0.068 * S, 0.25 * S], [0, 0.26 * S]], 8);
    const woodRackZ = Math.max(-maxPropZ, L.cottageZ - L.wallD * 0.5 - 0.24 * S);
    const woodRackX = L.cottageX + L.wallW * 0.18;
    const rackBase = makeMesh('cottage_woodrack_base', makeRoundedBox(0.92 * S, 0.08 * S, 0.42 * S, 0.02 * S, 1, 2.5), matTimber);
    rackBase.position.set(woodRackX, groundY + 0.03 * S, woodRackZ);
    animGroup.add(rackBase);
    for (let li = 0; li < 5; li++) {
        const row = li < 3 ? 0 : 1;
        const col = li < 3 ? li - 1 : li - 3.5;
        const log = makeMesh(`cottage_firewood_${li + 1}`, logGeo, matTimber);
        log.position.set(woodRackX + col * 0.20 * S, groundY + (0.13 + row * 0.12) * S, woodRackZ);
        log.rotation.x = Math.PI * 0.5 + (rand() - 0.5) * 0.06;
        log.rotation.z = (rand() - 0.5) * 0.08;
        animGroup.add(log);
    }
    logGeo.dispose();

    const barrelX = Math.max(-maxPropX, L.cottageX - L.wallW * 0.5 - 0.32 * S);
    const barrelZ = L.cottageZ - 0.65 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0.01 * S], [0.27 * S, 0.30 * S], [0.22 * S, 0.60 * S], [0, 0.61 * S]
    ], 12);
    const barrel = markNamedPart(makeMesh('cottage_rain_barrel', barrelGeo, matTimber));
    barrel.position.set(barrelX, groundY - 0.01 * S, barrelZ);
    animGroup.add(barrel);
    barrelGeo.dispose();
    for (const [ri, ry] of [[1, 0.16], [2, 0.44]]) {
        const hoop = makeMesh(`cottage_barrel_hoop_${ri}`, makeLatheProfile([[0, 0], [0.268 * S, 0], [0.268 * S, 0.045 * S], [0, 0.045 * S]], 12), matMetal);
        hoop.position.set(barrelX, groundY + ry * S, barrelZ);
        animGroup.add(hoop);
    }

    // 8. Hero Asymmetry & Isometric Yard Details (Chimney, Tree, Fence, Lantern, Stepping Stones)
    if (hasGardenAndChimney) {
        const chimX = L.cottageX - L.wallW * 0.30;
        const chimZ = L.cottageZ - L.wallD * 0.20;
        const chimH = L.wallH + L.pitchH + 0.42 * S;
        const chimney = markNamedPart(makeMesh('cottage_chimney', makeRoundedBox(0.64 * S, chimH, 0.64 * S, 0.05 * S, 2, 2.45, 0.88), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('cottage_chimney_cap', makeRoundedBox(0.78 * S, 0.16 * S, 0.78 * S, 0.04 * S, 2, 2.45), matStone);
        chimCap.position.set(chimX, wallBaseY + chimH + 0.04 * S, chimZ);
        const chimPotGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.14 * S, 0.22 * S], [0.17 * S, 0.26 * S], [0, 0.26 * S]], 10);
        const chimPot = makeMesh('cottage_chimney_pot', chimPotGeo, matTrim);
        chimPot.position.set(chimX, wallBaseY + chimH + 0.10 * S, chimZ);
        chimPotGeo.dispose();
        animGroup.add(chimney, chimCap, chimPot);

        for (const [si, sx, sy, sz, sr] of [
            [1, 0.04, 0.52, -0.02, 0.16],
            [2, 0.16, 0.86, -0.10, 0.22]
        ]) {
            const puff = makeMesh(`cottage_smoke_puff_${si}`, makeSmoothBlob(sr * S, { wSeg: 10, hSeg: 8, amp: 0.14 }), matSmoke, false);
            puff.position.set(chimX + sx * S, wallBaseY + chimH + sy * S, chimZ + sz * S);
            puff.userData.allowFloat = true;
            animGroup.add(puff);
        }

        // Stepping Stone Path (strictly clamped within plinth)
        const stoneGeo = makeRoundedBox(0.56 * S, 0.06 * S, 0.38 * S, 0.025 * S, 1, 2.4);
        for (let pi = 0; pi < 3; pi++) {
            const pz = Math.min(maxPropZ - 0.08 * S, frontWallZ + (0.76 + pi * 0.48) * S);
            const px = doorX + (pi % 2 === 0 ? 0.06 : -0.08) * S;
            const st = makeMesh(`cottage_step_stone_${pi + 1}`, stoneGeo, matStone);
            st.position.set(px, groundY + 0.015 * S, pz);
            st.rotation.y = (rand() - 0.5) * 0.24;
            animGroup.add(st);
        }
        stoneGeo.dispose();

        // Cozy Side-Yard Cloud-Puff Vinyl Tree (Right-Front / +X Side)
        const treeX = Math.min(maxPropX - 0.18 * S, L.cottageX + L.wallW * 0.5 + 0.62 * S);
        const treeZ = Math.min(maxPropZ - 0.22 * S, L.cottageZ + L.wallD * 0.35);
        const trunkGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.14 * S, 0.36 * S], [0.11 * S, 1.05 * S], [0, 1.08 * S]
        ], 10);
        const treeTrunk = markNamedPart(makeMesh('cottage_yard_tree_trunk', trunkGeo, matTimber));
        treeTrunk.position.set(treeX, groundY - 0.02 * S, treeZ);
        trunkGeo.dispose();
        animGroup.add(treeTrunk);

        for (const [ci, cx, cy, cz, cr] of [
            [1, 0, 1.24, 0, 0.48],
            [2, -0.22, 1.10, 0.16, 0.34],
            [3, 0.20, 1.12, -0.14, 0.36],
            [4, 0.04, 1.54, 0.02, 0.32]
        ]) {
            const puff = makeMesh(`cottage_tree_canopy_${ci}`, makeSmoothBlob(cr * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleY: 0.86 }), matGrass);
            puff.position.set(treeX + cx * S, groundY + cy * S, treeZ + cz * S);
            animGroup.add(puff);
        }

        // Yard Lantern Post (Front-Right of Path)
        const postX = Math.min(maxPropX - 0.10 * S, doorX + 0.96 * S);
        const postZ = Math.min(maxPropZ - 0.12 * S, frontWallZ + 1.08 * S);
        const lanternPost = markNamedPart(makeMesh('cottage_lantern_post', makeRoundedBox(0.11 * S, 1.26 * S, 0.11 * S, 0.025 * S, 1, 2.5), matTimber));
        lanternPost.position.set(postX, groundY + 0.61 * S, postZ);
        animGroup.add(lanternPost);
        makeStrutBetween('cottage_lantern_arm', [postX, groundY + 1.14 * S, postZ], [postX - 0.34 * S, groundY + 1.14 * S, postZ], 0.026 * S, matMetal, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('cottage_lantern_chain', [postX - 0.28 * S, groundY + 1.14 * S, postZ], [postX - 0.28 * S, groundY + 0.98 * S, postZ], 0.012 * S, matMetal, { parent: animGroup, embed: 0.015 * S });
        const lanternCap = makeMesh('cottage_lantern_cap', makeRoundedBox(0.24 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5), matMetal);
        lanternCap.position.set(postX - 0.28 * S, groundY + 0.96 * S, postZ);
        const lanternGlass = makeMesh('cottage_lantern_glass', makeRoundedBox(0.17 * S, 0.20 * S, 0.17 * S, 0.02 * S, 1, 2.5), matGlow, false);
        lanternGlass.position.set(postX - 0.28 * S, groundY + 0.83 * S, postZ);
        const lanternBase = makeMesh('cottage_lantern_base', makeRoundedBox(0.21 * S, 0.05 * S, 0.21 * S, 0.015 * S, 1, 2.5), matMetal);
        lanternBase.position.set(postX - 0.28 * S, groundY + 0.72 * S, postZ);
        animGroup.add(lanternCap, lanternGlass, lanternBase);

        // Front-Left Corner Picket Fence (strictly clamped on plinth)
        const fz = Math.min(maxPropZ - 0.06 * S, frontWallZ + 1.24 * S);
        const fxStart = Math.max(-maxPropX + 0.08 * S, L.cottageX - L.wallW * 0.48);
        const fxEnd = doorX - 0.78 * S;
        if (fxEnd - fxStart > 0.45 * S) {
            const fenceLen = fxEnd - fxStart;
            const fenceMidX = (fxStart + fxEnd) * 0.5;
            const rail = makeMesh('cottage_fence_rail', makeRoundedBox(fenceLen, 0.07 * S, 0.05 * S, 0.015 * S, 1, 2.5), matTimber);
            rail.position.set(fenceMidX, groundY + 0.34 * S, fz);
            animGroup.add(rail);
            const picketCount = Math.max(3, Math.round(fenceLen / (0.28 * S)));
            const picketGeo = makeRoundedBox(0.09 * S, 0.50 * S, 0.055 * S, 0.015 * S, 1, 2.5);
            for (let ki = 0; ki < picketCount; ki++) {
                const px = fxStart + (ki / (picketCount - 1)) * fenceLen;
                const picket = makeMesh(`cottage_fence_picket_${ki + 1}`, picketGeo, matTimber);
                picket.position.set(px, groundY + 0.24 * S, fz);
                animGroup.add(picket);
            }
            picketGeo.dispose();
        }
    }

    // 9. Grounded Garden Bushes & Flower Tufts (Always present for 4-view diorama charm)
    const bushGeo = makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.78, scaleZ: 1.12 });
    for (const [bi, bx, bz] of [
        [1, Math.min(maxPropX, frontWinX + 0.44 * S), Math.min(maxPropZ, frontWallZ + 0.34 * S)],
        [2, Math.max(-maxPropX, L.cottageX - L.wallW * 0.44), Math.min(maxPropZ, frontWallZ + 0.32 * S)],
        [3, Math.min(maxPropX, L.cottageX + L.wallW * 0.42), Math.max(-maxPropZ, L.cottageZ - L.wallD * 0.5 - 0.22 * S)]
    ]) {
        const bush = makeMesh(`cottage_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, groundY + 0.14 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 10. Mandatory Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [doorX, groundY, frontWallZ + 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.cottageX, roofBaseY + L.pitchH + 0.16 * S, L.cottageZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, [frontWinX, winY - 0.36 * S, L.cottageZ + L.wallD * 0.5 * taperAtWin + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinthTurf, { name: 'col_cottage_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(wallMesh, { name: 'col_cottage_walls', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_cottage_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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