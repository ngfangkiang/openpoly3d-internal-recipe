// Asset: planetary_shield_emitter | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Planetary Shield Emitter (16C_precision_machinery · rotary_mechanism)
// Concentric Y-rotor + energy core + counter-rotating gyro rings + radial emitter pylons + side telemetry mast

export const meta = {
    id: 'planetary_shield_emitter',
    name: 'Planetary Shield Emitter',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'energy_emitter', 'pipe_ports'],
    sceneTags: ['planetary', 'shield', 'emitter', 'scifi', 'space', 'generator', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_slate', options: ['orbital_slate', 'aegis_gold', 'cryo_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pylonCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasGyroRings: { type: 'boolean', group: 'structure', default: true },
        hasTelemetryMast: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Slate Emitter',
            values: { colorway: 'orbital_slate', accentColor: '', pylonCount: 4, hasGyroRings: true, hasTelemetryMast: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Tri-Pylon Unit',
            values: { colorway: 'cryo_cobalt', accentColor: '', pylonCount: 3, hasGyroRings: false, hasTelemetryMast: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Hex-Pylon Citadel',
            values: { colorway: 'aegis_gold', accentColor: '', pylonCount: 6, hasGyroRings: true, hasTelemetryMast: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Active Shield',
            values: { colorway: 'orbital_slate', accentColor: '#00E5FF', pylonCount: 4, hasGyroRings: true, hasTelemetryMast: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Penta-Pylon Core Array',
            values: { colorway: 'aegis_gold', accentColor: '#FF9E2C', pylonCount: 5, hasGyroRings: true, hasTelemetryMast: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_comms_relay', 'fusion_reactor_core', 'automated_defense_turret', 'cryo_coolant_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_slate', 'aegis_gold', 'cryo_cobalt'], 'orbital_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pylonCount = clampInt(options.pylonCount, 3, 6, 4);
    const hasGyroRings = options.hasGyroRings !== undefined ? Boolean(options.hasGyroRings) : true;
    const hasTelemetryMast = options.hasTelemetryMast !== undefined ? Boolean(options.hasTelemetryMast) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pylonCount, hasGyroRings, hasTelemetryMast, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_slate: { base: '#252A33', hull: '#3B4452', armor: '#68768A', metal: '#B8C4D0', glow: '#00E5FF' },
        aegis_gold: { base: '#26242A', hull: '#383C46', armor: '#C99846', metal: '#DCE4EC', glow: '#FF9E2C' },
        cryo_cobalt: { base: '#1E2733', hull: '#2C466B', armor: '#8FAAC4', metal: '#D0DCE8', glow: '#38F2FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pylonCount,
        rBase: 0.90 * S,
        baseH: 0.18 * S,
        rDeck: 0.78 * S,
        deckH: 0.14 * S,
        pedestalBotY: 0.30 * S,
        pedestalTopY: 0.88 * S,
        rPedestal: 0.44 * S,
        rotorY: 0.94 * S,
        rRotor: 0.34 * S,
        coreY: 1.50 * S,
        rCore: 0.14 * S,
        rGlass: 0.21 * S,
        rInnerRing: 0.30 * S,
        rOuterRing: 0.42 * S,
        crownY: 1.98 * S,
        rCrown: 0.56 * S,
        portY: 0.56 * S,
        portX: 0.62 * S,
        rGauge: 0.095 * S,
        mastX: 0.76 * S,
        mastZ: -0.44 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matBase = makeMat('mat_emitter_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matHull = makeMat('mat_emitter_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matArmor = makeMat('mat_emitter_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.76, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_emitter_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotorY = makeMat('mat_emitter_rotor_y', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRingX = makeMat('mat_emitter_ring_x', 'metal_hardware', {
        color: pal.armor, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_emitter_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_emitter_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matConsoleDecal = makeCanvasDecal('mat_emitter_console', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.30, h * 0.52, h * 0.30, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.30, h * 0.52, h * 0.30, h * 0.12, 0, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.30, h * 0.52, h * 0.12, h * 0.30, 0, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('AEGIS GRID', w * 0.52, h * 0.30, w * 0.42);
        ctx2d.font = '20px monospace';
        ctx2d.fillText('FLUX 98.4%', w * 0.52, h * 0.52, w * 0.42);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 5 ? glowHex : '#2A3A4A';
            ctx2d.fillRect(w * 0.52 + i * 32, h * 0.64, 24, 34);
        }
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_emitter_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 0.75, Math.PI * 1.95);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_emitter_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = 0; i < 6; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h * 0.22);
            ctx2d.lineTo(i * 44 + 22, h * 0.22);
            ctx2d.lineTo(i * 44 + 8, 0);
            ctx2d.lineTo(i * 44 - 14, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('HV-SHIELD 04', 16, h * 0.74, w - 32);
    }, { width: 256, height: 128 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_emitter_base) matByName.mat_emitter_base.color.set(p.base);
        if (matByName.mat_emitter_hull) matByName.mat_emitter_hull.color.set(p.hull);
        if (matByName.mat_emitter_armor) matByName.mat_emitter_armor.color.set(p.armor);
        if (matByName.mat_emitter_metal) matByName.mat_emitter_metal.color.set(p.metal);
        if (matByName.mat_emitter_rotor_y) matByName.mat_emitter_rotor_y.color.set(p.metal);
        if (matByName.mat_emitter_ring_x) matByName.mat_emitter_ring_x.color.set(p.armor);
        if (matByName.mat_emitter_glow) {
            matByName.mat_emitter_glow.color.set(g);
            setDayEmissive(matByName.mat_emitter_glow, g, 0.38);
            setNightEmissive(matByName.mat_emitter_glow, g, 1.55);
        }
        if (matByName.mat_emitter_console) {
            setDayEmissive(matByName.mat_emitter_console, g, 0.30);
            setNightEmissive(matByName.mat_emitter_console, g, 1.25);
        }
        if (matByName.mat_emitter_gauge) {
            setDayEmissive(matByName.mat_emitter_gauge, g, 0.25);
            setNightEmissive(matByName.mat_emitter_gauge, g, 1.15);
        }
    });

    // 1. Octagonal Foundation Plinth & Stepped Deck
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(a) * L.rBase, Math.sin(a) * L.rBase]);
    }
    const baseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.baseH, 0.024 * S, { axis: 'y', bevelSegments: 2 }));
    const baseSlab = markNamedPart(makeMesh('emitter_foundation_base', baseGeo, matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);
    baseGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rDeck, 0], [L.rDeck, L.deckH * 0.55], [L.rDeck - 0.06 * S, L.deckH], [0, L.deckH]
    ], 16));
    const deckRing = markNamedPart(makeMesh('emitter_armored_deck', deckGeo, matHull));
    deckRing.position.set(0, L.baseH - 0.01 * S, 0);
    animGroup.add(deckRing);
    deckGeo.dispose();

    const footPadGeo = makeRoundedBox(0.24 * S, 0.10 * S, 0.28 * S, 0.02 * S, 2, L.smoothness);
    const boltGeo = makeRoundedBox(0.055 * S, 0.04 * S, 0.055 * S, 0.01 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = (i + 0.5) * (Math.PI * 0.5);
        const fx = Math.cos(a) * (L.rBase * 0.86);
        const fz = Math.sin(a) * (L.rBase * 0.86);
        const pad = makeMesh(`emitter_anchor_pad_${i + 1}`, footPadGeo, matArmor);
        pad.position.set(fx, 0.05 * S, fz);
        pad.rotation.y = -a + Math.PI * 0.5;
        animGroup.add(pad);
        const bolt = makeMesh(`emitter_anchor_bolt_${i + 1}`, boltGeo, matMetal);
        bolt.position.set(fx, 0.11 * S, fz);
        bolt.rotation.y = -a;
        animGroup.add(bolt);
    }
    footPadGeo.dispose();
    boltGeo.dispose();

    // 2. Central Reactor Pedestal, Front Control Console, Gauge & Rear Cooling Array
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPedestal + 0.08 * S, 0], [L.rPedestal + 0.05 * S, 0.14 * S],
        [L.rPedestal, 0.24 * S], [L.rPedestal - 0.03 * S, 0.46 * S],
        [L.rPedestal + 0.02 * S, 0.54 * S], [L.rPedestal - 0.02 * S, 0.59 * S], [0, 0.59 * S]
    ], 16));
    const pedestal = markNamedPart(makeMesh('emitter_reactor_pedestal', pedGeo, matHull));
    pedestal.position.set(0, L.pedestalBotY, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const consoleHousing = markNamedPart(makeMesh(
        'emitter_control_console',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.42 * S, 0.28 * S, 0.14 * S, 0.032 * S, 0.028 * S, 0.012 * S, { upAxis: '+z' })),
        matArmor
    ));
    consoleHousing.position.set(-0.04 * S, 0.58 * S, L.rPedestal + 0.04 * S);
    animGroup.add(consoleHousing);
    mountSurfaceDecal('emitter_console_screen', consoleHousing, matConsoleDecal, [0.32 * S, 0.18 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.028 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const pipGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    for (const [idx, sx] of [-0.15 * S, -0.09 * S].entries()) {
        const pip = makeMesh(`emitter_console_pip_${idx + 1}`, pipGeo, matGlow, false);
        pip.position.set(-0.04 * S + sx, 0.74 * S, L.rPedestal + 0.08 * S);
        animGroup.add(pip);
    }
    pipGeo.dispose();

    const gaugeGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.08 * S], [L.rGauge * 0.88, 0.095 * S], [0, 0.095 * S]
    ], 14);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('emitter_flux_gauge_body', gaugeGeo, matMetal));
    gaugeBody.position.set(0.28 * S, 0.58 * S, L.rPedestal - 0.02 * S);
    animGroup.add(gaugeBody);
    gaugeGeo.dispose();
    mountSurfaceDecal('emitter_flux_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.56, L.rGauge * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const rearPlate = markNamedPart(makeMesh(
        'emitter_rear_service_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, 0.12 * S, 0.02 * S, 2, L.smoothness)),
        matArmor
    ));
    rearPlate.position.set(0, 0.58 * S, -(L.rPedestal + 0.02 * S));
    animGroup.add(rearPlate);
    mountSurfaceDecal('emitter_rear_stencil', rearPlate, matStencilDecal, [0.34 * S, 0.16 * S], {
        face: '-z', offsetUV: [0, 0.10 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const finGeo = makeRoundedBox(0.36 * S, 0.026 * S, 0.06 * S, 0.007 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`emitter_rear_fin_${f + 1}`, finGeo, matHull);
        fin.position.set(0, 0.40 * S + f * 0.055 * S, -(L.rPedestal + 0.09 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.072 * S, 0.04 * S], [0.072 * S, 0.28 * S], [0.055 * S, 0.32 * S], [0, 0.32 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`emitter_rear_capacitor_${sgn > 0 ? 'l' : 'r'}`, capGeo, matMetal);
        cap.position.set(sgn * 0.30 * S, L.pedestalBotY + 0.04 * S, -(L.rPedestal - 0.04 * S));
        animGroup.add(cap);
    }
    capGeo.dispose();

    // 3. Flanged Side Pipe Ports & Armored Power Conduits
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.04 * S], [0.115 * S, 0.04 * S],
        [0.115 * S, 0.18 * S], [0.14 * S, 0.18 * S], [0.14 * S, 0.21 * S], [0, 0.21 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`emitter_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPedestal - 0.02 * S), L.portY, 0);
        animGroup.add(port);

        const cablePts = [
            [sgn * 0.52 * S, L.baseH + 0.06 * S, 0.14 * S],
            [sgn * 0.58 * S, L.baseH + 0.30 * S, 0.16 * S],
            [sgn * 0.48 * S, 0.76 * S, 0.10 * S],
            [sgn * 0.36 * S, 0.84 * S, 0.06 * S]
        ];
        const cableGeo = makeTaperedTube(cablePts, [0.036 * S, 0.032 * S, 0.030 * S, 0.028 * S], 12, 8);
        animGroup.add(makeMesh(`emitter_power_cable_${sgn > 0 ? 'l' : 'r'}`, cableGeo, matHull));
        cableGeo.dispose();
    }
    flangeGeo.dispose();

    // 4. Radial Emitter Pylons & Upper Field-Focusing Crown Ring
    const pylonProfile = [
        [0.48 * S, 0.24 * S],
        [0.72 * S, 0.24 * S],
        [0.78 * S, 0.74 * S],
        [0.75 * S, 1.38 * S],
        [0.64 * S, 2.02 * S],
        [0.52 * S, 2.02 * S],
        [0.57 * S, 1.44 * S],
        [0.58 * S, 0.88 * S],
        [0.48 * S, 0.56 * S]
    ];
    const pylonBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pylonProfile, 0.13 * S, 0.016 * S, { axis: 'x', bevelSegments: 2 }));
    const railGeo = makeRoundedBox(0.065 * S, 0.54 * S, 0.045 * S, 0.01 * S, 1, 2.5);
    const coilGeo = makeRoundedBox(0.05 * S, 0.26 * S, 0.032 * S, 0.008 * S, 1, 2.5);

    for (let i = 0; i < L.pylonCount; i++) {
        const ang = (i / L.pylonCount) * Math.PI * 2 + Math.PI / L.pylonCount;
        const pylonGrp = new THREE.Group();
        pylonGrp.name = `emitter_pylon_grp_${i + 1}`;
        pylonGrp.rotation.y = ang;

        const body = makeMesh(`emitter_pylon_body_${i + 1}`, pylonBodyGeo, matArmor);
        pylonGrp.add(body);

        const rail = makeMesh(`emitter_pylon_rail_${i + 1}`, railGeo, matMetal);
        rail.position.set(0, 1.48 * S, 0.55 * S);
        rail.rotation.x = 0.08;
        pylonGrp.add(rail);

        const coil = makeMesh(`emitter_pylon_coil_${i + 1}`, coilGeo, matGlow, false);
        coil.position.set(0, 1.76 * S, 0.53 * S);
        coil.rotation.x = 0.10;
        pylonGrp.add(coil);

        animGroup.add(pylonGrp);
    }
    pylonBodyGeo.dispose();
    railGeo.dispose();
    coilGeo.dispose();

    const crownGeo = new THREE.TorusGeometry(L.rCrown, 0.042 * S, 10, 28);
    crownGeo.rotateX(Math.PI * 0.5);
    const crownRing = markNamedPart(makeMesh('emitter_crown_collector', crownGeo, matHull));
    crownRing.position.set(0, L.crownY, 0);
    animGroup.add(crownRing);
    crownGeo.dispose();

    // 5. Concentric Y-Axis Emitter Turbine Rotor
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rRotor, L.rRotor * 0.82, 0.48), 0.085 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('emitter_rotor_gear', rotorGearGeo, matRotorY)));
    rotorGearGeo.dispose();

    const rotorHubGeo = makeLatheProfile([
        [0, -0.07 * S], [0.16 * S, -0.07 * S], [0.18 * S, 0.02 * S], [0.12 * S, 0.09 * S], [0, 0.09 * S]
    ], 14);
    rotorPivot.add(makeMesh('emitter_rotor_hub', rotorHubGeo, matHull));
    rotorHubGeo.dispose();

    const vaneGeo = makeRoundedBox(0.055 * S, 0.07 * S, 0.18 * S, 0.01 * S, 1, 2.5);
    for (let v = 0; v < 3; v++) {
        const va = (v / 3) * Math.PI * 2;
        const vane = makeMesh(`emitter_rotor_vane_${v + 1}`, vaneGeo, matRotorY);
        vane.position.set(Math.sin(va) * 0.22 * S, 0.06 * S, Math.cos(va) * 0.22 * S);
        vane.rotation.y = va;
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    // 6. Standard Energy Core Node (`core_pivot`)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.035 * S, bobHz: 0.8 }
    }));

    const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0));
    crystalGeo.scale(1.0, 1.35, 1.0);
    const coreCrystal = markNamedPart(makeMesh('emitter_energy_core', crystalGeo, matGlow, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);
    crystalGeo.dispose();

    const glassGeo = new THREE.SphereGeometry(L.rGlass, 18, 14);
    const coreGlass = markNamedPart(makeMesh('emitter_core_containment_lens', glassGeo, matGlass, false));
    coreGlass.userData.allowFloat = true;
    corePivot.add(coreGlass);
    glassGeo.dispose();

    const polarCapGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.065 * S, 0.05 * S], [0.025 * S, 0.075 * S], [0, 0.075 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`emitter_core_cap_${sgn > 0 ? 'top' : 'bot'}`, polarCapGeo, matRotorY);
        cap.position.set(0, sgn * (L.rGlass - 0.015 * S), 0);
        if (sgn < 0) cap.rotation.x = Math.PI;
        cap.userData.allowFloat = true;
        corePivot.add(cap);
    }
    polarCapGeo.dispose();

    // 7. Optional Counter-Rotating Gyroscopic Containment Rings
    if (hasGyroRings) {
        const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const outerTorusGeo = new THREE.TorusGeometry(L.rOuterRing, 0.026 * S, 10, 28);
        outerTorusGeo.rotateX(Math.PI * 0.5);
        const outerRingMesh = markNamedPart(makeMesh('emitter_gyro_ring_outer', outerTorusGeo, matRotorY));
        outerRingMesh.userData.allowFloat = true;
        ringOuterPivot.add(outerRingMesh);
        outerTorusGeo.dispose();

        const nodeGeo = makeRoundedBox(0.065 * S, 0.065 * S, 0.065 * S, 0.012 * S, 1, 2.5);
        for (let n = 0; n < 4; n++) {
            const na = n * Math.PI * 0.5;
            const node = makeMesh(`emitter_gyro_node_${n + 1}`, nodeGeo, matHull);
            node.position.set(Math.cos(na) * L.rOuterRing, 0, Math.sin(na) * L.rOuterRing);
            node.userData.allowFloat = true;
            ringOuterPivot.add(node);
        }
        nodeGeo.dispose();

        const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: -28, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const innerTorusGeo = new THREE.TorusGeometry(L.rInnerRing, 0.021 * S, 10, 24);
        innerTorusGeo.rotateY(Math.PI * 0.5);
        const innerRingMesh = markNamedPart(makeMesh('emitter_gyro_ring_inner', innerTorusGeo, matRingX));
        innerRingMesh.userData.allowFloat = true;
        ringInnerPivot.add(innerRingMesh);
        innerTorusGeo.dispose();

        const pinGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.018 * S, 0.055 * S], [0, 0.055 * S]], 8);
        for (const sgn of [-1, 1]) {
            const pin = makeMesh(`emitter_gyro_pin_${sgn > 0 ? 'top' : 'bot'}`, pinGeo, matGlow, false);
            pin.position.set(0, sgn * (L.rInnerRing - 0.01 * S), 0);
            if (sgn < 0) pin.rotation.x = Math.PI;
            pin.userData.allowFloat = true;
            ringInnerPivot.add(pin);
        }
        pinGeo.dispose();
    }

    // 8. Hero Asymmetry: Side Telemetry Relay Mast (Strictly Outside Sweep Cylinder)
    if (hasTelemetryMast) {
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.02 * S, 2, L.smoothness));
        const mastBracket = markNamedPart(makeMesh('emitter_mast_bracket', bracketGeo, matHull));
        mastBracket.position.set(L.mastX, L.baseH * 0.72, L.mastZ);
        animGroup.add(mastBracket);
        bracketGeo.dispose();

        makeStrutBetween(
            'emitter_mast_brace',
            [L.mastX - 0.24 * S, L.baseH + 0.04 * S, L.mastZ + 0.14 * S],
            [L.mastX, L.baseH + 0.34 * S, L.mastZ],
            [0.026 * S, 0.022 * S],
            matMetal,
            { embed: 0.02 * S, parent: animGroup }
        );

        const mastGeo = makeLatheProfile([
            [0, 0], [0.055 * S, 0], [0.044 * S, 0.45 * S], [0.032 * S, 1.05 * S], [0.024 * S, 1.38 * S], [0, 1.38 * S]
        ], 10);
        const mastPole = markNamedPart(makeMesh('emitter_telemetry_mast', mastGeo, matMetal));
        mastPole.position.set(L.mastX, L.baseH * 0.78, L.mastZ);
        animGroup.add(mastPole);
        mastGeo.dispose();

        const relayBox = makeMesh('emitter_relay_box', makeRoundedBox(0.14 * S, 0.18 * S, 0.12 * S, 0.018 * S, 2, L.smoothness), matArmor);
        relayBox.position.set(L.mastX, L.baseH + 0.64 * S, L.mastZ);
        animGroup.add(relayBox);

        const dishGeo = makeLatheProfile([
            [0, 0], [0.06 * S, 0.012 * S], [0.13 * S, 0.05 * S], [0.16 * S, 0.095 * S],
            [0.148 * S, 0.105 * S], [0.09 * S, 0.045 * S], [0, 0.02 * S]
        ], 16);
        const dish = markNamedPart(makeMesh('emitter_relay_dish', dishGeo, matMetal));
        dish.position.set(L.mastX, L.baseH + 1.14 * S, L.mastZ + 0.04 * S);
        dish.rotation.set(0.68, 0.35, -0.25);
        animGroup.add(dish);
        dishGeo.dispose();

        const beacon = makeMesh('emitter_mast_beacon', new THREE.SphereGeometry(0.032 * S, 8, 6), matGlow, false);
        beacon.position.set(L.mastX, L.baseH + 1.54 * S, L.mastZ);
        animGroup.add(beacon);
    }

    // 9. Standard Sockets & Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_emitter', corePivot, [0, L.rGlass + 0.06 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([baseSlab, deckRing, pedestal], { name: 'col_emitter_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([crownRing, coreGlass], { name: 'col_emitter_tower', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });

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