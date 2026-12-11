// Asset: cafe_shelf_unit | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'cafe_shelf_unit',
    name: 'Artisan Cafe Shelf Unit',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_display', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['cafe', 'shelf', 'cabinet', 'retail', 'coffee', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'espresso_oak', options: ['espresso_oak', 'matcha_birch', 'bistro_iron'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.35, min: 1.05, max: 1.65, step: 0.15 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasMenuHeader: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Espresso Oak Barista', values: { colorway: 'espresso_oak', widthSpan: 1.35, shelfTiers: 3, hasMenuHeader: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Matcha Shelf', values: { colorway: 'matcha_birch', widthSpan: 1.05, shelfTiers: 2, hasMenuHeader: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Bistro Open', values: { colorway: 'bistro_iron', widthSpan: 1.65, shelfTiers: 4, hasMenuHeader: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Roastery Glow', values: { colorway: 'espresso_oak', widthSpan: 1.50, shelfTiers: 3, hasMenuHeader: true, openAmount: 0.35, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Nordic Open Rack', values: { colorway: 'matcha_birch', widthSpan: 1.20, shelfTiers: 4, hasMenuHeader: false, openAmount: 0.20, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cafe_espresso_counter', 'cafe_bistro_table_set', 'cafe_pastry_display_case', 'cafe_menu_aframe_board'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['espresso_oak', 'matcha_birch', 'bistro_iron'], 'espresso_oak');
    const widthSpan = clamp(options.widthSpan, 1.05, 1.65, 1.35);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasMenuHeader = options.hasMenuHeader !== undefined ? Boolean(options.hasMenuHeader) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasMenuHeader, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        espresso_oak: {
            wood: '#8D5B34', woodDark: '#5A381F', frame: '#2E333B', brass: '#D4A24C',
            ceramic: '#F5EFE4', accentCeramic: '#3B6E5C', basket: '#C79F6B',
            chalk: '#252B2A', liquid: '#6E3219', glow: '#FF9E2C'
        },
        matcha_birch: {
            wood: '#D9BC91', woodDark: '#A8865A', frame: '#4A545C', brass: '#C8A662',
            ceramic: '#FAF7F0', accentCeramic: '#6C9A67', basket: '#D8B98E',
            chalk: '#2D3A34', liquid: '#8B4A24', glow: '#FFE599'
        },
        bistro_iron: {
            wood: '#63432D', woodDark: '#3E291B', frame: '#22262E', brass: '#B8C4D0',
            ceramic: '#EAE6DF', accentCeramic: '#B8443C', basket: '#A67F52',
            chalk: '#1F2329', liquid: '#542614', glow: '#FFAD42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.espresso_oak;

    const unitW = widthSpan * S;
    const unitD = 0.50 * S;
    const legH = 0.14 * S;
    const counterThick = 0.048 * S;
    const counterY = 0.78 * S;
    const cabH = counterY - counterThick - legH;
    const tierGap = 0.30 * S;
    const firstShelfY = counterY + 0.34 * S;
    const topFrameY = firstShelfY + (shelfTiers - 1) * tierGap + 0.18 * S;

    const L = strictLayout({
        S,
        unitW,
        unitD,
        legH,
        counterThick,
        counterY,
        cabW: unitW - 0.04 * S,
        cabH,
        cabD: unitD - 0.04 * S,
        drawerH: 0.135 * S,
        drawerD: unitD - 0.10 * S,
        drawerStroke: 0.24 * S,
        doorH: cabH - 0.135 * S - 0.045 * S,
        shelfTiers,
        tierGap,
        firstShelfY,
        topFrameY,
        shelfD: 0.32 * S,
        shelfThick: 0.030 * S,
        postW: 0.032 * S,
        headerH: 0.24 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_cafe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_cafe_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_cafe_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_cafe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_cafe_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.42, metalness: 0.04
    });
    const matCeramicAccent = makeMat('mat_cafe_ceramic_accent', 'primary_surface', {
        color: pal.accentCeramic, roughness: 0.44, metalness: 0.04
    });
    const matCork = makeMat('mat_cafe_cork', 'wood_natural', {
        color: '#B88D5E', roughness: 0.88, metalness: 0.0, microKind: 'cork'
    });
    const matBasket = makeMat('mat_cafe_basket', 'cloth_accent', {
        color: pal.basket, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_cafe_glass', 'glass_clear', {
        color: '#DDF2FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matLiquid = makeMat('mat_cafe_liquid', 'primary_surface', {
        color: pal.liquid, roughness: 0.16, metalness: 0.06
    });
    const matPastry = makeMat('mat_cafe_pastry', 'organic_skin', {
        color: '#D99142', roughness: 0.58, metalness: 0.02
    });
    const matPlant = makeMat('mat_cafe_plant', 'organic_skin', {
        color: '#4F8F4A', roughness: 0.62, metalness: 0.02
    });
    const matChalk = makeMat('mat_cafe_chalk', 'stone_mineral', {
        color: pal.chalk, roughness: 0.88, metalness: 0.02
    });
    const matGlow = makeMat('mat_cafe_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.espresso_oak;
        if (matByName.mat_cafe_wood) matByName.mat_cafe_wood.color.set(p.wood);
        if (matByName.mat_cafe_wood_dark) matByName.mat_cafe_wood_dark.color.set(p.woodDark);
        if (matByName.mat_cafe_frame) matByName.mat_cafe_frame.color.set(p.frame);
        if (matByName.mat_cafe_brass) matByName.mat_cafe_brass.color.set(p.brass);
        if (matByName.mat_cafe_ceramic) matByName.mat_cafe_ceramic.color.set(p.ceramic);
        if (matByName.mat_cafe_ceramic_accent) matByName.mat_cafe_ceramic_accent.color.set(p.accentCeramic);
        if (matByName.mat_cafe_basket) matByName.mat_cafe_basket.color.set(p.basket);
        if (matByName.mat_cafe_chalk) matByName.mat_cafe_chalk.color.set(p.chalk);
        if (matByName.mat_cafe_liquid) matByName.mat_cafe_liquid.color.set(p.liquid);
        if (matByName.mat_cafe_glow) {
            matByName.mat_cafe_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_cafe_glow, p.glow, 0.20);
            setNightEmissive(matByName.mat_cafe_glow, p.glow, 1.55);
        }
    });

    // ---- 1. LOWER CABINET BASE, LEGS & APRON ----
    const legGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.020 * S, 0.04 * S], [0.030 * S, L.legH + 0.018 * S], [0, L.legH + 0.018 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.0185 * S, 0], [0.022 * S, 0.048 * S], [0, 0.048 * S]
    ], 10);
    const legOffsetX = L.cabW * 0.5 - 0.065 * S;
    const legOffsetZ = L.cabD * 0.5 - 0.065 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`cabinet_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(sx * legOffsetX, 0, sz * legOffsetZ);
            const fer = makeMesh(`cabinet_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * legOffsetX, 0, sz * legOffsetZ);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `cabinet_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legOffsetX, 0.075 * S, -legOffsetZ],
            [sx * legOffsetX, 0.075 * S, legOffsetZ],
            0.013 * S, matFrame, { parent: animGroup, embed: 0.014 * S }
        );
    }
    makeStrutBetween('cabinet_rear_stretcher', [-legOffsetX, 0.075 * S, -legOffsetZ], [legOffsetX, 0.075 * S, -legOffsetZ], 0.013 * S, matFrame, { parent: animGroup, embed: 0.014 * S });
    legGeo.dispose();
    ferruleGeo.dispose();

    const plinthH = 0.036 * S;
    const cabPlinth = makeMesh('cabinet_base_plinth', makeRoundedBox(L.cabW - 0.012 * S, plinthH, L.cabD - 0.012 * S, 0.008 * S, 2, L.smooth), matWoodDark);
    cabPlinth.position.set(0, L.legH + plinthH * 0.5 - 0.006 * S, 0);
    animGroup.add(cabPlinth);

    const cabCenterY = L.legH + L.cabH * 0.5;
    const carcassWall = 0.030 * S;
    const cabRecessD = L.cabD - 0.045 * S;
    const cabBody = markNamedPart(makeMesh(
        'cabinet_carcass',
        makeRecessedPanel(L.cabW, L.cabH, L.cabD, carcassWall, cabRecessD, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    cabBody.position.set(0, cabCenterY, 0);
    animGroup.add(cabBody);

    // Interior divider, horizontal drawer rail, and interior shelf inside recessed cabinet cavity
    const drawerRailY = L.legH + L.cabH - L.drawerH - 0.022 * S;
    const drawerRail = makeMesh('cabinet_drawer_rail', makeRoundedBox(L.cabW - carcassWall * 1.8, 0.024 * S, L.cabD - 0.055 * S, 0.005 * S, 1, 2.5), matWoodDark);
    drawerRail.position.set(0, drawerRailY, -0.008 * S);

    const lowerBayH = drawerRailY - (L.legH + carcassWall);
    const centerDivider = makeMesh('cabinet_center_divider', makeRoundedBox(0.026 * S, lowerBayH, L.cabD - 0.068 * S, 0.005 * S, 1, 2.5), matWoodDark);
    centerDivider.position.set(0, L.legH + carcassWall + lowerBayH * 0.5, -0.014 * S);

    const innerShelf = makeMesh('cabinet_inner_shelf', makeRoundedBox(L.cabW - carcassWall * 2.1, 0.020 * S, L.cabD - 0.09 * S, 0.004 * S, 1, 2.5), matWood);
    innerShelf.position.set(0, L.legH + carcassWall + lowerBayH * 0.48, -0.022 * S);
    animGroup.add(drawerRail, centerDivider, innerShelf);

    // Rear wainscoting & ventilation louver detail (-Z face)
    const rearPanel = markNamedPart(makeMesh(
        'cabinet_rear_wainscot',
        makeRecessedPanel(L.cabW - 0.06 * S, L.cabH - 0.06 * S, 0.022 * S, 0.032 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    rearPanel.position.set(0, cabCenterY, -L.cabD * 0.5 - 0.006 * S);
    animGroup.add(rearPanel);

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`cabinet_rear_louver_${i + 1}`, makeRoundedBox(L.cabW * 0.34, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5), matFrame);
        louver.position.set(0, cabCenterY - 0.14 * S + i * 0.034 * S, -L.cabD * 0.5 - 0.014 * S);
        animGroup.add(louver);
    }

    // Countertop slab + brass front trim
    const countertop = markNamedPart(makeMesh(
        'cafe_countertop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.unitW + 0.04 * S, L.counterThick, L.unitD + 0.03 * S, 0.014 * S, 2, L.smooth)),
        matWood
    ));
    countertop.position.set(0, L.counterY - L.counterThick * 0.5, 0.010 * S);
    const counterTrim = makeMesh('cafe_counter_brass_trim', makeRoundedBox(L.unitW + 0.046 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
    counterTrim.position.set(0, L.counterY - L.counterThick * 0.5, (L.unitD + 0.03 * S) * 0.5 + 0.010 * S + 0.004 * S);
    animGroup.add(countertop, counterTrim);

    // ---- 2. ARTICULATED SLIDING SUPPLY DRAWER (prismatic_slide) ----
    const drawerW = L.cabW - carcassWall * 2.3;
    const drawerCenterY = drawerRailY + 0.012 * S + L.drawerH * 0.5;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, drawerCenterY, L.cabD * 0.5 - 0.015 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'cafe_drawer_box',
        makeRecessedPanel(drawerW, L.drawerH - 0.014 * S, L.drawerD, 0.018 * S, (L.drawerH - 0.014 * S) * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, -0.004 * S, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'cafe_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.018 * S, L.drawerH, 0.022 * S, 0.007 * S, 2, L.smooth)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.012 * S);
    for (const sgn of [-1, 1]) {
        const pullBar = makeMesh(`cafe_drawer_pull_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5), matBrass);
        pullBar.position.set(sgn * drawerW * 0.24, 0, 0.030 * S);
        drawerOff.add(pullBar);
    }
    drawerOff.add(drawerBox, drawerFront);

    // ---- 3. ARTICULATED LOWER CABINET DOORS (door_l_pivot, door_r_pivot) ----
    const doorBayW = (L.cabW - carcassWall * 2 - 0.016 * S) * 0.5;
    const doorH = lowerBayH - 0.008 * S;
    const doorCenterY = L.legH + carcassWall + lowerBayH * 0.5;
    const doorHingeX = L.cabW * 0.5 - carcassWall * 0.65;
    const doorHingeZ = L.cabD * 0.5 + 0.004 * S;
    const doorOpenRad = openAmount * (Math.PI * 0.52);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const dPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * doorHingeX, doorCenterY, doorHingeZ], {
            role: 'cabinet_door',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [0, 105] : [-105, 0] },
            defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `door_${tag}_open_offset`, { rot: [0, sgn * doorOpenRad, 0] });
        const dPanel = markNamedPart(makeMesh(
            `cabinet_door_${tag}_panel`,
            bakeConvexEdgeHighlight(makeRecessedPanel(doorBayW, doorH, 0.024 * S, 0.036 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' })),
            matWood
        ));
        dPanel.position.set(-sgn * (doorBayW * 0.5 - 0.006 * S), 0, 0.010 * S);
        const dHandle = makeMesh(`cabinet_door_${tag}_handle`, makeRoundedBox(0.018 * S, 0.11 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
        dHandle.position.set(-sgn * (doorBayW - 0.044 * S), doorH * 0.14, 0.030 * S);
        for (const hy of [-doorH * 0.32, doorH * 0.32]) {
            const hinge = makeMesh(`cabinet_hinge_${tag}_${hy > 0 ? 'top' : 'bot'}`, new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.038 * S, 8), matBrass);
            hinge.position.set(0, hy, 0.004 * S);
            dOff.add(hinge);
        }
        dOff.add(dPanel, dHandle);
    }

    // ---- 4. UPPER STEEL FRAME, X-BRACING & DYNAMIC SHELF TIERS ----
    const postX = L.unitW * 0.5 - 0.035 * S;
    const postBackZ = -L.unitD * 0.5 + 0.055 * S;
    const postFrontZ = postBackZ + L.shelfD - 0.035 * S;
    const postH = L.topFrameY - L.counterY + 0.02 * S;
    const postMidY = L.counterY - 0.01 * S + postH * 0.5;

    for (const sx of [-1, 1]) {
        const st = sx > 0 ? 'l' : 'r';
        for (const [zt, pz] of [['f', postFrontZ], ['b', postBackZ]]) {
            const post = markNamedPart(makeMesh(`shelf_post_${st}_${zt}`, makeRoundedBox(L.postW, postH, L.postW, 0.007 * S, 2, 2.5), matFrame));
            post.position.set(sx * postX, postMidY, pz);
            animGroup.add(post);
        }
        const topSideBar = makeMesh(`shelf_top_rail_${st}`, makeRoundedBox(L.postW, L.postW, L.shelfD, 0.007 * S, 1, 2.5), matFrame);
        topSideBar.position.set(sx * postX, L.topFrameY, (postBackZ + postFrontZ) * 0.5);
        animGroup.add(topSideBar);
    }
    const topBackBar = makeMesh('shelf_top_back_bar', makeRoundedBox(L.unitW - 0.04 * S, L.postW, L.postW, 0.007 * S, 1, 2.5), matFrame);
    topBackBar.position.set(0, L.topFrameY, postBackZ);
    const topFrontBar = makeMesh('shelf_top_front_bar', makeRoundedBox(L.unitW - 0.04 * S, L.postW * 0.85, L.postW * 0.85, 0.006 * S, 1, 2.5), matFrame);
    topFrontBar.position.set(0, L.topFrameY, postFrontZ);
    animGroup.add(topBackBar, topFrontBar);

    // Rear industrial X-brace (stepped in Z so crossing struts never Z-fight)
    makeStrutBetween('shelf_xbrace_a', [-postX, L.counterY + 0.04 * S, postBackZ - 0.004 * S], [postX, L.topFrameY - 0.04 * S, postBackZ - 0.004 * S], 0.009 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('shelf_xbrace_b', [postX, L.counterY + 0.04 * S, postBackZ - 0.018 * S], [-postX, L.topFrameY - 0.04 * S, postBackZ - 0.018 * S], 0.009 * S, matFrame, { parent: animGroup, embed: 0.012 * S });

    // Dynamic shelf tiers
    const shelfCenterZ = (postBackZ + postFrontZ) * 0.5;
    const shelfW = L.unitW - 0.06 * S;
    const shelfYs = [];
    for (let t = 0; t < L.shelfTiers; t++) {
        const sy = L.firstShelfY + t * L.tierGap;
        shelfYs.push(sy);
        const plank = markNamedPart(makeMesh(
            `shelf_plank_${t + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(shelfW, L.shelfThick, L.shelfD, 0.008 * S, 2, L.smooth)),
            matWood
        ));
        plank.position.set(0, sy - L.shelfThick * 0.5, shelfCenterZ);
        animGroup.add(plank);

        // Front brass rail guard
        const railY = sy + 0.028 * S;
        const railZ = shelfCenterZ + L.shelfD * 0.5 - 0.018 * S;
        makeStrutBetween(`shelf_guard_rail_${t + 1}`, [-shelfW * 0.46, railY, railZ], [shelfW * 0.46, railY, railZ], 0.0055 * S, matBrass, { parent: animGroup, embed: 0.004 * S });
        for (const sx of [-1, 1]) {
            const rPost = makeMesh(`shelf_guard_post_${t + 1}_${sx > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.0055 * S, 0.0065 * S, 0.036 * S, 8), matBrass);
            rPost.position.set(sx * shelfW * 0.46, sy + 0.014 * S, railZ);
            const bracket = makeMesh(`shelf_bracket_${t + 1}_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.022 * S, L.shelfD - 0.04 * S, 0.004 * S, 1, 2.5), matFrame);
            bracket.position.set(sx * (postX - 0.018 * S), sy - L.shelfThick - 0.008 * S, shelfCenterZ);
            animGroup.add(rPost, bracket);
        }

        // Under-shelf warm LED light bar
        const ledBar = makeMesh(`shelf_led_strip_${t + 1}`, makeRoundedBox(shelfW * 0.72, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.5), matGlow, false);
        ledBar.position.set(0, sy - L.shelfThick - 0.004 * S, shelfCenterZ + L.shelfD * 0.25);
        animGroup.add(ledBar);
    }

    // ---- 5. CURATED CAFE DISPLAY PROPS (COUNTERTOP & SHELVES) ----
    // Countertop wooden serving tray + stacked espresso mugs (left side)
    const trayX = -L.unitW * 0.26;
    const trayZ = 0.06 * S;
    const tray = markNamedPart(makeMesh('cafe_serving_tray', makeRecessedPanel(0.32 * S, 0.022 * S, 0.22 * S, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' }), matWoodDark));
    tray.position.set(trayX, L.counterY + 0.008 * S, trayZ);
    animGroup.add(tray);

    const mugGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.038 * S, 0.012 * S], [0.040 * S, 0.072 * S], [0.035 * S, 0.076 * S], [0.031 * S, 0.072 * S], [0.029 * S, 0.016 * S], [0, 0.016 * S]
    ], 12);
    for (let m = 0; m < 2; m++) {
        const mx = trayX - 0.06 * S + m * 0.11 * S;
        const mug = makeMesh(`cafe_mug_${m + 1}`, mugGeo, m === 0 ? matCeramic : matCeramicAccent);
        mug.position.set(mx, L.counterY + 0.014 * S, trayZ + (m === 0 ? 0.02 * S : -0.015 * S));
        const handle = makeMesh(`cafe_mug_handle_${m + 1}`, makeTaperedTube([
            [0.036 * S, 0.056 * S, 0], [0.058 * S, 0.048 * S, 0], [0.056 * S, 0.026 * S, 0], [0.035 * S, 0.020 * S, 0]
        ], 0.006 * S, 8, 6), m === 0 ? matCeramic : matCeramicAccent);
        mug.add(handle);
        animGroup.add(mug);
    }
    mugGeo.dispose();

    // Countertop glass pastry cloche + cake stand + glazed croissant (right side)
    const clocheX = L.unitW * 0.25;
    const clocheZ = 0.06 * S;
    const standGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.055 * S, 0.012 * S], [0.020 * S, 0.022 * S], [0.022 * S, 0.058 * S], [0.125 * S, 0.064 * S], [0.128 * S, 0.076 * S], [0, 0.076 * S]
    ], 14);
    const cakeStand = markNamedPart(makeMesh('cafe_pastry_stand', standGeo, matWoodDark));
    cakeStand.position.set(clocheX, L.counterY - 0.002 * S, clocheZ);
    const pastry = makeMesh('cafe_pastry_bun', makeSmoothBlob(0.052 * S, { scaleX: 1.35, scaleY: 0.72, scaleZ: 0.92, amp: 0.08, seed: 17 }), matPastry);
    pastry.position.set(clocheX, L.counterY + 0.105 * S, clocheZ);
    const clocheGeo = makeLatheProfile([
        [0.112 * S, 0], [0.112 * S, 0.095 * S], [0.095 * S, 0.145 * S], [0.048 * S, 0.175 * S], [0.012 * S, 0.184 * S], [0.018 * S, 0.205 * S], [0, 0.212 * S]
    ], 14);
    const cloche = markNamedPart(makeMesh('cafe_pastry_cloche', clocheGeo, matGlass, false));
    cloche.position.set(clocheX, L.counterY + 0.072 * S, clocheZ);
    animGroup.add(cakeStand, pastry, cloche);
    standGeo.dispose();
    clocheGeo.dispose();

    // Shelf Tier 1: Coffee bean canisters (cork lids) + pour-over kettle
    const s1Y = shelfYs[0];
    const canisterGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.052 * S, 0.010 * S], [0.052 * S, 0.135 * S], [0.045 * S, 0.145 * S], [0, 0.145 * S]
    ], 12);
    const corkGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.044 * S, 0.026 * S], [0.036 * S, 0.030 * S], [0, 0.030 * S]
    ], 10);
    for (let c = 0; c < 3; c++) {
        const cx = -shelfW * 0.34 + c * 0.125 * S;
        const can = makeMesh(`cafe_bean_canister_${c + 1}`, canisterGeo, c === 1 ? matCeramicAccent : matCeramic);
        can.position.set(cx, s1Y - 0.002 * S, shelfCenterZ + (c % 2 === 0 ? 0.015 * S : -0.018 * S));
        const lid = makeMesh(`cafe_bean_cork_${c + 1}`, corkGeo, matCork);
        lid.position.set(0, 0.140 * S, 0);
        const badge = makeMesh(`cafe_bean_badge_${c + 1}`, makeRoundedBox(0.048 * S, 0.026 * S, 0.008 * S, 0.002 * S, 1, 2.5), matBrass);
        badge.position.set(0, 0.078 * S, 0.050 * S);
        can.add(lid, badge);
        animGroup.add(can);
    }
    canisterGeo.dispose();
    corkGeo.dispose();

    const kettleGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.070 * S, 0.016 * S], [0.056 * S, 0.135 * S], [0.046 * S, 0.145 * S], [0.012 * S, 0.155 * S], [0.016 * S, 0.172 * S], [0, 0.176 * S]
    ], 12);
    const kettle = markNamedPart(makeMesh('cafe_pourover_kettle', kettleGeo, matFrame));
    kettle.position.set(shelfW * 0.28, s1Y - 0.002 * S, shelfCenterZ);
    kettle.rotation.y = -0.35;
    const spout = makeMesh('cafe_kettle_spout', makeTaperedTube([
        [0.055 * S, 0.028 * S, 0], [0.095 * S, 0.065 * S, 0], [0.105 * S, 0.125 * S, 0], [0.125 * S, 0.145 * S, 0]
    ], [0.010 * S, 0.008 * S, 0.007 * S, 0.006 * S], 10, 6), matBrass);
    const kHandle = makeMesh('cafe_kettle_handle', makeTaperedTube([
        [-0.048 * S, 0.122 * S, 0], [-0.092 * S, 0.115 * S, 0], [-0.094 * S, 0.045 * S, 0], [-0.062 * S, 0.032 * S, 0]
    ], 0.008 * S, 10, 6), matWoodDark);
    kettle.add(spout, kHandle);
    animGroup.add(kettle);
    kettleGeo.dispose();

    // Shelf Tier 2: Glass syrup bottles + recipe book stack + potted succulent
    if (L.shelfTiers >= 2) {
        const s2Y = shelfYs[1];
        const bottleGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.036 * S, 0.125 * S], [0.015 * S, 0.165 * S], [0.015 * S, 0.195 * S], [0, 0.195 * S]
        ], 10);
        const liqGeo = makeLatheProfile([
            [0, 0.006 * S], [0.029 * S, 0.006 * S], [0.030 * S, 0.112 * S], [0, 0.112 * S]
        ], 10);
        for (let b = 0; b < 2; b++) {
            const bx = -shelfW * 0.34 + b * 0.095 * S;
            const bottle = makeMesh(`cafe_syrup_bottle_${b + 1}`, bottleGeo, matGlass, false);
            bottle.position.set(bx, s2Y - 0.002 * S, shelfCenterZ - 0.01 * S);
            const liq = makeMesh(`cafe_syrup_liquid_${b + 1}`, liqGeo, matLiquid);
            const pump = makeMesh(`cafe_syrup_pump_${b + 1}`, new THREE.CylinderGeometry(0.012 * S, 0.016 * S, 0.032 * S, 8), matBrass);
            pump.position.set(0, 0.206 * S, 0);
            bottle.add(liq, pump);
            animGroup.add(bottle);
        }
        bottleGeo.dispose();
        liqGeo.dispose();

        // Stacked cafe recipe books with subtle micro-tilts
        for (let bk = 0; bk < 3; bk++) {
            const book = makeMesh(`cafe_recipe_book_${bk + 1}`, makeRoundedBox(0.18 * S, 0.026 * S, 0.13 * S, 0.004 * S, 1, 2.5), bk === 1 ? matCeramicAccent : (bk === 0 ? matWoodDark : matCeramic));
            book.position.set(0.02 * S, s2Y + 0.012 * S + bk * 0.026 * S, shelfCenterZ);
            book.rotation.y = (rand() - 0.5) * 0.18;
            animGroup.add(book);
        }

        // Potted succulent
        const potGeo = makeLatheProfile([[0, 0], [0.040 * S, 0], [0.056 * S, 0.088 * S], [0.050 * S, 0.092 * S], [0, 0.086 * S]], 10);
        const pot = makeMesh('cafe_plant_pot', potGeo, matPastry);
        pot.position.set(shelfW * 0.32, s2Y - 0.002 * S, shelfCenterZ + 0.01 * S);
        const foliage = makeMesh('cafe_plant_succulent', makeSmoothBlob(0.056 * S, { scaleX: 1.15, scaleY: 0.88, scaleZ: 1.15, amp: 0.22, freq: 3.2, seed: 41 }), matPlant);
        foliage.position.set(0, 0.115 * S, 0);
        pot.add(foliage);
        animGroup.add(pot);
        potGeo.dispose();
    }

    // Shelf Tier 3: Woven rattan baskets + specialty roast bag
    if (L.shelfTiers >= 3) {
        const s3Y = shelfYs[2];
        for (const sgn of [-1, 1]) {
            const basket = markNamedPart(makeMesh(
                `cafe_rattan_basket_${sgn > 0 ? 'l' : 'r'}`,
                makeRecessedPanel(0.28 * S, 0.135 * S, 0.22 * S, 0.018 * S, 0.105 * S, 0.007 * S, { upAxis: '+y' }),
                matBasket
            ));
            basket.position.set(sgn * shelfW * 0.26, s3Y + 0.065 * S, shelfCenterZ);
            const tagPlate = makeMesh(`cafe_basket_plate_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.075 * S, 0.032 * S, 0.008 * S, 0.002 * S, 1, 2.5), matBrass);
            tagPlate.position.set(0, 0.015 * S, 0.112 * S);
            basket.add(tagPlate);
            animGroup.add(basket);
        }
        const roastBag = makeMesh('cafe_roast_bag', makeRoundedBox(0.11 * S, 0.175 * S, 0.075 * S, 0.012 * S, 2, 2.4, 0.82), matCeramicAccent);
        roastBag.position.set(0, s3Y + 0.086 * S, shelfCenterZ);
        roastBag.rotation.y = 0.12;
        animGroup.add(roastBag);
    }

    // Shelf Tier 4: Artisan teapot + tea tins
    if (L.shelfTiers >= 4) {
        const s4Y = shelfYs[3];
        const teapotGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.074 * S, 0.048 * S], [0.066 * S, 0.105 * S], [0.038 * S, 0.125 * S], [0.014 * S, 0.138 * S], [0.018 * S, 0.152 * S], [0, 0.156 * S]
        ], 12);
        const teapot = makeMesh('cafe_artisan_teapot', teapotGeo, matCeramic);
        teapot.position.set(-shelfW * 0.22, s4Y - 0.002 * S, shelfCenterZ);
        animGroup.add(teapot);
        teapotGeo.dispose();

        for (let tn = 0; tn < 2; tn++) {
            const tin = makeMesh(`cafe_tea_tin_${tn + 1}`, makeRoundedBox(0.085 * S, 0.12 * S, 0.085 * S, 0.010 * S, 2, 2.4), tn === 0 ? matBrass : matFrame);
            tin.position.set(shelfW * 0.18 + tn * 0.11 * S, s4Y + 0.058 * S, shelfCenterZ);
            animGroup.add(tin);
        }
    }

    // ---- 6. OPTIONAL MENU CHALKBOARD HEADER & BRASS SCONCES ----
    if (hasMenuHeader) {
        const headerW = L.unitW * 0.82;
        const headerY = L.topFrameY + L.headerH * 0.5 + 0.045 * S;
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `menu_riser_${sx > 0 ? 'l' : 'r'}`,
                [sx * headerW * 0.36, L.topFrameY, shelfCenterZ],
                [sx * headerW * 0.36, headerY - L.headerH * 0.42, shelfCenterZ],
                0.012 * S, matFrame, { parent: animGroup, embed: 0.014 * S }
            );
        }
        const menuFrame = markNamedPart(makeMesh(
            'cafe_menu_frame',
            bakeConvexEdgeHighlight(makeRecessedPanel(headerW, L.headerH, 0.036 * S, 0.022 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' })),
            matWoodDark
        ));
        menuFrame.position.set(0, headerY, shelfCenterZ);
        animGroup.add(menuFrame);

        const menuSlate = makeMesh('cafe_menu_slate', makeRoundedBox(headerW - 0.048 * S, L.headerH - 0.048 * S, 0.010 * S, 0.002 * S, 1, 2.5), matChalk);
        menuSlate.position.set(0, headerY, shelfCenterZ + 0.008 * S);
        animGroup.add(menuSlate);

        const menuDecalMat = makeCanvasDecal('mat_cafe_menu_decal', (ctx, w, h) => {
            ctx.fillStyle = pal.chalk;
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#E8D8B8';
            ctx.lineWidth = 6;
            ctx.strokeRect(14, 14, w - 28, h - 28);
            ctx.fillStyle = '#FFF6E5';
            ctx.textAlign = 'center';
            ctx.font = 'bold 44px sans-serif';
            ctx.fillText('ROASTERY & CAFE', w * 0.5, h * 0.44, w - 64);
            ctx.fillStyle = '#D4A24C';
            ctx.font = 'bold 26px sans-serif';
            ctx.fillText('ESPRESSO  ·  POUR OVER  ·  PASTRY', w * 0.5, h * 0.74, w - 64);
        }, { width: 512, height: 256, roughness: 0.86, metalness: 0.0, transparent: false });

        mountSurfaceDecal('cafe_menu_decal', menuSlate, menuDecalMat, [headerW - 0.056 * S, L.headerH - 0.056 * S], {
            face: '+z', surfaceOffset: 0.0045
        });

        // Twin gooseneck brass cafe sconces above header
        const shadeGeo = makeLatheProfile([[0, 0.055 * S], [0.018 * S, 0.055 * S], [0.052 * S, 0], [0.046 * S, 0], [0.014 * S, 0.050 * S], [0, 0.050 * S]], 12);
        for (const sx of [-1, 1]) {
            const st = sx > 0 ? 'l' : 'r';
            const sxPos = sx * headerW * 0.30;
            const arm = makeMesh(`cafe_sconce_arm_${st}`, makeTaperedTube([
                [sxPos, headerY + L.headerH * 0.42, shelfCenterZ],
                [sxPos, headerY + L.headerH * 0.62, shelfCenterZ + 0.06 * S],
                [sxPos, headerY + L.headerH * 0.52, shelfCenterZ + 0.16 * S]
            ], 0.008 * S, 10, 6), matBrass);
            const shade = makeMesh(`cafe_sconce_shade_${st}`, shadeGeo, matFrame);
            shade.position.set(sxPos, headerY + L.headerH * 0.46, shelfCenterZ + 0.16 * S);
            shade.rotation.x = -0.22;
            const bulb = makeMesh(`cafe_sconce_bulb_${st}`, new THREE.SphereGeometry(0.018 * S, 8, 6), matGlow, false);
            bulb.position.set(sxPos, headerY + L.headerH * 0.45, shelfCenterZ + 0.16 * S);
            animGroup.add(arm, shade, bulb);
        }
        shadeGeo.dispose();
    }

    // ---- 7. SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('tabletop_center', animGroup, [0, L.counterY, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, shelfYs[0], shelfCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    if (L.shelfTiers >= 2) {
        addSocket('slot_2', animGroup, [-shelfW * 0.12, shelfYs[1], shelfCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    }
    if (L.shelfTiers >= 3) {
        addSocket('slot_3', animGroup, [0, shelfYs[2], shelfCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    }
    addSocket('top_stack', animGroup, [0, L.topFrameY + 0.016 * S, shelfCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([cabBody, countertop], { name: 'col_cabinet_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([topBackBar, topFrontBar, countertop], { name: 'col_shelf_upper', type: 'box', parentNode: animGroup, layer: 'prop' });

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