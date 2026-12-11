// Asset: tesla_power_relay | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Primary: Stepped plinth + transformer core + stacked Tesla spire + rotary commutator + optional capacitor pods & discharge crown

export const meta = {
    id: 'tesla_power_relay',
    name: 'Tesla Power Relay',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'power_relay', 'energy_core'],
    sceneTags: ['tesla', 'relay', 'coil', 'power', 'generator', 'factory', 'machinery', 'industrial', 'high_voltage'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_copper', options: ['industrial_copper', 'hazard_steel', 'lab_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilRings: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasCapacitorPods: { type: 'boolean', group: 'structure', default: true },
        hasDischargeCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Industrial Copper Relay',
            values: { colorway: 'industrial_copper', accentColor: '', coilRings: 4, hasCapacitorPods: true, hasDischargeCrown: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 3-Coil Substation',
            values: { colorway: 'hazard_steel', accentColor: '', coilRings: 3, hasCapacitorPods: false, hasDischargeCrown: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 6-Coil Lab Tower',
            values: { colorway: 'lab_cobalt', accentColor: '', coilRings: 6, hasCapacitorPods: true, hasDischargeCrown: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Overcharge Relay',
            values: { colorway: 'industrial_copper', accentColor: '#00E5FF', coilRings: 5, hasCapacitorPods: true, hasDischargeCrown: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Crown Pylon',
            values: { colorway: 'hazard_steel', accentColor: '#FF9E2C', coilRings: 4, hasCapacitorPods: false, hasDischargeCrown: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['high_voltage_transformer', 'arc_capacitor_bank', 'copper_busbar_junction', 'industrial_breaker_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_copper', 'hazard_steel', 'lab_cobalt'], 'industrial_copper');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilRings = clampInt(options.coilRings, 3, 6, 4);
    const hasCapacitorPods = options.hasCapacitorPods !== undefined ? Boolean(options.hasCapacitorPods) : true;
    const hasDischargeCrown = options.hasDischargeCrown !== undefined ? Boolean(options.hasDischargeCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilRings, hasCapacitorPods, hasDischargeCrown, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_copper: {
            base: '#262B33', housing: '#3B424D', metalTrim: '#525B68',
            copper: '#C97B3A', brass: '#D4A24C', ceramic: '#DDD4C3',
            breaker: '#C93B4B', glass: '#9CE3F8', glow: '#00E5FF', beacon: '#FF9E2C'
        },
        hazard_steel: {
            base: '#22262E', housing: '#434B57', metalTrim: '#2E343D',
            copper: '#D49A2A', brass: '#B8C4D0', ceramic: '#CFCAC0',
            breaker: '#E05A2B', glass: '#A8D8EA', glow: '#FF9E2C', beacon: '#FF3B6B'
        },
        lab_cobalt: {
            base: '#252B36', housing: '#364966', metalTrim: '#B8C4D0',
            copper: '#C7CFD9', brass: '#5D9CEC', ceramic: '#E8EFF5',
            breaker: '#D94350', glass: '#B5ECFF', glow: '#38D9FF', beacon: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_copper;
    const glowHex = resolveHex(accentColor, pal.glow);
    const beaconHex = pal.beacon;

    const baseH = 0.16 * S;
    const deckH = 0.10 * S;
    const deckTopY = baseH + deckH;
    const housingH = 0.64 * S;
    const housingTopY = deckTopY + housingH;
    const collarH = 0.16 * S;
    const rotorY = housingTopY + collarH + 0.05 * S;
    const spireStartY = rotorY + 0.10 * S;
    const ringPitch = 0.135 * S;
    const spireH = coilRings * ringPitch + 0.08 * S;
    const crownRingY = spireStartY + spireH + 0.05 * S;
    const torusY = crownRingY + 0.11 * S;
    const apexY = torusY + 0.14 * S;

    const L = strictLayout({
        S,
        coilRings,
        baseW: 1.56 * S,
        baseH,
        baseD: 1.18 * S,
        deckW: 1.40 * S,
        deckH,
        deckD: 1.02 * S,
        deckTopY,
        housingW: 0.86 * S,
        housingH,
        housingD: 0.72 * S,
        housingTopY,
        portY: deckTopY + housingH * 0.52,
        collarH,
        rotorY,
        rRotor: 0.34 * S,
        spireStartY,
        ringPitch,
        spireH,
        rCoil: 0.24 * S,
        rPlasma: 0.105 * S,
        crownRingY,
        rCrownRing: 0.40 * S,
        torusY,
        rTorus: 0.25 * S,
        rTorusTube: 0.078 * S,
        apexY,
        rDial: 0.115 * S,
        podX: 0.60 * S,
        podZ: -0.02 * S,
        rPod: 0.13 * S,
        podH: 0.56 * S
    });

    const matBase = makeMat('mat_relay_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber', weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_relay_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_relay_trim', 'secondary_trim', {
        color: pal.metalTrim, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86
    });
    const matCopper = makeMat('mat_relay_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_relay_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotorCopper = makeMat('mat_relay_rotor_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRotorBrass = makeMat('mat_relay_rotor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matCeramic = makeMat('mat_relay_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.26, metalness: 0.06
    });
    const matBreaker = makeMat('mat_relay_breaker', 'cloth_accent', {
        color: pal.breaker, roughness: 0.38, metalness: 0.14
    });
    const matGlass = makeMat('mat_relay_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matArcGlow = makeMat('mat_relay_arc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_relay_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_copper;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_relay_base) matByName.mat_relay_base.color.set(p.base);
        if (matByName.mat_relay_housing) matByName.mat_relay_housing.color.set(p.housing);
        if (matByName.mat_relay_trim) matByName.mat_relay_trim.color.set(p.metalTrim);
        if (matByName.mat_relay_copper) matByName.mat_relay_copper.color.set(p.copper);
        if (matByName.mat_relay_brass) matByName.mat_relay_brass.color.set(p.brass);
        if (matByName.mat_relay_rotor_copper) matByName.mat_relay_rotor_copper.color.set(p.copper);
        if (matByName.mat_relay_rotor_brass) matByName.mat_relay_rotor_brass.color.set(p.brass);
        if (matByName.mat_relay_ceramic) matByName.mat_relay_ceramic.color.set(p.ceramic);
        if (matByName.mat_relay_breaker) matByName.mat_relay_breaker.color.set(p.breaker);
        if (matByName.mat_relay_glass) matByName.mat_relay_glass.color.set(p.glass);
        if (matByName.mat_relay_arc_glow) {
            matByName.mat_relay_arc_glow.color.set(g);
            setDayEmissive(matByName.mat_relay_arc_glow, g, 0.42);
            setNightEmissive(matByName.mat_relay_arc_glow, g, 1.65);
        }
        if (matByName.mat_relay_beacon) {
            matByName.mat_relay_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_relay_beacon, p.beacon, 0.28);
            setNightEmissive(matByName.mat_relay_beacon, p.beacon, 1.45);
        }
    });

    const baseGroup = [];

    const basePlinth = markNamedPart(makeMesh(
        'relay_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.45)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);
    baseGroup.push(basePlinth);

    const ironDeck = markNamedPart(makeMesh(
        'relay_iron_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.025 * S, 2, 2.5)),
        matTrim
    ));
    ironDeck.position.set(0, L.baseH + L.deckH * 0.5 - 0.01 * S, 0);
    animGroup.add(ironDeck);
    baseGroup.push(ironDeck);

    const anchorGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.068 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`relay_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorGeo, matBrass);
            bolt.position.set(sx * (L.deckW * 0.45), L.deckTopY + 0.014 * S, sz * (L.deckD * 0.42));
            animGroup.add(bolt);
        }
    }
    anchorGeo.dispose();

    const housing = markNamedPart(makeMesh(
        'relay_core_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.045 * S, 2, 2.45, 0.94)),
        matHousing
    ));
    housing.position.set(0, L.deckTopY + L.housingH * 0.5 - 0.015 * S, 0);
    animGroup.add(housing);
    baseGroup.push(housing);

    const frontBay = makeMesh(
        'relay_front_control_bay',
        makeRecessedPanel(0.56 * S, 0.36 * S, 0.06 * S, 0.04 * S, 0.028 * S, 0.010 * S, { upAxis: '+z' }),
        matTrim
    );
    frontBay.position.set(0, L.deckTopY + L.housingH * 0.54, L.housingD * 0.5 + 0.012 * S);
    animGroup.add(frontBay);

    const dialGeo = makeLatheProfile([
        [0, 0], [L.rDial * 1.12, 0], [L.rDial * 1.12, 0.032 * S],
        [L.rDial * 0.98, 0.042 * S], [0, 0.042 * S]
    ], 18);
    dialGeo.rotateX(Math.PI * 0.5);
    const gaugeDrum = markNamedPart(makeMesh('relay_volt_gauge_drum', dialGeo, matBrass));
    gaugeDrum.position.set(-0.12 * S, L.deckTopY + L.housingH * 0.54, L.housingD * 0.5 + 0.022 * S);
    animGroup.add(gaugeDrum);
    dialGeo.dispose();

    const matGauge = makeCanvasDecal('mat_relay_volt_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.78, Math.PI * 2.22);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.85, Math.PI * 2.22);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6EEF7';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('KV', w * 0.5, h * 0.78, w * 0.5);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.77, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('relay_volt_gauge_face', gaugeDrum, matGauge, [L.rDial * 1.72, L.rDial * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const ledStrip = makeMesh('relay_status_bar', makeRoundedBox(0.16 * S, 0.042 * S, 0.024 * S, 0.008 * S, 1, 2.4), matArcGlow, false);
    ledStrip.position.set(0.13 * S, L.deckTopY + L.housingH * 0.62, L.housingD * 0.5 + 0.026 * S);
    const frontLatch = makeMesh('relay_front_latch', makeRoundedBox(0.15 * S, 0.075 * S, 0.032 * S, 0.009 * S, 1, 2.4), matCopper);
    frontLatch.position.set(0.13 * S, L.deckTopY + L.housingH * 0.45, L.housingD * 0.5 + 0.028 * S);
    animGroup.add(ledStrip, frontLatch);

    const finGeo = makeRoundedBox(0.64 * S, 0.030 * S, 0.078 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 5; i++) {
        const fin = makeMesh(`relay_rear_fin_${i + 1}`, finGeo, matTrim);
        fin.position.set(0, L.deckTopY + 0.14 * S + i * 0.095 * S, -L.housingD * 0.5 - 0.026 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearPlate = makeMesh('relay_rear_nameplate', makeRoundedBox(0.32 * S, 0.12 * S, 0.022 * S, 0.006 * S, 1, 2.4), matBrass);
    rearPlate.position.set(0, L.deckTopY + 0.065 * S, -L.housingD * 0.5 - 0.006 * S);
    animGroup.add(rearPlate);

    const matStencil = makeCanvasDecal('mat_relay_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HV-440KV', w * 0.5, h * 0.62, w * 0.82);
    }, { width: 256, height: 128, transparent: false });
    mountSurfaceDecal('relay_rear_hazard_decal', rearPlate, matStencil, [0.28 * S, 0.095 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.135 * S, 0.036 * S],
        [0.095 * S, 0.036 * S], [0.095 * S, 0.145 * S],
        [0.125 * S, 0.145 * S], [0.125 * S, 0.175 * S], [0, 0.175 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`relay_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTrim);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.housingW * 0.48), L.portY, 0);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    const breakerBox = markNamedPart(makeMesh(
        'relay_side_breaker_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.30 * S, 0.20 * S, 0.022 * S, 2, 2.4)),
        matHousing
    ));
    breakerBox.position.set(0.56 * S, L.deckTopY + 0.14 * S, 0.34 * S);
    animGroup.add(breakerBox);

    const leverStem = makeMesh('relay_breaker_stem', makeRoundedBox(0.032 * S, 0.14 * S, 0.032 * S, 0.007 * S, 1, 2.4), matBrass);
    leverStem.position.set(0.67 * S, L.deckTopY + 0.20 * S, 0.36 * S);
    leverStem.rotation.z = -0.35;
    const leverGrip = makeMesh('relay_breaker_grip', makeRoundedBox(0.068 * S, 0.048 * S, 0.068 * S, 0.016 * S, 2, 2.3), matBreaker);
    leverGrip.position.set(0.70 * S, L.deckTopY + 0.27 * S, 0.36 * S);
    animGroup.add(leverStem, leverGrip);

    const breakerConduit = makeMesh(
        'relay_breaker_conduit',
        makeTaperedTube([[0.56 * S, L.deckTopY + 0.24 * S, 0.26 * S], [0.54 * S, L.deckTopY + 0.28 * S, 0.12 * S], [0.40 * S, L.deckTopY + 0.28 * S, 0.10 * S]], 0.028 * S, 10, 8),
        matCopper
    );
    animGroup.add(breakerConduit);

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.035 * S], [0.046 * S, 0.055 * S], [0, 0.055 * S]], 12);
    const beaconBase = makeMesh('relay_beacon_base', beaconBaseGeo, matTrim);
    beaconBase.position.set(0.56 * S, L.deckTopY + 0.285 * S, 0.34 * S);
    beaconBaseGeo.dispose();
    const beaconBulb = makeMesh('relay_status_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matBeacon, false);
    beaconBulb.position.set(0.56 * S, L.deckTopY + 0.36 * S, 0.34 * S);
    animGroup.add(beaconBase, beaconBulb);

    const groundInsGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.052 * S, 0.05 * S], [0.066 * S, 0.08 * S],
        [0.046 * S, 0.13 * S], [0.056 * S, 0.16 * S], [0, 0.16 * S]
    ], 12);
    const groundIns = makeMesh('relay_ground_insulator', groundInsGeo, matCeramic);
    groundIns.position.set(-0.56 * S, L.deckTopY - 0.01 * S, -0.34 * S);
    groundInsGeo.dispose();
    const groundBus = makeMesh(
        'relay_ground_busbar',
        makeTaperedTube([[-0.38 * S, L.deckTopY + 0.26 * S, -0.26 * S], [-0.56 * S, L.deckTopY + 0.22 * S, -0.34 * S], [-0.56 * S, L.deckTopY + 0.13 * S, -0.34 * S]], 0.024 * S, 10, 8),
        matCopper
    );
    animGroup.add(groundIns, groundBus);

    const spireGroup = [];

    const collarGeo = makeLatheProfile([
        [0, -0.02 * S], [0.33 * S, -0.02 * S], [0.33 * S, 0.03 * S],
        [0.26 * S, 0.045 * S], [0.30 * S, 0.085 * S],
        [0.24 * S, 0.105 * S], [0.27 * S, 0.14 * S],
        [0.20 * S, L.collarH], [0, L.collarH]
    ], 20);
    const spireCollar = markNamedPart(makeMesh('relay_spire_collar', collarGeo, matCeramic));
    spireCollar.position.set(0, L.housingTopY - 0.01 * S, 0);
    animGroup.add(spireCollar);
    spireGroup.push(spireCollar);
    collarGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rRotor * 0.78, L.rRotor * 0.62, 0.45), 0.055 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('relay_commutator_cog', rotorCogGeo, matRotorBrass)));
    rotorCogGeo.dispose();

    const rotorHubGeo = makeLatheProfile([[0, -0.045 * S], [0.16 * S, -0.045 * S], [0.16 * S, 0.045 * S], [0, 0.045 * S]], 14);
    rotorPivot.add(makeMesh('relay_rotor_hub', rotorHubGeo, matRotorCopper));
    rotorHubGeo.dispose();

    const vaneGeo = makeRoundedBox(0.11 * S, 0.042 * S, 0.048 * S, 0.008 * S, 1, 2.4);
    for (let v = 0; v < 3; v++) {
        const ang = (v * Math.PI * 2) / 3;
        const vane = makeMesh(`relay_rotor_vane_${v + 1}`, vaneGeo, matRotorCopper);
        vane.position.set(Math.cos(ang) * (L.rRotor * 0.80), 0, Math.sin(ang) * (L.rRotor * 0.80));
        vane.rotation.y = -ang;
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    const plasmaGeo = makeLatheProfile([
        [0, 0], [L.rPlasma * 0.72, 0], [L.rPlasma * 0.72, L.spireH + 0.14 * S], [0, L.spireH + 0.14 * S]
    ], 14);
    const plasmaCore = markNamedPart(makeMesh('relay_plasma_core', plasmaGeo, matArcGlow, false));
    plasmaCore.position.set(0, L.spireStartY - 0.05 * S, 0);
    animGroup.add(plasmaCore);
    spireGroup.push(plasmaCore);
    plasmaGeo.dispose();

    const sleeveGeo = makeLatheProfile([
        [0, 0], [L.rPlasma * 1.18, 0], [L.rPlasma * 1.18, L.spireH + 0.10 * S], [0, L.spireH + 0.10 * S]
    ], 16);
    const plasmaSleeve = makeMesh('relay_plasma_sleeve', sleeveGeo, matGlass, false);
    plasmaSleeve.position.set(0, L.spireStartY - 0.03 * S, 0);
    animGroup.add(plasmaSleeve);
    sleeveGeo.dispose();

    const coilRingGeo = new THREE.TorusGeometry(L.rCoil, 0.042 * S, 10, 22);
    coilRingGeo.rotateX(Math.PI * 0.5);
    const spacerGeo = makeLatheProfile([[0, 0], [L.rCoil * 0.78, 0], [L.rCoil * 0.78, 0.036 * S], [0, 0.036 * S]], 14);
    for (let r = 0; r < L.coilRings; r++) {
        const ry = L.spireStartY + 0.05 * S + r * L.ringPitch;
        const ringScale = 1.0 - r * 0.035;
        const coilMesh = makeMesh(`relay_coil_ring_${r + 1}`, coilRingGeo, r % 2 === 0 ? matCopper : matBrass);
        coilMesh.position.set(0, ry, 0);
        coilMesh.scale.set(ringScale, 1, ringScale);
        animGroup.add(coilMesh);
        spireGroup.push(coilMesh);

        const spacer = makeMesh(`relay_coil_spacer_${r + 1}`, spacerGeo, matCeramic);
        spacer.position.set(0, ry - 0.045 * S, 0);
        animGroup.add(spacer);
    }
    coilRingGeo.dispose();
    spacerGeo.dispose();

    for (let s = 0; s < 3; s++) {
        const ang = (s * Math.PI * 2) / 3 + Math.PI / 6;
        const sx = Math.cos(ang) * (L.rCoil * 0.76);
        const sz = Math.sin(ang) * (L.rCoil * 0.76);
        makeStrutBetween(
            `relay_spire_tie_${s + 1}`,
            [sx, L.spireStartY - 0.02 * S, sz],
            [sx * 0.84, L.torusY - 0.02 * S, sz * 0.84],
            0.016 * S, matTrim, { embed: 0.015 * S, parent: animGroup }
        );
    }

    if (hasDischargeCrown) {
        const crownPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.crownRingY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const outerRingGeo = new THREE.TorusGeometry(L.rCrownRing, 0.024 * S, 8, 24);
        outerRingGeo.rotateX(Math.PI * 0.5);
        crownPivot.add(markNamedPart(makeMesh('relay_collector_ring', outerRingGeo, matRotorBrass)));
        outerRingGeo.dispose();

        const prongGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.016 * S, 0.11 * S], [0, 0.13 * S]], 8);
        const sparkTipGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
        for (let k = 0; k < 3; k++) {
            const ang = (k * Math.PI * 2) / 3;
            const px = Math.cos(ang) * L.rCrownRing;
            const pz = Math.sin(ang) * L.rCrownRing;
            makeStrutBetween(`relay_crown_spoke_${k + 1}`, [Math.cos(ang) * 0.10 * S, 0, Math.sin(ang) * 0.10 * S], [px, 0, pz], 0.015 * S, matRotorCopper, { embed: 0.012 * S, parent: crownPivot });

            const prong = makeMesh(`relay_electrode_${k + 1}`, prongGeo, matRotorCopper);
            prong.position.set(px, 0.01 * S, pz);
            prong.rotation.z = Math.cos(ang) * 0.36;
            prong.rotation.x = -Math.sin(ang) * 0.36;
            crownPivot.add(prong);

            const tip = makeMesh(`relay_electrode_spark_${k + 1}`, sparkTipGeo, matArcGlow, false);
            tip.position.set(px * 0.89, 0.12 * S, pz * 0.89);
            crownPivot.add(tip);
        }
        prongGeo.dispose();
        sparkTipGeo.dispose();
    }

    const torusGeo = new THREE.TorusGeometry(L.rTorus, L.rTorusTube, 12, 24);
    torusGeo.rotateX(Math.PI * 0.5);
    const torusCrown = markNamedPart(makeMesh('relay_torus_crown', torusGeo, matCopper));
    torusCrown.position.set(0, L.torusY, 0);
    animGroup.add(torusCrown);
    spireGroup.push(torusCrown);
    torusGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rTorus * 0.85, -0.04 * S],
        [L.rTorus * 0.72, 0.05 * S], [0.09 * S, 0.10 * S], [0, 0.12 * S]
    ], 16);
    const torusCap = makeMesh('relay_torus_cap', capGeo, matBrass);
    torusCap.position.set(0, L.torusY, 0);
    animGroup.add(torusCap);
    capGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.apexY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 30, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.2 }
    }));
    const apexOrb = markNamedPart(makeMesh('relay_apex_energy_orb', new THREE.OctahedronGeometry(0.068 * S, 1), matArcGlow, false));
    corePivot.add(apexOrb);

    if (hasCapacitorPods) {
        const podBaseGeo = makeLatheProfile([[0, 0], [L.rPod * 1.12, 0], [L.rPod * 1.05, 0.08 * S], [0, 0.08 * S]], 14);
        const podCoreGeo = makeLatheProfile([[0, 0], [L.rPod * 0.58, 0], [L.rPod * 0.58, L.podH * 0.72], [0, L.podH * 0.72]], 12);
        const podGlassGeo = makeLatheProfile([[0, 0], [L.rPod * 0.96, 0], [L.rPod * 0.96, L.podH * 0.74], [0, L.podH * 0.74]], 16);
        const podCapGeo = makeLatheProfile([
            [0, 0], [L.rPod * 1.10, 0], [L.rPod * 1.10, 0.045 * S],
            [L.rPod * 0.80, 0.08 * S], [L.rPod * 0.92, 0.11 * S],
            [L.rPod * 0.45, 0.145 * S], [0, 0.145 * S]
        ], 14);

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.podX;

            const podBase = makeMesh(`relay_cap_base_${side}`, podBaseGeo, matTrim);
            podBase.position.set(px, L.deckTopY - 0.01 * S, L.podZ);
            const podCore = makeMesh(`relay_cap_core_${side}`, podCoreGeo, matCopper);
            podCore.position.set(px, L.deckTopY + 0.06 * S, L.podZ);
            const podGlass = makeMesh(`relay_cap_glass_${side}`, podGlassGeo, matGlass, false);
            podGlass.position.set(px, L.deckTopY + 0.06 * S, L.podZ);
            const podCap = makeMesh(`relay_cap_insulator_${side}`, podCapGeo, matCeramic);
            podCap.position.set(px, L.deckTopY + 0.06 * S + L.podH * 0.72, L.podZ);
            animGroup.add(podBase, podCore, podGlass, podCap);
            baseGroup.push(podBase, podCap);

            const busCurve = makeTaperedTube([
                [px, L.deckTopY + 0.18 * S + L.podH * 0.72, L.podZ],
                [px * 0.88, L.housingTopY + 0.04 * S, L.podZ],
                [sgn * 0.34 * S, L.housingTopY - 0.08 * S, L.podZ]
            ], 0.024 * S, 10, 8);
            animGroup.add(makeMesh(`relay_cap_busbar_${side}`, busCurve, matBrass));
        }

        podBaseGeo.dispose();
        podCoreGeo.dispose();
        podGlassGeo.dispose();
        podCapGeo.dispose();
    }

    addSocket('port_a', animGroup, [-L.housingW * 0.48 - 0.175 * S, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.housingW * 0.48 + 0.175 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_emitter', corePivot, [0, 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });

    addAutoCollider(baseGroup, { name: 'col_relay_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(spireGroup, { name: 'col_relay_spire', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'mechanism' });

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