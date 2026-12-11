// Asset: passenger_boarding_bridge | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Articulated airport jetway with rotunda turntable, telescoping tunnel, hydraulic bogie & aircraft docking cab
// Hardware Contract: 16C_precision_machinery | rotary_mechanism | bottom-center | bottom-only

export const meta = {
    id: 'passenger_boarding_bridge',
    name: 'Passenger Boarding Bridge',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'boarding_bridge'],
    sceneTags: ['airport', 'jetway', 'aerobridge', 'boarding_bridge', 'aviation', 'terminal', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'airline_glass', options: ['airline_glass', 'industrial_steel', 'klia_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extensionRatio: { type: 'number', group: 'proportion', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        glassSideWalls: { type: 'boolean', group: 'structure', default: true },
        hasPcaAndStairs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Airline Glass Jetway', values: { colorway: 'airline_glass', accentColor: '', extensionRatio: 0.35, glassSideWalls: true, hasPcaAndStairs: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Retracted Steel Bridge', values: { colorway: 'industrial_steel', accentColor: '', extensionRatio: 0.0, glassSideWalls: false, hasPcaAndStairs: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Extended Gold Concourse', values: { colorway: 'klia_gold', accentColor: '', extensionRatio: 0.95, glassSideWalls: true, hasPcaAndStairs: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Docking Active', values: { colorway: 'airline_glass', accentColor: '#00E5FF', extensionRatio: 0.55, glassSideWalls: true, hasPcaAndStairs: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armored Cargo Bridge', values: { colorway: 'industrial_steel', accentColor: '#FF9E2C', extensionRatio: 0.70, glassSideWalls: false, hasPcaAndStairs: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['airport_pushback_tractor', 'airport_baggage_loader', 'airport_control_tower', 'airport_gpu_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        buildVehicleWheel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['airline_glass', 'industrial_steel', 'klia_gold'], 'airline_glass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extensionRatio = clamp(options.extensionRatio, 0.0, 1.0, 0.35);
    const glassSideWalls = options.glassSideWalls !== undefined ? Boolean(options.glassSideWalls) : true;
    const hasPcaAndStairs = options.hasPcaAndStairs !== undefined ? Boolean(options.hasPcaAndStairs) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extensionRatio, glassSideWalls, hasPcaAndStairs, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        airline_glass: { clad: '#E6ECF2', steel: '#3A4350', hazard: '#E8B028', glass: '#7CC4E8', concrete: '#5E656E', rubber: '#262A30', glow: '#FF9E2C', gateText: 'GATE A12' },
        industrial_steel: { clad: '#B8C4D0', steel: '#2F3640', hazard: '#E06A2B', glass: '#638BA6', concrete: '#525860', rubber: '#22262B', glow: '#FF9E2C', gateText: 'GATE C04' },
        klia_gold: { clad: '#EAE3D5', steel: '#3B3A3E', hazard: '#D4A24C', glass: '#74BFA8', concrete: '#64625D', rubber: '#272629', glow: '#FFB340', gateText: 'GATE G08' }
    };
    const pal = PALETTES[colorway] || PALETTES.airline_glass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rotundaZ: -4.20 * S,
        baseH: 0.24 * S,
        rBase: 1.28 * S,
        rCol: 0.52 * S,
        deckY: 3.15 * S,
        rRotunda: 1.50 * S,
        rotundaH: 2.68 * S,
        tunnelALen: 4.55 * S,
        tunnelAW: 2.12 * S,
        tunnelAH: 2.52 * S,
        tunnelAStartZ: 0.90 * S,
        tunnelBLen: 4.60 * S,
        tunnelBW: 2.42 * S,
        tunnelBH: 2.76 * S,
        tunnelBStartZ: 3.10 * S,
        maxStroke: 2.40 * S,
        slideZ: extensionRatio * 2.40 * S,
        rWheel: 0.46 * S,
        tireW: 0.34 * S,
        bogieTrackHalf: 0.88 * S,
        bogieColHalfX: 1.10 * S,
        rJack: 0.14 * S,
        cabLen: 1.55 * S,
        cabW: 2.38 * S,
        cabH: 2.68 * S,
        bellowsLen: 0.88 * S,
        rFan: 0.42 * S,
        rHose: 0.26 * S
    });

    const matClad = makeMat('mat_pbb_clad', 'primary_surface', { color: pal.clad, roughness: 0.36, metalness: 0.18, hdrMetalness: 0.34, microKind: 'panel_lines' });
    const matSteel = makeMat('mat_pbb_steel', 'secondary_trim', { color: pal.steel, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal' });
    const matChrome = makeMat('mat_pbb_chrome', 'metal_hardware', { color: '#DCE4EC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matHazard = makeMat('mat_pbb_hazard', 'cloth_accent', { color: pal.hazard, roughness: 0.44, metalness: 0.12 });
    const matConcrete = makeMat('mat_pbb_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matRubber = makeMat('mat_pbb_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.84, metalness: 0.03, microKind: 'rubber' });
    const matTire = makeMat('mat_pbb_tire', 'secondary_trim', { color: '#1F2328', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_pbb_rim', 'metal_hardware', { color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_pbb_rotor', 'metal_hardware', { color: '#9BA6B2', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y' });
    const matFloor = makeMat('mat_pbb_floor', 'secondary_trim', { color: '#30363F', roughness: 0.78, metalness: 0.06, microKind: 'rubber' });
    const matGlass = makeMat('mat_pbb_glass', 'glass_clear', { color: pal.glass, roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.46, depthWrite: false });
    const matGlow = makeMat('mat_pbb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCabinLed = makeMat('mat_pbb_cabin_led', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.14, metalness: 0.04,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.20,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.45
    });

    const matSignDecal = makeCanvasDecal('mat_pbb_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B222C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(0, 0, 26, h);
        ctx2d.fillRect(w - 26, 0, 26, h);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`${pal.gateText} · SKYBRIDGE`, w * 0.5, h * 0.52, w - 76);
    }, { width: 512, height: 128, roughness: 0.38, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08, nightEmissive: glowHex, nightEmissiveIntensity: 0.72 });

    const matHazardDecal = makeCanvasDecal('mat_pbb_hazard_stripe', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C2026';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 22, 0);
            ctx2d.lineTo(i + 22 - h * 0.65, h);
            ctx2d.lineTo(i - h * 0.65, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 256, height: 64, roughness: 0.48 });

    const matConsoleDecal = makeCanvasDecal('mat_pbb_console', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#00E5FF';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(28, 32, w - 56, 36);
        ctx2d.fillStyle = '#0E1722';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DOCK ALIGN OK', w * 0.5, 50, w - 72);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('B737 / A320', w * 0.5, 132, w - 48);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(36, 178, (w - 72) * 0.72, 24);
    }, { width: 256, height: 256, transparent: false, roughness: 0.18, dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.airline_glass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pbb_clad) matByName.mat_pbb_clad.color.set(p.clad);
        if (matByName.mat_pbb_steel) matByName.mat_pbb_steel.color.set(p.steel);
        if (matByName.mat_pbb_hazard) matByName.mat_pbb_hazard.color.set(p.hazard);
        if (matByName.mat_pbb_glass) matByName.mat_pbb_glass.color.set(p.glass);
        if (matByName.mat_pbb_concrete) matByName.mat_pbb_concrete.color.set(p.concrete);
        if (matByName.mat_pbb_glow) {
            matByName.mat_pbb_glow.color.set(g);
            setDayEmissive(matByName.mat_pbb_glow, g, 0.30);
            setNightEmissive(matByName.mat_pbb_glow, g, 1.55);
        }
        if (matByName.mat_pbb_cabin_led) {
            setDayEmissive(matByName.mat_pbb_cabin_led, '#FFF6E5', 0.20);
            setNightEmissive(matByName.mat_pbb_cabin_led, '#FFF6E5', 1.45);
        }
    });

    // 1. Fixed Rotunda Foundation & Support Column (on animGroup)
    const rotundaBaseGroup = makeGroup('rotunda_foundation_group');
    animGroup.add(rotundaBaseGroup);

    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase, L.baseH * 0.65],
        [L.rBase * 0.90, L.baseH], [0, L.baseH]
    ], 18);
    const plinthMesh = markNamedPart(makeMesh('pbb_rotunda_plinth', plinthGeo, matConcrete));
    plinthMesh.position.set(0, 0, L.rotundaZ);
    rotundaBaseGroup.add(plinthMesh);
    plinthGeo.dispose();

    const colGeo = makeLatheProfile([
        [0, L.baseH - 0.04 * S], [L.rCol * 1.24, L.baseH - 0.04 * S], [L.rCol * 1.24, L.baseH + 0.14 * S],
        [L.rCol, L.baseH + 0.26 * S], [L.rCol, L.deckY - 0.28 * S],
        [L.rCol * 1.38, L.deckY - 0.04 * S], [L.rCol * 1.38, L.deckY + 0.08 * S], [0, L.deckY + 0.08 * S]
    ], 16);
    const rotundaCol = markNamedPart(makeMesh('pbb_rotunda_column', colGeo, matSteel));
    rotundaCol.position.set(0, 0, L.rotundaZ);
    rotundaBaseGroup.add(rotundaCol);
    colGeo.dispose();

    const gussetPts = [[0, 0], [0.42 * S, 0], [0.06 * S, 0.72 * S], [0, 0.72 * S]];
    const gussetGeo = makeBeveledExtrude(gussetPts, 0.09 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 });
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const gMesh = makeMesh(`pbb_col_gusset_${i + 1}`, gussetGeo, matSteel);
        gMesh.position.set(Math.cos(ang) * (L.rCol * 0.92), L.baseH + 0.04 * S, L.rotundaZ + Math.sin(ang) * (L.rCol * 0.92));
        gMesh.rotation.y = -ang;
        rotundaBaseGroup.add(gMesh);
    }
    gussetGeo.dispose();

    const powerBox = makeMesh('pbb_power_cabinet', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.92 * S, 0.34 * S, 0.025 * S, 2, 2.5)), matClad);
    powerBox.position.set(-L.rCol - 0.14 * S, L.baseH + 0.54 * S, L.rotundaZ - 0.06 * S);
    rotundaBaseGroup.add(powerBox);

    const terminalVestibule = markNamedPart(makeMesh('pbb_terminal_vestibule', bakeConvexEdgeHighlight(makeRoundedBox(2.26 * S, 2.60 * S, 0.86 * S, 0.04 * S, 2, 2.5)), matSteel));
    terminalVestibule.position.set(0, L.deckY + L.tunnelAH * 0.5, L.rotundaZ - L.rRotunda - 0.18 * S);
    rotundaBaseGroup.add(terminalVestibule);

    const terminalSeal = makeMesh('pbb_terminal_seal', makeRoundedBox(2.38 * S, 2.72 * S, 0.18 * S, 0.03 * S, 2, 2.4), matRubber);
    terminalSeal.position.set(0, L.deckY + L.tunnelAH * 0.5, L.rotundaZ - L.rRotunda - 0.58 * S);
    rotundaBaseGroup.add(terminalSeal);

    // 2. Rotunda Swivel Turntable (turret_yaw_pivot)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.deckY, L.rotundaZ], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));

    const rotundaDrumGeo = makeLatheProfile([
        [0, -0.10 * S], [L.rRotunda * 0.94, -0.10 * S], [L.rRotunda, 0.04 * S],
        [L.rRotunda, L.rotundaH - 0.08 * S], [L.rRotunda * 0.95, L.rotundaH + 0.06 * S], [0, L.rotundaH + 0.06 * S]
    ], 24);
    const rotundaDrum = markNamedPart(makeMesh('pbb_rotunda_drum', rotundaDrumGeo, matClad));
    turretYawPivot.add(rotundaDrum);
    rotundaDrumGeo.dispose();

    const rotundaBeltGeo = makeLatheProfile([
        [L.rRotunda - 0.02 * S, 0.02 * S], [L.rRotunda + 0.05 * S, 0.06 * S],
        [L.rRotunda + 0.05 * S, 0.24 * S], [L.rRotunda - 0.02 * S, 0.28 * S]
    ], 24);
    turretYawPivot.add(makeMesh('pbb_rotunda_lower_band', rotundaBeltGeo, matSteel));
    const rotundaUpperBand = makeMesh('pbb_rotunda_upper_band', rotundaBeltGeo, matSteel);
    rotundaUpperBand.position.y = L.rotundaH - 0.30 * S;
    turretYawPivot.add(rotundaUpperBand);
    rotundaBeltGeo.dispose();

    // Roof HVAC Turbine Housing + Spinning Rotor (rotor_pivot with radial_y AO)
    const hvacBase = makeMesh('pbb_hvac_shroud', makeLatheProfile([
        [0, 0], [L.rFan + 0.14 * S, 0], [L.rFan + 0.14 * S, 0.28 * S],
        [L.rFan + 0.04 * S, 0.30 * S], [L.rFan + 0.04 * S, 0.12 * S], [0, 0.12 * S]
    ], 16), matSteel);
    hvacBase.position.set(0, L.rotundaH + 0.04 * S, 0);
    turretYawPivot.add(hvacBase);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0, L.rotundaH + 0.22 * S, 0], {
        role: 'hvac_rotor', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fanHubGeo = makeLatheProfile([[0, -0.05 * S], [0.11 * S, -0.05 * S], [0.11 * S, 0.06 * S], [0, 0.06 * S]], 10);
    rotorPivot.add(makeMesh('pbb_hvac_hub', fanHubGeo, matSteel));
    fanHubGeo.dispose();
    const bladeGeo = makeRoundedBox(0.09 * S, 0.022 * S, L.rFan * 0.88, 0.008 * S, 1, 2.4);
    for (let b = 0; b < 6; b++) {
        const ang = (b * Math.PI * 2) / 6;
        const blade = makeMesh(`pbb_hvac_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(Math.sin(ang) * (L.rFan * 0.48), 0, Math.cos(ang) * (L.rFan * 0.48));
        blade.rotation.set(0, ang, 0.28);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // 3. Inner Tunnel A (mounted on turretYawPivot)
    const tunnelAGroup = makeGroup('tunnel_a_group');
    turretYawPivot.add(tunnelAGroup);
    const tACenterZ = L.tunnelAStartZ + L.tunnelALen * 0.5;

    const tAFloor = markNamedPart(makeMesh('pbb_tunnel_a_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.tunnelAW, 0.24 * S, L.tunnelALen, 0.025 * S, 2, 2.5)), matSteel));
    tAFloor.position.set(0, 0.08 * S, tACenterZ);
    tunnelAGroup.add(tAFloor);

    const tARoof = makeMesh('pbb_tunnel_a_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.tunnelAW + 0.04 * S, 0.20 * S, L.tunnelALen + 0.04 * S, 0.03 * S, 2, 2.5)), matClad);
    tARoof.position.set(0, L.tunnelAH - 0.04 * S, tACenterZ);
    tunnelAGroup.add(tARoof);

    const tAWalkway = makeMesh('pbb_tunnel_a_walkway', makeRoundedBox(L.tunnelAW - 0.24 * S, 0.04 * S, L.tunnelALen - 0.12 * S, 0.01 * S, 1, 2.4), matFloor);
    tAWalkway.position.set(0, 0.21 * S, tACenterZ);
    tunnelAGroup.add(tAWalkway);

    const tACeilingLight = makeMesh('pbb_tunnel_a_led', makeRoundedBox(0.28 * S, 0.04 * S, L.tunnelALen - 0.40 * S, 0.01 * S, 1, 2.2), matCabinLed, false);
    tACeilingLight.position.set(0, L.tunnelAH - 0.15 * S, tACenterZ);
    tunnelAGroup.add(tACeilingLight);

    const sideWallH = L.tunnelAH - 0.34 * S;
    const sideWallY = 0.20 * S + sideWallH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const face = sgn > 0 ? '+x' : '-x';
        const wallX = sgn * (L.tunnelAW * 0.5 - 0.06 * S);
        if (glassSideWalls) {
            const lowerKick = makeMesh(`pbb_ta_kick_${tag}`, makeRoundedBox(0.11 * S, 0.52 * S, L.tunnelALen - 0.06 * S, 0.016 * S, 1, 2.5), matClad);
            lowerKick.position.set(wallX, 0.44 * S, tACenterZ);
            const upperHeader = makeMesh(`pbb_ta_header_${tag}`, makeRoundedBox(0.11 * S, 0.36 * S, L.tunnelALen - 0.06 * S, 0.016 * S, 1, 2.5), matClad);
            upperHeader.position.set(wallX, L.tunnelAH - 0.30 * S, tACenterZ);
            const glassPane = makeMesh(`pbb_ta_glass_${tag}`, makeRoundedBox(0.036 * S, sideWallH - 0.84 * S, L.tunnelALen - 0.18 * S, 0.008 * S, 1, 2.2), matGlass, false);
            glassPane.position.set(wallX, sideWallY + 0.08 * S, tACenterZ);
            const handrail = makeMesh(`pbb_ta_rail_${tag}`, makeRoundedBox(0.04 * S, 0.045 * S, L.tunnelALen - 0.24 * S, 0.012 * S, 1, 2.4), matChrome);
            handrail.position.set(sgn * (L.tunnelAW * 0.5 - 0.16 * S), 1.06 * S, tACenterZ);
            tunnelAGroup.add(lowerKick, upperHeader, glassPane, handrail);
        } else {
            const steelWall = makeMesh(`pbb_ta_wall_${tag}`, makeRecessedPanel(0.12 * S, sideWallH, L.tunnelALen - 0.08 * S, 0.14 * S, 0.035 * S, 0.014 * S, { upAxis: face }), matClad);
            steelWall.position.set(wallX, sideWallY, tACenterZ);
            tunnelAGroup.add(steelWall);
        }
    }

    for (let r = 0; r < 4; r++) {
        const rz = L.tunnelAStartZ + 0.45 * S + r * ((L.tunnelALen - 0.90 * S) / 3);
        for (const sgn of [-1, 1]) {
            const post = makeMesh(`pbb_ta_rib_${r + 1}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, L.tunnelAH + 0.04 * S, 0.14 * S, 0.018 * S, 1, 2.5), matSteel);
            post.position.set(sgn * (L.tunnelAW * 0.5 - 0.03 * S), L.tunnelAH * 0.5, rz);
            tunnelAGroup.add(post);
        }
        const topRib = makeMesh(`pbb_ta_roof_rib_${r + 1}`, makeRoundedBox(L.tunnelAW + 0.10 * S, 0.10 * S, 0.14 * S, 0.016 * S, 1, 2.5), matSteel);
        topRib.position.set(0, L.tunnelAH + 0.07 * S, rz);
        tunnelAGroup.add(topRib);
    }

    // Asymmetric roof cable tray on -X side of Tunnel A
    const cableTray = makeMesh('pbb_ta_cable_tray', makeRoundedBox(0.24 * S, 0.14 * S, L.tunnelALen - 0.30 * S, 0.018 * S, 1, 2.5), matSteel);
    cableTray.position.set(-L.tunnelAW * 0.34, L.tunnelAH + 0.13 * S, tACenterZ);
    tunnelAGroup.add(cableTray);

    // 4. Outer Telescoping Tunnel B (prismatic_slide on tunnel_ext_pivot)
    const tunnelExtPivot = markNamedPart(mountPivotAtLocal('tunnel_ext_pivot', turretYawPivot, [0, 0, L.tunnelBStartZ], {
        role: 'telescoping_tunnel', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.maxStroke] }, defaultOpenRatio: extensionRatio
    }));
    const tunnelExtOffset = makeOffsetGroup(tunnelExtPivot, 'tunnel_ext_offset', { rot: [0, 0, 0], pos: [0, 0, L.slideZ] });

    const tunnelBGroup = makeGroup('tunnel_b_group');
    tunnelExtOffset.add(tunnelBGroup);
    const tBCenterZ = L.tunnelBLen * 0.5;
    const tBFrontZ = L.tunnelBLen;

    const tBFloor = markNamedPart(makeMesh('pbb_tunnel_b_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.tunnelBW, 0.28 * S, L.tunnelBLen, 0.03 * S, 2, 2.5)), matSteel));
    tBFloor.position.set(0, -0.02 * S, tBCenterZ);
    tunnelBGroup.add(tBFloor);

    const tBRoof = makeMesh('pbb_tunnel_b_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.tunnelBW + 0.06 * S, 0.24 * S, L.tunnelBLen + 0.06 * S, 0.035 * S, 2, 2.5)), matClad);
    tBRoof.position.set(0, L.tunnelBH - 0.06 * S, tBCenterZ);
    tunnelBGroup.add(tBRoof);

    const tBWalkway = makeMesh('pbb_tunnel_b_walkway', makeRoundedBox(L.tunnelBW - 0.26 * S, 0.04 * S, L.tunnelBLen - 0.14 * S, 0.01 * S, 1, 2.4), matFloor);
    tBWalkway.position.set(0, 0.13 * S, tBCenterZ);
    tunnelBGroup.add(tBWalkway);

    const tBCeilingLight = makeMesh('pbb_tunnel_b_led', makeRoundedBox(0.32 * S, 0.04 * S, L.tunnelBLen - 0.45 * S, 0.01 * S, 1, 2.2), matCabinLed, false);
    tBCeilingLight.position.set(0, L.tunnelBH - 0.19 * S, tBCenterZ);
    tunnelBGroup.add(tBCeilingLight);

    // Rear rubber weather collar sealing Tunnel B around Tunnel A
    for (const sgn of [-1, 1]) {
        const sealSide = makeMesh(`pbb_tb_collar_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.16 * S, L.tunnelBH - 0.10 * S, 0.20 * S, 0.02 * S, 1, 2.4), matRubber);
        sealSide.position.set(sgn * (L.tunnelBW * 0.5 - 0.09 * S), L.tunnelBH * 0.48, 0.04 * S);
        tunnelBGroup.add(sealSide);
    }
    const sealTop = makeMesh('pbb_tb_collar_top', makeRoundedBox(L.tunnelBW, 0.18 * S, 0.20 * S, 0.02 * S, 1, 2.4), matRubber);
    sealTop.position.set(0, L.tunnelBH - 0.16 * S, 0.04 * S);
    tunnelBGroup.add(sealTop);

    const tBWallH = L.tunnelBH - 0.38 * S;
    const tBWallY = 0.14 * S + tBWallH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const face = sgn > 0 ? '+x' : '-x';
        const wallX = sgn * (L.tunnelBW * 0.5 - 0.06 * S);
        const fasciaMesh = makeMesh(`pbb_tb_fascia_${tag}`, makeRoundedBox(0.12 * S, 0.44 * S, L.tunnelBLen - 0.10 * S, 0.018 * S, 1, 2.5), matClad);
        fasciaMesh.position.set(wallX, L.tunnelBH - 0.34 * S, tBCenterZ);
        tunnelBGroup.add(fasciaMesh);
        mountSurfaceDecal(`pbb_gate_sign_${tag}`, fasciaMesh, matSignDecal, [1.90 * S, 0.36 * S], {
            face, surfaceOffset: 0.008 * S, parent: tunnelBGroup
        });

        if (glassSideWalls) {
            const lowerKick = makeMesh(`pbb_tb_kick_${tag}`, makeRoundedBox(0.12 * S, 0.56 * S, L.tunnelBLen - 0.10 * S, 0.018 * S, 1, 2.5), matClad);
            lowerKick.position.set(wallX, 0.36 * S, tBCenterZ);
            const glassPane = makeMesh(`pbb_tb_glass_${tag}`, makeRoundedBox(0.038 * S, tBWallH - 0.94 * S, L.tunnelBLen - 0.20 * S, 0.008 * S, 1, 2.2), matGlass, false);
            glassPane.position.set(wallX, tBWallY + 0.06 * S, tBCenterZ);
            const handrail = makeMesh(`pbb_tb_rail_${tag}`, makeRoundedBox(0.042 * S, 0.048 * S, L.tunnelBLen - 0.26 * S, 0.012 * S, 1, 2.4), matChrome);
            handrail.position.set(sgn * (L.tunnelBW * 0.5 - 0.17 * S), 1.02 * S, tBCenterZ);
            tunnelBGroup.add(lowerKick, glassPane, handrail);
        } else {
            const steelWall = makeMesh(`pbb_tb_wall_${tag}`, makeRecessedPanel(0.12 * S, tBWallH - 0.44 * S, L.tunnelBLen - 0.12 * S, 0.14 * S, 0.038 * S, 0.014 * S, { upAxis: face }), matClad);
            steelWall.position.set(wallX, 0.14 * S + (tBWallH - 0.44 * S) * 0.5, tBCenterZ);
            tunnelBGroup.add(steelWall);
        }
    }

    for (let r = 0; r < 4; r++) {
        const rz = 0.45 * S + r * ((L.tunnelBLen - 0.90 * S) / 3);
        for (const sgn of [-1, 1]) {
            const post = makeMesh(`pbb_tb_rib_${r + 1}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.15 * S, L.tunnelBH + 0.06 * S, 0.16 * S, 0.02 * S, 1, 2.5), matSteel);
            post.position.set(sgn * (L.tunnelBW * 0.5 - 0.02 * S), L.tunnelBH * 0.48, rz);
            tunnelBGroup.add(post);
        }
        const topRib = makeMesh(`pbb_tb_roof_rib_${r + 1}`, makeRoundedBox(L.tunnelBW + 0.12 * S, 0.11 * S, 0.16 * S, 0.018 * S, 1, 2.5), matSteel);
        topRib.position.set(0, L.tunnelBH + 0.09 * S, rz);
        tunnelBGroup.add(topRib);
    }

    // Roof warning beacon on Tunnel B front
    const roofBeaconBase = makeMesh('pbb_roof_beacon_base', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.09 * S, 0.09 * S], [0, 0.09 * S]], 10), matSteel);
    roofBeaconBase.position.set(0, L.tunnelBH + 0.06 * S, tBFrontZ - 0.45 * S);
    const roofBeaconBulb = makeMesh('pbb_roof_beacon_bulb', new THREE.SphereGeometry(0.085 * S, 10, 8), matGlow, false);
    roofBeaconBulb.position.set(0, L.tunnelBH + 0.18 * S, tBFrontZ - 0.45 * S);
    tunnelBGroup.add(roofBeaconBase, roofBeaconBulb);

    // 5. Elevating Hydraulic Drive Columns & Dual-Wheel Bogie (grounded at y = 0!)
    const bogieGroup = makeGroup('bogie_drive_group');
    tunnelExtOffset.add(bogieGroup);
    const bogieZ = tBFrontZ - 1.15 * S;
    const wheelLocalY = L.rWheel - L.deckY;
    const upperBeamY = -0.22 * S;

    const upperCrossbeam = markNamedPart(makeMesh('pbb_bogie_crossbeam', bakeConvexEdgeHighlight(makeRoundedBox(L.bogieColHalfX * 2 + 0.44 * S, 0.30 * S, 0.52 * S, 0.03 * S, 2, 2.5)), matSteel));
    upperCrossbeam.position.set(0, upperBeamY, bogieZ);
    bogieGroup.add(upperCrossbeam);

    mountSurfaceDecal('pbb_crossbeam_hazard_f', upperCrossbeam, matHazardDecal, [L.bogieColHalfX * 1.85, 0.20 * S], {
        face: '+z', surfaceOffset: 0.007 * S, parent: bogieGroup
    });

    const legTopY = upperBeamY - 0.08 * S;
    const legMidY = (legTopY + wheelLocalY) * 0.5;
    const outerSleeveGeo = makeLatheProfile([[0, 0], [L.rJack * 1.25, 0], [L.rJack * 1.25, 0.14 * S], [L.rJack, 0.16 * S], [L.rJack, legTopY - legMidY], [0, legTopY - legMidY]], 12);
    const innerRodGeo = makeLatheProfile([[0, 0], [L.rJack * 0.68, 0], [L.rJack * 0.68, legMidY - wheelLocalY + 0.16 * S], [0, legMidY - wheelLocalY + 0.16 * S]], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const colX = sgn * L.bogieColHalfX;
        const sleeve = makeMesh(`pbb_jack_sleeve_${tag}`, outerSleeveGeo, matSteel);
        sleeve.position.set(colX, legMidY, bogieZ);
        const rod = makeMesh(`pbb_jack_rod_${tag}`, innerRodGeo, matChrome);
        rod.position.set(colX, wheelLocalY, bogieZ);
        bogieGroup.add(sleeve, rod);

        // Diagonal stabilizer strut from upper crossbeam to lower bogie carriage
        makeStrutBetween(
            `pbb_bogie_brace_${tag}`,
            [sgn * (L.bogieColHalfX * 0.35), upperBeamY - 0.08 * S, bogieZ],
            [colX, wheelLocalY + 0.42 * S, bogieZ],
            0.055 * S, matSteel, { embed: 0.04 * S, parent: bogieGroup }
        );
    }
    outerSleeveGeo.dispose();
    innerRodGeo.dispose();

    const lowerAxleBox = markNamedPart(makeMesh('pbb_bogie_axle_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.bogieColHalfX * 2 + 0.28 * S, 0.36 * S, 0.68 * S, 0.035 * S, 2, 2.5)), matSteel));
    lowerAxleBox.position.set(0, wheelLocalY + 0.12 * S, bogieZ);
    bogieGroup.add(lowerAxleBox);

    const driveMotor = makeMesh('pbb_bogie_motor', makeRoundedBox(0.76 * S, 0.44 * S, 0.56 * S, 0.04 * S, 2, 2.5), matHazard);
    driveMotor.position.set(0, wheelLocalY + 0.42 * S, bogieZ);
    bogieGroup.add(driveMotor);

    const bogieBumper = makeMesh('pbb_bogie_bumper', makeRoundedBox(L.bogieColHalfX * 2 + 0.36 * S, 0.18 * S, 0.86 * S, 0.025 * S, 2, 2.4), matHazard);
    bogieBumper.position.set(0, wheelLocalY + 0.02 * S, bogieZ);
    bogieGroup.add(bogieBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_bogie_${tag}_pivot`, bogieGroup, [sgn * L.bogieTrackHalf, wheelLocalY, bogieZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`pbb_wheel_${tag}`, wheelPivot, {
            scale: S, wheelR: L.rWheel, tireW: L.tireW, side: tag, spokeCount: 6
        }, { tire: matTire, rim: matRim, rotor: matSteel, caliper: matHazard });

        const bogieBeacon = makeMesh(`pbb_bogie_beacon_${tag}`, new THREE.SphereGeometry(0.068 * S, 8, 8), matGlow, false);
        bogieBeacon.position.set(sgn * (L.bogieColHalfX + 0.08 * S), wheelLocalY + 0.34 * S, bogieZ + 0.32 * S);
        bogieGroup.add(bogieBeacon);
    }

    // 6. Optional Under-Bridge PCA Chiller Unit, Coiled Hose Reel & Side Service Stairs
    if (hasPcaAndStairs) {
        const pcaGroup = makeGroup('pca_service_group');
        tunnelExtOffset.add(pcaGroup);

        const pcaBox = markNamedPart(makeMesh('pbb_pca_unit', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.84 * S, 1.56 * S, 0.04 * S, 2, 2.5)), matClad));
        pcaBox.position.set(-0.46 * S, -0.58 * S, tBCenterZ - 0.65 * S);
        pcaGroup.add(pcaBox);

        const pcaGrille = makeMesh('pbb_pca_grille', makeRecessedPanel(0.10 * S, 0.56 * S, 1.10 * S, 0.08 * S, 0.03 * S, 0.012 * S, { upAxis: '-x' }), matSteel);
        pcaGrille.position.set(-1.04 * S, -0.58 * S, tBCenterZ - 0.65 * S);
        pcaGroup.add(pcaGrille);

        const hoseDrumGeo = makeLatheProfile([[0, -0.22 * S], [L.rHose, -0.22 * S], [L.rHose, 0.22 * S], [0, 0.22 * S]], 14);
        hoseDrumGeo.rotateZ(Math.PI * 0.5);
        const hoseDrum = makeMesh('pbb_pca_hose_reel', hoseDrumGeo, matHazard);
        hoseDrum.position.set(-0.46 * S, -0.58 * S, tBCenterZ + 0.28 * S);
        pcaGroup.add(hoseDrum);
        hoseDrumGeo.dispose();

        // Rigid side service platform & staircase cantilevered off +X side, braced to bogie column
        const platX = L.tunnelBW * 0.5 + 0.42 * S;
        const servicePlat = markNamedPart(makeMesh('pbb_service_platform', makeRoundedBox(0.84 * S, 0.12 * S, 1.15 * S, 0.02 * S, 1, 2.4), matSteel));
        servicePlat.position.set(platX, 0.02 * S, tBFrontZ - 0.55 * S);
        pcaGroup.add(servicePlat);

        makeStrutBetween('pbb_plat_brace_1', [L.tunnelBW * 0.46, -0.34 * S, tBFrontZ - 0.88 * S], [platX + 0.30 * S, -0.02 * S, tBFrontZ - 0.88 * S], 0.045 * S, matSteel, { embed: 0.03 * S, parent: pcaGroup });
        makeStrutBetween('pbb_plat_brace_2', [L.tunnelBW * 0.46, -0.34 * S, tBFrontZ - 0.22 * S], [platX + 0.30 * S, -0.02 * S, tBFrontZ - 0.22 * S], 0.045 * S, matSteel, { embed: 0.03 * S, parent: pcaGroup });

        const stairTopZ = tBFrontZ - 1.12 * S;
        const stairBotZ = tBFrontZ - 2.95 * S;
        const stairBotY = -1.65 * S;
        for (const sx of [-0.30 * S, 0.30 * S]) {
            makeStrutBetween(`pbb_stair_stringer_${sx > 0 ? 'o' : 'i'}`, [platX + sx, 0.0 * S, stairTopZ], [platX + sx, stairBotY, stairBotZ], 0.045 * S, matSteel, { embed: 0.03 * S, parent: pcaGroup });
            makeStrutBetween(`pbb_stair_rail_${sx > 0 ? 'o' : 'i'}`, [platX + sx, 0.92 * S, stairTopZ], [platX + sx, stairBotY + 0.92 * S, stairBotZ], 0.028 * S, matHazard, { embed: 0.02 * S, parent: pcaGroup });
        }
        const treadGeo = makeRoundedBox(0.60 * S, 0.045 * S, 0.22 * S, 0.008 * S, 1, 2.3);
        for (let st = 0; st < 7; st++) {
            const u = (st + 0.5) / 7;
            const tread = makeMesh(`pbb_stair_tread_${st + 1}`, treadGeo, matSteel);
            tread.position.set(platX, 0.0 * S + (stairBotY - 0.0 * S) * u, stairTopZ + (stairBotZ - stairTopZ) * u);
            pcaGroup.add(tread);
        }
        treadGeo.dispose();

        const stairLanding = makeMesh('pbb_stair_lower_landing', makeRoundedBox(0.76 * S, 0.10 * S, 0.64 * S, 0.018 * S, 1, 2.4), matSteel);
        stairLanding.position.set(platX, stairBotY, stairBotZ - 0.24 * S);
        pcaGroup.add(stairLanding);
        makeStrutBetween('pbb_stair_support_leg', [L.bogieColHalfX, legMidY - 0.15 * S, bogieZ], [platX - 0.18 * S, stairBotY, stairBotZ - 0.10 * S], 0.045 * S, matSteel, { embed: 0.04 * S, parent: pcaGroup });
    }

    // 7. Articulated Aircraft Docking Cab & Accordion Rubber Bellows (cab_yaw_pivot)
    const cabYawPivot = markNamedPart(mountPivotAtLocal('cab_yaw_pivot', tunnelExtOffset, [0, 0, tBFrontZ + 0.04 * S], {
        role: 'docking_cab_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-45, 45] }
    }));

    const cabDrumGeo = makeLatheProfile([
        [0, -0.10 * S], [L.cabW * 0.48, -0.10 * S], [L.cabW * 0.50, 0.06 * S],
        [L.cabW * 0.50, L.cabH - 0.06 * S], [L.cabW * 0.46, L.cabH + 0.06 * S], [0, L.cabH + 0.06 * S]
    ], 18);
    const cabSwivel = makeMesh('pbb_cab_swivel_drum', cabDrumGeo, matSteel);
    cabSwivel.position.set(0, 0, 0.28 * S);
    cabYawPivot.add(cabSwivel);
    cabDrumGeo.dispose();

    const cabBody = markNamedPart(makeMesh('pbb_docking_cab_body', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabLen, 0.05 * S, 2, 2.5)), matClad));
    cabBody.position.set(0, L.cabH * 0.48, L.cabLen * 0.5 + 0.14 * S);
    cabYawPivot.add(cabBody);

    // Operator control station bay on +X side of cab
    const opBay = makeMesh('pbb_operator_console_bay', makeRoundedBox(0.32 * S, 1.15 * S, 0.88 * S, 0.03 * S, 2, 2.5), matSteel);
    opBay.position.set(L.cabW * 0.5 + 0.06 * S, 1.38 * S, L.cabLen * 0.62);
    cabYawPivot.add(opBay);

    const opWindow = makeMesh('pbb_operator_window', makeRoundedBox(0.06 * S, 0.62 * S, 0.68 * S, 0.012 * S, 1, 2.2), matGlass, false);
    opWindow.position.set(L.cabW * 0.5 + 0.21 * S, 1.50 * S, L.cabLen * 0.62);
    cabYawPivot.add(opWindow);

    mountSurfaceDecal('pbb_operator_screen', opBay, matConsoleDecal, [0.42 * S, 0.34 * S], {
        face: '+z', offsetUV: [0.02 * S, 0.08 * S], surfaceOffset: 0.008 * S, parent: cabYawPivot
    });

    // Docking guidance LED light bar on cab front brow
    const dockBarFrame = makeMesh('pbb_dock_bar_frame', makeRoundedBox(1.42 * S, 0.18 * S, 0.16 * S, 0.02 * S, 1, 2.4), matSteel);
    dockBarFrame.position.set(0, L.cabH + 0.06 * S, L.cabLen + 0.08 * S);
    const dockBarLed = makeMesh('pbb_dock_bar_led', makeRoundedBox(1.26 * S, 0.08 * S, 0.05 * S, 0.01 * S, 1, 2.2), matGlow, false);
    dockBarLed.position.set(0, L.cabH + 0.06 * S, L.cabLen + 0.15 * S);
    cabYawPivot.add(dockBarFrame, dockBarLed);

    // Accordion rubber bellows canopy (5 ribbed arches + front bumper + threshold ramp)
    const bellowsStartZ = L.cabLen + 0.12 * S;
    const ribPts = [
        [-L.cabW * 0.48, 0.12 * S],
        [-L.cabW * 0.48, L.cabH * 0.72],
        [-L.cabW * 0.34, L.cabH * 0.96],
        [0, L.cabH * 1.02],
        [L.cabW * 0.34, L.cabH * 0.96],
        [L.cabW * 0.48, L.cabH * 0.72],
        [L.cabW * 0.48, 0.12 * S]
    ];
    const ribGeo = makeTaperedTube(ribPts.map(([x, y]) => [x, y, 0]), 0.105 * S, 18, 8, { profile: 'round' });
    for (let k = 0; k < 5; k++) {
        const rib = makeMesh(`pbb_bellows_rib_${k + 1}`, ribGeo, k === 4 ? matHazard : matRubber);
        rib.position.set(0, 0, bellowsStartZ + (k + 0.5) * (L.bellowsLen / 5));
        cabYawPivot.add(rib);
    }
    ribGeo.dispose();

    const cabRamp = makeMesh('pbb_docking_ramp', makeRoundedBox(L.cabW * 0.86, 0.12 * S, L.bellowsLen + 0.16 * S, 0.02 * S, 1, 2.4), matSteel);
    cabRamp.position.set(0, 0.06 * S, bellowsStartZ + L.bellowsLen * 0.48);
    cabYawPivot.add(cabRamp);

    for (const sgn of [-1, 1]) {
        const pX = sgn * (L.cabW * 0.50);
        makeStrutBetween(`pbb_pantograph_a_${sgn > 0 ? 'l' : 'r'}`, [pX, 0.65 * S, bellowsStartZ - 0.04 * S], [pX, 1.55 * S, bellowsStartZ + L.bellowsLen * 0.88], 0.032 * S, matChrome, { embed: 0.02 * S, parent: cabYawPivot });
        makeStrutBetween(`pbb_pantograph_b_${sgn > 0 ? 'l' : 'r'}`, [pX, 1.55 * S, bellowsStartZ - 0.04 * S], [pX, 0.65 * S, bellowsStartZ + L.bellowsLen * 0.88], 0.032 * S, matChrome, { embed: 0.02 * S, parent: cabYawPivot });
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0, L.deckY + L.tunnelAH * 0.5, L.rotundaZ - L.rRotunda - 0.66 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', cabYawPivot, [0, L.cabH * 0.48, bellowsStartZ + L.bellowsLen + 0.08 * S], [0, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider(rotundaBaseGroup, { name: 'col_rotunda_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(tunnelAGroup, { name: 'col_tunnel_a', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(tunnelBGroup, { name: 'col_tunnel_b', type: 'box', parentNode: tunnelExtOffset, layer: 'mechanism' });
    addAutoCollider(bogieGroup, { name: 'col_bogie_drive', type: 'box', parentNode: tunnelExtOffset, layer: 'mechanism' });
    addAutoCollider(cabYawPivot, { name: 'col_docking_cab', type: 'box', parentNode: cabYawPivot, layer: 'mechanism' });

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