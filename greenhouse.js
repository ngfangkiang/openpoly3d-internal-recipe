// Asset: greenhouse | Pack: nature | OpenPoly3D V1.0 Recipe
// Botanical vinyl-chibi glasshouse with masonry knee walls, raised interior planter beds,
// glazed gable/cupola roof, asymmetric exterior potting bench, rainwater barrel & warm lanterns.

export const meta = {
    id: 'greenhouse',
    name: 'Botanical Greenhouse',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['greenhouse', 'botanical', 'garden', 'conservatory', 'building', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sage_botanical', options: ['sage_botanical', 'terracotta_cedar', 'victorian_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.4 },
        hasSideBenchAndBarrel: { type: 'boolean', group: 'structure', default: true },
        roofStyle: { type: 'select', group: 'structure', default: 'vented_gable', options: ['vented_gable', 'cupola_lantern'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sage Botanical',
            values: { colorway: 'sage_botanical', accentColor: '', footprintWidth: 4.4, hasSideBenchAndBarrel: true, roofStyle: 'vented_gable', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Seed House',
            values: { colorway: 'terracotta_cedar', accentColor: '', footprintWidth: 3.6, hasSideBenchAndBarrel: false, roofStyle: 'vented_gable', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Conservatory',
            values: { colorway: 'victorian_iron', accentColor: '', footprintWidth: 5.2, hasSideBenchAndBarrel: true, roofStyle: 'cupola_lantern', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Glasshouse',
            values: { colorway: 'sage_botanical', accentColor: '#FFAE42', footprintWidth: 4.4, hasSideBenchAndBarrel: true, roofStyle: 'cupola_lantern', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cedar Cupola Pavilion',
            values: { colorway: 'terracotta_cedar', accentColor: '#FFB347', footprintWidth: 4.8, hasSideBenchAndBarrel: false, roofStyle: 'cupola_lantern', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['garden_potting_shed', 'botanical_herb_planter', 'rainwater_cistern_barrel', 'stone_garden_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sage_botanical', 'terracotta_cedar', 'victorian_iron'], 'sage_botanical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 5.2, 4.4);
    const hasSideBenchAndBarrel = options.hasSideBenchAndBarrel !== undefined ? Boolean(options.hasSideBenchAndBarrel) : true;
    const roofStyle = pick(options.roofStyle, ['vented_gable', 'cupola_lantern'], 'vented_gable');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasSideBenchAndBarrel, roofStyle, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sage_botanical: {
            frame: '#4F7A65', stone: '#8B8F96', timber: '#8F5E38', woodDark: '#634025',
            glass: '#BCE6F5', foliage: '#499944', foliageLight: '#7AC257', bloom: '#F26B5B',
            terracotta: '#C86D4B', glow: '#FFAE42'
        },
        terracotta_cedar: {
            frame: '#9C5C38', stone: '#9B8E82', timber: '#7E4D2B', woodDark: '#57331C',
            glass: '#C9EBFA', foliage: '#4E9B42', foliageLight: '#85C452', bloom: '#F5B841',
            terracotta: '#C45B3E', glow: '#FFB347'
        },
        victorian_iron: {
            frame: '#36444D', stone: '#7C828C', timber: '#6E492D', woodDark: '#4D321E',
            glass: '#B4E0F2', foliage: '#3C8748', foliageLight: '#6EB85D', bloom: '#E85D75',
            terracotta: '#B96447', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sage_botanical;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallWVal = footprintWidth * S;
    const wallDVal = 3.25 * S;
    const plinthPadX = hasSideBenchAndBarrel ? 1.55 : 0.95;
    const plinthWVal = (footprintWidth + plinthPadX) * S;
    const plinthDVal = 4.55 * S;
    const plinthHVal = 0.24 * S;
    const kneeHVal = 0.76 * S;
    const wallHVal = 2.38 * S;
    const doorWVal = 1.12 * S;
    const doorHVal = 1.98 * S;
    const roofWVal = wallWVal + 0.54 * S;
    const roofDVal = wallDVal + 0.62 * S;
    const pitchHVal = 1.48 * S;
    const roofThickVal = 0.08 * S;
    const roofSagVal = 0.06 * S;

    const L = strictLayout({
        S,
        plinthW: plinthWVal,
        plinthH: plinthHVal,
        plinthD: plinthDVal,
        wallW: wallWVal,
        wallH: wallHVal,
        wallD: wallDVal,
        wallThick: 0.22 * S,
        kneeH: kneeHVal,
        doorW: doorWVal,
        doorH: doorHVal,
        roofW: roofWVal,
        roofD: roofDVal,
        pitchH: pitchHVal,
        roofThick: roofThickVal,
        roofSag: roofSagVal,
        wallBaseY: plinthHVal - 0.02 * S,
        eaveY: plinthHVal - 0.02 * S + wallHVal,
        roofBaseY: plinthHVal - 0.02 * S + wallHVal - 0.04 * S
    });

    const matStone = makeMat('mat_gh_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matSoil = makeMat('mat_gh_soil', 'stone_mineral', {
        color: '#5A3E2B', roughness: 0.92, metalness: 0.0
    });
    const matTimber = makeMat('mat_gh_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02
    });
    const matWoodDark = makeMat('mat_gh_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02
    });
    const matFrame = makeMat('mat_gh_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.46, metalness: 0.14, hdrMetalness: 0.32
    });
    const matTerracotta = makeMat('mat_gh_terracotta', 'stone_mineral', {
        color: pal.terracotta, roughness: 0.78, metalness: 0.02
    });
    const matFoliage = makeMat('mat_gh_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.58, metalness: 0.02
    });
    const matFoliageLight = makeMat('mat_gh_foliage_light', 'secondary_trim', {
        color: pal.foliageLight, roughness: 0.54, metalness: 0.02
    });
    const matBloom = makeMat('mat_gh_bloom', 'cloth_accent', {
        color: pal.bloom, roughness: 0.44, metalness: 0.04
    });
    const matIron = makeMat('mat_gh_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gh_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_gh_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.34, depthWrite: false,
        side: THREE.FrontSide, transparentLayer: 'outer'
    });
    const matGlow = makeMat('mat_gh_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sage_botanical;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gh_frame) matByName.mat_gh_frame.color.set(p.frame);
        if (matByName.mat_gh_stone) matByName.mat_gh_stone.color.set(p.stone);
        if (matByName.mat_gh_timber) matByName.mat_gh_timber.color.set(p.timber);
        if (matByName.mat_gh_wood_dark) matByName.mat_gh_wood_dark.color.set(p.woodDark);
        if (matByName.mat_gh_glass) matByName.mat_gh_glass.color.set(p.glass);
        if (matByName.mat_gh_foliage) matByName.mat_gh_foliage.color.set(p.foliage);
        if (matByName.mat_gh_foliage_light) matByName.mat_gh_foliage_light.color.set(p.foliageLight);
        if (matByName.mat_gh_bloom) matByName.mat_gh_bloom.color.set(p.bloom);
        if (matByName.mat_gh_terracotta) matByName.mat_gh_terracotta.color.set(p.terracotta);
        if (matByName.mat_gh_lantern_glow) {
            matByName.mat_gh_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_gh_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_gh_lantern_glow, g, 1.45);
        }
    });

    // 1. Plinth, Interior Floor & Entry Step
    const plinth = markNamedPart(makeMesh('greenhouse_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const floorSlab = makeMesh('greenhouse_interior_floor', makeRoundedBox(L.wallW - 0.12 * S, 0.08 * S, L.wallD - 0.12 * S, 0.02 * S, 1, 2.5), matTerracotta);
    floorSlab.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(floorSlab);

    const entryStep = makeMesh('greenhouse_entry_step', makeRoundedBox(L.doorW + 0.36 * S, 0.12 * S, 0.54 * S, 0.03 * S, 2, 2.45), matStone);
    entryStep.position.set(0, L.plinthH + 0.04 * S, L.wallD * 0.5 + 0.22 * S);
    animGroup.add(entryStep);

    // 2. Masonry Knee Walls & Coping Ledges (Hollow Perimeter)
    const kneeY = L.wallBaseY + L.kneeH * 0.5;
    const copingY = L.wallBaseY + L.kneeH + 0.03 * S;
    const frontWingW = (L.wallW - L.doorW) * 0.5;
    const frontWingX = (L.doorW + frontWingW) * 0.5;

    const backKnee = markNamedPart(makeMesh('knee_wall_back', makeRoundedBox(L.wallW, L.kneeH, L.wallThick, 0.03 * S, 2, 2.5), matStone));
    backKnee.position.set(0, kneeY, -L.wallD * 0.5 + L.wallThick * 0.5);
    const backCoping = makeMesh('knee_coping_back', makeRoundedBox(L.wallW + 0.08 * S, 0.09 * S, L.wallThick + 0.07 * S, 0.02 * S, 1, 2.5), matStone);
    backCoping.position.set(0, copingY, -L.wallD * 0.5 + L.wallThick * 0.5);
    animGroup.add(backKnee, backCoping);

    const sideWallLen = L.wallD - L.wallThick * 2 + 0.04 * S;
    const sideKneeGeo = makeRoundedBox(L.wallThick, L.kneeH, sideWallLen, 0.03 * S, 2, 2.5);
    const sideCopingGeo = makeRoundedBox(L.wallThick + 0.07 * S, 0.09 * S, sideWallLen + 0.04 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const sk = makeMesh(`knee_wall_${sgn > 0 ? 'l' : 'r'}`, sideKneeGeo, matStone);
        sk.position.set(sgn * (L.wallW * 0.5 - L.wallThick * 0.5), kneeY, 0);
        const sc = makeMesh(`knee_coping_${sgn > 0 ? 'l' : 'r'}`, sideCopingGeo, matStone);
        sc.position.set(sgn * (L.wallW * 0.5 - L.wallThick * 0.5), copingY, 0);
        animGroup.add(sk, sc);
    }
    sideKneeGeo.dispose();
    sideCopingGeo.dispose();

    const frontKneeGeo = makeRoundedBox(frontWingW, L.kneeH, L.wallThick, 0.03 * S, 2, 2.5);
    const frontCopingGeo = makeRoundedBox(frontWingW + 0.05 * S, 0.09 * S, L.wallThick + 0.07 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const fk = makeMesh(`knee_wall_front_${sgn > 0 ? 'l' : 'r'}`, frontKneeGeo, matStone);
        fk.position.set(sgn * frontWingX, kneeY, L.wallD * 0.5 - L.wallThick * 0.5);
        const fc = makeMesh(`knee_coping_front_${sgn > 0 ? 'l' : 'r'}`, frontCopingGeo, matStone);
        fc.position.set(sgn * frontWingX, copingY, L.wallD * 0.5 - L.wallThick * 0.5);
        animGroup.add(fk, fc);
    }
    frontKneeGeo.dispose();
    frontCopingGeo.dispose();

    // Corner Stone Pilasters
    const cornerPilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.kneeH + 0.08 * S, 0.28 * S, 0.04 * S, 2, 2.45));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cp = makeMesh(`corner_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPilGeo, matStone);
            cp.position.set(sx * (L.wallW * 0.5 - 0.09 * S), L.wallBaseY + (L.kneeH + 0.08 * S) * 0.5, sz * (L.wallD * 0.5 - 0.09 * S));
            animGroup.add(cp);
        }
    }
    cornerPilGeo.dispose();

    // 3. Conservatory Frame Posts, Eave Beams, Mullions & Glazed Walls
    const glassStartY = L.wallBaseY + L.kneeH + 0.05 * S;
    const glassH = L.eaveY - glassStartY;
    const glassMidY = glassStartY + glassH * 0.5;
    const wallCenterX = L.wallW * 0.5 - L.wallThick * 0.5;
    const wallCenterZ = L.wallD * 0.5 - L.wallThick * 0.5;

    const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, glassH + 0.12 * S, 0.15 * S, 0.025 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`frame_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matFrame);
            post.position.set(sx * wallCenterX, glassMidY, sz * wallCenterZ);
            animGroup.add(post);
        }
    }
    cornerPostGeo.dispose();

    // Eave Perimeter Beams (X-beams slightly thicker in Y than Z-beams to prevent corner Z-fighting)
    const eaveBeamXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.08 * S, 0.15 * S, 0.17 * S, 0.025 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const eb = makeMesh(`eave_beam_${sz > 0 ? 'front' : 'back'}`, eaveBeamXGeo, matFrame);
        eb.position.set(0, L.eaveY, sz * wallCenterZ);
        animGroup.add(eb);
    }
    eaveBeamXGeo.dispose();

    const eaveBeamZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.13 * S, L.wallD - 0.14 * S, 0.025 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const eb = makeMesh(`eave_beam_${sx > 0 ? 'l' : 'r'}`, eaveBeamZGeo, matFrame);
        eb.position.set(sx * wallCenterX, L.eaveY, 0);
        animGroup.add(eb);
    }
    eaveBeamZGeo.dispose();

    // Intermediate Vertical Mullions & Horizontal Transoms
    const mullionGeo = makeRoundedBox(0.085 * S, glassH + 0.04 * S, 0.085 * S, 0.015 * S, 1, 2.5);
    const backMullionCount = Math.max(3, Math.round(footprintWidth / 1.1));
    for (let i = 1; i < backMullionCount; i++) {
        const mx = -wallCenterX + (i / backMullionCount) * (wallCenterX * 2);
        const m = makeMesh(`mullion_back_${i}`, mullionGeo, matFrame);
        m.position.set(mx, glassMidY, -wallCenterZ);
        animGroup.add(m);
    }
    for (const sgn of [-1, 1]) {
        const mf = makeMesh(`mullion_front_${sgn > 0 ? 'l' : 'r'}`, mullionGeo, matFrame);
        mf.position.set(sgn * frontWingX, glassMidY, wallCenterZ);
        animGroup.add(mf);
    }
    for (const sgn of [-1, 1]) {
        for (const mz of [-0.72 * S, 0, 0.72 * S]) {
            const ms = makeMesh(`mullion_side_${sgn > 0 ? 'l' : 'r'}_${Math.round(mz * 100)}`, mullionGeo, matFrame);
            ms.position.set(sgn * wallCenterX, glassMidY, mz);
            animGroup.add(ms);
        }
    }
    mullionGeo.dispose();

    // Mid-height Horizontal Transom Bars (slightly thinner than mullions for clean depth layering)
    const transomY = glassStartY + glassH * 0.56;
    const backTransom = makeMesh('transom_back', makeRoundedBox(L.wallW - 0.24 * S, 0.065 * S, 0.065 * S, 0.012 * S, 1, 2.5), matFrame);
    backTransom.position.set(0, transomY, -wallCenterZ);
    animGroup.add(backTransom);

    const sideTransomGeo = makeRoundedBox(0.065 * S, 0.065 * S, L.wallD - 0.26 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const st = makeMesh(`transom_side_${sgn > 0 ? 'l' : 'r'}`, sideTransomGeo, matFrame);
        st.position.set(sgn * wallCenterX, transomY, 0);
        animGroup.add(st);
    }
    sideTransomGeo.dispose();

    const frontTransomGeo = makeRoundedBox(frontWingW - 0.12 * S, 0.065 * S, 0.065 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const ft = makeMesh(`transom_front_${sgn > 0 ? 'l' : 'r'}`, frontTransomGeo, matFrame);
        ft.position.set(sgn * frontWingX, transomY, wallCenterZ);
        animGroup.add(ft);
    }
    frontTransomGeo.dispose();

    // Glazed Wall Panels (Recessed cleanly between mullions)
    const backGlass = markNamedPart(makeMesh('glass_wall_back', makeRoundedBox(L.wallW - 0.26 * S, glassH - 0.06 * S, 0.028 * S, 0.008 * S, 1, 2.5), matGlass, false));
    backGlass.position.set(0, glassMidY, -wallCenterZ);
    animGroup.add(backGlass);

    const sideGlassGeo = makeRoundedBox(0.028 * S, glassH - 0.06 * S, L.wallD - 0.28 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const sg = makeMesh(`glass_wall_${sgn > 0 ? 'l' : 'r'}`, sideGlassGeo, matGlass, false);
        sg.position.set(sgn * wallCenterX, glassMidY, 0);
        animGroup.add(sg);
    }
    sideGlassGeo.dispose();

    const frontGlassGeo = makeRoundedBox(frontWingW - 0.14 * S, glassH - 0.06 * S, 0.028 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const fg = makeMesh(`glass_wall_front_${sgn > 0 ? 'l' : 'r'}`, frontGlassGeo, matGlass, false);
        fg.position.set(sgn * frontWingX, glassMidY, wallCenterZ);
        animGroup.add(fg);
    }
    frontGlassGeo.dispose();

    // 4. Front Entry Portal, Double Conservatory Doors, Awning & 512px Botanical Crest
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.doorH + 0.16 * S, 0.24 * S, 0.025 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const jamb = makeMesh(`door_jamb_${sgn > 0 ? 'l' : 'r'}`, jambGeo, matFrame);
        jamb.position.set(sgn * (L.doorW * 0.5 + 0.04 * S), L.wallBaseY + (L.doorH + 0.16 * S) * 0.5, wallCenterZ + 0.03 * S);
        animGroup.add(jamb);
    }
    jambGeo.dispose();

    const doorLintel = markNamedPart(makeMesh('door_header_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.34 * S, 0.22 * S, 0.28 * S, 0.03 * S, 2, 2.45)), matFrame));
    doorLintel.position.set(0, L.wallBaseY + L.doorH + 0.12 * S, wallCenterZ + 0.04 * S);
    animGroup.add(doorLintel);

    // Double Doors (recessed slightly inside jambs: timber kick-panel bottom + glass upper pane + brass handles)
    const leafW = L.doorW * 0.46;
    const leafKickH = L.kneeH;
    const leafTopH = L.doorH - leafKickH - 0.04 * S;
    const doorZ = wallCenterZ - 0.04 * S;
    const leafKickGeo = makeRoundedBox(leafW, leafKickH, 0.08 * S, 0.015 * S, 1, 2.5);
    const leafFrameGeo = makeRoundedBox(leafW, 0.07 * S, 0.08 * S, 0.012 * S, 1, 2.5);
    const leafStileGeo = makeRoundedBox(0.065 * S, leafTopH, 0.08 * S, 0.012 * S, 1, 2.5);
    const leafGlassGeo = makeRoundedBox(leafW - 0.10 * S, leafTopH - 0.08 * S, 0.025 * S, 0.006 * S, 1, 2.5);
    const handleGeo = makeRoundedBox(0.032 * S, 0.16 * S, 0.055 * S, 0.012 * S, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const lx = sgn * (leafW * 0.5 + 0.018 * S);
        const kick = makeMesh(`door_leaf_kick_${sgn > 0 ? 'l' : 'r'}`, leafKickGeo, matTimber);
        kick.position.set(lx, L.wallBaseY + leafKickH * 0.5 + 0.02 * S, doorZ);
        const topRail = makeMesh(`door_leaf_top_${sgn > 0 ? 'l' : 'r'}`, leafFrameGeo, matTimber);
        topRail.position.set(lx, L.wallBaseY + L.doorH - 0.03 * S, doorZ);
        const outerStile = makeMesh(`door_leaf_stile_o_${sgn > 0 ? 'l' : 'r'}`, leafStileGeo, matTimber);
        outerStile.position.set(lx + sgn * (leafW * 0.5 - 0.032 * S), L.wallBaseY + leafKickH + leafTopH * 0.5, doorZ);
        const innerStile = makeMesh(`door_leaf_stile_i_${sgn > 0 ? 'l' : 'r'}`, leafStileGeo, matTimber);
        innerStile.position.set(lx - sgn * (leafW * 0.5 - 0.032 * S), L.wallBaseY + leafKickH + leafTopH * 0.5, doorZ);
        const lGlass = makeMesh(`door_leaf_glass_${sgn > 0 ? 'l' : 'r'}`, leafGlassGeo, matGlass, false);
        lGlass.position.set(lx, L.wallBaseY + leafKickH + leafTopH * 0.5, doorZ);
        const handle = makeMesh(`door_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matBrass);
        handle.position.set(sgn * 0.075 * S, L.wallBaseY + 1.02 * S, doorZ + 0.055 * S);
        animGroup.add(kick, topRail, outerStile, innerStile, lGlass, handle);
    }
    leafKickGeo.dispose(); leafFrameGeo.dispose(); leafStileGeo.dispose(); leafGlassGeo.dispose(); handleGeo.dispose();

    // Entry Canopy & Diagonal Braces
    const canopyY = L.wallBaseY + L.doorH + 0.25 * S;
    const entryCanopy = makeMesh('entry_canopy', makeRoundedBox(L.doorW + 0.52 * S, 0.09 * S, 0.64 * S, 0.025 * S, 2, 2.45), matFrame);
    entryCanopy.position.set(0, canopyY, L.wallD * 0.5 + 0.26 * S);
    entryCanopy.rotation.x = 0.24;
    animGroup.add(entryCanopy);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `entry_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.doorW * 0.5 + 0.04 * S), L.wallBaseY + L.doorH - 0.22 * S, L.wallD * 0.5],
            [sgn * (L.doorW * 0.5 + 0.04 * S), canopyY - 0.06 * S, L.wallD * 0.5 + 0.48 * S],
            0.032 * S, matIron, { parent: animGroup, embed: 0.025 * S }
        );
    }

    // 512px Circular Botanical Medallion Plaque above Entry Lintel
    const plaqueMesh = markNamedPart(makeMesh('botanical_crest_plaque', makeLatheProfile([
        [0, -0.025 * S], [0.22 * S, -0.025 * S], [0.24 * S, 0], [0.22 * S, 0.028 * S], [0, 0.028 * S]
    ], 20), matBrass));
    plaqueMesh.rotation.x = Math.PI * 0.5;
    plaqueMesh.position.set(0, canopyY + 0.04 * S, L.wallD * 0.5 + 0.55 * S);
    animGroup.add(plaqueMesh);

    const crestDecalMat = makeCanvasDecal('mat_gh_botanical_crest', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = '#243A2E';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = w * 0.032;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();
        // Stylized botanical sprout & sun rays
        ctx2d.strokeStyle = '#8AD968';
        ctx2d.lineWidth = w * 0.028;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy + r * 0.52);
        ctx2d.lineTo(cx, cy - r * 0.26);
        ctx2d.stroke();
        ctx2d.fillStyle = '#7AC257';
        for (const sgn of [-1, 1]) {
            ctx2d.beginPath();
            ctx2d.ellipse(cx + sgn * r * 0.24, cy + r * 0.05, r * 0.24, r * 0.11, sgn * -0.55, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.ellipse(cx + sgn * r * 0.18, cy - r * 0.22, r * 0.18, r * 0.09, sgn * -0.68, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFCF56';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy - r * 0.46, r * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18, clipCircle: true });
    mountSurfaceDecal('botanical_crest_decal', plaqueMesh, crestDecalMat, [0.38 * S, 0.38 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 5. Pitched Glazed Roof (ridgeAxis: 'x'), Rafters, Gutters & Gable Glazing
    const roofGlass = markNamedPart(makeMesh(
        'greenhouse_glass_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matGlass, false
    ));
    roofGlass.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofGlass);

    const ridgeY = L.roofBaseY + L.pitchH + 0.06 * S;
    const ridgeBeam = markNamedPart(makeMesh('greenhouse_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.16 * S, 0.18 * S, 0.03 * S, 2, 2.5)), matFrame));
    ridgeBeam.position.set(0, ridgeY, 0);
    animGroup.add(ridgeBeam);

    // Roof Rafters spanning from eaves up to ridge along both +Z and -Z slopes
    const rafterCount = Math.max(4, Math.round(footprintWidth / 0.95));
    for (let i = 0; i <= rafterCount; i++) {
        const rx = -L.roofW * 0.47 + (i / rafterCount) * (L.roofW * 0.94);
        const eaveZ = L.roofD * 0.48;
        const eaveTopY = L.roofBaseY + evalFlaredRoofY(rx, eaveZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.05 * S;
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `roof_rafter_${i}_${sz > 0 ? 'f' : 'b'}`,
                [rx, eaveTopY, sz * eaveZ],
                [rx, ridgeY, 0],
                0.044 * S, matFrame, { parent: animGroup, embed: 0.025 * S }
            );
        }
    }

    // Eave Gutters (+Z and -Z)
    const gutterGeo = makeRoundedBox(L.roofW + 0.08 * S, 0.09 * S, 0.11 * S, 0.02 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const gt = makeMesh(`roof_gutter_${sz > 0 ? 'f' : 'b'}`, gutterGeo, matIron);
        gt.position.set(0, L.roofBaseY + 0.02 * S, sz * (L.roofD * 0.5 + 0.02 * S));
        animGroup.add(gt);
    }
    gutterGeo.dispose();

    // Gable End Glazing & King-Post Mullions (±X)
    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(wallCenterX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGlassGeo = makeBeveledExtrude(gablePts, 0.036 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.015 * S });
    const kingPostGeo = makeRoundedBox(0.095 * S, L.pitchH - 0.06 * S, 0.095 * S, 0.018 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const gg = makeMesh(`gable_glass_${sgn > 0 ? 'l' : 'r'}`, gableGlassGeo, matGlass, false);
        gg.position.set(sgn * wallCenterX, L.roofBaseY, 0);
        const kp = makeMesh(`gable_kingpost_${sgn > 0 ? 'l' : 'r'}`, kingPostGeo, matFrame);
        kp.position.set(sgn * wallCenterX, L.roofBaseY + L.pitchH * 0.5, 0);
        animGroup.add(gg, kp);
    }
    gableGlassGeo.dispose();
    kingPostGeo.dispose();

    // 6. Roof Structure Knob: Vented Gable Ridge vs. Glazed Cupola Lantern
    let roofMountY = ridgeY + 0.10 * S;
    if (roofStyle === 'vented_gable') {
        const ventLen = L.wallW * 0.56;
        const ventBase = markNamedPart(makeMesh('ridge_vent_frame', bakeConvexEdgeHighlight(makeRoundedBox(ventLen, 0.24 * S, 0.44 * S, 0.03 * S, 2, 2.5)), matFrame));
        ventBase.position.set(0, ridgeY + 0.14 * S, 0);
        const ventCap = makeMesh('ridge_vent_cap', makeFlaredRoof(ventLen + 0.22 * S, 0.24 * S, 0.68 * S, 0.06 * S, 0.02 * S, { ridgeAxis: 'x' }), matFrame);
        ventCap.position.set(0, ridgeY + 0.24 * S, 0);
        animGroup.add(ventBase, ventCap);

        const slatGeo = makeRoundedBox(ventLen - 0.14 * S, 0.04 * S, 0.06 * S, 0.008 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const slat = makeMesh(`ridge_vent_slat_${sz > 0 ? 'f' : 'b'}`, slatGeo, matBrass);
            slat.position.set(0, ridgeY + 0.16 * S, sz * 0.22 * S);
            slat.rotation.x = sz * 0.42;
            animGroup.add(slat);
        }
        slatGeo.dispose();
        roofMountY = ridgeY + 0.52 * S;
    } else {
        const cupolaW = 0.96 * S;
        const cupolaH = 0.68 * S;
        const cupolaBaseY = ridgeY + 0.02 * S;
        const cupolaPlinth = markNamedPart(makeMesh('cupola_base', bakeConvexEdgeHighlight(makeRoundedBox(cupolaW + 0.12 * S, 0.18 * S, cupolaW + 0.12 * S, 0.03 * S, 2, 2.5)), matFrame));
        cupolaPlinth.position.set(0, cupolaBaseY + 0.08 * S, 0);
        const cupolaGlass = makeMesh('cupola_glass', makeRoundedBox(cupolaW - 0.12 * S, cupolaH - 0.14 * S, cupolaW - 0.12 * S, 0.02 * S, 1, 2.5), matGlass, false);
        cupolaGlass.position.set(0, cupolaBaseY + 0.16 * S + (cupolaH - 0.14 * S) * 0.5, 0);
        const cupolaRoof = makeMesh('cupola_roof', makeFlaredRoof(cupolaW + 0.34 * S, 0.46 * S, cupolaW + 0.34 * S, 0.07 * S, 0.03 * S, { ridgeAxis: 'x' }), matFrame);
        cupolaRoof.position.set(0, cupolaBaseY + cupolaH + 0.04 * S, 0);
        const finial = makeMesh('cupola_finial', makeLatheProfile([
            [0, 0], [0.09 * S, 0], [0.06 * S, 0.08 * S], [0.08 * S, 0.16 * S], [0.025 * S, 0.32 * S], [0, 0.36 * S]
        ], 12), matBrass);
        finial.position.set(0, cupolaBaseY + cupolaH + 0.48 * S, 0);
        const cupolaCore = makeMesh('cupola_lantern_core', makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matGlow, false);
        cupolaCore.position.set(0, cupolaBaseY + 0.42 * S, 0);
        animGroup.add(cupolaPlinth, cupolaGlass, cupolaRoof, finial, cupolaCore);

        const cPostGeo = makeRoundedBox(0.09 * S, cupolaH, 0.09 * S, 0.015 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cp = makeMesh(`cupola_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cPostGeo, matFrame);
                cp.position.set(sx * (cupolaW * 0.45), cupolaBaseY + 0.12 * S + cupolaH * 0.5, sz * (cupolaW * 0.45));
                animGroup.add(cp);
            }
        }
        cPostGeo.dispose();
        roofMountY = cupolaBaseY + cupolaH + 0.84 * S;
    }

    // 7. Interior Botanical Diorama: Raised Planter Beds, Lush Vinyl Plants & Hanging Grow Lanterns
    const bedW = Math.max(0.76 * S, (L.wallW - L.doorW - 0.62 * S) * 0.5);
    const bedD = L.wallD - 0.86 * S;
    const bedH = 0.56 * S;
    const bedX = L.wallW * 0.5 - L.wallThick - bedW * 0.5 - 0.10 * S;
    const bedBoxGeo = makeRoundedBox(bedW, bedH, bedD, 0.03 * S, 2, 2.5);
    const bedSoilGeo = makeRoundedBox(bedW - 0.12 * S, 0.12 * S, bedD - 0.12 * S, 0.03 * S, 2, 2.4);
    const shrubGeoA = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.12, scaleY: 0.88, scaleZ: 1.08 });
    const shrubGeoB = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.05, scaleY: 0.96, scaleZ: 1.05 });
    const bloomGeo = makeSmoothBlob(0.075 * S, { wSeg: 8, hSeg: 6, amp: 0.06 });

    for (const sgn of [-1, 1]) {
        const bx = sgn * bedX;
        const bed = markNamedPart(makeMesh(`interior_planter_bed_${sgn > 0 ? 'l' : 'r'}`, bedBoxGeo, matTimber));
        bed.position.set(bx, L.plinthH + 0.04 * S + bedH * 0.5, -0.06 * S);
        const soil = makeMesh(`interior_bed_soil_${sgn > 0 ? 'l' : 'r'}`, bedSoilGeo, matSoil);
        soil.position.set(bx, L.plinthH + 0.04 * S + bedH + 0.02 * S, -0.06 * S);
        animGroup.add(bed, soil);

        const plantTopY = L.plinthH + 0.04 * S + bedH + 0.18 * S;
        const plantCount = 3;
        for (let pi = 0; pi < plantCount; pi++) {
            const pz = -bedD * 0.34 + (pi / (plantCount - 1)) * (bedD * 0.68) - 0.06 * S;
            const useLight = (pi + (sgn > 0 ? 1 : 0)) % 2 === 0;
            const bush = makeMesh(`interior_plant_${sgn > 0 ? 'l' : 'r'}_${pi}`, useLight ? shrubGeoA : shrubGeoB, useLight ? matFoliageLight : matFoliage);
            bush.position.set(bx + (rand() - 0.5) * 0.08 * S, plantTopY + (useLight ? 0.04 : 0) * S, pz);
            bush.rotation.y = rand() * Math.PI * 2;
            animGroup.add(bush);

            if (pi !== 1 || sgn > 0) {
                const fl = makeMesh(`interior_bloom_${sgn > 0 ? 'l' : 'r'}_${pi}`, bloomGeo, matBloom);
                fl.position.set(bush.position.x + sgn * 0.08 * S, bush.position.y + 0.18 * S, pz + 0.05 * S);
                animGroup.add(fl);
            }
        }
    }
    bedBoxGeo.dispose(); bedSoilGeo.dispose(); shrubGeoA.dispose(); shrubGeoB.dispose(); bloomGeo.dispose();

    // Hanging Interior Grow Lanterns (2x along central ridge)
    const lanternCapGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.14 * S, 0.05 * S], [0.06 * S, 0.12 * S], [0, 0.14 * S]
    ], 12);
    const lanternBulbGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleY: 1.2 });
    const lanternY = L.eaveY + 0.42 * S;
    for (const [li, lx] of [[1, -L.wallW * 0.22], [2, L.wallW * 0.22]]) {
        makeStrutBetween(`grow_lantern_rod_${li}`, [lx, ridgeY - 0.04 * S, 0], [lx, lanternY + 0.10 * S, 0], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const shade = makeMesh(`grow_lantern_shade_${li}`, lanternCapGeo, matBrass);
        shade.position.set(lx, lanternY, 0);
        const bulb = makeMesh(`grow_lantern_bulb_${li}`, lanternBulbGeo, matGlow, false);
        bulb.position.set(lx, lanternY - 0.04 * S, 0);
        animGroup.add(shade, bulb);
    }
    lanternCapGeo.dispose(); lanternBulbGeo.dispose();

    // Front Porch Brass Wall Lantern (+X side of entry)
    const wallLanternX = L.doorW * 0.5 + 0.26 * S;
    const wallLanternY = L.wallBaseY + 1.56 * S;
    const wallLanternZ = L.wallD * 0.5 + 0.18 * S;
    makeStrutBetween('porch_lantern_arm', [wallLanternX, wallLanternY + 0.12 * S, wallCenterZ], [wallLanternX, wallLanternY + 0.12 * S, wallLanternZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });
    const pLanternCap = makeMesh('porch_lantern_cap', makeRoundedBox(0.18 * S, 0.06 * S, 0.18 * S, 0.015 * S, 1, 2.5), matBrass);
    pLanternCap.position.set(wallLanternX, wallLanternY + 0.09 * S, wallLanternZ);
    const pLanternCore = makeMesh('porch_lantern_glow', makeRoundedBox(0.11 * S, 0.16 * S, 0.11 * S, 0.02 * S, 1, 2.5), matGlow, false);
    pLanternCore.position.set(wallLanternX, wallLanternY - 0.01 * S, wallLanternZ);
    animGroup.add(pLanternCap, pLanternCore);

    // Exterior Front Corner Bushes & Rear Window Box (Back-3/4 Polish)
    const extBushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.2, scaleY: 0.84, scaleZ: 1.12 });
    const frontBushZ = Math.min(L.plinthD * 0.5 - 0.36 * S, L.wallD * 0.5 + 0.34 * S);
    for (const sgn of [-1, 1]) {
        const eb = makeMesh(`ext_front_bush_${sgn > 0 ? 'l' : 'r'}`, extBushGeo, sgn > 0 ? matFoliage : matFoliageLight);
        eb.position.set(sgn * Math.min(L.plinthW * 0.5 - 0.42 * S, L.wallW * 0.5 - 0.16 * S), L.plinthH + 0.18 * S, frontBushZ);
        animGroup.add(eb);
    }
    extBushGeo.dispose();

    const rearBoxW = L.wallW * 0.52;
    const rearPlanter = markNamedPart(makeMesh('rear_window_box', makeRoundedBox(rearBoxW, 0.28 * S, 0.34 * S, 0.03 * S, 2, 2.5), matTimber));
    rearPlanter.position.set(0, L.wallBaseY + L.kneeH - 0.12 * S, -L.wallD * 0.5 - 0.16 * S);
    const rearSoil = makeMesh('rear_window_soil', makeRoundedBox(rearBoxW - 0.08 * S, 0.08 * S, 0.26 * S, 0.02 * S, 1, 2.5), matSoil);
    rearSoil.position.set(0, L.wallBaseY + L.kneeH + 0.01 * S, -L.wallD * 0.5 - 0.16 * S);
    animGroup.add(rearPlanter, rearSoil);
    const rearTuftGeo = makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.3, scaleY: 0.85, scaleZ: 0.95 });
    for (const rx of [-rearBoxW * 0.28, 0, rearBoxW * 0.28]) {
        const rt = makeMesh(`rear_box_foliage_${Math.round(rx * 100)}`, rearTuftGeo, matFoliageLight);
        rt.position.set(rx, L.wallBaseY + L.kneeH + 0.12 * S, -L.wallD * 0.5 - 0.16 * S);
        animGroup.add(rt);
    }
    rearTuftGeo.dispose();

    // 8. Hero Asymmetric Accents (Structure Knob: Potting Bench, Terracotta Pots, Rain Barrel & Flue)
    if (hasSideBenchAndBarrel) {
        // Right Side (-X): Rainwater Collection Barrel + Downspout Pipe
        const rBarrel = 0.28 * S;
        const barrelH = 0.72 * S;
        const barrelX = -(L.wallW * 0.5 + rBarrel + 0.14 * S);
        const barrelZ = -L.wallD * 0.22;
        const clampedBarrelX = Math.max(-(L.plinthW * 0.5 - rBarrel - 0.08 * S), barrelX);

        const barrelMesh = markNamedPart(makeMesh('rainwater_barrel', makeLatheProfile([
            [0, 0], [rBarrel * 0.86, 0], [rBarrel, barrelH * 0.35],
            [rBarrel, barrelH * 0.65], [rBarrel * 0.86, barrelH], [0, barrelH]
        ], 16), matWoodDark));
        barrelMesh.position.set(clampedBarrelX, L.plinthH - 0.02 * S, barrelZ);
        animGroup.add(barrelMesh);

        const hoopGeo = makeLatheProfile([
            [rBarrel * 0.94, -0.028 * S], [rBarrel * 1.03, -0.028 * S],
            [rBarrel * 1.03, 0.028 * S], [rBarrel * 0.94, 0.028 * S]
        ], 16);
        for (const hy of [barrelH * 0.24, barrelH * 0.76]) {
            const hoop = makeMesh(`barrel_hoop_${Math.round(hy * 100)}`, hoopGeo, matIron);
            hoop.position.set(clampedBarrelX, L.plinthH - 0.02 * S + hy, barrelZ);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        // Downspout from -Z eave gutter into rainwater barrel
        makeStrutBetween(
            'rain_downspout_vert',
            [clampedBarrelX, L.roofBaseY + 0.02 * S, -L.roofD * 0.48],
            [clampedBarrelX, L.plinthH + barrelH - 0.04 * S, barrelZ],
            0.036 * S, matIron, { parent: animGroup, embed: 0.03 * S }
        );

        // Left Side (+X): Exterior Timber Potting Bench + Terracotta Pots + Seedlings
        const benchW = 0.52 * S;
        const benchD = 1.24 * S;
        const benchH = 0.74 * S;
        const benchX = Math.min(L.plinthW * 0.5 - benchW * 0.5 - 0.10 * S, L.wallW * 0.5 + benchW * 0.5 + 0.12 * S);
        const benchZ = 0.18 * S;

        const benchTop = markNamedPart(makeMesh('potting_bench_top', makeRoundedBox(benchW, 0.08 * S, benchD, 0.02 * S, 2, 2.5), matTimber));
        benchTop.position.set(benchX, L.plinthH + benchH, benchZ);
        const benchShelf = makeMesh('potting_bench_shelf', makeRoundedBox(benchW - 0.08 * S, 0.06 * S, benchD - 0.10 * S, 0.015 * S, 1, 2.5), matTimber);
        benchShelf.position.set(benchX, L.plinthH + benchH * 0.36, benchZ);
        animGroup.add(benchTop, benchShelf);

        const legGeo = makeRoundedBox(0.07 * S, benchH, 0.07 * S, 0.015 * S, 1, 2.5);
        for (const lx of [-benchW * 0.38, benchW * 0.38]) {
            for (const lz of [-benchD * 0.42, benchD * 0.42]) {
                const leg = makeMesh(`potting_bench_leg_${lx > 0 ? 'o' : 'i'}_${lz > 0 ? 'f' : 'b'}`, legGeo, matWoodDark);
                leg.position.set(benchX + lx, L.plinthH + benchH * 0.5 - 0.01 * S, benchZ + lz);
                animGroup.add(leg);
            }
        }
        legGeo.dispose();

        const rPot = 0.11 * S;
        const potH = 0.19 * S;
        const potGeo = makeLatheProfile([
            [0, 0], [rPot * 0.68, 0], [rPot * 0.92, potH * 0.78],
            [rPot * 1.06, potH * 0.80], [rPot * 1.06, potH], [0, potH]
        ], 14);
        const sproutGeo = makeSmoothBlob(0.10 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleY: 1.15 });
        for (const [pi, pzOff] of [[1, -0.34 * S], [2, 0.02 * S], [3, 0.36 * S]]) {
            const pot = makeMesh(`terracotta_pot_${pi}`, potGeo, matTerracotta);
            pot.position.set(benchX + (pi === 2 ? 0.04 : -0.03) * S, L.plinthH + benchH + 0.03 * S, benchZ + pzOff);
            const sprout = makeMesh(`pot_seedling_${pi}`, sproutGeo, pi === 2 ? matFoliageLight : matFoliage);
            sprout.position.set(pot.position.x, pot.position.y + potH + 0.04 * S, pot.position.z);
            animGroup.add(pot, sprout);
        }
        potGeo.dispose();
        sproutGeo.dispose();

        // Cozy Iron Heater Flue Chimney (Rear-Left +X/-Z corner for asymmetric vertical accent)
        const flueX = L.wallW * 0.32;
        const flueZ = -L.wallD * 0.28;
        const flueTopY = ridgeY + 0.56 * S;
        const fluePipe = markNamedPart(makeMesh('heater_flue_pipe', makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.11 * S, flueTopY - L.wallBaseY], [0, flueTopY - L.wallBaseY]
        ], 12), matIron));
        fluePipe.position.set(flueX, L.wallBaseY, flueZ);
        const flueCap = makeMesh('heater_flue_cap', makeLatheProfile([
            [0, 0], [0.19 * S, 0], [0.15 * S, 0.06 * S], [0.04 * S, 0.14 * S], [0, 0.15 * S]
        ], 12), matIron);
        flueCap.position.set(flueX, flueTopY + 0.06 * S, flueZ);
        makeStrutBetween('flue_cap_post', [flueX, flueTopY - 0.02 * S, flueZ], [flueX, flueTopY + 0.08 * S, flueZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.01 * S });
        animGroup.add(fluePipe, flueCap);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.wallD * 0.5 + 0.52 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [-wallLanternX, wallLanternY, L.wallD * 0.5 + 0.06 * S], [0, 0, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider([plinth, backKnee], { name: 'col_greenhouse_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    const roofSlopeAng = Math.atan2(L.pitchH, L.roofD * 0.5);
    const roofSlopeLen = Math.hypot(L.pitchH, L.roofD * 0.5);
    for (const sz of [-1, 1]) {
        addCollider({
            name: `col_greenhouse_roof_${sz > 0 ? 'f' : 'b'}`,
            type: 'box',
            parentNode: animGroup,
            center: [0, L.roofBaseY + L.pitchH * 0.5, sz * L.roofD * 0.25],
            rot: [sz * roofSlopeAng, 0, 0],
            halfExtents: [L.roofW * 0.5, L.roofThick * 0.65, roofSlopeLen * 0.5],
            layer: 'architecture'
        });
    }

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