// Asset: parchment_scroll_cubby | Pack: interior | OpenPoly3D V1.0 Recipe
// Artisan pigeonhole archive cabinet with rolled parchment scrolls, sliding seal drawer, and brass reading lamp.

export const meta = {
    id: 'parchment_scroll_cubby',
    name: 'Parchment Scroll Cubby',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['scroll', 'parchment', 'cubby', 'cabinet', 'archive', 'library', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'oak_verdigris', 'ebony_gilt'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.12, min: 0.88, max: 1.36, step: 0.12 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasReadingLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mahogany Archive Cubby',
            values: { colorway: 'mahogany_brass', widthSpan: 1.12, shelfTiers: 3, hasReadingLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Oak Pigeonhole',
            values: { colorway: 'oak_verdigris', widthSpan: 0.88, shelfTiers: 2, hasReadingLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Ebony Scriptorium',
            values: { colorway: 'ebony_gilt', widthSpan: 1.36, shelfTiers: 4, hasReadingLamp: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Candlelit Night Study',
            values: { colorway: 'mahogany_brass', widthSpan: 1.24, shelfTiers: 3, hasReadingLamp: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Open Scroll Rack',
            values: { colorway: 'oak_verdigris', widthSpan: 1.00, shelfTiers: 4, hasReadingLamp: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['scholar_writing_desk', 'brass_wax_seal_kit', 'rolling_library_ladder', 'illuminated_tome_lectern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeFeatherGeo, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'oak_verdigris', 'ebony_gilt'], 'mahogany_brass');
    const widthSpan = clamp(options.widthSpan, 0.88, 1.36, 1.12);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasReadingLamp = options.hasReadingLamp !== undefined ? Boolean(options.hasReadingLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasReadingLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        mahogany_brass: {
            wood: '#7A4228',
            woodDark: '#4F2918',
            brass: '#D4A24C',
            parchment: '#F2E5C9',
            parchmentAged: '#DFC99B',
            ribbon: '#A82E3A',
            ribbonAlt: '#2C5C8F',
            seal: '#C93B4B',
            shade: '#2B7A57',
            glow: '#FFAE42'
        },
        oak_verdigris: {
            wood: '#B07D4B',
            woodDark: '#7C5430',
            brass: '#789E8E',
            parchment: '#F5EBD6',
            parchmentAged: '#E4D2AE',
            ribbon: '#2F6FD6',
            ribbonAlt: '#3B8C5A',
            seal: '#D4573B',
            shade: '#3C8DAD',
            glow: '#FFE082'
        },
        ebony_gilt: {
            wood: '#353238',
            woodDark: '#232026',
            brass: '#E0B556',
            parchment: '#EDE2C8',
            parchmentAged: '#D6C298',
            ribbon: '#8F2D56',
            ribbonAlt: '#C97B2B',
            seal: '#B8293D',
            shade: '#A33A48',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;

    const colCount = widthSpan <= 0.96 ? 3 : widthSpan >= 1.22 ? 5 : 4;
    const cabW = widthSpan * S;
    const cabD = 0.46 * S;
    const wallT = 0.036 * S;
    const divT = 0.020 * S;
    const legH = 0.13 * S;
    const baseH = 0.25 * S;
    const counterThick = 0.042 * S;
    const tierH = 0.215 * S;
    const cubbyBodyH = shelfTiers * tierH + (shelfTiers + 1) * divT;
    const counterBotY = legH + baseH;
    const counterTopY = counterBotY + counterThick;
    const cubbyTopY = counterTopY + cubbyBodyH;
    const crownH = 0.078 * S;
    const topDeckY = cubbyTopY + crownH;

    const L = strictLayout({
        S,
        colCount,
        shelfTiers,
        hasReadingLamp: hasReadingLamp ? 1 : 0,
        smooth: roleProfile.smoothness || 2.4,
        cabW,
        cabD,
        wallT,
        divT,
        legH,
        baseH,
        counterThick,
        counterBotY,
        counterTopY,
        tierH,
        cubbyBodyH,
        cubbyTopY,
        crownH,
        topDeckY,
        innerW: cabW - wallT * 2,
        drawerW: cabW - wallT * 2 - 0.024 * S,
        drawerH: baseH - 0.056 * S,
        drawerD: cabD - 0.08 * S,
        drawerStroke: 0.26 * S,
        drawerCenterY: legH + baseH * 0.5
    });

    const matWood = makeMat('mat_cubby_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.03,
        weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_cubby_wood_dark', 'wood_natural', {
        color: pal.woodDark,
        roughness: 0.78,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_cubby_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matParchment = makeMat('mat_scroll_parchment', 'primary_surface', {
        color: pal.parchment,
        roughness: 0.86,
        metalness: 0.01,
        microKind: 'cloth'
    });
    const matParchmentAged = makeMat('mat_scroll_aged', 'secondary_trim', {
        color: pal.parchmentAged,
        roughness: 0.88,
        metalness: 0.01,
        microKind: 'cloth'
    });
    const matRibbon = makeMat('mat_scroll_ribbon', 'cloth_accent', {
        color: pal.ribbon,
        roughness: 0.74,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matRibbonAlt = makeMat('mat_scroll_ribbon_alt', 'cloth_accent', {
        color: pal.ribbonAlt,
        roughness: 0.74,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matSeal = makeMat('mat_wax_seal', 'secondary_trim', {
        color: pal.seal,
        roughness: 0.34,
        metalness: 0.06
    });
    const matShade = makeMat('mat_lamp_shade', 'glass_clear', {
        color: pal.shade,
        roughness: 0.14,
        metalness: 0.10,
        transparent: true,
        opacity: 0.84,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matInkGlass = makeMat('mat_inkwell_glass', 'glass_clear', {
        color: '#2A3E52',
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.76,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: pal.glow,
        roughness: 0.14,
        metalness: 0.04,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const headerDecalMat = makeCanvasDecal('decal_archive_header', (ctx, w, h) => {
        ctx.fillStyle = '#2B1D12';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D8AE5A';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#9C7834';
        ctx.lineWidth = 2;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#F5DFAA';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCHIVE SCROLLS', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.32 });

    const drawerLabelMat = makeCanvasDecal('decal_drawer_label', (ctx, w, h) => {
        ctx.fillStyle = '#F4E8CE';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4C28';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#3A2312';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEALS & INK', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 96, roughness: 0.78, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        if (matByName.mat_cubby_wood) matByName.mat_cubby_wood.color.set(p.wood);
        if (matByName.mat_cubby_wood_dark) matByName.mat_cubby_wood_dark.color.set(p.woodDark);
        if (matByName.mat_cubby_brass) matByName.mat_cubby_brass.color.set(p.brass);
        if (matByName.mat_scroll_parchment) matByName.mat_scroll_parchment.color.set(p.parchment);
        if (matByName.mat_scroll_aged) matByName.mat_scroll_aged.color.set(p.parchmentAged);
        if (matByName.mat_scroll_ribbon) matByName.mat_scroll_ribbon.color.set(p.ribbon);
        if (matByName.mat_scroll_ribbon_alt) matByName.mat_scroll_ribbon_alt.color.set(p.ribbonAlt);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.seal);
        if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_lamp_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_lamp_glow, p.glow, 1.65);
        }
    });

    // 1. Turned Feet & Lower Plinth Base
    const footGeo = makeLatheProfile([
        [0, 0],
        [0.026 * S, 0],
        [0.036 * S, 0.028 * S],
        [0.044 * S, 0.068 * S],
        [0.034 * S, 0.105 * S],
        [0.042 * S, L.legH + 0.015 * S],
        [0, L.legH + 0.015 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.028 * S, 0],
        [0.038 * S, 0.032 * S],
        [0, 0.032 * S]
    ], 10);

    const footX = L.cabW * 0.5 - 0.072 * S;
    const footZ = L.cabD * 0.5 - 0.068 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = markNamedPart(makeMesh(`cubby_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(sx * footX, 0, sz * footZ);
            const fer = makeMesh(`cubby_foot_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * footX, 0, sz * footZ);
            animGroup.add(foot, fer);
        }
    }
    footGeo.dispose();
    ferruleGeo.dispose();

    const plinthFloor = markNamedPart(makeMesh(
        'cubby_plinth_floor',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016 * S, 0.034 * S, L.cabD + 0.016 * S, 0.008 * S, 2, L.smooth)),
        matWoodDark
    ));
    plinthFloor.position.set(0, L.legH + 0.017 * S, 0);
    animGroup.add(plinthFloor);

    // Lower drawer chest housing (hollow front cavity for drawer)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const baseSide = makeMesh(
            `cubby_base_side_${tag}`,
            makeRoundedBox(L.wallT, L.baseH - 0.024 * S, L.cabD - 0.008 * S, 0.007 * S, 2, L.smooth),
            matWood
        );
        baseSide.position.set(sgn * (L.cabW * 0.5 - L.wallT * 0.5), L.legH + L.baseH * 0.5 + 0.008 * S, 0);
        animGroup.add(baseSide);
    }

    const baseBack = makeMesh(
        'cubby_base_back',
        makeRecessedPanel(L.cabW - L.wallT * 1.4, L.baseH - 0.024 * S, 0.032 * S, 0.028 * S, 0.014 * S, 0.005 * S),
        matWoodDark
    );
    baseBack.rotation.y = Math.PI;
    baseBack.position.set(0, L.legH + L.baseH * 0.5 + 0.008 * S, -L.cabD * 0.5 + 0.018 * S);
    animGroup.add(baseBack);

    // 2. Sliding Supply Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_supply_pivot',
        animGroup,
        [0, L.drawerCenterY + 0.006 * S, L.cabD * 0.5 - 0.018 * S],
        {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] },
            defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'cubby_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = markNamedPart(makeMesh(
        'cubby_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, L.smooth)),
        matWood
    ));
    drawerFront.position.set(0, 0, 0.010 * S);
    drawerOff.add(drawerBox, drawerFront);

    // Drawer twin brass cup pulls & center label holder
    const pullOffsetX = Math.min(L.drawerW * 0.30, 0.28 * S);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pullPlate = makeMesh(
            `cubby_drawer_pull_plate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.036 * S, 0.010 * S, 0.004 * S, 1, 2.4)),
            matBrass
        );
        pullPlate.position.set(sgn * pullOffsetX, 0, 0.025 * S);
        const pullBar = makeMesh(
            `cubby_drawer_pull_bar_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5)),
            matBrass
        );
        pullBar.position.set(sgn * pullOffsetX, -0.004 * S, 0.034 * S);
        drawerOff.add(pullPlate, pullBar);
    }

    const labelFrame = makeMesh(
        'cubby_drawer_label_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.056 * S, 0.010 * S, 0.003 * S, 1, 2.4)),
        matBrass
    );
    mountOnBounds(labelFrame, drawerFront, '+z', 0.002 * S, [0, 0, 0], drawerOff);
    mountSurfaceDecal('cubby_drawer_label_decal', labelFrame, drawerLabelMat, [0.122 * S, 0.040 * S], {
        face: '+z',
        surfaceOffset: 0.004 * S,
        parent: drawerOff
    });

    // Interior drawer contents (wax sticks, brass signet stamp, spare tied scroll)
    const drawerFloorY = -L.drawerH * 0.34;
    for (let i = 0; i < 2; i++) {
        const stick = makeMesh(
            `drawer_wax_stick_${i}`,
            makeRoundedBox(0.11 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5),
            matSeal
        );
        stick.position.set(-L.drawerW * 0.24, drawerFloorY + 0.008 * S, -L.drawerD * (0.28 + i * 0.14));
        stick.rotation.y = (i === 0 ? 0.08 : -0.05);
        drawerOff.add(stick);
    }
    const stampGeo = makeLatheProfile([
        [0, 0],
        [0.020 * S, 0],
        [0.020 * S, 0.012 * S],
        [0.008 * S, 0.026 * S],
        [0.015 * S, 0.058 * S],
        [0.011 * S, 0.072 * S],
        [0, 0.072 * S]
    ], 10);
    const signetStamp = makeMesh('drawer_signet_stamp', stampGeo, matBrass);
    signetStamp.position.set(-L.drawerW * 0.04, drawerFloorY, -L.drawerD * 0.35);
    drawerOff.add(signetStamp);
    stampGeo.dispose();

    const spareScrollGeo = makeLatheProfile([
        [0, 0],
        [0.024 * S, 0],
        [0.025 * S, 0.24 * S],
        [0, 0.24 * S]
    ], 8);
    const spareScroll = makeMesh('drawer_spare_scroll', spareScrollGeo, matParchment);
    spareScroll.rotation.z = Math.PI * 0.5;
    spareScroll.position.set(L.drawerW * 0.28, drawerFloorY + 0.024 * S, -L.drawerD * 0.38);
    drawerOff.add(spareScroll);
    spareScrollGeo.dispose();

    // 3. Sorting Ledge / Countertop
    const counterLedge = markNamedPart(makeMesh(
        'cubby_sorting_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.052 * S, L.counterThick, L.cabD + 0.056 * S, 0.012 * S, 2, L.smooth)),
        matWood
    ));
    counterLedge.position.set(0, L.counterBotY + L.counterThick * 0.5, 0.014 * S);
    animGroup.add(counterLedge);

    for (const sgn of [-1, 1]) {
        const cornerGuard = makeMesh(
            `cubby_ledge_guard_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.counterThick + 0.006 * S, 0.044 * S, 0.006 * S, 1, 2.5)),
            matBrass
        );
        cornerGuard.position.set(sgn * (L.cabW * 0.5 + 0.012 * S), L.counterBotY + L.counterThick * 0.5, L.cabD * 0.5 + 0.026 * S);
        animGroup.add(cornerGuard);
    }

    // 4. Upper Pigeonhole Cubby Carcass & Paneled Back/Sides
    const cubbyMidY = L.counterTopY + L.cubbyBodyH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = markNamedPart(makeMesh(
            `cubby_side_wall_${tag}`,
            makeRoundedBox(L.wallT, L.cubbyBodyH, L.cabD, 0.007 * S, 2, L.smooth),
            matWood
        ));
        sideWall.position.set(sgn * (L.cabW * 0.5 - L.wallT * 0.5), cubbyMidY, 0);
        animGroup.add(sideWall);

        // Exterior recessed decorative side paneling
        const sidePanel = makeMesh(
            `cubby_side_wainscot_${tag}`,
            makeRecessedPanel(0.016 * S, L.cubbyBodyH - 0.08 * S, L.cabD - 0.09 * S, 0.026 * S, 0.010 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWoodDark
        );
        sidePanel.position.set(sgn * (L.cabW * 0.5 + 0.004 * S), cubbyMidY, 0);
        animGroup.add(sidePanel);
    }

    // Rear paneled back wall (detailed BACK 3/4 view)
    const backPanel = markNamedPart(makeMesh(
        'cubby_back_panel',
        makeRecessedPanel(L.cabW - L.wallT * 1.1, L.cubbyBodyH, 0.032 * S, 0.044 * S, 0.016 * S, 0.006 * S),
        matWoodDark
    ));
    backPanel.rotation.y = Math.PI;
    backPanel.position.set(0, cubbyMidY, -L.cabD * 0.5 + 0.016 * S);
    animGroup.add(backPanel);

    // Rear brass wall-anchor cleats & center stile
    const backStile = makeMesh(
        'cubby_back_center_stile',
        makeRoundedBox(0.046 * S, L.cubbyBodyH - 0.06 * S, 0.014 * S, 0.004 * S, 1, 2.5),
        matWood
    );
    backStile.position.set(0, cubbyMidY, -L.cabD * 0.5 + 0.004 * S);
    animGroup.add(backStile);

    for (const sgn of [-1, 1]) {
        const bracket = makeMesh(
            `cubby_rear_bracket_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
            matBrass
        );
        bracket.position.set(sgn * (L.cabW * 0.34), L.cubbyTopY - 0.06 * S, -L.cabD * 0.5 - 0.004 * S);
        animGroup.add(bracket);
    }

    // Horizontal shelves & front brass index strips
    const shelfD = L.cabD - 0.026 * S;
    for (let r = 0; r <= L.shelfTiers; r++) {
        const sy = L.counterTopY + L.divT * 0.5 + r * (L.tierH + L.divT);
        const shelf = makeMesh(
            `cubby_shelf_${r}`,
            makeRoundedBox(L.innerW + 0.012 * S, L.divT, shelfD, 0.004 * S, 1, 2.5),
            matWood
        );
        shelf.position.set(0, sy, 0.006 * S);
        animGroup.add(shelf);

        if (r < L.shelfTiers) {
            const trimStrip = makeMesh(
                `cubby_shelf_trim_${r}`,
                makeRoundedBox(L.innerW - 0.008 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.5),
                matBrass
            );
            trimStrip.position.set(0, sy, L.cabD * 0.5 - 0.004 * S);
            animGroup.add(trimStrip);
        }
    }

    // Vertical pigeonhole dividers
    const cellW = (L.innerW - (L.colCount - 1) * L.divT) / L.colCount;
    for (let c = 1; c < L.colCount; c++) {
        const dx = -L.innerW * 0.5 + c * cellW + (c - 0.5) * L.divT;
        const divider = makeMesh(
            `cubby_divider_${c}`,
            makeRoundedBox(L.divT, L.cubbyBodyH - L.divT, shelfD - 0.008 * S, 0.004 * S, 1, 2.5),
            matWoodDark
        );
        divider.position.set(dx, cubbyMidY, 0.004 * S);
        animGroup.add(divider);
    }

    // 5. Populated Rolled Parchment Scrolls in Cubby Pigeonholes
    const rScroll = 0.025 * S;
    const scrollLen = L.cabD - 0.03 * S;
    const scrollGeo = makeLatheProfile([
        [0, 0],
        [rScroll * 0.55, 0],
        [rScroll * 0.55, 0.012 * S],
        [rScroll, 0.004 * S],
        [rScroll, scrollLen - 0.004 * S],
        [rScroll * 0.55, scrollLen - 0.012 * S],
        [rScroll * 0.55, scrollLen],
        [0, scrollLen]
    ], 8);
    const ribbonGeo = makeLatheProfile([
        [rScroll * 0.96, 0],
        [rScroll * 1.12, 0.004 * S],
        [rScroll * 1.12, 0.022 * S],
        [rScroll * 0.96, 0.026 * S]
    ], 8);
    const sealGeo = makeLatheProfile([
        [0, 0],
        [0.014 * S, 0],
        [0.016 * S, 0.004 * S],
        [0.012 * S, 0.009 * S],
        [0, 0.009 * S]
    ], 8);

    let scrollIdx = 0;
    for (let r = 0; r < L.shelfTiers; r++) {
        const shelfTopY = L.counterTopY + L.divT + r * (L.tierH + L.divT);
        for (let c = 0; c < L.colCount; c++) {
            const cellCenterX = -L.innerW * 0.5 + (c + 0.5) * cellW + c * L.divT;
            const rollPick = rand();
            // Leave one occasional cell sparse for lived-in rhythm
            const isSparse = (r === L.shelfTiers - 1 && c === L.colCount - 1) ? true : rollPick < 0.14;
            const count = isSparse ? 1 : (rollPick > 0.52 && cellW > rScroll * 4.4 ? 3 : 2);

            const offsets = count === 3
                ? [[-rScroll * 1.08, 0], [rScroll * 1.08, 0], [0, rScroll * 1.82]]
                : count === 2
                    ? [[-rScroll * 1.04, 0], [rScroll * 1.04, 0]]
                    : [[(rand() - 0.5) * 0.02 * S, 0]];

            for (let k = 0; k < offsets.length; k++) {
                const [ox, oy] = offsets[k];
                const zProtrude = (0.018 + rand() * 0.036) * S;
                const yawTilt = (rand() - 0.5) * 0.055;
                const paperMat = (scrollIdx % 3 === 0) ? matParchmentAged : matParchment;
                const ribMat = (scrollIdx % 2 === 0) ? matRibbon : matRibbonAlt;

                const sx = cellCenterX + ox;
                const sy = shelfTopY + rScroll + oy - 0.002 * S;
                const szStart = -L.cabD * 0.5 + 0.042 * S + zProtrude;

                const scrollMesh = makeMesh(`parchment_scroll_${scrollIdx}`, scrollGeo, paperMat);
                scrollMesh.rotation.set(Math.PI * 0.5, yawTilt, 0);
                scrollMesh.position.set(sx, sy, szStart);
                animGroup.add(scrollMesh);

                const ribMesh = makeMesh(`scroll_ribbon_${scrollIdx}`, ribbonGeo, ribMat);
                ribMesh.rotation.set(Math.PI * 0.5, yawTilt, 0);
                ribMesh.position.set(sx, sy, szStart + scrollLen * 0.72);
                animGroup.add(ribMesh);

                if (k === offsets.length - 1) {
                    const sealMesh = makeMesh(`scroll_wax_seal_${scrollIdx}`, sealGeo, matSeal);
                    sealMesh.position.set(sx, sy + rScroll * 1.04, szStart + scrollLen * 0.75);
                    animGroup.add(sealMesh);
                }
                scrollIdx++;
            }
        }
    }
    scrollGeo.dispose();
    ribbonGeo.dispose();
    sealGeo.dispose();

    // 6. Crown Cornice, Archive Plaque & Top Brass Gallery Rail
    const crownFrieze = markNamedPart(makeMesh(
        'cubby_crown_frieze',
        makeRoundedBox(L.cabW + 0.028 * S, L.crownH * 0.58, L.cabD + 0.024 * S, 0.008 * S, 2, L.smooth),
        matWoodDark
    ));
    crownFrieze.position.set(0, L.cubbyTopY + L.crownH * 0.29, 0.004 * S);
    animGroup.add(crownFrieze);

    const crownCap = markNamedPart(makeMesh(
        'cubby_crown_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.068 * S, L.crownH * 0.44, L.cabD + 0.064 * S, 0.012 * S, 2, L.smooth)),
        matWood
    ));
    crownCap.position.set(0, L.topDeckY - L.crownH * 0.22, 0.006 * S);
    animGroup.add(crownCap);

    // Front archive nameplate plaque on crown frieze
    const plaqueW = Math.min(L.cabW * 0.46, 0.44 * S);
    const plaqueH = L.crownH * 0.50;
    const plaqueFrame = makeMesh(
        'cubby_archive_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.004 * S, 1, 2.4)),
        matBrass
    );
    mountOnBounds(plaqueFrame, crownFrieze, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('cubby_archive_plaque_decal', plaqueFrame, headerDecalMat, [plaqueW * 0.88, plaqueH * 0.78], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // Brass top gallery rail (3 sides: left, back, right)
    const railH = 0.068 * S;
    const railX = L.cabW * 0.5 - 0.016 * S;
    const railZf = L.cabD * 0.5 - 0.016 * S;
    const railZb = -L.cabD * 0.5 + 0.016 * S;
    const postPts = [
        [-railX, railZf], [-railX, railZb],
        [railX, railZf], [railX, railZb],
        [0, railZb]
    ];
    for (let i = 0; i < postPts.length; i++) {
        const [px, pz] = postPts[i];
        makeStrutBetween(
            `cubby_gallery_post_${i}`,
            [px, L.topDeckY - 0.006 * S, pz],
            [px, L.topDeckY + railH, pz],
            0.007 * S,
            matBrass,
            { parent: animGroup, embed: 0.006 * S }
        );
    }
    const railY = L.topDeckY + railH - 0.012 * S;
    makeStrutBetween('cubby_gallery_rail_back', [-railX, railY, railZb], [railX, railY, railZb], 0.006 * S, matBrass, { parent: animGroup });
    makeStrutBetween('cubby_gallery_rail_l', [railX, railY, railZb], [railX, railY, railZf], 0.006 * S, matBrass, { parent: animGroup });
    makeStrutBetween('cubby_gallery_rail_r', [-railX, railY, railZb], [-railX, railY, railZf], 0.006 * S, matBrass, { parent: animGroup });

    // 7. Top Props: Brass Banker's Reading Lamp & Archivist Inkwell + Quill
    if (hasReadingLamp) {
        const lampX = -L.cabW * 0.28;
        const lampZ = -0.02 * S;
        const lampBaseGeo = makeLatheProfile([
            [0, 0],
            [0.072 * S, 0],
            [0.068 * S, 0.014 * S],
            [0.048 * S, 0.028 * S],
            [0.022 * S, 0.044 * S],
            [0, 0.044 * S]
        ], 12);
        const lampBase = markNamedPart(makeMesh('cubby_lamp_base', lampBaseGeo, matBrass));
        lampBase.position.set(lampX, L.topDeckY - 0.004 * S, lampZ);
        animGroup.add(lampBase);
        lampBaseGeo.dispose();

        makeStrutBetween(
            'cubby_lamp_stem_low',
            [lampX, L.topDeckY + 0.036 * S, lampZ],
            [lampX - 0.025 * S, L.topDeckY + 0.20 * S, lampZ - 0.025 * S],
            0.010 * S,
            matBrass,
            { parent: animGroup }
        );
        makeStrutBetween(
            'cubby_lamp_stem_up',
            [lampX - 0.025 * S, L.topDeckY + 0.20 * S, lampZ - 0.025 * S],
            [lampX + 0.035 * S, L.topDeckY + 0.28 * S, lampZ + 0.045 * S],
            0.009 * S,
            matBrass,
            { parent: animGroup }
        );

        const shadeHead = markNamedPart(makeMesh(
            'cubby_lamp_shade',
            makeRoundedBox(0.19 * S, 0.068 * S, 0.115 * S, 0.022 * S, 2, 2.3),
            matShade
        ));
        shadeHead.position.set(lampX + 0.045 * S, L.topDeckY + 0.27 * S, lampZ + 0.062 * S);
        shadeHead.rotation.set(0.28, 0.18, -0.08);
        animGroup.add(shadeHead);

        const rBulb = 0.024 * S;
        const lampBulb = makeMesh('cubby_lamp_bulb', new THREE.SphereGeometry(rBulb, 8, 6), matGlow, false);
        lampBulb.position.set(lampX + 0.045 * S, L.topDeckY + 0.242 * S, lampZ + 0.068 * S);
        animGroup.add(lampBulb);

        // Asymmetric right-side inkwell, quill feather & ledger stack
        const inkX = L.cabW * 0.26;
        const inkZ = 0.04 * S;
        const inkBodyGeo = makeLatheProfile([
            [0, 0],
            [0.032 * S, 0],
            [0.036 * S, 0.024 * S],
            [0.022 * S, 0.048 * S],
            [0.018 * S, 0.062 * S],
            [0, 0.062 * S]
        ], 10);
        const inkwell = makeMesh('cubby_inkwell', inkBodyGeo, matInkGlass);
        inkwell.position.set(inkX, L.topDeckY - 0.003 * S, inkZ);
        const inkCollar = makeMesh('cubby_inkwell_collar', makeRoundedBox(0.038 * S, 0.014 * S, 0.038 * S, 0.006 * S, 1, 2.5), matBrass);
        inkCollar.position.set(inkX, L.topDeckY + 0.056 * S, inkZ);
        animGroup.add(inkwell, inkCollar);
        inkBodyGeo.dispose();

        const quillGeo = makeFeatherGeo(0.18 * S, 0.034 * S, 0.006 * S, { droop: 0.018 * S, side: 'r', style: 'avian_organic' });
        const quillMesh = makeMesh('cubby_quill_feather', quillGeo, matParchment);
        quillMesh.position.set(inkX, L.topDeckY + 0.048 * S, inkZ);
        quillMesh.rotation.set(-1.18, 0.45, -0.22);
        animGroup.add(quillMesh);
        quillGeo.dispose();

        // Small stacked archive ledger books
        const book1 = makeMesh('cubby_top_ledger_1', makeRoundedBox(0.18 * S, 0.032 * S, 0.23 * S, 0.006 * S, 1, 2.5), matRibbon);
        book1.position.set(L.cabW * 0.06, L.topDeckY + 0.015 * S, -0.02 * S);
        book1.rotation.y = 0.07;
        const book2 = makeMesh('cubby_top_ledger_2', makeRoundedBox(0.16 * S, 0.026 * S, 0.21 * S, 0.005 * S, 1, 2.5), matRibbonAlt);
        book2.position.set(L.cabW * 0.06, L.topDeckY + 0.043 * S, -0.02 * S);
        book2.rotation.y = -0.09;
        animGroup.add(book1, book2);
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.topDeckY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, L.counterTopY, L.cabD * 0.5 + 0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });

    addAutoCollider(animGroup, { name: 'col_cubby_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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