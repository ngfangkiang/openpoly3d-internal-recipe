// Asset: modular_boardwalk_stairs | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked coastal boardwalk staircase with dual-plank treads, sloped stringers,
// timber pilings, cross-bracing, optional nautical rope/timber railings, and harbor lantern post.

export const meta = {
    id: 'modular_boardwalk_stairs',
    name: 'Modular Wooden Boardwalk Stairs',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_stairs', 'tiling_deck'],
    sceneTags: ['boardwalk', 'stairs', 'wooden', 'modular', 'pier', 'coastal', 'dock'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_cedar', options: ['weathered_cedar', 'sunbleached_driftwood', 'dark_pier_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairRise: { type: 'number', group: 'proportion', default: 1.2, min: 0.8, max: 1.6, step: 0.2 },
        stepCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        railingStyle: { type: 'select', group: 'structure', default: 'rope_posts', options: ['rope_posts', 'timber_rail', 'none'] },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cedar Rope Boardwalk', values: { colorway: 'weathered_cedar', accentColor: '', stairRise: 1.2, stepCount: 6, railingStyle: 'rope_posts', hasLanternPost: true, nightMode: false } },
        compact_min: { label: 'Low Open Deck Steps', values: { colorway: 'weathered_cedar', accentColor: '', stairRise: 0.8, stepCount: 4, railingStyle: 'none', hasLanternPost: false, nightMode: false } },
        grand_max: { label: 'Tall Oak Timber Stairs', values: { colorway: 'dark_pier_oak', accentColor: '', stairRise: 1.6, stepCount: 8, railingStyle: 'timber_rail', hasLanternPost: true, nightMode: false } },
        night_or_state: { label: 'Harbor Lantern Night', values: { colorway: 'dark_pier_oak', accentColor: '#FF9E2C', stairRise: 1.4, stepCount: 7, railingStyle: 'rope_posts', hasLanternPost: true, nightMode: true } },
        alt_silhouette: { label: 'Driftwood Rail Steps', values: { colorway: 'sunbleached_driftwood', accentColor: '#00E5FF', stairRise: 1.0, stepCount: 5, railingStyle: 'timber_rail', hasLanternPost: false, nightMode: false } }
    },
    relatedAssets: ['modular_boardwalk_deck', 'modular_boardwalk_corner', 'harbor_mooring_bollard', 'wooden_fishing_pier_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_cedar', 'sunbleached_driftwood', 'dark_pier_oak'], 'weathered_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairRise = clamp(options.stairRise, 0.8, 1.6, 1.2);
    const stepCount = clampInt(options.stepCount, 4, 8, 6);
    const railingStyle = pick(options.railingStyle, ['rope_posts', 'timber_rail', 'none'], 'rope_posts');
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stairRise, stepCount, railingStyle, hasLanternPost, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_cedar: { woodMain: '#9C6B3F', woodDark: '#6E4726', rope: '#D5BD8E', stone: '#767E87', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
        sunbleached_driftwood: { woodMain: '#B9A68E', woodDark: '#877662', rope: '#E2D4B7', stone: '#8B9299', iron: '#48515B', brass: '#C8A35A', glow: '#FFB85C' },
        dark_pier_oak: { woodMain: '#6A4A32', woodDark: '#473020', rope: '#C4AB7C', stone: '#5F6872', iron: '#2C323A', brass: '#D9A74A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stairW = 2.0;
    const stairD = 2.0;
    const halfW = stairW * 0.5;
    const halfD = stairD * 0.5;
    const stepH = stairRise / stepCount;
    const stepD = stairD / stepCount;
    const railH = 0.88;
    const aoMaxY = stairRise + railH + 0.55;

    const L = strictLayout({
        stairW,
        stairD,
        halfW,
        halfD,
        stairRise,
        stepCount,
        stepH,
        stepD,
        plankT: 0.056,
        riserT: 0.036,
        stringerW: 0.082,
        stringerX: 0.90,
        pilingX: 0.82,
        rPilingRear: 0.082,
        rPilingMid: 0.072,
        postX: 0.91,
        postW: 0.104,
        railH,
        rRope: 0.024,
        aoMaxY,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matWoodMain = makeMat('mat_bw_wood_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.74, metalness: 0.02,
        microKind: 'wood', aoYRange: [0, L.aoMaxY]
    });
    const matWoodDark = makeMat('mat_bw_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03,
        microKind: 'wood', aoYRange: [0, L.aoMaxY]
    });
    const matRope = makeMat('mat_bw_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.88, metalness: 0.0,
        microKind: 'woven_basket', aoYRange: [0, L.aoMaxY]
    });
    const matStone = makeMat('mat_bw_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', aoYRange: [0, 0.3]
    });
    const matIron = makeMat('mat_bw_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_bw_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matLanternGlow = makeMat('mat_bw_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPierDecal = makeCanvasDecal('mat_bw_pier_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        drawCivilizationMotif(ctx, w, h, 'maritime_anchor', {
            primaryColor: '#FFF6E5', accentColor: pal.brass, transparentBg: true
        });
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PIER 04', w * 0.5, h * 0.90, w * 0.84);
    }, { size: 256, roughness: 0.72, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bw_wood_main) matByName.mat_bw_wood_main.color.set(p.woodMain);
        if (matByName.mat_bw_wood_dark) matByName.mat_bw_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bw_rope) matByName.mat_bw_rope.color.set(p.rope);
        if (matByName.mat_bw_stone) matByName.mat_bw_stone.color.set(p.stone);
        if (matByName.mat_bw_iron) matByName.mat_bw_iron.color.set(p.iron);
        if (matByName.mat_bw_brass) matByName.mat_bw_brass.color.set(p.brass);
        if (matByName.mat_bw_lantern_glow) {
            matByName.mat_bw_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_bw_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_bw_lantern_glow, g, 1.65);
        }
    });

    // 1. Structural Ground Sill & Rear Top Header (flush 2.000m flatAxes: ['x'])
    const sillBeam = markNamedPart(makeMesh(
        'boardwalk_ground_sill',
        makeRoundedBox(L.stairW, 0.088, 0.14, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matWoodDark
    ));
    sillBeam.position.set(0, 0.044, L.halfD - 0.08);
    animGroup.add(sillBeam);

    const rearHeader = markNamedPart(makeMesh(
        'boardwalk_rear_header',
        makeRoundedBox(L.stairW, 0.19, 0.14, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matWoodDark
    ));
    rearHeader.position.set(0, L.stairRise - L.plankT - 0.09, -L.halfD + 0.08);
    animGroup.add(rearHeader);

    mountSurfaceDecal('pier_number_decal', rearHeader, matPierDecal, [0.16, 0.16], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 2. Sloped Timber Stringers (Left, Center, Right — strictly inset inside x in [-0.94, +0.94])
    const uFront = L.halfD - 0.05;
    const uRear = -L.halfD + 0.05;
    const yFrontTop = Math.max(0.08, L.stepH - L.plankT + 0.016);
    const yRearTop = L.stairRise - L.plankT + 0.016;
    const yRearBot = Math.max(0.06, yRearTop - 0.28);
    const stringerPts = [
        [uFront, 0.03],
        [uFront, yFrontTop],
        [uRear, yRearTop],
        [uRear, yRearBot],
        [uFront - 0.30, 0.03]
    ];
    const stringerGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(stringerPts, L.stringerW, 0.010, { axis: 'x', cornerRadius: 0.012, bevelSegments: 2 })
    );
    const stringerSpecs = [
        ['l', L.stringerX],
        ['c', 0.0],
        ['r', -L.stringerX]
    ];
    for (const [tag, sx] of stringerSpecs) {
        const sMesh = markNamedPart(makeMesh(`stair_stringer_${tag}`, stringerGeo, matWoodDark));
        sMesh.position.set(sx, 0, 0);
        animGroup.add(sMesh);
    }
    stringerGeo.dispose();

    // 3. Dual-Plank Treads (flush 2.000m flatAxes: ['x']) & Recessed Risers
    const frontPlankD = L.stepD * 0.47;
    const rearPlankD = L.stepD * 0.46;
    const frontPlankGeo = makeRoundedBox(L.stairW, L.plankT, frontPlankD, 0.011, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] });
    const rearPlankGeo = makeRoundedBox(L.stairW, L.plankT, rearPlankD, 0.011, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] });
    const riserH = Math.max(0.04, L.stepH - L.plankT + 0.014);
    const riserGeo = makeRoundedBox(L.stairW - 0.16, riserH, L.riserT, 0.006, 1, 2.5);

    for (let i = 0; i < L.stepCount; i++) {
        const yTop = (i + 1) * L.stepH;
        const zFrontEdge = L.halfD - i * L.stepD;
        const zRearEdge = zFrontEdge - L.stepD;
        const plankY = yTop - L.plankT * 0.5;
        const jitterA = (rand() - 0.5) * 0.014;
        const jitterB = (rand() - 0.5) * 0.014;

        const plankFront = makeMesh(`step_${i + 1}_plank_front`, frontPlankGeo, matWoodMain);
        plankFront.position.set(0, plankY, zFrontEdge - frontPlankD * 0.5 + 0.012);
        plankFront.rotation.x = jitterA;
        animGroup.add(plankFront);

        const plankRear = makeMesh(`step_${i + 1}_plank_rear`, rearPlankGeo, i % 2 === 0 ? matWoodMain : matWoodDark);
        plankRear.position.set(0, plankY, zRearEdge + rearPlankD * 0.5 + 0.004);
        plankRear.rotation.x = jitterB;
        animGroup.add(plankRear);

        const riser = makeMesh(`step_${i + 1}_riser`, riserGeo, matWoodDark);
        riser.position.set(0, yTop - L.plankT - riserH * 0.5 + 0.007, zFrontEdge - 0.022);
        animGroup.add(riser);
    }
    frontPlankGeo.dispose();
    rearPlankGeo.dispose();
    riserGeo.dispose();

    // 4. Vertical Pier Pilings, Stone Footing Collars & Back/Side Cross-Bracing
    const rearPilingH = L.stairRise - L.plankT + 0.02;
    const midPilingZ = -0.16;
    const midPilingFrac = (L.halfD - midPilingZ) / L.stairD;
    const midPilingH = Math.max(0.24, midPilingFrac * L.stairRise - L.plankT - 0.02);

    const makePilingGeo = (rBot, rTop, h) => makeLatheProfile([
        [0, 0], [rBot, 0], [rBot * 0.96, h * 0.45], [rTop, h], [0, h]
    ], 12);
    const makeCollarGeo = (rIn, rOut, h) => makeLatheProfile([
        [0, 0], [rOut, 0], [rOut * 0.94, h * 0.55], [rIn, h], [0, h]
    ], 12);

    const rearPilingGeo = makePilingGeo(L.rPilingRear * 1.06, L.rPilingRear * 0.94, rearPilingH);
    const midPilingGeo = makePilingGeo(L.rPilingMid * 1.06, L.rPilingMid * 0.94, midPilingH);
    const rearCollarGeo = makeCollarGeo(L.rPilingRear * 1.02, L.rPilingRear * 1.38, 0.14);
    const midCollarGeo = makeCollarGeo(L.rPilingMid * 1.02, L.rPilingMid * 1.35, 0.12);

    const rearPilingZ = -L.halfD + 0.16;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilingX;

        const rp = markNamedPart(makeMesh(`pier_piling_rear_${tag}`, rearPilingGeo, matWoodDark));
        rp.position.set(px, 0, rearPilingZ);
        animGroup.add(rp);

        const rc = makeMesh(`pier_collar_rear_${tag}`, rearCollarGeo, matStone);
        rc.position.set(px, 0, rearPilingZ);
        animGroup.add(rc);

        const mp = makeMesh(`pier_piling_mid_${tag}`, midPilingGeo, matWoodDark);
        mp.position.set(px, 0, midPilingZ);
        animGroup.add(mp);

        const mc = makeMesh(`pier_collar_mid_${tag}`, midCollarGeo, matStone);
        mc.position.set(px, 0, midPilingZ);
        animGroup.add(mc);

        // Side knee-brace between rear and mid pilings
        makeStrutBetween(
            `side_brace_${tag}`,
            [px, 0.16, midPilingZ],
            [px, Math.max(0.32, rearPilingH - 0.18), rearPilingZ],
            0.032, matWoodDark, { embed: 0.024, radialSeg: 8, parent: animGroup }
        );
    }
    rearPilingGeo.dispose();
    midPilingGeo.dispose();
    rearCollarGeo.dispose();
    midCollarGeo.dispose();

    // Rear X-bracing between the two rear pilings (rich back_34 detail)
    const braceBotY = 0.18;
    const braceTopY = Math.max(0.38, rearPilingH - 0.16);
    makeStrutBetween(
        'rear_xbrace_a',
        [-L.pilingX, braceBotY, rearPilingZ],
        [L.pilingX, braceTopY, rearPilingZ],
        0.032, matWoodMain, { embed: 0.024, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
        'rear_xbrace_b',
        [L.pilingX, braceBotY, rearPilingZ - 0.02],
        [-L.pilingX, braceTopY, rearPilingZ - 0.02],
        0.032, matWoodMain, { embed: 0.024, radialSeg: 8, parent: animGroup }
    );

    // 5. Forged Iron Carriage Plates & Bolts on Outer Stringers
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.13, 0.16, 0.005, 1, 2.6));
    const boltGeo = makeLatheProfile([[0, 0], [0.016, 0], [0.016, 0.014], [0.010, 0.020], [0, 0.020]], 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const outerX = sgn * (L.stringerX + L.stringerW * 0.5 + 0.008);
        for (const [bi, bz, by] of [[1, 0.56, L.stairRise * 0.18], [2, -0.52, L.stairRise * 0.62]]) {
            const plate = makeMesh(`stringer_plate_${tag}_${bi}`, plateGeo, matIron);
            plate.position.set(outerX, Math.max(0.14, by), bz);
            animGroup.add(plate);

            const bolt = makeMesh(`stringer_bolt_${tag}_${bi}`, boltGeo, matBrass);
            bolt.position.set(outerX + sgn * 0.010, Math.max(0.14, by), bz);
            bolt.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(bolt);
        }
    }
    plateGeo.dispose();
    boltGeo.dispose();

    // 6. Optional Modular Railings (rope_posts | timber_rail) — strictly inset |x| <= 0.98m
    const postPositionsZ = [L.halfD - 0.14, 0.0, -L.halfD + 0.14];
    const evalSlopeY = (zVal) => {
        const t = clamp((L.halfD - zVal) / L.stairD, 0, 1, 0);
        return Math.max(L.stepH, t * L.stairRise);
    };

    if (railingStyle !== 'none') {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026, 0.044, L.postW + 0.026, 0.010, 1, 2.4));
        const collarGeo = makeRoundedBox(L.postW + 0.016, 0.064, L.postW + 0.016, 0.006, 1, 2.6);
        const eyeRingGeo = new THREE.TorusGeometry(0.032, 0.009, 6, 12);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.postX;
            const postTops = [];

            for (let pi = 0; pi < postPositionsZ.length; pi++) {
                const pz = postPositionsZ[pi];
                const deckY = evalSlopeY(pz);
                const baseY = pi === 0 ? 0.0 : Math.max(0.04, deckY - 0.24);
                const topY = deckY + L.railH;
                const postH = topY - baseY;
                postTops.push([px, topY, pz]);

                const post = markNamedPart(makeMesh(
                    `rail_post_${tag}_${pi + 1}`,
                    makeRoundedBox(L.postW, postH, L.postW, 0.014, 2, L.smoothness),
                    matWoodMain
                ));
                post.position.set(px, baseY + postH * 0.5, pz);
                animGroup.add(post);

                const cap = makeMesh(`rail_cap_${tag}_${pi + 1}`, capGeo, matWoodDark);
                cap.position.set(px, topY + 0.016, pz);
                animGroup.add(cap);

                const collar = makeMesh(`rail_collar_${tag}_${pi + 1}`, collarGeo, matIron);
                collar.position.set(px, deckY - 0.04, pz);
                animGroup.add(collar);
            }

            if (railingStyle === 'rope_posts') {
                for (let bi = 0; bi < 2; bi++) {
                    const pA = postTops[bi];
                    const pB = postTops[bi + 1];
                    const attachOff = -0.10;
                    const yA = pA[1] + attachOff;
                    const yB = pB[1] + attachOff;
                    const midZ = (pA[2] + pB[2]) * 0.5;
                    const midY = (yA + yB) * 0.5 - 0.11;
                    const ropePts = [
                        [px, yA, pA[2] - 0.04],
                        [px, (yA + midY) * 0.5 - 0.025, (pA[2] + midZ) * 0.5],
                        [px, midY, midZ],
                        [px, (yB + midY) * 0.5 - 0.025, (pB[2] + midZ) * 0.5],
                        [px, yB, pB[2] + 0.04]
                    ];
                    const ropeGeo = makeTaperedTube(ropePts, L.rRope, 14, 8, { profile: 'round' });
                    const ropeMesh = markNamedPart(makeMesh(`rail_rope_${tag}_${bi + 1}`, ropeGeo, matRope));
                    animGroup.add(ropeMesh);
                    ropeGeo.dispose();

                    const ringA = makeMesh(`rope_ring_${tag}_${bi + 1}a`, eyeRingGeo, matBrass);
                    ringA.position.set(px, yA, pA[2] - L.postW * 0.5 - 0.008);
                    ringA.rotation.y = Math.PI * 0.5;
                    animGroup.add(ringA);

                    const ringB = makeMesh(`rope_ring_${tag}_${bi + 1}b`, eyeRingGeo, matBrass);
                    ringB.position.set(px, yB, pB[2] + L.postW * 0.5 + 0.008);
                    ringB.rotation.y = Math.PI * 0.5;
                    animGroup.add(ringB);
                }
            } else {
                // Chunky sloped timber top rail + mid rail + balusters
                const topA = [px, postTops[0][1] - 0.06, postTops[0][2]];
                const topC = [px, postTops[2][1] - 0.06, postTops[2][2]];
                makeStrutBetween(`timber_toprail_${tag}`, topA, topC, 0.036, matWoodMain, { embed: 0.02, radialSeg: 8, parent: animGroup });

                const midA = [px, postTops[0][1] - 0.42, postTops[0][2]];
                const midC = [px, postTops[2][1] - 0.42, postTops[2][2]];
                makeStrutBetween(`timber_midrail_${tag}`, midA, midC, 0.026, matWoodDark, { embed: 0.02, radialSeg: 8, parent: animGroup });

                for (const bz of [0.43, -0.43]) {
                    const dy = evalSlopeY(bz);
                    const balH = L.railH - 0.10;
                    const bal = makeMesh(
                        `timber_baluster_${tag}_${bz > 0 ? 'f' : 'r'}`,
                        makeRoundedBox(0.056, balH, 0.056, 0.008, 1, 2.5),
                        matWoodDark
                    );
                    bal.position.set(px, dy + balH * 0.5 - 0.02, bz);
                    animGroup.add(bal);
                }
            }
        }
        capGeo.dispose();
        collarGeo.dispose();
        eyeRingGeo.dispose();
    }

    // 7. Asymmetric Harbor Lantern Post (lower-left +X corner, strictly inside |x| <= 0.97m)
    if (hasLanternPost) {
        const lx = L.postX;
        const lz = L.halfD - 0.14;
        const deckY = evalSlopeY(lz);
        const lanternTopY = deckY + L.railH + 0.48;
        const postBaseY = railingStyle === 'none' ? 0.0 : (deckY + L.railH - 0.04);
        const extH = lanternTopY - postBaseY;

        const lanternPost = markNamedPart(makeMesh(
            'harbor_lantern_post',
            makeRoundedBox(0.092, extH, 0.092, 0.012, 2, L.smoothness),
            matWoodDark
        ));
        lanternPost.position.set(lx, postBaseY + extH * 0.5, lz);
        animGroup.add(lanternPost);

        if (railingStyle === 'none') {
            const baseColGeo = makeLatheProfile([[0, 0], [0.10, 0], [0.092, 0.07], [0.072, 0.11], [0, 0.11]], 10);
            const baseCol = makeMesh('harbor_lantern_footing', baseColGeo, matStone);
            baseCol.position.set(lx, 0, lz);
            animGroup.add(baseCol);
            baseColGeo.dispose();
        }

        const armPts = [
            [lx, lanternTopY - 0.06, lz],
            [lx - 0.09, lanternTopY + 0.06, lz],
            [lx - 0.22, lanternTopY + 0.08, lz],
            [lx - 0.28, lanternTopY - 0.01, lz]
        ];
        const armGeo = makeTaperedTube(armPts, [0.018, 0.016, 0.014, 0.012], 12, 8, { profile: 'round' });
        const armMesh = markNamedPart(makeMesh('harbor_lantern_bracket', armGeo, matIron));
        animGroup.add(armMesh);
        armGeo.dispose();

        const hangX = lx - 0.28;
        const hangY = lanternTopY - 0.02;
        const roofGeo = makeLatheProfile([
            [0, 0.06], [0.024, 0.055], [0.088, 0.0], [0.094, -0.014], [0, -0.014]
        ], 10);
        const lanternRoof = markNamedPart(makeMesh('harbor_lantern_roof', roofGeo, matBrass));
        lanternRoof.position.set(hangX, hangY - 0.055, lz);
        animGroup.add(lanternRoof);
        roofGeo.dispose();

        const coreGeo = makeFaceted(makeLatheProfile([
            [0, -0.065], [0.056, -0.065], [0.068, 0.0], [0.058, 0.065], [0, 0.065]
        ], 8));
        const lanternCore = markNamedPart(makeMesh('harbor_lantern_glass', coreGeo, matLanternGlow, false));
        lanternCore.position.set(hangX, hangY - 0.125, lz);
        animGroup.add(lanternCore);
        coreGeo.dispose();

        const baseCupGeo = makeLatheProfile([
            [0, -0.036], [0.030, -0.032], [0.068, 0.0], [0.072, 0.014], [0, 0.014]
        ], 10);
        const lanternCup = makeMesh('harbor_lantern_base', baseCupGeo, matIron);
        lanternCup.position.set(hangX, hangY - 0.195, lz);
        animGroup.add(lanternCup);
        baseCupGeo.dispose();
    }

    // 8. Standard Modular 2m Sockets & Physics Colliders (Walkable Slope OBB + Base)
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_boardwalk'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_boardwalk'] });
    addSocket('front_entry', animGroup, [0, 0, L.halfD], [0, 0, 0], { accepts: ['modular_boardwalk'] });
    addSocket('exit_port', animGroup, [0, L.stairRise, -L.halfD], [0, Math.PI, 0], { accepts: ['modular_boardwalk'] });

    const slopeAngle = Math.atan2(L.stairRise, L.stairD);
    const slopeLen = Math.hypot(L.stairRise, L.stairD);
    addCollider({
        name: 'col_stair_slope',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairRise * 0.5 - 0.06, 0],
        rot: [slopeAngle, 0, 0],
        halfExtents: [L.halfW, 0.12, slopeLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_stair_pilings',
        type: 'box',
        parentNode: animGroup,
        center: [0, Math.max(0.2, L.stairRise * 0.42), -0.46],
        halfExtents: [0.92, Math.max(0.2, L.stairRise * 0.42), 0.46],
        layer: 'architecture'
    });
    if (railingStyle !== 'none') {
        for (const sgn of [-1, 1]) {
            addCollider({
                name: `col_rail_${sgn > 0 ? 'l' : 'r'}`,
                type: 'box',
                parentNode: animGroup,
                center: [sgn * L.postX, L.stairRise * 0.5 + L.railH * 0.5, 0],
                rot: [slopeAngle, 0, 0],
                halfExtents: [0.065, L.railH * 0.5, slopeLen * 0.5],
                layer: 'architecture'
            });
        }
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}