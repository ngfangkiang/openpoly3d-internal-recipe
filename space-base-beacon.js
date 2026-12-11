// Asset: space_base_beacon | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'space_base_beacon',
    name: 'Space Base Beacon',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'status_beacon'],
    sceneTags: ['space', 'beacon', 'comms', 'relay', 'tower', 'sci_fi', 'outpost', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'frontier_amber', 'stealth_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 2.35, min: 1.85, max: 2.95, step: 0.15 },
        vaneCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasSolarWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White Relay', values: { colorway: 'orbital_white', accentColor: '', towerHeight: 2.35, vaneCount: 3, hasSolarWings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Beacon', values: { colorway: 'frontier_amber', accentColor: '', towerHeight: 1.85, vaneCount: 2, hasSolarWings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep Space Quad-Vane', values: { colorway: 'stealth_cobalt', accentColor: '', towerHeight: 2.95, vaneCount: 4, hasSolarWings: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Signal', values: { colorway: 'orbital_white', accentColor: '#00E5FF', towerHeight: 2.50, vaneCount: 3, hasSolarWings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frontier High-Gain', values: { colorway: 'frontier_amber', accentColor: '#FF9E2C', towerHeight: 2.65, vaneCount: 4, hasSolarWings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['space_rover_crawler', 'orbital_solar_array', 'lunar_habitat_dome', 'deep_space_comms_dish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'frontier_amber', 'stealth_cobalt'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 1.85, 2.95, 2.35);
    const vaneCount = clampInt(options.vaneCount, 2, 4, 3);
    const hasSolarWings = options.hasSolarWings !== undefined ? Boolean(options.hasSolarWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, vaneCount, hasSolarWings, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#E8EEF5', trim: '#3A4352', metal: '#B8C4D0', brass: '#D4A24C', pad: '#262B34', solar: '#1E3A5F', glow: '#00E5FF' },
        frontier_amber: { hull: '#D88C3A', trim: '#3B3F46', metal: '#C2CCD6', brass: '#E0B15A', pad: '#24272E', solar: '#22364E', glow: '#FF9E2C' },
        stealth_cobalt: { hull: '#38527A', trim: '#252C38', metal: '#9EB0C4', brass: '#CFA050', pad: '#1D222B', solar: '#182C46', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.16 * S;
    const headTotalH = 0.94 * S;
    const rotorY = (towerHeight - 0.94) * S;
    const collarY = rotorY - 0.07 * S;
    const pylonH = collarY - baseH;

    const L = strictLayout({
        S,
        towerHeight,
        vaneCount,
        hasSolarWings,
        baseH,
        headTotalH,
        rotorY,
        collarY,
        pylonH,
        rPlinth: 0.60 * S,
        rFootRing: 0.76 * S,
        pylonW: 0.50 * S,
        pylonTopScale: 0.76,
        consoleY: baseH + pylonH * 0.46,
        portY: baseH + pylonH * 0.42,
        solarY: collarY - 0.18 * S,
        rRotor: 0.27 * S,
        rGlass: 0.195 * S,
        rCore: 0.105 * S,
        coreLocalY: 0.36 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matPad = makeMat('mat_beacon_pad', 'stone_mineral', {
        color: pal.pad, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matHull = makeMat('mat_beacon_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_beacon_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_beacon_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_beacon_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotorHull = makeMat('mat_beacon_rotor_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.10, aoAxis: 'radial_y', microKind: 'panel_lines'
    });
    const matRotorTrim = makeMat('mat_beacon_rotor_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84, aoAxis: 'radial_y'
    });
    const matRotorMetal = makeMat('mat_beacon_rotor_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_beacon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.75, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beacon_hull) matByName.mat_beacon_hull.color.set(p.hull);
        if (matByName.mat_beacon_rotor_hull) matByName.mat_beacon_rotor_hull.color.set(p.hull);
        if (matByName.mat_beacon_trim) matByName.mat_beacon_trim.color.set(p.trim);
        if (matByName.mat_beacon_rotor_trim) matByName.mat_beacon_rotor_trim.color.set(p.trim);
        if (matByName.mat_beacon_metal) matByName.mat_beacon_metal.color.set(p.metal);
        if (matByName.mat_beacon_rotor_metal) matByName.mat_beacon_rotor_metal.color.set(p.metal);
        if (matByName.mat_beacon_brass) matByName.mat_beacon_brass.color.set(p.brass);
        if (matByName.mat_beacon_pad) matByName.mat_beacon_pad.color.set(p.pad);
        if (matByName.mat_beacon_glow) {
            matByName.mat_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_beacon_glow, g, 0.42);
            setNightEmissive(matByName.mat_beacon_glow, g, 1.65);
        }
        if (matByName.mat_beacon_screen) {
            setDayEmissive(matByName.mat_beacon_screen, g, 0.28);
            setNightEmissive(matByName.mat_beacon_screen, g, 1.25);
        }
        if (matByName.mat_beacon_gauge) {
            setDayEmissive(matByName.mat_beacon_gauge, g, 0.22);
            setNightEmissive(matByName.mat_beacon_gauge, g, 1.15);
        }
    });

    // 1. Octagonal Landing Plinth & Outrigger Stabilizer Legs
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.baseH, 0.022 * S, { axis: 'y', bevelSegments: 2 }));
    const plinth = markNamedPart(makeMesh('beacon_base_plinth', plinthGeo, matPad));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const deckCollarGeo = makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.46 * S, 0.05 * S],
        [0.41 * S, 0.08 * S], [0.38 * S, 0.11 * S], [0, 0.11 * S]
    ], 16);
    const deckCollar = markNamedPart(makeMesh('beacon_deck_collar', deckCollarGeo, matTrim));
    deckCollar.position.set(0, L.baseH - 0.02 * S, 0);
    animGroup.add(deckCollar);
    deckCollarGeo.dispose();

    const footPadGeo = makeRoundedBox(0.20 * S, 0.085 * S, 0.20 * S, 0.020 * S, 2, smooth);
    const footCapGeo = makeRoundedBox(0.13 * S, 0.045 * S, 0.13 * S, 0.012 * S, 1, smooth);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * (Math.PI * 0.5);
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const fx = cx * L.rFootRing;
        const fz = cz * L.rFootRing;

        const pad = makeMesh(`beacon_outrigger_pad_${i + 1}`, footPadGeo, matPad);
        pad.position.set(fx, 0.0425 * S, fz);
        pad.rotation.y = -ang + Math.PI * 0.25;
        animGroup.add(pad);

        const cap = makeMesh(`beacon_outrigger_cap_${i + 1}`, footCapGeo, matMetal);
        cap.position.set(fx, 0.095 * S, fz);
        cap.rotation.y = -ang + Math.PI * 0.25;
        animGroup.add(cap);

        makeStrutBetween(
            `beacon_outrigger_leg_${i + 1}`,
            [cx * 0.27 * S, L.baseH + Math.min(0.42 * S, L.pylonH * 0.52), cz * 0.27 * S],
            [fx, 0.095 * S, fz],
            [0.048 * S, 0.042 * S],
            matHull,
            { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `beacon_outrigger_piston_${i + 1}`,
            [cx * 0.42 * S, L.baseH + 0.04 * S, cz * 0.42 * S],
            [cx * 0.64 * S, 0.18 * S, cz * 0.64 * S],
            [0.022 * S, 0.018 * S],
            matBrass,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
    }
    footPadGeo.dispose();
    footCapGeo.dispose();

    // 2. Tapered Central Pylon Column & Structural Ribs
    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.pylonW, L.pylonH + 0.04 * S, L.pylonW, 0.055 * S,
        { segments: 2, smoothness: smooth, taper: L.pylonTopScale, taperAnchor: 'bottom' }
    ));
    const pylon = markNamedPart(makeMesh('beacon_main_pylon', pylonGeo, matHull));
    pylon.position.set(0, L.baseH + L.pylonH * 0.5 + 0.01 * S, 0);
    animGroup.add(pylon);
    pylonGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * (Math.PI * 0.5);
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        makeStrutBetween(
            `beacon_pylon_rib_${i + 1}`,
            [cx * 0.30 * S, L.baseH + 0.06 * S, cz * 0.30 * S],
            [cx * 0.23 * S, L.collarY - 0.03 * S, cz * 0.23 * S],
            [0.032 * S, 0.026 * S],
            matTrim,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // 3. Front Recessed Telemetry Console (+Z Hero Face)
    const consoleGeo = makeRecessedPanel(0.30 * S, 0.32 * S, 0.11 * S, 0.030 * S, 0.038 * S, 0.012 * S, { upAxis: '+z' });
    const consoleHousing = markNamedPart(makeMesh('beacon_telemetry_console', consoleGeo, matTrim));
    consoleHousing.position.set(0, L.consoleY, 0.235 * S);
    animGroup.add(consoleHousing);
    consoleGeo.dispose();

    const screenBackingGeo = makeRoundedBox(0.22 * S, 0.24 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    const screenBacking = makeMesh('beacon_screen_backing', screenBackingGeo, matPad);
    screenBacking.position.set(0, L.consoleY, 0.258 * S);
    animGroup.add(screenBacking);
    screenBackingGeo.dispose();

    const matScreen = makeCanvasDecal('mat_beacon_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1824';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E4A68';
        ctx2d.lineWidth = 4;
        for (let gy = 48; gy < h; gy += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(20, gy); ctx2d.lineTo(w - 20, gy); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        for (let px = 24; px <= w - 24; px += 12) {
            const t = (px - 24) / (w - 48);
            const py = h * 0.46 + Math.sin(t * Math.PI * 4) * (h * 0.14) * Math.sin(t * Math.PI);
            if (px === 24) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RELAY-09', w * 0.5, 58, w - 40);
        ctx2d.fillStyle = '#B8E4F8';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('LINK: ACTIVE', w * 0.5, h - 46, w - 40);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(36, h - 108, w * 0.56, 18);
        ctx2d.fillStyle = '#26445C';
        ctx2d.fillRect(36 + w * 0.56 + 10, h - 108, w * 0.22, 18);
    }, {
        width: 512, height: 512, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('beacon_telemetry_screen', screenBacking, matScreen, [0.20 * S, 0.22 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Back 3/4 Detail: Rear Manifold, Cooling Fins, Braided Conduits & Circular Signal Gauge (-Z)
    const rearManifoldGeo = makeRoundedBox(0.32 * S, 0.34 * S, 0.11 * S, 0.020 * S, 2, smooth);
    const rearManifold = markNamedPart(makeMesh('beacon_rear_manifold', rearManifoldGeo, matTrim));
    rearManifold.position.set(0, L.consoleY, -0.235 * S);
    animGroup.add(rearManifold);
    rearManifoldGeo.dispose();

    const finGeo = makeRoundedBox(0.26 * S, 0.022 * S, 0.048 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`beacon_rear_fin_${f + 1}`, finGeo, matMetal);
        fin.position.set(0, L.consoleY - 0.11 * S + f * 0.052 * S, -0.292 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const gaugeBezelGeo = makeLatheProfile([
        [0, 0], [0.082 * S, 0], [0.082 * S, 0.032 * S], [0.074 * S, 0.040 * S], [0, 0.040 * S]
    ], 16);
    gaugeBezelGeo.rotateX(-Math.PI * 0.5);
    const gaugeBezel = makeMesh('beacon_rear_gauge_bezel', gaugeBezelGeo, matBrass);
    gaugeBezel.position.set(0, L.consoleY + 0.085 * S, -0.285 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matGauge = makeCanvasDecal('mat_beacon_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.85, Math.PI * 1.85); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kPa', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('beacon_rear_gauge_dial', gaugeBezel, matGauge, [0.132 * S, 0.132 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    for (const sgn of [-1, 1]) {
        const conduitGeo = makeTaperedTube([
            [sgn * 0.12 * S, L.baseH + 0.04 * S, -0.34 * S],
            [sgn * 0.14 * S, L.baseH + 0.16 * S, -0.36 * S],
            [sgn * 0.12 * S, L.consoleY - 0.12 * S, -0.30 * S]
        ], [0.026 * S, 0.024 * S, 0.024 * S], 10, 8);
        animGroup.add(makeMesh(`beacon_rear_conduit_${sgn > 0 ? 'l' : 'r'}`, conduitGeo, matPad));
        conduitGeo.dispose();
    }

    // 5. Side Flanged Pipe Coupling Ports (-X port_a, +X port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.105 * S, 0.036 * S],
        [0.078 * S, 0.036 * S], [0.078 * S, 0.14 * S],
        [0.098 * S, 0.14 * S], [0.098 * S, 0.175 * S], [0, 0.175 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const flange = markNamedPart(makeMesh(`beacon_pipe_port_${sgn > 0 ? 'b' : 'a'}`, flangeGeo, matMetal));
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * 0.21 * S, L.portY, 0);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // 6. Hero Asymmetry (Strictly Below Rotor Sweep Envelope)
    const auxBoxGeo = makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.018 * S, 2, smooth);
    const auxBox = markNamedPart(makeMesh('beacon_aux_uplink_box', auxBoxGeo, matTrim));
    auxBox.position.set(0.25 * S, L.baseH + 0.18 * S, 0.16 * S);
    animGroup.add(auxBox);
    auxBoxGeo.dispose();

    const whipTopY = Math.min(L.collarY - 0.05 * S, L.baseH + 0.72 * S);
    makeStrutBetween(
        'beacon_aux_whip_antenna',
        [0.27 * S, L.baseH + 0.25 * S, 0.18 * S],
        [0.34 * S, whipTopY, 0.20 * S],
        [0.016 * S, 0.008 * S],
        matMetal,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    const whipTip = makeMesh('beacon_aux_whip_tip', new THREE.SphereGeometry(0.022 * S, 8, 6), matGlow, false);
    whipTip.position.set(0.34 * S, whipTopY + 0.012 * S, 0.20 * S);
    animGroup.add(whipTip);

    const cellGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.16 * S], [0.032 * S, 0.18 * S], [0, 0.18 * S]
    ], 10);
    for (let c = 0; c < 2; c++) {
        const cell = makeMesh(`beacon_power_cell_${c + 1}`, cellGeo, c === 0 ? matBrass : matMetal);
        cell.position.set(-0.24 * S, L.baseH + 0.09 * S, 0.13 * S + c * 0.095 * S);
        animGroup.add(cell);
    }
    cellGeo.dispose();

    // 7. Optional Twin Solar Collector Wings (Structure Knob)
    if (L.hasSolarWings) {
        const matSolar = makeCanvasDecal('mat_beacon_solar_grid', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.solar;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6FA8DC';
            ctx2d.lineWidth = 4;
            for (let x = 32; x < w; x += 64) {
                ctx2d.beginPath(); ctx2d.moveTo(x, 8); ctx2d.lineTo(x, h - 8); ctx2d.stroke();
            }
            for (let y = 32; y < h; y += 64) {
                ctx2d.beginPath(); ctx2d.moveTo(8, y); ctx2d.lineTo(w - 8, y); ctx2d.stroke();
            }
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(8, 8, w - 16, h - 16);
        }, { width: 256, height: 256, transparent: false, roughness: 0.22, metalness: 0.35 });

        const wingFrameGeo = makeRoundedBox(0.56 * S, 0.28 * S, 0.036 * S, 0.010 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `beacon_solar_arm_${tag}`,
                [sgn * 0.18 * S, L.solarY, 0],
                [sgn * 0.40 * S, L.solarY, 0],
                [0.028 * S, 0.024 * S],
                matMetal,
                { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
            );
            makeStrutBetween(
                `beacon_solar_brace_${tag}`,
                [sgn * 0.20 * S, L.solarY - 0.14 * S, -0.02 * S],
                [sgn * 0.50 * S, L.solarY - 0.02 * S, -0.02 * S],
                [0.018 * S, 0.016 * S],
                matTrim,
                { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
            );
            const wing = markNamedPart(makeMesh(`beacon_solar_wing_${tag}`, wingFrameGeo, matTrim));
            wing.position.set(sgn * 0.64 * S, L.solarY, 0);
            wing.rotation.x = -0.36;
            animGroup.add(wing);

            mountSurfaceDecal(`beacon_solar_cells_${tag}`, wing, matSolar, [0.50 * S, 0.23 * S], {
                face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
            });
        }
        wingFrameGeo.dispose();
    }

    // 8. Slew-Ring Neck Collar & Rotating Upper Beacon Head (rotor_pivot)
    const slewCollarGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.27 * S, 0.03 * S],
        [0.27 * S, 0.07 * S], [0.21 * S, 0.095 * S], [0, 0.095 * S]
    ], 16);
    const slewCollar = markNamedPart(makeMesh('beacon_slew_collar', slewCollarGeo, matBrass));
    slewCollar.position.set(0, L.collarY - 0.015 * S, 0);
    animGroup.add(slewCollar);
    slewCollarGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorDrumGeo = makeLatheProfile([
        [0, -0.02 * S], [0.25 * S, -0.02 * S], [L.rRotor, 0.03 * S],
        [L.rRotor, 0.11 * S], [0.22 * S, 0.145 * S], [0, 0.145 * S]
    ], 18);
    rotorPivot.add(markNamedPart(makeMesh('beacon_rotor_drum', rotorDrumGeo, matRotorHull)));
    rotorDrumGeo.dispose();

    const glassShroudGeo = makeLatheProfile([
        [0, 0.13 * S], [L.rGlass, 0.13 * S], [L.rGlass * 1.04, 0.26 * S],
        [L.rGlass * 1.04, 0.46 * S], [L.rGlass, 0.59 * S], [0, 0.59 * S]
    ], 18);
    rotorPivot.add(markNamedPart(makeMesh('beacon_lantern_glass', glassShroudGeo, matGlass, false)));
    glassShroudGeo.dispose();

    // Energy Core Pivot inside Lantern
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, L.coreLocalY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.9 }
    }));
    const rawCrystalGeo = new THREE.OctahedronGeometry(L.rCore, 0);
    rawCrystalGeo.scale(0.88, 1.48, 0.88);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(rawCrystalGeo));
    corePivot.add(markNamedPart(makeMesh('beacon_energy_crystal', crystalGeo, matGlow, false)));
    crystalGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.016 * S, 8, 16);
    coreRingGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('beacon_core_ring', coreRingGeo, matRotorMetal));
    coreRingGeo.dispose();

    // Top Crown Cap & Spire (Top-Down Hero Detail)
    const crownCapGeo = makeLatheProfile([
        [0, 0.57 * S], [0.23 * S, 0.57 * S], [L.rRotor * 0.98, 0.61 * S],
        [L.rRotor * 0.92, 0.68 * S], [0.16 * S, 0.72 * S], [0, 0.72 * S]
    ], 18);
    rotorPivot.add(markNamedPart(makeMesh('beacon_crown_cap', crownCapGeo, matRotorHull)));
    crownCapGeo.dispose();

    const spireGeo = makeLatheProfile([
        [0, 0.70 * S], [0.068 * S, 0.70 * S], [0.044 * S, 0.77 * S],
        [0.022 * S, 0.90 * S], [0.014 * S, 0.92 * S], [0, 0.92 * S]
    ], 12);
    rotorPivot.add(markNamedPart(makeMesh('beacon_crown_spire', spireGeo, matRotorMetal)));
    spireGeo.dispose();

    const spireOrb = makeMesh('beacon_spire_orb', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
    spireOrb.position.set(0, 0.935 * S, 0);
    rotorPivot.add(spireOrb);

    // Symmetric Rotating Transceiver Vanes & Cage Struts (vaneCount = 2..4)
    const vaneShape = [
        [0.0, -0.18 * S], [0.22 * S, -0.14 * S], [0.26 * S, 0.0],
        [0.20 * S, 0.16 * S], [0.0, 0.18 * S]
    ];
    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vaneShape, 0.034 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    const tipGeo = makeRoundedBox(0.032 * S, 0.24 * S, 0.042 * S, 0.008 * S, 1, 2.5);

    for (let v = 0; v < L.vaneCount; v++) {
        const ang = (v * Math.PI * 2) / L.vaneCount;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);

        makeStrutBetween(
            `beacon_cage_rib_${v + 1}`,
            [cx * 0.23 * S, 0.11 * S, cz * 0.23 * S],
            [cx * 0.23 * S, 0.61 * S, cz * 0.23 * S],
            [0.020 * S, 0.020 * S],
            matRotorTrim,
            { embed: 0.02 * S, radialSeg: 8, parent: rotorPivot }
        );

        const vane = markNamedPart(makeMesh(`beacon_signal_vane_${v + 1}`, vaneGeo, matRotorTrim));
        vane.position.set(cx * 0.22 * S, L.coreLocalY, cz * 0.22 * S);
        vane.rotation.y = -ang;
        rotorPivot.add(vane);

        const vaneTip = makeMesh(`beacon_vane_emitter_${v + 1}`, tipGeo, matRotorMetal);
        vaneTip.position.set(cx * 0.47 * S, L.coreLocalY, cz * 0.47 * S);
        vaneTip.rotation.y = -ang;
        rotorPivot.add(vaneTip);
    }
    vaneGeo.dispose();
    tipGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.39 * S, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.39 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinth, deckCollar], { name: 'col_beacon_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([pylon, consoleHousing, rearManifold], { name: 'col_beacon_pylon', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_beacon_rotor', type: 'capsule', axis: 'y', parentNode: rotorPivot, layer: 'mechanism' });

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