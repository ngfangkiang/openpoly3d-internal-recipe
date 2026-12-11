// Asset: hydraulic_car_lift_post | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism + prismatic hydraulic carriage
// Primary: C-channel steel post, anchored base, HPU motor/tank | Secondary: carriage, dual swing arms, telescoping ram | Tertiary: gauge, hazard decals, tool rack

export const meta = {
    id: 'hydraulic_car_lift_post',
    name: 'Hydraulic Car Lift Post',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hydraulic_lift', 'pipe_ports'],
    sceneTags: ['hydraulic', 'car_lift', 'garage', 'workshop', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'garage_red', options: ['garage_red', 'workshop_blue', 'hazard_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        liftHeight: { type: 'number', group: 'proportion', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasToolTray: { type: 'boolean', group: 'structure', default: true },
        hasOverheadBar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Garage Red Hero',
            values: { colorway: 'garage_red', accentColor: '', liftHeight: 0.35, hasToolTray: true, hasOverheadBar: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Lowered Post',
            values: { colorway: 'workshop_blue', accentColor: '', liftHeight: 0.0, hasToolTray: false, hasOverheadBar: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Max-Lift Hazard Unit',
            values: { colorway: 'hazard_yellow', accentColor: '', liftHeight: 0.90, hasToolTray: true, hasOverheadBar: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Active',
            values: { colorway: 'garage_red', accentColor: '#00E5FF', liftHeight: 0.50, hasToolTray: true, hasOverheadBar: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Top Workshop Blue',
            values: { colorway: 'workshop_blue', accentColor: '#FF9E2C', liftHeight: 0.65, hasToolTray: true, hasOverheadBar: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['rolling_mechanic_tool_chest', 'air_compressor_tank_unit', 'hydraulic_floor_jack', 'automotive_tire_balancer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['garage_red', 'workshop_blue', 'hazard_yellow'], 'garage_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const liftHeight = clamp(options.liftHeight, 0.0, 1.0, 0.35);
    const hasToolTray = options.hasToolTray !== undefined ? Boolean(options.hasToolTray) : true;
    const hasOverheadBar = options.hasOverheadBar !== undefined ? Boolean(options.hasOverheadBar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, liftHeight, hasToolTray, hasOverheadBar, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        garage_red: { primary: '#C93B4B', trim: '#2E343E', tank: '#DDE3EA', glow: '#FF9E2C', hazard: '#F2B705' },
        workshop_blue: { primary: '#2F6FD6', trim: '#2A303A', tank: '#DCE4EC', glow: '#00E5FF', hazard: '#F2B705' },
        hazard_yellow: { primary: '#D99B26', trim: '#272C34', tank: '#3A414A', glow: '#FF3B6B', hazard: '#20242C' }
    };
    const pal = PALETTES[colorway] || PALETTES.garage_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const padH = 0.036 * S;
    const baseH = 0.058 * S;
    const baseTopY = padH + baseH - 0.006 * S;
    const colW = 0.34 * S;
    const colD = 0.30 * S;
    const colH = 2.48 * S;
    const colZ = -0.10 * S;
    const topY = baseTopY + colH - 0.012 * S;
    const carriageBaseY = baseTopY + 0.28 * S;
    const liftStroke = 1.38 * S;
    const liftOffsetY = liftHeight * liftStroke;
    const hpuX = -(colW * 0.5 + 0.22 * S);

    const L = strictLayout({
        S, padH, baseH, baseTopY,
        baseW: 0.74 * S, baseD: 0.78 * S,
        colW, colD, colH, colZ, topY,
        carriageBaseY, liftStroke, liftOffsetY,
        carriageZ: colZ + colD * 0.5 + 0.04 * S,
        hpuX, hpuY: 1.34 * S,
        rSheave: 0.132 * S,
        rTank: 0.112 * S,
        rMotor: 0.106 * S,
        rGauge: 0.066 * S,
        rPad: 0.078 * S,
        armLenOuter: 0.56 * S,
        armLenInner: 0.42 * S,
        armSpreadRad: 0.42
    });

    const matPrimary = makeMat('mat_lift_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.42,
        metalness: 0.24,
        hdrMetalness: 0.46,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matDarkIron = makeMat('mat_lift_dark_iron', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.44,
        metalness: 0.48,
        hdrMetalness: 0.80,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matTank = makeMat('mat_lift_tank', 'primary_surface', {
        color: pal.tank,
        roughness: 0.36,
        metalness: 0.18,
        hdrMetalness: 0.38
    });
    const matChrome = makeMat('mat_lift_chrome', 'metal_hardware', {
        color: '#DCE4EC',
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_lift_brass', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_lift_rubber', 'stone_mineral', {
        color: '#23272E',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matHazard = makeMat('mat_lift_hazard', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.46,
        metalness: 0.12
    });
    const matSheave = makeMat('mat_lift_sheave', 'metal_hardware', {
        color: '#B8C4D0',
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_lift_rotor', 'metal_hardware', {
        color: '#C8D2DC',
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matEmissive = makeMat('mat_lift_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matBtnGreen = makeMat('mat_lift_btn_green', 'emissive_core', {
        color: '#3FB950',
        roughness: 0.22,
        metalness: 0.08,
        emissive: '#3FB950',
        emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: '#3FB950',
        dayEmissiveIntensity: 0.22,
        nightEmissive: '#3FB950',
        nightEmissiveIntensity: 1.15
    });
    const matBtnRed = makeMat('mat_lift_btn_red', 'cloth_accent', {
        color: '#E03E4E',
        roughness: 0.28,
        metalness: 0.06
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.garage_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lift_primary) matByName.mat_lift_primary.color.set(p.primary);
        if (matByName.mat_lift_dark_iron) matByName.mat_lift_dark_iron.color.set(p.trim);
        if (matByName.mat_lift_tank) matByName.mat_lift_tank.color.set(p.tank);
        if (matByName.mat_lift_hazard) matByName.mat_lift_hazard.color.set(p.hazard);
        if (matByName.mat_lift_beacon) {
            matByName.mat_lift_beacon.color.set(g);
            setDayEmissive(matByName.mat_lift_beacon, g, 0.32);
            setNightEmissive(matByName.mat_lift_beacon, g, 1.55);
        }
        if (matByName.mat_lift_btn_green) {
            setDayEmissive(matByName.mat_lift_btn_green, '#3FB950', 0.22);
            setNightEmissive(matByName.mat_lift_btn_green, '#3FB950', 1.15);
        }
    });

    // 1. Anchored Base Isolation Pad, Steel Flange, Anchor Bolts & Gussets
    const floorPad = markNamedPart(makeMesh(
        'lift_floor_pad',
        makeRoundedBox(L.baseW + 0.048 * S, L.padH, L.baseD + 0.048 * S, 0.014 * S, 2, 2.5),
        matRubber
    ));
    floorPad.position.set(0, L.padH * 0.5, L.colZ + 0.06 * S);
    animGroup.add(floorPad);

    const basePlate = markNamedPart(makeMesh(
        'lift_base_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.018 * S, 2, 2.55)),
        matDarkIron
    ));
    basePlate.position.set(0, L.padH + L.baseH * 0.5 - 0.006 * S, L.colZ + 0.06 * S);
    animGroup.add(basePlate);

    const boltGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.010 * S],
        [0.022 * S, 0.010 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]
    ], 6);
    const boltCoords = [
        [-0.29, -0.29], [0, -0.31], [0.29, -0.29],
        [-0.29, 0.06], [0.29, 0.06],
        [-0.29, 0.34], [0, 0.34], [0.29, 0.34]
    ];
    for (let i = 0; i < boltCoords.length; i++) {
        const [bx, bz] = boltCoords[i];
        const bolt = makeMesh(`lift_anchor_bolt_${i + 1}`, boltGeo, matChrome);
        bolt.position.set(bx * S, L.baseTopY - 0.004 * S, L.colZ + 0.06 * S + bz * S);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const gussetPts = [[0, 0], [0.19 * S, 0], [0, 0.32 * S]];
    const sideGussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.028 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
        const gusset = makeMesh(`lift_base_gusset_${sgn > 0 ? 'l' : 'r'}`, sideGussetGeo, matPrimary);
        gusset.position.set(sgn * (L.colW * 0.5 - 0.012 * S), L.baseTopY - 0.006 * S, L.colZ);
        if (sgn < 0) gusset.rotation.y = Math.PI;
        animGroup.add(gusset);
    }
    sideGussetGeo.dispose();

    const rearGussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, 0], [0.16 * S, 0], [0, 0.28 * S]], 0.032 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }));
    const rearGusset = makeMesh('lift_base_gusset_rear', rearGussetGeo, matPrimary);
    rearGusset.position.set(0, L.baseTopY - 0.006 * S, L.colZ - L.colD * 0.5 + 0.012 * S);
    rearGusset.rotation.y = Math.PI;
    animGroup.add(rearGusset);
    rearGussetGeo.dispose();

    // 2. Open-Front C-Channel Steel Column + Internal Safety Lock Rack + Rear Stiffeners
    const colCenterY = L.baseTopY + L.colH * 0.5 - 0.012 * S;
    const colRearWeb = markNamedPart(makeMesh(
        'lift_column_rear_web',
        bakeConvexEdgeHighlight(makeRoundedBox(L.colW - 0.018 * S, L.colH, 0.072 * S, 0.014 * S, 2, 2.5)),
        matPrimary
    ));
    colRearWeb.position.set(0, colCenterY, L.colZ - L.colD * 0.5 + 0.036 * S);
    animGroup.add(colRearWeb);

    const sideCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.colH, L.colD, 0.016 * S, 2, 2.5));
    const lipRailGeo = makeRoundedBox(0.044 * S, L.colH - 0.04 * S, 0.034 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`lift_column_cheek_${tag}`, sideCheekGeo, matPrimary));
        cheek.position.set(sgn * (L.colW * 0.5 - 0.032 * S), colCenterY, L.colZ);
        animGroup.add(cheek);

        const lip = makeMesh(`lift_column_lip_${tag}`, lipRailGeo, matDarkIron);
        lip.position.set(sgn * (L.colW * 0.5 - 0.056 * S), colCenterY, L.colZ + L.colD * 0.5 - 0.014 * S);
        animGroup.add(lip);
    }
    sideCheekGeo.dispose();
    lipRailGeo.dispose();

    // Internal safety latch rungs inside C-channel
    const lockRungGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.046 * S, 0.005 * S, 1, 2.5);
    for (let r = 0; r < 9; r++) {
        const rung = makeMesh(`lift_lock_rung_${r + 1}`, lockRungGeo, matDarkIron);
        rung.position.set(0, L.baseTopY + 0.44 * S + r * 0.21 * S, L.colZ - L.colD * 0.5 + 0.088 * S);
        animGroup.add(rung);
    }
    lockRungGeo.dispose();

    // Rear reinforcement ribs & vertical conduit (back_34 detail)
    const rearRibGeo = makeRoundedBox(L.colW + 0.022 * S, 0.046 * S, 0.042 * S, 0.010 * S, 1, 2.5);
    for (let k = 0; k < 5; k++) {
        const rib = makeMesh(`lift_rear_rib_${k + 1}`, rearRibGeo, matDarkIron);
        rib.position.set(0, L.baseTopY + 0.42 * S + k * 0.44 * S, L.colZ - L.colD * 0.5 - 0.014 * S);
        animGroup.add(rib);
    }
    rearRibGeo.dispose();

    const rearConduitPts = [
        [0.105 * S, L.baseTopY + 0.14 * S, L.colZ - L.colD * 0.5 - 0.034 * S],
        [0.105 * S, L.topY - 0.14 * S, L.colZ - L.colD * 0.5 - 0.034 * S],
        [0.06 * S, L.topY - 0.06 * S, L.colZ - L.colD * 0.5 + 0.02 * S]
    ];
    const rearConduit = makeMesh('lift_rear_conduit', makeTaperedTube(rearConduitPts, 0.016 * S, 14, 8), matChrome);
    animGroup.add(rearConduit);

    // Spec plate & hazard stripe decals on column
    const matSpecDecal = makeCanvasDecal('mat_lift_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B705';
        ctx2d.fillRect(0, 0, w, h * 0.22);
        ctx2d.fillRect(0, h * 0.80, w, h * 0.20);
        ctx2d.fillStyle = '#181C22';
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 20, 0);
            ctx2d.lineTo(sx - 6, h * 0.22); ctx2d.lineTo(sx - 26, h * 0.22);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MAX 4500 KG', w * 0.5, h * 0.50, w * 0.86);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('HYDRAULIC LIFT', w * 0.5, h * 0.70, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.45 });
    mountSurfaceDecal('lift_rear_spec_decal', colRearWeb, matSpecDecal, [0.24 * S, 0.14 * S], {
        face: '-z', offsetUV: [0, 0.24 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 3. Top Crown Cap, Rotating Chain Sheave (gear_pivot), Beacon & Optional Overhead Shutoff Bar
    const crownCap = markNamedPart(makeMesh(
        'lift_crown_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.08 * S, 0.064 * S, L.colD + 0.08 * S, 0.016 * S, 2, 2.55)),
        matDarkIron
    ));
    crownCap.position.set(0, L.topY + 0.022 * S, L.colZ);
    animGroup.add(crownCap);

    const sheaveCheekGeo = makeRoundedBox(0.032 * S, 0.24 * S, 0.22 * S, 0.010 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const sc = makeMesh(`lift_sheave_bracket_${sgn > 0 ? 'l' : 'r'}`, sheaveCheekGeo, matDarkIron);
        sc.position.set(sgn * 0.084 * S, L.topY + 0.13 * S, L.colZ + 0.01 * S);
        animGroup.add(sc);
    }
    sheaveCheekGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.topY + 0.165 * S, L.colZ + 0.01 * S], {
        role: 'chain_sheave', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sheaveGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(14, L.rSheave, L.rSheave * 0.84, 0.46),
        0.068 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('lift_top_sheave_gear', sheaveGeo, matSheave)));
    sheaveGeo.dispose();

    const sheaveHubGeo = makeLatheProfile([
        [0, -0.115 * S], [0.036 * S, -0.115 * S], [0.036 * S, -0.048 * S],
        [0.056 * S, -0.048 * S], [0.056 * S, 0.048 * S],
        [0.036 * S, 0.048 * S], [0.036 * S, 0.115 * S], [0, 0.115 * S]
    ], lodSeg(12, 8));
    sheaveHubGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('lift_sheave_axle', sheaveHubGeo, matBrass));
    sheaveHubGeo.dispose();

    const beaconBase = makeMesh(
        'lift_beacon_base',
        makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.032 * S], [0.042 * S, 0.052 * S], [0, 0.052 * S]], 10),
        matDarkIron
    );
    beaconBase.position.set(-0.14 * S, L.topY + 0.046 * S, L.colZ - 0.10 * S);
    const beaconDome = markNamedPart(makeMesh('lift_status_beacon', new THREE.SphereGeometry(0.046 * S, 10, 8), matEmissive, false));
    beaconDome.position.set(-0.14 * S, L.topY + 0.105 * S, L.colZ - 0.10 * S);
    animGroup.add(beaconBase, beaconDome);

    if (hasOverheadBar) {
        const overheadArm = markNamedPart(makeMesh(
            'lift_overhead_gantry',
            makeTaperedTube([
                [0.14 * S, L.topY + 0.03 * S, L.colZ],
                [0.14 * S, L.topY + 0.30 * S, L.colZ],
                [0.14 * S, L.topY + 0.30 * S, L.colZ + 0.54 * S],
                [0.0, L.topY + 0.28 * S, L.colZ + 0.54 * S]
            ], 0.026 * S, 18, 8),
            matDarkIron
        ));
        const shutoffPad = markNamedPart(makeMesh(
            'lift_shutoff_bump_bar',
            makeRoundedBox(0.46 * S, 0.056 * S, 0.056 * S, 0.022 * S, 2, 2.4),
            matHazard
        ));
        shutoffPad.position.set(0.0, L.topY + 0.25 * S, L.colZ + 0.54 * S);
        const switchBox = makeMesh('lift_limit_switch_box', makeRoundedBox(0.08 * S, 0.09 * S, 0.08 * S, 0.012 * S, 1, 2.5), matPrimary);
        switchBox.position.set(0.14 * S, L.topY + 0.30 * S, L.colZ + 0.24 * S);
        animGroup.add(overheadArm, shutoffPad, switchBox);
    }

    // 4. Side-Mounted Hydraulic Power Unit (HPU): Tank, Manifold, Finned Motor, Cooling Fan (rotor_pivot), Gauge, Control Box & Hose
    const hpuBracket = markNamedPart(makeMesh(
        'lift_hpu_bracket',
        makeRoundedBox(0.24 * S, 0.10 * S, 0.22 * S, 0.014 * S, 2, 2.5),
        matDarkIron
    ));
    hpuBracket.position.set(-(L.colW * 0.5 + 0.09 * S), L.hpuY, L.colZ + 0.02 * S);
    animGroup.add(hpuBracket);

    const hpuManifold = markNamedPart(makeMesh(
        'lift_hpu_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.14 * S, 0.22 * S, 0.020 * S, 2, 2.5)),
        matDarkIron
    ));
    hpuManifold.position.set(L.hpuX, L.hpuY, L.colZ + 0.02 * S);
    animGroup.add(hpuManifold);

    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.86, 0], [L.rTank, 0.028 * S],
        [L.rTank, 0.43 * S], [L.rTank * 0.90, 0.46 * S], [0, 0.46 * S]
    ], lodSeg(16, 10));
    const hpuTank = markNamedPart(makeMesh('lift_hpu_oil_tank', tankGeo, matTank));
    hpuTank.position.set(L.hpuX, L.hpuY - 0.52 * S, L.colZ + 0.02 * S);
    animGroup.add(hpuTank);
    tankGeo.dispose();

    const tankBandGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.010 * S, 8, 16);
    tankBandGeo.rotateX(Math.PI * 0.5);
    for (const bandY of [L.hpuY - 0.42 * S, L.hpuY - 0.18 * S]) {
        const band = makeMesh(`lift_tank_band_${bandY > L.hpuY - 0.3 * S ? 'top' : 'bot'}`, tankBandGeo, matDarkIron);
        band.position.set(L.hpuX, bandY, L.colZ + 0.02 * S);
        animGroup.add(band);
    }
    tankBandGeo.dispose();

    const motorGeo = makeLatheProfile([
        [0, 0], [L.rMotor * 0.92, 0], [L.rMotor, 0.024 * S],
        [L.rMotor, 0.33 * S], [L.rMotor * 0.88, 0.36 * S], [0, 0.36 * S]
    ], lodSeg(16, 10));
    const hpuMotor = markNamedPart(makeMesh('lift_hpu_motor', motorGeo, matPrimary));
    hpuMotor.position.set(L.hpuX, L.hpuY + 0.06 * S, L.colZ + 0.02 * S);
    animGroup.add(hpuMotor);
    motorGeo.dispose();

    const motorFinGeo = makeRoundedBox(0.018 * S, 0.26 * S, 0.036 * S, 0.005 * S, 1, 2.5);
    for (let f = 0; f < 8; f++) {
        const ang = (f / 8) * Math.PI * 2;
        const fin = makeMesh(`lift_motor_fin_${f + 1}`, motorFinGeo, matDarkIron);
        fin.position.set(
            L.hpuX + Math.sin(ang) * (L.rMotor + 0.004 * S),
            L.hpuY + 0.24 * S,
            L.colZ + 0.02 * S + Math.cos(ang) * (L.rMotor + 0.004 * S)
        );
        fin.rotation.y = ang;
        animGroup.add(fin);
    }
    motorFinGeo.dispose();

    // Rotary cooling fan on top of electric motor (strict rotary_mechanism pivot with radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.hpuX, L.hpuY + 0.435 * S, L.colZ + 0.02 * S], {
        role: 'motor_cooling_fan', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fanHubGeo = makeLatheProfile([[0, -0.022 * S], [0.034 * S, -0.022 * S], [0.034 * S, 0.022 * S], [0, 0.022 * S]], 10);
    rotorPivot.add(makeMesh('lift_fan_hub', fanHubGeo, matBrass));
    fanHubGeo.dispose();

    const fanBladeGeo = makeRoundedBox(0.072 * S, 0.012 * S, 0.028 * S, 0.004 * S, 1, 2.4);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const blade = makeMesh(`lift_fan_blade_${b + 1}`, fanBladeGeo, matRotor);
        blade.position.set(Math.cos(ang) * 0.056 * S, 0, Math.sin(ang) * 0.056 * S);
        blade.rotation.set(0.32, -ang, 0);
        rotorPivot.add(blade);
    }
    fanBladeGeo.dispose();

    const fanShroud = makeMesh('lift_fan_shroud', new THREE.TorusGeometry(L.rMotor * 1.04, 0.016 * S, 8, 18), matDarkIron);
    fanShroud.rotation.x = Math.PI * 0.5;
    fanShroud.position.set(L.hpuX, L.hpuY + 0.435 * S, L.colZ + 0.02 * S);
    animGroup.add(fanShroud);

    // Circular Hydraulic Pressure Gauge (clipCircle + shape: 'circle', <= flatCapDiameter * 0.92)
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.028 * S],
        [L.rGauge, 0.032 * S], [L.rGauge, 0.072 * S], [0, 0.072 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('lift_pressure_gauge_body', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(L.hpuX, L.hpuY + 0.01 * S, L.colZ + 0.125 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_lift_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1D222B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#D93848';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.35, -Math.PI * 0.25, Math.PI * 0.20); ctx2d.stroke();
        ctx2d.strokeStyle = '#1D222B';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#1D222B';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.65 });
    mountSurfaceDecal('lift_pressure_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.76, L.rGauge * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Control Box with UP/DOWN buttons & E-Stop
    const ctrlBox = markNamedPart(makeMesh(
        'lift_control_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.24 * S, 0.11 * S, 0.016 * S, 2, 2.5)),
        matDarkIron
    ));
    ctrlBox.position.set(L.hpuX + 0.04 * S, L.hpuY - 0.22 * S, L.colZ + 0.155 * S);
    animGroup.add(ctrlBox);

    const btnGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.024 * S], [0, 0.026 * S]], 10);
    btnGeo.rotateX(Math.PI * 0.5);
    const btnUp = makeMesh('lift_btn_up', btnGeo, matBtnGreen, false);
    btnUp.position.set(L.hpuX + 0.01 * S, L.hpuY - 0.16 * S, L.colZ + 0.205 * S);
    const btnDown = makeMesh('lift_btn_down', btnGeo, matEmissive, false);
    btnDown.position.set(L.hpuX + 0.07 * S, L.hpuY - 0.16 * S, L.colZ + 0.205 * S);
    animGroup.add(btnUp, btnDown);
    btnGeo.dispose();

    const estopGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.018 * S], [0.032 * S, 0.020 * S], [0.032 * S, 0.036 * S], [0, 0.038 * S]], 12);
    estopGeo.rotateX(Math.PI * 0.5);
    const estopBtn = markNamedPart(makeMesh('lift_estop_button', estopGeo, matBtnRed));
    estopBtn.position.set(L.hpuX + 0.04 * S, L.hpuY - 0.26 * S, L.colZ + 0.205 * S);
    animGroup.add(estopBtn);
    estopGeo.dispose();

    // Braided Hydraulic Hose connecting HPU manifold to lower column cylinder port
    const hosePts = [
        [L.hpuX + 0.06 * S, L.hpuY - 0.04 * S, L.colZ - 0.05 * S],
        [L.hpuX + 0.02 * S, L.hpuY - 0.34 * S, L.colZ - 0.14 * S],
        [-(L.colW * 0.5 + 0.10 * S), L.baseTopY + 0.42 * S, L.colZ - 0.12 * S],
        [-(L.colW * 0.5 - 0.01 * S), L.baseTopY + 0.18 * S, L.colZ - 0.04 * S]
    ];
    const hydHose = markNamedPart(makeMesh('lift_hydraulic_hose', makeTaperedTube(hosePts, 0.020 * S, 20, 8), matRubber));
    animGroup.add(hydHose);

    // 5. Prismatic Hydraulic Lift Carriage + Telescoping Hydraulic Ram + Dual Articulated Swing Arms
    const carriagePivot = markNamedPart(mountPivotAtLocal('carriage_pivot', animGroup, [0, L.carriageBaseY, L.carriageZ], {
        role: 'lift_carriage',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.liftStroke] },
        defaultOpenRatio: liftHeight
    }));
    const carriageOffset = makeOffsetGroup(carriagePivot, 'carriage_offset', [0, 0, 0], [0, L.liftOffsetY, 0]);

    const carriagePlate = markNamedPart(makeMesh(
        'lift_carriage_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.52 * S, 0.072 * S, 0.016 * S, 2, 2.55)),
        matDarkIron
    ));
    carriageOffset.add(carriagePlate);

    const collarGeo = makeRoundedBox(0.41 * S, 0.076 * S, 0.16 * S, 0.014 * S, 2, 2.5);
    for (const cy of [-0.18 * S, 0.18 * S]) {
        const collar = makeMesh(`lift_carriage_collar_${cy > 0 ? 'top' : 'bot'}`, collarGeo, matPrimary);
        collar.position.set(0, cy, -0.055 * S);
        carriageOffset.add(collar);
    }
    collarGeo.dispose();

    const carriageBadge = makeMesh('lift_carriage_hazard_plate', makeRoundedBox(0.24 * S, 0.08 * S, 0.022 * S, 0.008 * S, 1, 2.5), matHazard);
    carriageBadge.position.set(0, 0.06 * S, 0.036 * S);
    carriageOffset.add(carriageBadge);

    // Coupled Telescoping Hydraulic Ram inside the C-channel (look_at_pair actuator)
    buildTelescopingPiston(
        'lift_ram',
        animGroup, [0, L.baseTopY + 0.04 * S, L.colZ + 0.02 * S],
        carriageOffset, [0, 0.16 * S, -0.17 * S],
        [0.058 * S, 0.036 * S],
        { cylinder: matDarkIron, rod: matChrome },
        { embed: 0.02 * S, maxExtensionMeters: (L.liftStroke + 0.52 * S) }
    );

    // Dual Articulated Swing Arms (arm_l_pivot, arm_r_pivot)
    const clevisGeo = makeLatheProfile([
        [0, -0.082 * S], [0.048 * S, -0.082 * S], [0.048 * S, 0.082 * S], [0, 0.082 * S]
    ], 12);
    const armOuterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.086 * S, L.armLenOuter, 0.016 * S, 2, 2.5));
    const armInnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.064 * S, L.armLenInner, 0.012 * S, 2, 2.5));
    const spindleGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.026 * S],
        [0.022 * S, 0.026 * S], [0.022 * S, 0.115 * S], [0, 0.115 * S]
    ], 10);
    const padGeo = makeLatheProfile([
        [0, 0], [L.rPad * 0.88, 0], [L.rPad, 0.012 * S],
        [L.rPad, 0.038 * S], [L.rPad * 0.90, 0.044 * S], [0, 0.044 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const clevisPos = [sgn * 0.145 * S, -0.14 * S, 0.068 * S];

        const clevisPin = makeMesh(`lift_arm_clevis_${tag}`, clevisGeo, matBrass);
        clevisPin.position.set(clevisPos[0], clevisPos[1], clevisPos[2]);
        carriageOffset.add(clevisPin);

        const armPivot = markNamedPart(mountPivotAtLocal(`arm_${tag}_pivot`, carriageOffset, clevisPos, {
            role: 'swing_arm', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-55, 55] }
        }));
        const armOffset = makeOffsetGroup(armPivot, `arm_${tag}_offset`, [0, sgn * L.armSpreadRad, 0]);

        const armOuter = markNamedPart(makeMesh(`lift_arm_outer_${tag}`, armOuterGeo, matPrimary));
        armOuter.position.set(0, 0, L.armLenOuter * 0.5);
        armOffset.add(armOuter);

        const armInner = markNamedPart(makeMesh(`lift_arm_inner_${tag}`, armInnerGeo, matDarkIron));
        armInner.position.set(0, 0, L.armLenOuter + L.armLenInner * 0.5 - 0.06 * S);
        armOffset.add(armInner);

        const tipZ = L.armLenOuter + L.armLenInner - 0.10 * S;
        const spindle = makeMesh(`lift_pad_spindle_${tag}`, spindleGeo, matChrome);
        spindle.position.set(0, 0.024 * S, tipZ);
        armOffset.add(spindle);

        const padCollar = makeMesh(`lift_pad_collar_${tag}`, new THREE.TorusGeometry(L.rPad * 0.92, 0.012 * S, 8, 14), matHazard);
        padCollar.rotation.x = Math.PI * 0.5;
        padCollar.position.set(0, 0.145 * S, tipZ);
        armOffset.add(padCollar);

        const rubberPad = markNamedPart(makeMesh(`lift_rubber_pad_${tag}`, padGeo, matRubber));
        rubberPad.position.set(0, 0.132 * S, tipZ);
        armOffset.add(rubberPad);

        addSocket(`lift_pad_${tag}`, armOffset, [0, 0.178 * S, tipZ], [0, 0, 0], { accepts: ['prop_small'] });
    }
    clevisGeo.dispose();
    armOuterGeo.dispose();
    armInnerGeo.dispose();
    spindleGeo.dispose();
    padGeo.dispose();

    // 6. Optional Left-Side Mechanic Tool & Extension Adapter Rack (structure knob)
    if (hasToolTray) {
        const trayX = L.colW * 0.5 + 0.11 * S;
        const trayY = 1.06 * S;
        const trayBody = markNamedPart(makeMesh(
            'lift_tool_tray',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.064 * S, 0.30 * S, 0.012 * S, 2, 2.5)),
            matDarkIron
        ));
        trayBody.position.set(trayX, trayY, L.colZ + 0.01 * S);
        animGroup.add(trayBody);

        const riserGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.036 * S, 0.14 * S],
            [0.044 * S, 0.14 * S], [0.044 * S, 0.175 * S], [0, 0.175 * S]
        ], 10);
        for (const rz of [-0.068 * S, 0.068 * S]) {
            const riser = makeMesh(`lift_height_adapter_${rz > 0 ? 'f' : 'b'}`, riserGeo, matChrome);
            riser.position.set(trayX + 0.02 * S, trayY + 0.026 * S, L.colZ + 0.01 * S + rz);
            animGroup.add(riser);
        }
        riserGeo.dispose();

        const chockGeo = makeBeveledExtrude([[0, 0], [0.13 * S, 0], [0.02 * S, 0.095 * S], [0, 0.095 * S]], 0.09 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 });
        const chock = makeMesh('lift_wheel_chock', chockGeo, matHazard);
        chock.position.set(trayX + 0.01 * S, trayY - 0.16 * S, L.colZ - 0.04 * S);
        animGroup.add(chock);
        chockGeo.dispose();
    }

    // 7. Standard Hydraulic Pipe Ports & Analytical Colliders
    addSocket('port_a', animGroup, [L.hpuX - 0.12 * S, L.hpuY, L.colZ + 0.02 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.baseTopY + 0.16 * S, L.colZ - L.colD * 0.5 - 0.04 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([floorPad, basePlate], { name: 'col_lift_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([colRearWeb, crownCap], { name: 'col_lift_column', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([hpuTank, hpuManifold, hpuMotor], { name: 'col_lift_hpu', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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