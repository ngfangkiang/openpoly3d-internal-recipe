// Asset: peeled_banana | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'peeled_banana',
    name: 'Peeled Banana',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['banana', 'fruit', 'food', 'peeled', 'snack', 'tropical', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        ripeness: { type: 'select', group: 'style', default: 'ripe_yellow', options: ['fresh_green', 'ripe_yellow', 'honey_spotted'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        peelCurl: { type: 'number', group: 'proportion', default: 0.72, min: 0.35, max: 1.0, step: 0.05 },
        hasStickerAndPlate: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ripe Chibi Banana', values: { ripeness: 'ripe_yellow', accentColor: '', peelCurl: 0.72, hasStickerAndPlate: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Fresh Half-Peeled', values: { ripeness: 'fresh_green', accentColor: '', peelCurl: 0.38, hasStickerAndPlate: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Honey Platter', values: { ripeness: 'honey_spotted', accentColor: '', peelCurl: 0.96, hasStickerAndPlate: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Starlight Golden Snack', values: { ripeness: 'ripe_yellow', accentColor: '#FF9E2C', peelCurl: 0.78, hasStickerAndPlate: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Curled Banana', values: { ripeness: 'honey_spotted', accentColor: '#FF3B6B', peelCurl: 0.88, hasStickerAndPlate: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tropical_fruit_bowl', 'golden_apple_pickup', 'strawberry_shortcake_slice', 'coconut_drink_cup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const ripeness = pick(options.ripeness, ['fresh_green', 'ripe_yellow', 'honey_spotted'], 'ripe_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const peelCurl = clamp(options.peelCurl, 0.35, 1.0, 0.72);
    const hasStickerAndPlate = options.hasStickerAndPlate !== undefined ? Boolean(options.hasStickerAndPlate) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ ripeness, accentColor, peelCurl, hasStickerAndPlate, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: 'loot_pickup', sceneTags: meta.sceneTags
    });

    const PALETTES = {
        fresh_green: { peel: '#C2D948', pith: '#F4F2CC', flesh: '#FFF8DC', spot: '#9BB53B', stem: '#5A6B2C', plate: '#F5EFE4', accent: '#3B8C5A' },
        ripe_yellow: { peel: '#F8C932', pith: '#F7E9BC', flesh: '#FFF3C8', spot: '#C98A2E', stem: '#5E3C20', plate: '#FFF6E5', accent: '#FF9E2C' },
        honey_spotted: { peel: '#F0AF24', pith: '#F3DFAC', flesh: '#FCEAB8', spot: '#7A471E', stem: '#4B2E16', plate: '#F5E6D3', accent: '#E65C39' }
    };
    const pal = PALETTES[ripeness] || PALETTES.ripe_yellow;
    const glowHex = resolveHex(accentColor, pal.accent);

    const saucerDishY = hasStickerAndPlate ? 0.016 * S : 0.0;
    const L = strictLayout({
        S,
        saucerDishY,
        rSaucer: 0.165 * S,
        saucerH: 0.032 * S,
        yBase: saucerDishY,
        rBase: 0.056 * S,
        rFlesh: 0.044 * S,
        peelSplitY: 0.165 * S,
        totalH: 0.395 * S,
        curveZ: 0.038 * S,
        rStem: 0.017 * S,
        rSlice: 0.034 * S
    });

    const matPeelOuter = makeMat('mat_banana_peel_outer', 'primary_surface', {
        color: pal.peel, roughness: 0.34, metalness: 0.03,
        clearcoat: 0.24, clearcoatRoughness: 0.36, aoMode: 'warm', aoBottom: 0.78, aoTop: 1.05
    });
    const matPeelInner = makeMat('mat_banana_peel_inner', 'secondary_trim', {
        color: pal.pith, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matFlesh = makeMat('mat_banana_flesh', 'organic_skin', {
        color: pal.flesh, roughness: 0.46, metalness: 0.02, aoMode: 'warm', aoBottom: 0.82, aoTop: 1.06
    });
    const matStem = makeMat('mat_banana_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.86, metalness: 0.02, microKind: 'bark'
    });
    const matSpot = makeMat('mat_banana_spot', 'stone_mineral', {
        color: pal.spot, roughness: 0.76, metalness: 0.0
    });
    const matPlate = makeMat('mat_saucer_ceramic', 'secondary_trim', {
        color: pal.plate, roughness: 0.14, metalness: 0.06,
        clearcoat: 0.65, clearcoatRoughness: 0.12, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_saucer_rim', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlint = makeMat('mat_honey_glint', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matSticker = makeCanvasDecal('mat_banana_sticker', (ctx, w, h) => {
        ctx.fillStyle = '#2F6FD6';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFD54F';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFD54F';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const r = i % 2 === 0 ? w * 0.18 : w * 0.08;
            const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const px = w * 0.5 + Math.cos(a) * r;
            const py = h * 0.38 + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.18)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SUNNY', w * 0.5, h * 0.69, w * 0.68);
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.04,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.ripeness] || PALETTES.ripe_yellow;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_banana_peel_outer) matByName.mat_banana_peel_outer.color.set(p.peel);
        if (matByName.mat_banana_peel_inner) matByName.mat_banana_peel_inner.color.set(p.pith);
        if (matByName.mat_banana_flesh) matByName.mat_banana_flesh.color.set(p.flesh);
        if (matByName.mat_banana_stem) matByName.mat_banana_stem.color.set(p.stem);
        if (matByName.mat_banana_spot) matByName.mat_banana_spot.color.set(p.spot);
        if (matByName.mat_saucer_ceramic) matByName.mat_saucer_ceramic.color.set(p.plate);
        if (matByName.mat_honey_glint) {
            matByName.mat_honey_glint.color.set(g);
            setDayEmissive(matByName.mat_honey_glint, g, 0.14);
            setNightEmissive(matByName.mat_honey_glint, g, 1.35);
        }
        if (matByName.mat_banana_sticker) {
            setNightEmissive(matByName.mat_banana_sticker, g, 0.55);
        }
    });

    const evalSpine = (u) => {
        const y = L.yBase + 0.022 * S + u * (L.totalH - 0.022 * S);
        const z = Math.sin(u * Math.PI * 0.85) * L.curveZ;
        const x = Math.sin(u * Math.PI) * 0.008 * S;
        return [x, y, z];
    };

    const pentProfile = [];
    for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const lobe = 1.0 + 0.075 * Math.cos(a * 5);
        pentProfile.push([Math.cos(a) * lobe, Math.sin(a) * lobe]);
    }

    const fleshProfile = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const lobe = 1.0 + 0.04 * Math.cos(a * 3);
        fleshProfile.push([Math.cos(a) * lobe, Math.sin(a) * lobe]);
    }

    const petalOuterProfile = [
        [-1.0, 0.001], [-0.72, 0.45], [-0.32, 0.88], [0.0, 1.0],
        [0.32, 0.88], [0.72, 0.45], [1.0, 0.001], [0.65, -0.02], [0.0, 0.04], [-0.65, -0.02]
    ];
    const petalInnerProfile = [
        [-0.84, 0.15], [-0.50, 0.30], [0.0, 0.35], [0.50, 0.30], [0.84, 0.15],
        [0.62, -0.58], [0.0, -0.78], [-0.62, -0.58]
    ];

    let saucerMesh = null;
    if (hasStickerAndPlate) {
        const saucerGeo = makeLatheProfile([
            [0, 0], [L.rSaucer * 0.64, 0], [L.rSaucer * 0.88, 0.009 * S],
            [L.rSaucer, L.saucerH], [L.rSaucer * 0.92, L.saucerH],
            [L.rSaucer * 0.72, L.saucerDishY + 0.003 * S], [0, L.saucerDishY]
        ], 24);
        saucerMesh = markNamedPart(makeMesh('banana_saucer_dish', saucerGeo, matPlate));
        animGroup.add(saucerMesh);
        saucerGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rSaucer * 0.91, L.saucerH - 0.002 * S], [L.rSaucer * 1.015, L.saucerH - 0.002 * S],
            [L.rSaucer * 1.015, L.saucerH + 0.007 * S], [L.rSaucer * 0.91, L.saucerH + 0.007 * S]
        ], 24));
        animGroup.add(makeMesh('banana_saucer_rim', rimGeo, matBrass));
        rimGeo.dispose();

        const slicePositions = [
            [0.095 * S, 0.058 * S, 0.14],
            [-0.088 * S, 0.072 * S, -0.22]
        ];
        const sliceGeo = makeLatheProfile([
            [0, 0], [L.rSlice * 0.92, 0], [L.rSlice, 0.004 * S],
            [L.rSlice, 0.015 * S], [L.rSlice * 0.90, 0.018 * S], [0, 0.018 * S]
        ], 14);
        const coreGeo = makeLatheProfile([
            [0, 0.016 * S], [L.rSlice * 0.34, 0.016 * S], [L.rSlice * 0.24, 0.023 * S], [0, 0.023 * S]
        ], 10);
        for (const [si, [sx, sz, rotY]] of slicePositions.entries()) {
            const sl = makeMesh(`banana_slice_${si + 1}`, sliceGeo, matFlesh);
            sl.position.set(sx, L.saucerDishY - 0.003 * S, sz);
            sl.rotation.set((rand() - 0.5) * 0.06, rotY, (rand() - 0.5) * 0.06);
            animGroup.add(sl);

            const sc = makeMesh(`banana_slice_core_${si + 1}`, coreGeo, matSpot);
            sc.position.copy(sl.position);
            sc.rotation.copy(sl.rotation);
            animGroup.add(sc);
        }
        sliceGeo.dispose();
        coreGeo.dispose();
    }

    const basePath = [];
    for (let k = 0; k <= 5; k++) {
        basePath.push(evalSpine((k / 5) * 0.42));
    }
    const baseStations = [
        { t: 0.0, profile: pentProfile, scaleX: L.rBase * 0.52, scaleY: L.rBase * 0.52 },
        { t: 0.22, profile: pentProfile, scaleX: L.rBase * 0.88, scaleY: L.rBase * 0.88 },
        { t: 0.65, profile: pentProfile, scaleX: L.rBase * 1.02, scaleY: L.rBase * 1.02 },
        { t: 1.0, profile: pentProfile, scaleX: L.rBase * 1.08, scaleY: L.rBase * 1.08 }
    ];
    const baseGeo = makeLoftSurface(basePath, baseStations, {
        tubularSeg: 12, radialSeg: 10, normalHint: [1, 0, 0], smoothCapNormals: true
    });
    const baseMesh = markNamedPart(makeMesh('banana_unpeeled_base', baseGeo, matPeelOuter));
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const nubGeo = makeLatheProfile([
        [0, L.yBase], [L.rBase * 0.38, L.yBase], [L.rBase * 0.48, L.yBase + 0.018 * S],
        [L.rBase * 0.36, L.yBase + 0.036 * S], [0, L.yBase + 0.036 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('banana_base_nub', nubGeo, matStem)));
    nubGeo.dispose();

    const stemPts = [
        [0, L.yBase + 0.022 * S, -0.008 * S],
        [-0.016 * S, L.yBase + 0.016 * S, -0.034 * S],
        [-0.032 * S, L.yBase + 0.024 * S, -0.062 * S],
        [-0.044 * S, L.yBase + 0.042 * S, -0.084 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [L.rStem * 1.15, L.rStem * 0.88, L.rStem * 0.78, L.rStem * 0.96], 10, 8);
    animGroup.add(markNamedPart(makeMesh('banana_stem_stalk', stemGeo, matStem)));
    stemGeo.dispose();

    const stemCapGeo = makeSmoothBlob(L.rStem * 0.92, { wSeg: 10, hSeg: 8, amp: 0.08, scaleY: 0.65, seed: 11 });
    const stemCap = makeMesh('banana_stem_cut_cap', stemCapGeo, matPeelInner);
    stemCap.position.set(-0.044 * S, L.yBase + 0.043 * S, -0.085 * S);
    animGroup.add(stemCap);
    stemCapGeo.dispose();

    const splitCenter = evalSpine(0.41);
    const collarGeo = makeLatheProfile([
        [L.rFlesh * 0.85, -0.014 * S], [L.rBase * 0.98, -0.010 * S],
        [L.rBase * 1.02, 0.012 * S], [L.rFlesh * 0.88, 0.018 * S]
    ], 14);
    const collarMesh = makeMesh('banana_pith_collar', collarGeo, matPeelInner);
    collarMesh.position.set(splitCenter[0], splitCenter[1], splitCenter[2]);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const fleshPath = [];
    for (let k = 0; k <= 8; k++) {
        fleshPath.push(evalSpine(0.24 + (k / 8) * 0.76));
    }
    const fleshStations = [
        { t: 0.0, profile: fleshProfile, scaleX: L.rFlesh * 0.94, scaleY: L.rFlesh * 0.94 },
        { t: 0.35, profile: fleshProfile, scaleX: L.rFlesh * 1.02, scaleY: L.rFlesh * 1.02 },
        { t: 0.72, profile: fleshProfile, scaleX: L.rFlesh * 0.92, scaleY: L.rFlesh * 0.92 },
        { t: 0.92, profile: fleshProfile, scaleX: L.rFlesh * 0.62, scaleY: L.rFlesh * 0.62 },
        { t: 1.0, profile: fleshProfile, scaleX: L.rFlesh * 0.24, scaleY: L.rFlesh * 0.24 }
    ];
    const fleshGeo = makeLoftSurface(fleshPath, fleshStations, {
        tubularSeg: 16, radialSeg: 12, normalHint: [1, 0, 0], smoothCapNormals: true
    });
    const fleshMesh = markNamedPart(makeMesh('banana_flesh_core', fleshGeo, matFlesh));
    animGroup.add(fleshMesh);
    fleshGeo.dispose();

    const tipPos = evalSpine(1.0);
    const dimpleGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0.1, scaleY: 0.45, seed: 23 });
    const dimpleMesh = makeMesh('banana_flesh_crown_dimple', dimpleGeo, matStem);
    dimpleMesh.position.set(tipPos[0], tipPos[1] - 0.002 * S, tipPos[2]);
    animGroup.add(dimpleMesh);
    dimpleGeo.dispose();

    const fiberAngles = [0.45, 2.35, 4.40];
    for (const [fi, fAng] of fiberAngles.entries()) {
        const pts = [];
        for (let k = 0; k <= 5; k++) {
            const t = k / 5;
            const sp = evalSpine(0.40 + t * 0.46);
            const r = L.rFlesh * (0.98 - t * 0.14) + Math.sin(t * Math.PI) * 0.007 * S;
            pts.push([sp[0] + Math.cos(fAng) * r, sp[1], sp[2] + Math.sin(fAng) * r]);
        }
        const fGeo = makeTaperedTube(pts, [0.0032 * S, 0.0026 * S, 0.0022 * S, 0.0018 * S], 10, 6);
        animGroup.add(makeMesh(`banana_fiber_${fi + 1}`, fGeo, matPeelInner));
        fGeo.dispose();
    }

    const petalConfigs = [
        { deg: 12, lenScale: 1.04, curlBias: 1.05, widthScale: 1.05 },
        { deg: 102, lenScale: 0.96, curlBias: 0.94, widthScale: 0.98 },
        { deg: 194, lenScale: 1.00, curlBias: 0.98, widthScale: 1.02 },
        { deg: 280, lenScale: 0.92, curlBias: 0.90, widthScale: 0.96 }
    ];
    const petalLen = 0.215 * S;
    const minTipY = L.yBase + 0.020 * S;
    const freckleAnchors = [];

    for (const [pi, cfg] of petalConfigs.entries()) {
        const ang = (cfg.deg + (rand() - 0.5) * 6) * (Math.PI / 180);
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const normalHint = [-sa, 0, ca];
        const effCurl = clamp(peelCurl * cfg.curlBias, 0.32, 1.02, 0.72);
        const effLen = petalLen * cfg.lenScale;
        const maxAngle = (0.42 + effCurl * 1.18) * Math.PI;

        const pts = [];
        let curR = L.rBase * 0.94;
        let curY = splitCenter[1] - 0.018 * S;
        const segSteps = 8;
        const ds = effLen / segSteps;
        for (let k = 0; k <= segSteps; k++) {
            const t = k / segSteps;
            const px = splitCenter[0] + ca * curR;
            const pz = splitCenter[2] + sa * curR;
            const py = Math.max(minTipY, curY);
            pts.push([px, py, pz]);
            if (k === 3 || k === 5) {
                freckleAnchors.push({ pos: [px + ca * 0.005 * S, py + 0.004 * S, pz + sa * 0.005 * S], ang });
            }
            const theta = Math.PI * 0.5 - Math.pow(t, 0.92) * maxAngle;
            curR += Math.cos(theta) * ds;
            curY += Math.sin(theta) * ds;
        }

        const wBase = L.rBase * 0.66 * cfg.widthScale;
        const thickO = 0.009 * S;
        const thickI = 0.008 * S;

        const outerStations = [
            { t: 0.0, profile: petalOuterProfile, scaleX: wBase * 0.92, scaleY: thickO },
            { t: 0.35, profile: petalOuterProfile, scaleX: wBase * 1.05, scaleY: thickO * 1.05 },
            { t: 0.75, profile: petalOuterProfile, scaleX: wBase * 0.74, scaleY: thickO * 0.90 },
            { t: 1.0, profile: petalOuterProfile, scaleX: wBase * 0.24, scaleY: thickO * 0.65 }
        ];
        const innerStations = [
            { t: 0.0, profile: petalInnerProfile, scaleX: wBase * 0.88, scaleY: thickI },
            { t: 0.35, profile: petalInnerProfile, scaleX: wBase * 0.98, scaleY: thickI },
            { t: 0.75, profile: petalInnerProfile, scaleX: wBase * 0.68, scaleY: thickI * 0.88 },
            { t: 1.0, profile: petalInnerProfile, scaleX: wBase * 0.20, scaleY: thickI * 0.60 }
        ];

        const oGeo = makeLoftSurface(pts, outerStations, {
            tubularSeg: 14, radialSeg: 10, normalHint, smoothCapNormals: true
        });
        animGroup.add(markNamedPart(makeMesh(`banana_peel_outer_${pi + 1}`, oGeo, matPeelOuter)));
        oGeo.dispose();

        const iGeo = makeLoftSurface(pts, innerStations, {
            tubularSeg: 14, radialSeg: 8, normalHint, smoothCapNormals: true
        });
        animGroup.add(makeMesh(`banana_peel_inner_${pi + 1}`, iGeo, matPeelInner));
        iGeo.dispose();

        const endPt = pts[pts.length - 1];
        const tipCapGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleY: 0.75, seed: 30 + pi });
        const tipCap = makeMesh(`banana_peel_tip_${pi + 1}`, tipCapGeo, matStem);
        tipCap.position.set(endPt[0], endPt[1], endPt[2]);
        animGroup.add(tipCap);
        tipCapGeo.dispose();
    }

    const freckleGeo = makeSmoothBlob(0.0085 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: 0.45, scaleZ: 0.9, seed: 55 });
    for (let i = 0; i < Math.min(5, freckleAnchors.length); i++) {
        const fa = freckleAnchors[i];
        const fr = makeMesh(`banana_freckle_${i + 1}`, freckleGeo, matSpot, false);
        fr.position.set(fa.pos[0], fa.pos[1], fa.pos[2]);
        fr.rotation.set(0.25, fa.ang, 0.15);
        animGroup.add(fr);
    }
    freckleGeo.dispose();

    const glintGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    const glintSpecs = [
        [0.64, 0.55, 1.0],
        [0.80, -0.65, 0.85],
        [0.52, 2.50, 0.78]
    ];
    for (const [gi, [u, ang, sc]] of glintSpecs.entries()) {
        const sp = evalSpine(u);
        const r = L.rFlesh * (0.94 - (u - 0.5) * 0.25);
        const gl = makeMesh(`banana_honey_glint_${gi + 1}`, glintGeo, matGlint, false);
        gl.position.set(sp[0] + Math.cos(ang) * r, sp[1], sp[2] + Math.sin(ang) * r);
        gl.scale.setScalar(sc);
        animGroup.add(gl);
    }
    glintGeo.dispose();

    if (hasStickerAndPlate) {
        const padCenter = evalSpine(0.24);
        const padGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.4);
        const stickerPad = makeMesh('banana_sticker_pad', padGeo, matPeelOuter);
        stickerPad.position.set(padCenter[0] + 0.018 * S, padCenter[1], padCenter[2] + L.rBase * 0.96);
        stickerPad.rotation.set(-0.08, 0.34, 0.06);
        animGroup.add(stickerPad);
        padGeo.dispose();

        mountSurfaceDecal('banana_brand_sticker', stickerPad, matSticker, [0.036 * S, 0.036 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_banana_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });
    if (saucerMesh) {
        addAutoCollider(saucerMesh, { name: 'col_banana_saucer', type: 'box', parentNode: animGroup, layer: 'pickup' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}