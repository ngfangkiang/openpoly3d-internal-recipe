// Asset: shoulder_plasma_cannon | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky sci-fi shoulder-fired heavy plasma cannon with articulated recoil slide, spinning containment core, and optional side targeter scope.

export const meta = {
    id: 'shoulder_plasma_cannon',
    name: 'Shoulder Plasma Cannon',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'shoulder_fired', 'energy_core', 'recoil_slide'],
    sceneTags: ['weapon', 'cannon', 'plasma', 'shoulder', 'scifi', 'heavy', 'trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.72, step: 0.06 },
        housingWidth: { type: 'number', group: 'proportion', default: 0.22, min: 0.17, max: 0.28, step: 0.03 },
        hasTargeterScope: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Plasma Cannon', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.56, housingWidth: 0.22, hasTargeterScope: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Carbine Plasma Tube', values: { rarity: 'rare', accentColor: '', barrelLength: 0.42, housingWidth: 0.17, hasTargeterScope: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Overdrive Cannon', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.72, housingWidth: 0.28, hasTargeterScope: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Ionizer', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.60, housingWidth: 0.22, hasTargeterScope: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Breacher Heavy Bore', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.48, housingWidth: 0.26, hasTargeterScope: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['scifi_trooper_hero', 'plasma_bolt_projectile', 'tactical_power_pack', 'orbital_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.42, 0.72, 0.56);
    const housingWidth = clamp(options.housingWidth, 0.17, 0.28, 0.22);
    const hasTargeterScope = options.hasTargeterScope !== undefined ? Boolean(options.hasTargeterScope) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, housingWidth, hasTargeterScope, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        rarity,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { armor: '#4B637E', frame: '#2E343D', metal: '#B8C4D0', trim: '#D4A24C', rubber: '#262A30', glow: '#00E5FF' },
        epic: { armor: '#4E446E', frame: '#282C36', metal: '#C0CAD6', trim: '#E09F3E', rubber: '#23262C', glow: '#FF3B6B' },
        legendary: { armor: '#E6ECF2', frame: '#323944', metal: '#B8C4D0', trim: '#D4A24C', rubber: '#252930', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boreY: 0.165 * S,
        housingW: housingWidth * S,
        housingH: 0.195 * S,
        receiverFrontZ: 0.26 * S,
        receiverRearZ: -0.18 * S,
        stockRearZ: -0.38 * S,
        barrelLen: barrelLength * S,
        rBarrel: 0.044 * S,
        rCoil: 0.068 * S,
        rCore: 0.042 * S,
        rCell: 0.056 * S,
        rLens: 0.036 * S,
        rRivet: 0.009 * S,
        recoilStroke: 0.072 * S,
        foregripZ: 0.21 * S
    });

    const matArmor = makeMat('mat_cannon_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.36,
        metalness: 0.24,
        hdrMetalness: 0.44,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_cannon_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.36,
        metalness: 0.52,
        hdrMetalness: 0.84
    });
    const matMetal = makeMat('mat_cannon_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_cannon_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_cannon_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_cannon_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.16,
        transparent: true,
        opacity: 0.40,
        depthWrite: false
    });
    const matPlasma = makeMat('mat_cannon_plasma', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const hudMat = makeCanvasDecal('mat_cannon_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1824';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 52px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('PLASMA 98%', 28, 76, w - 56);
        for (let i = 0; i < 8; i++) {
            ctx2d.fillStyle = i < 6 ? glowHex : '#284056';
            ctx2d.fillRect(28 + i * 56, 106, 42, 46);
        }
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('TEMP: NOMINAL · LOCK', 28, 204, w - 56);
    }, {
        width: 512,
        height: 256,
        transparent: false,
        roughness: 0.18,
        metalness: 0.12,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.95 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    const stencilMat = makeCanvasDecal('mat_cannon_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(8, 12, w - 16, h - 24);
        ctx2d.fillStyle = pal.trim;
        for (let i = 0; i < 5; i++) {
            ctx2d.fillRect(22 + i * 44, 24, 22, 20);
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-IX', w * 0.5, 118, w - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('CAUTION · ION', w * 0.5, 162, w - 36);
    }, {
        width: 256,
        height: 192,
        roughness: 0.36,
        metalness: 0.20
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cannon_armor) matByName.mat_cannon_armor.color.set(p.armor);
        if (matByName.mat_cannon_frame) matByName.mat_cannon_frame.color.set(p.frame);
        if (matByName.mat_cannon_metal) matByName.mat_cannon_metal.color.set(p.metal);
        if (matByName.mat_cannon_trim) matByName.mat_cannon_trim.color.set(p.trim);
        if (matByName.mat_cannon_plasma) {
            matByName.mat_cannon_plasma.color.set(g);
            setDayEmissive(matByName.mat_cannon_plasma, g, 0.45);
            setNightEmissive(matByName.mat_cannon_plasma, g, 1.55);
        }
        if (matByName.mat_cannon_hud) {
            setDayEmissive(matByName.mat_cannon_hud, g, 0.28);
            setNightEmissive(matByName.mat_cannon_hud, g, 0.95);
        }
    });

    // 1. Sculpted Pistol Grip at [0, 0, 0] + Trigger Guard + Foregrip
    const gripGroup = markNamedPart(makeGroup('cannon_grip_assembly'));
    const gripGeo = makeRoundedBox(0.056 * S, 0.145 * S, 0.072 * S, 0.016 * S, 2, 2.55);
    const gripMesh = makeMesh('cannon_pistol_grip', gripGeo, matRubber);
    gripMesh.position.set(0, 0.008 * S, -0.008 * S);
    gripMesh.rotation.x = -0.22;
    gripGroup.add(gripMesh);
    gripGeo.dispose();

    const gripCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.032 * S, 0.084 * S, 0.010 * S, 2, 2.45));
    const gripCap = makeMesh('cannon_grip_pommel', gripCapGeo, matFrame);
    gripCap.position.set(0, -0.062 * S, -0.024 * S);
    gripGroup.add(gripCap);
    gripCapGeo.dispose();

    const guardGeo = makeBeveledExtrude([
        [0.015 * S, 0.085 * S], [0.095 * S, 0.085 * S], [0.095 * S, 0.005 * S],
        [0.025 * S, -0.018 * S], [0.015 * S, -0.002 * S], [0.078 * S, 0.016 * S],
        [0.078 * S, 0.068 * S], [0.015 * S, 0.068 * S]
    ], 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 });
    const triggerGuard = makeMesh('cannon_trigger_guard', guardGeo, matFrame);
    gripGroup.add(triggerGuard);
    guardGeo.dispose();

    const trigGeo = makeRoundedBox(0.014 * S, 0.040 * S, 0.016 * S, 0.004 * S, 2, 2.3);
    const trigger = makeMesh('cannon_trigger', trigGeo, matTrim);
    trigger.position.set(0, 0.044 * S, 0.046 * S);
    trigger.rotation.x = 0.34;
    gripGroup.add(trigger);
    trigGeo.dispose();

    const foregripGeo = makeRoundedBox(0.052 * S, 0.125 * S, 0.062 * S, 0.014 * S, 2, 2.5);
    const foregrip = makeMesh('cannon_foregrip', foregripGeo, matRubber);
    foregrip.position.set(0, 0.015 * S, L.foregripZ);
    foregrip.rotation.x = 0.18;
    gripGroup.add(foregrip);
    foregripGeo.dispose();

    const foreCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.036 * S, 0.086 * S, 0.009 * S, 2, 2.4));
    const foreCollar = makeMesh('cannon_foregrip_collar', foreCollarGeo, matFrame);
    foreCollar.position.set(0, 0.068 * S, L.foregripZ - 0.008 * S);
    gripGroup.add(foreCollar);
    foreCollarGeo.dispose();
    animGroup.add(gripGroup);

    // 2. Rear Shoulder Cradle, Stock & Capacitor Power Cell (z < 0)
    const stockGroup = markNamedPart(makeGroup('cannon_shoulder_stock'));
    const stockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW * 0.88, L.housingH * 0.86, 0.24 * S, 0.026 * S, 2, 2.55));
    const stockBody = makeMesh('cannon_stock_housing', stockBodyGeo, matArmor);
    stockBody.position.set(0, L.boreY + 0.004 * S, -0.25 * S);
    stockGroup.add(stockBody);
    stockBodyGeo.dispose();

    const padGeo = makeBeveledExtrude([
        [-0.36 * S, L.boreY - L.housingH * 0.40],
        [-0.14 * S, L.boreY - L.housingH * 0.40],
        [-0.14 * S, L.boreY - L.housingH * 0.62],
        [-0.25 * S, L.boreY - L.housingH * 0.54],
        [-0.36 * S, L.boreY - L.housingH * 0.68]
    ], L.housingW * 0.76, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 });
    const shoulderPad = makeMesh('cannon_shoulder_pad', padGeo, matRubber);
    stockGroup.add(shoulderPad);
    padGeo.dispose();

    const rearExhaustGeo = makeRecessedPanel(L.housingW * 0.66, L.housingH * 0.58, 0.056 * S, 0.018 * S, 0.024 * S, 0.006 * S, { upAxis: '-z' });
    const rearExhaust = makeMesh('cannon_rear_exhaust', rearExhaustGeo, matFrame);
    rearExhaust.position.set(0, L.boreY + 0.004 * S, L.stockRearZ + 0.015 * S);
    stockGroup.add(rearExhaust);
    rearExhaustGeo.dispose();

    const cellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.095 * S], [L.rCell * 0.78, -0.095 * S], [L.rCell, -0.072 * S],
        [L.rCell, 0.072 * S], [L.rCell * 0.78, 0.095 * S], [0, 0.095 * S]
    ], 16));
    const rearCell = makeMesh('cannon_power_cell', cellGeo, matTrim);
    rearCell.position.set(0, L.boreY + L.housingH * 0.44, -0.26 * S);
    rearCell.rotation.z = Math.PI * 0.5;
    stockGroup.add(rearCell);
    cellGeo.dispose();

    const cellBandGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rCell * 1.08, -0.016 * S], [L.rCell * 1.08, 0.016 * S], [0, 0.016 * S]
    ], 16);
    for (const sx of [-1, 1]) {
        const band = makeMesh(`cannon_cell_band_${sx > 0 ? 'l' : 'r'}`, cellBandGeo, matFrame);
        band.position.set(sx * 0.052 * S, L.boreY + L.housingH * 0.44, -0.26 * S);
        band.rotation.z = Math.PI * 0.5;
        stockGroup.add(band);
    }
    cellBandGeo.dispose();
    animGroup.add(stockGroup);

    // 3. Main Receiver Chassis, Side Vent Bays & Open Plasma Reactor Cage
    const receiverGroup = markNamedPart(makeGroup('cannon_receiver_assembly'));
    const lowerSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW * 0.84, 0.095 * S, 0.44 * S, 0.018 * S, 2, 2.5));
    const lowerSpine = makeMesh('cannon_lower_chassis', lowerSpineGeo, matFrame);
    lowerSpine.position.set(0, L.boreY - 0.068 * S, 0.05 * S);
    receiverGroup.add(lowerSpine);
    lowerSpineGeo.dispose();

    const upperDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW * 1.04, 0.076 * S, 0.42 * S, 0.020 * S, 2, 2.6));
    const upperDeck = makeMesh('cannon_upper_shroud', upperDeckGeo, matArmor);
    upperDeck.position.set(0, L.boreY + 0.076 * S, 0.04 * S);
    receiverGroup.add(upperDeck);
    upperDeckGeo.dispose();

    const frontBulkheadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW * 0.98, L.housingH * 0.94, 0.11 * S, 0.022 * S, 2, 2.55));
    const frontBulkhead = makeMesh('cannon_front_bulkhead', frontBulkheadGeo, matArmor);
    frontBulkhead.position.set(0, L.boreY + 0.002 * S, L.receiverFrontZ - 0.045 * S);
    receiverGroup.add(frontBulkhead);
    frontBulkheadGeo.dispose();

    const sideBayLGeo = makeRecessedPanel(0.036 * S, 0.096 * S, 0.135 * S, 0.014 * S, 0.018 * S, 0.005 * S, { upAxis: '+x' });
    const sideBayL = makeMesh('cannon_vent_bay_l', sideBayLGeo, matFrame);
    sideBayL.position.set(L.housingW * 0.46, L.boreY + 0.006 * S, -0.095 * S);
    receiverGroup.add(sideBayL);
    sideBayLGeo.dispose();

    const sideBayRGeo = makeRecessedPanel(0.036 * S, 0.096 * S, 0.135 * S, 0.014 * S, 0.018 * S, 0.005 * S, { upAxis: '-x' });
    const sideBayR = makeMesh('cannon_vent_bay_r', sideBayRGeo, matFrame);
    sideBayR.position.set(-L.housingW * 0.46, L.boreY + 0.006 * S, -0.095 * S);
    receiverGroup.add(sideBayR);
    sideBayRGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.082 * S, -0.056 * S], [0.082 * S, -0.056 * S], [0.092 * S, -0.032 * S],
        [0.092 * S, 0.036 * S], [0.072 * S, 0.058 * S], [-0.072 * S, 0.058 * S],
        [-0.092 * S, 0.036 * S], [-0.092 * S, -0.032 * S]
    ], 0.022 * S, 0.005 * S, {
        axis: 'x',
        cornerRadius: 0.008 * S,
        bevelSegments: 2,
        holes: [[[-0.054 * S, -0.028 * S], [0.054 * S, -0.028 * S], [0.054 * S, 0.028 * S], [-0.054 * S, 0.028 * S]]]
    }));
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`cannon_reactor_cage_${sx > 0 ? 'l' : 'r'}`, ribGeo, matMetal);
        rib.position.set(sx * (L.housingW * 0.47), L.boreY + 0.006 * S, 0.085 * S);
        receiverGroup.add(rib);
    }
    ribGeo.dispose();

    const tubeGlassGeo = makeLatheProfile([
        [L.rCore * 1.18, -0.086 * S], [L.rCore * 1.32, -0.070 * S],
        [L.rCore * 1.32, 0.070 * S], [L.rCore * 1.18, 0.086 * S]
    ], 16);
    const chamberGlass = makeMesh('cannon_chamber_glass', tubeGlassGeo, matGlass, false);
    chamberGlass.position.set(0, L.boreY + 0.006 * S, 0.085 * S);
    chamberGlass.rotation.x = Math.PI * 0.5;
    receiverGroup.add(chamberGlass);
    tubeGlassGeo.dispose();

    const hudBezelGeo = makeRecessedPanel(L.housingW * 0.62, 0.028 * S, 0.14 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' });
    const hudBezel = makeMesh('cannon_hud_bezel', hudBezelGeo, matFrame);
    hudBezel.position.set(0, L.boreY + 0.118 * S, -0.05 * S);
    receiverGroup.add(hudBezel);
    hudBezelGeo.dispose();

    mountSurfaceDecal('cannon_hud_screen', hudBezel, hudMat, [L.housingW * 0.48, 0.105 * S], {
        face: '+y',
        surfaceOffset: 0.0045 * S,
        insideRecess: true,
        recessDepth: 0.008 * S,
        parent: receiverGroup
    });

    mountSurfaceDecal('cannon_side_stencil', stockBody, stencilMat, [0.125 * S, 0.088 * S], {
        face: '+x',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: receiverGroup
    });

    // Asymmetric Right-Side (-X) Coolant Canister + Braided Plasma Conduit
    const canisterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.072 * S], [0.026 * S, -0.072 * S], [0.032 * S, -0.056 * S],
        [0.032 * S, 0.056 * S], [0.026 * S, 0.072 * S], [0, 0.072 * S]
    ], 14));
    const coolantCan = makeMesh('cannon_coolant_canister', canisterGeo, matTrim);
    coolantCan.position.set(-L.housingW * 0.56, L.boreY - 0.015 * S, 0.06 * S);
    coolantCan.rotation.x = Math.PI * 0.5;
    receiverGroup.add(coolantCan);
    canisterGeo.dispose();

    const hoseGeo = makeTaperedTube([
        [-L.housingW * 0.55, L.boreY - 0.015 * S, -0.01 * S],
        [-L.housingW * 0.62, L.boreY - 0.045 * S, -0.10 * S],
        [-L.housingW * 0.52, L.boreY - 0.025 * S, -0.19 * S],
        [-L.housingW * 0.40, L.boreY + 0.005 * S, -0.22 * S]
    ], [0.011 * S, 0.012 * S, 0.012 * S, 0.011 * S], 14, 8);
    const coolantHose = makeMesh('cannon_coolant_hose', hoseGeo, matRubber);
    receiverGroup.add(coolantHose);
    hoseGeo.dispose();

    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.024 * S, 0.24 * S, 0.005 * S, 2, 2.4));
    const topRail = makeMesh('cannon_top_rail', topRailGeo, matFrame);
    topRail.position.set(0, L.boreY + 0.122 * S, 0.145 * S);
    receiverGroup.add(topRail);
    topRailGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const zPos of [-0.14 * S, 0.01 * S, 0.16 * S, 0.24 * S]) {
            const riv = makeMesh(`cannon_rivet_${sx > 0 ? 'l' : 'r'}_${Math.round(zPos * 100)}`, rivetGeo, matMetal);
            riv.position.set(sx * (L.housingW * 0.51), L.boreY + 0.076 * S, zPos);
            receiverGroup.add(riv);
        }
    }
    rivetGeo.dispose();
    animGroup.add(receiverGroup);

    // 4. Spinning Energy Core (`core_pivot`, role: 'energy_core')
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.boreY + 0.006 * S, 0.085 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        idleMotion: { spinRpm: 22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const coreCrystal = makeMesh('cannon_plasma_core', coreCrystalGeo, matPlasma, false);
    coreCrystal.scale.set(0.88, 0.88, 1.55);
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const coreRingGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rCore * 1.05, -0.012 * S], [L.rCore * 1.05, 0.012 * S], [0, 0.012 * S]
    ], 12);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`cannon_core_cap_${sz > 0 ? 'f' : 'b'}`, coreRingGeo, matTrim);
        cap.position.set(0, 0, sz * 0.068 * S);
        cap.rotation.x = Math.PI * 0.5;
        corePivot.add(cap);
    }
    coreRingGeo.dispose();

    // 5. Optional Asymmetric Side Targeter Scope Pod (Structure Knob)
    if (hasTargeterScope) {
        const scopeGroup = markNamedPart(makeGroup('cannon_targeter_scope'));
        const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.022 * S], [0.095 * S, 0.018 * S], [0.095 * S, 0.056 * S],
            [0.058 * S, 0.056 * S], [0, 0.018 * S]
        ], 0.072 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }));
        const bracket = makeMesh('scope_cantilever_bracket', bracketGeo, matFrame);
        bracket.position.set(L.housingW * 0.44, L.boreY + 0.062 * S, 0.14 * S);
        scopeGroup.add(bracket);
        bracketGeo.dispose();

        const scopeX = L.housingW * 0.44 + 0.088 * S;
        const scopeY = L.boreY + 0.118 * S;
        const scopeHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.086 * S, 0.185 * S, 0.018 * S, 2, 2.55));
        const scopeHousing = makeMesh('scope_housing', scopeHousingGeo, matArmor);
        scopeHousing.position.set(scopeX, scopeY, 0.14 * S);
        scopeGroup.add(scopeHousing);
        scopeHousingGeo.dispose();

        const bezelGeo = makeLatheProfile([
            [0, 0], [L.rLens * 1.18, 0], [L.rLens * 1.18, 0.032 * S],
            [L.rLens * 0.88, 0.032 * S], [L.rLens * 0.88, 0.014 * S], [0, 0.014 * S]
        ], 16);
        const lensBezel = makeMesh('scope_lens_bezel', bezelGeo, matTrim);
        lensBezel.position.set(scopeX, scopeY, 0.225 * S);
        lensBezel.rotation.x = Math.PI * 0.5;
        scopeGroup.add(lensBezel);
        bezelGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, 0], [L.rLens * 0.85, 0], [L.rLens * 0.85, 0.010 * S], [0, 0.014 * S]
        ], 16);
        const lensGlass = makeMesh('scope_optic_lens', lensGeo, matPlasma, false);
        lensGlass.position.set(scopeX, scopeY, 0.236 * S);
        lensGlass.rotation.x = Math.PI * 0.5;
        scopeGroup.add(lensGlass);
        lensGeo.dispose();

        const emitterGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.068 * S, 0.008 * S, 2, 2.4);
        const rangefinder = makeMesh('scope_laser_rangefinder', emitterGeo, matFrame);
        rangefinder.position.set(scopeX + 0.044 * S, scopeY - 0.014 * S, 0.165 * S);
        scopeGroup.add(rangefinder);
        emitterGeo.dispose();
        animGroup.add(scopeGroup);
    }

    // 6. Articulated Recoil Slide & Electromagnetic Accelerator Barrel (`recoil_slide_pivot`, -Z stroke)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.boreY, L.receiverFrontZ], {
        role: 'recoil_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] },
        defaultOpenRatio: 0
    }));

    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.06 * S], [L.rBarrel * 1.12, -0.06 * S], [L.rBarrel * 1.12, 0.06 * S],
        [L.rBarrel, 0.08 * S], [L.rBarrel, L.barrelLen - 0.075 * S],
        [L.rBarrel * 1.24, L.barrelLen - 0.055 * S], [L.rBarrel * 1.24, L.barrelLen],
        [L.rBarrel * 0.62, L.barrelLen], [L.rBarrel * 0.62, L.barrelLen - 0.032 * S], [0, L.barrelLen - 0.032 * S]
    ], 18));
    const barrelMesh = makeMesh('cannon_plasma_barrel', barrelGeo, matMetal);
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    const coilGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rCoil, -0.022 * S], [L.rCoil * 1.06, -0.010 * S],
        [L.rCoil * 1.06, 0.010 * S], [L.rCoil, 0.022 * S], [0, 0.022 * S]
    ], 16));
    const glowRingGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rCoil * 0.94, -0.008 * S], [L.rCoil * 0.94, 0.008 * S], [0, 0.008 * S]
    ], 16);

    const coilCount = 3;
    for (let i = 0; i < coilCount; i++) {
        const zCoil = (0.10 + (i / (coilCount - 1)) * (L.barrelLen / S - 0.24)) * S;
        const coil = makeMesh(`cannon_accel_coil_${i + 1}`, coilGeo, matFrame);
        coil.position.set(0, 0, zCoil);
        coil.rotation.x = Math.PI * 0.5;
        recoilPivot.add(coil);

        const glowRing = makeMesh(`cannon_coil_glow_${i + 1}`, glowRingGeo, matPlasma, false);
        glowRing.position.set(0, 0, zCoil + 0.026 * S);
        glowRing.rotation.x = Math.PI * 0.5;
        recoilPivot.add(glowRing);
    }
    coilGeo.dispose();
    glowRingGeo.dispose();

    const shroudLen = L.barrelLen * 0.74;
    const railShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW * 0.56, 0.034 * S, shroudLen, 0.010 * S, 2, 2.5));
    for (const sy of [-1, 1]) {
        const shroud = makeMesh(`cannon_barrel_shroud_${sy > 0 ? 'top' : 'bot'}`, railShroudGeo, matArmor);
        shroud.position.set(0, sy * (L.rCoil + 0.016 * S), shroudLen * 0.5 + 0.01 * S);
        recoilPivot.add(shroud);
    }
    railShroudGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.055 * S, -0.024 * S], [0.055 * S, -0.024 * S], [0.068 * S, 0.008 * S],
        [0.044 * S, 0.028 * S], [-0.044 * S, 0.028 * S], [-0.068 * S, 0.008 * S]
    ], 0.024 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }));
    for (const sx of [-1, 1]) {
        const prong = makeMesh(`cannon_muzzle_prong_${sx > 0 ? 'l' : 'r'}`, prongGeo, matTrim);
        prong.position.set(sx * (L.rBarrel * 1.18 + 0.014 * S), 0, L.barrelLen - 0.068 * S);
        recoilPivot.add(prong);
    }
    prongGeo.dispose();

    // 7. Standard Hardware Sockets & Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, 0.015 * S, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('optic_rail', animGroup, [0, L.boreY + 0.136 * S, 0.145 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('muzzle_fx', recoilPivot, [0, 0, L.barrelLen + 0.015 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([gripGroup, stockGroup, receiverGroup], { name: 'col_cannon_body', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(recoilPivot, { name: 'col_cannon_barrel', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}