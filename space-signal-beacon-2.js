// Asset: space_signal_beacon | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Deployed orbital telemetry & signal relay beacon with spinning transponder fins and gimbal core.

export const meta = {
    id: 'space_signal_beacon',
    name: 'Space Signal Beacon',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'signal_beacon'],
    sceneTags: ['space', 'beacon', 'signal', 'radar', 'relay', 'scifi', 'machinery', 'orbital'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'deep_cobalt', 'rescue_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        finCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasSolarWings: { type: 'boolean', group: 'structure', default: true },
        hasGyroRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Relay',
            values: { colorway: 'orbital_white', accentColor: '', finCount: 4, hasSolarWings: true, hasGyroRings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Drop',
            values: { colorway: 'deep_cobalt', accentColor: '', finCount: 3, hasSolarWings: false, hasGyroRings: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Deep-Space Array',
            values: { colorway: 'rescue_amber', accentColor: '', finCount: 6, hasSolarWings: true, hasGyroRings: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Active Transponder',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', finCount: 5, hasSolarWings: true, hasGyroRings: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Orbital Gyro Spire',
            values: { colorway: 'deep_cobalt', accentColor: '#FF9E2C', finCount: 4, hasSolarWings: false, hasGyroRings: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_solar_relay', 'lunar_rover_drone', 'deep_space_cryo_pod', 'planetary_drill_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'deep_cobalt', 'rescue_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const finCount = clampInt(options.finCount, 3, 6, 4);
    const hasSolarWings = options.hasSolarWings !== undefined ? Boolean(options.hasSolarWings) : true;
    const hasGyroRings = options.hasGyroRings !== undefined ? Boolean(options.hasGyroRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, finCount, hasSolarWings, hasGyroRings, nightMode, scale: S });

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
        orbital_white: { body: '#E6ECF2', trim: '#3A414A', metal: '#D4A24C', rubber: '#252932', solar: '#1B3A6B', glow: '#00E5FF' },
        deep_cobalt: { body: '#2F5FA8', trim: '#2E3540', metal: '#B8C4D0', rubber: '#20242C', solar: '#14294A', glow: '#FF9E2C' },
        rescue_amber: { body: '#E07A2E', trim: '#363C45', metal: '#DCE4EC', rubber: '#23272F', solar: '#1C3654', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        finCount,
        hasSolarWings,
        hasGyroRings,
        footH: 0.065 * S,
        rFoot: 0.11 * S,
        legSpanR: 0.62 * S,
        plinthBotY: 0.04 * S,
        plinthTopY: 0.24 * S,
        rPlinthBot: 0.44 * S,
        rPlinthTop: 0.36 * S,
        bodyW: 0.58 * S,
        bodyH: 0.54 * S,
        bodyD: 0.54 * S,
        bodyCenterY: 0.49 * S,
        portY: 0.48 * S,
        mastBotY: 0.74 * S,
        mastTopY: 1.22 * S,
        rMastBot: 0.23 * S,
        rMastTop: 0.155 * S,
        rotorY: 1.24 * S,
        rRotorHub: 0.195 * S,
        rRotorSpan: 0.44 * S,
        coreY: 1.62 * S,
        rCore: 0.115 * S,
        rOuterRing: 0.34 * S,
        rInnerRing: 0.255 * S,
        spireTopY: 2.08 * S
    });

    const matBody = makeMat('mat_beacon_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.08, hdrMetalness: 0.22,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_beacon_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.22, hdrMetalness: 0.48,
        microKind: 'carbon_weave', weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_beacon_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRotorBody = makeMat('mat_beacon_rotor_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.10, aoAxis: 'radial_y'
    });
    const matRotorMetal = makeMat('mat_beacon_rotor_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matInnerRing = makeMat('mat_beacon_inner_ring', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_beacon_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matSolar = makeMat('mat_beacon_solar', 'glass_clear', {
        color: pal.solar, roughness: 0.14, metalness: 0.36, hdrMetalness: 0.62
    });
    const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_beacon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beacon_body) matByName.mat_beacon_body.color.set(p.body);
        if (matByName.mat_beacon_rotor_body) matByName.mat_beacon_rotor_body.color.set(p.body);
        if (matByName.mat_beacon_trim) matByName.mat_beacon_trim.color.set(p.trim);
        if (matByName.mat_beacon_metal) matByName.mat_beacon_metal.color.set(p.metal);
        if (matByName.mat_beacon_rotor_metal) matByName.mat_beacon_rotor_metal.color.set(p.metal);
        if (matByName.mat_beacon_rubber) matByName.mat_beacon_rubber.color.set(p.rubber);
        if (matByName.mat_beacon_solar) matByName.mat_beacon_solar.color.set(p.solar);
        if (matByName.mat_beacon_glow) {
            matByName.mat_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_beacon_glow, g, 0.35);
            setNightEmissive(matByName.mat_beacon_glow, g, 1.65);
        }
    });

    // 1. Primary Base Plinth & 4 Splayed Stabilizer Outrigger Legs
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthBotY],
        [L.rPlinthBot, L.plinthBotY],
        [L.rPlinthBot, L.plinthBotY + 0.06 * S],
        [L.rPlinthBot * 0.92, L.plinthBotY + 0.10 * S],
        [L.rPlinthTop, L.plinthTopY - 0.03 * S],
        [L.rPlinthTop * 0.94, L.plinthTopY],
        [0, L.plinthTopY]
    ], 16));
    const plinthMesh = markNamedPart(makeMesh('beacon_base_plinth', plinthGeo, matTrim));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footPadGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot, 0],
        [L.rFoot * 1.04, L.footH * 0.45],
        [L.rFoot * 0.84, L.footH],
        [0, L.footH]
    ], 12);
    const ankleCollarGeo = makeLatheProfile([
        [0, 0],
        [0.068 * S, 0],
        [0.068 * S, 0.045 * S],
        [0.052 * S, 0.062 * S],
        [0, 0.062 * S]
    ], 10);

    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (let i = 0; i < legAngles.length; i++) {
        const ang = legAngles[i];
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const fx = cx * L.legSpanR;
        const fz = cz * L.legSpanR;

        const pad = makeMesh(`beacon_foot_pad_${i + 1}`, footPadGeo, matRubber);
        pad.position.set(fx, 0, fz);
        animGroup.add(pad);

        const collar = makeMesh(`beacon_ankle_collar_${i + 1}`, ankleCollarGeo, matMetal);
        collar.position.set(fx, L.footH - 0.01 * S, fz);
        animGroup.add(collar);

        makeStrutBetween(
            `beacon_leg_strut_${i + 1}`,
            [cx * (L.rPlinthTop * 0.78), L.plinthTopY + 0.08 * S, cz * (L.rPlinthTop * 0.78)],
            [fx, L.footH + 0.03 * S, fz],
            [0.046 * S, 0.038 * S],
            matBody,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `beacon_leg_brace_${i + 1}`,
            [cx * (L.rPlinthBot * 0.86), L.plinthBotY + 0.045 * S, cz * (L.rPlinthBot * 0.86)],
            [cx * (L.legSpanR * 0.72), L.footH + 0.08 * S, cz * (L.legSpanR * 0.72)],
            [0.024 * S, 0.024 * S],
            matMetal,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }
    footPadGeo.dispose();
    ankleCollarGeo.dispose();

    // 2. Main Transceiver Chassis, Telemetry Screen (+Z) & Back Heat-Sink (-Z)
    const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.045 * S, 2, 2.45, 0.88));
    const chassisMesh = markNamedPart(makeMesh('beacon_main_chassis', chassisGeo, matBody));
    chassisMesh.position.set(0, L.bodyCenterY, 0);
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    const collarTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.94, 0.065 * S, L.bodyD * 0.94, 0.02 * S, 2, 2.5));
    const collarTrim = makeMesh('beacon_shoulder_collar', collarTrimGeo, matTrim);
    collarTrim.position.set(0, L.bodyCenterY + L.bodyH * 0.5 - 0.02 * S, 0);
    animGroup.add(collarTrim);
    collarTrimGeo.dispose();

    // Front recessed telemetry console (+Z)
    const consoleBezelGeo = makeRecessedPanel(0.36 * S, 0.25 * S, 0.055 * S, 0.028 * S, 0.022 * S, 0.009 * S, { face: '+z' });
    const consoleBezel = markNamedPart(makeMesh('beacon_telemetry_bezel', consoleBezelGeo, matTrim));
    consoleBezel.position.set(0, L.bodyCenterY + 0.03 * S, L.bodyD * 0.5 + 0.012 * S);
    animGroup.add(consoleBezel);
    consoleBezelGeo.dispose();

    const screenPlateGeo = makeRoundedBox(0.30 * S, 0.19 * S, 0.012 * S, 0.004 * S, 1, 2.6);
    const screenPlate = makeMesh('beacon_telemetry_screen_plate', screenPlateGeo, matTrim);
    screenPlate.position.set(0, L.bodyCenterY + 0.03 * S, L.bodyD * 0.5 + 0.020 * S);
    animGroup.add(screenPlate);
    screenPlateGeo.dispose();

    const matTelemetryDecal = makeCanvasDecal('mat_beacon_telemetry_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B131E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.22)';
        ctx2d.lineWidth = 3;
        for (let gx = 32; gx < w; gx += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        for (let px = 28; px <= w - 28; px += 10) {
            const u = (px - 28) / (w - 56);
            const py = h * 0.58 + Math.sin(u * Math.PI * 6) * (h * 0.18) * Math.sin(u * Math.PI);
            if (px === 28) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('TX-09 RELAY', 26, 48, w - 52);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('LOCK 98.4%', 26, h - 24, w - 52);
    }, {
        width: 512, height: 320, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('beacon_telemetry_decal', screenPlate, matTelemetryDecal, [0.28 * S, 0.175 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Back-3/4 heat-sink fins & circular pressure/signal gauge (-Z)
    const finBarGeo = makeRoundedBox(0.36 * S, 0.026 * S, 0.055 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const finBar = makeMesh(`beacon_rear_heatsink_${f + 1}`, finBarGeo, matTrim);
        finBar.position.set(0, L.bodyCenterY - 0.14 * S + f * 0.065 * S, -(L.bodyD * 0.5 + 0.015 * S));
        animGroup.add(finBar);
    }
    finBarGeo.dispose();

    const dialHousingGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.032 * S], [0.082 * S, 0.042 * S], [0, 0.042 * S]
    ], 16);
    dialHousingGeo.rotateX(-Math.PI * 0.5);
    const dialHousing = makeMesh('beacon_rear_dial_housing', dialHousingGeo, matMetal);
    dialHousing.position.set(0, L.bodyCenterY + 0.15 * S, -(L.bodyD * 0.5 - 0.005 * S));
    animGroup.add(dialHousing);
    dialHousingGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_beacon_rear_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121821';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('kPa', w * 0.36, h * 0.80, w * 0.36);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('beacon_rear_dial_decal', dialHousing, matDialDecal, [0.145 * S, 0.145 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Side Flanged Conduit Ports (±X)
    const portGeo = makeLatheProfile([
        [0, 0], [0.125 * S, 0], [0.125 * S, 0.032 * S], [0.095 * S, 0.032 * S],
        [0.095 * S, 0.12 * S], [0.068 * S, 0.12 * S], [0, 0.12 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`beacon_pipe_port_${sgn > 0 ? 'l' : 'r'}`, portGeo, matMetal);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.bodyW * 0.46), L.portY, 0);
        animGroup.add(port);
    }
    portGeo.dispose();

    // Hero Asymmetric Accent: External Power Cell Canister + Braided Conduit on Right-Rear Lower Flank
    const cellGeo = makeLatheProfile([
        [0, 0], [0.082 * S, 0], [0.088 * S, 0.03 * S], [0.088 * S, 0.26 * S],
        [0.072 * S, 0.29 * S], [0.042 * S, 0.29 * S], [0.042 * S, 0.315 * S], [0, 0.315 * S]
    ], 12);
    const powerCell = markNamedPart(makeMesh('beacon_aux_power_cell', cellGeo, matMetal));
    powerCell.position.set(-0.33 * S, L.plinthTopY + 0.04 * S, -0.17 * S);
    animGroup.add(powerCell);
    cellGeo.dispose();

    makeStrutBetween(
        'beacon_cell_bracket',
        [-0.24 * S, L.plinthTopY + 0.18 * S, -0.16 * S],
        [-0.33 * S, L.plinthTopY + 0.18 * S, -0.17 * S],
        [0.026 * S, 0.026 * S],
        matTrim,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    const cableGeo = makeTaperedTube([
        [-0.33 * S, L.plinthTopY + 0.31 * S, -0.17 * S],
        [-0.35 * S, L.plinthTopY + 0.44 * S, -0.16 * S],
        [-0.24 * S, L.plinthTopY + 0.46 * S, -0.14 * S]
    ], 0.018 * S, 10, 8);
    animGroup.add(makeMesh('beacon_power_cable', cableGeo, matRubber));
    cableGeo.dispose();

    // 3. Optional Deployable Solar Collector Wings (Strictly Below Upper Rotor Sweep)
    if (hasSolarWings) {
        const wingFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.032 * S, 0.34 * S, 0.010 * S, 1, 2.5));
        const wingCellGeo = makeRoundedBox(0.40 * S, 0.012 * S, 0.28 * S, 0.004 * S, 1, 2.6);
        const busBarGeo = makeRoundedBox(0.41 * S, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.6);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `beacon_solar_boom_${tag}`,
                [sgn * (L.bodyW * 0.45), L.bodyCenterY + 0.14 * S, 0],
                [sgn * 0.56 * S, L.bodyCenterY + 0.23 * S, 0],
                [0.028 * S, 0.024 * S],
                matMetal,
                { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
            );
            const wingGroup = new THREE.Group();
            wingGroup.name = `beacon_solar_wing_${tag}_grp`;
            wingGroup.position.set(sgn * 0.66 * S, L.bodyCenterY + 0.25 * S, 0);
            wingGroup.rotation.z = sgn * 0.24;

            wingGroup.add(markNamedPart(makeMesh(`beacon_solar_frame_${tag}`, wingFrameGeo, matTrim)));
            const cellTop = makeMesh(`beacon_solar_cell_top_${tag}`, wingCellGeo, matSolar);
            cellTop.position.y = 0.016 * S;
            const cellBot = makeMesh(`beacon_solar_cell_bot_${tag}`, wingCellGeo, matSolar);
            cellBot.position.y = -0.016 * S;
            wingGroup.add(cellTop, cellBot);

            for (const bz of [-0.07 * S, 0.07 * S]) {
                const bar = makeMesh(`beacon_solar_bus_${tag}_${bz > 0 ? 'f' : 'b'}`, busBarGeo, matMetal);
                bar.position.set(0, 0.023 * S, bz);
                wingGroup.add(bar);
            }
            animGroup.add(wingGroup);
        }
        wingFrameGeo.dispose();
        wingCellGeo.dispose();
        busBarGeo.dispose();
    }

    // 4. Tapered Mast Column & Slew Gear Ring
    const mastGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.mastBotY],
        [L.rMastBot, L.mastBotY],
        [L.rMastBot * 0.92, L.mastBotY + 0.10 * S],
        [L.rMastTop, L.mastTopY - 0.08 * S],
        [L.rMastTop * 1.18, L.mastTopY - 0.05 * S],
        [L.rMastTop * 1.18, L.mastTopY],
        [0, L.mastTopY]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('beacon_mast_column', mastGeo, matBody)));
    mastGeo.dispose();

    const slewGearGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(16, 0.215 * S, 0.185 * S, 0.46), 0.055 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 })
    );
    const slewGear = makeMesh('beacon_slew_ring', slewGearGeo, matMetal);
    slewGear.position.set(0, L.mastTopY - 0.045 * S, 0);
    animGroup.add(slewGear);
    slewGearGeo.dispose();

    // Central emitter pedestal stalk rising cleanly through rotor center to support core_pivot
    const stalkGeo = makeLatheProfile([
        [0, L.mastTopY - 0.02 * S],
        [0.105 * S, L.mastTopY - 0.02 * S],
        [0.095 * S, L.coreY - 0.14 * S],
        [0.135 * S, L.coreY - 0.10 * S],
        [0.135 * S, L.coreY - 0.07 * S],
        [0, L.coreY - 0.07 * S]
    ], 14);
    animGroup.add(makeMesh('beacon_emitter_stalk', stalkGeo, matTrim));
    stalkGeo.dispose();

    // 5. Continuous Rotary Transponder Array (rotor_pivot centered at [0, rotorY, 0])
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorHubGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rRotorHub, -0.045 * S], [L.rRotorHub * 1.04, 0],
        [L.rRotorHub, 0.055 * S], [L.rRotorHub * 0.78, 0.08 * S], [0, 0.08 * S]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('beacon_rotor_hub', rotorHubGeo, matRotorMetal)));
    rotorHubGeo.dispose();

    const finProfile = [
        [0.14 * S, -0.03 * S],
        [L.rRotorSpan, 0.02 * S],
        [L.rRotorSpan * 0.94, 0.14 * S],
        [0.24 * S, 0.09 * S],
        [0.14 * S, 0.05 * S]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finProfile, 0.042 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    const tipPodGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);

    for (let i = 0; i < L.finCount; i++) {
        const ang = (i / L.finCount) * Math.PI * 2;
        const finWrap = new THREE.Group();
        finWrap.rotation.y = ang;
        finWrap.add(makeMesh(`beacon_rotor_fin_${i + 1}`, finGeo, matRotorBody));
        const tipGlow = makeMesh(`beacon_fin_strobe_${i + 1}`, tipPodGeo, matGlow, false);
        tipGlow.position.set(L.rRotorSpan * 0.97, 0.085 * S, 0);
        finWrap.add(tipGlow);
        rotorPivot.add(finWrap);
    }
    finGeo.dispose();
    tipPodGeo.dispose();

    // 6. Central Energy Core (core_pivot) & Protective Glass Containment Dome
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const crystalRawGeo = makeLatheProfile([
        [0, -0.11 * S],
        [L.rCore * 0.72, -0.055 * S],
        [L.rCore, 0],
        [L.rCore * 0.72, 0.065 * S],
        [0, 0.14 * S]
    ], 8);
    const crystalGeo = makeFaceted(crystalRawGeo, true);
    corePivot.add(markNamedPart(makeMesh('beacon_energy_core', crystalGeo, matGlow, false)));
    crystalGeo.dispose();

    const domeGeo = makeLatheProfile([
        [0, -0.09 * S],
        [0.142 * S, -0.09 * S],
        [0.155 * S, 0.0],
        [0.140 * S, 0.11 * S],
        [0.090 * S, 0.175 * S],
        [0, 0.195 * S]
    ], 16);
    const domeMesh = makeMesh('beacon_core_glass_dome', domeGeo, matGlass, false);
    domeMesh.position.set(0, L.coreY, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    // Top crown spire anchored cleanly to glass dome cap
    const crownGeo = makeLatheProfile([
        [0, L.coreY + 0.17 * S],
        [0.082 * S, L.coreY + 0.17 * S],
        [0.068 * S, L.coreY + 0.22 * S],
        [0.024 * S, L.coreY + 0.26 * S],
        [0.014 * S, L.spireTopY - 0.03 * S],
        [0, L.spireTopY]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('beacon_top_spire', crownGeo, matMetal)));
    crownGeo.dispose();

    const spireBeaconGeo = new THREE.SphereGeometry(0.030 * S, 10, 8);
    const spireBeacon = makeMesh('beacon_spire_strobe', spireBeaconGeo, matGlow, false);
    spireBeacon.position.set(0, L.spireTopY, 0);
    animGroup.add(spireBeacon);
    spireBeaconGeo.dispose();

    // 7. Optional Concentric Counter-Rotating Gimbal Rings (ring_outer_pivot -> ring_inner_pivot)
    if (hasGyroRings) {
        const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const outerRingGeo = new THREE.TorusGeometry(L.rOuterRing, 0.022 * S, 10, 28);
        ringOuterPivot.add(markNamedPart(makeMesh('beacon_gyro_ring_outer', outerRingGeo, matRotorMetal)));
        outerRingGeo.dispose();

        // Lower yoke bridge anchoring outer ring to central stalk collar (zero floating)
        makeStrutBetween(
            'beacon_gyro_yoke_post',
            [0, -L.rOuterRing + 0.01 * S, 0],
            [0, -(L.coreY - L.mastTopY) + 0.06 * S, 0],
            [0.026 * S, 0.032 * S],
            matRotorMetal,
            { embed: 0.018 * S, radialSeg: 8, parent: ringOuterPivot }
        );

        // Twin gimbal axle pins along ±X bridging outer ring to inner ring
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `beacon_gimbal_pin_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * L.rOuterRing, 0, 0],
                [sgn * L.rInnerRing, 0, 0],
                [0.016 * S, 0.016 * S],
                matRotorMetal,
                { embed: 0.015 * S, radialSeg: 8, parent: ringOuterPivot }
            );
        }

        const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: 28, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const innerRingGeo = new THREE.TorusGeometry(L.rInnerRing, 0.017 * S, 10, 24);
        innerRingGeo.rotateY(Math.PI * 0.5);
        ringInnerPivot.add(markNamedPart(makeMesh('beacon_gyro_ring_inner', innerRingGeo, matInnerRing)));
        innerRingGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.bodyW * 0.46 + 0.12 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.bodyW * 0.46 + 0.12 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinthMesh, chassisMesh], { name: 'col_beacon_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(animGroup, { name: 'col_beacon_envelope', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });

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