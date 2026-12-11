// Asset: habitat_laser_builder_tool | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Handheld sci-fi habitat laser builder tool with spinning plasma core, prismatic emitter shroud, and holographic blueprint HUD.
export const meta = {
    id: 'habitat_laser_builder_tool',
    name: 'Habitat Laser Builder Tool',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'laser_tool', 'energy_core', 'holographic_hud'],
    sceneTags: ['scifi', 'tool', 'laser', 'habitat_builder', 'construction', 'space', 'underwater', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alterra_white', options: ['alterra_white', 'hazard_yellow', 'deep_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.20, max: 0.38, step: 0.04 },
        chassisWidth: { type: 'number', group: 'proportion', default: 0.115, min: 0.095, max: 0.145, step: 0.015 },
        hasHoloDisplay: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Habitat Builder Mk-IV', values: { colorway: 'alterra_white', accentColor: '', barrelLength: 0.28, chassisWidth: 0.115, hasHoloDisplay: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Micro-Welder', values: { colorway: 'deep_cobalt', accentColor: '', barrelLength: 0.20, chassisWidth: 0.095, hasHoloDisplay: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Base Fabricator', values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', barrelLength: 0.38, chassisWidth: 0.140, hasHoloDisplay: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Deep-Sea Night Ops', values: { colorway: 'deep_cobalt', accentColor: '#00E5FF', barrelLength: 0.30, chassisWidth: 0.115, hasHoloDisplay: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Industrial Hazard Rig', values: { colorway: 'hazard_yellow', accentColor: '#FF6B2B', barrelLength: 0.24, chassisWidth: 0.135, hasHoloDisplay: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['scifi_scanner_handtool', 'modular_habitat_corridor', 'ion_power_cell_pickup', 'eva_engineer_character'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alterra_white', 'hazard_yellow', 'deep_cobalt'], 'alterra_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.20, 0.38, 0.28);
    const chassisWidth = clamp(options.chassisWidth, 0.095, 0.145, 0.115);
    const hasHoloDisplay = options.hasHoloDisplay !== undefined ? Boolean(options.hasHoloDisplay) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, chassisWidth, hasHoloDisplay, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic', hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        alterra_white: { body: '#E8EEF4', trim: '#2E6FD6', frame: '#363E4A', brass: '#D4A24C', grip: '#2B3038', glow: '#00E5FF' },
        hazard_yellow: { body: '#F2B830', trim: '#2E343D', frame: '#383F48', brass: '#C98A3A', grip: '#252A30', glow: '#FF9E2C' },
        deep_cobalt: { body: '#2D5DA1', trim: '#7CC6FE', frame: '#262D38', brass: '#C4CCD6', grip: '#1F242B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.alterra_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripW: 0.044 * S,
        gripH: 0.148 * S,
        gripD: 0.064 * S,
        chassisW: chassisWidth * S,
        chassisH: 0.132 * S,
        chassisLen: 0.265 * S,
        chassisY: 0.128 * S,
        chassisZ: 0.032 * S,
        barrelLen: barrelLength * S,
        rBarrel: 0.038 * S,
        rCore: 0.028 * S,
        rBattery: 0.027 * S,
        rProngOrbit: 0.040 * S,
        recoilStroke: 0.042 * S,
        emitterY: 0.132 * S,
        chamberStartZ: 0.155 * S,
        chamberLen: Math.max(0.085, barrelLength * 0.36) * S,
        slideBaseZ: (0.155 + Math.max(0.085, barrelLength * 0.36)) * S,
        shroudLen: Math.max(0.095, barrelLength * 0.44) * S,
        prongLen: Math.max(0.055, barrelLength * 0.24) * S,
        railTopY: 0.214 * S,
        railCenterZ: 0.045 * S,
        muzzleLocalZ: (Math.max(0.095, barrelLength * 0.44) + Math.max(0.055, barrelLength * 0.24) + 0.008) * S,
        hasHoloDisplay: hasHoloDisplay ? 1 : 0,
        enableCore: roleProfile.enableEnergyCore ? 1 : 0
    });

    const matBody = makeMat('mat_hbt_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.06, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_hbt_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.50, metalness: 0.12
    });
    const matFrame = makeMat('mat_hbt_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_hbt_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_hbt_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_hbt_glass', 'glass_clear', {
        color: '#9EE8FF', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_hbt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alterra_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hbt_body) matByName.mat_hbt_body.color.set(p.body);
        if (matByName.mat_hbt_trim) matByName.mat_hbt_trim.color.set(p.trim);
        if (matByName.mat_hbt_frame) matByName.mat_hbt_frame.color.set(p.frame);
        if (matByName.mat_hbt_brass) matByName.mat_hbt_brass.color.set(p.brass);
        if (matByName.mat_hbt_grip) matByName.mat_hbt_grip.color.set(p.grip);
        if (matByName.mat_hbt_glow) {
            matByName.mat_hbt_glow.color.set(g);
            setDayEmissive(matByName.mat_hbt_glow, g, 0.45);
            setNightEmissive(matByName.mat_hbt_glow, g, 1.65);
        }
    });

    // ---- 1. Ergonomic Pistol Grip & Trigger Assembly (Centered at [0, 0, 0]) ----
    const gripGroup = markNamedPart(makeGroup('tool_grip_assembly'));
    animGroup.add(gripGroup);

    const gripProfile = [
        [-0.036 * S, -0.072 * S],
        [0.024 * S, -0.076 * S],
        [0.034 * S, -0.020 * S],
        [0.028 * S, 0.048 * S],
        [0.038 * S, 0.084 * S],
        [-0.030 * S, 0.088 * S],
        [-0.042 * S, 0.018 * S]
    ];
    const gripCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gripProfile, L.gripW, 0.008 * S, {
        axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
    }), 0.10);
    const gripCore = makeMesh('grip_core', gripCoreGeo, matGrip);
    gripGroup.add(gripCore);
    gripCoreGeo.dispose();

    const gripSpineGeo = makeRoundedBox(L.gripW * 0.74, 0.125 * S, 0.024 * S, 0.006 * S, 2, 2.5);
    const gripSpine = makeMesh('grip_backstrap', gripSpineGeo, matTrim);
    gripSpine.position.set(0, 0.004 * S, -0.029 * S);
    gripSpine.rotation.x = 0.14;
    gripGroup.add(gripSpine);
    gripSpineGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 1.18, 0.028 * S, L.gripD * 1.16, 0.009 * S, 2, 2.5), 0.12);
    const pommel = makeMesh('grip_pommel_cap', pommelGeo, matFrame);
    pommel.position.set(0, -0.078 * S, -0.008 * S);
    gripGroup.add(pommel);
    pommelGeo.dispose();

    const lanyardGeo = new THREE.TorusGeometry(0.013 * S, 0.004 * S, 6, 12);
    const lanyardRing = makeMesh('grip_lanyard_ring', lanyardGeo, matBrass);
    lanyardRing.position.set(0, -0.094 * S, -0.026 * S);
    lanyardRing.rotation.y = Math.PI * 0.5;
    gripGroup.add(lanyardRing);
    lanyardGeo.dispose();

    const guardLoopGeo = makeBeveledExtrude([
        [0.022 * S, 0.004 * S], [0.086 * S, 0.004 * S], [0.096 * S, 0.068 * S],
        [0.080 * S, 0.072 * S], [0.072 * S, 0.018 * S], [0.022 * S, 0.018 * S]
    ], L.gripW * 0.56, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 });
    const triggerGuard = makeMesh('grip_trigger_guard', guardLoopGeo, matFrame);
    gripGroup.add(triggerGuard);
    guardLoopGeo.dispose();

    const triggerGeo = makeBeveledExtrude([
        [0.032 * S, 0.026 * S], [0.052 * S, 0.022 * S], [0.058 * S, 0.066 * S], [0.040 * S, 0.066 * S]
    ], L.gripW * 0.34, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 });
    const triggerMesh = makeMesh('grip_trigger_blade', triggerGeo, matBrass);
    gripGroup.add(triggerMesh);
    triggerGeo.dispose();

    // ---- 2. Inner Structural Spine & Lower Ion Power Cell ----
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 0.72, L.chassisH * 0.58, L.chassisLen * 0.94, 0.014 * S, 2, 2.5), 0.12);
    const innerSpine = markNamedPart(makeMesh('tool_inner_spine', spineGeo, matFrame));
    innerSpine.position.set(0, L.chassisY - 0.018 * S, L.chassisZ + 0.008 * S);
    animGroup.add(innerSpine);
    spineGeo.dispose();

    const batLen = 0.118 * S;
    const batGeo = makeLatheProfile([
        [0, -batLen * 0.5],
        [L.rBattery * 0.84, -batLen * 0.5],
        [L.rBattery, -batLen * 0.42],
        [L.rBattery, batLen * 0.42],
        [L.rBattery * 0.84, batLen * 0.5],
        [0, batLen * 0.5]
    ], 16);
    const batteryCell = markNamedPart(makeMesh('tool_ion_battery', batGeo, matTrim));
    batteryCell.position.set(0, L.chassisY - 0.062 * S, L.chassisZ + 0.068 * S);
    batteryCell.rotation.x = Math.PI * 0.5;
    animGroup.add(batteryCell);
    batGeo.dispose();

    for (const sz of [-1, 1]) {
        const capRingGeo = makeLatheProfile([
            [0, -0.010 * S], [L.rBattery * 1.09, -0.010 * S],
            [L.rBattery * 1.12, 0], [L.rBattery * 1.09, 0.010 * S], [0, 0.010 * S]
        ], 14);
        const batCollar = makeMesh(`battery_collar_${sz > 0 ? 'f' : 'b'}`, capRingGeo, matBrass);
        batCollar.position.set(0, L.chassisY - 0.062 * S, L.chassisZ + 0.068 * S + sz * (batLen * 0.36));
        batCollar.rotation.x = Math.PI * 0.5;
        animGroup.add(batCollar);
        capRingGeo.dispose();
    }

    const batGlowBandGeo = new THREE.TorusGeometry(L.rBattery * 1.03, 0.004 * S, 6, 16);
    const batGlowBand = makeMesh('battery_charge_ring', batGlowBandGeo, matGlow, false);
    batGlowBand.position.set(0, L.chassisY - 0.062 * S, L.chassisZ + 0.068 * S);
    animGroup.add(batGlowBand);
    batGlowBandGeo.dispose();

    // ---- 3. Sculpted Upper Chassis Cowling, Side Vents & Back-3/4 Bulkhead ----
    const cowlingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisLen, 0.024 * S, 2, 2.55, 0.92), 0.14);
    const mainChassis = markNamedPart(makeMesh('tool_main_chassis', cowlingGeo, matBody));
    mainChassis.position.set(0, L.chassisY + 0.010 * S, L.chassisZ);
    animGroup.add(mainChassis);
    cowlingGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 1.08, L.chassisH * 0.78, 0.044 * S, 0.012 * S, 2, 2.5), 0.14);
    const frontCollar = markNamedPart(makeMesh('tool_front_collar', collarGeo, matTrim));
    frontCollar.position.set(0, L.chassisY + 0.008 * S, L.chamberStartZ - 0.014 * S);
    animGroup.add(frontCollar);
    collarGeo.dispose();

    // Side recessed radiator panels (native upAxis '+x'/'-x' with zero manual rotation)
    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.020 * S, L.chassisH * 0.44, L.chassisLen * 0.46, 0.008 * S, 0.010 * S, 0.004 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const sideVent = makeMesh(`chassis_side_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matFrame);
        sideVent.position.set(sx * (L.chassisW * 0.5 + 0.002 * S), L.chassisY + 0.012 * S, L.chassisZ + 0.018 * S);
        animGroup.add(sideVent);
        ventGeo.dispose();
    }

    // Rear bulkhead recessed status bay (ensures rich back_34 view in all presets)
    const rearBayGeo = makeRecessedPanel(L.chassisW * 0.72, L.chassisH * 0.62, 0.024 * S, 0.010 * S, 0.012 * S, 0.004 * S, {
        upAxis: '-z'
    });
    const rearBay = markNamedPart(makeMesh('chassis_rear_bulkhead', rearBayGeo, matFrame));
    rearBay.position.set(0, L.chassisY + 0.006 * S, L.chassisZ - L.chassisLen * 0.5 - 0.003 * S);
    animGroup.add(rearBay);
    rearBayGeo.dispose();

    const rearCapGeo = makeLatheProfile([
        [0, 0], [0.019 * S, 0], [0.021 * S, 0.010 * S], [0.015 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const rearCap = makeMesh('rear_pressure_cap', rearCapGeo, matBrass);
    rearCap.position.set(0, L.chassisY - 0.004 * S, L.chassisZ - L.chassisLen * 0.5 - 0.008 * S);
    rearCap.rotation.x = -Math.PI * 0.5;
    animGroup.add(rearCap);
    rearCapGeo.dispose();

    // Top Utility Carry Rail & Status Strip (rich top_down detail)
    const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.088 * S, 0], [0.095 * S, 0], [0.082 * S, 0.024 * S], [-0.072 * S, 0.024 * S]
    ], 0.032 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const topRail = markNamedPart(makeMesh('tool_top_rail', railGeo, matFrame));
    topRail.position.set(0, L.chassisY + L.chassisH * 0.5 + 0.004 * S, L.railCenterZ);
    animGroup.add(topRail);
    railGeo.dispose();

    for (let i = -2; i <= 2; i++) {
        const lugGeo = makeRoundedBox(0.036 * S, 0.009 * S, 0.014 * S, 0.003 * S, 2, 2.4);
        const lug = makeMesh(`top_rail_lug_${i + 2}`, lugGeo, matBrass);
        lug.position.set(0, L.chassisY + L.chassisH * 0.5 + 0.026 * S, L.railCenterZ + i * 0.032 * S);
        animGroup.add(lug);
        lugGeo.dispose();
    }

    // Hero Asymmetry: Right-side (-X) external coolant conduit + Left-side (+X) rotary dial & crisp ID decal
    const conduitGeo = makeTaperedTube([
        [-L.rBattery * 0.72, L.chassisY - 0.062 * S, L.chassisZ + 0.078 * S],
        [-L.chassisW * 0.56, L.chassisY - 0.038 * S, L.chassisZ + 0.095 * S],
        [-L.chassisW * 0.57, L.chassisY + 0.010 * S, L.chamberStartZ - 0.018 * S],
        [-L.chassisW * 0.44, L.chassisY + 0.012 * S, L.chamberStartZ - 0.012 * S]
    ], [0.008 * S, 0.009 * S, 0.009 * S, 0.008 * S], 16, 8);
    const sideConduit = markNamedPart(makeMesh('tool_coolant_conduit', conduitGeo, matBrass));
    animGroup.add(sideConduit);
    conduitGeo.dispose();

    const dialGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.018 * S, 0.012 * S], [0.013 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const sideDial = markNamedPart(makeMesh('tool_mode_dial', dialGeo, matBrass));
    sideDial.position.set(L.chassisW * 0.49, L.chassisY + 0.010 * S, L.chassisZ - 0.072 * S);
    sideDial.rotation.z = -Math.PI * 0.5;
    animGroup.add(sideDial);
    dialGeo.dispose();

    const badgeMat = makeCanvasDecal('mat_hbt_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h * 0.28);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HB-04', w * 0.5, h * 0.66, w - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('HABITAT BUILDER', w * 0.5, h * 0.88, w - 28);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.20, transparent: false });
    mountSurfaceDecal('chassis_id_badge', mainChassis, badgeMat, [0.078 * S, 0.039 * S], {
        face: '+x', offsetUV: [0.022 * S, 0.038 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Chunky hardware rivets along chassis flanks
    const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-0.088 * S, 0.095 * S]) {
            const riv = makeMesh(`chassis_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.chassisW * 0.495), L.chassisY + 0.044 * S, L.chassisZ + sz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // ---- 4. Optional Holographic Blueprint Display (Structure Knob) ----
    if (hasHoloDisplay) {
        const holoGroup = markNamedPart(makeGroup('tool_holo_display'));
        holoGroup.position.set(0, L.chassisY + L.chassisH * 0.5 + 0.018 * S, L.chassisZ - L.chassisLen * 0.44);
        holoGroup.rotation.x = -0.32;
        animGroup.add(holoGroup);

        const bezelGeo = makeRecessedPanel(L.chassisW * 0.88, 0.072 * S, 0.022 * S, 0.008 * S, 0.009 * S, 0.004 * S, {
            upAxis: '-z'
        });
        const holoBezel = makeMesh('holo_screen_bezel', bezelGeo, matFrame);
        holoBezel.position.set(0, 0.032 * S, 0);
        holoGroup.add(holoBezel);
        bezelGeo.dispose();

        const holoMat = makeCanvasDecal('mat_hbt_holo_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#071B2B';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.22)';
            ctx2d.lineWidth = 2;
            for (let x = 32; x < w; x += 32) {
                ctx2d.beginPath(); ctx2d.moveTo(x, 0); ctx2d.lineTo(x, h); ctx2d.stroke();
            }
            for (let y = 32; y < h; y += 32) {
                ctx2d.beginPath(); ctx2d.moveTo(0, y); ctx2d.lineTo(w, y); ctx2d.stroke();
            }
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.34, h * 0.62, h * 0.32, Math.PI, 0);
            ctx2d.closePath();
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.14, h * 0.62);
            ctx2d.lineTo(w * 0.54, h * 0.62);
            ctx2d.stroke();
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 34px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('HAB-01', w * 0.58, h * 0.42, w * 0.38);
            ctx2d.fillStyle = '#9EE8FF';
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillText('PWR 98%', w * 0.58, h * 0.66, w * 0.38);
            ctx2d.fillRect(w * 0.58, h * 0.74, w * 0.32, 14);
        }, {
            width: 512, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
            emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.45,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('holo_blueprint_screen', holoBezel, holoMat, [L.chassisW * 0.72, 0.052 * S], {
            face: '-z', insideRecess: true, recessDepth: 0.007 * S, surfaceOffset: 0.002 * S, parent: holoGroup
        });

        for (const sx of [-1, 1]) {
            const bracket = makeStrutBetween(
                `holo_mount_strut_${sx > 0 ? 'l' : 'r'}`,
                [sx * L.chassisW * 0.34, 0.012 * S, 0.004 * S],
                [sx * L.chassisW * 0.34, -0.022 * S, 0.018 * S],
                0.007 * S, matBrass, { parent: holoGroup, embed: 0.008 * S }
            );
            holoGroup.add(bracket);
        }
    }

    // ---- 5. Open Plasma Chamber & Spinning Energy Core (`core_pivot`) ----
    const chamberCenterZ = L.chamberStartZ + L.chamberLen * 0.5;
    for (const sy of [-1, 1]) {
        const bridgeBar = makeStrutBetween(
            `chamber_bridge_${sy > 0 ? 'top' : 'bot'}`,
            [0, L.emitterY + sy * (L.rBarrel * 1.18), L.chamberStartZ - 0.015 * S],
            [0, L.emitterY + sy * (L.rBarrel * 1.18), L.slideBaseZ + 0.015 * S],
            [0.011 * S, 0.010 * S], matFrame, { parent: animGroup, embed: 0.010 * S }
        );
        animGroup.add(bridgeBar);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.emitterY, chamberCenterZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGeo.scale(0.82, 0.82, 1.45);
    corePivot.add(makeMesh('laser_plasma_core', coreGeo, matGlow, false));
    coreGeo.dispose();

    const glassSleeveGeo = makeLatheProfile([
        [0, -L.chamberLen * 0.48],
        [L.rBarrel * 0.92, -L.chamberLen * 0.48],
        [L.rBarrel * 0.98, 0],
        [L.rBarrel * 0.92, L.chamberLen * 0.48],
        [0, L.chamberLen * 0.48]
    ], 16);
    const glassSleeve = makeMesh('chamber_containment_glass', glassSleeveGeo, matGlass, false);
    glassSleeve.position.set(0, L.emitterY, chamberCenterZ);
    glassSleeve.rotation.x = Math.PI * 0.5;
    animGroup.add(glassSleeve);
    glassSleeveGeo.dispose();

    // ---- 6. Telescoping Emitter Shroud (`recoil_slide_pivot`) & Focusing Ring (`emitter_ring_pivot`) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.emitterY, L.slideBaseZ], {
        role: 'prismatic_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));
    const slideOffset = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', [0, 0, 0], [0, 0, 0]);

    const shroudGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.24, 0],
        [L.rBarrel * 1.28, L.shroudLen * 0.22],
        [L.rBarrel * 1.12, L.shroudLen * 0.35],
        [L.rBarrel * 1.18, L.shroudLen * 0.58],
        [L.rBarrel * 1.04, L.shroudLen * 0.85],
        [L.rBarrel * 0.88, L.shroudLen],
        [0, L.shroudLen]
    ], 16);
    const emitterShroud = makeMesh('emitter_barrel_shroud', shroudGeo, matBody);
    emitterShroud.rotation.x = Math.PI * 0.5;
    slideOffset.add(emitterShroud);
    shroudGeo.dispose();

    const innerNozzleGeo = makeLatheProfile([
        [0, L.shroudLen * 0.72],
        [L.rBarrel * 0.62, L.shroudLen * 0.72],
        [L.rBarrel * 0.56, L.shroudLen + 0.014 * S],
        [0, L.shroudLen + 0.014 * S]
    ], 14);
    const innerNozzle = makeMesh('emitter_focus_nozzle', innerNozzleGeo, matFrame);
    innerNozzle.rotation.x = Math.PI * 0.5;
    slideOffset.add(innerNozzle);
    innerNozzleGeo.dispose();

    const emitterApertureGeo = new THREE.TorusGeometry(L.rBarrel * 0.42, 0.005 * S, 6, 16);
    const emitterAperture = makeMesh('emitter_lens_ring', emitterApertureGeo, matGlow, false);
    emitterAperture.position.set(0, 0, L.shroudLen + 0.013 * S);
    slideOffset.add(emitterAperture);
    emitterApertureGeo.dispose();

    // Rotating focusing ring with 3 radial prongs (strictly clear of the central +Z bore corridor)
    const emitterRingPivot = markNamedPart(mountPivotAtLocal('emitter_ring_pivot', slideOffset, [0, 0, L.shroudLen * 0.86], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const focusRingGeo = new THREE.TorusGeometry(L.rBarrel * 1.06, 0.008 * S, 8, 18);
    emitterRingPivot.add(makeMesh('emitter_focus_ring', focusRingGeo, matBrass));
    focusRingGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.010 * S],
        [L.prongLen, -0.005 * S],
        [L.prongLen + 0.008 * S, 0.003 * S],
        [L.prongLen * 0.55, 0.012 * S],
        [0, 0.014 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);

    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI * 0.5;
        const prongHost = makeGroup(`emitter_prong_host_${i}`);
        prongHost.rotation.z = ang;
        emitterRingPivot.add(prongHost);

        const prong = makeMesh(`emitter_prong_${i}`, prongGeo, matFrame);
        prong.position.set(0, L.rProngOrbit, 0);
        prongHost.add(prong);

        const tipCapGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        const tipCap = makeMesh(`emitter_prong_tip_${i}`, tipCapGeo, matGlow, false);
        tipCap.position.set(0, L.rProngOrbit - 0.001 * S, L.prongLen + 0.005 * S);
        prongHost.add(tipCap);
        tipCapGeo.dispose();
    }
    prongGeo.dispose();

    // ---- 7. Hardware Sockets & Analytical Colliders ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', slideOffset, [0, 0, L.muzzleLocalZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY, L.railCenterZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([mainChassis, emitterShroud], {
        name: 'col_tool_chassis', type: 'box', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider(gripGroup, {
        name: 'col_tool_grip', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}