// Asset: japanese_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Traditional Japanese estate wall (tsukiji-bei) with stone plinth, cedar wainscot, shikkui plaster, kawara tiled roof, optional koushi lattice window & chochin lantern.
// 2.000m grid-locked modular segment with seamless X mating faces and continuous world-height AO.

export const meta = {
    id: 'japanese_wall',
    name: 'Japanese Estate Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'lantern_glow'],
    sceneTags: ['japan', 'japanese', 'feudal', 'wall', 'modular', 'shikkui', 'kawara', 'temple', 'garden'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'kyoto_shikkui', options: ['kyoto_shikkui', 'edo_namako', 'nara_vermilion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.2, step: 0.2 },
        roofOverhang: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.54, step: 0.04 },
        hasLatticeWindow: { type: 'boolean', group: 'structure', default: true },
        hasLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Kyoto Estate Wall',
            values: { colorway: 'kyoto_shikkui', accentColor: '', wallHeight: 2.8, roofOverhang: 0.42, hasLatticeWindow: true, hasLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Garden Wall',
            values: { colorway: 'kyoto_shikkui', accentColor: '', wallHeight: 2.4, roofOverhang: 0.32, hasLatticeWindow: false, hasLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Nara Temple Wall',
            values: { colorway: 'nara_vermilion', accentColor: '', wallHeight: 3.2, roofOverhang: 0.54, hasLatticeWindow: true, hasLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Edo Lantern Night',
            values: { colorway: 'edo_namako', accentColor: '#FF9E2C', wallHeight: 2.8, roofOverhang: 0.46, hasLatticeWindow: true, hasLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Edo Crest Wall',
            values: { colorway: 'edo_namako', accentColor: '#C93B4B', wallHeight: 3.0, roofOverhang: 0.42, hasLatticeWindow: false, hasLantern: true, nightMode: false }
        }
    },
    relatedAssets: ['japanese_torii_gate', 'japanese_stone_lantern', 'japanese_wood_gate_wall', 'japanese_garden_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['kyoto_shikkui', 'edo_namako', 'nara_vermilion'], 'kyoto_shikkui');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.4, 3.2, 2.8);
    const roofOverhang = clamp(options.roofOverhang, 0.32, 0.54, 0.42);
    const hasLatticeWindow = options.hasLatticeWindow !== undefined ? Boolean(options.hasLatticeWindow) : true;
    const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, roofOverhang, hasLatticeWindow, hasLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        kyoto_shikkui: {
            plaster: '#F3EDE0',
            stone: '#7A818A',
            stoneTrim: '#5E656E',
            wood: '#8A5A36',
            darkWood: '#4A3324',
            tile: '#414852',
            brass: '#D4A24C',
            iron: '#2F343C',
            shoji: '#F7EFE0',
            lantern: '#FFF2DC',
            glow: '#FF9E2C'
        },
        edo_namako: {
            plaster: '#EAE4D8',
            stone: '#626872',
            stoneTrim: '#484E57',
            wood: '#5A3E2C',
            darkWood: '#332822',
            tile: '#343B44',
            brass: '#C99B49',
            iron: '#282C33',
            shoji: '#F5E9D3',
            lantern: '#FFE8D2',
            glow: '#FF9E2C'
        },
        nara_vermilion: {
            plaster: '#F7F1E5',
            stone: '#838992',
            stoneTrim: '#636972',
            wood: '#B83A2D',
            darkWood: '#52221D',
            tile: '#3D454F',
            brass: '#DFAF52',
            iron: '#2E323A',
            shoji: '#FBF2E2',
            lantern: '#FFF1D9',
            glow: '#FFB14A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.kyoto_shikkui;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.42;
    const plinthCapH = 0.055;
    const wainscotH = 0.64;
    const eaveY = wallHeight - 0.34;
    const roofRiseH = 0.24;
    const ridgeH = 0.14;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        plinthH,
        plinthCapH,
        wainscotBotY: plinthH + plinthCapH,
        wainscotH,
        wainscotTopY: plinthH + plinthCapH + wainscotH,
        eaveY,
        plasterH: eaveY - (plinthH + plinthCapH + wainscotH),
        roofOverhang,
        roofRiseH,
        roofPeakY: eaveY + roofRiseH,
        ridgeH,
        totalH: eaveY + roofRiseH + ridgeH,
        winW: 0.76,
        winH: 0.62,
        winCenterY: (plinthH + plinthCapH + wainscotH) + (eaveY - (plinthH + plinthCapH + wainscotH)) * 0.50,
        postX: 0.88,
        postW: 0.11,
        hasLatticeWindow,
        hasLantern
    });

    const aoRange = [0, L.totalH];
    const smoothVal = roleProfile.smoothness || 2.5;

    const matPlaster = makeMat('mat_jp_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.90, metalness: 0.0,
        microTexture: true, microKind: 'stone', normalScale: 0.35, aoYRange: aoRange
    });
    const matStone = makeMat('mat_jp_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.65, aoYRange: aoRange
    });
    const matStoneTrim = makeMat('mat_jp_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone', normalScale: 0.55, aoYRange: aoRange
    });
    const matWood = makeMat('mat_jp_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'wood', normalScale: 0.55, aoYRange: aoRange
    });
    const matDarkWood = makeMat('mat_jp_dark_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.66, metalness: 0.03,
        microTexture: true, microKind: 'wood', normalScale: 0.5, aoYRange: aoRange
    });
    const matTile = makeMat('mat_jp_tile', 'secondary_trim', {
        color: pal.tile, roughness: 0.44, metalness: 0.08,
        microTexture: true, microKind: 'roof_tiles', normalScale: 0.6, aoYRange: aoRange
    });
    const matBrass = makeMat('mat_jp_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matIron = makeMat('mat_jp_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal'
    });
    const matShoji = makeMat('mat_jp_shoji', 'emissive_core', {
        color: pal.shoji, roughness: 0.52, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.78 : 0.04,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.78, nightUseAccent: true
    });
    const matLantern = makeMat('mat_jp_lantern', 'emissive_core', {
        color: pal.lantern, roughness: 0.44, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_jp_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.tile,
            primaryColor: pal.brass,
            accentColor: pal.plaster,
            transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.32 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.kyoto_shikkui;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_jp_plaster) matByName.mat_jp_plaster.color.set(p.plaster);
        if (matByName.mat_jp_stone) matByName.mat_jp_stone.color.set(p.stone);
        if (matByName.mat_jp_stone_trim) matByName.mat_jp_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_jp_wood) matByName.mat_jp_wood.color.set(p.wood);
        if (matByName.mat_jp_dark_wood) matByName.mat_jp_dark_wood.color.set(p.darkWood);
        if (matByName.mat_jp_tile) matByName.mat_jp_tile.color.set(p.tile);
        if (matByName.mat_jp_brass) matByName.mat_jp_brass.color.set(p.brass);
        if (matByName.mat_jp_iron) matByName.mat_jp_iron.color.set(p.iron);
        if (matByName.mat_jp_shoji) {
            matByName.mat_jp_shoji.color.set(p.shoji);
            setDayEmissive(matByName.mat_jp_shoji, g, 0.04);
            setNightEmissive(matByName.mat_jp_shoji, g, 0.78);
        }
        if (matByName.mat_jp_lantern) {
            matByName.mat_jp_lantern.color.set(p.lantern);
            setDayEmissive(matByName.mat_jp_lantern, g, 0.16);
            setNightEmissive(matByName.mat_jp_lantern, g, 1.55);
        }
    });

    // 1. Stone Foundation Plinth (Ishigaki Base) — flat X mating faces at ±1.000m
    const plinthBase = markNamedPart(makeMesh(
        'stone_plinth_base',
        makeRoundedBox(L.wallW, L.plinthH, L.wallD + 0.08, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthCap = markNamedPart(makeMesh(
        'stone_plinth_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.plinthCapH, L.wallD + 0.115, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] })),
        matStoneTrim
    ));
    plinthCap.position.set(0, L.plinthH + L.plinthCapH * 0.5, 0);
    animGroup.add(plinthCap);

    // Deterministic chiseled ashlar stone reliefs inboard of x = ±0.85m on both front (+Z) and back (-Z)
    const ashlarSpecs = [
        [-0.64, 0.14, 1, 0.34, 0.14],
        [0.06, 0.28, 1, 0.38, 0.13],
        [0.62, 0.13, 1, 0.32, 0.14],
        [-0.56, 0.27, -1, 0.36, 0.13],
        [0.12, 0.14, -1, 0.34, 0.14],
        [0.64, 0.28, -1, 0.30, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, zSgn, aw, ah] = ashlarSpecs[i];
        const stoneRelief = makeMesh(
            `plinth_ashlar_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(aw, ah, 0.028, 0.008, 1, smoothVal)),
            i % 2 === 0 ? matStoneTrim : matStone
        );
        stoneRelief.position.set(ax, ay, zSgn * ((L.wallD + 0.08) * 0.5 + 0.006));
        animGroup.add(stoneRelief);
    }

    // Grounded stone curb accent on front-left inboard
    const curbStone = markNamedPart(makeMesh(
        'garden_curb_stone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.095, 0.16, 0.014, 2, smoothVal)),
        matStoneTrim
    ));
    curbStone.position.set(-0.58, 0.0475, (L.wallD + 0.08) * 0.5 + 0.065);
    animGroup.add(curbStone);

    // 2. Cedar Wainscot (Koshi-ita) & Dado Rail (Nageshi)
    const wainscotCore = markNamedPart(makeMesh(
        'cedar_wainscot_core',
        makeRoundedBox(L.wallW, L.wainscotH, L.wallD + 0.032, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matWood
    ));
    wainscotCore.position.set(0, L.wainscotBotY + L.wainscotH * 0.5, 0);
    animGroup.add(wainscotCore);

    const battenGeo = makeRoundedBox(0.042, L.wainscotH - 0.02, 0.024, 0.006, 1, smoothVal);
    const battenXs = [-0.74, -0.44, -0.15, 0.15, 0.44, 0.74];
    for (let i = 0; i < battenXs.length; i++) {
        for (const zSgn of [-1, 1]) {
            const sideTag = zSgn > 0 ? 'f' : 'b';
            const batten = makeMesh(`wainscot_batten_${sideTag}_${i + 1}`, battenGeo, matDarkWood);
            batten.position.set(battenXs[i], L.wainscotBotY + L.wainscotH * 0.5, zSgn * ((L.wallD + 0.032) * 0.5 + 0.006));
            animGroup.add(batten);
        }
    }
    battenGeo.dispose();

    const dadoRail = markNamedPart(makeMesh(
        'timber_dado_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, 0.072, L.wallD + 0.068, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] })),
        matDarkWood
    ));
    dadoRail.position.set(0, L.wainscotTopY, 0);
    animGroup.add(dadoRail);

    // 3. Upper Shikkui Plaster Wall & Timber Framing Posts (Hashira)
    const plasterWall = markNamedPart(makeMesh(
        'shikkui_plaster_wall',
        makeRoundedBox(L.wallW, L.plasterH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matPlaster
    ));
    plasterWall.position.set(0, L.wainscotTopY + L.plasterH * 0.5, 0);
    animGroup.add(plasterWall);

    const tieBeamH = 0.095;
    const upperTieBeam = markNamedPart(makeMesh(
        'upper_tie_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, tieBeamH, L.wallD + 0.068, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] })),
        matDarkWood
    ));
    upperTieBeam.position.set(0, L.eaveY - tieBeamH * 0.5, 0);
    animGroup.add(upperTieBeam);

    // Inboard vertical timber posts (|x| <= 0.935 <= 0.998) stepped 0.014m from dado/tie beam to prevent coplanar Z-fighting
    const postH = (L.eaveY - tieBeamH) - (L.wainscotTopY + 0.036);
    const postCenterY = L.wainscotTopY + 0.036 + postH * 0.5;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.wallD + 0.048, 0.010, 1, smoothVal));
    const brassCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.016, 0.052, L.wallD + 0.062, 0.008, 1, smoothVal));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`timber_post_${tag}`, postGeo, matWood));
        post.position.set(sgn * L.postX, postCenterY, 0);
        animGroup.add(post);

        const collar = makeMesh(`post_brass_collar_${tag}`, brassCollarGeo, matBrass);
        collar.position.set(sgn * L.postX, L.wainscotTopY + 0.062, 0);
        animGroup.add(collar);
    }
    postGeo.dispose();
    brassCollarGeo.dispose();

    // 4. Center Feature: Recessed Koushi Lattice Window OR Traditional Namako Crest Relief
    if (L.hasLatticeWindow) {
        const frameDepth = 0.092;
        const recessDepth = 0.052;
        const frameCenterZ = L.wallD * 0.5 + frameDepth * 0.5 - 0.012;
        const recessFloorZ = frameCenterZ + frameDepth * 0.5 - recessDepth;

        for (const zSgn of [-1, 1]) {
            const sideTag = zSgn > 0 ? 'front' : 'back';
            const frameGeo = makeRecessedPanel(L.winW, L.winH, frameDepth, 0.056, recessDepth, 0.010, {
                upAxis: zSgn > 0 ? '+z' : '-z'
            });
            const winFrame = markNamedPart(makeMesh(`koushi_window_frame_${sideTag}`, frameGeo, matDarkWood));
            winFrame.position.set(0, L.winCenterY, zSgn * frameCenterZ);
            animGroup.add(winFrame);

            const shojiPane = makeMesh(
                `shoji_paper_pane_${sideTag}`,
                makeRoundedBox(L.winW - 0.118, L.winH - 0.118, 0.012, 0.003, 1, 2.2),
                matShoji
            );
            shojiPane.position.set(0, L.winCenterY, zSgn * (recessFloorZ + 0.010));
            animGroup.add(shojiPane);

            const slatGeo = makeRoundedBox(0.024, L.winH - 0.104, 0.022, 0.004, 1, smoothVal);
            const slatCount = 5;
            for (let s = 0; s < slatCount; s++) {
                const sx = -0.24 + s * 0.12;
                const slat = makeMesh(`koushi_slat_${sideTag}_${s + 1}`, slatGeo, matWood);
                slat.position.set(sx, L.winCenterY, zSgn * (recessFloorZ + 0.028));
                animGroup.add(slat);
            }
            slatGeo.dispose();

            const transomBar = makeMesh(
                `koushi_transom_${sideTag}`,
                makeRoundedBox(L.winW - 0.104, 0.026, 0.018, 0.004, 1, smoothVal),
                matDarkWood
            );
            transomBar.position.set(0, L.winCenterY + 0.08, zSgn * (recessFloorZ + 0.044));
            animGroup.add(transomBar);

            const sill = makeMesh(
                `window_sill_${sideTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.08, 0.046, 0.082, 0.008, 1, smoothVal)),
                matWood
            );
            sill.position.set(0, L.winCenterY - L.winH * 0.5 - 0.020, zSgn * (L.wallD * 0.5 + 0.046));
            animGroup.add(sill);

            const lintel = makeMesh(
                `window_lintel_${sideTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.10, 0.042, 0.072, 0.008, 1, smoothVal)),
                matDarkWood
            );
            lintel.position.set(0, L.winCenterY + L.winH * 0.5 + 0.018, zSgn * (L.wallD * 0.5 + 0.040));
            animGroup.add(lintel);
        }
    } else {
        // Traditional horizontal timber belt & circular brass-rimmed family crest medallion
        const midBeam = markNamedPart(makeMesh(
            'center_timber_belt',
            bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 - L.postW - 0.02, 0.064, L.wallD + 0.036, 0.008, 1, smoothVal)),
            matDarkWood
        ));
        midBeam.position.set(0, L.winCenterY, 0);
        animGroup.add(midBeam);

        const rCrest = 0.18;
        const crestPlaqueGeo = makeLatheProfile([
            [0, -0.016], [rCrest, -0.016], [rCrest, 0.012], [rCrest * 0.88, 0.018], [0, 0.018]
        ], lodSeg(20, 12));
        for (const zSgn of [-1, 1]) {
            const sideTag = zSgn > 0 ? 'front' : 'back';
            const plaque = markNamedPart(makeMesh(`crest_medallion_${sideTag}`, crestPlaqueGeo, matBrass));
            plaque.rotation.x = zSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            plaque.position.set(0, L.winCenterY, zSgn * (L.wallD * 0.5 + 0.020));
            animGroup.add(plaque);

            mountSurfaceDecal(`crest_motif_${sideTag}`, plaque, matCrestDecal, [rCrest * 1.62, rCrest * 1.62], {
                face: zSgn > 0 ? '+z' : '-z',
                shape: 'circle',
                surfaceOffset: 0.0045
            });
        }
        crestPlaqueGeo.dispose();
    }

    // 5. Traditional Kawara Tiled Roof Eaves (Seamless 2.000m X-Mating Slopes + Ridge)
    const halfRoofSpanZ = L.wallD * 0.5 + L.roofOverhang;
    const slopeAngle = Math.atan2(L.roofRiseH, halfRoofSpanZ);
    const slopeLen = Math.hypot(halfRoofSpanZ, L.roofRiseH) + 0.035;
    const roofSlabThick = 0.068;

    const roofSlopeGeo = makeRoundedBox(L.wallW, roofSlabThick, slopeLen, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, 0.056, 0.052, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }));
    const rafterGeo = makeRoundedBox(0.052, 0.048, halfRoofSpanZ * 0.92, 0.006, 1, smoothVal);

    const rTileRib = 0.028;
    const tileRibGeo = makeLatheProfile([
        [0, 0], [rTileRib, 0], [rTileRib, slopeLen * 0.94], [0, slopeLen * 0.94]
    ], lodSeg(8, 6));
    const rEaveDisc = 0.036;
    const eaveDiscGeo = makeLatheProfile([
        [0, -0.012], [rEaveDisc, -0.012], [rEaveDisc, 0.012], [0, 0.012]
    ], lodSeg(10, 8));

    const rafterXs = [-0.80, -0.48, -0.16, 0.16, 0.48, 0.80];
    const tileRibXs = [-0.84, -0.56, -0.28, 0.0, 0.28, 0.56, 0.84];

    for (const zSgn of [-1, 1]) {
        const sideTag = zSgn > 0 ? 'front' : 'back';
        const slopeMidZ = zSgn * (halfRoofSpanZ * 0.5);
        const slopeMidY = L.eaveY + L.roofRiseH * 0.5 + 0.015;

        const roofSlope = markNamedPart(makeMesh(`kawara_roof_slope_${sideTag}`, roofSlopeGeo, matTile));
        roofSlope.position.set(0, slopeMidY, slopeMidZ);
        roofSlope.rotation.x = zSgn * slopeAngle;
        animGroup.add(roofSlope);

        const fascia = makeMesh(`roof_fascia_purlin_${sideTag}`, fasciaGeo, matDarkWood);
        fascia.position.set(0, L.eaveY - 0.018, zSgn * (halfRoofSpanZ - 0.055));
        animGroup.add(fascia);

        for (let r = 0; r < rafterXs.length; r++) {
            const rafter = makeMesh(`eave_rafter_${sideTag}_${r + 1}`, rafterGeo, matWood);
            rafter.position.set(rafterXs[r], slopeMidY - 0.052, slopeMidZ * 0.92);
            rafter.rotation.x = zSgn * slopeAngle;
            animGroup.add(rafter);
        }

        for (let t = 0; t < tileRibXs.length; t++) {
            const rib = makeMesh(`kawara_rib_${sideTag}_${t + 1}`, tileRibGeo, matTile);
            rib.position.set(tileRibXs[t], L.roofPeakY + 0.032, zSgn * 0.02);
            rib.rotation.x = zSgn * (Math.PI * 0.5 + slopeAngle);
            animGroup.add(rib);

            const disc = makeMesh(`kawara_eave_cap_${sideTag}_${t + 1}`, eaveDiscGeo, t % 2 === 0 ? matBrass : matTile);
            disc.position.set(tileRibXs[t], L.eaveY + 0.010, zSgn * (halfRoofSpanZ + 0.008));
            disc.rotation.x = zSgn * Math.PI * 0.5;
            animGroup.add(disc);
        }
    }
    roofSlopeGeo.dispose();
    fasciaGeo.dispose();
    rafterGeo.dispose();
    tileRibGeo.dispose();
    eaveDiscGeo.dispose();

    // Multi-tier Mune Roof Ridge (stepped Z depths >= 0.022m, flat X ends at ±1.000m)
    const ridgeBase = markNamedPart(makeMesh(
        'roof_ridge_base',
        makeRoundedBox(L.wallW, 0.068, 0.19, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTile
    ));
    ridgeBase.position.set(0, L.roofPeakY + 0.038, 0);
    animGroup.add(ridgeBase);

    const ridgeBand = makeMesh(
        'roof_ridge_plaster_band',
        makeRoundedBox(L.wallW, 0.036, 0.155, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matPlaster
    );
    ridgeBand.position.set(0, L.roofPeakY + 0.088, 0);
    animGroup.add(ridgeBand);

    const ridgeCap = markNamedPart(makeMesh(
        'roof_ridge_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, 0.044, 0.215, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] })),
        matTile
    ));
    ridgeCap.position.set(0, L.roofPeakY + 0.124, 0);
    animGroup.add(ridgeCap);

    // 6. Optional Hanging Chochin Paper Lantern (Front-Right Hero Asymmetry)
    if (L.hasLantern) {
        const lx = 0.60;
        const wallOuterZ = L.wallD * 0.5;
        const bracketY = L.eaveY - 0.16;
        const lanternZ = wallOuterZ + 0.23;

        const wallPlate = markNamedPart(makeMesh(
            'lantern_wall_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.24, 0.036, 0.008, 1, smoothVal)),
            matIron
        ));
        wallPlate.position.set(lx, bracketY - 0.05, wallOuterZ + 0.006);
        animGroup.add(wallPlate);

        makeStrutBetween('lantern_arm_top', [lx, bracketY + 0.03, wallOuterZ], [lx, bracketY + 0.03, lanternZ + 0.02], 0.014, matIron, {
            embedA: 0.02, embedB: 0.01, radialSeg: lodSeg(8, 6), parent: animGroup
        });
        makeStrutBetween('lantern_arm_brace', [lx, bracketY - 0.13, wallOuterZ], [lx, bracketY + 0.02, wallOuterZ + 0.15], 0.011, matIron, {
            embedA: 0.02, embedB: 0.015, radialSeg: lodSeg(8, 6), parent: animGroup
        });

        const bailGeo = new THREE.TorusGeometry(0.022, 0.005, 6, 10);
        const bail = makeMesh('lantern_bail_ring', bailGeo, matBrass);
        bail.position.set(lx, bracketY + 0.004, lanternZ);
        animGroup.add(bail);
        bailGeo.dispose();

        const lanternCenterY = bracketY - 0.19;
        const rLantern = 0.108;
        const lanternGeo = makeLatheProfile([
            [0, -0.145],
            [rLantern * 0.54, -0.145],
            [rLantern * 0.88, -0.10],
            [rLantern * 1.00, -0.04],
            [rLantern * 0.96, 0.0],
            [rLantern * 1.00, 0.04],
            [rLantern * 0.88, 0.10],
            [rLantern * 0.54, 0.145],
            [0, 0.145]
        ], lodSeg(16, 10));
        const lanternBody = markNamedPart(makeMesh('chochin_lantern_body', lanternGeo, matLantern));
        lanternBody.position.set(lx, lanternCenterY, lanternZ);
        animGroup.add(lanternBody);
        lanternGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, -0.016], [rLantern * 0.62, -0.016], [rLantern * 0.66, 0.0], [rLantern * 0.56, 0.020], [0, 0.020]
        ], lodSeg(14, 10));
        const topCap = makeMesh('lantern_cap_top', capGeo, matIron);
        topCap.position.set(lx, lanternCenterY + 0.148, lanternZ);
        const botCap = makeMesh('lantern_cap_bottom', capGeo, matIron);
        botCap.rotation.x = Math.PI;
        botCap.position.set(lx, lanternCenterY - 0.148, lanternZ);
        animGroup.add(topCap, botCap);
        capGeo.dispose();

        const tasselGeo = makeLatheProfile([
            [0, -0.075], [0.016, -0.068], [0.010, -0.015], [0.018, 0.0], [0, 0.0]
        ], lodSeg(8, 6));
        const tassel = makeMesh('lantern_tassel', tasselGeo, matBrass);
        tassel.position.set(lx, lanternCenterY - 0.162, lanternZ);
        animGroup.add(tassel);
        tasselGeo.dispose();
    }

    // 7. Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-0.58, L.winCenterY, L.wallD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_japanese_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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