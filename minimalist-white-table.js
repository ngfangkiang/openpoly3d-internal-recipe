// Asset: minimalist_white_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Minimalist white architectural table with concealed prismatic drawer, optional suspended shelf, and subtle night accent.

export const meta = {
    id: 'minimalist_white_table',
    name: 'Minimalist White Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.92, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'dining_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['table', 'minimalist', 'white', 'furniture', 'interior', 'scandinavian', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pure_matte_white', options: ['pure_matte_white', 'warm_ivory_oak', 'nordic_alabaster'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.45, min: 1.10, max: 1.80, step: 0.10 },
        hasLowerShelf: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pure Matte White', values: { colorway: 'pure_matte_white', accentColor: '', widthSpan: 1.45, hasLowerShelf: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Studio Table', values: { colorway: 'warm_ivory_oak', accentColor: '', widthSpan: 1.10, hasLowerShelf: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Gallery', values: { colorway: 'pure_matte_white', accentColor: '', widthSpan: 1.80, hasLowerShelf: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Ambient Glow', values: { colorway: 'warm_ivory_oak', accentColor: '#FFBA69', widthSpan: 1.55, hasLowerShelf: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Nordic Frame', values: { colorway: 'nordic_alabaster', accentColor: '#7CE7FF', widthSpan: 1.60, hasLowerShelf: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['minimalist_white_chair', 'nordic_pendant_lamp', 'minimalist_sideboard_cabinet', 'ceramic_tabletop_vase_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pure_matte_white', 'warm_ivory_oak', 'nordic_alabaster'], 'pure_matte_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.10, 1.80, 1.45);
    const hasLowerShelf = options.hasLowerShelf !== undefined ? Boolean(options.hasLowerShelf) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasLowerShelf, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        pure_matte_white: { top: '#F4F6F8', legs: '#E9EDF0', metal: '#C4CCD4', felt: '#5E6670', ceramic: '#FAFBFC', glow: '#FFE2B0' },
        warm_ivory_oak: { top: '#F7F3EB', legs: '#DEC7A4', metal: '#D4A857', felt: '#6B7E74', ceramic: '#F2ECE1', glow: '#FFBA69' },
        nordic_alabaster: { top: '#EEF2F6', legs: '#3D444E', metal: '#B8C4D0', felt: '#4C6074', ceramic: '#E3EBF2', glow: '#7CE7FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.pure_matte_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smoothVal = clamp(roleProfile.smoothness, 2.35, 2.65, 2.55);
    const tableW = widthSpan * S;
    const tableH = 0.75 * S;
    const tableD = 0.76 * S;
    const topThick = 0.042 * S;
    const underFrameH = 0.018 * S;
    const apronH = 0.108 * S;
    const apronTopY = tableH - topThick - underFrameH + 0.008 * S;
    const apronY = apronTopY - apronH * 0.5;
    const drawerW = Math.min(0.52 * S, tableW * 0.44);
    const drawerH = apronH - 0.018 * S;
    const drawerD = tableD * 0.56;
    const legX = tableW * 0.5 - 0.085 * S;
    const legZ = tableD * 0.5 - 0.085 * S;
    const stretcherY = 0.18 * S;

    const L = strictLayout({
        S,
        smoothVal,
        hasLowerShelf,
        tableW,
        tableH,
        tableD,
        topThick,
        underFrameH,
        apronH,
        apronTopY,
        apronY,
        legX,
        legZ,
        legH: tableH - topThick + 0.012 * S,
        rLegBot: 0.017 * S,
        rLegTop: 0.028 * S,
        stretcherY,
        drawerW,
        drawerH,
        drawerD,
        drawerStroke: 0.28 * S,
        frontWingW: Math.max(0.08 * S, (tableW - 0.17 * S - drawerW - 0.014 * S) * 0.5),
        shelfW: tableW - 0.22 * S,
        shelfH: 0.028 * S,
        shelfD: tableD * 0.44,
        shelfY: stretcherY + 0.018 * S,
        shelfRecess: 0.012 * S
    });

    const matTop = makeMat('mat_table_top', 'primary_surface', {
        color: pal.top,
        roughness: 0.44,
        metalness: 0.02,
        weathering: 'none',
        aoBottom: 0.88,
        aoTop: 1.0
    });
    const matLegs = makeMat('mat_table_legs', 'wood_natural', {
        color: pal.legs,
        roughness: 0.68,
        metalness: 0.02,
        weathering: 'none'
    });
    const matMetal = makeMat('mat_table_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matFelt = makeMat('mat_table_felt', 'cloth_accent', {
        color: pal.felt,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matCeramic = makeMat('mat_table_ceramic', 'stone_mineral', {
        color: pal.ceramic,
        roughness: 0.16,
        metalness: 0.04,
        aoBottom: 0.86,
        aoTop: 1.0
    });
    const matGlow = makeMat('mat_table_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.04,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.14,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_table_badge', (ctx, w, h) => {
        ctx.fillStyle = '#E6EBEF';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9BA5B0';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#3A424C';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STUDIO · N01', w * 0.5, h * 0.38, w - 28);
        ctx.font = '16px sans-serif';
        ctx.fillStyle = '#6B7580';
        ctx.fillText('MINIMALIST SERIES', w * 0.5, h * 0.72, w - 28);
    }, { width: 256, height: 96, roughness: 0.30, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pure_matte_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_top) matByName.mat_table_top.color.set(p.top);
        if (matByName.mat_table_legs) matByName.mat_table_legs.color.set(p.legs);
        if (matByName.mat_table_metal) matByName.mat_table_metal.color.set(p.metal);
        if (matByName.mat_table_felt) matByName.mat_table_felt.color.set(p.felt);
        if (matByName.mat_table_ceramic) matByName.mat_table_ceramic.color.set(p.ceramic);
        if (matByName.mat_table_glow) {
            matByName.mat_table_glow.color.set(g);
            setDayEmissive(matByName.mat_table_glow, g, 0.14);
            setNightEmissive(matByName.mat_table_glow, g, 1.45);
        }
    });

    const topMesh = markNamedPart(makeMesh(
        'table_top_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.022 * S, 3, L.smoothVal)),
        matTop
    ));
    topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const underFrame = markNamedPart(makeMesh(
        'table_top_underframe',
        makeRoundedBox(L.tableW - 0.055 * S, L.underFrameH, L.tableD - 0.055 * S, 0.008 * S, 2, L.smoothVal),
        matLegs
    ));
    underFrame.position.set(0, L.tableH - L.topThick - L.underFrameH * 0.5 + 0.004 * S, 0);
    animGroup.add(underFrame);

    const grommetRingGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.005 * S], [0.024 * S, 0.006 * S], [0, 0.006 * S]
    ], 16);
    const grommetCapGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.004 * S], [0, 0.004 * S]
    ], 14);
    const grommetX = L.tableW * 0.34;
    const grommetZ = -L.tableD * 0.30;
    const grommetRing = makeMesh('table_cable_grommet_ring', grommetRingGeo, matMetal);
    grommetRing.position.set(grommetX, L.tableH - 0.002 * S, grommetZ);
    const grommetCap = makeMesh('table_cable_grommet_cap', grommetCapGeo, matFelt);
    grommetCap.position.set(grommetX, L.tableH + 0.001 * S, grommetZ);
    animGroup.add(grommetRing, grommetCap);
    grommetRingGeo.dispose();
    grommetCapGeo.dispose();

    const apronBack = markNamedPart(makeMesh(
        'table_apron_back',
        makeRecessedPanel(L.tableW - 0.17 * S, L.apronH, 0.034 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
        matTop
    ));
    apronBack.position.set(0, L.apronY, -L.legZ);
    animGroup.add(apronBack);

    const rearPlaque = makeMesh(
        'table_rear_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.038 * S, 0.008 * S, 0.003 * S, 1, 2.5)),
        matMetal
    );
    mountOnBounds(rearPlaque, apronBack, '-z', 0.002 * S, [L.tableW * 0.22, 0, 0], animGroup);
    mountSurfaceDecal('table_maker_badge', rearPlaque, matBadge, [0.102 * S, 0.030 * S], { face: '-z', surfaceOffset: 0.0045 });

    const cableTray = markNamedPart(makeMesh(
        'table_rear_cable_tray',
        makeRecessedPanel(L.tableW * 0.54, 0.056 * S, 0.072 * S, 0.010 * S, 0.042 * S, 0.004 * S, { upAxis: '+y' }),
        matMetal
    ));
    cableTray.position.set(0, L.apronY - L.apronH * 0.5 - 0.018 * S, -L.legZ + 0.048 * S);
    animGroup.add(cableTray);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const clip = makeMesh(
            `table_rear_clip_${tag}`,
            makeRoundedBox(0.024 * S, 0.026 * S, 0.022 * S, 0.005 * S, 1, 2.5),
            matFelt
        );
        clip.position.set(sgn * (L.tableW * 0.21), L.apronY - L.apronH * 0.5 - 0.006 * S, -L.legZ - 0.012 * S);
        animGroup.add(clip);

        const sideApron = markNamedPart(makeMesh(
            `table_apron_side_${tag}`,
            makeRecessedPanel(0.032 * S, L.apronH, L.tableD - 0.17 * S, 0.020 * S, 0.010 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTop
        ));
        sideApron.position.set(sgn * L.legX, L.apronY, 0);
        animGroup.add(sideApron);

        const frontWing = makeMesh(
            `table_apron_front_${tag}`,
            makeRoundedBox(L.frontWingW, L.apronH, 0.032 * S, 0.007 * S, 2, L.smoothVal),
            matTop
        );
        frontWing.position.set(sgn * (L.drawerW * 0.5 + 0.007 * S + L.frontWingW * 0.5), L.apronY, L.legZ);
        animGroup.add(frontWing);
    }

    const bayHousingD = L.drawerD + 0.03 * S;
    const drawerBayHousing = makeMesh(
        'table_drawer_bay_housing',
        makeRecessedPanel(L.drawerW + 0.028 * S, L.apronH - 0.006 * S, bayHousingD, 0.012 * S, bayHousingD - 0.018 * S, 0.004 * S, { upAxis: '+z' }),
        matLegs
    );
    drawerBayHousing.position.set(0, L.apronY, L.legZ - bayHousingD * 0.5 + 0.010 * S);
    animGroup.add(drawerBayHousing);

    const ledStrip = markNamedPart(makeMesh(
        'table_under_led_strip',
        makeRoundedBox(L.tableW * 0.52, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.4),
        matGlow,
        false
    ));
    ledStrip.position.set(0, L.apronY - L.apronH * 0.5 - 0.004 * S, -L.legZ + 0.006 * S);
    animGroup.add(ledStrip);

    const legGeo = makeLatheProfile([
        [0, 0.012 * S],
        [L.rLegBot, 0.012 * S],
        [L.rLegBot + 0.002 * S, 0.08 * S],
        [L.rLegTop, L.legH],
        [0, L.legH]
    ], 14);
    const glideGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot + 0.003 * S, 0],
        [L.rLegBot + 0.003 * S, 0.018 * S],
        [0, 0.018 * S]
    ], 14);
    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rLegTop + 0.004 * S, 0],
        [L.rLegTop + 0.005 * S, 0.032 * S],
        [0, 0.032 * S]
    ], 14);

    const collarY = L.apronY - L.apronH * 0.5 - 0.020 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legX;
            const lz = sz * L.legZ;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matLegs));
            leg.position.set(lx, 0, lz);
            const glide = makeMesh(`table_glide_${tag}`, glideGeo, matFelt);
            glide.position.set(lx, 0, lz);
            const collar = makeMesh(`table_leg_collar_${tag}`, collarGeo, matMetal);
            collar.position.set(lx, collarY, lz);
            animGroup.add(leg, glide, collar);
        }
        makeStrutBetween(
            `table_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.legX, L.stretcherY, -L.legZ],
            [sx * L.legX, L.stretcherY, L.legZ],
            0.014 * S,
            matMetal,
            { parent: animGroup, embed: 0.016 * S }
        );
    }
    legGeo.dispose();
    glideGeo.dispose();
    collarGeo.dispose();

    if (L.hasLowerShelf) {
        const lowerShelf = markNamedPart(makeMesh(
            'table_lower_shelf',
            makeRecessedPanel(L.shelfW, L.shelfH, L.shelfD, 0.022 * S, L.shelfRecess, 0.006 * S, { upAxis: '+y' }),
            matTop
        ));
        lowerShelf.position.set(0, L.shelfY, -0.02 * S);
        animGroup.add(lowerShelf);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const bz = -0.02 * S + sz * (L.shelfD * 0.34);
                makeStrutBetween(
                    `table_shelf_bracket_${tag}`,
                    [sx * L.legX, L.stretcherY, bz],
                    [sx * (L.shelfW * 0.5 - 0.03 * S), L.shelfY - 0.004 * S, bz],
                    0.010 * S,
                    matMetal,
                    { parent: animGroup, embed: 0.014 * S }
                );
            }
        }
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_center_pivot', animGroup, [0, L.apronY, L.legZ], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'table_drawer_box',
        makeRecessedPanel(L.drawerW - 0.014 * S, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matLegs
    ));
    drawerBox.position.set(0, -0.002 * S, -L.drawerD * 0.5 - 0.006 * S);

    const drawerLiner = makeMesh(
        'table_drawer_liner',
        makeRoundedBox(L.drawerW - 0.056 * S, 0.006 * S, L.drawerD - 0.044 * S, 0.002 * S, 1, 2.4),
        matFelt
    );
    drawerLiner.position.set(0, -L.drawerH * 0.30, -L.drawerD * 0.5 - 0.006 * S);

    const drawerDivider = makeMesh(
        'table_drawer_divider',
        makeRoundedBox(0.012 * S, L.drawerH * 0.55, L.drawerD - 0.048 * S, 0.003 * S, 1, 2.4),
        matTop
    );
    drawerDivider.position.set(-L.drawerW * 0.14, -0.008 * S, -L.drawerD * 0.5 - 0.006 * S);

    const drawerFront = markNamedPart(makeMesh(
        'table_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW, L.apronH - 0.008 * S, 0.022 * S, 0.007 * S, 2, L.smoothVal)),
        matTop
    ));
    drawerFront.position.set(0, 0, 0.008 * S);

    const drawerPull = makeMesh(
        'table_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.014 * S, 0.020 * S, 0.005 * S, 1, 2.6)),
        matMetal
    );
    drawerPull.position.set(0, -L.drawerH * 0.36, 0.022 * S);

    for (const sgn of [-1, 1]) {
        const rail = makeMesh(
            `table_drawer_rail_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.008 * S, 0.016 * S, L.drawerD - 0.02 * S, 0.002 * S, 1, 2.4),
            matMetal
        );
        rail.position.set(sgn * (L.drawerW * 0.5 - 0.004 * S), 0, -L.drawerD * 0.5 - 0.006 * S);
        drawerOff.add(rail);
    }
    drawerOff.add(drawerBox, drawerLiner, drawerDivider, drawerFront, drawerPull);

    const decorX = -L.tableW * 0.33;
    const decorZ = -L.tableD * 0.22;
    const coasterGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.005 * S], [0.064 * S, 0.006 * S], [0, 0.006 * S]
    ], 16);
    const vaseGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.052 * S, 0.048 * S],
        [0.048 * S, 0.098 * S],
        [0.024 * S, 0.145 * S],
        [0.028 * S, 0.168 * S],
        [0.020 * S, 0.168 * S],
        [0.018 * S, 0.142 * S],
        [0, 0.140 * S]
    ], 16);
    const vaseCollarGeo = makeLatheProfile([
        [0, 0], [0.029 * S, 0], [0.029 * S, 0.010 * S], [0, 0.010 * S]
    ], 16);

    const coaster = makeMesh('table_coaster', coasterGeo, matFelt);
    coaster.position.set(decorX, L.tableH - 0.001 * S, decorZ);
    const ceramicVase = markNamedPart(makeMesh('table_ceramic_vase', vaseGeo, matCeramic));
    ceramicVase.position.set(decorX, L.tableH + 0.003 * S, decorZ);
    const vaseCollar = makeMesh('table_vase_collar', vaseCollarGeo, matMetal);
    vaseCollar.position.set(decorX, L.tableH + 0.144 * S, decorZ);
    animGroup.add(coaster, ceramicVase, vaseCollar);
    coasterGeo.dispose();
    vaseGeo.dispose();
    vaseCollarGeo.dispose();

    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [L.tableW * 0.28, L.tableH, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (L.hasLowerShelf) {
        addSocket('slot_2', animGroup, [0, L.shelfY + L.shelfH * 0.5 - L.shelfRecess, -0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }
    addSocket('interior_socket', drawerOff, [0, -0.016 * S, -L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_table_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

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