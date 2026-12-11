// Asset: mine_elevator_cage | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// Modular 2m Industrial Mine Shaft Elevator Cage with Articulated Twin Gates, Brake Lever & Hoist Sheave Pulley
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot, lever_pivot, pulley_pivot) | Grid-Locked 2.000m Width

export const meta = {
    id: 'mine_elevator_cage',
    name: 'Mine Elevator Cage',
    pack: 'cave_mining',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'mine_hoist_cage'],
    sceneTags: ['mine', 'elevator', 'cage', 'shaft', 'hoist', 'industrial', 'cave', 'mining', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_iron', options: ['weathered_iron', 'hazard_yellow', 'deep_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cageHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.2, step: 0.2 },
        barCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        hasHoistPulley: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Iron Shaft Hoist Cage', values: { colorway: 'weathered_iron', accentColor: '', cageHeight: 2.8, barCount: 4, hasHoistPulley: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Low Shackle Cage', values: { colorway: 'weathered_iron', accentColor: '', cageHeight: 2.4, barCount: 3, hasHoistPulley: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Hazard Open Hoist', values: { colorway: 'hazard_yellow', accentColor: '', cageHeight: 3.2, barCount: 5, hasHoistPulley: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Shift Lit Cage', values: { colorway: 'weathered_iron', accentColor: '#FF9E2C', cageHeight: 2.8, barCount: 5, hasHoistPulley: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Deep Copper Bare Lift', values: { colorway: 'deep_copper', accentColor: '#00E5FF', cageHeight: 3.0, barCount: 4, hasHoistPulley: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['mine_shaft_timber_arch', 'mine_rail_ore_cart', 'cave_support_beam_2m', 'mine_winch_control_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_iron', 'hazard_yellow', 'deep_copper'], 'weathered_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cageHeight = clamp(options.cageHeight, 2.4, 3.2, 2.8);
    const barCount = clampInt(options.barCount, 3, 5, 4);
    const hasHoistPulley = options.hasHoistPulley !== undefined ? Boolean(options.hasHoistPulley) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, cageHeight, barCount, hasHoistPulley, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_iron: { steel: '#3B424C', frame: '#555E6B', brass: '#D4A24C', wood: '#8A5E38', rubber: '#262A30', glow: '#FF9E2C', hazardBg: '#E6A82E' },
        hazard_yellow: { steel: '#343A44', frame: '#D69B2B', brass: '#C8D0D8', wood: '#7D5432', rubber: '#22262C', glow: '#FFB732', hazardBg: '#E6A82E' },
        deep_copper: { steel: '#3E3635', frame: '#8E573E', brass: '#D9A75A', wood: '#6E4726', rubber: '#282324', glow: '#00E5FF', hazardBg: '#D49A42' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        totalW: 2.0,
        cageW: 1.84,
        cageD: 1.62,
        cageH: cageHeight,
        baseH: 0.16,
        deckTopY: 0.168,
        postW: 0.105,
        kickH: 0.56,
        headerH: 0.15,
        midRailY: cageHeight * 0.55,
        roofPeakH: 0.24,
        gateW: 1.52,
        gateH: cageHeight - 0.34,
        rBar: 0.016,
        rPulley: 0.24,
        rCable: 0.022,
        rGauge: 0.072,
        rLantern: 0.064,
        hoistTopY: hasHoistPulley ? cageHeight + 0.86 : cageHeight + 0.46
    });

    const halfW = L.cageW * 0.5;
    const halfD = L.cageD * 0.5;
    const postX = halfW - L.postW * 0.5;
    const postZ = halfD - L.postW * 0.5;
    const topBeamY = L.cageH - L.headerH * 0.5;

    const matSteel = makeMat('mat_cage_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
        microKind: roleProfile.primaryMicroKind || 'panel_lines', aoYRange: [0, L.cageH]
    });
    const matFrame = makeMat('mat_cage_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.34, hdrMetalness: 0.62,
        microKind: 'panel_lines', aoYRange: [0, L.cageH]
    });
    const matBrass = makeMat('mat_cage_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPulley = makeMat('mat_cage_pulley', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matWood = makeMat('mat_cage_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matRubber = makeMat('mat_cage_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_cage_glass', 'glass_clear', {
        color: '#D8EEF8', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_cage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cage_steel) matByName.mat_cage_steel.color.set(p.steel);
        if (matByName.mat_cage_frame) matByName.mat_cage_frame.color.set(p.frame);
        if (matByName.mat_cage_brass) matByName.mat_cage_brass.color.set(p.brass);
        if (matByName.mat_cage_pulley) matByName.mat_cage_pulley.color.set(p.steel);
        if (matByName.mat_cage_wood) matByName.mat_cage_wood.color.set(p.wood);
        if (matByName.mat_cage_rubber) matByName.mat_cage_rubber.color.set(p.rubber);
        if (matByName.mat_cage_glow) {
            matByName.mat_cage_glow.color.set(g);
            setDayEmissive(matByName.mat_cage_glow, g, 0.32);
            setNightEmissive(matByName.mat_cage_glow, g, 1.65);
        }
    });

    // 1. Primary Base Platform & 2.000m Flat Mating Guide Rails
    const sideBaseRailGeo = makeRoundedBox(0.11, L.baseH, L.cageD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`cage_base_mating_rail_${tag}`, sideBaseRailGeo, matSteel));
        rail.position.set(sgn * (L.totalW * 0.5 - 0.055), L.baseH * 0.5, 0);
        animGroup.add(rail);
    }
    sideBaseRailGeo.dispose();

    const fbBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.22, L.baseH - 0.012, 0.12, 0.012, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const beam = markNamedPart(makeMesh(`cage_base_beam_${tag}`, fbBeamGeo, matFrame));
        beam.position.set(0, L.baseH * 0.5 - 0.004, sgn * (halfD - 0.06));
        animGroup.add(beam);
    }
    fbBeamGeo.dispose();

    const deckSubGeo = makeRoundedBox(L.totalW - 0.24, 0.075, L.cageD - 0.24, 0.010, 1, 2.6);
    const deckSub = makeMesh('cage_deck_subfloor', deckSubGeo, matRubber);
    deckSub.position.set(0, 0.072, 0);
    animGroup.add(deckSub);
    deckSubGeo.dispose();

    const plankCount = 6;
    const plankD = (L.cageD - 0.28) / plankCount - 0.014;
    const plankGeo = makeRoundedBox(L.totalW - 0.26, 0.048, plankD, 0.008, 1, 2.5);
    for (let i = 0; i < plankCount; i++) {
        const zPos = -(L.cageD - 0.28) * 0.5 + (i + 0.5) * ((L.cageD - 0.28) / plankCount);
        const plank = makeMesh(`cage_deck_plank_${i + 1}`, plankGeo, matWood);
        plank.position.set(0, L.deckTopY - 0.024, zPos);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // 2. Corner Steel Columns & Vertical 2.000m Shaft Guide Shoes
    const colH = L.cageH - L.baseH + 0.04;
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, colH, L.postW, 0.014, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const name = `cage_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const col = markNamedPart(makeMesh(name, colGeo, matSteel));
            col.position.set(sx * postX, L.baseH + colH * 0.5 - 0.04, sz * postZ);
            animGroup.add(col);
        }
    }
    colGeo.dispose();

    const shoeGeo = makeRoundedBox(0.08, L.cageH - 0.08, 0.22, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const shoe = markNamedPart(makeMesh(`cage_guide_shoe_${sgn > 0 ? 'l' : 'r'}`, shoeGeo, matFrame));
        shoe.position.set(sgn * (L.totalW * 0.5 - 0.04), L.cageH * 0.5, 0);
        animGroup.add(shoe);
    }
    shoeGeo.dispose();

    // 3. Kickplates, Mid-Rails, Top Header Beams & Vertical Cage Bars (Left, Right, Rear)
    const sideSpanZ = L.cageD - L.postW * 2 + 0.02;
    const rearSpanX = L.cageW - L.postW * 2 + 0.02;

    const sideKickGeo = makeRoundedBox(0.036, L.kickH, sideSpanZ, 0.008, 1, 2.6);
    const sideMidGeo = makeRoundedBox(0.056, 0.068, sideSpanZ, 0.010, 1, 2.6);
    const sideTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086, L.headerH, sideSpanZ, 0.012, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const kick = makeMesh(`cage_kickplate_${tag}`, sideKickGeo, matFrame);
        kick.position.set(sgn * postX, L.baseH + L.kickH * 0.5 - 0.01, 0);
        const mid = makeMesh(`cage_midrail_${tag}`, sideMidGeo, matSteel);
        mid.position.set(sgn * postX, L.midRailY, 0);
        const topB = makeMesh(`cage_header_${tag}`, sideTopGeo, matSteel);
        topB.position.set(sgn * postX, topBeamY, 0);
        animGroup.add(kick, mid, topB);
    }
    sideKickGeo.dispose();
    sideMidGeo.dispose();
    sideTopGeo.dispose();

    const rearKick = markNamedPart(makeMesh('cage_kickplate_back', makeRoundedBox(rearSpanX, L.kickH, 0.036, 0.008, 1, 2.6), matFrame));
    rearKick.position.set(0, L.baseH + L.kickH * 0.5 - 0.01, -postZ);
    const rearMid = makeMesh('cage_midrail_back', makeRoundedBox(rearSpanX, 0.068, 0.056, 0.010, 1, 2.6), matSteel);
    rearMid.position.set(0, L.midRailY, -postZ);
    const rearTop = makeMesh('cage_header_back', bakeConvexEdgeHighlight(makeRoundedBox(rearSpanX, L.headerH, 0.086, 0.012, 1, 2.6)), matSteel);
    rearTop.position.set(0, topBeamY, -postZ);
    const frontTop = markNamedPart(makeMesh('cage_header_front', bakeConvexEdgeHighlight(makeRoundedBox(rearSpanX, L.headerH, 0.096, 0.012, 1, 2.6)), matFrame));
    frontTop.position.set(0, topBeamY, postZ);
    animGroup.add(rearKick, rearMid, rearTop, frontTop);

    const barH = (L.cageH - L.headerH) - (L.baseH + L.kickH) + 0.06;
    const barCenterY = (L.baseH + L.kickH) + barH * 0.5 - 0.03;
    const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, barH, 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < barCount; i++) {
            const frac = (i + 1) / (barCount + 1);
            const zPos = -sideSpanZ * 0.5 + frac * sideSpanZ;
            const bar = makeMesh(`cage_bar_${tag}_${i + 1}`, barGeo, matSteel);
            bar.position.set(sgn * postX, barCenterY, zPos);
            animGroup.add(bar);
        }
    }
    for (let i = 0; i < barCount; i++) {
        const frac = (i + 1) / (barCount + 1);
        const xPos = -rearSpanX * 0.5 + frac * rearSpanX;
        const bar = makeMesh(`cage_bar_back_${i + 1}`, barGeo, matSteel);
        bar.position.set(xPos, barCenterY, -postZ);
        animGroup.add(bar);
    }
    barGeo.dispose();

    // 4. Articulated Twin Front Safety Gates (door_l_pivot & door_r_pivot)
    const leafW = L.gateW * 0.5 - 0.025;
    const leafH = L.gateH;
    const gateBarH = leafH - 0.54;
    const gateStileGeo = makeRoundedBox(0.048, leafH, 0.046, 0.008, 1, 2.6);
    const gateRailGeo = makeRoundedBox(leafW - 0.02, 0.048, 0.040, 0.008, 1, 2.6);
    const gateKickGeo = makeRoundedBox(leafW - 0.04, 0.44, 0.026, 0.006, 1, 2.6);
    const gateBarGeo = new THREE.CylinderGeometry(0.013, 0.013, gateBarH, 8);
    const handleGeo = makeRoundedBox(0.032, 0.16, 0.056, 0.008, 1, 2.5);

    const doorConfigs = [
        { side: 'l', pivotName: 'door_l_pivot', xPivot: -L.gateW * 0.5, dirX: 1, limits: [-105, 0], openSign: -1 },
        { side: 'r', pivotName: 'door_r_pivot', xPivot: L.gateW * 0.5, dirX: -1, limits: [0, 105], openSign: 1 }
    ];
    for (const cfg of doorConfigs) {
        const dPivot = markNamedPart(mountPivotAtLocal(cfg.pivotName, animGroup, [cfg.xPivot, L.baseH, postZ], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: cfg.limits }, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `${cfg.pivotName}_offset`, { rot: [0, cfg.openSign * openAmount * 1.42, 0] });
        const midX = cfg.dirX * (leafW * 0.5);

        const hingeStile = makeMesh(`gate_hinge_stile_${cfg.side}`, gateStileGeo, matSteel);
        hingeStile.position.set(cfg.dirX * 0.024, leafH * 0.5 + 0.01, 0);
        const lockStile = makeMesh(`gate_lock_stile_${cfg.side}`, gateStileGeo, matSteel);
        lockStile.position.set(cfg.dirX * (leafW - 0.024), leafH * 0.5 + 0.01, 0);

        const topRail = makeMesh(`gate_top_rail_${cfg.side}`, gateRailGeo, matFrame);
        topRail.position.set(midX, leafH - 0.014, 0);
        const midRail = makeMesh(`gate_mid_rail_${cfg.side}`, gateRailGeo, matFrame);
        midRail.position.set(midX, 0.48, 0);
        const kickPlate = makeMesh(`gate_kickplate_${cfg.side}`, gateKickGeo, matFrame);
        kickPlate.position.set(midX, 0.24, 0);

        const handle = makeMesh(`gate_handle_${cfg.side}`, handleGeo, matBrass);
        handle.position.set(cfg.dirX * (leafW - 0.07), 1.02, 0.032);
        dOff.add(hingeStile, lockStile, topRail, midRail, kickPlate, handle);

        for (let b = 0; b < 2; b++) {
            const bx = cfg.dirX * (leafW * (0.34 + b * 0.32));
            const gBar = makeMesh(`gate_bar_${cfg.side}_${b + 1}`, gateBarGeo, matSteel);
            gBar.position.set(bx, 0.48 + gateBarH * 0.5, 0);
            dOff.add(gBar);
        }
    }
    gateStileGeo.dispose();
    gateRailGeo.dispose();
    gateKickGeo.dispose();
    gateBarGeo.dispose();
    handleGeo.dispose();

    // 5. Industrial Control Box, Circular Depth Gauge & Brake Lever (lever_pivot)
    const ctrlBox = markNamedPart(makeMesh('cage_control_box', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.34, 0.16, 0.016, 1, 2.5)), matSteel));
    ctrlBox.position.set(postX - 0.15, 1.24, postZ - 0.28);
    animGroup.add(ctrlBox);

    const gaugeBezelGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.026], [L.rGauge * 0.84, 0.036], [0, 0.036]], 16);
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = markNamedPart(makeMesh('cage_gauge_bezel', gaugeBezelGeo, matBrass));
    gaugeBezel.position.set(postX - 0.15, 1.30, postZ - 0.205);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [postX - 0.26, 1.22, postZ - 0.28], {
        role: 'brake_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 35] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [(openAmount - 0.5) * 0.85, 0, 0] });
    const leverStem = makeMesh('cage_lever_stem', new THREE.CylinderGeometry(0.014, 0.016, 0.32, 8), matBrass);
    leverStem.position.set(0, 0.15, 0);
    const leverGrip = makeMesh('cage_lever_grip', makeRoundedBox(0.044, 0.09, 0.044, 0.014, 2, 2.3), matRubber);
    leverGrip.position.set(0, 0.31, 0);
    leverOff.add(leverStem, leverGrip);

    // 6. Sloped Double-Pitch Protective Canopy Roof & Crosshead Beam
    const roofSlopeW = (L.cageW + 0.04) * 0.5;
    const roofTilt = 0.22;
    const roofPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(roofSlopeW, 0.056, L.cageD + 0.04, 0.012, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const panel = markNamedPart(makeMesh(`cage_roof_panel_${tag}`, roofPanelGeo, matSteel));
        panel.position.set(sgn * (roofSlopeW * 0.48), L.cageH + L.roofPeakH * 0.42, 0);
        panel.rotation.z = -sgn * roofTilt;
        animGroup.add(panel);
    }
    roofPanelGeo.dispose();

    const crosshead = markNamedPart(makeMesh('cage_roof_crosshead', bakeConvexEdgeHighlight(makeRoundedBox(L.cageW + 0.06, 0.14, 0.24, 0.014, 1, 2.6)), matFrame));
    crosshead.position.set(0, L.cageH + L.roofPeakH * 0.72, 0);
    animGroup.add(crosshead);

    const roofRibGeo = makeRoundedBox(L.cageW - 0.16, 0.048, 0.056, 0.008, 1, 2.6);
    for (const sz of [-0.54, 0.54]) {
        const rib = makeMesh(`cage_roof_rib_${sz > 0 ? 'f' : 'b'}`, roofRibGeo, matFrame);
        rib.position.set(0, L.cageH + 0.04, sz);
        animGroup.add(rib);
    }
    roofRibGeo.dispose();

    // 7. Asymmetric Hero Accent: Caged Mine Work Lantern (Front-Left Upper Corner)
    const lanternX = -postX + 0.16;
    const lanternY = L.cageH - 0.26;
    const lanternZ = postZ - 0.06;
    const lanternBracket = makeMesh('cage_lantern_bracket', makeRoundedBox(0.14, 0.048, 0.064, 0.008, 1, 2.6), matSteel);
    lanternBracket.position.set(lanternX - 0.06, lanternY + 0.11, lanternZ);
    const lanternHood = makeMesh('cage_lantern_hood', makeLatheProfile([[0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 0.82, 0.065], [0, 0.075]], 12), matBrass);
    lanternHood.position.set(lanternX, lanternY + 0.055, lanternZ);
    const lanternGlobe = makeMesh('cage_lantern_globe', new THREE.CylinderGeometry(L.rLantern * 0.85, L.rLantern * 0.72, 0.12, 12), matGlass, false);
    lanternGlobe.position.set(lanternX, lanternY - 0.005, lanternZ);
    const lanternCore = markNamedPart(makeMesh('cage_lantern_core', new THREE.SphereGeometry(L.rLantern * 0.46, 10, 8), matGlow, false));
    lanternCore.position.set(lanternX, lanternY - 0.005, lanternZ);
    const lanternBaseCap = makeMesh('cage_lantern_base', makeLatheProfile([[0, 0], [L.rLantern * 0.88, 0], [L.rLantern * 0.96, 0.028], [0, 0.028]], 12), matBrass);
    lanternBaseCap.position.set(lanternX, lanternY - 0.085, lanternZ);
    animGroup.add(lanternBracket, lanternHood, lanternGlobe, lanternCore, lanternBaseCap);

    // 8. Overhead Hoist Sheave Pulley Assembly (Structure Knob: hasHoistPulley)
    if (hasHoistPulley) {
        const cheekPts = [[-0.14, 0], [0.14, 0], [0.11, 0.44], [0, 0.50], [-0.11, 0.44]];
        const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.042, 0.008, { axis: 'x', cornerRadius: 0.015 }));
        for (const sgn of [-1, 1]) {
            const cheek = markNamedPart(makeMesh(`hoist_clevis_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matSteel));
            cheek.position.set(sgn * 0.095, L.cageH + L.roofPeakH * 0.85, 0);
            animGroup.add(cheek);
        }
        cheekGeo.dispose();

        const pulleyY = L.cageH + L.roofPeakH * 0.85 + 0.34;
        const pulleyPivot = markNamedPart(mountPivotAtLocal('pulley_pivot', animGroup, [0, pulleyY, 0], {
            role: 'hoist_pulley', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));

        const sheaveProfile = [
            [0, -0.056], [L.rPulley, -0.056], [L.rPulley, -0.036],
            [L.rPulley * 0.78, -0.016], [L.rPulley * 0.78, 0.016],
            [L.rPulley, 0.036], [L.rPulley, 0.056], [0, 0.056]
        ];
        const sheaveGeo = makeLatheProfile(sheaveProfile, 20);
        sheaveGeo.rotateZ(Math.PI * 0.5);
        pulleyPivot.add(markNamedPart(makeMesh('hoist_sheave_wheel', sheaveGeo, matPulley)));
        sheaveGeo.dispose();

        const hubGeo = new THREE.CylinderGeometry(0.068, 0.068, 0.25, 12);
        hubGeo.rotateZ(Math.PI * 0.5);
        pulleyPivot.add(makeMesh('hoist_pulley_axle', hubGeo, matBrass));
        hubGeo.dispose();

        const cablePts = [
            [0, pulleyY + L.rPulley * 0.82, 0.06],
            [0, pulleyY + L.rPulley * 0.82 + 0.16, 0.03],
            [0, pulleyY + L.rPulley * 0.82 + 0.30, 0]
        ];
        const cableMesh = markNamedPart(makeMesh('hoist_steel_cable', makeTaperedTube(cablePts, [L.rCable, L.rCable * 0.96, L.rCable * 0.92], 8, 8), matSteel));
        const cableCollar = makeMesh('hoist_cable_collar', makeLatheProfile([[0, 0], [0.052, 0], [0.052, 0.075], [0, 0.075]], 10), matBrass);
        cableCollar.position.set(0, pulleyY + L.rPulley * 0.82 + 0.24, 0);
        animGroup.add(cableMesh, cableCollar);
    } else {
        const shackleBase = markNamedPart(makeMesh('hoist_shackle_base', makeRoundedBox(0.24, 0.10, 0.18, 0.014, 1, 2.6), matSteel));
        shackleBase.position.set(0, L.cageH + L.roofPeakH * 0.88 + 0.04, 0);
        const shackleRing = markNamedPart(makeMesh('hoist_shackle_ring', new THREE.TorusGeometry(0.11, 0.026, 8, 16), matBrass));
        shackleRing.position.set(0, L.cageH + L.roofPeakH * 0.88 + 0.17, 0);
        animGroup.add(shackleBase, shackleRing);
    }

    // 9. Tertiary Hardware Rivets
    const rivetGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.018, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-0.68, -0.44, 0.44, 0.68]) {
        const rFront = makeMesh(`cage_rivet_front_${sx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(sx) * 100)}`, rivetGeo, matBrass);
        rFront.position.set(sx, topBeamY, postZ + 0.050);
        const rBack = makeMesh(`cage_rivet_back_${sx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(sx) * 100)}`, rivetGeo, matBrass);
        rBack.position.set(sx, topBeamY, -postZ - 0.048);
        animGroup.add(rFront, rBack);
    }
    rivetGeo.dispose();

    // 10. High-Res Industrial Canvas Decals (Header Plaque, Rear Stencil, Circular Depth Gauge)
    const matHeaderPlaque = makeCanvasDecal('mat_cage_header_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.hazardBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1B1F26';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 20, 0);
            ctx2d.lineTo(i - 12, 34); ctx2d.lineTo(i - 32, 34);
            ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(i, h - 34); ctx2d.lineTo(i + 20, h - 34);
            ctx2d.lineTo(i - 12, h); ctx2d.lineTo(i - 32, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#1B1F26';
        ctx2d.fillRect(16, 40, w - 32, h - 80);
        ctx2d.fillStyle = '#F5E8C7';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SHAFT #4  ·  MAX 1200 KG', w * 0.5, h * 0.5, w - 56);
    }, { width: 512, height: 192, roughness: 0.58, metalness: 0.12 });
    mountSurfaceDecal('cage_header_plaque', frontTop, matHeaderPlaque, [0.76, 0.115], {
        face: '+z', surfaceOffset: 0.005, parent: animGroup
    });

    const matRearStencil = makeCanvasDecal('mat_cage_rear_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazardBg;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.hazardBg;
        ctx2d.font = 'bold 56px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAUTION', w * 0.5, h * 0.36, w - 60);
        ctx2d.fillStyle = '#E6EBF2';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('KEEP SAFETY GATES LOCKED', w * 0.5, h * 0.68, w - 60);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.08 });
    mountSurfaceDecal('cage_rear_stencil', rearKick, matRearStencil, [0.68, 0.34], {
        face: '-z', surfaceOffset: 0.005, parent: animGroup
    });

    const matGaugeDial = makeCanvasDecal('mat_cage_depth_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('DEPTH', w * 0.5, h * 0.76, w * 0.55);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.28); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('cage_depth_gauge', gaugeBezel, matGaugeDial, [L.rGauge * 1.56, L.rGauge * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    // 11. Standard Modular Sockets & Analytical Physics Colliders (Walkable Interior)
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.deckTopY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'character_rider'] });
    addSocket('top_stack', animGroup, [0, L.hoistTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({ name: 'col_cage_floor', type: 'box', parentNode: animGroup, center: [0, L.baseH * 0.5, 0], halfExtents: [1.0, L.baseH * 0.5, halfD], layer: 'architecture' });
    addCollider({ name: 'col_cage_wall_l', type: 'box', parentNode: animGroup, center: [postX, L.cageH * 0.5, 0], halfExtents: [0.08, L.cageH * 0.5, halfD], layer: 'architecture' });
    addCollider({ name: 'col_cage_wall_r', type: 'box', parentNode: animGroup, center: [-postX, L.cageH * 0.5, 0], halfExtents: [0.08, L.cageH * 0.5, halfD], layer: 'architecture' });
    addCollider({ name: 'col_cage_wall_back', type: 'box', parentNode: animGroup, center: [0, L.cageH * 0.5, -postZ], halfExtents: [halfW, L.cageH * 0.5, 0.08], layer: 'architecture' });
    addCollider({ name: 'col_cage_roof', type: 'box', parentNode: animGroup, center: [0, L.cageH + L.roofPeakH * 0.5, 0], halfExtents: [halfW, L.roofPeakH * 0.65, halfD], layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}