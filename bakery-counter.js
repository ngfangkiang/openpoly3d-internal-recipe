// Asset: bakery_counter | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Artisan Bakery Display Counter with Curved Glass Vitrine, Outward Rear Service Doors & Sliding Drawer
// Archetype: #10 ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)

export const meta = {
    id: 'bakery_counter',
    name: 'Artisan Bakery Counter',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['retail_display_counter', 'openable_vitrine', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bakery', 'counter', 'pastry', 'display_case', 'retail', 'shop', 'cafe', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'french_patisserie', options: ['french_patisserie', 'rustic_sourdough', 'pastel_macaron'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.40, max: 2.20, step: 0.20 },
        shelfTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasRegister: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'French Patisserie', values: { colorway: 'french_patisserie', widthSpan: 1.80, shelfTiers: 2, hasRegister: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pastry Bar', values: { colorway: 'pastel_macaron', widthSpan: 1.40, shelfTiers: 1, hasRegister: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Rustic Bakery', values: { colorway: 'rustic_sourdough', widthSpan: 2.20, shelfTiers: 3, hasRegister: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Warm Display', values: { colorway: 'french_patisserie', widthSpan: 1.80, shelfTiers: 3, hasRegister: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Macaron Showcase', values: { colorway: 'pastel_macaron', widthSpan: 2.00, shelfTiers: 2, hasRegister: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['espresso_bar_station', 'cafe_bistro_table', 'bread_display_rack', 'shop_menu_chalkboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['french_patisserie', 'rustic_sourdough', 'pastel_macaron'], 'french_patisserie');
    const widthSpan = clamp(options.widthSpan, 1.40, 2.20, 1.80);
    const shelfTiers = clampInt(options.shelfTiers, 1, 3, 2);
    const hasRegister = options.hasRegister !== undefined ? Boolean(options.hasRegister) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasRegister, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        french_patisserie: {
            cabinet: '#F2E8D5', trim: '#D4A24C', stone: '#FAF5EC', dark: '#3A3430',
            plaqueBg: '#2C3E38', plaqueText: '#F7E7C4', pastry: '#C87D36', frosting: '#E86A7A',
            accent: '#3B6E5C', glow: '#FFBE5C'
        },
        rustic_sourdough: {
            cabinet: '#8C5E38', trim: '#C69242', stone: '#E6DDD0', dark: '#2E2A28',
            plaqueBg: '#3D2618', plaqueText: '#F5DFB8', pastry: '#B86B28', frosting: '#F5E8CE',
            accent: '#6B3E26', glow: '#FFAE42'
        },
        pastel_macaron: {
            cabinet: '#D7EBE5', trim: '#DFB25C', stone: '#FFF9F4', dark: '#4A464D',
            plaqueBg: '#5C4B68', plaqueText: '#FFF3E0', pastry: '#D48A42', frosting: '#FF9BB3',
            accent: '#F4A6B8', glow: '#FFD480'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.french_patisserie;
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

    const counterW = widthSpan * S;
    const counterD = 0.78 * S;
    const counterTopY = 0.84 * S;
    const plinthH = 0.09 * S;
    const topThick = 0.055 * S;
    const bodyH = counterTopY - plinthH - topThick;
    const vitrineW = counterW * (hasRegister ? 0.62 : 0.88);
    const vitrineX = hasRegister ? (counterW * 0.5 - vitrineW * 0.5 - 0.05 * S) : 0;
    const vitrineH = 0.48 * S;
    const vitrineD = counterD * 0.72;
    const vitrineZ = counterD * 0.5 - vitrineD * 0.5 - 0.045 * S;
    const checkoutX = hasRegister ? (-counterW * 0.5 + (counterW - vitrineW - 0.05 * S) * 0.5) : 0;

    const L = strictLayout({
        S, counterW, counterD, counterTopY, plinthH, topThick, bodyH,
        vitrineW, vitrineX, vitrineH, vitrineD, vitrineZ, checkoutX,
        drawerW: 0.44 * S, drawerH: 0.13 * S, drawerD: 0.48 * S, drawerStroke: 0.30 * S,
        shelfTiers, hasRegister
    });

    const matCabinet = makeMat('mat_bakery_cabinet', 'wood_natural', {
        color: pal.cabinet, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matStone = makeMat('mat_bakery_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.34, metalness: 0.04
    });
    const matBrass = makeMat('mat_bakery_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_bakery_dark_metal', 'metal_hardware', {
        color: pal.dark, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82
    });
    const matAccent = makeMat('mat_bakery_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_bakery_glass', 'glass_clear', {
        color: '#D8F1FA', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false
    });
    const matPastry = makeMat('mat_bakery_pastry', 'primary_surface', {
        color: pal.pastry, roughness: 0.78, metalness: 0.0, microKind: 'cork'
    });
    const matFrosting = makeMat('mat_bakery_frosting', 'cloth_accent', {
        color: pal.frosting, roughness: 0.42, metalness: 0.02
    });
    const matPaper = makeMat('mat_bakery_paper', 'secondary_trim', {
        color: '#FFFDF7', roughness: 0.86, metalness: 0.0
    });
    const matGlow = makeMat('mat_bakery_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    const plaqueDecalMat = makeCanvasDecal('mat_bakery_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.arc(w * 0.5, 62, 18, Math.PI * 0.9, Math.PI * 2.1);
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.fillStyle = pal.plaqueText;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.fillText('BOULANGERIE', w * 0.5, h * 0.50, w - 72);
        ctx.font = '600 22px sans-serif';
        ctx.fillStyle = pal.trim;
        ctx.fillText('ARTISAN BREAD & PASTRIES', w * 0.5, h * 0.74, w - 84);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.06, transparent: false });

    const posScreenDecalMat = makeCanvasDecal('mat_bakery_pos_screen', (ctx, w, h) => {
        ctx.fillStyle = '#18242C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#243743';
        ctx.fillRect(16, 16, w - 32, 46);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('ORDER #042  CAFE POS', 28, 46, w - 60);
        ctx.fillStyle = '#E8F4FA';
        ctx.font = '20px monospace';
        ctx.fillText('2x Croissant      $7.00', 28, 98, w - 60);
        ctx.fillText('1x Berry Tart     $5.50', 28, 132, w - 60);
        ctx.fillText('1x Sourdough      $8.00', 28, 166, w - 60);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(24, 188);
        ctx.lineTo(w - 24, 188);
        ctx.stroke();
        ctx.fillStyle = '#FFBE5C';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('TOTAL: $20.50', 28, 226, w - 60);
    }, {
        width: 512, height: 256, roughness: 0.16, metalness: 0.05, transparent: false,
        dayEmissive: '#386278', dayEmissiveIntensity: 0.35,
        nightEmissive: '#58A8C8', nightEmissiveIntensity: 1.10
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.french_patisserie;
        if (matByName.mat_bakery_cabinet) matByName.mat_bakery_cabinet.color.set(p.cabinet);
        if (matByName.mat_bakery_stone) matByName.mat_bakery_stone.color.set(p.stone);
        if (matByName.mat_bakery_brass) matByName.mat_bakery_brass.color.set(p.trim);
        if (matByName.mat_bakery_dark_metal) matByName.mat_bakery_dark_metal.color.set(p.dark);
        if (matByName.mat_bakery_accent) matByName.mat_bakery_accent.color.set(p.accent);
        if (matByName.mat_bakery_pastry) matByName.mat_bakery_pastry.color.set(p.pastry);
        if (matByName.mat_bakery_frosting) matByName.mat_bakery_frosting.color.set(p.frosting);
        if (matByName.mat_bakery_glow) {
            matByName.mat_bakery_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_bakery_glow, p.glow, 0.25);
            setNightEmissive(matByName.mat_bakery_glow, p.glow, 1.55);
        }
    });

    const baseGroup = makeGroup('counter_base_group');
    animGroup.add(baseGroup);

    // 1. Plinth & Brass Kickplate
    const plinth = markNamedPart(makeMesh('counter_plinth', makeRoundedBox(L.counterW - 0.05 * S, L.plinthH, L.counterD - 0.06 * S, 0.010 * S, 2, smoothVal), matDarkMetal));
    plinth.position.set(0, L.plinthH * 0.5, -0.01 * S);
    const kickplate = makeMesh('counter_brass_kickplate', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW - 0.042 * S, L.plinthH * 0.65, 0.014 * S, 0.004 * S, 1, 2.5)), matBrass);
    kickplate.position.set(0, L.plinthH * 0.36, (L.counterD - 0.06 * S) * 0.5 - 0.004 * S);
    baseGroup.add(plinth, kickplate);

    // 2. Main Counter Cabinet Core (with Recessed Rear Service Alcove)
    const bodyCenterY = L.plinthH + L.bodyH * 0.5;
    const cabinetCore = markNamedPart(makeMesh('counter_cabinet_core', makeRecessedPanel(
        L.counterW, L.bodyH, L.counterD - 0.04 * S, 0.06 * S, L.counterD * 0.42, 0.012 * S, { upAxis: '-z' }
    ), matCabinet));
    cabinetCore.position.set(0, bodyCenterY, 0);
    baseGroup.add(cabinetCore);

    // 3. Front Customer Wainscoting Panels (3 Bays) + Brass Pilasters
    const bayCount = 3;
    const frontZ = (L.counterD - 0.04 * S) * 0.5;
    const bayGap = 0.05 * S;
    const bayW = (L.counterW - bayGap * (bayCount + 1)) / bayCount;
    const bayH = L.bodyH - 0.10 * S;
    let frontCenterBay = null;
    for (let i = 0; i < bayCount; i++) {
        const bx = -L.counterW * 0.5 + bayGap + bayW * 0.5 + i * (bayW + bayGap);
        const bay = makeMesh(`counter_front_bay_${i + 1}`, makeRecessedPanel(bayW, bayH, 0.026 * S, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matCabinet);
        bay.position.set(bx, bodyCenterY, frontZ + 0.008 * S);
        baseGroup.add(bay);
        if (i === 1) frontCenterBay = bay;
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(`counter_side_panel_${tag}`, makeRecessedPanel(0.024 * S, bayH, L.counterD - 0.16 * S, 0.032 * S, 0.012 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matCabinet);
        sidePanel.position.set(sgn * (L.counterW * 0.5 + 0.006 * S), bodyCenterY, 0);
        const cornerTrim = makeMesh(`counter_corner_trim_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.bodyH + 0.01 * S, 0.028 * S, 0.007 * S, 2, 2.5)), matBrass);
        cornerTrim.position.set(sgn * (L.counterW * 0.5 - 0.002 * S), bodyCenterY, frontZ + 0.004 * S);
        baseGroup.add(sidePanel, cornerTrim);
    }

    // 4. Front Brass Signboard Plaque (Mounted strictly proud of center wainscoting via mountOnBounds)
    const plaqueW = Math.min(bayW * 1.15, 0.56 * S);
    const plaqueH = 0.24 * S;
    const plaqueFrame = markNamedPart(makeMesh('bakery_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.020 * S, 0.007 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, frontCenterBay, '+z', 0.002 * S, [0, 0.04 * S, 0], baseGroup);
    mountSurfaceDecal('bakery_front_plaque_decal', plaqueFrame, plaqueDecalMat, [plaqueW * 0.90, plaqueH * 0.86], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: baseGroup
    });

    // 5. Rear Under-Counter Shelf, Bakery Boxes & Louvered Vent (Rich Back 3/4 Detail)
    const rearInnerZ = -L.counterD * 0.16;
    const rearShelf = makeMesh('counter_rear_shelf', makeRoundedBox(L.counterW - 0.14 * S, 0.024 * S, L.counterD * 0.36, 0.006 * S, 1, 2.5), matCabinet);
    rearShelf.position.set(0, L.plinthH + L.bodyH * 0.42, rearInnerZ);
    baseGroup.add(rearShelf);

    for (let b = 0; b < 3; b++) {
        const boxStack = makeMesh(`rear_pastry_box_${b + 1}`, makeRoundedBox(0.24 * S, 0.075 * S, 0.22 * S, 0.008 * S, 1, 2.5), matPaper);
        boxStack.position.set(L.counterW * 0.24, L.plinthH + L.bodyH * 0.42 + 0.05 * S + b * 0.076 * S, rearInnerZ - 0.02 * S);
        boxStack.rotation.y = (rand() - 0.5) * 0.08;
        baseGroup.add(boxStack);
    }

    const ventPanel = makeMesh('rear_cooling_vent', makeRecessedPanel(0.32 * S, 0.20 * S, 0.022 * S, 0.020 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }), matDarkMetal);
    ventPanel.position.set(L.counterW * 0.24, L.plinthH + 0.14 * S, rearInnerZ - 0.12 * S);
    baseGroup.add(ventPanel);
    for (let v = 0; v < 4; v++) {
        const slat = makeMesh(`rear_vent_slat_${v + 1}`, makeRoundedBox(0.26 * S, 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.5), matBrass);
        slat.position.set(L.counterW * 0.24, L.plinthH + 0.095 * S + v * 0.030 * S, rearInnerZ - 0.128 * S);
        slat.rotation.x = 0.28;
        baseGroup.add(slat);
    }

    // 6. Rear Prismatic Sliding Cash / Utensil Drawer (Opens Outward Toward -Z)
    const drawerX = -L.counterW * 0.5 + L.drawerW * 0.5 + 0.10 * S;
    const drawerY = L.counterTopY - L.topThick - L.drawerH * 0.5 - 0.04 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [drawerX, drawerY, -frontZ + 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('counter_drawer_box', makeRecessedPanel(
        L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }
    ), matCabinet));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFace = makeMesh('counter_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matCabinet);
    drawerFace.position.set(0, 0, -0.008 * S);
    const drawerPull = makeMesh('counter_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, -0.026 * S);
    drawerOff.add(drawerBox, drawerFace, drawerPull);

    // 7. Marble Countertop Slab
    const countertop = markNamedPart(makeMesh('counter_marble_top', bakeConvexEdgeHighlight(makeRoundedBox(
        L.counterW + 0.05 * S, L.topThick, L.counterD + 0.05 * S, 0.018 * S, 2, smoothVal
    )), matStone));
    countertop.position.set(0, L.counterTopY - L.topThick * 0.5, 0);
    baseGroup.add(countertop);

    // 8. Upper Glass Pastry Display Vitrine (Curved Front Profile + Brass Frame + Openable Rear Doors)
    const vitrineGroup = makeGroup('pastry_vitrine_group');
    animGroup.add(vitrineGroup);

    const vBaseY = L.counterTopY;
    const vTopY = L.counterTopY + L.vitrineH;
    const vFrontZ = L.vitrineZ + L.vitrineD * 0.5;
    const vRearZ = L.vitrineZ - L.vitrineD * 0.5;
    const vTopFrontZ = vFrontZ - 0.14 * S;

    const vitrineTrayBase = makeMesh('vitrine_marble_deck', makeRoundedBox(L.vitrineW, 0.024 * S, L.vitrineD, 0.008 * S, 2, 2.5), matBrass);
    vitrineTrayBase.position.set(L.vitrineX, vBaseY + 0.012 * S, L.vitrineZ);
    vitrineGroup.add(vitrineTrayBase);

    // Brass structural posts & rails
    const rPost = 0.014 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = L.vitrineX + sgn * (L.vitrineW * 0.5 - rPost);
        makeStrutBetween(`vitrine_post_rear_${tag}`, [px, vBaseY + 0.01 * S, vRearZ + rPost], [px, vTopY, vRearZ + rPost], rPost, matBrass, { parent: vitrineGroup, embed: 0.012 * S });
        makeStrutBetween(`vitrine_post_front_${tag}`, [px, vBaseY + 0.01 * S, vFrontZ - rPost], [px, vTopY, vTopFrontZ], rPost, matBrass, { parent: vitrineGroup, embed: 0.012 * S });
        makeStrutBetween(`vitrine_rail_top_${tag}`, [px, vTopY, vRearZ + rPost], [px, vTopY, vTopFrontZ], rPost * 0.92, matBrass, { parent: vitrineGroup, embed: 0.012 * S });

        // Side trapezoidal glass panel (axis: 'x' maps 2D (u,v) -> (-w, v, u), so u = +Z)
        const sidePts = [
            [vRearZ + 0.018 * S, vBaseY + 0.02 * S],
            [vFrontZ - 0.018 * S, vBaseY + 0.02 * S],
            [vTopFrontZ - 0.006 * S, vTopY - 0.010 * S],
            [vRearZ + 0.018 * S, vTopY - 0.010 * S]
        ];
        const sideGlass = makeMesh(`vitrine_glass_side_${tag}`, makeBeveledExtrude(sidePts, 0.010 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 }), matGlass, false);
        sideGlass.position.set(px, 0, 0);
        vitrineGroup.add(sideGlass);
    }

    makeStrutBetween('vitrine_rail_front_top', [L.vitrineX - L.vitrineW * 0.5 + rPost, vTopY, vTopFrontZ], [L.vitrineX + L.vitrineW * 0.5 - rPost, vTopY, vTopFrontZ], rPost, matBrass, { parent: vitrineGroup, embed: 0.012 * S });
    makeStrutBetween('vitrine_rail_rear_top', [L.vitrineX - L.vitrineW * 0.5 + rPost, vTopY, vRearZ + rPost], [L.vitrineX + L.vitrineW * 0.5 - rPost, vTopY, vRearZ + rPost], rPost, matBrass, { parent: vitrineGroup, embed: 0.012 * S });

    // Top Glass Canopy & Slanted Front Glass Panel
    const topGlassD = (vTopFrontZ - vRearZ) - 0.01 * S;
    const topGlass = markNamedPart(makeMesh('vitrine_glass_top', makeRoundedBox(L.vitrineW - 0.02 * S, 0.014 * S, topGlassD, 0.004 * S, 1, 2.5), matGlass, false));
    topGlass.position.set(L.vitrineX, vTopY + 0.002 * S, (vRearZ + vTopFrontZ) * 0.5);

    const slantDz = vFrontZ - rPost - vTopFrontZ;
    const slantDy = vTopY - (vBaseY + 0.02 * S);
    const slantLen = Math.hypot(slantDz, slantDy);
    const slantAngle = Math.atan2(slantDz, slantDy);
    const frontGlass = markNamedPart(makeMesh('vitrine_glass_front', makeRoundedBox(L.vitrineW - 0.032 * S, slantLen, 0.012 * S, 0.003 * S, 1, 2.5), matGlass, false));
    frontGlass.position.set(L.vitrineX, vBaseY + 0.02 * S + slantDy * 0.5, (vFrontZ - rPost + vTopFrontZ) * 0.5);
    frontGlass.rotation.x = -slantAngle;
    vitrineGroup.add(topGlass, frontGlass);

    // Warm Under-Crown Display Light Bar (Localized Accent Emissive <= 10%)
    const ledBar = makeMesh('vitrine_led_strip', makeRoundedBox(L.vitrineW - 0.10 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5), matGlow, false);
    ledBar.position.set(L.vitrineX, vTopY - 0.016 * S, vTopFrontZ - 0.04 * S);
    vitrineGroup.add(ledBar);

    // 9. Interior Pastry Shelves & Sculpted Pastries (Driven by shelfTiers)
    const bouleGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.0, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.0, seed: 11 });
    const tartBaseGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.044 * S, 0.024 * S], [0.038 * S, 0.028 * S], [0, 0.026 * S]], 10);
    const tartTopGeo = makeSmoothBlob(0.030 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 3.5, scaleX: 1.1, scaleY: 0.55, scaleZ: 1.1, seed: 23 });
    const croissantGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 4.0, scaleX: 1.65, scaleY: 0.68, scaleZ: 0.82, seed: 37 });

    const tierCountTotal = L.shelfTiers + 1; // Bottom marble deck + shelfTiers upper glass shelves
    for (let t = 0; t < tierCountTotal; t++) {
        const frac = t / tierCountTotal;
        const shelfY = vBaseY + 0.026 * S + frac * (L.vitrineH - 0.10 * S);
        const shelfD = L.vitrineD * (0.86 - frac * 0.24);
        const shelfZ = vRearZ + 0.035 * S + shelfD * 0.5;
        const shelfW = L.vitrineW - 0.065 * S;

        if (t > 0) {
            const shelfGlass = makeMesh(`vitrine_shelf_${t}`, makeRoundedBox(shelfW, 0.012 * S, shelfD, 0.004 * S, 1, 2.5), matGlass, false);
            shelfGlass.position.set(L.vitrineX, shelfY, shelfZ);
            vitrineGroup.add(shelfGlass);
            for (const sgn of [-1, 1]) {
                const brk = makeMesh(`vitrine_shelf_bracket_${t}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.016 * S, shelfD * 0.85, 0.004 * S, 1, 2.5), matBrass);
                brk.position.set(L.vitrineX + sgn * (shelfW * 0.5 - 0.004 * S), shelfY - 0.010 * S, shelfZ);
                vitrineGroup.add(brk);
            }
        }

        // Brass pastry tray + sculpted pastries per tier
        const trayCols = Math.max(2, Math.round(shelfW / (0.34 * S)));
        const trayW = (shelfW - 0.06 * S) / trayCols - 0.025 * S;
        const trayD = shelfD * 0.78;
        for (let c = 0; c < trayCols; c++) {
            const tx = L.vitrineX - shelfW * 0.5 + 0.03 * S + (c + 0.5) * ((shelfW - 0.06 * S) / trayCols);
            const tray = makeMesh(`pastry_tray_${t}_${c}`, makeRecessedPanel(trayW, 0.014 * S, trayD, 0.012 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' }), matPaper);
            tray.position.set(tx, shelfY + 0.011 * S, shelfZ);
            vitrineGroup.add(tray);

            const itemY = shelfY + 0.015 * S;
            const kind = (t + c) % 3;
            if (kind === 0) {
                const loaf = makeMesh(`pastry_boule_${t}_${c}`, bouleGeo, matPastry);
                loaf.position.set(tx, itemY + 0.030 * S, shelfZ);
                loaf.rotation.y = (rand() - 0.5) * 0.35;
                vitrineGroup.add(loaf);
            } else if (kind === 1) {
                for (const ox of [-0.048 * S, 0.048 * S]) {
                    const tBase = makeMesh(`pastry_tart_base_${t}_${c}_${ox > 0 ? 'a' : 'b'}`, tartBaseGeo, matPastry);
                    tBase.position.set(tx + ox, itemY, shelfZ);
                    const tTop = makeMesh(`pastry_tart_top_${t}_${c}_${ox > 0 ? 'a' : 'b'}`, tartTopGeo, matFrosting);
                    tTop.position.set(tx + ox, itemY + 0.028 * S, shelfZ);
                    vitrineGroup.add(tBase, tTop);
                }
            } else {
                for (const oz of [-0.042 * S, 0.042 * S]) {
                    const cr = makeMesh(`pastry_croissant_${t}_${c}_${oz > 0 ? 'a' : 'b'}`, croissantGeo, matPastry);
                    cr.position.set(tx, itemY + 0.022 * S, shelfZ + oz);
                    cr.rotation.y = (rand() - 0.5) * 0.25;
                    vitrineGroup.add(cr);
                }
            }
        }
    }
    bouleGeo.dispose(); tartBaseGeo.dispose(); tartTopGeo.dispose(); croissantGeo.dispose();

    // 10. Outward-Swinging Rear Glass Service Doors (-Z Face: door_l_pivot at +X swings +Y, door_r_pivot at -X swings -Y)
    const doorHalfW = (L.vitrineW - 0.04 * S) * 0.5;
    const doorH = L.vitrineH - 0.032 * S;
    const doorY = vBaseY + 0.022 * S + doorH * 0.5;
    const openAngleRad = openAmount * (85 * Math.PI / 180);

    for (const sgn of [1, -1]) {
        const isLeft = sgn > 0;
        const tag = isLeft ? 'l' : 'r';
        const hingeX = L.vitrineX + sgn * (L.vitrineW * 0.5 - rPost);
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, doorY, vRearZ + 0.008 * S], {
            role: 'vitrine_door', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: isLeft ? [0, 110] : [-110, 0] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
            rot: [0, isLeft ? openAngleRad : -openAngleRad, 0]
        });
        const localCenterX = -sgn * (doorHalfW * 0.5 - 0.004 * S);
        const frameTop = makeMesh(`door_${tag}_frame_top`, makeRoundedBox(doorHalfW - 0.008 * S, 0.020 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
        frameTop.position.set(localCenterX, doorH * 0.5 - 0.010 * S, 0);
        const frameBot = makeMesh(`door_${tag}_frame_bot`, makeRoundedBox(doorHalfW - 0.008 * S, 0.020 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
        frameBot.position.set(localCenterX, -doorH * 0.5 + 0.010 * S, 0);
        const frameHinge = makeMesh(`door_${tag}_frame_hinge`, makeRoundedBox(0.020 * S, doorH, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
        frameHinge.position.set(-sgn * 0.010 * S, 0, 0);
        const frameLatch = makeMesh(`door_${tag}_frame_latch`, makeRoundedBox(0.020 * S, doorH, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
        frameLatch.position.set(-sgn * (doorHalfW - 0.014 * S), 0, 0);
        const doorPane = makeMesh(`door_${tag}_glass`, makeRoundedBox(doorHalfW - 0.040 * S, doorH - 0.040 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlass, false);
        doorPane.position.set(localCenterX, 0, 0);
        const doorHandle = makeMesh(`door_${tag}_handle`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.095 * S, 0.026 * S, 0.005 * S, 1, 2.5)), matBrass);
        doorHandle.position.set(-sgn * (doorHalfW - 0.036 * S), 0, -0.018 * S);
        doorOff.add(frameTop, frameBot, frameHinge, frameLatch, doorPane, doorHandle);
    }

    // 11. Checkout POS Cash Register & Tabletop Props (Controlled by hasRegister)
    if (L.hasRegister) {
        const regGroup = makeGroup('checkout_register_group');
        regGroup.position.set(L.checkoutX, L.counterTopY, -0.02 * S);
        animGroup.add(regGroup);

        const regBase = markNamedPart(makeMesh('pos_register_base', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.075 * S, 0.28 * S, 0.012 * S, 2, 2.5)), matDarkMetal));
        regBase.position.set(0, 0.0375 * S, 0);
        const regNeck = makeMesh('pos_register_neck', makeRoundedBox(0.09 * S, 0.14 * S, 0.08 * S, 0.010 * S, 1, 2.5), matBrass);
        regNeck.position.set(0, 0.12 * S, -0.04 * S);
        const regScreenHousing = markNamedPart(makeMesh('pos_register_screen', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.18 * S, 0.032 * S, 0.010 * S, 2, 2.5)), matDarkMetal));
        regScreenHousing.position.set(0, 0.21 * S, -0.03 * S);
        regScreenHousing.rotation.x = 0.24;
        regGroup.add(regBase, regNeck, regScreenHousing);

        // Staff-facing POS screen decal on -Z face of tilted monitor
        mountSurfaceDecal('pos_screen_decal', regScreenHousing, posScreenDecalMat, [0.24 * S, 0.14 * S], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: regScreenHousing
        });

        // Customer-facing small brass logo badge on back of POS monitor (+Z)
        const custBadge = makeMesh('pos_customer_badge', makeRoundedBox(0.11 * S, 0.045 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
        custBadge.position.set(0, 0, 0.018 * S);
        regScreenHousing.add(custBadge);

        // Ceramic utensil jar + napkin holder beside register
        const jarGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.048 * S, 0.05 * S], [0.042 * S, 0.12 * S], [0.034 * S, 0.12 * S], [0.034 * S, 0.018 * S], [0, 0.018 * S]], 12);
        const jar = makeMesh('counter_utensil_jar', jarGeo, matAccent);
        jar.position.set(-0.19 * S, 0, 0.16 * S);
        regGroup.add(jar);
        jarGeo.dispose();

        const napkinBlock = makeMesh('counter_napkin_holder', makeRoundedBox(0.11 * S, 0.085 * S, 0.055 * S, 0.008 * S, 1, 2.5), matPaper);
        napkinBlock.position.set(0.16 * S, 0.0425 * S, 0.20 * S);
        napkinBlock.rotation.y = -0.18;
        regGroup.add(napkinBlock);
    }

    // 12. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [L.checkoutX, L.counterTopY, 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [L.vitrineX, vTopY + 0.009 * S, (vRearZ + vTopFrontZ) * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [L.vitrineX, vBaseY + 0.028 * S, L.vitrineZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', drawerOff, [0, -0.01 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [-L.counterW * 0.15, L.plinthH + L.bodyH * 0.42 + 0.015 * S, rearInnerZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(baseGroup, { name: 'col_bakery_counter_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(vitrineGroup, { name: 'col_bakery_vitrine_case', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}