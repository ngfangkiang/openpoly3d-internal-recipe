// Asset: sheriff_office | Pack: wild_west | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Wild West Sheriff Office with false-front parapet, boardwalk porch,
// optional stone jail annex, iron-barred windows, 512px western signage, and desert props.

export const meta = {
    id: 'sheriff_office',
    name: 'Wild West Sheriff Office',
    pack: 'wild_west',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'sheriff', 'jail', 'wild_west', 'frontier', 'town', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frontier_oak', options: ['frontier_oak', 'redrock_adobe', 'midnight_marshal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        hasJailAnnex: { type: 'boolean', group: 'structure', default: true },
        hasPorchProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Frontier Oak Office',
            values: { colorway: 'frontier_oak', accentColor: '', footprintWidth: 4.4, hasJailAnnex: true, hasPorchProps: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Marshal Post',
            values: { colorway: 'frontier_oak', accentColor: '', footprintWidth: 3.8, hasJailAnnex: false, hasPorchProps: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Redrock County Jailhouse',
            values: { colorway: 'redrock_adobe', accentColor: '', footprintWidth: 5.0, hasJailAnnex: true, hasPorchProps: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Lantern Watch',
            values: { colorway: 'midnight_marshal', accentColor: '#FF9E2C', footprintWidth: 4.4, hasJailAnnex: true, hasPorchProps: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wide Boardwalk Office',
            values: { colorway: 'redrock_adobe', accentColor: '#FFBE42', footprintWidth: 4.7, hasJailAnnex: false, hasPorchProps: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['wild_west_saloon', 'frontier_wanted_board', 'western_stagecoach', 'cactus_desert_scatter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frontier_oak', 'redrock_adobe', 'midnight_marshal'], 'frontier_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
    const hasJailAnnex = options.hasJailAnnex !== undefined ? Boolean(options.hasJailAnnex) : true;
    const hasPorchProps = options.hasPorchProps !== undefined ? Boolean(options.hasPorchProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasJailAnnex, hasPorchProps, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        frontier_oak: {
            wall: '#B88454', timber: '#6E4726', stone: '#8E7D6B', sand: '#D7B37E',
            roof: '#5A4638', signBg: '#4A2F1B', brass: '#D8A848', glow: '#FF9E2C'
        },
        redrock_adobe: {
            wall: '#C87856', timber: '#5C3A22', stone: '#9B755E', sand: '#E0B882',
            roof: '#6A3E32', signBg: '#3E261A', brass: '#E2B44F', glow: '#FFAD3B'
        },
        midnight_marshal: {
            wall: '#8C7058', timber: '#4B3424', stone: '#686E78', sand: '#B89B74',
            roof: '#3C4654', signBg: '#2A2422', brass: '#D4A24C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.frontier_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = footprintWidth * S;
    const wallD = 3.1 * S;
    const officeX = hasJailAnnex ? -0.52 * S : 0;
    const officeZ = -0.40 * S;
    const annexW = 1.48 * S;
    const annexH = 2.15 * S;
    const annexD = 2.45 * S;
    const annexX = officeX + wallW * 0.5 + annexW * 0.5 - 0.12 * S;
    const annexZ = officeZ - 0.14 * S;

    const L = strictLayout({
        S,
        hasJailAnnex,
        hasPorchProps,
        plinthW: wallW + (hasJailAnnex ? 2.55 * S : 1.45 * S),
        plinthH: 0.24 * S,
        plinthD: 5.55 * S,
        officeX,
        officeZ,
        wallW,
        wallH: 2.58 * S,
        wallD,
        wallTaper: clamp(roleProfile.wallTaper, 0.90, 0.96, 0.94),
        roofW: wallW + 0.62 * S,
        roofD: wallD + 0.68 * S,
        pitchH: 1.45 * S,
        roofThick: 0.15 * S,
        roofSag: 0.06 * S,
        parapetW: wallW + 0.26 * S,
        parapetH: 1.42 * S,
        parapetD: 0.24 * S,
        porchW: wallW + 0.30 * S,
        porchH: 0.18 * S,
        porchD: 1.04 * S,
        annexW,
        annexH,
        annexD,
        annexX,
        annexZ
    });

    const matSand = makeMat('mat_sheriff_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.02 });
    const matStone = makeMat('mat_sheriff_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matWall = makeMat('mat_sheriff_wall', 'wood_natural', { color: pal.wall, roughness: 0.78, metalness: 0.02, microKind: 'wood' });
    const matTimber = makeMat('mat_sheriff_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matRoof = makeMat('mat_sheriff_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.08, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_sheriff_iron', 'metal_hardware', { color: '#383E46', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_sheriff_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matCactus = makeMat('mat_sheriff_cactus', 'organic_skin', { color: '#4E944F', roughness: 0.52, metalness: 0.02 });
    const matGlow = makeMat('mat_sheriff_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frontier_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sheriff_sand) matByName.mat_sheriff_sand.color.set(p.sand);
        if (matByName.mat_sheriff_stone) matByName.mat_sheriff_stone.color.set(p.stone);
        if (matByName.mat_sheriff_wall) matByName.mat_sheriff_wall.color.set(p.wall);
        if (matByName.mat_sheriff_timber) matByName.mat_sheriff_timber.color.set(p.timber);
        if (matByName.mat_sheriff_roof) matByName.mat_sheriff_roof.color.set(p.roof);
        if (matByName.mat_sheriff_brass) matByName.mat_sheriff_brass.color.set(p.brass);
        if (matByName.mat_sheriff_window_glow) {
            matByName.mat_sheriff_window_glow.color.set(g);
            setDayEmissive(matByName.mat_sheriff_window_glow, g, 0.20);
            setNightEmissive(matByName.mat_sheriff_window_glow, g, 1.50);
        }
    });

    const plinth = markNamedPart(makeMesh('sheriff_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matSand));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallBaseY = L.plinthH - 0.02 * S;
    const officeWalls = markNamedPart(makeMesh('sheriff_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matWall));
    officeWalls.position.set(L.officeX, wallBaseY + L.wallH * 0.5, L.officeZ);
    animGroup.add(officeWalls);

    const stoneDado = makeMesh('sheriff_stone_dado', makeRoundedBox(L.wallW + 0.08 * S, 0.44 * S, L.wallD + 0.08 * S, 0.04 * S, 2, 2.5), matStone);
    stoneDado.position.set(L.officeX, wallBaseY + 0.22 * S, L.officeZ);
    animGroup.add(stoneDado);

    const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.04 * S, 0.20 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cp = makeMesh(`office_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matTimber);
            cp.position.set(L.officeX + sx * (L.wallW * 0.485), wallBaseY + L.wallH * 0.5, L.officeZ + sz * (L.wallD * 0.485));
            animGroup.add(cp);
        }
    }
    cornerPostGeo.dispose();

    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const mainRoof = markNamedPart(makeMesh('sheriff_main_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    mainRoof.position.set(L.officeX, roofBaseY, L.officeZ);
    animGroup.add(mainRoof);

    const ridgeBeam = makeMesh('sheriff_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.20 * S, 0.22 * S, 0.035 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(L.officeX, roofBaseY + L.pitchH + 0.05 * S, L.officeZ);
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
        const gb = makeMesh(`sheriff_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWall);
        gb.position.set(L.officeX + sgn * (L.wallW * 0.45), roofBaseY, L.officeZ);
        animGroup.add(gb);
    }
    gableGeo.dispose();

    const frontWallTopZ = L.officeZ + L.wallD * 0.5 * L.wallTaper;
    const parapetZ = frontWallTopZ + 0.06 * S;
    const parapetBaseY = wallBaseY + L.wallH - 0.12 * S;
    const falseFront = markNamedPart(makeMesh('sheriff_false_front', makeRoundedBox(L.parapetW, L.parapetH, L.parapetD, 0.04 * S, 2, 2.5), matWall));
    falseFront.position.set(L.officeX, parapetBaseY + L.parapetH * 0.5, parapetZ);
    animGroup.add(falseFront);

    const parapetCrown = makeMesh('sheriff_parapet_crown', makeRoundedBox(L.parapetW * 0.54, 0.34 * S, L.parapetD + 0.04 * S, 0.035 * S, 2, 2.5), matTimber);
    parapetCrown.position.set(L.officeX, parapetBaseY + L.parapetH + 0.14 * S, parapetZ);
    animGroup.add(parapetCrown);

    const corniceCap = makeMesh('sheriff_cornice_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW + 0.18 * S, 0.16 * S, L.parapetD + 0.14 * S, 0.03 * S, 2, 2.5)), matTimber);
    corniceCap.position.set(L.officeX, parapetBaseY + L.parapetH + 0.02 * S, parapetZ + 0.02 * S);
    animGroup.add(corniceCap);

    const signBoard = markNamedPart(makeMesh('sheriff_sign_board', makeRoundedBox(L.parapetW * 0.84, 0.62 * S, 0.10 * S, 0.025 * S, 2, 2.5), matTimber));
    signBoard.position.set(L.officeX, parapetBaseY + L.parapetH * 0.46, parapetZ + L.parapetD * 0.5 + 0.03 * S);
    animGroup.add(signBoard);

    const sheriffSignMat = makeCanvasDecal('mat_sheriff_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.signBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E2B44F';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = '#9E7330';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(26, 26, w - 52, h - 52);
        ctx2d.fillStyle = '#F7E7C4';
        ctx2d.font = 'bold 104px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SHERIFF', w * 0.5, h * 0.52, w - 110);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('sheriff_sign_text', signBoard, sheriffSignMat, [L.parapetW * 0.78, 0.54 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    const badgeDiskGeo = makeLatheProfile([[0, -0.02 * S], [0.24 * S, -0.02 * S], [0.25 * S, 0.02 * S], [0, 0.02 * S]], 20);
    badgeDiskGeo.rotateX(Math.PI * 0.5);
    const badgeDisk = makeMesh('sheriff_badge_medallion', badgeDiskGeo, matBrass);
    badgeDisk.position.set(L.officeX, parapetBaseY + L.parapetH + 0.14 * S, parapetZ + L.parapetD * 0.5 + 0.035 * S);
    animGroup.add(badgeDisk);

    const badgeDecalMat = makeCanvasDecal('mat_sheriff_badge_star', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.42, rInner = w * 0.21;
        ctx2d.fillStyle = '#C99532';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#5A3A14';
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF3C4';
        ctx2d.beginPath();
        for (let i = 0; i < 12; i++) {
            const ang = (i * Math.PI) / 6 - Math.PI * 0.5;
            const r = i % 2 === 0 ? rOuter : rInner;
            const px = cx + Math.cos(ang) * r;
            const py = cy + Math.sin(ang) * r;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#6E4514';
        ctx2d.lineWidth = 6;
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.45 });
    mountSurfaceDecal('sheriff_badge_decal', badgeDisk, badgeDecalMat, [0.42 * S, 0.42 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup });

    const porchZ = L.officeZ + L.wallD * 0.5 + L.porchD * 0.5 - 0.05 * S;
    const porchTopY = L.plinthH + L.porchH;
    const boardwalk = markNamedPart(makeMesh('sheriff_boardwalk', makeRoundedBox(L.porchW, L.porchH, L.porchD, 0.03 * S, 2, 2.5), matTimber));
    boardwalk.position.set(L.officeX, L.plinthH + L.porchH * 0.5 - 0.01 * S, porchZ);
    animGroup.add(boardwalk);

    const step1 = makeMesh('sheriff_porch_step_1', makeRoundedBox(1.52 * S, 0.11 * S, 0.26 * S, 0.02 * S, 1, 2.5), matTimber);
    step1.position.set(L.officeX - 0.52 * S, L.plinthH + 0.055 * S, porchZ + L.porchD * 0.5 + 0.11 * S);
    const step2 = makeMesh('sheriff_porch_step_2', makeRoundedBox(1.44 * S, 0.06 * S, 0.22 * S, 0.018 * S, 1, 2.5), matTimber);
    step2.position.set(L.officeX - 0.52 * S, L.plinthH + 0.03 * S, porchZ + L.porchD * 0.5 + 0.30 * S);
    animGroup.add(step1, step2);

    const porchRoofY = wallBaseY + 2.26 * S;
    const porchRoof = markNamedPart(makeMesh('sheriff_porch_roof', makeRoundedBox(L.porchW + 0.14 * S, 0.13 * S, L.porchD + 0.24 * S, 0.03 * S, 2, 2.45), matRoof));
    porchRoof.position.set(L.officeX, porchRoofY, porchZ + 0.04 * S);
    porchRoof.rotation.x = 0.18;
    animGroup.add(porchRoof);

    const porchPostH = porchRoofY - porchTopY - 0.02 * S;
    const porchPostZ = porchZ + L.porchD * 0.5 - 0.10 * S;
    const porchPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, porchPostH, 0.14 * S, 0.024 * S, 1, 2.55));
    const postXs = [L.officeX - L.porchW * 0.45, L.officeX + 0.30 * S, L.officeX + L.porchW * 0.45];
    for (const [pi, px] of postXs.entries()) {
        const pp = makeMesh(`porch_post_${pi + 1}`, porchPostGeo, matTimber);
        pp.position.set(px, porchTopY + porchPostH * 0.5 - 0.02 * S, porchPostZ);
        animGroup.add(pp);
        makeStrutBetween(`porch_knee_brace_${pi + 1}`, [px, porchTopY + porchPostH - 0.42 * S, porchPostZ], [px, porchTopY + porchPostH - 0.06 * S, porchPostZ - 0.36 * S], 0.032 * S, matTimber, { parent: animGroup, embed: 0.025 * S });
    }
    porchPostGeo.dispose();

    const railX0 = L.officeX + 0.30 * S;
    const railX1 = L.officeX + L.porchW * 0.45;
    const railMidX = (railX0 + railX1) * 0.5;
    const railLen = railX1 - railX0 - 0.08 * S;
    const porchRailTop = makeMesh('porch_rail_top', makeRoundedBox(railLen, 0.08 * S, 0.09 * S, 0.018 * S, 1, 2.5), matTimber);
    porchRailTop.position.set(railMidX, porchTopY + 0.72 * S, porchPostZ);
    const porchRailBot = makeMesh('porch_rail_bot', makeRoundedBox(railLen, 0.07 * S, 0.08 * S, 0.015 * S, 1, 2.5), matTimber);
    porchRailBot.position.set(railMidX, porchTopY + 0.18 * S, porchPostZ);
    animGroup.add(porchRailTop, porchRailBot);

    const balusterGeo = makeRoundedBox(0.055 * S, 0.56 * S, 0.055 * S, 0.012 * S, 1, 2.5);
    for (let bi = 1; bi <= 4; bi++) {
        const bx = railX0 + ((railX1 - railX0) * bi) / 5;
        const bal = makeMesh(`porch_baluster_${bi}`, balusterGeo, matTimber);
        bal.position.set(bx, porchTopY + 0.45 * S, porchPostZ);
        animGroup.add(bal);
    }
    balusterGeo.dispose();

    const doorX = L.officeX - 0.52 * S;
    const doorCenterY = porchTopY + 0.86 * S;
    const doorZ = L.officeZ + L.wallD * 0.5 * (1 - (1 - L.wallTaper) * ((doorCenterY - wallBaseY) / L.wallH)) + 0.04 * S;
    const doorFrame = markNamedPart(makeMesh('sheriff_front_door', makeRecessedPanel(1.04 * S, 1.72 * S, 0.22 * S, 0.10 * S, 0.14 * S, 0.02 * S), matTimber));
    doorFrame.position.set(doorX, doorCenterY, doorZ);
    animGroup.add(doorFrame);

    const doorGlass = makeMesh('sheriff_door_pane', makeRoundedBox(0.46 * S, 0.52 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    doorGlass.position.set(doorX, doorCenterY + 0.28 * S, doorZ + 0.01 * S);
    const doorKnob = makeMesh('sheriff_door_knob', makeSmoothBlob(0.05 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
    doorKnob.position.set(doorX + 0.30 * S, doorCenterY - 0.06 * S, doorZ + 0.06 * S);
    animGroup.add(doorGlass, doorKnob);

    const wantedBoard = makeMesh('sheriff_wanted_board', makeRoundedBox(0.46 * S, 0.56 * S, 0.04 * S, 0.01 * S, 1, 2.5), matTimber);
    wantedBoard.position.set(doorX - 0.84 * S, porchTopY + 1.18 * S, doorZ + 0.02 * S);
    animGroup.add(wantedBoard);

    const wantedMat = makeCanvasDecal('mat_sheriff_wanted_poster', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#EBD8B0';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6E4726';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#4A2B16';
        ctx2d.font = 'bold 54px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('WANTED', w * 0.5, 68, w - 44);
        ctx2d.fillStyle = '#3B281E';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.52, 46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillRect(w * 0.24, h * 0.34, w * 0.52, 16);
        ctx2d.fillRect(w * 0.33, h * 0.21, w * 0.34, 38);
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.fillText('$500', w * 0.5, h - 42, w - 44);
    }, { width: 256, height: 320, roughness: 0.72, metalness: 0.02 });
    mountSurfaceDecal('sheriff_wanted_decal', wantedBoard, wantedMat, [0.40 * S, 0.50 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    const winFrameGeo = makeRecessedPanel(0.86 * S, 0.88 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.68 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.98 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.44 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const officeWindows = [
        [1, L.officeX + 0.92 * S, L.officeZ + L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ, false],
        [2, L.officeX - 0.55 * S, L.officeZ - (L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ, true],
        [3, L.officeX + 0.65 * S, L.officeZ - (L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ, false],
        [4, L.officeX - (L.wallW * 0.5 * taperAtWin + 0.02 * S), L.officeZ + 0.15 * S, -Math.PI * 0.5, -slopeX, false]
    ];
    if (!L.hasJailAnnex) {
        officeWindows.push([5, L.officeX + (L.wallW * 0.5 * taperAtWin + 0.02 * S), L.officeZ + 0.10 * S, Math.PI * 0.5, -slopeX, true]);
    }

    const barGeo = makeRoundedBox(0.036 * S, 0.72 * S, 0.036 * S, 0.01 * S, 1, 2.6);
    for (const [wi, wx, wz, ry, tilt, barred] of officeWindows) {
        const wf = makeMesh(`sheriff_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`sheriff_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`sheriff_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.44 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
        if (barred) {
            for (const bx of [-0.18 * S, 0, 0.18 * S]) {
                const bar = makeMesh(`sheriff_win_bar_${wi}_${bx < 0 ? 'l' : bx > 0 ? 'r' : 'm'}`, barGeo, matIron);
                bar.position.set(
                    wx + Math.cos(ry) * bx + Math.sin(ry) * 0.055 * S,
                    winY,
                    wz - Math.sin(ry) * bx + Math.cos(ry) * 0.055 * S
                );
                bar.rotation.y = ry;
                animGroup.add(bar);
            }
        }
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();

    const stoveX = L.officeX - L.wallW * 0.30;
    const stoveZ = L.officeZ - L.wallD * 0.24;
    const stoveBaseY = roofBaseY + L.pitchH * 0.58;
    const stovePipeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.14 * S],
        [0.11 * S, 0.16 * S], [0.11 * S, 1.08 * S],
        [0.17 * S, 1.12 * S], [0.17 * S, 1.22 * S], [0, 1.24 * S]
    ], 14);
    const stovePipe = markNamedPart(makeMesh('sheriff_stovepipe', stovePipeGeo, matIron));
    stovePipe.position.set(stoveX, stoveBaseY, stoveZ);
    animGroup.add(stovePipe);

    const annexNodes = [];
    if (L.hasJailAnnex) {
        const annexWalls = markNamedPart(makeMesh('sheriff_jail_annex', makeRoundedBox(L.annexW, L.annexH, L.annexD, 0.06 * S, 2, 2.45, 0.95), matStone));
        annexWalls.position.set(L.annexX, wallBaseY + L.annexH * 0.5, L.annexZ);
        const annexRoof = makeMesh('sheriff_jail_roof', makeRoundedBox(L.annexW + 0.18 * S, 0.18 * S, L.annexD + 0.18 * S, 0.035 * S, 2, 2.5), matRoof);
        annexRoof.position.set(L.annexX, wallBaseY + L.annexH + 0.06 * S, L.annexZ);
        const annexParapet = makeMesh('sheriff_jail_parapet', makeRoundedBox(L.annexW + 0.10 * S, 0.22 * S, 0.18 * S, 0.03 * S, 2, 2.5), matStone);
        annexParapet.position.set(L.annexX, wallBaseY + L.annexH + 0.22 * S, L.annexZ + L.annexD * 0.5 - 0.02 * S);
        animGroup.add(annexWalls, annexRoof, annexParapet);
        annexNodes.push(annexWalls, annexRoof);

        const jailWinGeo = makeRecessedPanel(0.76 * S, 0.72 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.015 * S);
        const jailGlowGeo = makeRoundedBox(0.56 * S, 0.52 * S, 0.04 * S, 0.01 * S, 1, 2.6);
        const jWinY = wallBaseY + 1.32 * S;
        const jailWinSpots = [
            [1, L.annexX + L.annexW * 0.5 - 0.01 * S, L.annexZ, Math.PI * 0.5],
            [2, L.annexX + 0.06 * S, L.annexZ + L.annexD * 0.5 - 0.01 * S, 0]
        ];
        for (const [ji, jx, jz, jry] of jailWinSpots) {
            const jwf = makeMesh(`jail_win_frame_${ji}`, jailWinGeo, matIron);
            jwf.position.set(jx, jWinY, jz);
            jwf.rotation.y = jry;
            const jwg = makeMesh(`jail_win_glass_${ji}`, jailGlowGeo, matGlow, false);
            jwg.position.set(jx + Math.sin(jry) * 0.02 * S, jWinY, jz + Math.cos(jry) * 0.02 * S);
            jwg.rotation.y = jry;
            animGroup.add(jwf, jwg);
            for (const bx of [-0.16 * S, 0, 0.16 * S]) {
                const jb = makeMesh(`jail_bar_${ji}_${bx < 0 ? 'l' : bx > 0 ? 'r' : 'm'}`, barGeo, matIron);
                jb.position.set(
                    jx + Math.cos(jry) * bx + Math.sin(jry) * 0.055 * S,
                    jWinY,
                    jz - Math.sin(jry) * bx + Math.cos(jry) * 0.055 * S
                );
                jb.rotation.y = jry;
                animGroup.add(jb);
            }
        }
        jailWinGeo.dispose();
        jailGlowGeo.dispose();
    }
    barGeo.dispose();

    if (L.hasPorchProps) {
        const lanX = doorX + 0.62 * S;
        const lanZ = porchPostZ - 0.12 * S;
        const lanTopY = porchRoofY - 0.10 * S;
        makeStrutBetween('porch_lantern_chain', [lanX, lanTopY, lanZ], [lanX, lanTopY - 0.26 * S, lanZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const lanCap = makeMesh('porch_lantern_cap', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.09 * S, 0.09 * S], [0, 0.11 * S]], 10), matIron);
        lanCap.position.set(lanX, lanTopY - 0.34 * S, lanZ);
        const lanGlow = markNamedPart(makeMesh('porch_lantern_glow', makeRoundedBox(0.14 * S, 0.20 * S, 0.14 * S, 0.02 * S, 1, 2.5), matGlow, false));
        lanGlow.position.set(lanX, lanTopY - 0.44 * S, lanZ);
        const lanBot = makeMesh('porch_lantern_base', makeRoundedBox(0.16 * S, 0.04 * S, 0.16 * S, 0.01 * S, 1, 2.5), matIron);
        lanBot.position.set(lanX, lanTopY - 0.55 * S, lanZ);
        animGroup.add(lanCap, lanGlow, lanBot);

        const hitchZ = Math.min(porchZ + L.porchD * 0.5 + 0.38 * S, L.plinthD * 0.5 - 0.24 * S);
        const hitchXCenter = clamp(L.officeX + L.wallW * 0.26, -(L.plinthW * 0.5 - 0.72 * S), L.plinthW * 0.5 - 0.72 * S, L.officeX + 0.9 * S);
        const hPostGeo = makeRoundedBox(0.10 * S, 0.88 * S, 0.10 * S, 0.02 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const hp = makeMesh(`hitching_post_${sgn > 0 ? 'l' : 'r'}`, hPostGeo, matTimber);
            hp.position.set(hitchXCenter + sgn * 0.46 * S, L.plinthH + 0.42 * S, hitchZ);
            animGroup.add(hp);
        }
        hPostGeo.dispose();
        const hitchBar = markNamedPart(makeMesh('hitching_rail', makeRoundedBox(1.16 * S, 0.09 * S, 0.09 * S, 0.02 * S, 1, 2.5), matTimber));
        hitchBar.position.set(hitchXCenter, L.plinthH + 0.78 * S, hitchZ);
        animGroup.add(hitchBar);

        const barrelX = clamp(L.hasJailAnnex ? L.annexX + 0.12 * S : L.officeX + L.wallW * 0.5 + 0.32 * S, -(L.plinthW * 0.5 - 0.38 * S), L.plinthW * 0.5 - 0.38 * S, L.officeX + 1.8 * S);
        const barrelZ = clamp(L.hasJailAnnex ? L.annexZ + L.annexD * 0.5 + 0.38 * S : L.officeZ + 0.25 * S, -(L.plinthD * 0.5 - 0.42 * S), L.plinthD * 0.5 - 0.42 * S, 0.6 * S);
        const barrelGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.29 * S, 0.22 * S], [0.30 * S, 0.42 * S],
            [0.27 * S, 0.66 * S], [0.24 * S, 0.78 * S], [0, 0.78 * S]
        ], 14);
        const barrel = markNamedPart(makeMesh('sheriff_water_barrel', barrelGeo, matTimber));
        barrel.position.set(barrelX, L.plinthH - 0.02 * S, barrelZ);
        animGroup.add(barrel);
        for (const [hi, hy, hr] of [[1, 0.18 * S, 0.295 * S], [2, 0.58 * S, 0.285 * S]]) {
            const hoop = makeMesh(`barrel_hoop_${hi}`, makeLatheProfile([[hr - 0.01 * S, 0], [hr + 0.012 * S, 0], [hr + 0.012 * S, 0.05 * S], [hr - 0.01 * S, 0.05 * S]], 14), matIron);
            hoop.position.set(barrelX, L.plinthH + hy, barrelZ);
            animGroup.add(hoop);
        }

        const cacX = -(L.plinthW * 0.5 - 0.44 * S);
        const cacZ = Math.min(porchZ + 0.36 * S, L.plinthD * 0.5 - 0.48 * S);
        const cacTrunk = markNamedPart(makeMesh('sheriff_cactus_trunk', makeTaperedTube([[0, 0, 0], [0, 0.65 * S, 0], [0, 1.18 * S, 0]], [0.16 * S, 0.15 * S, 0.12 * S], 8, 10, { capEnds: true }), matCactus));
        cacTrunk.position.set(cacX, L.plinthH - 0.03 * S, cacZ);
        const cacArmL = makeMesh('sheriff_cactus_arm_l', makeTaperedTube([[0, 0.48 * S, 0], [0.24 * S, 0.52 * S, 0], [0.26 * S, 0.88 * S, 0]], [0.10 * S, 0.095 * S, 0.08 * S], 8, 8, { capEnds: true }), matCactus);
        cacArmL.position.set(cacX, L.plinthH - 0.03 * S, cacZ);
        const cacArmR = makeMesh('sheriff_cactus_arm_r', makeTaperedTube([[0, 0.38 * S, 0], [-0.22 * S, 0.42 * S, 0.04 * S], [-0.24 * S, 0.72 * S, 0.04 * S]], [0.095 * S, 0.09 * S, 0.075 * S], 8, 8, { capEnds: true }), matCactus);
        cacArmR.position.set(cacX, L.plinthH - 0.03 * S, cacZ);
        const rock = makeMesh('sheriff_desert_rock', makeSmoothBlob(0.24 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.35, scaleY: 0.68, scaleZ: 1.05 }), matStone);
        rock.position.set(cacX + 0.24 * S, L.plinthH + 0.08 * S, cacZ + 0.22 * S);
        animGroup.add(cacTrunk, cacArmL, cacArmR, rock);
    }

    addSocket('front_entry', animGroup, [doorX, L.plinthH, porchZ + L.porchD * 0.5 + 0.42 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [L.officeX, roofBaseY + L.pitchH + 0.16 * S, L.officeZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.officeX + 0.92 * S, porchTopY + 1.56 * S, doorZ + 0.12 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([officeWalls, falseFront, mainRoof, boardwalk], { name: 'col_sheriff_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (annexNodes.length > 0) {
        addAutoCollider(annexNodes, { name: 'col_sheriff_annex', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }
    addAutoCollider(plinth, { name: 'col_sheriff_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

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