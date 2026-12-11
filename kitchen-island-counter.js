// Asset: kitchen_island_counter | Pack: interior | OpenPoly3D V1.0 Recipe
// Ergonomic kitchen island with articulated shaker doors, sliding drawers, recessed prep sink & optional overhead pot rack.
export const meta = {
    id: 'kitchen_island_counter',
    name: 'Kitchen Island Counter',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['kitchen_counter', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['kitchen', 'island', 'counter', 'cabinet', 'furniture', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sage_butcherblock', options: ['sage_butcherblock', 'cream_marble', 'espresso_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.65, min: 1.35, max: 1.95, step: 0.15 },
        hasOverheadRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sage Butcherblock Island', values: { colorway: 'sage_butcherblock', accentColor: '', widthSpan: 1.65, hasOverheadRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cream Counter', values: { colorway: 'cream_marble', accentColor: '', widthSpan: 1.35, hasOverheadRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Chef Espresso Island', values: { colorway: 'espresso_brass', accentColor: '', widthSpan: 1.95, hasOverheadRack: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Warm Evening Bistro', values: { colorway: 'sage_butcherblock', accentColor: '#FF9E2C', widthSpan: 1.80, hasOverheadRack: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Top Marble Bar', values: { colorway: 'cream_marble', accentColor: '#00E5FF', widthSpan: 1.50, hasOverheadRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bar_stool_wooden', 'kitchen_wall_cabinet', 'copper_cookware_set', 'vintage_espresso_machine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sage_butcherblock', 'cream_marble', 'espresso_brass'], 'sage_butcherblock');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.35, 1.95, 1.65);
    const hasOverheadRack = options.hasOverheadRack !== undefined ? Boolean(options.hasOverheadRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasOverheadRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sage_butcherblock: {
            body: '#5B7A68', bodyDark: '#476152', top: '#B57B48', hardware: '#D4A24C',
            iron: '#2E333B', cloth: '#C93B4B', ceramic: '#FFF6E5', copper: '#C86D44', glow: '#FF9E2C'
        },
        cream_marble: {
            body: '#E8DFCF', bodyDark: '#D2C6B2', top: '#F2EFEA', hardware: '#B8C4D0',
            iron: '#3E4652', cloth: '#2F6FD6', ceramic: '#FFFDF7', copper: '#C97B56', glow: '#FFF0A8'
        },
        espresso_brass: {
            body: '#423128', bodyDark: '#30231C', top: '#8C5E36', hardware: '#D4A24C',
            iron: '#23272E', cloth: '#3B8C5A', ceramic: '#F6EDE0', copper: '#C4643B', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sage_butcherblock;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        islandW: widthSpan * S,
        counterH: 0.84 * S,
        topD: 0.88 * S,
        topThick: 0.062 * S,
        plinthH: 0.095 * S,
        cabW: (widthSpan - 0.08) * S,
        cabD: 0.62 * S,
        cabCenterZ: 0.09 * S,
        drawerH: 0.145 * S,
        drawerD: 0.48 * S,
        drawerStroke: 0.30 * S,
        doorBayH: 0.48 * S,
        rackH: 0.72 * S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const cabH = L.counterH - L.topThick - L.plinthH;
    const cabBotY = L.plinthH;
    const cabMidY = cabBotY + cabH * 0.5;
    const cabFrontZ = L.cabCenterZ + L.cabD * 0.5;
    const cabBackZ = L.cabCenterZ - L.cabD * 0.5;
    const drawerCenterY = L.counterH - L.topThick - L.drawerH * 0.5 - 0.025 * S;
    const doorBayCenterY = cabBotY + L.doorBayH * 0.5 + 0.015 * S;
    const bayW = L.cabW * 0.62;
    const halfBayW = bayW * 0.5;
    const doorW = halfBayW - 0.008 * S;
    const drawerW = halfBayW - 0.018 * S;

    const matBody = makeMat('mat_island_body', 'primary_surface', { color: pal.body, roughness: 0.46, metalness: 0.04, weathering: 'subtle' });
    const matBodyDark = makeMat('mat_island_trim', 'secondary_trim', { color: pal.bodyDark, roughness: 0.56, metalness: 0.04 });
    const matTop = makeMat('mat_counter_top', 'wood_natural', { color: pal.top, roughness: 0.64, metalness: 0.02, microKind: 'wood' });
    const matHardware = makeMat('mat_island_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_sink_steel', 'metal_hardware', { color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matIron = makeMat('mat_rack_iron', 'secondary_trim', { color: pal.iron, roughness: 0.48, metalness: 0.46, hdrMetalness: 0.78 });
    const matCeramic = makeMat('mat_ceramic_ware', 'secondary_trim', { color: pal.ceramic, roughness: 0.16, metalness: 0.05 });
    const matWoodProp = makeMat('mat_wood_utensil', 'wood_natural', { color: '#C8945C', roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matCloth = makeMat('mat_linen_towel', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matCopper = makeMat('mat_copper_pan', 'metal_hardware', { color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_island_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_artisan_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B241E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F6E6C2';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER', w * 0.5, h * 0.38, w - 44);
        ctx.font = 'bold 22px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('EST. 1924', w * 0.5, h * 0.70, w - 44);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sage_butcherblock;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_island_body) matByName.mat_island_body.color.set(p.body);
        if (matByName.mat_island_trim) matByName.mat_island_trim.color.set(p.bodyDark);
        if (matByName.mat_counter_top) matByName.mat_counter_top.color.set(p.top);
        if (matByName.mat_island_hardware) matByName.mat_island_hardware.color.set(p.hardware);
        if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
        if (matByName.mat_linen_towel) matByName.mat_linen_towel.color.set(p.cloth);
        if (matByName.mat_ceramic_ware) matByName.mat_ceramic_ware.color.set(p.ceramic);
        if (matByName.mat_copper_pan) matByName.mat_copper_pan.color.set(p.copper);
        if (matByName.mat_island_glow) {
            matByName.mat_island_glow.color.set(g);
            setDayEmissive(matByName.mat_island_glow, g, 0.22);
            setNightEmissive(matByName.mat_island_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('island_base_group');
    animGroup.add(baseGroup);

    // 1. Plinth base & corner bun feet
    const plinth = markNamedPart(makeMesh('island_plinth_base', makeRoundedBox(L.cabW - 0.05 * S, L.plinthH, L.cabD - 0.05 * S, 0.012 * S, 2, L.smooth), matBodyDark));
    plinth.position.set(0, L.plinthH * 0.5, L.cabCenterZ);
    baseGroup.add(plinth);

    const rFoot = 0.036 * S;
    const footGeo = makeLatheProfile([
        [0, 0], [rFoot * 0.72, 0], [rFoot, L.plinthH * 0.42], [rFoot * 0.85, L.plinthH * 0.88], [rFoot * 0.92, L.plinthH + 0.018 * S], [0, L.plinthH + 0.018 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`island_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBodyDark);
            foot.position.set(sx * (L.cabW * 0.5 - 0.055 * S), 0, L.cabCenterZ + sz * (L.cabD * 0.5 - 0.055 * S));
            baseGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 2. Main cabinet carcass with recessed central bay (+Z), rear wainscoting (-Z), and side cubby (-X)
    const cabBackCore = markNamedPart(makeMesh('island_carcass_core', makeRoundedBox(L.cabW, cabH, L.cabD - 0.24 * S, 0.014 * S, 2, L.smooth), matBody));
    cabBackCore.position.set(0, cabMidY, cabBackZ + (L.cabD - 0.24 * S) * 0.5);
    baseGroup.add(cabBackCore);

    const sidePierW = (L.cabW - bayW) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = makeMesh(`island_front_pier_${tag}`, makeRoundedBox(sidePierW, cabH, 0.26 * S, 0.012 * S, 2, L.smooth), matBody);
        pier.position.set(sgn * (halfBayW + sidePierW * 0.5), cabMidY, cabFrontZ - 0.13 * S);
        baseGroup.add(pier);

        const pilaster = makeMesh(`island_corner_pilaster_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, cabH + 0.01 * S, 0.042 * S, 0.008 * S, 2, 2.5)), matBodyDark);
        pilaster.position.set(sgn * (L.cabW * 0.5 - 0.026 * S), cabMidY, cabFrontZ + 0.004 * S);
        baseGroup.add(pilaster);
    }

    const cabRecessBay = markNamedPart(makeMesh('island_cabinet_cavity', makeRecessedPanel(bayW + 0.02 * S, L.doorBayH + 0.02 * S, 0.24 * S, 0.026 * S, 0.21 * S, 0.006 * S, { upAxis: '+z' }), matBodyDark));
    cabRecessBay.position.set(0, doorBayCenterY, cabFrontZ - 0.12 * S);
    baseGroup.add(cabRecessBay);

    const innerShelf = makeMesh('island_interior_shelf', makeRoundedBox(bayW - 0.04 * S, 0.022 * S, 0.20 * S, 0.005 * S, 1, 2.5), matWoodProp);
    innerShelf.position.set(0, doorBayCenterY - 0.02 * S, cabFrontZ - 0.12 * S);
    baseGroup.add(innerShelf);

    const bowlGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.088 * S, 0.052 * S], [0.078 * S, 0.056 * S], [0.048 * S, 0.014 * S], [0, 0.014 * S]], 14);
    for (let i = 0; i < 2; i++) {
        const stackBowl = makeMesh(`interior_ceramic_bowl_${i + 1}`, bowlGeo, matCeramic);
        stackBowl.position.set(-bayW * 0.20, doorBayCenterY - 0.008 * S + i * 0.036 * S, cabFrontZ - 0.11 * S);
        baseGroup.add(stackBowl);
    }
    const jarGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.10 * S], [0.036 * S, 0.13 * S], [0.042 * S, 0.15 * S], [0, 0.15 * S]], 12);
    const jarMesh = makeMesh('interior_spice_jar', jarGeo, matCeramic);
    jarMesh.position.set(bayW * 0.20, doorBayCenterY - 0.008 * S, cabFrontZ - 0.11 * S);
    baseGroup.add(jarMesh);
    bowlGeo.dispose();
    jarGeo.dispose();

    const drawerDivider = makeMesh('island_drawer_divider', makeRoundedBox(bayW + 0.02 * S, 0.026 * S, 0.24 * S, 0.006 * S, 1, 2.5), matBodyDark);
    drawerDivider.position.set(0, doorBayCenterY + L.doorBayH * 0.5 + 0.016 * S, cabFrontZ - 0.12 * S);
    baseGroup.add(drawerDivider);

    // 3. Rear (-Z) Breakfast-Bar Wainscoting, Corbels, Footrest Rail & Under-Bar Night Strip
    const rearPanelCount = 3;
    const rearPanelW = (L.cabW - 0.14 * S) / rearPanelCount - 0.025 * S;
    for (let i = 0; i < rearPanelCount; i++) {
        const px = -L.cabW * 0.5 + 0.08 * S + (i + 0.5) * ((L.cabW - 0.16 * S) / rearPanelCount);
        const wains = makeMesh(`rear_wainscot_panel_${i + 1}`, makeRecessedPanel(rearPanelW, cabH - 0.09 * S, 0.028 * S, 0.028 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' }), matBody);
        wains.position.set(px, cabMidY, cabBackZ - 0.010 * S);
        baseGroup.add(wains);
    }

    const overhangDepth = (L.topD * 0.5) + cabBackZ;
    for (const sx of [-1, 1]) {
        const cx = sx * (L.cabW * 0.5 - 0.12 * S);
        const corbel = makeMesh(`rear_corbel_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.15 * S, Math.max(0.14 * S, overhangDepth * 0.78), 0.012 * S, 2, 2.4)), matBodyDark);
        corbel.position.set(cx, L.counterH - L.topThick - 0.075 * S, cabBackZ - overhangDepth * 0.36);
        baseGroup.add(corbel);

        makeStrutBetween(`footrest_bracket_${sx > 0 ? 'l' : 'r'}`,
            [cx, 0.19 * S, cabBackZ + 0.015 * S],
            [cx, 0.19 * S, cabBackZ - 0.14 * S],
            0.014 * S, matHardware, { parent: baseGroup, embed: 0.012 * S });
    }
    makeStrutBetween('rear_footrest_rail',
        [-(L.cabW * 0.5 - 0.10 * S), 0.19 * S, cabBackZ - 0.14 * S],
        [(L.cabW * 0.5 - 0.10 * S), 0.19 * S, cabBackZ - 0.14 * S],
        0.016 * S, matHardware, { parent: baseGroup, embed: 0.010 * S });

    const underBarLed = makeMesh('rear_underbar_led', makeRoundedBox(L.cabW * 0.78, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5), matGlow, false);
    underBarLed.position.set(0, L.counterH - L.topThick - 0.008 * S, cabBackZ - 0.045 * S);
    baseGroup.add(underBarLed);

    // 4. Asymmetric Side Detailing: +X Brass Towel Bar & Brand Plaque; -X Recessed Cookbook Cubby
    const sideRightX = L.cabW * 0.5;
    makeStrutBetween('towel_bar_post_f', [sideRightX - 0.01 * S, L.counterH - L.topThick - 0.09 * S, L.cabCenterZ + 0.17 * S], [sideRightX + 0.075 * S, L.counterH - L.topThick - 0.09 * S, L.cabCenterZ + 0.17 * S], 0.011 * S, matHardware, { parent: baseGroup });
    makeStrutBetween('towel_bar_post_b', [sideRightX - 0.01 * S, L.counterH - L.topThick - 0.09 * S, L.cabCenterZ - 0.17 * S], [sideRightX + 0.075 * S, L.counterH - L.topThick - 0.09 * S, L.cabCenterZ - 0.17 * S], 0.011 * S, matHardware, { parent: baseGroup });
    makeStrutBetween('towel_bar_rod', [sideRightX + 0.075 * S, L.counterH - L.topThick - 0.09 * S, L.cabCenterZ - 0.19 * S], [sideRightX + 0.075 * S, L.counterH - L.topThick - 0.09 * S, L.cabCenterZ + 0.19 * S], 0.012 * S, matHardware, { parent: baseGroup });

    const towelMesh = makeMesh('hanging_kitchen_towel', makeRoundedBox(0.026 * S, 0.30 * S, 0.22 * S, 0.010 * S, 2, 2.3), matCloth);
    towelMesh.position.set(sideRightX + 0.078 * S, L.counterH - L.topThick - 0.23 * S, L.cabCenterZ + 0.02 * S);
    towelMesh.rotation.z = -0.04;
    baseGroup.add(towelMesh);

    const plaqueFrame = makeMesh('side_brand_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.078 * S, 0.155 * S, 0.005 * S, 1, 2.5)), matHardware);
    mountOnBounds(plaqueFrame, cabBackCore, '+x', 0.003 * S, [0, -cabH * 0.24, 0.08 * S], baseGroup);
    mountSurfaceDecal('artisan_crest_decal', plaqueFrame, matCrestDecal, [0.135 * S, 0.062 * S], { face: '+x', surfaceOffset: 0.0045 });

    const sideCubby = markNamedPart(makeMesh('side_cookbook_cubby', makeRecessedPanel(0.14 * S, cabH * 0.56, L.cabD * 0.68, 0.024 * S, 0.11 * S, 0.006 * S, { upAxis: '-x' }), matBodyDark));
    sideCubby.position.set(-L.cabW * 0.5 + 0.062 * S, cabMidY - 0.04 * S, L.cabCenterZ);
    baseGroup.add(sideCubby);

    const bookColors = [matCloth, matTop, matBody];
    for (let i = 0; i < 3; i++) {
        const book = makeMesh(`side_cookbook_${i + 1}`, makeRoundedBox(0.11 * S, (0.20 + i * 0.018) * S, 0.032 * S, 0.005 * S, 1, 2.4), bookColors[i]);
        book.position.set(-L.cabW * 0.5 + 0.045 * S, cabMidY - 0.12 * S, L.cabCenterZ - 0.08 * S + i * 0.046 * S);
        book.rotation.x = (i === 2 ? 0.16 : (rand() - 0.5) * 0.04);
        baseGroup.add(book);
    }

    // 5. Countertop Slab + Undermount Prep Sink + Gooseneck Faucet + Hero Prep Props
    const counterTop = markNamedPart(makeMesh('island_countertop', bakeConvexEdgeHighlight(makeRoundedBox(L.islandW, L.topThick, L.topD, 0.016 * S, 2, L.smooth)), matTop));
    counterTop.position.set(0, L.counterH - L.topThick * 0.5, 0);
    baseGroup.add(counterTop);

    const sinkX = -L.islandW * 0.24;
    const sinkZ = L.cabCenterZ + 0.02 * S;
    const sinkBasin = markNamedPart(makeMesh('island_prep_sink', makeRecessedPanel(0.42 * S, 0.11 * S, 0.34 * S, 0.026 * S, 0.088 * S, 0.007 * S, { upAxis: '+y' }), matSteel));
    sinkBasin.position.set(sinkX, L.counterH - 0.042 * S, sinkZ);
    baseGroup.add(sinkBasin);

    const faucetBase = makeMesh('faucet_escutcheon', makeRoundedBox(0.14 * S, 0.018 * S, 0.055 * S, 0.008 * S, 2, 2.5), matHardware);
    faucetBase.position.set(sinkX, L.counterH + 0.009 * S, sinkZ - 0.21 * S);
    baseGroup.add(faucetBase);

    const rFaucet = 0.013 * S;
    const faucetNeck = markNamedPart(makeMesh('faucet_gooseneck', makeTaperedTube([
        [sinkX, L.counterH + 0.01 * S, sinkZ - 0.21 * S],
        [sinkX, L.counterH + 0.21 * S, sinkZ - 0.20 * S],
        [sinkX, L.counterH + 0.26 * S, sinkZ - 0.12 * S],
        [sinkX, L.counterH + 0.21 * S, sinkZ - 0.05 * S],
        [sinkX, L.counterH + 0.16 * S, sinkZ - 0.045 * S]
    ], [rFaucet * 1.25, rFaucet, rFaucet, rFaucet * 0.92, rFaucet * 1.1], 14, 10), matHardware));
    baseGroup.add(faucetNeck);

    for (const hs of [-1, 1]) {
        const handlePost = makeMesh(`faucet_valve_${hs > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.036 * S, 0.024 * S, 0.008 * S, 1, 2.4), matHardware);
        handlePost.position.set(sinkX + hs * 0.052 * S, L.counterH + 0.028 * S, sinkZ - 0.21 * S);
        baseGroup.add(handlePost);
    }

    const boardX = L.islandW * 0.20;
    const boardZ = L.cabCenterZ + 0.06 * S;
    const cuttingBoard = markNamedPart(makeMesh('prep_cutting_board', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.026 * S, 0.26 * S, 0.009 * S, 2, 2.5)), matWoodProp));
    cuttingBoard.position.set(boardX, L.counterH + 0.013 * S, boardZ);
    cuttingBoard.rotation.y = -0.05;
    baseGroup.add(cuttingBoard);

    const crockX = L.islandW * 0.36;
    const crockZ = L.cabCenterZ - 0.14 * S;
    const crockGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.064 * S, 0.14 * S], [0.054 * S, 0.145 * S], [0.048 * S, 0.02 * S], [0, 0.02 * S]], 14);
    const crockMesh = markNamedPart(makeMesh('utensil_crock', crockGeo, matCeramic));
    crockMesh.position.set(crockX, L.counterH - 0.004 * S, crockZ);
    baseGroup.add(crockMesh);
    crockGeo.dispose();

    makeStrutBetween('wooden_spoon_handle', [crockX - 0.012 * S, L.counterH + 0.03 * S, crockZ], [crockX - 0.038 * S, L.counterH + 0.25 * S, crockZ + 0.02 * S], 0.008 * S, matWoodProp, { parent: baseGroup });
    const spoonHead = makeMesh('wooden_spoon_head', makeRoundedBox(0.038 * S, 0.058 * S, 0.014 * S, 0.007 * S, 2, 2.2), matWoodProp);
    spoonHead.position.set(crockX - 0.042 * S, L.counterH + 0.265 * S, crockZ + 0.024 * S);
    spoonHead.rotation.set(0.12, 0.3, 0.18);
    baseGroup.add(spoonHead);

    makeStrutBetween('brass_ladle_handle', [crockX + 0.016 * S, L.counterH + 0.03 * S, crockZ - 0.01 * S], [crockX + 0.046 * S, L.counterH + 0.23 * S, crockZ - 0.025 * S], 0.007 * S, matHardware, { parent: baseGroup });

    // 6. Articulated Prismatic Drawers (Left & Right) + Hinged Shaker Cabinet Doors (Left & Right)
    let drawerLOff = null;
    let drawerROff = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const dx = sgn * (halfBayW * 0.5);
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [dx, drawerCenterY, cabFrontZ], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${tag}_offset`, { pos: [0, 0, openAmount * L.drawerStroke] });
        if (sgn > 0) drawerLOff = dOff; else drawerROff = dOff;

        const dBox = makeMesh(`drawer_box_${tag}`, makeRecessedPanel(drawerW - 0.016 * S, L.drawerH - 0.022 * S, L.drawerD, 0.016 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }), matWoodProp);
        dBox.position.set(0, 0, -L.drawerD * 0.5);
        const dFront = makeMesh(`drawer_front_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(drawerW, L.drawerH, 0.024 * S, 0.007 * S, 2, 2.5)), matBody);
        dFront.position.set(0, 0, 0.008 * S);
        const dPull = makeMesh(`drawer_pull_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.026 * S, 0.007 * S, 2, 2.5)), matHardware);
        dPull.position.set(0, 0.005 * S, 0.026 * S);
        dOff.add(dBox, dFront, dPull);

        const hingeX = sgn * halfBayW;
        const doorLimits = sgn > 0 ? { y: [0, 105] } : { y: [-105, 0] };
        const doorPreviewRad = sgn * openAmount * 1.38;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, doorBayCenterY, cabFrontZ + 0.008 * S], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: doorLimits, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, doorPreviewRad, 0] });

        const doorLeaf = markNamedPart(makeMesh(`cabinet_door_${tag}`, makeRecessedPanel(doorW, L.doorBayH, 0.026 * S, 0.042 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }), matBody));
        doorLeaf.position.set(-sgn * doorW * 0.5, 0, 0.008 * S);
        const doorKnob = makeMesh(`cabinet_knob_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.088 * S, 0.026 * S, 0.007 * S, 2, 2.5)), matHardware);
        doorKnob.position.set(-sgn * (doorW - 0.042 * S), L.doorBayH * 0.24, 0.026 * S);
        doorOff.add(doorLeaf, doorKnob);
    }

    // 7. Optional Overhead Wrought-Iron Pot Rack, Hanging Copper Cookware & Warm Pendant Lamps
    let rackGroup = null;
    if (hasOverheadRack) {
        rackGroup = makeGroup('overhead_pot_rack_group');
        animGroup.add(rackGroup);

        const rackPostX = L.islandW * 0.42;
        const rackTopY = L.counterH + L.rackH;
        const rackBarZ = L.cabCenterZ - 0.04 * S;

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const flange = makeMesh(`rack_flange_${tag}`, makeRoundedBox(0.075 * S, 0.024 * S, 0.075 * S, 0.008 * S, 2, 2.5), matIron);
            flange.position.set(sx * rackPostX, L.counterH + 0.012 * S, rackBarZ);
            rackGroup.add(flange);

            makeStrutBetween(`rack_post_${tag}`, [sx * rackPostX, L.counterH - 0.015 * S, rackBarZ], [sx * rackPostX, rackTopY, rackBarZ], 0.016 * S, matIron, { parent: rackGroup, embed: 0.012 * S });
        }

        const rackFrame = markNamedPart(makeMesh('overhead_rack_frame', makeRecessedPanel(rackPostX * 2 + 0.08 * S, 0.042 * S, 0.32 * S, 0.032 * S, 0.036 * S, 0.006 * S, { upAxis: '+y' }), matIron));
        rackFrame.position.set(0, rackTopY, rackBarZ);
        rackGroup.add(rackFrame);

        for (const barZOff of [-0.07 * S, 0.07 * S]) {
            makeStrutBetween(`rack_crossbar_${barZOff > 0 ? 'f' : 'b'}`, [-rackPostX, rackTopY - 0.01 * S, rackBarZ + barZOff], [rackPostX, rackTopY - 0.01 * S, rackBarZ + barZOff], 0.009 * S, matHardware, { parent: rackGroup });
        }

        const rPan = 0.095 * S;
        const skilletGeo = makeLatheProfile([[0, 0], [rPan * 0.86, 0], [rPan, 0.036 * S], [rPan * 0.90, 0.038 * S], [rPan * 0.78, 0.012 * S], [0, 0.012 * S]], 14);
        const skillet = markNamedPart(makeMesh('hanging_copper_skillet', skilletGeo, matCopper));
        skillet.position.set(-0.26 * S, rackTopY - 0.24 * S, rackBarZ + 0.07 * S);
        skillet.rotation.set(Math.PI * 0.5, 0.14, 0);
        rackGroup.add(skillet);
        makeStrutBetween('skillet_handle', [-0.26 * S, rackTopY - 0.15 * S, rackBarZ + 0.07 * S], [-0.26 * S, rackTopY - 0.01 * S, rackBarZ + 0.07 * S], 0.009 * S, matHardware, { parent: rackGroup });
        skilletGeo.dispose();

        const potGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.078 * S, 0.095 * S], [0.068 * S, 0.098 * S], [0.062 * S, 0.014 * S], [0, 0.014 * S]], 14);
        const potMesh = markNamedPart(makeMesh('hanging_copper_saucepan', potGeo, matCopper));
        potMesh.position.set(0.24 * S, rackTopY - 0.25 * S, rackBarZ - 0.07 * S);
        potMesh.rotation.set(Math.PI * 0.44, -0.18, 0);
        rackGroup.add(potMesh);
        makeStrutBetween('saucepan_handle', [0.24 * S, rackTopY - 0.17 * S, rackBarZ - 0.07 * S], [0.24 * S, rackTopY - 0.01 * S, rackBarZ - 0.07 * S], 0.009 * S, matHardware, { parent: rackGroup });
        potGeo.dispose();

        const shadeGeo = makeLatheProfile([[0.022 * S, 0.088 * S], [0.084 * S, 0.004 * S], [0.076 * S, 0], [0.018 * S, 0.080 * S]], 14);
        const rBulb = 0.026 * S;
        for (const lx of [-L.islandW * 0.22, L.islandW * 0.22]) {
            const tag = lx > 0 ? 'l' : 'r';
            makeStrutBetween(`pendant_stem_${tag}`, [lx, rackTopY - 0.01 * S, rackBarZ], [lx, rackTopY - 0.12 * S, rackBarZ], 0.008 * S, matHardware, { parent: rackGroup });
            const shade = makeMesh(`pendant_shade_${tag}`, shadeGeo, matIron);
            shade.position.set(lx, rackTopY - 0.20 * S, rackBarZ);
            const bulb = makeMesh(`pendant_bulb_${tag}`, new THREE.SphereGeometry(rBulb, 10, 8), matGlow, false);
            bulb.position.set(lx, rackTopY - 0.175 * S, rackBarZ);
            rackGroup.add(shade, bulb);
        }
        shadeGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.counterH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, doorBayCenterY, cabFrontZ - 0.11 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', drawerLOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', drawerROff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(baseGroup, { name: 'col_island_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (rackGroup) {
        addAutoCollider(rackGroup, { name: 'col_island_rack', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}