// Asset: picket_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid) | Rig: static_diorama
// Sculpted vinyl-chibi modular picket fence with stone curb, forged brackets, address plaque & optional brass post lantern

export const meta = {
    id: 'picket_fence',
    name: 'Picket Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'boundary_barrier', 'tiling_fence'],
    sceneTags: ['fence', 'picket', 'boundary', 'garden', 'cottage', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cottage_white', options: ['cottage_white', 'cedar_ranch', 'sage_garden'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.2, min: 0.9, max: 1.5, step: 0.15 },
        picketCount: { type: 'number', group: 'structure', default: 9, min: 7, max: 11, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'pointed', options: ['pointed', 'scalloped', 'flat_cap'] },
        hasPostLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cottage White Pointed', values: { colorway: 'cottage_white', accentColor: '', fenceHeight: 1.2, picketCount: 9, topTrimStyle: 'pointed', hasPostLantern: true, nightMode: false } },
        compact_min: { label: 'Low Flat-Cap Fence', values: { colorway: 'cottage_white', accentColor: '', fenceHeight: 0.9, picketCount: 7, topTrimStyle: 'flat_cap', hasPostLantern: false, nightMode: false } },
        grand_max: { label: 'Tall Cedar Ranch', values: { colorway: 'cedar_ranch', accentColor: '', fenceHeight: 1.5, picketCount: 11, topTrimStyle: 'pointed', hasPostLantern: true, nightMode: false } },
        night_or_state: { label: 'Lantern Lit Scalloped', values: { colorway: 'cottage_white', accentColor: '#FF9E2C', fenceHeight: 1.2, picketCount: 9, topTrimStyle: 'scalloped', hasPostLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Sage Garden Scalloped', values: { colorway: 'sage_garden', accentColor: '#FFD166', fenceHeight: 1.35, picketCount: 9, topTrimStyle: 'scalloped', hasPostLantern: false, nightMode: false } }
    },
    relatedAssets: ['picket_fence_gate', 'picket_fence_corner', 'garden_mailbox_post', 'stone_garden_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cottage_white', 'cedar_ranch', 'sage_garden'], 'cottage_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 0.9, 1.5, 1.2);
    const picketCount = clampInt(options.picketCount, 7, 11, 9);
    const topTrimStyle = pick(options.topTrimStyle, ['pointed', 'scalloped', 'flat_cap'], 'pointed');
    const hasPostLantern = options.hasPostLantern !== undefined ? Boolean(options.hasPostLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, picketCount, topTrimStyle, hasPostLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cottage_white: { wood: '#F2ECE1', trim: '#D6CCBC', stone: '#868D96', metal: '#3C434D', brass: '#D4A24C', glow: '#FF9E2C', plaqueBg: '#4E3929', plaqueInk: '#FFF6E5' },
        cedar_ranch: { wood: '#A46D40', trim: '#744A28', stone: '#7C7A74', metal: '#353A42', brass: '#C8923E', glow: '#FF9E2C', plaqueBg: '#3D291A', plaqueInk: '#F7E7CE' },
        sage_garden: { wood: '#7D9B7E', trim: '#59745B', stone: '#8D8F89', metal: '#3D444A', brass: '#D6AA56', glow: '#FFD166', plaqueBg: '#334738', plaqueInk: '#F4F7EE' }
    };
    const pal = PALETTES[colorway] || PALETTES.cottage_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        fenceW: 2.0,
        fenceH: fenceHeight,
        curbH: 0.10,
        curbD: 0.18,
        postX: 0.92,
        postW: 0.118,
        postCollarW: 0.148,
        postCapW: 0.152,
        postH: fenceHeight + 0.08,
        railH: 0.068,
        railD: 0.056,
        railLowerY: 0.28,
        railUpperY: fenceHeight - 0.24,
        picketBotY: 0.13,
        picketD: 0.028,
        picketZ: 0.036,
        picketSpanHalf: 0.78,
        picketCountVal: picketCount,
        aoTopY: fenceHeight + 0.36
    });

    const matWood = makeMat('mat_fence_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.aoTopY]
    });
    const matTrim = makeMat('mat_fence_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.66, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.aoTopY]
    });
    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.aoTopY]
    });
    const matMetal = makeMat('mat_fence_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: '#CFEAF7', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_fence_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_fence_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.plaqueInk;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 58px Georgia, serif';
        ctx.fillText('14', w * 0.5, h * 0.42, w - 40);
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('ROSE LN', w * 0.5, h * 0.74, w - 36);
    }, { width: 256, height: 192, roughness: 0.55, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cottage_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_wood) matByName.mat_fence_wood.color.set(p.wood);
        if (matByName.mat_fence_trim) matByName.mat_fence_trim.color.set(p.trim);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_metal) matByName.mat_fence_metal.color.set(p.metal);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_glow) {
            matByName.mat_fence_glow.color.set(g);
            setDayEmissive(matByName.mat_fence_glow, g, 0.25);
            setNightEmissive(matByName.mat_fence_glow, g, 1.75);
        }
    });

    const smooth = roleProfile.smoothness || 2.45;
    const curbMesh = markNamedPart(makeMesh(
        'fence_curb_base',
        makeRoundedBox(L.fenceW, L.curbH, L.curbD, 0.012, { segments: 2, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    curbMesh.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbMesh);

    const stoneJointGeo = makeRoundedBox(0.32, L.curbH - 0.016, L.curbD + 0.014, 0.008, 1, 2.4);
    for (const [si, sx] of [-0.52, 0.0, 0.52].entries()) {
        const curbBlock = makeMesh(`curb_relief_${si + 1}`, stoneJointGeo, matStone);
        curbBlock.position.set(sx, L.curbH * 0.5, 0);
        animGroup.add(curbBlock);
    }
    stoneJointGeo.dispose();

    const railGeo = makeRoundedBox(L.fenceW, L.railH, L.railD, 0.009, { segments: 2, smoothness: smooth, flatAxes: ['x'] });
    const railLower = markNamedPart(makeMesh('fence_rail_lower', railGeo, matTrim));
    railLower.position.set(0, L.railLowerY, 0);
    const railUpper = markNamedPart(makeMesh('fence_rail_upper', railGeo, matTrim));
    railUpper.position.set(0, L.railUpperY, 0);
    animGroup.add(railLower, railUpper);
    railGeo.dispose();

    const postBodyH = L.postH - (L.curbH - 0.012);
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postBodyH, L.postW, 0.014, 2, smooth));
    const collarGeo = makeRoundedBox(L.postCollarW, 0.052, L.postCollarW, 0.012, 2, smooth);
    const neckGeo = makeRoundedBox(L.postW + 0.016, 0.036, L.postW + 0.016, 0.008, 1, smooth);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postCapW, 0.044, L.postCapW, 0.012, 2, smooth));
    const finialGeo = makeLatheProfile([
        [0, 0.0],
        [0.042, 0.0],
        [0.044, 0.016],
        [0.024, 0.030],
        [0.038, 0.056],
        [0.034, 0.080],
        [0.016, 0.098],
        [0, 0.106]
    ], lodSeg(14, 10));

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, L.railH + 0.022, 0.022, 0.005, 1, 2.6));
    const boltGeo = makeLatheProfile([
        [0, 0.0],
        [0.009, 0.0],
        [0.009, 0.005],
        [0.006, 0.009],
        [0, 0.011]
    ], lodSeg(8, 6));
    boltGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matWood));
        post.position.set(px, (L.curbH - 0.012) + postBodyH * 0.5, 0);
        animGroup.add(post);

        const collar = makeMesh(`post_collar_${tag}`, collarGeo, matTrim);
        collar.position.set(px, L.curbH + 0.024, 0);
        animGroup.add(collar);

        const neck = makeMesh(`post_neck_${tag}`, neckGeo, matTrim);
        neck.position.set(px, L.postH - 0.038, 0);
        animGroup.add(neck);

        const cap = markNamedPart(makeMesh(`post_cap_${tag}`, capGeo, matTrim));
        cap.position.set(px, L.postH + 0.016, 0);
        animGroup.add(cap);

        if (!(hasPostLantern && sgn > 0)) {
            const finial = markNamedPart(makeMesh(`post_finial_${tag}`, finialGeo, matTrim));
            finial.position.set(px, L.postH + 0.034, 0);
            animGroup.add(finial);
        }

        for (const [ri, ry] of [L.railLowerY, L.railUpperY].entries()) {
            const brk = makeMesh(`rail_bracket_${tag}_${ri + 1}`, bracketGeo, matMetal);
            brk.position.set(px - sgn * 0.056, ry, -L.railD * 0.5 - 0.006);
            animGroup.add(brk);
        }
    }
    postGeo.dispose();
    collarGeo.dispose();
    neckGeo.dispose();
    capGeo.dispose();
    finialGeo.dispose();
    bracketGeo.dispose();

    const braceMidY = (L.railLowerY + L.railUpperY) * 0.5;
    const braceL = makeStrutBetween('back_brace_l', [L.postX - 0.04, L.railLowerY, -0.024], [0.02, braceMidY + 0.14, -0.024], [0.022, 0.020], matTrim, { embed: 0.015, radialSeg: 6, parent: animGroup });
    const braceR = makeStrutBetween('back_brace_r', [-L.postX + 0.04, L.railLowerY, -0.024], [-0.02, braceMidY + 0.14, -0.024], [0.022, 0.020], matTrim, { embed: 0.015, radialSeg: 6, parent: animGroup });
    markNamedPart(braceL);
    markNamedPart(braceR);

    const centerPlate = makeMesh('back_brace_gusset', makeRoundedBox(0.11, 0.088, 0.018, 0.005, 1, 2.5), matMetal);
    centerPlate.position.set(0, braceMidY + 0.14, -0.036);
    animGroup.add(centerPlate);

    const spanW = L.picketSpanHalf * 2;
    const pitchX = spanW / L.picketCountVal;
    const picketW = Math.min(0.118, pitchX * 0.66);

    for (let i = 0; i < L.picketCountVal; i++) {
        const u = L.picketCountVal > 1 ? (i / (L.picketCountVal - 1)) * 2 - 1 : 0;
        const px = u * (L.picketSpanHalf - pitchX * 0.5);
        const jitterH = (rand() - 0.5) * 0.008;
        const microTiltZ = (rand() - 0.5) * 0.024;
        const scallopDip = topTrimStyle === 'scalloped' ? (1 - u * u) * 0.12 : 0;
        const topY = (topTrimStyle === 'flat_cap' ? L.fenceH - 0.022 : L.fenceH - scallopDip) + jitterH;
        const pH = topY - L.picketBotY;
        const halfW = picketW * 0.5;
        let pts;
        if (topTrimStyle === 'pointed') {
            const tipDrop = Math.min(0.11, picketW * 1.05);
            pts = [
                [-halfW, 0],
                [halfW, 0],
                [halfW, pH - tipDrop],
                [0, pH],
                [-halfW, pH - tipDrop]
            ];
        } else if (topTrimStyle === 'scalloped') {
            const archR = halfW;
            pts = [
                [-halfW, 0],
                [halfW, 0],
                [halfW, pH - archR],
                [halfW * 0.72, pH - archR * 0.28],
                [0, pH],
                [-halfW * 0.72, pH - archR * 0.28],
                [-halfW, pH - archR]
            ];
        } else {
            pts = [
                [-halfW, 0],
                [halfW, 0],
                [halfW, pH - 0.020],
                [halfW - 0.016, pH],
                [-halfW + 0.016, pH],
                [-halfW, pH - 0.020]
            ];
        }
        const pGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.picketD, 0.005, {
            axis: 'z', cornerRadius: 0.006, bevelSegments: 2
        }));
        const picket = makeMesh(`fence_picket_${i + 1}`, pGeo, matWood);
        if (i === 0 || i === Math.floor(L.picketCountVal * 0.5) || i === L.picketCountVal - 1) markNamedPart(picket);
        picket.position.set(px, L.picketBotY, L.picketZ);
        picket.rotation.z = microTiltZ;
        animGroup.add(picket);
        pGeo.dispose();

        for (const [bi, by] of [L.railLowerY, L.railUpperY].entries()) {
            const bolt = makeMesh(`picket_bolt_${i + 1}_${bi + 1}`, boltGeo, matMetal);
            bolt.position.set(px, by, L.picketZ + L.picketD * 0.5 + 0.001);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    if (topTrimStyle === 'flat_cap') {
        const capRail = markNamedPart(makeMesh(
            'fence_top_cap_rail',
            makeRoundedBox(L.fenceW, 0.042, 0.088, 0.009, { segments: 2, smoothness: smooth, flatAxes: ['x'] }),
            matTrim
        ));
        capRail.position.set(0, L.fenceH + 0.004, 0.016);
        animGroup.add(capRail);
    }

    const plaqueBoard = markNamedPart(makeMesh(
        'post_address_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.112, 0.086, 0.018, 0.006, 2, 2.5)),
        matTrim
    ));
    plaqueBoard.position.set(-L.postX, L.postH - 0.24, L.postW * 0.5 + 0.006);
    animGroup.add(plaqueBoard);

    mountSurfaceDecal('post_address_decal', plaqueBoard, matPlaqueDecal, [0.094, 0.070], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    if (hasPostLantern) {
        const lx = L.postX;
        const baseY = L.postH + 0.036;

        const pedGeo = makeLatheProfile([
            [0, 0.0],
            [0.056, 0.0],
            [0.052, 0.018],
            [0.038, 0.032],
            [0.048, 0.046],
            [0, 0.046]
        ], lodSeg(14, 10));
        const ped = markNamedPart(makeMesh('lantern_pedestal', pedGeo, matBrass));
        ped.position.set(lx, baseY, 0);
        animGroup.add(ped);
        pedGeo.dispose();

        const glassH = 0.132;
        const glassMesh = markNamedPart(makeMesh('lantern_glass', makeRoundedBox(0.086, glassH, 0.086, 0.008, 1, 2.4), matGlass, false));
        glassMesh.position.set(lx, baseY + 0.042 + glassH * 0.5, 0);
        animGroup.add(glassMesh);

        const bulbGeo = makeLatheProfile([
            [0, 0.0],
            [0.014, 0.0],
            [0.024, 0.024],
            [0.022, 0.056],
            [0.010, 0.072],
            [0, 0.076]
        ], lodSeg(12, 8));
        const bulb = markNamedPart(makeMesh('lantern_core_bulb', bulbGeo, matGlow, false));
        bulb.position.set(lx, baseY + 0.068, 0);
        animGroup.add(bulb);
        bulbGeo.dispose();

        const mullionGeo = makeRoundedBox(0.011, glassH + 0.012, 0.011, 0.003, 1, 2.4);
        for (const [mi, [mx, mz]] of [[-0.044, -0.044], [0.044, -0.044], [-0.044, 0.044], [0.044, 0.044]].entries()) {
            const mullion = makeMesh(`lantern_mullion_${mi + 1}`, mullionGeo, matBrass);
            mullion.position.set(lx + mx, baseY + 0.042 + glassH * 0.5, mz);
            animGroup.add(mullion);
        }
        mullionGeo.dispose();

        const roofGeo = makeLatheProfile([
            [0, 0.0],
            [0.072, 0.0],
            [0.068, 0.012],
            [0.036, 0.048],
            [0.016, 0.068],
            [0.022, 0.084],
            [0.012, 0.098],
            [0, 0.104]
        ], lodSeg(8, 8));
        const roof = markNamedPart(makeMesh('lantern_roof_hood', roofGeo, matBrass));
        roof.position.set(lx, baseY + 0.042 + glassH - 0.004, 0);
        animGroup.add(roof);
        roofGeo.dispose();
    }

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