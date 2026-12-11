// Asset: crispy_french_fries | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi fast-food fry carton with layered golden fries, sea salt, dipping ramekin, and optional diner tray.
export const meta = {
    id: 'crispy_french_fries',
    name: 'Crispy French Fries',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['food', 'fries', 'snack', 'fast_food', 'pickup', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavorStyle: { type: 'select', group: 'style', default: 'classic_red', options: ['classic_red', 'cheddar_gold', 'truffle_bistro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fryHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        hasDippingCup: { type: 'boolean', group: 'structure', default: true },
        hasServingTray: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Diner Fries',
            values: { flavorStyle: 'classic_red', accentColor: '', fryHeight: 1.0, hasDippingCup: true, hasServingTray: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Snack Size Carton',
            values: { flavorStyle: 'classic_red', accentColor: '', fryHeight: 0.75, hasDippingCup: false, hasServingTray: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Loaded Cheddar Platter',
            values: { flavorStyle: 'cheddar_gold', accentColor: '', fryHeight: 1.25, hasDippingCup: true, hasServingTray: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Late Night Diner Combo',
            values: { flavorStyle: 'classic_red', accentColor: '#FF9E2C', fryHeight: 1.05, hasDippingCup: true, hasServingTray: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Truffle Bistro Tray',
            values: { flavorStyle: 'truffle_bistro', accentColor: '', fryHeight: 1.15, hasDippingCup: false, hasServingTray: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cheeseburger_deluxe', 'retro_soda_cup', 'crispy_fried_chicken_bucket', 'strawberry_milkshake_glass'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavorStyle = pick(options.flavorStyle, ['classic_red', 'cheddar_gold', 'truffle_bistro'], 'classic_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fryHeight = clamp(options.fryHeight, 0.75, 1.30, 1.0);
    const hasDippingCup = options.hasDippingCup !== undefined ? Boolean(options.hasDippingCup) : true;
    const hasServingTray = options.hasServingTray !== undefined ? Boolean(options.hasServingTray) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ flavorStyle, accentColor, fryHeight, hasDippingCup, hasServingTray, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_red: {
            carton: '#C93B4B',
            cartonTrim: '#FFF6E5',
            cartonInner: '#8E2532',
            fryMain: '#F2B93B',
            fryToast: '#DC9624',
            sauce: '#C82222',
            cupPaper: '#FFF6E5',
            pinGlow: '#FF9E2C',
            salt: '#FFFFFF',
            labelTag: 'CRISPY'
        },
        cheddar_gold: {
            carton: '#D95B26',
            cartonTrim: '#FFF2CC',
            cartonInner: '#983A14',
            fryMain: '#F5C242',
            fryToast: '#D98E1E',
            sauce: '#F2A31B',
            cupPaper: '#FFF2CC',
            pinGlow: '#FFBF3B',
            salt: '#FFF9E8',
            labelTag: 'CHEDDAR'
        },
        truffle_bistro: {
            carton: '#2F3640',
            cartonTrim: '#D4A24C',
            cartonInner: '#1E232A',
            fryMain: '#E8B341',
            fryToast: '#C68928',
            sauce: '#F0E6CC',
            cupPaper: '#E6DEC8',
            pinGlow: '#E6B84C',
            salt: '#4D7A3B',
            labelTag: 'TRUFFLE'
        }
    };
    const pal = PALETTES[flavorStyle] || PALETTES.classic_red;
    const sauceHex = resolveHex(accentColor, pal.sauce);
    const glowHex = resolveHex(accentColor, pal.pinGlow);

    const trayH = hasServingTray ? 0.026 * S : 0;
    const trayRecess = hasServingTray ? 0.012 * S : 0;
    const floorY = hasServingTray ? trayH - trayRecess : 0;

    const L = strictLayout({
        S,
        fryHeight,
        trayW: 0.44 * S,
        trayD: 0.28 * S,
        trayH,
        trayRecess,
        floorY,
        cartonX: hasDippingCup ? -0.056 * S : 0,
        cartonZ: hasServingTray ? -0.008 * S : 0,
        cartonW: 0.176 * S,
        cartonH: 0.210 * S,
        cartonD: 0.112 * S,
        cartonTaper: 1.22,
        crestH: 0.064 * S,
        cupX: 0.126 * S,
        cupZ: 0.032 * S,
        rCupBot: 0.034 * S,
        rCupTop: 0.047 * S,
        cupH: 0.068 * S,
        rPin: 0.017 * S
    });

    const matCarton = makeMat('mat_fries_carton', 'primary_surface', {
        color: pal.carton, roughness: 0.78, metalness: 0.0, microKind: 'cloth_fold', normalScale: 0.16, aoMode: 'warm'
    });
    const matCartonTrim = makeMat('mat_fries_carton_trim', 'secondary_trim', {
        color: pal.cartonTrim, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
    });
    const matCartonInner = makeMat('mat_fries_carton_inner', 'primary_surface', {
        color: pal.cartonInner, roughness: 0.86, metalness: 0.0, aoMode: 'warm'
    });
    const matFryMain = makeMat('mat_fry_golden', 'organic_skin', {
        color: pal.fryMain, roughness: 0.62, metalness: 0.0, aoMode: 'warm', microKind: 'cork', normalScale: 0.14
    });
    const matFryToast = makeMat('mat_fry_toasted', 'organic_skin', {
        color: pal.fryToast, roughness: 0.68, metalness: 0.0, aoMode: 'warm', microKind: 'cork', normalScale: 0.16
    });
    const matSauce = makeMat('mat_dip_sauce', 'secondary_trim', {
        color: sauceHex, roughness: 0.14, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matCupPaper = makeMat('mat_cup_paper', 'cloth_accent', {
        color: pal.cupPaper, roughness: 0.80, metalness: 0.0, aoMode: 'warm'
    });
    const matSalt = makeMat('mat_salt_garnish', 'stone_mineral', {
        color: pal.salt, roughness: 0.24, metalness: 0.05
    });
    const matTrayWood = makeMat('mat_tray_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.74, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_diner_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFreshPin = makeMat('mat_fresh_pin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.22, metalness: 0.20,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matFrontDecal = makeCanvasDecal('mat_carton_front_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.cartonTrim;
        ctx.beginPath();
        ctx.roundRect(w * 0.08, h * 0.12, w * 0.84, h * 0.76, w * 0.12);
        ctx.fill();
        ctx.lineWidth = w * 0.024;
        ctx.strokeStyle = '#D4A24C';
        ctx.stroke();

        ctx.fillStyle = pal.carton;
        ctx.beginPath();
        ctx.roundRect(w * 0.14, h * 0.20, w * 0.72, h * 0.60, w * 0.08);
        ctx.fill();

        ctx.fillStyle = '#F2B93B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, w * 0.13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.carton;
        for (let i = -1; i <= 1; i++) {
            ctx.fillRect(w * (0.48 + i * 0.055), h * 0.33, w * 0.036, h * 0.16);
        }

        ctx.fillStyle = pal.cartonTrim;
        ctx.font = `900 ${Math.round(h * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRIES', w * 0.5, h * 0.67, w * 0.62);
    }, {
        size: 512, roughness: 0.62, metalness: 0.02,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });

    const matBackDecal = makeCanvasDecal('mat_carton_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.cartonTrim;
        ctx.beginPath();
        ctx.roundRect(w * 0.16, h * 0.22, w * 0.68, h * 0.56, w * 0.08);
        ctx.fill();
        ctx.fillStyle = pal.carton;
        ctx.font = `800 ${Math.round(h * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.labelTag, w * 0.5, h * 0.42, w * 0.58);
        for (let i = 0; i < 9; i++) {
            const bw = (i % 3 === 0) ? w * 0.028 : w * 0.015;
            ctx.fillRect(w * (0.26 + i * 0.055), h * 0.54, bw, h * 0.14);
        }
    }, { size: 256, roughness: 0.72, metalness: 0.0 });

    const matTrayLinerDecal = makeCanvasDecal('mat_tray_liner_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.carton;
        const cols = 12;
        const rows = 8;
        const cw = w / cols;
        const rh = h / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if ((r + c) % 2 === 0) {
                    ctx.globalAlpha = 0.28;
                    ctx.fillRect(c * cw, r * rh, cw, rh);
                }
            }
        }
        ctx.globalAlpha = 1.0;
        ctx.strokeStyle = pal.carton;
        ctx.lineWidth = w * 0.02;
        ctx.strokeRect(w * 0.04, h * 0.06, w * 0.92, h * 0.88);
    }, { width: 512, height: 320, roughness: 0.82, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavorStyle] || PALETTES.classic_red;
        const sHex = rHex(applied.accentColor, p.sauce);
        const gHex = rHex(applied.accentColor, p.pinGlow);
        if (matByName.mat_fries_carton) matByName.mat_fries_carton.color.set(p.carton);
        if (matByName.mat_fries_carton_trim) matByName.mat_fries_carton_trim.color.set(p.cartonTrim);
        if (matByName.mat_fries_carton_inner) matByName.mat_fries_carton_inner.color.set(p.cartonInner);
        if (matByName.mat_fry_golden) matByName.mat_fry_golden.color.set(p.fryMain);
        if (matByName.mat_fry_toasted) matByName.mat_fry_toasted.color.set(p.fryToast);
        if (matByName.mat_dip_sauce) matByName.mat_dip_sauce.color.set(sHex);
        if (matByName.mat_cup_paper) matByName.mat_cup_paper.color.set(p.cupPaper);
        if (matByName.mat_salt_garnish) matByName.mat_salt_garnish.color.set(p.salt);
        if (matByName.mat_fresh_pin_glow) {
            matByName.mat_fresh_pin_glow.color.set(gHex);
            setDayEmissive(matByName.mat_fresh_pin_glow, gHex, 0.0);
            setNightEmissive(matByName.mat_fresh_pin_glow, gHex, 1.25);
        }
        if (matByName.mat_carton_front_decal) {
            setNightEmissive(matByName.mat_carton_front_decal, gHex, 0.35);
        }
    });

    if (hasServingTray) {
        const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.trayW, L.trayH, L.trayD, 0.022 * S, L.trayRecess, 0.005 * S, { upAxis: '+y' }
        ));
        const trayMesh = markNamedPart(makeMesh('diner_serving_tray', trayGeo, matTrayWood));
        trayMesh.position.set(0, L.trayH * 0.5, 0);
        animGroup.add(trayMesh);
        trayGeo.dispose();

        mountSurfaceDecal('tray_paper_liner', trayMesh, matTrayLinerDecal, [L.trayW - 0.056 * S, L.trayD - 0.056 * S], {
            face: '+y',
            insideRecess: true,
            recessDepth: L.trayRecess,
            surfaceOffset: 0.003 * S,
            parent: animGroup
        });

        const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [0, 0, -0.048 * S],
            [0.018 * S, 0.004 * S, -0.036 * S],
            [0.018 * S, 0.004 * S, 0.036 * S],
            [0, 0, 0.048 * S]
        ], 0.0065 * S, 12, 8, { profile: 'round' }));
        for (const [idx, sgn] of [-1, 1].entries()) {
            const hMesh = makeMesh(`tray_handle_${idx === 0 ? 'r' : 'l'}`, handleGeo, matBrass);
            hMesh.position.set(sgn * (L.trayW * 0.5 - 0.004 * S), L.trayH * 0.56, 0);
            if (sgn < 0) hMesh.rotation.y = Math.PI;
            animGroup.add(hMesh);
        }
        handleGeo.dispose();
    }

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.cartonW * 0.90, 0.018 * S, L.cartonD * 0.88, 0.006 * S, { segments: 2, smoothness: 2.3 }
    ));
    const footMesh = makeMesh('carton_base_foot', footGeo, matCartonTrim);
    footMesh.position.set(L.cartonX, L.floorY + 0.009 * S, L.cartonZ);
    animGroup.add(footMesh);
    footGeo.dispose();

    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.cartonW, L.cartonH, L.cartonD, 0.018 * S, { segments: 2, smoothness: 2.35, taper: L.cartonTaper, taperAnchor: 'bottom' }
    ));
    const cartonBody = markNamedPart(makeMesh('carton_body_outer', bodyGeo, matCarton));
    cartonBody.position.set(L.cartonX, L.floorY + 0.014 * S + L.cartonH * 0.5, L.cartonZ);
    animGroup.add(cartonBody);
    bodyGeo.dispose();

    const topW = L.cartonW * L.cartonTaper;
    const topD = L.cartonD * L.cartonTaper;
    const cartonTopY = L.floorY + 0.014 * S + L.cartonH;

    const crestPts = [
        [-topW * 0.46, 0],
        [-topW * 0.43, L.crestH * 0.72],
        [-topW * 0.24, L.crestH * 0.98],
        [0, L.crestH * 1.04],
        [topW * 0.24, L.crestH * 0.98],
        [topW * 0.43, L.crestH * 0.72],
        [topW * 0.46, 0]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.022 * S, 0.004 * S, {
        axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const crestMesh = markNamedPart(makeMesh('carton_back_crest', crestGeo, matCarton));
    crestMesh.position.set(L.cartonX, cartonTopY - 0.016 * S, L.cartonZ - topD * 0.41);
    crestMesh.rotation.x = -0.10;
    animGroup.add(crestMesh);
    crestGeo.dispose();

    const innerGeo = makeRoundedBox(
        topW * 0.86, 0.024 * S, topD * 0.76, 0.008 * S, { segments: 1, smoothness: 2.2 }
    );
    const innerLiner = makeMesh('carton_inner_liner', innerGeo, matCartonInner);
    innerLiner.position.set(L.cartonX, cartonTopY - 0.006 * S, L.cartonZ + 0.004 * S);
    animGroup.add(innerLiner);
    innerGeo.dispose();

    const rimPts = [
        [-topW * 0.47, 0.004 * S, -topD * 0.36],
        [-topW * 0.47, -0.010 * S, topD * 0.43],
        [0, -0.022 * S, topD * 0.48],
        [topW * 0.47, -0.010 * S, topD * 0.43],
        [topW * 0.47, 0.004 * S, -topD * 0.36]
    ];
    const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, 0.008 * S, 18, 8, { profile: 'round' }));
    const rimMesh = makeMesh('carton_scoop_rim', rimGeo, matCartonTrim);
    rimMesh.position.set(L.cartonX, cartonTopY - 0.004 * S, L.cartonZ);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const stripeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.cartonW * 1.12, 0.018 * S, L.cartonD * 1.12, 0.006 * S, { segments: 1, smoothness: 2.3 }
    ));
    const stripeMesh = makeMesh('carton_waist_band', stripeGeo, matCartonTrim);
    stripeMesh.position.set(L.cartonX, L.floorY + 0.014 * S + L.cartonH * 0.24, L.cartonZ);
    animGroup.add(stripeMesh);
    stripeGeo.dispose();

    mountSurfaceDecal('carton_front_emblem', cartonBody, matFrontDecal, [L.cartonW * 0.78, L.cartonH * 0.52], {
        face: '+z',
        surfaceOffset: 0.005 * S,
        offsetUV: [0, 0.014 * S],
        conformToSurface: 'auto',
        parent: animGroup
    });

    mountSurfaceDecal('carton_back_label', cartonBody, matBackDecal, [L.cartonW * 0.66, L.cartonH * 0.40], {
        face: '-z',
        surfaceOffset: 0.005 * S,
        offsetUV: [0, 0.010 * S],
        conformToSurface: 'auto',
        parent: animGroup
    });

    const pinBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPin * 1.18, 0], [L.rPin * 1.18, 0.007 * S], [L.rPin * 0.90, 0.010 * S], [0, 0.010 * S]
    ], 12));
    const pinBezel = makeMesh('carton_fresh_pin_bezel', pinBezelGeo, matBrass);
    pinBezel.position.set(L.cartonX, cartonTopY - 0.026 * S, L.cartonZ + topD * 0.48);
    pinBezel.rotation.x = Math.PI * 0.5 - 0.08;
    animGroup.add(pinBezel);
    pinBezelGeo.dispose();

    const pinGemGeo = makeSmoothBlob(L.rPin * 0.78, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 0.65, seed: 11 });
    const pinGem = makeMesh('carton_fresh_pin_core', pinGemGeo, matFreshPin);
    pinGem.position.set(L.cartonX, cartonTopY - 0.026 * S, L.cartonZ + topD * 0.48 + 0.009 * S);
    animGroup.add(pinGem);
    pinGemGeo.dispose();

    const fryLayout = [
        [-0.36, -0.24, 1.06, -0.14, 0.16, true, false],
        [-0.22, -0.26, 1.18, -0.09, 0.08, false, true],
        [-0.07, -0.27, 1.24, -0.06, 0.02, false, false],
        [0.08, -0.26, 1.20, -0.08, -0.04, true, true],
        [0.23, -0.25, 1.12, -0.10, -0.10, false, false],
        [0.36, -0.22, 1.00, -0.13, -0.17, true, false],
        [-0.38, -0.04, 0.96, 0.02, 0.22, false, false],
        [-0.25, -0.06, 1.10, -0.02, 0.11, true, true],
        [-0.11, -0.07, 1.16, 0.01, 0.04, false, false],
        [0.03, -0.05, 1.22, 0.02, -0.02, false, true],
        [0.17, -0.06, 1.12, -0.01, -0.09, true, false],
        [0.31, -0.04, 1.02, 0.03, -0.18, false, false],
        [-0.32, 0.14, 0.88, 0.12, 0.19, true, false],
        [-0.18, 0.16, 0.98, 0.14, 0.09, false, false],
        [-0.04, 0.17, 1.04, 0.16, 0.02, true, true],
        [0.11, 0.16, 1.00, 0.14, -0.07, false, false],
        [0.25, 0.15, 0.92, 0.13, -0.16, true, false],
        [-0.12, 0.28, 0.84, 0.22, 0.06, false, false],
        [0.09, 0.27, 0.86, 0.20, -0.08, true, false]
    ];

    const saltGeo = makeFaceted(new THREE.OctahedronGeometry(0.0046 * S, 0));
    let saltIdx = 0;

    for (let i = 0; i < fryLayout.length; i++) {
        const [nx, nz, hMul, tiltX, tiltZ, isToast, isCurved] = fryLayout[i];
        const fLen = (0.142 * S) * hMul * L.fryHeight;
        const fThick = (0.019 + (rand() - 0.5) * 0.003) * S;
        const fMat = isToast ? matFryToast : matFryMain;

        let fGeo;
        if (isCurved) {
            const bendX = (nx >= 0 ? 1 : -1) * (0.014 + rand() * 0.008) * S;
            const bendZ = (nz >= 0 ? 1 : -1) * (0.010 + rand() * 0.006) * S;
            fGeo = makeTaperedTube([
                [0, 0, 0],
                [bendX * 0.25, fLen * 0.35, bendZ * 0.25],
                [bendX * 0.72, fLen * 0.72, bendZ * 0.72],
                [bendX, fLen, bendZ]
            ], [fThick * 0.52, fThick * 0.56, fThick * 0.54, fThick * 0.46], 10, 8, {
                profile: 'rect', squareness: 0.78, capEnds: true
            });
        } else {
            fGeo = makeRoundedBox(fThick, fLen, fThick * 0.96, fThick * 0.26, { segments: 1, smoothness: 2.25 });
            fGeo.translate(0, fLen * 0.5, 0);
        }

        const fx = L.cartonX + nx * topW * 0.86;
        const fz = L.cartonZ + nz * topD * 0.78;
        const baseY = cartonTopY - 0.044 * S;

        const fryMesh = makeMesh(`french_fry_${i + 1}`, fGeo, fMat);
        fryMesh.position.set(fx, baseY, fz);
        fryMesh.rotation.set(
            tiltX + (rand() - 0.5) * 0.06,
            (rand() - 0.5) * 0.45,
            tiltZ + (rand() - 0.5) * 0.06
        );
        if (i < 4) markNamedPart(fryMesh);
        animGroup.add(fryMesh);
        fGeo.dispose();

        if (i % 2 === 0 && saltIdx < 10) {
            saltIdx++;
            const saltMesh = makeMesh(`fry_salt_grain_${saltIdx}`, saltGeo, matSalt, false);
            saltMesh.position.set(
                fx + Math.sin(-tiltZ) * fLen * 0.78,
                baseY + Math.cos(tiltZ) * Math.cos(tiltX) * fLen * 0.78,
                fz + Math.sin(tiltX) * fLen * 0.78 + fThick * 0.38
            );
            saltMesh.rotation.set(rand() * 3, rand() * 3, rand() * 3);
            animGroup.add(saltMesh);
        }
    }
    saltGeo.dispose();

    if (hasDippingCup) {
        const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rCupBot, 0],
            [L.rCupTop, L.cupH * 0.90],
            [L.rCupTop * 1.07, L.cupH],
            [L.rCupTop * 0.92, L.cupH],
            [L.rCupTop * 0.86, L.cupH * 0.84],
            [L.rCupBot * 0.86, 0.010 * S],
            [0, 0.010 * S]
        ], 18));
        const cupMesh = markNamedPart(makeMesh('dipping_cup_body', cupGeo, matCupPaper));
        cupMesh.position.set(L.cupX, L.floorY, L.cupZ);
        animGroup.add(cupMesh);
        cupGeo.dispose();

        const cupBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCupBot * 1.12, L.cupH * 0.36],
            [L.rCupBot * 1.18, L.cupH * 0.38],
            [L.rCupTop * 0.96, L.cupH * 0.62],
            [L.rCupTop * 0.90, L.cupH * 0.60]
        ], 18));
        const cupBand = makeMesh('dipping_cup_stripe', cupBandGeo, matCarton);
        cupBand.position.set(L.cupX, L.floorY, L.cupZ);
        animGroup.add(cupBand);
        cupBandGeo.dispose();

        const sauceY = L.floorY + L.cupH * 0.84;
        const sauceGeo = makeLatheProfile([
            [0, L.cupH * 0.45],
            [L.rCupBot * 0.84, L.cupH * 0.45],
            [L.rCupTop * 0.88, L.cupH * 0.84],
            [L.rCupTop * 0.52, L.cupH * 0.88],
            [0, L.cupH * 0.89]
        ], 16);
        const sauceMesh = markNamedPart(makeMesh('dipping_sauce_pool', sauceGeo, matSauce, false));
        sauceMesh.position.set(L.cupX, L.floorY, L.cupZ);
        animGroup.add(sauceMesh);
        sauceGeo.dispose();

        const swirlGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.15, scaleY: 0.68, scaleZ: 1.05, seed: 23 });
        const swirlMesh = makeMesh('dipping_sauce_swirl', swirlGeo, matSauce);
        swirlMesh.position.set(L.cupX - 0.004 * S, sauceY + 0.004 * S, L.cupZ + 0.003 * S);
        animGroup.add(swirlMesh);
        swirlGeo.dispose();

        const dipFryLen = 0.118 * S * L.fryHeight;
        const dipFryGeo = makeRoundedBox(0.019 * S, dipFryLen, 0.018 * S, 0.005 * S, { segments: 1, smoothness: 2.25 });
        dipFryGeo.translate(0, dipFryLen * 0.5, 0);
        const dipFry = markNamedPart(makeMesh('dipped_hero_fry', dipFryGeo, matFryMain));
        dipFry.position.set(L.cupX + 0.004 * S, L.floorY + L.cupH * 0.56, L.cupZ - 0.002 * S);
        dipFry.rotation.set(0.18, 0.25, -0.52);
        animGroup.add(dipFry);
        dipFryGeo.dispose();

        const coatGeo = makeSmoothBlob(0.015 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 0.92, scaleY: 1.35, scaleZ: 0.92, seed: 37 });
        const coatMesh = makeMesh('dipped_fry_sauce_tip', coatGeo, matSauce);
        coatMesh.position.set(L.cupX + 0.012 * S, sauceY + 0.006 * S, L.cupZ + 0.002 * S);
        coatMesh.rotation.set(0.18, 0.25, -0.52);
        animGroup.add(coatMesh);
        coatGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [L.cartonX, L.floorY + L.cartonH * 0.55, L.cartonZ], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_fries_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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