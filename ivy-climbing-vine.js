// Asset: ivy_climbing_vine | Pack: nature | OpenPoly3D V1.0 Recipe
// Grounded vinyl_chibi climbing ivy vine with sculpted 3-lobed leaves, spiraling woody stems,
// optional timber trellis with brass hardware, mossy stone plinth, and bioluminescent night blossoms.

export const meta = {
    id: 'ivy_climbing_vine',
    name: 'Ivy Climbing Vine',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['climbable_foliage', 'nature_prop', 'night_glow'],
    sceneTags: ['ivy', 'vine', 'climbing', 'foliage', 'nature', 'trellis', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'emerald_spring', options: ['emerald_spring', 'autumn_crimson', 'moonlit_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        vineHeight: { type: 'number', group: 'proportion', default: 2.4, min: 1.6, max: 3.2, step: 0.4 },
        hasTrellisSupport: { type: 'boolean', group: 'structure', default: true },
        foliageDensity: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.1 }
    },
    presets: {
        default_hero: { label: 'Emerald Garden Trellis', values: { season: 'emerald_spring', accentColor: '', vineHeight: 2.4, hasTrellisSupport: true, foliageDensity: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mossy Stone Sprout', values: { season: 'emerald_spring', accentColor: '', vineHeight: 1.6, hasTrellisSupport: false, foliageDensity: 1, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Autumn Grand Arch', values: { season: 'autumn_crimson', accentColor: '', vineHeight: 3.2, hasTrellisSupport: true, foliageDensity: 3, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Dewdrop Vine', values: { season: 'moonlit_jade', accentColor: '#00E5FF', vineHeight: 2.4, hasTrellisSupport: true, foliageDensity: 3, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Ruin Pillar', values: { season: 'autumn_crimson', accentColor: '#FF9E2C', vineHeight: 2.8, hasTrellisSupport: false, foliageDensity: 2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mossy_garden_wall', 'enchanted_oak_tree', 'stone_garden_lantern', 'wooden_garden_trellis'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['emerald_spring', 'autumn_crimson', 'moonlit_jade'], 'emerald_spring');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const vineHeight = clamp(options.vineHeight, 1.6, 3.2, 2.4);
    const hasTrellisSupport = options.hasTrellisSupport !== undefined ? Boolean(options.hasTrellisSupport) : true;
    const foliageDensity = clampInt(options.foliageDensity, 1, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ season, accentColor, vineHeight, hasTrellisSupport, foliageDensity, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        season
    });

    const PALETTES = {
        emerald_spring: {
            leafMain: '#3E8E41',
            leafYoung: '#76C456',
            bark: '#6A472B',
            wood: '#8E623C',
            stone: '#7A828E',
            soil: '#4D392B',
            blossom: '#FFF4DC',
            glow: '#FFAE38'
        },
        autumn_crimson: {
            leafMain: '#B83D32',
            leafYoung: '#E38735',
            bark: '#5E3D26',
            wood: '#7A502E',
            stone: '#7E7A76',
            soil: '#4A3628',
            blossom: '#FFE7B8',
            glow: '#FF9E2C'
        },
        moonlit_jade: {
            leafMain: '#287A68',
            leafYoung: '#4DC4A8',
            bark: '#4D4039',
            wood: '#5E534C',
            stone: '#657080',
            soil: '#383236',
            blossom: '#DFF6FF',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.emerald_spring;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        vineH: vineHeight * S,
        plinthW: (hasTrellisSupport ? 1.24 : 0.96) * S,
        plinthH: 0.18 * S,
        plinthD: (hasTrellisSupport ? 0.72 : 0.86) * S,
        postX: 0.42 * S,
        postZ: -0.06 * S,
        postW: 0.11 * S,
        postH: Math.max(1.1 * S, (vineHeight - 0.44) * S),
        archR: 0.42 * S,
        pillarW: 0.34 * S,
        pillarH: Math.max(1.18 * S, (vineHeight - 0.18) * S),
        rStemBase: 0.052 * S,
        rStemTip: 0.018 * S,
        rTendrilBase: 0.028 * S,
        rTendrilTip: 0.011 * S,
        leafScale: 0.145 * S,
        foliageDensity,
        hasTrellisSupport
    });

    const matStone = makeMat('mat_ivy_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matSoil = makeMat('mat_ivy_soil', 'stone_mineral', {
        color: pal.soil,
        roughness: 0.92,
        metalness: 0.01,
        aoBottom: 0.48
    });
    const matWood = makeMat('mat_ivy_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matBark = makeMat('mat_ivy_bark', 'wood_natural', {
        color: pal.bark,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'bark'
    });
    const matLeafMain = makeMat('mat_ivy_leaf_main', 'primary_surface', {
        color: pal.leafMain,
        roughness: 0.44,
        metalness: 0.04,
        aoBottom: 0.62
    });
    const matLeafYoung = makeMat('mat_ivy_leaf_young', 'secondary_trim', {
        color: pal.leafYoung,
        roughness: 0.38,
        metalness: 0.04,
        aoBottom: 0.68
    });
    const matBlossom = makeMat('mat_ivy_blossom', 'cloth_accent', {
        color: pal.blossom,
        roughness: 0.46,
        metalness: 0.03
    });
    const matBrass = makeMat('mat_ivy_brass', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_ivy_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const plaqueMat = makeCanvasDecal('mat_ivy_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: '#5C6470',
            primaryColor: '#D8E3C8',
            accentColor: '#D4A24C'
        });
    }, { width: 512, height: 512, roughness: 0.52, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.emerald_spring;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ivy_leaf_main) matByName.mat_ivy_leaf_main.color.set(p.leafMain);
        if (matByName.mat_ivy_leaf_young) matByName.mat_ivy_leaf_young.color.set(p.leafYoung);
        if (matByName.mat_ivy_bark) matByName.mat_ivy_bark.color.set(p.bark);
        if (matByName.mat_ivy_wood) matByName.mat_ivy_wood.color.set(p.wood);
        if (matByName.mat_ivy_stone) matByName.mat_ivy_stone.color.set(p.stone);
        if (matByName.mat_ivy_soil) matByName.mat_ivy_soil.color.set(p.soil);
        if (matByName.mat_ivy_blossom) matByName.mat_ivy_blossom.color.set(p.blossom);
        if (matByName.mat_ivy_glow) {
            matByName.mat_ivy_glow.color.set(g);
            setDayEmissive(matByName.mat_ivy_glow, g, 0.18);
            setNightEmissive(matByName.mat_ivy_glow, g, 1.45);
        }
    });

    // 1. Grounded Miniature Stone Plinth, Soil Mound & Mossy Boulders
    const plinth = markNamedPart(makeMesh(
        'ivy_stone_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.055 * S, 2, 2.45),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    mountSurfaceDecal('ivy_plinth_emblem', plinth, plaqueMat, [0.22 * S, 0.12 * S], {
        face: '+z',
        surfaceOffset: 0.006 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const soilMound = markNamedPart(makeMesh(
        'ivy_soil_mound',
        makeSmoothBlob(0.32 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.10, scaleX: 1.42, scaleY: 0.40, scaleZ: 0.88, seed: 11 }),
        matSoil
    ));
    soilMound.position.set(0, L.plinthH + 0.03 * S, 0.02 * S);
    animGroup.add(soilMound);

    const boulderSpecs = [
        [-L.plinthW * 0.34, L.plinthH + 0.055 * S, L.plinthD * 0.22, 0.115 * S, 1.2, 0.72, 1.0, 21],
        [L.plinthW * 0.33, L.plinthH + 0.048 * S, -L.plinthD * 0.18, 0.105 * S, 1.15, 0.68, 1.08, 22],
        [L.plinthW * 0.20, L.plinthH + 0.040 * S, L.plinthD * 0.25, 0.082 * S, 1.1, 0.65, 0.95, 23]
    ];
    for (let i = 0; i < boulderSpecs.length; i++) {
        const [bx, by, bz, rB, sx, sy, sz, bSeed] = boulderSpecs[i];
        const rock = makeMesh(
            `ivy_moss_rock_${i + 1}`,
            makeSmoothBlob(rB, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: bSeed }),
            matStone
        );
        rock.position.set(bx, by, bz);
        rock.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
        animGroup.add(rock);
    }

    // 2. Climbable Support Structure (Timber Lattice Trellis OR Mossy Stone Pillar)
    const supportTopY = L.hasTrellisSupport ? (L.plinthH + L.postH + L.archR) : (L.plinthH + L.pillarH + 0.10 * S);
    const postBaseY = L.plinthH - 0.03 * S;
    const postTopY = postBaseY + L.postH;

    if (L.hasTrellisSupport) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.022 * S, 2, 2.5, 0.92));
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036 * S, 0.13 * S, L.postW + 0.036 * S, 0.016 * S, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`trellis_post_${side}`, postGeo, matWood));
            post.position.set(sgn * L.postX, postBaseY + L.postH * 0.5, L.postZ);
            animGroup.add(post);

            const bracket = makeMesh(`trellis_bracket_${side}`, bracketGeo, matBrass);
            bracket.position.set(sgn * L.postX, L.plinthH + 0.055 * S, L.postZ);
            animGroup.add(bracket);
        }
        postGeo.dispose();
        bracketGeo.dispose();

        const barCount = clampInt(Math.round(L.postH / (0.42 * S)), 3, 6, 4);
        const barW = L.postX * 2 + 0.08 * S;
        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, 0.052 * S, 0.038 * S, 0.012 * S, 1, 2.5));
        for (let b = 0; b < barCount; b++) {
            const frac = (b + 0.55) / (barCount + 0.15);
            const barY = postBaseY + L.postH * frac;
            const bar = makeMesh(`trellis_rail_${b + 1}`, barGeo, matWood);
            bar.position.set(0, barY, L.postZ + 0.014 * S);
            bar.rotation.z = (rand() - 0.5) * 0.025;
            animGroup.add(bar);
        }
        barGeo.dispose();

        const slatGeo = makeRoundedBox(0.036 * S, L.postH * 0.86, 0.028 * S, 0.008 * S, 1, 2.5);
        for (const sx of [-0.15 * S, 0.15 * S]) {
            const slat = makeMesh(`trellis_slat_${sx > 0 ? 'l' : 'r'}`, slatGeo, matWood);
            slat.position.set(sx, postBaseY + L.postH * 0.52, L.postZ - 0.018 * S);
            animGroup.add(slat);
        }
        slatGeo.dispose();

        const archPts = [];
        const archSteps = 12;
        for (let i = 0; i <= archSteps; i++) {
            const ang = Math.PI * (1 - i / archSteps);
            archPts.push([
                Math.cos(ang) * L.archR,
                postTopY - 0.025 * S + Math.sin(ang) * L.archR,
                L.postZ
            ]);
        }
        const archGeo = makeTaperedTube(archPts, 0.048 * S, lodSeg(18, 12), lodSeg(8, 6), { profile: 'round', capEnds: true });
        const archMesh = markNamedPart(makeMesh('trellis_top_arch', archGeo, matWood));
        animGroup.add(archMesh);

        // Asymmetric hanging brass firefly lantern suspended from top arch
        const lanX = -0.17 * S;
        const lanArchY = postTopY - 0.025 * S + Math.sqrt(Math.max(0.001, L.archR * L.archR - lanX * lanX));
        const lanTopY = lanArchY - 0.24 * S;
        makeStrutBetween(
            'lantern_chain',
            [lanX, lanArchY, L.postZ],
            [lanX, lanTopY + 0.04 * S, L.postZ],
            0.009 * S,
            matBrass,
            { parent: animGroup, embed: 0.018 * S }
        );
        const capGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.056 * S, 0.032 * S], [0.022 * S, 0.052 * S], [0, 0.055 * S]
        ], lodSeg(10, 8));
        const lanCap = markNamedPart(makeMesh('ivy_lantern_cap', capGeo, matBrass));
        lanCap.position.set(lanX, lanTopY, L.postZ);
        animGroup.add(lanCap);

        const lanCore = makeMesh(
            'ivy_lantern_core',
            makeSmoothBlob(0.044 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.02, scaleX: 0.92, scaleY: 1.22, scaleZ: 0.92, seed: 31 }),
            matGlow,
            false
        );
        lanCore.position.set(lanX, lanTopY - 0.046 * S, L.postZ);
        animGroup.add(lanCore);

        const lanFoot = makeMesh('ivy_lantern_base', makeRoundedBox(0.088 * S, 0.024 * S, 0.088 * S, 0.008 * S, 1, 2.5), matBrass);
        lanFoot.position.set(lanX, lanTopY - 0.095 * S, L.postZ);
        animGroup.add(lanFoot);
    } else {
        const pillarBaseY = L.plinthH - 0.03 * S;
        const pillar = markNamedPart(makeMesh(
            'ivy_stone_pillar',
            makeRoundedBox(L.pillarW, L.pillarH, L.pillarW, 0.048 * S, 2, 2.4, 0.88),
            matStone
        ));
        pillar.position.set(0, pillarBaseY + L.pillarH * 0.5, 0);
        animGroup.add(pillar);

        const pillarCap = markNamedPart(makeMesh(
            'ivy_pillar_cap',
            makeRoundedBox(L.pillarW + 0.09 * S, 0.11 * S, L.pillarW + 0.09 * S, 0.03 * S, 2, 2.45),
            matStone
        ));
        pillarCap.position.set(0, pillarBaseY + L.pillarH + 0.04 * S, 0);
        animGroup.add(pillarCap);

        // Asymmetric glowing dewdrop orb resting on pillar cap corner
        const orbBase = makeMesh('ivy_orb_cup', makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.008 * S, 1, 2.5), matBrass);
        orbBase.position.set(-0.08 * S, pillarBaseY + L.pillarH + 0.10 * S, 0.07 * S);
        const orbMesh = makeMesh(
            'ivy_dewdrop_orb',
            makeSmoothBlob(0.052 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.03, scaleX: 1, scaleY: 1.08, scaleZ: 1, seed: 33 }),
            matGlow,
            false
        );
        orbMesh.position.set(-0.08 * S, pillarBaseY + L.pillarH + 0.15 * S, 0.07 * S);
        animGroup.add(orbBase, orbMesh);
    }

    // 3. Sculpted Climbing Vine Stems (Main Trunk + Twining Tendrils + Asymmetric Cascade)
    const mainPts = [];
    const mainSamples = 20;
    const stemStartY = L.plinthH + 0.01 * S;
    if (L.hasTrellisSupport) {
        for (let i = 0; i <= mainSamples; i++) {
            const t = i / mainSamples;
            if (t <= 0.72) {
                const u = t / 0.72;
                const y = stemStartY + u * (postTopY - stemStartY + 0.02 * S);
                const waveX = -L.postX * 0.85 + Math.sin(u * Math.PI * 2.1) * (L.postX * 0.55) + u * (L.postX * 1.45);
                const weaveZ = L.postZ + Math.cos(u * Math.PI * 3.0) * 0.075 * S + 0.02 * S;
                mainPts.push([waveX, y, weaveZ]);
            } else {
                const u = (t - 0.72) / 0.28;
                const ang = u * Math.PI * 0.88;
                const rLoop = L.archR + 0.042 * S;
                mainPts.push([
                    Math.cos(ang) * rLoop,
                    postTopY - 0.02 * S + Math.sin(ang) * rLoop,
                    L.postZ + Math.sin(u * Math.PI * 2.5) * 0.06 * S + 0.025 * S
                ]);
            }
        }
    } else {
        const pillarBaseY = L.plinthH - 0.03 * S;
        for (let i = 0; i <= mainSamples; i++) {
            const t = i / mainSamples;
            const y = stemStartY + t * (L.pillarH - 0.02 * S);
            const taper = 1 - 0.12 * t;
            const halfW = L.pillarW * 0.5 * taper;
            const ang = t * Math.PI * 3.1 - 0.55;
            const rSurf = (halfW / Math.max(Math.abs(Math.cos(ang)), Math.abs(Math.sin(ang)), 0.72)) * 0.94 + L.rStemBase * (1 - t * 0.55);
            mainPts.push([Math.cos(ang) * rSurf, y, Math.sin(ang) * rSurf]);
        }
    }

    const mainRadii = mainPts.map((_, idx) => {
        const t = idx / (mainPts.length - 1);
        const rootFlare = idx === 0 ? 1.45 : (idx === 1 ? 1.15 : 1.0);
        return (L.rStemBase * (1 - t) + L.rStemTip * t) * rootFlare;
    });
    const mainStemMesh = markNamedPart(makeMesh(
        'ivy_main_stem',
        makeTaperedTube(mainPts, mainRadii, lodSeg(26, 18), lodSeg(7, 6), { profile: 'round', capEnds: true }),
        matBark
    ));
    animGroup.add(mainStemMesh);

    const tendrilList = [];
    // Tendril 1: Asymmetric draping cascade on +X side
    const cascadeStart = mainPts[Math.floor(mainPts.length * 0.78)];
    const cascadePts = [];
    for (let i = 0; i <= 10; i++) {
        const u = i / 10;
        const cx = cascadeStart[0] + Math.sin(u * Math.PI * 1.4) * 0.12 * S + u * 0.16 * S;
        const cy = cascadeStart[1] - u * (L.vineH * 0.44);
        const cz = cascadeStart[2] + Math.cos(u * Math.PI * 1.8) * 0.06 * S + 0.04 * S;
        cascadePts.push([cx, Math.max(L.plinthH + 0.16 * S, cy), cz]);
    }
    tendrilList.push({ name: 'ivy_tendril_cascade', pts: cascadePts });

    // Tendril 2: Back-3/4 wrapping runner for rich rear silhouette
    const backStart = mainPts[Math.floor(mainPts.length * 0.25)];
    const backPts = [];
    for (let i = 0; i <= 10; i++) {
        const u = i / 10;
        if (L.hasTrellisSupport) {
            const bx = backStart[0] * (1 - u) + (-L.postX * 0.78 + Math.sin(u * Math.PI * 2.0) * 0.24 * S) * u;
            const by = backStart[1] + u * (L.postH * 0.72);
            const bz = L.postZ - 0.055 * S - Math.sin(u * Math.PI) * 0.04 * S;
            backPts.push([bx, by, bz]);
        } else {
            const ang = Math.PI * 0.8 + u * Math.PI * 1.9;
            const y = backStart[1] + u * (L.pillarH * 0.68);
            const rBack = L.pillarW * 0.56;
            backPts.push([Math.cos(ang) * rBack, y, Math.sin(ang) * rBack]);
        }
    }
    tendrilList.push({ name: 'ivy_tendril_rear', pts: backPts });

    if (L.foliageDensity >= 2) {
        const midStart = mainPts[Math.floor(mainPts.length * 0.48)];
        const crossPts = [];
        for (let i = 0; i <= 9; i++) {
            const u = i / 9;
            const cx = midStart[0] - u * (L.hasTrellisSupport ? L.postX * 1.35 : 0.34 * S) + Math.sin(u * Math.PI * 2) * 0.06 * S;
            const cy = midStart[1] + u * (L.vineH * 0.28);
            const cz = midStart[2] + Math.sin(u * Math.PI) * 0.08 * S;
            crossPts.push([cx, Math.min(supportTopY - 0.04 * S, cy), cz]);
        }
        tendrilList.push({ name: 'ivy_tendril_cross', pts: crossPts });
    }

    if (L.foliageDensity >= 3) {
        const crownStart = mainPts[Math.floor(mainPts.length * 0.88)];
        const crownPts = [];
        for (let i = 0; i <= 8; i++) {
            const u = i / 8;
            const cx = crownStart[0] - u * 0.34 * S;
            const cy = crownStart[1] + Math.sin(u * Math.PI) * 0.14 * S - u * 0.18 * S;
            const cz = crownStart[2] - 0.04 * S + Math.cos(u * Math.PI * 1.5) * 0.06 * S;
            crownPts.push([cx, cy, cz]);
        }
        tendrilList.push({ name: 'ivy_tendril_crown', pts: crownPts });
    }

    for (const td of tendrilList) {
        const tRadii = td.pts.map((_, idx) => {
            const u = idx / (td.pts.length - 1);
            return L.rTendrilBase * (1 - u) + L.rTendrilTip * u;
        });
        const tMesh = makeMesh(
            td.name,
            makeTaperedTube(td.pts, tRadii, lodSeg(14, 10), lodSeg(6, 5), { profile: 'round', capEnds: true }),
            matBark
        );
        animGroup.add(tMesh);
    }

    // 4. Sculpted 3-Lobed Vinyl Ivy Leaves + Root & Crown Moss Puffs
    const ls = L.leafScale;
    const leafPts2D = [
        [0, 0],
        [ls * 0.42, ls * 0.12],
        [ls * 0.68, ls * 0.44],
        [ls * 0.40, ls * 0.56],
        [ls * 0.36, ls * 0.82],
        [0, ls * 1.12],
        [-ls * 0.36, ls * 0.82],
        [-ls * 0.40, ls * 0.56],
        [-ls * 0.68, ls * 0.44],
        [-ls * 0.42, ls * 0.12]
    ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts2D, 0.022 * S, 0.008 * S, {
        axis: 'z',
        cornerRadius: 0.012 * S,
        cornerSegments: 1,
        bevelSegments: 1,
        smoothBevel: true
    }));

    const allLeafAnchors = [];
    const mainLeafStep = L.foliageDensity === 1 ? 3 : (L.foliageDensity === 2 ? 2 : 1);
    for (let i = 2; i < mainPts.length - 1; i += mainLeafStep) {
        const p = mainPts[i];
        const prev = mainPts[Math.max(0, i - 1)];
        const dx = p[0] - prev[0];
        const dy = p[1] - prev[1];
        const dz = p[2] - prev[2];
        const sideSign = (i % 2 === 0) ? 1 : -1;
        allLeafAnchors.push({
            pos: p,
            dir: [dx, dy, dz],
            sideSign,
            isYoung: i >= mainPts.length - 4,
            scaleMul: 0.86 + (1 - i / mainPts.length) * 0.34
        });
    }

    for (let tIdx = 0; tIdx < tendrilList.length; tIdx++) {
        const pts = tendrilList[tIdx].pts;
        const step = L.foliageDensity === 3 ? 2 : 3;
        for (let i = 2; i < pts.length; i += step) {
            const p = pts[i];
            const prev = pts[i - 1];
            allLeafAnchors.push({
                pos: p,
                dir: [p[0] - prev[0], p[1] - prev[1], p[2] - prev[2]],
                sideSign: ((i + tIdx) % 2 === 0) ? 1 : -1,
                isYoung: i >= pts.length - 3,
                scaleMul: 0.72 + rand() * 0.28
            });
        }
    }

    for (let i = 0; i < allLeafAnchors.length; i++) {
        const a = allLeafAnchors[i];
        const mat = a.isYoung ? matLeafYoung : matLeafMain;
        const leaf = makeMesh(`ivy_leaf_${i + 1}`, leafGeo, mat);
        const outAngle = Math.atan2(a.pos[0], a.pos[2] - L.postZ) + a.sideSign * (0.45 + rand() * 0.35);
        leaf.position.set(a.pos[0], a.pos[1], a.pos[2]);
        leaf.rotation.set(
            0.42 + (rand() - 0.5) * 0.35,
            outAngle,
            a.sideSign * (0.28 + rand() * 0.25)
        );
        const sMul = a.scaleMul;
        leaf.scale.set(sMul, sMul, sMul);
        animGroup.add(leaf);
    }
    leafGeo.dispose();

    // Plump cloud-puff moss & foliage clumps at root collar and crown
    const puffGeo = makeSmoothBlob(0.145 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.14, scaleX: 1.25, scaleY: 0.76, scaleZ: 1.15, seed: 41 });
    const puffSpots = [
        [-0.24 * S, L.plinthH + 0.09 * S, 0.14 * S, 1.05, matLeafMain],
        [0.26 * S, L.plinthH + 0.08 * S, -0.10 * S, 0.92, matLeafMain],
        [mainPts[mainPts.length - 2][0], mainPts[mainPts.length - 2][1], mainPts[mainPts.length - 2][2], 0.88, matLeafYoung]
    ];
    if (L.foliageDensity >= 2) {
        puffSpots.push([cascadePts[4][0], cascadePts[4][1], cascadePts[4][2], 0.78, matLeafMain]);
    }
    for (let i = 0; i < puffSpots.length; i++) {
        const [px, py, pz, ps, pMat] = puffSpots[i];
        const puff = makeMesh(`ivy_moss_puff_${i + 1}`, puffGeo, pMat);
        puff.position.set(px, py, pz);
        puff.scale.set(ps, ps, ps);
        puff.rotation.y = rand() * Math.PI * 2;
        animGroup.add(puff);
    }
    puffGeo.dispose();

    // 5. Sculpted Ivy Blossoms & Glowing Stamen Cores
    const blossomGeo = makeLatheProfile([
        [0, 0],
        [0.016 * S, 0.008 * S],
        [0.032 * S, 0.038 * S],
        [0.062 * S, 0.072 * S],
        [0.048 * S, 0.078 * S],
        [0.014 * S, 0.042 * S],
        [0, 0.034 * S]
    ], lodSeg(10, 8));
    const stamenGeo = makeSmoothBlob(0.020 * S, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.04, scaleX: 1, scaleY: 1, scaleZ: 1, seed: 51 });

    const blossomAnchors = [
        mainPts[Math.floor(mainPts.length * 0.42)],
        mainPts[Math.floor(mainPts.length * 0.68)],
        cascadePts[3]
    ];
    if (L.foliageDensity >= 2) {
        blossomAnchors.push(mainPts[Math.floor(mainPts.length * 0.84)], backPts[6]);
    }
    if (L.foliageDensity >= 3) {
        blossomAnchors.push(cascadePts[7], mainPts[Math.floor(mainPts.length * 0.28)]);
    }

    for (let i = 0; i < blossomAnchors.length; i++) {
        const bp = blossomAnchors[i];
        const outYaw = Math.atan2(bp[0], bp[2] - L.postZ);
        const bell = makeMesh(`ivy_blossom_${i + 1}`, blossomGeo, matBlossom);
        bell.position.set(bp[0], bp[1], bp[2]);
        bell.rotation.set(0.85 + (rand() - 0.5) * 0.25, outYaw + (rand() - 0.5) * 0.4, 0);
        animGroup.add(bell);

        const stamen = makeMesh(`ivy_blossom_core_${i + 1}`, stamenGeo, matGlow, false);
        const fwd = new THREE.Vector3(0, 0.056 * S, 0).applyEuler(bell.rotation);
        stamen.position.set(bp[0] + fwd.x, bp[1] + fwd.y, bp[2] + fwd.z);
        animGroup.add(stamen);
    }
    blossomGeo.dispose();
    stamenGeo.dispose();

    // 6. Standard Sockets & Analytical Colliders
    addSocket('tile_center', animGroup, [0, L.plinthH, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', animGroup, [0, supportTopY + 0.04 * S, L.hasTrellisSupport ? L.postZ : 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.plinthH * 0.5, L.plinthD * 0.5 + 0.01 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(plinth, { name: 'col_ivy_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_ivy_vine_body', type: 'box', parentNode: animGroup, layer: 'foliage' });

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