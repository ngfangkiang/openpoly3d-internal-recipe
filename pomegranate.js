// Asset: pomegranate | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Plump vinyl-chibi whole pomegranate with 6-point calyx crown, dew drops, optional sliced ruby-aril wedge, and curved botanical leaf sprig.

export const meta = {
    id: 'pomegranate',
    name: 'Ruby Pomegranate',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['pomegranate', 'fruit', 'food', 'produce', 'culinary', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson', options: ['crimson', 'golden_blush', 'royal_garnet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasCutWedge: { type: 'boolean', group: 'structure', default: true },
        hasLeafSprig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orchard Crimson', values: { colorway: 'crimson', accentColor: '', plumpness: 1.0, hasCutWedge: true, hasLeafSprig: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Whole Harvest Fruit', values: { colorway: 'golden_blush', accentColor: '', plumpness: 0.85, hasCutWedge: false, hasLeafSprig: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Royal Market Display', values: { colorway: 'royal_garnet', accentColor: '', plumpness: 1.15, hasCutWedge: true, hasLeafSprig: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Jewel Arils', values: { colorway: 'royal_garnet', accentColor: '#FF3B6B', plumpness: 1.05, hasCutWedge: true, hasLeafSprig: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sunlit Sprig Fruit', values: { colorway: 'golden_blush', accentColor: '#FF5E7E', plumpness: 0.95, hasCutWedge: false, hasLeafSprig: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['fig_fruit_cluster', 'wooden_fruit_bowl', 'honey_jar_dipper', 'artisan_bread_loaf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson', 'golden_blush', 'royal_garnet'], 'crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.85, 1.18, 1.0);
    const hasCutWedge = options.hasCutWedge !== undefined ? Boolean(options.hasCutWedge) : true;
    const hasLeafSprig = options.hasLeafSprig !== undefined ? Boolean(options.hasLeafSprig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, plumpness, hasCutWedge, hasLeafSprig, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        crimson: { rind: '#B82538', crown: '#8E1D2C', aril: '#D91642', pith: '#F4E3C1', leaf: '#3B7A3E' },
        golden_blush: { rind: '#D95B43', crown: '#A63A29', aril: '#E62E4D', pith: '#FAF0D7', leaf: '#4E8C44' },
        royal_garnet: { rind: '#871832', crown: '#611024', aril: '#C91246', pith: '#EED9B7', leaf: '#2E693A' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson;
    const arilHex = resolveHex(accentColor, pal.aril);

    const L = strictLayout({
        S,
        rBody: 0.142 * S * plumpness,
        bodyH: 0.238 * S,
        rNeck: 0.044 * S,
        crownH: 0.056 * S,
        rWedge: 0.096 * S,
        wedgeDepth: 0.088 * S,
        wedgeX: (0.142 * plumpness + 0.072) * S,
        wedgeZ: 0.095 * S,
        rAril: 0.0145 * S,
        rDew: 0.0085 * S
    });

    const matRind = makeMat('mat_pomegranate_rind', 'organic_skin', {
        color: pal.rind, roughness: 0.44, metalness: 0.03, aoMode: 'warm', microKind: 'leather'
    });
    const matCrown = makeMat('mat_pomegranate_crown', 'secondary_trim', {
        color: pal.crown, roughness: 0.58, metalness: 0.02, aoMode: 'warm', microKind: 'leather'
    });
    const matCalyxInner = makeMat('mat_pomegranate_calyx_inner', 'organic_skin', {
        color: '#523424', roughness: 0.88, metalness: 0.0, aoMode: 'warm'
    });
    const matStamen = makeMat('mat_pomegranate_stamen', 'wood_natural', {
        color: '#9C7644', roughness: 0.80, metalness: 0.0
    });
    const matPith = makeMat('mat_pomegranate_pith', 'organic_skin', {
        color: pal.pith, roughness: 0.84, metalness: 0.0, aoMode: 'warm'
    });
    const matAril = makeMat('mat_pomegranate_aril', 'emissive_core', {
        color: arilHex, roughness: 0.10, metalness: 0.08, clearcoat: 0.85, clearcoatRoughness: 0.08,
        emissive: arilHex, emissiveIntensity: nightMode ? 1.25 : 0.08,
        dayEmissive: arilHex, dayEmissiveIntensity: 0.08,
        nightEmissive: arilHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matWood = makeMat('mat_pomegranate_twig', 'wood_natural', {
        color: '#6E4726', roughness: 0.78, metalness: 0.02, microKind: 'bark'
    });
    const matLeaf = makeMat('mat_pomegranate_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.36, metalness: 0.04, aoMode: 'warm'
    });
    const matLeafVein = makeMat('mat_pomegranate_leaf_vein', 'secondary_trim', {
        color: '#6EA352', roughness: 0.52, metalness: 0.02
    });
    const matDew = makeMat('mat_pomegranate_dew', 'glass_clear', {
        color: '#E8F8FF', roughness: 0.06, metalness: 0.05,
        transparent: true, opacity: 0.55, side: THREE.FrontSide, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson;
        const aHex = rHex(applied.accentColor, p.aril);
        if (matByName.mat_pomegranate_rind) matByName.mat_pomegranate_rind.color.set(p.rind);
        if (matByName.mat_pomegranate_crown) matByName.mat_pomegranate_crown.color.set(p.crown);
        if (matByName.mat_pomegranate_pith) matByName.mat_pomegranate_pith.color.set(p.pith);
        if (matByName.mat_pomegranate_leaf) matByName.mat_pomegranate_leaf.color.set(p.leaf);
        if (matByName.mat_pomegranate_aril) {
            matByName.mat_pomegranate_aril.color.set(aHex);
            setDayEmissive(matByName.mat_pomegranate_aril, aHex, 0.08);
            setNightEmissive(matByName.mat_pomegranate_aril, aHex, 1.25);
        }
    });

    const evalBodyR = (u) => {
        const t = Math.max(0, Math.min(1, u));
        return L.rBody * (0.38 + 0.62 * Math.sin(Math.pow(t, 0.84) * Math.PI));
    };

    const bodyProfile = [
        [0, 0.004 * S],
        [L.rBody * 0.44, 0.004 * S],
        [L.rBody * 0.72, L.bodyH * 0.12],
        [L.rBody * 0.94, L.bodyH * 0.28],
        [L.rBody * 1.00, L.bodyH * 0.48],
        [L.rBody * 0.96, L.bodyH * 0.68],
        [L.rBody * 0.80, L.bodyH * 0.84],
        [L.rBody * 0.52, L.bodyH * 0.95],
        [L.rNeck * 1.06, L.bodyH * 0.99],
        [L.rNeck * 0.92, L.bodyH],
        [0, L.bodyH]
    ];
    const bodyGeo = makeLatheProfile(bodyProfile, 24);
    const bodyMesh = markNamedPart(makeMesh('pomegranate_body', bodyGeo, matRind));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const baseNubGeo = makeLatheProfile([
        [0, 0],
        [L.rBody * 0.22, 0],
        [L.rBody * 0.28, 0.012 * S],
        [0, 0.014 * S]
    ], 12);
    animGroup.add(makeMesh('pomegranate_base_stem_nub', baseNubGeo, matWood));
    baseNubGeo.dispose();

    const crownNeckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyH - 0.014 * S],
        [L.rNeck * 1.02, L.bodyH - 0.014 * S],
        [L.rNeck * 0.88, L.bodyH + L.crownH * 0.35],
        [L.rNeck * 1.18, L.bodyH + L.crownH * 0.85],
        [L.rNeck * 1.02, L.bodyH + L.crownH],
        [L.rNeck * 0.68, L.bodyH + L.crownH * 0.65],
        [0, L.bodyH + L.crownH * 0.58]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('pomegranate_crown_neck', crownNeckGeo, matCrown)));
    crownNeckGeo.dispose();

    const calyxInnerGeo = makeLatheProfile([
        [0, L.bodyH + L.crownH * 0.48],
        [L.rNeck * 0.72, L.bodyH + L.crownH * 0.52],
        [L.rNeck * 0.66, L.bodyH + L.crownH * 0.74],
        [0, L.bodyH + L.crownH * 0.70]
    ], 16);
    animGroup.add(makeMesh('pomegranate_calyx_inner', calyxInnerGeo, matCalyxInner));
    calyxInnerGeo.dispose();

    const petalPts = [
        [-0.022 * S, 0],
        [0.022 * S, 0],
        [0.013 * S, 0.032 * S],
        [0, 0.054 * S],
        [-0.013 * S, 0.032 * S]
    ];
    const petalGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(petalPts, 0.011 * S, 0.003 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.003 * S })
    );
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.18;
        const petal = makeMesh(`pomegranate_calyx_petal_${i + 1}`, petalGeo, matCrown);
        const rMount = L.rNeck * 0.96;
        petal.position.set(Math.cos(ang) * rMount, L.bodyH + L.crownH * 0.78, Math.sin(ang) * rMount);
        petal.rotation.order = 'YXZ';
        petal.rotation.y = -ang + Math.PI * 0.5;
        petal.rotation.x = 0.46 + (rand() - 0.5) * 0.14;
        petal.rotation.z = (rand() - 0.5) * 0.10;
        const pScale = 0.92 + rand() * 0.18;
        petal.scale.set(pScale, pScale, 1.0);
        animGroup.add(petal);
    }
    petalGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.35;
        const rBase = L.rNeck * 0.28;
        const rTip = L.rNeck * 0.44;
        const stGeo = makeTaperedTube(
            [
                [Math.cos(ang) * rBase, L.bodyH + L.crownH * 0.62, Math.sin(ang) * rBase],
                [Math.cos(ang) * rTip, L.bodyH + L.crownH * 0.92 + rand() * 0.010 * S, Math.sin(ang) * rTip]
            ],
            [0.0042 * S, 0.0022 * S],
            5, 6
        );
        animGroup.add(makeMesh(`pomegranate_stamen_${i + 1}`, stGeo, matStamen));
        stGeo.dispose();
    }

    const dewGeo = new THREE.SphereGeometry(L.rDew, 10, 8);
    const dewPlacements = [
        [0.64, 0.52, 1.10],
        [0.74, -0.78, 0.85],
        [0.58, 2.35, 0.95]
    ];
    for (let i = 0; i < dewPlacements.length; i++) {
        const [uH, az, sc] = dewPlacements[i];
        const rSurf = evalBodyR(uH) - L.rDew * 0.32 * sc;
        const dew = makeMesh(`pomegranate_dew_${i + 1}`, dewGeo, matDew, false);
        dew.position.set(Math.cos(az) * rSurf, L.bodyH * uH, Math.sin(az) * rSurf);
        dew.scale.set(sc, sc * 0.78, sc);
        animGroup.add(dew);
    }
    dewGeo.dispose();

    if (hasCutWedge) {
        const wedgeGroup = makeGroup('pomegranate_wedge_group');
        wedgeGroup.position.set(L.wedgeX, 0, L.wedgeZ);
        wedgeGroup.rotation.y = -0.58;
        animGroup.add(wedgeGroup);

        const rindPts = [];
        const arcSegs = 12;
        for (let i = 0; i <= arcSegs; i++) {
            const a = -Math.PI * 0.44 + (i / arcSegs) * Math.PI * 0.88;
            rindPts.push([Math.sin(a) * L.rWedge, L.rWedge - Math.cos(a) * L.rWedge]);
        }
        rindPts.push([Math.sin(Math.PI * 0.44) * (L.rWedge - 0.015 * S), L.rWedge * 0.94]);
        rindPts.push([0, L.rWedge * 0.72]);
        rindPts.push([-Math.sin(Math.PI * 0.44) * (L.rWedge - 0.015 * S), L.rWedge * 0.94]);

        const rindGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(rindPts, L.wedgeDepth, 0.006 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.004 * S })
        );
        wedgeGroup.add(markNamedPart(makeMesh('wedge_outer_rind', rindGeo, matRind)));
        rindGeo.dispose();

        const pithR = L.rWedge - 0.015 * S;
        const pithPts = [];
        for (let i = 0; i <= 10; i++) {
            const a = -Math.PI * 0.40 + (i / 10) * Math.PI * 0.80;
            pithPts.push([Math.sin(a) * pithR, L.rWedge - Math.cos(a) * pithR + 0.004 * S]);
        }
        pithPts.push([0, L.rWedge * 0.78]);

        const pithGeo = makeBeveledExtrude(pithPts, L.wedgeDepth - 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
        wedgeGroup.add(markNamedPart(makeMesh('wedge_cream_pith', pithGeo, matPith)));
        pithGeo.dispose();

        const memGeo = makeRoundedBox(0.009 * S, L.rWedge * 0.62, L.wedgeDepth - 0.020 * S, 0.003 * S, 1, 2.2);
        const memCenter = makeMesh('wedge_membrane_center', memGeo, matPith);
        memCenter.position.set(0, L.rWedge * 0.56, 0);
        memCenter.rotation.z = 0.06;
        wedgeGroup.add(memCenter);
        memGeo.dispose();

        const rimMemGeo = makeRoundedBox(L.rWedge * 1.32, 0.011 * S, 0.010 * S, 0.003 * S, 1, 2.2);
        const rimMem = makeMesh('wedge_membrane_cross', rimMemGeo, matPith);
        rimMem.position.set(0, L.rWedge * 0.80, -0.008 * S);
        wedgeGroup.add(rimMem);
        rimMemGeo.dispose();

        const arilBaseGeo = new THREE.IcosahedronGeometry(L.rAril, 1);
        const arilGeo = makeFaceted(arilBaseGeo, true);
        const arilPositions = [
            [-0.048, 0.088, 0.018], [-0.026, 0.086, 0.022], [-0.038, 0.072, -0.004],
            [-0.018, 0.068, 0.002], [-0.056, 0.082, -0.014], [-0.028, 0.084, -0.020],
            [0.024, 0.086, 0.020], [0.046, 0.088, 0.014], [0.036, 0.070, -0.002],
            [0.016, 0.068, 0.006], [0.054, 0.080, -0.016], [0.026, 0.082, -0.020]
        ];
        for (let i = 0; i < arilPositions.length; i++) {
            const [ax, ay, az] = arilPositions[i];
            const aril = makeMesh(`wedge_aril_${i + 1}`, arilGeo, matAril);
            aril.position.set(ax * S, ay * S, az * S);
            aril.rotation.set(rand() * 2.4, rand() * 2.4, rand() * 2.4);
            const sX = 0.88 + rand() * 0.28;
            const sY = 0.95 + rand() * 0.25;
            const sZ = 0.85 + rand() * 0.25;
            aril.scale.set(sX, sY, sZ);
            wedgeGroup.add(aril);
        }

        const loosePositions = [
            [L.wedgeX - 0.092 * S, L.rAril * 0.84, L.wedgeZ + 0.082 * S],
            [L.wedgeX - 0.062 * S, L.rAril * 0.82, L.wedgeZ + 0.105 * S],
            [L.wedgeX + 0.028 * S, L.rAril * 0.84, L.wedgeZ + 0.098 * S]
        ];
        for (let i = 0; i < loosePositions.length; i++) {
            const [lx, ly, lz] = loosePositions[i];
            const loose = makeMesh(`loose_aril_${i + 1}`, arilGeo, matAril);
            loose.position.set(lx, ly, lz);
            loose.rotation.set(rand() * 2.0, rand() * 2.0, rand() * 2.0);
            loose.scale.set(1.05, 0.86, 0.96);
            animGroup.add(loose);
        }
        arilGeo.dispose();
    }

    if (hasLeafSprig) {
        const sprigGroup = makeGroup('pomegranate_leaf_sprig');
        animGroup.add(sprigGroup);

        const twigPts = [
            [-L.rBody * 0.56, L.bodyH * 0.72, -L.rBody * 0.42],
            [-L.rBody * 0.88, L.bodyH * 0.86, -L.rBody * 0.62],
            [-L.rBody * 1.24, L.bodyH * 0.96, -L.rBody * 0.50],
            [-L.rBody * 1.56, L.bodyH * 0.90, -L.rBody * 0.26]
        ];
        const twigGeo = makeTaperedTube(twigPts, [0.011 * S, 0.0085 * S, 0.006 * S, 0.004 * S], 10, 7);
        sprigGroup.add(markNamedPart(makeMesh('sprig_wood_twig', twigGeo, matWood)));
        twigGeo.dispose();

        const leafPts = [
            [0, 0],
            [0.022 * S, 0.026 * S],
            [0.025 * S, 0.062 * S],
            [0.012 * S, 0.096 * S],
            [0, 0.114 * S],
            [-0.012 * S, 0.096 * S],
            [-0.025 * S, 0.062 * S],
            [-0.022 * S, 0.026 * S]
        ];
        const leafGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(leafPts, 0.005 * S, 0.0018 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.003 * S })
        );
        const veinGeo = makeTaperedTube([[0, 0.006 * S, 0.0038 * S], [0, 0.098 * S, 0.0032 * S]], [0.0026 * S, 0.0011 * S], 6, 5);

        const leafConfigs = [
            { pos: twigPts[1], rot: [-0.95, 0.72, 0.55], sc: 1.05 },
            { pos: twigPts[2], rot: [-1.18, -0.35, 0.95], sc: 0.94 },
            { pos: twigPts[3], rot: [-1.05, 0.25, 1.28], sc: 0.82 }
        ];
        for (let i = 0; i < leafConfigs.length; i++) {
            const cfg = leafConfigs[i];
            const holder = makeGroup(`sprig_leaf_holder_${i + 1}`);
            holder.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
            holder.rotation.set(
                cfg.rot[0] + (rand() - 0.5) * 0.08,
                cfg.rot[1] + (rand() - 0.5) * 0.08,
                cfg.rot[2] + (rand() - 0.5) * 0.08
            );
            holder.scale.setScalar(cfg.sc);
            holder.add(makeMesh(`sprig_leaf_${i + 1}`, leafGeo, matLeaf));
            holder.add(makeMesh(`sprig_leaf_vein_${i + 1}`, veinGeo, matLeafVein));
            sprigGroup.add(holder);
        }
        leafGeo.dispose();
        veinGeo.dispose();

        const budGeo = makeLatheProfile([
            [0, 0],
            [0.007 * S, 0.004 * S],
            [0.016 * S, 0.018 * S],
            [0.013 * S, 0.032 * S],
            [0, 0.039 * S]
        ], 10);
        const budMesh = makeMesh('sprig_blossom_bud', budGeo, matRind);
        budMesh.position.set(twigPts[2][0] + 0.006 * S, twigPts[2][1] + 0.004 * S, twigPts[2][2] - 0.008 * S);
        budMesh.rotation.set(-0.35, 0.2, 0.42);
        sprigGroup.add(budMesh);
        budGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pomegranate_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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