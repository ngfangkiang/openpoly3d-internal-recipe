// Asset: cherry_blossom_branch | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi sakura bough on a mossy stone root-plinth with 5-petal blossoms, buds, leaves & optional chochin lantern.

export const meta = {
    id: 'cherry_blossom_branch',
    name: 'Cherry Blossom Tree Branch',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['decorative_flora', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['cherry_blossom', 'sakura', 'branch', 'tree', 'feudal_japan', 'nature', 'vinyl_chibi'],
    region: ['east_asia', 'japan'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spring_sakura', options: ['spring_sakura', 'yozakura_blush', 'white_yamazakura'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        branchSpan: { type: 'number', group: 'proportion', default: 1.35, min: 1.05, max: 1.65, step: 0.15 },
        bloomDensity: { type: 'select', group: 'structure', default: 'full', options: ['sparse', 'full', 'lush'] },
        hasHangingLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.1 }
    },
    presets: {
        default_hero: {
            label: 'Spring Sakura Bough',
            values: { colorway: 'spring_sakura', accentColor: '', branchSpan: 1.35, bloomDensity: 'full', hasHangingLantern: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimalist Budding Twig',
            values: { colorway: 'white_yamazakura', accentColor: '', branchSpan: 1.05, bloomDensity: 'sparse', hasHangingLantern: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Hanami Canopy',
            values: { colorway: 'spring_sakura', accentColor: '', branchSpan: 1.65, bloomDensity: 'lush', hasHangingLantern: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Yozakura Lantern Glow',
            values: { colorway: 'yozakura_blush', accentColor: '#FF9E2C', branchSpan: 1.35, bloomDensity: 'lush', hasHangingLantern: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Wild Yamazakura',
            values: { colorway: 'white_yamazakura', accentColor: '', branchSpan: 1.50, bloomDensity: 'full', hasHangingLantern: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['sakura_stone_lantern', 'japanese_bonsai_pine', 'wooden_torii_gate', 'koi_garden_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, lodSeg, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spring_sakura', 'yozakura_blush', 'white_yamazakura'], 'spring_sakura');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const branchSpan = clamp(options.branchSpan, 1.05, 1.65, 1.35);
    const bloomDensity = pick(options.bloomDensity, ['sparse', 'full', 'lush'], 'full');
    const hasHangingLantern = options.hasHangingLantern !== undefined ? Boolean(options.hasHangingLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, branchSpan, bloomDensity, hasHangingLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        spring_sakura: {
            bark: '#5A3A2B', barkDark: '#3E261C', stone: '#767D86', moss: '#5A9E47',
            petalMain: '#FFB7CE', petalLight: '#FFE4EE', bud: '#E86C96',
            leaf: '#68B04D', pollen: '#FFD15C', silk: '#C93B4B', lantern: '#FFF4DE', glow: '#FF9E2C'
        },
        yozakura_blush: {
            bark: '#4B312B', barkDark: '#321E1B', stone: '#5F6674', moss: '#47844A',
            petalMain: '#F48FB1', petalLight: '#FFD3E4', bud: '#D84B7A',
            leaf: '#4E9452', pollen: '#FFCA4B', silk: '#B82D42', lantern: '#FFECCF', glow: '#FF9E2C'
        },
        white_yamazakura: {
            bark: '#664532', barkDark: '#472E20', stone: '#818890', moss: '#62A64B',
            petalMain: '#FFF2F6', petalLight: '#FFFFFF', bud: '#F29CB8',
            leaf: '#76B854', pollen: '#F5C445', silk: '#C44536', lantern: '#FFF6E5', glow: '#FFAE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.spring_sakura;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        span: branchSpan * S,
        rBough: 0.064 * S,
        rPlinth: 0.24 * S,
        plinthH: 0.19 * S,
        rLantern: 0.088 * S,
        lanternH: 0.175 * S,
        rPetal: 0.056 * S,
        rBud: 0.022 * S,
        rStamen: 0.018 * S,
        leafLen: 0.115 * S,
        leafW: 0.056 * S
    });

    const matBark = makeMat('mat_sakura_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark',
        weathering: roleProfile.weatheringPreset || 'subtle', aoBottom: 0.56
    });
    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone', aoBottom: 0.52
    });
    const matMoss = makeMat('mat_plinth_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, aoBottom: 0.62
    });
    const matPetalMain = makeMat('mat_sakura_petal_main', 'primary_surface', {
        color: pal.petalMain, roughness: 0.44, metalness: 0.02, aoMode: 'warm', aoBottom: 0.78
    });
    const matPetalLight = makeMat('mat_sakura_petal_light', 'secondary_trim', {
        color: pal.petalLight, roughness: 0.42, metalness: 0.02, aoMode: 'warm', aoBottom: 0.82
    });
    const matBud = makeMat('mat_sakura_bud', 'cloth_accent', {
        color: pal.bud, roughness: 0.38, metalness: 0.03, aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_sakura_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.48, metalness: 0.02, aoBottom: 0.72
    });
    const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSilk = makeMat('mat_lantern_silk', 'cloth_accent', {
        color: pal.silk, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPollen = makeMat('mat_sakura_pollen', 'emissive_core', {
        color: pal.pollen, roughness: 0.14, metalness: 0.12,
        emissive: pal.pollen, emissiveIntensity: nightMode ? 0.45 : 0.08,
        dayEmissive: pal.pollen, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.pollen, nightEmissiveIntensity: 0.45
    });
    const matLanternGlow = makeMat('mat_chochin_glow', 'emissive_core', {
        color: pal.lantern, roughness: 0.20, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spring_sakura;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sakura_bark) matByName.mat_sakura_bark.color.set(p.bark);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_plinth_moss) matByName.mat_plinth_moss.color.set(p.moss);
        if (matByName.mat_sakura_petal_main) matByName.mat_sakura_petal_main.color.set(p.petalMain);
        if (matByName.mat_sakura_petal_light) matByName.mat_sakura_petal_light.color.set(p.petalLight);
        if (matByName.mat_sakura_bud) matByName.mat_sakura_bud.color.set(p.bud);
        if (matByName.mat_sakura_leaf) matByName.mat_sakura_leaf.color.set(p.leaf);
        if (matByName.mat_lantern_silk) matByName.mat_lantern_silk.color.set(p.silk);
        if (matByName.mat_sakura_pollen) {
            matByName.mat_sakura_pollen.color.set(p.pollen);
            setDayEmissive(matByName.mat_sakura_pollen, p.pollen, 0.08);
            setNightEmissive(matByName.mat_sakura_pollen, p.pollen, 0.45);
        }
        if (matByName.mat_chochin_glow) {
            matByName.mat_chochin_glow.color.set(p.lantern);
            setDayEmissive(matByName.mat_chochin_glow, g, 0.18);
            setNightEmissive(matByName.mat_chochin_glow, g, 1.45);
        }
    });

    const plinthGroup = makeGroup('sakura_plinth_group');
    const boughGroup = makeGroup('sakura_bough_group');
    animGroup.add(plinthGroup, boughGroup);

    const anchorX = -0.38 * L.span;
    const anchorZ = -0.05 * S;

    const stoneBase = markNamedPart(makeMesh(
        'sakura_stone_plinth',
        makeSmoothBlob(L.rPlinth, { wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.09, freq: 2.2, scaleX: 1.32, scaleY: 0.48, scaleZ: 1.12, seed: 11 }),
        matStone
    ));
    stoneBase.position.set(anchorX, L.plinthH * 0.52, anchorZ);
    plinthGroup.add(stoneBase);

    const mossCap = markNamedPart(makeMesh(
        'sakura_moss_cap',
        makeSmoothBlob(L.rPlinth * 0.84, { wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.11, freq: 2.8, scaleX: 1.24, scaleY: 0.34, scaleZ: 1.06, seed: 23 }),
        matMoss
    ));
    mossCap.position.set(anchorX + 0.015 * S, L.plinthH * 0.86, anchorZ + 0.01 * S);
    plinthGroup.add(mossCap);

    const pebbleGeo = makeSmoothBlob(0.068 * S, { wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6), amp: 0.12, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.05, seed: 37 });
    for (const [pi, px, pz, sc, ry] of [
        [1, anchorX + 0.22 * S, anchorZ + 0.11 * S, 1.0, 0.4],
        [2, anchorX - 0.19 * S, anchorZ + 0.14 * S, 0.78, -0.7],
        [3, anchorX + 0.10 * S, anchorZ - 0.18 * S, 0.86, 1.2]
    ]) {
        const peb = makeMesh(`sakura_pebble_${pi}`, pebbleGeo, matStone);
        peb.position.set(px, 0.045 * S * sc, pz);
        peb.scale.setScalar(sc);
        peb.rotation.y = ry;
        plinthGroup.add(peb);
    }
    pebbleGeo.dispose();

    const rootCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rBough * 1.72, 0.004 * S],
        [L.rBough * 1.56, 0.045 * S],
        [L.rBough * 1.18, 0.11 * S],
        [L.rBough * 0.96, 0.17 * S],
        [0, 0.175 * S]
    ], lodSeg(12, 8));
    const rootCollar = markNamedPart(makeMesh('sakura_root_collar', rootCollarGeo, matBark));
    rootCollar.position.set(anchorX, L.plinthH * 0.76, anchorZ);
    rootCollar.rotation.z = -0.22;
    plinthGroup.add(rootCollar);

    const rootTendrilSpecs = [
        [[anchorX - 0.02 * S, L.plinthH * 0.92, anchorZ + 0.02 * S], [anchorX + 0.07 * S, L.plinthH * 0.74, anchorZ + 0.11 * S], [anchorX + 0.14 * S, L.plinthH * 0.42, anchorZ + 0.16 * S]],
        [[anchorX - 0.03 * S, L.plinthH * 0.90, anchorZ - 0.02 * S], [anchorX - 0.12 * S, L.plinthH * 0.72, anchorZ + 0.06 * S], [anchorX - 0.19 * S, L.plinthH * 0.42, anchorZ + 0.09 * S]],
        [[anchorX + 0.01 * S, L.plinthH * 0.92, anchorZ - 0.03 * S], [anchorX + 0.06 * S, L.plinthH * 0.70, anchorZ - 0.13 * S], [anchorX + 0.11 * S, L.plinthH * 0.40, anchorZ - 0.17 * S]]
    ];
    for (let ri = 0; ri < rootTendrilSpecs.length; ri++) {
        const rGeo = makeTaperedTube(rootTendrilSpecs[ri], [L.rBough * 0.56, L.rBough * 0.36, L.rBough * 0.16], lodSeg(10, 6), lodSeg(8, 6));
        plinthGroup.add(makeMesh(`sakura_root_tendril_${ri + 1}`, rGeo, matBark));
    }

    const mainPts = [
        [anchorX, L.plinthH * 0.82, anchorZ],
        [anchorX + 0.16 * L.span, 0.42 * S, anchorZ + 0.05 * S],
        [anchorX + 0.42 * L.span, 0.58 * S, anchorZ + 0.11 * S],
        [anchorX + 0.68 * L.span, 0.51 * S, anchorZ + 0.05 * S],
        [anchorX + 0.88 * L.span, 0.64 * S, anchorZ - 0.03 * S]
    ];
    const mainCurve = new THREE.CatmullRomCurve3(mainPts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
    const mainRadii = [L.rBough * 1.12, L.rBough * 0.86, L.rBough * 0.64, L.rBough * 0.42, L.rBough * 0.18];
    const mainBough = markNamedPart(makeMesh(
        'sakura_main_bough',
        makeTaperedTube(mainPts, mainRadii, lodSeg(20, 12), lodSeg(10, 8)),
        matBark
    ));
    boughGroup.add(mainBough);

    const knotGeo = makeSmoothBlob(L.rBough * 0.68, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.16, scaleX: 1.1, scaleY: 0.9, scaleZ: 1.0, seed: 53 });
    for (const [ki, kt, kScale] of [[1, 0.24, 1.0], [2, 0.56, 0.78]]) {
        const kp = mainCurve.getPoint(kt);
        const knot = makeMesh(`sakura_bark_knot_${ki}`, knotGeo, matBark);
        knot.position.set(kp.x, kp.y + 0.012 * S, kp.z - 0.015 * S);
        knot.scale.setScalar(kScale);
        boughGroup.add(knot);
    }
    knotGeo.dispose();

    const makeSubBranch = (name, tStart, offsets, radii) => {
        const base = mainCurve.getPoint(tStart);
        const pts = [[base.x, base.y, base.z]];
        for (const [ox, oy, oz] of offsets) {
            pts.push([base.x + ox, base.y + oy, base.z + oz]);
        }
        const geo = makeTaperedTube(pts, radii, lodSeg(12, 8), lodSeg(8, 6));
        const mesh = markNamedPart(makeMesh(name, geo, matBark));
        boughGroup.add(mesh);
        return new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
    };

    const subBack = makeSubBranch(
        'sakura_branch_back', 0.34,
        [[-0.08 * L.span, 0.15 * S, -0.15 * S], [-0.15 * L.span, 0.27 * S, -0.24 * S]],
        [L.rBough * 0.56, L.rBough * 0.34, L.rBough * 0.14]
    );
    const subFront = makeSubBranch(
        'sakura_branch_front', 0.50,
        [[0.10 * L.span, 0.12 * S, 0.16 * S], [0.22 * L.span, 0.19 * S, 0.24 * S]],
        [L.rBough * 0.48, L.rBough * 0.28, L.rBough * 0.13]
    );
    const subUpper = makeSubBranch(
        'sakura_branch_upper', 0.70,
        [[0.07 * L.span, 0.16 * S, -0.10 * S], [0.15 * L.span, 0.28 * S, -0.14 * S]],
        [L.rBough * 0.38, L.rBough * 0.22, L.rBough * 0.11]
    );

    let subCounter = null;
    if (bloomDensity !== 'sparse') {
        subCounter = makeSubBranch(
            'sakura_branch_counter', 0.22,
            [[-0.12 * L.span, 0.10 * S, 0.10 * S], [-0.21 * L.span, 0.17 * S, 0.15 * S]],
            [L.rBough * 0.42, L.rBough * 0.25, L.rBough * 0.12]
        );
    }

    const petalShape = [
        [0, 0],
        [-L.rPetal * 0.48, L.rPetal * 0.35],
        [-L.rPetal * 0.62, L.rPetal * 0.92],
        [-L.rPetal * 0.30, L.rPetal * 1.24],
        [0, L.rPetal * 1.06],
        [L.rPetal * 0.30, L.rPetal * 1.24],
        [L.rPetal * 0.62, L.rPetal * 0.92],
        [L.rPetal * 0.48, L.rPetal * 0.35]
    ];
    const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(petalShape, 0.012 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1, smoothBevel: true
    }));
    const calyxGeo = makeLatheProfile([
        [0, -0.012 * S],
        [0.011 * S, -0.008 * S],
        [0.022 * S, 0.010 * S],
        [0.016 * S, 0.018 * S],
        [0, 0.016 * S]
    ], lodSeg(8, 6));
    const stamenCoreGeo = makeLatheProfile([
        [0, 0.008 * S],
        [L.rStamen * 0.85, 0.014 * S],
        [L.rStamen, 0.026 * S],
        [L.rStamen * 0.55, 0.036 * S],
        [0, 0.038 * S]
    ], lodSeg(8, 6));
    const budGeo = makeLatheProfile([
        [0, -0.008 * S],
        [L.rBud * 0.62, 0.004 * S],
        [L.rBud, 0.024 * S],
        [L.rBud * 0.68, 0.044 * S],
        [0, 0.056 * S]
    ], lodSeg(8, 6));
    const leafShape = [
        [0, 0],
        [-L.leafW * 0.42, L.leafLen * 0.28],
        [-L.leafW * 0.52, L.leafLen * 0.62],
        [-L.leafW * 0.24, L.leafLen * 0.88],
        [0, L.leafLen],
        [L.leafW * 0.24, L.leafLen * 0.88],
        [L.leafW * 0.52, L.leafLen * 0.62],
        [L.leafW * 0.42, L.leafLen * 0.28]
    ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafShape, 0.009 * S, 0.0035 * S, {
        axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1, smoothBevel: true
    }));

    const upAxis = new THREE.Vector3(0, 1, 0);
    const buildHeroBlossom = (idx, posVec, normalDir, blossomScale, useLightPetal) => {
        const g = makeGroup(`sakura_blossom_${idx}`);
        const dir = new THREE.Vector3(normalDir[0], normalDir[1], normalDir[2]).normalize();
        g.position.set(posVec.x - dir.x * 0.008 * S, posVec.y - dir.y * 0.008 * S, posVec.z - dir.z * 0.008 * S);
        g.quaternion.setFromUnitVectors(upAxis, dir);
        g.rotateY(rand() * Math.PI * 2);
        g.scale.setScalar(blossomScale);

        g.add(makeMesh(`sakura_calyx_${idx}`, calyxGeo, matLeaf));
        g.add(makeMesh(`sakura_stamen_${idx}`, stamenCoreGeo, matPollen));

        const pMat = useLightPetal ? matPetalLight : matPetalMain;
        for (let p = 0; p < 5; p++) {
            const ang = (p / 5) * Math.PI * 2;
            const holder = makeGroup(`sakura_petal_h_${idx}_${p}`);
            holder.rotation.y = ang;
            const pMesh = makeMesh(`sakura_petal_${idx}_${p}`, petalGeo, pMat);
            pMesh.position.set(0, 0.012 * S, 0.008 * S);
            pMesh.rotation.x = 0.98;
            holder.add(pMesh);
            g.add(holder);
        }
        boughGroup.add(g);
    };

    const puffGeoA = makeSmoothBlob(0.115 * S, { wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 6), amp: 0.14, freq: 2.6, scaleX: 1.24, scaleY: 0.78, scaleZ: 1.12, seed: 71 });
    const puffGeoB = makeSmoothBlob(0.095 * S, { wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 6), amp: 0.15, freq: 2.9, scaleX: 1.18, scaleY: 0.82, scaleZ: 1.16, seed: 89 });

    const puffSpecs = [
        [mainCurve.getPoint(0.42), [0.0, 0.055 * S, 0.0], 1.12, false],
        [subBack.getPoint(0.85), [-0.02 * S, 0.04 * S, -0.02 * S], 1.05, true],
        [subFront.getPoint(0.82), [0.02 * S, 0.04 * S, 0.02 * S], 0.96, false],
        [subUpper.getPoint(0.86), [0.02 * S, 0.045 * S, -0.01 * S], 1.02, true],
        [mainCurve.getPoint(0.95), [0.03 * S, 0.035 * S, 0.0], 0.94, false]
    ];
    if (bloomDensity !== 'sparse' && subCounter) {
        puffSpecs.push([subCounter.getPoint(0.85), [-0.02 * S, 0.04 * S, 0.01 * S], 0.92, true]);
    }
    if (bloomDensity === 'lush') {
        puffSpecs.push([mainCurve.getPoint(0.76), [0.01 * S, 0.05 * S, 0.03 * S], 1.04, false]);
        puffSpecs.push([subBack.getPoint(0.55), [-0.01 * S, 0.045 * S, -0.02 * S], 0.88, false]);
    }

    for (let ci = 0; ci < puffSpecs.length; ci++) {
        const [pt, off, sc, isLight] = puffSpecs[ci];
        const puff = markNamedPart(makeMesh(
            `sakura_canopy_puff_${ci + 1}`,
            ci % 2 === 0 ? puffGeoA : puffGeoB,
            isLight ? matPetalLight : matPetalMain
        ));
        puff.position.set(pt.x + off[0], pt.y + off[1], pt.z + off[2]);
        puff.scale.setScalar(sc);
        puff.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
        boughGroup.add(puff);
    }
    puffGeoA.dispose();
    puffGeoB.dispose();

    const flowerSpecs = [
        [mainCurve.getPoint(0.30), [0.1, 0.85, 0.5], 1.08, false],
        [mainCurve.getPoint(0.60), [0.15, 0.82, 0.55], 1.14, true],
        [subFront.getPoint(0.62), [0.25, 0.72, 0.65], 1.02, false],
        [subBack.getPoint(0.68), [-0.35, 0.78, -0.52], 1.06, true],
        [subUpper.getPoint(0.65), [0.3, 0.86, -0.35], 1.0, false],
        [mainCurve.getPoint(0.88), [0.55, 0.75, 0.35], 1.10, true]
    ];
    if (bloomDensity !== 'sparse') {
        flowerSpecs.push([subFront.getPoint(0.95), [0.35, 0.65, 0.68], 0.96, true]);
        flowerSpecs.push([subBack.getPoint(0.96), [-0.45, 0.75, -0.45], 0.94, false]);
        if (subCounter) {
            flowerSpecs.push([subCounter.getPoint(0.75), [-0.48, 0.78, 0.42], 1.02, false]);
        }
    }
    if (bloomDensity === 'lush') {
        flowerSpecs.push([mainCurve.getPoint(0.47), [-0.1, 0.92, -0.35], 1.06, false]);
        flowerSpecs.push([subUpper.getPoint(0.96), [0.42, 0.82, 0.32], 0.95, true]);
    }
    for (let fi = 0; fi < flowerSpecs.length; fi++) {
        const [pt, dir, sc, isLight] = flowerSpecs[fi];
        buildHeroBlossom(fi + 1, pt, dir, sc, isLight);
    }

    const budSpecs = [
        [mainCurve.getPoint(0.20), [0.2, 0.85, 0.45]],
        [subFront.getPoint(0.40), [0.15, 0.75, 0.65]],
        [subBack.getPoint(0.45), [-0.35, 0.8, -0.45]],
        [mainCurve.getPoint(0.80), [0.35, 0.85, -0.35]]
    ];
    if (bloomDensity !== 'sparse') {
        budSpecs.push([subUpper.getPoint(0.45), [0.2, 0.9, 0.2]]);
        if (subCounter) budSpecs.push([subCounter.getPoint(0.50), [-0.4, 0.8, 0.35]]);
    }
    if (bloomDensity === 'lush') {
        budSpecs.push([mainCurve.getPoint(0.98), [0.65, 0.72, 0.25]]);
    }
    for (let bi = 0; bi < budSpecs.length; bi++) {
        const [pt, dArr] = budSpecs[bi];
        const dir = new THREE.Vector3(dArr[0], dArr[1], dArr[2]).normalize();
        const bud = makeMesh(`sakura_bud_${bi + 1}`, budGeo, matBud);
        bud.position.set(pt.x - dir.x * 0.006 * S, pt.y - dir.y * 0.006 * S, pt.z - dir.z * 0.006 * S);
        bud.quaternion.setFromUnitVectors(upAxis, dir);
        boughGroup.add(bud);
    }

    const leafSpecs = [
        [mainCurve.getPoint(0.16), [-0.25, 0.75, 0.62], 1.05],
        [mainCurve.getPoint(0.45), [0.18, 0.65, -0.74], 1.0],
        [subFront.getPoint(0.52), [0.42, 0.55, 0.72], 0.92],
        [subBack.getPoint(0.58), [-0.55, 0.68, -0.48], 0.96],
        [subUpper.getPoint(0.55), [0.48, 0.72, -0.50], 0.90]
    ];
    if (bloomDensity !== 'sparse') {
        leafSpecs.push([mainCurve.getPoint(0.74), [0.25, 0.62, 0.74], 0.94]);
        if (subCounter) leafSpecs.push([subCounter.getPoint(0.60), [-0.62, 0.58, 0.52], 0.88]);
    }
    for (let li = 0; li < leafSpecs.length; li++) {
        const [pt, dArr, sc] = leafSpecs[li];
        const dir = new THREE.Vector3(dArr[0], dArr[1], dArr[2]).normalize();
        const leaf = makeMesh(`sakura_leaf_${li + 1}`, leafGeo, matLeaf);
        leaf.position.set(pt.x - dir.x * 0.008 * S, pt.y - dir.y * 0.008 * S, pt.z - dir.z * 0.008 * S);
        leaf.quaternion.setFromUnitVectors(upAxis, dir);
        leaf.rotateX(0.35);
        leaf.scale.setScalar(sc);
        boughGroup.add(leaf);
    }

    petalGeo.dispose();
    calyxGeo.dispose();
    stamenCoreGeo.dispose();
    budGeo.dispose();
    leafGeo.dispose();

    if (hasHangingLantern) {
        const hangPt = mainCurve.getPoint(0.56);
        const lanternGroup = makeGroup('sakura_chochin_lantern_group');
        boughGroup.add(lanternGroup);

        const lanternTopY = hangPt.y - 0.105 * S;
        const lanternCenterY = lanternTopY - L.lanternH * 0.5;
        const lanternBotY = lanternTopY - L.lanternH;

        makeStrutBetween(
            'chochin_silk_cord',
            [hangPt.x, hangPt.y + 0.01 * S, hangPt.z],
            [hangPt.x, lanternTopY + 0.015 * S, hangPt.z],
            0.0065 * S, matSilk, { parent: lanternGroup, embed: 0.012 * S }
        );

        const tieKnot = makeMesh('chochin_cord_knot', makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.08 }), matSilk);
        tieKnot.position.set(hangPt.x, hangPt.y, hangPt.z);
        lanternGroup.add(tieKnot);

        const hHalf = L.lanternH * 0.5;
        const bodyGeo = makeLatheProfile([
            [0, -hHalf],
            [L.rLantern * 0.62, -hHalf],
            [L.rLantern * 0.88, -hHalf * 0.68],
            [L.rLantern * 0.98, -hHalf * 0.34],
            [L.rLantern * 0.94, -hHalf * 0.16],
            [L.rLantern, 0],
            [L.rLantern * 0.94, hHalf * 0.16],
            [L.rLantern * 0.98, hHalf * 0.34],
            [L.rLantern * 0.88, hHalf * 0.68],
            [L.rLantern * 0.62, hHalf],
            [0, hHalf]
        ], lodSeg(16, 10));
        const lanternBody = markNamedPart(makeMesh('chochin_paper_body', bodyGeo, matLanternGlow));
        lanternBody.position.set(hangPt.x, lanternCenterY, hangPt.z);
        lanternGroup.add(lanternBody);

        const capGeo = makeLatheProfile([
            [0, -0.014 * S],
            [L.rLantern * 0.66, -0.014 * S],
            [L.rLantern * 0.68, 0.004 * S],
            [L.rLantern * 0.42, 0.016 * S],
            [0, 0.018 * S]
        ], lodSeg(12, 8));
        const topCap = makeMesh('chochin_cap_top', capGeo, matBrass);
        topCap.position.set(hangPt.x, lanternTopY + 0.004 * S, hangPt.z);
        const botCap = makeMesh('chochin_cap_bot', capGeo, matBrass);
        botCap.position.set(hangPt.x, lanternBotY - 0.004 * S, hangPt.z);
        botCap.rotation.x = Math.PI;
        lanternGroup.add(topCap, botCap);

        const tasselGeo = makeLatheProfile([
            [0, -0.085 * S],
            [0.016 * S, -0.082 * S],
            [0.011 * S, -0.028 * S],
            [0.014 * S, -0.010 * S],
            [0, 0.006 * S]
        ], lodSeg(10, 6));
        const tassel = makeMesh('chochin_silk_tassel', tasselGeo, matSilk);
        tassel.position.set(hangPt.x, lanternBotY - 0.014 * S, hangPt.z);
        lanternGroup.add(tassel);

        const crestMat = makeCanvasDecal('mat_chochin_crest', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
                bgColor: pal.lantern, primaryColor: pal.silk, accentColor: '#D4A24C', transparentBg: true
            });
        }, { width: 512, height: 512, roughness: 0.34, metalness: 0.08, clipCircle: true });
        mountSurfaceDecal('chochin_crest_front', lanternBody, crestMat, [L.rLantern * 1.15, L.rLantern * 1.15], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: lanternGroup
        });
        mountSurfaceDecal('chochin_crest_back', lanternBody, crestMat, [L.rLantern * 1.15, L.rLantern * 1.15], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: lanternGroup
        });
    }

    const perchPt = mainCurve.getPoint(0.44);
    addSocket('front_entry', animGroup, [anchorX, L.plinthH * 0.92, anchorZ + L.rPlinth * 1.15], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('familiar_perch', animGroup, [perchPt.x, perchPt.y + L.rBough * 0.72, perchPt.z], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(plinthGroup, { name: 'col_sakura_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(boughGroup, { name: 'col_sakura_bough', type: 'box', parentNode: animGroup, layer: 'foliage' });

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