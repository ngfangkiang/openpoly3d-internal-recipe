// Asset: lightning_capacitor | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | High-Voltage Tesla Capacitor

export const meta = {
    id: 'lightning_capacitor',
    name: 'Lightning Capacitor',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_storage'],
    sceneTags: ['lightning', 'capacitor', 'tesla', 'coil', 'energy', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tesla_copper', options: ['tesla_copper', 'hazard_industrial', 'clean_volt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilRings: { type: 'number', group: 'proportion', default: 5, min: 3, max: 7, step: 1 },
        hasArcCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tesla Copper Core', values: { colorway: 'tesla_copper', accentColor: '', coilRings: 5, hasArcCrown: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 3-Ring Cell', values: { colorway: 'hazard_industrial', accentColor: '', coilRings: 3, hasArcCrown: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Overcharged 7-Ring Bank', values: { colorway: 'clean_volt', accentColor: '', coilRings: 7, hasArcCrown: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Arc Discharge', values: { colorway: 'tesla_copper', accentColor: '#00E5FF', coilRings: 6, hasArcCrown: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Capped Hazard Capacitor', values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', coilRings: 4, hasArcCrown: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arc_transformer_bank', 'tesla_relay_pylon', 'plasma_coolant_manifold', 'high_voltage_breaker_panel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tesla_copper', 'hazard_industrial', 'clean_volt'], 'tesla_copper');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilRings = clampInt(options.coilRings, 3, 7, 5);
    const hasArcCrown = options.hasArcCrown !== undefined ? Boolean(options.hasArcCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilRings, hasArcCrown, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tesla_copper: { housing: '#38404A', coil: '#D48A46', chrome: '#B8C4D0', ceramic: '#E8E3D5', base: '#252932', rubber: '#1F232A', glass: '#8FD3F4', glow: '#00E5FF' },
        hazard_industrial: { housing: '#434B56', coil: '#D4A24C', chrome: '#C2CCD6', ceramic: '#DCE2E8', base: '#22262E', rubber: '#1C2026', glass: '#9CE0FF', glow: '#FF9E2C' },
        clean_volt: { housing: '#2E5E54', coil: '#DCE4EC', chrome: '#C8D6E2', ceramic: '#F2F6FA', base: '#242A2E', rubber: '#1E2328', glass: '#A2E8FF', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.tesla_copper;
    const glowHex = resolveHex(accentColor, pal.glow);

    const chamberH = (0.64 + (coilRings - 3) * 0.085) * S;
    const baseH = 0.15 * S;
    const pedH = 0.34 * S;
    const collarH = 0.08 * S;
    const pedTopY = baseH + pedH;
    const chamberBotY = pedTopY + collarH * 0.65;
    const chamberTopY = chamberBotY + chamberH;
    const chamberMidY = (chamberBotY + chamberTopY) * 0.5;
    const topCapY = chamberTopY + collarH * 0.85;
    const topSocketY = hasArcCrown ? topCapY + 0.52 * S : topCapY + 0.16 * S;

    const L = strictLayout({
        S,
        coilRings,
        hasArcCrown,
        smooth: roleProfile.smoothness || 2.5,
        baseW: 1.24 * S,
        baseH,
        baseD: 1.10 * S,
        pedW: 0.90 * S,
        pedH,
        pedD: 0.82 * S,
        pedTopY,
        collarH,
        chamberH,
        chamberBotY,
        chamberTopY,
        chamberMidY,
        topCapY,
        topSocketY,
        rChamber: 0.31 * S,
        rCollar: 0.38 * S,
        rCoilOuter: 0.235 * S,
        rCore: 0.068 * S,
        rTieRing: 0.365 * S,
        portY: baseH + pedH * 0.52,
        portOutX: 0.62 * S
    });

    const matBase = makeMat('mat_cap_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
    const matRubber = makeMat('mat_cap_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber' });
    const matHousing = makeMat('mat_cap_housing', 'metal_hardware', { color: pal.housing, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matCeramic = makeMat('mat_cap_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.34, metalness: 0.04 });
    const matCoilRotor = makeMat('mat_cap_coil_rotor', 'metal_hardware', { color: pal.coil, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matCopperStatic = makeMat('mat_cap_copper_static', 'metal_hardware', { color: pal.coil, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matChrome = makeMat('mat_cap_chrome', 'metal_hardware', { color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92 });
    const matGlass = makeMat('mat_cap_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matCoreGlow = makeMat('mat_cap_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tesla_copper;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cap_base) matByName.mat_cap_base.color.set(p.base);
        if (matByName.mat_cap_rubber) matByName.mat_cap_rubber.color.set(p.rubber);
        if (matByName.mat_cap_housing) matByName.mat_cap_housing.color.set(p.housing);
        if (matByName.mat_cap_ceramic) matByName.mat_cap_ceramic.color.set(p.ceramic);
        if (matByName.mat_cap_coil_rotor) matByName.mat_cap_coil_rotor.color.set(p.coil);
        if (matByName.mat_cap_copper_static) matByName.mat_cap_copper_static.color.set(p.coil);
        if (matByName.mat_cap_chrome) matByName.mat_cap_chrome.color.set(p.chrome);
        if (matByName.mat_cap_glass) matByName.mat_cap_glass.color.set(p.glass);
        if (matByName.mat_cap_core_glow) {
            matByName.mat_cap_core_glow.color.set(g);
            setDayEmissive(matByName.mat_cap_core_glow, g, 0.35);
            setNightEmissive(matByName.mat_cap_core_glow, g, 1.65);
        }
    });

    // 1. Concrete Foundation Plinth, Corner Pads & Anchor Bolts
    const baseSlab = markNamedPart(makeMesh('cap_concrete_base', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, L.smooth), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const padGeo = makeRoundedBox(0.20 * S, 0.04 * S, 0.20 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.022 * S], [0.024 * S, 0.034 * S], [0, 0.034 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`cap_corner_pad_${tag}`, padGeo, matRubber);
            pad.position.set(sx * (L.baseW * 0.43), L.baseH + 0.014 * S, sz * (L.baseD * 0.42));
            animGroup.add(pad);

            const bolt = makeMesh(`cap_anchor_bolt_${tag}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.028 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    // 2. Stepped Lower Pedestal & Front Recessed Instrumentation Bay
    const pedestal = markNamedPart(makeMesh('cap_lower_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.035 * S, 2, L.smooth, 0.94)), matHousing));
    pedestal.position.set(0, L.baseH + L.pedH * 0.5 - 0.01 * S, 0);
    animGroup.add(pedestal);

    const frontBay = markNamedPart(makeMesh('cap_front_panel_bay', makeRecessedPanel(0.62 * S, 0.22 * S, 0.06 * S, 0.028 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' }), matHousing));
    frontBay.position.set(0, L.baseH + L.pedH * 0.50, L.pedD * 0.48 + 0.014 * S);
    animGroup.add(frontBay);

    // Circular Analog Kilovolt Gauge on Front-Left
    const gaugeHousingGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.032 * S], [0.086 * S, 0.042 * S], [0, 0.042 * S]], 16);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('cap_voltage_gauge_bezel', gaugeHousingGeo, matCopperStatic));
    gaugeHousing.position.set(-0.16 * S, L.baseH + L.pedH * 0.51, L.pedD * 0.48 + 0.016 * S);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_cap_kv_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.28, Math.PI * 0.08);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8F0F8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kV', w * 0.5, h * 0.78, w * 0.50);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.54);
        ctx2d.lineTo(w * 0.74, h * 0.26);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.54, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('cap_voltage_gauge_face', gaugeHousing, matGaugeDecal, [0.155 * S, 0.155 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Hazard Nameplate on Front-Right
    const plateHost = makeMesh('cap_hazard_plate', makeRoundedBox(0.24 * S, 0.13 * S, 0.022 * S, 0.006 * S, 1, 2.5), matHousing);
    plateHost.position.set(0.13 * S, L.baseH + L.pedH * 0.51, L.pedD * 0.48 + 0.024 * S);
    animGroup.add(plateHost);

    const matHazardDecal = makeCanvasDecal('mat_cap_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B830';
        ctx2d.fillRect(10, 10, w - 20, 46);
        ctx2d.fillStyle = '#181C22';
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 56, 10);
            ctx2d.lineTo(i * 56 + 26, 10);
            ctx2d.lineTo(i * 56 + 6, 56);
            ctx2d.lineTo(i * 56 - 20, 56);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HV-900', w * 0.5, h * 0.60, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('CAPACITOR', w * 0.5, h * 0.84, w - 48);
    }, { width: 512, height: 256, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('cap_hazard_decal', plateHost, matHazardDecal, [0.22 * S, 0.11 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Back-3/4 Polish: Rear Heatsink Fins & Grounding Busbar
    const finGeo = makeRoundedBox(0.60 * S, 0.026 * S, 0.065 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`cap_rear_fin_${f + 1}`, finGeo, matHousing);
        fin.position.set(0, L.baseH + 0.065 * S + f * 0.052 * S, -L.pedD * 0.49 - 0.015 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const groundBar = makeMesh('cap_rear_ground_bus', makeRoundedBox(0.08 * S, 0.24 * S, 0.036 * S, 0.008 * S, 1, 2.5), matCopperStatic);
    groundBar.position.set(0.34 * S, L.baseH + L.pedH * 0.48, -L.pedD * 0.49 - 0.008 * S);
    animGroup.add(groundBar);

    // Left & Right Flanged High-Voltage Conduit Ports
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.145 * S, 0], [0.145 * S, 0.036 * S],
        [0.112 * S, 0.042 * S], [0.112 * S, 0.145 * S],
        [0.148 * S, 0.150 * S], [0.148 * S, 0.185 * S], [0, 0.185 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`cap_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matHousing));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.pedW * 0.47), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Hero Asymmetry: Side Relay Box, Armored Conduit Cable & Status Beacon (-X, rear-offset outside rotor sweep)
    const relayBox = markNamedPart(makeMesh('cap_side_relay_box', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.28 * S, 0.24 * S, 0.022 * S, 2, L.smooth)), matHousing));
    relayBox.position.set(-L.pedW * 0.50 - 0.075 * S, L.baseH + 0.15 * S, -0.22 * S);
    animGroup.add(relayBox);

    const conduitPts = [
        [-L.pedW * 0.50 - 0.075 * S, L.baseH + 0.27 * S, -0.22 * S],
        [-L.pedW * 0.50 - 0.06 * S, L.pedTopY + 0.10 * S, -0.22 * S],
        [-L.rCollar * 0.85, L.pedTopY + 0.05 * S, -0.18 * S]
    ];
    const conduitCable = makeMesh('cap_relay_conduit', makeTaperedTube(conduitPts, [0.028 * S, 0.026 * S, 0.028 * S], 14, 8), matRubber);
    animGroup.add(conduitCable);

    const beaconBase = makeMesh('cap_beacon_base', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.028 * S], [0.038 * S, 0.042 * S], [0, 0.042 * S]], 10), matChrome);
    beaconBase.position.set(-L.pedW * 0.50 - 0.075 * S, L.baseH + 0.285 * S, -0.16 * S);
    const beaconDome = markNamedPart(makeMesh('cap_status_beacon', new THREE.SphereGeometry(0.044 * S, 10, 8), matCoreGlow, false));
    beaconDome.position.set(-L.pedW * 0.50 - 0.075 * S, L.baseH + 0.345 * S, -0.16 * S);
    animGroup.add(beaconBase, beaconDome);

    // 3. Lower & Upper Compression Collars + Containment Glass Chamber
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rCollar, 0], [L.rCollar, L.collarH * 0.55],
        [L.rCollar * 0.92, L.collarH], [0, L.collarH]
    ], 24);
    const lowerCollar = markNamedPart(makeMesh('cap_lower_collar', bakeConvexEdgeHighlight(collarGeo.clone()), matCopperStatic));
    lowerCollar.position.set(0, L.pedTopY - 0.015 * S, 0);
    animGroup.add(lowerCollar);

    const upperCollar = markNamedPart(makeMesh('cap_upper_collar', bakeConvexEdgeHighlight(collarGeo), matCopperStatic));
    upperCollar.position.set(0, L.chamberTopY - 0.012 * S, 0);
    animGroup.add(upperCollar);

    const glassGeo = makeLatheProfile([
        [0, 0], [L.rChamber, 0], [L.rChamber, L.chamberH], [0, L.chamberH]
    ], 24);
    const glassChamber = markNamedPart(makeMesh('cap_glass_chamber', glassGeo, matGlass, false));
    glassChamber.position.set(0, L.chamberBotY - 0.01 * S, 0);
    animGroup.add(glassChamber);

    // 4. Four External Vertical Tie-Rods with Ribbed Ceramic Insulators
    const insGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.056 * S, 0.022 * S], [0.036 * S, 0.044 * S],
        [0.056 * S, 0.066 * S], [0.036 * S, 0.088 * S], [0.056 * S, 0.110 * S],
        [0.042 * S, 0.132 * S], [0, 0.132 * S]
    ], 12);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * Math.PI * 0.5;
        const rx = Math.cos(ang) * L.rTieRing;
        const rz = Math.sin(ang) * L.rTieRing;
        makeStrutBetween(`cap_tie_rod_${i + 1}`, [rx, L.pedTopY, rz], [rx, L.topCapY, rz], 0.020 * S, matChrome, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });

        const insBot = makeMesh(`cap_insulator_bot_${i + 1}`, insGeo, matCeramic);
        insBot.position.set(rx, L.chamberBotY + 0.05 * S, rz);
        const insTop = makeMesh(`cap_insulator_top_${i + 1}`, insGeo, matCeramic);
        insTop.position.set(rx, L.chamberTopY - 0.18 * S, rz);
        animGroup.add(insBot, insTop);
    }
    insGeo.dispose();

    // 5. Central High-Voltage Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chamberMidY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const halfCoreH = L.chamberH * 0.46;
    const coreProfile = [
        [0, -halfCoreH],
        [L.rCore * 0.85, -halfCoreH],
        [L.rCore * 1.15, -halfCoreH * 0.55],
        [L.rCore * 0.72, -halfCoreH * 0.18],
        [L.rCore * 1.25, 0],
        [L.rCore * 0.72, halfCoreH * 0.18],
        [L.rCore * 1.15, halfCoreH * 0.55],
        [L.rCore * 0.85, halfCoreH],
        [0, halfCoreH]
    ];
    const coreRod = markNamedPart(makeMesh('cap_plasma_core_rod', makeLatheProfile(coreProfile, 14), matCoreGlow, false));
    corePivot.add(coreRod);

    // 6. Concentric Rotary Induction Coil Assembly (rotor_pivot with radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.chamberMidY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const ringGeo = new THREE.TorusGeometry(L.rCoilOuter, 0.022 * S, 8, 24);
    ringGeo.rotateX(Math.PI * 0.5);
    const coilSpan = L.chamberH * 0.74;
    for (let i = 0; i < L.coilRings; i++) {
        const u = L.coilRings > 1 ? i / (L.coilRings - 1) - 0.5 : 0;
        const ring = makeMesh(`cap_induction_ring_${i + 1}`, ringGeo, matCoilRotor);
        ring.position.set(0, u * coilSpan, 0);
        rotorPivot.add(ring);
    }
    ringGeo.dispose();

    // 3 Symmetric Vertical Collector Busbars & Upper/Lower Spider Gears inside rotor_pivot
    const busH = coilSpan + 0.06 * S;
    const busGeo = makeRoundedBox(0.028 * S, busH, 0.028 * S, 0.006 * S, 1, 2.5);
    for (let b = 0; b < 3; b++) {
        const ang = (b * Math.PI * 2) / 3;
        const bus = makeMesh(`cap_rotor_busbar_${b + 1}`, busGeo, matCoilRotor);
        bus.position.set(Math.cos(ang) * L.rCoilOuter, 0, Math.sin(ang) * L.rCoilOuter);
        bus.rotation.y = -ang;
        rotorPivot.add(bus);
    }
    busGeo.dispose();

    const spiderCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rCoilOuter * 0.96, L.rCoilOuter * 0.78, 0.45), 0.036 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }));
    spiderCogGeo.rotateX(Math.PI * 0.5);
    const botGear = markNamedPart(makeMesh('cap_rotor_gear_bot', spiderCogGeo, matCoilRotor));
    botGear.position.set(0, -coilSpan * 0.5 - 0.032 * S, 0);
    const topGear = markNamedPart(makeMesh('cap_rotor_gear_top', spiderCogGeo, matCoilRotor));
    topGear.position.set(0, coilSpan * 0.5 + 0.032 * S, 0);
    rotorPivot.add(botGear, topGear);
    spiderCogGeo.dispose();

    // 7. Upper Dome Cap & Conditional Tesla Arc Crown (hasArcCrown structure knob)
    const domeGeo = makeLatheProfile([
        [0, 0], [L.rCollar * 0.90, 0], [L.rCollar * 0.86, 0.045 * S],
        [L.rCollar * 0.62, 0.095 * S], [0, 0.110 * S]
    ], 20);
    const topDome = markNamedPart(makeMesh('cap_top_dome', domeGeo, matHousing));
    topDome.position.set(0, L.topCapY - 0.015 * S, 0);
    animGroup.add(topDome);

    if (L.hasArcCrown) {
        const neckGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.16 * S, 0.04 * S], [0.10 * S, 0.08 * S],
            [0.15 * S, 0.12 * S], [0.09 * S, 0.16 * S], [0.12 * S, 0.20 * S], [0, 0.20 * S]
        ], 16);
        const crownNeck = markNamedPart(makeMesh('cap_crown_insulator', neckGeo, matCeramic));
        crownNeck.position.set(0, L.topCapY + 0.08 * S, 0);
        animGroup.add(crownNeck);

        const torusGeo = new THREE.TorusGeometry(0.24 * S, 0.068 * S, 12, 24);
        torusGeo.rotateX(Math.PI * 0.5);
        const teslaTorus = markNamedPart(makeMesh('cap_tesla_torus', torusGeo, matChrome));
        teslaTorus.position.set(0, L.topCapY + 0.30 * S, 0);
        animGroup.add(teslaTorus);
        torusGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0, 0], [0.075 * S, 0], [0.095 * S, 0.06 * S], [0.085 * S, 0.13 * S], [0, 0.175 * S]
        ], 14);
        const finialOrb = markNamedPart(makeMesh('cap_finial_orb', finialGeo, matCopperStatic));
        finialOrb.position.set(0, L.topCapY + 0.32 * S, 0);
        animGroup.add(finialOrb);

        for (let p = 0; p < 3; p++) {
            const ang = (p * Math.PI * 2) / 3 + Math.PI / 6;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const prongPts = [
                [c * 0.22 * S, L.topCapY + 0.06 * S, s * 0.22 * S],
                [c * 0.33 * S, L.topCapY + 0.16 * S, s * 0.33 * S],
                [c * 0.31 * S, L.topCapY + 0.30 * S, s * 0.31 * S]
            ];
            const prong = makeMesh(`cap_discharge_prong_${p + 1}`, makeTaperedTube(prongPts, [0.022 * S, 0.018 * S, 0.011 * S], 10, 8), matCopperStatic);
            animGroup.add(prong);

            const arcGeo = makeLightningBoltGeo(
                [c * 0.29 * S, L.topCapY + 0.30 * S, s * 0.29 * S],
                [c * 0.06 * S, L.topCapY + 0.44 * S, s * 0.06 * S],
                { segments: 8, jaggedness: 0.032 * S, radius: 0.008 * S, branches: 1, seed: 101 + p * 37, vfxFadeEnds: true }
            );
            const arcMesh = makeMesh(`cap_crown_arc_${p + 1}`, arcGeo, matCoreGlow, false);
            arcMesh.userData.allowFloat = true;
            animGroup.add(arcMesh);
        }

        // Internal crackling arcs inside containment chamber
        for (let a = 0; a < 2; a++) {
            const ang = a * Math.PI + 0.45;
            const innerArcGeo = makeLightningBoltGeo(
                [0, L.chamberMidY - L.chamberH * 0.25, 0],
                [Math.cos(ang) * L.rCoilOuter * 0.92, L.chamberMidY + L.chamberH * 0.20, Math.sin(ang) * L.rCoilOuter * 0.92],
                { segments: 7, jaggedness: 0.028 * S, radius: 0.007 * S, branches: 0, seed: 311 + a * 53, vfxFadeEnds: true }
            );
            const innerArc = makeMesh(`cap_inner_arc_${a + 1}`, innerArcGeo, matCoreGlow, false);
            innerArc.userData.allowFloat = true;
            animGroup.add(innerArc);
        }
    } else {
        const capNutGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.045 * S], [0.095 * S, 0.068 * S], [0, 0.068 * S]], 6);
        const capNut = markNamedPart(makeMesh('cap_flat_vent_cap', capNutGeo, matChrome));
        capNut.position.set(0, L.topCapY + 0.08 * S, 0);
        animGroup.add(capNut);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portOutX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portOutX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_discharge_fx', animGroup, [0, L.topSocketY, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([baseSlab, pedestal, relayBox], { name: 'col_cap_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([glassChamber, topDome], { name: 'col_cap_chamber', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });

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