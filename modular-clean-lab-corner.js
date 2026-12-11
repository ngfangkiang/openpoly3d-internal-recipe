// Asset: modular_clean_lab_corner | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.000m Locked Cleanroom Corner Module

export const meta = {
    id: 'modular_clean_lab_corner',
    name: 'Modular Clean Laboratory Corner',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'cleanroom_corner', 'workstation_surface', 'tiling_wall'],
    sceneTags: ['laboratory', 'cleanroom', 'modular', 'corner', 'sci-fi', 'medical', 'clinical'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iso_white', options: ['iso_white', 'bio_teal', 'slate_sterile'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        benchStyle: { type: 'select', group: 'structure', default: 'corner_worktop', options: ['corner_worktop', 'wall_shelf', 'none'] },
        hasHepaCanopy: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'ISO-5 Cleanroom Corner',
            values: { colorway: 'iso_white', accentColor: '', wallHeight: 3.0, benchStyle: 'corner_worktop', hasHepaCanopy: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Bare Shell',
            values: { colorway: 'iso_white', accentColor: '', wallHeight: 2.6, benchStyle: 'none', hasHepaCanopy: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Bio-Teal Lab Bay',
            values: { colorway: 'bio_teal', accentColor: '', wallHeight: 3.4, benchStyle: 'corner_worktop', hasHepaCanopy: true, nightMode: false }
        },
        night_or_state: {
            label: 'Sterile Night Standby',
            values: { colorway: 'slate_sterile', accentColor: '#00E5FF', wallHeight: 3.0, benchStyle: 'wall_shelf', hasHepaCanopy: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Shelf Bio-Corner',
            values: { colorway: 'bio_teal', accentColor: '#3FB950', wallHeight: 3.2, benchStyle: 'wall_shelf', hasHepaCanopy: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_clean_lab_wall',
        'modular_clean_lab_airlock',
        'cleanroom_biosafety_cabinet',
        'lab_centrifuge_workstation'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iso_white', 'bio_teal', 'slate_sterile'], 'iso_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const benchStyle = pick(options.benchStyle, ['corner_worktop', 'wall_shelf', 'none'], 'corner_worktop');
    const hasHepaCanopy = options.hasHepaCanopy !== undefined ? Boolean(options.hasHepaCanopy) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, benchStyle, hasHepaCanopy, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        iso_white: {
            wall: '#E8EEF2', floor: '#CFD8DF', trim: '#7E8D9B', steel: '#B8C4D0',
            darkMetal: '#39424C', bench: '#2F3842', glass: '#9AD8F4', accent: '#00C8E8', liquid: '#22D3EE'
        },
        bio_teal: {
            wall: '#DCE9E8', floor: '#BDD1D0', trim: '#53767A', steel: '#B4C4C8',
            darkMetal: '#2D3C40', bench: '#263438', glass: '#8EDCE0', accent: '#2DD4BF', liquid: '#34D399'
        },
        slate_sterile: {
            wall: '#CDD5DE', floor: '#9FAAB6', trim: '#566270', steel: '#AEB9C6',
            darkMetal: '#2B323B', bench: '#232A32', glass: '#88C8EE', accent: '#38BDF8', liquid: '#60A5FA'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.iso_white;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        tileSize: 2.0,
        halfTile: 1.0,
        floorH: 0.08,
        wallH: wallHeight,
        wallD: 0.28,
        outerInset: 0.016,
        dadoH: 0.24,
        corniceH: 0.22,
        winBotY: 1.12,
        winTopY: 2.12,
        winW: 1.04,
        winX: 0.14,
        bayBotY: 1.06,
        bayTopY: 2.04,
        bayLen: 0.96,
        bayZ: 0.14,
        benchY: 0.88,
        benchThick: 0.052,
        rPipe: 0.018,
        rValve: 0.024,
        rGauge: 0.068,
        rVial: 0.028,
        rDuct: 0.11
    });

    const wallBackZ = -L.halfTile + L.outerInset + L.wallD * 0.5;
    const wallBackInnerZ = -L.halfTile + L.outerInset + L.wallD;
    const wallLeftX = -L.halfTile + L.outerInset + L.wallD * 0.5;
    const wallLeftInnerX = -L.halfTile + L.outerInset + L.wallD;
    const leftWallLen = L.halfTile - wallBackInnerZ;
    const leftWallCenterZ = (wallBackInnerZ + L.halfTile) * 0.5;
    const bodyTopY = L.wallH - L.corniceH;

    const matWall = makeMat('mat_lab_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.18,
        aoMode: 'cool', aoYRange: [0, L.wallH]
    });
    const matFloor = makeMat('mat_lab_floor', 'stone_mineral', {
        color: pal.floor, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.22,
        aoMode: 'cool'
    });
    const matTrim = makeMat('mat_lab_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.18,
        aoMode: 'cool', aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_lab_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        aoMode: 'cool', aoYRange: [0, L.wallH]
    });
    const matDarkMetal = makeMat('mat_lab_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82,
        aoMode: 'cool'
    });
    const matBench = makeMat('mat_lab_bench', 'secondary_trim', {
        color: pal.bench, roughness: 0.44, metalness: 0.10,
        aoMode: 'cool'
    });
    const matGlass = makeMat('mat_lab_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matLiquid = makeMat('mat_lab_liquid', 'emissive_core', {
        color: pal.liquid, roughness: 0.14, metalness: 0.06,
        emissive: pal.liquid, emissiveIntensity: nightMode ? 0.85 : 0.15,
        dayEmissive: pal.liquid, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.liquid, nightEmissiveIntensity: 0.85
    });
    const matLed = makeMat('mat_lab_led', 'emissive_core', {
        color: accentHex, roughness: 0.12, metalness: 0.04,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.28,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matValveBlue = makeMat('mat_lab_valve_n2', 'cloth_accent', { color: '#2F6FD6', roughness: 0.46, metalness: 0.08 });
    const matValveGreen = makeMat('mat_lab_valve_o2', 'cloth_accent', { color: '#2E9B5B', roughness: 0.46, metalness: 0.08 });
    const matValveAmber = makeMat('mat_lab_valve_vac', 'cloth_accent', { color: '#D98A2B', roughness: 0.46, metalness: 0.08 });

    const matDecalMonitor = makeCanvasDecal('decal_env_monitor', (ctx, w, h) => {
        ctx.fillStyle = '#0B1622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E4660';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('ISO-5 CLEANROOM', 28, 52, w - 56);
        ctx.fillStyle = '#38BDF8';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('PRESSURE  +15.4 Pa', 28, 104, w - 56);
        ctx.fillText('TEMP       21.2 C', 28, 140, w - 56);
        ctx.fillText('HUMIDITY   44.0 %', 28, 176, w - 56);
        ctx.fillStyle = '#22C55E';
        ctx.fillRect(28, 200, 140, 26);
        ctx.fillStyle = '#052E16';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('HEPA NOMINAL', 36, 219, 124);
        const bars = [0.55, 0.72, 0.64, 0.85, 0.78, 0.90];
        for (let i = 0; i < bars.length; i++) {
            const bh = Math.round(bars[i] * 86);
            ctx.fillStyle = i === 5 ? '#22C55E' : '#0EA5E9';
            ctx.fillRect(320 + i * 26, 224 - bh, 18, bh);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: '#38BDF8', emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.25,
        nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.95
    });

    const matDecalPlacard = makeCanvasDecal('decal_iso_placard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F4F8FB';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#0F4C81';
        ctx.fillRect(8, 8, w - 16, 66);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('ZONE B-04', 28, 52, w - 56);
        ctx.fillStyle = '#0F172A';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('ISO CLASS 5', 28, 120, w - 56);
        ctx.fillStyle = '#0284C7';
        ctx.fillRect(28, 144, w - 56, 6);
        ctx.fillStyle = '#334155';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('POSITIVE PRESSURE', 28, 184, w - 56);
        ctx.fillText('GOWNING REQUIRED', 28, 218, w - 56);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.04 });

    const matDecalGauge = makeCanvasDecal('decal_pressure_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#F8FAFC';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
            ctx.strokeStyle = i >= 6 ? '#0EA5E9' : '#475569';
            ctx.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * 74, cy + Math.sin(a) * 74);
            ctx.lineTo(cx + Math.cos(a) * 96, cy + Math.sin(a) * 96);
            ctx.stroke();
        }
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + 54, cy - 42);
        ctx.stroke();
        ctx.fillStyle = '#1E293B';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 22px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('Pa', cx, cy + 56, 80);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iso_white;
        const acc = rHex(applied.accentColor, p.accent);
        if (matByName.mat_lab_wall) matByName.mat_lab_wall.color.set(p.wall);
        if (matByName.mat_lab_floor) matByName.mat_lab_floor.color.set(p.floor);
        if (matByName.mat_lab_trim) matByName.mat_lab_trim.color.set(p.trim);
        if (matByName.mat_lab_steel) matByName.mat_lab_steel.color.set(p.steel);
        if (matByName.mat_lab_dark_metal) matByName.mat_lab_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_lab_bench) matByName.mat_lab_bench.color.set(p.bench);
        if (matByName.mat_lab_glass) matByName.mat_lab_glass.color.set(p.glass);
        if (matByName.mat_lab_liquid) {
            matByName.mat_lab_liquid.color.set(p.liquid);
            setDayEmissive(matByName.mat_lab_liquid, p.liquid, 0.15);
            setNightEmissive(matByName.mat_lab_liquid, p.liquid, 0.85);
        }
        if (matByName.mat_lab_led) {
            matByName.mat_lab_led.color.set(acc);
            setDayEmissive(matByName.mat_lab_led, acc, 0.28);
            setNightEmissive(matByName.mat_lab_led, acc, 1.45);
        }
    });

    // 1. Floor Deck & Cleanroom Floor Detailing (2.000m x 2.000m locked)
    const floorDeck = markNamedPart(makeMesh(
        'floor_deck',
        makeRoundedBox(L.tileSize, L.floorH, L.tileSize, 0.006, { segments: 1, smoothness: roleProfile.smoothness, flatAxes: ['x', 'z'] }),
        matFloor
    ));
    floorDeck.position.set(0, L.floorH * 0.5, 0);
    animGroup.add(floorDeck);

    const floorSeamBack = makeMesh('floor_seam_strip_back', makeRoundedBox(1.96, 0.008, 0.04, 0.002, 1, 2.4), matTrim);
    floorSeamBack.position.set(0, L.floorH + 0.002, 0.12);
    const floorSeamLeft = makeMesh('floor_seam_strip_left', makeRoundedBox(0.04, 0.008, 1.96, 0.002, 1, 2.4), matTrim);
    floorSeamLeft.position.set(0.12, L.floorH + 0.002, 0);
    const floorDrain = markNamedPart(makeMesh('floor_drain_grate', bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.012, 0.28, 0.004, 1, 2.5)), matSteel));
    floorDrain.position.set(0.54, L.floorH + 0.003, 0.54);
    animGroup.add(floorSeamBack, floorSeamLeft, floorDrain);

    // 2. Back Wall (-Z) with Recessed Observation Window (x in [-1.000, +1.000])
    const backSillH = L.winBotY - L.floorH;
    const backSill = markNamedPart(makeMesh(
        'wall_back_sill',
        makeRoundedBox(L.tileSize, backSillH, L.wallD, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matWall
    ));
    backSill.position.set(0, L.floorH + backSillH * 0.5, wallBackZ);
    animGroup.add(backSill);

    const winLeftEdge = L.winX - L.winW * 0.5;
    const winRightEdge = L.winX + L.winW * 0.5;
    const winH = L.winTopY - L.winBotY;
    const backPierLW = winLeftEdge - (-L.halfTile);
    const backPierRW = L.halfTile - winRightEdge;

    const backPierL = markNamedPart(makeMesh(
        'wall_back_pier_l',
        makeRoundedBox(backPierLW, winH, L.wallD, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matWall
    ));
    backPierL.position.set(-L.halfTile + backPierLW * 0.5, L.winBotY + winH * 0.5, wallBackZ);

    const backPierR = markNamedPart(makeMesh(
        'wall_back_pier_r',
        makeRoundedBox(backPierRW, winH, L.wallD, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matWall
    ));
    backPierR.position.set(winRightEdge + backPierRW * 0.5, L.winBotY + winH * 0.5, wallBackZ);

    const backHeaderH = bodyTopY - L.winTopY;
    const backHeader = markNamedPart(makeMesh(
        'wall_back_header',
        makeRoundedBox(L.tileSize, backHeaderH, L.wallD, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matWall
    ));
    backHeader.position.set(0, L.winTopY + backHeaderH * 0.5, wallBackZ);

    const backCornice = markNamedPart(makeMesh(
        'wall_back_cornice',
        makeRoundedBox(L.tileSize, L.corniceH, L.wallD + 0.036, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    backCornice.position.set(0, bodyTopY + L.corniceH * 0.5, wallBackZ + 0.012);

    const backDado = makeMesh(
        'wall_back_dado',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tileSize - 0.016, L.dadoH, 0.022, 0.005, 1, 2.5)),
        matSteel
    );
    backDado.position.set(0, L.floorH + L.dadoH * 0.5, wallBackInnerZ + 0.009);
    animGroup.add(backPierL, backPierR, backHeader, backCornice, backDado);

    // Observation Window Recess + Glass + Mullion
    const obsFrame = markNamedPart(makeMesh(
        'obs_window_frame',
        makeRecessedPanel(L.winW, winH, L.wallD + 0.020, 0.058, 0.14, 0.008),
        matSteel
    ));
    obsFrame.position.set(L.winX, L.winBotY + winH * 0.5, wallBackZ + 0.004);

    const obsGlass = makeMesh(
        'obs_window_glass',
        makeRoundedBox(L.winW - 0.12, winH - 0.12, 0.014, 0.003, 1, 2.2),
        matGlass,
        false
    );
    obsGlass.position.set(L.winX, L.winBotY + winH * 0.5, wallBackZ + 0.028);

    const obsMullion = makeMesh(
        'obs_window_mullion',
        makeRoundedBox(0.032, winH - 0.10, 0.028, 0.005, 1, 2.4),
        matDarkMetal
    );
    obsMullion.position.set(L.winX, L.winBotY + winH * 0.5, wallBackZ + 0.046);
    animGroup.add(obsFrame, obsGlass, obsMullion);

    // 3. Left Wall (-X) with Recessed Utility & Telemetry Bay (z in [wallBackInnerZ, +1.000])
    const leftLowerH = L.bayBotY - L.floorH;
    const leftLower = markNamedPart(makeMesh(
        'wall_left_lower',
        makeRoundedBox(L.wallD, leftLowerH, leftWallLen, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matWall
    ));
    leftLower.position.set(wallLeftX, L.floorH + leftLowerH * 0.5, leftWallCenterZ);

    const bayFrontEdge = L.bayZ + L.bayLen * 0.5;
    const bayBackEdge = L.bayZ - L.bayLen * 0.5;
    const bayH = L.bayTopY - L.bayBotY;
    const leftPierBackLen = bayBackEdge - wallBackInnerZ;
    const leftPierFrontLen = L.halfTile - bayFrontEdge;

    const leftPierBack = makeMesh(
        'wall_left_pier_back',
        makeRoundedBox(L.wallD, bayH, leftPierBackLen, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matWall
    );
    leftPierBack.position.set(wallLeftX, L.bayBotY + bayH * 0.5, wallBackInnerZ + leftPierBackLen * 0.5);

    const leftPierFront = markNamedPart(makeMesh(
        'wall_left_pier_front',
        makeRoundedBox(L.wallD, bayH, leftPierFrontLen, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matWall
    ));
    leftPierFront.position.set(wallLeftX, L.bayBotY + bayH * 0.5, bayFrontEdge + leftPierFrontLen * 0.5);

    const leftHeaderH = bodyTopY - L.bayTopY;
    const leftHeader = markNamedPart(makeMesh(
        'wall_left_header',
        makeRoundedBox(L.wallD, leftHeaderH, leftWallLen, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matWall
    ));
    leftHeader.position.set(wallLeftX, L.bayTopY + leftHeaderH * 0.5, leftWallCenterZ);

    const leftCornice = markNamedPart(makeMesh(
        'wall_left_cornice',
        makeRoundedBox(L.wallD + 0.036, L.corniceH, leftWallLen - 0.012, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matTrim
    ));
    leftCornice.position.set(wallLeftX + 0.012, bodyTopY + L.corniceH * 0.5, leftWallCenterZ + 0.006);

    const leftDado = makeMesh(
        'wall_left_dado',
        bakeConvexEdgeHighlight(makeRoundedBox(0.022, L.dadoH, leftWallLen - 0.024, 0.005, 1, 2.5)),
        matSteel
    );
    leftDado.position.set(wallLeftInnerX + 0.009, L.floorH + L.dadoH * 0.5, leftWallCenterZ);
    animGroup.add(leftLower, leftPierBack, leftPierFront, leftHeader, leftCornice, leftDado);

    // Recessed Utility Bay (+X facing) + Environmental Telemetry Monitor + Gas Manifold
    const utilBay = markNamedPart(makeMesh(
        'utility_bay_recess',
        makeRecessedPanel(L.wallD + 0.018, bayH, L.bayLen, 0.052, 0.14, 0.008, { upAxis: '+x' }),
        matTrim
    ));
    utilBay.position.set(wallLeftX + 0.006, L.bayBotY + bayH * 0.5, L.bayZ);
    animGroup.add(utilBay);

    const bayBackPlaneX = wallLeftX + 0.006 + (L.wallD + 0.018) * 0.5 - 0.14;
    const monitorHost = markNamedPart(makeMesh(
        'env_monitor_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.34, 0.58, 0.010, 1, 2.4)),
        matDarkMetal
    ));
    monitorHost.position.set(bayBackPlaneX + 0.026, L.bayBotY + bayH * 0.64, L.bayZ);
    animGroup.add(monitorHost);

    mountSurfaceDecal('decal_env_monitor_mesh', monitorHost, matDecalMonitor, [0.50, 0.26], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const monitorGlass = makeMesh('env_monitor_glass', makeRoundedBox(0.008, 0.28, 0.52, 0.002, 1, 2.2), matGlass, false);
    monitorGlass.position.set(bayBackPlaneX + 0.062, L.bayBotY + bayH * 0.64, L.bayZ);
    animGroup.add(monitorGlass);

    const manifoldBar = makeMesh(
        'gas_manifold_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.085, 0.54, 0.008, 1, 2.4)),
        matSteel
    );
    manifoldBar.position.set(bayBackPlaneX + 0.032, L.bayBotY + 0.22, L.bayZ);
    animGroup.add(manifoldBar);

    const valveGeo = makeLatheProfile([
        [0, 0], [L.rValve * 0.62, 0], [L.rValve * 0.62, 0.022],
        [L.rValve, 0.028], [L.rValve, 0.048], [L.rValve * 0.78, 0.054], [0, 0.054]
    ], 12);
    const valveSpecs = [
        ['valve_n2', -0.17, matValveBlue],
        ['valve_o2', 0.0, matValveGreen],
        ['valve_vac', 0.17, matValveAmber]
    ];
    for (const [vName, vz, vMat] of valveSpecs) {
        const valve = makeMesh(vName, valveGeo, vMat);
        valve.rotation.z = -Math.PI * 0.5;
        valve.position.set(bayBackPlaneX + 0.052, L.bayBotY + 0.22, L.bayZ + vz);
        animGroup.add(valve);
    }
    valveGeo.dispose();

    // 4. Interior Corner Utility Chase + Circular Pressure Gauge
    const chaseH = bodyTopY - L.floorH;
    const chaseCol = markNamedPart(makeMesh(
        'corner_chase_column',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22, chaseH, 0.22, 0.028, 2, 2.4)),
        matSteel
    ));
    chaseCol.position.set(wallLeftInnerX + 0.075, L.floorH + chaseH * 0.5, wallBackInnerZ + 0.075);
    animGroup.add(chaseCol);

    const chaseBand = makeMesh(
        'corner_chase_band',
        makeRoundedBox(0.236, 0.06, 0.236, 0.024, 1, 2.4),
        matDarkMetal
    );
    chaseBand.position.set(wallLeftInnerX + 0.075, 1.56, wallBackInnerZ + 0.075);
    animGroup.add(chaseBand);

    const gaugeBezelGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.032], [L.rGauge * 0.90, 0.038], [0, 0.038]
    ], 18);
    const gaugeBezel = markNamedPart(makeMesh('pressure_gauge_bezel', gaugeBezelGeo, matDarkMetal));
    gaugeBezel.rotation.x = Math.PI * 0.5;
    gaugeBezel.position.set(wallLeftInnerX + 0.075, 1.72, wallBackInnerZ + 0.180);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    mountSurfaceDecal('decal_pressure_gauge_mesh', gaugeBezel, matDecalGauge, [L.rGauge * 1.68, L.rGauge * 1.68], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // ISO Class 5 Zone Placard on Back Wall Right Pier
    mountSurfaceDecal('decal_iso_placard_mesh', backPierR, matDecalPlacard, [0.24, 0.24], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.08]
    });

    // 5. Continuous Top Status LED Strips (Localized <= 10% Emissive Accent)
    const ledBack = markNamedPart(makeMesh(
        'led_strip_back',
        makeRoundedBox(L.tileSize - 0.024, 0.034, 0.026, 0.006, 1, 2.4),
        matLed,
        false
    ));
    ledBack.position.set(0, bodyTopY + 0.032, wallBackInnerZ + 0.024);

    const ledLeft = markNamedPart(makeMesh(
        'led_strip_left',
        makeRoundedBox(0.026, 0.034, leftWallLen - 0.036, 0.006, 1, 2.4),
        matLed,
        false
    ));
    ledLeft.position.set(wallLeftInnerX + 0.024, bodyTopY + 0.032, leftWallCenterZ + 0.008);
    animGroup.add(ledBack, ledLeft);

    // 6. Back-3/4 Exterior Utility Ribs & Service Hatch (Strictly Inside [-1.000, +1.000])
    const extRibH = bodyTopY - L.floorH - 0.04;
    const extRibBackGeo = makeRoundedBox(0.055, extRibH, 0.016, 0.004, 1, 2.4);
    for (const [idx, rx] of [-0.46, 0.56].entries()) {
        const rib = makeMesh(`ext_rib_back_${idx + 1}`, extRibBackGeo, matTrim);
        rib.position.set(rx, L.floorH + 0.02 + extRibH * 0.5, -L.halfTile + 0.010);
        animGroup.add(rib);
    }
    extRibBackGeo.dispose();

    const extRibLeftGeo = makeRoundedBox(0.016, extRibH, 0.055, 0.004, 1, 2.4);
    for (const [idx, rz] of [-0.36, 0.52].entries()) {
        const rib = makeMesh(`ext_rib_left_${idx + 1}`, extRibLeftGeo, matTrim);
        rib.position.set(-L.halfTile + 0.010, L.floorH + 0.02 + extRibH * 0.5, rz);
        animGroup.add(rib);
    }
    extRibLeftGeo.dispose();

    const extHatch = markNamedPart(makeMesh(
        'ext_service_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.44, 0.018, 0.006, 1, 2.4)),
        matSteel
    ));
    extHatch.position.set(0.05, 0.56, -L.halfTile + 0.011);
    animGroup.add(extHatch);

    // 7. Structure Knob A: Corner Lab Bench or Wall Shelf
    if (benchStyle === 'corner_worktop') {
        const benchMain = markNamedPart(makeMesh(
            'lab_bench_main',
            bakeConvexEdgeHighlight(makeRoundedBox(1.42, L.benchThick, 0.56, 0.012, 2, 2.4)),
            matBench
        ));
        benchMain.position.set(0.14, L.benchY, wallBackInnerZ + 0.28);

        const benchWing = makeMesh(
            'lab_bench_wing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.54, L.benchThick, 0.82, 0.012, 2, 2.4)),
            matBench
        );
        benchWing.position.set(wallLeftInnerX + 0.27, L.benchY - 0.002, wallBackInnerZ + 0.56 + 0.39);

        const benchBacksplash = makeMesh(
            'lab_bench_backsplash',
            makeRoundedBox(1.40, 0.11, 0.024, 0.006, 1, 2.4),
            matSteel
        );
        benchBacksplash.position.set(0.14, L.benchY + L.benchThick * 0.5 + 0.050, wallBackInnerZ + 0.014);
        animGroup.add(benchMain, benchWing, benchBacksplash);

        // Cantilevered Steel Support Gussets
        makeStrutBetween('bench_strut_1', [0.72, L.benchY - 0.34, wallBackInnerZ], [0.72, L.benchY - 0.018, wallBackInnerZ + 0.46], L.rPipe, matSteel, { embed: 0.018, parent: animGroup });
        makeStrutBetween('bench_strut_2', [-0.36, L.benchY - 0.34, wallBackInnerZ], [-0.36, L.benchY - 0.018, wallBackInnerZ + 0.46], L.rPipe, matSteel, { embed: 0.018, parent: animGroup });
        makeStrutBetween('bench_strut_3', [wallLeftInnerX, L.benchY - 0.34, 0.56], [wallLeftInnerX + 0.44, L.benchY - 0.018, 0.56], L.rPipe, matSteel, { embed: 0.018, parent: animGroup });

        // Seated Reagent Rack & Translucent Vials
        const rackBaseY = L.benchY + L.benchThick * 0.5;
        const reagentRack = markNamedPart(makeMesh(
            'reagent_rack_base',
            makeRoundedBox(0.28, 0.024, 0.12, 0.005, 1, 2.4),
            matSteel
        ));
        reagentRack.position.set(0.56, rackBaseY + 0.008, wallBackInnerZ + 0.24);
        animGroup.add(reagentRack);

        const vialGlassGeo = makeLatheProfile([
            [0, 0], [L.rVial, 0], [L.rVial, 0.12], [L.rVial * 0.58, 0.15],
            [L.rVial * 0.58, 0.18], [L.rVial * 0.72, 0.19], [0, 0.19]
        ], 12);
        const vialLiqGeo = makeLatheProfile([
            [0, 0.01], [L.rVial * 0.80, 0.01], [L.rVial * 0.80, 0.085], [0, 0.085]
        ], 10);
        for (const [vi, vx] of [-0.085, 0.0, 0.085].entries()) {
            const vGlass = makeMesh(`reagent_vial_glass_${vi + 1}`, vialGlassGeo, matGlass, false);
            vGlass.position.set(0.56 + vx, rackBaseY + 0.016, wallBackInnerZ + 0.24);
            const vLiq = makeMesh(`reagent_vial_liquid_${vi + 1}`, vialLiqGeo, matLiquid, false);
            vLiq.position.set(0.56 + vx, rackBaseY + 0.016, wallBackInnerZ + 0.24);
            animGroup.add(vGlass, vLiq);
        }
        vialGlassGeo.dispose();
        vialLiqGeo.dispose();

        const benchAnalyzer = markNamedPart(makeMesh(
            'bench_micro_analyzer',
            bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.18, 0.24, 0.016, 2, 2.4)),
            matWall
        ));
        benchAnalyzer.position.set(wallLeftInnerX + 0.28, rackBaseY + 0.086, 0.34);
        const analyzerLid = makeMesh(
            'bench_analyzer_lid',
            makeRoundedBox(0.22, 0.036, 0.20, 0.010, 1, 2.4),
            matDarkMetal
        );
        analyzerLid.position.set(wallLeftInnerX + 0.28, rackBaseY + 0.184, 0.34);
        animGroup.add(benchAnalyzer, analyzerLid);
    } else if (benchStyle === 'wall_shelf') {
        const shelfY = 0.90;
        const shelfMesh = markNamedPart(makeMesh(
            'lab_wall_shelf',
            bakeConvexEdgeHighlight(makeRoundedBox(1.12, 0.038, 0.32, 0.008, 1, 2.4)),
            matSteel
        ));
        shelfMesh.position.set(0.14, shelfY, wallBackInnerZ + 0.16);
        animGroup.add(shelfMesh);

        makeStrutBetween('shelf_bracket_l', [-0.34, shelfY - 0.22, wallBackInnerZ], [-0.34, shelfY - 0.012, wallBackInnerZ + 0.26], 0.014, matDarkMetal, { embed: 0.016, parent: animGroup });
        makeStrutBetween('shelf_bracket_r', [0.62, shelfY - 0.22, wallBackInnerZ], [0.62, shelfY - 0.012, wallBackInnerZ + 0.26], 0.014, matDarkMetal, { embed: 0.016, parent: animGroup });

        const canisterGeo = makeLatheProfile([
            [0, 0], [0.068, 0], [0.068, 0.16], [0.056, 0.18], [0.056, 0.20], [0, 0.20]
        ], 14);
        const canister = markNamedPart(makeMesh('shelf_sterile_canister', canisterGeo, matSteel));
        canister.position.set(0.42, shelfY + 0.015, wallBackInnerZ + 0.16);
        const tray = makeMesh('shelf_sample_tray', makeRoundedBox(0.32, 0.032, 0.20, 0.006, 1, 2.4), matBench);
        tray.position.set(-0.08, shelfY + 0.030, wallBackInnerZ + 0.16);
        animGroup.add(canister, tray);
        canisterGeo.dispose();
    }

    // 8. Structure Knob B: Overhead Corner HEPA Filtration Canopy & Duct
    if (hasHepaCanopy) {
        const hepaY = bodyTopY - 0.095;
        const hepaHousing = markNamedPart(makeMesh(
            'hepa_canopy_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.92, 0.17, 0.92, 0.016, 2, 2.4)),
            matSteel
        ));
        hepaHousing.position.set(wallLeftInnerX + 0.44, hepaY, wallBackInnerZ + 0.44);
        animGroup.add(hepaHousing);

        const slatGeo = makeRoundedBox(0.76, 0.016, 0.065, 0.003, 1, 2.2);
        for (let i = 0; i < 4; i++) {
            const slat = makeMesh(`hepa_louver_${i + 1}`, slatGeo, matDarkMetal);
            slat.position.set(wallLeftInnerX + 0.44, hepaY - 0.088, wallBackInnerZ + 0.20 + i * 0.16);
            animGroup.add(slat);
        }
        slatGeo.dispose();

        const ductGeo = makeLatheProfile([
            [0, 0], [L.rDuct, 0], [L.rDuct, L.corniceH + 0.04], [0, L.corniceH + 0.04]
        ], 14);
        const hepaDuct = markNamedPart(makeMesh('hepa_intake_duct', ductGeo, matSteel));
        hepaDuct.position.set(wallLeftInnerX + 0.34, hepaY + 0.06, wallBackInnerZ + 0.34);
        animGroup.add(hepaDuct);
        ductGeo.dispose();

        const hepaBeacon = makeMesh('hepa_status_led', makeRoundedBox(0.18, 0.022, 0.022, 0.005, 1, 2.4), matLed, false);
        hepaBeacon.position.set(wallLeftInnerX + 0.44, hepaY, wallBackInnerZ + 0.908);
        animGroup.add(hepaBeacon);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-L.halfTile, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [L.halfTile, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.80, 1.54, wallBackInnerZ + 0.01], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    if (benchStyle === 'corner_worktop') {
        addSocket('tabletop_center', animGroup, [0.06, L.benchY + L.benchThick * 0.5, wallBackInnerZ + 0.28], [0, 0, 0], {
            accepts: ['prop_small', 'pickup', 'tool']
        });
    }

    addCollider({
        name: 'col_floor_slab', type: 'box', parentNode: animGroup,
        center: [0, L.floorH * 0.5, 0], halfExtents: [L.halfTile, L.floorH * 0.5, L.halfTile], layer: 'architecture'
    });
    addCollider({
        name: 'col_wall_back', type: 'box', parentNode: animGroup,
        center: [0, L.wallH * 0.5, wallBackZ], halfExtents: [L.halfTile, L.wallH * 0.5, L.wallD * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_wall_left', type: 'box', parentNode: animGroup,
        center: [wallLeftX, L.wallH * 0.5, leftWallCenterZ], halfExtents: [L.wallD * 0.5, L.wallH * 0.5, leftWallLen * 0.5], layer: 'architecture'
    });
    if (benchStyle === 'corner_worktop') {
        addCollider({
            name: 'col_corner_bench', type: 'box', parentNode: animGroup,
            center: [0.14, L.benchY, wallBackInnerZ + 0.28], halfExtents: [0.71, L.benchThick * 0.5, 0.28], layer: 'prop'
        });
    }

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