// Asset: ceramic_engine_spark_plug | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Glazed alumina ceramic engine spark plug with hex wrench shell, rolled steel threads, iridium electrode spark arc, and optional exhibition telemetry plinth.

export const meta = {
    id: 'ceramic_engine_spark_plug',
    name: 'Ceramic Engine Spark Plug',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'automotive_hardware', 'orbital_icon'],
    sceneTags: ['automotive', 'engine', 'spark_plug', 'ceramic', 'hardware', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'factory_oem', options: ['factory_oem', 'racing_iridium', 'vintage_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        threadReach: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.38, step: 0.04 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'OEM Alumina Showcase', values: { colorway: 'factory_oem', accentColor: '', threadReach: 0.30, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short-Reach Bare Plug', values: { colorway: 'factory_oem', accentColor: '', threadReach: 0.22, hasPedestal: false, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Long-Reach Racing Spec', values: { colorway: 'racing_iridium', accentColor: '', threadReach: 0.38, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Live Ignition Arc', values: { colorway: 'racing_iridium', accentColor: '#00E5FF', threadReach: 0.30, hasPedestal: true, hasOrbitRing: true, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Vintage Brass Plinth', values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', threadReach: 0.34, hasPedestal: true, hasOrbitRing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['twin_scroll_turbocharger', 'forged_alloy_piston', 'ignition_coil_pack', 'ceramic_brake_caliper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeLightningBoltGeo, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['factory_oem', 'racing_iridium', 'vintage_brass'], 'factory_oem');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const threadReach = clamp(options.threadReach, 0.22, 0.38, 0.30);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, threadReach, hasPedestal, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        factory_oem: {
            ceramic: '#F3F5F8', band: '#2F6FD6', steel: '#B8C4D0', thread: '#6C7582',
            copper: '#C97A42', brass: '#D4A24C', plinth: '#252A34', seal: '#2E333B', spark: '#00E5FF'
        },
        racing_iridium: {
            ceramic: '#ECEFF4', band: '#C93B4B', steel: '#5A6370', thread: '#3D444E',
            copper: '#D4A24C', brass: '#C8CED6', plinth: '#1E232B', seal: '#252930', spark: '#00E5FF'
        },
        vintage_brass: {
            ceramic: '#FFF6E5', band: '#3B8C5A', steel: '#C99A49', thread: '#786240',
            copper: '#A85C2E', brass: '#DFB15B', plinth: '#2B2420', seal: '#382E28', spark: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.factory_oem;
    const sparkHex = resolveHex(accentColor, pal.spark);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.14 * S : 0;
    const plugBottomY = hasPedestal ? plinthH + 0.085 * S : 0.0;
    const electrodeH = 0.078 * S;
    const threadH = threadReach * S;
    const gasketH = 0.022 * S;
    const flangeH = 0.028 * S;
    const hexH = 0.145 * S;
    const crimpH = 0.068 * S;
    const ceramicBarrelH = 0.195 * S;
    const ceramicRibsH = 0.245 * S;
    const terminalH = 0.125 * S;

    const threadBotY = plugBottomY + electrodeH;
    const gasketY = threadBotY + threadH;
    const flangeY = gasketY + gasketH;
    const hexBotY = flangeY + flangeH;
    const hexMidY = hexBotY + hexH * 0.5;
    const crimpBotY = hexBotY + hexH;
    const ceramicBotY = crimpBotY + crimpH;
    const ceramicRibsBotY = ceramicBotY + ceramicBarrelH;
    const ceramicTopY = ceramicRibsBotY + ceramicRibsH;
    const plugTopY = ceramicTopY + terminalH;

    const L = strictLayout({
        S,
        plinthW: 0.68 * S,
        plinthH,
        plinthD: 0.56 * S,
        plugBottomY,
        sparkGapY: plugBottomY + 0.032 * S,
        threadBotY,
        threadH,
        gasketY,
        gasketH,
        flangeY,
        flangeH,
        hexBotY,
        hexMidY,
        hexH,
        crimpBotY,
        crimpH,
        ceramicBotY,
        ceramicBarrelH,
        ceramicRibsBotY,
        ceramicRibsH,
        ceramicMidY: ceramicBotY + (ceramicBarrelH + ceramicRibsH) * 0.52,
        ceramicTopY,
        terminalH,
        plugTopY,
        rThread: 0.092 * S,
        rGasket: 0.124 * S,
        rFlange: 0.132 * S,
        rHex: 0.156 * S,
        rCeramic: 0.094 * S,
        rRib: 0.108 * S,
        rTerminal: 0.044 * S,
        rOrbit: 0.30 * S
    });

    const matCeramic = makeMat('mat_plug_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.14, metalness: 0.04, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08
    });
    const matBand = makeMat('mat_plug_band', 'cloth_accent', {
        color: pal.band, roughness: 0.20, metalness: 0.06, hdrClearcoat: 0.70
    });
    const matSteel = makeMat('mat_plug_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matThread = makeMat('mat_plug_thread', 'metal_hardware', {
        color: pal.thread, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matCopper = makeMat('mat_plug_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_plug_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'knurled_grip'
    });
    const matPlinth = makeMat('mat_plug_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matSeal = makeMat('mat_plug_seal', 'secondary_trim', {
        color: pal.seal, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
    });
    const matSpark = makeMat('mat_plug_spark', 'emissive_core', {
        color: sparkHex, roughness: 0.10, metalness: 0.08,
        emissive: sparkHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: sparkHex, dayEmissiveIntensity: 0.45,
        nightEmissive: sparkHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHeatRing = makeMat('mat_plug_heat_ring', 'emissive_core', {
        color: sparkHex, roughness: 0.16, metalness: 0.10,
        emissive: sparkHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: sparkHex, dayEmissiveIntensity: 0.18,
        nightEmissive: sparkHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.factory_oem;
        const g = rHex(applied.accentColor, p.spark);
        if (matByName.mat_plug_ceramic) matByName.mat_plug_ceramic.color.set(p.ceramic);
        if (matByName.mat_plug_band) matByName.mat_plug_band.color.set(p.band);
        if (matByName.mat_plug_steel) matByName.mat_plug_steel.color.set(p.steel);
        if (matByName.mat_plug_thread) matByName.mat_plug_thread.color.set(p.thread);
        if (matByName.mat_plug_copper) matByName.mat_plug_copper.color.set(p.copper);
        if (matByName.mat_plug_brass) matByName.mat_plug_brass.color.set(p.brass);
        if (matByName.mat_plug_plinth) matByName.mat_plug_plinth.color.set(p.plinth);
        if (matByName.mat_plug_seal) matByName.mat_plug_seal.color.set(p.seal);
        if (matByName.mat_plug_spark) {
            matByName.mat_plug_spark.color.set(g);
            setDayEmissive(matByName.mat_plug_spark, g, 0.45);
            setNightEmissive(matByName.mat_plug_spark, g, 1.85);
        }
        if (matByName.mat_plug_heat_ring) {
            matByName.mat_plug_heat_ring.color.set(g);
            setDayEmissive(matByName.mat_plug_heat_ring, g, 0.18);
            setNightEmissive(matByName.mat_plug_heat_ring, g, 1.35);
        }
    });

    // 1. Optional Exhibition Pedestal, Cradle Struts & Front Spec Plaque
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.105 * S, 0.026 * S, 0.105 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
                foot.position.set(sx * L.plinthW * 0.40, 0.013 * S, sz * L.plinthD * 0.38);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const wellPanel = makeMesh(
            'showcase_inspection_well',
            makeRecessedPanel(0.32 * S, 0.024 * S, 0.32 * S, 0.035 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' }),
            matSeal
        );
        wellPanel.position.set(0, L.plinthH + 0.006 * S, 0);
        animGroup.add(wellPanel);

        const rearVent = makeMesh(
            'showcase_rear_vent',
            makeRecessedPanel(0.36 * S, 0.072 * S, 0.028 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
            matSeal
        );
        rearVent.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 - 0.004 * S);
        animGroup.add(rearVent);

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.094 * S, 0.042 * S, 0.012 * S, 2, 2.55),
            matSteel
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_plug_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = sparkHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F3F5F8';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('IRIDIUM-9X SPARK PLUG', 28, 62, w - 56);
            ctx2d.fillStyle = sparkHex;
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillText('GAP 0.8mm  ·  TORQUE 25Nm  ·  5kΩ', 28, 114, w - 56);
        }, {
            width: 512, height: 150,
            dayEmissive: sparkHex, dayEmissiveIntensity: 0.25,
            nightEmissive: sparkHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.070 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const cradleRingGeo = makeLatheProfile([
            [0, 0], [L.rFlange + 0.022 * S, 0], [L.rFlange + 0.026 * S, 0.008 * S],
            [L.rFlange + 0.026 * S, 0.026 * S], [L.rFlange + 0.018 * S, 0.032 * S], [0, 0.032 * S]
        ], 24, null, 35);
        const cradleCollar = makeMesh('showcase_cradle_collar', cradleRingGeo, matSteel);
        cradleCollar.position.set(0, L.flangeY - 0.004 * S, 0);
        animGroup.add(cradleCollar);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(
                `showcase_cradle_strut_${tag}`,
                [sx * 0.22 * S, L.plinthH - 0.005 * S, -0.02 * S],
                [sx * (L.rFlange + 0.014 * S), L.flangeY + 0.012 * S, 0],
                [0.018 * S, 0.014 * S],
                matSteel,
                { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
            );
            const anchorPad = makeMesh(`showcase_strut_pad_${tag}`, makeRoundedBox(0.068 * S, 0.022 * S, 0.068 * S, 0.008 * S, 2, 2.4), matBrass);
            anchorPad.position.set(sx * 0.22 * S, L.plinthH + 0.008 * S, -0.02 * S);
            animGroup.add(anchorPad);
        }
    }

    // 2. Firing Tip: Insulator Nose, Iridium Center Electrode, J-Strap Ground Electrode & Live Spark Arc
    const noseGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.036 * S, 0.014 * S],
        [0.056 * S, 0.052 * S], [0.062 * S, 0.068 * S], [0, 0.068 * S]
    ], 20, null, 35);
    const noseMesh = markNamedPart(makeMesh('spark_plug_ceramic_nose', noseGeo, matCeramic));
    noseMesh.position.set(0, L.threadBotY - 0.032 * S, 0);
    animGroup.add(noseMesh);

    const centerElecGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.018 * S, 0.012 * S],
        [0.022 * S, 0.036 * S], [0, 0.036 * S]
    ], 16, null, 35);
    const centerElec = makeMesh('spark_plug_center_electrode', centerElecGeo, matSteel);
    centerElec.position.set(0, L.threadBotY - 0.044 * S, 0);
    animGroup.add(centerElec);

    const iridiumTipGeo = makeLatheProfile([
        [0, 0], [0.007 * S, 0], [0.009 * S, 0.008 * S],
        [0.012 * S, 0.018 * S], [0, 0.018 * S]
    ], 12, null, 35);
    const iridiumTip = markNamedPart(makeMesh('spark_plug_iridium_tip', iridiumTipGeo, matBrass));
    iridiumTip.position.set(0, L.sparkGapY + 0.006 * S, 0);
    animGroup.add(iridiumTip);

    const groundStrapPts = [
        [-0.068 * S, L.threadBotY + 0.014 * S, 0],
        [-0.068 * S, L.threadBotY - 0.018 * S, 0],
        [-0.062 * S, L.plugBottomY + 0.014 * S, 0],
        [-0.036 * S, L.plugBottomY + 0.008 * S, 0],
        [0.016 * S, L.plugBottomY + 0.010 * S, 0]
    ];
    const groundStrapGeo = makeTaperedTube(groundStrapPts, 0.014 * S, 18, 8, {
        profile: 'strap', aspect: 0.45, widthHint: [0, 0, 1], capEnds: true
    });
    const groundElectrode = markNamedPart(makeMesh('spark_plug_ground_electrode', groundStrapGeo, matThread));
    animGroup.add(groundElectrode);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.sparkGapY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 120, spinAxis: 'y', bobAmpMeters: 0.003 * S, bobHz: 4.0 }
    }));
    const arcGeo = makeLightningBoltGeo([0, 0.011 * S, 0], [0, -0.015 * S, 0], {
        segments: 7, jaggedness: 0.007 * S, radius: 0.0042 * S, branches: 2, seed: 42
    });
    const arcMesh = makeMesh('spark_plug_plasma_arc', arcGeo, matSpark, false);
    const plasmaCore = makeMesh(
        'spark_plug_plasma_core',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0))),
        matSpark,
        false
    );
    corePivot.add(arcMesh, plasmaCore);

    // 3. Rolled Steel Threaded Barrel & Copper Crush Washer
    const threadTurns = Math.max(6, Math.round(threadReach / 0.036));
    const threadSpan = L.threadH - 0.024 * S;
    const threadPairs = [
        [0, 0],
        [L.rThread * 0.84, 0],
        [L.rThread * 0.92, 0.010 * S]
    ];
    for (let i = 0; i < threadTurns; i++) {
        const y0 = 0.012 * S + (i / threadTurns) * threadSpan;
        const yMid = 0.012 * S + ((i + 0.5) / threadTurns) * threadSpan;
        const y1 = 0.012 * S + ((i + 1.0) / threadTurns) * threadSpan;
        threadPairs.push([L.rThread * 0.83, y0]);
        threadPairs.push([L.rThread * 1.02, yMid]);
        threadPairs.push([L.rThread * 0.83, y1]);
    }
    threadPairs.push([L.rThread * 0.82, L.threadH], [0, L.threadH]);
    const threadGeo = makeLatheProfile(threadPairs, 24, null, 45);
    const threadBarrel = markNamedPart(makeMesh('spark_plug_thread_barrel', threadGeo, matThread));
    threadBarrel.position.set(0, L.threadBotY, 0);
    animGroup.add(threadBarrel);

    const gasketGeo = makeLatheProfile([
        [0, 0],
        [L.rGasket * 0.92, 0],
        [L.rGasket * 1.03, L.gasketH * 0.35],
        [L.rGasket * 0.97, L.gasketH * 0.52],
        [L.rGasket * 1.03, L.gasketH * 0.72],
        [L.rGasket * 0.92, L.gasketH],
        [0, L.gasketH]
    ], 24, null, 35);
    const copperGasket = markNamedPart(makeMesh('spark_plug_copper_gasket', gasketGeo, matCopper));
    copperGasket.position.set(0, L.gasketY, 0);
    animGroup.add(copperGasket);

    // 4. Lower Seat Flange, 6-Sided Hex Wrench Nut & Crimped Steel Collar
    const flangeGeo = makeLatheProfile([
        [0, 0], [L.rFlange * 0.94, 0], [L.rFlange, L.flangeH * 0.35],
        [L.rFlange, L.flangeH * 0.82], [L.rFlange * 0.92, L.flangeH], [0, L.flangeH]
    ], 24, null, 35);
    const seatFlange = makeMesh('spark_plug_seat_flange', flangeGeo, matSteel);
    seatFlange.position.set(0, L.flangeY, 0);
    animGroup.add(seatFlange);

    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        hexPts.push([Math.cos(a) * L.rHex, Math.sin(a) * L.rHex]);
    }
    const hexGeo = makeBeveledExtrude(hexPts, L.hexH, 0.011 * S, {
        axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2, bevelHighlight: 0.22
    });
    const hexNut = markNamedPart(makeMesh('spark_plug_hex_nut', hexGeo, matSteel));
    hexNut.position.set(0, L.hexMidY, 0);
    animGroup.add(hexNut);

    const crimpGeo = makeLatheProfile([
        [0, 0],
        [L.rHex * 0.82, 0],
        [L.rHex * 0.85, L.crimpH * 0.24],
        [L.rHex * 0.78, L.crimpH * 0.56],
        [L.rCeramic * 1.18, L.crimpH * 0.88],
        [L.rCeramic * 1.06, L.crimpH],
        [0, L.crimpH]
    ], 24, null, 35);
    const crimpCollar = markNamedPart(makeMesh('spark_plug_crimp_collar', crimpGeo, matSteel));
    crimpCollar.position.set(0, L.crimpBotY, 0);
    animGroup.add(crimpCollar);

    const notchGeo = makeRoundedBox(0.020 * S, 0.024 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 + Math.PI / 6;
        const rNotch = L.rHex * 0.81;
        const notch = makeMesh(`spark_plug_crimp_notch_${i}`, notchGeo, matThread);
        notch.position.set(Math.cos(a) * rNotch, L.crimpBotY + L.crimpH * 0.36, Math.sin(a) * rNotch);
        notch.rotation.y = -a + Math.PI * 0.5;
        animGroup.add(notch);
    }
    notchGeo.dispose();

    const sealGeo = makeLatheProfile([
        [0, 0], [L.rCeramic * 1.11, 0], [L.rCeramic * 1.13, 0.009 * S],
        [L.rCeramic * 1.08, 0.018 * S], [0, 0.018 * S]
    ], 24, null, 30);
    const vitonSeal = makeMesh('spark_plug_viton_seal', sealGeo, matSeal);
    vitonSeal.position.set(0, L.ceramicBotY - 0.004 * S, 0);
    animGroup.add(vitonSeal);

    // 5. Glazed Alumina Ceramic Insulator Barrel, Color Stripes, Spec Decal & Flashover Ribs
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rCeramic * 1.04, 0],
        [L.rCeramic * 1.01, 0.022 * S],
        [L.rCeramic * 0.99, L.ceramicBarrelH * 0.55],
        [L.rCeramic * 0.97, L.ceramicBarrelH],
        [0, L.ceramicBarrelH]
    ], 28, null, 30);
    const ceramicBarrel = markNamedPart(makeMesh('spark_plug_ceramic_barrel', barrelGeo, matCeramic));
    ceramicBarrel.position.set(0, L.ceramicBotY, 0);
    animGroup.add(ceramicBarrel);

    const bandGeo = makeLatheProfile([
        [0, 0], [L.rCeramic * 1.045, 0], [L.rCeramic * 1.052, 0.008 * S],
        [L.rCeramic * 1.045, 0.016 * S], [0, 0.016 * S]
    ], 28, null, 30);
    const bandBot = makeMesh('spark_plug_ceramic_band_bot', bandGeo, matBand);
    bandBot.position.set(0, L.ceramicBotY + 0.024 * S, 0);
    const bandTop = makeMesh('spark_plug_ceramic_band_top', bandGeo, matBand);
    bandTop.position.set(0, L.ceramicBotY + 0.048 * S, 0);
    animGroup.add(bandBot, bandTop);
    bandGeo.dispose();

    const matCeramicDecal = makeCanvasDecal('mat_plug_ceramic_label', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.band;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OP3D-CR9', w * 0.5, 58, w - 24);
        ctx2d.fillStyle = '#252A34';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('ALUMINA · IRIDIUM', w * 0.5, 102, w - 24);
    }, { width: 320, height: 128, transparent: true, roughness: 0.16, metalness: 0.04 });
    mountSurfaceDecal('spark_plug_ceramic_label', ceramicBarrel, matCeramicDecal, [0.145 * S, 0.058 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.022 * S], conformToSurface: 'auto', parent: animGroup
    });

    const ribCount = 5;
    const ribPairs = [[0, 0], [L.rCeramic * 0.96, 0]];
    const ribZoneH = L.ceramicRibsH - 0.044 * S;
    for (let i = 0; i < ribCount; i++) {
        const y0 = 0.006 * S + (i / ribCount) * ribZoneH;
        const yQ1 = 0.006 * S + ((i + 0.25) / ribCount) * ribZoneH;
        const yMid = 0.006 * S + ((i + 0.50) / ribCount) * ribZoneH;
        const yQ3 = 0.006 * S + ((i + 0.75) / ribCount) * ribZoneH;
        const y1 = 0.006 * S + ((i + 1.0) / ribCount) * ribZoneH;
        const taper = 1.0 - (i / ribCount) * 0.11;
        ribPairs.push([L.rCeramic * 0.84 * taper, y0]);
        ribPairs.push([L.rRib * 0.98 * taper, yQ1]);
        ribPairs.push([L.rRib * 1.04 * taper, yMid]);
        ribPairs.push([L.rRib * 0.98 * taper, yQ3]);
        ribPairs.push([L.rCeramic * 0.84 * taper, y1]);
    }
    ribPairs.push(
        [L.rCeramic * 0.74, L.ceramicRibsH - 0.022 * S],
        [L.rCeramic * 0.62, L.ceramicRibsH - 0.006 * S],
        [L.rCeramic * 0.54, L.ceramicRibsH],
        [0, L.ceramicRibsH]
    );
    const ribsGeo = makeLatheProfile(ribPairs, 28, null, 28);
    const ceramicRibs = markNamedPart(makeMesh('spark_plug_ceramic_ribs', ribsGeo, matCeramic));
    ceramicRibs.position.set(0, L.ceramicRibsBotY - 0.006 * S, 0);
    animGroup.add(ceramicRibs);

    const heatRingGeo = makeLatheProfile([
        [0, 0], [L.rCeramic * 0.78, 0], [L.rCeramic * 0.81, 0.007 * S],
        [L.rCeramic * 0.78, 0.014 * S], [0, 0.014 * S]
    ], 24, null, 30);
    const heatRing = makeMesh('spark_plug_heat_ring', heatRingGeo, matHeatRing, false);
    heatRing.position.set(0, L.ceramicTopY - 0.028 * S, 0);
    animGroup.add(heatRing);

    // 6. Terminal Collar, Threaded Brass Stud & Barrel Ignition Nut
    const termCollarGeo = makeLatheProfile([
        [0, 0], [L.rTerminal * 1.18, 0], [L.rTerminal * 1.22, 0.012 * S],
        [L.rTerminal * 1.05, 0.022 * S], [0, 0.022 * S]
    ], 20, null, 35);
    const termCollar = makeMesh('spark_plug_terminal_collar', termCollarGeo, matSteel);
    termCollar.position.set(0, L.ceramicTopY - 0.004 * S, 0);
    animGroup.add(termCollar);

    const termStudGeo = makeLatheProfile([
        [0, 0], [L.rTerminal * 0.68, 0], [L.rTerminal * 0.68, 0.036 * S], [0, 0.036 * S]
    ], 16, null, 35);
    const termStud = makeMesh('spark_plug_terminal_stud', termStudGeo, matBrass);
    termStud.position.set(0, L.ceramicTopY + 0.014 * S, 0);
    animGroup.add(termStud);

    const termNutH = L.terminalH - 0.042 * S;
    const termNutGeo = makeLatheProfile([
        [0, 0],
        [L.rTerminal * 0.88, 0],
        [L.rTerminal * 1.04, termNutH * 0.16],
        [L.rTerminal * 0.76, termNutH * 0.44],
        [L.rTerminal * 1.08, termNutH * 0.72],
        [L.rTerminal * 0.96, termNutH * 0.90],
        [L.rTerminal * 0.68, termNutH],
        [0, termNutH]
    ], 22, null, 32);
    const termNut = markNamedPart(makeMesh('spark_plug_terminal_nut', termNutGeo, matBrass));
    termNut.position.set(0, L.ceramicTopY + 0.042 * S, 0);
    animGroup.add(termNut);

    const capPinGeo = makeLatheProfile([
        [0, 0], [L.rTerminal * 0.42, 0], [L.rTerminal * 0.32, 0.012 * S], [0, 0.014 * S]
    ], 14, null, 30);
    const capPin = makeMesh('spark_plug_terminal_cap_pin', capPinGeo, matSteel);
    capPin.position.set(0, L.plugTopY - 0.004 * S, 0);
    animGroup.add(capPin);

    // 7. Optional Orbiting Telemetry Scanner Ring
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ceramicMidY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringHolder = new THREE.Group();
        ringHolder.name = 'showcase_orbit_tilt';
        ringHolder.rotation.set(0.32, 0, 0.18);
        ringPivot.add(ringHolder);

        const orbitGeo = new THREE.TorusGeometry(L.rOrbit, 0.012 * S, 10, 32);
        const orbitMesh = makeMesh('showcase_orbit_ring', orbitGeo, matSteel);
        ringHolder.add(orbitMesh);
        orbitGeo.dispose();

        const podGeo = makeRoundedBox(0.042 * S, 0.030 * S, 0.036 * S, 0.008 * S, 2, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const pod = makeMesh(`showcase_orbit_pod_${tag}`, podGeo, matBrass);
            pod.position.set(sx * L.rOrbit, 0, 0);
            const lens = makeMesh(`showcase_orbit_lens_${tag}`, lensGeo, matHeatRing, false);
            lens.position.set(sx * (L.rOrbit - 0.018 * S), 0, 0);
            ringHolder.add(pod, lens);
        }
        podGeo.dispose();
        lensGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.plugTopY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_spark_plug_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}