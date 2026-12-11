// Asset: cozy_wardrobe_closet | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'cozy_wardrobe_closet',
    name: 'Cozy Wardrobe Closet',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wardrobe_storage', 'openable_doors', 'openable_drawer', 'surface_placement'],
    sceneTags: ['closet', 'wardrobe', 'cabinet', 'furniture', 'interior', 'bedroom', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_walnut', options: ['warm_walnut', 'nordic_oak', 'sage_painted'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.18, min: 0.96, max: 1.44, step: 0.08 },
        hasLowerDrawer: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Wardrobe', values: { colorway: 'warm_walnut', accentColor: '', widthSpan: 1.18, hasLowerDrawer: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Armoire', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 0.96, hasLowerDrawer: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Closet', values: { colorway: 'warm_walnut', accentColor: '', widthSpan: 1.44, hasLowerDrawer: true, openAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Dressing Light', values: { colorway: 'sage_painted', accentColor: '#FF9E2C', widthSpan: 1.26, hasLowerDrawer: true, openAmount: 0.65, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Oak Tallboy', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', widthSpan: 1.10, hasLowerDrawer: false, openAmount: 0.45, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cozy_bedside_nightstand', 'artisan_wooden_bed', 'plush_reading_armchair', 'golden_artisan_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_walnut', 'nordic_oak', 'sage_painted'], 'warm_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.96, 1.44, 1.18);
    const hasLowerDrawer = options.hasLowerDrawer !== undefined ? Boolean(options.hasLowerDrawer) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasLowerDrawer, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_walnut: { wood: '#8B5A34', trim: '#633C20', brass: '#D4A24C', clothA: '#C93B4B', clothB: '#2F6FD6', basket: '#E2C285', glow: '#FF9E2C' },
        nordic_oak: { wood: '#CFA97A', trim: '#9C7549', brass: '#C8B078', clothA: '#3B8C5A', clothB: '#2F6FD6', basket: '#F0DEC0', glow: '#FFE49E' },
        sage_painted: { wood: '#5A7866', trim: '#3E5648', brass: '#D4A24C', clothA: '#C93B4B', clothB: '#E2C285', basket: '#D8B98E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const legH = 0.14 * S;
    const plinthH = 0.07 * S;
    const crownH = 0.095 * S;
    const cabH = 1.92 * S;
    const cabW = widthSpan * S;
    const cabD = 0.62 * S;
    const wallT = 0.038 * S;
    const drawerBayH = hasLowerDrawer ? 0.30 * S : 0.0;
    const upperBayY0 = legH + plinthH + drawerBayH;
    const upperBayH = cabH - crownH - upperBayY0;

    const L = strictLayout({
        S, cabW, cabH, cabD, wallT, legH, plinthH, crownH,
        drawerBayH, upperBayY0, upperBayH,
        innerW: cabW - wallT * 2,
        innerD: cabD - wallT * 2,
        doorW: (cabW - 0.022 * S) * 0.5,
        doorH: upperBayH - 0.018 * S,
        doorT: 0.032 * S,
        doorMaxOpenDeg: 105,
        drawerW: cabW - wallT * 2 - 0.016 * S,
        drawerH: 0.235 * S,
        drawerD: cabD - wallT * 2 - 0.036 * S,
        drawerStroke: 0.34 * S,
        shelfY: upperBayY0 + upperBayH * 0.78,
        rodY: upperBayY0 + upperBayH * 0.72,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_closet_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matTrim = makeMat('mat_closet_trim', 'secondary_trim', { color: pal.trim, roughness: 0.68, metalness: 0.03, microKind: 'wood' });
    const matBrass = makeMat('mat_closet_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matMirror = makeMat('mat_closet_mirror', 'glass_clear', { color: '#C8E6F5', roughness: 0.08, metalness: 0.44, hdrMetalness: 0.86 });
    const matClothA = makeMat('mat_closet_cloth_a', 'cloth_accent', { color: pal.clothA, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
    const matClothB = makeMat('mat_closet_cloth_b', 'cloth_accent', { color: pal.clothB, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
    const matBasket = makeMat('mat_closet_basket', 'primary_surface', { color: pal.basket, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket' });
    const matLed = makeMat('mat_closet_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_closet_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B2816';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F5DDA2';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER NO. 04', w * 0.5, h * 0.52, w - 40);
    }, { width: 512, height: 128, roughness: 0.30, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_closet_wood) matByName.mat_closet_wood.color.set(p.wood);
        if (matByName.mat_closet_trim) matByName.mat_closet_trim.color.set(p.trim);
        if (matByName.mat_closet_brass) matByName.mat_closet_brass.color.set(p.brass);
        if (matByName.mat_closet_cloth_a) matByName.mat_closet_cloth_a.color.set(p.clothA);
        if (matByName.mat_closet_cloth_b) matByName.mat_closet_cloth_b.color.set(p.clothB);
        if (matByName.mat_closet_basket) matByName.mat_closet_basket.color.set(p.basket);
        if (matByName.mat_closet_led) {
            matByName.mat_closet_led.color.set(g);
            setDayEmissive(matByName.mat_closet_led, g, 0.15);
            setNightEmissive(matByName.mat_closet_led, g, 1.50);
        }
    });

    const carcassGroup = makeGroup('closet_carcass_group');
    animGroup.add(carcassGroup);

    // Base plinth + 4 turned legs with brass ferrules + side stretchers
    const plinth = markNamedPart(makeMesh('closet_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.028 * S, L.plinthH, L.cabD + 0.024 * S, 0.014 * S, 2, L.smooth)), matTrim));
    plinth.position.set(0, L.legH + L.plinthH * 0.5, 0);
    carcassGroup.add(plinth);

    const legGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.026 * S, 0.04 * S], [0.036 * S, 0.095 * S], [0.032 * S, L.legH + 0.015 * S], [0, L.legH + 0.015 * S]], 12);
    const ferruleGeo = makeLatheProfile([[0, 0], [0.0235 * S, 0], [0.028 * S, 0.042 * S], [0, 0.042 * S]], 12);
    const legOffX = L.cabW * 0.5 - 0.085 * S;
    const legOffZ = L.cabD * 0.5 - 0.085 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`closet_leg_${tag}`, legGeo, matTrim));
            leg.position.set(sx * legOffX, 0, sz * legOffZ);
            const fer = makeMesh(`closet_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * legOffX, 0, sz * legOffZ);
            carcassGroup.add(leg, fer);
        }
        makeStrutBetween(`closet_stretcher_${sx > 0 ? 'l' : 'r'}`, [sx * legOffX, L.legH * 0.52, -legOffZ], [sx * legOffX, L.legH * 0.52, legOffZ], 0.014 * S, matTrim, { parent: carcassGroup, embed: 0.015 * S });
    }
    legGeo.dispose(); ferruleGeo.dispose();

    // Recessed main wardrobe carcass (+Z cavity)
    const upperCarcass = markNamedPart(makeMesh('closet_upper_carcass', makeRecessedPanel(L.cabW, L.upperBayH, L.cabD, L.wallT, L.cabD - L.wallT, 0.008 * S, { upAxis: '+z' }), matWood));
    upperCarcass.position.set(0, L.upperBayY0 + L.upperBayH * 0.5, 0);
    carcassGroup.add(upperCarcass);

    // Side decorative paneling (protruding cleanly from ±X flanks)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(`closet_side_wainscot_${tag}`, makeRecessedPanel(0.018 * S, L.upperBayH * 0.78, L.cabD * 0.74, 0.045 * S, 0.008 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matTrim);
        sidePanel.position.set(sx * (L.cabW * 0.5 + 0.004 * S), L.upperBayY0 + L.upperBayH * 0.5, 0);
        carcassGroup.add(sidePanel);
    }

    // Stepped cornice crown + front maker's plaque
    const crownLower = markNamedPart(makeMesh('closet_crown_lower', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, L.crownH * 0.54, L.cabD + 0.032 * S, 0.012 * S, 2, L.smooth)), matTrim));
    crownLower.position.set(0, L.cabH - L.crownH + L.crownH * 0.27, 0);
    const crownUpper = markNamedPart(makeMesh('closet_crown_upper', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.072 * S, L.crownH * 0.52, L.cabD + 0.064 * S, 0.016 * S, 2, L.smooth)), matWood));
    crownUpper.position.set(0, L.cabH - L.crownH * 0.26, 0);
    carcassGroup.add(crownLower, crownUpper);

    const plaqueFrame = makeMesh('closet_crown_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matBrass);
    plaqueFrame.position.set(0, L.cabH - L.crownH * 0.26, (L.cabD + 0.064 * S) * 0.5 + 0.004 * S);
    carcassGroup.add(plaqueFrame);
    mountSurfaceDecal('closet_crown_plaque_decal', plaqueFrame, matPlaque, [0.195 * S, 0.034 * S], { face: '+z', surfaceOffset: 0.0045 });

    // Back 3/4 detail: recessed rear service paneling + louvers + anti-tip brackets
    const rearPanel = markNamedPart(makeMesh('closet_rear_wainscot', makeRecessedPanel(L.cabW * 0.84, (L.upperBayH + L.drawerBayH) * 0.86, 0.018 * S, 0.055 * S, 0.009 * S, 0.004 * S, { upAxis: '-z' }), matTrim));
    rearPanel.position.set(0, L.legH + L.plinthH + (L.upperBayH + L.drawerBayH) * 0.5, -L.cabD * 0.5 - 0.004 * S);
    carcassGroup.add(rearPanel);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`closet_rear_louver_${i}`, makeRoundedBox(L.cabW * 0.44, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.5), matWood);
        louver.position.set(0, L.cabH - L.crownH - 0.14 * S - i * 0.036 * S, -L.cabD * 0.5 - 0.009 * S);
        louver.rotation.x = 0.28;
        carcassGroup.add(louver);
    }
    for (const sx of [-1, 1]) {
        const bracket = makeMesh(`closet_rear_antitip_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.052 * S, 0.064 * S, 0.018 * S, 0.005 * S, 1, 2.5), matBrass);
        bracket.position.set(sx * (L.cabW * 0.36), L.cabH - L.crownH - 0.055 * S, -L.cabD * 0.5 - 0.008 * S);
        carcassGroup.add(bracket);
    }

    // Top-down focal accent: cozy woven hatbox resting on top crown
    const hatboxBaseGeo = makeLatheProfile([[0, 0], [0.155 * S, 0], [0.16 * S, 0.14 * S], [0, 0.14 * S]], 16);
    const hatboxLidGeo = makeLatheProfile([[0, 0.125 * S], [0.172 * S, 0.125 * S], [0.172 * S, 0.165 * S], [0.155 * S, 0.175 * S], [0, 0.175 * S]], 16);
    const hatbox = markNamedPart(makeMesh('closet_top_hatbox', hatboxBaseGeo, matBasket));
    const hatboxLid = makeMesh('closet_top_hatbox_lid', hatboxLidGeo, matClothA);
    const hbX = L.cabW * 0.24, hbZ = -0.04 * S;
    hatbox.position.set(hbX, L.cabH - 0.006 * S, hbZ);
    hatboxLid.position.set(hbX, L.cabH - 0.006 * S, hbZ);
    hatbox.rotation.y = 0.22;
    hatboxLid.rotation.y = 0.22;
    carcassGroup.add(hatbox, hatboxLid);
    hatboxBaseGeo.dispose(); hatboxLidGeo.dispose();

    // Interior: top shelf, recessed warm LED light bar, hanging rod, garments, woven basket
    const intShelf = markNamedPart(makeMesh('closet_interior_shelf', makeRoundedBox(L.innerW - 0.012 * S, 0.028 * S, L.innerD - 0.016 * S, 0.006 * S, 1, 2.5), matTrim));
    intShelf.position.set(0, L.shelfY, -0.008 * S);
    const ledBar = makeMesh('closet_interior_led_bar', makeRoundedBox(L.innerW * 0.72, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.5), matLed, false);
    ledBar.position.set(0, L.shelfY - 0.018 * S, L.innerD * 0.28);
    carcassGroup.add(intShelf, ledBar);

    const rRod = 0.015 * S;
    makeStrutBetween('closet_hanging_rod', [-L.innerW * 0.5, L.rodY, 0.01 * S], [L.innerW * 0.5, L.rodY, 0.01 * S], rRod, matBrass, { parent: carcassGroup, embed: 0.015 * S });
    for (const sx of [-1, 1]) {
        const flange = makeMesh(`closet_rod_flange_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.056 * S, 0.056 * S, 0.006 * S, 1, 2.5), matBrass);
        flange.position.set(sx * (L.innerW * 0.5 - 0.006 * S), L.rodY, 0.01 * S);
        carcassGroup.add(flange);
    }

    // Stylized hanging garments along the brass rod
    const garmentSpecs = [
        { x: -L.innerW * 0.30, len: 0.68 * S, mat: matClothA, tilt: (rand() - 0.5) * 0.06 },
        { x: -L.innerW * 0.08, len: 0.56 * S, mat: matClothB, tilt: (rand() - 0.5) * 0.06 },
        { x: L.innerW * 0.14, len: 0.62 * S, mat: matBasket, tilt: (rand() - 0.5) * 0.06 },
        { x: L.innerW * 0.32, len: 0.52 * S, mat: matClothA, tilt: (rand() - 0.5) * 0.06 }
    ];
    for (const [idx, g] of garmentSpecs.entries()) {
        const hanger = makeMesh(`closet_hanger_${idx}`, makeRoundedBox(0.022 * S, 0.055 * S, 0.34 * S, 0.008 * S, 1, 2.5), matTrim);
        hanger.position.set(g.x, L.rodY - 0.042 * S, 0.01 * S);
        hanger.rotation.y = g.tilt;
        const garment = markNamedPart(makeMesh(`closet_garment_${idx}`, makeRoundedBox(0.072 * S, g.len, 0.36 * S, 0.024 * S, 2, 2.2, 0.88), g.mat));
        garment.position.set(g.x, L.rodY - 0.06 * S - g.len * 0.5, 0.01 * S);
        garment.rotation.set(0, g.tilt, (rand() - 0.5) * 0.04);
        carcassGroup.add(hanger, garment);
    }

    // Top-shelf woven storage basket + folded linen stack
    const basket = markNamedPart(makeMesh('closet_shelf_basket', makeRecessedPanel(0.32 * S, 0.19 * S, 0.34 * S, 0.022 * S, 0.15 * S, 0.008 * S, { upAxis: '+y' }), matBasket));
    basket.position.set(-L.innerW * 0.24, L.shelfY + 0.014 * S + 0.095 * S, 0.0);
    basket.rotation.y = 0.06;
    const linenA = makeMesh('closet_shelf_linen_a', makeRoundedBox(0.28 * S, 0.075 * S, 0.30 * S, 0.022 * S, 2, 2.2), matClothB);
    linenA.position.set(L.innerW * 0.22, L.shelfY + 0.014 * S + 0.036 * S, -0.01 * S);
    const linenB = makeMesh('closet_shelf_linen_b', makeRoundedBox(0.25 * S, 0.068 * S, 0.27 * S, 0.020 * S, 2, 2.2), matClothA);
    linenB.position.set(L.innerW * 0.21, L.shelfY + 0.014 * S + 0.102 * S, -0.005 * S);
    linenB.rotation.y = -0.08;
    carcassGroup.add(basket, linenA, linenB);

    // Lower sliding drawer bay (structural toggle)
    let drawerOff = null;
    if (hasLowerDrawer) {
        const lowerBay = markNamedPart(makeMesh('closet_lower_drawer_bay', makeRecessedPanel(L.cabW, L.drawerBayH, L.cabD, L.wallT, L.cabD - L.wallT, 0.006 * S, { upAxis: '+z' }), matWood));
        lowerBay.position.set(0, L.legH + L.plinthH + L.drawerBayH * 0.5, 0);
        carcassGroup.add(lowerBay);

        const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_bottom_pivot', animGroup, [0, L.legH + L.plinthH + L.drawerBayH * 0.5, L.cabD * 0.5 - 0.012 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }));
        drawerOff = makeOffsetGroup(drawerPivot, 'drawer_bottom_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

        const drawerBox = markNamedPart(makeMesh('closet_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matTrim));
        drawerBox.position.set(0, 0, -L.drawerD * 0.5);
        const drawerFront = markNamedPart(makeMesh('closet_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.022 * S, L.drawerBayH - 0.022 * S, 0.030 * S, 0.008 * S, 2, L.smooth)), matWood));
        drawerFront.position.set(0, 0, 0.012 * S);
        drawerOff.add(drawerBox, drawerFront);

        for (const sx of [-1, 1]) {
            const pull = makeMesh(`closet_drawer_pull_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.024 * S, 0.028 * S, 0.007 * S, 1, 2.5)), matBrass);
            pull.position.set(sx * (L.cabW * 0.24), 0.012 * S, 0.036 * S);
            drawerOff.add(pull);
        }
        const sweater = makeMesh('closet_drawer_folded_sweater', makeRoundedBox(L.drawerW * 0.42, 0.09 * S, L.drawerD * 0.62, 0.024 * S, 2, 2.2), matClothB);
        sweater.position.set(-L.drawerW * 0.20, -0.02 * S, -L.drawerD * 0.48);
        drawerOff.add(sweater);
    } else {
        const shoeShelf = makeMesh('closet_lower_shoe_shelf', makeRoundedBox(L.innerW - 0.012 * S, 0.026 * S, L.innerD - 0.02 * S, 0.006 * S, 1, 2.5), matTrim);
        shoeShelf.position.set(0, L.upperBayY0 + 0.22 * S, -0.01 * S);
        carcassGroup.add(shoeShelf);
    }

    // Articulated double wardrobe doors (+X left door swings +Y, -X right door swings -Y)
    const openRad = openAmount * (L.doorMaxOpenDeg * Math.PI / 180);
    const doorY = L.upperBayY0 + L.upperBayH * 0.5;
    const doorHingeX = L.cabW * 0.5 - 0.014 * S;
    const doorHingeZ = L.cabD * 0.5 + 0.004 * S;
    const rHinge = 0.011 * S;
    const hingeBarrelGeo = makeLatheProfile([[0, 0], [rHinge, 0], [rHinge, 0.075 * S], [0, 0.075 * S]], 10);

    const doorOffsets = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [sgn * doorHingeX, doorY, doorHingeZ], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: side === 'l' ? [0, L.doorMaxOpenDeg] : [-L.doorMaxOpenDeg, 0] },
            defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(pivot, `door_${side}_offset`, { rot: [0, sgn * openRad, 0] });
        doorOffsets[side] = dOff;

        const panelX = -sgn * (L.doorW * 0.5 - 0.004 * S);
        const doorPanel = markNamedPart(makeMesh(`closet_door_panel_${side}`, makeRecessedPanel(L.doorW, L.doorH, L.doorT, 0.062 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matWood));
        doorPanel.position.set(panelX, 0, L.doorT * 0.5);
        dOff.add(doorPanel);

        if (side === 'l') {
            const mirror = markNamedPart(makeMesh('closet_door_mirror', makeRoundedBox(L.doorW - 0.135 * S, L.doorH - 0.135 * S, 0.008 * S, 0.004 * S, 1, 2.5), matMirror));
            mirror.position.set(panelX, 0, L.doorT - 0.009 * S);
            dOff.add(mirror);
        } else {
            const midRail = makeMesh('closet_door_midrail_r', makeRoundedBox(L.doorW - 0.11 * S, 0.052 * S, 0.012 * S, 0.004 * S, 1, 2.5), matTrim);
            midRail.position.set(panelX, 0.04 * S, L.doorT - 0.004 * S);
            const keyhole = makeMesh('closet_door_keyhole_r', makeRoundedBox(0.026 * S, 0.062 * S, 0.008 * S, 0.004 * S, 1, 2.5), matBrass);
            keyhole.position.set(-sgn * (L.doorW - 0.045 * S), -0.02 * S, L.doorT + 0.004 * S);
            dOff.add(midRail, keyhole);
        }

        const handleX = -sgn * (L.doorW - 0.046 * S);
        const handleBar = markNamedPart(makeMesh(`closet_door_handle_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.20 * S, 0.022 * S, 0.007 * S, 1, 2.5)), matBrass));
        handleBar.position.set(handleX, -0.08 * S, L.doorT + 0.028 * S);
        for (const sy of [-0.072 * S, 0.072 * S]) {
            const standoff = makeMesh(`closet_handle_post_${side}_${sy > 0 ? 't' : 'b'}`, makeRoundedBox(0.016 * S, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.5), matBrass);
            standoff.position.set(handleX, -0.08 * S + sy, L.doorT + 0.012 * S);
            dOff.add(standoff);
        }
        dOff.add(handleBar);

        for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
            const barrel = makeMesh(`closet_hinge_${side}_${hy > 0 ? 't' : 'b'}`, hingeBarrelGeo, matBrass);
            barrel.position.set(sgn * (doorHingeX + 0.004 * S), doorY + hy - 0.0375 * S, doorHingeZ + 0.006 * S);
            carcassGroup.add(barrel);
        }
    }
    hingeBarrelGeo.dispose();

    // Sockets & Analytical Colliders
    addSocket('top_stack', animGroup, [-L.cabW * 0.16, L.cabH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.shelfY + 0.018 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('slot_1', animGroup, [-L.innerW * 0.24, L.upperBayY0 + 0.03 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    if (drawerOff) {
        addSocket('slot_2', drawerOff, [L.drawerW * 0.22, -0.02 * S, -L.drawerD * 0.46], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    } else {
        addSocket('slot_2', animGroup, [L.innerW * 0.24, L.upperBayY0 + 0.24 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addAutoCollider(carcassGroup, { name: 'col_closet_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(doorOffsets.l, { name: 'col_closet_door_l', type: 'box', parentNode: doorOffsets.l, layer: 'prop' });
    addAutoCollider(doorOffsets.r, { name: 'col_closet_door_r', type: 'box', parentNode: doorOffsets.r, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}