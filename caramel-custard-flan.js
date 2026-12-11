// Asset: caramel_custard_flan | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Caramel Custard Flan on Gilded Bistro Plate with Caramel Drips, Cream Rosette & Spoon
export const meta = {
    id: 'caramel_custard_flan',
    name: 'Caramel Custard Flan',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['flan', 'pudding', 'dessert', 'custard', 'caramel', 'food', 'cafe', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'classic_caramel', options: ['classic_caramel', 'matcha_custard', 'berry_creme'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        flanHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.06 },
        hasGarnish: { type: 'boolean', group: 'structure', default: true },
        hasSpoon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Bistro Flan',
            values: { flavor: 'classic_caramel', accentColor: '', flanHeight: 1.0, hasGarnish: true, hasSpoon: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Petite Cafe Custard',
            values: { flavor: 'classic_caramel', accentColor: '', flanHeight: 0.78, hasGarnish: false, hasSpoon: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Royal Tall Flan',
            values: { flavor: 'classic_caramel', accentColor: '#FF9E2C', flanHeight: 1.28, hasGarnish: true, hasSpoon: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Midnight Bistro Glow',
            values: { flavor: 'berry_creme', accentColor: '#FF9E2C', flanHeight: 1.06, hasGarnish: true, hasSpoon: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Kyoto Matcha Purin',
            values: { flavor: 'matcha_custard', accentColor: '', flanHeight: 0.92, hasGarnish: true, hasSpoon: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['strawberry_shortcake_slice', 'artisan_croissant_plate', 'matcha_parfait_cup', 'glazed_berry_tart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeGroup,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['classic_caramel', 'matcha_custard', 'berry_creme'], 'classic_caramel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const flanHeight = clamp(options.flanHeight, 0.78, 1.28, 1.0);
    const hasGarnish = options.hasGarnish !== undefined ? Boolean(options.hasGarnish) : true;
    const hasSpoon = options.hasSpoon !== undefined ? Boolean(options.hasSpoon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, flanHeight, hasGarnish, hasSpoon, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_caramel: { custard: '#F7D27A', glaze: '#8B360E', plate: '#FFF6E5', rim: '#D4A24C', berry: '#D62839', glow: '#FF9E2C' },
        matcha_custard: { custard: '#9AC870', glaze: '#5A3214', plate: '#F6F3E8', rim: '#C9A24B', berry: '#C93B4B', glow: '#FFD166' },
        berry_creme: { custard: '#F7C6C7', glaze: '#7D1D3F', plate: '#FFF5F0', rim: '#DDA65E', berry: '#B81D3A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[flavor] || PALETTES.classic_caramel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        doilyH: 0.006 * S,
        rDoily: 0.238 * S,
        plateBaseY: 0.005 * S,
        plateWellY: 0.024 * S,
        plateRimY: 0.044 * S,
        rPlateFoot: 0.125 * S,
        rPlateWell: 0.162 * S,
        rPlateRim: 0.218 * S,
        poolY: 0.032 * S,
        rPool: 0.154 * S,
        flanBaseY: 0.028 * S,
        flanH: 0.132 * flanHeight * S,
        rFlanBase: 0.128 * S,
        rFlanTop: 0.092 * S,
        capThick: 0.018 * S,
        rCream: 0.042 * S,
        creamH: 0.038 * S,
        rCherry: 0.023 * S,
        rDisc: 0.030 * S
    });

    const flanTopY = L.flanBaseY + L.flanH;
    const capTopY = flanTopY + L.capThick;

    const matDoily = makeMat('mat_flan_doily', 'cloth_accent', {
        color: '#F2E5CF', roughness: 0.88, metalness: 0.0, microKind: 'cloth', weathering: roleProfile.weatheringPreset
    });
    const matPlate = makeMat('mat_flan_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.26, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.18
    });
    const matRim = makeMat('mat_flan_plate_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCustard = makeMat('mat_flan_custard', 'organic_skin', {
        color: pal.custard, roughness: 0.46, metalness: 0.02, aoMode: 'warm'
    });
    const matCaramel = makeMat('mat_flan_caramel', 'secondary_trim', {
        color: pal.glaze, roughness: 0.10, metalness: 0.06, clearcoat: 0.88, clearcoatRoughness: 0.08
    });
    const matCream = makeMat('mat_flan_cream', 'cloth_accent', {
        color: '#FFF9EE', roughness: 0.78, metalness: 0.0, aoMode: 'warm'
    });
    const matBerry = makeMat('mat_flan_berry', 'organic_skin', {
        color: pal.berry, roughness: 0.16, metalness: 0.04, aoMode: 'warm', clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matMint = makeMat('mat_flan_mint', 'cloth_accent', {
        color: '#3B8C5A', roughness: 0.74, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matChoco = makeMat('mat_flan_choco', 'wood_natural', {
        color: '#4B2A1A', roughness: 0.42, metalness: 0.03
    });
    const matSpoon = makeMat('mat_flan_spoon', 'metal_hardware', {
        color: '#C6D1DC', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSugarGlow = makeMat('mat_flan_sugar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_flan_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#4B2A1A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF3C4';
        ctx.font = `bold ${Math.round(w * 0.24)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FLAN', cx, cy - h * 0.04, w * 0.66);
        ctx.fillStyle = '#E6B84C';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.fillText('★ ★ ★', cx, cy + h * 0.21, w * 0.56);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.classic_caramel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flan_custard) matByName.mat_flan_custard.color.set(p.custard);
        if (matByName.mat_flan_caramel) matByName.mat_flan_caramel.color.set(p.glaze);
        if (matByName.mat_flan_plate) matByName.mat_flan_plate.color.set(p.plate);
        if (matByName.mat_flan_plate_rim) matByName.mat_flan_plate_rim.color.set(p.rim);
        if (matByName.mat_flan_berry) matByName.mat_flan_berry.color.set(p.berry);
        if (matByName.mat_flan_sugar_glow) {
            matByName.mat_flan_sugar_glow.color.set(g);
            setDayEmissive(matByName.mat_flan_sugar_glow, g, 0.18);
            setNightEmissive(matByName.mat_flan_sugar_glow, g, 1.35);
        }
    });

    const evalCustardR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.flanBaseY) / L.flanH));
        const baseSlope = L.rFlanBase + (L.rFlanTop - L.rFlanBase) * u;
        const belly = Math.sin(u * Math.PI) * 0.009 * S;
        const shoulderPinch = u > 0.85 ? -Math.pow((u - 0.85) / 0.15, 2) * 0.012 * S : 0;
        return baseSlope + belly + shoulderPinch;
    };

    const doilyGeo = makeLatheProfile([
        [0, 0], [L.rDoily * 0.94, 0], [L.rDoily * 0.96, L.doilyH], [0, L.doilyH]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('flan_doily_disc', doilyGeo, matDoily)));
    doilyGeo.dispose();

    const scallopGeo = makeRoundedBox(0.036 * S, L.doilyH * 0.92, 0.036 * S, 0.008 * S, 1, 2.4);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const sc = makeMesh(`flan_doily_scallop_${i + 1}`, scallopGeo, matDoily);
        sc.position.set(Math.cos(a) * (L.rDoily - 0.012 * S), L.doilyH * 0.46, Math.sin(a) * (L.rDoily - 0.012 * S));
        sc.rotation.y = -a + Math.PI * 0.25;
        animGroup.add(sc);
    }
    scallopGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plateBaseY], [L.rPlateFoot, L.plateBaseY],
        [L.rPlateFoot + 0.010 * S, L.plateBaseY + 0.010 * S],
        [L.rPlateWell + 0.012 * S, L.plateWellY - 0.004 * S],
        [L.rPlateRim, L.plateRimY - 0.008 * S],
        [L.rPlateRim + 0.005 * S, L.plateRimY],
        [L.rPlateRim - 0.006 * S, L.plateRimY + 0.004 * S],
        [L.rPlateWell, L.plateWellY + 0.004 * S],
        [L.rPlateWell - 0.012 * S, L.plateWellY],
        [0, L.plateWellY]
    ], 28));
    animGroup.add(markNamedPart(makeMesh('flan_plate_body', plateGeo, matPlate)));
    plateGeo.dispose();

    const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlateRim - 0.010 * S, L.plateRimY + 0.002 * S],
        [L.rPlateRim + 0.007 * S, L.plateRimY - 0.002 * S],
        [L.rPlateRim + 0.007 * S, L.plateRimY + 0.005 * S],
        [L.rPlateRim - 0.010 * S, L.plateRimY + 0.007 * S]
    ], 28));
    animGroup.add(makeMesh('flan_plate_gold_rim', rimBandGeo, matRim));
    rimBandGeo.dispose();

    const innerRingGeo = makeLatheProfile([
        [L.rPlateWell - 0.004 * S, L.plateWellY + 0.003 * S],
        [L.rPlateWell + 0.008 * S, L.plateWellY + 0.005 * S],
        [L.rPlateWell + 0.006 * S, L.plateWellY + 0.009 * S],
        [L.rPlateWell - 0.004 * S, L.plateWellY + 0.007 * S]
    ], 24);
    animGroup.add(makeMesh('flan_plate_inner_ring', innerRingGeo, matRim));
    innerRingGeo.dispose();

    const poolGeo = makeLatheProfile([
        [0, L.plateWellY + 0.002 * S],
        [L.rPool, L.plateWellY + 0.002 * S],
        [L.rPool + 0.003 * S, L.poolY - 0.002 * S],
        [L.rPool - 0.010 * S, L.poolY],
        [0, L.poolY]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('flan_caramel_pool', poolGeo, matCaramel)));
    poolGeo.dispose();

    const poolLobeGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.2, scaleX: 1.35, scaleY: 0.24, scaleZ: 1.15, seed: 11 });
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.18) * Math.PI + (rand() - 0.5) * 0.2;
        const lobe = makeMesh(`flan_caramel_lobe_${i + 1}`, poolLobeGeo, matCaramel);
        lobe.position.set(Math.cos(a) * (L.rPool - 0.008 * S), L.poolY - 0.002 * S, Math.sin(a) * (L.rPool - 0.008 * S));
        lobe.rotation.y = -a;
        animGroup.add(lobe);
    }
    poolLobeGeo.dispose();

    const custardPairs = [[0, L.flanBaseY], [L.rFlanBase, L.flanBaseY]];
    for (let k = 1; k <= 10; k++) {
        const u = k / 10;
        const y = L.flanBaseY + u * L.flanH;
        custardPairs.push([evalCustardR(y), y]);
    }
    custardPairs.push([L.rFlanTop * 0.72, flanTopY + 0.005 * S], [0, flanTopY + 0.006 * S]);
    const custardGeo = makeLatheProfile(custardPairs, 28);
    animGroup.add(markNamedPart(makeMesh('flan_custard_body', custardGeo, matCustard)));
    custardGeo.dispose();

    const capStartY = L.flanBaseY + L.flanH * 0.76;
    const capGeo = makeLatheProfile([
        [0, capStartY + 0.004 * S],
        [evalCustardR(capStartY) + 0.004 * S, capStartY],
        [evalCustardR(L.flanBaseY + L.flanH * 0.88) + 0.006 * S, L.flanBaseY + L.flanH * 0.88],
        [L.rFlanTop + 0.004 * S, flanTopY + 0.002 * S],
        [L.rFlanTop * 0.80, capTopY - 0.003 * S],
        [0, capTopY]
    ], 26);
    animGroup.add(markNamedPart(makeMesh('flan_caramel_cap', capGeo, matCaramel)));
    capGeo.dispose();

    const dripAngles = [0.15, 1.02, 1.88, 2.74, 3.65, 4.52, 5.40];
    for (let i = 0; i < dripAngles.length; i++) {
        const ang = dripAngles[i];
        const c = Math.cos(ang), s = Math.sin(ang);
        const reach = i % 2 === 0 ? 0.04 : 0.34 + (i % 3) * 0.10;
        const yTop = L.flanBaseY + L.flanH * 0.86;
        const yBot = L.flanBaseY + L.flanH * reach;
        const pts = [];
        const rads = [];
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const y = yTop + (yBot - yTop) * t;
            const r = evalCustardR(y) + 0.003 * S;
            const sway = Math.sin(t * Math.PI) * 0.005 * S * (i % 2 === 0 ? 1 : -1);
            pts.push([c * r - s * sway, y, s * r + c * sway]);
            rads.push((0.0085 - t * 0.0025 + (k === 6 ? 0.0035 : 0)) * S);
        }
        const dripGeo = makeTaperedTube(pts, rads, 10, 7, { capEnds: true });
        animGroup.add(makeMesh(`flan_caramel_drip_${i + 1}`, dripGeo, matCaramel));
        dripGeo.dispose();
    }

    if (hasGarnish) {
        const creamGeo = makeLatheProfile([
            [0, capTopY - 0.006 * S],
            [L.rCream * 1.05, capTopY - 0.004 * S],
            [L.rCream * 1.12, capTopY + L.creamH * 0.25],
            [L.rCream * 0.86, capTopY + L.creamH * 0.48],
            [L.rCream * 0.92, capTopY + L.creamH * 0.65],
            [L.rCream * 0.56, capTopY + L.creamH * 0.86],
            [L.rCream * 0.22, capTopY + L.creamH * 1.04],
            [0, capTopY + L.creamH * 1.08]
        ], 18);
        animGroup.add(markNamedPart(makeMesh('flan_cream_rosette', creamGeo, matCream)));
        creamGeo.dispose();

        const swirlPts = [];
        const swirlRads = [];
        for (let k = 0; k <= 14; k++) {
            const t = k / 14;
            const a = t * Math.PI * 3.4;
            const r = L.rCream * (0.98 - t * 0.78);
            const y = capTopY + 0.004 * S + t * L.creamH * 0.92;
            swirlPts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
            swirlRads.push((0.0115 - t * 0.0065) * S);
        }
        const swirlGeo = makeTaperedTube(swirlPts, swirlRads, 18, 7, { capEnds: true });
        animGroup.add(makeMesh('flan_cream_swirl', swirlGeo, matCream));
        swirlGeo.dispose();

        const cherryGroup = makeGroup('flan_cherry_group');
        cherryGroup.position.set(0.005 * S, capTopY + L.creamH * 0.96, 0.006 * S);
        cherryGroup.rotation.set((rand() - 0.5) * 0.12, 0.3, (rand() - 0.5) * 0.12);
        const cherryGeo = makeSmoothBlob(L.rCherry, { wSeg: 14, hSeg: 12, amp: 0.06, freq: 2.0, scaleX: 1.08, scaleY: 0.94, scaleZ: 1.04, seed: 23 });
        cherryGroup.add(markNamedPart(makeMesh('flan_cherry_fruit', cherryGeo, matBerry)));
        cherryGeo.dispose();

        const stemGeo = makeTaperedTube([
            [0, L.rCherry * 0.72, 0],
            [0.008 * S, L.rCherry * 1.45, -0.005 * S],
            [0.022 * S, L.rCherry * 2.05, -0.012 * S],
            [0.032 * S, L.rCherry * 2.28, -0.016 * S]
        ], [0.0028 * S, 0.0022 * S, 0.0020 * S, 0.0032 * S], 10, 6, { capEnds: true });
        cherryGroup.add(makeMesh('flan_cherry_stem', stemGeo, matMint));
        stemGeo.dispose();
        animGroup.add(cherryGroup);

        const leafPts = [
            [0, 0], [0.016 * S, 0.014 * S], [0.020 * S, 0.034 * S],
            [0.009 * S, 0.052 * S], [0, 0.060 * S],
            [-0.009 * S, 0.052 * S], [-0.020 * S, 0.034 * S], [-0.016 * S, 0.014 * S]
        ];
        const leafGeo = makeBeveledExtrude(leafPts, 0.004 * S, 0.0018 * S, { axis: 'z', bevelSegments: 2 });
        for (const [idx, ox, oz, ry, rx] of [
            [1, -0.030, 0.024, -0.85, 0.92],
            [2, -0.014, 0.036, -0.25, 1.04]
        ]) {
            const leaf = makeMesh(`flan_mint_leaf_${idx}`, leafGeo, matMint);
            leaf.position.set(ox * S, capTopY + 0.012 * S, oz * S);
            leaf.rotation.set(rx + (rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.12);
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        const discHolder = makeGroup('flan_choco_wafer_group');
        discHolder.position.set(0.034 * S, capTopY + 0.024 * S, -0.016 * S);
        discHolder.rotation.set(-0.22, 0.42, -0.26);
        const discGeo = makeLatheProfile([
            [0, -0.0035 * S], [L.rDisc, -0.0035 * S], [L.rDisc, 0.0035 * S], [0, 0.0035 * S]
        ], 18);
        discGeo.rotateX(Math.PI * 0.5);
        const discMesh = markNamedPart(makeMesh('flan_choco_disc', discGeo, matChoco));
        discHolder.add(discMesh);
        discGeo.dispose();
        mountSurfaceDecal('flan_choco_seal_decal', discMesh, matCrestDecal, [L.rDisc * 1.76, L.rDisc * 1.76], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0042, conformToSurface: 'auto', parent: discHolder
        });
        animGroup.add(discHolder);

        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2 + 0.4;
            const c = Math.cos(a), s = Math.sin(a);
            const arcGeo = makeTaperedTube([
                [c * L.rFlanTop * 0.62, capTopY - 0.002 * S, s * L.rFlanTop * 0.62],
                [c * L.rFlanTop * 0.44, capTopY + L.creamH * 1.15, s * L.rFlanTop * 0.44],
                [-s * L.rFlanTop * 0.36, capTopY + L.creamH * 1.38, c * L.rFlanTop * 0.36],
                [-c * L.rFlanTop * 0.58, capTopY - 0.002 * S, -s * L.rFlanTop * 0.58]
            ], [0.0032 * S, 0.0024 * S, 0.0024 * S, 0.0032 * S], 14, 6, { capEnds: true });
            animGroup.add(makeMesh(`flan_sugar_arc_${i + 1}`, arcGeo, matSugarGlow));
            arcGeo.dispose();
        }
    }

    const pearlGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.35;
        const r = L.rFlanBase + 0.015 * S + (i % 2) * 0.008 * S;
        const pearl = makeMesh(`flan_sugar_pearl_${i + 1}`, pearlGeo, matSugarGlow);
        pearl.position.set(Math.cos(a) * r, L.poolY + 0.003 * S, Math.sin(a) * r);
        animGroup.add(pearl);
    }
    pearlGeo.dispose();

    if (hasSpoon) {
        const spoonGroup = makeGroup('flan_dessert_spoon');
        spoonGroup.position.set(0.145 * S, L.plateRimY + 0.005 * S, 0.118 * S);
        spoonGroup.rotation.set(0.04, -0.68, -0.05);

        const handleGeo = makeTaperedTube([
            [-0.088 * S, 0.004 * S, 0],
            [-0.042 * S, 0.001 * S, 0],
            [0.012 * S, -0.003 * S, 0],
            [0.052 * S, -0.002 * S, 0]
        ], [0.0085 * S, 0.0055 * S, 0.0042 * S, 0.0052 * S], 12, 8, { profile: 'strap', aspect: 0.42, capEnds: true });
        spoonGroup.add(markNamedPart(makeMesh('flan_spoon_handle', handleGeo, matSpoon)));
        handleGeo.dispose();

        const bowlGeo = makeSmoothBlob(0.022 * S, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 1.5, scaleX: 1.45, scaleY: 0.28, scaleZ: 0.92, seed: 37 });
        const bowl = makeMesh('flan_spoon_bowl', bowlGeo, matSpoon);
        bowl.position.set(0.072 * S, -0.004 * S, 0);
        spoonGroup.add(bowl);
        bowlGeo.dispose();

        const pommelGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
        const pommel = makeMesh('flan_spoon_pommel', pommelGeo, matRim);
        pommel.position.set(-0.090 * S, 0.005 * S, 0);
        spoonGroup.add(pommel);
        pommelGeo.dispose();

        animGroup.add(spoonGroup);
    }

    addSocket('pickup_center', animGroup, [0, L.flanBaseY + L.flanH * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_flan_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}