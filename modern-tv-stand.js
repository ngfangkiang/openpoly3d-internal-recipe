// Asset: modern_tv_stand | Pack: interior | OpenPoly3D V1.0 Recipe
// Mid-century modern media TV stand with fluted hinged side cabinets, sliding center drawer, and optional media gear.

export const meta = {
    id: 'modern_tv_stand',
    name: 'Modern Media TV Stand',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['media_console', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['tv_stand', 'media_console', 'furniture', 'living_room', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'midnight_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.55, min: 1.20, max: 1.85, step: 0.05 },
        hasMediaGear: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Mid-Century Stand', values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 1.55, hasMediaGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Console', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 1.20, hasMediaGear: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Media Credenza', values: { colorway: 'midnight_slate', accentColor: '', widthSpan: 1.85, hasMediaGear: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Cinema Bias Night Mode', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', widthSpan: 1.60, hasMediaGear: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Bare Console', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', widthSpan: 1.45, hasMediaGear: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['living_room_sofa', 'modern_coffee_table', 'floor_reading_lamp', 'wall_bookshelf_unit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'midnight_slate'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.85, 1.55);
    const hasMediaGear = options.hasMediaGear !== undefined ? Boolean(options.hasMediaGear) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasMediaGear, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: { wood: '#8B5A33', woodDark: '#5F3B1F', brass: '#D4A24C', frame: '#2E343E', fabric: '#3B454C', bookA: '#C93B4B', bookB: '#2F6FD6', ceramic: '#EAE0D2', glow: '#FF9E2C' },
        nordic_oak: { wood: '#D6B68B', woodDark: '#B38C5C', brass: '#B8C4D0', frame: '#454D5A', fabric: '#5A6772', bookA: '#3B8C5A', bookB: '#D4A24C', ceramic: '#FFF6E5', glow: '#FFF2A6' },
        midnight_slate: { wood: '#3E4652', woodDark: '#272D36', brass: '#C6D1DC', frame: '#1E222A', fabric: '#2B303A', bookA: '#C93B4B', bookB: '#00A8C6', ceramic: '#CFD8E2', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const standW = widthSpan * S;
    const standD = 0.48 * S;
    const legH = 0.155 * S;
    const plinthH = 0.036 * S;
    const bodyH = 0.325 * S;
    const topThick = 0.048 * S;
    const standH = legH + plinthH + bodyH + topThick;
    const bodyD = standD - 0.04 * S;
    const bodyBotY = legH + plinthH;
    const bodyCenterY = bodyBotY + bodyH * 0.5;
    const sidePad = 0.032 * S;
    const innerSpanW = standW - sidePad * 2;
    const centerBayW = innerSpanW * 0.38;
    const sideBayW = (innerSpanW - centerBayW - 0.016 * S) * 0.5;
    const sideBayX = centerBayW * 0.5 + 0.008 * S + sideBayW * 0.5;
    const doorW = sideBayW - 0.010 * S;
    const doorH = bodyH - 0.016 * S;
    const doorHingeX = sideBayX + doorW * 0.5;
    const drawerW = centerBayW - 0.046 * S;
    const drawerH = bodyH * 0.42;
    const drawerD = bodyD - 0.065 * S;
    const drawerY = bodyBotY + drawerH * 0.5 + 0.020 * S;
    const drawerStroke = 0.26 * S;
    const smooth = roleProfile.smoothness || 2.45;

    const L = strictLayout({
        S, standW, standD, standH, legH, plinthH, bodyH, topThick,
        bodyD, bodyBotY, bodyCenterY, sidePad, innerSpanW,
        centerBayW, sideBayW, sideBayX, doorW, doorH, doorHingeX,
        drawerW, drawerH, drawerD, drawerY, drawerStroke, smooth, hasMediaGear
    });

    const matWood = makeMat('mat_tvs_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matWoodDark = makeMat('mat_tvs_wood_dark', 'primary_surface', { color: pal.woodDark, roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matBrass = makeMat('mat_tvs_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matFrame = makeMat('mat_tvs_frame', 'metal_hardware', { color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matFabric = makeMat('mat_tvs_fabric', 'cloth_accent', { color: pal.fabric, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matCeramic = makeMat('mat_tvs_ceramic', 'secondary_trim', { color: pal.ceramic, roughness: 0.42, metalness: 0.04 });
    const matBookA = makeMat('mat_tvs_book_a', 'cloth_accent', { color: pal.bookA, roughness: 0.76, metalness: 0.02 });
    const matBookB = makeMat('mat_tvs_book_b', 'cloth_accent', { color: pal.bookB, roughness: 0.76, metalness: 0.02 });
    const matGlass = makeMat('mat_tvs_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_tvs_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matOled = makeCanvasDecal('mat_tvs_oled', (ctx, w, h) => {
        ctx.fillStyle = '#0D131A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3A4C';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('HDMI 1 · 4K HDR', 24, 54, w * 0.62);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 30px monospace';
        ctx.fillText('VOL 42', w - 150, 54, 130);
        for (let i = 0; i < 16; i++) {
            const bh = 14 + ((i * 19) % 34);
            ctx.fillStyle = i < 11 ? '#00E5FF' : '#FF9E2C';
            ctx.fillRect(24 + i * 28, h - 18 - bh, 18, bh);
        }
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.14, metalness: 0.05,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.45,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tvs_wood) matByName.mat_tvs_wood.color.set(p.wood);
        if (matByName.mat_tvs_wood_dark) matByName.mat_tvs_wood_dark.color.set(p.woodDark);
        if (matByName.mat_tvs_brass) matByName.mat_tvs_brass.color.set(p.brass);
        if (matByName.mat_tvs_frame) matByName.mat_tvs_frame.color.set(p.frame);
        if (matByName.mat_tvs_fabric) matByName.mat_tvs_fabric.color.set(p.fabric);
        if (matByName.mat_tvs_ceramic) matByName.mat_tvs_ceramic.color.set(p.ceramic);
        if (matByName.mat_tvs_book_a) matByName.mat_tvs_book_a.color.set(p.bookA);
        if (matByName.mat_tvs_book_b) matByName.mat_tvs_book_b.color.set(p.bookB);
        if (matByName.mat_tvs_glow) {
            matByName.mat_tvs_glow.color.set(g);
            setDayEmissive(matByName.mat_tvs_glow, g, 0.22);
            setNightEmissive(matByName.mat_tvs_glow, g, 1.45);
        }
    });

    // Primary Massing: Top slab, continuous bottom plinth, outer side panels
    const topSlab = markNamedPart(makeMesh('tvs_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.topThick, L.standD, 0.016 * S, 2, L.smooth)), matWood));
    topSlab.position.set(0, L.standH - L.topThick * 0.5, 0);
    const plinthSlab = markNamedPart(makeMesh('tvs_bottom_plinth', makeRoundedBox(L.standW - 0.03 * S, L.plinthH, L.standD - 0.025 * S, 0.010 * S, 2, L.smooth), matWoodDark));
    plinthSlab.position.set(0, L.legH + L.plinthH * 0.5, 0);
    animGroup.add(topSlab, plinthSlab);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = markNamedPart(makeMesh(`tvs_side_panel_${tag}`, makeRoundedBox(0.028 * S, L.bodyH - 0.004 * S, L.bodyD + 0.008 * S, 0.008 * S, 2, L.smooth), matWood));
        sidePanel.position.set(sgn * (L.standW * 0.5 - 0.020 * S), L.bodyCenterY, 0);
        animGroup.add(sidePanel);
    }

    // Turned mid-century legs + brass ferrules + stretchers + center support leg anchored to plinth
    const legGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.018 * S, 0.04 * S], [0.026 * S, L.legH + 0.014 * S], [0, L.legH + 0.014 * S]], 10);
    const ferruleGeo = makeLatheProfile([[0, 0], [0.017 * S, 0], [0.020 * S, 0.046 * S], [0, 0.046 * S]], 10);
    const legX = L.standW * 0.5 - 0.11 * S;
    const legZ = L.standD * 0.5 - 0.08 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`tvs_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(sx * legX, 0, sz * legZ);
            const fer = makeMesh(`tvs_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * legX, 0, sz * legZ);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(`tvs_stretcher_side_${sx > 0 ? 'l' : 'r'}`, [sx * legX, 0.075 * S, -legZ], [sx * legX, 0.075 * S, legZ], 0.012 * S, matFrame, { parent: animGroup, embed: 0.014 * S });
    }
    makeStrutBetween('tvs_stretcher_rear', [-legX, 0.075 * S, -legZ], [legX, 0.075 * S, -legZ], 0.013 * S, matFrame, { parent: animGroup, embed: 0.014 * S });
    const centerLeg = markNamedPart(makeMesh('tvs_leg_center', legGeo, matWoodDark));
    centerLeg.position.set(0, 0, 0);
    const centerFer = makeMesh('tvs_ferrule_center', ferruleGeo, matBrass);
    centerFer.position.set(0, 0, 0);
    animGroup.add(centerLeg, centerFer);
    legGeo.dispose();
    ferruleGeo.dispose();

    // True Recessed Interior Carcass Bays (Left, Right, Center)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bay = markNamedPart(makeMesh(`tvs_bay_${tag}`, makeRecessedPanel(L.sideBayW, L.bodyH, L.bodyD, 0.022 * S, L.bodyD - 0.036 * S, 0.005 * S, { upAxis: '+z' }), matWoodDark));
        bay.position.set(sgn * L.sideBayX, L.bodyCenterY, 0);
        const shelf = makeMesh(`tvs_interior_shelf_${tag}`, makeRoundedBox(L.sideBayW - 0.052 * S, 0.018 * S, L.bodyD - 0.068 * S, 0.004 * S, 1, 2.5), matWood);
        shelf.position.set(sgn * L.sideBayX, L.bodyCenterY, -0.012 * S);
        animGroup.add(bay, shelf);
    }

    const centerBay = markNamedPart(makeMesh('tvs_bay_center', makeRecessedPanel(L.centerBayW, L.bodyH, L.bodyD, 0.022 * S, L.bodyD - 0.036 * S, 0.005 * S, { upAxis: '+z' }), matWoodDark));
    centerBay.position.set(0, L.bodyCenterY, 0);
    const glassShelfY = L.bodyCenterY + 0.014 * S;
    const glassShelf = markNamedPart(makeMesh('tvs_center_glass_shelf', makeRoundedBox(L.centerBayW - 0.050 * S, 0.012 * S, L.bodyD - 0.066 * S, 0.003 * S, 1, 2.5), matGlass, false));
    glassShelf.position.set(0, glassShelfY, -0.010 * S);
    animGroup.add(centerBay, glassShelf);

    // Articulated Outward-Swinging Fluted Side Doors (+X = L swings +Y; -X = R swings -Y)
    const maxDoorOpenRad = 1.48;
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * L.doorHingeX, L.bodyCenterY, L.bodyD * 0.5 + 0.008 * S], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [0, 105] : [-105, 0] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(pivot, `door_${tag}_open_offset`, { rot: [0, sgn * openAmount * maxDoorOpenRad, 0] });
        const panelX = -sgn * L.doorW * 0.5;
        const doorPanel = markNamedPart(makeMesh(`tvs_door_${tag}_panel`, bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, 0.022 * S, 0.007 * S, 2, L.smooth)), matWood));
        doorPanel.position.set(panelX, 0, 0.011 * S);
        doorOff.add(doorPanel);

        const slatCount = 5;
        const slatSpan = L.doorW - 0.075 * S;
        const slatGeo = makeRoundedBox(0.016 * S, L.doorH - 0.036 * S, 0.010 * S, 0.004 * S, 1, 2.4);
        for (let i = 0; i < slatCount; i++) {
            const frac = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
            const slat = makeMesh(`tvs_door_${tag}_slat_${i}`, slatGeo, matWoodDark);
            slat.position.set(panelX + frac * slatSpan, 0, 0.024 * S);
            doorOff.add(slat);
        }
        slatGeo.dispose();

        const pull = makeMesh(`tvs_door_${tag}_pull`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.095 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matBrass);
        pull.position.set(-sgn * (L.doorW - 0.032 * S), 0.02 * S, 0.032 * S);
        doorOff.add(pull);

        for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
            const hinge = makeMesh(`tvs_hinge_${tag}_${hy > 0 ? 'top' : 'bot'}`, new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.034 * S, 8), matBrass);
            hinge.position.set(0, hy, 0.006 * S);
            doorOff.add(hinge);
        }
    }

    // Articulated Center Sliding Media Drawer (prismatic_slide + upAxis '+y' recessed box)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_center_pivot', animGroup, [0, L.drawerY, L.bodyD * 0.5 - 0.006 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_center_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('tvs_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWoodDark));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = markNamedPart(makeMesh('tvs_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.centerBayW - 0.012 * S, L.drawerH + 0.014 * S, 0.022 * S, 0.007 * S, 2, L.smooth)), matWood));
    drawerFront.position.set(0, 0, 0.014 * S);
    const drawerPull = makeMesh('tvs_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0.006 * S, 0.034 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // Back 3/4 Detailing: Recessed rear service panel, cable grommets, ventilation louvers & cable tray
    const rearPanel = markNamedPart(makeMesh('tvs_rear_service_panel', makeRecessedPanel(L.standW - 0.09 * S, L.bodyH - 0.016 * S, 0.024 * S, 0.028 * S, 0.012 * S, 0.005 * S), matWoodDark));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.bodyCenterY, -L.bodyD * 0.5 - 0.010 * S);
    animGroup.add(rearPanel);

    const grommetGeo = makeLatheProfile([[0.018 * S, 0], [0.028 * S, 0], [0.028 * S, 0.014 * S], [0.018 * S, 0.014 * S], [0.018 * S, 0]], 12);
    for (const sgn of [-1, 1]) {
        const grom = makeMesh(`tvs_rear_grommet_${sgn > 0 ? 'l' : 'r'}`, grommetGeo, matBrass);
        grom.rotation.x = -Math.PI * 0.5;
        grom.position.set(sgn * (L.centerBayW * 0.30), L.bodyCenterY + 0.065 * S, -L.bodyD * 0.5 - 0.014 * S);
        animGroup.add(grom);
    }
    grommetGeo.dispose();

    const louverGeo = makeRoundedBox(L.centerBayW * 0.62, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`tvs_rear_louver_${i}`, louverGeo, matFrame);
        louver.position.set(0, L.bodyCenterY - 0.015 * S - i * 0.026 * S, -L.bodyD * 0.5 - 0.022 * S);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const cableTray = markNamedPart(makeMesh('tvs_rear_cable_tray', makeRecessedPanel(L.standW * 0.52, 0.062 * S, 0.072 * S, 0.010 * S, 0.048 * S, 0.004 * S, { upAxis: '+y' }), matFrame));
    cableTray.position.set(0, L.legH + 0.008 * S, -L.bodyD * 0.5 + 0.022 * S);
    animGroup.add(cableTray);

    // Optional Media Gear & Asymmetric Lifestyle Props (Structure Knob)
    if (L.hasMediaGear) {
        const sbW = Math.min(L.standW * 0.54, 0.86 * S);
        const sbBody = markNamedPart(makeMesh('tvs_soundbar_body', bakeConvexEdgeHighlight(makeRoundedBox(sbW, 0.062 * S, 0.095 * S, 0.018 * S, 2, 2.5)), matFrame));
        sbBody.position.set(0, L.standH + 0.031 * S, L.standD * 0.5 - 0.095 * S);
        const sbGrille = makeMesh('tvs_soundbar_grille', makeRoundedBox(sbW - 0.048 * S, 0.046 * S, 0.014 * S, 0.005 * S, 1, 2.5), matFabric);
        sbGrille.position.set(0, L.standH + 0.031 * S, L.standD * 0.5 - 0.046 * S);
        const sbLed = makeMesh('tvs_soundbar_led', makeRoundedBox(0.036 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4), matGlow, false);
        sbLed.position.set(sbW * 0.38, L.standH + 0.046 * S, L.standD * 0.5 - 0.044 * S);
        animGroup.add(sbBody, sbGrille, sbLed);

        const rxW = L.centerBayW - 0.11 * S;
        const rxH = 0.064 * S;
        const rxD = L.bodyD - 0.14 * S;
        const rxBox = markNamedPart(makeMesh('tvs_media_receiver', bakeConvexEdgeHighlight(makeRoundedBox(rxW, rxH, rxD, 0.010 * S, 2, 2.5)), matFrame));
        rxBox.position.set(0, glassShelfY + 0.006 * S + rxH * 0.5, -0.016 * S);
        animGroup.add(rxBox);
        mountSurfaceDecal('tvs_receiver_oled_decal', rxBox, matOled, [rxW * 0.72, rxH * 0.56], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const bookBot = makeMesh('tvs_art_book_bot', makeRoundedBox(0.21 * S, 0.026 * S, 0.16 * S, 0.005 * S, 1, 2.5), matBookA);
        bookBot.position.set(L.standW * 0.36, L.standH + 0.013 * S, 0.015 * S);
        bookBot.rotation.y = -0.06;
        const bookTop = makeMesh('tvs_art_book_top', makeRoundedBox(0.18 * S, 0.022 * S, 0.14 * S, 0.005 * S, 1, 2.5), matBookB);
        bookTop.position.set(L.standW * 0.355, L.standH + 0.037 * S, 0.018 * S);
        bookTop.rotation.y = 0.08;
        const vaseGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.046 * S, 0.038 * S], [0.040 * S, 0.082 * S], [0.028 * S, 0.105 * S], [0, 0.105 * S]], 12);
        const vase = makeMesh('tvs_ceramic_vessel', vaseGeo, matCeramic);
        vase.position.set(-L.standW * 0.37, L.standH, -0.04 * S);
        animGroup.add(bookBot, bookTop, vase);
        vaseGeo.dispose();

        const biasBar = markNamedPart(makeMesh('tvs_rear_bias_led', makeRoundedBox(L.standW * 0.76, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.5), matGlow, false));
        biasBar.position.set(0, L.standH - L.topThick * 0.5, -L.standD * 0.5 - 0.006 * S);
        animGroup.add(biasBar);
    }

    // Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.standH, -0.03 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.standH, -0.03 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [0, glassShelfY + 0.006 * S, -0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_tv_stand_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}