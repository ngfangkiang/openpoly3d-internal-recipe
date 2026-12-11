// Asset: vertical_foregrip | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical rail-mounted vertical foregrip pickup with QD clamp, finger grooves, and optional pressure switch.
export const meta = {
    id: 'vertical_foregrip',
    name: 'Tactical Vertical Foregrip',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'weapon_attachment', 'rail_mount'],
    sceneTags: ['foregrip', 'vertical_grip', 'attachment', 'tactical', 'scifi', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'tactical_black', options: ['tactical_black', 'fde_tan', 'od_green', 'arctic_grey'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gripHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        railStyle: { type: 'select', group: 'structure', default: 'qd_lever', options: ['qd_lever', 'dual_bolt', 'skeleton_stubby'] },
        hasPressureSwitch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spec-Ops QD Foregrip',
            values: { finish: 'tactical_black', accentColor: '', gripHeight: 0.36, railStyle: 'qd_lever', hasPressureSwitch: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stubby Desert Grip',
            values: { finish: 'fde_tan', accentColor: '', gripHeight: 0.28, railStyle: 'skeleton_stubby', hasPressureSwitch: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Heavy Ranger Foregrip',
            values: { finish: 'od_green', accentColor: '', gripHeight: 0.44, railStyle: 'dual_bolt', hasPressureSwitch: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night-Ops Switch Grip',
            values: { finish: 'tactical_black', accentColor: '#00E5FF', gripHeight: 0.40, railStyle: 'qd_lever', hasPressureSwitch: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Arctic Patrol Grip',
            values: { finish: 'arctic_grey', accentColor: '#FF9E2C', gripHeight: 0.32, railStyle: 'dual_bolt', hasPressureSwitch: false, nightMode: false, scale: 1.02 }
        }
    },
    relatedAssets: ['tactical_reflex_sight', 'modular_rail_flashlight', 'suppressor_muzzle_brake', 'tactical_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferPropVfxRoleProfile, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['tactical_black', 'fde_tan', 'od_green', 'arctic_grey'], 'tactical_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gripHeight = clamp(options.gripHeight, 0.28, 0.44, 0.36);
    const railStyle = pick(options.railStyle, ['qd_lever', 'dual_bolt', 'skeleton_stubby'], 'qd_lever');
    const hasPressureSwitch = options.hasPressureSwitch !== undefined ? Boolean(options.hasPressureSwitch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, gripHeight, railStyle, hasPressureSwitch, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'rare', hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_black: { polymer: '#383E48', rubber: '#23272E', alloy: '#5B6472', steel: '#B8C4D0', accent: '#00E5FF', stencil: '#DCE4EC' },
        fde_tan: { polymer: '#9E8563', rubber: '#4E4335', alloy: '#6E5B43', steel: '#B6BEC8', accent: '#FF9E2C', stencil: '#FFF6E5' },
        od_green: { polymer: '#4A5D46', rubber: '#2B3429', alloy: '#556054', steel: '#B8C4D0', accent: '#56E39F', stencil: '#E6F0E4' },
        arctic_grey: { polymer: '#A6B2BF', rubber: '#3E4652', alloy: '#6A7684', steel: '#CFD8E3', accent: '#FF9E2C', stencil: '#23272E' }
    };
    const pal = PALETTES[finish] || PALETTES.tactical_black;
    const ledHex = resolveHex(accentColor, pal.accent);

    const isStubby = railStyle === 'skeleton_stubby';
    const L = strictLayout({
        S,
        capH: 0.044 * S,
        shaftH: (gripHeight - 0.125) * S,
        collarH: 0.046 * S,
        clampH: 0.068 * S,
        clampW: 0.118 * S,
        clampD: (isStubby ? 0.155 : 0.192) * S,
        rCap: 0.056 * S,
        rShaft: 0.048 * S,
        rCollar: 0.062 * S,
        railSlotW: 0.066 * S,
        jawThickX: 0.026 * S,
        totalH: (gripHeight + 0.033) * S
    });

    const yCapTop = L.capH;
    const yShaftTop = yCapTop + L.shaftH;
    const yCollarTop = yShaftTop + L.collarH;
    const yClampMid = yCollarTop + L.clampH * 0.5;
    const yClampTop = yCollarTop + L.clampH;

    const matPolymer = makeMat('mat_vfg_polymer', 'primary_surface', {
        color: pal.polymer, roughness: 0.54, metalness: 0.04, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_vfg_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matAlloy = makeMat('mat_vfg_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matSteel = makeMat('mat_vfg_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLed = makeMat('mat_vfg_led', 'emissive_core', {
        color: ledHex, roughness: 0.10, metalness: 0.12,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.tactical_black;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_vfg_polymer) matByName.mat_vfg_polymer.color.set(p.polymer);
        if (matByName.mat_vfg_rubber) matByName.mat_vfg_rubber.color.set(p.rubber);
        if (matByName.mat_vfg_alloy) matByName.mat_vfg_alloy.color.set(p.alloy);
        if (matByName.mat_vfg_steel) matByName.mat_vfg_steel.color.set(p.steel);
        if (matByName.mat_vfg_led) {
            matByName.mat_vfg_led.color.set(g);
            setDayEmissive(matByName.mat_vfg_led, g, 0.30);
            setNightEmissive(matByName.mat_vfg_led, g, 1.50);
        }
    });

    // 1. Waterproof Storage End-Cap (Bottom)
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCap * 0.84, 0], [L.rCap * 0.98, 0.008 * S],
        [L.rCap, L.capH * 0.68], [L.rCap * 0.92, L.capH * 0.86],
        [L.rShaft * 0.96, L.capH], [0, L.capH]
    ], 18, [0.94, 1.0, 1.06]), 0.12);
    animGroup.add(markNamedPart(makeMesh('foregrip_storage_cap', capGeo, matAlloy)));
    capGeo.dispose();

    const oringGeo = makeLatheProfile([
        [0, yCapTop - 0.006 * S], [L.rShaft * 0.99, yCapTop - 0.006 * S],
        [L.rShaft * 1.04, yCapTop], [L.rShaft * 0.99, yCapTop + 0.006 * S],
        [0, yCapTop + 0.006 * S]
    ], 16, [0.94, 1.0, 1.06]);
    animGroup.add(makeMesh('foregrip_cap_oring', oringGeo, matRubber));
    oringGeo.dispose();

    const capFluteGeo = makeRoundedBox(0.011 * S, L.capH * 0.56, 0.014 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const flute = makeMesh(`foregrip_cap_flute_${i + 1}`, capFluteGeo, matSteel);
        flute.position.set(Math.cos(a) * L.rCap * 0.92, L.capH * 0.42, Math.sin(a) * L.rCap * 1.03);
        flute.rotation.y = -a;
        animGroup.add(flute);
    }
    capFluteGeo.dispose();

    // 2. Sculpted Ergonomic Grip Shaft
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, yCapTop - 0.006 * S],
        [L.rShaft * 0.98, yCapTop - 0.006 * S],
        [L.rShaft * 1.06, yCapTop + L.shaftH * 0.22],
        [L.rShaft * 1.12, yCapTop + L.shaftH * 0.50],
        [L.rShaft * 0.99, yCapTop + L.shaftH * 0.80],
        [L.rShaft * 1.04, yShaftTop + 0.010 * S],
        [0, yShaftTop + 0.010 * S]
    ], 20, [0.92, 1.0, 1.10]), 0.10);
    animGroup.add(markNamedPart(makeMesh('foregrip_shaft_body', shaftGeo, matPolymer)));
    shaftGeo.dispose();

    // Front (+Z) Finger-Groove Indexing Ribs
    const ribCount = gripHeight >= 0.38 ? 4 : 3;
    const fingerRibGeo = makeRoundedBox(L.rShaft * 1.18, 0.017 * S, 0.022 * S, 0.006 * S, 2, 2.5);
    for (let i = 0; i < ribCount; i++) {
        const t = (i + 0.65) / (ribCount + 0.3);
        const yPos = yCapTop + L.shaftH * (0.16 + t * 0.66);
        const swell = Math.sin(t * Math.PI) * 0.006 * S;
        const rib = makeMesh(`foregrip_finger_rib_${i + 1}`, fingerRibGeo, matRubber);
        rib.position.set(0, yPos, L.rShaft * 1.06 + swell);
        animGroup.add(rib);
    }
    fingerRibGeo.dispose();

    // Back (-Z) Anti-Slip Palm Backstrap & Traction Bars
    const backstrapGeo = makeRoundedBox(L.rShaft * 0.96, L.shaftH * 0.78, 0.024 * S, 0.008 * S, 2, 2.4);
    const backstrap = markNamedPart(makeMesh('foregrip_palm_backstrap', backstrapGeo, matRubber));
    backstrap.position.set(0, yCapTop + L.shaftH * 0.48, -L.rShaft * 1.02);
    animGroup.add(backstrap);
    backstrapGeo.dispose();

    const backBarGeo = makeRoundedBox(L.rShaft * 0.82, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.3);
    for (let i = 0; i < 3; i++) {
        const bar = makeMesh(`foregrip_back_traction_${i + 1}`, backBarGeo, matAlloy);
        bar.position.set(0, yCapTop + L.shaftH * (0.28 + i * 0.21), -L.rShaft * 1.14);
        animGroup.add(bar);
    }
    backBarGeo.dispose();

    // Side (±X) Recessed Grip Texture Panels
    const sidePanelH = L.shaftH * 0.64;
    const sidePanelD = L.rShaft * 1.12;
    for (const [idx, sx] of [-1, 1].entries()) {
        const panelFace = sx > 0 ? '+x' : '-x';
        const panelGeo = makeRecessedPanel(0.018 * S, sidePanelH, sidePanelD, 0.009 * S, 0.006 * S, 0.003 * S, { upAxis: panelFace });
        const panel = makeMesh(`foregrip_side_panel_${idx === 0 ? 'r' : 'l'}`, panelGeo, matRubber);
        panel.position.set(sx * (L.rShaft * 0.92), yCapTop + L.shaftH * 0.50, 0);
        animGroup.add(panel);
        panelGeo.dispose();

        if (isStubby) {
            const strut = makeStrutBetween(
                `foregrip_skeleton_rib_${idx === 0 ? 'r' : 'l'}`,
                [sx * (L.rShaft * 0.97), yCapTop + L.shaftH * 0.22, -sidePanelD * 0.34],
                [sx * (L.rShaft * 0.97), yCapTop + L.shaftH * 0.78, sidePanelD * 0.34],
                0.006 * S, matAlloy, { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
            );
            strut.castShadow = true;
        }
    }

    // 3. Upper Hand-Stop Collar & Index Flange
    const collarPts = [
        [-L.rCollar * 0.92, -L.rCollar * 0.55], [-L.rCollar * 0.55, -L.rCollar * 0.96],
        [L.rCollar * 0.55, -L.rCollar * 0.96], [L.rCollar * 0.92, -L.rCollar * 0.55],
        [L.rCollar * 0.92, L.rCollar * 0.55], [L.rCollar * 0.55, L.rCollar * 1.02],
        [-L.rCollar * 0.55, L.rCollar * 1.02], [-L.rCollar * 0.92, L.rCollar * 0.55]
    ];
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarPts, L.collarH, 0.009 * S, {
        axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const collar = markNamedPart(makeMesh('foregrip_neck_collar', collarGeo, matAlloy));
    collar.position.set(0, yShaftTop + L.collarH * 0.48, 0);
    animGroup.add(collar);
    collarGeo.dispose();

    // Forward (+Z) Ergonomic Index Hand-Stop Lip
    const handstopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.022 * S], [0.056 * S, -0.010 * S], [0.064 * S, 0.014 * S],
        [0.044 * S, 0.026 * S], [0, 0.024 * S]
    ], L.clampW * 0.76, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const handstop = markNamedPart(makeMesh('foregrip_handstop_lip', handstopGeo, matPolymer));
    handstop.position.set(0, yShaftTop + L.collarH * 0.52, L.rShaft * 0.92);
    animGroup.add(handstop);
    handstopGeo.dispose();

    // Rear (-Z) Lanyard / Sling Loop Boss
    const rearBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.032 * S, 0.008 * S, 2, 2.4));
    const rearBoss = makeMesh('foregrip_rear_sling_boss', rearBossGeo, matAlloy);
    rearBoss.position.set(0, yShaftTop + L.collarH * 0.52, -L.rCollar * 0.92);
    animGroup.add(rearBoss);
    rearBossGeo.dispose();

    const slingRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
    const slingRing = makeMesh('foregrip_sling_ring', slingRingGeo, matSteel);
    slingRing.position.set(0, yShaftTop + L.collarH * 0.48, -L.rCollar * 1.14);
    slingRing.rotation.y = Math.PI * 0.5;
    animGroup.add(slingRing);
    slingRingGeo.dispose();

    // 4. Top 1913 Picatinny Rail Clamp Saddle
    const clampDeckH = L.clampH * 0.54;
    const clampDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clampW, clampDeckH, L.clampD, 0.011 * S, 2, 2.5));
    const clampDeck = markNamedPart(makeMesh('foregrip_rail_clamp_base', clampDeckGeo, matAlloy));
    clampDeck.position.set(0, yCollarTop + clampDeckH * 0.44, 0);
    animGroup.add(clampDeck);
    clampDeckGeo.dispose();

    // Left & Right Dovetail Clamping Jaws (+Y Channel)
    const jawH = L.clampH * 0.56;
    const jawPts = [
        [-L.jawThickX * 0.5, 0], [L.jawThickX * 0.5, 0],
        [L.jawThickX * 0.5, jawH], [-L.jawThickX * 0.15, jawH],
        [-L.jawThickX * 0.5, jawH * 0.62], [-L.jawThickX * 0.18, jawH * 0.34],
        [-L.jawThickX * 0.5, jawH * 0.14]
    ];
    for (const [idx, sx] of [-1, 1].entries()) {
        const pts = sx > 0 ? jawPts : jawPts.map(([px, py]) => [-px, py]);
        const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.clampD * 0.94, 0.005 * S, {
            axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
        }), 0.14);
        const jaw = markNamedPart(makeMesh(`foregrip_rail_jaw_${idx === 0 ? 'r' : 'l'}`, jawGeo, matPolymer));
        jaw.position.set(sx * (L.railSlotW * 0.5 + L.jawThickX * 0.38), yCollarTop + clampDeckH * 0.78, 0);
        animGroup.add(jaw);
        jawGeo.dispose();
    }

    // Center Cross-Slot Recoil Lug & Top Relief Ridges (Top-Down Detail)
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railSlotW * 1.08, 0.020 * S, 0.024 * S, 0.004 * S, 1, 2.4));
    const recoilLug = markNamedPart(makeMesh('foregrip_recoil_lug', lugGeo, matSteel));
    recoilLug.position.set(0, yCollarTop + clampDeckH * 0.96, 0);
    animGroup.add(recoilLug);
    lugGeo.dispose();

    const railToothGeo = makeRoundedBox(L.railSlotW * 0.88, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.3);
    for (const sz of [-1, 1]) {
        const tooth = makeMesh(`foregrip_rail_rib_${sz > 0 ? 'f' : 'b'}`, railToothGeo, matAlloy);
        tooth.position.set(0, yCollarTop + clampDeckH * 0.92, sz * (L.clampD * 0.28));
        animGroup.add(tooth);
    }
    railToothGeo.dispose();

    // 5. Rail Locking Mechanism (Structure Knob Driven)
    if (railStyle === 'qd_lever') {
        const qdPivot = markNamedPart(mountPivotAtLocal('qd_lever_pivot', animGroup, [L.clampW * 0.50, yClampMid - 0.002 * S, L.clampD * 0.14], {
            role: 'clamp_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 85] }
        }));
        const qdOffset = makeOffsetGroup(qdPivot, 'qd_lever_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

        const camHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S], [0.022 * S, -0.008 * S], [0.024 * S, 0.016 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]
        ], 12));
        const camHub = makeMesh('foregrip_qd_cam_hub', camHubGeo, matSteel);
        camHub.rotation.z = -Math.PI * 0.5;
        qdOffset.add(camHub);
        camHubGeo.dispose();

        const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.016 * S, -0.015 * S], [0.016 * S, 0.015 * S],
            [-0.095 * S, 0.013 * S], [-0.108 * S, 0.004 * S],
            [-0.108 * S, -0.010 * S], [-0.088 * S, -0.016 * S]
        ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
        const leverArm = markNamedPart(makeMesh('foregrip_qd_lever_arm', leverArmGeo, matAlloy));
        leverArm.position.set(0.018 * S, 0, 0);
        qdOffset.add(leverArm);
        leverArmGeo.dispose();

        const lockBtnGeo = makeRoundedBox(0.014 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.4);
        const lockBtn = makeMesh('foregrip_qd_lock_tab', lockBtnGeo, matSteel);
        lockBtn.position.set(0.022 * S, 0.002 * S, -0.056 * S);
        qdOffset.add(lockBtn);
        lockBtnGeo.dispose();

        const nutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.006 * S], [0.020 * S, -0.006 * S], [0.020 * S, 0.018 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]
        ], 6));
        const tensionNut = makeMesh('foregrip_qd_tension_nut', nutGeo, matSteel);
        tensionNut.position.set(-L.clampW * 0.50, yClampMid - 0.002 * S, L.clampD * 0.14);
        tensionNut.rotation.z = Math.PI * 0.5;
        animGroup.add(tensionNut);
        nutGeo.dispose();
    } else if (railStyle === 'dual_bolt') {
        const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.006 * S], [0.022 * S, -0.006 * S], [0.022 * S, 0.018 * S], [0.016 * S, 0.024 * S], [0, 0.024 * S]
        ], 6));
        const barrelGeo = makeLatheProfile([
            [0, -0.006 * S], [0.018 * S, -0.006 * S], [0.018 * S, 0.014 * S], [0, 0.014 * S]
        ], 12);
        for (const [bi, bz] of [-0.26, 0.26].entries()) {
            const bolt = makeMesh(`foregrip_cross_bolt_${bi + 1}`, boltGeo, matSteel);
            bolt.position.set(L.clampW * 0.50, yClampMid - 0.002 * S, L.clampD * bz);
            bolt.rotation.z = -Math.PI * 0.5;
            animGroup.add(bolt);

            const nut = makeMesh(`foregrip_cross_nut_${bi + 1}`, barrelGeo, matAlloy);
            nut.position.set(-L.clampW * 0.50, yClampMid - 0.002 * S, L.clampD * bz);
            nut.rotation.z = Math.PI * 0.5;
            animGroup.add(nut);
        }
        boltGeo.dispose();
        barrelGeo.dispose();
    } else {
        const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.006 * S], [0.020 * S, -0.006 * S], [0.020 * S, 0.016 * S], [0.014 * S, 0.021 * S], [0, 0.021 * S]
        ], 6));
        for (const sx of [-1, 1]) {
            const bolt = makeMesh(`foregrip_stubby_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matSteel);
            bolt.position.set(sx * L.clampW * 0.50, yClampMid - 0.002 * S, 0);
            bolt.rotation.z = -sx * Math.PI * 0.5;
            animGroup.add(bolt);
        }
        boltGeo.dispose();
    }

    // 6. Optional Side Tactical Pressure Switch Pad (-X Asymmetric Hero Detail)
    if (hasPressureSwitch) {
        const swY = yCapTop + L.shaftH * 0.54;
        const swH = Math.min(L.shaftH * 0.52, 0.125 * S);
        const swBaseGeo = makeRecessedPanel(0.022 * S, swH, 0.044 * S, 0.007 * S, 0.006 * S, 0.003 * S, { upAxis: '-x' });
        const swBase = markNamedPart(makeMesh('foregrip_pressure_switch_pad', swBaseGeo, matAlloy));
        swBase.position.set(-L.rShaft * 1.00, swY, 0.004 * S);
        animGroup.add(swBase);
        swBaseGeo.dispose();

        const swBtnGeo = makeRoundedBox(0.012 * S, swH * 0.62, 0.024 * S, 0.004 * S, 1, 2.4);
        const swBtn = makeMesh('foregrip_pressure_button', swBtnGeo, matRubber);
        swBtn.position.set(-L.rShaft * 1.12, swY - 0.006 * S, 0.004 * S);
        animGroup.add(swBtn);
        swBtnGeo.dispose();

        // Retaining cable-tie bands wrapping switch onto shaft
        for (const sy of [-0.36, 0.36]) {
            const bandY = swY + swH * sy;
            const pts = [];
            for (let k = 0; k <= 12; k++) {
                const a = (k / 12) * Math.PI * 2;
                pts.push([Math.cos(a) * (L.rShaft * 1.02), bandY, Math.sin(a) * (L.rShaft * 1.16)]);
            }
            const bandGeo = makeTaperedTube(pts, 0.0048 * S, 16, 6, { profile: 'strap', closed: true });
            animGroup.add(makeMesh(`foregrip_switch_band_${sy > 0 ? 'top' : 'bot'}`, bandGeo, matRubber));
            bandGeo.dispose();
        }

        // Top strain-relief cable boot + localized Night LED indicator
        const bootGeo = makeLatheProfile([
            [0, 0], [0.009 * S, 0], [0.007 * S, 0.026 * S], [0.005 * S, 0.036 * S], [0, 0.036 * S]
        ], 10);
        const boot = makeMesh('foregrip_switch_cable_boot', bootGeo, matRubber);
        boot.position.set(-L.rShaft * 1.04, swY + swH * 0.46, 0.004 * S);
        animGroup.add(boot);
        bootGeo.dispose();

        const ledPivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-L.rShaft * 1.13, swY + swH * 0.30, 0.004 * S], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['x']
        }));
        const ledGeo = makeRoundedBox(0.008 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.4);
        ledPivot.add(makeMesh('foregrip_status_led', ledGeo, matLed, false));
        ledGeo.dispose();
    }

    // 7. Crisp Technical Spec Stencil Decal on Front (+Z) Clamp Nose
    const stencilMat = makeCanvasDecal('mat_vfg_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.stencil;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.stencil;
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VFG-1913', w * 0.5, h * 0.38, w - 44);
        ctx2d.fillStyle = ledHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('18 IN-LB', w * 0.5, h * 0.72, w - 44);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });
    mountSurfaceDecal('foregrip_clamp_stencil', clampDeck, stencilMat, [L.clampW * 0.72, clampDeckH * 0.74], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('top_stack', animGroup, [0, yClampTop, 0], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_foregrip_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}