// Asset: alien_carved_obelisk | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Sculpted exoplanet monolith with stepped plinth, 4-face carved glyph tablets, faceted pyramidion & optional levitating halo.

export const meta = {
    id: 'alien_carved_obelisk',
    name: 'Alien Carved Obelisk',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monolith', 'night_glyphs', 'equippable_sockets'],
    sceneTags: ['alien', 'exoplanet', 'obelisk', 'monolith', 'ruin', 'carved', 'crystal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyan', options: ['obsidian_cyan', 'amethyst_void', 'amber_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        obeliskHeight: { type: 'number', group: 'proportion', default: 5.2, min: 4.0, max: 6.4, step: 0.4 },
        hasHaloAndCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Cyan Monolith', values: { colorway: 'obsidian_cyan', accentColor: '', obeliskHeight: 5.2, hasHaloAndCrystals: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Waystone', values: { colorway: 'obsidian_cyan', accentColor: '', obeliskHeight: 4.0, hasHaloAndCrystals: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Spire Monolith', values: { colorway: 'amethyst_void', accentColor: '', obeliskHeight: 6.4, hasHaloAndCrystals: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Awakened Night Beacon', values: { colorway: 'amethyst_void', accentColor: '#FF3B6B', obeliskHeight: 5.6, hasHaloAndCrystals: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Basalt Stele', values: { colorway: 'amber_basalt', accentColor: '#FF9E2C', obeliskHeight: 4.8, hasHaloAndCrystals: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['alien_crystal_cluster', 'exoplanet_fungus_tree', 'alien_portal_arch', 'sci_fi_explorer_rover'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cyan', 'amethyst_void', 'amber_basalt'], 'obsidian_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const obeliskHeight = clamp(options.obeliskHeight, 4.0, 6.4, 5.2);
    const hasHaloAndCrystals = options.hasHaloAndCrystals !== undefined ? Boolean(options.hasHaloAndCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, obeliskHeight, hasHaloAndCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_cyan: {
            stone: '#3D4454', plinth: '#2D323E', alloy: '#C49A52',
            crystal: '#36D8F5', moss: '#2E7D6E', glow: '#00E5FF', glyphBg: '#252B36'
        },
        amethyst_void: {
            stone: '#483D5C', plinth: '#312A42', alloy: '#B8B0C8',
            crystal: '#E048B8', moss: '#4C6B5C', glow: '#FF3B6B', glyphBg: '#2B2238'
        },
        amber_basalt: {
            stone: '#524944', plinth: '#3A3430', alloy: '#D4A24C',
            crystal: '#FFB347', moss: '#5E7A44', glow: '#FF9E2C', glyphBg: '#322B26'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = obeliskHeight * S;
    const plinthH = 0.28 * S;
    const tier2H = 0.24 * S;
    const collarH = 0.34 * S;
    const shaftTotalH = totalH - (plinthH + tier2H + collarH);
    const lowerShaftH = shaftTotalH * 0.48;
    const midSeamH = 0.26 * S;
    const upperShaftH = shaftTotalH * 0.34;
    const capH = Math.max(0.62 * S, shaftTotalH - lowerShaftH - midSeamH - upperShaftH);

    const L = strictLayout({
        S,
        plinthW: 3.30 * S, plinthD: 3.30 * S, plinthH,
        tier2W: 2.52 * S, tier2D: 2.52 * S, tier2H,
        collarW: 1.66 * S, collarD: 1.66 * S, collarH,
        lowerW: 1.26 * S, lowerD: 1.26 * S, lowerShaftH, lowerTaper: 0.86,
        midSeamW: 0.92 * S, midSeamH,
        midBandW: 1.18 * S, midBandH: 0.14 * S,
        upperW: 1.00 * S, upperD: 1.00 * S, upperShaftH, upperTaper: 0.72,
        capH,
        rHalo: 0.92 * S,
        rHaloTube: 0.062 * S,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matStone = makeMat('mat_obelisk_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matPlinth = makeMat('mat_obelisk_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matAlloy = makeMat('mat_obelisk_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matMoss = makeMat('mat_obelisk_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02
    });
    const matCrystal = makeMat('mat_obelisk_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18,
        clearcoat: 0.6, clearcoatRoughness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matGlow = makeMat('mat_obelisk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.15] });

    const glyphDecalMat = makeCanvasDecal('mat_obelisk_glyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.glyphBg, primaryColor: pal.alloy, accentColor: glowHex
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = Math.max(4, w * 0.016);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.28, w * 0.16, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.44);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.moveTo(w * 0.34, h * 0.56);
        ctx2d.lineTo(w * 0.66, h * 0.56);
        ctx2d.moveTo(w * 0.38, h * 0.70);
        ctx2d.lineTo(w * 0.62, h * 0.70);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.28, w * 0.055, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, roughness: 0.42, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_obelisk_stone) matByName.mat_obelisk_stone.color.set(p.stone);
        if (matByName.mat_obelisk_plinth) matByName.mat_obelisk_plinth.color.set(p.plinth);
        if (matByName.mat_obelisk_alloy) matByName.mat_obelisk_alloy.color.set(p.alloy);
        if (matByName.mat_obelisk_moss) matByName.mat_obelisk_moss.color.set(p.moss);
        if (matByName.mat_obelisk_crystal) {
            matByName.mat_obelisk_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_obelisk_crystal, g, 0.14);
            setNightEmissive(matByName.mat_obelisk_crystal, g, 0.55);
        }
        if (matByName.mat_obelisk_glow) {
            matByName.mat_obelisk_glow.color.set(g);
            setDayEmissive(matByName.mat_obelisk_glow, g, 0.28);
            setNightEmissive(matByName.mat_obelisk_glow, g, 1.55);
        }
        if (matByName.mat_obelisk_glyph) {
            setDayEmissive(matByName.mat_obelisk_glyph, g, 0.18);
            setNightEmissive(matByName.mat_obelisk_glyph, g, 1.25);
        }
    });

    const plinthBase = markNamedPart(makeMesh(
        'obelisk_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, L.smoothness, 0.96)),
        matPlinth
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const tier2BotY = L.plinthH - 0.02 * S;
    const plinthTier2 = markNamedPart(makeMesh(
        'obelisk_plinth_tier2',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.07 * S, 2, L.smoothness, 0.94)),
        matStone
    ));
    plinthTier2.position.set(0, tier2BotY + L.tier2H * 0.5, 0);
    animGroup.add(plinthTier2);

    const tier2TopY = tier2BotY + L.tier2H;
    const collarBotY = tier2TopY - 0.02 * S;
    const pedestalCollar = markNamedPart(makeMesh(
        'obelisk_pedestal_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.06 * S, 2, 2.45, 0.88)),
        matPlinth
    ));
    pedestalCollar.position.set(0, collarBotY + L.collarH * 0.5, 0);
    animGroup.add(pedestalCollar);

    const step1 = makeMesh('approach_step_1', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.14 * S, 0.34 * S, 0.03 * S, 1, 2.5)), matStone);
    step1.position.set(0, L.plinthH + 0.05 * S, L.tier2D * 0.5 + 0.12 * S);
    const step2 = makeMesh('approach_step_2', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.14 * S, 0.28 * S, 0.03 * S, 1, 2.5)), matAlloy);
    step2.position.set(0, tier2TopY + 0.05 * S, L.collarD * 0.5 + 0.08 * S);
    animGroup.add(step1, step2);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.collarH + 0.18 * S, 0.42 * S, 0.04 * S, 2, 2.45, 0.72));
    for (const [bi, bx, bz, ry] of [
        ['fl', 1, 1, Math.PI * 0.25],
        ['fr', -1, 1, -Math.PI * 0.25],
        ['bl', 1, -1, Math.PI * 0.75],
        ['br', -1, -1, -Math.PI * 0.75]
    ]) {
        const b = makeMesh(`pedestal_buttress_${bi}`, buttressGeo, matAlloy);
        b.position.set(bx * (L.collarW * 0.44), collarBotY + (L.collarH + 0.14 * S) * 0.5, bz * (L.collarD * 0.44));
        b.rotation.y = ry;
        animGroup.add(b);
    }
    buttressGeo.dispose();

    const lowerBotY = collarBotY + L.collarH - 0.03 * S;
    const lowerShaft = markNamedPart(makeMesh(
        'obelisk_shaft_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.lowerW, L.lowerShaftH, L.lowerD, 0.07 * S, 2, 2.4, L.lowerTaper)),
        matStone
    ));
    lowerShaft.position.set(0, lowerBotY + L.lowerShaftH * 0.5, 0);
    animGroup.add(lowerShaft);

    const lowerSlope = Math.atan2(L.lowerW * 0.5 * (1 - L.lowerTaper), L.lowerShaftH);
    const cornerRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.lowerShaftH * 0.88, 0.14 * S, 0.03 * S, 1, 2.5, 0.84));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rib = makeMesh(`shaft_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerRibGeo, matPlinth);
            const rOff = L.lowerW * 0.5 * (0.93) - 0.01 * S;
            rib.position.set(sx * rOff, lowerBotY + L.lowerShaftH * 0.47, sz * rOff);
            rib.rotation.set(-sz * lowerSlope * 0.85, 0, sx * lowerSlope * 0.85);
            animGroup.add(rib);
        }
    }
    cornerRibGeo.dispose();

    const tabH = Math.min(L.lowerShaftH * 0.62, 1.18 * S);
    const tabW = 0.62 * S;
    const tabD = 0.14 * S;
    const recessD = 0.055 * S;
    const tabCenterY = lowerBotY + L.lowerShaftH * 0.50;
    const tabBotFrac = Math.max(0, (tabCenterY - tabH * 0.5 - lowerBotY) / L.lowerShaftH);
    const wallHalfAtTabBot = L.lowerW * 0.5 * (1 - (1 - L.lowerTaper) * tabBotFrac);
    const tabRadialPos = wallHalfAtTabBot + tabD * 0.5 - 0.025 * S;

    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(tabW * 0.86, 0.10 * S, 0.18 * S, 0.02 * S, 1, 2.5));
    const faceConfigs = [
        { tag: 'front', face: '+z', pos: [0, tabCenterY, tabRadialPos], dims: [tabW, tabH, tabD], corbelPos: [0, tabCenterY - tabH * 0.5 - 0.03 * S, tabRadialPos - 0.02 * S], corbelRotY: 0 },
        { tag: 'back', face: '-z', pos: [0, tabCenterY, -tabRadialPos], dims: [tabW, tabH, tabD], corbelPos: [0, tabCenterY - tabH * 0.5 - 0.03 * S, -tabRadialPos + 0.02 * S], corbelRotY: Math.PI },
        { tag: 'left', face: '+x', pos: [tabRadialPos, tabCenterY, 0], dims: [tabD, tabH, tabW], corbelPos: [tabRadialPos - 0.02 * S, tabCenterY - tabH * 0.5 - 0.03 * S, 0], corbelRotY: Math.PI * 0.5 },
        { tag: 'right', face: '-x', pos: [-tabRadialPos, tabCenterY, 0], dims: [tabD, tabH, tabW], corbelPos: [-tabRadialPos + 0.02 * S, tabCenterY - tabH * 0.5 - 0.03 * S, 0], corbelRotY: -Math.PI * 0.5 }
    ];
    for (const fc of faceConfigs) {
        const tablet = markNamedPart(makeMesh(
            `rune_tablet_${fc.tag}`,
            makeRecessedPanel(fc.dims[0], fc.dims[1], fc.dims[2], 0.075 * S, recessD, 0.018 * S, { upAxis: fc.face }),
            matAlloy
        ));
        tablet.position.set(fc.pos[0], fc.pos[1], fc.pos[2]);
        animGroup.add(tablet);

        const corbel = makeMesh(`rune_corbel_${fc.tag}`, corbelGeo, matPlinth);
        corbel.position.set(fc.corbelPos[0], fc.corbelPos[1], fc.corbelPos[2]);
        corbel.rotation.y = fc.corbelRotY;
        animGroup.add(corbel);

        mountSurfaceDecal(
            `glyph_decal_${fc.tag}`,
            tablet,
            glyphDecalMat,
            [tabW - 0.16 * S, tabH - 0.16 * S],
            { face: fc.face, insideRecess: true, recessDepth: recessD, surfaceOffset: 0.005 * S, parent: animGroup }
        );
    }
    corbelGeo.dispose();

    const midBotY = lowerBotY + L.lowerShaftH - 0.02 * S;
    const midCore = markNamedPart(makeMesh(
        'obelisk_mid_core',
        makeRoundedBox(L.midSeamW, L.midSeamH + 0.06 * S, L.midSeamW, 0.04 * S, 1, 2.5),
        matGlow,
        false
    ));
    midCore.position.set(0, midBotY + L.midSeamH * 0.5, 0);
    animGroup.add(midCore);

    const midBand = makeMesh(
        'obelisk_mid_band',
        bakeConvexEdgeHighlight(makeRoundedBox(L.midBandW, L.midBandH, L.midBandW, 0.035 * S, 2, 2.45)),
        matAlloy
    );
    midBand.position.set(0, midBotY + 0.02 * S, 0);
    animGroup.add(midBand);

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.midSeamH + 0.24 * S, 0.14 * S, 0.025 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const c = makeMesh(`mid_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matAlloy);
            c.position.set(sx * (L.midSeamW * 0.5 + 0.04 * S), midBotY + L.midSeamH * 0.5, sz * (L.midSeamW * 0.5 + 0.04 * S));
            animGroup.add(c);
        }
    }
    clampGeo.dispose();

    const upperBotY = midBotY + L.midSeamH - 0.02 * S;
    const upperShaft = markNamedPart(makeMesh(
        'obelisk_shaft_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.upperW, L.upperShaftH, L.upperD, 0.06 * S, 2, 2.4, L.upperTaper)),
        matStone
    ));
    upperShaft.position.set(0, upperBotY + L.upperShaftH * 0.5, 0);
    animGroup.add(upperShaft);

    const upperTopY = upperBotY + L.upperShaftH;
    const rCapBot = L.upperW * L.upperTaper * 0.64;
    const rCapMid = rCapBot * 0.72;
    const pyraGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [rCapBot, 0], [rCapBot * 1.04, 0.08 * S],
        [rCapMid, L.capH * 0.52], [0.06 * S, L.capH * 0.94], [0, L.capH]
    ], 4)));
    const pyramidion = markNamedPart(makeMesh('obelisk_pyramidion', pyraGeo, matAlloy));
    pyramidion.position.set(0, upperTopY - 0.03 * S, 0);
    pyramidion.rotation.y = Math.PI * 0.25;
    animGroup.add(pyramidion);

    const apexGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.11 * S, 0.08 * S], [0.13 * S, 0.22 * S], [0, 0.42 * S]
    ], 6)));
    const apexGem = markNamedPart(makeMesh('obelisk_apex_gem', apexGemGeo, matGlow, false));
    apexGem.position.set(0, upperTopY + L.capH - 0.14 * S, 0);
    animGroup.add(apexGem);

    const boulderGeo1 = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { pos: [0, 0.18 * S, 0], r: 0.28 * S },
        { pos: [0.16 * S, 0.12 * S, -0.08 * S], r: 0.20 * S },
        { pos: [-0.14 * S, 0.10 * S, 0.10 * S], r: 0.18 * S }
    ], { resolution: 14, noiseAmp: 0.025, seed: 11 })));
    const boulder1 = makeMesh('alien_boulder_1', boulderGeo1, matPlinth);
    boulder1.position.set(L.plinthW * 0.34, L.plinthH - 0.05 * S, -L.plinthD * 0.32);
    boulder1.rotation.y = 0.6;
    animGroup.add(boulder1);

    const mossGeo = makeImplicitBlob([
        { pos: [0, 0.06 * S, 0], r: 0.18 * S },
        { pos: [0.12 * S, 0.05 * S, 0.06 * S], r: 0.13 * S }
    ], { resolution: 12, noiseAmp: 0.02, seed: 23 });
    const mossPatch = makeMesh('alien_moss_cluster', mossGeo, matMoss);
    mossPatch.position.set(L.plinthW * 0.26, L.plinthH - 0.02 * S, -L.plinthD * 0.36);
    animGroup.add(mossPatch);

    const offerX = -L.plinthW * 0.34;
    const offerZ = L.plinthD * 0.32;
    const offerPed = markNamedPart(makeMesh(
        'side_offering_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.44 * S, 0.42 * S, 0.05 * S, 2, 2.45, 0.84)),
        matStone
    ));
    offerPed.position.set(offerX, L.plinthH + 0.20 * S, offerZ);
    offerPed.rotation.y = 0.22;
    const offerBowl = makeMesh(
        'side_offering_bowl',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.19 * S, 0.10 * S], [0.15 * S, 0.13 * S], [0, 0.06 * S]
        ], 8)),
        matAlloy
    );
    offerBowl.position.set(offerX, L.plinthH + 0.40 * S, offerZ);
    animGroup.add(offerPed, offerBowl);

    if (hasHaloAndCrystals) {
        const haloY = upperBotY + L.upperShaftH * 0.56;
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, haloY, 0], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.04 * S, bobHz: 0.55 }
        });

        const ringPts = [];
        const ringSegs = 16;
        for (let i = 0; i < ringSegs; i++) {
            const ang = (i / ringSegs) * Math.PI * 2;
            ringPts.push([Math.cos(ang) * L.rHalo, Math.sin(ang * 2) * 0.04 * S, Math.sin(ang) * L.rHalo]);
        }
        const haloGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, L.rHaloTube, 32, 8, {
            closed: true, profile: 'd_trim', aspect: 1.5, normalHint: [0, 1, 0]
        }));
        const haloMesh = markNamedPart(makeMesh('obelisk_halo_ring', haloGeo, matAlloy));
        haloMesh.userData.allowFloat = true;
        corePivot.add(haloMesh);

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.14 * S], [0.09 * S, 0], [0, 0.14 * S]
        ], 4)));
        for (let ni = 0; ni < 3; ni++) {
            const ang = (ni / 3) * Math.PI * 2 + 0.35;
            const node = makeMesh(`halo_glyph_node_${ni + 1}`, nodeGeo, matGlow, false);
            node.position.set(Math.cos(ang) * L.rHalo, Math.sin(ang * 2) * 0.04 * S, Math.sin(ang) * L.rHalo);
            node.rotation.y = -ang;
            node.userData.allowFloat = true;
            corePivot.add(node);
        }
        nodeGeo.dispose();

        const crystalSpecs = [
            { tag: '1', x: -L.plinthW * 0.34, z: -L.plinthD * 0.32, h: 0.78 * S, r: 0.13 * S, rx: 0.18, rz: 0.22 },
            { tag: '2', x: -L.plinthW * 0.26, z: -L.plinthD * 0.38, h: 0.52 * S, r: 0.09 * S, rx: -0.24, rz: 0.16 },
            { tag: '3', x: -L.plinthW * 0.38, z: -L.plinthD * 0.22, h: 0.44 * S, r: 0.08 * S, rx: 0.28, rz: -0.18 },
            { tag: '4', x: L.plinthW * 0.36, z: L.plinthD * 0.18, h: 0.56 * S, r: 0.10 * S, rx: -0.16, rz: -0.22 },
            { tag: '5', x: L.plinthW * 0.30, z: -L.plinthD * 0.24, h: 0.46 * S, r: 0.085 * S, rx: 0.14, rz: -0.24 }
        ];
        for (const cs of crystalSpecs) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [cs.r * 0.88, 0], [cs.r, cs.h * 0.68], [0, cs.h]
            ], 6)));
            const cm = makeMesh(`exoplanet_crystal_${cs.tag}`, cGeo, matCrystal);
            cm.position.set(cs.x, L.plinthH - 0.05 * S, cs.z);
            cm.rotation.set(cs.rx + (rand() - 0.5) * 0.06, rand() * Math.PI, cs.rz + (rand() - 0.5) * 0.06);
            animGroup.add(cm);
        }

        const pylonX = L.plinthW * 0.34;
        const pylonZ = L.plinthD * 0.34;
        const pylonH = 1.05 * S;
        const sidePylon = markNamedPart(makeMesh(
            'side_resonator_pylon',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, pylonH, 0.32 * S, 0.04 * S, 2, 2.4, 0.72)),
            matStone
        ));
        sidePylon.position.set(pylonX, L.plinthH + pylonH * 0.5 - 0.04 * S, pylonZ);
        sidePylon.rotation.set(0.05, -0.35, -0.06);
        const pylonCollar = makeMesh(
            'side_resonator_collar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.10 * S, 0.36 * S, 0.025 * S, 1, 2.5)),
            matAlloy
        );
        pylonCollar.position.set(pylonX, L.plinthH + pylonH * 0.64, pylonZ);
        pylonCollar.rotation.set(0.05, -0.35, -0.06);
        const pylonTipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.09 * S, 0.06 * S], [0, 0.26 * S]
        ], 5)));
        const pylonTip = makeMesh('side_resonator_tip', pylonTipGeo, matGlow, false);
        pylonTip.position.set(pylonX + 0.03 * S, L.plinthH + pylonH - 0.06 * S, pylonZ + 0.02 * S);
        animGroup.add(sidePylon, pylonCollar, pylonTip);
    }

    const apexTopY = upperTopY + L.capH + 0.28 * S;
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.44], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, apexTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([plinthBase, plinthTier2], { name: 'col_obelisk_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([pedestalCollar, lowerShaft, upperShaft, pyramidion], { name: 'col_obelisk_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}