// Asset: cafe_pastry_display | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Sloped glass bakery showcase with wainscoted base, brass frame, interior pastries,
// outward-swinging rear glass service doors, sliding barista drawer, and optional menu easel.

export const meta = {
    id: 'cafe_pastry_display',
    name: 'Cafe Pastry Display',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['display_case', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['cafe', 'bakery', 'pastry', 'display', 'counter', 'retail', 'glass', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'parisian_walnut', options: ['parisian_walnut', 'cream_patisserie', 'espresso_steel'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.45, min: 1.15, max: 1.75, step: 0.15 },
        shelfTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasTopMenuBoard: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Parisian Walnut Case', values: { colorway: 'parisian_walnut', widthSpan: 1.45, shelfTiers: 2, hasTopMenuBoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Patisserie', values: { colorway: 'cream_patisserie', widthSpan: 1.15, shelfTiers: 1, hasTopMenuBoard: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Bakery Bar', values: { colorway: 'espresso_steel', widthSpan: 1.75, shelfTiers: 3, hasTopMenuBoard: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Warm Showcase', values: { colorway: 'parisian_walnut', widthSpan: 1.45, shelfTiers: 2, hasTopMenuBoard: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Cream Counter', values: { colorway: 'cream_patisserie', widthSpan: 1.60, shelfTiers: 2, hasTopMenuBoard: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['espresso_bar_counter', 'cafe_bistro_table', 'artisan_coffee_grinder', 'bakery_menu_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['parisian_walnut', 'cream_patisserie', 'espresso_steel'], 'parisian_walnut');
    const widthSpan = clamp(options.widthSpan, 1.15, 1.75, 1.45);
    const shelfTiers = clampInt(options.shelfTiers, 1, 3, 2);
    const hasTopMenuBoard = options.hasTopMenuBoard !== undefined ? Boolean(options.hasTopMenuBoard) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasTopMenuBoard, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        parisian_walnut: { wood: '#7A4E2D', marble: '#F2ECE1', metal: '#D4A24C', plinth: '#323842', chalk: '#262E36', glass: '#CFEAF8', glow: '#FFB347', frosting: '#F28CA6', choc: '#543322' },
        cream_patisserie: { wood: '#E8DEC8', marble: '#FAF6EE', metal: '#D4A857', plinth: '#5C544D', chalk: '#2B3A35', glass: '#D8F1FA', glow: '#FFE099', frosting: '#9AD1B3', choc: '#6B422C' },
        espresso_steel: { wood: '#3E2D24', marble: '#565D68', metal: '#B8C4D0', plinth: '#22262E', chalk: '#1D2229', glass: '#C2E4F5', glow: '#FF9E2C', frosting: '#E87A88', choc: '#3B2318' }
    };
    const pal = PALETTES[colorway] || PALETTES.parisian_walnut;
    const smooth = roleProfile.smoothness || 2.45;

    const caseW = widthSpan * S;
    const caseD = 0.76 * S;
    const plinthH = 0.10 * S;
    const counterThick = 0.052 * S;
    const baseH = 0.628 * S;
    const counterY = plinthH + baseH + counterThick;
    const vitrineH = 0.56 * S;
    const totalH = counterY + vitrineH;
    const frontSlopeInset = 0.16 * S;
    const vitrineHalfW = caseW * 0.5 - 0.036 * S;
    const vitrineFrontBotZ = caseD * 0.5 - 0.042 * S;
    const vitrineFrontTopZ = vitrineFrontBotZ - frontSlopeInset;
    const vitrineBackZ = -caseD * 0.5 + 0.042 * S;
    const drawerW = Math.min(0.50 * S, caseW * 0.40);
    const drawerH = 0.18 * S;
    const drawerD = caseD * 0.62;
    const drawerStroke = 0.28 * S;

    const L = strictLayout({
        S, caseW, caseD, plinthH, counterThick, baseH, counterY, vitrineH, totalH,
        frontSlopeInset, vitrineHalfW, vitrineFrontBotZ, vitrineFrontTopZ, vitrineBackZ,
        drawerW, drawerH, drawerD, drawerStroke, shelfTiers,
        footH: 0.032 * S, rFoot: 0.026 * S, rPost: 0.015 * S, rRail: 0.011 * S
    });

    const matWood = makeMat('mat_case_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matMarble = makeMat('mat_case_marble', 'stone_mineral', { color: pal.marble, roughness: 0.34, metalness: 0.04 });
    const matMetal = makeMat('mat_case_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matPlinth = makeMat('mat_case_plinth', 'secondary_trim', { color: pal.plinth, roughness: 0.56, metalness: 0.30, hdrMetalness: 0.62, microKind: 'panel_lines' });
    const matChalk = makeMat('mat_case_chalk', 'primary_surface', { color: pal.chalk, roughness: 0.88, metalness: 0.02 });
    const matGlass = makeMat('mat_case_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.28, side: THREE.FrontSide, depthWrite: false
    });
    const matPastry = makeMat('mat_pastry_golden', 'organic_skin', { color: '#D99142', roughness: 0.64, metalness: 0.02 });
    const matFrosting = makeMat('mat_pastry_frosting', 'cloth_accent', { color: pal.frosting, roughness: 0.38, metalness: 0.02 });
    const matChoc = makeMat('mat_pastry_choc', 'secondary_trim', { color: pal.choc, roughness: 0.28, metalness: 0.04 });
    const matCream = makeMat('mat_pastry_cream', 'primary_surface', { color: '#FFF7E8', roughness: 0.56, metalness: 0.01 });
    const matTray = makeMat('mat_pastry_tray', 'metal_hardware', { color: '#C8D0D8', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86 });
    const matGlow = makeMat('mat_case_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
    });

    const matPlaqueDecal = makeCanvasDecal('decal_front_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#23272E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D8AD58';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F6E7C8';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PATISSERIE', w * 0.5, h * 0.38, w - 72);
        ctx.fillStyle = '#D8AD58';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('FRESH ARTISAN BAKES', w * 0.5, h * 0.70, w - 84);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.10 });

    const matTempDecal = makeCanvasDecal('decal_temp_gauge', (ctx, w, h) => {
        ctx.fillStyle = '#14191F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3C4856';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFB347';
        ctx.font = 'bold 64px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('4.0°C', w * 0.5, h * 0.44, w - 40);
        ctx.fillStyle = '#8FE3B5';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('CHILLER OK', w * 0.5, h * 0.78, w - 40);
    }, {
        width: 256, height: 160, transparent: false, roughness: 0.18,
        emissive: '#FFB347', emissiveIntensity: nightMode ? 0.85 : 0.25,
        dayEmissive: '#FFB347', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFB347', nightEmissiveIntensity: 0.85
    });

    const matMenuDecal = makeCanvasDecal('decal_top_menu', (ctx, w, h) => {
        ctx.fillStyle = '#252E34';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#EADAC0';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#FFE099';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('DAILY MENU', w * 0.5, 84, w - 64);
        ctx.fillStyle = '#F7F1E5';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('CROISSANT', 44, 168, w * 0.56);
        ctx.fillText('BERRY TART', 44, 232, w * 0.56);
        ctx.fillText('CHOC ECLAIR', 44, 296, w * 0.56);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#FFB347';
        ctx.fillText('$4.50', w - 44, 168, w * 0.28);
        ctx.fillText('$5.50', w - 44, 232, w * 0.28);
        ctx.fillText('$5.00', w - 44, 296, w * 0.28);
    }, { width: 384, height: 360, roughness: 0.86, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.parisian_walnut;
        if (matByName.mat_case_wood) matByName.mat_case_wood.color.set(p.wood);
        if (matByName.mat_case_marble) matByName.mat_case_marble.color.set(p.marble);
        if (matByName.mat_case_metal) matByName.mat_case_metal.color.set(p.metal);
        if (matByName.mat_case_plinth) matByName.mat_case_plinth.color.set(p.plinth);
        if (matByName.mat_case_chalk) matByName.mat_case_chalk.color.set(p.chalk);
        if (matByName.mat_case_glass) matByName.mat_case_glass.color.set(p.glass);
        if (matByName.mat_pastry_frosting) matByName.mat_pastry_frosting.color.set(p.frosting);
        if (matByName.mat_pastry_choc) matByName.mat_pastry_choc.color.set(p.choc);
        if (matByName.mat_case_glow) {
            matByName.mat_case_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_case_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_case_glow, p.glow, 1.45);
        }
        if (matByName.decal_temp_gauge) {
            setDayEmissive(matByName.decal_temp_gauge, p.glow, 0.25);
            setNightEmissive(matByName.decal_temp_gauge, p.glow, 0.85);
        }
    });

    // 1. Plinth & Turned Leveling Feet
    const plinthMesh = markNamedPart(makeMesh('cabinet_plinth', makeRoundedBox(L.caseW - 0.08 * S, L.plinthH - L.footH * 0.5, L.caseD - 0.08 * S, 0.014 * S, 2, smooth), matPlinth));
    plinthMesh.position.set(0, L.footH * 0.5 + (L.plinthH - L.footH * 0.5) * 0.5, 0);
    animGroup.add(plinthMesh);

    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, L.footH * 0.45], [L.rFoot * 0.65, L.footH], [0, L.footH]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`leveling_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.caseW * 0.5 - 0.11 * S), 0, sz * (L.caseD * 0.5 - 0.11 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 2. Lower Wainscoted Wooden Cabinet
    const baseCenterY = L.plinthH + L.baseH * 0.5;
    const baseCore = markNamedPart(makeMesh('cabinet_base_core', makeRoundedBox(L.caseW - 0.036 * S, L.baseH, L.caseD - 0.044 * S, 0.016 * S, 2, smooth), matWood));
    baseCore.position.set(0, baseCenterY, 0);
    animGroup.add(baseCore);

    const bayCount = widthSpan >= 1.55 ? 3 : 2;
    const frontPanelGap = 0.022 * S;
    const frontPanelW = (L.caseW - 0.072 * S - frontPanelGap * (bayCount - 1)) / bayCount;
    const frontPanelH = L.baseH - 0.056 * S;
    let centerFrontPanel = null;
    for (let i = 0; i < bayCount; i++) {
        const px = -((bayCount - 1) * 0.5) * (frontPanelW + frontPanelGap) + i * (frontPanelW + frontPanelGap);
        const panel = markNamedPart(makeMesh(`front_wainscot_${i + 1}`, makeRecessedPanel(frontPanelW, frontPanelH, 0.030 * S, 0.042 * S, 0.016 * S, 0.006 * S, { face: '+z' }), matWood));
        panel.position.set(px, baseCenterY, L.caseD * 0.5 - 0.018 * S);
        animGroup.add(panel);
        if (i === Math.floor(bayCount * 0.5)) centerFrontPanel = panel;
    }

    // Front Cafe Plaque mounted strictly in front of wainscoting via mountOnBounds
    const plaqueW = Math.min(0.46 * S, L.caseW * 0.36);
    const plaqueH = 0.17 * S;
    const plaqueFrame = markNamedPart(makeMesh('front_cafe_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.008 * S, 2, 2.5)), matMetal));
    if (centerFrontPanel) {
        mountOnBounds(plaqueFrame, centerFrontPanel, '+z', 0.002 * S, [bayCount === 2 ? -centerFrontPanel.position.x : 0, 0.08 * S, 0], animGroup);
    } else {
        plaqueFrame.position.set(0, baseCenterY + 0.08 * S, L.caseD * 0.5 + 0.012 * S);
        animGroup.add(plaqueFrame);
    }
    mountSurfaceDecal('front_cafe_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.82], { face: '+z', surfaceOffset: 0.0045 });

    // Side Wainscoting Panels & Brass Kick Strips
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(`side_wainscot_${tag}`, makeRecessedPanel(0.028 * S, frontPanelH, L.caseD - 0.09 * S, 0.040 * S, 0.014 * S, 0.006 * S, { face: sgn > 0 ? '+x' : '-x' }), matWood);
        sidePanel.position.set(sgn * (L.caseW * 0.5 - 0.016 * S), baseCenterY, 0);
        animGroup.add(sidePanel);
    }
    const brassKick = makeMesh('front_brass_kickstrip', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW - 0.06 * S, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.6)), matMetal);
    brassKick.position.set(0, L.plinthH + 0.020 * S, L.caseD * 0.5 - 0.010 * S);
    animGroup.add(brassKick);

    // 3. Rear Barista Service Face (-Z): Chiller Louver Vent, Temp Gauge & Sliding Supply Drawer
    const rearZ = -L.caseD * 0.5;
    const ventW = L.caseW * 0.42;
    const ventH = 0.28 * S;
    const ventX = -L.caseW * 0.24;
    const ventY = L.plinthH + 0.24 * S;
    const ventFrame = markNamedPart(makeMesh('rear_chiller_vent', makeRecessedPanel(ventW, ventH, 0.032 * S, 0.026 * S, 0.020 * S, 0.005 * S, { face: '-z' }), matPlinth));
    ventFrame.position.set(ventX, ventY, rearZ + 0.016 * S);
    animGroup.add(ventFrame);

    for (let i = 0; i < 5; i++) {
        const ly = ventY - ventH * 0.30 + i * (ventH * 0.15);
        const slat = makeMesh(`rear_vent_slat_${i + 1}`, makeRoundedBox(ventW - 0.064 * S, 0.016 * S, 0.016 * S, 0.003 * S, 1, 2.6), matMetal);
        slat.position.set(ventX, ly, rearZ + 0.006 * S);
        slat.rotation.x = 0.32;
        animGroup.add(slat);
    }

    const tempBezel = makeMesh('rear_temp_bezel', makeRoundedBox(0.14 * S, 0.088 * S, 0.022 * S, 0.006 * S, 1, 2.6), matPlinth);
    tempBezel.position.set(ventX, L.plinthH + L.baseH - 0.12 * S, rearZ + 0.010 * S);
    animGroup.add(tempBezel);
    mountSurfaceDecal('rear_temp_decal', tempBezel, matTempDecal, [0.118 * S, 0.072 * S], { face: '-z', surfaceOffset: 0.0045 });

    // Rear Sliding Barista Supply Drawer (prismatic_slide along -Z)
    const drawerX = L.caseW * 0.24;
    const drawerY = L.plinthH + L.baseH - 0.16 * S;
    const drawerRecess = makeMesh('rear_drawer_housing', makeRecessedPanel(L.drawerW + 0.032 * S, L.drawerH + 0.032 * S, 0.044 * S, 0.016 * S, 0.034 * S, 0.005 * S, { face: '-z' }), matPlinth);
    drawerRecess.position.set(drawerX, drawerY, rearZ + 0.022 * S);
    animGroup.add(drawerRecess);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [drawerX, drawerY, rearZ + 0.016 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('barista_drawer_box', makeRecessedPanel(L.drawerW - 0.012 * S, L.drawerH - 0.014 * S, L.drawerD, 0.018 * S, L.drawerH * 0.74, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh('barista_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, -0.012 * S);
    const drawerPull = makeMesh('barista_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.6)), matMetal);
    drawerPull.position.set(0, 0, -0.030 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // 4. Marble Counter Deck & Chilled Display Bed
    const counterSlab = markNamedPart(makeMesh('marble_counter_deck', makeRoundedBox(L.caseW + 0.044 * S, L.counterThick, L.caseD + 0.044 * S, 0.016 * S, 2, smooth), matMarble));
    counterSlab.position.set(0, L.counterY - L.counterThick * 0.5, 0);
    const counterTrim = makeMesh('counter_brass_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.026 * S, 0.018 * S, L.caseD + 0.026 * S, 0.006 * S, 1, 2.6)), matMetal);
    counterTrim.position.set(0, L.counterY - L.counterThick - 0.009 * S, 0);
    animGroup.add(counterSlab, counterTrim);

    const chilledBedW = L.vitrineHalfW * 2 - 0.04 * S;
    const chilledBedD = (L.vitrineFrontBotZ - L.vitrineBackZ) - 0.06 * S;
    const chilledBedZ = (L.vitrineFrontBotZ + L.vitrineBackZ) * 0.5;
    const chilledBed = makeMesh('chilled_display_bed', makeRecessedPanel(chilledBedW, 0.026 * S, chilledBedD, 0.024 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' }), matTray);
    chilledBed.position.set(0, L.counterY + 0.010 * S, chilledBedZ);
    animGroup.add(chilledBed);

    // 5. Sloped Brass Vitrine Frame, Glass Enclosure & LED Header
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.vitrineHalfW;
        makeStrutBetween(`vitrine_post_front_${tag}`, [px, L.counterY, L.vitrineFrontBotZ], [px, L.totalH, L.vitrineFrontTopZ], L.rPost, matMetal, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween(`vitrine_post_rear_${tag}`, [px, L.counterY, L.vitrineBackZ], [px, L.totalH, L.vitrineBackZ], L.rPost, matMetal, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween(`vitrine_top_side_rail_${tag}`, [px, L.totalH, L.vitrineFrontTopZ], [px, L.totalH, L.vitrineBackZ], L.rPost * 0.92, matMetal, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween(`vitrine_bot_side_rail_${tag}`, [px, L.counterY + 0.010 * S, L.vitrineFrontBotZ], [px, L.counterY + 0.010 * S, L.vitrineBackZ], L.rPost * 0.88, matMetal, { parent: animGroup, embed: 0.012 * S });
    }
    makeStrutBetween('vitrine_top_front_rail', [-L.vitrineHalfW, L.totalH, L.vitrineFrontTopZ], [L.vitrineHalfW, L.totalH, L.vitrineFrontTopZ], L.rPost, matMetal, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('vitrine_top_rear_rail', [-L.vitrineHalfW, L.totalH, L.vitrineBackZ], [L.vitrineHalfW, L.totalH, L.vitrineBackZ], L.rPost, matMetal, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('vitrine_bot_front_rail', [-L.vitrineHalfW, L.counterY + 0.010 * S, L.vitrineFrontBotZ], [L.vitrineHalfW, L.counterY + 0.010 * S, L.vitrineFrontBotZ], L.rPost * 0.90, matMetal, { parent: animGroup, embed: 0.014 * S });

    // Front Sloped Glass Pane
    const frontSlopeLen = Math.hypot(L.frontSlopeInset, L.vitrineH);
    const frontSlopeAngle = Math.atan2(L.frontSlopeInset, L.vitrineH);
    const frontGlass = markNamedPart(makeMesh('vitrine_front_glass', makeRoundedBox(L.vitrineHalfW * 2 - 0.024 * S, frontSlopeLen - 0.020 * S, 0.012 * S, 0.003 * S, 1, 2.6), matGlass, false));
    frontGlass.position.set(0, L.counterY + L.vitrineH * 0.5, (L.vitrineFrontBotZ + L.vitrineFrontTopZ) * 0.5);
    frontGlass.rotation.x = -frontSlopeAngle;
    animGroup.add(frontGlass);

    // Side Trapezoidal Glass Cheeks
    const sideGlassPts = [
        [L.vitrineBackZ + 0.010 * S, L.counterY + 0.014 * S],
        [L.vitrineFrontBotZ - 0.010 * S, L.counterY + 0.014 * S],
        [L.vitrineFrontTopZ - 0.010 * S, L.totalH - 0.012 * S],
        [L.vitrineBackZ + 0.010 * S, L.totalH - 0.012 * S]
    ];
    const sideGlassGeo = makeBeveledExtrude(sideGlassPts, 0.012 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.006 * S });
    for (const sgn of [-1, 1]) {
        const sideGlass = makeMesh(`vitrine_side_glass_${sgn > 0 ? 'l' : 'r'}`, sideGlassGeo, matGlass, false);
        sideGlass.position.set(sgn * L.vitrineHalfW, 0, 0);
        animGroup.add(sideGlass);
    }
    sideGlassGeo.dispose();

    // Top Flat Glass Service Roof + Brass Gallery Rail
    const topGlassD = L.vitrineFrontTopZ - L.vitrineBackZ;
    const topGlassZ = (L.vitrineFrontTopZ + L.vitrineBackZ) * 0.5;
    const topGlass = markNamedPart(makeMesh('vitrine_top_glass', makeRoundedBox(L.vitrineHalfW * 2 - 0.012 * S, 0.014 * S, topGlassD - 0.012 * S, 0.004 * S, 1, 2.6), matGlass, false));
    topGlass.position.set(0, L.totalH, topGlassZ);
    animGroup.add(topGlass);

    // Warm Interior Showcase LED Strip under Top Front Header
    const ledHousing = makeMesh('vitrine_led_housing', makeRoundedBox(L.vitrineHalfW * 1.88, 0.018 * S, 0.026 * S, 0.005 * S, 1, 2.6), matMetal);
    ledHousing.position.set(0, L.totalH - 0.016 * S, L.vitrineFrontTopZ - 0.024 * S);
    const ledStrip = markNamedPart(makeMesh('vitrine_led_strip', makeRoundedBox(L.vitrineHalfW * 1.82, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.6), matGlow, false));
    ledStrip.position.set(0, L.totalH - 0.025 * S, L.vitrineFrontTopZ - 0.024 * S);
    animGroup.add(ledHousing, ledStrip);

    // 6. Interior Glass Shelves & Sculpted Pastries (Driven by shelfTiers: 1..3)
    const shelfCount = L.shelfTiers;
    const croissantGeo = makeTaperedTube(
        [[-0.056 * S, 0.008 * S, 0.018 * S], [-0.032 * S, 0.020 * S, -0.008 * S], [0, 0.026 * S, -0.016 * S], [0.032 * S, 0.020 * S, -0.008 * S], [0.056 * S, 0.008 * S, 0.018 * S]],
        [0.009 * S, 0.021 * S, 0.027 * S, 0.021 * S, 0.009 * S], 14, 8
    );
    const tartBaseGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.044 * S, 0.024 * S], [0.038 * S, 0.026 * S], [0, 0.022 * S]], 12);
    const tartTopGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0, amp: 0.06, seed: 11 });
    const standGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.048 * S, 0.014 * S], [0.016 * S, 0.022 * S], [0.018 * S, 0.058 * S], [0.115 * S, 0.064 * S], [0.118 * S, 0.074 * S], [0, 0.074 * S]], 16);
    const cakeGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.096 * S, 0.072 * S], [0.088 * S, 0.078 * S], [0, 0.078 * S]], 16);
    const icingGeo = makeLatheProfile([[0, 0.048 * S], [0.099 * S, 0.048 * S], [0.100 * S, 0.076 * S], [0.090 * S, 0.084 * S], [0, 0.084 * S]], 16);

    // Tier 0 (Chilled Bottom Deck): Hero Cake Stand on left + Croissant Tray on right
    const deckTopY = L.counterY + 0.015 * S;
    const cakeX = -L.vitrineHalfW * 0.44;
    const cakeStand = markNamedPart(makeMesh('pastry_cake_stand', standGeo, matCream));
    cakeStand.position.set(cakeX, deckTopY, chilledBedZ);
    const heroCake = makeMesh('pastry_hero_cake', cakeGeo, matPastry);
    heroCake.position.set(cakeX, deckTopY + 0.072 * S, chilledBedZ);
    const heroIcing = makeMesh('pastry_hero_icing', icingGeo, matFrosting);
    heroIcing.position.set(cakeX, deckTopY + 0.072 * S, chilledBedZ);
    animGroup.add(cakeStand, heroCake, heroIcing);

    for (let c = 0; c < 5; c++) {
        const ang = (c / 5) * Math.PI * 2;
        const rosette = makeMesh(`cake_rosette_${c + 1}`, makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.08, seed: 20 + c }), matCream);
        rosette.position.set(cakeX + Math.cos(ang) * 0.062 * S, deckTopY + 0.160 * S, chilledBedZ + Math.sin(ang) * 0.062 * S);
        animGroup.add(rosette);
    }

    const tray0W = Math.min(0.46 * S, L.vitrineHalfW * 0.84);
    const tray0D = Math.min(0.32 * S, chilledBedD * 0.72);
    const tray0X = L.vitrineHalfW * 0.36;
    const tray0 = makeMesh('pastry_tray_deck', makeRoundedBox(tray0W, 0.014 * S, tray0D, 0.004 * S, 1, 2.6), matTray);
    tray0.position.set(tray0X, deckTopY + 0.007 * S, chilledBedZ);
    animGroup.add(tray0);
    const croisCount = widthSpan >= 1.40 ? 3 : 2;
    for (let i = 0; i < croisCount; i++) {
        const cx = tray0X + ((i - (croisCount - 1) * 0.5) * (tray0W * 0.32));
        const cr = makeMesh(`pastry_croissant_deck_${i + 1}`, croissantGeo, matPastry);
        cr.position.set(cx, deckTopY + 0.022 * S, chilledBedZ + (i % 2 === 0 ? 0.02 * S : -0.02 * S));
        cr.rotation.y = (rand() - 0.5) * 0.14;
        animGroup.add(cr);
    }

    // Elevated Glass Shelves (1..3) tapered cleanly behind sloped front glass
    for (let t = 0; t < shelfCount; t++) {
        const frac = (t + 1) / (shelfCount + 1);
        const shelfY = L.counterY + L.vitrineH * (0.20 + frac * 0.62);
        const frontZAtY = L.vitrineFrontBotZ - L.frontSlopeInset * ((shelfY - L.counterY) / L.vitrineH) - 0.045 * S;
        const backZAtY = L.vitrineBackZ + 0.045 * S;
        const shelfD = Math.max(0.20 * S, frontZAtY - backZAtY);
        const shelfZ = (frontZAtY + backZAtY) * 0.5;
        const shelfW = L.vitrineHalfW * 2 - 0.048 * S;

        const shelfGlass = markNamedPart(makeMesh(`vitrine_shelf_${t + 1}`, makeRoundedBox(shelfW, 0.012 * S, shelfD, 0.003 * S, 1, 2.6), matGlass, false));
        shelfGlass.position.set(0, shelfY, shelfZ);
        const shelfLip = makeMesh(`vitrine_shelf_lip_${t + 1}`, makeRoundedBox(shelfW, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.6), matMetal);
        shelfLip.position.set(0, shelfY, frontZAtY - 0.006 * S);
        animGroup.add(shelfGlass, shelfLip);

        for (const sgn of [-1, 1]) {
            const bracket = makeMesh(`shelf_bracket_${t + 1}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.022 * S, shelfD * 0.84, 0.005 * S, 1, 2.6), matMetal);
            bracket.position.set(sgn * (L.vitrineHalfW - 0.018 * S), shelfY - 0.014 * S, shelfZ);
            animGroup.add(bracket);
        }

        // Populate each shelf with tarts, eclairs, or croissants
        const itemCount = Math.max(3, Math.min(5, Math.floor(shelfW / (0.24 * S))));
        for (let k = 0; k < itemCount; k++) {
            const ix = ((k - (itemCount - 1) * 0.5) * (shelfW * 0.76 / Math.max(1, itemCount - 1)));
            const iz = shelfZ + ((k % 2 === 0 ? 1 : -1) * 0.015 * S);
            if ((t + k) % 2 === 0) {
                const tart = makeMesh(`pastry_tart_s${t + 1}_${k + 1}`, tartBaseGeo, matPastry);
                tart.position.set(ix, shelfY + 0.006 * S, iz);
                const filling = makeMesh(`pastry_tart_top_s${t + 1}_${k + 1}`, tartTopGeo, k % 3 === 0 ? matChoc : matFrosting);
                filling.position.set(ix, shelfY + 0.030 * S, iz);
                animGroup.add(tart, filling);
            } else {
                const eclair = makeMesh(`pastry_eclair_s${t + 1}_${k + 1}`, makeRoundedBox(0.105 * S, 0.034 * S, 0.044 * S, 0.014 * S, 2, 2.2), matPastry);
                eclair.position.set(ix, shelfY + 0.023 * S, iz);
                eclair.rotation.y = (rand() - 0.5) * 0.16;
                const glaze = makeMesh(`pastry_glaze_s${t + 1}_${k + 1}`, makeRoundedBox(0.098 * S, 0.014 * S, 0.038 * S, 0.006 * S, 1, 2.4), t % 2 === 0 ? matChoc : matFrosting);
                glaze.position.set(ix, shelfY + 0.038 * S, iz);
                glaze.rotation.y = eclair.rotation.y;
                animGroup.add(eclair, glaze);
            }
        }
    }
    croissantGeo.dispose(); tartBaseGeo.dispose(); tartTopGeo.dispose();
    standGeo.dispose(); cakeGeo.dispose(); icingGeo.dispose();

    // 7. Rear Outward-Swinging Glass Service Doors (-Z face, swinging toward -Z)
    const doorHalfGap = 0.006 * S;
    const doorHingeX = L.vitrineHalfW - 0.014 * S;
    const doorW = doorHingeX - doorHalfGap;
    const doorH = L.vitrineH - 0.036 * S;
    const doorMidY = L.counterY + L.vitrineH * 0.5;
    const openRad = openAmount * (95 * Math.PI / 180);
    const hingeGeo = makeLatheProfile([[0, -0.022 * S], [0.010 * S, -0.022 * S], [0.010 * S, 0.022 * S], [0, 0.022 * S]], 8);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pivotName = `door_${side}_pivot`;
        const limitsY = side === 'l' ? [-105, 0] : [0, 105];
        const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * doorHingeX, doorMidY, L.vitrineBackZ], {
            role: 'service_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, side === 'l' ? -openRad : openRad, 0] });
        const leafCenterX = -sgn * doorW * 0.5;
        const stileW = 0.022 * S;
        const railH = 0.022 * S;
        const frameD = 0.018 * S;

        const stileOuter = makeMesh(`door_${side}_stile_outer`, makeRoundedBox(stileW, doorH, frameD, 0.004 * S, 1, 2.6), matMetal);
        stileOuter.position.set(-sgn * stileW * 0.5, 0, 0);
        const stileInner = makeMesh(`door_${side}_stile_inner`, makeRoundedBox(stileW, doorH, frameD, 0.004 * S, 1, 2.6), matMetal);
        stileInner.position.set(-sgn * (doorW - stileW * 0.5), 0, 0);
        const railTop = makeMesh(`door_${side}_rail_top`, makeRoundedBox(doorW - stileW * 1.8, railH, frameD, 0.004 * S, 1, 2.6), matMetal);
        railTop.position.set(leafCenterX, doorH * 0.5 - railH * 0.5, 0);
        const railBot = makeMesh(`door_${side}_rail_bot`, makeRoundedBox(doorW - stileW * 1.8, railH, frameD, 0.004 * S, 1, 2.6), matMetal);
        railBot.position.set(leafCenterX, -doorH * 0.5 + railH * 0.5, 0);
        const doorGlass = makeMesh(`door_${side}_glass`, makeRoundedBox(doorW - stileW * 1.9, doorH - railH * 1.9, 0.008 * S, 0.002 * S, 1, 2.6), matGlass, false);
        doorGlass.position.set(leafCenterX, 0, 0);
        const handleX = -sgn * (doorW - 0.036 * S);
        const handle = makeMesh(`door_${side}_handle`, makeRoundedBox(0.016 * S, 0.14 * S, 0.024 * S, 0.006 * S, 1, 2.6), matMetal);
        handle.position.set(handleX, 0, -0.020 * S);
        const hingeTop = makeMesh(`door_${side}_hinge_top`, hingeGeo, matMetal);
        hingeTop.position.set(0, doorH * 0.34, -0.006 * S);
        const hingeBot = makeMesh(`door_${side}_hinge_bot`, hingeGeo, matMetal);
        hingeBot.position.set(0, -doorH * 0.34, -0.006 * S);
        doorOff.add(stileOuter, stileInner, railTop, railBot, doorGlass, handle, hingeTop, hingeBot);
    }
    hingeGeo.dispose();

    // 8. Optional Top Menu Chalkboard Easel & Asymmetric Napkin/Tongs Caddy
    if (hasTopMenuBoard) {
        const menuGroup = makeGroup('top_menu_easel');
        const boardW = 0.30 * S;
        const boardH = 0.28 * S;
        const menuX = -L.vitrineHalfW * 0.52;
        const menuZ = topGlassZ - 0.02 * S;
        menuGroup.position.set(menuX, L.totalH + 0.007 * S, menuZ);
        menuGroup.rotation.y = 0.16;

        const boardFrame = markNamedPart(makeMesh('top_menu_frame', makeRoundedBox(boardW, boardH, 0.020 * S, 0.007 * S, 2, 2.5), matWood));
        boardFrame.position.set(0, boardH * 0.48, 0.02 * S);
        boardFrame.rotation.x = -0.22;
        menuGroup.add(boardFrame);
        mountSurfaceDecal('top_menu_decal', boardFrame, matMenuDecal, [boardW * 0.86, boardH * 0.86], { face: '+z', surfaceOffset: 0.0045 });

        makeStrutBetween('top_menu_prop_leg', [0, 0.004 * S, -0.09 * S], [0, boardH * 0.72, -0.01 * S], 0.009 * S, matMetal, { parent: menuGroup, embed: 0.010 * S });
        animGroup.add(menuGroup);

        // Right-side Napkin & Pastry Tongs Caddy (Hero Asymmetry)
        const caddyX = L.vitrineHalfW * 0.58;
        const caddyZ = topGlassZ + 0.02 * S;
        const caddyBox = markNamedPart(makeMesh('top_napkin_caddy', makeRecessedPanel(0.16 * S, 0.095 * S, 0.14 * S, 0.014 * S, 0.075 * S, 0.005 * S, { upAxis: '+y' }), matMetal));
        caddyBox.position.set(caddyX, L.totalH + 0.054 * S, caddyZ);
        caddyBox.rotation.y = -0.12;
        const napkins = makeMesh('top_napkin_stack', makeRoundedBox(0.12 * S, 0.068 * S, 0.10 * S, 0.008 * S, 1, 2.4), matCream);
        napkins.position.set(caddyX, L.totalH + 0.068 * S, caddyZ);
        napkins.rotation.y = -0.12;
        animGroup.add(caddyBox, napkins);
    }

    // 9. Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.counterY, L.vitrineBackZ - 0.02 * S], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.totalH + 0.007 * S, topGlassZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, 0, L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('shelf_slot_1', animGroup, [0, deckTopY + 0.015 * S, chilledBedZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_pastry_display_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}