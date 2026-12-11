// Asset: wattle_fence_panel | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.000m modular woven hazel wattle fence panel with interlaced withies, oak posts,
// optional hanging lantern & asymmetric climbing ivy for seamless boundary tiling.

export const meta = {
    id: 'wattle_fence_panel',
    name: 'Wattle Fence Panel',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'boundary_barrier', 'tiling_fence'],
    sceneTags: ['wattle', 'fence', 'modular', 'medieval', 'farm', 'village', 'wood', 'boundary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazel_warm', options: ['hazel_warm', 'weathered_ash', 'mossy_willow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.2, min: 0.9, max: 1.6, step: 0.1 },
        weaveRows: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'braided_crest', options: ['braided_crest', 'split_rail', 'trimmed_stakes'] },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Hazel Village Wattle', values: { colorway: 'hazel_warm', accentColor: '', fenceHeight: 1.2, weaveRows: 8, topTrimStyle: 'braided_crest', hasLanternPost: true, nightMode: false } },
        compact_min: { label: 'Low Bare Hurdle', values: { colorway: 'weathered_ash', accentColor: '', fenceHeight: 0.9, weaveRows: 6, topTrimStyle: 'trimmed_stakes', hasLanternPost: false, nightMode: false } },
        grand_max: { label: 'Tall Estate Split-Rail', values: { colorway: 'hazel_warm', accentColor: '', fenceHeight: 1.6, weaveRows: 10, topTrimStyle: 'split_rail', hasLanternPost: true, nightMode: false } },
        night_or_state: { label: 'Lantern Dusk Watch', values: { colorway: 'weathered_ash', accentColor: '#FF9E2C', fenceHeight: 1.3, weaveRows: 8, topTrimStyle: 'braided_crest', hasLanternPost: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Willow Rail', values: { colorway: 'mossy_willow', accentColor: '#66E080', fenceHeight: 1.1, weaveRows: 7, topTrimStyle: 'split_rail', hasLanternPost: false, nightMode: false } }
    },
    relatedAssets: ['timber_picket_fence', 'stone_garden_wall', 'rustic_farm_gate', 'wooden_post_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
        makeGroundFoliageClump, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazel_warm', 'weathered_ash', 'mossy_willow'], 'hazel_warm');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 0.9, 1.6, 1.2);
    const weaveRows = clampInt(options.weaveRows, 6, 10, 8);
    const topTrimStyle = pick(options.topTrimStyle, ['braided_crest', 'split_rail', 'trimmed_stakes'], 'braided_crest');
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, weaveRows, topTrimStyle, hasLanternPost, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazel_warm: { withy: '#A67546', post: '#6E4726', stone: '#7C828C', rope: '#C9B182', foliage: '#4F8F46', iron: '#383F48', glow: '#FF9E2C', glass: '#FFE3B0' },
        weathered_ash: { withy: '#8E8274', post: '#595047', stone: '#6E747E', rope: '#B4A58C', foliage: '#4A784C', iron: '#323740', glow: '#FF9E2C', glass: '#FAD8A0' },
        mossy_willow: { withy: '#856B45', post: '#54432C', stone: '#68756C', rope: '#B5A87E', foliage: '#3E8248', iron: '#30383C', glow: '#66E080', glass: '#C8F5D4' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazel_warm;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        panelW: 2.0,
        fenceH: fenceHeight,
        sillH: 0.088,
        sillD: 0.132,
        postW: 0.092,
        postD: 0.106,
        postH: topTrimStyle === 'split_rail' ? fenceHeight - 0.068 : fenceHeight + 0.06,
        rStake: 0.022,
        rWithy: 0.017,
        rBraid: 0.021,
        stakeCount: 5,
        weaveBottomY: 0.115,
        weaveTopY: fenceHeight - (topTrimStyle === 'split_rail' ? 0.11 : 0.075),
        lanternPostExtraH: 0.24,
        rLantern: 0.068
    });

    const aoMaxY = L.postH + (hasLanternPost ? L.lanternPostExtraH : 0.08);
    const matWithy = makeMat('mat_wattle_withy', 'primary_surface', {
        color: pal.withy, roughness: 0.72, metalness: 0.02,
        microKind: 'woven_basket', weathering: roleProfile.weatheringPreset, aoYRange: [0, aoMaxY]
    });
    const matPost = makeMat('mat_wattle_post', 'secondary_trim', {
        color: pal.post, roughness: 0.78, metalness: 0.02,
        microKind: 'bark', weathering: roleProfile.weatheringPreset, aoYRange: [0, aoMaxY]
    });
    const matStone = makeMat('mat_wattle_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, aoYRange: [0, aoMaxY]
    });
    const matRope = makeMat('mat_wattle_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.84, metalness: 0.01, microKind: 'woven_basket'
    });
    const matFoliage = makeMat('mat_wattle_foliage', 'organic_skin', {
        color: pal.foliage, roughness: 0.62, metalness: 0.02
    });
    const matIron = makeMat('mat_wattle_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazel_warm;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wattle_withy) matByName.mat_wattle_withy.color.set(p.withy);
        if (matByName.mat_wattle_post) matByName.mat_wattle_post.color.set(p.post);
        if (matByName.mat_wattle_stone) matByName.mat_wattle_stone.color.set(p.stone);
        if (matByName.mat_wattle_rope) matByName.mat_wattle_rope.color.set(p.rope);
        if (matByName.mat_wattle_foliage) matByName.mat_wattle_foliage.color.set(p.foliage);
        if (matByName.mat_wattle_iron) matByName.mat_wattle_iron.color.set(p.iron);
        if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_lantern_core, g, 0.28);
            setNightEmissive(matByName.mat_lantern_core, g, 1.65);
        }
    });

    // 1. Mud-sill base beam (exact 2.000m flush mating ends)
    const sillMesh = markNamedPart(makeMesh(
        'fence_base_sill',
        makeRoundedBox(L.panelW, L.sillH, L.sillD, 0.012, { segments: 2, smoothness: 2.4, flatAxes: ['x'] }),
        matPost
    ));
    sillMesh.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sillMesh);

    // 2. Left & Right mating end posts (flush at x = ±1.000, zero Y overlap with sill)
    const rivetGeo = new THREE.SphereGeometry(0.008, 6, 5);
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const isLanternSide = hasLanternPost && sgn < 0;
        const pH = (L.postH - L.sillH) + (isLanternSide ? L.lanternPostExtraH : 0);
        const postX = sgn * (L.panelW * 0.5 - L.postW * 0.5);

        const postMesh = markNamedPart(makeMesh(
            `fence_post_${tag}`,
            makeRoundedBox(L.postW, pH, L.postD, 0.012, { segments: 2, smoothness: 2.5, flatAxes: ['x'] }),
            matPost
        ));
        postMesh.position.set(postX, L.sillH + pH * 0.5, 0);
        animGroup.add(postMesh);

        // Fieldstone plinth boot (inset to |x| <= 0.995, stepped proud in Z)
        const plinthH = L.sillH + 0.072;
        const plinthMesh = markNamedPart(makeMesh(
            `post_plinth_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.094, plinthH, L.sillD + 0.028, 0.014, 2, 2.4)),
            matStone
        ));
        plinthMesh.position.set(sgn * 0.948, plinthH * 0.5, 0);
        animGroup.add(plinthMesh);

        // Forged iron strap bands with rivets (inset |x| <= 0.996)
        const bandYs = [L.sillH + 0.16, L.postH - 0.14];
        for (let bi = 0; bi < bandYs.length; bi++) {
            const band = makeMesh(
                `post_iron_band_${tag}_${bi + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.096, 0.036, L.postD + 0.018, 0.006, 1, 2.6)),
                matIron
            );
            band.position.set(sgn * 0.948, bandYs[bi], 0);
            animGroup.add(band);

            for (const zSgn of [-1, 1]) {
                const riv = makeMesh(`post_rivet_${tag}_${bi + 1}_${zSgn > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
                riv.position.set(sgn * 0.948, bandYs[bi], zSgn * (L.postD * 0.5 + 0.011));
                animGroup.add(riv);
            }
        }

        // Chamfered post cap (strictly inset |x| <= 0.995; omitted under continuous split_rail on non-lantern post)
        if (topTrimStyle !== 'split_rail' || isLanternSide) {
            const capY = L.sillH + pH;
            const capMesh = makeMesh(
                `post_cap_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.094, 0.044, L.postD + 0.026, 0.012, 2, 2.4, 0.82)),
                matPost
            );
            capMesh.position.set(sgn * 0.948, capY + 0.018, 0);
            animGroup.add(capMesh);
        }
    }
    rivetGeo.dispose();

    // 3. Internal vertical hazel stakes
    const stakeXs = [];
    const innerSpan = 1.60;
    for (let i = 0; i < L.stakeCount; i++) {
        const u = (i + 0.5) / L.stakeCount;
        stakeXs.push(-innerSpan * 0.5 + u * innerSpan);
    }

    const stakeTopY = topTrimStyle === 'trimmed_stakes'
        ? L.fenceH + 0.065
        : (topTrimStyle === 'split_rail' ? L.postH + 0.015 : L.fenceH + 0.01);

    for (let i = 0; i < stakeXs.length; i++) {
        const sx = stakeXs[i];
        const leanX = (rand() - 0.5) * 0.014;
        const leanZ = (rand() - 0.5) * 0.010;
        const extraH = topTrimStyle === 'trimmed_stakes' ? (rand() - 0.5) * 0.036 : 0;
        const pts = [
            [sx, L.sillH - 0.022, 0],
            [sx + leanX * 0.5, L.sillH + (stakeTopY - L.sillH) * 0.5, leanZ * 0.6],
            [sx + leanX, stakeTopY + extraH, leanZ]
        ];
        const rBot = L.rStake * (1.08 + (rand() - 0.5) * 0.08);
        const rTop = L.rStake * (topTrimStyle === 'trimmed_stakes' ? 0.42 : 0.82);
        const stakeMesh = markNamedPart(makeMesh(
            `wattle_stake_${i + 1}`,
            makeTaperedTube(pts, [rBot, L.rStake, rTop], lodSeg(10, 6), lodSeg(7, 5), { capEnds: true }),
            matPost
        ));
        animGroup.add(stakeMesh);
    }

    // 4. Interlaced woven horizontal hazel withies (hero silhouette)
    const weaveSpanY = L.weaveTopY - L.weaveBottomY;
    const rowStepY = weaveRows > 1 ? weaveSpanY / (weaveRows - 1) : 0;
    const weaveAmp = L.rStake + L.rWithy * 0.76;

    for (let r = 0; r < weaveRows; r++) {
        const baseY = L.weaveBottomY + r * rowStepY;
        const phase = r % 2 === 0 ? 1 : -1;
        const pts = [];
        const radii = [];
        const xSamples = [-0.94, ...stakeXs, 0.94];

        for (let k = 0; k < xSamples.length; k++) {
            const xVal = xSamples[k];
            const isEnd = k === 0 || k === xSamples.length - 1;
            const zDir = isEnd ? 0 : (k % 2 === 0 ? phase : -phase);
            const yJitter = isEnd ? 0 : (rand() - 0.5) * 0.008;
            const zVal = zDir * weaveAmp;
            pts.push([xVal, baseY + yJitter, zVal]);
            radii.push(L.rWithy * (0.90 + rand() * 0.18));
        }

        const withyMesh = markNamedPart(makeMesh(
            `wattle_withy_${r + 1}`,
            makeTaperedTube(pts, radii, lodSeg(24, 14), lodSeg(7, 5), { capEnds: true }),
            matWithy
        ));
        animGroup.add(withyMesh);
    }

    // 5. Rear diagonal stabilizer timber brace (back-3/4 craftsmanship)
    const braceMesh = markNamedPart(makeStrutBetween(
        'panel_diag_brace',
        [-0.92, L.sillH + 0.08, -L.postD * 0.5 - 0.012],
        [0.92, L.weaveTopY - 0.04, -L.postD * 0.5 - 0.012],
        [0.022, 0.020],
        matPost,
        { embed: 0.02, radialSeg: lodSeg(7, 5), parent: animGroup }
    ));
    braceMesh.userData.aoOccluder = false;

    // 6. Structure knob: topTrimStyle
    if (topTrimStyle === 'braided_crest') {
        for (const [bIdx, bPhase] of [[1, 1], [2, -1]]) {
            const bPts = [];
            const segs = 12;
            for (let s = 0; s <= segs; s++) {
                const t = s / segs;
                const xVal = -0.94 + t * 1.88;
                const ang = t * Math.PI * 5 + (bPhase > 0 ? 0 : Math.PI);
                bPts.push([xVal, L.weaveTopY + 0.036 + Math.sin(ang) * 0.014, Math.cos(ang) * 0.024]);
            }
            const braid = markNamedPart(makeMesh(
                `wattle_braid_${bIdx}`,
                makeTaperedTube(bPts, L.rBraid, lodSeg(26, 14), lodSeg(7, 5), { capEnds: true }),
                matWithy
            ));
            animGroup.add(braid);
        }

        const lashXs = [stakeXs[0], stakeXs[2], stakeXs[4]];
        for (let i = 0; i < lashXs.length; i++) {
            const lash = makeMesh(
                `wattle_lashing_${i + 1}`,
                makeRoundedBox(0.058, 0.054, 0.068, 0.014, 1, 2.4),
                matRope
            );
            lash.position.set(lashXs[i], L.weaveTopY + 0.032, 0);
            animGroup.add(lash);
        }
    } else if (topTrimStyle === 'split_rail') {
        const railH = 0.068;
        const railMesh = markNamedPart(makeMesh(
            'fence_top_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(L.panelW, railH, L.postD + 0.022, 0.012, { segments: 2, smoothness: 2.5, flatAxes: ['x'] })),
            matPost
        ));
        railMesh.position.set(0, L.postH + railH * 0.5, 0);
        animGroup.add(railMesh);

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            makeStrutBetween(
                `rail_knee_brace_${tag}`,
                [sgn * 0.90, L.postH - 0.16, 0],
                [sgn * 0.72, L.postH + 0.01, 0],
                0.018,
                matPost,
                { embed: 0.018, radialSeg: 6, parent: animGroup }
            );
            const bracket = makeMesh(
                `rail_iron_bracket_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.082, L.postD + 0.030, 0.008, 1, 2.6)),
                matIron
            );
            bracket.position.set(sgn * 0.86, L.postH + railH * 0.35, 0);
            animGroup.add(bracket);
        }
    } else {
        // 'trimmed_stakes': double hemp binding cord along upper weave
        for (const [ci, dy] of [[1, 0.0], [2, -0.028]]) {
            const cordPts = [
                [-0.94, L.weaveTopY + dy, 0.034],
                [-0.45, L.weaveTopY + dy, 0.038],
                [0.0, L.weaveTopY + dy, 0.036],
                [0.45, L.weaveTopY + dy, 0.038],
                [0.94, L.weaveTopY + dy, 0.034]
            ];
            const cord = markNamedPart(makeMesh(
                `top_binding_cord_${ci}`,
                makeTaperedTube(cordPts, 0.010, lodSeg(16, 10), 6, { capEnds: true }),
                matRope
            ));
            animGroup.add(cord);
        }
    }

    // 7. Weathered wooden boundary marker placard + 256px Canvas Decal
    const placardMesh = markNamedPart(makeMesh(
        'boundary_placard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.13, 0.024, 0.008, 1, 2.4)),
        matPost
    ));
    placardMesh.position.set(0.36, L.weaveBottomY + weaveSpanY * 0.68, weaveAmp + 0.022);
    placardMesh.rotation.z = -0.04;
    animGroup.add(placardMesh);

    const decalMat = makeCanvasDecal('decal_boundary_mark', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E8D5B0';
        ctx.lineWidth = 7;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F2E2C4';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOT IV', w * 0.5, h * 0.44, w - 48);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillStyle = '#D9B87C';
        ctx.fillText('EAST FIELD', w * 0.5, h * 0.74, w - 48);
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02 });
    mountSurfaceDecal('boundary_placard_decal', placardMesh, decalMat, [0.21, 0.105], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 8. Asymmetric organic climbing ivy & ground moss tufts (strictly |x| <= 0.985)
    const vinePtsA = [
        [0.86, L.sillH - 0.01, 0.056],
        [0.82, L.sillH + 0.24, 0.064],
        [0.72, L.sillH + 0.48, 0.058],
        [0.64, L.sillH + 0.68, 0.052]
    ];
    const vineMesh = markNamedPart(makeMesh(
        'ivy_vine_stem',
        makeTaperedTube(vinePtsA, [0.011, 0.009, 0.007, 0.004], lodSeg(12, 8), 5, { capEnds: true }),
        matFoliage
    ));
    animGroup.add(vineMesh);

    const mossSpecs = [
        [0.84, L.sillH + 0.02, 0.072, 0.052],
        [0.78, L.sillH + 0.34, 0.068, 0.044],
        [0.67, L.sillH + 0.58, 0.062, 0.040],
        [-0.58, L.sillH + 0.01, -0.064, 0.046]
    ];
    for (let i = 0; i < mossSpecs.length; i++) {
        const [mx, my, mz, mr] = mossSpecs[i];
        const tuft = makeMesh(
            `moss_tuft_${i + 1}`,
            makeSmoothBlob(mr, { wSeg: 8, hSeg: 6, amp: 0.22, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.9, seed: 41 + i * 17 }),
            matFoliage
        );
        tuft.position.set(mx, my, mz);
        animGroup.add(tuft);
    }

    const grassClump = makeGroundFoliageClump('fence_base_grass', matFoliage, { blades: 7, width: 0.18, height: 0.14, tiltDeg: 24 });
    grassClump.position.set(-0.62, 0, 0.088);
    animGroup.add(grassClump);

    // 9. Optional rustic hanging lantern assembly on left post (inboard x in [-0.985, -0.74])
    if (hasLanternPost) {
        const lanternTopY = L.postH + L.lanternPostExtraH - 0.06;
        const hookX = -0.79;
        const hookZ = 0.22;

        const plateMesh = markNamedPart(makeMesh(
            'lantern_wall_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.14, 0.020, 0.006, 1, 2.6)),
            matIron
        ));
        plateMesh.position.set(-0.952, lanternTopY - 0.04, L.postD * 0.5 + 0.008);
        animGroup.add(plateMesh);

        const armPts = [
            [-0.952, lanternTopY, L.postD * 0.5],
            [-0.88, lanternTopY + 0.042, 0.13],
            [hookX, lanternTopY + 0.012, hookZ]
        ];
        const armMesh = markNamedPart(makeMesh(
            'lantern_iron_arm',
            makeTaperedTube(armPts, [0.013, 0.011, 0.009], lodSeg(12, 8), 6, { capEnds: true }),
            matIron
        ));
        animGroup.add(armMesh);

        makeStrutBetween(
            'lantern_scroll_brace',
            [-0.952, lanternTopY - 0.095, L.postD * 0.5 + 0.006],
            [-0.86, lanternTopY + 0.025, 0.14],
            0.008,
            matIron,
            { embed: 0.010, radialSeg: 5, parent: animGroup }
        );

        const hangY = lanternTopY - 0.036;
        const linkGeo = new THREE.TorusGeometry(0.018, 0.005, 6, 10);
        const linkMesh = makeMesh('lantern_hang_ring', linkGeo, matIron);
        linkMesh.position.set(hookX, lanternTopY - 0.006, hookZ);
        animGroup.add(linkMesh);
        linkGeo.dispose();

        const capLathe = makeLatheProfile([
            [0, 0.058], [0.016, 0.052], [0.038, 0.032], [L.rLantern * 1.18, 0.006],
            [L.rLantern * 1.18, -0.008], [L.rLantern * 0.85, -0.012], [0, -0.012]
        ], lodSeg(12, 8));
        const capMesh = markNamedPart(makeMesh('lantern_hood', capLathe, matIron));
        capMesh.position.set(hookX, hangY - 0.042, hookZ);
        animGroup.add(capMesh);

        const lanternBodyH = 0.145;
        const bodyCenterY = hangY - 0.054 - lanternBodyH * 0.5;
        const glassGeo = makeLatheProfile([
            [0, lanternBodyH * 0.5], [L.rLantern * 0.86, lanternBodyH * 0.5],
            [L.rLantern * 0.96, 0], [L.rLantern * 0.78, -lanternBodyH * 0.5],
            [0, -lanternBodyH * 0.5]
        ], lodSeg(12, 8));
        const glassMesh = markNamedPart(makeMesh('lantern_glass_body', glassGeo, matGlass, false));
        glassMesh.position.set(hookX, bodyCenterY, hookZ);
        animGroup.add(glassMesh);

        const coreMesh = markNamedPart(makeMesh(
            'lantern_ember_core',
            makeSmoothBlob(0.026, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 0.82, scaleY: 1.45, scaleZ: 0.82, seed: 19 }),
            matCore,
            false
        ));
        coreMesh.position.set(hookX, bodyCenterY - 0.010, hookZ);
        animGroup.add(coreMesh);

        const baseLathe = makeLatheProfile([
            [0, 0.014], [L.rLantern * 0.92, 0.014], [L.rLantern * 1.05, 0],
            [L.rLantern * 0.65, -0.022], [0, -0.026]
        ], lodSeg(12, 8));
        const baseMesh = markNamedPart(makeMesh('lantern_base_pan', baseLathe, matIron));
        baseMesh.position.set(hookX, bodyCenterY - lanternBodyH * 0.5 - 0.010, hookZ);
        animGroup.add(baseMesh);

        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci * Math.PI * 0.5) + Math.PI * 0.25;
            const rx = Math.cos(ang) * (L.rLantern * 0.98);
            const rz = Math.sin(ang) * (L.rLantern * 0.98);
            makeStrutBetween(
                `lantern_cage_rib_${ci + 1}`,
                [hookX + rx * 0.92, bodyCenterY + lanternBodyH * 0.5 + 0.004, hookZ + rz * 0.92],
                [hookX + rx * 0.88, bodyCenterY - lanternBodyH * 0.5 - 0.006, hookZ + rz * 0.88],
                0.0055,
                matIron,
                { embed: 0.006, radialSeg: 5, parent: animGroup }
            );
        }
    }

    // 10. Modular 2.000m snap sockets & architecture collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_wattle_fence', type: 'box', parentNode: animGroup, layer: 'architecture' });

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