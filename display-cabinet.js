// Asset: display_cabinet | Pack: interior | OpenPoly3D V1.0 Recipe
// Arch: #10 ergonomic_furniture (storage_display_case) | Rig: hinge_mechanism
// Features: Twin outward-swinging glass doors, prismatic lower drawer, tiered glass shelves & curio display

export const meta = {
    id: 'display_cabinet',
    name: 'Curator Glass Display Cabinet',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_display', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['display_cabinet', 'cabinet', 'furniture', 'interior', 'glass', 'vitrine', 'curio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'gallery_ebony', 'ivory_oak'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.12, min: 0.88, max: 1.38, step: 0.10 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasCurioProps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Curator Cabinet', values: { colorway: 'walnut_brass', widthSpan: 1.12, shelfTiers: 3, hasCurioProps: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Oak Vitrine', values: { colorway: 'ivory_oak', widthSpan: 0.88, shelfTiers: 2, hasCurioProps: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Gallery Open', values: { colorway: 'gallery_ebony', widthSpan: 1.36, shelfTiers: 4, hasCurioProps: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Illuminated Night Showcase', values: { colorway: 'walnut_brass', widthSpan: 1.12, shelfTiers: 3, hasCurioProps: true, openAmount: 0.35, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Two-Tier Ivory', values: { colorway: 'ivory_oak', widthSpan: 1.24, shelfTiers: 2, hasCurioProps: true, openAmount: 0.20, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'stylized_treasure_chest', 'golden_ui_trophy', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'gallery_ebony', 'ivory_oak'], 'walnut_brass');
    const widthSpan = clamp(options.widthSpan, 0.88, 1.38, 1.12);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasCurioProps = options.hasCurioProps !== undefined ? Boolean(options.hasCurioProps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasCurioProps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: { wood: '#7A4F2B', woodDark: '#5A371C', velvet: '#2E473E', brass: '#D4A24C', iron: '#363C45', glass: '#B8E4F8', ceramic: '#E8DAC3', gem: '#00E5FF', glow: '#FFBE6B' },
        gallery_ebony: { wood: '#32363E', woodDark: '#23262C', velvet: '#5E2734', brass: '#DFB15B', iron: '#2A2E35', glass: '#C4E8FA', ceramic: '#F2E7D5', gem: '#FF3B6B', glow: '#FFD08A' },
        ivory_oak: { wood: '#D8C29D', woodDark: '#B39870', velvet: '#3B566E', brass: '#C79A4B', iron: '#474F5B', glass: '#CBEBF9', ceramic: '#D67C5E', gem: '#2F6FD6', glow: '#FFF0B8' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;

    const cabW = widthSpan * S;
    const cabD = 0.48 * S;
    const frameW = 0.048 * S;
    const L = strictLayout({
        S, cabW, cabH: 1.88 * S, cabD,
        legH: 0.145 * S, plinthH: 0.050 * S, baseBodyH: 0.330 * S, ledgeH: 0.040 * S,
        vitrineBotY: 0.565 * S, vitrineTopY: 1.775 * S, vitrineH: 1.210 * S,
        crownTier1H: 0.050 * S, crownTier2H: 0.055 * S,
        frameW, innerW: cabW - frameW * 2, innerD: cabD - 0.08 * S,
        drawerW: cabW - 0.13 * S, drawerH: 0.21 * S, drawerD: cabD - 0.10 * S, drawerStroke: 0.26 * S,
        doorW: (cabW - frameW * 2 - 0.012 * S) * 0.5,
        doorH: 1.186 * S, doorT: 0.028 * S, doorStileW: 0.038 * S,
        doorHingeX: cabW * 0.5 - frameW * 0.5, doorHingeZ: cabD * 0.5 - 0.012 * S,
        shelfTiers, hasCurioProps, smoothness: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_cab_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matWoodDark = makeMat('mat_cab_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03 });
    const matVelvet = makeMat('mat_cab_velvet', 'secondary_trim', { color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_cab_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_cab_iron', 'metal_hardware', { color: pal.iron, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82 });
    const matGlass = makeMat('mat_cab_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });
    const matCeramic = makeMat('mat_cab_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.20, metalness: 0.05 });
    const matGem = makeMat('mat_cab_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.12, metalness: 0.15,
        emissive: pal.gem, emissiveIntensity: nightMode ? 0.85 : 0.15,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.15, nightEmissive: pal.gem, nightEmissiveIntensity: 0.85
    });
    const matGlow = makeMat('mat_cab_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18, nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
    });

    const plaqueMat = makeCanvasDecal('mat_cab_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B2115';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#DFB15B';
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F7DF9C';
        ctx.font = `bold ${Math.round(h * 0.36)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('COLLECTION NO. 04', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 96, roughness: 0.34, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        if (matByName.mat_cab_wood) matByName.mat_cab_wood.color.set(p.wood);
        if (matByName.mat_cab_wood_dark) matByName.mat_cab_wood_dark.color.set(p.woodDark);
        if (matByName.mat_cab_velvet) matByName.mat_cab_velvet.color.set(p.velvet);
        if (matByName.mat_cab_brass) matByName.mat_cab_brass.color.set(p.brass);
        if (matByName.mat_cab_ceramic) matByName.mat_cab_ceramic.color.set(p.ceramic);
        if (matByName.mat_cab_gem) {
            matByName.mat_cab_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_cab_gem, p.gem, 0.15);
            setNightEmissive(matByName.mat_cab_gem, p.gem, 0.85);
        }
        if (matByName.mat_cab_glow) {
            matByName.mat_cab_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_cab_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_cab_glow, p.glow, 1.45);
        }
    });

    // ---- 1. Turned Feet & Continuous Lower Plinth ----
    const legGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.020 * S, 0.03 * S],
        [0.029 * S, 0.105 * S], [0.025 * S, 0.130 * S],
        [0.033 * S, L.legH + 0.012 * S], [0, L.legH + 0.012 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.0185 * S, 0], [0.0215 * S, 0.042 * S], [0, 0.042 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.cabW * 0.5 - 0.068 * S);
            const lz = sz * (L.cabD * 0.5 - 0.068 * S);
            const leg = markNamedPart(makeMesh(`cab_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`cab_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const plinthY = L.legH + L.plinthH * 0.5;
    const lowerPlinth = markNamedPart(makeMesh('cab_lower_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, L.plinthH, L.cabD + 0.024 * S, 0.012 * S, 2, L.smoothness)), matWoodDark));
    lowerPlinth.position.set(0, plinthY, 0);
    animGroup.add(lowerPlinth);

    const baseMidY = L.legH + L.plinthH + L.baseBodyH * 0.5;
    const baseCarcass = markNamedPart(makeMesh('cab_base_carcass', makeRecessedPanel(L.cabW, L.baseBodyH, L.cabD, 0.052 * S, L.cabD - 0.068 * S, 0.008 * S, { upAxis: '+z' }), matWood));
    baseCarcass.position.set(0, baseMidY, 0);
    animGroup.add(baseCarcass);

    const ledgeY = L.vitrineBotY - L.ledgeH * 0.5;
    const midLedge = markNamedPart(makeMesh('cab_mid_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.032 * S, L.ledgeH, L.cabD + 0.032 * S, 0.012 * S, 2, L.smoothness)), matWoodDark));
    midLedge.position.set(0, ledgeY, 0);
    animGroup.add(midLedge);

    // ---- 2. Articulated Lower Drawer (Prismatic Slide) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_base_pivot', animGroup, [0, baseMidY, L.cabD * 0.5 - 0.026 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount * 0.65
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * 0.65 * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('cab_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWoodDark));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = markNamedPart(makeMesh('cab_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.018 * S, 0.024 * S, 0.008 * S, 2, L.smoothness)), matWood));
    drawerFront.position.set(0, 0, 0.008 * S);
    drawerOff.add(drawerBox, drawerFront);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * Math.min(L.drawerW * 0.30, 0.28 * S);
        const pullBase = makeMesh(`cab_drawer_pull_plate_${tag}`, makeRoundedBox(0.095 * S, 0.030 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
        pullBase.position.set(px, 0, 0.022 * S);
        const pullBar = makeMesh(`cab_drawer_pull_bar_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.5)), matBrass);
        pullBar.position.set(px, 0, 0.032 * S);
        drawerOff.add(pullBase, pullBar);
    }

    const plaqueFrame = makeMesh('cab_drawer_plaque', makeRoundedBox(0.145 * S, 0.048 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
    mountOnBounds(plaqueFrame, drawerFront, '+z', 0.002 * S, [0, 0, 0], drawerOff);
    mountSurfaceDecal('cab_drawer_plaque_decal', plaqueFrame, plaqueMat, [0.126 * S, 0.036 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: drawerOff });

    // ---- 3. Upper Vitrine Carcass (3-Sided Windowed Cavity + Wainscoted Rear) ----
    const vitrineMidY = L.vitrineBotY + L.vitrineH * 0.5;
    const backWall = markNamedPart(makeMesh('cab_back_wainscot', makeRecessedPanel(L.cabW - 0.02 * S, L.vitrineH, 0.042 * S, 0.058 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }), matWood));
    backWall.rotation.y = Math.PI;
    backWall.position.set(0, vitrineMidY, -L.cabD * 0.5 + 0.021 * S);

    const velvetBacker = makeMesh('cab_interior_velvet_back', makeRoundedBox(L.innerW - 0.012 * S, L.vitrineH - 0.036 * S, 0.012 * S, 0.003 * S, 1, 2.5), matVelvet);
    velvetBacker.position.set(0, vitrineMidY, -L.cabD * 0.5 + 0.048 * S);

    const velvetFloor = makeMesh('cab_interior_velvet_floor', makeRoundedBox(L.innerW - 0.016 * S, 0.010 * S, L.innerD - 0.02 * S, 0.003 * S, 1, 2.5), matVelvet);
    velvetFloor.position.set(0, L.vitrineBotY + 0.005 * S, 0.01 * S);
    animGroup.add(backWall, velvetBacker, velvetFloor);

    // Rear service cable grommet & anti-tip brass wall brackets for BACK 3/4 detail
    const grommetGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.010 * S], [0.014 * S, 0.014 * S], [0, 0.014 * S]], 12);
    const rearGrommet = makeMesh('cab_rear_grommet', grommetGeo, matIron);
    rearGrommet.rotation.x = -Math.PI * 0.5;
    rearGrommet.position.set(0, baseMidY, -L.cabD * 0.5 + 0.004 * S);
    animGroup.add(rearGrommet);
    grommetGeo.dispose();

    for (const sx of [-1, 1]) {
        const bracket = makeMesh(`cab_rear_anchor_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.028 * S, 0.018 * S, 0.004 * S, 1, 2.5), matBrass);
        bracket.position.set(sx * (L.cabW * 0.34), L.vitrineTopY - 0.03 * S, -L.cabD * 0.5 - 0.004 * S);
        animGroup.add(bracket);
    }

    // 4 Corner Vertical Stiles & Side Window Frames
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const pTag = `${sTag}_${sz > 0 ? 'f' : 'b'}`;
            const stile = markNamedPart(makeMesh(`cab_stile_${pTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.vitrineH + 0.012 * S, L.frameW, 0.009 * S, 2, L.smoothness)), matWood));
            stile.position.set(sx * (L.cabW * 0.5 - L.frameW * 0.5), vitrineMidY, sz * (L.cabD * 0.5 - L.frameW * 0.5));
            animGroup.add(stile);
        }
        const sideX = sx * (L.cabW * 0.5 - L.frameW * 0.5);
        const sideSpanZ = L.cabD - L.frameW * 2 + 0.016 * S;
        const sideRailBot = makeMesh(`cab_side_rail_bot_${sTag}`, makeRoundedBox(L.frameW * 0.84, 0.034 * S, sideSpanZ, 0.006 * S, 1, 2.5), matWoodDark);
        sideRailBot.position.set(sideX, L.vitrineBotY + 0.017 * S, 0);
        const sideRailTop = makeMesh(`cab_side_rail_top_${sTag}`, makeRoundedBox(L.frameW * 0.84, 0.034 * S, sideSpanZ, 0.006 * S, 1, 2.5), matWoodDark);
        sideRailTop.position.set(sideX, L.vitrineTopY - 0.017 * S, 0);
        const sideGlass = makeMesh(`cab_side_glass_${sTag}`, makeRoundedBox(0.008 * S, L.vitrineH - 0.064 * S, L.cabD - L.frameW * 2 - 0.006 * S, 0.002 * S, 1, 2.5), matGlass, false);
        sideGlass.position.set(sideX, vitrineMidY, 0);
        animGroup.add(sideRailBot, sideRailTop, sideGlass);
    }

    // ---- 4. Stepped G2 Cornice Crown & Interior Museum LED Strip ----
    const crown1Y = L.vitrineTopY + L.crownTier1H * 0.5;
    const crownTier1 = markNamedPart(makeMesh('cab_crown_tier1', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.030 * S, L.crownTier1H, L.cabD + 0.030 * S, 0.012 * S, 2, L.smoothness)), matWood));
    crownTier1.position.set(0, crown1Y, 0);
    const crown2Y = L.vitrineTopY + L.crownTier1H + L.crownTier2H * 0.5;
    const crownTier2 = markNamedPart(makeMesh('cab_crown_tier2', makeRecessedPanel(L.cabW + 0.072 * S, L.crownTier2H, L.cabD + 0.072 * S, 0.055 * S, 0.016 * S, 0.010 * S, { upAxis: '+y' }), matWoodDark));
    crownTier2.position.set(0, crown2Y, 0);
    animGroup.add(crownTier1, crownTier2);

    const ledHousing = makeMesh('cab_led_rail', makeRoundedBox(L.innerW * 0.78, 0.016 * S, 0.030 * S, 0.004 * S, 1, 2.5), matBrass);
    ledHousing.position.set(0, L.vitrineTopY - 0.008 * S, 0.05 * S);
    const ledStrip = makeMesh('cab_led_diffuser', makeRoundedBox(L.innerW * 0.72, 0.008 * S, 0.018 * S, 0.002 * S, 1, 2.5), matGlow, false);
    ledStrip.position.set(0, L.vitrineTopY - 0.017 * S, 0.05 * S);
    animGroup.add(ledHousing, ledStrip);

    // ---- 5. Adjustable Tempered Glass Shelves & Curated Collectibles ----
    const shelfYs = [];
    const pinGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.022 * S], [0, 0.022 * S]], 8);
    for (let i = 0; i < L.shelfTiers; i++) {
        const t = (i + 1) / (L.shelfTiers + 1);
        const sy = L.vitrineBotY + t * L.vitrineH;
        shelfYs.push(sy);
        const shelf = markNamedPart(makeMesh(`cab_glass_shelf_${i + 1}`, makeRoundedBox(L.innerW - 0.014 * S, 0.012 * S, L.innerD - 0.036 * S, 0.003 * S, 1, 2.6), matGlass, false));
        shelf.position.set(0, sy, 0.01 * S);
        animGroup.add(shelf);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pin = makeMesh(`cab_shelf_pin_${i + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pinGeo, matBrass);
                pin.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                pin.position.set(sx * (L.innerW * 0.5 + 0.004 * S), sy - 0.010 * S, sz * (L.innerD * 0.32));
                animGroup.add(pin);
            }
        }
        addSocket(`slot_${i + 1}`, animGroup, [0, sy + 0.006 * S, 0.01 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    }
    pinGeo.dispose();

    if (L.hasCurioProps) {
        // Bottom deck: Stepped velvet museum riser + glowing prism relic
        const riser = makeMesh('curio_velvet_riser', makeRoundedBox(0.24 * S, 0.044 * S, 0.16 * S, 0.008 * S, 2, 2.4), matVelvet);
        riser.position.set(-L.innerW * 0.22, L.vitrineBotY + 0.028 * S, 0.01 * S);
        const relicGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.052 * S, 0.055 * S], [0.032 * S, 0.125 * S], [0, 0.155 * S]], 6);
        const relic = makeMesh('curio_crystal_relic', relicGeo, matGem);
        relic.position.set(-L.innerW * 0.22, L.vitrineBotY + 0.048 * S, 0.01 * S);
        relic.rotation.y = 0.35;
        animGroup.add(riser, relic);
        relicGeo.dispose();

        // Bottom deck right: Stacked artisan leather books with organic micro-tilt
        for (let b = 0; b < 2; b++) {
            const book = makeMesh(`curio_book_${b + 1}`, makeRoundedBox((0.18 - b * 0.02) * S, 0.032 * S, (0.13 - b * 0.01) * S, 0.005 * S, 1, 2.5), b === 0 ? matWoodDark : matCeramic);
            book.position.set(L.innerW * 0.24, L.vitrineBotY + 0.024 * S + b * 0.030 * S, 0.01 * S);
            book.rotation.y = (rand() - 0.5) * 0.28 + b * 0.18;
            animGroup.add(book);
        }

        // Shelf 1: Glazed ceramic amphora vase + brass pedestal bowl
        const s1Y = shelfYs[0] + 0.004 * S;
        const vaseGeo = makeLatheProfile([
            [0, 0], [0.040 * S, 0], [0.036 * S, 0.020 * S], [0.068 * S, 0.095 * S],
            [0.056 * S, 0.155 * S], [0.028 * S, 0.185 * S], [0.038 * S, 0.215 * S], [0, 0.215 * S]
        ], 14);
        const vase = makeMesh('curio_ceramic_vase', vaseGeo, matCeramic);
        vase.position.set(L.innerW * 0.20, s1Y, 0.01 * S);
        animGroup.add(vase);
        vaseGeo.dispose();

        const bowlGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.018 * S, 0.032 * S], [0.068 * S, 0.072 * S], [0.062 * S, 0.088 * S], [0, 0.060 * S]
        ], 14);
        const bowl = makeMesh('curio_brass_goblet', bowlGeo, matBrass);
        bowl.position.set(-L.innerW * 0.20, s1Y, 0.01 * S);
        animGroup.add(bowl);
        bowlGeo.dispose();

        // Top shelf: Brass celestial globe on turned stand
        const sTopY = shelfYs[shelfYs.length - 1] + 0.004 * S;
        const standGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.014 * S, 0.024 * S], [0.012 * S, 0.065 * S], [0, 0.065 * S]], 12);
        const globeStand = makeMesh('curio_globe_stand', standGeo, matBrass);
        globeStand.position.set(0, sTopY, 0.01 * S);
        const globeSphere = makeMesh('curio_globe_orb', new THREE.SphereGeometry(0.062 * S, 14, 10), matCeramic);
        globeSphere.position.set(0, sTopY + 0.118 * S, 0.01 * S);
        const globeRing = makeMesh('curio_globe_meridian', new THREE.TorusGeometry(0.074 * S, 0.006 * S, 8, 20), matBrass);
        globeRing.position.set(0, sTopY + 0.118 * S, 0.01 * S);
        globeRing.rotation.set(0.35, 0.42, 0.22);
        animGroup.add(globeStand, globeSphere, globeRing);
        standGeo.dispose();
    }

    // ---- 6. Twin Outward-Swinging Hinged Glass Doors (door_l_pivot, door_r_pivot) ----
    const hingeKnuckleGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.048 * S], [0, 0.048 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const openRad = sgn * openAmount * 1.48;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * L.doorHingeX, vitrineMidY, L.doorHingeZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [0, 110] : [-110, 0] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openRad, 0] });

        const centerX = -sgn * L.doorW * 0.5;
        const outerX = -sgn * (L.doorStileW * 0.5);
        const innerX = -sgn * (L.doorW - L.doorStileW * 0.5);
        const railSpanW = L.doorW - L.doorStileW * 2 + 0.010 * S;

        const stileOuter = markNamedPart(makeMesh(`cab_door_${tag}_stile_outer`, bakeConvexEdgeHighlight(makeRoundedBox(L.doorStileW, L.doorH, L.doorT, 0.006 * S, 2, L.smoothness)), matWood));
        stileOuter.position.set(outerX, 0, 0);
        const stileInner = makeMesh(`cab_door_${tag}_stile_inner`, bakeConvexEdgeHighlight(makeRoundedBox(L.doorStileW, L.doorH, L.doorT, 0.006 * S, 2, L.smoothness)), matWood);
        stileInner.position.set(innerX, 0, 0);
        const railTop = makeMesh(`cab_door_${tag}_rail_top`, bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, L.doorStileW, L.doorT, 0.006 * S, 2, L.smoothness)), matWood);
        railTop.position.set(centerX, L.doorH * 0.5 - L.doorStileW * 0.5, 0);
        const railBot = makeMesh(`cab_door_${tag}_rail_bot`, bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, L.doorStileW, L.doorT, 0.006 * S, 2, L.smoothness)), matWood);
        railBot.position.set(centerX, -L.doorH * 0.5 + L.doorStileW * 0.5, 0);

        const doorGlass = markNamedPart(makeMesh(`cab_door_${tag}_glass`, makeRoundedBox(L.doorW - L.doorStileW * 2 + 0.004 * S, L.doorH - L.doorStileW * 2 + 0.004 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlass, false));
        doorGlass.position.set(centerX, 0, 0);

        const handlePlate = makeMesh(`cab_door_${tag}_handle_plate`, makeRoundedBox(0.018 * S, 0.135 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
        handlePlate.position.set(innerX, -0.06 * S, L.doorT * 0.5 + 0.003 * S);
        const handleGrip = makeMesh(`cab_door_${tag}_handle_grip`, bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.105 * S, 0.024 * S, 0.005 * S, 1, 2.5)), matBrass);
        handleGrip.position.set(innerX, -0.06 * S, L.doorT * 0.5 + 0.016 * S);

        for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
            const knuckle = makeMesh(`cab_door_${tag}_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeKnuckleGeo, matBrass);
            knuckle.position.set(0, hy - 0.024 * S, L.doorT * 0.35);
            doorOff.add(knuckle);
        }

        doorOff.add(stileOuter, stileInner, railTop, railBot, doorGlass, handlePlate, handleGrip);
    }
    hingeKnuckleGeo.dispose();

    // ---- 7. Sockets & Analytical Physics Collider ----
    addSocket('tabletop_center', animGroup, [0, L.cabH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.cabH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_cabinet_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}