// Asset: clothes_rack | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'clothes_rack',
    name: 'Artisan Boutique Clothes Rack',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['garment_storage', 'openable_drawer', 'surface_placement', 'boutique_display'],
    sceneTags: ['clothes_rack', 'garment_rack', 'wardrobe', 'furniture', 'interior', 'bedroom', 'boutique', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'matte_noir'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.18, min: 0.90, max: 1.48, step: 0.08 },
        garmentCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasSideHooks: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Boutique Rack', values: { colorway: 'walnut_brass', widthSpan: 1.18, garmentCount: 4, hasSideHooks: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hallway Rack', values: { colorway: 'nordic_oak', widthSpan: 0.90, garmentCount: 2, hasSideHooks: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Noir Showroom', values: { colorway: 'matte_noir', widthSpan: 1.48, garmentCount: 6, hasSideHooks: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Boutique Glow', values: { colorway: 'walnut_brass', widthSpan: 1.24, garmentCount: 4, hasSideHooks: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Nordic Rail', values: { colorway: 'nordic_oak', widthSpan: 1.06, garmentCount: 3, hasSideHooks: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['boutique_full_mirror', 'artisan_shoe_bench', 'woven_laundry_hamper', 'wooden_valet_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'matte_noir'], 'walnut_brass');
    const widthSpan = clamp(options.widthSpan, 0.90, 1.48, 1.18);
    const garmentCount = clampInt(options.garmentCount, 2, 6, 4);
    const hasSideHooks = options.hasSideHooks !== undefined ? Boolean(options.hasSideHooks) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, garmentCount, hasSideHooks, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: {
            wood: '#855530', woodDark: '#5E3B20', brass: '#D4A24C', darkMetal: '#363C45',
            linen: '#E6DBC8', leather: '#5A3822', clothA: '#C93B4B', clothB: '#2F6FD6',
            clothC: '#3B8C5A', clothD: '#E8C47C', glow: '#FF9E2C', tagBg: '#FFF6E5'
        },
        nordic_oak: {
            wood: '#D6B68A', woodDark: '#A8865B', brass: '#C7A96B', darkMetal: '#48505C',
            linen: '#EFE8DC', leather: '#8A5B36', clothA: '#4B7B9C', clothB: '#D97B59',
            clothC: '#6B8F71', clothD: '#F2E4C8', glow: '#FFE29A', tagBg: '#FAF5EB'
        },
        matte_noir: {
            wood: '#3D424B', woodDark: '#262A30', brass: '#D4A24C', darkMetal: '#1F2329',
            linen: '#C8C2B8', leather: '#472E20', clothA: '#B83A4B', clothB: '#3A5878',
            clothC: '#7D6A54', clothD: '#DED5C6', glow: '#FFB84D', tagBg: '#F4EFE6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const smooth = roleProfile.smoothness || 2.35;

    const rackW = widthSpan * S;
    const rackH = 1.66 * S;
    const baseHalfD = 0.27 * S;
    const topHalfD = 0.032 * S;
    const shelfY = 0.20 * S;
    const shelfT = shelfY / rackH;
    const shelfHalfD = baseHalfD + (topHalfD - baseHalfD) * shelfT;
    const endX = rackW * 0.5 - 0.06 * S;
    const innerSpan = Math.max(0.50 * S, endX * 2 - 0.08 * S);
    const cubbyW = Math.min(0.42 * S, innerSpan * 0.46);
    const cubbyH = 0.21 * S;
    const cubbyD = shelfHalfD * 1.88;
    const drawerW = cubbyW - 0.044 * S;
    const drawerH = cubbyH - 0.042 * S;
    const drawerD = cubbyD - 0.035 * S;

    const L = strictLayout({
        S, rackW, rackH, baseHalfD, topHalfD, endX, innerSpan,
        rLeg: 0.021 * S, rBar: 0.017 * S, rHook: 0.0055 * S, rPeg: 0.012 * S,
        barY: rackH - 0.078 * S, crownY: rackH - 0.036 * S,
        shelfY, shelfHalfD, midBraceY: 0.60 * S,
        cubbyW, cubbyH, cubbyD,
        cubbyX: endX - cubbyW * 0.5 - 0.032 * S,
        cubbyTopY: shelfY + 0.022 * S + cubbyH,
        drawerW, drawerH, drawerD, drawerStroke: 0.26 * S,
        garmentCount, hasSideHooks
    });

    const matWood = makeMat('mat_rack_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matBrass = makeMat('mat_rack_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkMetal = makeMat('mat_rack_dark_metal', 'metal_hardware', { color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matLinen = makeMat('mat_rack_linen', 'secondary_trim', { color: pal.linen, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket' });
    const matLeather = makeMat('mat_rack_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matClothA = makeMat('mat_rack_cloth_a', 'cloth_accent', { color: pal.clothA, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
    const matClothB = makeMat('mat_rack_cloth_b', 'cloth_accent', { color: pal.clothB, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold' });
    const matClothC = makeMat('mat_rack_cloth_c', 'primary_surface', { color: pal.clothC, roughness: 0.80, metalness: 0.0, microKind: 'cloth_fold' });
    const matClothD = makeMat('mat_rack_cloth_d', 'cloth_accent', { color: pal.clothD, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18, nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
    });

    const matPlaqueDecal = makeCanvasDecal('mat_rack_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F5DFB0';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER NO. 04', w * 0.5, h * 0.42, w - 48);
        ctx.font = '600 24px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('HANDCRAFTED EDITION', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.12 });

    const matTagDecal = makeCanvasDecal('mat_rack_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.tagBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#855530';
        ctx.lineWidth = 10;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#2E343E';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER', w * 0.5, h * 0.28, w - 64);
        ctx.fillStyle = '#B87A3D';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('AUTUMN · FW26', w * 0.5, h * 0.48, w - 64);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.62);
        ctx.lineTo(w * 0.78, h * 0.62);
        ctx.stroke();
        ctx.fillStyle = '#525964';
        ctx.font = '600 26px sans-serif';
        ctx.fillText('FINE WOOL & LINEN', w * 0.5, h * 0.78, w - 64);
    }, { width: 384, height: 512, roughness: 0.55, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
        if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
        if (matByName.mat_rack_dark_metal) matByName.mat_rack_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_rack_linen) matByName.mat_rack_linen.color.set(p.linen);
        if (matByName.mat_rack_leather) matByName.mat_rack_leather.color.set(p.leather);
        if (matByName.mat_rack_cloth_a) matByName.mat_rack_cloth_a.color.set(p.clothA);
        if (matByName.mat_rack_cloth_b) matByName.mat_rack_cloth_b.color.set(p.clothB);
        if (matByName.mat_rack_cloth_c) matByName.mat_rack_cloth_c.color.set(p.clothC);
        if (matByName.mat_rack_cloth_d) matByName.mat_rack_cloth_d.color.set(p.clothD);
        if (matByName.mat_rack_glow) {
            matByName.mat_rack_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_rack_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_rack_glow, p.glow, 1.45);
        }
    });

    // ---- 1. Primary A-Frame Uprights, Ferrules, Apex Brackets & Hanging Bar ----
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.022 * S, 0.012 * S],
        [0.024 * S, 0.068 * S], [0.019 * S, 0.072 * S], [0, 0.072 * S]
    ], 12);
    const glideGeo = makeLatheProfile([
        [0, 0], [0.019 * S, 0], [0.021 * S, 0.014 * S], [0, 0.014 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const lx = sx * L.endX;
        for (const sz of [-1, 1]) {
            const fbTag = sz > 0 ? 'f' : 'b';
            const botZ = sz * L.baseHalfD;
            const topZ = sz * L.topHalfD;
            const leg = markNamedPart(makeStrutBetween(
                `rack_leg_${sideTag}_${fbTag}`,
                [lx, 0.055 * S, botZ],
                [lx, L.crownY, topZ],
                [L.rLeg * 1.04, L.rLeg * 0.90],
                matWood,
                { parent: animGroup, embedA: 0.015 * S, embedB: 0.018 * S, radialSeg: 10 }
            ));
            leg.castShadow = true;

            const fer = makeMesh(`rack_ferrule_${sideTag}_${fbTag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0.010 * S, botZ);
            const glide = makeMesh(`rack_glide_${sideTag}_${fbTag}`, glideGeo, matDarkMetal);
            glide.position.set(lx, 0, botZ);
            animGroup.add(fer, glide);
        }

        const apexCap = markNamedPart(makeMesh(
            `rack_apex_bracket_${sideTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.088 * S, 0.118 * S, 0.014 * S, 2, smooth)),
            matWoodDark
        ));
        apexCap.position.set(lx, L.crownY - 0.018 * S, 0);
        const apexCollar = makeMesh(
            `rack_apex_collar_${sideTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.036 * S, 0.064 * S, 0.008 * S, 2, smooth)),
            matBrass
        );
        apexCollar.position.set(lx, L.barY, 0);
        animGroup.add(apexCap, apexCollar);

        const sideRail = makeMesh(
            `rack_side_stretcher_${sideTag}`,
            makeRoundedBox(0.034 * S, 0.036 * S, L.shelfHalfD * 2 + 0.025 * S, 0.008 * S, 2, smooth),
            matWood
        );
        sideRail.position.set(lx, L.shelfY, 0);
        animGroup.add(sideRail);

        const midHalfD = L.baseHalfD + (L.topHalfD - L.baseHalfD) * (L.midBraceY / L.rackH);
        makeStrutBetween(
            `rack_mid_brace_${sideTag}`,
            [lx, L.midBraceY, -midHalfD],
            [lx, L.midBraceY, midHalfD],
            0.011 * S, matBrass, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
        );
    }
    ferruleGeo.dispose();
    glideGeo.dispose();

    const barTotalLen = L.rackW + 0.14 * S;
    const barGeo = makeLatheProfile([
        [0, 0], [L.rBar * 1.45, 0], [L.rBar * 1.50, 0.016 * S],
        [L.rBar, 0.024 * S], [L.rBar, barTotalLen - 0.024 * S],
        [L.rBar * 1.50, barTotalLen - 0.016 * S], [L.rBar * 1.45, barTotalLen], [0, barTotalLen]
    ], 14);
    const hangingBar = markNamedPart(makeMesh('rack_hanging_bar', barGeo, matBrass));
    hangingBar.rotation.z = -Math.PI * 0.5;
    hangingBar.position.set(-barTotalLen * 0.5, L.barY, 0);
    animGroup.add(hangingBar);
    barGeo.dispose();

    const stopRingGeo = makeLatheProfile([
        [0, 0], [L.rBar * 1.45, 0], [L.rBar * 1.55, 0.009 * S], [L.rBar * 1.45, 0.018 * S], [0, 0.018 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const ring = makeMesh(`rack_bar_stop_${sx > 0 ? 'l' : 'r'}`, stopRingGeo, matDarkMetal);
        ring.rotation.z = -Math.PI * 0.5;
        ring.position.set(sx * (L.endX - 0.052 * S) - 0.009 * S, L.barY, 0);
        animGroup.add(ring);
    }
    stopRingGeo.dispose();

    const crownBeam = markNamedPart(makeMesh(
        'rack_crown_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.endX * 2 + 0.04 * S, 0.032 * S, 0.056 * S, 0.009 * S, 2, smooth)),
        matWoodDark
    ));
    crownBeam.position.set(0, L.crownY + 0.012 * S, 0);
    const ledHousing = makeMesh(
        'rack_led_housing',
        makeRoundedBox(L.innerSpan * 0.72, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.5),
        matDarkMetal
    );
    ledHousing.position.set(0, L.crownY - 0.006 * S, 0);
    const ledStrip = makeMesh(
        'rack_led_strip',
        makeRoundedBox(L.innerSpan * 0.68, 0.007 * S, 0.014 * S, 0.003 * S, 1, 2.5),
        matGlow,
        false
    );
    ledStrip.position.set(0, L.crownY - 0.011 * S, 0);
    animGroup.add(crownBeam, ledHousing, ledStrip);

    // ---- 2. Lower Slatted Shelf & Rear Architectural Cross-Bracing ----
    for (const sz of [-1, 1]) {
        const beam = markNamedPart(makeMesh(
            `rack_shelf_beam_${sz > 0 ? 'f' : 'b'}`,
            makeRoundedBox(L.endX * 2 + 0.02 * S, 0.032 * S, 0.032 * S, 0.007 * S, 2, smooth),
            matWood
        ));
        beam.position.set(0, L.shelfY, sz * (L.shelfHalfD - 0.012 * S));
        animGroup.add(beam);
    }

    const slatCount = 5;
    const slatSpanD = L.shelfHalfD * 1.80;
    for (let i = 0; i < slatCount; i++) {
        const u = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
        const slatZ = u * (slatSpanD - 0.05 * S);
        const slat = makeMesh(
            `rack_shelf_slat_${i + 1}`,
            makeRoundedBox(L.endX * 2 - 0.04 * S, 0.016 * S, 0.044 * S, 0.005 * S, 1, 2.5),
            matWoodDark
        );
        slat.position.set(0, L.shelfY + 0.018 * S, slatZ);
        animGroup.add(slat);
    }

    const rearMidZ = -(L.baseHalfD + (L.topHalfD - L.baseHalfD) * (L.midBraceY / L.rackH));
    const rearShelfZ = -L.shelfHalfD;
    makeStrutBetween('rack_rear_xbrace_a', [-L.endX, L.shelfY + 0.01 * S, rearShelfZ + 0.004 * S], [L.endX, L.midBraceY, rearMidZ + 0.004 * S], 0.0075 * S, matDarkMetal, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 });
    makeStrutBetween('rack_rear_xbrace_b', [L.endX, L.shelfY + 0.01 * S, rearShelfZ - 0.010 * S], [-L.endX, L.midBraceY, rearMidZ - 0.010 * S], 0.0075 * S, matDarkMetal, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 });

    const rearPlaque = makeMesh(
        'rack_rear_maker_plaque',
        makeRoundedBox(0.24 * S, 0.078 * S, 0.016 * S, 0.005 * S, 1, 2.5),
        matWoodDark
    );
    rearPlaque.position.set(0, L.shelfY + 0.002 * S, rearShelfZ - 0.016 * S);
    animGroup.add(rearPlaque);
    mountSurfaceDecal('rack_rear_plaque_decal', rearPlaque, matPlaqueDecal, [0.21 * S, 0.064 * S], { face: '-z', surfaceOffset: 0.0045 * S });

    // ---- 3. Lower Cubby Housing & Articulated Sliding Woven Linen Drawer ----
    const cubbyY = L.shelfY + 0.022 * S + L.cubbyH * 0.5;
    const cubbyTop = markNamedPart(makeMesh(
        'rack_cubby_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cubbyW, 0.020 * S, L.cubbyD, 0.006 * S, 2, smooth)),
        matWood
    ));
    cubbyTop.position.set(L.cubbyX, L.cubbyTopY - 0.010 * S, 0);
    animGroup.add(cubbyTop);

    for (const sx of [-1, 1]) {
        const wall = makeMesh(
            `rack_cubby_side_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.018 * S, L.cubbyH - 0.012 * S, L.cubbyD - 0.012 * S, 0.005 * S, 1, 2.5),
            matWood
        );
        wall.position.set(L.cubbyX + sx * (L.cubbyW * 0.5 - 0.009 * S), cubbyY - 0.004 * S, 0);
        animGroup.add(wall);
    }
    const cubbyBack = makeMesh(
        'rack_cubby_back',
        makeRecessedPanel(L.cubbyW - 0.024 * S, L.cubbyH - 0.016 * S, 0.016 * S, 0.018 * S, 0.008 * S, 0.004 * S),
        matWoodDark
    );
    cubbyBack.rotation.y = Math.PI;
    cubbyBack.position.set(L.cubbyX, cubbyY - 0.004 * S, -L.cubbyD * 0.5 + 0.010 * S);
    animGroup.add(cubbyBack);

    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_main_pivot',
        animGroup,
        [L.cubbyX, cubbyY - 0.006 * S, L.cubbyD * 0.5 - 0.012 * S],
        {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'rack_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }),
        matLinen
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'rack_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.006 * S, 0.020 * S, 0.007 * S, 2, smooth)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.008 * S);

    const pullPts = [
        [-0.044 * S, 0.006 * S, 0.015 * S],
        [-0.036 * S, 0.006 * S, 0.038 * S],
        [0, 0.004 * S, 0.044 * S],
        [0.036 * S, 0.006 * S, 0.038 * S],
        [0.044 * S, 0.006 * S, 0.015 * S]
    ];
    const drawerPull = makeMesh(
        'rack_drawer_pull',
        makeTaperedTube(pullPts, 0.007 * S, 10, 6, { profile: 'strap', aspect: 1.6 }),
        matLeather
    );
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    for (const sx of [-1, 1]) {
        const rivet = makeMesh(`rack_drawer_rivet_${sx > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.0075 * S, 8, 6), matBrass);
        rivet.position.set(sx * 0.044 * S, 0.006 * S, 0.019 * S);
        drawerOff.add(rivet);
    }

    const foldedLinenA = makeMesh('rack_drawer_linen_a', makeRoundedBox(L.drawerW * 0.72, 0.036 * S, L.drawerD * 0.66, 0.012 * S, 2, 2.2), matClothD);
    foldedLinenA.position.set(-0.01 * S, -L.drawerH * 0.16, -L.drawerD * 0.50);
    foldedLinenA.rotation.y = 0.04;
    const foldedLinenB = makeMesh('rack_drawer_linen_b', makeRoundedBox(L.drawerW * 0.62, 0.032 * S, L.drawerD * 0.56, 0.011 * S, 2, 2.2), matClothB);
    foldedLinenB.position.set(0.01 * S, -L.drawerH * 0.16 + 0.032 * S, -L.drawerD * 0.50);
    foldedLinenB.rotation.y = -0.05;
    drawerOff.add(foldedLinenA, foldedLinenB);

    // ---- 4. Sculpted Wooden Hangers & Stylized Draped Garments ----
    const garmentMats = [matClothA, matClothD, matClothB, matClothC, matClothA, matClothB];
    const usableSpan = L.innerSpan - 0.16 * S;
    const hookPts = [
        [0, 0.020 * S, -0.022 * S],
        [0, 0.036 * S, 0],
        [0, 0.020 * S, 0.022 * S],
        [0, -0.014 * S, 0.008 * S],
        [0, -0.052 * S, 0]
    ];
    const hookGeo = makeTaperedTube(hookPts, L.rHook, 12, 6);
    const hangerPts = [
        [0, -0.050 * S, -0.175 * S],
        [0, -0.088 * S, -0.135 * S],
        [0, -0.054 * S, 0],
        [0, -0.088 * S, 0.135 * S],
        [0, -0.050 * S, 0.175 * S]
    ];
    const hangerGeo = makeTaperedTube(hangerPts, [0.009 * S, 0.013 * S, 0.015 * S, 0.013 * S, 0.009 * S], 14, 7);

    for (let i = 0; i < L.garmentCount; i++) {
        const u = L.garmentCount > 1 ? i / (L.garmentCount - 1) - 0.5 : 0;
        const gx = u * usableSpan;
        const gGroup = makeGroup(`rack_garment_slot_${i + 1}`);
        gGroup.position.set(gx, L.barY, 0);
        gGroup.rotation.y = (rand() - 0.5) * 0.09;

        const hook = makeMesh(`rack_hanger_hook_${i + 1}`, hookGeo, matBrass);
        const yoke = makeMesh(`rack_hanger_wood_${i + 1}`, hangerGeo, matWood);
        gGroup.add(hook, yoke);

        const isCoat = i % 3 === 0;
        const isKnit = i % 3 === 1;
        const gMat = garmentMats[i % garmentMats.length];
        const gHeight = (isCoat ? 0.84 : isKnit ? 0.58 : 0.68) * S;
        const gThick = (isCoat ? 0.072 : isKnit ? 0.084 : 0.064) * S;
        const gDepth = (isCoat ? 0.36 : 0.33) * S;

        const bodyGeo = makeRoundedBox(gThick, gHeight, gDepth, 0.024 * S, {
            segments: 2, smoothness: 2.25, taper: isCoat ? 0.88 : 0.94, taperAnchor: 'bottom'
        });
        const gBody = markNamedPart(makeMesh(`rack_garment_body_${i + 1}`, bodyGeo, gMat));
        gBody.position.set(0, -0.072 * S - gHeight * 0.5, 0);
        gGroup.add(gBody);

        const collar = makeMesh(
            `rack_garment_collar_${i + 1}`,
            makeRoundedBox(gThick * 1.12, 0.056 * S, 0.13 * S, 0.014 * S, 2, 2.3),
            isCoat ? matWoodDark : matLinen
        );
        collar.position.set(0, -0.072 * S, 0);
        gGroup.add(collar);

        if (isCoat) {
            for (let b = 0; b < 3; b++) {
                const btn = makeMesh(`rack_coat_btn_${i + 1}_${b + 1}`, new THREE.SphereGeometry(0.008 * S, 8, 6), matBrass);
                btn.position.set(gThick * 0.5 + 0.002 * S, -0.22 * S - b * 0.12 * S, 0.025 * S);
                gGroup.add(btn);
            }
        } else if (isKnit) {
            const hem = makeMesh(
                `rack_knit_hem_${i + 1}`,
                makeRoundedBox(gThick * 1.05, 0.048 * S, gDepth * 0.98, 0.012 * S, 1, 2.4),
                matLinen
            );
            hem.position.set(0, -0.072 * S - gHeight + 0.020 * S, 0);
            gGroup.add(hem);
        }

        animGroup.add(gGroup);
    }
    hookGeo.dispose();
    hangerGeo.dispose();

    // ---- 5. Lower Open Shelf Props: Stylized Leather Boots ----
    const bootBaseX = -L.endX * 0.44;
    for (const [idx, dx] of [-0.068 * S, 0.068 * S].entries()) {
        const bGroup = makeGroup(`rack_shelf_boot_${idx + 1}`);
        bGroup.position.set(bootBaseX + dx, L.shelfY + 0.026 * S, 0.01 * S);
        bGroup.rotation.y = (idx === 0 ? 0.14 : -0.10);

        const sole = makeMesh(`rack_boot_sole_${idx + 1}`, makeRoundedBox(0.088 * S, 0.022 * S, 0.23 * S, 0.008 * S, 2, 2.4), matDarkMetal);
        sole.position.set(0, 0.011 * S, 0);
        const vamp = makeMesh(`rack_boot_vamp_${idx + 1}`, makeRoundedBox(0.082 * S, 0.056 * S, 0.21 * S, 0.024 * S, 2, 2.2), matLeather);
        vamp.position.set(0, 0.044 * S, -0.004 * S);
        const shaft = makeMesh(`rack_boot_shaft_${idx + 1}`, makeRoundedBox(0.074 * S, 0.115 * S, 0.095 * S, 0.022 * S, 2, 2.2), matLeather);
        shaft.position.set(0, 0.110 * S, -0.056 * S);
        bGroup.add(sole, vamp, shaft);
        animGroup.add(bGroup);
    }

    // ---- 6. Optional Side Hooks, Hanging Canvas Tote, Boutique Sign & Hat Box ----
    if (L.hasSideHooks) {
        const pegGeo = makeLatheProfile([
            [0, 0], [L.rPeg * 1.1, 0], [L.rPeg * 0.85, 0.048 * S],
            [L.rPeg * 1.35, 0.062 * S], [L.rPeg * 1.15, 0.074 * S], [0, 0.074 * S]
        ], 10);

        for (const [idx, py] of [1.34 * S, 1.12 * S].entries()) {
            const pT = py / L.rackH;
            const pegZ = (L.baseHalfD + (L.topHalfD - L.baseHalfD) * pT);
            const peg = makeMesh(`rack_side_peg_r_${idx + 1}`, pegGeo, matBrass);
            peg.rotation.z = Math.PI * 0.5;
            peg.position.set(-L.endX - 0.006 * S, py, pegZ * 0.92);
            animGroup.add(peg);
        }

        const toteY = 1.34 * S;
        const toteZ = (L.baseHalfD + (L.topHalfD - L.baseHalfD) * (toteY / L.rackH)) * 0.92;
        const toteX = -L.endX - 0.056 * S;
        const strapPts = [
            [toteX, toteY + 0.008 * S, toteZ],
            [toteX - 0.010 * S, toteY - 0.11 * S, toteZ + 0.065 * S],
            [toteX - 0.018 * S, toteY - 0.22 * S, toteZ + 0.082 * S]
        ];
        const strapPtsB = [
            [toteX, toteY + 0.008 * S, toteZ],
            [toteX - 0.010 * S, toteY - 0.11 * S, toteZ - 0.065 * S],
            [toteX - 0.018 * S, toteY - 0.22 * S, toteZ - 0.082 * S]
        ];
        const toteStrapA = makeMesh('rack_tote_strap_f', makeTaperedTube(strapPts, 0.007 * S, 10, 6, { profile: 'strap', aspect: 1.8 }), matLeather);
        const toteStrapB = makeMesh('rack_tote_strap_b', makeTaperedTube(strapPtsB, 0.007 * S, 10, 6, { profile: 'strap', aspect: 1.8 }), matLeather);
        const toteBag = markNamedPart(makeMesh(
            'rack_hanging_tote',
            makeRoundedBox(0.092 * S, 0.29 * S, 0.24 * S, 0.026 * S, { segments: 2, smoothness: 2.2, taper: 0.90, taperAnchor: 'bottom' }),
            matLinen
        ));
        toteBag.position.set(toteX - 0.022 * S, toteY - 0.35 * S, toteZ);
        const totePocket = makeMesh('rack_tote_pocket', makeRoundedBox(0.018 * S, 0.12 * S, 0.13 * S, 0.006 * S, 1, 2.4), matLeather);
        totePocket.position.set(toteX - 0.068 * S, toteY - 0.37 * S, toteZ);
        animGroup.add(toteStrapA, toteStrapB, toteBag, totePocket);

        // Right-side boutique collection signboard
        const signArmY = 1.32 * S;
        const signArm = makeMesh('rack_sign_peg', pegGeo, matBrass);
        signArm.rotation.z = -Math.PI * 0.5;
        signArm.position.set(L.endX + 0.006 * S, signArmY, 0);
        const signBoard = markNamedPart(makeMesh(
            'rack_boutique_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.24 * S, 0.18 * S, 0.006 * S, 2, smooth)),
            matWoodDark
        ));
        signBoard.position.set(L.endX + 0.064 * S, signArmY - 0.13 * S, 0);
        animGroup.add(signArm, signBoard);
        mountSurfaceDecal('rack_boutique_sign_decal', signBoard, matTagDecal, [0.155 * S, 0.21 * S], { face: '+x', surfaceOffset: 0.0045 * S });
        pegGeo.dispose();

        // Stylized round hat box resting cleanly on top of the cubby
        const hatBoxGeo = makeLatheProfile([
            [0, 0], [0.115 * S, 0], [0.118 * S, 0.115 * S], [0, 0.115 * S]
        ], 18);
        const hatLidGeo = makeLatheProfile([
            [0, 0], [0.124 * S, 0], [0.126 * S, 0.030 * S], [0.120 * S, 0.034 * S], [0, 0.034 * S]
        ], 18);
        const hatBox = makeMesh('rack_hat_box', hatBoxGeo, matClothD);
        mountOnBounds(hatBox, cubbyTop, '+y', 0.002 * S, [0, 0, 0], animGroup);
        const hatLid = makeMesh('rack_hat_box_lid', hatLidGeo, matClothA);
        hatLid.position.set(hatBox.position.x, hatBox.position.y + 0.102 * S, hatBox.position.z);
        animGroup.add(hatLid);
        hatBoxGeo.dispose();
        hatLidGeo.dispose();
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [L.cubbyX, L.cubbyTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, 0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-L.endX * 0.44, L.shelfY + 0.026 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [0, L.barY - 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_rack_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_rack_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}