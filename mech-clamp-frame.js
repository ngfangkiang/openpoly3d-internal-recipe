// Asset: mech_clamp_frame | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'mech_clamp_frame',
    name: 'Mech Clamp Frame',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hydraulic_clamps', 'pipe_ports'],
    sceneTags: ['mech', 'clamp', 'frame', 'hangar', 'gantry', 'factory', 'hydraulic', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'hangar_steel', 'mecha_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clampOpen: { type: 'number', group: 'proportion', default: 0.25, min: 0.0, max: 1.0, step: 0.05 },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasOverheadHoist: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Amber Clamp Bay',
            values: { colorway: 'hazard_amber', accentColor: '', clampOpen: 0.25, teethCount: 12, hasOverheadHoist: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Locked Frame',
            values: { colorway: 'hangar_steel', accentColor: '', clampOpen: 0.0, teethCount: 8, hasOverheadHoist: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Cobalt Gantry',
            values: { colorway: 'mecha_cobalt', accentColor: '', clampOpen: 0.45, teethCount: 16, hasOverheadHoist: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Bay',
            values: { colorway: 'hazard_amber', accentColor: '#00E5FF', clampOpen: 0.15, teethCount: 12, hasOverheadHoist: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Release Maintenance',
            values: { colorway: 'hangar_steel', accentColor: '#FF9E2C', clampOpen: 0.85, teethCount: 14, hasOverheadHoist: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['heavy_combat_mech', 'mech_hangar_gantry', 'hydraulic_service_arm', 'industrial_power_conduit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'hangar_steel', 'mecha_cobalt'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clampOpen = clamp(options.clampOpen, 0.0, 1.0, 0.25);
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const hasOverheadHoist = options.hasOverheadHoist !== undefined ? Boolean(options.hasOverheadHoist) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, clampOpen, teethCount, hasOverheadHoist, nightMode, scale: S });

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
        hazard_amber: { housing: '#D69329', frame: '#3A414A', gear: '#C8A24A', base: '#282D36', rubber: '#22262E', glow: '#FF9E2C' },
        hangar_steel: { housing: '#6C7A89', frame: '#323842', gear: '#B8C4D0', base: '#242930', rubber: '#1F232A', glow: '#00E5FF' },
        mecha_cobalt: { housing: '#2F6FD6', frame: '#2E3540', gear: '#D4A24C', base: '#222832', rubber: '#1E2229', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 2.10 * S,
        baseH: 0.18 * S,
        baseD: 1.46 * S,
        colX: 0.82 * S,
        colW: 0.26 * S,
        colH: 1.92 * S,
        colD: 0.34 * S,
        colZ: -0.22 * S,
        beamY: 2.04 * S,
        beamH: 0.28 * S,
        beamD: 0.40 * S,
        clampY: 1.18 * S,
        clampZ: -0.02 * S,
        armLen: 0.62 * S,
        rGear: 0.24 * S,
        rRotor: 0.22 * S,
        rTank: 0.14 * S,
        portY: 0.50 * S,
        clampAngleRad: (0.10 + clampOpen * 0.62)
    });

    const matHousing = makeMat('mat_clamp_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.56,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_clamp_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matGear = makeMat('mat_clamp_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRotor = makeMat('mat_clamp_rotor', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_clamp_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBase = makeMat('mat_clamp_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_clamp_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_clamp_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_clamp_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_clamp_housing) matByName.mat_clamp_housing.color.set(p.housing);
        if (matByName.mat_clamp_frame) matByName.mat_clamp_frame.color.set(p.frame);
        if (matByName.mat_clamp_gear) matByName.mat_clamp_gear.color.set(p.gear);
        if (matByName.mat_clamp_rotor) matByName.mat_clamp_rotor.color.set(p.gear);
        if (matByName.mat_clamp_beacon) {
            matByName.mat_clamp_beacon.color.set(g);
            setDayEmissive(matByName.mat_clamp_beacon, g, 0.28);
            setNightEmissive(matByName.mat_clamp_beacon, g, 1.55);
        }
    });

    // 1. Heavy Anchored Base Deck & Recessed Footpad Bay
    const baseSlab = markNamedPart(makeMesh('clamp_base_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, 2.5)), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const bayPad = markNamedPart(makeMesh('clamp_bay_pad', makeRecessedPanel(1.24 * S, 0.05 * S, 0.94 * S, 0.08 * S, 0.025 * S, 0.012 * S, { upAxis: '+y' }), matFrame));
    bayPad.position.set(0, L.baseH + 0.015 * S, 0.14 * S);
    animGroup.add(bayPad);

    const matDeckStencil = makeCanvasDecal('mat_clamp_deck_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6A82E';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = 0; i < 8; i++) {
            ctx2d.fillRect(36 + i * 56, h - 54, 30, 22);
        }
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MECH BAY 01', w * 0.5, h * 0.44, w - 80);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('LOCK ZONE // MAX 85T', w * 0.5, h * 0.64, w - 80);
    }, { width: 512, height: 384, roughness: 0.72, metalness: 0.08 });
    mountSurfaceDecal('clamp_bay_stencil', bayPad, matDeckStencil, [0.96 * S, 0.70 * S], {
        face: '+y', surfaceOffset: 0.005 * S, insideRecess: true, recessDepth: 0.025 * S, parent: animGroup
    });

    const anchorBoltGeo = makeRoundedBox(0.085 * S, 0.05 * S, 0.085 * S, 0.014 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`clamp_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.44), L.baseH + 0.018 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    // 2. Twin Gantry Upright Columns, Gussets, Rear Bracing & Overhead Crossbeam
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colD, 0.032 * S, 2, 2.45));
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.14 * S, 0.22 * S, L.colD + 0.16 * S, 0.028 * S, 2, 2.5));
    const ribGeo = makeRoundedBox(0.06 * S, 0.18 * S, 0.12 * S, 0.012 * S, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plinth = makeMesh(`clamp_col_plinth_${tag}`, plinthGeo, matFrame);
        plinth.position.set(sgn * L.colX, L.baseH + 0.095 * S, L.colZ);
        animGroup.add(plinth);

        const col = markNamedPart(makeMesh(`clamp_column_${tag}`, colGeo, matHousing));
        col.position.set(sgn * L.colX, L.baseH + L.colH * 0.5 - 0.02 * S, L.colZ);
        animGroup.add(col);

        for (let r = 0; r < 3; r++) {
            const rib = makeMesh(`clamp_col_rib_${tag}_${r + 1}`, ribGeo, matFrame);
            rib.position.set(sgn * L.colX, L.baseH + 0.44 * S + r * 0.46 * S, L.colZ - L.colD * 0.5 - 0.03 * S);
            animGroup.add(rib);
        }

        // Front & rear diagonal stability struts from base to column
        makeStrutBetween(`clamp_col_brace_f_${tag}`, [sgn * L.colX, L.baseH + 0.02 * S, L.colZ + 0.42 * S], [sgn * L.colX, L.baseH + 0.68 * S, L.colZ + 0.10 * S], 0.042 * S, matFrame, { embed: 0.025 * S, parent: animGroup });
        makeStrutBetween(`clamp_col_brace_b_${tag}`, [sgn * L.colX, L.baseH + 0.02 * S, L.colZ - 0.36 * S], [sgn * L.colX, L.baseH + 0.62 * S, L.colZ - 0.10 * S], 0.038 * S, matFrame, { embed: 0.025 * S, parent: animGroup });
    }
    colGeo.dispose();
    plinthGeo.dispose();
    ribGeo.dispose();

    // Rear structural X-bracing & power manifold box (back_34 detail)
    makeStrutBetween('clamp_rear_x_a', [-L.colX, L.baseH + 0.32 * S, L.colZ - 0.14 * S], [L.colX, L.beamY - 0.18 * S, L.colZ - 0.14 * S], 0.036 * S, matFrame, { embed: 0.03 * S, parent: animGroup });
    makeStrutBetween('clamp_rear_x_b', [L.colX, L.baseH + 0.32 * S, L.colZ - 0.14 * S], [-L.colX, L.beamY - 0.18 * S, L.colZ - 0.14 * S], 0.036 * S, matFrame, { embed: 0.03 * S, parent: animGroup });

    const rearBox = markNamedPart(makeMesh('clamp_rear_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.52 * S, 0.28 * S, 0.028 * S, 2, 2.5)), matFrame));
    rearBox.position.set(0, L.baseH + 0.25 * S, L.colZ - 0.26 * S);
    animGroup.add(rearBox);

    const louverGeo = makeRoundedBox(0.68 * S, 0.032 * S, 0.05 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const lv = makeMesh(`clamp_rear_louver_${i + 1}`, louverGeo, matHousing);
        lv.position.set(0, L.baseH + 0.11 * S + i * 0.095 * S, L.colZ - 0.40 * S);
        animGroup.add(lv);
    }
    louverGeo.dispose();

    // Standard Pipe Flanges (port_a / port_b) on left/right lower column bases
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.04 * S], [0.115 * S, 0.04 * S],
        [0.115 * S, 0.16 * S], [0.08 * S, 0.16 * S], [0.08 * S, 0.03 * S], [0, 0.03 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const portMesh = makeMesh(`clamp_pipe_port_${tag}`, flangeGeo, matFrame);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.colX + L.colW * 0.5 - 0.02 * S), L.portY, L.colZ);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // Overhead Crossbeam Gantry
    const topBeam = markNamedPart(makeMesh('clamp_overhead_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.colX * 2 + L.colW + 0.18 * S, L.beamH, L.beamD, 0.036 * S, 2, 2.45)), matHousing));
    topBeam.position.set(0, L.beamY, L.colZ);
    animGroup.add(topBeam);

    const beamCap = makeMesh('clamp_beam_trim', makeRoundedBox(L.colX * 2 - 0.08 * S, 0.06 * S, L.beamD + 0.05 * S, 0.014 * S, 1, 2.5), matFrame);
    beamCap.position.set(0, L.beamY + L.beamH * 0.5 + 0.015 * S, L.colZ);
    animGroup.add(beamCap);

    // Overhead Front Drive Gear (Mandatory rotary_mechanism gear_pivot, centered at [0,0,0], radial_z AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.beamY, L.colZ + L.beamD * 0.5 + 0.07 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(teethCount, L.rGear, L.rGear * 0.78, 0.46), 0.09 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('clamp_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.075 * S], [0.09 * S, -0.075 * S], [0.09 * S, 0.075 * S], [0, 0.075 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('clamp_drive_hub', gearHubGeo, matFrame));
    gearHubGeo.dispose();

    // 3. Articulated Dual Hydraulic Clamping Arms (Nested Parent->Child + Coupled Telescoping Pistons)
    const armBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.20 * S, L.armLen, 0.024 * S, 2, 2.45));
    const wristCollarGeo = makeLatheProfile([[0, -0.12 * S], [0.095 * S, -0.12 * S], [0.095 * S, 0.12 * S], [0, 0.12 * S]], 12);
    const jawPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.34 * S, 0.30 * S, 0.022 * S, 2, 2.4));
    const padGeo = makeRoundedBox(0.065 * S, 0.28 * S, 0.24 * S, 0.018 * S, 2, 2.3);
    const lockLedGeo = makeRoundedBox(0.04 * S, 0.10 * S, 0.04 * S, 0.008 * S, 1, 2.5);

    let leftJawPivot = null;
    let rightJawPivot = null;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        // Column mounting trunnion bracket
        const trunnion = makeMesh(`clamp_trunnion_${tag}`, makeRoundedBox(0.16 * S, 0.32 * S, 0.22 * S, 0.02 * S, 1, 2.5), matFrame);
        trunnion.position.set(sgn * (L.colX - 0.12 * S), L.clampY, L.clampZ);
        animGroup.add(trunnion);

        // Zeroed Arm Shoulder Pivot (Y-axis swing)
        const armPivot = markNamedPart(mountPivotAtLocal(`clamp_arm_${tag}_pivot`, animGroup, [sgn * (L.colX - 0.14 * S), L.clampY, L.clampZ + 0.04 * S], {
            role: 'clamp_arm', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [-45, 30] : [-30, 45] }
        }));

        // Preview clampOpen angle sunk strictly into child offset group
        const armOffset = makeOffsetGroup(armPivot, `clamp_arm_${tag}_offset`, { rot: [0, sgn * L.clampAngleRad, 0] });

        const shoulderPin = makeMesh(`clamp_shoulder_pin_${tag}`, wristCollarGeo, matChrome);
        shoulderPin.position.set(0, 0, 0);
        armOffset.add(shoulderPin);

        const armBoom = makeMesh(`clamp_arm_boom_${tag}`, armBeamGeo, matHousing);
        armBoom.position.set(0, 0, L.armLen * 0.5);
        armOffset.add(armBoom);

        const lockLed = makeMesh(`clamp_arm_led_${tag}`, lockLedGeo, matGlow, false);
        lockLed.position.set(sgn * 0.065 * S, 0, L.armLen * 0.55);
        armOffset.add(lockLed);

        // Nested Wrist / Restraint Jaw Pivot
        const jawPivot = markNamedPart(mountPivotAtLocal(`clamp_jaw_${tag}_pivot`, armOffset, [0, 0, L.armLen], {
            role: 'clamp_jaw', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-35, 35] }
        }));
        const jawOffset = makeOffsetGroup(jawPivot, `clamp_jaw_${tag}_offset`, { rot: [0, -sgn * (0.28 + L.clampAngleRad * 0.55), 0] });

        const wristPin = makeMesh(`clamp_wrist_pin_${tag}`, wristCollarGeo, matFrame);
        jawOffset.add(wristPin);

        const jawPlate = makeMesh(`clamp_jaw_plate_${tag}`, jawPlateGeo, matFrame);
        jawPlate.position.set(-sgn * 0.05 * S, 0, 0.13 * S);
        jawOffset.add(jawPlate);

        const jawPad = makeMesh(`clamp_jaw_pad_${tag}`, padGeo, matRubber);
        jawPad.position.set(-sgn * 0.105 * S, 0, 0.13 * S);
        jawOffset.add(jawPad);

        if (sgn > 0) leftJawPivot = jawOffset;
        else rightJawPivot = jawOffset;

        // Coupled Telescoping Hydraulic Piston bridging Column -> Clamp Arm
        buildTelescopingPiston(
            `clamp_piston_${tag}`,
            animGroup,
            [sgn * (L.colX + 0.04 * S), L.clampY + 0.15 * S, L.colZ + 0.08 * S],
            armOffset,
            [sgn * 0.06 * S, 0.15 * S, L.armLen * 0.54],
            [0.042 * S, 0.024 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 1.85 }
        );
    }
    armBeamGeo.dispose();
    wristCollarGeo.dispose();
    jawPlateGeo.dispose();
    padGeo.dispose();
    lockLedGeo.dispose();

    // 4. Hero Asymmetry: Left Telemetry Control Console (+X) & Right Hydraulic Accumulator Tank (-X)
    const consoleBody = markNamedPart(makeMesh('clamp_control_console', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.62 * S, 0.28 * S, 0.024 * S, 2, 2.5)), matFrame));
    consoleBody.position.set(L.colX + L.colW * 0.5 + 0.14 * S, L.baseH + 0.88 * S, L.colZ + 0.04 * S);
    animGroup.add(consoleBody);

    const screenRecess = makeMesh('clamp_console_bezel', makeRecessedPanel(0.24 * S, 0.22 * S, 0.05 * S, 0.022 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }), matHousing);
    screenRecess.position.set(L.colX + L.colW * 0.5 + 0.14 * S, L.baseH + 1.00 * S, L.colZ + 0.17 * S);
    animGroup.add(screenRecess);

    const matScreen = makeCanvasDecal('mat_clamp_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('CLAMP SYS', 34, 78, w - 68);
        ctx2d.fillStyle = '#56D364';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('HYD: 240 BAR', 34, 134, w - 68);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.fillRect(34, 166, w - 120, 22);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(34, 204, w - 170, 22);
    }, {
        width: 384, height: 288, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('clamp_console_screen', screenRecess, matScreen, [0.19 * S, 0.17 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Right Hydraulic Accumulator Tank + Circular Pressure Gauge (-X)
    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.85, 0], [L.rTank, 0.05 * S], [L.rTank, 0.62 * S],
        [L.rTank * 0.85, 0.68 * S], [0.05 * S, 0.72 * S], [0, 0.72 * S]
    ], 16);
    const tank = markNamedPart(makeMesh('clamp_hyd_tank', tankGeo, matHousing));
    tank.position.set(-(L.colX + L.colW * 0.5 + 0.15 * S), L.baseH + 0.66 * S, L.colZ);
    animGroup.add(tank);
    tankGeo.dispose();

    const tankClampGeo = makeRoundedBox(0.32 * S, 0.055 * S, 0.30 * S, 0.012 * S, 1, 2.5);
    for (const dy of [0.18, 0.50]) {
        const band = makeMesh(`clamp_tank_band_${dy > 0.3 ? 'top' : 'bot'}`, tankClampGeo, matFrame);
        band.position.set(-(L.colX + L.colW * 0.5 + 0.10 * S), L.baseH + 0.66 * S + dy * S, L.colZ);
        animGroup.add(band);
    }
    tankClampGeo.dispose();

    // Circular Pressure Dial Housing on front of Accumulator Tank
    const dialGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.045 * S], [0.08 * S, 0.05 * S], [0, 0.05 * S]], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialBody = makeMesh('clamp_pressure_dial', dialGeo, matFrame);
    dialBody.position.set(-(L.colX + L.colW * 0.5 + 0.15 * S), L.baseH + 1.00 * S, L.colZ + L.rTank - 0.01 * S);
    animGroup.add(dialBody);
    dialGeo.dispose();

    const matGauge = makeCanvasDecal('mat_clamp_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.15); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.30); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('clamp_gauge_face', dialBody, matGauge, [0.145 * S, 0.145 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Armored Hydraulic Hose connecting Tank -> Rear Manifold
    const hosePts = [
        [-(L.colX + L.colW * 0.5 + 0.15 * S), L.baseH + 0.72 * S, L.colZ - 0.04 * S],
        [-(L.colX + 0.10 * S), L.baseH + 0.48 * S, L.colZ - 0.24 * S],
        [-0.36 * S, L.baseH + 0.34 * S, L.colZ - 0.26 * S]
    ];
    animGroup.add(makeMesh('clamp_hyd_hose', makeTaperedTube(hosePts, 0.032 * S, 12, 8), matRubber));

    // 5. Optional Overhead Rotary Hoist & Floodlight Gantry (Structure Knob)
    if (hasOverheadHoist) {
        const hoistBase = makeMesh('clamp_hoist_pedestal', makeLatheProfile([[0, 0], [0.24 * S, 0], [0.22 * S, 0.10 * S], [0, 0.10 * S]], 16), matFrame);
        hoistBase.position.set(0, L.beamY + L.beamH * 0.5 + 0.03 * S, L.colZ);
        animGroup.add(hoistBase);

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.beamY + L.beamH * 0.5 + 0.16 * S, L.colZ], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = makeLatheProfile([[0, -0.05 * S], [L.rRotor, -0.05 * S], [L.rRotor, 0.05 * S], [0.10 * S, 0.08 * S], [0, 0.08 * S]], 16);
        rotorPivot.add(markNamedPart(makeMesh('clamp_hoist_rotor', ringGeo, matRotor)));
        ringGeo.dispose();

        const beaconCore = makeMesh('clamp_top_beacon_core', new THREE.SphereGeometry(0.068 * S, 12, 10), matGlow, false);
        beaconCore.position.set(0, 0.11 * S, 0);
        const beaconDome = makeMesh('clamp_top_beacon_dome', new THREE.SphereGeometry(0.095 * S, 12, 10), matGlass, false);
        beaconDome.position.set(0, 0.11 * S, 0);
        rotorPivot.add(beaconCore, beaconDome);

        // Twin overhead work floodlights (strictly outside 360-deg rotor sweep cylinder)
        const lampHeadGeo = makeRoundedBox(0.20 * S, 0.12 * S, 0.14 * S, 0.02 * S, 1, 2.5);
        const lampLensGeo = makeRoundedBox(0.15 * S, 0.075 * S, 0.03 * S, 0.008 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = makeMesh(`clamp_lamp_post_${tag}`, makeRoundedBox(0.05 * S, 0.18 * S, 0.05 * S, 0.01 * S, 1, 2.5), matFrame);
            post.position.set(sgn * 0.66 * S, L.beamY + L.beamH * 0.5 + 0.10 * S, L.colZ + 0.06 * S);
            const lamp = makeMesh(`clamp_floodlight_${tag}`, lampHeadGeo, matFrame);
            lamp.position.set(sgn * 0.66 * S, L.beamY + L.beamH * 0.5 + 0.21 * S, L.colZ + 0.09 * S);
            lamp.rotation.x = 0.28;
            const lens = makeMesh(`clamp_flood_lens_${tag}`, lampLensGeo, matGlow, false);
            lens.position.set(0, 0, 0.068 * S);
            lamp.add(lens);
            animGroup.add(post, lamp);
        }
        lampHeadGeo.dispose();
        lampLensGeo.dispose();
    }

    // 6. Standard Sockets & Low-Poly Analytical Colliders
    addSocket('port_a', animGroup, [-(L.colX + L.colW * 0.5 + 0.14 * S), L.portY, L.colZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [(L.colX + L.colW * 0.5 + 0.14 * S), L.portY, L.colZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    if (leftJawPivot) addSocket('claw_tip_l', leftJawPivot, [-0.12 * S, 0, 0.13 * S], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    if (rightJawPivot) addSocket('claw_tip_r', rightJawPivot, [0.12 * S, 0, 0.13 * S], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addAutoCollider(baseSlab, { name: 'col_clamp_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(topBeam, { name: 'col_clamp_gantry_top', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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