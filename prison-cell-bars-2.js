// Asset: prison_cell_bars | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// 2.0m seamless modular prison cell front with hinged bar gate, lockbox, food hatch, and caged bulkhead lamp.
// Rig: hinge_mechanism (door_l_pivot, food_hatch_pivot) | Grid: 2.0m locked | Pivot: bottom-center

export const meta = {
    id: 'prison_cell_bars',
    name: 'Prison Cell Bars',
    pack: 'prison_escape',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall'],
    sceneTags: ['prison', 'cell', 'bars', 'gate', 'modular', 'industrial', 'security'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'steel_penitentiary', options: ['steel_penitentiary', 'rusted_block_d', 'high_security_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        barCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        hasLockBoxAndLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Block B Standard Cell',
            values: { colorway: 'steel_penitentiary', accentColor: '', wallHeight: 3.0, barCount: 7, hasLockBoxAndLamp: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Holding Bars',
            values: { colorway: 'steel_penitentiary', accentColor: '', wallHeight: 2.6, barCount: 5, hasLockBoxAndLamp: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Max-Sec Open Cell Gate',
            values: { colorway: 'high_security_slate', accentColor: '#00E5FF', wallHeight: 3.4, barCount: 9, hasLockBoxAndLamp: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Lockdown Amber',
            values: { colorway: 'rusted_block_d', accentColor: '#FF9E2C', wallHeight: 2.8, barCount: 7, hasLockBoxAndLamp: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Rusted Block D Cell',
            values: { colorway: 'rusted_block_d', accentColor: '#FF3B6B', wallHeight: 3.2, barCount: 5, hasLockBoxAndLamp: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['prison_bunk_bed', 'cell_block_guard_desk', 'prison_metal_toilet_sink', 'prison_corridor_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['steel_penitentiary', 'rusted_block_d', 'high_security_slate'], 'steel_penitentiary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const barCount = clampInt(options.barCount, 5, 9, 7);
    const hasLockBoxAndLamp = options.hasLockBoxAndLamp !== undefined ? Boolean(options.hasLockBoxAndLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, barCount, hasLockBoxAndLamp, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        steel_penitentiary: {
            concrete: '#7D8590',
            trim: '#565D68',
            steel: '#3A414A',
            bright: '#B4C0CC',
            brass: '#D4A24C',
            glass: '#D9EEFA',
            glow: '#FF9E2C',
            signBg: '#232830'
        },
        rusted_block_d: {
            concrete: '#78756E',
            trim: '#55514B',
            steel: '#4B3C35',
            bright: '#9E9388',
            brass: '#C48A3D',
            glass: '#E2DCC8',
            glow: '#FF9E2C',
            signBg: '#2E2622'
        },
        high_security_slate: {
            concrete: '#5E6875',
            trim: '#3D4552',
            steel: '#2A3038',
            bright: '#C2CDD9',
            brass: '#C9A85C',
            glass: '#B8E4FA',
            glow: '#00E5FF',
            signBg: '#1B2028'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.steel_penitentiary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const doorBarCount = Math.max(3, Math.ceil(barCount * 0.6));
    const fixedBarCount = Math.max(2, barCount - doorBarCount);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.28,
        pierW: 0.22,
        headerH: 0.42,
        thresholdH: 0.04,
        kneeH: 0.48,
        dividerX: 0.18,
        dividerW: 0.11,
        doorOpenLeftX: -0.78,
        doorOpenRightX: 0.125,
        doorW: 0.87,
        doorH: Math.min(2.14, wallHeight - 0.50),
        doorRailH: 0.068,
        doorRailD: 0.056,
        rBar: 0.017,
        rHinge: 0.022,
        rConduit: 0.016,
        rLamp: 0.072,
        doorBarCount,
        fixedBarCount
    });

    const bodyH = L.wallH - L.headerH;
    const smooth = roleProfile.smoothness || 2.4;

    const matConcrete = makeMat('mat_cell_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_cell_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matSteel = makeMat('mat_cell_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoYRange: [0, L.wallH], microKind: 'metal'
    });
    const matBright = makeMat('mat_cell_bright', 'metal_hardware', {
        color: pal.bright, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matBrass = makeMat('mat_cell_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_cell_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matEmissive = makeMat('mat_cell_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_cell_plaque', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(12, 12, w - 24, h - 24);

        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(24, 24, w - 48, 42);
        ctx.fillStyle = '#181C22';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR D · MAX SECURITY', w * 0.5, 46, w - 72);

        ctx.fillStyle = '#EEF3F8';
        ctx.font = 'bold 78px monospace';
        ctx.fillText('CELL 04-B', w * 0.5, h * 0.58, w - 64);

        ctx.fillStyle = '#9BA6B4';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('AUTHORIZED PERSONNEL ONLY', w * 0.5, h - 34, w - 72);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.15, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.steel_penitentiary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cell_concrete) matByName.mat_cell_concrete.color.set(p.concrete);
        if (matByName.mat_cell_trim) matByName.mat_cell_trim.color.set(p.trim);
        if (matByName.mat_cell_steel) matByName.mat_cell_steel.color.set(p.steel);
        if (matByName.mat_cell_bright) matByName.mat_cell_bright.color.set(p.bright);
        if (matByName.mat_cell_brass) matByName.mat_cell_brass.color.set(p.brass);
        if (matByName.mat_cell_glass) matByName.mat_cell_glass.color.set(p.glass);
        if (matByName.mat_cell_emissive) {
            matByName.mat_cell_emissive.color.set(g);
            setDayEmissive(matByName.mat_cell_emissive, g, 0.35);
            setNightEmissive(matByName.mat_cell_emissive, g, 1.55);
        }
    });

    // 1. Primary Concrete Frame (Strict 2.000m flat X mating planes)
    const pierGeo = makeRoundedBox(L.pierW, bodyH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const shoeGeo = makeRoundedBox(L.pierW - 0.016, 0.16, L.wallD + 0.032, 0.012, 1, smooth);
    const guardPlateGeo = makeRoundedBox(0.14, bodyH - 0.24, 0.018, 0.006, 1, smooth);
    const rivetGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.014, lodSeg(8, 6));
    rivetGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const px = sgn * (L.wallW * 0.5 - L.pierW * 0.5);
        const pier = markNamedPart(makeMesh(`cell_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(px, bodyH * 0.5, 0);
        animGroup.add(pier);

        const shoe = makeMesh(`cell_pier_shoe_${tag}`, shoeGeo, matTrim);
        shoe.position.set(px - sgn * 0.008, 0.08, 0);
        animGroup.add(shoe);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const plate = makeMesh(`cell_pier_plate_${tag}_${zTag}`, guardPlateGeo, matSteel);
            plate.position.set(px - sgn * 0.025, bodyH * 0.5 + 0.04, zSgn * (L.wallD * 0.5 + 0.009));
            animGroup.add(plate);
        }
    }
    pierGeo.dispose();
    shoeGeo.dispose();
    guardPlateGeo.dispose();

    const headerMesh = markNamedPart(makeMesh(
        'cell_header_beam',
        makeRoundedBox(L.wallW, L.headerH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    headerMesh.position.set(0, L.wallH - L.headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const corniceMesh = markNamedPart(makeMesh(
        'cell_header_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.09, L.wallD + 0.048, 0.012, 1, smooth)),
        matSteel
    ));
    corniceMesh.position.set(0, L.wallH - 0.045, 0);
    animGroup.add(corniceMesh);

    const lintelLip = makeMesh(
        'cell_header_lintel_trim',
        makeRoundedBox(L.wallW - 0.016, 0.055, L.wallD + 0.036, 0.008, 1, smooth),
        matTrim
    );
    lintelLip.position.set(0, bodyH + 0.028, 0);
    animGroup.add(lintelLip);

    // 2. Threshold, Fixed Side Knee-Wall & Central Divider Upright
    const thresholdMesh = markNamedPart(makeMesh(
        'cell_door_threshold',
        makeRoundedBox(L.doorOpenRightX - L.doorOpenLeftX + 0.02, L.thresholdH, L.wallD - 0.04, 0.008, 1, smooth),
        matSteel
    ));
    thresholdMesh.position.set((L.doorOpenLeftX + L.doorOpenRightX) * 0.5, L.thresholdH * 0.5, 0);
    animGroup.add(thresholdMesh);

    const fixedLeftX = L.dividerX + L.dividerW * 0.5;
    const fixedRightX = L.wallW * 0.5 - L.pierW;
    const fixedSpanW = fixedRightX - fixedLeftX;
    const fixedCenterX = (fixedLeftX + fixedRightX) * 0.5;

    const kneeWall = markNamedPart(makeMesh(
        'cell_fixed_knee_wall',
        makeRoundedBox(fixedSpanW + 0.02, L.kneeH, L.wallD - 0.02, 0.010, 1, smooth),
        matConcrete
    ));
    kneeWall.position.set(fixedCenterX, L.kneeH * 0.5, 0);
    animGroup.add(kneeWall);

    const kneeSill = makeMesh(
        'cell_fixed_knee_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(fixedSpanW + 0.02, 0.048, L.wallD + 0.024, 0.010, 1, smooth)),
        matTrim
    );
    kneeSill.position.set(fixedCenterX, L.kneeH + 0.024, 0);
    animGroup.add(kneeSill);

    const dividerPost = markNamedPart(makeMesh(
        'cell_divider_post',
        bakeConvexEdgeHighlight(makeRoundedBox(L.dividerW, bodyH + 0.02, L.wallD - 0.04, 0.012, 1, smooth)),
        matSteel
    ));
    dividerPost.position.set(L.dividerX, bodyH * 0.5, 0);
    animGroup.add(dividerPost);

    // 3. Fixed Side Cell Bars & Horizontal Tie-Rails
    const fixedBarBotY = L.kneeH + 0.03;
    const fixedBarTopY = bodyH + 0.01;
    const fixedBarH = fixedBarTopY - fixedBarBotY;
    const fixedBarGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, fixedBarH, lodSeg(10, 8));
    for (let i = 0; i < L.fixedBarCount; i++) {
        const t = (i + 1) / (L.fixedBarCount + 1);
        const bx = fixedLeftX + fixedSpanW * t;
        const bar = makeMesh(`cell_fixed_bar_${i + 1}`, fixedBarGeo, matSteel);
        bar.position.set(bx, fixedBarBotY + fixedBarH * 0.5, 0);
        animGroup.add(bar);
    }
    fixedBarGeo.dispose();

    const tieRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(fixedSpanW + 0.03, 0.052, 0.056, 0.008, 1, smooth));
    for (const [ti, ty] of [[1, L.kneeH + fixedBarH * 0.34], [2, L.kneeH + fixedBarH * 0.68]]) {
        const rail = makeMesh(`cell_fixed_tie_rail_${ti}`, tieRailGeo, matSteel);
        rail.position.set(fixedCenterX, ty, 0);
        animGroup.add(rail);
    }
    tieRailGeo.dispose();

    // 4. Transom Beam & Upper Transom Bars Above Door
    const transomBeam = markNamedPart(makeMesh(
        'cell_door_transom_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorOpenRightX - L.doorOpenLeftX + 0.03, 0.075, L.wallD - 0.06, 0.010, 1, smooth)),
        matSteel
    ));
    transomBeam.position.set((L.doorOpenLeftX + L.doorOpenRightX) * 0.5, L.doorH + 0.038, 0);
    animGroup.add(transomBeam);

    const transomGapH = bodyH - (L.doorH + 0.075);
    if (transomGapH > 0.08) {
        const tBarGeo = new THREE.CylinderGeometry(L.rBar * 0.92, L.rBar * 0.92, transomGapH + 0.03, lodSeg(10, 8));
        const tSpan = L.doorOpenRightX - L.doorOpenLeftX;
        for (let i = 0; i < L.doorBarCount; i++) {
            const t = (i + 1) / (L.doorBarCount + 1);
            const tBar = makeMesh(`cell_transom_bar_${i + 1}`, tBarGeo, matSteel);
            tBar.position.set(L.doorOpenLeftX + tSpan * t, L.doorH + 0.075 + transomGapH * 0.5, 0);
            animGroup.add(tBar);
        }
        tBarGeo.dispose();
    }

    // 5. Hinged Cell Bar Gate (Zeroed door_l_pivot + door_open_offset)
    const hingeX = L.doorOpenLeftX + 0.018;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, 0, 0.02], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const doorBotY = L.thresholdH + 0.015;
    const doorTopY = L.doorH - 0.015;
    const leafH = doorTopY - doorBotY;
    const leafW = L.doorW;

    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, leafH, L.doorRailD, 0.008, 1, smooth));
    const stileL = markNamedPart(makeMesh('gate_stile_l', stileGeo, matSteel));
    stileL.position.set(0.026, doorBotY + leafH * 0.5, 0);
    const stileR = markNamedPart(makeMesh('gate_stile_r', stileGeo, matSteel));
    stileR.position.set(leafW - 0.026, doorBotY + leafH * 0.5, 0);
    doorOff.add(stileL, stileR);
    stileGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW - 0.02, L.doorRailH, L.doorRailD + 0.010, 0.008, 1, smooth));
    const railMidY = doorBotY + leafH * 0.48;
    for (const [ri, ry] of [[1, doorBotY + L.doorRailH * 0.5], [2, railMidY], [3, doorTopY - L.doorRailH * 0.5]]) {
        const rail = makeMesh(`gate_cross_rail_${ri}`, railGeo, matSteel);
        rail.position.set(leafW * 0.5, ry, 0);
        doorOff.add(rail);
    }
    railGeo.dispose();

    const gateBarGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, leafH - 0.04, lodSeg(10, 8));
    for (let i = 0; i < L.doorBarCount; i++) {
        const t = (i + 1) / (L.doorBarCount + 1);
        const bx = 0.05 + (leafW - 0.10) * t;
        const gBar = makeMesh(`gate_bar_${i + 1}`, gateBarGeo, matSteel);
        gBar.position.set(bx, doorBotY + leafH * 0.5, 0);
        doorOff.add(gBar);
    }
    gateBarGeo.dispose();

    // Heavy Barrel Hinge Knuckles bridging pier to gate stile
    const knuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.11, lodSeg(10, 8));
    const hingeStrapGeo = makeRoundedBox(0.08, 0.045, 0.022, 0.006, 1, smooth);
    for (const [hi, hy] of [[1, doorBotY + 0.34], [2, doorTopY - 0.34]]) {
        const knuckle = makeMesh(`gate_hinge_knuckle_${hi}`, knuckleGeo, matBright);
        knuckle.position.set(hingeX, hy, 0.02);
        animGroup.add(knuckle);

        const strap = makeMesh(`gate_hinge_strap_${hi}`, hingeStrapGeo, matBright);
        strap.position.set(0.036, hy, 0.032);
        doorOff.add(strap);
    }
    knuckleGeo.dispose();
    hingeStrapGeo.dispose();

    // Door Lock Plate, Handle Grip & Sliding Deadbolt
    const doorLockPlate = markNamedPart(makeMesh(
        'gate_lock_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.24, L.doorRailD + 0.024, 0.008, 1, smooth)),
        matSteel
    ));
    doorLockPlate.position.set(leafW - 0.08, railMidY, 0);
    doorOff.add(doorLockPlate);

    const boltMesh = makeMesh(
        'gate_deadbolt_bar',
        makeRoundedBox(0.085, 0.032, 0.032, 0.006, 1, smooth),
        matBright
    );
    boltMesh.position.set(leafW + 0.015, railMidY + 0.03, 0);
    doorOff.add(boltMesh);

    const handleGeo = makeTaperedTube(
        [[0, 0.09, 0], [0, 0.09, 0.055], [0, -0.09, 0.055], [0, -0.09, 0]],
        0.013, 12, lodSeg(8, 6)
    );
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        const handle = makeMesh(`gate_handle_${zTag}`, handleGeo, matBright);
        handle.position.set(leafW - 0.11, railMidY, zSgn * (L.doorRailD * 0.5 + 0.008));
        if (zSgn < 0) handle.rotation.y = Math.PI;
        doorOff.add(handle);
    }
    handleGeo.dispose();

    // 6. Optional Structure: Food Pass-Through Hatch, Lockbox, Cell Plaque & Caged Bulkhead Lamp
    if (hasLockBoxAndLamp) {
        const hatchW = 0.30;
        const hatchH = 0.14;
        const hatchY = railMidY - 0.06;
        const hatchX = leafW * 0.44;
        const hatchFrame = makeMesh(
            'gate_food_hatch_frame',
            makeRecessedPanel(hatchW + 0.04, hatchH + 0.04, L.doorRailD + 0.022, 0.022, 0.016, 0.006),
            matSteel
        );
        hatchFrame.position.set(hatchX, hatchY, 0);
        doorOff.add(hatchFrame);

        const hatchPivot = markNamedPart(mountPivotAtLocal('food_hatch_pivot', doorOff, [hatchX, hatchY - hatchH * 0.5, L.doorRailD * 0.5 + 0.014], {
            role: 'hatch_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [0, 95] }, defaultOpenRatio: openAmount * 0.5
        }));
        const hatchOff = makeOffsetGroup(hatchPivot, 'food_hatch_offset', { rot: [openAmount * 0.65, 0, 0] });
        const hatchFlap = makeMesh(
            'gate_food_hatch_flap',
            bakeConvexEdgeHighlight(makeRoundedBox(hatchW, hatchH, 0.018, 0.006, 1, smooth)),
            matBright
        );
        hatchFlap.position.set(0, hatchH * 0.5, 0.009);
        const hatchKnob = makeMesh('gate_food_hatch_latch', makeRoundedBox(0.055, 0.022, 0.024, 0.005, 1, smooth), matBrass);
        hatchKnob.position.set(0, hatchH - 0.026, 0.024);
        hatchOff.add(hatchFlap, hatchKnob);

        // Heavy Riveted Electronic/Mechanical Lockbox on Central Divider Post
        const lockBox = markNamedPart(makeMesh(
            'cell_lockbox_housing',
            makeRecessedPanel(0.18, 0.28, 0.12, 0.024, 0.022, 0.008),
            matSteel
        ));
        lockBox.position.set(L.dividerX, railMidY, L.wallD * 0.5 - 0.02);
        animGroup.add(lockBox);

        const lockKeyCyl = makeMesh(
            'cell_lockbox_cylinder',
            makeLatheProfile([[0, 0], [0.026, 0], [0.026, 0.018], [0.020, 0.024], [0, 0.024]], lodSeg(12, 8)),
            matBrass
        );
        lockKeyCyl.rotation.x = Math.PI * 0.5;
        lockKeyCyl.position.set(L.dividerX, railMidY - 0.04, L.wallD * 0.5 + 0.022);
        animGroup.add(lockKeyCyl);

        const lockLed = makeMesh(
            'cell_lockbox_led',
            new THREE.SphereGeometry(0.014, lodSeg(10, 6), lodSeg(8, 6)),
            matEmissive,
            false
        );
        lockLed.position.set(L.dividerX + 0.036, railMidY + 0.068, L.wallD * 0.5 + 0.024);
        animGroup.add(lockLed);

        const rearBoxCover = makeMesh(
            'cell_lockbox_rear_cover',
            makeRoundedBox(0.15, 0.24, 0.042, 0.008, 1, smooth),
            matSteel
        );
        rearBoxCover.position.set(L.dividerX, railMidY, -(L.wallD * 0.5 - 0.008));
        animGroup.add(rearBoxCover);

        // Caged Corridor Bulkhead Lamp on Upper Header
        const lampX = -0.34;
        const lampY = L.wallH - L.headerH * 0.52;
        const lampZ = L.wallD * 0.5;
        const lampBase = markNamedPart(makeMesh(
            'cell_bulkhead_lamp_base',
            makeLatheProfile([[0, 0], [L.rLamp + 0.022, 0], [L.rLamp + 0.018, 0.028], [L.rLamp, 0.038], [0, 0.038]], lodSeg(14, 10)),
            matSteel
        ));
        lampBase.rotation.x = Math.PI * 0.5;
        lampBase.position.set(lampX, lampY, lampZ - 0.006);
        animGroup.add(lampBase);

        const lampCore = makeMesh(
            'cell_bulkhead_lamp_core',
            new THREE.SphereGeometry(L.rLamp * 0.54, lodSeg(12, 8), lodSeg(10, 6)),
            matEmissive,
            false
        );
        lampCore.position.set(lampX, lampY, lampZ + 0.036);
        animGroup.add(lampCore);

        const lampGlass = makeMesh(
            'cell_bulkhead_lamp_lens',
            new THREE.SphereGeometry(L.rLamp * 0.88, lodSeg(14, 10), lodSeg(10, 8)),
            matGlass,
            false
        );
        lampGlass.scale.set(1, 1, 0.72);
        lampGlass.position.set(lampX, lampY, lampZ + 0.038);
        animGroup.add(lampGlass);

        const cageRingGeo = new THREE.TorusGeometry(L.rLamp * 0.96, 0.007, 6, lodSeg(14, 10));
        const cageRing = makeMesh('cell_bulkhead_cage_ring', cageRingGeo, matBright);
        cageRing.position.set(lampX, lampY, lampZ + 0.044);
        animGroup.add(cageRing);
        cageRingGeo.dispose();

        const cageBarGeo = makeRoundedBox(L.rLamp * 1.94, 0.011, 0.011, 0.003, 1, smooth);
        for (const [ci, ang] of [[1, 0], [2, Math.PI * 0.5]]) {
            const cBar = makeMesh(`cell_bulkhead_cage_bar_${ci}`, cageBarGeo, matBright);
            cBar.position.set(lampX, lampY, lampZ + 0.092);
            cBar.rotation.z = ang;
            animGroup.add(cBar);
        }
        cageBarGeo.dispose();

        // Cell Block Plaque Decal on Header (+Z outer face)
        mountSurfaceDecal('cell_block_plaque', headerMesh, matPlaque, [0.44, 0.22], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0.46, 0.0], conformToSurface: 'auto'
        });
    }

    // 7. Rear Corridor Conduit Pipe & Header Bolts (Back-3/4 & Top-Down Detail)
    const conduitGeo = makeTaperedTube(
        [[0.84, 0.14, -(L.wallD * 0.5 + 0.022)], [0.84, bodyH + 0.14, -(L.wallD * 0.5 + 0.022)], [0.62, bodyH + 0.14, -(L.wallD * 0.5 + 0.022)]],
        L.rConduit, 14, lodSeg(8, 6)
    );
    const conduit = markNamedPart(makeMesh('cell_rear_conduit', conduitGeo, matBright));
    animGroup.add(conduit);
    conduitGeo.dispose();

    const boltPositions = [-0.82, -0.40, 0.0, 0.40, 0.82];
    for (let i = 0; i < boltPositions.length; i++) {
        for (const zSgn of [-1, 1]) {
            const b = makeMesh(`cell_cornice_bolt_${i + 1}_${zSgn > 0 ? 'f' : 'b'}`, rivetGeo, matBright);
            b.position.set(boltPositions[i], L.wallH - 0.045, zSgn * (L.wallD * 0.5 + 0.026));
            animGroup.add(b);
        }
    }
    rivetGeo.dispose();

    // 8. Standard Modular Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [fixedCenterX, L.kneeH + 0.048, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_pier_left', type: 'box', parentNode: animGroup,
        center: [-L.wallW * 0.5 + L.pierW * 0.5, bodyH * 0.5, 0],
        halfExtents: [L.pierW * 0.5, bodyH * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_fixed_right', type: 'box', parentNode: animGroup,
        center: [(L.dividerX - L.dividerW * 0.5 + L.wallW * 0.5) * 0.5, bodyH * 0.5, 0],
        halfExtents: [(L.wallW * 0.5 - (L.dividerX - L.dividerW * 0.5)) * 0.5, bodyH * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_header', type: 'box', parentNode: animGroup,
        center: [0, L.wallH - L.headerH * 0.5, 0],
        halfExtents: [L.wallW * 0.5, L.headerH * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_gate_door', type: 'box', parentNode: doorOff,
        center: [leafW * 0.5, doorBotY + leafH * 0.5, 0],
        halfExtents: [leafW * 0.5, leafH * 0.5, L.doorRailD * 0.6],
        layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}