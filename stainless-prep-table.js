// Asset: stainless_prep_table | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Commercial stainless steel kitchen prep workstation with recessed undershelf, pull-out drawer, and optional pass-through overshelf.
// Rig: hinge_mechanism (prismatic_slide drawer) | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'stainless_prep_table',
    name: 'Stainless Prep Table',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement'],
    sceneTags: ['kitchen', 'prep_table', 'stainless_steel', 'restaurant', 'furniture', 'workstation', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brushed_steel', options: ['brushed_steel', 'bistro_graphite', 'sanitary_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.20, max: 1.80, step: 0.15 },
        hasOverheadRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Commercial Pass Station', values: { colorway: 'brushed_steel', accentColor: '', widthSpan: 1.50, hasOverheadRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sanitary Table', values: { colorway: 'sanitary_white', accentColor: '', widthSpan: 1.20, hasOverheadRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Bistro Prep Line', values: { colorway: 'bistro_graphite', accentColor: '', widthSpan: 1.80, hasOverheadRack: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Shift Prep Light', values: { colorway: 'brushed_steel', accentColor: '#00E5FF', widthSpan: 1.50, hasOverheadRack: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Island Workbench', values: { colorway: 'bistro_graphite', accentColor: '#FF9E2C', widthSpan: 1.65, hasOverheadRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['commercial_espresso_bar', 'kitchen_wall_shelf', 'bakery_display_case', 'rolling_utility_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brushed_steel', 'bistro_graphite', 'sanitary_white'], 'brushed_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.80, 1.50);
    const hasOverheadRack = options.hasOverheadRack !== undefined ? Boolean(options.hasOverheadRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasOverheadRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        brushed_steel: { steel: '#C2CCD6', frame: '#98A4B0', trim: '#323842', board: '#C99B63', accent: '#2E7D5B', glow: '#FFF2C6' },
        bistro_graphite: { steel: '#AEB8C2', frame: '#444C58', trim: '#252A32', board: '#A46F3E', accent: '#C93B4B', glow: '#FF9E2C' },
        sanitary_white: { steel: '#DCE4EC', frame: '#EEF3F7', trim: '#4A5462', board: '#D6B17C', accent: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.brushed_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tableW = widthSpan * S;
    const tableH = 0.80 * S;
    const tableD = 0.74 * S;
    const topThick = 0.052 * S;
    const apronH = 0.135 * S;
    const apronY = tableH - topThick - apronH * 0.5 + 0.008 * S;
    const shelfY = 0.22 * S;
    const shelfThick = 0.036 * S;
    const drawerW = Math.min(0.50 * S, tableW * 0.36);
    const drawerH = 0.108 * S;
    const drawerD = 0.54 * S;
    const drawerX = tableW * 0.5 - drawerW * 0.5 - 0.12 * S;
    const rackD = 0.30 * S;
    const rackThick = 0.034 * S;
    const rackY = tableH + 0.44 * S;

    const L = strictLayout({
        S, tableW, tableH, tableD, topThick, apronH, apronY,
        backsplashH: 0.115 * S, backsplashD: 0.034 * S,
        legInsetX: 0.085 * S, legInsetZ: 0.085 * S, legH: tableH - topThick + 0.018 * S,
        rLeg: 0.024 * S, rFoot: 0.027 * S, rPost: 0.019 * S,
        shelfY, shelfThick,
        drawerW, drawerH, drawerD, drawerX, drawerStroke: 0.34 * S,
        rackW: tableW - 0.04 * S, rackD, rackThick, rackY,
        hasOverheadRack
    });

    const matSteel = makeMat('mat_prep_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_prep_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_prep_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matBoard = makeMat('mat_prep_board', 'wood_natural', {
        color: pal.board, roughness: 0.74, metalness: 0.02
    });
    const matAccent = makeMat('mat_prep_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.64, metalness: 0.03, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_prep_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matTimerDecal = makeCanvasDecal('mat_prep_timer_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1C222B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5D6A7B';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#2E7D5B';
        ctx.fillRect(22, 24, 120, 44);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NSF-04', 82, 46, 110);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'right';
        ctx.fillText('04.0C', w - 28, 72, 260);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('PREP STATION · 304 SS', 24, h - 38, w - 48);
    }, {
        width: 512, height: 192, roughness: 0.16, metalness: 0.08, transparent: false,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const matSpecDecal = makeCanvasDecal('mat_prep_rear_spec', (ctx, w, h) => {
        ctx.fillStyle = '#2A313C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('304 STAINLESS GRADE', w * 0.5, h * 0.36, w - 40);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('MAX LOAD 250 KG · NSF', w * 0.5, h * 0.68, w - 40);
    }, { width: 384, height: 160, roughness: 0.30, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_prep_steel) matByName.mat_prep_steel.color.set(p.steel);
        if (matByName.mat_prep_frame) matByName.mat_prep_frame.color.set(p.frame);
        if (matByName.mat_prep_trim) matByName.mat_prep_trim.color.set(p.trim);
        if (matByName.mat_prep_board) matByName.mat_prep_board.color.set(p.board);
        if (matByName.mat_prep_accent) matByName.mat_prep_accent.color.set(p.accent);
        if (matByName.mat_prep_glow) {
            matByName.mat_prep_glow.color.set(g);
            setDayEmissive(matByName.mat_prep_glow, g, 0.22);
            setNightEmissive(matByName.mat_prep_glow, g, 1.55);
        }
        if (matByName.mat_prep_timer_decal) {
            setNightEmissive(matByName.mat_prep_timer_decal, g, 0.65);
        }
    });

    const baseGroup = makeGroup('prep_table_base_group');
    animGroup.add(baseGroup);

    // 1. Primary Worktop + Rolled Bullnose Edge + Integrated Sanitary Backsplash
    const topGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.014 * S, 2, 2.55));
    const topMesh = markNamedPart(makeMesh('prep_tabletop', topGeo, matSteel));
    topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    baseGroup.add(topMesh);

    const bullnoseGeo = makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.016 * S, L.tableW - 0.03 * S], [0, L.tableW - 0.03 * S]
    ], 10);
    const bullnose = makeMesh('prep_front_bullnose', bullnoseGeo, matSteel);
    bullnose.rotation.z = -Math.PI * 0.5;
    bullnose.position.set(-(L.tableW - 0.03 * S) * 0.5, L.tableH - L.topThick * 0.5, L.tableD * 0.5 - 0.004 * S);
    baseGroup.add(bullnose);
    bullnoseGeo.dispose();

    const splashGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - 0.008 * S, L.backsplashH + 0.02 * S, L.backsplashD, 0.008 * S, 2, 2.5));
    const splashMesh = markNamedPart(makeMesh('prep_backsplash', splashGeo, matSteel));
    splashMesh.position.set(0, L.tableH + L.backsplashH * 0.5 - 0.01 * S, -L.tableD * 0.5 + L.backsplashD * 0.5 + 0.006 * S);
    baseGroup.add(splashMesh);

    const splashCap = makeMesh('prep_backsplash_cap', makeRoundedBox(L.tableW - 0.014 * S, 0.014 * S, L.backsplashD + 0.008 * S, 0.004 * S, 1, 2.5), matFrame);
    splashCap.position.set(0, L.tableH + L.backsplashH + 0.002 * S, -L.tableD * 0.5 + L.backsplashD * 0.5 + 0.006 * S);
    baseGroup.add(splashCap);

    // 2. Under-Counter Apron, True Recessed Drawer Bay & Detailed Rear Panel
    const apronBack = markNamedPart(makeMesh('prep_apron_back', makeRecessedPanel(L.tableW - 0.14 * S, L.apronH, 0.038 * S, 0.024 * S, 0.016 * S, 0.005 * S), matFrame));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, L.apronY, -L.tableD * 0.5 + 0.075 * S);
    baseGroup.add(apronBack);

    const rearTray = markNamedPart(makeMesh('prep_rear_utility_tray', makeRecessedPanel(L.tableW * 0.52, 0.072 * S, 0.085 * S, 0.012 * S, 0.056 * S, 0.005 * S, { upAxis: '+y' }), matTrim));
    rearTray.position.set(0, L.apronY - 0.052 * S, -L.tableD * 0.5 + 0.052 * S);
    baseGroup.add(rearTray);

    const specPlate = makeMesh('prep_rear_spec_plate', makeRoundedBox(0.24 * S, 0.088 * S, 0.012 * S, 0.003 * S, 1, 2.5), matFrame);
    specPlate.position.set(0, L.apronY, -L.tableD * 0.5 + 0.050 * S);
    baseGroup.add(specPlate);
    mountSurfaceDecal('prep_rear_spec_decal', specPlate, matSpecDecal, [0.21 * S, 0.072 * S], { face: '-z', surfaceOffset: 0.0045 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`prep_apron_side_${tag}`, makeRoundedBox(0.032 * S, L.apronH, L.tableD - 0.16 * S, 0.006 * S, 1, 2.55), matFrame);
        sideApron.position.set(sgn * (L.tableW * 0.5 - 0.082 * S), L.apronY, 0);
        baseGroup.add(sideApron);

        const rearRib = makeMesh(`prep_rear_rib_${tag}`, makeRoundedBox(0.024 * S, L.apronH + 0.016 * S, 0.026 * S, 0.005 * S, 1, 2.5), matSteel);
        rearRib.position.set(sgn * (L.tableW * 0.30), L.apronY, -L.tableD * 0.5 + 0.052 * S);
        baseGroup.add(rearRib);
    }

    const leftFasciaW = L.tableW - L.drawerW - 0.28 * S;
    const leftFasciaX = -L.tableW * 0.5 + 0.085 * S + leftFasciaW * 0.5;
    const frontApronL = makeMesh('prep_apron_front_l', makeRoundedBox(leftFasciaW, L.apronH, 0.032 * S, 0.006 * S, 1, 2.55), matFrame);
    frontApronL.position.set(leftFasciaX, L.apronY, L.tableD * 0.5 - 0.075 * S);
    baseGroup.add(frontApronL);

    const drawerBayHousing = markNamedPart(makeMesh('prep_drawer_bay_housing', makeRecessedPanel(L.drawerW + 0.044 * S, L.apronH + 0.004 * S, L.drawerD + 0.03 * S, 0.018 * S, L.drawerD, 0.005 * S, { upAxis: '+z' }), matFrame));
    drawerBayHousing.position.set(L.drawerX, L.apronY, L.tableD * 0.5 - 0.075 * S - (L.drawerD + 0.03 * S) * 0.5 + 0.016 * S);
    baseGroup.add(drawerBayHousing);

    // Front Digital Temp / Timer Control Bezel + Crisp Canvas Decal
    const timerBezel = markNamedPart(makeMesh('prep_timer_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.088 * S, 0.024 * S, 0.006 * S, 2, 2.5)), matTrim));
    timerBezel.position.set(leftFasciaX, L.apronY, L.tableD * 0.5 - 0.052 * S);
    baseGroup.add(timerBezel);
    mountSurfaceDecal('prep_timer_screen', timerBezel, matTimerDecal, [0.21 * S, 0.072 * S], { face: '+z', surfaceOffset: 0.0045 });

    const statusLed = makeMesh('prep_status_led', makeRoundedBox(0.022 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlow, false);
    statusLed.position.set(leftFasciaX + 0.145 * S, L.apronY + 0.022 * S, L.tableD * 0.5 - 0.055 * S);
    baseGroup.add(statusLed);

    // 3. Four Tubular Stainless Legs, Rubberized Bullet Feet, Gusset Collars & Recessed Undershelf
    const legGeo = makeLatheProfile([
        [0, 0.032 * S], [L.rLeg, 0.032 * S], [L.rLeg, L.legH], [0, L.legH]
    ], 12);
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, 0.014 * S], [L.rLeg * 1.06, 0.038 * S], [0, 0.038 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rLeg * 1.48, 0], [L.rLeg * 1.48, 0.052 * S], [L.rLeg * 1.25, 0.062 * S], [0, 0.062 * S]
    ], 12);

    const legX = L.tableW * 0.5 - L.legInsetX;
    const legZ = L.tableD * 0.5 - L.legInsetZ;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legX;
            const lz = sz * legZ;
            const leg = markNamedPart(makeMesh(`prep_leg_${tag}`, legGeo, matFrame));
            leg.position.set(lx, 0, lz);
            const foot = makeMesh(`prep_foot_${tag}`, footGeo, matTrim);
            foot.position.set(lx, 0, lz);
            const collar = makeMesh(`prep_gusset_${tag}`, collarGeo, matSteel);
            collar.position.set(lx, L.shelfY - 0.030 * S, lz);
            baseGroup.add(leg, foot, collar);
        }
        makeStrutBetween(
            `prep_side_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * legX, L.shelfY, -legZ],
            [sx * legX, L.shelfY, legZ],
            0.014 * S, matFrame, { parent: baseGroup, embed: 0.016 * S }
        );
    }
    makeStrutBetween('prep_rear_brace', [-legX, L.shelfY, -legZ], [legX, L.shelfY, -legZ], 0.014 * S, matFrame, { parent: baseGroup, embed: 0.016 * S });
    legGeo.dispose();
    footGeo.dispose();
    collarGeo.dispose();

    const undershelf = markNamedPart(makeMesh(
        'prep_undershelf',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.tableW - 0.16 * S, L.shelfThick, L.tableD - 0.16 * S, 0.026 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' })),
        matSteel
    ));
    undershelf.position.set(0, L.shelfY, 0);
    baseGroup.add(undershelf);

    // 4. Articulated Pull-Out Stainless Utility Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [L.drawerX, L.apronY, L.tableD * 0.5 - 0.062 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'prep_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.80, 0.005 * S, { upAxis: '+y' }),
        matSteel
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('prep_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, 2.55)), matSteel);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerHandleBar = makeMesh('prep_drawer_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.018 * S, 0.018 * S, 0.006 * S, 2, 2.5)), matTrim);
    drawerHandleBar.position.set(0, 0.006 * S, 0.036 * S);
    drawerOff.add(drawerBox, drawerFront, drawerHandleBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const standoff = makeMesh(`prep_drawer_standoff_${tag}`, makeRoundedBox(0.016 * S, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.5), matFrame);
        standoff.position.set(sgn * 0.068 * S, 0.006 * S, 0.022 * S);
        const rail = makeMesh(`prep_drawer_rail_${tag}`, makeRoundedBox(0.010 * S, 0.024 * S, L.drawerD * 0.88, 0.003 * S, 1, 2.5), matTrim);
        rail.position.set(sgn * (L.drawerW * 0.5 + 0.006 * S), 0, -L.drawerD * 0.48);
        drawerOff.add(standoff, rail);
    }
    const drawerDivider = makeMesh('prep_drawer_divider', makeRoundedBox(0.010 * S, L.drawerH * 0.62, L.drawerD - 0.044 * S, 0.003 * S, 1, 2.5), matFrame);
    drawerDivider.position.set(-0.04 * S, -0.008 * S, -L.drawerD * 0.5);
    drawerOff.add(drawerDivider);

    // 5. Tabletop Culinary Prep Ensemble & Undershelf Cookware
    const boardW = Math.min(0.46 * S, L.tableW * 0.34);
    const boardD = 0.34 * S;
    const boardX = -L.tableW * 0.22;
    const boardZ = 0.05 * S;
    const boardYaw = (rand() - 0.5) * 0.05;

    const boardMat = makeMesh('prep_board_mat', makeRoundedBox(boardW + 0.024 * S, 0.006 * S, boardD + 0.024 * S, 0.003 * S, 1, 2.6), matAccent);
    boardMat.position.set(boardX, L.tableH + 0.003 * S, boardZ);
    boardMat.rotation.y = boardYaw;

    const cuttingBoard = markNamedPart(makeMesh('prep_cutting_board', bakeConvexEdgeHighlight(makeRoundedBox(boardW, 0.026 * S, boardD, 0.008 * S, 2, 2.45)), matBoard));
    cuttingBoard.position.set(boardX, L.tableH + 0.019 * S, boardZ);
    cuttingBoard.rotation.y = boardYaw;
    baseGroup.add(boardMat, cuttingBoard);

    const gnBaseX = L.tableW * 0.24;
    const gnBaseZ = -0.06 * S;
    const gnPanW = 0.165 * S;
    const gnPanH = 0.072 * S;
    const gnPanD = 0.24 * S;
    for (let i = 0; i < 2; i++) {
        const px = gnBaseX + (i === 0 ? -0.092 * S : 0.092 * S);
        const pan = markNamedPart(makeMesh(`prep_gn_pan_${i + 1}`, makeRecessedPanel(gnPanW, gnPanH, gnPanD, 0.014 * S, gnPanH * 0.78, 0.004 * S, { upAxis: '+y' }), matSteel));
        pan.position.set(px, L.tableH + gnPanH * 0.5 - 0.002 * S, gnBaseZ);
        const rim = makeMesh(`prep_gn_rim_${i + 1}`, makeRoundedBox(gnPanW + 0.014 * S, 0.010 * S, gnPanD + 0.014 * S, 0.004 * S, 1, 2.5), matFrame);
        rim.position.set(px, L.tableH + gnPanH - 0.004 * S, gnBaseZ);
        baseGroup.add(pan, rim);
    }

    // Undershelf Stacked Stainless Mixing Bowls & Storage Crate
    const bowlGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.115 * S, 0.055 * S], [0.135 * S, 0.115 * S],
        [0.125 * S, 0.115 * S], [0.105 * S, 0.058 * S], [0.065 * S, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const bowlLow = markNamedPart(makeMesh('prep_mixing_bowl_low', bowlGeo, matSteel));
    bowlLow.position.set(-L.tableW * 0.24, L.shelfY + L.shelfThick * 0.5 - 0.014 * S, 0.02 * S);
    const bowlHigh = makeMesh('prep_mixing_bowl_high', bowlGeo, matFrame);
    bowlHigh.position.set(-L.tableW * 0.24, L.shelfY + L.shelfThick * 0.5 + 0.022 * S, 0.02 * S);
    bowlHigh.rotation.z = 0.05;
    baseGroup.add(bowlLow, bowlHigh);
    bowlGeo.dispose();

    const lowerCrate = markNamedPart(makeMesh(
        'prep_undershelf_bin',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.36 * S, 0.16 * S, 0.30 * S, 0.020 * S, 0.135 * S, 0.006 * S, { upAxis: '+y' })),
        matAccent
    ));
    lowerCrate.position.set(L.tableW * 0.18, L.shelfY + L.shelfThick * 0.5 + 0.066 * S, -0.02 * S);
    baseGroup.add(lowerCrate);

    // 6. Toggleable Overhead Pass-Through Overshelf + Under-Shelf Task LED + Utensil Rail
    let rackGroup = null;
    if (L.hasOverheadRack) {
        rackGroup = makeGroup('prep_overhead_rack_group');
        animGroup.add(rackGroup);

        const rackZ = -L.tableD * 0.5 + L.rackD * 0.5 + 0.018 * S;
        const postH = L.rackY - L.tableH + 0.024 * S;
        const postGeo = makeLatheProfile([
            [0, 0], [L.rPost, 0], [L.rPost, postH], [0, postH]
        ], 10);
        const flangeGeo = makeLatheProfile([
            [0, 0], [L.rPost * 1.7, 0], [L.rPost * 1.7, 0.018 * S], [L.rPost * 1.25, 0.028 * S], [0, 0.028 * S]
        ], 10);

        const postX = L.tableW * 0.5 - 0.11 * S;
        const postZ = -L.tableD * 0.5 + 0.095 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * postX;
            const post = markNamedPart(makeMesh(`prep_rack_post_${tag}`, postGeo, matFrame));
            post.position.set(px, L.tableH - 0.016 * S, postZ);
            const flange = makeMesh(`prep_rack_flange_${tag}`, flangeGeo, matSteel);
            flange.position.set(px, L.tableH - 0.002 * S, postZ);
            rackGroup.add(post, flange);

            makeStrutBetween(
                `prep_rack_gusset_${tag}`,
                [px, L.rackY - 0.13 * S, postZ],
                [px, L.rackY - 0.012 * S, rackZ + L.rackD * 0.34],
                0.011 * S, matFrame, { parent: rackGroup, embed: 0.014 * S }
            );
        }
        postGeo.dispose();
        flangeGeo.dispose();

        const overshelf = markNamedPart(makeMesh('prep_overshelf_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW, L.rackThick, L.rackD, 0.010 * S, 2, 2.55)), matSteel));
        overshelf.position.set(0, L.rackY, rackZ);
        const overshelfLip = makeMesh('prep_overshelf_lip', makeRoundedBox(L.rackW - 0.01 * S, 0.045 * S, 0.016 * S, 0.004 * S, 1, 2.5), matFrame);
        overshelfLip.position.set(0, L.rackY + 0.028 * S, rackZ - L.rackD * 0.5 + 0.010 * S);
        rackGroup.add(overshelf, overshelfLip);

        // Under-shelf Linear Task LED Strip (Localized < 10% Emissive Accent)
        const ledHousing = makeMesh('prep_led_housing', makeRoundedBox(L.rackW * 0.72, 0.022 * S, 0.036 * S, 0.005 * S, 1, 2.5), matTrim);
        ledHousing.position.set(0, L.rackY - L.rackThick * 0.5 - 0.010 * S, rackZ + 0.02 * S);
        const ledBar = markNamedPart(makeMesh('prep_led_bar', makeRoundedBox(L.rackW * 0.68, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.5), matGlow, false));
        ledBar.position.set(0, L.rackY - L.rackThick * 0.5 - 0.020 * S, rackZ + 0.02 * S);
        rackGroup.add(ledHousing, ledBar);

        // Front Utensil Rail + 3 Hanging S-Hooks
        const railZ = rackZ + L.rackD * 0.42;
        const railY = L.rackY - 0.056 * S;
        makeStrutBetween('prep_utensil_rail', [-L.rackW * 0.42, railY, railZ], [L.rackW * 0.42, railY, railZ], 0.009 * S, matSteel, { parent: rackGroup, embed: 0.008 * S });
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`prep_rail_bracket_${sgn > 0 ? 'l' : 'r'}`, [sgn * L.rackW * 0.38, L.rackY - 0.01 * S, railZ], [sgn * L.rackW * 0.38, railY, railZ], 0.008 * S, matFrame, { parent: rackGroup, embed: 0.01 * S });
        }
        for (let i = -1; i <= 1; i++) {
            const hx = i * L.rackW * 0.20;
            const hook = makeMesh(`prep_utensil_hook_${i + 2}`, makeRoundedBox(0.012 * S, 0.052 * S, 0.016 * S, 0.004 * S, 1, 2.5), matTrim);
            hook.position.set(hx, railY - 0.026 * S, railZ);
            rackGroup.add(hook);
        }

        // Magnetic Knife Bar on Backsplash
        const knifeBar = makeMesh('prep_magnetic_knife_bar', makeRoundedBox(0.38 * S, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.5), matTrim);
        knifeBar.position.set(-L.tableW * 0.14, L.tableH + L.backsplashH * 0.52, -L.tableD * 0.5 + L.backsplashD + 0.012 * S);
        rackGroup.add(knifeBar);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tool'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tool'] });
    addSocket('slot_1', animGroup, [0, L.shelfY + L.shelfThick * 0.5, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (L.hasOverheadRack) {
        addSocket('top_stack', animGroup, [0, L.rackY + L.rackThick * 0.5, -L.tableD * 0.5 + L.rackD * 0.5 + 0.018 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider(baseGroup, { name: 'col_prep_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (rackGroup) {
        addAutoCollider(rackGroup, { name: 'col_prep_overhead_rack', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}