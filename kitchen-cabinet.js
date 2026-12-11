// Asset: kitchen_cabinet | Pack: interior | OpenPoly3D V1.0 Recipe
// Artisan kitchen base cabinet with hinged shaker doors, sliding drawers, and optional glass hutch.

export const meta = {
    id: 'kitchen_cabinet',
    name: 'Artisan Kitchen Cabinet',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.90, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['kitchen', 'cabinet', 'furniture', 'interior', 'storage', 'cupboard', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sage_oak', options: ['sage_oak', 'cream_walnut', 'navy_brass'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.50, step: 0.05 },
        hasUpperHutch: { type: 'boolean', group: 'structure', default: true },
        drawerCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sage Oak Hutch', values: { colorway: 'sage_oak', widthSpan: 1.20, hasUpperHutch: true, drawerCount: 2, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Base Counter', values: { colorway: 'cream_walnut', widthSpan: 0.95, hasUpperHutch: false, drawerCount: 1, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Navy Pantry', values: { colorway: 'navy_brass', widthSpan: 1.50, hasUpperHutch: true, drawerCount: 3, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Kitchen Glow', values: { colorway: 'sage_oak', widthSpan: 1.25, hasUpperHutch: true, drawerCount: 2, openAmount: 0.35, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cream Walnut Sideboard', values: { colorway: 'cream_walnut', widthSpan: 1.35, hasUpperHutch: false, drawerCount: 3, openAmount: 0.40, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['kitchen_island_counter', 'dining_table_chair_set', 'vintage_refrigerator', 'ceramic_tea_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sage_oak', 'cream_walnut', 'navy_brass'], 'sage_oak');
    const widthSpan = clamp(options.widthSpan, 0.95, 1.50, 1.20);
    const hasUpperHutch = options.hasUpperHutch !== undefined ? Boolean(options.hasUpperHutch) : true;
    const drawerCount = clampInt(options.drawerCount, 1, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, hasUpperHutch, drawerCount, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sage_oak: { body: '#6D8471', wood: '#B48352', trim: '#D4A24C', ceramic: '#F4EFE6', accent: '#C86D51', glow: '#FFB85C' },
        cream_walnut: { body: '#EDE4D3', wood: '#6E4726', trim: '#B88940', ceramic: '#E3ECEC', accent: '#567C64', glow: '#FFD27D' },
        navy_brass: { body: '#2F435E', wood: '#9C6B3F', trim: '#D8AD54', ceramic: '#F7F5F0', accent: '#C94B4B', glow: '#FFAE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.sage_oak;

    const L = strictLayout({
        S,
        cabW: widthSpan * S,
        baseD: 0.58 * S,
        plinthH: 0.095 * S,
        lowerBayH: 0.515 * S,
        drawerBayH: 0.175 * S,
        counterThick: 0.055 * S,
        counterH: 0.84 * S,
        counterW: (widthSpan + 0.05) * S,
        counterD: 0.625 * S,
        wallT: 0.032 * S,
        drawerStroke: 0.28 * S,
        backsplashH: 0.42 * S,
        hutchH: 0.66 * S,
        hutchD: 0.34 * S,
        crownH: 0.065 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matBody = makeMat('mat_cab_body', 'primary_surface', {
        color: pal.body, roughness: 0.60, metalness: 0.02, microKind: 'wood'
    });
    const matWood = makeMat('mat_cab_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matTrim = makeMat('mat_cab_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_cab_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.34, metalness: 0.04
    });
    const matAccent = makeMat('mat_cab_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_cab_glass', 'glass_clear', {
        color: '#D8F1FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cab_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
    });

    const matTileDecal = makeCanvasDecal('mat_cab_tile_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7F2E7';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6D8471';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#4B6450';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.42, w * 0.14, h * 0.22, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.42, w * 0.14, h * 0.22, 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3B423D';
        ctx.font = 'bold 30px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('HERBARY', w * 0.5, h * 0.80, w - 72);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sage_oak;
        if (matByName.mat_cab_body) matByName.mat_cab_body.color.set(p.body);
        if (matByName.mat_cab_wood) matByName.mat_cab_wood.color.set(p.wood);
        if (matByName.mat_cab_trim) matByName.mat_cab_trim.color.set(p.trim);
        if (matByName.mat_cab_ceramic) matByName.mat_cab_ceramic.color.set(p.ceramic);
        if (matByName.mat_cab_accent) matByName.mat_cab_accent.color.set(p.accent);
        if (matByName.mat_cab_glow) {
            matByName.mat_cab_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_cab_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_cab_glow, p.glow, 1.45);
        }
    });

    const baseGroup = makeGroup('cabinet_base_assembly');
    animGroup.add(baseGroup);

    // 1. Plinth toe-kick & turned bun feet
    const plinth = markNamedPart(makeMesh(
        'cab_plinth',
        makeRoundedBox(L.cabW - 0.04 * S, L.plinthH * 0.68, L.baseD - 0.06 * S, 0.010 * S, 2, L.smoothness),
        matBody
    ));
    plinth.position.set(0, L.plinthH * 0.66, -0.015 * S);
    baseGroup.add(plinth);

    const footGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.036 * S, 0.028 * S],
        [0.032 * S, 0.056 * S], [0.026 * S, 0.072 * S], [0, 0.072 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`cab_foot_${tag}`, footGeo, matWood);
            foot.position.set(sx * (L.cabW * 0.5 - 0.065 * S), 0, sz * (L.baseD * 0.5 - 0.065 * S));
            baseGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 2. Lower cupboard carcass with true recessed interior cavity
    const lowerCenterY = L.plinthH + L.lowerBayH * 0.5;
    const lowerCarcass = markNamedPart(makeMesh(
        'cab_lower_carcass',
        makeRecessedPanel(L.cabW, L.lowerBayH, L.baseD, L.wallT, L.baseD * 0.80, 0.010 * S, { upAxis: '+z' }),
        matBody
    ));
    lowerCarcass.position.set(0, lowerCenterY, 0);
    baseGroup.add(lowerCarcass);

    const innerW = L.cabW - L.wallT * 2.1;
    const innerD = L.baseD * 0.72;
    const lowerShelf = markNamedPart(makeMesh(
        'cab_lower_shelf',
        makeRoundedBox(innerW, 0.022 * S, innerD, 0.006 * S, 1, 2.5),
        matWood
    ));
    lowerShelf.position.set(0, lowerCenterY, -0.02 * S);
    baseGroup.add(lowerShelf);

    // Interior stored cookware so open doors reveal cozy details
    const potGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.095 * S, 0.025 * S], [0.092 * S, 0.11 * S],
        [0.102 * S, 0.125 * S], [0.082 * S, 0.125 * S], [0.080 * S, 0.02 * S], [0, 0.02 * S]
    ], 14);
    const stockPot = makeMesh('cab_interior_pot', potGeo, matTrim);
    stockPot.position.set(-innerW * 0.22, lowerCenterY + 0.011 * S, -0.02 * S);
    baseGroup.add(stockPot);
    potGeo.dispose();

    const bowlGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.082 * S, 0.048 * S], [0.072 * S, 0.052 * S],
        [0.044 * S, 0.012 * S], [0, 0.012 * S]
    ], 12);
    for (let b = 0; b < 2; b++) {
        const bowl = makeMesh(`cab_interior_bowl_${b + 1}`, bowlGeo, b === 0 ? matCeramic : matAccent);
        bowl.position.set(innerW * 0.22, lowerCenterY + 0.011 * S + b * 0.036 * S, -0.02 * S);
        baseGroup.add(bowl);
    }

    // 3. Lower twin hinged shaker doors (hinged at outer edges, swing outward toward +Z)
    const doorGap = 0.012 * S;
    const doorW = (L.cabW - L.wallT * 1.5 - doorGap) * 0.5;
    const doorH = L.lowerBayH - 0.026 * S;
    const doorT = 0.024 * S;
    const doorHingeX = L.cabW * 0.5 - L.wallT * 0.75;
    const doorFrontZ = L.baseD * 0.5 + doorT * 0.5 + 0.004 * S;
    const lowerOpenRad = THREE.MathUtils.degToRad(openAmount * 95);

    const knobGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.009 * S, 0.014 * S], [0.018 * S, 0.022 * S],
        [0.016 * S, 0.030 * S], [0, 0.032 * S]
    ], 10);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const dPivot = markNamedPart(mountPivotAtLocal(
            `door_${tag}_pivot`, animGroup, [sgn * doorHingeX, lowerCenterY, doorFrontZ],
            {
                role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
                limitsDeg: { y: sgn > 0 ? [0, 105] : [-105, 0] },
                defaultOpenRatio: openAmount
            }
        ));
        const dOff = makeOffsetGroup(dPivot, `door_${tag}_offset`, { rot: [0, sgn * lowerOpenRad, 0] });
        const dPanel = markNamedPart(makeMesh(
            `cab_door_${tag}_panel`,
            bakeConvexEdgeHighlight(makeRecessedPanel(doorW, doorH, doorT, 0.044 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' })),
            matBody
        ));
        dPanel.position.set(-sgn * doorW * 0.5, 0, 0);
        const dKnob = makeMesh(`cab_door_${tag}_knob`, knobGeo, matTrim);
        dKnob.rotation.x = Math.PI * 0.5;
        dKnob.position.set(-sgn * (doorW - 0.048 * S), doorH * 0.30, doorT * 0.5);
        dOff.add(dPanel, dKnob);

        for (const hy of [-0.32, 0.32]) {
            const hinge = makeMesh(
                `cab_door_${tag}_hinge_${hy > 0 ? 'top' : 'bot'}`,
                makeRoundedBox(0.014 * S, 0.048 * S, 0.014 * S, 0.004 * S, 1, 2.5),
                matTrim
            );
            hinge.position.set(-sgn * 0.006 * S, doorH * hy, 0.004 * S);
            dOff.add(hinge);
        }
    }

    // 4. Upper drawer bank + sliding prismatic drawers
    const drawerCenterY = L.plinthH + L.lowerBayH + L.drawerBayH * 0.5;
    const drawerCarcass = markNamedPart(makeMesh(
        'cab_drawer_carcass',
        makeRecessedPanel(L.cabW, L.drawerBayH, L.baseD, L.wallT, L.baseD * 0.80, 0.009 * S, { upAxis: '+z' }),
        matBody
    ));
    drawerCarcass.position.set(0, drawerCenterY, 0);
    baseGroup.add(drawerCarcass);

    const slotInnerW = (L.cabW - L.wallT * 2.0 - (drawerCount - 1) * 0.018 * S) / drawerCount;
    const dBoxH = L.drawerBayH - 0.036 * S;
    const dBoxD = L.baseD * 0.72;
    let firstDrawerOff = null;

    for (let i = 0; i < drawerCount; i++) {
        const idx = i + 1;
        const dx = -L.cabW * 0.5 + L.wallT + slotInnerW * 0.5 + i * (slotInnerW + 0.018 * S);
        const slideRatio = i === 0 ? openAmount : openAmount * 0.40;
        const dPivot = markNamedPart(mountPivotAtLocal(
            `drawer_${idx}_pivot`, animGroup, [dx, drawerCenterY, L.baseD * 0.5 + 0.004 * S],
            {
                role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
                limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: slideRatio
            }
        ));
        const dOff = makeOffsetGroup(dPivot, `drawer_${idx}_offset`, { pos: [0, 0, slideRatio * L.drawerStroke] });
        if (i === 0) firstDrawerOff = dOff;

        const dBox = markNamedPart(makeMesh(
            `cab_drawer_${idx}_box`,
            makeRecessedPanel(slotInnerW - 0.012 * S, dBoxH, dBoxD, 0.016 * S, dBoxH * 0.76, 0.005 * S, { upAxis: '+y' }),
            matWood
        ));
        dBox.position.set(0, -0.004 * S, -dBoxD * 0.5 - 0.012 * S);

        const dFront = makeMesh(
            `cab_drawer_${idx}_front`,
            bakeConvexEdgeHighlight(makeRoundedBox(slotInnerW + 0.006 * S, L.drawerBayH - 0.022 * S, 0.024 * S, 0.007 * S, 2, L.smoothness)),
            matBody
        );
        dFront.position.set(0, 0, 0.010 * S);

        const dPull = makeMesh(
            `cab_drawer_${idx}_pull`,
            bakeConvexEdgeHighlight(makeRoundedBox(Math.min(0.11 * S, slotInnerW * 0.42), 0.024 * S, 0.024 * S, 0.008 * S, 2, 2.4)),
            matTrim
        );
        dPull.position.set(0, 0.004 * S, 0.028 * S);
        dOff.add(dBox, dFront, dPull);

        if (i === 0) {
            const spoon = makeMesh('cab_drawer_spoon', makeRoundedBox(0.024 * S, 0.012 * S, dBoxD * 0.58, 0.005 * S, 1, 2.4), matAccent);
            spoon.position.set(-slotInnerW * 0.14, -dBoxH * 0.25, -dBoxD * 0.48);
            spoon.rotation.y = 0.08;
            const spatula = makeMesh('cab_drawer_spatula', makeRoundedBox(0.032 * S, 0.010 * S, dBoxD * 0.52, 0.004 * S, 1, 2.4), matTrim);
            spatula.position.set(slotInnerW * 0.14, -dBoxH * 0.25, -dBoxD * 0.50);
            spatula.rotation.y = -0.06;
            dOff.add(spoon, spatula);
        }
    }

    // 5. Butcher-block countertop + hero asymmetric props
    const countertop = markNamedPart(makeMesh(
        'cab_countertop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.counterW, L.counterThick, L.counterD, 0.016 * S, 2, L.smoothness)),
        matWood
    ));
    countertop.position.set(0, L.counterH - L.counterThick * 0.5, 0.012 * S);
    baseGroup.add(countertop);

    const cutBoard = makeMesh('cab_cutting_board', makeRoundedBox(0.28 * S, 0.018 * S, 0.20 * S, 0.008 * S, 2, 2.4), matWood);
    cutBoard.position.set(-L.cabW * 0.26, L.counterH + 0.009 * S, 0.06 * S);
    cutBoard.rotation.y = 0.06;
    const teaTowel = makeMesh('cab_counter_towel', makeRoundedBox(0.18 * S, 0.012 * S, 0.22 * S, 0.006 * S, 2, 2.2), matAccent);
    teaTowel.position.set(L.cabW * 0.30, L.counterH + 0.006 * S, 0.05 * S);
    teaTowel.rotation.y = -0.05;
    const pitcherGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.066 * S, 0.055 * S], [0.044 * S, 0.125 * S],
        [0.052 * S, 0.165 * S], [0.042 * S, 0.165 * S], [0.036 * S, 0.12 * S], [0, 0.12 * S]
    ], 14);
    const pitcher = makeMesh('cab_counter_pitcher', pitcherGeo, matCeramic);
    pitcher.position.set(L.cabW * 0.30, L.counterH + 0.012 * S, 0.04 * S);
    baseGroup.add(cutBoard, teaTowel, pitcher);
    pitcherGeo.dispose();

    // 6. Rear wainscoting panel & ventilation detail on -Z (back 3/4 polish)
    const rearPanel = markNamedPart(makeMesh(
        'cab_rear_wainscot',
        makeRecessedPanel(L.cabW - 0.08 * S, L.lowerBayH + L.drawerBayH - 0.06 * S, 0.022 * S, 0.038 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' }),
        matBody
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.plinthH + (L.lowerBayH + L.drawerBayH) * 0.5, -L.baseD * 0.5 - 0.010 * S);
    const rearCleat = makeMesh('cab_rear_cleat', makeRoundedBox(L.cabW - 0.12 * S, 0.045 * S, 0.018 * S, 0.005 * S, 1, 2.5), matWood);
    rearCleat.position.set(0, L.counterH - L.counterThick - 0.04 * S, -L.baseD * 0.5 - 0.014 * S);
    baseGroup.add(rearPanel, rearCleat);

    // 7. Optional Upper Glass Hutch OR Low Backsplash Rail
    let topStackY = L.counterH;
    let hutchGroup = null;

    if (hasUpperHutch) {
        hutchGroup = makeGroup('cabinet_hutch_assembly');
        animGroup.add(hutchGroup);

        const bsCenterY = L.counterH + L.backsplashH * 0.5;
        const bsZ = -L.baseD * 0.5 + 0.024 * S;
        const backsplash = markNamedPart(makeMesh(
            'cab_backsplash_panel',
            makeRecessedPanel(L.cabW - 0.02 * S, L.backsplashH + 0.016 * S, 0.044 * S, 0.040 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' }),
            matBody
        ));
        backsplash.position.set(0, bsCenterY - 0.006 * S, bsZ);
        hutchGroup.add(backsplash);

        // Decorative herb tile plaque mounted proud of backsplash recess
        const tileFrame = makeMesh('cab_herb_tile_frame', makeRoundedBox(0.22 * S, 0.22 * S, 0.018 * S, 0.006 * S, 2, 2.5), matCeramic);
        tileFrame.position.set(0, bsCenterY + 0.04 * S, bsZ + 0.024 * S);
        hutchGroup.add(tileFrame);
        mountSurfaceDecal('cab_herb_tile_art', tileFrame, matTileDecal, [0.19 * S, 0.19 * S], { face: '+z', surfaceOffset: 0.0045 });

        // Brass utensil rail + hanging hooks
        const railY = L.counterH + 0.14 * S;
        const railZ = bsZ + 0.056 * S;
        const railHalfW = L.cabW * 0.34;
        makeStrutBetween('cab_utensil_rail', [-railHalfW, railY, railZ], [railHalfW, railY, railZ], 0.008 * S, matTrim, { parent: hutchGroup, embed: 0.005 * S });
        for (const sx of [-1, 1]) {
            makeStrutBetween(`cab_rail_post_${sx > 0 ? 'l' : 'r'}`, [sx * railHalfW, railY, bsZ + 0.016 * S], [sx * railHalfW, railY, railZ], 0.007 * S, matTrim, { parent: hutchGroup, embed: 0.008 * S });
        }
        for (const hx of [-0.55, 0, 0.55]) {
            const hook = makeMesh(`cab_rail_hook_${hx < 0 ? 'r' : hx > 0 ? 'l' : 'c'}`, makeRoundedBox(0.012 * S, 0.042 * S, 0.014 * S, 0.004 * S, 1, 2.5), matTrim);
            hook.position.set(hx * railHalfW, railY - 0.020 * S, railZ);
            hutchGroup.add(hook);
        }

        // Side hutch support cheek stiles connecting counter to upper cabinet
        for (const sgn of [-1, 1]) {
            const stile = makeMesh(`cab_hutch_stile_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, L.backsplashH + 0.016 * S, L.hutchD * 0.65, 0.008 * S, 2, L.smoothness), matBody);
            stile.position.set(sgn * (L.cabW * 0.5 - 0.028 * S), bsCenterY - 0.006 * S, -L.baseD * 0.5 + L.hutchD * 0.325);
            hutchGroup.add(stile);
        }

        // Upper hutch recessed cabinet carcass
        const hutchBotY = L.counterH + L.backsplashH;
        const hutchCenterY = hutchBotY + L.hutchH * 0.5;
        const hutchCenterZ = -L.baseD * 0.5 + L.hutchD * 0.5;
        const hutchW = L.cabW - 0.016 * S;
        const hutchCarcass = markNamedPart(makeMesh(
            'cab_hutch_carcass',
            makeRecessedPanel(hutchW, L.hutchH, L.hutchD, L.wallT, L.hutchD * 0.80, 0.010 * S, { upAxis: '+z' }),
            matBody
        ));
        hutchCarcass.position.set(0, hutchCenterY, hutchCenterZ);
        hutchGroup.add(hutchCarcass);

        // Localized under-cabinet LED task light bar
        const ledHousing = makeMesh('cab_led_housing', makeRoundedBox(hutchW * 0.72, 0.016 * S, 0.036 * S, 0.004 * S, 1, 2.5), matTrim);
        ledHousing.position.set(0, hutchBotY - 0.006 * S, hutchCenterZ + 0.04 * S);
        const ledBar = markNamedPart(makeMesh('cab_led_strip', makeRoundedBox(hutchW * 0.66, 0.009 * S, 0.022 * S, 0.003 * S, 1, 2.5), matGlow, false));
        ledBar.position.set(0, hutchBotY - 0.014 * S, hutchCenterZ + 0.04 * S);
        hutchGroup.add(ledHousing, ledBar);

        // Upper interior shelves + ceramic dishware
        const hutchInnerW = hutchW - L.wallT * 2.1;
        const hutchInnerD = L.hutchD * 0.72;
        const jarGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.042 * S, 0.02 * S], [0.042 * S, 0.088 * S],
            [0.030 * S, 0.102 * S], [0.034 * S, 0.118 * S], [0, 0.120 * S]
        ], 10);

        for (let t = 0; t < 2; t++) {
            const sy = hutchBotY + L.hutchH * (t === 0 ? 0.34 : 0.68);
            const shelf = makeMesh(`cab_hutch_shelf_${t + 1}`, makeRoundedBox(hutchInnerW, 0.020 * S, hutchInnerD, 0.005 * S, 1, 2.5), matWood);
            shelf.position.set(0, sy, hutchCenterZ - 0.01 * S);
            hutchGroup.add(shelf);

            for (let j = 0; j < 3; j++) {
                const jx = (j - 1) * hutchInnerW * 0.28 + (t === 0 ? 0.02 * S : -0.02 * S);
                const item = makeMesh(`cab_hutch_item_${t + 1}_${j + 1}`, (j + t) % 2 === 0 ? jarGeo : bowlGeo, j === 1 ? matAccent : matCeramic);
                item.position.set(jx, sy + 0.010 * S, hutchCenterZ - 0.01 * S);
                hutchGroup.add(item);
            }
        }
        jarGeo.dispose();

        // Stepped crown molding cornice (cleanly inset tiers, zero Z-fighting)
        const crownBaseY = hutchBotY + L.hutchH;
        const crownLower = makeMesh('cab_crown_lower', makeRoundedBox(hutchW + 0.036 * S, L.crownH * 0.48, L.hutchD + 0.032 * S, 0.009 * S, 2, L.smoothness), matBody);
        crownLower.position.set(0, crownBaseY + L.crownH * 0.24, hutchCenterZ + 0.012 * S);
        const crownCap = markNamedPart(makeMesh('cab_crown_cap', makeRoundedBox(hutchW + 0.064 * S, L.crownH * 0.52, L.hutchD + 0.056 * S, 0.012 * S, 2, L.smoothness), matWood));
        crownCap.position.set(0, crownBaseY + L.crownH * 0.74, hutchCenterZ + 0.018 * S);
        hutchGroup.add(crownLower, crownCap);
        topStackY = crownBaseY + L.crownH;

        // Rear hutch panel for back 3/4 completeness
        const hutchBack = makeMesh(
            'cab_hutch_rear_panel',
            makeRecessedPanel(hutchW - 0.06 * S, L.hutchH - 0.06 * S, 0.018 * S, 0.032 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' }),
            matBody
        );
        hutchBack.rotation.y = Math.PI;
        hutchBack.position.set(0, hutchCenterY, -L.baseD * 0.5 - 0.010 * S);
        hutchGroup.add(hutchBack);

        // Upper twin glass-paned doors (swing outward toward +Z)
        const hDoorW = (hutchW - L.wallT * 1.4 - doorGap) * 0.5;
        const hDoorH = L.hutchH - 0.024 * S;
        const hDoorT = 0.022 * S;
        const hHingeX = hutchW * 0.5 - L.wallT * 0.70;
        const hFrontZ = hutchCenterZ + L.hutchD * 0.5 + hDoorT * 0.5 + 0.004 * S;
        const hutchOpenRad = THREE.MathUtils.degToRad(openAmount * 90);

        for (const sgn of [1, -1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hPivot = markNamedPart(mountPivotAtLocal(
                `hutch_door_${tag}_pivot`, animGroup, [sgn * hHingeX, hutchCenterY, hFrontZ],
                {
                    role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
                    limitsDeg: { y: sgn > 0 ? [0, 100] : [-100, 0] },
                    defaultOpenRatio: openAmount
                }
            ));
            const hOff = makeOffsetGroup(hPivot, `hutch_door_${tag}_offset`, { rot: [0, sgn * hutchOpenRad, 0] });
            const hFrame = markNamedPart(makeMesh(
                `cab_hutch_door_${tag}_frame`,
                bakeConvexEdgeHighlight(makeRecessedPanel(hDoorW, hDoorH, hDoorT, 0.042 * S, hDoorT, 0.005 * S, { upAxis: '+z', omitBack: true })),
                matBody
            ));
            hFrame.position.set(-sgn * hDoorW * 0.5, 0, 0);

            const glassPane = makeMesh(`cab_hutch_door_${tag}_glass`, makeRoundedBox(hDoorW - 0.072 * S, hDoorH - 0.072 * S, 0.005 * S, 0.002 * S, 1, 2.5), matGlass, false);
            glassPane.position.set(-sgn * hDoorW * 0.5, 0, -0.004 * S);

            // Cross mullions cleanly stepped in Z to avoid coplanar overlap
            const mullionV = makeMesh(`cab_hutch_door_${tag}_mullion_v`, makeRoundedBox(0.014 * S, hDoorH - 0.076 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBody);
            mullionV.position.set(-sgn * hDoorW * 0.5, 0, 0.005 * S);
            const mullionH = makeMesh(`cab_hutch_door_${tag}_mullion_h`, makeRoundedBox(hDoorW - 0.076 * S, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBody);
            mullionH.position.set(-sgn * hDoorW * 0.5, 0, 0.005 * S);

            const hKnob = makeMesh(`cab_hutch_door_${tag}_knob`, knobGeo, matTrim);
            hKnob.rotation.x = Math.PI * 0.5;
            hKnob.position.set(-sgn * (hDoorW - 0.024 * S), -hDoorH * 0.30, hDoorT * 0.5);
            hOff.add(hFrame, glassPane, mullionV, mullionH, hKnob);
        }
    } else {
        // Low artisan backsplash ledge + brass rail when hutch is toggled off
        const lowBsH = 0.14 * S;
        const lowBs = markNamedPart(makeMesh(
            'cab_low_backsplash',
            makeRoundedBox(L.counterW - 0.02 * S, lowBsH, 0.036 * S, 0.008 * S, 2, L.smoothness),
            matWood
        ));
        lowBs.position.set(0, L.counterH + lowBsH * 0.5 - 0.008 * S, -L.baseD * 0.5 + 0.018 * S);
        baseGroup.add(lowBs);

        const railHalfW = L.cabW * 0.30;
        const railY = L.counterH + lowBsH * 0.55;
        const railZ = -L.baseD * 0.5 + 0.056 * S;
        makeStrutBetween('cab_low_rail', [-railHalfW, railY, railZ], [railHalfW, railY, railZ], 0.007 * S, matTrim, { parent: baseGroup, embed: 0.005 * S });
        for (const sx of [-1, 1]) {
            makeStrutBetween(`cab_low_rail_post_${sx > 0 ? 'l' : 'r'}`, [sx * railHalfW, railY, -L.baseD * 0.5 + 0.028 * S], [sx * railHalfW, railY, railZ], 0.006 * S, matTrim, { parent: baseGroup, embed: 0.006 * S });
        }
        topStackY = L.counterH + lowBsH;
    }

    bowlGeo.dispose();
    knobGeo.dispose();

    // Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.counterH, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, lowerCenterY + 0.022 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    if (firstDrawerOff) {
        addSocket('slot_1', firstDrawerOff, [0, -0.01 * S, -dBoxD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    addSocket('top_stack', animGroup, [0, topStackY, hasUpperHutch ? -L.baseD * 0.5 + L.hutchD * 0.5 : 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseGroup, { name: 'col_cabinet_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hutchGroup) {
        addAutoCollider(hutchGroup, { name: 'col_cabinet_hutch', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}