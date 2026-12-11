// Asset: giant_peeled_orange | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Giant peeled citrus fruit with splayed curled peel petals, sculpted juicy carpels, pith fibers, and orchard garnish.
export const meta = {
    id: 'giant_peeled_orange',
    name: 'Giant Peeled Orange',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.82, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'culinary_prop', 'giant_fruit'],
    sceneTags: ['orange', 'citrus', 'fruit', 'peeled', 'giant', 'food', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        cultivar: { type: 'select', group: 'style', default: 'navel_gold', options: ['navel_gold', 'blood_ruby', 'yuzu_honey'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        segmentCount: { type: 'number', group: 'proportion', default: 10, min: 8, max: 12, step: 2 },
        peelSpread: { type: 'number', group: 'proportion', default: 0.72, min: 0.35, max: 1.0, step: 0.05 },
        hasLeafGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Giant Navel Orange', values: { cultivar: 'navel_gold', accentColor: '', segmentCount: 10, peelSpread: 0.72, hasLeafGarnish: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Half-Peeled Yuzu', values: { cultivar: 'yuzu_honey', accentColor: '', segmentCount: 8, peelSpread: 0.40, hasLeafGarnish: false, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Colossal Orchard Prize', values: { cultivar: 'navel_gold', accentColor: '', segmentCount: 12, peelSpread: 0.95, hasLeafGarnish: true, nightMode: false, scale: 1.30 } },
        night_or_state: { label: 'Luminous Blood Nectar', values: { cultivar: 'blood_ruby', accentColor: '#FF9E2C', segmentCount: 10, peelSpread: 0.78, hasLeafGarnish: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Blood Citrus', values: { cultivar: 'blood_ruby', accentColor: '', segmentCount: 8, peelSpread: 0.85, hasLeafGarnish: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['giant_sliced_watermelon', 'giant_glazed_donut', 'wooden_orchard_crate', 'golden_honey_jar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const cultivar = pick(options.cultivar, ['navel_gold', 'blood_ruby', 'yuzu_honey'], 'navel_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const segmentCount = clampInt(options.segmentCount, 8, 12, 10);
    const peelSpread = clamp(options.peelSpread, 0.35, 1.0, 0.72);
    const hasLeafGarnish = options.hasLeafGarnish !== undefined ? Boolean(options.hasLeafGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({ cultivar, accentColor, segmentCount, peelSpread, hasLeafGarnish, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        navel_gold: { rind: '#F47616', pulp: '#FF9626', pith: '#FFF4DC', nectar: '#FFB833', leaf: '#3A9142', stem: '#6E4B2A', badge: '#C93B4B' },
        blood_ruby: { rind: '#D95424', pulp: '#D62848', pith: '#FCEEE0', nectar: '#FF4B6E', leaf: '#2E7D4A', stem: '#5C3D24', badge: '#2F6FD6' },
        yuzu_honey: { rind: '#F2BC29', pulp: '#FAD952', pith: '#FFF9E8', nectar: '#FFE066', leaf: '#489E44', stem: '#785630', badge: '#3B8C5A' }
    };
    const pal = PALETTES[cultivar] || PALETTES.navel_gold;
    const nectarHex = resolveHex(accentColor, pal.nectar);

    const L = strictLayout({
        S,
        segmentCount,
        peelSpread,
        hasLeafGarnish,
        rCore: 0.44 * S,
        coreH: 0.78 * S,
        rPith: 0.088 * S,
        bowlFloorY: 0.056 * S,
        bowlH: 0.29 * S,
        rBowl: 0.49 * S,
        coreCenterY: 0.056 * S + 0.78 * S * 0.48,
        rSticker: 0.072 * S,
        rDew: 0.022 * S
    });

    const matRind = makeMat('mat_orange_rind', 'primary_surface', {
        color: pal.rind, roughness: 0.44, metalness: 0.02,
        microKind: 'cork', aoMode: 'warm', weathering: 'none'
    });
    const matPith = makeMat('mat_orange_pith', 'secondary_trim', {
        color: pal.pith, roughness: 0.86, metalness: 0.0,
        microKind: 'cloth_fold', aoMode: 'warm', weathering: 'none'
    });
    const matPulp = makeMat('mat_orange_pulp', 'organic_skin', {
        color: pal.pulp, roughness: 0.16, metalness: 0.02,
        clearcoat: 0.65, clearcoatRoughness: 0.12, aoMode: 'warm', weathering: 'none'
    });
    const matNectar = makeMat('mat_orange_nectar', 'emissive_core', {
        color: nectarHex, roughness: 0.10, metalness: 0.04,
        emissive: nectarHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: nectarHex, dayEmissiveIntensity: 0.18,
        nightEmissive: nectarHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matLeaf = makeMat('mat_citrus_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.34, metalness: 0.02, aoMode: 'warm'
    });
    const matStem = makeMat('mat_citrus_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.78, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
    });
    const matGold = makeMat('mat_blossom_gold', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });

    const matStickerDecal = makeCanvasDecal('mat_orchard_sticker', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.47;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.badge;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.rind;
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.16, w * 0.11, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.leaf;
        ctx.beginPath();
        ctx.ellipse(cx + w * 0.08, cy - h * 0.26, w * 0.075, h * 0.032, -0.45, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#3A281A';
        ctx.font = `bold ${Math.round(h * 0.135)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SUNGROVE', cx, cy + h * 0.07, w * 0.72);

        ctx.fillStyle = pal.badge;
        ctx.font = `bold ${Math.round(h * 0.105)}px sans-serif`;
        ctx.fillText('GIANT #1', cx, cy + h * 0.23, w * 0.64);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.cultivar] || PALETTES.navel_gold;
        const nHex = rHex(applied.accentColor, p.nectar);
        if (matByName.mat_orange_rind) matByName.mat_orange_rind.color.set(p.rind);
        if (matByName.mat_orange_pith) matByName.mat_orange_pith.color.set(p.pith);
        if (matByName.mat_orange_pulp) matByName.mat_orange_pulp.color.set(p.pulp);
        if (matByName.mat_citrus_leaf) matByName.mat_citrus_leaf.color.set(p.leaf);
        if (matByName.mat_citrus_stem) matByName.mat_citrus_stem.color.set(p.stem);
        if (matByName.mat_orange_nectar) {
            matByName.mat_orange_nectar.color.set(nHex);
            setDayEmissive(matByName.mat_orange_nectar, nHex, 0.18);
            setNightEmissive(matByName.mat_orange_nectar, nHex, 1.35);
        }
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });

    const outerBowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBowl * 0.56, 0],
        [L.rBowl * 0.84, L.bowlH * 0.24],
        [L.rBowl * 0.99, L.bowlH * 0.68],
        [L.rBowl * 0.96, L.bowlH * 0.98],
        [L.rBowl * 0.89, L.bowlH * 0.96],
        [L.rBowl * 0.72, L.bowlFloorY],
        [0, L.bowlFloorY]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('orange_peel_cup_outer', outerBowlGeo, matRind)));
    outerBowlGeo.dispose();

    const innerPithCupGeo = makeLatheProfile([
        [0, L.bowlFloorY + 0.012 * S],
        [L.rBowl * 0.68, L.bowlFloorY + 0.014 * S],
        [L.rBowl * 0.86, L.bowlH * 0.92],
        [L.rBowl * 0.80, L.bowlH * 0.95],
        [L.rBowl * 0.62, L.bowlFloorY + 0.036 * S],
        [0, L.bowlFloorY + 0.036 * S]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('orange_peel_cup_pith', innerPithCupGeo, matPith)));
    innerPithCupGeo.dispose();

    const petalCount = 5;
    const petalAngles = [];
    for (let i = 0; i < petalCount; i++) {
        const ang = (i / petalCount) * Math.PI * 2 + 0.34 + (rand() - 0.5) * 0.06;
        petalAngles.push(ang);
        const c = Math.cos(ang), s = Math.sin(ang);
        const sp = L.peelSpread;
        const rList = [
            L.rBowl * 0.84,
            L.rBowl * 0.99,
            L.rBowl * (1.06 + 0.16 * sp),
            L.rBowl * (1.16 + 0.42 * sp),
            L.rBowl * (1.22 + 0.62 * sp),
            L.rBowl * (1.18 + 0.74 * sp)
        ];
        const yList = [
            L.bowlH * 0.56,
            L.bowlH * 1.04,
            L.bowlH * (1.40 - 0.18 * sp),
            L.bowlH * (1.26 - 0.50 * sp),
            Math.max(0.068 * S, L.bowlH * (0.76 - 0.40 * sp)),
            Math.max(0.098 * S, L.bowlH * (0.58 - 0.16 * sp))
        ];
        const rindPts = rList.map((rv, k) => [c * rv, yList[k], s * rv]);
        const rindRadii = [0.16 * S, 0.225 * S, 0.245 * S, 0.205 * S, 0.135 * S, 0.055 * S];
        const rindGeo = bakeConvexEdgeHighlight(makeTaperedTube(rindPts, rindRadii, 14, 10, {
            profile: 'strap', aspect: 0.22, widthHint: [-s, 0, c]
        }));
        animGroup.add(markNamedPart(makeMesh(`peel_petal_rind_${i + 1}`, rindGeo, matRind)));
        rindGeo.dispose();

        const pithPts = [];
        for (let k = 0; k < rindPts.length; k++) {
            const kPrev = Math.max(0, k - 1);
            const kNext = Math.min(rindPts.length - 1, k + 1);
            const dr = rList[kNext] - rList[kPrev];
            const dy = yList[kNext] - yList[kPrev];
            const len = Math.hypot(dr, dy) || 1;
            const nr = -dy / len;
            const ny = dr / len;
            const off = (k === 0 ? 0.014 : 0.022) * S;
            pithPts.push([c * (rList[k] + nr * off), yList[k] + ny * off, s * (rList[k] + nr * off)]);
        }
        const pithRadii = [0.12 * S, 0.18 * S, 0.195 * S, 0.16 * S, 0.10 * S, 0.036 * S];
        const pithGeo = makeTaperedTube(pithPts, pithRadii, 12, 8, {
            profile: 'strap', aspect: 0.14, widthHint: [-s, 0, c]
        });
        animGroup.add(makeMesh(`peel_petal_pith_${i + 1}`, pithGeo, matPith));
        pithGeo.dispose();
    }

    const pithColGeo = makeLatheProfile([
        [0, L.bowlFloorY + 0.015 * S],
        [L.rPith * 1.18, L.bowlFloorY + 0.02 * S],
        [L.rPith * 0.86, L.bowlFloorY + L.coreH * 0.45],
        [L.rPith * 0.98, L.bowlFloorY + L.coreH * 0.88],
        [L.rPith * 1.32, L.bowlFloorY + L.coreH * 0.99],
        [L.rPith * 0.58, L.bowlFloorY + L.coreH * 1.05],
        [0, L.bowlFloorY + L.coreH * 1.06]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('orange_pith_column', pithColGeo, matPith)));
    pithColGeo.dispose();

    const pithTuftGeo = makeSmoothBlob(0.068 * S, { wSeg: 12, hSeg: 10, amp: 0.16, freq: 3.2, scaleX: 1.1, scaleY: 0.55, scaleZ: 1.1, seed: 17 });
    const pithTuft = makeMesh('orange_pith_crown_tuft', pithTuftGeo, matPith);
    pithTuft.position.set(0, L.bowlFloorY + L.coreH * 1.02, 0);
    animGroup.add(pithTuft);
    pithTuftGeo.dispose();

    const segProfile = [
        [0, -0.82], [0.42, -0.45], [0.85, 0.10], [0.98, 0.52], [0.76, 0.88],
        [0, 1.0],
        [-0.76, 0.88], [-0.98, 0.52], [-0.85, 0.10], [-0.42, -0.45]
    ];
    const segStepAng = (Math.PI * 2) / L.segmentCount;
    const segHalfW = Math.sin(segStepAng * 0.5) * L.rCore * 0.82;
    const segRadDepth = (L.rCore - L.rPith * 0.58) * 0.52;

    const segPath = [];
    const segStations = [];
    for (let k = 0; k <= 6; k++) {
        const t = k / 6;
        const arch = Math.sin(t * Math.PI);
        const y = L.bowlFloorY + 0.032 * S + (L.coreH - 0.064 * S) * t;
        const z = L.rPith * 0.62 + (L.rCore - L.rPith * 0.62) * 0.52 * Math.pow(arch, 0.65);
        segPath.push([0, y, z]);
        const sW = segHalfW * (0.24 + 0.76 * Math.pow(arch, 0.52));
        const sD = segRadDepth * (0.28 + 0.72 * Math.pow(arch, 0.48));
        segStations.push({ t, profile: segProfile, scaleX: sW, scaleY: sD });
    }
    const baseSegGeo = makeLoftSurface(segPath, segStations, {
        tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });

    for (let i = 0; i < L.segmentCount; i++) {
        const ang = i * segStepAng + 0.42;
        const segGroup = makeGroup(`orange_segment_wrap_${i + 1}`);
        segGroup.rotation.y = ang;
        const segMesh = makeMesh(`orange_segment_${i + 1}`, baseSegGeo, matPulp);
        if (i === 0) {
            segMesh.position.set(0, 0.025 * S, 0.058 * S);
            segMesh.rotation.x = 0.24;
            markNamedPart(segMesh);
        } else {
            const jY = (rand() - 0.5) * 0.012 * S;
            const jPitch = (rand() - 0.5) * 0.035;
            segMesh.position.set(0, jY, 0);
            segMesh.rotation.x = jPitch;
        }
        segGroup.add(segMesh);
        animGroup.add(segGroup);
    }
    baseSegGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i * 1.65 + 0.92) * segStepAng;
        const c = Math.cos(ang), s = Math.sin(ang);
        const fPts = [];
        for (let k = 0; k <= 5; k++) {
            const t = 0.14 + (k / 5) * 0.76;
            const arch = Math.sin(t * Math.PI);
            const r = L.rCore * (0.58 + 0.43 * Math.pow(arch, 0.62)) + 0.008 * S;
            const y = L.bowlFloorY + 0.04 * S + (L.coreH - 0.08 * S) * t;
            const sway = Math.sin(k * 1.4 + i) * 0.014 * S;
            fPts.push([c * r - s * sway, y, s * r + c * sway]);
        }
        const fGeo = makeTaperedTube(fPts, [0.004 * S, 0.008 * S, 0.007 * S, 0.006 * S, 0.005 * S, 0.003 * S], 10, 6);
        animGroup.add(makeMesh(`orange_pith_fiber_${i + 1}`, fGeo, matPith));
        fGeo.dispose();
    }

    const dewGeo = new THREE.SphereGeometry(L.rDew, 8, 6);
    const dewSpecs = [
        [0.42, 0.74, 1.05, 1.10],
        [0.65, 0.58, 1.02, 0.85],
        [1.92, 0.68, 1.03, 0.95],
        [3.15, 0.72, 1.02, 0.80],
        [4.55, 0.62, 1.03, 1.00],
        [5.62, 0.80, 0.96, 0.75]
    ];
    for (const [idx, [ang, yFrac, rMul, sc]] of dewSpecs.entries()) {
        const arch = Math.sin(yFrac * Math.PI);
        const r = L.rCore * (0.54 + 0.45 * Math.pow(arch, 0.62)) * rMul;
        const yWorld = L.bowlFloorY + 0.04 * S + (L.coreH - 0.08 * S) * yFrac;
        const dew = makeMesh(`orange_nectar_dew_${idx + 1}`, dewGeo, matNectar, false);
        dew.position.set(Math.sin(ang) * r, yWorld - L.coreCenterY, Math.cos(ang) * r);
        dew.scale.set(sc, sc * 1.18, sc * 0.82);
        corePivot.add(dew);
    }
    dewGeo.dispose();

    const stickerGroup = makeGroup('orchard_sticker_mount');
    const stickerDiscGeo = makeLatheProfile([
        [0, 0], [L.rSticker, 0], [L.rSticker, 0.012 * S], [L.rSticker * 0.92, 0.016 * S], [0, 0.016 * S]
    ], 18);
    const stickerDisc = makeMesh('orchard_sticker_pad', stickerDiscGeo, matPith);
    stickerGroup.add(stickerDisc);
    stickerDiscGeo.dispose();
    mountSurfaceDecal('orchard_sticker_label', stickerDisc, matStickerDecal, [L.rSticker * 1.72, L.rSticker * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: stickerGroup
    });
    const stAng = 0.72;
    stickerGroup.position.set(Math.sin(stAng) * (L.rBowl * 0.95), L.bowlH * 0.56, Math.cos(stAng) * (L.rBowl * 0.95));
    stickerGroup.rotation.set(1.22, stAng, 0, 'YXZ');
    animGroup.add(stickerGroup);

    if (L.hasLeafGarnish) {
        const stemBaseY = L.bowlFloorY + L.coreH * 0.98;
        const stemPts = [
            [0, stemBaseY - 0.03 * S, 0],
            [-0.018 * S, stemBaseY + 0.055 * S, -0.025 * S],
            [-0.048 * S, stemBaseY + 0.145 * S, -0.062 * S],
            [-0.062 * S, stemBaseY + 0.195 * S, -0.075 * S]
        ];
        const stemGeo = makeTaperedTube(stemPts, [0.032 * S, 0.026 * S, 0.022 * S, 0.028 * S], 10, 8);
        animGroup.add(markNamedPart(makeMesh('citrus_crown_stem', stemGeo, matStem)));
        stemGeo.dispose();

        const calyxGeo = makeLatheProfile([
            [0, stemBaseY - 0.015 * S], [0.095 * S, stemBaseY - 0.005 * S],
            [0.088 * S, stemBaseY + 0.026 * S], [0.036 * S, stemBaseY + 0.042 * S], [0, stemBaseY + 0.042 * S]
        ], 10);
        animGroup.add(makeMesh('citrus_calyx_star', calyxGeo, matLeaf));
        calyxGeo.dispose();

        const leafProfile = [
            [0, -0.18], [0.65, -0.08], [1.0, 0.05], [0.55, 0.22],
            [0, 0.30], [-0.55, 0.22], [-1.0, 0.05], [-0.65, -0.08]
        ];
        const leafConfigs = [
            { name: 'citrus_leaf_hero_l', yaw: 0.78, pitch: 0.22, len: 0.44 * S, w: 0.135 * S, start: [-0.022 * S, stemBaseY + 0.08 * S, -0.03 * S] },
            { name: 'citrus_leaf_hero_r', yaw: -2.15, pitch: 0.30, len: 0.34 * S, w: 0.105 * S, start: [-0.035 * S, stemBaseY + 0.11 * S, -0.045 * S] }
        ];
        for (const lf of leafConfigs) {
            const lfGroup = makeGroup(`${lf.name}_grp`);
            lfGroup.position.set(lf.start[0], lf.start[1], lf.start[2]);
            lfGroup.rotation.set(lf.pitch, lf.yaw, 0, 'YXZ');
            const lPath = [
                [0, 0, 0],
                [0, 0.055 * S, lf.len * 0.32],
                [0, 0.042 * S, lf.len * 0.68],
                [0, -0.048 * S, lf.len]
            ];
            const lStations = [
                { t: 0.0, profile: leafProfile, scaleX: lf.w * 0.16, scaleY: 0.012 * S },
                { t: 0.35, profile: leafProfile, scaleX: lf.w * 0.96, scaleY: 0.022 * S },
                { t: 0.72, profile: leafProfile, scaleX: lf.w * 0.74, scaleY: 0.018 * S },
                { t: 1.0, profile: leafProfile, scaleX: lf.w * 0.08, scaleY: 0.008 * S }
            ];
            const lfGeo = bakeConvexEdgeHighlight(makeLoftSurface(lPath, lStations, {
                tubularSeg: 12, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
            }));
            lfGroup.add(markNamedPart(makeMesh(lf.name, lfGeo, matLeaf)));
            lfGeo.dispose();
            animGroup.add(lfGroup);
        }

        const blossomGroup = makeGroup('citrus_blossom_cluster');
        blossomGroup.position.set(0.055 * S, stemBaseY + 0.052 * S, 0.075 * S);
        blossomGroup.rotation.set(0.38, 0.45, -0.18);
        const bPetalGeo = makeSmoothBlob(0.046 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: 0.62, scaleY: 0.24, scaleZ: 1.25, seed: 31 });
        for (let bp = 0; bp < 5; bp++) {
            const ba = (bp / 5) * Math.PI * 2;
            const bm = makeMesh(`citrus_blossom_petal_${bp + 1}`, bPetalGeo, matPith);
            bm.position.set(Math.sin(ba) * 0.048 * S, 0, Math.cos(ba) * 0.048 * S);
            bm.rotation.y = ba;
            bm.rotation.x = -0.22;
            blossomGroup.add(bm);
        }
        bPetalGeo.dispose();
        const stamenGeo = new THREE.SphereGeometry(0.028 * S, 8, 6);
        const stamen = makeMesh('citrus_blossom_stamen', stamenGeo, matGold);
        stamen.position.set(0, 0.012 * S, 0);
        stamen.scale.set(1.0, 0.75, 1.0);
        blossomGroup.add(stamen);
        stamenGeo.dispose();
        animGroup.add(blossomGroup);

        const wedgeAng = petalAngles[0] + 0.05;
        const wDist = L.rBowl * (1.14 + 0.34 * L.peelSpread);
        const wY = Math.max(0.115 * S, L.bowlH * (1.12 - 0.44 * L.peelSpread));
        const wedgeGroup = makeGroup('detached_orange_wedge_grp');
        wedgeGroup.position.set(Math.cos(wedgeAng) * wDist, wY, Math.sin(wedgeAng) * wDist);
        wedgeGroup.rotation.set(0.26, -wedgeAng + 0.45, 0.35, 'YXZ');

        const wPath = [
            [-0.18 * S, 0.04 * S, 0],
            [-0.08 * S, 0.0, 0.055 * S],
            [0.08 * S, 0.0, 0.055 * S],
            [0.18 * S, 0.04 * S, 0]
        ];
        const wStations = [
            { t: 0.0, profile: segProfile, scaleX: 0.025 * S, scaleY: 0.032 * S },
            { t: 0.35, profile: segProfile, scaleX: 0.078 * S, scaleY: 0.095 * S },
            { t: 0.65, profile: segProfile, scaleX: 0.078 * S, scaleY: 0.095 * S },
            { t: 1.0, profile: segProfile, scaleX: 0.025 * S, scaleY: 0.032 * S }
        ];
        const wedgeGeo = makeLoftSurface(wPath, wStations, {
            tubularSeg: 12, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        });
        wedgeGroup.add(markNamedPart(makeMesh('detached_orange_wedge_pulp', wedgeGeo, matPulp)));
        wedgeGeo.dispose();

        const wPithPts = [
            [-0.17 * S, 0.028 * S, 0.015 * S],
            [-0.07 * S, -0.025 * S, 0.092 * S],
            [0.07 * S, -0.025 * S, 0.092 * S],
            [0.17 * S, 0.028 * S, 0.015 * S]
        ];
        const wPithGeo = makeTaperedTube(wPithPts, [0.012 * S, 0.024 * S, 0.024 * S, 0.012 * S], 10, 8, { profile: 'strap', aspect: 0.38 });
        wedgeGroup.add(makeMesh('detached_orange_wedge_pith', wPithGeo, matPith));
        wPithGeo.dispose();
        animGroup.add(wedgeGroup);
    }

    addSocket('pickup_center', animGroup, [0, L.coreCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_giant_orange_main', type: 'sphere', parentNode: animGroup, layer: 'pickup' });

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