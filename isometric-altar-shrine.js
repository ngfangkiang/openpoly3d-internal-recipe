// Asset: isometric_altar_shrine | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Vinyl Chibi Isometric Diorama
export const meta = {
    id: 'isometric_altar_shrine',
    name: 'Isometric Altar Shrine',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'energy_core'],
    sceneTags: ['shrine', 'altar', 'isometric', 'diorama', 'fantasy', 'temple', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_jade', options: ['moss_jade', 'sunlit_sandstone', 'obsidian_moon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'flared_canopy', options: ['flared_canopy', 'tiered_pagoda', 'open_colonade'] },
        hasBraziersAndTree: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Moss Jade Shrine',
            values: { colorway: 'moss_jade', accentColor: '', footprintWidth: 4.4, roofStyle: 'flared_canopy', hasBraziersAndTree: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Ruin Altar',
            values: { colorway: 'moss_jade', accentColor: '', footprintWidth: 3.8, roofStyle: 'open_colonade', hasBraziersAndTree: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Pagoda Sanctum',
            values: { colorway: 'sunlit_sandstone', accentColor: '', footprintWidth: 5.0, roofStyle: 'tiered_pagoda', hasBraziersAndTree: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Obsidian Shrine',
            values: { colorway: 'obsidian_moon', accentColor: '#00E5FF', footprintWidth: 4.4, roofStyle: 'tiered_pagoda', hasBraziersAndTree: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Starlight Open Colonade',
            values: { colorway: 'sunlit_sandstone', accentColor: '#FF9E2C', footprintWidth: 4.7, roofStyle: 'open_colonade', hasBraziersAndTree: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['stone_votive_lantern', 'sacred_offering_brazier', 'mossy_torii_gate', 'ancient_rune_waystone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeSubdividedSheet, makeBranchingTree, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_jade', 'sunlit_sandstone', 'obsidian_moon'], 'moss_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
    const roofStyle = pick(options.roofStyle, ['flared_canopy', 'tiered_pagoda', 'open_colonade'], 'flared_canopy');
    const hasBraziersAndTree = options.hasBraziersAndTree !== undefined ? Boolean(options.hasBraziersAndTree) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasBraziersAndTree, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moss_jade: {
            stone: '#8B949E', stoneDark: '#5B6470', timber: '#6E4726', roof: '#2E6F5E',
            cloth: '#C93B4B', brass: '#D4A24C', foliage: '#4E9F4A', blossom: '#F59BB2',
            bark: '#5C402B', glow: '#00E5FF', flame: '#FF9E2C'
        },
        sunlit_sandstone: {
            stone: '#DEC7A4', stoneDark: '#A88C68', timber: '#7A4B28', roof: '#9C3B34',
            cloth: '#2F6FD6', brass: '#E0AE4E', foliage: '#5AA448', blossom: '#FFD166',
            bark: '#6A472C', glow: '#FF9E2C', flame: '#FF7B29'
        },
        obsidian_moon: {
            stone: '#484F5C', stoneDark: '#2E3440', timber: '#3E2F2A', roof: '#34476B',
            cloth: '#7B3FA0', brass: '#C8A458', foliage: '#3B7A6E', blossom: '#B8A8F8',
            bark: '#3C3230', glow: '#00E5FF', flame: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moss_jade;
    const glowHex = resolveHex(accentColor, pal.glow);
    const flameHex = resolveHex(accentColor, pal.flame);

    const plinthW = (footprintWidth + 0.85) * S;
    const plinthD = 4.6 * S;
    const plinthH = 0.26 * S;
    const daisW = (footprintWidth - 0.15) * S;
    const daisD = 3.35 * S;
    const daisH = 0.24 * S;
    const daisZ = -0.18 * S;
    const daisTopY = plinthH + daisH - 0.02 * S;
    const colSpanX = daisW * 0.37;
    const colSpanZ = daisD * 0.36;
    const colH = 2.25 * S;
    const eaveY = daisTopY + colH;
    const roofW = daisW + 1.05 * S;
    const roofD = daisD + 0.95 * S;
    const pitchH = roofStyle === 'tiered_pagoda' ? 1.15 * S : 1.48 * S;
    const altarZ = daisZ + 0.06 * S;
    const altarH = 0.86 * S;

    const L = strictLayout({
        S,
        plinthW, plinthD, plinthH,
        daisW, daisD, daisH, daisZ, daisTopY,
        colSpanX, colSpanZ, colH, eaveY,
        rColumn: 0.16 * S,
        roofW, roofD, pitchH,
        roofThick: 0.15 * S,
        roofSag: Math.max(0.09, roleProfile.roofSag || 0.11) * S,
        altarW: 1.32 * S, altarH, altarD: 0.86 * S, altarZ,
        relicY: daisTopY + altarH + 0.56 * S,
        rRelic: 0.18 * S,
        rBrazier: 0.24 * S,
        backWallW: daisW * 0.72, backWallH: 1.92 * S, backWallD: 0.32 * S
    });

    const matStone = makeMat('mat_shrine_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matStoneDark = makeMat('mat_shrine_stone_dark', 'secondary_trim', { color: pal.stoneDark, roughness: 0.84, metalness: 0.04, weathering: 'subtle' });
    const matTimber = makeMat('mat_shrine_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matRoof = makeMat('mat_shrine_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.08, microKind: 'roof_tiles' });
    const matCloth = makeMat('mat_shrine_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matFoliage = makeMat('mat_shrine_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.78, metalness: 0.02 });
    const matBlossom = makeMat('mat_shrine_blossom', 'primary_surface', { color: pal.blossom, roughness: 0.68, metalness: 0.02 });
    const matBark = makeMat('mat_shrine_bark', 'wood_natural', { color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark' });
    const matRelic = makeMat('mat_shrine_relic', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matFlame = makeMat('mat_shrine_flame', 'emissive_core', {
        color: flameHex, roughness: 0.18, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35, nightEmissive: flameHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerMaterialEffect(matRelic, { pulseHz: 0.85, pulseAmpRange: [0.45, 1.0] });

    const matRuneMedallion = makeCanvasDecal('mat_shrine_rune_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: glowHex });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.24, clipCircle: true });

    const matBackSigil = makeCanvasDecal('mat_shrine_back_sigil', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.22, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_jade;
        const g = rHex(applied.accentColor, p.glow);
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
        if (matByName.mat_shrine_stone_dark) matByName.mat_shrine_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_shrine_timber) matByName.mat_shrine_timber.color.set(p.timber);
        if (matByName.mat_shrine_roof) matByName.mat_shrine_roof.color.set(p.roof);
        if (matByName.mat_shrine_cloth) matByName.mat_shrine_cloth.color.set(p.cloth);
        if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
        if (matByName.mat_shrine_foliage) matByName.mat_shrine_foliage.color.set(p.foliage);
        if (matByName.mat_shrine_blossom) matByName.mat_shrine_blossom.color.set(p.blossom);
        if (matByName.mat_shrine_bark) matByName.mat_shrine_bark.color.set(p.bark);
        if (matByName.mat_shrine_relic) {
            matByName.mat_shrine_relic.color.set(g);
            setDayEmissive(matByName.mat_shrine_relic, g, 0.45);
            setNightEmissive(matByName.mat_shrine_relic, g, 1.55);
        }
        if (matByName.mat_shrine_flame) {
            matByName.mat_shrine_flame.color.set(f);
            setDayEmissive(matByName.mat_shrine_flame, f, 0.35);
            setNightEmissive(matByName.mat_shrine_flame, f, 1.45);
        }
    });

    const plinthNodes = [];
    const sanctumNodes = [];
    const roofNodes = [];

    const plinthBase = markNamedPart(makeMesh('shrine_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4)), matStoneDark));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);
    plinthNodes.push(plinthBase);

    const courtyardSlab = makeMesh('shrine_courtyard_slab', makeRoundedBox(L.plinthW - 0.16 * S, 0.07 * S, L.plinthD - 0.16 * S, 0.03 * S, 2, 2.45), matStone);
    courtyardSlab.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(courtyardSlab);

    const daisUpper = markNamedPart(makeMesh('shrine_dais_upper', bakeConvexEdgeHighlight(makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.06 * S, 2, 2.45, 0.96)), matStone));
    daisUpper.position.set(0, L.plinthH + L.daisH * 0.5 - 0.02 * S, L.daisZ);
    animGroup.add(daisUpper);
    plinthNodes.push(daisUpper);

    const daisCap = makeMesh('shrine_dais_cap', makeRoundedBox(L.daisW + 0.06 * S, 0.06 * S, L.daisD + 0.06 * S, 0.025 * S, 2, 2.5), matStoneDark);
    daisCap.position.set(0, L.daisTopY - 0.015 * S, L.daisZ);
    animGroup.add(daisCap);

    const stairFrontZ = L.daisZ + L.daisD * 0.5;
    for (let st = 0; st < 3; st++) {
        const stepH = (L.daisH * (3 - st)) / 3;
        const stepW = (1.56 + st * 0.12) * S;
        const stepD = 0.24 * S;
        const stepZ = stairFrontZ + (st + 0.5) * 0.22 * S - 0.02 * S;
        const stepMesh = makeMesh(`shrine_step_${st + 1}`, makeRoundedBox(stepW, stepH, stepD, 0.025 * S, 1, 2.5), st === 1 ? matStoneDark : matStone);
        stepMesh.position.set(0, L.plinthH + stepH * 0.5 - 0.02 * S, stepZ);
        animGroup.add(stepMesh);
        plinthNodes.push(stepMesh);
    }
    for (const sgn of [-1, 1]) {
        const curb = makeMesh(`stair_curb_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.18 * S, 0.26 * S, 0.72 * S, 0.03 * S, 2, 2.45), matStoneDark);
        curb.position.set(sgn * 0.94 * S, L.plinthH + 0.11 * S, stairFrontZ + 0.30 * S);
        animGroup.add(curb);
    }

    const colBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rColumn * 2.55, 0.22 * S, L.rColumn * 2.55, 0.035 * S, 2, 2.5, 0.92));
    const colShaftGeo = makeLatheProfile([
        [0, 0], [L.rColumn * 1.12, 0], [L.rColumn * 1.06, 0.10 * S],
        [L.rColumn * 0.96, L.colH * 0.5], [L.rColumn * 0.88, L.colH - 0.16 * S],
        [L.rColumn * 1.18, L.colH - 0.08 * S], [L.rColumn * 1.24, L.colH], [0, L.colH]
    ], 14, null, 38);
    const colCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rColumn * 2.7, 0.16 * S, L.rColumn * 2.7, 0.03 * S, 2, 2.5, 1.08));

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cx = sx * L.colSpanX;
            const cz = L.daisZ + sz * L.colSpanZ;
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cb = makeMesh(`col_base_${tag}`, colBaseGeo, matStoneDark);
            cb.position.set(cx, L.daisTopY + 0.09 * S, cz);
            const cs = markNamedPart(makeMesh(`shrine_col_${tag}`, colShaftGeo, matTimber));
            cs.position.set(cx, L.daisTopY + 0.06 * S, cz);
            const cc = makeMesh(`col_cap_${tag}`, colCapGeo, matStoneDark);
            cc.position.set(cx, L.eaveY - 0.02 * S, cz);
            animGroup.add(cb, cs, cc);
            sanctumNodes.push(cs);
        }
    }
    colBaseGeo.dispose(); colShaftGeo.dispose(); colCapGeo.dispose();

    const beamXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colSpanX * 2 + 0.44 * S, 0.18 * S, 0.20 * S, 0.03 * S, 2, 2.5));
    const beamZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, L.colSpanZ * 2 + 0.36 * S, 0.03 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const bx = makeMesh(`shrine_beam_${sz > 0 ? 'f' : 'b'}`, beamXGeo, matTimber);
        bx.position.set(0, L.eaveY - 0.04 * S, L.daisZ + sz * L.colSpanZ);
        animGroup.add(bx);
        sanctumNodes.push(bx);
    }
    for (const sx of [-1, 1]) {
        const bz = makeMesh(`shrine_beam_${sx > 0 ? 'l' : 'r'}`, beamZGeo, matTimber);
        bz.position.set(sx * L.colSpanX, L.eaveY - 0.12 * S, L.daisZ);
        animGroup.add(bz);
        sanctumNodes.push(bz);
    }
    beamXGeo.dispose(); beamZGeo.dispose();

    const backWallZ = L.daisZ - L.colSpanZ + 0.06 * S;
    const backWall = markNamedPart(makeMesh('shrine_back_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.backWallW, L.backWallH, L.backWallD, 0.05 * S, 2, 2.45, 0.92)), matStone));
    backWall.position.set(0, L.daisTopY + L.backWallH * 0.5 - 0.02 * S, backWallZ);
    animGroup.add(backWall);
    sanctumNodes.push(backWall);

    const wallNiche = makeMesh('shrine_back_niche', makeRecessedPanel(0.96 * S, 1.24 * S, 0.18 * S, 0.09 * S, 0.11 * S, 0.02 * S), matStoneDark);
    wallNiche.position.set(0, L.daisTopY + 0.96 * S, backWallZ + L.backWallD * 0.5 + 0.06 * S);
    animGroup.add(wallNiche);

    mountSurfaceDecal('shrine_niche_sigil', wallNiche, matBackSigil, [0.58 * S, 0.58 * S], {
        face: '+z', shape: 'circle', insideRecess: true, recessDepth: 0.11 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    for (const sgn of [-1, 1]) {
        const buttress = makeMesh(`shrine_buttress_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.24 * S, L.backWallH * 0.78, 0.34 * S, 0.04 * S, 2, 2.45, 0.82), matStoneDark);
        buttress.position.set(sgn * (L.backWallW * 0.34), L.daisTopY + L.backWallH * 0.37, backWallZ - L.backWallD * 0.5 - 0.10 * S);
        animGroup.add(buttress);
    }
    const backPlaque = makeMesh('shrine_back_plaque', makeRoundedBox(0.84 * S, 0.84 * S, 0.10 * S, 0.025 * S, 2, 2.5), matStoneDark);
    backPlaque.position.set(0, L.daisTopY + 1.02 * S, backWallZ - L.backWallD * 0.5 - 0.03 * S);
    animGroup.add(backPlaque);
    mountSurfaceDecal('shrine_rear_medallion', backPlaque, matBackSigil, [0.64 * S, 0.64 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const altarBase = makeMesh('altar_base_step', makeRoundedBox(L.altarW + 0.22 * S, 0.16 * S, L.altarD + 0.22 * S, 0.035 * S, 2, 2.5), matStoneDark);
    altarBase.position.set(0, L.daisTopY + 0.07 * S, L.altarZ);
    const altarShaft = markNamedPart(makeMesh('altar_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(L.altarW * 0.84, L.altarH - 0.26 * S, L.altarD * 0.78, 0.04 * S, 2, 2.45, 0.90)), matStone));
    altarShaft.position.set(0, L.daisTopY + 0.14 * S + (L.altarH - 0.26 * S) * 0.5, L.altarZ);
    const altarSlab = markNamedPart(makeMesh('altar_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.altarW + 0.12 * S, 0.16 * S, L.altarD + 0.12 * S, 0.035 * S, 2, 2.45)), matStoneDark));
    altarSlab.position.set(0, L.daisTopY + L.altarH - 0.08 * S, L.altarZ);
    animGroup.add(altarBase, altarShaft, altarSlab);
    sanctumNodes.push(altarSlab);

    const clothTop = makeMesh('altar_cloth_top', makeRoundedBox(0.56 * S, 0.035 * S, L.altarD + 0.15 * S, 0.012 * S, 1, 2.5), matCloth);
    clothTop.position.set(0, L.daisTopY + L.altarH + 0.008 * S, L.altarZ);
    const clothDropF = makeMesh('altar_cloth_front', makeSubdividedSheet(0.54 * S, 0.42 * S, 0.024 * S, {
        segX: 6, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.86, pleatAmp: 0.012 * S, pleatCount: 2, centered: false
    }), matCloth);
    clothDropF.position.set(0, L.daisTopY + L.altarH - 0.01 * S, L.altarZ + L.altarD * 0.5 + 0.075 * S);
    const clothDropB = makeMesh('altar_cloth_back', makeSubdividedSheet(0.54 * S, 0.36 * S, 0.024 * S, {
        segX: 6, segY: 5, topWidthRatio: 1.0, bottomWidthRatio: 0.88, pleatAmp: 0.01 * S, pleatCount: 2, centered: false
    }), matCloth);
    clothDropB.position.set(0, L.daisTopY + L.altarH - 0.01 * S, L.altarZ - L.altarD * 0.5 - 0.075 * S);
    animGroup.add(clothTop, clothDropF, clothDropB);

    mountSurfaceDecal('altar_front_rune', altarShaft, matRuneMedallion, [0.38 * S, 0.38 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const cradleGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.22 * S, 0.05 * S], [0.10 * S, 0.09 * S],
        [0.14 * S, 0.16 * S], [0.22 * S, 0.22 * S], [0.19 * S, 0.24 * S], [0, 0.14 * S]
    ], 14, null, 36);
    const altarCradle = makeMesh('altar_relic_cradle', cradleGeo, matBrass);
    altarCradle.position.set(0, L.daisTopY + L.altarH + 0.01 * S, L.altarZ);
    animGroup.add(altarCradle);

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.relicY, L.altarZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.04 * S, bobHz: 0.85 }
    });
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rRelic * 1.45], [L.rRelic * 0.92, -L.rRelic * 0.18], [L.rRelic * 0.98, L.rRelic * 0.18], [0, L.rRelic * 1.55]
    ], 6, null, 20)));
    const relicCrystal = markNamedPart(makeMesh('altar_relic_crystal', crystalGeo, matRelic, false));
    relicCrystal.userData.allowFloat = true;
    const ringGeo = new THREE.TorusGeometry(L.rRelic * 1.42, 0.022 * S, 8, 20);
    const relicRingA = makeMesh('altar_relic_ring_a', ringGeo, matBrass, false);
    relicRingA.rotation.set(0.45, 0.2, 0.35);
    relicRingA.userData.allowFloat = true;
    const relicRingB = makeMesh('altar_relic_ring_b', ringGeo, matBrass, false);
    relicRingB.rotation.set(-0.52, -0.35, 0.42);
    relicRingB.userData.allowFloat = true;
    corePivot.add(relicCrystal, relicRingA, relicRingB);
    ringGeo.dispose();

    let roofTopY = L.eaveY + 0.22 * S;
    if (roofStyle === 'flared_canopy' || roofStyle === 'tiered_pagoda') {
        const lowerRoof = markNamedPart(makeMesh('shrine_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        lowerRoof.position.set(0, L.eaveY + 0.04 * S, L.daisZ);
        animGroup.add(lowerRoof);
        roofNodes.push(lowerRoof);

        const gHalfD = L.colSpanZ + 0.06 * S;
        const gablePts = [[-gHalfD, -0.03 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.colSpanX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.03 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const gm = makeMesh(`shrine_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
            gm.position.set(sgn * L.colSpanX, L.eaveY + 0.04 * S, L.daisZ);
            animGroup.add(gm);
        }
        gableGeo.dispose();

        if (roofStyle === 'flared_canopy') {
            const ridge = makeMesh('shrine_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matBrass);
            ridge.position.set(0, L.eaveY + L.pitchH + 0.10 * S, L.daisZ);
            animGroup.add(ridge);
            roofTopY = L.eaveY + L.pitchH + 0.22 * S;
        } else {
            const upperBoxY = L.eaveY + L.pitchH * 0.72;
            const upperStory = makeMesh('shrine_pagoda_lantern', makeRoundedBox(L.daisW * 0.54, 0.68 * S, L.daisD * 0.54, 0.04 * S, 2, 2.5, 0.94), matTimber);
            upperStory.position.set(0, upperBoxY + 0.32 * S, L.daisZ);
            const upperGlow = makeMesh('shrine_pagoda_glow', makeRoundedBox(L.daisW * 0.56, 0.30 * S, L.daisD * 0.56, 0.02 * S, 1, 2.6), matRelic, false);
            upperGlow.position.set(0, upperBoxY + 0.34 * S, L.daisZ);
            const upperRoof = markNamedPart(makeMesh('shrine_pagoda_upper_roof', makeFlaredRoof(L.roofW * 0.64, 0.96 * S, L.roofD * 0.64, 0.12 * S, 0.09 * S, { ridgeAxis: 'x' }), matRoof));
            upperRoof.position.set(0, upperBoxY + 0.62 * S, L.daisZ);
            animGroup.add(upperStory, upperGlow, upperRoof);
            roofNodes.push(upperRoof);
            roofTopY = upperBoxY + 0.62 * S + 0.96 * S + 0.06 * S;
        }

        const finialGeo = makeLatheProfile([
            [0, 0], [0.20 * S, 0], [0.16 * S, 0.08 * S], [0.08 * S, 0.16 * S],
            [0.14 * S, 0.26 * S], [0.05 * S, 0.42 * S], [0.09 * S, 0.52 * S], [0, 0.74 * S]
        ], 12, null, 36);
        const finial = markNamedPart(makeMesh('shrine_roof_finial', finialGeo, matBrass));
        finial.position.set(0, roofTopY - 0.06 * S, L.daisZ);
        animGroup.add(finial);
        roofTopY += 0.68 * S;
    } else {
        const frieze = markNamedPart(makeMesh('shrine_open_frieze', bakeConvexEdgeHighlight(makeRoundedBox(L.daisW + 0.18 * S, 0.26 * S, L.daisD + 0.18 * S, 0.04 * S, 2, 2.5)), matStoneDark));
        frieze.position.set(0, L.eaveY + 0.08 * S, L.daisZ);
        animGroup.add(frieze);
        roofNodes.push(frieze);
        const obeliskGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.14 * S, 0.12 * S], [0.09 * S, 0.48 * S], [0, 0.68 * S]
        ], 4, null, 20);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const acro = makeMesh(`shrine_acroterion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, obeliskGeo, matBrass);
                acro.position.set(sx * L.colSpanX, L.eaveY + 0.18 * S, L.daisZ + sz * L.colSpanZ);
                acro.rotation.y = Math.PI * 0.25;
                animGroup.add(acro);
            }
        }
        obeliskGeo.dispose();
        roofTopY = L.eaveY + 0.24 * S;
    }

    const shrubGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.22, scaleY: 0.78, scaleZ: 1.12 });
    const shrubSpots = [
        [-L.plinthW * 0.39, L.plinthD * 0.34],
        [L.plinthW * 0.39, -L.plinthD * 0.36],
        [-L.plinthW * 0.18, -L.plinthD * 0.41]
    ];
    for (const [idx, [bx, bz]] of shrubSpots.entries()) {
        const sh = makeMesh(`shrine_shrub_${idx + 1}`, shrubGeo, matFoliage);
        sh.position.set(bx, L.plinthH + 0.14 * S, bz);
        sh.rotation.y = rand() * Math.PI * 2;
        animGroup.add(sh);
    }
    shrubGeo.dispose();

    if (hasBraziersAndTree) {
        const brazierX = Math.min(L.plinthW * 0.5 - 0.42 * S, 1.48 * S);
        const brazierZ = Math.min(L.plinthD * 0.5 - 0.42 * S, stairFrontZ + 0.44 * S);
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.20 * S, 0], [0.16 * S, 0.10 * S], [0.11 * S, 0.42 * S],
            [L.rBrazier * 1.05, 0.56 * S], [L.rBrazier * 1.12, 0.68 * S], [L.rBrazier * 0.86, 0.68 * S],
            [L.rBrazier * 0.74, 0.54 * S], [0, 0.52 * S]
        ], 12, null, 34);
        const flameGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 8, amp: 0.16, scaleX: 0.82, scaleY: 1.45, scaleZ: 0.82 });
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const bBase = makeMesh(`brazier_pedestal_${side}`, makeRoundedBox(0.42 * S, 0.14 * S, 0.42 * S, 0.03 * S, 1, 2.5), matStoneDark);
            bBase.position.set(sgn * brazierX, L.plinthH + 0.06 * S, brazierZ);
            const bBowl = markNamedPart(makeMesh(`brazier_bowl_${side}`, bowlGeo, matBrass));
            bBowl.position.set(sgn * brazierX, L.plinthH + 0.10 * S, brazierZ);
            const bFlame = makeMesh(`brazier_flame_${side}`, flameGeo, matFlame, false);
            bFlame.position.set(sgn * brazierX, L.plinthH + 0.80 * S, brazierZ);
            animGroup.add(bBase, bBowl, bFlame);
        }
        bowlGeo.dispose(); flameGeo.dispose();

        const treeX = -(L.plinthW * 0.5 - 0.56 * S);
        const treeZ = -(L.plinthD * 0.5 - 0.58 * S);
        const planter = makeMesh('shrine_tree_planter', makeLatheProfile([
            [0, 0], [0.42 * S, 0], [0.40 * S, 0.18 * S], [0.34 * S, 0.18 * S], [0.32 * S, 0.08 * S], [0, 0.08 * S]
        ], 12, null, 34), matStoneDark);
        planter.position.set(treeX, L.plinthH + 0.01 * S, treeZ);
        animGroup.add(planter);

        const tree = makeBranchingTree('shrine_sacred_tree', matBark, {
            trunkHeight: 1.45 * S, baseRadius: 0.12 * S, rootFlare: 1.55, branchCount: 4, subBranches: 1, lean: 0.14, seed: 17
        });
        tree.group.position.set(treeX, L.plinthH + 0.06 * S, treeZ);
        animGroup.add(tree.group);

        const puffGeo = makeSmoothBlob(0.46 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.15 });
        const puffOffsets = [[0, 1.52 * S, 0, 1.0], [0.34 * S, 1.32 * S, 0.20 * S, 0.78], [-0.28 * S, 1.36 * S, -0.18 * S, 0.82]];
        for (const [pi, [px, py, pz, ps]] of puffOffsets.entries()) {
            const puff = makeMesh(`shrine_tree_canopy_${pi + 1}`, puffGeo, pi === 0 ? matBlossom : matFoliage);
            puff.position.set(treeX + px, L.plinthH + py, treeZ + pz);
            puff.scale.setScalar(ps);
            animGroup.add(puff);
        }
        puffGeo.dispose();

        const lanX = L.plinthW * 0.5 - 0.44 * S;
        const lanZ = L.daisZ + 0.22 * S;
        const lanPost = markNamedPart(makeMesh('votive_lantern_post', makeRoundedBox(0.18 * S, 1.05 * S, 0.18 * S, 0.03 * S, 1, 2.5, 0.88), matStoneDark));
        lanPost.position.set(lanX, L.plinthH + 0.52 * S, lanZ);
        const lanGlow = makeMesh('votive_lantern_core', makeRoundedBox(0.24 * S, 0.28 * S, 0.24 * S, 0.03 * S, 1, 2.5), matFlame, false);
        lanGlow.position.set(lanX, L.plinthH + 1.16 * S, lanZ);
        const lanCap = makeMesh('votive_lantern_cap', makeFlaredRoof(0.56 * S, 0.24 * S, 0.56 * S, 0.05 * S, 0.03 * S, { ridgeAxis: 'x' }), matStone);
        lanCap.position.set(lanX, L.plinthH + 1.28 * S, lanZ);
        animGroup.add(lanPost, lanGlow, lanCap);

        const rackX = L.plinthW * 0.5 - 0.46 * S;
        const rackZ = L.daisZ - 0.92 * S;
        makeStrutBetween('bell_post_a', [rackX, L.plinthH, rackZ - 0.24 * S], [rackX, L.plinthH + 0.96 * S, rackZ - 0.24 * S], 0.035 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('bell_post_b', [rackX, L.plinthH, rackZ + 0.24 * S], [rackX, L.plinthH + 0.96 * S, rackZ + 0.24 * S], 0.035 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('bell_crossbar', [rackX, L.plinthH + 0.88 * S, rackZ - 0.30 * S], [rackX, L.plinthH + 0.88 * S, rackZ + 0.30 * S], 0.032 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('bell_chain', [rackX, L.plinthH + 0.88 * S, rackZ], [rackX, L.plinthH + 0.66 * S, rackZ], 0.014 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        const bellGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.12 * S, 0.08 * S], [0.09 * S, 0.22 * S], [0.04 * S, 0.26 * S], [0, 0.28 * S]
        ], 10, null, 32);
        const bell = makeMesh('shrine_ritual_bell', bellGeo, matBrass);
        bell.position.set(rackX, L.plinthH + 0.42 * S, rackZ);
        animGroup.add(bell);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 - 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofTopY, L.daisZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, L.daisTopY + L.altarH + 0.03 * S, L.altarZ], [0, 0, 0], { accepts: ['pickup', 'tome', 'prop_small'] });

    addAutoCollider(plinthNodes, { name: 'col_shrine_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(sanctumNodes, { name: 'col_shrine_sanctum', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (roofNodes.length > 0) {
        addAutoCollider(roofNodes, { name: 'col_shrine_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}