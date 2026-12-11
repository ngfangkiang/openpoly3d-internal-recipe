// Asset: oxygen_scrubber_unit | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Z-axis intake turbine, modular CO2 sight-tube canisters, O2 telemetry console, purge valve

export const meta = {
    id: 'oxygen_scrubber_unit',
    name: 'Oxygen Scrubber Unit',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'life_support'],
    sceneTags: ['oxygen', 'scrubber', 'life_support', 'space_station', 'machinery', 'filtration', 'sci_fi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'industrial_amber', 'deep_habitat'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 10, step: 2 },
        canisterCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Dual-Canister', values: { colorway: 'orbital_white', accentColor: '', bladeCount: 6, canisterCount: 2, hasValveWheel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single-Cell', values: { colorway: 'industrial_amber', accentColor: '', bladeCount: 4, canisterCount: 1, hasValveWheel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Tri-Canister Array', values: { colorway: 'deep_habitat', accentColor: '', bladeCount: 10, canisterCount: 3, hasValveWheel: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Cycle Active', values: { colorway: 'orbital_white', accentColor: '#00E5FF', bladeCount: 6, canisterCount: 2, hasValveWheel: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Industrial Amber High-Flow', values: { colorway: 'industrial_amber', accentColor: '#FF9E2C', bladeCount: 8, canisterCount: 3, hasValveWheel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cryo_coolant_manifold', 'hydroponic_pod_tower', 'airlock_pressure_bulkhead', 'solar_capacitor_bank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'industrial_amber', 'deep_habitat'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 10, 6);
    const canisterCount = clampInt(options.canisterCount, 1, 3, 2);
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, canisterCount, hasValveWheel, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#E6ECF2', frame: '#3A414A', metal: '#B8C4D0', trim: '#D4A24C', base: '#252932', glow: '#00E5FF' },
        industrial_amber: { hull: '#D99B38', frame: '#343B44', metal: '#A8B4C0', trim: '#525964', base: '#20242B', glow: '#FF9E2C' },
        deep_habitat: { hull: '#3A6E63', frame: '#2E3540', metal: '#C6D0DA', trim: '#D4A24C', base: '#1F252C', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.16 * S;
    const cabH = 0.84 * S;
    const cabZ = -0.08 * S;
    const cabD = 0.58 * S;
    const cabTopY = baseH + cabH - 0.01 * S;
    const capH = 0.10 * S;
    const capTopY = cabTopY + capH - 0.01 * S;
    const canisterH = 0.44 * S;
    const manifoldY = capTopY + canisterH + 0.08 * S;

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        baseW: 1.38 * S,
        baseH,
        baseD: 0.96 * S,
        cabW: 1.12 * S,
        cabH,
        cabD,
        cabZ,
        cabFrontZ: cabZ + cabD * 0.5,
        cabBackZ: cabZ - cabD * 0.5,
        cabTopY,
        capH,
        capTopY,
        rotorX: -0.15 * S,
        rotorY: baseH + 0.41 * S,
        rotorZ: cabZ + cabD * 0.5 + 0.075 * S,
        rShroud: 0.29 * S,
        rBlade: 0.225 * S,
        consoleX: 0.34 * S,
        consoleY: baseH + 0.43 * S,
        portY: baseH + 0.44 * S,
        canisterH,
        rCanister: 0.105 * S,
        canisterSpan: 0.29 * S,
        manifoldY,
        valveY: manifoldY + 0.15 * S,
        rValve: 0.145 * S,
        bladeCount,
        canisterCount
    });

    const matHull = makeMat('mat_o2_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.12, hdrMetalness: 0.22, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_o2_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.80, microKind: 'metal'
    });
    const matMetal = makeMat('mat_o2_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_o2_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRotor = makeMat('mat_o2_rotor', 'metal_hardware', {
        color: pal.metal, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matValve = makeMat('mat_o2_valve', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBase = makeMat('mat_o2_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_o2_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_o2_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_o2_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1720';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('O2 99.4%', 28, 76, w - 56);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('CO2 0.04%  OK', 28, 124, w - 56);
        for (let b = 0; b < 8; b++) {
            const bh = 28 + ((b * 19 + 17) % 62);
            ctx2d.fillStyle = b < 6 ? glowHex : '#3A414A';
            ctx2d.fillRect(28 + b * 56, h - 28 - bh, 38, bh);
        }
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matDial = makeCanvasDecal('mat_o2_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#141922';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.40, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + w * 0.24, cy - h * 0.20); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.06, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_o2_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B313A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0); ctx2d.lineTo(i * 48 + 24, 0);
            ctx2d.lineTo(i * 48 - 10, 38); ctx2d.lineTo(i * 48 - 34, 38);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('O2-SCRUBBER MK4', 28, 118, w - 56);
        ctx2d.fillStyle = '#9AA6B4';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('PRESSURE 101.3 kPa', 28, 174, w - 56);
    }, { width: 512, height: 224, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_o2_hull) matByName.mat_o2_hull.color.set(p.hull);
        if (matByName.mat_o2_frame) matByName.mat_o2_frame.color.set(p.frame);
        if (matByName.mat_o2_metal) matByName.mat_o2_metal.color.set(p.metal);
        if (matByName.mat_o2_rotor) matByName.mat_o2_rotor.color.set(p.metal);
        if (matByName.mat_o2_trim) matByName.mat_o2_trim.color.set(p.trim);
        if (matByName.mat_o2_valve) matByName.mat_o2_valve.color.set(p.trim);
        if (matByName.mat_o2_base) matByName.mat_o2_base.color.set(p.base);
        if (matByName.mat_o2_glow) {
            matByName.mat_o2_glow.color.set(g);
            setDayEmissive(matByName.mat_o2_glow, g, 0.32);
            setNightEmissive(matByName.mat_o2_glow, g, 1.50);
        }
        if (matByName.mat_o2_screen) {
            setDayEmissive(matByName.mat_o2_screen, g, 0.28);
            setNightEmissive(matByName.mat_o2_screen, g, 1.25);
        }
        if (matByName.mat_o2_dial) {
            setDayEmissive(matByName.mat_o2_dial, g, 0.20);
            setNightEmissive(matByName.mat_o2_dial, g, 1.05);
        }
    });

    // Base plinth, shock feet & anchor bolts
    const basePlinth = markNamedPart(makeMesh('o2_deck_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smooth), matBase));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const footGeo = makeRoundedBox(0.20 * S, 0.045 * S, 0.20 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.026 * S], [0.018 * S, 0.034 * S], [0, 0.034 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`o2_shock_pad_${tag}`, footGeo, matFrame);
            foot.position.set(sx * (L.baseW * 0.40), L.baseH + 0.012 * S, sz * (L.baseD * 0.36));
            animGroup.add(foot);

            const bolt = makeMesh(`o2_anchor_bolt_${tag}`, boltGeo, matMetal);
            bolt.position.set(sx * (L.baseW * 0.40), L.baseH + 0.030 * S, sz * (L.baseD * 0.36));
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    // Main scrubber cabinet & stepped upper cap
    const cabinet = markNamedPart(makeMesh('o2_main_cabinet', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.045 * S, 2, L.smooth)), matHull));
    cabinet.position.set(0, L.baseH + L.cabH * 0.5 - 0.01 * S, L.cabZ);
    animGroup.add(cabinet);

    const topCap = markNamedPart(makeMesh('o2_upper_shroud_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.08 * S, L.capH, L.cabD - 0.06 * S, 0.028 * S, 2, L.smooth)), matFrame));
    topCap.position.set(0, L.cabTopY + L.capH * 0.5 - 0.01 * S, L.cabZ);
    animGroup.add(topCap);

    // Front intake duct shroud & recessed backing
    const shroudGeo = makeLatheProfile([
        [L.rShroud - 0.035 * S, -0.02 * S],
        [L.rShroud, -0.02 * S],
        [L.rShroud + 0.018 * S, 0.04 * S],
        [L.rShroud + 0.012 * S, 0.14 * S],
        [L.rShroud - 0.018 * S, 0.16 * S],
        [L.rShroud - 0.038 * S, 0.14 * S],
        [L.rShroud - 0.038 * S, 0.0],
        [L.rShroud - 0.035 * S, -0.02 * S]
    ], 20);
    shroudGeo.rotateX(Math.PI * 0.5);
    const intakeShroud = markNamedPart(makeMesh('o2_intake_shroud', bakeConvexEdgeHighlight(shroudGeo), matFrame));
    intakeShroud.position.set(L.rotorX, L.rotorY, L.cabFrontZ);
    animGroup.add(intakeShroud);
    shroudGeo.dispose();

    const backPlateGeo = makeLatheProfile([[0, -0.01 * S], [L.rShroud - 0.034 * S, -0.01 * S], [L.rShroud - 0.034 * S, 0.025 * S], [0, 0.025 * S]], 16);
    backPlateGeo.rotateX(Math.PI * 0.5);
    const intakeBack = makeMesh('o2_intake_backing', backPlateGeo, matBase);
    intakeBack.position.set(L.rotorX, L.rotorY, L.cabFrontZ);
    animGroup.add(intakeBack);
    backPlateGeo.dispose();

    // Concentric Z-axis rotary intake turbine (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.rotorX, L.rotorY, L.rotorZ], {
        role: 'intake_turbine', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.06 * S], [0.068 * S, -0.06 * S], [0.072 * S, 0.02 * S],
        [0.052 * S, 0.055 * S], [0.022 * S, 0.072 * S], [0, 0.078 * S]
    ], 14);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('o2_turbine_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.068 * S, L.rBlade - 0.04 * S, 0.016 * S, 0.005 * S, 1, 2.4);
    for (let i = 0; i < L.bladeCount; i++) {
        const ang = (i / L.bladeCount) * Math.PI * 2;
        const holder = new THREE.Group();
        holder.rotation.z = ang;
        const blade = makeMesh(`o2_turbine_blade_${i + 1}`, bladeGeo, matRotor);
        blade.position.set(0, 0.048 * S + (L.rBlade - 0.04 * S) * 0.5, 0);
        blade.rotation.y = 0.46;
        holder.add(blade);
        rotorPivot.add(holder);
    }
    bladeGeo.dispose();

    // Protective front cross-grille clear of spinning blades
    const grilleBarGeo = makeRoundedBox(L.rShroud * 1.88, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.5);
    const grilleH = makeMesh('o2_intake_grille_h', grilleBarGeo, matMetal);
    grilleH.position.set(L.rotorX, L.rotorY, L.rotorZ + 0.082 * S);
    const grilleV = makeMesh('o2_intake_grille_v', grilleBarGeo, matMetal);
    grilleV.rotation.z = Math.PI * 0.5;
    grilleV.position.set(L.rotorX, L.rotorY, L.rotorZ + 0.074 * S);
    animGroup.add(grilleH, grilleV);
    grilleBarGeo.dispose();

    // Right-side telemetry console & circular pressure gauge
    const consoleBezel = markNamedPart(makeMesh(
        'o2_control_console',
        makeRecessedPanel(0.32 * S, 0.56 * S, 0.08 * S, 0.028 * S, 0.026 * S, 0.010 * S, { face: '+z' }),
        matFrame
    ));
    consoleBezel.position.set(L.consoleX, L.consoleY, L.cabFrontZ + 0.028 * S);
    animGroup.add(consoleBezel);

    const screenPlate = makeMesh('o2_screen_plate', makeRoundedBox(0.25 * S, 0.145 * S, 0.018 * S, 0.004 * S, 1, 2.5), matBase);
    screenPlate.position.set(L.consoleX, L.consoleY + 0.155 * S, L.cabFrontZ + 0.052 * S);
    animGroup.add(screenPlate);
    mountSurfaceDecal('o2_telemetry_screen', screenPlate, matScreen, [0.23 * S, 0.125 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const btnGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.024 * S, 0.006 * S, 1, 2.5);
    for (let b = 0; b < 3; b++) {
        const btn = makeMesh(`o2_ctrl_button_${b + 1}`, btnGeo, b === 0 ? matGlow : matTrim, b !== 0);
        btn.position.set(L.consoleX + (b - 1) * 0.078 * S, L.consoleY + 0.030 * S, L.cabFrontZ + 0.055 * S);
        animGroup.add(btn);
    }
    btnGeo.dispose();

    const rDial = 0.086 * S;
    const dialBodyGeo = makeLatheProfile([[0, 0], [rDial, 0], [rDial, 0.032 * S], [rDial * 0.90, 0.038 * S], [0, 0.038 * S]], 16);
    dialBodyGeo.rotateX(Math.PI * 0.5);
    const dialBody = markNamedPart(makeMesh('o2_pressure_dial_body', dialBodyGeo, matMetal));
    dialBody.position.set(L.consoleX, L.consoleY - 0.135 * S, L.cabFrontZ + 0.036 * S);
    animGroup.add(dialBody);
    dialBodyGeo.dispose();

    const dialRimGeo = new THREE.TorusGeometry(rDial * 0.92, 0.012 * S, 8, 16);
    const dialRim = makeMesh('o2_pressure_dial_rim', dialRimGeo, matTrim);
    dialRim.position.set(L.consoleX, L.consoleY - 0.135 * S, L.cabFrontZ + 0.076 * S);
    animGroup.add(dialRim);
    dialRimGeo.dispose();

    mountSurfaceDecal('o2_pressure_dial_face', dialBody, matDial, [rDial * 1.56, rDial * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Modular top CO2 scrubber filtration canisters (canisterCount: 1..3)
    const collarGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rCanister + 0.018 * S, -0.02 * S], [L.rCanister + 0.018 * S, 0.042 * S],
        [L.rCanister + 0.004 * S, 0.054 * S], [0, 0.054 * S]
    ], 14);
    const coreGeo = makeLatheProfile([
        [0, 0.04 * S], [0.056 * S, 0.04 * S], [0.064 * S, 0.10 * S],
        [0.054 * S, 0.22 * S], [0.064 * S, 0.32 * S], [0.054 * S, L.canisterH - 0.03 * S], [0, L.canisterH - 0.03 * S]
    ], 12);
    const glowBandGeo = makeLatheProfile([
        [0, 0.175 * S], [0.068 * S, 0.175 * S], [0.068 * S, 0.255 * S], [0, 0.255 * S]
    ], 12);
    const glassTubeGeo = makeLatheProfile([
        [L.rCanister - 0.012 * S, 0.048 * S], [L.rCanister, 0.048 * S],
        [L.rCanister, L.canisterH - 0.038 * S], [L.rCanister - 0.012 * S, L.canisterH - 0.038 * S],
        [L.rCanister - 0.012 * S, 0.048 * S]
    ], 16);
    const upperCapGeo = makeLatheProfile([
        [0, L.canisterH - 0.042 * S], [L.rCanister + 0.016 * S, L.canisterH - 0.042 * S],
        [L.rCanister + 0.016 * S, L.canisterH + 0.015 * S], [0.055 * S, L.canisterH + 0.042 * S],
        [0.055 * S, L.canisterH + 0.095 * S], [0, L.canisterH + 0.095 * S]
    ], 14);

    const canisterXs = [];
    const xOrigin = -0.10 * S;
    for (let c = 0; c < L.canisterCount; c++) {
        const cx = xOrigin + (c - (L.canisterCount - 1) * 0.5) * L.canisterSpan;
        canisterXs.push(cx);

        const colBot = markNamedPart(makeMesh(`o2_canister_collar_${c + 1}`, collarGeo, matMetal));
        colBot.position.set(cx, L.capTopY, L.cabZ);
        const core = makeMesh(`o2_canister_core_${c + 1}`, coreGeo, matFrame);
        core.position.set(cx, L.capTopY, L.cabZ);
        const gBand = makeMesh(`o2_canister_glow_${c + 1}`, glowBandGeo, matGlow, false);
        gBand.position.set(cx, L.capTopY, L.cabZ);
        const gTube = markNamedPart(makeMesh(`o2_canister_glass_${c + 1}`, glassTubeGeo, matGlass, false));
        gTube.position.set(cx, L.capTopY, L.cabZ);
        const capTop = makeMesh(`o2_canister_cap_${c + 1}`, upperCapGeo, matMetal);
        capTop.position.set(cx, L.capTopY, L.cabZ);
        animGroup.add(colBot, core, gBand, gTube, capTop);

        for (let r = 0; r < 3; r++) {
            const ra = (r / 3) * Math.PI * 2 + Math.PI / 6;
            const rx = cx + Math.cos(ra) * (L.rCanister + 0.010 * S);
            const rz = L.cabZ + Math.sin(ra) * (L.rCanister + 0.010 * S);
            makeStrutBetween(
                `o2_canister_rod_${c + 1}_${r + 1}`,
                [rx, L.capTopY + 0.03 * S, rz],
                [rx, L.capTopY + L.canisterH - 0.02 * S, rz],
                0.010 * S, matTrim, { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
            );
        }
    }
    collarGeo.dispose();
    coreGeo.dispose();
    glowBandGeo.dispose();
    glassTubeGeo.dispose();
    upperCapGeo.dispose();

    // Overhead collector manifold & rear coolant return pipes
    const manLeftX = Math.min(...canisterXs) - 0.08 * S;
    const manRightX = Math.max(...canisterXs) + 0.08 * S;
    const headerGeo = makeTaperedTube(
        [[manLeftX, L.manifoldY, L.cabZ], [manRightX, L.manifoldY, L.cabZ]],
        0.044 * S, 8, 10, { capEnds: true }
    );
    animGroup.add(markNamedPart(makeMesh('o2_collector_manifold', headerGeo, matMetal)));
    headerGeo.dispose();

    const rearBlock = markNamedPart(makeMesh('o2_rear_manifold_block', makeRoundedBox(0.46 * S, 0.16 * S, 0.12 * S, 0.018 * S, 1, 2.5), matFrame));
    rearBlock.position.set(xOrigin, L.baseH + 0.18 * S, L.cabBackZ - 0.045 * S);
    animGroup.add(rearBlock);

    for (const sgn of [-1, 1]) {
        const px = xOrigin + sgn * 0.14 * S;
        const dropGeo = makeTaperedTube([
            [px, L.manifoldY, L.cabZ],
            [px, L.manifoldY, L.cabBackZ - 0.055 * S],
            [px, L.baseH + 0.22 * S, L.cabBackZ - 0.055 * S]
        ], 0.026 * S, 14, 8, { capEnds: true });
        animGroup.add(makeMesh(`o2_rear_return_pipe_${sgn > 0 ? 'l' : 'r'}`, dropGeo, matMetal));
        dropGeo.dispose();
    }

    // Back-3/4 cooling fins & rear service plate
    const finGeo = makeRoundedBox(0.84 * S, 0.026 * S, 0.068 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`o2_rear_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.baseH + 0.34 * S + f * 0.095 * S, L.cabBackZ - 0.022 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearPlate = markNamedPart(makeMesh('o2_rear_service_plate', makeRoundedBox(0.44 * S, 0.22 * S, 0.024 * S, 0.008 * S, 1, 2.5), matMetal));
    rearPlate.position.set(0.24 * S, L.baseH + 0.20 * S, L.cabBackZ - 0.012 * S);
    animGroup.add(rearPlate);
    mountSurfaceDecal('o2_rear_spec_stencil', rearPlate, matStencil, [0.38 * S, 0.17 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Side pipe flanges (port_a / port_b), maintenance hatch & relief U-pipe
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.155 * S, 0], [0.155 * S, 0.038 * S],
        [0.115 * S, 0.038 * S], [0.115 * S, 0.15 * S], [0.082 * S, 0.15 * S], [0, 0.15 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`o2_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.cabW * 0.5 - 0.015 * S), L.portY, L.cabZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const sideHatch = makeMesh('o2_side_service_hatch', makeRecessedPanel(0.05 * S, 0.26 * S, 0.32 * S, 0.022 * S, 0.018 * S, 0.006 * S, { face: '-x' }), matFrame);
    sideHatch.position.set(-L.cabW * 0.5 - 0.012 * S, L.baseH + 0.19 * S, L.cabZ);
    animGroup.add(sideHatch);

    const reliefGeo = makeTaperedTube([
        [L.cabW * 0.5 - 0.02 * S, L.baseH + 0.68 * S, L.cabZ + 0.12 * S],
        [L.cabW * 0.5 + 0.08 * S, L.baseH + 0.68 * S, L.cabZ + 0.12 * S],
        [L.cabW * 0.5 + 0.08 * S, L.baseH + 0.22 * S, L.cabZ + 0.12 * S],
        [L.cabW * 0.5 - 0.02 * S, L.baseH + 0.22 * S, L.cabZ + 0.12 * S]
    ], 0.022 * S, 14, 8, { capEnds: true });
    animGroup.add(makeMesh('o2_side_relief_pipe', reliefGeo, matTrim));
    reliefGeo.dispose();

    // Asymmetric status beacon mast & sensor whip on +X top cap corner
    const beaconX = 0.42 * S;
    const beaconBaseGeo = makeLatheProfile([[0, -0.015 * S], [0.068 * S, -0.015 * S], [0.068 * S, 0.04 * S], [0.048 * S, 0.075 * S], [0, 0.075 * S]], 12);
    const beaconBase = markNamedPart(makeMesh('o2_beacon_pedestal', beaconBaseGeo, matFrame));
    beaconBase.position.set(beaconX, L.capTopY, L.cabZ);
    beaconBaseGeo.dispose();

    const beaconDome = markNamedPart(makeMesh('o2_status_beacon', new THREE.SphereGeometry(0.056 * S, 12, 10), matGlow, false));
    beaconDome.position.set(beaconX, L.capTopY + 0.105 * S, L.cabZ);

    const whipGeo = makeTaperedTube([
        [beaconX - 0.02 * S, L.capTopY, L.cabZ - 0.14 * S],
        [beaconX - 0.01 * S, L.capTopY + 0.26 * S, L.cabZ - 0.16 * S],
        [beaconX + 0.01 * S, L.capTopY + 0.46 * S, L.cabZ - 0.17 * S]
    ], [0.016 * S, 0.010 * S, 0.005 * S], 10, 6, { capEnds: true });
    const sensorWhip = makeMesh('o2_sensor_antenna', whipGeo, matMetal);
    whipGeo.dispose();
    animGroup.add(beaconBase, beaconDome, sensorWhip);

    // Optional top purge-valve handwheel (hasValveWheel)
    if (hasValveWheel) {
        const stemGeo = makeLatheProfile([[0, -0.02 * S], [0.036 * S, -0.02 * S], [0.036 * S, 0.04 * S], [0.024 * S, 0.04 * S], [0.024 * S, 0.14 * S], [0, 0.14 * S]], 10);
        const stem = makeMesh('o2_valve_stem', stemGeo, matMetal);
        stem.position.set(xOrigin, L.manifoldY, L.cabZ);
        animGroup.add(stem);
        stemGeo.dispose();

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [xOrigin, L.valveY, L.cabZ], {
            role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
        }));
        const rimGeo = new THREE.TorusGeometry(L.rValve, 0.020 * S, 8, 18);
        rimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(markNamedPart(makeMesh('o2_valve_rim', rimGeo, matValve)));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.5);
        for (let k = 0; k < 2; k++) {
            const sp = makeMesh(`o2_valve_spoke_${k + 1}`, spokeGeo, matFrame);
            sp.rotation.y = k * Math.PI * 0.5;
            valvePivot.add(sp);
        }
        spokeGeo.dispose();
    }

    // Standard pipe port sockets & analytical collider
    addSocket('port_a', animGroup, [-(L.cabW * 0.5 + 0.135 * S), L.portY, L.cabZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.cabW * 0.5 + 0.135 * S, L.portY, L.cabZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_scrubber_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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