// Asset: sunken_pyramid_prism | Pack: underwater | OpenPoly3D V1.0 Recipe
// Stepped sunken underwater pyramid shrine with glowing faceted crystal prism core, bronze resonator pylons, and coral reef diorama.

export const meta = {
    id: 'sunken_pyramid_prism',
    name: 'Sunken Pyramid Prism',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['underwater', 'pyramid', 'prism', 'ruins', 'temple', 'coral', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_teal', options: ['abyssal_teal', 'sunlit_coral', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tierCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        prismHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasReefAndBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Teal Shrine',
            values: { colorway: 'abyssal_teal', accentColor: '', tierCount: 4, prismHeightRatio: 1.0, hasReefAndBraziers: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Sunlit Relic',
            values: { colorway: 'sunlit_coral', accentColor: '', tierCount: 3, prismHeightRatio: 0.85, hasReefAndBraziers: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Obsidian Ziggurat',
            values: { colorway: 'obsidian_gold', accentColor: '', tierCount: 5, prismHeightRatio: 1.2, hasReefAndBraziers: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Bioluminescent Night Prism',
            values: { colorway: 'abyssal_teal', accentColor: '#00E5FF', tierCount: 4, prismHeightRatio: 1.05, hasReefAndBraziers: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare 5-Tier Monolith',
            values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', tierCount: 5, prismHeightRatio: 0.9, hasReefAndBraziers: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['sunken_coral_archway', 'abyssal_glow_angler', 'atlantean_trident_relic', 'deep_sea_rune_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeFaceted,
        makeSmoothBlob, makeImplicitBlob, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_teal', 'sunlit_coral', 'obsidian_gold'], 'abyssal_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tierCount = clampInt(options.tierCount, 3, 5, 4);
    const prismHeightRatio = clamp(options.prismHeightRatio, 0.85, 1.2, 1.0);
    const hasReefAndBraziers = options.hasReefAndBraziers !== undefined ? Boolean(options.hasReefAndBraziers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tierCount, prismHeightRatio, hasReefAndBraziers, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: 'nature_structure',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_teal: {
            sand: '#C9B38C', stone: '#5F7478', stoneDark: '#3A4A4F', bronze: '#C49A52',
            coral: '#E86A62', kelp: '#2D6B5E', glass: '#7CE8FF', glow: '#00E5FF'
        },
        sunlit_coral: {
            sand: '#DFC697', stone: '#9B9482', stoneDark: '#676257', bronze: '#D4A24C',
            coral: '#FF758F', kelp: '#3B8C5A', glass: '#99F2F8', glow: '#3DF5D4'
        },
        obsidian_gold: {
            sand: '#8B867A', stone: '#363D4A', stoneDark: '#232832', bronze: '#D8A84E',
            coral: '#D65A74', kelp: '#295958', glass: '#FFD27A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.72 * S;
    const totalTierH = tierH * tierCount;
    const tier1W = 4.65 * S;
    const tierStepW = 0.74 * S;
    const topTierW = tier1W - tierStepW * (tierCount - 1);
    const plinthH = 0.34 * S;
    const terraceH = 0.22 * S;
    const apexBaseY = plinthH + terraceH + totalTierH - 0.04 * S;
    const altarH = 0.38 * S;
    const rPrism = 0.56 * S;
    const prismAspectY = 1.52 * prismHeightRatio;
    const prismH = rPrism * 2 * prismAspectY;
    const prismCenterY = apexBaseY + altarH + prismH * 0.5 + 0.34 * S;

    const L = strictLayout({
        S, tierCount, hasReefAndBraziers,
        plinthW: 6.4 * S, plinthH, plinthD: 6.4 * S,
        terraceW: 5.35 * S, terraceH,
        tier1W, tierH, tierStepW, totalTierH, topTierW,
        stairW: 1.48 * S, stairFrontZ: tier1W * 0.5 + 0.74 * S,
        apexBaseY, altarW: Math.max(1.55 * S, topTierW * 0.78), altarH,
        rPrism, prismAspectY, prismH, prismCenterY,
        rPylon: 0.14 * S, rBrazier: 0.26 * S
    });

    const matSand = makeMat('mat_py_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.02, aoMode: 'warm', aoBottom: 0.56
    });
    const matStone = makeMat('mat_py_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneDark = makeMat('mat_py_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.88, metalness: 0.04
    });
    const matBronze = makeMat('mat_py_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCoral = makeMat('mat_py_coral', 'organic_skin', {
        color: pal.coral, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matKelp = makeMat('mat_py_kelp', 'cloth_accent', {
        color: pal.kelp, roughness: 0.72, metalness: 0.02
    });
    const matPrismGlass = makeMat('mat_py_prism_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.42 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    const matCore = makeMat('mat_py_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_py_sand) matByName.mat_py_sand.color.set(p.sand);
        if (matByName.mat_py_stone) matByName.mat_py_stone.color.set(p.stone);
        if (matByName.mat_py_stone_dark) matByName.mat_py_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_py_bronze) matByName.mat_py_bronze.color.set(p.bronze);
        if (matByName.mat_py_coral) matByName.mat_py_coral.color.set(p.coral);
        if (matByName.mat_py_kelp) matByName.mat_py_kelp.color.set(p.kelp);
        if (matByName.mat_py_prism_glass) {
            matByName.mat_py_prism_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_py_prism_glass, g, 0.12);
            setNightEmissive(matByName.mat_py_prism_glass, g, 0.42);
        }
        if (matByName.mat_py_core) {
            matByName.mat_py_core.color.set(g);
            setDayEmissive(matByName.mat_py_core, g, 0.38);
            setNightEmissive(matByName.mat_py_core, g, 1.55);
        }
    });

    // 1. Seabed plinth & foundation terrace
    const plinth = markNamedPart(makeMesh('pyramid_seabed_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.35, 0.94), matSand));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const terrace = markNamedPart(makeMesh('pyramid_stone_terrace', makeRoundedBox(L.terraceW, L.terraceH, L.terraceW, 0.08 * S, 2, 2.5, 0.96), matStoneDark));
    terrace.position.set(0, L.plinthH + L.terraceH * 0.5 - 0.02 * S, 0);
    animGroup.add(terrace);

    // 2. Stepped tapered pyramid tiers & recessed bronze collars
    const tierBaseY = L.plinthH + L.terraceH - 0.04 * S;
    for (let i = 0; i < L.tierCount; i++) {
        const w = L.tier1W - i * L.tierStepW;
        const y0 = tierBaseY + i * L.tierH;
        const tierMesh = markNamedPart(makeMesh(
            `pyramid_tier_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(w, L.tierH + 0.03 * S, w, 0.07 * S, 2, 2.45, 0.91)),
            i % 2 === 0 ? matStone : matStoneDark
        ));
        tierMesh.position.set(0, y0 + L.tierH * 0.5, 0);
        animGroup.add(tierMesh);

        const collarW = w * 0.91 + 0.10 * S;
        const collar = makeMesh(
            `pyramid_collar_${i + 1}`,
            makeRoundedBox(collarW, 0.11 * S, collarW, 0.03 * S, 1, 2.55),
            matBronze
        );
        collar.position.set(0, y0 + L.tierH - 0.03 * S, 0);
        animGroup.add(collar);
    }

    // 3. Corner buttress quoins on base tier
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.tierH * 1.18, 0.56 * S, 0.06 * S, 2, 2.5, 0.86));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`pyramid_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matStoneDark);
            b.position.set(sx * (L.tier1W * 0.46), tierBaseY + L.tierH * 0.55, sz * (L.tier1W * 0.46));
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    // 4. Grand front staircase (+Z) & recessed sanctuary portal
    const stairStepCount = 4;
    const stairBaseZ = L.tier1W * 0.5 - 0.06 * S;
    for (let si = 0; si < stairStepCount; si++) {
        const frac = si / stairStepCount;
        const stepH = 0.18 * S;
        const stepD = 0.24 * S;
        const tread = makeMesh(
            `pyramid_stair_step_${si + 1}`,
            makeRoundedBox(L.stairW - 0.04 * S, stepH, stepD, 0.025 * S, 1, 2.5),
            matStone
        );
        tread.position.set(0, L.plinthH + stepH * 0.5 + si * (stepH - 0.015 * S), L.stairFrontZ - si * (stepD - 0.02 * S) - stepD * 0.5);
        animGroup.add(tread);
        if (si === stairStepCount - 1) {
            const landing = makeMesh('pyramid_stair_landing', makeRoundedBox(L.stairW, stepH, 0.36 * S, 0.025 * S, 1, 2.5), matStoneDark);
            landing.position.set(0, L.plinthH + stepH * 0.5 + frac * stairStepCount * (stepH - 0.015 * S), stairBaseZ + 0.04 * S);
            animGroup.add(landing);
        }
    }
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.78 * S, 0.96 * S, 0.04 * S, 2, 2.5, 0.88));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`pyramid_stair_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matStoneDark);
        cheek.position.set(sx * (L.stairW * 0.5 + 0.12 * S), L.plinthH + 0.36 * S, stairBaseZ + 0.38 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const portalRecess = markNamedPart(makeMesh(
        'pyramid_front_portal',
        makeRecessedPanel(1.24 * S, 1.18 * S, 0.28 * S, 0.14 * S, 0.18 * S, 0.025 * S, { face: '+z' }),
        matBronze
    ));
    portalRecess.position.set(0, tierBaseY + 0.96 * S, L.tier1W * 0.5 * 0.94 + 0.09 * S);
    animGroup.add(portalRecess);

    const portalLintel = markNamedPart(makeMesh(
        'pyramid_portal_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 0.38 * S, 0.34 * S, 0.04 * S, 2, 2.5)),
        matStone
    ));
    portalLintel.position.set(0, tierBaseY + 1.66 * S, L.tier1W * 0.5 * 0.91 + 0.08 * S);
    animGroup.add(portalLintel);

    const matGlyphFront = makeCanvasDecal('mat_py_glyph_front', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.stoneDark, primaryColor: pal.bronze, accentColor: glowHex });
    }, {
        width: 512, height: 256, roughness: 0.36, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('pyramid_front_glyph_decal', portalLintel, matGlyphFront, [1.18 * S, 0.28 * S], {
        face: '+z', surfaceOffset: 0.012 * S, parent: animGroup
    });

    // 5. Back-3/4 recessed Atlantean niche & side aqueduct spouts (360-degree storytelling)
    const backNiche = markNamedPart(makeMesh(
        'pyramid_back_niche',
        makeRecessedPanel(1.36 * S, 0.98 * S, 0.26 * S, 0.14 * S, 0.14 * S, 0.025 * S, { face: '-z' }),
        matBronze
    ));
    backNiche.position.set(0, tierBaseY + 0.72 * S, -(L.tier1W * 0.5 * 0.95 + 0.08 * S));
    animGroup.add(backNiche);

    const matGlyphBack = makeCanvasDecal('mat_py_glyph_back', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', { bgColor: pal.stoneDark, primaryColor: pal.bronze, accentColor: glowHex });
    }, {
        width: 512, height: 512, roughness: 0.40, metalness: 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    mountSurfaceDecal('pyramid_back_glyph_decal', backNiche, matGlyphBack, [0.88 * S, 0.62 * S], {
        face: '-z', insideRecess: true, recessDepth: 0.14 * S, surfaceOffset: 0.008 * S, parent: animGroup
    });

    const spoutGeo = makeRoundedBox(0.46 * S, 0.32 * S, 0.42 * S, 0.05 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const spout = makeMesh(`pyramid_side_spout_${sx > 0 ? 'l' : 'r'}`, spoutGeo, matBronze);
        spout.position.set(sx * (L.tier1W * 0.5 * 0.94 + 0.10 * S), tierBaseY + 0.58 * S, 0);
        animGroup.add(spout);
    }
    spoutGeo.dispose();

    // 6. Apex altar pedestal & 4 bronze resonator pylons framing the prism
    const altarBase = markNamedPart(makeMesh('pyramid_apex_altar', makeRoundedBox(L.altarW, L.altarH, L.altarW, 0.06 * S, 2, 2.5, 0.88), matStoneDark));
    altarBase.position.set(0, L.apexBaseY + L.altarH * 0.5, 0);
    animGroup.add(altarBase);

    const altarCap = makeMesh('pyramid_altar_plate', makeRoundedBox(L.altarW * 0.72, 0.10 * S, L.altarW * 0.72, 0.025 * S, 1, 2.5), matBronze);
    altarCap.position.set(0, L.apexBaseY + L.altarH + 0.03 * S, 0);
    animGroup.add(altarCap);

    const pylonH = L.prismH * 0.82;
    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPylon * 1.9, pylonH, L.rPylon * 1.9, 0.03 * S, 2, 2.55, 0.55));
    const pylonDist = L.altarW * 0.40;
    const pylonTopY = L.apexBaseY + L.altarH + pylonH * 0.76;
    for (const [pi, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, -1, -1], [4, 1, -1]]) {
        const px = sx * pylonDist;
        const pz = sz * pylonDist;
        const pylon = markNamedPart(makeMesh(`pyramid_resonator_pylon_${pi}`, pylonGeo, matBronze));
        pylon.position.set(px, L.apexBaseY + L.altarH + pylonH * 0.42, pz);
        pylon.rotation.set(sz * 0.22, 0, -sx * 0.22);
        animGroup.add(pylon);

        makeStrutBetween(
            `pyramid_pylon_strut_${pi}`,
            [px * 0.65, L.apexBaseY + L.altarH * 0.85, pz * 0.65],
            [px * 1.06, pylonTopY * 0.94, pz * 1.06],
            0.038 * S, matStoneDark, { parent: animGroup, embed: 0.04 * S }
        );
    }
    pylonGeo.dispose();

    // 7. Zeroed energy core pivot (`core_pivot`) with hovering faceted crystal prism
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.prismCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.55 }
    });

    const outerPrismGeo = new THREE.OctahedronGeometry(L.rPrism, 0);
    outerPrismGeo.scale(1, L.prismAspectY, 1);
    const outerPrismFaceted = bakeConvexEdgeHighlight(makeFaceted(outerPrismGeo));
    const outerPrism = markNamedPart(makeMesh('pyramid_prism_shell', outerPrismFaceted, matPrismGlass, false));
    outerPrism.userData.allowFloat = true;
    corePivot.add(outerPrism);

    const innerPrismGeo = new THREE.OctahedronGeometry(L.rPrism * 0.54, 0);
    innerPrismGeo.scale(1, L.prismAspectY * 0.92, 1);
    const innerPrism = markNamedPart(makeMesh('pyramid_prism_core', makeFaceted(innerPrismGeo), matCore, false));
    innerPrism.userData.allowFloat = true;
    corePivot.add(innerPrism);

    const ringGeo = new THREE.TorusGeometry(L.rPrism * 1.18, 0.045 * S, 8, 24);
    ringGeo.rotateX(Math.PI * 0.5);
    const meridianRing = markNamedPart(makeMesh('pyramid_prism_meridian', ringGeo, matBronze, false));
    meridianRing.rotation.z = 0.24;
    meridianRing.userData.allowFloat = true;
    corePivot.add(meridianRing);
    ringGeo.dispose();

    // 8. Optional underwater coral reef, hero asymmetric broken obelisk & seabed braziers
    if (L.hasReefAndBraziers) {
        // Asymmetric sunken broken obelisk leaning on left-rear flank
        const obeliskShaft = markNamedPart(makeMesh('sunken_obelisk_shaft', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 1.95 * S, 0.56 * S, 0.05 * S, 2, 2.5, 0.72)), matStone));
        obeliskShaft.position.set(L.tier1W * 0.5 + 0.16 * S, L.plinthH + 0.88 * S, -L.tier1W * 0.34);
        obeliskShaft.rotation.set(0.14, 0.22, -0.20);
        animGroup.add(obeliskShaft);

        const obeliskCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.32 * S, 0.44 * S, 4)));
        obeliskCapGeo.rotateY(Math.PI * 0.25);
        const obeliskCap = makeMesh('sunken_obelisk_cap', obeliskCapGeo, matBronze);
        obeliskCap.position.set(L.tier1W * 0.5 + 0.36 * S, L.plinthH + 1.96 * S, -L.tier1W * 0.34 + 0.14 * S);
        obeliskCap.rotation.set(0.14, 0.22, -0.20);
        animGroup.add(obeliskCap);
        obeliskCapGeo.dispose();

        // Porous branching staghorn coral via makeImplicitBlob on right-front corner
        const coralGeo = makeImplicitBlob([
            { op: 'add', a: [0, 0, 0], b: [0, 0.52 * S, 0], r: [0.22 * S, 0.14 * S] },
            { op: 'add', a: [0, 0.26 * S, 0], b: [-0.34 * S, 0.72 * S, 0.16 * S], r: [0.13 * S, 0.08 * S] },
            { op: 'add', a: [0, 0.32 * S, 0], b: [0.28 * S, 0.80 * S, -0.14 * S], r: [0.12 * S, 0.07 * S] },
            { op: 'add', a: [0, 0.18 * S, 0], b: [0.12 * S, 0.56 * S, 0.32 * S], r: [0.11 * S, 0.07 * S] },
            { op: 'sub', pos: [0.06 * S, 0.34 * S, 0.14 * S], r: 0.09 * S }
        ], { resolution: 18, blend: 0.10 * S, noiseAmp: 0.022 * S, seed: 42 });
        const heroCoral = markNamedPart(makeMesh('sunken_staghorn_coral', coralGeo, matCoral));
        heroCoral.position.set(-(L.tier1W * 0.5 + 0.22 * S), L.plinthH - 0.03 * S, L.tier1W * 0.32);
        animGroup.add(heroCoral);

        // Plump brain-coral clusters around flanks
        const brainGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.74, scaleZ: 1.12, seed: 19 });
        for (const [ci, cx, cz, sc] of [
            [1, -(L.tier1W * 0.5 + 0.14 * S), -L.tier1W * 0.24, 1.0],
            [2, L.tier1W * 0.5 + 0.12 * S, L.tier1W * 0.28, 0.88],
            [3, -0.95 * S, -(L.tier1W * 0.5 + 0.18 * S), 0.92]
        ]) {
            const brain = makeMesh(`sunken_brain_coral_${ci}`, brainGeo, matCoral);
            brain.scale.setScalar(sc);
            brain.position.set(cx, L.plinthH + 0.14 * S * sc, cz);
            brain.rotation.y = (rand() - 0.5) * 1.4;
            animGroup.add(brain);
        }
        brainGeo.dispose();

        // Vinyl kelp ribbons swaying from seabed
        for (const [ki, kx, kz, kh, ry] of [
            [1, L.tier1W * 0.5 + 0.36 * S, L.tier1W * 0.10, 1.25 * S, 0.4],
            [2, L.tier1W * 0.5 + 0.48 * S, L.tier1W * 0.02, 0.92 * S, 1.6],
            [3, -(L.tier1W * 0.5 + 0.34 * S), -L.tier1W * 0.06, 1.12 * S, -0.8],
            [4, 0.88 * S, -(L.tier1W * 0.5 + 0.26 * S), 1.04 * S, 2.3]
        ]) {
            const kelpPts = [
                [0, -0.04 * S, 0],
                [0.08 * S, kh * 0.35, 0.05 * S],
                [-0.07 * S, kh * 0.70, -0.04 * S],
                [0.05 * S, kh, 0.06 * S]
            ];
            const kelpGeo = makeTaperedTube(kelpPts, [0.065 * S, 0.055 * S, 0.038 * S, 0.012 * S], 10, 6, { profile: 'ribbon', aspect: 2.2 });
            const kelp = makeMesh(`sunken_kelp_blade_${ki}`, kelpGeo, matKelp);
            kelp.position.set(kx, L.plinthH, kz);
            kelp.rotation.y = ry;
            animGroup.add(kelp);
        }

        // 4 corner bronze lantern braziers clamped cleanly onto seabed plinth
        const brazierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBrazier * 1.85, 0.62 * S, L.rBrazier * 1.85, 0.04 * S, 2, 2.5, 0.82));
        const orbGeo = new THREE.SphereGeometry(L.rBrazier * 0.62, 10, 8);
        for (const [bi, rx, rz] of [[1, -0.84, 0.84], [2, 0.84, 0.84], [3, -0.84, -0.84], [4, 0.84, -0.84]]) {
            const ped = makeMesh(`sunken_brazier_pedestal_${bi}`, brazierGeo, matBronze);
            placeOnPlinth(ped, plinth, { xRatio: rx, zRatio: rz, margin: 0.22 * S, embed: 0.03 * S });
            animGroup.add(ped);
            const orb = makeMesh(`sunken_brazier_orb_${bi}`, orbGeo, matCore, false);
            orb.position.set(ped.position.x, ped.position.y + 0.42 * S, ped.position.z);
            animGroup.add(orb);
        }
        brazierGeo.dispose();
        orbGeo.dispose();
    }

    // 9. Standard sockets & analytical colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.stairFrontZ + 0.35 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', corePivot, [0, L.prismH * 0.5 + 0.25 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(plinth, { name: 'col_pyramid_seabed', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_pyramid_tiers', type: 'box', parentNode: animGroup,
        center: [0, tierBaseY + L.totalTierH * 0.5, 0],
        halfExtents: [L.tier1W * 0.44, L.totalTierH * 0.5, L.tier1W * 0.44],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_prism_core', type: 'sphere', parentNode: corePivot,
        center: [0, 0, 0], radius: L.rPrism * 1.15, layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}