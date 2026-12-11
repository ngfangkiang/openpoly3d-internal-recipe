// Asset: pineapple | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi tropical pineapple pickup with spiral fruitlet bosses, layered sword-leaf crown, teak platter, juicy cut wedge, twine hang-tag decal, and night nectar dew.

export const meta = {
    id: 'pineapple',
    name: 'Tropical Pineapple',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['pineapple', 'fruit', 'tropical', 'food', 'pickup', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        ripeness: { type: 'select', group: 'style', default: 'golden', options: ['golden', 'green_fresh', 'sunset_ripe'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.27, min: 0.22, max: 0.34, step: 0.02 },
        crownTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasSliceAndPlatter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Golden Harvest',
            values: { ripeness: 'golden', accentColor: '', bodyHeight: 0.27, crownTiers: 3, hasSliceAndPlatter: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Green Fruit',
            values: { ripeness: 'green_fresh', accentColor: '', bodyHeight: 0.22, crownTiers: 2, hasSliceAndPlatter: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Royal Feast Platter',
            values: { ripeness: 'sunset_ripe', accentColor: '', bodyHeight: 0.34, crownTiers: 4, hasSliceAndPlatter: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Moonlit Nectar Glow',
            values: { ripeness: 'golden', accentColor: '#FF9E2C', bodyHeight: 0.29, crownTiers: 3, hasSliceAndPlatter: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Sunset Crown',
            values: { ripeness: 'sunset_ripe', accentColor: '#C93B4B', bodyHeight: 0.30, crownTiers: 4, hasSliceAndPlatter: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tropical_coconut_drink', 'mango_basket', 'banana_bunch', 'watermelon_wedge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const ripeness = pick(options.ripeness, ['golden', 'green_fresh', 'sunset_ripe'], 'golden');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeightRaw = clamp(options.bodyHeight, 0.22, 0.34, 0.27);
    const crownTiers = clampInt(options.crownTiers, 2, 4, 3);
    const hasSliceAndPlatter = options.hasSliceAndPlatter !== undefined ? Boolean(options.hasSliceAndPlatter) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ ripeness, accentColor, bodyHeight: bodyHeightRaw, crownTiers, hasSliceAndPlatter, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        golden: {
            rind: '#E5A124',
            eye: '#9E5816',
            leafOuter: '#2E7D3E',
            leafInner: '#63B848',
            flesh: '#FFE047',
            core: '#FFF3A8',
            dew: '#FFAE2B',
            tagAccent: '#D95338'
        },
        green_fresh: {
            rind: '#A6B832',
            eye: '#667521',
            leafOuter: '#246B38',
            leafInner: '#58AD45',
            flesh: '#F7E868',
            core: '#FFF7BA',
            dew: '#A8F048',
            tagAccent: '#2F8A56'
        },
        sunset_ripe: {
            rind: '#E07A22',
            eye: '#873C14',
            leafOuter: '#2A6E3B',
            leafInner: '#78BF40',
            flesh: '#FFD233',
            core: '#FFE994',
            dew: '#FF7B29',
            tagAccent: '#C93B4B'
        }
    };
    const pal = PALETTES[ripeness] || PALETTES.golden;
    const dewHex = resolveHex(accentColor, pal.dew);
    const tagAccentHex = resolveHex(accentColor, pal.tagAccent);

    const platterH = hasSliceAndPlatter ? 0.028 * S : 0;
    const baseY = hasSliceAndPlatter ? platterH - 0.008 * S : 0;
    const bodyH = bodyHeightRaw * S;
    const rBody = 0.118 * S * (0.92 + 0.08 * (bodyHeightRaw / 0.27));
    const L = strictLayout({
        S,
        platterH,
        rPlatter: 0.215 * S,
        baseY,
        bodyH,
        rBody,
        crownBaseY: baseY + bodyH - 0.014 * S,
        rCrownCollar: rBody * 0.42,
        rDew: 0.0085 * S,
        tagW: 0.056 * S,
        tagH: 0.044 * S,
        tagD: 0.007 * S,
        wedgeR: 0.092 * S,
        wedgeThick: 0.028 * S
    });

    const matRind = makeMat('mat_pineapple_rind', 'organic_skin', {
        color: pal.rind,
        roughness: 0.54,
        metalness: 0.02,
        aoMode: 'warm',
        microKind: 'scales',
        normalScale: 0.55
    });
    const matEye = makeMat('mat_pineapple_eye', 'secondary_trim', {
        color: pal.eye,
        roughness: 0.72,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matLeafOuter = makeMat('mat_pineapple_leaf_outer', 'primary_surface', {
        color: pal.leafOuter,
        roughness: 0.44,
        metalness: 0.04,
        aoMode: 'warm'
    });
    const matLeafInner = makeMat('mat_pineapple_leaf_inner', 'primary_surface', {
        color: pal.leafInner,
        roughness: 0.36,
        metalness: 0.04,
        aoMode: 'warm'
    });
    const matFlesh = makeMat('mat_pineapple_flesh', 'organic_skin', {
        color: pal.flesh,
        roughness: 0.16,
        metalness: 0.04,
        clearcoat: 0.45,
        clearcoatRoughness: 0.18,
        aoMode: 'warm'
    });
    const matCore = makeMat('mat_pineapple_core', 'organic_skin', {
        color: pal.core,
        roughness: 0.26,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matPlatter = makeMat('mat_platter_wood', 'wood_natural', {
        color: '#8F5C34',
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matTwine = makeMat('mat_twine_cord', 'cloth_accent', {
        color: '#C7A36B',
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_brass_eyelet', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matTagBoard = makeMat('mat_market_tag_board', 'wood_natural', {
        color: '#FFF4DC',
        roughness: 0.76,
        metalness: 0.0
    });
    const matDew = makeMat('mat_nectar_dew', 'emissive_core', {
        color: dewHex,
        roughness: 0.10,
        metalness: 0.06,
        emissive: dewHex,
        emissiveIntensity: nightMode ? 1.35 : 0.0,
        dayEmissive: dewHex,
        dayEmissiveIntensity: 0.0,
        nightEmissive: dewHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_pineapple_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF4DC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = tagAccentHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = tagAccentHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.34, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFE047';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.34, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4A2B14';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH', w * 0.5, h * 0.74, w - 44);
    }, { width: 256, height: 200, roughness: 0.66, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.ripeness] || PALETTES.golden;
        const dHex = rHex(applied.accentColor, p.dew);
        if (matByName.mat_pineapple_rind) matByName.mat_pineapple_rind.color.set(p.rind);
        if (matByName.mat_pineapple_eye) matByName.mat_pineapple_eye.color.set(p.eye);
        if (matByName.mat_pineapple_leaf_outer) matByName.mat_pineapple_leaf_outer.color.set(p.leafOuter);
        if (matByName.mat_pineapple_leaf_inner) matByName.mat_pineapple_leaf_inner.color.set(p.leafInner);
        if (matByName.mat_pineapple_flesh) matByName.mat_pineapple_flesh.color.set(p.flesh);
        if (matByName.mat_pineapple_core) matByName.mat_pineapple_core.color.set(p.core);
        if (matByName.mat_nectar_dew) {
            matByName.mat_nectar_dew.color.set(dHex);
            setDayEmissive(matByName.mat_nectar_dew, dHex, 0.0);
            setNightEmissive(matByName.mat_nectar_dew, dHex, 1.35);
        }
    });

    const evalBodyR = (yRel) => {
        const u = Math.max(0, Math.min(1, yRel / L.bodyH));
        return L.rBody * (0.56 + 0.44 * Math.sin(Math.pow(u, 0.86) * Math.PI * 0.88 + 0.18));
    };

    const fruitOffsetX = hasSliceAndPlatter ? -0.036 * S : 0;
    const fruitOffsetZ = hasSliceAndPlatter ? -0.022 * S : 0;

    if (hasSliceAndPlatter) {
        const platterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rPlatter * 0.84, 0],
            [L.rPlatter * 0.90, 0.008 * S],
            [L.rPlatter, 0.015 * S],
            [L.rPlatter, L.platterH],
            [L.rPlatter * 0.93, L.platterH + 0.006 * S],
            [L.rPlatter * 0.86, L.platterH],
            [0, L.platterH]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('pineapple_teak_platter', platterGeo, matPlatter)));
        platterGeo.dispose();
    }

    const fruitGroup = makeGroup('pineapple_fruit_group');
    fruitGroup.position.set(fruitOffsetX, 0, fruitOffsetZ);
    animGroup.add(fruitGroup);

    const bodyPairs = [[0, L.baseY]];
    for (let i = 0; i <= 10; i++) {
        const yRel = (i / 10) * L.bodyH;
        bodyPairs.push([evalBodyR(yRel), L.baseY + yRel]);
    }
    bodyPairs.push([0, L.baseY + L.bodyH]);
    const bodyGeo = makeLatheProfile(bodyPairs, 20);
    const bodyMesh = markNamedPart(makeMesh('pineapple_body', bodyGeo, matRind));
    fruitGroup.add(bodyMesh);
    bodyGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.044 * S, 0.044 * S, 0.026 * S, 0.009 * S, 1, 2.2)));
    const bractGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.006 * S, 0.014 * S], [0, 0.018 * S]
    ], 5)));
    const ringCount = 4;
    const eyesPerRing = 8;
    for (let rIdx = 0; rIdx < ringCount; rIdx++) {
        const u = 0.17 + (rIdx / (ringCount - 1)) * 0.66;
        const yRel = u * L.bodyH;
        const rad = evalBodyR(yRel);
        const phase = (rIdx % 2) * (Math.PI / eyesPerRing);
        for (let eIdx = 0; eIdx < eyesPerRing; eIdx++) {
            const ang = (eIdx / eyesPerRing) * Math.PI * 2 + phase;
            const c = Math.cos(ang), s = Math.sin(ang);
            const boss = makeMesh(`pineapple_fruitlet_${rIdx + 1}_${eIdx + 1}`, bossGeo, matRind);
            boss.position.set(c * (rad - 0.003 * S), L.baseY + yRel, s * (rad - 0.003 * S));
            boss.rotation.set(0, -ang + Math.PI * 0.5, Math.PI * 0.25);
            boss.scale.set(1.0 + (rand() - 0.5) * 0.08, 1.0 + (rand() - 0.5) * 0.08, 1.0);
            fruitGroup.add(boss);

            if ((rIdx + eIdx) % 2 === 0) {
                const bract = makeMesh(`pineapple_bract_${rIdx + 1}_${eIdx + 1}`, bractGeo, matEye);
                bract.position.set(c * (rad + 0.005 * S), L.baseY + yRel - 0.002 * S, s * (rad + 0.005 * S));
                bract.rotation.set(0.32, -ang + Math.PI * 0.5, 0);
                fruitGroup.add(bract);
            }
        }
    }
    bossGeo.dispose();
    bractGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, L.crownBaseY - 0.012 * S],
        [L.rCrownCollar * 1.18, L.crownBaseY - 0.008 * S],
        [L.rCrownCollar * 1.06, L.crownBaseY + 0.022 * S],
        [L.rCrownCollar * 0.72, L.crownBaseY + 0.038 * S],
        [0, L.crownBaseY + 0.042 * S]
    ], 14);
    fruitGroup.add(markNamedPart(makeMesh('pineapple_crown_collar', collarGeo, matLeafOuter)));
    collarGeo.dispose();

    const crownPivot = mountPivotAtLocal('crown_pivot', fruitGroup, [0, L.crownBaseY + 0.016 * S, 0], {
        role: 'foliage_sway',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-12, 12], z: [-12, 12] },
        idleMotion: { swayAmpDeg: 2.2, swayHz: 0.55 }
    });

    const tierConfigs = [
        { count: 7, len: 0.165 * S, spread: 0.135 * S, lift: 0.082 * S, droop: -0.028 * S, wBase: 0.026 * S, yOff: 0.0, mat: matLeafOuter },
        { count: 6, len: 0.195 * S, spread: 0.105 * S, lift: 0.155 * S, droop: -0.012 * S, wBase: 0.023 * S, yOff: 0.010 * S, mat: matLeafOuter },
        { count: 5, len: 0.210 * S, spread: 0.068 * S, lift: 0.192 * S, droop: 0.004 * S, wBase: 0.020 * S, yOff: 0.018 * S, mat: matLeafInner },
        { count: 4, len: 0.175 * S, spread: 0.032 * S, lift: 0.178 * S, droop: 0.012 * S, wBase: 0.016 * S, yOff: 0.024 * S, mat: matLeafInner }
    ];

    for (let t = 0; t < crownTiers; t++) {
        const cfg = tierConfigs[t];
        const phase = t * 0.58;
        for (let i = 0; i < cfg.count; i++) {
            const ang = (i / cfg.count) * Math.PI * 2 + phase + (rand() - 0.5) * 0.14;
            const c = Math.cos(ang), s = Math.sin(ang);
            const jitter = 0.94 + rand() * 0.14;
            const rStart = L.rCrownCollar * (0.58 - t * 0.10);
            const pts = [
                [c * rStart, cfg.yOff - 0.012 * S, s * rStart],
                [c * (rStart + cfg.spread * 0.36 * jitter), cfg.yOff + cfg.lift * 0.45 * jitter, s * (rStart + cfg.spread * 0.36 * jitter)],
                [c * (rStart + cfg.spread * 0.78 * jitter), cfg.yOff + cfg.lift * 0.90 * jitter, s * (rStart + cfg.spread * 0.78 * jitter)],
                [c * (rStart + cfg.spread * 1.12 * jitter), cfg.yOff + (cfg.lift + cfg.droop) * jitter, s * (rStart + cfg.spread * 1.12 * jitter)]
            ];
            const leafGeo = makeTaperedTube(
                pts,
                [cfg.wBase * 0.90, cfg.wBase, cfg.wBase * 0.62, 0.0025 * S],
                7,
                6,
                { profile: 'ribbon', aspect: 0.22, capEnds: true, normalHint: [c, 0.25, s] }
            );
            const leaf = makeMesh(`pineapple_leaf_t${t + 1}_${i + 1}`, leafGeo, cfg.mat);
            crownPivot.add(leaf);
            leafGeo.dispose();
        }
    }

    const coreShootGeo = makeLatheProfile([
        [0, 0.016 * S], [0.016 * S, 0.022 * S], [0.011 * S, 0.088 * S], [0, 0.118 * S]
    ], 8);
    crownPivot.add(markNamedPart(makeMesh('pineapple_crown_shoot', coreShootGeo, matLeafInner)));
    coreShootGeo.dispose();

    const dewGeo = new THREE.SphereGeometry(L.rDew, 8, 6);
    const dewSpecs = [
        [0.72, 0.42, 1.05],
        [0.58, 2.15, 0.92],
        [0.80, -0.88, 0.85],
        [0.44, 3.65, 0.95],
        [0.66, -2.20, 0.88],
        [0.34, 1.12, 0.82]
    ];
    for (let i = 0; i < dewSpecs.length; i++) {
        const [u, ang, sc] = dewSpecs[i];
        const yRel = u * L.bodyH;
        const rad = evalBodyR(yRel) + 0.008 * S;
        const dew = makeMesh(`pineapple_nectar_dew_${i + 1}`, dewGeo, matDew, false);
        dew.position.set(Math.cos(ang) * rad, L.baseY + yRel, Math.sin(ang) * rad);
        dew.scale.set(sc, sc * 1.18, sc);
        fruitGroup.add(dew);
    }
    dewGeo.dispose();

    if (hasSliceAndPlatter) {
        const twinePts = [];
        const twineSteps = 20;
        const rTwine = L.rCrownCollar * 1.24;
        for (let i = 0; i <= twineSteps; i++) {
            const a = (i / twineSteps) * Math.PI * 2;
            twinePts.push([Math.cos(a) * rTwine, L.crownBaseY + 0.005 * S + Math.sin(a * 2) * 0.002 * S, Math.sin(a) * rTwine]);
        }
        const twineGeo = makeTaperedTube(twinePts, 0.0065 * S, 20, 6, { closed: true });
        fruitGroup.add(markNamedPart(makeMesh('pineapple_neck_twine', twineGeo, matTwine)));
        twineGeo.dispose();

        const tagAz = 2.28;
        const tagR = L.rBody + 0.022 * S;
        const tagY = L.baseY + L.bodyH * 0.72;
        const anchorStart = [Math.cos(tagAz) * rTwine, L.crownBaseY + 0.005 * S, Math.sin(tagAz) * rTwine];
        const anchorEnd = [Math.cos(tagAz) * tagR, tagY + L.tagH * 0.42, Math.sin(tagAz) * tagR];
        fruitGroup.add(makeStrutBetween('pineapple_tag_cord', anchorStart, anchorEnd, 0.0032 * S, matTwine, { embed: 0.006 * S }));

        const tagGroup = makeGroup('pineapple_market_tag_group');
        tagGroup.position.set(Math.cos(tagAz) * tagR, tagY, Math.sin(tagAz) * tagR);
        tagGroup.rotation.set(0.10, -tagAz + Math.PI * 0.5, -0.08);
        fruitGroup.add(tagGroup);

        const tagBoardGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.003 * S, 1, 2.3);
        const tagMesh = markNamedPart(makeMesh('pineapple_market_tag', tagBoardGeo, matTagBoard));
        tagGroup.add(tagMesh);
        tagBoardGeo.dispose();

        const eyeletGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, L.tagD + 0.004 * S, 8);
        const eyelet = makeMesh('pineapple_tag_eyelet', eyeletGeo, matBrass);
        eyelet.rotation.x = Math.PI * 0.5;
        eyelet.position.set(0, L.tagH * 0.36, 0);
        tagGroup.add(eyelet);
        eyeletGeo.dispose();

        tagGroup.updateMatrixWorld(true);
        mountSurfaceDecal('pineapple_tag_decal', tagMesh, matTagDecal, [L.tagW * 0.84, L.tagH * 0.80], {
            face: '+z',
            surfaceOffset: 0.0045,
            parent: tagGroup
        });

        const wedgeGroup = makeGroup('pineapple_wedge_group');
        wedgeGroup.position.set(0.088 * S, L.platterH + L.wedgeThick * 0.5 - 0.004 * S, 0.082 * S);
        wedgeGroup.rotation.set(0, -0.46, 0);
        animGroup.add(wedgeGroup);

        const wedgePts = [
            [0, 0],
            [L.wedgeR * 0.92, -L.wedgeR * 0.36],
            [L.wedgeR * 0.98, 0],
            [L.wedgeR * 0.92, L.wedgeR * 0.36]
        ];
        const fleshGeo = makeBeveledExtrude(wedgePts, L.wedgeThick, 0.004 * S, { axis: 'y', cornerRadius: 0.008 * S });
        wedgeGroup.add(markNamedPart(makeMesh('pineapple_wedge_flesh', fleshGeo, matFlesh)));
        fleshGeo.dispose();

        const corePts = [
            [0.004 * S, 0],
            [L.wedgeR * 0.30, -L.wedgeR * 0.11],
            [L.wedgeR * 0.30, L.wedgeR * 0.11]
        ];
        const coreGeo = makeBeveledExtrude(corePts, L.wedgeThick + 0.003 * S, 0.002 * S, { axis: 'y' });
        wedgeGroup.add(makeMesh('pineapple_wedge_core', coreGeo, matCore));
        coreGeo.dispose();

        const rindArcPts = [
            [L.wedgeR * 0.90, 0, -L.wedgeR * 0.37],
            [L.wedgeR * 0.99, 0, 0],
            [L.wedgeR * 0.90, 0, L.wedgeR * 0.37]
        ];
        const rindArcGeo = makeTaperedTube(rindArcPts, L.wedgeThick * 0.52, 8, 6, { profile: 'd_trim', capEnds: true });
        wedgeGroup.add(makeMesh('pineapple_wedge_rind', rindArcGeo, matRind));
        rindArcGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [fruitOffsetX, L.baseY + L.bodyH * 0.5, fruitOffsetZ], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pineapple_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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