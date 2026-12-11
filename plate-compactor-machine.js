// Asset: plate_compactor_machine | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'plate_compactor_machine',
    name: 'Plate Compactor Machine',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['compactor', 'plate_compactor', 'construction', 'machinery', 'roadwork', 'industrial', 'vibratory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'construction_yellow', options: ['construction_yellow', 'safety_orange', 'industrial_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plateWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasWaterTank: { type: 'boolean', group: 'structure', default: true },
        hasTransportWheels: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Asphalt Pro Compactor', values: { colorway: 'construction_yellow', accentColor: '', plateWidth: 1.0, hasWaterTank: true, hasTransportWheels: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Trench Plate', values: { colorway: 'safety_orange', accentColor: '', plateWidth: 0.85, hasWaterTank: false, hasTransportWheels: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Wide-Plate Unit', values: { colorway: 'industrial_red', accentColor: '', plateWidth: 1.2, hasWaterTank: true, hasTransportWheels: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Roadwork Shift', values: { colorway: 'construction_yellow', accentColor: '#FF9E2C', plateWidth: 1.0, hasWaterTank: true, hasTransportWheels: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Soil Compactor + Dolly', values: { colorway: 'safety_orange', accentColor: '#00E5FF', plateWidth: 1.1, hasWaterTank: false, hasTransportWheels: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['concrete_mixer_machine', 'portable_site_generator', 'asphalt_floor_saw', 'trench_rammer_tamper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['construction_yellow', 'safety_orange', 'industrial_red'], 'construction_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plateWidth = clamp(options.plateWidth, 0.85, 1.2, 1.0);
    const hasWaterTank = options.hasWaterTank !== undefined ? Boolean(options.hasWaterTank) : true;
    const hasTransportWheels = options.hasTransportWheels !== undefined ? Boolean(options.hasTransportWheels) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, plateWidth, hasWaterTank, hasTransportWheels, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        construction_yellow: { primary: '#E5A924', trim: '#2E343D', iron: '#3E4652', tank: '#DDE3EA', glow: '#FF9E2C' },
        safety_orange: { primary: '#E26224', trim: '#292F38', iron: '#3B424D', tank: '#E6EAEF', glow: '#00E5FF' },
        industrial_red: { primary: '#C6383B', trim: '#262B33', iron: '#434B57', tank: '#DCE2E8', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.construction_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pW = 0.56 * plateWidth * S;
    const pL = 0.84 * S;
    const pThick = 0.048 * S;
    const mountH = 0.082 * S;
    const deckY = pThick + mountH;
    const deckThick = 0.042 * S;
    const deckTopY = deckY + deckThick;
    const exciterY = pThick + 0.092 * S;
    const exciterZ = 0.19 * S;
    const beltX = pW * 0.5 - 0.018 * S;
    const engY = deckTopY;
    const engZ = -0.05 * S;
    const driveY = engY + 0.125 * S;

    const L = strictLayout({
        S,
        plateW: pW,
        plateL: pL,
        plateHalfW: pW * 0.5,
        plateHalfL: pL * 0.5,
        plateThick: pThick,
        mountH,
        deckW: pW * 0.86,
        deckD: 0.44 * S,
        deckY,
        deckThick,
        deckTopY,
        exciterY,
        exciterZ,
        rExciter: 0.088 * S,
        rPulley: 0.068 * S,
        rDrivePulley: 0.054 * S,
        beltX,
        engY,
        engZ,
        driveY,
        cageTopY: deckTopY + 0.44 * S,
        handlePivotY: deckTopY + 0.035 * S,
        handlePivotZ: engZ - 0.21 * S,
        handleLen: 0.78 * S,
        handleHalfW: Math.min(0.24 * S, pW * 0.41),
        rTube: 0.017 * S,
        rWheel: 0.072 * S,
        rBeacon: 0.028 * S
    });

    const matPaint = makeMat('mat_comp_paint', 'primary_surface', {
        color: pal.primary, roughness: 0.34, metalness: 0.14, hdrMetalness: 0.32,
        clearcoat: 0.22, clearcoatRoughness: 0.35, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_comp_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.50, metalness: 0.28, hdrMetalness: 0.55, microKind: 'panel_lines'
    });
    const matCastIron = makeMat('mat_comp_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82, weathering: 'subtle'
    });
    const matMachined = makeMat('mat_comp_steel', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matPulley = makeMat('mat_comp_pulley', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_comp_rubber', 'secondary_trim', {
        color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTank = makeMat('mat_comp_tank', 'primary_surface', {
        color: pal.tank, roughness: 0.38, metalness: 0.02
    });
    const matGlow = makeMat('mat_comp_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.construction_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_comp_paint) matByName.mat_comp_paint.color.set(p.primary);
        if (matByName.mat_comp_trim) matByName.mat_comp_trim.color.set(p.trim);
        if (matByName.mat_comp_iron) matByName.mat_comp_iron.color.set(p.iron);
        if (matByName.mat_comp_tank) matByName.mat_comp_tank.color.set(p.tank);
        if (matByName.mat_comp_beacon) {
            matByName.mat_comp_beacon.color.set(g);
            setDayEmissive(matByName.mat_comp_beacon, g, 0.28);
            setNightEmissive(matByName.mat_comp_beacon, g, 1.60);
        }
    });

    // 1. Primary Massing: Heavy Cast-Iron Vibratory Base Plate (upturned ski profile along Z)
    const platePts = [
        [-L.plateHalfL * 0.72, 0],
        [L.plateHalfL * 0.72, 0],
        [L.plateHalfL * 0.90, 0.032 * S],
        [L.plateHalfL, 0.090 * S],
        [L.plateHalfL - 0.036 * S, 0.090 * S + L.plateThick],
        [L.plateHalfL * 0.84, L.plateThick + 0.024 * S],
        [L.plateHalfL * 0.68, L.plateThick],
        [-L.plateHalfL * 0.68, L.plateThick],
        [-L.plateHalfL * 0.85, L.plateThick + 0.020 * S],
        [-L.plateHalfL, 0.068 * S + L.plateThick],
        [-L.plateHalfL, 0.068 * S],
        [-L.plateHalfL * 0.88, 0.024 * S]
    ];
    const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateW, 0.012 * S, {
        axis: 'x', bevelSegments: 2, cornerRadius: 0.008 * S
    }));
    const basePlate = markNamedPart(makeMesh('compactor_base_plate', plateGeo, matCastIron));
    animGroup.add(basePlate);
    plateGeo.dispose();

    const ribGeo = makeRoundedBox(0.032 * S, 0.038 * S, L.plateL * 0.62, 0.007 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`base_side_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matCastIron);
        rib.position.set(sx * (L.plateHalfW - 0.034 * S), L.plateThick + 0.012 * S, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 2. Front Eccentric Exciter Housing & Spinning Pulleys (rotary_mechanism contract)
    const exciterLen = L.plateW * 0.72;
    const exciterGeo = makeLatheProfile([
        [0, -exciterLen * 0.5],
        [L.rExciter * 0.86, -exciterLen * 0.5],
        [L.rExciter, -exciterLen * 0.42],
        [L.rExciter, exciterLen * 0.42],
        [L.rExciter * 0.86, exciterLen * 0.5],
        [0, exciterLen * 0.5]
    ], 16);
    exciterGeo.rotateZ(-Math.PI * 0.5);
    const exciterHousing = markNamedPart(makeMesh('exciter_housing', bakeConvexEdgeHighlight(exciterGeo), matPaint));
    exciterHousing.position.set(0, L.exciterY, L.exciterZ);
    animGroup.add(exciterHousing);
    exciterGeo.dispose();

    const finGeo = makeLatheProfile([
        [L.rExciter * 0.94, -0.009 * S],
        [L.rExciter * 1.15, -0.007 * S],
        [L.rExciter * 1.15, 0.007 * S],
        [L.rExciter * 0.94, 0.009 * S]
    ], 16);
    finGeo.rotateZ(-Math.PI * 0.5);
    for (let i = -2; i <= 2; i++) {
        const fin = makeMesh(`exciter_fin_${i + 3}`, finGeo, matPaint);
        fin.position.set(i * (exciterLen * 0.16), L.exciterY, L.exciterZ);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const saddleGeo = makeRoundedBox(exciterLen * 0.88, 0.056 * S, L.rExciter * 1.75, 0.010 * S, 1, 2.5);
    const exciterSaddle = makeMesh('exciter_mount_saddle', saddleGeo, matCastIron);
    exciterSaddle.position.set(0, L.plateThick + 0.022 * S, L.exciterZ);
    animGroup.add(exciterSaddle);
    saddleGeo.dispose();

    const shaftGeo = makeLatheProfile([[0, -0.06 * S], [0.028 * S, -0.06 * S], [0.028 * S, 0.06 * S], [0, 0.06 * S]], 12);
    shaftGeo.rotateZ(-Math.PI * 0.5);
    const exciterShaft = makeMesh('exciter_shaft_bridge', shaftGeo, matMachined);
    exciterShaft.position.set(L.beltX - 0.045 * S, L.exciterY, L.exciterZ);
    animGroup.add(exciterShaft);
    shaftGeo.dispose();

    // Rotor Pivot: Lower Eccentric Pulley (continuous X-axis spin, radial_x AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.beltX + 0.012 * S, L.exciterY, L.exciterZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 45, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pulleyGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rPulley, -0.024 * S], [L.rPulley, -0.010 * S],
        [L.rPulley * 0.78, -0.006 * S], [L.rPulley * 0.78, 0.006 * S],
        [L.rPulley, 0.010 * S], [L.rPulley, 0.024 * S], [0, 0.024 * S]
    ], 16);
    pulleyGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('exciter_pulley', pulleyGeo, matPulley)));
    pulleyGeo.dispose();

    const hubBoltGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.022 * S, 0.004 * S, 1, 2.4);
    const hubBolt = makeMesh('exciter_pulley_nut', hubBoltGeo, matTrim);
    hubBolt.position.set(0.016 * S, 0, 0);
    rotorPivot.add(hubBolt);
    hubBoltGeo.dispose();

    // Gear Pivot: Upper Engine Clutch Pulley (continuous X-axis spin, radial_x AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.beltX + 0.012 * S, L.driveY, L.engZ + 0.02 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 62, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const drivePulleyGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rDrivePulley, -0.022 * S], [L.rDrivePulley, -0.009 * S],
        [L.rDrivePulley * 0.76, -0.005 * S], [L.rDrivePulley * 0.76, 0.005 * S],
        [L.rDrivePulley, 0.009 * S], [L.rDrivePulley, 0.022 * S], [0, 0.022 * S]
    ], 16);
    drivePulleyGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('clutch_drive_pulley', drivePulleyGeo, matPulley)));
    drivePulleyGeo.dispose();

    // V-Belt Loop & Protective Side Belt Guard (+X side)
    const beltLoopGeo = makeTaperedTube([
        [L.beltX + 0.012 * S, L.driveY + L.rDrivePulley * 0.85, L.engZ + 0.02 * S],
        [L.beltX + 0.012 * S, L.exciterY + L.rPulley * 0.85, L.exciterZ],
        [L.beltX + 0.012 * S, L.exciterY - L.rPulley * 0.85, L.exciterZ],
        [L.beltX + 0.012 * S, L.driveY - L.rDrivePulley * 0.85, L.engZ + 0.02 * S]
    ], 0.011 * S, 18, 8, { closed: true, profile: 'rect' });
    animGroup.add(makeMesh('drive_v_belt', beltLoopGeo, matRubber));
    beltLoopGeo.dispose();

    const beltGuard = markNamedPart(makeMesh('belt_guard_housing', bakeConvexEdgeHighlight(
        makeRecessedPanel(0.068 * S, 0.16 * S, 0.36 * S, 0.018 * S, 0.024 * S, 0.008 * S, { upAxis: '+x' })
    ), matPaint));
    beltGuard.position.set(L.beltX + 0.044 * S, (L.exciterY + L.driveY) * 0.5, (L.exciterZ + L.engZ) * 0.5);
    beltGuard.rotation.x = Math.atan2(L.driveY - L.exciterY, L.exciterZ - (L.engZ + 0.02 * S));
    animGroup.add(beltGuard);

    const matHazardDecal = makeCanvasDecal('mat_comp_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2229';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B824';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 22, 0);
            ctx2d.lineTo(i - 18, h);
            ctx2d.lineTo(i - 40, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#14171D';
        ctx2d.fillRect(28, 36, w - 56, h - 72);
        ctx2d.strokeStyle = '#F2B824';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(28, 36, w - 56, h - 72);
        ctx2d.fillStyle = '#F6F8FA';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PC-90 PRO', w * 0.5, h * 0.44, w - 84);
        ctx2d.fillStyle = '#F2B824';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('BELT GUARD · KEEP CLEAR', w * 0.5, h * 0.72, w - 84);
    }, { width: 512, height: 256, roughness: 0.35, metalness: 0.1 });
    mountSurfaceDecal('belt_guard_decal', beltGuard, matHazardDecal, [0.24 * S, 0.095 * S], {
        face: '+x', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 3. Vibration-Isolator Rubber Shock Mounts & Engine Deck
    const shockGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.016 * S],
        [0.028 * S, 0.024 * S], [0.032 * S, 0.048 * S],
        [0.028 * S, 0.072 * S], [0.036 * S, 0.082 * S],
        [0.036 * S, L.mountH + 0.024 * S], [0, L.mountH + 0.024 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const mount = makeMesh(`shock_mount_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, shockGeo, matRubber);
            mount.position.set(sx * (L.deckW * 0.38), L.plateThick - 0.012 * S, L.engZ + sz * (L.deckD * 0.36));
            animGroup.add(mount);
        }
    }
    shockGeo.dispose();

    const engineDeck = markNamedPart(makeMesh('engine_deck_plate', bakeConvexEdgeHighlight(
        makeRoundedBox(L.deckW, L.deckThick, L.deckD, 0.012 * S, 2, 2.5)
    ), matTrim));
    engineDeck.position.set(0, L.deckY + L.deckThick * 0.5, L.engZ);
    animGroup.add(engineDeck);

    const deckBoltGeo = makeRoundedBox(0.028 * S, 0.018 * S, 0.028 * S, 0.005 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, deckBoltGeo, matMachined);
            bolt.position.set(sx * (L.deckW * 0.38), L.deckTopY + 0.008 * S, L.engZ + sz * (L.deckD * 0.36));
            animGroup.add(bolt);
        }
    }
    deckBoltGeo.dispose();

    // 4. 4-Stroke OHV Engine Assembly (Crankcase, Cylinder, Fuel Tank, Recoil Starter, Air Filter, Muffler)
    const crankcase = markNamedPart(makeMesh('engine_crankcase', bakeConvexEdgeHighlight(
        makeRoundedBox(0.24 * S, 0.16 * S, 0.24 * S, 0.022 * S, 2, 2.45)
    ), matMachined));
    crankcase.position.set(0.01 * S, L.engY + 0.072 * S, L.engZ + 0.01 * S);
    animGroup.add(crankcase);

    const driveShaftGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, L.beltX - 0.08 * S], [0, L.beltX - 0.08 * S]], 10);
    driveShaftGeo.rotateZ(-Math.PI * 0.5);
    const driveShaft = makeMesh('engine_drive_shaft', driveShaftGeo, matMachined);
    driveShaft.position.set(0.09 * S, L.driveY, L.engZ + 0.02 * S);
    animGroup.add(driveShaft);
    driveShaftGeo.dispose();

    const cylBlock = makeMesh('engine_cylinder_head', makeRoundedBox(0.14 * S, 0.12 * S, 0.14 * S, 0.018 * S, 2, 2.5), matCastIron);
    cylBlock.position.set(0.06 * S, L.engY + 0.18 * S, L.engZ + 0.06 * S);
    cylBlock.rotation.z = -0.28;
    animGroup.add(cylBlock);

    const cylFinGeo = makeRoundedBox(0.165 * S, 0.012 * S, 0.165 * S, 0.004 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const cfin = makeMesh(`engine_cyl_fin_${f + 1}`, cylFinGeo, matMachined);
        cfin.position.set(0.055 * S + f * 0.008 * S, L.engY + 0.145 * S + f * 0.024 * S, L.engZ + 0.06 * S);
        cfin.rotation.z = -0.28;
        animGroup.add(cfin);
    }
    cylFinGeo.dispose();

    const fuelTank = markNamedPart(makeMesh('engine_fuel_tank', bakeConvexEdgeHighlight(
        makeRoundedBox(0.19 * S, 0.12 * S, 0.22 * S, 0.028 * S, 2, 2.35)
    ), matPaint));
    fuelTank.position.set(-0.065 * S, L.engY + 0.22 * S, L.engZ - 0.03 * S);
    animGroup.add(fuelTank);

    const fuelCapGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.032 * S, 0.012 * S],
        [0.032 * S, 0.028 * S], [0.024 * S, 0.032 * S], [0, 0.032 * S]
    ], 14);
    const fuelCap = makeMesh('engine_fuel_cap', fuelCapGeo, matTrim);
    fuelCap.position.set(-0.08 * S, L.engY + 0.275 * S, L.engZ - 0.01 * S);
    animGroup.add(fuelCap);
    fuelCapGeo.dispose();

    const airFilter = markNamedPart(makeMesh('engine_air_filter', bakeConvexEdgeHighlight(
        makeRoundedBox(0.13 * S, 0.095 * S, 0.11 * S, 0.018 * S, 2, 2.4)
    ), matTrim));
    airFilter.position.set(0.085 * S, L.engY + 0.23 * S, L.engZ - 0.065 * S);
    animGroup.add(airFilter);

    // Exhaust Muffler with Heat Shield (asymmetric rear-right focal detail)
    const muffler = markNamedPart(makeMesh('engine_exhaust_muffler', bakeConvexEdgeHighlight(
        makeRoundedBox(0.11 * S, 0.115 * S, 0.125 * S, 0.018 * S, 2, 2.4)
    ), matCastIron));
    muffler.position.set(-0.075 * S, L.engY + 0.17 * S, L.engZ + 0.11 * S);
    animGroup.add(muffler);

    const exhaustPipeGeo = makeLatheProfile([[0.014 * S, 0], [0.018 * S, 0], [0.018 * S, 0.055 * S], [0.014 * S, 0.055 * S]], 10);
    const exhaustPipe = makeMesh('exhaust_tailpipe', exhaustPipeGeo, matTrim);
    exhaustPipe.position.set(-0.125 * S, L.engY + 0.195 * S, L.engZ + 0.135 * S);
    exhaustPipe.rotation.z = Math.PI * 0.42;
    animGroup.add(exhaustPipe);
    exhaustPipeGeo.dispose();

    // Recoil Pull-Starter Shroud on right (-X) side with circular grille decal
    const recoilGeo = makeLatheProfile([
        [0, 0], [0.092 * S, 0], [0.092 * S, 0.036 * S],
        [0.082 * S, 0.048 * S], [0, 0.048 * S]
    ], 18);
    recoilGeo.rotateZ(Math.PI * 0.5);
    const recoilShroud = markNamedPart(makeMesh('recoil_starter_shroud', recoilGeo, matPaint));
    recoilShroud.position.set(-0.105 * S, L.engY + 0.098 * S, L.engZ + 0.015 * S);
    animGroup.add(recoilShroud);
    recoilGeo.dispose();

    const matRecoilDecal = makeCanvasDecal('mat_comp_recoil_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#8F9AA8';
        ctx2d.lineWidth = 10;
        for (let r = 0.16; r <= 0.42; r += 0.12) {
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * r, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#2B313B';
        ctx2d.lineWidth = 8;
        for (let a = 0; a < 6; a++) {
            const rad = (a * Math.PI) / 3;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.5 + Math.cos(rad) * w * 0.44, h * 0.5 + Math.sin(rad) * h * 0.44);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#E5A924';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.25 });
    mountSurfaceDecal('recoil_grille_decal', recoilShroud, matRecoilDecal, [0.135 * S, 0.135 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const pullGrip = makeMesh('recoil_pull_grip', makeRoundedBox(0.026 * S, 0.026 * S, 0.088 * S, 0.008 * S, 1, 2.4), matRubber);
    pullGrip.position.set(-0.155 * S, L.engY + 0.165 * S, L.engZ - 0.035 * S);
    pullGrip.rotation.x = 0.45;
    animGroup.add(pullGrip);

    // 5. Protective Roll Cage / Central Lifting Bale & Work Light Beacon
    const cageGeo = makeTaperedTube([
        [L.deckW * 0.41, L.deckTopY - 0.015 * S, L.engZ + 0.02 * S],
        [L.deckW * 0.41, L.cageTopY - 0.06 * S, L.engZ + 0.02 * S],
        [L.deckW * 0.26, L.cageTopY, L.engZ + 0.02 * S],
        [-L.deckW * 0.26, L.cageTopY, L.engZ + 0.02 * S],
        [-L.deckW * 0.41, L.cageTopY - 0.06 * S, L.engZ + 0.02 * S],
        [-L.deckW * 0.41, L.deckTopY - 0.015 * S, L.engZ + 0.02 * S]
    ], L.rTube * 0.95, 22, 10);
    const liftingCage = markNamedPart(makeMesh('engine_lifting_cage', cageGeo, matTrim));
    animGroup.add(liftingCage);
    cageGeo.dispose();

    const liftEyeGeo = new THREE.TorusGeometry(0.036 * S, 0.011 * S, 8, 16);
    const liftEye = makeMesh('lifting_hook_eye', liftEyeGeo, matMachined);
    liftEye.position.set(0, L.cageTopY + 0.034 * S, L.engZ + 0.02 * S);
    animGroup.add(liftEye);
    liftEyeGeo.dispose();

    // Front Worksite LED Status Beacon on Lifting Arch (nightMode accent <= 10%)
    const beaconHousing = makeMesh('status_beacon_housing', makeRoundedBox(0.072 * S, 0.048 * S, 0.056 * S, 0.010 * S, 1, 2.5), matTrim);
    beaconHousing.position.set(L.deckW * 0.24, L.cageTopY + 0.024 * S, L.engZ + 0.048 * S);
    const beaconLens = markNamedPart(makeMesh('status_beacon_lens', makeRoundedBox(0.056 * S, 0.032 * S, 0.018 * S, 0.006 * S, 1, 2.5), matGlow, false));
    beaconLens.position.set(L.deckW * 0.24, L.cageTopY + 0.024 * S, L.engZ + 0.074 * S);
    animGroup.add(beaconHousing, beaconLens);

    // 6. Articulated Folding Operator Handle (handle_pivot -> handle_offset)
    const clevisGeo = makeRoundedBox(0.044 * S, 0.062 * S, 0.068 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const clevis = makeMesh(`handle_clevis_${sx > 0 ? 'l' : 'r'}`, clevisGeo, matCastIron);
        clevis.position.set(sx * (L.handleHalfW * 0.86), L.handlePivotY - 0.008 * S, L.handlePivotZ + 0.012 * S);
        animGroup.add(clevis);
    }
    clevisGeo.dispose();

    const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.handlePivotY, L.handlePivotZ], {
        role: 'folding_handle', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 25] }
    }));
    const handleOffset = makeOffsetGroup(handlePivot, 'handle_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const hTopY = L.handleLen * 0.80;
    const hTopZ = -L.handleLen * 0.76;
    const handleBarGeo = makeTaperedTube([
        [L.handleHalfW * 0.86, 0, 0],
        [L.handleHalfW * 0.94, hTopY * 0.35, hTopZ * 0.34],
        [L.handleHalfW, hTopY * 0.88, hTopZ * 0.86],
        [L.handleHalfW * 0.82, hTopY, hTopZ],
        [-L.handleHalfW * 0.82, hTopY, hTopZ],
        [-L.handleHalfW, hTopY * 0.88, hTopZ * 0.86],
        [-L.handleHalfW * 0.94, hTopY * 0.35, hTopZ * 0.34],
        [-L.handleHalfW * 0.86, 0, 0]
    ], L.rTube, 28, 10);
    handleOffset.add(markNamedPart(makeMesh('operator_handle_frame', handleBarGeo, matTrim)));
    handleBarGeo.dispose();

    const gripGeo = makeLatheProfile([
        [0, -L.handleHalfW * 0.72], [L.rTube * 1.48, -L.handleHalfW * 0.72],
        [L.rTube * 1.48, L.handleHalfW * 0.72], [0, L.handleHalfW * 0.72]
    ], 14);
    gripGeo.rotateZ(-Math.PI * 0.5);
    const handleGrip = markNamedPart(makeMesh('operator_handle_grip', gripGeo, matRubber));
    handleGrip.position.set(0, hTopY, hTopZ);
    handleOffset.add(handleGrip);
    gripGeo.dispose();

    const crossBrace = makeStrutBetween('handle_mid_brace',
        [-L.handleHalfW * 0.96, hTopY * 0.52, hTopZ * 0.50],
        [L.handleHalfW * 0.96, hTopY * 0.52, hTopZ * 0.50],
        0.012 * S, matTrim, { embed: 0.014 * S, parent: handleOffset });
    void crossBrace;

    // Throttle Lever & Compact Hour-Meter Box on Handle
    const throttleBox = markNamedPart(makeMesh('throttle_control_box', makeRoundedBox(0.068 * S, 0.056 * S, 0.048 * S, 0.010 * S, 1, 2.5), matPaint));
    throttleBox.position.set(-L.handleHalfW * 0.98, hTopY * 0.76, hTopZ * 0.74);
    const throttleLever = makeMesh('throttle_lever_arm', makeRoundedBox(0.016 * S, 0.068 * S, 0.018 * S, 0.005 * S, 1, 2.4), matMachined);
    throttleLever.position.set(-L.handleHalfW * 0.98 - 0.036 * S, hTopY * 0.76 + 0.022 * S, hTopZ * 0.74);
    throttleLever.rotation.z = 0.35;
    const throttleKnob = makeMesh('throttle_lever_knob', new THREE.SphereGeometry(0.016 * S, 10, 8), matGlow, false);
    throttleKnob.position.set(-L.handleHalfW * 0.98 - 0.048 * S, hTopY * 0.76 + 0.052 * S, hTopZ * 0.74);
    handleOffset.add(throttleBox, throttleLever, throttleKnob);

    const cableGeo = makeTaperedTube([
        [-L.handleHalfW * 0.98, hTopY * 0.72, hTopZ * 0.72],
        [-L.handleHalfW * 0.88, hTopY * 0.36, hTopZ * 0.34],
        [-L.handleHalfW * 0.78, 0.02 * S, 0.02 * S]
    ], 0.006 * S, 14, 6);
    handleOffset.add(makeMesh('throttle_control_cable', cableGeo, matRubber));
    cableGeo.dispose();

    // 7. Structural Option A: Asphalt Water Sprinkler Tank & Front Spray Bar
    if (hasWaterTank) {
        const tankW = L.deckW * 0.86;
        const tankH = 0.19 * S;
        const tankD = 0.16 * S;
        const tankY = L.exciterY + L.rExciter + tankH * 0.5 + 0.055 * S;
        const tankZ = L.exciterZ + 0.055 * S;

        const cradleGeo = makeRoundedBox(tankW * 0.92, 0.026 * S, tankD * 0.88, 0.006 * S, 1, 2.5);
        const cradle = makeMesh('water_tank_cradle', cradleGeo, matTrim);
        cradle.position.set(0, tankY - tankH * 0.5 - 0.006 * S, tankZ);
        animGroup.add(cradle);
        cradleGeo.dispose();

        for (const sx of [-1, 1]) {
            makeStrutBetween(`tank_support_strut_${sx > 0 ? 'l' : 'r'}`,
                [sx * (tankW * 0.36), L.deckTopY - 0.012 * S, L.engZ + L.deckD * 0.44],
                [sx * (tankW * 0.36), tankY - tankH * 0.5, tankZ - 0.02 * S],
                0.013 * S, matTrim, { embed: 0.014 * S, parent: animGroup });
        }

        const waterTank = markNamedPart(makeMesh('asphalt_water_tank', bakeConvexEdgeHighlight(
            makeRoundedBox(tankW, tankH, tankD, 0.032 * S, 2, 2.3)
        ), matTank));
        waterTank.position.set(0, tankY, tankZ);
        animGroup.add(waterTank);

        const capGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.038 * S, 0.014 * S],
            [0.038 * S, 0.032 * S], [0.028 * S, 0.036 * S], [0, 0.036 * S]
        ], 14);
        const tankCap = makeMesh('water_tank_cap', capGeo, matTrim);
        tankCap.position.set(tankW * 0.24, tankY + tankH * 0.5 - 0.004 * S, tankZ);
        animGroup.add(tankCap);
        capGeo.dispose();

        const sprayBarGeo = makeLatheProfile([
            [0, -L.plateHalfW * 0.88], [0.015 * S, -L.plateHalfW * 0.88],
            [0.015 * S, L.plateHalfW * 0.88], [0, L.plateHalfW * 0.88]
        ], 10);
        sprayBarGeo.rotateZ(-Math.PI * 0.5);
        const sprayBar = markNamedPart(makeMesh('front_sprinkler_bar', sprayBarGeo, matPulley));
        sprayBar.position.set(0, L.plateThick + 0.068 * S, L.plateHalfL - 0.055 * S);
        animGroup.add(sprayBar);
        sprayBarGeo.dispose();

        const hoseGeo = makeTaperedTube([
            [-tankW * 0.28, tankY - tankH * 0.45, tankZ + tankD * 0.2],
            [-tankW * 0.30, L.exciterY + 0.04 * S, L.plateHalfL - 0.09 * S],
            [-tankW * 0.24, L.plateThick + 0.068 * S, L.plateHalfL - 0.055 * S]
        ], 0.010 * S, 12, 8);
        animGroup.add(makeMesh('water_feed_hose', hoseGeo, matRubber));
        hoseGeo.dispose();
    }

    // 8. Structural Option B: Rear Fold-Down Transport Dolly Wheels
    if (hasTransportWheels) {
        const wheelZ = -L.plateHalfL + 0.065 * S;
        const wheelY = L.rWheel + 0.038 * S;
        const wheelHalfX = L.plateHalfW + 0.032 * S;

        const axleGeo = makeLatheProfile([
            [0, -wheelHalfX], [0.014 * S, -wheelHalfX],
            [0.014 * S, wheelHalfX], [0, wheelHalfX]
        ], 10);
        axleGeo.rotateZ(-Math.PI * 0.5);
        const wheelAxle = makeMesh('transport_wheel_axle', axleGeo, matMachined);
        wheelAxle.position.set(0, wheelY, wheelZ);
        animGroup.add(wheelAxle);
        axleGeo.dispose();

        for (const sx of [-1, 1]) {
            makeStrutBetween(`dolly_arm_${sx > 0 ? 'l' : 'r'}`,
                [sx * (L.deckW * 0.34), L.deckTopY - 0.01 * S, L.engZ - L.deckD * 0.42],
                [sx * (L.plateHalfW - 0.02 * S), wheelY, wheelZ],
                0.013 * S, matTrim, { embed: 0.014 * S, parent: animGroup });
        }

        const tireGeo = makeLatheProfile([
            [0, -0.026 * S], [L.rWheel * 0.92, -0.026 * S], [L.rWheel, -0.016 * S],
            [L.rWheel, 0.016 * S], [L.rWheel * 0.92, 0.026 * S], [0, 0.026 * S]
        ], 16);
        tireGeo.rotateZ(-Math.PI * 0.5);
        const hubGeo = makeLatheProfile([
            [0, -0.030 * S], [L.rWheel * 0.48, -0.030 * S],
            [L.rWheel * 0.48, 0.030 * S], [0, 0.030 * S]
        ], 12);
        hubGeo.rotateZ(-Math.PI * 0.5);

        for (const sx of [-1, 1]) {
            const tire = markNamedPart(makeMesh(`transport_wheel_${sx > 0 ? 'l' : 'r'}`, tireGeo, matRubber));
            tire.position.set(sx * wheelHalfX, wheelY, wheelZ);
            const hub = makeMesh(`transport_hub_${sx > 0 ? 'l' : 'r'}`, hubGeo, matPaint);
            hub.position.set(sx * wheelHalfX, wheelY, wheelZ);
            animGroup.add(tire, hub);
        }
        tireGeo.dispose();
        hubGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0, L.plateThick + 0.068 * S, L.plateHalfL - 0.04 * S], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-0.145 * S, L.engY + 0.195 * S, L.engZ + 0.135 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlate, exciterHousing, engineDeck, crankcase, fuelTank, liftingCage], {
        name: 'col_compactor_body', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider(handleOffset, {
        name: 'col_compactor_handle', type: 'box', parentNode: handleOffset, layer: 'mechanism'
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