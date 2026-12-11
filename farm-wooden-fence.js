// Asset: farm_wooden_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: #12 modular_2m_kit (2.000m locked grid) | Rig: static_diorama
// Vinyl Chibi Cozy Artisan Wood farm fence with stone footings, rear X-braces, ranch plaque & optional hanging lantern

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
    affordances: ['modular_2m_snap', 'boundary_barrier', 'tiling_fence'],
    sceneTags: ['farm', 'fence', 'wooden', 'rural', 'modular', 'boundary', 'ranch'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_cedar', options: ['warm_cedar', 'weathered_barn', 'whitewashed_ranch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.95, max: 1.35, step: 0.1 },
        railRows: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cedar Lantern Fence', values: { colorway: 'warm_cedar', accentColor: '', fenceHeight: 1.15, railRows: 3, hasLanternPost: true, nightMode: false } },
        compact_min: { label: 'Low Weathered Split-Rail', values: { colorway: 'weathered_barn', accentColor: '', fenceHeight: 0.95, railRows: 2, hasLanternPost: false, nightMode: false } },
        grand_max: { label: 'Tall Cedar Ranch Fence', values: { colorway: 'warm_cedar', accentColor: '', fenceHeight: 1.35, railRows: 3, hasLanternPost: true, nightMode: false } },
        night_or_state: { label: 'Dusk Barn Lantern', values: { colorway: 'weathered_barn', accentColor: '#FF9E2C', fenceHeight: 1.15, railRows: 2, hasLanternPost: true, nightMode: true } },
        alt_silhouette: { label: 'Whitewashed Paddock', values: { colorway: 'whitewashed_ranch', accentColor: '#FFE082', fenceHeight: 1.25, railRows: 3, hasLanternPost: false, nightMode: false } }
    },
    relatedAssets: ['farm_wooden_gate', 'farm_hay_bale_stack', 'farm_water_trough', 'farm_red_barn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_cedar', 'weathered_barn', 'whitewashed_ranch'], 'warm_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 0.95, 1.35, 1.15);
    const railRows = clampInt(options.railRows, 2, 3, 3);
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, railRows, hasLanternPost, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_cedar: {
            railWood: '#A87344', postWood: '#7D512D', stone: '#7C838E',
            iron: '#3A414A', brass: '#D4A24C', grass: '#56A846',
            plaqueBg: '#6B4323', plaqueInk: '#FFF6E5', glow: '#FF9E2C'
        },
        weathered_barn: {
            railWood: '#8A7968', postWood: '#635649', stone: '#727882',
            iron: '#32373E', brass: '#B8924A', grass: '#6B8F45',
            plaqueBg: '#4E4338', plaqueInk: '#EFE6D5', glow: '#FF9E2C'
        },
        whitewashed_ranch: {
            railWood: '#E8E0D2', postWood: '#C9BFA9', stone: '#868D98',
            iron: '#3E4650', brass: '#D9AE54', grass: '#5CA94B',
            plaqueBg: '#7A5434', plaqueInk: '#FFF9EE', glow: '#FFE082'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        spanW: 2.0,
        fenceH: fenceHeight,
        postX: 0.85,
        postW: 0.148,
        postD: 0.148,
        capW: 0.184,
        capH: 0.056,
        footW: 0.21,
        footH: 0.12,
        centerPostW: 0.112,
        centerPostD: 0.112,
        railH: 0.115,
        railD: 0.044,
        railZ: 0.088,
        picketW: 0.088,
        picketD: 0.032,
        picketZ: 0.054,
        aoMaxY: fenceHeight + 0.32,
        smooth: roleProfile.smoothness || 2.45
    });

    const matRail = makeMat('mat_fence_rail', 'wood_natural', {
        color: pal.railWood, roughness: 0.74, metalness: 0.02,
        aoYRange: [0, L.aoMaxY], weathering: 'subtle'
    });
    const matPost = makeMat('mat_fence_post', 'wood_natural', {
        color: pal.postWood, roughness: 0.78, metalness: 0.02,
        aoYRange: [0, L.aoMaxY], weathering: 'subtle'
    });
    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        aoYRange: [0, L.aoMaxY]
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrass = makeMat('mat_fence_grass', 'secondary_trim', {
        color: pal.grass, roughness: 0.86, metalness: 0.02
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: '#FFF4DC', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_fence_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_fence_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.plaqueInk;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.plaqueInk;
        ctx.font = 'bold 74px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOT 04', w * 0.5, h * 0.44, w - 56);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('MEADOW FARM', w * 0.5, h * 0.74, w - 56);
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.02, alphaTest: 0.2 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_rail) matByName.mat_fence_rail.color.set(p.railWood);
        if (matByName.mat_fence_post) matByName.mat_fence_post.color.set(p.postWood);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_grass) matByName.mat_fence_grass.color.set(p.grass);
        if (matByName.mat_fence_glow) {
            matByName.mat_fence_glow.color.set(g);
            setDayEmissive(matByName.mat_fence_glow, g, 0.22);
            setNightEmissive(matByName.mat_fence_glow, g, 1.65);
        }
    });

    // Primary: Left & Right Main Posts, Stone Footings, Pyramid Caps & Iron Collars (strictly within |x| <= 0.96)
    const mainPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.fenceH, L.postD, 0.016, 2, L.smooth));
    const capBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH * 0.55, L.capW, 0.010, 2, L.smooth));
    const capTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW * 0.76, L.capH * 0.55, L.capW * 0.76, 0.010, 2, L.smooth, 0.62));
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footW, 0.020, 2, 2.3, 0.86));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018, 0.044, L.postD + 0.018, 0.008, 1, 2.6));
    const cleatGeo = makeRoundedBox(L.postW + 0.022, 0.072, 0.042, 0.008, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const footing = markNamedPart(makeMesh(`stone_footing_${tag}`, footGeo, matStone));
        footing.position.set(px, L.footH * 0.5, 0);
        animGroup.add(footing);

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, mainPostGeo, matPost));
        post.position.set(px, L.fenceH * 0.5 + 0.02, 0);
        animGroup.add(post);

        const capBase = makeMesh(`post_cap_base_${tag}`, capBaseGeo, matRail);
        capBase.position.set(px, L.fenceH + 0.02 + L.capH * 0.26, 0);
        animGroup.add(capBase);

        const capTop = makeMesh(`post_cap_top_${tag}`, capTopGeo, matPost);
        capTop.position.set(px, L.fenceH + 0.02 + L.capH * 0.74, 0);
        animGroup.add(capTop);

        const collar = makeMesh(`post_iron_collar_${tag}`, collarGeo, matIron);
        collar.position.set(px, L.footH + 0.06, 0);
        animGroup.add(collar);

        const rearCleat = makeMesh(`rear_cleat_${tag}`, cleatGeo, matRail);
        rearCleat.position.set(px, L.fenceH * 0.52, -L.postD * 0.5 - 0.012);
        animGroup.add(rearCleat);

        const tuft = makeMesh(`grass_tuft_${tag}`, makeGroundFoliageClump(`grass_clump_${tag}`, matGrass, {
            blades: 7, width: 0.14, height: 0.12, tiltDeg: 28
        }).geometry, matGrass);
        tuft.position.set(px - sgn * 0.12, 0, sgn > 0 ? 0.11 : -0.10);
        tuft.rotation.y = rand() * Math.PI * 2;
        animGroup.add(tuft);
    }
    mainPostGeo.dispose();
    capBaseGeo.dispose();
    capTopGeo.dispose();
    footGeo.dispose();
    collarGeo.dispose();
    cleatGeo.dispose();

    // Primary: Center Support Post & Footing
    const centerH = L.fenceH - 0.06;
    const centerFoot = makeMesh('stone_footing_center', makeRoundedBox(0.165, L.footH * 0.85, 0.165, 0.018, 2, 2.3, 0.88), matStone);
    centerFoot.position.set(0, L.footH * 0.425, 0);
    animGroup.add(centerFoot);

    const centerPost = markNamedPart(makeMesh('fence_post_center', bakeConvexEdgeHighlight(makeRoundedBox(L.centerPostW, centerH, L.centerPostD, 0.014, 2, L.smooth)), matPost));
    centerPost.position.set(0, centerH * 0.5 + 0.015, 0);
    animGroup.add(centerPost);

    const centerCap = makeMesh('post_cap_center', bakeConvexEdgeHighlight(makeRoundedBox(L.centerPostW + 0.032, 0.038, L.centerPostD + 0.032, 0.008, 2, L.smooth, 0.72)), matRail);
    centerCap.position.set(0, centerH + 0.032, 0);
    animGroup.add(centerCap);

    // Primary: Seamless 2.000m Horizontal Rails (flatAxes: ['x'] locks exact x = ±1.000 mating faces)
    const railYs = railRows === 2
        ? [L.fenceH * 0.34, L.fenceH * 0.78]
        : [L.fenceH * 0.25, L.fenceH * 0.54, L.fenceH * 0.83];

    const railGeo = makeRoundedBox(L.spanW, L.railH, L.railD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.railH + 0.022, L.railD + 0.018, 0.006, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.018, 8);
    boltGeo.rotateX(Math.PI * 0.5);

    const bracketXs = [-L.postX, 0, L.postX];
    for (let r = 0; r < railYs.length; r++) {
        const ry = railYs[r];
        const rail = markNamedPart(makeMesh(`fence_rail_${r + 1}`, railGeo, matRail));
        rail.position.set(0, ry, L.railZ);
        animGroup.add(rail);

        for (let b = 0; b < bracketXs.length; b++) {
            const bx = bracketXs[b];
            const brk = makeMesh(`rail_bracket_${r + 1}_${b + 1}`, bracketGeo, matIron);
            brk.position.set(bx, ry, L.railZ - 0.004);
            animGroup.add(brk);

            const bolt = makeMesh(`rail_bolt_${r + 1}_${b + 1}`, boltGeo, matBrass);
            bolt.position.set(bx, ry, L.railZ + L.railD * 0.5 + 0.006);
            animGroup.add(bolt);
        }
    }
    railGeo.dispose();
    bracketGeo.dispose();
    boltGeo.dispose();

    // Secondary: Mid-Span Rustic Vertical Staves (seated cleanly behind front rails)
    const picketXs = [-0.56, -0.28, 0.28, 0.56];
    const picketBotY = railYs[0] - L.railH * 0.35;
    const picketTopY = railYs[railYs.length - 1] + L.railH * 0.72;
    const picketBaseH = picketTopY - picketBotY;

    for (let i = 0; i < picketXs.length; i++) {
        const hJitter = (rand() - 0.5) * 0.032;
        const pH = picketBaseH + hJitter;
        const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.picketW, pH, L.picketD, 0.008, 1, L.smooth, 0.92));
        const picket = makeMesh(`fence_picket_${i + 1}`, pGeo, i % 2 === 0 ? matRail : matPost);
        picket.position.set(picketXs[i], picketBotY + pH * 0.5, L.picketZ);
        picket.rotation.z = (rand() - 0.5) * 0.045;
        animGroup.add(picket);
        pGeo.dispose();
    }

    // Secondary: Back-3/4 Diagonal Farm Braces (anchored between center & outer posts)
    const braceBotY = railYs[0] + 0.02;
    const braceTopY = railYs[railYs.length - 1] - 0.02;
    const braceZ = -0.024;
    makeStrutBetween('rear_brace_l', [0.02, braceBotY, braceZ], [L.postX - 0.04, braceTopY, braceZ], 0.026, matPost, { embed: 0.022, radialSeg: 8, parent: animGroup });
    makeStrutBetween('rear_brace_r', [-0.02, braceBotY, braceZ], [-L.postX + 0.04, braceTopY, braceZ], 0.026, matPost, { embed: 0.022, radialSeg: 8, parent: animGroup });

    // Tertiary: Center Wooden Ranch Plaque + Mounted Canvas Decal
    const plaqueW = 0.28;
    const plaqueH = 0.14;
    const plaqueY = railYs[railYs.length - 1];
    const plaque = markNamedPart(makeMesh('ranch_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.026, 0.007, 1, L.smooth)), matPost));
    plaque.position.set(0, plaqueY, L.railZ + L.railD * 0.5 + 0.015);
    animGroup.add(plaque);
    mountSurfaceDecal('ranch_plaque_decal', plaque, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Optional Structure: Wrought-Iron Hanging Farm Lantern on Left Post (strictly inboard of x = +1.0)
    if (hasLanternPost) {
        const lanBaseX = L.postX;
        const lanTopY = L.fenceH + 0.34;
        const lanHangX = L.postX - 0.22;
        const lanHangZ = 0.16;

        makeStrutBetween('lantern_arm_vert', [lanBaseX, L.fenceH - 0.06, 0.04], [lanBaseX, lanTopY, 0.04], 0.016, matIron, { embed: 0.02, radialSeg: 8, parent: animGroup });
        makeStrutBetween('lantern_arm_horiz', [lanBaseX, lanTopY - 0.01, 0.04], [lanHangX, lanTopY - 0.01, lanHangZ], 0.014, matIron, { embed: 0.018, radialSeg: 8, parent: animGroup });
        makeStrutBetween('lantern_arm_brace', [lanBaseX, L.fenceH + 0.12, 0.04], [(lanBaseX + lanHangX) * 0.5, lanTopY - 0.01, (0.04 + lanHangZ) * 0.5], 0.011, matIron, { embed: 0.016, radialSeg: 8, parent: animGroup });

        const lanCenterY = lanTopY - 0.17;
        const lanHook = makeMesh('lantern_hook', new THREE.TorusGeometry(0.022, 0.006, 6, 12), matIron);
        lanHook.position.set(lanHangX, lanTopY - 0.036, lanHangZ);
        animGroup.add(lanHook);

        const capLathe = makeLatheProfile([
            [0.0, 0.095], [0.028, 0.088], [0.046, 0.068], [0.082, 0.038], [0.092, 0.026], [0.0, 0.026]
        ], 12);
        const lanCap = markNamedPart(makeMesh('lantern_roof_cap', capLathe, matBrass));
        lanCap.position.set(lanHangX, lanCenterY + 0.035, lanHangZ);
        animGroup.add(lanCap);
        capLathe.dispose();

        const lanBase = makeMesh('lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.125, 0.032, 0.125, 0.008, 1, 2.5)), matIron);
        lanBase.position.set(lanHangX, lanCenterY - 0.082, lanHangZ);
        animGroup.add(lanBase);

        const lanGlass = makeMesh('lantern_glass', makeRoundedBox(0.108, 0.125, 0.108, 0.012, 1, 2.6), matGlass, false);
        lanGlass.position.set(lanHangX, lanCenterY - 0.005, lanHangZ);
        animGroup.add(lanGlass);

        const lanCore = markNamedPart(makeMesh('lantern_candle_core', new THREE.CylinderGeometry(0.024, 0.028, 0.072, 8), matGlow, false));
        lanCore.position.set(lanHangX, lanCenterY - 0.022, lanHangZ);
        animGroup.add(lanCore);
    }

    // Standard 2m Modular Snap Sockets + Role-Specific Post Top Mount
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('post_top_mount', animGroup, [-L.postX, L.fenceH + 0.02 + L.capH, 0], [0, 0, 0], { accepts: ['prop_small'] });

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