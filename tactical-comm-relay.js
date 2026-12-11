// Asset: tactical_comm_relay | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Authoring: Armored field chassis + 4 outriggers + 360° rotary satcom dish + telescoping elevation actuator

export const meta = {
    id: 'tactical_comm_relay',
    name: 'Tactical Comm Relay',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'comm_relay', 'pipe_ports'],
    sceneTags: ['tactical', 'military', 'comm', 'relay', 'radar', 'antenna', 'machinery', 'satcom'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'arctic_ops', 'stealth_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasSolarWing: { type: 'boolean', group: 'structure', default: true },
        hasWhipAntennas: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Tactical Relay',
            values: { colorway: 'olive_drab', accentColor: '', dishScale: 1.0, hasSolarWing: true, hasWhipAntennas: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Unit',
            values: { colorway: 'desert_tan', accentColor: '', dishScale: 0.80, hasSolarWing: false, hasWhipAntennas: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Arctic Long-Range Array',
            values: { colorway: 'arctic_ops', accentColor: '', dishScale: 1.25, hasSolarWing: true, hasWhipAntennas: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Ops Active Link',
            values: { colorway: 'stealth_slate', accentColor: '#00E5FF', dishScale: 1.05, hasSolarWing: true, hasWhipAntennas: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Recon Stripped',
            values: { colorway: 'desert_tan', accentColor: '#FF9E2C', dishScale: 1.15, hasSolarWing: false, hasWhipAntennas: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_field_generator', 'armored_recon_rover', 'portable_radar_trailer', 'field_command_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'arctic_ops', 'stealth_slate'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishScale = clamp(options.dishScale, 0.80, 1.25, 1.0);
    const hasSolarWing = options.hasSolarWing !== undefined ? Boolean(options.hasSolarWing) : true;
    const hasWhipAntennas = options.hasWhipAntennas !== undefined ? Boolean(options.hasWhipAntennas) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, dishScale, hasSolarWing, hasWhipAntennas, nightMode, scale: S });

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
        olive_drab: { armor: '#4B5B44', frame: '#2E343B', dish: '#C7CDD4', rubber: '#1F2329', glow: '#00E5FF', stripe: '#D4A24C' },
        desert_tan: { armor: '#B49A74', frame: '#3B3630', dish: '#DDD6C8', rubber: '#23211E', glow: '#FF9E2C', stripe: '#C95B2B' },
        arctic_ops: { armor: '#CFD8E0', frame: '#36414F', dish: '#E9EFF5', rubber: '#222831', glow: '#00E5FF', stripe: '#E05A2B' },
        stealth_slate: { armor: '#3B424D', frame: '#232830', dish: '#8A95A5', rubber: '#181B20', glow: '#3FB950', stripe: '#D4A24C' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);
    const sm = roleProfile.smoothness || 2.45;

    const L = strictLayout({
        S,
        dishScale,
        baseClearY: 0.14 * S,
        chassisW: 1.06 * S,
        chassisH: 0.68 * S,
        chassisD: 0.84 * S,
        chassisCenterY: 0.48 * S,
        chassisTopY: 0.82 * S,
        padX: 0.72 * S,
        padZ: 0.58 * S,
        padH: 0.055 * S,
        rPad: 0.115 * S,
        mastZ: -0.04 * S,
        rPedestal: 0.25 * S,
        pedestalH: 0.14 * S,
        rMast: 0.088 * S,
        mastH: 0.54 * S,
        turretY: 1.50 * S,
        yokeHalfW: 0.165 * S,
        trunnionLocalY: 0.25 * S,
        rDish: 0.52 * S * dishScale,
        dishDepth: 0.17 * S * dishScale,
        feedZ: 0.36 * S * dishScale,
        rFeed: 0.068 * S * dishScale,
        rGauge: 0.095 * S,
        consoleW: 0.56 * S,
        consoleH: 0.34 * S,
        consoleD: 0.10 * S,
        hasSolarWing,
        hasWhipAntennas
    });

    const matArmor = makeMat('mat_relay_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_relay_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matRotary = makeMat('mat_relay_rotary', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, aoAxis: 'radial_y'
    });
    const matDish = makeMat('mat_relay_dish', 'metal_hardware', {
        color: pal.dish, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_z'
    });
    const matChrome = makeMat('mat_relay_chrome', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matStripe = makeMat('mat_relay_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.46, metalness: 0.22
    });
    const matRubber = makeMat('mat_relay_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_relay_glass', 'glass_clear', {
        color: '#9AD8F0', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.32, depthWrite: false
    });
    const matGlow = makeMat('mat_relay_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_relay_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D171D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1F3A47';
        ctx2d.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(gx, 20); ctx2d.lineTo(gx, h - 20); ctx2d.stroke();
        }
        for (let gy = 32; gy < h; gy += 36) {
            ctx2d.beginPath(); ctx2d.moveTo(20, gy); ctx2d.lineTo(w - 20, gy); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        for (let i = 0; i <= 24; i++) {
            const x = 26 + (i / 24) * (w - 170);
            const y = h * 0.56 + Math.sin(i * 0.72) * 34 + Math.cos(i * 1.45) * 14;
            if (i === 0) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('UPLINK LOCKED', 24, 48, w - 48);
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillStyle = '#A8E6CF';
        ctx2d.fillText('AES-256  14.8 GHz', 24, h - 24, w - 180);
        for (let b = 0; b < 5; b++) {
            const bh = 22 + b * 18;
            ctx2d.fillStyle = b < 4 ? glowHex : '#2E4A56';
            ctx2d.fillRect(w - 132 + b * 22, h - 26 - bh, 15, bh);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_relay_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E2329';
        ctx2d.fillRect(8, 8, w - 16, h - 16);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TAC-RELAY 04', w * 0.5, h * 0.64, w - 48);
    }, { width: 512, height: 128, roughness: 0.62, alphaTest: 0.35 });

    const matGauge = makeCanvasDecal('mat_relay_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        for (let t = 0; t < 9; t++) {
            const ang = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = t > 6 ? '#FF5252' : '#B8C4D0';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.28, h * 0.5 + Math.sin(ang) * h * 0.28);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.38, h * 0.5 + Math.sin(ang) * h * 0.38);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    const matSolar = makeCanvasDecal('mat_relay_solar', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#13243B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#4B78A8';
        ctx2d.lineWidth = 5;
        for (let cx = 0; cx <= 4; cx++) {
            const x = 14 + (cx / 4) * (w - 28);
            ctx2d.beginPath(); ctx2d.moveTo(x, 14); ctx2d.lineTo(x, h - 14); ctx2d.stroke();
        }
        for (let cy = 0; cy <= 6; cy++) {
            const y = 14 + (cy / 6) * (h - 28);
            ctx2d.beginPath(); ctx2d.moveTo(14, y); ctx2d.lineTo(w - 14, y); ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#9BC2E6';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
    }, { width: 256, height: 512, transparent: false, roughness: 0.18, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_relay_armor) matByName.mat_relay_armor.color.set(p.armor);
        if (matByName.mat_relay_frame) matByName.mat_relay_frame.color.set(p.frame);
        if (matByName.mat_relay_rotary) matByName.mat_relay_rotary.color.set(p.frame);
        if (matByName.mat_relay_dish) matByName.mat_relay_dish.color.set(p.dish);
        if (matByName.mat_relay_stripe) matByName.mat_relay_stripe.color.set(p.stripe);
        if (matByName.mat_relay_rubber) matByName.mat_relay_rubber.color.set(p.rubber);
        if (matByName.mat_relay_emissive) {
            matByName.mat_relay_emissive.color.set(g);
            setDayEmissive(matByName.mat_relay_emissive, g, 0.35);
            setNightEmissive(matByName.mat_relay_emissive, g, 1.65);
        }
        if (matByName.mat_relay_screen) {
            setDayEmissive(matByName.mat_relay_screen, g, 0.32);
            setNightEmissive(matByName.mat_relay_screen, g, 1.35);
        }
        if (matByName.mat_relay_gauge) {
            setDayEmissive(matByName.mat_relay_gauge, g, 0.20);
            setNightEmissive(matByName.mat_relay_gauge, g, 1.05);
        }
    });

    // ---- 1. Armored Lower Skid, 4 Outrigger Stabilizers & Main Transceiver Chassis ----
    const skidBase = markNamedPart(makeMesh(
        'relay_skid_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 0.94, 0.10 * S, L.chassisD * 0.92, 0.022 * S, 2, sm)),
        matFrame
    ));
    skidBase.position.set(0, L.baseClearY + 0.02 * S, 0);
    animGroup.add(skidBase);

    const chassis = markNamedPart(makeMesh(
        'relay_main_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.045 * S, 2, sm, 0.95)),
        matArmor
    ));
    chassis.position.set(0, L.chassisCenterY, 0);
    animGroup.add(chassis);

    const topPlate = markNamedPart(makeMesh(
        'relay_top_armor_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 0.88, 0.055 * S, L.chassisD * 0.86, 0.018 * S, 2, sm)),
        matFrame
    ));
    topPlate.position.set(0, L.chassisTopY + 0.022 * S, 0);
    animGroup.add(topPlate);

    const padGeo = makeLatheProfile([
        [0, 0], [L.rPad, 0], [L.rPad * 0.95, L.padH * 0.55],
        [L.rPad * 0.62, L.padH], [0, L.padH]
    ], 12);
    const kneeGeo = makeRoundedBox(0.11 * S, 0.09 * S, 0.11 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * L.padX;
            const pz = sz * L.padZ;
            const pad = makeMesh(`relay_footpad_${tag}`, padGeo, matRubber);
            pad.position.set(px, 0, pz);
            animGroup.add(pad);

            const hipX = sx * (L.chassisW * 0.44);
            const hipZ = sz * (L.chassisD * 0.40);
            const hipY = L.baseClearY + 0.18 * S;
            const kneeX = sx * (L.padX * 0.86);
            const kneeZ = sz * (L.padZ * 0.86);
            const kneeY = L.baseClearY + 0.10 * S;

            const knee = makeMesh(`relay_outrigger_knuckle_${tag}`, kneeGeo, matFrame);
            knee.position.set(kneeX, kneeY, kneeZ);
            animGroup.add(knee);

            makeStrutBetween(`relay_outrigger_upper_${tag}`, [hipX, hipY, hipZ], [kneeX, kneeY, kneeZ], [0.044 * S, 0.036 * S], matFrame, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`relay_outrigger_lower_${tag}`, [kneeX, kneeY, kneeZ], [px, L.padH * 0.72, pz], [0.034 * S, 0.028 * S], matChrome, { embed: 0.022 * S, radialSeg: 8, parent: animGroup });

            const bumperCorner = makeMesh(`relay_corner_bumper_${tag}`, makeRoundedBox(0.10 * S, L.chassisH * 0.78, 0.10 * S, 0.022 * S, 1, 2.5), matRubber);
            bumperCorner.position.set(sx * (L.chassisW * 0.48), L.chassisCenterY, sz * (L.chassisD * 0.46));
            animGroup.add(bumperCorner);
        }
    }
    padGeo.dispose();
    kneeGeo.dispose();

    // ---- 2. Front Tactical Telemetry Console (+Z) ----
    const consoleZ = L.chassisD * 0.5 + 0.045 * S;
    const consoleY = L.chassisCenterY + 0.08 * S;
    const consoleBox = markNamedPart(makeMesh(
        'relay_front_console',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.consoleW, L.consoleH, L.consoleD, 0.042 * S, 0.042 * S, 0.012 * S, { face: '+z' })),
        matFrame
    ));
    consoleBox.position.set(0, consoleY, consoleZ);
    animGroup.add(consoleBox);

    mountSurfaceDecal('relay_console_screen', consoleBox, matScreen, [L.consoleW - 0.10 * S, L.consoleH - 0.10 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.040 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const screenGlass = makeMesh('relay_console_glass', makeRoundedBox(L.consoleW - 0.09 * S, L.consoleH - 0.09 * S, 0.010 * S, 0.003 * S, 1, 2.4), matGlass, false);
    screenGlass.position.set(0, consoleY, consoleZ + L.consoleD * 0.5 - 0.016 * S);
    animGroup.add(screenGlass);

    for (const sx of [-1, 1]) {
        const guardBar = makeMesh(`relay_console_guard_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, L.consoleH * 0.94, 0.065 * S, 0.010 * S, 1, 2.4), matStripe);
        guardBar.position.set(sx * (L.consoleW * 0.5 + 0.035 * S), consoleY, consoleZ + 0.018 * S);
        animGroup.add(guardBar);
    }

    const knobGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.022 * S], [0.020 * S, 0.032 * S], [0, 0.032 * S]], 10);
    knobGeo.rotateX(Math.PI * 0.5);
    for (let k = 0; k < 3; k++) {
        const knob = makeMesh(`relay_front_knob_${k + 1}`, knobGeo, matChrome);
        knob.position.set((-0.18 + k * 0.10) * S, L.chassisCenterY - 0.17 * S, L.chassisD * 0.5 + 0.006 * S);
        animGroup.add(knob);
    }
    knobGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (let i = 0; i < 2; i++) {
        const led = makeMesh(`relay_status_led_${i + 1}`, ledGeo, matGlow, false);
        led.position.set((0.14 + i * 0.055) * S, L.chassisCenterY - 0.17 * S, L.chassisD * 0.5 + 0.012 * S);
        animGroup.add(led);
    }
    ledGeo.dispose();

    mountSurfaceDecal('relay_front_stencil', chassis, matStencil, [0.46 * S, 0.115 * S], {
        face: '+z', offsetUV: [0, -0.24 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // ---- 3. Rear Battery Packs, Heat Sink Fins & Conduit (-Z Back-3/4 Polish) ----
    const batteryGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, 0.16 * S, 0.024 * S, 2, sm));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bat = markNamedPart(makeMesh(`relay_battery_pack_${tag}`, batteryGeo, matFrame));
        bat.position.set(sx * 0.24 * S, L.chassisCenterY + 0.02 * S, -L.chassisD * 0.5 - 0.06 * S);
        animGroup.add(bat);

        const latch = makeMesh(`relay_battery_latch_${tag}`, makeRoundedBox(0.14 * S, 0.04 * S, 0.03 * S, 0.008 * S, 1, 2.5), matStripe);
        latch.position.set(sx * 0.24 * S, L.chassisCenterY + 0.16 * S, -L.chassisD * 0.5 - 0.14 * S);
        animGroup.add(latch);

        const chargeBar = makeMesh(`relay_battery_led_${tag}`, makeRoundedBox(0.10 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.4), matGlow, false);
        chargeBar.position.set(sx * 0.24 * S, L.chassisCenterY + 0.08 * S, -L.chassisD * 0.5 - 0.142 * S);
        animGroup.add(chargeBar);
    }
    batteryGeo.dispose();

    const finGeo = makeRoundedBox(0.68 * S, 0.024 * S, 0.065 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`relay_rear_heatsink_${f + 1}`, finGeo, matChrome);
        fin.position.set(0, L.chassisCenterY - 0.20 * S - f * 0.052 * S, -L.chassisD * 0.5 - 0.025 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const conduitGeo = makeTaperedTube([
        [-0.24 * S, L.chassisCenterY + 0.19 * S, -L.chassisD * 0.5 - 0.06 * S],
        [-0.20 * S, L.chassisTopY + 0.05 * S, -L.chassisD * 0.34],
        [-0.10 * S, L.chassisTopY + 0.06 * S, L.mastZ - 0.14 * S]
    ], 0.022 * S, 10, 8);
    animGroup.add(makeMesh('relay_power_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    // ---- 4. Side Flanged Conduit Ports, Dial Gauge & Optional Deployable Solar Wing ----
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S],
        [0.082 * S, 0.032 * S], [0.082 * S, 0.115 * S], [0, 0.115 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`relay_port_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * (L.chassisW * 0.49), L.chassisCenterY - 0.06 * S, 0.06 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Left-side (+X) ruggedized telemetry pod + circular voltage dial gauge
    const sidePod = markNamedPart(makeMesh(
        'relay_side_telemetry_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.32 * S, 0.34 * S, 0.022 * S, 2, sm)),
        matFrame
    ));
    sidePod.position.set(L.chassisW * 0.5 + 0.055 * S, L.chassisCenterY + 0.10 * S, -0.06 * S);
    animGroup.add(sidePod);

    const gaugeBezelGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.028 * S], [L.rGauge * 0.86, 0.034 * S], [0, 0.034 * S]
    ], 16);
    gaugeBezelGeo.rotateZ(-Math.PI * 0.5);
    const gaugeBezel = makeMesh('relay_side_gauge_bezel', gaugeBezelGeo, matChrome);
    gaugeBezel.position.set(L.chassisW * 0.5 + 0.122 * S, L.chassisCenterY + 0.12 * S, -0.06 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const dialDiameter = L.rGauge * 2 * 0.84;
    mountSurfaceDecal('relay_side_voltage_gauge', gaugeBezel, matGauge, [dialDiameter, dialDiameter], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    if (L.hasSolarWing) {
        const wingX = -L.chassisW * 0.5 - 0.34 * S;
        const wingY = L.chassisCenterY + 0.22 * S;
        const wingFrame = markNamedPart(makeMesh(
            'relay_solar_wing_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.042 * S, 0.68 * S, 0.014 * S, 2, sm)),
            matFrame
        ));
        wingFrame.position.set(wingX, wingY, -0.04 * S);
        wingFrame.rotation.z = 0.42;
        animGroup.add(wingFrame);

        mountSurfaceDecal('relay_solar_cell_panel', wingFrame, matSolar, [0.48 * S, 0.60 * S], {
            face: '+y', surfaceOffset: 0.005 * S, parent: wingFrame
        });

        for (const sz of [-0.20 * S, 0.12 * S]) {
            const tag = sz < 0 ? 'b' : 'f';
            makeStrutBetween(`relay_solar_brace_${tag}`, [-L.chassisW * 0.48, L.chassisCenterY + 0.14 * S, sz], [wingX + 0.08 * S, wingY - 0.02 * S, sz], 0.024 * S, matChrome, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
        }
    }

    // ---- 5. Slew Pedestal, Ribbed Telescoping Mast & 360° Rotary Satcom Head ----
    const pedGeo = makeLatheProfile([
        [0, 0], [L.rPedestal, 0], [L.rPedestal, 0.055 * S],
        [L.rPedestal * 0.78, 0.085 * S], [L.rPedestal * 0.72, L.pedestalH], [0, L.pedestalH]
    ], 16);
    const pedestal = markNamedPart(makeMesh('relay_slew_pedestal', pedGeo, matFrame));
    pedestal.position.set(0, L.chassisTopY + 0.03 * S, L.mastZ);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const boltGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const b = makeMesh(`relay_pedestal_bolt_${i + 1}`, boltGeo, matChrome);
        b.position.set(Math.cos(ang) * L.rPedestal * 0.84, L.chassisTopY + 0.09 * S, L.mastZ + Math.sin(ang) * L.rPedestal * 0.84);
        animGroup.add(b);
    }
    boltGeo.dispose();

    const mastGeo = makeLatheProfile([
        [0, 0], [L.rMast * 1.18, 0], [L.rMast * 1.18, 0.16 * S],
        [L.rMast, 0.18 * S], [L.rMast, 0.36 * S],
        [L.rMast * 0.84, 0.38 * S], [L.rMast * 0.84, L.mastH], [0, L.mastH]
    ], 14);
    const mast = markNamedPart(makeMesh('relay_telescoping_mast', mastGeo, matChrome));
    mast.position.set(0, L.chassisTopY + L.pedestalH, L.mastZ);
    animGroup.add(mast);
    mastGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rMast * 1.32, 0], [L.rMast * 1.32, 0.05 * S], [0, 0.05 * S]
    ], 14);
    for (let c = 0; c < 2; c++) {
        const col = makeMesh(`relay_mast_collar_${c + 1}`, collarGeo, matFrame);
        col.position.set(0, L.chassisTopY + L.pedestalH + (0.15 + c * 0.20) * S, L.mastZ);
        animGroup.add(col);
    }
    collarGeo.dispose();

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretY, L.mastZ], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const yawDrumGeo = makeLatheProfile([
        [0, -0.05 * S], [0.20 * S, -0.05 * S], [0.21 * S, 0.04 * S],
        [0.19 * S, 0.12 * S], [0, 0.12 * S]
    ], 16);
    turretYawPivot.add(markNamedPart(makeMesh('relay_azimuth_drum', yawDrumGeo, matRotary)));
    yawDrumGeo.dispose();

    const yokeBase = makeMesh('relay_yoke_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.075 * S, 0.30 * S, 0.018 * S, 2, sm)), matRotary);
    yokeBase.position.set(0, 0.12 * S, 0);
    turretYawPivot.add(yokeBase);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.22 * S, 0.16 * S, 0.016 * S, 2, sm));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`relay_yoke_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matRotary);
        cheek.position.set(sx * L.yokeHalfW, 0.20 * S, 0);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const counterweight = markNamedPart(makeMesh(
        'relay_turret_transceiver_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.18 * S, 0.16 * S, 0.02 * S, 2, sm)),
        matArmor
    ));
    counterweight.position.set(0, 0.18 * S, -0.18 * S);
    turretYawPivot.add(counterweight);

    const beaconBase = makeMesh('relay_strobe_base', makeLatheProfile([[0, 0], [0.045 * S, 0], [0.036 * S, 0.05 * S], [0, 0.05 * S]], 10), matRotary);
    beaconBase.position.set(0, 0.26 * S, -0.19 * S);
    const beaconBulb = markNamedPart(makeMesh('relay_strobe_beacon', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false));
    beaconBulb.position.set(0, 0.33 * S, -0.19 * S);
    turretYawPivot.add(beaconBase, beaconBulb);

    if (L.hasWhipAntennas) {
        const whipGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.018 * S, 0.08 * S],
            [0.010 * S, 0.35 * S], [0.005 * S, 0.68 * S], [0, 0.70 * S]
        ], 8);
        for (const sx of [-1, 1]) {
            const whip = makeMesh(`relay_whip_antenna_${sx > 0 ? 'l' : 'r'}`, whipGeo, matRubber);
            whip.position.set(sx * 0.11 * S, 0.25 * S, -0.22 * S);
            whip.rotation.z = -sx * 0.10;
            whip.rotation.x = -0.12;
            turretYawPivot.add(whip);
        }
        whipGeo.dispose();
    }

    // ---- 6. Articulated Dish Elevation Pivot, Parabolic Dish, Feed Horn & Telescoping Actuator ----
    const dishPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-40, 15] }
    }));

    const dishPitchOffset = makeOffsetGroup(dishPitchPivot, 'dish_pitch_offset', { rot: [-0.38, 0, 0] });

    const trunnionAxle = makeMesh('relay_trunnion_axle', makeLatheProfile([[0, -0.22 * S], [0.034 * S, -0.22 * S], [0.034 * S, 0.22 * S], [0, 0.22 * S]], 12), matChrome);
    trunnionAxle.rotation.z = Math.PI * 0.5;
    dishPitchOffset.add(trunnionAxle);

    const dishHub = markNamedPart(makeMesh(
        'relay_dish_rear_hub',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.16 * S, 0.024 * S, 2, sm)),
        matFrame
    ));
    dishHub.position.set(0, 0, -0.02 * S);
    dishPitchOffset.add(dishHub);

    // Watertight parabolic dish shell rotated +90 deg X so concave front faces +Z
    const dishPts = [];
    const dishSegs = 8;
    const dishThick = 0.028 * S;
    dishPts.push([0, 0]);
    for (let i = 1; i <= dishSegs; i++) {
        const u = i / dishSegs;
        const r = u * L.rDish;
        const y = u * u * L.dishDepth;
        dishPts.push([r, y]);
    }
    dishPts.push([L.rDish + 0.014 * S, L.dishDepth + 0.010 * S]);
    dishPts.push([L.rDish - 0.010 * S, L.dishDepth + 0.018 * S]);
    for (let i = dishSegs - 1; i >= 1; i--) {
        const u = i / dishSegs;
        const r = u * (L.rDish - 0.015 * S);
        const y = u * u * L.dishDepth + dishThick;
        dishPts.push([r, y]);
    }
    dishPts.push([0, dishThick]);

    const dishGeo = makeLatheProfile(dishPts, 24);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('relay_parabolic_dish', dishGeo, matDish));
    dishMesh.position.set(0, 0, 0.04 * S);
    dishPitchOffset.add(dishMesh);
    dishGeo.dispose();

    const rimTorusGeo = new THREE.TorusGeometry(L.rDish + 0.008 * S, 0.018 * S, 8, 24);
    const rimMesh = makeMesh('relay_dish_bumper_rim', rimTorusGeo, matRubber);
    rimMesh.position.set(0, 0, 0.04 * S + L.dishDepth + 0.010 * S);
    dishPitchOffset.add(rimMesh);
    rimTorusGeo.dispose();

    // Rear dish structural ribs for back_34 silhouette richness
    for (let r = 0; r < 4; r++) {
        const ang = (r / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rx = Math.cos(ang) * L.rDish * 0.82;
        const ry = Math.sin(ang) * L.rDish * 0.82;
        makeStrutBetween(
            `relay_dish_back_rib_${r + 1}`,
            [Math.cos(ang) * 0.08 * S, Math.sin(ang) * 0.08 * S, -0.02 * S],
            [rx, ry, 0.04 * S + L.dishDepth * 0.68],
            [0.020 * S, 0.014 * S],
            matFrame,
            { embed: 0.018 * S, radialSeg: 6, parent: dishPitchOffset }
        );
    }

    // 3 feed-horn tripod struts converging to transceiver core
    const feedCenter = [0, 0, L.feedZ];
    for (let s = 0; s < 3; s++) {
        const ang = (s / 3) * Math.PI * 2 + Math.PI * 0.5;
        const anchor = [
            Math.cos(ang) * L.rDish * 0.78,
            Math.sin(ang) * L.rDish * 0.78,
            0.04 * S + L.dishDepth * 0.65
        ];
        makeStrutBetween(`relay_feed_strut_${s + 1}`, anchor, feedCenter, 0.013 * S, matChrome, { embed: 0.018 * S, radialSeg: 6, parent: dishPitchOffset });
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', dishPitchOffset, feedCenter, {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const feedBodyGeo = makeLatheProfile([
        [0, -0.07 * S], [L.rFeed * 0.65, -0.07 * S], [L.rFeed, -0.02 * S],
        [L.rFeed, 0.045 * S], [L.rFeed * 0.72, 0.068 * S], [0, 0.068 * S]
    ], 14);
    feedBodyGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('relay_feed_horn', feedBodyGeo, matFrame)));
    feedBodyGeo.dispose();

    const emitterLens = markNamedPart(makeMesh('relay_transceiver_emitter', new THREE.SphereGeometry(L.rFeed * 0.62, 12, 8), matGlow, false));
    emitterLens.position.set(0, 0, 0.056 * S);
    corePivot.add(emitterLens);

    // Coupled hydraulic elevation actuator bridging turret yoke to dish rear hub
    buildTelescopingPiston(
        'relay_elev_piston',
        turretYawPivot,
        [0, 0.13 * S, -0.10 * S],
        dishPitchOffset,
        [0, -0.09 * S, -0.08 * S],
        [0.028 * S, 0.017 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.015 * S, maxStrokeRatio: 1.55 }
    );

    // ---- 7. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.chassisW * 0.5 - 0.11 * S, L.chassisCenterY - 0.06 * S, 0.06 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.chassisW * 0.5 + 0.11 * S, L.chassisCenterY - 0.06 * S, 0.06 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', dishPitchOffset, [0, 0, L.feedZ + 0.08 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('status_beacon', turretYawPivot, [0, 0.37 * S, -0.19 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([skidBase, chassis, consoleBox], { name: 'col_relay_chassis', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([pedestal, mast], { name: 'col_relay_mast', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([dishMesh, dishHub], { name: 'col_relay_dish', type: 'box', parentNode: dishPitchPivot, layer: 'mechanism' });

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