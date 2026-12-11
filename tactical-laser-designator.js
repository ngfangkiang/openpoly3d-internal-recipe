// Asset: tactical_laser_designator | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Handheld Tactical Laser Designator (Dual-Optic SOFLAM · Chunky Vinyl-Tactical Silhouette)
// Rig: handheld_showcase (grip-center [0,0,0], +Z emitter bore, articulated focus ring, lens cap, trigger & recoil shroud)

export const meta = {
    id: 'tactical_laser_designator',
    name: 'Tactical Laser Designator',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'target_designator', 'energy_core'],
    sceneTags: ['weapon', 'tactical', 'laser', 'designator', 'scifi', 'trooper', 'military', 'gadget', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_tactical', options: ['olive_tactical', 'desert_coyote', 'stealth_noir'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.36, max: 0.56, step: 0.04 },
        hasForegrip: { type: 'boolean', group: 'structure', default: true },
        hasSunshadeHood: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field Recon OD', values: { colorway: 'olive_tactical', accentColor: '', chassisLength: 0.44, hasForegrip: true, hasSunshadeHood: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Spotter', values: { colorway: 'stealth_noir', accentColor: '', chassisLength: 0.36, hasForegrip: false, hasSunshadeHood: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Artillery LLDR', values: { colorway: 'desert_coyote', accentColor: '', chassisLength: 0.56, hasForegrip: true, hasSunshadeHood: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops IR Lock', values: { colorway: 'stealth_noir', accentColor: '#00E5FF', chassisLength: 0.48, hasForegrip: true, hasSunshadeHood: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Rangefinder', values: { colorway: 'desert_coyote', accentColor: '#FF9E2C', chassisLength: 0.40, hasForegrip: false, hasSunshadeHood: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_recon_drone', 'laser_guided_missile', 'field_comms_backpack', 'tactical_helmet_nvg'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_tactical', 'desert_coyote', 'stealth_noir'], 'olive_tactical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 0.36, 0.56, 0.44);
    const hasForegrip = options.hasForegrip !== undefined ? Boolean(options.hasForegrip) : true;
    const hasSunshadeHood = options.hasSunshadeHood !== undefined ? Boolean(options.hasSunshadeHood) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasForegrip, hasSunshadeHood, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        olive_tactical: { body: '#4A5D44', core: '#333A42', metal: '#8C97A4', rubber: '#262A30', accent: '#D4A24C', lens: '#38B6FF', glow: '#FF3B30' },
        desert_coyote: { body: '#A68A64', core: '#3A3530', metal: '#989086', rubber: '#2B2724', accent: '#C87A28', lens: '#56C8FF', glow: '#FF9E2C' },
        stealth_noir: { body: '#363C46', core: '#22262E', metal: '#7E8A98', rubber: '#1C1F24', accent: '#4C9AFF', lens: '#00E5FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_tactical;
    const glowHex = resolveHex(accentColor, pal.glow);

    const chassisLen = chassisLength * S;
    const zRear = -chassisLen * 0.32;
    const zFront = chassisLen * 0.68;
    const chassisBotY = 0.056 * S;
    const chassisTopY = 0.194 * S;
    const chassisMidY = (chassisBotY + chassisTopY) * 0.5;
    const barrelLen = 0.098 * S;
    const barrelEndZ = zFront + barrelLen;
    const muzzleZ = hasSunshadeHood ? zFront + barrelLen + 0.042 * S : barrelEndZ + 0.010 * S;

    const L = strictLayout({
        S,
        chassisLen,
        chassisW: 0.136 * S,
        chassisH: chassisTopY - chassisBotY,
        chassisBotY,
        chassisTopY,
        chassisMidY,
        zRear,
        zFront,
        emitterY: chassisMidY + 0.006 * S,
        rBarrel: 0.036 * S,
        barrelLen,
        barrelEndZ,
        muzzleZ,
        opticX: 0.062 * S,
        opticY: chassisMidY + 0.012 * S,
        rOptic: 0.026 * S,
        podX: -0.072 * S,
        podY: chassisMidY - 0.004 * S,
        rGrip: 0.026 * S,
        gripLen: 0.155 * S,
        rEyecup: 0.025 * S
    });

    const matBody = makeMat('mat_tld_body', 'primary_surface', {
        color: pal.body, roughness: 0.54, metalness: 0.14, microKind: 'panel_lines'
    });
    const matCore = makeMat('mat_tld_core', 'metal_hardware', {
        color: pal.core, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matMetal = makeMat('mat_tld_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_tld_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_tld_grip', 'secondary_trim', {
        color: pal.rubber, roughness: 0.82, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matAccent = makeMat('mat_tld_accent', 'metal_hardware', {
        color: pal.accent, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_tld_glass', 'glass_clear', {
        color: pal.lens, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_tld_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 1.8, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tld_body) matByName.mat_tld_body.color.set(p.body);
        if (matByName.mat_tld_core) matByName.mat_tld_core.color.set(p.core);
        if (matByName.mat_tld_metal) matByName.mat_tld_metal.color.set(p.metal);
        if (matByName.mat_tld_rubber) matByName.mat_tld_rubber.color.set(p.rubber);
        if (matByName.mat_tld_grip) matByName.mat_tld_grip.color.set(p.rubber);
        if (matByName.mat_tld_accent) matByName.mat_tld_accent.color.set(p.accent);
        if (matByName.mat_tld_glass) matByName.mat_tld_glass.color.set(p.lens);
        if (matByName.mat_tld_glow) {
            matByName.mat_tld_glow.color.set(g);
            setDayEmissive(matByName.mat_tld_glow, g, 0.42);
            setNightEmissive(matByName.mat_tld_glow, g, 1.55);
        }
    });

    // ---- 1. Ergonomic Pistol Grip (Grip Center Strictly at [0, 0, 0]) & Trigger Assembly ----
    const gripProfile = [
        [0, -0.095 * S], [L.rGrip * 1.18, -0.095 * S], [L.rGrip * 1.12, -0.072 * S],
        [L.rGrip * 0.96, -0.048 * S], [L.rGrip * 1.05, -0.022 * S], [L.rGrip * 0.94, 0.004 * S],
        [L.rGrip * 1.04, 0.028 * S], [L.rGrip * 0.92, 0.052 * S], [L.rGrip * 1.16, 0.076 * S], [0, 0.076 * S]
    ];
    const gripGeo = makeLatheProfile(gripProfile, lodSeg(16, 10), [0.82, 1.0, 1.18]);
    const gripMesh = markNamedPart(makeMesh('designator_pistol_grip', gripGeo, matGrip));
    gripMesh.rotation.x = 0.14;
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const heelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.026 * S, 0.076 * S, 0.008 * S, 2, 2.45));
    const heelMesh = makeMesh('grip_battery_heel', heelGeo, matCore);
    heelMesh.position.set(0, -0.102 * S, -0.012 * S);
    heelMesh.rotation.x = 0.14;
    animGroup.add(heelMesh);
    heelGeo.dispose();

    const guardPts = [
        [0.018 * S, 0.064 * S], [0.102 * S, 0.064 * S], [0.106 * S, 0.022 * S],
        [0.088 * S, -0.004 * S], [0.022 * S, -0.008 * S], [0.022 * S, 0.008 * S],
        [0.082 * S, 0.010 * S], [0.092 * S, 0.026 * S], [0.088 * S, 0.050 * S], [0.018 * S, 0.050 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const guardMesh = markNamedPart(makeMesh('trigger_guard', guardGeo, matCore));
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.052 * S, 0.056 * S], {
        role: 'trigger_pull', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    }));
    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.008 * S, 0.006 * S], [0.008 * S, 0.006 * S], [0.016 * S, -0.016 * S],
        [0.008 * S, -0.036 * S], [-0.004 * S, -0.034 * S], [0.002 * S, -0.016 * S]
    ], 0.012 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }), 0.10);
    triggerPivot.add(makeMesh('laser_fire_trigger', trigGeo, matAccent));
    trigGeo.dispose();

    // ---- 2. Sculpted Multi-Tier Tactical Chassis & Armor Bumpers ----
    const chassisPts = [
        [L.zRear + 0.014 * S, L.chassisBotY + 0.016 * S],
        [L.zRear, L.chassisBotY + 0.044 * S],
        [L.zRear, L.chassisTopY - 0.024 * S],
        [L.zRear + 0.032 * S, L.chassisTopY],
        [L.zFront - 0.034 * S, L.chassisTopY],
        [L.zFront, L.chassisTopY - 0.022 * S],
        [L.zFront, L.chassisBotY + 0.020 * S],
        [L.zFront - 0.028 * S, L.chassisBotY],
        [0.020 * S, L.chassisBotY],
        [-0.035 * S, L.chassisBotY + 0.014 * S]
    ];
    const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chassisPts, L.chassisW, 0.012 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.14);
    const chassisMesh = markNamedPart(makeMesh('designator_main_chassis', chassisGeo, matBody));
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    const innerSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 0.72, 0.036 * S, L.chassisLen * 0.88, 0.008 * S, 2, 2.5));
    const innerSpine = makeMesh('chassis_lower_spine', innerSpineGeo, matCore);
    innerSpine.position.set(0, L.chassisBotY + 0.008 * S, (L.zRear + L.zFront) * 0.5);
    animGroup.add(innerSpine);
    innerSpineGeo.dispose();

    const frontBumperGeo = makeRoundedBox(L.chassisW + 0.018 * S, L.chassisH * 0.84, 0.046 * S, 0.014 * S, 2, 2.45);
    const frontBumper = markNamedPart(makeMesh('chassis_front_bumper', frontBumperGeo, matRubber));
    frontBumper.position.set(0, L.chassisMidY, L.zFront - 0.032 * S);
    animGroup.add(frontBumper);
    frontBumperGeo.dispose();

    const rearBumperGeo = makeRoundedBox(L.chassisW + 0.016 * S, L.chassisH * 0.82, 0.042 * S, 0.014 * S, 2, 2.45);
    const rearBumper = markNamedPart(makeMesh('chassis_rear_bumper', rearBumperGeo, matRubber));
    rearBumper.position.set(0, L.chassisMidY + 0.004 * S, L.zRear + 0.028 * S);
    animGroup.add(rearBumper);
    rearBumperGeo.dispose();

    // Recessed side cooling & electronics bays (flush-free proud clearance)
    for (const sx of [-1, 1]) {
        const bayGeo = makeRecessedPanel(0.022 * S, 0.068 * S, L.chassisLen * 0.44, 0.011 * S, 0.009 * S, 0.003 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const bay = makeMesh(`side_electronics_bay_${sx > 0 ? 'l' : 'r'}`, bayGeo, matCore);
        bay.position.set(sx * (L.chassisW * 0.5 + 0.007 * S), L.chassisMidY - 0.004 * S, (L.zRear + L.zFront) * 0.5 + 0.012 * S);
        animGroup.add(bay);
        bayGeo.dispose();
    }

    // Top Picatinny optic rail & raised carry-bridge
    const railBaseLen = L.chassisLen * 0.66;
    const railBaseZ = (L.zRear + L.zFront) * 0.5 + 0.012 * S;
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, railBaseLen, 0.005 * S, 2, 2.55));
    const railBase = markNamedPart(makeMesh('top_picatinny_rail', railBaseGeo, matCore));
    railBase.position.set(0, L.chassisTopY + 0.008 * S, railBaseZ);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const lugCount = Math.max(4, Math.floor(railBaseLen / (0.036 * S)));
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.5));
    for (let i = 0; i < lugCount; i++) {
        const tz = railBaseZ - railBaseLen * 0.42 + (lugCount > 1 ? (i / (lugCount - 1)) * railBaseLen * 0.84 : 0);
        const lug = makeMesh(`rail_lug_${i + 1}`, lugGeo, matMetal);
        lug.position.set(0, L.chassisTopY + 0.020 * S, tz);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // ---- 3. Primary Laser Emitter Barrel (+Z Bore), Focus Ring, Energy Core & Recoil Cooling Shroud ----
    const emitterProfile = [
        [0, -0.022 * S], [L.rBarrel * 1.18, -0.022 * S], [L.rBarrel * 1.18, 0.018 * S],
        [L.rBarrel * 0.96, 0.024 * S], [L.rBarrel * 0.96, L.barrelLen * 0.72],
        [L.rBarrel * 1.08, L.barrelLen * 0.78], [L.rBarrel * 1.04, L.barrelLen],
        [L.rBarrel * 0.76, L.barrelLen], [L.rBarrel * 0.72, L.barrelLen - 0.022 * S], [0, L.barrelLen - 0.022 * S]
    ];
    const emitterGeo = bakeConvexEdgeHighlight(makeLatheProfile(emitterProfile, lodSeg(20, 12)), 0.14);
    const emitterMesh = markNamedPart(makeMesh('main_laser_emitter_barrel', emitterGeo, matMetal));
    emitterMesh.position.set(0, L.emitterY, L.zFront);
    emitterMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(emitterMesh);
    emitterGeo.dispose();

    const focusRingPivot = markNamedPart(mountPivotAtLocal('focus_ring_pivot', animGroup, [0, L.emitterY, L.zFront + L.barrelLen * 0.44], {
        role: 'optic_focus', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-90, 90] }
    }));
    const ringProf = [
        [0, -0.018 * S], [L.rBarrel * 1.24, -0.018 * S], [L.rBarrel * 1.28, -0.010 * S],
        [L.rBarrel * 1.28, 0.010 * S], [L.rBarrel * 1.24, 0.018 * S], [0, 0.018 * S]
    ];
    const focusGeo = makeLatheProfile(ringProf, lodSeg(18, 10));
    const focusRingMesh = makeMesh('emitter_focus_ring', focusGeo, matRubber);
    focusRingMesh.rotation.x = Math.PI * 0.5;
    focusRingPivot.add(focusRingMesh);
    focusGeo.dispose();

    const gripTabGeo = makeRoundedBox(0.010 * S, 0.014 * S, 0.026 * S, 0.002 * S, 1, 2.4);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const tab = makeMesh(`focus_knurl_${i + 1}`, gripTabGeo, matAccent);
        tab.position.set(Math.cos(ang) * L.rBarrel * 1.24, Math.sin(ang) * L.rBarrel * 1.24, 0);
        tab.rotation.z = ang;
        focusRingPivot.add(tab);
    }
    gripTabGeo.dispose();

    // Recessed energy diode core under standard core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.emitterY, L.barrelEndZ - 0.020 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const diodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    corePivot.add(makeMesh('laser_diode_core', diodeGeo, matGlow, false));
    diodeGeo.dispose();

    const colRingGeo = new THREE.TorusGeometry(L.rBarrel * 0.72, 0.0038 * S, 6, lodSeg(16, 10));
    const colRing = makeMesh('laser_collimator_ring', colRingGeo, matGlow, false);
    colRing.position.set(0, L.emitterY, L.barrelEndZ - 0.006 * S);
    animGroup.add(colRing);
    colRingGeo.dispose();

    const mainLensProf = [
        [0, 0], [L.rBarrel * 0.74, 0], [L.rBarrel * 0.72, 0.006 * S], [L.rBarrel * 0.42, 0.012 * S], [0, 0.014 * S]
    ];
    const mainLensGeo = makeLatheProfile(mainLensProf, lodSeg(16, 10));
    const mainLens = makeMesh('main_laser_lens', mainLensGeo, matGlass, false);
    mainLens.position.set(0, L.emitterY, L.barrelEndZ - 0.010 * S);
    mainLens.rotation.x = Math.PI * 0.5;
    animGroup.add(mainLens);
    mainLensGeo.dispose();

    // Prismatic cooling shroud slide (strictly retracts -Z, zero +Z bore obstruction)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.emitterY, L.zFront + 0.016 * S], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-0.028 * S, 0] }, defaultOpenRatio: 0
    }));
    const shroudRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.016 * S, L.barrelLen * 0.62, 0.004 * S, 2, 2.5));
    for (const [tag, ox, oy] of [['top', 0, L.rBarrel * 1.48], ['bot', 0, -L.rBarrel * 1.48]]) {
        const sRail = makeMesh(`cooling_shroud_${tag}`, shroudRailGeo, matCore);
        sRail.position.set(ox, oy, L.barrelLen * 0.24);
        recoilPivot.add(sRail);
    }
    shroudRailGeo.dispose();

    // ---- 4. Asymmetric Secondary Thermal/Rangefinder Optic (+X) with Hinged Flip-Up Lens Cap ----
    const opticProf = [
        [0, -0.036 * S], [L.rOptic * 1.15, -0.036 * S], [L.rOptic * 1.15, 0.032 * S],
        [L.rOptic * 1.02, 0.044 * S], [L.rOptic * 1.02, 0.068 * S],
        [L.rOptic * 0.78, 0.068 * S], [L.rOptic * 0.76, 0.052 * S], [0, 0.052 * S]
    ];
    const opticGeo = bakeConvexEdgeHighlight(makeLatheProfile(opticProf, lodSeg(16, 10)), 0.12);
    const opticMesh = markNamedPart(makeMesh('thermal_rangefinder_optic', opticGeo, matCore));
    opticMesh.position.set(L.opticX, L.opticY, L.zFront - 0.012 * S);
    opticMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(opticMesh);
    opticGeo.dispose();

    const opticLensGeo = makeLatheProfile([[0, 0], [L.rOptic * 0.76, 0], [L.rOptic * 0.45, 0.008 * S], [0, 0.010 * S]], lodSeg(14, 10));
    const opticLens = makeMesh('thermal_sapphire_lens', opticLensGeo, matGlass, false);
    opticLens.position.set(L.opticX, L.opticY, L.zFront + 0.044 * S);
    opticLens.rotation.x = Math.PI * 0.5;
    animGroup.add(opticLens);
    opticLensGeo.dispose();

    const lensCapPivot = markNamedPart(mountPivotAtLocal('lens_cap_pivot', animGroup, [L.opticX, L.opticY + L.rOptic * 1.08, L.zFront + 0.054 * S], {
        role: 'hinge_cover', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-125, 0] }, defaultOpenRatio: 0.88
    }));
    const lensCapOffset = makeOffsetGroup(lensCapPivot, 'lens_cap_offset', { rot: [-1.88, 0, 0] });
    const capGeo = makeLatheProfile([[0, 0], [L.rOptic * 1.06, 0], [L.rOptic * 1.06, 0.012 * S], [L.rOptic * 0.92, 0.016 * S], [0, 0.016 * S]], lodSeg(14, 10));
    const capMesh = makeMesh('optic_flip_cap', capGeo, matRubber);
    capMesh.position.set(0, -L.rOptic * 1.06, 0.004 * S);
    capMesh.rotation.x = Math.PI * 0.5;
    lensCapOffset.add(capMesh);
    capGeo.dispose();

    const hingeLugGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.4);
    lensCapOffset.add(makeMesh('optic_cap_hinge', hingeLugGeo, matMetal));
    hingeLugGeo.dispose();

    // ---- 5. Asymmetric Side IR Strobe & Rotary Mode Selector Pod (-X) ----
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, 0.118 * S, 0.010 * S, 2, 2.45));
    const podMesh = markNamedPart(makeMesh('ir_strobe_selector_pod', podGeo, matBody));
    podMesh.position.set(L.podX, L.podY, (L.zRear + L.zFront) * 0.5 + 0.025 * S);
    animGroup.add(podMesh);
    podGeo.dispose();

    const dialProf = [
        [0, 0], [0.020 * S, 0], [0.022 * S, 0.008 * S], [0.018 * S, 0.018 * S], [0, 0.018 * S]
    ];
    const dialGeo = makeLatheProfile(dialProf, lodSeg(14, 8));
    const dialMesh = makeMesh('mode_selector_dial', dialGeo, matMetal);
    dialMesh.position.set(L.podX - 0.022 * S, L.podY + 0.006 * S, (L.zRear + L.zFront) * 0.5 + 0.018 * S);
    dialMesh.rotation.z = Math.PI * 0.5;
    animGroup.add(dialMesh);
    dialGeo.dispose();

    const strobeLedGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const strobeLed = makeMesh('ir_status_led', strobeLedGeo, matGlow, false);
    strobeLed.position.set(L.podX - 0.018 * S, L.podY + 0.016 * S, (L.zRear + L.zFront) * 0.5 + 0.064 * S);
    animGroup.add(strobeLed);
    strobeLedGeo.dispose();

    // ---- 6. Rear Ocular Eyepiece, Tilted OLED Telemetry Screen & Tactile Buttons (-Z Polish) ----
    const eyecupProf = [
        [0, 0], [L.rEyecup * 0.92, 0], [L.rEyecup * 0.84, 0.018 * S],
        [L.rEyecup * 1.06, 0.032 * S], [L.rEyecup * 0.90, 0.044 * S],
        [L.rEyecup * 1.18, 0.064 * S], [L.rEyecup * 0.86, 0.064 * S],
        [L.rEyecup * 0.72, 0.044 * S], [0, 0.044 * S]
    ];
    const eyecupGeo = makeLatheProfile(eyecupProf, lodSeg(16, 10));
    const eyecupMesh = markNamedPart(makeMesh('rear_ocular_eyecup', eyecupGeo, matRubber));
    eyecupMesh.position.set(-0.026 * S, L.chassisMidY + 0.020 * S, L.zRear - 0.006 * S);
    eyecupMesh.rotation.x = -Math.PI * 0.5;
    animGroup.add(eyecupMesh);
    eyecupGeo.dispose();

    const hudBezelGeo = makeRecessedPanel(0.064 * S, 0.050 * S, 0.022 * S, 0.007 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' });
    const hudBezel = markNamedPart(makeMesh('rear_oled_bezel', hudBezelGeo, matCore));
    hudBezel.position.set(0.028 * S, L.chassisMidY + 0.014 * S, L.zRear - 0.008 * S);
    animGroup.add(hudBezel);
    hudBezelGeo.dispose();

    const hudScreenGeo = makeRoundedBox(0.048 * S, 0.034 * S, 0.006 * S, 0.001 * S, 1, 2.2);
    const hudScreenBacking = makeMesh('rear_oled_screen_backing', hudScreenGeo, matCore);
    hudScreenBacking.position.set(0.028 * S, L.chassisMidY + 0.014 * S, L.zRear - 0.013 * S);
    animGroup.add(hudScreenBacking);
    hudScreenGeo.dispose();

    const hudDecalMat = makeCanvasDecal('mat_tld_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B161E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        // Crosshair reticle
        const cx = w * 0.34, cy = h * 0.52, r = h * 0.24;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(cx - r * 1.45, cy); ctx2d.lineTo(cx + r * 1.45, cy);
        ctx2d.moveTo(cx, cy - r * 1.45); ctx2d.lineTo(cx, cy + r * 1.45);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8F7FF';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('RNG 1420M', w * 0.56, h * 0.36, w * 0.38);
        ctx2d.fillText('AZ  047.5', w * 0.56, h * 0.56, w * 0.38);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('LSR ARMED', w * 0.56, h * 0.78, w * 0.38);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.16, metalness: 0.05,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.32, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('rear_oled_hud_decal', hudScreenBacking, hudDecalMat, [0.046 * S, 0.032 * S], {
        face: '-z', surfaceOffset: 0.0035 * S, parent: animGroup
    });

    const btnGeo = makeRoundedBox(0.012 * S, 0.010 * S, 0.012 * S, 0.002 * S, 1, 2.3);
    for (let i = 0; i < 4; i++) {
        const btn = makeMesh(`rear_ctrl_btn_${i + 1}`, btnGeo, i === 3 ? matAccent : matMetal);
        btn.position.set(-0.022 * S + i * 0.022 * S, L.chassisBotY + 0.026 * S, L.zRear - 0.008 * S);
        animGroup.add(btn);
    }
    btnGeo.dispose();

    // ---- 7. Technical Stencil Decal & Oversized Fasteners ----
    const stencilMat = makeCanvasDecal('mat_tld_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1A1F26';
        ctx2d.fillRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        // Warning triangle
        ctx2d.fillStyle = '#F5B82E';
        ctx2d.beginPath();
        ctx2d.moveTo(86, 46); ctx2d.lineTo(132, 126); ctx2d.lineTo(40, 126);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#16191E';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('!', 77, 118, 30);
        ctx2d.fillStyle = '#F0F4F8';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('LD-40 TACTICAL', 156, 86, w - 180);
        ctx2d.fillStyle = pal.accent;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('CLASS 4 LASER · SN-0842', 156, 126, w - 180);
    }, { width: 512, height: 180, roughness: 0.36, metalness: 0.12 });
    mountSurfaceDecal('chassis_stencil_decal', chassisMesh, stencilMat, [L.chassisLen * 0.36, 0.036 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.015 * S, 0.038 * S], parent: animGroup
    });

    const boltGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.008 * S, 6);
    for (const sx of [-1, 1]) {
        for (const [idx, bz] of [L.zRear + 0.056 * S, (L.zRear + L.zFront) * 0.5, L.zFront - 0.062 * S].entries()) {
            const bolt = makeMesh(`chassis_bolt_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, boltGeo, matMetal);
            bolt.position.set(sx * (L.chassisW * 0.5 + 0.002 * S), L.chassisTopY - 0.022 * S, bz);
            bolt.rotation.z = Math.PI * 0.5;
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // ---- 8. Structure Knob 1: Optional Angled Foregrip & Tripod Quick-Release Mount ----
    const foregripZ = L.zFront - 0.095 * S;
    if (hasForegrip) {
        const qrmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.024 * S, 0.088 * S, 0.006 * S, 2, 2.5));
        const qrm = markNamedPart(makeMesh('foregrip_rail_mount', qrmGeo, matCore));
        qrm.position.set(0, L.chassisBotY - 0.008 * S, foregripZ);
        animGroup.add(qrm);
        qrmGeo.dispose();

        const fgProf = [
            [0, -0.092 * S], [0.021 * S, -0.092 * S], [0.024 * S, -0.072 * S],
            [0.019 * S, -0.045 * S], [0.022 * S, -0.018 * S], [0.019 * S, 0.008 * S], [0, 0.008 * S]
        ];
        const fgGeo = makeLatheProfile(fgProf, lodSeg(14, 10));
        const fgMesh = markNamedPart(makeMesh('tactical_foregrip', fgGeo, matGrip));
        fgMesh.position.set(0, L.chassisBotY - 0.016 * S, foregripZ);
        fgMesh.rotation.x = -0.10;
        animGroup.add(fgMesh);
        fgGeo.dispose();

        const fgCapGeo = makeRoundedBox(0.044 * S, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.4);
        const fgCap = makeMesh('foregrip_endcap', fgCapGeo, matAccent);
        fgCap.position.set(0, L.chassisBotY - 0.110 * S, foregripZ + 0.009 * S);
        fgCap.rotation.x = -0.10;
        animGroup.add(fgCap);
        fgCapGeo.dispose();

        addSocket('grip_offhand', animGroup, [0, L.chassisBotY - 0.062 * S, foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    }

    // ---- 9. Structure Knob 2: Optional Extended Anti-Glint Sunshade Hood & Tactical Cable ----
    if (hasSunshadeHood) {
        const hoodSpan = L.barrelLen + 0.036 * S;
        const hoodFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0.012 * S], [hoodSpan, 0.010 * S], [hoodSpan - 0.016 * S, -0.012 * S], [0, -0.012 * S]
        ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
        for (const [idx, ang] of [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25].entries()) {
            const fin = makeMesh(`sunshade_hood_fin_${idx + 1}`, hoodFinGeo, matBody);
            fin.position.set(
                Math.cos(ang) * (L.rBarrel * 1.46),
                L.emitterY + Math.sin(ang) * (L.rBarrel * 1.46),
                L.zFront - 0.004 * S
            );
            fin.rotation.z = ang;
            animGroup.add(fin);
        }
        hoodFinGeo.dispose();

        const cablePts = [
            [L.podX + 0.008 * S, L.podY - 0.022 * S, (L.zRear + L.zFront) * 0.5 + 0.068 * S],
            [L.podX - 0.014 * S, L.podY - 0.036 * S, L.zFront - 0.036 * S],
            [-L.rBarrel * 1.12, L.emitterY - 0.024 * S, L.zFront + 0.014 * S]
        ];
        const cableGeo = makeTaperedTube(cablePts, [0.0065 * S, 0.006 * S, 0.0065 * S], lodSeg(12, 8), lodSeg(8, 6));
        animGroup.add(makeMesh('laser_power_cable', cableGeo, matRubber));
        cableGeo.dispose();
    }

    // ---- 10. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.emitterY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.chassisTopY + 0.028 * S, railBaseZ], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addSocket('underbarrel_slot', animGroup, [0, L.chassisBotY - 0.012 * S, foregripZ], [0, 0, 0], { accepts: ['tool', 'prop_small'] });

    addAutoCollider([chassisMesh, emitterMesh, frontBumper, rearBumper], {
        name: 'col_designator_body', type: 'box', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider([gripMesh, guardMesh], {
        name: 'col_designator_grip', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}