// Asset: laundromat_folding_table | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'laundromat_folding_table',
    name: 'Laundromat Folding Table',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'hinged_leaf', 'surface_placement'],
    sceneTags: ['laundromat', 'folding_table', 'furniture', 'retail', 'commercial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'retro_mint', options: ['retro_mint', 'classic_chrome', 'warm_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.40, min: 1.15, max: 1.65, step: 0.05 },
        hasLaundryProps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.08, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Retro Mint Station', values: { colorway: 'retro_mint', accentColor: '', widthSpan: 1.40, hasLaundryProps: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Table', values: { colorway: 'classic_chrome', accentColor: '', widthSpan: 1.15, hasLaundryProps: false, openAmount: 0.0, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Wide Busy Station', values: { colorway: 'warm_oak', accentColor: '', widthSpan: 1.65, hasLaundryProps: true, openAmount: 0.8, nightMode: false, scale: 1.08 } },
        night_or_state: { label: '24H Night Wash', values: { colorway: 'retro_mint', accentColor: '#00E5FF', widthSpan: 1.30, hasLaundryProps: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Oak Counter', values: { colorway: 'warm_oak', accentColor: '#FF9E2C', widthSpan: 1.50, hasLaundryProps: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['coin_laundry_washer', 'rolling_laundry_cart', 'detergent_vending_machine', 'laundromat_waiting_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['retro_mint', 'classic_chrome', 'warm_oak'], 'retro_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.15, 1.65, 1.40);
    const hasLaundryProps = options.hasLaundryProps !== undefined ? Boolean(options.hasLaundryProps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasLaundryProps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const PALETTES = {
        retro_mint: {
            top: '#EBF5F2', trim: '#5EB3A6', frame: '#C2CDD8', rubber: '#333A42',
            matPad: '#3B7A8C', clothA: '#FFF4E0', clothB: '#E06D65', clothC: '#4D7EA8',
            basket: '#5EB3A6', bottle: '#2F6FD6', glow: '#00E5FF'
        },
        classic_chrome: {
            top: '#ECEFF4', trim: '#2F6FD6', frame: '#B8C4D0', rubber: '#2B3038',
            matPad: '#4A5568', clothA: '#F7FAFC', clothB: '#D4A24C', clothC: '#3B8C5A',
            basket: '#68778C', bottle: '#E55B3C', glow: '#00E5FF'
        },
        warm_oak: {
            top: '#C99B6B', trim: '#6E4726', frame: '#3A414A', rubber: '#282C33',
            matPad: '#3A534B', clothA: '#FFF6E5', clothB: '#C93B4B', clothC: '#5A7D9A',
            basket: '#D8B98E', bottle: '#3B8C5A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.retro_mint;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.78 * S,
        tableD: 0.74 * S,
        topThick: 0.052 * S,
        splashH: 0.11 * S,
        splashD: 0.036 * S,
        apronH: 0.135 * S,
        legH: 0.728 * S,
        legInsetX: 0.09 * S,
        legInsetZ: 0.09 * S,
        shelfY: 0.19 * S,
        shelfThick: 0.028 * S,
        drawerW: 0.48 * S,
        drawerH: 0.11 * S,
        drawerD: 0.54 * S,
        drawerStroke: 0.30 * S,
        leafW: 0.25 * S,
        leafD: 0.64 * S,
        binW: 0.20 * S,
        binH: 0.12 * S,
        binD: 0.15 * S,
        rLeg: 0.025 * S,
        rRail: 0.015 * S,
        rBottle: 0.048 * S
    });

    const matTop = makeMat('mat_table_top', 'primary_surface', {
        color: pal.top, roughness: 0.44, metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_table_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.14
    });
    const matFrame = makeMat('mat_table_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_table_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matPad = makeMat('mat_folding_pad', 'secondary_trim', {
        color: pal.matPad, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
    });
    const matClothA = makeMat('mat_cloth_a', 'cloth_accent', {
        color: pal.clothA, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matClothB = makeMat('mat_cloth_b', 'cloth_accent', {
        color: pal.clothB, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matClothC = makeMat('mat_cloth_c', 'cloth_accent', {
        color: pal.clothC, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBasket = makeMat('mat_laundry_basket', 'primary_surface', {
        color: pal.basket, roughness: 0.54, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBottle = makeMat('mat_detergent_bottle', 'secondary_trim', {
        color: pal.bottle, roughness: 0.22, metalness: 0.04
    });
    const matGlow = makeMat('mat_table_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('decal_station_sign', (ctx, w, h) => {
        ctx.fillStyle = '#1E2A36';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5EB3A6';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2F7FA';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FOLDING STATION 02', w * 0.5, h * 0.44, w - 48);
        ctx.fillStyle = '#8FE3D9';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('24H SELF-SERVICE LAUNDRY', w * 0.5, h * 0.74, w - 48);
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.08, transparent: false });

    const matGuideDecal = makeCanvasDecal('decal_folding_guide', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255,255,255,0.82)';
        ctx.lineWidth = 6;
        ctx.setLineDash([16, 12]);
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.beginPath();
        ctx.moveTo(w * 0.32, 24); ctx.lineTo(w * 0.32, h - 24);
        ctx.moveTo(w * 0.68, 24); ctx.lineTo(w * 0.68, h - 24);
        ctx.moveTo(24, h * 0.52); ctx.lineTo(w - 24, h * 0.52);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SHIRT FOLD GUIDE', w * 0.5, h * 0.86, w - 64);
    }, { width: 512, height: 320, roughness: 0.62, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.retro_mint;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_top) matByName.mat_table_top.color.set(p.top);
        if (matByName.mat_table_trim) matByName.mat_table_trim.color.set(p.trim);
        if (matByName.mat_table_frame) matByName.mat_table_frame.color.set(p.frame);
        if (matByName.mat_folding_pad) matByName.mat_folding_pad.color.set(p.matPad);
        if (matByName.mat_laundry_basket) matByName.mat_laundry_basket.color.set(p.basket);
        if (matByName.mat_detergent_bottle) matByName.mat_detergent_bottle.color.set(p.bottle);
        if (matByName.mat_table_glow) {
            matByName.mat_table_glow.color.set(g);
            setDayEmissive(matByName.mat_table_glow, g, 0.15);
            setNightEmissive(matByName.mat_table_glow, g, 1.45);
        }
    });

    // 1. Primary Tabletop & Protective Edge Bumpers
    const topY = L.tableH - L.topThick * 0.5;
    const tableTop = markNamedPart(makeMesh('table_top', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.018 * S, 2, smooth)), matTop));
    tableTop.position.set(0, topY, 0);
    animGroup.add(tableTop);

    const bumperH = L.topThick * 0.62;
    const bumperThick = 0.014 * S;
    const bumperF = makeMesh('table_bumper_f', makeRoundedBox(L.tableW - 0.04 * S, bumperH, bumperThick, 0.005 * S, 1, 2.5), matRubber);
    bumperF.position.set(0, topY, L.tableD * 0.5 + bumperThick * 0.35);
    const bumperB = makeMesh('table_bumper_b', makeRoundedBox(L.tableW - 0.04 * S, bumperH, bumperThick, 0.005 * S, 1, 2.5), matRubber);
    bumperB.position.set(0, topY, -L.tableD * 0.5 - bumperThick * 0.35);
    const bumperL = makeMesh('table_bumper_l', makeRoundedBox(bumperThick, bumperH, L.tableD - 0.06 * S, 0.005 * S, 1, 2.5), matRubber);
    bumperL.position.set(-L.tableW * 0.5 - bumperThick * 0.35, topY, 0);
    animGroup.add(bumperF, bumperB, bumperL);

    // Rear Backsplash Lip & Localized LED Task Strip
    const splash = markNamedPart(makeMesh('table_backsplash', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - 0.02 * S, L.splashH, L.splashD, 0.012 * S, 2, smooth)), matTrim));
    splash.position.set(0, L.tableH + L.splashH * 0.5 - 0.012 * S, -L.tableD * 0.5 + L.splashD * 0.5 + 0.004 * S);
    animGroup.add(splash);

    const ledHousing = makeMesh('table_led_housing', makeRoundedBox(L.tableW * 0.52, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.5), matFrame);
    ledHousing.position.set(0.06 * S, L.tableH + L.splashH - 0.024 * S, -L.tableD * 0.5 + L.splashD + 0.008 * S);
    const ledStrip = markNamedPart(makeMesh('table_led_strip', makeRoundedBox(L.tableW * 0.48, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4), matGlow, false));
    ledStrip.position.set(0.06 * S, L.tableH + L.splashH - 0.028 * S, -L.tableD * 0.5 + L.splashD + 0.014 * S);
    animGroup.add(ledHousing, ledStrip);

    // Tabletop Folding Guide Mat + Top-Down Decal
    const padW = L.tableW * 0.42;
    const padD = L.tableD * 0.54;
    const foldingPad = markNamedPart(makeMesh('table_folding_mat', makeRoundedBox(padW, 0.008 * S, padD, 0.004 * S, 1, 2.6), matPad));
    foldingPad.position.set(-L.tableW * 0.14, L.tableH + 0.003 * S, 0.05 * S);
    animGroup.add(foldingPad);
    mountSurfaceDecal('decal_folding_guide_top', foldingPad, matGuideDecal, [padW * 0.90, padD * 0.88], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 2. Structural Apron Frame & Detailed Rear Service Panel
    const apronY = L.tableH - L.topThick - L.apronH * 0.5 + 0.008 * S;
    const legSpanX = L.tableW * 0.5 - L.legInsetX;
    const legSpanZ = L.tableD * 0.5 - L.legInsetZ;

    const rearPanel = markNamedPart(makeMesh('table_rear_panel', makeRecessedPanel(L.tableW - 0.16 * S, L.apronH, 0.040 * S, 0.022 * S, 0.018 * S, 0.006 * S), matTrim));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, apronY, -legSpanZ);
    animGroup.add(rearPanel);

    // Rear wall-bumper guard rail for back_34 richness
    const rearRailZ = -L.tableD * 0.5 - 0.032 * S;
    makeStrutBetween('table_rear_bumper_bar', [-legSpanX * 0.82, apronY, rearRailZ], [legSpanX * 0.82, apronY, rearRailZ], 0.011 * S, matFrame, { parent: animGroup, embed: 0.006 * S });
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`table_rear_standoff_${tag}`, [sx * legSpanX * 0.72, apronY, -legSpanZ - 0.012 * S], [sx * legSpanX * 0.72, apronY, rearRailZ], 0.010 * S, matFrame, { parent: animGroup, embed: 0.014 * S });
        const sideApron = makeMesh(`table_apron_side_${tag}`, makeRoundedBox(0.036 * S, L.apronH, L.tableD - 0.18 * S, 0.008 * S, 1, 2.5), matTrim);
        sideApron.position.set(sx * legSpanX, apronY, 0);
        animGroup.add(sideApron);
    }

    // Front Apron Left Segment (hosts Station Sign Plaque, leaves right bay open for drawer)
    const frontLeftW = Math.max(0.32 * S, (L.tableW - 0.18 * S) - L.drawerW - 0.06 * S);
    const frontLeftX = -legSpanX + frontLeftW * 0.5 + 0.018 * S;
    const frontApronL = markNamedPart(makeMesh('table_apron_front_l', makeRoundedBox(frontLeftW, L.apronH, 0.036 * S, 0.008 * S, 1, 2.5), matTrim));
    frontApronL.position.set(frontLeftX, apronY, legSpanZ);
    animGroup.add(frontApronL);

    const plaqueW = Math.min(frontLeftW * 0.78, 0.34 * S);
    const plaqueH = L.apronH * 0.68;
    const plaqueFrame = markNamedPart(makeMesh('table_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.004 * S, 1, 2.5)), matFrame));
    mountOnBounds(plaqueFrame, frontApronL, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('decal_station_sign_front', plaqueFrame, matSignDecal, [plaqueW * 0.90, plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 3. Tubular Steel Legs, Rubber Leveling Feet & Lower Slatted Shelf
    const legGeo = makeLatheProfile([
        [0, 0.025 * S], [L.rLeg * 0.85, 0.025 * S], [L.rLeg * 0.95, 0.08 * S],
        [L.rLeg, L.legH - 0.02 * S], [L.rLeg * 1.15, L.legH], [0, L.legH]
    ], 12);
    const footGeo = makeLatheProfile([
        [0, 0], [L.rLeg * 1.32, 0], [L.rLeg * 1.25, 0.022 * S],
        [L.rLeg * 0.96, 0.032 * S], [0, 0.032 * S]
    ], 12);
    const gussetGeo = makeRoundedBox(0.064 * S, 0.060 * S, 0.064 * S, 0.010 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legSpanX;
            const lz = sz * legSpanZ;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matFrame));
            leg.position.set(lx, 0, lz);
            const foot = makeMesh(`table_foot_${tag}`, footGeo, matRubber);
            foot.position.set(lx, 0, lz);
            const gusset = makeMesh(`table_gusset_${tag}`, gussetGeo, matFrame);
            gusset.position.set(lx, L.tableH - L.topThick - 0.024 * S, lz);
            animGroup.add(leg, foot, gusset);
        }
        makeStrutBetween(`shelf_rail_side_${sx > 0 ? 'l' : 'r'}`, [sx * legSpanX, L.shelfY, -legSpanZ], [sx * legSpanX, L.shelfY, legSpanZ], L.rRail, matFrame, { parent: animGroup, embed: 0.014 * S });
    }
    makeStrutBetween('shelf_rail_front', [-legSpanX, L.shelfY, legSpanZ], [legSpanX, L.shelfY, legSpanZ], L.rRail, matFrame, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('shelf_rail_back', [-legSpanX, L.shelfY, -legSpanZ], [legSpanX, L.shelfY, -legSpanZ], L.rRail, matFrame, { parent: animGroup, embed: 0.014 * S });

    // Lower Slatted Shelf Planks (stepped cleanly above rails to avoid Z-fighting)
    const slatCount = 4;
    const slatW = legSpanX * 2 - 0.05 * S;
    const slatD = ((legSpanZ * 2 - 0.08 * S) / slatCount) * 0.72;
    const slatGeo = makeRoundedBox(slatW, L.shelfThick * 0.72, slatD, 0.005 * S, 1, 2.5);
    for (let i = 0; i < slatCount; i++) {
        const u = (i / (slatCount - 1)) - 0.5;
        const slat = makeMesh(`lower_shelf_slat_${i + 1}`, slatGeo, matTop);
        slat.position.set(0, L.shelfY + L.rRail + L.shelfThick * 0.30, u * (legSpanZ * 2 - 0.14 * S));
        animGroup.add(slat);
    }
    legGeo.dispose(); footGeo.dispose(); gussetGeo.dispose(); slatGeo.dispose();

    // 4. Prismatic Pull-Out Sorting Drawer (drawer_basket_pivot)
    const drawerX = legSpanX - L.drawerW * 0.5 - 0.036 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_basket_pivot', animGroup, [drawerX, apronY, legSpanZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('table_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matTop));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('table_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, smooth)), matTrim);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('table_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matFrame);
    drawerPull.position.set(0, 0, 0.028 * S);
    const sheetPack = makeMesh('drawer_dryer_sheets', makeRoundedBox(0.16 * S, 0.032 * S, 0.11 * S, 0.006 * S, 1, 2.4), matClothA);
    sheetPack.position.set(-0.08 * S, -L.drawerH * 0.18, -L.drawerD * 0.36);
    sheetPack.rotation.y = 0.08;
    drawerOff.add(drawerBox, drawerFront, drawerPull, sheetPack);

    // 5. Hinged Fold-Down Side Extension Leaf (side_leaf_pivot on +X, flush top strap hinges)
    const leafPivot = markNamedPart(mountPivotAtLocal('side_leaf_pivot', animGroup, [L.tableW * 0.5 + 0.006 * S, topY, 0], {
        role: 'hinge_leaf', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-88, 0] }, defaultOpenRatio: 0
    }));
    const leafOff = makeOffsetGroup(leafPivot, 'side_leaf_offset', { rot: [0, 0, 0] });
    const leafSlab = markNamedPart(makeMesh('table_side_leaf', bakeConvexEdgeHighlight(makeRoundedBox(L.leafW, L.topThick * 0.90, L.leafD, 0.016 * S, 2, smooth)), matTop));
    leafSlab.position.set(L.leafW * 0.5 + 0.004 * S, 0, 0);
    const leafBumper = makeMesh('table_leaf_bumper', makeRoundedBox(0.012 * S, bumperH * 0.85, L.leafD - 0.05 * S, 0.004 * S, 1, 2.5), matRubber);
    leafBumper.position.set(L.leafW + 0.008 * S, 0, 0);
    leafOff.add(leafSlab, leafBumper);

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const hingeStrap = makeMesh(`leaf_hinge_strap_${tag}`, makeRoundedBox(0.068 * S, 0.010 * S, 0.032 * S, 0.003 * S, 1, 2.4), matFrame);
        hingeStrap.position.set(L.tableW * 0.5 + 0.004 * S, L.tableH + 0.003 * S, sz * L.leafD * 0.30);
        animGroup.add(hingeStrap);
    }

    // 6. Rear-Left Hinged Lint & Dryer-Sheet Bin (lid_pivot at upper-rear rim Z <= 0)
    const binX = -L.tableW * 0.5 + L.binW * 0.5 + 0.06 * S;
    const binZ = -L.tableD * 0.5 + L.splashD + L.binD * 0.5 + 0.016 * S;
    const binBody = markNamedPart(makeMesh('lint_bin_body', makeRecessedPanel(L.binW, L.binH, L.binD, 0.016 * S, L.binH * 0.76, 0.006 * S, { upAxis: '+y' }), matTrim));
    binBody.position.set(binX, L.tableH + L.binH * 0.5 - 0.006 * S, binZ);
    animGroup.add(binBody);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [binX, L.tableH + L.binH - 0.006 * S, binZ - L.binD * 0.5 + 0.008 * S], {
        role: 'hinge_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-80, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });
    const binLid = markNamedPart(makeMesh('lint_bin_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.binW + 0.010 * S, 0.018 * S, L.binD + 0.008 * S, 0.006 * S, 2, 2.5)), matFrame));
    binLid.position.set(0, 0.009 * S, L.binD * 0.5 - 0.008 * S);
    const lidTab = makeMesh('lint_bin_lid_tab', makeRoundedBox(0.055 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.4), matRubber);
    lidTab.position.set(0, 0.012 * S, L.binD - 0.004 * S);
    lidOff.add(binLid, lidTab);

    // 7. Optional Commercial Laundromat Props (Structure Knob)
    const shelfTopY = L.shelfY + L.rRail + L.shelfThick * 0.65;
    if (hasLaundryProps) {
        // Stacked Folded Towels / Shirts on Tabletop Right-Center
        const stackX = L.tableW * 0.24;
        const stackZ = 0.04 * S;
        const towelMats = [matClothC, matClothB, matClothA];
        const towelDims = [
            [0.30 * S, 0.046 * S, 0.24 * S],
            [0.27 * S, 0.042 * S, 0.22 * S],
            [0.24 * S, 0.038 * S, 0.20 * S]
        ];
        let curY = L.tableH - 0.002 * S;
        for (let i = 0; i < 3; i++) {
            const [tw, th, td] = towelDims[i];
            const towel = makeMesh(`folded_towel_${i + 1}`, makeRoundedBox(tw, th, td, 0.015 * S, 2, 2.2), towelMats[i]);
            towel.position.set(stackX + (rand() - 0.5) * 0.014 * S, curY + th * 0.5, stackZ + (rand() - 0.5) * 0.014 * S);
            towel.rotation.y = (i === 1 ? -0.07 : 0.05) + (rand() - 0.5) * 0.04;
            animGroup.add(towel);
            curY += th - 0.004 * S;
        }

        // Detergent Jug on Rear-Right Tabletop
        const botX = L.tableW * 0.36;
        const botZ = -L.tableD * 0.24;
        const bottleGeo = makeLatheProfile([
            [0, 0], [L.rBottle * 0.92, 0], [L.rBottle, 0.025 * S],
            [L.rBottle * 0.98, 0.135 * S], [L.rBottle * 0.56, 0.175 * S],
            [L.rBottle * 0.36, 0.185 * S], [0, 0.185 * S]
        ], 12);
        const capGeo = makeLatheProfile([
            [0, 0], [L.rBottle * 0.42, 0], [L.rBottle * 0.40, 0.036 * S], [0, 0.036 * S]
        ], 10);
        const jugBody = markNamedPart(makeMesh('detergent_jug_body', bottleGeo, matBottle));
        jugBody.position.set(botX, L.tableH - 0.003 * S, botZ);
        const jugCap = makeMesh('detergent_jug_cap', capGeo, matClothA);
        jugCap.position.set(botX, L.tableH + 0.178 * S, botZ);
        const jugHandleGeo = makeTaperedTube([
            [L.rBottle * 0.72, 0.14 * S, 0],
            [L.rBottle * 1.38, 0.125 * S, 0],
            [L.rBottle * 1.36, 0.055 * S, 0],
            [L.rBottle * 0.80, 0.045 * S, 0]
        ], 0.010 * S, 10, 6);
        const jugHandle = makeMesh('detergent_jug_handle', jugHandleGeo, matBottle);
        jugHandle.position.set(botX, L.tableH - 0.003 * S, botZ);
        jugHandle.rotation.y = 0.45;
        animGroup.add(jugBody, jugCap, jugHandle);
        bottleGeo.dispose(); capGeo.dispose(); jugHandleGeo.dispose();

        // Laundry Basket on Lower Shelf
        const bW = 0.46 * S, bH = 0.24 * S, bD = 0.36 * S;
        const basketX = -L.tableW * 0.16;
        const basket = markNamedPart(makeMesh('lower_laundry_basket', makeRecessedPanel(bW, bH, bD, 0.022 * S, bH * 0.80, 0.010 * S, { upAxis: '+y' }), matBasket));
        basket.position.set(basketX, shelfTopY + bH * 0.5 - 0.006 * S, 0);
        basket.rotation.y = 0.06;
        const basketRim = makeMesh('lower_basket_rim', makeRoundedBox(bW + 0.022 * S, 0.022 * S, bD + 0.022 * S, 0.008 * S, 2, 2.4), matBasket);
        basketRim.position.set(basketX, shelfTopY + bH - 0.016 * S, 0);
        basketRim.rotation.y = 0.06;
        const basketMound = makeMesh('lower_basket_clothes', makeRoundedBox(bW * 0.78, 0.095 * S, bD * 0.74, 0.036 * S, 2, 2.2), matClothA);
        basketMound.position.set(basketX, shelfTopY + bH * 0.78, 0);
        basketMound.rotation.set(0.05, 0.18, -0.04);
        animGroup.add(basket, basketRim, basketMound);

        // Left-Side Chrome Garment Hanger Bar
        const barX = -L.tableW * 0.5 - 0.075 * S;
        const barY = apronY + 0.015 * S;
        makeStrutBetween('side_hanger_bar', [barX, barY, -L.tableD * 0.28], [barX, barY, L.tableD * 0.28], 0.010 * S, matFrame, { parent: animGroup, embed: 0.006 * S });
        for (const sz of [-1, 1]) {
            makeStrutBetween(`side_hanger_arm_${sz > 0 ? 'f' : 'b'}`, [-legSpanX, barY, sz * L.tableD * 0.26], [barX, barY, sz * L.tableD * 0.26], 0.010 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
        }
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', leafOff, [L.leafW * 0.5, L.topThick * 0.45, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [L.tableW * 0.22, shelfTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_folding_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}