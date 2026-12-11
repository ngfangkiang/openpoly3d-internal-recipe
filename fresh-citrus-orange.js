// Asset: fresh_citrus_orange | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Plump vinyl_chibi citrus orange with sculpted calyx, asymmetric leafy twig, morning dew, orchard sticker, and optional half-cut juicy slice.

export const meta = {
    id: 'fresh_citrus_orange',
    name: 'Fresh Citrus Orange',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['orange', 'citrus', 'fruit', 'food', 'pickup', 'produce', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'valencia', options: ['valencia', 'blood_orange', 'yuzu_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.03 },
        hasCutSlice: { type: 'boolean', group: 'structure', default: true },
        hasLeafTwig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Fresh Valencia Orange',
            values: { variety: 'valencia', accentColor: '', plumpness: 1.0, hasCutSlice: true, hasLeafTwig: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Market Tangerine',
            values: { variety: 'valencia', accentColor: '', plumpness: 1.12, hasCutSlice: false, hasLeafTwig: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Orchard Harvest',
            values: { variety: 'yuzu_gold', accentColor: '', plumpness: 1.06, hasCutSlice: true, hasLeafTwig: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Sunburst Glow Citrus',
            values: { variety: 'valencia', accentColor: '#FF9E2C', plumpness: 0.96, hasCutSlice: true, hasLeafTwig: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Plucked Blood Orange',
            values: { variety: 'blood_orange', accentColor: '', plumpness: 0.90, hasCutSlice: false, hasLeafTwig: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_apple_basket', 'citrus_juice_pitcher', 'honey_glazed_croissant', 'wooden_orchard_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        makeCurvedPatch, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['valencia', 'blood_orange', 'yuzu_gold'], 'valencia');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.85, 1.18, 1.0);
    const hasCutSlice = options.hasCutSlice !== undefined ? Boolean(options.hasCutSlice) : true;
    const hasLeafTwig = options.hasLeafTwig !== undefined ? Boolean(options.hasLeafTwig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, plumpness, hasCutSlice, hasLeafTwig, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        valencia: {
            rind: '#F27B1A',
            pulp: '#FF9A2E',
            pith: '#FFF2D6',
            leaf: '#3D8F3A',
            leafRib: '#67B856',
            stem: '#6E4726',
            stemCut: '#D4B07A',
            seed: '#FFF5DF',
            glow: '#FF9E2C'
        },
        blood_orange: {
            rind: '#D94A26',
            pulp: '#C81E42',
            pith: '#FFE3D8',
            leaf: '#2E6E3B',
            leafRib: '#539958',
            stem: '#5C3A21',
            stemCut: '#CFA876',
            seed: '#FDECD6',
            glow: '#FF3B6B'
        },
        yuzu_gold: {
            rind: '#F2B824',
            pulp: '#FFE055',
            pith: '#FFF8E2',
            leaf: '#56A846',
            leafRib: '#82CC64',
            stem: '#78522E',
            stemCut: '#DEC18A',
            seed: '#FFF9E8',
            glow: '#FFC83D'
        }
    };
    const pal = PALETTES[variety] || PALETTES.valencia;
    const pulpHex = resolveHex(accentColor, pal.pulp);
    const glowHex = resolveHex(accentColor, pal.glow);

    const rOrangeVal = 0.142 * S * plumpness;
    const orangeHVal = 0.270 * S / Math.sqrt(plumpness);
    const rSliceVal = 0.112 * S;
    const sliceHVal = 0.094 * S;
    const orangeXVal = hasCutSlice ? -0.068 * S : 0;
    const orangeZVal = hasCutSlice ? -0.025 * S : 0;
    const sliceAngVal = 0.36;
    const sliceDistVal = rOrangeVal + rSliceVal + 0.016 * S;

    const L = strictLayout({
        S,
        plumpness,
        hasCutSlice,
        hasLeafTwig,
        rOrange: rOrangeVal,
        orangeH: orangeHVal,
        orangeX: orangeXVal,
        orangeZ: orangeZVal,
        rSlice: rSliceVal,
        sliceH: sliceHVal,
        sliceX: orangeXVal + Math.cos(sliceAngVal) * sliceDistVal,
        sliceZ: orangeZVal + Math.sin(sliceAngVal) * sliceDistVal,
        rCalyxHub: 0.023 * S,
        rTwigBase: 0.011 * S,
        rTwigTip: 0.008 * S,
        twigHeight: 0.088 * S
    });

    const matRind = makeMat('mat_orange_rind', 'organic_skin', {
        color: pal.rind,
        roughness: 0.44,
        metalness: 0.02,
        microKind: 'cork',
        normalScale: 0.35,
        clearcoat: 0.16,
        clearcoatRoughness: 0.38,
        aoMode: 'warm'
    });
    const matPith = makeMat('mat_orange_pith', 'organic_skin', {
        color: pal.pith,
        roughness: 0.86,
        metalness: 0.0,
        aoMode: 'warm'
    });
    const matPulp = makeMat('mat_orange_pulp', 'emissive_core', {
        color: pulpHex,
        roughness: 0.12,
        metalness: 0.04,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.15 : 0.0,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    const matLeaf = makeMat('mat_orange_leaf', 'organic_skin', {
        color: pal.leaf,
        roughness: 0.52,
        metalness: 0.02,
        microKind: 'cloth_fold',
        normalScale: 0.25,
        aoMode: 'warm'
    });
    const matLeafRib = makeMat('mat_orange_leaf_rib', 'organic_skin', {
        color: pal.leafRib,
        roughness: 0.58,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matStem = makeMat('mat_orange_stem', 'wood_natural', {
        color: pal.stem,
        roughness: 0.84,
        metalness: 0.0,
        microKind: 'bark',
        normalScale: 0.45
    });
    const matStemCut = makeMat('mat_orange_stem_cut', 'wood_natural', {
        color: pal.stemCut,
        roughness: 0.78,
        metalness: 0.0
    });
    const matSeed = makeMat('mat_orange_seed', 'organic_skin', {
        color: pal.seed,
        roughness: 0.22,
        metalness: 0.02
    });
    const matDew = makeMat('mat_orange_dew', 'glass_clear', {
        color: '#FFFFFF',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.62,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matNectar = makeMat('mat_orange_nectar', 'emissive_core', {
        color: glowHex,
        roughness: 0.10,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matSticker = makeCanvasDecal('mat_orange_sticker', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.48;
        ctx.fillStyle = '#245934';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.75, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#F27B1A';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.11, rOuter * 0.22, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#3D8F3A';
        ctx.beginPath();
        ctx.ellipse(cx + w * 0.08, cy - h * 0.24, w * 0.07, h * 0.032, -0.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#245934';
        ctx.font = `bold ${Math.round(h * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ORCHARD', cx, cy + h * 0.12, w * 0.62);

        ctx.fillStyle = '#B85418';
        ctx.font = `bold ${Math.round(h * 0.11)}px sans-serif`;
        ctx.fillText('4012', cx, cy + h * 0.27, w * 0.45);
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.valencia;
        const pHex = rHex(applied.accentColor, p.pulp);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_orange_rind) matByName.mat_orange_rind.color.set(p.rind);
        if (matByName.mat_orange_pith) matByName.mat_orange_pith.color.set(p.pith);
        if (matByName.mat_orange_leaf) matByName.mat_orange_leaf.color.set(p.leaf);
        if (matByName.mat_orange_leaf_rib) matByName.mat_orange_leaf_rib.color.set(p.leafRib);
        if (matByName.mat_orange_stem) matByName.mat_orange_stem.color.set(p.stem);
        if (matByName.mat_orange_stem_cut) matByName.mat_orange_stem_cut.color.set(p.stemCut);
        if (matByName.mat_orange_seed) matByName.mat_orange_seed.color.set(p.seed);
        if (matByName.mat_orange_pulp) {
            matByName.mat_orange_pulp.color.set(pHex);
            setDayEmissive(matByName.mat_orange_pulp, gHex, 0.0);
            setNightEmissive(matByName.mat_orange_pulp, gHex, 1.15);
        }
        if (matByName.mat_orange_nectar) {
            matByName.mat_orange_nectar.color.set(gHex);
            setDayEmissive(matByName.mat_orange_nectar, gHex, 0.12);
            setNightEmissive(matByName.mat_orange_nectar, gHex, 1.35);
        }
    });

    const wholeGroup = makeGroup('orange_whole_group');
    wholeGroup.position.set(L.orangeX, 0, L.orangeZ);
    animGroup.add(wholeGroup);

    const orangeProfile = [
        [0, 0.009 * S],
        [L.rOrange * 0.16, 0.005 * S],
        [L.rOrange * 0.36, 0],
        [L.rOrange * 0.66, L.orangeH * 0.075],
        [L.rOrange * 0.89, L.orangeH * 0.21],
        [L.rOrange * 0.99, L.orangeH * 0.38],
        [L.rOrange * 1.00, L.orangeH * 0.50],
        [L.rOrange * 0.95, L.orangeH * 0.65],
        [L.rOrange * 0.81, L.orangeH * 0.80],
        [L.rOrange * 0.58, L.orangeH * 0.925],
        [L.rOrange * 0.30, L.orangeH * 0.985],
        [L.rOrange * 0.15, L.orangeH * 0.952],
        [0, L.orangeH * 0.942]
    ];

    const evalOrangeR = (yVal) => {
        for (let i = 2; i < orangeProfile.length - 2; i++) {
            const [r0, y0] = orangeProfile[i];
            const [r1, y1] = orangeProfile[i + 1];
            if (yVal >= y0 && yVal <= y1 && y1 > y0) {
                const u = (yVal - y0) / (y1 - y0);
                return r0 + (r1 - r0) * u;
            }
        }
        return L.rOrange * 0.85;
    };

    const rindGeo = makeLatheProfile(orangeProfile, 24);
    const rindMesh = markNamedPart(makeMesh('orange_rind_body', rindGeo, matRind));
    wholeGroup.add(rindMesh);
    rindGeo.dispose();

    const navelGeo = makeLatheProfile([
        [0, 0.005 * S],
        [L.rOrange * 0.13, 0.005 * S],
        [L.rOrange * 0.15, 0.011 * S],
        [0, 0.011 * S]
    ], 12);
    wholeGroup.add(makeMesh('orange_navel_dimple', navelGeo, matPith));
    navelGeo.dispose();

    const calyxHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.orangeH * 0.932],
        [L.rCalyxHub, L.orangeH * 0.948],
        [L.rCalyxHub * 0.86, L.orangeH * 0.992],
        [0, L.orangeH * 0.998]
    ], 12));
    wholeGroup.add(markNamedPart(makeMesh('orange_calyx_hub', calyxHubGeo, matLeaf)));
    calyxHubGeo.dispose();

    const sepalPts = [
        [-0.008 * S, 0],
        [-0.011 * S, 0.016 * S],
        [-0.005 * S, 0.032 * S],
        [0, 0.040 * S],
        [0.005 * S, 0.032 * S],
        [0.011 * S, 0.016 * S],
        [0.008 * S, 0]
    ];
    const sepalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sepalPts, 0.006 * S, 0.002 * S, {
        axis: 'y', cornerRadius: 0.0025 * S, cornerSegments: 2, bevelSegments: 2
    }));
    for (let i = 0; i < 5; i++) {
        const ang = (i * Math.PI * 2) / 5 + 0.18;
        const sepal = makeMesh(`orange_calyx_sepal_${i + 1}`, sepalGeo, matLeaf);
        sepal.position.set(
            Math.sin(ang) * L.rCalyxHub * 0.55,
            L.orangeH * 0.968,
            Math.cos(ang) * L.rCalyxHub * 0.55
        );
        sepal.rotation.set(0.24 + (rand() - 0.5) * 0.06, ang, (rand() - 0.5) * 0.06);
        wholeGroup.add(sepal);
    }
    sepalGeo.dispose();

    const stubGeo = makeLatheProfile([
        [0, L.orangeH * 0.945],
        [L.rTwigBase, L.orangeH * 0.945],
        [L.rTwigBase * 0.92, L.orangeH + 0.020 * S],
        [0, L.orangeH + 0.022 * S]
    ], 10);
    wholeGroup.add(makeMesh('orange_stem_stub', stubGeo, matStem));
    stubGeo.dispose();

    const nectarGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
    const nectarBead = makeMesh('orange_calyx_nectar_bead', nectarGeo, matNectar, false);
    nectarBead.position.set(L.rCalyxHub * 0.72, L.orangeH * 0.985, L.rCalyxHub * 0.65);
    nectarBead.scale.set(1.0, 0.78, 1.0);
    wholeGroup.add(nectarBead);
    nectarGeo.dispose();

    const dewGeo = new THREE.SphereGeometry(1, 10, 8);
    const dewSpecs = [
        [1, 0.74, 0.42, 0.0095],
        [2, 0.80, -0.58, 0.0078],
        [3, 0.66, 0.95, 0.0082],
        [4, 0.78, 2.25, 0.0085],
        [5, 0.69, -1.85, 0.0072]
    ];
    for (const [idx, yFrac, az, rDropNorm] of dewSpecs) {
        const yPos = L.orangeH * yFrac;
        const rSurf = evalOrangeR(yPos);
        const rDrop = rDropNorm * S;
        const drop = makeMesh(`orange_dew_drop_${idx}`, dewGeo, matDew, false);
        const rPlace = rSurf - rDrop * 0.32;
        drop.position.set(Math.sin(az) * rPlace, yPos, Math.cos(az) * rPlace);
        drop.scale.set(rDrop, rDrop * 0.88, rDrop);
        wholeGroup.add(drop);
    }
    dewGeo.dispose();

    mountSurfaceDecal('orange_orchard_sticker', rindMesh, matSticker, [0.058 * S, 0.058 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        offsetUV: [0.030 * S, 0.024 * S],
        parent: wholeGroup
    });

    if (L.hasLeafTwig) {
        const twigPts = [
            [0, L.orangeH * 0.955, 0],
            [-0.004 * S, L.orangeH + 0.032 * S, -0.003 * S],
            [-0.014 * S, L.orangeH + 0.062 * S, -0.008 * S],
            [-0.024 * S, L.orangeH + L.twigHeight, -0.012 * S]
        ];
        const twigGeo = makeTaperedTube(twigPts, [L.rTwigBase, L.rTwigBase * 0.92, L.rTwigTip * 1.05, L.rTwigTip], 12, 8);
        wholeGroup.add(markNamedPart(makeMesh('orange_stem_twig', twigGeo, matStem)));
        twigGeo.dispose();

        const cutCapGeo = makeLatheProfile([
            [0, 0],
            [L.rTwigTip * 0.94, 0],
            [L.rTwigTip * 0.82, 0.004 * S],
            [0, 0.004 * S]
        ], 10);
        const cutCap = makeMesh('orange_stem_cut_tip', cutCapGeo, matStemCut);
        cutCap.position.set(-0.024 * S, L.orangeH + L.twigHeight - 0.001 * S, -0.012 * S);
        cutCap.rotation.set(-0.18, 0, 0.34);
        wholeGroup.add(cutCap);
        cutCapGeo.dispose();

        const leafConfigs = [
            {
                tag: 'main',
                attach: [-0.008 * S, L.orangeH + 0.048 * S, -0.005 * S],
                yaw: 0.62,
                pitch: 0.24,
                roll: -0.14,
                leafW: 0.078 * S,
                leafL: 0.145 * S,
                hasDew: true
            },
            {
                tag: 'sub',
                attach: [-0.015 * S, L.orangeH + 0.064 * S, -0.009 * S],
                yaw: -2.18,
                pitch: 0.28,
                roll: 0.12,
                leafW: 0.056 * S,
                leafL: 0.102 * S,
                hasDew: false
            }
        ];

        for (const cfg of leafConfigs) {
            const leafGroup = makeGroup(`orange_leaf_${cfg.tag}_group`);
            leafGroup.position.set(cfg.attach[0], cfg.attach[1], cfg.attach[2]);
            leafGroup.rotation.set(cfg.pitch, cfg.yaw, cfg.roll);
            wholeGroup.add(leafGroup);

            const petioleLen = 0.026 * S;
            const petioleGeo = makeTaperedTube(
                [[0, 0, -0.005 * S], [0, 0.003 * S, petioleLen * 0.55], [0, 0.002 * S, petioleLen + 0.012 * S]],
                [0.0055 * S, 0.0042 * S, 0.0034 * S],
                8, 6
            );
            leafGroup.add(makeMesh(`orange_leaf_${cfg.tag}_petiole`, petioleGeo, matLeafRib));
            petioleGeo.dispose();

            const bladeGeo = makeCurvedPatch(cfg.leafW, cfg.leafL, 0.0065 * S, 0.28, 0.42, {
                segX: 8, segY: 10, oval: 0.92
            });
            const blade = markNamedPart(makeMesh(`orange_leaf_${cfg.tag}_blade`, bladeGeo, matLeaf));
            blade.rotation.set(Math.PI * 0.5, 0, 0);
            blade.position.set(0, 0.003 * S, petioleLen + cfg.leafL * 0.48);
            leafGroup.add(blade);
            bladeGeo.dispose();

            const ribGeo = makeTaperedTube([
                [0, 0.002 * S, petioleLen],
                [0, 0.0055 * S, petioleLen + cfg.leafL * 0.46],
                [0, -0.001 * S, petioleLen + cfg.leafL * 0.88]
            ], [0.0040 * S, 0.0032 * S, 0.0014 * S], 10, 6);
            leafGroup.add(makeMesh(`orange_leaf_${cfg.tag}_midrib`, ribGeo, matLeafRib));
            ribGeo.dispose();

            if (cfg.hasDew) {
                const leafDewGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
                const leafDew = makeMesh('orange_leaf_main_dew', leafDewGeo, matDew, false);
                leafDew.position.set(cfg.leafW * 0.18, 0.007 * S, petioleLen + cfg.leafL * 0.56);
                leafDew.scale.set(1.0, 0.72, 1.0);
                leafGroup.add(leafDew);
                leafDewGeo.dispose();
            }
        }
    }

    let sliceGroup = null;
    if (L.hasCutSlice) {
        sliceGroup = makeGroup('orange_cut_slice_group');
        sliceGroup.position.set(L.sliceX, 0, L.sliceZ);
        sliceGroup.rotation.y = 0.25;
        animGroup.add(sliceGroup);

        const bowlGeo = makeLatheProfile([
            [0, 0],
            [L.rSlice * 0.56, 0],
            [L.rSlice * 0.86, L.sliceH * 0.34],
            [L.rSlice * 0.98, L.sliceH * 0.72],
            [L.rSlice, L.sliceH],
            [L.rSlice * 0.89, L.sliceH],
            [L.rSlice * 0.87, L.sliceH - 0.012 * S],
            [0, L.sliceH - 0.012 * S]
        ], 22);
        sliceGroup.add(markNamedPart(makeMesh('slice_rind_bowl', bowlGeo, matRind)));
        bowlGeo.dispose();

        const pithBedGeo = makeLatheProfile([
            [0, L.sliceH - 0.018 * S],
            [L.rSlice * 0.875, L.sliceH - 0.018 * S],
            [L.rSlice * 0.875, L.sliceH + 0.006 * S],
            [0, L.sliceH + 0.006 * S]
        ], 22);
        sliceGroup.add(markNamedPart(makeMesh('slice_pith_bed', pithBedGeo, matPith)));
        pithBedGeo.dispose();

        const coreGeo = makeLatheProfile([
            [0, L.sliceH],
            [0.013 * S, L.sliceH],
            [0.011 * S, L.sliceH + 0.018 * S],
            [0, L.sliceH + 0.019 * S]
        ], 12);
        sliceGroup.add(makeMesh('slice_pith_core', coreGeo, matPith));
        coreGeo.dispose();

        const segCount = 8;
        const halfArc = (Math.PI / segCount) * 0.78;
        const rInner = 0.019 * S;
        const rOuter = L.rSlice * 0.80;
        const wedgePts = [
            [Math.sin(-halfArc) * rInner, Math.cos(-halfArc) * rInner],
            [Math.sin(-halfArc) * rOuter, Math.cos(-halfArc) * rOuter],
            [Math.sin(-halfArc * 0.45) * (rOuter * 1.03), Math.cos(-halfArc * 0.45) * (rOuter * 1.03)],
            [0, rOuter * 1.04],
            [Math.sin(halfArc * 0.45) * (rOuter * 1.03), Math.cos(halfArc * 0.45) * (rOuter * 1.03)],
            [Math.sin(halfArc) * rOuter, Math.cos(halfArc) * rOuter],
            [Math.sin(halfArc) * rInner, Math.cos(halfArc) * rInner]
        ];
        const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, 0.012 * S, 0.003 * S, {
            axis: 'y', cornerRadius: 0.006 * S, cornerSegments: 2, bevelSegments: 2
        }));
        for (let i = 0; i < segCount; i++) {
            const ang = (i * Math.PI * 2) / segCount;
            const wedge = makeMesh(`slice_pulp_wedge_${i + 1}`, wedgeGeo, matPulp);
            wedge.position.set(0, L.sliceH + 0.010 * S, 0);
            wedge.rotation.y = ang;
            sliceGroup.add(wedge);
        }
        wedgeGeo.dispose();

        const seedGeo = makeLatheProfile([
            [0, -0.008 * S],
            [0.0042 * S, -0.004 * S],
            [0.0052 * S, 0.001 * S],
            [0.0028 * S, 0.006 * S],
            [0, 0.0085 * S]
        ], 10);
        const seedWedges = [0, 3, 5];
        for (let si = 0; si < seedWedges.length; si++) {
            const ang = (seedWedges[si] * Math.PI * 2) / segCount;
            const rSeedPos = 0.036 * S;
            const seedMesh = makeMesh(`slice_seed_${si + 1}`, seedGeo, matSeed);
            seedMesh.position.set(Math.sin(ang) * rSeedPos, L.sliceH + 0.016 * S, Math.cos(ang) * rSeedPos);
            seedMesh.rotation.set(Math.PI * 0.5, ang + 0.15, 0);
            sliceGroup.add(seedMesh);
        }
        seedGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.orangeH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(wholeGroup, { name: 'col_orange_whole', type: 'sphere', parentNode: animGroup, layer: 'pickup' });
    if (sliceGroup) {
        addAutoCollider(sliceGroup, { name: 'col_orange_slice', type: 'box', parentNode: animGroup, layer: 'pickup' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}