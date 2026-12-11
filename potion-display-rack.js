// Asset: potion_display_rack | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Tiered apothecary potion display rack with sliding supply drawer, lathe-turned flasks, brass guard rails, and pediment signage.
export const meta = {
    id: 'potion_display_rack',
    name: 'Potion Display Rack',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_display', 'openable_drawer', 'surface_placement'],
    sceneTags: ['potion', 'apothecary', 'alchemy', 'display', 'rack', 'shelf', 'retail', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apothecary_oak', options: ['apothecary_oak', 'arcane_ebony', 'herbal_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.16, min: 0.92, max: 1.44, step: 0.12 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apothecary Oak Rack', values: { colorway: 'apothecary_oak', accentColor: '', widthSpan: 1.16, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Herbal Stand', values: { colorway: 'herbal_sage', accentColor: '', widthSpan: 0.92, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Alchemist Hutch', values: { colorway: 'arcane_ebony', accentColor: '', widthSpan: 1.44, shelfTiers: 4, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Elixir Glow', values: { colorway: 'arcane_ebony', accentColor: '#00E5FF', widthSpan: 1.28, shelfTiers: 3, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Botanical Rack', values: { colorway: 'herbal_sage', accentColor: '#FF3B6B', widthSpan: 1.04, shelfTiers: 4, openAmount: 0.2, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['apothecary_alchemy_counter', 'glass_elixir_vial_set', 'hanging_apothecary_sign', 'brass_mortar_and_pestle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apothecary_oak', 'arcane_ebony', 'herbal_sage'], 'apothecary_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.92, 1.44, 1.16);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apothecary_oak: { wood: '#8B5A34', darkWood: '#5A371E', brass: '#D4A24C', iron: '#3A414A', leather: '#6C3428', accent: '#00E5FF', ruby: '#E03556', emerald: '#2FA866', amber: '#FF9E2C', signBg: '#3B2314' },
        arcane_ebony: { wood: '#3E384A', darkWood: '#262230', brass: '#DFB15B', iron: '#2A2F38', leather: '#4B2848', accent: '#8E6BFF', ruby: '#FF3B6B', emerald: '#24B48E', amber: '#FFB347', signBg: '#1D1828' },
        herbal_sage: { wood: '#6F7D5E', darkWood: '#4A553E', brass: '#C89B4B', iron: '#3D4446', leather: '#7A4C2E', accent: '#32D8B8', ruby: '#D94B5A', emerald: '#4AB856', amber: '#FFA93A', signBg: '#2E3928' }
    };
    const pal = PALETTES[colorway] || PALETTES.apothecary_oak;
    const accentHex = resolveHex(accentColor, pal.accent);

    const legH = 0.14 * S;
    const baseH = 0.42 * S;
    const counterH = 0.046 * S;
    const tierH = 0.275 * S;
    const upperH = shelfTiers * tierH;
    const counterTopY = legH + baseH + counterH;
    const crownBaseY = counterTopY + upperH;
    const crownH = 0.072 * S;
    const crownTopY = crownBaseY + crownH;

    const L = strictLayout({
        S,
        shelfTiers,
        rackW: widthSpan * S,
        baseD: 0.46 * S,
        upperD: 0.34 * S,
        counterW: (widthSpan + 0.07) * S,
        counterD: 0.50 * S,
        legH,
        baseH,
        counterH,
        counterTopY,
        tierH,
        upperH,
        crownBaseY,
        crownH,
        crownTopY,
        sideW: 0.048 * S,
        shelfThick: 0.030 * S,
        backThick: 0.032 * S,
        drawerW: (widthSpan - 0.14) * S,
        drawerH: 0.24 * S,
        drawerD: 0.36 * S,
        drawerY: legH + baseH * 0.50,
        drawerStroke: 0.26 * S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matWood = makeMat('mat_rack_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matDarkWood = makeMat('mat_rack_dark_wood', 'secondary_trim', { color: pal.darkWood, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matBrass = makeMat('mat_rack_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_rack_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82 });
    const matCork = makeMat('mat_rack_cork', 'wood_natural', { color: '#C49A6C', roughness: 0.88, metalness: 0.0, microKind: 'cork' });
    const matLeather = makeMat('mat_rack_leather', 'cloth_accent', { color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather' });
    const matParchment = makeMat('mat_rack_parchment', 'secondary_trim', { color: '#EFE2C6', roughness: 0.84, metalness: 0.0 });
    const matGlass = makeMat('mat_potion_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false,
        side: THREE.FrontSide, transparentLayer: 'outer'
    });
    const matLiquidRuby = makeMat('mat_liquid_ruby', 'emissive_core', {
        color: pal.ruby, roughness: 0.14, metalness: 0.06,
        emissive: pal.ruby, emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: pal.ruby, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.ruby, nightEmissiveIntensity: 1.15
    });
    const matLiquidAccent = makeMat('mat_liquid_accent', 'emissive_core', {
        color: accentHex, roughness: 0.12, metalness: 0.08,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matLiquidEmerald = makeMat('mat_liquid_emerald', 'primary_surface', {
        color: pal.emerald, roughness: 0.16, metalness: 0.06
    });
    const matLiquidAmber = makeMat('mat_liquid_amber', 'emissive_core', {
        color: pal.amber, roughness: 0.12, metalness: 0.05,
        emissive: pal.amber, emissiveIntensity: nightMode ? 1.50 : 0.26,
        dayEmissive: pal.amber, dayEmissiveIntensity: 0.26,
        nightEmissive: pal.amber, nightEmissiveIntensity: 1.50
    });

    const matSignDecal = makeCanvasDecal('mat_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);

        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(84, h * 0.52, 32, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.arc(84, h * 0.56, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.brass;
        ctx.fillRect(74, h * 0.26, 20, 26);

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('POTIONS', w * 0.58, h * 0.40, w * 0.62);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 26px Georgia, serif';
        ctx.fillText('ELIXIRS & TONICS', w * 0.58, h * 0.68, w * 0.62);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.14, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apothecary_oak;
        const aHex = rHex(applied.accentColor, p.accent);
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_dark_wood) matByName.mat_rack_dark_wood.color.set(p.darkWood);
        if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
        if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
        if (matByName.mat_rack_leather) matByName.mat_rack_leather.color.set(p.leather);
        if (matByName.mat_liquid_emerald) matByName.mat_liquid_emerald.color.set(p.emerald);
        if (matByName.mat_liquid_ruby) {
            matByName.mat_liquid_ruby.color.set(p.ruby);
            setDayEmissive(matByName.mat_liquid_ruby, p.ruby, 0.18);
            setNightEmissive(matByName.mat_liquid_ruby, p.ruby, 1.15);
        }
        if (matByName.mat_liquid_accent) {
            matByName.mat_liquid_accent.color.set(aHex);
            setDayEmissive(matByName.mat_liquid_accent, aHex, 0.22);
            setNightEmissive(matByName.mat_liquid_accent, aHex, 1.45);
        }
        if (matByName.mat_liquid_amber) {
            matByName.mat_liquid_amber.color.set(p.amber);
            setDayEmissive(matByName.mat_liquid_amber, p.amber, 0.26);
            setNightEmissive(matByName.mat_liquid_amber, p.amber, 1.50);
        }
    });

    const legGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.029 * S, 0.032 * S],
        [0.024 * S, 0.064 * S], [0.038 * S, 0.115 * S],
        [0.040 * S, L.legH + 0.015 * S], [0, L.legH + 0.015 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.025 * S, 0], [0.032 * S, 0.034 * S],
        [0.027 * S, 0.052 * S], [0, 0.052 * S]
    ], 10);

    const legX = L.rackW * 0.5 - 0.072 * S;
    const legZ = L.baseD * 0.5 - 0.068 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`rack_leg_${tag}`, legGeo, matDarkWood));
            leg.position.set(sx * legX, 0, sz * legZ);
            const ferrule = makeMesh(`rack_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(sx * legX, 0, sz * legZ);
            animGroup.add(leg, ferrule);
        }
        makeStrutBetween(`rack_side_stretcher_${sx > 0 ? 'l' : 'r'}`, [sx * legX, 0.068 * S, -legZ], [sx * legX, 0.068 * S, legZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    }
    makeStrutBetween('rack_rear_stretcher', [-legX, 0.068 * S, -legZ], [legX, 0.068 * S, -legZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    legGeo.dispose();
    ferruleGeo.dispose();

    const baseCarcass = markNamedPart(makeMesh('rack_base_carcass', makeRecessedPanel(
        L.rackW, L.baseH, L.baseD, 0.058 * S, L.baseD - 0.072 * S, 0.010 * S, { upAxis: '+z' }
    ), matWood));
    baseCarcass.position.set(0, L.legH + L.baseH * 0.5, 0);
    animGroup.add(baseCarcass);

    const basePlinthTrim = makeMesh('rack_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.024 * S, 0.036 * S, L.baseD + 0.024 * S, 0.010 * S, 2, L.smooth)), matDarkWood);
    basePlinthTrim.position.set(0, L.legH + 0.018 * S, 0);
    animGroup.add(basePlinthTrim);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideWainscot = makeMesh(`rack_base_side_${tag}`, makeRecessedPanel(0.024 * S, L.baseH - 0.08 * S, L.baseD - 0.10 * S, 0.028 * S, 0.012 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matDarkWood);
        sideWainscot.position.set(sx * (L.rackW * 0.5 + 0.006 * S), L.legH + L.baseH * 0.5, 0);
        animGroup.add(sideWainscot);
    }

    const baseRearPanel = makeMesh('rack_base_rear_panel', makeRecessedPanel(L.rackW - 0.08 * S, L.baseH - 0.08 * S, 0.026 * S, 0.032 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }), matDarkWood);
    baseRearPanel.position.set(0, L.legH + L.baseH * 0.5, -L.baseD * 0.5 - 0.004 * S);
    animGroup.add(baseRearPanel);

    const counterLedge = markNamedPart(makeMesh('rack_counter_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW, L.counterH, L.counterD, 0.014 * S, 2, L.smooth)), matDarkWood));
    counterLedge.position.set(0, L.legH + L.baseH + L.counterH * 0.5, 0.012 * S);
    animGroup.add(counterLedge);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.drawerY, L.baseD * 0.5 - 0.024 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('rack_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matDarkWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('rack_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.026 * S, L.drawerH + 0.026 * S, 0.028 * S, 0.009 * S, 2, L.smooth)), matWood);
    drawerFront.position.set(0, 0, 0.012 * S);
    const drawerFaceTrim = makeMesh('rack_drawer_face_trim', makeRoundedBox(L.drawerW - 0.04 * S, L.drawerH - 0.04 * S, 0.014 * S, 0.005 * S, 1, 2.5), matDarkWood);
    drawerFaceTrim.position.set(0, 0, 0.024 * S);

    const pullPlate = makeMesh('rack_drawer_pull_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.046 * S, 0.010 * S, 0.004 * S, 1, 2.5)), matBrass);
    pullPlate.position.set(0, 0, 0.032 * S);
    const pullHandle = makeMesh('rack_drawer_pull_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.018 * S, 0.028 * S, 0.006 * S, 1, 2.5)), matBrass);
    pullHandle.position.set(0, -0.004 * S, 0.046 * S);
    drawerOff.add(drawerBox, drawerFront, drawerFaceTrim, pullPlate, pullHandle);

    const scrollGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.19 * S], [0, 0.19 * S]], 10);
    const drawerScroll = makeMesh('rack_drawer_scroll', scrollGeo, matParchment);
    drawerScroll.rotation.set(0, 0.12, Math.PI * 0.5);
    drawerScroll.position.set(-L.drawerW * 0.18, -L.drawerH * 0.24, -L.drawerD * 0.48);
    const scrollBand = makeMesh('rack_drawer_scroll_band', makeRoundedBox(0.016 * S, 0.048 * S, 0.048 * S, 0.004 * S, 1, 2.5), matLeather);
    scrollBand.position.set(-L.drawerW * 0.27, -L.drawerH * 0.24, -L.drawerD * 0.48);
    drawerOff.add(drawerScroll, scrollBand);
    scrollGeo.dispose();

    const reserveVialGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.082 * S], [0.012 * S, 0.105 * S], [0, 0.105 * S]], 8);
    for (let v = 0; v < 3; v++) {
        const vx = L.drawerW * 0.12 + v * 0.056 * S;
        const vial = makeMesh(`rack_drawer_vial_${v + 1}`, reserveVialGeo, v === 1 ? matLiquidAccent : matLiquidRuby);
        vial.rotation.set(Math.PI * 0.48, 0.15 * (v - 1), 0.08 * (v - 1));
        vial.position.set(vx, -L.drawerH * 0.26, -L.drawerD * 0.42);
        drawerOff.add(vial);
    }
    reserveVialGeo.dispose();

    const upperCenterZ = -L.baseD * 0.5 + L.upperD * 0.5 + 0.018 * S;
    const upperCenterY = L.counterTopY + L.upperH * 0.5;
    const innerW = L.rackW - L.sideW * 2;

    const backPanel = markNamedPart(makeMesh('rack_upper_back', makeRecessedPanel(L.rackW - 0.03 * S, L.upperH + 0.02 * S, L.backThick, 0.036 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }), matDarkWood));
    backPanel.position.set(0, upperCenterY, upperCenterZ - L.upperD * 0.5 + L.backThick * 0.5);
    animGroup.add(backPanel);

    for (let b = -1; b <= 1; b++) {
        const batten = makeMesh(`rack_rear_batten_${b + 2}`, makeRoundedBox(0.034 * S, L.upperH - 0.04 * S, 0.016 * S, 0.005 * S, 1, 2.5), matWood);
        batten.position.set(b * (innerW * 0.30), upperCenterY, upperCenterZ - L.upperD * 0.5 - 0.006 * S);
        animGroup.add(batten);
    }
    const rearCleat = makeMesh('rack_rear_wall_cleat', makeRoundedBox(L.rackW * 0.68, 0.044 * S, 0.022 * S, 0.006 * S, 1, 2.5), matIron);
    rearCleat.position.set(0, L.crownBaseY - 0.09 * S, upperCenterZ - L.upperD * 0.5 - 0.012 * S);
    animGroup.add(rearCleat);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ux = sx * (L.rackW * 0.5 - L.sideW * 0.5);
        const sidePost = markNamedPart(makeMesh(`rack_upright_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.sideW, L.upperH + 0.02 * S, L.upperD, 0.011 * S, 2, L.smooth)), matWood));
        sidePost.position.set(ux, upperCenterY, upperCenterZ);
        const frontPilaster = makeMesh(`rack_pilaster_${tag}`, makeRoundedBox(0.024 * S, L.upperH - 0.03 * S, 0.020 * S, 0.006 * S, 1, 2.5), matDarkWood);
        frontPilaster.position.set(ux, upperCenterY, upperCenterZ + L.upperD * 0.5 + 0.006 * S);
        animGroup.add(sidePost, frontPilaster);

        for (const by of [L.counterTopY + 0.04 * S, L.crownBaseY - 0.04 * S]) {
            const bracket = makeMesh(`rack_corner_bracket_${tag}_${by > upperCenterY ? 'top' : 'bot'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.052 * S, 0.006 * S, 1, 2.5)), matBrass);
            bracket.position.set(ux + sx * 0.006 * S, by, upperCenterZ + L.upperD * 0.5 - 0.012 * S);
            animGroup.add(bracket);
        }
    }

    const rFlask = 0.046 * S;
    const flaskRoundGeo = makeLatheProfile([
        [0, 0], [rFlask * 0.62, 0], [rFlask, 0.042 * S], [rFlask * 0.94, 0.082 * S],
        [rFlask * 0.40, 0.114 * S], [rFlask * 0.34, 0.146 * S], [rFlask * 0.46, 0.156 * S],
        [rFlask * 0.46, 0.168 * S], [0, 0.168 * S]
    ], 10);
    const flaskRoundLiqGeo = makeLatheProfile([
        [0, 0.008 * S], [rFlask * 0.52, 0.008 * S], [rFlask * 0.84, 0.042 * S],
        [rFlask * 0.78, 0.078 * S], [rFlask * 0.44, 0.096 * S], [0, 0.096 * S]
    ], 10);

    const rCone = 0.048 * S;
    const flaskConeGeo = makeLatheProfile([
        [0, 0], [rCone * 0.96, 0], [rCone * 0.94, 0.022 * S], [rCone * 0.48, 0.104 * S],
        [rCone * 0.32, 0.138 * S], [rCone * 0.42, 0.148 * S], [rCone * 0.42, 0.158 * S], [0, 0.158 * S]
    ], 10);
    const flaskConeLiqGeo = makeLatheProfile([
        [0, 0.008 * S], [rCone * 0.82, 0.008 * S], [rCone * 0.78, 0.024 * S],
        [rCone * 0.46, 0.086 * S], [0, 0.086 * S]
    ], 10);

    const rTall = 0.038 * S;
    const flaskTallGeo = makeLatheProfile([
        [0, 0], [rTall * 0.76, 0], [rTall * 0.86, 0.028 * S], [rTall * 0.82, 0.118 * S],
        [rTall * 0.38, 0.146 * S], [rTall * 0.34, 0.174 * S], [rTall * 0.44, 0.184 * S],
        [rTall * 0.44, 0.194 * S], [0, 0.194 * S]
    ], 10);
    const flaskTallLiqGeo = makeLatheProfile([
        [0, 0.008 * S], [rTall * 0.66, 0.008 * S], [rTall * 0.72, 0.030 * S],
        [rTall * 0.68, 0.106 * S], [0, 0.106 * S]
    ], 10);

    const corkGeo = makeLatheProfile([
        [0, 0], [0.013 * S, 0], [0.017 * S, 0.028 * S], [0, 0.028 * S]
    ], 8);

    const bottleShapes = [
        { glass: flaskRoundGeo, liq: flaskRoundLiqGeo, corkY: 0.158 * S },
        { glass: flaskConeGeo, liq: flaskConeLiqGeo, corkY: 0.148 * S },
        { glass: flaskTallGeo, liq: flaskTallLiqGeo, corkY: 0.184 * S }
    ];
    const liquidMats = [matLiquidRuby, matLiquidAccent, matLiquidEmerald, matLiquidAmber];
    const bottlesPerTier = widthSpan >= 1.32 ? 5 : (widthSpan >= 1.04 ? 4 : 3);
    const railZ = upperCenterZ + L.upperD * 0.5 - 0.022 * S;
    const rRail = 0.008 * S;

    for (let t = 0; t < L.shelfTiers; t++) {
        const shelfTopY = L.counterTopY + t * L.tierH;
        if (t > 0) {
            const shelfPlank = markNamedPart(makeMesh(`rack_shelf_${t}`, bakeConvexEdgeHighlight(makeRoundedBox(innerW + 0.016 * S, L.shelfThick, L.upperD - 0.03 * S, 0.008 * S, 2, L.smooth)), matWood));
            shelfPlank.position.set(0, shelfTopY - L.shelfThick * 0.5, upperCenterZ + 0.008 * S);
            const shelfTag = makeMesh(`rack_shelf_tag_${t}`, makeRoundedBox(0.16 * S, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
            shelfTag.position.set(0, shelfTopY - L.shelfThick * 0.5, upperCenterZ + L.upperD * 0.5 - 0.005 * S);
            animGroup.add(shelfPlank, shelfTag);
        }

        const railY = shelfTopY + 0.044 * S;
        makeStrutBetween(`rack_guard_rail_${t + 1}`, [-innerW * 0.5, railY, railZ], [innerW * 0.5, railY, railZ], rRail, matBrass, { parent: animGroup, embed: 0.015 * S });
        for (const sx of [-1, 1]) {
            const postX = sx * (innerW * 0.5 - 0.032 * S);
            makeStrutBetween(`rack_rail_post_${t + 1}_${sx > 0 ? 'l' : 'r'}`, [postX, shelfTopY - 0.008 * S, railZ], [postX, railY + 0.006 * S, railZ], 0.007 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
        }

        const spanW = innerW - 0.18 * S;
        for (let b = 0; b < bottlesPerTier; b++) {
            const frac = bottlesPerTier === 1 ? 0.5 : b / (bottlesPerTier - 1);
            const bx = -spanW * 0.5 + frac * spanW + (rand() - 0.5) * 0.018 * S;
            const bz = upperCenterZ + (rand() - 0.5) * 0.036 * S;
            const shape = bottleShapes[(t * 2 + b) % bottleShapes.length];
            const liqMat = liquidMats[(t + b) % liquidMats.length];

            const bottleGrp = makeGroup(`potion_t${t + 1}_b${b + 1}`);
            bottleGrp.position.set(bx, shelfTopY - 0.003 * S, bz);
            bottleGrp.rotation.set((rand() - 0.5) * 0.04, rand() * Math.PI * 2, (rand() - 0.5) * 0.04);

            const liqMesh = makeMesh(`potion_liq_t${t + 1}_b${b + 1}`, shape.liq, liqMat, false);
            const glassMesh = makeMesh(`potion_glass_t${t + 1}_b${b + 1}`, shape.glass, matGlass, false);
            const corkMesh = makeMesh(`potion_cork_t${t + 1}_b${b + 1}`, corkGeo, matCork);
            corkMesh.position.set(0, shape.corkY, 0);
            bottleGrp.add(liqMesh, glassMesh, corkMesh);
            animGroup.add(bottleGrp);
        }

        addSocket(`slot_${t + 1}`, animGroup, [0, shelfTopY, upperCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    flaskRoundGeo.dispose();
    flaskRoundLiqGeo.dispose();
    flaskConeGeo.dispose();
    flaskConeLiqGeo.dispose();
    flaskTallGeo.dispose();
    flaskTallLiqGeo.dispose();
    corkGeo.dispose();

    const crownLower = makeMesh('rack_crown_lower', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.036 * S, 0.032 * S, L.upperD + 0.036 * S, 0.010 * S, 2, L.smooth)), matWood);
    crownLower.position.set(0, L.crownBaseY + 0.016 * S, upperCenterZ + 0.006 * S);
    const crownCap = markNamedPart(makeMesh('rack_crown_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.088 * S, 0.040 * S, L.upperD + 0.080 * S, 0.012 * S, 2, L.smooth)), matDarkWood));
    crownCap.position.set(0, L.crownBaseY + 0.052 * S, upperCenterZ + 0.012 * S);
    animGroup.add(crownLower, crownCap);

    const signW = Math.min(L.rackW * 0.72, 0.78 * S);
    const signH = 0.22 * S;
    const pedPts = [
        [-signW * 0.5, 0],
        [signW * 0.5, 0],
        [signW * 0.46, signH * 0.68],
        [signW * 0.24, signH * 0.94],
        [0, signH],
        [-signW * 0.24, signH * 0.94],
        [-signW * 0.46, signH * 0.68]
    ];
    const pediment = markNamedPart(makeMesh('rack_pediment_sign', makeBeveledExtrude(pedPts, 0.040 * S, 0.008 * S, { cornerRadius: 0.014 * S, bevelSegments: 2 }), matDarkWood));
    pediment.position.set(0, L.crownTopY - 0.008 * S, upperCenterZ + L.upperD * 0.5 - 0.045 * S);
    animGroup.add(pediment);

    const signPlate = makeMesh('rack_sign_plate', bakeConvexEdgeHighlight(makeRoundedBox(signW * 0.80, signH * 0.66, 0.016 * S, 0.005 * S, 1, 2.5)), matBrass);
    signPlate.position.set(0, L.crownTopY + signH * 0.42, upperCenterZ + L.upperD * 0.5 - 0.022 * S);
    animGroup.add(signPlate);
    mountSurfaceDecal('rack_sign_decal', signPlate, matSignDecal, [signW * 0.74, signH * 0.58], { face: '+z', surfaceOffset: 0.0045 });

    const hookX = L.rackW * 0.5;
    const hookY = L.crownBaseY - 0.10 * S;
    const lanternX = hookX + 0.13 * S;
    const lanternZ = upperCenterZ + 0.06 * S;
    makeStrutBetween('rack_lantern_arm', [hookX - 0.015 * S, hookY, lanternZ], [lanternX, hookY + 0.02 * S, lanternZ], 0.010 * S, matIron, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('rack_lantern_brace', [hookX - 0.015 * S, hookY - 0.10 * S, lanternZ], [lanternX - 0.03 * S, hookY + 0.01 * S, lanternZ], 0.008 * S, matIron, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('rack_lantern_chain', [lanternX, hookY + 0.02 * S, lanternZ], [lanternX, hookY - 0.06 * S, lanternZ], 0.006 * S, matBrass, { parent: animGroup });

    const rLantern = 0.056 * S;
    const lanternCapGeo = makeLatheProfile([[0, 0], [rLantern * 1.15, 0], [rLantern * 0.60, 0.045 * S], [0, 0.055 * S]], 8);
    const lanternCoreGeo = makeLatheProfile([[0, 0], [rLantern * 0.52, 0.015 * S], [rLantern * 0.62, 0.055 * S], [rLantern * 0.44, 0.095 * S], [0, 0.105 * S]], 8);
    const lanternGlassGeo = makeLatheProfile([[0, 0], [rLantern * 0.78, 0.012 * S], [rLantern * 0.88, 0.058 * S], [rLantern * 0.74, 0.112 * S], [0, 0.116 * S]], 8);

    const lanternGrp = markNamedPart(makeGroup('rack_side_lantern'));
    lanternGrp.position.set(lanternX, hookY - 0.175 * S, lanternZ);
    const lBase = makeMesh('rack_lantern_base', makeRoundedBox(rLantern * 1.45, 0.018 * S, rLantern * 1.45, 0.006 * S, 1, 2.5), matBrass);
    lBase.position.set(0, 0.006 * S, 0);
    const lCore = makeMesh('rack_lantern_core', lanternCoreGeo, matLiquidAmber, false);
    lCore.position.set(0, 0.012 * S, 0);
    const lGlass = makeMesh('rack_lantern_glass', lanternGlassGeo, matGlass, false);
    lGlass.position.set(0, 0.010 * S, 0);
    const lCap = makeMesh('rack_lantern_cap', lanternCapGeo, matIron);
    lCap.position.set(0, 0.118 * S, 0);
    lanternGrp.add(lBase, lCore, lGlass, lCap);
    animGroup.add(lanternGrp);
    lanternCapGeo.dispose();
    lanternCoreGeo.dispose();
    lanternGlassGeo.dispose();

    const bookX = -L.counterW * 0.34;
    const bookZ = L.counterD * 0.34;
    const book1 = makeMesh('rack_counter_grimoire_bot', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.032 * S, 0.115 * S, 0.006 * S, 1, 2.5)), matLeather);
    book1.position.set(bookX, L.counterTopY + 0.014 * S, bookZ);
    book1.rotation.y = 0.22;
    const book2 = makeMesh('rack_counter_grimoire_top', bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.026 * S, 0.098 * S, 0.005 * S, 1, 2.5)), matDarkWood);
    book2.position.set(bookX + 0.008 * S, L.counterTopY + 0.042 * S, bookZ - 0.004 * S);
    book2.rotation.y = -0.14;
    animGroup.add(book1, book2);

    addSocket('tabletop_center', animGroup, [0, L.counterTopY, L.counterD * 0.26], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.crownTopY, upperCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_drawer_slide', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}