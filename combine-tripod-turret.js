// Asset: combine_tripod_turret | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Combine-style autonomous tripod sentry turret with 360-deg yaw, pitched optical pod, telescoping actuator, and recoiling pulse barrel.

export const meta = {
    id: 'combine_tripod_turret',
    name: 'Combine Tripod Turret',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'sentry_turret', 'pipe_ports'],
    sceneTags: ['turret', 'tripod', 'sentry', 'scifi', 'combine', 'defense', 'machinery', 'space'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'overwatch_slate', options: ['overwatch_slate', 'citadel_ivory', 'hazard_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelMode: { type: 'select', group: 'structure', default: 'single_pulse', options: ['single_pulse', 'twin_linked', 'heavy_rail'] },
        hasArmorShield: { type: 'boolean', group: 'structure', default: true },
        legSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Overwatch Pulse Sentry',
            values: { colorway: 'overwatch_slate', accentColor: '', barrelMode: 'single_pulse', hasArmorShield: true, legSpread: 1.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Recon Tripod',
            values: { colorway: 'hazard_ops', accentColor: '', barrelMode: 'single_pulse', hasArmorShield: false, legSpread: 0.85, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Citadel Heavy Railgun',
            values: { colorway: 'citadel_ivory', accentColor: '', barrelMode: 'heavy_rail', hasArmorShield: true, legSpread: 1.2, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Alert Twin-Link',
            values: { colorway: 'overwatch_slate', accentColor: '#FF3B6B', barrelMode: 'twin_linked', hasArmorShield: true, legSpread: 1.05, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Twin Suppressor',
            values: { colorway: 'citadel_ivory', accentColor: '#00E5FF', barrelMode: 'twin_linked', hasArmorShield: false, legSpread: 1.1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['combine_shield_barricade', 'combine_drop_pod_beacon', 'combine_pulse_ammo_crate', 'combine_hover_scanner_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeCurvedPatch, bakeConvexEdgeHighlight,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['overwatch_slate', 'citadel_ivory', 'hazard_ops'], 'overwatch_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelMode = pick(options.barrelMode, ['single_pulse', 'twin_linked', 'heavy_rail'], 'single_pulse');
    const hasArmorShield = options.hasArmorShield !== undefined ? Boolean(options.hasArmorShield) : true;
    const legSpread = clamp(options.legSpread, 0.85, 1.2, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelMode, hasArmorShield, legSpread, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        overwatch_slate: { armor: '#4B5B6E', trim: '#2B323C', chrome: '#B8C4D0', accent: '#D4A24C', rubber: '#22262C', glow: '#00E5FF' },
        citadel_ivory: { armor: '#D6DDE4', trim: '#343D48', chrome: '#C5D0DA', accent: '#D4A24C', rubber: '#242930', glow: '#FF9E2C' },
        hazard_ops: { armor: '#434B54', trim: '#252A32', chrome: '#AEB9C4', accent: '#E09A2B', rubber: '#1F2329', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.overwatch_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelLen = barrelMode === 'heavy_rail' ? 0.50 * S : (barrelMode === 'twin_linked' ? 0.40 * S : 0.42 * S);
    const L = strictLayout({
        S,
        legSpread,
        hubY: 0.72 * S,
        slewY: 0.85 * S,
        kneeY: 0.40 * S,
        braceY: 0.50 * S,
        footH: 0.068 * S,
        rHub: 0.155 * S,
        rSlew: 0.165 * S,
        rFootSpan: 0.54 * S * legSpread,
        rRearFootSpan: 0.60 * S * legSpread,
        rKneeSpan: 0.33 * S * legSpread,
        rRearKneeSpan: 0.37 * S * legSpread,
        cheekX: 0.185 * S,
        trunnionLocalY: 0.26 * S,
        trunnionLocalZ: 0.02 * S,
        barrelLocalY: 0.005 * S,
        barrelBaseZ: 0.21 * S,
        barrelLen,
        recoilStroke: 0.08 * S,
        muzzleLocalZ: barrelLen + 0.03 * S,
        rOptic: 0.056 * S,
        rRotor: 0.082 * S,
        rDrum: 0.095 * S,
        hasArmorShield
    });

    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.36, hdrMetalness: 0.62, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_turret_frame', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_turret_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSlew = makeMat('mat_turret_slew', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matAccent = makeMat('mat_turret_accent', 'metal_hardware', {
        color: pal.accent, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86
    });
    const matRubber = makeMat('mat_turret_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_turret_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_turret_optic', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.overwatch_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_frame) matByName.mat_turret_frame.color.set(p.trim);
        if (matByName.mat_turret_chrome) matByName.mat_turret_chrome.color.set(p.chrome);
        if (matByName.mat_turret_slew) matByName.mat_turret_slew.color.set(p.chrome);
        if (matByName.mat_turret_accent) matByName.mat_turret_accent.color.set(p.accent);
        if (matByName.mat_turret_rubber) matByName.mat_turret_rubber.color.set(p.rubber);
        if (matByName.mat_turret_optic) {
            matByName.mat_turret_optic.color.set(g);
            setDayEmissive(matByName.mat_turret_optic, g, 0.45);
            setNightEmissive(matByName.mat_turret_optic, g, 1.65);
        }
    });

    // ---- 1. Central Tripod Hub, Under-Core & Slew Ring (animGroup) ----
    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rHub * 0.72, 0],
        [L.rHub * 0.92, 0.03 * S],
        [L.rHub, 0.08 * S],
        [L.rHub * 1.04, 0.15 * S],
        [L.rHub * 0.96, 0.21 * S],
        [0, 0.21 * S]
    ], 16));
    const hubMesh = markNamedPart(makeMesh('tripod_central_hub', hubGeo, matFrame));
    hubMesh.position.set(0, L.hubY - 0.11 * S, 0);
    animGroup.add(hubMesh);

    const underCoreGeo = makeLatheProfile([
        [0, 0],
        [0.068 * S, 0],
        [0.085 * S, 0.03 * S],
        [0.095 * S, 0.16 * S],
        [0.075 * S, 0.22 * S],
        [0, 0.22 * S]
    ], 14);
    const underCore = markNamedPart(makeMesh('tripod_capacitor_core', underCoreGeo, matArmor));
    underCore.position.set(0, L.braceY - 0.08 * S, 0);
    animGroup.add(underCore);

    const braceCollarGeo = makeLatheProfile([
        [0, 0],
        [0.115 * S, 0],
        [0.115 * S, 0.055 * S],
        [0, 0.055 * S]
    ], 12);
    const braceCollar = makeMesh('tripod_brace_collar', braceCollarGeo, matChrome);
    braceCollar.position.set(0, L.braceY - 0.025 * S, 0);
    animGroup.add(braceCollar);

    const slewRingGeo = makeLatheProfile([
        [0, 0],
        [L.rSlew * 0.94, 0],
        [L.rSlew, 0.018 * S],
        [L.rSlew, 0.068 * S],
        [L.rSlew * 0.88, 0.082 * S],
        [0, 0.082 * S]
    ], 20);
    const slewRing = markNamedPart(makeMesh('tripod_slew_ring', slewRingGeo, matSlew));
    slewRing.position.set(0, L.slewY - 0.068 * S, 0);
    animGroup.add(slewRing);

    const boltGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const bolt = makeMesh(`slew_ring_bolt_${i + 1}`, boltGeo, matAccent);
        bolt.position.set(Math.sin(a) * (L.rSlew * 0.90), L.slewY - 0.004 * S, Math.cos(a) * (L.rSlew * 0.90));
        bolt.rotation.y = a;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // Rear power conduit coupling port on central hub
    const portGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.022 * S],
        [0.036 * S, 0.022 * S], [0.036 * S, 0.085 * S], [0, 0.085 * S]
    ], 12);
    portGeo.rotateX(-Math.PI * 0.5);
    const powerPort = makeMesh('tripod_power_port', portGeo, matChrome);
    powerPort.position.set(0, L.hubY - 0.03 * S, -L.rHub * 0.92);
    animGroup.add(powerPort);

    // ---- 2. Three Splayed Tripod Legs (Front-L, Front-R, Rear Stabilizer) ----
    const LEG_DEFS = [
        { tag: 'fl', angDeg: 54, footR: L.rFootSpan, kneeR: L.rKneeSpan },
        { tag: 'fr', angDeg: -54, footR: L.rFootSpan, kneeR: L.rKneeSpan },
        { tag: 'rear', angDeg: 180, footR: L.rRearFootSpan, kneeR: L.rRearKneeSpan }
    ];
    const kneeDrumGeo = makeLatheProfile([
        [0, -0.055 * S], [0.052 * S, -0.055 * S], [0.058 * S, -0.035 * S],
        [0.058 * S, 0.035 * S], [0.052 * S, 0.055 * S], [0, 0.055 * S]
    ], 12);
    kneeDrumGeo.rotateZ(Math.PI * 0.5);
    const soleGeo = makeRoundedBox(0.145 * S, 0.026 * S, 0.21 * S, 0.008 * S, 1, 2.4);
    const footCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.048 * S, 0.175 * S, 0.014 * S, 2, 2.4, 0.84));
    const toeClawGeo = makeRoundedBox(0.034 * S, 0.028 * S, 0.065 * S, 0.006 * S, 1, 2.4);
    const hipYokeGeo = makeRoundedBox(0.092 * S, 0.095 * S, 0.095 * S, 0.016 * S, 2, 2.4);

    for (const ld of LEG_DEFS) {
        const rad = THREE.MathUtils.degToRad(ld.angDeg);
        const sx = Math.sin(rad);
        const sz = Math.cos(rad);
        const hipPt = [sx * (L.rHub * 0.82), L.hubY - 0.02 * S, sz * (L.rHub * 0.82)];
        const kneePt = [sx * ld.kneeR, L.kneeY, sz * ld.kneeR];
        const anklePt = [sx * ld.footR, L.footH * 0.82, sz * ld.footR];
        const bracePt = [sx * 0.09 * S, L.braceY, sz * 0.09 * S];

        const hipYoke = makeMesh(`leg_${ld.tag}_hip_yoke`, hipYokeGeo, matArmor);
        hipYoke.position.set(hipPt[0], hipPt[1], hipPt[2]);
        hipYoke.rotation.y = rad;
        animGroup.add(hipYoke);

        makeStrutBetween(`leg_${ld.tag}_upper_strut`, hipPt, kneePt, [0.036 * S, 0.030 * S], matFrame, { embed: 0.028 * S, parent: animGroup });
        makeStrutBetween(`leg_${ld.tag}_lower_strut`, kneePt, anklePt, [0.030 * S, 0.024 * S], matChrome, { embed: 0.026 * S, parent: animGroup });
        makeStrutBetween(`leg_${ld.tag}_stabilizer_brace`, bracePt, kneePt, [0.016 * S, 0.014 * S], matFrame, { embed: 0.022 * S, parent: animGroup });

        // Armored shin plate aligned along lower leg
        const midX = (kneePt[0] + anklePt[0]) * 0.5 + sx * 0.024 * S;
        const midY = (kneePt[1] + anklePt[1]) * 0.5 + 0.018 * S;
        const midZ = (kneePt[2] + anklePt[2]) * 0.5 + sz * 0.024 * S;
        const dR = ld.footR - ld.kneeR;
        const dY = kneePt[1] - anklePt[1];
        const shinLen = Math.hypot(dR, dY) * 0.72;
        const shinPlate = makeMesh(`leg_${ld.tag}_shin_armor`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, shinLen, 0.034 * S, 0.012 * S, 2, 2.4, 0.82)), matArmor);
        shinPlate.position.set(midX, midY, midZ);
        shinPlate.rotation.order = 'YXZ';
        shinPlate.rotation.y = rad;
        shinPlate.rotation.x = -Math.atan2(dR, dY);
        animGroup.add(shinPlate);

        const kneeDrum = makeMesh(`leg_${ld.tag}_knee_joint`, kneeDrumGeo, matAccent);
        kneeDrum.position.set(kneePt[0], kneePt[1], kneePt[2]);
        kneeDrum.rotation.y = rad;
        animGroup.add(kneeDrum);

        const footGroup = makeGroup(`leg_${ld.tag}_foot_group`);
        footGroup.position.set(sx * ld.footR, 0, sz * ld.footR);
        footGroup.rotation.y = rad;
        const sole = makeMesh(`leg_${ld.tag}_foot_sole`, soleGeo, matRubber);
        sole.position.set(0, 0.013 * S, 0.012 * S);
        const cap = markNamedPart(makeMesh(`leg_${ld.tag}_foot_armor`, footCapGeo, matFrame));
        cap.position.set(0, 0.044 * S, 0.005 * S);
        footGroup.add(sole, cap);
        for (const tx of [-0.042 * S, 0.042 * S]) {
            const claw = makeMesh(`leg_${ld.tag}_toe_${tx > 0 ? 'l' : 'r'}`, toeClawGeo, matChrome);
            claw.position.set(tx, 0.024 * S, 0.115 * S);
            claw.rotation.x = 0.22;
            footGroup.add(claw);
        }
        animGroup.add(footGroup);
    }
    kneeDrumGeo.dispose();
    soleGeo.dispose();
    footCapGeo.dispose();
    toeClawGeo.dispose();
    hipYokeGeo.dispose();

    // ---- 3. Rotating Turret Yaw Assembly (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { swayAmpDeg: 28, swayHz: 0.22 }
    }));

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.015 * S], [L.rSlew * 0.92, -0.015 * S], [L.rSlew * 0.96, 0.015 * S],
        [L.rSlew * 0.92, 0.062 * S], [0, 0.062 * S]
    ], 18));
    turretYaw.add(markNamedPart(makeMesh('turret_gimbal_deck', deckGeo, matFrame)));

    // Twin U-shaped trunnion cheeks supporting barrel_pitch_pivot
    const cheekShape = [
        [-0.12 * S, 0.03 * S],
        [0.11 * S, 0.03 * S],
        [0.095 * S, 0.29 * S],
        [-0.08 * S, 0.29 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekShape, 0.046 * S, 0.010 * S, { axis: 'x', bevelSegments: 2 }));
    const trunnionCapGeo = makeLatheProfile([
        [0, -0.036 * S], [0.056 * S, -0.036 * S], [0.056 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);
    trunnionCapGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`turret_trunnion_cheek_${tag}`, cheekGeo, matFrame));
        cheek.position.set(sgn * L.cheekX, 0, L.trunnionLocalZ);
        turretYaw.add(cheek);

        const cap = makeMesh(`turret_trunnion_cap_${tag}`, trunnionCapGeo, matAccent);
        cap.position.set(sgn * (L.cheekX + 0.022 * S), L.trunnionLocalY, L.trunnionLocalZ);
        turretYaw.add(cap);
    }
    cheekGeo.dispose();
    trunnionCapGeo.dispose();

    // Rear Counterweight & Power Cell Pack (Back-3/4 Hero Detail)
    const rearPack = markNamedPart(makeMesh('turret_rear_power_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.22 * S, 0.20 * S, 0.026 * S, 2, 2.4, 0.90)), matArmor));
    rearPack.position.set(0, 0.145 * S, -0.23 * S);
    turretYaw.add(rearPack);

    const cellCore = makeMesh('turret_power_cell_glow', makeRoundedBox(0.11 * S, 0.09 * S, 0.036 * S, 0.008 * S, 1, 2.4), matGlow, false);
    cellCore.position.set(0, 0.15 * S, -0.325 * S);
    turretYaw.add(cellCore);

    const finGeo = makeRoundedBox(0.24 * S, 0.018 * S, 0.032 * S, 0.005 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`turret_rear_heatsink_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, 0.08 * S + f * 0.062 * S, -0.325 * S);
        if (f === 1) fin.scale.x = 0.42;
        turretYaw.add(fin);
    }
    finGeo.dispose();

    // Top Carry Handle on Rear Pack
    const handlePts = [
        [-0.095 * S, 0.245 * S, -0.20 * S],
        [-0.095 * S, 0.315 * S, -0.23 * S],
        [0, 0.325 * S, -0.24 * S],
        [0.095 * S, 0.315 * S, -0.23 * S],
        [0.095 * S, 0.245 * S, -0.20 * S]
    ];
    turretYaw.add(makeMesh('turret_carry_handle', makeTaperedTube(handlePts, 0.015 * S, 14, 8), matChrome));

    // Spinning Top Coolant Rotor on Rear Pack (Continuous Rotary Idle Motion with radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [0, 0.262 * S, -0.23 * S], {
        role: 'coolant_rotor', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([[0, -0.018 * S], [0.032 * S, -0.018 * S], [0.028 * S, 0.018 * S], [0, 0.018 * S]], 10);
    rotorPivot.add(makeMesh('turret_coolant_rotor_hub', rotorHubGeo, matSlew));
    rotorHubGeo.dispose();
    const bladeGeo = makeRoundedBox(L.rRotor * 0.92, 0.010 * S, 0.024 * S, 0.003 * S, 1, 2.4);
    for (let b = 0; b < 4; b++) {
        const blade = makeMesh(`turret_coolant_blade_${b + 1}`, bladeGeo, matSlew);
        const a = (b / 4) * Math.PI * 2;
        blade.position.set(Math.cos(a) * L.rRotor * 0.42, 0, Math.sin(a) * L.rRotor * 0.42);
        blade.rotation.y = -a;
        blade.rotation.x = 0.24;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // Macro Asymmetry: Left Side Pulse-Cell Ammo Drum (+X) + Right Side Telemetry Antenna (-X)
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.075 * S], [L.rDrum * 0.88, -0.075 * S], [L.rDrum, -0.055 * S],
        [L.rDrum, 0.055 * S], [L.rDrum * 0.88, 0.075 * S], [0, 0.075 * S]
    ], 16));
    drumGeo.rotateZ(Math.PI * 0.5);
    const ammoDrum = markNamedPart(makeMesh('turret_side_ammo_drum', drumGeo, matArmor));
    ammoDrum.position.set(L.cheekX + 0.095 * S, 0.145 * S, -0.04 * S);
    turretYaw.add(ammoDrum);

    const matDial = makeCanvasDecal('mat_turret_charge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 0.75, Math.PI * 2.05);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('98%', w * 0.5, h * 0.52, w * 0.56);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('turret_ammo_gauge_decal', ammoDrum, matDial, [L.rDrum * 1.45, L.rDrum * 1.45], {
        face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: turretYaw
    });

    const antBase = makeMesh('turret_telemetry_pod', makeRoundedBox(0.055 * S, 0.085 * S, 0.11 * S, 0.012 * S, 1, 2.4), matFrame);
    antBase.position.set(-(L.cheekX + 0.042 * S), 0.155 * S, -0.05 * S);
    turretYaw.add(antBase);
    const antMast = makeMesh('turret_telemetry_antenna', makeTaperedTube([
        [-(L.cheekX + 0.052 * S), 0.18 * S, -0.07 * S],
        [-(L.cheekX + 0.068 * S), 0.36 * S, -0.10 * S],
        [-(L.cheekX + 0.074 * S), 0.46 * S, -0.12 * S]
    ], [0.012 * S, 0.007 * S, 0.005 * S], 10, 8), matChrome);
    turretYaw.add(antMast);
    const antTip = makeMesh('turret_antenna_beacon', new THREE.SphereGeometry(0.014 * S, 8, 8), matGlow, false);
    antTip.position.set(-(L.cheekX + 0.074 * S), 0.468 * S, -0.12 * S);
    turretYaw.add(antTip);

    // ---- 4. Pitched Weapon Pod & Optical Head (barrel_pitch_pivot) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-30, 18] }
    }));

    // Coupled Telescoping Pitch Actuator bridging turretYaw -> barrelPitch
    buildTelescopingPiston(
        'turret_pitch_piston',
        turretYaw, [0, 0.065 * S, -0.095 * S],
        barrelPitch, [0, -0.065 * S, -0.115 * S],
        [0.022 * S, 0.014 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.018 * S, maxStrokeRatio: 0.55 }
    );

    const receiver = markNamedPart(makeMesh('turret_weapon_receiver', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.19 * S, 0.40 * S, 0.026 * S, 2, 2.4)), matFrame));
    receiver.position.set(0, 0.015 * S, 0.03 * S);
    barrelPitch.add(receiver);

    // Sculpted Split-Wing Armored Carapace
    const wingArmorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.23 * S, 0.44 * S, 0.026 * S, 2, 2.35, 0.84));
    for (const sgn of [-1, 1]) {
        const wing = markNamedPart(makeMesh(`turret_carapace_wing_${sgn > 0 ? 'l' : 'r'}`, wingArmorGeo, matArmor));
        wing.position.set(sgn * 0.145 * S, 0.048 * S, 0.035 * S);
        wing.rotation.z = -sgn * 0.14;
        barrelPitch.add(wing);
    }
    wingArmorGeo.dispose();

    // Upper Optical Brow Cowling + Top Recessed Louver Vent
    const cowling = markNamedPart(makeMesh('turret_optic_cowling', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.115 * S, 0.42 * S, 0.028 * S, 2, 2.35, 0.86)), matArmor));
    cowling.position.set(0, 0.148 * S, 0.045 * S);
    barrelPitch.add(cowling);

    const topVent = makeMesh('turret_top_vent_panel', makeRecessedPanel(0.16 * S, 0.024 * S, 0.14 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }), matFrame);
    topVent.position.set(0, 0.212 * S, -0.04 * S);
    barrelPitch.add(topVent);

    // Top Stencil Marking Decal
    const matStencil = makeCanvasDecal('mat_turret_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(18, 22, w - 36, 16);
        ctx2d.fillRect(18, h - 38, w - 36, 16);
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('UNIT-07', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 256 });
    mountSurfaceDecal('turret_top_stencil', cowling, matStencil, [0.17 * S, 0.085 * S], {
        face: '+y', offsetUV: [0, -0.10 * S], surfaceOffset: 0.005 * S, parent: barrelPitch
    });

    // Optical Scanner Eye Housing (+Z Front Face)
    const opticBezelGeo = makeLatheProfile([
        [0, 0], [L.rOptic * 1.24, 0], [L.rOptic * 1.18, 0.032 * S],
        [L.rOptic * 0.94, 0.046 * S], [0, 0.046 * S]
    ], 16);
    opticBezelGeo.rotateX(Math.PI * 0.5);
    const opticBezel = markNamedPart(makeMesh('turret_optic_bezel', opticBezelGeo, matFrame));
    opticBezel.position.set(0, 0.148 * S, 0.242 * S);
    barrelPitch.add(opticBezel);

    const opticCore = makeMesh('turret_optic_core', new THREE.SphereGeometry(L.rOptic * 0.72, 12, 10), matGlow, false);
    opticCore.scale.set(1, 1, 0.55);
    opticCore.position.set(0, 0.148 * S, 0.278 * S);
    barrelPitch.add(opticCore);

    const opticGlass = makeMesh('turret_optic_lens', new THREE.SphereGeometry(L.rOptic * 0.88, 14, 10), matGlass, false);
    opticGlass.scale.set(1, 1, 0.60);
    opticGlass.position.set(0, 0.148 * S, 0.282 * S);
    barrelPitch.add(opticGlass);

    // Secondary Rangefinder Diode beside Optic
    const laserPod = makeMesh('turret_laser_rangefinder', makeRoundedBox(0.042 * S, 0.038 * S, 0.072 * S, 0.008 * S, 1, 2.4), matChrome);
    laserPod.position.set(0.088 * S, 0.132 * S, 0.242 * S);
    barrelPitch.add(laserPod);
    const laserDot = makeMesh('turret_laser_emitter', new THREE.SphereGeometry(0.011 * S, 8, 8), matGlow, false);
    laserDot.position.set(0.088 * S, 0.132 * S, 0.278 * S);
    barrelPitch.add(laserDot);

    // Optional Heavy Ballistic Front Armor Shield (structure knob)
    if (hasArmorShield) {
        const shieldGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.46 * S, 0.22 * S, 0.032 * S, 0.85, 0.20, { segX: 12, segY: 6, oval: 0.25 }));
        const shield = markNamedPart(makeMesh('turret_ballistic_shield', shieldGeo, matArmor));
        shield.position.set(0, 0.265 * S, 0.195 * S);
        shield.rotation.x = -0.34;
        barrelPitch.add(shield);

        const bracketGeo = makeRoundedBox(0.036 * S, 0.085 * S, 0.055 * S, 0.008 * S, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const brk = makeMesh(`turret_shield_bracket_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matFrame);
            brk.position.set(sgn * 0.135 * S, 0.215 * S, 0.165 * S);
            brk.rotation.x = -0.25;
            barrelPitch.add(brk);
        }
        bracketGeo.dispose();
    }

    // ---- 5. Recoiling Pulse Barrel Assembly (recoil_pivot) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, L.barrelLocalY, L.barrelBaseZ], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const buildSingleBarrel = (namePrefix, offsetX, rOuter, len) => {
        const bGeo = makeLatheProfile([
            [0, -0.04 * S],
            [rOuter * 1.25, -0.04 * S],
            [rOuter * 1.25, len * 0.30],
            [rOuter * 0.96, len * 0.34],
            [rOuter * 0.96, len * 0.86],
            [rOuter * 1.18, len * 0.88],
            [rOuter * 1.18, len],
            [0, len]
        ], 14);
        bGeo.rotateX(Math.PI * 0.5);
        const barrel = markNamedPart(makeMesh(`${namePrefix}_tube`, bGeo, matChrome));
        barrel.position.set(offsetX, 0, 0);
        recoilPivot.add(barrel);

        const collarGeo = makeLatheProfile([
            [0, len * 0.36], [rOuter * 1.15, len * 0.36],
            [rOuter * 1.15, len * 0.46], [0, len * 0.46]
        ], 12);
        collarGeo.rotateX(Math.PI * 0.5);
        const coil = makeMesh(`${namePrefix}_coil`, collarGeo, matGlow, false);
        coil.position.set(offsetX, 0, 0);
        recoilPivot.add(coil);
    };

    if (barrelMode === 'twin_linked') {
        const yoke = makeMesh('turret_twin_barrel_yoke', makeRoundedBox(0.18 * S, 0.085 * S, 0.11 * S, 0.014 * S, 2, 2.4), matFrame);
        yoke.position.set(0, 0, 0.03 * S);
        recoilPivot.add(yoke);
        buildSingleBarrel('barrel_twin_l', 0.056 * S, 0.028 * S, L.barrelLen);
        buildSingleBarrel('barrel_twin_r', -0.056 * S, 0.028 * S, L.barrelLen);
    } else if (barrelMode === 'heavy_rail') {
        const railHousing = markNamedPart(makeMesh('barrel_rail_shroud', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.11 * S, L.barrelLen * 0.88, 0.018 * S, 2, 2.4)), matArmor));
        railHousing.position.set(0, 0, L.barrelLen * 0.42);
        recoilPivot.add(railHousing);
        const railGeo = makeRoundedBox(0.026 * S, 0.032 * S, L.barrelLen * 1.02, 0.006 * S, 1, 2.4);
        for (const sy of [-1, 1]) {
            const rail = makeMesh(`barrel_rail_bar_${sy > 0 ? 'top' : 'bot'}`, railGeo, matChrome);
            rail.position.set(0, sy * 0.044 * S, L.barrelLen * 0.50);
            recoilPivot.add(rail);
        }
        railGeo.dispose();
        const railGlow = makeMesh('barrel_rail_plasma_core', makeRoundedBox(0.036 * S, 0.028 * S, L.barrelLen * 0.78, 0.006 * S, 1, 2.4), matGlow, false);
        railGlow.position.set(0, 0, L.barrelLen * 0.48);
        recoilPivot.add(railGlow);
    } else {
        const jacket = makeMesh('barrel_pulse_jacket', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.095 * S, L.barrelLen * 0.52, 0.016 * S, 2, 2.4)), matFrame);
        jacket.position.set(0, 0, L.barrelLen * 0.24);
        recoilPivot.add(jacket);
        buildSingleBarrel('barrel_pulse_main', 0, 0.036 * S, L.barrelLen);
    }

    // ---- 6. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleLocalZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [0, L.hubY - 0.03 * S, -(L.rHub * 0.92 + 0.085 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_tripod_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_turret_head', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(barrelPitch, { name: 'col_barrel_pod', type: 'box', parentNode: barrelPitch, layer: 'mechanism' });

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