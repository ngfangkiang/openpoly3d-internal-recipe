// Asset: spa_bath_rack | Pack: interior | OpenPoly3D V1.0 Recipe
// Freestanding spa bath rack with pull-out woven linen drawer, swing-out towel bar, and curated bath accessories.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'spa_bath_rack',
    name: 'Spa Bath Rack',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bath_storage', 'openable_drawer', 'towel_hanging', 'surface_placement'],
    sceneTags: ['bath_rack', 'bathroom', 'spa', 'furniture', 'towel', 'storage', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_bamboo', options: ['warm_bamboo', 'nordic_teak', 'obsidian_spa'] },
        widthSpan: { type: 'number', group: 'proportion', default: 0.68, min: 0.54, max: 0.84, step: 0.06 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasTowelBar: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Bamboo Spa', values: { colorway: 'warm_bamboo', widthSpan: 0.68, shelfTiers: 3, hasTowelBar: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Caddy', values: { colorway: 'nordic_teak', widthSpan: 0.54, shelfTiers: 2, hasTowelBar: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand 4-Tier Obsidian', values: { colorway: 'obsidian_spa', widthSpan: 0.84, shelfTiers: 4, hasTowelBar: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Spa Glow', values: { colorway: 'warm_bamboo', widthSpan: 0.68, shelfTiers: 3, hasTowelBar: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Open Teak Shelf', values: { colorway: 'nordic_teak', widthSpan: 0.78, shelfTiers: 3, hasTowelBar: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['freestanding_soaking_tub', 'ceramic_vanity_sink', 'woven_laundry_hamper', 'lit_vanity_mirror'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_bamboo', 'nordic_teak', 'obsidian_spa'], 'warm_bamboo');
    const widthSpan = clamp(options.widthSpan, 0.54, 0.84, 0.68);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasTowelBar = options.hasTowelBar !== undefined ? Boolean(options.hasTowelBar) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasTowelBar, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = roleProfile.smoothness || 2.4;

    const PALETTES = {
        warm_bamboo: { wood: '#C59A5B', woodDark: '#9A723B', basket: '#B89464', metal: '#D4A24C', towelA: '#F5EFE2', towelB: '#7FA38B', ceramic: '#EEE8DC', glass: '#C68642', leaf: '#4D8B55', glow: '#FFB057' },
        nordic_teak: { wood: '#8F5B34', woodDark: '#6A4021', basket: '#C7B293', metal: '#B8C4D0', towelA: '#EDF2F7', towelB: '#5B86A8', ceramic: '#E5E9ED', glass: '#8FD3F4', leaf: '#3B8C5A', glow: '#FFE394' },
        obsidian_spa: { wood: '#363C45', woodDark: '#252A31', basket: '#6D655B', metal: '#C8A45D', towelA: '#E8E2D6', towelB: '#B85D43', ceramic: '#D6D2C8', glass: '#7FA8B8', leaf: '#4C7A56', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_bamboo;

    const L = strictLayout({
        S,
        rackW: widthSpan * S,
        rackD: 0.38 * S,
        postInsetX: 0.028 * S,
        postInsetZ: 0.028 * S,
        rPost: 0.018 * S,
        baseClearY: 0.13 * S,
        drawerH: 0.21 * S,
        drawerW: (widthSpan - 0.105) * S,
        drawerD: 0.31 * S,
        drawerStroke: 0.22 * S,
        firstShelfY: 0.41 * S,
        tierStep: 0.31 * S,
        shelfTiers,
        topShelfY: (0.41 + (shelfTiers - 1) * 0.31) * S,
        rackH: (0.41 + (shelfTiers - 1) * 0.31 + 0.13) * S,
        frameH: 0.028 * S,
        frameThick: 0.022 * S,
        slatThick: 0.014 * S,
        towelBarLen: 0.30 * S,
        rBar: 0.0085 * S
    });

    const matWood = makeMat('mat_rack_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.74, metalness: 0.02 });
    const matBasket = makeMat('mat_rack_basket', 'secondary_trim', { color: pal.basket, roughness: 0.86, metalness: 0.01, microKind: 'woven_basket' });
    const matMetal = makeMat('mat_rack_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matTowelA = makeMat('mat_rack_towel_a', 'cloth_accent', { color: pal.towelA, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matTowelB = makeMat('mat_rack_towel_b', 'cloth_accent', { color: pal.towelB, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matCeramic = makeMat('mat_rack_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.36, metalness: 0.04 });
    const matGlass = makeMat('mat_rack_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matLeaf = makeMat('mat_rack_leaf', 'organic_skin', { color: pal.leaf, roughness: 0.58, metalness: 0.02 });
    const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_rack_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B241D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F7E7C4';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ONSEN SPA', w * 0.5, h * 0.40, w - 34);
        ctx.fillStyle = '#D4A24C';
        ctx.font = '600 18px sans-serif';
        ctx.fillText('BATH & LINEN', w * 0.5, h * 0.72, w - 40);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_bamboo;
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
        if (matByName.mat_rack_basket) matByName.mat_rack_basket.color.set(p.basket);
        if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
        if (matByName.mat_rack_towel_a) matByName.mat_rack_towel_a.color.set(p.towelA);
        if (matByName.mat_rack_towel_b) matByName.mat_rack_towel_b.color.set(p.towelB);
        if (matByName.mat_rack_ceramic) matByName.mat_rack_ceramic.color.set(p.ceramic);
        if (matByName.mat_rack_glass) matByName.mat_rack_glass.color.set(p.glass);
        if (matByName.mat_rack_leaf) matByName.mat_rack_leaf.color.set(p.leaf);
        if (matByName.mat_rack_glow) {
            matByName.mat_rack_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_rack_glow, p.glow, 0.20);
            setNightEmissive(matByName.mat_rack_glow, p.glow, 1.45);
        }
    });

    const postX = L.rackW * 0.5 - L.postInsetX;
    const postZ = L.rackD * 0.5 - L.postInsetZ;

    // 1. Turned Corner Posts & Waterproof Metal Ferrules
    const postGeo = makeLatheProfile([
        [0, 0.04 * S],
        [L.rPost * 0.78, 0.04 * S],
        [L.rPost * 0.94, L.baseClearY],
        [L.rPost, L.firstShelfY],
        [L.rPost * 1.12, L.firstShelfY + 0.012 * S],
        [L.rPost, L.firstShelfY + 0.026 * S],
        [L.rPost * 0.96, L.topShelfY],
        [L.rPost * 1.12, L.topShelfY + 0.012 * S],
        [L.rPost * 0.92, L.rackH - 0.022 * S],
        [L.rPost * 1.18, L.rackH - 0.010 * S],
        [L.rPost * 0.72, L.rackH],
        [0, L.rackH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rPost * 0.88, 0],
        [L.rPost * 0.96, 0.016 * S],
        [L.rPost * 0.86, 0.052 * S],
        [0, 0.052 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * postX;
            const pz = sz * postZ;
            const post = markNamedPart(makeMesh(`rack_post_${tag}`, postGeo, matWood));
            post.position.set(px, 0, pz);
            const ferrule = makeMesh(`rack_foot_${tag}`, ferruleGeo, matMetal);
            ferrule.position.set(px, 0, pz);
            animGroup.add(post, ferrule);
        }
    }
    postGeo.dispose();
    ferruleGeo.dispose();

    // 2. Lower Base Stretchers, Drawer Side Guides & Top Gallery Rails
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * postX;
        makeStrutBetween(`rack_side_base_${tag}`, [px, L.baseClearY, -postZ], [px, L.baseClearY, postZ], 0.012 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween(`rack_side_mid_${tag}`, [px, L.baseClearY + L.drawerH * 0.5, -postZ], [px, L.baseClearY + L.drawerH * 0.5, postZ], 0.009 * S, matMetal, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween(`rack_gallery_side_${tag}`, [px, L.rackH - 0.045 * S, -postZ], [px, L.rackH - 0.045 * S, postZ], 0.009 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S });
    }
    makeStrutBetween('rack_base_rear_bar', [-postX, L.baseClearY, -postZ], [postX, L.baseClearY, -postZ], 0.012 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('rack_base_front_bar', [-postX, L.baseClearY - 0.012 * S, postZ], [postX, L.baseClearY - 0.012 * S, postZ], 0.011 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('rack_gallery_rear_bar', [-postX, L.rackH - 0.045 * S, -postZ], [postX, L.rackH - 0.045 * S, -postZ], 0.010 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S });

    // 3. Rear Louvered Back Panel & Architectural X-Brace (Back-3/4 Polish)
    const rearPanelW = L.rackW - L.postInsetX * 2 - 0.012 * S;
    const rearPanelH = L.drawerH + 0.04 * S;
    const rearPanel = markNamedPart(makeMesh(
        'rack_rear_panel',
        makeRecessedPanel(rearPanelW, rearPanelH, 0.024 * S, 0.022 * S, 0.012 * S, 0.005 * S),
        matWoodDark
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.baseClearY + rearPanelH * 0.5, -postZ);
    animGroup.add(rearPanel);

    const braceBotY = L.firstShelfY + 0.015 * S;
    const braceTopY = L.topShelfY - 0.015 * S;
    makeStrutBetween('rack_rear_xbrace_a', [-postX + 0.01 * S, braceBotY, -postZ - 0.004 * S], [postX - 0.01 * S, braceTopY, -postZ - 0.004 * S], 0.007 * S, matMetal, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('rack_rear_xbrace_b', [postX - 0.01 * S, braceBotY, -postZ + 0.006 * S], [-postX + 0.01 * S, braceTopY, -postZ + 0.006 * S], 0.007 * S, matMetal, { parent: animGroup, embed: 0.014 * S });

    // 4. Front Top Valance Rail & Brand Nameplate Plaque
    const valanceY = L.topShelfY - 0.028 * S;
    const valance = makeMesh('rack_front_valance', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - 0.04 * S, 0.030 * S, 0.022 * S, 0.006 * S, 2, smooth)), matWoodDark);
    valance.position.set(0, valanceY, postZ);
    animGroup.add(valance);

    const plaqueW = Math.min(0.14 * S, L.rackW * 0.26);
    const plaqueH = 0.048 * S;
    const plaqueFrame = makeMesh('rack_brand_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.010 * S, 0.003 * S, 1, 2.5)), matMetal);
    mountOnBounds(plaqueFrame, valance, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('rack_brand_decal', plaqueFrame, plaqueDecalMat, [plaqueW * 0.88, plaqueH * 0.82], { face: '+z', surfaceOffset: 0.0045 });

    // 5. Slatted Spa Shelf Tiers
    const shelfInnerW = L.rackW - L.postInsetX * 2 - 0.016 * S;
    const shelfInnerD = L.rackD - L.postInsetZ * 2 - 0.024 * S;
    const slatCount = 5;
    const slatGapD = shelfInnerD / slatCount;
    const slatW = shelfInnerW;
    const slatD = slatGapD * 0.68;

    for (let t = 0; t < L.shelfTiers; t++) {
        const sy = L.firstShelfY + t * L.tierStep;
        const fRail = markNamedPart(makeMesh(`rack_shelf_${t}_rail_f`, bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - 0.03 * S, L.frameH, L.frameThick, 0.006 * S, 2, smooth)), matWood));
        fRail.position.set(0, sy, postZ);
        const bRail = makeMesh(`rack_shelf_${t}_rail_b`, bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - 0.03 * S, L.frameH, L.frameThick, 0.006 * S, 2, smooth)), matWood);
        bRail.position.set(0, sy, -postZ);
        animGroup.add(fRail, bRail);

        for (const sx of [-1, 1]) {
            const sRail = makeMesh(`rack_shelf_${t}_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(L.frameThick, L.frameH - 0.006 * S, L.rackD - 0.06 * S, 0.005 * S, 1, smooth), matWoodDark);
            sRail.position.set(sx * postX, sy, 0);
            animGroup.add(sRail);
        }

        for (let i = 0; i < slatCount; i++) {
            const sz = -shelfInnerD * 0.5 + slatGapD * (i + 0.5);
            const slat = makeMesh(`rack_shelf_${t}_slat_${i}`, makeRoundedBox(slatW, L.slatThick, slatD, 0.004 * S, 1, 2.5), matWood);
            slat.position.set(0, sy + 0.004 * S, sz);
            animGroup.add(slat);
        }
    }

    // Under-top-shelf warm spa LED accent bar (localized <= 5% surface area)
    const ledW = L.rackW * 0.58;
    const ledHousing = makeMesh('rack_led_housing', makeRoundedBox(ledW, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.4), matMetal);
    ledHousing.position.set(0, L.topShelfY - L.frameH * 0.5 - 0.006 * S, -postZ + 0.035 * S);
    const ledStrip = makeMesh('rack_led_strip', makeRoundedBox(ledW * 0.90, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.4), matGlow, false);
    ledStrip.position.set(0, L.topShelfY - L.frameH * 0.5 - 0.013 * S, -postZ + 0.035 * S);
    animGroup.add(ledHousing, ledStrip);

    // 6. Articulated Pull-Out Woven Linen Drawer (prismatic_slide)
    const drawerCenterY = L.baseClearY + L.drawerH * 0.5 + 0.012 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_linen_pivot', animGroup, [0, drawerCenterY, postZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'rack_linen_basket',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.80, 0.006 * S, { upAxis: '+y' }),
        matBasket
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh('rack_drawer_fascia', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH * 0.52, 0.018 * S, 0.006 * S, 2, smooth)), matWood);
    drawerFront.position.set(0, 0.012 * S, 0.006 * S);

    const handleW = Math.min(0.14 * S, L.drawerW * 0.34);
    const handleBar = makeMesh('rack_drawer_handle', makeTaperedTube([
        [-handleW * 0.5, 0.012 * S, 0.008 * S],
        [-handleW * 0.5, 0.012 * S, 0.036 * S],
        [handleW * 0.5, 0.012 * S, 0.036 * S],
        [handleW * 0.5, 0.012 * S, 0.008 * S]
    ], 0.0075 * S, 16, 8), matMetal);

    // Rolled spa towels nestled inside the open linen basket
    const rolledGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.048 * S, 0.025 * S],
        [0.046 * S, 0.14 * S], [0.042 * S, 0.16 * S], [0, 0.16 * S]
    ], 12);
    for (let i = 0; i < 2; i++) {
        const sx = i === 0 ? -0.075 * S : 0.075 * S;
        const rolled = makeMesh(`drawer_rolled_towel_${i}`, rolledGeo, i === 0 ? matTowelA : matTowelB);
        rolled.position.set(sx, -L.drawerH * 0.36, -L.drawerD * 0.48 + (i === 0 ? -0.01 : 0.015) * S);
        rolled.rotation.set(0.08 * (i === 0 ? 1 : -1), (rand() - 0.5) * 0.14, (i === 0 ? 0.10 : -0.08));
        drawerOff.add(rolled);
    }
    rolledGeo.dispose();
    drawerOff.add(drawerBox, drawerFront, handleBar);

    // 7. Articulated Side Swing-Out Towel Bar (rigid_pivot on -X front post, swings cleanly outward +Y)
    if (hasTowelBar) {
        const barY = L.firstShelfY + 0.15 * S;
        const towelBarPivot = markNamedPart(mountPivotAtLocal('towel_bar_pivot', animGroup, [-postX, barY, postZ], {
            role: 'towel_bar_hinge', kind: 'rigid_pivot', order: 'XYZ',
            axes: ['y'], limitsDeg: { y: [0, 90] }, defaultOpenRatio: openAmount
        }));
        const towelBarOff = makeOffsetGroup(towelBarPivot, 'towel_bar_offset', { rot: [0, openAmount * (Math.PI * 0.45), 0] });

        const knuckle = makeMesh('towel_bar_knuckle', makeRoundedBox(0.044 * S, 0.040 * S, 0.044 * S, 0.010 * S, 2, 2.5), matMetal);
        const armRail = markNamedPart(makeMesh('towel_bar_arm', makeTaperedTube([
            [-0.010 * S, 0, 0],
            [-0.058 * S, 0, 0],
            [-0.058 * S, 0, -L.towelBarLen],
            [-0.046 * S, 0, -L.towelBarLen - 0.012 * S]
        ], L.rBar, 18, 8), matMetal));
        const endCap = makeMesh('towel_bar_finial', new THREE.SphereGeometry(0.013 * S, 10, 8), matMetal);
        endCap.position.set(-0.046 * S, 0, -L.towelBarLen - 0.012 * S);

        // Draped hand towel hanging over the swing-out bar
        const drapedTowelTop = makeMesh('towel_bar_drape_top', makeRoundedBox(0.036 * S, 0.022 * S, L.towelBarLen * 0.62, 0.009 * S, 2, 2.2), matTowelB);
        drapedTowelTop.position.set(-0.058 * S, 0.008 * S, -L.towelBarLen * 0.52);
        const drapedTowelBody = makeMesh('towel_bar_drape_body', makeRoundedBox(0.030 * S, 0.20 * S, L.towelBarLen * 0.60, 0.008 * S, 2, 2.2), matTowelB);
        drapedTowelBody.position.set(-0.058 * S, -0.092 * S, -L.towelBarLen * 0.52);
        const drapedStripe = makeMesh('towel_bar_drape_stripe', makeRoundedBox(0.034 * S, 0.022 * S, L.towelBarLen * 0.61, 0.004 * S, 1, 2.4), matTowelA);
        drapedStripe.position.set(-0.058 * S, -0.155 * S, -L.towelBarLen * 0.52);

        towelBarOff.add(knuckle, armRail, endCap, drapedTowelTop, drapedTowelBody, drapedStripe);
    }

    // 8. Curated Spa Props on Shelves (Big-Medium-Small Massing + Artisan Micro-Tilts)
    const s0TopY = L.firstShelfY + L.slatThick * 0.5 + 0.004 * S;
    const towelStackW = Math.min(0.22 * S, shelfInnerW * 0.42);
    const towelStackD = shelfInnerD * 0.78;
    const stackBot = makeMesh('shelf0_towel_bot', makeRoundedBox(towelStackW, 0.062 * S, towelStackD, 0.022 * S, 2, 2.15), matTowelA);
    stackBot.position.set(-shelfInnerW * 0.24, s0TopY + 0.028 * S, 0.005 * S);
    stackBot.rotation.y = 0.04;
    const stackTop = makeMesh('shelf0_towel_top', makeRoundedBox(towelStackW * 0.94, 0.054 * S, towelStackD * 0.94, 0.020 * S, 2, 2.15), matTowelB);
    stackTop.position.set(-shelfInnerW * 0.23, s0TopY + 0.080 * S, -0.004 * S);
    stackTop.rotation.y = -0.06;
    animGroup.add(stackBot, stackTop);

    const caddyW = Math.min(0.18 * S, shelfInnerW * 0.36);
    const soapCaddy = makeMesh('shelf0_soap_caddy', makeRecessedPanel(caddyW, 0.068 * S, 0.14 * S, 0.014 * S, 0.052 * S, 0.005 * S, { upAxis: '+y' }), matBasket);
    soapCaddy.position.set(shelfInnerW * 0.24, s0TopY + 0.032 * S, 0.01 * S);
    soapCaddy.rotation.y = -0.05;
    const soapBar = makeMesh('shelf0_artisan_soap', makeRoundedBox(0.084 * S, 0.028 * S, 0.054 * S, 0.011 * S, 2, 2.2), matCeramic);
    soapBar.position.set(shelfInnerW * 0.24, s0TopY + 0.030 * S, 0.01 * S);
    soapBar.rotation.y = 0.16;
    animGroup.add(soapCaddy, soapBar);

    // Shelf 1: Apothecary Pump Bottles & Ceramic Tumbler
    if (L.shelfTiers >= 2) {
        const s1TopY = L.firstShelfY + L.tierStep + L.slatThick * 0.5 + 0.004 * S;
        const bottleGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.038 * S, 0.018 * S],
            [0.038 * S, 0.105 * S], [0.022 * S, 0.132 * S],
            [0.014 * S, 0.148 * S], [0, 0.148 * S]
        ], 12);
        const pumpGeo = makeLatheProfile([
            [0, 0], [0.017 * S, 0], [0.017 * S, 0.022 * S],
            [0.007 * S, 0.024 * S], [0.007 * S, 0.044 * S],
            [0.013 * S, 0.046 * S], [0.013 * S, 0.056 * S], [0, 0.056 * S]
        ], 10);

        for (let b = 0; b < 2; b++) {
            const bx = -shelfInnerW * 0.28 + b * 0.095 * S;
            const bz = b === 0 ? -0.025 * S : 0.028 * S;
            const bScale = b === 0 ? 1.0 : 0.86;
            const bottle = makeMesh(`shelf1_bottle_${b}`, bottleGeo, b === 0 ? matGlass : matCeramic);
            bottle.position.set(bx, s1TopY - 0.002 * S, bz);
            bottle.scale.set(bScale, bScale, bScale);
            const pump = makeMesh(`shelf1_pump_${b}`, pumpGeo, matMetal);
            pump.position.set(bx, s1TopY + 0.144 * S * bScale, bz);
            const nozzle = makeMesh(`shelf1_nozzle_${b}`, makeRoundedBox(0.010 * S, 0.008 * S, 0.034 * S, 0.003 * S, 1, 2.4), matMetal);
            nozzle.position.set(bx, s1TopY + 0.194 * S * bScale, bz + 0.018 * S);
            animGroup.add(bottle, pump, nozzle);
        }
        bottleGeo.dispose();
        pumpGeo.dispose();

        const cupGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.040 * S, 0.088 * S],
            [0.034 * S, 0.092 * S], [0.030 * S, 0.018 * S], [0, 0.018 * S]
        ], 12);
        const cup = makeMesh('shelf1_ceramic_tumbler', cupGeo, matCeramic);
        cup.position.set(shelfInnerW * 0.25, s1TopY - 0.002 * S, 0.01 * S);
        animGroup.add(cup);
        cupGeo.dispose();
    }

    // Top Shelf (when >= 3 tiers): Glowing Spa Candle Jar + Potted Eucalyptus Sprig
    if (L.shelfTiers >= 3) {
        const sTopY = L.topShelfY + L.slatThick * 0.5 + 0.004 * S;
        const jarX = -shelfInnerW * 0.22;
        const jarGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.048 * S, 0.020 * S],
            [0.046 * S, 0.092 * S], [0.040 * S, 0.098 * S], [0, 0.098 * S]
        ], 12);
        const candleJar = markNamedPart(makeMesh('top_candle_jar', jarGeo, matGlass));
        candleJar.position.set(jarX, sTopY - 0.002 * S, 0.012 * S);
        const waxCore = makeMesh('top_candle_core', makeRoundedBox(0.056 * S, 0.064 * S, 0.056 * S, 0.022 * S, 2, 2.2), matGlow, false);
        waxCore.position.set(jarX, sTopY + 0.036 * S, 0.012 * S);
        animGroup.add(candleJar, waxCore);
        jarGeo.dispose();

        const potX = shelfInnerW * 0.24;
        const potGeo = makeLatheProfile([
            [0, 0], [0.038 * S, 0], [0.048 * S, 0.074 * S],
            [0.042 * S, 0.080 * S], [0, 0.080 * S]
        ], 12);
        const pot = makeMesh('top_spa_pot', potGeo, matCeramic);
        pot.position.set(potX, sTopY - 0.002 * S, -0.01 * S);
        animGroup.add(pot);
        potGeo.dispose();

        for (let k = 0; k < 3; k++) {
            const ang = (k / 3) * Math.PI * 2 + 0.35;
            const dx = Math.cos(ang) * 0.034 * S;
            const dz = Math.sin(ang) * 0.034 * S;
            makeStrutBetween(`top_spa_stem_${k}`, [potX, sTopY + 0.068 * S, -0.01 * S], [potX + dx, sTopY + 0.165 * S + k * 0.012 * S, -0.01 * S + dz], 0.004 * S, matLeaf, { parent: animGroup, embed: 0.008 * S });
            const leaf = makeMesh(`top_spa_leaf_${k}`, makeRoundedBox(0.034 * S, 0.012 * S, 0.044 * S, 0.005 * S, 1, 2.2), matLeaf);
            leaf.position.set(potX + dx, sTopY + 0.168 * S + k * 0.012 * S, -0.01 * S + dz);
            leaf.rotation.set(0.32, ang, 0.20);
            animGroup.add(leaf);
        }
    }

    // Extra 3rd Tier Prop (when shelfTiers === 4): Bath Salts Jar & Rolled Face Cloth
    if (L.shelfTiers >= 4) {
        const s2TopY = L.firstShelfY + 2 * L.tierStep + L.slatThick * 0.5 + 0.004 * S;
        const saltJar = makeMesh('shelf2_bath_salts', makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.032 * S, 2, 2.2), matGlass);
        saltJar.position.set(-shelfInnerW * 0.18, s2TopY + 0.053 * S, 0);
        const saltLid = makeMesh('shelf2_salts_lid', makeRoundedBox(0.088 * S, 0.022 * S, 0.088 * S, 0.008 * S, 1, 2.4), matWoodDark);
        saltLid.position.set(-shelfInnerW * 0.18, s2TopY + 0.112 * S, 0);
        const faceRoll = makeMesh('shelf2_face_cloth', makeRoundedBox(0.16 * S, 0.058 * S, 0.12 * S, 0.024 * S, 2, 2.15), matTowelA);
        faceRoll.position.set(shelfInnerW * 0.20, s2TopY + 0.028 * S, 0.008 * S);
        faceRoll.rotation.y = -0.08;
        animGroup.add(saltJar, saltLid, faceRoll);
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.topShelfY + L.slatThick * 0.5 + 0.004 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.rackH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [0, L.firstShelfY + L.slatThick * 0.5 + 0.004 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_bath_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_bath_rack_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}