// Asset: arc_welding_machine | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'arc_welding_machine',
    name: 'Industrial Arc Welding Machine',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'welding_station'],
    sceneTags: ['welder', 'arc_welding', 'factory', 'machinery', 'industrial', 'workshop'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_amber', options: ['safety_amber', 'crimson_shop', 'cobalt_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasGasCylinder: { type: 'boolean', group: 'structure', default: true },
        hasWireSpool: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Workshop Amber Rig',
            values: { colorway: 'safety_amber', accentColor: '', bladeCount: 6, hasGasCylinder: true, hasWireSpool: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Portable Stick Welder',
            values: { colorway: 'crimson_shop', accentColor: '', bladeCount: 4, hasGasCylinder: false, hasWireSpool: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy MIG/ARC Station',
            values: { colorway: 'cobalt_pro', accentColor: '', bladeCount: 8, hasGasCylinder: true, hasWireSpool: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Shift Active',
            values: { colorway: 'safety_amber', accentColor: '#00E5FF', bladeCount: 6, hasGasCylinder: true, hasWireSpool: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Flux-Core Spool Unit',
            values: { colorway: 'cobalt_pro', accentColor: '#FF9E2C', bladeCount: 5, hasGasCylinder: false, hasWireSpool: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['welding_helmet_mask', 'industrial_tool_cabinet', 'oxy_acetylene_cart', 'workshop_workbench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_amber', 'crimson_shop', 'cobalt_pro'], 'safety_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasGasCylinder = options.hasGasCylinder !== undefined ? Boolean(options.hasGasCylinder) : true;
    const hasWireSpool = options.hasWireSpool !== undefined ? Boolean(options.hasWireSpool) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasGasCylinder, hasWireSpool, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        safety_amber: { body: '#E09224', trim: '#2E343E', gas: '#2E6F5E', glow: '#00E5FF', led: '#38F278' },
        crimson_shop: { body: '#C93B4B', trim: '#2A2F38', gas: '#3A5878', glow: '#FF9E2C', led: '#FF5252' },
        cobalt_pro: { body: '#2F6FD6', trim: '#2B313C', gas: '#4A5564', glow: '#00E5FF', led: '#40E0FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        rWheel: 0.13 * S,
        wheelW: 0.068 * S,
        deckW: 0.56 * S,
        deckH: 0.068 * S,
        deckD: 0.88 * S,
        deckY: 0.125 * S,
        deckZ: -0.04 * S,
        deckTopY: 0.159 * S,
        axleZ: -0.30 * S,
        frontFootZ: 0.28 * S,
        cabW: 0.46 * S,
        cabH: 0.58 * S,
        cabD: 0.56 * S,
        cabZ: 0.08 * S,
        cabBotY: 0.148 * S,
        cabMidY: 0.438 * S,
        cabTopY: 0.728 * S,
        cabFrontZ: 0.36 * S,
        cabRearZ: -0.20 * S,
        panelY: 0.54 * S,
        fanY: 0.44 * S,
        rFan: 0.135 * S,
        spoolY: 0.46 * S,
        rSpool: 0.145 * S,
        rCyl: 0.092 * S,
        cylH: 0.78 * S,
        cylX: -0.10 * S,
        cylZ: -0.34 * S,
        rGauge: 0.044 * S
    });

    const matBody = makeMat('mat_welder_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.32, microKind: 'panel_lines'
    });
    const matDarkIron = makeMat('mat_welder_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matSteel = makeMat('mat_welder_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_welder_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCopper = makeMat('mat_welder_copper', 'metal_hardware', {
        color: '#C87246', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matFanBlade = makeMat('mat_welder_fan_blade', 'metal_hardware', {
        color: '#8C98A6', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_welder_rubber', 'secondary_trim', {
        color: '#23272F', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTire = makeMat('mat_welder_tire', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matGasCyl = makeMat('mat_welder_gas_cyl', 'primary_surface', {
        color: pal.gas, roughness: 0.36, metalness: 0.24, hdrMetalness: 0.48
    });
    const matRedCollar = makeMat('mat_welder_red_collar', 'cloth_accent', {
        color: '#D63838', roughness: 0.46, metalness: 0.06
    });
    const matGlass = makeMat('mat_welder_glass', 'glass_clear', {
        color: '#9ED8F6', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.28, depthWrite: false
    });
    const matGlow = makeMat('mat_welder_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matLedScreen = makeCanvasDecal('mat_welder_led_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1418';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E343D';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = pal.led;
        ctx2d.font = 'bold 78px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('220 A', w * 0.5, h * 0.44, w - 36);
        ctx2d.fillStyle = '#8FD3F4';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('ARC / MIG  24.5V', w * 0.5, h * 0.80, w - 32);
    }, {
        width: 256, height: 160, transparent: false, roughness: 0.22,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.42,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.35
    });

    const matAnalogGauge = makeCanvasDecal('mat_welder_amp_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx2d.fillStyle = '#F2F0E6';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, rad, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#2B313C';
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 6 ? '#D63838' : '#2B313C';
            ctx2d.lineWidth = i % 2 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
            ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#2B313C';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AMPS', cx, cy + rad * 0.52, rad * 1.1);
        ctx2d.strokeStyle = '#D63838';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + rad * 0.54, cy - rad * 0.42); ctx2d.stroke();
        ctx2d.fillStyle = '#2B313C';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.08,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.48
    });

    const matHazardPlate = makeCanvasDecal('mat_welder_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#23272F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8B339';
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 24, 0);
            ctx2d.lineTo(x + 24 - 28, 34); ctx2d.lineTo(x - 28, 34);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ARC-220 PRO', w * 0.5, h * 0.64, w - 28);
    }, { width: 512, height: 128, roughness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_welder_body) matByName.mat_welder_body.color.set(p.body);
        if (matByName.mat_welder_trim) matByName.mat_welder_trim.color.set(p.trim);
        if (matByName.mat_welder_gas_cyl) matByName.mat_welder_gas_cyl.color.set(p.gas);
        if (matByName.mat_welder_beacon) {
            matByName.mat_welder_beacon.color.set(g);
            setDayEmissive(matByName.mat_welder_beacon, g, 0.32);
            setNightEmissive(matByName.mat_welder_beacon, g, 1.65);
        }
        if (matByName.mat_welder_led_screen) {
            setDayEmissive(matByName.mat_welder_led_screen, p.led, 0.42);
            setNightEmissive(matByName.mat_welder_led_screen, p.led, 1.35);
        }
    });

    // ---- 1. Rolling Chassis Cart & Ground Contact ----
    const deck = markNamedPart(makeMesh(
        'welder_chassis_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.018 * S, 2, L.smooth)),
        matDarkIron
    ));
    deck.position.set(0, L.deckY, L.deckZ);
    animGroup.add(deck);

    const rearLip = makeMesh('welder_rear_tray_lip', makeRoundedBox(L.deckW * 0.94, 0.055 * S, 0.028 * S, 0.008 * S, 1, 2.5), matDarkIron);
    rearLip.position.set(0, L.deckTopY + 0.020 * S, L.deckZ - L.deckD * 0.47);
    animGroup.add(rearLip);

    const footGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.056 * S, 0.022 * S], [0.044 * S, 0.098 * S], [0, 0.098 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const foot = makeMesh(`welder_front_foot_${sgn > 0 ? 'l' : 'r'}`, footGeo, matRubber);
        foot.position.set(sgn * 0.20 * S, 0, L.frontFootZ);
        animGroup.add(foot);
    }
    footGeo.dispose();

    const axleShaft = makeStrutBetween(
        'welder_rear_axle',
        [-(L.deckW * 0.5 + 0.055 * S), L.rWheel, L.axleZ],
        [(L.deckW * 0.5 + 0.055 * S), L.rWheel, L.axleZ],
        0.020 * S, matSteel, { embed: 0.01 * S, parent: animGroup }
    );
    markNamedPart(axleShaft);

    const tireGeo = makeLatheProfile([
        [0.068 * S, -L.wheelW * 0.5], [L.rWheel - 0.012 * S, -L.wheelW * 0.5],
        [L.rWheel, -L.wheelW * 0.34], [L.rWheel, L.wheelW * 0.34],
        [L.rWheel - 0.012 * S, L.wheelW * 0.5], [0.068 * S, L.wheelW * 0.5],
        [0.068 * S, -L.wheelW * 0.5]
    ], 18);
    tireGeo.rotateZ(-Math.PI * 0.5);
    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.42], [0.072 * S, -L.wheelW * 0.42], [0.072 * S, L.wheelW * 0.42],
        [0.032 * S, L.wheelW * 0.56], [0, L.wheelW * 0.56]
    ], 14);
    hubGeo.rotateZ(-Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const wx = sgn * (L.deckW * 0.5 + 0.044 * S);
        const tire = markNamedPart(makeMesh(`welder_wheel_tire_${sgn > 0 ? 'l' : 'r'}`, tireGeo, matTire));
        tire.position.set(wx, L.rWheel, L.axleZ);
        const hub = makeMesh(`welder_wheel_hub_${sgn > 0 ? 'l' : 'r'}`, hubGeo, matSteel);
        hub.position.set(wx, L.rWheel, L.axleZ);
        if (sgn < 0) hub.rotation.y = Math.PI;
        animGroup.add(tire, hub);
    }
    tireGeo.dispose();
    hubGeo.dispose();

    // ---- 2. Main Inverter Welder Cabinet & Protective Collars ----
    const cabinet = markNamedPart(makeMesh(
        'welder_main_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.040 * S, 2, L.smooth)),
        matBody
    ));
    cabinet.position.set(0, L.cabMidY, L.cabZ);
    animGroup.add(cabinet);

    const botCollar = makeMesh('welder_bottom_collar', makeRoundedBox(L.cabW + 0.024 * S, 0.056 * S, L.cabD + 0.024 * S, 0.016 * S, 2, 2.5), matDarkIron);
    botCollar.position.set(0, L.cabBotY + 0.036 * S, L.cabZ);
    const topCap = markNamedPart(makeMesh('welder_top_collar', makeRoundedBox(L.cabW + 0.026 * S, 0.058 * S, L.cabD + 0.026 * S, 0.018 * S, 2, 2.5), matDarkIron));
    topCap.position.set(0, L.cabTopY - 0.012 * S, L.cabZ);
    animGroup.add(botCollar, topCap);

    // Tubular push/carry handle arching from rear chassis up over the cabinet
    for (const sgn of [-1, 1]) {
        const handleTube = makeTaperedTube([
            [sgn * 0.21 * S, L.deckTopY - 0.01 * S, L.deckZ - L.deckD * 0.42],
            [sgn * 0.21 * S, L.cabTopY + 0.06 * S, L.cabRearZ - 0.16 * S],
            [sgn * 0.20 * S, L.cabTopY + 0.17 * S, L.cabRearZ - 0.04 * S],
            [sgn * 0.20 * S, L.cabTopY + 0.15 * S, L.cabZ + 0.14 * S],
            [sgn * 0.20 * S, L.cabTopY - 0.01 * S, L.cabZ + 0.19 * S]
        ], 0.018 * S, 16, 8);
        animGroup.add(makeMesh(`welder_handle_rail_${sgn > 0 ? 'l' : 'r'}`, handleTube, matDarkIron));
        handleTube.dispose();
    }
    const gripBar = markNamedPart(makeStrutBetween(
        'welder_handle_grip',
        [-0.20 * S, L.cabTopY + 0.168 * S, L.cabRearZ - 0.04 * S],
        [0.20 * S, L.cabTopY + 0.168 * S, L.cabRearZ - 0.04 * S],
        0.024 * S, matRubber, { embed: 0.012 * S, parent: animGroup }
    ));
    markNamedPart(gripBar);

    // ---- 3. Front Recessed Control Panel, LED Readout, Dial Gauge & Terminals ----
    const controlBay = markNamedPart(makeMesh(
        'welder_control_panel_bay',
        makeRecessedPanel(0.38 * S, 0.26 * S, 0.056 * S, 0.026 * S, 0.028 * S, 0.007 * S, { upAxis: '+z' }),
        matDarkIron
    ));
    controlBay.position.set(0, L.panelY, L.cabFrontZ + 0.024 * S);
    animGroup.add(controlBay);

    const panelFloorZ = L.cabFrontZ + 0.024 * S;

    const ledPlate = makeMesh('welder_led_plate', makeRoundedBox(0.162 * S, 0.096 * S, 0.012 * S, 0.004 * S, 1, 2.5), matRubber);
    ledPlate.position.set(-0.072 * S, L.panelY + 0.046 * S, panelFloorZ + 0.006 * S);
    animGroup.add(ledPlate);
    mountSurfaceDecal('welder_led_screen_decal', ledPlate, matLedScreen, [0.146 * S, 0.084 * S], {
        face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
    });

    const screenGlass = makeMesh('welder_led_glass', makeRoundedBox(0.156 * S, 0.090 * S, 0.006 * S, 0.002 * S, 1, 2.5), matGlass, false);
    screenGlass.position.set(-0.072 * S, L.panelY + 0.046 * S, panelFloorZ + 0.020 * S);
    animGroup.add(screenGlass);

    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.022 * S], [L.rGauge * 0.90, 0.026 * S], [0, 0.026 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const ampGauge = markNamedPart(makeMesh('welder_amp_gauge', gaugeBodyGeo, matBrass));
    ampGauge.position.set(0.092 * S, L.panelY + 0.046 * S, panelFloorZ + 0.002 * S);
    animGroup.add(ampGauge);
    gaugeBodyGeo.dispose();
    mountSurfaceDecal('welder_amp_gauge_face', ampGauge, matAnalogGauge, [L.rGauge * 1.66, L.rGauge * 1.66], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Rotary amperage control knob
    const knobGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.012 * S], [0.028 * S, 0.018 * S], [0.026 * S, 0.044 * S], [0, 0.044 * S]
    ], 14);
    knobGeo.rotateX(Math.PI * 0.5);
    const ampKnob = markNamedPart(makeMesh('welder_amperage_knob', knobGeo, matRubber));
    ampKnob.position.set(-0.082 * S, L.panelY - 0.056 * S, panelFloorZ + 0.002 * S);
    const knobCap = makeMesh('welder_amperage_knob_cap', makeRoundedBox(0.012 * S, 0.032 * S, 0.014 * S, 0.003 * S, 1, 2.5), matBrass);
    knobCap.position.set(-0.082 * S, L.panelY - 0.050 * S, panelFloorZ + 0.046 * S);
    knobCap.rotation.z = -0.35;
    animGroup.add(ampKnob, knobCap);
    knobGeo.dispose();

    // Power rocker switch & status LED indicator
    const switchBase = makeMesh('welder_power_switch_base', makeRoundedBox(0.046 * S, 0.052 * S, 0.020 * S, 0.005 * S, 1, 2.5), matRubber);
    switchBase.position.set(0.025 * S, L.panelY - 0.056 * S, panelFloorZ + 0.010 * S);
    const switchToggle = makeMesh('welder_power_switch_rocker', makeRoundedBox(0.028 * S, 0.034 * S, 0.024 * S, 0.004 * S, 1, 2.5), matRedCollar);
    switchToggle.position.set(0.025 * S, L.panelY - 0.054 * S, panelFloorZ + 0.022 * S);
    switchToggle.rotation.x = -0.28;
    const statusLed = makeMesh('welder_panel_led', new THREE.SphereGeometry(0.014 * S, 10, 8), matGlow, false);
    statusLed.position.set(0.105 * S, L.panelY - 0.056 * S, panelFloorZ + 0.016 * S);
    animGroup.add(switchBase, switchToggle, statusLed);

    // Lower front hazard plate & Dinse quick-connect cable terminals (+ / -)
    const lowerSkirt = makeMesh('welder_lower_front_plate', makeRoundedBox(0.38 * S, 0.14 * S, 0.024 * S, 0.008 * S, 1, 2.5), matDarkIron);
    lowerSkirt.position.set(0, L.cabBotY + 0.135 * S, L.cabFrontZ + 0.008 * S);
    animGroup.add(lowerSkirt);
    mountSurfaceDecal('welder_hazard_nameplate', lowerSkirt, matHazardPlate, [0.34 * S, 0.072 * S], {
        face: '+z', offsetUV: [0, 0.024 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const dinseGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.028 * S, 0.022 * S], [0.019 * S, 0.026 * S], [0.019 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);
    dinseGeo.rotateX(Math.PI * 0.5);
    const dinsePos = markNamedPart(makeMesh('welder_dinse_positive', dinseGeo, matRedCollar));
    dinsePos.position.set(-0.10 * S, L.cabBotY + 0.095 * S, L.cabFrontZ + 0.014 * S);
    const dinseNeg = markNamedPart(makeMesh('welder_dinse_ground', dinseGeo, matBrass));
    dinseNeg.position.set(0.10 * S, L.cabBotY + 0.095 * S, L.cabFrontZ + 0.014 * S);
    animGroup.add(dinsePos, dinseNeg);
    dinseGeo.dispose();

    // ---- 4. Welding Electrode Holder (Stinger), Ground Clamp & Heavy Rubber Leads ----
    const leadPosGeo = makeTaperedTube([
        [-0.10 * S, L.cabBotY + 0.095 * S, L.cabFrontZ + 0.062 * S],
        [-0.15 * S, L.cabBotY + 0.055 * S, L.cabFrontZ + 0.145 * S],
        [-0.27 * S, L.cabBotY + 0.085 * S, L.cabFrontZ + 0.05 * S],
        [-0.31 * S, L.cabBotY + 0.22 * S, L.cabZ + 0.04 * S],
        [-0.28 * S, L.cabBotY + 0.36 * S, L.cabZ + 0.08 * S]
    ], 0.013 * S, 18, 8);
    animGroup.add(markNamedPart(makeMesh('welder_electrode_cable', leadPosGeo, matRubber)));
    leadPosGeo.dispose();

    const holsterBracket = makeMesh('welder_torch_holster', makeRoundedBox(0.075 * S, 0.065 * S, 0.10 * S, 0.012 * S, 1, 2.5), matDarkIron);
    holsterBracket.position.set(-(L.cabW * 0.5 + 0.032 * S), L.cabMidY + 0.06 * S, L.cabZ + 0.08 * S);
    animGroup.add(holsterBracket);

    const stingerHandle = makeMesh('welder_stinger_handle', makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.025 * S, 0.05 * S], [0.022 * S, 0.14 * S], [0, 0.14 * S]
    ], 10), matRedCollar);
    stingerHandle.position.set(-(L.cabW * 0.5 + 0.048 * S), L.cabMidY + 0.04 * S, L.cabZ + 0.08 * S);
    stingerHandle.rotation.z = 0.22;
    const stingerJaw = makeMesh('welder_stinger_jaw', makeRoundedBox(0.032 * S, 0.068 * S, 0.038 * S, 0.006 * S, 1, 2.5), matBrass);
    stingerJaw.position.set(-(L.cabW * 0.5 + 0.064 * S), L.cabMidY + 0.195 * S, L.cabZ + 0.08 * S);
    stingerJaw.rotation.z = 0.22;
    const weldRod = makeStrutBetween(
        'welder_electrode_rod',
        [-(L.cabW * 0.5 + 0.065 * S), L.cabMidY + 0.205 * S, L.cabZ + 0.08 * S],
        [-(L.cabW * 0.5 + 0.11 * S), L.cabMidY + 0.295 * S, L.cabZ + 0.23 * S],
        0.0055 * S, matSteel, { embed: 0.008 * S, parent: animGroup }
    );
    markNamedPart(stingerHandle);
    animGroup.add(stingerHandle, stingerJaw);
    markNamedPart(weldRod);

    const leadNegGeo = makeTaperedTube([
        [0.10 * S, L.cabBotY + 0.095 * S, L.cabFrontZ + 0.062 * S],
        [0.18 * S, L.cabBotY + 0.045 * S, L.cabFrontZ + 0.125 * S],
        [0.26 * S, L.cabBotY + 0.068 * S, L.cabZ + 0.14 * S],
        [0.25 * S, L.cabBotY + 0.145 * S, L.cabZ + 0.08 * S]
    ], 0.012 * S, 14, 8);
    animGroup.add(makeMesh('welder_ground_cable', leadNegGeo, matRubber));
    leadNegGeo.dispose();

    const groundClamp = makeMesh('welder_ground_clamp', makeRoundedBox(0.045 * S, 0.075 * S, 0.055 * S, 0.008 * S, 1, 2.5), matBrass);
    groundClamp.position.set(L.cabW * 0.5 + 0.025 * S, L.cabBotY + 0.155 * S, L.cabZ + 0.08 * S);
    groundClamp.rotation.z = -0.18;
    animGroup.add(groundClamp);

    // ---- 5. Side Louvers, Bolts & Top Tool Canister / Beacon ----
    const louverGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.30 * S, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        for (let i = 0; i < 4; i++) {
            const louver = makeMesh(`welder_louver_${sgn > 0 ? 'l' : 'r'}_${i + 1}`, louverGeo, matDarkIron);
            louver.position.set(sgn * (L.cabW * 0.5 + 0.006 * S), L.cabBotY + 0.14 * S + i * 0.068 * S, L.cabZ - 0.02 * S);
            louver.rotation.z = sgn * 0.24;
            animGroup.add(louver);
        }
    }
    louverGeo.dispose();

    const boltGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.012 * S], [0.008 * S, 0.018 * S], [0, 0.018 * S]], 8);
    boltGeo.rotateZ(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        for (const dy of [-0.21 * S, 0.21 * S]) {
            for (const dz of [-0.21 * S, 0.21 * S]) {
                const bolt = makeMesh(`welder_bolt_${sgn > 0 ? 'l' : 'r'}_${dy > 0 ? 't' : 'b'}_${dz > 0 ? 'f' : 'r'}`, boltGeo, matBrass);
                bolt.position.set(sgn * (L.cabW * 0.5 + 0.002 * S), L.cabMidY + dy, L.cabZ + dz);
                if (sgn < 0) bolt.rotation.y = Math.PI;
                animGroup.add(bolt);
            }
        }
    }
    boltGeo.dispose();

    const beaconBase = makeMesh('welder_beacon_base', makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.028 * S], [0.034 * S, 0.042 * S], [0, 0.042 * S]
    ], 12), matDarkIron);
    beaconBase.position.set(0.14 * S, L.cabTopY + 0.012 * S, L.cabZ + 0.14 * S);
    const beaconDome = markNamedPart(makeMesh('welder_status_beacon', new THREE.SphereGeometry(0.036 * S, 12, 10), matGlow, false));
    beaconDome.position.set(0.14 * S, L.cabTopY + 0.064 * S, L.cabZ + 0.14 * S);
    animGroup.add(beaconBase, beaconDome);

    const rodCan = makeMesh('welder_rod_canister', makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.046 * S, 0.12 * S], [0.052 * S, 0.132 * S], [0.036 * S, 0.132 * S], [0.036 * S, 0.02 * S], [0, 0.02 * S]
    ], 12), matDarkIron);
    rodCan.position.set(-0.13 * S, L.cabTopY + 0.010 * S, L.cabZ + 0.12 * S);
    animGroup.add(rodCan);
    for (let r = 0; r < 3; r++) {
        const ang = (r / 3) * Math.PI * 2 + 0.4;
        const spareRod = makeMesh(`welder_spare_rod_${r + 1}`, makeLatheProfile([
            [0, 0], [0.005 * S, 0], [0.005 * S, 0.19 * S], [0, 0.195 * S]
        ], 6), matBrass);
        spareRod.position.set(-0.13 * S + Math.cos(ang) * 0.015 * S, L.cabTopY + 0.02 * S, L.cabZ + 0.12 * S + Math.sin(ang) * 0.015 * S);
        spareRod.rotation.set((rand() - 0.5) * 0.14, 0, (rand() - 0.5) * 0.14);
        animGroup.add(spareRod);
    }

    // ---- 6. Rear Active Cooling Fan (`rotor_pivot`) & Protective Grille ----
    const fanShroudGeo = makeLatheProfile([
        [L.rFan + 0.008 * S, 0], [L.rFan + 0.032 * S, 0],
        [L.rFan + 0.032 * S, 0.058 * S], [L.rFan + 0.008 * S, 0.058 * S],
        [L.rFan + 0.008 * S, 0]
    ], 18);
    fanShroudGeo.rotateX(-Math.PI * 0.5);
    const fanShroud = markNamedPart(makeMesh('welder_fan_shroud', fanShroudGeo, matDarkIron));
    fanShroud.position.set(0, L.fanY, L.cabRearZ + 0.004 * S);
    animGroup.add(fanShroud);
    fanShroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.fanY, L.cabRearZ - 0.026 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 90, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fanHubGeo = makeLatheProfile([
        [0, -0.024 * S], [0.042 * S, -0.024 * S], [0.042 * S, 0.022 * S], [0.026 * S, 0.030 * S], [0, 0.030 * S]
    ], 12);
    fanHubGeo.rotateX(-Math.PI * 0.5);
    rotorPivot.add(makeMesh('welder_fan_hub', fanHubGeo, matFanBlade));
    fanHubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.036 * S, L.rFan * 0.72, 0.010 * S, 0.003 * S, 1, 2.4);
    for (let b = 0; b < bladeCount; b++) {
        const a = (b / bladeCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.rotation.z = a;
        const blade = makeMesh(`welder_fan_blade_${b + 1}`, bladeGeo, matFanBlade);
        blade.position.set(0, L.rFan * 0.50, 0);
        blade.rotation.y = 0.42;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    const grilleRingGeo = new THREE.TorusGeometry(L.rFan * 0.74, 0.006 * S, 6, 18);
    const grilleRing = makeMesh('welder_fan_grille_ring', grilleRingGeo, matSteel);
    grilleRing.position.set(0, L.fanY, L.cabRearZ - 0.056 * S);
    const grilleBarGeo = makeRoundedBox(L.rFan * 2.1, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5);
    const grilleBar1 = makeMesh('welder_fan_grille_h', grilleBarGeo, matSteel);
    grilleBar1.position.set(0, L.fanY, L.cabRearZ - 0.056 * S);
    const grilleBar2 = makeMesh('welder_fan_grille_v', grilleBarGeo, matSteel);
    grilleBar2.position.set(0, L.fanY, L.cabRearZ - 0.056 * S);
    grilleBar2.rotation.z = Math.PI * 0.5;
    animGroup.add(grilleRing, grilleBar1, grilleBar2);
    grilleRingGeo.dispose();
    grilleBarGeo.dispose();

    // ---- 7. Conditional Side Wire-Feed Spool (`gear_pivot`) ----
    if (hasWireSpool) {
        const spindleMount = makeMesh('welder_spool_bracket', makeRoundedBox(0.055 * S, 0.14 * S, 0.14 * S, 0.012 * S, 1, 2.5), matDarkIron);
        spindleMount.position.set(L.cabW * 0.5 + 0.022 * S, L.spoolY, L.cabZ - 0.02 * S);
        animGroup.add(spindleMount);

        const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.cabW * 0.5 + 0.088 * S, L.spoolY, L.cabZ - 0.02 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));

        const spoolGeo = makeLatheProfile([
            [0, -0.052 * S], [L.rSpool, -0.052 * S], [L.rSpool, -0.038 * S],
            [L.rSpool * 0.82, -0.036 * S], [L.rSpool * 0.82, 0.036 * S],
            [L.rSpool, 0.038 * S], [L.rSpool, 0.052 * S], [0, 0.052 * S]
        ], 18);
        spoolGeo.rotateZ(-Math.PI * 0.5);
        gearPivot.add(markNamedPart(makeMesh('welder_wire_spool_reel', spoolGeo, matCopper)));
        spoolGeo.dispose();

        const driveCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            makeCogPoints(10, L.rSpool * 0.46, L.rSpool * 0.34, 0.45), 0.024 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }
        ));
        const driveCog = makeMesh('welder_spool_drive_gear', driveCogGeo, matSteel);
        driveCog.position.set(0.058 * S, 0, 0);
        gearPivot.add(driveCog);
        driveCogGeo.dispose();
    }

    // ---- 8. Conditional Rear Shielding Gas Cylinder & Brass Regulator ----
    let gasCylMesh = null;
    if (hasGasCylinder) {
        const cylGeo = makeLatheProfile([
            [0, 0], [L.rCyl, 0], [L.rCyl, L.cylH * 0.78],
            [L.rCyl * 0.84, L.cylH * 0.90], [L.rCyl * 0.32, L.cylH * 0.96],
            [L.rCyl * 0.32, L.cylH], [0, L.cylH]
        ], 18);
        gasCylMesh = markNamedPart(makeMesh('welder_gas_cylinder', cylGeo, matGasCyl));
        gasCylMesh.position.set(L.cylX, L.deckTopY - 0.008 * S, L.cylZ);
        animGroup.add(gasCylMesh);
        cylGeo.dispose();

        const strapBar = makeMesh('welder_gas_strap', makeRoundedBox(L.rCyl * 2.35, 0.042 * S, L.rCyl * 2.30, 0.014 * S, 1, 2.5), matDarkIron);
        strapBar.position.set(L.cylX, L.deckTopY + L.cylH * 0.52, L.cylZ + 0.02 * S);
        const strapTie = makeStrutBetween(
            'welder_gas_strap_tie',
            [L.cylX, L.deckTopY + L.cylH * 0.52, L.cylZ + L.rCyl * 0.8],
            [L.cylX, L.deckTopY + L.cylH * 0.52, L.cabRearZ + 0.02 * S],
            0.018 * S, matDarkIron, { embed: 0.01 * S, parent: animGroup }
        );
        animGroup.add(strapBar);
        markNamedPart(strapTie);

        const valveY = L.deckTopY + L.cylH - 0.01 * S;
        const valveBody = markNamedPart(makeMesh('welder_gas_regulator', makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.028 * S, 0.075 * S], [0.018 * S, 0.095 * S], [0, 0.095 * S]
        ], 10), matBrass));
        valveBody.position.set(L.cylX, valveY, L.cylZ);
        const valveHandwheel = makeMesh('welder_gas_valve_wheel', new THREE.TorusGeometry(0.036 * S, 0.009 * S, 6, 14), matDarkIron);
        valveHandwheel.rotation.x = Math.PI * 0.5;
        valveHandwheel.position.set(L.cylX, valveY + 0.095 * S, L.cylZ);
        animGroup.add(valveBody, valveHandwheel);

        const regGaugeGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.034 * S, 0.018 * S], [0.030 * S, 0.022 * S], [0, 0.022 * S]
        ], 14);
        regGaugeGeo.rotateX(Math.PI * 0.5);
        const regGauge = makeMesh('welder_gas_pressure_gauge', regGaugeGeo, matBrass);
        regGauge.position.set(L.cylX + 0.056 * S, valveY + 0.048 * S, L.cylZ + 0.012 * S);
        animGroup.add(regGauge);
        regGaugeGeo.dispose();
        mountSurfaceDecal('welder_gas_gauge_decal', regGauge, matAnalogGauge, [0.056 * S, 0.056 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
        });

        const gasHoseGeo = makeTaperedTube([
            [L.cylX + 0.048 * S, valveY + 0.042 * S, L.cylZ + 0.008 * S],
            [L.cylX + 0.14 * S, valveY - 0.06 * S, L.cylZ + 0.02 * S],
            [0.14 * S, L.cabMidY + 0.14 * S, L.cabRearZ - 0.08 * S],
            [0.14 * S, L.cabMidY + 0.12 * S, L.cabRearZ + 0.015 * S]
        ], 0.010 * S, 16, 8);
        animGroup.add(makeMesh('welder_gas_hose', gasHoseGeo, matRubber));
        gasHoseGeo.dispose();
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [0.14 * S, L.cabMidY + 0.12 * S, L.cabRearZ - 0.02 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-0.10 * S, L.cabBotY + 0.095 * S, L.cabFrontZ + 0.068 * S], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', animGroup, [0, L.cabTopY + 0.022 * S, L.cabZ], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(animGroup, { name: 'col_welder_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (gasCylMesh) {
        addAutoCollider(gasCylMesh, { name: 'col_welder_gas_cylinder', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    }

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