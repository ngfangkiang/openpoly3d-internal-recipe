// Asset: slanted_magazine_rack | Pack: interior | OpenPoly3D V1.0 Recipe
// Multi-tier slanted artisan magazine rack with brass retaining bars, editorial cover decals, lower archive trough, and optional illuminated header sign.
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'slanted_magazine_rack',
    name: 'Slanted Magazine Rack',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_display', 'magazine_rack', 'reading_lounge'],
    sceneTags: ['magazine_rack', 'furniture', 'interior', 'reading', 'display', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'gallery_noir'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.72, min: 0.56, max: 0.92, step: 0.06 },
        tierCount: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasHeaderSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Lounge Rack', values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 0.72, tierCount: 4, hasHeaderSign: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Oak Stand', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 0.56, tierCount: 3, hasHeaderSign: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Gallery Display', values: { colorway: 'gallery_noir', accentColor: '', widthSpan: 0.92, tierCount: 5, hasHeaderSign: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Reading Glow', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', widthSpan: 0.72, tierCount: 4, hasHeaderSign: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Minimal Noir 3-Tier', values: { colorway: 'gallery_noir', accentColor: '#00E5FF', widthSpan: 0.80, tierCount: 3, hasHeaderSign: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['midcentury_lounge_chair', 'coffee_table_bookshelf', 'brass_floor_reading_lamp', 'side_table_vinyl_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'gallery_noir'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.56, 0.92, 0.72);
    const tierCount = clampInt(options.tierCount, 3, 5, 4);
    const hasHeaderSign = options.hasHeaderSign !== undefined ? Boolean(options.hasHeaderSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, tierCount, hasHeaderSign, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: {
            wood: '#855630', woodDark: '#5A381D', metal: '#D4A24C', frame: '#3A414A',
            magA: '#C93B4B', magB: '#2F6FD6', magC: '#3B8C5A', magD: '#E8D8BE',
            signBg: '#2A221C', signFg: '#FFF6E5', glow: '#FF9E2C'
        },
        nordic_oak: {
            wood: '#CFA778', woodDark: '#9A744B', metal: '#B8C4D0', frame: '#4C5460',
            magA: '#D96B43', magB: '#3A7CA5', magC: '#6B9E78', magD: '#F5EFE6',
            signBg: '#3D4852', signFg: '#FFF8EC', glow: '#FFE599'
        },
        gallery_noir: {
            wood: '#363C46', woodDark: '#23272F', metal: '#D4A24C', frame: '#1D2026',
            magA: '#D64550', magB: '#3D7BE0', magC: '#E2A63C', magD: '#EAECEF',
            signBg: '#191C22', signFg: '#F4E3B2', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = roleProfile.smoothness || 2.4;
    const slantRad = 0.28;
    const rackHVal = (0.96 + (tierCount - 2) * 0.16) * S;
    const legHVal = 0.10 * S;
    const plinthHVal = 0.044 * S;
    const baseTopYVal = legHVal + plinthHVal;
    const binHVal = 0.175 * S;
    const binTopYVal = baseTopYVal + binHVal;
    const halfDVal = 0.23 * S;
    const slantSpanYVal = rackHVal - binTopYVal;
    const topFrontZVal = halfDVal - slantSpanYVal * Math.tan(slantRad);

    const L = strictLayout({
        S,
        rackW: widthSpan * S,
        rackH: rackHVal,
        rackD: halfDVal * 2,
        halfD: halfDVal,
        sideThick: 0.028 * S,
        innerW: widthSpan * S - 0.056 * S,
        legH: legHVal,
        plinthH: plinthHVal,
        baseTopY: baseTopYVal,
        binH: binHVal,
        binTopY: binTopYVal,
        slantRad,
        slantSpanY: slantSpanYVal,
        topFrontZ: topFrontZVal,
        backZ: -halfDVal + 0.02 * S,
        tierCount,
        tierBackH: 0.175 * S,
        ledgeD: 0.058 * S,
        headerH: 0.115 * S,
        headerLift: 0.055 * S,
        rLegTop: 0.022 * S,
        rLegBot: 0.014 * S,
        rRail: 0.0055 * S,
        rPost: 0.008 * S,
        rBrace: 0.0065 * S
    });

    const matWood = makeMat('mat_rack_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
    });
    const matMetal = makeMat('mat_rack_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFrame = makeMat('mat_rack_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82
    });
    const matMagA = makeMat('mat_mag_cover_a', 'primary_surface', {
        color: pal.magA, roughness: 0.44, metalness: 0.02
    });
    const matMagB = makeMat('mat_mag_cover_b', 'cloth_accent', {
        color: pal.magB, roughness: 0.46, metalness: 0.02
    });
    const matMagC = makeMat('mat_mag_cover_c', 'secondary_trim', {
        color: pal.magC, roughness: 0.48, metalness: 0.02
    });
    const matPaper = makeMat('mat_mag_paper', 'secondary_trim', {
        color: pal.magD, roughness: 0.84, metalness: 0.0
    });
    const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const makeMagCoverDecal = (decalName, title, subtitle, bgHex, accentHex, inkHex) => makeCanvasDecal(decalName, (ctx, w, h) => {
        ctx.fillStyle = bgHex;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, 0, w, Math.round(h * 0.24));
        ctx.fillStyle = inkHex;
        ctx.font = `bold ${Math.round(w * 0.19)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(title, w * 0.5, h * 0.13, w * 0.86);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.55, w * 0.26, 0, Math.PI * 2);
        ctx.fillStyle = accentHex;
        ctx.fill();
        ctx.fillStyle = bgHex;
        ctx.fillRect(w * 0.28, h * 0.52, w * 0.44, h * 0.06);
        ctx.fillStyle = inkHex;
        ctx.font = `bold ${Math.round(w * 0.085)}px sans-serif`;
        ctx.fillText(subtitle, w * 0.5, h * 0.88, w * 0.84);
        ctx.strokeStyle = inkHex;
        ctx.lineWidth = Math.max(2, Math.round(w * 0.015));
        ctx.strokeRect(w * 0.06, h * 0.28, w * 0.88, h * 0.52);
    }, { width: 256, height: 320, roughness: 0.42, metalness: 0.02, transparent: false });

    const decalCover1 = makeMagCoverDecal('decal_mag_design', 'DESIGN', 'ISSUE 04 · LIVING', '#F5EFE6', pal.magA, '#22262E');
    const decalCover2 = makeMagCoverDecal('decal_mag_arch', 'ARCH', 'MODERN FORMS', '#EAF1F8', pal.magB, '#1D2733');
    const decalCover3 = makeMagCoverDecal('decal_mag_craft', 'CRAFT', 'STUDIO EDITION', '#F4F2E8', pal.magC, '#26332B');
    const coverDecals = [decalCover1, decalCover2, decalCover3];

    const decalHeaderSign = makeCanvasDecal('decal_rack_header', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.signFg;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PERIODICALS', w * 0.5, h * 0.44, w * 0.84);
        ctx.fillStyle = pal.metal;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('CURATED READING LOUNGE', w * 0.5, h * 0.76, w * 0.82);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
        if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
        if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
        if (matByName.mat_mag_cover_a) matByName.mat_mag_cover_a.color.set(p.magA);
        if (matByName.mat_mag_cover_b) matByName.mat_mag_cover_b.color.set(p.magB);
        if (matByName.mat_mag_cover_c) matByName.mat_mag_cover_c.color.set(p.magC);
        if (matByName.mat_mag_paper) matByName.mat_mag_paper.color.set(p.magD);
        if (matByName.mat_rack_glow) {
            matByName.mat_rack_glow.color.set(g);
            setDayEmissive(matByName.mat_rack_glow, g, 0.18);
            setNightEmissive(matByName.mat_rack_glow, g, 1.45);
        }
    });

    // 1. Base plinth, turned legs with brass ferrules, and continuous stretcher frame
    const plinth = markNamedPart(makeMesh(
        'rack_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.016 * S, L.plinthH, L.rackD + 0.012 * S, 0.012 * S, 2, smooth)),
        matWoodDark
    ));
    plinth.position.set(0, L.legH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.12, 0.032 * S],
        [L.rLegTop, L.legH + 0.016 * S], [0, L.legH + 0.016 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rLegBot * 1.06, 0], [L.rLegBot * 1.18, 0.036 * S], [0, 0.036 * S]
    ], 12);

    const legInsetX = L.rackW * 0.5 - 0.055 * S;
    const legInsetZ = L.halfD - 0.05 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legInsetX;
            const lz = sz * legInsetZ;
            const leg = markNamedPart(makeMesh(`rack_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`rack_ferrule_${tag}`, ferruleGeo, matMetal);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `rack_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legInsetX, 0.055 * S, -legInsetZ],
            [sx * legInsetX, 0.055 * S, legInsetZ],
            L.rBrace, matFrame, { parent: animGroup, embed: 0.012 * S }
        );
    }
    makeStrutBetween(
        'rack_center_stretcher',
        [-legInsetX, 0.055 * S, 0],
        [legInsetX, 0.055 * S, 0],
        L.rBrace, matFrame, { parent: animGroup, embed: 0.012 * S }
    );
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Sculpted A-frame slanted side cheek panels + top cap beam
    const cheekBotY = L.baseTopY - 0.012 * S;
    const cheekPts = [
        [-L.halfD, cheekBotY],
        [L.halfD, cheekBotY],
        [L.halfD, L.binTopY],
        [L.topFrontZ, L.rackH],
        [L.backZ, L.rackH]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.sideThick, 0.005 * S, {
        axis: 'x', cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 2
    }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`rack_side_cheek_${tag}`, cheekGeo, matWood));
        cheek.position.set(sgn * (L.rackW * 0.5 - L.sideThick * 0.5), 0, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const topCapD = Math.max(0.08 * S, L.topFrontZ - L.backZ - 0.012 * S);
    const topCapZ = (L.topFrontZ + L.backZ) * 0.5;
    const topCap = markNamedPart(makeMesh(
        'rack_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.016 * S, 0.026 * S, topCapD, 0.008 * S, 2, smooth)),
        matWoodDark
    ));
    topCap.position.set(0, L.rackH - 0.022 * S, topCapZ);
    animGroup.add(topCap);

    // 3. Lower overflow archive trough + stacked horizontal journals
    const binD = L.rackD - 0.06 * S;
    const lowerBin = markNamedPart(makeMesh(
        'rack_lower_archive_bin',
        makeRecessedPanel(L.innerW + 0.012 * S, L.binH, binD, 0.020 * S, L.binH * 0.72, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    lowerBin.position.set(0, L.baseTopY + L.binH * 0.5 - 0.006 * S, 0.005 * S);
    animGroup.add(lowerBin);

    const binFloorY = L.baseTopY + L.binH * 0.24;
    const stackMats = [matMagB, matMagA, matMagC];
    for (let s = 0; s < 3; s++) {
        const sw = Math.min(L.innerW * 0.42, 0.24 * S) * (1 - s * 0.05);
        const sd = Math.min(binD * 0.62, 0.19 * S) * (1 - s * 0.04);
        const sh = 0.018 * S;
        const folio = makeMesh(`archive_folio_${s + 1}`, makeRoundedBox(sw, sh, sd, 0.004 * S, 1, 2.5), stackMats[s % stackMats.length]);
        folio.position.set(-L.innerW * 0.18 + (rand() - 0.5) * 0.02 * S, binFloorY + (s + 0.5) * sh, 0.01 * S + (rand() - 0.5) * 0.015 * S);
        folio.rotation.y = (rand() - 0.5) * 0.14;
        animGroup.add(folio);
    }

    // 4. Rear recessed backpanel, brass X-brace struts & maker badge (Back 3/4 detail)
    const rearPanelH = (L.rackH - L.binTopY) * 0.78;
    const rearPanelY = L.binTopY + rearPanelH * 0.5 + 0.04 * S;
    const rearPanel = markNamedPart(makeMesh(
        'rack_rear_panel',
        makeRecessedPanel(L.innerW + 0.012 * S, rearPanelH, 0.024 * S, 0.028 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    rearPanel.position.set(0, rearPanelY, L.backZ + 0.024 * S);
    animGroup.add(rearPanel);

    const braceX = L.innerW * 0.48;
    const braceY0 = L.binTopY + 0.06 * S;
    const braceY1 = L.rackH - 0.08 * S;
    const braceZ = L.backZ + 0.008 * S;
    makeStrutBetween('rack_rear_brace_a', [-braceX, braceY0, braceZ], [braceX, braceY1, braceZ], L.rBrace, matMetal, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('rack_rear_brace_b', [braceX, braceY0, braceZ], [-braceX, braceY1, braceZ], L.rBrace, matMetal, { parent: animGroup, embed: 0.012 * S });

    const rearBadge = makeMesh('rack_rear_maker_badge', makeRoundedBox(0.085 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.5), matMetal);
    rearBadge.position.set(0, L.baseTopY + L.binH * 0.5, -L.halfD + 0.006 * S);
    animGroup.add(rearBadge);

    // 5. Slanted magazine display tiers, brass retaining bars & stylized magazines
    const magMats = [matMagA, matMagB, matMagC, matPaper];
    const colsPerTier = widthSpan >= 0.78 ? 3 : 2;
    const slotW = (L.innerW - 0.03 * S) / colsPerTier;

    for (let i = 0; i < L.tierCount; i++) {
        const u = (i + 0.44) / L.tierCount;
        const ty = L.binTopY + u * (L.slantSpanY - 0.04 * S);
        const frontEdgeZ = L.halfD - (ty - L.binTopY) * Math.tan(L.slantRad);

        const tierGrp = makeGroup(`rack_tier_${i + 1}`);
        tierGrp.position.set(0, ty, frontEdgeZ - 0.052 * S);
        tierGrp.rotation.x = -L.slantRad;
        animGroup.add(tierGrp);

        const backBoard = markNamedPart(makeMesh(
            `tier_backboard_${i + 1}`,
            makeRoundedBox(L.innerW + 0.016 * S, L.tierBackH, 0.016 * S, 0.004 * S, 1, smooth),
            matWood
        ));
        backBoard.position.set(0, 0, -0.008 * S);

        const ledge = markNamedPart(makeMesh(
            `tier_ledge_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.016 * S, 0.016 * S, L.ledgeD, 0.004 * S, 1, smooth)),
            matWoodDark
        ));
        ledge.position.set(0, -L.tierBackH * 0.5 + 0.008 * S, L.ledgeD * 0.5);
        tierGrp.add(backBoard, ledge);

        const railY = -L.tierBackH * 0.5 + 0.052 * S;
        const railZ = L.ledgeD - 0.008 * S;
        makeStrutBetween(
            `tier_brass_rail_${i + 1}`,
            [-L.innerW * 0.5 - 0.006 * S, railY, railZ],
            [L.innerW * 0.5 + 0.006 * S, railY, railZ],
            L.rRail, matMetal, { parent: tierGrp, embed: 0.006 * S }
        );
        for (const sx of [-1, 1]) {
            const postX = sx * (L.innerW * 0.44);
            makeStrutBetween(
                `tier_rail_post_${i + 1}_${sx > 0 ? 'l' : 'r'}`,
                [postX, -L.tierBackH * 0.5 + 0.012 * S, railZ],
                [postX, railY, railZ],
                L.rRail * 0.85, matMetal, { parent: tierGrp, embed: 0.006 * S }
            );
        }

        for (let c = 0; c < colsPerTier; c++) {
            const magW = Math.min(slotW * 0.84, 0.21 * S) * (0.94 + rand() * 0.08);
            const magH = (0.205 + rand() * 0.032) * S;
            const magThick = 0.013 * S;
            const magX = -L.innerW * 0.5 + 0.015 * S + (c + 0.5) * slotW + (rand() - 0.5) * 0.008 * S;
            const magMat = magMats[(i * 2 + c) % magMats.length];

            const mag = makeMesh(
                `tier_${i + 1}_magazine_${c + 1}`,
                makeRoundedBox(magW, magH, magThick, 0.003 * S, 1, 2.5),
                magMat
            );
            mag.position.set(magX, -L.tierBackH * 0.5 + 0.016 * S + magH * 0.5, 0.004 * S + magThick * 0.5);
            mag.rotation.z = (rand() - 0.5) * 0.045;
            tierGrp.add(mag);

            if ((i + c) % 2 === 0) {
                const decalMat = coverDecals[(i + c) % coverDecals.length];
                mountSurfaceDecal(`tier_${i + 1}_mag_decal_${c + 1}`, mag, decalMat, [magW * 0.88, magH * 0.88], {
                    face: '+z', surfaceOffset: 0.003 * S, conformToSurface: 'auto'
                });
            }
        }

        if (i < 3) {
            addSocket(`shelf_slot_${i + 1}`, animGroup, [0, ty, frontEdgeZ], [-L.slantRad, 0, 0], {
                accepts: ['tome', 'prop_small']
            });
        }
    }

    // 6. Optional brass-mounted top header signboard + localized night reading LED bar
    if (hasHeaderSign) {
        const postX = L.innerW * 0.36;
        const postY0 = L.rackH - 0.018 * S;
        const postY1 = L.rackH + L.headerLift;
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `rack_header_post_${sx > 0 ? 'l' : 'r'}`,
                [sx * postX, postY0, topCapZ],
                [sx * postX, postY1 + 0.012 * S, topCapZ],
                L.rPost, matMetal, { parent: animGroup, embed: 0.012 * S }
            );
        }

        const signW = L.innerW * 0.88;
        const signFrame = markNamedPart(makeMesh(
            'rack_header_sign_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(signW, L.headerH, 0.026 * S, 0.008 * S, 2, smooth)),
            matWoodDark
        ));
        signFrame.position.set(0, postY1 + L.headerH * 0.5, topCapZ);
        animGroup.add(signFrame);

        mountSurfaceDecal('rack_header_sign_decal', signFrame, decalHeaderSign, [signW * 0.90, L.headerH * 0.84], {
            face: '+z', surfaceOffset: 0.0035 * S, conformToSurface: 'auto'
        });

        const ledHood = makeMesh(
            'rack_header_led_hood',
            makeRoundedBox(signW * 0.72, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.5),
            matFrame
        );
        ledHood.position.set(0, postY1 - 0.004 * S, topCapZ + 0.016 * S);
        const ledStrip = makeMesh(
            'rack_header_led_strip',
            makeRoundedBox(signW * 0.64, 0.007 * S, 0.014 * S, 0.002 * S, 1, 2.5),
            matGlow,
            false
        );
        ledStrip.position.set(0, postY1 - 0.011 * S, topCapZ + 0.018 * S);
        animGroup.add(ledHood, ledStrip);
    }

    addSocket('tabletop_center', animGroup, [0, L.rackH - 0.009 * S, topCapZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addAutoCollider(animGroup, { name: 'col_magazine_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}