// Asset: single_bed | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'single_bed',
    name: 'Cozy Single Bed',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sleeping_bed', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bed', 'single_bed', 'bedroom', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_sage', options: ['oak_sage', 'walnut_navy', 'birch_blush'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.05, min: 0.90, max: 1.25, step: 0.05 },
        hasReadingLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak & Sage Single Bed', values: { colorway: 'oak_sage', accentColor: '', widthSpan: 1.05, hasReadingLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Dorm Bed', values: { colorway: 'birch_blush', accentColor: '', widthSpan: 0.90, hasReadingLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Walnut Open Drawer', values: { colorway: 'walnut_navy', accentColor: '', widthSpan: 1.25, hasReadingLamp: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Bedtime Reading Mode', values: { colorway: 'oak_sage', accentColor: '#FF9E2C', widthSpan: 1.05, hasReadingLamp: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Minimal Birch Frame', values: { colorway: 'birch_blush', accentColor: '#00E5FF', widthSpan: 1.15, hasReadingLamp: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bedside_nightstand', 'cozy_wardrobe', 'bedroom_study_desk', 'floor_reading_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_sage', 'walnut_navy', 'birch_blush'], 'oak_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.90, 1.25, 1.05);
    const hasReadingLamp = options.hasReadingLamp !== undefined ? Boolean(options.hasReadingLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasReadingLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_sage: {
            wood: '#9C6B3F', woodDark: '#734B28', brass: '#D4A24C',
            mattress: '#FFF6E5', duvet: '#5C8A6D', throwCloth: '#D98C5F',
            pillow: '#F7EFE2', shade: '#3A414A', glow: '#FF9E2C'
        },
        walnut_navy: {
            wood: '#6E4726', woodDark: '#4D3018', brass: '#D4A24C',
            mattress: '#F4F1EA', duvet: '#2E4C7D', throwCloth: '#C95A4B',
            pillow: '#E8EDF2', shade: '#2A3038', glow: '#FFB84D'
        },
        birch_blush: {
            wood: '#D6B68B', woodDark: '#B38E60', brass: '#C4CDD6',
            mattress: '#FFF9F2', duvet: '#D98E8E', throwCloth: '#6B88A8',
            pillow: '#FFF2EE', shade: '#4D5560', glow: '#FFF0A8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_sage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedW = widthSpan * S;
    const bedL = 2.06 * S;
    const L = strictLayout({
        S, bedW, bedL,
        halfW: bedW * 0.5,
        halfL: bedL * 0.5,
        rPost: 0.036 * S,
        postInsetX: 0.048 * S,
        postInsetZ: 0.052 * S,
        headPostH: 1.02 * S,
        footPostH: 0.54 * S,
        railBotY: 0.22 * S,
        railH: 0.14 * S,
        railThick: 0.042 * S,
        mattressBotY: 0.31 * S,
        mattressH: 0.19 * S,
        mattressTopY: 0.50 * S,
        drawerW: 0.94 * S,
        drawerH: 0.155 * S,
        drawerD: Math.min(0.58 * S, bedW * 0.58),
        drawerStroke: 0.38 * S,
        drawerY: 0.118 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_bed_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_bed_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matBrass = makeMat('mat_bed_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matMattress = makeMat('mat_bed_mattress', 'primary_surface', { color: pal.mattress, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matDuvet = makeMat('mat_bed_duvet', 'cloth_accent', { color: pal.duvet, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold' });
    const matThrow = makeMat('mat_bed_throw', 'cloth_accent', { color: pal.throwCloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matPillow = makeMat('mat_bed_pillow', 'primary_surface', { color: pal.pillow, roughness: 0.85, metalness: 0.01, microKind: 'cloth_fold' });
    const matShade = makeMat('mat_bed_shade', 'secondary_trim', { color: pal.shade, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82 });
    const matGlow = makeMat('mat_bed_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBookCover = makeCanvasDecal('mat_bed_book_cover', (ctx, w, h) => {
        ctx.fillStyle = '#384C6B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F7EFE2';
        ctx.font = 'bold 30px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('STARLIGHT', w * 0.5, h * 0.42, w - 44);
        ctx.font = '20px Georgia, serif';
        ctx.fillStyle = '#E2C285';
        ctx.fillText('TALES', w * 0.5, h * 0.58, w - 44);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.76, 16, 0, Math.PI * 2);
        ctx.fillStyle = '#D4A24C';
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.65, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_sage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bed_wood) matByName.mat_bed_wood.color.set(p.wood);
        if (matByName.mat_bed_wood_dark) matByName.mat_bed_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bed_brass) matByName.mat_bed_brass.color.set(p.brass);
        if (matByName.mat_bed_mattress) matByName.mat_bed_mattress.color.set(p.mattress);
        if (matByName.mat_bed_duvet) matByName.mat_bed_duvet.color.set(p.duvet);
        if (matByName.mat_bed_throw) matByName.mat_bed_throw.color.set(p.throwCloth);
        if (matByName.mat_bed_pillow) matByName.mat_bed_pillow.color.set(p.pillow);
        if (matByName.mat_bed_shade) matByName.mat_bed_shade.color.set(p.shade);
        if (matByName.mat_bed_glow) {
            matByName.mat_bed_glow.color.set(g);
            setDayEmissive(matByName.mat_bed_glow, g, 0.20);
            setNightEmissive(matByName.mat_bed_glow, g, 1.45);
        }
    });

    const postX = L.halfW - L.postInsetX;
    const headZ = -L.halfL + L.postInsetZ;
    const footZ = L.halfL - L.postInsetZ;

    const headPostGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.06 * S], [L.rPost, 0.20 * S],
        [L.rPost * 1.04, 0.36 * S], [L.rPost * 0.94, L.headPostH - 0.04 * S], [L.rPost * 0.72, L.headPostH], [0, L.headPostH]
    ], 12);
    const footPostGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.06 * S], [L.rPost, 0.20 * S],
        [L.rPost * 1.04, 0.36 * S], [L.rPost * 0.92, L.footPostH - 0.03 * S], [L.rPost * 0.72, L.footPostH], [0, L.footPostH]
    ], 12);
    const ferruleGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.028 * S, 0.065 * S], [0, 0.065 * S]], 12);
    const finialGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.030 * S, 0.016 * S], [0.018 * S, 0.028 * S],
        [0.032 * S, 0.052 * S], [0.022 * S, 0.074 * S], [0, 0.082 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const px = sx * postX;

        const hPost = markNamedPart(makeMesh(`bed_post_head_${sideTag}`, headPostGeo, matWood));
        hPost.position.set(px, 0, headZ);
        const hFer = makeMesh(`bed_ferrule_head_${sideTag}`, ferruleGeo, matBrass);
        hFer.position.set(px, 0, headZ);
        const hFin = makeMesh(`bed_finial_head_${sideTag}`, finialGeo, matBrass);
        hFin.position.set(px, L.headPostH - 0.006 * S, headZ);

        const fPost = markNamedPart(makeMesh(`bed_post_foot_${sideTag}`, footPostGeo, matWood));
        fPost.position.set(px, 0, footZ);
        const fFer = makeMesh(`bed_ferrule_foot_${sideTag}`, ferruleGeo, matBrass);
        fFer.position.set(px, 0, footZ);
        const fFin = makeMesh(`bed_finial_foot_${sideTag}`, finialGeo, matBrass);
        fFin.position.set(px, L.footPostH - 0.006 * S, footZ);

        animGroup.add(hPost, hFer, hFin, fPost, fFer, fFin);
    }
    headPostGeo.dispose(); footPostGeo.dispose(); ferruleGeo.dispose(); finialGeo.dispose();

    const innerSpanW = postX * 2 - 0.02 * S;
    const headPanelH = 0.66 * S;
    const headPanelY = L.railBotY + headPanelH * 0.5 + 0.06 * S;
    const headPanelFront = markNamedPart(makeMesh(
        'bed_headboard_panel',
        makeRecessedPanel(innerSpanW, headPanelH, 0.044 * S, 0.055 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    headPanelFront.position.set(0, headPanelY, headZ + 0.008 * S);

    const headPanelRear = makeMesh(
        'bed_headboard_rear_wainscot',
        makeRecessedPanel(innerSpanW - 0.02 * S, headPanelH - 0.04 * S, 0.024 * S, 0.05 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' }),
        matWoodDark
    );
    headPanelRear.position.set(0, headPanelY, headZ - 0.022 * S);

    const headCrown = makeMesh(
        'bed_headboard_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.02 * S, 0.058 * S, 0.088 * S, 0.016 * S, 2, L.smoothness)),
        matWood
    );
    headCrown.position.set(0, L.headPostH - 0.04 * S, headZ);

    const headCushion = markNamedPart(makeMesh(
        'bed_headboard_cushion',
        makeRoundedBox(innerSpanW - 0.14 * S, headPanelH * 0.62, 0.046 * S, 0.018 * S, 3, 2.2),
        matThrow
    ));
    headCushion.position.set(0, headPanelY + 0.04 * S, headZ + 0.036 * S);
    animGroup.add(headPanelFront, headPanelRear, headCrown, headCushion);

    const footPanelH = 0.28 * S;
    const footPanelY = L.railBotY + footPanelH * 0.5;
    const footPanel = markNamedPart(makeMesh(
        'bed_footboard_panel',
        makeRecessedPanel(innerSpanW, footPanelH, 0.044 * S, 0.045 * S, 0.016 * S, 0.007 * S, { upAxis: '+z' }),
        matWood
    ));
    footPanel.position.set(0, footPanelY, footZ);
    const footRail = makeMesh(
        'bed_footboard_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.02 * S, 0.048 * S, 0.082 * S, 0.014 * S, 2, L.smoothness)),
        matWood
    );
    footRail.position.set(0, L.footPostH - 0.03 * S, footZ);
    animGroup.add(footPanel, footRail);

    const sideRailLen = footZ - headZ + 0.02 * S;
    const railCenterY = L.railBotY + L.railH * 0.5;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideRail = markNamedPart(makeMesh(
            `bed_side_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, L.railH, sideRailLen, 0.010 * S, 2, L.smoothness)),
            matWood
        ));
        sideRail.position.set(sx * postX, railCenterY, 0);
        animGroup.add(sideRail);
    }

    makeStrutBetween('bed_lower_stretcher_r', [-postX, 0.11 * S, headZ], [-postX, 0.11 * S, footZ], 0.016 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S });

    for (const [idx, sz] of [-0.62 * S, 0, 0.62 * S].entries()) {
        const slat = makeMesh(`bed_frame_slat_${idx + 1}`, makeRoundedBox(innerSpanW + 0.02 * S, 0.026 * S, 0.10 * S, 0.006 * S, 1, 2.5), matWoodDark);
        slat.position.set(0, L.mattressBotY - 0.010 * S, sz);
        animGroup.add(slat);
    }

    for (const sz of [-L.drawerW * 0.5 - 0.03 * S, L.drawerW * 0.5 + 0.03 * S]) {
        const guideTag = sz < 0 ? 'rear' : 'front';
        const guideRail = makeMesh(`bed_drawer_guide_${guideTag}`, makeRoundedBox(L.drawerD + 0.08 * S, 0.024 * S, 0.028 * S, 0.005 * S, 1, 2.5), matWoodDark);
        guideRail.position.set(postX - L.drawerD * 0.5 - 0.02 * S, L.railBotY - 0.012 * S, sz);
        animGroup.add(guideRail);
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_under_pivot', animGroup, [postX - 0.01 * S, L.drawerY, 0], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['x'],
        slideAxis: [1, 0, 0], limitsMeters: { x: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [openAmount * L.drawerStroke, 0, 0] });

    const drawerBox = markNamedPart(makeMesh(
        'bed_drawer_box',
        makeRecessedPanel(L.drawerD, L.drawerH, L.drawerW, 0.020 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(-L.drawerD * 0.5, 0, 0);

    const drawerFront = markNamedPart(makeMesh(
        'bed_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.drawerH + 0.016 * S, L.drawerW + 0.024 * S, 0.008 * S, 2, L.smoothness)),
        matWood
    ));
    drawerFront.position.set(0.010 * S, 0, 0);

    for (const sz of [-0.24 * S, 0.24 * S]) {
        const pullTag = sz < 0 ? 'rear' : 'front';
        const pullBar = makeMesh(`bed_drawer_pull_${pullTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.020 * S, 0.13 * S, 0.006 * S, 1, 2.6)), matBrass);
        pullBar.position.set(0.032 * S, 0.008 * S, sz);
        drawerOff.add(pullBar);
    }

    const spareLinenA = makeMesh('bed_drawer_linen_a', makeRoundedBox(L.drawerD * 0.68, 0.044 * S, 0.34 * S, 0.016 * S, 2, 2.2), matPillow);
    spareLinenA.position.set(-L.drawerD * 0.5, -0.022 * S, -0.22 * S);
    const spareLinenB = makeMesh('bed_drawer_linen_b', makeRoundedBox(L.drawerD * 0.64, 0.042 * S, 0.34 * S, 0.016 * S, 2, 2.2), matDuvet);
    spareLinenB.position.set(-L.drawerD * 0.5, -0.022 * S, 0.20 * S);
    drawerOff.add(drawerBox, drawerFront, spareLinenA, spareLinenB);

    const mattW = L.bedW - 0.11 * S;
    const mattL = L.bedL - 0.17 * S;
    const mattress = markNamedPart(makeMesh(
        'bed_mattress',
        makeRoundedBox(mattW, L.mattressH, mattL, 0.052 * S, 3, 2.18),
        matMattress
    ));
    mattress.position.set(0, L.mattressBotY + L.mattressH * 0.5, 0.01 * S);

    const duvetL = mattL * 0.70;
    const duvetZ = L.halfL - 0.095 * S - duvetL * 0.5;
    const duvet = markNamedPart(makeMesh(
        'bed_duvet',
        makeRoundedBox(mattW + 0.028 * S, 0.072 * S, duvetL, 0.030 * S, 3, 2.18),
        matDuvet
    ));
    duvet.position.set(0, L.mattressTopY - 0.008 * S, duvetZ);

    const duvetCuff = makeMesh(
        'bed_duvet_fold_cuff',
        makeRoundedBox(mattW + 0.036 * S, 0.044 * S, 0.19 * S, 0.018 * S, 2, 2.2),
        matPillow
    );
    duvetCuff.position.set(0, L.mattressTopY + 0.016 * S, duvetZ - duvetL * 0.5 + 0.08 * S);

    const throwZ = footZ - 0.34 * S;
    const throwTop = markNamedPart(makeMesh(
        'bed_throw_blanket',
        makeRoundedBox(mattW + 0.048 * S, 0.032 * S, 0.38 * S, 0.014 * S, 2, 2.2),
        matThrow
    ));
    throwTop.position.set(0, L.mattressTopY + 0.026 * S, throwZ);
    animGroup.add(mattress, duvet, duvetCuff, throwTop);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const drape = makeMesh(`bed_throw_drape_${tag}`, makeRoundedBox(0.028 * S, 0.18 * S, 0.36 * S, 0.010 * S, 2, 2.25), matThrow);
        drape.position.set(sx * (mattW * 0.5 + 0.024 * S), L.mattressTopY - 0.062 * S, throwZ);
        animGroup.add(drape);
    }

    const pillowMain = markNamedPart(makeMesh(
        'bed_pillow_main',
        makeRoundedBox(mattW * 0.78, 0.145 * S, 0.40 * S, 0.062 * S, 3, 2.15),
        matPillow
    ));
    pillowMain.position.set(0, L.mattressTopY + 0.068 * S, headZ + 0.27 * S);
    pillowMain.rotation.set(0.24, (rand() - 0.5) * 0.05, 0);

    const rBolster = 0.072 * S;
    const bolsterGeo = makeLatheProfile([
        [0, -0.22 * S], [rBolster * 0.72, -0.21 * S], [rBolster, -0.15 * S],
        [rBolster, 0.15 * S], [rBolster * 0.72, 0.21 * S], [0, 0.22 * S]
    ], 12);
    const pillowBolster = markNamedPart(makeMesh('bed_pillow_bolster', bolsterGeo, matThrow));
    pillowBolster.rotation.set(0, 0.12, Math.PI * 0.5);
    pillowBolster.position.set(-0.12 * S, L.mattressTopY + rBolster * 0.86, headZ + 0.50 * S);
    bolsterGeo.dispose();

    const bookBody = makeMesh('bed_storybook', makeRoundedBox(0.17 * S, 0.028 * S, 0.22 * S, 0.005 * S, 1, 2.5), matWoodDark);
    bookBody.position.set(mattW * 0.22, L.mattressTopY + 0.042 * S, throwZ - 0.30 * S);
    bookBody.rotation.y = -0.24;
    animGroup.add(pillowMain, pillowBolster, bookBody);
    mountSurfaceDecal('bed_storybook_decal', bookBody, matBookCover, [0.15 * S, 0.20 * S], { face: '+y', surfaceOffset: 0.0045 });

    if (hasReadingLamp) {
        const lx = postX - 0.08 * S;
        const ly = L.headPostH - 0.16 * S;
        const lz = headZ + 0.036 * S;

        const lampPlate = markNamedPart(makeMesh('bed_lamp_mount', makeRoundedBox(0.09 * S, 0.11 * S, 0.028 * S, 0.008 * S, 2, 2.5), matBrass));
        lampPlate.position.set(lx, ly, lz);
        animGroup.add(lampPlate);

        const elbowPos = [lx - 0.02 * S, ly + 0.08 * S, lz + 0.14 * S];
        const headPos = [lx - 0.06 * S, ly + 0.02 * S, lz + 0.22 * S];
        makeStrutBetween('bed_lamp_arm_a', [lx, ly + 0.01 * S, lz], elbowPos, 0.010 * S, matBrass, { parent: animGroup, embed: 0.010 * S });
        makeStrutBetween('bed_lamp_arm_b', elbowPos, headPos, 0.009 * S, matBrass, { parent: animGroup, embed: 0.010 * S });

        const shadeGeo = makeLatheProfile([
            [0, 0.105 * S], [0.028 * S, 0.105 * S], [0.076 * S, 0], [0.066 * S, 0], [0.022 * S, 0.095 * S], [0, 0.095 * S]
        ], 12);
        const shadeMesh = markNamedPart(makeMesh('bed_lamp_shade', shadeGeo, matShade));
        shadeMesh.position.set(headPos[0], headPos[1] - 0.06 * S, headPos[2] + 0.02 * S);
        shadeMesh.rotation.set(0.35, 0, 0.18);
        shadeGeo.dispose();

        const rBulb = 0.026 * S;
        const bulbMesh = makeMesh('bed_lamp_bulb', new THREE.SphereGeometry(rBulb, 8, 6), matGlow, false);
        bulbMesh.position.set(headPos[0] - 0.004 * S, headPos[1] - 0.042 * S, headPos[2] + 0.030 * S);
        animGroup.add(shadeMesh, bulbMesh);
    }

    addSocket('seat_point', animGroup, [0, L.mattressTopY, 0.12 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.mattressTopY + 0.03 * S, 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [-L.drawerD * 0.48, -0.02 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_bed_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_bed_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}