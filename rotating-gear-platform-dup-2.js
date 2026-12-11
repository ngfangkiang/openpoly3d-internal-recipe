// Asset: rotating_gear_platform | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Horizontal rotating cogwheel platform with slewing pedestal, optional drive pinion & perimeter safety rails.

export const meta = {
    id: 'rotating_gear_platform',
    name: 'Rotating Gear Platform',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'walkable_platform', 'pipe_ports'],
    sceneTags: ['gear', 'platform', 'rotating', 'factory', 'machinery', 'industrial', 'steampunk'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'factory_brass', options: ['factory_brass', 'hazard_steel', 'foundry_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 16, min: 10, max: 20, step: 2 },
        hasSafetyRails: { type: 'boolean', group: 'structure', default: true },
        hasDriveMotor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Factory Brass Turntable',
            values: { colorway: 'factory_brass', accentColor: '', teethCount: 16, hasSafetyRails: true, hasDriveMotor: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bare Cog Platform',
            values: { colorway: 'hazard_steel', accentColor: '', teethCount: 10, hasSafetyRails: false, hasDriveMotor: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Foundry 20-Tooth Deck',
            values: { colorway: 'foundry_copper', accentColor: '', teethCount: 20, hasSafetyRails: true, hasDriveMotor: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Shift Active Platform',
            values: { colorway: 'factory_brass', accentColor: '#00E5FF', teethCount: 16, hasSafetyRails: true, hasDriveMotor: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open-Deck Driven Rotor',
            values: { colorway: 'hazard_steel', accentColor: '#FF9E2C', teethCount: 12, hasSafetyRails: false, hasDriveMotor: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['steam_piston_press', 'conveyor_roller_deck', 'hydraulic_scissor_lift', 'industrial_gear_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['factory_brass', 'hazard_steel', 'foundry_copper'], 'factory_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 10, 20, 16);
    const hasSafetyRails = options.hasSafetyRails !== undefined ? Boolean(options.hasSafetyRails) : true;
    const hasDriveMotor = options.hasDriveMotor !== undefined ? Boolean(options.hasDriveMotor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, hasSafetyRails, hasDriveMotor, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        factory_brass: { housing: '#3A414A', gear: '#D4A24C', deck: '#464E59', rail: '#E09A2B', base: '#2B3038', glow: '#FF9E2C' },
        hazard_steel: { housing: '#4A5260', gear: '#B8C4D0', deck: '#383F49', rail: '#D94B43', base: '#242830', glow: '#00E5FF' },
        foundry_copper: { housing: '#3F3532', gear: '#C97B4B', deck: '#4B4340', rail: '#D4A24C', base: '#272322', glow: '#FF6B35' }
    };
    const pal = PALETTES[colorway] || PALETTES.factory_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        teethCount,
        baseW: 2.04 * S,
        baseH: 0.22 * S,
        baseD: 2.04 * S,
        pedestalH: 0.24 * S,
        gearThick: 0.16 * S,
        gearY: (0.22 + 0.24 + 0.08) * S,
        rGearOuter: 1.05 * S,
        rGearRoot: 0.88 * S,
        rDeck: 0.74 * S,
        rPinionOuter: 0.16 * S,
        rPinionRoot: 0.115 * S,
        motorX: -1.38 * S,
        motorZ: -0.18 * S,
        railZ: 1.14 * S,
        railH: 0.64 * S
    });

    const matBase = makeMat('mat_plat_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_plat_housing', 'metal_hardware', {
        color: pal.housing, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matRail = makeMat('mat_plat_rail', 'secondary_trim', {
        color: pal.rail, roughness: 0.34, metalness: 0.38, hdrMetalness: 0.70
    });
    const matGear = makeMat('mat_plat_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matDeck = makeMat('mat_plat_deck', 'primary_surface', {
        color: pal.deck, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.80, aoAxis: 'radial_y', microKind: 'panel_lines'
    });
    const matGlow = makeMat('mat_plat_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlowRadial = makeMat('mat_plat_hub_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.factory_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plat_base) matByName.mat_plat_base.color.set(p.base);
        if (matByName.mat_plat_housing) matByName.mat_plat_housing.color.set(p.housing);
        if (matByName.mat_plat_rail) matByName.mat_plat_rail.color.set(p.rail);
        if (matByName.mat_plat_gear) matByName.mat_plat_gear.color.set(p.gear);
        if (matByName.mat_plat_deck) matByName.mat_plat_deck.color.set(p.deck);
        for (const key of ['mat_plat_beacon', 'mat_plat_hub_glow']) {
            if (matByName[key]) {
                matByName[key].color.set(g);
                setDayEmissive(matByName[key], g, key === 'mat_plat_beacon' ? 0.30 : 0.28);
                setNightEmissive(matByName[key], g, key === 'mat_plat_beacon' ? 1.55 : 1.45);
            }
        }
    });

    // 1. Static Foundation Plinth & Central Slewing Bearing Pedestal
    const baseSlab = markNamedPart(makeMesh(
        'plat_base_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.045 * S, 2, 2.45)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const padGeo = makeRoundedBox(0.32 * S, 0.08 * S, 0.32 * S, 0.02 * S, 2, 2.5);
    const cornerBoltGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.032 * S], [0.032 * S, 0.042 * S], [0, 0.042 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`plat_corner_pad_${tag}`, padGeo, matHousing);
            pad.position.set(sx * 0.88 * S, L.baseH + 0.025 * S, sz * 0.88 * S);
            animGroup.add(pad);
            const bolt = makeMesh(`plat_corner_bolt_${tag}`, cornerBoltGeo, matGear);
            bolt.position.set(sx * 0.88 * S, L.baseH + 0.06 * S, sz * 0.88 * S);
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    cornerBoltGeo.dispose();

    const pedGeo = makeLatheProfile([
        [0, 0], [0.56 * S, 0], [0.56 * S, 0.05 * S], [0.46 * S, 0.08 * S],
        [0.42 * S, L.pedestalH - 0.04 * S], [0.48 * S, L.pedestalH], [0.48 * S, L.pedestalH + 0.08 * S], [0, L.pedestalH + 0.08 * S]
    ], 18);
    const pedestal = markNamedPart(makeMesh('plat_pedestal_col', pedGeo, matHousing));
    pedestal.position.set(0, L.baseH - 0.02 * S, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.20 * S, 0.30 * S, 0.014 * S, 1, 2.5));
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const gusset = makeMesh(`plat_pedestal_gusset_${i + 1}`, gussetGeo, matHousing);
        gusset.position.set(Math.sin(ang) * 0.54 * S, L.baseH + 0.09 * S, Math.cos(ang) * 0.54 * S);
        gusset.rotation.y = ang;
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    const frontHatch = makeMesh('plat_front_hatch', makeRecessedPanel(0.68 * S, 0.14 * S, 0.05 * S, 0.03 * S, 0.02 * S, 0.008 * S, { upAxis: '+z' }), matHousing);
    frontHatch.position.set(0, L.baseH * 0.5, L.baseD * 0.5 + 0.015 * S);
    const rearHatch = makeMesh('plat_rear_hatch', makeRecessedPanel(0.68 * S, 0.14 * S, 0.05 * S, 0.03 * S, 0.02 * S, 0.008 * S, { upAxis: '-z' }), matHousing);
    rearHatch.position.set(0, L.baseH * 0.5, -L.baseD * 0.5 - 0.015 * S);
    animGroup.add(frontHatch, rearHatch);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.035 * S], [0.08 * S, 0.035 * S], [0.08 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    const flangeRight = makeMesh('plat_pipe_flange_r', flangeGeo, matHousing);
    flangeRight.rotation.z = -Math.PI * 0.5;
    flangeRight.position.set(L.baseW * 0.5 - 0.02 * S, L.baseH * 0.52, 0);
    animGroup.add(flangeRight);

    // 2. Primary Rotating Horizontal Gear Platform (gear_pivot, Y-axis continuous spin)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.gearY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(L.teethCount, L.rGearOuter, L.rGearRoot, 0.46), L.gearThick, 0.016 * S, { axis: 'y', bevelSegments: 2 })
    );
    const mainGear = markNamedPart(makeMesh('gear_main_wheel', cogGeo, matGear));
    gearPivot.add(mainGear);
    cogGeo.dispose();

    const innerRimGeo = makeLatheProfile([
        [0, -L.gearThick * 0.35], [0.83 * S, -L.gearThick * 0.35],
        [0.83 * S, L.gearThick * 0.5 + 0.016 * S], [0.73 * S, L.gearThick * 0.5 + 0.016 * S],
        [0.73 * S, L.gearThick * 0.5 - 0.02 * S], [0, L.gearThick * 0.5 - 0.02 * S]
    ], 28);
    gearPivot.add(makeMesh('gear_inner_rim', innerRimGeo, matGear));
    innerRimGeo.dispose();

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rDeck, 0], [L.rDeck, 0.048 * S], [L.rDeck - 0.025 * S, 0.058 * S], [0, 0.058 * S]
    ], 28);
    const deckPlate = markNamedPart(makeMesh('gear_deck_plate', deckGeo, matDeck));
    deckPlate.position.set(0, L.gearThick * 0.5 - 0.028 * S, 0);
    gearPivot.add(deckPlate);
    deckGeo.dispose();

    const matDeckDecal = makeCanvasDecal('mat_plat_deck_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E09A2B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 4;
        ctx2d.setLineDash([18, 12]);
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.setLineDash([]);
        for (let k = 0; k < 4; k++) {
            ctx2d.save();
            ctx2d.translate(cx, cy);
            ctx2d.rotate(k * Math.PI * 0.5 + Math.PI * 0.25);
            ctx2d.fillStyle = '#E09A2B';
            ctx2d.beginPath();
            ctx2d.moveTo(0, -w * 0.39);
            ctx2d.lineTo(18, -w * 0.33);
            ctx2d.lineTo(-18, -w * 0.33);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.restore();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ROTARY DECK 01', cx, cy + w * 0.25, w * 0.45);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.48, metalness: 0.12 });
    mountSurfaceDecal('gear_deck_decal', deckPlate, matDeckDecal, [L.rDeck * 1.66, L.rDeck * 1.66], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: gearPivot
    });

    const ribGeo = makeRoundedBox(0.065 * S, 0.022 * S, 0.40 * S, 0.008 * S, 1, 2.5);
    const rimBoltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.024 * S], [0, 0.028 * S]], 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const rib = makeMesh(`gear_deck_rib_${i + 1}`, ribGeo, matGear);
        rib.position.set(Math.sin(ang) * 0.46 * S, L.gearThick * 0.5 + 0.032 * S, Math.cos(ang) * 0.46 * S);
        rib.rotation.y = ang;
        gearPivot.add(rib);

        const rBolt = makeMesh(`gear_rim_bolt_${i + 1}`, rimBoltGeo, matDeck);
        rBolt.position.set(Math.sin(ang) * 0.78 * S, L.gearThick * 0.5 + 0.012 * S, Math.cos(ang) * 0.78 * S);
        gearPivot.add(rBolt);
    }
    ribGeo.dispose();
    rimBoltGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.24 * S, 0.045 * S], [0.19 * S, 0.075 * S], [0.14 * S, 0.105 * S], [0, 0.115 * S]
    ], 18);
    const centerHub = markNamedPart(makeMesh('gear_center_hub', hubGeo, matGear));
    centerHub.position.set(0, L.gearThick * 0.5 + 0.015 * S, 0);
    gearPivot.add(centerHub);
    hubGeo.dispose();

    const hubGlowGeo = new THREE.TorusGeometry(0.185 * S, 0.018 * S, 8, 20);
    hubGlowGeo.rotateX(Math.PI * 0.5);
    const hubGlow = makeMesh('gear_hub_beacon', hubGlowGeo, matGlowRadial, false);
    hubGlow.position.set(0, L.gearThick * 0.5 + 0.075 * S, 0);
    gearPivot.add(hubGlow);
    hubGlowGeo.dispose();

    const underCollarGeo = makeLatheProfile([
        [0, -0.09 * S], [0.46 * S, -0.09 * S], [0.52 * S, -0.04 * S], [0.52 * S, 0.02 * S], [0, 0.02 * S]
    ], 18);
    const underCollar = makeMesh('gear_under_collar', underCollarGeo, matDeck);
    underCollar.position.set(0, -L.gearThick * 0.5, 0);
    gearPivot.add(underCollar);
    underCollarGeo.dispose();

    // 3. Optional Asymmetric Side Drive Motor, Pinion & Telemetry Gauge (Strictly Outside Gear Sweep)
    let motorHousing = null;
    if (hasDriveMotor) {
        const motorPad = makeMesh('plat_motor_pad', makeRoundedBox(0.72 * S, L.baseH * 0.92, 0.76 * S, 0.03 * S, 2, 2.5), matBase);
        motorPad.position.set(-1.26 * S, L.baseH * 0.46, L.motorZ);
        animGroup.add(motorPad);

        motorHousing = markNamedPart(makeMesh(
            'plat_drive_motor',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.52 * S, 0.54 * S, 0.04 * S, 2, 2.5)),
            matHousing
        ));
        motorHousing.position.set(L.motorX, L.baseH + 0.24 * S, L.motorZ);
        animGroup.add(motorHousing);

        const finGeo = makeRoundedBox(0.36 * S, 0.032 * S, 0.06 * S, 0.008 * S, 1, 2.5);
        for (let f = 0; f < 3; f++) {
            const fin = makeMesh(`plat_motor_fin_${f + 1}`, finGeo, matGear);
            fin.position.set(L.motorX, L.baseH + 0.12 * S + f * 0.12 * S, L.motorZ - 0.29 * S);
            animGroup.add(fin);
        }
        finGeo.dispose();

        const pinionPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [-1.23 * S, L.gearY, L.motorZ], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const pinionGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(makeCogPoints(8, L.rPinionOuter, L.rPinionRoot, 0.46), 0.11 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 })
        );
        pinionPivot.add(markNamedPart(makeMesh('plat_drive_pinion', pinionGeo, matGear)));
        pinionGeo.dispose();

        const pinionShaftGeo = makeLatheProfile([[0, -0.14 * S], [0.055 * S, -0.14 * S], [0.055 * S, 0.08 * S], [0, 0.08 * S]], 10);
        pinionPivot.add(makeMesh('plat_pinion_shaft', pinionShaftGeo, matDeck));
        pinionShaftGeo.dispose();

        const gaugeBezelGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.095 * S, 0.045 * S], [0.088 * S, 0.052 * S], [0, 0.052 * S]
        ], 16);
        gaugeBezelGeo.rotateX(Math.PI * 0.5);
        const gaugeBezel = makeMesh('plat_gauge_bezel', gaugeBezelGeo, matGear);
        gaugeBezel.position.set(L.motorX, L.baseH + 0.31 * S, L.motorZ + 0.26 * S);
        animGroup.add(gaugeBezel);
        gaugeBezelGeo.dispose();

        const matGauge = makeCanvasDecal('mat_plat_pressure_gauge', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5;
            ctx2d.fillStyle = '#181C24';
            ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 28px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('RPM', cx, h * 0.78, w * 0.45);
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
        mountSurfaceDecal('plat_pressure_gauge', gaugeBezel, matGauge, [0.15 * S, 0.15 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });

        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0.05 * S, 0.06 * S], [0, 0.06 * S]], 10);
        const beaconBase = makeMesh('plat_beacon_base', beaconBaseGeo, matHousing);
        beaconBase.position.set(L.motorX - 0.10 * S, L.baseH + 0.49 * S, L.motorZ - 0.12 * S);
        beaconBaseGeo.dispose();
        const beaconDome = makeMesh('plat_status_beacon', new THREE.SphereGeometry(0.058 * S, 10, 8), matGlow, false);
        beaconDome.position.set(L.motorX - 0.10 * S, L.baseH + 0.56 * S, L.motorZ - 0.12 * S);
        animGroup.add(beaconBase, beaconDome);

        const flangeLeft = makeMesh('plat_pipe_flange_l', flangeGeo, matHousing);
        flangeLeft.rotation.z = Math.PI * 0.5;
        flangeLeft.position.set(L.motorX - 0.22 * S, L.baseH + 0.18 * S, L.motorZ);
        animGroup.add(flangeLeft);
    }
    flangeGeo.dispose();

    // 4. Optional Perimeter Safety Handrails (Front & Rear, Outside 360-Deg Gear Sweep)
    if (hasSafetyRails) {
        const bracketGeo = makeRoundedBox(1.36 * S, 0.12 * S, 0.22 * S, 0.02 * S, 1, 2.5);
        const postGeo = makeRoundedBox(0.055 * S, L.railH, 0.055 * S, 0.012 * S, 1, 2.5);
        const barGeo = makeRoundedBox(1.26 * S, 0.048 * S, 0.048 * S, 0.012 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const sideTag = sz > 0 ? 'f' : 'b';
            const bracket = makeMesh(`plat_rail_bracket_${sideTag}`, bracketGeo, matHousing);
            bracket.position.set(0, L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.08 * S));
            animGroup.add(bracket);

            for (const [idx, px] of [-0.58 * S, 0, 0.58 * S].entries()) {
                const post = makeMesh(`plat_rail_post_${sideTag}_${idx + 1}`, postGeo, matHousing);
                post.position.set(px, L.baseH * 0.5 + L.railH * 0.5, sz * L.railZ);
                animGroup.add(post);
            }
            const topBar = makeMesh(`plat_rail_top_${sideTag}`, barGeo, matRail);
            topBar.position.set(0, L.baseH * 0.5 + L.railH - 0.02 * S, sz * L.railZ);
            const midBar = makeMesh(`plat_rail_mid_${sideTag}`, barGeo, matRail);
            midBar.position.set(0, L.baseH * 0.5 + L.railH * 0.52, sz * L.railZ);
            animGroup.add(topBar, midBar);
        }
        bracketGeo.dispose();
        postGeo.dispose();
        barGeo.dispose();
    }

    // 5. Sockets & Analytical Colliders
    const portAPos = hasDriveMotor
        ? [L.motorX - 0.36 * S, L.baseH + 0.18 * S, L.motorZ]
        : [-L.baseW * 0.5 - 0.04 * S, L.baseH * 0.52, 0];
    addSocket('port_a', animGroup, portAPos, [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.baseW * 0.5 + 0.12 * S, L.baseH * 0.52, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', gearPivot, [0, L.gearThick * 0.5 + 0.03 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseSlab, { name: 'col_platform_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(gearPivot, { name: 'col_platform_gear', type: 'box', parentNode: gearPivot, layer: 'mechanism' });
    if (motorHousing) {
        addAutoCollider(motorHousing, { name: 'col_drive_motor', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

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