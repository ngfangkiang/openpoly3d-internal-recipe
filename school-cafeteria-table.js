// Asset: school_cafeteria_table | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Folding mobile school cafeteria table with attached dual benches, recessed aprons,
// prismatic under-table tray drawer, lock-release lever, and toggleable lunch set.

export const meta = {
    id: 'school_cafeteria_table',
    name: 'School Cafeteria Table',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'dining_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['school', 'campus', 'cafeteria', 'table', 'bench', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_maple', options: ['classic_maple', 'campus_blue', 'retro_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.00, min: 1.60, max: 2.40, step: 0.20 },
        hasLunchSet: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Maple Lunch Table', values: { colorway: 'classic_maple', accentColor: '', widthSpan: 2.00, hasLunchSet: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4-Seat Table', values: { colorway: 'campus_blue', accentColor: '', widthSpan: 1.60, hasLunchSet: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand 6-Seat Cafeteria', values: { colorway: 'retro_mint', accentColor: '', widthSpan: 2.40, hasLunchSet: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Study Hall', values: { colorway: 'classic_maple', accentColor: '#FF9E2C', widthSpan: 2.00, hasLunchSet: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Retro Mint Table', values: { colorway: 'retro_mint', accentColor: '#00E5FF', widthSpan: 2.20, hasLunchSet: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['classroom_student_desk', 'school_hallway_locker', 'campus_cafeteria_tray_cart', 'school_teacher_lectern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_maple', 'campus_blue', 'retro_mint'], 'classic_maple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.60, 2.40, 2.00);
    const hasLunchSet = options.hasLunchSet !== undefined ? Boolean(options.hasLunchSet) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasLunchSet, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_maple: {
            top: '#D4A872', bench: '#C49258', bumper: '#343B46',
            steel: '#B8C4D0', frame: '#3C4450', brass: '#D4A24C',
            trayA: '#E05A47', trayB: '#2F6FD6', accent: '#FF9E2C', plaqueBg: '#2A3A52'
        },
        campus_blue: {
            top: '#E8EEF5', bench: '#3A74C4', bumper: '#232B38',
            steel: '#C4CFD9', frame: '#323A46', brass: '#D4A24C',
            trayA: '#F0A830', trayB: '#3B8C5A', accent: '#00E5FF', plaqueBg: '#1F3A68'
        },
        retro_mint: {
            top: '#F3EAD8', bench: '#58A88C', bumper: '#3B4248',
            steel: '#C0CBD6', frame: '#454E59', brass: '#D9A752',
            trayA: '#E36B5B', trayB: '#E6B64E', accent: '#FF9E2C', plaqueBg: '#27594A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_maple;
    const glowHex = resolveHex(accentColor, pal.accent);
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.74 * S,
        tableD: 0.76 * S,
        topThick: 0.048 * S,
        apronH: 0.095 * S,
        apronZ: 0.31 * S,
        benchW: (widthSpan - 0.08) * S,
        benchH: 0.44 * S,
        benchD: 0.28 * S,
        benchThick: 0.038 * S,
        benchZ: 0.60 * S,
        legX: (widthSpan * 0.5 - 0.20) * S,
        legZ: 0.27 * S,
        stretcherY: 0.22 * S,
        rLeg: 0.022 * S,
        rWheel: 0.042 * S,
        drawerW: 0.46 * S,
        drawerH: 0.082 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.22 * S,
        hasLunchSet: hasLunchSet ? 1 : 0
    });

    const matTop = makeMat('mat_table_top', 'wood_natural', { color: pal.top, roughness: 0.68, metalness: 0.02 });
    const matBench = makeMat('mat_bench_plank', 'primary_surface', { color: pal.bench, roughness: 0.62, metalness: 0.03, microKind: 'wood' });
    const matBumper = makeMat('mat_rubber_bumper', 'secondary_trim', { color: pal.bumper, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matSteel = makeMat('mat_frame_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matFrame = makeMat('mat_frame_dark', 'metal_hardware', { color: pal.frame, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78 });
    const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matTrayA = makeMat('mat_tray_a', 'cloth_accent', { color: pal.trayA, roughness: 0.44, metalness: 0.04 });
    const matTrayB = makeMat('mat_tray_b', 'secondary_trim', { color: pal.trayB, roughness: 0.44, metalness: 0.04 });
    const matCream = makeMat('mat_milk_cream', 'primary_surface', { color: '#FFF6E5', roughness: 0.46, metalness: 0.02 });
    const matKetchup = makeMat('mat_condiment_red', 'cloth_accent', { color: '#D13838', roughness: 0.34, metalness: 0.04 });
    const matMustard = makeMat('mat_condiment_yellow', 'secondary_trim', { color: '#E8B638', roughness: 0.34, metalness: 0.04 });
    const matGlow = makeMat('mat_indicator_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_cafeteria_plaque', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E8C56E';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#E8C56E';
        ctx.fillRect(28, 30, w - 56, 8);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TABLE 04', w * 0.5, h * 0.46, w - 64);
        ctx.fillStyle = '#BFD6F2';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('CAMPUS CAFETERIA', w * 0.5, h * 0.76, w - 64);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_maple;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_table_top) matByName.mat_table_top.color.set(p.top);
        if (matByName.mat_bench_plank) matByName.mat_bench_plank.color.set(p.bench);
        if (matByName.mat_rubber_bumper) matByName.mat_rubber_bumper.color.set(p.bumper);
        if (matByName.mat_frame_steel) matByName.mat_frame_steel.color.set(p.steel);
        if (matByName.mat_frame_dark) matByName.mat_frame_dark.color.set(p.frame);
        if (matByName.mat_tray_a) matByName.mat_tray_a.color.set(p.trayA);
        if (matByName.mat_tray_b) matByName.mat_tray_b.color.set(p.trayB);
        if (matByName.mat_indicator_glow) {
            matByName.mat_indicator_glow.color.set(g);
            setDayEmissive(matByName.mat_indicator_glow, g, 0.22);
            setNightEmissive(matByName.mat_indicator_glow, g, 1.55);
        }
    });

    // ---- 1. Primary Tabletop, Edge Bumper & Center Folding Seam ----
    const topY = L.tableH - L.topThick * 0.5;
    const tabletop = markNamedPart(makeMesh('cafeteria_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.016 * S, 2, smooth)), matTop));
    tabletop.position.set(0, topY, 0);
    animGroup.add(tabletop);

    const edgeBumper = markNamedPart(makeMesh('table_edge_bumper', makeRoundedBox(L.tableW + 0.018 * S, L.topThick * 0.68, L.tableD + 0.018 * S, 0.012 * S, 2, smooth), matBumper));
    edgeBumper.position.set(0, topY, 0);
    animGroup.add(edgeBumper);

    const foldSeam = makeMesh('table_fold_seam', makeRoundedBox(0.014 * S, 0.012 * S, L.tableD - 0.02 * S, 0.004 * S, 1, 2.5), matFrame);
    foldSeam.position.set(0, L.tableH, 0);
    animGroup.add(foldSeam);

    const knuckleGeo = makeLatheProfile([
        [0, -0.024 * S], [0.016 * S, -0.024 * S], [0.016 * S, 0.024 * S], [0, 0.024 * S]
    ], 10);
    for (const sz of [-1, 1]) {
        const knuckle = makeMesh(`table_hinge_knuckle_${sz > 0 ? 'f' : 'r'}`, knuckleGeo, matSteel);
        knuckle.rotation.x = Math.PI * 0.5;
        knuckle.position.set(0, L.tableH - L.topThick - 0.004 * S, sz * (L.tableD * 0.5 - 0.045 * S));
        animGroup.add(knuckle);
    }
    knuckleGeo.dispose();

    // ---- 2. Under-Table Recessed Aprons & Center Scissor-Lock Housing ----
    const apronY = L.tableH - L.topThick - L.apronH * 0.5 + 0.008 * S;
    const apronFront = markNamedPart(makeMesh('table_apron_f', makeRecessedPanel(L.tableW - 0.24 * S, L.apronH, 0.036 * S, 0.018 * S, 0.014 * S, 0.005 * S), matFrame));
    apronFront.position.set(0, apronY, L.apronZ);
    const apronRear = markNamedPart(makeMesh('table_apron_r', makeRecessedPanel(L.tableW - 0.24 * S, L.apronH, 0.036 * S, 0.018 * S, 0.014 * S, 0.005 * S), matFrame));
    apronRear.rotation.y = Math.PI;
    apronRear.position.set(0, apronY, -L.apronZ);
    animGroup.add(apronFront, apronRear);

    for (const sx of [-1, 1]) {
        const endApron = makeMesh(`table_apron_end_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, L.apronH - 0.014 * S, L.apronZ * 2 - 0.04 * S, 0.007 * S, 1, 2.5), matFrame);
        endApron.position.set(sx * (L.tableW * 0.5 - 0.14 * S), apronY, 0);
        animGroup.add(endApron);
    }

    const lockBox = markNamedPart(makeMesh('center_lock_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.apronH + 0.03 * S, L.apronZ * 2 - 0.04 * S, 0.012 * S, 2, smooth)), matFrame));
    lockBox.position.set(0, apronY - 0.012 * S, 0);
    animGroup.add(lockBox);

    const lockLed = makeMesh('center_lock_led', makeRoundedBox(0.042 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
    lockLed.position.set(0, apronY - 0.012 * S, L.apronZ + 0.022 * S);
    animGroup.add(lockLed);

    const rivetGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`center_lock_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.rotation.x = Math.PI * 0.5;
            riv.position.set(sx * 0.055 * S, apronY - 0.012 * S, sz * (L.apronZ + 0.016 * S));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // ---- 3. Front & Rear Campus Plaques (Mounted Proud via mountOnBounds + mountSurfaceDecal) ----
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.072 * S, 0.014 * S, 0.004 * S, 1, 2.5));
    const plaqueF = markNamedPart(makeMesh('plaque_frame_f', plaqueGeo, matBrass));
    mountOnBounds(plaqueF, apronFront, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('plaque_decal_f', plaqueF, matPlaqueDecal, [0.23 * S, 0.056 * S], { face: '+z', surfaceOffset: 0.0045 });

    const plaqueR = markNamedPart(makeMesh('plaque_frame_r', plaqueGeo, matBrass));
    mountOnBounds(plaqueR, apronRear, '-z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('plaque_decal_r', plaqueR, matPlaqueDecal, [0.23 * S, 0.056 * S], { face: '-z', surfaceOffset: 0.0045 });
    plaqueGeo.dispose();

    // ---- 4. Tubular Steel Trestle Legs, Center Caster Carriage & Stretchers ----
    const legTopY = L.tableH - L.topThick + 0.012 * S;
    const tableLegGeo = makeLatheProfile([
        [0, 0.024 * S], [L.rLeg, 0.024 * S], [L.rLeg, legTopY], [0, legTopY]
    ], 10);
    const glideGeo = makeLatheProfile([
        [0, 0], [L.rLeg * 1.32, 0], [L.rLeg * 1.24, 0.028 * S], [L.rLeg * 1.06, 0.036 * S], [0, 0.036 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const lx = sx * L.legX;
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const lz = sz * L.legZ;
            const leg = markNamedPart(makeMesh(`table_leg_${sTag}_${zTag}`, tableLegGeo, matSteel));
            leg.position.set(lx, 0, lz);
            const glide = makeMesh(`table_glide_${sTag}_${zTag}`, glideGeo, matBumper);
            glide.position.set(lx, 0, lz);
            animGroup.add(leg, glide);
        }
        makeStrutBetween(`table_trestle_bar_${sTag}`, [lx, L.stretcherY, -L.legZ], [lx, L.stretcherY, L.legZ], 0.018 * S, matSteel, { parent: animGroup, embed: 0.016 * S });
        makeStrutBetween(`table_diag_brace_${sTag}`, [lx, L.stretcherY, 0], [sx * (L.legX * 0.35), apronY - 0.02 * S, 0], 0.015 * S, matFrame, { parent: animGroup, embed: 0.018 * S });
    }
    makeStrutBetween('lower_stretcher_bar', [-L.legX, L.stretcherY, 0], [L.legX, L.stretcherY, 0], 0.020 * S, matFrame, { parent: animGroup, embed: 0.020 * S });

    // Center caster carriage (embedded into overhead center_lock_housing AND lower_stretcher_bar)
    const wheelGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rWheel, -0.018 * S], [L.rWheel, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const hubGeo = makeLatheProfile([
        [0, -0.021 * S], [L.rWheel * 0.46, -0.021 * S], [L.rWheel * 0.46, 0.021 * S], [0, 0.021 * S]
    ], 10);
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'r';
        const cz = sz * 0.16 * S;
        makeStrutBetween(`center_caster_post_${zTag}`, [0, apronY - 0.02 * S, cz], [0, L.rWheel + 0.012 * S, cz], 0.017 * S, matSteel, { parent: animGroup, embed: 0.018 * S });
        makeStrutBetween(`center_caster_tie_${zTag}`, [0, L.stretcherY, 0], [0, L.stretcherY, cz], 0.014 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
        const wheel = markNamedPart(makeMesh(`center_caster_wheel_${zTag}`, wheelGeo, matBumper));
        wheel.rotation.z = Math.PI * 0.5;
        wheel.position.set(0, L.rWheel, cz);
        const hub = makeMesh(`center_caster_hub_${zTag}`, hubGeo, matBrass);
        hub.rotation.z = Math.PI * 0.5;
        hub.position.set(0, L.rWheel, cz);
        animGroup.add(wheel, hub);
    }
    tableLegGeo.dispose();
    wheelGeo.dispose();
    hubGeo.dispose();

    // ---- 5. Dual Attached Benches with Continuous Support Rails & Outrigger Arms ----
    const benchTopY = L.benchH - L.benchThick * 0.5;
    const benchRailY = L.benchH - L.benchThick - 0.018 * S;
    const benchLegGeo = makeLatheProfile([
        [0, 0.024 * S], [L.rLeg * 0.90, 0.024 * S], [L.rLeg * 0.90, benchRailY + 0.016 * S], [0, benchRailY + 0.016 * S]
    ], 10);

    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'r';
        const bz = sz * L.benchZ;
        const plank = markNamedPart(makeMesh(`bench_plank_${zTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.benchThick, L.benchD, 0.014 * S, 2, smooth)), matBench));
        plank.position.set(0, benchTopY, bz);
        const bBump = makeMesh(`bench_bumper_${zTag}`, makeRoundedBox(L.benchW + 0.014 * S, L.benchThick * 0.65, L.benchD + 0.014 * S, 0.010 * S, 1, smooth), matBumper);
        bBump.position.set(0, benchTopY, bz);
        const bRail = makeMesh(`bench_rail_${zTag}`, makeRoundedBox(L.legX * 2 + 0.08 * S, 0.032 * S, 0.044 * S, 0.008 * S, 1, 2.5), matFrame);
        bRail.position.set(0, benchRailY, bz);
        animGroup.add(plank, bBump, bRail);

        for (const sx of [-1, 1]) {
            const sTag = sx > 0 ? 'l' : 'r';
            const lx = sx * L.legX;
            const bLeg = markNamedPart(makeMesh(`bench_leg_${sTag}_${zTag}`, benchLegGeo, matSteel));
            bLeg.position.set(lx, 0, bz);
            const bGlide = makeMesh(`bench_glide_${sTag}_${zTag}`, glideGeo, matBumper);
            bGlide.position.set(lx, 0, bz);
            animGroup.add(bLeg, bGlide);

            makeStrutBetween(
                `bench_outrigger_arm_${sTag}_${zTag}`,
                [lx, L.stretcherY, sz * L.legZ],
                [lx, benchRailY, bz],
                0.016 * S, matSteel, { parent: animGroup, embed: 0.018 * S }
            );
        }
    }
    benchLegGeo.dispose();
    glideGeo.dispose();

    // ---- 6. Articulated Under-Table Tray Drawer (prismatic_slide) & Fold-Release Lever ----
    const drawerX = L.tableW * 0.24;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [drawerX, apronY, L.apronZ + 0.018 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('drawer_tray_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matSteel));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('drawer_tray_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.020 * S, 0.006 * S, 2, smooth)), matBench);
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh('drawer_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, 0.022 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    const leverX = -L.tableW * 0.24;
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, apronY - 0.022 * S, L.apronZ + 0.018 * S], {
        role: 'lock_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-48, 0] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * (42 * Math.PI / 180), 0, 0] });
    const leverArm = markNamedPart(makeMesh('fold_release_lever_arm', makeRoundedBox(0.026 * S, 0.022 * S, 0.11 * S, 0.006 * S, 1, 2.5), matSteel));
    leverArm.position.set(0, 0, 0.052 * S);
    const leverGrip = makeMesh('fold_release_lever_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.028 * S, 0.032 * S, 0.010 * S, 2, smooth)), matKetchup);
    leverGrip.position.set(0, 0, 0.105 * S);
    leverOff.add(leverArm, leverGrip);

    // ---- 7. Optional School Lunch Set (Trays, Milk Cartons, Apples & Condiment Caddy) ----
    if (hasLunchSet) {
        const trayY = L.tableH + 0.010 * S;
        const traySpecs = [
            { tag: 'l', x: -L.tableW * 0.27, z: 0.14 * S, rotY: 0.06, mat: matTrayA },
            { tag: 'r', x: L.tableW * 0.26, z: -0.13 * S, rotY: -0.05, mat: matTrayB }
        ];
        const gablePts = [[-0.032 * S, 0], [0.032 * S, 0], [0.032 * S, 0.016 * S], [0, 0.044 * S], [-0.032 * S, 0.016 * S]];
        const gableGeo = makeBeveledExtrude(gablePts, 0.064 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 });
        const appleGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0.006 * S], [0.032 * S, 0.026 * S], [0.028 * S, 0.050 * S], [0.012 * S, 0.058 * S], [0, 0.052 * S]
        ], 10);

        for (const tr of traySpecs) {
            const trayGroup = new THREE.Group();
            trayGroup.name = `lunch_tray_group_${tr.tag}`;
            trayGroup.position.set(tr.x, trayY, tr.z);
            trayGroup.rotation.y = tr.rotY;

            const trayMesh = markNamedPart(makeMesh(`lunch_tray_${tr.tag}`, makeRecessedPanel(0.38 * S, 0.020 * S, 0.26 * S, 0.018 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' }), tr.mat));
            trayGroup.add(trayMesh);

            const milkBody = makeMesh(`milk_carton_body_${tr.tag}`, makeRoundedBox(0.064 * S, 0.088 * S, 0.064 * S, 0.006 * S, 1, 2.5), matCream);
            milkBody.position.set(-0.11 * S, 0.044 * S, -0.045 * S);
            const milkRoof = makeMesh(`milk_carton_roof_${tr.tag}`, gableGeo, matTrayB);
            milkRoof.position.set(-0.11 * S, 0.086 * S, -0.045 * S);

            const apple = makeMesh(`lunch_apple_${tr.tag}`, appleGeo, matKetchup);
            apple.position.set(0.10 * S, 0.004 * S, -0.03 * S);

            const mainBowl = makeMesh(`lunch_bowl_${tr.tag}`, makeRoundedBox(0.14 * S, 0.026 * S, 0.11 * S, 0.012 * S, 2, smooth), matCream);
            mainBowl.position.set(0.01 * S, 0.015 * S, 0.035 * S);

            trayGroup.add(milkBody, milkRoof, apple, mainBowl);
            animGroup.add(trayGroup);
        }
        gableGeo.dispose();
        appleGeo.dispose();

        // Center Condiment & Napkin Caddy with Warm Mini Table-Number Lantern
        const caddy = markNamedPart(makeMesh('condiment_caddy', makeRecessedPanel(0.22 * S, 0.068 * S, 0.14 * S, 0.014 * S, 0.052 * S, 0.005 * S, { upAxis: '+y' }), matFrame));
        caddy.position.set(0, L.tableH + 0.034 * S, -0.02 * S);
        animGroup.add(caddy);

        const bottleGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.025 * S, 0.11 * S], [0.016 * S, 0.135 * S], [0.007 * S, 0.165 * S], [0, 0.165 * S]
        ], 10);
        const ketchup = makeMesh('condiment_ketchup', bottleGeo, matKetchup);
        ketchup.position.set(-0.056 * S, L.tableH + 0.014 * S, -0.02 * S);
        const mustard = makeMesh('condiment_mustard', bottleGeo, matMustard);
        mustard.position.set(0.002 * S, L.tableH + 0.014 * S, -0.02 * S);
        const napkins = makeMesh('caddy_napkin_stack', makeRoundedBox(0.052 * S, 0.088 * S, 0.092 * S, 0.008 * S, 1, 2.5), matCream);
        napkins.position.set(0.062 * S, L.tableH + 0.056 * S, -0.02 * S);
        const tableLantern = makeMesh('caddy_table_beacon', makeRoundedBox(0.038 * S, 0.044 * S, 0.038 * S, 0.008 * S, 2, smooth), matGlow, false);
        tableLantern.position.set(0.062 * S, L.tableH + 0.118 * S, -0.02 * S);
        animGroup.add(ketchup, mustard, napkins, tableLantern);
        bottleGeo.dispose();
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('seat_point', animGroup, [-L.tableW * 0.25, L.benchH, L.benchZ], [0, Math.PI, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [L.tableW * 0.25, L.benchH, L.benchZ], [0, Math.PI, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_3', animGroup, [-L.tableW * 0.25, L.benchH, -L.benchZ], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_4', animGroup, [L.tableW * 0.25, L.benchH, -L.benchZ], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    addCollider({
        name: 'col_table_main', type: 'box', parentNode: animGroup,
        center: [0, L.tableH * 0.5, 0],
        halfExtents: [L.tableW * 0.5 + 0.01 * S, L.tableH * 0.5, L.tableD * 0.5 + 0.01 * S],
        layer: 'prop'
    });
    addCollider({
        name: 'col_bench_f', type: 'box', parentNode: animGroup,
        center: [0, L.benchH * 0.5, L.benchZ],
        halfExtents: [L.benchW * 0.5 + 0.01 * S, L.benchH * 0.5, L.benchD * 0.5 + 0.01 * S],
        layer: 'prop'
    });
    addCollider({
        name: 'col_bench_r', type: 'box', parentNode: animGroup,
        center: [0, L.benchH * 0.5, -L.benchZ],
        halfExtents: [L.benchW * 0.5 + 0.01 * S, L.benchH * 0.5, L.benchD * 0.5 + 0.01 * S],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}