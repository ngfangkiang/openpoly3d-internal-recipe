// Asset: modular_bamboo_hut_roof | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | Grid-locked 2.000m seamless bamboo thatch roof

export const meta = {
    id: 'modular_bamboo_hut_roof',
    name: 'Modular Bamboo Hut Roof',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_roof', 'bamboo_shelter'],
    sceneTags: ['bamboo', 'hut', 'roof', 'thatch', 'tropical', 'modular', 'village'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_thatch', options: ['golden_thatch', 'weathered_palm', 'crimson_resort'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitch: { type: 'number', group: 'proportion', default: 0.72, min: 0.48, max: 0.96, step: 0.12 },
        overhangDepth: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.6, step: 0.2 },
        hasRidgeCrest: { type: 'boolean', group: 'structure', default: true },
        hasEaveLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Golden Hut Roof',
            values: { colorway: 'golden_thatch', accentColor: '', roofPitch: 0.72, overhangDepth: 2.2, hasRidgeCrest: true, hasEaveLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Thatch',
            values: { colorway: 'weathered_palm', accentColor: '', roofPitch: 0.48, overhangDepth: 1.8, hasRidgeCrest: false, hasEaveLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Steep Grand Pavilion Roof',
            values: { colorway: 'golden_thatch', accentColor: '', roofPitch: 0.96, overhangDepth: 2.6, hasRidgeCrest: true, hasEaveLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Warm Lantern Night',
            values: { colorway: 'crimson_resort', accentColor: '#FF9E2C', roofPitch: 0.84, overhangDepth: 2.4, hasRidgeCrest: false, hasEaveLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Crimson Resort Crest',
            values: { colorway: 'crimson_resort', accentColor: '#FF5A5F', roofPitch: 0.60, overhangDepth: 2.4, hasRidgeCrest: true, hasEaveLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_bamboo_hut_wall', 'modular_bamboo_stilts_deck', 'modular_bamboo_doorway', 'tropical_bamboo_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_thatch', 'weathered_palm', 'crimson_resort'], 'golden_thatch');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitch = clamp(options.roofPitch, 0.48, 0.96, 0.72);
    const overhangDepth = clamp(options.overhangDepth, 1.8, 2.6, 2.2);
    const hasRidgeCrest = options.hasRidgeCrest !== undefined ? Boolean(options.hasRidgeCrest) : true;
    const hasEaveLantern = options.hasEaveLantern !== undefined ? Boolean(options.hasEaveLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofPitch, overhangDepth, hasRidgeCrest, hasEaveLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_thatch: { thatch: '#C8A35B', thatchDark: '#9A783B', bamboo: '#B7934D', rattan: '#5A3B22', brass: '#D4A24C', glow: '#FF9E2C' },
        weathered_palm: { thatch: '#9A9274', thatchDark: '#726B54', bamboo: '#8D8461', rattan: '#4B3A29', brass: '#B69354', glow: '#FFB84D' },
        crimson_resort: { thatch: '#B8844A', thatchDark: '#8A3B34', bamboo: '#9E6E3B', rattan: '#4A2B1D', brass: '#D9A74E', glow: '#FF8A2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_thatch;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfD = overhangDepth * 0.5;
    const eaveBaseY = 0.14;
    const pitchRad = Math.atan2(roofPitch, halfD);
    const slopeLen = Math.hypot(halfD, roofPitch);
    const peakY = eaveBaseY + roofPitch;
    const totalH = peakY + (hasRidgeCrest ? 0.34 : 0.14);

    const L = strictLayout({
        spanW: 2.0,
        halfW: 1.0,
        depth: overhangDepth,
        halfD,
        beamZ: halfD - 0.28,
        eaveY: 0.06,
        eaveBaseY,
        pitchH: roofPitch,
        pitchRad,
        slopeLen,
        peakY,
        totalH,
        rBeam: 0.06,
        rTie: 0.044,
        rRafter: 0.032,
        rPurlin: 0.028,
        rRidge: 0.056,
        deckThick: 0.072,
        smoothness: roleProfile.smoothness || 2.35,
        hasRidgeCrest,
        hasEaveLantern
    });

    const matThatch = makeMat('mat_thatch_main', 'primary_surface', {
        color: pal.thatch, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'roof_tiles', normalScale: 0.72,
        weathering: 'subtle', aoYRange: [0, L.totalH]
    });
    const matThatchDark = makeMat('mat_thatch_trim', 'secondary_trim', {
        color: pal.thatchDark, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'woven_basket', normalScale: 0.65,
        weathering: 'subtle', aoYRange: [0, L.totalH]
    });
    const matBamboo = makeMat('mat_bamboo_pole', 'wood_natural', {
        color: pal.bamboo, roughness: 0.56, metalness: 0.04,
        microTexture: true, microKind: 'wood', normalScale: 0.45,
        aoYRange: [0, L.totalH]
    });
    const matRattan = makeMat('mat_rattan_bind', 'cloth_accent', {
        color: pal.rattan, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'woven_basket', normalScale: 0.55
    });
    const matBrass = makeMat('mat_brass_hook', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalFascia = makeCanvasDecal('decal_bamboo_weave', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(72, 42, 20, 0.82)';
        ctx.lineWidth = 6;
        const step = 32;
        for (let x = -h; x < w + h; x += step) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + h, h);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x + h, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(235, 198, 120, 0.72)';
        ctx.lineWidth = 3;
        ctx.strokeRect(4, 6, w - 8, h - 12);
    }, { width: 256, height: 64, roughness: 0.8, metalness: 0.02, alphaTest: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_thatch;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_thatch_main) matByName.mat_thatch_main.color.set(p.thatch);
        if (matByName.mat_thatch_trim) matByName.mat_thatch_trim.color.set(p.thatchDark);
        if (matByName.mat_bamboo_pole) matByName.mat_bamboo_pole.color.set(p.bamboo);
        if (matByName.mat_rattan_bind) matByName.mat_rattan_bind.color.set(p.rattan);
        if (matByName.mat_brass_hook) matByName.mat_brass_hook.color.set(p.brass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    const culmSeg = lodSeg(10, 8);
    const eaveBeamGeo = makeLatheProfile([
        [0, -L.halfW], [L.rBeam, -L.halfW], [L.rBeam * 0.96, -0.5],
        [L.rBeam, 0], [L.rBeam * 0.96, 0.5], [L.rBeam, L.halfW], [0, L.halfW]
    ], culmSeg);
    const nodeRingGeo = new THREE.TorusGeometry(L.rBeam * 1.03, 0.011, 6, culmSeg);
    nodeRingGeo.rotateY(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const beam = markNamedPart(makeMesh(`eave_beam_${tag}`, eaveBeamGeo, matBamboo));
        beam.rotation.z = Math.PI * 0.5;
        beam.position.set(0, L.eaveY, sgn * L.beamZ);
        animGroup.add(beam);

        for (const [ni, nx] of [-0.62, 0.62].entries()) {
            const ring = makeMesh(`eave_node_${tag}_${ni + 1}`, nodeRingGeo, matRattan);
            ring.position.set(nx, L.eaveY, sgn * L.beamZ);
            animGroup.add(ring);
        }
    }
    eaveBeamGeo.dispose();
    nodeRingGeo.dispose();

    const ridgeBeamGeo = makeLatheProfile([
        [0, -L.halfW], [L.rRidge, -L.halfW], [L.rRidge, L.halfW], [0, L.halfW]
    ], culmSeg);
    const ridgeBeam = markNamedPart(makeMesh('ridge_beam_main', ridgeBeamGeo, matBamboo));
    ridgeBeam.rotation.z = Math.PI * 0.5;
    ridgeBeam.position.set(0, L.peakY - 0.055, 0);
    animGroup.add(ridgeBeam);
    ridgeBeamGeo.dispose();

    const tieBeamGeo = makeLatheProfile([
        [0, -L.beamZ - 0.05], [L.rTie, -L.beamZ - 0.05], [L.rTie, L.beamZ + 0.05], [0, L.beamZ + 0.05]
    ], culmSeg);
    const kingPostH = Math.max(0.24, L.peakY - L.eaveY - 0.08);
    const kingPostGeo = makeLatheProfile([
        [0, 0], [L.rTie * 0.92, 0], [L.rTie * 0.85, kingPostH], [0, kingPostH]
    ], culmSeg);
    const bindGeo = new THREE.TorusGeometry(L.rTie * 1.18, 0.014, 6, 10);

    for (const [ti, tx] of [-0.64, 0.64].entries()) {
        const side = tx > 0 ? 'l' : 'r';
        const tie = markNamedPart(makeMesh(`tie_beam_${side}`, tieBeamGeo, matBamboo));
        tie.rotation.x = Math.PI * 0.5;
        tie.position.set(tx, L.eaveY + L.rBeam * 0.65, 0);
        animGroup.add(tie);

        const post = markNamedPart(makeMesh(`king_post_${side}`, kingPostGeo, matBamboo));
        post.position.set(tx, L.eaveY + L.rBeam * 0.5, 0);
        animGroup.add(post);

        makeStrutBetween(`knee_strut_${side}_f`, [tx, L.eaveY + 0.05, L.beamZ * 0.48], [tx, L.peakY - 0.16, 0.02], L.rRafter * 0.85, matBamboo, { embed: 0.02, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`knee_strut_${side}_b`, [tx, L.eaveY + 0.05, -L.beamZ * 0.48], [tx, L.peakY - 0.16, -0.02], L.rRafter * 0.85, matBamboo, { embed: 0.02, radialSeg: 8, parent: animGroup });

        const topBind = makeMesh(`king_lashing_${ti + 1}`, bindGeo, matRattan);
        topBind.position.set(tx, L.peakY - 0.075, 0);
        animGroup.add(topBind);
    }
    tieBeamGeo.dispose();
    kingPostGeo.dispose();
    bindGeo.dispose();

    const rafterXs = [-0.64, 0.0, 0.64];
    const purlinGeo = makeLatheProfile([
        [0, -0.992], [L.rPurlin, -0.992], [L.rPurlin, 0.992], [0, 0.992]
    ], 8);
    const lashingRingGeo = makeRoundedBox(0.088, 0.076, 0.088, 0.018, 1, 2.2);

    const nY = Math.cos(L.pitchRad);
    const nZ = Math.sin(L.pitchRad);
    const deckMidY = L.eaveBaseY + L.pitchH * 0.5;
    const deckMidZ = L.halfD * 0.5;

    const deckGeo = makeRoundedBox(L.spanW, L.deckThick, L.slopeLen + 0.06, 0.018, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] });
    const tierMidLen = L.slopeLen * 0.54;
    const tierBotLen = L.slopeLen * 0.36;
    const tierMidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW - 0.008, 0.048, tierMidLen, 0.016, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }));
    const tierBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW - 0.012, 0.054, tierBotLen, 0.018, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }));
    const eaveRollGeo = makeRoundedBox(0.62, 0.072, 0.105, 0.028, 2, 2.2);
    const fasciaGeo = makeRoundedBox(L.spanW - 0.012, 0.068, 0.036, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });

    let frontFasciaMesh = null;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const rotX = sgn * L.pitchRad;

        for (let i = 0; i < rafterXs.length; i++) {
            const rx = rafterXs[i];
            makeStrutBetween(
                `rafter_${tag}_${i + 1}`,
                [rx, L.peakY - 0.06, sgn * 0.02],
                [rx, L.eaveBaseY - 0.04, sgn * (L.halfD - 0.05)],
                L.rRafter, matBamboo, { embed: 0.02, radialSeg: 8, parent: animGroup }
            );

            const lash = makeMesh(`lashing_${tag}_${i + 1}`, lashingRingGeo, matRattan);
            lash.position.set(rx, L.eaveY + 0.055, sgn * L.beamZ);
            animGroup.add(lash);
        }

        const purlin = markNamedPart(makeMesh(`purlin_${tag}`, purlinGeo, matBamboo));
        purlin.rotation.z = Math.PI * 0.5;
        purlin.position.set(0, deckMidY - nY * 0.052, sgn * (deckMidZ - nZ * 0.052));
        animGroup.add(purlin);

        const deck = markNamedPart(makeMesh(`thatch_deck_${tag}`, deckGeo, matThatch));
        deck.rotation.x = rotX;
        deck.position.set(0, deckMidY + nY * 0.022, sgn * (deckMidZ + nZ * 0.022));
        animGroup.add(deck);

        const tMidU = 0.56;
        const tMidY = L.peakY - L.pitchH * tMidU + nY * 0.068;
        const tMidZ = sgn * (L.halfD * tMidU + nZ * 0.068);
        const tierMid = markNamedPart(makeMesh(`thatch_tier_${tag}_1`, tierMidGeo, matThatch));
        tierMid.rotation.x = rotX;
        tierMid.position.set(0, tMidY, tMidZ);
        animGroup.add(tierMid);

        const tBotU = 0.80;
        const tBotY = L.peakY - L.pitchH * tBotU + nY * 0.096;
        const tBotZ = sgn * (L.halfD * tBotU + nZ * 0.096);
        const tierBot = markNamedPart(makeMesh(`thatch_tier_${tag}_2`, tierBotGeo, matThatchDark));
        tierBot.rotation.x = rotX;
        tierBot.position.set(0, tBotY, tBotZ);
        animGroup.add(tierBot);

        for (const [ri, rx] of [-0.65, 0.0, 0.65].entries()) {
            const roll = makeMesh(`eave_roll_${tag}_${ri + 1}`, eaveRollGeo, matThatchDark);
            const jitter = (rand() - 0.5) * 0.05;
            roll.rotation.set(rotX + jitter * 0.4, jitter * 0.5, jitter * 0.3);
            roll.position.set(rx, L.eaveBaseY + 0.028, sgn * (L.halfD - 0.02));
            animGroup.add(roll);
        }

        const fascia = markNamedPart(makeMesh(`eave_fascia_${tag}`, fasciaGeo, matBamboo));
        fascia.position.set(0, L.eaveBaseY - 0.032, sgn * (L.halfD - 0.09));
        animGroup.add(fascia);
        if (sgn > 0) frontFasciaMesh = fascia;
    }

    purlinGeo.dispose();
    lashingRingGeo.dispose();
    deckGeo.dispose();
    tierMidGeo.dispose();
    tierBotGeo.dispose();
    eaveRollGeo.dispose();
    fasciaGeo.dispose();

    if (frontFasciaMesh) {
        mountSurfaceDecal('decal_fascia_motif', frontFasciaMesh, decalFascia, [1.86, 0.054], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    const ridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, 0.115, 0.25, 0.032, { segments: 2, smoothness: 2.25, flatAxes: ['x'] }));
    const ridgeCap = markNamedPart(makeMesh('ridge_cap_main', ridgeCapGeo, matThatchDark));
    ridgeCap.position.set(0, L.peakY + 0.055, 0);
    animGroup.add(ridgeCap);
    ridgeCapGeo.dispose();

    if (L.hasRidgeCrest) {
        const crestPoleGeo = makeLatheProfile([
            [0, -0.992], [0.038, -0.992], [0.038, 0.992], [0, 0.992]
        ], 8);
        const crestPole = markNamedPart(makeMesh('ridge_crest_pole', crestPoleGeo, matBamboo));
        crestPole.rotation.z = Math.PI * 0.5;
        crestPole.position.set(0, L.peakY + 0.145, 0);
        animGroup.add(crestPole);
        crestPoleGeo.dispose();

        const crestCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW - 0.016, 0.068, 0.15, 0.022, { segments: 1, smoothness: 2.25, flatAxes: ['x'] }));
        const crestCap = markNamedPart(makeMesh('ridge_crest_cap', crestCapGeo, matThatch));
        crestCap.position.set(0, L.peakY + 0.195, 0);
        animGroup.add(crestCap);
        crestCapGeo.dispose();

        const saddleXs = [-0.64, 0.0, 0.64];
        const saddleTieGeo = makeRoundedBox(0.064, 0.056, 0.18, 0.014, 1, 2.3);
        for (let i = 0; i < saddleXs.length; i++) {
            const sx = saddleXs[i];
            makeStrutBetween(`ridge_saddle_f_${i + 1}`, [sx, L.peakY + 0.01, 0.18], [sx, L.peakY + 0.30, -0.11], 0.024, matBamboo, { embed: 0.015, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`ridge_saddle_b_${i + 1}`, [sx, L.peakY + 0.01, -0.18], [sx, L.peakY + 0.30, 0.11], 0.024, matBamboo, { embed: 0.015, radialSeg: 8, parent: animGroup });
            const tieBand = makeMesh(`ridge_saddle_tie_${i + 1}`, saddleTieGeo, matRattan);
            tieBand.position.set(sx, L.peakY + 0.165, 0);
            animGroup.add(tieBand);
        }
        saddleTieGeo.dispose();
    }

    if (L.hasEaveLantern) {
        const lx = 0.52;
        const lz = L.halfD - 0.14;
        const armY = L.eaveBaseY - 0.02;

        makeStrutBetween('lantern_arm', [lx, armY + 0.05, L.beamZ - 0.04], [lx, armY - 0.02, lz + 0.06], 0.024, matBamboo, { embed: 0.02, radialSeg: 8, parent: animGroup });

        const hookGeo = new THREE.TorusGeometry(0.026, 0.008, 6, 10);
        const hook = markNamedPart(makeMesh('lantern_hook', hookGeo, matBrass));
        hook.position.set(lx, armY - 0.045, lz + 0.04);
        animGroup.add(hook);
        hookGeo.dispose();

        const lanCenterY = armY - 0.24;
        makeStrutBetween('lantern_cord', [lx, armY - 0.05, lz + 0.04], [lx, lanCenterY + 0.10, lz + 0.04], 0.008, matRattan, { embed: 0.015, radialSeg: 6, parent: animGroup });

        const capGeo = makeLatheProfile([[0, -0.016], [0.068, -0.016], [0.056, 0.018], [0, 0.018]], 10);
        const topCap = markNamedPart(makeMesh('lantern_cap_top', capGeo, matRattan));
        topCap.position.set(lx, lanCenterY + 0.10, lz + 0.04);
        const botCap = makeMesh('lantern_cap_bot', capGeo, matRattan);
        botCap.position.set(lx, lanCenterY - 0.10, lz + 0.04);
        animGroup.add(topCap, botCap);
        capGeo.dispose();

        const coreGeo = makeLatheProfile([
            [0, -0.092], [0.058, -0.088], [0.078, -0.035], [0.082, 0.0],
            [0.078, 0.035], [0.058, 0.088], [0, 0.092]
        ], 12);
        const core = markNamedPart(makeMesh('lantern_core', coreGeo, matGlow, false));
        core.position.set(lx, lanCenterY, lz + 0.04);
        animGroup.add(core);
        coreGeo.dispose();

        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cA = Math.cos(ang);
            const sA = Math.sin(ang);
            const ribPts = [
                [lx + cA * 0.060, lanCenterY - 0.095, lz + 0.04 + sA * 0.060],
                [lx + cA * 0.092, lanCenterY, lz + 0.04 + sA * 0.092],
                [lx + cA * 0.060, lanCenterY + 0.095, lz + 0.04 + sA * 0.060]
            ];
            const ribGeo = makeTaperedTube(ribPts, 0.0085, 8, 6);
            const rib = makeMesh(`lantern_rib_${k + 1}`, ribGeo, matRattan);
            animGroup.add(rib);
            ribGeo.dispose();
        }
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('roof_mount', animGroup, [0, L.peakY + (L.hasRidgeCrest ? 0.23 : 0.11), 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_eave_frame', type: 'box', parentNode: animGroup,
        center: [0, L.eaveY + 0.04, 0], halfExtents: [L.halfW, 0.10, L.beamZ + 0.08],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_roof_slope_f', type: 'box', parentNode: animGroup,
        center: [0, deckMidY + nY * 0.04, deckMidZ + nZ * 0.04],
        rot: [L.pitchRad, 0, 0],
        halfExtents: [L.halfW, 0.09, L.slopeLen * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_roof_slope_b', type: 'box', parentNode: animGroup,
        center: [0, deckMidY + nY * 0.04, -(deckMidZ + nZ * 0.04)],
        rot: [-L.pitchRad, 0, 0],
        halfExtents: [L.halfW, 0.09, L.slopeLen * 0.52],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}