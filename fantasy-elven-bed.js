// Asset: fantasy_elven_bed | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted Rivendell-inspired elven canopy bed with arched leaf-crest headboard,
// curved bough posts, hanging moon-crystal lantern, and sliding under-bed trundle drawer.

export const meta = {
    id: 'fantasy_elven_bed',
    name: 'Fantasy Elven Bed',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rest_bed', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bed', 'fantasy', 'elven', 'furniture', 'interior', 'canopy', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silverleaf_moon', options: ['silverleaf_moon', 'autumn_glade', 'twilight_royal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.15 },
        hasCanopyArch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Silverleaf Canopy Bed', values: { colorway: 'silverleaf_moon', accentColor: '', widthSpan: 1.55, hasCanopyArch: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Elven Cot', values: { colorway: 'autumn_glade', accentColor: '', widthSpan: 1.25, hasCanopyArch: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Royal Starlight Grand', values: { colorway: 'twilight_royal', accentColor: '', widthSpan: 1.85, hasCanopyArch: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Moonlit Sanctuary', values: { colorway: 'silverleaf_moon', accentColor: '#7CE8FF', widthSpan: 1.70, hasCanopyArch: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Headboard Daybed', values: { colorway: 'autumn_glade', accentColor: '#FFD166', widthSpan: 1.40, hasCanopyArch: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['elven_nightstand_lantern', 'elven_wardrobe_armoire', 'elven_vanity_mirror', 'elven_reading_chaise'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silverleaf_moon', 'autumn_glade', 'twilight_royal'], 'silverleaf_moon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.25, 1.85, 1.55);
    const hasCanopyArch = options.hasCanopyArch !== undefined ? Boolean(options.hasCanopyArch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCanopyArch, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        silverleaf_moon: {
            wood: '#B89E7E', woodDark: '#7C6248', cloth: '#2F6E62',
            linen: '#F5EFE2', silk: '#4C9A8A', gold: '#D9B05B',
            glass: '#A8E6FF', glow: '#7CE8FF', motifBg: '#6B543D'
        },
        autumn_glade: {
            wood: '#8F5B36', woodDark: '#5A361E', cloth: '#8B3E2F',
            linen: '#F7EEDB', silk: '#C87D3A', gold: '#D4A24C',
            glass: '#FFE0A3', glow: '#FFB347', motifBg: '#4E2E19'
        },
        twilight_royal: {
            wood: '#6B5C6E', woodDark: '#423647', cloth: '#3B427A',
            linen: '#EDEBF5', silk: '#6C5FA8', gold: '#CFD8E3',
            glass: '#B8C8FF', glow: '#A78BFA', motifBg: '#372D3D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.silverleaf_moon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bedW: widthSpan * S,
        bedL: 2.12 * S,
        halfW: widthSpan * 0.5 * S,
        halfL: 1.06 * S,
        frameBotY: 0.225 * S,
        frameH: 0.175 * S,
        frameTopY: 0.40 * S,
        railThick: 0.068 * S,
        mattressW: (widthSpan - 0.15) * S,
        mattressL: 1.94 * S,
        mattressH: 0.165 * S,
        mattressBotY: 0.345 * S,
        seatY: 0.505 * S,
        headboardH: 1.34 * S,
        headboardThick: 0.075 * S,
        footboardH: 0.66 * S,
        footboardThick: 0.064 * S,
        canopyH: 2.08 * S,
        drawerW: (widthSpan - 0.36) * S,
        drawerH: 0.155 * S,
        drawerD: 0.72 * S,
        drawerY: 0.132 * S,
        drawerStroke: 0.46 * S,
        hasCanopyArch: hasCanopyArch ? 1 : 0,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_elven_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matWoodDark = makeMat('mat_elven_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'bark', aoMode: 'warm'
    });
    const matCloth = makeMat('mat_elven_duvet', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matLinen = makeMat('mat_elven_linen', 'primary_surface', {
        color: pal.linen, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matSilk = makeMat('mat_elven_silk', 'cloth_accent', {
        color: pal.silk, roughness: 0.60, metalness: 0.04, microKind: 'cloth', side: THREE.DoubleSide
    });
    const matGold = makeMat('mat_elven_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_elven_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.50, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_elven_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_elven_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.motifBg, primaryColor: pal.gold, accentColor: glowHex, transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.35, fallbackColor: pal.gold });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silverleaf_moon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_elven_wood) matByName.mat_elven_wood.color.set(p.wood);
        if (matByName.mat_elven_wood_dark) matByName.mat_elven_wood_dark.color.set(p.woodDark);
        if (matByName.mat_elven_duvet) matByName.mat_elven_duvet.color.set(p.cloth);
        if (matByName.mat_elven_linen) matByName.mat_elven_linen.color.set(p.linen);
        if (matByName.mat_elven_silk) matByName.mat_elven_silk.color.set(p.silk);
        if (matByName.mat_elven_gold) matByName.mat_elven_gold.color.set(p.gold);
        if (matByName.mat_elven_glass) matByName.mat_elven_glass.color.set(p.glass);
        if (matByName.mat_elven_glow) {
            matByName.mat_elven_glow.color.set(g);
            setDayEmissive(matByName.mat_elven_glow, g, 0.22);
            setNightEmissive(matByName.mat_elven_glow, g, 1.55);
        }
    });

    // --- 1. Corner Sculpted Elven Legs & Base Bed Frame ---
    const postInsetX = L.halfW - 0.065 * S;
    const postInsetZ = L.halfL - 0.065 * S;
    const legGeo = makeLatheProfile([
        [0, 0],
        [0.028 * S, 0],
        [0.034 * S, 0.032 * S],
        [0.025 * S, 0.095 * S],
        [0.044 * S, 0.175 * S],
        [0.050 * S, 0.245 * S],
        [0.042 * S, 0.415 * S],
        [0, 0.415 * S]
    ], lodSeg(12, 8));
    const footCapGeo = makeLatheProfile([
        [0, 0],
        [0.030 * S, 0],
        [0.036 * S, 0.036 * S],
        [0.028 * S, 0.052 * S],
        [0, 0.052 * S]
    ], lodSeg(12, 8));
    const collarGeo = makeLatheProfile([
        [0, 0],
        [0.048 * S, 0],
        [0.056 * S, 0.022 * S],
        [0.048 * S, 0.044 * S],
        [0, 0.044 * S]
    ], lodSeg(12, 8));

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * postInsetX;
            const pz = sz * postInsetZ;
            const leg = markNamedPart(makeMesh(`bed_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(px, 0, pz);
            const cap = makeMesh(`bed_foot_cap_${tag}`, footCapGeo, matGold);
            cap.position.set(px, 0, pz);
            const col = makeMesh(`bed_leg_collar_${tag}`, collarGeo, matGold);
            col.position.set(px, L.frameTopY - 0.022 * S, pz);
            animGroup.add(leg, cap, col);
        }
    }
    legGeo.dispose(); footCapGeo.dispose(); collarGeo.dispose();

    // Side rails & recessed decorative side inlays
    const railMidY = L.frameBotY + L.frameH * 0.5;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideRail = markNamedPart(makeMesh(
            `bed_side_rail_${tag}`,
            makeRoundedBox(L.railThick, L.frameH, L.bedL - 0.14 * S, 0.016 * S, 2, L.smooth),
            matWood
        ));
        sideRail.position.set(sx * (L.halfW - L.railThick * 0.5 - 0.02 * S), railMidY, 0);
        const sideTrim = makeMesh(
            `bed_side_trim_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.026 * S, L.bedL - 0.26 * S, 0.006 * S, 1, 2.5)),
            matGold
        );
        sideTrim.position.set(sx * (L.halfW - 0.016 * S), L.frameTopY - 0.022 * S, 0);
        const sideLowerBead = makeMesh(
            `bed_side_bead_${tag}`,
            makeRoundedBox(0.018 * S, 0.028 * S, L.bedL - 0.22 * S, 0.008 * S, 1, 2.5),
            matWoodDark
        );
        sideLowerBead.position.set(sx * (L.halfW - 0.018 * S), L.frameBotY + 0.016 * S, 0);
        animGroup.add(sideRail, sideTrim, sideLowerBead);
    }

    // Internal bed deck & under-bed trundle housing runners
    const bedDeck = markNamedPart(makeMesh(
        'bed_slat_deck',
        makeRoundedBox(L.bedW - 0.14 * S, 0.048 * S, L.bedL - 0.16 * S, 0.010 * S, 1, 2.4),
        matWoodDark
    ));
    bedDeck.position.set(0, L.mattressBotY - 0.024 * S, 0);
    animGroup.add(bedDeck);

    for (const sx of [-1, 1]) {
        const runner = makeMesh(
            `bed_trundle_runner_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.032 * S, 0.042 * S, L.drawerD + 0.06 * S, 0.008 * S, 1, 2.5),
            matWoodDark
        );
        runner.position.set(sx * (L.drawerW * 0.5 + 0.028 * S), L.frameBotY - 0.012 * S, L.halfL - L.drawerD * 0.5 - 0.05 * S);
        animGroup.add(runner);
    }

    // --- 2. Arched Elven Headboard (-Z) with Back-3/4 Detailing ---
    const hbZ = -L.halfL + 0.065 * S;
    const hbHalfW = L.halfW - 0.05 * S;
    const hbBotY = L.frameBotY;
    const hbPts = [
        [-hbHalfW, hbBotY],
        [hbHalfW, hbBotY],
        [hbHalfW, hbBotY + 0.56 * S],
        [hbHalfW * 0.88, hbBotY + 0.82 * S],
        [hbHalfW * 0.56, hbBotY + 1.00 * S],
        [hbHalfW * 0.22, hbBotY + 1.09 * S],
        [0, L.headboardH],
        [-hbHalfW * 0.22, hbBotY + 1.09 * S],
        [-hbHalfW * 0.56, hbBotY + 1.00 * S],
        [-hbHalfW * 0.88, hbBotY + 0.82 * S],
        [-hbHalfW, hbBotY + 0.56 * S]
    ];
    const headboardCore = markNamedPart(makeMesh(
        'bed_headboard_arch',
        bakeConvexEdgeHighlight(makeBeveledExtrude(hbPts, L.headboardThick, 0.016 * S, {
            axis: 'z', cornerRadius: 0.045 * S, cornerSegments: 4, bevelSegments: 2
        })),
        matWood
    ));
    headboardCore.position.set(0, 0, hbZ);
    animGroup.add(headboardCore);

    // Front headboard upholstered cushion insert + gilded arch vine rib
    const hbCushion = makeMesh(
        'bed_headboard_cushion',
        makeRoundedBox(L.bedW - 0.34 * S, 0.54 * S, 0.042 * S, 0.018 * S, 2, 2.2),
        matCloth
    );
    hbCushion.position.set(0, L.seatY + 0.24 * S, hbZ + L.headboardThick * 0.5 + 0.012 * S);
    animGroup.add(hbCushion);

    const hbArchVinePts = [
        [-hbHalfW * 0.92, hbBotY + 0.44 * S, hbZ + L.headboardThick * 0.5 + 0.008 * S],
        [-hbHalfW * 0.80, hbBotY + 0.78 * S, hbZ + L.headboardThick * 0.5 + 0.012 * S],
        [-hbHalfW * 0.42, hbBotY + 0.98 * S, hbZ + L.headboardThick * 0.5 + 0.016 * S],
        [0, L.headboardH - 0.03 * S, hbZ + L.headboardThick * 0.5 + 0.020 * S],
        [hbHalfW * 0.42, hbBotY + 0.98 * S, hbZ + L.headboardThick * 0.5 + 0.016 * S],
        [hbHalfW * 0.80, hbBotY + 0.78 * S, hbZ + L.headboardThick * 0.5 + 0.012 * S],
        [hbHalfW * 0.92, hbBotY + 0.44 * S, hbZ + L.headboardThick * 0.5 + 0.008 * S]
    ];
    const hbFrontVine = makeMesh(
        'bed_headboard_gold_vine',
        makeTaperedTube(hbArchVinePts, [0.014 * S, 0.018 * S, 0.020 * S, 0.024 * S, 0.020 * S, 0.018 * S, 0.014 * S], lodSeg(20, 12), lodSeg(8, 6)),
        matGold
    );
    animGroup.add(hbFrontVine);

    // Front headboard filigree medallion & glowing moonstone gem
    const rMedallion = 0.115 * S;
    const hbMedallionGeo = makeLatheProfile([
        [0, 0], [rMedallion, 0], [rMedallion * 1.04, 0.012 * S], [rMedallion * 0.94, 0.026 * S], [0, 0.026 * S]
    ], lodSeg(16, 10));
    const hbFrontMedallion = markNamedPart(makeMesh('bed_headboard_medallion_f', hbMedallionGeo, matGold));
    hbFrontMedallion.rotation.x = Math.PI * 0.5;
    hbFrontMedallion.position.set(0, L.headboardH - 0.20 * S, hbZ + L.headboardThick * 0.5 + 0.004 * S);
    animGroup.add(hbFrontMedallion);
    mountSurfaceDecal('bed_headboard_crest_f', hbFrontMedallion, matMedallionDecal, [rMedallion * 1.65, rMedallion * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const hbCrestGem = makeMesh(
        'bed_headboard_moon_gem',
        makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)),
        matGlow,
        false
    );
    hbCrestGem.scale.set(0.85, 1.35, 0.55);
    hbCrestGem.position.set(0, L.headboardH + 0.045 * S, hbZ + 0.005 * S);
    animGroup.add(hbCrestGem);

    // Back-3/4 Headboard Detailing: recessed wainscoting + vertical spine ribs + rear medallion
    const hbBackPanel = markNamedPart(makeMesh(
        'bed_headboard_back_panel',
        makeRecessedPanel(L.bedW - 0.30 * S, 0.68 * S, 0.032 * S, 0.045 * S, 0.018 * S, 0.008 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    hbBackPanel.position.set(0, hbBotY + 0.40 * S, hbZ - L.headboardThick * 0.5 - 0.006 * S);
    animGroup.add(hbBackPanel);

    for (const bx of [-0.28, 0, 0.28]) {
        const rib = makeMesh(
            `bed_headboard_back_rib_${bx === 0 ? 'c' : bx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.024 * S, 0.60 * S, 0.018 * S, 0.006 * S, 1, 2.5),
            matGold
        );
        rib.position.set(bx * L.bedW, hbBotY + 0.40 * S, hbZ - L.headboardThick * 0.5 - 0.020 * S);
        animGroup.add(rib);
    }

    const hbBackMedallion = makeMesh('bed_headboard_medallion_b', hbMedallionGeo, matGold);
    hbBackMedallion.rotation.x = -Math.PI * 0.5;
    hbBackMedallion.position.set(0, L.headboardH - 0.22 * S, hbZ - L.headboardThick * 0.5 - 0.004 * S);
    animGroup.add(hbBackMedallion);
    mountSurfaceDecal('bed_headboard_crest_b', hbBackMedallion, matMedallionDecal, [rMedallion * 1.65, rMedallion * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });
    hbMedallionGeo.dispose();

    // --- 3. Sculpted Lower Footboard (+Z, Clear Above Trundle Drawer) ---
    const fbZ = L.halfL - 0.065 * S;
    const fbBotY = L.frameBotY;
    const fbPts = [
        [-hbHalfW, fbBotY],
        [hbHalfW, fbBotY],
        [hbHalfW, L.footboardH - 0.14 * S],
        [hbHalfW * 0.62, L.footboardH - 0.04 * S],
        [0, L.footboardH],
        [-hbHalfW * 0.62, L.footboardH - 0.04 * S],
        [-hbHalfW, L.footboardH - 0.14 * S]
    ];
    const footboard = markNamedPart(makeMesh(
        'bed_footboard_arch',
        bakeConvexEdgeHighlight(makeBeveledExtrude(fbPts, L.footboardThick, 0.014 * S, {
            axis: 'z', cornerRadius: 0.036 * S, cornerSegments: 3, bevelSegments: 2
        })),
        matWood
    ));
    footboard.position.set(0, 0, fbZ);
    const fbTrim = makeMesh(
        'bed_footboard_gold_trim',
        makeTaperedTube([
            [-hbHalfW * 0.88, L.footboardH - 0.15 * S, fbZ + L.footboardThick * 0.5 + 0.006 * S],
            [-hbHalfW * 0.45, L.footboardH - 0.04 * S, fbZ + L.footboardThick * 0.5 + 0.010 * S],
            [0, L.footboardH - 0.01 * S, fbZ + L.footboardThick * 0.5 + 0.012 * S],
            [hbHalfW * 0.45, L.footboardH - 0.04 * S, fbZ + L.footboardThick * 0.5 + 0.010 * S],
            [hbHalfW * 0.88, L.footboardH - 0.15 * S, fbZ + L.footboardThick * 0.5 + 0.006 * S]
        ], [0.012 * S, 0.015 * S, 0.018 * S, 0.015 * S, 0.012 * S], lodSeg(16, 10), lodSeg(8, 6)),
        matGold
    );
    animGroup.add(footboard, fbTrim);

    // --- 4. Mattress, Quilted Duvet, Asymmetric Throw Blanket, Pillows & Bolster ---
    const mattress = markNamedPart(makeMesh(
        'bed_mattress',
        makeRoundedBox(L.mattressW, L.mattressH, L.mattressL, 0.068 * S, 3, 2.2),
        matLinen
    ));
    mattress.position.set(0, L.mattressBotY + L.mattressH * 0.5, 0);
    animGroup.add(mattress);

    const duvetL = L.mattressL * 0.68;
    const duvet = markNamedPart(makeMesh(
        'bed_duvet_quilt',
        makeRoundedBox(L.mattressW + 0.045 * S, 0.115 * S, duvetL, 0.048 * S, 3, 2.2),
        matCloth
    ));
    duvet.position.set(0, L.seatY - 0.008 * S, L.mattressL * 0.5 - duvetL * 0.5 - 0.02 * S);

    const duvetCuff = makeMesh(
        'bed_duvet_fold_cuff',
        makeRoundedBox(L.mattressW + 0.055 * S, 0.068 * S, 0.16 * S, 0.030 * S, 2, 2.2),
        matSilk
    );
    duvetCuff.position.set(0, L.seatY + 0.032 * S, L.mattressL * 0.5 - duvetL + 0.05 * S);
    animGroup.add(duvet, duvetCuff);

    // Asymmetric draped runner & small tilted elven storybook (Hero Asymmetry)
    const runner = makeMesh(
        'bed_silk_runner',
        makeRoundedBox(L.mattressW + 0.07 * S, 0.034 * S, 0.32 * S, 0.014 * S, 2, 2.25),
        matSilk
    );
    runner.position.set(0, L.seatY + 0.044 * S, L.mattressL * 0.30);
    runner.rotation.y = (rand() - 0.5) * 0.03;
    animGroup.add(runner);

    const bookCover = makeMesh(
        'bed_elven_tome',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, 0.24 * S, 0.008 * S, 2, 2.4)),
        matWoodDark
    );
    bookCover.position.set(-L.mattressW * 0.28, L.seatY + 0.072 * S, L.mattressL * 0.28);
    bookCover.rotation.y = 0.24 + (rand() - 0.5) * 0.05;
    const bookClasp = makeMesh(
        'bed_elven_tome_clasp',
        makeRoundedBox(0.032 * S, 0.040 * S, 0.055 * S, 0.006 * S, 1, 2.5),
        matGold
    );
    bookClasp.position.set(0.082 * S, 0, 0);
    bookCover.add(bookClasp);
    animGroup.add(bookCover);

    // Two plush sleeping pillows + 1 central elven bolster cushion
    const pillowW = Math.min(0.56 * S, L.mattressW * 0.43);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pillow = markNamedPart(makeMesh(
            `bed_pillow_${tag}`,
            makeRoundedBox(pillowW, 0.145 * S, 0.34 * S, 0.062 * S, 3, 2.15),
            matLinen
        ));
        pillow.position.set(sx * (pillowW * 0.54), L.seatY + 0.085 * S, -L.mattressL * 0.35);
        pillow.rotation.set(0.32, sx * -0.06, sx * 0.03);
        animGroup.add(pillow);
    }

    const rBolster = 0.072 * S;
    const bolsterLen = Math.min(0.62 * S, L.mattressW * 0.44);
    const bolsterGeo = makeLatheProfile([
        [0, -bolsterLen * 0.5],
        [rBolster * 0.42, -bolsterLen * 0.5],
        [rBolster * 0.92, -bolsterLen * 0.42],
        [rBolster, 0],
        [rBolster * 0.92, bolsterLen * 0.42],
        [rBolster * 0.42, bolsterLen * 0.5],
        [0, bolsterLen * 0.5]
    ], lodSeg(12, 8));
    const bolster = markNamedPart(makeMesh('bed_bolster_cushion', bolsterGeo, matSilk));
    bolster.rotation.z = Math.PI * 0.5;
    bolster.position.set(0.04 * S, L.seatY + rBolster * 0.92, -L.mattressL * 0.21);
    bolster.rotation.y = 0.05;
    animGroup.add(bolster);
    bolsterGeo.dispose();

    // --- 5. Sliding Under-Bed Elven Trundle Drawer (prismatic_slide) ---
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_trundle_pivot', animGroup, [0, L.drawerY, L.halfL - 0.06 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_trundle_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'bed_trundle_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'bed_trundle_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.012 * S, 0.028 * S, 0.009 * S, 2, 2.4)),
        matWoodDark
    );
    drawerFront.position.set(0, 0, 0.010 * S);

    const drawerPull = makeMesh(
        'bed_trundle_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.024 * S, 0.028 * S, 0.007 * S, 1, 2.5)),
        matGold
    );
    drawerPull.position.set(0, 0.005 * S, 0.030 * S);

    // Folded linen roll seated inside the recessed trundle cavity
    const storedLinen = makeMesh(
        'bed_trundle_stored_linen',
        makeRoundedBox(L.drawerW * 0.58, L.drawerH * 0.46, L.drawerD * 0.52, 0.022 * S, 2, 2.2),
        matLinen
    );
    storedLinen.position.set(-L.drawerW * 0.12, -0.012 * S, -L.drawerD * 0.48);
    drawerOff.add(drawerBox, drawerFront, drawerPull, storedLinen);

    // --- 6. Optional Elven Canopy Bough-Posts, Crown Ring, Valance Drapes & Hanging Lantern ---
    if (hasCanopyArch) {
        const canopyGroup = makeGroup('bed_canopy_assembly');
        animGroup.add(canopyGroup);

        const crownY = L.canopyH;
        const crownRx = L.halfW * 0.52;
        const crownRz = L.halfL * 0.58;

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const bx = sx * postInsetX;
                const bz = sz * postInsetZ;
                const boughPts = [
                    [bx, L.frameTopY - 0.02 * S, bz],
                    [bx + sx * 0.045 * S, 1.02 * S, bz + sz * 0.03 * S],
                    [bx - sx * 0.03 * S, 1.62 * S, bz - sz * 0.04 * S],
                    [sx * crownRx * 0.96, crownY - 0.04 * S, sz * crownRz * 0.96]
                ];
                const bough = markNamedPart(makeMesh(
                    `bed_canopy_bough_${tag}`,
                    makeTaperedTube(boughPts, [0.042 * S, 0.034 * S, 0.026 * S, 0.020 * S], lodSeg(16, 10), lodSeg(8, 6)),
                    matWood
                ));
                canopyGroup.add(bough);

                // Gilded spiral vine accent hugging each corner post
                const vinePts = [
                    [bx - sx * 0.02 * S, L.frameTopY + 0.10 * S, bz + sz * 0.02 * S],
                    [bx + sx * 0.068 * S, 0.96 * S, bz - sz * 0.01 * S],
                    [bx - sx * 0.01 * S, 1.54 * S, bz + sz * 0.03 * S],
                    [sx * crownRx * 0.90, crownY - 0.07 * S, sz * crownRz * 0.90]
                ];
                const vine = makeMesh(
                    `bed_canopy_vine_${tag}`,
                    makeTaperedTube(vinePts, [0.010 * S, 0.012 * S, 0.010 * S, 0.008 * S], lodSeg(14, 8), 6),
                    matGold
                );
                canopyGroup.add(vine);
            }
        }

        // Overhead gilded canopy crown ring (closed elliptical bough loop)
        const crownPts = [];
        const crownN = 16;
        for (let i = 0; i < crownN; i++) {
            const ang = (i / crownN) * Math.PI * 2;
            crownPts.push([
                Math.cos(ang) * crownRx,
                crownY - 0.035 * S + Math.cos(ang * 2) * 0.028 * S,
                Math.sin(ang) * crownRz
            ]);
        }
        const crownRing = markNamedPart(makeMesh(
            'bed_canopy_crown_ring',
            makeTaperedTube(crownPts, 0.022 * S, lodSeg(24, 16), lodSeg(8, 6), { closed: true }),
            matGold
        ));
        canopyGroup.add(crownRing);

        // Cross arch ribs supporting the central lantern
        makeStrutBetween('bed_canopy_rib_x', [-crownRx, crownY - 0.01 * S, 0], [crownRx, crownY - 0.01 * S, 0], 0.014 * S, matGold, { parent: canopyGroup, embed: 0.01 * S });
        makeStrutBetween('bed_canopy_rib_z', [0, crownY - 0.01 * S, -crownRz], [0, crownY - 0.01 * S, crownRz], 0.014 * S, matGold, { parent: canopyGroup, embed: 0.01 * S });

        // Draped gossamer canopy valances along left & right eaves
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const drape = markNamedPart(makeMesh(
                `bed_canopy_drape_${tag}`,
                makeSubdividedSheet(crownRz * 1.72, 0.34 * S, 0.008 * S, {
                    segX: 10, segY: 5, topWidthRatio: 1.0, bottomWidthRatio: 0.90,
                    curveZ: 0.045 * S, pleatAmp: 0.018 * S, pleatCount: 4, centered: false
                }),
                matSilk,
                false
            ));
            drape.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            drape.position.set(sx * (crownRx + 0.012 * S), crownY - 0.02 * S, 0);
            canopyGroup.add(drape);
        }

        // Hanging moon-crystal lantern at canopy center
        const lanternTopY = crownY - 0.02 * S;
        const lanternY = crownY - 0.30 * S;
        makeStrutBetween('bed_lantern_chain', [0, lanternTopY, 0], [0, lanternY + 0.095 * S, 0], 0.008 * S, matGold, { parent: canopyGroup });

        const lanternCapGeo = makeLatheProfile([
            [0, 0.11 * S], [0.024 * S, 0.085 * S], [0.068 * S, 0.055 * S], [0.072 * S, 0.042 * S], [0, 0.042 * S]
        ], lodSeg(10, 8));
        const lanternBaseGeo = makeLatheProfile([
            [0, -0.105 * S], [0.018 * S, -0.085 * S], [0.062 * S, -0.055 * S], [0, -0.055 * S]
        ], lodSeg(10, 8));
        const lanternCap = makeMesh('bed_lantern_cap', lanternCapGeo, matGold);
        const lanternBase = makeMesh('bed_lantern_base', lanternBaseGeo, matGold);
        const lanternGlass = markNamedPart(makeMesh(
            'bed_lantern_glass',
            makeLatheProfile([
                [0, -0.056 * S], [0.056 * S, -0.054 * S], [0.068 * S, 0], [0.056 * S, 0.046 * S], [0, 0.046 * S]
            ], lodSeg(10, 8)),
            matGlass,
            false
        ));
        const lanternCore = makeMesh(
            'bed_lantern_crystal_core',
            makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)),
            matGlow,
            false
        );
        lanternCore.scale.set(0.85, 1.30, 0.85);
        for (const m of [lanternCap, lanternBase, lanternGlass, lanternCore]) {
            m.position.set(0, lanternY, 0);
            canopyGroup.add(m);
        }
        lanternCapGeo.dispose(); lanternBaseGeo.dispose();
    } else {
        // Low-silhouette leaf finials on the 4 corner posts when canopy is disabled
        const finialGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.048 * S, 0.035 * S], [0.026 * S, 0.095 * S], [0.008 * S, 0.135 * S], [0, 0.148 * S]
        ], lodSeg(10, 8));
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const finial = makeMesh(`bed_foot_finial_${tag}`, finialGeo, matGold);
            finial.position.set(sx * postInsetX, L.footboardH - 0.12 * S, postInsetZ);
            animGroup.add(finial);
        }
        finialGeo.dispose();
    }

    // --- 7. Sockets & Analytical Colliders ---
    addSocket('seat_point', animGroup, [0, L.seatY, 0.12 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('tabletop_center', animGroup, [0, L.seatY, -0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([bedDeck, mattress, headboardCore, footboard], { name: 'col_bed_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([drawerBox, drawerFront], { name: 'col_bed_trundle', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}