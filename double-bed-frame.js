// Asset: double_bed_frame | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'double_bed_frame',
    name: 'Double Bed Frame',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sleeping_surface', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bed', 'bed_frame', 'double_bed', 'bedroom', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'midnight_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.35, max: 1.80, step: 0.15 },
        frameStyle: { type: 'select', group: 'structure', default: 'artisan_sconce', options: ['artisan_sconce', 'classic_paneled', 'minimal_platform'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Artisan Frame', values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 1.50, frameStyle: 'artisan_sconce', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Platform', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 1.35, frameStyle: 'minimal_platform', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'King Ash Open Drawers', values: { colorway: 'midnight_ash', accentColor: '', widthSpan: 1.80, frameStyle: 'artisan_sconce', openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Warm Reading Glow', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', widthSpan: 1.65, frameStyle: 'artisan_sconce', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Paneled Oak', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', widthSpan: 1.50, frameStyle: 'classic_paneled', openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bedside_nightstand', 'wooden_wardrobe', 'bedroom_vanity_desk', 'fabric_accent_armchair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeCanvasDecal, mountSurfaceDecal, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'midnight_ash'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.35, 1.80, 1.50);
    const frameStyle = pick(options.frameStyle, ['artisan_sconce', 'classic_paneled', 'minimal_platform'], 'artisan_sconce');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, frameStyle, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: { wood: '#7D512D', woodDark: '#5A381D', fabric: '#E8DEC8', brass: '#D4A24C', iron: '#343A44', glow: '#FF9E2C' },
        nordic_oak: { wood: '#C9A472', woodDark: '#9A7648', fabric: '#DCE4EC', brass: '#B8C4D0', iron: '#49515E', glow: '#FFE599' },
        midnight_ash: { wood: '#434A54', woodDark: '#2C313A', fabric: '#C8B8A6', brass: '#D4A24C', iron: '#20242B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasHighFootboard = frameStyle !== 'minimal_platform';
    const hasReadingSconces = frameStyle === 'artisan_sconce';
    const hasBolsters = frameStyle !== 'minimal_platform';

    const L = strictLayout({
        S,
        bedW: widthSpan * S,
        bedL: 2.04 * S,
        postW: 0.088 * S,
        railBotY: 0.12 * S,
        railH: 0.28 * S,
        railTopY: 0.40 * S,
        railThick: 0.056 * S,
        headboardH: (frameStyle === 'minimal_platform' ? 0.98 : 1.18) * S,
        footboardH: (hasHighFootboard ? 0.66 : 0.42) * S,
        slatTopY: 0.365 * S,
        slatThick: 0.024 * S,
        slatCount: 11,
        drawerH: 0.19 * S,
        drawerD: 0.62 * S,
        drawerStroke: 0.36 * S,
        stileW: 0.072 * S,
        smooth: roleProfile.smoothness || 2.4
    });

    const halfW = L.bedW * 0.5;
    const halfL = L.bedL * 0.5;
    const postX = halfW - L.postW * 0.5;
    const headZ = -halfL + L.postW * 0.5;
    const footZ = halfL - L.postW * 0.5;
    const innerSpanW = L.bedW - L.postW * 2;
    const innerSpanL = L.bedL - L.postW * 2;
    const railMidY = L.railBotY + L.railH * 0.5;
    const drawerW = (innerSpanW - L.stileW - 0.04 * S) * 0.5;
    const drawerCenterY = L.railBotY + 0.025 * S + L.drawerH * 0.5;
    const drawerOffsetX = L.stileW * 0.5 + drawerW * 0.5 + 0.01 * S;

    const matWood = makeMat('mat_bed_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_bed_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matFabric = makeMat('mat_bed_fabric', 'cloth_accent', { color: pal.fabric, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_bed_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_bed_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matGlow = makeMat('mat_bed_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_bed_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2816';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5BE73';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5DCA0';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARTISAN', w * 0.5, h * 0.38, w - 48);
        ctx.font = '600 22px sans-serif';
        ctx.fillText('EST. 1984', w * 0.5, h * 0.68, w - 48);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bed_wood) matByName.mat_bed_wood.color.set(p.wood);
        if (matByName.mat_bed_wood_dark) matByName.mat_bed_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bed_fabric) matByName.mat_bed_fabric.color.set(p.fabric);
        if (matByName.mat_bed_brass) matByName.mat_bed_brass.color.set(p.brass);
        if (matByName.mat_bed_iron) matByName.mat_bed_iron.color.set(p.iron);
        if (matByName.mat_bed_glow) {
            matByName.mat_bed_glow.color.set(g);
            setDayEmissive(matByName.mat_bed_glow, g, 0.22);
            setNightEmissive(matByName.mat_bed_glow, g, 1.55);
        }
    });

    // Corner Posts, Brass Ferrules & Turned Finials
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.030 * S, 0], [0.036 * S, 0.08 * S], [0.034 * S, 0.088 * S], [0, 0.088 * S]
    ], 12);
    const finialGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.018 * S], [0.026 * S, 0.034 * S],
        [0.042 * S, 0.068 * S], [0.034 * S, 0.098 * S], [0.014 * S, 0.114 * S], [0, 0.118 * S]
    ], 12);
    const footLegGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.036 * S, 0.11 * S], [0.042 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);

    const headPostShaftH = L.headboardH - 0.11 * S;
    const footPostShaftH = L.footboardH - 0.11 * S;
    const headPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, headPostShaftH, L.postW, 0.016 * S, 2, L.smooth));
    const footPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, footPostShaftH, L.postW, 0.016 * S, 2, L.smooth));
    const flatCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.012 * S, 0.024 * S, L.postW + 0.012 * S, 0.008 * S, 2, 2.5));

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * postX;

        const hLeg = makeMesh(`bed_head_leg_${tag}`, footLegGeo, matWoodDark);
        hLeg.position.set(px, 0, headZ);
        const hFer = makeMesh(`bed_head_ferrule_${tag}`, ferruleGeo, matBrass);
        hFer.position.set(px, 0, headZ);
        const hPost = markNamedPart(makeMesh(`bed_head_post_${tag}`, headPostGeo, matWood));
        hPost.position.set(px, 0.11 * S + headPostShaftH * 0.5, headZ);
        const hFinial = makeMesh(`bed_head_finial_${tag}`, hasHighFootboard ? finialGeo : flatCapGeo, hasHighFootboard ? matWoodDark : matBrass);
        hFinial.position.set(px, L.headboardH + (hasHighFootboard ? -0.004 * S : 0.008 * S), headZ);
        animGroup.add(hLeg, hFer, hPost, hFinial);

        const fLeg = makeMesh(`bed_foot_leg_${tag}`, footLegGeo, matWoodDark);
        fLeg.position.set(px, 0, footZ);
        const fFer = makeMesh(`bed_foot_ferrule_${tag}`, ferruleGeo, matBrass);
        fFer.position.set(px, 0, footZ);
        const fPost = markNamedPart(makeMesh(`bed_foot_post_${tag}`, footPostGeo, matWood));
        fPost.position.set(px, 0.11 * S + footPostShaftH * 0.5, footZ);
        const fCap = makeMesh(`bed_foot_cap_${tag}`, hasHighFootboard ? finialGeo : flatCapGeo, hasHighFootboard ? matWoodDark : matBrass);
        fCap.position.set(px, L.footboardH + (hasHighFootboard ? -0.004 * S : 0.008 * S), footZ);
        animGroup.add(fLeg, fFer, fPost, fCap);
    }
    ferruleGeo.dispose(); finialGeo.dispose(); footLegGeo.dispose();
    headPostGeo.dispose(); footPostGeo.dispose(); flatCapGeo.dispose();

    // Headboard Assembly (Front Recessed Panel + Rear Detailed Paneling + Crown Rail)
    const hbPanelH = L.headboardH - L.railTopY - 0.05 * S;
    const hbPanelY = L.railTopY + hbPanelH * 0.5;
    const hbLowerRail = makeMesh('bed_head_lower_rail', makeRoundedBox(innerSpanW + 0.02 * S, L.railH, L.railThick, 0.012 * S, 2, L.smooth), matWood);
    hbLowerRail.position.set(0, railMidY, headZ);
    const hbCrown = markNamedPart(makeMesh('bed_head_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.05 * S, 0.068 * S, L.postW + 0.036 * S, 0.018 * S, 2, L.smooth)), matWoodDark));
    hbCrown.position.set(0, L.headboardH - 0.024 * S, headZ);

    const hbFrontPanel = markNamedPart(makeMesh('bed_head_front_panel', makeRecessedPanel(innerSpanW + 0.016 * S, hbPanelH, 0.038 * S, 0.065 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }), matWood));
    hbFrontPanel.position.set(0, hbPanelY, headZ + 0.016 * S);

    const hbRearPanel = markNamedPart(makeMesh('bed_head_rear_panel', makeRecessedPanel(innerSpanW + 0.016 * S, hbPanelH, 0.034 * S, 0.060 * S, 0.018 * S, 0.007 * S, { upAxis: '-z' }), matWoodDark));
    hbRearPanel.position.set(0, hbPanelY, headZ - 0.018 * S);
    animGroup.add(hbLowerRail, hbCrown, hbFrontPanel, hbRearPanel);

    // Rear Headboard Vertical Battens & Wall Bumper Pads (Back 3/4 Detail)
    for (const sx of [-1, 0, 1]) {
        const bx = sx * (innerSpanW * 0.28);
        const batten = makeMesh(`bed_head_rear_batten_${sx + 1}`, makeRoundedBox(0.044 * S, hbPanelH - 0.04 * S, 0.018 * S, 0.005 * S, 1, 2.5), matWood);
        batten.position.set(bx, hbPanelY, headZ - 0.038 * S);
        animGroup.add(batten);
    }
    for (const sx of [-1, 1]) {
        const bumper = makeMesh(`bed_rear_bumper_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.038 * S, 0.055 * S, 0.018 * S, 0.006 * S, 1, 2.4), matIron);
        bumper.position.set(sx * postX, L.headboardH * 0.72, headZ - L.postW * 0.5 - 0.006 * S);
        animGroup.add(bumper);
    }

    // Headboard Upholstery Bolsters or Minimal Slats
    if (hasBolsters) {
        const bolsterW = (innerSpanW - 0.18 * S) * 0.5;
        const bolsterH = hbPanelH - 0.14 * S;
        const bolsterGeo = makeRoundedBox(bolsterW, bolsterH, 0.052 * S, 0.022 * S, 3, 2.2);
        for (const sx of [-1, 1]) {
            const pad = markNamedPart(makeMesh(`bed_head_bolster_${sx > 0 ? 'l' : 'r'}`, bolsterGeo, matFabric));
            pad.position.set(sx * (bolsterW * 0.5 + 0.024 * S), hbPanelY, headZ + 0.038 * S);
            animGroup.add(pad);
        }
        bolsterGeo.dispose();
    } else {
        const hBarGeo = makeRoundedBox(innerSpanW - 0.06 * S, 0.042 * S, 0.024 * S, 0.008 * S, 2, 2.5);
        for (let i = 0; i < 3; i++) {
            const bar = makeMesh(`bed_head_slat_${i}`, hBarGeo, matWoodDark);
            bar.position.set(0, L.railTopY + 0.14 * S + i * 0.15 * S, headZ + 0.024 * S);
            animGroup.add(bar);
        }
        hBarGeo.dispose();
    }

    // Side Rails, Decorative Trim Moldings & Inner Slat Cleats
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, L.railH, innerSpanL + 0.024 * S, 0.012 * S, 2, L.smooth));
    const sideTrimGeo = makeRoundedBox(0.016 * S, 0.032 * S, innerSpanL - 0.04 * S, 0.006 * S, 1, 2.5);
    const cleatGeo = makeRoundedBox(0.036 * S, 0.038 * S, innerSpanL - 0.02 * S, 0.006 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rx = sx * (halfW - L.railThick * 0.5 - 0.012 * S);
        const rail = markNamedPart(makeMesh(`bed_side_rail_${tag}`, sideRailGeo, matWood));
        rail.position.set(rx, railMidY, 0);
        const trim = makeMesh(`bed_side_trim_${tag}`, sideTrimGeo, matWoodDark);
        trim.position.set(rx + sx * (L.railThick * 0.5 + 0.006 * S), L.railTopY - 0.038 * S, 0);
        const cleat = makeMesh(`bed_side_cleat_${tag}`, cleatGeo, matWoodDark);
        cleat.position.set(rx - sx * (L.railThick * 0.5 + 0.014 * S), L.slatTopY - L.slatThick - 0.016 * S, 0);
        animGroup.add(rail, trim, cleat);
    }
    sideRailGeo.dispose(); sideTrimGeo.dispose(); cleatGeo.dispose();

    // Footboard Frame (Lower Stretcher, Upper Apron Rail, Center Stile & Optional High Footboard)
    const footLowerStretcher = makeMesh('bed_foot_lower_stretcher', makeRoundedBox(innerSpanW + 0.024 * S, 0.036 * S, 0.052 * S, 0.008 * S, 1, 2.5), matWoodDark);
    footLowerStretcher.position.set(0, L.railBotY + 0.012 * S, footZ);
    const footUpperRail = markNamedPart(makeMesh('bed_foot_upper_rail', bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW + 0.024 * S, 0.056 * S, L.railThick, 0.012 * S, 2, L.smooth)), matWood));
    footUpperRail.position.set(0, L.railTopY - 0.024 * S, footZ);
    const footCenterStile = makeMesh('bed_foot_center_stile', makeRoundedBox(L.stileW, L.railH, 0.052 * S, 0.008 * S, 2, 2.5), matWoodDark);
    footCenterStile.position.set(0, railMidY, footZ);
    animGroup.add(footLowerStretcher, footUpperRail, footCenterStile);

    // Brass Maker's Nameplate mounted cleanly on Front Center Stile
    const plaqueFrame = makeMesh('bed_maker_plaque', makeRoundedBox(0.058 * S, 0.030 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
    mountOnBounds(plaqueFrame, footCenterStile, '+z', 0.001 * S, [0, 0.02 * S, 0], animGroup);
    mountSurfaceDecal('bed_maker_plaque_decal', plaqueFrame, plaqueDecalMat, [0.050 * S, 0.024 * S], { face: '+z', surfaceOffset: 0.0035, conformToSurface: 'auto' });

    if (hasHighFootboard) {
        const fbPanelH = L.footboardH - L.railTopY - 0.04 * S;
        const fbPanelY = L.railTopY + fbPanelH * 0.5;
        const fbPanel = markNamedPart(makeMesh('bed_foot_upper_panel', makeRecessedPanel(innerSpanW + 0.016 * S, fbPanelH, 0.044 * S, 0.050 * S, 0.018 * S, 0.007 * S, { upAxis: '+z' }), matWood));
        fbPanel.position.set(0, fbPanelY, footZ);
        const fbCap = makeMesh('bed_foot_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.032 * S, 0.048 * S, L.postW + 0.024 * S, 0.014 * S, 2, L.smooth)), matWoodDark);
        fbCap.position.set(0, L.footboardH - 0.020 * S, footZ);
        animGroup.add(fbPanel, fbCap);
    }

    // Center Spine Beam, Grounded Center Support Leg & 11 Rounded Slats (Top-Down Hero Detail)
    const centerSpine = markNamedPart(makeMesh('bed_center_spine', makeRoundedBox(0.072 * S, 0.058 * S, innerSpanL + 0.024 * S, 0.010 * S, 2, 2.5), matWoodDark));
    centerSpine.position.set(0, L.slatTopY - L.slatThick - 0.026 * S, 0);
    const centerLegH = L.slatTopY - L.slatThick - 0.01 * S;
    const centerLegGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.032 * S, centerLegH], [0, centerLegH]
    ], 10);
    const centerLeg = makeMesh('bed_center_support_leg', centerLegGeo, matWoodDark);
    centerLeg.position.set(0, 0, -0.22 * S);
    const centerFerGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.030 * S, 0.055 * S], [0, 0.055 * S]], 10);
    const centerFer = makeMesh('bed_center_ferrule', centerFerGeo, matBrass);
    centerFer.position.set(0, 0, -0.22 * S);
    animGroup.add(centerSpine, centerLeg, centerFer);
    centerLegGeo.dispose(); centerFerGeo.dispose();

    const slatW = L.bedW - L.railThick * 2 - 0.032 * S;
    const slatD = 0.095 * S;
    const slatGeo = makeRoundedBox(slatW, L.slatThick, slatD, 0.007 * S, 1, 2.5);
    const slatStartZ = -halfL + L.postW + 0.08 * S;
    const slatEndZ = halfL - L.postW - 0.08 * S;
    for (let i = 0; i < L.slatCount; i++) {
        const t = i / (L.slatCount - 1);
        const sz = slatStartZ + t * (slatEndZ - slatStartZ);
        const slat = makeMesh(`bed_slat_${i}`, slatGeo, i % 2 === 0 ? matWood : matWoodDark);
        slat.position.set(0, L.slatTopY - L.slatThick * 0.5, sz);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // Woven Canvas Slat Webbing Straps
    const webbingGeo = makeRoundedBox(0.042 * S, 0.008 * S, slatEndZ - slatStartZ + slatD * 0.7, 0.003 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const web = makeMesh(`bed_slat_webbing_${sx > 0 ? 'l' : 'r'}`, webbingGeo, matFabric);
        web.position.set(sx * (slatW * 0.28), L.slatTopY + 0.004 * S, 0);
        animGroup.add(web);
    }
    webbingGeo.dispose();

    // Forged Iron Corner Brackets & Chunky Brass Bolts
    const bracketGeo = makeRoundedBox(0.018 * S, 0.14 * S, 0.085 * S, 0.005 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.012 * S], [0.007 * S, 0.018 * S], [0, 0.018 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * (halfW - 0.004 * S);
            const bz = sz * (halfL - L.postW - 0.032 * S);
            const br = makeMesh(`bed_corner_bracket_${tag}`, bracketGeo, matIron);
            br.position.set(bx, railMidY, bz);
            animGroup.add(br);
            for (const byOff of [-0.038 * S, 0.038 * S]) {
                const bolt = makeMesh(`bed_corner_bolt_${tag}_${byOff > 0 ? 't' : 'b'}`, boltGeo, matBrass);
                bolt.position.set(bx + sx * 0.008 * S, railMidY + byOff, bz);
                bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                animGroup.add(bolt);
            }
        }
    }
    bracketGeo.dispose(); boltGeo.dispose();

    // Twin Articulated Under-Bed Sliding Storage Drawers (prismatic_slide)
    const drawerBoxGeo = makeRecessedPanel(drawerW - 0.016 * S, L.drawerH - 0.014 * S, L.drawerD, 0.022 * S, L.drawerH * 0.74, 0.006 * S, { upAxis: '+y' });
    const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(drawerW, L.drawerH, 0.028 * S, 0.009 * S, 2, L.smooth));
    const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.024 * S, 0.026 * S, 0.007 * S, 1, 2.6));
    const runnerGeo = makeRoundedBox(0.016 * S, 0.020 * S, L.drawerD - 0.04 * S, 0.004 * S, 1, 2.5);

    let drawerOffL = null;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [sx * drawerOffsetX, drawerCenterY, footZ], {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] },
            defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${tag}_offset`, { pos: [0, 0, openAmount * L.drawerStroke] });
        if (sx > 0) drawerOffL = dOff;

        const dBox = markNamedPart(makeMesh(`bed_drawer_box_${tag}`, drawerBoxGeo, matWoodDark));
        dBox.position.set(0, 0, -L.drawerD * 0.5);
        const dFront = makeMesh(`bed_drawer_front_${tag}`, drawerFrontGeo, matWood);
        dFront.position.set(0, 0, 0.014 * S);
        const dPull = makeMesh(`bed_drawer_pull_${tag}`, drawerPullGeo, matBrass);
        dPull.position.set(0, 0.012 * S, 0.036 * S);
        const dRunL = makeMesh(`bed_drawer_runner_${tag}_a`, runnerGeo, matIron);
        dRunL.position.set(drawerW * 0.5 - 0.006 * S, -0.02 * S, -L.drawerD * 0.5);
        const dRunR = makeMesh(`bed_drawer_runner_${tag}_b`, runnerGeo, matIron);
        dRunR.position.set(-drawerW * 0.5 + 0.006 * S, -0.02 * S, -L.drawerD * 0.5);
        dOff.add(dBox, dFront, dPull, dRunL, dRunR);
    }
    drawerBoxGeo.dispose(); drawerFrontGeo.dispose(); drawerPullGeo.dispose(); runnerGeo.dispose();

    // Twin Headboard Brass Reading Sconces (artisan_sconce style)
    if (hasReadingSconces) {
        const plateGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.016 * S], [0.028 * S, 0.024 * S], [0, 0.024 * S]], 12);
        const shadeGeo = makeLatheProfile([[0.024 * S, 0.088 * S], [0.068 * S, 0], [0.058 * S, 0], [0.018 * S, 0.080 * S]], 12);
        const rBulb = 0.024 * S;
        const bulbGeo = new THREE.SphereGeometry(rBulb, 8, 6);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const sxPos = sx * (postX - 0.01 * S);
            const syPos = L.headboardH - 0.24 * S;
            const szPos = headZ + L.postW * 0.5;

            const plate = makeMesh(`bed_sconce_plate_${tag}`, plateGeo, matBrass);
            plate.position.set(sxPos, syPos, szPos - 0.004 * S);
            plate.rotation.x = Math.PI * 0.5;
            animGroup.add(plate);

            makeStrutBetween(`bed_sconce_arm_${tag}`, [sxPos, syPos, szPos + 0.01 * S], [sxPos + sx * 0.02 * S, syPos + 0.04 * S, szPos + 0.13 * S], 0.009 * S, matBrass, { parent: animGroup });

            const shade = markNamedPart(makeMesh(`bed_sconce_shade_${tag}`, shadeGeo, matIron));
            shade.position.set(sxPos + sx * 0.02 * S, syPos - 0.03 * S, szPos + 0.14 * S);
            shade.rotation.set(0.28, 0, -sx * 0.14);
            const bulb = makeMesh(`bed_sconce_bulb_${tag}`, bulbGeo, matGlow, false);
            bulb.position.set(sxPos + sx * 0.02 * S, syPos - 0.01 * S, szPos + 0.14 * S);
            animGroup.add(shade, bulb);
        }
        plateGeo.dispose(); shadeGeo.dispose(); bulbGeo.dispose();
    }

    // Strongly-Bound Hardware Sockets & Analytical Physics Colliders
    addSocket('seat_point', animGroup, [0, L.railTopY + 0.02 * S, 0.12 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('tabletop_center', animGroup, [0, L.slatTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (drawerOffL) {
        addSocket('interior_socket', drawerOffL, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addCollider({
        name: 'col_bed_platform',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.railTopY * 0.5, 0],
        halfExtents: [halfW + 0.02 * S, L.railTopY * 0.5, halfL + 0.02 * S],
        layer: 'prop'
    });
    addCollider({
        name: 'col_bed_headboard',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.headboardH * 0.5, headZ],
        halfExtents: [halfW + 0.03 * S, L.headboardH * 0.5, L.postW * 0.65],
        layer: 'prop'
    });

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