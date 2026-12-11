// Asset: wooden_picket_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid, hinged picket gate + post lantern)
// License: MIT

export const meta = {
    id: 'wooden_picket_fence',
    name: 'Wooden Picket Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall'],
    sceneTags: ['fence', 'wooden', 'picket', 'boundary', 'garden', 'modular', 'gate'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cottage_white', options: ['cottage_white', 'warm_cedar', 'sage_garden'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 1.35, min: 1.15, max: 1.65, step: 0.05 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'gothic_spear', options: ['gothic_spear', 'colonial_acorn', 'rounded_dogear'] },
        hasPostLantern: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cottage White Picket Gate', values: { colorway: 'cottage_white', accentColor: '', wallHeight: 1.35, topTrimStyle: 'gothic_spear', hasPostLantern: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Dogear Garden Fence', values: { colorway: 'warm_cedar', accentColor: '', wallHeight: 1.15, topTrimStyle: 'rounded_dogear', hasPostLantern: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Colonial Acorn Gate', values: { colorway: 'cottage_white', accentColor: '', wallHeight: 1.65, topTrimStyle: 'colonial_acorn', hasPostLantern: true, openAmount: 0.75, nightMode: false } },
        night_or_state: { label: 'Evening Lantern Picket Gate', values: { colorway: 'warm_cedar', accentColor: '#FF9E2C', wallHeight: 1.40, topTrimStyle: 'gothic_spear', hasPostLantern: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Sage Acorn Open Gate', values: { colorway: 'sage_garden', accentColor: '#00E5FF', wallHeight: 1.50, topTrimStyle: 'colonial_acorn', hasPostLantern: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['rustic_stone_boundary_wall', 'wrought_iron_estate_gate', 'wooden_ranch_rail_fence', 'cottage_garden_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cottage_white', 'warm_cedar', 'sage_garden'], 'cottage_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.15, 1.65, 1.35);
    const topTrimStyle = pick(options.topTrimStyle, ['gothic_spear', 'colonial_acorn', 'rounded_dogear'], 'gothic_spear');
    const hasPostLantern = options.hasPostLantern !== undefined ? Boolean(options.hasPostLantern) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasPostLantern, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cottage_white: { picket: '#FFF6E5', post: '#E8DEC8', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
        warm_cedar: { picket: '#9C6B3F', post: '#6E4726', stone: '#68717E', iron: '#323842', brass: '#D4A24C', glow: '#FF9E2C' },
        sage_garden: { picket: '#5A8C6E', post: '#3E664E', stone: '#7A828E', iron: '#2E333B', brass: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cottage_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallHeight,
        curbH: 0.14,
        curbD: 0.24,
        postW: 0.16,
        postD: 0.16,
        postH: wallHeight - 0.08,
        gateW: 0.84,
        railD: 0.044,
        railH: 0.068,
        picketW: 0.076,
        picketD: 0.026,
        picketH: wallHeight - 0.18,
        lowerRailY: 0.34,
        upperRailY: wallHeight - 0.34,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matPicket = makeMat('mat_fence_picket', 'wood_natural', {
        color: pal.picket, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle', aoYRange: [0, L.wallHeight]
    });
    const matPost = makeMat('mat_fence_post', 'secondary_trim', {
        color: pal.post, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle', aoYRange: [0, L.wallHeight]
    });
    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallHeight]
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matLanternGlow = makeMat('mat_fence_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlateDecal = makeCanvasDecal('mat_fence_number_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2E333B';
        ctx.beginPath();
        ctx.roundRect(12, 12, w - 24, h - 24, 24);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 104px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('24', w * 0.5, h * 0.54, w - 48);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cottage_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_picket) matByName.mat_fence_picket.color.set(p.picket);
        if (matByName.mat_fence_post) matByName.mat_fence_post.color.set(p.post);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_glow) {
            matByName.mat_fence_glow.color.set(g);
            setDayEmissive(matByName.mat_fence_glow, g, 0.32);
            setNightEmissive(matByName.mat_fence_glow, g, 1.55);
        }
    });

    // 1. Primary Curb Plinth & Corner/Gate Posts (Strictly locked to x in [-1.000, +1.000])
    const sideCurbW = (L.wallW - L.gateW) * 0.5;
    const sideCurbGeo = makeRoundedBox(sideCurbW, L.curbH, L.curbD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const curb = markNamedPart(makeMesh(`fence_curb_${tag}`, sideCurbGeo, matStone));
        curb.position.set(sgn * (L.wallW * 0.5 - sideCurbW * 0.5), L.curbH * 0.5, 0);
        animGroup.add(curb);
    }
    sideCurbGeo.dispose();

    const thresholdMesh = markNamedPart(makeMesh('gate_threshold_sill', makeRoundedBox(L.gateW + 0.04, 0.048, L.curbD - 0.02, 0.008, 1, L.smoothness), matStone));
    thresholdMesh.position.set(0, 0.024, 0);
    animGroup.add(thresholdMesh);

    const endPostGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.014, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] });
    const innerPostGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.016, 2, L.smoothness);
    const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.016, 0.055, L.postD + 0.024, 0.008, 1, L.smoothness));
    const capProfile = topTrimStyle === 'colonial_acorn'
        ? [[0, 0], [0.082, 0], [0.082, 0.024], [0.045, 0.036], [0.062, 0.078], [0.044, 0.125], [0.014, 0.150], [0, 0.162]]
        : [[0, 0], [0.082, 0], [0.082, 0.026], [0.056, 0.052], [0.018, 0.088], [0, 0.098]];
    const postCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(capProfile, 12));

    const postXPositions = [
        { name: 'post_end_l', x: -1.0 + L.postW * 0.5, isEnd: true },
        { name: 'post_gate_l', x: -L.gateW * 0.5 - L.postW * 0.5, isEnd: false },
        { name: 'post_gate_r', x: L.gateW * 0.5 + L.postW * 0.5, isEnd: false },
        { name: 'post_end_r', x: 1.0 - L.postW * 0.5, isEnd: true }
    ];

    let rightGatePostMesh = null;
    for (const pInfo of postXPositions) {
        const postMesh = markNamedPart(makeMesh(pInfo.name, pInfo.isEnd ? endPostGeo : innerPostGeo, matPost));
        postMesh.position.set(pInfo.x, L.curbH + L.postH * 0.5 - 0.02, 0);
        animGroup.add(postMesh);
        if (pInfo.name === 'post_gate_r') rightGatePostMesh = postMesh;

        const collar = makeMesh(`${pInfo.name}_collar`, postCollarGeo, matIron);
        // Clamp end collars strictly inside [-0.998, +0.998] to obey Gate 0 GRID_LOCK_2M
        const collarX = pInfo.isEnd ? pInfo.x - Math.sign(pInfo.x) * 0.012 : pInfo.x;
        collar.position.set(collarX, L.curbH + 0.018, 0);
        animGroup.add(collar);

        const cap = makeMesh(`${pInfo.name}_cap`, postCapGeo, matPost);
        cap.position.set(pInfo.x, L.curbH + L.postH - 0.028, 0);
        animGroup.add(cap);
    }
    endPostGeo.dispose();
    innerPostGeo.dispose();
    postCollarGeo.dispose();
    postCapGeo.dispose();

    // Mount house number plaque decal on right gate post front face (+z)
    if (rightGatePostMesh) {
        mountSurfaceDecal('decal_gate_number', rightGatePostMesh, matPlateDecal, [0.11, 0.058], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, offsetUV: [0, 0.18], conformToSurface: 'auto'
        });
    }

    // 2. Side Stringer Rails & Side Pickets (Left and Right bays)
    const sideBaySpan = (1.0 - L.postW) - (L.gateW * 0.5 + L.postW);
    const sideRailLen = sideBaySpan + 0.03;
    const sideRailGeo = makeRoundedBox(sideRailLen, L.railH, L.railD, 0.008, 1, L.smoothness);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const bayCenterX = sgn * (L.gateW * 0.5 + L.postW + sideBaySpan * 0.5);
        for (const [ri, ry] of [[1, L.lowerRailY], [2, L.upperRailY]]) {
            const rail = markNamedPart(makeMesh(`side_rail_${tag}_${ri}`, sideRailGeo, matPost));
            rail.position.set(bayCenterX, ry, -0.012);
            animGroup.add(rail);
        }
    }
    sideRailGeo.dispose();

    // Sculpted Picket Blade Geometry (3 distinct topTrimStyle silhouettes)
    const hw = L.picketW * 0.5;
    const shoulderY = L.picketH - 0.11;
    const picketOutline = topTrimStyle === 'gothic_spear'
        ? [[-hw, 0], [hw, 0], [hw, shoulderY], [hw * 0.52, shoulderY + 0.035], [0, L.picketH], [-hw * 0.52, shoulderY + 0.035], [-hw, shoulderY]]
        : topTrimStyle === 'colonial_acorn'
            ? [[-hw, 0], [hw, 0], [hw, shoulderY - 0.01], [hw * 0.38, shoulderY + 0.02], [hw * 0.68, shoulderY + 0.06], [0, L.picketH], [-hw * 0.68, shoulderY + 0.06], [-hw * 0.38, shoulderY + 0.02], [-hw, shoulderY - 0.01]]
            : [[-hw, 0], [hw, 0], [hw, shoulderY + 0.02], [hw * 0.62, L.picketH], [-hw * 0.62, L.picketH], [-hw, shoulderY + 0.02]];

    const picketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(picketOutline, L.picketD, 0.005, {
        axis: 'z', cornerRadius: 0.004, bevelSegments: 2
    }));
    const rivetGeo = new THREE.CylinderGeometry(0.007, 0.007, L.picketD + L.railD + 0.014, 6);
    rivetGeo.rotateX(Math.PI * 0.5);

    const sidePicketOffsets = [-0.095, 0.0, 0.095];
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const bayCenterX = sgn * (L.gateW * 0.5 + L.postW + sideBaySpan * 0.5);
        for (let i = 0; i < sidePicketOffsets.length; i++) {
            const px = bayCenterX + sidePicketOffsets[i];
            const picket = makeMesh(`picket_side_${tag}_${i + 1}`, picketGeo, matPicket);
            const microTiltZ = ((i % 2 === 0 ? 1 : -1) * sgn) * 0.008;
            picket.position.set(px, L.curbH + 0.04, 0.014);
            picket.rotation.z = microTiltZ;
            animGroup.add(picket);

            const bolt = makeMesh(`picket_bolt_${tag}_${i + 1}`, rivetGeo, matIron);
            bolt.position.set(px, L.upperRailY, 0.002);
            animGroup.add(bolt);
        }
    }

    // 3. Articulated Center Picket Gate (`door_l_pivot` -> `door_open_offset`)
    const gatePivotX = -L.gateW * 0.5 + 0.018;
    const gatePivotZ = 0.012;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [gatePivotX, L.curbH + 0.05, gatePivotZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const gateLeafW = L.gateW - 0.036;
    const gateRailGeo = makeRoundedBox(gateLeafW, L.railH, L.railD, 0.008, 1, L.smoothness);
    const gateLowerRailLocalY = L.lowerRailY - (L.curbH + 0.05);
    const gateUpperRailLocalY = L.upperRailY - (L.curbH + 0.05);

    const gateRailBot = markNamedPart(makeMesh('gate_rail_bottom', gateRailGeo, matPost));
    gateRailBot.position.set(gateLeafW * 0.5, gateLowerRailLocalY, -0.024);
    doorOff.add(gateRailBot);

    const gateRailTop = markNamedPart(makeMesh('gate_rail_top', gateRailGeo, matPost));
    gateRailTop.position.set(gateLeafW * 0.5, gateUpperRailLocalY, -0.024);
    doorOff.add(gateRailTop);
    gateRailGeo.dispose();

    // Diagonal Z-brace strut across the back of the gate leaf for anti-sag realism & back_34 interest
    makeStrutBetween(
        'gate_z_brace',
        [0.05, gateLowerRailLocalY + 0.01, -0.024],
        [gateLeafW - 0.05, gateUpperRailLocalY - 0.01, -0.024],
        [0.022, 0.022],
        matPost,
        { embed: 0.015, radialSeg: 8, parent: doorOff }
    );

    // 6 Gate Pickets with arched crest height
    const gatePicketCount = 6;
    for (let i = 0; i < gatePicketCount; i++) {
        const u = (i + 0.5) / gatePicketCount;
        const gx = u * gateLeafW;
        const archLift = Math.sin(u * Math.PI) * 0.065;
        const gp = makeMesh(`picket_gate_${i + 1}`, picketGeo, matPicket);
        gp.position.set(gx, archLift, 0.002);
        doorOff.add(gp);
    }
    picketGeo.dispose();
    rivetGeo.dispose();

    // Chunky 1.5x Vinyl Hardware: Hinge Straps & Latch Assembly
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.048, 0.062, 0.008, 1, 2.6));
    for (const [hi, hy] of [[1, gateLowerRailLocalY], [2, gateUpperRailLocalY]]) {
        const strap = markNamedPart(makeMesh(`gate_hinge_strap_${hi}`, strapGeo, matIron));
        strap.position.set(0.10, hy, -0.012);
        doorOff.add(strap);
    }
    strapGeo.dispose();

    const latchPlate = markNamedPart(makeMesh('gate_latch_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.044, 0.066, 0.008, 1, 2.6)), matBrass));
    latchPlate.position.set(gateLeafW - 0.05, gateUpperRailLocalY + 0.055, -0.008);
    doorOff.add(latchPlate);

    const latchCatch = makeMesh('gate_latch_catch', makeRoundedBox(0.048, 0.072, 0.068, 0.008, 1, 2.6), matIron);
    latchCatch.position.set(L.gateW * 0.5 + 0.012, L.upperRailY + 0.055, 0.004);
    animGroup.add(latchCatch);

    // 4. Optional Asymmetric Hero Focal Accent: Post Lantern (`hasPostLantern`)
    if (hasPostLantern) {
        const lanternX = -L.gateW * 0.5 - L.postW * 0.5;
        const lanternBaseY = L.curbH + L.postH + 0.04;

        const lanternBracket = markNamedPart(makeMesh('lantern_post_mount', makeRoundedBox(0.088, 0.085, 0.088, 0.010, 1, 2.5), matIron));
        lanternBracket.position.set(lanternX, lanternBaseY, 0);
        animGroup.add(lanternBracket);

        const lanternCore = markNamedPart(makeMesh('lantern_glow_core', makeRoundedBox(0.092, 0.13, 0.092, 0.014, 1, 2.4), matLanternGlow, false));
        lanternCore.position.set(lanternX, lanternBaseY + 0.095, 0);
        animGroup.add(lanternCore);

        const lanternHoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.076, 0], [0.082, 0.018], [0.036, 0.058], [0.012, 0.082], [0, 0.088]
        ], 8));
        const lanternHood = markNamedPart(makeMesh('lantern_hood_cap', lanternHoodGeo, matBrass));
        lanternHood.position.set(lanternX, lanternBaseY + 0.152, 0);
        animGroup.add(lanternHood);
        lanternHoodGeo.dispose();
    }

    // 5. Mandatory Modular 2m Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [L.gateW * 0.5 + L.postW * 0.5, L.curbH + L.postH + 0.06, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorOff, { name: 'col_gate_leaf', type: 'box', parentNode: doorPivot, layer: 'mechanism' });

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