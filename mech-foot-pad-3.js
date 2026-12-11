// Asset: mech_foot_pad | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Heavy articulated mech foot pad with 360° rotary ankle coupling, twin hydraulic toe dampers, rear heel stabilizer, and industrial telemetry.

export const meta = {
    id: 'mech_foot_pad',
    name: 'Heavy Mech Foot Pad',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'articulated_stabilizers'],
    sceneTags: ['mech', 'foot', 'pad', 'hydraulic', 'industrial', 'factory', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'tactical_olive', 'titan_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        padWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasGroundCleats: { type: 'boolean', group: 'structure', default: true },
        hasArmorShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Yellow Heavy', values: { colorway: 'hazard_yellow', accentColor: '', padWidth: 1.0, hasGroundCleats: true, hasArmorShroud: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Stripped Unit', values: { colorway: 'tactical_olive', accentColor: '', padWidth: 0.85, hasGroundCleats: false, hasArmorShroud: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Titan Wide-Stance Pad', values: { colorway: 'titan_white', accentColor: '', padWidth: 1.2, hasGroundCleats: true, hasArmorShroud: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Hangar Active', values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', padWidth: 1.05, hasGroundCleats: true, hasArmorShroud: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Exposed Frame Crawler', values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', padWidth: 1.1, hasGroundCleats: true, hasArmorShroud: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['mech_hydraulic_leg', 'mech_ankle_actuator', 'mech_hangar_gantry', 'mech_repair_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'tactical_olive', 'titan_white'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const padWidth = clamp(options.padWidth, 0.85, 1.2, 1.0);
    const hasGroundCleats = options.hasGroundCleats !== undefined ? Boolean(options.hasGroundCleats) : true;
    const hasArmorShroud = options.hasArmorShroud !== undefined ? Boolean(options.hasArmorShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, padWidth, hasGroundCleats, hasArmorShroud, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { armor: '#D89B28', frame: '#3A414A', rubber: '#22262E', chrome: '#C8D2DC', trim: '#D4A24C', glow: '#FF9E2C' },
        tactical_olive: { armor: '#4E6347', frame: '#333A42', rubber: '#1F2329', chrome: '#BCC6D0', trim: '#7A828E', glow: '#3FB950' },
        titan_white: { armor: '#DCE3EC', frame: '#3D4552', rubber: '#232830', chrome: '#D4DCE6', trim: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        W: 1.06 * padWidth * S,
        soleH: 0.11 * S,
        soleD: 1.04 * S,
        chassisW: 0.94 * padWidth * S,
        chassisH: 0.24 * S,
        chassisD: 0.88 * S,
        chassisY: 0.22 * S,
        chassisTopY: 0.34 * S,
        ankleZ: -0.02 * S,
        slewY: 0.35 * S,
        rSlew: 0.24 * S,
        rAnkleBall: 0.16 * S,
        ankleTopH: 0.44 * S,
        toeW: 0.34 * padWidth * S,
        toeH: 0.18 * S,
        toeD: 0.44 * S,
        toeX: 0.27 * padWidth * S,
        toePivotY: 0.14 * S,
        toePivotZ: 0.43 * S,
        heelW: 0.46 * padWidth * S,
        heelH: 0.17 * S,
        heelD: 0.36 * S,
        heelPivotY: 0.13 * S,
        heelPivotZ: -0.43 * S,
        portX: 0.50 * padWidth * S,
        portY: 0.23 * S,
        portZ: -0.22 * S,
        rGauge: 0.085 * S,
        rBeacon: 0.052 * S,
        rPistonCyl: 0.036 * S,
        rPistonRod: 0.020 * S,
        hasGroundCleats,
        hasArmorShroud
    });

    const matArmor = makeMat('mat_foot_armor', 'primary_surface', {
        color: pal.armor, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.36, metalness: 0.24, hdrMetalness: 0.48,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFrame = makeMat('mat_foot_frame', 'metal_hardware', {
        color: pal.frame, roughness: roleProfile.roughnessLadder.innerFrame || 0.42, metalness: 0.50, hdrMetalness: 0.84,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_foot_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: roleProfile.roughnessLadder.rubberTire || 0.88, metalness: 0.02,
        microKind: 'rubber', weathering: 'subtle'
    });
    const matChrome = makeMat('mat_foot_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: roleProfile.roughnessLadder.chromePiston || 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSlew = makeMat('mat_foot_slew', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_foot_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_foot_armor) matByName.mat_foot_armor.color.set(p.armor);
        if (matByName.mat_foot_frame) matByName.mat_foot_frame.color.set(p.frame);
        if (matByName.mat_foot_rubber) matByName.mat_foot_rubber.color.set(p.rubber);
        if (matByName.mat_foot_chrome) matByName.mat_foot_chrome.color.set(p.chrome);
        if (matByName.mat_foot_slew) matByName.mat_foot_slew.color.set(p.trim);
        if (matByName.mat_foot_beacon) {
            matByName.mat_foot_beacon.color.set(g);
            setDayEmissive(matByName.mat_foot_beacon, g, 0.30);
            setNightEmissive(matByName.mat_foot_beacon, g, 1.55);
        }
        if (matByName.mat_foot_gauge) {
            setDayEmissive(matByName.mat_foot_gauge, g, 0.22);
            setNightEmissive(matByName.mat_foot_gauge, g, 1.20);
        }
    });

    // Primary base: heavy molded rubber shock sole + tread lugs
    const soleMain = markNamedPart(makeMesh(
        'foot_sole_main',
        makeRoundedBox(L.W, L.soleH, L.soleD, 0.028 * S, 2, 2.5, 0.95),
        matRubber
    ));
    soleMain.position.set(0, L.soleH * 0.5, 0);
    animGroup.add(soleMain);

    const lugGeo = makeRoundedBox(L.W * 0.26, 0.036 * S, 0.16 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
            const lug = makeMesh(`foot_tread_lug_${sx > 0 ? 'l' : 'r'}_${i + 1}`, lugGeo, matRubber);
            lug.position.set(sx * (L.W * 0.34), 0.022 * S, (-0.30 + i * 0.30) * S);
            animGroup.add(lug);
        }
    }
    lugGeo.dispose();

    // Primary lower chassis: chamfered armored foot bed
    const chassis = markNamedPart(makeMesh(
        'foot_chassis_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.036 * S, 2, 2.55, 0.93)),
        matFrame
    ));
    chassis.position.set(0, L.chassisY, 0);
    animGroup.add(chassis);

    // Top-front sloped armor deck plate
    const frontDeck = markNamedPart(makeMesh(
        'foot_front_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 0.80, 0.065 * S, 0.28 * S, 0.018 * S, 2, 2.5)),
        matArmor
    ));
    frontDeck.position.set(0, L.chassisTopY + 0.024 * S, 0.27 * S);
    animGroup.add(frontDeck);

    // Front stencil decal on unobstructed top-front deck
    const matStencil = makeCanvasDecal('mat_foot_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A924';
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 24, 0);
            ctx2d.lineTo(x + 24 - 38, 38); ctx2d.lineTo(x - 38, 38);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#F0F4F8';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MECH-04 PAD', w * 0.5, h * 0.58, w - 40);
        ctx2d.fillStyle = '#A8B4C2';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('MAX LOAD 85T · HYD', w * 0.5, h * 0.84, w - 40);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.10 });
    mountSurfaceDecal('foot_deck_stencil', frontDeck, matStencil, [L.chassisW * 0.62, 0.19 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Lateral recessed inspection bays (+X and -X)
    const sideBayGeoL = makeRecessedPanel(0.06 * S, 0.16 * S, 0.44 * S, 0.025 * S, 0.032 * S, 0.008 * S, { upAxis: '+x' });
    const sideBayL = markNamedPart(makeMesh('foot_side_bay_l', sideBayGeoL, matArmor));
    sideBayL.position.set(L.chassisW * 0.5 + 0.012 * S, L.chassisY, 0.02 * S);
    const sideBayGeoR = makeRecessedPanel(0.06 * S, 0.16 * S, 0.44 * S, 0.025 * S, 0.032 * S, 0.008 * S, { upAxis: '-x' });
    const sideBayR = markNamedPart(makeMesh('foot_side_bay_r', sideBayGeoR, matArmor));
    sideBayR.position.set(-L.chassisW * 0.5 - 0.012 * S, L.chassisY, 0.02 * S);
    animGroup.add(sideBayL, sideBayR);
    sideBayGeoL.dispose();
    sideBayGeoR.dispose();

    // Rear hydraulic accumulator tank & flanged pipe ports (back_34 detail)
    const tankGeo = makeLatheProfile([
        [0, -0.22 * S], [0.068 * S, -0.22 * S], [0.082 * S, -0.19 * S],
        [0.082 * S, 0.19 * S], [0.068 * S, 0.22 * S], [0, 0.22 * S]
    ], 14);
    tankGeo.rotateZ(Math.PI * 0.5);
    const rearTank = markNamedPart(makeMesh('foot_rear_accumulator', tankGeo, matArmor));
    rearTank.position.set(0, L.chassisY + 0.06 * S, -L.chassisD * 0.5 - 0.035 * S);
    animGroup.add(rearTank);
    tankGeo.dispose();

    const tankClampGeo = makeRoundedBox(0.045 * S, 0.175 * S, 0.175 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const clampMesh = makeMesh(`foot_tank_clamp_${sx > 0 ? 'l' : 'r'}`, tankClampGeo, matFrame);
        clampMesh.position.set(sx * 0.13 * S, L.chassisY + 0.06 * S, -L.chassisD * 0.5 - 0.035 * S);
        animGroup.add(clampMesh);
    }
    tankClampGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.085 * S, 0.026 * S],
        [0.064 * S, 0.026 * S], [0.064 * S, 0.105 * S], [0, 0.105 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`foot_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.chassisW * 0.46), L.portY, L.portZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Central 360-degree rotary ankle slew-ring & gimbal coupling (rotary_mechanism core)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, L.ankleZ], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(16, L.rSlew, L.rSlew * 0.84, 0.48), 0.068 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewGear = markNamedPart(makeMesh('foot_ankle_slew_ring', slewGearGeo, matSlew));
    slewGear.position.set(0, 0.034 * S, 0);
    turretYawPivot.add(slewGear);
    slewGearGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0.055 * S], [0.195 * S, 0.055 * S], [0.195 * S, 0.115 * S],
        [0.165 * S, 0.145 * S], [0.165 * S, 0.20 * S], [0, 0.20 * S]
    ], 16);
    turretYawPivot.add(markNamedPart(makeMesh('foot_ankle_collar', collarGeo, matFrame)));
    collarGeo.dispose();

    const ballGeo = new THREE.SphereGeometry(L.rAnkleBall, 14, 12);
    const ankleBall = markNamedPart(makeMesh('foot_ankle_ball_joint', ballGeo, matChrome));
    ankleBall.position.set(0, 0.24 * S, 0);
    turretYawPivot.add(ankleBall);
    ballGeo.dispose();

    const yokeBase = markNamedPart(makeMesh(
        'foot_ankle_yoke',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.11 * S, 0.24 * S, 0.022 * S, 2, 2.5)),
        matArmor
    ));
    yokeBase.position.set(0, 0.365 * S, 0);
    turretYawPivot.add(yokeBase);

    const flangeTopGeo = makeLatheProfile([
        [0, 0.405 * S], [0.135 * S, 0.405 * S], [0.135 * S, 0.445 * S],
        [0.095 * S, 0.445 * S], [0.095 * S, 0.475 * S], [0, 0.475 * S]
    ], 14);
    turretYawPivot.add(makeMesh('foot_shin_coupler_flange', flangeTopGeo, matSlew));
    flangeTopGeo.dispose();

    const trunnionGeo = makeRoundedBox(0.055 * S, 0.15 * S, 0.13 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const clevis = makeMesh(`foot_ankle_trunnion_${sx > 0 ? 'l' : 'r'}`, trunnionGeo, matFrame);
        clevis.position.set(sx * 0.155 * S, 0.275 * S, 0);
        turretYawPivot.add(clevis);
    }
    trunnionGeo.dispose();

    if (L.hasArmorShroud) {
        const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.14 * S, 0.10 * S, 0.020 * S, 2, 2.5));
        const shroudF = markNamedPart(makeMesh('foot_ankle_shroud_front', shroudGeo, matArmor));
        shroudF.position.set(0, 0.245 * S, 0.175 * S);
        const shroudB = makeMesh('foot_ankle_shroud_rear', shroudGeo, matArmor);
        shroudB.position.set(0, 0.245 * S, -0.175 * S);
        turretYawPivot.add(shroudF, shroudB);
        shroudGeo.dispose();
    }

    // Articulated Twin Front Toe Pads + Hydraulic Dampers
    const toeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.toeW, L.toeH, L.toeD, 0.028 * S, 2, 2.55, 0.86));
    const toeSoleGeo = makeRoundedBox(L.toeW * 1.04, 0.068 * S, L.toeD * 1.02, 0.016 * S, 2, 2.5);
    const hingePinGeo = makeLatheProfile([
        [0, -L.toeW * 0.44], [0.044 * S, -L.toeW * 0.44], [0.044 * S, L.toeW * 0.44], [0, L.toeW * 0.44]
    ], 10);
    hingePinGeo.rotateZ(Math.PI * 0.5);
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.125 * S, 0.012 * S, 1, 2.6, 0.72));
    const knuckleGuardGeo = makeRoundedBox(L.toeW * 0.78, 0.062 * S, 0.14 * S, 0.014 * S, 1, 2.5);
    const toeLedGeo = makeRoundedBox(L.toeW * 0.44, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.5);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const toePivot = markNamedPart(mountPivotAtLocal(`toe_${tag}_pivot`, animGroup, [sgn * L.toeX, L.toePivotY, L.toePivotZ], {
            role: 'toe_stabilizer', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-18, 22] }
        }));

        const toeCap = markNamedPart(makeMesh(`foot_toe_armor_${tag}`, toeCapGeo, matArmor));
        toeCap.position.set(0, 0.015 * S, L.toeD * 0.42);
        const toeSole = makeMesh(`foot_toe_sole_${tag}`, toeSoleGeo, matRubber);
        toeSole.position.set(0, -L.toePivotY + 0.034 * S, L.toeD * 0.42);
        const toePin = makeMesh(`foot_toe_hinge_${tag}`, hingePinGeo, matChrome);
        toePin.position.set(0, 0, 0);
        const toeLed = makeMesh(`foot_toe_indicator_${tag}`, toeLedGeo, matGlow, false);
        toeLed.position.set(0, 0.015 * S, L.toeD * 0.92 + 0.006 * S);
        toePivot.add(toeCap, toeSole, toePin, toeLed);

        if (L.hasArmorShroud) {
            const kGuard = makeMesh(`foot_toe_guard_${tag}`, knuckleGuardGeo, matFrame);
            kGuard.position.set(0, 0.105 * S, L.toeD * 0.18);
            toePivot.add(kGuard);
        }

        if (L.hasGroundCleats) {
            for (const cx of [-1, 1]) {
                const cleat = makeMesh(`foot_toe_cleat_${tag}_${cx > 0 ? 'i' : 'o'}`, cleatGeo, matFrame);
                cleat.position.set(cx * (L.toeW * 0.28), -L.toePivotY + 0.046 * S, L.toeD * 0.94);
                toePivot.add(cleat);
            }
        }

        buildTelescopingPiston(
            `toe_${tag}_piston`,
            animGroup, [sgn * L.toeX, L.chassisTopY - 0.02 * S, L.toePivotZ - 0.18 * S],
            toePivot, [0, 0.095 * S, L.toeD * 0.56],
            [L.rPistonCyl, L.rPistonRod],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.022 * S, maxStrokeRatio: 1.45 }
        );
        void idx;
    }
    toeCapGeo.dispose();
    toeSoleGeo.dispose();
    hingePinGeo.dispose();
    knuckleGuardGeo.dispose();
    toeLedGeo.dispose();

    // Articulated Rear Heel Stabilizer Spur + Hydraulic Damper
    const heelPivot = markNamedPart(mountPivotAtLocal('heel_pivot', animGroup, [0, L.heelPivotY, L.heelPivotZ], {
        role: 'heel_stabilizer', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 18] }
    }));
    const heelArmor = markNamedPart(makeMesh(
        'foot_heel_armor',
        bakeConvexEdgeHighlight(makeRoundedBox(L.heelW, L.heelH, L.heelD, 0.026 * S, 2, 2.55, 0.88)),
        matArmor
    ));
    heelArmor.position.set(0, 0.012 * S, -L.heelD * 0.42);
    const heelSole = makeMesh(
        'foot_heel_sole',
        makeRoundedBox(L.heelW * 1.04, 0.064 * S, L.heelD * 1.02, 0.016 * S, 2, 2.5),
        matRubber
    );
    heelSole.position.set(0, -L.heelPivotY + 0.032 * S, -L.heelD * 0.42);
    const heelPinGeo = makeLatheProfile([
        [0, -L.heelW * 0.46], [0.044 * S, -L.heelW * 0.46], [0.044 * S, L.heelW * 0.46], [0, L.heelW * 0.46]
    ], 10);
    heelPinGeo.rotateZ(Math.PI * 0.5);
    const heelPin = makeMesh('foot_heel_hinge', heelPinGeo, matChrome);
    heelPivot.add(heelArmor, heelSole, heelPin);
    heelPinGeo.dispose();

    if (L.hasGroundCleats) {
        for (const cx of [-1, 1]) {
            const hCleat = makeMesh(`foot_heel_cleat_${cx > 0 ? 'l' : 'r'}`, cleatGeo, matFrame);
            hCleat.position.set(cx * (L.heelW * 0.30), -L.heelPivotY + 0.044 * S, -L.heelD * 0.92);
            heelPivot.add(hCleat);
        }
        const outriggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.08 * S, 0.28 * S, 0.016 * S, 2, 2.5));
        for (const sx of [-1, 1]) {
            const outrigger = makeMesh(`foot_side_outrigger_${sx > 0 ? 'l' : 'r'}`, outriggerGeo, matFrame);
            outrigger.position.set(sx * (L.W * 0.5 + 0.055 * S), 0.042 * S, 0.02 * S);
            animGroup.add(outrigger);
        }
        outriggerGeo.dispose();
    }
    cleatGeo.dispose();

    buildTelescopingPiston(
        'heel_piston',
        animGroup, [0, L.chassisTopY - 0.01 * S, L.heelPivotZ + 0.16 * S],
        heelPivot, [0, 0.088 * S, -L.heelD * 0.56],
        [L.rPistonCyl, L.rPistonRod],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.022 * S, maxStrokeRatio: 1.45 }
    );

    // Hero Asymmetry (strictly outside 360-deg turret_yaw_pivot sweep cylinder):
    // Left-rear (+X, -Z): circular hydraulic pressure gauge pod
    const gaugePodGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.075 * S], [L.rGauge * 0.98, 0.095 * S], [0, 0.095 * S]
    ], 16);
    const gaugePod = markNamedPart(makeMesh('foot_pressure_gauge_pod', gaugePodGeo, matFrame));
    gaugePod.position.set(L.chassisW * 0.40, L.chassisTopY - 0.01 * S, -L.chassisD * 0.35);
    animGroup.add(gaugePod);
    gaugePodGeo.dispose();

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.011 * S, 8, 16);
    gaugeRimGeo.rotateX(Math.PI * 0.5);
    const gaugeRim = makeMesh('foot_gauge_bezel', gaugeRimGeo, matChrome);
    gaugeRim.position.set(L.chassisW * 0.40, L.chassisTopY + 0.088 * S, -L.chassisD * 0.35);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matGauge = makeCanvasDecal('mat_foot_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 0.75, Math.PI * 1.65); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 1.65, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.32); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.45);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('foot_pressure_gauge_dial', gaugePod, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Right-rear (-X, -Z): telemetry status beacon & protective cage
    const beaconX = -L.chassisW * 0.40;
    const beaconZ = -L.chassisD * 0.35;
    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.055 * S], [0.050 * S, 0.085 * S], [0, 0.085 * S]
    ], 12);
    const beaconBase = makeMesh('foot_beacon_pedestal', beaconBaseGeo, matFrame);
    beaconBase.position.set(beaconX, L.chassisTopY - 0.01 * S, beaconZ);
    const beaconDome = markNamedPart(makeMesh('foot_status_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlow, false));
    beaconDome.position.set(beaconX, L.chassisTopY + 0.095 * S, beaconZ);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    makeStrutBetween(
        'foot_beacon_guard_a',
        [beaconX - 0.062 * S, L.chassisTopY, beaconZ],
        [beaconX + 0.062 * S, L.chassisTopY + 0.165 * S, beaconZ],
        0.009 * S, matChrome, { embed: 0.012 * S, parent: animGroup }
    );
    makeStrutBetween(
        'foot_beacon_guard_b',
        [beaconX + 0.062 * S, L.chassisTopY, beaconZ],
        [beaconX - 0.062 * S, L.chassisTopY + 0.165 * S, beaconZ],
        0.009 * S, matChrome, { embed: 0.012 * S, parent: animGroup }
    );

    // Tertiary hardware: chunky corner hex bolts
    const boltGeo = makeRoundedBox(0.048 * S, 0.030 * S, 0.048 * S, 0.009 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`foot_chassis_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.chassisW * 0.41), L.chassisTopY + 0.012 * S, sz * (L.chassisD * 0.18));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    addSocket('port_a', animGroup, [-L.portX, L.portY, L.portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, L.portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_foot_pad_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_ankle_gimbal', type: 'capsule', parentNode: turretYawPivot, layer: 'mechanism' });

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