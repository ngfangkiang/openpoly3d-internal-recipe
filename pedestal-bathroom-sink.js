// Asset: pedestal_bathroom_sink | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'pedestal_bathroom_sink',
    name: 'Pedestal Bathroom Sink',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bathroom_fixture', 'faucet_lever', 'surface_placement'],
    sceneTags: ['bathroom', 'sink', 'pedestal', 'ceramic', 'interior', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'porcelain_chrome', options: ['porcelain_chrome', 'ivory_brass', 'matte_slate_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basinWidth: { type: 'number', group: 'proportion', default: 0.62, min: 0.50, max: 0.76, step: 0.04 },
        hasTowelBar: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Porcelain & Chrome', values: { colorway: 'porcelain_chrome', accentColor: '', basinWidth: 0.62, hasTowelBar: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Powder Room', values: { colorway: 'porcelain_chrome', accentColor: '', basinWidth: 0.50, hasTowelBar: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Ivory Brass', values: { colorway: 'ivory_brass', accentColor: '', basinWidth: 0.76, hasTowelBar: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Spa Night Vanity', values: { colorway: 'matte_slate_gold', accentColor: '#FF9E2C', basinWidth: 0.66, hasTowelBar: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Ivory Pedestal', values: { colorway: 'ivory_brass', accentColor: '#00E5FF', basinWidth: 0.62, hasTowelBar: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['freestanding_clawfoot_tub', 'wall_vanity_mirror_cabinet', 'ceramic_flush_toilet', 'heated_towel_warmer_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['porcelain_chrome', 'ivory_brass', 'matte_slate_gold'], 'porcelain_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basinWidth = clamp(options.basinWidth, 0.50, 0.76, 0.62);
    const hasTowelBar = options.hasTowelBar !== undefined ? Boolean(options.hasTowelBar) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, basinWidth, hasTowelBar, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        porcelain_chrome: {
            ceramic: '#F2F5F8', ceramicRough: 0.24, metal: '#C6D1DC', darkMetal: '#3D4550',
            towel: '#3F8EA3', towelTrim: '#EEF5FB', stone: '#CFD6DC', soap: '#78C6D9', glow: '#9BE7FF'
        },
        ivory_brass: {
            ceramic: '#F5EFE4', ceramicRough: 0.28, metal: '#D4A24C', darkMetal: '#4C3D2E',
            towel: '#C86D51', towelTrim: '#FFF6E5', stone: '#B9A58C', soap: '#E5B263', glow: '#FF9E2C'
        },
        matte_slate_gold: {
            ceramic: '#49515C', ceramicRough: 0.42, metal: '#D9AE59', darkMetal: '#262B33',
            towel: '#E6DDD0', towelTrim: '#B5893D', stone: '#68717D', soap: '#5BB5A2', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.porcelain_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        basinW: basinWidth * S,
        basinD: 0.48 * S,
        rimY: 0.83 * S,
        basinH: 0.19 * S,
        basinBotY: 0.64 * S,
        bowlInnerBotY: 0.695 * S,
        bowlZ: 0.035 * S,
        rBowlX: basinWidth * 0.5 * S,
        rBowlZ: 0.205 * S,
        deckW: basinWidth * 0.92 * S,
        deckD: 0.145 * S,
        deckH: 0.068 * S,
        deckZ: -0.155 * S,
        deckTopY: 0.822 * S,
        backsplashH: 0.056 * S,
        rearZ: -0.228 * S,
        pedestalTopY: 0.668 * S,
        rPedestalBase: 0.135 * S,
        rPedestalWaist: 0.072 * S,
        rPedestalNeck: 0.105 * S,
        faucetZ: -0.162 * S,
        faucetH: 0.145 * S,
        leverY: 0.945 * S,
        wallDrainY: 0.44 * S,
        valveY: 0.49 * S
    });

    const matCeramic = makeMat('mat_sink_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: pal.ceramicRough, metalness: 0.04,
        clearcoat: 0.52, clearcoatRoughness: 0.14, weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_sink_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matDarkMetal = makeMat('mat_sink_dark_metal', 'secondary_trim', {
        color: pal.darkMetal, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80
    });
    const matTowel = makeMat('mat_sink_towel', 'cloth_accent', {
        color: pal.towel, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matTowelTrim = makeMat('mat_sink_towel_trim', 'cloth_accent', {
        color: pal.towelTrim, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matStone = makeMat('mat_sink_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.78, metalness: 0.02, microKind: 'stone'
    });
    const matSoapGlass = makeMat('mat_sink_soap_glass', 'glass_clear', {
        color: pal.soap, roughness: 0.14, metalness: 0.08,
        transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
    });
    const matSoapLiquid = makeMat('mat_sink_soap_liquid', 'secondary_trim', {
        color: pal.soap, roughness: 0.18, metalness: 0.04
    });
    const matGlow = makeMat('mat_sink_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matTempDecal = makeCanvasDecal('decal_faucet_temp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B313A';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.09;
        ctx.strokeStyle = '#E04848';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.62, Math.PI * 1.42);
        ctx.stroke();
        ctx.strokeStyle = '#3694E8';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.42, Math.PI * 0.38);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.25, metalness: 0.1 });

    const matSoapLabel = makeCanvasDecal('decal_soap_label', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FAF6EE';
        ctx.fillRect(w * 0.08, h * 0.10, w * 0.84, h * 0.80);
        ctx.strokeStyle = '#6E7A74';
        ctx.lineWidth = 6;
        ctx.strokeRect(w * 0.13, h * 0.15, w * 0.74, h * 0.70);
        ctx.fillStyle = '#3B6E5C';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.37, w * 0.09, h * 0.12, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2A3330';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BOTANIC', w * 0.5, h * 0.64, w * 0.64);
        ctx.font = '24px sans-serif';
        ctx.fillText('HAND WASH', w * 0.5, h * 0.77, w * 0.64);
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.porcelain_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sink_ceramic) {
            matByName.mat_sink_ceramic.color.set(p.ceramic);
            setBasePbr(matByName.mat_sink_ceramic, { roughness: p.ceramicRough });
        }
        if (matByName.mat_sink_metal) matByName.mat_sink_metal.color.set(p.metal);
        if (matByName.mat_sink_dark_metal) matByName.mat_sink_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_sink_towel) matByName.mat_sink_towel.color.set(p.towel);
        if (matByName.mat_sink_towel_trim) matByName.mat_sink_towel_trim.color.set(p.towelTrim);
        if (matByName.mat_sink_stone) matByName.mat_sink_stone.color.set(p.stone);
        if (matByName.mat_sink_soap_glass) matByName.mat_sink_soap_glass.color.set(p.soap);
        if (matByName.mat_sink_soap_liquid) matByName.mat_sink_soap_liquid.color.set(p.soap);
        if (matByName.mat_sink_glow) {
            matByName.mat_sink_glow.color.set(g);
            setDayEmissive(matByName.mat_sink_glow, g, 0.12);
            setNightEmissive(matByName.mat_sink_glow, g, 1.45);
        }
    });

    // 1. Primary Pedestal Column & Stepped Base
    const plinthPad = markNamedPart(makeMesh('pedestal_floor_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.rPedestalBase * 2.25, 0.036 * S, L.rPedestalBase * 2.05, 0.014 * S, 2, L.smooth)), matCeramic));
    plinthPad.position.set(0, 0.018 * S, -0.015 * S);
    animGroup.add(plinthPad);

    const pedGeo = makeLatheProfile([
        [0, 0.025 * S],
        [L.rPedestalBase * 0.96, 0.025 * S],
        [L.rPedestalBase * 0.98, 0.055 * S],
        [L.rPedestalBase * 0.80, 0.095 * S],
        [L.rPedestalBase * 0.72, 0.14 * S],
        [L.rPedestalWaist * 1.12, 0.28 * S],
        [L.rPedestalWaist, 0.44 * S],
        [L.rPedestalWaist * 1.08, 0.56 * S],
        [L.rPedestalNeck * 0.94, 0.62 * S],
        [L.rPedestalNeck * 1.08, L.pedestalTopY],
        [0, L.pedestalTopY]
    ], 18, [1.08, 1.0, 0.94]);
    const pedestalCol = markNamedPart(makeMesh('pedestal_column', pedGeo, matCeramic));
    pedestalCol.position.set(0, 0, -0.015 * S);
    animGroup.add(pedestalCol);

    const capCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestalNeck * 1.18, 0],
        [L.rPedestalNeck * 1.24, 0.016 * S],
        [L.rPedestalNeck * 1.14, 0.036 * S],
        [0, 0.036 * S]
    ], 16, [1.10, 1.0, 0.96]);
    const capCollar = makeMesh('pedestal_capital_collar', capCollarGeo, matCeramic);
    capCollar.position.set(0, L.basinBotY - 0.014 * S, -0.015 * S);
    animGroup.add(capCollar);

    // 2. Concave Sculpted Ceramic Basin Bowl + Rear Faucet Deck + Backsplash
    const bowlGeo = makeLatheProfile([
        [0, L.basinBotY],
        [0.42, L.basinBotY + 0.008 * S],
        [0.72, L.basinBotY + 0.038 * S],
        [0.92, L.basinBotY + 0.095 * S],
        [1.00, L.rimY - 0.022 * S],
        [0.97, L.rimY],
        [0.86, L.rimY],
        [0.82, L.rimY - 0.016 * S],
        [0.75, L.rimY - 0.078 * S],
        [0.54, L.bowlInnerBotY + 0.024 * S],
        [0.24, L.bowlInnerBotY + 0.004 * S],
        [0, L.bowlInnerBotY]
    ], 24, [L.rBowlX, 1.0, L.rBowlZ]);
    const basinBowl = markNamedPart(makeMesh('sink_basin_bowl', bowlGeo, matCeramic));
    basinBowl.position.set(0, 0, L.bowlZ);
    animGroup.add(basinBowl);

    const rearDeck = markNamedPart(makeMesh('sink_faucet_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.022 * S, 2, L.smooth)), matCeramic));
    rearDeck.position.set(0, L.deckTopY - L.deckH * 0.5, L.deckZ);
    animGroup.add(rearDeck);

    const backsplash = markNamedPart(makeMesh('sink_backsplash_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.018 * S, L.backsplashH, 0.032 * S, 0.012 * S, 2, L.smooth)), matCeramic));
    backsplash.position.set(0, L.deckTopY + L.backsplashH * 0.5 - 0.008 * S, L.rearZ + 0.018 * S);
    animGroup.add(backsplash);

    // Localized under-rim night LED accent strip (<= 4% surface area)
    const ledStrip = makeMesh('sink_under_rim_led', makeTaperedTube([
        [-L.rBowlX * 0.52, L.basinBotY + 0.016 * S, L.bowlZ + L.rBowlZ * 0.56],
        [-L.rBowlX * 0.24, L.basinBotY + 0.014 * S, L.bowlZ + L.rBowlZ * 0.68],
        [0, L.basinBotY + 0.013 * S, L.bowlZ + L.rBowlZ * 0.72],
        [L.rBowlX * 0.24, L.basinBotY + 0.014 * S, L.bowlZ + L.rBowlZ * 0.68],
        [L.rBowlX * 0.52, L.basinBotY + 0.016 * S, L.bowlZ + L.rBowlZ * 0.56]
    ], 0.0055 * S, 12, 8), matGlow, false);
    animGroup.add(ledStrip);

    // 3. Basin Interior Drain Assembly & Overflow Escutcheon
    const drainFlangeGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.034 * S, 0.005 * S], [0.022 * S, 0.006 * S], [0.020 * S, 0.002 * S], [0, 0.002 * S]
    ], 16);
    const drainFlange = markNamedPart(makeMesh('sink_drain_flange', drainFlangeGeo, matMetal));
    drainFlange.position.set(0, L.bowlInnerBotY - 0.001 * S, L.bowlZ);
    const drainThroat = makeMesh('sink_drain_throat', new THREE.CylinderGeometry(0.019 * S, 0.019 * S, 0.008 * S, 12), matDarkMetal, false);
    drainThroat.position.set(0, L.bowlInnerBotY + 0.002 * S, L.bowlZ);
    const stopperGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.018 * S, 0.005 * S], [0.014 * S, 0.008 * S], [0, 0.009 * S]
    ], 14);
    const drainStopper = makeMesh('sink_drain_stopper', stopperGeo, matMetal);
    drainStopper.position.set(0, L.bowlInnerBotY + 0.005 * S + openAmount * 0.006 * S, L.bowlZ);
    const overflowRing = makeMesh('sink_overflow_ring', new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 8, 16), matMetal, false);
    overflowRing.position.set(0, L.rimY - 0.052 * S, L.bowlZ - L.rBowlZ * 0.77);
    animGroup.add(drainFlange, drainThroat, drainStopper, overflowRing);

    // 4. Hero Faucet & Articulated Lever Mechanism
    const escutcheon = markNamedPart(makeMesh('faucet_deck_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.014 * S, 0.062 * S, 0.006 * S, 2, 2.5)), matMetal));
    escutcheon.position.set(0, L.deckTopY + 0.006 * S, L.faucetZ);
    animGroup.add(escutcheon);

    const faucetBodyGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.027 * S, 0.016 * S], [0.023 * S, 0.024 * S],
        [0.022 * S, 0.118 * S], [0.020 * S, 0.126 * S], [0, 0.126 * S]
    ], 16);
    const faucetBody = markNamedPart(makeMesh('faucet_mixer_body', faucetBodyGeo, matMetal));
    faucetBody.position.set(0, L.deckTopY + 0.010 * S, L.faucetZ);
    animGroup.add(faucetBody);

    mountSurfaceDecal('faucet_temp_decal', faucetBody, matTempDecal, [0.018 * S, 0.018 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.028 * S], conformToSurface: 'auto'
    });

    const spoutGeo = makeTaperedTube([
        [0, L.deckTopY + 0.072 * S, L.faucetZ + 0.008 * S],
        [0, L.deckTopY + 0.145 * S, L.faucetZ + 0.036 * S],
        [0, L.deckTopY + 0.182 * S, L.faucetZ + 0.095 * S],
        [0, L.deckTopY + 0.165 * S, L.faucetZ + 0.155 * S],
        [0, L.deckTopY + 0.125 * S, L.faucetZ + 0.174 * S]
    ], [0.014 * S, 0.0125 * S, 0.0115 * S, 0.011 * S, 0.0125 * S], 18, 12);
    const faucetSpout = markNamedPart(makeMesh('faucet_gooseneck_spout', spoutGeo, matMetal));
    animGroup.add(faucetSpout);

    const aeratorGeo = makeLatheProfile([
        [0, 0], [0.0145 * S, 0], [0.0148 * S, 0.010 * S], [0.0125 * S, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const aerator = makeMesh('faucet_aerator_nozzle', aeratorGeo, matDarkMetal);
    aerator.position.set(0, L.deckTopY + 0.114 * S, L.faucetZ + 0.174 * S);
    animGroup.add(aerator);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverY, L.faucetZ], {
        role: 'faucet_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-35, 0], y: [-45, 45] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * (32 * Math.PI / 180), 0, 0] });
    const leverCapGeo = makeLatheProfile([
        [0, -0.008 * S], [0.023 * S, -0.008 * S], [0.023 * S, 0.012 * S], [0.018 * S, 0.022 * S], [0, 0.025 * S]
    ], 14);
    const leverCap = makeMesh('faucet_lever_cap', leverCapGeo, matMetal);
    const leverArm = markNamedPart(makeMesh('faucet_lever_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.011 * S, 0.072 * S, 0.004 * S, 1, 2.6)), matMetal));
    leverArm.position.set(0, 0.010 * S, 0.042 * S);
    leverOff.add(leverCap, leverArm);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const deckCap = makeMesh(`faucet_deck_cap_${tag}`, new THREE.CylinderGeometry(0.010 * S, 0.011 * S, 0.010 * S, 10), matMetal);
        deckCap.position.set(sgn * 0.050 * S, L.deckTopY + 0.015 * S, L.faucetZ);
        animGroup.add(deckCap);
    }

    // 5. Rear Plumbing & Wall-Mount Hardware (Back 3/4 Detail)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * (L.deckW * 0.34);
        const wallBracket = makeMesh(`rear_mount_bracket_${tag}`, makeRoundedBox(0.056 * S, 0.052 * S, 0.024 * S, 0.006 * S, 1, 2.5), matDarkMetal);
        wallBracket.position.set(bx, L.deckTopY - L.deckH * 0.55, L.rearZ - 0.006 * S);
        const bolt = makeMesh(`rear_mount_bolt_${tag}`, new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 6), matMetal);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(bx, L.deckTopY - L.deckH * 0.55, L.rearZ - 0.018 * S);
        animGroup.add(wallBracket, bolt);
    }

    const tailpiece = markNamedPart(makeMesh('plumbing_drain_tailpiece', new THREE.CylinderGeometry(0.018 * S, 0.018 * S, L.basinBotY - L.wallDrainY + 0.08 * S, 10), matMetal));
    tailpiece.position.set(0, (L.basinBotY + L.wallDrainY - 0.04 * S) * 0.5, L.bowlZ - 0.02 * S);
    const pTrapGeo = makeTaperedTube([
        [0, L.wallDrainY + 0.015 * S, L.bowlZ - 0.02 * S],
        [0, L.wallDrainY - 0.068 * S, L.bowlZ - 0.02 * S],
        [0, L.wallDrainY - 0.082 * S, -0.055 * S],
        [0, L.wallDrainY - 0.015 * S, -0.105 * S],
        [0, L.wallDrainY, -0.150 * S],
        [0, L.wallDrainY, L.rearZ - 0.012 * S]
    ], 0.018 * S, 16, 10);
    const pTrap = markNamedPart(makeMesh('plumbing_p_trap', pTrapGeo, matMetal));
    const drainWallFlange = makeMesh('plumbing_drain_escutcheon', new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.012 * S, 12), matMetal);
    drainWallFlange.rotation.x = Math.PI * 0.5;
    drainWallFlange.position.set(0, L.wallDrainY, L.rearZ - 0.008 * S);
    animGroup.add(tailpiece, pTrap, drainWallFlange);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vx = sgn * 0.088 * S;
        const supplyLine = makeMesh(`plumbing_supply_${tag}`, makeTaperedTube([
            [vx, L.valveY, L.rearZ - 0.006 * S],
            [vx * 0.92, L.valveY + 0.07 * S, L.rearZ + 0.035 * S],
            [sgn * 0.045 * S, L.deckTopY - L.deckH * 0.85, L.faucetZ]
        ], 0.0075 * S, 10, 8), matDarkMetal);
        const valveBody = makeMesh(`plumbing_valve_${tag}`, new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.036 * S, 8), matMetal);
        valveBody.rotation.x = Math.PI * 0.5;
        valveBody.position.set(vx, L.valveY, L.rearZ + 0.004 * S);
        const valveFlange = makeMesh(`plumbing_valve_flange_${tag}`, new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.010 * S, 10), matMetal);
        valveFlange.rotation.x = Math.PI * 0.5;
        valveFlange.position.set(vx, L.valveY, L.rearZ - 0.008 * S);
        animGroup.add(supplyLine, valveBody, valveFlange);
    }

    // 6. Asymmetric Countertop Stoneware Tumbler
    const tumblerX = -L.deckW * 0.34;
    const tumblerGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.078 * S], [0.024 * S, 0.078 * S], [0.020 * S, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const tumbler = markNamedPart(makeMesh('vanity_stone_tumbler', tumblerGeo, matStone));
    tumbler.position.set(tumblerX, L.deckTopY - 0.002 * S, L.deckZ + 0.006 * S);
    tumbler.rotation.y = (rand() - 0.5) * 0.14;
    animGroup.add(tumbler);

    // 7. Conditional Structure: Wrap-Around Towel Rail, Draped Hand Towel & Spa Soap Dispenser
    if (hasTowelBar) {
        const barY = L.basinBotY + 0.082 * S;
        const barX = L.rBowlX + 0.036 * S;
        const barFrontZ = L.bowlZ + L.rBowlZ + 0.056 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`towel_bar_bracket_${tag}`,
                [sgn * (L.rBowlX * 0.86), barY, L.bowlZ + 0.01 * S],
                [sgn * barX, barY, L.bowlZ + 0.02 * S],
                0.009 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
        }
        const towelRailGeo = makeTaperedTube([
            [-barX, barY, L.bowlZ + 0.02 * S],
            [-barX, barY, barFrontZ - 0.03 * S],
            [-L.rBowlX * 0.55, barY, barFrontZ],
            [0, barY, barFrontZ + 0.006 * S],
            [L.rBowlX * 0.55, barY, barFrontZ],
            [barX, barY, barFrontZ - 0.03 * S],
            [barX, barY, L.bowlZ + 0.02 * S]
        ], 0.0085 * S, 20, 10);
        const towelRail = markNamedPart(makeMesh('towel_bar_rail', towelRailGeo, matMetal));
        animGroup.add(towelRail);

        const towelX = L.rBowlX * 0.34;
        const towelWrap = makeMesh('hand_towel_fold_top', new THREE.CylinderGeometry(0.017 * S, 0.017 * S, 0.165 * S, 10), matTowel);
        towelWrap.rotation.z = Math.PI * 0.5;
        towelWrap.position.set(towelX, barY + 0.002 * S, barFrontZ + 0.002 * S);
        const towelFront = markNamedPart(makeMesh('hand_towel_front_drape', makeSubdividedSheet(0.165 * S, 0.24 * S, 0.012 * S, {
            segX: 8, segY: 8, topWidthRatio: 0.96, bottomWidthRatio: 1.04, pleatAmp: 0.007 * S, pleatCount: 2, centered: false
        }), matTowel));
        towelFront.position.set(towelX, barY, barFrontZ + 0.012 * S);
        towelFront.rotation.set(0.04, (rand() - 0.5) * 0.06, 0);
        const towelBack = makeMesh('hand_towel_back_drape', makeSubdividedSheet(0.162 * S, 0.21 * S, 0.010 * S, {
            segX: 6, segY: 6, topWidthRatio: 0.96, bottomWidthRatio: 1.02, pleatAmp: 0.005 * S, pleatCount: 2, centered: false
        }), matTowel);
        towelBack.position.set(towelX, barY, barFrontZ - 0.012 * S);
        const towelBand = makeMesh('hand_towel_trim_band', makeRoundedBox(0.170 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.5), matTowelTrim);
        towelBand.position.set(towelX, barY - 0.195 * S, barFrontZ + 0.014 * S);
        animGroup.add(towelWrap, towelFront, towelBack, towelBand);

        const soapX = L.deckW * 0.34;
        const soapZ = L.deckZ + 0.008 * S;
        const soapBodyGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.032 * S, 0.012 * S], [0.033 * S, 0.072 * S],
            [0.024 * S, 0.094 * S], [0.013 * S, 0.104 * S], [0, 0.104 * S]
        ], 14);
        const soapBody = markNamedPart(makeMesh('soap_dispenser_bottle', soapBodyGeo, matSoapGlass));
        soapBody.position.set(soapX, L.deckTopY - 0.002 * S, soapZ);
        const soapLiqGeo = makeLatheProfile([
            [0, 0.006 * S], [0.024 * S, 0.006 * S], [0.028 * S, 0.062 * S], [0, 0.062 * S]
        ], 12);
        const soapLiq = makeMesh('soap_dispenser_liquid', soapLiqGeo, matSoapLiquid, false);
        soapLiq.position.set(soapX, L.deckTopY - 0.002 * S, soapZ);
        const soapPumpCollar = makeMesh('soap_pump_collar', new THREE.CylinderGeometry(0.014 * S, 0.015 * S, 0.018 * S, 10), matMetal);
        soapPumpCollar.position.set(soapX, L.deckTopY + 0.108 * S, soapZ);
        const soapNozzle = makeMesh('soap_pump_nozzle', makeRoundedBox(0.011 * S, 0.010 * S, 0.038 * S, 0.003 * S, 1, 2.6), matMetal);
        soapNozzle.position.set(soapX, L.deckTopY + 0.128 * S, soapZ + 0.014 * S);
        const soapStem = makeMesh('soap_pump_stem', new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.016 * S, 8), matMetal);
        soapStem.position.set(soapX, L.deckTopY + 0.120 * S, soapZ);
        animGroup.add(soapBody, soapLiq, soapPumpCollar, soapStem, soapNozzle);

        mountSurfaceDecal('soap_label_decal', soapBody, matSoapLabel, [0.036 * S, 0.044 * S], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.004 * S], conformToSurface: 'auto'
        });
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deckTopY, L.deckZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.bowlInnerBotY + 0.012 * S, L.bowlZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [L.deckW * 0.28, L.deckTopY, L.deckZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('pipe_port', animGroup, [0, L.wallDrainY, L.rearZ], [0, Math.PI, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });

    addAutoCollider([plinthPad, pedestalCol, capCollar], { name: 'col_sink_pedestal', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([basinBowl, rearDeck, backsplash, faucetSpout], { name: 'col_sink_basin', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}