// Asset: medieval_alchemist_keep | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (static_diorama) | Multi-Spire Medieval Alchemist Keep
// Vinyl-Chibi Miniature Diorama: Stepped Stone Plinth, Half-Timber Hall, Multi-Spire Observatory & Alembic Wing

export const meta = {
    id: 'medieval_alchemist_keep',
    name: 'Multi-Spire Medieval Alchemist Keep',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'alchemy_spire'],
    sceneTags: ['keep', 'castle', 'alchemist', 'tower', 'spire', 'medieval', 'fantasy', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'slate_emerald', options: ['slate_emerald', 'obsidian_amethyst', 'sandstone_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasAlchemyLabWing: { type: 'boolean', group: 'structure', default: true },
        hasSideTurrets: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Slate Alchemist Keep',
            values: { colorway: 'slate_emerald', accentColor: '', spireHeight: 1.0, hasAlchemyLabWing: true, hasSideTurrets: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Twin-Spire Keep',
            values: { colorway: 'sandstone_amber', accentColor: '', spireHeight: 0.85, hasAlchemyLabWing: false, hasSideTurrets: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Obsidian Citadel',
            values: { colorway: 'obsidian_amethyst', accentColor: '', spireHeight: 1.2, hasAlchemyLabWing: true, hasSideTurrets: true, nightMode: false, scale: 1.12 }
        },
        night_or_state: {
            label: 'Midnight Arcane Distillery',
            values: { colorway: 'obsidian_amethyst', accentColor: '#00E5FF', spireHeight: 1.05, hasAlchemyLabWing: true, hasSideTurrets: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Observatory Spire Bastion',
            values: { colorway: 'slate_emerald', accentColor: '#FF9E2C', spireHeight: 1.1, hasAlchemyLabWing: false, hasSideTurrets: true, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['golden_medieval_tavern', 'medieval_alchemy_brewing_stand', 'medieval_arcane_potion_rack', 'medieval_castle_gatehouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['slate_emerald', 'obsidian_amethyst', 'sandstone_amber'], 'slate_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 0.85, 1.2, 1.0);
    const hasAlchemyLabWing = options.hasAlchemyLabWing !== undefined ? Boolean(options.hasAlchemyLabWing) : true;
    const hasSideTurrets = options.hasSideTurrets !== undefined ? Boolean(options.hasSideTurrets) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, hasAlchemyLabWing, hasSideTurrets, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        slate_emerald: {
            stone: '#77808C', stoneDark: '#535B66', plaster: '#EFE5D4', timber: '#6B4526',
            roof: '#2D5868', copper: '#C98A4B', glow: '#38F2A6', lantern: '#FF9E2C', moss: '#4E9A44'
        },
        obsidian_amethyst: {
            stone: '#484E5C', stoneDark: '#303540', plaster: '#E2DCE8', timber: '#4B3328',
            roof: '#4C3366', copper: '#D4A24C', glow: '#B85CFF', lantern: '#00E5FF', moss: '#3B7A58'
        },
        sandstone_amber: {
            stone: '#C6AC88', stoneDark: '#8F7658', plaster: '#F5ECDC', timber: '#7A4E2A',
            roof: '#7E3538', copper: '#D49A48', glow: '#FF9E2C', lantern: '#FFBE42', moss: '#659B42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const L = strictLayout({
        S,
        spireHeight,
        hasAlchemyLabWing,
        hasSideTurrets,
        plinthW: 7.4 * S,
        plinthD: 6.4 * S,
        plinthH: 0.36 * S,
        tier2W: 6.5 * S,
        tier2D: 5.5 * S,
        tier2H: 0.22 * S,
        plinthTopY: 0.56 * S,
        hallW: 4.5 * S,
        hallD: 3.7 * S,
        lowerH: 2.15 * S,
        upperW: 4.78 * S,
        upperD: 3.96 * S,
        upperH: 1.75 * S,
        roofW: 5.55 * S,
        roofD: 4.68 * S,
        pitchH: 1.75 * S,
        roofThick: 0.16 * S,
        roofSag: clamp(roleProfile.roofSag || 0.10, 0.08, 0.14, 0.10) * S,
        wallTaper: clamp(roleProfile.wallTaper || 0.93, 0.90, 0.95, 0.93),
        rMainSpire: 1.08 * S,
        mainSpireH: 3.25 * S * spireHeight,
        mainConeH: 2.65 * S * spireHeight,
        rRearSpire: 0.64 * S,
        rearSpireH: 2.45 * S * spireHeight,
        rearConeH: 1.95 * S * spireHeight,
        rSideSpire: 0.58 * S,
        sideSpireH: 2.15 * S * spireHeight,
        rNeedleSpire: 0.46 * S,
        needleSpireH: 3.10 * S * spireHeight,
        needleConeH: 1.85 * S * spireHeight,
        rRetort: 0.52 * S
    });

    const matStone = makeMat('mat_keep_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneDark = makeMat('mat_keep_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.91, metalness: 0.03
    });
    const matPlaster = makeMat('mat_keep_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.85, metalness: 0.02
    });
    const matTimber = makeMat('mat_keep_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03
    });
    const matRoof = makeMat('mat_keep_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.58, metalness: 0.08, microKind: 'roof_tiles'
    });
    const matCopper = makeMat('mat_keep_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_keep_iron', 'metal_hardware', {
        color: '#383E48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_keep_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matGlass = makeMat('mat_keep_glass', 'glass_clear', {
        color: '#AEE8F8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_keep_alchemy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.15] });

    const matLantern = makeMat('mat_keep_lantern_glow', 'emissive_core', {
        color: lanternHex, roughness: 0.16, metalness: 0.05,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.24,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_emerald;
        const g = rHex(applied.accentColor, p.glow);
        const l = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_keep_stone) matByName.mat_keep_stone.color.set(p.stone);
        if (matByName.mat_keep_stone_dark) matByName.mat_keep_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_keep_plaster) matByName.mat_keep_plaster.color.set(p.plaster);
        if (matByName.mat_keep_timber) matByName.mat_keep_timber.color.set(p.timber);
        if (matByName.mat_keep_roof) matByName.mat_keep_roof.color.set(p.roof);
        if (matByName.mat_keep_copper) matByName.mat_keep_copper.color.set(p.copper);
        if (matByName.mat_keep_moss) matByName.mat_keep_moss.color.set(p.moss);
        if (matByName.mat_keep_alchemy_glow) {
            matByName.mat_keep_alchemy_glow.color.set(g);
            setDayEmissive(matByName.mat_keep_alchemy_glow, g, 0.28);
            setNightEmissive(matByName.mat_keep_alchemy_glow, g, 1.55);
        }
        if (matByName.mat_keep_lantern_glow) {
            matByName.mat_keep_lantern_glow.color.set(l);
            setDayEmissive(matByName.mat_keep_lantern_glow, l, 0.24);
            setNightEmissive(matByName.mat_keep_lantern_glow, l, 1.50);
        }
    });

    // 1. Stepped Miniature Plinth & Entry Steps
    const plinthBase = markNamedPart(makeMesh('keep_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.45), matStoneDark));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthTier2 = markNamedPart(makeMesh('keep_plinth_terrace', makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.08 * S, 2, 2.45), matStone));
    plinthTier2.position.set(0, L.plinthH + L.tier2H * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthTier2);

    const step1 = makeMesh('keep_entry_step_1', makeRoundedBox(1.85 * S, 0.16 * S, 0.55 * S, 0.03 * S, 1, 2.5), matStone);
    step1.position.set(0, L.plinthH + 0.06 * S, L.tier2D * 0.5 + 0.18 * S);
    const step2 = makeMesh('keep_entry_step_2', makeRoundedBox(1.62 * S, 0.14 * S, 0.42 * S, 0.03 * S, 1, 2.5), matStoneDark);
    step2.position.set(0, L.plinthTopY + 0.05 * S, L.hallD * 0.5 + 0.34 * S);
    animGroup.add(step1, step2);

    // Grounded moss & shrub tufts clamped strictly inside plinth
    const mossGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.12 });
    for (const [mi, mx, mz, ms] of [
        [1, 2.45 * S, 2.05 * S, 1.05],
        [2, -2.35 * S, 2.15 * S, 0.92],
        [3, 2.50 * S, -2.10 * S, 1.10],
        [4, -2.45 * S, -1.95 * S, 0.96]
    ]) {
        const tuft = makeMesh(`keep_moss_tuft_${mi}`, mossGeo, matMoss);
        tuft.scale.setScalar(ms);
        tuft.position.set(mx, L.plinthTopY + 0.12 * S, mz);
        tuft.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(tuft);
    }
    mossGeo.dispose();

    // 2. Central Fortified Keep Hall (Lower Stone Bastion + Upper Half-Timber Jetty)
    const lowerBaseY = L.plinthTopY - 0.02 * S;
    const lowerHall = markNamedPart(makeMesh('keep_lower_bastion', bakeConvexEdgeHighlight(makeRoundedBox(L.hallW, L.lowerH, L.hallD, 0.08 * S, 2, 2.45, L.wallTaper)), matStone));
    lowerHall.position.set(0, lowerBaseY + L.lowerH * 0.5, 0);
    animGroup.add(lowerHall);

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.lowerH + 0.06 * S, 0.56 * S, 0.06 * S, 2, 2.5, 0.90));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const q = makeMesh(`keep_corner_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStoneDark);
            q.position.set(sx * (L.hallW * 0.47), lowerBaseY + L.lowerH * 0.5, sz * (L.hallD * 0.47));
            animGroup.add(q);
        }
    }
    quoinGeo.dispose();

    const beltY = lowerBaseY + L.lowerH;
    const beltCourse = makeMesh('keep_stringcourse_belt', makeRoundedBox(L.upperW + 0.14 * S, 0.22 * S, L.upperD + 0.14 * S, 0.04 * S, 2, 2.5), matStoneDark);
    beltCourse.position.set(0, beltY + 0.04 * S, 0);
    animGroup.add(beltCourse);

    const upperBaseY = beltY + 0.12 * S;
    const upperHall = markNamedPart(makeMesh('keep_upper_scriptorium', makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.07 * S, 2, 2.45, 0.95), matPlaster));
    upperHall.position.set(0, upperBaseY + L.upperH * 0.5, 0);
    animGroup.add(upperHall);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.upperH + 0.04 * S, 0.22 * S, 0.03 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`keep_timber_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.upperW * 0.48), upperBaseY + L.upperH * 0.5, sz * (L.upperD * 0.48));
            animGroup.add(p);
            makeStrutBetween(
                `keep_jetty_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.hallW * 0.44), beltY - 0.36 * S, sz * (L.hallD * 0.44)],
                [sx * (L.upperW * 0.46), beltY + 0.06 * S, sz * (L.upperD * 0.46)],
                0.065 * S, matTimber, { parent: animGroup, embed: 0.04 * S }
            );
        }
    }
    postGeo.dispose();

    const eavesBeamGeo = makeRoundedBox(L.upperW + 0.12 * S, 0.18 * S, 0.22 * S, 0.03 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const eb = makeMesh(`keep_eaves_beam_${sz > 0 ? 'f' : 'b'}`, eavesBeamGeo, matTimber);
        eb.position.set(0, upperBaseY + L.upperH - 0.08 * S, sz * (L.upperD * 0.48));
        animGroup.add(eb);
    }
    eavesBeamGeo.dispose();

    // 3. Flared Medieval Slate Roof + Exact X-Axis Gables
    const roofBaseY = upperBaseY + L.upperH - 0.06 * S;
    const mainRoof = markNamedPart(makeMesh('keep_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    mainRoof.position.set(0, roofBaseY, 0);
    animGroup.add(mainRoof);

    const ridgeBeam = makeMesh('keep_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.upperD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.upperW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`keep_gable_wall_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.upperW * 0.45), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const finialGeo = makeLatheProfile([[0, 0], [0.11 * S, 0.02 * S], [0.06 * S, 0.24 * S], [0.10 * S, 0.36 * S], [0.03 * S, 0.56 * S], [0, 0.62 * S]], 10);
    for (const sgn of [-1, 1]) {
        const rf = makeMesh(`keep_ridge_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matCopper);
        rf.position.set(sgn * (L.roofW * 0.48), roofBaseY + L.pitchH + 0.10 * S, 0);
        animGroup.add(rf);
    }
    finialGeo.dispose();

    // 4. Recessed Front Portal, Porch Awning, Lanterns & 512px Heraldry Crest
    const doorPortal = markNamedPart(makeMesh('keep_front_portal', makeRecessedPanel(1.32 * S, 1.88 * S, 0.40 * S, 0.16 * S, 0.26 * S, 0.03 * S), matTimber));
    doorPortal.position.set(0, lowerBaseY + 0.94 * S, L.hallD * 0.5 + 0.08 * S);
    animGroup.add(doorPortal);

    const doorIronBandGeo = makeRoundedBox(0.96 * S, 0.08 * S, 0.05 * S, 0.012 * S, 1, 2.5);
    for (const [bi, by] of [[1, 0.48 * S], [2, 1.24 * S]]) {
        const band = makeMesh(`keep_door_iron_strap_${bi}`, doorIronBandGeo, matIron);
        band.position.set(0, lowerBaseY + by, L.hallD * 0.5 + 0.04 * S);
        animGroup.add(band);
    }
    doorIronBandGeo.dispose();

    const porchAwning = makeMesh('keep_porch_awning', makeRoundedBox(1.88 * S, 0.14 * S, 0.86 * S, 0.03 * S, 2, 2.4), matRoof);
    porchAwning.position.set(0, lowerBaseY + 2.02 * S, L.hallD * 0.5 + 0.42 * S);
    porchAwning.rotation.x = 0.28;
    animGroup.add(porchAwning);

    const lanternCapGeo = makeLatheProfile([[0, 0], [0.12 * S, 0.03 * S], [0.14 * S, 0.10 * S], [0.05 * S, 0.18 * S], [0, 0.20 * S]], 8);
    const lanternCoreGeo = makeRoundedBox(0.14 * S, 0.20 * S, 0.14 * S, 0.025 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const bx = sgn * 0.78 * S;
        makeStrutBetween(`keep_porch_brace_${sgn > 0 ? 'l' : 'r'}`, [bx, lowerBaseY + 1.48 * S, L.hallD * 0.5], [bx, lowerBaseY + 1.94 * S, L.hallD * 0.5 + 0.68 * S], 0.05 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        const lx = sgn * 0.98 * S;
        const lz = L.hallD * 0.5 + 0.34 * S;
        makeStrutBetween(`keep_lantern_bracket_${sgn > 0 ? 'l' : 'r'}`, [lx, lowerBaseY + 1.62 * S, L.hallD * 0.5 - 0.02 * S], [lx, lowerBaseY + 1.62 * S, lz], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const lCap = makeMesh(`keep_lantern_cap_${sgn > 0 ? 'l' : 'r'}`, lanternCapGeo, matIron);
        lCap.position.set(lx, lowerBaseY + 1.46 * S, lz);
        const lGlow = makeMesh(`keep_lantern_core_${sgn > 0 ? 'l' : 'r'}`, lanternCoreGeo, matLantern, false);
        lGlow.position.set(lx, lowerBaseY + 1.38 * S, lz);
        animGroup.add(lCap, lGlow);
    }
    lanternCapGeo.dispose(); lanternCoreGeo.dispose();

    const matCrest = makeCanvasDecal('mat_keep_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.stoneDark, primaryColor: pal.copper, accentColor: glowHex });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('keep_portal_crest', upperHall, matCrest, [0.76 * S, 0.76 * S], { face: '+z', offsetUV: [0, 0.12 * S], surfaceOffset: 0.015 * S, parent: animGroup });

    // 5. Recessed Glowing Alchemist Windows (Front, Sides & Rear Rose Window for 4-View Polish)
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.92 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.018 * S);
    const winPaneGeo = makeRoundedBox(0.56 * S, 0.72 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winSillGeo = makeRoundedBox(0.88 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const uWinY = upperBaseY + L.upperH * 0.54;
    const uTaper = 1 - 0.05 * 0.54;
    for (const [wi, wx, wz, ry] of [
        [1, 1.32 * S, L.upperD * 0.5 * uTaper + 0.02 * S, 0],
        [2, -1.32 * S, L.upperD * 0.5 * uTaper + 0.02 * S, 0],
        [3, L.upperW * 0.5 * uTaper + 0.02 * S, 0, Math.PI * 0.5],
        [4, -(L.upperW * 0.5 * uTaper + 0.02 * S), 0, -Math.PI * 0.5]
    ]) {
        const wf = makeMesh(`keep_upper_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, uWinY, wz);
        wf.rotation.y = ry;
        const wp = makeMesh(`keep_upper_win_pane_${wi}`, winPaneGeo, wi <= 2 ? matLantern : matGlow, false);
        wp.position.set(wx + Math.sin(ry) * 0.02 * S, uWinY, wz + Math.cos(ry) * 0.02 * S);
        wp.rotation.y = ry;
        const ws = makeMesh(`keep_upper_win_sill_${wi}`, winSillGeo, matStoneDark);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, uWinY - 0.46 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wp, ws);
    }
    winFrameGeo.dispose(); winPaneGeo.dispose(); winSillGeo.dispose();

    // Rear Facade Architectural Detail (Back 3/4 Hero Interest: Rose Window, Stone Arch, Hoist Beam)
    const rearWinFrame = markNamedPart(makeMesh('keep_rear_rose_frame', makeRecessedPanel(1.22 * S, 1.22 * S, 0.22 * S, 0.14 * S, 0.14 * S, 0.03 * S), matStoneDark));
    rearWinFrame.position.set(0, uWinY, -(L.upperD * 0.5 * uTaper + 0.03 * S));
    rearWinFrame.rotation.y = Math.PI;
    const rearWinGlow = makeMesh('keep_rear_rose_glass', makeRoundedBox(0.92 * S, 0.92 * S, 0.05 * S, 0.02 * S, 1, 2.5), matGlow, false);
    rearWinGlow.position.set(0, uWinY, -(L.upperD * 0.5 * uTaper + 0.05 * S));
    animGroup.add(rearWinFrame, rearWinGlow);

    const rearHoistZ = -(L.hallD * 0.5 + 0.65 * S);
    makeStrutBetween('keep_rear_hoist_beam', [0.85 * S, beltY + 0.02 * S, -(L.hallD * 0.42)], [0.85 * S, beltY + 0.02 * S, rearHoistZ], 0.075 * S, matTimber, { parent: animGroup, embed: 0.05 * S });
    makeStrutBetween('keep_rear_hoist_rope', [0.85 * S, beltY + 0.02 * S, rearHoistZ + 0.08 * S], [0.85 * S, lowerBaseY + 0.62 * S, rearHoistZ + 0.08 * S], 0.02 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const hoistCrate = makeMesh('keep_rear_supply_crate', makeRoundedBox(0.54 * S, 0.52 * S, 0.54 * S, 0.04 * S, 1, 2.5), matTimber);
    hoistCrate.position.set(0.85 * S, lowerBaseY + 0.28 * S, rearHoistZ + 0.08 * S);
    animGroup.add(hoistCrate);

    // 6. Grand Central Alchemist Spire (Tapered Drum, Corbel Gallery, Helical Copper Conduit, Witch-Hat Roof & Orrery Finial)
    const mainSpireBaseY = roofBaseY + L.pitchH * 0.42;
    const mainDrumGeo = makeLatheProfile([
        [0, 0],
        [L.rMainSpire * 1.08, 0],
        [L.rMainSpire * 1.04, 0.35 * S],
        [L.rMainSpire * 0.90, L.mainSpireH * 0.78],
        [L.rMainSpire * 1.06, L.mainSpireH * 0.90],
        [L.rMainSpire * 1.12, L.mainSpireH],
        [0, L.mainSpireH]
    ], 12);
    const mainSpireDrum = markNamedPart(makeMesh('keep_main_spire_drum', bakeConvexEdgeHighlight(mainDrumGeo), matStone));
    mainSpireDrum.position.set(0, mainSpireBaseY, -0.10 * S);
    animGroup.add(mainSpireDrum);
    mainDrumGeo.dispose();

    const mainGalleryY = mainSpireBaseY + L.mainSpireH;
    const merlonGeo = makeRoundedBox(0.42 * S, 0.38 * S, 0.24 * S, 0.04 * S, 1, 2.5);
    for (let mi = 0; mi < 4; mi++) {
        const ang = (mi * Math.PI) * 0.5 + Math.PI * 0.25;
        const merlon = makeMesh(`keep_spire_merlon_${mi + 1}`, merlonGeo, matStoneDark);
        merlon.position.set(Math.sin(ang) * L.rMainSpire * 1.02, mainGalleryY + 0.14 * S, -0.10 * S + Math.cos(ang) * L.rMainSpire * 1.02);
        merlon.rotation.y = ang;
        animGroup.add(merlon);
    }
    merlonGeo.dispose();

    const slitGeo = makeRoundedBox(0.24 * S, 0.64 * S, 0.12 * S, 0.03 * S, 1, 2.5);
    const spireSlitY = mainSpireBaseY + L.mainSpireH * 0.58;
    for (let si = 0; si < 4; si++) {
        const ang = si * Math.PI * 0.5;
        const slit = makeMesh(`keep_main_spire_slit_${si + 1}`, slitGeo, matGlow, false);
        slit.position.set(Math.sin(ang) * (L.rMainSpire * 0.96), spireSlitY, -0.10 * S + Math.cos(ang) * (L.rMainSpire * 0.96));
        slit.rotation.y = ang;
        animGroup.add(slit);
    }
    slitGeo.dispose();

    const helixGeo = wrapRibbonOnSurface(
        (y, t) => L.rMainSpire * (1.03 - 0.13 * t) + 0.04 * S,
        mainSpireBaseY + 0.45 * S,
        mainSpireBaseY + L.mainSpireH * 0.78,
        { turns: 1.5, samples: 28, thickness: 0.08 * S, width: 0.16 * S, embed: 0.02 * S, profile: 'strap' }
    );
    const helixMesh = markNamedPart(makeMesh('keep_spire_copper_conduit', helixGeo, matCopper));
    helixMesh.position.set(0, 0, -0.10 * S);
    animGroup.add(helixMesh);
    helixGeo.dispose();

    const mainConeGeo = makeLatheProfile([
        [0, 0],
        [L.rMainSpire * 1.28, 0.04 * S],
        [L.rMainSpire * 0.94, L.mainConeH * 0.24],
        [L.rMainSpire * 0.52, L.mainConeH * 0.58],
        [L.rMainSpire * 0.18, L.mainConeH * 0.86],
        [0.05 * S, L.mainConeH],
        [0, L.mainConeH + 0.04 * S]
    ], 12);
    const mainCone = markNamedPart(makeMesh('keep_main_spire_roof', bakeConvexEdgeHighlight(mainConeGeo), matRoof));
    mainCone.position.set(0, mainGalleryY - 0.06 * S, -0.10 * S);
    animGroup.add(mainCone);
    mainConeGeo.dispose();

    const spireApexY = mainGalleryY + L.mainConeH - 0.02 * S;
    const orreryStem = makeMesh('keep_orrery_stem', makeLatheProfile([[0, 0], [0.12 * S, 0.02 * S], [0.06 * S, 0.65 * S], [0, 0.68 * S]], 8), matCopper);
    orreryStem.position.set(0, spireApexY - 0.04 * S, -0.10 * S);
    const orreryRing1 = markNamedPart(makeMesh('keep_orrery_ring_outer', new THREE.TorusGeometry(0.46 * S, 0.045 * S, 8, 18), matCopper));
    orreryRing1.position.set(0, spireApexY + 0.62 * S, -0.10 * S);
    orreryRing1.rotation.set(0.42, 0.35, 0);
    const orreryRing2 = makeMesh('keep_orrery_ring_inner', new THREE.TorusGeometry(0.32 * S, 0.036 * S, 8, 16), matCopper);
    orreryRing2.position.set(0, spireApexY + 0.62 * S, -0.10 * S);
    orreryRing2.rotation.set(-0.65, 0.80, 0.35);
    const beaconOrb = markNamedPart(makeMesh('keep_arcane_beacon_orb', new THREE.SphereGeometry(0.20 * S, 10, 8), matGlow, false));
    beaconOrb.position.set(0, spireApexY + 0.62 * S, -0.10 * S);
    animGroup.add(orreryStem, orreryRing1, orreryRing2, beaconOrb);

    // 7. Core Back-Left Scroll Turret Spire (Always Present so Keep is Always Multi-Spire)
    const rearTurretX = L.hallW * 0.44;
    const rearTurretZ = -L.hallD * 0.42;
    const rearDrumGeo = makeLatheProfile([
        [0, 0],
        [L.rRearSpire * 1.10, 0],
        [L.rRearSpire * 0.94, L.lowerH + L.upperH + L.rearSpireH * 0.78],
        [L.rRearSpire * 1.08, L.lowerH + L.upperH + L.rearSpireH],
        [0, L.lowerH + L.upperH + L.rearSpireH]
    ], 10);
    const rearTurretDrum = markNamedPart(makeMesh('keep_rear_turret_drum', bakeConvexEdgeHighlight(rearDrumGeo), matStone));
    rearTurretDrum.position.set(rearTurretX, lowerBaseY, rearTurretZ);
    animGroup.add(rearTurretDrum);
    rearDrumGeo.dispose();

    const rearTopY = lowerBaseY + L.lowerH + L.upperH + L.rearSpireH;
    const rearConeGeo = makeLatheProfile([
        [0, 0],
        [L.rRearSpire * 1.32, 0.03 * S],
        [L.rRearSpire * 0.78, L.rearConeH * 0.36],
        [L.rRearSpire * 0.26, L.rearConeH * 0.80],
        [0, L.rearConeH + 0.03 * S]
    ], 10);
    const rearTurretRoof = markNamedPart(makeMesh('keep_rear_turret_roof', rearConeGeo, matRoof));
    rearTurretRoof.position.set(rearTurretX, rearTopY - 0.05 * S, rearTurretZ);
    const rearTurretFinial = makeMesh('keep_rear_turret_finial', new THREE.SphereGeometry(0.11 * S, 8, 6), matCopper);
    rearTurretFinial.position.set(rearTurretX, rearTopY + L.rearConeH + 0.04 * S, rearTurretZ);
    const rearTurretGlow = makeMesh('keep_rear_turret_slit', makeRoundedBox(0.18 * S, 0.52 * S, 0.10 * S, 0.02 * S, 1, 2.5), matLantern, false);
    rearTurretGlow.position.set(rearTurretX + L.rRearSpire * 0.92, rearTopY - 0.75 * S, rearTurretZ);
    rearTurretGlow.rotation.y = Math.PI * 0.5;
    animGroup.add(rearTurretRoof, rearTurretFinial, rearTurretGlow);
    rearConeGeo.dispose();

    // 8. Optional Flanking Observatory & Needle Spires (`hasSideTurrets`)
    if (hasSideTurrets) {
        // Front-Left Brass Observatory Dome Turret
        const obsX = L.hallW * 0.46;
        const obsZ = L.hallD * 0.40;
        const obsTotalH = L.lowerH + L.upperH + L.sideSpireH * 0.72;
        const obsDrumGeo = makeLatheProfile([
            [0, 0],
            [L.rSideSpire * 1.12, 0],
            [L.rSideSpire * 0.96, obsTotalH * 0.86],
            [L.rSideSpire * 1.10, obsTotalH],
            [0, obsTotalH]
        ], 10);
        const obsDrum = markNamedPart(makeMesh('keep_observatory_drum', bakeConvexEdgeHighlight(obsDrumGeo), matStoneDark));
        obsDrum.position.set(obsX, lowerBaseY, obsZ);
        animGroup.add(obsDrum);
        obsDrumGeo.dispose();

        const obsTopY = lowerBaseY + obsTotalH;
        const obsDomeGeo = makeLatheProfile([
            [0, 0],
            [L.rSideSpire * 1.14, 0.04 * S],
            [L.rSideSpire * 1.06, 0.34 * S],
            [L.rSideSpire * 0.78, 0.68 * S],
            [L.rSideSpire * 0.36, 0.90 * S],
            [0, 0.98 * S]
        ], 12);
        const obsDome = markNamedPart(makeMesh('keep_observatory_dome', obsDomeGeo, matCopper));
        obsDome.position.set(obsX, obsTopY - 0.04 * S, obsZ);
        animGroup.add(obsDome);
        obsDomeGeo.dispose();

        // Brass Stargazer Telescope emerging from Observatory Dome
        makeStrutBetween(
            'keep_observatory_telescope',
            [obsX + 0.08 * S, obsTopY + 0.42 * S, obsZ + 0.10 * S],
            [obsX + 0.56 * S, obsTopY + 0.92 * S, obsZ + 0.62 * S],
            [0.11 * S, 0.15 * S], matCopper, { parent: animGroup, embed: 0.06 * S }
        );
        const scopeLens = makeMesh('keep_telescope_lens', new THREE.SphereGeometry(0.11 * S, 8, 6), matGlow, false);
        scopeLens.position.set(obsX + 0.56 * S, obsTopY + 0.92 * S, obsZ + 0.62 * S);
        animGroup.add(scopeLens);

        // Rear-Right Tall Needle Spire + Flying Buttress Bridge
        const needleX = -L.hallW * 0.46;
        const needleZ = -L.hallD * 0.40;
        const needleTotalH = L.lowerH + L.upperH + L.needleSpireH * 0.85;
        const needleDrumGeo = makeLatheProfile([
            [0, 0],
            [L.rNeedleSpire * 1.14, 0],
            [L.rNeedleSpire * 0.92, needleTotalH * 0.84],
            [L.rNeedleSpire * 1.08, needleTotalH],
            [0, needleTotalH]
        ], 10);
        const needleDrum = markNamedPart(makeMesh('keep_needle_spire_drum', bakeConvexEdgeHighlight(needleDrumGeo), matStone));
        needleDrum.position.set(needleX, lowerBaseY, needleZ);
        animGroup.add(needleDrum);
        needleDrumGeo.dispose();

        const needleTopY = lowerBaseY + needleTotalH;
        const needleConeGeo = makeLatheProfile([
            [0, 0],
            [L.rNeedleSpire * 1.35, 0.03 * S],
            [L.rNeedleSpire * 0.66, L.needleConeH * 0.42],
            [L.rNeedleSpire * 0.16, L.needleConeH * 0.85],
            [0, L.needleConeH + 0.04 * S]
        ], 10);
        const needleRoof = markNamedPart(makeMesh('keep_needle_spire_roof', needleConeGeo, matRoof));
        needleRoof.position.set(needleX, needleTopY - 0.04 * S, needleZ);
        const needleOrb = makeMesh('keep_needle_spire_finial', new THREE.SphereGeometry(0.10 * S, 8, 6), matCopper);
        needleOrb.position.set(needleX, needleTopY + L.needleConeH + 0.04 * S, needleZ);
        animGroup.add(needleRoof, needleOrb);
        needleConeGeo.dispose();

        // Twin Flying Stone Buttress Bridges linking flanking spires to main spire
        makeStrutBetween('keep_flying_buttress_l', [rearTurretX - 0.25 * S, rearTopY - 0.65 * S, rearTurretZ + 0.22 * S], [L.rMainSpire * 0.72, mainSpireBaseY + L.mainSpireH * 0.45, -0.25 * S], 0.14 * S, matStoneDark, { parent: animGroup, embed: 0.10 * S });
        makeStrutBetween('keep_flying_buttress_r', [needleX + 0.22 * S, needleTopY - 0.85 * S, needleZ + 0.22 * S], [-L.rMainSpire * 0.72, mainSpireBaseY + L.mainSpireH * 0.55, -0.25 * S], 0.13 * S, matStoneDark, { parent: animGroup, embed: 0.10 * S });
    }

    // 9. Optional Asymmetric Alchemist Distillery Wing (`hasAlchemyLabWing`)
    let chimneyTopPos = null;
    if (hasAlchemyLabWing) {
        const wingX = -(L.hallW * 0.5 + 0.68 * S);
        const wingZ = 0.24 * S;
        const wingBox = markNamedPart(makeMesh('keep_alchemy_annex', makeRoundedBox(1.52 * S, 1.85 * S, 2.15 * S, 0.07 * S, 2, 2.45, 0.94), matStoneDark));
        wingBox.position.set(wingX, lowerBaseY + 0.925 * S, wingZ);
        animGroup.add(wingBox);

        // Tall Tapered Alembic Chimney + Flared Copper Fume Hood
        const chimX = wingX - 0.34 * S;
        const chimZ = wingZ - 0.58 * S;
        const chimH = 4.65 * S;
        const chimney = markNamedPart(makeMesh('keep_alembic_chimney', makeRoundedBox(0.68 * S, chimH, 0.68 * S, 0.06 * S, 2, 2.5, 0.84), matStone));
        chimney.position.set(chimX, lowerBaseY + chimH * 0.5, chimZ);
        const chimHood = makeMesh('keep_chimney_copper_hood', makeLatheProfile([[0, 0], [0.42 * S, 0.02 * S], [0.34 * S, 0.24 * S], [0.22 * S, 0.46 * S], [0.30 * S, 0.56 * S], [0, 0.58 * S]], 8), matCopper);
        chimHood.position.set(chimX, lowerBaseY + chimH - 0.04 * S, chimZ);
        animGroup.add(chimney, chimHood);
        chimneyTopPos = [chimX, lowerBaseY + chimH + 0.62 * S, chimZ];

        // Giant Glass Alchemical Retort Vessel + Opaque Glowing Potion Core + Copper Condenser Pipes
        const retortX = wingX - 0.04 * S;
        const retortY = lowerBaseY + 2.38 * S;
        const retortZ = wingZ + 0.36 * S;
        const retortStand = makeMesh('keep_retort_cradle', makeLatheProfile([[0, 0], [0.44 * S, 0.02 * S], [0.38 * S, 0.32 * S], [0.50 * S, 0.44 * S], [0, 0.44 * S]], 10), matIron);
        retortStand.position.set(retortX, lowerBaseY + 1.80 * S, retortZ);
        const retortLiquid = markNamedPart(makeMesh('keep_retort_potion_core', new THREE.SphereGeometry(L.rRetort * 0.78, 12, 10), matGlow, false));
        retortLiquid.position.set(retortX, retortY, retortZ);
        const retortGlass = markNamedPart(makeMesh('keep_retort_glass_bulb', new THREE.SphereGeometry(L.rRetort, 14, 10), matGlass, false));
        retortGlass.position.set(retortX, retortY, retortZ);
        const retortCollar = makeMesh('keep_retort_neck_collar', makeLatheProfile([[0, 0], [0.20 * S, 0.02 * S], [0.16 * S, 0.22 * S], [0, 0.24 * S]], 10), matCopper);
        retortCollar.position.set(retortX, retortY + L.rRetort - 0.05 * S, retortZ);
        animGroup.add(retortStand, retortLiquid, retortGlass, retortCollar);

        const pipeGeo = makeTaperedTube([
            [retortX, retortY + L.rRetort + 0.14 * S, retortZ],
            [retortX + 0.16 * S, retortY + L.rRetort + 0.56 * S, retortZ - 0.06 * S],
            [-(L.upperW * 0.48), retortY + L.rRetort + 0.38 * S, retortZ - 0.12 * S]
        ], [0.075 * S, 0.068 * S, 0.08 * S], 14, 8);
        animGroup.add(makeMesh('keep_alembic_condenser_pipe', pipeGeo, matCopper));
        pipeGeo.dispose();

        // Clamped Plinth Alchemical Brazier
        const brazierBase = makeMesh('keep_plinth_brazier', makeLatheProfile([[0, 0], [0.32 * S, 0.02 * S], [0.20 * S, 0.34 * S], [0.38 * S, 0.54 * S], [0.34 * S, 0.62 * S], [0, 0.58 * S]], 10), matIron);
        placeOnPlinth(brazierBase, plinthTier2, { xRatio: -0.78, zRatio: 0.74, margin: 0.28 * S, embed: 0.03 * S });
        const brazierEmber = makeMesh('keep_brazier_embers', new THREE.SphereGeometry(0.22 * S, 8, 6), matLantern, false);
        brazierEmber.position.set(brazierBase.position.x, brazierBase.position.y + 0.58 * S, brazierBase.position.z);
        animGroup.add(brazierBase, brazierEmber);

        // Twin-Chain Hanging Alchemist Flask Signboard
        const signX = -(L.hallW * 0.38);
        const signZ = L.hallD * 0.5 + 0.52 * S;
        makeStrutBetween('keep_sign_arm', [signX, lowerBaseY + 2.04 * S, L.hallD * 0.46], [signX, lowerBaseY + 2.04 * S, signZ + 0.36 * S], 0.032 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        const signBoard = markNamedPart(makeMesh('keep_alchemy_signboard', makeRoundedBox(0.10 * S, 0.56 * S, 0.68 * S, 0.02 * S, 2, 2.5), matTimber));
        signBoard.position.set(signX, lowerBaseY + 1.54 * S, signZ + 0.08 * S);
        animGroup.add(signBoard);
        for (const dz of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`keep_sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, lowerBaseY + 2.04 * S, signZ + 0.08 * S + dz], [signX, lowerBaseY + 1.80 * S, signZ + 0.08 * S + dz], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }

        const matSignDecal = makeCanvasDecal('mat_keep_sign_flask', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.stoneDark;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.copper;
            ctx2d.lineWidth = 18;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.60, w * 0.22, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = pal.copper;
            ctx2d.fillRect(w * 0.43, h * 0.22, w * 0.14, h * 0.20);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('ELIXIR', w * 0.5, h * 0.17, w - 72);
        }, { width: 256, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
        mountSurfaceDecal('keep_sign_face_r', signBoard, matSignDecal, [0.56 * S, 0.46 * S], { face: '-x', surfaceOffset: 0.008 * S, parent: animGroup });
        mountSurfaceDecal('keep_sign_face_l', signBoard, matSignDecal, [0.56 * S, 0.46 * S], { face: '+x', surfaceOffset: 0.008 * S, parent: animGroup });
    }

    // 10. Bounded-Autonomy Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.hallD * 0.5 + 0.58 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, spireApexY + 1.12 * S, -0.10 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('wall_mount', animGroup, [L.hallW * 0.34, lowerBaseY + 1.42 * S, L.hallD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['shield', 'prop_small'] });
    if (chimneyTopPos) {
        addSocket('vfx_exhaust', animGroup, chimneyTopPos, [0, 0, 0], { accepts: ['vfx_status'] });
    }

    addAutoCollider([plinthBase, plinthTier2], { name: 'col_keep_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([lowerHall, upperHall, mainRoof], { name: 'col_keep_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([mainSpireDrum, mainCone, orreryRing1], { name: 'col_keep_main_spire', type: 'box', parentNode: animGroup, layer: 'architecture' });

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