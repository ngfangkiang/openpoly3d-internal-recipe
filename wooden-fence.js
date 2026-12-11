// Asset: wooden_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.000m modular timber boundary fence with iron hardware, rear Z-brace & optional post lantern.

export const meta = {
    id: 'wooden_fence',
    name: 'Modular Wooden Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'boundary_barrier', 'tiling_fence'],
    sceneTags: ['fence', 'wooden', 'modular', 'boundary', 'farm', 'village', 'cozy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_cedar', options: ['warm_cedar', 'weathered_pine', 'whitewash_cottage', 'dark_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.65, step: 0.1 },
        picketCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'pointed_picket', options: ['pointed_picket', 'flat_plank', 'ranch_rail'] },
        hasPostLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cedar Lantern Fence',
            values: { colorway: 'warm_cedar', accentColor: '', fenceHeight: 1.25, picketCount: 7, topTrimStyle: 'pointed_picket', hasPostLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Weathered Plank',
            values: { colorway: 'weathered_pine', accentColor: '', fenceHeight: 0.95, picketCount: 5, topTrimStyle: 'flat_plank', hasPostLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Dark Oak Palisade',
            values: { colorway: 'dark_oak', accentColor: '', fenceHeight: 1.65, picketCount: 9, topTrimStyle: 'pointed_picket', hasPostLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Lantern Watch',
            values: { colorway: 'warm_cedar', accentColor: '#FF9E2C', fenceHeight: 1.35, picketCount: 7, topTrimStyle: 'pointed_picket', hasPostLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Whitewash Ranch Rail',
            values: { colorway: 'whitewash_cottage', accentColor: '#00E5FF', fenceHeight: 1.15, picketCount: 6, topTrimStyle: 'ranch_rail', hasPostLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['wooden_fence_gate', 'wooden_fence_corner', 'stone_garden_wall', 'farm_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
        makeSmoothBlob, makeGroundFoliageClump, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_cedar', 'weathered_pine', 'whitewash_cottage', 'dark_oak'], 'warm_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 0.95, 1.65, 1.25);
    const picketCount = clampInt(options.picketCount, 5, 9, 7);
    const topTrimStyle = pick(options.topTrimStyle, ['pointed_picket', 'flat_plank', 'ranch_rail'], 'pointed_picket');
    const hasPostLantern = options.hasPostLantern !== undefined ? Boolean(options.hasPostLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, picketCount, topTrimStyle, hasPostLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_cedar: { wood: '#9C6B3F', trim: '#6E4726', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', grass: '#56A846', glow: '#FF9E2C' },
        weathered_pine: { wood: '#8B7B6B', trim: '#5E5348', stone: '#727A82', iron: '#343A42', brass: '#BFA054', grass: '#5C984A', glow: '#FFB347' },
        whitewash_cottage: { wood: '#EAE2D3', trim: '#C6B9A3', stone: '#8C929A', iron: '#3E4652', brass: '#D4A24C', grass: '#58B04C', glow: '#FFE08A' },
        dark_oak: { wood: '#5A3A22', trim: '#3D2616', stone: '#5F6670', iron: '#2C323B', brass: '#C8963E', grass: '#3E7A44', glow: '#FF8C24' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        fenceW: 2.0,
        fenceH: fenceHeight,
        postX: 0.88,
        postW: 0.18,
        postD: 0.18,
        postCollarW: 0.214,
        postCollarH: 0.14,
        postCapW: 0.216,
        postCapH: 0.055,
        finialH: 0.065,
        railH: 0.092,
        railD: 0.056,
        railTopY: fenceHeight * 0.74,
        railBotY: fenceHeight * 0.24,
        railMidY: fenceHeight * 0.49,
        picketSpanHalf: 0.69,
        picketD: 0.036,
        picketBotY: 0.09,
        picketTopY: fenceHeight * 0.94,
        plaqueW: 0.15,
        plaqueH: 0.09,
        plaqueD: 0.022,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_fence_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        aoYRange: [0, L.fenceH + 0.14], microTexture: true, microKind: 'wood'
    });
    const matTrim = makeMat('mat_fence_trim', 'wood_natural', {
        color: pal.trim, roughness: 0.69, metalness: 0.03,
        aoYRange: [0, L.fenceH + 0.14], microTexture: true, microKind: 'wood'
    });
    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.fenceH], microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGrass = makeMat('mat_fence_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.82, metalness: 0.02, aoYRange: [0, 0.35]
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_fence_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2514';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F3DFC1';
        ctx.font = `bold ${Math.round(h * 0.36)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOT 04', w * 0.5, h * 0.52, w * 0.78);
    }, { width: 256, height: 160, roughness: 0.62, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_wood) matByName.mat_fence_wood.color.set(p.wood);
        if (matByName.mat_fence_trim) matByName.mat_fence_trim.color.set(p.trim);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_grass) matByName.mat_fence_grass.color.set(p.grass);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_lantern_core, g, 0.28);
            setNightEmissive(matByName.mat_lantern_core, g, 1.55);
        }
    });

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.fenceH, L.postD, 0.016, 2, L.smooth));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postCollarW, L.postCollarH, L.postCollarW, 0.016, 2, L.smooth));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postCapW, L.postCapH, L.postCapW, 0.014, 2, L.smooth));
    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postCapW * 0.76, L.finialH, L.postCapW * 0.76, 0.014, 2, L.smooth, 0.42));

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matTrim));
        post.position.set(px, L.fenceH * 0.5, 0);
        animGroup.add(post);

        const collar = markNamedPart(makeMesh(`post_collar_${tag}`, collarGeo, matStone));
        collar.position.set(px, L.postCollarH * 0.5, 0);
        animGroup.add(collar);

        const cap = markNamedPart(makeMesh(`post_cap_${tag}`, capGeo, matTrim));
        cap.position.set(px, L.fenceH + L.postCapH * 0.5 - 0.008, 0);
        animGroup.add(cap);

        const finial = makeMesh(`post_finial_${tag}`, finialGeo, matWood);
        finial.position.set(px, L.fenceH + L.postCapH + L.finialH * 0.5 - 0.014, 0);
        animGroup.add(finial);
    }
    postGeo.dispose();
    collarGeo.dispose();
    capGeo.dispose();
    finialGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.fenceW, L.railH, L.railD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })
    );
    const railTop = markNamedPart(makeMesh('fence_rail_top', railGeo, matTrim));
    railTop.position.set(0, L.railTopY, 0);
    animGroup.add(railTop);

    const railBot = markNamedPart(makeMesh('fence_rail_bot', railGeo, matTrim));
    railBot.position.set(0, L.railBotY, 0);
    animGroup.add(railBot);

    if (topTrimStyle === 'ranch_rail') {
        const railMid = markNamedPart(makeMesh('fence_rail_mid', railGeo, matTrim));
        railMid.position.set(0, L.railMidY, 0);
        animGroup.add(railMid);
    }
    railGeo.dispose();

    if (topTrimStyle === 'flat_plank') {
        const topCapGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(L.fenceW, 0.048, L.railD + 0.044, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })
        );
        const topCap = markNamedPart(makeMesh('fence_top_cap_rail', topCapGeo, matTrim));
        topCap.position.set(0, L.picketTopY + 0.016, 0.014);
        animGroup.add(topCap);
        topCapGeo.dispose();
    }

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.railH + 0.022, L.railD + 0.024, 0.008, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.016, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const bracketRows = [
        ['t', L.railTopY],
        ['b', L.railBotY]
    ];
    for (const [rTag, ry] of bracketRows) {
        for (const sgn of [-1, 1]) {
            const sTag = sgn < 0 ? 'l' : 'r';
            const bx = sgn * (L.postX - L.postW * 0.5 - 0.026);
            const br = makeMesh(`iron_bracket_${rTag}${sTag}`, bracketGeo, matIron);
            br.position.set(bx, ry, 0);
            animGroup.add(br);

            for (const zSgn of [-1, 1]) {
                const bolt = makeMesh(`bracket_bolt_${rTag}${sTag}_${zSgn > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
                bolt.position.set(bx, ry, zSgn * (L.railD * 0.5 + 0.014));
                animGroup.add(bolt);
            }
        }
    }
    bracketGeo.dispose();

    const picketZ = L.railD * 0.5 + L.picketD * 0.5 - 0.008;
    const picketSpan = L.picketSpanHalf * 2;
    const slotW = picketSpan / picketCount;
    const picketW = Math.min(0.165, slotW * 0.78);
    const picketH = L.picketTopY - L.picketBotY;

    if (topTrimStyle === 'ranch_rail') {
        const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, L.railTopY - L.railBotY + L.railH, L.railD + 0.022, 0.010, 2, L.smooth));
        const mullion = markNamedPart(makeMesh('fence_center_mullion', mullionGeo, matWood));
        mullion.position.set(0, (L.railTopY + L.railBotY) * 0.5, 0);
        animGroup.add(mullion);
        mullionGeo.dispose();

        const battenW = Math.min(0.082, slotW * 0.46);
        const battenH = L.railTopY - L.railBotY + 0.08;
        const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(battenW, battenH, L.picketD, 0.008, 1, L.smooth));
        for (let i = 0; i < picketCount; i++) {
            const px = -L.picketSpanHalf + slotW * (i + 0.5);
            const tiltZ = (rand() - 0.5) * 0.035;
            const batten = makeMesh(`fence_picket_${i + 1}`, battenGeo, matWood);
            batten.position.set(px, (L.railTopY + L.railBotY) * 0.5, picketZ);
            batten.rotation.z = tiltZ;
            animGroup.add(batten);
        }
        battenGeo.dispose();

        makeStrutBetween(
            'fence_ranch_brace_l',
            [-L.postX + 0.07, L.railBotY, -L.railD * 0.5 - 0.014],
            [-0.03, L.railTopY, -L.railD * 0.5 - 0.014],
            [0.024, 0.024], matTrim, { embed: 0.016, radialSeg: 6, parent: animGroup }
        );
        makeStrutBetween(
            'fence_ranch_brace_r',
            [L.postX - 0.07, L.railBotY, -L.railD * 0.5 - 0.014],
            [0.03, L.railTopY, -L.railD * 0.5 - 0.014],
            [0.024, 0.024], matTrim, { embed: 0.016, radialSeg: 6, parent: animGroup }
        );
    } else {
        const hw = picketW * 0.5;
        const shoulderY = picketH - Math.min(0.11, picketW * 0.68);
        const picketGeo = topTrimStyle === 'pointed_picket'
            ? bakeConvexEdgeHighlight(makeBeveledExtrude([
                [-hw, 0], [hw, 0], [hw, shoulderY], [0, picketH], [-hw, shoulderY]
            ], L.picketD, 0.007, { axis: 'z', cornerRadius: 0.008, bevelSegments: 2 }))
            : bakeConvexEdgeHighlight(makeRoundedBox(picketW, picketH, L.picketD, 0.009, 2, L.smooth));

        for (let i = 0; i < picketCount; i++) {
            const px = -L.picketSpanHalf + slotW * (i + 0.5);
            const hJitter = (rand() - 0.5) * 0.022;
            const tiltZ = (rand() - 0.5) * 0.042;
            const tiltY = (rand() - 0.5) * 0.035;
            const picket = makeMesh(`fence_picket_${i + 1}`, picketGeo, matWood);
            if (topTrimStyle === 'pointed_picket') {
                picket.position.set(px, L.picketBotY + hJitter, picketZ);
            } else {
                picket.position.set(px, L.picketBotY + picketH * 0.5 + hJitter * 0.4, picketZ);
            }
            picket.rotation.set(0, tiltY, tiltZ);
            animGroup.add(picket);

            if (i === 0 || i === picketCount - 1 || i === Math.floor(picketCount * 0.5)) {
                const nailTop = makeMesh(`picket_nail_t_${i + 1}`, boltGeo, matIron);
                nailTop.position.set(px, L.railTopY, picketZ + L.picketD * 0.5 + 0.002);
                animGroup.add(nailTop);
            }
        }
        picketGeo.dispose();

        makeStrutBetween(
            'fence_rear_brace',
            [-L.postX + 0.08, L.railBotY, -L.railD * 0.5 - 0.014],
            [L.postX - 0.08, L.railTopY, -L.railD * 0.5 - 0.014],
            [0.026, 0.026], matTrim, { embed: 0.016, radialSeg: 6, parent: animGroup }
        );
    }
    boltGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.007, 1, 2.5));
    const plaqueBoard = markNamedPart(makeMesh('fence_plaque_board', plaqueGeo, matTrim));
    plaqueBoard.position.set(L.postX, L.fenceH * 0.58, L.postD * 0.5 + L.plaqueD * 0.5 - 0.006);
    animGroup.add(plaqueBoard);
    plaqueGeo.dispose();

    mountSurfaceDecal('fence_plaque_decal', plaqueBoard, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const cobbleGeo = makeSmoothBlob(0.068, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.2, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.0, seed: 17 });
    const cobblePositions = [
        [-L.postX + 0.14, 0.028, 0.09, 0.25],
        [-L.postX + 0.15, 0.024, -0.08, -0.4],
        [L.postX - 0.14, 0.028, 0.08, 0.55],
        [L.postX - 0.13, 0.024, -0.09, -0.2]
    ];
    for (let i = 0; i < cobblePositions.length; i++) {
        const [cx, cy, cz, ry] = cobblePositions[i];
        const rock = makeMesh(`fence_foot_stone_${i + 1}`, cobbleGeo, matStone);
        rock.position.set(cx, cy, cz);
        rock.rotation.y = ry;
        animGroup.add(rock);
    }
    cobbleGeo.dispose();

    const tuftL = makeGroundFoliageClump('fence_grass_tuft_l', matGrass, { blades: 6, width: 0.042, height: 0.15, tiltDeg: 20 });
    tuftL.position.set(-L.postX + 0.20, 0.0, 0.06);
    animGroup.add(tuftL);

    const tuftR = makeGroundFoliageClump('fence_grass_tuft_r', matGrass, { blades: 5, width: 0.038, height: 0.13, tiltDeg: 18 });
    tuftR.position.set(L.postX - 0.19, 0.0, -0.06);
    animGroup.add(tuftR);

    if (hasPostLantern) {
        const lx = -L.postX;
        const armY = L.fenceH - 0.08;
        const lanZ = L.postD * 0.5 + 0.145;

        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.15, 0.024, 0.007, 1, 2.5));
        const plate = markNamedPart(makeMesh('lantern_wall_plate', plateGeo, matIron));
        plate.position.set(lx, armY - 0.04, L.postD * 0.5 + 0.006);
        animGroup.add(plate);
        plateGeo.dispose();

        makeStrutBetween(
            'lantern_bracket_arm',
            [lx, armY, L.postD * 0.5],
            [lx, armY, lanZ + 0.015],
            [0.014, 0.014], matIron, { embed: 0.014, radialSeg: 6, parent: animGroup }
        );
        makeStrutBetween(
            'lantern_bracket_brace',
            [lx, armY - 0.10, L.postD * 0.5],
            [lx, armY, lanZ - 0.04],
            [0.011, 0.011], matIron, { embed: 0.014, radialSeg: 6, parent: animGroup }
        );

        const lanTopY = armY - 0.032;
        const lanH = 0.165;
        const lanCenterY = lanTopY - lanH * 0.5 - 0.018;

        const lanCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118, 0.042, 0.118, 0.010, 2, 2.4, 0.45));
        const lanCap = markNamedPart(makeMesh('lantern_cap', lanCapGeo, matIron));
        lanCap.position.set(lx, lanTopY, lanZ);
        animGroup.add(lanCap);
        lanCapGeo.dispose();

        const lanBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.106, 0.028, 0.106, 0.008, 1, 2.5));
        const lanBase = makeMesh('lantern_base', lanBaseGeo, matIron);
        lanBase.position.set(lx, lanCenterY - lanH * 0.5, lanZ);
        animGroup.add(lanBase);
        lanBaseGeo.dispose();

        const lanGlassGeo = makeRoundedBox(0.088, lanH - 0.016, 0.088, 0.010, 1, 2.4);
        const lanGlass = markNamedPart(makeMesh('lantern_glass', lanGlassGeo, matGlass, false));
        lanGlass.position.set(lx, lanCenterY, lanZ);
        animGroup.add(lanGlass);
        lanGlassGeo.dispose();

        const lanCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.032, 0));
        const lanCore = markNamedPart(makeMesh('lantern_flame_core', lanCoreGeo, matGlow, false));
        lanCore.position.set(lx, lanCenterY - 0.006, lanZ);
        animGroup.add(lanCore);
        lanCoreGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.postD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}