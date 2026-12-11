// Asset: bamboo_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2m modular vinyl-stylized bamboo garden fence with sculpted culms, hemp lashings, and optional garden lantern.
export const meta = {
    id: 'bamboo_fence',
    name: 'Bamboo Garden Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_fence', 'garden_boundary'],
    sceneTags: ['bamboo', 'fence', 'garden', 'modular', 'zen', 'boundary', 'wood'],
    region: ['east_asia', 'southeast_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fresh_jade', options: ['fresh_jade', 'golden_cured', 'smoked_charcoal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.2, max: 2.0, step: 0.1 },
        picketCount: { type: 'integer', group: 'proportion', default: 11, min: 7, max: 15, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'capped_beam', options: ['capped_beam', 'slanted_tips', 'woven_trellis'] },
        hasGardenLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Jade Capped Fence',
            values: { colorway: 'fresh_jade', accentColor: '', wallHeight: 1.55, picketCount: 11, topTrimStyle: 'capped_beam', hasGardenLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Slanted Picket',
            values: { colorway: 'golden_cured', accentColor: '', wallHeight: 1.2, picketCount: 7, topTrimStyle: 'slanted_tips', hasGardenLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Trellis & Lantern',
            values: { colorway: 'fresh_jade', accentColor: '', wallHeight: 2.0, picketCount: 15, topTrimStyle: 'woven_trellis', hasGardenLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Charcoal Night Lantern',
            values: { colorway: 'smoked_charcoal', accentColor: '#FF9E2C', wallHeight: 1.6, picketCount: 11, topTrimStyle: 'capped_beam', hasGardenLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Golden Trellis Screen',
            values: { colorway: 'golden_cured', accentColor: '#56A846', wallHeight: 1.8, picketCount: 9, topTrimStyle: 'woven_trellis', hasGardenLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['bamboo_garden_gate', 'stone_garden_lantern', 'bamboo_grove_clump', 'stepping_stone_path'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fresh_jade', 'golden_cured', 'smoked_charcoal'], 'fresh_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.2, 2.0, 1.55);
    const picketCount = clampInt(options.picketCount, 7, 15, 11);
    const topTrimStyle = pick(options.topTrimStyle, ['capped_beam', 'slanted_tips', 'woven_trellis'], 'capped_beam');
    const hasGardenLantern = options.hasGardenLantern !== undefined ? Boolean(options.hasGardenLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, picketCount, topTrimStyle, hasGardenLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fresh_jade: {
            bamboo: '#6CA651', node: '#4C7A38', curb: '#7A828E', cobble: '#636B76',
            rope: '#2D2824', plaque: '#6E4726', leaf: '#479443', brass: '#D4A24C', lantern: '#FF9E2C'
        },
        golden_cured: {
            bamboo: '#C9A45C', node: '#9A7839', curb: '#878379', cobble: '#6E6A61',
            rope: '#3B2D22', plaque: '#5A3A22', leaf: '#56A846', brass: '#C79642', lantern: '#FFB347'
        },
        smoked_charcoal: {
            bamboo: '#574A41', node: '#3C322B', curb: '#5E646E', cobble: '#4B5059',
            rope: '#24201D', plaque: '#423125', leaf: '#3B8C5A', brass: '#D4A24C', lantern: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fresh_jade;
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const L = strictLayout({
        fenceW: 2.0,
        wallH: wallHeight,
        curbH: 0.14,
        curbD: 0.22,
        postX: 0.915,
        rPost: 0.068,
        rPostCap: 0.074,
        rPicket: 0.044,
        railH: 0.064,
        railD: 0.044,
        railZ: 0.056,
        lowRailY: Math.max(0.36, wallHeight * 0.27),
        highRailY: topTrimStyle === 'woven_trellis' ? wallHeight * 0.66 : wallHeight - 0.26,
        trellisTopY: wallHeight - 0.09,
        capBeamH: 0.096,
        capBeamD: 0.156,
        smooth: roleProfile.smoothness || 2.4
    });

    const matBamboo = makeMat('mat_bamboo_main', 'wood_natural', {
        color: pal.bamboo, roughness: 0.46, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matNode = makeMat('mat_bamboo_node', 'wood_natural', {
        color: pal.node, roughness: 0.62, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matCurb = makeMat('mat_stone_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matCobble = makeMat('mat_stone_cobble', 'stone_mineral', {
        color: pal.cobble, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matRope = makeMat('mat_rope_lashing', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.0,
        microTexture: true, microKind: 'woven_basket', aoYRange: [0, L.wallH]
    });
    const matPlaque = makeMat('mat_wood_plaque', 'wood_natural', {
        color: pal.plaque, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'wood'
    });
    const matLeaf = makeMat('mat_bamboo_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.48, metalness: 0.02
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.14, metalness: 0.05,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.22,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_bamboo_seal', (ctx, w, h) => {
        ctx.fillStyle = '#4A2F1B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#6CA651';
        ctx.fillRect(w * 0.47, 24, 14, 72);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(w * 0.44, 52, 26, 6);
        ctx.fillRect(w * 0.44, 78, 26, 6);
        ctx.fillStyle = '#87C866';
        ctx.beginPath();
        ctx.ellipse(w * 0.36, 46, 22, 8, -0.45, 0, Math.PI * 2);
        ctx.ellipse(w * 0.64, 62, 22, 8, 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ZEN GARDEN', w * 0.5, h * 0.78, w * 0.78);
    }, { width: 256, height: 160, roughness: 0.54, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fresh_jade;
        const glow = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_bamboo_main) matByName.mat_bamboo_main.color.set(p.bamboo);
        if (matByName.mat_bamboo_node) matByName.mat_bamboo_node.color.set(p.node);
        if (matByName.mat_stone_curb) matByName.mat_stone_curb.color.set(p.curb);
        if (matByName.mat_stone_cobble) matByName.mat_stone_cobble.color.set(p.cobble);
        if (matByName.mat_rope_lashing) matByName.mat_rope_lashing.color.set(p.rope);
        if (matByName.mat_wood_plaque) matByName.mat_wood_plaque.color.set(p.plaque);
        if (matByName.mat_bamboo_leaf) matByName.mat_bamboo_leaf.color.set(p.leaf);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_lantern_glow) {
            setDayEmissive(matByName.mat_lantern_glow, glow, 0.22);
            setNightEmissive(matByName.mat_lantern_glow, glow, 1.65);
        }
    });

    const makeBambooCulmGeo = (height, rBase, nodeCount, radialSegs, hollowTop) => {
        const pts = [[0, 0], [rBase * 0.96, 0], [rBase, 0.015]];
        const segH = height / (nodeCount + 1);
        for (let i = 1; i <= nodeCount; i++) {
            const ny = segH * i;
            const taper = 1.0 - (ny / height) * 0.07;
            const rSeg = rBase * taper;
            pts.push([rSeg * 0.97, ny - 0.022]);
            pts.push([rSeg * 1.12, ny - 0.005]);
            pts.push([rSeg * 1.12, ny + 0.005]);
            pts.push([rSeg * 0.97, ny + 0.022]);
        }
        const rTop = rBase * 0.93;
        pts.push([rTop, height - 0.012]);
        if (hollowTop) {
            pts.push([rTop * 0.72, height]);
            pts.push([rTop * 0.64, height - 0.032]);
            pts.push([0, height - 0.035]);
        } else {
            pts.push([rTop * 0.85, height]);
            pts.push([0, height]);
        }
        return makeLatheProfile(pts, lodSeg(radialSegs, 8));
    };

    const curbMesh = markNamedPart(makeMesh(
        'fence_stone_curb',
        makeRoundedBox(L.fenceW, L.curbH, L.curbD, 0.022, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matCurb
    ));
    curbMesh.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbMesh);

    const cobbleSpecs = [
        [-0.58, 0.068, 0.118, 0.28, 0.11, 0.055],
        [0.44, 0.064, 0.118, 0.24, 0.10, 0.052],
        [-0.32, 0.066, -0.118, 0.26, 0.105, 0.054],
        [0.62, 0.062, -0.118, 0.22, 0.098, 0.050]
    ];
    for (let i = 0; i < cobbleSpecs.length; i++) {
        const [cx, cy, cz, cw, ch, cd] = cobbleSpecs[i];
        const cob = makeMesh(`curb_cobble_${i + 1}`, makeRoundedBox(cw, ch, cd, 0.018, 1, 2.5), matCobble);
        cob.position.set(cx, cy, cz);
        cob.rotation.y = (rand() - 0.5) * 0.06;
        animGroup.add(cob);
    }

    const postH = topTrimStyle === 'capped_beam' ? L.wallH - L.capBeamH + 0.03 : L.wallH - 0.04;
    const postGeo = makeBambooCulmGeo(postH - 0.08, L.rPost, 4, 12, false);
    const postCapGeo = makeLatheProfile([
        [0, 0], [L.rPostCap, 0], [L.rPostCap, 0.024], [L.rPostCap * 0.84, 0.044], [0, 0.048]
    ], lodSeg(12, 8));
    const postCollarGeo = makeLatheProfile([
        [0, 0], [L.rPost + 0.014, 0], [L.rPost + 0.014, 0.055], [L.rPost + 0.008, 0.065], [0, 0.065]
    ], lodSeg(12, 8));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;
        const post = markNamedPart(makeMesh(`bamboo_end_post_${tag}`, postGeo, matBamboo));
        post.position.set(px, 0.08, 0);
        animGroup.add(post);

        const collar = makeMesh(`post_brass_collar_${tag}`, postCollarGeo, matBrass);
        collar.position.set(px, L.curbH - 0.015, 0);
        animGroup.add(collar);

        if (topTrimStyle !== 'capped_beam') {
            const cap = makeMesh(`post_top_cap_${tag}`, postCapGeo, matNode);
            cap.position.set(px, postH - 0.005, 0);
            animGroup.add(cap);
        }
    }
    postGeo.dispose();
    postCapGeo.dispose();
    postCollarGeo.dispose();

    const railGeo = makeRoundedBox(L.fenceW, L.railH, L.railD, 0.018, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
    const railNodeGeo = makeRoundedBox(0.024, L.railH + 0.012, L.railD + 0.012, 0.006, 1, 2.4);
    const railLevels = [
        { tag: 'low', y: L.lowRailY },
        { tag: 'high', y: L.highRailY }
    ];
    for (const rl of railLevels) {
        for (const zSgn of [-1, 1]) {
            const sideTag = zSgn > 0 ? 'front' : 'back';
            const rail = markNamedPart(makeMesh(`bamboo_rail_${rl.tag}_${sideTag}`, railGeo, matNode));
            rail.position.set(0, rl.y, zSgn * L.railZ);
            animGroup.add(rail);

            for (const [ni, nx] of [-0.52, 0.0, 0.52].entries()) {
                const rNode = makeMesh(`rail_node_${rl.tag}_${sideTag}_${ni + 1}`, railNodeGeo, matBamboo);
                rNode.position.set(nx, rl.y, zSgn * L.railZ);
                animGroup.add(rNode);
            }
        }
    }
    railGeo.dispose();
    railNodeGeo.dispose();

    const innerSpan = (L.postX - L.rPost - 0.055) * 2.0;
    const picketSpacing = picketCount > 1 ? innerSpan / (picketCount - 1) : 0;
    const picketTopBase = topTrimStyle === 'capped_beam'
        ? L.wallH - L.capBeamH + 0.025
        : (topTrimStyle === 'woven_trellis' ? L.highRailY + 0.05 : L.wallH - 0.04);

    for (let i = 0; i < picketCount; i++) {
        const px = picketCount > 1 ? -innerSpan * 0.5 + i * picketSpacing : 0;
        const heightJitter = topTrimStyle === 'slanted_tips' ? ((i % 2 === 0 ? 0.035 : -0.025) + (rand() - 0.5) * 0.02) : 0;
        const culmH = Math.max(0.45, picketTopBase + heightJitter - 0.08);
        const rCur = L.rPicket * (0.94 + rand() * 0.12);
        const isSlanted = topTrimStyle === 'slanted_tips';
        const pGeo = makeBambooCulmGeo(culmH, rCur, culmH > 1.15 ? 3 : 2, 10, isSlanted);
        const pMesh = makeMesh(`bamboo_picket_${i + 1}`, pGeo, i % 3 === 1 ? matNode : matBamboo);
        pMesh.position.set(px, 0.08, (rand() - 0.5) * 0.006);
        pMesh.rotation.z = (rand() - 0.5) * 0.024;
        pMesh.rotation.y = rand() * Math.PI * 2;
        animGroup.add(pMesh);
    }

    const addRopeLashing = (name, xPos, yPos, rHalfW, rHalfD) => {
        const zOut = L.railZ + L.railD * 0.5 + 0.010;
        const loopPtsA = [
            [xPos - rHalfW, yPos - 0.042, zOut],
            [xPos + rHalfW, yPos + 0.042, zOut],
            [xPos + rHalfW, yPos + 0.042, -zOut],
            [xPos - rHalfW, yPos - 0.042, -zOut]
        ];
        const loopPtsB = [
            [xPos - rHalfW, yPos + 0.042, zOut],
            [xPos + rHalfW, yPos - 0.042, zOut],
            [xPos + rHalfW, yPos - 0.042, -zOut],
            [xPos - rHalfW, yPos + 0.042, -zOut]
        ];
        const rTube = 0.011;
        const ropeA = makeMesh(`${name}_a`, makeTaperedTube(loopPtsA, rTube, 14, 6, { closed: true }), matRope);
        const ropeB = makeMesh(`${name}_b`, makeTaperedTube(loopPtsB, rTube, 14, 6, { closed: true }), matRope);
        animGroup.add(ropeA, ropeB);
    };

    for (const rl of railLevels) {
        addRopeLashing(`rope_tie_l_${rl.tag}`, L.postX, rl.y, L.rPost + 0.012, L.railZ);
        addRopeLashing(`rope_tie_r_${rl.tag}`, -L.postX, rl.y, L.rPost + 0.012, L.railZ);
        addRopeLashing(`rope_tie_mid_${rl.tag}`, 0, rl.y, L.rPicket + 0.014, L.railZ);
    }

    if (topTrimStyle === 'capped_beam') {
        const capBeam = markNamedPart(makeMesh(
            'fence_top_cap_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(L.fenceW, L.capBeamH, L.capBeamD, 0.024, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] })),
            matNode
        ));
        capBeam.position.set(0, L.wallH - L.capBeamH * 0.5, 0);
        animGroup.add(capBeam);

        const capTieGeo = makeRoundedBox(0.056, L.capBeamH + 0.016, L.capBeamD + 0.016, 0.010, 1, 2.4);
        for (const [ti, tx] of [-0.66, 0.0, 0.66].entries()) {
            const tie = makeMesh(`cap_beam_rope_band_${ti + 1}`, capTieGeo, matRope);
            tie.position.set(tx, L.wallH - L.capBeamH * 0.5, 0);
            animGroup.add(tie);
        }
        capTieGeo.dispose();
    } else if (topTrimStyle === 'woven_trellis') {
        const topBar = markNamedPart(makeMesh(
            'trellis_top_rail',
            makeRoundedBox(L.fenceW, 0.072, 0.088, 0.018, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
            matNode
        ));
        topBar.position.set(0, L.trellisTopY, 0);
        animGroup.add(topBar);

        const yBot = L.highRailY;
        const yTop = L.trellisTopY;
        const bays = [-0.84, -0.42, 0.0, 0.42, 0.84];
        for (let b = 0; b < bays.length - 1; b++) {
            const x0 = bays[b];
            const x1 = bays[b + 1];
            const diagA = makeStrutBetween(`trellis_diag_a_${b + 1}`, [x0, yBot, 0.012], [x1, yTop, 0.012], 0.016, matBamboo, { embed: 0.02, radialSeg: 8 });
            const diagB = makeStrutBetween(`trellis_diag_b_${b + 1}`, [x1, yBot, -0.012], [x0, yTop, -0.012], 0.016, matBamboo, { embed: 0.02, radialSeg: 8 });
            animGroup.add(diagA, diagB);
        }
    }

    const plaqueMesh = markNamedPart(makeMesh(
        'fence_seal_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.145, 0.024, 0.008, 1, 2.4)),
        matPlaque
    ));
    plaqueMesh.position.set(-0.34, L.highRailY - 0.18, L.railZ + L.railD * 0.5 + 0.014);
    animGroup.add(plaqueMesh);
    mountSurfaceDecal('fence_seal_decal', plaqueMesh, matSealDecal, [0.20, 0.115], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const leafGeo = makeBeveledExtrude([
        [0, 0], [0.028, 0.05], [0.018, 0.14], [0, 0.19], [-0.018, 0.14], [-0.028, 0.05]
    ], 0.008, 0.003, { axis: 'z', cornerRadius: 0.006 });
    const addBambooSprig = (prefix, xPos, yBase, zPos, flipX) => {
        const sprig = makeGroup(prefix);
        sprig.position.set(xPos, yBase, zPos);
        const stem = makeMesh(`${prefix}_stem`, makeTaperedTube([[0, -0.02, 0], [flipX * 0.04, 0.14, 0.02], [flipX * 0.09, 0.28, 0.04]], [0.012, 0.008, 0.005], 8, 6), matBamboo);
        sprig.add(stem);
        const bladeSpecs = [
            [flipX * 0.04, 0.14, 0.02, -0.35, flipX * 0.65],
            [flipX * 0.07, 0.22, 0.03, -0.25, -flipX * 0.55],
            [flipX * 0.09, 0.27, 0.04, -0.18, flipX * 0.22]
        ];
        for (let k = 0; k < bladeSpecs.length; k++) {
            const [bx, by, bz, rx, rz] = bladeSpecs[k];
            const blade = makeMesh(`${prefix}_leaf_${k + 1}`, leafGeo, matLeaf);
            blade.position.set(bx, by, bz);
            blade.rotation.set(rx, flipX * 0.3, rz);
            sprig.add(blade);
        }
        animGroup.add(sprig);
    };
    addBambooSprig('sprout_base_l', 0.72, L.curbH - 0.01, 0.085, -1);
    addBambooSprig('sprout_base_r', -0.74, L.curbH - 0.01, -0.085, 1);
    leafGeo.dispose();

    if (hasGardenLantern) {
        const lanternX = 0.64;
        const lanternZ = 0.19;
        const armY = Math.min(L.wallH - 0.16, L.highRailY + 0.06);
        const armStrut = markNamedPart(makeStrutBetween(
            'lantern_cantilever_arm',
            [L.postX, armY, 0.02],
            [lanternX, armY + 0.04, lanternZ],
            [0.018, 0.014],
            matNode,
            { embed: 0.025, radialSeg: 8 }
        ));
        const braceStrut = makeStrutBetween(
            'lantern_brace_strut',
            [L.postX, armY - 0.18, 0.02],
            [lanternX + 0.11, armY + 0.01, lanternZ * 0.62],
            0.012,
            matNode,
            { embed: 0.02, radialSeg: 8 }
        );
        const hookRod = makeStrutBetween(
            'lantern_hang_rod',
            [lanternX, armY + 0.04, lanternZ],
            [lanternX, armY - 0.06, lanternZ],
            0.008,
            matBrass,
            { embed: 0.015, radialSeg: 6 }
        );
        animGroup.add(armStrut, braceStrut, hookRod);

        const lCenterY = armY - 0.18;
        const lanternTop = markNamedPart(makeMesh(
            'lantern_cap_top',
            makeLatheProfile([[0, 0], [0.095, 0], [0.082, 0.028], [0.032, 0.052], [0, 0.056]], lodSeg(10, 6)),
            matPlaque
        ));
        lanternTop.position.set(lanternX, lCenterY + 0.085, lanternZ);

        const lanternBot = makeMesh(
            'lantern_cap_bot',
            makeLatheProfile([[0, 0], [0.042, 0.005], [0.086, 0.024], [0.086, 0.044], [0, 0.044]], lodSeg(10, 6)),
            matPlaque
        );
        lanternBot.position.set(lanternX, lCenterY - 0.125, lanternZ);

        const lanternCore = markNamedPart(makeMesh(
            'lantern_washi_core',
            makeLatheProfile([
                [0, -0.085], [0.058, -0.085], [0.072, -0.04], [0.076, 0], [0.072, 0.04], [0.058, 0.085], [0, 0.085]
            ], lodSeg(12, 8)),
            matLanternGlow,
            false
        ));
        lanternCore.position.set(lanternX, lCenterY, lanternZ);
        animGroup.add(lanternTop, lanternBot, lanternCore);

        const ribGeo = makeRoundedBox(0.014, 0.18, 0.014, 0.003, 1, 2.2);
        for (let r = 0; r < 4; r++) {
            const ang = (r * Math.PI * 0.5) + Math.PI * 0.25;
            const rib = makeMesh(`lantern_frame_rib_${r + 1}`, ribGeo, matPlaque);
            rib.position.set(lanternX + Math.cos(ang) * 0.076, lCenterY, lanternZ + Math.sin(ang) * 0.076);
            rib.rotation.y = -ang;
            animGroup.add(rib);
        }
        ribGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_bamboo_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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