// Asset: diamond_plate_steel_floor | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Modular 2.0m x 2.0m industrial diamond-plate steel floor tile with top-center y=0 mating deck.

export const meta = {
    id: 'diamond_plate_steel_floor',
    name: 'Diamond Plate Steel Floor',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_floor', 'walkable_deck', 'industrial_surface'],
    sceneTags: ['warehouse', 'industrial', 'floor', 'steel', 'diamond_plate', 'modular', 'logistics'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_steel', options: ['galvanized_steel', 'dark_foundry', 'cleanroom_alloy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.18, min: 0.12, max: 0.26, step: 0.02 },
        plateStyle: { type: 'select', group: 'structure', default: 'quad_panel', options: ['quad_panel', 'center_grate', 'service_hatch'] },
        hasHazardTrim: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Galvanized Quad Deck', values: { colorway: 'galvanized_steel', accentColor: '', slabThickness: 0.18, plateStyle: 'quad_panel', hasHazardTrim: true, nightMode: false } },
        compact_min: { label: 'Slim Bare Steel Plate', values: { colorway: 'galvanized_steel', accentColor: '', slabThickness: 0.12, plateStyle: 'quad_panel', hasHazardTrim: false, nightMode: false } },
        grand_max: { label: 'Heavy Foundry Hatch', values: { colorway: 'dark_foundry', accentColor: '', slabThickness: 0.26, plateStyle: 'service_hatch', hasHazardTrim: true, nightMode: false } },
        night_or_state: { label: 'Night Shift Grate Deck', values: { colorway: 'dark_foundry', accentColor: '#FF9E2C', slabThickness: 0.20, plateStyle: 'center_grate', hasHazardTrim: true, nightMode: true } },
        alt_silhouette: { label: 'Cleanroom Cable Grate', values: { colorway: 'cleanroom_alloy', accentColor: '#00E5FF', slabThickness: 0.16, plateStyle: 'center_grate', hasHazardTrim: false, nightMode: false } }
    },
    relatedAssets: ['industrial_pallet_rack', 'steel_catwalk_railing', 'warehouse_cargo_crate', 'heavy_blast_door_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_steel', 'dark_foundry', 'cleanroom_alloy'], 'galvanized_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.12, 0.26, 0.18);
    const plateStyle = pick(options.plateStyle, ['quad_panel', 'center_grate', 'service_hatch'], 'quad_panel');
    const hasHazardTrim = options.hasHazardTrim !== undefined ? Boolean(options.hasHazardTrim) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, plateStyle, hasHazardTrim, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        galvanized_steel: {
            steel: '#9AA6B2',
            tread: '#B2BEC9',
            frame: '#47505B',
            subbase: '#343A42',
            hardware: '#CBD5DF',
            rubber: '#2B3036',
            hazard: '#E8B025',
            led: '#FF9E2C'
        },
        dark_foundry: {
            steel: '#5A636E',
            tread: '#707A86',
            frame: '#363C44',
            subbase: '#282D34',
            hardware: '#9AA4B0',
            rubber: '#23272C',
            hazard: '#E59A1A',
            led: '#FF9E2C'
        },
        cleanroom_alloy: {
            steel: '#BCC6D1',
            tread: '#CED7E0',
            frame: '#5E6B78',
            subbase: '#434D58',
            hardware: '#DCE4EC',
            rubber: '#343C45',
            hazard: '#2F8FD6',
            led: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        tileSize: 2.0,
        slabH: slabThickness,
        topRimH: 0.036,
        rimW: 0.092,
        subCoreH: 0.044,
        deckRecess: 0.008,
        deckThick: 0.032,
        innerSpan: 2.0 - 0.092 * 2,
        seamGap: 0.018,
        baySize: 0.88,
        hatchSize: 0.92,
        subBeamW: 0.086,
        smoothness: roleProfile.smoothness || 2.5
    });

    const underH = Math.max(0.032, L.slabH - L.topRimH - L.subCoreH);
    const deckTopY = -L.deckRecess;
    const subCoreTopY = -L.topRimH;
    const subCoreBotY = -L.topRimH - L.subCoreH;
    const bottomY = -L.slabH;

    const matSteel = makeMat('mat_floor_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.30,
        metalness: 0.55,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [bottomY, 0]
    });
    const matTread = makeMat('mat_floor_tread', 'metal_hardware', {
        color: pal.tread,
        roughness: 0.25,
        metalness: 0.58,
        hdrMetalness: 0.90,
        microTexture: true,
        microKind: 'metal',
        weathering: 'subtle',
        aoYRange: [bottomY, 0]
    });
    const matFrame = makeMat('mat_floor_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.58,
        metalness: 0.34,
        hdrMetalness: 0.56,
        microTexture: true,
        microKind: 'metal',
        weathering: 'subtle',
        aoYRange: [bottomY, 0]
    });
    const matSubbase = makeMat('mat_floor_subbase', 'stone_mineral', {
        color: pal.subbase,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [bottomY, 0]
    });
    const matHardware = makeMat('mat_floor_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoYRange: [bottomY, 0]
    });
    const matRubber = makeMat('mat_floor_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.84,
        metalness: 0.03,
        microTexture: true,
        microKind: 'rubber',
        aoYRange: [bottomY, 0]
    });
    const matLed = makeMat('mat_floor_led', 'emissive_core', {
        color: ledHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: ledHex,
        emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_floor_glass', 'glass_clear', {
        color: '#D6EEF8',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });

    const hazardDecalMat = makeCanvasDecal('mat_floor_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#22262B';
        const stripeW = 36;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.72, 0);
            ctx.lineTo(x + h * 0.72, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#1B1E22';
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 512, height: 96, roughness: 0.62, metalness: 0.08, transparent: false });

    const stencilDecalMat = makeCanvasDecal('mat_floor_stencil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(235, 240, 246, 0.85)';
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = 'rgba(235, 240, 246, 0.90)';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DECK SEC-04', w * 0.5, h * 0.36, w - 40);
        ctx.font = 'bold 24px monospace';
        ctx.fillStyle = pal.hazard;
        ctx.fillText('MAX LOAD 5.0T', w * 0.5, h * 0.72, w - 40);
    }, { width: 512, height: 192, roughness: 0.58, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_floor_steel) matByName.mat_floor_steel.color.set(p.steel);
        if (matByName.mat_floor_tread) matByName.mat_floor_tread.color.set(p.tread);
        if (matByName.mat_floor_frame) matByName.mat_floor_frame.color.set(p.frame);
        if (matByName.mat_floor_subbase) matByName.mat_floor_subbase.color.set(p.subbase);
        if (matByName.mat_floor_hardware) matByName.mat_floor_hardware.color.set(p.hardware);
        if (matByName.mat_floor_rubber) matByName.mat_floor_rubber.color.set(p.rubber);
        if (matByName.mat_floor_led) {
            matByName.mat_floor_led.color.set(lHex);
            setDayEmissive(matByName.mat_floor_led, lHex, 0.22);
            setNightEmissive(matByName.mat_floor_led, lHex, 1.55);
        }
    });

    // 1. Primary Structural Sub-Core & Exact 2.000m Mating Perimeter Rims (y = 0 top)
    const subCore = markNamedPart(makeMesh(
        'floor_sub_core',
        makeRoundedBox(L.tileSize, L.subCoreH, L.tileSize, 0.006, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] }),
        matSubbase
    ));
    subCore.position.set(0, subCoreTopY - L.subCoreH * 0.5, 0);
    animGroup.add(subCore);

    const rimNSGeo = makeRoundedBox(L.tileSize, L.topRimH, L.rimW, 0.006, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] });
    const rimEWGeo = makeRoundedBox(L.rimW, L.topRimH, L.innerSpan, 0.006, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] });
    for (const [tag, zPos] of [['n', -(L.tileSize * 0.5 - L.rimW * 0.5)], ['s', L.tileSize * 0.5 - L.rimW * 0.5]]) {
        const rim = markNamedPart(makeMesh(`floor_rim_${tag}`, rimNSGeo, matFrame));
        rim.position.set(0, -L.topRimH * 0.5, zPos);
        animGroup.add(rim);
    }
    for (const [tag, xPos] of [['w', -(L.tileSize * 0.5 - L.rimW * 0.5)], ['e', L.tileSize * 0.5 - L.rimW * 0.5]]) {
        const rim = markNamedPart(makeMesh(`floor_rim_${tag}`, rimEWGeo, matFrame));
        rim.position.set(xPos, -L.topRimH * 0.5, 0);
        animGroup.add(rim);
    }
    rimNSGeo.dispose();
    rimEWGeo.dispose();

    // 2. Underside Structural C-Channel Skirt, Cross-Girders & Corner Leveling Pads
    const underBeamNSGeo = makeRoundedBox(L.tileSize, underH, L.subBeamW, 0.006, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] });
    const underBeamEWGeo = makeRoundedBox(L.subBeamW, underH, L.tileSize - L.subBeamW * 2, 0.006, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] });
    for (const [tag, zPos] of [['n', -(L.tileSize * 0.5 - L.subBeamW * 0.5)], ['s', L.tileSize * 0.5 - L.subBeamW * 0.5]]) {
        const beam = makeMesh(`sub_beam_${tag}`, underBeamNSGeo, matFrame);
        beam.position.set(0, subCoreBotY - underH * 0.5, zPos);
        animGroup.add(beam);
    }
    for (const [tag, xPos] of [['w', -(L.tileSize * 0.5 - L.subBeamW * 0.5)], ['e', L.tileSize * 0.5 - L.subBeamW * 0.5]]) {
        const beam = makeMesh(`sub_beam_${tag}`, underBeamEWGeo, matFrame);
        beam.position.set(xPos, subCoreBotY - underH * 0.5, 0);
        animGroup.add(beam);
    }
    underBeamNSGeo.dispose();
    underBeamEWGeo.dispose();

    const girderSpan = L.tileSize - L.subBeamW * 2 - 0.012;
    const girderH = Math.max(0.024, underH - 0.008);
    const girderX = makeMesh('sub_girder_x', makeRoundedBox(girderSpan, girderH, 0.072, 0.006, 1, 2.4), matFrame);
    girderX.position.set(0, subCoreBotY - girderH * 0.5, 0);
    const girderZ = makeMesh('sub_girder_z', makeRoundedBox(0.072, girderH - 0.008, girderSpan, 0.006, 1, 2.4), matFrame);
    girderZ.position.set(0, subCoreBotY - (girderH - 0.008) * 0.5, 0);
    animGroup.add(girderX, girderZ);

    const padGeo = makeRoundedBox(0.16, 0.016, 0.16, 0.005, 1, 2.4);
    let padIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            padIdx++;
            const pad = makeMesh(`corner_pad_${padIdx}`, padGeo, matRubber);
            pad.position.set(sx * 0.80, bottomY + 0.008, sz * 0.80);
            animGroup.add(pad);
        }
    }
    padGeo.dispose();

    // 3. Sculpted 3D Diamond Tread Lozenge Geometry (reused cleanly across deck plates)
    const lugPts = [
        [0, 0.036],
        [0.011, 0.012],
        [0.011, -0.012],
        [0, -0.036],
        [-0.011, -0.012],
        [-0.011, 0.012]
    ];
    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugPts, 0.0055, 0.0014, { axis: 'y', cornerRadius: 0.002, bevelSegments: 1 }));
    let lugCount = 0;
    const placeTreadLug = (x, z, rotY) => {
        lugCount++;
        const lug = makeMesh(`diamond_lug_${lugCount}`, lugGeo, matTread);
        lug.position.set(x, deckTopY + 0.0022, z);
        lug.rotation.y = rotY;
        animGroup.add(lug);
    };

    // 4. Deck Interior Structure (varies by plateStyle)
    let stencilHost = null;
    let stencilSize = [0.42, 0.16];
    let stencilUV = [0, 0];

    if (plateStyle === 'quad_panel') {
        const quadSpan = (L.innerSpan - L.seamGap) * 0.5;
        const quadOffset = (quadSpan + L.seamGap) * 0.5;
        const quadGeo = bakeConvexEdgeHighlight(makeRoundedBox(quadSpan, L.deckThick, quadSpan, 0.006, 2, L.smoothness));

        const seamX = makeMesh('expansion_seam_x', makeRoundedBox(L.innerSpan - 0.008, 0.016, L.seamGap, 0.003, 1, 2.2), matRubber);
        seamX.position.set(0, deckTopY - 0.010, 0);
        const seamZ = makeMesh('expansion_seam_z', makeRoundedBox(L.seamGap, 0.012, L.innerSpan - 0.008, 0.003, 1, 2.2), matRubber);
        seamZ.position.set(0, deckTopY - 0.012, 0);
        animGroup.add(seamX, seamZ);

        const quads = [
            ['fl', 1, 1],
            ['fr', -1, 1],
            ['bl', 1, -1],
            ['br', -1, -1]
        ];
        for (const [qTag, sx, sz] of quads) {
            const plate = markNamedPart(makeMesh(`deck_plate_${qTag}`, quadGeo, matSteel));
            plate.position.set(sx * quadOffset, deckTopY - L.deckThick * 0.5, sz * quadOffset);
            animGroup.add(plate);
            if (qTag === 'fl') {
                stencilHost = plate;
                stencilSize = [0.40, 0.15];
                stencilUV = [0, -0.18];
            }

            const cx = sx * quadOffset;
            const cz = sz * quadOffset;
            const offsets = [[-0.24, -0.24], [0.24, -0.24], [-0.24, 0.24], [0.24, 0.24]];
            for (let oi = 0; oi < offsets.length; oi++) {
                const lx = cx + offsets[oi][0];
                const lz = cz + offsets[oi][1];
                if (qTag === 'fl' && offsets[oi][1] > 0) continue;
                const ang = ((oi + (sx > 0 ? 0 : 1) + (sz > 0 ? 0 : 1)) % 2 === 0) ? Math.PI * 0.25 : -Math.PI * 0.25;
                placeTreadLug(lx, lz, ang);
            }
        }
        quadGeo.dispose();

        const centerCap = markNamedPart(makeMesh('center_tie_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.012, 0.16, 0.004, 1, 2.6)), matHardware));
        centerCap.position.set(0, deckTopY - 0.001, 0);
        animGroup.add(centerCap);
    } else if (plateStyle === 'center_grate') {
        const stripW = (L.innerSpan - L.baySize) * 0.5;
        const stripNSGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan, L.deckThick, stripW, 0.006, 2, L.smoothness));
        const stripEWGeo = bakeConvexEdgeHighlight(makeRoundedBox(stripW, L.deckThick, L.baySize, 0.006, 2, L.smoothness));

        const deckN = markNamedPart(makeMesh('deck_strip_n', stripNSGeo, matSteel));
        deckN.position.set(0, deckTopY - L.deckThick * 0.5, -(L.baySize * 0.5 + stripW * 0.5));
        const deckS = markNamedPart(makeMesh('deck_strip_s', stripNSGeo, matSteel));
        deckS.position.set(0, deckTopY - L.deckThick * 0.5, L.baySize * 0.5 + stripW * 0.5);
        const deckW = markNamedPart(makeMesh('deck_strip_w', stripEWGeo, matSteel));
        deckW.position.set(-(L.baySize * 0.5 + stripW * 0.5), deckTopY - L.deckThick * 0.5, 0);
        const deckE = markNamedPart(makeMesh('deck_strip_e', stripEWGeo, matSteel));
        deckE.position.set(L.baySize * 0.5 + stripW * 0.5, deckTopY - L.deckThick * 0.5, 0);
        animGroup.add(deckN, deckS, deckW, deckE);
        stripNSGeo.dispose();
        stripEWGeo.dispose();

        stencilHost = deckS;
        stencilSize = [0.44, 0.15];
        stencilUV = [0, 0];

        const perimeterLugPts = [
            [-0.66, -0.66], [0.0, -0.66], [0.66, -0.66],
            [-0.66, 0.0], [0.66, 0.0],
            [-0.66, 0.66], [0.66, 0.66],
            [-0.36, -0.66], [0.36, -0.66],
            [-0.66, -0.32], [-0.66, 0.32],
            [0.66, -0.32], [0.66, 0.32]
        ];
        for (let i = 0; i < perimeterLugPts.length; i++) {
            placeTreadLug(perimeterLugPts[i][0], perimeterLugPts[i][1], i % 2 === 0 ? Math.PI * 0.25 : -Math.PI * 0.25);
        }

        const bayTrayH = 0.064;
        const bayTray = markNamedPart(makeMesh(
            'grate_recess_bay',
            makeRecessedPanel(L.baySize - 0.008, bayTrayH, L.baySize - 0.008, 0.044, 0.048, 0.005, { upAxis: '+y' }),
            matFrame
        ));
        bayTray.position.set(0, deckTopY - bayTrayH * 0.5 + 0.001, 0);
        animGroup.add(bayTray);

        const pipeGeo = new THREE.CylinderGeometry(0.018, 0.018, L.baySize - 0.11, 8);
        pipeGeo.rotateZ(Math.PI * 0.5);
        for (const [pi, pz] of [[1, -0.14], [2, 0.14]]) {
            const pipe = makeMesh(`conduit_pipe_${pi}`, pipeGeo, matHardware);
            pipe.position.set(0, deckTopY - 0.036, pz);
            animGroup.add(pipe);
        }
        pipeGeo.dispose();

        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baySize - 0.095, 0.014, 0.026, 0.003, 1, 2.6));
        for (let bi = 0; bi < 7; bi++) {
            const bz = -0.30 + bi * 0.10;
            const bar = makeMesh(`grate_bar_${bi + 1}`, barGeo, matTread);
            bar.position.set(0, deckTopY - 0.004, bz);
            animGroup.add(bar);
        }
        barGeo.dispose();

        const tieGeo = makeRoundedBox(0.018, 0.010, L.baySize - 0.10, 0.002, 1, 2.4);
        for (const [ti, tx] of [[1, -0.22], [2, 0.22]]) {
            const tie = makeMesh(`grate_tie_${ti}`, tieGeo, matHardware);
            tie.position.set(tx, deckTopY - 0.013, 0);
            animGroup.add(tie);
        }
        tieGeo.dispose();
    } else {
        const stripW = (L.innerSpan - L.hatchSize) * 0.5;
        const stripNSGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan, L.deckThick, stripW, 0.006, 2, L.smoothness));
        const stripEWGeo = bakeConvexEdgeHighlight(makeRoundedBox(stripW, L.deckThick, L.hatchSize, 0.006, 2, L.smoothness));

        const deckN = markNamedPart(makeMesh('deck_strip_n', stripNSGeo, matSteel));
        deckN.position.set(0, deckTopY - L.deckThick * 0.5, -(L.hatchSize * 0.5 + stripW * 0.5));
        const deckS = markNamedPart(makeMesh('deck_strip_s', stripNSGeo, matSteel));
        deckS.position.set(0, deckTopY - L.deckThick * 0.5, L.hatchSize * 0.5 + stripW * 0.5);
        const deckW = markNamedPart(makeMesh('deck_strip_w', stripEWGeo, matSteel));
        deckW.position.set(-(L.hatchSize * 0.5 + stripW * 0.5), deckTopY - L.deckThick * 0.5, 0);
        const deckE = markNamedPart(makeMesh('deck_strip_e', stripEWGeo, matSteel));
        deckE.position.set(L.hatchSize * 0.5 + stripW * 0.5, deckTopY - L.deckThick * 0.5, 0);
        animGroup.add(deckN, deckS, deckW, deckE);
        stripNSGeo.dispose();
        stripEWGeo.dispose();

        const coaming = markNamedPart(makeMesh(
            'hatch_coaming_frame',
            makeRecessedPanel(L.hatchSize - 0.008, 0.038, L.hatchSize - 0.008, 0.048, 0.026, 0.005, { upAxis: '+y' }),
            matFrame
        ));
        coaming.position.set(0, deckTopY - 0.015, 0);
        animGroup.add(coaming);

        const hatchLid = markNamedPart(makeMesh(
            'service_hatch_lid',
            bakeConvexEdgeHighlight(makeRoundedBox(L.hatchSize - 0.115, 0.024, L.hatchSize - 0.115, 0.006, 2, L.smoothness)),
            matSteel
        ));
        hatchLid.position.set(0, deckTopY - 0.008, 0);
        animGroup.add(hatchLid);

        stencilHost = hatchLid;
        stencilSize = [0.42, 0.16];
        stencilUV = [0, 0.14];

        const hingeGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.095, 8);
        hingeGeo.rotateZ(Math.PI * 0.5);
        for (const [hi, hx] of [[1, -0.22], [2, 0.22]]) {
            const hinge = makeMesh(`hatch_hinge_${hi}`, hingeGeo, matHardware);
            hinge.position.set(hx, deckTopY + 0.002, -(L.hatchSize * 0.5 - 0.048));
            animGroup.add(hinge);
        }
        hingeGeo.dispose();

        const handlePocket = makeMesh(
            'hatch_handle_pocket',
            makeRecessedPanel(0.18, 0.016, 0.11, 0.018, 0.010, 0.003, { upAxis: '+y' }),
            matFrame
        );
        handlePocket.position.set(0, deckTopY + 0.001, 0.24);
        const handleBar = makeMesh('hatch_handle_bar', makeRoundedBox(0.11, 0.008, 0.016, 0.003, 1, 2.4), matHardware);
        handleBar.position.set(0, deckTopY + 0.004, 0.24);
        animGroup.add(handlePocket, handleBar);

        const hatchLugPts = [
            [-0.68, -0.68], [0.0, -0.68], [0.68, -0.68],
            [-0.68, 0.0], [0.68, 0.0],
            [-0.68, 0.68], [0.0, 0.68], [0.68, 0.68],
            [-0.26, -0.22], [0.26, -0.22], [-0.26, 0.06], [0.26, 0.06]
        ];
        for (let i = 0; i < hatchLugPts.length; i++) {
            placeTreadLug(hatchLugPts[i][0], hatchLugPts[i][1], i % 2 === 0 ? Math.PI * 0.25 : -Math.PI * 0.25);
        }
    }
    lugGeo.dispose();

    // 5. Industrial Load-Rating Stencil Decal (unobstructed +Y face)
    if (stencilHost) {
        mountSurfaceDecal('floor_stencil_decal', stencilHost, stencilDecalMat, stencilSize, {
            face: '+y',
            shape: 'rect',
            surfaceOffset: 0.0045,
            offsetUV: stencilUV
        });
    }

    // 6. Perimeter Anchor Bolts & Localized Recessed Safety Guide LEDs (strictly inside |x|,|z| <= 0.96m)
    const boltGeo = new THREE.CylinderGeometry(0.018, 0.020, 0.012, 6);
    const boltCoords = [
        [-0.952, -0.952], [0.952, -0.952], [-0.952, 0.952], [0.952, 0.952],
        [0.0, -0.952], [0.0, 0.952], [-0.952, 0.0], [0.952, 0.0]
    ];
    for (let i = 0; i < boltCoords.length; i++) {
        const bolt = makeMesh(`anchor_bolt_${i + 1}`, boltGeo, matHardware);
        bolt.position.set(boltCoords[i][0], -0.004, boltCoords[i][1]);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const ledHouseGeo = makeRoundedBox(0.22, 0.014, 0.036, 0.003, 1, 2.4);
    const ledStripGeo = makeRoundedBox(0.18, 0.008, 0.018, 0.002, 1, 2.2);
    const ledLensGeo = makeRoundedBox(0.19, 0.004, 0.024, 0.001, 1, 2.2);
    const ledCoords = [
        [-0.50, -0.954], [0.50, -0.954],
        [-0.50, 0.954], [0.50, 0.954]
    ];
    for (let i = 0; i < ledCoords.length; i++) {
        const lx = ledCoords[i][0];
        const lz = ledCoords[i][1];
        const house = makeMesh(`led_housing_${i + 1}`, ledHouseGeo, matRubber);
        house.position.set(lx, -0.007, lz);
        const strip = makeMesh(`led_strip_${i + 1}`, ledStripGeo, matLed, false);
        strip.position.set(lx, -0.004, lz);
        const lens = makeMesh(`led_lens_${i + 1}`, ledLensGeo, matGlass, false);
        lens.position.set(lx, -0.0015, lz);
        animGroup.add(house, strip, lens);
    }
    ledHouseGeo.dispose();
    ledStripGeo.dispose();
    ledLensGeo.dispose();

    // 7. Optional Safety Hazard Edge Trim & Corner Tie-Down Brackets
    if (hasHazardTrim) {
        const guardGeo = makeRoundedBox(1.56, 0.008, 0.068, 0.002, 1, 2.4);
        for (const [tag, zPos] of [['n', -0.870], ['s', 0.870]]) {
            const guard = markNamedPart(makeMesh(`hazard_guard_${tag}`, guardGeo, matFrame));
            guard.position.set(0, deckTopY + 0.002, zPos);
            animGroup.add(guard);
            mountSurfaceDecal(`hazard_stripe_${tag}`, guard, hazardDecalMat, [1.50, 0.056], {
                face: '+y',
                shape: 'rect',
                surfaceOffset: 0.0045
            });
        }
        guardGeo.dispose();

        const bracketGeo = makeRoundedBox(0.068, 0.012, 0.068, 0.004, 1, 2.5);
        const ringGeo = new THREE.TorusGeometry(0.022, 0.006, 6, 12);
        ringGeo.rotateX(Math.PI * 0.5);
        let tdIdx = 0;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                tdIdx++;
                const bx = sx * 0.855;
                const bz = sz * 0.855;
                const brk = makeMesh(`tie_down_plate_${tdIdx}`, bracketGeo, matFrame);
                brk.position.set(bx, deckTopY + 0.001, bz);
                const ring = makeMesh(`tie_down_ring_${tdIdx}`, ringGeo, matHardware);
                ring.position.set(bx, deckTopY + 0.006, bz);
                animGroup.add(brk, ring);
            }
        }
        bracketGeo.dispose();
        ringGeo.dispose();
    }

    // 8. Standard Modular 2m Snap Sockets & Analytical Box Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'character_foot_ik'] });
    addAutoCollider(animGroup, { name: 'col_floor_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });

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