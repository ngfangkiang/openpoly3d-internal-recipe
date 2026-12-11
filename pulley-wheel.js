// Asset: pulley_wheel | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Floor-mounted industrial hoist pulley wheel with concentric grooved sheave, stanchions, rope guard, and brake lever.

export const meta = {
    id: 'pulley_wheel',
    name: 'Industrial Pulley Wheel',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'hoist_pulley'],
    sceneTags: ['pulley', 'wheel', 'sheave', 'hoist', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'factory_brass', options: ['factory_brass', 'hazard_steel', 'cast_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spokeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasRopeGuard: { type: 'boolean', group: 'structure', default: true },
        hasBrakeLever: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Factory Brass Hoist',
            values: { colorway: 'factory_brass', accentColor: '', spokeCount: 6, hasRopeGuard: true, hasBrakeLever: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Sheave',
            values: { colorway: 'hazard_steel', accentColor: '', spokeCount: 4, hasRopeGuard: false, hasBrakeLever: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Spoke Rig',
            values: { colorway: 'cast_emerald', accentColor: '', spokeCount: 8, hasRopeGuard: true, hasBrakeLever: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Hoist',
            values: { colorway: 'factory_brass', accentColor: '#00E5FF', spokeCount: 6, hasRopeGuard: true, hasBrakeLever: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Braked 5-Spoke Unit',
            values: { colorway: 'hazard_steel', accentColor: '#FF9E2C', spokeCount: 5, hasRopeGuard: false, hasBrakeLever: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['chain_hoist_winch', 'belt_drive_gearbox', 'overhead_gantry_trolley', 'industrial_counterweight_block'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['factory_brass', 'hazard_steel', 'cast_emerald'], 'factory_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spokeCount = clampInt(options.spokeCount, 4, 8, 6);
    const hasRopeGuard = options.hasRopeGuard !== undefined ? Boolean(options.hasRopeGuard) : true;
    const hasBrakeLever = options.hasBrakeLever !== undefined ? Boolean(options.hasBrakeLever) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, spokeCount, hasRopeGuard, hasBrakeLever, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        factory_brass: { frame: '#3A414A', sheave: '#D4A24C', steel: '#B8C4D0', guard: '#C93B4B', cable: '#8A704C', base: '#252932', glow: '#FF9E2C' },
        hazard_steel: { frame: '#454E5B', sheave: '#B8C4D0', steel: '#D8E0E8', guard: '#E09F2D', cable: '#525964', base: '#1F232B', glow: '#FF3B6B' },
        cast_emerald: { frame: '#2B5B4A', sheave: '#D9AE5F', steel: '#C2CDD8', guard: '#3B8C5A', cable: '#7A6345', base: '#22282C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.factory_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spokeCount,
        hasRopeGuard: hasRopeGuard ? 1 : 0,
        hasBrakeLever: hasBrakeLever ? 1 : 0,
        baseW: 1.28 * S,
        baseH: 0.16 * S,
        baseD: 0.88 * S,
        bedW: 1.14 * S,
        bedH: 0.06 * S,
        bedD: 0.74 * S,
        deckY: 0.21 * S,
        axleY: 0.74 * S,
        rWheel: 0.44 * S,
        rGroove: 0.355 * S,
        rInnerRim: 0.305 * S,
        rHub: 0.13 * S,
        rAxle: 0.056 * S,
        wheelW: 0.18 * S,
        frontZ: 0.20 * S,
        rearZ: -0.22 * S,
        rearW: 0.44 * S,
        rearD: 0.16 * S,
        rearTopY: 1.08 * S,
        rGauge: 0.11 * S,
        gaugeX: -0.44 * S,
        gaugeY: 0.90 * S,
        rCable: 0.024 * S,
        rRoller: 0.052 * S,
        fairleadX: 0.44 * S,
        brakeX: 0.31 * S,
        brakeY: 0.56 * S,
        portX: 0.64 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matBase = makeMat('mat_pulley_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matFrame = makeMat('mat_pulley_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matSheave = makeMat('mat_pulley_sheave', 'metal_hardware', {
        color: pal.sheave, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matSteel = makeMat('mat_pulley_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matGuard = makeMat('mat_pulley_guard', 'secondary_trim', {
        color: pal.guard, roughness: 0.34, metalness: 0.32, hdrMetalness: 0.65
    });
    const matCable = makeMat('mat_pulley_cable', 'cloth_accent', {
        color: pal.cable, roughness: 0.72, metalness: 0.14, microKind: 'woven_basket'
    });
    const matGlow = makeMat('mat_pulley_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.factory_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pulley_frame) matByName.mat_pulley_frame.color.set(p.frame);
        if (matByName.mat_pulley_sheave) matByName.mat_pulley_sheave.color.set(p.sheave);
        if (matByName.mat_pulley_steel) matByName.mat_pulley_steel.color.set(p.steel);
        if (matByName.mat_pulley_guard) matByName.mat_pulley_guard.color.set(p.guard);
        if (matByName.mat_pulley_cable) matByName.mat_pulley_cable.color.set(p.cable);
        if (matByName.mat_pulley_base) matByName.mat_pulley_base.color.set(p.base);
        if (matByName.mat_pulley_beacon) {
            matByName.mat_pulley_beacon.color.set(g);
            setDayEmissive(matByName.mat_pulley_beacon, g, 0.28);
            setNightEmissive(matByName.mat_pulley_beacon, g, 1.55);
        }
    });

    // ---- 1. Primary Plinth & Bolted Cast-Iron Bedplate ----
    const baseSlab = markNamedPart(makeMesh(
        'pulley_concrete_base',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, smooth),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const bedplate = markNamedPart(makeMesh(
        'pulley_bedplate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.bedH, L.bedD, 0.016 * S, 2, smooth)),
        matFrame
    ));
    bedplate.position.set(0, L.deckY - L.bedH * 0.5, 0);
    animGroup.add(bedplate);

    const anchorBoltGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.018 * S],
        [0.026 * S, 0.020 * S], [0.026 * S, 0.044 * S], [0, 0.044 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`pulley_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matSheave);
            bolt.position.set(sx * (L.bedW * 0.42), L.deckY - 0.006 * S, sz * (L.bedD * 0.38));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    const gussetGeo = makeRoundedBox(0.14 * S, 0.09 * S, 0.28 * S, 0.014 * S, 1, 2.5, 0.72);
    for (const sx of [-1, 1]) {
        const gusset = makeMesh(`pulley_side_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matFrame);
        gusset.position.set(sx * 0.28 * S, L.deckY + 0.035 * S, L.rearZ);
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    // ---- 2. Front Pillow-Block Pedestal & Rear Structural Stanchion ----
    const frontPedH = L.axleY - (L.deckY - 0.015 * S);
    const frontPed = markNamedPart(makeMesh(
        'pulley_front_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, frontPedH, 0.11 * S, 0.020 * S, 2, smooth, 0.68)),
        matFrame
    ));
    frontPed.position.set(0, L.deckY - 0.015 * S + frontPedH * 0.5, L.frontZ);
    animGroup.add(frontPed);

    const bearingCapGeo = makeRoundedBox(0.22 * S, 0.085 * S, 0.125 * S, 0.018 * S, 2, smooth, 0.85);
    const frontCap = markNamedPart(makeMesh('pulley_front_bearing_cap', bearingCapGeo, matSheave));
    frontCap.position.set(0, L.axleY + 0.042 * S, L.frontZ);
    animGroup.add(frontCap);

    const capBoltGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.036 * S], [0, 0.036 * S]], 6);
    for (const sx of [-1, 1]) {
        const bF = makeMesh(`pulley_front_cap_bolt_${sx > 0 ? 'l' : 'r'}`, capBoltGeo, matSteel);
        bF.position.set(sx * 0.072 * S, L.axleY + 0.078 * S, L.frontZ);
        animGroup.add(bF);
    }

    const oilerGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.022 * S],
        [0.026 * S, 0.034 * S], [0.026 * S, 0.056 * S], [0.018 * S, 0.064 * S], [0, 0.064 * S]
    ], 10);
    const frontOiler = makeMesh('pulley_front_oiler', oilerGeo, matSheave);
    frontOiler.position.set(0, L.axleY + 0.082 * S, L.frontZ);
    animGroup.add(frontOiler);
    oilerGeo.dispose();

    const rearH = L.rearTopY - (L.deckY - 0.015 * S);
    const rearStanchion = markNamedPart(makeMesh(
        'pulley_rear_stanchion',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rearW, rearH, L.rearD, 0.028 * S, 2, smooth, 0.78)),
        matFrame
    ));
    rearStanchion.position.set(0, L.deckY - 0.015 * S + rearH * 0.5, L.rearZ);
    animGroup.add(rearStanchion);

    const rearPanel = makeMesh(
        'pulley_rear_service_panel',
        makeRecessedPanel(0.28 * S, 0.44 * S, 0.045 * S, 0.032 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' }),
        matFrame
    );
    rearPanel.position.set(0, L.deckY + 0.34 * S, L.rearZ - L.rearD * 0.5 - 0.012 * S);
    animGroup.add(rearPanel);

    const rearFinGeo = makeRoundedBox(0.32 * S, 0.028 * S, 0.055 * S, 0.007 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`pulley_rear_fin_${f + 1}`, rearFinGeo, matFrame);
        fin.position.set(0, L.deckY + 0.62 * S + f * 0.075 * S, L.rearZ - L.rearD * 0.5 - 0.018 * S);
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    const rearCap = makeMesh('pulley_rear_bearing_cap', bearingCapGeo, matSheave);
    rearCap.position.set(0, L.axleY + 0.042 * S, L.rearZ + 0.025 * S);
    animGroup.add(rearCap);
    bearingCapGeo.dispose();

    for (const sx of [-1, 1]) {
        const bR = makeMesh(`pulley_rear_cap_bolt_${sx > 0 ? 'l' : 'r'}`, capBoltGeo, matSteel);
        bR.position.set(sx * 0.072 * S, L.axleY + 0.078 * S, L.rearZ + 0.025 * S);
        animGroup.add(bR);
    }
    capBoltGeo.dispose();

    // ---- 3. Concentric Rotary Pulley Wheel (`rotor_pivot`, Spin Axis Z) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
        role: 'pulley_sheave',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const halfW = L.wheelW * 0.5;
    const sheaveGeo = makeLatheProfile([
        [L.rInnerRim, -halfW],
        [L.rWheel, -halfW],
        [L.rWheel, -halfW * 0.72],
        [L.rGroove, -halfW * 0.34],
        [L.rGroove, halfW * 0.34],
        [L.rWheel, halfW * 0.72],
        [L.rWheel, halfW],
        [L.rInnerRim, halfW],
        [L.rInnerRim, halfW * 0.64],
        [L.rInnerRim + 0.022 * S, halfW * 0.52],
        [L.rInnerRim + 0.022 * S, -halfW * 0.52],
        [L.rInnerRim, -halfW * 0.64],
        [L.rInnerRim, -halfW]
    ], 28);
    sheaveGeo.rotateX(Math.PI * 0.5);
    const sheaveRim = markNamedPart(makeMesh('pulley_sheave_rim', bakeConvexEdgeHighlight(sheaveGeo), matSheave));
    rotorPivot.add(sheaveRim);

    const hubGeo = makeLatheProfile([
        [0, -halfW * 1.08],
        [L.rHub * 0.86, -halfW * 1.08],
        [L.rHub, -halfW * 0.90],
        [L.rHub, halfW * 0.90],
        [L.rHub * 0.86, halfW * 1.08],
        [0, halfW * 1.08]
    ], 18);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('pulley_sheave_hub', hubGeo, matSteel)));
    hubGeo.dispose();

    const spokeLen = (L.rInnerRim - L.rHub) + 0.045 * S;
    const spokeGeo = makeRoundedBox(0.056 * S, spokeLen, 0.068 * S, 0.014 * S, 1, 2.5, 0.78);
    const hubBoltGeo = makeLatheProfile([[0, -0.015 * S], [0.018 * S, -0.015 * S], [0.018 * S, 0.015 * S], [0, 0.015 * S]], 6);
    hubBoltGeo.rotateX(Math.PI * 0.5);
    const spokeMidR = (L.rHub + L.rInnerRim) * 0.5;
    for (let i = 0; i < L.spokeCount; i++) {
        const ang = (i / L.spokeCount) * Math.PI * 2;
        const spoke = makeMesh(`pulley_spoke_${i + 1}`, spokeGeo, matSheave);
        spoke.position.set(Math.cos(ang) * spokeMidR, Math.sin(ang) * spokeMidR, 0);
        spoke.rotation.z = ang - Math.PI * 0.5;
        rotorPivot.add(spoke);

        const hBolt = makeMesh(`pulley_hub_bolt_${i + 1}`, hubBoltGeo, matSheave);
        hBolt.position.set(Math.cos(ang) * (L.rHub * 0.68), Math.sin(ang) * (L.rHub * 0.68), halfW * 1.04);
        rotorPivot.add(hBolt);
    }
    spokeGeo.dispose();
    hubBoltGeo.dispose();

    const axleLen = (L.frontZ - L.rearZ) + 0.19 * S;
    const axleMidZ = (L.frontZ + L.rearZ) * 0.5;
    const axleGeo = makeLatheProfile([
        [0, -axleLen * 0.5],
        [L.rAxle, -axleLen * 0.5],
        [L.rAxle, axleLen * 0.5],
        [0, axleLen * 0.5]
    ], 16);
    axleGeo.rotateX(Math.PI * 0.5);
    const axleShaft = markNamedPart(makeMesh('pulley_axle_shaft', axleGeo, matSteel));
    axleShaft.position.set(0, 0, axleMidZ);
    rotorPivot.add(axleShaft);
    axleGeo.dispose();

    const endCapGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rAxle * 1.18, -0.022 * S], [L.rAxle * 1.18, 0.014 * S],
        [L.rAxle * 0.80, 0.028 * S], [0, 0.028 * S]
    ], 6);
    endCapGeo.rotateX(Math.PI * 0.5);
    const capFront = makeMesh('pulley_axle_cap_f', endCapGeo, matSheave);
    capFront.position.set(0, 0, L.frontZ + 0.088 * S);
    const capRear = makeMesh('pulley_axle_cap_b', endCapGeo, matSheave);
    capRear.position.set(0, 0, L.rearZ - 0.105 * S);
    rotorPivot.add(capFront, capRear);
    endCapGeo.dispose();

    // ---- 4. Hero Asymmetric Telemetry: Load Tension Gauge, Status Beacon & Nameplate ----
    const gaugeArm = makeStrutBetween(
        'pulley_gauge_arm',
        [-L.rearW * 0.36, L.gaugeY, L.rearZ],
        [L.gaugeX, L.gaugeY, L.rearZ + 0.04 * S],
        0.026 * S,
        matFrame,
        { embed: 0.02 * S, parent: animGroup }
    );
    void gaugeArm;

    const gaugeHouseGeo = makeLatheProfile([
        [0, -0.042 * S], [L.rGauge * 0.92, -0.042 * S], [L.rGauge, -0.025 * S],
        [L.rGauge, 0.036 * S], [L.rGauge * 0.88, 0.042 * S], [0, 0.042 * S]
    ], 20);
    gaugeHouseGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('pulley_gauge_housing', gaugeHouseGeo, matFrame));
    gaugeHousing.position.set(L.gaugeX, L.gaugeY, L.rearZ + 0.055 * S);
    animGroup.add(gaugeHousing);
    gaugeHouseGeo.dispose();

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.94, 0.012 * S, 8, 20);
    const gaugeRim = makeMesh('pulley_gauge_rim', gaugeRimGeo, matSheave);
    gaugeRim.position.set(L.gaugeX, L.gaugeY, L.rearZ + 0.098 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_pulley_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kN', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('pulley_gauge_dial', gaugeHousing, matGaugeDecal, [L.rGauge * 1.56, L.rGauge * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const matPlateDecal = makeCanvasDecal('mat_pulley_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E09F2D';
        for (let i = -2; i < 16; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 + 6, 26);
            ctx2d.lineTo(i * 44 - 16, 26);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HOIST SHEAVE 5T', w * 0.5, h * 0.74, w * 0.88);
    }, { width: 512, height: 128 });
    mountSurfaceDecal('pulley_nameplate_decal', baseSlab, matPlateDecal, [0.46 * S, 0.11 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const beaconBase = makeMesh(
        'pulley_beacon_base',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0.052 * S, 0.054 * S], [0, 0.054 * S]], 10),
        matFrame
    );
    beaconBase.position.set(0.11 * S, L.rearTopY - 0.01 * S, L.rearZ);
    const beaconDome = markNamedPart(makeMesh('pulley_status_beacon', new THREE.SphereGeometry(0.056 * S, 10, 8), matGlow, false));
    beaconDome.position.set(0.11 * S, L.rearTopY + 0.052 * S, L.rearZ);
    animGroup.add(beaconBase, beaconDome);

    // ---- 5. Structure Knob A: Overhead Rope Keeper Guard, Fairlead Rollers & Hoist Cable ----
    if (hasRopeGuard) {
        const guardR = L.rWheel + 0.062 * S;
        const guardPts = [];
        for (let i = 0; i <= 12; i++) {
            const ang = -Math.PI * 0.36 + (i / 12) * Math.PI * 0.72;
            guardPts.push([Math.sin(ang) * guardR, L.axleY + Math.cos(ang) * guardR, 0]);
        }
        const guardArch = markNamedPart(makeMesh(
            'pulley_rope_guard_arch',
            makeTaperedTube(guardPts, 0.026 * S, 18, 8, { profile: 'rect', aspect: 1.5, capEnds: true }),
            matGuard
        ));
        animGroup.add(guardArch);

        for (const sx of [-1, 1]) {
            const endAng = sx * Math.PI * 0.36;
            const archEnd = [Math.sin(endAng) * guardR, L.axleY + Math.cos(endAng) * guardR, 0];
            makeStrutBetween(
                `pulley_guard_strut_${sx > 0 ? 'l' : 'r'}`,
                archEnd,
                [sx * 0.16 * S, L.rearTopY - 0.04 * S, L.rearZ + 0.02 * S],
                0.018 * S,
                matFrame,
                { embed: 0.018 * S, parent: animGroup }
            );

            const fairBracket = makeMesh(
                `pulley_fairlead_bracket_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.11 * S, 0.16 * S, 0.18 * S, 0.014 * S, 1, 2.5),
                matFrame
            );
            fairBracket.position.set(sx * L.fairleadX, L.deckY + 0.07 * S, 0);
            animGroup.add(fairBracket);

            const rollerGeo = makeLatheProfile([
                [0, -0.055 * S], [L.rRoller, -0.055 * S], [L.rRoller * 0.74, -0.022 * S],
                [L.rRoller * 0.74, 0.022 * S], [L.rRoller, 0.055 * S], [0, 0.055 * S]
            ], 12);
            rollerGeo.rotateX(Math.PI * 0.5);
            const roller = makeMesh(`pulley_guide_roller_${sx > 0 ? 'l' : 'r'}`, rollerGeo, matSheave);
            roller.position.set(sx * L.fairleadX, L.deckY + 0.145 * S, 0);
            animGroup.add(roller);
            rollerGeo.dispose();
        }

        const cableR = L.rGroove + L.rCable + 0.008 * S;
        const cablePts = [
            [-L.fairleadX + 0.01 * S, L.deckY + 0.05 * S, 0],
            [-L.fairleadX + 0.02 * S, L.deckY + 0.22 * S, 0]
        ];
        for (let i = 0; i <= 14; i++) {
            const ang = Math.PI - (i / 14) * Math.PI;
            cablePts.push([Math.cos(ang) * cableR, L.axleY + Math.sin(ang) * cableR, 0]);
        }
        cablePts.push(
            [L.fairleadX - 0.02 * S, L.deckY + 0.22 * S, 0],
            [L.fairleadX - 0.01 * S, L.deckY + 0.05 * S, 0]
        );
        const hoistCable = markNamedPart(makeMesh(
            'pulley_hoist_cable',
            makeTaperedTube(cablePts, L.rCable, 32, 8, { capEnds: true }),
            matCable
        ));
        animGroup.add(hoistCable);
    }

    // ---- 6. Structure Knob B: Articulated Ratchet Brake Lever (`brake_pivot`) ----
    if (hasBrakeLever) {
        const brakeBox = markNamedPart(makeMesh(
            'pulley_brake_housing',
            makeRoundedBox(0.14 * S, 0.18 * S, 0.15 * S, 0.016 * S, 1, 2.5),
            matFrame
        ));
        brakeBox.position.set(L.brakeX - 0.05 * S, L.brakeY, L.rearZ);
        animGroup.add(brakeBox);

        const brakePivot = markNamedPart(mountPivotAtLocal('brake_pivot', animGroup, [L.brakeX + 0.01 * S, L.brakeY, L.rearZ], {
            role: 'brake_lever',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-35, 25] }
        }));
        const brakeOffset = makeOffsetGroup(brakePivot, 'brake_offset', { rot: [-0.24, 0, 0] });

        const brakeCollarGeo = makeLatheProfile([[0, -0.025 * S], [0.048 * S, -0.025 * S], [0.048 * S, 0.025 * S], [0, 0.025 * S]], 12);
        brakeCollarGeo.rotateZ(Math.PI * 0.5);
        brakeOffset.add(makeMesh('pulley_brake_collar', brakeCollarGeo, matSheave));
        brakeCollarGeo.dispose();

        const leverRod = makeMesh(
            'pulley_brake_rod',
            makeRoundedBox(0.024 * S, 0.36 * S, 0.028 * S, 0.006 * S, 1, 2.5),
            matSteel
        );
        leverRod.position.set(0.022 * S, 0.18 * S, 0);
        brakeOffset.add(leverRod);

        const handleGrip = makeMesh(
            'pulley_brake_handle',
            makeLatheProfile([
                [0, 0], [0.024 * S, 0], [0.032 * S, 0.02 * S],
                [0.032 * S, 0.11 * S], [0.022 * S, 0.13 * S], [0, 0.13 * S]
            ], 12),
            matGuard
        );
        handleGrip.position.set(0.022 * S, 0.33 * S, 0);
        brakeOffset.add(handleGrip);
    }

    // ---- 7. Standard Ports & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.portX, L.axleY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.axleY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_pulley_assembly', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_pulley_wheel', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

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