// Asset: tactical_vertical_grip | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi tactical Picatinny vertical foregrip with articulated QD lever, rotary storage cap & optional laser pod.

export const meta = {
    id: 'tactical_vertical_grip',
    name: 'Tactical Vertical Grip',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'rail_attachment', 'energy_core'],
    sceneTags: ['weapon', 'tactical', 'foregrip', 'attachment', 'scifi_trooper', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_tac', options: ['obsidian_tac', 'fde_desert', 'od_ranger', 'arctic_spec'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gripHeight: { type: 'number', group: 'proportion', default: 0.28, min: 0.20, max: 0.36, step: 0.04 },
        hasLaserModule: { type: 'boolean', group: 'structure', default: true },
        hasQdLever: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops VFG', values: { colorway: 'obsidian_tac', accentColor: '', gripHeight: 0.28, hasLaserModule: true, hasQdLever: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stubby CQB Grip', values: { colorway: 'fde_desert', accentColor: '', gripHeight: 0.20, hasLaserModule: false, hasQdLever: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Marksman Grip', values: { colorway: 'od_ranger', accentColor: '', gripHeight: 0.36, hasLaserModule: true, hasQdLever: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night-Ops IR Foregrip', values: { colorway: 'obsidian_tac', accentColor: '#00E5FF', gripHeight: 0.30, hasLaserModule: true, hasQdLever: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Bolt-Lock Recon', values: { colorway: 'arctic_spec', accentColor: '#FF9E2C', gripHeight: 0.24, hasLaserModule: true, hasQdLever: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_carbine_rifle', 'holo_reflex_optic', 'tactical_suppressor', 'military_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_tac', 'fde_desert', 'od_ranger', 'arctic_spec'], 'obsidian_tac');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gripHeight = clamp(options.gripHeight, 0.20, 0.36, 0.28);
    const hasLaserModule = options.hasLaserModule !== undefined ? Boolean(options.hasLaserModule) : true;
    const hasQdLever = options.hasQdLever !== undefined ? Boolean(options.hasQdLever) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, gripHeight, hasLaserModule, hasQdLever, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper', rarity: 'rare'
    });

    const PALETTES = {
        obsidian_tac: { body: '#3A414A', rubber: '#22262C', metal: '#525964', steel: '#B8C4D0', brass: '#D4A24C', glow: '#00E5FF' },
        fde_desert: { body: '#9C8262', rubber: '#4E4133', metal: '#4A433B', steel: '#B8C0C8', brass: '#D4A24C', glow: '#FF9E2C' },
        od_ranger: { body: '#475A46', rubber: '#262E26', metal: '#3B423D', steel: '#B4C0CC', brass: '#CFA04A', glow: '#4ADE80' },
        arctic_spec: { body: '#DCE4EC', rubber: '#38404A', metal: '#5C6672', steel: '#C8D4E0', brass: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_tac;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftH = gripHeight * S;
    const shaftHalfH = shaftH * 0.5;
    const collarY = shaftHalfH + 0.022 * S;
    const clampH = 0.072 * S;
    const clampW = 0.118 * S;
    const clampLen = 0.188 * S;
    const clampCenterY = collarY + 0.044 * S;
    const clampTopY = clampCenterY + clampH * 0.5;
    const laserY = collarY - 0.014 * S;
    const laserZ = 0.078 * S;
    const laserLen = 0.088 * S;
    const laserFrontZ = laserZ + laserLen * 0.5;
    const fxY = hasLaserModule ? laserY : collarY + 0.008 * S;
    const fxZ = hasLaserModule ? laserFrontZ + 0.014 * S : 0.086 * S;

    const L = strictLayout({
        S, shaftH, shaftHalfH,
        rShaft: 0.046 * S, rCap: 0.052 * S, rBolt: 0.011 * S, rLens: 0.020 * S, rCable: 0.0065 * S,
        collarY, collarFrontZ: 0.076 * S,
        clampH, clampW, clampHalfW: clampW * 0.5, clampLen, clampCenterY, clampTopY,
        capY: -shaftHalfH - 0.028 * S, capH: 0.054 * S,
        laserY, laserZ, laserW: 0.078 * S, laserH: 0.068 * S, laserLen, laserFrontZ,
        fxY, fxZ, hasLaserModule, hasQdLever
    });

    const matBody = makeMat('mat_vfg_body', 'primary_surface', {
        color: pal.body, roughness: 0.66, metalness: 0.05, microKind: 'rubber', weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_vfg_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_vfg_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88, weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_vfg_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_vfg_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_vfg_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.58, depthWrite: false
    });
    const matCore = makeMat('mat_vfg_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_tac;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vfg_body) matByName.mat_vfg_body.color.set(p.body);
        if (matByName.mat_vfg_rubber) matByName.mat_vfg_rubber.color.set(p.rubber);
        if (matByName.mat_vfg_metal) matByName.mat_vfg_metal.color.set(p.metal);
        if (matByName.mat_vfg_steel) matByName.mat_vfg_steel.color.set(p.steel);
        if (matByName.mat_vfg_core) {
            matByName.mat_vfg_core.color.set(g);
            setDayEmissive(matByName.mat_vfg_core, g, 0.38);
            setNightEmissive(matByName.mat_vfg_core, g, 1.55);
        }
    });

    // 1. Ergonomic Contoured Vertical Shaft (oval palm-swell lathe profile)
    const sh = L.shaftHalfH;
    const rS = L.rShaft;
    const shaftGeo = makeLatheProfile([
        [0, -sh - 0.012 * S], [rS * 0.96, -sh - 0.012 * S], [rS * 1.04, -sh * 0.72],
        [rS * 0.94, -sh * 0.25], [rS * 1.06, sh * 0.14], [rS * 0.92, sh * 0.68],
        [rS * 1.02, sh + 0.012 * S], [0, sh + 0.012 * S]
    ], 24, [0.88, 1.0, 1.14], 42);
    const shaftMesh = markNamedPart(makeMesh('vfg_shaft_core', shaftGeo, matBody));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Sculpted rear ergonomic backstrap & front finger-groove ribs
    const backstrapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, -sh * 0.86], [-0.026 * S, -sh * 0.45], [-0.032 * S, 0.04 * S],
        [-0.022 * S, sh * 0.56], [-0.010 * S, sh * 0.86], [0.012 * S, sh * 0.86], [0.012 * S, -sh * 0.86]
    ], rS * 1.16, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.10);
    const backstrap = markNamedPart(makeMesh('vfg_rear_backstrap', backstrapGeo, matRubber));
    backstrap.position.set(0, 0, -rS * 0.92);
    animGroup.add(backstrap);
    backstrapGeo.dispose();

    const ribCount = 3;
    for (let i = 0; i < ribCount; i++) {
        const ry = -sh * 0.46 + i * (sh * 0.44);
        const ribGeo = makeRoundedBox(rS * 1.24, 0.024 * S, 0.032 * S, 0.009 * S, 2, 2.4);
        const rib = makeMesh(`vfg_finger_rib_${i + 1}`, ribGeo, matRubber);
        rib.position.set(0, ry, rS * 0.98);
        animGroup.add(rib);
        ribGeo.dispose();
    }

    // Recessed side knurled rubber grip panels (+X and -X)
    const panelH = Math.max(0.11 * S, L.shaftH * 0.62);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const pGeo = makeRecessedPanel(0.020 * S, panelH, 0.056 * S, 0.008 * S, 0.006 * S, 0.004 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const pMesh = markNamedPart(makeMesh(`vfg_grip_panel_${sideTag}`, pGeo, matRubber));
        pMesh.position.set(sx * (rS * 0.82), -0.006 * S, 0);
        animGroup.add(pMesh);
        pGeo.dispose();
    }

    // Left-side (+X) tactile remote pressure-switch pad with raised activation ridges
    const padH = panelH * 0.72;
    const padGeo = makeRoundedBox(0.016 * S, padH, 0.034 * S, 0.005 * S, 2, 2.4);
    const padMesh = markNamedPart(makeMesh('vfg_pressure_pad', padGeo, matMetal));
    padMesh.position.set(rS * 0.94, -0.004 * S, 0.002 * S);
    animGroup.add(padMesh);
    padGeo.dispose();

    for (const dy of [-padH * 0.24, padH * 0.24]) {
        const ridgeGeo = makeRoundedBox(0.009 * S, padH * 0.28, 0.022 * S, 0.003 * S, 2, 2.3);
        const ridge = makeMesh(`vfg_pad_button_${dy > 0 ? 'top' : 'bot'}`, ridgeGeo, matRubber);
        ridge.position.set(rS * 1.02, dy - 0.004 * S, 0.002 * S);
        animGroup.add(ridge);
        ridgeGeo.dispose();
    }

    // 2. Sculpted Hand-Stop Collar & MIL-STD-1913 Picatinny Rail Saddle
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.072 * S, -0.022 * S], [0.056 * S, -0.022 * S], [0.088 * S, -0.044 * S],
        [0.096 * S, -0.014 * S], [0.082 * S, 0.024 * S], [-0.084 * S, 0.024 * S], [-0.088 * S, 0.002 * S]
    ], L.clampW * 0.92, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const collarMesh = markNamedPart(makeMesh('vfg_handstop_collar', collarGeo, matBody));
    collarMesh.position.set(0, L.collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const chW = L.clampHalfW;
    const chH = L.clampH * 0.5;
    const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-chW, -chH], [chW, -chH], [chW, chH * 0.65], [chW * 0.62, chH],
        [chW * 0.54, chH * 0.48], [chW * 0.64, chH * 0.18], [chW * 0.42, chH * 0.02],
        [-chW * 0.42, chH * 0.02], [-chW * 0.64, chH * 0.18], [-chW * 0.54, chH * 0.48],
        [-chW * 0.62, chH], [-chW, chH * 0.65]
    ], L.clampLen, 0.007 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.16);
    const saddleMesh = markNamedPart(makeMesh('vfg_rail_saddle', saddleGeo, matMetal));
    saddleMesh.position.set(0, L.clampCenterY, 0);
    animGroup.add(saddleMesh);
    saddleGeo.dispose();

    // Top Picatinny recoil cross-lugs & side clamp jaw bar
    for (const sz of [-1, 1]) {
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clampW * 0.52, 0.018 * S, 0.024 * S, 0.004 * S, 2, 2.5));
        const lug = makeMesh(`vfg_recoil_lug_${sz > 0 ? 'f' : 'r'}`, lugGeo, matSteel);
        lug.position.set(0, L.clampCenterY + chH * 0.24, sz * L.clampLen * 0.28);
        animGroup.add(lug);
        lugGeo.dispose();
    }

    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.clampH * 0.72, L.clampLen * 0.86, 0.005 * S, 2, 2.5));
    const jawMesh = markNamedPart(makeMesh('vfg_clamp_jaw_r', jawGeo, matBody));
    jawMesh.position.set(-chW - 0.006 * S, L.clampCenterY - 0.004 * S, 0);
    animGroup.add(jawMesh);
    jawGeo.dispose();

    // Cross-bolts & spec decal boss on +X side of rail saddle
    const boltShaftGeo = makeLatheProfile([
        [0, -chW - 0.018 * S], [L.rBolt, -chW - 0.018 * S], [L.rBolt, chW + 0.018 * S], [0, chW + 0.018 * S]
    ], 12);
    boltShaftGeo.rotateZ(-Math.PI * 0.5);
    const hexHeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rBolt * 1.45, L.rBolt * 1.45, 0.014 * S, 6)));
    hexHeadGeo.rotateZ(Math.PI * 0.5);

    for (const sz of [-1, 1]) {
        const bz = sz * L.clampLen * 0.28;
        const bolt = makeMesh(`vfg_crossbolt_${sz > 0 ? 'f' : 'r'}`, boltShaftGeo, matSteel);
        bolt.position.set(0, L.clampCenterY - 0.008 * S, bz);
        animGroup.add(bolt);
        const nutL = makeMesh(`vfg_bolt_nut_l_${sz > 0 ? 'f' : 'r'}`, hexHeadGeo, matSteel);
        nutL.position.set(chW + 0.008 * S, L.clampCenterY - 0.008 * S, bz);
        animGroup.add(nutL);
    }
    boltShaftGeo.dispose();

    // Flat machined nameplate on +X rail saddle + 512px MIL-SPEC Canvas Decal
    const plateGeo = makeRoundedBox(0.010 * S, 0.036 * S, L.clampLen * 0.56, 0.003 * S, 2, 2.5);
    const plateMesh = markNamedPart(makeMesh('vfg_spec_plate', plateGeo, matMetal));
    plateMesh.position.set(chW + 0.002 * S, L.clampCenterY + 0.004 * S, 0);
    animGroup.add(plateMesh);
    plateGeo.dispose();

    const specDecalMat = makeCanvasDecal('mat_vfg_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.steel;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = pal.brass;
        ctx2d.fillRect(22, 22, 16, h - 44);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('OP3D-VFG-04', 56, 72, w - 80);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('MIL-STD-1913 · 45 IN-LB', 56, 114, w - 80);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('vfg_milspec_decal', plateMesh, specDecalMat, [L.clampLen * 0.48, 0.028 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Articulated Quick-Detach (QD) Throw Lever OR Dual Flush Bolt-Lock on -X
    if (L.hasQdLever) {
        const qdPivot = markNamedPart(mountPivotAtLocal('qd_lever_pivot', animGroup, [-chW - 0.014 * S, L.clampCenterY - 0.006 * S, L.clampLen * 0.26], {
            role: 'lever_latch', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 85] }
        }));
        const qdOffset = makeOffsetGroup(qdPivot, 'qd_lever_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

        const camGeo = makeLatheProfile([
            [0, -0.018 * S], [0.017 * S, -0.018 * S], [0.019 * S, 0], [0.017 * S, 0.018 * S], [0, 0.018 * S]
        ], 14);
        const camMesh = makeMesh('vfg_qd_cam', camGeo, matSteel);
        qdOffset.add(camMesh);
        camGeo.dispose();

        const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.014 * S, -0.015 * S], [0.016 * S, -0.015 * S], [0.016 * S, 0.015 * S],
            [-0.014 * S, 0.015 * S], [-0.098 * S, 0.018 * S], [-0.118 * S, 0.024 * S],
            [-0.124 * S, 0.004 * S], [-0.118 * S, -0.020 * S], [-0.092 * S, -0.016 * S]
        ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
        const leverMesh = markNamedPart(makeMesh('vfg_qd_lever_arm', leverGeo, matMetal));
        leverMesh.position.set(-0.008 * S, 0, 0);
        qdOffset.add(leverMesh);
        leverGeo.dispose();

        const lockTabGeo = makeRoundedBox(0.012 * S, 0.020 * S, 0.026 * S, 0.004 * S, 2, 2.4);
        const lockTab = makeMesh('vfg_qd_safety_tab', lockTabGeo, matBrass);
        lockTab.position.set(-0.014 * S, 0.002 * S, -0.056 * S);
        qdOffset.add(lockTab);
        lockTabGeo.dispose();
    } else {
        for (const sz of [-1, 1]) {
            const nutR = makeMesh(`vfg_bolt_nut_r_${sz > 0 ? 'f' : 'r'}`, hexHeadGeo, matBrass);
            nutR.position.set(-chW - 0.016 * S, L.clampCenterY - 0.008 * S, sz * L.clampLen * 0.28);
            animGroup.add(nutR);
        }
    }
    hexHeadGeo.dispose();

    // 4. Bottom Rotary Waterproof Battery Storage Cap (cap_twist_pivot)
    const capPivot = markNamedPart(mountPivotAtLocal('cap_twist_pivot', animGroup, [0, -L.shaftHalfH - 0.004 * S, 0], {
        role: 'storage_cap', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const rC = L.rCap;
    const capGeo = makeLatheProfile([
        [0, 0.010 * S], [rC * 0.84, 0.010 * S], [rC * 0.96, -0.004 * S],
        [rC * 1.02, -0.016 * S], [rC * 0.98, -0.044 * S], [rC * 0.78, -0.056 * S], [0, -0.056 * S]
    ], 16, [0.90, 1.0, 1.12], 32);
    const capMesh = markNamedPart(makeMesh('vfg_storage_cap', capGeo, matMetal));
    capPivot.add(capMesh);
    capGeo.dispose();

    const oringGeo = new THREE.TorusGeometry(rC * 0.88, 0.0055 * S, 8, 20);
    oringGeo.rotateX(Math.PI * 0.5);
    oringGeo.scale(0.90, 1.0, 1.12);
    const oringMesh = makeMesh('vfg_cap_oring', oringGeo, matBrass);
    oringMesh.position.set(0, -0.004 * S, 0);
    capPivot.add(oringMesh);
    oringGeo.dispose();

    const fluteGeo = makeRoundedBox(0.011 * S, 0.028 * S, 0.011 * S, 0.003 * S, 2, 2.3);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const flute = makeMesh(`vfg_cap_flute_${i + 1}`, fluteGeo, matRubber);
        flute.position.set(Math.cos(ang) * rC * 0.88, -0.030 * S, Math.sin(ang) * rC * 1.08);
        flute.rotation.y = -ang;
        capPivot.add(flute);
    }
    fluteGeo.dispose();

    const loopGeo = makeTaperedTube([
        [-0.014 * S, -0.046 * S, -rC * 0.42], [-0.016 * S, -0.072 * S, -rC * 0.64],
        [0, -0.078 * S, -rC * 0.72], [0.016 * S, -0.072 * S, -rC * 0.64],
        [0.014 * S, -0.046 * S, -rC * 0.42]
    ], 0.0055 * S, 14, 8);
    capPivot.add(makeMesh('vfg_lanyard_loop', loopGeo, matSteel));
    loopGeo.dispose();

    // 5. Optional Integrated Front Tactical Laser/IR Pod + core_pivot + Pressure Cable
    if (L.hasLaserModule) {
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.laserW, L.laserH, L.laserLen, 0.011 * S, 2, 2.65));
        const podMesh = markNamedPart(makeMesh('vfg_laser_pod', podGeo, matMetal));
        podMesh.position.set(0, L.laserY, L.laserZ);
        animGroup.add(podMesh);
        podGeo.dispose();

        const bezelGeo = makeRecessedPanel(L.laserW * 0.78, L.laserH * 0.78, 0.022 * S, 0.009 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' });
        const bezelMesh = markNamedPart(makeMesh('vfg_laser_bezel', bezelGeo, matSteel));
        bezelMesh.position.set(0, L.laserY, L.laserFrontZ + 0.002 * S);
        animGroup.add(bezelMesh);
        bezelGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, -0.004 * S], [L.rLens, -0.004 * S], [L.rLens * 0.94, 0.004 * S], [0, 0.006 * S]
        ], 16);
        lensGeo.rotateX(Math.PI * 0.5);
        const lensMesh = makeMesh('vfg_laser_lens', lensGeo, matGlass, false);
        lensMesh.position.set(0, L.laserY, L.laserFrontZ + 0.006 * S);
        animGroup.add(lensMesh);
        lensGeo.dispose();

        // Windage & Elevation micro-turrets on laser pod
        const turretGeo = makeLatheProfile([
            [0, 0], [0.013 * S, 0], [0.014 * S, 0.014 * S], [0.011 * S, 0.018 * S], [0, 0.018 * S]
        ], 12);
        const elevTurret = makeMesh('vfg_laser_turret_elev', turretGeo, matBrass);
        elevTurret.position.set(0, L.laserY + L.laserH * 0.44, L.laserZ + 0.006 * S);
        animGroup.add(elevTurret);

        const windTurret = makeMesh('vfg_laser_turret_wind', turretGeo, matBrass);
        windTurret.rotation.z = Math.PI * 0.5;
        windTurret.position.set(-L.laserW * 0.44, L.laserY, L.laserZ + 0.006 * S);
        animGroup.add(windTurret);
        turretGeo.dispose();

        // Pressure-switch cable routing from +X pad into laser pod rear jack
        const cableGeo = makeTaperedTube([
            [rS * 0.96, padH * 0.42, 0.004 * S],
            [rS * 1.12, L.collarY - 0.044 * S, 0.022 * S],
            [L.laserW * 0.56, L.laserY - 0.010 * S, L.laserZ - 0.016 * S],
            [L.laserW * 0.36, L.laserY, L.laserZ - 0.004 * S]
        ], L.rCable, 16, 8);
        animGroup.add(markNamedPart(makeMesh('vfg_pressure_cable', cableGeo, matRubber)));
        cableGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.laserY, L.laserFrontZ - 0.003 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const diodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
        corePivot.add(makeMesh('vfg_laser_diode', diodeGeo, matCore, false));
        diodeGeo.dispose();
    } else {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.collarY + 0.006 * S, L.collarFrontZ], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
        corePivot.add(makeMesh('vfg_status_led', ledGeo, matCore, false));
        ledGeo.dispose();
    }

    // Standard Strongly-Bound Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('underbarrel_slot', animGroup, [0, L.clampTopY, 0], [0, 0, 0], { accepts: ['weapon_ranged'] });
    addSocket('muzzle_fx', animGroup, [0, L.fxY, L.fxZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_vfg_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}