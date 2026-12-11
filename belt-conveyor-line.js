// Asset: belt_conveyor_line | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Industrial Belt Conveyor Line (16C_precision_machinery, rotary_mechanism)
// Primary: Rubber Belt Loop + Steel C-Channels + H-Legs | Secondary: Drive Motor, Gearbox, Control Console, Optional Scanner Arch & Guardrails

export const meta = {
    id: 'belt_conveyor_line',
    name: 'Belt Conveyor Line',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'cargo_transport'],
    sceneTags: ['conveyor', 'belt', 'factory', 'machinery', 'industrial', 'logistics', 'automation'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'factory_slate', 'cleanroom_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beltLength: { type: 'number', group: 'proportion', default: 3.2, min: 2.2, max: 4.2, step: 0.2 },
        hasScannerArch: { type: 'boolean', group: 'structure', default: true },
        hasSideGuardrails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Standard Hazard Line',
            values: { colorway: 'hazard_yellow', accentColor: '', beltLength: 3.2, hasScannerArch: true, hasSideGuardrails: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bare Belt',
            values: { colorway: 'factory_slate', accentColor: '', beltLength: 2.2, hasScannerArch: false, hasSideGuardrails: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Extended QC Line',
            values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', beltLength: 4.2, hasScannerArch: true, hasSideGuardrails: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Cleanroom Scan',
            values: { colorway: 'cleanroom_blue', accentColor: '#00E5FF', beltLength: 3.2, hasScannerArch: true, hasSideGuardrails: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Guided Steel Transfer',
            values: { colorway: 'factory_slate', accentColor: '#3FB950', beltLength: 3.6, hasScannerArch: false, hasSideGuardrails: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['robotic_palletizer_arm', 'industrial_sorting_chute', 'factory_overhead_gantry', 'automated_packing_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'factory_slate', 'cleanroom_blue'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beltLength = clamp(options.beltLength, 2.2, 4.2, 3.2);
    const hasScannerArch = options.hasScannerArch !== undefined ? Boolean(options.hasScannerArch) : true;
    const hasSideGuardrails = options.hasSideGuardrails !== undefined ? Boolean(options.hasSideGuardrails) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, beltLength, hasScannerArch, hasSideGuardrails, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { frame: '#D99B26', housing: '#3A414A', steel: '#B8C4D0', gear: '#D4A24C', belt: '#242930', glow: '#00E5FF' },
        factory_slate: { frame: '#4A5462', housing: '#2E343D', steel: '#C2CCD6', gear: '#B8893A', belt: '#20242B', glow: '#3FB950' },
        cleanroom_blue: { frame: '#3268A8', housing: '#3B4554', steel: '#DCE4EC', gear: '#8FA2B8', belt: '#28313B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const len = beltLength * S;
    const halfL = len * 0.5;
    const rRoller = 0.095 * S;
    const deckY = 0.88 * S;
    const rollerY = deckY - rRoller;
    const rollerEndX = halfL - rRoller - 0.03 * S;
    const legCount = beltLength >= 3.4 ? 3 : 2;

    const L = strictLayout({
        S,
        len,
        halfL,
        beltW: 0.82 * S,
        frameW: 0.96 * S,
        frameThick: 0.068 * S,
        frameH: 0.21 * S,
        deckY,
        rRoller,
        rollerY,
        rollerEndX,
        beltThick: 0.016 * S,
        rGear: 0.145 * S,
        rMotor: 0.115 * S,
        rFoot: 0.072 * S,
        rBeacon: 0.044 * S,
        legCount,
        legInset: 0.38 * S,
        legSize: 0.072 * S,
        archX: 0.16 * S,
        archH: 0.72 * S,
        motorX: rollerEndX - 0.24 * S,
        consoleX: -halfL + 0.58 * S,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matFrame = makeMat('mat_conv_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matHousing = makeMat('mat_conv_housing', 'secondary_trim', {
        color: pal.housing, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matBelt = makeMat('mat_conv_belt', 'stone_mineral', {
        color: pal.belt, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matRoller = makeMat('mat_conv_roller', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matSteel = makeMat('mat_conv_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGear = makeMat('mat_conv_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_conv_brass', 'metal_hardware', {
        color: pal.gear, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEstop = makeMat('mat_conv_estop', 'cloth_accent', {
        color: '#D9383A', roughness: 0.36, metalness: 0.06
    });
    const matGlass = makeMat('mat_conv_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_conv_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_conv_frame) matByName.mat_conv_frame.color.set(p.frame);
        if (matByName.mat_conv_housing) matByName.mat_conv_housing.color.set(p.housing);
        if (matByName.mat_conv_belt) matByName.mat_conv_belt.color.set(p.belt);
        if (matByName.mat_conv_roller) matByName.mat_conv_roller.color.set(p.steel);
        if (matByName.mat_conv_steel) matByName.mat_conv_steel.color.set(p.steel);
        if (matByName.mat_conv_gear) matByName.mat_conv_gear.color.set(p.gear);
        if (matByName.mat_conv_brass) matByName.mat_conv_brass.color.set(p.gear);
        if (matByName.mat_conv_beacon) {
            matByName.mat_conv_beacon.color.set(g);
            setDayEmissive(matByName.mat_conv_beacon, g, 0.35);
            setNightEmissive(matByName.mat_conv_beacon, g, 1.55);
        }
    });

    const bedGroup = makeGroup('conveyor_bed_group');
    animGroup.add(bedGroup);

    // 1. Primary Belt Loop (Beveled stadium extrude along Z + raised vulcanized cleats)
    const beltLoopPts = [];
    const rOuterBelt = L.rRoller + L.beltThick;
    const arcSegs = lodSeg(10, 6);
    for (let i = 0; i <= arcSegs; i++) {
        const a = -Math.PI * 0.5 + (i / arcSegs) * Math.PI;
        beltLoopPts.push([L.rollerEndX + Math.cos(a) * rOuterBelt, Math.sin(a) * rOuterBelt]);
    }
    for (let i = 0; i <= arcSegs; i++) {
        const a = Math.PI * 0.5 + (i / arcSegs) * Math.PI;
        beltLoopPts.push([-L.rollerEndX + Math.cos(a) * rOuterBelt, Math.sin(a) * rOuterBelt]);
    }
    const beltGeo = makeBeveledExtrude(beltLoopPts, L.beltW, 0.012 * S, { axis: 'z', bevelSegments: 2 });
    const beltMesh = markNamedPart(makeMesh('conv_belt_loop', beltGeo, matBelt));
    beltMesh.position.set(0, L.rollerY, 0);
    bedGroup.add(beltMesh);

    // Under-belt steel slider bed pan
    const panGeo = makeRoundedBox(L.rollerEndX * 1.94, 0.055 * S, L.beltW + 0.04 * S, 0.012 * S, 1, 2.5);
    const panMesh = makeMesh('conv_slider_pan', panGeo, matHousing);
    panMesh.position.set(0, L.rollerY, 0);
    bedGroup.add(panMesh);

    // Transverse vulcanized cleats along top belt run (top_down visual readability)
    const cleatCount = Math.max(7, Math.round(L.len / (0.28 * S)));
    const cleatSpan = L.rollerEndX * 1.88;
    const cleatGeo = makeRoundedBox(0.026 * S, 0.016 * S, L.beltW - 0.05 * S, 0.005 * S, 1, 2.6);
    for (let i = 0; i < cleatCount; i++) {
        const t = cleatCount > 1 ? i / (cleatCount - 1) - 0.5 : 0;
        const cleat = makeMesh(`conv_belt_cleat_${i + 1}`, cleatGeo, matHousing);
        cleat.position.set(t * cleatSpan, L.deckY + L.beltThick + 0.004 * S, 0);
        bedGroup.add(cleat);
    }
    cleatGeo.dispose();

    // 2. Heavy C-Channel Side Frames + Bearing Pillow Blocks + Tail Tensioners
    const sideZ = L.frameW * 0.5;
    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.len - 0.04 * S, L.frameH, L.frameThick, 0.016 * S, 2, L.smoothness));
    const lipGeo = makeRoundedBox(L.len - 0.06 * S, 0.026 * S, L.frameThick + 0.024 * S, 0.006 * S, 1, 2.5);
    const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.068 * S, 0.016 * S, 2, 2.5));
    const tensionScrewGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.10 * S], [0.032 * S, 0.10 * S], [0.032 * S, 0.135 * S], [0, 0.135 * S]
    ], 10);
    tensionScrewGeo.rotateZ(Math.PI * 0.5);

    let frontGirder = null;
    let rearGirder = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'rear';
        const girder = markNamedPart(makeMesh(`conv_side_girder_${tag}`, girderGeo, matFrame));
        girder.position.set(0, L.rollerY, sgn * sideZ);
        bedGroup.add(girder);
        if (sgn > 0) frontGirder = girder;
        else rearGirder = girder;

        const topLip = makeMesh(`conv_girder_lip_top_${tag}`, lipGeo, matHousing);
        topLip.position.set(0, L.rollerY + L.frameH * 0.5 + 0.004 * S, sgn * sideZ);
        const botLip = makeMesh(`conv_girder_lip_bot_${tag}`, lipGeo, matHousing);
        botLip.position.set(0, L.rollerY - L.frameH * 0.5 - 0.004 * S, sgn * sideZ);
        bedGroup.add(topLip, botLip);

        for (const endSgn of [-1, 1]) {
            const endTag = endSgn > 0 ? 'head' : 'tail';
            const blk = makeMesh(`conv_bearing_${tag}_${endTag}`, bearingGeo, matHousing);
            blk.position.set(endSgn * L.rollerEndX, L.rollerY, sgn * (sideZ + 0.034 * S));
            bedGroup.add(blk);
        }

        const screw = makeMesh(`conv_tension_screw_${tag}`, tensionScrewGeo, matBrass);
        screw.position.set(-L.rollerEndX - 0.05 * S, L.rollerY, sgn * (sideZ + 0.034 * S));
        bedGroup.add(screw);
    }
    girderGeo.dispose();
    lipGeo.dispose();
    bearingGeo.dispose();
    tensionScrewGeo.dispose();

    // 3. Rotary Head Drive Drum (`rotor_pivot`) & Tail Idler Drum (`tail_roller_pivot`) — Z-axis spin with radial_z AO
    const rollerSegs = lodSeg(18, 12);
    const halfDrumZ = L.beltW * 0.5 + 0.025 * S;
    const halfShaftZ = sideZ + 0.082 * S;
    const drumGeo = makeLatheProfile([
        [0, -halfShaftZ],
        [0.032 * S, -halfShaftZ],
        [0.032 * S, -halfDrumZ],
        [L.rRoller * 0.94, -halfDrumZ],
        [L.rRoller * 1.01, -halfDrumZ + 0.02 * S],
        [L.rRoller * 1.01, halfDrumZ - 0.02 * S],
        [L.rRoller * 0.94, halfDrumZ],
        [0.032 * S, halfDrumZ],
        [0.032 * S, halfShaftZ],
        [0, halfShaftZ]
    ], rollerSegs);
    drumGeo.rotateX(Math.PI * 0.5);

    const collarGeo = makeLatheProfile([
        [0, -0.022 * S], [0.058 * S, -0.022 * S], [0.058 * S, 0.022 * S], [0, 0.022 * S]
    ], 12);
    collarGeo.rotateX(Math.PI * 0.5);

    const headRollerPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.rollerEndX, L.rollerY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    headRollerPivot.add(markNamedPart(makeMesh('conv_head_drive_drum', drumGeo, matRoller)));
    for (const sgn of [-1, 1]) {
        const col = makeMesh(`conv_head_collar_${sgn > 0 ? 'f' : 'b'}`, collarGeo, matGear);
        col.position.set(0, 0, sgn * (sideZ + 0.068 * S));
        headRollerPivot.add(col);
    }

    const tailRollerPivot = markNamedPart(mountPivotAtLocal('tail_roller_pivot', animGroup, [-L.rollerEndX, L.rollerY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    tailRollerPivot.add(markNamedPart(makeMesh('conv_tail_idler_drum', drumGeo, matRoller)));
    for (const sgn of [-1, 1]) {
        const col = makeMesh(`conv_tail_collar_${sgn > 0 ? 'f' : 'b'}`, collarGeo, matGear);
        col.position.set(0, 0, sgn * (sideZ + 0.068 * S));
        tailRollerPivot.add(col);
    }
    drumGeo.dispose();
    collarGeo.dispose();

    // Return under-belt support idler rollers (static)
    const idlerGeo = makeLatheProfile([
        [0, -sideZ], [0.036 * S, -sideZ], [0.036 * S, sideZ], [0, sideZ]
    ], 12);
    idlerGeo.rotateX(Math.PI * 0.5);
    const idlerCount = L.legCount + 1;
    for (let i = 0; i < idlerCount; i++) {
        const t = (i + 0.5) / idlerCount - 0.5;
        const idler = makeMesh(`conv_return_idler_${i + 1}`, idlerGeo, matSteel);
        idler.position.set(t * (L.rollerEndX * 1.55), L.rollerY - L.rRoller - 0.032 * S, 0);
        bedGroup.add(idler);
    }
    idlerGeo.dispose();

    // 4. Support Leg H-Frames + Leveling Feet + Diagonal Braces
    const legTopY = L.rollerY - L.frameH * 0.36;
    const footH = 0.045 * S;
    const legH = legTopY - footH + 0.02 * S;
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legSize, legH, L.legSize, 0.012 * S, 1, 2.5));
    const crossGeo = makeRoundedBox(L.legSize * 0.84, 0.058 * S, L.frameW - 0.04 * S, 0.010 * S, 1, 2.5);
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot, 0.022 * S], [L.rFoot * 0.72, 0.026 * S], [L.rFoot * 0.62, footH], [0, footH]
    ], 12);
    const legXs = L.legCount === 3
        ? [-L.halfL + L.legInset, 0, L.halfL - L.legInset]
        : [-L.halfL + L.legInset, L.halfL - L.legInset];

    for (let i = 0; i < legXs.length; i++) {
        const lx = legXs[i];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'f' : 'b';
            const leg = makeMesh(`conv_leg_${i + 1}_${tag}`, legGeo, matFrame);
            leg.position.set(lx, footH + legH * 0.5 - 0.01 * S, sgn * sideZ);
            bedGroup.add(leg);

            const foot = makeMesh(`conv_foot_${i + 1}_${tag}`, footGeo, matBelt);
            foot.position.set(lx, 0, sgn * sideZ);
            bedGroup.add(foot);
        }
        const cross = makeMesh(`conv_leg_cross_${i + 1}`, crossGeo, matHousing);
        cross.position.set(lx, 0.24 * S, 0);
        bedGroup.add(cross);

        // Diagonal corner gussets for structural stiffness
        makeStrutBetween(`conv_brace_${i + 1}_l`, [lx, 0.25 * S, -sideZ * 0.85], [lx, legTopY - 0.06 * S, -sideZ * 0.32], 0.018 * S, matHousing, { embed: 0.02 * S, parent: bedGroup });
        makeStrutBetween(`conv_brace_${i + 1}_r`, [lx, 0.25 * S, sideZ * 0.85], [lx, legTopY - 0.06 * S, sideZ * 0.32], 0.018 * S, matHousing, { embed: 0.02 * S, parent: bedGroup });
    }
    legGeo.dispose();
    crossGeo.dispose();
    footGeo.dispose();

    // Longitudinal tie bar connecting legs along the bottom
    const tieGeo = makeRoundedBox(L.len - L.legInset * 1.9, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.5);
    const tieBar = makeMesh('conv_bottom_tie_bar', tieGeo, matHousing);
    tieBar.position.set(0, 0.24 * S, 0);
    bedGroup.add(tieBar);
    tieGeo.dispose();

    // 5. Asymmetric Side Drive Motor + Gearbox + Exposed Spur Gear (`gear_pivot`)
    const driveGroup = makeGroup('conveyor_drive_group');
    animGroup.add(driveGroup);
    const gearboxZ = sideZ + 0.105 * S;
    const gearbox = markNamedPart(makeMesh('conv_drive_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.16 * S, 0.024 * S, 2, 2.5)), matHousing));
    gearbox.position.set(L.motorX + 0.08 * S, L.rollerY - 0.02 * S, gearboxZ);
    driveGroup.add(gearbox);

    // Finned electric motor cylinder mounted cleanly behind gearbox along -X
    const motorLen = 0.36 * S;
    const motorGeo = makeLatheProfile([
        [0, 0], [L.rMotor * 0.86, 0], [L.rMotor, 0.025 * S], [L.rMotor, motorLen - 0.04 * S],
        [L.rMotor * 0.82, motorLen], [0, motorLen]
    ], 14);
    motorGeo.rotateZ(Math.PI * 0.5);
    const motorMesh = markNamedPart(makeMesh('conv_drive_motor', motorGeo, matFrame));
    motorMesh.position.set(L.motorX - 0.06 * S, L.rollerY - 0.02 * S, gearboxZ + 0.02 * S);
    driveGroup.add(motorMesh);
    motorGeo.dispose();

    const finGeo = makeRoundedBox(0.24 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.6);
    for (let f = 0; f < 6; f++) {
        const ang = (f / 6) * Math.PI * 2;
        const fin = makeMesh(`conv_motor_fin_${f + 1}`, finGeo, matHousing);
        fin.position.set(
            L.motorX - 0.22 * S,
            L.rollerY - 0.02 * S + Math.sin(ang) * (L.rMotor + 0.004 * S),
            gearboxZ + 0.02 * S + Math.cos(ang) * (L.rMotor + 0.004 * S)
        );
        fin.rotation.x = -ang;
        driveGroup.add(fin);
    }
    finGeo.dispose();

    const motorJbox = makeMesh('conv_motor_junction', makeRoundedBox(0.11 * S, 0.075 * S, 0.095 * S, 0.012 * S, 1, 2.5), matHousing);
    motorJbox.position.set(L.motorX - 0.18 * S, L.rollerY + L.rMotor + 0.01 * S, gearboxZ + 0.02 * S);
    driveGroup.add(motorJbox);

    // Rotary exposed drive gear (`gear_pivot`) on front of gearbox
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.motorX + 0.10 * S, L.rollerY - 0.02 * S, gearboxZ + 0.105 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.044 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('conv_drive_spur_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.036 * S], [0.048 * S, -0.036 * S], [0.048 * S, 0.036 * S], [0, 0.036 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('conv_drive_gear_hub', gearHubGeo, matHousing));
    gearHubGeo.dispose();

    // 6. Asymmetric Operator Control Console + Telemetry Screen + Circular Speed Dial + E-Stop
    const consoleBox = markNamedPart(makeMesh('conv_control_box', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.28 * S, 0.14 * S, 0.02 * S, 2, 2.5)), matHousing));
    consoleBox.position.set(L.consoleX, L.rollerY - 0.04 * S, sideZ + 0.105 * S);
    driveGroup.add(consoleBox);

    const screenRecess = makeMesh('conv_console_bezel', makeRecessedPanel(0.18 * S, 0.13 * S, 0.032 * S, 0.016 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }), matSteel);
    screenRecess.position.set(L.consoleX - 0.06 * S, L.rollerY + 0.005 * S, sideZ + 0.182 * S);
    driveGroup.add(screenRecess);

    const matScreenDecal = makeCanvasDecal('mat_conv_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E151E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('1.4 m/s', 28, 78, w - 56);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('LINE OK · AUTO', 28, 128, w - 56);
        for (let b = 0; b < 6; b++) {
            ctx2d.fillStyle = b < 5 ? '#3FB950' : '#FF9E2C';
            ctx2d.fillRect(28 + b * 36, 154, 26, 36);
        }
    }, {
        width: 256, height: 220, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('conv_console_screen_decal', consoleBox, matScreenDecal, [0.142 * S, 0.094 * S], {
        face: '+z', offsetUV: [-0.06 * S, 0.045 * S], surfaceOffset: 0.014 * S, parent: driveGroup
    });

    // Circular analog speed gauge with clipCircle: true + shape: 'circle'
    const dialBezelGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.022 * S], [0.048 * S, 0.026 * S], [0, 0.026 * S]], 16);
    dialBezelGeo.rotateX(Math.PI * 0.5);
    const dialBezel = makeMesh('conv_speed_dial_bezel', dialBezelGeo, matBrass);
    dialBezel.position.set(L.consoleX + 0.095 * S, L.rollerY + 0.015 * S, sideZ + 0.17 * S);
    driveGroup.add(dialBezel);
    dialBezelGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_conv_dial', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = '#141922';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.88, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.58, cy - r * 0.46); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.05
    });
    mountSurfaceDecal('conv_speed_dial_face', dialBezel, matDialDecal, [0.084 * S, 0.084 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: driveGroup
    });

    // Emergency Stop mushroom button + yellow collar
    const estopCollarGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.018 * S], [0.022 * S, 0.022 * S], [0, 0.022 * S]], 12);
    estopCollarGeo.rotateX(Math.PI * 0.5);
    const estopCollar = makeMesh('conv_estop_collar', estopCollarGeo, matFrame);
    estopCollar.position.set(L.consoleX + 0.095 * S, L.rollerY - 0.095 * S, sideZ + 0.17 * S);
    const estopCapGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.018 * S], [0.032 * S, 0.022 * S], [0.028 * S, 0.040 * S], [0, 0.044 * S]], 14);
    estopCapGeo.rotateX(Math.PI * 0.5);
    const estopCap = makeMesh('conv_estop_button', estopCapGeo, matEstop);
    estopCap.position.set(L.consoleX + 0.095 * S, L.rollerY - 0.095 * S, sideZ + 0.184 * S);
    driveGroup.add(estopCollar, estopCap);
    estopCollarGeo.dispose();
    estopCapGeo.dispose();

    // Hazard stripe decal on front girder
    const matHazardDecal = makeCanvasDecal('mat_conv_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B705';
        for (let x = -h; x < w + h; x += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + 32, h);
            ctx2d.lineTo(x + 32 + h, 0);
            ctx2d.lineTo(x + h, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 512, height: 96, transparent: false });
    if (frontGirder) {
        mountSurfaceDecal('conv_front_hazard_stripe', frontGirder, matHazardDecal, [0.56 * S, 0.088 * S], {
            face: '+z', offsetUV: [0.02 * S, 0], surfaceOffset: 0.0045 * S, parent: bedGroup
        });
    }

    // 7. Rear Side (-Z) Back-3/4 Polish: Cable Conduit, Junction Box & Pneumatic Manifold
    const conduitGeo = makeRoundedBox(L.len * 0.72, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.5);
    const rearConduit = makeMesh('conv_rear_conduit', conduitGeo, matHousing);
    rearConduit.position.set(-0.08 * S, L.rollerY - 0.045 * S, -sideZ - 0.042 * S);
    bedGroup.add(rearConduit);
    conduitGeo.dispose();

    const rearJbox = makeMesh('conv_rear_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.18 * S, 0.10 * S, 0.016 * S, 2, 2.5)), matHousing);
    rearJbox.position.set(-0.36 * S, L.rollerY, -sideZ - 0.068 * S);
    bedGroup.add(rearJbox);

    const rearManifold = makeMesh('conv_rear_manifold', makeRoundedBox(0.22 * S, 0.11 * S, 0.085 * S, 0.012 * S, 1, 2.5), matSteel);
    rearManifold.position.set(0.46 * S, L.rollerY + 0.01 * S, -sideZ - 0.062 * S);
    bedGroup.add(rearManifold);

    const fittingGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.042 * S], [0.011 * S, 0.052 * S], [0, 0.052 * S]], 10);
    for (let k = 0; k < 3; k++) {
        const fit = makeMesh(`conv_manifold_fitting_${k + 1}`, fittingGeo, matBrass);
        fit.position.set(0.39 * S + k * 0.07 * S, L.rollerY + 0.058 * S, -sideZ - 0.062 * S);
        bedGroup.add(fit);
    }
    fittingGeo.dispose();

    if (rearGirder) {
        mountSurfaceDecal('conv_rear_hazard_stripe', rearGirder, matHazardDecal, [0.52 * S, 0.084 * S], {
            face: '-z', offsetUV: [-0.04 * S, 0], surfaceOffset: 0.0045 * S, parent: bedGroup
        });
    }

    // 8. Optional Overhead QC Scanner Gantry Arch (`hasScannerArch` structural toggle)
    let archGroup = null;
    if (hasScannerArch) {
        archGroup = makeGroup('conveyor_scanner_arch');
        animGroup.add(archGroup);
        const postH = L.archH;
        const postY = L.rollerY + L.frameH * 0.38 + postH * 0.5;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, postH, 0.088 * S, 0.014 * S, 2, 2.5));
        const flangePlateGeo = makeRoundedBox(0.15 * S, 0.028 * S, 0.13 * S, 0.006 * S, 1, 2.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'f' : 'b';
            const post = markNamedPart(makeMesh(`conv_arch_post_${tag}`, postGeo, matFrame));
            post.position.set(L.archX, postY, sgn * sideZ);
            archGroup.add(post);

            const plate = makeMesh(`conv_arch_flange_${tag}`, flangePlateGeo, matHousing);
            plate.position.set(L.archX, L.rollerY + L.frameH * 0.5 + 0.012 * S, sgn * sideZ);
            archGroup.add(plate);
        }
        postGeo.dispose();
        flangePlateGeo.dispose();

        const beamY = L.rollerY + L.frameH * 0.38 + postH;
        const beam = markNamedPart(makeMesh('conv_arch_bridge', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.11 * S, L.frameW + 0.14 * S, 0.018 * S, 2, 2.5)), matFrame));
        beam.position.set(L.archX, beamY, 0);
        archGroup.add(beam);

        // Under-bridge optical scanner sensor pod + glass lens + emissive scan bar
        const pod = markNamedPart(makeMesh('conv_scanner_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.095 * S, 0.54 * S, 0.016 * S, 2, 2.5)), matHousing));
        pod.position.set(L.archX, beamY - 0.085 * S, 0);
        archGroup.add(pod);

        const lens = makeMesh('conv_scanner_lens', makeRoundedBox(0.08 * S, 0.022 * S, 0.42 * S, 0.006 * S, 1, 2.5), matGlass, false);
        lens.position.set(L.archX, beamY - 0.134 * S, 0);
        const scanStrip = makeMesh('conv_scanner_emit_bar', makeRoundedBox(0.032 * S, 0.016 * S, 0.38 * S, 0.004 * S, 1, 2.5), matGlow, false);
        scanStrip.position.set(L.archX, beamY - 0.128 * S, 0);
        archGroup.add(lens, scanStrip);

        // Asymmetric Andon Status Light Tower mounted on front (+Z) arch corner
        const towerBaseGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.035 * S], [0.026 * S, 0.045 * S], [0.026 * S, 0.12 * S], [0, 0.12 * S]], 12);
        const towerBase = makeMesh('conv_andon_stalk', towerBaseGeo, matHousing);
        towerBase.position.set(L.archX, beamY + 0.048 * S, sideZ);
        const beaconLensGeo = makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon, 0.095 * S], [L.rBeacon * 0.72, 0.12 * S], [0, 0.128 * S]], 14);
        const beaconLens = makeMesh('conv_andon_beacon', beaconLensGeo, matGlow, false);
        beaconLens.position.set(L.archX, beamY + 0.162 * S, sideZ);
        archGroup.add(towerBase, beaconLens);
        towerBaseGeo.dispose();
        beaconLensGeo.dispose();
    }

    // 9. Optional Adjustable Side Guardrails (`hasSideGuardrails` structural toggle)
    if (hasSideGuardrails) {
        const railLen = L.len - 0.24 * S;
        const railY = L.deckY + 0.115 * S;
        const railZ = L.beltW * 0.5 + 0.038 * S;
        const railGeo = makeRoundedBox(railLen, 0.032 * S, 0.022 * S, 0.008 * S, 1, 2.5);
        const clampPostGeo = makeRoundedBox(0.032 * S, 0.13 * S, 0.032 * S, 0.006 * S, 1, 2.5);
        const knobGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.024 * S], [0, 0.028 * S]], 10);
        knobGeo.rotateX(Math.PI * 0.5);

        const clampCount = L.legCount + 1;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'f' : 'b';
            const rail = markNamedPart(makeMesh(`conv_guardrail_${tag}`, railGeo, matSteel));
            rail.position.set(0, railY, sgn * railZ);
            bedGroup.add(rail);

            for (let c = 0; c < clampCount; c++) {
                const t = clampCount > 1 ? c / (clampCount - 1) - 0.5 : 0;
                const cx = t * (railLen - 0.24 * S);
                const post = makeMesh(`conv_rail_post_${tag}_${c + 1}`, clampPostGeo, matHousing);
                post.position.set(cx, L.deckY + 0.055 * S, sgn * (sideZ - 0.01 * S));
                bedGroup.add(post);

                const knob = makeMesh(`conv_rail_knob_${tag}_${c + 1}`, knobGeo, matBrass);
                knob.position.set(cx, railY, sgn * (sideZ + 0.026 * S));
                bedGroup.add(knob);
            }
        }
        railGeo.dispose();
        clampPostGeo.dispose();
        knobGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.halfL, L.deckY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.halfL, L.deckY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    const cargoXs = [-L.halfL * 0.56, 0, L.halfL * 0.56];
    for (let i = 0; i < cargoXs.length; i++) {
        addSocket(`cargo_slot_${i + 1}`, animGroup, [cargoXs[i], L.deckY + L.beltThick + 0.012 * S, 0], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }

    addAutoCollider(bedGroup, { name: 'col_conveyor_bed', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(driveGroup, { name: 'col_drive_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (archGroup) {
        addAutoCollider(archGroup, { name: 'col_scanner_arch', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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