// Asset: medieval_bed | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted oak 4-poster medieval bed with recessed wainscot headboard, plump quilted bedding,
// optional tester canopy with pleated drapes, sliding under-bed oak drawer, and bedside iron lantern.

export const meta = {
    id: 'medieval_bed',
    name: 'Medieval Bed',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sleeping_bed', 'seating_lounge', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bed', 'medieval', 'furniture', 'interior', 'wood', 'canopy', 'vinyl_chibi'],
    region: ['europe_medieval'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'emerald_manor', 'hearth_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedWidth: { type: 'number', group: 'proportion', default: 1.55, min: 1.15, max: 1.90, step: 0.15 },
        hasCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Canopy Bed', values: { colorway: 'royal_crimson', accentColor: '', bedWidth: 1.55, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Squire Cot', values: { colorway: 'hearth_ochre', accentColor: '', bedWidth: 1.15, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Manor Four-Poster', values: { colorway: 'emerald_manor', accentColor: '', bedWidth: 1.90, hasCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Keep Night', values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', bedWidth: 1.45, hasCanopy: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Oak Bedstead', values: { colorway: 'hearth_ochre', accentColor: '#FF9E2C', bedWidth: 1.65, hasCanopy: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_nightstand', 'medieval_blanket_chest', 'medieval_wardrobe', 'medieval_hearth_chair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, drawCivilizationMotif, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeSubdividedSheet,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_crimson', 'emerald_manor', 'hearth_ochre'], 'royal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedWidth = clamp(options.bedWidth, 1.15, 1.90, 1.55);
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedWidth, hasCanopy, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const sm = roleProfile.smoothness || 2.35;

    const PALETTES = {
        royal_crimson: {
            wood: '#7E522E', woodDark: '#5A381D', cloth: '#9E2B38', clothAlt: '#6D1D28',
            linen: '#EFE4CE', fur: '#C8B59B', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C'
        },
        emerald_manor: {
            wood: '#6E4828', woodDark: '#4D3018', cloth: '#2D6B4A', clothAlt: '#1F4B35',
            linen: '#F2EAD9', fur: '#B8A890', iron: '#363D46', brass: '#D8AD58', glow: '#FFB84D'
        },
        hearth_ochre: {
            wood: '#946338', woodDark: '#694423', cloth: '#B86B2B', clothAlt: '#7D421C',
            linen: '#F0E4CC', fur: '#C9B293', iron: '#3F454E', brass: '#CFA049', glow: '#FFA93A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bedW: bedWidth * S,
        bedD: 2.08 * S,
        legClearY: 0.09 * S,
        railH: 0.23 * S,
        frameTopY: 0.32 * S,
        mattressH: 0.20 * S,
        seatY: 0.48 * S,
        postInset: 0.075 * S,
        rPost: 0.056 * S,
        headboardTopY: 1.18 * S,
        footboardTopY: 0.70 * S,
        headPostH: hasCanopy ? 2.02 * S : 1.24 * S,
        footPostH: hasCanopy ? 2.02 * S : 0.78 * S,
        canopyY: 2.02 * S,
        drawerW: Math.min((bedWidth - 0.30) * S, 1.12 * S),
        drawerH: 0.165 * S,
        drawerD: 0.60 * S,
        drawerStroke: 0.36 * S
    });

    const matWood = makeMat('mat_bed_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matWoodDark = makeMat('mat_bed_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.75, metalness: 0.03 });
    const matCloth = makeMat('mat_bed_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matClothAlt = makeMat('mat_bed_cloth_alt', 'secondary_trim', { color: pal.clothAlt, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matLinen = makeMat('mat_bed_linen', 'primary_surface', { color: pal.linen, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold' });
    const matFur = makeMat('mat_bed_fur', 'secondary_trim', { color: pal.fur, roughness: 0.90, metalness: 0.01, microKind: 'cloth' });
    const matIron = makeMat('mat_bed_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_bed_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matGlass = makeMat('mat_bed_lantern_glass', 'glass_clear', {
        color: '#FFF2D6', roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bed_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_bed_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: pal.brass, accentColor: pal.linen
        });
    }, { width: 256, height: 256, roughness: 0.44, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bed_wood) matByName.mat_bed_wood.color.set(p.wood);
        if (matByName.mat_bed_wood_dark) matByName.mat_bed_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bed_cloth) matByName.mat_bed_cloth.color.set(p.cloth);
        if (matByName.mat_bed_cloth_alt) matByName.mat_bed_cloth_alt.color.set(p.clothAlt);
        if (matByName.mat_bed_linen) matByName.mat_bed_linen.color.set(p.linen);
        if (matByName.mat_bed_fur) matByName.mat_bed_fur.color.set(p.fur);
        if (matByName.mat_bed_iron) matByName.mat_bed_iron.color.set(p.iron);
        if (matByName.mat_bed_brass) matByName.mat_bed_brass.color.set(p.brass);
        if (matByName.mat_bed_lantern_glow) {
            matByName.mat_bed_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_bed_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_bed_lantern_glow, g, 1.65);
        }
    });

    const postX = L.bedW * 0.5 - L.postInset;
    const postZ = L.bedD * 0.5 - L.postInset;
    const headZ = -postZ;
    const footZ = postZ;

    // --- 1. Four Turned Oak Corner Posts & Brass Finials ---
    const buildPostGeo = (h) => makeLatheProfile([
        [0, 0],
        [L.rPost * 0.92, 0],
        [L.rPost * 1.06, 0.06 * S],
        [L.rPost * 0.82, 0.12 * S],
        [L.rPost * 0.96, L.frameTopY],
        [L.rPost * 1.12, L.frameTopY + 0.08 * S],
        [L.rPost * 0.78, L.frameTopY + 0.16 * S],
        [L.rPost * 0.88, h * 0.62],
        [L.rPost * 1.04, h * 0.68],
        [L.rPost * 0.76, h * 0.75],
        [L.rPost * 0.84, h - 0.05 * S],
        [L.rPost * 0.98, h],
        [0, h]
    ], 12);

    const headPostGeo = buildPostGeo(L.headPostH);
    const footPostGeo = hasCanopy ? headPostGeo : buildPostGeo(L.footPostH);
    const finialGeo = makeLatheProfile([
        [0, 0],
        [L.rPost * 0.72, 0],
        [L.rPost * 0.42, 0.03 * S],
        [L.rPost * 0.80, 0.08 * S],
        [L.rPost * 0.58, 0.13 * S],
        [L.rPost * 0.18, 0.165 * S],
        [0, 0.175 * S]
    ], 10);
    const footBandGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.08, 0], [L.rPost * 1.08, 0.045 * S], [0, 0.045 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const isFront = sz > 0;
            const pH = isFront ? L.footPostH : L.headPostH;
            const px = sx * postX;
            const pz = sz * postZ;
            const post = markNamedPart(makeMesh(`bed_post_${tag}`, isFront ? footPostGeo : headPostGeo, matWood));
            post.position.set(px, 0, pz);
            const band = makeMesh(`bed_post_band_${tag}`, footBandGeo, matIron);
            band.position.set(px, 0.008 * S, pz);
            const finial = makeMesh(`bed_post_finial_${tag}`, finialGeo, matBrass);
            finial.position.set(px, pH - 0.010 * S, pz);
            animGroup.add(post, band, finial);
        }
    }
    if (!hasCanopy) footPostGeo.dispose();
    headPostGeo.dispose();
    finialGeo.dispose();
    footBandGeo.dispose();

    // --- 2. Frame Side Rails, Slat Deck, Corner Iron Brackets & Footboard ---
    const railMidY = L.legClearY + L.railH * 0.5;
    const innerSpanX = L.bedW - 2 * L.postInset;
    const innerSpanZ = L.bedD - 2 * L.postInset;

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rx = sx * postX;
        const sideRail = markNamedPart(makeMesh(`bed_side_rail_${tag}`, makeRoundedBox(0.068 * S, L.railH, innerSpanZ + 0.02 * S, 0.012 * S, 2, sm), matWood));
        sideRail.position.set(rx, railMidY, 0);
        const sideTrim = makeMesh(`bed_side_trim_${tag}`, makeRoundedBox(0.084 * S, 0.036 * S, innerSpanZ - 0.06 * S, 0.008 * S, 1, 2.5), matWoodDark);
        sideTrim.position.set(rx, L.legClearY + 0.022 * S, 0);
        animGroup.add(sideRail, sideTrim);

        for (const sz of [-1, 1]) {
            const bTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
            const bracket = makeMesh(`bed_iron_bracket_${bTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.062 * S, 0.14 * S, 0.006 * S, 1, 2.6)), matIron);
            bracket.position.set(rx, railMidY, sz * (postZ - 0.09 * S));
            const stud = makeMesh(`bed_bracket_stud_${bTag}`, new THREE.SphereGeometry(0.013 * S, 6, 5), matBrass);
            stud.position.set(rx + sx * 0.044 * S, railMidY, sz * (postZ - 0.11 * S));
            animGroup.add(bracket, stud);
        }
    }

    const deckPlank = makeMesh('bed_slat_deck', makeRoundedBox(innerSpanX - 0.04 * S, 0.042 * S, innerSpanZ - 0.06 * S, 0.008 * S, 1, 2.5), matWoodDark);
    deckPlank.position.set(0, L.frameTopY - 0.032 * S, 0);
    animGroup.add(deckPlank);

    // Footboard above the drawer bay
    const footPanelH = L.footboardTopY - (L.frameTopY - 0.03 * S);
    const footPanelY = L.frameTopY - 0.03 * S + footPanelH * 0.5;
    const footPanel = markNamedPart(makeMesh('bed_footboard_panel', makeRecessedPanel(innerSpanX - 0.04 * S, footPanelH, 0.056 * S, 0.055 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }), matWood));
    footPanel.position.set(0, footPanelY, footZ);
    const footCap = makeMesh('bed_footboard_cap', bakeConvexEdgeHighlight(makeRoundedBox(innerSpanX + 0.01 * S, 0.052 * S, 0.088 * S, 0.014 * S, 2, sm)), matWoodDark);
    footCap.position.set(0, L.footboardTopY + 0.012 * S, footZ);
    animGroup.add(footPanel, footCap);

    // Drawer bay side cheeks so under-bed frame stays solid when drawer slides open
    for (const sx of [-1, 1]) {
        const cheekX = sx * (L.drawerW * 0.5 + 0.032 * S);
        const cheek = makeMesh(`bed_drawer_cheek_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, L.railH - 0.02 * S, L.drawerD + 0.04 * S, 0.006 * S, 1, 2.5), matWoodDark);
        cheek.position.set(cheekX, railMidY, footZ - L.drawerD * 0.5 - 0.02 * S);
        animGroup.add(cheek);
    }

    // --- 3. Sculpted Double-Sided Headboard + Heraldic Crest ---
    const headPanelH = L.headboardTopY - L.legClearY;
    const headPanelY = L.legClearY + headPanelH * 0.5;
    const headCore = markNamedPart(makeMesh('bed_headboard_core', makeRoundedBox(innerSpanX - 0.02 * S, headPanelH, 0.044 * S, 0.010 * S, 2, sm), matWoodDark));
    headCore.position.set(0, headPanelY, headZ);
    const headFront = markNamedPart(makeMesh('bed_headboard_front', makeRecessedPanel(innerSpanX - 0.08 * S, headPanelH - 0.08 * S, 0.030 * S, 0.065 * S, 0.014 * S, 0.007 * S, { upAxis: '+z' }), matWood));
    headFront.position.set(0, headPanelY + 0.02 * S, headZ + 0.031 * S);
    const headBack = markNamedPart(makeMesh('bed_headboard_back', makeRecessedPanel(innerSpanX - 0.08 * S, headPanelH - 0.08 * S, 0.030 * S, 0.065 * S, 0.014 * S, 0.007 * S, { upAxis: '-z' }), matWood));
    headBack.position.set(0, headPanelY + 0.02 * S, headZ - 0.031 * S);
    animGroup.add(headCore, headFront, headBack);

    // Shaped Gothic arch crest beam along headboard top
    const crestHalfW = innerSpanX * 0.50;
    const crestPts = [
        [-crestHalfW, 0],
        [-crestHalfW, 0.065 * S],
        [-crestHalfW * 0.38, 0.085 * S],
        [0, 0.165 * S],
        [crestHalfW * 0.38, 0.085 * S],
        [crestHalfW, 0.065 * S],
        [crestHalfW, 0]
    ];
    const headArch = markNamedPart(makeMesh('bed_headboard_arch', bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.086 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 })), matWoodDark));
    headArch.position.set(0, L.headboardTopY - 0.012 * S, headZ);
    animGroup.add(headArch);

    // Rear iron reinforcement straps & bolts on headboard back (-Z)
    for (const rowY of [L.frameTopY + 0.14 * S, L.headboardTopY - 0.22 * S]) {
        const rearStrap = makeMesh(`bed_head_rear_strap_${rowY > 0.7 * S ? 'top' : 'bot'}`, bakeConvexEdgeHighlight(makeRoundedBox(innerSpanX - 0.14 * S, 0.038 * S, 0.018 * S, 0.005 * S, 1, 2.6)), matIron);
        rearStrap.position.set(0, rowY, headZ - 0.050 * S);
        animGroup.add(rearStrap);
        for (const bx of [-innerSpanX * 0.36, 0, innerSpanX * 0.36]) {
            const bolt = makeMesh(`bed_head_rear_bolt_${Math.round(rowY * 100)}_${Math.round(bx * 100)}`, new THREE.SphereGeometry(0.012 * S, 6, 5), matBrass);
            bolt.position.set(bx, rowY, headZ - 0.059 * S);
            animGroup.add(bolt);
        }
    }

    // Heraldic crest plaque mounted strictly proud of headboard front panel
    const crestPlaque = markNamedPart(makeMesh('bed_head_crest_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, 0.026 * S, 0.010 * S, 2, 2.5)), matBrass));
    mountOnBounds(crestPlaque, headFront, '+z', 0.003 * S, [0, 0.16 * S, 0], animGroup);
    mountSurfaceDecal('bed_head_crest_decal', crestPlaque, matHeraldry, [0.19 * S, 0.21 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // --- 4. Articulated Under-Bed Storage Drawer (prismatic_slide) ---
    const drawerY = L.legClearY + L.drawerH * 0.5 + 0.012 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_storage_pivot', animGroup, [0, drawerY, footZ - 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_storage_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('bed_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('bed_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.032 * S, L.drawerH + 0.018 * S, 0.030 * S, 0.009 * S, 2, sm)), matWood);
    drawerFront.position.set(0, 0, 0.012 * S);
    drawerOff.add(drawerBox, drawerFront);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * L.drawerW * 0.28;
        const backplate = makeMesh(`bed_drawer_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.6)), matIron);
        backplate.position.set(px, 0, 0.028 * S);
        const pullRing = makeMesh(`bed_drawer_pull_${tag}`, new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12), matBrass);
        pullRing.position.set(px, -0.012 * S, 0.038 * S);
        drawerOff.add(backplate, pullRing);
    }

    // Interior folded linen & leather ledger inside the sliding drawer
    const foldedLinen = makeMesh('bed_drawer_folded_linen', makeRoundedBox(L.drawerW * 0.44, 0.075 * S, L.drawerD * 0.56, 0.022 * S, 2, 2.2), matLinen);
    foldedLinen.position.set(-L.drawerW * 0.18, -L.drawerH * 0.5 + 0.055 * S, -L.drawerD * 0.48);
    foldedLinen.rotation.y = (rand() - 0.5) * 0.08;
    const spareRoll = makeMesh('bed_drawer_spare_cloth', makeRoundedBox(L.drawerW * 0.30, 0.062 * S, L.drawerD * 0.44, 0.020 * S, 2, 2.2), matClothAlt);
    spareRoll.position.set(L.drawerW * 0.22, -L.drawerH * 0.5 + 0.048 * S, -L.drawerD * 0.46);
    spareRoll.rotation.y = 0.14;
    drawerOff.add(foldedLinen, spareRoll);

    // --- 5. Plump Mattress, Quilted Duvet, Asymmetric Fur Throw & Pillows ---
    const mattW = innerSpanX - 0.06 * S;
    const mattD = innerSpanZ - 0.08 * S;
    const mattress = markNamedPart(makeMesh('bed_mattress', makeRoundedBox(mattW, L.mattressH, mattD, 0.072 * S, 3, 2.15), matLinen));
    mattress.position.set(0, L.seatY - L.mattressH * 0.5, 0);
    animGroup.add(mattress);

    const quiltD = mattD * 0.70;
    const quiltZ = mattD * 0.5 - quiltD * 0.5 + 0.012 * S;
    const quilt = markNamedPart(makeMesh('bed_quilt_duvet', makeRoundedBox(mattW + 0.045 * S, L.mattressH * 0.88, quiltD, 0.068 * S, 3, 2.1), matCloth));
    quilt.position.set(0, L.seatY - L.mattressH * 0.34, quiltZ);
    const quiltCuff = makeMesh('bed_quilt_cuff', makeRoundedBox(mattW + 0.058 * S, 0.082 * S, 0.19 * S, 0.036 * S, 3, 2.15), matClothAlt);
    quiltCuff.position.set(0, L.seatY + 0.015 * S, quiltZ - quiltD * 0.5 + 0.075 * S);
    quiltCuff.rotation.x = -0.08;
    animGroup.add(quilt, quiltCuff);

    // Asymmetric draped fur runner across the foot-right corner
    const throwRunner = markNamedPart(makeMesh('bed_fur_throw', makeRoundedBox(mattW * 0.62, 0.048 * S, 0.38 * S, 0.022 * S, 2, 2.15), matFur));
    throwRunner.position.set(-mattW * 0.16, L.seatY + 0.042 * S, footZ - 0.34 * S);
    throwRunner.rotation.set(0.03, 0.14, 0.02);
    animGroup.add(throwRunner);

    // Sleeping pillows & central royal bolster
    const pillowCount = bedWidth >= 1.35 ? 2 : 1;
    const pillowW = pillowCount === 2 ? mattW * 0.41 : mattW * 0.62;
    for (let i = 0; i < pillowCount; i++) {
        const px = pillowCount === 2 ? (i === 0 ? -mattW * 0.23 : mattW * 0.23) : 0;
        const pillow = markNamedPart(makeMesh(`bed_pillow_${i + 1}`, makeRoundedBox(pillowW, 0.165 * S, 0.34 * S, 0.068 * S, 3, 2.05), matLinen));
        pillow.position.set(px, L.seatY + 0.095 * S, headZ + 0.24 * S);
        pillow.rotation.set(0.42, (i === 0 ? 0.06 : -0.06), (rand() - 0.5) * 0.04);
        animGroup.add(pillow);
    }

    const rBolster = 0.072 * S;
    const bolsterLen = Math.min(mattW * 0.44, 0.58 * S);
    const bolsterGeo = makeLatheProfile([
        [0, -bolsterLen * 0.5],
        [rBolster * 0.72, -bolsterLen * 0.46],
        [rBolster, -bolsterLen * 0.32],
        [rBolster * 1.04, 0],
        [rBolster, bolsterLen * 0.32],
        [rBolster * 0.72, bolsterLen * 0.46],
        [0, bolsterLen * 0.5]
    ], 12);
    const bolster = markNamedPart(makeMesh('bed_royal_bolster', bolsterGeo, matClothAlt));
    bolster.rotation.z = Math.PI * 0.5;
    bolster.position.set(0, L.seatY + 0.088 * S, headZ + 0.44 * S);
    animGroup.add(bolster);
    bolsterGeo.dispose();

    for (const sx of [-1, 1]) {
        const tassel = makeMesh(`bed_bolster_tassel_${sx > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.022 * S, 7, 6), matBrass);
        tassel.position.set(sx * (bolsterLen * 0.5 + 0.010 * S), L.seatY + 0.088 * S, headZ + 0.44 * S);
        animGroup.add(tassel);
    }

    // --- 6. Optional Four-Poster Canopy Tester, Pleated Valances & Corner Drapes ---
    if (hasCanopy) {
        const beamH = 0.095 * S;
        const beamY = L.canopyY - beamH * 0.5 - 0.015 * S;
        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            const beam = markNamedPart(makeMesh(`bed_canopy_beam_${tag}`, makeRoundedBox(innerSpanX + 0.06 * S, beamH, 0.078 * S, 0.012 * S, 2, sm), matWoodDark));
            beam.position.set(0, beamY, sz * postZ);
            const valance = makeMesh(`bed_canopy_valance_${tag}`, makeSubdividedSheet(innerSpanX - 0.02 * S, 0.22 * S, 0.018 * S, {
                segX: 14, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 1.02, pleatAmp: 0.014 * S, pleatCount: 6
            }), matCloth);
            valance.position.set(0, beamY - beamH * 0.5 - 0.095 * S, sz * (postZ + 0.044 * S));
            if (sz < 0) valance.rotation.y = Math.PI;
            animGroup.add(beam, valance);
        }

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const sBeam = markNamedPart(makeMesh(`bed_canopy_side_beam_${tag}`, makeRoundedBox(0.078 * S, beamH, innerSpanZ + 0.06 * S, 0.012 * S, 2, sm), matWoodDark));
            sBeam.position.set(sx * postX, beamY, 0);
            const sValance = makeMesh(`bed_canopy_side_valance_${tag}`, makeSubdividedSheet(innerSpanZ - 0.02 * S, 0.22 * S, 0.018 * S, {
                segX: 16, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 1.02, pleatAmp: 0.014 * S, pleatCount: 8
            }), matCloth);
            sValance.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            sValance.position.set(sx * (postX + 0.044 * S), beamY - beamH * 0.5 - 0.095 * S, 0);
            animGroup.add(sBeam, sValance);
        }

        // Recessed canopy tester ceiling cloth
        const testerRoof = markNamedPart(makeMesh('bed_canopy_tester', makeRoundedBox(innerSpanX - 0.04 * S, 0.036 * S, innerSpanZ - 0.04 * S, 0.012 * S, 2, 2.4), matClothAlt));
        testerRoof.position.set(0, beamY + 0.018 * S, 0);
        animGroup.add(testerRoof);

        // Tied-back sculpted corner curtains hugging the rear headboard posts
        const drapeH = beamY - L.frameTopY - 0.02 * S;
        const drapeGeo = makeLatheProfile([
            [0, 0],
            [0.088 * S, 0],
            [0.076 * S, drapeH * 0.22],
            [0.042 * S, drapeH * 0.42],
            [0.068 * S, drapeH * 0.68],
            [0.082 * S, drapeH],
            [0, drapeH]
        ], 10, [1.0, 1.0, 0.85]);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const dx = sx * (postX - 0.055 * S);
            const dz = headZ + 0.095 * S;
            const drape = markNamedPart(makeMesh(`bed_curtain_drape_${tag}`, drapeGeo, matCloth));
            drape.position.set(dx, L.frameTopY + 0.01 * S, dz);
            const tieBand = makeMesh(`bed_curtain_tie_${tag}`, new THREE.TorusGeometry(0.048 * S, 0.010 * S, 6, 12), matBrass);
            tieBand.rotation.x = Math.PI * 0.5;
            tieBand.position.set(dx, L.frameTopY + drapeH * 0.42, dz);
            animGroup.add(drape, tieBand);
        }
        drapeGeo.dispose();
    }

    // --- 7. Wrought-Iron Bedside Candle Lantern (Localized Night Mode Accent) ---
    const lanternPostX = postX;
    const lanternPostZ = hasCanopy ? footZ : headZ;
    const lanternHookY = hasCanopy ? (L.canopyY - 0.34 * S) : (L.headPostH - 0.16 * S);
    const lanternX = lanternPostX + 0.19 * S;
    const lanternZ = lanternPostZ + (hasCanopy ? 0.05 * S : 0.14 * S);
    const lanternCenterY = lanternHookY - 0.15 * S;

    makeStrutBetween('bed_lantern_arm', [lanternPostX, lanternHookY, lanternPostZ], [lanternX, lanternHookY, lanternZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('bed_lantern_brace', [lanternPostX, lanternHookY - 0.14 * S, lanternPostZ], [lanternX - 0.05 * S, lanternHookY, lanternZ], 0.008 * S, matIron, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('bed_lantern_chain', [lanternX, lanternHookY, lanternZ], [lanternX, lanternCenterY + 0.085 * S, lanternZ], 0.006 * S, matBrass, { parent: animGroup, embed: 0.008 * S });

    const lanternCapGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.052 * S, 0.042 * S], [0.018 * S, 0.064 * S], [0, 0.068 * S]], 8);
    const lanternCap = markNamedPart(makeMesh('bed_lantern_cap', lanternCapGeo, matIron));
    lanternCap.position.set(lanternX, lanternCenterY + 0.052 * S, lanternZ);
    const lanternBase = makeMesh('bed_lantern_base', makeRoundedBox(0.115 * S, 0.024 * S, 0.115 * S, 0.006 * S, 1, 2.5), matIron);
    lanternBase.position.set(lanternX, lanternCenterY - 0.062 * S, lanternZ);
    const lanternGlass = makeMesh('bed_lantern_glass', makeRoundedBox(0.092 * S, 0.108 * S, 0.092 * S, 0.008 * S, 1, 2.5), matGlass, false);
    lanternGlass.position.set(lanternX, lanternCenterY - 0.002 * S, lanternZ);
    const lanternFlame = markNamedPart(makeMesh('bed_lantern_flame', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false));
    lanternFlame.scale.set(0.85, 1.45, 0.85);
    lanternFlame.position.set(lanternX, lanternCenterY - 0.008 * S, lanternZ);
    animGroup.add(lanternCap, lanternBase, lanternGlass, lanternFlame);
    lanternCapGeo.dispose();

    // --- 8. Standard Sockets & Analytical Colliders ---
    addSocket('seat_point', animGroup, [0, L.seatY, 0.06 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('tabletop_center', animGroup, [0, L.seatY + 0.04 * S, 0.28 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([mattress, deckPlank, footPanel], { name: 'col_bed_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([headCore, headArch], { name: 'col_bed_headboard', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}