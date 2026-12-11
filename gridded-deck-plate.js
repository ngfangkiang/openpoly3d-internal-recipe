// Asset: gridded_deck_plate | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// 2.0m modular industrial gridded deck plate with recessed bearing grating, sub-floor conduits, and corner tie-down clamps.
export const meta = {
    id: 'gridded_deck_plate',
    name: 'Gridded Deck Plate',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_deck', 'tiling_floor', 'subfloor_conduit'],
    sceneTags: ['industrial', 'deck', 'plate', 'grate', 'floor', 'modular', 'catwalk', 'warehouse'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_steel', options: ['industrial_steel', 'hazard_dock', 'cleanroom_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckThickness: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.24, step: 0.02 },
        gridCells: { type: 'number', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        hasCornerClamps: { type: 'boolean', group: 'structure', default: true },
        hasUnderConduit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Industrial Deck Plate',
            values: { colorway: 'industrial_steel', accentColor: '', deckThickness: 0.18, gridCells: 4, hasCornerClamps: true, hasUnderConduit: true, nightMode: false }
        },
        compact_min: {
            label: 'Slim Bare Grate',
            values: { colorway: 'industrial_steel', accentColor: '', deckThickness: 0.14, gridCells: 3, hasCornerClamps: false, hasUnderConduit: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Duty 5-Bay Deck',
            values: { colorway: 'hazard_dock', accentColor: '', deckThickness: 0.24, gridCells: 5, hasCornerClamps: true, hasUnderConduit: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Bay Telemetry',
            values: { colorway: 'industrial_steel', accentColor: '#00E5FF', deckThickness: 0.20, gridCells: 4, hasCornerClamps: true, hasUnderConduit: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Cleanroom Slate Tile',
            values: { colorway: 'cleanroom_slate', accentColor: '#FF9E2C', deckThickness: 0.22, gridCells: 3, hasCornerClamps: true, hasUnderConduit: false, nightMode: false }
        }
    },
    relatedAssets: ['warehouse_pallet_rack', 'industrial_catwalk_railing', 'modular_bulkhead_door', 'hazard_cable_conduit_floor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_steel', 'hazard_dock', 'cleanroom_slate'], 'industrial_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckThickness = clamp(options.deckThickness, 0.14, 0.24, 0.18);
    const gridCells = clampInt(options.gridCells, 3, 5, 4);
    const hasCornerClamps = options.hasCornerClamps !== undefined ? Boolean(options.hasCornerClamps) : true;
    const hasUnderConduit = options.hasUnderConduit !== undefined ? Boolean(options.hasUnderConduit) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckThickness, gridCells, hasCornerClamps, hasUnderConduit, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        industrial_steel: {
            frame: '#525964',
            grate: '#9AA6B4',
            subfloor: '#2E333B',
            hardware: '#D4A24C',
            conduit: '#3B6E8C',
            emissive: '#FF9E2C',
            stencilBg: '#2B3038',
            stencilFg: '#E8B838'
        },
        hazard_dock: {
            frame: '#434A54',
            grate: '#AEB8C2',
            subfloor: '#262B32',
            hardware: '#D99B26',
            conduit: '#B84A39',
            emissive: '#FF9E2C',
            stencilBg: '#22262C',
            stencilFg: '#F2C12E'
        },
        cleanroom_slate: {
            frame: '#B8C4D0',
            grate: '#7A8694',
            subfloor: '#3C434E',
            hardware: '#4A5564',
            conduit: '#2F6FD6',
            emissive: '#00E5FF',
            stencilBg: '#3A434E',
            stencilFg: '#E2EDF7'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_steel;
    const glowHex = resolveHex(accentColor, pal.emissive);

    const frameW = 0.18;
    const innerSpan = 2.0 - frameW * 2;
    const panH = 0.022;
    const panTopY = -deckThickness + panH + 0.006;
    const girderTopY = -0.040;
    const girderBotY = panTopY - 0.008;
    const girderH = girderTopY - girderBotY;

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        deckH: deckThickness,
        frameW,
        innerSpan,
        ledgeW: 0.036,
        ledgeH: 0.026,
        ledgeY: -0.045,
        panH,
        panTopY,
        girderH,
        girderCy: (girderTopY + girderBotY) * 0.5,
        gridCells,
        rConduit: 0.020,
        rBolt: 0.024
    });

    const matFrame = makeMat('mat_deck_frame', 'primary_surface', {
        color: pal.frame,
        roughness: 0.56,
        metalness: 0.34,
        hdrMetalness: 0.64,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset,
        aoYRange: [-L.deckH, 0]
    });
    const matGrate = makeMat('mat_deck_grate', 'metal_hardware', {
        color: pal.grate,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset,
        aoYRange: [-L.deckH, 0]
    });
    const matSubfloor = makeMat('mat_deck_subfloor', 'secondary_trim', {
        color: pal.subfloor,
        roughness: 0.88,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [-L.deckH, 0]
    });
    const matHardware = makeMat('mat_deck_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90,
        aoYRange: [-L.deckH, 0]
    });
    const matConduit = makeMat('mat_deck_conduit', 'secondary_trim', {
        color: pal.conduit,
        roughness: 0.72,
        metalness: 0.08,
        microTexture: true,
        microKind: 'rubber',
        aoYRange: [-L.deckH, 0]
    });
    const matEmissive = makeMat('mat_deck_led', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalStencil = makeCanvasDecal('decal_deck_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stencilBg;
        ctx.fillRect(4, 4, w - 8, h - 8);
        ctx.strokeStyle = pal.stencilFg;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);

        ctx.fillStyle = pal.stencilFg;
        for (let i = 0; i < 4; i++) {
            const x0 = 20 + i * 26;
            ctx.beginPath();
            ctx.moveTo(x0, h - 18);
            ctx.lineTo(x0 + 14, h - 18);
            ctx.lineTo(x0 + 28, 18);
            ctx.lineTo(x0 + 14, 18);
            ctx.closePath();
            ctx.fill();
        }
        for (let i = 0; i < 4; i++) {
            const x0 = w - 122 + i * 26;
            ctx.beginPath();
            ctx.moveTo(x0, h - 18);
            ctx.lineTo(x0 + 14, h - 18);
            ctx.lineTo(x0 + 28, 18);
            ctx.lineTo(x0 + 14, 18);
            ctx.closePath();
            ctx.fill();
        }

        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DECK-2M // 2.5T', w * 0.5, h * 0.52, w - 260);
    }, { width: 512, height: 128, roughness: 0.62, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_steel;
        const g = rHex(applied.accentColor, p.emissive);
        if (matByName.mat_deck_frame) matByName.mat_deck_frame.color.set(p.frame);
        if (matByName.mat_deck_grate) matByName.mat_deck_grate.color.set(p.grate);
        if (matByName.mat_deck_subfloor) matByName.mat_deck_subfloor.color.set(p.subfloor);
        if (matByName.mat_deck_hardware) matByName.mat_deck_hardware.color.set(p.hardware);
        if (matByName.mat_deck_conduit) matByName.mat_deck_conduit.color.set(p.conduit);
        if (matByName.mat_deck_led) {
            matByName.mat_deck_led.color.set(g);
            setDayEmissive(matByName.mat_deck_led, g, 0.28);
            setNightEmissive(matByName.mat_deck_led, g, 1.55);
        }
    });

    // Primary outer 2.000m x 2.000m perimeter mating frame (flat X/Z edges for seamless tiling)
    const sideFrameGeo = makeRoundedBox(L.frameW, L.deckH, L.tileD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    const fbFrameGeo = makeRoundedBox(L.innerSpan, L.deckH, L.frameW, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    const frameOffset = L.tileW * 0.5 - L.frameW * 0.5;

    const frameL = markNamedPart(makeMesh('deck_frame_l', sideFrameGeo, matFrame));
    frameL.position.set(frameOffset, -L.deckH * 0.5, 0);
    const frameR = markNamedPart(makeMesh('deck_frame_r', sideFrameGeo, matFrame));
    frameR.position.set(-frameOffset, -L.deckH * 0.5, 0);
    const frameF = markNamedPart(makeMesh('deck_frame_f', fbFrameGeo, matFrame));
    frameF.position.set(0, -L.deckH * 0.5, frameOffset);
    const frameB = markNamedPart(makeMesh('deck_frame_b', fbFrameGeo, matFrame));
    frameB.position.set(0, -L.deckH * 0.5, -frameOffset);
    animGroup.add(frameL, frameR, frameF, frameB);
    sideFrameGeo.dispose();
    fbFrameGeo.dispose();

    // Recessed inner grating support ledges
    const ledgeLRGeo = makeRoundedBox(L.ledgeW, L.ledgeH, L.innerSpan, 0.006, 1, 2.5);
    const ledgeFBGeo = makeRoundedBox(L.innerSpan - (L.ledgeW - 0.008) * 2, L.ledgeH, L.ledgeW, 0.006, 1, 2.5);
    const ledgeOff = L.innerSpan * 0.5 - L.ledgeW * 0.5 + 0.008;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lSide = makeMesh(`deck_ledge_${tag}`, ledgeLRGeo, matGrate);
        lSide.position.set(sgn * ledgeOff, L.ledgeY, 0);
        const fbTag = sgn > 0 ? 'f' : 'b';
        const lFb = makeMesh(`deck_ledge_${fbTag}`, ledgeFBGeo, matGrate);
        lFb.position.set(0, L.ledgeY, sgn * ledgeOff);
        animGroup.add(lSide, lFb);
    }
    ledgeLRGeo.dispose();
    ledgeFBGeo.dispose();

    // Recessed sub-floor pan & under-deck structural cross girders
    const subfloorPan = markNamedPart(makeMesh(
        'deck_subfloor_pan',
        makeRoundedBox(L.innerSpan + 0.02, L.panH, L.innerSpan + 0.02, 0.006, 1, 2.4),
        matSubfloor
    ));
    subfloorPan.position.set(0, -L.deckH + L.panH * 0.5 + 0.006, 0);
    animGroup.add(subfloorPan);

    const girderZ = markNamedPart(makeMesh(
        'deck_girder_z',
        bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.girderH, L.innerSpan + 0.02, 0.008, 1, 2.6)),
        matFrame
    ));
    girderZ.position.set(0, L.girderCy, 0);
    const girderX = markNamedPart(makeMesh(
        'deck_girder_x',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan + 0.02, Math.max(0.024, L.girderH - 0.012), 0.044, 0.008, 1, 2.6)),
        matFrame
    ));
    girderX.position.set(0, L.girderCy - 0.006, 0);
    animGroup.add(girderZ, girderX);

    // 4 interior corner structural gussets underneath the grating
    const gussetGeo = makeRoundedBox(0.16, Math.max(0.022, L.girderH - 0.014), 0.16, 0.008, 1, 2.4);
    let gIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            gIdx++;
            const gusset = makeMesh(`deck_gusset_${gIdx}`, gussetGeo, matFrame);
            gusset.position.set(sx * 0.73, L.girderCy - 0.004, sz * 0.73);
            animGroup.add(gusset);
        }
    }
    gussetGeo.dispose();

    // Gridded deck bearing bars (Z-axis primary + X-axis stepped crossbars for zero Z-fighting)
    const barZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.028, L.innerSpan + 0.02, 0.004, 1, 2.6));
    const barXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan + 0.02, 0.014, 0.018, 0.003, 1, 2.6));
    const cellStep = L.innerSpan / (L.gridCells + 1);
    for (let i = 1; i <= L.gridCells; i++) {
        const offset = -L.innerSpan * 0.5 + i * cellStep;
        const barZ = makeMesh(`deck_grate_bar_z_${i}`, barZGeo, matGrate);
        barZ.position.set(offset, -0.018, 0);
        const barX = makeMesh(`deck_grate_bar_x_${i}`, barXGeo, matGrate);
        barX.position.set(0, -0.017, offset);
        animGroup.add(barZ, barX);
    }
    barZGeo.dispose();
    barXGeo.dispose();

    // Recessed safety edge LED indicator strips (localized <= 10% accent area)
    const ledLRGeo = makeRoundedBox(0.014, 0.012, 0.88, 0.003, 1, 2.4);
    const ledFBGeo = makeRoundedBox(0.88, 0.012, 0.014, 0.003, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ledSide = makeMesh(`deck_led_${tag}`, ledLRGeo, matEmissive, false);
        ledSide.position.set(sgn * (L.innerSpan * 0.5 + 0.002), -0.012, 0);
        const fbTag = sgn > 0 ? 'f' : 'b';
        const ledFb = makeMesh(`deck_led_${fbTag}`, ledFBGeo, matEmissive, false);
        ledFb.position.set(0, -0.012, sgn * (L.innerSpan * 0.5 + 0.002));
        animGroup.add(ledSide, ledFb);
    }
    ledLRGeo.dispose();
    ledFBGeo.dispose();

    // Optional corner tie-down lock clamps & chunky hex bolts (inset strictly inside |x|,|z| <= 0.996m)
    if (hasCornerClamps) {
        const clampPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132, 0.012, 0.132, 0.005, 1, 2.5));
        const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016, 6);
        const anchorCollarGeo = makeRoundedBox(0.052, 0.016, 0.052, 0.006, 1, 2.4);
        let cIdx = 0;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                cIdx++;
                const plate = markNamedPart(makeMesh(`deck_corner_clamp_${cIdx}`, clampPlateGeo, matHardware));
                plate.position.set(sx * 0.905, 0.001, sz * 0.905);
                const bolt = makeMesh(`deck_corner_bolt_${cIdx}`, boltGeo, matGrate);
                bolt.position.set(sx * 0.905, 0.009, sz * 0.905);
                const collar = makeMesh(`deck_corner_collar_${cIdx}`, anchorCollarGeo, matHardware);
                collar.position.set(sx * 0.79, -0.010, sz * 0.79);
                animGroup.add(plate, bolt, collar);
            }
        }
        clampPlateGeo.dispose();
        boltGeo.dispose();
        anchorCollarGeo.dispose();
    }

    // Optional sub-floor insulated utility conduits & central telemetry junction box
    if (hasUnderConduit) {
        const pipeY = L.panTopY + L.rConduit + 0.004;
        const clampGeo = makeRoundedBox(0.034, L.rConduit * 2 + 0.010, L.rConduit * 2 + 0.018, 0.005, 1, 2.5);
        for (const [pi, pz] of [[-0.34, 'b'], [0.34, 'f']]) {
            const pipeGeo = makeTaperedTube(
                [[-L.innerSpan * 0.5 - 0.02, pipeY, pi], [0, pipeY, pi], [L.innerSpan * 0.5 + 0.02, pipeY, pi]],
                L.rConduit,
                { tubularSeg: 12, radialSeg: 8 }
            );
            const pipe = markNamedPart(makeMesh(`deck_conduit_pipe_${pz}`, pipeGeo, matConduit));
            animGroup.add(pipe);
            pipeGeo.dispose();

            for (const [ci, cx] of [[-0.46, 'r'], [0.46, 'l']]) {
                const pClamp = makeMesh(`deck_conduit_clamp_${pz}_${ci < 0 ? 'r' : 'l'}`, clampGeo, matHardware);
                pClamp.position.set(cx, pipeY - 0.003, pi);
                animGroup.add(pClamp);
            }
        }
        clampGeo.dispose();

        const jBox = markNamedPart(makeMesh(
            'deck_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.034, 0.24, 0.008, 2, 2.5)),
            matHardware
        ));
        jBox.position.set(0, L.panTopY + 0.014, 0);
        const jLens = makeMesh(
            'deck_junction_status_led',
            makeRoundedBox(0.09, 0.010, 0.042, 0.003, 1, 2.4),
            matEmissive,
            false
        );
        jLens.position.set(0, L.panTopY + 0.032, 0);
        animGroup.add(jBox, jLens);
    }

    // Surface-mounted hazard/load stencil decals on front & back perimeter beams
    mountSurfaceDecal('deck_decal_front', frameF, decalStencil, [0.72, 0.11], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('deck_decal_back', frameB, decalStencil, [0.72, 0.11], {
        face: '+y', surfaceOffset: 0.0045, rollDeg: 180, conformToSurface: 'auto', parent: animGroup
    });

    // Standard modular 2m snap sockets & walkable center socket
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('entry_port', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_floor'] });
    addSocket('exit_port', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['modular_floor'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_deck_plate', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}