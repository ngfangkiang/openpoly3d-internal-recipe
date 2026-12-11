// Asset: medieval_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.000m seamless medieval stone-plinth, timber-rail & wrought-iron boundary fence.
// Strictly grid-locked (|x| <= 1.000m, caps <= 0.998m) with continuous world-height AO & 4-view detail.

export const meta = {
    id: 'medieval_fence',
    name: 'Medieval Boundary Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'boundary_barrier', 'tiling_fence'],
    sceneTags: ['medieval', 'fence', 'boundary', 'stone', 'timber', 'iron', 'modular', 'castle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'castle_oak', options: ['castle_oak', 'keep_iron', 'mossy_hamlet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.15 },
        picketCount: { type: 'integer', group: 'structure', default: 6, min: 4, max: 8, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'spear_finials', options: ['spear_finials', 'timber_rail', 'banner_lantern'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Castle Spear Fence', values: { colorway: 'castle_oak', accentColor: '', fenceHeight: 1.55, picketCount: 6, topTrimStyle: 'spear_finials', nightMode: false } },
        compact_min: { label: 'Low Hamlet Timber', values: { colorway: 'mossy_hamlet', accentColor: '', fenceHeight: 1.25, picketCount: 4, topTrimStyle: 'timber_rail', nightMode: false } },
        grand_max: { label: 'Tall Keep Lantern', values: { colorway: 'keep_iron', accentColor: '', fenceHeight: 1.85, picketCount: 8, topTrimStyle: 'banner_lantern', nightMode: false } },
        night_or_state: { label: 'Lantern Watch Night', values: { colorway: 'castle_oak', accentColor: '#FF9E2C', fenceHeight: 1.55, picketCount: 6, topTrimStyle: 'banner_lantern', nightMode: true } },
        alt_silhouette: { label: 'Ironclad Rail Wall', values: { colorway: 'keep_iron', accentColor: '#C93B4B', fenceHeight: 1.70, picketCount: 5, topTrimStyle: 'timber_rail', nightMode: false } }
    },
    relatedAssets: ['medieval_gate_arch', 'medieval_corner_pillar', 'medieval_stone_wall', 'medieval_watchtower_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['castle_oak', 'keep_iron', 'mossy_hamlet'], 'castle_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.25, 1.85, 1.55);
    const picketCount = clampInt(options.picketCount, 4, 8, 6);
    const topTrimStyle = pick(options.topTrimStyle, ['spear_finials', 'timber_rail', 'banner_lantern'], 'spear_finials');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, picketCount, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        castle_oak: { stone: '#7C848F', stoneTrim: '#5B626E', wood: '#94663B', woodDark: '#684323', iron: '#353C46', brass: '#D4A24C', heraldry: '#C93B4B', flame: '#FF9E2C' },
        keep_iron: { stone: '#68707C', stoneTrim: '#49505C', wood: '#6E4C30', woodDark: '#4D331E', iron: '#2C323B', brass: '#C89B46', heraldry: '#2F6FD6', flame: '#FF9E2C' },
        mossy_hamlet: { stone: '#737E74', stoneTrim: '#546056', wood: '#9E7348', woodDark: '#6C4B2C', iron: '#3B4249', brass: '#C99E52', heraldry: '#3B8C5A', flame: '#FFAE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.castle_oak;
    const flameHex = resolveHex(accentColor, pal.flame);
    const heraldryHex = resolveHex(accentColor, pal.heraldry);

    const plinthH = 0.36;
    const copingH = 0.08;
    const plinthTopY = plinthH + copingH;
    const pierCollarH = 0.07;
    const pierCapH = 0.075;
    const pierTopY = fenceHeight - pierCapH;
    const bayH = pierTopY - plinthTopY;

    const L = strictLayout({
        wallW: 2.0,
        fenceH: fenceHeight,
        totalH: fenceHeight + 0.38,
        plinthH,
        plinthD: 0.30,
        copingH,
        copingD: 0.35,
        plinthTopY,
        pierX: 0.85,
        pierW: 0.22,
        pierD: 0.28,
        pierCollarH,
        pierCollarW: 0.25,
        pierCollarD: 0.31,
        pierTopY,
        pierCapH,
        pierCapW: 0.26,
        pierCapD: 0.32,
        bayH,
        baySpanX: 0.64,
        railH: 0.082,
        railD: 0.098,
        railLowY: plinthTopY + bayH * 0.22,
        railHighY: pierTopY - 0.16,
        picketW: 0.068,
        picketD: 0.060,
        picketTopY: pierTopY - 0.03,
        shieldDiam: 0.24,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.totalH], microKind: 'stone'
    });
    const matStoneTrim = makeMat('mat_fence_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim, roughness: 0.83, metalness: 0.04, aoYRange: [0, L.totalH], microKind: 'stone'
    });
    const matWood = makeMat('mat_fence_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_fence_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.70, metalness: 0.04, microKind: 'wood'
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: '#D8EEF8', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matFlame = makeMat('mat_fence_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_fence_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: heraldryHex, primaryColor: pal.brass, accentColor: '#FFF6E5', transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.48, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.castle_oak;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_stone_trim) matByName.mat_fence_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_fence_wood) matByName.mat_fence_wood.color.set(p.wood);
        if (matByName.mat_fence_wood_dark) matByName.mat_fence_wood_dark.color.set(p.woodDark);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_flame) {
            matByName.mat_fence_flame.color.set(f);
            setDayEmissive(matByName.mat_fence_flame, f, 0.32);
            setNightEmissive(matByName.mat_fence_flame, f, 1.65);
        }
    });

    const plinthBase = markNamedPart(makeMesh(
        'fence_plinth_base',
        makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthCoping = markNamedPart(makeMesh(
        'fence_plinth_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.copingH, L.copingD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] })),
        matStoneTrim
    ));
    plinthCoping.position.set(0, L.plinthH + L.copingH * 0.5, 0);
    animGroup.add(plinthCoping);

    const ashlarSpecs = [
        [-0.56, 0.14, L.plinthD * 0.5 + 0.008, 0.26, 0.12],
        [0.12, 0.22, L.plinthD * 0.5 + 0.008, 0.30, 0.11],
        [0.54, 0.11, L.plinthD * 0.5 + 0.008, 0.22, 0.10],
        [-0.48, 0.22, -(L.plinthD * 0.5 + 0.008), 0.28, 0.11],
        [0.24, 0.13, -(L.plinthD * 0.5 + 0.008), 0.24, 0.12],
        [-0.08, 0.11, -(L.plinthD * 0.5 + 0.008), 0.20, 0.10]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const stone = makeMesh(`plinth_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.024, 0.007, 1, 2.5), i % 2 === 0 ? matStoneTrim : matStone);
        stone.position.set(ax, ay, az);
        stone.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(stone);
    }

    const shaftH = L.pierTopY - (L.plinthTopY + L.pierCollarH);
    const pierCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierCollarW, L.pierCollarH, L.pierCollarD, 0.010, 1, 2.5));
    const pierShaftGeo = makeRoundedBox(L.pierW, shaftH, L.pierD, 0.012, 2, 2.45);
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierCapW, L.pierCapH, L.pierCapD, 0.012, 2, 2.5));
    const pierBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.024, 0.048, L.pierD + 0.024, 0.007, 1, 2.6));
    const pyramidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.105, 0], [0.095, 0.02], [0.022, 0.11], [0, 0.12]
    ], 4, null, 28));
    const orbFinialGeo = makeLatheProfile([
        [0, 0], [0.048, 0], [0.032, 0.03], [0.056, 0.075], [0.045, 0.115], [0.012, 0.145], [0, 0.155]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pierX;

        const collar = makeMesh(`fence_pier_collar_${tag}`, pierCollarGeo, matStoneTrim);
        collar.position.set(px, L.plinthTopY + L.pierCollarH * 0.5, 0);
        animGroup.add(collar);

        const shaft = markNamedPart(makeMesh(`fence_pier_shaft_${tag}`, pierShaftGeo, matStone));
        shaft.position.set(px, L.plinthTopY + L.pierCollarH + shaftH * 0.5, 0);
        animGroup.add(shaft);

        const cap = markNamedPart(makeMesh(`fence_pier_cap_${tag}`, pierCapGeo, matStoneTrim));
        cap.position.set(px, L.pierTopY + L.pierCapH * 0.5, 0);
        animGroup.add(cap);

        const bandLow = makeMesh(`pier_iron_band_low_${tag}`, pierBandGeo, matIron);
        bandLow.position.set(px, L.railLowY, 0);
        const bandHigh = makeMesh(`pier_iron_band_high_${tag}`, pierBandGeo, matIron);
        bandHigh.position.set(px, L.railHighY, 0);
        animGroup.add(bandLow, bandHigh);

        const isLanternPier = topTrimStyle === 'banner_lantern' && sgn > 0;
        if (!isLanternPier) {
            const finialY = L.pierTopY + L.pierCapH - 0.008;
            if (topTrimStyle === 'timber_rail') {
                const capWood = makeMesh(`pier_wood_finial_${tag}`, makeRoundedBox(0.18, 0.065, 0.22, 0.012, 2, 2.5), matWoodDark);
                capWood.position.set(px, finialY + 0.032, 0);
                const orb = makeMesh(`pier_brass_orb_${tag}`, orbFinialGeo, matBrass);
                orb.position.set(px, finialY + 0.058, 0);
                animGroup.add(capWood, orb);
            } else {
                const pyr = makeMesh(`pier_stone_finial_${tag}`, pyramidGeo, matStoneTrim);
                pyr.position.set(px, finialY, 0);
                pyr.rotation.y = Math.PI * 0.25;
                const spike = makeMesh(`pier_iron_tip_${tag}`, orbFinialGeo, matIron);
                spike.position.set(px, finialY + 0.105, 0);
                spike.scale.set(0.65, 0.72, 0.65);
                animGroup.add(pyr, spike);
            }
        }
    }
    pierCollarGeo.dispose();
    pierShaftGeo.dispose();
    pierCapGeo.dispose();
    pierBandGeo.dispose();
    pyramidGeo.dispose();
    orbFinialGeo.dispose();

    const railGeo = makeRoundedBox(L.wallW, L.railH, L.railD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const railLow = markNamedPart(makeMesh('fence_rail_lower', railGeo, matWoodDark));
    railLow.position.set(0, L.railLowY, 0);
    const railHigh = markNamedPart(makeMesh('fence_rail_upper', railGeo, matWoodDark));
    railHigh.position.set(0, L.railHighY, 0);
    animGroup.add(railLow, railHigh);
    railGeo.dispose();

    const braceSpanX = L.pierX - L.pierW * 0.5 - 0.01;
    const braceL = makeStrutBetween('fence_brace_l', [-braceSpanX, L.railLowY, 0], [0, L.railHighY, 0], [0.028, 0.028], matWood, { embed: 0.025, radialSeg: 8, parent: animGroup });
    const braceR = makeStrutBetween('fence_brace_r', [braceSpanX, L.railLowY, 0], [0, L.railHighY, 0], [0.028, 0.028], matWood, { embed: 0.025, radialSeg: 8, parent: animGroup });
    markNamedPart(braceL);
    markNamedPart(braceR);

    const rivetGeo = new THREE.SphereGeometry(0.014, 8, 6);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.railH + 0.022, L.railD + 0.022, 0.007, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * (L.pierX - L.pierW * 0.5 - 0.055);
        for (const [ryTag, ry] of [['low', L.railLowY], ['high', L.railHighY]]) {
            const bracket = makeMesh(`rail_iron_clamp_${tag}_${ryTag}`, clampGeo, matIron);
            bracket.position.set(cx, ry, 0);
            animGroup.add(bracket);
            for (const zSgn of [-1, 1]) {
                const riv = makeMesh(`rail_rivet_${tag}_${ryTag}_${zSgn > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                riv.position.set(cx, ry, zSgn * (L.railD * 0.5 + 0.014));
                animGroup.add(riv);
            }
        }
    }
    clampGeo.dispose();

    const picketH = L.picketTopY - (L.plinthTopY - 0.02);
    const picketGeo = makeRoundedBox(L.picketW, picketH, L.picketD, 0.009, 2, 2.45);
    const picketCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.picketW + 0.018, 0.034, L.picketD + 0.018, 0.006, 1, 2.6));
    const spearPts = [[0, 0.16], [0.036, 0.06], [0.016, 0.055], [0.022, 0], [-0.022, 0], [-0.016, 0.055], [-0.036, 0.06]];
    const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spearPts, 0.022, 0.005, { axis: 'z', cornerRadius: 0.004 }));
    const stakePts = [[0, 0.095], [L.picketW * 0.5, 0], [-L.picketW * 0.5, 0]];
    const stakeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stakePts, L.picketD - 0.004, 0.006, { axis: 'z', cornerRadius: 0.004 }));

    for (let i = 0; i < picketCount; i++) {
        const t = picketCount > 1 ? i / (picketCount - 1) : 0.5;
        const px = -L.baySpanX + t * (L.baySpanX * 2);
        const microTilt = (rand() - 0.5) * 0.038;
        const microH = 1.0 + (rand() - 0.5) * 0.03;

        const picket = makeMesh(`fence_picket_${i + 1}`, picketGeo, i % 2 === 0 ? matWood : matWoodDark);
        picket.position.set(px, L.plinthTopY - 0.02 + picketH * 0.5 * microH, 0);
        picket.scale.y = microH;
        picket.rotation.z = microTilt;
        animGroup.add(picket);

        const pCollar = makeMesh(`picket_base_collar_${i + 1}`, picketCollarGeo, matIron);
        pCollar.position.set(px, L.plinthTopY + 0.014, 0);
        animGroup.add(pCollar);

        const tipY = L.plinthTopY - 0.02 + picketH * microH - 0.008;
        if (topTrimStyle === 'spear_finials') {
            const spear = makeMesh(`picket_spear_${i + 1}`, spearGeo, matIron);
            spear.position.set(px, tipY, 0);
            spear.rotation.z = microTilt;
            animGroup.add(spear);
        } else if (topTrimStyle === 'banner_lantern') {
            const stake = makeMesh(`picket_stake_tip_${i + 1}`, stakeGeo, matWoodDark);
            stake.position.set(px, tipY, 0);
            stake.rotation.z = microTilt;
            animGroup.add(stake);
        }
    }
    picketGeo.dispose();
    picketCollarGeo.dispose();
    spearGeo.dispose();
    stakeGeo.dispose();

    if (topTrimStyle === 'timber_rail') {
        const topBeam = markNamedPart(makeMesh(
            'fence_top_cap_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, 0.095, 0.145, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] })),
            matWood
        ));
        topBeam.position.set(0, L.pierTopY - 0.015, 0);
        animGroup.add(topBeam);

        const strapTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.112, 0.162, 0.008, 1, 2.6));
        for (const sx of [-0.42, 0, 0.42]) {
            const st = makeMesh(`top_rail_strap_${sx < 0 ? 'l' : sx > 0 ? 'r' : 'c'}`, strapTopGeo, matIron);
            st.position.set(sx, L.pierTopY - 0.015, 0);
            animGroup.add(st);
        }
        strapTopGeo.dispose();
    } else if (topTrimStyle === 'spear_finials') {
        const crestPts = [
            [-0.46, 0.0], [-0.30, 0.12], [-0.12, 0.18], [0, 0.21],
            [0.12, 0.18], [0.30, 0.12], [0.46, 0.0],
            [0.42, -0.03], [0.26, 0.075], [0, 0.155], [-0.26, 0.075], [-0.42, -0.03]
        ];
        const crestArch = markNamedPart(makeMesh(
            'fence_iron_crest_arch',
            bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.032, 0.006, { axis: 'z', cornerRadius: 0.005 })),
            matIron
        ));
        crestArch.position.set(0, L.picketTopY - 0.02, 0);
        animGroup.add(crestArch);
    } else if (topTrimStyle === 'banner_lantern') {
        const lx = L.pierX;
        const baseY = L.pierTopY + L.pierCapH - 0.008;
        const postFoot = markNamedPart(makeMesh('lantern_pedestal', makeRoundedBox(0.15, 0.07, 0.15, 0.010, 1, 2.5), matIron));
        postFoot.position.set(lx, baseY + 0.035, 0);
        animGroup.add(postFoot);

        const cageH = 0.22;
        const cageBotY = baseY + 0.065;
        const glassCore = makeMesh('lantern_glass_box', makeRoundedBox(0.135, cageH, 0.135, 0.008, 1, 2.6), matGlass, false);
        glassCore.position.set(lx, cageBotY + cageH * 0.5, 0);
        animGroup.add(glassCore);

        const flameCore = markNamedPart(makeMesh('lantern_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.044, 0)), matFlame, false));
        flameCore.position.set(lx, cageBotY + cageH * 0.48, 0);
        flameCore.scale.set(0.85, 1.35, 0.85);
        animGroup.add(flameCore);

        const strutGeo = makeRoundedBox(0.022, cageH + 0.02, 0.022, 0.004, 1, 2.6);
        for (const dx of [-0.072, 0.072]) {
            for (const dz of [-0.072, 0.072]) {
                const st = makeMesh(`lantern_strut_${dx > 0 ? 'p' : 'n'}${dz > 0 ? 'p' : 'n'}`, strutGeo, matIron);
                st.position.set(lx + dx, cageBotY + cageH * 0.5, dz);
                animGroup.add(st);
            }
        }
        strutGeo.dispose();

        const roofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.125, 0], [0.115, 0.02], [0.038, 0.10], [0.022, 0.13], [0, 0.16]
        ], 4, null, 28));
        const lanternRoof = markNamedPart(makeMesh('lantern_roof_cap', roofGeo, matIron));
        lanternRoof.position.set(lx, cageBotY + cageH - 0.006, 0);
        lanternRoof.rotation.y = Math.PI * 0.25;
        animGroup.add(lanternRoof);
        roofGeo.dispose();
    }

    const shieldY = (L.railLowY + L.railHighY) * 0.5;
    const shieldRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.shieldDiam * 0.52, 0], [L.shieldDiam * 0.52, 0.028], [L.shieldDiam * 0.44, 0.042], [0, 0.042]
    ], 16));
    const shieldFront = markNamedPart(makeMesh('fence_heraldic_medallion_f', shieldRimGeo, matBrass));
    shieldFront.position.set(0, shieldY, L.railD * 0.5 - 0.008);
    shieldFront.rotation.x = Math.PI * 0.5;
    animGroup.add(shieldFront);

    const shieldBack = makeMesh('fence_iron_boss_b', shieldRimGeo, matIron);
    shieldBack.position.set(0, shieldY, -(L.railD * 0.5 - 0.008));
    shieldBack.rotation.x = -Math.PI * 0.5;
    shieldBack.scale.set(0.82, 0.85, 0.82);
    animGroup.add(shieldBack);
    shieldRimGeo.dispose();

    const shieldPlate = makeMesh('fence_heraldry_plate', makeRoundedBox(L.shieldDiam * 0.86, L.shieldDiam * 0.86, 0.018, 0.005, 1, 2.5), matIron);
    shieldPlate.position.set(0, shieldY, L.railD * 0.5 + 0.024);
    animGroup.add(shieldPlate);

    mountSurfaceDecal('decal_fence_heraldry', shieldPlate, matHeraldry, [L.shieldDiam * 0.78, L.shieldDiam * 0.78], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    rivetGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.railHighY, L.railD * 0.5 + 0.025], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}