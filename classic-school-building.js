// Asset: classic_school_building | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'classic_school_building',
    name: 'Classic School Building',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'school', 'campus', 'academy', 'education', 'clocktower', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_brick', options: ['red_brick', 'cream_academy', 'sage_campus'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.8, min: 4.8, max: 6.8, step: 0.5 },
        floors: { type: 'number', group: 'proportion', default: 2, min: 1, max: 2, step: 1 },
        hasClockTowerAndFlag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Red Brick Academy', values: { colorway: 'red_brick', accentColor: '', footprintWidth: 5.8, floors: 2, hasClockTowerAndFlag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'One-Room Schoolhouse', values: { colorway: 'cream_academy', accentColor: '', footprintWidth: 4.8, floors: 1, hasClockTowerAndFlag: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Campus Hall', values: { colorway: 'red_brick', accentColor: '', footprintWidth: 6.8, floors: 2, hasClockTowerAndFlag: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Evening Study Hall', values: { colorway: 'sage_campus', accentColor: '#FFBE42', footprintWidth: 6.3, floors: 2, hasClockTowerAndFlag: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Primary Wing', values: { colorway: 'cream_academy', accentColor: '#2F6FD6', footprintWidth: 6.3, floors: 1, hasClockTowerAndFlag: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['campus_classroom_desk', 'school_bus_minibus', 'campus_archway_gate', 'playground_swing_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeSubdividedSheet, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_brick', 'cream_academy', 'sage_campus'], 'red_brick');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.8, 6.8, 5.8);
    const floors = clampInt(options.floors, 1, 2, 2);
    const hasClockTowerAndFlag = options.hasClockTowerAndFlag !== undefined ? Boolean(options.hasClockTowerAndFlag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, floors, hasClockTowerAndFlag, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: 'nature_structure',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        red_brick: { wall: '#B44E3E', stone: '#E5DDD0', roof: '#3B4D61', timber: '#6E4726', flag: '#2F6FD6', glow: '#FFBE42' },
        cream_academy: { wall: '#EFE4CE', stone: '#B9B0A2', roof: '#7E393B', timber: '#5D3C22', flag: '#C93B4B', glow: '#FF9E2C' },
        sage_campus: { wall: '#7F9C84', stone: '#E4DED3', roof: '#3E4A56', timber: '#644428', flag: '#D4A24C', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.red_brick;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        floors,
        wallTaper: 0.94,
        plinthW: (footprintWidth + 1.6) * S,
        plinthH: 0.26 * S,
        plinthD: 5.5 * S,
        wallW: footprintWidth * S,
        wallH: (floors === 2 ? 4.15 : 2.55) * S,
        wallD: 3.6 * S,
        roofW: (footprintWidth + 0.86) * S,
        roofD: 4.46 * S,
        pitchH: 1.75 * S,
        roofThick: 0.16 * S,
        roofSag: Math.min(0.08, roleProfile.roofSag || 0.06) * S,
        porticoW: 2.15 * S,
        porticoD: 0.92 * S,
        porticoH: 2.28 * S,
        rClock: 0.42 * S,
        rPole: 0.042 * S,
        rLamp: 0.11 * S
    });

    const matWall = makeMat('mat_school_wall', 'primary_surface', { color: pal.wall, roughness: 0.86, metalness: 0.02, microKind: 'stone' });
    const matStone = makeMat('mat_school_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matRoof = makeMat('mat_school_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matTimber = makeMat('mat_school_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matBrass = makeMat('mat_school_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_school_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matGrass = makeMat('mat_school_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matCloth = makeMat('mat_school_flag', 'cloth_accent', { color: pal.flag, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matGlow = makeMat('mat_school_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_brick;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_school_wall) matByName.mat_school_wall.color.set(p.wall);
        if (matByName.mat_school_stone) matByName.mat_school_stone.color.set(p.stone);
        if (matByName.mat_school_roof) matByName.mat_school_roof.color.set(p.roof);
        if (matByName.mat_school_timber) matByName.mat_school_timber.color.set(p.timber);
        if (matByName.mat_school_flag) matByName.mat_school_flag.color.set(p.flag);
        if (matByName.mat_school_window_glow) {
            matByName.mat_school_window_glow.color.set(g);
            setDayEmissive(matByName.mat_school_window_glow, g, 0.18);
            setNightEmissive(matByName.mat_school_window_glow, g, 1.40);
        }
    });

    const plinth = markNamedPart(makeMesh('school_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const lawnW = (L.plinthW - L.porticoW - 0.56 * S) * 0.5;
    const lawnD = 0.88 * S;
    const lawnGeo = makeRoundedBox(lawnW, 0.06 * S, lawnD, 0.025 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const lawn = makeMesh(`school_courtyard_lawn_${sgn > 0 ? 'l' : 'r'}`, lawnGeo, matGrass);
        lawn.position.set(sgn * (L.porticoW * 0.5 + 0.14 * S + lawnW * 0.5), L.plinthH + 0.025 * S, L.plinthD * 0.5 - lawnD * 0.5 - 0.14 * S);
        animGroup.add(lawn);
    }
    lawnGeo.dispose();

    const walkway = makeMesh('school_front_walkway', makeRoundedBox(L.porticoW * 0.86, 0.05 * S, 1.05 * S, 0.02 * S, 1, 2.5), matStone);
    walkway.position.set(0, L.plinthH + 0.02 * S, L.plinthD * 0.5 - 0.58 * S);
    animGroup.add(walkway);

    const wallBaseY = L.plinthH - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('school_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matWall));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDado = makeMesh('school_stone_dado', makeRoundedBox(L.wallW + 0.12 * S, 0.52 * S, L.wallD + 0.12 * S, 0.05 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, wallBaseY + 0.26 * S, 0);
    animGroup.add(stoneDado);

    const corniceY = wallBaseY + L.wallH - 0.14 * S;
    const topTaper = L.wallTaper;
    const cornice = makeMesh('school_cornice_band', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * topTaper + 0.22 * S, 0.20 * S, L.wallD * topTaper + 0.22 * S, 0.04 * S, 2, 2.5)), matStone);
    cornice.position.set(0, corniceY, 0);
    animGroup.add(cornice);

    if (L.floors === 2) {
        const midTaper = 1 - (1 - L.wallTaper) * 0.52;
        const belt = makeMesh('school_belt_course', makeRoundedBox(L.wallW * midTaper + 0.14 * S, 0.14 * S, L.wallD * midTaper + 0.14 * S, 0.03 * S, 1, 2.5), matStone);
        belt.position.set(0, wallBaseY + L.wallH * 0.52, 0);
        animGroup.add(belt);
    }

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.wallH - 0.06 * S, 0.28 * S, 0.04 * S, 1, 2.55, L.wallTaper));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`school_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matStone);
            pil.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5 - 0.02 * S, sz * (L.wallD * 0.48));
            animGroup.add(pil);
        }
    }
    pilasterGeo.dispose();

    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('school_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('school_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.20 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matStone);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.45, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`school_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWall);
        gable.position.set(sgn * (L.wallW * 0.44), roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    const porticoZ = L.wallD * 0.5 + L.porticoD * 0.5 - 0.04 * S;
    const porticoBase = makeMesh('school_portico_stoop', makeRoundedBox(L.porticoW, 0.24 * S, L.porticoD + 0.12 * S, 0.04 * S, 2, 2.5), matStone);
    porticoBase.position.set(0, L.plinthH + 0.10 * S, porticoZ);
    const stepFront = makeMesh('school_entry_step_1', makeRoundedBox(L.porticoW * 0.88, 0.12 * S, 0.34 * S, 0.03 * S, 1, 2.5), matStone);
    stepFront.position.set(0, L.plinthH + 0.05 * S, porticoZ + L.porticoD * 0.5 + 0.22 * S);
    animGroup.add(porticoBase, stepFront);

    const colH = L.porticoH - 0.34 * S;
    const colGeo = makeRoundedBox(0.22 * S, colH, 0.22 * S, 0.05 * S, 2, 2.4);
    const colCapGeo = makeRoundedBox(0.30 * S, 0.10 * S, 0.30 * S, 0.03 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const cx = sgn * (L.porticoW * 0.41);
        const cz = porticoZ + L.porticoD * 0.36;
        const col = makeMesh(`school_portico_col_${sgn > 0 ? 'l' : 'r'}`, colGeo, matStone);
        col.position.set(cx, L.plinthH + 0.20 * S + colH * 0.5, cz);
        const cap = makeMesh(`school_portico_cap_${sgn > 0 ? 'l' : 'r'}`, colCapGeo, matStone);
        cap.position.set(cx, L.plinthH + 0.20 * S + colH - 0.02 * S, cz);
        animGroup.add(col, cap);
    }
    colGeo.dispose(); colCapGeo.dispose();

    const friezeY = L.plinthH + L.porticoH;
    const porticoFrieze = markNamedPart(makeMesh('school_portico_frieze', bakeConvexEdgeHighlight(makeRoundedBox(L.porticoW + 0.16 * S, 0.34 * S, L.porticoD + 0.16 * S, 0.04 * S, 2, 2.5)), matStone));
    porticoFrieze.position.set(0, friezeY, porticoZ);
    animGroup.add(porticoFrieze);

    const pedPts = [[-L.porticoW * 0.54, 0], [0, 0.56 * S], [L.porticoW * 0.54, 0]];
    const pedGeo = makeBeveledExtrude(pedPts, L.porticoD + 0.24 * S, 0.04 * S, { axis: 'z', cornerRadius: 0.03 * S });
    const porticoPediment = markNamedPart(makeMesh('school_portico_pediment', pedGeo, matRoof));
    porticoPediment.position.set(0, friezeY + 0.15 * S, porticoZ - (L.porticoD + 0.24 * S) * 0.5);
    animGroup.add(porticoPediment);
    pedGeo.dispose();

    const plaqueMat = makeCanvasDecal('mat_school_name_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#263240';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 72px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ACADEMY', w * 0.5, h * 0.53, w - 64);
    }, { width: 512, height: 144, roughness: 0.38, metalness: 0.14 });
    mountSurfaceDecal('school_name_plaque', porticoFrieze, plaqueMat, [1.58 * S, 0.26 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    const doorBaseY = L.plinthH + 0.20 * S;
    const doorVestibule = markNamedPart(makeMesh('school_entry_vestibule', makeRecessedPanel(1.38 * S, 1.84 * S, 0.26 * S, 0.12 * S, 0.18 * S, 0.02 * S), matStone));
    doorVestibule.position.set(0, doorBaseY + 0.92 * S, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(doorVestibule);

    const doorLeafGeo = makeRoundedBox(0.54 * S, 1.56 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    const handleGeo = new THREE.SphereGeometry(0.045 * S, 8, 6);
    for (const sgn of [-1, 1]) {
        const leaf = makeMesh(`school_door_leaf_${sgn > 0 ? 'l' : 'r'}`, doorLeafGeo, matTimber);
        leaf.position.set(sgn * 0.29 * S, doorBaseY + 0.80 * S, L.wallD * 0.5 + 0.06 * S);
        const handle = makeMesh(`school_door_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matBrass);
        handle.position.set(sgn * 0.09 * S, doorBaseY + 0.78 * S, L.wallD * 0.5 + 0.12 * S);
        animGroup.add(leaf, handle);
    }
    doorLeafGeo.dispose(); handleGeo.dispose();

    const lampGeo = new THREE.SphereGeometry(L.rLamp, 10, 8);
    const lampCapGeo = new THREE.ConeGeometry(L.rLamp * 1.15, 0.10 * S, 8);
    for (const sgn of [-1, 1]) {
        const lx = sgn * 0.84 * S;
        const ly = doorBaseY + 1.48 * S;
        makeStrutBetween(`school_lamp_arm_${sgn > 0 ? 'l' : 'r'}`, [lx, ly + 0.06 * S, L.wallD * 0.5 - 0.02 * S], [lx, ly + 0.06 * S, L.wallD * 0.5 + 0.22 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const lamp = makeMesh(`school_entry_lamp_${sgn > 0 ? 'l' : 'r'}`, lampGeo, matGlow, false);
        lamp.position.set(lx, ly - 0.04 * S, L.wallD * 0.5 + 0.20 * S);
        const lCap = makeMesh(`school_lamp_cap_${sgn > 0 ? 'l' : 'r'}`, lampCapGeo, matIron);
        lCap.position.set(lx, ly + 0.08 * S, L.wallD * 0.5 + 0.20 * S);
        animGroup.add(lamp, lCap);
    }
    lampGeo.dispose(); lampCapGeo.dispose();

    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.96 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.76 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.88 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const floorYs = L.floors === 2
        ? [wallBaseY + 1.32 * S, wallBaseY + 3.06 * S]
        : [wallBaseY + 1.38 * S];

    let winIdx = 0;
    const frontSideX = L.wallW * 0.34;
    for (let fi = 0; fi < floorYs.length; fi++) {
        const wy = floorYs[fi];
        const taperAtY = 1 - (1 - L.wallTaper) * ((wy - wallBaseY) / L.wallH);
        const zFace = L.wallD * 0.5 * taperAtY + 0.02 * S;
        const xFace = L.wallW * 0.5 * taperAtY + 0.02 * S;
        const specs = [
            [frontSideX, zFace, 0, -slopeZ],
            [-frontSideX, zFace, 0, -slopeZ],
            [frontSideX, -zFace, Math.PI, -slopeZ],
            [0, -zFace, Math.PI, -slopeZ],
            [-frontSideX, -zFace, Math.PI, -slopeZ],
            [xFace, 0.72 * S, Math.PI * 0.5, -slopeX],
            [xFace, -0.72 * S, Math.PI * 0.5, -slopeX],
            [-xFace, 0.72 * S, -Math.PI * 0.5, -slopeX],
            [-xFace, -0.72 * S, -Math.PI * 0.5, -slopeX]
        ];
        if (fi === 1) specs.push([0, zFace, 0, -slopeZ]);
        for (const [wx, wz, ry, tilt] of specs) {
            winIdx += 1;
            const wf = makeMesh(`school_win_frame_${winIdx}`, winFrameGeo, matStone);
            wf.position.set(wx, wy, wz);
            wf.rotation.set(0, ry, 0);
            wf.rotateX(tilt);
            const wg = makeMesh(`school_win_glass_${winIdx}`, winGlassGeo, matGlow, false);
            wg.position.set(wx + Math.sin(ry) * 0.02 * S, wy, wz + Math.cos(ry) * 0.02 * S);
            wg.rotation.set(0, ry, 0);
            wg.rotateX(tilt);
            const ws = makeMesh(`school_win_sill_${winIdx}`, sillGeo, matStone);
            ws.position.set(wx + Math.sin(ry) * 0.045 * S, wy - 0.48 * S, wz + Math.cos(ry) * 0.045 * S);
            ws.rotation.y = ry;
            animGroup.add(wf, wg, ws);
        }
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose();

    const chimX = -L.wallW * 0.34;
    const chimZ = -L.wallD * 0.34;
    const chimH = L.wallH + L.pitchH * 0.85;
    const rearChimney = markNamedPart(makeMesh('school_rear_chimney', makeRoundedBox(0.56 * S, chimH, 0.56 * S, 0.05 * S, 2, 2.5, 0.90), matWall));
    rearChimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
    const rearChimCap = makeMesh('school_rear_chimney_cap', makeRoundedBox(0.70 * S, 0.16 * S, 0.70 * S, 0.04 * S, 2, 2.5), matStone);
    rearChimCap.position.set(chimX, wallBaseY + chimH + 0.05 * S, chimZ);
    animGroup.add(rearChimney, rearChimCap);

    const shrubGeo = makeSmoothBlob(0.34 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.84, scaleZ: 1.12 });
    const shrubSpots = [
        [L.wallW * 0.42, L.wallD * 0.5 + 0.38 * S],
        [-L.wallW * 0.42, L.wallD * 0.5 + 0.38 * S],
        [L.wallW * 0.44, -(L.wallD * 0.5 + 0.36 * S)],
        [-L.wallW * 0.44, -(L.wallD * 0.5 + 0.36 * S)]
    ];
    for (const [si, [sx, sz]] of shrubSpots.entries()) {
        const clampedX = clamp(sx, -(L.plinthW * 0.5 - 0.45 * S), L.plinthW * 0.5 - 0.45 * S, sx);
        const clampedZ = clamp(sz, -(L.plinthD * 0.5 - 0.45 * S), L.plinthD * 0.5 - 0.45 * S, sz);
        const shrub = makeMesh(`school_shrub_${si + 1}`, shrubGeo, matGrass);
        shrub.position.set(clampedX, L.plinthH + 0.22 * S, clampedZ);
        animGroup.add(shrub);
    }
    shrubGeo.dispose();

    let roofSocketY = roofBaseY + L.pitchH + 0.18 * S;
    if (hasClockTowerAndFlag) {
        const cupolaY = roofBaseY + L.pitchH - 0.16 * S;
        const cupolaBase = makeMesh('school_cupola_base', makeRoundedBox(1.48 * S, 0.44 * S, 1.48 * S, 0.05 * S, 2, 2.5), matStone);
        cupolaBase.position.set(0, cupolaY + 0.14 * S, 0);
        const cupolaBody = markNamedPart(makeMesh('school_cupola_body', makeRoundedBox(1.24 * S, 1.18 * S, 1.24 * S, 0.06 * S, 2, 2.5, 0.94), matWall));
        cupolaBody.position.set(0, cupolaY + 0.88 * S, 0);
        const cupolaCornice = makeMesh('school_cupola_cornice', makeRoundedBox(1.40 * S, 0.16 * S, 1.40 * S, 0.04 * S, 2, 2.5), matStone);
        cupolaCornice.position.set(0, cupolaY + 1.48 * S, 0);
        const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.96 * S, 1.28 * S, 4)));
        spireGeo.rotateY(Math.PI * 0.25);
        const cupolaRoof = markNamedPart(makeMesh('school_cupola_roof', spireGeo, matRoof));
        cupolaRoof.position.set(0, cupolaY + 2.16 * S, 0);
        spireGeo.dispose();
        const finial = makeMesh('school_cupola_finial', new THREE.SphereGeometry(0.13 * S, 10, 8), matBrass);
        finial.position.set(0, cupolaY + 2.84 * S, 0);
        animGroup.add(cupolaBase, cupolaBody, cupolaCornice, cupolaRoof, finial);
        roofSocketY = cupolaY + 3.00 * S;

        const clockDiskPts = [];
        for (let ci = 0; ci < 16; ci++) {
            const ang = (ci / 16) * Math.PI * 2;
            clockDiskPts.push([Math.cos(ang) * L.rClock, Math.sin(ang) * L.rClock]);
        }
        const clockBezelGeo = makeBeveledExtrude(clockDiskPts, 0.10 * S, 0.02 * S, { axis: 'z' });
        const clockMat = makeCanvasDecal('mat_school_clock_face', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
            ctx2d.strokeStyle = '#263240';
            ctx2d.lineWidth = 14;
            ctx2d.stroke();
            for (let t = 0; t < 12; t++) {
                const a = (t / 12) * Math.PI * 2 - Math.PI * 0.5;
                ctx2d.strokeStyle = '#263240';
                ctx2d.lineWidth = t % 3 === 0 ? 12 : 6;
                ctx2d.beginPath();
                ctx2d.moveTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
                ctx2d.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
                ctx2d.stroke();
            }
            ctx2d.strokeStyle = '#1E252D';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.46, cy - r * 0.24); ctx2d.stroke();
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx - r * 0.10, cy - r * 0.62); ctx2d.stroke();
            ctx2d.fillStyle = '#D4A24C';
            ctx2d.beginPath(); ctx2d.arc(cx, cy, 18, 0, Math.PI * 2); ctx2d.fill();
        }, {
            width: 512, height: 512, clipCircle: true, roughness: 0.24, metalness: 0.06,
            dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.08,
            nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.95
        });

        for (const sgn of [1, -1]) {
            const bezel = makeMesh(`school_clock_bezel_${sgn > 0 ? 'f' : 'b'}`, clockBezelGeo, matBrass);
            bezel.position.set(0, cupolaY + 0.90 * S, sgn * 0.60 * S - 0.05 * S);
            animGroup.add(bezel);
            mountSurfaceDecal(`school_clock_face_${sgn > 0 ? 'f' : 'b'}`, bezel, clockMat, [L.rClock * 1.76, L.rClock * 1.76], {
                face: sgn > 0 ? '+z' : '-z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
            });
        }
        clockBezelGeo.dispose();

        const poleX = clamp(L.plinthW * 0.5 - 0.72 * S, 1.55 * S, L.plinthW * 0.5 - 0.48 * S, L.plinthW * 0.5 - 0.62 * S);
        const poleZ = L.plinthD * 0.5 - 0.54 * S;
        const poleH = 3.25 * S;
        const poleBase = makeMesh('school_flagpole_base', makeRoundedBox(0.42 * S, 0.24 * S, 0.42 * S, 0.05 * S, 1, 2.5), matStone);
        poleBase.position.set(poleX, L.plinthH + 0.10 * S, poleZ);
        const poleMast = markNamedPart(makeMesh('school_flagpole_mast', new THREE.CylinderGeometry(L.rPole * 0.78, L.rPole, poleH, 10), matIron));
        poleMast.position.set(poleX, L.plinthH + 0.16 * S + poleH * 0.5, poleZ);
        const poleFinial = makeMesh('school_flagpole_finial', new THREE.SphereGeometry(0.085 * S, 10, 8), matBrass);
        poleFinial.position.set(poleX, L.plinthH + 0.16 * S + poleH + 0.05 * S, poleZ);
        animGroup.add(poleBase, poleMast, poleFinial);

        const flagW = 0.92 * S;
        const flagH = 0.54 * S;
        const flagGeo = makeSubdividedSheet(flagW, flagH, 0.018 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.94,
            curveZ: 0.06 * S, pleatAmp: 0.03 * S, pleatCount: 2, centered: false
        });
        flagGeo.translate(flagW * 0.5 - 0.015 * S, 0, 0);
        const flagRig = bindAutoSkinByAxis('school_flag_banner', flagGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: animGroup
        });
        flagGeo.dispose();
        flagRig.group.position.set(poleX, L.plinthH + 0.16 * S + poleH - 0.08 * S, poleZ);
        flagRig.mesh.receiveShadow = false;

        const boardX = -poleX;
        const boardZ = poleZ;
        const postGeo = makeRoundedBox(0.09 * S, 1.12 * S, 0.09 * S, 0.02 * S, 1, 2.5);
        for (const dx of [-0.34 * S, 0.34 * S]) {
            const np = makeMesh(`school_notice_post_${dx > 0 ? 'l' : 'r'}`, postGeo, matTimber);
            np.position.set(boardX + dx, L.plinthH + 0.54 * S, boardZ);
            animGroup.add(np);
        }
        postGeo.dispose();
        const noticeBoard = markNamedPart(makeMesh('school_notice_board', makeRecessedPanel(0.84 * S, 0.58 * S, 0.12 * S, 0.06 * S, 0.04 * S, 0.015 * S), matTimber));
        noticeBoard.position.set(boardX, L.plinthH + 0.88 * S, boardZ);
        animGroup.add(noticeBoard);
        const noticeMat = makeCanvasDecal('mat_school_notice_paper', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#E6D6B8';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#FFFDF7';
            ctx2d.fillRect(28, 28, 190, 210);
            ctx2d.fillRect(256, 36, 220, 180);
            ctx2d.fillStyle = '#C93B4B';
            ctx2d.fillRect(110, 18, 26, 26);
            ctx2d.fillStyle = '#2F6FD6';
            ctx2d.fillRect(352, 26, 26, 26);
        }, { width: 512, height: 320, roughness: 0.78, metalness: 0.02 });
        mountSurfaceDecal('school_notice_flyers', noticeBoard, noticeMat, [0.68 * S, 0.42 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup });
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, porticoZ + L.porticoD * 0.5 + 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofSocketY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, friezeY, porticoZ + L.porticoD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(plinth, { name: 'col_school_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallMesh, { name: 'col_school_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_school_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}