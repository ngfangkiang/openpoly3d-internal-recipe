// Asset: rotating_signal_jammer_tower | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'rotating_signal_jammer_tower',
    name: 'Rotating Signal Jammer Tower',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'signal_jammer'],
    sceneTags: ['jammer', 'tower', 'radar', 'antenna', 'scifi', 'electronic_warfare', 'rotary', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_slate', options: ['tactical_slate', 'orbital_white', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        emitterCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasShieldCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Slate Quad-Array',
            values: { colorway: 'tactical_slate', accentColor: '', towerHeight: 1.0, emitterCount: 4, hasShieldCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Dual-Emitter',
            values: { colorway: 'hazard_amber', accentColor: '', towerHeight: 0.85, emitterCount: 2, hasShieldCage: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Orbital Hex-Jammer',
            values: { colorway: 'orbital_white', accentColor: '', towerHeight: 1.25, emitterCount: 6, hasShieldCage: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Jammer',
            values: { colorway: 'tactical_slate', accentColor: '#00E5FF', towerHeight: 1.05, emitterCount: 4, hasShieldCage: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Tri-Array Radome',
            values: { colorway: 'orbital_white', accentColor: '#FF3B6B', towerHeight: 0.95, emitterCount: 3, hasShieldCage: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_comms_relay_dish', 'emp_capacitor_pylon', 'industrial_power_conduit', 'perimeter_sensor_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_slate', 'orbital_white', 'hazard_amber'], 'tactical_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 0.85, 1.25, 1.0);
    const emitterCount = clampInt(options.emitterCount, 2, 6, 4);
    const hasShieldCage = options.hasShieldCage !== undefined ? Boolean(options.hasShieldCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, emitterCount, hasShieldCage, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_slate: { housing: '#3B4552', trim: '#252C36', metal: '#B8C4D0', brass: '#D4A24C', base: '#2B3038', glow: '#00E5FF' },
        orbital_white: { housing: '#DCE4EC', trim: '#384352', metal: '#9AA8B8', brass: '#D4A24C', base: '#343B44', glow: '#FF3B6B' },
        hazard_amber: { housing: '#C98A2E', trim: '#2B3038', metal: '#B8C4D0', brass: '#E2B659', base: '#252930', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.16 * S;
    const plinthH = 0.10 * S;
    const plinthTopY = baseH + plinthH - 0.01 * S;
    const pedestalH = 0.72 * S;
    const pedestalTopY = plinthTopY + pedestalH - 0.02 * S;
    const pylonH = 0.92 * S * towerHeight;
    const slewY = pedestalTopY + pylonH;

    const L = strictLayout({
        S,
        towerHeight,
        emitterCount,
        hasShieldCage,
        baseW: 1.48 * S,
        baseH,
        baseD: 1.48 * S,
        plinthW: 1.18 * S,
        plinthH,
        plinthTopY,
        pedestalW: 0.92 * S,
        pedestalH,
        pedestalD: 0.92 * S,
        pedestalMidY: plinthTopY + pedestalH * 0.5 - 0.02 * S,
        pedestalTopY,
        pylonH,
        rPylon: 0.17 * S,
        slewY,
        rSlew: 0.38 * S,
        rotorBaseY: slewY + 0.06 * S,
        rotorH: 0.88 * S,
        rDeck: 0.42 * S,
        rDrum: 0.32 * S,
        rCore: 0.13 * S,
        rGlass: 0.24 * S,
        rEmitterOuter: 0.56 * S,
        rCageArch: 0.67 * S,
        portX: 0.62 * S,
        portY: plinthTopY + 0.34 * S
    });

    const matBase = makeMat('mat_jammer_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
    const matHousing = makeMat('mat_jammer_housing', 'primary_surface', { color: pal.housing, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.72, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_jammer_trim', 'secondary_trim', { color: pal.trim, roughness: 0.40, metalness: 0.46, hdrMetalness: 0.80 });
    const matMetal = makeMat('mat_jammer_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matRotorHousing = makeMat('mat_rotor_housing', 'primary_surface', { color: pal.housing, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.74, aoAxis: 'radial_y', microKind: 'panel_lines' });
    const matRotorMetal = makeMat('mat_rotor_metal', 'metal_hardware', { color: pal.metal, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matRotorBrass = makeMat('mat_rotor_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y' });
    const matRotorTrim = makeMat('mat_rotor_trim', 'secondary_trim', { color: pal.trim, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82, aoAxis: 'radial_y' });
    const matGlass = makeMat('mat_jammer_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_jammer_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_jammer_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D141D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E3448';
        ctx2d.lineWidth = 2;
        for (let i = 1; i < 6; i++) {
            ctx2d.beginPath(); ctx2d.moveTo(0, (h * i) / 6); ctx2d.lineTo(w, (h * i) / 6); ctx2d.stroke();
            ctx2d.beginPath(); ctx2d.moveTo((w * i) / 6, 0); ctx2d.lineTo((w * i) / 6, h); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        for (let x = 16; x <= w - 16; x += 12) {
            const u = (x - 16) / (w - 32);
            const y = h * 0.56 - Math.sin(u * Math.PI * 6) * (h * 0.22) * Math.sin(u * Math.PI);
            if (x === 16) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('EW-JAM // RF LOCK', 18, 36, w - 36);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 18px monospace';
        ctx2d.fillText('FREQ 2.4-5.8 GHz', 18, h - 18, w - 36);
    }, {
        width: 256, height: 192, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_jammer_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.5, 0.6); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_jammer_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#E2A829';
        ctx2d.fillRect(8, 12, w - 16, h - 24);
        ctx2d.fillStyle = '#1B2028';
        for (let i = -h; i < w + h; i += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 12); ctx2d.lineTo(i + 18, 12);
            ctx2d.lineTo(i - 10, h - 12); ctx2d.lineTo(i - 28, h - 12);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(28, h * 0.30, w - 56, h * 0.40);
        ctx2d.fillStyle = '#F5C443';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RF HAZARD', w * 0.5, h * 0.58, w - 68);
    }, { width: 256, height: 128, roughness: 0.58, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_jammer_base) matByName.mat_jammer_base.color.set(p.base);
        if (matByName.mat_jammer_housing) matByName.mat_jammer_housing.color.set(p.housing);
        if (matByName.mat_jammer_trim) matByName.mat_jammer_trim.color.set(p.trim);
        if (matByName.mat_jammer_metal) matByName.mat_jammer_metal.color.set(p.metal);
        if (matByName.mat_rotor_housing) matByName.mat_rotor_housing.color.set(p.housing);
        if (matByName.mat_rotor_metal) matByName.mat_rotor_metal.color.set(p.metal);
        if (matByName.mat_rotor_brass) matByName.mat_rotor_brass.color.set(p.brass);
        if (matByName.mat_rotor_trim) matByName.mat_rotor_trim.color.set(p.trim);
        if (matByName.mat_jammer_glow) {
            matByName.mat_jammer_glow.color.set(g);
            setDayEmissive(matByName.mat_jammer_glow, g, 0.35);
            setNightEmissive(matByName.mat_jammer_glow, g, 1.55);
        }
        if (matByName.mat_jammer_screen) {
            setDayEmissive(matByName.mat_jammer_screen, g, 0.25);
            setNightEmissive(matByName.mat_jammer_screen, g, 1.15);
        }
        if (matByName.mat_jammer_gauge) {
            setDayEmissive(matByName.mat_jammer_gauge, g, 0.20);
            setNightEmissive(matByName.mat_jammer_gauge, g, 0.95);
        }
    });

    // ---- 1. Static Armored Foundation & Power Pedestal ----
    const baseSlab = markNamedPart(makeMesh(
        'jammer_base_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, 2.5)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const upperPlinth = markNamedPart(makeMesh(
        'jammer_upper_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.025 * S, 2, 2.5, 0.92)),
        matTrim
    ));
    upperPlinth.position.set(0, L.baseH + L.plinthH * 0.5 - 0.01 * S, 0);
    animGroup.add(upperPlinth);

    const footPadGeo = makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.015 * S, 1, 2.4);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.036 * S], [0.022 * S, 0.046 * S], [0, 0.046 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`jammer_foot_pad_${tag}`, footPadGeo, matTrim);
            pad.position.set(sx * (L.baseW * 0.44), 0.03 * S, sz * (L.baseD * 0.44));
            animGroup.add(pad);
            const bolt = makeMesh(`jammer_anchor_bolt_${tag}`, boltGeo, matMetal);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH - 0.004 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    footPadGeo.dispose();
    boltGeo.dispose();

    const pedestalBody = markNamedPart(makeMesh(
        'jammer_pedestal_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.04 * S, 2, 2.5, 0.88)),
        matHousing
    ));
    pedestalBody.position.set(0, L.pedestalMidY, 0);
    animGroup.add(pedestalBody);

    const pedCap = makeMesh(
        'jammer_pedestal_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW * 0.90, 0.065 * S, L.pedestalD * 0.90, 0.018 * S, 2, 2.5)),
        matTrim
    );
    pedCap.position.set(0, L.pedestalTopY - 0.01 * S, 0);
    animGroup.add(pedCap);

    // Front (+Z) Recessed Telemetry Console + Circular Load Gauge
    const telemetryBay = markNamedPart(makeMesh(
        'jammer_telemetry_bay',
        makeRecessedPanel(0.42 * S, 0.30 * S, 0.065 * S, 0.032 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' }),
        matTrim
    ));
    telemetryBay.position.set(-0.10 * S, L.pedestalMidY + 0.04 * S, 0.452 * S);
    animGroup.add(telemetryBay);

    mountSurfaceDecal('jammer_telemetry_screen', telemetryBay, matScreen, [0.34 * S, 0.22 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.028 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const screenGlass = makeMesh('jammer_screen_glass', makeRoundedBox(0.35 * S, 0.23 * S, 0.010 * S, 0.003 * S, 1, 2.4), matGlass, false);
    screenGlass.position.set(-0.10 * S, L.pedestalMidY + 0.04 * S, 0.478 * S);
    animGroup.add(screenGlass);

    const gaugeBezelGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.036 * S], [0.082 * S, 0.048 * S], [0, 0.048 * S]
    ], 16);
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = makeMesh('jammer_gauge_bezel', gaugeBezelGeo, matMetal);
    gaugeBezel.position.set(0.24 * S, L.pedestalMidY + 0.08 * S, 0.428 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    mountSurfaceDecal('jammer_load_gauge', gaugeBezel, matGauge, [0.14 * S, 0.14 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear (-Z) Heat-Sink Cooling Fins, Armored Conduits & Hazard Stencil
    const finGeo = makeRoundedBox(0.66 * S, 0.032 * S, 0.085 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`jammer_cooling_fin_${f + 1}`, finGeo, matTrim);
        fin.position.set(0, L.plinthTopY + 0.14 * S + f * 0.105 * S, -0.455 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearPlate = makeMesh('jammer_rear_stencil_plate', makeRoundedBox(0.46 * S, 0.16 * S, 0.03 * S, 0.006 * S, 1, 2.4), matTrim);
    rearPlate.position.set(0, L.pedestalTopY - 0.14 * S, -0.43 * S);
    animGroup.add(rearPlate);
    mountSurfaceDecal('jammer_rear_stencil', rearPlate, matStencil, [0.40 * S, 0.13 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Side (±X) Standard Flanged Pipe Ports
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.155 * S, 0], [0.155 * S, 0.04 * S], [0.125 * S, 0.04 * S],
        [0.125 * S, 0.19 * S], [0.145 * S, 0.19 * S], [0.145 * S, 0.22 * S], [0, 0.22 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const flange = markNamedPart(makeMesh(`jammer_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal));
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * 0.42 * S, L.portY, 0);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // Hero Asymmetry: Auxiliary External Capacitor Pack on Lower Right (-X, strictly below rotor sweep)
    const auxCapBox = markNamedPart(makeMesh(
        'jammer_aux_capacitor',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.30 * S, 0.022 * S, 2, 2.5)),
        matHousing
    ));
    auxCapBox.position.set(-0.56 * S, L.baseH + 0.16 * S, 0.22 * S);
    animGroup.add(auxCapBox);

    const auxConduit = makeMesh(
        'jammer_aux_conduit',
        makeTaperedTube([
            [-0.56 * S, L.baseH + 0.31 * S, 0.22 * S],
            [-0.54 * S, L.baseH + 0.42 * S, 0.18 * S],
            [-0.42 * S, L.baseH + 0.44 * S, 0.14 * S]
        ], 0.028 * S, 10, 8),
        matTrim
    );
    animGroup.add(auxConduit);

    const auxLed = makeMesh('jammer_aux_led', new THREE.SphereGeometry(0.026 * S, 8, 8), matGlow, false);
    auxLed.position.set(-0.56 * S, L.baseH + 0.335 * S, 0.31 * S);
    animGroup.add(auxLed);

    // ---- 2. Waveguide Pylon Mast & Structural Truss Struts ----
    const pylonCoreGeo = makeLatheProfile([
        [0, 0], [L.rPylon * 1.18, 0], [L.rPylon * 1.18, 0.08 * S],
        [L.rPylon, 0.12 * S], [L.rPylon * 0.90, L.pylonH - 0.10 * S],
        [L.rPylon * 1.15, L.pylonH - 0.04 * S], [L.rPylon * 1.15, L.pylonH + 0.04 * S], [0, L.pylonH + 0.04 * S]
    ], 16);
    const pylonCore = markNamedPart(makeMesh('jammer_pylon_core', pylonCoreGeo, matTrim));
    pylonCore.position.set(0, L.pedestalTopY - 0.02 * S, 0);
    animGroup.add(pylonCore);
    pylonCoreGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.032 * S], [L.rPylon * 1.48, -0.032 * S], [L.rPylon * 1.56, 0],
        [L.rPylon * 1.48, 0.032 * S], [0, 0.032 * S]
    ], 8);
    for (let c = 0; c < 2; c++) {
        const collar = makeMesh(`jammer_pylon_collar_${c + 1}`, collarGeo, matMetal);
        collar.position.set(0, L.pedestalTopY + L.pylonH * (0.34 + c * 0.34), 0);
        animGroup.add(collar);
    }
    collarGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            makeStrutBetween(
                `jammer_truss_strut_${tag}`,
                [sx * 0.32 * S, L.pedestalTopY - 0.02 * S, sz * 0.32 * S],
                [sx * 0.22 * S, L.slewY + 0.02 * S, sz * 0.22 * S],
                [0.038 * S, 0.030 * S],
                matMetal,
                { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }

    // Precision Slew Ring Bearing
    const slewGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rSlew * 0.92, -0.06 * S], [L.rSlew, -0.03 * S],
        [L.rSlew, 0.05 * S], [L.rSlew * 0.88, 0.08 * S], [0, 0.08 * S]
    ], 20);
    const slewRing = markNamedPart(makeMesh('jammer_slew_ring', slewGeo, matMetal));
    slewRing.position.set(0, L.slewY, 0);
    animGroup.add(slewRing);
    slewGeo.dispose();

    // ---- 3. Rotating Signal Jammer Head (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.rotorBaseY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const deckGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rDeck, -0.02 * S], [L.rDeck, 0.06 * S],
        [L.rDeck * 0.86, 0.11 * S], [0, 0.11 * S]
    ], 18);
    turretYawPivot.add(markNamedPart(makeMesh('jammer_turntable_deck', deckGeo, matRotorTrim)));
    deckGeo.dispose();

    const drumCapGeo = makeLatheProfile([
        [0, 0], [L.rDrum, 0], [L.rDrum, 0.12 * S], [L.rDrum * 0.88, 0.16 * S], [0, 0.16 * S]
    ], 18);
    const lowerDrum = makeMesh('jammer_drum_lower', drumCapGeo, matRotorHousing);
    lowerDrum.position.set(0, 0.09 * S, 0);
    const upperDrum = makeMesh('jammer_drum_upper', drumCapGeo, matRotorHousing);
    upperDrum.position.set(0, 0.72 * S, 0);
    turretYawPivot.add(lowerDrum, upperDrum);
    drumCapGeo.dispose();

    // Structural Pillars Bridging Lower & Upper Rotor Drums
    const pillarGeo = makeRoundedBox(0.055 * S, 0.56 * S, 0.055 * S, 0.012 * S, 1, 2.5);
    for (let p = 0; p < 3; p++) {
        const ang = (p / 3) * Math.PI * 2 + Math.PI / 6;
        const pillar = makeMesh(`jammer_drum_pillar_${p + 1}`, pillarGeo, matRotorMetal);
        pillar.position.set(Math.sin(ang) * (L.rDrum * 0.88), 0.47 * S, Math.cos(ang) * (L.rDrum * 0.88));
        pillar.rotation.y = ang;
        turretYawPivot.add(pillar);
    }
    pillarGeo.dispose();

    // Containment Glass Sleeve
    const glassGeo = new THREE.CylinderGeometry(L.rGlass, L.rGlass, 0.54 * S, 18, 1, false);
    const containmentGlass = makeMesh('jammer_core_glass', glassGeo, matGlass, false);
    containmentGlass.position.set(0, 0.47 * S, 0);
    turretYawPivot.add(containmentGlass);
    glassGeo.dispose();

    // Counter-Rotating RF Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYawPivot, [0, 0.47 * S, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreSpindleGeo = makeLatheProfile([
        [0, -0.26 * S], [L.rCore * 0.82, -0.26 * S], [L.rCore, -0.18 * S],
        [L.rCore * 0.76, 0], [L.rCore, 0.18 * S], [L.rCore * 0.82, 0.26 * S], [0, 0.26 * S]
    ], 14);
    corePivot.add(markNamedPart(makeMesh('jammer_rf_core', coreSpindleGeo, matGlow, false)));
    coreSpindleGeo.dispose();

    const coilRingGeo = new THREE.TorusGeometry(L.rCore * 1.28, 0.020 * S, 8, 18);
    coilRingGeo.rotateX(Math.PI * 0.5);
    for (let r = -1; r <= 1; r++) {
        const ring = makeMesh(`jammer_induction_coil_${r + 2}`, coilRingGeo, matRotorBrass);
        ring.position.set(0, r * 0.14 * S, 0);
        corePivot.add(ring);
    }
    coilRingGeo.dispose();

    // Radial Phased-Array Jammer Emitters (emitterCount: 2..6)
    const yokeGeo = makeRoundedBox(0.08 * S, 0.14 * S, 0.26 * S, 0.016 * S, 1, 2.4);
    const baffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.56 * S, 0.08 * S, 0.018 * S, 2, 2.5, 0.86));
    const waveGuideGeo = makeRoundedBox(0.20 * S, 0.42 * S, 0.032 * S, 0.008 * S, 1, 2.5);
    const filamentGeo = makeRoundedBox(0.036 * S, 0.36 * S, 0.018 * S, 0.006 * S, 1, 2.4);

    for (let i = 0; i < emitterCount; i++) {
        const ang = (i / emitterCount) * Math.PI * 2;
        const pod = makeGroup(`jammer_emitter_pod_${i + 1}`);
        pod.position.set(0, 0.47 * S, 0);
        pod.rotation.y = ang;

        const yoke = makeMesh(`jammer_emitter_yoke_${i + 1}`, yokeGeo, matRotorTrim);
        yoke.position.set(0, 0, 0.34 * S);
        pod.add(yoke);

        const baffle = markNamedPart(makeMesh(`jammer_emitter_baffle_${i + 1}`, baffleGeo, matRotorHousing));
        baffle.position.set(0, 0.02 * S, 0.48 * S);
        baffle.rotation.x = -0.10;
        pod.add(baffle);

        const waveGuide = makeMesh(`jammer_emitter_grid_${i + 1}`, waveGuideGeo, matRotorBrass);
        waveGuide.position.set(0, 0.024 * S, 0.524 * S);
        waveGuide.rotation.x = -0.10;
        pod.add(waveGuide);

        const filament = makeMesh(`jammer_emitter_led_${i + 1}`, filamentGeo, matGlow, false);
        filament.position.set(0, 0.026 * S, 0.544 * S);
        filament.rotation.x = -0.10;
        pod.add(filament);

        turretYawPivot.add(pod);
    }
    yokeGeo.dispose();
    baffleGeo.dispose();
    waveGuideGeo.dispose();
    filamentGeo.dispose();

    // Optional Faraday Shield Cage + Apex Strobe Spire vs Clean Radome Cap
    if (hasShieldCage) {
        const crownRingGeo = new THREE.TorusGeometry(L.rDrum * 0.96, 0.026 * S, 8, 20);
        crownRingGeo.rotateX(Math.PI * 0.5);
        const crownRing = markNamedPart(makeMesh('jammer_cage_crown_ring', crownRingGeo, matRotorMetal));
        crownRing.position.set(0, L.rotorH, 0);
        turretYawPivot.add(crownRing);
        crownRingGeo.dispose();

        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            const sx = Math.sin(ang);
            const cz = Math.cos(ang);
            const ribGeo = makeTaperedTube([
                [sx * (L.rDeck * 0.92), 0.06 * S, cz * (L.rDeck * 0.92)],
                [sx * L.rCageArch, 0.32 * S, cz * L.rCageArch],
                [sx * L.rCageArch, 0.64 * S, cz * L.rCageArch],
                [sx * (L.rDrum * 0.96), L.rotorH, cz * (L.rDrum * 0.96)]
            ], [0.028 * S, 0.024 * S, 0.024 * S, 0.022 * S], 14, 8);
            turretYawPivot.add(makeMesh(`jammer_faraday_rib_${k + 1}`, ribGeo, matRotorMetal));
            ribGeo.dispose();
        }

        const spireGeo = makeLatheProfile([
            [0, 0], [0.10 * S, 0], [0.08 * S, 0.08 * S],
            [0.036 * S, 0.14 * S], [0.020 * S, 0.56 * S], [0, 0.58 * S]
        ], 12);
        const spire = markNamedPart(makeMesh('jammer_apex_spire', spireGeo, matRotorMetal));
        spire.position.set(0, L.rotorH - 0.02 * S, 0);
        turretYawPivot.add(spire);
        spireGeo.dispose();

        const strobe = makeMesh('jammer_apex_strobe', new THREE.SphereGeometry(0.044 * S, 10, 8), matGlow, false);
        strobe.position.set(0, L.rotorH + 0.58 * S, 0);
        turretYawPivot.add(strobe);
    } else {
        const radomeGeo = makeLatheProfile([
            [0, 0], [L.rDrum * 0.96, 0], [L.rDrum * 0.92, 0.08 * S],
            [L.rDrum * 0.68, 0.20 * S], [L.rDrum * 0.30, 0.27 * S], [0, 0.29 * S]
        ], 18);
        const radome = markNamedPart(makeMesh('jammer_radome_cap', radomeGeo, matRotorTrim));
        radome.position.set(0, L.rotorH - 0.02 * S, 0);
        turretYawPivot.add(radome);
        radomeGeo.dispose();

        const crownSensor = makeMesh('jammer_radome_beacon', new THREE.SphereGeometry(0.038 * S, 10, 8), matGlow, false);
        crownSensor.position.set(0, L.rotorH + 0.28 * S, 0);
        turretYawPivot.add(crownSensor);
    }

    // ---- 4. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', turretYawPivot, [0, 0.49 * S, L.rEmitterOuter], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([baseSlab, upperPlinth, pedestalBody, pylonCore, slewRing], {
        name: 'col_jammer_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider(turretYawPivot, {
        name: 'col_jammer_rotor', type: 'capsule', parentNode: turretYawPivot, axis: 'y', layer: 'mechanism'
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