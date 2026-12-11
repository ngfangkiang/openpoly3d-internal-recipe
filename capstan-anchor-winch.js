// Asset: capstan_anchor_winch | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Waisted capstan drum + whelps, ratchet pawl base, removable handspike bars, anchor chain lead & side brake handwheel.

export const meta = {
    id: 'capstan_anchor_winch',
    name: 'Capstan Anchor Winch',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'anchor_winch', 'pipe_ports'],
    sceneTags: ['capstan', 'anchor', 'winch', 'maritime', 'port', 'machinery', 'nautical', 'deck'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harbor_iron', options: ['harbor_iron', 'naval_brass', 'coast_guard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barCount: { type: 'number', group: 'proportion', default: 4, min: 0, max: 6, step: 2 },
        hasAnchorChain: { type: 'boolean', group: 'structure', default: true },
        hasBrakeWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Harbor 4-Bar Winch',
            values: { colorway: 'harbor_iron', accentColor: '', barCount: 4, hasAnchorChain: true, hasBrakeWheel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stowed Deck Capstan',
            values: { colorway: 'naval_brass', accentColor: '', barCount: 0, hasAnchorChain: false, hasBrakeWheel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 6-Bar Coast Guard',
            values: { colorway: 'coast_guard', accentColor: '', barCount: 6, hasAnchorChain: true, hasBrakeWheel: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Watch Harbor Winch',
            values: { colorway: 'harbor_iron', accentColor: '#FF9E2C', barCount: 4, hasAnchorChain: true, hasBrakeWheel: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Naval Brass Brake Unit',
            values: { colorway: 'naval_brass', accentColor: '#00E5FF', barCount: 2, hasAnchorChain: false, hasBrakeWheel: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['harbor_mooring_bollard', 'dockside_cargo_crane', 'ship_anchor_chain_locker', 'port_navigation_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbor_iron', 'naval_brass', 'coast_guard'], 'harbor_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rawBars = clampInt(options.barCount, 0, 6, 4);
    const barCount = Math.round(rawBars / 2) * 2;
    const hasAnchorChain = options.hasAnchorChain !== undefined ? Boolean(options.hasAnchorChain) : true;
    const hasBrakeWheel = options.hasBrakeWheel !== undefined ? Boolean(options.hasBrakeWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barCount, hasAnchorChain, hasBrakeWheel, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        harbor_iron: { iron: '#3A434E', drum: '#B8C4D0', brass: '#D4A24C', deck: '#2A3038', wood: '#9C6B3F', chain: '#4E5661', glow: '#FF9E2C' },
        naval_brass: { iron: '#2B3E52', drum: '#C8A45D', brass: '#E2BA64', deck: '#242A32', wood: '#875631', chain: '#565E68', glow: '#00E5FF' },
        coast_guard: { iron: '#C24136', drum: '#D4DCE4', brass: '#D9A74E', deck: '#2B3038', wood: '#A47144', chain: '#474F59', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.harbor_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        deckW: 1.52 * S,
        deckH: 0.14 * S,
        deckD: 1.44 * S,
        pawlH: 0.15 * S,
        rPawlOuter: 0.46 * S,
        rPawlInner: 0.37 * S,
        rotorY: 0.275 * S,
        barrelH: 0.66 * S,
        rBarrelBot: 0.34 * S,
        rBarrelWaist: 0.225 * S,
        rBarrelTop: 0.33 * S,
        headH: 0.22 * S,
        rHead: 0.38 * S,
        crownH: 0.065 * S,
        rCrownFlat: 0.24 * S,
        barLen: 0.52 * S,
        barThick: 0.056 * S,
        brakeX: -0.58 * S,
        brakeZ: -0.10 * S,
        brakeH: 0.62 * S,
        rBrakeWheel: 0.21 * S,
        manifoldZ: -0.52 * S,
        manifoldW: 0.66 * S,
        manifoldH: 0.36 * S,
        manifoldD: 0.24 * S,
        stopperZ: 0.53 * S,
        hawseZ: 0.63 * S,
        cleatX: 0.58 * S,
        cleatZ: 0.06 * S,
        beaconX: 0.54 * S,
        beaconZ: -0.48 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matDeck = makeMat('mat_winch_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matIron = makeMat('mat_winch_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matDrum = makeMat('mat_winch_drum', 'metal_hardware', {
        color: pal.drum, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBrassStatic = makeMat('mat_winch_brass_static', 'secondary_trim', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrassRotor = makeMat('mat_winch_brass_rotor', 'secondary_trim', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matBrassWheel = makeMat('mat_winch_brass_wheel', 'secondary_trim', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matIronWheel = makeMat('mat_winch_iron_wheel', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matWood = makeMat('mat_winch_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_y'
    });
    const matChainRotor = makeMat('mat_winch_chain_rotor', 'metal_hardware', {
        color: pal.chain, roughness: 0.56, metalness: 0.42, hdrMetalness: 0.72, microKind: 'knurled_grip', aoAxis: 'radial_y'
    });
    const matChainStatic = makeMat('mat_winch_chain_static', 'metal_hardware', {
        color: pal.chain, roughness: 0.56, metalness: 0.42, hdrMetalness: 0.72, microKind: 'knurled_grip'
    });
    const matGlow = makeMat('mat_winch_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbor_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_winch_iron) matByName.mat_winch_iron.color.set(p.iron);
        if (matByName.mat_winch_iron_wheel) matByName.mat_winch_iron_wheel.color.set(p.iron);
        if (matByName.mat_winch_drum) matByName.mat_winch_drum.color.set(p.drum);
        if (matByName.mat_winch_brass_static) matByName.mat_winch_brass_static.color.set(p.brass);
        if (matByName.mat_winch_brass_rotor) matByName.mat_winch_brass_rotor.color.set(p.brass);
        if (matByName.mat_winch_brass_wheel) matByName.mat_winch_brass_wheel.color.set(p.brass);
        if (matByName.mat_winch_wood) matByName.mat_winch_wood.color.set(p.wood);
        if (matByName.mat_winch_beacon) {
            matByName.mat_winch_beacon.color.set(g);
            setDayEmissive(matByName.mat_winch_beacon, g, 0.28);
            setNightEmissive(matByName.mat_winch_beacon, g, 1.55);
        }
    });

    // 1. Deck Foundation Slab, Tie-Down Lugs & Anchor Bolts
    const deckBase = markNamedPart(makeMesh(
        'winch_deck_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.032 * S, 2, L.smooth)),
        matDeck
    ));
    deckBase.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(deckBase);

    const subPlate = makeMesh(
        'winch_deck_subplate',
        makeRoundedBox(L.deckW - 0.14 * S, 0.032 * S, L.deckD - 0.14 * S, 0.014 * S, 1, 2.5),
        matIron
    );
    subPlate.position.set(0, L.deckH + 0.012 * S, 0);
    animGroup.add(subPlate);

    const lugGeo = makeRoundedBox(0.16 * S, 0.044 * S, 0.16 * S, 0.014 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.028 * S], [0.024 * S, 0.036 * S], [0, 0.036 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const lx = sx * (L.deckW * 0.41);
            const lz = sz * (L.deckD * 0.41);
            const lug = makeMesh(`winch_corner_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matIron);
            lug.position.set(lx, L.deckH + 0.014 * S, lz);
            animGroup.add(lug);
            const bolt = makeMesh(`winch_deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrassStatic);
            bolt.position.set(lx, L.deckH + 0.032 * S, lz);
            animGroup.add(bolt);
        }
    }
    lugGeo.dispose();
    boltGeo.dispose();

    // 2. Stationary Ratchet Pawl Ring & 4 Cast-Iron Pawl Dogs
    const pawlRimGeo = makeLatheProfile([
        [0, 0], [L.rPawlOuter, 0], [L.rPawlOuter, L.pawlH * 0.45],
        [L.rPawlOuter - 0.03 * S, L.pawlH * 0.55], [L.rPawlOuter - 0.03 * S, L.pawlH],
        [0, L.pawlH]
    ], 20);
    const pawlBase = markNamedPart(makeMesh('winch_pawl_ring', pawlRimGeo, matIron));
    pawlBase.position.set(0, L.deckH + 0.01 * S, 0);
    animGroup.add(pawlBase);
    pawlRimGeo.dispose();

    const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(16, L.rPawlOuter - 0.005 * S, L.rPawlInner + 0.02 * S, 0.44),
        0.055 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const ratchetRing = makeMesh('winch_ratchet_teeth', ratchetGeo, matBrassStatic);
    ratchetRing.position.set(0, L.deckH + L.pawlH * 0.72, 0);
    animGroup.add(ratchetRing);
    ratchetGeo.dispose();

    const pawlDogGeo = makeRoundedBox(0.08 * S, 0.07 * S, 0.13 * S, 0.012 * S, 1, 2.5);
    const pawlPinGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.09 * S], [0, 0.09 * S]], 8);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rDog = L.rPawlOuter - 0.01 * S;
        const dog = makeMesh(`winch_pawl_dog_${i + 1}`, pawlDogGeo, matIron);
        dog.position.set(Math.sin(ang) * rDog, L.deckH + L.pawlH * 0.65, Math.cos(ang) * rDog);
        dog.rotation.y = ang;
        animGroup.add(dog);
        const pin = makeMesh(`winch_pawl_pin_${i + 1}`, pawlPinGeo, matBrassStatic);
        pin.position.set(Math.sin(ang) * (rDog + 0.015 * S), L.deckH + L.pawlH * 0.35, Math.cos(ang) * (rDog + 0.015 * S));
        animGroup.add(pin);
    }
    pawlDogGeo.dispose();
    pawlPinGeo.dispose();

    // 3. Rotating Capstan Assembly (rotor_pivot — Y-axis continuous rotation, zero eccentricity)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'capstan_drum', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const barrelProfile = [
        [0, 0],
        [L.rBarrelBot, 0],
        [L.rBarrelBot, 0.055 * S],
        [L.rBarrelBot - 0.045 * S, 0.13 * S],
        [L.rBarrelWaist + 0.02 * S, L.barrelH * 0.36],
        [L.rBarrelWaist, L.barrelH * 0.50],
        [L.rBarrelWaist + 0.022 * S, L.barrelH * 0.65],
        [L.rBarrelTop - 0.038 * S, L.barrelH - 0.12 * S],
        [L.rBarrelTop, L.barrelH - 0.045 * S],
        [L.rBarrelTop, L.barrelH],
        [0, L.barrelH]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelProfile, 22));
    const capstanBarrel = markNamedPart(makeMesh('winch_capstan_barrel', barrelGeo, matDrum));
    rotorPivot.add(capstanBarrel);
    barrelGeo.dispose();

    // 6 Sculpted Vertical Whelp Ribs around the hourglass barrel
    const whelpPts = [
        [L.rBarrelBot - 0.02 * S, 0.04 * S],
        [L.rBarrelBot + 0.028 * S, 0.06 * S],
        [L.rBarrelWaist + 0.036 * S, L.barrelH * 0.42],
        [L.rBarrelWaist + 0.036 * S, L.barrelH * 0.58],
        [L.rBarrelTop + 0.024 * S, L.barrelH - 0.06 * S],
        [L.rBarrelTop - 0.02 * S, L.barrelH - 0.04 * S]
    ];
    const whelpGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(whelpPts, 0.046 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    for (let w = 0; w < 6; w++) {
        const ang = (w / 6) * Math.PI * 2;
        const whelp = makeMesh(`winch_drum_whelp_${w + 1}`, whelpGeo, matBrassRotor);
        whelp.rotation.y = ang;
        rotorPivot.add(whelp);
    }
    whelpGeo.dispose();

    // Lower & Upper Brass Collar Rings on the Drum
    const lowerCollarGeo = new THREE.TorusGeometry(L.rBarrelBot - 0.005 * S, 0.022 * S, 8, 20);
    lowerCollarGeo.rotateX(Math.PI * 0.5);
    const lowerCollar = makeMesh('winch_drum_collar_bot', lowerCollarGeo, matBrassRotor);
    lowerCollar.position.y = 0.045 * S;
    rotorPivot.add(lowerCollar);
    lowerCollarGeo.dispose();

    const upperCollarGeo = new THREE.TorusGeometry(L.rBarrelTop - 0.005 * S, 0.022 * S, 8, 20);
    upperCollarGeo.rotateX(Math.PI * 0.5);
    const upperCollar = makeMesh('winch_drum_collar_top', upperCollarGeo, matBrassRotor);
    upperCollar.position.y = L.barrelH - 0.03 * S;
    rotorPivot.add(upperCollar);
    upperCollarGeo.dispose();

    // Slotted Capstan Drumhead & Domed Brass Compass Crown
    const headProfile = [
        [0, L.barrelH - 0.015 * S],
        [L.rHead - 0.03 * S, L.barrelH - 0.015 * S],
        [L.rHead, L.barrelH + 0.025 * S],
        [L.rHead, L.barrelH + L.headH - 0.03 * S],
        [L.rHead - 0.032 * S, L.barrelH + L.headH],
        [0, L.barrelH + L.headH]
    ];
    const headGeo = bakeConvexEdgeHighlight(makeLatheProfile(headProfile, 22));
    const capstanHead = markNamedPart(makeMesh('winch_capstan_head', headGeo, matDrum));
    rotorPivot.add(capstanHead);
    headGeo.dispose();

    const crownProfile = [
        [0, L.barrelH + L.headH - 0.012 * S],
        [L.rHead - 0.05 * S, L.barrelH + L.headH - 0.012 * S],
        [L.rHead - 0.05 * S, L.barrelH + L.headH + 0.026 * S],
        [L.rCrownFlat + 0.02 * S, L.barrelH + L.headH + L.crownH - 0.01 * S],
        [L.rCrownFlat, L.barrelH + L.headH + L.crownH],
        [0, L.barrelH + L.headH + L.crownH]
    ];
    const crownGeo = makeLatheProfile(crownProfile, 20);
    const crownCap = markNamedPart(makeMesh('winch_brass_crown', crownGeo, matBrassRotor));
    rotorPivot.add(crownCap);
    crownGeo.dispose();

    // Top-Down Compass Rose Medallion Decal on the Brass Crown
    const matCompass = makeCanvasDecal('mat_winch_compass', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: '#232A34', primaryColor: pal.brass, accentColor: '#F5E6C4', transparentBg: false
        });
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.45 });
    const compassDiameter = L.rCrownFlat * 1.72;
    mountSurfaceDecal('winch_crown_compass', crownCap, matCompass, [compassDiameter, compassDiameter], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: rotorPivot
    });

    // 6 Pigeonhole Bar Socket Collars + 6 Crown Rim Bolts
    const socketCollarGeo = makeRoundedBox(0.09 * S, 0.09 * S, 0.07 * S, 0.012 * S, 1, 2.5);
    const crownBoltGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.02 * S], [0, 0.024 * S]], 6);
    for (let s = 0; s < 6; s++) {
        const ang = (s / 6) * Math.PI * 2;
        const collar = makeMesh(`winch_bar_socket_${s + 1}`, socketCollarGeo, matBrassRotor);
        collar.position.set(Math.sin(ang) * (L.rHead - 0.01 * S), L.barrelH + L.headH * 0.52, Math.cos(ang) * (L.rHead - 0.01 * S));
        collar.rotation.y = ang;
        rotorPivot.add(collar);

        const cBolt = makeMesh(`winch_crown_bolt_${s + 1}`, crownBoltGeo, matDrum);
        const rBolt = L.rHead - 0.095 * S;
        cBolt.position.set(Math.sin(ang + Math.PI / 6) * rBolt, L.barrelH + L.headH + 0.018 * S, Math.cos(ang + Math.PI / 6) * rBolt);
        rotorPivot.add(cBolt);
    }
    socketCollarGeo.dispose();
    crownBoltGeo.dispose();

    // Parametric Wooden Capstan Handspike Bars (barCount = 0, 2, 4, or 6)
    if (barCount > 0) {
        const barGeo = makeLatheProfile([
            [0, 0], [L.barThick * 0.52, 0], [L.barThick * 0.54, L.barLen * 0.14],
            [L.barThick * 0.44, L.barLen * 0.86], [L.barThick * 0.36, L.barLen], [0, L.barLen]
        ], 10);
        barGeo.rotateX(Math.PI * 0.5);
        const ferruleGeo = makeLatheProfile([
            [0, L.barLen - 0.055 * S], [L.barThick * 0.47, L.barLen - 0.055 * S],
            [L.barThick * 0.40, L.barLen + 0.012 * S], [0, L.barLen + 0.016 * S]
        ], 10);
        ferruleGeo.rotateX(Math.PI * 0.5);

        for (let b = 0; b < barCount; b++) {
            const ang = (b / barCount) * Math.PI * 2;
            const barWrap = new THREE.Group();
            barWrap.name = `winch_handspike_grp_${b + 1}`;
            barWrap.position.set(0, L.barrelH + L.headH * 0.52, 0);
            barWrap.rotation.y = ang;

            const barMesh = makeMesh(`winch_handspike_bar_${b + 1}`, barGeo, matWood);
            barMesh.position.z = L.rHead - 0.04 * S;
            const ferruleMesh = makeMesh(`winch_handspike_ferrule_${b + 1}`, ferruleGeo, matBrassRotor);
            ferruleMesh.position.z = L.rHead - 0.04 * S;

            barWrap.add(barMesh, ferruleMesh);
            rotorPivot.add(barWrap);
        }
        barGeo.dispose();
        ferruleGeo.dispose();
    }

    // 4. Optional Anchor Chain / Hawser Coil + Forward Chain Stopper & Hawsepipe (+Z)
    if (hasAnchorChain) {
        const coilTurns = 4;
        for (let c = 0; c < coilTurns; c++) {
            const tFrac = c / (coilTurns - 1);
            const yCoil = L.barrelH * (0.28 + tFrac * 0.42);
            const rCoil = L.rBarrelWaist + 0.045 * S + Math.abs(tFrac - 0.5) * 0.036 * S;
            const coilGeo = new THREE.TorusGeometry(rCoil, 0.034 * S, 8, 22);
            coilGeo.rotateX(Math.PI * 0.5);
            const coilMesh = makeMesh(`winch_chain_wrap_${c + 1}`, coilGeo, matChainRotor);
            coilMesh.position.y = yCoil;
            rotorPivot.add(coilMesh);
            coilGeo.dispose();
        }

        // Deck Chain Stopper Housing (+Z forward)
        const stopperBody = markNamedPart(makeMesh(
            'winch_chain_stopper',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.20 * S, 0.018 * S, 2, 2.5)),
            matIron
        ));
        stopperBody.position.set(0, L.deckH + 0.08 * S, L.stopperZ);
        animGroup.add(stopperBody);

        const stopperLever = makeMesh(
            'winch_stopper_pawl',
            makeRoundedBox(0.14 * S, 0.045 * S, 0.16 * S, 0.008 * S, 1, 2.5),
            matBrassStatic
        );
        stopperLever.position.set(0, L.deckH + 0.175 * S, L.stopperZ - 0.01 * S);
        stopperLever.rotation.x = 0.22;
        animGroup.add(stopperLever);

        // Deck Hawsepipe Collar
        const hawseGeo = makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.13 * S, 0.045 * S], [0.105 * S, 0.075 * S], [0.068 * S, 0.075 * S], [0, 0.04 * S]
        ], 14);
        const hawseCollar = makeMesh('winch_hawsepipe_collar', hawseGeo, matIron);
        hawseCollar.position.set(0, L.deckH + 0.005 * S, L.hawseZ);
        animGroup.add(hawseCollar);
        hawseGeo.dispose();

        // Heavy Chain Lead from Capstan Waist through Stopper to Hawsepipe
        const leadPts = [
            [0.06 * S, L.rotorY + L.barrelH * 0.34, L.rBarrelWaist + 0.04 * S],
            [0.03 * S, L.deckH + 0.24 * S, L.stopperZ - 0.14 * S],
            [0, L.deckH + 0.16 * S, L.stopperZ],
            [0, L.deckH + 0.05 * S, L.hawseZ]
        ];
        const chainLeadGeo = makeTaperedTube(leadPts, 0.032 * S, 14, 8, { profile: 'round' });
        const chainLead = makeMesh('winch_chain_lead', chainLeadGeo, matChainStatic);
        animGroup.add(chainLead);
        chainLeadGeo.dispose();

        const linkGeo = new THREE.TorusGeometry(0.038 * S, 0.013 * S, 6, 10);
        for (let k = 0; k < 4; k++) {
            const u = (k + 0.5) / 4;
            const lx = (1 - u) * 0.04 * S;
            const ly = L.deckH + 0.26 * S * (1 - u) + 0.10 * S * u;
            const lz = (L.rBarrelWaist + 0.08 * S) * (1 - u) + (L.hawseZ - 0.04 * S) * u;
            const link = makeMesh(`winch_chain_link_${k + 1}`, linkGeo, matChainStatic);
            link.position.set(lx, ly, lz);
            link.rotation.y = (k % 2 === 0) ? 0 : Math.PI * 0.5;
            link.rotation.x = 0.45;
            animGroup.add(link);
        }
        linkGeo.dispose();
    }

    // 5. Optional Side Friction Brake Pedestal, Pressure Gauge & Rotating Brake Wheel (-X)
    if (hasBrakeWheel) {
        const brakePedestal = markNamedPart(makeMesh(
            'winch_brake_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.brakeH, 0.30 * S, 0.024 * S, 2, L.smooth)),
            matIron
        ));
        brakePedestal.position.set(L.brakeX, L.deckH + L.brakeH * 0.5 - 0.01 * S, L.brakeZ);
        animGroup.add(brakePedestal);

        // Brake linkage strut into lower pawl housing
        const brakeArm = makeStrutBetween(
            'winch_brake_linkage',
            [L.brakeX + 0.08 * S, L.deckH + 0.14 * S, L.brakeZ],
            [-L.rPawlOuter + 0.05 * S, L.deckH + 0.10 * S, L.brakeZ * 0.5],
            [0.036 * S, 0.032 * S],
            matBrassStatic,
            { embed: 0.02 * S, parent: animGroup }
        );
        void brakeArm;

        // Top-mounted Circular Pressure Gauge on Brake Pedestal
        const gaugeHousingGeo = makeLatheProfile([
            [0, 0], [0.098 * S, 0], [0.098 * S, 0.042 * S], [0.086 * S, 0.054 * S], [0, 0.054 * S]
        ], 16);
        const gaugeHousing = makeMesh('winch_brake_gauge_bezel', gaugeHousingGeo, matBrassStatic);
        gaugeHousing.position.set(L.brakeX, L.deckH + L.brakeH - 0.015 * S, L.brakeZ);
        animGroup.add(gaugeHousing);
        gaugeHousingGeo.dispose();

        const matGauge = makeCanvasDecal('mat_winch_pressure_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181E26';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.75, Math.PI * 2.25);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#E0483E';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 1.9, Math.PI * 2.25);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.74, h * 0.30);
            ctx2d.stroke();
            ctx2d.fillStyle = '#F0F4F8';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', w * 0.5, h * 0.80, w * 0.45);
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15
        });
        mountSurfaceDecal('winch_brake_gauge_face', gaugeHousing, matGauge, [0.15 * S, 0.15 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Rotating Brake Handwheel (gear_pivot — X-axis rotation, centered at local [0,0,0])
        const wheelPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.brakeX - 0.175 * S, L.deckH + L.brakeH * 0.62, L.brakeZ], {
            role: 'brake_wheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));

        const axleGeo = makeLatheProfile([[0, -0.04 * S], [0.042 * S, -0.04 * S], [0.042 * S, 0.08 * S], [0, 0.08 * S]], 10);
        axleGeo.rotateZ(-Math.PI * 0.5);
        wheelPivot.add(makeMesh('winch_brake_hub', axleGeo, matIronWheel));
        axleGeo.dispose();

        const rimGeo = new THREE.TorusGeometry(L.rBrakeWheel, 0.022 * S, 8, 18);
        rimGeo.rotateY(Math.PI * 0.5);
        wheelPivot.add(markNamedPart(makeMesh('winch_brake_wheel_rim', rimGeo, matBrassWheel)));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(0.022 * S, L.rBrakeWheel * 1.92, 0.024 * S, 0.006 * S, 1, 2.5);
        const sp1 = makeMesh('winch_brake_spoke_1', spokeGeo, matIronWheel);
        const sp2 = makeMesh('winch_brake_spoke_2', spokeGeo, matIronWheel);
        sp2.rotation.x = Math.PI * 0.5;
        wheelPivot.add(sp1, sp2);
        spokeGeo.dispose();
    }

    // 6. Rear Hydraulic Manifold, Cooling Fins, Flanged Pipe Ports & Nameplate (-Z back_34 polish)
    const manifold = markNamedPart(makeMesh(
        'winch_hydraulic_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(L.manifoldW, L.manifoldH, L.manifoldD, 0.022 * S, 2, L.smooth)),
        matIron
    ));
    manifold.position.set(0, L.deckH + L.manifoldH * 0.5 - 0.01 * S, L.manifoldZ);
    animGroup.add(manifold);

    const finGeo = makeRoundedBox(L.manifoldW * 0.72, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`winch_manifold_fin_${f + 1}`, finGeo, matDeck);
        fin.position.set(0, L.deckH + 0.08 * S + f * 0.085 * S, L.manifoldZ - L.manifoldD * 0.5 - 0.015 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const matPlate = makeCanvasDecal('mat_winch_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F5E6C4';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAPSTAN-16C', w * 0.5, h * 0.44, w * 0.80);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('SWL 18 TON', w * 0.5, h * 0.76, w * 0.76);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.40 });
    mountSurfaceDecal('winch_rear_nameplate', manifold, matPlate, [0.28 * S, 0.14 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.032 * S], [0.072 * S, 0.032 * S], [0.072 * S, 0.125 * S], [0, 0.125 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`winch_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matBrassStatic);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.manifoldW * 0.5 - 0.01 * S), L.deckH + L.manifoldH * 0.52, L.manifoldZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 7. Starboard Asymmetric Mooring Cleat (+X) & Deck Watch Status Beacon
    const cleatBase = makeMesh('winch_cleat_base', makeRoundedBox(0.16 * S, 0.07 * S, 0.22 * S, 0.014 * S, 1, 2.5), matIron);
    cleatBase.position.set(L.cleatX, L.deckH + 0.032 * S, L.cleatZ);
    const cleatHorn = makeMesh('winch_cleat_horn', makeRoundedBox(0.08 * S, 0.055 * S, 0.34 * S, 0.018 * S, 2, 2.5), matBrassStatic);
    cleatHorn.position.set(L.cleatX, L.deckH + 0.105 * S, L.cleatZ);
    animGroup.add(cleatBase, cleatHorn);

    const beaconPostGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.062 * S, 0.12 * S], [0.048 * S, 0.18 * S], [0, 0.18 * S]
    ], 10);
    const beaconPost = makeMesh('winch_beacon_post', beaconPostGeo, matIron);
    beaconPost.position.set(L.beaconX, L.deckH + 0.01 * S, L.beaconZ);
    beaconPostGeo.dispose();

    const beaconLens = markNamedPart(makeMesh('winch_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false));
    beaconLens.position.set(L.beaconX, L.deckH + 0.225 * S, L.beaconZ);

    const beaconCageGeo = new THREE.TorusGeometry(0.056 * S, 0.008 * S, 6, 12);
    beaconCageGeo.rotateX(Math.PI * 0.5);
    const beaconCage = makeMesh('winch_beacon_cage', beaconCageGeo, matBrassStatic);
    beaconCage.position.set(L.beaconX, L.deckH + 0.205 * S, L.beaconZ);
    beaconCageGeo.dispose();
    animGroup.add(beaconPost, beaconLens, beaconCage);

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.manifoldW * 0.5 + 0.115 * S), L.deckH + L.manifoldH * 0.52, L.manifoldZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.manifoldW * 0.5 + 0.115 * S, L.deckH + L.manifoldH * 0.52, L.manifoldZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([deckBase, pawlBase, manifold], { name: 'col_winch_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_winch_drum', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}