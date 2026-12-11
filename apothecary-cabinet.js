// Asset: apothecary_cabinet | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (hinge_mechanism) · Cozy Artisan Apothecary Cabinet
// Articulated prismatic-slide herb drawers, outward-swinging lower doors, optional bottle hutch & brass lantern

export const meta = {
    id: 'apothecary_cabinet',
    name: 'Apothecary Cabinet',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_drawer', 'openable_door', 'surface_placement'],
    sceneTags: ['apothecary', 'cabinet', 'furniture', 'herbalist', 'wood', 'drawers', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'aged_mahogany', 'sage_herbalist'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.16, min: 0.96, max: 1.36, step: 0.10 },
        hasUpperHutch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Apothecary', values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 1.16, hasUpperHutch: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Herb Chest', values: { colorway: 'sage_herbalist', accentColor: '', widthSpan: 0.96, hasUpperHutch: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Dispensary', values: { colorway: 'aged_mahogany', accentColor: '', widthSpan: 1.36, hasUpperHutch: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Alchemy', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', widthSpan: 1.16, hasUpperHutch: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Countertop Apothecary', values: { colorway: 'aged_mahogany', accentColor: '#00E5FF', widthSpan: 1.26, hasUpperHutch: false, openAmount: 0.3, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['herbalist_worktable', 'alchemist_potion_rack', 'apothecary_mortar_set', 'victorian_medicine_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'aged_mahogany', 'sage_herbalist'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.96, 1.36, 1.16);
    const hasUpperHutch = options.hasUpperHutch !== undefined ? Boolean(options.hasUpperHutch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasUpperHutch, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: { wood: '#7D4F2D', darkWood: '#4E2F1A', brass: '#D4A24C', iron: '#3A414A', stone: '#9AA0A6', herb: '#4F7A44', potionA: '#2D8A68', potionB: '#B83A4B', glow: '#FF9E2C' },
        aged_mahogany: { wood: '#6B2F27', darkWood: '#3F1A16', brass: '#DCAD56', iron: '#30343B', stone: '#A69D93', herb: '#5A783F', potionA: '#2E6FD6', potionB: '#D48A2C', glow: '#FFB347' },
        sage_herbalist: { wood: '#5B6E59', darkWood: '#3B4A3A', brass: '#CFA052', iron: '#3E454C', stone: '#B6B0A4', herb: '#6C8F4E', potionA: '#3A8F7C', potionB: '#9E4B78', glow: '#FFF09E' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
    const L = strictLayout({
        S,
        cabW: widthSpan * S,
        cabD: 0.54 * S,
        footH: 0.085 * S,
        plinthH: 0.065 * S,
        baseCabH: 0.80 * S,
        counterThick: 0.048 * S,
        topOverhang: 0.028 * S,
        wallThick: 0.032 * S,
        lowerBayH: 0.39 * S,
        midRailH: 0.032 * S,
        drawerBayH: 0.34 * S,
        drawerStroke: 0.26 * S,
        drawerD: 0.42 * S,
        hutchD: 0.26 * S,
        hutchH: 0.82 * S,
        corniceH: 0.068 * S
    });

    const baseBottomY = L.footH + L.plinthH;
    const counterY = baseBottomY + L.baseCabH;
    const counterTopY = counterY + L.counterThick;
    const lowerBayY = baseBottomY + L.lowerBayH * 0.5 + 0.014 * S;
    const drawerBayY = baseBottomY + L.lowerBayH + L.midRailH + L.drawerBayH * 0.5 + 0.012 * S;
    const innerCabW = L.cabW - L.wallThick * 2;
    const drawerCols = 3;
    const drawerRows = 2;
    const drawerGap = 0.012 * S;
    const drawerW = (innerCabW - drawerGap * (drawerCols + 1)) / drawerCols;
    const drawerH = (L.drawerBayH - drawerGap * (drawerRows + 1)) / drawerRows;

    const matWood = makeMat('mat_cab_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, aoMode: 'warm' });
    const matDarkWood = makeMat('mat_cab_wood_dark', 'secondary_trim', { color: pal.darkWood, roughness: 0.78, metalness: 0.03, microKind: 'wood', aoMode: 'warm' });
    const matBrass = makeMat('mat_cab_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_cab_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84 });
    const matStone = makeMat('mat_cab_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matCork = makeMat('mat_cab_cork', 'organic_skin', { color: '#B98C5A', roughness: 0.86, metalness: 0.01, microKind: 'cork' });
    const matHerb = makeMat('mat_cab_herb', 'cloth_accent', { color: pal.herb, roughness: 0.85, metalness: 0.01, microKind: 'cloth_fold' });
    const matPotionA = makeMat('mat_cab_potion_a', 'primary_surface', { color: pal.potionA, roughness: 0.14, metalness: 0.08 });
    const matPotionB = makeMat('mat_cab_potion_b', 'cloth_accent', { color: pal.potionB, roughness: 0.14, metalness: 0.08 });
    const matGlass = makeMat('mat_cab_glass', 'glass_clear', {
        color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_cab_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B1A0F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5BE6A';
        ctx.lineWidth = Math.max(4, w * 0.02);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F6DF9F';
        ctx.font = `bold ${Math.round(h * 0.36)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APOTHECA', w * 0.5, h * 0.38, w * 0.84);
        ctx.font = `600 ${Math.round(h * 0.20)}px serif`;
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('HERBARIUM · NO. VII', w * 0.5, h * 0.72, w * 0.84);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.30, transparent: false });

    const matLabelDecal = makeCanvasDecal('mat_drawer_label_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F4E8CE';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#332012';
        ctx.font = `bold ${Math.round(h * 0.38)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FLORA · IX', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.74, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cab_wood) matByName.mat_cab_wood.color.set(p.wood);
        if (matByName.mat_cab_wood_dark) matByName.mat_cab_wood_dark.color.set(p.darkWood);
        if (matByName.mat_cab_brass) matByName.mat_cab_brass.color.set(p.brass);
        if (matByName.mat_cab_iron) matByName.mat_cab_iron.color.set(p.iron);
        if (matByName.mat_cab_herb) matByName.mat_cab_herb.color.set(p.herb);
        if (matByName.mat_cab_potion_a) matByName.mat_cab_potion_a.color.set(p.potionA);
        if (matByName.mat_cab_potion_b) matByName.mat_cab_potion_b.color.set(p.potionB);
        if (matByName.mat_cab_glow) {
            matByName.mat_cab_glow.color.set(g);
            setDayEmissive(matByName.mat_cab_glow, g, 0.25);
            setNightEmissive(matByName.mat_cab_glow, g, 1.55);
        }
    });

    // ---- 1. Turned Bun Feet & Stepped Base Plinth ----
    const baseGroup = makeGroup('cabinet_base_assembly');
    animGroup.add(baseGroup);

    const footGeo = makeLatheProfile([
        [0, 0],
        [0.024 * S, 0],
        [0.036 * S, 0.022 * S],
        [0.044 * S, 0.048 * S],
        [0.034 * S, 0.072 * S],
        [0.028 * S, L.footH + 0.014 * S],
        [0, L.footH + 0.014 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = markNamedPart(makeMesh(`cab_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkWood));
            foot.position.set(sx * (L.cabW * 0.5 - 0.075 * S), 0, sz * (L.cabD * 0.5 - 0.075 * S));
            baseGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthMesh = markNamedPart(makeMesh('cab_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, L.plinthH, L.cabD + 0.024 * S, 0.012 * S, 2, smooth)), matDarkWood));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
    baseGroup.add(plinthMesh);

    // ---- 2. Main Base Carcass with Recessed Lower Bay & Drawer Bay ----
    const lowerBay = markNamedPart(makeMesh('cab_lower_bay', makeRecessedPanel(L.cabW, L.lowerBayH + 0.024 * S, L.cabD, L.wallThick, L.cabD - 0.05 * S, 0.008 * S, { upAxis: '+z' }), matWood));
    lowerBay.position.set(0, lowerBayY, 0);
    baseGroup.add(lowerBay);

    const lowerShelf = makeMesh('cab_lower_interior_shelf', makeRoundedBox(innerCabW - 0.012 * S, 0.022 * S, L.cabD - 0.08 * S, 0.006 * S, 1, 2.5), matDarkWood);
    lowerShelf.position.set(0, lowerBayY - 0.01 * S, -0.015 * S);
    baseGroup.add(lowerShelf);

    const lowerDivider = makeMesh('cab_lower_divider', makeRoundedBox(0.024 * S, L.lowerBayH - 0.024 * S, L.cabD - 0.08 * S, 0.005 * S, 1, 2.5), matDarkWood);
    lowerDivider.position.set(0, lowerBayY, -0.015 * S);
    baseGroup.add(lowerDivider);

    const midRail = makeMesh('cab_mid_divider_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.014 * S, L.midRailH, L.cabD + 0.012 * S, 0.008 * S, 2, smooth)), matDarkWood);
    midRail.position.set(0, baseBottomY + L.lowerBayH + L.midRailH * 0.5 + 0.012 * S, 0);
    baseGroup.add(midRail);

    const drawerBay = markNamedPart(makeMesh('cab_drawer_bay', makeRecessedPanel(L.cabW, L.drawerBayH + 0.024 * S, L.cabD, L.wallThick, L.cabD - 0.05 * S, 0.008 * S, { upAxis: '+z' }), matWood));
    drawerBay.position.set(0, drawerBayY, 0);
    baseGroup.add(drawerBay);

    // Side recessed decorative paneling
    for (const sx of [-1, 1]) {
        const sidePanel = makeMesh(`cab_side_panel_${sx > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.022 * S, L.baseCabH - 0.08 * S, L.cabD - 0.08 * S, 0.032 * S, 0.012 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matDarkWood);
        sidePanel.position.set(sx * (L.cabW * 0.5 + 0.004 * S), baseBottomY + L.baseCabH * 0.5, 0);
        baseGroup.add(sidePanel);
    }

    // Back 3/4 Polish: recessed rear wainscoting, reinforcement battens, louvers & iron wall anchors
    const rearPanel = markNamedPart(makeMesh('cab_rear_wainscot', makeRecessedPanel(L.cabW - 0.04 * S, L.baseCabH - 0.04 * S, 0.026 * S, 0.045 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matDarkWood));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, baseBottomY + L.baseCabH * 0.5, -L.cabD * 0.5 - 0.004 * S);
    baseGroup.add(rearPanel);

    for (const sx of [-1, 1]) {
        const batten = makeMesh(`cab_rear_batten_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, L.baseCabH - 0.09 * S, 0.018 * S, 0.005 * S, 1, 2.5), matWood);
        batten.position.set(sx * (L.cabW * 0.24), baseBottomY + L.baseCabH * 0.5, -L.cabD * 0.5 - 0.014 * S);
        const anchor = makeMesh(`cab_rear_anchor_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.052 * S, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.5), matIron);
        anchor.position.set(sx * (L.cabW * 0.42), counterY - 0.05 * S, -L.cabD * 0.5 - 0.014 * S);
        baseGroup.add(batten, anchor);
    }
    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`cab_rear_louver_${i + 1}`, makeRoundedBox(L.cabW * 0.34, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5), matWood);
        louver.position.set(0, lowerBayY + (i - 1) * 0.036 * S, -L.cabD * 0.5 - 0.013 * S);
        louver.rotation.x = 0.28;
        baseGroup.add(louver);
    }

    // ---- 3. Interior Stored Apothecary Jars (Visible When Doors Swing Open) ----
    const jarGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.038 * S, 0.015 * S], [0.038 * S, 0.095 * S],
        [0.022 * S, 0.115 * S], [0.024 * S, 0.132 * S], [0, 0.132 * S]
    ], 10);
    const corkGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.022 * S, 0.026 * S], [0, 0.026 * S]], 8);
    const storedJarSpecs = [
        { x: -innerCabW * 0.28, y: lowerBayY + 0.002 * S, z: -0.02 * S, mat: matPotionA },
        { x: -innerCabW * 0.14, y: lowerBayY + 0.002 * S, z: -0.05 * S, mat: matHerb },
        { x: innerCabW * 0.24, y: lowerBayY + 0.002 * S, z: -0.03 * S, mat: matPotionB }
    ];
    storedJarSpecs.forEach((js, idx) => {
        const jar = makeMesh(`cab_interior_jar_${idx + 1}`, jarGeo, js.mat);
        jar.position.set(js.x, js.y, js.z);
        jar.rotation.y = (rand() - 0.5) * 0.4;
        const stopper = makeMesh(`cab_interior_cork_${idx + 1}`, corkGeo, matCork);
        stopper.position.set(js.x, js.y + 0.125 * S, js.z);
        baseGroup.add(jar, stopper);
    });

    // ---- 4. Articulated Double Lower Cabinet Doors (Outward +Z Swing) ----
    const doorW = innerCabW * 0.5 - 0.012 * S;
    const doorH = L.lowerBayH - 0.018 * S;
    const doorThick = 0.026 * S;
    const doorMaxRad = 1.15;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (innerCabW * 0.5 - 0.004 * S);
        const hingeZ = L.cabD * 0.5 + 0.004 * S;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, lowerBayY, hingeZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [0, 105] : [-105, 0] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, sgn * openAmount * doorMaxRad, 0] });
        const panelX = -sgn * (doorW * 0.5);
        const doorPanel = markNamedPart(makeMesh(`cab_door_panel_${tag}`, makeRecessedPanel(doorW, doorH, doorThick, 0.036 * S, 0.011 * S, 0.006 * S, { upAxis: '+z' }), matWood));
        doorPanel.position.set(panelX, 0, doorThick * 0.5);
        const doorKnob = makeMesh(`cab_door_knob_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.056 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matBrass);
        doorKnob.position.set(-sgn * (doorW - 0.045 * S), 0.03 * S, doorThick + 0.010 * S);
        doorOff.add(doorPanel, doorKnob);
        for (const hy of [-doorH * 0.32, doorH * 0.32]) {
            const hingeStrap = makeMesh(`cab_door_hinge_${tag}_${hy > 0 ? 't' : 'b'}`, makeRoundedBox(0.048 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
            hingeStrap.position.set(-sgn * 0.022 * S, hy, doorThick + 0.004 * S);
            doorOff.add(hingeStrap);
        }
    }

    // ---- 5. 6 Apothecary Herb Drawers (2 Articulated Prismatic-Slide Hero Drawers + 4 Sculpted Drawers) ----
    let drawerTopLOff = animGroup;
    for (let row = 0; row < drawerRows; row++) {
        const dy = drawerBayY + (row === 0 ? 1 : -1) * (drawerH * 0.5 + drawerGap * 0.5);
        for (let col = 0; col < drawerCols; col++) {
            const dx = (col - 1) * (drawerW + drawerGap);
            const isHeroL = row === 0 && col === 0;
            const isHeroR = row === 1 && col === 2;
            const dTag = `r${row + 1}_c${col + 1}`;
            let host = baseGroup;
            let localX = dx;
            let localY = dy;
            let localZ = L.cabD * 0.5;

            if (isHeroL || isHeroR) {
                const pivName = isHeroL ? 'drawer_top_l_pivot' : 'drawer_mid_r_pivot';
                const ratio = isHeroL ? 1.0 : 0.65;
                const dPivot = markNamedPart(mountPivotAtLocal(pivName, animGroup, [dx, dy, L.cabD * 0.5], {
                    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
                    limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount * ratio
                }));
                const dOff = makeOffsetGroup(dPivot, `${pivName}_offset`, { pos: [0, 0, openAmount * L.drawerStroke * ratio] });
                if (isHeroL) drawerTopLOff = dOff;
                const dBox = markNamedPart(makeMesh(`cab_drawer_box_${dTag}`, makeRecessedPanel(drawerW - 0.012 * S, drawerH - 0.014 * S, L.drawerD, 0.016 * S, (drawerH - 0.014 * S) * 0.78, 0.005 * S, { upAxis: '+y' }), matDarkWood));
                dBox.position.set(0, 0, -L.drawerD * 0.5);
                const herbBundle = makeMesh(`cab_drawer_herbs_${dTag}`, makeRoundedBox(drawerW * 0.58, drawerH * 0.36, L.drawerD * 0.52, 0.014 * S, 2, 2.3), matHerb);
                herbBundle.position.set(0, -drawerH * 0.14, -L.drawerD * 0.45);
                herbBundle.rotation.y = (rand() - 0.5) * 0.18;
                dOff.add(dBox, herbBundle);
                host = dOff;
                localX = 0;
                localY = 0;
                localZ = 0;
            }

            const dFront = makeMesh(`cab_drawer_front_${dTag}`, bakeConvexEdgeHighlight(makeRoundedBox(drawerW, drawerH, 0.024 * S, 0.007 * S, 2, smooth)), matWood);
            dFront.position.set(localX, localY, localZ + 0.010 * S);
            const cupPull = makeMesh(`cab_drawer_pull_${dTag}`, bakeConvexEdgeHighlight(makeRoundedBox(drawerW * 0.28, 0.024 * S, 0.022 * S, 0.008 * S, 1, 2.4)), matBrass);
            cupPull.position.set(localX, localY - drawerH * 0.18, localZ + 0.026 * S);
            const labelFrame = makeMesh(`cab_drawer_label_frame_${dTag}`, makeRoundedBox(drawerW * 0.42, 0.036 * S, 0.009 * S, 0.003 * S, 1, 2.5), matBrass);
            labelFrame.position.set(localX, localY + drawerH * 0.22, localZ + 0.023 * S);
            host.add(dFront, cupPull, labelFrame);

            mountSurfaceDecal(`cab_drawer_label_${dTag}`, labelFrame, matLabelDecal, [drawerW * 0.34, 0.026 * S], {
                face: '+z', surfaceOffset: 0.0035 * S, conformToSurface: false, parent: host
            });
        }
    }

    // ---- 6. Thick Chamfered Countertop + Brass Corner Protectors + Herbalist Props ----
    const counterMesh = markNamedPart(makeMesh('cab_countertop', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + L.topOverhang * 2, L.counterThick, L.cabD + L.topOverhang * 2, 0.014 * S, 2, smooth)), matWood));
    counterMesh.position.set(0, counterY + L.counterThick * 0.5, 0);
    baseGroup.add(counterMesh);

    for (const sx of [-1, 1]) {
        const cornerCap = makeMesh(`cab_counter_corner_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.044 * S, L.counterThick + 0.008 * S, 0.044 * S, 0.008 * S, 1, 2.5), matBrass);
        cornerCap.position.set(sx * (L.cabW * 0.5 + L.topOverhang - 0.014 * S), counterY + L.counterThick * 0.5, L.cabD * 0.5 + L.topOverhang - 0.014 * S);
        baseGroup.add(cornerCap);
    }

    // Countertop Left: Stone Mortar & Pestle
    const mortarX = -L.cabW * 0.34;
    const mortarZ = L.cabD * 0.16;
    const mortarGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.064 * S, 0.022 * S], [0.082 * S, 0.075 * S],
        [0.088 * S, 0.105 * S], [0.072 * S, 0.105 * S], [0.058 * S, 0.042 * S], [0, 0.036 * S]
    ], 14);
    const mortarMesh = markNamedPart(makeMesh('prop_stone_mortar', mortarGeo, matStone));
    mortarMesh.position.set(mortarX, counterTopY - 0.004 * S, mortarZ);
    const pestleGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0.008 * S], [0.016 * S, 0.065 * S], [0.012 * S, 0.135 * S], [0.018 * S, 0.162 * S], [0, 0.168 * S]
    ], 10);
    const pestleMesh = makeMesh('prop_stone_pestle', pestleGeo, matStone);
    pestleMesh.position.set(mortarX + 0.014 * S, counterTopY + 0.034 * S, mortarZ - 0.006 * S);
    pestleMesh.rotation.set(0.18, 0.25, -0.46);
    baseGroup.add(mortarMesh, pestleMesh);
    mortarGeo.dispose();
    pestleGeo.dispose();

    // Countertop Right: Glowing Elixir Flask (Opaque Core + FrontSide Glass Shell + Cork)
    const flaskX = L.cabW * 0.34;
    const flaskZ = L.cabD * 0.18;
    const flaskCoreGeo = makeLatheProfile([
        [0, 0.008 * S], [0.042 * S, 0.010 * S], [0.052 * S, 0.042 * S], [0.044 * S, 0.082 * S], [0.016 * S, 0.098 * S], [0, 0.098 * S]
    ], 12);
    const flaskShellGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.060 * S, 0.044 * S], [0.052 * S, 0.090 * S],
        [0.020 * S, 0.118 * S], [0.020 * S, 0.154 * S], [0.026 * S, 0.164 * S], [0, 0.164 * S]
    ], 14);
    const flaskCore = markNamedPart(makeMesh('prop_elixir_core', flaskCoreGeo, matGlow, false));
    flaskCore.position.set(flaskX, counterTopY - 0.002 * S, flaskZ);
    const flaskShell = makeMesh('prop_elixir_glass', flaskShellGeo, matGlass, false);
    flaskShell.position.set(flaskX, counterTopY - 0.002 * S, flaskZ);
    const flaskCork = makeMesh('prop_elixir_cork', corkGeo, matCork);
    flaskCork.position.set(flaskX, counterTopY + 0.156 * S, flaskZ);
    baseGroup.add(flaskCore, flaskShell, flaskCork);
    flaskCoreGeo.dispose();
    flaskShellGeo.dispose();

    // ---- 7. Optional Upper Apothecary Bottle Hutch, Cornice, Crest & Brass Lantern ----
    let hutchGroup = null;
    if (hasUpperHutch) {
        hutchGroup = makeGroup('cabinet_upper_hutch');
        animGroup.add(hutchGroup);

        const hutchW = L.cabW - 0.04 * S;
        const hutchZ = -L.cabD * 0.5 + L.hutchD * 0.5;
        const hutchMidY = counterTopY + L.hutchH * 0.5 - 0.006 * S;
        const hutchTopY = counterTopY + L.hutchH - 0.006 * S;

        const hutchBody = markNamedPart(makeMesh('hutch_display_bay', makeRecessedPanel(hutchW, L.hutchH, L.hutchD, 0.032 * S, L.hutchD - 0.042 * S, 0.008 * S, { upAxis: '+z' }), matWood));
        hutchBody.position.set(0, hutchMidY, hutchZ);
        hutchGroup.add(hutchBody);

        // Rear hutch paneling for Back 3/4 richness
        const hutchRear = makeMesh('hutch_rear_panel', makeRecessedPanel(hutchW - 0.04 * S, L.hutchH - 0.06 * S, 0.022 * S, 0.038 * S, 0.011 * S, 0.005 * S, { upAxis: '+z' }), matDarkWood);
        hutchRear.rotation.y = Math.PI;
        hutchRear.position.set(0, hutchMidY, hutchZ - L.hutchD * 0.5 - 0.004 * S);
        hutchGroup.add(hutchRear);

        // 2 Horizontal Display Shelves + Vertical Cubby Dividers
        const shelfInnerW = hutchW - 0.072 * S;
        const shelfD = L.hutchD - 0.052 * S;
        const shelfYs = [counterTopY + L.hutchH * 0.34, counterTopY + L.hutchH * 0.67];
        shelfYs.forEach((sy, idx) => {
            const shelf = markNamedPart(makeMesh(`hutch_shelf_${idx + 1}`, makeRoundedBox(shelfInnerW, 0.022 * S, shelfD, 0.005 * S, 1, 2.5), matDarkWood));
            shelf.position.set(0, sy, hutchZ + 0.008 * S);
            hutchGroup.add(shelf);
        });
        for (const sx of [-1, 1]) {
            const div = makeMesh(`hutch_divider_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.020 * S, L.hutchH - 0.072 * S, shelfD - 0.016 * S, 0.004 * S, 1, 2.5), matDarkWood);
            div.position.set(sx * (shelfInnerW * 0.17), hutchMidY, hutchZ + 0.004 * S);
            hutchGroup.add(div);
        }

        // Stepped Crown Cornice Molding (Non-Coplanar Tiers) + Brass Crest Plaque
        const corniceLower = markNamedPart(makeMesh('hutch_cornice_lower', bakeConvexEdgeHighlight(makeRoundedBox(hutchW + 0.042 * S, L.corniceH * 0.52, L.hutchD + 0.042 * S, 0.009 * S, 2, smooth)), matDarkWood));
        corniceLower.position.set(0, hutchTopY + L.corniceH * 0.22, hutchZ + 0.008 * S);
        const corniceTop = makeMesh('hutch_cornice_cap', bakeConvexEdgeHighlight(makeRoundedBox(hutchW + 0.076 * S, L.corniceH * 0.52, L.hutchD + 0.076 * S, 0.011 * S, 2, smooth)), matWood);
        corniceTop.position.set(0, hutchTopY + L.corniceH * 0.72, hutchZ + 0.012 * S);
        hutchGroup.add(corniceLower, corniceTop);

        const crestW = Math.min(0.36 * S, hutchW * 0.42);
        const crestH = 0.11 * S;
        const crestFrame = markNamedPart(makeMesh('hutch_crest_plaque', bakeConvexEdgeHighlight(makeRoundedBox(crestW, crestH, 0.026 * S, 0.008 * S, 2, smooth)), matBrass));
        mountOnBounds(crestFrame, corniceTop, '+z', 0.002 * S, [0, 0.016 * S, 0], hutchGroup);
        mountSurfaceDecal('hutch_crest_decal', crestFrame, matPlaqueDecal, [crestW * 0.86, crestH * 0.78], {
            face: '+z', surfaceOffset: 0.004 * S, conformToSurface: false, parent: hutchGroup
        });

        // Assorted Apothecary Bottles & Herb Jars on Shelves
        const tallBottleGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.030 * S, 0.095 * S], [0.015 * S, 0.125 * S], [0.016 * S, 0.155 * S], [0, 0.155 * S]
        ], 10);
        const bottleRows = [
            { y: counterTopY + 0.022 * S, slots: [-0.36, -0.24, 0.0, 0.25, 0.36] },
            { y: shelfYs[0] + 0.011 * S, slots: [-0.34, -0.05, 0.07, 0.32] },
            { y: shelfYs[1] + 0.011 * S, slots: [-0.33, -0.22, 0.02, 0.31] }
        ];
        const bottleMats = [matPotionA, matPotionB, matHerb, matStone];
        let bIdx = 0;
        for (const row of bottleRows) {
            for (const xFrac of row.slots) {
                bIdx++;
                const bx = xFrac * shelfInnerW;
                const bz = hutchZ + 0.018 * S + (rand() - 0.5) * 0.024 * S;
                const useTall = (bIdx % 2 === 0);
                const bMat = bottleMats[bIdx % bottleMats.length];
                const bMesh = makeMesh(`hutch_bottle_${bIdx}`, useTall ? tallBottleGeo : jarGeo, bMat);
                bMesh.position.set(bx, row.y - 0.002 * S, bz);
                bMesh.rotation.set((rand() - 0.5) * 0.05, rand() * Math.PI, (rand() - 0.5) * 0.05);
                const cap = makeMesh(`hutch_bottle_cork_${bIdx}`, corkGeo, matCork);
                cap.position.set(bx, row.y + (useTall ? 0.148 : 0.124) * S, bz);
                hutchGroup.add(bMesh, cap);
            }
        }
        tallBottleGeo.dispose();

        // Asymmetric Right-Side Hanging Brass Apothecary Lantern (Focal Hero Accent & Night Glow)
        const lanX = hutchW * 0.5 + 0.115 * S;
        const lanTopY = hutchTopY - 0.08 * S;
        const lanZ = hutchZ + 0.04 * S;
        makeStrutBetween('lantern_bracket_arm', [hutchW * 0.5 - 0.012 * S, lanTopY, lanZ], [lanX + 0.015 * S, lanTopY, lanZ], 0.010 * S, matBrass, { parent: hutchGroup });
        makeStrutBetween('lantern_bracket_brace', [hutchW * 0.5 - 0.012 * S, lanTopY - 0.10 * S, lanZ], [lanX - 0.02 * S, lanTopY, lanZ], 0.008 * S, matBrass, { parent: hutchGroup });
        makeStrutBetween('lantern_hang_rod', [lanX, lanTopY, lanZ], [lanX, lanTopY - 0.055 * S, lanZ], 0.006 * S, matBrass, { parent: hutchGroup });

        const lanCapGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.044 * S, 0.032 * S], [0.014 * S, 0.052 * S], [0, 0.054 * S]], 10);
        const lanCap = markNamedPart(makeMesh('lantern_brass_cap', lanCapGeo, matBrass));
        lanCap.position.set(lanX, lanTopY - 0.098 * S, lanZ);
        const lanBase = makeMesh('lantern_brass_base', makeRoundedBox(0.096 * S, 0.022 * S, 0.096 * S, 0.008 * S, 1, 2.5), matBrass);
        lanBase.position.set(lanX, lanTopY - 0.215 * S, lanZ);
        const lanCore = markNamedPart(makeMesh('lantern_flame_core', new THREE.SphereGeometry(0.030 * S, 10, 8), matGlow, false));
        lanCore.position.set(lanX, lanTopY - 0.155 * S, lanZ);
        const lanGlass = makeMesh('lantern_glass_cage', makeRoundedBox(0.078 * S, 0.112 * S, 0.078 * S, 0.012 * S, 1, 2.5), matGlass, false);
        lanGlass.position.set(lanX, lanTopY - 0.155 * S, lanZ);
        hutchGroup.add(lanCap, lanBase, lanCore, lanGlass);
        lanCapGeo.dispose();
    }

    jarGeo.dispose();
    corkGeo.dispose();

    // ---- 8. Standard Sockets & Colliders ----
    addSocket('tabletop_center', animGroup, [0, counterTopY, L.cabD * 0.18], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerTopLOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-innerCabW * 0.24, baseBottomY + 0.032 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('slot_2', animGroup, [innerCabW * 0.24, baseBottomY + 0.032 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, hasUpperHutch ? counterTopY + L.hutchH + L.corniceH : counterTopY, hasUpperHutch ? -L.cabD * 0.5 + L.hutchD * 0.5 : 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseGroup, { name: 'col_cabinet_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hutchGroup) {
        addAutoCollider(hutchGroup, { name: 'col_cabinet_hutch', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}