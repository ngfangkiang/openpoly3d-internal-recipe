// Asset: monorail_support_pylon | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m elevated monorail straddle-beam guideway & sculpted hammerhead support pylon
// Supports single/twin-track viaducts, maintenance catwalk + access ladder, and localized night beacons

export const meta = {
    id: 'monorail_support_pylon',
    name: 'Monorail Support Pylon',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: {
        surface: 'floor',
        clearanceRadius: 3.0,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['modular_road_6m', 'tiling_surface', 'elevated_transit_pylon'],
    sceneTags: ['monorail', 'railway', 'metro', 'pylon', 'viaduct', 'transit', 'modular', 'bridge'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'civic_transit',
            options: ['civic_transit', 'cyber_maglev', 'industrial_steel']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        pylonHeight: { type: 'number', group: 'proportion', default: 4.6, min: 3.4, max: 5.8, step: 0.4 },
        beamCount: { type: 'number', group: 'structure', default: 1, min: 1, max: 2, step: 1 },
        hasServiceCatwalk: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Civic Transit Pylon',
            values: { colorway: 'civic_transit', accentColor: '', pylonHeight: 4.6, beamCount: 1, hasServiceCatwalk: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Clearance Span',
            values: { colorway: 'civic_transit', accentColor: '', pylonHeight: 3.4, beamCount: 1, hasServiceCatwalk: false, nightMode: false }
        },
        grand_max: {
            label: 'Twin-Track Express Pier',
            values: { colorway: 'industrial_steel', accentColor: '', pylonHeight: 5.8, beamCount: 2, hasServiceCatwalk: true, nightMode: false }
        },
        night_or_state: {
            label: 'Cyber Maglev Night',
            values: { colorway: 'cyber_maglev', accentColor: '#00E5FF', pylonHeight: 5.0, beamCount: 2, hasServiceCatwalk: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Twin-Beam Viaduct',
            values: { colorway: 'industrial_steel', accentColor: '#FF9E2C', pylonHeight: 4.2, beamCount: 2, hasServiceCatwalk: false, nightMode: false }
        }
    },
    relatedAssets: [
        'monorail_straight_span',
        'monorail_station_platform',
        'monorail_switch_junction',
        'metro_elevated_train_car'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_transit', 'cyber_maglev', 'industrial_steel'], 'civic_transit');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pylonHeight = clamp(options.pylonHeight, 3.4, 5.8, 4.6);
    const beamCount = clampInt(options.beamCount, 1, 2, 1);
    const hasServiceCatwalk = options.hasServiceCatwalk !== undefined ? Boolean(options.hasServiceCatwalk) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pylonHeight, beamCount, hasServiceCatwalk, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'road_track_bridge',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        civic_transit: {
            concrete: '#B7BFC9',
            concreteDark: '#7C8592',
            steel: '#5A6675',
            rail: '#C4D0DC',
            busbar: '#D4A24C',
            rubber: '#2B3038',
            hazard: '#E8A838',
            beacon: '#00E5FF',
            signBg: '#1E2A3A'
        },
        cyber_maglev: {
            concrete: '#343C48',
            concreteDark: '#202630',
            steel: '#4E5B6E',
            rail: '#B8C8DA',
            busbar: '#00C8E8',
            rubber: '#191D24',
            hazard: '#FF3B6B',
            beacon: '#00E5FF',
            signBg: '#101824'
        },
        industrial_steel: {
            concrete: '#92989E',
            concreteDark: '#5B6168',
            steel: '#46525E',
            rail: '#BAC4CE',
            busbar: '#C88D3B',
            rubber: '#282C32',
            hazard: '#F2B632',
            beacon: '#FF9E2C',
            signBg: '#23282E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_transit;
    const glowHex = resolveHex(accentColor, pal.beacon);
    const smoothVal = roleProfile.smoothness || 2.4;

    const beamH = 0.78;
    const beamW = 0.72;
    const trackHalfSpacing = beamCount === 2 ? 1.18 : 0;
    const plinthBaseH = 0.24;
    const plinthCollarH = 0.20;
    const plinthH = plinthBaseH + plinthCollarH;
    const bearingH = 0.14;
    const capH = beamCount === 2 ? 0.68 : 0.56;
    const beamTopY = pylonHeight;
    const beamBotY = beamTopY - beamH;
    const capTopY = beamBotY - bearingH;
    const capBotY = capTopY - capH;
    const colH = Math.max(1.2, capBotY - plinthH + 0.08);
    const colW = beamCount === 2 ? 1.16 : 0.96;
    const colD = 1.04;
    const capTopW = beamCount === 2 ? (trackHalfSpacing * 2 + beamW + 0.56) : (beamW + 0.72);
    const capBotW = colW * 0.88;
    const capD = 1.08;
    const plinthW = beamCount === 2 ? 2.10 : 1.78;
    const plinthD = 1.92;
    const catwalkW = beamCount === 2 ? 1.08 : 0.76;
    const catwalkX = beamCount === 2 ? 0 : (beamW * 0.5 + catwalkW * 0.5 + 0.18);
    const catwalkY = beamBotY + 0.16;

    const L = strictLayout({
        snap: 6.0,
        beamW,
        beamH,
        beamTopY,
        beamBotY,
        trackHalfSpacing,
        plinthBaseH,
        plinthCollarH,
        plinthH,
        plinthW,
        plinthD,
        colW,
        colD,
        colH,
        capBotY,
        capTopY,
        capH,
        capTopW,
        capBotW,
        capD,
        bearingH,
        catwalkW,
        catwalkX,
        catwalkY,
        plaqueY: plinthH + colH * 0.62
    });

    const matConcrete = makeMat('mat_pylon_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matConcreteDark = makeMat('mat_pylon_concrete_dark', 'stone_mineral', {
        color: pal.concreteDark,
        roughness: 0.86,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone'
    });
    const matSteel = makeMat('mat_pylon_steel', 'secondary_trim', {
        color: pal.steel,
        roughness: 0.42,
        metalness: 0.44,
        hdrMetalness: 0.78,
        microTexture: true,
        microKind: 'panel_lines'
    });
    const matRail = makeMat('mat_guideway_rail', 'metal_hardware', {
        color: pal.rail,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBusbar = makeMat('mat_power_busbar', 'metal_hardware', {
        color: pal.busbar,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_bearing_rubber', 'primary_surface', {
        color: pal.rubber,
        roughness: 0.82,
        metalness: 0.04,
        microTexture: true,
        microKind: 'rubber'
    });
    const matHazard = makeMat('mat_safety_hazard', 'cloth_accent', {
        color: pal.hazard,
        roughness: 0.46,
        metalness: 0.08
    });
    const matBeaconGlass = makeMat('mat_beacon_lens', 'glass_clear', {
        color: '#D8F6FF',
        roughness: 0.12,
        metalness: 0.12,
        transparent: true,
        opacity: 0.48,
        depthWrite: false
    });
    const matGlow = makeMat('mat_transit_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_pylon_id_plaque', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(24, 26, 26, h - 52);
        ctx.fillStyle = '#F4F8FC';
        ctx.font = 'bold 84px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('M-04', 70, h * 0.42, w - 100);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('EXPRESS GUIDEWAY', 72, h * 0.76, w - 100);
    }, {
        width: 512,
        height: 256,
        roughness: 0.36,
        metalness: 0.12,
        transparent: false,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.35
    });

    const matCabinetDecal = makeCanvasDecal('mat_cabinet_telemetry', (ctx, w, h) => {
        ctx.fillStyle = '#141B24';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(16, 18, w - 32, 54);
        ctx.fillStyle = '#141B24';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HIGH VOLTAGE', w * 0.5, 45, w - 48);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(22, 92, w - 44, 150);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('750V DC BUS', w * 0.5, 138, w - 64);
        ctx.fillStyle = '#9BD8EE';
        ctx.font = '24px monospace';
        ctx.fillText('STATUS: NOMINAL', w * 0.5, 192, w - 64);
        for (let i = 0; i < 4; i++) {
            ctx.fillStyle = i === 0 ? '#3DF59A' : '#2C3848';
            ctx.fillRect(30 + i * 50, 272, 34, 24);
        }
    }, {
        width: 256,
        height: 360,
        roughness: 0.32,
        metalness: 0.10,
        transparent: false,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_transit;
        const g = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_pylon_concrete) matByName.mat_pylon_concrete.color.set(p.concrete);
        if (matByName.mat_pylon_concrete_dark) matByName.mat_pylon_concrete_dark.color.set(p.concreteDark);
        if (matByName.mat_pylon_steel) matByName.mat_pylon_steel.color.set(p.steel);
        if (matByName.mat_guideway_rail) matByName.mat_guideway_rail.color.set(p.rail);
        if (matByName.mat_power_busbar) matByName.mat_power_busbar.color.set(p.busbar);
        if (matByName.mat_bearing_rubber) matByName.mat_bearing_rubber.color.set(p.rubber);
        if (matByName.mat_safety_hazard) matByName.mat_safety_hazard.color.set(p.hazard);
        if (matByName.mat_transit_beacon) {
            matByName.mat_transit_beacon.color.set(g);
            setDayEmissive(matByName.mat_transit_beacon, g, 0.25);
            setNightEmissive(matByName.mat_transit_beacon, g, 1.55);
        }
    });

    const pylonGroup = makeGroup('pylon_structure_group');
    const guidewayGroup = makeGroup('guideway_span_group');
    animGroup.add(pylonGroup);
    animGroup.add(guidewayGroup);

    // 1. Foundation Plinth, Baseplates & Safety Bollards
    const plinthBase = markNamedPart(makeMesh(
        'pylon_foundation_pad',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.05, { segments: 2, smoothness: smoothVal })),
        matConcreteDark
    ));
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    pylonGroup.add(plinthBase);

    const plinthCollar = markNamedPart(makeMesh(
        'pylon_plinth_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.34, L.plinthCollarH + 0.02, L.plinthD - 0.32, 0.04, { segments: 2, smoothness: smoothVal, taper: 0.92 })),
        matConcrete
    ));
    plinthCollar.position.set(0, L.plinthBaseH + L.plinthCollarH * 0.5 - 0.01, 0);
    pylonGroup.add(plinthCollar);

    const basePlateGeo = makeRoundedBox(0.32, 0.04, 0.32, 0.008, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.026, 0], [0.026, 0.036], [0.018, 0.048], [0, 0.048]], 6);
    const rBollard = 0.075;
    const bollardGeo = makeLatheProfile([
        [0, 0], [rBollard * 1.18, 0], [rBollard * 1.18, 0.05],
        [rBollard, 0.07], [rBollard, 0.52], [rBollard * 0.72, 0.59], [0, 0.61]
    ], 10);
    const bollardBandGeo = makeLatheProfile([
        [0, 0], [rBollard * 1.07, 0], [rBollard * 1.07, 0.09], [0, 0.09]
    ], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const plate = makeMesh(`plinth_baseplate_${tag}`, basePlateGeo, matSteel);
            plate.position.set(sx * (L.colW * 0.42), L.plinthH + 0.01, sz * (L.colD * 0.40));
            pylonGroup.add(plate);

            const bolt = makeMesh(`plinth_anchor_bolt_${tag}`, boltGeo, matRail);
            bolt.position.set(sx * (L.colW * 0.42), L.plinthH + 0.026, sz * (L.colD * 0.40));
            pylonGroup.add(bolt);

            const bx = sx * (L.plinthW * 0.5 - 0.16);
            const bz = sz * (L.plinthD * 0.5 - 0.16);
            const bollard = makeMesh(`safety_bollard_${tag}`, bollardGeo, matSteel);
            bollard.position.set(bx, L.plinthBaseH - 0.02, bz);
            pylonGroup.add(bollard);

            const band = makeMesh(`safety_bollard_band_${tag}`, bollardBandGeo, matHazard);
            band.position.set(bx, L.plinthBaseH + 0.36, bz);
            pylonGroup.add(band);
        }
    }
    basePlateGeo.dispose();
    boltGeo.dispose();
    bollardGeo.dispose();
    bollardBandGeo.dispose();

    // 2. Sculpted Tapered Pylon Column, Fluted Pilasters, Service Cabinet & Conduit
    const colShaft = markNamedPart(makeMesh(
        'pylon_column_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colD, 0.08, { segments: 2, smoothness: smoothVal, taper: 0.86, taperAnchor: 'bottom' })),
        matConcrete
    ));
    colShaft.position.set(0, L.plinthH - 0.04 + L.colH * 0.5, 0);
    pylonGroup.add(colShaft);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW * 0.46, L.colH - 0.18, 0.12, 0.025, { segments: 2, smoothness: smoothVal, taper: 0.88, taperAnchor: 'bottom' }));
    for (const sz of [-1, 1]) {
        const pilaster = makeMesh(`pylon_pilaster_${sz > 0 ? 'front' : 'back'}`, pilasterGeo, matConcreteDark);
        pilaster.position.set(0, L.plinthH + L.colH * 0.5 - 0.02, sz * (L.colD * 0.48));
        pylonGroup.add(pilaster);
    }
    pilasterGeo.dispose();

    // Front & Back Identification Plaques (4-view polish)
    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62, 0.32, 0.06, 0.012, 1, 2.5));
    const plaqueT = (L.plaqueY - (L.plinthH - 0.04)) / L.colH;
    const colHalfDAtPlaque = (L.colD * 0.5) * (1 - 0.14 * plaqueT) + 0.045;
    for (const sz of [-1, 1]) {
        const sideTag = sz > 0 ? 'front' : 'back';
        const plaqueFrame = markNamedPart(makeMesh(`pylon_id_frame_${sideTag}`, plaqueFrameGeo, matSteel));
        plaqueFrame.position.set(0, L.plaqueY, sz * (colHalfDAtPlaque + 0.02));
        pylonGroup.add(plaqueFrame);
        mountSurfaceDecal(`pylon_id_decal_${sideTag}`, plaqueFrame, matPlaqueDecal, [0.54, 0.25], {
            face: sz > 0 ? '+z' : '-z',
            surfaceOffset: 0.0045
        });
    }
    plaqueFrameGeo.dispose();

    // Asymmetric +X Recessed Service & Telemetry Cabinet
    const cabY = L.plinthH + 0.72;
    const cabT = (cabY - (L.plinthH - 0.04)) / L.colH;
    const colHalfWAtCab = (L.colW * 0.5) * (1 - 0.14 * cabT);
    const cabinet = markNamedPart(makeMesh(
        'pylon_service_cabinet',
        makeRecessedPanel(0.16, 0.92, 0.56, 0.045, 0.055, 0.008, { upAxis: '+x' }),
        matSteel
    ));
    cabinet.position.set(colHalfWAtCab + 0.065, cabY, 0);
    pylonGroup.add(cabinet);

    const cabPanelBack = makeMesh('pylon_cabinet_display', makeRoundedBox(0.03, 0.74, 0.42, 0.006, 1, 2.5), matRubber);
    cabPanelBack.position.set(colHalfWAtCab + 0.105, cabY, 0);
    pylonGroup.add(cabPanelBack);
    mountSurfaceDecal('pylon_cabinet_decal', cabPanelBack, matCabinetDecal, [0.36, 0.64], {
        face: '+x',
        surfaceOffset: 0.0045
    });

    const cabHandle = makeMesh('pylon_cabinet_handle', makeRoundedBox(0.04, 0.18, 0.03, 0.006, 1, 2.5), matRail);
    cabHandle.position.set(colHalfWAtCab + 0.155, cabY - 0.04, 0.21);
    pylonGroup.add(cabHandle);

    // Asymmetric -X Vertical High-Voltage Conduit & Junction Box
    const condXBot = -L.colW * 0.5 - 0.045;
    const condXTop = -L.colW * 0.43 - 0.045;
    const conduit = markNamedPart(makeMesh(
        'pylon_power_conduit',
        makeTaperedTube([
            [condXBot, L.plinthH - 0.02, -0.18],
            [condXBot, L.plinthH + L.colH * 0.45, -0.18],
            [condXTop, L.capBotY + 0.08, -0.18]
        ], 0.042, 12, 8),
        matSteel
    ));
    pylonGroup.add(conduit);

    const clampGeo = makeRoundedBox(0.14, 0.05, 0.12, 0.008, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const f = 0.22 + i * 0.28;
        const cx = condXBot + (condXTop - condXBot) * f;
        const cy = L.plinthH + L.colH * f;
        const cl = makeMesh(`conduit_clamp_${i + 1}`, clampGeo, matRail);
        cl.position.set(cx + 0.03, cy, -0.18);
        pylonGroup.add(cl);
    }
    clampGeo.dispose();

    const jBox = makeMesh('pylon_junction_box', makeRoundedBox(0.18, 0.28, 0.24, 0.015, 1, 2.5), matSteel);
    jBox.position.set(condXBot + 0.02, L.plinthH + 0.24, -0.18);
    pylonGroup.add(jBox);

    // 3. Sculpted Hammerhead Pier Cap & Seismic Bearings
    const halfBot = L.capBotW * 0.5;
    const halfTop = L.capTopW * 0.5;
    const capPts = [
        [-halfBot, 0],
        [halfBot, 0],
        [halfTop, L.capH * 0.62],
        [halfTop, L.capH],
        [-halfTop, L.capH],
        [-halfTop, L.capH * 0.62]
    ];
    const pierCap = markNamedPart(makeMesh(
        'pylon_hammerhead_cap',
        bakeConvexEdgeHighlight(makeBeveledExtrude(capPts, L.capD, 0.045, { axis: 'z', cornerRadius: 0.05, bevelSegments: 2 })),
        matConcrete
    ));
    pierCap.position.set(0, L.capBotY, 0);
    pylonGroup.add(pierCap);

    const capTrim = makeMesh(
        'pylon_cap_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.capTopW + 0.06, 0.07, L.capD + 0.06, 0.018, 1, 2.5)),
        matConcreteDark
    );
    capTrim.position.set(0, L.capTopY - 0.02, 0);
    pylonGroup.add(capTrim);

    // Diagonal Steel Haunch Braces under Hammerhead Arms
    if (beamCount === 2) {
        for (const sx of [-1, 1]) {
            const brace = markNamedPart(makeStrutBetween(
                `pylon_haunch_brace_${sx > 0 ? 'l' : 'r'}`,
                [sx * (L.colW * 0.42), L.capBotY - 0.62, 0],
                [sx * (L.trackHalfSpacing + 0.12), L.capBotY + L.capH * 0.58, 0],
                [0.09, 0.08],
                matSteel,
                { embed: 0.06, radialSeg: 8 }
            ));
            pylonGroup.add(brace);
        }
    }

    // Cantilevered Transit Signal Beacon Mast (asymmetric +X pier cap end)
    const mastX = halfTop + 0.06;
    const beaconArm = makeStrutBetween(
        'signal_beacon_arm',
        [halfTop - 0.08, L.capTopY - 0.16, 0.34],
        [mastX + 0.24, L.capTopY + 0.28, 0.34],
        [0.036, 0.032],
        matSteel,
        { embed: 0.03, radialSeg: 8 }
    );
    pylonGroup.add(beaconArm);

    const beaconBody = markNamedPart(makeMesh('signal_beacon_housing', makeRoundedBox(0.18, 0.36, 0.18, 0.025, 1, 2.5), matSteel));
    beaconBody.position.set(mastX + 0.24, L.capTopY + 0.44, 0.34);
    pylonGroup.add(beaconBody);

    const beaconCore = makeMesh('signal_beacon_core', makeRoundedBox(0.11, 0.18, 0.11, 0.02, 1, 2.4), matGlow, false);
    beaconCore.position.set(mastX + 0.24, L.capTopY + 0.68, 0.34);
    pylonGroup.add(beaconCore);

    const beaconLens = makeMesh('signal_beacon_lens', makeRoundedBox(0.15, 0.22, 0.15, 0.03, 1, 2.4), matBeaconGlass, false);
    beaconLens.position.set(mastX + 0.24, L.capTopY + 0.68, 0.34);
    pylonGroup.add(beaconLens);

    const beaconCap = makeMesh('signal_beacon_cap', makeRoundedBox(0.16, 0.04, 0.16, 0.01, 1, 2.5), matSteel);
    beaconCap.position.set(mastX + 0.24, L.capTopY + 0.80, 0.34);
    pylonGroup.add(beaconCap);

    // 4. 6.000m Straddle-Beam Monorail Guideway Spans (strictly flatAxes: ['z'])
    const beamOffsetsX = beamCount === 2 ? [-L.trackHalfSpacing, L.trackHalfSpacing] : [0];
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.snap, 0.032, { segments: 2, smoothness: smoothVal, flatAxes: ['z'] }));
    const trackDeckGeo = makeRoundedBox(L.beamW - 0.16, 0.032, L.snap, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const guideRailGeo = makeRoundedBox(0.048, 0.09, L.snap, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const busbarGeo = makeRoundedBox(0.038, 0.056, L.snap, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const ledStripGeo = makeRoundedBox(0.028, 0.034, L.snap, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const bracketGeo = makeRoundedBox(0.08, 0.14, 0.12, 0.01, 1, 2.5);
    const saddleGeo = makeRoundedBox(L.beamW + 0.16, 0.06, 0.84, 0.012, 1, 2.5);
    const bearingGeo = makeRoundedBox(L.beamW - 0.08, L.bearingH + 0.02, 0.28, 0.015, 1, 2.5);
    const sideRecessGeo = makeRecessedPanel(0.06, 0.24, 0.72, 0.03, 0.035, 0.006, { upAxis: '+x' });
    const sideRecessNegGeo = makeRecessedPanel(0.06, 0.24, 0.72, 0.03, 0.035, 0.006, { upAxis: '-x' });

    for (let bi = 0; bi < beamOffsetsX.length; bi++) {
        const bx = beamOffsetsX[bi];
        const bTag = beamCount === 2 ? (bx < 0 ? 'r' : 'l') : 'main';

        // Bearing Saddle & Twin Elastomeric Seismic Pads
        const saddle = makeMesh(`bearing_saddle_${bTag}`, saddleGeo, matSteel);
        saddle.position.set(bx, L.capTopY + 0.02, 0);
        pylonGroup.add(saddle);

        for (const bz of [-0.24, 0.24]) {
            const pad = makeMesh(`seismic_bearing_${bTag}_${bz > 0 ? 'f' : 'b'}`, bearingGeo, matRubber);
            pad.position.set(bx, L.capTopY + L.bearingH * 0.5 + 0.01, bz);
            pylonGroup.add(pad);
        }

        // Primary 6.0m Box-Girder Straddle Beam
        const beam = markNamedPart(makeMesh(`monorail_guideway_beam_${bTag}`, beamGeo, matConcrete));
        beam.position.set(bx, L.beamBotY + L.beamH * 0.5, 0);
        guidewayGroup.add(beam);

        // Top Running Traction Surface
        const deck = makeMesh(`guideway_running_deck_${bTag}`, trackDeckGeo, matRubber);
        deck.position.set(bx, L.beamTopY + 0.010, 0);
        guidewayGroup.add(deck);

        // Twin Steel Guide Rails, Power Busbar, Brackets, Side Recesses & LED Strip
        for (const sx of [-1, 1]) {
            const sTag = sx > 0 ? 'l' : 'r';
            const railX = bx + sx * (L.beamW * 0.5 + 0.028);

            const guideRail = markNamedPart(makeMesh(`guideway_steel_rail_${bTag}_${sTag}`, guideRailGeo, matRail));
            guideRail.position.set(railX, L.beamTopY - 0.18, 0);
            guidewayGroup.add(guideRail);

            const busbar = makeMesh(`guideway_power_busbar_${bTag}_${sTag}`, busbarGeo, matBusbar);
            busbar.position.set(railX, L.beamBotY + 0.26, 0);
            guidewayGroup.add(busbar);

            const ledStrip = makeMesh(`guideway_led_strip_${bTag}_${sTag}`, ledStripGeo, matGlow, false);
            ledStrip.position.set(bx + sx * (L.beamW * 0.5 + 0.012), L.beamBotY + 0.11, 0);
            guidewayGroup.add(ledStrip);

            for (const kz of [-2.25, -0.75, 0.75, 2.25]) {
                const brk = makeMesh(`rail_bracket_${bTag}_${sTag}_${kz}`, bracketGeo, matSteel);
                brk.position.set(bx + sx * (L.beamW * 0.5 - 0.005), L.beamTopY - 0.18, kz);
                guidewayGroup.add(brk);
            }

            const recess = makeMesh(`guideway_recess_${bTag}_${sTag}`, sx > 0 ? sideRecessGeo : sideRecessNegGeo, matConcreteDark);
            recess.position.set(bx + sx * (L.beamW * 0.5 + 0.008), L.beamBotY + L.beamH * 0.52, 0);
            guidewayGroup.add(recess);
        }
    }
    beamGeo.dispose();
    trackDeckGeo.dispose();
    guideRailGeo.dispose();
    busbarGeo.dispose();
    ledStripGeo.dispose();
    bracketGeo.dispose();
    saddleGeo.dispose();
    bearingGeo.dispose();
    sideRecessGeo.dispose();
    sideRecessNegGeo.dispose();

    // 5. Optional Elevated Maintenance Catwalk & Vertical Access Ladder
    if (hasServiceCatwalk) {
        const catwalkDeck = markNamedPart(makeMesh(
            'service_catwalk_deck',
            bakeConvexEdgeHighlight(makeRoundedBox(L.catwalkW, 0.08, L.snap, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['z'] })),
            matSteel
        ));
        catwalkDeck.position.set(L.catwalkX, L.catwalkY, 0);
        guidewayGroup.add(catwalkDeck);

        const outriggerGeo = makeRoundedBox(L.catwalkW + 0.24, 0.08, 0.10, 0.01, 1, 2.5);
        for (const oz of [-2.25, -0.75, 0.75, 2.25]) {
            const outrigger = makeMesh(`catwalk_outrigger_${oz}`, outriggerGeo, matSteel);
            outrigger.position.set(beamCount === 2 ? 0 : (L.catwalkX - 0.08), L.catwalkY - 0.07, oz);
            guidewayGroup.add(outrigger);
        }
        outriggerGeo.dispose();

        const railSides = beamCount === 2 ? [-1, 1] : [1];
        const stanchionGeo = makeRoundedBox(0.045, 0.92, 0.045, 0.008, 1, 2.5);
        const handRailGeo = makeRoundedBox(0.04, 0.04, L.snap, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
        const toePlateGeo = makeRoundedBox(0.03, 0.10, L.snap, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });

        for (const rs of railSides) {
            const rx = L.catwalkX + rs * (L.catwalkW * 0.5 - 0.04);
            const rTag = rs > 0 ? 'l' : 'r';
            for (const pz of [-2.4, -1.2, 0, 1.2, 2.4]) {
                const st = makeMesh(`catwalk_stanchion_${rTag}_${pz}`, stanchionGeo, matRail);
                st.position.set(rx, L.catwalkY + 0.46, pz);
                guidewayGroup.add(st);
            }
            const topRail = markNamedPart(makeMesh(`catwalk_handrail_top_${rTag}`, handRailGeo, matRail));
            topRail.position.set(rx, L.catwalkY + 0.90, 0);
            guidewayGroup.add(topRail);

            const midRail = makeMesh(`catwalk_handrail_mid_${rTag}`, handRailGeo, matRail);
            midRail.position.set(rx, L.catwalkY + 0.48, 0);
            guidewayGroup.add(midRail);

            const toe = makeMesh(`catwalk_toeplate_${rTag}`, toePlateGeo, matHazard);
            toe.position.set(rx, L.catwalkY + 0.08, 0);
            guidewayGroup.add(toe);
        }
        stanchionGeo.dispose();
        handRailGeo.dispose();
        toePlateGeo.dispose();

        // Vertical Steel Access Ladder on -Z rear column face
        const ladBotY = L.plinthBaseH + 0.10;
        const ladTopY = L.capBotY + 0.08;
        const ladH = Math.max(1.0, ladTopY - ladBotY);
        const ladZ = -(L.colD * 0.5 + 0.14);
        const ladHalfW = 0.20;

        const ladRailGeo = makeRoundedBox(0.036, ladH, 0.046, 0.008, 1, 2.5);
        for (const sx of [-1, 1]) {
            const lr = makeMesh(`access_ladder_rail_${sx > 0 ? 'l' : 'r'}`, ladRailGeo, matRail);
            lr.position.set(sx * ladHalfW, ladBotY + ladH * 0.5, ladZ);
            pylonGroup.add(lr);
        }
        ladRailGeo.dispose();

        const rungCount = Math.max(4, Math.floor(ladH / 0.32));
        const rungGeo = makeRoundedBox(ladHalfW * 2 + 0.02, 0.026, 0.026, 0.006, 1, 2.5);
        for (let i = 0; i < rungCount; i++) {
            const ry = ladBotY + 0.22 + i * ((ladH - 0.36) / Math.max(1, rungCount - 1));
            const rung = makeMesh(`access_ladder_rung_${i + 1}`, rungGeo, matRail);
            rung.position.set(0, ry, ladZ);
            pylonGroup.add(rung);
        }
        rungGeo.dispose();

        const ladStandoffGeo = makeRoundedBox(0.04, 0.04, 0.24, 0.006, 1, 2.5);
        for (const f of [0.18, 0.52, 0.86]) {
            const sy = ladBotY + ladH * f;
            for (const sx of [-1, 1]) {
                const so = makeMesh(`ladder_standoff_${sx > 0 ? 'l' : 'r'}_${f}`, ladStandoffGeo, matSteel);
                so.position.set(sx * ladHalfW, sy, ladZ + 0.11);
                pylonGroup.add(so);
            }
        }
        ladStandoffGeo.dispose();
    }

    // Standard Modular Road/Track Ports & Wall Mount Socket
    addSocket('entry_port', animGroup, [0, L.beamTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.beamTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('wall_mount', animGroup, [0, L.plaqueY, colHalfDAtPlaque + 0.06], [0, 0, 0], { accepts: ['prop_small'] });

    // Analytical Physics Colliders
    addAutoCollider(pylonGroup, { name: 'col_pylon_column', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(guidewayGroup, { name: 'col_guideway_span', type: 'box', parentNode: animGroup, layer: 'terrain' });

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