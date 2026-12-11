// Asset: modular_wooden_ramp | Pack: platformer | OpenPoly3D V1.0 Recipe
// 2m grid-locked modular timber ramp with trestle bracing, optional railings, and corner lantern.

export const meta = {
    id: 'modular_wooden_ramp',
    name: 'Modular Wooden Ramp',
    pack: 'platformer',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_ramp', 'tiling_platform'],
    sceneTags: ['modular', 'ramp', 'wooden', 'platformer', 'timber', 'slope'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'weathered_pine', 'mine_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rampHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.6, max: 1.4, step: 0.2 },
        plankCount: { type: 'number', group: 'proportion', default: 9, min: 7, max: 11, step: 2 },
        railingStyle: { type: 'select', group: 'structure', default: 'both', options: ['both', 'none', 'left_only'] },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Artisan Oak Ramp',
            values: { colorway: 'warm_oak', accentColor: '', rampHeight: 1.0, plankCount: 9, railingStyle: 'both', hasLanternPost: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Slope',
            values: { colorway: 'weathered_pine', accentColor: '', rampHeight: 0.6, plankCount: 7, railingStyle: 'none', hasLanternPost: false, nightMode: false }
        },
        grand_max: {
            label: 'Steep Guarded Ramp',
            values: { colorway: 'warm_oak', accentColor: '', rampHeight: 1.4, plankCount: 11, railingStyle: 'both', hasLanternPost: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Mine Ramp',
            values: { colorway: 'mine_timber', accentColor: '#FF9E2C', rampHeight: 1.0, plankCount: 9, railingStyle: 'left_only', hasLanternPost: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Pine Beacon',
            values: { colorway: 'weathered_pine', accentColor: '#4FC3F7', rampHeight: 1.2, plankCount: 9, railingStyle: 'none', hasLanternPost: true, nightMode: false }
        }
    },
    relatedAssets: ['modular_wooden_platform', 'modular_wooden_bridge', 'modular_wooden_stairs', 'modular_crate_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'weathered_pine', 'mine_timber'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rampHeight = clamp(options.rampHeight, 0.6, 1.4, 1.0);
    const plankCount = clampInt(options.plankCount, 7, 11, 9);
    const railingStyle = pick(options.railingStyle, ['both', 'none', 'left_only'], 'both');
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, rampHeight, plankCount, railingStyle, hasLanternPost, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_oak: { woodMain: '#9C6B3F', woodBeam: '#6E4726', woodTrim: '#B58352', iron: '#3A414A', brass: '#D4A24C', stone: '#78808B', glow: '#FF9E2C', stencil: '#F3E5C8' },
        weathered_pine: { woodMain: '#8D7B63', woodBeam: '#5C4E3E', woodTrim: '#A7957B', iron: '#363D45', brass: '#C49A52', stone: '#70777F', glow: '#4FC3F7', stencil: '#EFECE3' },
        mine_timber: { woodMain: '#765236', woodBeam: '#4C3320', woodTrim: '#8E6747', iron: '#2F353D', brass: '#C98F3A', stone: '#5F6670', glow: '#FF9E2C', stencil: '#E6D2A8' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const slopeRun = 1.92;
    const slopeRise = rampHeight - 0.04;
    const L = strictLayout({
        rampW: 2.0,
        rampD: 2.0,
        rampH: rampHeight,
        slopeRun,
        slopeRise,
        slopeAngle: Math.atan2(slopeRise, slopeRun),
        slopeLen: Math.hypot(slopeRun, slopeRise),
        plankCount,
        plankThick: 0.056,
        stringerW: 0.13,
        stringerX: 0.86,
        railX: 0.90,
        railH: 0.78,
        postW: 0.095,
        totalH: rampHeight + (hasLanternPost ? 0.96 : (railingStyle !== 'none' ? 0.84 : 0.06))
    });

    const evalDeckY = (z) => 0.04 + ((0.96 - z) / L.slopeRun) * L.slopeRise;
    const sm = roleProfile.smoothness || 2.5;

    const matWoodMain = makeMat('mat_ramp_wood_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.totalH]
    });
    const matWoodBeam = makeMat('mat_ramp_wood_beam', 'wood_natural', {
        color: pal.woodBeam, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.totalH]
    });
    const matWoodTrim = makeMat('mat_ramp_wood_trim', 'secondary_trim', {
        color: pal.woodTrim, roughness: 0.68, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.totalH]
    });
    const matIron = makeMat('mat_ramp_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_ramp_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matStone = makeMat('mat_ramp_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, 0.24]
    });
    const matLanternGlass = makeMat('mat_ramp_lantern_glass', 'glass_clear', {
        color: '#D8F1FF', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.38, depthWrite: false, renderOrder: 6
    });
    const matLanternGlow = makeMat('mat_ramp_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_ramp_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stencil;
        ctx.globalAlpha = 0.72;
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.14);
        ctx.lineTo(w * 0.76, h * 0.56);
        ctx.lineTo(w * 0.62, h * 0.56);
        ctx.lineTo(w * 0.50, h * 0.36);
        ctx.lineTo(w * 0.38, h * 0.56);
        ctx.lineTo(w * 0.24, h * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.fillRect(w * 0.24, h * 0.68, w * 0.52, h * 0.12);
        ctx.globalAlpha = 1.0;
    }, { width: 256, height: 128, roughness: 0.82, metalness: 0.0, alphaTest: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ramp_wood_main) matByName.mat_ramp_wood_main.color.set(p.woodMain);
        if (matByName.mat_ramp_wood_beam) matByName.mat_ramp_wood_beam.color.set(p.woodBeam);
        if (matByName.mat_ramp_wood_trim) matByName.mat_ramp_wood_trim.color.set(p.woodTrim);
        if (matByName.mat_ramp_iron) matByName.mat_ramp_iron.color.set(p.iron);
        if (matByName.mat_ramp_brass) matByName.mat_ramp_brass.color.set(p.brass);
        if (matByName.mat_ramp_stone) matByName.mat_ramp_stone.color.set(p.stone);
        if (matByName.mat_ramp_lantern_glow) {
            matByName.mat_ramp_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_ramp_lantern_glow, g, 0.35);
            setNightEmissive(matByName.mat_ramp_lantern_glow, g, 1.65);
        }
    });

    // 1. Primary Structure: Flush 2.000m Mating Sills, Footings, Stringers & Trestle Frame
    const frontSill = markNamedPart(makeMesh(
        'ramp_front_sill',
        makeRoundedBox(L.rampW, 0.042, 0.12, 0.008, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matWoodBeam
    ));
    frontSill.position.set(0, 0.021, 0.94);
    animGroup.add(frontSill);

    const topHeader = markNamedPart(makeMesh(
        'ramp_top_header',
        makeRoundedBox(L.rampW, 0.11, 0.11, 0.010, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matWoodBeam
    ));
    topHeader.position.set(0, L.rampH - 0.055, -0.945);
    animGroup.add(topHeader);

    const rearMudsill = markNamedPart(makeMesh(
        'ramp_rear_mudsill',
        makeRoundedBox(1.88, 0.09, 0.14, 0.012, 1, sm),
        matWoodBeam
    ));
    rearMudsill.position.set(0, 0.045, -0.84);
    animGroup.add(rearMudsill);

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.08, 0.22, 0.014, 1, 2.4));
    for (const [fx, fz, tag] of [[-0.86, -0.84, 'rear_r'], [0.86, -0.84, 'rear_l'], [-0.86, -0.10, 'mid_r'], [0.86, -0.10, 'mid_l']]) {
        const foot = makeMesh(`ramp_footing_${tag}`, footGeo, matStone);
        foot.position.set(fx, 0.04, fz);
        animGroup.add(foot);
    }
    footGeo.dispose();

    const strTopFront = evalDeckY(0.94) - L.plankThick * 0.65;
    const strTopRear = evalDeckY(-0.94) - L.plankThick * 0.65;
    const strBotRear = Math.max(0.08, strTopRear - 0.19);
    const stringerPts = [
        [0.94, 0.0],
        [0.94, Math.max(0.035, strTopFront)],
        [-0.94, strTopRear],
        [-0.94, strBotRear],
        [0.54, 0.0]
    ];
    const stringerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stringerPts, L.stringerW, 0.008, { axis: 'x', cornerRadius: 0.008 }));
    for (const [sx, tag] of [[L.stringerX, 'l'], [0, 'c'], [-L.stringerX, 'r']]) {
        const str = markNamedPart(makeMesh(`ramp_stringer_${tag}`, stringerGeo, matWoodBeam));
        str.position.set(sx, 0, 0);
        animGroup.add(str);
    }
    stringerGeo.dispose();

    const rearPostH = Math.max(0.24, evalDeckY(-0.84) - L.plankThick * 0.5);
    const rearPostGeo = makeRoundedBox(0.11, rearPostH, 0.11, 0.010, 1, sm);
    for (const [px, tag] of [[L.stringerX, 'l'], [0, 'c'], [-L.stringerX, 'r']]) {
        const rp = markNamedPart(makeMesh(`ramp_rear_post_${tag}`, rearPostGeo, matWoodBeam));
        rp.position.set(px, rearPostH * 0.5 + 0.02, -0.84);
        animGroup.add(rp);
    }
    rearPostGeo.dispose();

    const midPostH = Math.max(0.18, evalDeckY(-0.10) - L.plankThick * 0.55);
    const midPostGeo = makeRoundedBox(0.10, midPostH, 0.10, 0.010, 1, sm);
    for (const [px, tag] of [[L.stringerX, 'l'], [-L.stringerX, 'r']]) {
        const mp = makeMesh(`ramp_mid_post_${tag}`, midPostGeo, matWoodBeam);
        mp.position.set(px, midPostH * 0.5 + 0.02, -0.10);
        animGroup.add(mp);
    }
    midPostGeo.dispose();

    const midTieBeam = makeMesh('ramp_mid_tie_beam', makeRoundedBox(1.76, 0.085, 0.085, 0.010, 1, sm), matWoodBeam);
    midTieBeam.position.set(0, Math.min(midPostH * 0.55, 0.24), -0.10);
    animGroup.add(midTieBeam);

    // Rear X-bracing (staggered in Z by ±0.018m to prevent coplanar Z-fighting)
    const braceTopY = Math.max(0.22, rearPostH - 0.10);
    makeStrutBetween('ramp_rear_brace_1', [-0.82, 0.10, -0.858], [0.82, braceTopY, -0.858], 0.032, matWoodTrim, { embed: 0.025, radialSeg: 6, parent: animGroup });
    makeStrutBetween('ramp_rear_brace_2', [0.82, 0.10, -0.822], [-0.82, braceTopY, -0.822], 0.032, matWoodTrim, { embed: 0.025, radialSeg: 6, parent: animGroup });

    // Side diagonal knee braces
    for (const [sx, tag] of [[L.stringerX, 'l'], [-L.stringerX, 'r']]) {
        makeStrutBetween(`ramp_side_brace_${tag}`, [sx, 0.14, -0.82], [sx, evalDeckY(-0.28) - 0.12, -0.28], 0.030, matWoodTrim, { embed: 0.025, radialSeg: 6, parent: animGroup });
    }

    // 2. Secondary Structure: Individual Sloped 2.000m Deck Planks & Traction Cleats
    const plankSpanZ = 1.76;
    const plankStepZ = plankSpanZ / L.plankCount;
    const plankDepth = (L.slopeLen / L.plankCount) * 0.88;
    const plankGeo = makeRoundedBox(L.rampW, L.plankThick, plankDepth, 0.008, { segments: 1, smoothness: sm, flatAxes: ['x'] });
    let midPlankMesh = null;
    const midIdx = Math.floor(L.plankCount * 0.5);

    for (let i = 0; i < L.plankCount; i++) {
        const pz = 0.88 - (i + 0.5) * plankStepZ;
        const microY = (rand() - 0.5) * 0.003;
        const microPitch = (rand() - 0.5) * 0.012;
        const pMat = (i % 3 === 1) ? matWoodTrim : matWoodMain;
        const plank = makeMesh(`ramp_plank_${i + 1}`, plankGeo, pMat);
        plank.position.set(0, evalDeckY(pz) - L.plankThick * 0.45 + microY, pz);
        plank.rotation.x = L.slopeAngle + microPitch;
        if (i === midIdx) {
            markNamedPart(plank);
            midPlankMesh = plank;
        }
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.56, 0.024, 0.052, 0.006, 1, 2.4));
    for (const [ci, cz] of [[1, 0.56], [2, 0.0], [3, -0.56]]) {
        const cleat = makeMesh(`ramp_cleat_${ci}`, cleatGeo, matWoodBeam);
        cleat.position.set(0, evalDeckY(cz) + 0.006, cz);
        cleat.rotation.x = L.slopeAngle;
        animGroup.add(cleat);
    }
    cleatGeo.dispose();

    if (midPlankMesh) {
        const stencilH = Math.min(0.14, plankDepth * 0.76);
        mountSurfaceDecal('ramp_deck_stencil', midPlankMesh, matStencil, [0.36, stencilH], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 3. Structure Knob 1: Optional Side Railings (strictly inset within |x| <= 0.96m)
    const activeRailSides = railingStyle === 'both' ? [1, -1] : (railingStyle === 'left_only' ? [1] : []);
    if (activeRailSides.length > 0) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022, 0.036, L.postW + 0.022, 0.008, 1, 2.4));
        const collarGeo = makeRoundedBox(L.postW + 0.018, 0.045, L.postW + 0.018, 0.006, 1, 2.6);
        for (const sgn of activeRailSides) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * L.railX;
            const postZs = [0.76, 0.0, -0.80];
            for (let pi = 0; pi < postZs.length; pi++) {
                const pz = postZs[pi];
                const baseDeckY = evalDeckY(pz);
                const postH = L.railH + 0.08;
                const post = makeMesh(`rail_post_${tag}_${pi + 1}`, makeRoundedBox(L.postW, postH, L.postW, 0.010, 1, sm), matWoodBeam);
                post.position.set(rx, baseDeckY + postH * 0.5 - 0.06, pz);
                if (pi === 0) markNamedPart(post);
                animGroup.add(post);

                const cap = makeMesh(`rail_cap_${tag}_${pi + 1}`, capGeo, matWoodTrim);
                cap.position.set(rx, baseDeckY + L.railH + 0.028, pz);
                animGroup.add(cap);

                const collar = makeMesh(`rail_collar_${tag}_${pi + 1}`, collarGeo, matIron);
                collar.position.set(rx, baseDeckY + 0.04, pz);
                animGroup.add(collar);
            }
            const topYStart = evalDeckY(0.76) + L.railH - 0.06;
            const topYEnd = evalDeckY(-0.80) + L.railH - 0.06;
            const midYStart = evalDeckY(0.76) + L.railH * 0.48;
            const midYEnd = evalDeckY(-0.80) + L.railH * 0.48;
            makeStrutBetween(`rail_handrail_${tag}`, [rx, topYStart, 0.78], [rx, topYEnd, -0.82], 0.036, matWoodTrim, { embed: 0.02, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`rail_midbar_${tag}`, [rx, midYStart, 0.76], [rx, midYEnd, -0.80], 0.024, matWoodMain, { embed: 0.02, radialSeg: 6, parent: animGroup });
        }
        capGeo.dispose();
        collarGeo.dispose();
    }

    // 4. Structure Knob 2: Optional Upper-Corner Lantern Post (asymmetric focal accent)
    if (hasLanternPost) {
        const lx = -0.84;
        const lz = -0.84;
        const deckTopY = evalDeckY(lz);
        const postH = 0.94;
        const lPost = markNamedPart(makeMesh('lantern_post', makeRoundedBox(0.10, postH, 0.10, 0.012, 1, sm), matWoodBeam));
        lPost.position.set(lx, deckTopY + postH * 0.5 - 0.06, lz);
        animGroup.add(lPost);

        const lCap = makeMesh('lantern_post_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.125, 0.04, 0.125, 0.008, 1, 2.4)), matIron);
        lCap.position.set(lx, deckTopY + postH - 0.05, lz);
        animGroup.add(lCap);

        const armY = deckTopY + postH - 0.14;
        makeStrutBetween('lantern_arm_top', [lx, armY, lz], [lx + 0.24, armY + 0.02, lz + 0.20], 0.016, matIron, { embed: 0.02, radialSeg: 6, parent: animGroup });
        makeStrutBetween('lantern_arm_brace', [lx, armY - 0.18, lz], [lx + 0.14, armY, lz + 0.12], 0.013, matIron, { embed: 0.02, radialSeg: 6, parent: animGroup });

        const hangX = lx + 0.22;
        const hangZ = lz + 0.18;
        const hangTopY = armY + 0.01;
        makeStrutBetween('lantern_chain', [hangX, hangTopY, hangZ], [hangX, hangTopY - 0.09, hangZ], 0.010, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup });

        const roofGeo = makeFaceted(new THREE.ConeGeometry(0.105, 0.075, 4));
        roofGeo.rotateY(Math.PI * 0.25);
        const lRoof = makeMesh('lantern_roof', roofGeo, matIron);
        lRoof.position.set(hangX, hangTopY - 0.11, hangZ);
        animGroup.add(lRoof);
        roofGeo.dispose();

        const lGlass = makeMesh('lantern_glass', makeRoundedBox(0.12, 0.15, 0.12, 0.012, 1, 2.2), matLanternGlass, false);
        lGlass.position.set(hangX, hangTopY - 0.215, hangZ);
        animGroup.add(lGlass);

        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.042, 0));
        const lCore = markNamedPart(makeMesh('lantern_glow_core', coreGeo, matLanternGlow, false));
        lCore.position.set(hangX, hangTopY - 0.215, hangZ);
        animGroup.add(lCore);
        coreGeo.dispose();

        const lBase = makeMesh('lantern_base', makeRoundedBox(0.135, 0.032, 0.135, 0.008, 1, 2.4), matIron);
        lBase.position.set(hangX, hangTopY - 0.30, hangZ);
        animGroup.add(lBase);
    }

    // 5. Tertiary Hardware: Chunky Iron Reinforcement Straps & Brass Bolts
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.12, 0.24, 0.004, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.018, 6);
    boltGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.stringerX + L.stringerW * 0.5 + 0.007);
        for (const [si, sz] of [[1, -0.78], [2, -0.10]]) {
            const sy = evalDeckY(sz) - 0.11;
            const strap = makeMesh(`iron_strap_${tag}_${si}`, strapGeo, matIron);
            strap.position.set(sx, sy, sz);
            strap.rotation.x = L.slopeAngle;
            animGroup.add(strap);

            const bolt = makeMesh(`brass_bolt_${tag}_${si}`, boltGeo, matBrass);
            bolt.position.set(sx + sgn * 0.008, sy, sz);
            animGroup.add(bolt);
        }
    }
    strapGeo.dispose();
    boltGeo.dispose();

    // 6. Modular Sockets & Sloped OBB Physics Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall'] });
    addSocket('exit_port', animGroup, [0, L.rampH, -1.0], [0, Math.PI, 0], { accepts: ['modular_wall'] });

    addCollider({
        name: 'col_ramp_slope',
        type: 'box',
        parentNode: animGroup,
        center: [0, (0.04 + L.rampH) * 0.5 - 0.06, 0],
        rot: [L.slopeAngle, 0, 0],
        halfExtents: [1.0, 0.08, L.slopeLen * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_ramp_trestle',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.rampH * 0.42, -0.58],
        halfExtents: [0.95, L.rampH * 0.42, 0.38],
        layer: 'architecture'
    });
    for (const sgn of activeRailSides) {
        const tag = sgn > 0 ? 'l' : 'r';
        addCollider({
            name: `col_rail_${tag}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgn * L.railX, (0.04 + L.rampH) * 0.5 + L.railH * 0.46, 0],
            rot: [L.slopeAngle, 0, 0],
            halfExtents: [0.06, L.railH * 0.5, L.slopeLen * 0.44],
            layer: 'architecture'
        });
    }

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