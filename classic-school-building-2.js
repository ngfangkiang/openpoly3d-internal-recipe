// Asset: classic_school_building | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Vinyl Chibi Miniature Schoolhouse
// Primary: tapered brick/plaster hall + flared roof + portico | Secondary: clock cupola, windows, quoins | Tertiary: flagpole, notice board, 512px decals

export const meta = {
    id: 'classic_school_building',
    name: 'Classic School Building',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'school', 'campus', 'education', 'architecture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_brick_slate', options: ['red_brick_slate', 'cream_terracotta', 'sage_academy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        floors: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasClockTower: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Red Brick Academy',
            values: { colorway: 'red_brick_slate', accentColor: '', footprintWidth: 5.6, floors: 2, hasClockTower: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Village Schoolhouse',
            values: { colorway: 'cream_terracotta', accentColor: '', footprintWidth: 4.8, floors: 1, hasClockTower: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Campus Hall',
            values: { colorway: 'red_brick_slate', accentColor: '', footprintWidth: 6.4, floors: 2, hasClockTower: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Evening Study Hall',
            values: { colorway: 'sage_academy', accentColor: '#FF9E2C', footprintWidth: 5.6, floors: 2, hasClockTower: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Belfry Pavilion School',
            values: { colorway: 'cream_terracotta', accentColor: '#FFBE42', footprintWidth: 6.0, floors: 1, hasClockTower: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['school_desk_chair_set', 'campus_chalkboard_easel', 'school_bus_minivan', 'campus_courtyard_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeSubdividedSheet,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        placeOnPlinth, registerStyleUpdater, markNamedPart, addSocket, addCollider,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_brick_slate', 'cream_terracotta', 'sage_academy'], 'red_brick_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.8, 6.4, 5.6);
    const floors = clampInt(options.floors, 1, 2, 2);
    const hasClockTower = options.hasClockTower !== undefined ? Boolean(options.hasClockTower) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, floors, hasClockTower, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        red_brick_slate: {
            wall: '#B55242', trim: '#F1E8DA', stone: '#7C848F', roof: '#3B4D63',
            wood: '#6E4726', flag: '#2F6FD6', glow: '#FF9E2C'
        },
        cream_terracotta: {
            wall: '#EFE4D0', trim: '#FFF8EC', stone: '#868077', roof: '#B8543B',
            wood: '#7A4F2B', flag: '#C93B4B', glow: '#FFBE42'
        },
        sage_academy: {
            wall: '#D8DFD2', trim: '#F4F1E8', stone: '#6E7775', roof: '#2E5B4C',
            wood: '#5E3D22', flag: '#D4A24C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_brick_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallHVal = floors === 2 ? 3.85 : 2.35;
    const L = strictLayout({
        S,
        floors,
        hasClockTower: hasClockTower ? 1 : 0,
        plinthW: (footprintWidth + 1.45) * S,
        plinthH: 0.28 * S,
        plinthD: 5.55 * S,
        wallW: footprintWidth * S,
        wallH: wallHVal * S,
        wallD: 3.65 * S,
        wallTaper: 0.94,
        roofW: (footprintWidth + 0.82) * S,
        roofD: 4.45 * S,
        pitchH: 1.72 * S,
        roofThick: 0.16 * S,
        roofSag: 0.08 * S,
        porticoW: 1.95 * S,
        porticoD: 1.05 * S,
        porticoH: 2.15 * S,
        towerW: 1.24 * S,
        towerH: 1.62 * S,
        cupolaH: 0.92 * S
    });

    const matWall = makeMat('mat_school_wall', 'primary_surface', { color: pal.wall, roughness: 0.84, metalness: 0.02, microKind: 'stone' });
    const matTrim = makeMat('mat_school_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.02 });
    const matStone = makeMat('mat_school_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRoof = makeMat('mat_school_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matWood = makeMat('mat_school_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matBrass = makeMat('mat_school_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_school_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matGrass = makeMat('mat_school_grass', 'primary_surface', { color: '#56A846', roughness: 0.85, metalness: 0.02 });
    const matFlag = makeMat('mat_school_flag', 'cloth_accent', { color: pal.flag, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_school_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_brick_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_school_wall) matByName.mat_school_wall.color.set(p.wall);
        if (matByName.mat_school_trim) matByName.mat_school_trim.color.set(p.trim);
        if (matByName.mat_school_stone) matByName.mat_school_stone.color.set(p.stone);
        if (matByName.mat_school_roof) matByName.mat_school_roof.color.set(p.roof);
        if (matByName.mat_school_wood) matByName.mat_school_wood.color.set(p.wood);
        if (matByName.mat_school_flag) matByName.mat_school_flag.color.set(p.flag);
        if (matByName.mat_school_window_glow) {
            matByName.mat_school_window_glow.color.set(g);
            setDayEmissive(matByName.mat_school_window_glow, g, 0.22);
            setNightEmissive(matByName.mat_school_window_glow, g, 1.48);
        }
    });

    const plinth = markNamedPart(makeMesh('school_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const lawnPad = makeMesh('school_lawn_pad', makeRoundedBox(L.plinthW - 0.18 * S, 0.06 * S, L.plinthD - 0.18 * S, 0.04 * S, 2, 2.45), matGrass);
    lawnPad.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(lawnPad);

    const groundY = L.plinthH + 0.05 * S;
    const wallBaseY = groundY - 0.03 * S;

    const walkway = makeMesh('school_walkway', makeRoundedBox(1.56 * S, 0.05 * S, 1.05 * S, 0.02 * S, 1, 2.5), matStone);
    walkway.position.set(0, groundY + 0.015 * S, L.wallD * 0.5 + 1.18 * S);
    animGroup.add(walkway);

    const wallMesh = markNamedPart(makeMesh('school_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.08 * S, 2, 2.45, L.wallTaper), matWall));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDado = markNamedPart(makeMesh('school_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, 0.56 * S, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone));
    stoneDado.position.set(0, wallBaseY + 0.28 * S, 0);
    animGroup.add(stoneDado);

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH - 0.08 * S, 0.24 * S, 0.04 * S, 1, 2.55, L.wallTaper));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const q = makeMesh(`school_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matTrim);
            q.position.set(sx * (L.wallW * 0.485), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.485));
            animGroup.add(q);
        }
    }
    quoinGeo.dispose();

    if (floors === 2) {
        const midTaper = 1 - (1 - L.wallTaper) * 0.52;
        const floorCornice = makeMesh(
            'school_floor_cornice',
            makeRoundedBox(L.wallW * midTaper + 0.16 * S, 0.14 * S, L.wallD * midTaper + 0.16 * S, 0.03 * S, 2, 2.5),
            matTrim
        );
        floorCornice.position.set(0, wallBaseY + L.wallH * 0.52, 0);
        animGroup.add(floorCornice);
    }

    const eavesCornice = makeMesh(
        'school_eaves_cornice',
        makeRoundedBox(L.wallW * L.wallTaper + 0.24 * S, 0.18 * S, L.wallD * L.wallTaper + 0.24 * S, 0.04 * S, 2, 2.5),
        matTrim
    );
    eavesCornice.position.set(0, wallBaseY + L.wallH - 0.08 * S, 0);
    animGroup.add(eavesCornice);

    const roofBaseY = wallBaseY + L.wallH - 0.05 * S;
    const roofMesh = markNamedPart(makeMesh('school_main_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('school_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.10 * S, 0.18 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTrim);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * L.wallTaper * 0.48;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * L.wallTaper * 0.48, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`school_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWall);
        g.position.set(sgn * (L.wallW * L.wallTaper * 0.46), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const porchLanding = markNamedPart(makeMesh('school_porch_landing', makeRoundedBox(L.porticoW + 0.18 * S, 0.22 * S, L.porticoD + 0.14 * S, 0.04 * S, 2, 2.5), matStone));
    porchLanding.position.set(0, groundY + 0.10 * S, L.wallD * 0.5 + L.porticoD * 0.42);
    animGroup.add(porchLanding);

    const step1 = makeMesh('school_step_1', makeRoundedBox(1.56 * S, 0.11 * S, 0.34 * S, 0.02 * S, 1, 2.5), matStone);
    step1.position.set(0, groundY + 0.055 * S, L.wallD * 0.5 + L.porticoD + 0.10 * S);
    const step2 = makeMesh('school_step_2', makeRoundedBox(1.48 * S, 0.11 * S, 0.24 * S, 0.02 * S, 1, 2.5), matStone);
    step2.position.set(0, groundY + 0.155 * S, L.wallD * 0.5 + L.porticoD - 0.14 * S);
    animGroup.add(step1, step2);

    const doorFrame = markNamedPart(makeMesh('school_entry_door', makeRecessedPanel(1.36 * S, 1.82 * S, 0.26 * S, 0.11 * S, 0.18 * S, 0.022 * S), matWood));
    doorFrame.position.set(0, groundY + 0.20 * S + 0.90 * S, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(doorFrame);

    const doorMullion = makeMesh('school_door_mullion', makeRoundedBox(0.08 * S, 1.62 * S, 0.08 * S, 0.015 * S, 1, 2.5), matTrim);
    doorMullion.position.set(0, groundY + 1.10 * S, L.wallD * 0.5 + 0.08 * S);
    animGroup.add(doorMullion);

    const handleGeo = makeRoundedBox(0.04 * S, 0.18 * S, 0.06 * S, 0.01 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const hMesh = makeMesh(`school_door_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matBrass);
        hMesh.position.set(sgn * 0.11 * S, groundY + 1.02 * S, L.wallD * 0.5 + 0.09 * S);
        animGroup.add(hMesh);
    }
    handleGeo.dispose();

    const porticoEntablature = markNamedPart(makeMesh('school_portico_frieze', makeRoundedBox(L.porticoW + 0.16 * S, 0.34 * S, L.porticoD + 0.16 * S, 0.04 * S, 2, 2.5), matTrim));
    porticoEntablature.position.set(0, groundY + L.porticoH, L.wallD * 0.5 + L.porticoD * 0.42);
    animGroup.add(porticoEntablature);

    const pedW = (L.porticoW + 0.26 * S) * 0.5;
    const pedH = 0.58 * S;
    const pedGeo = makeBeveledExtrude([[-pedW, 0], [0, pedH], [pedW, 0]], L.porticoD + 0.22 * S, 0.03 * S, { cornerRadius: 0.02 * S });
    const porticoPediment = markNamedPart(makeMesh('school_portico_pediment', pedGeo, matRoof));
    porticoPediment.position.set(0, groundY + L.porticoH + 0.15 * S, L.wallD * 0.5 + L.porticoD * 0.42);
    animGroup.add(porticoPediment);
    pedGeo.dispose();

    const colH = L.porticoH - 0.32 * S;
    const rCol = 0.11 * S;
    const colGeo = makeLatheProfile([
        [0, 0], [rCol * 1.35, 0], [rCol * 1.35, 0.10 * S], [rCol * 1.05, 0.16 * S],
        [rCol * 0.88, colH - 0.14 * S], [rCol * 1.32, colH - 0.08 * S], [rCol * 1.32, colH], [0, colH]
    ], 12);
    for (const sgn of [-1, 1]) {
        const col = makeMesh(`school_portico_col_${sgn > 0 ? 'l' : 'r'}`, colGeo, matTrim);
        col.position.set(sgn * (L.porticoW * 0.42), groundY + 0.19 * S, L.wallD * 0.5 + L.porticoD * 0.80);
        animGroup.add(col);
    }
    colGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_school_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B3442';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ACADEMY', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.16, transparent: false });
    mountSurfaceDecal('school_portico_sign', porticoEntablature, matSignDecal, [1.38 * S, 0.24 * S], {
        face: '+z', surfaceOffset: 0.012 * S, parent: animGroup
    });

    const lanternFrameGeo = makeRoundedBox(0.16 * S, 0.24 * S, 0.16 * S, 0.025 * S, 1, 2.5);
    const lanternGlassGeo = new THREE.SphereGeometry(0.065 * S, 8, 6);
    for (const sgn of [-1, 1]) {
        const lx = sgn * 0.84 * S;
        const ly = groundY + 1.56 * S;
        const lz = L.wallD * 0.5 + 0.14 * S;
        const lf = makeMesh(`school_lantern_cap_${sgn > 0 ? 'l' : 'r'}`, lanternFrameGeo, matIron);
        lf.position.set(lx, ly + 0.08 * S, lz);
        const lg = makeMesh(`school_lantern_glow_${sgn > 0 ? 'l' : 'r'}`, lanternGlassGeo, matGlow, false);
        lg.position.set(lx, ly - 0.02 * S, lz);
        animGroup.add(lf, lg);
    }
    lanternFrameGeo.dispose();
    lanternGlassGeo.dispose();

    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.96 * S, 0.16 * S, 0.08 * S, 0.09 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.76 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.96 * S, 0.09 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const winBarHGeo = makeRoundedBox(0.66 * S, 0.045 * S, 0.04 * S, 0.008 * S, 1, 2.5);

    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const bayX = L.wallW * 0.31;
    const sideZ = L.wallD * 0.24;
    const floorYs = floors === 2 ? [wallBaseY + 1.24 * S, wallBaseY + 2.86 * S] : [wallBaseY + 1.32 * S];

    let winIdx = 0;
    for (let fi = 0; fi < floorYs.length; fi++) {
        const wy = floorYs[fi];
        const taperAtY = 1 - (1 - L.wallTaper) * ((wy - wallBaseY) / L.wallH);
        const zFace = L.wallD * 0.5 * taperAtY + 0.02 * S;
        const xFace = L.wallW * 0.5 * taperAtY + 0.02 * S;

        const placements = [
            [-bayX, zFace, 0, -slopeZ],
            [bayX, zFace, 0, -slopeZ],
            [-bayX, -zFace, Math.PI, -slopeZ],
            [bayX, -zFace, Math.PI, -slopeZ],
            [xFace, -sideZ, Math.PI * 0.5, -slopeX],
            [xFace, sideZ, Math.PI * 0.5, -slopeX],
            [-xFace, -sideZ, -Math.PI * 0.5, -slopeX],
            [-xFace, sideZ, -Math.PI * 0.5, -slopeX]
        ];
        if (fi === 1) {
            placements.push([0, zFace, 0, -slopeZ]);
            placements.push([0, -zFace, Math.PI, -slopeZ]);
        }

        for (const [wx, wz, ry, tilt] of placements) {
            winIdx += 1;
            const sinR = Math.sin(ry);
            const cosR = Math.cos(ry);
            const wf = makeMesh(`school_win_frame_${winIdx}`, winFrameGeo, matTrim);
            wf.position.set(wx, wy, wz);
            wf.rotation.set(0, ry, 0);
            wf.rotateX(tilt);

            const wg = makeMesh(`school_win_glass_${winIdx}`, winGlassGeo, matGlow, false);
            wg.position.set(wx + sinR * 0.015 * S, wy, wz + cosR * 0.015 * S);
            wg.rotation.set(0, ry, 0);
            wg.rotateX(tilt);

            const wb = makeMesh(`school_win_bar_${winIdx}`, winBarHGeo, matTrim);
            wb.position.set(wx + sinR * 0.042 * S, wy, wz + cosR * 0.042 * S);
            wb.rotation.set(0, ry, 0);
            wb.rotateX(tilt);

            const ws = makeMesh(`school_win_sill_${winIdx}`, winSillGeo, matStone);
            ws.position.set(wx + sinR * 0.05 * S, wy - 0.48 * S, wz + cosR * 0.05 * S);
            ws.rotation.y = ry;

            animGroup.add(wf, wg, wb, ws);
        }
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winSillGeo.dispose();
    winBarHGeo.dispose();

    const rearDoor = makeMesh('school_rear_door', makeRecessedPanel(0.96 * S, 1.62 * S, 0.22 * S, 0.09 * S, 0.14 * S, 0.02 * S), matWood);
    rearDoor.position.set(0, wallBaseY + 0.84 * S, -(L.wallD * 0.5 + 0.03 * S));
    rearDoor.rotation.y = Math.PI;
    const rearAwning = makeMesh('school_rear_awning', makeRoundedBox(1.28 * S, 0.10 * S, 0.52 * S, 0.025 * S, 1, 2.5), matRoof);
    rearAwning.position.set(0, wallBaseY + 1.78 * S, -(L.wallD * 0.5 + 0.22 * S));
    rearAwning.rotation.x = -0.24;
    animGroup.add(rearDoor, rearAwning);

    const chimX = -L.wallW * 0.30;
    const chimZ = -L.wallD * 0.22;
    const chimH = L.wallH + L.pitchH + 0.45 * S;
    const chimney = markNamedPart(makeMesh('school_chimney', makeRoundedBox(0.62 * S, chimH, 0.62 * S, 0.05 * S, 2, 2.5, 0.90), matWall));
    chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
    const chimCap = makeMesh('school_chimney_cap', makeRoundedBox(0.76 * S, 0.16 * S, 0.76 * S, 0.04 * S, 2, 2.5), matStone);
    chimCap.position.set(chimX, wallBaseY + chimH + 0.04 * S, chimZ);
    animGroup.add(chimney, chimCap);

    const rBush = 0.32 * S;
    const bushGeo = makeSmoothBlob(rBush, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.82, scaleZ: 1.12 });
    const bushCoords = [
        [L.wallW * 0.36, L.wallD * 0.5 + 0.42 * S],
        [-L.wallW * 0.36, L.wallD * 0.5 + 0.42 * S],
        [L.wallW * 0.44, -(L.wallD * 0.5 + 0.34 * S)],
        [-L.wallW * 0.44, -(L.wallD * 0.5 + 0.34 * S)]
    ];
    for (let bi = 0; bi < bushCoords.length; bi++) {
        const [bx, bz] = bushCoords[bi];
        const cx = clamp(bx, -(L.plinthW * 0.5 - 0.44 * S), L.plinthW * 0.5 - 0.44 * S, bx);
        const cz = clamp(bz, -(L.plinthD * 0.5 - 0.44 * S), L.plinthD * 0.5 - 0.44 * S, bz);
        const bush = makeMesh(`school_bush_${bi + 1}`, bushGeo, matGrass);
        bush.position.set(cx, groundY + 0.18 * S, cz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const boardX = clamp(L.wallW * 0.38, -(L.plinthW * 0.5 - 0.55 * S), L.plinthW * 0.5 - 0.55 * S, L.wallW * 0.38);
    const boardZ = clamp(L.wallD * 0.5 + 0.98 * S, -(L.plinthD * 0.5 - 0.38 * S), L.plinthD * 0.5 - 0.38 * S, L.wallD * 0.5 + 0.98 * S);
    const noticePanel = markNamedPart(makeMesh('school_notice_board', makeRecessedPanel(0.76 * S, 0.54 * S, 0.12 * S, 0.06 * S, 0.05 * S, 0.015 * S), matWood));
    noticePanel.position.set(boardX, groundY + 0.88 * S, boardZ);
    animGroup.add(noticePanel);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `school_notice_leg_${sgn > 0 ? 'l' : 'r'}`,
            [boardX + sgn * 0.30 * S, groundY - 0.02 * S, boardZ],
            [boardX + sgn * 0.30 * S, groundY + 0.68 * S, boardZ],
            0.032 * S, matWood, { parent: animGroup, embed: 0.03 * S }
        );
    }
    const matNoticeDecal = makeCanvasDecal('mat_school_notice', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#C9A474';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FFF8EC';
        ctx2d.fillRect(22, 22, 110, 120);
        ctx2d.fillStyle = '#D9ECFF';
        ctx2d.fillRect(150, 28, 120, 96);
        ctx2d.fillStyle = '#FFE4A3';
        ctx2d.fillRect(290, 22, 110, 130);
        ctx2d.fillStyle = '#3A414A';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('EVENTS', 32, 62, 92);
    }, { width: 420, height: 280, roughness: 0.72, metalness: 0.02, transparent: false });
    mountSurfaceDecal('school_notice_flyers', noticePanel, matNoticeDecal, [0.60 * S, 0.38 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.008 * S, parent: animGroup
    });

    let roofTopY = roofBaseY + L.pitchH + 0.16 * S;
    if (hasClockTower) {
        const towerBaseY = roofBaseY + L.pitchH - 0.32 * S;
        const towerBody = markNamedPart(makeMesh(
            'school_clock_tower_body',
            bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerW, 0.06 * S, 2, 2.5, 0.94)),
            matTrim
        ));
        towerBody.position.set(0, towerBaseY + L.towerH * 0.5, 0);
        animGroup.add(towerBody);

        const towerCornice = makeMesh(
            'school_clock_tower_cornice',
            makeRoundedBox(L.towerW + 0.18 * S, 0.14 * S, L.towerW + 0.18 * S, 0.03 * S, 2, 2.5),
            matStone
        );
        towerCornice.position.set(0, towerBaseY + L.towerH - 0.05 * S, 0);
        animGroup.add(towerCornice);

        const belfryBaseY = towerBaseY + L.towerH;
        const belfryH = 0.58 * S;
        const belfryPostGeo = makeRoundedBox(0.14 * S, belfryH, 0.14 * S, 0.025 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bp = makeMesh(`school_belfry_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, belfryPostGeo, matTrim);
                bp.position.set(sx * (L.towerW * 0.36), belfryBaseY + belfryH * 0.5, sz * (L.towerW * 0.36));
                animGroup.add(bp);
            }
        }
        belfryPostGeo.dispose();

        const rBell = 0.18 * S;
        const bellGeo = makeLatheProfile([
            [0, 0], [rBell * 1.15, 0.03 * S], [rBell * 0.85, 0.14 * S],
            [rBell * 0.58, 0.28 * S], [rBell * 0.25, 0.34 * S], [0, 0.36 * S]
        ], 12);
        const schoolBell = markNamedPart(makeMesh('school_belfry_bell', bellGeo, matBrass));
        schoolBell.position.set(0, belfryBaseY + 0.12 * S, 0);
        animGroup.add(schoolBell);
        bellGeo.dispose();

        const cupolaRoofGeo = bakeConvexEdgeHighlight(new THREE.ConeGeometry(L.towerW * 0.78, L.cupolaH, 4));
        cupolaRoofGeo.rotateY(Math.PI * 0.25);
        const cupolaRoof = markNamedPart(makeMesh('school_cupola_roof', cupolaRoofGeo, matRoof));
        cupolaRoof.position.set(0, belfryBaseY + belfryH + L.cupolaH * 0.5 - 0.04 * S, 0);
        animGroup.add(cupolaRoof);
        cupolaRoofGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0, 0], [0.09 * S, 0.04 * S], [0.05 * S, 0.16 * S], [0.09 * S, 0.26 * S],
            [0.025 * S, 0.42 * S], [0, 0.56 * S]
        ], 10);
        const finial = makeMesh('school_cupola_finial', finialGeo, matBrass);
        finial.position.set(0, belfryBaseY + belfryH + L.cupolaH - 0.06 * S, 0);
        animGroup.add(finial);
        finialGeo.dispose();

        const matClockDecal = makeCanvasDecal('mat_school_clock_face', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
            ctx2d.fillStyle = '#FFF8EA';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#3A414A';
            ctx2d.lineWidth = 14;
            ctx2d.stroke();
            for (let i = 0; i < 12; i++) {
                const a = (i / 12) * Math.PI * 2;
                ctx2d.beginPath();
                ctx2d.moveTo(cx + Math.cos(a) * r * 0.76, cy + Math.sin(a) * r * 0.76);
                ctx2d.lineTo(cx + Math.cos(a) * r * 0.90, cy + Math.sin(a) * r * 0.90);
                ctx2d.lineWidth = i % 3 === 0 ? 12 : 6;
                ctx2d.stroke();
            }
            ctx2d.strokeStyle = '#20242C';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx - r * 0.42, cy - r * 0.26);
            ctx2d.stroke();
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + r * 0.52, cy - r * 0.42);
            ctx2d.stroke();
        }, { width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.08, dayEmissive: '#FFF4D6', dayEmissiveIntensity: 0.14, nightEmissive: '#FFE4A8', nightEmissiveIntensity: 0.92 });

        const rClock = 0.36 * S;
        const bezelGeo = new THREE.TorusGeometry(rClock, 0.042 * S, 8, 20);
        for (const [tag, face, zSign] of [['f', '+z', 1], ['b', '-z', -1]]) {
            mountSurfaceDecal(`school_clock_face_${tag}`, towerBody, matClockDecal, [rClock * 1.88, rClock * 1.88], {
                face, shape: 'circle', offsetUV: [0, 0.08 * S], surfaceOffset: 0.014 * S, parent: animGroup
            });
            const bezel = makeMesh(`school_clock_bezel_${tag}`, bezelGeo, matBrass);
            bezel.position.set(0, towerBaseY + L.towerH * 0.5 + 0.08 * S, zSign * (L.towerW * 0.485 + 0.012 * S));
            animGroup.add(bezel);
        }
        bezelGeo.dispose();

        const poleBase = makeMesh('school_flagpole_base', makeRoundedBox(0.36 * S, 0.24 * S, 0.36 * S, 0.05 * S, 1, 2.5), matStone);
        placeOnPlinth(poleBase, plinth, { xRatio: -0.78, zRatio: 0.78, margin: 0.26 * S, embed: 0.02 * S });
        animGroup.add(poleBase);

        const poleH = 2.65 * S;
        const px = poleBase.position.x;
        const pz = poleBase.position.z;
        const poleBaseY = poleBase.position.y + 0.10 * S;
        makeStrutBetween('school_flagpole_mast', [px, poleBaseY, pz], [px, poleBaseY + poleH, pz], [0.036 * S, 0.024 * S], matBrass, { parent: animGroup, embed: 0.04 * S });

        const flagFinial = makeMesh('school_flagpole_finial', new THREE.SphereGeometry(0.055 * S, 8, 6), matBrass);
        flagFinial.position.set(px, poleBaseY + poleH + 0.04 * S, pz);
        animGroup.add(flagFinial);

        const flagGeo = makeSubdividedSheet(0.78 * S, 0.46 * S, 0.016 * S, { segX: 8, segY: 4, pleatAmp: 0.032 * S, pleatCount: 2, centered: true });
        const flagMesh = markNamedPart(makeMesh('school_flag_banner', flagGeo, matFlag));
        flagMesh.position.set(px + 0.40 * S, poleBaseY + poleH - 0.28 * S, pz);
        animGroup.add(flagMesh);
        flagGeo.dispose();

        roofTopY = belfryBaseY + belfryH + L.cupolaH + 0.52 * S;
    }

    addSocket('front_entry', animGroup, [0, groundY + 0.04 * S, L.wallD * 0.5 + L.porticoD + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.porticoW * 0.5 + 0.42 * S, groundY + 1.45 * S, L.wallD * 0.5 + 0.06 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinth, wallMesh], { name: 'col_school_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_school_roof',
        type: 'box',
        parentNode: animGroup,
        center: [0, roofBaseY + L.pitchH * 0.5, 0],
        halfExtents: [L.roofW * 0.5, L.pitchH * 0.52, L.roofD * 0.5],
        layer: 'architecture'
    });
    if (hasClockTower) {
        addCollider({
            name: 'col_school_tower',
            type: 'box',
            parentNode: animGroup,
            center: [0, roofBaseY + L.pitchH + L.towerH * 0.55, 0],
            halfExtents: [L.towerW * 0.56, (L.towerH + L.cupolaH) * 0.55, L.towerW * 0.56],
            layer: 'architecture'
        });
    }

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