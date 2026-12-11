// Asset: fresh_crisp_lettuce | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi multi-tiered ruffled lettuce head with pale heart core, crisp midribs, and optional market twine bundle + 256px harvest tag.
// Rig: handheld_showcase (bottom-center / auto-bottom) | Socket: pickup_center (provides: pickup)

export const meta = {
    id: 'fresh_crisp_lettuce',
    name: 'Fresh Crisp Lettuce',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'culinary_ingredient'],
    sceneTags: ['lettuce', 'vegetable', 'produce', 'salad', 'food', 'pickup', 'culinary', 'fresh', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'iceberg', options: ['iceberg', 'butterhead', 'red_leaf'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        leafLayers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        leafSpread: { type: 'number', group: 'proportion', default: 0.55, min: 0.25, max: 0.90, step: 0.05 },
        hasMarketBundle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crisp Market Iceberg',
            values: { variety: 'iceberg', accentColor: '', leafLayers: 3, leafSpread: 0.55, hasMarketBundle: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tight Baby Head',
            values: { variety: 'butterhead', accentColor: '', leafLayers: 2, leafSpread: 0.28, hasMarketBundle: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Lush Prize Harvest',
            values: { variety: 'iceberg', accentColor: '', leafLayers: 4, leafSpread: 0.82, hasMarketBundle: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Dew-Lit Garden Head',
            values: { variety: 'butterhead', accentColor: '#7DFF9B', leafLayers: 3, leafSpread: 0.62, hasMarketBundle: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Red Leaf Rosette',
            values: { variety: 'red_leaf', accentColor: '#C93B5B', leafLayers: 4, leafSpread: 0.88, hasMarketBundle: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ripe_vine_tomato', 'artisan_bread_loaf', 'crunchy_farm_carrot', 'wooden_salad_bowl'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeGroup, makeMat, makeMesh,
        makeLatheProfile, makeSmoothBlob, makeSubdividedSheet, makeTaperedTube,
        makeRoundedBox, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['iceberg', 'butterhead', 'red_leaf'], 'iceberg');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const leafLayers = clampInt(options.leafLayers, 2, 4, 3);
    const leafSpread = clamp(options.leafSpread, 0.25, 0.90, 0.55);
    const hasMarketBundle = options.hasMarketBundle !== undefined ? Boolean(options.hasMarketBundle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, leafLayers, leafSpread, hasMarketBundle, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        iceberg: {
            core: '#E2F3B2',
            inner: '#82CE4C',
            outer: '#4BA338',
            rib: '#EEF7D4',
            stalk: '#CBBF8E',
            dew: '#A8F4FF',
            twine: '#B58A52'
        },
        butterhead: {
            core: '#F2F0A2',
            inner: '#A8D84E',
            outer: '#62AB3A',
            rib: '#F5F4C8',
            stalk: '#D2C590',
            dew: '#B6FFCC',
            twine: '#A87D48'
        },
        red_leaf: {
            core: '#E4E89E',
            inner: '#79B648',
            outer: '#8C3B4E',
            rib: '#E8E8C2',
            stalk: '#C5B686',
            dew: '#FFC2D4',
            twine: '#9C7244'
        }
    };

    const pal = PALETTES[variety] || PALETTES.iceberg;
    const dewHex = resolveHex(accentColor, pal.dew);
    const outerHex = variety === 'red_leaf' && accentColor ? resolveHex(accentColor, pal.outer) : pal.outer;

    const L = strictLayout({
        S,
        leafLayers,
        leafSpread,
        stalkH: 0.038 * S,
        rStalk: 0.056 * S,
        rCore: 0.098 * S,
        headCenterY: 0.145 * S,
        baseLeafW: 0.105 * S,
        baseLeafH: 0.165 * S,
        leafThick: 0.0085 * S,
        twineY: 0.088 * S,
        tagW: 0.064 * S,
        tagH: 0.044 * S,
        tagD: 0.008 * S,
        rDew: 0.0095 * S
    });

    const matCore = makeMat('mat_lettuce_core', 'organic_skin', {
        color: pal.core,
        roughness: 0.44,
        metalness: 0.02,
        aoMode: 'warm',
        aoBottom: 0.72,
        aoTop: 1.06,
        weathering: roleProfile.weatheringPreset
    });
    const matInner = makeMat('mat_lettuce_inner', 'organic_skin', {
        color: pal.inner,
        roughness: 0.42,
        metalness: 0.02,
        aoMode: 'warm',
        aoBottom: 0.70,
        aoTop: 1.08
    });
    const matOuter = makeMat('mat_lettuce_outer', 'organic_skin', {
        color: outerHex,
        roughness: 0.46,
        metalness: 0.02,
        aoMode: 'warm',
        aoBottom: 0.68,
        aoTop: 1.06
    });
    const matRib = makeMat('mat_lettuce_rib', 'organic_skin', {
        color: pal.rib,
        roughness: 0.34,
        metalness: 0.02,
        aoMode: 'warm',
        aoBottom: 0.78,
        aoTop: 1.04
    });
    const matStalk = makeMat('mat_lettuce_stalk', 'wood_natural', {
        color: pal.stalk,
        roughness: 0.84,
        metalness: 0.0,
        microKind: 'cork',
        aoMode: 'warm'
    });
    const matTwine = makeMat('mat_market_twine', 'cloth_accent', {
        color: pal.twine,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'woven_basket'
    });
    const matTag = makeMat('mat_market_tag', 'wood_natural', {
        color: '#DFC498',
        roughness: 0.78,
        metalness: 0.0,
        microKind: 'wood'
    });
    const matBrass = makeMat('mat_market_clasp', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matDew = makeMat('mat_lettuce_dew', 'emissive_core', {
        color: dewHex,
        roughness: 0.08,
        metalness: 0.12,
        emissive: dewHex,
        emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: dewHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: dewHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_lettuce_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F7EBD2';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#3B6E32';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);

        ctx.fillStyle = '#4BA338';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.34, 34, 18, -0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#EEF7D4';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.5 - 22, h * 0.37);
        ctx.lineTo(w * 0.5 + 22, h * 0.31);
        ctx.stroke();

        ctx.fillStyle = '#2B4E24';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH', w * 0.5, h * 0.70, w - 56);
    }, { width: 256, height: 192, roughness: 0.72, metalness: 0.0, alphaTest: 0.2 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.iceberg;
        const dHex = rHex(applied.accentColor, p.dew);
        const oHex = applied.variety === 'red_leaf' && applied.accentColor ? rHex(applied.accentColor, p.outer) : p.outer;
        if (matByName.mat_lettuce_core) matByName.mat_lettuce_core.color.set(p.core);
        if (matByName.mat_lettuce_inner) matByName.mat_lettuce_inner.color.set(p.inner);
        if (matByName.mat_lettuce_outer) matByName.mat_lettuce_outer.color.set(oHex);
        if (matByName.mat_lettuce_rib) matByName.mat_lettuce_rib.color.set(p.rib);
        if (matByName.mat_lettuce_stalk) matByName.mat_lettuce_stalk.color.set(p.stalk);
        if (matByName.mat_market_twine) matByName.mat_market_twine.color.set(p.twine);
        if (matByName.mat_lettuce_dew) {
            matByName.mat_lettuce_dew.color.set(dHex);
            setDayEmissive(matByName.mat_lettuce_dew, dHex, 0.12);
            setNightEmissive(matByName.mat_lettuce_dew, dHex, 1.35);
        }
    });

    // 1. Trimmed Root Stalk & Collar Base (flat-seated on y = 0)
    const stalkGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rStalk * 0.86, 0],
        [L.rStalk * 0.96, L.stalkH * 0.35],
        [L.rStalk * 1.16, L.stalkH * 0.85],
        [L.rStalk * 1.05, L.stalkH + 0.020 * S],
        [0, L.stalkH + 0.024 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('lettuce_stalk_base', stalkGeo, matStalk)));
    stalkGeo.dispose();

    const stalkRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.stalkH * 0.68],
        [L.rStalk * 1.24, L.stalkH * 0.72],
        [L.rStalk * 1.30, L.stalkH * 1.05],
        [L.rStalk * 1.02, L.stalkH * 1.25],
        [0, L.stalkH * 1.25]
    ], 14));
    animGroup.add(makeMesh('lettuce_stalk_collar', stalkRingGeo, matRib));
    stalkRingGeo.dispose();

    // 2. Plump Vinyl Inner Heart Core
    const coreGeo = makeSmoothBlob(L.rCore, {
        wSeg: 16,
        hSeg: 12,
        amp: 0.08,
        freq: 3.2,
        scaleX: 1.04,
        scaleY: 0.94,
        scaleZ: 1.02,
        seed: 19
    });
    const coreMesh = markNamedPart(makeMesh('lettuce_heart_core', coreGeo, matCore));
    coreMesh.position.set(0, L.stalkH + L.rCore * 0.88, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    // 3. Tightly Furled Crown Bud Rosette (top-down focal detail)
    for (let b = 0; b < 3; b++) {
        const ang = (b / 3) * Math.PI * 2 + 0.35;
        const budPivot = makeGroup(`lettuce_crown_bud_pivot_${b + 1}`);
        budPivot.position.set(
            Math.sin(ang) * L.rCore * 0.24,
            L.stalkH + L.rCore * 1.18,
            Math.cos(ang) * L.rCore * 0.24
        );
        budPivot.rotation.set(0.24 + (rand() - 0.5) * 0.06, ang, (rand() - 0.5) * 0.08);
        const budGeo = makeSubdividedSheet(0.082 * S, 0.095 * S, L.leafThick * 0.95, {
            segX: 5,
            segY: 5,
            topWidthRatio: 1.18,
            bottomWidthRatio: 0.50,
            curveZ: -0.022 * S,
            wrapCurvX: 2.2,
            pleatAmp: 0.008 * S,
            pleatCount: 2,
            centered: true
        });
        const budMesh = makeMesh(`lettuce_crown_bud_${b + 1}`, budGeo, matCore);
        budMesh.position.set(0, 0.044 * S, 0);
        budPivot.add(budMesh);
        budGeo.dispose();
        animGroup.add(budPivot);
    }

    // 4. Concentric Ruffled Leaf Rings & Crisp Midribs
    const ringConfigs = [
        { count: 4, rBase: L.rCore * 0.54, yBase: L.stalkH + 0.020 * S, wMul: 0.92, hMul: 0.92, tiltMin: 0.26, tiltMax: 0.42, mat: matInner, hasRib: false },
        { count: 5, rBase: L.rCore * 0.72, yBase: L.stalkH + 0.014 * S, wMul: 1.08, hMul: 1.04, tiltMin: 0.36, tiltMax: 0.62, mat: matInner, hasRib: true },
        { count: 6, rBase: L.rCore * 0.86, yBase: L.stalkH + 0.008 * S, wMul: 1.24, hMul: 1.14, tiltMin: 0.48, tiltMax: 0.86, mat: matOuter, hasRib: true },
        { count: 7, rBase: L.rCore * 0.98, yBase: L.stalkH + 0.004 * S, wMul: 1.38, hMul: 1.22, tiltMin: 0.62, tiltMax: 1.06, mat: matOuter, hasRib: true }
    ];

    const dewAnchors = [];
    let outerWaistR = L.rCore * 1.12;

    for (let layerIdx = 0; layerIdx < L.leafLayers; layerIdx++) {
        const cfg = ringConfigs[layerIdx];
        const isOuterRing = layerIdx === L.leafLayers - 1;
        const leafW = L.baseLeafW * cfg.wMul;
        const leafH = L.baseLeafH * cfg.hMul;
        const tilt = cfg.tiltMin + (cfg.tiltMax - cfg.tiltMin) * L.leafSpread;
        const ringPhase = layerIdx * 0.68;

        const sheetGeo = makeSubdividedSheet(leafW, leafH, L.leafThick, {
            segX: 6,
            segY: 5,
            topWidthRatio: 1.34 + layerIdx * 0.06,
            bottomWidthRatio: 0.44,
            curveZ: -0.026 * S * (1.0 - L.leafSpread * 0.55),
            wrapCurvX: 1.85 - layerIdx * 0.22,
            pleatAmp: (0.010 + layerIdx * 0.0025) * S,
            pleatCount: 3,
            centered: true
        });

        let ribGeo = null;
        if (cfg.hasRib) {
            const ribPts = [
                [0, 0.008 * S, -0.002 * S],
                [0, leafH * 0.26, -0.004 * S],
                [0, leafH * 0.52, -0.009 * S],
                [0, leafH * 0.76, -0.015 * S]
            ];
            ribGeo = makeTaperedTube(ribPts, [0.0095 * S, 0.0075 * S, 0.0052 * S, 0.0028 * S], 6, 5, {
                profile: 'd_trim',
                normalHint: [0, 0, -1]
            });
        }

        if (isOuterRing) {
            const dyWaist = Math.max(0.01 * S, L.twineY - cfg.yBase);
            outerWaistR = cfg.rBase + Math.sin(tilt) * dyWaist + 0.012 * S;
        }

        for (let i = 0; i < cfg.count; i++) {
            const jitterAng = (rand() - 0.5) * 0.14;
            const ang = ringPhase + (i / cfg.count) * Math.PI * 2 + jitterAng;
            const leafTilt = tilt + (rand() - 0.5) * 0.09;
            const leafRoll = (rand() - 0.5) * 0.10;

            const leafHolder = makeGroup(`lettuce_leaf_l${layerIdx + 1}_${i + 1}_grp`);
            leafHolder.position.set(
                Math.sin(ang) * cfg.rBase,
                cfg.yBase,
                Math.cos(ang) * cfg.rBase
            );
            leafHolder.rotation.set(0, ang, 0);

            const leafPitchGrp = makeGroup(`lettuce_leaf_l${layerIdx + 1}_${i + 1}_pitch`);
            leafPitchGrp.rotation.set(leafTilt, 0, leafRoll);
            leafHolder.add(leafPitchGrp);

            const leafMesh = makeMesh(`lettuce_leaf_l${layerIdx + 1}_${i + 1}`, sheetGeo, cfg.mat);
            leafMesh.position.set(0, leafH * 0.46, 0);
            leafPitchGrp.add(leafMesh);
            if (isOuterRing && i === 0) markNamedPart(leafMesh);

            if (ribGeo && (isOuterRing || i % 2 === 0)) {
                const ribMesh = makeMesh(`lettuce_rib_l${layerIdx + 1}_${i + 1}`, ribGeo, matRib);
                ribMesh.position.set(0, 0, 0);
                leafPitchGrp.add(ribMesh);
            }

            if (isOuterRing && dewAnchors.length < 6) {
                dewAnchors.push({ holder: leafPitchGrp, y: leafH * (0.58 + (i % 2) * 0.14), x: ((i % 2 === 0 ? 1 : -1) * leafW * 0.16) });
            }

            animGroup.add(leafHolder);
        }

        sheetGeo.dispose();
        if (ribGeo) ribGeo.dispose();
    }

    // 5. Optional Farmers' Market Twine Bundle, Produce Tag & Dewdrop Pearls
    if (hasMarketBundle) {
        const twinePts = [];
        const twineSegs = 20;
        for (let k = 0; k < twineSegs; k++) {
            const a = (k / twineSegs) * Math.PI * 2;
            const waveY = L.twineY + Math.sin(a * 3) * 0.005 * S;
            const rBand = outerWaistR + Math.cos(a * 2) * 0.003 * S;
            twinePts.push([Math.sin(a) * rBand, waveY, Math.cos(a) * rBand]);
        }
        const twineGeo = makeTaperedTube(twinePts, 0.0065 * S, 24, 6, { closed: true, profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('lettuce_twine_band', twineGeo, matTwine)));
        twineGeo.dispose();

        const knotAng = 0.48;
        const knotX = Math.sin(knotAng) * (outerWaistR + 0.005 * S);
        const knotZ = Math.cos(knotAng) * (outerWaistR + 0.005 * S);

        const knotGeo = makeSmoothBlob(0.013 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.5, scaleX: 1.25, scaleY: 0.9, scaleZ: 0.95, seed: 7 });
        const knotMesh = makeMesh('lettuce_twine_knot', knotGeo, matTwine);
        knotMesh.position.set(knotX, L.twineY, knotZ);
        knotMesh.rotation.y = knotAng;
        animGroup.add(knotMesh);
        knotGeo.dispose();

        for (const [ti, sideSign] of [[-1], [1]].entries()) {
            const tailPts = [
                [0, 0, 0],
                [sideSign * 0.016 * S, -0.018 * S, 0.010 * S],
                [sideSign * 0.026 * S, -0.042 * S, 0.014 * S]
            ];
            const tailGeo = makeTaperedTube(tailPts, [0.0052 * S, 0.0042 * S, 0.0028 * S], 6, 5);
            const tailMesh = makeMesh(`lettuce_twine_tail_${ti + 1}`, tailGeo, matTwine);
            tailMesh.position.set(knotX, L.twineY, knotZ);
            tailMesh.rotation.y = knotAng;
            animGroup.add(tailMesh);
            tailGeo.dispose();
        }

        const tagGroup = makeGroup('lettuce_market_tag_grp');
        tagGroup.position.set(
            Math.sin(knotAng) * (outerWaistR + 0.022 * S),
            L.twineY - 0.022 * S,
            Math.cos(knotAng) * (outerWaistR + 0.022 * S)
        );
        tagGroup.rotation.set(-0.22, knotAng, 0.14);

        const cordGeo = makeTaperedTube([
            [0, L.tagH * 0.36, -0.004 * S],
            [0, L.tagH * 0.56, -0.012 * S],
            [0, L.tagH * 0.72, -0.018 * S]
        ], 0.0032 * S, 5, 5);
        tagGroup.add(makeMesh('lettuce_tag_cord', cordGeo, matTwine));
        cordGeo.dispose();

        const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.003 * S, 2, 2.4));
        const tagMesh = markNamedPart(makeMesh('lettuce_market_tag', tagGeo, matTag));
        tagGroup.add(tagMesh);
        tagGeo.dispose();

        const eyeletGeo = new THREE.TorusGeometry(0.0055 * S, 0.0020 * S, 6, 10);
        const eyeletMesh = makeMesh('lettuce_tag_eyelet', eyeletGeo, matBrass);
        eyeletMesh.position.set(0, L.tagH * 0.35, L.tagD * 0.45);
        tagGroup.add(eyeletMesh);
        eyeletGeo.dispose();

        mountSurfaceDecal('lettuce_tag_decal', tagMesh, matTagDecal, [L.tagW * 0.84, L.tagH * 0.70], {
            face: '+z',
            surfaceOffset: 0.0045,
            offsetUV: [0, -0.004 * S],
            conformToSurface: 'auto',
            parent: tagGroup
        });

        animGroup.add(tagGroup);

        const dewGeo = new THREE.SphereGeometry(L.rDew, 8, 6);
        for (let d = 0; d < dewAnchors.length; d++) {
            const anchor = dewAnchors[d];
            const dewMesh = makeMesh(`lettuce_dewdrop_${d + 1}`, dewGeo, matDew, false);
            dewMesh.position.set(anchor.x, anchor.y, 0.002 * S);
            dewMesh.scale.set(1.0, 0.88, 0.68);
            anchor.holder.add(dewMesh);
        }
        dewGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.headCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_lettuce_main', type: 'sphere', parentNode: animGroup, layer: 'pickup' });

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