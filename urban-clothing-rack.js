// Asset: urban_clothing_rack | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Urban streetwear boutique rolling clothing rack with articulated stock drawer,
// sculpted hanging garments, sneaker plinth display, and optional upper signage shelf.

export const meta = {
    id: 'urban_clothing_rack',
    name: 'Urban Clothing Rack',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.90, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['retail_display', 'openable_drawer', 'surface_placement', 'wardrobe_rack'],
    sceneTags: ['clothing_rack', 'urban', 'streetwear', 'boutique', 'retail', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'soho_matte', options: ['soho_matte', 'harajuku_chrome', 'brooklyn_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.35, min: 1.05, max: 1.65, step: 0.10 },
        hasTopShelf: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'SoHo Matte Boutique', values: { colorway: 'soho_matte', accentColor: '', widthSpan: 1.35, hasTopShelf: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Street Rack', values: { colorway: 'harajuku_chrome', accentColor: '', widthSpan: 1.05, hasTopShelf: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Flagship Open Stock', values: { colorway: 'brooklyn_oak', accentColor: '', widthSpan: 1.65, hasTopShelf: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Neon Drop', values: { colorway: 'soho_matte', accentColor: '#00E5FF', widthSpan: 1.45, hasTopShelf: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Chrome Rail', values: { colorway: 'harajuku_chrome', accentColor: '#FF3B6B', widthSpan: 1.55, hasTopShelf: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['boutique_checkout_counter', 'streetwear_sneaker_display', 'urban_fitting_mirror', 'retail_hanging_track_light'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['soho_matte', 'harajuku_chrome', 'brooklyn_oak'], 'soho_matte');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.05, 1.65, 1.35);
    const hasTopShelf = options.hasTopShelf !== undefined ? Boolean(options.hasTopShelf) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTopShelf, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        soho_matte: {
            frame: '#2B303A', rail: '#C4CED8', plinth: '#5D4838', plinthTop: '#8C623E',
            clothA: '#333945', clothB: '#C93B4B', clothC: '#E9DFCE', clothD: '#3B7A5E',
            rubber: '#242830', tote: '#E6D9C3', signBg: '#1D2129', glow: '#FF9E2C'
        },
        harajuku_chrome: {
            frame: '#B8C4D0', rail: '#DCE4EC', plinth: '#E5E8EE', plinthTop: '#C9D0DA',
            clothA: '#2F6FD6', clothB: '#FF5A79', clothC: '#F4F1EA', clothD: '#383E4A',
            rubber: '#2A2F38', tote: '#2B303A', signBg: '#181C24', glow: '#00E5FF'
        },
        brooklyn_oak: {
            frame: '#3A414A', rail: '#D4A24C', plinth: '#7A4F2B', plinthTop: '#9C6B3F',
            clothA: '#3B6E52', clothB: '#C85A3A', clothC: '#EDE3D0', clothD: '#3A4A62',
            rubber: '#262930', tote: '#D9C3A3', signBg: '#2A221C', glow: '#FFB84D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.soho_matte;
    const glowHex = resolveHex(accentColor, pal.glow);

    const garmentCount = clampInt(Math.round(widthSpan * 3.7), 4, 6, 5);
    const rCaster = 0.036 * S;
    const casterTotalH = 0.088 * S;
    const plinthH = 0.30 * S;
    const plinthTopY = casterTotalH + plinthH;
    const rackW = widthSpan * S;
    const rackD = 0.56 * S;
    const postHalfX = rackW * 0.5 - 0.055 * S;
    const railY = 1.54 * S;
    const topShelfY = 1.78 * S;

    const L = strictLayout({
        S,
        rackW,
        rackD,
        postHalfX,
        rCaster,
        casterTotalH,
        plinthH,
        plinthTopY,
        plinthW: rackW - 0.06 * S,
        plinthD: rackD - 0.06 * S,
        drawerW: (rackW - 0.22 * S) * 0.62,
        drawerH: 0.21 * S,
        drawerD: rackD - 0.14 * S,
        drawerStroke: 0.28 * S,
        rPipe: 0.020 * S,
        rRail: 0.018 * S,
        railY,
        topShelfY,
        topShelfH: 0.036 * S,
        garmentCount,
        hasTopShelf: hasTopShelf ? 1 : 0,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.60, 2.45)
    });

    const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.78, weathering: 'subtle'
    });
    const matRail = makeMat('mat_rack_rail', 'metal_hardware', {
        color: pal.rail, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_rack_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.74, metalness: 0.02
    });
    const matPlinthTop = makeMat('mat_rack_top', 'wood_natural', {
        color: pal.plinthTop, roughness: 0.68, metalness: 0.03
    });
    const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matClothA = makeMat('mat_cloth_a', 'cloth_accent', {
        color: pal.clothA, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matClothB = makeMat('mat_cloth_b', 'cloth_accent', {
        color: pal.clothB, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matClothC = makeMat('mat_cloth_c', 'cloth_accent', {
        color: pal.clothC, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matClothD = makeMat('mat_cloth_d', 'cloth_accent', {
        color: pal.clothD, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTote = makeMat('mat_tote_canvas', 'secondary_trim', {
        color: pal.tote, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_rack_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = Math.max(4, h * 0.045);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5F7FA';
        ctx.font = `900 ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('URBAN LAB // 01', w * 0.06, h * 0.42, w * 0.64);
        ctx.fillStyle = glowHex;
        ctx.font = `700 ${Math.round(h * 0.17)}px monospace`;
        ctx.fillText('STREETWEAR ARCHIVE  S · M · L · XL', w * 0.06, h * 0.74, w * 0.64);
        const bx0 = w * 0.74;
        const bw = w * 0.20;
        ctx.fillStyle = '#E6ECF2';
        for (let i = 0; i < 14; i++) {
            const stripeW = (i % 3 === 0 ? 0.055 : 0.028) * bw;
            ctx.fillRect(bx0 + (i / 14) * bw, h * 0.24, stripeW, h * 0.52);
        }
    }, {
        width: 512, height: 128, roughness: 0.36, metalness: 0.05,
        transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.soho_matte;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
        if (matByName.mat_rack_rail) matByName.mat_rack_rail.color.set(p.rail);
        if (matByName.mat_rack_plinth) matByName.mat_rack_plinth.color.set(p.plinth);
        if (matByName.mat_rack_top) matByName.mat_rack_top.color.set(p.plinthTop);
        if (matByName.mat_cloth_a) matByName.mat_cloth_a.color.set(p.clothA);
        if (matByName.mat_cloth_b) matByName.mat_cloth_b.color.set(p.clothB);
        if (matByName.mat_cloth_c) matByName.mat_cloth_c.color.set(p.clothC);
        if (matByName.mat_cloth_d) matByName.mat_cloth_d.color.set(p.clothD);
        if (matByName.mat_tote_canvas) matByName.mat_tote_canvas.color.set(p.tote);
        if (matByName.mat_rack_glow) {
            matByName.mat_rack_glow.color.set(g);
            setDayEmissive(matByName.mat_rack_glow, g, 0.22);
            setNightEmissive(matByName.mat_rack_glow, g, 1.55);
        }
        if (matByName.mat_rack_sign_decal) {
            setDayEmissive(matByName.mat_rack_sign_decal, g, 0.06);
            setNightEmissive(matByName.mat_rack_sign_decal, g, 0.42);
        }
    });

    // ---- 1. Rolling Industrial Caster Base ----
    const wheelGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rCaster * 0.88, -0.016 * S], [L.rCaster, -0.010 * S],
        [L.rCaster, 0.010 * S], [L.rCaster * 0.88, 0.016 * S], [0, 0.016 * S]
    ], 12);
    wheelGeo.rotateZ(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([
        [0, -0.020 * S], [L.rCaster * 0.36, -0.020 * S], [L.rCaster * 0.36, 0.020 * S], [0, 0.020 * S]
    ], 8);
    hubGeo.rotateZ(Math.PI * 0.5);

    const casterX = L.plinthW * 0.5 - 0.075 * S;
    const casterZ = L.plinthD * 0.5 - 0.075 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * casterX;
            const cz = sz * casterZ;
            const plate = makeMesh(`caster_plate_${tag}`, makeRoundedBox(0.078 * S, 0.016 * S, 0.078 * S, 0.004 * S, 1, 2.5), matFrame);
            plate.position.set(cx, L.casterTotalH - 0.004 * S, cz);
            const fork = makeMesh(`caster_fork_${tag}`, makeRoundedBox(0.048 * S, 0.056 * S, 0.044 * S, 0.006 * S, 1, 2.5), matRail);
            fork.position.set(cx, L.rCaster + 0.026 * S, cz);
            const wheel = markNamedPart(makeMesh(`caster_wheel_${tag}`, wheelGeo, matRubber));
            wheel.position.set(cx, L.rCaster, cz);
            const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matRail);
            hub.position.set(cx, L.rCaster, cz);
            animGroup.add(plate, fork, wheel, hub);
        }
    }
    wheelGeo.dispose();
    hubGeo.dispose();

    // ---- 2. Lower Plinth Carcass, Rear Paneling & Openable Stock Drawer ----
    const plinthCenterY = L.casterTotalH + L.plinthH * 0.5;
    const baseFrame = makeMesh('rack_base_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.024 * S, 0.036 * S, L.plinthD + 0.024 * S, 0.008 * S, 2, L.smooth)), matFrame);
    baseFrame.position.set(0, L.casterTotalH + 0.018 * S, 0);
    animGroup.add(baseFrame);

    const plinthCarcass = markNamedPart(makeMesh('rack_plinth_body', makeRecessedPanel(L.plinthW, L.plinthH - 0.024 * S, L.plinthD, 0.042 * S, L.plinthD * 0.72, 0.008 * S, { upAxis: '+z' }), matPlinth));
    plinthCarcass.position.set(0, plinthCenterY + 0.004 * S, 0);
    animGroup.add(plinthCarcass);

    const plinthTop = markNamedPart(makeMesh('rack_plinth_top', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.020 * S, 0.032 * S, L.plinthD + 0.020 * S, 0.010 * S, 2, L.smooth)), matPlinthTop));
    plinthTop.position.set(0, L.plinthTopY - 0.012 * S, 0);
    animGroup.add(plinthTop);

    // Rear service trim panel & louvered accent for rich back_34 view
    const rearPanel = markNamedPart(makeMesh('rack_plinth_rear_panel', makeRecessedPanel(L.plinthW - 0.10 * S, L.plinthH - 0.09 * S, 0.026 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matFrame));
    rearPanel.position.set(0, plinthCenterY, -L.plinthD * 0.5 - 0.006 * S);
    animGroup.add(rearPanel);
    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`rack_rear_louver_${i + 1}`, makeRoundedBox(L.plinthW * 0.42, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5), matRail);
        louver.position.set(0, plinthCenterY + (i - 1) * 0.046 * S, -L.plinthD * 0.5 - 0.012 * S);
        animGroup.add(louver);
    }

    // Openable front stock drawer (prismatic_slide)
    const drawerCenterX = -L.plinthW * 0.14;
    const drawerCenterY = plinthCenterY;
    const drawerFrontZ = L.plinthD * 0.5 - 0.022 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_stock_pivot', animGroup, [drawerCenterX, drawerCenterY, drawerFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('rack_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }), matPlinth));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFace = makeMesh('rack_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, L.smooth)), matPlinthTop);
    drawerFace.position.set(0, 0, 0.010 * S);
    const drawerPullBar = makeMesh('rack_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.018 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matRail);
    drawerPullBar.position.set(0, 0.012 * S, 0.030 * S);
    const drawerTag = makeMesh('rack_drawer_label_holder', makeRoundedBox(0.08 * S, 0.032 * S, 0.008 * S, 0.002 * S, 1, 2.5), matFrame);
    drawerTag.position.set(0, -0.045 * S, 0.023 * S);
    // Folded stock tees inside drawer cavity
    const stockTee1 = makeMesh('drawer_stock_tee_1', makeRoundedBox(L.drawerW * 0.42, 0.048 * S, L.drawerD * 0.56, 0.014 * S, 2, 2.3), matClothC);
    stockTee1.position.set(-L.drawerW * 0.20, -0.038 * S, -L.drawerD * 0.46);
    const stockTee2 = makeMesh('drawer_stock_tee_2', makeRoundedBox(L.drawerW * 0.40, 0.046 * S, L.drawerD * 0.54, 0.014 * S, 2, 2.3), matClothB);
    stockTee2.position.set(-L.drawerW * 0.20, 0.006 * S, -L.drawerD * 0.46);
    stockTee2.rotation.y = 0.06;
    const stockBox = makeMesh('drawer_stock_shoebox', makeRoundedBox(L.drawerW * 0.36, 0.095 * S, L.drawerD * 0.62, 0.008 * S, 1, 2.5), matFrame);
    stockBox.position.set(L.drawerW * 0.22, -0.018 * S, -L.drawerD * 0.48);
    drawerOff.add(drawerBox, drawerFace, drawerPullBar, drawerTag, stockTee1, stockTee2, stockBox);

    // Side open cubby divider & folded denim stack on the right of the drawer
    const cubbyX = L.plinthW * 0.30;
    const cubbyDivider = makeMesh('rack_cubby_divider', makeRoundedBox(0.024 * S, L.plinthH - 0.06 * S, L.plinthD - 0.08 * S, 0.005 * S, 1, 2.5), matFrame);
    cubbyDivider.position.set(drawerCenterX + L.drawerW * 0.5 + 0.032 * S, plinthCenterY, 0);
    const cubbyStack1 = makeMesh('cubby_denim_1', makeRoundedBox(L.plinthW * 0.24, 0.056 * S, L.plinthD * 0.62, 0.016 * S, 2, 2.3), matClothD);
    cubbyStack1.position.set(cubbyX, plinthCenterY - 0.062 * S, 0.02 * S);
    const cubbyStack2 = makeMesh('cubby_denim_2', makeRoundedBox(L.plinthW * 0.23, 0.054 * S, L.plinthD * 0.60, 0.016 * S, 2, 2.3), matClothA);
    cubbyStack2.position.set(cubbyX, plinthCenterY - 0.010 * S, 0.02 * S);
    cubbyStack2.rotation.y = -0.05;
    animGroup.add(cubbyDivider, cubbyStack1, cubbyStack2);

    // ---- 3. Plinth-Top Urban Sneaker Display Pair ----
    for (let i = 0; i < 2; i++) {
        const sgn = i === 0 ? -1 : 1;
        const sx = L.plinthW * 0.22 + sgn * 0.095 * S;
        const sz = 0.04 * S + (i === 0 ? 0.02 * S : -0.03 * S);
        const yaw = i === 0 ? 0.22 : -0.18;
        const shoeGrp = new THREE.Group();
        shoeGrp.name = `display_sneaker_${i + 1}`;
        shoeGrp.position.set(sx, L.plinthTopY + 0.002 * S, sz);
        shoeGrp.rotation.y = yaw;
        const sole = makeMesh(`sneaker_sole_${i + 1}`, makeRoundedBox(0.098 * S, 0.028 * S, 0.24 * S, 0.010 * S, 2, 2.4), matClothC);
        sole.position.set(0, 0.014 * S, 0);
        const upper = makeMesh(`sneaker_upper_${i + 1}`, makeRoundedBox(0.088 * S, 0.062 * S, 0.21 * S, 0.022 * S, 2, 2.3), i === 0 ? matClothB : matClothA);
        upper.position.set(0, 0.052 * S, -0.006 * S);
        const collar = makeMesh(`sneaker_collar_${i + 1}`, makeRoundedBox(0.084 * S, 0.058 * S, 0.105 * S, 0.020 * S, 2, 2.3), matClothC);
        collar.position.set(0, 0.088 * S, -0.052 * S);
        shoeGrp.add(sole, upper, collar);
        animGroup.add(shoeGrp);
    }

    // ---- 4. Tubular Steel Uprights, Rear Cross-Brace & Main Hanging Rail ----
    const topPostY = hasTopShelf ? L.topShelfY - 0.012 * S : L.railY + 0.05 * S;
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.018 * S], [0.034 * S, 0.038 * S], [0, 0.038 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postHalfX;
        const flange = makeMesh(`rack_flange_${tag}`, flangeGeo, matFrame);
        flange.position.set(px, L.plinthTopY - 0.004 * S, 0);
        animGroup.add(flange);

        // Main vertical upright
        const post = markNamedPart(makeStrutBetween(
            `rack_upright_${tag}`,
            [px, L.plinthTopY - 0.010 * S, 0],
            [px, topPostY, 0],
            L.rPipe, matFrame, { parent: animGroup, embed: 0.012 * S }
        ));
        post.castShadow = true;

        // Twin angled foot gusset struts anchoring upright to front & rear of plinth
        makeStrutBetween(
            `rack_gusset_f_${tag}`,
            [px, L.plinthTopY - 0.006 * S, L.plinthD * 0.34],
            [px, L.plinthTopY + 0.24 * S, 0],
            L.rPipe * 0.68, matFrame, { parent: animGroup, embed: 0.014 * S }
        );
        makeStrutBetween(
            `rack_gusset_b_${tag}`,
            [px, L.plinthTopY - 0.006 * S, -L.plinthD * 0.34],
            [px, L.plinthTopY + 0.24 * S, 0],
            L.rPipe * 0.68, matFrame, { parent: animGroup, embed: 0.014 * S }
        );

        // Rail mounting collar
        const railCollar = makeMesh(`rack_rail_collar_${tag}`, makeRoundedBox(0.054 * S, 0.058 * S, 0.054 * S, 0.010 * S, 2, 2.4), matRail);
        railCollar.position.set(px, L.railY, 0);
        animGroup.add(railCollar);

        // End-cap finial if no top shelf
        if (!hasTopShelf) {
            const cap = makeMesh(`rack_post_cap_${tag}`, makeRoundedBox(0.052 * S, 0.028 * S, 0.052 * S, 0.010 * S, 2, 2.4), matRail);
            cap.position.set(px, topPostY + 0.008 * S, 0);
            animGroup.add(cap);
        }
    }
    flangeGeo.dispose();

    // Rear industrial horizontal tie-bar & diagonal brace for crisp back_34 silhouette
    makeStrutBetween(
        'rack_rear_tie_bar',
        [-L.postHalfX, L.plinthTopY + 0.32 * S, -0.028 * S],
        [L.postHalfX, L.plinthTopY + 0.32 * S, -0.028 * S],
        L.rPipe * 0.65, matFrame, { parent: animGroup, embed: 0.016 * S }
    );
    makeStrutBetween(
        'rack_rear_diag_brace',
        [-L.postHalfX, L.plinthTopY + 0.32 * S, -0.028 * S],
        [L.postHalfX, L.railY - 0.14 * S, -0.028 * S],
        L.rPipe * 0.45, matRail, { parent: animGroup, embed: 0.016 * S }
    );

    // Main horizontal brushed-steel hanging rail + end caps
    const mainRail = markNamedPart(makeStrutBetween(
        'rack_hanging_rail',
        [-L.postHalfX - 0.075 * S, L.railY, 0],
        [L.postHalfX + 0.075 * S, L.railY, 0],
        L.rRail, matRail, { parent: animGroup, embed: 0.006 * S }
    ));
    mainRail.castShadow = true;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stopCap = makeMesh(`rack_rail_stop_${tag}`, makeRoundedBox(0.024 * S, 0.052 * S, 0.052 * S, 0.008 * S, 2, 2.4), matFrame);
        stopCap.position.set(sgn * (L.postHalfX + 0.082 * S), L.railY, 0);
        animGroup.add(stopCap);
    }

    // Slim under-rail LED diffuser bar (localized <= 10% emissive accent)
    const ledHousing = makeMesh('rack_led_housing', makeRoundedBox(L.postHalfX * 1.72, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.5), matFrame);
    ledHousing.position.set(0, L.railY - L.rRail - 0.008 * S, 0);
    const ledStrip = markNamedPart(makeMesh('rack_led_strip', makeRoundedBox(L.postHalfX * 1.66, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.5), matGlow, false));
    ledStrip.position.set(0, L.railY - L.rRail - 0.017 * S, 0);
    animGroup.add(ledHousing, ledStrip);

    // ---- 5. Hero Asymmetry: Side Peg Arm + Hanging Streetwear Canvas Tote (+X side) ----
    const pegX = L.postHalfX + 0.095 * S;
    const pegY = L.railY - 0.24 * S;
    makeStrutBetween('rack_side_peg', [L.postHalfX, pegY, 0], [pegX + 0.02 * S, pegY + 0.018 * S, 0], 0.010 * S, matRail, { parent: animGroup, embed: 0.012 * S });
    const toteStrapGeo = makeTaperedTube([
        [pegX, pegY + 0.012 * S, 0],
        [pegX + 0.018 * S, pegY - 0.09 * S, 0.032 * S],
        [pegX + 0.022 * S, pegY - 0.20 * S, 0.042 * S]
    ], 0.009 * S, 10, 6, { profile: 'strap', aspect: 0.45 });
    const toteStrapBackGeo = makeTaperedTube([
        [pegX, pegY + 0.012 * S, 0],
        [pegX + 0.018 * S, pegY - 0.09 * S, -0.032 * S],
        [pegX + 0.022 * S, pegY - 0.20 * S, -0.042 * S]
    ], 0.009 * S, 10, 6, { profile: 'strap', aspect: 0.45 });
    const toteBag = markNamedPart(makeMesh('side_tote_bag', makeRoundedBox(0.085 * S, 0.30 * S, 0.26 * S, 0.024 * S, 2, 2.3), matTote));
    toteBag.position.set(pegX + 0.025 * S, pegY - 0.33 * S, 0);
    toteBag.rotation.z = -0.05;
    const totePatch = makeMesh('side_tote_patch', makeRoundedBox(0.010 * S, 0.09 * S, 0.11 * S, 0.003 * S, 1, 2.5), matClothB);
    totePatch.position.set(pegX + 0.068 * S, pegY - 0.31 * S, 0);
    totePatch.rotation.z = -0.05;
    animGroup.add(
        makeMesh('side_tote_strap_f', toteStrapGeo, matClothA),
        makeMesh('side_tote_strap_b', toteStrapBackGeo, matClothA),
        toteBag, totePatch
    );
    toteStrapGeo.dispose();
    toteStrapBackGeo.dispose();

    // ---- 6. Sculpted Hanging Urban Garments (Dynamic Count) ----
    const clothMats = [matClothA, matClothB, matClothC, matClothD, matClothA, matClothB];
    const garmentSpan = L.postHalfX * 1.62;
    const hookGeo = makeTaperedTube([
        [0, 0.018 * S, -0.016 * S],
        [0, 0.026 * S, 0],
        [0, 0.018 * S, 0.018 * S],
        [0, -0.032 * S, 0]
    ], 0.0045 * S, 10, 6);

    for (let i = 0; i < L.garmentCount; i++) {
        const u = L.garmentCount > 1 ? (i / (L.garmentCount - 1)) - 0.5 : 0;
        const gx = u * garmentSpan;
        const gMat = clothMats[i % clothMats.length];
        const trimMat = clothMats[(i + 2) % clothMats.length];
        const isHoodie = i % 3 === 0;
        const isBomber = i % 3 === 1;
        const gGroup = new THREE.Group();
        gGroup.name = `garment_unit_${i + 1}`;
        gGroup.position.set(gx, L.railY, 0);
        // Subtle organic hang micro-tilt around Y so garments never look robotic
        gGroup.rotation.y = (rand() - 0.5) * 0.09;

        const hook = makeMesh(`hanger_hook_${i + 1}`, hookGeo, matRail);
        const bar = makeMesh(`hanger_bar_${i + 1}`, makeRoundedBox(0.026 * S, 0.024 * S, 0.34 * S, 0.008 * S, 1, 2.5), matPlinthTop);
        bar.position.set(0, -0.044 * S, 0);
        gGroup.add(hook, bar);

        const bodyH = (isHoodie ? 0.62 : isBomber ? 0.56 : 0.64) * S;
        const bodyThick = (isBomber ? 0.092 : 0.078) * S;
        const bodyW = (isHoodie ? 0.40 : 0.38) * S;
        const bodyY = -0.056 * S - bodyH * 0.5;

        const torso = markNamedPart(makeMesh(
            `garment_body_${i + 1}`,
            makeRoundedBox(bodyThick, bodyH, bodyW, 0.024 * S, 2, 2.25, 0.94),
            gMat
        ));
        torso.position.set(0, bodyY, 0);
        gGroup.add(torso);

        // Twin draped sleeves hugging sides
        for (const sz of [-1, 1]) {
            const sleeve = makeMesh(
                `garment_sleeve_${i + 1}_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(bodyThick * 0.78, bodyH * 0.78, 0.074 * S, 0.020 * S, 2, 2.2),
                isBomber ? trimMat : gMat
            );
            sleeve.position.set(0, bodyY + bodyH * 0.04, sz * (bodyW * 0.5 + 0.026 * S));
            sleeve.rotation.x = sz * 0.07;
            gGroup.add(sleeve);
        }

        if (isHoodie) {
            const hood = makeMesh(`garment_hood_${i + 1}`, makeRoundedBox(bodyThick * 1.15, 0.14 * S, 0.18 * S, 0.032 * S, 2, 2.2), gMat);
            hood.position.set(-0.018 * S, -0.068 * S, 0);
            const pocket = makeMesh(`garment_pocket_${i + 1}`, makeRoundedBox(0.016 * S, 0.13 * S, 0.22 * S, 0.008 * S, 1, 2.4), gMat);
            pocket.position.set(bodyThick * 0.5 + 0.004 * S, bodyY - bodyH * 0.22, 0);
            gGroup.add(hood, pocket);
        } else if (isBomber) {
            const collar = makeMesh(`garment_collar_${i + 1}`, makeRoundedBox(bodyThick * 0.95, 0.048 * S, 0.15 * S, 0.012 * S, 1, 2.4), matFrame);
            collar.position.set(0, -0.052 * S, 0);
            const hem = makeMesh(`garment_hem_${i + 1}`, makeRoundedBox(bodyThick * 0.98, 0.044 * S, bodyW * 0.98, 0.010 * S, 1, 2.4), matFrame);
            hem.position.set(0, bodyY - bodyH * 0.5 + 0.020 * S, 0);
            const zip = makeMesh(`garment_zip_${i + 1}`, makeRoundedBox(0.010 * S, bodyH * 0.92, 0.016 * S, 0.003 * S, 1, 2.5), matRail);
            zip.position.set(bodyThick * 0.5 + 0.003 * S, bodyY, 0);
            gGroup.add(collar, hem, zip);
        } else {
            const neckRib = makeMesh(`garment_neck_${i + 1}`, makeRoundedBox(bodyThick * 0.90, 0.036 * S, 0.15 * S, 0.010 * S, 1, 2.4), trimMat);
            neckRib.position.set(0, -0.054 * S, 0);
            const chestPrint = makeMesh(`garment_print_${i + 1}`, makeRoundedBox(0.008 * S, 0.15 * S, 0.17 * S, 0.002 * S, 1, 2.5), trimMat);
            chestPrint.position.set(bodyThick * 0.5 + 0.003 * S, bodyY + 0.07 * S, 0);
            gGroup.add(neckRib, chestPrint);
        }

        animGroup.add(gGroup);
    }
    hookGeo.dispose();

    // ---- 7. Optional Upper Display Shelf, Folded Stacks & Brand Signage ----
    if (hasTopShelf) {
        const shelfW = L.rackW + 0.04 * S;
        const shelfD = 0.36 * S;
        const topShelf = markNamedPart(makeMesh('rack_top_shelf', bakeConvexEdgeHighlight(makeRoundedBox(shelfW, L.topShelfH, shelfD, 0.010 * S, 2, L.smooth)), matPlinthTop));
        topShelf.position.set(0, L.topShelfY, 0);
        animGroup.add(topShelf);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * L.postHalfX;
            const bracket = makeMesh(`top_shelf_bracket_${tag}`, makeRoundedBox(0.042 * S, 0.044 * S, shelfD * 0.84, 0.008 * S, 1, 2.5), matFrame);
            bracket.position.set(bx, L.topShelfY - L.topShelfH * 0.5 - 0.016 * S, 0);
            animGroup.add(bracket);
        }

        const shelfTopY = L.topShelfY + L.topShelfH * 0.5;
        // Left folded sweater stack
        const stackColors = [matClothC, matClothA, matClothB];
        for (let k = 0; k < 3; k++) {
            const knit = makeMesh(`top_knit_stack_${k + 1}`, makeRoundedBox(0.28 * S, 0.054 * S, 0.24 * S, 0.016 * S, 2, 2.25), stackColors[k]);
            knit.position.set(-shelfW * 0.30, shelfTopY + 0.025 * S + k * 0.050 * S, 0);
            knit.rotation.y = (k - 1) * 0.06;
            animGroup.add(knit);
        }

        // Right streetwear sneaker box + tilted lid
        const boxBase = makeMesh('top_shoebox_base', makeRoundedBox(0.32 * S, 0.115 * S, 0.21 * S, 0.008 * S, 1, 2.5), matFrame);
        boxBase.position.set(shelfW * 0.27, shelfTopY + 0.056 * S, -0.01 * S);
        boxBase.rotation.y = -0.14;
        const boxLid = makeMesh('top_shoebox_lid', makeRoundedBox(0.334 * S, 0.032 * S, 0.224 * S, 0.007 * S, 1, 2.5), matClothB);
        boxLid.position.set(shelfW * 0.27, shelfTopY + 0.120 * S, -0.01 * S);
        boxLid.rotation.y = -0.14;
        animGroup.add(boxBase, boxLid);

        // Front boutique header brand plaque (mounted proud on +Z of shelf)
        const signW = Math.min(0.68 * S, shelfW * 0.56);
        const signH = 0.15 * S;
        const signFrame = markNamedPart(makeMesh('rack_brand_sign', bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.026 * S, 0.006 * S, 2, 2.5)), matFrame));
        mountOnBounds(signFrame, topShelf, '+z', 0.004 * S, [0, 0.075 * S, 0], animGroup);
        mountSurfaceDecal('rack_sign_decal', signFrame, matSignDecal, [signW * 0.92, signH * 0.84], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Subtle rear top-shelf accent rail so back_34 & top_down look finished
        const topBackRail = makeMesh('rack_top_back_rail', makeRoundedBox(shelfW - 0.08 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5), matRail);
        topBackRail.position.set(0, shelfTopY + 0.038 * S, -shelfD * 0.5 + 0.022 * S);
        animGroup.add(topBackRail);
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.plinthTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, hasTopShelf ? L.topShelfY + L.topShelfH * 0.5 : L.railY + L.rRail, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [pegX, pegY, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}