// Asset: modular_fence_post | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | Pivot: bottom-center (locked 2.0m grid)
// Center hero modular fence post with flat-mating 2.0m stone curb, iron rails, sculpted pickets, and swap top trim.

export const meta = {
    id: 'modular_fence_post',
    name: 'Modular Fence Post',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'boundary_barrier', 'tiling_fence'],
    sceneTags: ['fence', 'post', 'modular', 'boundary', 'barrier', 'estate', 'iron', 'stone'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'estate_stone', options: ['estate_stone', 'timber_ranch', 'industrial_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.4, max: 2.2, step: 0.2 },
        picketCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'lantern_post', options: ['lantern_post', 'pyramid_cap', 'spear_crest'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Estate Lantern Post', values: { colorway: 'estate_stone', accentColor: '', wallHeight: 1.8, picketCount: 6, topTrimStyle: 'lantern_post', nightMode: false } },
        compact_min: { label: 'Low Timber Ranch', values: { colorway: 'timber_ranch', accentColor: '', wallHeight: 1.4, picketCount: 4, topTrimStyle: 'pyramid_cap', nightMode: false } },
        grand_max: { label: 'Tall Spear Crest', values: { colorway: 'estate_stone', accentColor: '#D4A24C', wallHeight: 2.2, picketCount: 8, topTrimStyle: 'spear_crest', nightMode: false } },
        night_or_state: { label: 'Lit Estate Night', values: { colorway: 'estate_stone', accentColor: '#FF9E2C', wallHeight: 2.0, picketCount: 6, topTrimStyle: 'lantern_post', nightMode: true } },
        alt_silhouette: { label: 'Industrial Barrier', values: { colorway: 'industrial_iron', accentColor: '#00E5FF', wallHeight: 1.6, picketCount: 8, topTrimStyle: 'pyramid_cap', nightMode: false } }
    },
    relatedAssets: ['modular_fence_corner', 'modular_fence_gate', 'modular_hedge_wall', 'stylized_street_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['estate_stone', 'timber_ranch', 'industrial_iron'], 'estate_stone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.4, 2.2, 1.8);
    const picketCount = clampInt(options.picketCount, 4, 8, 6);
    const topTrimStyle = pick(options.topTrimStyle, ['lantern_post', 'pyramid_cap', 'spear_crest'], 'lantern_post');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, picketCount, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        estate_stone: { stone: '#7C848F', trim: '#5B626D', iron: '#353C45', brass: '#D4A24C', glass: '#9AD6F5', glow: '#FF9E2C', plaqueBg: '#3D444E' },
        timber_ranch: { stone: '#9C6B3F', trim: '#6E4726', iron: '#3B3F46', brass: '#CFA049', glass: '#B5DFEE', glow: '#FFB347', plaqueBg: '#52341C' },
        industrial_iron: { stone: '#545C66', trim: '#3B424B', iron: '#2A3038', brass: '#E0A83B', glass: '#8FD3F4', glow: '#00E5FF', plaqueBg: '#242A31' }
    };
    const pal = PALETTES[colorway] || PALETTES.estate_stone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isTimber = colorway === 'timber_ranch';
    const sm = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const bevelSeg = clampInt(roleProfile.bevelSegments, 1, 2, 2);

    const L = strictLayout({
        spanW: 2.0,
        wallH: wallHeight,
        curbH: 0.28,
        curbD: 0.26,
        curbCapH: 0.048,
        postPlinthW: 0.40,
        postPlinthH: 0.36,
        postW: 0.30,
        postD: 0.30,
        postShaftTopY: wallHeight - 0.16,
        capLowerH: 0.07,
        capUpperH: 0.09,
        railH: 0.062,
        railD: 0.058,
        railBotY: 0.46,
        railTopY: wallHeight - 0.34,
        picketW: 0.040,
        picketD: 0.036,
        picketTopY: wallHeight - 0.12,
        halfPickets: Math.max(2, Math.floor(picketCount * 0.5)),
        rRing: 0.044,
        rOrb: 0.088
    });

    const matPost = makeMat('mat_fence_post', isTimber ? 'wood_natural' : 'stone_mineral', {
        color: pal.stone,
        roughness: isTimber ? 0.76 : 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: isTimber ? 'wood' : 'stone',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_fence_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: isTimber ? 0.72 : 0.82,
        metalness: 0.04,
        microTexture: true,
        microKind: isTimber ? 'wood' : 'stone',
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.12,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_fence_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.6 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_fence_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = 'rgba(255,246,229,0.35)';
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 42);
        ctx.lineTo(w * 0.5 + 22, 68);
        ctx.lineTo(w * 0.5, 94);
        ctx.lineTo(w * 0.5 - 22, 68);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.62, w - 76);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('BOUNDARY', w * 0.5, h * 0.82, w - 76);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.estate_stone;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_post) matByName.mat_fence_post.color.set(p.stone);
        if (matByName.mat_fence_trim) matByName.mat_fence_trim.color.set(p.trim);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_glass) matByName.mat_fence_glass.color.set(p.glass);
        if (matByName.mat_fence_glow) {
            matByName.mat_fence_glow.color.set(gHex);
            setDayEmissive(matByName.mat_fence_glow, gHex, 0.25);
            setNightEmissive(matByName.mat_fence_glow, gHex, 1.6);
        }
    });

    // 1. Continuous 2.000m flat-mating curb base + inset wing coping stones
    const curbBase = markNamedPart(makeMesh(
        'fence_curb_base',
        makeRoundedBox(L.spanW, L.curbH, L.curbD, 0.012, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matPost
    ));
    curbBase.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbBase);

    const wingCopingW = 0.79;
    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(wingCopingW, L.curbCapH, L.curbD + 0.026, 0.010, 1, sm));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const coping = markNamedPart(makeMesh(`fence_curb_cap_${tag}`, copingGeo, matTrim));
        coping.position.set(sgn * (L.postPlinthW * 0.5 + wingCopingW * 0.5 + 0.002), L.curbH + L.curbCapH * 0.5, 0);
        animGroup.add(coping);
    }
    copingGeo.dispose();

    // Deterministic anti-repetition ashlar curb blocks inboard of |x| <= 0.85m
    const ashlarSpecs = [
        [-0.72, 0.14, L.curbD * 0.5 + 0.005, 0.22, 0.12],
        [0.64, 0.13, L.curbD * 0.5 + 0.005, 0.24, 0.11],
        [-0.58, 0.15, -(L.curbD * 0.5 + 0.005), 0.20, 0.12],
        [0.74, 0.14, -(L.curbD * 0.5 + 0.005), 0.22, 0.11]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const stone = makeMesh(`curb_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.018, 0.006, 1, sm), matTrim);
        stone.position.set(ax, ay, az);
        stone.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(stone);
    }

    // 2. Hero Center Fence Post (Plinth -> Molding -> Shaft -> Recessed Front/Back Panels -> Capital)
    const postPlinth = markNamedPart(makeMesh(
        'post_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.postPlinthW, L.postPlinthH, L.postPlinthW, 0.018, bevelSeg, sm)),
        matTrim
    ));
    postPlinth.position.set(0, L.postPlinthH * 0.5, 0);
    animGroup.add(postPlinth);

    const postMoldingH = 0.068;
    const postMolding = makeMesh(
        'post_plinth_molding',
        bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.056, postMoldingH, L.postD + 0.056, 0.014, 1, sm, 0.90)),
        matTrim
    );
    postMolding.position.set(0, L.postPlinthH + postMoldingH * 0.5, 0);
    animGroup.add(postMolding);

    const shaftStartY = L.postPlinthH + postMoldingH;
    const shaftH = L.postShaftTopY - shaftStartY;
    const postShaft = markNamedPart(makeMesh(
        'post_shaft',
        makeRoundedBox(L.postW, shaftH, L.postD, 0.016, bevelSeg, sm),
        matPost
    ));
    postShaft.position.set(0, shaftStartY + shaftH * 0.5, 0);
    animGroup.add(postShaft);

    const panelH = Math.max(0.42, shaftH - 0.24);
    const panelW = L.postW - 0.08;
    const recessGeoF = makeRecessedPanel(panelW, panelH, 0.036, 0.028, 0.018, 0.006, { face: '+z' });
    const recessFront = markNamedPart(makeMesh('post_panel_front', recessGeoF, matTrim));
    recessFront.position.set(0, shaftStartY + shaftH * 0.5, L.postD * 0.5 + 0.014);
    animGroup.add(recessFront);

    const recessGeoB = makeRecessedPanel(panelW, panelH, 0.036, 0.028, 0.018, 0.006, { face: '-z' });
    const recessBack = markNamedPart(makeMesh('post_panel_back', recessGeoB, matTrim));
    recessBack.position.set(0, shaftStartY + shaftH * 0.5, -(L.postD * 0.5 + 0.014));
    animGroup.add(recessBack);

    // Front brass plaque escutcheon + decal
    const plaquePlate = markNamedPart(makeMesh(
        'post_plaque_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.16, 0.020, 0.006, 1, sm)),
        matBrass
    ));
    plaquePlate.position.set(0, shaftStartY + shaftH * 0.62, L.postD * 0.5 + 0.030);
    animGroup.add(plaquePlate);
    mountSurfaceDecal('post_plaque_decal', plaquePlate, matPlaqueDecal, [0.136, 0.136], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Asymmetric iron hitching ring on front lower-right + maintenance hatch plate on back
    const ringBracket = makeMesh('post_ring_bracket', makeRoundedBox(0.056, 0.056, 0.032, 0.008, 1, sm), matIron);
    ringBracket.position.set(-0.048, shaftStartY + 0.16, L.postD * 0.5 + 0.026);
    animGroup.add(ringBracket);
    const hitchRing = markNamedPart(makeMesh('post_hitch_ring', new THREE.TorusGeometry(L.rRing, 0.010, 7, 14), matBrass));
    hitchRing.position.set(-0.048, shaftStartY + 0.125, L.postD * 0.5 + 0.048);
    hitchRing.rotation.x = 0.22;
    animGroup.add(hitchRing);

    const backPlate = makeMesh('post_back_plate', makeRoundedBox(0.12, 0.16, 0.020, 0.006, 1, sm), matIron);
    backPlate.position.set(0.02, shaftStartY + shaftH * 0.34, -(L.postD * 0.5 + 0.028));
    animGroup.add(backPlate);

    // Upper iron collar band + 4 corner rivets
    const collarY = L.postShaftTopY - 0.06;
    const postCollar = markNamedPart(makeMesh(
        'post_neck_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032, 0.054, L.postD + 0.032, 0.010, 1, sm)),
        matIron
    ));
    postCollar.position.set(0, collarY, 0);
    animGroup.add(postCollar);

    const rivetGeo = new THREE.SphereGeometry(0.013, 8, 6);
    const rivetOffsets = [[-0.09, 0.168], [0.09, 0.168], [-0.09, -0.168], [0.09, -0.168]];
    for (let i = 0; i < rivetOffsets.length; i++) {
        const rv = makeMesh(`post_collar_rivet_${i + 1}`, rivetGeo, matBrass);
        rv.position.set(rivetOffsets[i][0], collarY, rivetOffsets[i][1]);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // 2-tier stepped post capital
    const capLower = makeMesh(
        'post_capital_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.072, L.capLowerH, L.postD + 0.072, 0.014, 1, sm)),
        matTrim
    );
    capLower.position.set(0, L.postShaftTopY + L.capLowerH * 0.5, 0);
    animGroup.add(capLower);

    const capUpperY = L.postShaftTopY + L.capLowerH;
    const capUpper = markNamedPart(makeMesh(
        'post_capital_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.128, L.capUpperH, L.postD + 0.128, 0.018, bevelSeg, sm)),
        matTrim
    ));
    capUpper.position.set(0, capUpperY + L.capUpperH * 0.5, 0);
    animGroup.add(capUpper);

    const postTopY = capUpperY + L.capUpperH;

    // 3. Top Trim Style Structure Variants (lantern_post | pyramid_cap | spear_crest)
    if (topTrimStyle === 'lantern_post') {
        const lanternBase = makeMesh(
            'lantern_pedestal',
            makeLatheProfile([[0, 0], [0.115, 0], [0.115, 0.025], [0.085, 0.06], [0, 0.06]], 12),
            matIron
        );
        lanternBase.position.set(0, postTopY - 0.006, 0);
        animGroup.add(lanternBase);

        const cageBotY = postTopY + 0.05;
        const cageH = 0.24;
        const lanternGlass = markNamedPart(makeMesh(
            'lantern_glass',
            makeRoundedBox(0.155, cageH, 0.155, 0.016, 1, sm, 1.12),
            matGlass,
            false
        ));
        lanternGlass.position.set(0, cageBotY + cageH * 0.5, 0);
        animGroup.add(lanternGlass);

        const lanternCore = markNamedPart(makeMesh(
            'lantern_glow_core',
            makeFaceted(new THREE.OctahedronGeometry(0.052, 0)),
            matGlow,
            false
        ));
        lanternCore.position.set(0, cageBotY + cageH * 0.48, 0);
        animGroup.add(lanternCore);

        const strutGeo = makeRoundedBox(0.022, cageH + 0.03, 0.022, 0.005, 1, sm);
        const cornerXZ = [[-0.088, -0.088], [0.088, -0.088], [-0.088, 0.088], [0.088, 0.088]];
        for (let i = 0; i < cornerXZ.length; i++) {
            const st = makeMesh(`lantern_cage_strut_${i + 1}`, strutGeo, matIron);
            st.position.set(cornerXZ[i][0], cageBotY + cageH * 0.5, cornerXZ[i][1]);
            animGroup.add(st);
        }
        strutGeo.dispose();

        const roofGeo = makeLatheProfile([
            [0, 0], [0.165, 0], [0.152, 0.028], [0.078, 0.105], [0.026, 0.145], [0, 0.16]
        ], 8);
        const lanternRoof = markNamedPart(makeMesh('lantern_roof', roofGeo, matIron));
        lanternRoof.position.set(0, cageBotY + cageH - 0.006, 0);
        lanternRoof.rotation.y = Math.PI * 0.125;
        animGroup.add(lanternRoof);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.028, 0], [0.034, 0.025], [0.014, 0.055], [0.004, 0.095], [0, 0.105]
        ], 10);
        const lanternFinial = makeMesh('lantern_finial', finialGeo, matBrass);
        lanternFinial.position.set(0, cageBotY + cageH + 0.145, 0);
        animGroup.add(lanternFinial);
    } else if (topTrimStyle === 'pyramid_cap') {
        const pyr1 = markNamedPart(makeMesh(
            'cap_pyramid_base',
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.05, 0.085, L.postD + 0.05, 0.014, 1, sm, 0.72)),
            matPost
        ));
        pyr1.position.set(0, postTopY + 0.040, 0);
        animGroup.add(pyr1);

        const pyr2 = makeMesh(
            'cap_pyramid_top',
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW - 0.06, 0.075, L.postD - 0.06, 0.012, 1, sm, 0.55)),
            matTrim
        );
        pyr2.position.set(0, postTopY + 0.118, 0);
        animGroup.add(pyr2);

        const orbCollar = makeMesh(
            'cap_orb_collar',
            makeLatheProfile([[0, 0], [0.068, 0], [0.052, 0.036], [0, 0.036]], 12),
            matIron
        );
        orbCollar.position.set(0, postTopY + 0.152, 0);
        animGroup.add(orbCollar);

        const brassOrb = markNamedPart(makeMesh('cap_brass_orb', new THREE.SphereGeometry(L.rOrb, 14, 10), matBrass));
        brassOrb.position.set(0, postTopY + 0.18 + L.rOrb * 0.78, 0);
        animGroup.add(brassOrb);
    } else {
        const crestBase = makeMesh(
            'crest_socket_base',
            makeLatheProfile([[0, 0], [0.11, 0], [0.09, 0.045], [0.055, 0.085], [0, 0.085]], 10),
            matIron
        );
        crestBase.position.set(0, postTopY - 0.005, 0);
        animGroup.add(crestBase);

        const spearPts = [
            [0, 0], [0.045, 0.05], [0.095, 0.14], [0.042, 0.21], [0, 0.34],
            [-0.042, 0.21], [-0.095, 0.14], [-0.045, 0.05]
        ];
        const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spearPts, 0.036, 0.008, { axis: 'z', cornerRadius: 0.006 }));
        const crestSpear = markNamedPart(makeMesh('crest_center_spear', spearGeo, matIron));
        crestSpear.position.set(0, postTopY + 0.072, 0);
        animGroup.add(crestSpear);
        spearGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const scrollPts = [
                [sgn * 0.03, postTopY + 0.07, 0],
                [sgn * 0.12, postTopY + 0.11, 0],
                [sgn * 0.17, postTopY + 0.18, 0],
                [sgn * 0.13, postTopY + 0.24, 0],
                [sgn * 0.09, postTopY + 0.21, 0]
            ];
            const scroll = makeMesh(`crest_scroll_${tag}`, makeTaperedTube(scrollPts, [0.016, 0.014, 0.012, 0.011, 0.010], 14, 7), matBrass);
            animGroup.add(scroll);
        }

        const crestGem = markNamedPart(makeMesh('crest_gem_core', makeFaceted(new THREE.OctahedronGeometry(0.036, 0)), matGlow, false));
        crestGem.position.set(0, postTopY + 0.21, 0);
        crestGem.scale.set(0.85, 1.25, 0.85);
        animGroup.add(crestGem);
    }

    // 4. Flat-mating 2.000m horizontal rails + post mounting brackets
    const railGeo = makeRoundedBox(L.spanW, L.railH, L.railD, 0.008, { segments: 1, smoothness: sm, flatAxes: ['x'] });
    const railBot = markNamedPart(makeMesh('fence_rail_lower', railGeo, matIron));
    railBot.position.set(0, L.railBotY, 0);
    const railTop = markNamedPart(makeMesh('fence_rail_upper', railGeo, matIron));
    railTop.position.set(0, L.railTopY, 0);
    animGroup.add(railBot, railTop);
    railGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.railH + 0.044, L.railD + 0.042, 0.008, 1, sm));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [bName, by] of [['bot', L.railBotY], ['top', L.railTopY]]) {
            const brk = makeMesh(`rail_bracket_${tag}_${bName}`, bracketGeo, matBrass);
            brk.position.set(sgn * (L.postW * 0.5 + 0.014), by, 0);
            animGroup.add(brk);
        }
    }
    bracketGeo.dispose();

    // 5. Left & Right Wing Pickets, Finials, and Decorative Rail Rings
    const picketBotY = L.curbH + L.curbCapH - 0.012;
    const picketH = L.picketTopY - picketBotY;
    const picketGeo = makeRoundedBox(L.picketW, picketH, L.picketD, 0.006, 1, sm);
    const tipPts = [[0, 0], [0.032, 0.045], [0, 0.135], [-0.032, 0.045]];
    const tipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tipPts, 0.022, 0.005, { axis: 'z', cornerRadius: 0.004 }));
    const ringGeo = new THREE.TorusGeometry(0.036, 0.008, 6, 12);

    const wingMinX = L.postW * 0.5 + 0.14;
    const wingMaxX = 0.89;
    const ringY = L.railTopY - 0.095;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < L.halfPickets; i++) {
            const t = L.halfPickets === 1 ? 0.5 : i / (L.halfPickets - 1);
            const px = sgn * (wingMinX + t * (wingMaxX - wingMinX));

            const picket = makeMesh(`fence_picket_${tag}_${i + 1}`, picketGeo, matIron);
            picket.position.set(px, picketBotY + picketH * 0.5, 0);
            animGroup.add(picket);

            const tip = makeMesh(`fence_picket_tip_${tag}_${i + 1}`, tipGeo, matBrass);
            tip.position.set(px, L.picketTopY - 0.008, 0);
            animGroup.add(tip);

            if (i < L.halfPickets - 1) {
                const nextT = (i + 1) / (L.halfPickets - 1);
                const nextPx = sgn * (wingMinX + nextT * (wingMaxX - wingMinX));
                const ring = makeMesh(`fence_scroll_ring_${tag}_${i + 1}`, ringGeo, matIron);
                ring.position.set((px + nextPx) * 0.5, ringY, 0);
                animGroup.add(ring);
            }
        }
    }
    picketGeo.dispose();
    tipGeo.dispose();
    ringGeo.dispose();

    // 6. Standard Modular 2m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, shaftStartY + shaftH * 0.32, L.postD * 0.5 + 0.032], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_fence_post_span', type: 'box', parentNode: animGroup, layer: 'architecture' });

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