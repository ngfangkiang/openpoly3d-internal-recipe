// Asset: ironing_board_folding | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Ergonomic folding ironing board with exact scissor X-leg kinematics, height-release lever,
// cantilevered iron rest + slide-out accessory tray, quilted cover decal, and optional hero steam iron.

export const meta = {
    id: 'ironing_board_folding',
    name: 'Folding Ironing Board',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['folding_table', 'laundry_station', 'surface_placement', 'openable_tray'],
    sceneTags: ['ironing_board', 'folding', 'laundry', 'interior', 'furniture', 'household', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nordic_linen', options: ['nordic_linen', 'mint_laundry', 'charcoal_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boardLength: { type: 'number', group: 'proportion', default: 1.28, min: 1.08, max: 1.48, step: 0.10 },
        hasSteamIron: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 0.80, step: 0.16 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nordic Linen Station', values: { colorway: 'nordic_linen', accentColor: '', boardLength: 1.28, hasSteamIron: true, foldAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mint Board', values: { colorway: 'mint_laundry', accentColor: '', boardLength: 1.08, hasSteamIron: false, foldAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Pro Wide Tailor', values: { colorway: 'charcoal_pro', accentColor: '', boardLength: 1.48, hasSteamIron: true, foldAmount: 0.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Folded Standby', values: { colorway: 'charcoal_pro', accentColor: '#00E5FF', boardLength: 1.28, hasSteamIron: true, foldAmount: 0.64, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Half-Folded Bare Board', values: { colorway: 'mint_laundry', accentColor: '#FF9E2C', boardLength: 1.38, hasSteamIron: false, foldAmount: 0.32, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['laundry_hamper_woven', 'clothes_drying_rack', 'washing_machine_frontload', 'standing_garment_steamer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nordic_linen', 'mint_laundry', 'charcoal_pro'], 'nordic_linen');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boardLength = clamp(options.boardLength, 1.08, 1.48, 1.28);
    const hasSteamIron = options.hasSteamIron !== undefined ? Boolean(options.hasSteamIron) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 0.80, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boardLength, hasSteamIron, foldAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nordic_linen: { cover: '#E8DFD1', trim: '#2F6FD6', frame: '#DCE2E8', metal: '#B8C4D0', rubber: '#3A414A', iron: '#EEF4FA', tank: '#8FD3F4', glow: '#FF9E2C' },
        mint_laundry: { cover: '#D6EFE6', trim: '#3B8C5A', frame: '#F2F5F7', metal: '#C2CDD8', rubber: '#46505A', iron: '#F7F2E8', tank: '#7DD3C8', glow: '#FF9E2C' },
        charcoal_pro: { cover: '#525964', trim: '#D4A24C', frame: '#2E343E', metal: '#B8C4D0', rubber: '#22262E', iron: '#3A414A', tank: '#68B8E8', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.nordic_linen;
    const glowHex = resolveHex(accentColor, pal.glow);

    const thetaOpen = 0.94;
    const thetaMin = 0.30;
    const thetaCur = thetaOpen - (thetaOpen - thetaMin) * foldAmount;
    const dTheta = thetaOpen - thetaCur;

    const footRadius = 0.022 * S;
    const boardThick = 0.040 * S;
    const underDeckH = 0.018 * S;
    const deployTopY = 0.82 * S;
    const hingeDropFromTop = boardThick + underDeckH + 0.012 * S;
    const legLen = (deployTopY - hingeDropFromTop - footRadius) / Math.sin(thetaOpen);
    const yHingeCur = footRadius + legLen * Math.sin(thetaCur);
    const boardTopY = yHingeCur + hingeDropFromTop;

    const L = strictLayout({
        S,
        boardL: boardLength * S,
        boardW: 0.39 * S,
        boardThick,
        underDeckH,
        boardTopY,
        yHingeCur,
        footRadius,
        legLen,
        thetaOpen,
        thetaCur,
        dTheta,
        xFixed: 0.28 * boardLength * S,
        xSlideCur: 0.28 * boardLength * S - legLen * Math.cos(thetaCur),
        zLegOuter: 0.148 * S,
        zLegInner: 0.112 * S,
        rLeg: 0.013 * S,
        rFootBar: 0.014 * S,
        rHub: 0.016 * S,
        restW: 0.23 * S,
        restD: 0.31 * S,
        restH: 0.026 * S,
        trayW: 0.19 * S,
        trayH: 0.044 * S,
        trayD: 0.23 * S,
        trayStroke: 0.16 * S,
        smooth: roleProfile.smoothness || 2.4
    });

    const matCover = makeMat('mat_board_cover', 'cloth_accent', { color: pal.cover, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_cover_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matFrame = makeMat('mat_frame_steel', 'primary_surface', { color: pal.frame, roughness: 0.42, metalness: 0.26, hdrMetalness: 0.52 });
    const matMetal = makeMat('mat_metal_chrome', 'metal_hardware', { color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90 });
    const matRubber = makeMat('mat_rubber_feet', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matIron = makeMat('mat_iron_body', 'primary_surface', { color: pal.iron, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.35 });
    const matTank = makeMat('mat_iron_tank', 'glass_clear', {
        color: pal.tank, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_iron_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matQuiltDecal = makeCanvasDecal('mat_board_quilt_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(70, 82, 98, 0.20)';
        ctx.lineWidth = 3;
        const step = 48;
        for (let x = -h; x < w + h; x += step) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + h, h); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(x + h, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(47, 111, 214, 0.36)';
        ctx.lineWidth = 5;
        ctx.setLineDash([14, 10]);
        ctx.strokeRect(22, 20, w - 44, h - 40);
        ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(58, 65, 74, 0.35)';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('PRESS ZONE · 200°C MAX', 36, h - 32, w - 72);
    }, { width: 512, height: 256, roughness: 0.85, metalness: 0.0, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nordic_linen;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_board_cover) matByName.mat_board_cover.color.set(p.cover);
        if (matByName.mat_cover_trim) matByName.mat_cover_trim.color.set(p.trim);
        if (matByName.mat_frame_steel) matByName.mat_frame_steel.color.set(p.frame);
        if (matByName.mat_metal_chrome) matByName.mat_metal_chrome.color.set(p.metal);
        if (matByName.mat_rubber_feet) matByName.mat_rubber_feet.color.set(p.rubber);
        if (matByName.mat_iron_body) matByName.mat_iron_body.color.set(p.iron);
        if (matByName.mat_iron_tank) matByName.mat_iron_tank.color.set(p.tank);
        if (matByName.mat_iron_glow) {
            matByName.mat_iron_glow.color.set(g);
            setDayEmissive(matByName.mat_iron_glow, g, 0.22);
            setNightEmissive(matByName.mat_iron_glow, g, 1.55);
        }
    });

    const makeBoardProfile = (halfL, halfW) => [
        [-halfL, -halfW * 0.94],
        [-halfL * 0.96, -halfW],
        [halfL * 0.24, -halfW],
        [halfL * 0.58, -halfW * 0.82],
        [halfL * 0.86, -halfW * 0.44],
        [halfL, -halfW * 0.16],
        [halfL, halfW * 0.16],
        [halfL * 0.86, halfW * 0.44],
        [halfL * 0.58, halfW * 0.82],
        [halfL * 0.24, halfW],
        [-halfL * 0.96, halfW],
        [-halfL, halfW * 0.94]
    ];

    const boardGroup = makeGroup('board_deck_assembly');
    boardGroup.position.set(0, L.boardTopY, 0);
    animGroup.add(boardGroup);

    const halfL = L.boardL * 0.5;
    const halfW = L.boardW * 0.5;

    const coverGeo = makeBeveledExtrude(makeBoardProfile(halfL, halfW), L.boardThick, 0.012 * S, {
        axis: 'y', cornerRadius: 0.032 * S, cornerSegments: 4, bevelSegments: 3
    });
    const boardCover = markNamedPart(makeMesh('board_cover_top', coverGeo, matCover));
    boardCover.position.set(0, -L.boardThick * 0.5, 0);
    boardGroup.add(boardCover);

    mountSurfaceDecal('board_quilt_pattern', boardCover, matQuiltDecal, [L.boardL * 0.72, L.boardW * 0.76], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [-0.08 * S, 0], conformToSurface: 'auto'
    });

    const pipingGeo = makeBeveledExtrude(makeBoardProfile(halfL - 0.006 * S, halfW - 0.006 * S), 0.014 * S, 0.004 * S, {
        axis: 'y', cornerRadius: 0.028 * S, cornerSegments: 3, bevelSegments: 2
    });
    const boardPiping = makeMesh('board_cover_piping', pipingGeo, matTrim);
    boardPiping.position.set(0, -L.boardThick - 0.004 * S, 0);
    boardGroup.add(boardPiping);

    const deckGeo = makeBeveledExtrude(makeBoardProfile(halfL - 0.022 * S, halfW - 0.022 * S), L.underDeckH, 0.004 * S, {
        axis: 'y', cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 2
    });
    const underDeck = markNamedPart(makeMesh('board_under_deck', deckGeo, matFrame));
    underDeck.position.set(0, -L.boardThick - L.underDeckH * 0.5 - 0.002 * S, 0);
    boardGroup.add(underDeck);

    const railLen = L.boardL * 0.62;
    const ratchetRail = markNamedPart(makeMesh(
        'board_ratchet_rail',
        makeRecessedPanel(railLen, 0.024 * S, 0.068 * S, 0.012 * S, 0.014 * S, 0.003 * S, { upAxis: '-y' }),
        matMetal
    ));
    ratchetRail.position.set(-0.08 * S, -L.boardThick - L.underDeckH - 0.008 * S, 0);
    boardGroup.add(ratchetRail);

    for (let i = 0; i < 4; i++) {
        const tx = -0.32 * S + i * 0.14 * S;
        const tooth = makeMesh(`board_ratchet_stop_${i + 1}`, makeRoundedBox(0.016 * S, 0.012 * S, 0.042 * S, 0.003 * S, 1, 2.5), matRubber);
        tooth.position.set(tx, -L.boardThick - L.underDeckH - 0.014 * S, 0);
        boardGroup.add(tooth);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bracket = makeMesh(`board_hinge_bracket_${tag}`, makeRoundedBox(0.056 * S, 0.032 * S, 0.022 * S, 0.004 * S, 1, 2.5), matMetal);
        bracket.position.set(L.xFixed, -L.boardThick - L.underDeckH - 0.010 * S, sgn * L.zLegOuter);
        boardGroup.add(bracket);
    }

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', boardGroup, [-halfL * 0.62, -L.boardThick - L.underDeckH - 0.014 * S, 0.085 * S], {
        role: 'latch_lever', kind: 'rigid_pivot', axes: ['z'],
        limitsDeg: { z: [-32, 0] }, defaultOpenRatio: foldAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [0, 0, -foldAmount * 0.42] });
    const leverArm = makeMesh('height_release_lever', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.5)), matMetal);
    leverArm.position.set(-0.068 * S, 0, 0);
    const gripGeo = makeLatheProfile([[0, 0], [0.013 * S, 0.004 * S], [0.015 * S, 0.038 * S], [0.012 * S, 0.072 * S], [0, 0.076 * S]], 10);
    const leverGrip = makeMesh('height_release_grip', gripGeo, matRubber);
    leverGrip.rotation.z = Math.PI * 0.5;
    leverGrip.position.set(-0.095 * S, 0, 0);
    leverOff.add(leverArm, leverGrip);
    gripGeo.dispose();

    const restX = -halfL - L.restW * 0.52;
    const ironRestGroup = makeGroup('iron_rest_assembly');
    ironRestGroup.position.set(restX, -0.016 * S, 0);
    boardGroup.add(ironRestGroup);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `iron_rest_rail_${tag}`,
            [L.restW * 0.5 + 0.14 * S, -L.boardThick * 0.65, sgn * 0.115 * S],
            [-L.restW * 0.36, -0.008 * S, sgn * 0.115 * S],
            0.009 * S, matFrame, { parent: ironRestGroup, embed: 0.014 * S }
        );
    }

    const restTray = markNamedPart(makeMesh(
        'iron_rest_tray',
        makeRecessedPanel(L.restW, L.restH, L.restD, 0.016 * S, 0.015 * S, 0.005 * S, { upAxis: '+y' }),
        matFrame
    ));
    ironRestGroup.add(restTray);

    const restFloorY = L.restH * 0.5 - 0.015 * S;
    for (let i = -1; i <= 1; i++) {
        const pad = makeMesh(`iron_rest_silicone_${i + 2}`, makeRoundedBox(L.restW * 0.72, 0.009 * S, 0.022 * S, 0.003 * S, 1, 2.6), matRubber);
        pad.position.set(0, restFloorY + 0.0045 * S, i * 0.072 * S);
        ironRestGroup.add(pad);
    }

    const hangerBar = makeMesh(
        'garment_hanger_bar',
        makeTaperedTube([
            [-L.restW * 0.48, -0.004 * S, -L.restD * 0.42],
            [-L.restW * 0.64, -0.004 * S, -L.restD * 0.36],
            [-L.restW * 0.64, -0.004 * S, L.restD * 0.36],
            [-L.restW * 0.48, -0.004 * S, L.restD * 0.42]
        ], 0.0065 * S, 16, 8),
        matMetal
    );
    ironRestGroup.add(hangerBar);

    const cordMinder = makeMesh(
        'iron_cord_minder',
        makeTaperedTube([
            [0.02 * S, 0, -L.restD * 0.46],
            [0.02 * S, 0.14 * S, -L.restD * 0.52],
            [0.03 * S, 0.25 * S, -L.restD * 0.44],
            [0.05 * S, 0.28 * S, -L.restD * 0.35]
        ], 0.0045 * S, 14, 8),
        matMetal
    );
    const cordLoop = makeMesh('iron_cord_loop', new THREE.TorusGeometry(0.015 * S, 0.004 * S, 6, 12), matTrim);
    cordLoop.position.set(0.054 * S, 0.285 * S, -L.restD * 0.34);
    ironRestGroup.add(cordMinder, cordLoop);

    const trayPivot = markNamedPart(mountPivotAtLocal('tray_slide_pivot', ironRestGroup, [0, -L.restH * 0.5 - L.trayH * 0.5 - 0.004 * S, 0], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: foldAmount * 0.5
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'tray_slide_offset', { pos: [0, 0, foldAmount * 0.5 * L.trayStroke] });
    const trayBox = markNamedPart(makeMesh(
        'accessory_tray_box',
        makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.012 * S, L.trayH * 0.72, 0.004 * S, { upAxis: '+y' }),
        matFrame
    ));
    const trayHandle = makeMesh('accessory_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matMetal);
    trayHandle.position.set(0, 0, L.trayD * 0.5 + 0.008 * S);
    trayOff.add(trayBox, trayHandle);

    if (hasSteamIron) {
        const ironGroup = makeGroup('steam_iron_hero');
        ironGroup.position.set(0.008 * S, restFloorY + 0.009 * S, 0);
        ironGroup.rotation.set(0, 0.14, 0);
        ironRestGroup.add(ironGroup);

        const solePts = [
            [-0.088 * S, -0.052 * S],
            [0.012 * S, -0.056 * S],
            [0.068 * S, -0.036 * S],
            [0.105 * S, 0],
            [0.068 * S, 0.036 * S],
            [0.012 * S, 0.056 * S],
            [-0.088 * S, 0.052 * S]
        ];
        const soleGeo = makeBeveledExtrude(solePts, 0.012 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.012 * S, cornerSegments: 3, bevelSegments: 2 });
        const solePlate = markNamedPart(makeMesh('steam_iron_soleplate', soleGeo, matMetal));
        solePlate.position.set(0, 0.006 * S, 0);
        ironGroup.add(solePlate);

        const bodyPts = [
            [-0.082 * S, -0.046 * S],
            [0.008 * S, -0.050 * S],
            [0.058 * S, -0.030 * S],
            [0.092 * S, 0],
            [0.058 * S, 0.030 * S],
            [0.008 * S, 0.050 * S],
            [-0.082 * S, 0.046 * S]
        ];
        const lowerBodyGeo = makeBeveledExtrude(bodyPts, 0.042 * S, 0.009 * S, { axis: 'y', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2 });
        const ironBody = markNamedPart(makeMesh('steam_iron_body', lowerBodyGeo, matIron));
        ironBody.position.set(0, 0.030 * S, 0);
        ironGroup.add(ironBody);

        const waterCore = makeMesh('steam_iron_water_core', makeRoundedBox(0.088 * S, 0.024 * S, 0.054 * S, 0.010 * S, 2, 2.4), matTrim);
        waterCore.position.set(0.008 * S, 0.054 * S, 0);
        const tankShell = makeMesh('steam_iron_water_tank', makeRoundedBox(0.112 * S, 0.034 * S, 0.072 * S, 0.014 * S, 2, 2.4), matTank, false);
        tankShell.position.set(0.008 * S, 0.056 * S, 0);
        ironGroup.add(waterCore, tankShell);

        const handleGeo = makeTaperedTube([
            [0.056 * S, 0.062 * S, 0],
            [0.034 * S, 0.114 * S, 0],
            [-0.028 * S, 0.118 * S, 0],
            [-0.076 * S, 0.092 * S, 0],
            [-0.074 * S, 0.044 * S, 0]
        ], [0.014 * S, 0.016 * S, 0.015 * S, 0.014 * S, 0.013 * S], 18, 10, { profile: 'd_trim', normalHint: [0, 1, 0], aspect: 1.25 });
        const ironHandle = markNamedPart(makeMesh('steam_iron_handle', handleGeo, matIron));
        ironGroup.add(ironHandle);

        const dialGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.014 * S], [0.014 * S, 0.018 * S], [0, 0.018 * S]], 12);
        const tempDial = makeMesh('steam_iron_temp_dial', dialGeo, matRubber);
        tempDial.position.set(-0.010 * S, 0.072 * S, 0);
        ironGroup.add(tempDial);
        dialGeo.dispose();

        const btnSteam = makeMesh('steam_iron_btn_steam', makeRoundedBox(0.020 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5), matTrim);
        btnSteam.position.set(0.022 * S, 0.125 * S, -0.011 * S);
        const btnSpray = makeMesh('steam_iron_btn_spray', makeRoundedBox(0.020 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5), matTrim);
        btnSpray.position.set(0.022 * S, 0.125 * S, 0.011 * S);
        const heatLed = makeMesh('steam_iron_heat_led', makeRoundedBox(0.012 * S, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.5), matGlow, false);
        heatLed.position.set(-0.078 * S, 0.088 * S, 0);
        const cordBoot = makeMesh(
            'steam_iron_cord_boot',
            makeTaperedTube([
                [-0.076 * S, 0.056 * S, 0],
                [-0.104 * S, 0.064 * S, -0.022 * S],
                [-0.118 * S, 0.086 * S, -0.048 * S]
            ], [0.010 * S, 0.007 * S, 0.005 * S], 10, 8),
            matRubber
        );
        ironGroup.add(btnSteam, btnSpray, heatLed, cordBoot);
    }

    const dxOpen = L.legLen * Math.cos(L.thetaOpen);
    const dyOpen = L.legLen * Math.sin(L.thetaOpen);

    const footCapGeo = makeLatheProfile([
        [0, 0], [L.footRadius, 0.003 * S], [L.footRadius, 0.042 * S],
        [L.rFootBar * 1.15, 0.048 * S], [0, 0.048 * S]
    ], 10);
    const hubBoltGeo = makeLatheProfile([
        [0, 0], [L.rHub, 0.002 * S], [L.rHub, 0.012 * S],
        [L.rHub * 0.65, 0.018 * S], [0, 0.018 * S]
    ], 10);

    const legAPivot = markNamedPart(mountPivotAtLocal('leg_scissor_a_pivot', animGroup, [L.xFixed, L.yHingeCur, 0], {
        role: 'scissor_leg_fixed', kind: 'rigid_pivot', axes: ['z'],
        limitsDeg: { z: [-45, 0] }, defaultOpenRatio: foldAmount
    }));
    const legAOff = makeOffsetGroup(legAPivot, 'leg_a_fold_offset', { rot: [0, 0, -L.dTheta] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `leg_a_strut_${tag}`,
            [0, 0, sgn * L.zLegOuter],
            [-dxOpen, -dyOpen, sgn * L.zLegOuter],
            L.rLeg, matFrame, { parent: legAOff, embed: 0.012 * S }
        );
        const capA = makeMesh(`foot_cap_a_${tag}`, footCapGeo, matRubber);
        capA.rotation.x = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        capA.position.set(-dxOpen, -dyOpen, sgn * (L.zLegOuter + 0.056 * S));
        legAOff.add(capA);

        const hubBolt = makeMesh(`scissor_hub_bolt_${tag}`, hubBoltGeo, matMetal);
        hubBolt.rotation.x = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        hubBolt.position.set(-dxOpen * 0.5, -dyOpen * 0.5, sgn * (L.zLegOuter + L.rLeg * 0.65));
        legAOff.add(hubBolt);
    }
    makeStrutBetween('leg_a_top_axle', [0, 0, -L.zLegOuter], [0, 0, L.zLegOuter], L.rLeg * 0.85, matMetal, { parent: legAOff, embed: 0.010 * S });
    makeStrutBetween('leg_a_mid_brace', [-dxOpen * 0.5, -dyOpen * 0.5, -L.zLegOuter], [-dxOpen * 0.5, -dyOpen * 0.5, L.zLegOuter], L.rLeg * 0.78, matMetal, { parent: legAOff, embed: 0.010 * S });
    makeStrutBetween('leg_a_foot_tbar', [-dxOpen, -dyOpen, -(L.zLegOuter + 0.052 * S)], [-dxOpen, -dyOpen, L.zLegOuter + 0.052 * S], L.rFootBar, matFrame, { parent: legAOff, embed: 0.012 * S });

    const legBPivot = markNamedPart(mountPivotAtLocal('leg_scissor_b_pivot', animGroup, [L.xSlideCur, L.yHingeCur, 0], {
        role: 'scissor_leg_slide', kind: 'rigid_pivot', axes: ['z'],
        limitsDeg: { z: [0, 45] }, defaultOpenRatio: foldAmount
    }));
    const legBOff = makeOffsetGroup(legBPivot, 'leg_b_fold_offset', { rot: [0, 0, L.dTheta] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `leg_b_strut_${tag}`,
            [0, 0, sgn * L.zLegInner],
            [dxOpen, -dyOpen, sgn * L.zLegInner],
            L.rLeg, matFrame, { parent: legBOff, embed: 0.012 * S }
        );
        const capB = makeMesh(`foot_cap_b_${tag}`, footCapGeo, matRubber);
        capB.rotation.x = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        capB.position.set(dxOpen, -dyOpen, sgn * (L.zLegOuter + 0.056 * S));
        legBOff.add(capB);
    }
    makeStrutBetween('leg_b_slide_axle', [0, 0, -L.zLegInner], [0, 0, L.zLegInner], L.rLeg * 0.90, matMetal, { parent: legBOff, embed: 0.010 * S });
    const slideCarriage = makeMesh('leg_b_ratchet_carriage', makeRoundedBox(0.036 * S, 0.024 * S, 0.058 * S, 0.005 * S, 1, 2.5), matRubber);
    slideCarriage.position.set(0, 0.006 * S, 0);
    legBPivot.add(slideCarriage);
    makeStrutBetween('leg_b_lower_brace', [dxOpen * 0.72, -dyOpen * 0.72, -L.zLegInner], [dxOpen * 0.72, -dyOpen * 0.72, L.zLegInner], L.rLeg * 0.75, matFrame, { parent: legBOff, embed: 0.010 * S });
    makeStrutBetween('leg_b_foot_tbar', [dxOpen, -dyOpen, -(L.zLegOuter + 0.052 * S)], [dxOpen, -dyOpen, L.zLegOuter + 0.052 * S], L.rFootBar, matFrame, { parent: legBOff, embed: 0.012 * S });

    footCapGeo.dispose();
    hubBoltGeo.dispose();

    addSocket('tabletop_center', boardGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', boardGroup, [0.16 * S, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', ironRestGroup, [0, restFloorY + 0.009 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addSocket('interior_socket', trayOff, [0, 0, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(boardGroup, { name: 'col_ironing_board_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_ironing_board_stand', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}