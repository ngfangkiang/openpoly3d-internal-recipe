// Asset: factory_smokestack | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16D_world_landmark) | Rig: static_diorama
// 24–34m industrial smokestack with tapered masonry shaft, asymmetric flue breech, and optional service gantry.

export const meta = {
    id: 'factory_smokestack',
    name: 'Industrial Factory Smokestack',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 5.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'industrial_exhaust'],
    sceneTags: ['factory', 'smokestack', 'chimney', 'industrial', 'landmark', 'tower', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_iron', options: ['terracotta_iron', 'concrete_hazard', 'rust_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.12, step: 0.02 },
        hasServiceGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.08, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Terracotta Foundry Stack', values: { colorway: 'terracotta_iron', accentColor: '', spireRatio: 1.0, hasServiceGantry: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Boiler Chimney', values: { colorway: 'concrete_hazard', accentColor: '', spireRatio: 0.90, hasServiceGantry: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Mill Smokestack', values: { colorway: 'rust_foundry', accentColor: '', spireRatio: 1.12, hasServiceGantry: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Shift Beacon', values: { colorway: 'terracotta_iron', accentColor: '#FF4E2C', spireRatio: 1.04, hasServiceGantry: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Concrete Flue', values: { colorway: 'concrete_hazard', accentColor: '#FF9E2C', spireRatio: 1.08, hasServiceGantry: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['industrial_cooling_tower', 'factory_boiler_house', 'overhead_gantry_crane', 'steel_storage_silo'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, placeOnPlinth,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_iron', 'concrete_hazard', 'rust_foundry'], 'terracotta_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.90, 1.12, 1.0);
    const hasServiceGantry = options.hasServiceGantry !== undefined ? Boolean(options.hasServiceGantry) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.92, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasServiceGantry, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_iron: { brick: '#A8523B', concrete: '#7A8088', iron: '#383F49', steel: '#6C7580', stripe: '#E8E4DA', hazard: '#E8A828', beacon: '#FF4428', lamp: '#FF9E2C' },
        concrete_hazard: { brick: '#8E949B', concrete: '#5E646C', iron: '#2F353E', steel: '#7D8792', stripe: '#D94432', hazard: '#F0B429', beacon: '#FF3B30', lamp: '#FFBE42' },
        rust_foundry: { brick: '#7D4533', concrete: '#645E5A', iron: '#32363D', steel: '#5B616A', stripe: '#D98C36', hazard: '#D99B26', beacon: '#FF5E2B', lamp: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_iron;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        S,
        spireRatio,
        hasServiceGantry: hasServiceGantry ? 1 : 0,
        apronW: 10.6 * S,
        apronH: 0.42 * S,
        plinthW: 9.4 * S,
        plinthH: 1.45 * S,
        pedW: 5.6 * S,
        pedH: 4.65 * S,
        pedTaper: 0.90,
        rShaftBot: 2.34 * S,
        rShaftTop: 1.22 * S,
        rCrown: 1.54 * S,
        rFlueInner: 0.92 * S,
        shaftH: 20.4 * S * spireRatio,
        crownHoodH: 1.85 * S
    });

    const matBrick = makeMat('mat_stack_brick', 'primary_surface', { color: pal.brick, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matConcrete = makeMat('mat_stack_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matIron = makeMat('mat_stack_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matSteel = makeMat('mat_stack_steel', 'secondary_trim', { color: pal.steel, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines' });
    const matBrass = makeMat('mat_stack_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal' });
    const matStripe = makeMat('mat_stack_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.46, metalness: 0.04 });
    const matHazard = makeMat('mat_stack_hazard', 'cloth_accent', { color: pal.hazard, roughness: 0.42, metalness: 0.06 });
    const matSoot = makeMat('mat_stack_soot', 'stone_mineral', { color: '#1F2227', roughness: 0.94, metalness: 0.02 });
    const matBeacon = makeMat('mat_stack_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.10,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.45, nightEmissive: beaconHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matLamp = makeMat('mat_stack_lamp', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.08,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.22, nightEmissive: lampHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_iron;
        const bHex = rHex(applied.accentColor, p.beacon);
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_stack_brick) matByName.mat_stack_brick.color.set(p.brick);
        if (matByName.mat_stack_concrete) matByName.mat_stack_concrete.color.set(p.concrete);
        if (matByName.mat_stack_iron) matByName.mat_stack_iron.color.set(p.iron);
        if (matByName.mat_stack_steel) matByName.mat_stack_steel.color.set(p.steel);
        if (matByName.mat_stack_stripe) matByName.mat_stack_stripe.color.set(p.stripe);
        if (matByName.mat_stack_hazard) matByName.mat_stack_hazard.color.set(p.hazard);
        if (matByName.mat_stack_beacon) {
            matByName.mat_stack_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_stack_beacon, bHex, 0.45);
            setNightEmissive(matByName.mat_stack_beacon, bHex, 1.85);
        }
        if (matByName.mat_stack_lamp) {
            matByName.mat_stack_lamp.color.set(lHex);
            setDayEmissive(matByName.mat_stack_lamp, lHex, 0.22);
            setNightEmissive(matByName.mat_stack_lamp, lHex, 1.55);
        }
    });

    const evalShaftR = (t) => L.rShaftBot + (L.rShaftTop - L.rShaftBot) * t;

    // 1. Stepped Concrete Footing & Plinth
    const apron = makeMesh('stack_base_apron', makeRoundedBox(L.apronW, L.apronH, L.apronW, 0.10 * S, 2, 2.5), matConcrete);
    apron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apron);

    const plinthBodyH = L.plinthH - 0.34 * S;
    const plinth = markNamedPart(makeMesh('stack_plinth_base', makeRoundedBox(L.plinthW, plinthBodyH, L.plinthW, 0.14 * S, 2, 2.5), matConcrete));
    plinth.position.set(0, 0.34 * S + plinthBodyH * 0.5, 0);
    animGroup.add(plinth);

    // 2. Tapered Furnace Pedestal & Buttresses
    const pedBaseY = L.plinthH - 0.04 * S;
    const pedTopY = pedBaseY + L.pedH;
    const pedestal = markNamedPart(makeMesh('stack_pedestal_body', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedW, 0.12 * S, 2, 2.5, L.pedTaper)), matBrick));
    pedestal.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedestal);

    const pedTopW = L.pedW * L.pedTaper;
    const cornice = markNamedPart(makeMesh('stack_pedestal_cornice', bakeConvexEdgeHighlight(makeRoundedBox(pedTopW + 0.56 * S, 0.44 * S, pedTopW + 0.56 * S, 0.08 * S, 2, 2.5)), matConcrete));
    cornice.position.set(0, pedTopY - 0.14 * S, 0);
    animGroup.add(cornice);

    const buttressH = L.pedH * 0.78;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, buttressH, 0.76 * S, 0.08 * S, 2, 2.5, 0.76));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`stack_corner_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matConcrete);
            b.position.set(sx * (L.pedW * 0.48), pedBaseY + buttressH * 0.5, sz * (L.pedW * 0.48));
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    // 3. Front (+Z) Recessed Blast-Door Vestibule, Awning & Entry Lamps
    const entryVestibule = markNamedPart(makeMesh('stack_entry_vestibule', makeRecessedPanel(2.10 * S, 2.48 * S, 0.72 * S, 0.24 * S, 0.44 * S, 0.04 * S), matIron));
    entryVestibule.position.set(0, pedBaseY + 1.24 * S, L.pedW * 0.5 + 0.16 * S);
    animGroup.add(entryVestibule);

    const blastDoor = markNamedPart(makeMesh('stack_blast_door_panel', makeRoundedBox(1.52 * S, 1.94 * S, 0.12 * S, 0.03 * S, 1, 2.6), matSteel));
    blastDoor.position.set(0, pedBaseY + 1.22 * S, L.pedW * 0.5 + 0.14 * S);
    animGroup.add(blastDoor);

    const entryAwning = makeMesh('stack_entry_awning', makeRoundedBox(2.54 * S, 0.16 * S, 1.05 * S, 0.04 * S, 2, 2.5), matIron);
    entryAwning.position.set(0, pedBaseY + 2.68 * S, L.pedW * 0.5 + 0.54 * S);
    entryAwning.rotation.x = 0.22;
    animGroup.add(entryAwning);

    for (const sx of [-1, 1]) {
        makeStrutBetween(`entry_awning_brace_${sx > 0 ? 'l' : 'r'}`, [sx * 0.96 * S, pedBaseY + 2.02 * S, L.pedW * 0.5 + 0.08 * S], [sx * 0.96 * S, pedBaseY + 2.56 * S, L.pedW * 0.5 + 0.92 * S], 0.055 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        const lampBox = makeMesh(`stack_entry_lamp_housing_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.28 * S, 0.42 * S, 0.26 * S, 0.04 * S, 1, 2.5), matIron);
        lampBox.position.set(sx * 1.28 * S, pedBaseY + 2.12 * S, L.pedW * 0.5 + 0.12 * S);
        const lampLens = makeMesh(`stack_entry_lamp_lens_${sx > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.11 * S, 8, 6), matLamp, false);
        lampLens.position.set(sx * 1.28 * S, pedBaseY + 2.02 * S, L.pedW * 0.5 + 0.24 * S);
        animGroup.add(lampBox, lampLens);
    }

    // 4. Back (-Z) Ash Cleanout Hatch & (+X) Louvered Intake Duct (4-View Detail)
    const backHatch = markNamedPart(makeMesh('stack_back_cleanout_hatch', makeRecessedPanel(1.75 * S, 1.50 * S, 0.56 * S, 0.20 * S, 0.34 * S, 0.03 * S, { upAxis: '-z' }), matIron));
    backHatch.position.set(0, pedBaseY + 1.05 * S, -(L.pedW * 0.5 + 0.10 * S));
    animGroup.add(backHatch);

    const grateGeo = makeRoundedBox(1.28 * S, 0.10 * S, 0.10 * S, 0.02 * S, 1, 2.5);
    for (let gi = 0; gi < 2; gi++) {
        const gBar = makeMesh(`stack_back_grate_${gi + 1}`, grateGeo, matSteel);
        gBar.position.set(0, pedBaseY + (0.85 + gi * 0.42) * S, -(L.pedW * 0.5 + 0.18 * S));
        animGroup.add(gBar);
    }
    grateGeo.dispose();

    const sideIntake = markNamedPart(makeMesh('stack_side_intake_l', makeRecessedPanel(0.52 * S, 1.48 * S, 2.05 * S, 0.18 * S, 0.30 * S, 0.03 * S, { upAxis: '+x' }), matSteel));
    sideIntake.position.set(L.pedW * 0.5 + 0.08 * S, pedBaseY + 2.10 * S, 0);
    animGroup.add(sideIntake);

    // 5. Hero Asymmetric Accent (-X): Side Flue Collector Box, Breech Pipe & Pressure Gauge
    const collectorW = 1.62 * S, collectorH = 2.45 * S, collectorD = 2.40 * S;
    const collectorX = -(L.pedW * 0.5 + 0.90 * S);
    const flueCollector = markNamedPart(makeMesh('stack_flue_collector', bakeConvexEdgeHighlight(makeRoundedBox(collectorW, collectorH, collectorD, 0.10 * S, 2, 2.5)), matIron));
    flueCollector.position.set(collectorX, pedBaseY + collectorH * 0.5, 0);
    animGroup.add(flueCollector);

    const collectorCap = makeMesh('stack_flue_collector_cap', makeRoundedBox(collectorW + 0.18 * S, 0.24 * S, collectorD + 0.18 * S, 0.05 * S, 1, 2.5), matSteel);
    collectorCap.position.set(collectorX, pedBaseY + collectorH + 0.08 * S, 0);
    animGroup.add(collectorCap);

    const rFlue = 0.72 * S;
    const breechGeo = makeLatheProfile([
        [0, 0], [rFlue, 0], [rFlue, 1.45 * S], [0, 1.45 * S]
    ], 16);
    breechGeo.rotateZ(-Math.PI * 0.5);
    const breechPipe = markNamedPart(makeMesh('stack_flue_breech_pipe', breechGeo, matSteel));
    breechPipe.position.set(collectorX + collectorW * 0.32, pedBaseY + 1.55 * S, 0);
    animGroup.add(breechPipe);
    breechGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [rFlue + 0.14 * S, 0], [rFlue + 0.14 * S, 0.18 * S], [0, 0.18 * S]
    ], 16);
    flangeGeo.rotateZ(-Math.PI * 0.5);
    for (const [fi, fx] of [[1, collectorX + collectorW * 0.48], [2, -(L.pedW * 0.5 + 0.04 * S)]]) {
        const fl = makeMesh(`stack_flue_flange_${fi}`, flangeGeo, matBrass);
        fl.position.set(fx, pedBaseY + 1.55 * S, 0);
        animGroup.add(fl);
    }
    flangeGeo.dispose();

    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.30 * S, 0.04 * S], [0.30 * S, 0.16 * S], [0.26 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = makeMesh('stack_pressure_gauge_housing', gaugeBodyGeo, matBrass);
    gaugeHousing.position.set(collectorX, pedBaseY + 1.78 * S, collectorD * 0.5 + 0.02 * S);
    animGroup.add(gaugeHousing);
    gaugeBodyGeo.dispose();

    const matGaugeFace = makeCanvasDecal('mat_stack_gauge_face', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2EFE6';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2B3038';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#D94432';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#1E2228';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.28);
        ctx2d.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });
    mountSurfaceDecal('stack_pressure_gauge_dial', gaugeHousing, matGaugeFace, [0.44 * S, 0.44 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup });

    // 6. Main Watertight Tapered Smokestack Shaft (with Recessed Flue Bore)
    const shaftBaseY = pedTopY - 0.08 * S;
    const shaftTopY = shaftBaseY + L.shaftH;
    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBot + 0.22 * S, 0],
        [L.rShaftBot + 0.22 * S, 0.55 * S],
        [L.rShaftBot, 0.85 * S],
        [evalShaftR(0.35), L.shaftH * 0.35],
        [evalShaftR(0.70), L.shaftH * 0.70],
        [L.rShaftTop, L.shaftH - 0.75 * S],
        [L.rCrown - 0.12 * S, L.shaftH - 0.42 * S],
        [L.rCrown, L.shaftH - 0.24 * S],
        [L.rCrown, L.shaftH],
        [L.rFlueInner, L.shaftH],
        [L.rFlueInner, L.shaftH - 1.55 * S],
        [0, L.shaftH - 1.55 * S]
    ], 24);
    const mainChimney = markNamedPart(makeMesh('stack_main_chimney', shaftGeo, matBrick));
    mainChimney.position.set(0, shaftBaseY, 0);
    animGroup.add(mainChimney);
    shaftGeo.dispose();

    const sootGeo = makeLatheProfile([
        [0, 0], [L.rFlueInner - 0.03 * S, 0], [L.rFlueInner - 0.03 * S, 1.35 * S], [0, 1.35 * S]
    ], 16);
    const innerSoot = makeMesh('stack_inner_soot_core', sootGeo, matSoot, false);
    innerSoot.position.set(0, shaftTopY - 1.48 * S, 0);
    animGroup.add(innerSoot);
    sootGeo.dispose();

    // 7. Steel Tension Compression Bands & Aviation Warning Stripes
    for (let bi = 1; bi <= 6; bi++) {
        const t = bi * 0.14;
        const rBand = evalShaftR(t) + 0.065 * S;
        const rIn = evalShaftR(t) - 0.08 * S;
        const bandGeo = makeLatheProfile([
            [rIn, 0], [rBand, 0], [rBand + 0.02 * S, 0.05 * S], [rBand + 0.02 * S, 0.23 * S], [rBand, 0.28 * S], [rIn, 0.28 * S]
        ], 20);
        const band = makeMesh(`stack_tension_band_${bi}`, bandGeo, matIron);
        band.position.set(0, shaftBaseY + L.shaftH * t - 0.14 * S, 0);
        animGroup.add(band);
        bandGeo.dispose();
    }

    for (const [si, t0, t1] of [[1, 0.74, 0.80], [2, 0.87, 0.93]]) {
        const y0 = L.shaftH * t0, y1 = L.shaftH * t1;
        const r0 = evalShaftR(t0) + 0.028 * S, r1 = evalShaftR(t1) + 0.028 * S;
        const sGeo = makeLatheProfile([
            [r0 - 0.06 * S, y0], [r0, y0], [r1, y1], [r1 - 0.06 * S, y1]
        ], 22);
        const stripe = makeMesh(`stack_warning_stripe_${si}`, sGeo, matStripe);
        stripe.position.set(0, shaftBaseY, 0);
        animGroup.add(stripe);
        sGeo.dispose();
    }

    // 8. Crown Cast-Iron Collar, Spark Arrestor Hood, Lightning Rod & Aviation Beacons
    const crownRimGeo = makeLatheProfile([
        [L.rFlueInner - 0.02 * S, 0], [L.rCrown + 0.08 * S, 0], [L.rCrown + 0.08 * S, 0.30 * S],
        [L.rCrown - 0.04 * S, 0.38 * S], [L.rFlueInner - 0.02 * S, 0.38 * S]
    ], 24);
    const crownRim = markNamedPart(makeMesh('stack_crown_rim', crownRimGeo, matIron));
    crownRim.position.set(0, shaftTopY - 0.22 * S, 0);
    animGroup.add(crownRim);
    crownRimGeo.dispose();

    const arrestorY = shaftTopY + 1.12 * S;
    const arrestorGeo = makeLatheProfile([
        [L.rFlueInner * 0.96, 0], [L.rCrown * 0.98, 0], [L.rCrown * 0.88, 0.42 * S], [L.rFlueInner * 0.96, 0.42 * S]
    ], 20);
    const sparkArrestor = markNamedPart(makeMesh('stack_spark_arrestor_ring', arrestorGeo, matIron));
    sparkArrestor.position.set(0, arrestorY, 0);
    animGroup.add(sparkArrestor);
    arrestorGeo.dispose();

    for (let ai = 0; ai < 4; ai++) {
        const ang = (ai * Math.PI * 0.5) + Math.PI * 0.25;
        const rBase = L.rCrown * 0.84;
        const rTop = L.rCrown * 0.82;
        makeStrutBetween(
            `stack_arrestor_strut_${ai + 1}`,
            [Math.cos(ang) * rBase, shaftTopY + 0.06 * S, Math.sin(ang) * rBase],
            [Math.cos(ang) * rTop, arrestorY + 0.08 * S, Math.sin(ang) * rTop],
            0.065 * S, matSteel, { parent: animGroup, embed: 0.06 * S }
        );
    }

    const lightningX = L.rCrown * 0.88;
    const lightningMast = makeMesh('stack_lightning_mast', makeTaperedTube([[0, 0, 0], [0, 2.35 * S, 0]], [0.065 * S, 0.024 * S], 6, 8), matBrass);
    lightningMast.position.set(lightningX, shaftTopY + 0.08 * S, 0);
    const lightningTip = makeMesh('stack_lightning_finial', new THREE.SphereGeometry(0.085 * S, 8, 6), matBrass);
    lightningTip.position.set(lightningX, shaftTopY + 2.42 * S, 0);
    animGroup.add(lightningMast, lightningTip);

    const beaconGeo = new THREE.SphereGeometry(0.18 * S, 10, 8);
    for (const [bi, sz] of [[1, 1], [2, -1]]) {
        const armZ = sz * (L.rCrown + 0.34 * S);
        makeStrutBetween(`stack_beacon_arm_${bi}`, [0, shaftTopY - 0.06 * S, sz * (L.rCrown - 0.10 * S)], [0, shaftTopY + 0.26 * S, armZ], 0.045 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        const bDome = makeMesh(`stack_aviation_beacon_${bi}`, beaconGeo, matBeacon, false);
        bDome.position.set(0, shaftTopY + 0.38 * S, armZ);
        animGroup.add(bDome);
    }
    beaconGeo.dispose();

    // 9. Plinth Corner Safety Bollards (Clamped Strictly Inside Plinth)
    const bollardGeo = makeRoundedBox(0.38 * S, 0.88 * S, 0.38 * S, 0.06 * S, 1, 2.5);
    for (const [bi, bx, bz] of [[1, -0.84, 0.84], [2, 0.84, 0.84], [3, -0.84, -0.84], [4, 0.84, -0.84]]) {
        const bol = makeMesh(`stack_plinth_bollard_${bi}`, bollardGeo, matHazard);
        placeOnPlinth(bol, plinth, { xRatio: bx, zRatio: bz, margin: 0.24 * S, embed: 0.05 * S });
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // 10. 512px Facility Nameplate & Hazard Stencil Decals
    const matPlaque = makeCanvasDecal('mat_stack_facility_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242930';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#F2EFE6';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SECTOR 07 · STACK', w * 0.5, h * 0.38, w - 72);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('HIGH TEMP EXHAUST', w * 0.5, h * 0.72, w - 72);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.16 });
    mountSurfaceDecal('stack_nameplate_sign', pedestal, matPlaque, [2.75 * S, 0.96 * S], { face: '+z', offsetUV: [0, 1.32 * S], surfaceOffset: 0.020 * S, parent: animGroup });

    const matHazardDecal = makeCanvasDecal('mat_stack_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 68, 0);
            ctx2d.lineTo(i * 68 + 34, 0);
            ctx2d.lineTo(i * 68 - 22, h);
            ctx2d.lineTo(i * 68 - 56, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1D2127';
        ctx2d.fillRect(w * 0.18, h * 0.24, w * 0.64, h * 0.52);
        ctx2d.fillStyle = '#F4F1E8';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAUTION FLUE', w * 0.5, h * 0.50, w * 0.58);
    }, { width: 512, height: 160, roughness: 0.42, metalness: 0.08 });
    mountSurfaceDecal('stack_hazard_stencil', flueCollector, matHazardDecal, [1.85 * S, 0.56 * S], { face: '-x', offsetUV: [0, -0.35 * S], surfaceOffset: 0.018 * S, parent: animGroup });

    // 11. Optional Structure: Upper Service Catwalk Gantry, Caged Ladder & Auxiliary Vent Pipe
    if (hasServiceGantry) {
        const tGantry = 0.66;
        const gantryY = shaftBaseY + L.shaftH * tGantry;
        const rGantryIn = evalShaftR(tGantry) - 0.08 * S;
        const rGantryOut = evalShaftR(tGantry) + 1.04 * S;

        const deckGeo = makeLatheProfile([
            [rGantryIn, 0], [rGantryOut, 0], [rGantryOut, 0.20 * S], [rGantryIn, 0.20 * S]
        ], 24);
        const gantryDeck = markNamedPart(makeMesh('gantry_deck_ring', deckGeo, matIron));
        gantryDeck.position.set(0, gantryY, 0);
        animGroup.add(gantryDeck);
        deckGeo.dispose();

        const railGeo = new THREE.TorusGeometry(rGantryOut - 0.08 * S, 0.042 * S, 8, 24);
        railGeo.rotateX(Math.PI * 0.5);
        const railMid = makeMesh('gantry_handrail_mid', railGeo, matHazard);
        railMid.position.set(0, gantryY + 0.60 * S, 0);
        const railTop = makeMesh('gantry_handrail_top', railGeo, matHazard);
        railTop.position.set(0, gantryY + 1.12 * S, 0);
        animGroup.add(railMid, railTop);
        railGeo.dispose();

        for (let gi = 0; gi < 6; gi++) {
            const ang = (gi * Math.PI * 2) / 6;
            const c = Math.cos(ang), s = Math.sin(ang);
            const rShaftLow = evalShaftR(tGantry - 0.09) - 0.06 * S;
            makeStrutBetween(
                `gantry_bracket_${gi + 1}`,
                [c * rShaftLow, gantryY - 1.75 * S, s * rShaftLow],
                [c * (rGantryOut - 0.14 * S), gantryY + 0.04 * S, s * (rGantryOut - 0.14 * S)],
                0.065 * S, matSteel, { parent: animGroup, embed: 0.05 * S }
            );
            makeStrutBetween(
                `gantry_post_${gi + 1}`,
                [c * (rGantryOut - 0.08 * S), gantryY + 0.14 * S, s * (rGantryOut - 0.08 * S)],
                [c * (rGantryOut - 0.08 * S), gantryY + 1.14 * S, s * (rGantryOut - 0.08 * S)],
                0.040 * S, matIron, { parent: animGroup, embed: 0.04 * S }
            );
        }

        const ladBotX = L.rShaftBot + 0.24 * S;
        const ladTopX = evalShaftR(tGantry) + 0.24 * S;
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `ladder_rail_${sz > 0 ? 'f' : 'b'}`,
                [ladBotX, pedTopY - 0.04 * S, sz * 0.24 * S],
                [ladTopX, gantryY + 0.10 * S, sz * 0.24 * S],
                0.036 * S, matSteel, { parent: animGroup, embed: 0.04 * S }
            );
        }

        const hoopGeo = new THREE.TorusGeometry(0.36 * S, 0.026 * S, 6, 12, Math.PI * 1.15);
        hoopGeo.rotateX(Math.PI * 0.5);
        hoopGeo.rotateY(-Math.PI * 0.575);
        for (let hi = 1; hi <= 5; hi++) {
            const frac = hi / 6;
            const hx = ladBotX + (ladTopX - ladBotX) * frac + 0.14 * S;
            const hy = pedTopY + (gantryY - pedTopY) * frac;
            const hoop = makeMesh(`ladder_cage_hoop_${hi}`, hoopGeo, matIron);
            hoop.position.set(hx, hy, 0);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        const ventPts = [
            [0, pedTopY - 0.15 * S, -(L.rShaftBot + 0.26 * S)],
            [0, shaftBaseY + L.shaftH * 0.24, -(evalShaftR(0.24) + 0.26 * S)],
            [0, shaftBaseY + L.shaftH * 0.48, -(evalShaftR(0.48) + 0.26 * S)],
            [0, shaftBaseY + L.shaftH * 0.50, -(evalShaftR(0.50) - 0.10 * S)]
        ];
        const ventPipe = markNamedPart(makeMesh('stack_rear_vent_pipe', makeTaperedTube(ventPts, 0.18 * S, 16, 10), matSteel));
        animGroup.add(ventPipe);

        for (const [ci, tClamp] of [[1, 0.18], [2, 0.38]]) {
            makeStrutBetween(
                `stack_vent_clamp_${ci}`,
                [0, shaftBaseY + L.shaftH * tClamp, -(evalShaftR(tClamp) - 0.08 * S)],
                [0, shaftBaseY + L.shaftH * tClamp, -(evalShaftR(tClamp) + 0.30 * S)],
                0.06 * S, matIron, { parent: animGroup, embed: 0.04 * S }
            );
        }
    }

    // 12. Hardware Interface Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.pedW * 0.5 + 0.65 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, arrestorY + 0.45 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster', 'prop_small'] });
    addSocket('pipe_intake', animGroup, [collectorX - collectorW * 0.5 - 0.04 * S, pedBaseY + 1.55 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addCollider({
        name: 'col_stack_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.plinthH + L.pedH) * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, (L.plinthH + L.pedH) * 0.5, L.plinthW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_stack_shaft',
        type: 'box',
        parentNode: animGroup,
        center: [0, shaftBaseY + L.shaftH * 0.5, 0],
        halfExtents: [L.rShaftBot * 0.85, L.shaftH * 0.5, L.rShaftBot * 0.85],
        layer: 'architecture'
    });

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