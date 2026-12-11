// Asset: kiwi | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl_chibi fresh kiwi platter (whole fuzzy fruit + glossy cut half + 3D seeds + optional acacia board & slices)
// Hardware: handheld_showcase | socket_pickup_center | auto-bottom | 6 knobs across 4 groups

export const meta = {
    id: 'kiwi',
    name: 'Fresh Kiwi Fruit',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['kiwi', 'fruit', 'food', 'pickup', 'culinary', 'fresh', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        cultivar: { type: 'select', group: 'style', default: 'hayward_green', options: ['hayward_green', 'sungold_yellow', 'ruby_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sliceCount: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        hasWoodenBoard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Kiwi Platter', values: { cultivar: 'hayward_green', accentColor: '', sliceCount: 2, hasWoodenBoard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Snack Kiwi Pair', values: { cultivar: 'hayward_green', accentColor: '', sliceCount: 1, hasWoodenBoard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'SunGold Harvest Board', values: { cultivar: 'sungold_yellow', accentColor: '', sliceCount: 3, hasWoodenBoard: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Dewlit Nectar Kiwi', values: { cultivar: 'hayward_green', accentColor: '#76FF03', sliceCount: 2, hasWoodenBoard: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Ruby Red Cut Kiwi', values: { cultivar: 'ruby_red', accentColor: '', sliceCount: 2, hasWoodenBoard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['sliced_watermelon_wedge', 'strawberry_tart_plate', 'citrus_orange_basket', 'wooden_picnic_cutting_board'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeGroup, makeMat, makeMesh,
        makeLatheProfile, makeRoundedBox, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const cultivar = pick(options.cultivar, ['hayward_green', 'sungold_yellow', 'ruby_red'], 'hayward_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sliceCount = clampInt(options.sliceCount, 1, 3, 2);
    const hasWoodenBoard = options.hasWoodenBoard !== undefined ? Boolean(options.hasWoodenBoard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ cultivar, accentColor, sliceCount, hasWoodenBoard, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        hayward_green: { peel: '#8A633C', flesh: '#78C83C', fleshOuter: '#4D9B24', core: '#EEF4C8', ray: '#D7EB9E', dew: '#A6FF4D' },
        sungold_yellow: { peel: '#9A723D', flesh: '#F0C632', fleshOuter: '#D69E18', core: '#FFF8D6', ray: '#FCE68A', dew: '#FFE066' },
        ruby_red: { peel: '#7E563B', flesh: '#A2C93B', fleshOuter: '#6A9B26', core: '#D63858', ray: '#F06A7E', dew: '#FF5C8A' }
    };
    const pal = PALETTES[cultivar] || PALETTES.hayward_green;
    const fleshHex = resolveHex(accentColor, pal.flesh);
    const dewHex = resolveHex(accentColor, pal.dew);

    const L = strictLayout({
        S,
        boardW: 0.37 * S,
        boardD: 0.27 * S,
        boardThick: 0.022 * S,
        boardFootH: 0.008 * S,
        boardTopY: hasWoodenBoard ? 0.030 * S : 0.0,
        rKiwiX: 0.068 * S,
        kiwiLen: 0.175 * S,
        rHalf: 0.068 * S,
        halfH: 0.088 * S,
        rSlice: 0.056 * S,
        sliceThick: 0.020 * S,
        centerY: (hasWoodenBoard ? 0.030 * S : 0.0) + 0.075 * S
    });

    const matPeel = makeMat('mat_kiwi_peel', 'organic_skin', {
        color: pal.peel, roughness: 0.86, metalness: 0.0,
        microTexture: true, microKind: 'cork', normalScale: 0.9, aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matFlesh = makeMat('mat_kiwi_flesh', 'organic_skin', {
        color: fleshHex, roughness: 0.14, metalness: 0.04,
        clearcoat: 0.85, clearcoatRoughness: 0.12, aoMode: 'warm'
    });
    const matCore = makeMat('mat_kiwi_core', 'secondary_trim', {
        color: pal.core, roughness: 0.34, metalness: 0.02, aoMode: 'warm'
    });
    const matSeed = makeMat('mat_kiwi_seed', 'secondary_trim', {
        color: '#1C1714', roughness: 0.10, metalness: 0.08
    });
    const matStem = makeMat('mat_kiwi_stem', 'wood_natural', {
        color: '#4C3321', roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'bark'
    });
    const matMint = makeMat('mat_mint_leaf', 'cloth_accent', {
        color: '#3B9A4A', roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matBoard = makeMat('mat_board_wood', 'wood_natural', {
        color: '#A67242', roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood', aoMode: 'warm'
    });
    const matBoardTrim = makeMat('mat_board_trim', 'secondary_trim', {
        color: '#6C4525', roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood'
    });
    const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDew = makeMat('mat_dew_nectar', 'emissive_core', {
        color: dewHex, roughness: 0.08, metalness: 0.05,
        emissive: dewHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: dewHex, dayEmissiveIntensity: 0.12,
        nightEmissive: dewHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCutDecal = makeCanvasDecal('mat_kiwi_cut_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.49;
        const grad = ctx.createRadialGradient(cx, cy, rad * 0.10, cx, cy, rad);
        grad.addColorStop(0.0, pal.core);
        grad.addColorStop(0.26, pal.ray);
        grad.addColorStop(0.76, fleshHex);
        grad.addColorStop(1.0, pal.fleshOuter);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.ray;
        ctx.globalAlpha = 0.55;
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            ctx.lineWidth = (i % 2 === 0 ? 4.5 : 2.5);
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.16, cy + Math.sin(a) * rad * 0.16);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.84, cy + Math.sin(a) * rad * 0.84);
            ctx.stroke();
        }
        ctx.globalAlpha = 1.0;

        ctx.fillStyle = pal.core;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rad * 0.24, rad * 0.18, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#1B1612';
        for (let i = 0; i < 18; i++) {
            const a = (i / 18) * Math.PI * 2 + 0.1;
            const rx = rad * (0.37 + (i % 2) * 0.05);
            const ry = rad * (0.32 + (i % 2) * 0.05);
            const sx = cx + Math.cos(a) * rx;
            const sy = cy + Math.sin(a) * ry;
            ctx.save();
            ctx.translate(sx, sy);
            ctx.rotate(a);
            ctx.beginPath();
            ctx.ellipse(0, 0, rad * 0.036, rad * 0.019, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.14, metalness: 0.02 });

    const matStickerDecal = makeCanvasDecal('mat_kiwi_sticker_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.lineWidth = w * 0.06;
        ctx.strokeStyle = '#3B8C5A';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#2E6F40';
        ctx.font = `bold ${Math.round(w * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KIWI', cx, cy - h * 0.04, w * 0.64);

        ctx.fillStyle = '#C98A2C';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.fillText('FRESH', cx, cy + h * 0.20, w * 0.56);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.cultivar] || PALETTES.hayward_green;
        const f = rHex(applied.accentColor, p.flesh);
        const d = rHex(applied.accentColor, p.dew);
        if (matByName.mat_kiwi_peel) matByName.mat_kiwi_peel.color.set(p.peel);
        if (matByName.mat_kiwi_flesh) matByName.mat_kiwi_flesh.color.set(f);
        if (matByName.mat_kiwi_core) matByName.mat_kiwi_core.color.set(p.core);
        if (matByName.mat_dew_nectar) {
            matByName.mat_dew_nectar.color.set(d);
            setDayEmissive(matByName.mat_dew_nectar, d, 0.12);
            setNightEmissive(matByName.mat_dew_nectar, d, 1.35);
        }
    });

    if (hasWoodenBoard) {
        const boardGroup = makeGroup('kiwi_board_group');
        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardThick, L.boardD, 0.018 * S, 2, 2.35));
        const boardMesh = markNamedPart(makeMesh('kiwi_serving_board', boardGeo, matBoard));
        boardMesh.position.set(0, L.boardFootH + L.boardThick * 0.5, 0);
        boardGroup.add(boardMesh);
        boardGeo.dispose();

        const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.boardThick * 0.72, 0.072 * S, 0.012 * S, 2, 2.4));
        const handleMesh = markNamedPart(makeMesh('kiwi_board_handle', handleGeo, matBoard));
        handleMesh.position.set(-L.boardW * 0.5 - 0.032 * S, L.boardFootH + L.boardThick * 0.5, 0);
        boardGroup.add(handleMesh);
        handleGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 16);
        const ringMesh = markNamedPart(makeMesh('kiwi_board_ring', ringGeo, matBrass));
        ringMesh.rotation.x = Math.PI * 0.5;
        ringMesh.position.set(-L.boardW * 0.5 - 0.056 * S, L.boardFootH + L.boardThick * 0.5, 0);
        boardGroup.add(ringMesh);
        ringGeo.dispose();

        const cleatGeo = makeRoundedBox(0.036 * S, L.boardFootH + 0.004 * S, L.boardD * 0.78, 0.004 * S, 1, 2.2);
        for (const [idx, sx] of [-1, 1].entries()) {
            const cleat = makeMesh(`kiwi_board_cleat_${idx + 1}`, cleatGeo, matBoardTrim);
            cleat.position.set(sx * L.boardW * 0.34, L.boardFootH * 0.5 + 0.002 * S, 0);
            boardGroup.add(cleat);
        }
        cleatGeo.dispose();

        const spoonGroup = makeGroup('kiwi_tasting_spoon');
        const spoonPts = [
            [-0.068 * S, 0.006 * S, 0],
            [-0.020 * S, 0.008 * S, 0],
            [0.025 * S, 0.005 * S, 0]
        ];
        const spoonHandleGeo = makeTaperedTube(spoonPts, [0.0065 * S, 0.0050 * S, 0.0045 * S], 10, 8, { profile: 'strap', aspect: 0.55 });
        spoonGroup.add(markNamedPart(makeMesh('kiwi_spoon_handle', spoonHandleGeo, matBrass)));
        spoonHandleGeo.dispose();

        const spoonBowlGeo = makeSmoothBlob(0.022 * S, { wSeg: 12, hSeg: 10, amp: 0.04, scaleX: 1.35, scaleY: 0.38, scaleZ: 0.92, seed: 17 });
        const spoonBowl = makeMesh('kiwi_spoon_bowl', spoonBowlGeo, matBrass);
        spoonBowl.position.set(0.042 * S, 0.006 * S, 0);
        spoonGroup.add(spoonBowl);
        spoonBowlGeo.dispose();

        spoonGroup.position.set(0.072 * S, L.boardTopY - 0.001 * S, -0.088 * S);
        spoonGroup.rotation.y = -0.24 + (rand() - 0.5) * 0.06;
        boardGroup.add(spoonGroup);

        animGroup.add(boardGroup);
    }

    const wholeGroup = makeGroup('kiwi_whole_group');
    const halfLen = L.kiwiLen * 0.5;
    const wholeProfile = [];
    for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        const ang = t * Math.PI;
        const r = Math.sin(ang) * L.rKiwiX * (0.94 + 0.06 * Math.sin(t * Math.PI));
        const y = -halfLen + t * L.kiwiLen;
        wholeProfile.push([i === 0 || i === 14 ? 0 : r, y]);
    }
    const wholeGeo = makeLatheProfile(wholeProfile, 20, [1.0, 1.0, 0.94]);
    const wholeBody = markNamedPart(makeMesh('kiwi_whole_body', wholeGeo, matPeel));
    wholeGroup.add(wholeBody);
    wholeGeo.dispose();

    const calyxGeo = makeLatheProfile([
        [0, halfLen - 0.008 * S], [0.015 * S, halfLen - 0.004 * S],
        [0.011 * S, halfLen + 0.006 * S], [0.005 * S, halfLen + 0.003 * S], [0, halfLen + 0.001 * S]
    ], 10);
    wholeGroup.add(markNamedPart(makeMesh('kiwi_whole_stem_calyx', calyxGeo, matStem)));
    calyxGeo.dispose();

    const stemNubGeo = makeLatheProfile([
        [0, halfLen - 0.002 * S], [0.0055 * S, halfLen - 0.002 * S],
        [0.0042 * S, halfLen + 0.016 * S], [0, halfLen + 0.018 * S]
    ], 8);
    wholeGroup.add(makeMesh('kiwi_whole_stem_nub', stemNubGeo, matStem));
    stemNubGeo.dispose();

    const blossomGeo = makeLatheProfile([
        [0, -halfLen - 0.004 * S], [0.012 * S, -halfLen - 0.002 * S],
        [0.014 * S, -halfLen + 0.005 * S], [0, -halfLen + 0.006 * S]
    ], 10);
    wholeGroup.add(makeMesh('kiwi_whole_blossom_end', blossomGeo, matStem));
    blossomGeo.dispose();

    mountSurfaceDecal('kiwi_produce_sticker', wholeBody, matStickerDecal, [0.044 * S, 0.044 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0.008 * S, 0.012 * S], parent: wholeGroup
    });

    wholeGroup.rotation.set(0.14, 0.34, -Math.PI * 0.5 + (rand() - 0.5) * 0.08);
    wholeGroup.position.set(-0.052 * S, L.boardTopY + L.rKiwiX * 0.88, -0.026 * S);
    animGroup.add(wholeGroup);

    const halfGroup = makeGroup('kiwi_half_group');
    const halfSkinProfile = [];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const ang = t * Math.PI * 0.5;
        const r = Math.sin(ang) * L.rHalf;
        const y = (1 - Math.cos(ang)) * L.halfH;
        halfSkinProfile.push([i === 0 ? 0 : r, y]);
    }
    halfSkinProfile.push([L.rHalf * 0.90, L.halfH]);
    halfSkinProfile.push([0, L.halfH - 0.008 * S]);
    const halfSkinGeo = makeLatheProfile(halfSkinProfile, 22, [1.0, 1.0, 0.94]);
    halfGroup.add(markNamedPart(makeMesh('kiwi_half_skin', halfSkinGeo, matPeel)));
    halfSkinGeo.dispose();

    const rFlesh = L.rHalf * 0.91;
    const halfFleshGeo = makeLatheProfile([
        [0, L.halfH - 0.014 * S],
        [rFlesh * 0.96, L.halfH - 0.012 * S],
        [rFlesh, L.halfH + 0.002 * S],
        [rFlesh * 0.94, L.halfH + 0.006 * S],
        [0, L.halfH + 0.006 * S]
    ], 22, [1.0, 1.0, 0.94]);
    const halfFleshMesh = markNamedPart(makeMesh('kiwi_half_flesh', halfFleshGeo, matFlesh));
    halfGroup.add(halfFleshMesh);
    halfFleshGeo.dispose();

    mountSurfaceDecal('kiwi_half_cross_section', halfFleshMesh, matCutDecal, [rFlesh * 1.72, rFlesh * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: halfGroup
    });

    const coreGeo = makeSmoothBlob(L.rHalf * 0.21, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.15, scaleY: 0.28, scaleZ: 0.85, seed: 5 });
    const coreMesh = makeMesh('kiwi_half_core', coreGeo, matCore);
    coreMesh.position.set(0, L.halfH + 0.0065 * S, 0);
    halfGroup.add(coreMesh);
    coreGeo.dispose();

    const seedGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
    for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 + 0.15;
        const seed = makeMesh(`kiwi_half_seed_${i + 1}`, seedGeo, matSeed);
        seed.position.set(Math.cos(a) * rFlesh * 0.42, L.halfH + 0.0085 * S, Math.sin(a) * rFlesh * 0.37);
        seed.scale.set(1.35, 0.55, 0.78);
        seed.rotation.y = -a;
        halfGroup.add(seed);
    }
    seedGeo.dispose();

    halfGroup.rotation.set(0.46, -0.26, -0.10);
    halfGroup.position.set(0.072 * S, L.boardTopY + 0.001 * S, 0.044 * S);
    animGroup.add(halfGroup);

    const buildKiwiSlice = (idx, posXYZ, rotXYZ) => {
        const sGroup = makeGroup(`kiwi_slice_${idx}_group`);
        const sSkinGeo = makeLatheProfile([
            [0, 0], [L.rSlice * 0.96, 0], [L.rSlice, L.sliceThick * 0.5],
            [L.rSlice * 0.96, L.sliceThick], [0, L.sliceThick]
        ], 20, [1.0, 1.0, 0.94]);
        sGroup.add(markNamedPart(makeMesh(`kiwi_slice_${idx}_skin`, sSkinGeo, matPeel)));
        sSkinGeo.dispose();

        const rSlFlesh = L.rSlice * 0.90;
        const sFleshGeo = makeLatheProfile([
            [0, 0.002 * S], [rSlFlesh, 0.002 * S],
            [rSlFlesh, L.sliceThick + 0.0025 * S], [0, L.sliceThick + 0.0025 * S]
        ], 20, [1.0, 1.0, 0.94]);
        const sFleshMesh = markNamedPart(makeMesh(`kiwi_slice_${idx}_flesh`, sFleshGeo, matFlesh));
        sGroup.add(sFleshMesh);
        sFleshGeo.dispose();

        mountSurfaceDecal(`kiwi_slice_${idx}_decal`, sFleshMesh, matCutDecal, [rSlFlesh * 1.72, rSlFlesh * 1.62], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: sGroup
        });

        sGroup.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
        sGroup.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);
        animGroup.add(sGroup);
    };

    if (sliceCount >= 2) {
        buildKiwiSlice(2, [-0.078 * S, L.boardTopY + 0.006 * S, 0.064 * S], [0.24, 0.32, -0.14]);
    }
    if (sliceCount >= 3) {
        buildKiwiSlice(3, [-0.004 * S, L.boardTopY + 0.015 * S, 0.088 * S], [0.30, -0.14, 0.12]);
    }

    const mintGroup = makeGroup('kiwi_mint_garnish');
    const stemPts = [
        [-0.012 * S, -0.022 * S, 0.004 * S],
        [0.002 * S, 0.006 * S, -0.004 * S],
        [0.014 * S, 0.032 * S, -0.010 * S]
    ];
    const mintStemGeo = makeTaperedTube(stemPts, [0.0045 * S, 0.0032 * S, 0.0022 * S], 8, 6);
    mintGroup.add(makeMesh('kiwi_mint_stem', mintStemGeo, matMint));
    mintStemGeo.dispose();

    const leafGeo = makeCurvedPatch(0.036 * S, 0.056 * S, 0.0045 * S, 0.32, 0.24, { segX: 6, segY: 6, oval: 0.92 });
    const leaf1 = markNamedPart(makeMesh('kiwi_mint_leaf_1', leafGeo, matMint));
    leaf1.position.set(-0.012 * S, 0.024 * S, 0.012 * S);
    leaf1.rotation.set(-0.68, -0.45, 0.42);
    mintGroup.add(leaf1);

    const leaf2 = makeMesh('kiwi_mint_leaf_2', leafGeo, matMint);
    leaf2.position.set(0.024 * S, 0.036 * S, -0.004 * S);
    leaf2.rotation.set(-0.52, 0.62, -0.48);
    leaf2.scale.setScalar(0.84);
    mintGroup.add(leaf2);
    leafGeo.dispose();

    mintGroup.position.set(0.012 * S, L.boardTopY + 0.072 * S, -0.024 * S);
    animGroup.add(mintGroup);

    const dewGeo = new THREE.SphereGeometry(0.0068 * S, 10, 8);
    const dewSpecs = [
        [1, 0.092 * S, L.boardTopY + 0.088 * S, 0.056 * S, 1.0],
        [2, 0.050 * S, L.boardTopY + 0.082 * S, 0.072 * S, 0.82],
        [3, -0.036 * S, L.boardTopY + L.rKiwiX * 1.72, -0.018 * S, 0.90]
    ];
    for (const [di, dx, dy, dz, ds] of dewSpecs) {
        const dew = makeMesh(`kiwi_dew_${di}`, dewGeo, matDew, false);
        dew.position.set(dx, dy, dz);
        dew.scale.set(ds, ds * 0.72, ds);
        animGroup.add(dew);
    }
    dewGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_kiwi_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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