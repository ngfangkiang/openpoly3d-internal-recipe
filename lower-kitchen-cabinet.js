// Asset: lower_kitchen_cabinet | Pack: interior | OpenPoly3D V1.0 Recipe
// Ergonomic base kitchen cabinet with recessed shaker cavity, prismatic cutlery drawer, and twin hinged doors.
// Supports sage_oak / cream_marble / navy_walnut colorways, optional backsplash rail, and night under-lip lighting.

export const meta = {
    id: 'lower_kitchen_cabinet',
    name: 'Lower Kitchen Cabinet',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['kitchen_counter', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['kitchen', 'cabinet', 'furniture', 'interior', 'countertop', 'storage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sage_oak', options: ['sage_oak', 'cream_marble', 'navy_walnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.96, min: 0.80, max: 1.20, step: 0.08 },
        hasBacksplash: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sage Oak Base Cabinet', values: { colorway: 'sage_oak', accentColor: '', widthSpan: 0.96, hasBacksplash: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cream Counter', values: { colorway: 'cream_marble', accentColor: '', widthSpan: 0.80, hasBacksplash: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Navy Prep', values: { colorway: 'navy_walnut', accentColor: '', widthSpan: 1.20, hasBacksplash: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Warm Night Kitchen', values: { colorway: 'sage_oak', accentColor: '#FF9E2C', widthSpan: 1.04, hasBacksplash: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Island Cream Cabinet', values: { colorway: 'cream_marble', accentColor: '#00E5FF', widthSpan: 1.12, hasBacksplash: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['upper_kitchen_cabinet', 'kitchen_sink_base', 'kitchen_island_cart', 'pantry_tall_cupboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sage_oak', 'cream_marble', 'navy_walnut'], 'sage_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.80, 1.20, 0.96);
    const hasBacksplash = options.hasBacksplash !== undefined ? Boolean(options.hasBacksplash) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBacksplash, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sage_oak: { body: '#6D8B74', inner: '#D8C3A5', counter: '#B07B4B', metal: '#D4A24C', cloth: '#E8DFCA', ceramic: '#FFF6E5', glow: '#FF9E2C' },
        cream_marble: { body: '#EAE2D0', inner: '#D4C5AE', counter: '#D9DDE2', metal: '#C9A45A', cloth: '#5B7C99', ceramic: '#F2EFE9', glow: '#FFF2A6' },
        navy_walnut: { body: '#2D3E52', inner: '#C9B296', counter: '#6B4423', metal: '#B8C4D0', cloth: '#C93B4B', ceramic: '#EEF5FB', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.sage_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cabW = widthSpan * S;
    const cabH = 0.85 * S;
    const cabD = 0.58 * S;
    const plinthH = 0.10 * S;
    const topThick = 0.042 * S;
    const carcassH = cabH - plinthH - topThick;
    const wallThick = 0.026 * S;
    const drawerBayH = 0.165 * S;
    const dividerH = 0.022 * S;
    const doorBayH = carcassH - drawerBayH - dividerH - wallThick * 2;
    const frontZ = cabD * 0.5;
    const doorGap = 0.008 * S;
    const doorW = (cabW - wallThick * 2 - doorGap * 3) * 0.5;
    const doorH = doorBayH - 0.008 * S;
    const doorThick = 0.024 * S;
    const drawerW = cabW - wallThick * 2 - 0.012 * S;
    const drawerH = drawerBayH - 0.012 * S;
    const drawerD = cabD - wallThick - 0.04 * S;
    const carcassCenterY = plinthH + carcassH * 0.5;
    const drawerCenterY = plinthH + carcassH - wallThick - drawerBayH * 0.5;
    const doorCenterY = plinthH + wallThick + doorBayH * 0.5;
    const shelfTopY = doorCenterY - 0.01 * S;

    const L = strictLayout({
        S, cabW, cabH, cabD, plinthH, topThick, carcassH, wallThick,
        drawerBayH, dividerH, doorBayH, frontZ, doorGap, doorW, doorH, doorThick,
        drawerW, drawerH, drawerD, drawerStroke: 0.30 * S,
        carcassCenterY, drawerCenterY, doorCenterY, shelfTopY,
        topW: cabW + 0.032 * S, topD: cabD + 0.038 * S,
        backsplashH: 0.115 * S, backsplashD: 0.024 * S,
        doorHingeX: cabW * 0.5 - wallThick - doorGap * 0.5,
        doorMaxAngle: 1.50
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matBody = makeMat('mat_cab_body', 'primary_surface', {
        color: pal.body, roughness: 0.56, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matInner = makeMat('mat_cab_inner', 'secondary_trim', {
        color: pal.inner, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matCounter = makeMat('mat_cab_counter', 'wood_natural', {
        color: pal.counter, roughness: 0.42, metalness: 0.04, microKind: 'wood'
    });
    const matMetal = makeMat('mat_cab_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_cab_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matCeramic = makeMat('mat_cab_ceramic', 'stone_mineral', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.06
    });
    const matGlow = makeMat('mat_cab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matLabelDecal = makeCanvasDecal('mat_cab_crock_label', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#6E4726';
        ctx2d.lineWidth = Math.max(4, w * 0.04);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#3A414A';
        ctx2d.font = `bold ${Math.round(w * 0.18)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('KITCHEN', w * 0.5, h * 0.44, w * 0.68);
        ctx2d.fillStyle = '#9C6B3F';
        ctx2d.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx2d.fillText('TOOLS', w * 0.5, h * 0.64, w * 0.58);
    }, { size: 256, clipCircle: true, roughness: 0.48, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sage_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cab_body) matByName.mat_cab_body.color.set(p.body);
        if (matByName.mat_cab_inner) matByName.mat_cab_inner.color.set(p.inner);
        if (matByName.mat_cab_counter) matByName.mat_cab_counter.color.set(p.counter);
        if (matByName.mat_cab_metal) matByName.mat_cab_metal.color.set(p.metal);
        if (matByName.mat_cab_cloth) matByName.mat_cab_cloth.color.set(p.cloth);
        if (matByName.mat_cab_ceramic) matByName.mat_cab_ceramic.color.set(p.ceramic);
        if (matByName.mat_cab_glow) {
            matByName.mat_cab_glow.color.set(g);
            setDayEmissive(matByName.mat_cab_glow, g, 0.12);
            setNightEmissive(matByName.mat_cab_glow, g, 1.45);
        }
    });

    // Primary toe-kick plinth & recessed carcass shell
    const plinthD = L.cabD - 0.065 * S;
    const plinth = markNamedPart(makeMesh('cab_plinth_base', makeRoundedBox(L.cabW - 0.016 * S, L.plinthH + 0.012 * S, plinthD, 0.008 * S, 2, smoothVal), matBody));
    plinth.position.set(0, L.plinthH * 0.5, -0.0325 * S);
    const toeKickLed = makeMesh('cab_toekick_led', makeRoundedBox(L.cabW - 0.10 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5), matGlow, false);
    toeKickLed.position.set(0, L.plinthH - 0.006 * S, L.frontZ - 0.056 * S);
    animGroup.add(plinth, toeKickLed);

    const carcass = markNamedPart(makeMesh(
        'cab_carcass_shell',
        makeRecessedPanel(L.cabW, L.carcassH, L.cabD, L.wallThick, L.cabD - L.wallThick, 0.007 * S, { upAxis: '+z' }),
        matBody
    ));
    carcass.position.set(0, L.carcassCenterY, 0);
    animGroup.add(carcass);

    // Interior cavity liner, horizontal drawer divider, adjustable shelf & interior bowls
    const innerBack = makeMesh('cab_inner_back_liner', makeRoundedBox(L.cabW - L.wallThick * 2.1, L.carcassH - L.wallThick * 2.1, 0.012 * S, 0.003 * S, 1, 2.5), matInner);
    innerBack.position.set(0, L.carcassCenterY, -L.cabD * 0.5 + L.wallThick + 0.006 * S);
    const dividerRail = markNamedPart(makeMesh('cab_drawer_divider', makeRoundedBox(L.cabW - L.wallThick * 1.6, L.dividerH, L.cabD - L.wallThick * 1.4, 0.005 * S, 1, 2.5), matInner));
    dividerRail.position.set(0, L.plinthH + L.wallThick + L.doorBayH + L.dividerH * 0.5, 0.006 * S);
    const innerShelf = markNamedPart(makeMesh('cab_interior_shelf', makeRoundedBox(L.cabW - L.wallThick * 2.1, 0.020 * S, L.cabD - L.wallThick * 2.4, 0.005 * S, 1, 2.5), matInner));
    innerShelf.position.set(0, L.shelfTopY - 0.010 * S, -0.012 * S);
    animGroup.add(innerBack, dividerRail, innerShelf);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const peg = makeMesh(`cab_shelf_peg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.012 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.4), matMetal);
            peg.position.set(sx * (L.cabW * 0.5 - L.wallThick - 0.005 * S), L.shelfTopY - 0.024 * S, sz * (L.cabD * 0.28));
            animGroup.add(peg);
        }
    }

    const bowlGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.095 * S, 0.042 * S], [0.102 * S, 0.072 * S], [0.088 * S, 0.072 * S], [0.056 * S, 0.014 * S], [0, 0.014 * S]], 14);
    const bowl1 = makeMesh('cab_inner_bowl_1', bowlGeo, matCeramic);
    bowl1.position.set(-L.cabW * 0.18, L.shelfTopY - 0.004 * S, 0.01 * S);
    const bowl2 = makeMesh('cab_inner_bowl_2', bowlGeo, matCeramic);
    bowl2.scale.set(0.84, 0.84, 0.84);
    bowl2.position.set(-L.cabW * 0.17, L.shelfTopY + 0.044 * S, 0.015 * S);
    bowl2.rotation.z = 0.06;
    animGroup.add(bowl1, bowl2);
    bowlGeo.dispose();

    // Decorative side shaker panels & rear architectural service panel
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = markNamedPart(makeMesh(
            `cab_side_panel_${tag}`,
            makeRecessedPanel(0.016 * S, L.carcassH - 0.04 * S, L.cabD - 0.05 * S, 0.045 * S, 0.009 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matBody
        ));
        sidePanel.position.set(sgn * (L.cabW * 0.5 + 0.006 * S), L.carcassCenterY, 0);
        animGroup.add(sidePanel);
    }

    const rearPanel = markNamedPart(makeMesh(
        'cab_rear_service_panel',
        makeRecessedPanel(L.cabW - 0.05 * S, L.carcassH - 0.05 * S, 0.018 * S, 0.048 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }),
        matInner
    ));
    rearPanel.position.set(0, L.carcassCenterY, -L.cabD * 0.5 - 0.006 * S);
    const rearCleatTop = makeMesh('cab_rear_cleat_top', makeRoundedBox(L.cabW - 0.08 * S, 0.045 * S, 0.018 * S, 0.005 * S, 1, 2.5), matBody);
    rearCleatTop.position.set(0, L.plinthH + L.carcassH - 0.07 * S, -L.cabD * 0.5 - 0.012 * S);
    const rearCleatBot = makeMesh('cab_rear_cleat_bot', makeRoundedBox(L.cabW - 0.08 * S, 0.045 * S, 0.018 * S, 0.005 * S, 1, 2.5), matBody);
    rearCleatBot.position.set(0, L.plinthH + 0.07 * S, -L.cabD * 0.5 - 0.012 * S);
    const rearUtilityPlate = makeMesh('cab_rear_utility_plate', makeRoundedBox(0.16 * S, 0.12 * S, 0.014 * S, 0.006 * S, 1, 2.4), matMetal);
    rearUtilityPlate.position.set(L.cabW * 0.16, L.carcassCenterY - 0.06 * S, -L.cabD * 0.5 - 0.010 * S);
    animGroup.add(rearPanel, rearCleatTop, rearCleatBot, rearUtilityPlate);

    // Asymmetric +X side towel rail & folded cloth kitchen towel
    const railX = L.cabW * 0.5 + 0.052 * S;
    const railY = L.plinthH + L.carcassH - 0.13 * S;
    makeStrutBetween('cab_towel_bar', [railX, railY, -0.15 * S], [railX, railY, 0.15 * S], 0.009 * S, matMetal, { parent: animGroup, embed: 0.005 * S });
    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `cab_towel_bracket_${sz > 0 ? 'f' : 'b'}`,
            [L.cabW * 0.5 + 0.005 * S, railY, sz * 0.13 * S],
            [railX, railY, sz * 0.13 * S],
            0.008 * S,
            matMetal,
            { parent: animGroup, embed: 0.008 * S }
        );
    }
    const sideTowel = markNamedPart(makeMesh('cab_side_towel', makeRoundedBox(0.032 * S, 0.24 * S, 0.19 * S, 0.012 * S, 2, 2.2), matCloth));
    sideTowel.position.set(railX + 0.002 * S, railY - 0.11 * S, 0.02 * S);
    sideTowel.rotation.z = 0.03;
    animGroup.add(sideTowel);

    // Countertop slab & recessed under-lip task light
    const counterMesh = markNamedPart(makeMesh(
        'cab_countertop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.topW, L.topThick, L.topD, 0.014 * S, 2, smoothVal)),
        matCounter
    ));
    counterMesh.position.set(0, L.cabH - L.topThick * 0.5, 0.012 * S);
    const counterLed = makeMesh('cab_counter_led', makeRoundedBox(L.cabW - 0.08 * S, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlow, false);
    counterLed.position.set(0, L.cabH - L.topThick - 0.003 * S, L.frontZ + 0.012 * S);
    animGroup.add(counterMesh, counterLed);

    // Optional backsplash, brass utensil rail, and ceramic utensil crock
    if (hasBacksplash) {
        const bsZ = -L.topD * 0.5 + L.backsplashD * 0.5 + 0.012 * S;
        const backsplash = markNamedPart(makeMesh(
            'cab_backsplash',
            bakeConvexEdgeHighlight(makeRoundedBox(L.topW, L.backsplashH, L.backsplashD, 0.007 * S, 2, smoothVal)),
            matCounter
        ));
        backsplash.position.set(0, L.cabH + L.backsplashH * 0.5 - 0.008 * S, bsZ);
        animGroup.add(backsplash);

        const railBarY = L.cabH + L.backsplashH * 0.56;
        const railBarZ = bsZ + L.backsplashD * 0.5 + 0.022 * S;
        const railSpan = L.cabW * 0.34;
        makeStrutBetween('cab_bs_rail_bar', [-railSpan, railBarY, railBarZ], [railSpan, railBarY, railBarZ], 0.006 * S, matMetal, { parent: animGroup, embed: 0.004 * S });
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `cab_bs_rail_post_${sx > 0 ? 'l' : 'r'}`,
                [sx * (railSpan - 0.02 * S), railBarY, bsZ],
                [sx * (railSpan - 0.02 * S), railBarY, railBarZ],
                0.006 * S,
                matMetal,
                { parent: animGroup, embed: 0.006 * S }
            );
        }

        const crockX = -L.cabW * 0.28;
        const crockZ = -L.cabD * 0.22;
        const crockGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.064 * S, 0.025 * S],
            [0.062 * S, 0.138 * S], [0.066 * S, 0.150 * S], [0.052 * S, 0.150 * S],
            [0.048 * S, 0.020 * S], [0, 0.020 * S]
        ], 16);
        const crock = markNamedPart(makeMesh('cab_utensil_crock', crockGeo, matCeramic));
        crock.position.set(crockX, L.cabH - 0.004 * S, crockZ);
        animGroup.add(crock);
        crockGeo.dispose();

        mountSurfaceDecal('cab_crock_label_decal', crock, matLabelDecal, [0.062 * S, 0.062 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.005 * S]
        });

        const spatulaHandle = makeMesh('cab_wooden_spatula_handle', makeRoundedBox(0.014 * S, 0.22 * S, 0.010 * S, 0.004 * S, 1, 2.5), matCounter);
        spatulaHandle.position.set(crockX + 0.012 * S, L.cabH + 0.135 * S, crockZ - 0.006 * S);
        spatulaHandle.rotation.set(0.08, 0.2, -0.14);
        const spatulaHead = makeMesh('cab_wooden_spatula_head', makeRoundedBox(0.042 * S, 0.072 * S, 0.008 * S, 0.004 * S, 1, 2.4), matCounter);
        spatulaHead.position.set(crockX + 0.028 * S, L.cabH + 0.242 * S, crockZ - 0.014 * S);
        spatulaHead.rotation.set(0.08, 0.2, -0.14);
        animGroup.add(spatulaHandle, spatulaHead);
    }

    // Articulated upper utility drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [0, L.drawerCenterY, L.frontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_top_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'cab_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matInner
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = markNamedPart(makeMesh(
        'cab_drawer_front',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.drawerW + 0.022 * S, L.drawerH + 0.014 * S, L.doorThick, 0.036 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' })),
        matBody
    ));
    drawerFront.position.set(0, 0, L.doorThick * 0.5);
    const drawerHandle = makeMesh('cab_drawer_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.018 * S, 0.024 * S, 0.006 * S, 2, 2.5)), matMetal);
    drawerHandle.position.set(0, 0, L.doorThick + 0.016 * S);
    for (const sx of [-1, 1]) {
        const div = makeMesh(`cab_drawer_tray_div_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, L.drawerH * 0.56, L.drawerD - 0.05 * S, 0.003 * S, 1, 2.5), matInner);
        div.position.set(sx * (L.drawerW * 0.18), -L.drawerH * 0.08, -L.drawerD * 0.5);
        const post = makeMesh(`cab_drawer_handle_post_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.4), matMetal);
        post.position.set(sx * 0.062 * S, 0, L.doorThick + 0.006 * S);
        drawerOff.add(div, post);
    }
    drawerOff.add(drawerBox, drawerFront, drawerHandle);

    // Articulated lower double shaker doors (door_l_pivot at +X opens +Y, door_r_pivot at -X opens -Y)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pivotName = `door_${tag}_pivot`;
        const openAngle = sgn * openAmount * L.doorMaxAngle;
        const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.doorHingeX, L.doorCenterY, L.frontZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [0, 105] : [-105, 0] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, openAngle, 0] });
        const leafCenterX = -sgn * (L.doorW * 0.5 + L.doorGap * 0.5);
        const doorLeaf = markNamedPart(makeMesh(
            `cab_door_${tag}_leaf`,
            bakeConvexEdgeHighlight(makeRecessedPanel(L.doorW, L.doorH, L.doorThick, 0.048 * S, 0.011 * S, 0.006 * S, { upAxis: '+z' })),
            matBody
        ));
        doorLeaf.position.set(leafCenterX, 0, L.doorThick * 0.5);

        const handleX = -sgn * (L.doorW - 0.036 * S);
        const handleY = L.doorH * 0.24;
        const handleBar = makeMesh(`cab_door_${tag}_handle`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.13 * S, 0.022 * S, 0.005 * S, 2, 2.5)), matMetal);
        handleBar.position.set(handleX, handleY, L.doorThick + 0.016 * S);
        for (const sy of [-1, 1]) {
            const hPost = makeMesh(`cab_door_${tag}_handle_post_${sy > 0 ? 't' : 'b'}`, makeRoundedBox(0.012 * S, 0.012 * S, 0.022 * S, 0.003 * S, 1, 2.4), matMetal);
            hPost.position.set(handleX, handleY + sy * 0.048 * S, L.doorThick + 0.006 * S);
            const hingeKnuckle = makeMesh(`cab_door_${tag}_hinge_${sy > 0 ? 't' : 'b'}`, makeRoundedBox(0.016 * S, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.4), matMetal);
            hingeKnuckle.position.set(0, sy * (L.doorH * 0.34), 0.002 * S);
            doorOff.add(hPost, hingeKnuckle);
        }
        doorOff.add(doorLeaf, handleBar);
    }

    addSocket('tabletop_center', animGroup, [0, L.cabH, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.shelfTopY, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', drawerOff, [0, -L.drawerH * 0.22, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [L.cabW * 0.24, L.cabH, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(carcass, { name: 'col_cabinet_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(counterMesh, { name: 'col_cabinet_countertop', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}