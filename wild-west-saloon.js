// Asset: wild_west_saloon | Pack: wild_west | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'wild_west_saloon',
    name: 'Wild West Saloon',
    pack: 'wild_west',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'articulated_saloon_doors', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'saloon', 'wild_west', 'frontier', 'tavern', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunbaked_cedar', options: ['sunbaked_cedar', 'redrock_crimson', 'dusty_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        hasBalconyAndProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunbaked Cedar Saloon', values: { colorway: 'sunbaked_cedar', accentColor: '', footprintWidth: 4.8, hasBalconyAndProps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Frontier Outpost Bar', values: { colorway: 'sunbaked_cedar', accentColor: '', footprintWidth: 4.2, hasBalconyAndProps: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Redrock Saloon', values: { colorway: 'redrock_crimson', accentColor: '', footprintWidth: 5.4, hasBalconyAndProps: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Saloon', values: { colorway: 'dusty_sage', accentColor: '#FF9E2C', footprintWidth: 4.8, hasBalconyAndProps: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Desert Cantina', values: { colorway: 'redrock_crimson', accentColor: '#FFB347', footprintWidth: 5.1, hasBalconyAndProps: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wild_west_water_tower', 'frontier_sheriff_office', 'desert_stagecoach', 'western_hitching_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunbaked_cedar', 'redrock_crimson', 'dusty_sage'], 'sunbaked_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.4, 4.8);
    const hasBalconyAndProps = options.hasBalconyAndProps !== undefined ? Boolean(options.hasBalconyAndProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasBalconyAndProps, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunbaked_cedar: { wall: '#B47A46', trim: '#6B4224', roof: '#5C3A24', cloth: '#B83D35', sand: '#DEC08A', glow: '#FF9E2C' },
        redrock_crimson: { wall: '#A85B3C', trim: '#56311E', roof: '#4A3832', cloth: '#D49A3A', sand: '#D8A97C', glow: '#FFB347' },
        dusty_sage: { wall: '#8F9574', trim: '#5A402A', roof: '#4D473D', cloth: '#C6533B', sand: '#D6BE8E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.sunbaked_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = 0.94;
    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.55) * S,
        plinthH: 0.24 * S,
        plinthD: 5.85 * S,
        wallW: footprintWidth * S,
        wallH: 3.45 * S,
        wallD: 3.10 * S,
        wallCenterZ: -0.32 * S,
        boardwalkW: (footprintWidth + 0.34) * S,
        boardwalkH: 0.22 * S,
        boardwalkD: 1.14 * S,
        roofW: (footprintWidth + 0.48) * S,
        roofD: 3.65 * S,
        pitchH: 1.18 * S,
        roofThick: 0.14 * S,
        roofSag: 0.07 * S,
        falseFrontH: 1.38 * S,
        falseFrontD: 0.26 * S,
        porchY: 2.08 * S,
        doorW: 1.24 * S,
        doorH: 1.84 * S,
        doorD: 0.32 * S
    });

    const matSand = makeMat('mat_saloon_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matWoodMain = makeMat('mat_saloon_wood_main', 'wood_natural', { color: pal.wall, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matWoodDark = makeMat('mat_saloon_wood_dark', 'wood_natural', { color: pal.trim, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matRoof = makeMat('mat_saloon_roof', 'primary_surface', { color: pal.roof, roughness: 0.68, metalness: 0.04, microKind: 'roof_tiles' });
    const matCloth = makeMat('mat_saloon_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matCactus = makeMat('mat_saloon_cactus', 'organic_skin', { color: '#4B934A', roughness: 0.46, metalness: 0.02 });
    const matIron = makeMat('mat_saloon_iron', 'metal_hardware', { color: '#363C44', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_saloon_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matWater = makeMat('mat_saloon_water', 'glass_clear', { color: '#5BB8D4', roughness: 0.12, metalness: 0.12 });
    const matGlow = makeMat('mat_saloon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunbaked_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_saloon_wood_main) matByName.mat_saloon_wood_main.color.set(p.wall);
        if (matByName.mat_saloon_wood_dark) matByName.mat_saloon_wood_dark.color.set(p.trim);
        if (matByName.mat_saloon_roof) matByName.mat_saloon_roof.color.set(p.roof);
        if (matByName.mat_saloon_cloth) matByName.mat_saloon_cloth.color.set(p.cloth);
        if (matByName.mat_saloon_sand) matByName.mat_saloon_sand.color.set(p.sand);
        if (matByName.mat_saloon_glow) {
            matByName.mat_saloon_glow.color.set(g);
            setDayEmissive(matByName.mat_saloon_glow, g, 0.22);
            setNightEmissive(matByName.mat_saloon_glow, g, 1.45);
        }
    });

    const wallBaseY = L.plinthH - 0.02 * S;
    const wallTopY = wallBaseY + L.wallH;
    const wallFrontZ = L.wallCenterZ + L.wallD * 0.5;
    const wallBackZ = L.wallCenterZ - L.wallD * 0.5;
    const boardwalkTopY = L.plinthH + L.boardwalkH - 0.02 * S;
    const boardwalkCenterZ = wallFrontZ + L.boardwalkD * 0.5 - 0.04 * S;
    const boardwalkFrontZ = boardwalkCenterZ + L.boardwalkD * 0.5;

    const taperAtY = (y) => 1 - (1 - wallTaper) * clamp((y - wallBaseY) / L.wallH, 0, 1, 0);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - wallTaper), L.wallH);

    // 1. Desert Plinth & Timber Boardwalk
    const plinth = markNamedPart(makeMesh('saloon_desert_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.35), matSand));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const boardwalk = markNamedPart(makeMesh('saloon_boardwalk_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.boardwalkW, L.boardwalkH, L.boardwalkD, 0.03 * S, 2, 2.5)), matWoodDark));
    boardwalk.position.set(0, L.plinthH + L.boardwalkH * 0.5 - 0.02 * S, boardwalkCenterZ);
    animGroup.add(boardwalk);

    const frontStep = makeMesh('saloon_front_step', makeRoundedBox(1.75 * S, 0.11 * S, 0.30 * S, 0.025 * S, 2, 2.5), matWoodDark);
    frontStep.position.set(0, L.plinthH + 0.045 * S, boardwalkFrontZ + 0.15 * S);
    animGroup.add(frontStep);

    // 2. Main Tapered Saloon Body & Timber Framing
    const wallMesh = markNamedPart(makeMesh('saloon_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, wallTaper), matWoodMain));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, L.wallCenterZ);
    animGroup.add(wallMesh);

    const dadoBase = makeMesh('saloon_foundation_dado', makeRoundedBox(L.wallW + 0.08 * S, 0.36 * S, L.wallD + 0.08 * S, 0.04 * S, 2, 2.5), matWoodDark);
    dadoBase.position.set(0, wallBaseY + 0.18 * S, L.wallCenterZ);
    animGroup.add(dadoBase);

    const midBeltY = wallBaseY + L.porchY - 0.06 * S;
    const midBeltTaper = taperAtY(midBeltY);
    const midBelt = makeMesh('saloon_mid_belt_trim', makeRoundedBox(L.wallW * midBeltTaper + 0.12 * S, 0.14 * S, L.wallD * midBeltTaper + 0.12 * S, 0.025 * S, 2, 2.5), matWoodDark);
    midBelt.position.set(0, midBeltY, L.wallCenterZ);
    animGroup.add(midBelt);

    const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.04 * S, 0.20 * S, 0.03 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`saloon_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matWoodDark);
            post.position.set(sx * (L.wallW * 0.485), wallBaseY + L.wallH * 0.5, L.wallCenterZ + sz * (L.wallD * 0.485));
            animGroup.add(post);
        }
    }
    cornerPostGeo.dispose();

    // 3. Flared Roof & Gables
    const roofBaseY = wallTopY - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('saloon_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, L.wallCenterZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('saloon_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.10 * S, 0.18 * S, 0.20 * S, 0.03 * S, 2, 2.5)), matWoodDark);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.04 * S, L.wallCenterZ);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`saloon_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWoodMain);
        gable.position.set(sgn * (L.wallW * 0.45), roofBaseY, L.wallCenterZ);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // 4. Iconic Stepped Wild West False-Front Facade & "SALOON" Sign
    const ffHalfW = L.wallW * 0.505;
    const ffShoulderW = L.wallW * 0.29;
    const ffCrestW = L.wallW * 0.17;
    const ffPts = [
        [-ffHalfW, 0],
        [ffHalfW, 0],
        [ffHalfW, L.falseFrontH * 0.62],
        [ffShoulderW, L.falseFrontH * 0.62],
        [ffShoulderW - 0.08 * S, L.falseFrontH * 0.84],
        [ffCrestW, L.falseFrontH * 0.96],
        [0, L.falseFrontH],
        [-ffCrestW, L.falseFrontH * 0.96],
        [-(ffShoulderW - 0.08 * S), L.falseFrontH * 0.84],
        [-ffShoulderW, L.falseFrontH * 0.62],
        [-ffHalfW, L.falseFrontH * 0.62]
    ];
    const falseFrontZ = L.wallCenterZ + L.wallD * 0.5 * wallTaper + 0.03 * S;
    const falseFront = markNamedPart(makeMesh('saloon_false_front', makeBeveledExtrude(ffPts, L.falseFrontD, 0.028 * S, { axis: 'z', cornerRadius: 0.03 * S }), matWoodMain));
    falseFront.position.set(0, wallTopY - 0.14 * S, falseFrontZ);
    animGroup.add(falseFront);

    const ffBaseTrim = makeMesh('saloon_false_front_base_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.22 * S, 0.14 * S, L.falseFrontD + 0.12 * S, 0.025 * S, 2, 2.5)), matWoodDark);
    ffBaseTrim.position.set(0, wallTopY - 0.10 * S, falseFrontZ + 0.02 * S);
    animGroup.add(ffBaseTrim);

    const ffUpperTrim = makeMesh('saloon_false_front_cornice', bakeConvexEdgeHighlight(makeRoundedBox(ffShoulderW * 2.08, 0.12 * S, L.falseFrontD + 0.14 * S, 0.025 * S, 2, 2.5)), matWoodDark);
    ffUpperTrim.position.set(0, wallTopY - 0.14 * S + L.falseFrontH * 0.64, falseFrontZ + 0.02 * S);
    animGroup.add(ffUpperTrim);

    const signW = L.wallW * 0.68;
    const signH = 0.64 * S;
    const signBoard = markNamedPart(makeMesh('saloon_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.10 * S, 0.025 * S, 2, 2.5)), matWoodDark));
    signBoard.position.set(0, wallTopY + 0.24 * S, falseFrontZ + L.falseFrontD * 0.5 + 0.04 * S);
    animGroup.add(signBoard);

    const signDecalMat = makeCanvasDecal('mat_saloon_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3C2214';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = '#F7DF9C';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = '#FCE8B2';
        ctx2d.font = 'bold 104px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SALOON', w * 0.5, h * 0.46, w * 0.80);
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.font = 'bold 30px Georgia, serif';
        ctx2d.fillText('★  EST. 1878  ★', w * 0.5, h * 0.78, w * 0.64);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('saloon_sign_decal', signBoard, signDecalMat, [signW * 0.92, signH * 0.86], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    const rCrest = 0.26 * S;
    const crestGeo = makeLatheProfile([[0, -0.04 * S], [rCrest, -0.04 * S], [rCrest, 0.04 * S], [rCrest * 0.88, 0.05 * S], [0, 0.05 * S]], 18);
    crestGeo.rotateX(Math.PI * 0.5);
    const crestPlaque = makeMesh('saloon_crest_medallion', crestGeo, matBrass);
    crestPlaque.position.set(0, wallTopY - 0.14 * S + L.falseFrontH * 0.82, falseFrontZ + L.falseFrontD * 0.5 + 0.03 * S);
    animGroup.add(crestPlaque);

    const crestDecalMat = makeCanvasDecal('mat_saloon_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.trim, primaryColor: '#E8B84A', accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('saloon_crest_decal', crestPlaque, crestDecalMat, [rCrest * 1.72, rCrest * 1.72], { face: '+z', shape: 'circle', surfaceOffset: 0.007 * S, parent: animGroup });

    // 5. Recessed Entrance Vestibule & Articulated Swinging Batwing Doors
    const doorBaseY = boardwalkTopY;
    const doorCenterY = doorBaseY + L.doorH * 0.5;
    const doorFrameZ = L.wallCenterZ + L.wallD * 0.5 * taperAtY(doorCenterY) + 0.09 * S;
    const doorFrame = markNamedPart(makeMesh('saloon_entrance_vestibule', makeRecessedPanel(L.doorW, L.doorH, L.doorD, 0.11 * S, 0.24 * S, 0.02 * S), matWoodDark));
    doorFrame.position.set(0, doorCenterY, doorFrameZ);
    animGroup.add(doorFrame);

    const vestibuleGlow = makeMesh('saloon_vestibule_interior', makeRoundedBox(L.doorW - 0.26 * S, L.doorH - 0.24 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    vestibuleGlow.position.set(0, doorCenterY, doorFrameZ - 0.05 * S);
    vestibuleGlow.userData.aoOccluder = false;
    animGroup.add(vestibuleGlow);

    const leafW = (L.doorW - 0.28 * S) * 0.48;
    const leafH = L.doorH * 0.56;
    const leafCenterY = doorBaseY + L.doorH * 0.48;
    const leafZ = doorFrameZ + L.doorD * 0.5 - 0.05 * S;
    for (const sgn of [-1, 1]) {
        const sideTag = sgn < 0 ? 'l' : 'r';
        const hingeX = sgn * (L.doorW * 0.5 - 0.12 * S);
        const doorPivot = mountPivotAtLocal(`door_${sideTag}_pivot`, animGroup, [hingeX, leafCenterY, leafZ], {
            role: 'saloon_batwing_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-85, 85] }
        });
        const doorOffset = makeOffsetGroup(doorPivot, `door_${sideTag}_offset`, { rot: [0, sgn * 0.18, 0] });
        const dirIn = -sgn;
        const leafPts = [
            [0, -leafH * 0.5],
            [dirIn * leafW, -leafH * 0.5],
            [dirIn * leafW, leafH * 0.34],
            [dirIn * leafW * 0.65, leafH * 0.46],
            [dirIn * leafW * 0.25, leafH * 0.50],
            [0, leafH * 0.50]
        ];
        const leafGeo = makeBeveledExtrude(leafPts, 0.05 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.015 * S });
        const leafMesh = markNamedPart(makeMesh(`saloon_batwing_${sideTag}`, leafGeo, matWoodMain));
        doorOffset.add(leafMesh);
        for (const hy of [-leafH * 0.28, leafH * 0.28]) {
            const hingeStrap = makeMesh(`saloon_door_hinge_${sideTag}_${hy > 0 ? 't' : 'b'}`, makeRoundedBox(0.14 * S, 0.055 * S, 0.072 * S, 0.01 * S, 1, 2.5), matBrass);
            hingeStrap.position.set(dirIn * 0.07 * S, hy, 0);
            doorOffset.add(hingeStrap);
        }
    }

    // 6. Front Porch Canopy, Columns & Knee Braces
    const porchRoof = markNamedPart(makeMesh('saloon_porch_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.boardwalkW + 0.10 * S, 0.12 * S, L.boardwalkD + 0.18 * S, 0.03 * S, 2, 2.45)), matRoof));
    porchRoof.position.set(0, wallBaseY + L.porchY + 0.06 * S, boardwalkCenterZ + 0.04 * S);
    porchRoof.rotation.x = 0.11;
    animGroup.add(porchRoof);

    const porchFascia = makeMesh('saloon_porch_fascia', makeRoundedBox(L.boardwalkW + 0.14 * S, 0.14 * S, 0.08 * S, 0.02 * S, 1, 2.5), matCloth);
    porchFascia.position.set(0, wallBaseY + L.porchY - 0.02 * S, boardwalkFrontZ + 0.11 * S);
    animGroup.add(porchFascia);

    const postXList = [-(L.boardwalkW * 0.45), -0.92 * S, 0.92 * S, L.boardwalkW * 0.45];
    const postH = (wallBaseY + L.porchY) - boardwalkTopY;
    const postZ = boardwalkFrontZ - 0.12 * S;
    const pShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, postH, 0.13 * S, 0.025 * S, 1, 2.5));
    const pBaseGeo = makeRoundedBox(0.19 * S, 0.14 * S, 0.19 * S, 0.025 * S, 1, 2.5);
    postXList.forEach((px, idx) => {
        const col = makeMesh(`saloon_porch_post_${idx + 1}`, pShaftGeo, matWoodDark);
        col.position.set(px, boardwalkTopY + postH * 0.5, postZ);
        const colBase = makeMesh(`saloon_porch_post_base_${idx + 1}`, pBaseGeo, matWoodDark);
        colBase.position.set(px, boardwalkTopY + 0.07 * S, postZ);
        animGroup.add(col, colBase);
        makeStrutBetween(`saloon_porch_brace_${idx + 1}`, [px, boardwalkTopY + postH - 0.34 * S, postZ], [px, boardwalkTopY + postH - 0.04 * S, postZ - 0.32 * S], 0.032 * S, matWoodDark, { parent: animGroup, embed: 0.025 * S });
    });
    pShaftGeo.dispose(); pBaseGeo.dispose();

    // 7. Windows (Front Ground, Front Upper, Left/Right Flanks & Rear Facade)
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.92 * S, 0.16 * S, 0.075 * S, 0.09 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.58 * S, 0.74 * S, 0.036 * S, 0.008 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.88 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const winBarGeo = makeRoundedBox(0.56 * S, 0.045 * S, 0.05 * S, 0.008 * S, 1, 2.5);

    const gWinY = boardwalkTopY + 1.06 * S;
    const uWinY = wallBaseY + L.porchY + 0.74 * S;
    const gTaper = taperAtY(gWinY);
    const uTaper = taperAtY(uWinY);
    const frontWinX = L.wallW * 0.33;

    const windowSpecs = [
        [1, -frontWinX, gWinY, L.wallCenterZ + L.wallD * 0.5 * gTaper + 0.02 * S, 0, -slopeZ],
        [2, frontWinX, gWinY, L.wallCenterZ + L.wallD * 0.5 * gTaper + 0.02 * S, 0, -slopeZ],
        [3, -frontWinX, uWinY, L.wallCenterZ + L.wallD * 0.5 * uTaper + 0.02 * S, 0, -slopeZ],
        [4, 0, uWinY, L.wallCenterZ + L.wallD * 0.5 * uTaper + 0.02 * S, 0, -slopeZ],
        [5, frontWinX, uWinY, L.wallCenterZ + L.wallD * 0.5 * uTaper + 0.02 * S, 0, -slopeZ],
        [6, L.wallW * 0.5 * gTaper + 0.02 * S, gWinY, L.wallCenterZ + 0.15 * S, Math.PI * 0.5, -slopeX],
        [7, L.wallW * 0.5 * uTaper + 0.02 * S, uWinY, L.wallCenterZ + 0.15 * S, Math.PI * 0.5, -slopeX],
        [8, -(L.wallW * 0.5 * gTaper + 0.02 * S), gWinY, L.wallCenterZ + 0.15 * S, -Math.PI * 0.5, -slopeX],
        [9, -(L.wallW * 0.5 * uTaper + 0.02 * S), uWinY, L.wallCenterZ + 0.15 * S, -Math.PI * 0.5, -slopeX],
        [10, -frontWinX * 0.55, uWinY, L.wallCenterZ - L.wallD * 0.5 * uTaper - 0.02 * S, Math.PI, -slopeZ],
        [11, frontWinX * 0.55, uWinY, L.wallCenterZ - L.wallD * 0.5 * uTaper - 0.02 * S, Math.PI, -slopeZ]
    ];

    for (const [wi, wx, wy, wz, ry, tilt] of windowSpecs) {
        const wf = makeMesh(`saloon_win_frame_${wi}`, winFrameGeo, matWoodDark);
        wf.position.set(wx, wy, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`saloon_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.018 * S, wy, wz + Math.cos(ry) * 0.018 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const wb = makeMesh(`saloon_win_mullion_${wi}`, winBarGeo, matWoodDark);
        wb.position.set(wx + Math.sin(ry) * 0.048 * S, wy, wz + Math.cos(ry) * 0.048 * S);
        wb.rotation.set(0, ry, 0);
        wb.rotateX(tilt);
        const ws = makeMesh(`saloon_win_sill_${wi}`, winSillGeo, matWoodDark);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, wy - 0.46 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, wb, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winSillGeo.dispose(); winBarGeo.dispose();

    // 8. Back-3/4 Rear Supply Door, Awning & Crates
    const rearDoorY = wallBaseY + 0.88 * S;
    const rearDoorZ = L.wallCenterZ - L.wallD * 0.5 * taperAtY(rearDoorY) - 0.03 * S;
    const rearDoor = makeMesh('saloon_rear_door', makeRecessedPanel(0.92 * S, 1.66 * S, 0.20 * S, 0.09 * S, 0.12 * S, 0.018 * S), matWoodDark);
    rearDoor.position.set(0.45 * S, rearDoorY, rearDoorZ);
    rearDoor.rotation.y = Math.PI;
    const rearHood = makeMesh('saloon_rear_door_hood', makeRoundedBox(1.24 * S, 0.10 * S, 0.52 * S, 0.025 * S, 2, 2.5), matRoof);
    rearHood.position.set(0.45 * S, wallBaseY + 1.80 * S, rearDoorZ - 0.22 * S);
    rearHood.rotation.x = -0.22;
    const rearCrate = makeMesh('saloon_rear_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.54 * S, 0.54 * S, 0.03 * S, 2, 2.5)), matWoodMain);
    rearCrate.position.set(-0.92 * S, L.plinthH + 0.26 * S, wallBackZ - 0.34 * S);
    rearCrate.rotation.y = 0.14;
    animGroup.add(rearDoor, rearHood, rearCrate);

    // 9. Structure Knob: 2nd-Floor Balcony, Stovepipe Chimney & Frontier Diorama Props
    if (hasBalconyAndProps) {
        const balcY = wallBaseY + L.porchY + 0.12 * S;
        const balcH = 0.68 * S;
        const balcFrontZ = boardwalkFrontZ - 0.12 * S;
        const balcHalfW = L.boardwalkW * 0.45;
        const balcTopRail = makeMesh('saloon_balcony_top_rail', makeRoundedBox(balcHalfW * 2 + 0.10 * S, 0.08 * S, 0.09 * S, 0.02 * S, 1, 2.5), matWoodDark);
        balcTopRail.position.set(0, balcY + balcH, balcFrontZ);
        const balcBotRail = makeMesh('saloon_balcony_bot_rail', makeRoundedBox(balcHalfW * 2 - 0.12 * S, 0.06 * S, 0.07 * S, 0.015 * S, 1, 2.5), matWoodDark);
        balcBotRail.position.set(0, balcY + 0.10 * S, balcFrontZ);
        animGroup.add(balcTopRail, balcBotRail);

        const balusterGeo = makeRoundedBox(0.065 * S, balcH - 0.04 * S, 0.065 * S, 0.012 * S, 1, 2.5);
        const balCount = 9;
        for (let b = 0; b < balCount; b++) {
            const bx = -balcHalfW + (b / (balCount - 1)) * balcHalfW * 2;
            const bal = makeMesh(`saloon_baluster_f_${b + 1}`, balusterGeo, matWoodDark);
            bal.position.set(bx, balcY + balcH * 0.5, balcFrontZ);
            animGroup.add(bal);
        }
        for (const sgn of [-1, 1]) {
            const sideRailLen = balcFrontZ - wallFrontZ;
            const sideTop = makeMesh(`saloon_balcony_side_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.075 * S, sideRailLen, 0.018 * S, 1, 2.5), matWoodDark);
            sideTop.position.set(sgn * balcHalfW, balcY + balcH - 0.01 * S, wallFrontZ + sideRailLen * 0.5);
            const sidePost = makeMesh(`saloon_balcony_side_bal_${sgn > 0 ? 'l' : 'r'}`, balusterGeo, matWoodDark);
            sidePost.position.set(sgn * balcHalfW, balcY + balcH * 0.5, wallFrontZ + sideRailLen * 0.5);
            animGroup.add(sideTop, sidePost);
        }
        balusterGeo.dispose();

        // Asymmetric Cast-Iron Stovepipe Chimney
        const chimX = L.wallW * 0.34;
        const chimZ = L.wallCenterZ - L.wallD * 0.22;
        const rPipe = 0.14 * S;
        const pipeH = 1.85 * S;
        const pipeBaseY = roofBaseY + 0.42 * S;
        const pipeGeo = makeLatheProfile([
            [0, 0], [rPipe * 1.45, 0], [rPipe * 1.35, 0.14 * S], [rPipe, 0.18 * S],
            [rPipe, pipeH - 0.16 * S], [rPipe * 1.25, pipeH - 0.12 * S], [rPipe * 1.25, pipeH], [0, pipeH]
        ], 14);
        const chimney = markNamedPart(makeMesh('saloon_stovepipe_chimney', pipeGeo, matIron));
        chimney.position.set(chimX, pipeBaseY, chimZ);
        const capGeo = makeLatheProfile([[0, 0], [rPipe * 1.85, 0], [rPipe * 0.4, 0.22 * S], [0, 0.24 * S]], 14);
        const chimCap = makeMesh('saloon_chimney_raincap', capGeo, matIron);
        chimCap.position.set(chimX, pipeBaseY + pipeH + 0.12 * S, chimZ);
        animGroup.add(chimney, chimCap);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`chimney_cap_strut_${sgn > 0 ? 'l' : 'r'}`, [chimX + sgn * rPipe * 0.85, pipeBaseY + pipeH - 0.02 * S, chimZ], [chimX + sgn * rPipe * 0.85, pipeBaseY + pipeH + 0.16 * S, chimZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }

        // Oak Whiskey Barrel on Left Boardwalk
        const rBarrel = 0.24 * S;
        const barrelH = 0.66 * S;
        const barrelX = L.wallW * 0.36;
        const barrelZ = boardwalkCenterZ + 0.06 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [rBarrel * 0.82, 0], [rBarrel, barrelH * 0.30], [rBarrel * 1.04, barrelH * 0.50],
            [rBarrel, barrelH * 0.70], [rBarrel * 0.82, barrelH], [0, barrelH]
        ], 14);
        const barrel = markNamedPart(makeMesh('saloon_whiskey_barrel', barrelGeo, matWoodMain));
        barrel.position.set(barrelX, boardwalkTopY - 0.01 * S, barrelZ);
        animGroup.add(barrel);
        for (const [hi, hy, hr] of [[1, barrelH * 0.24, rBarrel * 1.01], [2, barrelH * 0.76, rBarrel * 1.01]]) {
            const hoopGeo = makeLatheProfile([[0, -0.025 * S], [hr, -0.025 * S], [hr, 0.025 * S], [0, 0.025 * S]], 14);
            const hoop = makeMesh(`saloon_barrel_hoop_${hi}`, hoopGeo, matIron);
            hoop.position.set(barrelX, boardwalkTopY + hy, barrelZ);
            animGroup.add(hoop);
        }

        // Hitching Post Rail on Front-Right Plinth (clamped inside plinth)
        const hitchZ = boardwalkFrontZ + 0.26 * S;
        const hitchX1 = -(L.wallW * 0.28);
        const hitchX2 = -(L.wallW * 0.46);
        const hitchH = 0.86 * S;
        const hitchPostGeo = makeRoundedBox(0.11 * S, hitchH, 0.11 * S, 0.02 * S, 1, 2.5);
        for (const [hi, hx] of [[1, hitchX1], [2, hitchX2]]) {
            const hp = makeMesh(`saloon_hitching_post_${hi}`, hitchPostGeo, matWoodDark);
            hp.position.set(hx, L.plinthH + hitchH * 0.5 - 0.02 * S, hitchZ);
            animGroup.add(hp);
        }
        hitchPostGeo.dispose();
        makeStrutBetween('saloon_hitching_rail', [hitchX1, L.plinthH + hitchH - 0.12 * S, hitchZ], [hitchX2, L.plinthH + hitchH - 0.12 * S, hitchZ], 0.042 * S, matWoodDark, { parent: animGroup, embed: 0.04 * S });

        // Vinyl Saguaro Cactus on Front-Left Plinth (clamped inside plinth)
        const cacX = L.wallW * 0.46;
        const cacZ = boardwalkFrontZ + 0.16 * S;
        const rCactus = 0.12 * S;
        const cacTrunk = markNamedPart(makeMesh('saloon_cactus_trunk', makeTaperedTube([[0, 0, 0], [0, 0.52 * S, 0], [0, 1.08 * S, 0]], [rCactus * 1.05, rCactus, rCactus * 0.85], 10, 10), matCactus));
        cacTrunk.position.set(cacX, L.plinthH - 0.02 * S, cacZ);
        const cacArmL = makeMesh('saloon_cactus_arm_l', makeTaperedTube([[0, 0.46 * S, 0], [0.22 * S, 0.50 * S, 0.02 * S], [0.24 * S, 0.84 * S, 0.02 * S]], [rCactus * 0.72, rCactus * 0.68, rCactus * 0.58], 8, 8), matCactus);
        cacArmL.position.set(cacX, L.plinthH - 0.02 * S, cacZ);
        const cacArmR = makeMesh('saloon_cactus_arm_r', makeTaperedTube([[0, 0.60 * S, 0], [-0.20 * S, 0.64 * S, -0.02 * S], [-0.22 * S, 0.94 * S, -0.02 * S]], [rCactus * 0.66, rCactus * 0.62, rCactus * 0.52], 8, 8), matCactus);
        cacArmR.position.set(cacX, L.plinthH - 0.02 * S, cacZ);
        animGroup.add(cacTrunk, cacArmL, cacArmR);

        // Hanging Brass Porch Lantern
        const lantX = 0.92 * S;
        const lantZ = postZ + 0.18 * S;
        const lantTopY = wallBaseY + L.porchY - 0.10 * S;
        makeStrutBetween('saloon_lantern_bracket', [lantX, lantTopY, postZ], [lantX, lantTopY, lantZ + 0.04 * S], 0.018 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('saloon_lantern_chain', [lantX, lantTopY, lantZ], [lantX, lantTopY - 0.16 * S, lantZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        const rLantern = 0.095 * S;
        const lantBody = makeMesh('saloon_lantern_glass', makeLatheProfile([[0, -0.11 * S], [rLantern * 0.75, -0.11 * S], [rLantern, 0], [rLantern * 0.80, 0.10 * S], [0, 0.10 * S]], 10), matGlow, false);
        lantBody.position.set(lantX, lantTopY - 0.26 * S, lantZ);
        const lantCap = makeMesh('saloon_lantern_cap', makeLatheProfile([[0, 0], [rLantern * 1.25, 0], [rLantern * 0.5, 0.08 * S], [0, 0.10 * S]], 10), matBrass);
        lantCap.position.set(lantX, lantTopY - 0.16 * S, lantZ);
        animGroup.add(lantBody, lantCap);

        // Side Wooden Horse Water Trough on -X Flank
        const troughX = -(L.wallW * 0.5 + 0.34 * S);
        const troughZ = L.wallCenterZ + 0.10 * S;
        const trough = makeMesh('saloon_water_trough', makeRecessedPanel(0.46 * S, 0.42 * S, 1.22 * S, 0.06 * S, 0.24 * S, 0.015 * S, { upAxis: '+y' }), matWoodDark);
        trough.position.set(troughX, L.plinthH + 0.19 * S, troughZ);
        const troughWater = makeMesh('saloon_trough_water', makeRoundedBox(0.32 * S, 0.05 * S, 1.06 * S, 0.01 * S, 1, 2.5), matWater, false);
        troughWater.position.set(troughX, L.plinthH + 0.32 * S, troughZ);
        animGroup.add(trough, troughWater);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, boardwalkTopY, boardwalkFrontZ + 0.25 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.16 * S, L.wallCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-0.92 * S, boardwalkTopY + postH * 0.72, postZ + 0.08 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(wallMesh, { name: 'col_saloon_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(plinth, { name: 'col_saloon_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(roofMesh, { name: 'col_saloon_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}