// Asset: mine_elevator_cage | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// Modular 2m mine shaft elevator cage with hinged front safety gate, brake lever,
// overhead hoist sheave crown, planked floor, and hanging brass miner's lantern.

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
    affordances: ['modular_2m_snap', 'openable_gate', 'walk_in_cage', 'hoist_mechanism'],
    sceneTags: ['mine', 'elevator', 'cage', 'shaft', 'hoist', 'industrial', 'mining', 'cave'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rusted_iron', options: ['rusted_iron', 'hazard_yellow', 'deep_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cageHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasHoistCrown: { type: 'boolean', group: 'structure', default: true },
        hasMinerLantern: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Iron Shaft Cage', values: { colorway: 'rusted_iron', accentColor: '', cageHeight: 3.0, hasHoistCrown: true, hasMinerLantern: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Bare Cage', values: { colorway: 'rusted_iron', accentColor: '', cageHeight: 2.6, hasHoistCrown: false, hasMinerLantern: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Hazard Lift', values: { colorway: 'hazard_yellow', accentColor: '', cageHeight: 3.4, hasHoistCrown: true, hasMinerLantern: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Shift Hoist', values: { colorway: 'deep_brass', accentColor: '#FF9E2C', cageHeight: 3.2, hasHoistCrown: true, hasMinerLantern: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Open-Top Cargo Lift', values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', cageHeight: 2.8, hasHoistCrown: true, hasMinerLantern: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['mine_timber_support_arch', 'ore_cart_turntable', 'mine_shaft_winch_house', 'cave_mining_ore_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rusted_iron', 'hazard_yellow', 'deep_brass'], 'rusted_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cageHeight = clamp(options.cageHeight, 2.6, 3.4, 3.0);
    const hasHoistCrown = options.hasHoistCrown !== undefined ? Boolean(options.hasHoistCrown) : true;
    const hasMinerLantern = options.hasMinerLantern !== undefined ? Boolean(options.hasMinerLantern) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, cageHeight, hasHoistCrown, hasMinerLantern, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        rusted_iron: { iron: '#3A414A', trim: '#5E6874', brass: '#D4A24C', wood: '#8C5E36', glow: '#FF9E2C' },
        hazard_yellow: { iron: '#323842', trim: '#D9A128', brass: '#C89844', wood: '#7D5432', glow: '#FF9E2C' },
        deep_brass: { iron: '#2F3640', trim: '#8F6F42', brass: '#E2B45A', wood: '#6E4726', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.rusted_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const crownAllowance = hasHoistCrown ? 0.56 : 0.10;
    const baseH = 0.16;
    const cabinH = cageHeight - baseH - crownAllowance;
    const roofY = baseH + cabinH;

    const L = strictLayout({
        gridW: 2.0,
        cageH: cageHeight,
        baseH,
        floorTopY: baseH + 0.036,
        cabinH,
        roofY,
        cageW: 1.60,
        cageD: 1.50,
        postW: 0.11,
        kickH: 0.72,
        gateW: 1.38,
        gateH: cabinH - 0.22,
        rSheave: 0.22,
        rBar: 0.018,
        rLantern: 0.068,
        rBell: 0.062,
        rCable: 0.026,
        hasHoistCrown,
        hasMinerLantern
    });

    const matIron = makeMat('mat_cage_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
        microKind: roleProfile.primaryMicroKind || 'panel_lines', aoYRange: [0, L.cageH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_cage_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.50, hdrMetalness: 0.82,
        aoYRange: [0, L.cageH], weathering: 'subtle'
    });
    const matBrass = makeMat('mat_cage_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSheave = makeMat('mat_cage_sheave', 'metal_hardware', {
        color: '#525964', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matWood = makeMat('mat_cage_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
    });
    const matRubber = makeMat('mat_cage_rubber', 'primary_surface', {
        color: '#242830', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_cage_glass', 'glass_clear', {
        color: '#E8F6FF', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.40, depthWrite: false
    });
    const matGlow = makeMat('mat_cage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rusted_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cage_iron) matByName.mat_cage_iron.color.set(p.iron);
        if (matByName.mat_cage_trim) matByName.mat_cage_trim.color.set(p.trim);
        if (matByName.mat_cage_brass) matByName.mat_cage_brass.color.set(p.brass);
        if (matByName.mat_cage_wood) matByName.mat_cage_wood.color.set(p.wood);
        if (matByName.mat_cage_glow) {
            matByName.mat_cage_glow.color.set(g);
            setDayEmissive(matByName.mat_cage_glow, g, 0.30);
            setNightEmissive(matByName.mat_cage_glow, g, 1.55);
        }
    });

    const halfW = L.cageW * 0.5;
    const halfD = L.cageD * 0.5;
    const postX = halfW - L.postW * 0.5;
    const postZ = halfD - L.postW * 0.5;

    // 1. 2.000m Grid-Locked Heavy Steel Skid Base & Planked Floor
    const skidCrossBeamGeo = makeRoundedBox(L.gridW, L.baseH, 0.24, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    for (const [tag, bz] of [['front', halfD - 0.16], ['rear', -(halfD - 0.16)]]) {
        const beam = markNamedPart(makeMesh(`cage_skid_beam_${tag}`, skidCrossBeamGeo, matIron));
        beam.position.set(0, L.baseH * 0.5, bz);
        animGroup.add(beam);
    }
    skidCrossBeamGeo.dispose();

    const deckFrame = markNamedPart(makeMesh('cage_floor_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.cageW + 0.08, L.baseH - 0.016, L.cageD + 0.04, 0.018, 2, 2.5)), matIron));
    deckFrame.position.set(0, (L.baseH - 0.016) * 0.5, 0);
    animGroup.add(deckFrame);

    const bumperGeo = makeRoundedBox(0.14, 0.06, 0.12, 0.014, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bump = makeMesh(`cage_rubber_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
            bump.position.set(sx * (halfW + 0.02), 0.04, sz * (halfD - 0.34));
            animGroup.add(bump);
        }
    }
    bumperGeo.dispose();

    const plankCount = 6;
    const plankW = (L.cageW - 0.18) / plankCount - 0.014;
    const plankGeo = makeRoundedBox(plankW, 0.044, L.cageD - 0.16, 0.008, 1, 2.5);
    for (let i = 0; i < plankCount; i++) {
        const px = -((plankCount - 1) * 0.5) * (plankW + 0.014) + i * (plankW + 0.014);
        const plank = makeMesh(`cage_floor_plank_${i + 1}`, plankGeo, matWood);
        plank.position.set(px, L.baseH + 0.014, 0);
        plank.rotation.z = (rand() - 0.5) * 0.018;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // 2. Four Corner I-Beam Columns & Gusset Plates
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.cabinH, L.postW, 0.014, 2, 2.6));
    const gussetGeo = makeRoundedBox(0.15, 0.15, 0.15, 0.014, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`;
            const post = markNamedPart(makeMesh(`cage_post_${tag}`, postGeo, matIron));
            post.position.set(sx * postX, L.baseH + L.cabinH * 0.5, sz * postZ);
            animGroup.add(post);

            const gBot = makeMesh(`cage_gusset_bot_${tag}`, gussetGeo, matTrim);
            gBot.position.set(sx * postX, L.baseH + 0.07, sz * postZ);
            const gTop = makeMesh(`cage_gusset_top_${tag}`, gussetGeo, matTrim);
            gTop.position.set(sx * postX, L.roofY - 0.07, sz * postZ);
            animGroup.add(gBot, gTop);
        }
    }
    postGeo.dispose();
    gussetGeo.dispose();

    // 3. Recessed Side & Rear Kickplates + Open Lattice & Non-Z-Fighting X-Bracing
    const sideSpan = L.cageD - L.postW * 2;
    const backSpan = L.cageW - L.postW * 2;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const kick = markNamedPart(makeMesh(
            `cage_side_kickplate_${tag}`,
            makeRecessedPanel(0.068, L.kickH, sideSpan, 0.05, 0.024, 0.008, { upAxis: sx > 0 ? '+x' : '-x' }),
            matTrim
        ));
        kick.position.set(sx * (halfW - 0.048), L.baseH + L.kickH * 0.5, 0);
        animGroup.add(kick);

        const midRail = makeMesh(`cage_side_midrail_${tag}`, makeRoundedBox(0.056, 0.064, sideSpan + 0.02, 0.008, 1, 2.6), matIron);
        midRail.position.set(sx * (halfW - 0.048), L.baseH + L.kickH + 0.032, 0);
        animGroup.add(midRail);

        const topRail = makeMesh(`cage_side_toprail_${tag}`, makeRoundedBox(0.072, 0.09, sideSpan + 0.02, 0.010, 1, 2.6), matIron);
        topRail.position.set(sx * (halfW - 0.048), L.roofY - 0.055, 0);
        animGroup.add(topRail);

        const upperH = L.cabinH - L.kickH - 0.14;
        const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, upperH, 8);
        for (let b = 0; b < 4; b++) {
            const bz = -sideSpan * 0.36 + b * (sideSpan * 0.24);
            const bar = makeMesh(`cage_side_bar_${tag}_${b + 1}`, barGeo, matIron);
            bar.position.set(sx * (halfW - 0.048), L.baseH + L.kickH + 0.05 + upperH * 0.5, bz);
            animGroup.add(bar);
        }
        barGeo.dispose();

        const xDiag1 = sx * (halfW - 0.024);
        const xDiag2 = sx * (halfW - 0.072);
        const yLo = L.baseH + L.kickH + 0.06;
        const yHi = L.roofY - 0.10;
        makeStrutBetween(`cage_side_xbrace_a_${tag}`, [xDiag1, yLo, -sideSpan * 0.44], [xDiag1, yHi, sideSpan * 0.44], 0.015, matTrim, { parent: animGroup, embed: 0.012 });
        makeStrutBetween(`cage_side_xbrace_b_${tag}`, [xDiag2, yLo, sideSpan * 0.44], [xDiag2, yHi, -sideSpan * 0.44], 0.015, matTrim, { parent: animGroup, embed: 0.012 });

        // Side Guide-Rail Runner Shoes (strictly within |x| <= 0.996m)
        const shoeGeo = makeBeveledExtrude([
            [0, -0.10], [0.18, -0.10], [0.18, 0.10], [0, 0.10]
        ], 0.16, 0.010, { axis: 'z', cornerRadius: 0.010 });
        for (const [st, sy] of [['bot', L.baseH + 0.24], ['top', L.roofY - 0.22]]) {
            const shoe = makeMesh(`cage_guide_shoe_${tag}_${st}`, shoeGeo, matBrass);
            shoe.position.set(sx > 0 ? halfW + 0.012 : -(halfW + 0.192), sy, 0);
            animGroup.add(shoe);
        }
        shoeGeo.dispose();
    }

    // Back Wall (Detailed for back_34 view)
    const backKick = markNamedPart(makeMesh(
        'cage_back_kickplate',
        makeRecessedPanel(backSpan, L.kickH, 0.068, 0.05, 0.024, 0.008, { upAxis: '-z' }),
        matTrim
    ));
    backKick.position.set(0, L.baseH + L.kickH * 0.5, -(halfD - 0.048));
    animGroup.add(backKick);

    const backMidRail = makeMesh('cage_back_midrail', makeRoundedBox(backSpan + 0.02, 0.064, 0.058, 0.008, 1, 2.6), matIron);
    backMidRail.position.set(0, L.baseH + L.kickH + 0.032, -(halfD - 0.048));
    const backTopRail = makeMesh('cage_back_toprail', makeRoundedBox(backSpan + 0.02, 0.09, 0.072, 0.010, 1, 2.6), matIron);
    backTopRail.position.set(0, L.roofY - 0.055, -(halfD - 0.048));
    const backBumper = makeMesh('cage_back_bumper_bar', makeRoundedBox(L.cageW - 0.06, 0.054, 0.044, 0.010, 1, 2.5), matRubber);
    backBumper.position.set(0, L.baseH + 0.36, -(halfD + 0.018));
    animGroup.add(backMidRail, backTopRail, backBumper);

    const backUpperH = L.cabinH - L.kickH - 0.14;
    const backBarGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, backUpperH, 8);
    for (let b = 0; b < 5; b++) {
        const bx = -backSpan * 0.40 + b * (backSpan * 0.20);
        const bar = makeMesh(`cage_back_bar_${b + 1}`, backBarGeo, matIron);
        bar.position.set(bx, L.baseH + L.kickH + 0.05 + backUpperH * 0.5, -(halfD - 0.048));
        animGroup.add(bar);
    }
    backBarGeo.dispose();

    makeStrutBetween('cage_back_xbrace_a', [-backSpan * 0.44, L.baseH + L.kickH + 0.06, -(halfD - 0.024)], [backSpan * 0.44, L.roofY - 0.10, -(halfD - 0.024)], 0.015, matTrim, { parent: animGroup, embed: 0.012 });
    makeStrutBetween('cage_back_xbrace_b', [backSpan * 0.44, L.baseH + L.kickH + 0.06, -(halfD - 0.072)], [-backSpan * 0.44, L.roofY - 0.10, -(halfD - 0.072)], 0.015, matTrim, { parent: animGroup, embed: 0.012 });

    // Front Header Beam & Load Capacity Stencil Decal
    const frontHeader = markNamedPart(makeMesh('cage_front_header', bakeConvexEdgeHighlight(makeRoundedBox(L.cageW, 0.18, 0.11, 0.014, 2, 2.5)), matIron));
    frontHeader.position.set(0, L.roofY - 0.09, postZ);
    animGroup.add(frontHeader);

    const matHeaderDecal = makeCanvasDecal('mat_cage_header_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2026';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D9A128';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2C14E';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SHAFT 04 · MAX 1200 KG', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.25 });
    mountSurfaceDecal('cage_header_stencil', frontHeader, matHeaderDecal, [0.96, 0.13], {
        face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto', parent: animGroup
    });

    // 4. Armored Pitched Roof Canopy & Emergency Escape Hatch (Detailed for top_down)
    const roofDeck = markNamedPart(makeMesh('cage_roof_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.cageW + 0.10, 0.08, L.cageD + 0.10, 0.016, 2, 2.5)), matIron));
    roofDeck.position.set(0, L.roofY + 0.04, 0);
    animGroup.add(roofDeck);

    const roofRibGeo = makeRoundedBox(L.cageW + 0.04, 0.036, 0.07, 0.008, 1, 2.6);
    for (let r = 0; r < 4; r++) {
        const rz = -halfD * 0.72 + r * (halfD * 0.48);
        const rib = makeMesh(`cage_roof_rib_${r + 1}`, roofRibGeo, matTrim);
        rib.position.set(0, L.roofY + 0.092, rz);
        animGroup.add(rib);
    }
    roofRibGeo.dispose();

    const escapeHatch = markNamedPart(makeMesh('cage_roof_hatch', makeRecessedPanel(0.56, 0.046, 0.52, 0.05, 0.018, 0.008, { upAxis: '+y' }), matTrim));
    escapeHatch.position.set(-0.34, L.roofY + 0.10, -0.22);
    animGroup.add(escapeHatch);

    const hatchHandle = makeMesh('cage_hatch_handle', makeRoundedBox(0.16, 0.024, 0.032, 0.006, 1, 2.5), matBrass);
    hatchHandle.position.set(-0.34, L.roofY + 0.132, -0.02);
    animGroup.add(hatchHandle);

    // 5. Articulated Front Safety Gate (door_l_pivot — opens outward toward +Z)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.gateW * 0.5, L.baseH + 0.036, postZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-100, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const leafW = L.gateW - 0.04;
    const leafH = L.gateH;
    const gateKickH = 0.56;

    const gateStileGeo = makeRoundedBox(0.056, leafH, 0.054, 0.008, 1, 2.6);
    const gateStileL = makeMesh('gate_stile_hinge', gateStileGeo, matIron);
    gateStileL.position.set(0.028, leafH * 0.5, 0);
    const gateStileR = makeMesh('gate_stile_latch', gateStileGeo, matIron);
    gateStileR.position.set(leafW - 0.028, leafH * 0.5, 0);
    gateStileGeo.dispose();

    const gateRailGeo = makeRoundedBox(leafW - 0.04, 0.054, 0.054, 0.008, 1, 2.6);
    const gateBotRail = makeMesh('gate_rail_bot', gateRailGeo, matIron);
    gateBotRail.position.set(leafW * 0.5, 0.028, 0);
    const gateMidRail = makeMesh('gate_rail_mid', gateRailGeo, matIron);
    gateMidRail.position.set(leafW * 0.5, gateKickH + 0.028, 0);
    const gateTopRail = makeMesh('gate_rail_top', gateRailGeo, matIron);
    gateTopRail.position.set(leafW * 0.5, leafH - 0.028, 0);
    gateRailGeo.dispose();

    const gateKick = markNamedPart(makeMesh('gate_kickplate', makeRecessedPanel(leafW - 0.10, gateKickH - 0.04, 0.042, 0.04, 0.014, 0.006, { upAxis: '+z' }), matTrim));
    gateKick.position.set(leafW * 0.5, gateKickH * 0.5 + 0.01, 0);
    doorOff.add(gateStileL, gateStileR, gateBotRail, gateMidRail, gateTopRail, gateKick);

    const matHazardDecal = makeCanvasDecal('mat_gate_hazard_stripe', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#D9A128';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C2026';
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 32, 0);
            ctx2d.lineTo(i + 32 - h, h);
            ctx2d.lineTo(i - h, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.15 });
    mountSurfaceDecal('gate_hazard_decal', gateKick, matHazardDecal, [leafW - 0.24, 0.18], {
        face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto', parent: doorOff
    });

    const gateUpperH = leafH - gateKickH - 0.08;
    const gateBarGeo = new THREE.CylinderGeometry(0.015, 0.015, gateUpperH, 8);
    for (let g = 0; g < 5; g++) {
        const gx = 0.18 + g * ((leafW - 0.36) / 4);
        const gBar = makeMesh(`gate_bar_${g + 1}`, gateBarGeo, matIron);
        gBar.position.set(gx, gateKickH + 0.04 + gateUpperH * 0.5, 0);
        doorOff.add(gBar);
    }
    gateBarGeo.dispose();

    const gateLatch = makeMesh('gate_latch_handle', makeRoundedBox(0.14, 0.046, 0.095, 0.010, 1, 2.5), matBrass);
    gateLatch.position.set(leafW - 0.10, 0.94, 0.02);
    doorOff.add(gateLatch);

    const hingeGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.12, 8);
    for (const [hi, hy] of [[1, 0.36], [2, leafH - 0.36]]) {
        const hinge = makeMesh(`gate_hinge_knuckle_${hi}`, hingeGeo, matBrass);
        hinge.position.set(0, hy, 0.028);
        doorOff.add(hinge);
    }
    hingeGeo.dispose();

    // 6. Interior Brake Control Lever (lever_pivot)
    const ctrlBox = markNamedPart(makeMesh('cage_control_box', bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.28, 0.22, 0.016, 2, 2.5)), matIron));
    ctrlBox.position.set(halfW - 0.14, L.baseH + 1.02, 0.28);
    animGroup.add(ctrlBox);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [halfW - 0.20, L.baseH + 1.04, 0.28], {
        role: 'lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 35] }
    }));
    const leverArm = makeMesh('cage_lever_arm', makeRoundedBox(0.028, 0.28, 0.028, 0.006, 1, 2.5), matBrass);
    leverArm.position.set(-0.02, 0.12, 0);
    const leverKnob = makeMesh('cage_lever_knob', new THREE.SphereGeometry(0.042, 10, 8), matGlow, false);
    leverKnob.position.set(-0.02, 0.27, 0);
    leverPivot.add(leverArm, leverKnob);

    // 7. Structure Knob 1: Overhead Hoist Crown & Rotating Sheave Pulley (hasHoistCrown)
    if (L.hasHoistCrown) {
        const yokeTopY = L.roofY + 0.50;
        const yokeFrameL = makeStrutBetween('cage_hoist_yoke_l', [postX * 0.72, L.roofY + 0.06, 0], [0.16, yokeTopY, 0], 0.036, matIron, { parent: animGroup, embed: 0.02 });
        const yokeFrameR = makeStrutBetween('cage_hoist_yoke_r', [-postX * 0.72, L.roofY + 0.06, 0], [-0.16, yokeTopY, 0], 0.036, matIron, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('cage_hoist_stay_f', [0, L.roofY + 0.06, halfD * 0.62], [0, yokeTopY - 0.04, 0.10], 0.024, matTrim, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('cage_hoist_stay_b', [0, L.roofY + 0.06, -halfD * 0.62], [0, yokeTopY - 0.04, -0.10], 0.024, matTrim, { parent: animGroup, embed: 0.02 });

        const yokeCap = markNamedPart(makeMesh('cage_hoist_crosshead', bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.10, 0.22, 0.016, 2, 2.5)), matTrim));
        yokeCap.position.set(0, yokeTopY, 0);
        animGroup.add(yokeCap, yokeFrameL, yokeFrameR);

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.roofY + 0.30, 0], {
            role: 'hoist_sheave', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const sheaveGeo = makeLatheProfile([
            [0, -0.055], [L.rSheave, -0.055], [L.rSheave, -0.032],
            [L.rSheave * 0.84, 0], [L.rSheave, 0.032], [L.rSheave, 0.055], [0, 0.055]
        ], 18);
        sheaveGeo.rotateZ(Math.PI * 0.5);
        rotorPivot.add(markNamedPart(makeMesh('cage_hoist_sheave', sheaveGeo, matSheave)));
        sheaveGeo.dispose();

        const axleGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.24, 10);
        axleGeo.rotateZ(Math.PI * 0.5);
        rotorPivot.add(makeMesh('cage_sheave_axle', axleGeo, matBrass));
        axleGeo.dispose();

        const cableStub = makeMesh('cage_hoist_cable', new THREE.CylinderGeometry(L.rCable, L.rCable, 0.14, 8), matIron);
        cableStub.position.set(0, yokeTopY + 0.08, 0);
        animGroup.add(cableStub);
    }

    // 8. Structure Knob 2: Asymmetric Hanging Miner's Lantern & Signal Bell (hasMinerLantern)
    if (L.hasMinerLantern) {
        const lanX = -postX - 0.10;
        const lanY = L.roofY - 0.24;
        const lanZ = postZ + 0.06;

        const lanArm = makeMesh('cage_lantern_bracket', makeRoundedBox(0.18, 0.036, 0.044, 0.008, 1, 2.5), matIron);
        lanArm.position.set(-postX - 0.04, lanY + 0.14, lanZ);
        const lanCap = makeMesh('cage_lantern_cap', makeLatheProfile([[0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 0.88, 0.045], [0, 0.068]], 12), matBrass);
        lanCap.position.set(lanX, lanY + 0.05, lanZ);
        const lanBase = makeMesh('cage_lantern_base', makeLatheProfile([[0, 0], [L.rLantern * 1.05, 0], [L.rLantern * 1.05, 0.036], [0, 0.036]], 12), matBrass);
        lanBase.position.set(lanX, lanY - 0.10, lanZ);
        const lanGlass = makeMesh('cage_lantern_glass', new THREE.CylinderGeometry(L.rLantern * 0.84, L.rLantern * 0.84, 0.12, 12), matGlass, false);
        lanGlass.position.set(lanX, lanY - 0.008, lanZ);
        const lanCore = markNamedPart(makeMesh('cage_lantern_core', new THREE.SphereGeometry(L.rLantern * 0.48, 10, 8), matGlow, false));
        lanCore.position.set(lanX, lanY - 0.008, lanZ);
        animGroup.add(lanArm, lanCap, lanBase, lanGlass, lanCore);

        // Asymmetric Signal Bell on opposite upper-right post
        const bellGeo = makeLatheProfile([[0, 0], [L.rBell * 0.42, 0.015], [L.rBell, 0.07], [L.rBell * 0.72, 0.11], [0, 0.11]], 12);
        const signalBell = makeMesh('cage_signal_bell', bellGeo, matBrass);
        signalBell.position.set(postX + 0.08, L.roofY - 0.34, postZ + 0.02);
        const bellMount = makeMesh('cage_bell_mount', makeRoundedBox(0.12, 0.04, 0.04, 0.008, 1, 2.5), matIron);
        bellMount.position.set(postX + 0.04, L.roofY - 0.22, postZ + 0.02);
        animGroup.add(signalBell, bellMount);
        bellGeo.dispose();
    }

    // 9. Standard Sockets & Walk-In Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.floorTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'character_rider'] });
    addSocket('top_stack', animGroup, [0, L.roofY + 0.08, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({ name: 'col_cage_floor', type: 'box', parentNode: animGroup, center: [0, L.baseH * 0.5, 0], halfExtents: [1.0, L.baseH * 0.5, halfD + 0.02], layer: 'architecture' });
    addCollider({ name: 'col_cage_roof', type: 'box', parentNode: animGroup, center: [0, L.roofY + 0.04, 0], halfExtents: [halfW + 0.05, 0.06, halfD + 0.05], layer: 'architecture' });
    addCollider({ name: 'col_cage_wall_l', type: 'box', parentNode: animGroup, center: [halfW - 0.05, L.baseH + L.cabinH * 0.5, 0], halfExtents: [0.06, L.cabinH * 0.5, halfD], layer: 'architecture' });
    addCollider({ name: 'col_cage_wall_r', type: 'box', parentNode: animGroup, center: [-(halfW - 0.05), L.baseH + L.cabinH * 0.5, 0], halfExtents: [0.06, L.cabinH * 0.5, halfD], layer: 'architecture' });
    addCollider({ name: 'col_cage_wall_back', type: 'box', parentNode: animGroup, center: [0, L.baseH + L.cabinH * 0.5, -(halfD - 0.05)], halfExtents: [halfW, L.cabinH * 0.5, 0.06], layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}