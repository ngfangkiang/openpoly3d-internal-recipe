// Asset: carbon_fishing_rod | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi high-modulus carbon fishing rod with spinning reel, ceramic line guides, and skinned lure rig.

export const meta = {
    id: 'carbon_fishing_rod',
    name: 'Carbon Fishing Rod',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'rotary_reel', 'lure_tackle'],
    sceneTags: ['fishing', 'rod', 'carbon', 'tool', 'outdoor', 'sport', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pro_cobalt', options: ['pro_cobalt', 'stealth_gold', 'crimson_sport'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rodLength: { type: 'number', group: 'proportion', default: 1.42, min: 1.15, max: 1.75, step: 0.10 },
        reelSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasLureRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro Cobalt Carbon', values: { colorway: 'pro_cobalt', accentColor: '', rodLength: 1.42, reelSize: 1.0, hasLureRig: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ultralight Stream Rod', values: { colorway: 'stealth_gold', accentColor: '', rodLength: 1.15, reelSize: 0.85, hasLureRig: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Offshore Surf Caster', values: { colorway: 'crimson_sport', accentColor: '', rodLength: 1.75, reelSize: 1.20, hasLureRig: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Bite Rig', values: { colorway: 'pro_cobalt', accentColor: '#00E5FF', rodLength: 1.48, reelSize: 1.05, hasLureRig: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Reel Jigging', values: { colorway: 'stealth_gold', accentColor: '#FF9E2C', rodLength: 1.32, reelSize: 1.18, hasLureRig: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_tackle_box', 'cozy_fishing_bucket', 'folded_landing_net', 'dockside_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, makeStrutBetween, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pro_cobalt', 'stealth_gold', 'crimson_sport'], 'pro_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rodLength = clamp(options.rodLength, 1.15, 1.75, 1.42);
    const reelSize = clamp(options.reelSize, 0.80, 1.25, 1.0);
    const hasLureRig = options.hasLureRig !== undefined ? Boolean(options.hasLureRig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, rodLength, reelSize, hasLureRig, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        pro_cobalt: {
            carbon: '#262C35', grip: '#3A404A', trim: '#2F6FD6', steel: '#C4D0DC',
            line: '#D8F3FF', lure: '#FF6B35', glow: '#00E5FF', gripMicro: 'knurled_grip'
        },
        stealth_gold: {
            carbon: '#22262D', grip: '#9C7853', trim: '#D4A24C', steel: '#B8C4D0',
            line: '#F2E8CF', lure: '#3B8C5A', glow: '#FF9E2C', gripMicro: 'cork'
        },
        crimson_sport: {
            carbon: '#282B33', grip: '#32363E', trim: '#C93B4B', steel: '#CCD6E0',
            line: '#FFE66D', lure: '#2F6FD6', glow: '#FF3B6B', gripMicro: 'knurled_grip'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pro_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const RS = S * reelSize;
    const L = strictLayout({
        S, RS,
        buttBotY: -0.34 * S,
        rearGripBotY: -0.31 * S,
        rearGripTopY: -0.15 * S,
        seatBotY: -0.065 * S,
        seatTopY: 0.085 * S,
        foreGripBotY: 0.082 * S,
        foreGripTopY: 0.195 * S,
        blankBaseY: 0.185 * S,
        blankLen: rodLength * S,
        tipY: 0.185 * S + rodLength * S,
        ferruleY: 0.185 * S + rodLength * S * 0.50,
        rButt: 0.024 * S,
        rGrip: 0.022 * S,
        rSeat: 0.020 * S,
        rBlankBase: 0.0155 * S,
        rBlankMid: 0.0105 * S,
        rBlankTip: 0.0052 * S,
        reelSeatY: 0.008 * S,
        reelGearY: -0.022 * S,
        reelGearZ: 0.118 * RS,
        reelBodyW: 0.066 * RS,
        reelBodyH: 0.096 * RS,
        reelBodyD: 0.084 * RS,
        reelSpoolY: 0.048 * RS,
        reelSpoolZ: 0.122 * RS,
        rSpool: 0.042 * RS,
        spoolH: 0.064 * RS,
        badgeY: 0.255 * S,
        badgeW: 0.036 * S,
        badgeH: 0.082 * S,
        badgeD: 0.036 * S
    });

    const matCarbon = makeMat('mat_rod_carbon', 'primary_surface', {
        color: pal.carbon, roughness: 0.34, metalness: 0.22, hdrMetalness: 0.42,
        microKind: 'carbon_weave', clearcoat: 0.32, clearcoatRoughness: 0.22
    });
    const matGrip = makeMat('mat_rod_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.82, metalness: 0.02, microKind: pal.gripMicro
    });
    const matTrim = makeMat('mat_rod_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_rod_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLine = makeMat('mat_rod_line', 'cloth_accent', {
        color: pal.line, roughness: 0.70, metalness: 0.04, microKind: 'cloth'
    });
    const matLure = makeMat('mat_rod_lure', 'primary_surface', {
        color: pal.lure, roughness: 0.16, metalness: 0.10, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matGlass = makeMat('mat_rod_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.08, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_rod_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pro_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rod_carbon) matByName.mat_rod_carbon.color.set(p.carbon);
        if (matByName.mat_rod_grip) matByName.mat_rod_grip.color.set(p.grip);
        if (matByName.mat_rod_trim) matByName.mat_rod_trim.color.set(p.trim);
        if (matByName.mat_rod_line) matByName.mat_rod_line.color.set(p.line);
        if (matByName.mat_rod_lure) matByName.mat_rod_lure.color.set(p.lure);
        if (matByName.mat_rod_glow) {
            matByName.mat_rod_glow.color.set(g);
            setDayEmissive(matByName.mat_rod_glow, g, 0.28);
            setNightEmissive(matByName.mat_rod_glow, g, 1.45);
        }
    });

    const segMed = lodSeg(16, 10);
    const segLow = lodSeg(12, 8);

    // 1. Split-Grip Handle & Ergonomic Reel Seat (centered at grip-center [0,0,0])
    const buttGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.buttBotY],
        [L.rButt * 0.72, L.buttBotY],
        [L.rButt * 1.06, L.buttBotY + 0.012 * S],
        [L.rButt * 1.10, L.buttBotY + 0.026 * S],
        [L.rButt * 0.96, L.rearGripBotY + 0.010 * S],
        [0, L.rearGripBotY + 0.010 * S]
    ], segMed), 0.12);
    animGroup.add(markNamedPart(makeMesh('rod_butt_cap', buttGeo, matTrim)));
    buttGeo.dispose();

    const rearGripGeo = makeLatheProfile([
        [0, L.rearGripBotY],
        [L.rGrip * 0.96, L.rearGripBotY],
        [L.rGrip * 1.08, L.rearGripBotY + 0.035 * S],
        [L.rGrip * 0.94, L.rearGripBotY + 0.095 * S],
        [L.rGrip * 1.02, L.rearGripTopY - 0.018 * S],
        [L.rGrip * 0.86, L.rearGripTopY],
        [0, L.rearGripTopY]
    ], segMed);
    animGroup.add(markNamedPart(makeMesh('rod_rear_grip', rearGripGeo, matGrip)));
    rearGripGeo.dispose();

    const rearCollarGeo = makeLatheProfile([
        [0, L.rearGripTopY - 0.008 * S],
        [L.rGrip * 0.94, L.rearGripTopY - 0.008 * S],
        [L.rGrip * 0.94, L.rearGripTopY + 0.012 * S],
        [L.rBlankBase * 1.04, L.rearGripTopY + 0.018 * S],
        [0, L.rearGripTopY + 0.018 * S]
    ], segMed);
    animGroup.add(makeMesh('rod_rear_collar', rearCollarGeo, matTrim));
    rearCollarGeo.dispose();

    const splitShaftGeo = makeLatheProfile([
        [0, L.rearGripTopY - 0.010 * S],
        [L.rBlankBase * 0.96, L.rearGripTopY - 0.010 * S],
        [L.rBlankBase * 1.00, L.seatBotY + 0.012 * S],
        [0, L.seatBotY + 0.012 * S]
    ], segMed);
    animGroup.add(makeMesh('rod_split_shaft', splitShaftGeo, matCarbon));
    splitShaftGeo.dispose();

    const seatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.seatBotY],
        [L.rSeat * 0.94, L.seatBotY],
        [L.rSeat * 1.12, L.seatBotY + 0.022 * S],
        [L.rSeat * 1.04, 0],
        [L.rSeat * 1.15, L.seatTopY - 0.022 * S],
        [L.rSeat * 0.98, L.seatTopY],
        [0, L.seatTopY]
    ], segMed), 0.10);
    animGroup.add(markNamedPart(makeMesh('rod_reel_seat', seatGeo, matCarbon)));
    seatGeo.dispose();

    const lockNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.seatTopY - 0.024 * S],
        [L.rSeat * 1.24, L.seatTopY - 0.024 * S],
        [L.rSeat * 1.28, L.seatTopY - 0.008 * S],
        [L.rSeat * 1.18, L.seatTopY + 0.008 * S],
        [0, L.seatTopY + 0.008 * S]
    ], segMed), 0.14);
    animGroup.add(makeMesh('rod_lock_nut', lockNutGeo, matTrim));
    lockNutGeo.dispose();

    const foreGripGeo = makeLatheProfile([
        [0, L.foreGripBotY],
        [L.rGrip * 1.06, L.foreGripBotY],
        [L.rGrip * 1.10, L.foreGripBotY + 0.036 * S],
        [L.rGrip * 0.98, L.foreGripTopY - 0.024 * S],
        [L.rBlankBase * 1.12, L.foreGripTopY],
        [0, L.foreGripTopY]
    ], segMed);
    animGroup.add(markNamedPart(makeMesh('rod_foregrip', foreGripGeo, matGrip)));
    foreGripGeo.dispose();

    const foreCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.foreGripTopY - 0.008 * S],
        [L.rBlankBase * 1.22, L.foreGripTopY - 0.008 * S],
        [L.rBlankBase * 1.18, L.foreGripTopY + 0.014 * S],
        [L.rBlankBase * 1.02, L.foreGripTopY + 0.022 * S],
        [0, L.foreGripTopY + 0.022 * S]
    ], segMed), 0.14);
    animGroup.add(makeMesh('rod_fore_collar', foreCollarGeo, matTrim));
    foreCollarGeo.dispose();

    // 2. Chunky Stylized Spinning Reel Assembly (mounted to reel seat on +Z)
    const reelGroup = markNamedPart(makeGroup('spinning_reel_assembly'));
    animGroup.add(reelGroup);

    const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.008 * S, L.seatBotY + 0.020 * S],
        [0.026 * S, L.seatBotY + 0.024 * S],
        [0.032 * RS, L.reelSeatY - 0.014 * RS],
        [L.reelGearZ - 0.012 * RS, L.reelGearY - 0.018 * RS],
        [L.reelGearZ + 0.010 * RS, L.reelGearY + 0.014 * RS],
        [0.036 * RS, L.reelSeatY + 0.018 * RS],
        [0.026 * S, L.seatTopY - 0.020 * S],
        [0.008 * S, L.seatTopY - 0.016 * S]
    ], 0.022 * RS, 0.004 * RS, { axis: 'x', cornerRadius: 0.005 * RS, bevelSegments: 2 }), 0.12);
    reelGroup.add(markNamedPart(makeMesh('reel_foot_stem', footGeo, matCarbon)));
    footGeo.dispose();

    const gearBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.reelBodyW, L.reelBodyH, L.reelBodyD, 0.018 * RS, 2, 2.45
    ), 0.12);
    const gearBody = markNamedPart(makeMesh('reel_gearbox', gearBodyGeo, matCarbon));
    gearBody.position.set(0, L.reelGearY, L.reelGearZ);
    reelGroup.add(gearBody);
    gearBodyGeo.dispose();

    const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.reelBodyW + 0.010 * RS, L.reelBodyH * 0.56, L.reelBodyD * 0.58, 0.012 * RS, 2, 2.4
    ), 0.14);
    const sidePlate = makeMesh('reel_side_plates', sidePlateGeo, matTrim);
    sidePlate.position.set(0, L.reelGearY - 0.004 * RS, L.reelGearZ + 0.004 * RS);
    reelGroup.add(sidePlate);
    sidePlateGeo.dispose();

    const rearCapGeo = makeLatheProfile([
        [0, 0],
        [0.020 * RS, 0],
        [0.024 * RS, 0.012 * RS],
        [0.018 * RS, 0.026 * RS],
        [0, 0.026 * RS]
    ], segLow);
    const rearCap = makeMesh('reel_rear_cap', rearCapGeo, matSteel);
    rearCap.position.set(0, L.reelGearY - L.reelBodyH * 0.48, L.reelGearZ);
    rearCap.rotation.x = Math.PI;
    reelGroup.add(rearCap);
    rearCapGeo.dispose();

    // Rotary Bail Rotor & Spool Sub-Assembly (Zeroed Pivot on +Y Spool Axis)
    const rotorPivot = markNamedPart(mountPivotAtLocal('reel_rotor_pivot', reelGroup, [0, L.reelSpoolY, L.reelSpoolZ], {
        role: 'rotary_rotor', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const rotorCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.044 * RS],
        [L.rSpool * 0.74, -0.044 * RS],
        [L.rSpool * 1.16, -0.028 * RS],
        [L.rSpool * 1.22, -0.008 * RS],
        [L.rSpool * 1.06, -0.004 * RS],
        [L.rSpool * 0.92, -0.024 * RS],
        [0, -0.024 * RS]
    ], segMed), 0.12);
    rotorPivot.add(markNamedPart(makeMesh('reel_rotor_cup', rotorCupGeo, matCarbon)));
    rotorCupGeo.dispose();

    const bailArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * RS, -0.026 * RS],
        [0.012 * RS, -0.026 * RS],
        [0.015 * RS, 0.036 * RS],
        [0.004 * RS, 0.048 * RS],
        [-0.009 * RS, 0.042 * RS]
    ], 0.014 * RS, 0.003 * RS, { axis: 'x', cornerRadius: 0.004 * RS, bevelSegments: 2 }), 0.12);
    for (const sx of [-1, 1]) {
        const arm = makeMesh(`reel_bail_arm_${sx > 0 ? 'l' : 'r'}`, bailArmGeo, matTrim);
        arm.position.set(sx * (L.rSpool * 1.16), 0, 0);
        rotorPivot.add(arm);
    }
    bailArmGeo.dispose();

    const bailWirePts = [];
    for (let i = 0; i <= 10; i++) {
        const a = -Math.PI * 0.5 + (i / 10) * Math.PI;
        bailWirePts.push([
            Math.sin(a) * L.rSpool * 1.18,
            0.042 * RS + Math.cos(a) * 0.014 * RS,
            Math.cos(a) * L.rSpool * 1.12
        ]);
    }
    const bailWireGeo = makeTaperedTube(bailWirePts, 0.0038 * RS, 14, 6);
    rotorPivot.add(makeMesh('reel_bail_wire', bailWireGeo, matSteel));
    bailWireGeo.dispose();

    const rollerGeo = makeLatheProfile([
        [0, -0.007 * RS], [0.009 * RS, -0.007 * RS], [0.007 * RS, 0],
        [0.009 * RS, 0.007 * RS], [0, 0.007 * RS]
    ], segLow);
    const lineRoller = makeMesh('reel_line_roller', rollerGeo, matSteel);
    lineRoller.position.set(L.rSpool * 1.12, 0.042 * RS, 0.004 * RS);
    lineRoller.rotation.z = Math.PI * 0.5;
    rotorPivot.add(lineRoller);
    rollerGeo.dispose();

    // Machined Anodized Spool & Wound Braided PE Line
    const spoolGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * RS],
        [L.rSpool * 0.98, -0.022 * RS],
        [L.rSpool * 1.02, -0.014 * RS],
        [L.rSpool * 0.72, -0.010 * RS],
        [L.rSpool * 0.72, L.spoolH - 0.028 * RS],
        [L.rSpool * 1.04, L.spoolH - 0.022 * RS],
        [L.rSpool * 0.96, L.spoolH - 0.012 * RS],
        [0, L.spoolH - 0.012 * RS]
    ], segMed), 0.14);
    const spoolMesh = markNamedPart(makeMesh('reel_spool', spoolGeo, matTrim));
    spoolMesh.position.set(0, L.reelSpoolY, L.reelSpoolZ);
    reelGroup.add(spoolMesh);
    spoolGeo.dispose();

    const woundLineGeo = makeLatheProfile([
        [0, -0.012 * RS],
        [L.rSpool * 0.93, -0.012 * RS],
        [L.rSpool * 0.95, L.spoolH * 0.30],
        [L.rSpool * 0.93, L.spoolH - 0.024 * RS],
        [0, L.spoolH - 0.024 * RS]
    ], segMed);
    const woundLine = makeMesh('reel_wound_line', woundLineGeo, matLine);
    woundLine.position.set(0, L.reelSpoolY, L.reelSpoolZ);
    reelGroup.add(woundLine);
    woundLineGeo.dispose();

    const dragKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.spoolH - 0.014 * RS],
        [L.rSpool * 0.58, L.spoolH - 0.014 * RS],
        [L.rSpool * 0.62, L.spoolH - 0.002 * RS],
        [L.rSpool * 0.44, L.spoolH + 0.008 * RS],
        [0, L.spoolH + 0.008 * RS]
    ], segLow), 0.12);
    const dragKnob = makeMesh('reel_drag_knob', dragKnobGeo, matCarbon);
    dragKnob.position.set(0, L.reelSpoolY, L.reelSpoolZ);
    reelGroup.add(dragKnob);
    dragKnobGeo.dispose();

    // Standard Energy Core Pivot (Drag Tension Glow Jewel)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', reelGroup, [0, L.reelSpoolY + L.spoolH + 0.010 * RS, L.reelSpoolZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const dragGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * RS, 0)));
    corePivot.add(makeMesh('reel_drag_core_gem', dragGemGeo, matGlow, false));
    dragGemGeo.dispose();

    // Folding CNC Crank Handle Pivot (Left Side +X, Spins Around X)
    const crankPivot = markNamedPart(mountPivotAtLocal('reel_crank_pivot', reelGroup, [
        L.reelBodyW * 0.50, L.reelGearY, L.reelGearZ
    ], {
        role: 'crank_spin', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));

    const crankHubGeo = makeLatheProfile([
        [0, -0.008 * RS], [0.014 * RS, -0.008 * RS], [0.012 * RS, 0.018 * RS], [0, 0.018 * RS]
    ], segLow);
    const crankHub = makeMesh('reel_crank_hub', crankHubGeo, matSteel);
    crankHub.rotation.z = -Math.PI * 0.5;
    crankPivot.add(crankHub);
    crankHubGeo.dispose();

    const crankArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.010 * RS, -0.010 * RS],
        [0.010 * RS, -0.010 * RS],
        [0.012 * RS, -0.068 * RS],
        [0, -0.078 * RS],
        [-0.012 * RS, -0.068 * RS]
    ], 0.010 * RS, 0.0025 * RS, { axis: 'x', cornerRadius: 0.004 * RS, bevelSegments: 2 }), 0.14);
    const crankArm = markNamedPart(makeMesh('reel_crank_arm', crankArmGeo, matSteel));
    crankArm.position.set(0.018 * RS, 0, 0);
    crankPivot.add(crankArm);
    crankArmGeo.dispose();

    makeStrutBetween('reel_crank_pin', [0.018 * RS, -0.068 * RS, 0], [0.044 * RS, -0.068 * RS, 0], 0.0045 * RS, matTrim, {
        embed: 0.004 * RS, radialSeg: 8, parent: crankPivot
    });

    const crankKnobGeo = makeLatheProfile([
        [0, 0], [0.010 * RS, 0], [0.015 * RS, 0.014 * RS],
        [0.014 * RS, 0.032 * RS], [0.008 * RS, 0.040 * RS], [0, 0.040 * RS]
    ], segLow);
    const crankKnob = makeMesh('reel_crank_knob', crankKnobGeo, matGrip);
    crankKnob.position.set(0.032 * RS, -0.068 * RS, 0);
    crankKnob.rotation.z = -Math.PI * 0.5;
    crankPivot.add(crankKnob);
    crankKnobGeo.dispose();

    // 3. Multi-Section Tapered Carbon Blank, Spigot Ferrule & Spec Decal Plate
    const lowerBlankGeo = makeLatheProfile([
        [0, L.blankBaseY],
        [L.rBlankBase, L.blankBaseY],
        [L.rBlankMid * 1.06, L.ferruleY + 0.012 * S],
        [0, L.ferruleY + 0.012 * S]
    ], segMed);
    animGroup.add(markNamedPart(makeMesh('rod_blank_lower', lowerBlankGeo, matCarbon)));
    lowerBlankGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.ferruleY - 0.020 * S],
        [L.rBlankMid * 1.32, L.ferruleY - 0.020 * S],
        [L.rBlankMid * 1.36, L.ferruleY - 0.012 * S],
        [L.rBlankMid * 1.24, L.ferruleY + 0.022 * S],
        [L.rBlankMid * 1.12, L.ferruleY + 0.030 * S],
        [0, L.ferruleY + 0.030 * S]
    ], segMed), 0.14);
    animGroup.add(markNamedPart(makeMesh('rod_ferrule_collar', ferruleGeo, matTrim)));
    ferruleGeo.dispose();

    const upperBlankGeo = makeLatheProfile([
        [0, L.ferruleY],
        [L.rBlankMid, L.ferruleY],
        [L.rBlankTip, L.tipY],
        [0, L.tipY]
    ], segLow);
    animGroup.add(markNamedPart(makeMesh('rod_blank_upper', upperBlankGeo, matCarbon)));
    upperBlankGeo.dispose();

    // Spec Badge Collar & 256px Decal (Unobstructed +X Face for Hero 3/4 View)
    const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.badgeW, L.badgeH, L.badgeD, 0.008 * S, 2, 2.4
    ), 0.10);
    const badgePlate = markNamedPart(makeMesh('rod_spec_badge_collar', badgePlateGeo, matCarbon));
    badgePlate.position.set(0, L.badgeY, 0);
    animGroup.add(badgePlate);
    badgePlateGeo.dispose();

    const specDecalMat = makeCanvasDecal('mat_rod_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(20, 26, w - 40, 12);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CARBON', w * 0.5, h * 0.44, w - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('X-PRO', w * 0.5, h * 0.64, w - 36);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('FAST ACTION', w * 0.5, h * 0.84, w - 36);
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.24 });
    mountSurfaceDecal('rod_spec_badge_decal', badgePlate, specDecalMat, [L.badgeD * 0.78, L.badgeH * 0.82], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Graduated Ceramic Line Guides Along +Z & Luminescent Tip-Top Beacon
    const guideFracs = [0.16, 0.34, 0.52, 0.68, 0.83, 0.94];
    const guideCenters = [];
    for (let i = 0; i < guideFracs.length; i++) {
        const u = guideFracs[i];
        const gy = L.blankBaseY + L.blankLen * u;
        const rBlankAtY = L.rBlankBase * (1 - u) + L.rBlankTip * u;
        const rRing = (0.024 * (1 - u * 0.64)) * S;
        const zRing = rBlankAtY + rRing * 1.48 + 0.010 * S;
        const wrapH = (0.022 - u * 0.008) * S;

        const wrapGeo = makeLatheProfile([
            [0, gy - wrapH],
            [rBlankAtY + 0.0038 * S, gy - wrapH],
            [rBlankAtY + 0.0044 * S, gy],
            [rBlankAtY + 0.0038 * S, gy + wrapH],
            [0, gy + wrapH]
        ], segLow);
        animGroup.add(makeMesh(`rod_guide_wrap_${i + 1}`, wrapGeo, i % 2 === 0 ? matTrim : matLine));
        wrapGeo.dispose();

        const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, gy - wrapH * 0.75],
            [rBlankAtY + 0.004 * S, gy - wrapH * 0.75],
            [zRing - rRing * 0.65, gy - 0.004 * S],
            [zRing - rRing * 0.65, gy + 0.004 * S],
            [rBlankAtY + 0.004 * S, gy + wrapH * 0.55],
            [0, gy + wrapH * 0.55]
        ], (0.0075 - u * 0.0025) * S, 0.0018 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.12);
        animGroup.add(makeMesh(`rod_guide_frame_${i + 1}`, frameGeo, matSteel));
        frameGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(rRing, (0.0042 - u * 0.0012) * S, 7, 14);
        const ringMesh = makeMesh(`rod_guide_ring_${i + 1}`, ringGeo, matCarbon);
        ringMesh.position.set(0, gy, zRing);
        ringMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(ringMesh);
        ringGeo.dispose();

        guideCenters.push([0, gy, zRing]);
    }

    // Tip-Top Guide Sleeve + Localized Night Bite-Indicator Beacon
    const tipSleeveGeo = makeLatheProfile([
        [0, L.tipY - 0.022 * S],
        [L.rBlankTip + 0.004 * S, L.tipY - 0.022 * S],
        [L.rBlankTip + 0.005 * S, L.tipY + 0.006 * S],
        [0, L.tipY + 0.006 * S]
    ], segLow);
    animGroup.add(markNamedPart(makeMesh('rod_tip_sleeve', tipSleeveGeo, matSteel)));
    tipSleeveGeo.dispose();

    const tipRingR = 0.011 * S;
    const tipRingZ = L.rBlankTip + tipRingR + 0.006 * S;
    const tipRingGeo = new THREE.TorusGeometry(tipRingR, 0.0032 * S, 7, 12);
    const tipRing = makeMesh('rod_tip_guide_ring', tipRingGeo, matSteel);
    tipRing.position.set(0, L.tipY + 0.002 * S, tipRingZ);
    tipRing.rotation.x = Math.PI * 0.5;
    animGroup.add(tipRing);
    tipRingGeo.dispose();

    const tipBeaconGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
    const tipBeacon = makeMesh('rod_tip_bite_beacon', tipBeaconGeo, matGlow, false);
    tipBeacon.position.set(0, L.tipY + 0.010 * S, 0);
    animGroup.add(tipBeacon);
    tipBeaconGeo.dispose();

    // 5. Optional Braided Line & Skinned Hanging Crankbait Lure Rig (Structure Knob)
    if (hasLureRig) {
        const linePath = [
            [0, L.reelSpoolY + L.spoolH * 0.45, L.reelSpoolZ],
            ...guideCenters,
            [0, L.tipY + 0.002 * S, tipRingZ]
        ];
        const tautLineGeo = makeTaperedTube(linePath, 0.0022 * S, 24, 6);
        animGroup.add(markNamedPart(makeMesh('rod_taut_line', tautLineGeo, matLine, false)));
        tautLineGeo.dispose();

        const linePivot = markNamedPart(makeBonePivot('line_pivot', animGroup, [0, L.tipY + 0.002 * S, tipRingZ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const dropLine = makeSkinnedTube('rod_drop_line', [
            [0, 0, 0],
            [0, -0.095 * S, 0.042 * S],
            [0, -0.195 * S, 0.064 * S],
            [0, -0.285 * S, 0.072 * S]
        ], [0.0024 * S, 0.0022 * S, 0.0020 * S, 0.0022 * S], matLine, {
            boneCount: 3, bonePrefix: 'line', parent: linePivot, radialSeg: 6
        });
        for (const b of dropLine.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const lureGroup = markNamedPart(makeGroup('lure_crankbait'));
        lureGroup.position.set(dropLine.tipLocalPos[0], dropLine.tipLocalPos[1] - 0.016 * S, dropLine.tipLocalPos[2]);
        dropLine.tipBone.add(lureGroup);

        const lureBodyGeo = makeLatheProfile([
            [0, -0.042 * S],
            [0.008 * S, -0.036 * S],
            [0.018 * S, -0.010 * S],
            [0.022 * S, 0.018 * S],
            [0.016 * S, 0.038 * S],
            [0, 0.046 * S]
        ], segLow, [0.76, 1.0, 1.12]);
        const lureBody = makeMesh('lure_body', lureBodyGeo, matLure);
        lureBody.rotation.x = Math.PI * 0.5;
        lureGroup.add(lureBody);
        lureBodyGeo.dispose();

        const lipGeo = makeBeveledExtrude([
            [-0.014 * S, 0], [0.014 * S, 0], [0.010 * S, -0.028 * S], [-0.010 * S, -0.028 * S]
        ], 0.005 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 });
        const lureLip = makeMesh('lure_diving_lip', lipGeo, matGlass, false);
        lureLip.position.set(0, -0.006 * S, 0.040 * S);
        lureLip.rotation.x = -0.58;
        lureGroup.add(lureLip);
        lipGeo.dispose();

        const tailFinGeo = makeBeveledExtrude([
            [-0.004 * S, -0.016 * S], [-0.026 * S, -0.024 * S],
            [-0.018 * S, 0], [-0.026 * S, 0.022 * S], [-0.004 * S, 0.014 * S]
        ], 0.005 * S, 0.0012 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 });
        const tailFin = makeMesh('lure_tail_fin', tailFinGeo, matTrim);
        tailFin.position.set(0, 0, -0.038 * S);
        lureGroup.add(tailFin);
        tailFinGeo.dispose();

        const eyeGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const eye = makeMesh(`lure_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matGlow, false);
            eye.position.set(sx * 0.014 * S, 0.007 * S, 0.026 * S);
            lureGroup.add(eye);
        }
        eyeGeo.dispose();

        const hookRingGeo = new THREE.TorusGeometry(0.008 * S, 0.0022 * S, 6, 10);
        const hookRing = makeMesh('lure_belly_hook_ring', hookRingGeo, matSteel);
        hookRing.position.set(0, -0.022 * S, 0);
        lureGroup.add(hookRing);
        hookRingGeo.dispose();
    }

    // 6. Standard Handheld Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.22 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY + 0.008 * S, tipRingZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_fishing_rod_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}