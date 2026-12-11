// Asset: sizzling_grilled_steak | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'sizzling_grilled_steak',
    name: 'Sizzling Grilled Steak',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.28,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['steak', 'meat', 'grill', 'food', 'culinary', 'skillet', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        doneness: { type: 'select', group: 'style', default: 'medium_rare', options: ['rare', 'medium_rare', 'well_done'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        steakThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.32, step: 0.06 },
        plateStyle: { type: 'select', group: 'structure', default: 'iron_skillet', options: ['iron_skillet', 'oak_board'] },
        hasGarnishSides: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sizzling Skillet Steak',
            values: { doneness: 'medium_rare', accentColor: '', steakThickness: 1.0, plateStyle: 'iron_skillet', hasGarnishSides: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bistro Board Cut',
            values: { doneness: 'rare', accentColor: '', steakThickness: 0.78, plateStyle: 'oak_board', hasGarnishSides: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Steakhouse Feast',
            values: { doneness: 'medium_rare', accentColor: '', steakThickness: 1.32, plateStyle: 'iron_skillet', hasGarnishSides: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Ember-Seared Night Cut',
            values: { doneness: 'well_done', accentColor: '#FF9E2C', steakThickness: 1.06, plateStyle: 'iron_skillet', hasGarnishSides: true, nightMode: true, scale: 1.02 }
        },
        alt_silhouette: {
            label: 'Artisan Carving Board',
            values: { doneness: 'rare', accentColor: '#6CC24A', steakThickness: 1.12, plateStyle: 'oak_board', hasGarnishSides: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'grilled_bbq_skewers',
        'crispy_french_fries_basket',
        'artisan_burger_platter',
        'craft_mug_root_beer'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const doneness = pick(options.doneness, ['rare', 'medium_rare', 'well_done'], 'medium_rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const steakThickness = clamp(options.steakThickness, 0.78, 1.32, 1.0);
    const plateStyle = pick(options.plateStyle, ['iron_skillet', 'oak_board'], 'iron_skillet');
    const hasGarnishSides = options.hasGarnishSides !== undefined ? Boolean(options.hasGarnishSides) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ doneness, accentColor, steakThickness, plateStyle, hasGarnishSides, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        rare: { crust: '#8A3D28', glaze: '#A83226', fat: '#F2D7AE', butter: '#FFE58A', sizzle: '#FF9E2C' },
        medium_rare: { crust: '#6E321D', glaze: '#8B3820', fat: '#E8C591', butter: '#FFD966', sizzle: '#FF9E2C' },
        well_done: { crust: '#4B2316', glaze: '#662918', fat: '#D1A670', butter: '#F5C451', sizzle: '#FF7B24' }
    };
    const pal = PALETTES[doneness] || PALETTES.medium_rare;
    const sizzleHex = resolveHex(accentColor, pal.sizzle);

    const isSkillet = plateStyle === 'iron_skillet';
    const L = strictLayout({
        S,
        isSkillet,
        hasGarnishSides,
        trivetH: 0.020 * S,
        boardW: 0.44 * S,
        boardD: 0.31 * S,
        boardH: 0.028 * S,
        rPanX: 0.215 * S,
        rPanZ: 0.158 * S,
        panWallH: 0.036 * S,
        platterTopY: isSkillet ? 0.030 * S : 0.028 * S,
        steakH: 0.044 * steakThickness * S,
        steakCenterX: -0.024 * S,
        steakCenterZ: 0.008 * S,
        rButter: 0.029 * S,
        rRamekin: 0.036 * S,
        rTomato: 0.017 * S
    });

    const matOak = makeMat('mat_steak_oak', 'wood_natural', {
        color: '#8E5E36', roughness: 0.78, metalness: 0.02, microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matOakDark = makeMat('mat_steak_oak_dark', 'wood_natural', {
        color: '#633E20', roughness: 0.82, metalness: 0.02, microKind: 'wood'
    });
    const matIron = makeMat('mat_skillet_iron', 'metal_hardware', {
        color: '#2E333B', roughness: 0.70, metalness: 0.42, hdrMetalness: 0.56, microKind: 'stone'
    });
    const matBrass = makeMat('mat_platter_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSteakCrust = makeMat('mat_steak_crust', 'organic_skin', {
        color: pal.crust, roughness: 0.64, metalness: 0.02, aoMode: 'warm', microKind: 'hide_wrinkle'
    });
    const matSteakGlaze = makeMat('mat_steak_glaze', 'primary_surface', {
        color: pal.glaze, roughness: 0.16, metalness: 0.05, clearcoat: 0.62, clearcoatRoughness: 0.14
    });
    const matGrillChar = makeMat('mat_grill_char', 'secondary_trim', {
        color: '#23130D', roughness: 0.88, metalness: 0.0
    });
    const matFatCap = makeMat('mat_fat_marbling', 'organic_skin', {
        color: pal.fat, roughness: 0.34, metalness: 0.02, aoMode: 'warm'
    });
    const matBone = makeMat('mat_steak_bone', 'stone_mineral', {
        color: '#EFE5D2', roughness: 0.56, metalness: 0.02, microKind: 'horn_bone'
    });
    const matButter = makeMat('mat_herb_butter', 'organic_skin', {
        color: pal.butter, roughness: 0.18, metalness: 0.02, aoMode: 'warm'
    });
    const matHerb = makeMat('mat_rosemary_herb', 'cloth_accent', {
        color: '#3B8C4A', roughness: 0.68, metalness: 0.0
    });
    const matTomato = makeMat('mat_roasted_tomato', 'primary_surface', {
        color: '#D93829', roughness: 0.14, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.12
    });
    const matGarlic = makeMat('mat_roasted_garlic', 'organic_skin', {
        color: '#EAD8B4', roughness: 0.58, metalness: 0.02, aoMode: 'warm'
    });
    const matCeramic = makeMat('mat_ramekin_ceramic', 'secondary_trim', {
        color: '#F5EFE4', roughness: 0.24, metalness: 0.04
    });
    const matSizzle = makeMat('mat_sizzle_core', 'emissive_core', {
        color: sizzleHex, roughness: 0.18, metalness: 0.04,
        emissive: sizzleHex, emissiveIntensity: nightMode ? 1.25 : 0.08,
        dayEmissive: sizzleHex, dayEmissiveIntensity: 0.08,
        nightEmissive: sizzleHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_steak_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2314';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F5DCA0';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRIME', w * 0.5, h * 0.42, w - 44);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('GRILL CUT', w * 0.5, h * 0.74, w - 44);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.doneness] || PALETTES.medium_rare;
        const glow = rHex(applied.accentColor, p.sizzle);
        if (matByName.mat_steak_crust) matByName.mat_steak_crust.color.set(p.crust);
        if (matByName.mat_steak_glaze) matByName.mat_steak_glaze.color.set(p.glaze);
        if (matByName.mat_fat_marbling) matByName.mat_fat_marbling.color.set(p.fat);
        if (matByName.mat_herb_butter) matByName.mat_herb_butter.color.set(p.butter);
        if (matByName.mat_sizzle_core) {
            matByName.mat_sizzle_core.color.set(glow);
            setDayEmissive(matByName.mat_sizzle_core, glow, 0.08);
            setNightEmissive(matByName.mat_sizzle_core, glow, 1.25);
        }
    });

    // 1. Primary Platter: Cast-Iron Sizzle Skillet OR Artisan Oak Carving Board
    let plaqueHost = null;
    if (L.isSkillet) {
        const trivetPts = [];
        for (let i = 0; i < 20; i++) {
            const a = (i / 20) * Math.PI * 2;
            trivetPts.push([Math.cos(a) * (L.rPanX + 0.022 * S), Math.sin(a) * (L.rPanZ + 0.022 * S)]);
        }
        const trivetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trivetPts, L.trivetH, 0.005 * S, {
            axis: 'y', bevelSegments: 2, smoothBevel: true
        }));
        const trivetMesh = markNamedPart(makeMesh('platter_oak_trivet', trivetGeo, matOak));
        trivetMesh.position.y = L.trivetH * 0.5;
        animGroup.add(trivetMesh);
        trivetGeo.dispose();

        const panGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.84, 0],
            [0.94, 0.014 * S],
            [1.00, L.panWallH],
            [0.92, L.panWallH],
            [0.86, 0.014 * S],
            [0, 0.014 * S]
        ], 26, [L.rPanX, 1.0, L.rPanZ]));
        const panMesh = markNamedPart(makeMesh('platter_iron_skillet', panGeo, matIron));
        panMesh.position.y = L.trivetH - 0.004 * S;
        animGroup.add(panMesh);
        panGeo.dispose();

        for (const [si, sgn] of [-1, 1].entries()) {
            const tag = sgn < 0 ? 'r' : 'l';
            const handlePts = [
                [sgn * (L.rPanX - 0.012 * S), L.trivetH + L.panWallH * 0.72, -0.040 * S],
                [sgn * (L.rPanX + 0.026 * S), L.trivetH + L.panWallH * 0.88, -0.032 * S],
                [sgn * (L.rPanX + 0.032 * S), L.trivetH + L.panWallH * 0.92, 0],
                [sgn * (L.rPanX + 0.026 * S), L.trivetH + L.panWallH * 0.88, 0.032 * S],
                [sgn * (L.rPanX - 0.012 * S), L.trivetH + L.panWallH * 0.72, 0.040 * S]
            ];
            const hGeo = makeTaperedTube(handlePts, 0.009 * S, 12, 8, { profile: 'round' });
            animGroup.add(markNamedPart(makeMesh(`skillet_handle_${tag}`, hGeo, matIron)));
            hGeo.dispose();

            const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
            for (const [ri, rz] of [-0.034, 0.034].entries()) {
                const riv = makeMesh(`skillet_rivet_${tag}_${ri + 1}`, rivetGeo, matBrass);
                riv.position.set(sgn * (L.rPanX + 0.004 * S), L.trivetH + L.panWallH * 0.76, rz * S);
                animGroup.add(riv);
            }
            rivetGeo.dispose();
            void si;
        }

        const jusGeo = makeLatheProfile([
            [0, 0], [0.76, 0], [0.78, 0.005 * S], [0, 0.005 * S]
        ], 20, [L.rPanX, 1.0, L.rPanZ]);
        const jusMesh = makeMesh('skillet_sizzle_jus', jusGeo, matSteakGlaze, false);
        jusMesh.position.y = L.platterTopY - 0.002 * S;
        animGroup.add(jusMesh);
        jusGeo.dispose();

        const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.012 * S, 0.038 * S, 0.003 * S, 2, 2.4));
        plaqueHost = markNamedPart(makeMesh('platter_front_plaque', tabGeo, matBrass));
        plaqueHost.position.set(0, L.trivetH * 0.62, L.rPanZ + 0.024 * S);
        animGroup.add(plaqueHost);
        tabGeo.dispose();
    } else {
        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.012 * S, 2, 2.35));
        const boardMesh = markNamedPart(makeMesh('platter_oak_board', boardGeo, matOak));
        boardMesh.position.y = L.boardH * 0.5;
        animGroup.add(boardMesh);
        boardGeo.dispose();

        const rimW = L.boardW - 0.026 * S;
        const rimD = L.boardD - 0.026 * S;
        const trimPts = [
            [-rimW * 0.5, -rimD * 0.5],
            [rimW * 0.5, -rimD * 0.5],
            [rimW * 0.5, rimD * 0.5],
            [-rimW * 0.5, rimD * 0.5],
            [-rimW * 0.5, -rimD * 0.5]
        ];
        const grooveGeo = makeTaperedTube(
            trimPts.map(([x, z]) => [x, L.boardH - 0.001 * S, z]),
            0.004 * S, 20, 6, { profile: 'round' }
        );
        animGroup.add(makeMesh('board_juice_border', grooveGeo, matOakDark));
        grooveGeo.dispose();

        const handlePts = [
            [0.0, -0.044 * S], [0.068 * S, -0.034 * S], [0.082 * S, 0],
            [0.068 * S, 0.034 * S], [0.0, 0.044 * S]
        ];
        const bHandleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(handlePts, L.boardH * 0.78, 0.005 * S, {
            axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2, smoothBevel: true
        }));
        const bHandle = markNamedPart(makeMesh('board_side_handle', bHandleGeo, matOak));
        bHandle.position.set(L.boardW * 0.5 - 0.012 * S, L.boardH * 0.5, 0);
        animGroup.add(bHandle);
        bHandleGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.004 * S, 8, 16);
        const ringMesh = makeMesh('board_brass_ring', ringGeo, matBrass);
        ringMesh.rotation.x = Math.PI * 0.5;
        ringMesh.position.set(L.boardW * 0.5 + 0.056 * S, L.boardH * 0.52, 0);
        animGroup.add(ringMesh);
        ringGeo.dispose();

        const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.008 * S, 0.036 * S, 0.002 * S, 2, 2.4));
        plaqueHost = markNamedPart(makeMesh('platter_front_plaque', tabGeo, matBrass));
        plaqueHost.position.set(L.boardW * 0.28, L.boardH + 0.001 * S, L.boardD * 0.36);
        animGroup.add(plaqueHost);
        tabGeo.dispose();
    }

    if (plaqueHost) {
        mountSurfaceDecal('steak_plaque_decal', plaqueHost, matPlaqueDecal, [0.076 * S, 0.030 * S], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 2. Hero Steak Cut (Sculpted Ribeye / T-Bone Silhouette)
    const steakPts = [
        [-0.125 * S, -0.020 * S],
        [-0.118 * S, -0.058 * S],
        [-0.080 * S, -0.082 * S],
        [-0.020 * S, -0.086 * S],
        [0.048 * S, -0.076 * S],
        [0.102 * S, -0.052 * S],
        [0.128 * S, -0.012 * S],
        [0.124 * S, 0.034 * S],
        [0.092 * S, 0.068 * S],
        [0.036 * S, 0.080 * S],
        [-0.024 * S, 0.072 * S],
        [-0.076 * S, 0.056 * S],
        [-0.114 * S, 0.028 * S]
    ];
    const steakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(steakPts, L.steakH, 0.013 * S, {
        axis: 'y', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 3, smoothBevel: true
    }));
    const steakMesh = markNamedPart(makeMesh('steak_main_body', steakGeo, matSteakCrust));
    const steakBaseY = L.platterTopY - 0.003 * S;
    steakMesh.position.set(L.steakCenterX, steakBaseY + L.steakH * 0.5, L.steakCenterZ);
    steakMesh.rotation.y = 0.09;
    animGroup.add(steakMesh);
    steakGeo.dispose();

    const steakTopY = steakBaseY + L.steakH;

    // Glossy seared glaze crown layer (stepped cleanly to avoid coplanar overlap)
    const glazePts = steakPts.map(([x, z]) => [x * 0.80, z * 0.80]);
    const glazeGeo = makeBeveledExtrude(glazePts, 0.009 * S, 0.004 * S, {
        axis: 'y', cornerRadius: 0.010 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
    });
    const glazeMesh = makeMesh('steak_glossy_glaze', glazeGeo, matSteakGlaze);
    glazeMesh.position.set(L.steakCenterX, steakTopY - 0.001 * S, L.steakCenterZ);
    glazeMesh.rotation.y = 0.09;
    animGroup.add(glazeMesh);
    glazeGeo.dispose();

    // Sculpted Caramelized Fat Cap along upper-back edge
    const fatPts = [
        [-0.086 * S, steakBaseY + L.steakH * 0.52, -0.078 * S],
        [-0.024 * S, steakBaseY + L.steakH * 0.58, -0.084 * S],
        [0.044 * S, steakBaseY + L.steakH * 0.56, -0.076 * S],
        [0.098 * S, steakBaseY + L.steakH * 0.50, -0.052 * S],
        [0.122 * S, steakBaseY + L.steakH * 0.46, -0.014 * S]
    ];
    const fatGeo = makeTaperedTube(fatPts, [0.010 * S, 0.016 * S, 0.015 * S, 0.013 * S, 0.009 * S], 14, 8, { profile: 'round' });
    const fatMesh = markNamedPart(makeMesh('steak_fat_cap', fatGeo, matFatCap));
    fatMesh.position.set(L.steakCenterX, 0, L.steakCenterZ);
    fatMesh.rotation.y = 0.09;
    animGroup.add(fatMesh);
    fatGeo.dispose();

    // T-Bone Rib Bone & Marrow Center
    const boneStemGeo = makeTaperedTube([
        [-0.088 * S, steakBaseY + L.steakH * 0.56, -0.032 * S],
        [-0.074 * S, steakBaseY + L.steakH * 0.62, 0.004 * S],
        [-0.056 * S, steakBaseY + L.steakH * 0.60, 0.044 * S]
    ], [0.012 * S, 0.010 * S, 0.013 * S], 10, 8, { profile: 'round' });
    const boneStem = markNamedPart(makeMesh('steak_tbone_stem', boneStemGeo, matBone));
    boneStem.position.set(L.steakCenterX, 0.008 * S, L.steakCenterZ);
    boneStem.rotation.y = 0.09;
    animGroup.add(boneStem);
    boneStemGeo.dispose();

    const boneCrossGeo = makeTaperedTube([
        [-0.106 * S, steakBaseY + L.steakH * 0.58, -0.014 * S],
        [-0.084 * S, steakBaseY + L.steakH * 0.64, -0.032 * S],
        [-0.048 * S, steakBaseY + L.steakH * 0.58, -0.054 * S]
    ], [0.011 * S, 0.012 * S, 0.010 * S], 10, 8, { profile: 'round' });
    const boneCross = makeMesh('steak_tbone_cross', boneCrossGeo, matBone);
    boneCross.position.set(L.steakCenterX, 0.008 * S, L.steakCenterZ);
    boneCross.rotation.y = 0.09;
    animGroup.add(boneCross);
    boneCrossGeo.dispose();

    const marrowGeo = makeSmoothBlob(0.010 * S, { wSeg: 10, hSeg: 8, scaleX: 1.2, scaleY: 0.45, scaleZ: 0.9, seed: 11 });
    const marrowMesh = makeMesh('steak_bone_marrow', marrowGeo, matSteakGlaze);
    marrowMesh.position.set(L.steakCenterX - 0.080 * S, steakTopY + 0.006 * S, L.steakCenterZ - 0.016 * S);
    animGroup.add(marrowMesh);
    marrowGeo.dispose();

    // Crisscross Diamond Sear Grill Marks
    const searLines = [
        [[-0.042, -0.052], [0.068, 0.048]],
        [[0.006, -0.058], [0.096, 0.024]],
        [[-0.058, -0.012], [0.024, 0.058]],
        [[-0.048, 0.042], [0.062, -0.052]],
        [[-0.002, 0.056], [0.094, -0.024]],
        [[-0.066, 0.004], [0.016, -0.062]]
    ];
    for (const [idx, [p0, p1]] of searLines.entries()) {
        const yS = steakTopY + 0.004 * S;
        const midX = (p0[0] + p1[0]) * 0.5;
        const midZ = (p0[1] + p1[1]) * 0.5;
        const markGeo = makeTaperedTube([
            [p0[0] * S, yS - 0.002 * S, p0[1] * S],
            [midX * S, yS + 0.001 * S, midZ * S],
            [p1[0] * S, yS - 0.002 * S, p1[1] * S]
        ], [0.0032 * S, 0.0042 * S, 0.0032 * S], 8, 6, { profile: 'round' });
        const markMesh = makeMesh(`steak_grill_mark_${idx + 1}`, markGeo, matGrillChar);
        markMesh.position.set(L.steakCenterX, 0, L.steakCenterZ);
        markMesh.rotation.y = 0.09;
        animGroup.add(markMesh);
        markGeo.dispose();
    }

    // Melting Compound Herb Butter Pat + Puddle + Herb Flecks
    const butterX = L.steakCenterX + 0.024 * S;
    const butterZ = L.steakCenterZ - 0.004 * S;
    const puddleGeo = makeSmoothBlob(L.rButter * 1.38, {
        wSeg: 14, hSeg: 10, amp: 0.14, freq: 2.2, scaleX: 1.15, scaleY: 0.18, scaleZ: 0.96, seed: 23
    });
    const puddleMesh = makeMesh('butter_melt_puddle', puddleGeo, matButter);
    puddleMesh.position.set(butterX, steakTopY + 0.005 * S, butterZ);
    animGroup.add(puddleMesh);
    puddleGeo.dispose();

    const patGeo = makeLatheProfile([
        [0, 0], [L.rButter * 0.96, 0], [L.rButter, 0.005 * S],
        [L.rButter * 0.94, 0.015 * S], [L.rButter * 0.72, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const patMesh = markNamedPart(makeMesh('butter_herb_pat', patGeo, matButter));
    patMesh.position.set(butterX, steakTopY + 0.004 * S, butterZ);
    patMesh.rotation.set(0.06, 0.35, -0.08);
    animGroup.add(patMesh);
    patGeo.dispose();

    const fleckGeo = makeRoundedBox(0.007 * S, 0.003 * S, 0.004 * S, 0.001 * S, 1, 2.2);
    for (const [fi, fx, fz, fyRot] of [
        [1, -0.008, -0.006, 0.4],
        [2, 0.009, 0.003, 1.3],
        [3, -0.002, 0.010, 2.1]
    ]) {
        const fl = makeMesh(`butter_herb_fleck_${fi}`, fleckGeo, matHerb);
        fl.position.set(butterX + fx * S, steakTopY + 0.022 * S, butterZ + fz * S);
        fl.rotation.y = fyRot;
        animGroup.add(fl);
    }
    fleckGeo.dispose();

    // 3. Tertiary Garnish Sides (Cherry Tomatoes, Rosemary Sprigs, Roasted Garlic, Sauce Ramekin)
    if (L.hasGarnishSides) {
        // Peppercorn Sauce Ramekin (back-right quadrant, strictly inside platter bounds)
        const ramX = L.isSkillet ? 0.118 * S : 0.145 * S;
        const ramZ = L.isSkillet ? -0.058 * S : -0.076 * S;
        const ramH = 0.036 * S;
        const ramGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rRamekin * 0.78, 0], [L.rRamekin, ramH * 0.86],
            [L.rRamekin * 1.04, ramH], [L.rRamekin * 0.86, ramH],
            [L.rRamekin * 0.82, 0.008 * S], [0, 0.008 * S]
        ], 16));
        const ramMesh = markNamedPart(makeMesh('garnish_sauce_ramekin', ramGeo, matCeramic));
        ramMesh.position.set(ramX, L.platterTopY - 0.002 * S, ramZ);
        animGroup.add(ramMesh);
        ramGeo.dispose();

        const sauceGeo = makeLatheProfile([
            [0, 0], [L.rRamekin * 0.82, 0], [L.rRamekin * 0.84, 0.008 * S], [0, 0.008 * S]
        ], 14);
        const sauceMesh = makeMesh('garnish_peppercorn_sauce', sauceGeo, matSteakGlaze);
        sauceMesh.position.set(ramX, L.platterTopY + ramH * 0.66, ramZ);
        animGroup.add(sauceMesh);
        sauceGeo.dispose();

        // Roasted Cherry Tomato Cluster (front-right quadrant)
        const tomBaseX = L.isSkillet ? 0.116 * S : 0.132 * S;
        const tomBaseZ = L.isSkillet ? 0.044 * S : 0.042 * S;
        const tomSpecs = [
            [0, 0, 1.02],
            [0.026, -0.018, 0.90],
            [-0.010, 0.028, 0.86]
        ];
        const stemGeo = makeRoundedBox(0.006 * S, 0.005 * S, 0.006 * S, 0.0015 * S, 1, 2.2);
        for (const [ti, [dx, dz, ts]] of tomSpecs.entries()) {
            const rT = L.rTomato * ts;
            const tomGeo = makeSmoothBlob(rT, {
                wSeg: 12, hSeg: 10, amp: 0.06, freq: 2.0, scaleX: 1.05, scaleY: 0.88, scaleZ: 1.0, seed: 41 + ti * 7
            });
            const tom = markNamedPart(makeMesh(`garnish_tomato_${ti + 1}`, tomGeo, matTomato));
            tom.position.set(tomBaseX + dx * S, L.platterTopY + rT * 0.72, tomBaseZ + dz * S);
            tom.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
            animGroup.add(tom);
            tomGeo.dispose();

            const stem = makeMesh(`garnish_tomato_stem_${ti + 1}`, stemGeo, matHerb);
            stem.position.set(tom.position.x, tom.position.y + rT * 0.78, tom.position.z);
            stem.rotation.y = ti * 0.9;
            animGroup.add(stem);
        }
        stemGeo.dispose();

        // Roasted Garlic Cloves (front-left near bone)
        const garSpecs = [
            [-0.128, 0.068, 0.013, 0.3],
            [-0.104, 0.084, 0.011, 1.4],
            [-0.146, 0.044, 0.011, -0.6]
        ];
        for (const [gi, [gx, gz, gr, gRot]] of garSpecs.entries()) {
            const gGeo = makeSmoothBlob(gr * S, {
                wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.4, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.85, seed: 71 + gi * 5
            });
            const clove = makeMesh(`garnish_garlic_${gi + 1}`, gGeo, matGarlic);
            clove.position.set(gx * S, L.platterTopY + gr * 0.62 * S, gz * S);
            clove.rotation.y = gRot;
            animGroup.add(clove);
            gGeo.dispose();
        }

        // Fresh Rosemary Sprig tucked alongside steak
        const rosPts = [
            [-0.086 * S, L.platterTopY + 0.012 * S, -0.094 * S],
            [-0.022 * S, L.platterTopY + 0.022 * S, -0.102 * S],
            [0.046 * S, L.platterTopY + 0.024 * S, -0.090 * S]
        ];
        const rosStemGeo = makeTaperedTube(rosPts, [0.0032 * S, 0.0028 * S, 0.0020 * S], 10, 6, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('garnish_rosemary_stem', rosStemGeo, matOakDark)));
        rosStemGeo.dispose();

        const leafGeo = makeRoundedBox(0.018 * S, 0.004 * S, 0.005 * S, 0.0015 * S, 1, 2.2);
        for (let li = 0; li < 6; li++) {
            const u = (li + 0.5) / 6;
            const lx = (-0.074 + u * 0.112) * S;
            const lz = (-0.096 - Math.sin(u * Math.PI) * 0.006) * S;
            const sgn = li % 2 === 0 ? 1 : -1;
            const leaf = makeMesh(`garnish_rosemary_leaf_${li + 1}`, leafGeo, matHerb);
            leaf.position.set(lx, L.platterTopY + 0.020 * S + Math.sin(u * Math.PI) * 0.006 * S, lz + sgn * 0.007 * S);
            leaf.rotation.set(sgn * 0.28, sgn * 0.65, 0.15);
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        // Localized Warm Sizzle Oil Beads (accent <= 10% for night_or_state)
        const beadGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        for (const [bi, bx, by, bz] of [
            [1, ramX, L.platterTopY + ramH * 0.88, ramZ],
            [2, butterX + 0.026 * S, steakTopY + 0.007 * S, butterZ + 0.016 * S],
            [3, L.steakCenterX - 0.045 * S, L.platterTopY + 0.005 * S, L.steakCenterZ + 0.076 * S]
        ]) {
            const bead = makeMesh(`sizzle_ember_bead_${bi}`, beadGeo, matSizzle, false);
            bead.position.set(bx, by, bz);
            animGroup.add(bead);
        }
        beadGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.platterTopY + L.steakH * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_steak_platter', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}