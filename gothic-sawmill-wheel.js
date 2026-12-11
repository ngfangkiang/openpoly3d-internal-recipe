// Asset: gothic_sawmill_wheel | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Gothic timber-and-wrought-iron sawmill waterwheel with lancet stone pier, coaxial saw blade, transfer gear & lantern.

export const meta = {
    id: 'gothic_sawmill_wheel',
    name: 'Gothic Sawmill Wheel',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'sawmill_drive'],
    sceneTags: ['gothic', 'sawmill', 'waterwheel', 'wheel', 'steampunk', 'machinery', 'victorian', 'gear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_iron', options: ['cathedral_iron', 'mossy_timber', 'gilded_abbey'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        paddleCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasSawBlade: { type: 'boolean', group: 'structure', default: true },
        hasGothicLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cathedral Iron Sawmill', values: { colorway: 'cathedral_iron', accentColor: '', paddleCount: 12, hasSawBlade: true, hasGothicLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 8-Paddle Mill', values: { colorway: 'mossy_timber', accentColor: '', paddleCount: 8, hasSawBlade: false, hasGothicLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Gilded 16-Paddle', values: { colorway: 'gilded_abbey', accentColor: '', paddleCount: 16, hasSawBlade: true, hasGothicLantern: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Ember Sawmill', values: { colorway: 'cathedral_iron', accentColor: '#FF9E2C', paddleCount: 12, hasSawBlade: true, hasGothicLantern: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Mossy Waterwheel', values: { colorway: 'mossy_timber', accentColor: '#00E5FF', paddleCount: 14, hasSawBlade: false, hasGothicLantern: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_log_carriage', 'gothic_sluice_gate', 'gothic_boiler_furnace', 'gothic_timber_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_iron', 'mossy_timber', 'gilded_abbey'], 'cathedral_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const paddleCount = clampInt(options.paddleCount, 8, 16, 12);
    const hasSawBlade = options.hasSawBlade !== undefined ? Boolean(options.hasSawBlade) : true;
    const hasGothicLantern = options.hasGothicLantern !== undefined ? Boolean(options.hasGothicLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, paddleCount, hasSawBlade, hasGothicLantern, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cathedral_iron: { stone: '#5A606B', wood: '#6E4726', iron: '#343A44', brass: '#D4A24C', steel: '#BCC8D4', water: '#2A6B78', glow: '#FF9E2C' },
        mossy_timber: { stone: '#55615B', wood: '#8A5E36', iron: '#3C4448', brass: '#C69648', steel: '#B6C2CC', water: '#2D7D6E', glow: '#3FB950' },
        gilded_abbey: { stone: '#6C665E', wood: '#5A3620', iron: '#2C303A', brass: '#E0B254', steel: '#D0D9E2', water: '#265E76', glow: '#FF5E3A' }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.66 * S,
        baseH: 0.20 * S,
        baseD: 1.28 * S,
        pierW: 1.04 * S,
        pierH: 1.36 * S,
        pierD: 0.44 * S,
        pierZ: -0.26 * S,
        axleY: 1.00 * S,
        wheelZ: 0.18 * S,
        sawZ: 0.34 * S,
        frontPedZ: 0.48 * S,
        rearGearZ: -0.535 * S,
        rWheelOuter: 0.62 * S,
        rWheelInner: 0.49 * S,
        rCogOuter: 0.47 * S,
        rSaw: 0.35 * S,
        rRearGear: 0.23 * S,
        rAxle: 0.068 * S,
        rHub: 0.155 * S,
        paddleLen: 0.13 * S,
        paddleCount,
        hasSawBlade,
        hasGothicLantern
    });

    const matStone = makeMat('mat_saw_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03,
        weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_saw_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood'
    });
    const matWheelWood = makeMat('mat_saw_wheel_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.04, microKind: 'wood', aoAxis: 'radial_z'
    });
    const matIron = makeMat('mat_saw_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matWheelIron = makeMat('mat_saw_wheel_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_saw_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWheelBrass = makeMat('mat_saw_wheel_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matSawSteel = makeMat('mat_saw_blade_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matWater = makeMat('mat_saw_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGlow = makeMat('mat_saw_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_saw_stone) matByName.mat_saw_stone.color.set(p.stone);
        if (matByName.mat_saw_wood) matByName.mat_saw_wood.color.set(p.wood);
        if (matByName.mat_saw_wheel_wood) matByName.mat_saw_wheel_wood.color.set(p.wood);
        if (matByName.mat_saw_iron) matByName.mat_saw_iron.color.set(p.iron);
        if (matByName.mat_saw_wheel_iron) matByName.mat_saw_wheel_iron.color.set(p.iron);
        if (matByName.mat_saw_brass) matByName.mat_saw_brass.color.set(p.brass);
        if (matByName.mat_saw_wheel_brass) matByName.mat_saw_wheel_brass.color.set(p.brass);
        if (matByName.mat_saw_blade_steel) matByName.mat_saw_blade_steel.color.set(p.steel);
        if (matByName.mat_saw_water) matByName.mat_saw_water.color.set(p.water);
        if (matByName.mat_saw_lantern_glow) {
            matByName.mat_saw_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_saw_lantern_glow, g, 0.32);
            setNightEmissive(matByName.mat_saw_lantern_glow, g, 1.60);
        }
    });

    // ---- 1. Stepped Ashlar Stone Plinth & Mill-Race Channel ----
    const plinthLow = markNamedPart(makeMesh('gothic_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH * 0.56, L.baseD, 0.025 * S, 2, 2.5)), matStone));
    plinthLow.position.set(0, L.baseH * 0.28, 0);
    animGroup.add(plinthLow);

    const plinthDeck = markNamedPart(makeMesh('gothic_plinth_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.06 * S, L.baseH * 0.50, L.baseD - 0.06 * S, 0.022 * S, 2, 2.5)), matStone));
    plinthDeck.position.set(0, L.baseH * 0.75, 0);
    animGroup.add(plinthDeck);

    const raceCurbGeo = makeRoundedBox(L.baseW - 0.14 * S, 0.055 * S, 0.08 * S, 0.012 * S, 1, 2.5);
    const curbBack = makeMesh('gothic_race_curb_back', raceCurbGeo, matStone);
    curbBack.position.set(0, L.baseH + 0.022 * S, 0.01 * S);
    const curbFront = makeMesh('gothic_race_curb_front', raceCurbGeo, matStone);
    curbFront.position.set(0, L.baseH + 0.022 * S, 0.35 * S);
    animGroup.add(curbBack, curbFront);
    raceCurbGeo.dispose();

    const waterStrip = makeMesh('gothic_mill_race_water', makeRoundedBox(L.baseW - 0.18 * S, 0.018 * S, 0.26 * S, 0.005 * S, 1, 2.5), matWater, false);
    waterStrip.position.set(0, L.baseH + 0.014 * S, L.wheelZ);
    animGroup.add(waterStrip);

    const anchorBoltGeo = makeRoundedBox(0.062 * S, 0.038 * S, 0.062 * S, 0.010 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`gothic_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.016 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    // ---- 2. Rear Gothic Lancet Stone Pier & Buttresses ----
    const pierBody = markNamedPart(makeMesh('gothic_pier_body', bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.036 * S, 2, 2.5, 0.94)), matStone));
    pierBody.position.set(0, L.baseH + L.pierH * 0.5 - 0.02 * S, L.pierZ);
    animGroup.add(pierBody);

    const gablePts = [
        [-0.56 * S, 0], [0.56 * S, 0], [0.52 * S, 0.08 * S],
        [0.24 * S, 0.34 * S], [0, 0.52 * S], [-0.24 * S, 0.34 * S], [-0.52 * S, 0.08 * S]
    ];
    const gableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gablePts, L.pierD + 0.05 * S, 0.018 * S, { axis: 'z', bevelSegments: 2 }));
    const pierGable = markNamedPart(makeMesh('gothic_lancet_gable', gableGeo, matStone));
    pierGable.position.set(0, L.baseH + L.pierH - 0.05 * S, L.pierZ);
    animGroup.add(pierGable);
    gableGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0.042 * S, 0.09 * S],
        [0.056 * S, 0.14 * S], [0.026 * S, 0.22 * S], [0.008 * S, 0.34 * S], [0, 0.36 * S]
    ], 10);
    const spireFinial = markNamedPart(makeMesh('gothic_gable_finial', finialGeo, matIron));
    spireFinial.position.set(0, L.baseH + L.pierH + 0.44 * S, L.pierZ);
    animGroup.add(spireFinial);
    finialGeo.dispose();

    const crownGem = makeMesh('gothic_gable_beacon', new THREE.OctahedronGeometry(0.046 * S, 1), matGlow, false);
    crownGem.position.set(0, L.baseH + L.pierH + 0.22 * S, L.pierZ + L.pierD * 0.5 + 0.032 * S);
    animGroup.add(crownGem);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.88 * S, 0.34 * S, 0.024 * S, 2, 2.5, 0.82));
    const buttressCapGeo = makeRoundedBox(0.20 * S, 0.07 * S, 0.36 * S, 0.014 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const btr = makeMesh(`gothic_buttress_${tag}`, buttressGeo, matStone);
        btr.position.set(sx * 0.56 * S, L.baseH + 0.42 * S, L.pierZ);
        const cap = makeMesh(`gothic_buttress_cap_${tag}`, buttressCapGeo, matIron);
        cap.position.set(sx * 0.56 * S, L.baseH + 0.87 * S, L.pierZ);
        animGroup.add(btr, cap);
    }
    buttressGeo.dispose();
    buttressCapGeo.dispose();

    // Recessed gothic inspection bay on rear (-Z) face of pier
    const rearBay = makeMesh('gothic_rear_recess_bay', makeRecessedPanel(0.56 * S, 0.34 * S, 0.06 * S, 0.05 * S, 0.035 * S, 0.01 * S, { upAxis: '-z' }), matIron);
    rearBay.position.set(0, L.baseH + 1.08 * S, L.pierZ - L.pierD * 0.5 - 0.022 * S);
    animGroup.add(rearBay);

    const matPlaque = makeCanvasDecal('mat_gothic_foundry_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 28);
        ctx2d.lineTo(w * 0.72, h * 0.5);
        ctx2d.lineTo(w * 0.5, h - 28);
        ctx2d.lineTo(w * 0.28, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8D6B0';
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MILL IV', w * 0.5, h * 0.5, w * 0.76);
    }, { width: 256, height: 160, transparent: false, roughness: 0.38, metalness: 0.42 });
    mountSurfaceDecal('gothic_foundry_plaque', rearBay, matPlaque, [0.42 * S, 0.22 * S], { face: '-z', insideRecess: true, recessDepth: 0.035 * S, surfaceOffset: 0.004 * S, parent: animGroup });

    // Side flanged sluice/power pipe ports (port_a, port_b)
    const flangeGeo = makeLatheProfile([
        [0.08 * S, 0], [0.155 * S, 0], [0.155 * S, 0.042 * S],
        [0.118 * S, 0.042 * S], [0.118 * S, 0.20 * S], [0.08 * S, 0.20 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`gothic_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.56 * S, L.baseH + 0.44 * S, L.pierZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 3. Front Bearing Pedestal & Circular RPM Gauge ----
    const frontPed = markNamedPart(makeMesh('gothic_front_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.88 * S, 0.16 * S, 0.022 * S, 2, 2.5, 0.84)), matStone));
    frontPed.position.set(0, L.baseH + 0.42 * S, L.frontPedZ);
    animGroup.add(frontPed);

    const pillowBlock = markNamedPart(makeMesh('gothic_front_bearing', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.20 * S, 0.18 * S, 0.024 * S, 2, 2.5)), matIron));
    pillowBlock.position.set(0, L.axleY, L.frontPedZ);
    animGroup.add(pillowBlock);

    const gaugeBaseGeo = makeLatheProfile([[0, 0], [0.105 * S, 0], [0.105 * S, 0.036 * S], [0.092 * S, 0.042 * S], [0, 0.042 * S]], 16);
    gaugeBaseGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = makeMesh('gothic_rpm_gauge_housing', gaugeBaseGeo, matBrass);
    gaugeHousing.position.set(0, L.baseH + 0.46 * S, L.frontPedZ + 0.072 * S);
    animGroup.add(gaugeHousing);
    gaugeBaseGeo.dispose();

    const matGauge = makeCanvasDecal('mat_gothic_rpm_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181B22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#E8DFCC';
        ctx2d.lineWidth = 6;
        for (let t = 0; t < 8; t++) {
            const ang = -Math.PI * 0.8 + (t / 7) * Math.PI * 1.6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.30, h * 0.5 + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.39, h * 0.5 + Math.sin(ang) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.75, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('gothic_rpm_gauge_face', gaugeHousing, matGauge, [0.165 * S, 0.165 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Main horizontal drive axle bridging rear pier, wheel, and front bearing
    const axleGeo = makeLatheProfile([[0, -0.56 * S], [L.rAxle, -0.56 * S], [L.rAxle, 0.57 * S], [0, 0.57 * S]], 12);
    axleGeo.rotateX(Math.PI * 0.5);
    const mainAxle = markNamedPart(makeMesh('gothic_main_axle', axleGeo, matIron));
    mainAxle.position.set(0, L.axleY, 0);
    animGroup.add(mainAxle);
    axleGeo.dispose();

    // ---- 4. Primary Spinning Gothic Sawmill Wheel (rotor_pivot) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.wheelZ], {
        role: 'sawmill_wheel', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Twin bevelled timber rims (front & rear)
    const rimRingGeo = makeLatheProfile([
        [L.rWheelInner, -0.028 * S], [L.rWheelOuter, -0.028 * S],
        [L.rWheelOuter + 0.010 * S, -0.016 * S], [L.rWheelOuter + 0.010 * S, 0.016 * S],
        [L.rWheelOuter, 0.028 * S], [L.rWheelInner, 0.028 * S],
        [L.rWheelInner - 0.008 * S, 0.016 * S], [L.rWheelInner - 0.008 * S, -0.016 * S],
        [L.rWheelInner, -0.028 * S]
    ], 28);
    rimRingGeo.rotateX(Math.PI * 0.5);
    const rimFront = markNamedPart(makeMesh('gothic_wheel_rim_front', rimRingGeo, matWheelWood));
    rimFront.position.z = 0.058 * S;
    const rimBack = makeMesh('gothic_wheel_rim_back', rimRingGeo, matWheelWood);
    rimBack.position.z = -0.058 * S;
    rotorPivot.add(rimFront, rimBack);
    rimRingGeo.dispose();

    // Inner gothic iron cog & tracery band centered in wheel
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(L.paddleCount, L.rCogOuter, L.rCogOuter * 0.84, 0.44), 0.055 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('gothic_wheel_cog_ring', cogGeo, matWheelIron)));
    cogGeo.dispose();

    // Central heavy iron hub + brass end cap
    const hubGeo = makeLatheProfile([
        [0, -0.105 * S], [L.rHub, -0.105 * S], [L.rHub * 1.12, -0.065 * S],
        [L.rHub * 1.12, 0.065 * S], [L.rHub, 0.105 * S], [0, 0.105 * S]
    ], 14);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('gothic_wheel_hub', hubGeo, matWheelIron)));
    hubGeo.dispose();

    const hubCapGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.025 * S], [0.06 * S, 0.045 * S], [0, 0.045 * S]], 10);
    hubCapGeo.rotateX(Math.PI * 0.5);
    const hubCap = makeMesh('gothic_wheel_hub_cap', hubCapGeo, matWheelBrass);
    hubCap.position.z = 0.095 * S;
    rotorPivot.add(hubCap);
    hubCapGeo.dispose();

    // 6 heavy radial timber spokes with brass tie-plates
    const spokeGeo = makeRoundedBox(0.068 * S, L.rWheelOuter * 1.84, 0.048 * S, 0.012 * S, 1, 2.5);
    for (let k = 0; k < 3; k++) {
        const sp = makeMesh(`gothic_wheel_spoke_${k + 1}`, spokeGeo, matWheelWood);
        sp.rotation.z = (k * Math.PI) / 3;
        rotorPivot.add(sp);
    }
    spokeGeo.dispose();

    // Radial timber mill paddles + wrought-iron tip cleats
    const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.paddleLen, 0.165 * S, 0.008 * S, 1, 2.5));
    const cleatGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.175 * S, 0.006 * S, 1, 2.6);
    for (let i = 0; i < L.paddleCount; i++) {
        const ang = (i / L.paddleCount) * Math.PI * 2;
        const rMid = L.rWheelOuter + L.paddleLen * 0.42;
        const pMesh = makeMesh(`gothic_wheel_paddle_${i + 1}`, paddleGeo, matWheelWood);
        pMesh.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, 0);
        pMesh.rotation.z = ang - Math.PI * 0.5;
        rotorPivot.add(pMesh);

        const rCleat = L.rWheelOuter + 0.012 * S;
        const cMesh = makeMesh(`gothic_paddle_cleat_${i + 1}`, cleatGeo, i % 2 === 0 ? matWheelBrass : matWheelIron);
        cMesh.position.set(Math.cos(ang) * rCleat, Math.sin(ang) * rCleat, 0);
        cMesh.rotation.z = ang - Math.PI * 0.5;
        rotorPivot.add(cMesh);
    }
    paddleGeo.dispose();
    cleatGeo.dispose();

    // ---- 5. Optional Coaxial Circular Saw Blade & Upper Guard Hood ----
    if (L.hasSawBlade) {
        const sawTeeth = L.paddleCount + 8;
        const sawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(sawTeeth, L.rSaw, L.rSaw * 0.82, 0.36), 0.024 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
        const sawBlade = markNamedPart(makeMesh('gothic_circular_saw_blade', sawGeo, matSawSteel));
        sawBlade.position.z = L.sawZ - L.wheelZ;
        rotorPivot.add(sawBlade);
        sawGeo.dispose();

        const sawCollarGeo = makeLatheProfile([[0, -0.03 * S], [0.11 * S, -0.03 * S], [0.11 * S, 0.03 * S], [0, 0.03 * S]], 12);
        sawCollarGeo.rotateX(Math.PI * 0.5);
        const sawCollar = makeMesh('gothic_saw_collar', sawCollarGeo, matWheelBrass);
        sawCollar.position.z = L.sawZ - L.wheelZ;
        rotorPivot.add(sawCollar);
        sawCollarGeo.dispose();

        // Protective curved wrought-iron saw hood mounted on animGroup (clear of spinning blade)
        const hoodPts = [];
        const rHood = L.rSaw + 0.052 * S;
        for (let s = 0; s <= 10; s++) {
            const a = (Math.PI * 0.14) + (s / 10) * (Math.PI * 0.72);
            hoodPts.push([Math.cos(a) * rHood, L.axleY + Math.sin(a) * rHood, L.sawZ]);
        }
        const hoodGeo = makeTaperedTube(hoodPts, 0.032 * S, 16, 8, { profile: 'rect', aspect: 1.5, normalHint: [0, 0, 1] });
        animGroup.add(markNamedPart(makeMesh('gothic_saw_guard_hood', hoodGeo, matIron)));
        hoodGeo.dispose();

        makeStrutBetween('gothic_saw_guard_strut', [0, L.axleY + 0.08 * S, L.frontPedZ], [0, L.axleY + rHood, L.sawZ], [0.022 * S, 0.020 * S], matIron, { embed: 0.02 * S, parent: animGroup });
    }

    // ---- 6. Rear Counter-Rotating Transfer Pinion Gear (gear_pivot) ----
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, L.rearGearZ], {
        role: 'transfer_gear', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rearCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rRearGear, L.rRearGear * 0.78, 0.48), 0.068 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('gothic_rear_transfer_gear', rearCogGeo, matWheelBrass)));
    rearCogGeo.dispose();

    const rearHubGeo = makeLatheProfile([[0, -0.052 * S], [0.09 * S, -0.052 * S], [0.09 * S, 0.052 * S], [0, 0.052 * S]], 10);
    rearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('gothic_rear_gear_hub', rearHubGeo, matWheelIron));
    rearHubGeo.dispose();

    // ---- 7. Hero Asymmetric Gothic Lantern Arm (+X) & Sluice Valve (-X) ----
    if (L.hasGothicLantern) {
        const armPts = [
            [0.44 * S, L.baseH + 1.18 * S, L.pierZ],
            [0.64 * S, L.baseH + 1.32 * S, L.pierZ + 0.02 * S],
            [0.74 * S, L.baseH + 1.24 * S, L.pierZ + 0.02 * S]
        ];
        const armGeo = makeTaperedTube(armPts, [0.028 * S, 0.024 * S, 0.018 * S], 12, 8);
        animGroup.add(markNamedPart(makeMesh('gothic_lantern_arm', armGeo, matIron)));
        armGeo.dispose();

        const lanX = 0.74 * S;
        const lanTopY = L.baseH + 1.22 * S;
        const lanZ = L.pierZ + 0.02 * S;
        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.072 * S, 0.05 * S], [0.022 * S, 0.11 * S], [0, 0.13 * S]
        ], 6);
        const lanCap = makeMesh('gothic_lantern_cap', lanCapGeo, matIron);
        lanCap.position.set(lanX, lanTopY - 0.08 * S, lanZ);
        const lanCore = markNamedPart(makeMesh('gothic_lantern_core', makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.02 * S, 1, 2.4), matGlow, false));
        lanCore.position.set(lanX, lanTopY - 0.16 * S, lanZ);
        const lanBase = makeMesh('gothic_lantern_base', makeRoundedBox(0.13 * S, 0.036 * S, 0.13 * S, 0.008 * S, 1, 2.5), matBrass);
        lanBase.position.set(lanX, lanTopY - 0.24 * S, lanZ);
        animGroup.add(lanCap, lanCore, lanBase);
        lanCapGeo.dispose();

        // Asymmetric sluice valve wheel on -X buttress
        const stem = makeMesh('gothic_valve_stem', makeRoundedBox(0.042 * S, 0.26 * S, 0.042 * S, 0.008 * S, 1, 2.6), matIron);
        stem.position.set(-0.56 * S, L.baseH + 1.00 * S, L.pierZ);
        animGroup.add(stem);

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [-0.56 * S, L.baseH + 1.14 * S, L.pierZ], {
            role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
        }));
        const vRimGeo = new THREE.TorusGeometry(0.13 * S, 0.020 * S, 8, 16);
        vRimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(makeMesh('gothic_valve_rim', vRimGeo, matBrass));
        vRimGeo.dispose();
        const vSpokeGeo = makeRoundedBox(0.24 * S, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.6);
        const vs1 = makeMesh('gothic_valve_spoke_1', vSpokeGeo, matIron);
        const vs2 = makeMesh('gothic_valve_spoke_2', vSpokeGeo, matIron);
        vs2.rotation.y = Math.PI * 0.5;
        valvePivot.add(vs1, vs2);
        vSpokeGeo.dispose();
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-0.76 * S, L.baseH + 0.44 * S, L.pierZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.76 * S, L.baseH + 0.44 * S, L.pierZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthLow, plinthDeck], { name: 'col_sawmill_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([pierBody, pierGable, frontPed, rotorPivot], { name: 'col_sawmill_wheel_assembly', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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