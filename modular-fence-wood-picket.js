// Asset: modular_fence_wood_picket | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (fence_railing_barrier) | Rig: static_diorama | Grid: 2.000m locked
// Features: Flush 2m x-mating rails, inset posts/plinths/caps, 3 picket profiles, wrought-iron hardware, optional post lantern

export const meta = {
    id: 'modular_fence_wood_picket',
    name: 'Modular Wood Picket Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'boundary_barrier', 'tiling_fence'],
    sceneTags: ['fence', 'picket', 'wood', 'modular', 'garden', 'village', 'boundary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'white_cottage', options: ['white_cottage', 'warm_cedar', 'weathered_barn'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.25, min: 1.0, max: 1.6, step: 0.05 },
        picketCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'pointed_classic', options: ['pointed_classic', 'scalloped_arch', 'flat_ranch'] },
        hasPostLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Classic White Picket',
            values: { colorway: 'white_cottage', accentColor: '', fenceHeight: 1.25, picketCount: 7, topTrimStyle: 'pointed_classic', hasPostLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Cedar Border',
            values: { colorway: 'warm_cedar', accentColor: '', fenceHeight: 1.0, picketCount: 5, topTrimStyle: 'flat_ranch', hasPostLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Estate Picket',
            values: { colorway: 'white_cottage', accentColor: '', fenceHeight: 1.6, picketCount: 9, topTrimStyle: 'pointed_classic', hasPostLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Dusk',
            values: { colorway: 'warm_cedar', accentColor: '#FF9E2C', fenceHeight: 1.3, picketCount: 7, topTrimStyle: 'scalloped_arch', hasPostLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Weathered Ranch Fence',
            values: { colorway: 'weathered_barn', accentColor: '#4A8C5E', fenceHeight: 1.15, picketCount: 7, topTrimStyle: 'flat_ranch', hasPostLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_fence_wood_gate', 'modular_fence_wood_corner', 'modular_fence_stone_wall', 'stylized_garden_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['white_cottage', 'warm_cedar', 'weathered_barn'], 'white_cottage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.0, 1.6, 1.25);
    const picketCount = clampInt(options.picketCount, 5, 9, 7);
    const topTrimStyle = pick(options.topTrimStyle, ['pointed_classic', 'scalloped_arch', 'flat_ranch'], 'pointed_classic');
    const hasPostLantern = options.hasPostLantern !== undefined ? Boolean(options.hasPostLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, picketCount, topTrimStyle, hasPostLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        white_cottage: {
            picket: '#F2EDE2',
            post: '#DDD4C3',
            rail: '#D4C9B6',
            stone: '#7E858E',
            iron: '#343B44',
            foliage: '#4E9A44',
            plaqueBg: '#3A424C',
            plaqueInk: '#F5E6C4',
            flame: '#FF9E2C'
        },
        warm_cedar: {
            picket: '#A66D3F',
            post: '#7D4F2B',
            rail: '#8B5932',
            stone: '#777D84',
            iron: '#2E343C',
            foliage: '#468C3E',
            plaqueBg: '#4C331E',
            plaqueInk: '#F3D6A4',
            flame: '#FF9E2C'
        },
        weathered_barn: {
            picket: '#8A8074',
            post: '#655D54',
            rail: '#71685E',
            stone: '#6B7178',
            iron: '#3A3E44',
            foliage: '#568049',
            plaqueBg: '#36322E',
            plaqueInk: '#DCD5C8',
            flame: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.white_cottage;
    const flameHex = resolveHex(accentColor, pal.flame);
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

    const L = strictLayout({
        tileW: 2.0,
        fenceH: fenceHeight,
        postH: fenceHeight + 0.14,
        postW: 0.14,
        postD: 0.14,
        postX: 0.89,
        plinthW: 0.184,
        plinthH: 0.14,
        plinthD: 0.184,
        collarW: 0.162,
        collarH: 0.042,
        collarD: 0.162,
        capW: 0.182,
        capH: 0.052,
        capD: 0.182,
        railH: 0.088,
        railD: 0.054,
        railZ: -0.012,
        railLowY: fenceHeight * 0.27,
        railHighY: fenceHeight * 0.74,
        picketD: 0.032,
        picketZ: 0.022,
        picketBotY: 0.065,
        spanInnerW: 1.56,
        totalH: fenceHeight + 0.26,
        rBolt: 0.011,
        rFinial: 0.044,
        rLantern: 0.068,
        rBulb: 0.028
    });

    const matPicket = makeMat('mat_fence_picket', 'wood_natural', {
        color: pal.picket,
        roughness: 0.72,
        metalness: 0.02,
        aoYRange: [0, L.totalH],
        microTexture: true,
        microKind: 'wood',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matPost = makeMat('mat_fence_post', 'secondary_trim', {
        color: pal.post,
        roughness: 0.76,
        metalness: 0.03,
        aoYRange: [0, L.totalH],
        microTexture: true,
        microKind: 'wood',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRail = makeMat('mat_fence_rail', 'wood_natural', {
        color: pal.rail,
        roughness: 0.78,
        metalness: 0.02,
        aoYRange: [0, L.totalH],
        microTexture: true,
        microKind: 'wood'
    });
    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        aoYRange: [0, L.totalH],
        microTexture: true,
        microKind: 'stone'
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matFoliage = makeMat('mat_fence_foliage', 'cloth_accent', {
        color: pal.foliage,
        roughness: 0.82,
        metalness: 0.01
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#D8F1FF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matFlame = makeMat('mat_lantern_core', 'emissive_core', {
        color: flameHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const plaqueMat = makeCanvasDecal('mat_fence_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.plaqueInk;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.plaqueInk;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOT 12', w * 0.5, h * 0.42, w - 44);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('OAK LANE', w * 0.5, h * 0.72, w - 44);
    }, { width: 256, height: 192, roughness: 0.55, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.white_cottage;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_fence_picket) matByName.mat_fence_picket.color.set(p.picket);
        if (matByName.mat_fence_post) matByName.mat_fence_post.color.set(p.post);
        if (matByName.mat_fence_rail) matByName.mat_fence_rail.color.set(p.rail);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_foliage) matByName.mat_fence_foliage.color.set(p.foliage);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(f);
            setDayEmissive(matByName.mat_lantern_core, f, 0.25);
            setNightEmissive(matByName.mat_lantern_core, f, 1.55);
        }
    });

    // Primary: Exact 2.000m flush horizontal mating rails (flat x = ±1.000m)
    const railGeo = makeRoundedBox(L.tileW, L.railH, L.railD, 0.008, {
        segments: 1,
        smoothness: smoothVal,
        flatAxes: ['x']
    });
    const railLow = markNamedPart(makeMesh('fence_rail_lower', railGeo, matRail));
    railLow.position.set(0, L.railLowY, L.railZ);
    const railHigh = markNamedPart(makeMesh('fence_rail_upper', railGeo, matRail));
    railHigh.position.set(0, L.railHighY, L.railZ);
    animGroup.add(railLow, railHigh);
    railGeo.dispose();

    // Primary: End posts, stone plinths, decorative collars, caps, and finials (inset |x| <= 0.982m)
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH - L.plinthH + 0.02, L.postD, 0.012, 2, smoothVal));
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014, 2, 2.35, 0.94));
    const collarGeo = makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.009, 1, smoothVal);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.011, 2, smoothVal, 0.90));

    let finialGeo;
    if (topTrimStyle === 'pointed_classic') {
        finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rFinial * 0.95, 0], [L.rFinial * 0.65, 0.018],
            [L.rFinial * 1.0, 0.048], [L.rFinial * 0.72, 0.082],
            [L.rFinial * 0.24, 0.106], [0, 0.118]
        ], 10));
    } else if (topTrimStyle === 'scalloped_arch') {
        finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rFinial * 0.90, 0], [L.rFinial * 0.55, 0.016],
            [L.rFinial * 0.98, 0.052], [L.rFinial * 0.85, 0.084],
            [L.rFinial * 0.42, 0.102], [0, 0.108]
        ], 12));
    } else {
        finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.036, 0.11, 0.009, 1, 2.5, 0.82));
    }

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, L.railH + 0.024, L.railD + 0.022, 0.006, 1, 2.6));
    let leftPostMesh = null;

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const plinth = markNamedPart(makeMesh(`post_plinth_${tag}`, plinthGeo, matStone));
        plinth.position.set(px, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matPost));
        post.position.set(px, L.plinthH - 0.01 + (L.postH - L.plinthH + 0.02) * 0.5, 0);
        animGroup.add(post);
        if (sgn < 0) leftPostMesh = post;

        const collar = makeMesh(`post_collar_${tag}`, collarGeo, matPost);
        collar.position.set(px, L.postH - 0.065, 0);
        animGroup.add(collar);

        const cap = markNamedPart(makeMesh(`post_cap_${tag}`, capGeo, matPicket));
        cap.position.set(px, L.postH + L.capH * 0.5 - 0.008, 0);
        animGroup.add(cap);

        const finial = makeMesh(`post_finial_${tag}`, finialGeo, matPicket);
        const finialBaseY = L.postH + L.capH - 0.014;
        finial.position.set(px, topTrimStyle === 'flat_ranch' ? finialBaseY + 0.016 : finialBaseY, 0);
        animGroup.add(finial);

        // Wrought-iron rail-to-post brackets (inboard side of each post)
        const bx = px - sgn * (L.postW * 0.5 + 0.028);
        const brkLow = makeMesh(`rail_bracket_low_${tag}`, bracketGeo, matIron);
        brkLow.position.set(bx, L.railLowY, L.railZ);
        const brkHigh = makeMesh(`rail_bracket_high_${tag}`, bracketGeo, matIron);
        brkHigh.position.set(bx, L.railHighY, L.railZ);
        animGroup.add(brkLow, brkHigh);

        // Ground foliage tufts tucked cleanly at plinth corners (|x| <= 0.96m)
        const clump = makeGroundFoliageClump(`base_foliage_${tag}`, matFoliage, {
            blades: 6,
            width: 0.055,
            height: 0.11,
            tiltDeg: 28
        });
        clump.position.set(px - sgn * 0.085, 0.0, sgn < 0 ? 0.095 : -0.095);
        clump.rotation.y = rand() * Math.PI;
        animGroup.add(clump);
    }

    postGeo.dispose();
    plinthGeo.dispose();
    collarGeo.dispose();
    capGeo.dispose();
    finialGeo.dispose();
    bracketGeo.dispose();

    // Secondary: Back-side diagonal timber brace & iron mounting plates for 360-degree visual polish
    const braceStart = [-L.postX + 0.09, L.railLowY + 0.01, L.railZ - L.railD * 0.5 - 0.014];
    const braceEnd = [L.postX - 0.09, L.railHighY - 0.01, L.railZ - L.railD * 0.5 - 0.014];
    const rearBrace = markNamedPart(makeStrutBetween('fence_rear_brace', braceStart, braceEnd, 0.026, matRail, {
        embed: 0.018,
        radialSeg: 6,
        parent: animGroup
    }));
    const bracePlateGeo = makeRoundedBox(0.08, 0.072, 0.024, 0.005, 1, 2.6);
    const bpL = makeMesh('rear_brace_plate_l', bracePlateGeo, matIron);
    bpL.position.set(braceStart[0], braceStart[1], braceStart[2] + 0.004);
    const bpR = makeMesh('rear_brace_plate_r', bracePlateGeo, matIron);
    bpR.position.set(braceEnd[0], braceEnd[1], braceEnd[2] + 0.004);
    animGroup.add(bpL, bpR);
    bracePlateGeo.dispose();

    // Primary: Sculpted wooden pickets with deterministic micro-variation and forged carriage bolts
    const stepX = L.spanInnerW / picketCount;
    const picketW = clamp(stepX * (topTrimStyle === 'flat_ranch' ? 0.78 : 0.68), 0.105, 0.21, 0.14);
    const halfPW = picketW * 0.5;
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.15, 0.016, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < picketCount; i++) {
        const u = picketCount > 1 ? i / (picketCount - 1) : 0.5;
        const px = -L.spanInnerW * 0.5 + stepX * (i + 0.5);
        const scallopLift = topTrimStyle === 'scalloped_arch' ? Math.sin(u * Math.PI) * 0.14 - 0.05 : 0;
        const jitterH = (rand() - 0.5) * 0.014;
        const pH = L.fenceH - L.picketBotY + scallopLift + jitterH;

        let pts;
        if (topTrimStyle === 'pointed_classic') {
            const shoulderY = pH - picketW * 0.62;
            pts = [
                [-halfPW, 0],
                [halfPW, 0],
                [halfPW, shoulderY],
                [0, pH],
                [-halfPW, shoulderY]
            ];
        } else if (topTrimStyle === 'scalloped_arch') {
            const shoulderY = pH - picketW * 0.52;
            pts = [
                [-halfPW, 0],
                [halfPW, 0],
                [halfPW, shoulderY],
                [halfPW * 0.68, pH - picketW * 0.16],
                [0, pH],
                [-halfPW * 0.68, pH - picketW * 0.16],
                [-halfPW, shoulderY]
            ];
        } else {
            const chamfer = picketW * 0.14;
            pts = [
                [-halfPW, 0],
                [halfPW, 0],
                [halfPW, pH - chamfer],
                [halfPW - chamfer, pH],
                [-halfPW + chamfer, pH],
                [-halfPW, pH - chamfer]
            ];
        }

        const picketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.picketD, 0.005, {
            axis: 'z',
            cornerRadius: 0.006,
            bevelSegments: 2
        }));
        const picket = markNamedPart(makeMesh(`fence_picket_${i + 1}`, picketGeo, matPicket));
        picket.position.set(px, L.picketBotY, L.picketZ);
        picket.rotation.z = (rand() - 0.5) * 0.028;
        picket.rotation.y = (rand() - 0.5) * 0.032;
        animGroup.add(picket);
        picketGeo.dispose();

        // Twin forged bolts pinning each picket to the upper and lower rails
        for (const [bTag, by] of [['low', L.railLowY], ['high', L.railHighY]]) {
            const bolt = makeMesh(`picket_bolt_${i + 1}_${bTag}`, boltGeo, matIron);
            bolt.position.set(px, by, L.picketZ + L.picketD * 0.5 + 0.002);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Tertiary: Lot plaque decal on unobstructed left post front face
    if (leftPostMesh) {
        mountSurfaceDecal('post_lot_plaque', leftPostMesh, plaqueMat, [0.095, 0.072], {
            face: '+z',
            surfaceOffset: 0.0045,
            offsetUV: [0, 0.02]
        });
    }

    // Secondary/Asymmetric Accent: Optional wrought-iron carriage lantern mounted forward (+Z) on right post
    if (hasPostLantern) {
        const lx = L.postX;
        const mountY = L.postH - 0.22;
        const armZ = L.postD * 0.5 + 0.145;

        const wallPlate = markNamedPart(makeMesh('lantern_wall_plate', makeRoundedBox(0.068, 0.15, 0.022, 0.006, 1, 2.6), matIron));
        wallPlate.position.set(lx, mountY, L.postD * 0.5 + 0.004);
        animGroup.add(wallPlate);

        makeStrutBetween('lantern_arm_top', [lx, mountY + 0.045, L.postD * 0.5], [lx, mountY + 0.045, armZ], 0.011, matIron, {
            embed: 0.012,
            radialSeg: 6,
            parent: animGroup
        });
        makeStrutBetween('lantern_arm_brace', [lx, mountY - 0.048, L.postD * 0.5], [lx, mountY + 0.042, armZ - 0.035], 0.009, matIron, {
            embed: 0.012,
            radialSeg: 6,
            parent: animGroup
        });

        const lanCenterY = mountY - 0.085;
        const lanRoofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 0.92, 0.024],
            [L.rLantern * 0.36, 0.062], [L.rLantern * 0.22, 0.082], [0, 0.092]
        ], 6));
        const lanRoof = markNamedPart(makeMesh('lantern_roof', lanRoofGeo, matIron));
        lanRoof.position.set(lx, lanCenterY + 0.056, armZ);
        animGroup.add(lanRoof);
        lanRoofGeo.dispose();

        const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rLantern * 0.32, 0.008], [L.rLantern * 0.88, 0.034], [0, 0.036]
        ], 6));
        const lanBase = makeMesh('lantern_base', lanBaseGeo, matIron);
        lanBase.position.set(lx, lanCenterY - 0.088, armZ);
        animGroup.add(lanBase);
        lanBaseGeo.dispose();

        const lanGlassGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.72, 0.004], [L.rLantern * 0.88, 0.106], [0, 0.11]
        ], 6);
        const lanGlass = markNamedPart(makeMesh('lantern_glass', lanGlassGeo, matGlass, false));
        lanGlass.position.set(lx, lanCenterY - 0.054, armZ);
        animGroup.add(lanGlass);
        lanGlassGeo.dispose();

        const bulbGeo = makeFaceted(new THREE.OctahedronGeometry(L.rBulb, 1));
        const lanCore = markNamedPart(makeMesh('lantern_flame_core', bulbGeo, matFlame, false));
        lanCore.position.set(lx, lanCenterY - 0.006, armZ);
        animGroup.add(lanCore);
        bulbGeo.dispose();
    }

    // Standard modular 2m mating sockets & analytical architecture collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_fence', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_fence', 'modular_wall'] });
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