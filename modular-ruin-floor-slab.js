// Asset: modular_ruin_floor_slab | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m x 2.000m locked top-center (y = 0) modular ancient ruin floor slab with staggered flagstones,
// recessed bronze rune medallion or iron drain grate, corner tie-clamps, rubble wear, and creeping moss.

export const meta = {
    id: 'modular_ruin_floor_slab',
    name: 'Modular Ruin Floor Slab',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_floor', 'walkable_surface'],
    sceneTags: ['dungeon', 'ruin', 'floor', 'slab', 'modular', 'stone', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_ruin', options: ['mossy_ruin', 'sandstone_temple', 'obsidian_crypt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabDepth: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.44, step: 0.04 },
        ruinWear: { type: 'select', group: 'structure', default: 'cracked', options: ['intact', 'cracked', 'overgrown'] },
        hasCenterMedallion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Mossy Cracked Medallion',
            values: { colorway: 'mossy_ruin', accentColor: '', slabDepth: 0.32, ruinWear: 'cracked', hasCenterMedallion: true, nightMode: false }
        },
        compact_min: {
            label: 'Slim Crypt Grate Slab',
            values: { colorway: 'obsidian_crypt', accentColor: '', slabDepth: 0.24, ruinWear: 'intact', hasCenterMedallion: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep Overgrown Temple Slab',
            values: { colorway: 'sandstone_temple', accentColor: '', slabDepth: 0.44, ruinWear: 'overgrown', hasCenterMedallion: true, nightMode: false }
        },
        night_or_state: {
            label: 'Glowing Crypt Rune Night',
            values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', slabDepth: 0.36, ruinWear: 'cracked', hasCenterMedallion: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Overgrown Sandstone Grate',
            values: { colorway: 'sandstone_temple', accentColor: '#FF9E2C', slabDepth: 0.28, ruinWear: 'overgrown', hasCenterMedallion: false, nightMode: false }
        }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'modular_ruin_corner_pillar', 'modular_ruin_broken_stairs', 'dungeon_stone_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeTaperedTube, makeGroundFoliageClump, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_ruin', 'sandstone_temple', 'obsidian_crypt'], 'mossy_ruin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabDepth = clamp(options.slabDepth, 0.24, 0.44, 0.32);
    const ruinWear = pick(options.ruinWear, ['intact', 'cracked', 'overgrown'], 'cracked');
    const hasCenterMedallion = options.hasCenterMedallion !== undefined ? Boolean(options.hasCenterMedallion) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabDepth, ruinWear, hasCenterMedallion, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        mossy_ruin: {
            stone: '#6B766E',
            trim: '#4D5750',
            mortar: '#3A403C',
            metal: '#B28A47',
            moss: '#4D8A46',
            vine: '#5A4632',
            rune: '#4CE0A8'
        },
        sandstone_temple: {
            stone: '#C6AC82',
            trim: '#967B56',
            mortar: '#6B563C',
            metal: '#C9973E',
            moss: '#638C45',
            vine: '#6D5236',
            rune: '#FF9E2C'
        },
        obsidian_crypt: {
            stone: '#525A68',
            trim: '#39404C',
            mortar: '#272C35',
            metal: '#485262',
            moss: '#3B6E52',
            vine: '#3D3732',
            rune: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_ruin;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        tileSpan: 2.0,
        slabDepth,
        subBaseTopY: -0.036,
        subBaseH: slabDepth - 0.036,
        underLipH: 0.072,
        borderInset: 0.004,
        borderW: 0.248,
        cornerSize: 0.26,
        curbH: 0.064,
        paverH: 0.062,
        centerSize: 0.82,
        rMedallionOuter: 0.365,
        rMedallionInner: 0.295,
        rMedallionCore: 0.265,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [-L.slabDepth, 0]
    });
    const matTrim = makeMat('mat_ruin_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [-L.slabDepth, 0]
    });
    const matMortar = makeMat('mat_ruin_mortar', 'stone_mineral', {
        color: pal.mortar, roughness: 0.92, metalness: 0.01,
        microTexture: true, microKind: 'stone', aoYRange: [-L.slabDepth, 0]
    });
    const matMetal = makeMat('mat_ruin_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matMoss = makeMat('mat_ruin_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'bark'
    });
    const matVine = makeMat('mat_ruin_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'bark'
    });
    const matRune = makeMat('mat_ruin_emissive', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.10,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.24,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_ruin_sigil', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.trim,
            primaryColor: pal.metal,
            accentColor: runeHex,
            transparentBg: false
        });
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = Math.max(4, w * 0.018);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.17, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.52,
        metalness: 0.18,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.10,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_ruin;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim) matByName.mat_ruin_trim.color.set(p.trim);
        if (matByName.mat_ruin_mortar) matByName.mat_ruin_mortar.color.set(p.mortar);
        if (matByName.mat_ruin_metal) matByName.mat_ruin_metal.color.set(p.metal);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_vine) matByName.mat_ruin_vine.color.set(p.vine);
        if (matByName.mat_ruin_emissive) {
            matByName.mat_ruin_emissive.color.set(r);
            setDayEmissive(matByName.mat_ruin_emissive, r, 0.24);
            setNightEmissive(matByName.mat_ruin_emissive, r, 1.55);
        }
        if (matByName.mat_ruin_sigil) {
            setDayEmissive(matByName.mat_ruin_sigil, r, 0.10);
            setNightEmissive(matByName.mat_ruin_sigil, r, 0.85);
        }
    });

    // 1. Structural 2.000m x 2.000m flush sub-base & recessed lower plinth
    const subBaseGeo = makeRoundedBox(L.tileSpan, L.subBaseH, L.tileSpan, 0.012, {
        segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z']
    });
    const subBase = markNamedPart(makeMesh('slab_subbase', subBaseGeo, matMortar));
    subBase.position.set(0, L.subBaseTopY - L.subBaseH * 0.5, 0);
    animGroup.add(subBase);
    subBaseGeo.dispose();

    const underLipGeo = makeRoundedBox(L.tileSpan - 0.024, L.underLipH, L.tileSpan - 0.024, 0.014, 1, L.smoothness);
    const underLip = markNamedPart(makeMesh('slab_under_lip', underLipGeo, matTrim));
    underLip.position.set(0, -L.slabDepth + L.underLipH * 0.5 + 0.004, 0);
    animGroup.add(underLip);
    underLipGeo.dispose();

    // 2. Perimeter border curbs & corner quoins + iron tie-clamps (strictly inset <= 0.996m)
    const borderSpan = 1.456;
    const curbCenterOffset = L.tileSpan * 0.5 - L.borderInset - L.borderW * 0.5;
    const curbNSGeo = bakeConvexEdgeHighlight(makeRoundedBox(borderSpan, L.curbH, L.borderW, 0.014, 2, L.smoothness));
    const curbEWGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.borderW, L.curbH, borderSpan, 0.014, 2, L.smoothness));

    for (const [tag, zSign] of [['n', -1], ['s', 1]]) {
        const curb = markNamedPart(makeMesh(`slab_border_${tag}`, curbNSGeo, matTrim));
        curb.position.set(0, -L.curbH * 0.5 - 0.002, zSign * curbCenterOffset);
        animGroup.add(curb);
    }
    for (const [tag, xSign] of [['w', -1], ['e', 1]]) {
        const curb = markNamedPart(makeMesh(`slab_border_${tag}`, curbEWGeo, matTrim));
        curb.position.set(xSign * curbCenterOffset, -L.curbH * 0.5 - 0.002, 0);
        animGroup.add(curb);
    }
    curbNSGeo.dispose();
    curbEWGeo.dispose();

    const quoinOffset = L.tileSpan * 0.5 - L.borderInset - L.cornerSize * 0.5;
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerSize, L.curbH + 0.004, L.cornerSize, 0.016, 2, L.smoothness));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.022, 0.036, 0.005, 1, 2.6));
    const corners = [
        ['nw', -1, -1], ['ne', 1, -1], ['sw', -1, 1], ['se', 1, 1]
    ];
    for (let i = 0; i < corners.length; i++) {
        const [tag, xs, zs] = corners[i];
        const quoin = markNamedPart(makeMesh(`slab_corner_${tag}`, quoinGeo, matStone));
        quoin.position.set(xs * quoinOffset, -(L.curbH + 0.004) * 0.5 - 0.001, zs * quoinOffset);
        animGroup.add(quoin);

        const tieClamp = makeMesh(`slab_clamp_${tag}`, clampGeo, matMetal);
        tieClamp.position.set(xs * (quoinOffset - 0.125), -0.006, zs * (quoinOffset - 0.01));
        tieClamp.rotation.y = xs * zs > 0 ? Math.PI * 0.25 : -Math.PI * 0.25;
        animGroup.add(tieClamp);
    }
    quoinGeo.dispose();
    clampGeo.dispose();

    // 3. Staggered inner ashlar flagstones (12 non-overlapping stones with subtle deterministic relief)
    const paverSpecs = [
        // North band
        [-0.500, -0.578, 0.448, 0.290],
        [0.020, -0.578, 0.560, 0.290],
        [0.520, -0.578, 0.408, 0.290],
        // South band
        [-0.520, 0.578, 0.408, 0.290],
        [-0.020, 0.578, 0.560, 0.290],
        [0.500, 0.578, 0.448, 0.290],
        // West band
        [-0.578, -0.284, 0.290, 0.268],
        [-0.578, 0.015, 0.290, 0.298],
        [-0.578, 0.298, 0.290, 0.240],
        // East band
        [0.578, -0.298, 0.290, 0.240],
        [0.578, -0.015, 0.290, 0.298],
        [0.578, 0.284, 0.290, 0.268]
    ];

    const wearTiltAmp = ruinWear === 'intact' ? 0.008 : ruinWear === 'cracked' ? 0.026 : 0.032;
    const wearDropAmp = ruinWear === 'intact' ? 0.003 : 0.009;

    for (let i = 0; i < paverSpecs.length; i++) {
        const [px, pz, pw, pd] = paverSpecs[i];
        const isTrimStone = i % 4 === 1;
        const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(pw, L.paverH, pd, 0.014, 2, L.smoothness));
        const paver = makeMesh(`slab_paver_${String(i + 1).padStart(2, '0')}`, pGeo, isTrimStone ? matTrim : matStone);
        const dropY = -0.002 - rand() * wearDropAmp;
        paver.position.set(px, dropY - L.paverH * 0.5, pz);
        paver.rotation.set((rand() - 0.5) * wearTiltAmp, (rand() - 0.5) * 0.014, (rand() - 0.5) * wearTiltAmp);
        animGroup.add(paver);
        pGeo.dispose();
    }

    // 4. Center Hero Feature: Ancient Bronze Medallion OR Recessed Iron Drain Grate
    if (hasCenterMedallion) {
        const frameGeo = makeRecessedPanel(L.centerSize, 0.072, L.centerSize, 0.075, 0.036, 0.010, { upAxis: '+y' });
        const medFrame = markNamedPart(makeMesh('medallion_frame', frameGeo, matTrim));
        medFrame.position.set(0, -0.038, 0);
        animGroup.add(medFrame);
        frameGeo.dispose();

        const ringProfile = [
            [L.rMedallionInner, -0.028],
            [L.rMedallionOuter, -0.028],
            [L.rMedallionOuter, -0.006],
            [L.rMedallionOuter - 0.014, -0.002],
            [L.rMedallionInner + 0.014, -0.002],
            [L.rMedallionInner, -0.008],
            [L.rMedallionInner, -0.028]
        ];
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile(ringProfile, 24));
        const medRing = markNamedPart(makeMesh('medallion_ring_bronze', ringGeo, matMetal));
        medRing.position.set(0, 0, 0);
        animGroup.add(medRing);
        ringGeo.dispose();

        const coreProfile = [
            [0, -0.034],
            [L.rMedallionCore, -0.034],
            [L.rMedallionCore, -0.012],
            [L.rMedallionCore - 0.012, -0.009],
            [0, -0.009]
        ];
        const coreGeo = makeLatheProfile(coreProfile, 24);
        const medCore = markNamedPart(makeMesh('medallion_core_tablet', coreGeo, matStone));
        medCore.position.set(0, 0, 0);
        animGroup.add(medCore);
        coreGeo.dispose();

        mountSurfaceDecal('medallion_sigil_decal', medCore, matSigilDecal, [L.rMedallionCore * 1.72, L.rMedallionCore * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const runeBarGeo = makeRoundedBox(0.036, 0.018, 0.088, 0.004, 1, 2.5);
        const cardinals = [
            ['n', 0, -0.33, 0],
            ['s', 0, 0.33, 0],
            ['e', 0.33, 0, Math.PI * 0.5],
            ['w', -0.33, 0, Math.PI * 0.5]
        ];
        for (let i = 0; i < cardinals.length; i++) {
            const [tag, rx, rz, ry] = cardinals[i];
            const runeInlay = makeMesh(`medallion_rune_${tag}`, runeBarGeo, matRune, false);
            runeInlay.position.set(rx, -0.009, rz);
            runeInlay.rotation.y = ry;
            animGroup.add(runeInlay);
        }
        runeBarGeo.dispose();
    } else {
        const grateFrameGeo = makeRecessedPanel(L.centerSize, 0.078, L.centerSize, 0.085, 0.052, 0.010, { upAxis: '+y' });
        const grateFrame = markNamedPart(makeMesh('center_grate_frame', grateFrameGeo, matTrim));
        grateFrame.position.set(0, -0.041, 0);
        animGroup.add(grateFrame);
        grateFrameGeo.dispose();

        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.026, L.centerSize - 0.14, 0.005, 1, 2.6));
        const barXs = [-0.21, -0.07, 0.07, 0.21];
        for (let i = 0; i < barXs.length; i++) {
            const bar = makeMesh(`center_grate_bar_${i + 1}`, barGeo, matMetal);
            bar.position.set(barXs[i], -0.017, 0);
            animGroup.add(bar);
        }
        barGeo.dispose();

        const crossGeo = makeRoundedBox(L.centerSize - 0.14, 0.020, 0.032, 0.004, 1, 2.6);
        const crossBar = makeMesh('center_grate_crossbar', crossGeo, matMetal);
        crossBar.position.set(0, -0.022, 0);
        animGroup.add(crossBar);
        crossGeo.dispose();

        const runeStripGeo = makeRoundedBox(0.024, 0.014, 0.26, 0.004, 1, 2.4);
        for (const [tag, sx] of [['l', 0.375], ['r', -0.375]]) {
            const strip = makeMesh(`center_rune_strip_${tag}`, runeStripGeo, matRune, false);
            strip.position.set(sx, -0.007, 0);
            animGroup.add(strip);
        }
        runeStripGeo.dispose();
    }

    // 5. Structural Wear: Cracked Rubble & Overgrown Moss / Vines / Grass
    if (ruinWear === 'cracked' || ruinWear === 'overgrown') {
        const rubbleSpots = [
            [-0.76, -0.76, 0.068],
            [0.74, -0.68, 0.056],
            [-0.68, 0.72, 0.062],
            [0.44, 0.45, 0.048],
            [-0.44, -0.44, 0.052]
        ];
        for (let i = 0; i < rubbleSpots.length; i++) {
            const [rx, rz, rRad] = rubbleSpots[i];
            const blobGeo = makeFaceted(makeSmoothBlob(rRad, {
                wSeg: 7, hSeg: 5, amp: 0.24, freq: 2.2,
                scaleX: 1.2, scaleY: 0.58, scaleZ: 0.92, seed: 31 + i * 17
            }));
            const rubble = makeMesh(`ruin_rubble_${i + 1}`, blobGeo, i % 2 === 0 ? matStone : matTrim);
            rubble.position.set(rx, -0.004, rz);
            rubble.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);
            animGroup.add(rubble);
            blobGeo.dispose();
        }
    }

    if (ruinWear === 'overgrown') {
        const mossSpots = [
            [-0.74, -0.42, 0.14, 0.9],
            [0.64, 0.72, 0.16, 1.15],
            [-0.42, 0.68, 0.13, 0.85],
            [0.72, -0.34, 0.12, 1.05]
        ];
        for (let i = 0; i < mossSpots.length; i++) {
            const [mx, mz, mRad, mStretch] = mossSpots[i];
            const mossGeo = makeSmoothBlob(mRad, {
                wSeg: 10, hSeg: 7, amp: 0.18, freq: 2.8,
                scaleX: mStretch, scaleY: 0.26, scaleZ: 0.92, seed: 83 + i * 19
            });
            const moss = makeMesh(`ruin_moss_patch_${i + 1}`, mossGeo, matMoss);
            moss.position.set(mx, -0.006, mz);
            moss.rotation.y = rand() * Math.PI * 2;
            animGroup.add(moss);
            mossGeo.dispose();
        }

        const grassSpots = [
            [-0.73, -0.44], [0.68, 0.71], [-0.43, 0.69]
        ];
        for (let i = 0; i < grassSpots.length; i++) {
            const [gx, gz] = grassSpots[i];
            const clump = makeGroundFoliageClump(`ruin_grass_clump_${i + 1}`, matMoss, {
                blades: 7, width: 0.036, height: 0.13 + (i % 2) * 0.03, tiltDeg: 26, shadow: false
            });
            clump.position.set(gx, -0.014, gz);
            clump.rotation.y = rand() * Math.PI * 2;
            animGroup.add(clump);
        }

        const vinePtsA = [
            [-0.94, -0.018, -0.62],
            [-0.78, 0.006, -0.52],
            [-0.56, 0.002, -0.44],
            [-0.39, -0.014, -0.38]
        ];
        const vineGeoA = makeTaperedTube(vinePtsA, [0.022, 0.017, 0.012, 0.006], 12, 6, { capEnds: true });
        const vineA = makeMesh('ruin_creeping_vine_1', vineGeoA, matVine);
        animGroup.add(vineA);
        vineGeoA.dispose();

        const vinePtsB = [
            [0.92, -0.018, 0.58],
            [0.74, 0.008, 0.64],
            [0.52, 0.002, 0.56],
            [0.36, -0.014, 0.42]
        ];
        const vineGeoB = makeTaperedTube(vinePtsB, [0.020, 0.015, 0.011, 0.005], 12, 6, { capEnds: true });
        const vineB = makeMesh('ruin_creeping_vine_2', vineGeoB, matVine);
        animGroup.add(vineB);
        vineGeoB.dispose();
    }

    // 6. Standard 2m Modular Snap Sockets & Architectural Box Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_floor_slab', type: 'box', parentNode: animGroup, layer: 'architecture' });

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