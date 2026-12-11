// Asset: fuel_cell_power_array | Pack: green_energy | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'fuel_cell_power_array',
    name: 'Fuel Cell Power Array',
    pack: 'green_energy',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'power_generator'],
    sceneTags: ['fuel_cell', 'power_array', 'green_energy', 'hydrogen', 'generator', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clean_hydrogen', options: ['clean_hydrogen', 'industrial_amber', 'cobalt_grid'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cellCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hydrogen Tri-Stack Array', values: { colorway: 'clean_hydrogen', accentColor: '', cellCount: 3, bladeCount: 6, hasValveWheel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Dual-Cell Skid', values: { colorway: 'cobalt_grid', accentColor: '', cellCount: 2, bladeCount: 4, hasValveWheel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Quad-Stack Station', values: { colorway: 'industrial_amber', accentColor: '', cellCount: 4, bladeCount: 8, hasValveWheel: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Hydrogen Grid', values: { colorway: 'clean_hydrogen', accentColor: '#00E5FF', cellCount: 3, bladeCount: 8, hasValveWheel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Streamlined Quad Telemetry', values: { colorway: 'cobalt_grid', accentColor: '#3FB950', cellCount: 4, bladeCount: 6, hasValveWheel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['hydrogen_storage_tank', 'solar_inverter_station', 'modular_battery_rack', 'wind_turbine_nacelle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clean_hydrogen', 'industrial_amber', 'cobalt_grid'], 'clean_hydrogen');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cellCount = clampInt(options.cellCount, 2, 4, 3);
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cellCount, bladeCount, hasValveWheel, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clean_hydrogen: { cabinet: '#DCE4EC', frame: '#3A414A', brass: '#D4A24C', base: '#252932', glow: '#00E5FF', stripe: '#3B8C5A' },
        industrial_amber: { cabinet: '#C9B896', frame: '#363C45', brass: '#D4A24C', base: '#242830', glow: '#FF9E2C', stripe: '#D97706' },
        cobalt_grid: { cabinet: '#3B5E8C', frame: '#2E343D', brass: '#B8C4D0', base: '#1E2229', glow: '#3FB950', stripe: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.clean_hydrogen;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseW = 1.92 * S;
    const baseH = 0.18 * S;
    const baseD = 1.12 * S;
    const cabW = 0.76 * S;
    const cabH = 0.96 * S;
    const cabD = 0.78 * S;
    const cabX = -0.46 * S;
    const cabZ = -0.06 * S;
    const cabBotY = baseH - 0.015 * S;
    const cabTopY = cabBotY + cabH;
    const deckW = 0.92 * S;
    const deckH = 0.14 * S;
    const deckD = 0.76 * S;
    const deckX = 0.42 * S;
    const deckZ = -0.04 * S;
    const deckTopY = baseH - 0.015 * S + deckH;
    const cellH = 0.64 * S;
    const cellBotY = deckTopY - 0.014 * S;
    const cellTopY = cellBotY + cellH;
    const cellMidY = (cellBotY + cellTopY) * 0.5;
    const rCell = 0.082 * S;
    const rShroudIn = 0.255 * S;
    const rShroudOut = 0.30 * S;
    const shroudH = 0.16 * S;
    const portY = 0.56 * S;

    const L = strictLayout({
        S, cellCount, bladeCount, hasValveWheel,
        baseW, baseH, baseD,
        cabW, cabH, cabD, cabX, cabZ, cabBotY, cabTopY,
        deckW, deckH, deckD, deckX, deckZ, deckTopY,
        cellH, cellBotY, cellTopY, cellMidY, rCell,
        rShroudIn, rShroudOut, shroudH, portY,
        rGauge: 0.086 * S,
        rValve: 0.135 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matBase = makeMat('mat_fc_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber' });
    const matCabinet = makeMat('mat_fc_cabinet', 'primary_surface', { color: pal.cabinet, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.32, microKind: 'panel_lines' });
    const matFrame = makeMat('mat_fc_frame', 'secondary_trim', { color: pal.frame, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.78, microKind: 'metal' });
    const matStripe = makeMat('mat_fc_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.48, metalness: 0.12 });
    const matBrass = makeMat('mat_fc_brass', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90 });
    const matRotor = makeMat('mat_fc_rotor', 'metal_hardware', { color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y' });
    const matValve = makeMat('mat_fc_valve', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z' });
    const matGlass = makeMat('mat_fc_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_fc_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_fc_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B131B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('H2 CELL ARRAY', 34, 62, w - 68);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('OUT: 480kW  98.4%', 34, 106, w - 68);
        for (let i = 0; i < 4; i++) {
            const bx = 36 + i * 112;
            ctx2d.fillStyle = '#1C2936';
            ctx2d.fillRect(bx, 130, 88, 92);
            const barH = 52 + ((i * 17) % 30);
            ctx2d.fillStyle = i < cellCount ? glowHex : '#3A4A5A';
            ctx2d.fillRect(bx + 10, 214 - barH, 68, barH);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_fc_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 0.85, Math.PI * 1.65);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_fc_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0);
            ctx2d.lineTo(i * 48 + 24, 0);
            ctx2d.lineTo(i * 48 - 10, 44);
            ctx2d.lineTo(i * 48 - 34, 44);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('H2 HIGH VOLTAGE', w * 0.5, 108, w - 32);
    }, { width: 512, height: 140, roughness: 0.55 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clean_hydrogen;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fc_cabinet) matByName.mat_fc_cabinet.color.set(p.cabinet);
        if (matByName.mat_fc_frame) matByName.mat_fc_frame.color.set(p.frame);
        if (matByName.mat_fc_stripe) matByName.mat_fc_stripe.color.set(p.stripe);
        if (matByName.mat_fc_brass) matByName.mat_fc_brass.color.set(p.brass);
        if (matByName.mat_fc_valve) matByName.mat_fc_valve.color.set(p.brass);
        if (matByName.mat_fc_core) {
            matByName.mat_fc_core.color.set(g);
            setDayEmissive(matByName.mat_fc_core, g, 0.35);
            setNightEmissive(matByName.mat_fc_core, g, 1.55);
        }
        if (matByName.mat_fc_telemetry_screen) {
            setDayEmissive(matByName.mat_fc_telemetry_screen, g, 0.32);
            setNightEmissive(matByName.mat_fc_telemetry_screen, g, 1.35);
        }
        if (matByName.mat_fc_pressure_gauge) {
            setDayEmissive(matByName.mat_fc_pressure_gauge, g, 0.22);
            setNightEmissive(matByName.mat_fc_pressure_gauge, g, 1.15);
        }
    });

    // 1. Base Plinth, Skid Rails, Vibration Pads & Anchor Bolts
    const basePlinth = markNamedPart(makeMesh('fc_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, smooth)), matBase));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const skidGeo = makeRoundedBox(L.baseW - 0.14 * S, 0.055 * S, 0.09 * S, 0.012 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`fc_skid_rail_${sz > 0 ? 'f' : 'b'}`, skidGeo, matFrame);
        rail.position.set(0, L.baseH + 0.012 * S, sz * (L.baseD * 0.5 - 0.08 * S));
        animGroup.add(rail);
    }
    skidGeo.dispose();

    const boltGeo = makeRoundedBox(0.055 * S, 0.038 * S, 0.055 * S, 0.010 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`fc_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.44), L.baseH + 0.014 * S, sz * (L.baseD * 0.39));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Left Inverter & Control Cabinet + Front Telemetry Bay + Rear Heat Exchanger
    const cabinet = markNamedPart(makeMesh('fc_inverter_cabinet', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.042 * S, 2, smooth)), matCabinet));
    cabinet.position.set(L.cabX, L.cabBotY + L.cabH * 0.5, L.cabZ);
    animGroup.add(cabinet);

    const cabBand = makeMesh('fc_cabinet_accent_band', makeRoundedBox(L.cabW + 0.022 * S, 0.065 * S, L.cabD + 0.022 * S, 0.014 * S, 1, 2.5), matStripe);
    cabBand.position.set(L.cabX, L.cabTopY - 0.095 * S, L.cabZ);
    animGroup.add(cabBand);

    const bayW = 0.54 * S;
    const bayH = 0.30 * S;
    const bayD = 0.048 * S;
    const bayRecess = 0.028 * S;
    const screenBay = markNamedPart(makeMesh('fc_telemetry_bay', makeRecessedPanel(bayW, bayH, bayD, 0.032 * S, bayRecess, 0.008 * S, { face: '+z' }), matFrame));
    screenBay.position.set(L.cabX, L.cabBotY + 0.67 * S, L.cabZ + L.cabD * 0.5 + bayD * 0.5 - 0.008 * S);
    animGroup.add(screenBay);

    mountSurfaceDecal('fc_telemetry_screen', screenBay, matScreen, [bayW - 0.08 * S, bayH - 0.08 * S], {
        face: '+z', insideRecess: true, recessDepth: bayRecess, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearBay = makeMesh('fc_rear_radiator_bay', makeRecessedPanel(0.56 * S, 0.56 * S, 0.046 * S, 0.036 * S, 0.026 * S, 0.008 * S, { face: '-z' }), matFrame);
    rearBay.position.set(L.cabX, L.cabBotY + 0.48 * S, L.cabZ - L.cabD * 0.5 - 0.016 * S);
    animGroup.add(rearBay);

    const finGeo = makeRoundedBox(0.46 * S, 0.024 * S, 0.042 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`fc_rear_cooling_fin_${f + 1}`, finGeo, matBrass);
        fin.position.set(L.cabX, L.cabBotY + 0.28 * S + f * 0.095 * S, L.cabZ - L.cabD * 0.5 - 0.026 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Asymmetric Side High-Voltage Junction Box on -X Face
    const hvBox = makeMesh('fc_hv_junction_box', makeRoundedBox(0.11 * S, 0.26 * S, 0.24 * S, 0.018 * S, 1, 2.5), matFrame);
    hvBox.position.set(L.cabX - L.cabW * 0.5 - 0.042 * S, L.cabBotY + 0.72 * S, L.cabZ - 0.14 * S);
    animGroup.add(hvBox);

    // 3. Top Cooling Turbine Shroud + Spinning Rotor Pivot (aoAxis: 'radial_y') + Beacon Mast
    const shroudPairs = [
        [L.rShroudIn, 0], [L.rShroudOut, 0], [L.rShroudOut, L.shroudH],
        [L.rShroudIn + 0.012 * S, L.shroudH], [L.rShroudIn, L.shroudH - 0.015 * S], [L.rShroudIn, 0]
    ];
    const shroud = markNamedPart(makeMesh('fc_turbine_shroud', makeLatheProfile(shroudPairs, lodSeg(22, 14)), matFrame));
    shroud.position.set(L.cabX, L.cabTopY - 0.015 * S, L.cabZ);
    animGroup.add(shroud);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.cabX, L.cabTopY + 0.065 * S, L.cabZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hubGeo = makeLatheProfile([[0, -0.045 * S], [0.075 * S, -0.045 * S], [0.075 * S, 0.032 * S], [0.048 * S, 0.052 * S], [0, 0.052 * S]], lodSeg(16, 10));
    rotorPivot.add(markNamedPart(makeMesh('fc_rotor_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.185 * S, 0.016 * S, 0.072 * S, 0.005 * S, 1, 2.5);
    for (let b = 0; b < bladeCount; b++) {
        const ang = (b / bladeCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.name = `fc_rotor_blade_arm_${b + 1}`;
        bladeHolder.rotation.y = ang;
        const blade = makeMesh(`fc_rotor_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(0.135 * S, 0, 0);
        blade.rotation.x = 0.32;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    const grillBarGeo = makeRoundedBox(L.rShroudIn * 2.04, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    for (let g = 0; g < 2; g++) {
        const bar = makeMesh(`fc_shroud_guard_${g + 1}`, grillBarGeo, matBrass);
        bar.position.set(L.cabX, L.cabTopY + L.shroudH - 0.024 * S + g * 0.016 * S, L.cabZ);
        bar.rotation.y = g * Math.PI * 0.5;
        animGroup.add(bar);
    }
    grillBarGeo.dispose();

    const beaconX = L.cabX - 0.27 * S;
    const beaconZ = L.cabZ - 0.27 * S;
    const beaconPed = makeMesh('fc_beacon_pedestal', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.045 * S], [0.048 * S, 0.08 * S], [0, 0.08 * S]], 12), matFrame);
    beaconPed.position.set(beaconX, L.cabTopY - 0.012 * S, beaconZ);
    const beaconDome = makeMesh('fc_status_beacon', new THREE.SphereGeometry(0.056 * S, 12, 10), matCore, false);
    beaconDome.position.set(beaconX, L.cabTopY + 0.092 * S, beaconZ);
    animGroup.add(beaconPed, beaconDome);

    // 4. Right Fuel Cell Stack Deck, Energy Core Pivot & Modular Fuel Cell Bank
    const cellDeck = markNamedPart(makeMesh('fc_cell_manifold_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.028 * S, 2, smooth)), matFrame));
    cellDeck.position.set(L.deckX, L.baseH - 0.015 * S + L.deckH * 0.5, L.deckZ);
    animGroup.add(cellDeck);

    mountSurfaceDecal('fc_rear_hazard_plate', cellDeck, matStencil, [0.56 * S, 0.10 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.deckX, L.cellMidY, L.deckZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const capBotGeo = makeLatheProfile([[0, 0], [L.rCell * 1.18, 0], [L.rCell * 1.18, 0.048 * S], [L.rCell * 1.02, 0.068 * S], [0, 0.068 * S]], lodSeg(16, 10));
    const capTopGeo = makeLatheProfile([[0, 0], [L.rCell * 1.02, 0], [L.rCell * 1.18, 0.022 * S], [L.rCell * 1.18, 0.065 * S], [L.rCell * 0.72, 0.095 * S], [0, 0.095 * S]], lodSeg(16, 10));
    const glassGeo = new THREE.CylinderGeometry(L.rCell, L.rCell, L.cellH - 0.11 * S, lodSeg(18, 12), 1, false);
    const coreRodGeo = makeLatheProfile([[0, -L.cellH * 0.36], [L.rCell * 0.44, -L.cellH * 0.36], [L.rCell * 0.50, 0], [L.rCell * 0.44, L.cellH * 0.36], [0, L.cellH * 0.36]], lodSeg(14, 10));
    const clampGeo = new THREE.TorusGeometry(L.rCell * 1.05, 0.014 * S, 8, lodSeg(18, 12));
    clampGeo.rotateX(Math.PI * 0.5);

    const spanW = cellCount === 2 ? 0.44 * S : (cellCount === 3 ? 0.58 * S : 0.68 * S);
    for (let i = 0; i < cellCount; i++) {
        const frac = cellCount === 1 ? 0.5 : i / (cellCount - 1);
        const cx = L.deckX - spanW * 0.5 + frac * spanW;
        const cBot = makeMesh(`fc_cell_cap_bot_${i + 1}`, capBotGeo, matBrass);
        cBot.position.set(cx, L.cellBotY, L.deckZ);
        const cTop = makeMesh(`fc_cell_cap_top_${i + 1}`, capTopGeo, matBrass);
        cTop.position.set(cx, L.cellTopY - 0.072 * S, L.deckZ);
        const cGlass = markNamedPart(makeMesh(`fc_cell_glass_${i + 1}`, glassGeo, matGlass, false));
        cGlass.position.set(cx, L.cellMidY, L.deckZ);
        animGroup.add(cBot, cTop, cGlass);

        for (const cyOff of [-0.13 * S, 0.13 * S]) {
            const band = makeMesh(`fc_cell_clamp_${i + 1}_${cyOff > 0 ? 'u' : 'l'}`, clampGeo, matFrame);
            band.position.set(cx, L.cellMidY + cyOff, L.deckZ);
            animGroup.add(band);
        }

        const cCore = makeMesh(`fc_cell_core_${i + 1}`, coreRodGeo, matCore, false);
        cCore.position.set(cx - L.deckX, 0, 0);
        corePivot.add(cCore);
    }
    capBotGeo.dispose();
    capTopGeo.dispose();
    glassGeo.dispose();
    coreRodGeo.dispose();
    clampGeo.dispose();

    // Top Collector Header Beam & Manifold Conduits Bridging Cells to Cabinet
    const headerW = spanW + 0.34 * S;
    const headerX = (L.cabX + L.cabW * 0.5 - 0.05 * S + (L.deckX + spanW * 0.5 + 0.08 * S)) * 0.5;
    const topHeader = markNamedPart(makeMesh('fc_top_collector_header', makeRoundedBox(headerW + 0.16 * S, 0.09 * S, 0.18 * S, 0.022 * S, 2, smooth), matCabinet));
    topHeader.position.set(headerX, L.cellTopY + 0.045 * S, L.deckZ);
    animGroup.add(topHeader);

    const pipeLowerGeo = makeTaperedTube([
        [L.cabX + L.cabW * 0.5 - 0.04 * S, L.deckTopY - 0.04 * S, L.deckZ + 0.12 * S],
        [L.deckX - L.deckW * 0.5 + 0.05 * S, L.deckTopY - 0.04 * S, L.deckZ + 0.12 * S]
    ], 0.036 * S, 8, 10);
    const pipeLower = makeMesh('fc_manifold_bridge_fwd', pipeLowerGeo, matBrass);
    const pipeRearReturnGeo = makeTaperedTube([
        [L.deckX + 0.24 * S, L.deckTopY - 0.02 * S, L.deckZ - 0.28 * S],
        [L.deckX + 0.24 * S, L.cellTopY - 0.10 * S, L.deckZ - 0.32 * S],
        [L.cabX + L.cabW * 0.5 + 0.04 * S, L.cellTopY - 0.10 * S, L.deckZ - 0.32 * S],
        [L.cabX + L.cabW * 0.5 - 0.05 * S, L.cellTopY - 0.10 * S, L.deckZ - 0.18 * S]
    ], 0.032 * S, 16, 10);
    const pipeRearReturn = makeMesh('fc_coolant_return_pipe', pipeRearReturnGeo, matBrass);
    animGroup.add(pipeLower, pipeRearReturn);

    // 5. Optional Front Pressure Regulator Valve Wheel (gear_pivot, aoAxis: 'radial_z') + Circular Pressure Gauge
    const cabFrontZ = L.cabZ + L.cabD * 0.5;
    if (hasValveWheel) {
        const valveX = L.cabX - 0.16 * S;
        const valveY = L.cabBotY + 0.30 * S;
        const stemGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.035 * S], [0.030 * S, 0.045 * S], [0.030 * S, 0.125 * S], [0, 0.125 * S]], 12);
        stemGeo.rotateX(Math.PI * 0.5);
        const valveStem = makeMesh('fc_valve_stem', stemGeo, matFrame);
        valveStem.position.set(valveX, valveY, cabFrontZ - 0.015 * S);
        animGroup.add(valveStem);
        stemGeo.dispose();

        const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [valveX, valveY, cabFrontZ + 0.11 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] }
        }));
        const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.020 * S, 8, lodSeg(18, 12));
        gearPivot.add(markNamedPart(makeMesh('fc_valve_wheel_rim', vRimGeo, matValve)));
        vRimGeo.dispose();
        const vSpokeGeo = makeRoundedBox(L.rValve * 1.92, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('fc_valve_spoke_1', vSpokeGeo, matFrame);
        const sp2 = makeMesh('fc_valve_spoke_2', vSpokeGeo, matFrame);
        sp2.rotation.z = Math.PI * 0.5;
        gearPivot.add(sp1, sp2);
        vSpokeGeo.dispose();
        const vCapGeo = makeLatheProfile([[0, -0.022 * S], [0.038 * S, -0.022 * S], [0.038 * S, 0.022 * S], [0, 0.022 * S]], 10);
        vCapGeo.rotateX(Math.PI * 0.5);
        gearPivot.add(makeMesh('fc_valve_hub_cap', vCapGeo, matValve));
        vCapGeo.dispose();

        const gaugeX = L.cabX + 0.17 * S;
        const gaugeBezelGeo = makeLatheProfile([[0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.036 * S], [L.rGauge, 0.044 * S], [0, 0.044 * S]], 16);
        gaugeBezelGeo.rotateX(Math.PI * 0.5);
        const gaugeBezel = makeMesh('fc_pressure_gauge_bezel', gaugeBezelGeo, matBrass);
        gaugeBezel.position.set(gaugeX, valveY, cabFrontZ - 0.012 * S);
        animGroup.add(gaugeBezel);
        gaugeBezelGeo.dispose();

        const dialSize = L.rGauge * 2 * 0.90;
        mountSurfaceDecal('fc_pressure_gauge_dial', gaugeBezel, matGauge, [dialSize, dialSize], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 6. Standard OD=0.25m Flanged Pipe Ports (port_a -X, port_b +X)
    const flangePairs = [
        [0.088 * S, 0], [0.155 * S, 0], [0.155 * S, 0.038 * S],
        [0.125 * S, 0.038 * S], [0.125 * S, 0.16 * S], [0.088 * S, 0.16 * S], [0.088 * S, 0]
    ];
    const flangeGeo = makeLatheProfile(flangePairs, lodSeg(16, 12));
    const portLeft = markNamedPart(makeMesh('fc_pipe_port_a', flangeGeo, matFrame));
    portLeft.rotation.z = Math.PI * 0.5;
    portLeft.position.set(L.cabX - L.cabW * 0.5 + 0.02 * S, L.portY, L.cabZ + 0.12 * S);
    const portRight = markNamedPart(makeMesh('fc_pipe_port_b', flangeGeo, matFrame));
    portRight.rotation.z = -Math.PI * 0.5;
    portRight.position.set(L.deckX + L.deckW * 0.5 - 0.02 * S, L.deckTopY - 0.05 * S, L.deckZ);
    animGroup.add(portLeft, portRight);
    flangeGeo.dispose();

    // 7. Standard Hardware Interface Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.cabX - L.cabW * 0.5 - 0.14 * S, L.portY, L.cabZ + 0.12 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.deckX + L.deckW * 0.5 + 0.14 * S, L.deckTopY - 0.05 * S, L.deckZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(basePlinth, { name: 'col_fc_base_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([cabinet, shroud, screenBay], { name: 'col_fc_inverter_cabinet', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([cellDeck, topHeader], { name: 'col_fc_cell_array', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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