// Asset: cake_slice | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Artisan layered cake slice pickup with sculpted frosting, glossy fruit, chocolate plaque, festive candle, and optional porcelain plate + fork.
export const meta = {
    id: 'cake_slice',
    name: 'Artisan Layer Cake Slice',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['cake', 'dessert', 'bakery', 'food', 'pastry', 'pickup', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'strawberry', options: ['strawberry', 'chocolate', 'matcha'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        layerCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasPlateAndFork: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Strawberry Shortcake', values: { flavor: 'strawberry', accentColor: '', layerCount: 3, hasPlateAndFork: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Matcha Bite', values: { flavor: 'matcha', accentColor: '', layerCount: 2, hasPlateAndFork: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Chocolate Gateau', values: { flavor: 'chocolate', accentColor: '', layerCount: 4, hasPlateAndFork: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Candlelit Birthday Slice', values: { flavor: 'strawberry', accentColor: '#FF9E2C', layerCount: 3, hasPlateAndFork: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Matcha Berry Stack', values: { flavor: 'matcha', accentColor: '#FF4D6D', layerCount: 4, hasPlateAndFork: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['glazed_donut_plate', 'iced_matcha_latte', 'butter_croissant_basket', 'berry_tartlet_platter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeBeveledExtrude, makeLatheProfile, makeRoundedBox,
        makeSmoothBlob, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['strawberry', 'chocolate', 'matcha'], 'strawberry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const layerCount = clampInt(options.layerCount, 2, 4, 3);
    const hasPlateAndFork = options.hasPlateAndFork !== undefined ? Boolean(options.hasPlateAndFork) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, layerCount, hasPlateAndFork, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        strawberry: {
            sponge: '#F2CA85',
            cream: '#FFF7EB',
            glaze: '#F57C96',
            fruit: '#D92644',
            berry: '#3A4B9C',
            candle: '#FF8FA3',
            plaque: '#4A2B1D'
        },
        chocolate: {
            sponge: '#6B3E26',
            cream: '#E8C6A2',
            glaze: '#3E2216',
            fruit: '#C92A3E',
            berry: '#D49A3A',
            candle: '#F4C95D',
            plaque: '#2C170E'
        },
        matcha: {
            sponge: '#8CB369',
            cream: '#FAF6E8',
            glaze: '#5B8C45',
            fruit: '#E03C52',
            berry: '#5C3A21',
            candle: '#F7A9A8',
            plaque: '#3B281E'
        }
    };
    const pal = PALETTES[flavor] || PALETTES.strawberry;
    const fruitHex = resolveHex(accentColor, pal.fruit);
    const flameHex = resolveHex(accentColor, '#FF9E2C');

    const plateWellY = hasPlateAndFork ? 0.015 * S : 0;
    const spongeH = 0.036 * S;
    const creamH = 0.015 * S;
    const totalCakeH = layerCount * spongeH + (layerCount - 1) * creamH;

    const L = strictLayout({
        S,
        layerCount,
        hasPlateAndFork,
        rPlate: 0.242 * S,
        plateH: 0.028 * S,
        plateWellY,
        cakeBaseY: hasPlateAndFork ? plateWellY - 0.002 * S : 0,
        rWedge: 0.236 * S,
        halfArc: 0.454,
        zTip: 0.146 * S,
        spongeH,
        creamH,
        totalCakeH,
        glazeH: 0.016 * S,
        frostThick: 0.012 * S,
        rSwirl: 0.024 * S,
        rFruit: 0.030 * S,
        rCandle: 0.0095 * S,
        candleH: 0.068 * S
    });

    const matSponge = makeMat('mat_cake_sponge', 'organic_skin', {
        color: pal.sponge, roughness: 0.84, metalness: 0.0,
        aoMode: 'warm', aoAxis: 'uniform', microKind: 'cork'
    });
    const matCream = makeMat('mat_cake_cream', 'organic_skin', {
        color: pal.cream, roughness: 0.56, metalness: 0.0,
        aoMode: 'warm', aoAxis: 'uniform'
    });
    const matGlaze = makeMat('mat_cake_glaze', 'primary_surface', {
        color: pal.glaze, roughness: 0.18, metalness: 0.04,
        clearcoat: 0.65, clearcoatRoughness: 0.14, aoMode: 'warm', aoAxis: 'uniform'
    });
    const matFruit = makeMat('mat_cake_fruit', 'secondary_trim', {
        color: fruitHex, roughness: 0.14, metalness: 0.02,
        clearcoat: 0.78, clearcoatRoughness: 0.10, aoMode: 'warm'
    });
    const matBerry = makeMat('mat_cake_berry', 'secondary_trim', {
        color: pal.berry, roughness: 0.20, metalness: 0.04, clearcoat: 0.55
    });
    const matLeaf = makeMat('mat_cake_leaf', 'cloth_accent', {
        color: '#3D8C40', roughness: 0.68, metalness: 0.0, aoMode: 'warm'
    });
    const matSeed = makeMat('mat_cake_seed', 'secondary_trim', {
        color: '#F3D078', roughness: 0.42, metalness: 0.05
    });
    const matChoco = makeMat('mat_choco_plaque', 'secondary_trim', {
        color: pal.plaque, roughness: 0.34, metalness: 0.04
    });
    const matPlate = makeMat('mat_plate_ceramic', 'stone_mineral', {
        color: '#FAF6F0', roughness: 0.22, metalness: 0.04,
        clearcoat: 0.52, clearcoatRoughness: 0.14
    });
    const matGold = makeMat('mat_metal_gold', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCandle = makeMat('mat_candle_wax', 'cloth_accent', {
        color: pal.candle, roughness: 0.46, metalness: 0.0
    });
    const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
        color: '#FFD166', roughness: 0.12, metalness: 0.0,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3C2014';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F3D078';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 34);
        ctx.lineTo(w * 0.54, 48);
        ctx.lineTo(w * 0.62, 48);
        ctx.lineTo(w * 0.55, 56);
        ctx.lineTo(w * 0.58, 70);
        ctx.lineTo(w * 0.5, 62);
        ctx.lineTo(w * 0.42, 70);
        ctx.lineTo(w * 0.45, 56);
        ctx.lineTo(w * 0.38, 48);
        ctx.lineTo(w * 0.46, 48);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PATISSERIE', w * 0.5, h * 0.62, w - 44);
        ctx.font = 'italic 20px Georgia, serif';
        ctx.fillStyle = '#F7E3B5';
        ctx.fillText('Grand Cru', w * 0.5, h * 0.80, w - 56);
    }, { width: 256, height: 160, roughness: 0.30, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.strawberry;
        const fCol = rHex(applied.accentColor, p.fruit);
        const flCol = rHex(applied.accentColor, '#FF9E2C');
        if (matByName.mat_cake_sponge) matByName.mat_cake_sponge.color.set(p.sponge);
        if (matByName.mat_cake_cream) matByName.mat_cake_cream.color.set(p.cream);
        if (matByName.mat_cake_glaze) matByName.mat_cake_glaze.color.set(p.glaze);
        if (matByName.mat_cake_fruit) matByName.mat_cake_fruit.color.set(fCol);
        if (matByName.mat_cake_berry) matByName.mat_cake_berry.color.set(p.berry);
        if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.candle);
        if (matByName.mat_choco_plaque) matByName.mat_choco_plaque.color.set(p.plaque);
        if (matByName.mat_candle_flame) {
            setDayEmissive(matByName.mat_candle_flame, flCol, 0.35);
            setNightEmissive(matByName.mat_candle_flame, flCol, 1.55);
        }
    });

    const buildWedgePoints2D = (rOuter, zTipVal, arcHalf, segs = 12) => {
        const pts = [[0, -zTipVal]];
        for (let i = 0; i <= segs; i++) {
            const a = -arcHalf + (i / segs) * (arcHalf * 2);
            pts.push([Math.sin(a) * rOuter, -zTipVal + Math.cos(a) * rOuter]);
        }
        return pts;
    };

    const buildArcWallPoints2D = (rInner, rOuter, zTipVal, arcHalf, segs = 12) => {
        const pts = [];
        for (let i = 0; i <= segs; i++) {
            const a = -arcHalf + (i / segs) * (arcHalf * 2);
            pts.push([Math.sin(a) * rOuter, -zTipVal + Math.cos(a) * rOuter]);
        }
        for (let i = segs; i >= 0; i--) {
            const a = -arcHalf + (i / segs) * (arcHalf * 2);
            pts.push([Math.sin(a) * rInner, -zTipVal + Math.cos(a) * rInner]);
        }
        return pts;
    };

    const evalArcPointXZ = (rVal, frac) => {
        const a = -L.halfArc + frac * (L.halfArc * 2);
        return [Math.sin(a) * rVal, L.zTip - Math.cos(a) * rVal];
    };

    if (hasPlateAndFork) {
        const plateGeo = makeLatheProfile([
            [0, 0.004 * S], [L.rPlate * 0.56, 0.004 * S], [L.rPlate * 0.62, 0],
            [L.rPlate * 0.70, 0], [L.rPlate * 0.78, 0.009 * S], [L.rPlate, L.plateH],
            [L.rPlate * 0.96, L.plateH + 0.003 * S], [L.rPlate * 0.72, L.plateWellY],
            [0, L.plateWellY]
        ], 24);
        animGroup.add(markNamedPart(makeMesh('cake_plate_body', plateGeo, matPlate)));
        plateGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlate * 0.94, L.plateH + 0.001 * S], [L.rPlate * 1.01, L.plateH - 0.001 * S],
            [L.rPlate * 1.01, L.plateH + 0.005 * S], [L.rPlate * 0.94, L.plateH + 0.005 * S]
        ], 24));
        animGroup.add(makeMesh('cake_plate_gold_rim', rimGeo, matGold));
        rimGeo.dispose();

        const forkGroup = makeGroup('cake_dessert_fork');
        forkGroup.position.set(-0.156 * S, L.plateWellY + 0.0045 * S, 0.012 * S);
        forkGroup.rotation.set(0.055, -0.22, 0.04);

        const handleGeo = makeTaperedTube([
            [0, 0, -0.072 * S], [0, -0.002 * S, -0.025 * S],
            [0, -0.003 * S, 0.018 * S], [0, 0.001 * S, 0.042 * S]
        ], [0.0068 * S, 0.0042 * S, 0.0036 * S, 0.0085 * S], 10, 6, { profile: 'strap', aspect: 0.42 });
        forkGroup.add(makeMesh('fork_handle', handleGeo, matGold));
        handleGeo.dispose();

        const headGeo = makeRoundedBox(0.020 * S, 0.004 * S, 0.016 * S, 0.0018 * S, 1, 2.3);
        const headMesh = makeMesh('fork_head', headGeo, matGold);
        headMesh.position.set(0, 0.001 * S, 0.048 * S);
        forkGroup.add(headMesh);
        headGeo.dispose();

        for (let t = -1; t <= 1; t++) {
            const tineGeo = makeTaperedTube([
                [t * 0.0068 * S, 0.001 * S, 0.052 * S],
                [t * 0.0068 * S, 0.0035 * S, 0.078 * S]
            ], [0.0020 * S, 0.0010 * S], 4, 5);
            forkGroup.add(makeMesh(`fork_tine_${t + 2}`, tineGeo, matGold));
            tineGeo.dispose();
        }
        animGroup.add(markNamedPart(forkGroup));
    }

    const spongePts = buildWedgePoints2D(L.rWedge, L.zTip, L.halfArc, 12);
    const creamPts = buildWedgePoints2D(L.rWedge - 0.004 * S, L.zTip - 0.004 * S, L.halfArc * 0.985, 12);

    const spongeGeo = makeBeveledExtrude(spongePts, L.spongeH, 0.003 * S, {
        axis: 'z', cornerRadius: 0.006 * S, cornerSegments: 2, bevelDepth: 0.0025 * S, bevelSegments: 2
    });
    const creamGeo = makeBeveledExtrude(creamPts, L.creamH, 0.0025 * S, {
        axis: 'z', cornerRadius: 0.005 * S, cornerSegments: 2, bevelDepth: 0.002 * S, bevelSegments: 2
    });

    let curY = L.cakeBaseY;
    for (let i = 0; i < layerCount; i++) {
        const sp = makeMesh(`cake_sponge_layer_${i + 1}`, spongeGeo, matSponge);
        sp.rotation.x = -Math.PI * 0.5;
        sp.position.y = curY + L.spongeH * 0.5;
        animGroup.add(i === 0 ? markNamedPart(sp) : sp);
        curY += L.spongeH;

        if (i < layerCount - 1) {
            const cr = makeMesh(`cake_cream_layer_${i + 1}`, creamGeo, matCream);
            cr.rotation.x = -Math.PI * 0.5;
            cr.position.y = curY + L.creamH * 0.5;
            animGroup.add(i === 0 ? markNamedPart(cr) : cr);

            const chunkGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 0.72, scaleY: 0.62, scaleZ: 1.18, seed: 21 + i });
            for (const sgn of [-1, 1]) {
                for (let k = 0; k < 2; k++) {
                    const dist = (0.075 + k * 0.078) * S;
                    const sideX = sgn * Math.sin(L.halfArc) * dist;
                    const sideZ = L.zTip - Math.cos(L.halfArc) * dist;
                    const chunk = makeMesh(`cake_filling_fruit_${i + 1}_${sgn > 0 ? 'l' : 'r'}_${k + 1}`, chunkGeo, matFruit);
                    chunk.position.set(sideX, curY + L.creamH * 0.5, sideZ);
                    chunk.rotation.y = sgn * L.halfArc;
                    animGroup.add(chunk);
                }
            }
            chunkGeo.dispose();
            curY += L.creamH;
        }
    }
    spongeGeo.dispose();
    creamGeo.dispose();

    const backWallPts = buildArcWallPoints2D(L.rWedge - 0.005 * S, L.rWedge + L.frostThick, L.zTip, L.halfArc * 1.02, 12);
    const backWallGeo = makeBeveledExtrude(backWallPts, L.totalCakeH + 0.004 * S, 0.004 * S, {
        axis: 'z', cornerRadius: 0.004 * S, cornerSegments: 2, bevelDepth: 0.003 * S, bevelSegments: 2
    });
    const backWall = makeMesh('cake_back_frosting', backWallGeo, matCream);
    backWall.rotation.x = -Math.PI * 0.5;
    backWall.position.y = L.cakeBaseY + L.totalCakeH * 0.5;
    animGroup.add(markNamedPart(backWall));
    backWallGeo.dispose();

    const beadGeo = makeSmoothBlob(0.0135 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 0.85, scaleZ: 1.05, seed: 44 });
    for (let b = 0; b < 7; b++) {
        const frac = 0.08 + (b / 6) * 0.84;
        const [bx, bz] = evalArcPointXZ(L.rWedge + L.frostThick + 0.004 * S, frac);
        const bead = makeMesh(`cake_back_piping_${b + 1}`, beadGeo, matCream);
        bead.position.set(bx, L.cakeBaseY + 0.011 * S, bz);
        animGroup.add(bead);
    }
    beadGeo.dispose();

    const cakeTopY = L.cakeBaseY + L.totalCakeH;
    const glazePts = buildWedgePoints2D(L.rWedge + L.frostThick + 0.004 * S, L.zTip + 0.004 * S, L.halfArc * 1.03, 12);
    const glazeGeo = makeBeveledExtrude(glazePts, L.glazeH, 0.0055 * S, {
        axis: 'z', cornerRadius: 0.008 * S, cornerSegments: 2, bevelDepth: 0.0045 * S, bevelSegments: 2
    });
    const glazeMesh = makeMesh('cake_top_glaze', glazeGeo, matGlaze);
    glazeMesh.rotation.x = -Math.PI * 0.5;
    glazeMesh.position.y = cakeTopY + L.glazeH * 0.5 - 0.002 * S;
    animGroup.add(markNamedPart(glazeMesh));
    glazeGeo.dispose();

    const dripLengths = [0.056, 0.082, 0.048, 0.090, 0.064, 0.050];
    for (let d = 0; d < dripLengths.length; d++) {
        const frac = 0.10 + (d / (dripLengths.length - 1)) * 0.80;
        const [dx, dz] = evalArcPointXZ(L.rWedge + L.frostThick + 0.002 * S, frac);
        const dLen = Math.min(dripLengths[d] * S, L.totalCakeH * 0.78);
        const dripGeo = makeTaperedTube([
            [dx, cakeTopY + 0.004 * S, dz],
            [dx * 1.01, cakeTopY - dLen * 0.55, dz * 1.01],
            [dx * 1.015, cakeTopY - dLen, dz * 1.015]
        ], [0.0072 * S, 0.0052 * S, 0.0082 * S], 8, 7);
        animGroup.add(makeMesh(`cake_back_drip_${d + 1}`, dripGeo, matGlaze));
        dripGeo.dispose();
    }

    const sideDripSpecs = [
        [1, 0.085, 0.044],
        [1, 0.165, 0.062],
        [-1, 0.125, 0.052]
    ];
    for (let sd = 0; sd < sideDripSpecs.length; sd++) {
        const [sgn, distF, lenF] = sideDripSpecs[sd];
        const dist = distF * S;
        const sx = sgn * Math.sin(L.halfArc * 1.02) * dist;
        const sz = L.zTip - Math.cos(L.halfArc * 1.02) * dist;
        const dLen = Math.min(lenF * S, L.totalCakeH * 0.62);
        const sDripGeo = makeTaperedTube([
            [sx, cakeTopY + 0.003 * S, sz],
            [sx, cakeTopY - dLen * 0.55, sz],
            [sx, cakeTopY - dLen, sz]
        ], [0.0062 * S, 0.0044 * S, 0.0070 * S], 7, 6);
        animGroup.add(makeMesh(`cake_side_drip_${sd + 1}`, sDripGeo, matGlaze));
        sDripGeo.dispose();
    }

    const glazeTopY = cakeTopY + L.glazeH - 0.002 * S;
    const swirlGeo = makeLatheProfile([
        [0, 0], [L.rSwirl, 0.004 * S], [L.rSwirl * 1.05, 0.013 * S],
        [L.rSwirl * 0.72, 0.022 * S], [L.rSwirl * 0.76, 0.030 * S],
        [L.rSwirl * 0.36, 0.040 * S], [0.003 * S, 0.048 * S], [0, 0.049 * S]
    ], 14);

    const rosetteCoords = [
        [0, -0.048 * S, 1.12],
        [0.056 * S, -0.044 * S, 0.86],
        [-0.056 * S, -0.044 * S, 0.86]
    ];
    for (let r = 0; r < rosetteCoords.length; r++) {
        const [rx, rz, rs] = rosetteCoords[r];
        const ros = makeMesh(`cake_cream_rosette_${r + 1}`, swirlGeo, matCream);
        ros.position.set(rx, glazeTopY - 0.003 * S, rz);
        ros.scale.setScalar(rs);
        ros.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
        animGroup.add(r === 0 ? markNamedPart(ros) : ros);
    }
    swirlGeo.dispose();

    const strawberryGroup = makeGroup('cake_hero_strawberry');
    strawberryGroup.position.set(0.002 * S, glazeTopY + 0.030 * S, -0.046 * S);
    strawberryGroup.rotation.set(0.16, 0.22, -0.14);

    const berryGeo = makeLatheProfile([
        [0, 0], [L.rFruit * 0.78, 0.005 * S], [L.rFruit, 0.018 * S],
        [L.rFruit * 0.84, 0.038 * S], [L.rFruit * 0.44, 0.056 * S],
        [0.005 * S, 0.065 * S], [0, 0.066 * S]
    ], 16);
    strawberryGroup.add(makeMesh('strawberry_body', berryGeo, matFruit));
    berryGeo.dispose();

    const calyxGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.1, scaleX: 0.58, scaleY: 0.22, scaleZ: 1.45, seed: 71 });
    for (let c = 0; c < 5; c++) {
        const a = (c / 5) * Math.PI * 2;
        const leaf = makeMesh(`strawberry_calyx_${c + 1}`, calyxGeo, matLeaf);
        leaf.position.set(Math.sin(a) * 0.015 * S, 0.004 * S, Math.cos(a) * 0.015 * S);
        leaf.rotation.set(-0.26, a, 0);
        strawberryGroup.add(leaf);
    }
    calyxGeo.dispose();

    const seedGeo = makeSmoothBlob(0.0026 * S, { wSeg: 6, hSeg: 5, scaleX: 0.75, scaleY: 1.25, scaleZ: 0.75, seed: 83 });
    for (let sd = 0; sd < 8; sd++) {
        const row = sd % 2;
        const a = (sd / 8) * Math.PI * 2 + row * 0.35;
        const sy = (0.020 + row * 0.018) * S;
        const rAtY = (row === 0 ? 0.96 : 0.76) * L.rFruit;
        const seed = makeMesh(`strawberry_seed_${sd + 1}`, seedGeo, matSeed, false);
        seed.position.set(Math.sin(a) * rAtY, sy, Math.cos(a) * rAtY);
        strawberryGroup.add(seed);
    }
    seedGeo.dispose();
    animGroup.add(markNamedPart(strawberryGroup));

    const sideBerryGeo = makeSmoothBlob(0.0145 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleY: 0.88, seed: 95 });
    for (const [idx, bx, bz] of [
        [1, -0.054 * S, -0.036 * S],
        [2, 0.036 * S, -0.010 * S]
    ]) {
        const sb = makeMesh(`cake_accent_berry_${idx}`, sideBerryGeo, matBerry);
        sb.position.set(bx, glazeTopY + 0.012 * S, bz);
        animGroup.add(sb);
    }
    sideBerryGeo.dispose();

    const plaqueW = 0.062 * S;
    const plaqueH = 0.038 * S;
    const plaqueD = 0.007 * S;
    const plaqueGeo = makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.0025 * S, 1, 2.5);
    const plaqueMesh = makeMesh('cake_brand_plaque', plaqueGeo, matChoco);
    plaqueMesh.position.set(0.056 * S, glazeTopY + 0.022 * S, -0.038 * S);
    plaqueMesh.rotation.set(-0.22, -0.34, -0.08);
    animGroup.add(markNamedPart(plaqueMesh));
    plaqueGeo.dispose();

    mountSurfaceDecal('cake_brand_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.86], {
        face: '+z', surfaceOffset: 0.0025 * S, alignToNormal: true
    });

    const candleGroup = makeGroup('cake_birthday_candle');
    candleGroup.position.set(-0.006 * S, glazeTopY - 0.004 * S, 0.042 * S);
    candleGroup.rotation.set(0.04, 0.12, -0.05);

    const candleGeo = makeLatheProfile([
        [0, 0], [L.rCandle, 0], [L.rCandle * 0.96, L.candleH], [0, L.candleH]
    ], 12);
    candleGroup.add(makeMesh('candle_wax_body', candleGeo, matCandle));
    candleGeo.dispose();

    const holderGeo = makeLatheProfile([
        [0, 0], [L.rCandle * 1.48, 0.002 * S], [L.rCandle * 1.38, 0.012 * S],
        [L.rCandle * 1.06, 0.014 * S], [L.rCandle * 1.06, 0]
    ], 12);
    candleGroup.add(makeMesh('candle_gold_holder', holderGeo, matGold));
    holderGeo.dispose();

    const flameGeo = makeLatheProfile([
        [0, L.candleH + 0.005 * S], [0.0085 * S, L.candleH + 0.015 * S],
        [0.0055 * S, L.candleH + 0.028 * S], [0, L.candleH + 0.038 * S]
    ], 10);
    candleGroup.add(makeMesh('candle_flame_core', flameGeo, matFlame, false));
    flameGeo.dispose();
    animGroup.add(markNamedPart(candleGroup));

    const sprinkleGeo = makeRoundedBox(0.011 * S, 0.0035 * S, 0.004 * S, 0.0014 * S, 1, 2.2);
    const sprinkleCoords = [
        [0.018, 0.014, 0.4], [-0.024, 0.026, -0.7], [0.008, 0.088, 1.1],
        [-0.016, 0.072, 0.2], [0.032, 0.044, -1.2], [-0.038, 0.002, 0.8]
    ];
    for (let sp = 0; sp < sprinkleCoords.length; sp++) {
        const [sx, sz, sRot] = sprinkleCoords[sp];
        const spr = makeMesh(`cake_sprinkle_${sp + 1}`, sprinkleGeo, sp % 2 === 0 ? matSeed : matCream, false);
        spr.position.set(sx * S, glazeTopY + 0.001 * S, sz * S);
        spr.rotation.y = sRot;
        animGroup.add(spr);
    }
    sprinkleGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.cakeBaseY + L.totalCakeH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_cake_slice_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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