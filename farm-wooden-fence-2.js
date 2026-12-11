// Asset: farm_wooden_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.000m rustic farm wooden fence with interchangeable rail/picket structures, stone footings, and optional lantern & farm sign.

export const meta = {
    id: 'farm_wooden_fence',
    name: 'Farm Wooden Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_wall'],
    sceneTags: ['farm', 'wooden', 'fence', 'boundary', 'modular', 'rustic', 'cozy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_cedar', options: ['warm_cedar', 'weathered_barn', 'whitewash_picket'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.24, min: 0.96, max: 1.56, step: 0.12 },
        railStyle: { type: 'select', group: 'structure', default: 'cross_brace', options: ['cross_brace', 'double_rail', 'picket_slats'] },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cedar Ranch Cross-Brace', values: { colorway: 'warm_cedar', accentColor: '', fenceHeight: 1.24, railStyle: 'cross_brace', hasLanternPost: true, nightMode: false } },
        compact_min: { label: 'Low Split-Rail Bare', values: { colorway: 'warm_cedar', accentColor: '', fenceHeight: 0.96, railStyle: 'double_rail', hasLanternPost: false, nightMode: false } },
        grand_max: { label: 'Tall Barn Picket Fence', values: { colorway: 'weathered_barn', accentColor: '', fenceHeight: 1.56, railStyle: 'picket_slats', hasLanternPost: true, nightMode: false } },
        night_or_state: { label: 'Lantern-Lit Night Fence', values: { colorway: 'warm_cedar', accentColor: '#FF9E2C', fenceHeight: 1.32, railStyle: 'cross_brace', hasLanternPost: true, nightMode: true } },
        alt_silhouette: { label: 'Whitewash Garden Picket', values: { colorway: 'whitewash_picket', accentColor: '#FFE082', fenceHeight: 1.08, railStyle: 'picket_slats', hasLanternPost: false, nightMode: false } }
    },
    relatedAssets: ['farm_wooden_gate', 'wooden_barn_silo', 'rustic_hay_wagon', 'stone_well_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeGroundFoliageClump, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_cedar', 'weathered_barn', 'whitewash_picket'], 'warm_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 0.96, 1.56, 1.24);
    const railStyle = pick(options.railStyle, ['cross_brace', 'double_rail', 'picket_slats'], 'cross_brace');
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, railStyle, hasLanternPost, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_cedar: {
            woodMain: '#9C6B3F', woodDark: '#6E4726', stone: '#7C828C',
            iron: '#363D46', brass: '#D4A24C', grass: '#56A846',
            signBg: '#8A5C34', signText: '#FFF6E5', glow: '#FF9E2C'
        },
        weathered_barn: {
            woodMain: '#7D5B43', woodDark: '#4F392A', stone: '#6D737C',
            iron: '#2F353D', brass: '#C69648', grass: '#4A8E42',
            signBg: '#6B4832', signText: '#F5E7CE', glow: '#FFB14A'
        },
        whitewash_picket: {
            woodMain: '#EDE6D8', woodDark: '#B8A892', stone: '#878E96',
            iron: '#3E4650', brass: '#D8AB52', grass: '#5EB34C',
            signBg: '#D8CBB8', signText: '#4A3624', glow: '#FFE082'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        spanW: 2.0,
        fenceH: fenceHeight,
        postX: 0.85,
        postW: 0.156,
        postD: 0.156,
        capW: 0.196,
        capH: 0.056,
        footW: 0.224,
        footH: 0.14,
        railH: 0.108,
        railD: 0.068,
        railTopY: fenceHeight * 0.78,
        railMidY: fenceHeight * 0.50,
        railBotY: Math.max(0.26, fenceHeight * 0.25),
        picketW: 0.118,
        picketD: 0.028,
        picketCount: 7,
        braceW: 0.072,
        braceD: 0.026,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4)
    });

    const aoRange = [0, L.fenceH + L.capH + 0.08];
    const matWood = makeMat('mat_fence_wood', 'wood_natural', {
        color: pal.woodMain, roughness: 0.74, metalness: 0.02, aoYRange: aoRange
    });
    const matWoodDark = makeMat('mat_fence_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, aoYRange: aoRange
    });
    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: aoRange
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGrass = makeMat('mat_fence_grass', 'cloth_accent', {
        color: pal.grass, roughness: 0.66, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#CFEBF7', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const signDecalMat = makeCanvasDecal('mat_farm_sign_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(4, 4, w - 8, h - 8);
        ctx.strokeStyle = pal.woodDark;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.signText;
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SUNNY FARM', w * 0.5, h * 0.44, w - 36);
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('EST. 1924', w * 0.5, h * 0.74, w - 56);
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02, transparent: true, alphaTest: 0.1 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_wood) matByName.mat_fence_wood.color.set(p.woodMain);
        if (matByName.mat_fence_wood_dark) matByName.mat_fence_wood_dark.color.set(p.woodDark);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_grass) matByName.mat_fence_grass.color.set(p.grass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    // 1. Primary Structural Fence Posts, Stone Footings & Chamfered Caps (strictly within |x| <= 0.962m)
    const postBodyH = L.fenceH - L.footH + 0.02;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postBodyH, L.postD, 0.016, 2, L.smooth));
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footW, 0.018, 2, 2.3, 0.88));
    const collarGeo = makeRoundedBox(L.postW + 0.032, 0.044, L.postD + 0.032, 0.010, 1, 2.5);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capW, 0.012, 2, 2.4, 0.72));
    const finialGeo = makeLatheProfile([
        [0, 0], [0.036, 0], [0.042, 0.014], [0.026, 0.032], [0.030, 0.046], [0, 0.056]
    ], 10);
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.016, 0.046, L.postD + 0.016, 0.006, 1, 2.6));
    const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.011, 0.011, 0.024, 6));
    boltGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const footing = markNamedPart(makeMesh(`post_footing_${tag}`, footGeo, matStone));
        footing.position.set(px, L.footH * 0.5, 0);
        animGroup.add(footing);

        const collar = makeMesh(`post_collar_${tag}`, collarGeo, matWoodDark);
        collar.position.set(px, L.footH + 0.018, 0);
        animGroup.add(collar);

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matWood));
        post.position.set(px, L.footH - 0.02 + postBodyH * 0.5, 0);
        animGroup.add(post);

        const cap = markNamedPart(makeMesh(`post_cap_${tag}`, capGeo, matWoodDark));
        cap.position.set(px, L.fenceH + L.capH * 0.5 - 0.008, 0);
        animGroup.add(cap);

        const finial = makeMesh(`post_finial_${tag}`, finialGeo, matBrass);
        finial.position.set(px, L.fenceH + L.capH - 0.014, 0);
        animGroup.add(finial);

        const bandTop = makeMesh(`post_band_top_${tag}`, bandGeo, matIron);
        bandTop.position.set(px, L.railTopY, 0);
        const bandBot = makeMesh(`post_band_bot_${tag}`, bandGeo, matIron);
        bandBot.position.set(px, L.railBotY, 0);
        animGroup.add(bandTop, bandBot);

        for (const [rzTag, rzSign] of [['f', 1], ['b', -1]]) {
            const boltTop = makeMesh(`post_bolt_top_${tag}_${rzTag}`, boltGeo, matBrass);
            boltTop.position.set(px, L.railTopY, rzSign * (L.postD * 0.5 + 0.012));
            const boltBot = makeMesh(`post_bolt_bot_${tag}_${rzTag}`, boltGeo, matBrass);
            boltBot.position.set(px, L.railBotY, rzSign * (L.postD * 0.5 + 0.012));
            animGroup.add(boltTop, boltBot);
        }
    }
    postGeo.dispose();
    footGeo.dispose();
    collarGeo.dispose();
    capGeo.dispose();
    finialGeo.dispose();
    bandGeo.dispose();
    boltGeo.dispose();

    // 2. Seamless 2.000m Horizontal Rails (flatAxes: ['x'] locks x = ±1.000m mating faces)
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, L.railH, L.railD, 0.010, {
        segments: 2, smoothness: L.smooth, flatAxes: ['x']
    }));
    const railTop = markNamedPart(makeMesh('fence_rail_top', railGeo, matWood));
    railTop.position.set(0, L.railTopY, 0);
    const railBot = markNamedPart(makeMesh('fence_rail_bot', railGeo, matWood));
    railBot.position.set(0, L.railBotY, 0);
    animGroup.add(railTop, railBot);

    if (railStyle === 'double_rail') {
        const railMid = markNamedPart(makeMesh('fence_rail_mid', railGeo, matWoodDark));
        railMid.position.set(0, L.railMidY, 0);
        animGroup.add(railMid);
    }
    railGeo.dispose();

    // 3. Structural Bay Fill (cross_brace | picket_slats | double_rail center stanchion)
    if (railStyle === 'cross_brace') {
        const innerHalfX = L.postX - L.postW * 0.5 + 0.014;
        const innerSpanX = innerHalfX * 2;
        const innerSpanY = L.railTopY - L.railBotY;
        const diagLen = Math.hypot(innerSpanX, innerSpanY) - 0.04;
        const diagAngle = Math.atan2(innerSpanY, innerSpanX);
        const midY = (L.railTopY + L.railBotY) * 0.5;
        const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(diagLen, L.braceW, L.braceD, 0.008, 1, 2.4));

        const braceA = markNamedPart(makeMesh('fence_brace_diag_a', braceGeo, matWoodDark));
        braceA.position.set(0, midY, 0.015);
        braceA.rotation.z = diagAngle;
        const braceB = markNamedPart(makeMesh('fence_brace_diag_b', braceGeo, matWoodDark));
        braceB.position.set(0, midY, -0.015);
        braceB.rotation.z = -diagAngle;
        animGroup.add(braceA, braceB);
        braceGeo.dispose();

        const xPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.14, 0.072, 0.012, 1, 2.5));
        const xPlate = markNamedPart(makeMesh('brace_center_plate', xPlateGeo, matIron));
        xPlate.position.set(0, midY, 0);
        xPlate.rotation.z = Math.PI * 0.25;
        animGroup.add(xPlate);
        xPlateGeo.dispose();

        const centerStudGeo = makeFaceted(new THREE.CylinderGeometry(0.015, 0.015, 0.088, 6));
        centerStudGeo.rotateX(Math.PI * 0.5);
        const centerStud = makeMesh('brace_center_bolt', centerStudGeo, matBrass);
        centerStud.position.set(0, midY, 0);
        animGroup.add(centerStud);
        centerStudGeo.dispose();
    } else if (railStyle === 'picket_slats') {
        const picketH = L.fenceH * 0.84;
        const halfW = L.picketW * 0.5;
        const tipDrop = 0.085;
        const picketProfile = [
            [-halfW, 0],
            [halfW, 0],
            [halfW, picketH - tipDrop],
            [0, picketH],
            [-halfW, picketH - tipDrop]
        ];
        const picketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(picketProfile, L.picketD, 0.006, {
            axis: 'z', cornerRadius: 0.008, bevelSegments: 1
        }));
        const nailGeo = makeFaceted(new THREE.CylinderGeometry(0.008, 0.008, 0.016, 6));
        nailGeo.rotateX(Math.PI * 0.5);

        const startX = -0.66;
        const stepX = (0.66 * 2) / (L.picketCount - 1);
        const picketZ = L.railD * 0.5 + L.picketD * 0.5 - 0.006;
        const picketBaseY = Math.max(0.08, L.railBotY - 0.12);

        for (let i = 0; i < L.picketCount; i++) {
            const px = startX + i * stepX;
            const microTilt = (rand() - 0.5) * 0.036;
            const picket = makeMesh(`fence_picket_${i + 1}`, picketGeo, i % 2 === 0 ? matWood : matWoodDark);
            picket.position.set(px, picketBaseY, picketZ);
            picket.rotation.z = microTilt;
            animGroup.add(picket);

            const nailTop = makeMesh(`picket_nail_top_${i + 1}`, nailGeo, matIron);
            nailTop.position.set(px, L.railTopY, picketZ + L.picketD * 0.5 + 0.004);
            const nailBot = makeMesh(`picket_nail_bot_${i + 1}`, nailGeo, matIron);
            nailBot.position.set(px, L.railBotY, picketZ + L.picketD * 0.5 + 0.004);
            animGroup.add(nailTop, nailBot);
        }
        picketGeo.dispose();
        nailGeo.dispose();
    } else {
        const stanchionH = L.railTopY - L.railBotY + L.railH + 0.06;
        const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096, stanchionH, L.railD + 0.024, 0.010, 2, 2.4));
        const stanchion = markNamedPart(makeMesh('fence_center_stanchion', stanchionGeo, matWoodDark));
        stanchion.position.set(0, (L.railTopY + L.railBotY) * 0.5, 0);
        animGroup.add(stanchion);
        stanchionGeo.dispose();
    }

    // 4. Ground Pebbles & Stylized Grass Clumps Around Stone Footings (strictly inside |x| <= 0.96m)
    const pebbleSpots = [
        [-0.72, 0.032, 0.10, 0.055],
        [-0.93, 0.026, -0.09, 0.044],
        [0.71, 0.030, -0.10, 0.052],
        [0.92, 0.028, 0.09, 0.046]
    ];
    for (let i = 0; i < pebbleSpots.length; i++) {
        const [sx, sy, sz, sr] = pebbleSpots[i];
        const pebbleGeo = makeSmoothBlob(sr, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: 0.68, scaleZ: 0.95, seed: i * 19 + 7 });
        const pebble = makeMesh(`footing_pebble_${i + 1}`, pebbleGeo, matStone);
        pebble.position.set(sx, sy, sz);
        pebble.rotation.y = rand() * Math.PI * 2;
        animGroup.add(pebble);
        pebbleGeo.dispose();
    }

    const grassL = makeGroundFoliageClump('grass_tuft_l', matGrass, { blades: 6, width: 0.036, height: 0.14, tiltDeg: 22 });
    grassL.position.set(0.68, 0.0, 0.11);
    const grassR = makeGroundFoliageClump('grass_tuft_r', matGrass, { blades: 5, width: 0.034, height: 0.12, tiltDeg: 24 });
    grassR.position.set(-0.69, 0.0, -0.11);
    animGroup.add(grassL, grassR);

    // 5. Optional Asymmetric Farm Lantern (Left Post) & Wooden Farm Signboard (Right Bay)
    if (hasLanternPost) {
        const hookY = L.fenceH - 0.08;
        const hookPts = [
            [L.postX, hookY - 0.10, L.postD * 0.5 - 0.01],
            [L.postX, hookY + 0.02, L.postD * 0.5 + 0.10],
            [L.postX, hookY + 0.12, L.postD * 0.5 + 0.22],
            [L.postX, hookY + 0.06, L.postD * 0.5 + 0.25]
        ];
        const hookGeo = makeTaperedTube(hookPts, [0.014, 0.012, 0.010, 0.008], { tubularSeg: 12, radialSeg: 7, capEnds: true });
        const hookMesh = markNamedPart(makeMesh('lantern_hook_arm', hookGeo, matIron));
        animGroup.add(hookMesh);
        hookGeo.dispose();

        makeStrutBetween('lantern_hook_brace',
            [L.postX, hookY - 0.16, L.postD * 0.5 - 0.01],
            [L.postX, hookY + 0.05, L.postD * 0.5 + 0.15],
            0.009, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup }
        );

        const lx = L.postX;
        const lz = L.postD * 0.5 + 0.25;
        const lTopY = hookY + 0.04;

        const roofGeo = makeLatheProfile([
            [0, 0], [0.072, 0], [0.068, 0.014], [0.036, 0.048], [0.018, 0.062], [0, 0.068]
        ], 10);
        const lanternRoof = markNamedPart(makeMesh('lantern_hood', roofGeo, matIron));
        lanternRoof.position.set(lx, lTopY - 0.064, lz);
        animGroup.add(lanternRoof);
        roofGeo.dispose();

        const baseGeo = makeLatheProfile([
            [0, 0], [0.022, 0.008], [0.062, 0.028], [0.066, 0.044], [0, 0.044]
        ], 10);
        const lanternBase = makeMesh('lantern_base', baseGeo, matIron);
        lanternBase.position.set(lx, lTopY - 0.228, lz);
        animGroup.add(lanternBase);
        baseGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, 0], [0.048, 0], [0.054, 0.064], [0.048, 0.128], [0, 0.128]
        ], 10);
        const lanternGlass = makeMesh('lantern_glass', glassGeo, matGlass, false);
        lanternGlass.position.set(lx, lTopY - 0.188, lz);
        animGroup.add(lanternGlass);
        glassGeo.dispose();

        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.028, 0));
        const lanternCore = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matGlow, false));
        lanternCore.position.set(lx, lTopY - 0.124, lz);
        animGroup.add(lanternCore);
        coreGeo.dispose();

        for (let r = 0; r < 4; r++) {
            const ang = (r / 4) * Math.PI * 2 + Math.PI * 0.25;
            const rx = lx + Math.cos(ang) * 0.058;
            const rz = lz + Math.sin(ang) * 0.058;
            makeStrutBetween(`lantern_rib_${r + 1}`,
                [rx, lTopY - 0.190, rz], [rx, lTopY - 0.058, rz],
                0.0055, matBrass, { embed: 0.008, radialSeg: 5, parent: animGroup }
            );
        }

        // Hanging rustic wooden farm signboard on right-side bay
        const signX = -0.34;
        const signZ = railStyle === 'picket_slats' ? (L.railD * 0.5 + L.picketD + 0.036) : (L.railD * 0.5 + 0.038);
        const signY = L.railTopY - 0.17;
        const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.22, 0.026, 0.008, 1, 2.4));
        const signMesh = markNamedPart(makeMesh('farm_sign_board', signGeo, matWood));
        signMesh.position.set(signX, signY, signZ);
        animGroup.add(signMesh);
        signGeo.dispose();

        mountSurfaceDecal('farm_sign_decal', signMesh, signDecalMat, [0.42, 0.19], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        for (const sgn of [-1, 1]) {
            const hx = signX + sgn * 0.15;
            makeStrutBetween(`sign_hanger_${sgn > 0 ? 'l' : 'r'}`,
                [hx, L.railTopY + 0.01, signZ - 0.02],
                [hx, signY + 0.10, signZ],
                0.007, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // 6. Standard 2m Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}