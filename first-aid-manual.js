// Asset: first_aid_manual | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Collectible field First Aid Manual hardcover binder with 3D medical cross emblem,
// color-coded triage tabs, elastic closure strap, and clipped emergency LED penlight.

export const meta = {
    id: 'first_aid_manual',
    name: 'First Aid Manual',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'skill_manual', 'medical_reference'],
    sceneTags: ['first_aid', 'manual', 'medical', 'book', 'loot', 'pickup', 'emergency', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        edition: { type: 'select', group: 'style', default: 'rescue_red', options: ['rescue_red', 'clinical_white', 'field_tactical'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pageThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.45, step: 0.1 },
        hasFieldStrap: { type: 'boolean', group: 'structure', default: true },
        hasTriageTabs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rescue Field Edition', values: { edition: 'rescue_red', accentColor: '', pageThickness: 1.0, hasFieldStrap: true, hasTriageTabs: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Pocketbook', values: { edition: 'clinical_white', accentColor: '', pageThickness: 0.65, hasFieldStrap: false, hasTriageTabs: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Master Trauma Compendium', values: { edition: 'rescue_red', accentColor: '', pageThickness: 1.45, hasFieldStrap: true, hasTriageTabs: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Night Triage Edition', values: { edition: 'field_tactical', accentColor: '#00E5FF', pageThickness: 1.1, hasFieldStrap: true, hasTriageTabs: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clinical Desk Manual', values: { edition: 'clinical_white', accentColor: '#FF9E2C', pageThickness: 0.85, hasFieldStrap: false, hasTriageTabs: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['field_medkit_case', 'emergency_defibrillator_pack', 'tactical_splint_roll', 'paramedic_radio_handset'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const edition = pick(options.edition, ['rescue_red', 'clinical_white', 'field_tactical'], 'rescue_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pageThickness = clamp(options.pageThickness, 0.65, 1.45, 1.0);
    const hasFieldStrap = options.hasFieldStrap !== undefined ? Boolean(options.hasFieldStrap) : true;
    const hasTriageTabs = options.hasTriageTabs !== undefined ? Boolean(options.hasTriageTabs) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ edition, accentColor, pageThickness, hasFieldStrap, hasTriageTabs, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        rescue_red: {
            cover: '#C93B4B', trim: '#2E343E', cross: '#FFFDF7', plinth: '#2A303A',
            metal: '#D4A24C', glow: '#FF9E2C', pages: '#F5EBD6', ribbon: '#D93644', labelBg: '#FFF8EC', labelInk: '#252B34'
        },
        clinical_white: {
            cover: '#E9F0F6', trim: '#2E435B', cross: '#D63646', plinth: '#FFFFFF',
            metal: '#B8C4D0', glow: '#00E5FF', pages: '#F7F1E3', ribbon: '#2F6FD6', labelBg: '#23364C', labelInk: '#F4F8FC'
        },
        field_tactical: {
            cover: '#3A5E4B', trim: '#262C33', cross: '#F4EFE4', plinth: '#23282E',
            metal: '#9FAAB5', glow: '#2EE89A', pages: '#EDE1C8', ribbon: '#E69A28', labelBg: '#1F262B', labelInk: '#EEF4F0'
        }
    };
    const pal = PALETTES[edition] || PALETTES.rescue_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const coverT = 0.014 * S;
    const pageH = 0.056 * S * pageThickness;
    const totalH = coverT * 2 + pageH;

    const L = strictLayout({
        S,
        W: 0.32 * S,
        D: 0.42 * S,
        coverT,
        pageH,
        totalH,
        inlayTopY: totalH - 0.001 * S,
        crossCenterX: -0.014 * S,
        crossCenterZ: -0.064 * S,
        rCrossPlinth: 0.066 * S,
        strapX: 0.112 * S,
        rPen: 0.0115 * S,
        penLen: 0.21 * S,
        rRivet: 0.0055 * S
    });

    const matCover = makeMat('mat_manual_cover', 'primary_surface', {
        color: pal.cover, roughness: 0.58, metalness: 0.03, microKind: 'leather', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_manual_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.06, microKind: 'rubber'
    });
    const matPages = makeMat('mat_manual_pages', 'cloth_accent', {
        color: pal.pages, roughness: 0.88, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
    });
    const matPageRidge = makeMat('mat_manual_page_ridge', 'cloth_accent', {
        color: '#E0D2B8', roughness: 0.90, metalness: 0.0
    });
    const matMetal = makeMat('mat_manual_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_manual_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.36, metalness: 0.10
    });
    const matCross = makeMat('mat_manual_cross', 'organic_skin', {
        color: pal.cross, roughness: 0.16, metalness: 0.06
    });
    const matRibbon = makeMat('mat_manual_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.72, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_manual_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const tabColors = ['#D93644', '#2F6FD6', '#E69A28', '#3B8C5A'];
    const tabMats = tabColors.map((hex, i) => makeMat(`mat_manual_tab_${i + 1}`, 'cloth_accent', {
        color: hex, roughness: 0.34, metalness: 0.04
    }));

    const matCoverDecal = makeCanvasDecal('mat_manual_cover_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.labelBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.cover;
        ctx.fillRect(0, 0, w, 26);
        ctx.fillStyle = pal.metal;
        ctx.fillRect(0, 26, w, 7);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.labelInk;
        ctx.font = '900 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FIRST AID', w * 0.5, h * 0.37, w - 56);
        ctx.font = '700 32px sans-serif';
        ctx.fillText('FIELD MANUAL', w * 0.5, h * 0.62, w - 64);
        ctx.fillStyle = pal.cover;
        ctx.font = '700 20px monospace';
        ctx.fillText('EMERGENCY TRIAGE  •  REV 4.2', w * 0.5, h * 0.83, w - 64);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.02, transparent: false });

    const matSpineDecal = makeCanvasDecal('mat_manual_spine_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.labelBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.cover;
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = pal.labelInk;
        ctx.font = '900 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MED-01', w * 0.5, h * 0.5, w - 32);
    }, { width: 256, height: 128, roughness: 0.44, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.edition] || PALETTES.rescue_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_manual_cover) matByName.mat_manual_cover.color.set(p.cover);
        if (matByName.mat_manual_trim) matByName.mat_manual_trim.color.set(p.trim);
        if (matByName.mat_manual_cross) matByName.mat_manual_cross.color.set(p.cross);
        if (matByName.mat_manual_plinth) matByName.mat_manual_plinth.color.set(p.plinth);
        if (matByName.mat_manual_metal) matByName.mat_manual_metal.color.set(p.metal);
        if (matByName.mat_manual_pages) matByName.mat_manual_pages.color.set(p.pages);
        if (matByName.mat_manual_ribbon) matByName.mat_manual_ribbon.color.set(p.ribbon);
        if (matByName.mat_manual_glow) {
            matByName.mat_manual_glow.color.set(g);
            setDayEmissive(matByName.mat_manual_glow, g, 0.20);
            setNightEmissive(matByName.mat_manual_glow, g, 1.55);
        }
    });

    // Primary: Back cover, page block, front recessed hardcover, and spine wrap
    const backCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W, L.coverT, L.D, 0.005 * S, 2, 2.35));
    const backCover = markNamedPart(makeMesh('manual_back_cover', backCoverGeo, matCover));
    backCover.position.set(0, L.coverT * 0.5, 0);
    animGroup.add(backCover);
    backCoverGeo.dispose();

    const pageBlockGeo = makeRoundedBox(L.W - 0.024 * S, L.pageH + 0.008 * S, L.D - 0.024 * S, 0.004 * S, 2, 2.4);
    const pageBlock = markNamedPart(makeMesh('manual_page_block', pageBlockGeo, matPages));
    pageBlock.position.set(0.004 * S, L.coverT + L.pageH * 0.5, 0);
    animGroup.add(pageBlock);
    pageBlockGeo.dispose();

    const pageRidgeGeo = makeRoundedBox(L.W - 0.020 * S, 0.0032 * S, L.D - 0.020 * S, 0.0012 * S, 1, 2.4);
    for (const [idx, frac] of [0.25, 0.50, 0.75].entries()) {
        const ridge = makeMesh(`manual_page_ridge_${idx + 1}`, pageRidgeGeo, matPageRidge);
        ridge.position.set(0.004 * S, L.coverT + L.pageH * frac, 0);
        animGroup.add(ridge);
    }
    pageRidgeGeo.dispose();

    const frontCoverGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.W, L.coverT, L.D, 0.020 * S, 0.004 * S, 0.004 * S, { upAxis: '+y' }));
    const frontCover = markNamedPart(makeMesh('manual_front_cover', frontCoverGeo, matCover));
    frontCover.position.set(0, L.coverT + L.pageH + L.coverT * 0.5, 0);
    animGroup.add(frontCover);
    frontCoverGeo.dispose();

    const inlayGeo = makeRoundedBox(L.W - 0.044 * S, 0.004 * S, L.D - 0.044 * S, 0.0015 * S, 1, 2.4);
    const coverInlay = makeMesh('manual_cover_inlay', inlayGeo, matCover);
    coverInlay.position.set(0, L.inlayTopY - 0.002 * S, 0);
    animGroup.add(coverInlay);
    inlayGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.totalH, L.D + 0.004 * S, 0.011 * S, 2, 2.3));
    const spineWrap = markNamedPart(makeMesh('manual_spine_wrap', spineGeo, matTrim));
    spineWrap.position.set(-L.W * 0.5 - 0.004 * S, L.totalH * 0.5, 0);
    animGroup.add(spineWrap);
    spineGeo.dispose();

    const spineRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.035 * S, L.totalH + 0.005 * S, 0.018 * S, 0.005 * S, 2, 2.3));
    for (const [idx, zFrac] of [-0.34, -0.15, 0.15, 0.34].entries()) {
        const rib = makeMesh(`manual_spine_rib_${idx + 1}`, spineRibGeo, matTrim);
        rib.position.set(-L.W * 0.5 - 0.005 * S, L.totalH * 0.5 + 0.0025 * S, zFrac * L.D);
        animGroup.add(rib);
    }
    spineRibGeo.dispose();

    // Secondary: 3D Medical Cross Medallion + Localized Emissive Ring
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCrossPlinth, 0], [L.rCrossPlinth * 0.96, 0.008 * S],
        [L.rCrossPlinth * 0.84, 0.011 * S], [0, 0.011 * S]
    ], 20));
    const crossPlinth = markNamedPart(makeMesh('manual_cross_plinth', plinthGeo, matPlinth));
    crossPlinth.position.set(L.crossCenterX, L.inlayTopY - 0.002 * S, L.crossCenterZ);
    animGroup.add(crossPlinth);
    plinthGeo.dispose();

    const glowRingGeo = makeLatheProfile([
        [L.rCrossPlinth * 0.85, 0.007 * S], [L.rCrossPlinth * 0.99, 0.007 * S],
        [L.rCrossPlinth * 0.99, 0.0105 * S], [L.rCrossPlinth * 0.85, 0.0105 * S]
    ], 20);
    const crossGlowRing = markNamedPart(makeMesh('manual_cross_glow_ring', glowRingGeo, matGlow, false));
    crossGlowRing.position.set(L.crossCenterX, L.inlayTopY - 0.002 * S, L.crossCenterZ);
    animGroup.add(crossGlowRing);
    glowRingGeo.dispose();

    const armW = 0.0155 * S;
    const armL = 0.044 * S;
    const crossPts = [
        [-armW, -armL], [armW, -armL], [armW, -armW], [armL, -armW],
        [armL, armW], [armW, armW], [armW, armL], [-armW, armL],
        [-armW, armW], [-armL, armW], [-armL, -armW], [-armW, -armW]
    ];
    const crossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crossPts, 0.009 * S, 0.0025 * S, {
        axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 2
    }));
    const crossEmblem = markNamedPart(makeMesh('manual_cross_emblem', crossGeo, matCross));
    crossEmblem.position.set(L.crossCenterX, L.inlayTopY + 0.011 * S, L.crossCenterZ);
    animGroup.add(crossEmblem);
    crossGeo.dispose();

    // Decals: Unobstructed lower cover title plaque & spine edition badge
    mountSurfaceDecal('manual_cover_decal', coverInlay, matCoverDecal, [L.W * 0.56, L.D * 0.30], {
        face: '+y', surfaceOffset: 0.0038, offsetUV: [L.crossCenterX, -0.095 * S]
    });
    mountSurfaceDecal('manual_spine_decal', spineWrap, matSpineDecal, [L.D * 0.22, Math.min(L.totalH * 0.58, 0.055 * S)], {
        face: '-x', surfaceOffset: 0.0042, offsetUV: [0, 0]
    });

    // Rear Spine Lanyard D-Ring Bracket (Back-3/4 detail)
    const dMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.3));
    const dMount = makeMesh('manual_lanyard_mount', dMountGeo, matMetal);
    dMount.position.set(-L.W * 0.5 - 0.015 * S, L.totalH * 0.5, -L.D * 0.43);
    animGroup.add(dMount);
    dMountGeo.dispose();

    const dRingPts = [
        [-L.W * 0.5 - 0.016 * S, L.totalH * 0.5, -L.D * 0.43],
        [-L.W * 0.5 - 0.036 * S, L.totalH * 0.5, -L.D * 0.45],
        [-L.W * 0.5 - 0.034 * S, L.totalH * 0.5, -L.D * 0.50],
        [-L.W * 0.5 - 0.014 * S, L.totalH * 0.5, -L.D * 0.49]
    ];
    const dRingGeo = makeTaperedTube(dRingPts, 0.0045 * S, 12, 8, { closed: true });
    animGroup.add(markNamedPart(makeMesh('manual_lanyard_d_ring', dRingGeo, matMetal)));
    dRingGeo.dispose();

    // Spine end ferrules & binding rivets
    const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.3));
    for (const [idx, zPos] of [-L.D * 0.475, L.D * 0.475].entries()) {
        const ferrule = makeMesh(`manual_spine_ferrule_${idx + 1}`, ferruleGeo, matMetal);
        ferrule.position.set(-L.W * 0.5 - 0.004 * S, L.totalH - 0.003 * S, zPos);
        animGroup.add(ferrule);
    }
    ferruleGeo.dispose();

    // Structure Knob 1: Color-Coded Triage Tabs, Corner Protectors & Bookmark Ribbon
    if (hasTriageTabs) {
        const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.007 * S, 0.052 * S, 0.003 * S, 1, 2.3));
        for (const [i, zFrac] of [-0.28, -0.09, 0.10, 0.29].entries()) {
            const tab = markNamedPart(makeMesh(`manual_triage_tab_${i + 1}`, tabGeo, tabMats[i]));
            const yTab = L.coverT + L.pageH * (0.24 + i * 0.17);
            tab.position.set(L.W * 0.5 - 0.004 * S, yTab, zFrac * L.D);
            animGroup.add(tab);
        }
        tabGeo.dispose();

        const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.coverT + 0.008 * S, 0.042 * S, 0.005 * S, 2, 2.3));
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        for (const [idx, zSign] of [-1, 1].entries()) {
            const gx = L.W * 0.5 - 0.014 * S;
            const gz = zSign * (L.D * 0.5 - 0.014 * S);
            const guard = markNamedPart(makeMesh(`manual_corner_guard_${idx + 1}`, guardGeo, matMetal));
            guard.position.set(gx, L.coverT + L.pageH + L.coverT * 0.5 + 0.001 * S, gz);
            animGroup.add(guard);

            const rivet = makeMesh(`manual_corner_rivet_${idx + 1}`, rivetGeo, matMetal);
            rivet.position.set(gx - 0.006 * S, L.totalH + 0.0055 * S, gz - zSign * 0.006 * S);
            animGroup.add(rivet);
        }
        guardGeo.dispose();
        rivetGeo.dispose();

        const ribbonPts = [
            [-0.035 * S, L.coverT + L.pageH * 0.45, L.D * 0.44],
            [-0.032 * S, L.coverT + L.pageH * 0.30, L.D * 0.51],
            [-0.022 * S, 0.008 * S, L.D * 0.55],
            [-0.010 * S, 0.004 * S, L.D * 0.62]
        ];
        const ribbonGeo = makeTaperedTube(ribbonPts, 0.009 * S, 12, 6, { profile: 'ribbon', aspect: 0.28, normalHint: [0, 1, 0] });
        animGroup.add(markNamedPart(makeMesh('manual_bookmark_ribbon', ribbonGeo, matRibbon)));
        ribbonGeo.dispose();
    }

    // Structure Knob 2: Elastic Closure Strap, Metal Clasp & Clipped Emergency Penlight
    if (hasFieldStrap) {
        const strapPts = [
            [L.strapX, 0.007 * S, -L.D * 0.48],
            [L.strapX, 0.007 * S, -L.D * 0.514],
            [L.strapX, L.totalH + 0.005 * S, -L.D * 0.514],
            [L.strapX, L.totalH + 0.005 * S, 0],
            [L.strapX, L.totalH + 0.005 * S, L.D * 0.514],
            [L.strapX, 0.007 * S, L.D * 0.514],
            [L.strapX, 0.007 * S, L.D * 0.48]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.013 * S, 24, 6, { profile: 'strap', aspect: 0.30, normalHint: [0, 1, 0] });
        animGroup.add(markNamedPart(makeMesh('manual_elastic_strap', strapGeo, matTrim)));
        strapGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.010 * S, 0.044 * S, 0.0035 * S, 2, 2.3));
        const clasp = markNamedPart(makeMesh('manual_strap_clasp', claspGeo, matMetal));
        clasp.position.set(L.strapX, L.totalH + 0.008 * S, 0);
        animGroup.add(clasp);
        claspGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(L.rRivet * 0.85, 8, 6);
        for (const [idx, zOff] of [-0.012 * S, 0.012 * S].entries()) {
            const cr = makeMesh(`manual_strap_rivet_${idx + 1}`, rivetGeo, matMetal);
            cr.position.set(L.strapX, L.totalH + 0.013 * S, zOff);
            animGroup.add(cr);
        }
        rivetGeo.dispose();

        // Elastic pen loop & clipped emergency LED penlight along rear (-Z) edge
        const penY = Math.max(L.rPen + 0.004 * S, L.totalH * 0.48);
        const penZ = -L.D * 0.5 - L.rPen - 0.012 * S;
        const penCenterX = 0.01 * S;

        const penLoopGeo = makeRoundedBox(0.026 * S, L.rPen * 2.4, L.rPen * 2.4 + 0.018 * S, 0.004 * S, 1, 2.3);
        const penLoop = makeMesh('manual_pen_loop', penLoopGeo, matTrim);
        penLoop.position.set(penCenterX, penY, penZ + 0.008 * S);
        animGroup.add(penLoop);
        penLoopGeo.dispose();

        const penBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -L.penLen * 0.5], [L.rPen * 0.82, -L.penLen * 0.5],
            [L.rPen, -L.penLen * 0.42], [L.rPen, L.penLen * 0.36],
            [L.rPen * 1.12, L.penLen * 0.42], [L.rPen * 1.05, L.penLen * 0.5], [0, L.penLen * 0.5]
        ], 14));
        const penBody = markNamedPart(makeMesh('manual_penlight_body', penBodyGeo, matMetal));
        penBody.rotation.z = -Math.PI * 0.5;
        penBody.position.set(penCenterX, penY, penZ);
        animGroup.add(penBody);
        penBodyGeo.dispose();

        const penLensGeo = makeLatheProfile([
            [0, 0], [L.rPen * 0.82, 0], [L.rPen * 0.72, 0.009 * S], [0, 0.011 * S]
        ], 12);
        const penLens = markNamedPart(makeMesh('manual_penlight_lens', penLensGeo, matGlow, false));
        penLens.rotation.z = -Math.PI * 0.5;
        penLens.position.set(penCenterX + L.penLen * 0.5 - 0.002 * S, penY, penZ);
        animGroup.add(penLens);
        penLensGeo.dispose();

        const penClipGeo = makeRoundedBox(L.penLen * 0.42, 0.005 * S, 0.006 * S, 0.0015 * S, 1, 2.3);
        const penClip = makeMesh('manual_penlight_clip', penClipGeo, matTrim);
        penClip.position.set(penCenterX - L.penLen * 0.14, penY + L.rPen + 0.003 * S, penZ);
        animGroup.add(penClip);
        penClipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_manual_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}