// Asset: zero_point_gravity_gun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z Muzzle)

export const meta = {
    id: 'zero_point_gravity_gun',
    name: 'Zero Point Gravity Gun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'gravity_manipulator'],
    sceneTags: ['weapon', 'scifi', 'gravity_gun', 'ranged', 'energy', 'trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.38, min: 0.28, max: 0.48, step: 0.04 },
        prongSpread: { type: 'number', group: 'proportion', default: 0.115, min: 0.09, max: 0.15, step: 0.01 },
        hasSideCapacitors: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Zero-Point Standard', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.38, prongSpread: 0.115, hasSideCapacitors: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Carbine', values: { rarity: 'rare', accentColor: '', barrelLength: 0.28, prongSpread: 0.09, hasSideCapacitors: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Singularity', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.48, prongSpread: 0.15, hasSideCapacitors: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Supercharged Overdrive', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.42, prongSpread: 0.13, hasSideCapacitors: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Prototype', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.34, prongSpread: 0.14, hasSideCapacitors: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['plasma_pulse_rifle', 'cyber_trooper_hero', 'quantum_energy_cell', 'grav_manipulator_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeStrutBetween, inferEquipmentRoleProfile,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeVolumetricShellPair,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.28, 0.48, 0.38);
    const prongSpread = clamp(options.prongSpread, 0.09, 0.15, 0.115);
    const hasSideCapacitors = options.hasSideCapacitors !== undefined ? Boolean(options.hasSideCapacitors) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, prongSpread, hasSideCapacitors, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { chassis: '#DCE4EC', frame: '#3A424E', steel: '#B8C4D0', copper: '#C49A52', grip: '#2C313A', glow: '#00E5FF' },
        epic: { chassis: '#2F5FA8', frame: '#28303D', steel: '#B2C0D0', copper: '#D4A24C', grip: '#232830', glow: '#38D9FF' },
        legendary: { chassis: '#D97228', frame: '#323842', steel: '#B8C4D0', copper: '#D49B45', grip: '#262B33', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const chamberStartZ = 0.22 * S;
    const chamberLen = barrelLength * S;
    const prongLen = chamberLen * 0.56;
    const muzzleLocalZ = chamberLen * 0.62 + prongLen + 0.024 * S;

    const L = strictLayout({
        S,
        barrelY: 0.112 * S,
        recW: 0.132 * S,
        recH: 0.128 * S,
        recLen: 0.34 * S,
        stockLen: 0.155 * S,
        chamberStartZ,
        chamberLen,
        rChamber: 0.072 * S,
        rCore: 0.042 * S,
        rRing1: 0.068 * S,
        rRing2: 0.056 * S,
        rCap: 0.028 * S,
        prongSpread: prongSpread * S,
        prongLen,
        recoilStroke: 0.048 * S,
        muzzleLocalZ,
        hasSideCapacitors
    });

    const matChassis = makeMat('mat_gg_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.44, metalness: 0.08,
        microKind: 'panel_lines', weathering: 'subtle', aoMode: 'warm'
    });
    const matFrame = makeMat('mat_gg_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matSteel = makeMat('mat_gg_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matCopper = makeMat('mat_gg_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_gg_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matCore = makeMat('mat_gg_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHalo = makeMat('mat_gg_halo', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.0,
        transparent: true, opacity: 0.30, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.05 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gg_chassis) matByName.mat_gg_chassis.color.set(p.chassis);
        if (matByName.mat_gg_frame) matByName.mat_gg_frame.color.set(p.frame);
        if (matByName.mat_gg_copper) matByName.mat_gg_copper.color.set(p.copper);
        if (matByName.mat_gg_core) {
            matByName.mat_gg_core.color.set(g);
            setDayEmissive(matByName.mat_gg_core, g, 0.45);
            setNightEmissive(matByName.mat_gg_core, g, 1.55);
        }
        if (matByName.mat_gg_halo) {
            matByName.mat_gg_halo.color.set(g);
            setDayEmissive(matByName.mat_gg_halo, g, 0.28);
            setNightEmissive(matByName.mat_gg_halo, g, 1.05);
        }
    });

    // 1. Ergonomic Pistol Grip (Strictly centered at [0, 0, 0])
    const gripGroup = markNamedPart(makeGroup('gg_pistol_grip_group'));
    const gripBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.145 * S, 0.062 * S, 0.014 * S, 2, 2.5));
    const gripBody = makeMesh('gg_grip_body', gripBodyGeo, matGrip);
    gripBody.rotation.x = 0.24;
    gripGroup.add(gripBody);
    gripBodyGeo.dispose();

    const gripPommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.072 * S, 0.008 * S, 2, 2.4));
    const gripPommel = makeMesh('gg_grip_pommel', gripPommelGeo, matFrame);
    gripPommel.position.set(0, -0.074 * S, -0.018 * S);
    gripPommel.rotation.x = 0.24;
    gripGroup.add(gripPommel);
    gripPommelGeo.dispose();

    for (const sx of [-1, 1]) {
        const panelGeo = makeRoundedBox(0.008 * S, 0.088 * S, 0.036 * S, 0.003 * S, 2, 2.4);
        const panel = makeMesh(`gg_grip_panel_${sx > 0 ? 'l' : 'r'}`, panelGeo, matChassis);
        panel.position.set(sx * 0.024 * S, -0.006 * S, -0.002 * S);
        panel.rotation.x = 0.24;
        gripGroup.add(panel);
        panelGeo.dispose();
    }

    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.015 * S, -0.048 * S], [0.095 * S, -0.048 * S], [0.112 * S, 0.052 * S],
        [0.094 * S, 0.058 * S], [0.080 * S, -0.030 * S], [0.018 * S, -0.030 * S]
    ], 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const trigGuard = makeMesh('gg_trigger_guard', trigGuardGeo, matFrame);
    gripGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const trigGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.038 * S, 0.016 * S, 0.004 * S, 2, 2.3));
    const trig = makeMesh('gg_trigger', trigGeo, matCopper);
    trig.position.set(0, 0.014 * S, 0.056 * S);
    trig.rotation.x = -0.32;
    gripGroup.add(trig);
    trigGeo.dispose();
    animGroup.add(gripGroup);

    // 2. Main Receiver Core & Armored Vinyl-Chibi Shroud
    const coreRecGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.88, L.recH * 0.86, L.recLen, 0.018 * S, 2, 2.5));
    const coreRec = markNamedPart(makeMesh('gg_receiver_core', coreRecGeo, matFrame));
    coreRec.position.set(0, L.barrelY, 0.055 * S);
    animGroup.add(coreRec);
    coreRecGeo.dispose();

    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH * 0.72, L.recLen * 0.82, 0.022 * S, 2, 2.6, 0.94));
    const shroud = markNamedPart(makeMesh('gg_receiver_shroud', shroudGeo, matChassis));
    shroud.position.set(0, L.barrelY + 0.022 * S, 0.058 * S);
    animGroup.add(shroud);
    shroudGeo.dispose();

    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.020 * S, 0.056 * S, 0.165 * S, 0.009 * S, 0.010 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const vent = makeMesh(`gg_side_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matFrame);
        vent.position.set(sx * (L.recW * 0.5 + 0.004 * S), L.barrelY + 0.016 * S, 0.062 * S);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    // Top Heavy Carry Rail & Optic Mount
    const railBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, 0.24 * S, 0.006 * S, 2, 2.5));
    const railBar = markNamedPart(makeMesh('gg_top_rail', railBarGeo, matSteel));
    railBar.position.set(0, L.barrelY + 0.105 * S, 0.058 * S);
    animGroup.add(railBar);
    railBarGeo.dispose();

    for (const [idx, rz] of [-0.032 * S, 0.148 * S].entries()) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.042 * S, 0.008 * S, 2, 2.4));
        const post = makeMesh(`gg_rail_post_${idx}`, postGeo, matFrame);
        post.position.set(0, L.barrelY + 0.076 * S, rz);
        animGroup.add(post);
        postGeo.dispose();
    }

    // 3. Rear Battery Pack & Shoulder Stock (Strictly z < 0)
    const stockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.84, L.recH * 0.88, L.stockLen, 0.020 * S, 2, 2.55));
    const stock = markNamedPart(makeMesh('gg_rear_battery_stock', stockGeo, matChassis));
    stock.position.set(0, L.barrelY - 0.008 * S, -0.165 * S);
    animGroup.add(stock);
    stockGeo.dispose();

    const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.88, L.recH * 0.96, 0.036 * S, 0.012 * S, 2, 2.4));
    const butt = markNamedPart(makeMesh('gg_rubber_buttpad', buttGeo, matGrip));
    butt.position.set(0, L.barrelY - 0.012 * S, -0.248 * S);
    animGroup.add(butt);
    buttGeo.dispose();

    const battCellGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.006 * S], [0.024 * S, 0.054 * S], [0.018 * S, 0.062 * S], [0, 0.062 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const cell = makeMesh(`gg_rear_cell_${sx > 0 ? 'l' : 'r'}`, battCellGeo, matCopper);
        cell.position.set(sx * 0.034 * S, L.barrelY + 0.042 * S, -0.175 * S);
        animGroup.add(cell);
    }
    battCellGeo.dispose();

    // 4. Forward Offhand Foregrip
    const foreCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.034 * S, 0.088 * S, 0.009 * S, 2, 2.4));
    const foreCollar = makeMesh('gg_foregrip_mount', foreCollarGeo, matFrame);
    foreCollar.position.set(0, 0.046 * S, 0.195 * S);
    animGroup.add(foreCollar);
    foreCollarGeo.dispose();

    const foreGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.112 * S, 0.052 * S, 0.013 * S, 2, 2.5));
    const foreGrip = markNamedPart(makeMesh('gg_offhand_foregrip', foreGripGeo, matGrip));
    foreGrip.position.set(0, -0.006 * S, 0.212 * S);
    foreGrip.rotation.x = -0.18;
    animGroup.add(foreGrip);
    foreGripGeo.dispose();

    // 5. Optional Side Capacitor Pods & Power Conduits (Structure Knob)
    if (L.hasSideCapacitors) {
        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCap * 0.72, 0], [L.rCap, 0.016 * S],
            [L.rCap, 0.135 * S], [L.rCap * 0.72, 0.152 * S], [0, 0.152 * S]
        ], 14));
        const coilGeo = makeLatheProfile([
            [0, 0], [L.rCap * 1.14, 0], [L.rCap * 1.14, 0.028 * S], [0, 0.028 * S]
        ], 14);
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const capX = sx * (L.recW * 0.5 + L.rCap + 0.016 * S);
            const capY = L.barrelY - 0.026 * S;
            const cap = makeMesh(`gg_capacitor_${sideTag}`, capGeo, matSteel);
            cap.position.set(capX, capY, 0.005 * S);
            cap.rotation.x = Math.PI * 0.5;
            animGroup.add(cap);

            const coil = makeMesh(`gg_cap_coil_${sideTag}`, coilGeo, matCopper);
            coil.position.set(capX, capY, 0.068 * S);
            coil.rotation.x = Math.PI * 0.5;
            animGroup.add(coil);

            makeStrutBetween(`gg_cap_brace_f_${sideTag}`, [sx * (L.recW * 0.36), capY + 0.012 * S, 0.125 * S], [capX, capY, 0.125 * S], 0.011 * S, matFrame, { embed: 0.014 * S, parent: animGroup });
            makeStrutBetween(`gg_cap_brace_r_${sideTag}`, [sx * (L.recW * 0.36), capY + 0.012 * S, 0.032 * S], [capX, capY, 0.032 * S], 0.011 * S, matFrame, { embed: 0.014 * S, parent: animGroup });

            const cableGeo = makeTaperedTube([
                [sx * (L.recW * 0.42), L.barrelY - 0.018 * S, -0.145 * S],
                [capX + sx * 0.012 * S, capY - 0.012 * S, -0.055 * S],
                [capX, capY, 0.018 * S]
            ], [0.010 * S, 0.011 * S, 0.010 * S], 12, 8);
            animGroup.add(makeMesh(`gg_power_cable_${sideTag}`, cableGeo, matCopper));
            cableGeo.dispose();
        }
        capGeo.dispose();
        coilGeo.dispose();
    }

    // 6. Recoil Slide & Forward Gravity Containment Chamber (-Z Prismatic Slide)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.chamberStartZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const recoilHost = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const rearCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rChamber * 1.18, 0], [L.rChamber * 1.24, 0.018 * S],
        [L.rChamber * 1.12, 0.056 * S], [0, 0.056 * S]
    ], 16));
    const rearCollar = markNamedPart(makeMesh('gg_emitter_collar_rear', rearCollarGeo, matFrame));
    rearCollar.rotation.x = Math.PI * 0.5;
    rearCollar.position.set(0, 0, -0.018 * S);
    recoilHost.add(rearCollar);
    rearCollarGeo.dispose();

    const frontRingZ = L.chamberLen * 0.62;
    const frontRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rChamber * 1.02, 0.018 * S, 10, 18));
    const frontRing = markNamedPart(makeMesh('gg_emitter_ring_front', frontRingGeo, matSteel));
    frontRing.position.set(0, 0, frontRingZ);
    recoilHost.add(frontRing);
    frontRingGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ang = (i * 120 + 30) * Math.PI / 180;
        const sx = Math.cos(ang) * (L.rChamber * 1.02);
        const sy = Math.sin(ang) * (L.rChamber * 1.02);
        makeStrutBetween(`gg_chamber_strut_${i}`, [sx, sy, 0.012 * S], [sx, sy, frontRingZ], 0.012 * S, matSteel, { embed: 0.014 * S, parent: recoilHost });
    }

    // 3 Chunky Gravity Manipulator Prongs (120 deg radial, clear +Z bore corridor)
    const clawShape = [
        [0, -0.018 * S],
        [L.prongLen * 0.34, L.prongSpread - L.rChamber + 0.016 * S],
        [L.prongLen * 0.84, L.prongSpread - L.rChamber + 0.004 * S],
        [L.prongLen, L.prongSpread - L.rChamber - 0.032 * S],
        [L.prongLen * 0.88, L.prongSpread - L.rChamber - 0.044 * S],
        [L.prongLen * 0.66, L.prongSpread - L.rChamber - 0.018 * S],
        [L.prongLen * 0.28, L.prongSpread - L.rChamber - 0.014 * S],
        [0, -0.042 * S]
    ];
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawShape, 0.026 * S, 0.005 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.14);
    const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.038 * S, 0.042 * S, 0.008 * S, 2, 2.4));
    const tipPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.032 * S, 0.004 * S, 2, 2.3));

    for (let i = 0; i < 3; i++) {
        const ang = (i * 120 + 90) * Math.PI / 180;
        const prongHolder = makeGroup(`gg_prong_holder_${i}`);
        prongHolder.position.set(0, 0, frontRingZ);
        prongHolder.rotation.z = ang - Math.PI * 0.5;

        const knuckle = makeMesh(`gg_prong_knuckle_${i}`, knuckleGeo, matFrame);
        knuckle.position.set(0, L.rChamber * 1.02, 0);
        prongHolder.add(knuckle);

        const prong = markNamedPart(makeMesh(`gg_emitter_prong_${i}`, prongGeo, matChassis));
        prong.position.set(0, L.rChamber * 1.04, 0.006 * S);
        prongHolder.add(prong);

        const tipPad = makeMesh(`gg_prong_tip_${i}`, tipPadGeo, matCore, false);
        tipPad.position.set(0, L.rChamber * 1.04 + (L.prongSpread - L.rChamber - 0.038 * S), L.prongLen * 0.90);
        prongHolder.add(tipPad);

        recoilHost.add(prongHolder);
    }
    prongGeo.dispose();
    knuckleGeo.dispose();
    tipPadGeo.dispose();

    // 7. Counter-Rotating Containment Rings & Zero-Point Energy Core
    const coreZ = L.chamberLen * 0.34;
    const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', recoilHost, [0, 0, coreZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ring1Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing1, 0.007 * S, 8, 18));
    ring1Pivot.add(makeMesh('gg_gimbal_ring_outer', ring1Geo, matCopper));
    ring1Geo.dispose();

    const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', recoilHost, [0, 0, coreZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ring2Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing2, 0.006 * S, 8, 16));
    ring2Pivot.add(makeMesh('gg_gimbal_ring_inner', ring2Geo, matSteel));
    ring2Geo.dispose();

    const nodeGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const n1 = makeMesh(`gg_ring1_node_${i}`, nodeGeo, matSteel);
        n1.position.set(Math.cos(a) * L.rRing1, Math.sin(a) * L.rRing1, 0);
        ring1Pivot.add(n1);
        const n2 = makeMesh(`gg_ring2_node_${i}`, nodeGeo, matCore, false);
        n2.position.set(Math.cos(a + 0.785) * L.rRing2, Math.sin(a + 0.785) * L.rRing2, 0);
        ring2Pivot.add(n2);
    }
    nodeGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', recoilHost, [0, 0, coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y', 'z'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 0)));
    const corePair = makeVolumetricShellPair('gg_zero_point_core', coreGeo, matCore, matHalo, {
        coreScale: 0.68, gltfSafeOpaqueCore: true
    });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    coreGeo.dispose();

    // 8. 512px Industrial Hazard Badge & Rear Diagnostic Telemetry Decals
    const badgeMat = makeCanvasDecal('mat_gg_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2A93B';
        for (let x = -h; x < w + h; x += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + 22, h);
            ctx2d.lineTo(x + 48, h - 38);
            ctx2d.lineTo(x + 26, h - 38);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ZERO-POINT', w * 0.5, h * 0.44, w - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('MK.IV GRAV-FIELD', w * 0.5, h * 0.70, w - 36);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.20 });

    mountSurfaceDecal('gg_badge_l', shroud, badgeMat, [0.12 * S, 0.056 * S], {
        face: '+x', offsetUV: [0, 0.012 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('gg_badge_r', shroud, badgeMat, [0.12 * S, 0.056 * S], {
        face: '-x', offsetUV: [0, 0.012 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const hudMat = makeCanvasDecal('mat_gg_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141921';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FLUX 98%', w * 0.5, h * 0.42, w - 32);
        for (let i = 0; i < 5; i++) {
            ctx2d.fillStyle = i < 4 ? glowHex : '#3A424E';
            ctx2d.fillRect(28 + i * 40, h * 0.58, 30, 56);
        }
    }, {
        width: 256, height: 256, roughness: 0.16, metalness: 0.10,
        transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('gg_rear_hud', stock, hudMat, [0.066 * S, 0.066 * S], {
        face: '+y', offsetUV: [0, 0.018 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 9. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, -0.006 * S, 0.212 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', recoilHost, [0, 0, L.muzzleLocalZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.barrelY + 0.116 * S, 0.058 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_gg_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}