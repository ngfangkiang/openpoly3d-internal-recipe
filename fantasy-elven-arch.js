// Asset: fantasy_elven_arch | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Sculpted pointed-ogee elven garden archway with fluted marble pillars, golden filigree tracery,
// bioluminescent crown crystal, asymmetric silver-bark sapling & waystone shrine, and toggleable hanging lanterns/vines.

export const meta = {
    id: 'fantasy_elven_arch',
    name: 'Fantasy Elven Arch',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['architectural_archway', 'night_glow_runes', 'equippable_sockets'],
    sceneTags: ['arch', 'archway', 'gate', 'elven', 'fantasy', 'nature', 'crystal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moonlit_ivory', options: ['moonlit_ivory', 'autumn_gold', 'starlight_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 3.8, step: 0.3 },
        archHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        hasLanternsAndVines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moonlit Ivory Arch', values: { colorway: 'moonlit_ivory', accentColor: '', archSpan: 3.2, archHeight: 4.4, hasLanternsAndVines: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Garden Path Arch', values: { colorway: 'moonlit_ivory', accentColor: '', archSpan: 2.6, archHeight: 3.8, hasLanternsAndVines: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Autumn Gate', values: { colorway: 'autumn_gold', accentColor: '', archSpan: 3.8, archHeight: 5.0, hasLanternsAndVines: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Rune Gate', values: { colorway: 'starlight_jade', accentColor: '#00E5FF', archSpan: 3.2, archHeight: 4.7, hasLanternsAndVines: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Ancient Span', values: { colorway: 'autumn_gold', accentColor: '#FF9E2C', archSpan: 3.5, archHeight: 4.1, hasLanternsAndVines: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['elven_moonwell_fountain', 'elven_lantern_post', 'elven_crystal_spire', 'elven_garden_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeBranchingTree, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, mountOnBounds,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moonlit_ivory', 'autumn_gold', 'starlight_jade'], 'moonlit_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 2.6, 3.8, 3.2);
    const archHeight = clamp(options.archHeight, 3.8, 5.0, 4.4);
    const hasLanternsAndVines = options.hasLanternsAndVines !== undefined ? Boolean(options.hasLanternsAndVines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, archHeight, hasLanternsAndVines, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moonlit_ivory: { stone: '#EAE4D8', trim: '#CBC3B4', bark: '#8E847A', foliage: '#4E9B5B', gold: '#D6AA52', glow: '#4DE8FF' },
        autumn_gold: { stone: '#EFE2CE', trim: '#C8B092', bark: '#7D634C', foliage: '#D47B3A', gold: '#DE9F3E', glow: '#FF9E2C' },
        starlight_jade: { stone: '#DCE6E2', trim: '#A6BCB6', bark: '#6E7A7C', foliage: '#3B8A72', gold: '#C8D2DE', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.moonlit_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanM = archSpan * S;
    const rPillarM = 0.27 * S;
    const pillarXM = spanM * 0.5 + rPillarM * 0.95;
    const plinthHM = 0.24 * S;
    const stepHM = 0.14 * S;
    const plinthTopYM = plinthHM + stepHM - 0.02 * S;
    const pedHM = 0.54 * S;
    const collarHM = 0.14 * S;
    const shaftBaseYM = plinthTopYM + pedHM + collarHM - 0.05 * S;
    const shaftHM = Math.max(1.55 * S, (archHeight - 2.25) * S);
    const capBaseYM = shaftBaseYM + shaftHM - 0.02 * S;
    const capHM = 0.36 * S;
    const abacusHM = 0.14 * S;
    const capTopYM = capBaseYM + capHM + abacusHM - 0.03 * S;
    const archRiseM = 1.42 * S;
    const apexYM = capTopYM + archRiseM;
    const gemCenterYM = apexYM + 0.60 * S;

    const L = strictLayout({
        S,
        span: spanM,
        rPillar: rPillarM,
        pillarX: pillarXM,
        plinthW: pillarXM * 2 + 2.20 * S,
        plinthH: plinthHM,
        plinthD: 2.48 * S,
        stepW: pillarXM * 2 + 1.80 * S,
        stepH: stepHM,
        stepD: 2.08 * S,
        plinthTopY: plinthTopYM,
        pedW: 0.86 * S,
        pedH: pedHM,
        collarW: 0.72 * S,
        collarH: collarHM,
        shaftBaseY: shaftBaseYM,
        shaftH: shaftHM,
        capBaseY: capBaseYM,
        capH: capHM,
        abacusW: 0.84 * S,
        abacusH: abacusHM,
        capTopY: capTopYM,
        archRise: archRiseM,
        apexY: apexYM,
        gemCenterY: gemCenterYM,
        crownTopY: gemCenterYM + 0.36 * S
    });

    const matStone = makeMat('mat_elven_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: 'subtle' });
    const matTrim = makeMat('mat_elven_trim', 'secondary_trim', { color: pal.trim, roughness: 0.80, metalness: 0.04 });
    const matBark = makeMat('mat_elven_bark', 'wood_natural', { color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark' });
    const matFoliage = makeMat('mat_elven_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.76, metalness: 0.02 });
    const matGold = makeMat('mat_elven_gold', 'metal_hardware', { color: pal.gold, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_elven_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.45, pulseAmpRange: [0.84, 1.16] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moonlit_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_elven_stone) matByName.mat_elven_stone.color.set(p.stone);
        if (matByName.mat_elven_trim) matByName.mat_elven_trim.color.set(p.trim);
        if (matByName.mat_elven_bark) matByName.mat_elven_bark.color.set(p.bark);
        if (matByName.mat_elven_foliage) matByName.mat_elven_foliage.color.set(p.foliage);
        if (matByName.mat_elven_gold) matByName.mat_elven_gold.color.set(p.gold);
        if (matByName.mat_elven_crystal) {
            matByName.mat_elven_crystal.color.set(g);
            setDayEmissive(matByName.mat_elven_crystal, g, 0.30);
            setNightEmissive(matByName.mat_elven_crystal, g, 1.48);
        }
    });

    // 1. Stepped Elven Diorama Plinth & Walkway Stepping Stones
    const plinthBase = markNamedPart(makeMesh('elven_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matTrim));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthStep = markNamedPart(makeMesh('elven_plinth_step', makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.05 * S, 2, 2.45), matStone));
    plinthStep.position.set(0, L.plinthH + L.stepH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthStep);

    const stepStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.06 * S, 0.42 * S, 0.025 * S, 2, 2.4));
    for (const [si, sz, sx] of [[1, 0.62 * S, 0.04 * S], [2, 0, -0.03 * S], [3, -0.62 * S, 0.02 * S]]) {
        const st = makeMesh(`elven_step_stone_${si}`, stepStoneGeo, matTrim);
        st.position.set(sx, L.plinthTopY + 0.015 * S, sz);
        st.rotation.y = (rand() - 0.5) * 0.06;
        animGroup.add(st);
    }
    stepStoneGeo.dispose();

    // 2. Twin Fluted Marble Pillars, Pedestals, Capitals & Rune Plaques
    const evalShaftR = (t) => {
        const baseFlare = 1 + 0.24 * Math.pow(Math.max(0, 1 - t * 3.8), 2);
        const topFlare = 1 + 0.16 * Math.pow(Math.max(0, (t - 0.78) / 0.22), 2);
        const taper = 1.0 - 0.15 * t;
        return L.rPillar * taper * baseFlare * topFlare;
    };

    const shaftPts = [[0, 0]];
    const shaftSteps = 12;
    for (let i = 0; i <= shaftSteps; i++) {
        const t = i / shaftSteps;
        shaftPts.push([evalShaftR(t), t * L.shaftH]);
    }
    shaftPts.push([0, L.shaftH]);
    const shaftGeo = makeLatheProfile(shaftPts, lodSeg(16, 10));

    const capPts = [
        [0, 0],
        [L.rPillar * 0.96, 0],
        [L.rPillar * 1.12, L.capH * 0.25],
        [L.rPillar * 1.38, L.capH * 0.62],
        [L.rPillar * 1.56, L.capH * 0.88],
        [L.rPillar * 1.48, L.capH],
        [0, L.capH]
    ];
    const capGeo = makeLatheProfile(capPts, lodSeg(16, 10));
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedW, 0.05 * S, 2, 2.45, 0.94));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarW, 0.035 * S, 2, 2.45));
    const abacusGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW, L.abacusH, L.abacusW, 0.035 * S, 2, 2.45));
    const plaqueGeo = makeRecessedPanel(0.46 * S, 0.34 * S, 0.07 * S, 0.055 * S, 0.036 * S, 0.012 * S);
    const runeBarGeo = makeRoundedBox(0.24 * S, 0.14 * S, 0.025 * S, 0.008 * S, 1, 2.4);

    const pillarMeshes = { l: [], r: [] };
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const px = sx * L.pillarX;

        const ped = markNamedPart(makeMesh(`elven_pedestal_${side}`, pedGeo, matStone));
        ped.position.set(px, L.plinthTopY + L.pedH * 0.5 - 0.02 * S, 0);
        animGroup.add(ped);

        const collar = makeMesh(`elven_pedestal_collar_${side}`, collarGeo, matTrim);
        collar.position.set(px, L.plinthTopY + L.pedH + L.collarH * 0.5 - 0.04 * S, 0);
        animGroup.add(collar);

        const shaft = markNamedPart(makeMesh(`elven_pillar_shaft_${side}`, shaftGeo, matStone));
        shaft.position.set(px, L.shaftBaseY, 0);
        animGroup.add(shaft);

        // 4 golden filigree vertical ribs hugging shaft profile
        for (let rIdx = 0; rIdx < 4; rIdx++) {
            const ang = (rIdx * Math.PI) * 0.5 + Math.PI * 0.25;
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const t = 0.04 + (k / 8) * 0.92;
                const rSurf = evalShaftR(t) - 0.006 * S;
                ribPts.push([px + Math.cos(ang) * rSurf, L.shaftBaseY + t * L.shaftH, Math.sin(ang) * rSurf]);
            }
            const ribGeo = makeTaperedTube(ribPts, [0.022 * S, 0.018 * S, 0.022 * S], lodSeg(10, 6), 6);
            animGroup.add(makeMesh(`pillar_rib_${side}_${rIdx}`, ribGeo, matGold));
        }

        const cap = markNamedPart(makeMesh(`elven_capital_${side}`, capGeo, matTrim));
        cap.position.set(px, L.capBaseY, 0);
        animGroup.add(cap);

        const abacus = makeMesh(`elven_abacus_${side}`, abacusGeo, matStone);
        abacus.position.set(px, L.capBaseY + L.capH + L.abacusH * 0.5 - 0.03 * S, 0);
        animGroup.add(abacus);

        // Front (+Z) & Back (-Z) recessed rune plaques on each pedestal
        for (const [fTag, faceName, fz] of [['f', '+z', 1], ['b', '-z', -1]]) {
            const plaque = makeMesh(`pedestal_plaque_${side}_${fTag}`, plaqueGeo, matGold);
            if (fz < 0) plaque.rotation.y = Math.PI;
            mountOnBounds(plaque, ped, faceName, 0.014 * S, [0, 0.02 * S, 0], animGroup);
            const runeInlay = makeMesh(`pedestal_rune_${side}_${fTag}`, runeBarGeo, matGlow, false);
            runeInlay.position.set(px, plaque.position.y, plaque.position.z + fz * 0.012 * S);
            animGroup.add(runeInlay);
        }

        pillarMeshes[side].push(ped, shaft, abacus);
    }
    shaftGeo.dispose(); capGeo.dispose(); pedGeo.dispose(); collarGeo.dispose(); abacusGeo.dispose(); plaqueGeo.dispose(); runeBarGeo.dispose();

    // 3. Pointed Ogee Elven Archway Ribs, Inner Gold Filigree & Wing Crests
    const evalArchPt = (sx, t, inset = 0) => {
        const u = Math.min(1, Math.max(0, t));
        const xBase = L.pillarX - inset;
        const x = sx * xBase * Math.pow(1 - u, 1.18);
        const yOgee = Math.sin(u * Math.PI * 0.5) + 0.11 * Math.sin(u * Math.PI * 2) * (1 - u);
        const y = L.capTopY - 0.04 * S + (L.archRise - inset * 0.45) * yOgee;
        return [x, y, 0];
    };

    const archMeshes = [];
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const mainPts = [];
        const innerPts = [];
        const outerTrimPts = [];
        for (let k = 0; k <= 14; k++) {
            const t = k / 14;
            mainPts.push(evalArchPt(sx, t, 0));
            innerPts.push(evalArchPt(sx, t, 0.24 * S));
            outerTrimPts.push(evalArchPt(sx, t, -0.15 * S));
        }

        const mainArchGeo = makeTaperedTube(mainPts, [0.22 * S, 0.19 * S, 0.17 * S], lodSeg(18, 12), lodSeg(10, 8), {
            profile: 'rect', aspect: 1.15, squareness: 0.55, normalHint: [0, 0, 1]
        });
        const mainArch = markNamedPart(makeMesh(`elven_arch_rib_${side}`, mainArchGeo, matStone));
        animGroup.add(mainArch);
        archMeshes.push(mainArch);

        const innerFiligreeGeo = makeTaperedTube(innerPts, [0.045 * S, 0.036 * S, 0.032 * S], lodSeg(16, 10), 7);
        animGroup.add(makeMesh(`elven_inner_filigree_${side}`, innerFiligreeGeo, matGold));

        const outerTrimGeo = makeTaperedTube(outerTrimPts, [0.055 * S, 0.048 * S, 0.042 * S], lodSeg(16, 10), 7);
        animGroup.add(makeMesh(`elven_outer_mold_${side}`, outerTrimGeo, matTrim));

        // Sculpted golden scroll tracery struts bridging inner filigree & main arch
        for (const [ti, tA, tB] of [[1, 0.24, 0.34], [2, 0.56, 0.68]]) {
            const pA = evalArchPt(sx, tA, 0.22 * S);
            const pB = evalArchPt(sx, tB, 0.01 * S);
            makeStrutBetween(`elven_tracery_${side}_${ti}`, pA, pB, 0.026 * S, matGold, { parent: animGroup, embed: 0.025 * S });
        }

        // Outer leaf-crest wing finial on arch shoulder
        const wingPts = [
            [0, 0],
            [sx * 0.42 * S, 0.12 * S],
            [sx * 0.72 * S, 0.46 * S],
            [sx * 0.56 * S, 0.64 * S],
            [sx * 0.24 * S, 0.40 * S],
            [0, 0.26 * S]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.12 * S, 0.022 * S, { axis: 'z', cornerRadius: 0.02 * S }));
        const shoulderPt = evalArchPt(sx, 0.32, -0.06 * S);
        const wingMesh = makeMesh(`elven_crest_wing_${side}`, wingGeo, matGold);
        wingMesh.position.set(shoulderPt[0], shoulderPt[1], 0);
        animGroup.add(wingMesh);
    }

    // 4. Keystone Medallion (Front & Back 512px Elven Filigree Decals) + Crown Crystal Core
    const ksPts = [
        [0, -0.34 * S], [0.28 * S, -0.10 * S], [0.32 * S, 0.16 * S],
        [0, 0.38 * S], [-0.32 * S, 0.16 * S], [-0.28 * S, -0.10 * S]
    ];
    const keystone = markNamedPart(makeMesh('elven_keystone', bakeConvexEdgeHighlight(makeBeveledExtrude(ksPts, 0.46 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.03 * S })), matStone));
    keystone.position.set(0, L.apexY - 0.02 * S, 0);
    animGroup.add(keystone);
    archMeshes.push(keystone);

    const filigreeMat = makeCanvasDecal('mat_elven_filigree_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.trim, primaryColor: pal.gold, accentColor: glowHex });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.28 });
    mountSurfaceDecal('elven_keystone_crest_f', keystone, filigreeMat, [0.42 * S, 0.42 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup });
    mountSurfaceDecal('elven_keystone_crest_b', keystone, filigreeMat, [0.42 * S, 0.42 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup });

    const spirePts = [
        [0, 0], [0.22 * S, 0], [0.16 * S, 0.14 * S], [0.10 * S, 0.28 * S], [0.14 * S, 0.34 * S], [0, 0.34 * S]
    ];
    const crownSpire = makeMesh('elven_crown_spire', makeLatheProfile(spirePts, lodSeg(12, 8)), matGold);
    crownSpire.position.set(0, L.apexY + 0.24 * S, 0);
    animGroup.add(crownSpire);

    const crescentPts = [];
    for (let k = 0; k <= 12; k++) {
        const ang = -Math.PI * 0.72 + (k / 12) * Math.PI * 1.44;
        crescentPts.push([Math.sin(ang) * 0.32 * S, L.gemCenterY - Math.cos(ang) * 0.26 * S, 0]);
    }
    const crescentMesh = markNamedPart(makeMesh('elven_crescent_cradle', makeTaperedTube(crescentPts, [0.022 * S, 0.044 * S, 0.022 * S], 14, 8), matGold));
    animGroup.add(crescentMesh);

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.gemCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    const gemPts = [[0, -0.22 * S], [0.13 * S, -0.04 * S], [0.11 * S, 0.10 * S], [0, 0.26 * S]];
    const crownGem = markNamedPart(makeMesh('elven_crown_gem', bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(gemPts, 6))), matGlow, false));
    corePivot.add(crownGem);

    // 5. Hero Asymmetry: Left Silver-Bark Sapling & Mossy Boulder | Right Waystone Crystal Shrine
    const saplingX = L.pillarX + 0.62 * S;
    const saplingZ = -0.22 * S;
    const sapling = makeBranchingTree('elven_side_sapling', matBark, {
        trunkHeight: 1.55 * S, baseRadius: 0.13 * S, rootFlare: 1.55, branchCount: 4, subBranches: 2, lean: -0.14, seed: 41
    });
    sapling.group.position.set(saplingX, L.plinthTopY - 0.02 * S, saplingZ);
    animGroup.add(sapling.group);

    for (const [ci, ox, oy, oz, rCloud] of [
        [1, -0.08 * S, 1.62 * S, 0.02 * S, 0.44 * S],
        [2, 0.24 * S, 1.42 * S, 0.16 * S, 0.34 * S],
        [3, -0.26 * S, 1.38 * S, -0.18 * S, 0.32 * S]
    ]) {
        const cloud = makeMesh(`elven_canopy_puff_${ci}`, makeSmoothBlob(rCloud, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.18, scaleY: 0.78, scaleZ: 1.12, seed: 10 + ci }), matFoliage);
        cloud.position.set(saplingX + ox, L.plinthTopY + oy, saplingZ + oz);
        animGroup.add(cloud);
    }

    const boulderGeo = makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.12 * S, 0], r: 0.24 * S },
        { op: 'add', pos: [0.14 * S, 0.08 * S, 0.08 * S], r: 0.17 * S },
        { op: 'sub', pos: [-0.10 * S, 0.22 * S, 0.12 * S], r: 0.10 * S }
    ], { resolution: 16, blend: 0.08, noiseAmp: 0.025, seed: 19 }));
    const boulder = makeMesh('elven_moss_boulder', boulderGeo, matTrim);
    boulder.position.set(L.pillarX + 0.56 * S, L.plinthTopY + 0.02 * S, 0.44 * S);
    animGroup.add(boulder);

    const shrineX = -(L.pillarX + 0.60 * S);
    const shrineZ = 0.24 * S;
    const shrineBase = makeMesh('elven_waystone_base', makeRoundedBox(0.56 * S, 0.22 * S, 0.52 * S, 0.04 * S, 2, 2.4, 0.88), matTrim);
    shrineBase.position.set(shrineX, L.plinthTopY + 0.09 * S, shrineZ);
    animGroup.add(shrineBase);

    const shardMainPts = [[0, 0], [0.12 * S, 0.08 * S], [0.09 * S, 0.56 * S], [0, 0.76 * S]];
    const shardMain = markNamedPart(makeMesh('elven_waystone_crystal_main', bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(shardMainPts, 6))), matGlow, false));
    shardMain.position.set(shrineX - 0.03 * S, L.plinthTopY + 0.16 * S, shrineZ);
    shardMain.rotation.set(0.06, 0.3, -0.12);
    animGroup.add(shardMain);

    const shardSidePts = [[0, 0], [0.08 * S, 0.05 * S], [0.06 * S, 0.34 * S], [0, 0.46 * S]];
    const shardSide = makeMesh('elven_waystone_crystal_side', bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(shardSidePts, 6))), matGlow, false);
    shardSide.position.set(shrineX + 0.12 * S, L.plinthTopY + 0.16 * S, shrineZ + 0.09 * S);
    shardSide.rotation.set(-0.14, 0.9, 0.22);
    animGroup.add(shardSide);

    // 6. Toggleable Structure Knob: Hanging Star-Lanterns, Spiral Vines & Garden Bushes
    if (hasLanternsAndVines) {
        const lanCapPts = [[0, 0], [0.14 * S, 0.02 * S], [0.07 * S, 0.12 * S], [0, 0.16 * S]];
        const lanCorePts = [[0, 0], [0.09 * S, 0.05 * S], [0.10 * S, 0.18 * S], [0.07 * S, 0.24 * S], [0, 0.24 * S]];
        const lanBasePts = [[0, -0.10 * S], [0.09 * S, 0], [0, 0.02 * S]];
        const lanCapGeo = makeLatheProfile(lanCapPts, 8);
        const lanCoreGeo = makeLatheProfile(lanCorePts, 8);
        const lanBaseGeo = makeLatheProfile(lanBasePts, 8);

        for (const [side, sx] of [['l', 1], ['r', -1]]) {
            const mountPt = evalArchPt(sx, 0.26, 0.06 * S);
            const hangX = mountPt[0] - sx * 0.38 * S;
            const hangTopY = mountPt[1] - 0.04 * S;
            const bracketPts = [
                [mountPt[0] + sx * 0.04 * S, mountPt[1] - 0.06 * S, 0],
                [mountPt[0] - sx * 0.18 * S, mountPt[1] + 0.06 * S, 0],
                [hangX, hangTopY, 0]
            ];
            animGroup.add(makeMesh(`elven_lantern_bracket_${side}`, makeTaperedTube(bracketPts, 0.024 * S, 10, 6), matGold));

            const lanTopY = hangTopY - 0.28 * S;
            makeStrutBetween(`elven_lantern_chain_${side}`, [hangX, hangTopY, 0], [hangX, lanTopY + 0.12 * S, 0], 0.012 * S, matGold, { parent: animGroup, embed: 0.015 * S });

            const lanCap = makeMesh(`elven_lantern_cap_${side}`, lanCapGeo, matGold);
            lanCap.position.set(hangX, lanTopY, 0);
            const lanCore = markNamedPart(makeMesh(`elven_lantern_core_${side}`, lanCoreGeo, matGlow, false));
            lanCore.position.set(hangX, lanTopY - 0.22 * S, 0);
            const lanBase = makeMesh(`elven_lantern_base_${side}`, lanBaseGeo, matGold);
            lanBase.position.set(hangX, lanTopY - 0.22 * S, 0);
            animGroup.add(lanCap, lanCore, lanBase);

            // Climbing spiral silverleaf vine hugging pillar shaft
            const vineGeo = wrapRibbonOnSurface((_y, t) => evalShaftR(t), 0.08 * S, L.shaftH - 0.10 * S, {
                turns: 1.65, samples: 28, thickness: 0.026 * S, width: 0.055 * S, embed: 0.008 * S,
                startDeg: sx > 0 ? 35 : 215, profile: 'strap'
            });
            const vineMesh = markNamedPart(makeMesh(`elven_pillar_vine_${side}`, vineGeo, matFoliage));
            vineMesh.position.set(sx * L.pillarX, L.shaftBaseY, 0);
            animGroup.add(vineMesh);

            for (const [vi, tV, rLeaf] of [[1, 0.35, 0.14 * S], [2, 0.72, 0.12 * S]]) {
                const ang = ((sx > 0 ? 35 : 215) * Math.PI / 180) + tV * 1.65 * Math.PI * 2;
                const rSurf = evalShaftR(tV) + 0.04 * S;
                const puff = makeMesh(`elven_vine_leaf_${side}_${vi}`, makeSmoothBlob(rLeaf, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.2, scaleY: 0.85, scaleZ: 1.1, seed: 30 + vi }), matFoliage);
                puff.position.set(sx * L.pillarX + Math.cos(ang) * rSurf, L.shaftBaseY + tV * L.shaftH, Math.sin(ang) * rSurf);
                animGroup.add(puff);
            }
        }
        lanCapGeo.dispose(); lanCoreGeo.dispose(); lanBaseGeo.dispose();

        // Grounded plinth moss bushes clamped strictly inside plinth bounds
        const bushGeo = makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.22, scaleY: 0.76, scaleZ: 1.12 });
        const maxBx = L.plinthW * 0.5 - 0.34 * S;
        const maxBz = L.plinthD * 0.5 - 0.34 * S;
        for (const [bi, bx, bz] of [
            [1, Math.min(L.pillarX + 0.44 * S, maxBx), Math.min(0.76 * S, maxBz)],
            [2, -Math.min(L.pillarX + 0.48 * S, maxBx), -Math.min(0.68 * S, maxBz)],
            [3, Math.min(L.pillarX - 0.52 * S, maxBx), -Math.min(0.78 * S, maxBz)],
            [4, -Math.min(L.pillarX - 0.52 * S, maxBx), Math.min(0.78 * S, maxBz)]
        ]) {
            const bush = makeMesh(`elven_garden_bush_${bi}`, bushGeo, matFoliage);
            bush.position.set(bx, L.plinthTopY + 0.10 * S, bz);
            animGroup.add(bush);
        }
        bushGeo.dispose();
    }

    // 7. Standard Sockets & Walkthrough-Safe Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.plinthD * 0.5 - 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.crownTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthBase, { name: 'col_arch_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pillarMeshes.l, { name: 'col_arch_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pillarMeshes.r, { name: 'col_arch_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(archMeshes, { name: 'col_arch_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}