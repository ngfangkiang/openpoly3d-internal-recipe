// Asset: desert_tower_beacon | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi arid sandstone watchtower beacon with battered bastion, timber cross-beams, recessed portal, observation gallery, and rotating solar crystal cupola.
// Rig: static_diorama + beacon_core_pivot (idle spin/bob) + skinned wind banner (banner_1..3_bone).

export const meta = {
    id: 'desert_tower_beacon',
    name: 'Desert Tower Beacon',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['desert', 'tower', 'beacon', 'sandstone', 'watchtower', 'arid', 'outpost', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunlit_ochre', options: ['sunlit_ochre', 'obsidian_dusk', 'oasis_terracotta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasAwningAndBanner: { type: 'boolean', group: 'structure', default: true },
        hasReflectorCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sunlit Ochre Beacon',
            values: { colorway: 'sunlit_ochre', accentColor: '', towerHeightRatio: 1.0, hasAwningAndBanner: true, hasReflectorCrown: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Watchtower',
            values: { colorway: 'sunlit_ochre', accentColor: '', towerHeightRatio: 0.85, hasAwningAndBanner: false, hasReflectorCrown: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Oasis Lighthouse',
            values: { colorway: 'oasis_terracotta', accentColor: '', towerHeightRatio: 1.2, hasAwningAndBanner: true, hasReflectorCrown: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Dusk Solar Signal',
            values: { colorway: 'obsidian_dusk', accentColor: '#FF9E2C', towerHeightRatio: 1.05, hasAwningAndBanner: true, hasReflectorCrown: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Azure Sun Spire',
            values: { colorway: 'oasis_terracotta', accentColor: '#00E5FF', towerHeightRatio: 1.1, hasAwningAndBanner: false, hasReflectorCrown: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['desert_oasis_well', 'sandstone_caravan_gate', 'nomad_supply_tent', 'arid_canyon_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeSubdividedSheet, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeBonePivot, bindAutoSkinByAxis, placeOnPlinth,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunlit_ochre', 'obsidian_dusk', 'oasis_terracotta'], 'sunlit_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeightRatio = clamp(options.towerHeightRatio, 0.85, 1.2, 1.0);
    const hasAwningAndBanner = options.hasAwningAndBanner !== undefined ? Boolean(options.hasAwningAndBanner) : true;
    const hasReflectorCrown = options.hasReflectorCrown !== undefined ? Boolean(options.hasReflectorCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway, accentColor, towerHeightRatio, hasAwningAndBanner, hasReflectorCrown, nightMode, scale: S
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        sunlit_ochre: {
            sand: '#E2C285',
            stone: '#D6AE72',
            stoneDark: '#A87C48',
            terracotta: '#B85D3B',
            timber: '#6E4726',
            cloth: '#C93B4B',
            brass: '#D4A24C',
            iron: '#3A414A',
            cactus: '#3B8C5A',
            glow: '#FF9E2C'
        },
        obsidian_dusk: {
            sand: '#9A846B',
            stone: '#5E5652',
            stoneDark: '#3E3938',
            terracotta: '#7B463B',
            timber: '#4A3426',
            cloth: '#2F6FD6',
            brass: '#D4A24C',
            iron: '#2C313A',
            cactus: '#2E6F40',
            glow: '#FF9E2C'
        },
        oasis_terracotta: {
            sand: '#E8CBA0',
            stone: '#D98E64',
            stoneDark: '#9E583A',
            terracotta: '#C2593F',
            timber: '#6B4423',
            cloth: '#1F7A8C',
            brass: '#DCA950',
            iron: '#3A4048',
            cactus: '#4B9B54',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunlit_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 4.9 * S,
        plinthH: 0.34 * S,
        plinthD: 4.9 * S,
        bastionW: 3.15 * S,
        bastionH: 1.85 * S,
        bastionD: 3.15 * S,
        shaftW: 2.38 * S,
        shaftH: 3.65 * S * towerHeightRatio,
        shaftD: 2.38 * S,
        shaftTaper: 0.84,
        galleryW: 2.74 * S,
        galleryH: 0.30 * S,
        galleryD: 2.74 * S,
        parapetH: 0.64 * S,
        cupolaH: 1.55 * S,
        domeH: 0.82 * S,
        rDome: 0.92 * S,
        rCrystal: 0.32 * S,
        rBrazier: 0.22 * S,
        rJar: 0.20 * S,
        hasAwningAndBanner,
        hasReflectorCrown
    });

    const matSand = makeMat('mat_dtb_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.02, aoMode: 'warm', aoBottom: 0.56
    });
    const matStone = makeMat('mat_dtb_sandstone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneDark = makeMat('mat_dtb_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.88, metalness: 0.03
    });
    const matTerracotta = makeMat('mat_dtb_terracotta', 'primary_surface', {
        color: pal.terracotta, roughness: 0.78, metalness: 0.03, microKind: 'roof_tiles'
    });
    const matTimber = makeMat('mat_dtb_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02
    });
    const matCloth = makeMat('mat_dtb_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_dtb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_dtb_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCactus = makeMat('mat_dtb_cactus', 'organic_skin', {
        color: pal.cactus, roughness: 0.54, metalness: 0.02
    });
    const matGlass = makeMat('mat_dtb_lens_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_dtb_beacon_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunlit_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dtb_sand) matByName.mat_dtb_sand.color.set(p.sand);
        if (matByName.mat_dtb_sandstone) matByName.mat_dtb_sandstone.color.set(p.stone);
        if (matByName.mat_dtb_stone_dark) matByName.mat_dtb_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_dtb_terracotta) matByName.mat_dtb_terracotta.color.set(p.terracotta);
        if (matByName.mat_dtb_timber) matByName.mat_dtb_timber.color.set(p.timber);
        if (matByName.mat_dtb_cloth) matByName.mat_dtb_cloth.color.set(p.cloth);
        if (matByName.mat_dtb_brass) matByName.mat_dtb_brass.color.set(p.brass);
        if (matByName.mat_dtb_cactus) matByName.mat_dtb_cactus.color.set(p.cactus);
        if (matByName.mat_dtb_beacon_glow) {
            matByName.mat_dtb_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_dtb_beacon_glow, g, 0.45);
            setNightEmissive(matByName.mat_dtb_beacon_glow, g, 1.85);
        }
    });

    // 1. Miniature Diorama Sand & Sandstone Plinth
    const plinth = markNamedPart(makeMesh(
        'beacon_sand_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.4, 0.96),
        matSand
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCurb = makeMesh(
        'beacon_plinth_curb',
        makeRoundedBox(L.bastionW + 0.58 * S, 0.22 * S, L.bastionD + 0.58 * S, 0.07 * S, 2, 2.45, 0.94),
        matStoneDark
    );
    plinthCurb.position.set(0, L.plinthH + 0.08 * S, 0);
    animGroup.add(plinthCurb);

    // 2. Battered Lower Bastion & Stepped Entry Porch
    const bastionBaseY = L.plinthH + 0.16 * S;
    const bastion = markNamedPart(makeMesh(
        'beacon_lower_bastion',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bastionW, L.bastionH, L.bastionD, 0.10 * S, 2, 2.45, 0.90)),
        matStone
    ));
    bastion.position.set(0, bastionBaseY + L.bastionH * 0.5, 0);
    animGroup.add(bastion);

    const bastionCornice = makeMesh(
        'beacon_bastion_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bastionW * 0.94, 0.24 * S, L.bastionD * 0.94, 0.05 * S, 2, 2.5)),
        matStoneDark
    );
    bastionCornice.position.set(0, bastionBaseY + L.bastionH - 0.04 * S, 0);
    animGroup.add(bastionCornice);

    // Corner battered stone buttresses on lower bastion
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.bastionH * 0.92, 0.46 * S, 0.06 * S, 2, 2.5, 0.78));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const butt = makeMesh(`bastion_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matStoneDark);
            butt.position.set(sx * (L.bastionW * 0.45), bastionBaseY + L.bastionH * 0.45, sz * (L.bastionD * 0.45));
            animGroup.add(butt);
        }
    }
    buttressGeo.dispose();

    // Recessed Entry Portal on +Z Bastion Wall (proud of tapered bastion face)
    const entryStep = makeMesh('beacon_entry_step', makeRoundedBox(1.42 * S, 0.18 * S, 0.58 * S, 0.04 * S, 2, 2.4), matStoneDark);
    entryStep.position.set(0, L.plinthH + 0.09 * S, L.bastionD * 0.5 + 0.22 * S);
    animGroup.add(entryStep);

    const portalFrame = markNamedPart(makeMesh(
        'beacon_entry_portal',
        makeRecessedPanel(1.16 * S, 1.48 * S, 0.34 * S, 0.14 * S, 0.22 * S, 0.03 * S),
        matTimber
    ));
    portalFrame.position.set(0, bastionBaseY + 0.74 * S, L.bastionD * 0.5 + 0.04 * S);
    animGroup.add(portalFrame);

    // Carved Sandstone Lintel + 512px Civilization Motif Plaque (desert_sunburst)
    const lintelBlock = markNamedPart(makeMesh(
        'beacon_entry_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(1.44 * S, 0.36 * S, 0.38 * S, 0.04 * S, 2, 2.5)),
        matStoneDark
    ));
    lintelBlock.position.set(0, bastionBaseY + 1.54 * S, L.bastionD * 0.5 + 0.02 * S);
    animGroup.add(lintelBlock);

    const matSunMotif = makeCanvasDecal('mat_dtb_sun_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.stoneDark,
            primaryColor: pal.brass,
            accentColor: glowHex
        });
    }, {
        width: 512,
        height: 256,
        roughness: 0.42,
        metalness: 0.24,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });
    mountSurfaceDecal('beacon_lintel_plaque', lintelBlock, matSunMotif, [1.12 * S, 0.28 * S], {
        face: '+z',
        surfaceOffset: 0.008 * S,
        parent: animGroup
    });

    // 3. Main Battered Sandstone Watchtower Shaft + Protruding Timber Putlog Beams
    const shaftBaseY = bastionBaseY + L.bastionH - 0.04 * S;
    const shaft = markNamedPart(makeMesh(
        'beacon_main_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.10 * S, 2, 2.45, L.shaftTaper)),
        matStone
    ));
    shaft.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    // Stepped stone belt course around mid-shaft
    const midShaftFrac = 0.52;
    const midShaftW = L.shaftW * (1 - (1 - L.shaftTaper) * midShaftFrac) + 0.16 * S;
    const midBand = makeMesh(
        'beacon_mid_band',
        bakeConvexEdgeHighlight(makeRoundedBox(midShaftW, 0.22 * S, midShaftW, 0.04 * S, 2, 2.5)),
        matTerracotta
    );
    midBand.position.set(0, shaftBaseY + L.shaftH * midShaftFrac, 0);
    animGroup.add(midBand);

    // Classic arid mudbrick/sandstone protruding timber beams (4 sides x 2 rows)
    const beamGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.36 * S, 0.025 * S, 1, 2.5);
    for (const [rowIdx, frac] of [[1, 0.30], [2, 0.74]]) {
        const by = shaftBaseY + L.shaftH * frac;
        const halfSpan = L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * frac);
        for (const offset of [-0.52 * S, 0.52 * S]) {
            for (const sz of [-1, 1]) {
                const bzMesh = makeMesh(`shaft_beam_z_${rowIdx}_${offset > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, beamGeo, matTimber);
                bzMesh.position.set(offset, by, sz * (halfSpan + 0.04 * S));
                bzMesh.rotation.z = (rand() - 0.5) * 0.06;
                animGroup.add(bzMesh);
            }
            for (const sx of [-1, 1]) {
                const bxMesh = makeMesh(`shaft_beam_x_${rowIdx}_${offset > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, beamGeo, matTimber);
                bxMesh.position.set(sx * (halfSpan + 0.04 * S), by, offset);
                bxMesh.rotation.y = Math.PI * 0.5;
                bxMesh.rotation.x = (rand() - 0.5) * 0.06;
                animGroup.add(bxMesh);
            }
        }
    }
    beamGeo.dispose();

    // Recessed Arrow-Slit Windows on all 4 sides (tilted to match wall batter)
    const slopeAng = Math.atan2(L.shaftW * 0.5 * (1 - L.shaftTaper), L.shaftH);
    const slitFrameGeo = makeRecessedPanel(0.42 * S, 0.92 * S, 0.20 * S, 0.07 * S, 0.12 * S, 0.015 * S);
    const slitGlowGeo = makeRoundedBox(0.24 * S, 0.72 * S, 0.05 * S, 0.01 * S, 1, 2.5);
    const slitFrac = 0.66;
    const slitY = shaftBaseY + L.shaftH * slitFrac;
    const slitWallDist = L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * slitFrac) + 0.04 * S;
    for (const [si, sx, sz, ry] of [
        [1, 0, slitWallDist, 0],
        [2, 0, -slitWallDist, Math.PI],
        [3, slitWallDist, 0, Math.PI * 0.5],
        [4, -slitWallDist, 0, -Math.PI * 0.5]
    ]) {
        const sf = makeMesh(`shaft_window_frame_${si}`, slitFrameGeo, matStoneDark);
        sf.position.set(sx, slitY, sz);
        sf.rotation.set(0, ry, 0);
        sf.rotateX(-slopeAng);
        const sg = makeMesh(`shaft_window_glow_${si}`, slitGlowGeo, matGlow, false);
        sg.position.set(sx + Math.sin(ry) * 0.02 * S, slitY, sz + Math.cos(ry) * 0.02 * S);
        sg.rotation.set(0, ry, 0);
        sg.rotateX(-slopeAng);
        animGroup.add(sf, sg);
    }
    slitFrameGeo.dispose();
    slitGlowGeo.dispose();

    // Rear Hieroglyphic Ward Plaque for rich back_34 storytelling
    const matBackMotif = makeCanvasDecal('mat_dtb_back_hieroglyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.stoneDark,
            primaryColor: pal.sand,
            accentColor: pal.brass
        });
    }, { width: 512, height: 512, roughness: 0.78, metalness: 0.08 });
    const backTablet = makeMesh(
        'beacon_rear_ward_tablet',
        makeRoundedBox(0.92 * S, 0.92 * S, 0.16 * S, 0.03 * S, 2, 2.5),
        matStoneDark
    );
    backTablet.position.set(0, bastionBaseY + 0.98 * S, -(L.bastionD * 0.5 + 0.02 * S));
    animGroup.add(backTablet);
    mountSurfaceDecal('beacon_rear_ward_decal', backTablet, matBackMotif, [0.76 * S, 0.76 * S], {
        face: '-z',
        surfaceOffset: 0.008 * S,
        parent: animGroup
    });

    // 4. Cantilevered Upper Observation Gallery, Timber Corbels & Crenellated Parapet
    const galleryBaseY = shaftBaseY + L.shaftH - 0.04 * S;
    const shaftTopHalf = L.shaftW * 0.5 * L.shaftTaper;
    const galleryDeck = markNamedPart(makeMesh(
        'beacon_gallery_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.galleryW, L.galleryH, L.galleryD, 0.07 * S, 2, 2.5)),
        matStoneDark
    ));
    galleryDeck.position.set(0, galleryBaseY + L.galleryH * 0.5, 0);
    animGroup.add(galleryDeck);

    // Timber diagonal corbel struts supporting the cantilevered gallery on all 4 sides
    for (const offset of [-0.62 * S, 0.62 * S]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `gallery_corbel_z_${offset > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [offset, galleryBaseY - 0.52 * S, sz * (shaftTopHalf - 0.02 * S)],
                [offset, galleryBaseY + 0.04 * S, sz * (L.galleryD * 0.45)],
                0.065 * S, matTimber, { parent: animGroup, embed: 0.04 * S }
            );
        }
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `gallery_corbel_x_${offset > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`,
                [sx * (shaftTopHalf - 0.02 * S), galleryBaseY - 0.52 * S, offset],
                [sx * (L.galleryW * 0.45), galleryBaseY + 0.04 * S, offset],
                0.065 * S, matTimber, { parent: animGroup, embed: 0.04 * S }
            );
        }
    }

    // Corner Merlon Piers + Stepped Parapet Walls (zero Z-fighting via stepped thicknesses)
    const deckTopY = galleryBaseY + L.galleryH;
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, L.parapetH + 0.16 * S, 0.38 * S, 0.04 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const merlon = makeMesh(`gallery_merlon_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, merlonGeo, matStone);
            merlon.position.set(sx * (L.galleryW * 0.5 - 0.20 * S), deckTopY + (L.parapetH + 0.16 * S) * 0.5 - 0.02 * S, sz * (L.galleryD * 0.5 - 0.20 * S));
            animGroup.add(merlon);
        }
    }
    merlonGeo.dispose();

    const paraSpan = L.galleryW - 0.78 * S;
    const paraXGeo = makeRoundedBox(paraSpan, L.parapetH * 0.72, 0.22 * S, 0.03 * S, 1, 2.5);
    const paraZGeo = makeRoundedBox(0.22 * S, L.parapetH * 0.72, paraSpan, 0.03 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const px = makeMesh(`gallery_parapet_z_${sz > 0 ? 'f' : 'b'}`, paraXGeo, matTerracotta);
        px.position.set(0, deckTopY + L.parapetH * 0.36 - 0.02 * S, sz * (L.galleryD * 0.5 - 0.20 * S));
        animGroup.add(px);
    }
    for (const sx of [-1, 1]) {
        const pz = makeMesh(`gallery_parapet_x_${sx > 0 ? 'l' : 'r'}`, paraZGeo, matTerracotta);
        pz.position.set(sx * (L.galleryW * 0.5 - 0.20 * S), deckTopY + L.parapetH * 0.36 - 0.02 * S, 0);
        animGroup.add(pz);
    }
    paraXGeo.dispose();
    paraZGeo.dispose();

    // 5. Beacon Cupola Lantern House, Rotating Solar Crystal Core & Brass Dome Finial
    const cupolaBase = markNamedPart(makeMesh(
        'beacon_cupola_pedestal',
        makeLatheProfile([
            [0, 0],
            [0.98 * S, 0],
            [0.94 * S, 0.18 * S],
            [0.82 * S, 0.32 * S],
            [0, 0.32 * S]
        ], 8),
        matStoneDark
    ));
    cupolaBase.position.set(0, deckTopY - 0.02 * S, 0);
    animGroup.add(cupolaBase);

    const pillarBaseY = deckTopY + 0.28 * S;
    const cupolaTopY = pillarBaseY + L.cupolaH;
    const rPillarRing = 0.72 * S;
    const colGeo = makeRoundedBox(0.18 * S, L.cupolaH + 0.06 * S, 0.18 * S, 0.035 * S, 2, 2.5);
    for (let ci = 0; ci < 4; ci++) {
        const ang = Math.PI * 0.25 + ci * Math.PI * 0.5;
        const col = makeMesh(`cupola_pillar_${ci + 1}`, colGeo, matBrass);
        col.position.set(Math.cos(ang) * rPillarRing, pillarBaseY + L.cupolaH * 0.5, Math.sin(ang) * rPillarRing);
        col.rotation.y = ang;
        animGroup.add(col);
    }
    colGeo.dispose();

    // Translucent Protective Glass Lantern Cylinder
    const glassGeo = new THREE.CylinderGeometry(0.60 * S, 0.60 * S, L.cupolaH * 0.86, 12, 1, false);
    const glassLantern = markNamedPart(makeMesh('beacon_lantern_glass', glassGeo, matGlass, false));
    glassLantern.position.set(0, pillarBaseY + L.cupolaH * 0.5, 0);
    animGroup.add(glassLantern);
    glassGeo.dispose();

    // Rotating & Bobbing Solar Crystal Beacon Core (beacon_core_pivot)
    const beaconCoreY = pillarBaseY + L.cupolaH * 0.52;
    const beaconCorePivot = mountPivotAtLocal('beacon_core_pivot', animGroup, [0, beaconCoreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.75 }
    });

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal, 0)));
    crystalGeo.scale(0.88, 1.48, 0.88);
    const beaconCrystal = markNamedPart(makeMesh('beacon_solar_crystal', crystalGeo, matGlow, false));
    beaconCorePivot.add(beaconCrystal);
    crystalGeo.dispose();

    const gimbalGeo = new THREE.TorusGeometry(L.rCrystal * 1.42, 0.036 * S, 8, 20);
    const gimbalRing = makeMesh('beacon_brass_gimbal', gimbalGeo, matBrass);
    gimbalRing.rotation.x = Math.PI * 0.32;
    beaconCorePivot.add(gimbalRing);
    gimbalGeo.dispose();

    // Cupola Crown Ring, Ribbed Desert Onion Dome & Crescent Spire Finial
    const crownRing = makeMesh(
        'beacon_cupola_crown',
        makeLatheProfile([
            [0, 0],
            [1.04 * S, 0],
            [1.08 * S, 0.12 * S],
            [0.94 * S, 0.24 * S],
            [0, 0.24 * S]
        ], 12),
        matBrass
    );
    crownRing.position.set(0, cupolaTopY - 0.04 * S, 0);
    animGroup.add(crownRing);

    const domeBaseY = cupolaTopY + 0.16 * S;
    const domeGeo = makeLatheProfile([
        [0, 0],
        [L.rDome * 0.94, 0],
        [L.rDome, L.domeH * 0.28],
        [L.rDome * 0.84, L.domeH * 0.62],
        [L.rDome * 0.44, L.domeH * 0.88],
        [0.08 * S, L.domeH],
        [0, L.domeH + 0.04 * S]
    ], 14);
    const dome = markNamedPart(makeMesh('beacon_cupola_dome', domeGeo, matTerracotta));
    dome.position.set(0, domeBaseY, 0);
    animGroup.add(dome);
    domeGeo.dispose();

    const finialBaseY = domeBaseY + L.domeH;
    const finialGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.06 * S, 0.16 * S],
        [0.13 * S, 0.30 * S],
        [0.05 * S, 0.44 * S],
        [0.02 * S, 0.86 * S],
        [0, 0.94 * S]
    ], 10);
    const finial = markNamedPart(makeMesh('beacon_spire_finial', finialGeo, matBrass));
    finial.position.set(0, finialBaseY - 0.02 * S, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    // 6. Structure Knob A: Brass Parabolic Reflector Vanes & Corner Gallery Braziers
    if (hasReflectorCrown) {
        const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.88 * S, 0.06 * S, 0.02 * S, 1, 2.5));
        for (let vi = 0; vi < 4; vi++) {
            const ang = vi * Math.PI * 0.5;
            const rVane = 0.86 * S;
            const vane = makeMesh(`beacon_reflector_vane_${vi + 1}`, vaneGeo, matBrass);
            vane.position.set(Math.cos(ang) * rVane, beaconCoreY, Math.sin(ang) * rVane);
            vane.rotation.y = -ang + Math.PI * 0.5;
            vane.rotation.x = 0.18;
            animGroup.add(vane);
            makeStrutBetween(
                `reflector_arm_${vi + 1}`,
                [Math.cos(ang) * 0.62 * S, cupolaTopY - 0.02 * S, Math.sin(ang) * 0.62 * S],
                [Math.cos(ang) * rVane, beaconCoreY + 0.32 * S, Math.sin(ang) * rVane],
                0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S }
            );
        }
        vaneGeo.dispose();

        const bowlGeo = makeLatheProfile([
            [0, 0],
            [L.rBrazier * 0.55, 0],
            [L.rBrazier, 0.16 * S],
            [L.rBrazier * 0.88, 0.22 * S],
            [0, 0.12 * S]
        ], 10);
        const emberGeo = makeSmoothBlob(L.rBrazier * 0.62, { wSeg: 8, hSeg: 6, amp: 0.14, scaleY: 0.72 });
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bx = sx * (L.galleryW * 0.5 - 0.20 * S);
                const bz = sz * (L.galleryD * 0.5 - 0.20 * S);
                const by = deckTopY + L.parapetH + 0.13 * S;
                const bowl = makeMesh(`gallery_brazier_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bowlGeo, matIron);
                bowl.position.set(bx, by, bz);
                const ember = makeMesh(`gallery_ember_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, emberGeo, matGlow, false);
                ember.position.set(bx, by + 0.18 * S, bz);
                animGroup.add(bowl, ember);
            }
        }
        bowlGeo.dispose();
        emberGeo.dispose();
    }

    // 7. Structure Knob B: Hero Asymmetric Market Awning, Terracotta Amphorae & Skinned Wind Banner
    if (hasAwningAndBanner) {
        const awnX = -L.bastionW * 0.5 - 0.42 * S;
        const awnZ = 0.28 * S;
        const awnTopY = bastionBaseY + 1.56 * S;
        const awning = markNamedPart(makeMesh(
            'desert_cloth_awning',
            makeRoundedBox(0.92 * S, 0.10 * S, 1.48 * S, 0.03 * S, 2, 2.4),
            matCloth
        ));
        awning.position.set(awnX, awnTopY, awnZ);
        awning.rotation.z = 0.28;
        animGroup.add(awning);

        for (const dz of [-0.58 * S, 0.58 * S]) {
            makeStrutBetween(
                `awning_post_${dz > 0 ? 'f' : 'b'}`,
                [awnX - 0.36 * S, L.plinthH - 0.02 * S, awnZ + dz],
                [awnX - 0.36 * S, awnTopY - 0.12 * S, awnZ + dz],
                0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
            );
            makeStrutBetween(
                `awning_tie_${dz > 0 ? 'f' : 'b'}`,
                [-L.bastionW * 0.48, awnTopY + 0.10 * S, awnZ + dz],
                [awnX - 0.36 * S, awnTopY - 0.12 * S, awnZ + dz],
                0.032 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
            );
        }

        // Clamped terracotta amphora jars tucked safely under the side awning
        const jarGeo = makeLatheProfile([
            [0, 0],
            [L.rJar * 0.55, 0],
            [L.rJar, 0.24 * S],
            [L.rJar * 0.86, 0.42 * S],
            [L.rJar * 0.42, 0.54 * S],
            [L.rJar * 0.54, 0.62 * S],
            [0, 0.60 * S]
        ], 10);
        for (const [ji, jx, jz, jScale] of [
            [1, awnX + 0.04 * S, awnZ + 0.28 * S, 1.0],
            [2, awnX - 0.06 * S, awnZ - 0.22 * S, 0.82]
        ]) {
            const jar = makeMesh(`desert_amphora_${ji}`, jarGeo, matTerracotta);
            jar.scale.setScalar(jScale);
            jar.position.set(jx, L.plinthH - 0.02 * S, jz);
            jar.rotation.z = (rand() - 0.5) * 0.06;
            animGroup.add(jar);
        }
        jarGeo.dispose();

        // Asymmetric Wind-Swept Signal Banner Pole on Left-Front Gallery Corner (+X, +Z)
        const poleX = L.galleryW * 0.5 - 0.20 * S;
        const poleZ = L.galleryD * 0.5 - 0.20 * S;
        const poleTopY = deckTopY + L.parapetH + 1.48 * S;
        makeStrutBetween(
            'beacon_banner_mast',
            [poleX, deckTopY + L.parapetH * 0.5, poleZ],
            [poleX, poleTopY, poleZ],
            0.038 * S, matTimber, { parent: animGroup, embed: 0.04 * S }
        );
        makeStrutBetween(
            'beacon_banner_crossbar',
            [poleX, poleTopY - 0.10 * S, poleZ],
            [poleX + 0.58 * S, poleTopY - 0.10 * S, poleZ],
            0.026 * S, matBrass, { parent: animGroup, embed: 0.02 * S }
        );

        const bannerPivot = makeBonePivot('banner_pivot', animGroup, [poleX + 0.29 * S, poleTopY - 0.12 * S, poleZ], {
            role: 'cloth_flag',
            kind: 'rigid_pivot',
            order: 'YXZ',
            axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-18, 18] }
        });
        const bannerGeo = makeSubdividedSheet(0.52 * S, 1.32 * S, 0.018 * S, {
            segX: 5,
            segY: 8,
            topWidthRatio: 1.0,
            bottomWidthRatio: 0.52,
            curveZ: 0.08 * S,
            pleatAmp: 0.022 * S,
            pleatCount: 2,
            centered: false
        });
        bindAutoSkinByAxis('beacon_wind_banner', bannerGeo, matCloth, {
            boneCount: 3,
            bonePrefix: 'banner',
            axis: 'y',
            invert: true,
            pinRoot: true,
            parent: bannerPivot,
            shadow: true
        });
        bannerGeo.dispose();
    }

    // 8. Grounded Desert Diorama Scatter (Sandstone Boulders & Stylized Vinyl Saguaro Cactus)
    const rock1Geo = makeSmoothBlob(0.34 * S, { wSeg: 9, hSeg: 7, amp: 0.16, scaleX: 1.35, scaleY: 0.68, scaleZ: 1.12, seed: 11 });
    const rock1 = makeMesh('desert_boulder_main', rock1Geo, matStoneDark);
    placeOnPlinth(rock1, plinth, { xRatio: 0.72, zRatio: -0.68, margin: 0.14 * S, embed: 0.06 * S });
    animGroup.add(rock1);
    rock1Geo.dispose();

    const rock2Geo = makeSmoothBlob(0.22 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: 0.62, scaleZ: 1.0, seed: 23 });
    const rock2 = makeMesh('desert_boulder_small', rock2Geo, matStone);
    placeOnPlinth(rock2, plinth, { xRatio: 0.56, zRatio: 0.72, margin: 0.14 * S, embed: 0.05 * S });
    animGroup.add(rock2);
    rock2Geo.dispose();

    // Stylized Vinyl Saguaro Cactus on Rear-Right Plinth Corner
    const cactusX = 1.62 * S;
    const cactusZ = 1.48 * S;
    const cactusTrunkGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.17 * S, 0.35 * S],
        [0.16 * S, 0.85 * S],
        [0.12 * S, 1.02 * S],
        [0, 1.08 * S]
    ], 10);
    const cactusTrunk = markNamedPart(makeMesh('desert_saguaro_trunk', cactusTrunkGeo, matCactus));
    cactusTrunk.position.set(cactusX, L.plinthH - 0.04 * S, cactusZ);
    animGroup.add(cactusTrunk);
    cactusTrunkGeo.dispose();

    const armGeo = makeLatheProfile([
        [0, 0],
        [0.09 * S, 0],
        [0.10 * S, 0.34 * S],
        [0.08 * S, 0.46 * S],
        [0, 0.50 * S]
    ], 8);
    const cactusArmL = makeMesh('desert_saguaro_arm_l', armGeo, matCactus);
    cactusArmL.position.set(cactusX + 0.18 * S, L.plinthH + 0.42 * S, cactusZ);
    cactusArmL.rotation.z = -0.22;
    const cactusArmR = makeMesh('desert_saguaro_arm_r', armGeo, matCactus);
    cactusArmR.position.set(cactusX - 0.16 * S, L.plinthH + 0.56 * S, cactusZ);
    cactusArmR.rotation.z = 0.25;
    cactusArmR.scale.setScalar(0.82);
    animGroup.add(cactusArmL, cactusArmR);
    armGeo.dispose();

    makeStrutBetween('cactus_elbow_l', [cactusX, L.plinthH + 0.44 * S, cactusZ], [cactusX + 0.19 * S, L.plinthH + 0.46 * S, cactusZ], 0.085 * S, matCactus, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('cactus_elbow_r', [cactusX, L.plinthH + 0.58 * S, cactusZ], [cactusX - 0.17 * S, L.plinthH + 0.60 * S, cactusZ], 0.072 * S, matCactus, { parent: animGroup, embed: 0.03 * S });

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.bastionD * 0.5 + 0.55 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, finialBaseY + 0.96 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    addSocket('beacon_emitter', beaconCorePivot, [0, 0, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addAutoCollider([plinth, bastion], { name: 'col_beacon_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaft, galleryDeck, dome], { name: 'col_beacon_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });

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