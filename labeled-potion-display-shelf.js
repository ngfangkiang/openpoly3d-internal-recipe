// Asset: labeled_potion_display_shelf | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (storage_display_case) | Rig: hinge_mechanism
// Stepped apothecary potion shelf with labeled brass plaques, glass flasks, and sliding reserve drawer.

export const meta = {
    id: 'labeled_potion_display_shelf',
    name: 'Labeled Potion Display Shelf',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['display_shelf', 'openable_drawer', 'surface_placement', 'shop_fixture'],
    sceneTags: ['potion', 'shelf', 'apothecary', 'display', 'retail', 'furniture', 'labeled', 'alchemy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apothecary_oak', options: ['apothecary_oak', 'royal_mahogany', 'moonlit_ebony'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.45, step: 0.10 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasTopSignboard: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apothecary Oak Shelf', values: { colorway: 'apothecary_oak', widthSpan: 1.20, shelfTiers: 3, hasTopSignboard: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Counter Rack', values: { colorway: 'apothecary_oak', widthSpan: 0.95, shelfTiers: 2, hasTopSignboard: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Mahogany Apothecary', values: { colorway: 'royal_mahogany', widthSpan: 1.45, shelfTiers: 4, hasTopSignboard: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Moonlit Glowing Elixirs', values: { colorway: 'moonlit_ebony', widthSpan: 1.30, shelfTiers: 3, hasTopSignboard: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Open Reserve Rack', values: { colorway: 'royal_mahogany', widthSpan: 1.15, shelfTiers: 4, hasTopSignboard: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['apothecary_brewing_counter', 'wooden_potion_crate', 'hanging_alchemy_sign', 'brass_mortar_and_pestle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountPivotAtLocal, makeOffsetGroup,
        mountOnBounds, mountSurfaceDecal, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeBeveledExtrude, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apothecary_oak', 'royal_mahogany', 'moonlit_ebony'], 'apothecary_oak');
    const widthSpan = clamp(options.widthSpan, 0.95, 1.45, 1.20);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasTopSignboard = options.hasTopSignboard !== undefined ? Boolean(options.hasTopSignboard) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasTopSignboard, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'ergonomic_furniture',
        sceneTags: meta.sceneTags,
        colorway
    });
    const smooth = clamp(roleProfile && roleProfile.smoothness, 2.2, 2.6, 2.4);

    const PALETTES = {
        apothecary_oak: {
            wood: '#8A5A32', darkWood: '#5E3B1E', brass: '#D4A24C', iron: '#3A414A',
            parchment: '#F4E6C8', ledgerA: '#8E3538', ledgerB: '#2E5B46', sconceGlow: '#FF9E2C'
        },
        royal_mahogany: {
            wood: '#6D2E28', darkWood: '#461C19', brass: '#E2B454', iron: '#2F333B',
            parchment: '#FAF0DA', ledgerA: '#2D4F85', ledgerB: '#6B3E6E', sconceGlow: '#FFB84D'
        },
        moonlit_ebony: {
            wood: '#3A3E4A', darkWood: '#232630', brass: '#C5D0DC', iron: '#1E222A',
            parchment: '#E4ECF4', ledgerA: '#4E377A', ledgerB: '#265E68', sconceGlow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apothecary_oak;

    const tierStep = 0.285 * S;
    const footH = 0.085 * S;
    const plinthH = 0.065 * S;
    const baseBodyH = 0.36 * S;
    const counterThick = 0.048 * S;
    const counterY = footH + plinthH + baseBodyH + counterThick;
    const hutchH = shelfTiers * tierStep + 0.06 * S;
    const crownTier1H = 0.044 * S;
    const crownTier2H = 0.042 * S;
    const crownBotY = counterY + hutchH;
    const crownTopY = crownBotY + crownTier1H + crownTier2H;
    const baseW = widthSpan * S;
    const baseD = 0.44 * S;
    const hutchW = baseW - 0.048 * S;
    const hutchD = 0.34 * S;
    const sideThick = 0.046 * S;
    const backThick = 0.032 * S;
    const innerW = hutchW - sideThick * 2;
    const innerD = hutchD - backThick - 0.016 * S;
    const hutchCenterZ = -(baseD - hutchD) * 0.5;
    const hutchBackZ = hutchCenterZ - hutchD * 0.5;
    const hutchFrontZ = hutchCenterZ + hutchD * 0.5;
    const baseFrontZ = baseD * 0.5;
    const drawerW = baseW - 0.16 * S;
    const drawerH = baseBodyH - 0.095 * S;
    const drawerD = baseD - 0.09 * S;

    const L = strictLayout({
        S, shelfTiers, hasTopSignboard: hasTopSignboard ? 1 : 0,
        tierStep, footH, plinthH, baseBodyH, counterThick, counterY,
        hutchH, crownTier1H, crownTier2H, crownBotY, crownTopY,
        baseW, baseD, hutchW, hutchD, sideThick, backThick, innerW, innerD,
        hutchCenterZ, hutchBackZ, hutchFrontZ, baseFrontZ,
        drawerW, drawerH, drawerD, drawerY: footH + plinthH + baseBodyH * 0.5,
        drawerStroke: 0.26 * S, shelfThick: 0.032 * S
    });

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matDarkWood = makeMat('mat_shelf_dark_wood', 'secondary_trim', { color: pal.darkWood, roughness: 0.68, metalness: 0.03, microKind: 'wood' });
    const matBrass = makeMat('mat_shelf_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_shelf_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82 });
    const matCork = makeMat('mat_potion_cork', 'wood_natural', { color: '#B88A58', roughness: 0.88, metalness: 0.0, microKind: 'cork' });
    const matParchment = makeMat('mat_scroll_parchment', 'cloth_accent', { color: pal.parchment, roughness: 0.84, metalness: 0.0 });
    const matLedgerA = makeMat('mat_ledger_a', 'secondary_trim', { color: pal.ledgerA, roughness: 0.76, metalness: 0.02, microKind: 'leather' });
    const matLedgerB = makeMat('mat_ledger_b', 'secondary_trim', { color: pal.ledgerB, roughness: 0.76, metalness: 0.02, microKind: 'leather' });
    const matGlass = makeMat('mat_potion_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide, transparentLayer: 'outer'
    });
    const matSconceGlow = makeMat('mat_sconce_glow', 'emissive_core', {
        color: pal.sconceGlow, roughness: 0.14, metalness: 0.04,
        emissive: pal.sconceGlow, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.sconceGlow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.sconceGlow, nightEmissiveIntensity: 1.55
    });

    const POTION_SPECS = [
        { key: 'ruby', label: 'HEALING', hex: '#E63946', glow: '#FF4D5E', badge: '#C92A38' },
        { key: 'emerald', label: 'STAMINA', hex: '#2FA866', glow: '#3EE88A', badge: '#21824D' },
        { key: 'cobalt', label: 'MANA', hex: '#2F6FD6', glow: '#4DA3FF', badge: '#1E52A8' },
        { key: 'amber', label: 'SPEED', hex: '#E69122', glow: '#FFB833', badge: '#BD6F11' },
        { key: 'violet', label: 'ELIXIRS', hex: '#9B4DCA', glow: '#C675FF', badge: '#7533A0' },
        { key: 'teal', label: 'ANTIDOTE', hex: '#22A8A8', glow: '#38F0E8', badge: '#177C7C' },
        { key: 'gold', label: 'RARE', hex: '#E2B43C', glow: '#FFE066', badge: '#B3881F' },
        { key: 'magenta', label: 'ARCANE', hex: '#D93B88', glow: '#FF5CAE', badge: '#A62364' }
    ];

    const liquidMats = {};
    for (const sp of POTION_SPECS) {
        liquidMats[sp.key] = makeMat(`mat_liquid_${sp.key}`, 'emissive_core', {
            color: sp.hex, roughness: 0.14, metalness: 0.06,
            emissive: sp.glow, emissiveIntensity: nightMode ? 1.25 : 0.16,
            dayEmissive: sp.glow, dayEmissiveIntensity: 0.16,
            nightEmissive: sp.glow, nightEmissiveIntensity: 1.25
        });
    }

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apothecary_oak;
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_dark_wood) matByName.mat_shelf_dark_wood.color.set(p.darkWood);
        if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.brass);
        if (matByName.mat_shelf_iron) matByName.mat_shelf_iron.color.set(p.iron);
        if (matByName.mat_scroll_parchment) matByName.mat_scroll_parchment.color.set(p.parchment);
        if (matByName.mat_ledger_a) matByName.mat_ledger_a.color.set(p.ledgerA);
        if (matByName.mat_ledger_b) matByName.mat_ledger_b.color.set(p.ledgerB);
        if (matByName.mat_sconce_glow) {
            matByName.mat_sconce_glow.color.set(p.sconceGlow);
            setDayEmissive(matByName.mat_sconce_glow, p.sconceGlow, 0.22);
            setNightEmissive(matByName.mat_sconce_glow, p.sconceGlow, 1.55);
        }
    });

    // 1. Turned Bun Feet & Continuous Stepped Plinth
    const footGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.046 * S, 0.022 * S], [0.052 * S, 0.048 * S],
        [0.036 * S, 0.072 * S], [0.042 * S, L.footH + 0.018 * S], [0, L.footH + 0.018 * S]
    ], 12);
    const footRingGeo = makeLatheProfile([
        [0, 0], [0.045 * S, 0], [0.047 * S, 0.016 * S], [0, 0.016 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.baseW * 0.5 - 0.095 * S);
            const fz = sz * (L.baseD * 0.5 - 0.085 * S);
            const foot = markNamedPart(makeMesh(`shelf_foot_${tag}`, footGeo, matDarkWood));
            foot.position.set(fx, 0, fz);
            const ring = makeMesh(`shelf_foot_collar_${tag}`, footRingGeo, matBrass);
            ring.position.set(fx, L.footH - 0.016 * S, fz);
            animGroup.add(foot, ring);
        }
    }
    footGeo.dispose();
    footRingGeo.dispose();

    const plinth = markNamedPart(makeMesh('shelf_base_plinth', makeRoundedBox(L.baseW + 0.026 * S, L.plinthH, L.baseD + 0.026 * S, 0.012 * S, 2, smooth), matDarkWood));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // 2. Lower Credenza Body with True Recessed Drawer Cavity (+Z) & Rear Wainscoting (-Z)
    const baseCabinet = markNamedPart(makeMesh('shelf_lower_cabinet', makeRecessedPanel(
        L.baseW, L.baseBodyH, L.baseD, 0.075 * S, L.baseD * 0.78, 0.008 * S, { upAxis: '+z' }
    ), matWood));
    baseCabinet.position.set(0, L.footH + L.plinthH + L.baseBodyH * 0.5, 0);
    animGroup.add(baseCabinet);

    const rearBaseWainscot = makeMesh('shelf_lower_rear_panel', makeRecessedPanel(
        L.baseW - 0.09 * S, L.baseBodyH - 0.07 * S, 0.024 * S, 0.032 * S, 0.012 * S, 0.005 * S
    ), matDarkWood);
    rearBaseWainscot.rotation.y = Math.PI;
    rearBaseWainscot.position.set(0, L.footH + L.plinthH + L.baseBodyH * 0.5, -L.baseD * 0.5 - 0.006 * S);
    animGroup.add(rearBaseWainscot);

    for (const sx of [-1, 1]) {
        const bracket = makeMesh(`shelf_base_bracket_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.065 * S, 0.032 * S, 0.006 * S, 1, 2.5)), matBrass);
        bracket.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.plinthH + 0.042 * S, L.baseFrontZ + 0.004 * S);
        animGroup.add(bracket);
    }

    // 3. Sliding Apothecary Reserve Drawer (Prismatic Slide) + Labeled Brass Holder + Spare Contents
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_storage_pivot', animGroup, [0, L.drawerY, L.baseFrontZ - 0.022 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('drawer_storage_box', makeRecessedPanel(
        L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }
    ), matDarkWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh('drawer_storage_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.008 * S, 2, smooth)), matWood);
    drawerFront.position.set(0, 0, 0.012 * S);
    drawerOff.add(drawerBox, drawerFront);

    for (const sx of [-1, 1]) {
        const pull = makeMesh(`drawer_pull_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.026 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matBrass);
        pull.position.set(sx * (L.drawerW * 0.28), 0, 0.032 * S);
        drawerOff.add(pull);
    }

    const drawerPlaqueW = 0.18 * S;
    const drawerPlaqueH = 0.056 * S;
    const drawerPlaque = makeMesh('drawer_label_frame', bakeConvexEdgeHighlight(makeRoundedBox(drawerPlaqueW, drawerPlaqueH, 0.012 * S, 0.004 * S, 1, 2.5)), matBrass);
    mountOnBounds(drawerPlaque, drawerFront, '+z', 0.002 * S, [0, 0, 0], drawerOff);

    const drawerDecalMat = makeCanvasDecal('decal_drawer_reserve', (ctx, w, h) => {
        ctx.fillStyle = '#F7EBD2';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#7A5226';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#331F0E';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESERVE', w * 0.5, h * 0.52, w - 30);
    }, { width: 256, height: 96, roughness: 0.62, transparent: false });
    mountSurfaceDecal('drawer_label_decal', drawerPlaque, drawerDecalMat, [drawerPlaqueW * 0.88, drawerPlaqueH * 0.78], { face: '+z', surfaceOffset: 0.0045, parent: drawerOff });

    // Spare scroll & reserve phial inside drawer cavity
    const scrollGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.22 * S], [0, 0.22 * S]], 10);
    const reserveScroll = makeMesh('drawer_reserve_scroll', scrollGeo, matParchment);
    reserveScroll.rotation.z = Math.PI * 0.5;
    reserveScroll.position.set(-0.08 * S, -L.drawerH * 0.22, -L.drawerD * 0.42);
    drawerOff.add(reserveScroll);
    scrollGeo.dispose();

    const reservePhialGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.032 * S, 0.035 * S], [0.024 * S, 0.07 * S], [0.014 * S, 0.095 * S], [0, 0.095 * S]
    ], 10);
    const reservePhial = makeMesh('drawer_reserve_phial', reservePhialGeo, liquidMats.cobalt);
    reservePhial.rotation.z = Math.PI * 0.48;
    reservePhial.rotation.y = 0.25;
    reservePhial.position.set(0.16 * S, -L.drawerH * 0.20, -L.drawerD * 0.48);
    drawerOff.add(reservePhial);
    reservePhialGeo.dispose();

    // 4. Stepped Counter Ledge
    const counterMesh = markNamedPart(makeMesh('shelf_counter_ledge', bakeConvexEdgeHighlight(makeRoundedBox(
        L.baseW + 0.044 * S, L.counterThick, L.baseD + 0.032 * S, 0.014 * S, 2, smooth
    )), matDarkWood));
    counterMesh.position.set(0, L.counterY - L.counterThick * 0.5, 0.008 * S);
    animGroup.add(counterMesh);

    // 5. Upper Display Hutch Side Uprights, Recessed Back Panel & Rear Details
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const upright = markNamedPart(makeMesh(`shelf_upright_${tag}`, makeRoundedBox(
            L.sideThick, L.hutchH, L.hutchD, 0.010 * S, 2, smooth
        ), matWood));
        upright.position.set(sx * (L.hutchW * 0.5 - L.sideThick * 0.5), L.counterY + L.hutchH * 0.5, L.hutchCenterZ);
        animGroup.add(upright);

        const pilaster = makeMesh(`shelf_pilaster_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(
            0.024 * S, L.hutchH - 0.04 * S, 0.020 * S, 0.005 * S, 1, 2.5
        )), matDarkWood);
        pilaster.position.set(sx * (L.hutchW * 0.5 - L.sideThick * 0.5), L.counterY + L.hutchH * 0.5, L.hutchFrontZ + 0.006 * S);
        animGroup.add(pilaster);
    }

    const backBoard = markNamedPart(makeMesh('shelf_hutch_backboard', makeRecessedPanel(
        L.innerW + 0.012 * S, L.hutchH - 0.012 * S, L.backThick, 0.055 * S, 0.014 * S, 0.006 * S
    ), matDarkWood));
    backBoard.rotation.y = Math.PI;
    backBoard.position.set(0, L.counterY + L.hutchH * 0.5, L.hutchBackZ + L.backThick * 0.5);
    animGroup.add(backBoard);

    // Rear vertical batten & brass mounting cleats so back_34 is cleanly detailed
    const rearBatten = makeMesh('shelf_rear_batten', makeRoundedBox(0.055 * S, L.hutchH - 0.08 * S, 0.016 * S, 0.004 * S, 1, 2.5), matWood);
    rearBatten.position.set(0, L.counterY + L.hutchH * 0.5, L.hutchBackZ - 0.006 * S);
    animGroup.add(rearBatten);

    for (const sx of [-1, 1]) {
        const cleat = makeMesh(`shelf_rear_cleat_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.075 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.5), matIron);
        cleat.position.set(sx * (L.hutchW * 0.34), L.crownBotY - 0.08 * S, L.hutchBackZ - 0.006 * S);
        animGroup.add(cleat);
    }

    // 6. Reusable Sculpted Potion Bottle Geometries (4 Distinct Silhouettes, Closed Watertight)
    const bottleGeos = [
        // 0: Round Alchemist Flask
        makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.048 * S, 0.028 * S], [0.050 * S, 0.068 * S],
            [0.030 * S, 0.105 * S], [0.018 * S, 0.125 * S], [0.018 * S, 0.155 * S],
            [0.024 * S, 0.164 * S], [0.020 * S, 0.172 * S], [0, 0.172 * S]
        ], 12),
        // 1: Conical Erlenmeyer Vial
        makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.052 * S, 0.018 * S], [0.036 * S, 0.075 * S],
            [0.018 * S, 0.128 * S], [0.017 * S, 0.162 * S], [0.023 * S, 0.172 * S],
            [0.019 * S, 0.180 * S], [0, 0.180 * S]
        ], 12),
        // 2: Tall Tapered Elixir Amphora
        makeLatheProfile([
            [0, 0], [0.030 * S, 0], [0.040 * S, 0.038 * S], [0.042 * S, 0.112 * S],
            [0.022 * S, 0.145 * S], [0.016 * S, 0.175 * S], [0.022 * S, 0.184 * S],
            [0.018 * S, 0.192 * S], [0, 0.192 * S]
        ], 12),
        // 3: Squat Wide Tonic Decanter
        makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.054 * S, 0.025 * S], [0.054 * S, 0.088 * S],
            [0.038 * S, 0.110 * S], [0.020 * S, 0.125 * S], [0.020 * S, 0.148 * S],
            [0.026 * S, 0.156 * S], [0.022 * S, 0.164 * S], [0, 0.164 * S]
        ], 12)
    ];

    const liquidGeos = [
        makeLatheProfile([[0, 0.008 * S], [0.024 * S, 0.008 * S], [0.042 * S, 0.030 * S], [0.043 * S, 0.068 * S], [0.034 * S, 0.092 * S], [0, 0.092 * S]], 10),
        makeLatheProfile([[0, 0.008 * S], [0.042 * S, 0.008 * S], [0.044 * S, 0.020 * S], [0.031 * S, 0.072 * S], [0.022 * S, 0.098 * S], [0, 0.098 * S]], 10),
        makeLatheProfile([[0, 0.008 * S], [0.025 * S, 0.008 * S], [0.034 * S, 0.040 * S], [0.035 * S, 0.106 * S], [0.024 * S, 0.124 * S], [0, 0.124 * S]], 10),
        makeLatheProfile([[0, 0.008 * S], [0.036 * S, 0.008 * S], [0.046 * S, 0.026 * S], [0.046 * S, 0.084 * S], [0.034 * S, 0.098 * S], [0, 0.098 * S]], 10)
    ];

    const corkHeights = [0.168 * S, 0.176 * S, 0.188 * S, 0.160 * S];
    const corkGeo = makeLatheProfile([
        [0, 0], [0.013 * S, 0], [0.016 * S, 0.016 * S], [0.020 * S, 0.036 * S], [0, 0.036 * S]
    ], 8);

    // 7. Shelf Tiers + Brass Retaining Rails + Labeled Category Plaques + Potion Bottles
    const bottlesPerTier = widthSpan >= 1.30 ? 5 : (widthSpan <= 1.00 ? 3 : 4);
    const shelfCenterZ = L.hutchBackZ + L.backThick + L.innerD * 0.5 + 0.004 * S;

    for (let t = 0; t < L.shelfTiers; t++) {
        const tierBaseY = L.counterY + t * L.tierStep;
        const isCounterTier = t === 0;
        const surfaceY = isCounterTier ? L.counterY : tierBaseY;

        let plaqueHost = counterMesh;
        if (!isCounterTier) {
            const plank = markNamedPart(makeMesh(`shelf_tier_${t + 1}`, makeRoundedBox(
                L.innerW - 0.004 * S, L.shelfThick, L.innerD, 0.007 * S, 2, smooth
            ), matWood));
            plank.position.set(0, tierBaseY - L.shelfThick * 0.5, shelfCenterZ);
            animGroup.add(plank);
            plaqueHost = plank;
        }

        // Brass retaining guard rail across each shelf front
        const railY = surfaceY + 0.038 * S;
        const railZ = L.hutchFrontZ - 0.022 * S;
        const railHalfX = L.innerW * 0.5 - 0.015 * S;
        makeStrutBetween(`shelf_rail_${t + 1}`, [-railHalfX, railY, railZ], [railHalfX, railY, railZ], 0.006 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
        for (const sx of [-1, 1]) {
            makeStrutBetween(`shelf_rail_post_${t + 1}_${sx > 0 ? 'l' : 'r'}`, [sx * (railHalfX - 0.012 * S), surfaceY - 0.006 * S, railZ], [sx * (railHalfX - 0.012 * S), railY + 0.006 * S, railZ], 0.007 * S, matBrass, { parent: animGroup, embed: 0.004 * S });
        }

        // 2 Labeled Brass Category Plaques per Tier (Left & Right Bays)
        const specLeft = POTION_SPECS[(t * 2) % POTION_SPECS.length];
        const specRight = POTION_SPECS[(t * 2 + 1) % POTION_SPECS.length];
        const tierSpecs = [specLeft, specRight];
        const plaqueW = Math.min(0.24 * S, L.innerW * 0.34);
        const plaqueH = isCounterTier ? 0.040 * S : 0.034 * S;

        for (let b = 0; b < 2; b++) {
            const sp = tierSpecs[b];
            const px = (b === 0 ? -1 : 1) * (L.innerW * 0.25);
            const pFrame = makeMesh(`shelf_plaque_t${t + 1}_${b === 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(
                plaqueW, plaqueH, 0.012 * S, 0.004 * S, 1, 2.5
            )), matBrass);
            mountOnBounds(pFrame, plaqueHost, '+z', 0.002 * S, [px, 0, 0], animGroup);

            const labelMat = makeCanvasDecal(`decal_tier_${t + 1}_${sp.key}`, (ctx, w, h) => {
                ctx.fillStyle = '#FAF0D7';
                ctx.fillRect(0, 0, w, h);
                ctx.strokeStyle = '#7A5226';
                ctx.lineWidth = 5;
                ctx.strokeRect(6, 6, w - 12, h - 12);
                ctx.fillStyle = sp.badge;
                ctx.beginPath();
                ctx.arc(34, h * 0.5, 14, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#2B190B';
                ctx.font = 'bold 30px Georgia, serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(sp.label, w * 0.56, h * 0.52, w - 76);
            }, { width: 256, height: 72, roughness: 0.60, transparent: false });

            mountSurfaceDecal(`decal_mesh_t${t + 1}_${b === 0 ? 'l' : 'r'}`, pFrame, labelMat, [plaqueW * 0.90, plaqueH * 0.78], {
                face: '+z', surfaceOffset: 0.0045, parent: animGroup
            });
        }

        // Populate Sculpted Glass Potion Bottles on This Tier
        const usableSpan = L.innerW - 0.16 * S;
        for (let i = 0; i < bottlesPerTier; i++) {
            const frac = bottlesPerTier > 1 ? (i / (bottlesPerTier - 1)) - 0.5 : 0;
            const bx = frac * usableSpan + (rand() - 0.5) * 0.018 * S;
            const bz = shelfCenterZ + (rand() - 0.5) * 0.045 * S;
            const shapeIdx = (t + i) % bottleGeos.length;
            const sp = i < Math.ceil(bottlesPerTier / 2) ? specLeft : specRight;
            const bScale = 0.88 + ((t * 3 + i * 5) % 4) * 0.07;

            const bottleGrp = K.makeGroup(`potion_t${t + 1}_${i + 1}`);
            bottleGrp.position.set(bx, surfaceY - 0.002 * S, bz);
            bottleGrp.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.45, (rand() - 0.5) * 0.04);

            const liqMesh = makeMesh(`potion_liq_t${t + 1}_${i + 1}`, liquidGeos[shapeIdx], liquidMats[sp.key], false);
            liqMesh.scale.set(bScale, bScale, bScale);
            const glassMesh = makeMesh(`potion_glass_t${t + 1}_${i + 1}`, bottleGeos[shapeIdx], matGlass, false);
            glassMesh.scale.set(bScale, bScale, bScale);
            const corkMesh = makeMesh(`potion_cork_t${t + 1}_${i + 1}`, corkGeo, matCork);
            corkMesh.position.set(0, corkHeights[shapeIdx] * bScale - 0.008 * S, 0);
            corkMesh.scale.set(bScale, bScale, bScale);

            bottleGrp.add(liqMesh, glassMesh, corkMesh);
            animGroup.add(bottleGrp);
        }

        if (t < 3) {
            addSocket(`slot_${t + 1}`, animGroup, [0, surfaceY, shelfCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
        }
    }

    for (const g of bottleGeos) g.dispose();
    for (const g of liquidGeos) g.dispose();
    corkGeo.dispose();

    // 8. Stepped Crown Cornice (Non-Overlapping Tiers) + Corner Brass Finials
    const crownTier1 = makeMesh('shelf_crown_tier1', makeRoundedBox(
        L.hutchW + 0.036 * S, L.crownTier1H, L.hutchD + 0.036 * S, 0.009 * S, 2, smooth
    ), matWood);
    crownTier1.position.set(0, L.crownBotY + L.crownTier1H * 0.5, L.hutchCenterZ);

    const crownTier2 = markNamedPart(makeMesh('shelf_crown_cap', bakeConvexEdgeHighlight(makeRoundedBox(
        L.hutchW + 0.084 * S, L.crownTier2H, L.hutchD + 0.084 * S, 0.012 * S, 2, smooth
    )), matDarkWood));
    crownTier2.position.set(0, L.crownBotY + L.crownTier1H + L.crownTier2H * 0.5, L.hutchCenterZ);
    animGroup.add(crownTier1, crownTier2);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.014 * S], [0.014 * S, 0.028 * S],
        [0.024 * S, 0.052 * S], [0.012 * S, 0.078 * S], [0, 0.092 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`shelf_crown_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sx * (L.hutchW * 0.5 - 0.015 * S), L.crownTopY - 0.006 * S, L.hutchFrontZ + 0.012 * S);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    // 9. Optional Arched Top Shop Signboard & Brass Sconces (Structure Toggle)
    if (hasTopSignboard) {
        const signW = Math.min(L.hutchW * 0.72, 0.82 * S);
        const signH = 0.175 * S;
        const signArchPts = [
            [-signW * 0.5, 0], [signW * 0.5, 0],
            [signW * 0.5, signH * 0.62], [signW * 0.32, signH * 0.94],
            [0, signH], [-signW * 0.32, signH * 0.94], [-signW * 0.5, signH * 0.62]
        ];
        const signBack = markNamedPart(makeMesh('shelf_top_signboard', makeBeveledExtrude(signArchPts, 0.036 * S, 0.008 * S, { cornerRadius: 0.016 * S }), matDarkWood));
        signBack.position.set(0, L.crownTopY - 0.008 * S, L.hutchCenterZ + 0.02 * S);
        animGroup.add(signBack);

        const signPlate = makeMesh('shelf_sign_faceplate', bakeConvexEdgeHighlight(makeRoundedBox(signW * 0.84, signH * 0.60, 0.012 * S, 0.005 * S, 1, 2.5)), matBrass);
        signPlate.position.set(0, L.crownTopY + signH * 0.42, L.hutchCenterZ + 0.042 * S);
        animGroup.add(signPlate);

        const signDecalMat = makeCanvasDecal('decal_top_signboard', (ctx, w, h) => {
            ctx.fillStyle = '#2B1B10';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#E2B454';
            ctx.lineWidth = 8;
            ctx.strokeRect(10, 10, w - 20, h - 20);
            ctx.fillStyle = '#FFF2CF';
            ctx.font = 'bold 46px Georgia, serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('POTIONS & ELIXIRS', w * 0.5, h * 0.52, w - 48);
        }, { width: 512, height: 144, roughness: 0.55, transparent: false });
        mountSurfaceDecal('top_signboard_decal', signPlate, signDecalMat, [signW * 0.78, signH * 0.50], {
            face: '+z', surfaceOffset: 0.0045, parent: animGroup
        });

        // Twin Warm Brass Sconces flanking the signboard
        const bulbGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
        const capGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.020 * S, 0.024 * S], [0, 0.028 * S]], 10);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const sxPos = sx * (L.hutchW * 0.5 - 0.02 * S);
            const syPos = L.crownBotY - 0.045 * S;
            makeStrutBetween(`sconce_arm_${tag}`, [sxPos, syPos, L.hutchFrontZ], [sxPos + sx * 0.025 * S, syPos + 0.015 * S, L.hutchFrontZ + 0.075 * S], 0.008 * S, matBrass, { parent: animGroup, embed: 0.010 * S });
            const cap = makeMesh(`sconce_cap_${tag}`, capGeo, matBrass);
            cap.position.set(sxPos + sx * 0.025 * S, syPos + 0.018 * S, L.hutchFrontZ + 0.075 * S);
            const bulb = makeMesh(`sconce_bulb_${tag}`, bulbGeo, matSconceGlow, false);
            bulb.position.set(sxPos + sx * 0.025 * S, syPos - 0.006 * S, L.hutchFrontZ + 0.075 * S);
            animGroup.add(cap, bulb);
        }
        bulbGeo.dispose();
        capGeo.dispose();
    }

    // 10. Asymmetric Top-Down & Counter Hero Accents (Apothecary Ledgers + Brass Mortar)
    const ledger1 = makeMesh('shelf_top_ledger_a', makeRoundedBox(0.18 * S, 0.034 * S, 0.14 * S, 0.005 * S, 1, 2.5), matLedgerA);
    ledger1.position.set(-L.hutchW * 0.34, L.crownTopY + 0.015 * S, L.hutchCenterZ - 0.02 * S);
    ledger1.rotation.y = 0.18;
    const ledger2 = makeMesh('shelf_top_ledger_b', makeRoundedBox(0.16 * S, 0.028 * S, 0.125 * S, 0.005 * S, 1, 2.5), matLedgerB);
    ledger2.position.set(-L.hutchW * 0.33, L.crownTopY + 0.045 * S, L.hutchCenterZ - 0.015 * S);
    ledger2.rotation.y = -0.14;
    animGroup.add(ledger1, ledger2);

    const mortarGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.048 * S, 0.022 * S], [0.056 * S, 0.068 * S],
        [0.046 * S, 0.074 * S], [0.034 * S, 0.028 * S], [0, 0.026 * S]
    ], 12);
    const mortar = makeMesh('shelf_top_mortar', mortarGeo, matBrass);
    mortar.position.set(L.hutchW * 0.34, L.crownTopY - 0.002 * S, L.hutchCenterZ + 0.01 * S);
    const pestleGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.009 * S, 0.065 * S], [0.015 * S, 0.115 * S], [0, 0.120 * S]], 8);
    const pestle = makeMesh('shelf_top_pestle', pestleGeo, matDarkWood);
    pestle.position.set(L.hutchW * 0.34 + 0.012 * S, L.crownTopY + 0.022 * S, L.hutchCenterZ + 0.01 * S);
    pestle.rotation.z = -0.38;
    animGroup.add(mortar, pestle);
    mortarGeo.dispose();
    pestleGeo.dispose();

    // 11. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.counterY, L.baseFrontZ - 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.crownTopY, L.hutchCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_potion_shelf_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}