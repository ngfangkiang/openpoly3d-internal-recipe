// Asset: stainless_kitchen_sink | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted drop-in stainless kitchen sink with recessed double/single basin, swivel gooseneck faucet,
// openable under-sink cabinet with P-trap plumbing, rear service manifold, and optional drying rack.

export const meta = {
    id: 'stainless_kitchen_sink',
    name: 'Stainless Kitchen Sink',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['kitchen_fixture', 'openable_cabinet', 'swivel_faucet', 'surface_placement'],
    sceneTags: ['sink', 'kitchen', 'stainless', 'furniture', 'interior', 'plumbing', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brushed_steel_oak', options: ['brushed_steel_oak', 'matte_slate_pro', 'warm_cream_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.45, step: 0.10 },
        hasDishRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Brushed Steel & Oak', values: { colorway: 'brushed_steel_oak', accentColor: '', widthSpan: 1.20, hasDishRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Utility Sink', values: { colorway: 'matte_slate_pro', accentColor: '', widthSpan: 0.95, hasDishRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Chef Station', values: { colorway: 'brushed_steel_oak', accentColor: '', widthSpan: 1.45, hasDishRack: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Task Glow', values: { colorway: 'matte_slate_pro', accentColor: '#00E5FF', widthSpan: 1.20, hasDishRack: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Cream Brass Minimal', values: { colorway: 'warm_cream_brass', accentColor: '#FF9E2C', widthSpan: 1.30, hasDishRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['kitchen_range_hood', 'modular_kitchen_island', 'vintage_espresso_station', 'ceramic_dish_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brushed_steel_oak', 'matte_slate_pro', 'warm_cream_brass'], 'brushed_steel_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.95, 1.45, 1.20);
    const hasDishRack = options.hasDishRack !== undefined ? Boolean(options.hasDishRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasDishRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        brushed_steel_oak: { cabinet: '#9C6B3F', plinth: '#3A414A', steel: '#C2CDD8', chrome: '#DCE5EE', handle: '#3A414A', ceramic: '#FFF6E5', sponge: '#E8B84A', bottle: '#3B8C5A', glow: '#00E5FF' },
        matte_slate_pro: { cabinet: '#434A56', plinth: '#262B33', steel: '#B8C4D0', chrome: '#D6E0EA', handle: '#D4A24C', ceramic: '#EEF5FB', sponge: '#FF8A80', bottle: '#2F6FD6', glow: '#00E5FF' },
        warm_cream_brass: { cabinet: '#EAE1D3', plinth: '#6E4726', steel: '#C8D0D8', chrome: '#D4A24C', handle: '#D4A24C', ceramic: '#FFF6E5', sponge: '#56A846', bottle: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.brushed_steel_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isDoubleBasin = widthSpan >= 1.15;
    const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
    const cabW = widthSpan * S;
    const cabD = 0.62 * S;
    const counterH = 0.84 * S;
    const plinthH = 0.10 * S;
    const deckThick = 0.042 * S;
    const cabH = counterH - plinthH - deckThick;
    const wallT = 0.028 * S;
    const basinW = isDoubleBasin ? Math.min(cabW * 0.62, 0.78 * S) : Math.min(cabW * 0.56, 0.52 * S);
    const basinD = 0.43 * S;
    const basinH = 0.21 * S;
    const basinDepth = 0.185 * S;
    const basinCenterX = hasDishRack ? cabW * 0.5 - basinW * 0.5 - 0.075 * S : 0;
    const basinZ = 0.025 * S;

    const L = strictLayout({
        S, cabW, cabD, counterH, plinthH, deckThick, cabH, wallT,
        cabCenterY: plinthH + cabH * 0.5,
        cabRecessD: cabD - wallT - 0.02 * S,
        basinW, basinD, basinH, basinDepth, basinCenterX, basinZ,
        basinRim: 0.024 * S,
        backsplashH: 0.11 * S,
        backsplashD: 0.032 * S,
        faucetX: basinCenterX,
        faucetZ: -cabD * 0.5 + 0.088 * S,
        doorW: (cabW - 0.036 * S) * 0.5,
        doorH: cabH - 0.024 * S,
        doorT: 0.024 * S,
        doorHingeX: cabW * 0.5 - 0.016 * S,
        isDoubleBasin: isDoubleBasin ? 1 : 0,
        smoothVal
    });

    const matCabinet = makeMat('mat_sink_cabinet', 'wood_natural', {
        color: pal.cabinet, roughness: 0.74, metalness: 0.02,
        microKind: colorway === 'brushed_steel_oak' ? 'wood' : 'panel_lines'
    });
    const matPlinth = makeMat('mat_sink_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.80, metalness: 0.06, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_sink_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'metal', normalScale: 0.22
    });
    const matChrome = makeMat('mat_sink_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matHandle = makeMat('mat_sink_handle', 'metal_hardware', {
        color: pal.handle, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matPipe = makeMat('mat_sink_pipe', 'secondary_trim', {
        color: '#525964', roughness: 0.52, metalness: 0.30, hdrMetalness: 0.55
    });
    const matBrass = makeMat('mat_sink_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_sink_ceramic', 'cloth_accent', {
        color: pal.ceramic, roughness: 0.18, metalness: 0.04, clearcoat: 0.35
    });
    const matSponge = makeMat('mat_sink_sponge', 'cloth_accent', {
        color: pal.sponge, roughness: 0.88, metalness: 0.0, microKind: 'cork'
    });
    const matBottle = makeMat('mat_sink_bottle', 'glass_clear', {
        color: pal.bottle, roughness: 0.16, metalness: 0.08, clearcoat: 0.4
    });
    const matGlow = makeMat('mat_sink_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_sink_badge', (ctx, w, h) => {
        ctx.fillStyle = '#262C34';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#DCE5EE';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('INOX 304', w * 0.5, h * 0.38, w - 36);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('SMART FLOW', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 128, transparent: false, roughness: 0.26, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brushed_steel_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sink_cabinet) matByName.mat_sink_cabinet.color.set(p.cabinet);
        if (matByName.mat_sink_plinth) matByName.mat_sink_plinth.color.set(p.plinth);
        if (matByName.mat_sink_steel) matByName.mat_sink_steel.color.set(p.steel);
        if (matByName.mat_sink_chrome) matByName.mat_sink_chrome.color.set(p.chrome);
        if (matByName.mat_sink_handle) matByName.mat_sink_handle.color.set(p.handle);
        if (matByName.mat_sink_ceramic) matByName.mat_sink_ceramic.color.set(p.ceramic);
        if (matByName.mat_sink_sponge) matByName.mat_sink_sponge.color.set(p.sponge);
        if (matByName.mat_sink_bottle) matByName.mat_sink_bottle.color.set(p.bottle);
        if (matByName.mat_sink_glow) {
            matByName.mat_sink_glow.color.set(g);
            setDayEmissive(matByName.mat_sink_glow, g, 0.20);
            setNightEmissive(matByName.mat_sink_glow, g, 1.45);
        }
    });

    // 1. Toe-kick plinth & recessed under-sink cabinet shell
    const plinth = markNamedPart(makeMesh('sink_toe_plinth', makeRoundedBox(L.cabW - 0.03 * S, L.plinthH, L.cabD - 0.07 * S, 0.008 * S, 2, L.smoothVal), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, -0.025 * S);
    animGroup.add(plinth);

    const toeGlowStrip = makeMesh('sink_toe_led_strip', makeRoundedBox(L.cabW - 0.14 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
    toeGlowStrip.position.set(0, L.plinthH - 0.012 * S, L.cabD * 0.5 - 0.056 * S);
    animGroup.add(toeGlowStrip);

    const cabinetBody = markNamedPart(makeMesh(
        'sink_cabinet_body',
        makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.cabRecessD, 0.008 * S, { upAxis: '+z' }),
        matCabinet
    ));
    cabinetBody.position.set(0, L.cabCenterY, 0);
    animGroup.add(cabinetBody);

    // Center vertical mullion post inside front frame (inset cleanly behind doors)
    const centerStile = makeMesh('sink_center_stile', makeRoundedBox(0.026 * S, L.cabH - L.wallT * 1.6, 0.026 * S, 0.005 * S, 1, 2.5), matCabinet);
    centerStile.position.set(0, L.cabCenterY, L.cabD * 0.5 - 0.022 * S);
    animGroup.add(centerStile);

    // 2. Countertop deck framing the recessed stainless steel basin
    const deckY = L.counterH - L.deckThick * 0.5;
    const basinLeftEdge = L.basinCenterX + L.basinW * 0.5;
    const basinRightEdge = L.basinCenterX - L.basinW * 0.5;
    const deckHalfW = L.cabW * 0.5 + 0.012 * S;
    const deckHalfD = L.cabD * 0.5 + 0.012 * S;

    const rearLedgeD = Math.max(0.08 * S, (L.basinZ - L.basinD * 0.5) - (-deckHalfD));
    const rearLedge = markNamedPart(makeMesh('sink_deck_rear', bakeConvexEdgeHighlight(makeRoundedBox(deckHalfW * 2, L.deckThick, rearLedgeD + 0.012 * S, 0.010 * S, 2, L.smoothVal)), matSteel));
    rearLedge.position.set(0, deckY, -deckHalfD + rearLedgeD * 0.5);

    const frontLipD = Math.max(0.05 * S, deckHalfD - (L.basinZ + L.basinD * 0.5));
    const frontLip = makeMesh('sink_deck_front', bakeConvexEdgeHighlight(makeRoundedBox(deckHalfW * 2, L.deckThick, frontLipD + 0.012 * S, 0.010 * S, 2, L.smoothVal)), matSteel);
    frontLip.position.set(0, deckY, deckHalfD - frontLipD * 0.5);

    const leftDeckW = Math.max(0.04 * S, deckHalfW - basinLeftEdge);
    const leftDeck = makeMesh('sink_deck_left', makeRoundedBox(leftDeckW + 0.012 * S, L.deckThick, L.basinD + 0.014 * S, 0.008 * S, 2, L.smoothVal), matSteel);
    leftDeck.position.set(deckHalfW - leftDeckW * 0.5, deckY, L.basinZ);

    const rightDeckW = Math.max(0.04 * S, basinRightEdge - (-deckHalfW));
    const rightDeck = markNamedPart(makeMesh('sink_deck_right', makeRoundedBox(rightDeckW + 0.012 * S, L.deckThick, L.basinD + 0.014 * S, 0.008 * S, 2, L.smoothVal), matSteel));
    rightDeck.position.set(-deckHalfW + rightDeckW * 0.5, deckY, L.basinZ);
    animGroup.add(rearLedge, frontLip, leftDeck, rightDeck);

    // Grooved stainless drainboard ribs on wider right deck
    if (rightDeckW > 0.16 * S) {
        const ribCount = 5;
        const ribSpanZ = L.basinD * 0.78;
        const ribLenX = rightDeckW - 0.06 * S;
        for (let i = 0; i < ribCount; i++) {
            const rz = L.basinZ - ribSpanZ * 0.5 + (i / (ribCount - 1)) * ribSpanZ;
            const rib = makeMesh(`sink_drain_rib_${i}`, makeRoundedBox(ribLenX, 0.007 * S, 0.012 * S, 0.003 * S, 1, 2.5), matChrome);
            rib.position.set(-deckHalfW + rightDeckW * 0.5, L.counterH + 0.002 * S, rz);
            animGroup.add(rib);
        }
    }

    // 3. Recessed drop-in stainless steel basin + strainers + optional divider
    const basinMesh = markNamedPart(makeMesh(
        'sink_stainless_basin',
        makeRecessedPanel(L.basinW + 0.02 * S, L.basinH, L.basinD + 0.02 * S, L.basinRim, L.basinDepth, 0.008 * S, { upAxis: '+y' }),
        matSteel
    ));
    basinMesh.position.set(L.basinCenterX, L.counterH + 0.008 * S - L.basinH * 0.5, L.basinZ);
    animGroup.add(basinMesh);

    const basinFloorY = L.counterH + 0.008 * S - L.basinDepth;
    const strainerGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.044 * S, 0.006 * S], [0.032 * S, 0.006 * S],
        [0.028 * S, 0.002 * S], [0.014 * S, 0.002 * S], [0.014 * S, 0.010 * S], [0, 0.010 * S]
    ], 14);
    const drainCentersX = isDoubleBasin
        ? [L.basinCenterX + L.basinW * 0.22, L.basinCenterX - L.basinW * 0.24]
        : [L.basinCenterX];

    for (let i = 0; i < drainCentersX.length; i++) {
        const dx = drainCentersX[i];
        const strainer = makeMesh(`sink_strainer_${i}`, strainerGeo, matChrome);
        strainer.position.set(dx, basinFloorY + 0.001 * S, L.basinZ - 0.02 * S);
        const drainCore = makeMesh(`sink_drain_core_${i}`, makeRoundedBox(0.024 * S, 0.004 * S, 0.024 * S, 0.002 * S, 1, 2.4), matPlinth);
        drainCore.position.set(dx, basinFloorY + 0.004 * S, L.basinZ - 0.02 * S);
        animGroup.add(strainer, drainCore);
    }
    strainerGeo.dispose();

    if (isDoubleBasin) {
        const divider = makeMesh('sink_basin_divider', bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.basinDepth - 0.018 * S, L.basinD - L.basinRim * 1.4, 0.008 * S, 2, L.smoothVal)), matSteel);
        divider.position.set(L.basinCenterX - L.basinW * 0.02, basinFloorY + (L.basinDepth - 0.018 * S) * 0.5, L.basinZ);
        animGroup.add(divider);
    }

    // 4. Backsplash & mounted badge decal
    const backsplash = markNamedPart(makeMesh('sink_backsplash', bakeConvexEdgeHighlight(makeRoundedBox(deckHalfW * 2, L.backsplashH, L.backsplashD, 0.008 * S, 2, L.smoothVal)), matSteel));
    backsplash.position.set(0, L.counterH + L.backsplashH * 0.5 - 0.008 * S, -deckHalfD + L.backsplashD * 0.5);
    animGroup.add(backsplash);

    const badgeFrame = makeMesh('sink_badge_frame', makeRoundedBox(0.095 * S, 0.048 * S, 0.008 * S, 0.003 * S, 1, 2.5), matChrome);
    mountOnBounds(badgeFrame, backsplash, '+z', 0.002 * S, [L.cabW * 0.34, 0.004 * S, 0], animGroup);
    mountSurfaceDecal('sink_badge_decal', badgeFrame, matBadge, [0.086 * S, 0.040 * S], { face: '+z', surfaceOffset: 0.0045 });

    // 5. Articulated High-Arc Gooseneck Faucet + Lever + Soap Dispenser
    const faucetPivot = markNamedPart(mountPivotAtLocal('faucet_pivot', animGroup, [L.faucetX, L.counterH, L.faucetZ], {
        role: 'faucet_swivel', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-65, 65] }, defaultOpenRatio: openAmount
    }));
    const faucetOff = makeOffsetGroup(faucetPivot, 'faucet_swivel_offset', { rot: [0, openAmount * 0.32, 0] });

    const escGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.034 * S, 0.012 * S], [0.024 * S, 0.020 * S],
        [0.022 * S, 0.105 * S], [0.018 * S, 0.115 * S], [0, 0.115 * S]
    ], 14);
    const faucetBody = markNamedPart(makeMesh('faucet_body', escGeo, matChrome));
    faucetBody.position.set(0, -0.006 * S, 0);
    faucetOff.add(faucetBody);
    escGeo.dispose();

    const ledRingGeo = makeLatheProfile([
        [0, 0], [0.0235 * S, 0], [0.0235 * S, 0.010 * S], [0, 0.010 * S]
    ], 14);
    const faucetLedRing = makeMesh('faucet_temp_led_ring', ledRingGeo, matGlow, false);
    faucetLedRing.position.set(0, 0.088 * S, 0);
    faucetOff.add(faucetLedRing);
    ledRingGeo.dispose();

    const spoutPts = [
        [0, 0.105 * S, 0],
        [0, 0.25 * S, 0.005 * S],
        [0, 0.35 * S, 0.055 * S],
        [0, 0.37 * S, 0.145 * S],
        [0, 0.31 * S, 0.215 * S],
        [0, 0.235 * S, 0.228 * S]
    ];
    const spoutMesh = markNamedPart(makeMesh('faucet_gooseneck_spout', makeTaperedTube(spoutPts, [0.013 * S, 0.012 * S, 0.0115 * S, 0.0115 * S, 0.012 * S, 0.0135 * S], 20, 10), matChrome));
    faucetOff.add(spoutMesh);

    const nozzleGeo = makeLatheProfile([
        [0, -0.045 * S], [0.019 * S, -0.045 * S], [0.021 * S, -0.036 * S],
        [0.016 * S, -0.012 * S], [0.014 * S, 0.008 * S], [0, 0.008 * S]
    ], 12);
    const nozzleMesh = makeMesh('faucet_aerator_nozzle', nozzleGeo, matChrome);
    nozzleMesh.position.set(0, 0.235 * S, 0.228 * S);
    nozzleMesh.rotation.x = 0.08;
    faucetOff.add(nozzleMesh);
    nozzleGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('faucet_lever_pivot', faucetOff, [-0.022 * S, 0.058 * S, 0], {
        role: 'faucet_lever', kind: 'rigid_pivot', axes: ['x', 'z'],
        limitsDeg: { x: [-35, 35], z: [-28, 0] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'faucet_lever_offset', { rot: [openAmount * 0.28, 0, -openAmount * 0.25] });
    const leverHub = makeMesh('faucet_lever_hub', makeRoundedBox(0.026 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.5), matChrome);
    leverHub.position.set(-0.010 * S, 0, 0);
    const leverStem = makeMesh('faucet_lever_stem', makeRoundedBox(0.014 * S, 0.088 * S, 0.014 * S, 0.005 * S, 1, 2.5), matHandle);
    leverStem.position.set(-0.022 * S, 0.036 * S, 0.012 * S);
    leverStem.rotation.x = 0.24;
    leverOff.add(leverHub, leverStem);

    // Built-in soap pump dispenser beside faucet
    const soapX = L.faucetX + 0.145 * S;
    const soapBaseGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.020 * S, 0.012 * S], [0.012 * S, 0.018 * S],
        [0.012 * S, 0.068 * S], [0.016 * S, 0.072 * S], [0.016 * S, 0.082 * S], [0, 0.082 * S]
    ], 12);
    const soapBase = makeMesh('sink_soap_dispenser', soapBaseGeo, matChrome);
    soapBase.position.set(soapX, L.counterH - 0.004 * S, L.faucetZ);
    const soapSpout = makeMesh('sink_soap_spout', makeTaperedTube([
        [soapX, L.counterH + 0.070 * S, L.faucetZ],
        [soapX, L.counterH + 0.072 * S, L.faucetZ + 0.036 * S],
        [soapX, L.counterH + 0.056 * S, L.faucetZ + 0.068 * S]
    ], [0.007 * S, 0.006 * S, 0.005 * S], 10, 8), matChrome);
    animGroup.add(soapBase, soapSpout);
    soapBaseGeo.dispose();

    // 6. Openable Under-Sink Double Doors (swing outward toward +Z)
    const maxDoorRad = THREE.MathUtils.degToRad(98);
    const openRad = openAmount * maxDoorRad;

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.cabCenterY, L.cabD * 0.5], {
        role: 'cabinet_door_l', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, openRad, 0] });

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.doorHingeX, L.cabCenterY, L.cabD * 0.5], {
        role: 'cabinet_door_r', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, -openRad, 0] });

    for (const side of ['l', 'r']) {
        const isL = side === 'l';
        const host = isL ? doorLOff : doorROff;
        const dirX = isL ? -1 : 1;
        const panel = markNamedPart(makeMesh(
            `sink_door_panel_${side}`,
            makeRecessedPanel(L.doorW, L.doorH, L.doorT, 0.042 * S, 0.009 * S, 0.005 * S, { upAxis: '+z' }),
            matCabinet
        ));
        panel.position.set(dirX * (L.doorW * 0.5), 0, L.doorT * 0.5 + 0.003 * S);

        const pullX = dirX * (L.doorW - 0.042 * S);
        const pullY = L.doorH * 0.30;
        const pullBar = makeMesh(`sink_door_pull_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.15 * S, 0.016 * S, 0.005 * S, 1, 2.5)), matHandle);
        pullBar.position.set(pullX, pullY, L.doorT + 0.026 * S);
        const pullTopPost = makeMesh(`sink_door_pull_top_${side}`, makeRoundedBox(0.014 * S, 0.014 * S, 0.026 * S, 0.003 * S, 1, 2.4), matHandle);
        pullTopPost.position.set(pullX, pullY + 0.056 * S, L.doorT + 0.012 * S);
        const pullBotPost = makeMesh(`sink_door_pull_bot_${side}`, makeRoundedBox(0.014 * S, 0.014 * S, 0.026 * S, 0.003 * S, 1, 2.4), matHandle);
        pullBotPost.position.set(pullX, pullY - 0.056 * S, L.doorT + 0.012 * S);

        host.add(panel, pullBar, pullTopPost, pullBotPost);
    }

    // 7. Interior Under-Sink Plumbing (P-trap, supply lines, shutoff valves & detergent bottle)
    const cabBackInnerZ = -L.cabD * 0.5 + L.wallT;
    const cabFloorInnerY = L.plinthH + L.wallT;
    const pTrapTopY = basinFloorY - 0.012 * S;
    const pTrapLowY = cabFloorInnerY + 0.16 * S;
    const pTrapWallY = cabFloorInnerY + 0.27 * S;

    const pTrapPts = [
        [L.basinCenterX, pTrapTopY, L.basinZ - 0.02 * S],
        [L.basinCenterX, pTrapLowY + 0.06 * S, L.basinZ - 0.02 * S],
        [L.basinCenterX, pTrapLowY, L.basinZ - 0.06 * S],
        [L.basinCenterX, pTrapLowY + 0.06 * S, L.basinZ - 0.13 * S],
        [L.basinCenterX, pTrapWallY, L.basinZ - 0.16 * S],
        [L.basinCenterX, pTrapWallY, cabBackInnerZ - 0.01 * S]
    ];
    const pTrapMesh = markNamedPart(makeMesh('sink_interior_ptrap', makeTaperedTube(pTrapPts, 0.021 * S, 22, 10), matPipe));
    animGroup.add(pTrapMesh);

    if (isDoubleBasin) {
        makeStrutBetween(
            'sink_branch_drain',
            [drainCentersX[1], pTrapTopY - 0.04 * S, L.basinZ - 0.02 * S],
            [L.basinCenterX, pTrapTopY - 0.09 * S, L.basinZ - 0.02 * S],
            0.018 * S, matPipe, { parent: animGroup, embed: 0.018 * S }
        );
    }

    for (const sgn of [-1, 1]) {
        const vx = L.faucetX + sgn * 0.095 * S;
        const vy = cabFloorInnerY + 0.34 * S;
        const valve = makeMesh(`sink_shutoff_valve_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.026 * S, 0.042 * S, 0.006 * S, 1, 2.5), matBrass);
        valve.position.set(vx, vy, cabBackInnerZ + 0.018 * S);
        const hose = makeMesh(`sink_supply_hose_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube([
            [vx, vy, cabBackInnerZ + 0.026 * S],
            [vx * 0.85 + L.faucetX * 0.15, vy + 0.14 * S, cabBackInnerZ + 0.065 * S],
            [L.faucetX + sgn * 0.018 * S, L.counterH - 0.02 * S, L.faucetZ]
        ], 0.007 * S, 12, 8), matChrome);
        animGroup.add(valve, hose);
    }

    const detBottleX = -L.cabW * 0.26;
    const detBottleGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.048 * S, 0.02 * S], [0.045 * S, 0.16 * S],
        [0.022 * S, 0.195 * S], [0.020 * S, 0.225 * S], [0, 0.225 * S]
    ], 12);
    const detBottle = makeMesh('sink_under_detergent_bottle', detBottleGeo, matBottle);
    detBottle.position.set(detBottleX, cabFloorInnerY - 0.004 * S, 0.04 * S);
    detBottle.rotation.y = (rand() - 0.5) * 0.4;
    animGroup.add(detBottle);
    detBottleGeo.dispose();

    // 8. Optional Countertop Dish Drying Rack, Plates, Mug & Sponge (structure knob)
    if (hasDishRack) {
        const rackW = Math.max(0.24 * S, rightDeckW - 0.04 * S);
        const rackD = 0.34 * S;
        const rackX = -deckHalfW + rightDeckW * 0.5;
        const rackZ = L.basinZ;
        const rackGroup = makeGroup('sink_dish_rack_group');
        rackGroup.position.set(rackX, L.counterH, rackZ);
        animGroup.add(rackGroup);

        const dripTray = markNamedPart(makeMesh('sink_rack_tray', makeRecessedPanel(rackW, 0.018 * S, rackD, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' }), matPlinth));
        dripTray.position.set(0, 0.008 * S, 0);
        rackGroup.add(dripTray);

        const rTopY = 0.088 * S;
        const rHalfW = rackW * 0.46;
        const rHalfD = rackD * 0.46;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(`rack_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [sx * rHalfW, 0.010 * S, sz * rHalfD], [sx * rHalfW, rTopY, sz * rHalfD], 0.0055 * S, matChrome, { parent: rackGroup });
            }
            makeStrutBetween(`rack_rail_z_${sx > 0 ? 'l' : 'r'}`, [sx * rHalfW, rTopY, -rHalfD], [sx * rHalfW, rTopY, rHalfD], 0.0055 * S, matChrome, { parent: rackGroup });
        }
        for (const sz of [-1, 1]) {
            makeStrutBetween(`rack_rail_x_${sz > 0 ? 'f' : 'b'}`, [-rHalfW, rTopY, sz * rHalfD], [rHalfW, rTopY, sz * rHalfD], 0.0055 * S, matChrome, { parent: rackGroup });
        }

        const plateGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.095 * S, 0.016 * S], [0.090 * S, 0.020 * S],
            [0.064 * S, 0.006 * S], [0, 0.006 * S]
        ], 16);
        for (let p = 0; p < 3; p++) {
            const pz = -rackD * 0.24 + p * 0.065 * S;
            const plate = makeMesh(`sink_rack_plate_${p}`, plateGeo, matCeramic);
            plate.position.set(0, 0.102 * S, pz);
            plate.rotation.set(Math.PI * 0.5 - 0.14, 0, (rand() - 0.5) * 0.06);
            rackGroup.add(plate);
        }
        plateGeo.dispose();

        const mugGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.039 * S, 0.088 * S], [0.033 * S, 0.088 * S],
            [0.030 * S, 0.010 * S], [0, 0.010 * S]
        ], 12);
        const mug = makeMesh('sink_rack_mug', mugGeo, matCeramic);
        mug.position.set(0.02 * S, 0.014 * S, rackD * 0.27);
        const mugHandle = makeMesh('sink_rack_mug_handle', makeTaperedTube([
            [0.052 * S, 0.078 * S, rackD * 0.27],
            [0.074 * S, 0.064 * S, rackD * 0.27],
            [0.072 * S, 0.036 * S, rackD * 0.27],
            [0.052 * S, 0.028 * S, rackD * 0.27]
        ], 0.0055 * S, 8, 6), matCeramic);
        rackGroup.add(mug, mugHandle);
        mugGeo.dispose();

        const sponge = makeMesh('sink_counter_sponge', makeRoundedBox(0.085 * S, 0.024 * S, 0.052 * S, 0.006 * S, 1, 2.3), matSponge);
        sponge.position.set(L.faucetX - 0.15 * S, L.counterH + 0.010 * S, L.faucetZ + 0.012 * S);
        sponge.rotation.y = 0.22;
        animGroup.add(sponge);
    }

    // 9. Rear Service Panel & Plumbing Stubs (-Z back-3/4 detail)
    const rearPanel = markNamedPart(makeMesh(
        'sink_rear_service_panel',
        makeRecessedPanel(L.cabW * 0.72, L.cabH * 0.68, 0.026 * S, 0.024 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }),
        matPlinth
    ));
    rearPanel.position.set(0, L.cabCenterY, -L.cabD * 0.5 - 0.006 * S);
    animGroup.add(rearPanel);

    const rearDrainGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.010 * S], [0.024 * S, 0.012 * S], [0.024 * S, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const rearDrainStub = makeMesh('sink_rear_drain_stub', rearDrainGeo, matPipe);
    rearDrainStub.rotation.x = -Math.PI * 0.5;
    rearDrainStub.position.set(L.basinCenterX, pTrapWallY, -L.cabD * 0.5 - 0.010 * S);
    animGroup.add(rearDrainStub);
    rearDrainGeo.dispose();

    const rearValveGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.008 * S], [0.012 * S, 0.010 * S], [0.012 * S, 0.034 * S], [0, 0.034 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const stub = makeMesh(`sink_rear_supply_stub_${sgn > 0 ? 'l' : 'r'}`, rearValveGeo, matBrass);
        stub.rotation.x = -Math.PI * 0.5;
        stub.position.set(L.faucetX + sgn * 0.095 * S, cabFloorInnerY + 0.34 * S, -L.cabD * 0.5 - 0.010 * S);
        animGroup.add(stub);
    }
    rearValveGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.counterH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [-L.cabW * 0.18, cabFloorInnerY + 0.004 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.basinCenterX, basinFloorY + 0.012 * S, L.basinZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('pipe_port', animGroup, [L.basinCenterX, pTrapWallY, -L.cabD * 0.5 - 0.048 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([cabinetBody, plinth, rearLedge, frontLip], { name: 'col_sink_cabinet', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([backsplash, faucetBody, spoutMesh], { name: 'col_sink_faucet_zone', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}