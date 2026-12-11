// Asset: palisade_fence_wall | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.000m timber palisade fortification wall with stone footing, sharpened logs,
// rear structural buttresses, configurable defense top trims, and asymmetric wall lantern/crest.

export const meta = {
    id: 'palisade_fence_wall',
    name: 'Palisade Fence Wall',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'defensive_barrier', 'tiling_wall'],
    sceneTags: ['palisade', 'fence', 'wall', 'fortification', 'timber', 'medieval', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frontier_oak', options: ['frontier_oak', 'charred_fortress', 'nordic_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.4, step: 0.2 },
        logCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 10, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'pointed_spikes', options: ['pointed_spikes', 'iron_cheval', 'battlement_walk'] },
        hasWallLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Frontier Oak Palisade', values: { colorway: 'frontier_oak', accentColor: '', wallHeight: 2.8, logCount: 8, topTrimStyle: 'pointed_spikes', hasWallLantern: true, nightMode: false } },
        compact_min: { label: 'Low Timber Stockade', values: { colorway: 'nordic_pine', accentColor: '', wallHeight: 2.2, logCount: 6, topTrimStyle: 'pointed_spikes', hasWallLantern: false, nightMode: false } },
        grand_max: { label: 'Fortress Parapet Walk', values: { colorway: 'charred_fortress', accentColor: '#FF6B35', wallHeight: 3.4, logCount: 10, topTrimStyle: 'battlement_walk', hasWallLantern: true, nightMode: false } },
        night_or_state: { label: 'Night Watch Cheval', values: { colorway: 'frontier_oak', accentColor: '#FF9E2C', wallHeight: 3.0, logCount: 8, topTrimStyle: 'iron_cheval', hasWallLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Spiked Charred Barrier', values: { colorway: 'charred_fortress', accentColor: '', wallHeight: 2.6, logCount: 6, topTrimStyle: 'iron_cheval', hasWallLantern: false, nightMode: false } }
    },
    relatedAssets: ['palisade_gate_house', 'palisade_corner_tower', 'wooden_cheval_de_frise', 'frontier_watch_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frontier_oak', 'charred_fortress', 'nordic_pine'], 'frontier_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.2, 3.4, 2.8);
    const logCount = clampInt(options.logCount, 6, 10, 8);
    const topTrimStyle = pick(options.topTrimStyle, ['pointed_spikes', 'iron_cheval', 'battlement_walk'], 'pointed_spikes');
    const hasWallLantern = options.hasWallLantern !== undefined ? Boolean(options.hasWallLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, logCount, topTrimStyle, hasWallLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        frontier_oak: {
            woodMain: '#8C5E36', woodDark: '#5B3A1E', woodCut: '#C49A6C',
            stone: '#6F7782', iron: '#3A414A', brass: '#C99846',
            rope: '#B89B6A', flame: '#FF9E2C', crestBg: '#6B2C32'
        },
        charred_fortress: {
            woodMain: '#4B3E36', woodDark: '#2E2622', woodCut: '#7E6A58',
            stone: '#525862', iron: '#2B3038', brass: '#B68942',
            rope: '#8D7D65', flame: '#FF6B35', crestBg: '#3A3E48'
        },
        nordic_pine: {
            woodMain: '#A67C4E', woodDark: '#6E4F30', woodCut: '#D8BA8E',
            stone: '#7E8791', iron: '#434B56', brass: '#D4A24C',
            rope: '#C8B288', flame: '#FFB347', crestBg: '#2C4D6E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.frontier_oak;
    const flameHex = resolveHex(accentColor, pal.flame);

    const innerSpan = 1.60;
    const rLogCalc = Math.min(0.115, (innerSpan / logCount) * 0.52);
    const railTopYCalc = wallHeight - 0.72;
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        plinthH: 0.24,
        plinthD: 0.36,
        postX: 0.905,
        rPost: 0.088,
        postH: wallHeight + 0.08,
        innerSpan,
        logCount,
        rLog: rLogCalc,
        railBotY: 0.64,
        railTopY: railTopYCalc,
        railH: 0.11,
        railD: 0.072,
        railZ: rLogCalc + 0.032,
        walkwayY: Math.max(1.04, railTopYCalc - 0.58),
        walkwayD: 0.56,
        buttressX: 0.56,
        buttressFootZ: -0.60,
        smooth: roleProfile.smoothness || 2.45
    });

    const aoRange = [0, L.postH];
    const matWood = makeMat('mat_pal_wood', 'wood_natural', {
        color: pal.woodMain, roughness: 0.76, metalness: 0.03, microKind: 'bark', aoYRange: aoRange
    });
    const matWoodDark = makeMat('mat_pal_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.70, metalness: 0.04, microKind: 'wood', aoYRange: aoRange
    });
    const matWoodCut = makeMat('mat_pal_wood_cut', 'wood_natural', {
        color: pal.woodCut, roughness: 0.78, metalness: 0.02, microKind: 'wood', aoYRange: aoRange
    });
    const matStone = makeMat('mat_pal_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: aoRange
    });
    const matIron = makeMat('mat_pal_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_pal_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRope = makeMat('mat_pal_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_pal_glass', 'glass_clear', {
        color: '#FFF2CC', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_pal_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.30,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('decal_garrison_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg, primaryColor: pal.brass, accentColor: '#FFF6E5', transparentBg: false
        });
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.fillText('WARD IV', w * 0.5, h * 0.88, w * 0.78);
    }, { size: 256, roughness: 0.58, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frontier_oak;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_pal_wood) matByName.mat_pal_wood.color.set(p.woodMain);
        if (matByName.mat_pal_wood_dark) matByName.mat_pal_wood_dark.color.set(p.woodDark);
        if (matByName.mat_pal_wood_cut) matByName.mat_pal_wood_cut.color.set(p.woodCut);
        if (matByName.mat_pal_stone) matByName.mat_pal_stone.color.set(p.stone);
        if (matByName.mat_pal_iron) matByName.mat_pal_iron.color.set(p.iron);
        if (matByName.mat_pal_brass) matByName.mat_pal_brass.color.set(p.brass);
        if (matByName.mat_pal_rope) matByName.mat_pal_rope.color.set(p.rope);
        if (matByName.mat_pal_flame) {
            matByName.mat_pal_flame.color.set(f);
            setDayEmissive(matByName.mat_pal_flame, f, 0.30);
            setNightEmissive(matByName.mat_pal_flame, f, 1.55);
        }
    });

    // 1. Continuous 2.000m Stone Base Plinth (flat x = ±1.000m for seamless tiling)
    const plinth = markNamedPart(makeMesh(
        'wall_base_plinth',
        makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const cobbleSpecs = [
        [-0.64, 0.10, L.plinthD * 0.5 - 0.008, 0.28, 0.14],
        [0.14, 0.11, L.plinthD * 0.5 - 0.008, 0.32, 0.15],
        [0.68, 0.09, L.plinthD * 0.5 - 0.008, 0.24, 0.13],
        [-0.22, 0.10, -L.plinthD * 0.5 + 0.008, 0.30, 0.14],
        [0.44, 0.11, -L.plinthD * 0.5 + 0.008, 0.26, 0.15]
    ];
    for (let i = 0; i < cobbleSpecs.length; i++) {
        const [cx, cy, cz, cw, ch] = cobbleSpecs[i];
        const cob = makeMesh(`plinth_cobble_${i + 1}`, makeRoundedBox(cw, ch, 0.048, 0.010, 1, 2.4), matStone);
        cob.position.set(cx, cy, cz);
        animGroup.add(cob);
    }

    // 2. Heavy End Anchor Posts (strictly inset |x| <= 0.993m)
    const postGeo = makeLatheProfile([
        [0, 0],
        [L.rPost * 1.05, 0],
        [L.rPost * 1.04, 0.22],
        [L.rPost * 0.98, L.postH * 0.5],
        [L.rPost * 0.95, L.postH - 0.22],
        [L.rPost * 1.00, L.postH - 0.18],
        [L.rPost * 0.72, L.postH - 0.08],
        [0.016, L.postH],
        [0, L.postH]
    ], 10);
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.032],
        [L.rPost + 0.009, -0.032],
        [L.rPost + 0.012, 0],
        [L.rPost + 0.009, 0.032],
        [0, 0.032]
    ], 10));
    const rivetGeo = new THREE.SphereGeometry(0.012, 6, 5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;
        const post = markNamedPart(makeMesh(`palisade_post_${tag}`, postGeo, matWoodDark));
        post.position.set(px, 0.02, 0);
        animGroup.add(post);

        for (const [bi, by] of [['bot', L.railBotY], ['top', L.railTopY + 0.18]]) {
            const band = makeMesh(`post_band_${tag}_${bi}`, bandGeo, matIron);
            band.position.set(px, by, 0);
            animGroup.add(band);

            for (const fz of [-1, 1]) {
                const rv = makeMesh(`post_rivet_${tag}_${bi}_${fz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass, false);
                rv.position.set(px, by, fz * (L.rPost + 0.011));
                animGroup.add(rv);
            }
        }
    }
    postGeo.dispose();
    bandGeo.dispose();

    // 3. Sharpened Vertical Palisade Logs with organic height/tilt/Z-stagger rhythm
    const stepX = L.innerSpan / L.logCount;
    for (let i = 0; i < L.logCount; i++) {
        const lx = -L.innerSpan * 0.5 + stepX * (i + 0.5);
        const hJitter = (rand() - 0.5) * 0.16;
        const logH = L.wallH + hJitter;
        const rVar = L.rLog * (0.94 + rand() * 0.10);
        const tipH = 0.24 + rand() * 0.08;
        const shaftTop = logH - tipH;

        const logShaftGeo = makeLatheProfile([
            [0, 0.06],
            [rVar * 1.03, 0.06],
            [rVar * 1.00, logH * 0.35],
            [rVar * 0.96, shaftTop],
            [0, shaftTop]
        ], 9);
        const logTipGeo = makeLatheProfile([
            [0, shaftTop - 0.015],
            [rVar * 0.96, shaftTop - 0.015],
            [rVar * 0.95, shaftTop + 0.01],
            [rVar * 0.48, shaftTop + tipH * 0.55],
            [0.010, logH],
            [0, logH]
        ], 8);

        const zStagger = (i % 2 === 0 ? 1 : -1) * 0.008;
        const tiltZ = (rand() - 0.5) * 0.036;
        const tiltX = (rand() - 0.5) * 0.024;
        const logMat = i % 3 === 1 ? matWoodDark : matWood;

        const shaft = makeMesh(`palisade_log_${i + 1}`, logShaftGeo, logMat);
        shaft.position.set(lx, 0, zStagger);
        shaft.rotation.set(tiltX, 0, tiltZ);
        animGroup.add(shaft);

        const tip = makeMesh(`palisade_tip_${i + 1}`, logTipGeo, matWoodCut);
        tip.position.set(lx, 0, zStagger);
        tip.rotation.set(tiltX, 0, tiltZ);
        animGroup.add(tip);

        if (topTrimStyle === 'pointed_spikes' && i % 2 === 0) {
            const collarGeo = makeLatheProfile([
                [0, -0.022],
                [rVar * 0.99, -0.022],
                [rVar * 1.01, 0],
                [rVar * 0.99, 0.022],
                [0, 0.022]
            ], 8);
            const collar = makeMesh(`tip_collar_${i + 1}`, collarGeo, matIron);
            collar.position.set(lx, shaftTop - 0.01, zStagger);
            collar.rotation.set(tiltX, 0, tiltZ);
            animGroup.add(collar);
            collarGeo.dispose();
        }
        logShaftGeo.dispose();
        logTipGeo.dispose();
    }

    // 4. Continuous 2.000m Horizontal Timber Rails (Front + Back, flatAxes: ['x'])
    const railGeo = makeRoundedBox(L.wallW, L.railH, L.railD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const railDefs = [
        ['rail_front_bot', L.railBotY, L.railZ],
        ['rail_front_top', L.railTopY, L.railZ],
        ['rail_back_bot', L.railBotY, -L.railZ],
        ['rail_back_top', L.railTopY, -L.railZ]
    ];
    for (const [rName, ry, rz] of railDefs) {
        const rail = markNamedPart(makeMesh(rName, railGeo, matWoodDark));
        rail.position.set(0, ry, rz);
        animGroup.add(rail);
    }
    railGeo.dispose();

    // Rope Lashings & Iron Rail Bolts
    const lashGeo = makeRoundedBox(0.088, L.railH + 0.028, L.railD + 0.026, 0.014, 1, 2.5);
    const boltGeo = makeRoundedBox(0.036, 0.036, L.railZ * 2 + L.railD + 0.024, 0.008, 1, 2.4);
    for (const bx of [-0.66, 0.0, 0.66]) {
        for (const [bi, by] of [['bot', L.railBotY], ['top', L.railTopY]]) {
            const bolt = makeMesh(`rail_bolt_${bi}_${bx < 0 ? 'r' : bx > 0 ? 'l' : 'c'}`, boltGeo, matIron);
            bolt.position.set(bx, by, 0);
            animGroup.add(bolt);
        }
    }
    for (const lx of [-0.34, 0.34]) {
        for (const fz of [-1, 1]) {
            const lash = makeMesh(`rope_lash_${lx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lashGeo, matRope);
            lash.position.set(lx, L.railTopY, fz * L.railZ);
            animGroup.add(lash);
        }
    }
    lashGeo.dispose();
    boltGeo.dispose();

    // 5. Rear Structural Buttresses & Grounded Anchor Stakes (Rich Back-3/4 Silhouette)
    const stakeGeo = makeLatheProfile([
        [0, 0],
        [0.068, 0],
        [0.064, 0.34],
        [0.045, 0.44],
        [0.010, 0.50],
        [0, 0.50]
    ], 8);
    const padGeo = makeRoundedBox(0.24, 0.12, 0.24, 0.016, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * L.buttressX;
        const pad = makeMesh(`buttress_pad_${tag}`, padGeo, matStone);
        pad.position.set(bx, 0.06, L.buttressFootZ);
        animGroup.add(pad);

        const stake = markNamedPart(makeMesh(`buttress_stake_${tag}`, stakeGeo, matWoodDark));
        stake.position.set(bx, 0.02, L.buttressFootZ - 0.05);
        stake.rotation.x = 0.22;
        animGroup.add(stake);

        makeStrutBetween(
            `buttress_strut_${tag}`,
            [bx, L.railTopY - 0.14, -L.railZ],
            [bx, 0.14, L.buttressFootZ + 0.02],
            [0.048, 0.056],
            matWood,
            { embed: 0.03, radialSeg: 8, parent: animGroup }
        );
    }
    stakeGeo.dispose();
    padGeo.dispose();

    // 6. Structure Variants (topTrimStyle adds/removes distinct architectural assemblies)
    if (topTrimStyle === 'pointed_spikes') {
        const brace = makeStrutBetween(
            'front_diag_brace',
            [-0.64, L.railBotY + 0.04, L.railZ + 0.014],
            [0.64, L.railTopY - 0.04, L.railZ + 0.014],
            0.038,
            matWoodDark,
            { embed: 0.02, radialSeg: 6, parent: animGroup }
        );
        markNamedPart(brace);
    } else if (topTrimStyle === 'iron_cheval') {
        const barW = 1.92;
        const chevalBar = markNamedPart(makeMesh(
            'cheval_iron_bar',
            bakeConvexEdgeHighlight(makeRoundedBox(barW, 0.068, 0.044, 0.008, 1, 2.5)),
            matIron
        ));
        chevalBar.position.set(0, L.railTopY + 0.08, L.railZ + 0.052);
        animGroup.add(chevalBar);

        const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.026, 0],
            [0.022, 0.16],
            [0.012, 0.34],
            [0.003, 0.44],
            [0, 0.44]
        ], 6));
        for (let s = 0; s < 5; s++) {
            const sx = -0.76 + s * 0.38;
            const spike = makeMesh(`cheval_spike_${s + 1}`, spikeGeo, matIron);
            spike.position.set(sx, L.railTopY + 0.08, L.railZ + 0.055);
            spike.rotation.x = 1.08;
            animGroup.add(spike);
        }
        spikeGeo.dispose();
    } else if (topTrimStyle === 'battlement_walk') {
        const deck = markNamedPart(makeMesh(
            'walkway_deck',
            makeRoundedBox(L.wallW, 0.072, L.walkwayD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
            matWood
        ));
        deck.position.set(0, L.walkwayY, -L.railZ - L.walkwayD * 0.5 - 0.01);
        animGroup.add(deck);

        const corbelPts = [[0, 0], [0, -0.34], [-L.walkwayD + 0.08, -0.06], [-L.walkwayD + 0.08, 0]];
        const corbelGeo = makeBeveledExtrude(corbelPts, 0.082, 0.008, { axis: 'x', cornerRadius: 0.008 });
        for (const [ci, cx] of [[1, -0.72], [2, 0.0], [3, 0.72]]) {
            const corbel = makeMesh(`walkway_corbel_${ci}`, corbelGeo, matWoodDark);
            corbel.position.set(cx, L.walkwayY - 0.032, -L.railZ + 0.02);
            animGroup.add(corbel);
        }
        corbelGeo.dispose();

        const railBackZ = -L.railZ - L.walkwayD + 0.04;
        const guardPostGeo = makeRoundedBox(0.068, 0.86, 0.068, 0.010, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const gp = makeMesh(`walkway_guard_post_${sgn > 0 ? 'l' : 'r'}`, guardPostGeo, matWoodDark);
            gp.position.set(sgn * 0.86, L.walkwayY + 0.42, railBackZ);
            animGroup.add(gp);
        }
        guardPostGeo.dispose();

        const guardRail = markNamedPart(makeMesh(
            'walkway_guard_rail',
            makeRoundedBox(L.wallW, 0.064, 0.064, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
            matWoodDark
        ));
        guardRail.position.set(0, L.walkwayY + 0.84, railBackZ);
        animGroup.add(guardRail);

        const mantlet = markNamedPart(makeMesh(
            'front_mantlet_shield',
            bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.42, 0.056, 0.010, 1, 2.5)),
            matIron
        ));
        mantlet.position.set(0, L.railTopY + 0.14, L.railZ + 0.058);
        animGroup.add(mantlet);
    }

    // 7. Asymmetric Hero Focal Accents: Wrought-Iron Wall Lantern (+X) & Garrison Crest Plaque (-X)
    if (hasWallLantern) {
        const lx = 0.62;
        const ly = L.railTopY + 0.08;
        const lz = L.railZ + 0.035;

        const wallPlate = makeMesh('lantern_wall_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.24, 0.028, 0.008, 1, 2.5)), matIron);
        wallPlate.position.set(lx, ly, lz);
        animGroup.add(wallPlate);

        const armGeo = makeTaperedTube([
            [lx, ly - 0.05, lz],
            [lx, ly + 0.06, lz + 0.12],
            [lx, ly + 0.11, lz + 0.24],
            [lx, ly + 0.05, lz + 0.28]
        ], [0.018, 0.015, 0.014, 0.012], 10, 6);
        const arm = markNamedPart(makeMesh('lantern_bracket_arm', armGeo, matIron));
        animGroup.add(arm);
        armGeo.dispose();

        const lanZ = lz + 0.28;
        const lanY = ly - 0.14;
        const capGeo = makeLatheProfile([
            [0, -0.015], [0.095, -0.015], [0.075, 0.045], [0.025, 0.09], [0, 0.10]
        ], 6);
        const lanCap = makeMesh('lantern_cap_top', capGeo, matIron);
        lanCap.position.set(lx, lanY + 0.11, lanZ);
        animGroup.add(lanCap);
        capGeo.dispose();

        const lanBase = makeMesh('lantern_base_bot', makeRoundedBox(0.14, 0.036, 0.14, 0.008, 1, 2.4), matIron);
        lanBase.position.set(lx, lanY - 0.10, lanZ);
        animGroup.add(lanBase);

        const lanGlass = makeMesh('lantern_glass_housing', makeRoundedBox(0.115, 0.18, 0.115, 0.010, 1, 2.2), matGlass, false);
        lanGlass.position.set(lx, lanY, lanZ);
        animGroup.add(lanGlass);

        const flame = markNamedPart(makeMesh('lantern_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.046, 0)), matFlame, false));
        flame.position.set(lx, lanY, lanZ);
        animGroup.add(flame);

        const plaqueY = L.railBotY + (L.railTopY - L.railBotY) * 0.52;
        const plaque = markNamedPart(makeMesh(
            'garrison_crest_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.36, 0.044, 0.010, 1, 2.5)),
            matWoodDark
        ));
        plaque.position.set(-0.48, plaqueY, L.railZ + 0.046);
        animGroup.add(plaque);

        mountSurfaceDecal('garrison_crest_decal', plaque, matCrestDecal, [0.25, 0.29], {
            face: '+z', surfaceOffset: 0.0045
        });
    }

    rivetGeo.dispose();

    // 8. Modular 2.0m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.railTopY, L.railZ + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_palisade_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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