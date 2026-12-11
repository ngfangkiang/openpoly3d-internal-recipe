// Asset: cooling_tower_server_stack | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Modular industrial server blade stack crowned with a hyperbolic rotary cooling tower and coolant manifold.
export const meta = {
    id: 'cooling_tower_server_stack',
    name: 'Cooling Tower Server Stack',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'server_telemetry'],
    sceneTags: ['cooling_tower', 'server_stack', 'datacenter', 'turbine', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'datacenter_slate', options: ['datacenter_slate', 'hazard_amber', 'cryo_arctic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        serverUnits: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasCoolantManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Slate 4U Coolant Stack',
            values: { colorway: 'datacenter_slate', accentColor: '', serverUnits: 4, bladeCount: 6, hasCoolantManifold: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Cryo 3U Node',
            values: { colorway: 'cryo_arctic', accentColor: '', serverUnits: 3, bladeCount: 4, hasCoolantManifold: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 6U Hazard Tower',
            values: { colorway: 'hazard_amber', accentColor: '', serverUnits: 6, bladeCount: 8, hasCoolantManifold: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active 5U Core',
            values: { colorway: 'datacenter_slate', accentColor: '#00E5FF', serverUnits: 5, bladeCount: 7, hasCoolantManifold: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Clean 5U Rack Tower',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', serverUnits: 5, bladeCount: 5, hasCoolantManifold: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['coolant_pump_manifold', 'industrial_power_bus_cabinet', 'cryo_chiller_unit', 'modular_cable_tray_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['datacenter_slate', 'hazard_amber', 'cryo_arctic'], 'datacenter_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const serverUnits = clampInt(options.serverUnits, 3, 6, 4);
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasCoolantManifold = options.hasCoolantManifold !== undefined ? Boolean(options.hasCoolantManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, serverUnits, bladeCount, hasCoolantManifold, nightMode, scale: S });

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
        datacenter_slate: { chassis: '#424B57', trim: '#282E38', metal: '#B8C4D0', base: '#22262E', glow: '#00E5FF', valve: '#D4A24C' },
        hazard_amber: { chassis: '#4E545E', trim: '#262A32', metal: '#C4CCD4', base: '#20232A', glow: '#FF9E2C', valve: '#D4A24C' },
        cryo_arctic: { chassis: '#CBD6E2', trim: '#384352', metal: '#9AA8B8', base: '#2B313B', glow: '#2F9BFF', valve: '#52657A' }
    };
    const pal = PALETTES[colorway] || PALETTES.datacenter_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const unitPitch = 0.22 * S;
    const headerH = 0.24 * S;
    const baseH = 0.16 * S;
    const stackH = serverUnits * unitPitch + headerH + 0.08 * S;
    const plenumH = 0.16 * S;
    const towerH = 0.62 * S;
    const stackBotY = baseH - 0.015 * S;
    const stackTopY = stackBotY + stackH;
    const plenumTopY = stackTopY + plenumH - 0.015 * S;
    const towerBotY = plenumTopY - 0.015 * S;
    const towerTopY = towerBotY + towerH;

    const L = strictLayout({
        S,
        serverUnits,
        bladeCount,
        hasCoolantManifold,
        baseW: 1.46 * S,
        baseH,
        baseD: 1.18 * S,
        stackW: 0.98 * S,
        stackH,
        stackD: 0.86 * S,
        unitPitch,
        headerH,
        stackBotY,
        stackTopY,
        plenumH,
        plenumTopY,
        towerBotY,
        towerTopY,
        towerH,
        rTowerOuterBot: 0.44 * S,
        rTowerOuterWaist: 0.34 * S,
        rTowerOuterTop: 0.41 * S,
        rTowerInnerBot: 0.36 * S,
        rTowerInnerWaist: 0.28 * S,
        rTowerInnerTop: 0.34 * S,
        rHub: 0.095 * S,
        rBladeMax: 0.275 * S,
        rotorY: towerBotY + towerH * 0.56,
        portY: stackBotY + 0.34 * S,
        portRightX: 0.66 * S,
        portLeftX: hasCoolantManifold ? -0.92 * S : -0.66 * S,
        tankX: -0.68 * S,
        tankZ: -0.02 * S,
        tankBotY: baseH + 0.04 * S,
        tankH: Math.min(stackH * 0.78, 0.96 * S),
        rTank: 0.145 * S,
        rGauge: 0.085 * S,
        rValve: 0.115 * S,
        valveX: -0.85 * S,
        valveY: baseH + 0.46 * S,
        valveZ: 0.08 * S
    });

    const matBase = makeMat('mat_cts_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04
    });
    const matChassis = makeMat('mat_cts_chassis', 'primary_surface', {
        color: pal.chassis,
        roughness: 0.44,
        metalness: 0.36,
        hdrMetalness: 0.68,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_cts_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.42,
        metalness: 0.48,
        hdrMetalness: 0.82,
        microKind: 'metal'
    });
    const matMetal = makeMat('mat_cts_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_cts_rotor', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matValve = makeMat('mat_cts_valve', 'metal_hardware', {
        color: pal.valve,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_cts_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matGlow = makeMat('mat_cts_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.datacenter_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cts_chassis) matByName.mat_cts_chassis.color.set(p.chassis);
        if (matByName.mat_cts_trim) matByName.mat_cts_trim.color.set(p.trim);
        if (matByName.mat_cts_metal) matByName.mat_cts_metal.color.set(p.metal);
        if (matByName.mat_cts_rotor) matByName.mat_cts_rotor.color.set(p.metal);
        if (matByName.mat_cts_valve) matByName.mat_cts_valve.color.set(p.valve);
        if (matByName.mat_cts_base) matByName.mat_cts_base.color.set(p.base);
        if (matByName.mat_cts_glow) {
            matByName.mat_cts_glow.color.set(g);
            setDayEmissive(matByName.mat_cts_glow, g, 0.32);
            setNightEmissive(matByName.mat_cts_glow, g, 1.55);
        }
    });

    // 1. Heavy anti-vibration concrete/rubber plinth + corner isolators & anchor bolts
    const plinth = markNamedPart(makeMesh(
        'cts_isolator_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.45)),
        matBase
    ));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);

    const anchorBoltGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.038 * S, 0.022 * S], [0.024 * S, 0.022 * S], [0.024 * S, 0.044 * S], [0, 0.044 * S]
    ], 8);
    const padGeo = makeRoundedBox(0.18 * S, 0.04 * S, 0.18 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`cts_base_pad_${tag}`, padGeo, matTrim);
            pad.position.set(sx * (L.baseW * 0.40), L.baseH + 0.012 * S, sz * (L.baseD * 0.38));
            animGroup.add(pad);

            const bolt = makeMesh(`cts_anchor_bolt_${tag}`, anchorBoltGeo, matMetal);
            bolt.position.set(sx * (L.baseW * 0.40), L.baseH + 0.028 * S, sz * (L.baseD * 0.38));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();
    padGeo.dispose();

    // 2. Modular Server Stack Cabinet + Corner Structural Columns
    const cabinet = markNamedPart(makeMesh(
        'cts_server_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stackW, L.stackH, L.stackD, 0.032 * S, 2, 2.5)),
        matChassis
    ));
    cabinet.position.set(0, L.stackBotY + L.stackH * 0.5, 0);
    animGroup.add(cabinet);

    const colGeo = makeRoundedBox(0.085 * S, L.stackH + 0.02 * S, 0.085 * S, 0.016 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const col = makeMesh(`cts_corner_col_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matTrim);
            col.position.set(sx * (L.stackW * 0.49), L.stackBotY + L.stackH * 0.5, sz * (L.stackD * 0.49));
            animGroup.add(col);
        }
    }
    colGeo.dispose();

    // 3. Front Server Blade Bays (Recessed trays + pull handles + localized status LED pips)
    const bayW = L.stackW * 0.82;
    const bayH = L.unitPitch * 0.80;
    const bayD = 0.075 * S;
    const bayGeo = makeRecessedPanel(bayW, bayH, bayD, 0.024 * S, 0.032 * S, 0.008 * S, { upAxis: '+z' });
    const grilleBarGeo = makeRoundedBox(bayW * 0.58, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.5);
    const handleGeo = makeRoundedBox(0.022 * S, bayH * 0.58, 0.042 * S, 0.006 * S, 1, 2.5);
    const ledGeo = makeRoundedBox(0.048 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5);

    for (let u = 0; u < L.serverUnits; u++) {
        const yBay = L.stackBotY + 0.05 * S + (u + 0.5) * L.unitPitch;
        const bay = makeMesh(`cts_server_blade_${u + 1}`, bayGeo, matTrim);
        bay.position.set(0, yBay, L.stackD * 0.5 + 0.018 * S);
        animGroup.add(bay);

        for (const barOff of [-0.026 * S, 0.026 * S]) {
            const bar = makeMesh(`cts_blade_grille_${u + 1}_${barOff > 0 ? 't' : 'b'}`, grilleBarGeo, matChassis);
            bar.position.set(-0.04 * S, yBay + barOff, L.stackD * 0.5 + 0.036 * S);
            animGroup.add(bar);
        }

        for (const sx of [-1, 1]) {
            const hnd = makeMesh(`cts_blade_handle_${u + 1}_${sx > 0 ? 'l' : 'r'}`, handleGeo, matMetal);
            hnd.position.set(sx * (bayW * 0.44), yBay, L.stackD * 0.5 + 0.058 * S);
            animGroup.add(hnd);
        }

        const led = makeMesh(`cts_blade_led_${u + 1}`, ledGeo, matGlow, false);
        led.position.set(bayW * 0.30, yBay, L.stackD * 0.5 + 0.042 * S);
        animGroup.add(led);
    }
    bayGeo.dispose();
    grilleBarGeo.dispose();
    handleGeo.dispose();
    ledGeo.dispose();

    // 4. Front Telemetry Header Panel + 512px LCD Decal
    const headerPanel = markNamedPart(makeMesh(
        'cts_telemetry_header',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stackW * 0.84, L.headerH * 0.78, 0.065 * S, 0.014 * S, 2, 2.5)),
        matTrim
    ));
    headerPanel.position.set(0, L.stackTopY - L.headerH * 0.50, L.stackD * 0.5 + 0.016 * S);
    animGroup.add(headerPanel);

    const matScreen = makeCanvasDecal('mat_cts_telemetry_lcd', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D141C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#DCE8F5';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText(`NODE STACK ${L.serverUnits}U`, 28, 60, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('COOLANT: 24.8 C   RPM: 1420', 28, 110, w - 56);
        const bars = [0.74, 0.88, 0.62, 0.91, 0.79, 0.85, 0.68, 0.94];
        for (let i = 0; i < bars.length; i++) {
            const bx = 32 + i * 56;
            const bh = Math.round(bars[i] * 84);
            ctx2d.fillStyle = i % 3 === 0 ? '#FF9E2C' : glowHex;
            ctx2d.fillRect(bx, h - 28 - bh, 38, bh);
        }
    }, {
        width: 512,
        height: 256,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    mountSurfaceDecal('cts_telemetry_screen', headerPanel, matScreen, [L.stackW * 0.72, L.headerH * 0.60], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // 5. Back-3/4 Detail: Rear Radiator Fins + Dual Power Conduits + Hazard Plate
    const finCount = Math.max(4, L.serverUnits + 1);
    const finGeo = makeRoundedBox(L.stackW * 0.78, 0.032 * S, 0.08 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < finCount; f++) {
        const fy = L.stackBotY + 0.24 * S + (f / Math.max(1, finCount - 1)) * (L.stackH - 0.36 * S);
        const fin = makeMesh(`cts_rear_radiator_fin_${f + 1}`, finGeo, matTrim);
        fin.position.set(0, fy, -L.stackD * 0.5 - 0.028 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearBox = markNamedPart(makeMesh(
        'cts_rear_junction_box',
        makeRoundedBox(0.46 * S, 0.22 * S, 0.12 * S, 0.018 * S, 2, 2.5),
        matChassis
    ));
    rearBox.position.set(0, L.stackBotY + 0.13 * S, -L.stackD * 0.5 - 0.04 * S);
    animGroup.add(rearBox);

    const matHazard = makeCanvasDecal('mat_cts_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2026';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        ctx2d.fillRect(0, 0, w, 46);
        ctx2d.fillRect(0, h - 46, w, 46);
        ctx2d.fillStyle = '#181A1F';
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 32, 0);
            ctx2d.lineTo(i * 64 + 10, 46);
            ctx2d.lineTo(i * 64 - 22, 46);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF3F8';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION: HOT EXHAUST', w * 0.5, 118, w - 40);
        ctx2d.fillStyle = '#E6A82E';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('480V LIQUID COOLING BUS', w * 0.5, 174, w - 40);
    }, { width: 512, height: 256, transparent: false });
    mountSurfaceDecal('cts_rear_hazard_decal', rearBox, matHazard, [0.38 * S, 0.17 * S], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    for (const sx of [-1, 1]) {
        const conduitGeo = makeTaperedTube([
            [sx * 0.30 * S, L.stackBotY + 0.12 * S, -L.stackD * 0.5 - 0.05 * S],
            [sx * 0.30 * S, L.stackTopY - 0.04 * S, -L.stackD * 0.5 - 0.065 * S],
            [sx * 0.26 * S, L.plenumTopY - 0.06 * S, -L.stackD * 0.34]
        ], 0.024 * S, 12, 8);
        animGroup.add(makeMesh(`cts_rear_conduit_${sx > 0 ? 'l' : 'r'}`, conduitGeo, matMetal));
        conduitGeo.dispose();
    }

    // 6. Upper Transition Plenum + Watertight Hyperbolic Cooling Tower Shroud
    const plenum = markNamedPart(makeMesh(
        'cts_cooling_plenum',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stackW * 1.06, L.plenumH, L.stackD * 1.04, 0.032 * S, 2, 2.5)),
        matTrim
    ));
    plenum.position.set(0, L.stackTopY + L.plenumH * 0.5 - 0.015 * S, 0);
    animGroup.add(plenum);

    const towerCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rTowerOuterBot + 0.05 * S, 0],
        [L.rTowerOuterBot + 0.05 * S, 0.06 * S],
        [L.rTowerOuterBot + 0.01 * S, 0.08 * S],
        [0, 0.08 * S]
    ], 24);
    const towerCollar = markNamedPart(makeMesh('cts_tower_base_collar', towerCollarGeo, matMetal));
    towerCollar.position.set(0, L.towerBotY - 0.01 * S, 0);
    animGroup.add(towerCollar);
    towerCollarGeo.dispose();

    const shroudPts = [
        [L.rTowerOuterBot, 0],
        [L.rTowerOuterBot * 0.94, L.towerH * 0.18],
        [L.rTowerOuterWaist * 1.06, L.towerH * 0.38],
        [L.rTowerOuterWaist, L.towerH * 0.58],
        [L.rTowerOuterWaist * 1.07, L.towerH * 0.78],
        [L.rTowerOuterTop, L.towerH * 0.94],
        [L.rTowerOuterTop + 0.022 * S, L.towerH],
        [L.rTowerInnerTop, L.towerH],
        [L.rTowerInnerWaist * 1.05, L.towerH * 0.78],
        [L.rTowerInnerWaist, L.towerH * 0.58],
        [L.rTowerInnerBot, L.towerH * 0.16],
        [L.rTowerInnerBot, 0],
        [L.rTowerOuterBot, 0]
    ];
    const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile(shroudPts, 28, null, 38));
    const coolingShroud = markNamedPart(makeMesh('cts_cooling_tower_shroud', shroudGeo, matChassis));
    coolingShroud.position.set(0, L.towerBotY, 0);
    animGroup.add(coolingShroud);
    shroudGeo.dispose();

    const ribGeo = makeRoundedBox(0.044 * S, L.towerH * 0.76, 0.055 * S, 0.010 * S, 1, 2.5);
    for (let k = 0; k < 4; k++) {
        const ang = (k * Math.PI * 0.5) + Math.PI * 0.25;
        const rib = makeMesh(`cts_shroud_buttress_${k + 1}`, ribGeo, matTrim);
        rib.position.set(Math.sin(ang) * (L.rTowerOuterWaist + 0.025 * S), L.towerBotY + L.towerH * 0.44, Math.cos(ang) * (L.rTowerOuterWaist + 0.025 * S));
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 7. Spinning Axial Exhaust Fan Rotor (Y-axis centered, radial_y AO) + Top Safety Grille
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.06 * S],
        [L.rHub, -0.06 * S],
        [L.rHub, 0.04 * S],
        [L.rHub * 0.68, 0.095 * S],
        [0, 0.115 * S]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('cts_rotor_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const bladePts = [
        [0, -0.026 * S],
        [L.rBladeMax - L.rHub * 0.45, -0.042 * S],
        [L.rBladeMax - L.rHub * 0.35, 0.036 * S],
        [0, 0.026 * S]
    ];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.016 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 });
    for (let b = 0; b < L.bladeCount; b++) {
        const ang = (b / L.bladeCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.rotation.y = ang;
        const blade = makeMesh(`cts_fan_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(L.rHub * 0.65, 0, 0);
        blade.rotation.x = 0.42;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    const guardY = L.towerTopY - 0.022 * S;
    const guardRingOuterGeo = new THREE.TorusGeometry(L.rTowerInnerTop * 0.72, 0.012 * S, 8, 24);
    guardRingOuterGeo.rotateX(Math.PI * 0.5);
    const guardRingOuter = makeMesh('cts_exhaust_guard_ring', guardRingOuterGeo, matTrim);
    guardRingOuter.position.set(0, guardY, 0);
    animGroup.add(guardRingOuter);
    guardRingOuterGeo.dispose();

    const guardRingInnerGeo = new THREE.TorusGeometry(L.rTowerInnerTop * 0.38, 0.010 * S, 8, 18);
    guardRingInnerGeo.rotateX(Math.PI * 0.5);
    const guardRingInner = makeMesh('cts_exhaust_guard_inner', guardRingInnerGeo, matMetal);
    guardRingInner.position.set(0, guardY, 0);
    animGroup.add(guardRingInner);
    guardRingInnerGeo.dispose();

    for (let s = 0; s < 4; s++) {
        const ang = s * Math.PI * 0.5;
        const pA = [Math.cos(ang) * (L.rTowerInnerTop + 0.025 * S), guardY, Math.sin(ang) * (L.rTowerInnerTop + 0.025 * S)];
        const pB = [Math.cos(ang) * 0.02 * S, guardY + 0.02 * S, Math.sin(ang) * 0.02 * S];
        makeStrutBetween(`cts_guard_strut_${s + 1}`, pA, pB, 0.011 * S, matTrim, { embed: 0.015 * S, parent: animGroup });
    }

    // 8. Asymmetric Side Status Beacon (+X corner, outside 360-deg rotor sweep) & Right Pipe Flange
    const beaconX = L.stackW * 0.44;
    const beaconZ = L.stackD * 0.38;
    const beaconPost = makeMesh(
        'cts_beacon_post',
        makeLatheProfile([[0, 0], [0.036 * S, 0], [0.028 * S, 0.16 * S], [0.048 * S, 0.18 * S], [0, 0.18 * S]], 10),
        matTrim
    );
    beaconPost.position.set(beaconX, L.plenumTopY - 0.01 * S, beaconZ);
    const beaconDome = makeMesh('cts_status_beacon', new THREE.SphereGeometry(0.048 * S, 12, 8), matGlow, false);
    beaconDome.position.set(beaconX, L.plenumTopY + 0.195 * S, beaconZ);
    animGroup.add(beaconPost, beaconDome);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.145 * S, 0], [0.145 * S, 0.035 * S], [0.11 * S, 0.035 * S], [0.11 * S, 0.18 * S], [0.08 * S, 0.18 * S], [0.08 * S, 0.04 * S], [0, 0.04 * S]
    ], 14);
    const rightPort = markNamedPart(makeMesh('cts_pipe_flange_r', flangeGeo, matMetal));
    rightPort.rotation.z = -Math.PI * 0.5;
    rightPort.position.set(L.stackW * 0.49, L.portY, 0);
    animGroup.add(rightPort);

    if (!L.hasCoolantManifold) {
        const leftPort = markNamedPart(makeMesh('cts_pipe_flange_l', flangeGeo, matMetal));
        leftPort.rotation.z = Math.PI * 0.5;
        leftPort.position.set(-L.stackW * 0.49, L.portY, 0);
        animGroup.add(leftPort);
    }

    // 9. Optional Side Coolant Manifold (-X): Expansion Tank, Sight Glass, Return Pipes, Gauge & Rotary Valve
    let manifoldGroup = null;
    if (L.hasCoolantManifold) {
        manifoldGroup = new THREE.Group();
        manifoldGroup.name = 'cts_coolant_manifold';
        animGroup.add(manifoldGroup);

        const tankGeo = makeLatheProfile([
            [0, 0],
            [L.rTank * 0.86, 0],
            [L.rTank, 0.05 * S],
            [L.rTank, L.tankH - 0.06 * S],
            [L.rTank * 0.82, L.tankH],
            [0, L.tankH]
        ], 18);
        const tankMesh = markNamedPart(makeMesh('cts_coolant_tank', tankGeo, matChassis));
        tankMesh.position.set(L.tankX, L.tankBotY, L.tankZ);
        manifoldGroup.add(tankMesh);
        tankGeo.dispose();

        const bandGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.016 * S, 8, 18);
        bandGeo.rotateX(Math.PI * 0.5);
        for (const frac of [0.22, 0.78]) {
            const band = makeMesh(`cts_tank_band_${frac > 0.5 ? 't' : 'b'}`, bandGeo, matTrim);
            band.position.set(L.tankX, L.tankBotY + L.tankH * frac, L.tankZ);
            manifoldGroup.add(band);
            makeStrutBetween(
                `cts_tank_bracket_${frac > 0.5 ? 't' : 'b'}`,
                [L.tankX + L.rTank * 0.75, L.tankBotY + L.tankH * frac, L.tankZ],
                [-L.stackW * 0.46, L.tankBotY + L.tankH * frac, L.tankZ],
                0.024 * S,
                matTrim,
                { embed: 0.02 * S, parent: manifoldGroup }
            );
        }
        bandGeo.dispose();

        const sightH = L.tankH * 0.52;
        const sightY = L.tankBotY + L.tankH * 0.50;
        const sightZ = L.tankZ + L.rTank + 0.022 * S;
        const coolantCoreGeo = makeLatheProfile([[0, -sightH * 0.46], [0.026 * S, -sightH * 0.46], [0.026 * S, sightH * 0.46], [0, sightH * 0.46]], 10);
        const coolantCore = makeMesh('cts_coolant_core', coolantCoreGeo, matGlow, false);
        coolantCore.position.set(L.tankX, sightY, sightZ);
        manifoldGroup.add(coolantCore);
        coolantCoreGeo.dispose();

        const sightTubeGeo = makeLatheProfile([[0, -sightH * 0.5], [0.042 * S, -sightH * 0.5], [0.042 * S, sightH * 0.5], [0, sightH * 0.5]], 12);
        const sightTube = makeMesh('cts_sight_glass', sightTubeGeo, matGlass, false);
        sightTube.position.set(L.tankX, sightY, sightZ);
        manifoldGroup.add(sightTube);
        sightTubeGeo.dispose();

        const capGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.032 * S], [0, 0.032 * S]], 10);
        for (const sgn of [-1, 1]) {
            const cap = makeMesh(`cts_sight_cap_${sgn > 0 ? 't' : 'b'}`, capGeo, matMetal);
            cap.position.set(L.tankX, sightY + sgn * (sightH * 0.49) - (sgn > 0 ? 0.008 * S : 0.024 * S), sightZ);
            manifoldGroup.add(cap);
        }
        capGeo.dispose();

        const upperPipeGeo = makeTaperedTube([
            [L.tankX, L.tankBotY + L.tankH - 0.02 * S, L.tankZ],
            [L.tankX, L.plenumTopY - 0.06 * S, L.tankZ],
            [-L.stackW * 0.44, L.plenumTopY - 0.06 * S, L.tankZ]
        ], 0.042 * S, 14, 10);
        manifoldGroup.add(makeMesh('cts_coolant_return_pipe', upperPipeGeo, matMetal));
        upperPipeGeo.dispose();

        const lowerPipeGeo = makeTaperedTube([
            [L.tankX, L.tankBotY + 0.06 * S, L.tankZ],
            [L.tankX, L.baseH + 0.02 * S, L.tankZ],
            [-L.stackW * 0.44, L.baseH + 0.08 * S, L.tankZ]
        ], 0.042 * S, 12, 10);
        manifoldGroup.add(makeMesh('cts_coolant_feed_pipe', lowerPipeGeo, matMetal));
        lowerPipeGeo.dispose();

        const manifoldPort = markNamedPart(makeMesh('cts_pipe_flange_l', flangeGeo, matMetal));
        manifoldPort.rotation.z = Math.PI * 0.5;
        manifoldPort.position.set(L.tankX - L.rTank + 0.02 * S, L.portY, L.tankZ);
        manifoldGroup.add(manifoldPort);

        const gaugeBodyGeo = makeLatheProfile([
            [0, -0.032 * S],
            [L.rGauge, -0.032 * S],
            [L.rGauge, 0.024 * S],
            [0, 0.024 * S]
        ], 16);
        const gaugeBody = markNamedPart(makeMesh('cts_pressure_gauge_body', gaugeBodyGeo, matMetal));
        gaugeBody.rotation.x = Math.PI * 0.5;
        gaugeBody.position.set(L.tankX, L.tankBotY + L.tankH * 0.88, L.tankZ + L.rTank + 0.024 * S);
        manifoldGroup.add(gaugeBody);
        gaugeBodyGeo.dispose();

        const matPressureDial = makeCanvasDecal('mat_cts_pressure_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F3F6FA';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#242A34';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#D93B3B';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.6, 0.7);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#181C24';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.74, h * 0.30);
            ctx2d.stroke();
            ctx2d.fillStyle = '#181C24';
            ctx2d.font = 'bold 28px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.45);
        }, { width: 256, height: 256, clipCircle: true });
        mountSurfaceDecal('cts_pressure_dial_decal', gaugeBody, matPressureDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: manifoldGroup
        });

        const valveStem = makeStrutBetween(
            'cts_valve_stem',
            [L.tankX - L.rTank * 0.85, L.valveY, L.valveZ],
            [L.valveX, L.valveY, L.valveZ],
            0.022 * S,
            matTrim,
            { embed: 0.015 * S, parent: manifoldGroup }
        );
        void valveStem;

        const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.valveX, L.valveY, L.valveZ], {
            role: 'valve_wheel',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-360, 360] }
        }));
        const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.018 * S, 8, 18);
        valveRimGeo.rotateY(Math.PI * 0.5);
        valvePivot.add(makeMesh('cts_valve_rim', valveRimGeo, matValve));
        valveRimGeo.dispose();

        const spokeGeo = makeRoundedBox(0.020 * S, L.rValve * 1.92, 0.020 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('cts_valve_spoke_1', spokeGeo, matValve);
        const sp2 = makeMesh('cts_valve_spoke_2', spokeGeo, matValve);
        sp2.rotation.x = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();
    }
    flangeGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.portRightX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portLeftX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, cabinet, plenum], { name: 'col_server_stack', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([coolingShroud, towerCollar], { name: 'col_cooling_tower', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (manifoldGroup) {
        addAutoCollider(manifoldGroup, { name: 'col_coolant_manifold', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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