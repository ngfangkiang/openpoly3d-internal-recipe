// Asset: desert_pillar | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi
// Stepped desert sandstone ruin pillar with hieroglyphic cartouches, variant crowns & sand drift.

export const meta = {
    id: 'desert_pillar',
    name: 'Desert Sandstone Pillar',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['environment_landmark', 'night_glow_runes', 'equippable_sockets'],
    sceneTags: ['desert', 'pillar', 'ruins', 'sandstone', 'arid', 'monolith', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunbaked_ochre', options: ['sunbaked_ochre', 'canyon_terracotta', 'obsidian_mirage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 4.2, min: 3.0, max: 5.4, step: 0.6 },
        ruinStyle: { type: 'select', group: 'structure', default: 'crowned_brazier', options: ['crowned_brazier', 'weathered_broken', 'banded_shrine'] },
        hasSandDriftAndVines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sunbaked Brazier Pillar',
            values: { colorway: 'sunbaked_ochre', accentColor: '', pillarHeight: 4.2, ruinStyle: 'crowned_brazier', hasSandDriftAndVines: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Broken Column',
            values: { colorway: 'sunbaked_ochre', accentColor: '', pillarHeight: 3.0, ruinStyle: 'weathered_broken', hasSandDriftAndVines: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Canyon Beacon',
            values: { colorway: 'canyon_terracotta', accentColor: '', pillarHeight: 5.4, ruinStyle: 'crowned_brazier', hasSandDriftAndVines: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Mirage Shrine Night',
            values: { colorway: 'obsidian_mirage', accentColor: '#00E5FF', pillarHeight: 4.2, ruinStyle: 'banded_shrine', hasSandDriftAndVines: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Terracotta Banded Shrine',
            values: { colorway: 'canyon_terracotta', accentColor: '#FF9E2C', pillarHeight: 3.6, ruinStyle: 'banded_shrine', hasSandDriftAndVines: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['desert_broken_archway', 'desert_sandstone_obelisk', 'desert_oasis_palm', 'desert_sand_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeImplicitBlob,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunbaked_ochre', 'canyon_terracotta', 'obsidian_mirage'], 'sunbaked_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 3.0, 5.4, 4.2);
    const ruinStyle = pick(options.ruinStyle, ['crowned_brazier', 'weathered_broken', 'banded_shrine'], 'crowned_brazier');
    const hasSandDriftAndVines = options.hasSandDriftAndVines !== undefined ? Boolean(options.hasSandDriftAndVines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pillarHeight, ruinStyle, hasSandDriftAndVines, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunbaked_ochre: {
            stone: '#DFB67E', stoneDark: '#B3824E', sand: '#E8CCA0',
            brass: '#D4A24C', bronze: '#4A433D', cloth: '#C4483E',
            succulent: '#528E5C', pottery: '#B9623D', glow: '#FF9E2C'
        },
        canyon_terracotta: {
            stone: '#C97B56', stoneDark: '#945034', sand: '#DFB086',
            brass: '#DCA854', bronze: '#3F3A38', cloth: '#2F6C82',
            succulent: '#4A7F55', pottery: '#8F3F2B', glow: '#FF8A2B'
        },
        obsidian_mirage: {
            stone: '#5E6472', stoneDark: '#3E434E', sand: '#C9B596',
            brass: '#C9A258', bronze: '#2E333D', cloth: '#5B3F8A',
            succulent: '#3D7B6E', pottery: '#6A5B52', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunbaked_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftTotalH = (pillarHeight - 1.15) * S;
    const drumH = shaftTotalH / 3;
    const L = strictLayout({
        S,
        pillarHeight: pillarHeight * S,
        plinthW: 2.35 * S, plinthH: 0.28 * S, plinthD: 2.35 * S,
        stepW: 1.72 * S, stepH: 0.24 * S, stepD: 1.72 * S,
        shaftW: 1.06 * S, shaftD: 1.06 * S, shaftTotalH, drumH,
        drumBotY: 0.50 * S,
        drumMidY: 0.50 * S + drumH,
        drumTopY: 0.50 * S + drumH * 2,
        shaftTopY: 0.50 * S + shaftTotalH,
        taperDrum: 0.93,
        wallSmooth: roleProfile.smoothness || 2.35
    });

    const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', aoMode: 'warm', weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_pillar_stone_dark', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.84, metalness: 0.03,
        microKind: 'stone', aoMode: 'warm', weathering: 'subtle'
    });
    const matSand = makeMat('mat_pillar_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.91, metalness: 0.01,
        microKind: 'stone', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_pillar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matBronze = makeMat('mat_pillar_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'metal'
    });
    const matCloth = makeMat('mat_pillar_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matSucculent = makeMat('mat_pillar_succulent', 'primary_surface', {
        color: pal.succulent, roughness: 0.50, metalness: 0.02
    });
    const matPottery = makeMat('mat_pillar_pottery', 'secondary_trim', {
        color: pal.pottery, roughness: 0.66, metalness: 0.03,
        microKind: 'stone'
    });
    const matGlow = makeMat('mat_pillar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunbaked_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
        if (matByName.mat_pillar_stone_dark) matByName.mat_pillar_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_pillar_sand) matByName.mat_pillar_sand.color.set(p.sand);
        if (matByName.mat_pillar_brass) matByName.mat_pillar_brass.color.set(p.brass);
        if (matByName.mat_pillar_bronze) matByName.mat_pillar_bronze.color.set(p.bronze);
        if (matByName.mat_pillar_cloth) matByName.mat_pillar_cloth.color.set(p.cloth);
        if (matByName.mat_pillar_succulent) matByName.mat_pillar_succulent.color.set(p.succulent);
        if (matByName.mat_pillar_pottery) matByName.mat_pillar_pottery.color.set(p.pottery);
        if (matByName.mat_pillar_glow) {
            matByName.mat_pillar_glow.color.set(g);
            setDayEmissive(matByName.mat_pillar_glow, g, 0.24);
            setNightEmissive(matByName.mat_pillar_glow, g, 1.55);
        }
    });

    const plinthBase = markNamedPart(makeMesh(
        'pillar_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, L.wallSmooth, 0.94)),
        matStoneDark
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthStep = markNamedPart(makeMesh(
        'pillar_plinth_step',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.06 * S, 2, L.wallSmooth, 0.94)),
        matStone
    ));
    plinthStep.position.set(0, L.plinthH + L.stepH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthStep);

    const plinthTrim = makeMesh(
        'pillar_plinth_brass_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stepW + 0.06 * S, 0.055 * S, L.stepD + 0.06 * S, 0.018 * S, 2, 2.5)),
        matBrass
    );
    plinthTrim.position.set(0, L.plinthH + 0.05 * S, 0);
    animGroup.add(plinthTrim);

    const drumWidths = [L.shaftW, L.shaftW * 0.92, L.shaftW * 0.85];
    const drumYs = [L.drumBotY, L.drumMidY, L.drumTopY];
    const drumMeshes = [];
    for (let i = 0; i < 3; i++) {
        const w = drumWidths[i];
        const yCenter = drumYs[i] + L.drumH * 0.5;
        const drum = markNamedPart(makeMesh(
            `pillar_drum_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(w, L.drumH + 0.03 * S, w, 0.075 * S, 2, L.wallSmooth, L.taperDrum)),
            i === 1 ? matStone : matStone
        ));
        drum.position.set(0, yCenter, 0);
        if (i > 0) {
            drum.rotation.set((rand() - 0.5) * 0.028, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.028);
        }
        animGroup.add(drum);
        drumMeshes.push(drum);

        if (i < 2) {
            const seamW = w * 0.89;
            const seam = makeMesh(
                `pillar_mortar_seam_${i + 1}`,
                makeRoundedBox(seamW, 0.08 * S, seamW, 0.02 * S, 1, 2.4),
                matStoneDark
            );
            seam.position.set(0, drumYs[i + 1], 0);
            animGroup.add(seam);
        }
    }

    const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.shaftTotalH * 0.94, 0.16 * S, 0.035 * S, 2, 2.4, 0.86));
    const fluteOffset = L.shaftW * 0.43;
    for (const [fi, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const flute = makeMesh(`pillar_corner_flute_${fi}`, fluteGeo, matStoneDark);
        flute.position.set(sx * fluteOffset, L.drumBotY + L.shaftTotalH * 0.47, sz * fluteOffset);
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    const hieroglyphMat = makeCanvasDecal('mat_pillar_hieroglyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: glowHex
        });
    }, {
        width: 512, height: 512, roughness: 0.42, metalness: 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.72, nightUseAccent: true
    });

    const sunburstMat = makeCanvasDecal('mat_pillar_sunburst', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: glowHex
        });
    }, {
        width: 512, height: 512, roughness: 0.36, metalness: 0.24, clipCircle: true
    });

    const midHalfD = drumWidths[1] * 0.5;
    const cartoucheH = Math.min(L.drumH * 0.76, 0.86 * S);
    const cartoucheW = drumWidths[1] * 0.56;
    const cartoucheD = 0.14 * S;
    const cartoucheGeo = makeRecessedPanel(cartoucheW, cartoucheH, cartoucheD, 0.055 * S, 0.065 * S, 0.015 * S);
    const cartoucheY = L.drumMidY + L.drumH * 0.5;

    const frontTablet = markNamedPart(makeMesh('pillar_cartouche_front', cartoucheGeo, matStoneDark));
    frontTablet.position.set(0, cartoucheY, midHalfD + cartoucheD * 0.5 - 0.025 * S);
    animGroup.add(frontTablet);
    mountSurfaceDecal('pillar_hieroglyph_front', frontTablet, hieroglyphMat, [cartoucheW * 0.74, cartoucheH * 0.76], {
        face: '+z', insideRecess: true, recessDepth: 0.065 * S, surfaceOffset: 0.006 * S, parent: animGroup
    });

    const backTablet = makeMesh('pillar_cartouche_back', cartoucheGeo, matStoneDark);
    backTablet.position.set(0, cartoucheY, -(midHalfD + cartoucheD * 0.5 - 0.025 * S));
    backTablet.rotation.y = Math.PI;
    animGroup.add(backTablet);
    mountSurfaceDecal('pillar_hieroglyph_back', backTablet, hieroglyphMat, [cartoucheW * 0.74, cartoucheH * 0.76], {
        face: '+z', insideRecess: true, recessDepth: 0.065 * S, surfaceOffset: 0.006 * S, parent: animGroup
    });
    cartoucheGeo.dispose();

    const rMedallion = 0.22 * S;
    const medallionGeo = makeLatheProfile([
        [0, -0.04 * S], [rMedallion, -0.04 * S], [rMedallion * 1.04, 0.01 * S],
        [rMedallion * 0.92, 0.045 * S], [0, 0.045 * S]
    ], 18);
    for (const sgn of [-1, 1]) {
        const med = makeMesh(`pillar_sun_medallion_${sgn > 0 ? 'l' : 'r'}`, medallionGeo, matBrass);
        med.position.set(sgn * (midHalfD + 0.012 * S), cartoucheY, 0);
        med.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(med);
        mountSurfaceDecal(`pillar_sunburst_decal_${sgn > 0 ? 'l' : 'r'}`, med, sunburstMat, [rMedallion * 1.65, rMedallion * 1.65], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }
    medallionGeo.dispose();

    let capTopY = L.shaftTopY;

    if (ruinStyle === 'crowned_brazier') {
        const capBaseY = L.shaftTopY - 0.03 * S;
        const rCapBot = drumWidths[2] * 0.50;
        const rCapTop = drumWidths[2] * 0.74;
        const capH = 0.44 * S;
        const capGeo = makeLatheProfile([
            [0, 0], [rCapBot, 0], [rCapBot * 1.06, capH * 0.18],
            [rCapBot * 0.96, capH * 0.36], [rCapTop * 0.92, capH * 0.78],
            [rCapTop, capH * 0.94], [rCapTop * 0.94, capH], [0, capH]
        ], 16);
        const capital = markNamedPart(makeMesh('pillar_lotus_capital', capGeo, matStone));
        capital.position.set(0, capBaseY, 0);
        animGroup.add(capital);

        const abacusH = 0.18 * S;
        const abacus = markNamedPart(makeMesh(
            'pillar_abacus_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(rCapTop * 2.02, abacusH, rCapTop * 2.02, 0.045 * S, 2, 2.4)),
            matStoneDark
        ));
        abacus.position.set(0, capBaseY + capH + abacusH * 0.5 - 0.02 * S, 0);
        animGroup.add(abacus);

        const brazierBaseY = capBaseY + capH + abacusH - 0.03 * S;
        const rBowl = 0.42 * S;
        const bowlGeo = makeLatheProfile([
            [0, 0], [rBowl * 0.58, 0], [rBowl * 0.46, 0.09 * S],
            [rBowl * 0.98, 0.24 * S], [rBowl * 1.06, 0.32 * S],
            [rBowl * 0.86, 0.32 * S], [rBowl * 0.68, 0.16 * S], [0, 0.14 * S]
        ], 18);
        const bowl = markNamedPart(makeMesh('pillar_brazier_bowl', bowlGeo, matBrass));
        bowl.position.set(0, brazierBaseY, 0);
        animGroup.add(bowl);

        const rCrystal = 0.20 * S;
        const crystalGeo = makeFaceted(makeLatheProfile([
            [0, 0], [rCrystal * 0.78, 0.14 * S], [rCrystal, 0.34 * S],
            [rCrystal * 0.56, 0.56 * S], [0, 0.68 * S]
        ], 6));
        const crystal = markNamedPart(makeMesh('pillar_sun_crystal', crystalGeo, matGlow, false));
        crystal.position.set(0, brazierBaseY + 0.13 * S, 0);
        animGroup.add(crystal);

        for (let p = 0; p < 4; p++) {
            const ang = (p * Math.PI) * 0.5 + Math.PI * 0.25;
            const c = Math.cos(ang), s = Math.sin(ang);
            const prongGeo = makeTaperedTube([
                [c * rBowl * 0.72, brazierBaseY + 0.12 * S, s * rBowl * 0.72],
                [c * rBowl * 1.04, brazierBaseY + 0.36 * S, s * rBowl * 1.04],
                [c * rBowl * 0.66, brazierBaseY + 0.60 * S, s * rBowl * 0.66]
            ], [0.042 * S, 0.034 * S, 0.018 * S], 10, 8, { profile: 'round' });
            const prong = makeMesh(`pillar_brazier_prong_${p + 1}`, prongGeo, matBronze);
            animGroup.add(prong);
        }
        capTopY = brazierBaseY + 0.80 * S;
    } else if (ruinStyle === 'weathered_broken') {
        const shearGeo = makeFaceted(makeImplicitBlob([
            { op: 'add', pos: [0, 0.08 * S, 0], rx: drumWidths[2] * 0.54, ry: 0.22 * S, rz: drumWidths[2] * 0.54 },
            { op: 'add', pos: [-0.18 * S, 0.28 * S, -0.10 * S], rx: 0.26 * S, ry: 0.24 * S, rz: 0.28 * S },
            { op: 'sub', pos: [0.24 * S, 0.34 * S, 0.18 * S], r: 0.32 * S }
        ], { resolution: 14, blend: 0.10, noiseAmp: 0.035, seed: 19 }));
        const shearCap = markNamedPart(makeMesh('pillar_broken_crown', shearGeo, matStone));
        shearCap.position.set(0, L.shaftTopY - 0.08 * S, 0);
        animGroup.add(shearCap);

        const shardA = makeMesh('pillar_crown_shard_1', makeFaceted(makeRoundedBox(0.28 * S, 0.26 * S, 0.24 * S, 0.03 * S, 1, 2.2)), matStoneDark);
        shardA.position.set(-0.20 * S, L.shaftTopY + 0.16 * S, -0.14 * S);
        shardA.rotation.set(0.18, 0.35, -0.22);
        animGroup.add(shardA);

        const fallenBlock = markNamedPart(makeMesh(
            'pillar_fallen_capital_chunk',
            makeFaceted(makeRoundedBox(0.54 * S, 0.34 * S, 0.48 * S, 0.05 * S, 2, 2.3)),
            matStone
        ));
        fallenBlock.position.set(0.68 * S, L.plinthH + 0.14 * S, 0.62 * S);
        fallenBlock.rotation.set(0.12, 0.48, -0.18);
        animGroup.add(fallenBlock);
        capTopY = L.shaftTopY + 0.34 * S;
    } else {
        const ringYs = [L.drumMidY + 0.02 * S, L.drumTopY + 0.02 * S];
        const rRivet = 0.026 * S;
        const rivetGeo = makeSmoothBlob(rRivet, { wSeg: 8, hSeg: 6, amp: 0.02 });
        for (let ri = 0; ri < ringYs.length; ri++) {
            const rw = drumWidths[ri + 1] + 0.08 * S;
            const band = markNamedPart(makeMesh(
                `pillar_shrine_band_${ri + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(rw, 0.14 * S, rw, 0.03 * S, 2, 2.5)),
                matBronze
            ));
            band.position.set(0, ringYs[ri], 0);
            animGroup.add(band);
            for (const [bi, bx, bz] of [[1, 0, rw * 0.5], [2, 0, -rw * 0.5], [3, rw * 0.5, 0], [4, -rw * 0.5, 0]]) {
                const riv = makeMesh(`pillar_band_rivet_${ri + 1}_${bi}`, rivetGeo, matBrass);
                riv.position.set(bx, ringYs[ri], bz);
                animGroup.add(riv);
            }
        }
        rivetGeo.dispose();

        const pyrH = 0.56 * S;
        const pyramidion = markNamedPart(makeMesh(
            'pillar_shrine_pyramidion',
            bakeConvexEdgeHighlight(makeRoundedBox(drumWidths[2] * 1.12, pyrH, drumWidths[2] * 1.12, 0.04 * S, 2, 2.4, 0.24)),
            matStoneDark
        ));
        pyramidion.position.set(0, L.shaftTopY + pyrH * 0.5 - 0.04 * S, 0);
        animGroup.add(pyramidion);

        const finialOrb = makeMesh('pillar_shrine_finial_orb', makeSmoothBlob(0.14 * S, { wSeg: 12, hSeg: 10, amp: 0.02 }), matGlow, false);
        finialOrb.position.set(0, L.shaftTopY + pyrH + 0.04 * S, 0);
        animGroup.add(finialOrb);

        const sconceY = L.drumTopY + L.drumH * 0.55;
        const sconceX = drumWidths[2] * 0.5 + 0.34 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `pillar_sconce_arm_${tag}`,
                [sgn * (drumWidths[2] * 0.46), sconceY + 0.12 * S, 0],
                [sgn * sconceX, sconceY + 0.12 * S, 0],
                0.028 * S, matBronze, { parent: animGroup, embed: 0.03 * S }
            );
            makeStrutBetween(
                `pillar_sconce_brace_${tag}`,
                [sgn * (drumWidths[2] * 0.46), sconceY - 0.14 * S, 0],
                [sgn * (sconceX - 0.06 * S), sconceY + 0.10 * S, 0],
                0.022 * S, matBronze, { parent: animGroup, embed: 0.025 * S }
            );
            const lanternCap = makeMesh(`pillar_sconce_cap_${tag}`, makeRoundedBox(0.22 * S, 0.07 * S, 0.22 * S, 0.02 * S, 2, 2.4, 0.72), matBrass);
            lanternCap.position.set(sgn * sconceX, sconceY + 0.07 * S, 0);
            const lanternCore = makeMesh(`pillar_sconce_core_${tag}`, makeRoundedBox(0.14 * S, 0.22 * S, 0.14 * S, 0.03 * S, 2, 2.4), matGlow, false);
            lanternCore.position.set(sgn * sconceX, sconceY - 0.07 * S, 0);
            const lanternBase = makeMesh(`pillar_sconce_base_${tag}`, makeRoundedBox(0.18 * S, 0.05 * S, 0.18 * S, 0.015 * S, 1, 2.4), matBronze);
            lanternBase.position.set(sgn * sconceX, sconceY - 0.19 * S, 0);
            animGroup.add(lanternCap, lanternCore, lanternBase);
        }
        capTopY = L.shaftTopY + pyrH + 0.18 * S;
    }

    if (hasSandDriftAndVines) {
        const sandDrift = markNamedPart(makeMesh(
            'pillar_sand_drift',
            makeSmoothBlob(0.46 * S, { wSeg: 14, hSeg: 10, amp: 0.10, scaleX: 1.35, scaleY: 0.44, scaleZ: 1.20, seed: 7 }),
            matSand
        ));
        sandDrift.position.set(-0.56 * S, L.plinthH + 0.04 * S, 0.56 * S);
        animGroup.add(sandDrift);

        const rubble = makeMesh(
            'pillar_back_rubble',
            makeFaceted(makeRoundedBox(0.42 * S, 0.26 * S, 0.36 * S, 0.04 * S, 1, 2.2)),
            matStoneDark
        );
        rubble.position.set(0.64 * S, L.plinthH + 0.11 * S, -0.62 * S);
        rubble.rotation.set(-0.08, -0.42, 0.12);
        animGroup.add(rubble);

        const rPot = 0.16 * S;
        const amphoraGeo = makeLatheProfile([
            [0, 0], [rPot * 0.58, 0], [rPot * 0.98, 0.16 * S],
            [rPot * 0.92, 0.30 * S], [rPot * 0.44, 0.40 * S],
            [rPot * 0.56, 0.48 * S], [rPot * 0.42, 0.48 * S],
            [rPot * 0.34, 0.38 * S], [0, 0.34 * S]
        ], 14);
        const amphora = markNamedPart(makeMesh('pillar_terracotta_amphora', amphoraGeo, matPottery));
        amphora.position.set(-0.62 * S, L.plinthH - 0.01 * S, -0.58 * S);
        amphora.rotation.z = 0.14;
        animGroup.add(amphora);

        const leafCenterX = -0.74 * S;
        const leafCenterZ = 0.72 * S;
        for (let li = 0; li < 5; li++) {
            const ang = (li / 5) * Math.PI * 2 + 0.3;
            const c = Math.cos(ang), s = Math.sin(ang);
            const leafGeo = makeTaperedTube([
                [leafCenterX, L.plinthH + 0.04 * S, leafCenterZ],
                [leafCenterX + c * 0.12 * S, L.plinthH + 0.22 * S, leafCenterZ + s * 0.12 * S],
                [leafCenterX + c * 0.24 * S, L.plinthH + 0.26 * S, leafCenterZ + s * 0.24 * S]
            ], [0.048 * S, 0.036 * S, 0.008 * S], 8, 6, { profile: 'ribbon', aspect: 0.45 });
            const leaf = makeMesh(`pillar_agave_leaf_${li + 1}`, leafGeo, matSucculent);
            animGroup.add(leaf);
        }

        const sashGeo = makeSubdividedSheet(0.34 * S, 0.92 * S, 0.022 * S, {
            segX: 6, segY: 10, topWidthRatio: 0.88, bottomWidthRatio: 1.06,
            curveZ: 0.08 * S, wrapCurvX: 0.9, pleatAmp: 0.016 * S, pleatCount: 2, centered: false
        });
        const sash = markNamedPart(makeMesh('pillar_cloth_sash', sashGeo, matCloth));
        sash.position.set(drumWidths[2] * 0.5 + 0.045 * S, L.drumTopY + L.drumH * 0.72, 0.04 * S);
        sash.rotation.y = Math.PI * 0.5;
        animGroup.add(sash);

        const sashPin = makeMesh(
            'pillar_sash_brass_clasp',
            makeRoundedBox(0.06 * S, 0.10 * S, 0.38 * S, 0.018 * S, 2, 2.4),
            matBrass
        );
        sashPin.position.set(drumWidths[2] * 0.5 + 0.025 * S, L.drumTopY + L.drumH * 0.72, 0.04 * S);
        animGroup.add(sashPin);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH + L.stepH, L.plinthD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, capTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, cartoucheY, midHalfD + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthBase, plinthStep], { name: 'col_pillar_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(drumMeshes, { name: 'col_pillar_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}