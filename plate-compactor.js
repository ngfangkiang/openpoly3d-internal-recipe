// Asset: plate_compactor | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Walk-behind vibratory plate compactor with eccentric rotor, OHV engine, roll cage, optional water tank & transport wheels.

export const meta = {
    id: 'plate_compactor',
    name: 'Plate Compactor',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'construction_equipment', 'pipe_ports'],
    sceneTags: ['plate_compactor', 'construction', 'compactor', 'machinery', 'vibratory', 'roadwork'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'safety_orange', 'fleet_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plateWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.72, step: 0.04 },
        hasWaterTank: { type: 'boolean', group: 'structure', default: true },
        hasTransportWheels: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Standard Asphalt Compactor',
            values: { colorway: 'hazard_yellow', accentColor: '', plateWidth: 0.56, hasWaterTank: true, hasTransportWheels: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Trench Unit',
            values: { colorway: 'safety_orange', accentColor: '', plateWidth: 0.44, hasWaterTank: false, hasTransportWheels: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Heavy Highway Compactor',
            values: { colorway: 'fleet_red', accentColor: '', plateWidth: 0.72, hasWaterTank: true, hasTransportWheels: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Roadwork Active',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', plateWidth: 0.60, hasWaterTank: true, hasTransportWheels: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Dry Soil Roller Kit',
            values: { colorway: 'safety_orange', accentColor: '#FF9E2C', plateWidth: 0.52, hasWaterTank: false, hasTransportWheels: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['concrete_mixer', 'jackhammer_cart', 'road_roller_compact', 'portable_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'safety_orange', 'fleet_red'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plateWidthRaw = clamp(options.plateWidth, 0.44, 0.72, 0.56);
    const hasWaterTank = options.hasWaterTank !== undefined ? Boolean(options.hasWaterTank) : true;
    const hasTransportWheels = options.hasTransportWheels !== undefined ? Boolean(options.hasTransportWheels) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, plateWidth: plateWidthRaw, hasWaterTank, hasTransportWheels, nightMode, scale: S });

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
        hazard_yellow: { paint: '#E8A825', accentPaint: '#2B303A', steel: '#3E4550', rotor: '#D4A24C', tank: '#DCE4EC', glow: '#FF9E2C' },
        safety_orange: { paint: '#E25B26', accentPaint: '#252A32', steel: '#444B56', rotor: '#C8D2DC', tank: '#E6ECEF', glow: '#FF9E2C' },
        fleet_red: { paint: '#C93B4B', accentPaint: '#262B34', steel: '#3A414A', rotor: '#D4A24C', tank: '#E2E8EE', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plateW = plateWidthRaw * S;
    const plateThick = 0.056 * S;
    const deckW = plateW * 0.86;
    const deckY = plateThick + 0.088 * S;
    const engineBaseY = deckY + 0.032 * S;
    const exciterY = plateThick + 0.088 * S;
    const exciterZ = 0.17 * S;
    const cageTopY = engineBaseY + 0.40 * S;
    const handleHalfW = Math.min(plateW * 0.44, 0.27 * S);

    const L = strictLayout({
        S,
        plateW,
        plateThick,
        deckW,
        deckY,
        engineBaseY,
        exciterY,
        exciterZ,
        rExciter: 0.082 * S,
        rPulley: 0.072 * S,
        cageTopY,
        handlePivotY: deckY + 0.022 * S,
        handlePivotZ: -0.255 * S,
        handleHalfW,
        rWheel: 0.086 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matPaint = makeMat('mat_comp_paint', 'primary_surface', {
        color: pal.paint, roughness: 0.34, metalness: 0.14, hdrMetalness: 0.30, microKind: 'panel_lines'
    });
    const matDarkTrim = makeMat('mat_comp_dark_trim', 'secondary_trim', {
        color: pal.accentPaint, roughness: 0.48, metalness: 0.24, hdrMetalness: 0.45, microKind: 'panel_lines'
    });
    const matPlate = makeMat('mat_comp_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.44, metalness: 0.54, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matChrome = makeMat('mat_comp_chrome', 'metal_hardware', {
        color: '#C6D0DA', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_comp_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_comp_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_comp_rubber', 'secondary_trim', {
        color: '#25282E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTank = makeMat('mat_comp_tank', 'secondary_trim', {
        color: pal.tank, roughness: 0.54, metalness: 0.04
    });
    const matGlow = makeMat('mat_comp_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_comp_paint) matByName.mat_comp_paint.color.set(p.paint);
        if (matByName.mat_comp_dark_trim) matByName.mat_comp_dark_trim.color.set(p.accentPaint);
        if (matByName.mat_comp_steel) matByName.mat_comp_steel.color.set(p.steel);
        if (matByName.mat_comp_rotor) matByName.mat_comp_rotor.color.set(p.rotor);
        if (matByName.mat_comp_tank) matByName.mat_comp_tank.color.set(p.tank);
        if (matByName.mat_comp_beacon) {
            matByName.mat_comp_beacon.color.set(g);
            setDayEmissive(matByName.mat_comp_beacon, g, 0.28);
            setNightEmissive(matByName.mat_comp_beacon, g, 1.55);
        }
    });

    // 1. Heavy Steel Vibratory Base Plate (upturned front & rear ski lips)
    const platePts = [
        [-0.31 * S, 0],
        [0.24 * S, 0],
        [0.32 * S, 0.032 * S],
        [0.38 * S, 0.105 * S],
        [0.345 * S, 0.132 * S],
        [0.255 * S, 0.068 * S],
        [0.21 * S, L.plateThick],
        [-0.265 * S, L.plateThick],
        [-0.335 * S, 0.098 * S],
        [-0.362 * S, 0.072 * S]
    ];
    const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateW - 0.018 * S, 0.008 * S, {
        axis: 'x', bevelSegments: 2, cornerRadius: 0.006 * S
    }));
    const basePlate = markNamedPart(makeMesh('compactor_base_plate', plateGeo, matPlate));
    animGroup.add(basePlate);
    plateGeo.dispose();

    // Side structural stiffener ribs along plate edges
    const sideRibGeo = makeRoundedBox(0.026 * S, 0.052 * S, 0.46 * S, 0.006 * S, 2, L.smoothness);
    for (const sgn of [-1, 1]) {
        const rib = makeMesh(`compactor_side_rib_${sgn > 0 ? 'l' : 'r'}`, sideRibGeo, matPaint);
        rib.position.set(sgn * (L.plateW * 0.5 - 0.026 * S), L.plateThick + 0.018 * S, -0.02 * S);
        animGroup.add(rib);
    }
    sideRibGeo.dispose();

    // 2. Front Exciter Housing & Concentric Rotary Mechanism (rotor_pivot)
    const exciterSaddleGeo = makeRoundedBox(L.plateW * 0.56, 0.085 * S, 0.13 * S, 0.012 * S, 2, L.smoothness);
    const exciterSaddle = makeMesh('compactor_exciter_saddle', exciterSaddleGeo, matPlate);
    exciterSaddle.position.set(0, L.plateThick + 0.032 * S, L.exciterZ);
    animGroup.add(exciterSaddle);
    exciterSaddleGeo.dispose();

    const exciterHalfX = L.plateW * 0.30;
    const exciterGeo = makeLatheProfile([
        [0, -exciterHalfX],
        [L.rExciter * 0.88, -exciterHalfX],
        [L.rExciter, -exciterHalfX + 0.016 * S],
        [L.rExciter, exciterHalfX - 0.016 * S],
        [L.rExciter * 0.88, exciterHalfX],
        [0, exciterHalfX]
    ], lodSeg(18, 12));
    exciterGeo.rotateZ(-Math.PI * 0.5);
    const exciterHousing = markNamedPart(makeMesh('compactor_exciter_housing', bakeConvexEdgeHighlight(exciterGeo), matPlate));
    exciterHousing.position.set(0, L.exciterY, L.exciterZ);
    animGroup.add(exciterHousing);
    exciterGeo.dispose();

    const flangeGeo = makeRoundedBox(0.032 * S, 0.026 * S, 0.20 * S, 0.006 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.024 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const fx = sgn * (exciterHalfX - 0.024 * S);
        const flg = makeMesh(`compactor_exciter_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matDarkTrim);
        flg.position.set(fx, L.plateThick + 0.008 * S, L.exciterZ);
        animGroup.add(flg);
        for (const sz of [-1, 1]) {
            const b = makeMesh(`compactor_exciter_bolt_${sgn > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            b.position.set(fx, L.plateThick + 0.024 * S, L.exciterZ + sz * 0.072 * S);
            animGroup.add(b);
        }
    }
    flangeGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.exciterY, L.exciterZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 45, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const shaftHalfX = L.plateW * 0.365;
    const shaftGeo = makeLatheProfile([
        [0, -shaftHalfX],
        [0.026 * S, -shaftHalfX],
        [0.026 * S, shaftHalfX],
        [0, shaftHalfX]
    ], lodSeg(12, 8));
    shaftGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(makeMesh('compactor_rotor_shaft', shaftGeo, matRotor));
    shaftGeo.dispose();

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rPulley, L.rPulley * 0.78, 0.48), 0.032 * S, 0.005 * S, {
        axis: 'x', bevelSegments: 1
    }));
    const pulleyL = markNamedPart(makeMesh('compactor_rotor_pulley_l', cogGeo, matRotor));
    pulleyL.position.set(L.plateW * 0.34, 0, 0);
    const pulleyR = makeMesh('compactor_rotor_pulley_r', cogGeo, matRotor);
    pulleyR.position.set(-L.plateW * 0.34, 0, 0);
    rotorPivot.add(pulleyL, pulleyR);
    cogGeo.dispose();

    const hubCapGeo = makeLatheProfile([
        [0, -0.022 * S], [0.036 * S, -0.022 * S], [0.036 * S, 0.022 * S], [0, 0.022 * S]
    ], lodSeg(12, 8));
    hubCapGeo.rotateZ(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`compactor_rotor_cap_${sgn > 0 ? 'l' : 'r'}`, hubCapGeo, matPlate);
        cap.position.set(sgn * (L.plateW * 0.348), 0, 0);
        rotorPivot.add(cap);
    }
    hubCapGeo.dispose();

    // 3. Vibration-Isolated Engine Deck & 4 Rubber Shock Mounts
    const shockH = (L.deckY - L.plateThick) + 0.018 * S;
    const shockGeo = makeLatheProfile([
        [0, -shockH * 0.5],
        [0.036 * S, -shockH * 0.5],
        [0.032 * S, -shockH * 0.25],
        [0.027 * S, 0],
        [0.032 * S, shockH * 0.25],
        [0.036 * S, shockH * 0.5],
        [0, shockH * 0.5]
    ], lodSeg(12, 8));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const sm = makeMesh(`compactor_shock_mount_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, shockGeo, matRubber);
            sm.position.set(sx * (L.deckW * 0.40), L.plateThick + (L.deckY - L.plateThick) * 0.5, -0.095 * S + sz * 0.13 * S);
            animGroup.add(sm);
        }
    }
    shockGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, 0.034 * S, 0.36 * S, 0.008 * S, 2, L.smoothness));
    const engineDeck = markNamedPart(makeMesh('compactor_engine_deck', deckGeo, matPaint));
    engineDeck.position.set(0, L.deckY + 0.016 * S, -0.095 * S);
    animGroup.add(engineDeck);
    deckGeo.dispose();

    // 4. 4-Stroke OHV Engine Assembly
    const engBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, 0.22 * S, 0.022 * S, 2, L.smoothness));
    const engBlock = markNamedPart(makeMesh('compactor_engine_block', engBlockGeo, matPlate));
    engBlock.position.set(0, L.engineBaseY + 0.096 * S, -0.085 * S);
    animGroup.add(engBlock);
    engBlockGeo.dispose();

    const finGeo = makeRoundedBox(0.258 * S, 0.016 * S, 0.16 * S, 0.004 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`compactor_cooling_fin_${f + 1}`, finGeo, matDarkTrim);
        fin.position.set(0, L.engineBaseY + 0.068 * S + f * 0.032 * S, -0.105 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Fuel Tank + Chrome Filler Cap (asymmetric top-right)
    const fuelTankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.105 * S, 0.185 * S, 0.026 * S, 2, L.smoothness));
    const fuelTank = markNamedPart(makeMesh('compactor_fuel_tank', fuelTankGeo, matPaint));
    fuelTank.position.set(-0.048 * S, L.engineBaseY + 0.242 * S, -0.092 * S);
    animGroup.add(fuelTank);
    fuelTankGeo.dispose();

    const fuelCapGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.014 * S], [0.032 * S, 0.018 * S], [0.032 * S, 0.030 * S], [0.026 * S, 0.034 * S], [0, 0.034 * S]
    ], lodSeg(14, 10));
    const fuelCap = makeMesh('compactor_fuel_cap', fuelCapGeo, matChrome);
    fuelCap.position.set(-0.048 * S, L.engineBaseY + 0.290 * S, -0.092 * S);
    animGroup.add(fuelCap);
    fuelCapGeo.dispose();

    // Air Filter Box + Wing-Nut Knob (asymmetric top-left)
    const airBoxGeo = makeRoundedBox(0.105 * S, 0.088 * S, 0.145 * S, 0.016 * S, 2, L.smoothness);
    const airBox = markNamedPart(makeMesh('compactor_air_filter', airBoxGeo, matDarkTrim));
    airBox.position.set(0.084 * S, L.engineBaseY + 0.228 * S, -0.098 * S);
    animGroup.add(airBox);
    airBoxGeo.dispose();

    const airKnob = makeMesh('compactor_air_knob', boltGeo, matBrass);
    airKnob.position.set(0.084 * S, L.engineBaseY + 0.278 * S, -0.098 * S);
    animGroup.add(airKnob);
    boltGeo.dispose();

    // Exhaust Muffler + Heat Shield + Tailpipe (rear-right asymmetry)
    const mufflerGeo = makeRoundedBox(0.085 * S, 0.10 * S, 0.12 * S, 0.016 * S, 2, L.smoothness);
    const muffler = markNamedPart(makeMesh('compactor_muffler', mufflerGeo, matDarkTrim));
    muffler.position.set(-0.145 * S, L.engineBaseY + 0.145 * S, -0.145 * S);
    animGroup.add(muffler);
    mufflerGeo.dispose();

    const shieldGeo = makeRecessedPanel(0.024 * S, 0.082 * S, 0.10 * S, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '-x' });
    const heatShield = makeMesh('compactor_heat_shield', shieldGeo, matChrome);
    heatShield.position.set(-0.192 * S, L.engineBaseY + 0.145 * S, -0.145 * S);
    animGroup.add(heatShield);
    shieldGeo.dispose();

    const pipeGeo = makeTaperedTube([
        [-0.145 * S, L.engineBaseY + 0.175 * S, -0.195 * S],
        [-0.165 * S, L.engineBaseY + 0.195 * S, -0.245 * S],
        [-0.185 * S, L.engineBaseY + 0.205 * S, -0.268 * S]
    ], [0.018 * S, 0.016 * S, 0.016 * S], 8, 8);
    animGroup.add(makeMesh('compactor_exhaust_pipe', pipeGeo, matPlate));
    pipeGeo.dispose();

    // Recoil Pull-Starter Shroud & T-Handle (+X side of engine)
    const rRecoil = 0.086 * S;
    const recoilGeo = makeLatheProfile([
        [0, 0], [rRecoil, 0], [rRecoil, 0.032 * S], [rRecoil * 0.88, 0.048 * S], [0, 0.048 * S]
    ], lodSeg(18, 12));
    recoilGeo.rotateZ(-Math.PI * 0.5);
    const recoilShroud = markNamedPart(makeMesh('compactor_recoil_shroud', recoilGeo, matPaint));
    recoilShroud.position.set(0.112 * S, L.engineBaseY + 0.102 * S, -0.052 * S);
    animGroup.add(recoilShroud);
    recoilGeo.dispose();

    const pullGripGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.072 * S, 0.008 * S, 1, 2.5);
    const pullGrip = makeMesh('compactor_pull_handle', pullGripGeo, matRubber);
    pullGrip.position.set(0.168 * S, L.engineBaseY + 0.162 * S, -0.018 * S);
    pullGrip.rotation.x = 0.35;
    animGroup.add(pullGrip);
    pullGripGeo.dispose();

    const matRecoilBadge = makeCanvasDecal('mat_comp_recoil_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222B';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8A825';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OHV', w * 0.5, h * 0.42, w * 0.65);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('6.5 HP', w * 0.5, h * 0.66, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true });
    mountSurfaceDecal('compactor_recoil_decal', recoilShroud, matRecoilBadge, [rRecoil * 1.48, rRecoil * 1.48], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Sculpted V-Belt Guard Housing (-X side linking engine to exciter pulley)
    const beltGuardX = -(L.plateW * 0.38 + 0.022 * S);
    const guardPts = [
        [L.exciterZ + 0.088 * S, L.exciterY - 0.045 * S],
        [L.exciterZ + 0.088 * S, L.exciterY + 0.068 * S],
        [-0.04 * S, L.engineBaseY + 0.168 * S],
        [-0.145 * S, L.engineBaseY + 0.148 * S],
        [-0.145 * S, L.engineBaseY + 0.022 * S],
        [L.exciterZ - 0.045 * S, L.exciterY - 0.078 * S]
    ];
    const beltGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.054 * S, 0.008 * S, {
        axis: 'x', bevelSegments: 2, cornerRadius: 0.018 * S
    }));
    const beltGuard = markNamedPart(makeMesh('compactor_belt_guard', beltGuardGeo, matPaint));
    beltGuard.position.set(beltGuardX, 0, 0);
    animGroup.add(beltGuard);
    beltGuardGeo.dispose();

    const matHazard = makeCanvasDecal('mat_comp_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8A825';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, h);
            ctx2d.lineTo(i * 64 + 34, h);
            ctx2d.lineTo(i * 64 + 74, 0);
            ctx2d.lineTo(i * 64 + 40, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(w * 0.14, h * 0.24, w * 0.72, h * 0.52);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('V-BELT GUARD', w * 0.5, h * 0.5, w * 0.66);
    }, { width: 384, height: 128 });
    mountSurfaceDecal('compactor_hazard_decal', beltGuard, matHazard, [0.22 * S, 0.072 * S], {
        face: '-x', offsetUV: [0.02 * S, 0.01 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 6. Protective Tubular Roll-Cage & Central Lifting Bail
    const cageX = L.deckW * 0.43;
    const rTube = 0.018 * S;
    for (const sgn of [-1, 1]) {
        const archPts = [
            [sgn * cageX, L.deckY + 0.015 * S, -0.23 * S],
            [sgn * cageX, L.cageTopY - 0.06 * S, -0.21 * S],
            [sgn * (cageX * 0.88), L.cageTopY, -0.12 * S],
            [sgn * (cageX * 0.88), L.cageTopY, 0.10 * S],
            [sgn * cageX, L.cageTopY - 0.05 * S, 0.16 * S],
            [sgn * cageX, L.deckY + 0.015 * S, 0.065 * S]
        ];
        const archGeo = makeTaperedTube(archPts, rTube, 18, 8);
        animGroup.add(markNamedPart(makeMesh(`compactor_cage_arch_${sgn > 0 ? 'l' : 'r'}`, archGeo, matDarkTrim)));
        archGeo.dispose();
    }

    const frontCrossGeo = makeTaperedTube([
        [-cageX * 0.88, L.cageTopY, 0.10 * S],
        [0, L.cageTopY, 0.12 * S],
        [cageX * 0.88, L.cageTopY, 0.10 * S]
    ], rTube, 8, 8);
    animGroup.add(makeMesh('compactor_cage_front_bar', frontCrossGeo, matDarkTrim));
    frontCrossGeo.dispose();

    const rearCrossGeo = makeTaperedTube([
        [-cageX * 0.88, L.cageTopY, -0.12 * S],
        [0, L.cageTopY, -0.12 * S],
        [cageX * 0.88, L.cageTopY, -0.12 * S]
    ], rTube, 8, 8);
    animGroup.add(makeMesh('compactor_cage_rear_bar', rearCrossGeo, matDarkTrim));
    rearCrossGeo.dispose();

    const liftBarGeo = makeTaperedTube([
        [0, L.cageTopY, -0.12 * S],
        [0, L.cageTopY + 0.028 * S, -0.01 * S],
        [0, L.cageTopY, 0.12 * S]
    ], rTube * 1.05, 8, 8);
    animGroup.add(makeMesh('compactor_cage_top_bar', liftBarGeo, matDarkTrim));
    liftBarGeo.dispose();

    const hookGeo = new THREE.TorusGeometry(0.036 * S, 0.010 * S, 8, 16);
    const liftHook = markNamedPart(makeMesh('compactor_lifting_hook', hookGeo, matChrome));
    liftHook.position.set(0, L.cageTopY + 0.056 * S, -0.01 * S);
    animGroup.add(liftHook);
    hookGeo.dispose();

    // Front Work-Light / Status Beacon on Roll Cage
    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.018 * S], [0.024 * S, 0.028 * S], [0, 0.028 * S]
    ], 10);
    const beaconBase = makeMesh('compactor_beacon_base', beaconBaseGeo, matDarkTrim);
    beaconBase.position.set(0, L.cageTopY + 0.012 * S, 0.115 * S);
    const workBeacon = markNamedPart(makeMesh('compactor_work_beacon', new THREE.SphereGeometry(0.026 * S, 10, 8), matGlow, false));
    workBeacon.position.set(0, L.cageTopY + 0.044 * S, 0.115 * S);
    animGroup.add(beaconBase, workBeacon);
    beaconBaseGeo.dispose();

    // 7. Optional Structure Knob 1: Front Water Tank & Sprinkler Bar
    if (hasWaterTank) {
        const tankY = L.exciterY + 0.19 * S;
        const tankZ = 0.165 * S;
        const tankW = L.deckW * 0.84;

        for (const sgn of [-1, 1]) {
            animGroup.add(makeStrutBetween(
                `compactor_tank_cradle_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (cageX * 0.92), L.deckY + 0.14 * S, 0.105 * S],
                [sgn * (tankW * 0.42), tankY - 0.05 * S, tankZ],
                0.013 * S, matDarkTrim
            ));
        }

        const tankGeo = bakeConvexEdgeHighlight(makeRoundedBox(tankW, 0.145 * S, 0.14 * S, 0.028 * S, 2, L.smoothness));
        const waterTank = markNamedPart(makeMesh('compactor_water_tank', tankGeo, matTank));
        waterTank.position.set(0, tankY, tankZ);
        animGroup.add(waterTank);
        tankGeo.dispose();

        const waterCapGeo = makeLatheProfile([
            [0, 0], [0.030 * S, 0], [0.032 * S, 0.026 * S], [0.026 * S, 0.030 * S], [0, 0.030 * S]
        ], 12);
        const waterCap = makeMesh('compactor_water_cap', waterCapGeo, matRubber);
        waterCap.position.set(0.06 * S, tankY + 0.068 * S, tankZ);
        animGroup.add(waterCap);
        waterCapGeo.dispose();

        const valveGeo = makeRoundedBox(0.034 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.5);
        const waterValve = makeMesh('compactor_water_valve', valveGeo, matBrass);
        waterValve.position.set(tankW * 0.48, tankY - 0.042 * S, tankZ);
        animGroup.add(waterValve);
        valveGeo.dispose();

        const sprinklerGeo = makeTaperedTube([
            [-L.plateW * 0.44, L.plateThick + 0.068 * S, 0.305 * S],
            [0, L.plateThick + 0.068 * S, 0.312 * S],
            [L.plateW * 0.44, L.plateThick + 0.068 * S, 0.305 * S]
        ], 0.011 * S, 10, 8);
        animGroup.add(markNamedPart(makeMesh('compactor_sprinkler_bar', sprinklerGeo, matBrass)));
        sprinklerGeo.dispose();

        const hoseGeo = makeTaperedTube([
            [tankW * 0.46, tankY - 0.042 * S, tankZ + 0.01 * S],
            [tankW * 0.46, tankY - 0.11 * S, 0.25 * S],
            [L.plateW * 0.36, L.plateThick + 0.072 * S, 0.305 * S]
        ], 0.008 * S, 10, 6);
        animGroup.add(makeMesh('compactor_water_hose', hoseGeo, matRubber));
        hoseGeo.dispose();

        const matWaterGauge = makeCanvasDecal('mat_comp_water_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1E2A38';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#3DA9FC';
            ctx2d.fillRect(w * 0.10, h * 0.36, w * 0.80, h * 0.54);
            ctx2d.strokeStyle = '#FFFFFF';
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('H2O MAX', w * 0.5, h * 0.22, w * 0.78);
        }, { width: 256, height: 128 });
        mountSurfaceDecal('compactor_water_decal', waterTank, matWaterGauge, [0.16 * S, 0.076 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 8. Optional Structure Knob 2: Rear Fold-Down Transport Wheel Kit
    if (hasTransportWheels) {
        const wheelZ = -0.355 * S;
        const wheelY = L.rWheel + 0.020 * S;
        const wheelX = L.plateW * 0.44;

        for (const sgn of [-1, 1]) {
            animGroup.add(makeStrutBetween(
                `compactor_wheel_arm_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (L.deckW * 0.42), L.deckY + 0.008 * S, -0.24 * S],
                [sgn * (wheelX - 0.025 * S), wheelY, wheelZ],
                0.014 * S, matDarkTrim
            ));
        }

        const axleGeo = makeLatheProfile([
            [0, -wheelX], [0.013 * S, -wheelX], [0.013 * S, wheelX], [0, wheelX]
        ], 10);
        axleGeo.rotateZ(-Math.PI * 0.5);
        const wheelAxle = makeMesh('compactor_wheel_axle', axleGeo, matChrome);
        wheelAxle.position.set(0, wheelY, wheelZ);
        animGroup.add(wheelAxle);
        axleGeo.dispose();

        const tireGeo = makeLatheProfile([
            [0, -0.024 * S],
            [L.rWheel * 0.88, -0.024 * S],
            [L.rWheel, -0.014 * S],
            [L.rWheel, 0.014 * S],
            [L.rWheel * 0.88, 0.024 * S],
            [0, 0.024 * S]
        ], lodSeg(16, 12));
        tireGeo.rotateZ(-Math.PI * 0.5);

        const rimGeo = makeLatheProfile([
            [0, -0.027 * S], [L.rWheel * 0.52, -0.027 * S], [L.rWheel * 0.52, 0.027 * S], [0, 0.027 * S]
        ], 12);
        rimGeo.rotateZ(-Math.PI * 0.5);

        for (const sgn of [-1, 1]) {
            const wTire = markNamedPart(makeMesh(`compactor_wheel_${sgn > 0 ? 'l' : 'r'}`, tireGeo, matRubber));
            wTire.position.set(sgn * wheelX, wheelY, wheelZ);
            const wRim = makeMesh(`compactor_wheel_rim_${sgn > 0 ? 'l' : 'r'}`, rimGeo, matPaint);
            wRim.position.set(sgn * wheelX, wheelY, wheelZ);
            animGroup.add(wTire, wRim);
        }
        tireGeo.dispose();
        rimGeo.dispose();
    }

    // 9. Articulated Operator Handle Assembly (handle_pivot)
    const bracketGeo = makeRoundedBox(0.036 * S, 0.056 * S, 0.065 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const brk = makeMesh(`compactor_handle_bracket_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matRubber);
        brk.position.set(sgn * (L.deckW * 0.36), L.handlePivotY, L.handlePivotZ);
        animGroup.add(brk);
    }
    bracketGeo.dispose();

    const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.handlePivotY, L.handlePivotZ], {
        role: 'handle_fold',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-95, 10] }
    }));

    const rHandle = 0.016 * S;
    const hTopY = 0.72 * S;
    const hTopZ = -0.58 * S;
    for (const sgn of [-1, 1]) {
        const railGeo = makeTaperedTube([
            [sgn * (L.deckW * 0.36), 0, 0],
            [sgn * (L.deckW * 0.34), 0.24 * S, -0.20 * S],
            [sgn * L.handleHalfW, 0.56 * S, -0.46 * S],
            [sgn * L.handleHalfW, hTopY, hTopZ]
        ], rHandle, 14, 8);
        handlePivot.add(markNamedPart(makeMesh(`compactor_handle_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matDarkTrim)));
        railGeo.dispose();
    }

    const topBarGeo = makeTaperedTube([
        [-L.handleHalfW, hTopY, hTopZ],
        [0, hTopY + 0.012 * S, hTopZ - 0.012 * S],
        [L.handleHalfW, hTopY, hTopZ]
    ], rHandle, 10, 8);
    handlePivot.add(makeMesh('compactor_handle_crossbar', topBarGeo, matDarkTrim));
    topBarGeo.dispose();

    const gripGeo = makeTaperedTube([
        [-L.handleHalfW * 0.76, hTopY + 0.005 * S, hTopZ - 0.005 * S],
        [0, hTopY + 0.012 * S, hTopZ - 0.012 * S],
        [L.handleHalfW * 0.76, hTopY + 0.005 * S, hTopZ - 0.005 * S]
    ], rHandle * 1.48, 10, 10);
    handlePivot.add(markNamedPart(makeMesh('compactor_handle_grip', gripGeo, matRubber)));
    gripGeo.dispose();

    // Mid-height handle cross-brace & operator control decal (back_34 detail)
    const braceGeo = makeRoundedBox(L.handleHalfW * 1.98, 0.092 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    const handleBrace = markNamedPart(makeMesh('compactor_handle_brace', braceGeo, matPaint));
    handleBrace.position.set(0, 0.44 * S, -0.36 * S);
    handleBrace.rotation.x = -0.68;
    handlePivot.add(handleBrace);
    braceGeo.dispose();

    const matCtrlDecal = makeCanvasDecal('mat_comp_ctrl_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C212A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8A825';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#E8A825';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('COMPACTOR C-90', w * 0.5, h * 0.36, w * 0.84);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('EAR PROTECTION REQUIRED', w * 0.5, h * 0.70, w * 0.84);
    }, { width: 384, height: 128 });
    mountSurfaceDecal('compactor_ctrl_decal', handleBrace, matCtrlDecal, [L.handleHalfW * 1.56, 0.068 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: handlePivot
    });

    // Right-hand Throttle Quadrant & Status LED
    const throttleBoxGeo = makeRoundedBox(0.044 * S, 0.056 * S, 0.052 * S, 0.008 * S, 1, 2.5);
    const throttleBox = makeMesh('compactor_throttle_box', throttleBoxGeo, matDarkTrim);
    throttleBox.position.set(-L.handleHalfW, hTopY - 0.08 * S, hTopZ + 0.065 * S);
    handlePivot.add(throttleBox);
    throttleBoxGeo.dispose();

    const leverGeo = makeRoundedBox(0.012 * S, 0.062 * S, 0.018 * S, 0.004 * S, 1, 2.5);
    const throttleLever = makeMesh('compactor_throttle_lever', leverGeo, matChrome);
    throttleLever.position.set(-L.handleHalfW - 0.024 * S, hTopY - 0.058 * S, hTopZ + 0.065 * S);
    throttleLever.rotation.x = -0.45;
    handlePivot.add(throttleLever);
    leverGeo.dispose();

    const statusLed = makeMesh('compactor_status_led', new THREE.SphereGeometry(0.011 * S, 8, 6), matGlow, false);
    statusLed.position.set(-L.handleHalfW, hTopY - 0.048 * S, hTopZ + 0.065 * S);
    handlePivot.add(statusLed);

    // 10. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.plateW * 0.42, L.engineBaseY + 0.12 * S, -0.05 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-L.plateW * 0.42, L.engineBaseY + 0.16 * S, -0.18 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlate, engineDeck, engBlock, exciterHousing], {
        name: 'col_compactor_body', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider(handlePivot, {
        name: 'col_compactor_handle', type: 'box', parentNode: handlePivot, layer: 'mechanism'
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