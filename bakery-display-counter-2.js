// Asset: bakery_display_counter | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (outward rear service doors + rear cash drawer)
// Features: 3-bay wainscoted base, marble counter deck, sloped glass vitrine, tiered pastries, top signage & cake cloche

export const meta = {
    id: 'bakery_display_counter',
    name: 'Bakery Display Counter',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['retail_display', 'openable_doors', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bakery', 'counter', 'patisserie', 'display_case', 'retail', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'patisserie_cream', options: ['patisserie_cream', 'artisan_walnut', 'mint_bistro'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.65, min: 1.35, max: 2.05, step: 0.10 },
        shelfTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasTopSignage: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Patisserie Cream Counter',
            values: { colorway: 'patisserie_cream', widthSpan: 1.65, shelfTiers: 2, hasTopSignage: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bistro Case',
            values: { colorway: 'mint_bistro', widthSpan: 1.35, shelfTiers: 1, hasTopSignage: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Walnut Patisserie',
            values: { colorway: 'artisan_walnut', widthSpan: 2.05, shelfTiers: 3, hasTopSignage: true, openAmount: 0.75, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Bakery Glow',
            values: { colorway: 'patisserie_cream', widthSpan: 1.75, shelfTiers: 2, hasTopSignage: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Mint Three-Tier Showcase',
            values: { colorway: 'mint_bistro', widthSpan: 1.55, shelfTiers: 3, hasTopSignage: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['espresso_coffee_bar', 'artisan_bread_rack', 'cafe_bistro_table', 'vintage_cash_register'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['patisserie_cream', 'artisan_walnut', 'mint_bistro'], 'patisserie_cream');
    const widthSpan = clamp(options.widthSpan, 1.35, 2.05, 1.65);
    const shelfTiers = clampInt(options.shelfTiers, 1, 3, 2);
    const hasTopSignage = options.hasTopSignage !== undefined ? Boolean(options.hasTopSignage) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasTopSignage, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        patisserie_cream: {
            body: '#F2E6D4', bodyTrim: '#C9B293', plinth: '#5C4332', marble: '#F7F3EC',
            brass: '#D4A24C', steel: '#B8C4D0', tray: '#3B3F47', glass: '#B8E4F8',
            glow: '#FFB85C', icing: '#F6A6B2', pastry: '#D98E3A', bread: '#B56E2D', berry: '#C93B4B', box: '#EFE1CE'
        },
        artisan_walnut: {
            body: '#7A4E2D', bodyTrim: '#57351D', plinth: '#332014', marble: '#EFECE6',
            brass: '#D4A24C', steel: '#A8B3BE', tray: '#2D323A', glass: '#A9DCF2',
            glow: '#FFA63D', icing: '#FFF4E0', pastry: '#D48632', bread: '#9E5B24', berry: '#B82E42', box: '#E6D4B8'
        },
        mint_bistro: {
            body: '#9ACBB8', bodyTrim: '#6FA894', plinth: '#3D5650', marble: '#F6F4EF',
            brass: '#D9AE59', steel: '#C2CDD8', tray: '#363C44', glass: '#BCE8FA',
            glow: '#FFE08A', icing: '#FFD6A5', pastry: '#DF923B', bread: '#B87230', berry: '#D6455D', box: '#F4EBE0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.patisserie_cream;
    const sm = roleProfile.smoothness || 2.45;
    const wth = roleProfile.weatheringPreset || 'subtle';

    const L = strictLayout({
        S,
        W: widthSpan * S,
        D: 0.82 * S,
        plinthH: 0.09 * S,
        baseH: 0.78 * S,
        slabH: 0.055 * S,
        deckY: 0.835 * S,
        caseH: 0.46 * S,
        topY: 1.295 * S,
        caseInsetX: 0.045 * S,
        caseFrontZ: 0.37 * S,
        caseRearZ: -0.35 * S,
        topFrontZ: 0.24 * S,
        topRearZ: -0.35 * S,
        drawerW: Math.min(0.50, widthSpan * 0.32) * S,
        drawerH: 0.14 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.28 * S,
        shelfTiers,
        hasTopSignage: hasTopSignage ? 1 : 0
    });

    const matBody = makeMat('mat_counter_body', 'primary_surface', {
        color: pal.body, roughness: 0.68, metalness: 0.02, weathering: wth, microKind: 'wood'
    });
    const matTrim = makeMat('mat_counter_trim', 'wood_natural', {
        color: pal.bodyTrim, roughness: 0.74, metalness: 0.02, weathering: wth
    });
    const matPlinth = makeMat('mat_counter_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.80, metalness: 0.04, weathering: wth
    });
    const matMarble = makeMat('mat_counter_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.38, metalness: 0.02, weathering: 'none'
    });
    const matBrass = makeMat('mat_counter_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_counter_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matTray = makeMat('mat_pastry_tray', 'metal_hardware', {
        color: pal.tray, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.76
    });
    const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_showcase_led', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.65
    });
    const matPastry = makeMat('mat_pastry_crust', 'organic_skin', {
        color: pal.pastry, roughness: 0.76, metalness: 0.01, microKind: 'cork'
    });
    const matBread = makeMat('mat_artisan_bread', 'organic_skin', {
        color: pal.bread, roughness: 0.84, metalness: 0.01, microKind: 'cork'
    });
    const matIcing = makeMat('mat_cake_icing', 'cloth_accent', {
        color: pal.icing, roughness: 0.48, metalness: 0.02
    });
    const matBerry = makeMat('mat_berry_glaze', 'cloth_accent', {
        color: pal.berry, roughness: 0.22, metalness: 0.04
    });
    const matBox = makeMat('mat_pastry_box', 'secondary_trim', {
        color: pal.box, roughness: 0.82, metalness: 0.01
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bakery_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B211A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = 'rgba(212,162,76,0.45)';
        ctx.lineWidth = 2;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#FFF5E1';
        ctx.font = 'bold 44px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOULANGERIE', w * 0.5, h * 0.42, w - 72);
        ctx.fillStyle = '#E5B965';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('FRESH ARTISAN PASTRIES', w * 0.5, h * 0.72, w - 80);
    }, { width: 512, height: 192, roughness: 0.45, metalness: 0.08, transparent: false });

    const matMenuDecal = makeCanvasDecal('mat_menu_chalk_decal', (ctx, w, h) => {
        ctx.fillStyle = '#242A27';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E8DCC6';
        ctx.lineWidth = 5;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFE4A8';
        ctx.font = 'bold 30px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText("TODAY'S BAKES", w * 0.5, 58, w - 44);
        ctx.fillStyle = '#F5EFE2';
        ctx.font = '600 21px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('Croissant ........ $4', 28, 114, w - 56);
        ctx.fillText('Berry Tart ....... $5', 28, 156, w - 56);
        ctx.fillText('Sourdough ........ $7', 28, 198, w - 56);
        ctx.fillText('Brioche Cake ..... $6', 28, 240, w - 56);
    }, { width: 256, height: 288, roughness: 0.88, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.patisserie_cream;
        if (matByName.mat_counter_body) matByName.mat_counter_body.color.set(p.body);
        if (matByName.mat_counter_trim) matByName.mat_counter_trim.color.set(p.bodyTrim);
        if (matByName.mat_counter_plinth) matByName.mat_counter_plinth.color.set(p.plinth);
        if (matByName.mat_counter_marble) matByName.mat_counter_marble.color.set(p.marble);
        if (matByName.mat_counter_brass) matByName.mat_counter_brass.color.set(p.brass);
        if (matByName.mat_cake_icing) matByName.mat_cake_icing.color.set(p.icing);
        if (matByName.mat_showcase_led) {
            matByName.mat_showcase_led.color.set(p.glow);
            setDayEmissive(matByName.mat_showcase_led, p.glow, 0.22);
            setNightEmissive(matByName.mat_showcase_led, p.glow, 1.65);
        }
    });

    // 1. Lower Cabinet Plinth & Body
    const plinth = markNamedPart(makeMesh('counter_plinth_base', makeRoundedBox(L.W - 0.05 * S, L.plinthH, L.D - 0.05 * S, 0.012 * S, 2, sm), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const bodyH = L.baseH - L.plinthH + 0.01 * S;
    const bodyCenterY = L.plinthH + bodyH * 0.5 - 0.005 * S;
    const mainBody = markNamedPart(makeMesh('counter_cabinet_body', makeRoundedBox(L.W, bodyH, L.D, 0.018 * S, 2, sm), matBody));
    mainBody.position.set(0, bodyCenterY, 0);
    animGroup.add(mainBody);

    // Front brass kick rail for customers
    const railY = L.plinthH * 0.62;
    const railZ = L.D * 0.5 + 0.045 * S;
    const railHalfW = L.W * 0.42;
    makeStrutBetween('front_foot_rail', [-railHalfW, railY, railZ], [railHalfW, railY, railZ], 0.014 * S, matBrass, { parent: animGroup, embed: 0.008 * S, radialSeg: 10 });
    for (const sx of [-1, 1]) {
        const bx = sx * (railHalfW - 0.04 * S);
        makeStrutBetween(`front_rail_bracket_${sx > 0 ? 'l' : 'r'}`, [bx, railY, railZ], [bx, railY, L.D * 0.5 - 0.03 * S], 0.011 * S, matBrass, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 });
    }

    // 2. Front Wainscoting Bays (+Z) + Mounted Brass Nameplate Plaque
    const bayCount = 3;
    const bayGap = 0.038 * S;
    const bayW = (L.W - 0.14 * S - bayGap * (bayCount - 1)) / bayCount;
    const bayH = bodyH - 0.11 * S;
    let centerBayMesh = null;
    for (let i = 0; i < bayCount; i++) {
        const bx = (i - 1) * (bayW + bayGap);
        const bay = makeMesh(`front_wainscot_bay_${i + 1}`, makeRecessedPanel(bayW, bayH, 0.036 * S, 0.034 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }), matTrim);
        bay.position.set(bx, bodyCenterY, L.D * 0.5 + 0.004 * S);
        animGroup.add(bay);
        if (i === 1) centerBayMesh = bay;
    }

    // Side wainscoting bays (+X / -X)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideBay = makeMesh(`side_wainscot_${tag}`, makeRecessedPanel(0.032 * S, bayH, L.D - 0.14 * S, 0.034 * S, 0.014 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matTrim);
        sideBay.position.set(sx * (L.W * 0.5 + 0.004 * S), bodyCenterY, 0);
        animGroup.add(sideBay);
    }

    // Front brass nameplate strictly mounted in front of center bay
    const plaqueW = Math.min(0.46 * S, bayW * 0.92);
    const plaqueH = 0.16 * S;
    const plaqueFrame = markNamedPart(makeMesh('front_bakery_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.006 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, centerBayMesh, '+z', 0.002 * S, [0, 0.04 * S, 0], animGroup);
    mountSurfaceDecal('front_bakery_plaque_text', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.80], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 3. Marble Countertop Slab
    const deckSlab = markNamedPart(makeMesh('counter_marble_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.05 * S, L.slabH, L.D + 0.05 * S, 0.016 * S, 2, 2.5)), matMarble));
    deckSlab.position.set(0, L.baseH + L.slabH * 0.5, 0);
    animGroup.add(deckSlab);

    // 4. Upper Glass Showcase Vitrine (Sloped Front + Openable Rear)
    const caseW = L.W - L.caseInsetX * 2;
    const halfCaseW = caseW * 0.5;
    const rPost = 0.016 * S;

    // Showcase base trim frame seated on marble deck
    const caseBaseTray = makeMesh('vitrine_base_floor', makeRoundedBox(caseW, 0.022 * S, L.caseFrontZ - L.caseRearZ, 0.006 * S, 1, 2.5), matSteel);
    caseBaseTray.position.set(0, L.deckY + 0.011 * S, (L.caseFrontZ + L.caseRearZ) * 0.5);
    animGroup.add(caseBaseTray);

    // 4 Corner brass stanchions (front pair sloped back gracefully, rear pair vertical)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * (halfCaseW - rPost);
        makeStrutBetween(`vitrine_post_front_${tag}`, [px, L.deckY, L.caseFrontZ - 0.015 * S], [px, L.topY, L.topFrontZ], rPost, matBrass, { parent: animGroup, embed: 0.012 * S, radialSeg: 10 });
        makeStrutBetween(`vitrine_post_rear_${tag}`, [px, L.deckY, L.caseRearZ + 0.015 * S], [px, L.topY, L.topRearZ + 0.015 * S], rPost, matBrass, { parent: animGroup, embed: 0.012 * S, radialSeg: 10 });
        makeStrutBetween(`vitrine_rail_top_${tag}`, [px, L.topY - 0.012 * S, L.topFrontZ], [px, L.topY - 0.012 * S, L.topRearZ + 0.015 * S], 0.013 * S, matBrass, { parent: animGroup, embed: 0.010 * S, radialSeg: 8 });
    }
    // Front & rear top horizontal brass crossbars
    makeStrutBetween('vitrine_top_bar_front', [-halfCaseW + rPost, L.topY - 0.012 * S, L.topFrontZ], [halfCaseW - rPost, L.topY - 0.012 * S, L.topFrontZ], 0.014 * S, matBrass, { parent: animGroup, embed: 0.010 * S, radialSeg: 8 });
    makeStrutBetween('vitrine_top_bar_rear', [-halfCaseW + rPost, L.topY - 0.012 * S, L.topRearZ + 0.015 * S], [halfCaseW - rPost, L.topY - 0.012 * S, L.topRearZ + 0.015 * S], 0.014 * S, matBrass, { parent: animGroup, embed: 0.010 * S, radialSeg: 8 });

    // Localized warm LED light bar under front-top rail
    const ledBar = markNamedPart(makeMesh('vitrine_led_strip', makeRoundedBox(caseW - 0.08 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.5), matLed, false));
    ledBar.position.set(0, L.topY - 0.028 * S, L.topFrontZ - 0.018 * S);
    animGroup.add(ledBar);

    // Top glass serving canopy deck
    const topGlassD = L.topFrontZ - L.topRearZ + 0.02 * S;
    const topGlass = markNamedPart(makeMesh('vitrine_top_glass', makeRoundedBox(caseW + 0.01 * S, 0.016 * S, topGlassD, 0.005 * S, 1, 2.5), matGlass, false));
    topGlass.position.set(0, L.topY, (L.topFrontZ + L.topRearZ) * 0.5);
    animGroup.add(topGlass);

    // Sloped front viewing glass pane
    const slopeDz = (L.caseFrontZ - 0.015 * S) - L.topFrontZ;
    const slopeLen = Math.hypot(L.caseH, slopeDz);
    const slopeAngle = Math.atan2(slopeDz, L.caseH);
    const frontGlass = markNamedPart(makeMesh('vitrine_front_glass', makeRoundedBox(caseW - 0.036 * S, slopeLen - 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlass, false));
    frontGlass.position.set(0, L.deckY + L.caseH * 0.5, (L.caseFrontZ - 0.015 * S + L.topFrontZ) * 0.5);
    frontGlass.rotation.x = -slopeAngle;
    animGroup.add(frontGlass);

    // Side glass panes (trapezoidal fit tucked cleanly inside posts)
    const sideGlassD = (L.topFrontZ - L.topRearZ) + slopeDz * 0.45;
    for (const sx of [-1, 1]) {
        const sideGlass = makeMesh(`vitrine_side_glass_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, L.caseH - 0.03 * S, sideGlassD - 0.04 * S, 0.003 * S, 1, 2.5), matGlass, false);
        sideGlass.position.set(sx * (halfCaseW - rPost), L.deckY + L.caseH * 0.5, (L.topFrontZ + L.topRearZ) * 0.5 + slopeDz * 0.16);
        animGroup.add(sideGlass);
    }

    // 5. Interior Tiered Shelves, Trays & Stylized Baked Goods
    const buildCroissant = (name, parent, pos, yaw) => {
        const pts = [
            [-0.055 * S, 0.012 * S, 0.018 * S],
            [-0.028 * S, 0.024 * S, -0.012 * S],
            [0, 0.028 * S, -0.020 * S],
            [0.028 * S, 0.024 * S, -0.012 * S],
            [0.055 * S, 0.012 * S, 0.018 * S]
        ];
        const radii = [0.008 * S, 0.020 * S, 0.024 * S, 0.020 * S, 0.008 * S];
        const mesh = makeMesh(name, makeTaperedTube(pts, radii, 10, 8), matPastry);
        mesh.position.set(pos[0], pos[1], pos[2]);
        mesh.rotation.y = yaw;
        parent.add(mesh);
    };

    const buildBerryTart = (name, parent, pos) => {
        const grp = makeGroup(`${name}_grp`);
        grp.position.set(pos[0], pos[1], pos[2]);
        const rTart = 0.046 * S;
        const shellGeo = makeLatheProfile([[0, 0], [rTart * 0.82, 0], [rTart, 0.024 * S], [rTart * 0.86, 0.028 * S], [0, 0.022 * S]], 12);
        const creamGeo = makeLatheProfile([[0, 0.020 * S], [rTart * 0.80, 0.022 * S], [rTart * 0.55, 0.038 * S], [0, 0.042 * S]], 10);
        const berryGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
        grp.add(makeMesh(`${name}_shell`, shellGeo, matPastry));
        grp.add(makeMesh(`${name}_cream`, creamGeo, matIcing));
        const bTop = makeMesh(`${name}_berry`, berryGeo, matBerry);
        bTop.position.set(0, 0.046 * S, 0);
        grp.add(bTop);
        shellGeo.dispose(); creamGeo.dispose(); berryGeo.dispose();
        parent.add(grp);
    };

    const buildBouleLoaf = (name, parent, pos, yaw) => {
        const loaf = makeMesh(name, makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.95, seed: Math.floor(rand() * 999) }), matBread);
        loaf.position.set(pos[0], pos[1] + 0.036 * S, pos[2]);
        loaf.rotation.y = yaw;
        parent.add(loaf);
    };

    const tierCount = L.shelfTiers;
    const trayCountPerTier = widthSpan >= 1.8 ? 3 : 2;
    const trayGap = 0.04 * S;
    const innerSpanW = caseW - 0.14 * S;
    const trayW = (innerSpanW - trayGap * (trayCountPerTier - 1)) / trayCountPerTier;

    for (let t = 0; t < tierCount; t++) {
        const frac = t / Math.max(1, tierCount);
        const shelfY = L.deckY + 0.024 * S + frac * (L.caseH - 0.06 * S);
        const frontZAtY = (L.caseFrontZ - 0.035 * S) - frac * slopeDz;
        const shelfD = Math.max(0.28 * S, (frontZAtY - (L.caseRearZ + 0.055 * S)) * 0.86);
        const shelfZ = (frontZAtY + L.caseRearZ + 0.055 * S) * 0.5 - 0.015 * S;

        if (t > 0) {
            const shelfGlass = makeMesh(`vitrine_shelf_tier_${t}`, makeRoundedBox(caseW - 0.06 * S, 0.012 * S, shelfD, 0.004 * S, 1, 2.5), matGlass, false);
            shelfGlass.position.set(0, shelfY, shelfZ);
            animGroup.add(shelfGlass);
            for (const sx of [-1, 1]) {
                const bx = sx * (halfCaseW - 0.036 * S);
                const brk = makeMesh(`shelf_bracket_${t}_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.018 * S, shelfD * 0.84, 0.004 * S, 1, 2.5), matBrass);
                brk.position.set(bx, shelfY - 0.012 * S, shelfZ);
                animGroup.add(brk);
            }
        }

        const trayD = shelfD * 0.82;
        const trayY = shelfY + (t > 0 ? 0.012 * S : 0.006 * S);
        for (let c = 0; c < trayCountPerTier; c++) {
            const tx = (c - (trayCountPerTier - 1) * 0.5) * (trayW + trayGap);
            const tray = makeMesh(`pastry_tray_t${t}_c${c}`, makeRecessedPanel(trayW, 0.018 * S, trayD, 0.014 * S, 0.010 * S, 0.003 * S, { upAxis: '+y' }), matTray);
            tray.position.set(tx, trayY, shelfZ);
            animGroup.add(tray);

            const itemBaseY = trayY + 0.004 * S;
            const kind = (t + c) % 3;
            if (kind === 0) {
                for (const ox of [-0.26, 0, 0.26]) {
                    buildCroissant(`croissant_t${t}_c${c}_${ox > 0 ? 'l' : ox < 0 ? 'r' : 'm'}`, animGroup, [tx + ox * trayW, itemBaseY, shelfZ + (rand() - 0.5) * 0.02 * S], (rand() - 0.5) * 0.28);
                }
            } else if (kind === 1) {
                for (const ox of [-0.24, 0.24]) {
                    buildBerryTart(`tart_t${t}_c${c}_${ox > 0 ? 'l' : 'r'}`, animGroup, [tx + ox * trayW, itemBaseY, shelfZ]);
                }
            } else {
                for (const ox of [-0.22, 0.22]) {
                    buildBouleLoaf(`boule_t${t}_c${c}_${ox > 0 ? 'l' : 'r'}`, animGroup, [tx + ox * trayW, itemBaseY, shelfZ], (rand() - 0.5) * 0.35);
                }
            }
        }
    }

    // 6. Articulated Rear Service Doors (-Z, swing OUTWARD toward -Z with zero interior clipping)
    const doorH = L.caseH - 0.036 * S;
    const doorW = (caseW - 0.056 * S) * 0.5;
    const doorHingeX = halfCaseW - 0.026 * S;
    const doorY = L.deckY + L.caseH * 0.5;
    const doorZ = L.caseRearZ + 0.015 * S;
    const maxDoorRad = 1.48;

    // Left rear door (hinged at +X, panel extends -X -> -Y rotation swings panel OUTWARD toward -Z)
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, doorY, doorZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * maxDoorRad, 0] });
    const doorLFrame = makeMesh('rear_door_frame_l', makeRecessedPanel(doorW, doorH, 0.022 * S, 0.026 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' }), matBrass);
    doorLFrame.position.set(-doorW * 0.5, 0, 0);
    const doorLGlass = makeMesh('rear_door_glass_l', makeRoundedBox(doorW - 0.044 * S, doorH - 0.044 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlass, false);
    doorLGlass.position.set(-doorW * 0.5, 0, 0);
    const doorLKnob = makeMesh('rear_door_knob_l', makeRoundedBox(0.020 * S, 0.068 * S, 0.024 * S, 0.006 * S, 1, 2.5), matSteel);
    doorLKnob.position.set(-doorW + 0.042 * S, 0, -0.018 * S);
    doorLOff.add(doorLFrame, doorLGlass, doorLKnob);

    // Right rear door (hinged at -X, panel extends +X -> +Y rotation swings panel OUTWARD toward -Z)
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-doorHingeX, doorY, doorZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, openAmount * maxDoorRad, 0] });
    const doorRFrame = makeMesh('rear_door_frame_r', makeRecessedPanel(doorW, doorH, 0.022 * S, 0.026 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' }), matBrass);
    doorRFrame.position.set(doorW * 0.5, 0, 0);
    const doorRGlass = makeMesh('rear_door_glass_r', makeRoundedBox(doorW - 0.044 * S, doorH - 0.044 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlass, false);
    doorRGlass.position.set(doorW * 0.5, 0, 0);
    const doorRKnob = makeMesh('rear_door_knob_r', makeRoundedBox(0.020 * S, 0.068 * S, 0.024 * S, 0.006 * S, 1, 2.5), matSteel);
    doorRKnob.position.set(doorW - 0.042 * S, 0, -0.018 * S);
    doorROff.add(doorRFrame, doorRGlass, doorRKnob);

    // 7. Rear Lower Service Bay (-Z): Chiller Vent + Pastry Box Storage + Sliding Cash Drawer
    const ventW = L.W * 0.34;
    const ventH = bodyH * 0.62;
    const ventX = L.W * 0.26;
    const rearVent = markNamedPart(makeMesh('rear_chiller_vent_frame', makeRecessedPanel(ventW, ventH, 0.034 * S, 0.028 * S, 0.018 * S, 0.005 * S, { upAxis: '-z' }), matSteel));
    rearVent.position.set(ventX, bodyCenterY - 0.03 * S, -L.D * 0.5 - 0.004 * S);
    animGroup.add(rearVent);
    for (let v = 0; v < 4; v++) {
        const vy = bodyCenterY - 0.03 * S + (v - 1.5) * (ventH * 0.18);
        const slat = makeMesh(`rear_vent_louver_${v + 1}`, makeRoundedBox(ventW - 0.07 * S, 0.014 * S, 0.020 * S, 0.003 * S, 1, 2.5), matTray);
        slat.position.set(ventX, vy, -L.D * 0.5 - 0.014 * S);
        slat.rotation.x = 0.32;
        animGroup.add(slat);
    }

    // Rear open storage recess holding stacked pastry takeaway boxes
    const cubbyW = L.W * 0.42;
    const cubbyH = bodyH * 0.44;
    const cubbyX = -L.W * 0.22;
    const cubbyY = L.plinthH + cubbyH * 0.5 + 0.04 * S;
    const rearCubby = makeMesh('rear_storage_cubby', makeRecessedPanel(cubbyW, cubbyH, 0.16 * S, 0.026 * S, 0.12 * S, 0.005 * S, { upAxis: '-z' }), matTrim);
    rearCubby.position.set(cubbyX, cubbyY, -L.D * 0.5 + 0.065 * S);
    animGroup.add(rearCubby);

    const box1 = makeMesh('rear_pastry_box_1', makeRoundedBox(0.22 * S, 0.08 * S, 0.18 * S, 0.008 * S, 1, 2.5), matBox);
    box1.position.set(cubbyX - 0.03 * S, cubbyY - cubbyH * 0.5 + 0.065 * S, -L.D * 0.5 + 0.04 * S);
    box1.rotation.y = 0.06;
    const box2 = makeMesh('rear_pastry_box_2', makeRoundedBox(0.20 * S, 0.075 * S, 0.16 * S, 0.008 * S, 1, 2.5), matBox);
    box2.position.set(cubbyX - 0.02 * S, cubbyY - cubbyH * 0.5 + 0.142 * S, -L.D * 0.5 + 0.045 * S);
    box2.rotation.y = -0.08;
    animGroup.add(box1, box2);

    // Rear sliding cash/crumb drawer (prismatic_slide along -Z)
    const drawerY = L.baseH - L.drawerH * 0.5 - 0.045 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [cubbyX, drawerY, -L.D * 0.5 + 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('rear_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matTrim));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFace = makeMesh('rear_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matBody);
    drawerFace.position.set(0, 0, -0.010 * S);
    const drawerPull = makeMesh('rear_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, -0.028 * S);
    drawerOff.add(drawerBox, drawerFace, drawerPull);

    // 8. Optional Top Counter Signage & Glass Cake Cloche (Hero Asymmetry)
    if (L.hasTopSignage) {
        const signX = halfCaseW * 0.52;
        const signZ = (L.topFrontZ + L.topRearZ) * 0.5;
        const easelGrp = makeGroup('top_menu_easel_grp');
        easelGrp.position.set(signX, L.topY + 0.008 * S, signZ);
        easelGrp.rotation.y = -0.18;
        const signBase = makeMesh('menu_easel_base', makeRoundedBox(0.24 * S, 0.022 * S, 0.14 * S, 0.006 * S, 1, 2.5), matTrim);
        signBase.position.set(0, 0.011 * S, 0);
        const signBoard = markNamedPart(makeMesh('menu_chalkboard_frame', makeRoundedBox(0.23 * S, 0.26 * S, 0.020 * S, 0.006 * S, 2, 2.5), matTrim));
        signBoard.position.set(0, 0.145 * S, -0.01 * S);
        signBoard.rotation.x = -0.16;
        easelGrp.add(signBase, signBoard);
        animGroup.add(easelGrp);
        mountSurfaceDecal('menu_chalkboard_text', signBoard, matMenuDecal, [0.195 * S, 0.225 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: easelGrp
        });

        // Right-side pedestal cake stand + frosted layer cake + clear glass dome cloche
        const clocheX = -halfCaseW * 0.46;
        const clocheZ = (L.topFrontZ + L.topRearZ) * 0.5 + 0.01 * S;
        const standGeo = makeLatheProfile([
            [0, 0], [0.085 * S, 0], [0.075 * S, 0.014 * S], [0.024 * S, 0.028 * S],
            [0.022 * S, 0.075 * S], [0.145 * S, 0.082 * S], [0.148 * S, 0.094 * S], [0, 0.092 * S]
        ], 16);
        const standMesh = markNamedPart(makeMesh('top_cake_stand', standGeo, matMarble));
        standMesh.position.set(clocheX, L.topY + 0.006 * S, clocheZ);
        animGroup.add(standMesh);
        standGeo.dispose();

        const cakeGeo = makeLatheProfile([
            [0, 0], [0.092 * S, 0], [0.094 * S, 0.078 * S], [0.086 * S, 0.086 * S], [0, 0.086 * S]
        ], 14);
        const cakeMesh = makeMesh('top_hero_cake', cakeGeo, matIcing);
        cakeMesh.position.set(clocheX, L.topY + 0.094 * S, clocheZ);
        animGroup.add(cakeMesh);
        cakeGeo.dispose();

        const rDome = 0.132 * S;
        const domeGeo = makeLatheProfile([
            [0, 0], [rDome, 0], [rDome, 0.105 * S], [rDome * 0.88, 0.148 * S],
            [rDome * 0.56, 0.180 * S], [0.024 * S, 0.194 * S], [0.032 * S, 0.214 * S], [0, 0.220 * S]
        ], 16);
        const domeMesh = markNamedPart(makeMesh('top_cake_cloche_dome', domeGeo, matGlass, false));
        domeMesh.position.set(clocheX, L.topY + 0.094 * S, clocheZ);
        animGroup.add(domeMesh);
        domeGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.topY + 0.008 * S, (L.topFrontZ + L.topRearZ) * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.topY + 0.008 * S, (L.topFrontZ + L.topRearZ) * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.deckY + 0.024 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-halfCaseW * 0.45, L.deckY + 0.024 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [halfCaseW * 0.45, L.deckY + 0.024 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_counter_base', type: 'box', parentNode: animGroup,
        center: [0, L.deckY * 0.5, 0], halfExtents: [(L.W + 0.05 * S) * 0.5, L.deckY * 0.5, (L.D + 0.05 * S) * 0.5],
        layer: 'prop'
    });
    addCollider({
        name: 'col_counter_vitrine', type: 'box', parentNode: animGroup,
        center: [0, L.deckY + L.caseH * 0.5, (L.caseFrontZ + L.caseRearZ) * 0.5],
        halfExtents: [halfCaseW, L.caseH * 0.5, (L.caseFrontZ - L.caseRearZ) * 0.5],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}