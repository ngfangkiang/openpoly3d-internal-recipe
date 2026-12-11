// Asset: bakery_sales_counter | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Commercial artisanal bakery sales counter with sloped glass pastry vitrine,
// tiered displays, outward-swinging rear service doors, POS register, and sliding cash drawer.

export const meta = {
    id: 'bakery_sales_counter',
    name: 'Bakery Sales Counter',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['retail_counter', 'display_case', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bakery', 'counter', 'pastry', 'display_case', 'retail', 'shop', 'wood', 'glass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'french_patisserie', options: ['french_patisserie', 'rustic_sourdough', 'mint_gelato'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.90, min: 1.55, max: 2.25, step: 0.15 },
        shelfTiers: { type: 'integer', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'French Patisserie', values: { colorway: 'french_patisserie', accentColor: '', widthSpan: 1.90, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Corner Bakery', values: { colorway: 'rustic_sourdough', accentColor: '', widthSpan: 1.55, shelfTiers: 1, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Showcase', values: { colorway: 'french_patisserie', accentColor: '', widthSpan: 2.25, shelfTiers: 3, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Warm Display', values: { colorway: 'rustic_sourdough', accentColor: '#FF9E2C', widthSpan: 1.90, shelfTiers: 3, openAmount: 0.3, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mint Gelato Bar', values: { colorway: 'mint_gelato', accentColor: '#00E5FF', widthSpan: 2.05, shelfTiers: 1, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artisan_bread_rack', 'espresso_bar_machine', 'cafe_bistro_table', 'bakery_chalkboard_sign'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['french_patisserie', 'rustic_sourdough', 'mint_gelato'], 'french_patisserie');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.55, 2.25, 1.90);
    const shelfTiers = clampInt(options.shelfTiers, 1, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        french_patisserie: {
            panel: '#F2E8D5', wood: '#8B5A32', marble: '#F7F3EC', brass: '#D4A24C',
            darkMetal: '#383E48', pastry: '#C87E36', frosting: '#FFF2E6', berry: '#C93B4B',
            basket: '#B58952', signBg: '#2C241E', glow: '#FFB347'
        },
        rustic_sourdough: {
            panel: '#6E4726', wood: '#9C6B3F', marble: '#E8E0D4', brass: '#C9963E',
            darkMetal: '#2E333B', pastry: '#B86B28', frosting: '#F5E6D3', berry: '#A8323E',
            basket: '#A47842', signBg: '#1E1A17', glow: '#FF9E2C'
        },
        mint_gelato: {
            panel: '#8CC9B8', wood: '#C99E6B', marble: '#F9FBFC', brass: '#D9B25F',
            darkMetal: '#3F4B56', pastry: '#D1893E', frosting: '#FFE3EC', berry: '#E04868',
            basket: '#C29A63', signBg: '#213B38', glow: '#FFE599'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.french_patisserie;
    const glowHex = resolveHex(accentColor, pal.glow);

    const W = widthSpan * S;
    const D = 0.80 * S;
    const baseH = 0.80 * S;
    const plinthH = 0.10 * S;
    const topThick = 0.052 * S;
    const vitW = W * 0.62;
    const vitH = 0.56 * S;
    const vitD = D * 0.88;
    const vitCenterX = W * 0.5 - vitW * 0.5 - 0.04 * S;
    const posW = W - vitW - 0.10 * S;
    const posCenterX = -W * 0.5 + posW * 0.5 + 0.04 * S;

    const L = strictLayout({
        S, W, D, baseH, plinthH, topThick,
        bodyH: baseH - plinthH - topThick,
        vitW, vitH, vitD, vitCenterX,
        vitTopY: baseH + vitH,
        vitTopD: vitD * 0.62,
        posW, posCenterX,
        drawerW: Math.min(posW * 0.82, 0.46 * S),
        drawerH: 0.12 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.30 * S,
        shelfTiers,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matPanel = makeMat('mat_counter_panel', 'primary_surface', {
        color: pal.panel, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
    });
    const matWood = makeMat('mat_counter_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matMarble = makeMat('mat_counter_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.34, metalness: 0.04
    });
    const matBrass = makeMat('mat_counter_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_counter_dark', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84
    });
    const matPastry = makeMat('mat_pastry_crust', 'organic_skin', {
        color: pal.pastry, roughness: 0.64, metalness: 0.02
    });
    const matFrosting = makeMat('mat_pastry_frosting', 'cloth_accent', {
        color: pal.frosting, roughness: 0.44, metalness: 0.02
    });
    const matBerry = makeMat('mat_pastry_berry', 'secondary_trim', {
        color: pal.berry, roughness: 0.22, metalness: 0.05
    });
    const matBasket = makeMat('mat_bread_basket', 'secondary_trim', {
        color: pal.basket, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
        color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_vitrine_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_bakery_sign_decal', (ctx, cw, ch) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, cw, ch);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, cw - 28, ch - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, cw - 52, ch - 52);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOULANGERIE', cw * 0.5, ch * 0.40, cw - 80);
        ctx.fillStyle = pal.brass;
        ctx.font = '600 26px sans-serif';
        ctx.fillText('ARTISAN PASTRY · FRESH DAILY', cw * 0.5, ch * 0.68, cw - 90);
    }, {
        width: 512, height: 256, roughness: 0.42, metalness: 0.08, transparent: false,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.28
    });

    const matPosScreen = makeCanvasDecal('mat_pos_screen_decal', (ctx, cw, ch) => {
        ctx.fillStyle = '#1B222C';
        ctx.fillRect(0, 0, cw, ch);
        ctx.fillStyle = '#2B3646';
        ctx.fillRect(16, 16, cw - 32, 54);
        ctx.fillStyle = '#FFD27F';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('ORDER #042', 32, 52, cw * 0.5);
        ctx.fillStyle = '#7CE8A6';
        ctx.textAlign = 'right';
        ctx.fillText('$18.50', cw - 32, 52, cw * 0.35);
        const rows = [
            ['2x Butter Croissant', '$7.00'],
            ['1x Berry Tartlet', '$5.50'],
            ['1x Country Baguette', '$6.00']
        ];
        ctx.font = '24px monospace';
        rows.forEach((r, i) => {
            const ry = 115 + i * 54;
            ctx.fillStyle = '#E8EEF5';
            ctx.textAlign = 'left';
            ctx.fillText(r[0], 32, ry, cw * 0.62);
            ctx.fillStyle = '#B8C4D0';
            ctx.textAlign = 'right';
            ctx.fillText(r[1], cw - 32, ry, cw * 0.25);
        });
        ctx.fillStyle = '#3B8C5A';
        ctx.fillRect(24, ch - 84, cw - 48, 56);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PAY · CARD / TAP', cw * 0.5, ch - 46, cw - 80);
    }, {
        width: 512, height: 384, roughness: 0.16, metalness: 0.05, transparent: false,
        dayEmissive: '#88C8FF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#88C8FF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.french_patisserie;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_counter_panel) matByName.mat_counter_panel.color.set(p.panel);
        if (matByName.mat_counter_wood) matByName.mat_counter_wood.color.set(p.wood);
        if (matByName.mat_counter_marble) matByName.mat_counter_marble.color.set(p.marble);
        if (matByName.mat_counter_brass) matByName.mat_counter_brass.color.set(p.brass);
        if (matByName.mat_counter_dark) matByName.mat_counter_dark.color.set(p.darkMetal);
        if (matByName.mat_pastry_frosting) matByName.mat_pastry_frosting.color.set(p.frosting);
        if (matByName.mat_pastry_berry) matByName.mat_pastry_berry.color.set(p.berry);
        if (matByName.mat_vitrine_led) {
            matByName.mat_vitrine_led.color.set(g);
            setDayEmissive(matByName.mat_vitrine_led, g, 0.22);
            setNightEmissive(matByName.mat_vitrine_led, g, 1.45);
        }
        if (matByName.mat_bakery_sign_decal) {
            setNightEmissive(matByName.mat_bakery_sign_decal, g, 0.28);
        }
    });

    // ---- 1. Base Counter Carcass, Plinth & Leveling Feet ----
    const baseGroup = makeGroup('counter_base_group');
    animGroup.add(baseGroup);

    const plinth = markNamedPart(makeMesh(
        'counter_plinth',
        makeRoundedBox(L.W - 0.06 * S, L.plinthH, L.D - 0.08 * S, 0.012 * S, 2, 2.4),
        matDarkMetal
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinth);

    const footGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.028 * S, 0.022 * S], [0.022 * S, 0.045 * S], [0, 0.045 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const ft = makeMesh(`counter_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            ft.position.set(sx * (L.W * 0.5 - 0.09 * S), 0, sz * (L.D * 0.5 - 0.10 * S));
            baseGroup.add(ft);
        }
    }
    footGeo.dispose();

    const bodyY = L.plinthH + L.bodyH * 0.5;
    const carcass = markNamedPart(makeMesh(
        'counter_carcass',
        makeRoundedBox(L.W, L.bodyH + 0.012 * S, L.D, 0.018 * S, 2, L.smoothness),
        matPanel
    ));
    carcass.position.set(0, bodyY, 0);
    baseGroup.add(carcass);

    // Side wood pilasters (stepped proud by 0.010 * S to avoid Z-fighting)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(
            `counter_side_panel_${tag}`,
            makeRecessedPanel(0.032 * S, L.bodyH - 0.06 * S, L.D - 0.08 * S, 0.045 * S, 0.016 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        );
        sidePanel.position.set(sgn * (L.W * 0.5 + 0.008 * S), bodyY, 0);
        baseGroup.add(sidePanel);
    }

    // Front (+Z) wainscoting bays (3 panels)
    const bayCount = 3;
    const bayGap = 0.036 * S;
    const bayW = (L.W - 0.12 * S - bayGap * (bayCount - 1)) / bayCount;
    const bayH = L.bodyH - 0.08 * S;
    let centerFrontBay = null;
    for (let i = 0; i < bayCount; i++) {
        const bx = -L.W * 0.5 + 0.06 * S + bayW * 0.5 + i * (bayW + bayGap);
        const bay = makeMesh(
            `counter_front_wainscot_${i + 1}`,
            makeRecessedPanel(bayW, bayH, 0.032 * S, 0.042 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }),
            matWood
        );
        bay.position.set(bx, bodyY, L.D * 0.5 + 0.008 * S);
        baseGroup.add(bay);
        if (i === 1) centerFrontBay = bay;
    }

    // Front brass signboard plaque strictly proud of center wainscoting via mountOnBounds
    const plaqueW = Math.min(bayW * 0.88, 0.54 * S);
    const plaqueH = 0.24 * S;
    const plaqueFrame = markNamedPart(makeMesh(
        'bakery_front_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.024 * S, 0.008 * S, 2, 2.4)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, centerFrontBay, '+z', -0.004 * S, [0, 0.04 * S, 0], baseGroup);
    mountSurfaceDecal('bakery_sign_decal', plaqueFrame, matSignDecal, [plaqueW * 0.90, plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045, parent: baseGroup
    });

    // Front brass customer bag rail
    const railY = L.plinthH + 0.18 * S;
    const railZ = L.D * 0.5 + 0.068 * S;
    makeStrutBetween('customer_rail_bar', [-L.W * 0.44, railY, railZ], [L.W * 0.44, railY, railZ], 0.013 * S, matBrass, { parent: baseGroup, embed: 0.010 * S });
    for (const rx of [-L.W * 0.40, 0, L.W * 0.40]) {
        makeStrutBetween(`customer_rail_post_${rx < 0 ? 'r' : rx > 0 ? 'l' : 'c'}`, [rx, railY, L.D * 0.5 - 0.01 * S], [rx, railY, railZ], 0.010 * S, matBrass, { parent: baseGroup, embed: 0.010 * S });
    }

    // Marble countertop slab + brass bullnose molding
    const counterTop = markNamedPart(makeMesh(
        'counter_marble_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.045 * S, L.topThick, L.D + 0.045 * S, 0.016 * S, 2, 2.5)),
        matMarble
    ));
    counterTop.position.set(0, L.baseH - L.topThick * 0.5, 0);
    baseGroup.add(counterTop);

    const underTrim = makeMesh(
        'counter_brass_molding',
        makeRoundedBox(L.W + 0.018 * S, 0.020 * S, L.D + 0.018 * S, 0.006 * S, 1, 2.5),
        matBrass
    );
    underTrim.position.set(0, L.baseH - L.topThick - 0.008 * S, 0);
    baseGroup.add(underTrim);

    // ---- 2. Rear (-Z) Baker Service Bays, Louvers & Prismatic Sliding Cash Drawer ----
    const rearAlcoveW = L.vitW - 0.08 * S;
    const rearAlcove = markNamedPart(makeMesh(
        'counter_rear_supply_alcove',
        makeRecessedPanel(rearAlcoveW, L.bodyH - 0.08 * S, 0.24 * S, 0.036 * S, 0.20 * S, 0.006 * S, { upAxis: '-z' }),
        matWood
    ));
    rearAlcove.position.set(L.vitCenterX, bodyY, -L.D * 0.5 + 0.11 * S);
    baseGroup.add(rearAlcove);

    const rearShelf = makeMesh(
        'counter_rear_supply_shelf',
        makeRoundedBox(rearAlcoveW - 0.08 * S, 0.024 * S, 0.18 * S, 0.006 * S, 1, 2.5),
        matWood
    );
    rearShelf.position.set(L.vitCenterX, bodyY, -L.D * 0.5 + 0.11 * S);
    baseGroup.add(rearShelf);

    // Stacked pastry takeaway boxes on rear supply shelf
    for (let b = 0; b < 2; b++) {
        const boxMesh = makeMesh(
            `rear_pastry_box_${b + 1}`,
            makeRoundedBox(0.24 * S, 0.09 * S, 0.16 * S, 0.008 * S, 1, 2.5),
            matFrosting
        );
        boxMesh.position.set(L.vitCenterX - 0.14 * S + b * 0.28 * S, bodyY + 0.056 * S, -L.D * 0.5 + 0.10 * S);
        boxMesh.rotation.y = (rand() - 0.5) * 0.09;
        baseGroup.add(boxMesh);
    }

    // Rear louver compressor vent beneath POS wing
    const louverW = L.posW - 0.08 * S;
    const louverH = 0.28 * S;
    const louverY = L.plinthH + louverH * 0.5 + 0.05 * S;
    const louverFrame = makeMesh(
        'counter_rear_vent_frame',
        makeRecessedPanel(louverW, louverH, 0.036 * S, 0.026 * S, 0.022 * S, 0.005 * S, { upAxis: '-z' }),
        matDarkMetal
    );
    louverFrame.position.set(L.posCenterX, louverY, -L.D * 0.5 - 0.008 * S);
    baseGroup.add(louverFrame);
    for (let lv = 0; lv < 4; lv++) {
        const slat = makeMesh(
            `counter_vent_slat_${lv + 1}`,
            makeRoundedBox(louverW - 0.06 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.5),
            matBrass
        );
        slat.position.set(L.posCenterX, louverY - 0.075 * S + lv * 0.050 * S, -L.D * 0.5 - 0.016 * S);
        slat.rotation.x = 0.35;
        baseGroup.add(slat);
    }

    // Prismatic sliding cash drawer (-Z baker side)
    const drawerY = L.baseH - L.topThick - L.drawerH * 0.5 - 0.055 * S;
    const drawerBay = makeMesh(
        'counter_cash_drawer_bay',
        makeRecessedPanel(L.drawerW + 0.04 * S, L.drawerH + 0.04 * S, 0.04 * S, 0.018 * S, 0.028 * S, 0.005 * S, { upAxis: '-z' }),
        matDarkMetal
    );
    drawerBay.position.set(L.posCenterX, drawerY, -L.D * 0.5 - 0.006 * S);
    baseGroup.add(drawerBay);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [L.posCenterX, drawerY, -L.D * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'cash_drawer_tray',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matDarkMetal
    ));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'cash_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.02 * S, L.drawerH + 0.016 * S, 0.024 * S, 0.008 * S, 2, 2.4)),
        matWood
    );
    drawerFront.position.set(0, 0, -0.012 * S);
    const drawerPull = makeMesh(
        'cash_drawer_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, 0, -0.032 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // ---- 3. Upper Glass Pastry Vitrine (+X / Center Showcase) ----
    const vitGroup = makeGroup('vitrine_showcase_group');
    animGroup.add(vitGroup);

    const vitBaseZ = 0.02 * S;
    const vitFrontBotZ = vitBaseZ + L.vitD * 0.5;
    const vitRearZ = vitBaseZ - L.vitD * 0.5;
    const vitFrontTopZ = vitRearZ + L.vitTopD;
    const vitInnerW = L.vitW - 0.056 * S;

    // Recessed chilled base tray inside vitrine
    const vitDeck = markNamedPart(makeMesh(
        'vitrine_base_tray',
        makeRecessedPanel(L.vitW, 0.044 * S, L.vitD, 0.026 * S, 0.024 * S, 0.006 * S, { upAxis: '+y' }),
        matDarkMetal
    ));
    vitDeck.position.set(L.vitCenterX, L.baseH + 0.018 * S, vitBaseZ);
    vitGroup.add(vitDeck);

    // Structural brass corner posts (rear vertical + front sloped) & top rails
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = L.vitCenterX + sgn * (L.vitW * 0.5 - 0.016 * S);
        makeStrutBetween(`vitrine_post_rear_${tag}`, [px, L.baseH, vitRearZ + 0.016 * S], [px, L.vitTopY, vitRearZ + 0.016 * S], 0.014 * S, matBrass, { parent: vitGroup, embed: 0.012 * S });
        makeStrutBetween(`vitrine_post_front_${tag}`, [px, L.baseH, vitFrontBotZ - 0.016 * S], [px, L.vitTopY, vitFrontTopZ - 0.016 * S], 0.014 * S, matBrass, { parent: vitGroup, embed: 0.012 * S });
        makeStrutBetween(`vitrine_rail_top_side_${tag}`, [px, L.vitTopY, vitRearZ + 0.016 * S], [px, L.vitTopY, vitFrontTopZ - 0.016 * S], 0.013 * S, matBrass, { parent: vitGroup, embed: 0.010 * S });
    }
    makeStrutBetween('vitrine_rail_top_front', [L.vitCenterX - L.vitW * 0.5 + 0.016 * S, L.vitTopY, vitFrontTopZ - 0.016 * S], [L.vitCenterX + L.vitW * 0.5 - 0.016 * S, L.vitTopY, vitFrontTopZ - 0.016 * S], 0.014 * S, matBrass, { parent: vitGroup, embed: 0.010 * S });
    makeStrutBetween('vitrine_rail_top_rear', [L.vitCenterX - L.vitW * 0.5 + 0.016 * S, L.vitTopY, vitRearZ + 0.016 * S], [L.vitCenterX + L.vitW * 0.5 - 0.016 * S, L.vitTopY, vitRearZ + 0.016 * S], 0.014 * S, matBrass, { parent: vitGroup, embed: 0.010 * S });

    // Under-cornice warm showcase LED strip
    const ledStrip = markNamedPart(makeMesh(
        'vitrine_led_strip',
        makeRoundedBox(vitInnerW - 0.04 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.4),
        matGlow, false
    ));
    ledStrip.position.set(L.vitCenterX, L.vitTopY - 0.022 * S, vitFrontTopZ - 0.042 * S);
    vitGroup.add(ledStrip);

    // Top glass serving deck & sloped front glass pane
    const topGlass = markNamedPart(makeMesh(
        'vitrine_top_glass',
        makeRoundedBox(L.vitW - 0.012 * S, 0.016 * S, L.vitTopD, 0.005 * S, 1, 2.5),
        matGlass, false
    ));
    topGlass.position.set(L.vitCenterX, L.vitTopY + 0.004 * S, (vitRearZ + vitFrontTopZ) * 0.5);
    vitGroup.add(topGlass);

    const slantDZ = vitFrontBotZ - vitFrontTopZ;
    const slantLen = Math.hypot(L.vitH, slantDZ);
    const slantAngle = Math.atan2(slantDZ, L.vitH);
    const frontGlass = markNamedPart(makeMesh(
        'vitrine_front_glass',
        makeRoundedBox(vitInnerW, slantLen - 0.02 * S, 0.012 * S, 0.004 * S, 1, 2.5),
        matGlass, false
    ));
    frontGlass.position.set(L.vitCenterX, L.baseH + L.vitH * 0.5, (vitFrontBotZ + vitFrontTopZ) * 0.5 - 0.012 * S);
    frontGlass.rotation.x = -slantAngle;
    vitGroup.add(frontGlass);

    // Left & right sloped glass side panels
    for (const sgn of [-1, 1]) {
        const sideGlass = makeMesh(
            `vitrine_side_glass_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.012 * S, L.vitH - 0.03 * S, L.vitTopD + slantDZ * 0.45, 0.004 * S, 1, 2.5),
            matGlass, false
        );
        sideGlass.position.set(L.vitCenterX + sgn * (L.vitW * 0.5 - 0.016 * S), L.baseH + L.vitH * 0.5, vitRearZ + (L.vitTopD + slantDZ * 0.45) * 0.5 + 0.01 * S);
        vitGroup.add(sideGlass);
    }

    // ---- 4. Tiered Pastry Shelves & Sculpted Baked Goods (Driven by `shelfTiers`) ----
    const croissantGeo = makeTaperedTube(
        [[-0.048 * S, 0.010 * S, -0.018 * S], [-0.024 * S, 0.024 * S, 0.012 * S], [0, 0.028 * S, 0.018 * S], [0.024 * S, 0.024 * S, 0.012 * S], [0.048 * S, 0.010 * S, -0.018 * S]],
        [0.008 * S, 0.020 * S, 0.024 * S, 0.020 * S, 0.008 * S],
        10, 8
    );
    const cakeStandGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.056 * S, 0.014 * S], [0.018 * S, 0.026 * S],
        [0.016 * S, 0.070 * S], [0.115 * S, 0.078 * S], [0.115 * S, 0.088 * S], [0, 0.088 * S]
    ], 14);
    const bouleGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.2, scaleX: 1.12, scaleY: 0.68, scaleZ: 1.0, seed: 11 });

    // Base deck hero display: Cake on turned brass stand + tray of golden croissants
    const cakeStand = markNamedPart(makeMesh('vitrine_cake_stand', cakeStandGeo, matBrass));
    cakeStand.position.set(L.vitCenterX + vitInnerW * 0.24, L.baseH + 0.026 * S, vitBaseZ + 0.02 * S);
    vitGroup.add(cakeStand);

    const cakeBase = makeMesh('hero_layer_cake', makeRoundedBox(0.17 * S, 0.085 * S, 0.17 * S, 0.040 * S, 2, 2.2), matFrosting);
    cakeBase.position.set(cakeStand.position.x, L.baseH + 0.152 * S, cakeStand.position.z);
    vitGroup.add(cakeBase);
    for (let br = 0; br < 5; br++) {
        const ang = (br / 5) * Math.PI * 2;
        const rRing = br === 4 ? 0 : 0.044 * S;
        const berry = makeMesh(`cake_berry_${br + 1}`, new THREE.SphereGeometry(0.014 * S, 7, 6), matBerry);
        berry.position.set(cakeBase.position.x + Math.cos(ang) * rRing, L.baseH + 0.200 * S, cakeBase.position.z + Math.sin(ang) * rRing);
        vitGroup.add(berry);
    }

    const baseTray = makeMesh('vitrine_base_croissant_tray', makeRoundedBox(vitInnerW * 0.44, 0.014 * S, L.vitD * 0.56, 0.005 * S, 1, 2.5), matWood);
    baseTray.position.set(L.vitCenterX - vitInnerW * 0.20, L.baseH + 0.032 * S, vitBaseZ + 0.04 * S);
    vitGroup.add(baseTray);
    for (let c = 0; c < 3; c++) {
        const cr = makeMesh(`pastry_croissant_base_${c + 1}`, croissantGeo, matPastry);
        cr.position.set(baseTray.position.x - 0.11 * S + c * 0.11 * S, L.baseH + 0.044 * S, baseTray.position.z + (c % 2 === 0 ? -0.05 : 0.05) * S);
        cr.rotation.y = (rand() - 0.5) * 0.35;
        vitGroup.add(cr);
    }

    // Dynamic elevated shelves (`shelfTiers`: 1..3)
    const shelfSpacing = (L.vitH - 0.16 * S) / (L.shelfTiers + 1);
    for (let t = 1; t <= L.shelfTiers; t++) {
        const sy = L.baseH + 0.14 * S + t * shelfSpacing * 0.88;
        const fracY = (sy - L.baseH) / L.vitH;
        const availFrontZ = vitFrontBotZ - slantDZ * fracY - 0.045 * S;
        const sDepth = Math.max(0.22 * S, availFrontZ - (vitRearZ + 0.055 * S));
        const sCenterZ = vitRearZ + 0.055 * S + sDepth * 0.5;

        const shelfGlass = markNamedPart(makeMesh(
            `vitrine_shelf_tier_${t}`,
            makeRoundedBox(vitInnerW - 0.04 * S, 0.014 * S, sDepth, 0.004 * S, 1, 2.5),
            matGlass, false
        ));
        shelfGlass.position.set(L.vitCenterX, sy, sCenterZ);
        vitGroup.add(shelfGlass);

        for (const sgn of [-1, 1]) {
            const bx = L.vitCenterX + sgn * (vitInnerW * 0.5 - 0.026 * S);
            makeStrutBetween(`shelf_bracket_${t}_${sgn > 0 ? 'l' : 'r'}`, [bx, sy - 0.010 * S, vitRearZ + 0.022 * S], [bx, sy - 0.010 * S, sCenterZ + sDepth * 0.36], 0.008 * S, matBrass, { parent: vitGroup, embed: 0.008 * S });
        }

        // Populate each shelf tier with pastries (croissants & artisan boules/tarts)
        const itemCount = Math.max(3, Math.round(vitInnerW / (0.24 * S)));
        const stepX = (vitInnerW - 0.22 * S) / Math.max(1, itemCount - 1);
        for (let k = 0; k < itemCount; k++) {
            const ix = L.vitCenterX - (vitInnerW - 0.22 * S) * 0.5 + k * stepX;
            const useBoule = (t + k) % 2 === 0;
            const pastry = makeMesh(
                `pastry_t${t}_i${k + 1}`,
                useBoule ? bouleGeo : croissantGeo,
                matPastry
            );
            pastry.position.set(ix, sy + (useBoule ? 0.036 * S : 0.014 * S), sCenterZ + (rand() - 0.5) * 0.03 * S);
            pastry.rotation.y = (rand() - 0.5) * 0.45;
            vitGroup.add(pastry);
        }
    }
    croissantGeo.dispose();
    cakeStandGeo.dispose();
    bouleGeo.dispose();

    // ---- 5. Rear (-Z) Outward-Swinging Glass Service Doors ----
    // Right-hand rule on -Z face: +X hinge (door_l) swings outward (-Z) with -Y rotation;
    // -X hinge (door_r) swings outward (-Z) with +Y rotation -> zero shelf clipping!
    const doorW = vitInnerW * 0.5 - 0.006 * S;
    const doorH = L.vitH - 0.044 * S;
    const doorY = L.baseH + L.vitH * 0.5;
    const openRad = openAmount * (96 * Math.PI / 180);

    for (const side of ['l', 'r']) {
        const isL = side === 'l';
        const sgn = isL ? 1 : -1;
        const hingeX = L.vitCenterX + sgn * (vitInnerW * 0.5 - 0.004 * S);
        const pivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, doorY, vitRearZ + 0.016 * S], {
            role: 'service_door', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: isL ? [-105, 0] : [0, 105] }, defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `door_${side}_offset`, { rot: [0, isL ? -openRad : openRad, 0] });
        const leafCenterX = -sgn * (doorW * 0.5);
        const frame = makeMesh(
            `vitrine_door_frame_${side}`,
            makeRecessedPanel(doorW, doorH, 0.022 * S, 0.028 * S, 0.016 * S, 0.005 * S, { omitBack: true, upAxis: '-z' }),
            matBrass
        );
        frame.position.set(leafCenterX, 0, 0);
        const pane = makeMesh(
            `vitrine_door_glass_${side}`,
            makeRoundedBox(doorW - 0.046 * S, doorH - 0.046 * S, 0.008 * S, 0.003 * S, 1, 2.4),
            matGlass, false
        );
        pane.position.set(leafCenterX, 0, 0);
        const handle = makeMesh(
            `vitrine_door_handle_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.11 * S, 0.024 * S, 0.005 * S, 1, 2.5)),
            matDarkMetal
        );
        handle.position.set(-sgn * (doorW - 0.028 * S), 0, -0.022 * S);
        off.add(frame, pane, handle);
    }

    // ---- 6. Checkout / POS Wing (-X Side): POS Terminal & Artisan Bread Basket ----
    const posGroup = makeGroup('checkout_pos_group');
    animGroup.add(posGroup);

    const posX = L.posCenterX + 0.02 * S;
    const posZ = -0.10 * S;
    const posBase = markNamedPart(makeMesh(
        'pos_terminal_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.042 * S, 0.20 * S, 0.012 * S, 2, 2.4)),
        matDarkMetal
    ));
    posBase.position.set(posX, L.baseH + 0.020 * S, posZ);
    posGroup.add(posBase);

    makeStrutBetween('pos_terminal_neck', [posX, L.baseH + 0.036 * S, posZ - 0.02 * S], [posX, L.baseH + 0.165 * S, posZ - 0.04 * S], [0.022 * S, 0.018 * S], matBrass, { parent: posGroup, embed: 0.010 * S });

    const screenFrame = markNamedPart(makeMesh(
        'pos_screen_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.19 * S, 0.028 * S, 0.010 * S, 2, 2.4)),
        matDarkMetal
    ));
    screenFrame.position.set(posX, L.baseH + 0.215 * S, posZ - 0.035 * S);
    screenFrame.rotation.set(0.32, Math.PI, 0);
    posGroup.add(screenFrame);
    mountSurfaceDecal('pos_screen_decal', screenFrame, matPosScreen, [0.225 * S, 0.155 * S], {
        face: '+z', surfaceOffset: 0.0045, parent: posGroup
    });

    // Customer tap-to-pay card terminal facing +Z
    const cardReader = makeMesh(
        'pos_card_reader',
        makeRoundedBox(0.088 * S, 0.032 * S, 0.125 * S, 0.008 * S, 1, 2.4),
        matDarkMetal
    );
    cardReader.position.set(posX + 0.15 * S, L.baseH + 0.024 * S, 0.12 * S);
    cardReader.rotation.x = 0.26;
    posGroup.add(cardReader);

    // Woven wicker bread basket + 3 tilted baguettes on front-right checkout corner
    const basketX = L.posCenterX - L.posW * 0.22;
    const basketZ = 0.14 * S;
    const basketGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.115 * S, 0.09 * S], [0.122 * S, 0.18 * S],
        [0.106 * S, 0.18 * S], [0.098 * S, 0.09 * S], [0.072 * S, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const basketMesh = markNamedPart(makeMesh('checkout_bread_basket', basketGeo, matBasket));
    basketMesh.position.set(basketX, L.baseH - 0.004 * S, basketZ);
    posGroup.add(basketMesh);
    basketGeo.dispose();

    const baguetteGeo = makeTaperedTube(
        [[0, 0, 0], [0, 0.15 * S, 0.006 * S], [0, 0.30 * S, 0]],
        [0.018 * S, 0.028 * S, 0.016 * S],
        8, 8
    );
    for (let bg = 0; bg < 3; bg++) {
        const ang = (bg / 3) * Math.PI * 2 + 0.4;
        const bag = makeMesh(`checkout_baguette_${bg + 1}`, baguetteGeo, matPastry);
        bag.position.set(basketX + Math.cos(ang) * 0.036 * S, L.baseH + 0.024 * S, basketZ + Math.sin(ang) * 0.036 * S);
        bag.rotation.set(Math.sin(ang) * 0.22, ang, -Math.cos(ang) * 0.20);
        posGroup.add(bag);
    }
    baguetteGeo.dispose();

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [L.posCenterX, L.baseH, 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [L.vitCenterX, L.vitTopY + 0.012 * S, (vitRearZ + vitFrontTopZ) * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [L.vitCenterX, L.baseH + 0.030 * S, vitBaseZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(baseGroup, { name: 'col_counter_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(vitGroup, { name: 'col_vitrine_case', type: 'box', parentNode: animGroup, layer: 'prop' });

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