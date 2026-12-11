// Asset: carved_mahogany_wardrobe | Pack: interior | OpenPoly3D V1.0 Recipe
// Heirloom carved mahogany double-door armoire with recessed hanging bay, beveled mirrors, sliding base drawer, and optional pediment crown.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (door_l_pivot, door_r_pivot, drawer_bottom_pivot)

export const meta = {
    id: 'carved_mahogany_wardrobe',
    name: 'Carved Mahogany Wardrobe',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['wardrobe', 'armoire', 'mahogany', 'carved', 'furniture', 'interior', 'bedroom', 'vintage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_mahogany', options: ['royal_mahogany', 'antique_walnut', 'ebony_gilded'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.24, min: 1.06, max: 1.46, step: 0.08 },
        hasCrownPediment: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Mahogany Armoire', values: { colorway: 'royal_mahogany', accentColor: '', widthSpan: 1.24, hasCrownPediment: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Walnut Closet', values: { colorway: 'antique_walnut', accentColor: '', widthSpan: 1.06, hasCrownPediment: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Gilded Open', values: { colorway: 'ebony_gilded', accentColor: '', widthSpan: 1.46, hasCrownPediment: true, openAmount: 0.75, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Candlelit Dressing', values: { colorway: 'royal_mahogany', accentColor: '#FF9E2C', widthSpan: 1.32, hasCrownPediment: true, openAmount: 0.55, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Flat-Crown Classic', values: { colorway: 'antique_walnut', accentColor: '#D4A24C', widthSpan: 1.18, hasCrownPediment: false, openAmount: 0.25, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['carved_mahogany_vanity', 'tufted_velvet_armchair', 'heirloom_four_poster_bed', 'brass_standing_mirror'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_mahogany', 'antique_walnut', 'ebony_gilded'], 'royal_mahogany');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.06, 1.46, 1.24);
    const hasCrownPediment = options.hasCrownPediment !== undefined ? Boolean(options.hasCrownPediment) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCrownPediment, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_mahogany: { wood: '#6E2E24', darkWood: '#471B15', brass: '#D4A24C', cloth: '#2D4F63', clothAlt: '#B94348', mirror: '#C6DCE8', glow: '#FF9E2C' },
        antique_walnut: { wood: '#7B5133', darkWood: '#4E311D', brass: '#C79B52', cloth: '#3B6E52', clothAlt: '#D8C7A8', mirror: '#CEDCE3', glow: '#FFB84D' },
        ebony_gilded: { wood: '#352D2C', darkWood: '#1F1A1A', brass: '#E2B659', cloth: '#7A2939', clothAlt: '#D9C8B4', mirror: '#BDD4E4', glow: '#FFAA3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
    const glowHex = resolveHex(accentColor, pal.glow);

    const legH = 0.14 * S;
    const plinthH = 0.095 * S;
    const drawerBayH = 0.34 * S;
    const upperH = 1.42 * S;
    const corniceH = 0.095 * S;
    const cabW = widthSpan * S;
    const cabD = 0.60 * S;
    const wallThick = 0.048 * S;
    const pilasterW = 0.068 * S;
    const doorGap = 0.008 * S;
    const doorAreaW = cabW - pilasterW * 2 - 0.012 * S;
    const doorW = (doorAreaW - doorGap) * 0.5;
    const doorH = upperH - 0.045 * S;
    const doorThick = 0.036 * S;
    const drawerBayY = legH + plinthH + drawerBayH * 0.5;
    const upperCenterY = legH + plinthH + drawerBayH + upperH * 0.5;
    const corniceBaseY = legH + plinthH + drawerBayH + upperH;

    const L = strictLayout({
        S, cabW, cabD, legH, plinthH, drawerBayH, upperH, corniceH,
        wallThick, pilasterW, doorGap, doorAreaW, doorW, doorH, doorThick,
        drawerBayY, upperCenterY, corniceBaseY,
        topDeckY: corniceBaseY + corniceH,
        drawerW: cabW - wallThick * 2 - 0.024 * S,
        drawerH: drawerBayH - 0.056 * S,
        drawerD: cabD - wallThick - 0.05 * S,
        drawerStroke: 0.30 * S,
        doorHingeX: doorAreaW * 0.5,
        doorHingeZ: cabD * 0.5 + 0.004 * S,
        maxDoorOpenDeg: 112,
        rRail: 0.014 * S,
        rHinge: 0.011 * S,
        rFinial: 0.026 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_wardrobe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.64, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_wardrobe_dark', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_wardrobe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matCloth = makeMat('mat_wardrobe_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.01,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matClothAlt = makeMat('mat_wardrobe_cloth_alt', 'cloth_accent', {
        color: pal.clothAlt, roughness: 0.86, metalness: 0.01,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matMirror = makeMat('mat_wardrobe_mirror', 'glass_clear', {
        color: pal.mirror, roughness: 0.08, metalness: 0.44, hdrMetalness: 0.86,
        transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_wardrobe_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalCarving = makeCanvasDecal('mat_wardrobe_carving_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx.strokeStyle = '#E5BE67';
        ctx.lineWidth = w * 0.028;
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.lineWidth = w * 0.016;
        ctx.strokeRect(w * 0.14, h * 0.14, w * 0.72, h * 0.72);
        ctx.fillStyle = '#D9AA4E';
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx + Math.cos(ang) * w * 0.15, cy + Math.sin(ang) * h * 0.15);
            ctx.rotate(ang);
            ctx.beginPath();
            ctx.ellipse(0, 0, w * 0.11, h * 0.045, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.085, 0, Math.PI * 2);
        ctx.fillStyle = '#F2D07D';
        ctx.fill();
        ctx.strokeStyle = '#6A3E1A';
        ctx.lineWidth = w * 0.014;
        ctx.stroke();
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.45, alphaTest: 0.25 });

    const decalCrest = makeCanvasDecal('mat_wardrobe_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx.fillStyle = '#532119';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E7C168';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#DFB153';
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx + Math.cos(ang) * w * 0.22, cy + Math.sin(ang) * h * 0.22);
            ctx.rotate(ang);
            ctx.beginPath();
            ctx.ellipse(0, 0, w * 0.11, h * 0.04, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.12, 0, Math.PI * 2);
        ctx.fillStyle = '#F6DA8B';
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.52, clipCircle: true, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wardrobe_wood) matByName.mat_wardrobe_wood.color.set(p.wood);
        if (matByName.mat_wardrobe_dark) matByName.mat_wardrobe_dark.color.set(p.darkWood);
        if (matByName.mat_wardrobe_brass) matByName.mat_wardrobe_brass.color.set(p.brass);
        if (matByName.mat_wardrobe_cloth) matByName.mat_wardrobe_cloth.color.set(p.cloth);
        if (matByName.mat_wardrobe_cloth_alt) matByName.mat_wardrobe_cloth_alt.color.set(p.clothAlt);
        if (matByName.mat_wardrobe_mirror) matByName.mat_wardrobe_mirror.color.set(p.mirror);
        if (matByName.mat_wardrobe_glow) {
            matByName.mat_wardrobe_glow.color.set(g);
            setDayEmissive(matByName.mat_wardrobe_glow, g, 0.18);
            setNightEmissive(matByName.mat_wardrobe_glow, g, 1.55);
        }
    });

    // 1. Turned Bun Feet & Stepped Plinth Base
    const footGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.048 * S, 0.028 * S], [0.056 * S, 0.068 * S],
        [0.044 * S, 0.105 * S], [0.036 * S, 0.125 * S], [0.050 * S, L.legH + 0.016 * S], [0, L.legH + 0.016 * S]
    ], 14);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.036 * S, 0.022 * S], [0.028 * S, 0.032 * S], [0, 0.032 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.cabW * 0.5 - 0.095 * S);
            const fz = sz * (L.cabD * 0.5 - 0.085 * S);
            const foot = markNamedPart(makeMesh(`wardrobe_foot_${tag}`, footGeo, matDarkWood));
            foot.position.set(fx, 0, fz);
            const fer = makeMesh(`wardrobe_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(fx, 0, fz);
            animGroup.add(foot, fer);
        }
    }
    footGeo.dispose();
    ferruleGeo.dispose();

    const plinthLow = markNamedPart(makeMesh('wardrobe_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.052 * S, L.plinthH * 0.62, L.cabD + 0.046 * S, 0.014 * S, 2, L.smoothness)), matDarkWood));
    plinthLow.position.set(0, L.legH + L.plinthH * 0.31, 0);
    const plinthLip = makeMesh('wardrobe_plinth_molding', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, L.plinthH * 0.42, L.cabD + 0.022 * S, 0.010 * S, 2, L.smoothness)), matWood);
    plinthLip.position.set(0, L.legH + L.plinthH * 0.80, 0);
    animGroup.add(plinthLow, plinthLip);

    // 2. Lower Drawer Bay (True Recessed Cavity) & Sliding Base Drawer
    const drawerBayShell = markNamedPart(makeMesh('wardrobe_drawer_bay', makeRecessedPanel(L.cabW, L.drawerBayH, L.cabD, L.wallThick, L.cabD - L.wallThick, 0.010 * S, { upAxis: '+z' }), matWood));
    drawerBayShell.position.set(0, L.drawerBayY, 0);
    animGroup.add(drawerBayShell);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_bottom_pivot', animGroup, [0, L.drawerBayY, L.cabD * 0.5 - 0.018 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_bottom_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('wardrobe_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matDarkWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('wardrobe_drawer_front', bakeConvexEdgeHighlight(makeRecessedPanel(L.drawerW + 0.024 * S, L.drawerH + 0.014 * S, 0.032 * S, 0.034 * S, 0.012 * S, 0.008 * S, { upAxis: '+z' })), matWood);
    drawerFront.position.set(0, 0, 0.012 * S);
    drawerOff.add(drawerBox, drawerFront);

    for (const sgn of [-1, 1]) {
        const px = sgn * L.drawerW * 0.27;
        const backplate = makeMesh(`drawer_pull_plate_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, 0.010 * S, 0.005 * S, 1, 2.5)), matBrass);
        backplate.position.set(px, 0, 0.030 * S);
        const bailGeo = makeTaperedTube([
            [px - 0.028 * S, 0.002 * S, 0.034 * S],
            [px - 0.024 * S, -0.022 * S, 0.052 * S],
            [px, -0.028 * S, 0.056 * S],
            [px + 0.024 * S, -0.022 * S, 0.052 * S],
            [px + 0.028 * S, 0.002 * S, 0.034 * S]
        ], 0.0065 * S, 12, 8);
        const bail = makeMesh(`drawer_pull_bail_${sgn > 0 ? 'l' : 'r'}`, bailGeo, matBrass);
        drawerOff.add(backplate, bail);
        bailGeo.dispose();
    }

    const linenFoldA = makeMesh('drawer_folded_linen_a', makeRoundedBox(L.drawerW * 0.36, 0.058 * S, L.drawerD * 0.54, 0.018 * S, 2, 2.2), matClothAlt);
    linenFoldA.position.set(-L.drawerW * 0.22, -L.drawerH * 0.14, -L.drawerD * 0.48);
    linenFoldA.rotation.y = (rand() - 0.5) * 0.08;
    const linenFoldB = makeMesh('drawer_folded_linen_b', makeRoundedBox(L.drawerW * 0.32, 0.048 * S, L.drawerD * 0.48, 0.016 * S, 2, 2.2), matCloth);
    linenFoldB.position.set(L.drawerW * 0.20, -L.drawerH * 0.18, -L.drawerD * 0.50);
    linenFoldB.rotation.y = (rand() - 0.5) * 0.08;
    drawerOff.add(linenFoldA, linenFoldB);

    // 3. Upper Wardrobe Carcass (True Hollow Recessed Interior), Pilasters, Side & Back Paneling
    const midBelt = makeMesh('wardrobe_waist_molding', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.028 * S, 0.032 * S, L.cabD + 0.024 * S, 0.009 * S, 2, L.smoothness)), matDarkWood);
    midBelt.position.set(0, L.legH + L.plinthH + L.drawerBayH, 0);
    animGroup.add(midBelt);

    const upperCarcass = markNamedPart(makeMesh('wardrobe_upper_carcass', makeRecessedPanel(L.cabW, L.upperH, L.cabD, L.wallThick, L.cabD - L.wallThick, 0.012 * S, { upAxis: '+z' }), matWood));
    upperCarcass.position.set(0, L.upperCenterY, 0);
    animGroup.add(upperCarcass);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.cabW * 0.5 - L.pilasterW * 0.5 + 0.006 * S);
        const pilaster = markNamedPart(makeMesh(`wardrobe_pilaster_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.upperH - 0.04 * S, 0.034 * S, 0.010 * S, 2, L.smoothness)), matWood));
        pilaster.position.set(px, L.upperCenterY, L.cabD * 0.5 + 0.006 * S);
        const flute = makeMesh(`wardrobe_pilaster_flute_${tag}`, makeRoundedBox(L.pilasterW * 0.34, L.upperH - 0.22 * S, 0.012 * S, 0.004 * S, 1, 2.5), matDarkWood);
        flute.position.set(px, L.upperCenterY, L.cabD * 0.5 + 0.022 * S);
        const cap = makeMesh(`wardrobe_pilaster_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.016 * S, 0.058 * S, 0.048 * S, 0.010 * S, 2, 2.4)), matBrass);
        cap.position.set(px, L.corniceBaseY - 0.042 * S, L.cabD * 0.5 + 0.010 * S);
        const base = makeMesh(`wardrobe_pilaster_base_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.014 * S, 0.052 * S, 0.044 * S, 0.009 * S, 2, 2.4)), matDarkWood);
        base.position.set(px, L.legH + L.plinthH + L.drawerBayH + 0.040 * S, L.cabD * 0.5 + 0.008 * S);
        animGroup.add(pilaster, flute, cap, base);

        const sidePanel = makeMesh(`wardrobe_side_wainscot_${tag}`, makeRecessedPanel(0.022 * S, L.upperH - 0.14 * S, L.cabD - 0.12 * S, 0.045 * S, 0.012 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matDarkWood);
        sidePanel.position.set(sgn * (L.cabW * 0.5 + 0.005 * S), L.upperCenterY, 0);
        animGroup.add(sidePanel);
    }

    // Rear Paneling & Brass Vent Louver (BACK 3/4 polish)
    const rearPanel = markNamedPart(makeMesh('wardrobe_rear_panel', makeRecessedPanel(L.cabW - 0.10 * S, L.upperH + L.drawerBayH - 0.10 * S, 0.022 * S, 0.055 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' }), matDarkWood));
    rearPanel.position.set(0, L.legH + L.plinthH + (L.upperH + L.drawerBayH) * 0.5, -L.cabD * 0.5 - 0.004 * S);
    const rearStile = makeMesh('wardrobe_rear_stile', makeRoundedBox(0.064 * S, L.upperH + L.drawerBayH - 0.16 * S, 0.018 * S, 0.006 * S, 1, 2.5), matWood);
    rearStile.position.set(0, L.legH + L.plinthH + (L.upperH + L.drawerBayH) * 0.5, -L.cabD * 0.5 - 0.010 * S);
    const rearVent = makeMesh('wardrobe_rear_vent_plate', bakeConvexEdgeHighlight(makeRecessedPanel(0.24 * S, 0.078 * S, 0.014 * S, 0.014 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' })), matBrass);
    rearVent.position.set(0, L.corniceBaseY - 0.18 * S, -L.cabD * 0.5 - 0.016 * S);
    animGroup.add(rearPanel, rearStile, rearVent);

    // 4. Interior Hat Shelf, Brass Hanging Rail, Stylized Coats, Hatbox & Night Sconce
    const innerW = L.cabW - L.wallThick * 2 - 0.012 * S;
    const innerD = L.cabD - L.wallThick - 0.04 * S;
    const shelfY = L.corniceBaseY - 0.34 * S;
    const hatShelf = markNamedPart(makeMesh('wardrobe_hat_shelf', makeRoundedBox(innerW, 0.028 * S, innerD, 0.007 * S, 1, 2.5), matDarkWood));
    hatShelf.position.set(0, shelfY, -0.01 * S);
    animGroup.add(hatShelf);

    const sconceBar = makeMesh('wardrobe_interior_sconce', makeRoundedBox(innerW * 0.62, 0.016 * S, 0.022 * S, 0.006 * S, 1, 2.4), matGlow, false);
    sconceBar.position.set(0, shelfY - 0.020 * S, innerD * 0.42);
    animGroup.add(sconceBar);

    const hatboxGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.115 * S, 0.13 * S], [0.122 * S, 0.135 * S], [0.122 * S, 0.175 * S], [0, 0.175 * S]
    ], 16);
    const hatbox = makeMesh('wardrobe_hatbox', hatboxGeo, matClothAlt);
    hatbox.position.set(-innerW * 0.24, shelfY + 0.014 * S, -0.02 * S);
    animGroup.add(hatbox);
    hatboxGeo.dispose();

    const railY = shelfY - 0.11 * S;
    makeStrutBetween('wardrobe_hanging_rail', [-innerW * 0.5, railY, 0.01 * S], [innerW * 0.5, railY, 0.01 * S], L.rRail, matBrass, { parent: animGroup, embed: 0.012 * S });

    const coatOffsets = [-innerW * 0.24, 0, innerW * 0.24];
    const coatMats = [matCloth, matClothAlt, matCloth];
    for (const [i, cx] of coatOffsets.entries()) {
        const coatH = (0.72 + (i === 1 ? 0.08 : 0)) * S;
        const hanger = makeMesh(`wardrobe_hanger_${i + 1}`, makeRoundedBox(0.018 * S, 0.045 * S, 0.30 * S, 0.007 * S, 1, 2.4), matDarkWood);
        hanger.position.set(cx, railY - 0.04 * S, 0.01 * S);
        const garment = makeMesh(`wardrobe_garment_${i + 1}`, makeRoundedBox(0.095 * S, coatH, 0.32 * S, 0.026 * S, 2, 2.2, 0.92), coatMats[i]);
        garment.position.set(cx, railY - 0.06 * S - coatH * 0.5, 0.01 * S);
        garment.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(hanger, garment);
    }

    // 5. Articulated Double Front Doors (Zeroed Pivots + Outward +Z Swing)
    const openRad = THREE.MathUtils.degToRad(openAmount * L.maxDoorOpenDeg);
    const hingeGeo = makeLatheProfile([
        [0, -0.032 * S], [L.rHinge, -0.032 * S], [L.rHinge * 1.25, -0.024 * S],
        [L.rHinge, 0.024 * S], [L.rHinge * 1.25, 0.032 * S], [0, 0.032 * S]
    ], 10);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const limitsY = sgn > 0 ? [0, L.maxDoorOpenDeg] : [-L.maxDoorOpenDeg, 0];
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * L.doorHingeX, L.upperCenterY, L.doorHingeZ], {
            role: `door_hinge_${tag}`, kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, sgn * openRad, 0] });

        const doorCenterX = -sgn * (L.doorW * 0.5);
        const doorLeaf = markNamedPart(makeMesh(`wardrobe_door_leaf_${tag}`, bakeConvexEdgeHighlight(makeRecessedPanel(L.doorW, L.doorH, L.doorThick, 0.048 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' })), matWood));
        doorLeaf.position.set(doorCenterX, 0, L.doorThick * 0.5);
        doorOff.add(doorLeaf);

        const mirrorW = L.doorW - 0.125 * S;
        const mirrorH = L.doorH * 0.54;
        const mirrorY = L.doorH * 0.14;
        const mirrorTrim = makeMesh(`door_mirror_frame_${tag}`, bakeConvexEdgeHighlight(makeRecessedPanel(mirrorW + 0.024 * S, mirrorH + 0.024 * S, 0.016 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' })), matBrass);
        mirrorTrim.position.set(doorCenterX, mirrorY, L.doorThick + 0.002 * S);
        const mirrorGlass = makeMesh(`door_mirror_glass_${tag}`, makeRoundedBox(mirrorW - 0.006 * S, mirrorH - 0.006 * S, 0.008 * S, 0.003 * S, 1, 2.6), matMirror, false);
        mirrorGlass.position.set(doorCenterX, mirrorY, L.doorThick + 0.004 * S);
        doorOff.add(mirrorTrim, mirrorGlass);

        const lowerPanelW = L.doorW - 0.13 * S;
        const lowerPanelH = L.doorH * 0.28;
        const lowerPanelY = -L.doorH * 0.30;
        const lowerCarvingBox = makeMesh(`door_lower_relief_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(lowerPanelW, lowerPanelH, 0.014 * S, 0.006 * S, 1, 2.5)), matDarkWood);
        lowerCarvingBox.position.set(doorCenterX, lowerPanelY, L.doorThick + 0.001 * S);
        doorOff.add(lowerCarvingBox);
        mountSurfaceDecal(`door_carving_decal_${tag}`, lowerCarvingBox, decalCarving, [lowerPanelW * 0.86, lowerPanelH * 0.86], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: doorOff
        });

        const handleX = -sgn * (L.doorW - 0.056 * S);
        const escutcheon = makeMesh(`door_escutcheon_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.095 * S, 0.010 * S, 0.005 * S, 1, 2.5)), matBrass);
        escutcheon.position.set(handleX, -0.04 * S, L.doorThick + 0.005 * S);
        const knobGeo = makeLatheProfile([
            [0, 0], [0.008 * S, 0], [0.009 * S, 0.016 * S], [0.018 * S, 0.028 * S], [0.016 * S, 0.040 * S], [0, 0.042 * S]
        ], 10);
        const knob = makeMesh(`door_knob_${tag}`, knobGeo, matBrass);
        knob.rotation.x = Math.PI * 0.5;
        knob.position.set(handleX, -0.025 * S, L.doorThick + 0.008 * S);
        doorOff.add(escutcheon, knob);
        knobGeo.dispose();

        for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
            const hMesh = makeMesh(`door_hinge_${tag}_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matBrass);
            hMesh.position.set(0, hy, 0.004 * S);
            doorOff.add(hMesh);
        }
    }
    hingeGeo.dispose();

    // 6. Stepped Crown Cornice & Optional Carved Pediment + Gilded Crest + Finials
    const corniceLow = markNamedPart(makeMesh('wardrobe_cornice_lower', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.056 * S, L.corniceH * 0.48, L.cabD + 0.052 * S, 0.012 * S, 2, L.smoothness)), matDarkWood));
    corniceLow.position.set(0, L.corniceBaseY + L.corniceH * 0.24, 0.006 * S);
    const corniceTop = markNamedPart(makeMesh('wardrobe_cornice_top', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.115 * S, L.corniceH * 0.54, L.cabD + 0.098 * S, 0.016 * S, 2, L.smoothness)), matWood));
    corniceTop.position.set(0, L.corniceBaseY + L.corniceH * 0.74, 0.010 * S);
    animGroup.add(corniceLow, corniceTop);

    if (hasCrownPediment) {
        const pedW = L.cabW * 0.78;
        const pedH = 0.18 * S;
        const pedPts = [
            [-pedW * 0.5, 0], [-pedW * 0.46, pedH * 0.42], [-pedW * 0.26, pedH * 0.78],
            [-pedW * 0.10, pedH * 0.96], [0, pedH], [pedW * 0.10, pedH * 0.96],
            [pedW * 0.26, pedH * 0.78], [pedW * 0.46, pedH * 0.42], [pedW * 0.5, 0]
        ];
        const pediment = markNamedPart(makeMesh('wardrobe_crown_pediment', bakeConvexEdgeHighlight(makeBeveledExtrude(pedPts, 0.052 * S, 0.010 * S, { axis: 'z', bevelSegments: 2 })), matWood));
        pediment.position.set(0, L.topDeckY - 0.008 * S, L.cabD * 0.5 - 0.012 * S);
        animGroup.add(pediment);

        const rMedallion = 0.068 * S;
        const crestGeo = makeLatheProfile([
            [0, 0], [rMedallion, 0], [rMedallion * 0.96, 0.018 * S], [rMedallion * 0.84, 0.026 * S], [0, 0.026 * S]
        ], 16);
        const crestMedallion = makeMesh('wardrobe_crest_medallion', crestGeo, matBrass);
        crestMedallion.rotation.x = Math.PI * 0.5;
        crestMedallion.position.set(0, L.topDeckY + pedH * 0.48, L.cabD * 0.5 + 0.018 * S);
        animGroup.add(crestMedallion);
        crestGeo.dispose();
        mountSurfaceDecal('wardrobe_crest_decal', crestMedallion, decalCrest, [rMedallion * 1.68, rMedallion * 1.68], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const finialGeo = makeLatheProfile([
            [0, 0], [L.rFinial * 1.1, 0], [L.rFinial * 0.75, 0.032 * S], [L.rFinial * 1.15, 0.074 * S],
            [L.rFinial * 0.65, 0.115 * S], [L.rFinial * 0.25, 0.145 * S], [0, 0.158 * S]
        ], 12);
        for (const sgn of [-1, 1]) {
            const finial = makeMesh(`wardrobe_crown_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            finial.position.set(sgn * (L.cabW * 0.48), L.topDeckY - 0.006 * S, L.cabD * 0.5 - 0.015 * S);
            animGroup.add(finial);
        }
        finialGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Box Collider
    addSocket('interior_socket', animGroup, [0, L.legH + L.plinthH + L.drawerBayH + 0.035 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('slot_1', animGroup, [innerW * 0.22, shelfY + 0.014 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', drawerOff, [0, -L.drawerH * 0.12, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.topDeckY, -0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_wardrobe_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}