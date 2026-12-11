// Asset: tesla_power_reactor | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'tesla_power_reactor',
    name: 'Tesla Power Reactor',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['tesla', 'reactor', 'coil', 'generator', 'steampunk', 'machinery', 'energy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tesla_copper', options: ['tesla_copper', 'lab_steel', 'emerald_dynamo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilRings: { type: 'number', group: 'proportion', default: 5, min: 3, max: 7, step: 1 },
        hasArcSparks: { type: 'boolean', group: 'structure', default: true },
        hasSideCapacitors: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Copper Tesla Core', values: { colorway: 'tesla_copper', accentColor: '', coilRings: 5, hasArcSparks: true, hasSideCapacitors: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 3-Coil Lab Unit', values: { colorway: 'lab_steel', accentColor: '', coilRings: 3, hasArcSparks: false, hasSideCapacitors: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Overcharged 7-Coil Dynamo', values: { colorway: 'emerald_dynamo', accentColor: '', coilRings: 7, hasArcSparks: true, hasSideCapacitors: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Arc Discharge', values: { colorway: 'tesla_copper', accentColor: '#00E5FF', coilRings: 6, hasArcSparks: true, hasSideCapacitors: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Vertical Tower', values: { colorway: 'lab_steel', accentColor: '#FF9E2C', coilRings: 4, hasArcSparks: true, hasSideCapacitors: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['brass_capacitor_bank', 'steam_pressure_manifold', 'arc_relay_pylon', 'dynamo_control_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tesla_copper', 'lab_steel', 'emerald_dynamo'], 'tesla_copper');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilRings = clampInt(options.coilRings, 3, 7, 5);
    const hasArcSparks = options.hasArcSparks !== undefined ? Boolean(options.hasArcSparks) : true;
    const hasSideCapacitors = options.hasSideCapacitors !== undefined ? Boolean(options.hasSideCapacitors) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilRings, hasArcSparks, hasSideCapacitors, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tesla_copper: { iron: '#3A414A', copper: '#C87544', brass: '#D4A24C', ceramic: '#DCE4EC', plinth: '#252932', glow: '#00E5FF' },
        lab_steel: { iron: '#4A5260', copper: '#B8C4D0', brass: '#D4A24C', ceramic: '#E8EEF4', plinth: '#22262E', glow: '#FF9E2C' },
        emerald_dynamo: { iron: '#2B4C43', copper: '#D4A24C', brass: '#E2C285', ceramic: '#D8E6E0', plinth: '#202826', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.tesla_copper;
    const glowHex = resolveHex(accentColor, pal.glow);

    const coilStepY = 0.088 * S;
    const coilStackH = coilRings * coilStepY;
    const baseH = 0.20 * S;
    const deckH = 0.14 * S;
    const deckTopY = baseH + deckH;
    const lowerDrumH = 0.34 * S;
    const coreBotY = deckTopY + lowerDrumH;
    const coreH = 0.62 * S;
    const coreTopY = coreBotY + coreH;
    const upperCollarH = 0.16 * S;
    const coilStartY = coreTopY + upperCollarH;
    const coilEndY = coilStartY + coilStackH;
    const crownY = coilEndY + 0.18 * S;

    const L = strictLayout({
        S,
        coilRings,
        hasArcSparks,
        hasSideCapacitors,
        baseW: 1.44 * S,
        baseH,
        baseD: 1.28 * S,
        deckW: 1.18 * S,
        deckH,
        deckD: 1.04 * S,
        deckTopY,
        lowerDrumH,
        coreBotY,
        coreH,
        coreCenterY: coreBotY + coreH * 0.5,
        coreTopY,
        rCore: 0.11 * S,
        rGlass: 0.25 * S,
        rRotorRing: 0.33 * S,
        rRotorOuter: 0.40 * S,
        rPylonRing: 0.52 * S,
        rotorY: coreBotY + coreH * 0.5,
        upperCollarH,
        upperRingY: coreTopY + upperCollarH * 0.5,
        coilStartY,
        coilStepY,
        coilStackH,
        coilEndY,
        rCoilMajor: 0.26 * S,
        rCoilTube: 0.030 * S,
        crownY,
        rToroidMajor: 0.36 * S,
        rToroidTube: 0.115 * S,
        crownTopY: crownY + 0.26 * S,
        portX: 0.64 * S,
        portY: deckTopY + 0.18 * S
    });

    const matPlinth = makeMat('mat_reactor_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.88, metalness: 0.04 });
    const matIron = makeMat('mat_reactor_iron', 'primary_surface', { color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matCopper = makeMat('mat_reactor_copper', 'secondary_trim', { color: pal.copper, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrassRotor = makeMat('mat_reactor_brass_rotor', 'metal_hardware', { color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matBrassStatic = makeMat('mat_reactor_brass_static', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matCeramic = makeMat('mat_reactor_ceramic', 'secondary_trim', { color: pal.ceramic, roughness: 0.34, metalness: 0.06 });
    const matGlass = makeMat('mat_reactor_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matPlasma = makeMat('mat_reactor_plasma', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matVoltGauge = makeCanvasDecal('mat_reactor_volt_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.78, Math.PI * 2.22); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 1.88, Math.PI * 2.22); ctx2d.stroke();
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kV', w * 0.5, h * 0.76, w * 0.5);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.52); ctx2d.lineTo(w * 0.76, h * 0.28); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true });

    const matHazardPlate = makeCanvasDecal('mat_reactor_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF9E2C';
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0); ctx2d.lineTo(i * 48 + 24, 0);
            ctx2d.lineTo(i * 48 - 12, 42); ctx2d.lineTo(i * 48 - 36, 42);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.62, w * 0.88);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('TESLA MK-IV', w * 0.5, h * 0.86, w * 0.82);
    }, { width: 512, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.16, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tesla_copper;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reactor_iron) matByName.mat_reactor_iron.color.set(p.iron);
        if (matByName.mat_reactor_copper) matByName.mat_reactor_copper.color.set(p.copper);
        if (matByName.mat_reactor_brass_rotor) matByName.mat_reactor_brass_rotor.color.set(p.brass);
        if (matByName.mat_reactor_brass_static) matByName.mat_reactor_brass_static.color.set(p.brass);
        if (matByName.mat_reactor_ceramic) matByName.mat_reactor_ceramic.color.set(p.ceramic);
        if (matByName.mat_reactor_plinth) matByName.mat_reactor_plinth.color.set(p.plinth);
        if (matByName.mat_reactor_plasma) {
            matByName.mat_reactor_plasma.color.set(g);
            setDayEmissive(matByName.mat_reactor_plasma, g, 0.45);
            setNightEmissive(matByName.mat_reactor_plasma, g, 1.65);
        }
        if (matByName.mat_reactor_volt_gauge) {
            setDayEmissive(matByName.mat_reactor_volt_gauge, g, 0.22);
            setNightEmissive(matByName.mat_reactor_volt_gauge, g, 1.15);
        }
    });

    // 1. Foundation Plinth & Stepped Iron Machinery Deck
    const plinth = markNamedPart(makeMesh('reactor_concrete_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, 2.5), matPlinth));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);

    const deck = markNamedPart(makeMesh('reactor_iron_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.03 * S, 2, 2.55)), matIron));
    deck.position.set(0, L.baseH + L.deckH * 0.5, 0);
    animGroup.add(deck);

    const anchorPadGeo = makeRoundedBox(0.18 * S, 0.045 * S, 0.18 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.028 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`reactor_anchor_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorPadGeo, matIron);
            pad.position.set(sx * (L.baseW * 0.42), L.baseH + 0.016 * S, sz * (L.baseD * 0.40));
            const bolt = makeMesh(`reactor_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrassStatic);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.034 * S, sz * (L.baseD * 0.40));
            animGroup.add(pad, bolt);
        }
    }
    anchorPadGeo.dispose();
    boltGeo.dispose();

    // 2. Front Control Console Panel, Voltmeter & Hazard Plate (+Z)
    const consoleBox = markNamedPart(makeMesh('reactor_front_console', bakeConvexEdgeHighlight(makeRecessedPanel(0.58 * S, 0.30 * S, 0.18 * S, 0.04 * S, 0.035 * S, 0.012 * S, { upAxis: '+z' })), matIron));
    consoleBox.position.set(0, L.deckTopY + 0.14 * S, L.deckD * 0.5 + 0.04 * S);
    animGroup.add(consoleBox);

    mountSurfaceDecal('reactor_hazard_decal', consoleBox, matHazardPlate, [0.34 * S, 0.17 * S], {
        face: '+z', offsetUV: [-0.08 * S, 0], surfaceOffset: 0.005 * S, insideRecess: true, recessDepth: 0.035 * S, parent: animGroup
    });

    const dialPodGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.088 * S, 0.048 * S], [0.074 * S, 0.056 * S], [0, 0.056 * S]], 16);
    dialPodGeo.rotateX(Math.PI * 0.5);
    const dialPod = markNamedPart(makeMesh('reactor_volt_dial_pod', dialPodGeo, matBrassStatic));
    dialPod.position.set(0.18 * S, L.deckTopY + 0.14 * S, L.deckD * 0.5 + 0.11 * S);
    animGroup.add(dialPod);
    dialPodGeo.dispose();

    mountSurfaceDecal('reactor_volt_decal', dialPod, matVoltGauge, [0.13 * S, 0.13 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Lower Generator Drum & Containment Chamber
    const lowerDrumGeo = makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.46 * S, 0.07 * S], [0.41 * S, 0.11 * S],
        [0.41 * S, 0.25 * S], [0.36 * S, 0.29 * S], [0.36 * S, L.lowerDrumH], [0, L.lowerDrumH]
    ], 18);
    const lowerDrum = markNamedPart(makeMesh('reactor_lower_drum', bakeConvexEdgeHighlight(lowerDrumGeo), matIron));
    lowerDrum.position.set(0, L.deckTopY - 0.015 * S, 0);
    animGroup.add(lowerDrum);
    lowerDrumGeo.dispose();

    const lowerCollarRingGeo = new THREE.TorusGeometry(0.38 * S, 0.032 * S, 10, 20);
    lowerCollarRingGeo.rotateX(Math.PI * 0.5);
    const lowerCollarRing = makeMesh('reactor_lower_brass_ring', lowerCollarRingGeo, matBrassStatic);
    lowerCollarRing.position.set(0, L.coreBotY - 0.02 * S, 0);
    animGroup.add(lowerCollarRing);
    lowerCollarRingGeo.dispose();

    // Containment Glass Cylinder
    const glassGeo = makeLatheProfile([
        [0, 0], [L.rGlass, 0], [L.rGlass + 0.018 * S, L.coreH * 0.5], [L.rGlass, L.coreH], [0, L.coreH]
    ], 20);
    const glassChamber = markNamedPart(makeMesh('reactor_glass_chamber', glassGeo, matGlass, false));
    glassChamber.position.set(0, L.coreBotY, 0);
    animGroup.add(glassChamber);
    glassGeo.dispose();

    // 4. Energy Core Pivot (Standard Hardware Contract `core_pivot`)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.85 }
    }));
    const plasmaSpireGeo = makeLatheProfile([
        [0, -L.coreH * 0.38], [0.065 * S, -L.coreH * 0.30], [L.rCore, 0],
        [0.065 * S, L.coreH * 0.30], [0, L.coreH * 0.38]
    ], 14);
    corePivot.add(markNamedPart(makeMesh('reactor_plasma_core', plasmaSpireGeo, matPlasma, false)));
    plasmaSpireGeo.dispose();

    const coreBandGeo = new THREE.TorusGeometry(L.rCore + 0.032 * S, 0.016 * S, 8, 16);
    coreBandGeo.rotateX(Math.PI * 0.5);
    for (const sy of [-1, 1]) {
        const band = makeMesh(`reactor_core_band_${sy > 0 ? 'top' : 'bot'}`, coreBandGeo, matBrassRotor);
        band.position.set(0, sy * 0.14 * S, 0);
        corePivot.add(band);
    }
    coreBandGeo.dispose();

    // 5. Primary Spinning Induction Rotor (`rotor_pivot`, aoAxis: 'radial_y')
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorRingGeo = new THREE.TorusGeometry(L.rRotorRing, 0.026 * S, 8, 20);
    rotorRingGeo.rotateX(Math.PI * 0.5);
    for (const sy of [-1, 1]) {
        const rRing = makeMesh(`reactor_rotor_ring_${sy > 0 ? 'top' : 'bot'}`, rotorRingGeo, matBrassRotor);
        rRing.position.set(0, sy * 0.21 * S, 0);
        rotorPivot.add(rRing);
    }
    rotorRingGeo.dispose();

    const vaneGeo = makeRoundedBox(0.052 * S, 0.48 * S, 0.088 * S, 0.012 * S, 1, 2.5);
    const vaneNodeGeo = new THREE.SphereGeometry(0.044 * S, 10, 8);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3;
        const vx = Math.cos(ang) * L.rRotorRing;
        const vz = Math.sin(ang) * L.rRotorRing;
        const vane = makeMesh(`reactor_rotor_vane_${i + 1}`, vaneGeo, matBrassRotor);
        vane.position.set(vx, 0, vz);
        vane.rotation.y = -ang;
        const node = makeMesh(`reactor_rotor_tip_${i + 1}`, vaneNodeGeo, matCopper);
        node.position.set(Math.cos(ang) * L.rRotorOuter, 0, Math.sin(ang) * L.rRotorOuter);
        rotorPivot.add(vane, node);
    }
    vaneGeo.dispose();
    vaneNodeGeo.dispose();

    // 6. Upper Collector Collar & Counter-Rotating Cogged Field Ring (`ring_outer_pivot`)
    const upperCollarGeo = makeLatheProfile([
        [0, 0], [0.36 * S, 0], [0.39 * S, 0.04 * S], [0.39 * S, 0.12 * S], [0.31 * S, L.upperCollarH], [0, L.upperCollarH]
    ], 18);
    const upperCollar = markNamedPart(makeMesh('reactor_upper_collar', bakeConvexEdgeHighlight(upperCollarGeo), matIron));
    upperCollar.position.set(0, L.coreTopY - 0.01 * S, 0);
    animGroup.add(upperCollar);
    upperCollarGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.upperRingY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fieldCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, 0.45 * S, 0.39 * S, 0.45), 0.055 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    ringOuterPivot.add(markNamedPart(makeMesh('reactor_field_gear_ring', fieldCogGeo, matBrassRotor)));
    fieldCogGeo.dispose();

    // 7. Stacked Tesla Induction Coils & Ceramic Insulator Spine
    const spineGeo = makeLatheProfile([
        [0, -0.02 * S], [0.16 * S, -0.02 * S], [0.15 * S, L.coilStackH + 0.18 * S], [0, L.coilStackH + 0.18 * S]
    ], 14);
    const coilSpine = markNamedPart(makeMesh('reactor_ceramic_spine', spineGeo, matCeramic));
    coilSpine.position.set(0, L.coilStartY, 0);
    animGroup.add(coilSpine);
    spineGeo.dispose();

    const coilTorusGeo = new THREE.TorusGeometry(L.rCoilMajor, L.rCoilTube, 10, 22);
    coilTorusGeo.rotateX(Math.PI * 0.5);
    const insDiscGeo = makeLatheProfile([[0.14 * S, 0], [0.21 * S, 0.012 * S], [0.21 * S, 0.026 * S], [0.14 * S, 0.036 * S]], 14);
    for (let c = 0; c < L.coilRings; c++) {
        const cy = L.coilStartY + (c + 0.5) * L.coilStepY;
        const scaleR = 1.0 - (c / Math.max(1, L.coilRings)) * 0.14;
        const coilMesh = makeMesh(`reactor_copper_coil_${c + 1}`, coilTorusGeo, matCopper);
        coilMesh.position.set(0, cy, 0);
        coilMesh.scale.set(scaleR, 1, scaleR);
        animGroup.add(coilMesh);
        if (c < L.coilRings - 1) {
            const disc = makeMesh(`reactor_insulator_disc_${c + 1}`, insDiscGeo, matCeramic);
            disc.position.set(0, cy + L.coilStepY * 0.32, 0);
            animGroup.add(disc);
        }
    }
    coilTorusGeo.dispose();
    insDiscGeo.dispose();

    // 8. Top Toroidal Discharge Crown & Finial Spire
    const toroidGeo = new THREE.TorusGeometry(L.rToroidMajor, L.rToroidTube, 14, 26);
    toroidGeo.rotateX(Math.PI * 0.5);
    const toroidCrown = markNamedPart(makeMesh('reactor_toroid_crown', toroidGeo, matCopper));
    toroidCrown.position.set(0, L.crownY, 0);
    animGroup.add(toroidCrown);
    toroidGeo.dispose();

    const capDomeGeo = makeLatheProfile([
        [0, -0.04 * S], [0.29 * S, -0.04 * S], [0.30 * S, 0.06 * S],
        [0.20 * S, 0.13 * S], [0.065 * S, 0.17 * S], [0.035 * S, 0.25 * S], [0, 0.27 * S]
    ], 16);
    const crownCap = markNamedPart(makeMesh('reactor_crown_finial', bakeConvexEdgeHighlight(capDomeGeo), matBrassStatic));
    crownCap.position.set(0, L.crownY, 0);
    animGroup.add(crownCap);
    capDomeGeo.dispose();

    const emitterOrbGeo = new THREE.SphereGeometry(0.058 * S, 10, 8);
    const emitterPositions = [];
    for (let e = 0; e < 4; e++) {
        const ang = (e * Math.PI * 0.5) + Math.PI * 0.25;
        const ex = Math.cos(ang) * (L.rToroidMajor + L.rToroidTube * 0.88);
        const ez = Math.sin(ang) * (L.rToroidMajor + L.rToroidTube * 0.88);
        const orb = makeMesh(`reactor_discharge_orb_${e + 1}`, emitterOrbGeo, matBrassStatic);
        orb.position.set(ex, L.crownY, ez);
        animGroup.add(orb);
        emitterPositions.push([ex, L.crownY, ez]);
    }
    emitterOrbGeo.dispose();

    // 9. Three Outer Structural Pylons (Strictly Outside Rotor Sweep Envelope)
    const pylonAngles = [Math.PI * 0.22, Math.PI * 0.78, -Math.PI * 0.5];
    const pylonTipPositions = [];
    const rodTipGeo = new THREE.SphereGeometry(0.048 * S, 10, 8);
    for (let p = 0; p < pylonAngles.length; p++) {
        const ang = pylonAngles[p];
        const bx = Math.cos(ang) * (L.rPylonRing + 0.04 * S);
        const bz = Math.sin(ang) * (L.rPylonRing + 0.04 * S);
        const tx = Math.cos(ang) * (L.rPylonRing - 0.02 * S);
        const tz = Math.sin(ang) * (L.rPylonRing - 0.02 * S);
        const topY = L.coreTopY + 0.22 * S;
        const strut = makeStrutBetween(`reactor_pylon_strut_${p + 1}`, [bx, L.deckTopY - 0.01 * S, bz], [tx, topY, tz], [0.052 * S, 0.038 * S], matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
        markNamedPart(strut);
        makeStrutBetween(`reactor_pylon_brace_${p + 1}`, [tx, L.coreTopY + 0.06 * S, tz], [Math.cos(ang) * 0.34 * S, L.coreTopY + 0.06 * S, Math.sin(ang) * 0.34 * S], 0.026 * S, matBrassStatic, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
        const tip = makeMesh(`reactor_pylon_tip_${p + 1}`, rodTipGeo, matCopper);
        tip.position.set(tx, topY + 0.03 * S, tz);
        animGroup.add(tip);
        pylonTipPositions.push([tx, topY + 0.03 * S, tz]);
    }
    rodTipGeo.dispose();

    // 10. Optional High-Voltage Plasma Arcs (`hasArcSparks`)
    if (L.hasArcSparks) {
        for (let a = 0; a < 3; a++) {
            const pA = emitterPositions[a];
            const pB = pylonTipPositions[a];
            const boltGeo = makeLightningBoltGeo(pA, pB, { segments: 7, jaggedness: 0.075 * S, radius: 0.014 * S, branches: 1, seed: 301 + a * 37 });
            const arcMesh = markNamedPart(makeMesh(`reactor_plasma_arc_${a + 1}`, boltGeo, matPlasma, false));
            animGroup.add(arcMesh);
            boltGeo.dispose();
        }
    }

    // 11. Rear Coolant Radiator & Dual Copper Loop Pipes (Back-3/4 Polish)
    const radiator = markNamedPart(makeMesh('reactor_rear_radiator', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.50 * S, 0.16 * S, 0.024 * S, 2, 2.5)), matIron));
    radiator.position.set(0, L.deckTopY + 0.24 * S, -L.deckD * 0.44);
    animGroup.add(radiator);

    const finGeo = makeRoundedBox(0.46 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`reactor_radiator_fin_${f + 1}`, finGeo, matBrassStatic);
        fin.position.set(0, L.deckTopY + 0.08 * S + f * 0.082 * S, -L.deckD * 0.52);
        animGroup.add(fin);
    }
    finGeo.dispose();

    for (const sx of [-1, 1]) {
        const pipePts = [
            [sx * 0.20 * S, L.deckTopY + 0.44 * S, -L.deckD * 0.42],
            [sx * 0.28 * S, L.coreCenterY, -0.44 * S],
            [sx * 0.24 * S, L.coreTopY + 0.05 * S, -0.34 * S]
        ];
        const pipeGeo = makeTaperedTube(pipePts, 0.028 * S, 10, 8);
        animGroup.add(makeMesh(`reactor_coolant_pipe_${sx > 0 ? 'l' : 'r'}`, pipeGeo, matCopper));
        pipeGeo.dispose();
    }

    // 12. Standard Side Pipe Flanges (`port_a` & `port_b`)
    const flangeGeo = makeLatheProfile([
        [0.085 * S, 0], [0.155 * S, 0], [0.155 * S, 0.04 * S],
        [0.125 * S, 0.04 * S], [0.125 * S, 0.20 * S], [0.085 * S, 0.20 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`reactor_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.portX - 0.18 * S), L.portY, 0);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // 13. Hero Asymmetric Side Capacitor Bank (`hasSideCapacitors`)
    if (L.hasSideCapacitors) {
        const capRack = markNamedPart(makeMesh('reactor_capacitor_rack', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.10 * S, 0.58 * S, 0.02 * S, 2, 2.5)), matIron));
        capRack.position.set(L.baseW * 0.40, L.baseH + 0.04 * S, 0);
        animGroup.add(capRack);

        const capJarGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.095 * S, 0.08 * S], [0.072 * S, 0.11 * S],
            [0.095 * S, 0.14 * S], [0.095 * S, 0.24 * S], [0.072 * S, 0.27 * S],
            [0.095 * S, 0.30 * S], [0.085 * S, 0.42 * S], [0.045 * S, 0.46 * S], [0, 0.46 * S]
        ], 14);
        for (const sz of [-1, 1]) {
            const jar = makeMesh(`reactor_capacitor_jar_${sz > 0 ? 'f' : 'b'}`, capJarGeo, matCeramic);
            jar.position.set(L.baseW * 0.42, L.baseH + 0.08 * S, sz * 0.16 * S);
            animGroup.add(jar);
        }
        capJarGeo.dispose();

        const busGeo = makeTaperedTube([
            [L.baseW * 0.42, L.baseH + 0.53 * S, -0.16 * S],
            [L.baseW * 0.42, L.baseH + 0.58 * S, 0],
            [L.baseW * 0.42, L.baseH + 0.53 * S, 0.16 * S]
        ], 0.022 * S, 8, 8);
        animGroup.add(makeMesh('reactor_capacitor_busbar', busGeo, matCopper));
        busGeo.dispose();

        makeStrutBetween('reactor_capacitor_feed', [L.baseW * 0.42, L.baseH + 0.58 * S, 0], [0.36 * S, L.coreBotY - 0.02 * S, 0], 0.024 * S, matCopper, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });

        const beacon = makeMesh('reactor_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matPlasma, false);
        beacon.position.set(L.baseW * 0.42, L.baseH + 0.64 * S, 0);
        animGroup.add(beacon);
    }

    // 14. Standard Sockets & Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', animGroup, [0, L.crownTopY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });

    addAutoCollider([plinth, deck, consoleBox, radiator], { name: 'col_reactor_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addCollider({
        name: 'col_reactor_column',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, (L.deckTopY + L.crownTopY) * 0.5, 0],
        radius: 0.52 * S,
        height: (L.crownTopY - L.deckTopY) * 0.88,
        axis: 'y',
        layer: 'mechanism'
    });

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