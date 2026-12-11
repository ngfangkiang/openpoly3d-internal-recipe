// Asset: sunny_fried_egg | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'sunny_fried_egg',
    name: 'Sunny-Side Fried Egg',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'culinary_prop'],
    sceneTags: ['food', 'breakfast', 'egg', 'fried_egg', 'culinary', 'pickup', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        cookStyle: { type: 'select', group: 'style', default: 'sunny_classic', options: ['sunny_classic', 'crispy_bistro', 'golden_farm'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        servingStyle: { type: 'select', group: 'structure', default: 'ceramic_plate', options: ['ceramic_plate', 'cast_skillet', 'bare_egg'] },
        hasGarnish: { type: 'boolean', group: 'structure', default: true },
        yolkPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Bistro Plate', values: { cookStyle: 'sunny_classic', accentColor: '', servingStyle: 'ceramic_plate', hasGarnish: true, yolkPlumpness: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Sunny Egg', values: { cookStyle: 'sunny_classic', accentColor: '', servingStyle: 'bare_egg', hasGarnish: false, yolkPlumpness: 0.80, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Farmhouse Skillet', values: { cookStyle: 'golden_farm', accentColor: '', servingStyle: 'cast_skillet', hasGarnish: true, yolkPlumpness: 1.25, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Sizzling Midnight Skillet', values: { cookStyle: 'crispy_bistro', accentColor: '#FF9E2C', servingStyle: 'cast_skillet', hasGarnish: true, yolkPlumpness: 1.05, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crispy Glaze Plate', values: { cookStyle: 'crispy_bistro', accentColor: '#C93B4B', servingStyle: 'ceramic_plate', hasGarnish: false, yolkPlumpness: 1.15, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['crispy_bacon_strips', 'buttered_toast_slice', 'steaming_coffee_mug', 'pancake_butter_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeImplicitBlob, makeSmoothBlob,
        makeRoundedBox, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const cookStyle = pick(options.cookStyle, ['sunny_classic', 'crispy_bistro', 'golden_farm'], 'sunny_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const servingStyle = pick(options.servingStyle, ['ceramic_plate', 'cast_skillet', 'bare_egg'], 'ceramic_plate');
    const hasGarnish = options.hasGarnish !== undefined ? Boolean(options.hasGarnish) : true;
    const yolkPlumpness = clamp(options.yolkPlumpness, 0.75, 1.30, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ cookStyle, accentColor, servingStyle, hasGarnish, yolkPlumpness, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        sunny_classic: {
            white: '#FFF8EC',
            innerWhite: '#FFFDF7',
            crispy: '#C98A4B',
            yolk: '#FFAE19',
            plate: '#F6EFE2',
            plateTrim: '#2F6FD6',
            butter: '#FFE37A'
        },
        crispy_bistro: {
            white: '#FAF0DC',
            innerWhite: '#FFF8EB',
            crispy: '#9E5A27',
            yolk: '#FF8C1A',
            plate: '#E9E2D4',
            plateTrim: '#C93B4B',
            butter: '#FFD966'
        },
        golden_farm: {
            white: '#FFF6E4',
            innerWhite: '#FFFBF0',
            crispy: '#B87435',
            yolk: '#F57C00',
            plate: '#EFE4CE',
            plateTrim: '#3B8C5A',
            butter: '#FFDE73'
        }
    };
    const pal = PALETTES[cookStyle] || PALETTES.sunny_classic;
    const yolkHex = resolveHex(accentColor, pal.yolk);
    const trimHex = resolveHex(accentColor, pal.plateTrim);

    const plateWellY = 0.020 * S;
    const skilletWellY = 0.018 * S;
    const eggBaseY = servingStyle === 'ceramic_plate'
        ? plateWellY - 0.003 * S
        : (servingStyle === 'cast_skillet' ? skilletWellY - 0.003 * S : 0.0);

    const L = strictLayout({
        S,
        eggBaseY,
        plateWellY,
        skilletWellY,
        rEgg: 0.155 * S,
        eggThick: 0.022 * S,
        rYolk: 0.062 * S,
        yolkH: 0.046 * S * yolkPlumpness,
        yolkOffX: 0.016 * S,
        yolkOffZ: -0.012 * S,
        rPlate: 0.230 * S,
        plateH: 0.044 * S,
        rSkillet: 0.208 * S,
        skilletH: 0.056 * S,
        handleLen: 0.185 * S
    });

    const matWhite = makeMat('mat_egg_white', 'organic_skin', {
        color: pal.white, roughness: 0.52, metalness: 0.0, aoMode: 'warm', aoBottom: 0.78, aoTop: 1.04
    });
    const matInnerWhite = makeMat('mat_egg_inner_white', 'organic_skin', {
        color: pal.innerWhite, roughness: 0.36, metalness: 0.02, aoMode: 'warm', aoBottom: 0.84, aoTop: 1.05
    });
    const matCrispy = makeMat('mat_egg_crispy_edge', 'organic_skin', {
        color: pal.crispy, roughness: 0.82, metalness: 0.0, aoMode: 'warm', aoBottom: 0.70, aoTop: 1.02
    });
    const matYolk = makeMat('mat_egg_yolk', 'primary_surface', {
        color: yolkHex, roughness: 0.12, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.10, aoMode: 'warm', aoBottom: 0.80, aoTop: 1.06
    });
    const matGlint = makeMat('mat_egg_glint', 'emissive_core', {
        color: '#FFF4CC', roughness: 0.08, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.15 : 0.12,
        dayEmissive: '#FFCC66', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    const matOil = makeMat('mat_cooking_oil', 'glass_clear', {
        color: '#FFE599', roughness: 0.10, metalness: 0.08
    });
    const matPlate = makeMat('mat_ceramic_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.32, metalness: 0.04, aoMode: 'warm'
    });
    const matPlateTrim = makeMat('mat_plate_trim', 'secondary_trim', {
        color: trimHex, roughness: 0.28, metalness: 0.06
    });
    const matSkillet = makeMat('mat_cast_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.72, metalness: 0.38, hdrMetalness: 0.65, microKind: 'metal'
    });
    const matBrassRivet = makeMat('mat_skillet_rivet', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matButter = makeMat('mat_butter_pat', 'organic_skin', {
        color: pal.butter, roughness: 0.18, metalness: 0.02, aoMode: 'warm'
    });
    const matChive = makeMat('mat_chive_herb', 'cloth_accent', {
        color: '#4A9E3C', roughness: 0.58, metalness: 0.0
    });
    const matPepper = makeMat('mat_black_pepper', 'stone_mineral', {
        color: '#2A2522', roughness: 0.88, metalness: 0.0
    });
    const matPaprika = makeMat('mat_paprika_spice', 'secondary_trim', {
        color: '#C93B4B', roughness: 0.82, metalness: 0.0
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.cookStyle] || PALETTES.sunny_classic;
        const yHex = rHex(applied.accentColor, p.yolk);
        const tHex = rHex(applied.accentColor, p.plateTrim);
        if (matByName.mat_egg_white) matByName.mat_egg_white.color.set(p.white);
        if (matByName.mat_egg_inner_white) matByName.mat_egg_inner_white.color.set(p.innerWhite);
        if (matByName.mat_egg_crispy_edge) matByName.mat_egg_crispy_edge.color.set(p.crispy);
        if (matByName.mat_egg_yolk) matByName.mat_egg_yolk.color.set(yHex);
        if (matByName.mat_ceramic_plate) matByName.mat_ceramic_plate.color.set(p.plate);
        if (matByName.mat_plate_trim) matByName.mat_plate_trim.color.set(tHex);
        if (matByName.mat_butter_pat) matByName.mat_butter_pat.color.set(p.butter);
        if (matByName.mat_egg_glint) {
            setDayEmissive(matByName.mat_egg_glint, '#FFCC66', 0.12);
            setNightEmissive(matByName.mat_egg_glint, rHex(applied.accentColor, '#FF9E2C'), 1.15);
        }
    });

    // --- Vessel Layer (Plate or Cast-Iron Skillet) ---
    if (servingStyle === 'ceramic_plate') {
        const plateGeo = makeLatheProfile([
            [0, 0],
            [L.rPlate * 0.56, 0],
            [L.rPlate * 0.62, 0.008 * S],
            [L.rPlate * 0.86, 0.018 * S],
            [L.rPlate, L.plateH],
            [L.rPlate * 0.96, L.plateH + 0.005 * S],
            [L.rPlate * 0.72, L.plateWellY + 0.004 * S],
            [0, L.plateWellY]
        ], 26);
        animGroup.add(markNamedPart(makeMesh('plate_ceramic_body', plateGeo, matPlate)));
        plateGeo.dispose();

        const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlate * 0.91, L.plateH - 0.002 * S],
            [L.rPlate * 1.006, L.plateH + 0.001 * S],
            [L.rPlate * 0.965, L.plateH + 0.008 * S],
            [L.rPlate * 0.88, L.plateH + 0.001 * S]
        ], 26));
        animGroup.add(makeMesh('plate_glaze_rim', rimBandGeo, matPlateTrim));
        rimBandGeo.dispose();

        const wellRingGeo = makeLatheProfile([
            [L.rPlate * 0.69, L.plateWellY + 0.002 * S],
            [L.rPlate * 0.73, L.plateWellY + 0.005 * S],
            [L.rPlate * 0.75, L.plateWellY + 0.009 * S],
            [L.rPlate * 0.71, L.plateWellY + 0.006 * S]
        ], 24);
        animGroup.add(makeMesh('plate_inner_accent_ring', wellRingGeo, matPlateTrim));
        wellRingGeo.dispose();
    } else if (servingStyle === 'cast_skillet') {
        const skilletGeo = makeLatheProfile([
            [0, 0.004 * S],
            [L.rSkillet * 0.74, 0.004 * S],
            [L.rSkillet * 0.82, 0],
            [L.rSkillet * 0.88, 0.006 * S],
            [L.rSkillet, L.skilletH],
            [L.rSkillet * 0.94, L.skilletH + 0.005 * S],
            [L.rSkillet * 0.84, L.skilletWellY + 0.003 * S],
            [0, L.skilletWellY]
        ], 26);
        animGroup.add(markNamedPart(makeMesh('skillet_iron_body', skilletGeo, matSkillet)));
        skilletGeo.dispose();

        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const spoutGeo = makeRoundedBox(0.042 * S, 0.018 * S, 0.056 * S, 0.006 * S, 2, 2.3);
            const spout = makeMesh(`skillet_pour_spout_${sideTag}`, spoutGeo, matSkillet);
            spout.position.set(sgn * (L.rSkillet - 0.006 * S), L.skilletH - 0.004 * S, 0);
            spout.rotation.z = -sgn * 0.24;
            animGroup.add(spout);
            spoutGeo.dispose();
        }

        const handleGeo = makeRoundedBox(0.044 * S, 0.016 * S, L.handleLen, 0.006 * S, 2, 2.3, 0.86);
        const handleMesh = markNamedPart(makeMesh('skillet_handle_bar', handleGeo, matSkillet));
        handleMesh.position.set(0, L.skilletH + 0.012 * S, -(L.rSkillet + L.handleLen * 0.44));
        handleMesh.rotation.x = 0.16;
        animGroup.add(handleMesh);
        handleGeo.dispose();

        const loopPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            loopPts.push([Math.cos(a) * 0.018 * S, L.skilletH + 0.028 * S, -(L.rSkillet + L.handleLen * 0.88) + Math.sin(a) * 0.022 * S]);
        }
        const loopGeo = makeTaperedTube(loopPts, 0.007 * S, 16, 6, { closed: true });
        animGroup.add(makeMesh('skillet_hang_loop', loopGeo, matSkillet));
        loopGeo.dispose();

        const tabGeo = makeRoundedBox(0.064 * S, 0.015 * S, 0.036 * S, 0.006 * S, 2, 2.3);
        const tabMesh = makeMesh('skillet_helper_tab', tabGeo, matSkillet);
        tabMesh.position.set(0, L.skilletH - 0.002 * S, L.rSkillet + 0.008 * S);
        animGroup.add(tabMesh);
        tabGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        for (const [ri, rx] of [[-0.012, -1], [0.012, 1]].entries()) {
            const riv = makeMesh(`skillet_handle_rivet_${ri + 1}`, rivetGeo, matBrassRivet);
            riv.position.set(rx[0] * S, L.skilletH + 0.012 * S, -(L.rSkillet + 0.014 * S));
            animGroup.add(riv);
        }
        rivetGeo.dispose();

        const heatPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            heatPts.push([Math.cos(a) * L.rSkillet * 0.62, 0.003 * S, Math.sin(a) * L.rSkillet * 0.62]);
        }
        const heatGeo = makeTaperedTube(heatPts, 0.004 * S, 20, 6, { closed: true });
        animGroup.add(makeMesh('skillet_sizzle_ring', heatGeo, matGlint, false));
        heatGeo.dispose();
    }

    // --- Primary Hero: Sculpted Organic Fried Egg White ---
    const eggCenterY = L.eggBaseY + L.eggThick * 0.46;
    const whiteGeo = makeImplicitBlob([
        { pos: [0, eggCenterY, 0], rx: L.rEgg * 0.78, ry: L.eggThick * 0.56, rz: L.rEgg * 0.74 },
        { pos: [0.068 * S, eggCenterY - 0.002 * S, 0.048 * S], rx: 0.072 * S, ry: L.eggThick * 0.44, rz: 0.064 * S },
        { pos: [-0.074 * S, eggCenterY - 0.002 * S, 0.036 * S], rx: 0.068 * S, ry: L.eggThick * 0.42, rz: 0.062 * S },
        { pos: [0.044 * S, eggCenterY - 0.002 * S, -0.072 * S], rx: 0.066 * S, ry: L.eggThick * 0.43, rz: 0.060 * S },
        { pos: [-0.056 * S, eggCenterY - 0.002 * S, -0.058 * S], rx: 0.064 * S, ry: L.eggThick * 0.40, rz: 0.058 * S },
        { pos: [0.006 * S, eggCenterY - 0.002 * S, 0.082 * S], rx: 0.058 * S, ry: L.eggThick * 0.38, rz: 0.052 * S }
    ], { resolution: 22, blend: 0.036 * S, noiseAmp: 0.003 * S, noiseFreq: 7.0, seed: 42 });
    animGroup.add(markNamedPart(makeMesh('egg_white_base', whiteGeo, matWhite)));
    whiteGeo.dispose();

    const innerWhiteGeo = makeSmoothBlob(0.095 * S, {
        wSeg: 18, hSeg: 10, amp: 0.08, freq: 2.4, scaleX: 1.06, scaleY: 0.22, scaleZ: 0.96, seed: 11
    });
    const innerWhite = markNamedPart(makeMesh('egg_white_inner_mound', innerWhiteGeo, matInnerWhite));
    innerWhite.position.set(L.yolkOffX * 0.65, L.eggBaseY + L.eggThick * 0.62, L.yolkOffZ * 0.65);
    animGroup.add(innerWhite);
    innerWhiteGeo.dispose();

    // --- Secondary: Lacy Crispy Browned Fringe & Albumen Blisters ---
    const fringeSpecs = [
        [0.128, 0.062, 0.034, 0.018, 0.25],
        [-0.132, 0.044, 0.032, 0.016, -0.40],
        [0.082, -0.118, 0.030, 0.016, 0.85],
        [-0.098, -0.098, 0.032, 0.017, -0.75],
        [0.016, 0.128, 0.028, 0.015, 0.12]
    ];
    for (let i = 0; i < fringeSpecs.length; i++) {
        const [fx, fz, rF, hF, rotY] = fringeSpecs[i];
        const fGeo = makeSmoothBlob(rF * S, {
            wSeg: 10, hSeg: 8, amp: 0.20, freq: 3.4, scaleX: 1.35, scaleY: 0.34, scaleZ: 0.72, seed: 20 + i
        });
        const fMesh = makeMesh(`egg_crispy_fringe_${i + 1}`, fGeo, matCrispy);
        fMesh.position.set(fx * S, L.eggBaseY + hF * 0.45 * S, fz * S);
        fMesh.rotation.set((rand() - 0.5) * 0.08, rotY, (rand() - 0.5) * 0.08);
        animGroup.add(fMesh);
        fGeo.dispose();
    }

    const blisterSpecs = [
        [0.086, 0.026, 0.016],
        [-0.072, 0.056, 0.014],
        [-0.064, -0.048, 0.015],
        [0.034, 0.074, 0.013]
    ];
    for (let i = 0; i < blisterSpecs.length; i++) {
        const [bx, bz, rB] = blisterSpecs[i];
        const bGeo = makeSmoothBlob(rB * S, {
            wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.5, scaleX: 1.12, scaleY: 0.52, scaleZ: 1.0, seed: 50 + i
        });
        const bMesh = makeMesh(`egg_albumen_blister_${i + 1}`, bGeo, matWhite);
        bMesh.position.set(bx * S, L.eggBaseY + L.eggThick * 0.78, bz * S);
        animGroup.add(bMesh);
        bGeo.dispose();
    }

    // --- Hero Focal Point: Plump Glossy Sunny Yolk ---
    const yolkBaseY = L.eggBaseY + L.eggThick * 0.62;
    const yolkGeo = makeLatheProfile([
        [0, 0],
        [L.rYolk * 0.96, 0.002 * S],
        [L.rYolk * 1.02, L.yolkH * 0.24],
        [L.rYolk * 0.94, L.yolkH * 0.56],
        [L.rYolk * 0.68, L.yolkH * 0.84],
        [L.rYolk * 0.34, L.yolkH * 0.97],
        [0, L.yolkH]
    ], 22);
    const yolkMesh = markNamedPart(makeMesh('egg_yolk_dome', yolkGeo, matYolk));
    yolkMesh.position.set(L.yolkOffX, yolkBaseY, L.yolkOffZ);
    animGroup.add(yolkMesh);
    yolkGeo.dispose();

    const collarPts = [];
    for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        const wobble = 1.0 + 0.04 * Math.sin(a * 3.0);
        collarPts.push([
            L.yolkOffX + Math.cos(a) * L.rYolk * 1.02 * wobble,
            yolkBaseY + 0.005 * S,
            L.yolkOffZ + Math.sin(a) * L.rYolk * 1.02 * wobble
        ]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.007 * S, 20, 8, { closed: true });
    animGroup.add(makeMesh('egg_yolk_membrane_ring', collarGeo, matInnerWhite));
    collarGeo.dispose();

    const glintGeo = makeSmoothBlob(0.012 * S, {
        wSeg: 10, hSeg: 6, amp: 0.06, freq: 2.0, scaleX: 1.35, scaleY: 0.32, scaleZ: 0.82, seed: 77
    });
    const glintMesh = makeMesh('egg_yolk_glint_core', glintGeo, matGlint, false);
    glintMesh.position.set(L.yolkOffX + L.rYolk * 0.34, yolkBaseY + L.yolkH * 0.82, L.yolkOffZ + L.rYolk * 0.28);
    glintMesh.rotation.set(0.32, 0.65, -0.36);
    animGroup.add(glintMesh);
    glintGeo.dispose();

    const oilSpecs = [
        [0.096, -0.022, 0.009],
        [-0.042, 0.088, 0.008]
    ];
    for (let i = 0; i < oilSpecs.length; i++) {
        const [ox, oz, rO] = oilSpecs[i];
        const oGeo = makeSmoothBlob(rO * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.2, scaleY: 0.38, scaleZ: 1.0, seed: 88 + i });
        const oMesh = makeMesh(`egg_oil_droplet_${i + 1}`, oGeo, matOil, false);
        oMesh.position.set(ox * S, L.eggBaseY + L.eggThick * 0.84, oz * S);
        animGroup.add(oMesh);
        oGeo.dispose();
    }

    // --- Tertiary Narrative Garnish: Melting Butter Pat, Chives & Cracked Pepper ---
    if (hasGarnish) {
        const butterX = -0.056 * S;
        const butterZ = 0.024 * S;
        const butterGeo = makeRoundedBox(0.044 * S, 0.016 * S, 0.044 * S, 0.005 * S, 2, 2.4);
        const butterMesh = markNamedPart(makeMesh('garnish_butter_pat', butterGeo, matButter));
        butterMesh.position.set(butterX, L.eggBaseY + L.eggThick * 0.92, butterZ);
        butterMesh.rotation.set(0.07, 0.38, -0.06);
        animGroup.add(butterMesh);
        butterGeo.dispose();

        const puddleGeo = makeSmoothBlob(0.036 * S, {
            wSeg: 12, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.25, scaleY: 0.18, scaleZ: 1.10, seed: 91
        });
        const puddleMesh = makeMesh('garnish_butter_puddle', puddleGeo, matButter);
        puddleMesh.position.set(butterX + 0.004 * S, L.eggBaseY + L.eggThick * 0.78, butterZ + 0.004 * S);
        animGroup.add(puddleMesh);
        puddleGeo.dispose();

        const chiveSpecs = [
            [L.yolkOffX - 0.012 * S, yolkBaseY + L.yolkH * 0.96, L.yolkOffZ + 0.010 * S, 0.4],
            [L.yolkOffX + 0.022 * S, yolkBaseY + L.yolkH * 0.86, L.yolkOffZ - 0.018 * S, 1.2],
            [0.074 * S, L.eggBaseY + L.eggThick * 0.86, 0.044 * S, -0.6],
            [-0.018 * S, L.eggBaseY + L.eggThick * 0.88, 0.066 * S, 0.9],
            [0.052 * S, L.eggBaseY + L.eggThick * 0.86, -0.064 * S, -1.1],
            [-0.078 * S, L.eggBaseY + L.eggThick * 0.84, -0.024 * S, 0.2]
        ];
        const chiveGeo = makeRoundedBox(0.014 * S, 0.005 * S, 0.007 * S, 0.002 * S, 1, 2.2);
        for (let i = 0; i < chiveSpecs.length; i++) {
            const [cx, cy, cz, ry] = chiveSpecs[i];
            const chive = makeMesh(`garnish_chive_${i + 1}`, chiveGeo, matChive);
            chive.position.set(cx, cy, cz);
            chive.rotation.set((rand() - 0.5) * 0.22, ry, (rand() - 0.5) * 0.22);
            animGroup.add(chive);
        }
        chiveGeo.dispose();

        const spiceSpecs = [
            [L.yolkOffX + 0.006 * S, yolkBaseY + L.yolkH * 0.98, L.yolkOffZ - 0.008 * S, false],
            [L.yolkOffX - 0.024 * S, yolkBaseY + L.yolkH * 0.84, L.yolkOffZ - 0.014 * S, true],
            [0.066 * S, L.eggBaseY + L.eggThick * 0.88, -0.006 * S, false],
            [-0.036 * S, L.eggBaseY + L.eggThick * 0.88, -0.052 * S, false],
            [0.018 * S, L.eggBaseY + L.eggThick * 0.88, 0.058 * S, true],
            [-0.088 * S, L.eggBaseY + L.eggThick * 0.84, 0.016 * S, false]
        ];
        const pepperGeo = makeFaceted(new THREE.OctahedronGeometry(0.0048 * S, 0));
        for (let i = 0; i < spiceSpecs.length; i++) {
            const [px, py, pz, isPaprika] = spiceSpecs[i];
            const grain = makeMesh(`garnish_spice_${i + 1}`, pepperGeo, isPaprika ? matPaprika : matPepper);
            grain.position.set(px, py, pz);
            grain.rotation.set(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI);
            animGroup.add(grain);
        }
        pepperGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.eggBaseY + L.eggThick + 0.020 * S, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_fried_egg_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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