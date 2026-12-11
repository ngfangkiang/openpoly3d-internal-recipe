// Asset: modular_fence_wood_rail | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.000m Grid-Locked Wood Rail Fence
// Features: Flat-X seamless mating rails, stepped stone footings, iron hardware, cross-brace & post lantern

export const meta = {
    id: 'modular_fence_wood_rail',
    name: 'Modular Fence Wood Rail',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'boundary_barrier', 'tiling_fence'],
    sceneTags: ['fence', 'wood', 'rail', 'modular', 'boundary', 'ranch', 'farm', 'rural'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranch_cedar', options: ['ranch_cedar', 'weathered_pine', 'dark_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.2, min: 0.95, max: 1.5, step: 0.05 },
        railCount: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasCrossBrace: { type: 'boolean', group: 'structure', default: true },
        hasPostLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Ranch Cedar Rail',
            values: { colorway: 'ranch_cedar', accentColor: '', fenceHeight: 1.2, railCount: 3, hasCrossBrace: true, hasPostLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Two-Rail Paddock',
            values: { colorway: 'weathered_pine', accentColor: '', fenceHeight: 0.95, railCount: 2, hasCrossBrace: false, hasPostLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Estate Timber',
            values: { colorway: 'dark_timber', accentColor: '', fenceHeight: 1.5, railCount: 4, hasCrossBrace: true, hasPostLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Trailhead Night',
            values: { colorway: 'ranch_cedar', accentColor: '#FF9E2C', fenceHeight: 1.25, railCount: 3, hasCrossBrace: false, hasPostLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Weathered Cross-Brace',
            values: { colorway: 'weathered_pine', accentColor: '#FFD166', fenceHeight: 1.35, railCount: 2, hasCrossBrace: true, hasPostLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_fence_wood_gate', 'modular_fence_wood_corner', 'modular_fence_wood_endpost', 'wooden_ranch_signpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranch_cedar', 'weathered_pine', 'dark_timber'], 'ranch_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 0.95, 1.5, 1.2);
    const railCount = clampInt(options.railCount, 2, 4, 3);
    const hasCrossBrace = options.hasCrossBrace !== undefined ? Boolean(options.hasCrossBrace) : true;
    const hasPostLantern = options.hasPostLantern !== undefined ? Boolean(options.hasPostLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, railCount, hasCrossBrace, hasPostLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ranch_cedar: {
            wood: '#9C6B3F',
            woodTrim: '#6E4726',
            stone: '#7A828E',
            iron: '#3A414A',
            brass: '#D4A24C',
            glass: '#8FD3F4',
            glow: '#FF9E2C'
        },
        weathered_pine: {
            wood: '#A6937C',
            woodTrim: '#756656',
            stone: '#83898F',
            iron: '#454C54',
            brass: '#C29B56',
            glass: '#9AD4EC',
            glow: '#FFD166'
        },
        dark_timber: {
            wood: '#68472D',
            woodTrim: '#462E1C',
            stone: '#646B75',
            iron: '#2E343D',
            brass: '#C9953E',
            glass: '#88C8E8',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ranch_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        spanW: 2.0,
        fenceH: fenceHeight,
        postX: 0.87,
        postW: 0.148,
        postD: 0.148,
        postCapW: 0.184,
        postCapH: 0.064,
        centerPostW: 0.106,
        centerPostD: 0.118,
        footingW: 0.214,
        footingD: 0.214,
        footingH: 0.11,
        centerFootingW: 0.16,
        centerFootingD: 0.16,
        centerFootingH: 0.085,
        railH: 0.105,
        railD: 0.056,
        railBottomY: 0.27,
        railTopY: fenceHeight - 0.21,
        braceW: 0.068,
        braceD: 0.042,
        rBolt: 0.013,
        rLantern: 0.068
    });

    const aoRange = [0, L.fenceH + (hasPostLantern ? 0.34 : 0.08)];

    const matWood = makeMat('mat_fence_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        aoYRange: aoRange, microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodTrim = makeMat('mat_fence_wood_trim', 'secondary_trim', {
        color: pal.woodTrim, roughness: 0.70, metalness: 0.03,
        aoYRange: aoRange, microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: aoRange, microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_fence_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#53351D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5E6CC';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOT 04', w * 0.5, h * 0.48, w - 36);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(42, h * 0.74, w - 84, 6);
    }, { width: 256, height: 128, roughness: 0.68, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranch_cedar;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_wood) matByName.mat_fence_wood.color.set(p.wood);
        if (matByName.mat_fence_wood_trim) matByName.mat_fence_wood_trim.color.set(p.woodTrim);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(gHex);
            setDayEmissive(matByName.mat_lantern_glow, gHex, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, gHex, 1.65);
        }
    });

    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footingW, L.footingH, L.footingD, 0.018, { segments: 2, smoothness: 2.3, taper: 0.90 }));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024, 0.085, L.postD + 0.024, 0.010, { segments: 1, smoothness: 2.6 }));
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.fenceH - 0.04, L.postD, 0.016, { segments: 2, smoothness: 2.4 }));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postCapW, L.postCapH, L.postCapW, 0.014, { segments: 2, smoothness: 2.4, taper: 0.72 }));
    const finialGeo = makeLatheProfile([
        [0, 0], [0.036, 0], [0.038, 0.016], [0.022, 0.026], [0.030, 0.048], [0.014, 0.062], [0, 0.066]
    ], lodSeg(10, 8));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022, 0.042, L.postD + 0.022, 0.008, { segments: 1, smoothness: 2.6 }));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.08, 0.018, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    let leftPostMesh = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const footing = markNamedPart(makeMesh(`footing_stone_${tag}`, footingGeo, matStone));
        footing.position.set(px, L.footingH * 0.5, 0);
        animGroup.add(footing);

        const shoe = markNamedPart(makeMesh(`base_shoe_${tag}`, shoeGeo, matIron));
        shoe.position.set(px, L.footingH + 0.032, 0);
        animGroup.add(shoe);

        const post = markNamedPart(makeMesh(`post_${tag}`, postGeo, matWoodTrim));
        post.position.set(px, (L.fenceH - 0.04) * 0.5 + 0.04, 0);
        animGroup.add(post);
        if (sgn < 0) leftPostMesh = post;

        const collar = makeMesh(`post_collar_${tag}`, collarGeo, matIron);
        collar.position.set(px, L.fenceH - 0.075, 0);
        animGroup.add(collar);

        const cap = markNamedPart(makeMesh(`post_cap_${tag}`, capGeo, matWoodTrim));
        cap.position.set(px, L.fenceH + L.postCapH * 0.5 - 0.012, 0);
        animGroup.add(cap);

        if (!(hasPostLantern && sgn > 0)) {
            const finial = makeMesh(`post_finial_${tag}`, finialGeo, matBrass);
            finial.position.set(px, L.fenceH + L.postCapH - 0.020, 0);
            animGroup.add(finial);
        }

        for (const zSgn of [-1, 1]) {
            const bTag = zSgn > 0 ? 'f' : 'b';
            const bolt = makeMesh(`shoe_bolt_${tag}_${bTag}`, boltGeo, matBrass);
            bolt.position.set(px, L.footingH + 0.034, zSgn * (L.postD * 0.5 + 0.015));
            animGroup.add(bolt);
        }
    }
    footingGeo.dispose();
    shoeGeo.dispose();
    postGeo.dispose();
    capGeo.dispose();
    finialGeo.dispose();
    collarGeo.dispose();

    const centerFootingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.centerFootingW, L.centerFootingH, L.centerFootingD, 0.014, { segments: 2, smoothness: 2.3, taper: 0.90 }));
    const centerFooting = markNamedPart(makeMesh('footing_stone_c', centerFootingGeo, matStone));
    centerFooting.position.set(0, L.centerFootingH * 0.5, 0);
    animGroup.add(centerFooting);
    centerFootingGeo.dispose();

    const centerPostH = L.railTopY + L.railH * 0.65;
    const centerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.centerPostW, centerPostH - 0.03, L.centerPostD, 0.014, { segments: 2, smoothness: 2.4 }));
    const centerPost = markNamedPart(makeMesh('post_center', centerPostGeo, matWoodTrim));
    centerPost.position.set(0, (centerPostH - 0.03) * 0.5 + 0.03, 0);
    centerPost.rotation.z = (rand() - 0.5) * 0.028;
    animGroup.add(centerPost);
    centerPostGeo.dispose();

    const centerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.centerPostW + 0.028, 0.042, L.centerPostD + 0.028, 0.010, { segments: 1, smoothness: 2.5, taper: 0.78 }));
    const centerCap = makeMesh('post_cap_c', centerCapGeo, matIron);
    centerCap.position.set(0, centerPostH + 0.010, 0);
    animGroup.add(centerCap);
    centerCapGeo.dispose();

    const railYs = [];
    for (let i = 0; i < railCount; i++) {
        const t = railCount === 1 ? 0.5 : i / (railCount - 1);
        railYs.push(L.railBottomY + t * (L.railTopY - L.railBottomY));
    }

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, L.railH, L.railD, 0.012, { segments: 2, smoothness: 2.4, flatAxes: ['x'] }));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, L.railH + 0.026, L.railD + 0.028, 0.008, { segments: 1, smoothness: 2.6 }));
    const wedgeGeo = makeBeveledExtrude([[-0.016, 0], [0.016, 0], [0.011, 0.052], [-0.011, 0.052]], 0.022, 0.004, { axis: 'z', cornerRadius: 0.004 });

    for (let i = 0; i < railYs.length; i++) {
        const ry = railYs[i];
        const rail = markNamedPart(makeMesh(`rail_${i + 1}`, railGeo, matWood));
        rail.position.set(0, ry, 0);
        animGroup.add(rail);

        for (const sgn of [-1, 1]) {
            const side = sgn < 0 ? 'l' : 'r';
            const bx = sgn * (L.postX - L.postW * 0.5 - 0.024);
            const brk = makeMesh(`rail_bracket_${i + 1}_${side}`, bracketGeo, matIron);
            brk.position.set(bx, ry, 0);
            animGroup.add(brk);

            for (const zSgn of [-1, 1]) {
                const fTag = zSgn > 0 ? 'f' : 'b';
                const rBolt = makeMesh(`rail_bolt_${i + 1}_${side}_${fTag}`, boltGeo, matBrass);
                rBolt.position.set(bx, ry, zSgn * (L.railD * 0.5 + 0.018));
                animGroup.add(rBolt);
            }
        }

        const cBracket = makeMesh(`rail_center_clamp_${i + 1}`, bracketGeo, matIron);
        cBracket.position.set(0, ry, 0);
        animGroup.add(cBracket);
    }
    railGeo.dispose();
    bracketGeo.dispose();

    for (const sgn of [-1, 1]) {
        const peg = makeMesh(`tenon_wedge_${sgn < 0 ? 'l' : 'r'}`, wedgeGeo, matWoodTrim);
        peg.position.set(sgn * (L.postX - 0.042), railYs[railYs.length - 1] + L.railH * 0.42, L.postD * 0.5 + 0.004);
        animGroup.add(peg);
    }
    wedgeGeo.dispose();

    if (hasCrossBrace) {
        const yLo = railYs[0] + 0.02;
        const yHi = railYs[railYs.length - 1] - 0.02;
        const xSpan = L.postX - L.postW * 0.5 - 0.015;
        const xMid = L.centerPostW * 0.5 + 0.010;

        for (const sgn of [-1, 1]) {
            const side = sgn < 0 ? 'l' : 'r';
            const pA = [sgn * xSpan, yLo, 0.008];
            const pB = [sgn * xMid, yHi, 0.008];
            const pC = [sgn * xSpan, yHi, -0.008];
            const pD = [sgn * xMid, yLo, -0.008];

            const diag1 = markNamedPart(makeStrutBetween(`cross_brace_${side}_1`, pA, pB, [0.026, 0.026], matWood, { embed: 0.016, radialSeg: 6, parent: animGroup }));
            const diag2 = markNamedPart(makeStrutBetween(`cross_brace_${side}_2`, pC, pD, [0.026, 0.026], matWood, { embed: 0.016, radialSeg: 6, parent: animGroup }));
            void diag1;
            void diag2;

            const cx = sgn * (xSpan + xMid) * 0.5;
            const cy = (yLo + yHi) * 0.5;
            const tieGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [0, 0.056], [0.056, 0], [0, -0.056], [-0.056, 0]
            ], 0.068, 0.006, { axis: 'z', cornerRadius: 0.008 }));
            const tiePlate = markNamedPart(makeMesh(`brace_tie_plate_${side}`, tieGeo, matIron));
            tiePlate.position.set(cx, cy, 0);
            animGroup.add(tiePlate);
            tieGeo.dispose();

            for (const zSgn of [-1, 1]) {
                const cBolt = makeMesh(`brace_bolt_${side}_${zSgn > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
                cBolt.position.set(cx, cy, zSgn * 0.038);
                animGroup.add(cBolt);
            }
        }
    }

    if (hasPostLantern) {
        const lx = L.postX;
        const baseY = L.fenceH + L.postCapH - 0.016;

        const pedGeo = makeLatheProfile([
            [0, 0], [0.058, 0], [0.054, 0.022], [0.034, 0.036], [0.048, 0.056], [0, 0.056]
        ], lodSeg(10, 8));
        const ped = markNamedPart(makeMesh('lantern_pedestal', pedGeo, matIron));
        ped.position.set(lx, baseY, 0);
        animGroup.add(ped);
        pedGeo.dispose();

        const glassH = 0.145;
        const glassY = baseY + 0.052 + glassH * 0.5;
        const glassGeo = makeRoundedBox(L.rLantern * 1.65, glassH, L.rLantern * 1.65, 0.010, { segments: 1, smoothness: 2.6, taper: 1.14 });
        const glassMesh = markNamedPart(makeMesh('lantern_glass', glassGeo, matGlass, false));
        glassMesh.position.set(lx, glassY, 0);
        animGroup.add(glassMesh);
        glassGeo.dispose();

        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.032, 0));
        const coreMesh = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matGlow, false));
        coreMesh.position.set(lx, glassY - 0.012, 0);
        coreMesh.scale.set(0.85, 1.35, 0.85);
        animGroup.add(coreMesh);
        coreGeo.dispose();

        const cageOffsets = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
        for (let ci = 0; ci < cageOffsets.length; ci++) {
            const [sx, sz] = cageOffsets[ci];
            const barA = [lx + sx * 0.050, baseY + 0.048, sz * 0.050];
            const barB = [lx + sx * 0.058, baseY + 0.056 + glassH, sz * 0.058];
            makeStrutBetween(`lantern_cage_bar_${ci + 1}`, barA, barB, [0.008, 0.008], matIron, { embed: 0.008, radialSeg: 6, parent: animGroup });
        }

        const hoodGeo = makeLatheProfile([
            [0, 0], [0.088, 0], [0.076, 0.024], [0.044, 0.056], [0.022, 0.074], [0, 0.080]
        ], lodSeg(10, 8));
        const hood = markNamedPart(makeMesh('lantern_hood', hoodGeo, matIron));
        hood.position.set(lx, baseY + 0.052 + glassH - 0.006, 0);
        animGroup.add(hood);
        hoodGeo.dispose();

        const loopGeo = new THREE.TorusGeometry(0.022, 0.006, 6, 10);
        const loop = makeMesh('lantern_top_ring', loopGeo, matBrass);
        loop.position.set(lx, baseY + 0.052 + glassH + 0.086, 0);
        animGroup.add(loop);
        loopGeo.dispose();
    }

    boltGeo.dispose();

    if (leftPostMesh) {
        mountSurfaceDecal('fence_lot_plaque', leftPostMesh, plaqueDecalMat, [0.108, 0.054], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, offsetUV: [0, L.fenceH * 0.16], conformToSurface: 'auto'
        });
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-L.postX, L.fenceH * 0.62, L.postD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });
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