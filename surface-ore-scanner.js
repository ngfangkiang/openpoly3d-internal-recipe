// Asset: surface_ore_scanner | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Tripod/Quadruped planetary ore scanner with 360° geared yaw turntable, pitching parabolic dish, hydraulic actuator, recessed telemetry console, and optional ground-penetrating seismic probe.
export const meta = {
    id: 'surface_ore_scanner',
    name: 'Surface Ore Scanner',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'scanner_array'],
    sceneTags: ['scanner', 'ore', 'mining', 'radar', 'space', 'sci-fi', 'machinery', 'probe'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_prospect', options: ['lunar_prospect', 'hazard_mining', 'deep_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        legCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 4, step: 1 },
        hasCoreDrill: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lunar Prospect Array', values: { colorway: 'lunar_prospect', accentColor: '', dishSize: 1.0, legCount: 3, hasCoreDrill: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Unit', values: { colorway: 'hazard_mining', accentColor: '', dishSize: 0.82, legCount: 3, hasCoreDrill: false, nightMode: false, scale: 0.86 } },
        grand_max: { label: 'Heavy Quad Deep-Scan', values: { colorway: 'deep_cobalt', accentColor: '', dishSize: 1.22, legCount: 4, hasCoreDrill: true, nightMode: false, scale: 1.16 } },
        night_or_state: { label: 'Night Active Survey', values: { colorway: 'lunar_prospect', accentColor: '#00E5FF', dishSize: 1.05, legCount: 3, hasCoreDrill: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide-Dish Quad Relay', values: { colorway: 'hazard_mining', accentColor: '#FF9E2C', dishSize: 1.15, legCount: 4, hasCoreDrill: false, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['lunar_core_drill_rig', 'orbital_comms_relay', 'planetary_rover_carrier', 'portable_plasma_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lunar_prospect', 'hazard_mining', 'deep_cobalt'], 'lunar_prospect');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishSize = clamp(options.dishSize, 0.80, 1.25, 1.0);
    const legCount = clampInt(options.legCount, 3, 4, 3);
    const hasCoreDrill = options.hasCoreDrill !== undefined ? Boolean(options.hasCoreDrill) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, dishSize, legCount, hasCoreDrill, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        lunar_prospect: { primary: '#DCE4EC', frame: '#3A414A', gear: '#D4A24C', rubber: '#262B33', glow: '#00E5FF', stripe: '#E89228' },
        hazard_mining: { primary: '#E5A32E', frame: '#343A42', gear: '#B8C4D0', rubber: '#22262E', glow: '#FF9E2C', stripe: '#2E333B' },
        deep_cobalt: { primary: '#3A6298', frame: '#2E3642', gear: '#D4A24C', rubber: '#20252C', glow: '#38F2A8', stripe: '#E4ECF4' }
    };
    const pal = PALETTES[colorway] || PALETTES.lunar_prospect;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        dishSize,
        legCount,
        hasCoreDrill,
        baseY: 0.42 * S,
        rBase: 0.34 * S,
        footSpanR: 0.78 * S,
        rFoot: 0.14 * S,
        footH: 0.08 * S,
        colW: 0.56 * S,
        colH: 0.54 * S,
        colD: 0.52 * S,
        slewY: 1.02 * S,
        rSlew: 0.30 * S,
        trunnionLocalY: 0.25 * S,
        yokeHalfW: 0.24 * S,
        rDish: 0.36 * S * dishSize,
        dishDepth: 0.16 * S * dishSize,
        rProbe: 0.11 * S,
        rGauge: 0.082 * S
    });

    const matPrimary = makeMat('mat_scan_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.26,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_scan_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matGear = makeMat('mat_scan_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matDish = makeMat('mat_scan_dish', 'primary_surface', {
        color: pal.primary, roughness: 0.36, metalness: 0.24, hdrMetalness: 0.45,
        aoAxis: 'radial_y', microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_scan_chrome', 'metal_hardware', {
        color: '#C6D2DE', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_scan_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_scan_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_scan_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_scan_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.22)';
        ctx2d.lineWidth = 3;
        for (let gx = 48; gx < w; gx += 64) {
            ctx2d.beginPath(); ctx2d.moveTo(gx, 24); ctx2d.lineTo(gx, h - 24); ctx2d.stroke();
        }
        for (let gy = 48; gy < h; gy += 56) {
            ctx2d.beginPath(); ctx2d.moveTo(24, gy); ctx2d.lineTo(w - 24, gy); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(32, h * 0.64);
        ctx2d.lineTo(110, h * 0.62);
        ctx2d.lineTo(168, h * 0.28);
        ctx2d.lineTo(224, h * 0.54);
        ctx2d.lineTo(286, h * 0.22);
        ctx2d.lineTo(352, h * 0.58);
        ctx2d.lineTo(480, h * 0.52);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE9F5';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('ORE SCAN · Fe/Ti', 32, 54, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('DEPTH 42m  [OK]', 32, h - 32, w - 64);
    }, {
        width: 512, height: 320, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_scan_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, -Math.PI * 0.25, Math.PI * 0.15); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_scan_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(16, 18, w - 32, 30);
        ctx2d.fillStyle = '#181D24';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('GEO-UNIT 04', 28, 41, w - 56);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(18, 62, w - 36, h - 80);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('CAUTION RF', 36, 114, w - 72);
    }, { width: 256, height: 160, transparent: true, roughness: 0.55 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_prospect;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scan_primary) matByName.mat_scan_primary.color.set(p.primary);
        if (matByName.mat_scan_dish) matByName.mat_scan_dish.color.set(p.primary);
        if (matByName.mat_scan_frame) matByName.mat_scan_frame.color.set(p.frame);
        if (matByName.mat_scan_gear) matByName.mat_scan_gear.color.set(p.gear);
        if (matByName.mat_scan_rubber) matByName.mat_scan_rubber.color.set(p.rubber);
        if (matByName.mat_scan_emissive) {
            matByName.mat_scan_emissive.color.set(g);
            setDayEmissive(matByName.mat_scan_emissive, g, 0.35);
            setNightEmissive(matByName.mat_scan_emissive, g, 1.60);
        }
        if (matByName.mat_scan_telemetry) {
            setDayEmissive(matByName.mat_scan_telemetry, g, 0.28);
            setNightEmissive(matByName.mat_scan_telemetry, g, 1.25);
        }
        if (matByName.mat_scan_gauge) {
            setDayEmissive(matByName.mat_scan_gauge, g, 0.20);
            setNightEmissive(matByName.mat_scan_gauge, g, 0.95);
        }
    });

    // ---- 1. Central Armored Plinth & Tripod / Quadruped Stabilizer Legs ----
    const baseChassisGeo = makeLatheProfile([
        [0, 0], [L.rBase * 0.78, 0], [L.rBase, 0.04 * S],
        [L.rBase, 0.14 * S], [L.rBase * 0.90, 0.18 * S], [0, 0.18 * S]
    ], 16);
    const baseChassis = markNamedPart(makeMesh('scanner_base_chassis', bakeConvexEdgeHighlight(baseChassisGeo), matFrame));
    baseChassis.position.set(0, L.baseY - 0.09 * S, 0);
    animGroup.add(baseChassis);

    const sumpRingGeo = makeLatheProfile([
        [0, 0], [L.rBase * 0.56, 0], [L.rBase * 0.64, 0.05 * S], [L.rBase * 0.64, 0.11 * S], [0, 0.11 * S]
    ], 14);
    const sumpRing = makeMesh('scanner_sump_ring', sumpRingGeo, matGear);
    sumpRing.position.set(0, L.baseY - 0.17 * S, 0);
    animGroup.add(sumpRing);

    const footPadGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.55],
        [L.rFoot * 0.62, L.footH], [0, L.footH]
    ], 14);
    const footCapGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.54, 0], [L.rFoot * 0.48, 0.045 * S], [0, 0.045 * S]
    ], 12);
    const hipBracketGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.18 * S, 0.022 * S, 2, 2.4);

    const legAngles = legCount === 4
        ? [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75]
        : [Math.PI / 6, Math.PI * 5 / 6, Math.PI * 1.5];

    for (let i = 0; i < legAngles.length; i++) {
        const ang = legAngles[i];
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const idx = i + 1;

        const hip = makeMesh(`scanner_leg_hip_${idx}`, hipBracketGeo, matPrimary);
        hip.position.set(cx * (L.rBase * 0.88), L.baseY + 0.01 * S, cz * (L.rBase * 0.88));
        hip.rotation.y = Math.atan2(cx, cz);
        animGroup.add(hip);

        const footX = cx * L.footSpanR;
        const footZ = cz * L.footSpanR;
        const footPad = markNamedPart(makeMesh(`scanner_footpad_${idx}`, footPadGeo, matRubber));
        footPad.position.set(footX, 0, footZ);
        animGroup.add(footPad);

        const footCap = makeMesh(`scanner_foot_collar_${idx}`, footCapGeo, matFrame);
        footCap.position.set(footX, L.footH - 0.01 * S, footZ);
        animGroup.add(footCap);

        const pHip = [cx * (L.rBase * 0.86), L.baseY + 0.02 * S, cz * (L.rBase * 0.86)];
        const pFoot = [footX, L.footH + 0.01 * S, footZ];
        makeStrutBetween(`scanner_leg_strut_${idx}`, pHip, pFoot, [0.052 * S, 0.042 * S], matPrimary, { embed: 0.025 * S, radialSeg: 10, parent: animGroup });

        const pSump = [cx * (L.rBase * 0.52), L.baseY - 0.12 * S, cz * (L.rBase * 0.52)];
        const pMid = [cx * (L.footSpanR * 0.62), L.baseY * 0.46, cz * (L.footSpanR * 0.62)];
        makeStrutBetween(`scanner_leg_brace_${idx}`, pSump, pMid, [0.028 * S, 0.024 * S], matChrome, { embed: 0.022 * S, radialSeg: 8, parent: animGroup });
    }
    footPadGeo.dispose();
    footCapGeo.dispose();
    hipBracketGeo.dispose();

    // ---- 2. Optional Ground-Penetrating Seismic Ore Probe ----
    if (hasCoreDrill) {
        const probeBodyGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0.03 * S], [L.rProbe * 0.72, 0.12 * S],
            [L.rProbe * 0.85, 0.18 * S], [L.rProbe * 0.65, 0.22 * S],
            [L.rProbe * 0.88, 0.28 * S], [L.rProbe * 0.92, 0.34 * S], [0, 0.34 * S]
        ], 12);
        const probeBody = markNamedPart(makeMesh('scanner_seismic_probe', probeBodyGeo, matChrome));
        probeBody.position.set(0, 0.01 * S, 0);
        animGroup.add(probeBody);

        const probeRingGeo = makeLatheProfile([
            [0, 0], [L.rProbe * 1.12, 0], [L.rProbe * 1.12, 0.036 * S], [0, 0.036 * S]
        ], 14);
        const probeRing = makeMesh('scanner_probe_emitter', probeRingGeo, matGlow, false);
        probeRing.position.set(0, 0.16 * S, 0);
        animGroup.add(probeRing);

        const finGeo = makeRoundedBox(0.024 * S, 0.16 * S, 0.065 * S, 0.006 * S, 1, 2.5);
        for (let k = 0; k < 3; k++) {
            const a = k * (Math.PI * 2 / 3);
            const pFin = makeMesh(`scanner_probe_fin_${k + 1}`, finGeo, matFrame);
            pFin.position.set(Math.sin(a) * L.rProbe * 0.95, 0.26 * S, Math.cos(a) * L.rProbe * 0.95);
            pFin.rotation.y = a;
            animGroup.add(pFin);
        }
        finGeo.dispose();
    }

    // ---- 3. Core Telemetry & Power Tower ----
    const colY = L.baseY + 0.07 * S + L.colH * 0.5;
    const coreColumn = markNamedPart(makeMesh('scanner_core_column', bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colD, 0.042 * S, 2, 2.45)), matPrimary));
    coreColumn.position.set(0, colY, 0);
    animGroup.add(coreColumn);

    const upperCollar = makeMesh('scanner_slew_collar', makeLatheProfile([
        [0, 0], [L.rSlew * 0.96, 0], [L.rSlew * 1.02, 0.035 * S], [L.rSlew * 0.92, 0.07 * S], [0, 0.07 * S]
    ], 16), matFrame);
    upperCollar.position.set(0, L.slewY - 0.065 * S, 0);
    animGroup.add(upperCollar);

    // Front (+Z) Recessed Telemetry Screen Console
    const screenFrame = markNamedPart(makeMesh('scanner_console_frame', makeRecessedPanel(0.42 * S, 0.29 * S, 0.056 * S, 0.032 * S, 0.026 * S, 0.008 * S, { upAxis: '+z' }), matFrame));
    screenFrame.position.set(0, colY + 0.02 * S, L.colD * 0.5 + 0.022 * S);
    animGroup.add(screenFrame);

    mountSurfaceDecal('scanner_telemetry_screen', screenFrame, matScreen, [0.34 * S, 0.21 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.026 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const screenGlass = makeMesh('scanner_screen_glass', makeRoundedBox(0.35 * S, 0.22 * S, 0.008 * S, 0.003 * S, 1, 2.5), matGlass, false);
    screenGlass.position.set(0, colY + 0.02 * S, L.colD * 0.5 + 0.046 * S);
    animGroup.add(screenGlass);

    const handleGeo = makeRoundedBox(0.032 * S, 0.22 * S, 0.042 * S, 0.010 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const handle = makeMesh(`scanner_guard_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matGear);
        handle.position.set(sx * 0.245 * S, colY + 0.02 * S, L.colD * 0.5 + 0.034 * S);
        animGroup.add(handle);
    }
    handleGeo.dispose();

    // Back (-Z) Dual Battery Canisters, Heat-Sink Fins & Stencil
    const cellGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.078 * S, 0.03 * S], [0.078 * S, 0.28 * S],
        [0.064 * S, 0.31 * S], [0, 0.31 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const cell = markNamedPart(makeMesh(`scanner_power_cell_${sx > 0 ? 'l' : 'r'}`, cellGeo, matGear));
        cell.position.set(sx * 0.145 * S, colY - 0.17 * S, -(L.colD * 0.5 + 0.055 * S));
        animGroup.add(cell);
    }
    cellGeo.dispose();

    const heatFinGeo = makeRoundedBox(0.42 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`scanner_rear_fin_${f + 1}`, heatFinGeo, matFrame);
        fin.position.set(0, colY - 0.13 * S + f * 0.085 * S, -(L.colD * 0.5 + 0.020 * S));
        animGroup.add(fin);
    }
    heatFinGeo.dispose();

    mountSurfaceDecal('scanner_rear_stencil', coreColumn, matStencil, [0.30 * S, 0.18 * S], {
        face: '-z', offsetUV: [0, 0.16 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Side Umbilical Pipe Flanges (+X / -X)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.088 * S, 0.032 * S],
        [0.064 * S, 0.032 * S], [0.064 * S, 0.095 * S], [0, 0.095 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const flange = makeMesh(`scanner_umbilical_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * (L.colW * 0.5 - 0.015 * S), colY - 0.12 * S, -0.04 * S);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // Hero Asymmetry (Strictly below slewY so 360° yaw sweep never clips):
    // Right side (-X): Analog Pressure Gauge Pod + Mineral Sample Canister
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.055 * S], [L.rGauge * 0.92, 0.068 * S], [0, 0.068 * S]
    ], 16);
    gaugeBodyGeo.rotateZ(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('scanner_gauge_housing', gaugeBodyGeo, matGear));
    gaugeBody.position.set(-(L.colW * 0.5 - 0.01 * S), colY + 0.10 * S, 0.06 * S);
    animGroup.add(gaugeBody);

    mountSurfaceDecal('scanner_pressure_gauge', gaugeBody, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Left side (+X): Flexible Ground-Sensor Cable + Junction Box
    const jBox = makeMesh('scanner_sensor_jbox', makeRoundedBox(0.085 * S, 0.12 * S, 0.12 * S, 0.016 * S, 1, 2.4), matFrame);
    jBox.position.set(L.colW * 0.5 + 0.032 * S, colY + 0.09 * S, 0.05 * S);
    animGroup.add(jBox);

    const cableGeo = makeTaperedTube([
        [L.colW * 0.5 + 0.05 * S, colY + 0.04 * S, 0.05 * S],
        [L.colW * 0.5 + 0.13 * S, colY - 0.10 * S, 0.10 * S],
        [L.colW * 0.5 + 0.11 * S, L.baseY + 0.05 * S, 0.15 * S],
        [L.rBase * 0.78, L.baseY + 0.01 * S, 0.14 * S]
    ], 0.018 * S, 14, 8);
    animGroup.add(makeMesh('scanner_sensor_cable', cableGeo, matRubber));

    // ---- 4. 360° Rotary Turntable & Trunnion Yoke (`turret_yaw_pivot`) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(16, L.rSlew, L.rSlew * 0.84, 0.45), 0.068 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('scanner_slew_gear', slewGearGeo, matGear));
    slewGear.position.set(0, 0.034 * S, 0);
    turretYaw.add(slewGear);

    const deckPlate = makeMesh('scanner_turntable_deck', makeRoundedBox(0.50 * S, 0.075 * S, 0.48 * S, 0.028 * S, 2, 2.45), matPrimary);
    deckPlate.position.set(0, 0.092 * S, -0.02 * S);
    turretYaw.add(deckPlate);

    const yokeCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.24 * S, 0.16 * S, 0.020 * S, 2, 2.4));
    const trunnionCapGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.035 * S], [0, 0.035 * S]], 12);
    for (const sx of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`scanner_yoke_cheek_${sx > 0 ? 'l' : 'r'}`, yokeCheekGeo, matFrame));
        cheek.position.set(sx * L.yokeHalfW, L.trunnionLocalY * 0.62, 0.02 * S);
        turretYaw.add(cheek);

        const cap = makeMesh(`scanner_trunnion_cap_${sx > 0 ? 'l' : 'r'}`, trunnionCapGeo, matGear);
        cap.rotation.z = -sx * Math.PI * 0.5;
        cap.position.set(sx * (L.yokeHalfW + 0.03 * S), L.trunnionLocalY, 0.02 * S);
        turretYaw.add(cap);
    }
    yokeCheekGeo.dispose();
    trunnionCapGeo.dispose();

    const counterweight = markNamedPart(makeMesh('scanner_counterweight', makeRoundedBox(0.32 * S, 0.16 * S, 0.18 * S, 0.028 * S, 2, 2.4), matFrame));
    counterweight.position.set(0, 0.18 * S, -0.22 * S);
    turretYaw.add(counterweight);

    const beaconBase = makeMesh('scanner_beacon_base', makeLatheProfile([[0, 0], [0.058 * S, 0], [0.052 * S, 0.035 * S], [0, 0.035 * S]], 12), matGear);
    beaconBase.position.set(0, 0.255 * S, -0.23 * S);
    const beaconDome = makeMesh('scanner_status_beacon', makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.044 * S, 0.045 * S], [0.028 * S, 0.072 * S], [0, 0.080 * S]
    ], 12), matGlow, false);
    beaconDome.position.set(0, 0.285 * S, -0.23 * S);
    turretYaw.add(beaconBase, beaconDome);

    // ---- 5. Pitching Parabolic Dish & Core Emitter (`barrel_pitch_pivot`) ----
    const pitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0.02 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 18] }
    }));
    const pitchOffset = makeOffsetGroup(pitchPivot, 'scanner_pitch_offset', { rot: [-0.20, 0, 0] });

    const gimbalHub = markNamedPart(makeMesh('scanner_gimbal_hub', makeRoundedBox(0.36 * S, 0.18 * S, 0.22 * S, 0.032 * S, 2, 2.4), matPrimary));
    gimbalHub.position.set(0, 0, -0.02 * S);
    pitchOffset.add(gimbalHub);

    // Watertight double-walled parabolic dish opening along +Z
    const dishGeo = makeLatheProfile([
        [0, -0.035 * S],
        [L.rDish * 0.42, -0.025 * S],
        [L.rDish * 0.78, L.dishDepth * 0.34],
        [L.rDish, L.dishDepth * 0.92],
        [L.rDish * 0.98, L.dishDepth],
        [L.rDish * 0.91, L.dishDepth],
        [L.rDish * 0.68, L.dishDepth * 0.38],
        [L.rDish * 0.34, 0.035 * S],
        [0, 0.025 * S]
    ], 22);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('scanner_parabolic_dish', dishGeo, matDish));
    dishMesh.position.set(0, 0.02 * S, 0.08 * S);
    pitchOffset.add(dishMesh);

    const dishRimGeo = new THREE.TorusGeometry(L.rDish * 0.96, 0.016 * S, 8, 22);
    const dishRim = makeMesh('scanner_dish_rim', dishRimGeo, matGear);
    dishRim.position.set(0, 0.02 * S, 0.08 * S + L.dishDepth * 0.95);
    pitchOffset.add(dishRim);
    dishRimGeo.dispose();

    const ribGeo = makeRoundedBox(0.032 * S, L.rDish * 0.76, 0.042 * S, 0.008 * S, 1, 2.5);
    for (let r = 0; r < 4; r++) {
        const a = r * Math.PI * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`scanner_dish_rib_${r + 1}`, ribGeo, matFrame);
        rib.position.set(Math.cos(a) * L.rDish * 0.44, 0.02 * S + Math.sin(a) * L.rDish * 0.44, 0.085 * S);
        rib.rotation.z = a - Math.PI * 0.5;
        pitchOffset.add(rib);
    }
    ribGeo.dispose();

    // Standard `core_pivot` Energy Core at Feedhorn Focal Point
    const feedZ = 0.08 * S + L.dishDepth + 0.14 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', pitchOffset, [0, 0.02 * S, feedZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));

    const feedBodyGeo = makeLatheProfile([
        [0, -0.055 * S], [0.058 * S, -0.055 * S], [0.068 * S, 0],
        [0.050 * S, 0.055 * S], [0, 0.055 * S]
    ], 14);
    feedBodyGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('scanner_feedhorn_body', feedBodyGeo, matFrame)));

    const feedCoreGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.036 * S, 0.042 * S], [0, 0.052 * S]
    ], 12);
    feedCoreGeo.rotateX(Math.PI * 0.5);
    const feedCore = makeMesh('scanner_emitter_core', feedCoreGeo, matGlow, false);
    feedCore.position.set(0, 0, 0.035 * S);
    corePivot.add(feedCore);

    for (let st = 0; st < 3; st++) {
        const a = st * (Math.PI * 2 / 3) + Math.PI / 6;
        const pDish = [Math.cos(a) * L.rDish * 0.78, 0.02 * S + Math.sin(a) * L.rDish * 0.78, 0.08 * S + L.dishDepth * 0.65];
        const pFeed = [Math.cos(a) * 0.042 * S, 0.02 * S + Math.sin(a) * 0.042 * S, feedZ - 0.015 * S];
        makeStrutBetween(`scanner_feed_strut_${st + 1}`, pDish, pFeed, [0.013 * S, 0.011 * S], matChrome, { embed: 0.018 * S, radialSeg: 8, parent: pitchOffset });
    }

    // Underslung Ground-Scan Optic Pod
    const laserPod = markNamedPart(makeMesh('scanner_optic_pod', makeRoundedBox(0.16 * S, 0.10 * S, 0.18 * S, 0.022 * S, 2, 2.4), matFrame));
    laserPod.position.set(0, -0.11 * S, 0.04 * S);
    pitchOffset.add(laserPod);

    const opticLensGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.030 * S, 0.022 * S], [0, 0.026 * S]], 12);
    opticLensGeo.rotateX(Math.PI * 0.5);
    const opticLens = makeMesh('scanner_optic_lens', opticLensGeo, matGlass, false);
    opticLens.position.set(0, -0.11 * S, 0.125 * S);
    pitchOffset.add(opticLens);

    // Coupled Hydraulic Pitch Piston (`look_at_pair`)
    buildTelescopingPiston(
        'scanner_pitch_piston',
        turretYaw, [0, 0.11 * S, -0.12 * S],
        pitchOffset, [0, -0.05 * S, -0.11 * S],
        [0.024 * S, 0.014 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.018 * S, maxStrokeRatio: 1.65 }
    );

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', pitchOffset, [0, 0.02 * S, feedZ + 0.085 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-(L.colW * 0.5 + 0.08 * S), colY - 0.12 * S, -0.04 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.colW * 0.5 + 0.08 * S, colY - 0.12 * S, -0.04 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([baseChassis, coreColumn], { name: 'col_scanner_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_scanner_head', type: 'capsule', parentNode: turretYaw, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}