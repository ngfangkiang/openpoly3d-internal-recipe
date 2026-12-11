// Asset: volcanic_ruin | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi miniature volcanic ruin diorama with stepped basalt plinth,
// molten fissure basin, asymmetric broken arch, obsidian obelisk, and ritual braziers.

export const meta = {
    id: 'volcanic_ruin',
    name: 'Volcanic Ruin',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'lava_glow', 'equippable_sockets'],
    sceneTags: ['ruin', 'volcanic', 'lava', 'obsidian', 'temple', 'biome', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'basalt_ember', 'ashen_sulfur'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ruinWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.4 },
        hasObeliskAndBraziers: { type: 'boolean', group: 'structure', default: true },
        hasBrokenArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Magma Ruin', values: { colorway: 'obsidian_magma', accentColor: '', ruinWidth: 4.4, hasObeliskAndBraziers: true, hasBrokenArch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Shattered Basalt Shrine', values: { colorway: 'basalt_ember', accentColor: '', ruinWidth: 3.6, hasObeliskAndBraziers: false, hasBrokenArch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Caldera Sanctum', values: { colorway: 'obsidian_magma', accentColor: '', ruinWidth: 5.2, hasObeliskAndBraziers: true, hasBrokenArch: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Sulfur Night Caldera', values: { colorway: 'ashen_sulfur', accentColor: '#FF5E1A', ruinWidth: 4.8, hasObeliskAndBraziers: true, hasBrokenArch: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Broken Arch Outpost', values: { colorway: 'basalt_ember', accentColor: '#FFB020', ruinWidth: 4.0, hasObeliskAndBraziers: false, hasBrokenArch: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['volcanic_lava_altar', 'obsidian_golem_guardian', 'basalt_bridge_span', 'magma_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeImplicitBlob, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'basalt_ember', 'ashen_sulfur'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ruinWidth = clamp(options.ruinWidth, 3.6, 5.2, 4.4);
    const hasObeliskAndBraziers = options.hasObeliskAndBraziers !== undefined ? Boolean(options.hasObeliskAndBraziers) : true;
    const hasBrokenArch = options.hasBrokenArch !== undefined ? Boolean(options.hasBrokenArch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, ruinWidth, hasObeliskAndBraziers, hasBrokenArch, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_magma: { basalt: '#3B3F4A', ashStone: '#656A76', obsidian: '#1E212B', bronze: '#9E7344', lava: '#FF5A1F' },
        basalt_ember: { basalt: '#4A4340', ashStone: '#786D66', obsidian: '#282022', bronze: '#B27C3E', lava: '#FF881A' },
        ashen_sulfur: { basalt: '#4D5158', ashStone: '#7B7F86', obsidian: '#252A2C', bronze: '#8C8446', lava: '#D4E12A' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const lavaHex = resolveHex(accentColor, pal.lava);

    const L = strictLayout({
        S,
        plinthW: (ruinWidth + 1.1) * S,
        plinthH: 0.26 * S,
        plinthD: 4.6 * S,
        daisW: (ruinWidth + 0.15) * S,
        daisH: 0.24 * S,
        daisD: 3.45 * S,
        daisZ: -0.15 * S,
        daisTopY: (0.26 + 0.24 - 0.02) * S,
        pierX: (ruinWidth * 0.34) * S,
        pierZ: 0.92 * S,
        pierW: 0.62 * S,
        pierH: 2.35 * S,
        pierD: 0.62 * S,
        backWallW: (ruinWidth * 0.72) * S,
        backWallH: 2.15 * S,
        backWallD: 0.48 * S,
        backWallZ: -1.18 * S,
        altarZ: -0.18 * S,
        hasObeliskAndBraziers,
        hasBrokenArch
    });

    const matBasalt = makeMat('mat_ruin_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matAshStone = makeMat('mat_ruin_ash_stone', 'primary_surface', {
        color: pal.ashStone, roughness: 0.85, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matObsidian = makeMat('mat_ruin_obsidian', 'secondary_trim', {
        color: pal.obsidian, roughness: 0.22, metalness: 0.16, clearcoat: 0.45, clearcoatRoughness: 0.18
    });
    const matBronze = makeMat('mat_ruin_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matLava = makeMat('mat_ruin_lava', 'emissive_core', {
        color: lavaHex, roughness: 0.16, metalness: 0.04,
        emissive: lavaHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: lavaHex, dayEmissiveIntensity: 0.45,
        nightEmissive: lavaHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matLava, { pulseHz: 0.45, pulseAmpRange: [0.85, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const lv = rHex(applied.accentColor, p.lava);
        if (matByName.mat_ruin_basalt) matByName.mat_ruin_basalt.color.set(p.basalt);
        if (matByName.mat_ruin_ash_stone) matByName.mat_ruin_ash_stone.color.set(p.ashStone);
        if (matByName.mat_ruin_obsidian) matByName.mat_ruin_obsidian.color.set(p.obsidian);
        if (matByName.mat_ruin_bronze) matByName.mat_ruin_bronze.color.set(p.bronze);
        if (matByName.mat_ruin_lava) {
            matByName.mat_ruin_lava.color.set(lv);
            setDayEmissive(matByName.mat_ruin_lava, lv, 0.45);
            setNightEmissive(matByName.mat_ruin_lava, lv, 1.55);
        }
    });

    const glyphDecalMat = makeCanvasDecal('mat_ruin_glyph_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', { bgColor: pal.basalt, primaryColor: pal.bronze, accentColor: lavaHex });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.22, nightEmissive: lavaHex, nightEmissiveIntensity: 0.35, nightUseAccent: true });

    // 1. Stepped Volcanic Plinth & Front Entry Steps
    const plinthLower = markNamedPart(makeMesh(
        'ruin_plinth_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.35, 0.96)),
        matBasalt
    ));
    plinthLower.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthLower);

    const plinthUpper = markNamedPart(makeMesh(
        'ruin_plinth_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.06 * S, 2, 2.4, 0.95)),
        matAshStone
    ));
    plinthUpper.position.set(0, L.plinthH - 0.02 * S + L.daisH * 0.5, L.daisZ);
    animGroup.add(plinthUpper);

    const stepFrontZ = L.daisZ + L.daisD * 0.5;
    const step1 = makeMesh('ruin_entry_step_1', makeRoundedBox(1.56 * S, 0.16 * S, 0.36 * S, 0.03 * S, 2, 2.4), matAshStone);
    step1.position.set(0, L.plinthH - 0.02 * S + 0.08 * S, stepFrontZ + 0.16 * S);
    const step2 = makeMesh('ruin_entry_step_2', makeRoundedBox(1.76 * S, 0.09 * S, 0.28 * S, 0.025 * S, 2, 2.4), matBasalt);
    step2.position.set(0, L.plinthH - 0.02 * S + 0.045 * S, stepFrontZ + 0.42 * S);
    animGroup.add(step1, step2);

    // 2. Recessed Molten Magma Basin & Stepping Crusts (Localized Emissive Core)
    const basinW = L.daisW * 0.54, basinD = 1.48 * S, curbH = 0.09 * S, curbT = 0.14 * S;
    const lavaPool = markNamedPart(makeMesh(
        'ruin_lava_pool',
        makeRoundedBox(basinW - curbT * 1.4, 0.05 * S, basinD - curbT * 1.4, 0.015 * S, 1, 2.4),
        matLava,
        false
    ));
    lavaPool.position.set(0, L.daisTopY + 0.018 * S, L.altarZ);
    animGroup.add(lavaPool);

    const curbLongGeo = makeRoundedBox(basinW, curbH, curbT, 0.025 * S, 1, 2.45);
    const curbSideGeo = makeRoundedBox(curbT, curbH + 0.012 * S, basinD - curbT * 1.6, 0.025 * S, 1, 2.45);
    for (const sz of [-1, 1]) {
        const curb = makeMesh(`ruin_lava_curb_${sz > 0 ? 'f' : 'b'}`, curbLongGeo, matBasalt);
        curb.position.set(0, L.daisTopY + curbH * 0.42, L.altarZ + sz * (basinD * 0.5 - curbT * 0.5));
        animGroup.add(curb);
    }
    for (const sx of [-1, 1]) {
        const curb = makeMesh(`ruin_lava_curb_${sx > 0 ? 'l' : 'r'}`, curbSideGeo, matBasalt);
        curb.position.set(sx * (basinW * 0.5 - curbT * 0.5), L.daisTopY + curbH * 0.44, L.altarZ);
        animGroup.add(curb);
    }
    curbLongGeo.dispose();
    curbSideGeo.dispose();

    const crustGeo = makeFaceted(makeRoundedBox(0.36 * S, 0.05 * S, 0.28 * S, 0.02 * S, 1, 2.3));
    for (const [ci, cx, cz, ry] of [
        [1, -0.58 * S, L.altarZ + 0.28 * S, 0.24],
        [2, 0.62 * S, L.altarZ - 0.22 * S, -0.35],
        [3, -0.44 * S, L.altarZ - 0.34 * S, 0.52]
    ]) {
        const crust = makeMesh(`ruin_lava_crust_${ci}`, crustGeo, matObsidian);
        crust.position.set(cx, L.daisTopY + 0.042 * S, cz);
        crust.rotation.y = ry;
        animGroup.add(crust);
    }
    crustGeo.dispose();

    // 3. Central Volcanic Altar & Crucible Bowl
    const altarBase = markNamedPart(makeMesh(
        'ruin_altar_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.58 * S, 0.78 * S, 0.05 * S, 2, 2.4, 0.88)),
        matBasalt
    ));
    altarBase.position.set(0, L.daisTopY + 0.27 * S, L.altarZ);
    const altarSlab = makeMesh(
        'ruin_altar_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.14 * S, 0.90 * S, 0.035 * S, 2, 2.45)),
        matAshStone
    );
    altarSlab.position.set(0, L.daisTopY + 0.61 * S, L.altarZ);
    const altarTrim = makeMesh(
        'ruin_altar_bronze_band',
        makeRoundedBox(0.96 * S, 0.07 * S, 0.82 * S, 0.02 * S, 1, 2.5),
        matBronze
    );
    altarTrim.position.set(0, L.daisTopY + 0.51 * S, L.altarZ);

    const crucibleGeo = makeLatheProfile([
        [0, 0],
        [0.18 * S, 0],
        [0.24 * S, 0.07 * S],
        [0.34 * S, 0.22 * S],
        [0.36 * S, 0.28 * S],
        [0.30 * S, 0.28 * S],
        [0.24 * S, 0.14 * S],
        [0, 0.12 * S]
    ], 12);
    const altarCrucible = markNamedPart(makeMesh('ruin_altar_crucible', crucibleGeo, matBronze));
    altarCrucible.position.set(0, L.daisTopY + 0.66 * S, L.altarZ);

    const emberCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.18 * S, { wSeg: 7, hSeg: 6, amp: 0.16, scaleX: 1.0, scaleY: 1.45, scaleZ: 1.0, seed: 7 })));
    const altarEmberCore = markNamedPart(makeMesh('ruin_altar_ember_core', emberCoreGeo, matLava, false));
    altarEmberCore.position.set(0, L.daisTopY + 0.90 * S, L.altarZ);
    animGroup.add(altarBase, altarSlab, altarTrim, altarCrucible, altarEmberCore);

    // 4. Front Temple Piers & Optional Asymmetric Broken Archway
    const pierBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.18 * S, 0.28 * S, L.pierD + 0.18 * S, 0.04 * S, 2, 2.4));
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.16 * S, 0.20 * S, L.pierD + 0.16 * S, 0.04 * S, 2, 2.4));
    const pierShaftL = markNamedPart(makeMesh(
        'ruin_pier_l',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.05 * S, 2, 2.4, 0.90)),
        matAshStone
    ));
    pierShaftL.position.set(L.pierX, L.daisTopY - 0.02 * S + L.pierH * 0.5, L.pierZ);

    const pierRH = hasBrokenArch ? L.pierH * 0.86 : L.pierH * 0.72;
    const pierShaftR = markNamedPart(makeMesh(
        'ruin_pier_r',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, pierRH, L.pierD, 0.05 * S, 2, 2.4, 0.91)),
        matAshStone
    ));
    pierShaftR.position.set(-L.pierX, L.daisTopY - 0.02 * S + pierRH * 0.5, L.pierZ);

    const pierBaseL = makeMesh('ruin_pier_base_l', pierBaseGeo, matBasalt);
    pierBaseL.position.set(L.pierX, L.daisTopY + 0.12 * S, L.pierZ);
    const pierBaseR = makeMesh('ruin_pier_base_r', pierBaseGeo, matBasalt);
    pierBaseR.position.set(-L.pierX, L.daisTopY + 0.12 * S, L.pierZ);

    const pierCapL = makeMesh('ruin_pier_cap_l', pierCapGeo, matBasalt);
    pierCapL.position.set(L.pierX, L.daisTopY + L.pierH - 0.04 * S, L.pierZ);
    const pierCapR = makeMesh('ruin_pier_cap_r', pierCapGeo, matBasalt);
    pierCapR.position.set(-L.pierX, L.daisTopY + pierRH - 0.04 * S, L.pierZ);
    pierBaseGeo.dispose();
    pierCapGeo.dispose();

    const bronzeCollarGeo = makeRoundedBox(L.pierW + 0.06 * S, 0.10 * S, L.pierD + 0.06 * S, 0.02 * S, 1, 2.5);
    const collarL = makeMesh('ruin_pier_collar_l', bronzeCollarGeo, matBronze);
    collarL.position.set(L.pierX, L.daisTopY + L.pierH * 0.62, L.pierZ);
    const collarR = makeMesh('ruin_pier_collar_r', bronzeCollarGeo, matBronze);
    collarR.position.set(-L.pierX, L.daisTopY + pierRH * 0.58, L.pierZ);
    bronzeCollarGeo.dispose();

    animGroup.add(pierShaftL, pierShaftR, pierBaseL, pierBaseR, pierCapL, pierCapR, collarL, collarR);

    let roofMountY = L.daisTopY + L.backWallH + 0.24 * S;

    if (hasBrokenArch) {
        const archBaseY = L.daisTopY + L.pierH + 0.02 * S;
        const spanHalf = L.pierX;
        const archLeftPts = [
            [spanHalf + 0.24 * S, -0.06 * S],
            [spanHalf + 0.20 * S, 0.68 * S],
            [0.32 * S, 1.04 * S],
            [-0.14 * S, 0.96 * S],
            [-0.22 * S, 0.64 * S],
            [0.24 * S, 0.56 * S],
            [spanHalf - 0.26 * S, 0.26 * S],
            [spanHalf - 0.26 * S, -0.06 * S]
        ];
        const archLeftMesh = markNamedPart(makeMesh(
            'ruin_broken_arch_l',
            bakeConvexEdgeHighlight(makeBeveledExtrude(archLeftPts, L.pierD * 0.86, 0.035 * S, { cornerRadius: 0.03 * S, bevelSegments: 2 })),
            matAshStone
        ));
        archLeftMesh.position.set(0, archBaseY, L.pierZ);

        const archRightPts = [
            [-spanHalf - 0.24 * S, -0.06 * S],
            [-spanHalf + 0.26 * S, -0.06 * S],
            [-spanHalf + 0.28 * S, 0.34 * S],
            [-spanHalf + 0.54 * S, 0.52 * S],
            [-spanHalf + 0.42 * S, 0.78 * S],
            [-spanHalf - 0.20 * S, 0.56 * S]
        ];
        const archRightMesh = markNamedPart(makeMesh(
            'ruin_broken_arch_r',
            bakeConvexEdgeHighlight(makeBeveledExtrude(archRightPts, L.pierD * 0.86, 0.035 * S, { cornerRadius: 0.03 * S, bevelSegments: 2 })),
            matAshStone
        ));
        archRightMesh.position.set(0, L.daisTopY + pierRH + 0.02 * S, L.pierZ);

        const keystone = makeMesh(
            'ruin_arch_keystone',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.54 * S, L.pierD + 0.08 * S, 0.04 * S, 2, 2.4, 1.12)),
            matObsidian
        );
        keystone.position.set(0.18 * S, archBaseY + 0.82 * S, L.pierZ);
        keystone.rotation.z = 0.14;

        const fallenCapstone = markNamedPart(makeMesh(
            'ruin_fallen_capstone',
            bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.38 * S, 0.52 * S, 0.045 * S, 2, 2.35)),
            matAshStone
        ));
        fallenCapstone.position.set(-L.pierX * 0.64, L.plinthH + 0.14 * S, L.plinthD * 0.36);
        fallenCapstone.rotation.set(0.06, 0.34, -0.16);

        animGroup.add(archLeftMesh, archRightMesh, keystone, fallenCapstone);
        mountSurfaceDecal('ruin_keystone_glyph', keystone, glyphDecalMat, [0.34 * S, 0.38 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });
        roofMountY = archBaseY + 1.10 * S;
    }

    // 5. Rear Sanctuary Masonry Wall, Buttresses, Relief Plaque & Sconces (Back-3/4 Polish)
    const backWallCenter = markNamedPart(makeMesh(
        'ruin_back_wall_center',
        bakeConvexEdgeHighlight(makeRoundedBox(L.backWallW * 0.54, L.backWallH, L.backWallD, 0.05 * S, 2, 2.4, 0.92)),
        matBasalt
    ));
    backWallCenter.position.set(0, L.daisTopY - 0.02 * S + L.backWallH * 0.5, L.backWallZ);

    const backWallL = makeMesh(
        'ruin_back_wall_l',
        bakeConvexEdgeHighlight(makeRoundedBox(L.backWallW * 0.32, L.backWallH * 0.78, L.backWallD - 0.06 * S, 0.045 * S, 2, 2.4, 0.93)),
        matAshStone
    );
    backWallL.position.set(L.backWallW * 0.38, L.daisTopY - 0.02 * S + L.backWallH * 0.39, L.backWallZ + 0.08 * S);
    backWallL.rotation.y = -0.22;

    const backWallR = makeMesh(
        'ruin_back_wall_r',
        bakeConvexEdgeHighlight(makeRoundedBox(L.backWallW * 0.30, L.backWallH * 0.64, L.backWallD - 0.06 * S, 0.045 * S, 2, 2.4, 0.93)),
        matAshStone
    );
    backWallR.position.set(-L.backWallW * 0.38, L.daisTopY - 0.02 * S + L.backWallH * 0.32, L.backWallZ + 0.08 * S);
    backWallR.rotation.y = 0.24;

    const backCap = makeMesh(
        'ruin_back_wall_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.backWallW * 0.58, 0.18 * S, L.backWallD + 0.12 * S, 0.035 * S, 2, 2.4)),
        matObsidian
    );
    backCap.position.set(0, L.daisTopY + L.backWallH + 0.05 * S, L.backWallZ);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, L.backWallH * 0.76, 0.44 * S, 0.04 * S, 2, 2.4, 0.82));
    for (const sx of [-1, 1]) {
        const buttress = makeMesh(`ruin_back_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matBasalt);
        buttress.position.set(sx * (L.backWallW * 0.22), L.daisTopY + L.backWallH * 0.36, L.backWallZ - L.backWallD * 0.56);
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    const reliefFrame = markNamedPart(makeMesh(
        'ruin_back_relief_frame',
        makeRecessedPanel(0.92 * S, 0.98 * S, 0.16 * S, 0.09 * S, 0.08 * S, 0.02 * S),
        matBronze
    ));
    reliefFrame.position.set(0, L.daisTopY + L.backWallH * 0.54, L.backWallZ + L.backWallD * 0.5 + 0.04 * S);
    animGroup.add(backWallCenter, backWallL, backWallR, backCap, reliefFrame);
    mountSurfaceDecal('ruin_front_relief_glyph', reliefFrame, glyphDecalMat, [0.68 * S, 0.74 * S], { face: '+z', insideRecess: true, recessDepth: 0.075 * S, surfaceOffset: 0.008 * S, parent: animGroup });

    const backReliefBack = makeMesh(
        'ruin_rear_plaque',
        makeRecessedPanel(0.74 * S, 0.78 * S, 0.14 * S, 0.08 * S, 0.06 * S, 0.02 * S, { upAxis: '-z' }),
        matBronze
    );
    backReliefBack.position.set(0, L.daisTopY + L.backWallH * 0.52, L.backWallZ - L.backWallD * 0.5 - 0.04 * S);
    animGroup.add(backReliefBack);
    mountSurfaceDecal('ruin_rear_plaque_glyph', backReliefBack, glyphDecalMat, [0.52 * S, 0.56 * S], { face: '-z', insideRecess: true, recessDepth: 0.055 * S, surfaceOffset: 0.008 * S, parent: animGroup });

    const sconceGeo = makeLatheProfile([
        [0, 0], [0.06 * S, 0.02 * S], [0.12 * S, 0.18 * S], [0.10 * S, 0.22 * S], [0, 0.18 * S]
    ], 8);
    const sconceGlowGeo = makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleY: 1.25 });
    for (const sx of [-1, 1]) {
        const sconceX = sx * (L.backWallW * 0.34);
        const sconceY = L.daisTopY + L.backWallH * 0.44;
        const sconceZ = L.backWallZ - L.backWallD * 0.5 - 0.14 * S;
        const sconce = makeMesh(`ruin_back_sconce_${sx > 0 ? 'l' : 'r'}`, sconceGeo, matBronze);
        sconce.position.set(sconceX, sconceY, sconceZ);
        const sGlow = makeMesh(`ruin_back_sconce_glow_${sx > 0 ? 'l' : 'r'}`, sconceGlowGeo, matLava, false);
        sGlow.position.set(sconceX, sconceY + 0.20 * S, sconceZ);
        makeStrutBetween(`ruin_sconce_arm_${sx > 0 ? 'l' : 'r'}`, [sconceX, sconceY + 0.06 * S, L.backWallZ - L.backWallD * 0.42], [sconceX, sconceY + 0.08 * S, sconceZ], 0.028 * S, matBronze, { parent: animGroup, embed: 0.025 * S });
        animGroup.add(sconce, sGlow);
    }
    sconceGeo.dispose();
    sconceGlowGeo.dispose();

    // 6. Optional Hero Asymmetric Obsidian Obelisk & Twin Clamped Ritual Braziers
    if (hasObeliskAndBraziers) {
        const obX = L.daisW * 0.36;
        const obZ = L.daisZ - L.daisD * 0.26;
        const obH = 2.65 * S;
        const obeliskShaft = markNamedPart(makeMesh(
            'ruin_obsidian_obelisk',
            bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, obH, 0.54 * S, 0.04 * S, 2, 2.5, 0.66)),
            matObsidian
        ));
        obeliskShaft.position.set(obX, L.daisTopY - 0.08 * S + obH * 0.5, obZ);
        obeliskShaft.rotation.set(-0.04, 0.18, -0.07);

        const obCapGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.20 * S, 0.06 * S], [0, 0.42 * S]
        ], 4);
        const obCap = makeMesh('ruin_obelisk_pyramidion', bakeConvexEdgeHighlight(makeFaceted(obCapGeo)), matBronze);
        obCap.position.set(obX + 0.09 * S, L.daisTopY + obH - 0.10 * S, obZ - 0.05 * S);
        obCap.rotation.set(-0.04, 0.18 + Math.PI * 0.25, -0.07);

        const obBandGeo = makeRoundedBox(0.49 * S, 0.09 * S, 0.49 * S, 0.02 * S, 1, 2.5);
        const obBand1 = makeMesh('ruin_obelisk_band_1', obBandGeo, matBronze);
        obBand1.position.set(obX + 0.03 * S, L.daisTopY + obH * 0.38, obZ - 0.02 * S);
        obBand1.rotation.copy(obeliskShaft.rotation);
        const obBand2 = makeMesh('ruin_obelisk_band_2', makeRoundedBox(0.43 * S, 0.08 * S, 0.43 * S, 0.02 * S, 1, 2.5), matLava, false);
        obBand2.position.set(obX + 0.06 * S, L.daisTopY + obH * 0.68, obZ - 0.035 * S);
        obBand2.rotation.copy(obeliskShaft.rotation);
        obBandGeo.dispose();

        animGroup.add(obeliskShaft, obCap, obBand1, obBand2);

        // Twin ritual iron braziers strictly clamped inside lower plinth footprint
        const brazierBowlGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0.02 * S], [0.28 * S, 0.14 * S], [0.32 * S, 0.24 * S], [0.26 * S, 0.24 * S], [0.18 * S, 0.12 * S], [0, 0.10 * S]
        ], 10);
        const brazierCoalGeo = makeFaceted(makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.08, scaleY: 0.65, scaleZ: 1.08, seed: 19 }));
        const brX = Math.min(L.daisW * 0.44, L.plinthW * 0.5 - 0.42 * S);
        const brZ = Math.min(stepFrontZ + 0.26 * S, L.plinthD * 0.5 - 0.42 * S);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const bx = sx * brX;
            const bowlY = L.plinthH + 0.42 * S;
            const bowl = markNamedPart(makeMesh(`ruin_brazier_${tag}`, brazierBowlGeo, matBronze));
            bowl.position.set(bx, bowlY, brZ);
            const coal = makeMesh(`ruin_brazier_coal_${tag}`, brazierCoalGeo, matLava, false);
            coal.position.set(bx, bowlY + 0.19 * S, brZ);
            for (let li = 0; li < 3; li++) {
                const ang = (li / 3) * Math.PI * 2 + 0.4;
                const pTop = [bx + Math.cos(ang) * 0.18 * S, bowlY + 0.06 * S, brZ + Math.sin(ang) * 0.18 * S];
                const pBot = [bx + Math.cos(ang) * 0.24 * S, L.plinthH - 0.02 * S, brZ + Math.sin(ang) * 0.24 * S];
                makeStrutBetween(`ruin_brazier_leg_${tag}_${li}`, pBot, pTop, 0.032 * S, matBronze, { parent: animGroup, embed: 0.025 * S });
            }
            animGroup.add(bowl, coal);
        }
        brazierBowlGeo.dispose();
        brazierCoalGeo.dispose();
    }

    // 7. Sculpted Porous Volcanic Rock Outcrops, Obsidian Crystal Shards & Rubble
    const rockGeoA = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.26 * S, 0], r: 0.40 * S },
        { op: 'add', pos: [0.24 * S, 0.18 * S, 0.12 * S], r: 0.28 * S },
        { op: 'add', pos: [-0.20 * S, 0.15 * S, -0.14 * S], r: 0.26 * S },
        { op: 'sub', pos: [0.06 * S, 0.36 * S, 0.28 * S], r: 0.16 * S }
    ], { resolution: 12, blend: 0.12 * S, noiseAmp: 0.024 * S, seed: 31 })));

    const rockGeoB = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.24 * S, 0], r: 0.36 * S },
        { op: 'add', pos: [-0.22 * S, 0.20 * S, 0.14 * S], r: 0.26 * S },
        { op: 'sub', pos: [-0.08 * S, 0.32 * S, -0.22 * S], r: 0.15 * S }
    ], { resolution: 12, blend: 0.11 * S, noiseAmp: 0.022 * S, seed: 47 })));

    const rockSpots = [
        ['fl', L.plinthW * 0.5 - 0.52 * S, L.plinthD * 0.5 - 0.52 * S, 0.3, rockGeoA],
        ['fr', -(L.plinthW * 0.5 - 0.54 * S), L.plinthD * 0.5 - 0.56 * S, 2.1, rockGeoB],
        ['bl', L.plinthW * 0.5 - 0.56 * S, -(L.plinthD * 0.5 - 0.54 * S), -1.1, rockGeoB],
        ['br', -(L.plinthW * 0.5 - 0.54 * S), -(L.plinthD * 0.5 - 0.52 * S), 1.4, rockGeoA]
    ];
    for (const [tag, rx, rz, ry, rGeo] of rockSpots) {
        const rock = makeMesh(`ruin_rock_outcrop_${tag}`, rGeo, matBasalt);
        rock.position.set(rx, L.plinthH - 0.08 * S, rz);
        rock.rotation.y = ry;
        animGroup.add(rock);
    }
    rockGeoA.dispose();
    rockGeoB.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.11 * S, 0.02 * S], [0.13 * S, 0.22 * S], [0.08 * S, 0.62 * S], [0, 0.78 * S]
    ], 6)));
    const shardSpecs = [
        [1, -(L.plinthW * 0.5 - 0.58 * S), -(L.plinthD * 0.5 - 0.62 * S), 1.15, 0.22, -0.18],
        [2, -(L.plinthW * 0.5 - 0.42 * S), -(L.plinthD * 0.5 - 0.78 * S), 0.78, -0.14, 0.28],
        [3, L.plinthW * 0.5 - 0.56 * S, L.plinthD * 0.5 - 0.62 * S, 0.92, 0.16, 0.24],
        [4, L.plinthW * 0.5 - 0.74 * S, L.plinthD * 0.5 - 0.48 * S, 0.66, -0.22, -0.12],
        [5, -(L.daisW * 0.36), L.backWallZ - 0.28 * S, 0.88, -0.18, 0.16],
        [6, L.daisW * 0.38, L.pierZ - 0.44 * S, 0.72, 0.15, -0.20]
    ];
    for (const [si, sx, sz, sc, rx, rz] of shardSpecs) {
        const shard = makeMesh(`ruin_obsidian_shard_${si}`, shardGeo, matObsidian);
        shard.position.set(sx, L.plinthH + 0.04 * S, sz);
        shard.rotation.set(rx, rand() * Math.PI, rz);
        shard.scale.set(sc, sc, sc);
        animGroup.add(shard);
    }
    shardGeo.dispose();

    const rubbleGeo = makeFaceted(makeSmoothBlob(0.14 * S, { wSeg: 6, hSeg: 5, amp: 0.18, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.1, seed: 53 }));
    const rubbleCoords = [
        [1, 1.08 * S, stepFrontZ + 0.24 * S],
        [2, -1.16 * S, stepFrontZ + 0.18 * S],
        [3, -0.92 * S, L.backWallZ - 0.42 * S],
        [4, 0.96 * S, L.backWallZ - 0.38 * S]
    ];
    for (const [ri, rx, rz] of rubbleCoords) {
        const rubble = makeMesh(`ruin_rubble_stone_${ri}`, rubbleGeo, matAshStone);
        rubble.position.set(rx, L.plinthH + 0.04 * S, rz);
        rubble.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(rubble);
    }
    rubbleGeo.dispose();

    // 8. Standard Hardware Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, stepFrontZ + 0.46 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, hasBrokenArch ? L.pierZ : L.backWallZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, L.daisTopY + 1.06 * S, L.altarZ], [0, 0, 0], { accepts: ['pickup', 'vfx_status'] });

    addAutoCollider(plinthLower, { name: 'col_ruin_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([pierShaftL, pierShaftR, backWallCenter, altarBase], { name: 'col_ruin_sanctuary', type: 'box', parentNode: animGroup, layer: 'architecture' });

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