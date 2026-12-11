// Asset: prison_corridor_bench | Pack: interior | OpenPoly3D V1.0 Recipe
// Institutional bolted corridor bench with contoured slatted steel seat, under-seat sliding security tray, restraint rings, and optional backrest.

export const meta = {
    id: 'prison_corridor_bench',
    name: 'Prison Corridor Bench',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bench', 'prison', 'corridor', 'furniture', 'steel', 'industrial', 'institutional', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'block_steel', options: ['block_steel', 'concrete_yard', 'cellblock_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.60, min: 1.25, max: 1.90, step: 0.15 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cellblock Steel Bench', values: { colorway: 'block_steel', accentColor: '', widthSpan: 1.60, hasBackrest: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Backless Bench', values: { colorway: 'concrete_yard', accentColor: '', widthSpan: 1.25, hasBackrest: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Corridor Bench Open', values: { colorway: 'cellblock_olive', accentColor: '', widthSpan: 1.90, hasBackrest: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Lockdown Glow', values: { colorway: 'block_steel', accentColor: '#FF9E2C', widthSpan: 1.75, hasBackrest: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Visitation Backless Bench', values: { colorway: 'cellblock_olive', accentColor: '#00E5FF', widthSpan: 1.50, hasBackrest: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['prison_cell_bunk', 'prison_guard_desk', 'prison_corridor_door', 'prison_wall_sconce'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['block_steel', 'concrete_yard', 'cellblock_olive'], 'block_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.25, 1.90, 1.60);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBackrest, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        block_steel: { seat: '#788594', frame: '#323942', trim: '#46586B', concrete: '#7D848D', hardware: '#BDC8D4', rubber: '#272C33', glow: '#FF9E2C' },
        concrete_yard: { seat: '#8C9298', frame: '#363B42', trim: '#7E4A3B', concrete: '#767D85', hardware: '#C4CED8', rubber: '#2B2F36', glow: '#FF9E2C' },
        cellblock_olive: { seat: '#8A633E', frame: '#2C323A', trim: '#536252', concrete: '#7B828A', hardware: '#D4A24C', rubber: '#262B30', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.block_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const benchW = widthSpan * S;
    const benchD = 0.48 * S;
    const seatH = 0.45 * S;
    const seatThick = 0.046 * S;
    const apronH = 0.115 * S;
    const apronY = seatH - seatThick - apronH * 0.5 + 0.008 * S;
    const legInsetX = 0.19 * S;
    const legX = benchW * 0.5 - legInsetX;
    const trayW = Math.min(0.46 * S, benchW - 0.58 * S);
    const trayH = 0.088 * S;
    const trayD = 0.34 * S;

    const L = strictLayout({
        S, benchW, benchD, seatH, seatThick, apronH, apronY,
        legInsetX, legX,
        padH: 0.018 * S,
        basePlateH: 0.024 * S,
        legW: 0.088 * S,
        legD: 0.36 * S,
        trayW, trayH, trayD,
        trayY: apronY - 0.006 * S,
        trayStroke: 0.24 * S,
        armH: 0.165 * S,
        backTopY: 0.87 * S,
        backTiltZ: -0.075 * S,
        plaqueW: 0.23 * S,
        plaqueH: 0.082 * S,
        rBolt: 0.014 * S,
        rRing: 0.026 * S,
        rTube: 0.018 * S,
        hasCenterDivider: widthSpan >= 1.55
    });

    const smooth = roleProfile?.smoothness || 2.45;
    const matSeat = makeMat('mat_bench_seat', 'primary_surface', {
        color: pal.seat, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.72,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_bench_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.44, hdrMetalness: 0.78,
        microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bench_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.52, metalness: 0.30, hdrMetalness: 0.64,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matConcrete = makeMat('mat_bench_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_bench_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_bench_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDecal = makeCanvasDecal('mat_bench_id_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#242A32';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#C6D0DA';
        ctx.lineWidth = 6;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#E0A82E';
        ctx.fillRect(22, 22, w - 44, 34);
        ctx.fillStyle = '#1B2026';
        ctx.font = 'bold 22px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR B · CORRIDOR BENCH 04', w * 0.5, 40, w - 64);
        ctx.fillStyle = '#E6EDF5';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('DOC-419-B', w * 0.5, h * 0.52, w - 80);
        ctx.fillStyle = '#9BA7B4';
        ctx.font = 'bold 17px monospace';
        ctx.fillText('BOLTED FIXTURE · DO NOT TAMPER', w * 0.5, h * 0.78, w - 64);
    }, { width: 512, height: 224, roughness: 0.42, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.block_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_seat) matByName.mat_bench_seat.color.set(p.seat);
        if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
        if (matByName.mat_bench_trim) matByName.mat_bench_trim.color.set(p.trim);
        if (matByName.mat_bench_concrete) matByName.mat_bench_concrete.color.set(p.concrete);
        if (matByName.mat_bench_hardware) matByName.mat_bench_hardware.color.set(p.hardware);
        if (matByName.mat_bench_rubber) matByName.mat_bench_rubber.color.set(p.rubber);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.22);
            setNightEmissive(matByName.mat_bench_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('bench_base_group');
    animGroup.add(baseGroup);

    const anchorBoltGeo = makeLatheProfile([
        [0, 0], [L.rBolt * 1.15, 0], [L.rBolt * 1.15, 0.012 * S],
        [L.rBolt * 0.85, 0.015 * S], [L.rBolt * 0.85, 0.022 * S], [0, 0.024 * S]
    ], 6);
    const seatBoltGeo = makeLatheProfile([
        [0, 0], [L.rBolt * 0.82, 0], [L.rBolt * 0.82, 0.005 * S], [L.rBolt * 0.55, 0.011 * S], [0, 0.013 * S]
    ], 8);
    const gussetGeo = makeBeveledExtrude([[0, 0], [0.095 * S, 0], [0, -0.105 * S]], 0.020 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 });

    const pedestalH = L.apronY - L.apronH * 0.5 - L.padH - L.basePlateH + 0.024 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.legX;

        const floorPad = markNamedPart(makeMesh(`bench_floor_pad_${tag}`, makeRoundedBox(0.18 * S, L.padH, L.legD + 0.08 * S, 0.006 * S, 2, 2.5), matConcrete));
        floorPad.position.set(px, L.padH * 0.5, 0);

        const basePlate = markNamedPart(makeMesh(`bench_base_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, L.basePlateH, L.legD + 0.04 * S, 0.007 * S, 2, 2.5)), matFrame));
        basePlate.position.set(px, L.padH + L.basePlateH * 0.5 - 0.004 * S, 0);

        const legCol = markNamedPart(makeMesh(`bench_leg_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.legW, pedestalH, L.legD * 0.72, 0.014 * S, 2, smooth, 0.88)), matFrame));
        legCol.position.set(px, L.padH + L.basePlateH + pedestalH * 0.5 - 0.010 * S, 0);

        const legRib = makeMesh(`bench_leg_rib_${tag}`, makeRecessedPanel(L.legW + 0.012 * S, pedestalH * 0.72, L.legD * 0.44, 0.014 * S, 0.012 * S, 0.004 * S, { face: sgn > 0 ? '+x' : '-x' }), matTrim);
        legRib.position.set(px, L.padH + L.basePlateH + pedestalH * 0.48, 0);
        baseGroup.add(floorPad, basePlate, legCol, legRib);

        for (const bx of [-0.052 * S, 0.052 * S]) {
            for (const bz of [-L.legD * 0.40, L.legD * 0.40]) {
                const bolt = makeMesh(`bench_anchor_bolt_${tag}_${bx > 0 ? 'o' : 'i'}_${bz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matHardware);
                bolt.position.set(px + bx, L.padH + L.basePlateH - 0.006 * S, bz);
                baseGroup.add(bolt);
            }
        }

        const gusF = makeMesh(`bench_gusset_f_${tag}`, gussetGeo, matTrim);
        gusF.position.set(px, L.apronY - L.apronH * 0.5 + 0.010 * S, L.legD * 0.24);
        const gusB = makeMesh(`bench_gusset_b_${tag}`, gussetGeo, matTrim);
        gusB.rotation.y = Math.PI;
        gusB.position.set(px, L.apronY - L.apronH * 0.5 + 0.010 * S, -L.legD * 0.24);
        baseGroup.add(gusF, gusB);
    }

    makeStrutBetween('bench_lower_stretcher_f', [-L.legX, 0.125 * S, 0.075 * S], [L.legX, 0.125 * S, 0.075 * S], L.rTube, matFrame, { parent: baseGroup, embed: 0.025 * S });
    makeStrutBetween('bench_lower_stretcher_b', [-L.legX, 0.125 * S, -0.075 * S], [L.legX, 0.125 * S, -0.075 * S], L.rTube, matFrame, { parent: baseGroup, embed: 0.025 * S });

    const apronW = L.benchW - 0.10 * S;
    const apronFront = markNamedPart(makeMesh('bench_apron_front', bakeConvexEdgeHighlight(makeRoundedBox(apronW, L.apronH, 0.036 * S, 0.008 * S, 2, 2.5)), matTrim));
    apronFront.position.set(0, L.apronY, L.benchD * 0.5 - 0.068 * S);

    const apronRear = markNamedPart(makeMesh('bench_apron_rear', makeRecessedPanel(apronW, L.apronH, 0.042 * S, 0.018 * S, 0.016 * S, 0.005 * S, { face: '-z' }), matTrim));
    apronRear.position.set(0, L.apronY, -L.benchD * 0.5 + 0.068 * S);
    baseGroup.add(apronFront, apronRear);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`bench_apron_side_${tag}`, makeRoundedBox(0.036 * S, L.apronH, L.benchD - 0.14 * S, 0.008 * S, 1, 2.5), matFrame);
        sideApron.position.set(sgn * (apronW * 0.5 - 0.018 * S), L.apronY, 0);
        baseGroup.add(sideApron);

        const wallStop = makeMesh(`bench_rear_bumper_${tag}`, makeRoundedBox(0.055 * S, 0.048 * S, 0.026 * S, 0.010 * S, 2, 2.3), matRubber);
        wallStop.position.set(sgn * (L.legX), L.apronY, -L.benchD * 0.5 + 0.038 * S);
        baseGroup.add(wallStop);
    }

    const guideLed = makeMesh('bench_corridor_guide_led', makeRoundedBox(apronW * 0.58, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlow, false);
    guideLed.position.set(0, L.apronY - L.apronH * 0.5 - 0.004 * S, L.benchD * 0.5 - 0.072 * S);
    baseGroup.add(guideLed);

    const plaqueFrame = markNamedPart(makeMesh('bench_id_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.014 * S, 0.004 * S, 2, 2.5)), matFrame));
    mountOnBounds(plaqueFrame, apronFront, '+z', 0.002 * S, [-L.benchW * 0.27, 0.002 * S, 0], baseGroup);
    mountSurfaceDecal('bench_id_decal', plaqueFrame, matDecal, [L.plaqueW * 0.90, L.plaqueH * 0.84], { face: '+z', surfaceOffset: 0.0045 });

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0075 * S, 8, 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * (L.benchW * 0.38);
        const mountPlate = makeMesh(`bench_ring_plate_${tag}`, makeRoundedBox(0.054 * S, 0.054 * S, 0.016 * S, 0.005 * S, 2, 2.5), matFrame);
        mountPlate.position.set(rx, L.apronY, L.benchD * 0.5 - 0.046 * S);
        const shackleLoop = makeMesh(`bench_restraint_ring_${tag}`, ringGeo, matHardware);
        shackleLoop.position.set(rx, L.apronY - 0.014 * S, L.benchD * 0.5 - 0.032 * S);
        shackleLoop.rotation.x = 0.24;
        baseGroup.add(mountPlate, shackleLoop);
    }
    ringGeo.dispose();

    const seatPerimeter = markNamedPart(makeMesh('bench_seat_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.seatThick * 0.56, L.benchD, 0.014 * S, 2, smooth)), matFrame));
    seatPerimeter.position.set(0, L.seatH - L.seatThick * 0.72, 0);
    baseGroup.add(seatPerimeter);

    const slatCount = 3;
    const slatD = (L.benchD - 0.068 * S) / slatCount;
    for (let i = 0; i < slatCount; i++) {
        const sz = -L.benchD * 0.5 + 0.034 * S + slatD * (i + 0.5);
        const slat = markNamedPart(makeMesh(`bench_seat_slat_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.028 * S, 0.028 * S, slatD - 0.012 * S, 0.009 * S, 2, smooth)), matSeat));
        slat.position.set(0, L.seatH - 0.014 * S, sz);
        baseGroup.add(slat);
        for (const sgn of [-1, 1]) {
            const sb = makeMesh(`bench_seat_bolt_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, seatBoltGeo, matHardware);
            sb.position.set(sgn * (L.benchW * 0.5 - 0.055 * S), L.seatH - 0.002 * S, sz);
            baseGroup.add(sb);
        }
    }

    const frontLip = makeMesh('bench_seat_front_lip', makeRoundedBox(L.benchW - 0.012 * S, 0.030 * S, 0.032 * S, 0.012 * S, 2, 2.3), matSeat);
    frontLip.position.set(0, L.seatH - 0.018 * S, L.benchD * 0.5 - 0.010 * S);
    frontLip.rotation.x = 0.22;
    baseGroup.add(frontLip);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * (L.benchW * 0.5 - 0.036 * S);
        const armRailPts = [
            [ax, L.seatH - 0.018 * S, L.benchD * 0.36],
            [ax, L.seatH + L.armH, L.benchD * 0.34],
            [ax, L.seatH + L.armH, -L.benchD * 0.36],
            [ax, L.seatH - 0.018 * S, -L.benchD * 0.38]
        ];
        const armLoop = markNamedPart(makeMesh(`bench_armrest_${tag}`, makeTaperedTube(armRailPts, L.rTube * 0.92, 18, 10), matFrame));
        const armPad = makeMesh(`bench_arm_pad_${tag}`, makeRoundedBox(0.046 * S, 0.022 * S, L.benchD * 0.52, 0.009 * S, 2, 2.3), matRubber);
        armPad.position.set(ax, L.seatH + L.armH + 0.008 * S, -0.01 * S);
        baseGroup.add(armLoop, armPad);
    }

    if (L.hasCenterDivider) {
        const divPts = [
            [0, L.seatH - 0.018 * S, L.benchD * 0.30],
            [0, L.seatH + L.armH * 0.88, L.benchD * 0.26],
            [0, L.seatH + L.armH * 0.88, -L.benchD * 0.32],
            [0, L.seatH - 0.018 * S, -L.benchD * 0.36]
        ];
        const centerDiv = markNamedPart(makeMesh('bench_center_divider', makeTaperedTube(divPts, L.rTube * 0.85, 16, 10), matFrame));
        const centerCap = makeMesh('bench_center_divider_pad', makeRoundedBox(0.042 * S, 0.018 * S, L.benchD * 0.36, 0.008 * S, 2, 2.3), matRubber);
        centerCap.position.set(0, L.seatH + L.armH * 0.88 + 0.006 * S, -0.02 * S);
        baseGroup.add(centerDiv, centerCap);
    }

    const trayBay = makeMesh('bench_tray_bay', makeRecessedPanel(L.trayW + 0.042 * S, L.trayH + 0.028 * S, L.trayD + 0.024 * S, 0.016 * S, L.trayD * 0.90, 0.005 * S, { face: '+z' }), matFrame);
    trayBay.position.set(0, L.trayY, L.benchD * 0.5 - 0.056 * S - L.trayD * 0.5);
    baseGroup.add(trayBay);

    const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.trayY, L.benchD * 0.5 - 0.046 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.trayStroke] });

    const trayBox = markNamedPart(makeMesh('bench_security_tray_box', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, L.trayH * 0.78, 0.005 * S, { upAxis: '+y' }), matSeat));
    trayBox.position.set(0, 0, -L.trayD * 0.5);

    const trayFront = markNamedPart(makeMesh('bench_security_tray_front', bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.018 * S, L.trayH + 0.014 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matTrim));
    trayFront.position.set(0, 0, 0.008 * S);

    const trayPull = makeMesh('bench_security_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matHardware);
    trayPull.position.set(0, -0.008 * S, 0.026 * S);

    const lockGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, 0.012 * S], [0.011 * S, 0.016 * S], [0, 0.016 * S]], 10);
    const trayLock = makeMesh('bench_security_tray_lock', lockGeo, matHardware);
    trayLock.rotation.x = Math.PI * 0.5;
    trayLock.position.set(L.trayW * 0.34, 0.010 * S, 0.016 * S);
    lockGeo.dispose();

    const trayLed = makeMesh('bench_security_tray_led', makeRoundedBox(0.024 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.5), matGlow, false);
    trayLed.position.set(-L.trayW * 0.34, 0.012 * S, 0.020 * S);

    trayOff.add(trayBox, trayFront, trayPull, trayLock, trayLed);

    let backrestGroup = null;
    if (hasBackrest) {
        backrestGroup = makeGroup('bench_backrest_group');
        animGroup.add(backrestGroup);

        const postXs = widthSpan >= 1.75 ? [-L.legX, 0, L.legX] : [-L.legX, L.legX];
        const postBaseZ = -L.benchD * 0.5 + 0.055 * S;
        const postTopZ = postBaseZ + L.backTiltZ;

        for (let i = 0; i < postXs.length; i++) {
            const px = postXs[i];
            makeStrutBetween(
                `bench_back_post_${i + 1}`,
                [px, L.apronY - 0.02 * S, postBaseZ],
                [px, L.backTopY - 0.02 * S, postTopZ],
                0.022 * S, matFrame, { parent: backrestGroup, embed: 0.018 * S }
            );
            const postCap = makeMesh(`bench_back_post_cap_${i + 1}`, makeRoundedBox(0.052 * S, 0.024 * S, 0.052 * S, 0.008 * S, 2, 2.4), matRubber);
            postCap.position.set(px, L.backTopY - 0.008 * S, postTopZ);
            backrestGroup.add(postCap);
        }

        const backTiltRad = Math.atan2(-L.backTiltZ, (L.backTopY - L.apronY));
        const backRailYs = [L.seatH + 0.175 * S, L.backTopY - 0.095 * S];
        for (let i = 0; i < backRailYs.length; i++) {
            const ry = backRailYs[i];
            const t = (ry - L.apronY) / (L.backTopY - L.apronY);
            const rz = postBaseZ + L.backTiltZ * t + 0.026 * S;
            const rail = markNamedPart(makeMesh(`bench_backrest_slat_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.036 * S, 0.125 * S, 0.030 * S, 0.010 * S, 2, smooth)), matSeat));
            rail.position.set(0, ry, rz);
            rail.rotation.x = -backTiltRad;
            backrestGroup.add(rail);

            for (const sgn of [-1, 1]) {
                const brBolt = makeMesh(`bench_back_bolt_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, seatBoltGeo, matHardware);
                brBolt.rotation.x = Math.PI * 0.5 - backTiltRad;
                brBolt.position.set(sgn * L.legX, ry, rz + 0.014 * S);
                backrestGroup.add(brBolt);
            }
        }

        const rearLouverY = (backRailYs[0] + backRailYs[1]) * 0.5;
        const rearT = (rearLouverY - L.apronY) / (L.backTopY - L.apronY);
        const rearPanel = markNamedPart(makeMesh('bench_back_rear_panel', makeRecessedPanel(L.benchW * 0.54, 0.24 * S, 0.028 * S, 0.018 * S, 0.012 * S, 0.005 * S, { face: '-z' }), matTrim));
        rearPanel.position.set(0, rearLouverY, postBaseZ + L.backTiltZ * rearT - 0.008 * S);
        rearPanel.rotation.x = -backTiltRad;
        backrestGroup.add(rearPanel);
    }

    anchorBoltGeo.dispose();
    seatBoltGeo.dispose();
    gussetGeo.dispose();

    addSocket('seat_point', animGroup, [0, L.seatH, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('seat_point_1', animGroup, [-L.benchW * 0.28, L.seatH, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('seat_point_2', animGroup, [L.benchW * 0.28, L.seatH, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('interior_socket', trayOff, [0, -0.015 * S, -L.trayD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tool'] });

    addAutoCollider(baseGroup, { name: 'col_bench_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(trayOff, { name: 'col_bench_tray', type: 'box', parentNode: trayOff, layer: 'mechanism' });
    if (backrestGroup) {
        addAutoCollider(backrestGroup, { name: 'col_bench_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}