// Asset: pull_cord_gas_generator | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Portable pull-cord gas generator with tubular roll cage, recoil starter, rotary flywheel, and power panel.
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism

export const meta = {
    id: 'pull_cord_gas_generator',
    name: 'Pull Cord Gas Generator',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'pull_start', 'power_supply'],
    sceneTags: ['generator', 'gas', 'pull_cord', 'engine', 'factory', 'construction', 'power', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'contractor_red', options: ['contractor_red', 'hazard_yellow', 'tactical_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pullCordExtend: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 0.32, step: 0.04 },
        hasWheelKit: { type: 'boolean', group: 'structure', default: true },
        hasFuelGauge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Contractor Red 6500W', values: { colorway: 'contractor_red', accentColor: '', pullCordExtend: 0.0, hasWheelKit: true, hasFuelGauge: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Skid Frame', values: { colorway: 'hazard_yellow', accentColor: '', pullCordExtend: 0.0, hasWheelKit: false, hasFuelGauge: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Jobsite Pro', values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', pullCordExtend: 0.16, hasWheelKit: true, hasFuelGauge: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Running Active', values: { colorway: 'contractor_red', accentColor: '#00E5FF', pullCordExtend: 0.24, hasWheelKit: true, hasFuelGauge: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tactical Field Skid', values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', pullCordExtend: 0.0, hasWheelKit: false, hasFuelGauge: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['portable_air_compressor', 'industrial_welding_cart', 'jobsite_work_light_tower', 'heavy_fuel_jerrycan'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeCogPoints, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['contractor_red', 'hazard_yellow', 'tactical_olive'], 'contractor_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pullCordExtend = clamp(options.pullCordExtend, 0.0, 0.32, 0.0);
    const hasWheelKit = options.hasWheelKit !== undefined ? Boolean(options.hasWheelKit) : true;
    const hasFuelGauge = options.hasFuelGauge !== undefined ? Boolean(options.hasFuelGauge) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pullCordExtend, hasWheelKit, hasFuelGauge, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        contractor_red: { primary: '#C93B4B', cage: '#2A3038', engine: '#B8C4D0', trim: '#3A414A', glow: '#3FB950', rim: '#D4A24C' },
        hazard_yellow: { primary: '#E5A924', cage: '#262B32', engine: '#AEB8C4', trim: '#353C46', glow: '#FF9E2C', rim: '#B8C4D0' },
        tactical_olive: { primary: '#4D6144', cage: '#2B2E29', engine: '#9EA6A0', trim: '#393E36', glow: '#00E5FF', rim: '#8C7A52' }
    };
    const pal = PALETTES[colorway] || PALETTES.contractor_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cageW = 0.86 * S;
    const cageH = 0.58 * S;
    const cageD = 0.56 * S;
    const rWheel = 0.135 * S;
    const baseY = hasWheelKit ? 0.125 * S : 0.055 * S;
    const topRailY = baseY + cageH;
    const deckY = baseY + 0.045 * S;
    const recoilX = -0.06 * S;
    const recoilY = deckY + 0.21 * S;
    const recoilZ = cageD * 0.34;
    const cordOriginX = recoilX + 0.085 * S;
    const cordOriginY = recoilY + 0.082 * S;
    const cordOriginZ = recoilZ + 0.092 * S;

    const L = strictLayout({
        S, cageW, cageH, cageD,
        cageHalfW: cageW * 0.5,
        cageHalfD: cageD * 0.5,
        rTube: 0.020 * S,
        rWheel,
        baseY,
        topRailY,
        deckY,
        tankY: topRailY - 0.088 * S,
        tankW: cageW * 0.86,
        tankH: 0.155 * S,
        tankD: cageD * 0.84,
        recoilX,
        recoilY,
        recoilZ,
        rRecoil: 0.145 * S,
        rFan: 0.112 * S,
        cordOriginX,
        cordOriginY,
        cordOriginZ,
        pullExt: pullCordExtend * S,
        altX: 0.19 * S,
        altY: deckY + 0.185 * S,
        altZ: -0.04 * S,
        rAlt: 0.132 * S,
        mufflerX: -0.27 * S,
        mufflerY: deckY + 0.23 * S,
        mufflerZ: -0.14 * S,
        panelX: cageW * 0.5 - 0.03 * S,
        panelY: deckY + 0.20 * S,
        panelZ: 0.0,
        rGauge: 0.044 * S,
        rVolt: 0.040 * S,
        hasWheelKit,
        hasFuelGauge
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matPrimary = makeMat('mat_gen_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.34, metalness: 0.28, hdrMetalness: 0.46,
        clearcoat: 0.25, clearcoatRoughness: 0.32, microKind: 'metal'
    });
    const matCage = makeMat('mat_gen_cage', 'secondary_trim', {
        color: pal.cage, roughness: 0.48, metalness: 0.42, hdrMetalness: 0.72, microKind: 'metal'
    });
    const matEngine = makeMat('mat_gen_engine', 'metal_hardware', {
        color: pal.engine, roughness: 0.36, metalness: 0.56, hdrMetalness: 0.86, microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_gen_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_gen_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.76, microKind: 'panel_lines'
    });
    const matFan = makeMat('mat_gen_fan', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matCopper = makeMat('mat_gen_copper', 'metal_hardware', {
        color: '#B86A36', roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_gen_rubber', 'secondary_trim', {
        color: '#22262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matRim = makeMat('mat_gen_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matCord = makeMat('mat_gen_cord', 'cloth_accent', {
        color: '#E8DFCA', roughness: 0.84, metalness: 0.02, microKind: 'cloth'
    });
    const matGlass = makeMat('mat_gen_glass', 'glass_clear', {
        color: '#A8DEF5', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_gen_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.contractor_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gen_primary) matByName.mat_gen_primary.color.set(p.primary);
        if (matByName.mat_gen_cage) matByName.mat_gen_cage.color.set(p.cage);
        if (matByName.mat_gen_engine) matByName.mat_gen_engine.color.set(p.engine);
        if (matByName.mat_gen_trim) matByName.mat_gen_trim.color.set(p.trim);
        if (matByName.mat_gen_fan) matByName.mat_gen_fan.color.set(p.rim);
        if (matByName.mat_gen_rim) matByName.mat_gen_rim.color.set(p.rim);
        if (matByName.mat_gen_beacon) {
            matByName.mat_gen_beacon.color.set(g);
            setDayEmissive(matByName.mat_gen_beacon, g, 0.30);
            setNightEmissive(matByName.mat_gen_beacon, g, 1.55);
        }
    });

    // 1. Tubular Steel Roll Cage & Subframe
    const cageGroup = markNamedPart(new THREE.Group());
    cageGroup.name = 'gen_roll_cage';
    animGroup.add(cageGroup);

    const cx = L.cageHalfW;
    const cz = L.cageHalfD;
    const corners = [
        [-cx, -cz], [cx, -cz], [cx, cz], [-cx, cz]
    ];
    for (let i = 0; i < 4; i++) {
        const [x0, z0] = corners[i];
        const [x1, z1] = corners[(i + 1) % 4];
        makeStrutBetween(`cage_bot_rail_${i + 1}`, [x0, L.baseY, z0], [x1, L.baseY, z1], L.rTube, matCage, { embed: 0.014 * S, radialSeg: 10, parent: cageGroup });
        makeStrutBetween(`cage_top_rail_${i + 1}`, [x0, L.topRailY, z0], [x1, L.topRailY, z1], L.rTube, matCage, { embed: 0.014 * S, radialSeg: 10, parent: cageGroup });
        makeStrutBetween(`cage_post_${i + 1}`, [x0, L.baseY, z0], [x0, L.topRailY, z0], L.rTube, matCage, { embed: 0.014 * S, radialSeg: 10, parent: cageGroup });
        const elbowGeo = new THREE.SphereGeometry(L.rTube * 1.18, 10, 8);
        const botElbow = makeMesh(`cage_elbow_bot_${i + 1}`, elbowGeo, matCage);
        botElbow.position.set(x0, L.baseY, z0);
        const topElbow = makeMesh(`cage_elbow_top_${i + 1}`, elbowGeo, matCage);
        topElbow.position.set(x0, L.topRailY, z0);
        cageGroup.add(botElbow, topElbow);
        elbowGeo.dispose();
    }

    for (const bx of [-0.22 * S, 0.18 * S]) {
        makeStrutBetween(`cage_crossbar_${bx > 0 ? 'l' : 'r'}`, [bx, L.baseY, -cz], [bx, L.baseY, cz], L.rTube * 0.92, matCage, { embed: 0.012 * S, radialSeg: 8, parent: cageGroup });
    }

    const basePlate = markNamedPart(makeMesh('gen_engine_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.cageW * 0.86, 0.036 * S, L.cageD * 0.78, 0.012 * S, 2, smooth)), matTrim));
    basePlate.position.set(-0.02 * S, L.deckY - 0.018 * S, 0);
    animGroup.add(basePlate);

    const gussetGeo = makeRoundedBox(0.068 * S, 0.068 * S, 0.028 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const gusset = makeMesh(`cage_gusset_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, gussetGeo, matPrimary);
            gusset.position.set(sx * (cx - 0.035 * S), L.topRailY - 0.036 * S, sz * (cz - 0.004 * S));
            cageGroup.add(gusset);
        }
    }
    gussetGeo.dispose();

    // 2. Fuel Tank, Cap, Stencil & Optional Mechanical Fuel Gauge
    const tankMesh = markNamedPart(makeMesh('gen_fuel_tank', bakeConvexEdgeHighlight(makeRoundedBox(L.tankW, L.tankH, L.tankD, 0.042 * S, 3, smooth, 0.94)), matPrimary));
    tankMesh.position.set(-0.01 * S, L.tankY, 0);
    animGroup.add(tankMesh);

    const matTankStencil = makeCanvasDecal('mat_gen_tank_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2026';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A924';
        ctx2d.fillRect(10, 10, w - 20, 44);
        ctx2d.fillStyle = '#181C22';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('6500W PRO', w * 0.5, 42, w - 36);
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('UNLEADED GAS ONLY', w * 0.5, 92, w - 28);
        ctx2d.fillStyle = '#9BA7B4';
        ctx2d.font = '18px sans-serif';
        ctx2d.fillText('OHV 4-STROKE · 389CC', w * 0.5, 128, w - 28);
    }, { width: 512, height: 160, roughness: 0.45, transparent: false });
    mountSurfaceDecal('gen_tank_front_badge', tankMesh, matTankStencil, [0.34 * S, 0.095 * S], {
        face: '+z', offsetUV: [0.08 * S, 0.0], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const capNeckGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.056 * S, 0.022 * S], [0.048 * S, 0.026 * S],
        [0.062 * S, 0.032 * S], [0.062 * S, 0.056 * S], [0.052 * S, 0.064 * S], [0, 0.064 * S]
    ], 16);
    const fuelCap = markNamedPart(makeMesh('gen_fuel_cap', capNeckGeo, matChrome));
    fuelCap.position.set(0.18 * S, L.tankY + L.tankH * 0.46, 0.04 * S);
    animGroup.add(fuelCap);
    capNeckGeo.dispose();

    const capLugGeo = makeRoundedBox(0.118 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    const capLug = makeMesh('gen_fuel_cap_grip', capLugGeo, matChrome);
    capLug.position.set(0.18 * S, L.tankY + L.tankH * 0.46 + 0.064 * S, 0.04 * S);
    animGroup.add(capLug);
    capLugGeo.dispose();

    if (L.hasFuelGauge) {
        const gaugeGeo = makeLatheProfile([
            [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.022 * S],
            [L.rGauge, 0.028 * S], [0, 0.028 * S]
        ], 16);
        const fuelGaugeBody = markNamedPart(makeMesh('gen_fuel_gauge', gaugeGeo, matTrim));
        fuelGaugeBody.position.set(-0.16 * S, L.tankY + L.tankH * 0.47, 0.02 * S);
        animGroup.add(fuelGaugeBody);
        gaugeGeo.dispose();

        const matFuelDial = makeCanvasDecal('mat_gen_fuel_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F2F5F8';
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, Math.PI * 0.78, Math.PI * 1.15); ctx2d.stroke();
            ctx2d.strokeStyle = '#2E8B57';
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, Math.PI * 1.18, Math.PI * 1.82); ctx2d.stroke();
            ctx2d.fillStyle = '#181C22';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('E       F', w * 0.5, h * 0.78, w * 0.72);
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.54); ctx2d.lineTo(w * 0.72, h * 0.28); ctx2d.stroke();
            ctx2d.fillStyle = '#181C22';
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.54, 14, 0, Math.PI * 2); ctx2d.fill();
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.22 });

        mountSurfaceDecal('gen_fuel_gauge_face', fuelGaugeBody, matFuelDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
        });
    }

    // 3. Engine Block, OHV Cylinder Head, Air Cleaner & Alternator Drum
    const crankcase = markNamedPart(makeMesh('gen_engine_crankcase', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.23 * S, 0.28 * S, 0.032 * S, 2, smooth)), matEngine));
    crankcase.position.set(-0.08 * S, L.deckY + 0.115 * S, 0.02 * S);
    animGroup.add(crankcase);

    const cylGroup = new THREE.Group();
    cylGroup.position.set(-0.21 * S, L.deckY + 0.22 * S, 0.05 * S);
    cylGroup.rotation.z = 0.42;
    animGroup.add(cylGroup);

    const cylCore = makeMesh('gen_cylinder_block', makeRoundedBox(0.15 * S, 0.16 * S, 0.16 * S, 0.022 * S, 2, 2.4), matEngine);
    cylGroup.add(cylCore);

    const finGeo = makeRoundedBox(0.185 * S, 0.014 * S, 0.195 * S, 0.005 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`gen_cyl_fin_${f + 1}`, finGeo, matEngine);
        fin.position.set(0, -0.052 * S + f * 0.026 * S, 0);
        cylGroup.add(fin);
    }
    finGeo.dispose();

    const valveCover = markNamedPart(makeMesh('gen_ohv_valve_cover', bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.052 * S, 0.155 * S, 0.016 * S, 2, smooth)), matChrome));
    valveCover.position.set(0, 0.098 * S, 0);
    cylGroup.add(valveCover);

    const sparkBoot = makeMesh('gen_spark_plug_boot', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.052 * S], [0.012 * S, 0.062 * S], [0, 0.062 * S]], 10), matRubber);
    sparkBoot.position.set(-0.02 * S, 0.11 * S, 0.055 * S);
    sparkBoot.rotation.x = 0.55;
    cylGroup.add(sparkBoot);

    const airBox = markNamedPart(makeMesh('gen_air_filter_box', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.115 * S, 0.125 * S, 0.022 * S, 2, 2.4)), matTrim));
    airBox.position.set(-0.28 * S, L.deckY + 0.13 * S, 0.15 * S);
    animGroup.add(airBox);

    const altDrumGeo = makeLatheProfile([
        [0, -0.15 * S], [L.rAlt * 0.86, -0.15 * S], [L.rAlt, -0.12 * S],
        [L.rAlt, 0.12 * S], [L.rAlt * 0.90, 0.15 * S], [0, 0.15 * S]
    ], 20);
    altDrumGeo.rotateZ(-Math.PI * 0.5);
    const altDrum = markNamedPart(makeMesh('gen_alternator_drum', altDrumGeo, matEngine));
    altDrum.position.set(L.altX, L.altY, L.altZ);
    animGroup.add(altDrum);
    altDrumGeo.dispose();

    const copperRingGeo = makeLatheProfile([
        [0, -0.048 * S], [L.rAlt * 1.03, -0.048 * S], [L.rAlt * 1.03, 0.048 * S], [0, 0.048 * S]
    ], 18);
    copperRingGeo.rotateZ(-Math.PI * 0.5);
    const copperStator = makeMesh('gen_alternator_stator_band', copperRingGeo, matCopper);
    copperStator.position.set(L.altX + 0.015 * S, L.altY, L.altZ);
    animGroup.add(copperStator);
    copperRingGeo.dispose();

    const altCapGeo = makeLatheProfile([
        [0, 0], [L.rAlt * 0.92, 0], [L.rAlt * 0.88, 0.045 * S], [L.rAlt * 0.62, 0.068 * S], [0, 0.068 * S]
    ], 16);
    altCapGeo.rotateZ(-Math.PI * 0.5);
    const altCap = markNamedPart(makeMesh('gen_alternator_endcap', altCapGeo, matPrimary));
    altCap.position.set(L.altX + 0.142 * S, L.altY, L.altZ);
    animGroup.add(altCap);
    altCapGeo.dispose();

    const fuelLinePts = [
        [-0.14 * S, L.tankY - L.tankH * 0.45, 0.08 * S],
        [-0.22 * S, L.deckY + 0.26 * S, 0.13 * S],
        [-0.26 * S, L.deckY + 0.16 * S, 0.15 * S]
    ];
    const fuelLine = makeMesh('gen_fuel_line', makeTaperedTube(fuelLinePts, 0.010 * S, 10, 8), matRubber);
    animGroup.add(fuelLine);

    // 4. Exhaust Muffler & Heat Shield (-X / -Z Rear-Right)
    const mufflerBox = markNamedPart(makeMesh('gen_exhaust_muffler', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.17 * S, 0.026 * S, 2, 2.4)), matTrim));
    mufflerBox.position.set(L.mufflerX, L.mufflerY, L.mufflerZ);
    animGroup.add(mufflerBox);

    const heatShield = makeMesh('gen_muffler_heat_shield', makeRoundedBox(0.032 * S, 0.175 * S, 0.185 * S, 0.008 * S, 1, 2.5), matChrome);
    heatShield.position.set(L.mufflerX - 0.088 * S, L.mufflerY, L.mufflerZ);
    animGroup.add(heatShield);

    const exhaustPipeGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.028 * S, 0.055 * S], [0.034 * S, 0.065 * S], [0.022 * S, 0.065 * S], [0, 0.052 * S]
    ], 12);
    exhaustPipeGeo.rotateZ(Math.PI * 0.5);
    const exhaustPipe = markNamedPart(makeMesh('gen_exhaust_tailpipe', exhaustPipeGeo, matChrome));
    exhaustPipe.position.set(L.mufflerX - 0.095 * S, L.mufflerY + 0.02 * S, L.mufflerZ);
    animGroup.add(exhaustPipe);
    exhaustPipeGeo.dispose();

    // 5. Front Recoil Pull-Cord Starter Shroud, Spinning Flywheel Fan & Pull Cord T-Handle
    const shroudGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rRecoil, -0.045 * S], [L.rRecoil, 0.038 * S],
        [L.rRecoil * 0.86, 0.068 * S], [L.rRecoil * 0.72, 0.068 * S], [0, 0.048 * S]
    ], 22);
    shroudGeo.rotateX(Math.PI * 0.5);
    const recoilShroud = markNamedPart(makeMesh('gen_recoil_shroud', shroudGeo, matPrimary));
    recoilShroud.position.set(L.recoilX, L.recoilY, L.recoilZ);
    animGroup.add(recoilShroud);
    shroudGeo.dispose();

    const shroudRimGeo = new THREE.TorusGeometry(L.rRecoil * 0.80, 0.015 * S, 8, 22);
    const shroudRim = makeMesh('gen_recoil_bezel', shroudRimGeo, matCage);
    shroudRim.position.set(L.recoilX, L.recoilY, L.recoilZ + 0.068 * S);
    animGroup.add(shroudRim);
    shroudRimGeo.dispose();

    // Rotary Cooling Fan / Flywheel inside Recoil Shroud (mandatory rotary_mechanism pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.recoilX, L.recoilY, L.recoilZ + 0.062 * S], {
        role: 'flywheel_fan', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fanGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rFan, L.rFan * 0.62, 0.42), 0.026 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('gen_flywheel_fan', fanGeo, matFan)));
    fanGeo.dispose();

    const fanHubGeo = makeLatheProfile([[0, -0.022 * S], [0.038 * S, -0.022 * S], [0.038 * S, 0.022 * S], [0.024 * S, 0.028 * S], [0, 0.028 * S]], 12);
    fanHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('gen_flywheel_hub', fanHubGeo, matChrome));
    fanHubGeo.dispose();

    // Protective Grille Bars across Recoil Intake
    const barGeo = makeRoundedBox(L.rRecoil * 1.44, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5);
    for (let g = 0; g < 3; g++) {
        const bar = makeMesh(`gen_recoil_grille_${g + 1}`, barGeo, matCage);
        bar.position.set(L.recoilX, L.recoilY, L.recoilZ + 0.084 * S);
        bar.rotation.z = (g * Math.PI) / 3;
        animGroup.add(bar);
    }
    barGeo.dispose();

    // Recoil Eyelet Grommet
    const grommetGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.024 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]], 10);
    grommetGeo.rotateX(Math.PI * 0.5);
    const cordGrommet = makeMesh('gen_cord_grommet', grommetGeo, matChrome);
    cordGrommet.position.set(L.cordOriginX, L.cordOriginY, L.cordOriginZ - 0.024 * S);
    animGroup.add(cordGrommet);
    grommetGeo.dispose();

    // Articulated Prismatic Pull-Cord Handle (zeroed pivot + offset group)
    const pullCordPivot = markNamedPart(mountPivotAtLocal('pull_cord_pivot', animGroup, [L.cordOriginX, L.cordOriginY, L.cordOriginZ], {
        role: 'pull_cord_starter', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [0, 0.34 * S] }, defaultOpenRatio: 0
    }));
    const pullCordOffset = makeOffsetGroup(pullCordPivot, 'pull_cord_offset', { rot: [0, 0, 0], pos: [0, 0, L.pullExt] });

    const handleBar = markNamedPart(makeMesh('gen_pull_handle_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.030 * S, 0.030 * S, 0.012 * S, 2, 2.5)), matRubber));
    handleBar.position.set(0, 0, 0.026 * S);
    const handleStem = makeMesh('gen_pull_handle_stem', makeRoundedBox(0.028 * S, 0.028 * S, 0.034 * S, 0.008 * S, 1, 2.5), matRubber);
    handleStem.position.set(0, 0, 0.008 * S);
    const handleCollar = makeMesh('gen_pull_handle_collar', makeRoundedBox(0.036 * S, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.5), matPrimary);
    handleCollar.position.set(0, 0, 0.026 * S);
    pullCordOffset.add(handleBar, handleStem, handleCollar);

    makeStrutBetween(
        'gen_pull_cord_rope',
        [L.cordOriginX, L.cordOriginY, L.cordOriginZ - 0.012 * S],
        [L.cordOriginX, L.cordOriginY, L.cordOriginZ + L.pullExt + 0.008 * S],
        0.0065 * S, matCord, { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
    );

    // 6. Recessed Side Power Control Panel (+X Hero Side)
    const panelGeo = makeRecessedPanel(0.060 * S, 0.24 * S, 0.44 * S, 0.022 * S, 0.024 * S, 0.007 * S, { upAxis: '+x' });
    const controlPanel = markNamedPart(makeMesh('gen_control_panel', panelGeo, matCage));
    controlPanel.position.set(L.panelX, L.panelY, L.panelZ);
    animGroup.add(controlPanel);

    const matPanelUI = makeCanvasDecal('mat_gen_panel_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#191D24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#4A5568';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E5A924';
        ctx2d.fillRect(16, 16, w - 32, 34);
        ctx2d.fillStyle = '#14181F';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AC 120V / 240V OUTPUT', w * 0.5, 41, w - 44);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 18px sans-serif';
        ctx2d.fillText('BREAKER        20A        30A RV', w * 0.5, h - 22, w - 44);
    }, { width: 512, height: 256, roughness: 0.42, transparent: false });
    mountSurfaceDecal('gen_panel_faceplate', controlPanel, matPanelUI, [0.39 * S, 0.19 * S], {
        face: '+x', insideRecess: true, recessDepth: 0.024 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    // 3D AC Outlets, Breaker Switch, Voltmeter Dial & Power LED on Control Panel
    const outletGeo = makeRoundedBox(0.022 * S, 0.064 * S, 0.056 * S, 0.006 * S, 1, 2.5);
    for (let o = 0; o < 2; o++) {
        const outlet = makeMesh(`gen_ac_outlet_${o + 1}`, outletGeo, matTrim);
        outlet.position.set(L.panelX + 0.012 * S, L.panelY - 0.025 * S, 0.02 * S + o * 0.095 * S);
        animGroup.add(outlet);
    }
    outletGeo.dispose();

    const voltBezelGeo = makeLatheProfile([[0, 0], [L.rVolt * 1.12, 0], [L.rVolt * 1.12, 0.018 * S], [L.rVolt, 0.024 * S], [0, 0.024 * S]], 16);
    voltBezelGeo.rotateZ(-Math.PI * 0.5);
    const voltGauge = markNamedPart(makeMesh('gen_voltmeter_bezel', voltBezelGeo, matChrome));
    voltGauge.position.set(L.panelX + 0.004 * S, L.panelY - 0.015 * S, -0.115 * S);
    animGroup.add(voltGauge);
    voltBezelGeo.dispose();

    const matVoltDial = makeCanvasDecal('mat_gen_volt_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121720';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, Math.PI * 0.85, Math.PI * 2.15); ctx2d.stroke();
        ctx2d.fillStyle = '#F0F6FC';
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('240V', w * 0.5, h * 0.78, w * 0.70);
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.55); ctx2d.lineTo(w * 0.72, h * 0.30); ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('gen_voltmeter_dial', voltGauge, matVoltDial, [L.rVolt * 1.72, L.rVolt * 1.72], {
        face: '+x', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const voltGlass = makeMesh('gen_voltmeter_lens', new THREE.SphereGeometry(L.rVolt * 0.92, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.35), matGlass, false);
    voltGlass.rotation.z = -Math.PI * 0.5;
    voltGlass.position.set(L.panelX + 0.025 * S, L.panelY - 0.015 * S, -0.115 * S);
    animGroup.add(voltGlass);

    const statusLed = markNamedPart(makeMesh('gen_power_led', new THREE.SphereGeometry(0.016 * S, 10, 8), matGlow, false));
    statusLed.position.set(L.panelX + 0.018 * S, L.panelY + 0.055 * S, -0.135 * S);
    animGroup.add(statusLed);

    const switchToggle = makeMesh('gen_run_switch', makeRoundedBox(0.024 * S, 0.036 * S, 0.024 * S, 0.005 * S, 1, 2.5), matPrimary);
    switchToggle.position.set(L.panelX + 0.014 * S, L.panelY + 0.055 * S, -0.055 * S);
    animGroup.add(switchToggle);

    // 7. Mobility Wheel Kit OR Stationary Rubber Skid Feet
    const footGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.032 * S], [0.026 * S, 0.055 * S], [0, 0.055 * S]], 12);
    if (L.hasWheelKit) {
        const wheelAxleX = -L.cageHalfW + 0.055 * S;
        makeStrutBetween('gen_wheel_axle', [wheelAxleX, L.rWheel, -L.cageHalfD - 0.065 * S], [wheelAxleX, L.rWheel, L.cageHalfD + 0.065 * S], 0.016 * S, matChrome, { embed: 0.01 * S, radialSeg: 10, parent: animGroup });

        const tireGeo = makeLatheProfile([
            [0, -0.038 * S], [L.rWheel * 0.58, -0.038 * S], [L.rWheel * 0.94, -0.036 * S],
            [L.rWheel, -0.022 * S], [L.rWheel, 0.022 * S], [L.rWheel * 0.94, 0.036 * S],
            [L.rWheel * 0.58, 0.038 * S], [0, 0.038 * S]
        ], 20);
        const rimGeo = makeLatheProfile([
            [0, -0.042 * S], [L.rWheel * 0.56, -0.042 * S], [L.rWheel * 0.56, 0.042 * S], [0, 0.042 * S]
        ], 14);
        for (const sz of [-1, 1]) {
            const wGroup = new THREE.Group();
            wGroup.position.set(wheelAxleX, L.rWheel, sz * (L.cageHalfD + 0.048 * S));
            wGroup.rotation.x = Math.PI * 0.5;
            wGroup.add(markNamedPart(makeMesh(`gen_wheel_tire_${sz > 0 ? 'f' : 'b'}`, tireGeo, matRubber)));
            wGroup.add(makeMesh(`gen_wheel_rim_${sz > 0 ? 'f' : 'b'}`, rimGeo, matRim));
            animGroup.add(wGroup);
        }
        tireGeo.dispose();
        rimGeo.dispose();

        // Front-Left Support Legs + Fold-Out Transport Handle (+X end)
        for (const sz of [-1, 1]) {
            const legZ = sz * (L.cageHalfD - 0.045 * S);
            makeStrutBetween(`gen_support_leg_${sz > 0 ? 'f' : 'b'}`, [L.cageHalfW - 0.06 * S, L.baseY, legZ], [L.cageHalfW - 0.06 * S, 0.035 * S, legZ], 0.017 * S, matCage, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
            const foot = makeMesh(`gen_support_foot_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(L.cageHalfW - 0.06 * S, 0, legZ);
            animGroup.add(foot);
        }

        const handleArmPtsL = [
            [L.cageHalfW, L.baseY + 0.04 * S, L.cageHalfD - 0.04 * S],
            [L.cageHalfW + 0.14 * S, L.baseY + 0.12 * S, L.cageHalfD - 0.04 * S]
        ];
        const handleArmPtsR = [
            [L.cageHalfW, L.baseY + 0.04 * S, -L.cageHalfD + 0.04 * S],
            [L.cageHalfW + 0.14 * S, L.baseY + 0.12 * S, -L.cageHalfD + 0.04 * S]
        ];
        makeStrutBetween('gen_push_arm_f', handleArmPtsL[0], handleArmPtsL[1], 0.014 * S, matCage, { embed: 0.01 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween('gen_push_arm_b', handleArmPtsR[0], handleArmPtsR[1], 0.014 * S, matCage, { embed: 0.01 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween('gen_push_grip_bar', handleArmPtsL[1], handleArmPtsR[1], 0.018 * S, matRubber, { embed: 0.008 * S, radialSeg: 10, parent: animGroup });
    } else {
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`gen_skid_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.cageHalfW - 0.055 * S), 0, sz * (L.cageHalfD - 0.055 * S));
                animGroup.add(foot);
            }
        }
    }
    footGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.panelX + 0.032 * S, L.panelY - 0.025 * S, 0.068 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.mufflerX - 0.155 * S, L.mufflerY + 0.02 * S, L.mufflerZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [L.mufflerX - 0.16 * S, L.mufflerY + 0.02 * S, L.mufflerZ], [0, -Math.PI * 0.5, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(animGroup, { name: 'col_generator_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}