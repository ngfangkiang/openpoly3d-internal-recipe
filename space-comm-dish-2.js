// Asset: space_comm_dish | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Blueprint: Octagonal anchor base + telemetry console + 360deg azimuth slew yoke + gimbaled parabolic dish & emitter core

export const meta = {
    id: 'space_comm_dish',
    name: 'Deep-Space Comm Dish',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'radar_tracking', 'pipe_ports'],
    sceneTags: ['space', 'comm', 'dish', 'radar', 'antenna', 'satellite', 'relay', 'scifi', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'mars_telemetry', 'stealth_array'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishRadius: { type: 'number', group: 'proportion', default: 0.92, min: 0.72, max: 1.15, step: 0.05 },
        dishTiltDeg: { type: 'number', group: 'proportion', default: 28, min: 10, max: 52, step: 2 },
        hasSolarWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White Relay', values: { colorway: 'orbital_white', accentColor: '', dishRadius: 0.92, dishTiltDeg: 28, hasSolarWings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Recon Dish', values: { colorway: 'stealth_array', accentColor: '', dishRadius: 0.72, dishTiltDeg: 18, hasSolarWings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Mars Deep-Space Array', values: { colorway: 'mars_telemetry', accentColor: '', dishRadius: 1.12, dishTiltDeg: 38, hasSolarWings: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Uplink', values: { colorway: 'orbital_white', accentColor: '#00E5FF', dishRadius: 0.96, dishTiltDeg: 34, hasSolarWings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stealth High-Angle Array', values: { colorway: 'stealth_array', accentColor: '#FF9E2C', dishRadius: 0.86, dishTiltDeg: 46, hasSolarWings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['space_habitat_dome', 'space_lunar_rover', 'space_solar_generator', 'space_cargo_lander'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeGroup, makeOffsetGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, buildTelescopingPiston, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'mars_telemetry', 'stealth_array'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishRadius = clamp(options.dishRadius, 0.72, 1.15, 0.92);
    const dishTiltDeg = clamp(options.dishTiltDeg, 10, 52, 28);
    const hasSolarWings = options.hasSolarWings !== undefined ? Boolean(options.hasSolarWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, dishRadius, dishTiltDeg, hasSolarWings, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { dish: '#E8EEF4', housing: '#3B4452', metal: '#B8C4D0', trim: '#D4A24C', base: '#2B303A', glow: '#00E5FF' },
        mars_telemetry: { dish: '#E2DDD5', housing: '#5A3A2B', metal: '#C8A679', trim: '#D96B27', base: '#332C2A', glow: '#FF9E2C' },
        stealth_array: { dish: '#4A5362', housing: '#262C36', metal: '#8894A4', trim: '#5E6B7D', base: '#1E222A', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDishVal = dishRadius * S;
    const yokeHVal = Math.max(0.58 * S, rDishVal * 0.68);
    const L = strictLayout({
        S,
        rBase: 0.86 * S,
        baseH: 0.22 * S,
        rPedestal: 0.46 * S,
        pedestalH: 0.78 * S,
        slewY: 1.00 * S,
        rSlew: 0.44 * S,
        deckH: 0.14 * S,
        yokeH: yokeHVal,
        yokeHalfW: 0.36 * S,
        trunnionY: 1.00 * S + 0.14 * S + yokeHVal,
        rDish: rDishVal,
        dishDepth: rDishVal * 0.34,
        focalZ: rDishVal * 0.68,
        rHub: rDishVal * 0.30,
        rFeed: 0.11 * S,
        tiltRad: (dishTiltDeg * Math.PI) / 180,
        portY: 0.56 * S,
        hasSolarWings: hasSolarWings ? 1 : 0
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matDish = makeMat('mat_comm_dish', 'primary_surface', {
        color: pal.dish, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
    });
    const matHousing = makeMat('mat_comm_housing', 'secondary_trim', {
        color: pal.housing, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_comm_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_comm_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matRotaryMetal = makeMat('mat_comm_rotary', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matCoreRing = makeMat('mat_comm_core_ring', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matChrome = makeMat('mat_comm_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBase = makeMat('mat_comm_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matGlass = makeMat('mat_comm_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_comm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_comm_dish) matByName.mat_comm_dish.color.set(p.dish);
        if (matByName.mat_comm_housing) matByName.mat_comm_housing.color.set(p.housing);
        if (matByName.mat_comm_metal) matByName.mat_comm_metal.color.set(p.metal);
        if (matByName.mat_comm_rotary) matByName.mat_comm_rotary.color.set(p.metal);
        if (matByName.mat_comm_trim) matByName.mat_comm_trim.color.set(p.trim);
        if (matByName.mat_comm_core_ring) matByName.mat_comm_core_ring.color.set(p.trim);
        if (matByName.mat_comm_base) matByName.mat_comm_base.color.set(p.base);
        if (matByName.mat_comm_glow) {
            matByName.mat_comm_glow.color.set(g);
            setDayEmissive(matByName.mat_comm_glow, g, 0.35);
            setNightEmissive(matByName.mat_comm_glow, g, 1.65);
        }
    });

    // ---- 1. Static Grounded Foundation & Lower Pedestal ----
    const baseGroup = makeGroup('comm_base_assembly');
    animGroup.add(baseGroup);

    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase, L.baseH * 0.65],
        [L.rBase * 0.90, L.baseH], [0, L.baseH]
    ], 8);
    const plinth = markNamedPart(makeMesh('comm_octagonal_plinth', bakeConvexEdgeHighlight(plinthGeo), matBase));
    baseGroup.add(plinth);

    const upperPadGeo = makeLatheProfile([
        [0, L.baseH - 0.01 * S], [L.rPedestal * 1.24, L.baseH - 0.01 * S],
        [L.rPedestal * 1.18, L.baseH + 0.09 * S], [0, L.baseH + 0.09 * S]
    ], 12);
    const upperPad = makeMesh('comm_pedestal_collar', upperPadGeo, matHousing);
    baseGroup.add(upperPad);

    const pedGeo = makeLatheProfile([
        [0, L.baseH + 0.06 * S], [L.rPedestal, L.baseH + 0.06 * S],
        [L.rPedestal * 0.94, L.slewY - 0.14 * S],
        [L.rPedestal * 1.04, L.slewY - 0.08 * S],
        [L.rPedestal * 1.04, L.slewY + 0.01 * S], [0, L.slewY + 0.01 * S]
    ], 12);
    const pedestal = markNamedPart(makeMesh('comm_pedestal_tower', bakeConvexEdgeHighlight(pedGeo), matHousing));
    baseGroup.add(pedestal);

    const footPadGeo = makeRoundedBox(0.24 * S, 0.10 * S, 0.28 * S, 0.02 * S, 2, smooth);
    const boltGeo = makeRoundedBox(0.055 * S, 0.036 * S, 0.055 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const rFoot = L.rBase * 1.04;
        const foot = makeMesh(`comm_outrigger_foot_${i + 1}`, footPadGeo, matHousing);
        foot.position.set(cx * rFoot, 0.05 * S, cz * rFoot);
        foot.rotation.y = -ang + Math.PI * 0.5;
        baseGroup.add(foot);

        const strut = makeStrutBetween(
            `comm_outrigger_strut_${i + 1}`,
            [cx * (L.rPedestal * 0.86), L.baseH + 0.44 * S, cz * (L.rPedestal * 0.86)],
            [cx * (rFoot * 0.94), 0.08 * S, cz * (rFoot * 0.94)],
            [0.055 * S, 0.068 * S],
            matMetal,
            { embed: 0.025 * S, radialSeg: 8, parent: baseGroup }
        );
        strut.castShadow = true;

        const bolt = makeMesh(`comm_foot_bolt_${i + 1}`, boltGeo, matTrim);
        bolt.position.set(cx * (rFoot + 0.04 * S), 0.11 * S, cz * (rFoot + 0.04 * S));
        bolt.rotation.y = -ang;
        baseGroup.add(bolt);
    }
    footPadGeo.dispose();
    boltGeo.dispose();

    // Standard side pipe ports (port_a, port_b) on pedestal flanks
    const flangeGeo = makeLatheProfile([
        [0.06 * S, 0], [0.12 * S, 0], [0.12 * S, 0.035 * S],
        [0.095 * S, 0.035 * S], [0.095 * S, 0.16 * S], [0.06 * S, 0.16 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`comm_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rPedestal * 0.92), L.portY, 0);
        baseGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // Front recessed telemetry console box (low profile, well below slewY)
    const consoleBox = markNamedPart(makeMesh(
        'comm_telemetry_console',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.42 * S, 0.34 * S, 0.20 * S, 0.045 * S, 0.032 * S, 0.014 * S, { face: '+z' })),
        matHousing
    ));
    consoleBox.position.set(0.10 * S, L.baseH + 0.28 * S, L.rPedestal * 0.96);
    baseGroup.add(consoleBox);

    const matScreenDecal = makeCanvasDecal('mat_comm_screen_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1622';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E3A52';
        ctx2d.lineWidth = 3;
        for (let gx = 40; gx < w; gx += 64) {
            ctx2d.beginPath(); ctx2d.moveTo(gx, 24); ctx2d.lineTo(gx, h - 24); ctx2d.stroke();
        }
        for (let gy = 40; gy < h; gy += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(24, gy); ctx2d.lineTo(w - 24, gy); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        for (let x = 28; x <= w - 28; x += 12) {
            const t = (x - 28) / (w - 56);
            const y = h * 0.56 - Math.sin(t * Math.PI * 6) * (h * 0.22) * Math.sin(t * Math.PI);
            if (x === 28) ctx2d.moveTo(x, y);
            else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('DEEP-SPACE LINK', 28, 52, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('LOCK 99.4% // TX', 28, h - 26, w - 56);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('comm_console_screen', consoleBox, matScreenDecal, [0.31 * S, 0.23 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.032 * S, surfaceOffset: 0.004 * S, parent: baseGroup
    });

    const screenGlass = makeMesh('comm_console_glass', makeRoundedBox(0.32 * S, 0.24 * S, 0.012 * S, 0.004 * S, 1, 2.4), matGlass, false);
    screenGlass.position.set(0.10 * S, L.baseH + 0.28 * S, L.rPedestal * 0.96 + 0.094 * S);
    baseGroup.add(screenGlass);

    // Circular signal gauge mounted asymmetrically on the left side of the front pedestal
    const rGaugeFace = 0.088 * S;
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [rGaugeFace * 1.18, 0], [rGaugeFace * 1.18, 0.07 * S],
        [rGaugeFace * 1.04, 0.09 * S], [0, 0.09 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = makeMesh('comm_signal_gauge_bezel', gaugeBodyGeo, matTrim);
    gaugeBody.position.set(-0.24 * S, L.baseH + 0.34 * S, L.rPedestal * 0.92);
    baseGroup.add(gaugeBody);

    const matGaugeDecal = makeCanvasDecal('mat_comm_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.8, Math.PI * 2.1); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('dBm', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('comm_signal_gauge_face', gaugeBody, matGaugeDecal, [rGaugeFace * 1.80, rGaugeFace * 1.80], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: baseGroup
    });

    // Rear pedestal cooling radiator fins & armored power conduit (back_34 detail)
    const rearBox = makeMesh('comm_rear_power_box', makeRoundedBox(0.42 * S, 0.40 * S, 0.16 * S, 0.025 * S, 2, smooth), matHousing);
    rearBox.position.set(0, L.baseH + 0.32 * S, -L.rPedestal * 0.94);
    baseGroup.add(rearBox);

    const finGeo = makeRoundedBox(0.36 * S, 0.024 * S, 0.06 * S, 0.006 * S, 1, 2.4);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`comm_rear_radiator_fin_${f + 1}`, finGeo, matMetal);
        fin.position.set(0, L.baseH + 0.18 * S + f * 0.072 * S, -L.rPedestal * 0.94 - 0.095 * S);
        baseGroup.add(fin);
    }
    finGeo.dispose();

    const conduitGeo = makeTaperedTube([
        [-0.22 * S, L.baseH + 0.02 * S, -L.rPedestal * 1.12],
        [-0.22 * S, L.baseH + 0.24 * S, -L.rPedestal * 1.14],
        [-0.14 * S, L.baseH + 0.42 * S, -L.rPedestal * 0.98]
    ], 0.032 * S, 12, 8);
    baseGroup.add(makeMesh('comm_power_conduit', conduitGeo, matTrim));

    // ---- 2. Azimuth Slew-Ring & Rotating Turntable Yoke (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 3.5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(24, L.rSlew * 1.08, L.rSlew * 0.94, 0.48),
        0.09 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewGear = markNamedPart(makeMesh('comm_slew_ring_gear', slewGearGeo, matRotaryMetal));
    slewGear.position.set(0, 0.045 * S, 0);
    turretYaw.add(slewGear);

    const deckGeo = makeLatheProfile([
        [0, 0.075 * S], [L.rSlew * 1.12, 0.075 * S],
        [L.rSlew * 1.16, 0.12 * S], [L.rSlew * 1.06, L.deckH + 0.04 * S],
        [0, L.deckH + 0.04 * S]
    ], 12);
    const turntableDeck = markNamedPart(makeMesh('comm_turntable_deck', bakeConvexEdgeHighlight(deckGeo), matRotaryMetal));
    turretYaw.add(turntableDeck);

    // Twin U-shaped yoke arms supporting the elevation trunnion
    const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.yokeH + 0.06 * S, 0.30 * S, 0.028 * S, 2, smooth, 0.78));
    const trunnionCapGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.055 * S], [0.09 * S, 0.075 * S], [0, 0.075 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`comm_yoke_arm_${tag}`, yokeArmGeo, matDish));
        arm.position.set(sgn * L.yokeHalfW, L.deckH + L.yokeH * 0.5, 0);
        turretYaw.add(arm);

        const cap = makeMesh(`comm_trunnion_cap_${tag}`, trunnionCapGeo, matTrim);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfW + 0.062 * S), L.deckH + L.yokeH, 0);
        turretYaw.add(cap);
    }
    yokeArmGeo.dispose();
    trunnionCapGeo.dispose();

    // Rear counterweight housing + asymmetric laser beacon on yoke shoulder
    const counterWeight = markNamedPart(makeMesh(
        'comm_yoke_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.24 * S, 0.34 * S, 0.03 * S, 2, smooth)),
        matHousing
    ));
    counterWeight.position.set(0, L.deckH + 0.11 * S, -0.34 * S);
    turretYaw.add(counterWeight);

    const beaconMast = makeMesh('comm_yoke_beacon_mast', makeLatheProfile([
        [0.042 * S, 0], [0.042 * S, 0.04 * S], [0.026 * S, 0.16 * S], [0.038 * S, 0.18 * S], [0, 0.18 * S]
    ], 10), matMetal);
    beaconMast.position.set(-L.yokeHalfW, L.deckH + L.yokeH + 0.02 * S, -0.05 * S);
    turretYaw.add(beaconMast);

    const beaconLamp = makeMesh('comm_status_beacon', new THREE.SphereGeometry(0.046 * S, 10, 8), matGlow, false);
    beaconLamp.position.set(-L.yokeHalfW, L.deckH + L.yokeH + 0.22 * S, -0.05 * S);
    turretYaw.add(beaconLamp);

    // Optional twin solar-telemetry wings (structure knob: adds/removes meshes)
    if (hasSolarWings) {
        const matSolarDecal = makeCanvasDecal('mat_comm_solar_cells', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#122642';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#3A6EA5';
            ctx2d.lineWidth = 4;
            for (let gx = 32; gx < w; gx += 32) {
                ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
            }
            for (let gy = 32; gy < h; gy += 32) {
                ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
            }
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(6, 6, w - 12, h - 12);
        }, { width: 256, height: 256, transparent: false, roughness: 0.18, metalness: 0.35 });

        const wingPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.032 * S, 0.34 * S, 0.008 * S, 1, 2.4));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wingHost = makeGroup(`comm_solar_wing_${tag}`);
            wingHost.position.set(sgn * (L.yokeHalfW + 0.18 * S), L.deckH + 0.18 * S, -0.26 * S);
            wingHost.rotation.z = -sgn * 0.24;
            turretYaw.add(wingHost);

            makeStrutBetween(
                `comm_solar_boom_${tag}`,
                [-sgn * 0.16 * S, 0, 0],
                [sgn * 0.14 * S, 0, 0],
                0.028 * S, matMetal, { embed: 0.02 * S, radialSeg: 8, parent: wingHost }
            );

            const panel = markNamedPart(makeMesh(`comm_solar_panel_${tag}`, wingPanelGeo, matTrim));
            panel.position.set(sgn * 0.30 * S, 0, 0);
            wingHost.add(panel);

            mountSurfaceDecal(`comm_solar_cells_${tag}`, panel, matSolarDecal, [0.48 * S, 0.28 * S], {
                face: '+y', surfaceOffset: 0.004 * S, parent: wingHost
            });
        }
        wingPanelGeo.dispose();
    }

    // ---- 3. Elevation Gimbal & Parabolic Dish Assembly (barrel_pitch_pivot) ----
    const dishPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.deckH + L.yokeH, 0], {
        role: 'dish_elevation', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-55, 15] }
    }));
    const dishOffset = makeOffsetGroup(dishPitch, 'dish_tilt_offset', { rot: [-L.tiltRad, 0, 0] });

    // Central cross-axle & dish mounting cradle
    const axleGeo = makeLatheProfile([
        [0, -L.yokeHalfW], [0.075 * S, -L.yokeHalfW],
        [0.075 * S, L.yokeHalfW], [0, L.yokeHalfW]
    ], 12);
    axleGeo.rotateZ(Math.PI * 0.5);
    dishOffset.add(makeMesh('comm_elevation_axle', axleGeo, matMetal));

    const rearHub = markNamedPart(makeMesh(
        'comm_dish_rear_hub',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rHub * 1.65, L.rHub * 1.45, 0.28 * S, 0.04 * S, 2, smooth)),
        matHousing
    ));
    rearHub.position.set(0, 0, -0.06 * S);
    dishOffset.add(rearHub);

    // Watertight double-walled parabolic dish shell (+Y lathe rotated +90deg X -> faces +Z)
    const dishPts = [];
    const wallT = 0.048 * S;
    const steps = 8;
    dishPts.push([0, 0.02 * S]);
    for (let i = 1; i <= steps; i++) {
        const u = i / steps;
        const r = L.rDish * u;
        const yBack = 0.02 * S + L.dishDepth * (u * u);
        dishPts.push([r, yBack]);
    }
    dishPts.push([L.rDish * 1.025, 0.02 * S + L.dishDepth + 0.022 * S]);
    dishPts.push([L.rDish * 0.995, 0.02 * S + L.dishDepth + wallT]);
    for (let i = steps - 1; i >= 1; i--) {
        const u = i / steps;
        const r = L.rDish * u;
        const yFront = 0.02 * S + wallT + L.dishDepth * (u * u);
        dishPts.push([r, yFront]);
    }
    dishPts.push([0, 0.02 * S + wallT]);

    const dishGeo = makeLatheProfile(dishPts, 24);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishShell = markNamedPart(makeMesh('comm_parabolic_dish', dishGeo, matDish));
    dishOffset.add(dishShell);

    // Inner metallic focal ring collar + 6 radial rear reinforcement ribs & rim clamps
    const innerCollarGeo = makeLatheProfile([
        [L.rHub * 0.42, 0.05 * S], [L.rHub * 0.72, 0.05 * S],
        [L.rHub * 0.66, 0.13 * S], [L.rHub * 0.42, 0.13 * S]
    ], 16);
    innerCollarGeo.rotateX(Math.PI * 0.5);
    dishOffset.add(makeMesh('comm_dish_center_collar', innerCollarGeo, matMetal));

    const ribGeo = makeRoundedBox(0.055 * S, L.rDish * 0.76, 0.075 * S, 0.012 * S, 1, 2.4);
    const clampGeo = makeRoundedBox(0.08 * S, 0.095 * S, 0.085 * S, 0.014 * S, 1, 2.4);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        const rib = makeMesh(`comm_dish_rear_rib_${i + 1}`, ribGeo, matHousing);
        rib.position.set(
            Math.cos(ang) * (L.rDish * 0.46),
            Math.sin(ang) * (L.rDish * 0.46),
            0.03 * S + L.dishDepth * 0.26
        );
        rib.rotation.z = ang - Math.PI * 0.5;
        dishOffset.add(rib);

        const clamp = makeMesh(`comm_dish_rim_clamp_${i + 1}`, clampGeo, matTrim);
        clamp.position.set(
            Math.cos(ang) * (L.rDish * 0.99),
            Math.sin(ang) * (L.rDish * 0.99),
            0.04 * S + L.dishDepth
        );
        clamp.rotation.z = ang - Math.PI * 0.5;
        dishOffset.add(clamp);
    }
    ribGeo.dispose();
    clampGeo.dispose();

    // Tripod feed-horn struts & focal transceiver pod
    const anchorR = L.rDish * 0.64;
    const anchorZ = 0.02 * S + wallT + L.dishDepth * (0.64 * 0.64) - 0.01 * S;
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI * 0.5;
        makeStrutBetween(
            `comm_feed_strut_${i + 1}`,
            [Math.cos(ang) * anchorR, Math.sin(ang) * anchorR, anchorZ],
            [Math.cos(ang) * (L.rFeed * 0.72), Math.sin(ang) * (L.rFeed * 0.72), L.focalZ],
            [0.026 * S, 0.020 * S],
            matMetal,
            { embed: 0.022 * S, radialSeg: 8, parent: dishOffset }
        );
    }

    const feedPodGeo = makeLatheProfile([
        [0, -0.09 * S], [L.rFeed * 0.65, -0.09 * S],
        [L.rFeed, -0.02 * S], [L.rFeed, 0.06 * S],
        [L.rFeed * 0.76, 0.09 * S], [0, 0.09 * S]
    ], 14);
    feedPodGeo.rotateX(Math.PI * 0.5);
    const feedPod = markNamedPart(makeMesh('comm_feed_horn_pod', feedPodGeo, matHousing));
    feedPod.position.set(0, 0, L.focalZ);
    dishOffset.add(feedPod);

    // Standard core_pivot energy transceiver core
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', dishOffset, [0, 0, L.focalZ + 0.095 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const emitterCore = markNamedPart(makeMesh('comm_emitter_core', new THREE.SphereGeometry(L.rFeed * 0.52, 12, 10), matGlow, false));
    corePivot.add(emitterCore);

    const emitterRingGeo = new THREE.TorusGeometry(L.rFeed * 0.86, 0.016 * S, 8, 16);
    corePivot.add(makeMesh('comm_emitter_ring', emitterRingGeo, matCoreRing));
    emitterRingGeo.dispose();

    // Coupled hydraulic elevation actuator bridging turntable deck to dish rear hub
    buildTelescopingPiston(
        'comm_elevation_piston',
        turretYaw, [0, L.deckH + 0.16 * S, -0.26 * S],
        dishOffset, [0, -L.rHub * 0.56, -0.14 * S],
        [0.042 * S, 0.024 * S],
        { cylinder: matHousing, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 1.8 }
    );

    // ---- 4. Hardware Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.rPedestal * 0.92 - 0.16 * S, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rPedestal * 0.92 + 0.16 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', dishOffset, [0, 0, L.focalZ + 0.18 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(baseGroup, { name: 'col_comm_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_comm_yoke', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(dishShell, { name: 'col_comm_dish', type: 'sphere', parentNode: dishOffset, layer: 'mechanism' });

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