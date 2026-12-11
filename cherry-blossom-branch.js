// Asset: cherry_blossom_branch | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi sakura bough on a mossy diorama stone plinth with 5-petal blossoms, buds, spring leaves & optional lantern charm.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'cherry_blossom_branch',
    name: 'Cherry Blossom Branch',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['botanical_hero', 'night_glow_accents', 'equippable_sockets'],
    sceneTags: ['nature', 'sakura', 'cherry_blossom', 'branch', 'spring', 'foliage', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sakura_pink', options: ['sakura_pink', 'yoshino_white', 'yaezakura_rose'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        branchSpan: { type: 'number', group: 'proportion', default: 1.05, min: 0.80, max: 1.30, step: 0.10 },
        blossomDensity: { type: 'select', group: 'structure', default: 'lush', options: ['buds', 'lush', 'full_bloom'] },
        hasLanternCharm: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sakura Spring Bough',
            values: { colorway: 'sakura_pink', accentColor: '', branchSpan: 1.05, blossomDensity: 'lush', hasLanternCharm: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Early Budding Twig',
            values: { colorway: 'yoshino_white', accentColor: '', branchSpan: 0.80, blossomDensity: 'buds', hasLanternCharm: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Yaezakura Arch',
            values: { colorway: 'yaezakura_rose', accentColor: '', branchSpan: 1.30, blossomDensity: 'full_bloom', hasLanternCharm: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Lantern Lit Night Sakura',
            values: { colorway: 'sakura_pink', accentColor: '#FFB347', branchSpan: 1.15, blossomDensity: 'lush', hasLanternCharm: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wide Yoshino Canopy',
            values: { colorway: 'yoshino_white', accentColor: '#FF7EA8', branchSpan: 1.20, blossomDensity: 'full_bloom', hasLanternCharm: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['stone_garden_lantern', 'mossy_stepping_stones', 'sakura_tree_hero', 'wooden_garden_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sakura_pink', 'yoshino_white', 'yaezakura_rose'], 'sakura_pink');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const branchSpan = clamp(options.branchSpan, 0.80, 1.30, 1.05);
    const blossomDensity = pick(options.blossomDensity, ['buds', 'lush', 'full_bloom'], 'lush');
    const hasLanternCharm = options.hasLanternCharm !== undefined ? Boolean(options.hasLanternCharm) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, branchSpan, blossomDensity, hasLanternCharm, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sakura_pink: {
            petalSoft: '#FFD1E3', petalDeep: '#F28AB2', bud: '#E05A8D',
            bark: '#5B3F33', barkDark: '#3E2921', leaf: '#5DAA52',
            moss: '#569A48', stone: '#7C838C', brass: '#D4A24C',
            glow: '#FFAE42', tagBg: '#F6E8D0'
        },
        yoshino_white: {
            petalSoft: '#FFF5F9', petalDeep: '#FAD2E1', bud: '#E88AA8',
            bark: '#62463A', barkDark: '#432E25', leaf: '#62B256',
            moss: '#5E9F4D', stone: '#868D96', brass: '#D9AE5B',
            glow: '#FFC25C', tagBg: '#F8EFE0'
        },
        yaezakura_rose: {
            petalSoft: '#FFBDD6', petalDeep: '#E36696', bud: '#C93B72',
            bark: '#4F342A', barkDark: '#35211A', leaf: '#4E9848',
            moss: '#4D8E42', stone: '#727982', brass: '#CF9940',
            glow: '#FF9E3B', tagBg: '#F2E0C4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sakura_pink;
    const glowHex = resolveHex(accentColor, pal.glow);

    const span = branchSpan * S;
    const L = strictLayout({
        S,
        span,
        rPlinthX: 0.34 * S,
        rPlinthZ: 0.27 * S,
        plinthH: 0.13 * S,
        rootX: -0.24 * span,
        rootY: 0.11 * S,
        rootZ: -0.02 * S,
        rBranchBase: 0.062 * S,
        rBranchMid: 0.040 * S,
        rBranchTip: 0.014 * S,
        archH: 0.72 * S,
        rFlower: 0.072 * S,
        rBud: 0.024 * S,
        rLantern: 0.056 * S,
        lanternH: 0.13 * S
    });

    const matStone = makeMat('mat_sakura_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_sakura_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.85, metalness: 0.02, aoBottom: 0.56
    });
    const matBark = makeMat('mat_sakura_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark', aoBottom: 0.58
    });
    const matBarkDark = makeMat('mat_sakura_bark_dark', 'secondary_trim', {
        color: pal.barkDark, roughness: 0.80, metalness: 0.03, microKind: 'bark'
    });
    const matLeaf = makeMat('mat_sakura_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.56, metalness: 0.03
    });
    const matPetalSoft = makeMat('mat_sakura_petal_soft', 'primary_surface', {
        color: pal.petalSoft, roughness: 0.46, metalness: 0.02, aoMode: 'warm', aoBottom: 0.78
    });
    const matPetalDeep = makeMat('mat_sakura_petal_deep', 'cloth_accent', {
        color: pal.petalDeep, roughness: 0.42, metalness: 0.03, aoMode: 'warm', aoBottom: 0.74
    });
    const matBud = makeMat('mat_sakura_bud', 'cloth_accent', {
        color: pal.bud, roughness: 0.40, metalness: 0.03
    });
    const matBrass = makeMat('mat_sakura_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWoodTag = makeMat('mat_sakura_tag_wood', 'wood_natural', {
        color: pal.tagBg, roughness: 0.68, metalness: 0.02
    });
    const matStamenGlow = makeMat('mat_sakura_stamen_glow', 'emissive_core', {
        color: glowHex, roughness: 0.22, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matLanternGlow = makeMat('mat_sakura_lantern_glow', 'emissive_core', {
        color: '#FFF2DC', roughness: 0.34, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matDew = makeMat('mat_sakura_dew', 'glass_clear', {
        color: '#DDF6FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.74, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sakura_pink;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sakura_petal_soft) matByName.mat_sakura_petal_soft.color.set(p.petalSoft);
        if (matByName.mat_sakura_petal_deep) matByName.mat_sakura_petal_deep.color.set(p.petalDeep);
        if (matByName.mat_sakura_bud) matByName.mat_sakura_bud.color.set(p.bud);
        if (matByName.mat_sakura_bark) matByName.mat_sakura_bark.color.set(p.bark);
        if (matByName.mat_sakura_bark_dark) matByName.mat_sakura_bark_dark.color.set(p.barkDark);
        if (matByName.mat_sakura_leaf) matByName.mat_sakura_leaf.color.set(p.leaf);
        if (matByName.mat_sakura_moss) matByName.mat_sakura_moss.color.set(p.moss);
        if (matByName.mat_sakura_stone) matByName.mat_sakura_stone.color.set(p.stone);
        if (matByName.mat_sakura_brass) matByName.mat_sakura_brass.color.set(p.brass);
        if (matByName.mat_sakura_stamen_glow) {
            matByName.mat_sakura_stamen_glow.color.set(g);
            setDayEmissive(matByName.mat_sakura_stamen_glow, g, 0.18);
            setNightEmissive(matByName.mat_sakura_stamen_glow, g, 1.35);
        }
        if (matByName.mat_sakura_lantern_glow) {
            setDayEmissive(matByName.mat_sakura_lantern_glow, g, 0.16);
            setNightEmissive(matByName.mat_sakura_lantern_glow, g, 1.55);
        }
    });

    // ---- 1. Grounded Mossy Diorama Stone Plinth ----
    const plinthGroup = makeGroup('plinth_group');
    animGroup.add(plinthGroup);

    const plinthStone = markNamedPart(makeMesh(
        'sakura_plinth_stone',
        makeSmoothBlob(L.rPlinthX, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.2, scaleX: 1.08, scaleY: 0.34, scaleZ: 0.84, seed: 11 }),
        matStone
    ));
    plinthStone.position.set(L.rootX * 0.55, L.plinthH * 0.62, 0);
    plinthGroup.add(plinthStone);

    const plinthMoss = markNamedPart(makeMesh(
        'sakura_plinth_moss',
        makeSmoothBlob(L.rPlinthX * 0.78, { wSeg: 12, hSeg: 8, amp: 0.11, freq: 2.8, scaleX: 1.05, scaleY: 0.32, scaleZ: 0.82, seed: 23 }),
        matMoss
    ));
    plinthMoss.position.set(L.rootX * 0.62, L.plinthH * 0.96, 0.01 * S);
    plinthGroup.add(plinthMoss);

    const pebbleSpecs = [
        [L.rootX * 0.55 + 0.19 * S, L.plinthH * 0.86, 0.09 * S, 0.055 * S, 0.62, 31],
        [L.rootX * 0.55 - 0.16 * S, L.plinthH * 0.84, -0.08 * S, 0.048 * S, 0.58, 47]
    ];
    for (const [pi, [px, py, pz, pr, psy, pseed]] of pebbleSpecs.entries()) {
        const peb = makeMesh(
            `sakura_pebble_${pi + 1}`,
            makeSmoothBlob(pr, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.25, scaleY: psy, scaleZ: 0.95, seed: pseed }),
            matStone
        );
        peb.position.set(px, py, pz);
        plinthGroup.add(peb);
    }

    const rootCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rBranchBase * 1.52, 0.005 * S],
        [L.rBranchBase * 1.38, 0.045 * S],
        [L.rBranchBase * 1.12, 0.11 * S],
        [L.rBranchBase * 0.96, 0.16 * S],
        [0, 0.165 * S]
    ], 12);
    const rootCollar = markNamedPart(makeMesh('sakura_root_collar', rootCollarGeo, matBarkDark));
    rootCollar.position.set(L.rootX, L.rootY - 0.03 * S, L.rootZ);
    rootCollar.rotation.set(0.08, 0, -0.34);
    animGroup.add(rootCollar);

    // ---- 2. Sculpted Sweeping Main Cherry Bough & Secondary Sub-Branches ----
    const mainPts = [
        [L.rootX, L.rootY, L.rootZ],
        [L.rootX + 0.11 * L.span, L.rootY + 0.24 * L.archH, L.rootZ + 0.03 * S],
        [L.rootX + 0.28 * L.span, L.rootY + 0.54 * L.archH, L.rootZ + 0.05 * S],
        [L.rootX + 0.48 * L.span, L.rootY + 0.78 * L.archH, L.rootZ + 0.02 * S],
        [L.rootX + 0.70 * L.span, L.rootY + 0.91 * L.archH, L.rootZ - 0.02 * S],
        [L.rootX + 0.88 * L.span, L.rootY + 0.94 * L.archH, L.rootZ + 0.03 * S],
        [L.rootX + 1.02 * L.span, L.rootY + 0.86 * L.archH, L.rootZ + 0.06 * S]
    ];
    const mainRadii = [
        L.rBranchBase,
        L.rBranchBase * 0.86,
        L.rBranchBase * 0.72,
        L.rBranchMid,
        L.rBranchMid * 0.78,
        L.rBranchTip * 1.55,
        L.rBranchTip
    ];

    const mainBough = markNamedPart(makeMesh(
        'sakura_main_bough',
        makeTaperedTube(mainPts, mainRadii, 20, 9),
        matBark
    ));
    animGroup.add(mainBough);

    const knotSpecs = [
        [mainPts[1][0] - 0.015 * S, mainPts[1][1] + 0.01 * S, mainPts[1][2] - 0.028 * S, 0.032 * S, 51],
        [mainPts[3][0] + 0.01 * S, mainPts[3][1] - 0.012 * S, mainPts[3][2] + 0.024 * S, 0.026 * S, 63],
        [mainPts[4][0] - 0.01 * S, mainPts[4][1] + 0.014 * S, mainPts[4][2] - 0.018 * S, 0.022 * S, 77]
    ];
    for (const [ki, [kx, ky, kz, kr, kseed]] of knotSpecs.entries()) {
        const knot = makeMesh(
            `sakura_bark_knot_${ki + 1}`,
            makeSmoothBlob(kr, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: 0.85, scaleZ: 0.9, seed: kseed }),
            matBarkDark
        );
        knot.position.set(kx, ky, kz);
        animGroup.add(knot);
    }

    // Secondary sub-branches rooted cleanly inside mainPts
    const subBranchDefs = [
        {
            name: 'sakura_sub_branch_upper',
            pts: [
                mainPts[2],
                [mainPts[2][0] + 0.05 * L.span, mainPts[2][1] + 0.16 * L.archH, mainPts[2][2] - 0.07 * S],
                [mainPts[2][0] + 0.14 * L.span, mainPts[2][1] + 0.30 * L.archH, mainPts[2][2] - 0.13 * S],
                [mainPts[2][0] + 0.24 * L.span, mainPts[2][1] + 0.36 * L.archH, mainPts[2][2] - 0.15 * S]
            ],
            radii: [L.rBranchMid * 0.78, L.rBranchMid * 0.56, L.rBranchTip * 1.25, L.rBranchTip * 0.75]
        },
        {
            name: 'sakura_sub_branch_front',
            pts: [
                mainPts[3],
                [mainPts[3][0] + 0.07 * L.span, mainPts[3][1] + 0.09 * L.archH, mainPts[3][2] + 0.11 * S],
                [mainPts[3][0] + 0.16 * L.span, mainPts[3][1] + 0.13 * L.archH, mainPts[3][2] + 0.21 * S],
                [mainPts[3][0] + 0.25 * L.span, mainPts[3][1] + 0.09 * L.archH, mainPts[3][2] + 0.26 * S]
            ],
            radii: [L.rBranchMid * 0.72, L.rBranchMid * 0.52, L.rBranchTip * 1.15, L.rBranchTip * 0.72]
        },
        {
            name: 'sakura_sub_branch_back',
            pts: [
                mainPts[4],
                [mainPts[4][0] + 0.06 * L.span, mainPts[4][1] + 0.11 * L.archH, mainPts[4][2] - 0.10 * S],
                [mainPts[4][0] + 0.15 * L.span, mainPts[4][1] + 0.17 * L.archH, mainPts[4][2] - 0.18 * S]
            ],
            radii: [L.rBranchMid * 0.62, L.rBranchTip * 1.35, L.rBranchTip * 0.75]
        },
        {
            name: 'sakura_sub_branch_low_left',
            pts: [
                mainPts[1],
                [mainPts[1][0] - 0.10 * L.span, mainPts[1][1] + 0.12 * L.archH, mainPts[1][2] + 0.08 * S],
                [mainPts[1][0] - 0.18 * L.span, mainPts[1][1] + 0.19 * L.archH, mainPts[1][2] + 0.13 * S]
            ],
            radii: [L.rBranchMid * 0.68, L.rBranchTip * 1.35, L.rBranchTip * 0.78]
        }
    ];

    for (const sb of subBranchDefs) {
        const mesh = markNamedPart(makeMesh(sb.name, makeTaperedTube(sb.pts, sb.radii, 12, 7), matBark));
        animGroup.add(mesh);
    }

    const extraTwigs = [
        {
            name: 'sakura_twig_crown',
            pts: [
                subBranchDefs[0].pts[2],
                [subBranchDefs[0].pts[2][0] - 0.04 * L.span, subBranchDefs[0].pts[2][1] + 0.11 * L.archH, subBranchDefs[0].pts[2][2] + 0.05 * S],
                [subBranchDefs[0].pts[2][0] - 0.02 * L.span, subBranchDefs[0].pts[2][1] + 0.18 * L.archH, subBranchDefs[0].pts[2][2] + 0.09 * S]
            ],
            radii: [L.rBranchTip * 1.15, L.rBranchTip * 0.85, L.rBranchTip * 0.58]
        },
        {
            name: 'sakura_twig_tip_fork',
            pts: [
                mainPts[5],
                [mainPts[5][0] + 0.09 * L.span, mainPts[5][1] + 0.09 * L.archH, mainPts[5][2] - 0.07 * S],
                [mainPts[5][0] + 0.16 * L.span, mainPts[5][1] + 0.11 * L.archH, mainPts[5][2] - 0.11 * S]
            ],
            radii: [L.rBranchTip * 1.10, L.rBranchTip * 0.80, L.rBranchTip * 0.56]
        }
    ];
    if (blossomDensity !== 'buds') {
        for (const tw of extraTwigs) {
            animGroup.add(makeMesh(tw.name, makeTaperedTube(tw.pts, tw.radii, 8, 6), matBark));
        }
    }

    // ---- 3. Plump Vinyl-Chibi Sakura Cloud-Puff Canopy Accents ----
    const puffSpecs = [
        [subBranchDefs[0].pts[3], 0.125 * S, 1.25, 0.78, 1.05, true, 101],
        [mainPts[4], 0.115 * S, 1.20, 0.74, 1.00, false, 107],
        [subBranchDefs[1].pts[2], 0.110 * S, 1.18, 0.75, 1.02, true, 113],
        [subBranchDefs[2].pts[2], 0.118 * S, 1.22, 0.76, 1.06, false, 127],
        [mainPts[6], 0.102 * S, 1.16, 0.74, 0.98, true, 131],
        [subBranchDefs[3].pts[2], 0.098 * S, 1.14, 0.76, 0.96, false, 139],
        [extraTwigs[0].pts[2], 0.105 * S, 1.18, 0.78, 1.00, true, 149]
    ];
    const puffCount = blossomDensity === 'buds' ? 3 : (blossomDensity === 'lush' ? 5 : 7);
    for (let i = 0; i < puffCount; i++) {
        const [pos, rad, sx, sy, sz, useSoft, pseed] = puffSpecs[i];
        const puff = makeMesh(
            `sakura_blossom_puff_${i + 1}`,
            makeSmoothBlob(rad, { wSeg: 10, hSeg: 8, amp: 0.15, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: pseed }),
            useSoft ? matPetalSoft : matPetalDeep
        );
        puff.position.set(pos[0], pos[1] + 0.025 * S, pos[2]);
        puff.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
        animGroup.add(puff);
    }

    // ---- 4. Sculpted 5-Petal Hero Cherry Blossoms, Calyces & Buds ----
    const rF = L.rFlower;
    const petalPts = [
        [0, 0],
        [rF * 0.26, rF * 0.22],
        [rF * 0.44, rF * 0.58],
        [rF * 0.38, rF * 0.94],
        [rF * 0.14, rF * 1.02],
        [0, rF * 0.84],
        [-rF * 0.14, rF * 1.02],
        [-rF * 0.38, rF * 0.94],
        [-rF * 0.44, rF * 0.58],
        [-rF * 0.26, rF * 0.22]
    ];
    const petalGeo = makeBeveledExtrude(petalPts, 0.011 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 });
    const calyxGeo = makeLatheProfile([
        [0, -0.018 * S],
        [0.016 * S, -0.015 * S],
        [0.024 * S, 0.002 * S],
        [0.014 * S, 0.008 * S],
        [0, 0.008 * S]
    ], 8);
    const stamenGeo = makeLatheProfile([
        [0, 0],
        [0.020 * S, 0.004 * S],
        [0.024 * S, 0.015 * S],
        [0.015 * S, 0.024 * S],
        [0, 0.026 * S]
    ], 8);
    const budGeo = makeLatheProfile([
        [0, 0],
        [L.rBud * 0.68, L.rBud * 0.32],
        [L.rBud, L.rBud * 0.95],
        [L.rBud * 0.72, L.rBud * 1.75],
        [L.rBud * 0.22, L.rBud * 2.25],
        [0, L.rBud * 2.40]
    ], 10);

    const buildHeroBlossom = (idx, anchorPos, offsetVec, rotEuler, scaleMul, useDeep) => {
        const bGroup = makeGroup(`sakura_flower_${idx}`);
        const fPos = [anchorPos[0] + offsetVec[0], anchorPos[1] + offsetVec[1], anchorPos[2] + offsetVec[2]];
        makeStrutBetween(`sakura_pedicel_${idx}`, anchorPos, fPos, [0.006 * S, 0.0045 * S], matLeaf, { parent: animGroup, embed: 0.012 * S });

        bGroup.position.set(fPos[0], fPos[1], fPos[2]);
        bGroup.rotation.set(rotEuler[0], rotEuler[1], rotEuler[2]);
        const pMat = useDeep ? matPetalDeep : matPetalSoft;

        for (let p = 0; p < 5; p++) {
            const ang = (p / 5) * Math.PI * 2;
            const pWrap = makeGroup(`sakura_flower_${idx}_pwrap_${p}`);
            pWrap.rotation.y = ang;
            const pm = makeMesh(`sakura_flower_${idx}_petal_${p}`, petalGeo, pMat);
            pm.rotation.x = -Math.PI * 0.5 + 0.32;
            pm.scale.set(scaleMul, scaleMul, scaleMul);
            pWrap.add(pm);
            bGroup.add(pWrap);
        }

        const calyx = makeMesh(`sakura_flower_${idx}_calyx`, calyxGeo, matLeaf);
        calyx.scale.set(scaleMul, scaleMul, scaleMul);
        bGroup.add(calyx);

        const stamen = makeMesh(`sakura_flower_${idx}_stamen`, stamenGeo, matStamenGlow, false);
        stamen.position.set(0, 0.006 * S * scaleMul, 0);
        stamen.scale.set(scaleMul, scaleMul, scaleMul);
        bGroup.add(stamen);

        animGroup.add(bGroup);
    };

    const flowerDefs = [
        [subBranchDefs[1].pts[3], [0.02 * S, 0.04 * S, 0.03 * S], [0.48, 0.25, -0.15], 1.15, false],
        [mainPts[3], [-0.01 * S, 0.05 * S, 0.05 * S], [0.62, -0.20, 0.12], 1.10, true],
        [mainPts[5], [0.01 * S, 0.05 * S, 0.04 * S], [0.45, 0.35, -0.22], 1.05, false],
        [subBranchDefs[0].pts[3], [0.02 * S, 0.06 * S, 0.02 * S], [0.25, 0.10, -0.18], 1.08, false],
        [subBranchDefs[2].pts[2], [0.01 * S, 0.05 * S, -0.04 * S], [-0.52, 0.40, 0.15], 1.02, true],
        [subBranchDefs[3].pts[2], [-0.02 * S, 0.05 * S, 0.04 * S], [0.55, -0.45, 0.28], 0.96, false],
        [mainPts[6], [0.03 * S, 0.03 * S, 0.03 * S], [0.58, 0.60, -0.35], 0.94, true],
        [extraTwigs[0].pts[2], [0.0, 0.05 * S, 0.03 * S], [0.30, -0.15, 0.10], 1.04, false],
        [extraTwigs[1].pts[2], [0.02 * S, 0.05 * S, -0.03 * S], [-0.38, 0.25, -0.20], 0.98, false],
        [subBranchDefs[1].pts[1], [-0.01 * S, 0.05 * S, 0.04 * S], [0.72, 0.12, 0.08], 0.92, true]
    ];
    const flowerCount = blossomDensity === 'buds' ? 4 : (blossomDensity === 'lush' ? 7 : 10);
    for (let i = 0; i < flowerCount; i++) {
        const [anc, off, rot, sc, deep] = flowerDefs[i];
        buildHeroBlossom(i + 1, anc, off, rot, sc, deep);
    }

    const budDefs = [
        [mainPts[2], [-0.02 * S, 0.04 * S, 0.04 * S], [0.4, 0.2, 0.3]],
        [subBranchDefs[0].pts[1], [0.02 * S, 0.04 * S, -0.03 * S], [-0.3, 0.5, -0.25]],
        [subBranchDefs[1].pts[2], [0.03 * S, 0.03 * S, 0.04 * S], [0.5, -0.2, -0.4]],
        [subBranchDefs[2].pts[1], [0.01 * S, 0.04 * S, -0.04 * S], [-0.45, 0.1, -0.2]],
        [subBranchDefs[3].pts[1], [-0.03 * S, 0.04 * S, 0.03 * S], [0.35, -0.4, 0.45]],
        [mainPts[6], [0.04 * S, -0.01 * S, 0.02 * S], [0.6, 0.3, -0.85]]
    ];
    for (const [bi, [anc, off, rot]] of budDefs.entries()) {
        const bPos = [anc[0] + off[0], anc[1] + off[1], anc[2] + off[2]];
        makeStrutBetween(`sakura_bud_stem_${bi + 1}`, anc, bPos, [0.005 * S, 0.004 * S], matLeaf, { parent: animGroup, embed: 0.010 * S });
        const bud = makeMesh(`sakura_bud_${bi + 1}`, budGeo, matBud);
        bud.position.set(bPos[0], bPos[1], bPos[2]);
        bud.rotation.set(rot[0], rot[1], rot[2]);
        animGroup.add(bud);
    }

    // ---- 5. Fresh Spring Leaves & Fallen Plinth Petals ----
    const leafLen = 0.095 * S;
    const leafPts = [
        [0, 0],
        [leafLen * 0.24, leafLen * 0.28],
        [leafLen * 0.28, leafLen * 0.62],
        [leafLen * 0.12, leafLen * 0.88],
        [0, leafLen],
        [-leafLen * 0.12, leafLen * 0.88],
        [-leafLen * 0.28, leafLen * 0.62],
        [-leafLen * 0.24, leafLen * 0.28]
    ];
    const leafGeo = makeBeveledExtrude(leafPts, 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
    const leafDefs = [
        [mainPts[2], [-0.01 * S, 0.02 * S, -0.02 * S], [-0.95, 0.4, 0.45]],
        [mainPts[4], [0.01 * S, 0.02 * S, 0.02 * S], [0.85, -0.5, -0.35]],
        [subBranchDefs[0].pts[2], [0.0, 0.02 * S, -0.02 * S], [-0.80, 0.9, -0.25]],
        [subBranchDefs[1].pts[3], [0.01 * S, 0.01 * S, 0.02 * S], [1.05, 0.2, -0.55]],
        [subBranchDefs[2].pts[2], [0.01 * S, 0.01 * S, -0.02 * S], [-1.05, -0.3, -0.45]],
        [subBranchDefs[3].pts[2], [-0.01 * S, 0.01 * S, 0.02 * S], [0.95, -0.8, 0.55]],
        [mainPts[5], [0.01 * S, 0.01 * S, -0.02 * S], [-0.90, 0.2, -0.60]],
        [mainPts[1], [0.02 * S, 0.02 * S, 0.02 * S], [0.85, 0.6, -0.30]]
    ];
    for (const [li, [anc, off, rot]] of leafDefs.entries()) {
        const lf = makeMesh(`sakura_leaf_${li + 1}`, leafGeo, matLeaf);
        lf.position.set(anc[0] + off[0], anc[1] + off[1], anc[2] + off[2]);
        lf.rotation.set(rot[0], rot[1], rot[2]);
        animGroup.add(lf);
    }

    // Fallen sakura petals seated cleanly on top of the mossy plinth
    const fallenSpecs = [
        [L.rootX * 0.55 + 0.08 * S, L.plinthH * 1.14, 0.09 * S, 0.4],
        [L.rootX * 0.55 - 0.11 * S, L.plinthH * 1.12, 0.07 * S, 1.9],
        [L.rootX * 0.55 + 0.03 * S, L.plinthH * 1.13, -0.08 * S, 3.2]
    ];
    for (const [fi, [fx, fy, fz, fry]] of fallenSpecs.entries()) {
        const fp = makeMesh(`sakura_fallen_petal_${fi + 1}`, petalGeo, fi % 2 === 0 ? matPetalSoft : matPetalDeep);
        fp.position.set(fx, fy, fz);
        fp.rotation.set(-Math.PI * 0.5, fry, 0);
        fp.scale.set(0.68, 0.68, 0.68);
        plinthGroup.add(fp);
    }

    // Subtle morning dewdrop accents
    const dewGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.25 });
    for (const [di, dPos] of [
        [mainPts[3][0] + 0.02 * S, mainPts[3][1] - 0.028 * S, mainPts[3][2] + 0.01 * S],
        [subBranchDefs[1].pts[2][0], subBranchDefs[1].pts[2][1] - 0.022 * S, subBranchDefs[1].pts[2][2]]
    ].entries()) {
        const dew = makeMesh(`sakura_dewdrop_${di + 1}`, dewGeo, matDew, false);
        dew.position.set(dPos[0], dPos[1], dPos[2]);
        animGroup.add(dew);
    }

    petalGeo.dispose();
    calyxGeo.dispose();
    stamenGeo.dispose();
    budGeo.dispose();
    leafGeo.dispose();
    dewGeo.dispose();

    // ---- 6. Hero Asymmetric Accent: Hanging Sakura Paper Lantern & Ema Wind-Charm ----
    if (hasLanternCharm) {
        const charmAnchor = [mainPts[4][0] - 0.02 * S, mainPts[4][1] - 0.015 * S, mainPts[4][2] + 0.01 * S];
        const lanternTopY = charmAnchor[1] - 0.14 * S;
        const lanternMidY = lanternTopY - L.lanternH * 0.5;
        const lanternBotY = lanternTopY - L.lanternH;

        makeStrutBetween(
            'sakura_lantern_cord_top',
            charmAnchor,
            [charmAnchor[0], lanternTopY + 0.01 * S, charmAnchor[2]],
            0.005 * S,
            matBrass,
            { parent: animGroup, embed: 0.014 * S }
        );

        const capGeo = makeLatheProfile([
            [0, 0],
            [L.rLantern * 0.68, 0.002 * S],
            [L.rLantern * 0.72, 0.018 * S],
            [L.rLantern * 0.42, 0.026 * S],
            [0, 0.028 * S]
        ], 12);
        const capTop = markNamedPart(makeMesh('sakura_lantern_cap_top', capGeo, matBrass));
        capTop.position.set(charmAnchor[0], lanternTopY - 0.006 * S, charmAnchor[2]);
        animGroup.add(capTop);

        const capBot = makeMesh('sakura_lantern_cap_bot', capGeo, matBrass);
        capBot.position.set(charmAnchor[0], lanternBotY + 0.006 * S, charmAnchor[2]);
        capBot.rotation.x = Math.PI;
        animGroup.add(capBot);
        capGeo.dispose();

        const drumGeo = makeLatheProfile([
            [0, -L.lanternH * 0.5],
            [L.rLantern * 0.64, -L.lanternH * 0.46],
            [L.rLantern * 0.96, -L.lanternH * 0.24],
            [L.rLantern * 1.04, 0],
            [L.rLantern * 0.96, L.lanternH * 0.24],
            [L.rLantern * 0.64, L.lanternH * 0.46],
            [0, L.lanternH * 0.5]
        ], 14);
        const lanternDrum = markNamedPart(makeMesh('sakura_lantern_drum', drumGeo, matLanternGlow));
        lanternDrum.position.set(charmAnchor[0], lanternMidY, charmAnchor[2]);
        animGroup.add(lanternDrum);
        drumGeo.dispose();

        const tagTopY = lanternBotY - 0.05 * S;
        const tagH = 0.095 * S;
        const tagW = 0.068 * S;
        makeStrutBetween(
            'sakura_lantern_cord_bot',
            [charmAnchor[0], lanternBotY - 0.01 * S, charmAnchor[2]],
            [charmAnchor[0], tagTopY + 0.005 * S, charmAnchor[2]],
            0.004 * S,
            matBrass,
            { parent: animGroup, embed: 0.012 * S }
        );

        const charmTag = markNamedPart(makeMesh(
            'sakura_charm_tag',
            bakeConvexEdgeHighlight(makeRoundedBox(tagW, tagH, 0.014 * S, 0.004 * S, 2, 2.4)),
            matWoodTag
        ));
        charmTag.position.set(charmAnchor[0], tagTopY - tagH * 0.5, charmAnchor[2]);
        animGroup.add(charmTag);

        const motifMat = makeCanvasDecal('mat_sakura_charm_motif', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
                bgColor: pal.tagBg, primaryColor: pal.bud, accentColor: pal.brass
            });
        }, { width: 256, height: 256, roughness: 0.42, metalness: 0.10 });
        mountSurfaceDecal('sakura_charm_decal_front', charmTag, motifMat, [tagW * 0.78, tagW * 0.78], {
            face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
        });
        mountSurfaceDecal('sakura_charm_decal_back', charmTag, motifMat, [tagW * 0.78, tagW * 0.78], {
            face: '-z', surfaceOffset: 0.004 * S, parent: animGroup
        });
    }

    // ---- 7. Standard Sockets & Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinthZ + 0.06 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('familiar_perch', animGroup, [mainPts[3][0], mainPts[3][1] + L.rBranchMid + 0.01 * S, mainPts[3][2]], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [mainPts[4][0], mainPts[4][1] + 0.14 * S, mainPts[4][2]], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinthGroup, { name: 'col_sakura_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_sakura_branch_canopy', type: 'box', parentNode: animGroup, layer: 'foliage' });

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