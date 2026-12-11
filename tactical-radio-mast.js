// Asset: tactical_radio_mast | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Tactical deployable field radio mast with tripod stabilizers, transceiver bay, and rotary array.

export const meta = {
    id: 'tactical_radio_mast',
    name: 'Tactical Radio Mast',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'comms_relay', 'pipe_ports'],
    sceneTags: ['tactical', 'radio', 'mast', 'antenna', 'military', 'comms', 'radar', 'relay'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'arctic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mastHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.6, step: 0.2 },
        hasSatDish: { type: 'boolean', group: 'structure', default: true },
        hasSolarWing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Field Relay',
            values: { colorway: 'olive_drab', accentColor: '', mastHeight: 2.8, hasSatDish: true, hasSolarWing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Desert Recon',
            values: { colorway: 'desert_tan', accentColor: '', mastHeight: 2.2, hasSatDish: false, hasSolarWing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Extended Arctic Tower',
            values: { colorway: 'arctic_slate', accentColor: '', mastHeight: 3.6, hasSatDish: true, hasSolarWing: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Comms Beacon',
            values: { colorway: 'olive_drab', accentColor: '#00E5FF', mastHeight: 3.0, hasSatDish: true, hasSolarWing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Dish Stripped',
            values: { colorway: 'desert_tan', accentColor: '#FF9E2C', mastHeight: 2.6, hasSatDish: true, hasSolarWing: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_field_generator', 'mobile_radar_trailer', 'armored_comms_bunker', 'portable_satcom_terminal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'arctic_slate'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mastHeight = clamp(options.mastHeight, 2.2, 3.6, 2.8);
    const hasSatDish = options.hasSatDish !== undefined ? Boolean(options.hasSatDish) : true;
    const hasSolarWing = options.hasSolarWing !== undefined ? Boolean(options.hasSolarWing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, mastHeight, hasSatDish, hasSolarWing, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { primary: '#4F5D42', trim: '#2E343B', metal: '#B8C4D0', brass: '#C99A49', rubber: '#22262C', glow: '#FF5722', screen: '#39FF88' },
        desert_tan: { primary: '#BFA278', trim: '#3B3630', metal: '#C8CFD6', brass: '#D4A24C', rubber: '#262422', glow: '#FF9E2C', screen: '#FFBE3B' },
        arctic_slate: { primary: '#7B8A99', trim: '#2C333D', metal: '#DCE4EC', brass: '#B5C2CF', rubber: '#1F242B', glow: '#00E5FF', screen: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);
    const screenHex = resolveHex(accentColor, pal.screen);

    const totalH = mastHeight * S;
    const pedH = 0.34 * S;
    const colStartY = pedH + 0.04 * S;
    const colLen = totalH - colStartY;
    const L = strictLayout({
        S,
        totalH,
        pedW: 0.64 * S,
        pedH,
        pedD: 0.60 * S,
        padH: 0.045 * S,
        legReach: 0.86 * S,
        colStartY,
        colLen,
        sec1TopY: colStartY + colLen * 0.42,
        sec2TopY: colStartY + colLen * 0.74,
        mastTopY: totalH,
        midCollarY: colStartY + colLen * 0.44,
        rMastBot: 0.088 * S,
        rMastMid: 0.068 * S,
        rMastTop: 0.050 * S,
        rDish: 0.36 * S,
        rBeacon: 0.052 * S,
        transW: 0.44 * S,
        transH: 0.30 * S,
        transD: 0.26 * S,
        transZ: 0.36 * S,
        hasSatDish,
        hasSolarWing
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matPrimary = makeMat('mat_mast_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.48, metalness: 0.16, hdrMetalness: 0.34,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_mast_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.44, hdrMetalness: 0.78,
        microKind: 'metal', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_mast_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_mast_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.55, hdrMetalness: 0.88
    });
    const matRotaryBody = makeMat('mat_mast_rotary_body', 'primary_surface', {
        color: pal.primary, roughness: 0.46, metalness: 0.20, hdrMetalness: 0.38,
        aoAxis: 'radial_y', microKind: 'panel_lines'
    });
    const matRotaryTrim = makeMat('mat_mast_rotary_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.46, hdrMetalness: 0.80,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_mast_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_mast_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_mast_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_mast_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1418';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E3A3A';
        ctx2d.lineWidth = 3;
        for (let gx = 48; gx < w; gx += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(gx, 24); ctx2d.lineTo(gx, h - 24); ctx2d.stroke();
        }
        for (let gy = 48; gy < h; gy += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(24, gy); ctx2d.lineTo(w - 24, gy); ctx2d.stroke();
        }
        ctx2d.strokeStyle = screenHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        for (let i = 0; i <= 32; i++) {
            const px = 28 + (i / 32) * (w - 56);
            const py = h * 0.56 + Math.sin(i * 0.72) * 34 * Math.sin((i / 32) * Math.PI);
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = screenHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('TAC-COM 04 // 148.6 MHz', 28, 44, w - 56);
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('TX LOCK · 98% SIG', 28, h - 22, w - 56);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.05,
        dayEmissive: screenHex, dayEmissiveIntensity: 0.35,
        nightEmissive: screenHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_mast_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5B82E';
        ctx2d.fillRect(16, 16, w - 32, 34);
        ctx2d.fillStyle = '#181B20';
        for (let sx = 24; sx < w - 32; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 16); ctx2d.lineTo(sx + 20, 16);
            ctx2d.lineTo(sx + 8, 50); ctx2d.lineTo(sx - 12, 50);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('RF HAZARD', 24, 106, w - 48);
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('UNIT-04 · 24V DC', 24, 146, w - 48);
    }, { width: 256, height: 180, roughness: 0.55, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        const sc = rHex(applied.accentColor, p.screen);
        if (matByName.mat_mast_primary) matByName.mat_mast_primary.color.set(p.primary);
        if (matByName.mat_mast_rotary_body) matByName.mat_mast_rotary_body.color.set(p.primary);
        if (matByName.mat_mast_trim) matByName.mat_mast_trim.color.set(p.trim);
        if (matByName.mat_mast_rotary_trim) matByName.mat_mast_rotary_trim.color.set(p.trim);
        if (matByName.mat_mast_metal) matByName.mat_mast_metal.color.set(p.metal);
        if (matByName.mat_mast_brass) matByName.mat_mast_brass.color.set(p.brass);
        if (matByName.mat_mast_beacon) {
            matByName.mat_mast_beacon.color.set(g);
            setDayEmissive(matByName.mat_mast_beacon, g, 0.35);
            setNightEmissive(matByName.mat_mast_beacon, g, 1.65);
        }
        if (matByName.mat_mast_screen) {
            setDayEmissive(matByName.mat_mast_screen, sc, 0.35);
            setNightEmissive(matByName.mat_mast_screen, sc, 1.35);
        }
    });

    // ---- 1. Armored Pedestal & 3-Leg Outrigger Tripod ----
    const baseGroup = makeGroup('mast_base_assembly');
    animGroup.add(baseGroup);

    const shockPad = markNamedPart(makeMesh('mast_shock_pad', makeRoundedBox(L.pedW * 1.06, L.padH, L.pedD * 1.06, 0.016 * S, 2, 2.5), matRubber));
    shockPad.position.set(0, L.padH * 0.5, 0);
    baseGroup.add(shockPad);

    const pedestal = markNamedPart(makeMesh('mast_pedestal_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH - L.padH, L.pedD, 0.032 * S, 2, smooth, 0.94)), matPrimary));
    pedestal.position.set(0, L.padH + (L.pedH - L.padH) * 0.5, 0);
    baseGroup.add(pedestal);

    const topDeck = makeMesh('mast_pedestal_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.88, 0.045 * S, L.pedD * 0.88, 0.016 * S, 2, 2.5)), matTrim);
    topDeck.position.set(0, L.pedH + 0.016 * S, 0);
    baseGroup.add(topDeck);

    // Rear stencil decal & armored coax/power flange ports on -Z
    mountSurfaceDecal('mast_rear_stencil', pedestal, matStencil, [0.34 * S, 0.22 * S], {
        face: '-z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.005 * S, parent: baseGroup
    });

    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.056 * S, 0.024 * S], [0.040 * S, 0.024 * S],
        [0.040 * S, 0.072 * S], [0.032 * S, 0.072 * S], [0, 0.072 * S]
    ], 12);
    portFlangeGeo.rotateX(-Math.PI * 0.5);
    for (const [idx, sx] of [-1, 1].entries()) {
        const port = makeMesh(`mast_coax_port_${idx === 0 ? 'a' : 'b'}`, portFlangeGeo, matBrass);
        port.position.set(sx * 0.22 * S, L.padH + 0.10 * S, -L.pedD * 0.50);
        baseGroup.add(port);
    }
    portFlangeGeo.dispose();

    // 3 Outrigger stabilizer legs (120 deg spacing: front-left, front-right, rear)
    const legAnglesDeg = [35, 145, 270];
    const footPadGeo = makeRoundedBox(0.22 * S, 0.048 * S, 0.22 * S, 0.018 * S, 2, 2.5);
    const jackGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.14 * S], [0.032 * S, 0.16 * S], [0.032 * S, 0.21 * S], [0, 0.21 * S]
    ], 12);
    const stakeGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.016 * S, 0.08 * S], [0.028 * S, 0.085 * S], [0.028 * S, 0.11 * S], [0, 0.11 * S]
    ], 8);
    const footAnchors = [];

    for (let i = 0; i < legAnglesDeg.length; i++) {
        const rad = (legAnglesDeg[i] * Math.PI) / 180;
        const dx = Math.cos(rad);
        const dz = Math.sin(rad);
        const fx = dx * L.legReach;
        const fz = dz * L.legReach;
        footAnchors.push([fx, 0.05 * S, fz]);

        const foot = markNamedPart(makeMesh(`mast_outrigger_foot_${i + 1}`, footPadGeo, matRubber));
        foot.position.set(fx, 0.024 * S, fz);
        foot.rotation.y = -rad;
        baseGroup.add(foot);

        const jack = makeMesh(`mast_level_jack_${i + 1}`, jackGeo, matTrim);
        jack.position.set(fx, 0.036 * S, fz);
        baseGroup.add(jack);

        const stake = makeMesh(`mast_ground_stake_${i + 1}`, stakeGeo, matBrass);
        stake.position.set(fx + dx * 0.075 * S, 0.015 * S, fz + dz * 0.075 * S);
        baseGroup.add(stake);

        makeStrutBetween(
            `mast_outrigger_arm_${i + 1}`,
            [dx * 0.24 * S, L.pedH * 0.72, dz * 0.24 * S],
            [fx, 0.13 * S, fz],
            [0.038 * S, 0.032 * S],
            matTrim,
            { embed: 0.022 * S, radialSeg: 10, parent: baseGroup }
        );
        makeStrutBetween(
            `mast_outrigger_brace_${i + 1}`,
            [dx * 0.22 * S, L.padH + 0.06 * S, dz * 0.22 * S],
            [fx * 0.72, 0.095 * S, fz * 0.72],
            0.020 * S,
            matMetal,
            { embed: 0.018 * S, radialSeg: 8, parent: baseGroup }
        );
    }
    footPadGeo.dispose();
    jackGeo.dispose();
    stakeGeo.dispose();

    // ---- 2. Ruggedized Front Transceiver Unit (+Z) ----
    const transceiver = markNamedPart(makeMesh(
        'mast_transceiver_case',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.transW, L.transH, L.transD, 0.034 * S, 0.045 * S, 0.014 * S, { upAxis: '+z' })),
        matTrim
    ));
    transceiver.position.set(0, L.padH + L.transH * 0.5 + 0.02 * S, L.transZ);
    baseGroup.add(transceiver);

    const screenBack = makeMesh('mast_screen_backing', makeRoundedBox(0.24 * S, 0.125 * S, 0.016 * S, 0.004 * S, 1, 2.4), matRubber);
    screenBack.position.set(-0.055 * S, L.padH + L.transH * 0.58 + 0.02 * S, L.transZ + L.transD * 0.5 - 0.038 * S);
    baseGroup.add(screenBack);

    mountSurfaceDecal('mast_waveform_display', screenBack, matScreen, [0.225 * S, 0.112 * S], {
        face: '+z', surfaceOffset: 0.004 * S, parent: baseGroup
    });

    const screenGlass = makeMesh('mast_screen_glass', makeRoundedBox(0.236 * S, 0.122 * S, 0.006 * S, 0.003 * S, 1, 2.4), matGlass, false);
    screenGlass.position.set(-0.055 * S, L.padH + L.transH * 0.58 + 0.02 * S, L.transZ + L.transD * 0.5 - 0.018 * S);
    baseGroup.add(screenGlass);

    // Rotary tuning knobs & status LED inside transceiver front panel
    const knobGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.026 * S], [0.017 * S, 0.034 * S], [0, 0.034 * S]
    ], 10);
    knobGeo.rotateX(Math.PI * 0.5);
    for (let k = 0; k < 3; k++) {
        const knob = makeMesh(`mast_tuner_knob_${k + 1}`, knobGeo, k === 0 ? matBrass : matMetal);
        knob.position.set(0.115 * S, L.padH + 0.115 * S + k * 0.068 * S, L.transZ + L.transD * 0.5 - 0.044 * S);
        baseGroup.add(knob);
    }
    knobGeo.dispose();

    const ledMesh = makeMesh('mast_tx_led', new THREE.SphereGeometry(0.015 * S, 8, 8), matGlow, false);
    ledMesh.position.set(-0.145 * S, L.padH + 0.095 * S, L.transZ + L.transD * 0.5 - 0.034 * S);
    baseGroup.add(ledMesh);

    // Side-docked tactical radio handset (-X side of transceiver)
    const handset = markNamedPart(makeMesh('mast_radio_handset', makeRoundedBox(0.052 * S, 0.18 * S, 0.068 * S, 0.018 * S, 2, 2.2), matRubber));
    handset.position.set(-L.transW * 0.5 - 0.036 * S, L.padH + 0.18 * S, L.transZ + 0.01 * S);
    baseGroup.add(handset);

    const cordPts = [
        [-L.transW * 0.5 - 0.036 * S, L.padH + 0.095 * S, L.transZ + 0.01 * S],
        [-L.transW * 0.5 - 0.068 * S, L.padH + 0.045 * S, L.transZ + 0.04 * S],
        [-L.transW * 0.5 - 0.025 * S, L.padH + 0.040 * S, L.transZ + 0.07 * S],
        [-L.transW * 0.5 + 0.012 * S, L.padH + 0.072 * S, L.transZ + 0.05 * S]
    ];
    const cordMesh = makeMesh('mast_handset_cord', makeTaperedTube(cordPts, 0.010 * S, 16, 8), matRubber);
    baseGroup.add(cordMesh);

    // ---- 3. Telescoping Pneumatic Mast Column & Guy Wires ----
    const mastColGroup = makeGroup('mast_column_assembly');
    animGroup.add(mastColGroup);

    const baseCollar = makeMesh('mast_base_flange', makeLatheProfile([
        [0, 0], [0.165 * S, 0], [0.165 * S, 0.045 * S], [0.125 * S, 0.075 * S], [0.125 * S, 0.12 * S], [0, 0.12 * S]
    ], 16), matTrim);
    baseCollar.position.set(0, L.pedH + 0.02 * S, 0);
    mastColGroup.add(baseCollar);

    const sec1Len = L.sec1TopY - L.colStartY + 0.04 * S;
    const sec1 = markNamedPart(makeMesh('mast_section_lower', makeLatheProfile([
        [0, 0], [L.rMastBot, 0], [L.rMastBot, sec1Len], [0, sec1Len]
    ], 16), matPrimary));
    sec1.position.set(0, L.colStartY, 0);
    mastColGroup.add(sec1);

    const sec2Len = L.sec2TopY - L.sec1TopY + 0.06 * S;
    const sec2 = markNamedPart(makeMesh('mast_section_mid', makeLatheProfile([
        [0, 0], [L.rMastMid, 0], [L.rMastMid, sec2Len], [0, sec2Len]
    ], 16), matTrim));
    sec2.position.set(0, L.sec1TopY - 0.03 * S, 0);
    mastColGroup.add(sec2);

    const sec3Len = L.mastTopY - L.sec2TopY + 0.05 * S;
    const sec3 = markNamedPart(makeMesh('mast_section_upper', makeLatheProfile([
        [0, 0], [L.rMastTop, 0], [L.rMastTop, sec3Len], [0, sec3Len]
    ], 14), matMetal));
    sec3.position.set(0, L.sec2TopY - 0.03 * S, 0);
    mastColGroup.add(sec3);

    // Locking clamp collars at telescoping joints
    const clampSpecs = [
        { name: 'mast_clamp_lower', y: L.sec1TopY, r: L.rMastBot + 0.024 * S },
        { name: 'mast_clamp_upper', y: L.sec2TopY, r: L.rMastMid + 0.022 * S }
    ];
    for (const cs of clampSpecs) {
        const collar = makeMesh(cs.name, makeLatheProfile([
            [0, -0.045 * S], [cs.r, -0.045 * S], [cs.r + 0.012 * S, -0.028 * S],
            [cs.r + 0.012 * S, 0.028 * S], [cs.r, 0.045 * S], [0, 0.045 * S]
        ], 14), matBrass);
        collar.position.set(0, cs.y, 0);
        mastColGroup.add(collar);

        const lever = makeMesh(`${cs.name}_lever`, makeRoundedBox(0.085 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.4), matTrim);
        lever.position.set(cs.r + 0.035 * S, cs.y, 0);
        mastColGroup.add(lever);
    }

    // Tensioned guy wires from mid-mast anchor ring down to the 3 outrigger footpads
    const guyRing = makeMesh('mast_guy_ring', makeLatheProfile([
        [0, -0.025 * S], [L.rMastMid + 0.042 * S, -0.025 * S],
        [L.rMastMid + 0.042 * S, 0.025 * S], [0, 0.025 * S]
    ], 14), matTrim);
    guyRing.position.set(0, L.midCollarY, 0);
    mastColGroup.add(guyRing);

    for (let i = 0; i < footAnchors.length; i++) {
        const rad = (legAnglesDeg[i] * Math.PI) / 180;
        const pTop = [Math.cos(rad) * (L.rMastMid + 0.034 * S), L.midCollarY, Math.sin(rad) * (L.rMastMid + 0.034 * S)];
        const pBot = [footAnchors[i][0], 0.18 * S, footAnchors[i][2]];
        makeStrutBetween(`mast_guy_wire_${i + 1}`, pTop, pBot, 0.007 * S, matMetal, { embed: 0.015 * S, radialSeg: 6, parent: mastColGroup });
    }

    // Coiled RF umbilical cable running up the -X/-Z flank of the mast
    const coilPts = [];
    const coilSteps = 18;
    for (let i = 0; i <= coilSteps; i++) {
        const t = i / coilSteps;
        const ang = Math.PI * 1.15 + t * Math.PI * 5.0;
        const rSpiral = (L.rMastBot * (1 - t) + L.rMastTop * t) + 0.034 * S;
        coilPts.push([Math.cos(ang) * rSpiral, L.colStartY + 0.05 * S + t * (L.colLen - 0.12 * S), Math.sin(ang) * rSpiral]);
    }
    const rfCable = makeMesh('mast_rf_umbilical', makeTaperedTube(coilPts, 0.011 * S, 36, 7), matRubber);
    mastColGroup.add(rfCable);

    // ---- 4. Hero Asymmetry: Deployable Tactical Solar Wing & Battery Pack (+X) ----
    if (L.hasSolarWing) {
        const batteryPack = markNamedPart(makeMesh('mast_aux_battery', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.24 * S, 0.30 * S, 0.022 * S, 2, 2.45)), matPrimary));
        batteryPack.position.set(L.pedW * 0.5 + 0.10 * S, L.padH + 0.14 * S, -0.04 * S);
        baseGroup.add(batteryPack);

        const battStrap = makeMesh('mast_battery_strap', makeRoundedBox(0.24 * S, 0.036 * S, 0.32 * S, 0.008 * S, 1, 2.5), matTrim);
        battStrap.position.set(L.pedW * 0.5 + 0.10 * S, L.padH + 0.16 * S, -0.04 * S);
        baseGroup.add(battStrap);

        const solarGroup = makeGroup('mast_solar_wing_group');
        solarGroup.position.set(0.46 * S, L.pedH + 0.56 * S, -0.04 * S);
        solarGroup.rotation.set(-0.56, 0.18, -0.14);
        animGroup.add(solarGroup);

        const solarFrame = markNamedPart(makeMesh('mast_solar_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.42 * S, 0.036 * S, 0.014 * S, 2, 2.5)), matTrim));
        solarGroup.add(solarFrame);

        const matSolarCells = makeCanvasDecal('mat_mast_solar_cells', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#122038';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6FA8DC';
            ctx2d.lineWidth = 4;
            for (let cx = 0; cx <= 4; cx++) {
                const x = 14 + cx * ((w - 28) / 4);
                ctx2d.beginPath(); ctx2d.moveTo(x, 14); ctx2d.lineTo(x, h - 14); ctx2d.stroke();
            }
            for (let cy = 0; cy <= 3; cy++) {
                const y = 14 + cy * ((h - 28) / 3);
                ctx2d.beginPath(); ctx2d.moveTo(14, y); ctx2d.lineTo(w - 14, y); ctx2d.stroke();
            }
        }, { width: 256, height: 192, transparent: false, roughness: 0.14, metalness: 0.35 });

        mountSurfaceDecal('mast_solar_cells_decal', solarFrame, matSolarCells, [0.49 * S, 0.35 * S], {
            face: '+z', surfaceOffset: 0.004 * S, parent: solarGroup
        });

        makeStrutBetween(
            'mast_solar_mount_arm',
            [L.rMastBot * 0.85, L.pedH + 0.42 * S, -0.04 * S],
            [0.44 * S, L.pedH + 0.55 * S, -0.05 * S],
            0.022 * S,
            matTrim,
            { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // ---- 5. Top Rotary Communications Array (rotor_pivot at mastTopY) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.mastTopY, 0], {
        role: 'radar_scanner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Centered slew ring & rotary avionics head (eccentricity <= 8%)
    const slewRing = makeMesh('mast_slew_ring', makeLatheProfile([
        [0, -0.02 * S], [0.105 * S, -0.02 * S], [0.105 * S, 0.045 * S], [0.082 * S, 0.065 * S], [0, 0.065 * S]
    ], 16), matMetal);
    rotorPivot.add(slewRing);

    const headBox = markNamedPart(makeMesh('mast_rotary_head', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.19 * S, 0.28 * S, 0.028 * S, 2, smooth)), matRotaryBody));
    headBox.position.set(0, 0.145 * S, 0);
    rotorPivot.add(headBox);

    if (L.hasSatDish) {
        // Forward directional parabolic satcom dish (+Z) balanced by rear RF amplifier (-Z)
        const dishGeo = makeLatheProfile([
            [0, 0.0], [0.09 * S, 0.012 * S], [0.22 * S, 0.048 * S], [L.rDish, 0.115 * S],
            [L.rDish, 0.135 * S], [0.22 * S, 0.066 * S], [0.09 * S, 0.028 * S], [0, 0.018 * S]
        ], 20);
        dishGeo.rotateX(Math.PI * 0.5);
        const dishMesh = markNamedPart(makeMesh('mast_parabolic_dish', dishGeo, matRotaryBody));
        dishMesh.position.set(0, 0.165 * S, 0.165 * S);
        rotorPivot.add(dishMesh);
        dishGeo.dispose();

        const dishRimGeo = new THREE.TorusGeometry(L.rDish, 0.014 * S, 8, 22);
        const dishRim = makeMesh('mast_dish_rim', dishRimGeo, matMetal);
        dishRim.position.set(0, 0.165 * S, 0.292 * S);
        rotorPivot.add(dishRim);
        dishRimGeo.dispose();

        const feedHorn = makeMesh('mast_dish_feed_horn', makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.042 * S, 0.035 * S], [0.026 * S, 0.075 * S], [0, 0.075 * S]
        ], 12), matRotaryTrim);
        feedHorn.rotation.x = Math.PI * 0.5;
        feedHorn.position.set(0, 0.165 * S, 0.34 * S);
        rotorPivot.add(feedHorn);

        for (let s = 0; s < 3; s++) {
            const ang = (s * 120 * Math.PI) / 180 + Math.PI * 0.5;
            makeStrutBetween(
                `mast_feed_strut_${s + 1}`,
                [Math.cos(ang) * L.rDish * 0.72, 0.165 * S + Math.sin(ang) * L.rDish * 0.72, 0.255 * S],
                [0, 0.165 * S, 0.36 * S],
                0.008 * S,
                matMetal,
                { embed: 0.012 * S, radialSeg: 6, parent: rotorPivot }
            );
        }

        // Rear RF amplifier counterweight (-Z) to keep rotary head centered
        const rfAmp = markNamedPart(makeMesh('mast_rf_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.16 * S, 0.15 * S, 0.020 * S, 2, 2.5)), matRotaryTrim));
        rfAmp.position.set(0, 0.145 * S, -0.195 * S);
        rotorPivot.add(rfAmp);

        // Twin side Yagi dipole crossbars (±X)
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `mast_yagi_boom_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.11 * S, 0.165 * S, 0],
                [sx * 0.42 * S, 0.165 * S, 0],
                0.014 * S,
                matMetal,
                { embed: 0.016 * S, radialSeg: 8, parent: rotorPivot }
            );
            const dipole = makeMesh(`mast_yagi_dipole_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.34 * S, 0.022 * S, 0.006 * S, 1, 2.4), matRotaryTrim);
            dipole.position.set(sx * 0.36 * S, 0.165 * S, 0);
            rotorPivot.add(dipole);
        }
    } else {
        // Compact 4-sector phased array paddles + radome cap
        const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.30 * S, 0.048 * S, 0.014 * S, 2, 2.4));
        for (let p = 0; p < 4; p++) {
            const ang = (p * Math.PI) / 2;
            const paddle = markNamedPart(makeMesh(`mast_sector_paddle_${p + 1}`, paddleGeo, matRotaryBody));
            paddle.position.set(Math.sin(ang) * 0.175 * S, 0.17 * S, Math.cos(ang) * 0.175 * S);
            paddle.rotation.y = ang;
            rotorPivot.add(paddle);
        }
        paddleGeo.dispose();
    }

    // Top aviation obstruction strobe beacon + twin tactical whip antennas
    const beaconBase = makeMesh('mast_beacon_base', makeLatheProfile([
        [0, 0], [0.064 * S, 0], [0.064 * S, 0.035 * S], [0.048 * S, 0.055 * S], [0, 0.055 * S]
    ], 12), matRotaryTrim);
    beaconBase.position.set(0, 0.235 * S, 0);
    rotorPivot.add(beaconBase);

    const beaconDome = markNamedPart(makeMesh('mast_strobe_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlow, false));
    beaconDome.position.set(0, 0.312 * S, 0);
    rotorPivot.add(beaconDome);

    const whipGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.014 * S, 0.06 * S], [0.008 * S, 0.48 * S], [0.014 * S, 0.50 * S], [0, 0.52 * S]
    ], 8);
    for (const sx of [-1, 1]) {
        const whip = makeMesh(`mast_whip_antenna_${sx > 0 ? 'l' : 'r'}`, whipGeo, matRotaryTrim);
        whip.position.set(sx * 0.088 * S, 0.23 * S, -0.06 * S);
        whip.rotation.z = -sx * 0.08;
        rotorPivot.add(whip);
    }
    whipGeo.dispose();

    // ---- 6. Sockets & Colliders ----
    addSocket('port_a', animGroup, [-0.22 * S, L.padH + 0.10 * S, -L.pedD * 0.50 - 0.072 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.22 * S, L.padH + 0.10 * S, -L.pedD * 0.50 - 0.072 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('beacon_fx', rotorPivot, [0, 0.365 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_mast_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([mastColGroup, rotorPivot], { name: 'col_mast_column', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });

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