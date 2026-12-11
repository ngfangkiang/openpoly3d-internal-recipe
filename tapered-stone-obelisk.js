// Asset: tapered_stone_obelisk | Pack: ancient_egypt | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'tapered_stone_obelisk',
    name: 'Tapered Stone Obelisk',
    pack: 'ancient_egypt',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['monument_landmark', 'night_runes', 'equippable_sockets'],
    sceneTags: ['obelisk', 'monument', 'ancient_egypt', 'stone', 'ruins', 'desert', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sandstone_gold', options: ['sandstone_gold', 'granite_lapis', 'obsidian_sun'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftHeight: { type: 'number', group: 'proportion', default: 6.0, min: 4.8, max: 7.6, step: 0.4 },
        hasBraziersAndStele: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sunlit Sandstone Obelisk',
            values: { colorway: 'sandstone_gold', accentColor: '', shaftHeight: 6.0, hasBraziersAndStele: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Waymarker',
            values: { colorway: 'sandstone_gold', accentColor: '', shaftHeight: 4.8, hasBraziersAndStele: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Imperial Lapis Monolith',
            values: { colorway: 'granite_lapis', accentColor: '', shaftHeight: 7.6, hasBraziersAndStele: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Starlit Obsidian Spire',
            values: { colorway: 'obsidian_sun', accentColor: '#00E5FF', shaftHeight: 6.4, hasBraziersAndStele: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Solitary Granite Needle',
            values: { colorway: 'granite_lapis', accentColor: '#FF9E2C', shaftHeight: 7.2, hasBraziersAndStele: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['sandstone_temple_pylon', 'anubis_guardian_statue', 'desert_oasis_palms', 'ceremonial_sun_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, placeOnPlinth,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sandstone_gold', 'granite_lapis', 'obsidian_sun'], 'sandstone_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftHeight = clamp(options.shaftHeight, 4.8, 7.6, 6.0);
    const hasBraziersAndStele = options.hasBraziersAndStele !== undefined ? Boolean(options.hasBraziersAndStele) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, shaftHeight, hasBraziersAndStele, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        sandstone_gold: {
            stone: '#D6B682',
            stoneDark: '#A88758',
            trim: '#2A5C8A',
            gold: '#D9A74A',
            bronze: '#5A4734',
            foliage: '#5B8A47',
            glow: '#FF9E2C'
        },
        granite_lapis: {
            stone: '#8B8E94',
            stoneDark: '#5F646D',
            trim: '#264E86',
            gold: '#DFB154',
            bronze: '#45484F',
            foliage: '#4E7D44',
            glow: '#00E5FF'
        },
        obsidian_sun: {
            stone: '#3E424D',
            stoneDark: '#292C35',
            trim: '#8A3828',
            gold: '#E2AC44',
            bronze: '#4B3C30',
            foliage: '#4B6B3E',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sandstone_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW1: 3.35 * S,
        plinthH1: 0.28 * S,
        plinthW2: 2.58 * S,
        plinthH2: 0.26 * S,
        pedestalW: 1.76 * S,
        pedestalH: 0.82 * S,
        pedestalTaper: 0.90,
        corniceW: 1.66 * S,
        corniceH: 0.20 * S,
        shaftBaseW: 1.12 * S,
        shaftH: shaftHeight * S,
        shaftTaper: 0.60,
        neckH: 0.16 * S,
        pyrH: 0.86 * S,
        hasBraziersAndStele: hasBraziersAndStele ? 1 : 0
    });

    const matStone = makeMat('mat_obelisk_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneDark = makeMat('mat_obelisk_stone_dark', 'stone_mineral', {
        color: pal.stoneDark,
        roughness: 0.85,
        metalness: 0.03,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_obelisk_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.56,
        metalness: 0.08
    });
    const matGold = makeMat('mat_obelisk_gold', 'metal_hardware', {
        color: pal.gold,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBronze = makeMat('mat_obelisk_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matFoliage = makeMat('mat_obelisk_foliage', 'primary_surface', {
        color: pal.foliage,
        roughness: 0.78,
        metalness: 0.02
    });
    const matGlow = makeMat('mat_obelisk_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const hieroglyphDecalMat = makeCanvasDecal('mat_obelisk_hieroglyphs', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.stoneDark,
            primaryColor: pal.gold,
            accentColor: pal.trim
        });
    }, {
        width: 512,
        height: 512,
        roughness: 0.52,
        metalness: 0.16
    });

    const steleDecalMat = makeCanvasDecal('mat_obelisk_stele_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.stoneDark,
            primaryColor: pal.gold,
            accentColor: glowHex
        });
    }, {
        width: 512,
        height: 512,
        roughness: 0.46,
        metalness: 0.18
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sandstone_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_obelisk_stone) matByName.mat_obelisk_stone.color.set(p.stone);
        if (matByName.mat_obelisk_stone_dark) matByName.mat_obelisk_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_obelisk_trim) matByName.mat_obelisk_trim.color.set(p.trim);
        if (matByName.mat_obelisk_gold) matByName.mat_obelisk_gold.color.set(p.gold);
        if (matByName.mat_obelisk_bronze) matByName.mat_obelisk_bronze.color.set(p.bronze);
        if (matByName.mat_obelisk_foliage) matByName.mat_obelisk_foliage.color.set(p.foliage);
        if (matByName.mat_obelisk_glow) {
            matByName.mat_obelisk_glow.color.set(g);
            setDayEmissive(matByName.mat_obelisk_glow, g, 0.22);
            setNightEmissive(matByName.mat_obelisk_glow, g, 1.55);
        }
    });

    // ---- Primary Massing: Stepped Plinth & Battered Pedestal ----
    const plinthTier1 = markNamedPart(makeMesh(
        'obelisk_plinth_tier1',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW1, L.plinthH1, L.plinthW1, 0.06 * S, 2, 2.45, 0.96)),
        matStoneDark
    ));
    plinthTier1.position.set(0, L.plinthH1 * 0.5, 0);
    animGroup.add(plinthTier1);

    const tier2BaseY = L.plinthH1 - 0.02 * S;
    const plinthTier2 = markNamedPart(makeMesh(
        'obelisk_plinth_tier2',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW2, L.plinthH2, L.plinthW2, 0.05 * S, 2, 2.45, 0.95)),
        matStone
    ));
    plinthTier2.position.set(0, tier2BaseY + L.plinthH2 * 0.5, 0);
    animGroup.add(plinthTier2);

    const pedBaseY = tier2BaseY + L.plinthH2 - 0.02 * S;
    const pedestal = markNamedPart(makeMesh(
        'obelisk_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalW, 0.06 * S, 2, 2.40, L.pedestalTaper)),
        matStone
    ));
    pedestal.position.set(0, pedBaseY + L.pedestalH * 0.5, 0);
    animGroup.add(pedestal);

    const corniceBaseY = pedBaseY + L.pedestalH - 0.02 * S;
    const pedestalCornice = markNamedPart(makeMesh(
        'obelisk_pedestal_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceW, 0.04 * S, 2, 2.45, 1.08)),
        matStoneDark
    ));
    pedestalCornice.position.set(0, corniceBaseY + L.corniceH * 0.5, 0);
    animGroup.add(pedestalCornice);

    // Front ceremonial entry steps on +Z (non-overlapping stepped slabs)
    const step1 = makeMesh(
        'obelisk_entry_step_1',
        bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.14 * S, 0.36 * S, 0.03 * S, 2, 2.45)),
        matStone
    );
    step1.position.set(0, 0.07 * S, L.plinthW1 * 0.5 + 0.14 * S);
    const step2 = makeMesh(
        'obelisk_entry_step_2',
        bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.24 * S, 0.34 * S, 0.03 * S, 2, 2.45)),
        matStoneDark
    );
    step2.position.set(0, L.plinthH1 + 0.10 * S, L.plinthW2 * 0.5 + 0.13 * S);
    animGroup.add(step1, step2);

    // 4 Corner stone bollards strictly clamped inside tier1 footprint
    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.44 * S, 0.30 * S, 0.04 * S, 2, 2.45, 0.88));
    const bollardCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.10 * S, 0.36 * S, 0.03 * S, 2, 2.45));
    const bollardOff = L.plinthW1 * 0.5 - 0.28 * S;
    for (const [idx, [sx, sz]] of [[-1, 1], [1, 1], [-1, -1], [1, -1]].entries()) {
        const b = makeMesh(`plinth_bollard_${idx + 1}`, bollardGeo, matStone);
        b.position.set(sx * bollardOff, L.plinthH1 + 0.20 * S, sz * bollardOff);
        const bc = makeMesh(`plinth_bollard_cap_${idx + 1}`, bollardCapGeo, matStoneDark);
        bc.position.set(sx * bollardOff, L.plinthH1 + 0.44 * S, sz * bollardOff);
        animGroup.add(b, bc);
    }
    bollardGeo.dispose();
    bollardCapGeo.dispose();

    // 4 Recessed relief panels proud of the battered pedestal walls
    const pedPanelGeo = makeRecessedPanel(0.96 * S, 0.48 * S, 0.14 * S, 0.09 * S, 0.05 * S, 0.018 * S);
    const pedPanelY = pedBaseY + L.pedestalH * 0.50;
    const pedWallAtY = L.pedestalW * 0.5 * (1 - (1 - L.pedestalTaper) * 0.50);
    const pedSlope = Math.atan2(L.pedestalW * 0.5 * (1 - L.pedestalTaper), L.pedestalH);
    const pedRadial = pedWallAtY + 0.042 * S;
    for (const [tag, ry] of [['f', 0], ['b', Math.PI], ['l', Math.PI * 0.5], ['r', -Math.PI * 0.5]]) {
        const pp = makeMesh(`pedestal_panel_${tag}`, pedPanelGeo, matTrim);
        pp.position.set(Math.sin(ry) * pedRadial, pedPanelY, Math.cos(ry) * pedRadial);
        pp.rotation.set(0, ry, 0);
        pp.rotateX(-pedSlope);
        animGroup.add(pp);
    }
    pedPanelGeo.dispose();

    // ---- Primary Massing: Tapered Obelisk Shaft & Collars ----
    const shaftBaseY = corniceBaseY + L.corniceH - 0.03 * S;
    const shaftMesh = markNamedPart(makeMesh(
        'obelisk_shaft_main',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftBaseW, L.shaftH, L.shaftBaseW, 0.055 * S, 2, 2.45, L.shaftTaper)),
        matStone
    ));
    shaftMesh.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const shaftWAt = (u) => L.shaftBaseW * (1 - (1 - L.shaftTaper) * u);
    const shaftSlope = Math.atan2(L.shaftBaseW * 0.5 * (1 - L.shaftTaper), L.shaftH);

    // Base & upper stepped collar bands (proud of shaft by >= 0.03 * S per side)
    const baseCollarW = shaftWAt(0.03) + 0.14 * S;
    const baseCollar = markNamedPart(makeMesh(
        'obelisk_shaft_base_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(baseCollarW, 0.24 * S, baseCollarW, 0.035 * S, 2, 2.45, 0.94)),
        matStoneDark
    ));
    baseCollar.position.set(0, shaftBaseY + 0.10 * S, 0);
    animGroup.add(baseCollar);

    const upperCollarU = 0.93;
    const upperCollarW = shaftWAt(upperCollarU) + 0.10 * S;
    const upperCollar = markNamedPart(makeMesh(
        'obelisk_shaft_upper_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(upperCollarW, 0.16 * S, upperCollarW, 0.03 * S, 2, 2.45, 0.96)),
        matGold
    ));
    upperCollar.position.set(0, shaftBaseY + L.shaftH * upperCollarU, 0);
    animGroup.add(upperCollar);

    // 4 Tapered recessed hieroglyph cartouche frames + 512px decals + localized rune inlays (4-view polish)
    const cartU = 0.46;
    const cartY = shaftBaseY + L.shaftH * cartU;
    const cartW = shaftWAt(cartU) * 0.54;
    const cartH = L.shaftH * 0.56;
    const cartD = 0.14 * S;
    const cartRecess = 0.055 * S;
    const cartGeo = makeRecessedPanel(cartW, cartH, cartD, 0.065 * S, cartRecess, 0.014 * S);
    const cartRadial = shaftWAt(cartU) * 0.5 + 0.044 * S;

    const runeU = 0.855;
    const runeY = shaftBaseY + L.shaftH * runeU;
    const runeW = shaftWAt(runeU) * 0.46;
    const runeGeo = makeRoundedBox(runeW, 0.11 * S, 0.05 * S, 0.012 * S, 1, 2.5);
    const runeRadial = shaftWAt(runeU) * 0.5 + 0.012 * S;

    for (const [tag, ry] of [['f', 0], ['b', Math.PI], ['l', Math.PI * 0.5], ['r', -Math.PI * 0.5]]) {
        const cf = makeMesh(`obelisk_cartouche_${tag}`, cartGeo, matStoneDark);
        cf.position.set(Math.sin(ry) * cartRadial, cartY, Math.cos(ry) * cartRadial);
        cf.rotation.set(0, ry, 0);
        cf.rotateX(-shaftSlope);
        animGroup.add(cf);
        cf.updateMatrixWorld(true);

        mountSurfaceDecal(`obelisk_hieroglyph_${tag}`, cf, hieroglyphDecalMat, [cartW * 0.68, cartH * 0.82], {
            face: '+z',
            insideRecess: true,
            recessDepth: cartRecess,
            surfaceOffset: 0.006 * S,
            parent: animGroup
        });

        const rn = makeMesh(`obelisk_rune_inlay_${tag}`, runeGeo, matGlow, false);
        rn.position.set(Math.sin(ry) * runeRadial, runeY, Math.cos(ry) * runeRadial);
        rn.rotation.set(0, ry, 0);
        rn.rotateX(-shaftSlope);
        animGroup.add(rn);
    }
    cartGeo.dispose();
    runeGeo.dispose();

    // ---- Crown: Stepped Neck Molding, Chiseled Pyramidion & Apex Finial ----
    const neckBaseY = shaftBaseY + L.shaftH - 0.02 * S;
    const shaftTopW = shaftWAt(1.0);
    const neckMolding = markNamedPart(makeMesh(
        'obelisk_neck_molding',
        bakeConvexEdgeHighlight(makeRoundedBox(shaftTopW + 0.06 * S, L.neckH, shaftTopW + 0.06 * S, 0.025 * S, 2, 2.45, 1.06)),
        matStoneDark
    ));
    neckMolding.position.set(0, neckBaseY + L.neckH * 0.5, 0);
    animGroup.add(neckMolding);

    const pyrBaseY = neckBaseY + L.neckH - 0.015 * S;
    const rPyrBase = ((shaftTopW + 0.04 * S) * 0.98) / Math.SQRT2;
    const pyrRawGeo = makeLatheProfile([
        [0, 0],
        [rPyrBase, 0],
        [rPyrBase, 0.06 * S],
        [rPyrBase * 0.92, 0.11 * S],
        [0.03 * S, L.pyrH],
        [0, L.pyrH]
    ], 4);
    const pyrGeo = bakeConvexEdgeHighlight(makeFaceted(pyrRawGeo));
    const pyramidion = markNamedPart(makeMesh('obelisk_pyramidion', pyrGeo, matGold));
    pyramidion.position.set(0, pyrBaseY, 0);
    pyramidion.rotation.y = Math.PI * 0.25;
    animGroup.add(pyramidion);

    const apexBaseY = pyrBaseY + L.pyrH - 0.03 * S;
    const rApexRing = 0.095 * S;
    const apexRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [rApexRing, 0.02 * S],
        [rApexRing * 1.15, 0.06 * S],
        [rApexRing * 0.75, 0.11 * S],
        [0, 0.12 * S]
    ], 12));
    const apexRing = makeMesh('obelisk_apex_cap', apexRingGeo, matBronze);
    apexRing.position.set(0, apexBaseY, 0);
    animGroup.add(apexRing);

    const rApexGem = 0.085 * S;
    const apexGem = markNamedPart(makeMesh(
        'obelisk_apex_gem',
        makeSmoothBlob(rApexGem, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0 }),
        matGlow,
        false
    ));
    apexGem.position.set(0, apexBaseY + 0.14 * S, 0);
    animGroup.add(apexGem);

    // ---- Hero Asymmetric Accents (Always Present, Strictly Clamped on Tier1) ----
    const scrubGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.3, scaleY: 0.78, scaleZ: 1.15 });
    const scrub1 = makeMesh('desert_scrub_cluster_1', scrubGeo, matFoliage);
    scrub1.position.set(-L.plinthW1 * 0.34, L.plinthH1 + 0.10 * S, -L.plinthW1 * 0.36);
    const scrub2 = makeMesh('desert_scrub_cluster_2', scrubGeo, matFoliage);
    scrub2.position.set(-L.plinthW1 * 0.24, L.plinthH1 + 0.08 * S, -L.plinthW1 * 0.40);
    scrub2.scale.set(0.76, 0.76, 0.76);
    animGroup.add(scrub1, scrub2);
    scrubGeo.dispose();

    const rubble1 = makeMesh(
        'weathered_stone_block_1',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.20 * S, 0.30 * S, 0.04 * S, 2, 2.4)),
        matStone
    );
    rubble1.position.set(L.plinthW1 * 0.34, L.plinthH1 + 0.085 * S, L.plinthW1 * 0.16);
    rubble1.rotation.set(0.03, 0.26, -0.04);
    const rubble2 = makeMesh(
        'weathered_stone_block_2',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.22 * S, 0.03 * S, 2, 2.4)),
        matStoneDark
    );
    rubble2.position.set(L.plinthW1 * 0.36, L.plinthH1 + 0.23 * S, L.plinthW1 * 0.17);
    rubble2.rotation.set(-0.04, -0.18, 0.05);
    animGroup.add(rubble1, rubble2);

    // ---- Structure Toggle: Twin Braziers, Asymmetric Offering Stele & Spire Brackets ----
    if (hasBraziersAndStele) {
        const midBandU = 0.78;
        const midBandW = shaftWAt(midBandU) + 0.11 * S;
        const midBand = makeMesh(
            'obelisk_shaft_mid_band',
            bakeConvexEdgeHighlight(makeRoundedBox(midBandW, 0.13 * S, midBandW, 0.025 * S, 2, 2.45, 0.97)),
            matGold
        );
        midBand.position.set(0, shaftBaseY + L.shaftH * midBandU, 0);
        animGroup.add(midBand);

        // 4 Gilded spire brackets bridging upper collar to neck molding
        const uBrBot = upperCollarU;
        const yBrBot = shaftBaseY + L.shaftH * uBrBot;
        const yBrTop = neckBaseY + L.neckH * 0.55;
        const rBrBot = shaftWAt(uBrBot) * 0.5 + 0.02 * S;
        const rBrTop = shaftTopW * 0.5 + 0.04 * S;
        for (const [idx, [sx, sz]] of [[-1, 1], [1, 1], [-1, -1], [1, -1]].entries()) {
            makeStrutBetween(
                `spire_bracket_${idx + 1}`,
                [sx * rBrBot, yBrBot, sz * rBrBot],
                [sx * rBrTop, yBrTop, sz * rBrTop],
                0.032 * S,
                matBronze,
                { parent: animGroup, embed: 0.025 * S }
            );
        }

        // Twin ceremonial braziers seated cleanly on tier2 front corners
        const brazierPedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.46 * S, 0.38 * S, 0.04 * S, 2, 2.45, 0.86));
        const rBowlTop = 0.26 * S;
        const brazierBowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.14 * S, 0],
            [0.18 * S, 0.08 * S],
            [rBowlTop, 0.18 * S],
            [rBowlTop * 1.06, 0.23 * S],
            [rBowlTop * 0.86, 0.24 * S],
            [0.14 * S, 0.13 * S],
            [0, 0.12 * S]
        ], 14));
        const emberGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0 });

        for (const [side, sx] of [['l', 1], ['r', -1]]) {
            const bGroup = new THREE.Group();
            bGroup.name = `ceremonial_brazier_${side}`;
            const bPed = markNamedPart(makeMesh(`brazier_pedestal_${side}`, brazierPedGeo, matStoneDark));
            bPed.position.set(0, 0.23 * S, 0);
            const bBowl = makeMesh(`brazier_bowl_${side}`, brazierBowlGeo, matBronze);
            bBowl.position.set(0, 0.44 * S, 0);
            const bEmber = makeMesh(`brazier_ember_${side}`, emberGeo, matGlow, false);
            bEmber.position.set(0, 0.60 * S, 0);
            bGroup.add(bPed, bBowl, bEmber);
            animGroup.add(bGroup);
            placeOnPlinth(bGroup, plinthTier2, { xRatio: sx * 0.72, zRatio: 0.72, margin: 0.08 * S, embed: 0.02 * S });
        }
        brazierPedGeo.dispose();
        brazierBowlGeo.dispose();
        emberGeo.dispose();

        // Asymmetric carved offering stele on left flank of tier1
        const steleGroup = new THREE.Group();
        steleGroup.name = 'offering_stele_assembly';
        const steleBase = makeMesh(
            'offering_stele_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.16 * S, 0.34 * S, 0.03 * S, 2, 2.45)),
            matStoneDark
        );
        steleBase.position.set(0, 0.08 * S, 0);
        const steleSlab = markNamedPart(makeMesh(
            'offering_stele_slab',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.86 * S, 0.16 * S, 0.04 * S, 2, 2.45, 0.90)),
            matStone
        ));
        steleSlab.position.set(0, 0.56 * S, 0);
        steleGroup.add(steleBase, steleSlab);
        steleGroup.rotation.y = 0.24;
        animGroup.add(steleGroup);
        placeOnPlinth(steleGroup, plinthTier1, { xRatio: -0.78, zRatio: 0.18, margin: 0.06 * S, embed: 0.02 * S });
        steleSlab.updateMatrixWorld(true);

        mountSurfaceDecal('offering_stele_decal', steleSlab, steleDecalMat, [0.30 * S, 0.52 * S], {
            face: '+z',
            surfaceOffset: 0.008 * S,
            parent: animGroup
        });
    }

    // ---- Mandatory Sockets & Tight Analytical Colliders ----
    const apexTopY = apexBaseY + 0.25 * S;
    addSocket('front_entry', animGroup, [0, L.plinthH1, L.plinthW1 * 0.5 + 0.32 * S], [0, 0, 0], {
        accepts: ['character_npc', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, apexTopY, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider([plinthTier1, plinthTier2, pedestal, pedestalCornice], {
        name: 'col_obelisk_plinth',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    addAutoCollider([shaftMesh, neckMolding, pyramidion], {
        name: 'col_obelisk_shaft',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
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