// Asset: brass_turbine | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Brass steam turbine with concentric Z-axis impeller, Y-axis regulator valve, sight-glass core, and exhaust stack.

export const meta = {
    id: 'brass_turbine',
    name: 'Brass Steam Turbine',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'steam_generator'],
    sceneTags: ['brass', 'turbine', 'steampunk', 'steam', 'generator', 'machinery', 'rotary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'polished_brass', options: ['polished_brass', 'oxidized_copper', 'ironclad_guild'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 10, min: 6, max: 14, step: 2 },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        hasExhaustStack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Polished Brass Turbine',
            values: { colorway: 'polished_brass', accentColor: '', bladeCount: 10, hasValveWheel: true, hasExhaustStack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 6-Blade Unit',
            values: { colorway: 'ironclad_guild', accentColor: '', bladeCount: 6, hasValveWheel: false, hasExhaustStack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 14-Blade Dynamo',
            values: { colorway: 'oxidized_copper', accentColor: '', bladeCount: 14, hasValveWheel: true, hasExhaustStack: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Overclocked Aether Night',
            values: { colorway: 'polished_brass', accentColor: '#00E5FF', bladeCount: 12, hasValveWheel: true, hasExhaustStack: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low-Profile Stack Drive',
            values: { colorway: 'oxidized_copper', accentColor: '#FF9E2C', bladeCount: 8, hasValveWheel: false, hasExhaustStack: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['brass_pressure_boiler', 'steampunk_clockwork_dynamo', 'copper_steam_manifold', 'aether_capacitor_coil'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['polished_brass', 'oxidized_copper', 'ironclad_guild'], 'polished_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 6, 14, 10);
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const hasExhaustStack = options.hasExhaustStack !== undefined ? Boolean(options.hasExhaustStack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasValveWheel, hasExhaustStack, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        polished_brass: {
            brass: '#D4A24C',
            copper: '#B86A3C',
            iron: '#3A414A',
            rotor: '#E6BE6A',
            valve: '#C93B4B',
            base: '#2B3038',
            glow: '#FF9E2C'
        },
        oxidized_copper: {
            brass: '#C07A48',
            copper: '#4A8B7C',
            iron: '#323A42',
            rotor: '#D8A262',
            valve: '#D4A24C',
            base: '#252B31',
            glow: '#38E8C6'
        },
        ironclad_guild: {
            brass: '#9EA8B4',
            copper: '#D4A24C',
            iron: '#2C323B',
            rotor: '#C8D2DC',
            valve: '#D4A24C',
            base: '#1F232A',
            glow: '#FF6B35'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.polished_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bladeCount,
        hasValveWheel,
        hasExhaustStack,
        baseW: 1.44 * S,
        baseH: 0.18 * S,
        baseD: 1.06 * S,
        axleY: 0.72 * S,
        drumZ: -0.04 * S,
        drumLen: 0.78 * S,
        rDrum: 0.34 * S,
        rRotor: 0.285 * S,
        rHub: 0.095 * S,
        rotorZ: 0.39 * S,
        rGauge: 0.115 * S,
        gaugeX: -0.49 * S,
        gaugeY: 0.80 * S,
        gaugeZ: 0.12 * S,
        portX: 0.64 * S,
        valveY: 1.24 * S,
        valveZ: -0.04 * S,
        rValve: 0.175 * S,
        stackX: 0.50 * S,
        stackZ: -0.22 * S,
        rStack: 0.105 * S,
        stackTopY: 1.42 * S
    });

    const matBase = makeMat('mat_turb_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matIron = makeMat('mat_turb_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_turb_brass', 'primary_surface', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matCopper = makeMat('mat_turb_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matRotor = makeMat('mat_turb_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matValve = makeMat('mat_turb_valve', 'secondary_trim', {
        color: pal.valve, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.82, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_turb_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_turb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_turb_gauge', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#3A414A';
        ctx2d.lineWidth = 8;
        ctx2d.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
            const r0 = i % 2 === 0 ? r * 0.68 : r * 0.78;
            ctx2d.strokeStyle = i >= 8 ? '#C93B4B' : '#2B3038';
            ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * (r * 0.90), cy + Math.sin(ang) * (r * 0.90));
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#2B3038';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, cy + r * 0.52, r * 1.1);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + Math.cos(-0.45) * r * 0.72, cy + Math.sin(-0.45) * r * 0.72);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matNameplate = makeCanvasDecal('mat_turb_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B2218';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2CF7E';
        ctx2d.font = 'bold 34px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-IV TURBINE', w * 0.5, h * 0.58, w * 0.82);
    }, { width: 256, height: 96, roughness: 0.34, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.polished_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turb_base) matByName.mat_turb_base.color.set(p.base);
        if (matByName.mat_turb_iron) matByName.mat_turb_iron.color.set(p.iron);
        if (matByName.mat_turb_brass) matByName.mat_turb_brass.color.set(p.brass);
        if (matByName.mat_turb_copper) matByName.mat_turb_copper.color.set(p.copper);
        if (matByName.mat_turb_rotor) matByName.mat_turb_rotor.color.set(p.rotor);
        if (matByName.mat_turb_valve) matByName.mat_turb_valve.color.set(p.valve);
        if (matByName.mat_turb_glow) {
            matByName.mat_turb_glow.color.set(g);
            setDayEmissive(matByName.mat_turb_glow, g, 0.30);
            setNightEmissive(matByName.mat_turb_glow, g, 1.55);
        }
        if (matByName.mat_turb_gauge) {
            setNightEmissive(matByName.mat_turb_gauge, g, 0.85);
        }
    });

    // 1. Primary Base Plinth & Cast-Iron Cradle Pedestals
    const basePlinth = markNamedPart(makeMesh(
        'mach_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    mountSurfaceDecal('mach_nameplate_decal', basePlinth, matNameplate, [0.36 * S, 0.11 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const boltGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.042 * S, 0.018 * S], [0.032 * S, 0.018 * S], [0.032 * S, 0.044 * S], [0, 0.044 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`mach_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH - 0.006 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.42 * S, 0.16 * S, 0.025 * S, 2, 2.4, 0.86));
    for (const [idx, zOff] of [-0.24 * S, 0.18 * S].entries()) {
        const cradle = markNamedPart(makeMesh(`mach_cradle_${idx === 0 ? 'rear' : 'front'}`, cradleGeo, matIron));
        cradle.position.set(0, L.baseH + 0.19 * S, L.drumZ + zOff);
        animGroup.add(cradle);
    }
    cradleGeo.dispose();

    // 2. Main Horizontal Brass Turbine Barrel, Compression Bands & Intake Shroud
    const drumGeo = makeLatheProfile([
        [0, -0.39 * S],
        [0.24 * S, -0.39 * S],
        [0.31 * S, -0.33 * S],
        [0.34 * S, -0.26 * S],
        [0.34 * S, 0.24 * S],
        [0.365 * S, 0.30 * S],
        [0.355 * S, 0.36 * S],
        [0.315 * S, 0.36 * S],
        [0.26 * S, 0.28 * S],
        [0, 0.28 * S]
    ], 24);
    drumGeo.rotateX(Math.PI * 0.5);
    const drumMesh = markNamedPart(makeMesh('mach_turbine_drum', bakeConvexEdgeHighlight(drumGeo), matBrass));
    drumMesh.position.set(0, L.axleY, L.drumZ);
    animGroup.add(drumMesh);
    drumGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0.336 * S, -0.028 * S],
        [0.368 * S, -0.028 * S],
        [0.376 * S, -0.018 * S],
        [0.376 * S, 0.018 * S],
        [0.368 * S, 0.028 * S],
        [0.336 * S, 0.028 * S],
        [0.336 * S, -0.028 * S]
    ], 24);
    bandGeo.rotateX(Math.PI * 0.5);
    for (const [idx, zBand] of [-0.22 * S, 0, 0.21 * S].entries()) {
        const band = makeMesh(`mach_barrel_band_${idx + 1}`, bandGeo, matCopper);
        band.position.set(0, L.axleY, L.drumZ + zBand);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const seamGeo = makeRoundedBox(0.06 * S, 0.07 * S, 0.58 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const seam = makeMesh(`mach_seam_flange_${sgn > 0 ? 'l' : 'r'}`, seamGeo, matIron);
        seam.position.set(sgn * (L.rDrum + 0.022 * S), L.axleY, L.drumZ);
        animGroup.add(seam);
    }
    seamGeo.dispose();

    const shroudGeo = makeLatheProfile([
        [0.318 * S, -0.08 * S],
        [0.375 * S, -0.08 * S],
        [0.395 * S, 0.02 * S],
        [0.382 * S, 0.12 * S],
        [0.335 * S, 0.13 * S],
        [0.312 * S, 0.08 * S],
        [0.318 * S, -0.08 * S]
    ], 24);
    shroudGeo.rotateX(Math.PI * 0.5);
    const intakeShroud = markNamedPart(makeMesh('mach_intake_shroud', bakeConvexEdgeHighlight(shroudGeo), matIron));
    intakeShroud.position.set(0, L.axleY, L.rotorZ - 0.02 * S);
    animGroup.add(intakeShroud);
    shroudGeo.dispose();

    // 3. Concentric Z-Axis Spinning Turbine Rotor (Zero Eccentricity + radial_z AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.rotorZ], {
        role: 'turbine_rotor',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spinnerGeo = makeLatheProfile([
        [0, -0.10 * S],
        [L.rHub, -0.10 * S],
        [L.rHub * 1.04, 0.02 * S],
        [L.rHub * 0.72, 0.10 * S],
        [L.rHub * 0.25, 0.15 * S],
        [0, 0.165 * S]
    ], 18);
    spinnerGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('mach_rotor_spinner', spinnerGeo, matRotor)));
    spinnerGeo.dispose();

    const hubCogGeo = makeBeveledExtrude(makeCogPoints(12, L.rHub * 1.16, L.rHub * 0.94, 0.45), 0.045 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 });
    const hubCog = makeMesh('mach_rotor_hub_cog', hubCogGeo, matCopper);
    hubCog.position.set(0, 0, -0.04 * S);
    rotorPivot.add(hubCog);
    hubCogGeo.dispose();

    const bladeLen = L.rRotor - L.rHub * 0.78;
    const bladeGeo = makeRoundedBox(0.072 * S, bladeLen, 0.018 * S, 0.006 * S, 1, 2.4, 0.78);
    for (let i = 0; i < L.bladeCount; i++) {
        const ang = (i / L.bladeCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.rotation.z = ang;
        const blade = makeMesh(`mach_turbine_blade_${i + 1}`, bladeGeo, matRotor);
        blade.position.set(0, L.rHub * 0.78 + bladeLen * 0.5, 0);
        blade.rotation.y = 0.48;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // 4. Side Flanged Steam Ports (port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.036 * S],
        [0.112 * S, 0.036 * S],
        [0.112 * S, 0.26 * S],
        [0.155 * S, 0.26 * S],
        [0.155 * S, 0.30 * S],
        [0, 0.30 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`mach_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rDrum - 0.02 * S), L.axleY, L.drumZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 5. Rear Gearbox, Cooling Fins & Glowing Aether-Steam Sight Glass (Back-3/4 Polish)
    const rearGearbox = markNamedPart(makeMesh(
        'mach_rear_gearbox',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.52 * S, 0.22 * S, 0.032 * S, 2, 2.5)),
        matIron
    ));
    rearGearbox.position.set(0, L.baseH + 0.36 * S, L.drumZ - 0.39 * S);
    animGroup.add(rearGearbox);

    const finGeo = makeRoundedBox(0.46 * S, 0.026 * S, 0.06 * S, 0.007 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`mach_cooling_fin_${f + 1}`, finGeo, matCopper);
        fin.position.set(0, L.baseH + 0.20 * S + f * 0.105 * S, L.drumZ - 0.51 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const sightCoreGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.042 * S, 0.28 * S], [0, 0.28 * S]
    ], 12);
    const sightCore = makeMesh('mach_sight_tube_core', sightCoreGeo, matGlow, false);
    sightCore.position.set(-0.22 * S, L.baseH + 0.22 * S, L.drumZ - 0.49 * S);
    animGroup.add(sightCore);
    sightCoreGeo.dispose();

    const sightGlassGeo = makeLatheProfile([
        [0, 0], [0.064 * S, 0], [0.064 * S, 0.30 * S], [0, 0.30 * S]
    ], 14);
    const sightGlass = makeMesh('mach_sight_tube_glass', sightGlassGeo, matGlass, false);
    sightGlass.position.set(-0.22 * S, L.baseH + 0.21 * S, L.drumZ - 0.49 * S);
    animGroup.add(sightGlass);
    sightGlassGeo.dispose();

    const sightCapGeo = makeLatheProfile([
        [0, 0], [0.078 * S, 0], [0.078 * S, 0.045 * S], [0, 0.045 * S]
    ], 12);
    for (const [idx, yCap] of [L.baseH + 0.175 * S, L.baseH + 0.50 * S].entries()) {
        const cap = makeMesh(`mach_sight_cap_${idx === 0 ? 'bot' : 'top'}`, sightCapGeo, matBrass);
        cap.position.set(-0.22 * S, yCap, L.drumZ - 0.49 * S);
        animGroup.add(cap);
    }
    sightCapGeo.dispose();

    // 6. Asymmetric -X Copper Steam Bypass Conduit & Circular Brass Pressure Gauge
    const bypassGeo = makeTaperedTube([
        [-0.24 * S, L.axleY - 0.12 * S, L.drumZ - 0.40 * S],
        [-0.46 * S, L.axleY - 0.14 * S, L.drumZ - 0.32 * S],
        [-0.50 * S, L.axleY - 0.08 * S, L.drumZ - 0.02 * S],
        [-0.48 * S, L.gaugeY - 0.12 * S, L.gaugeZ - 0.02 * S],
        [-0.30 * S, L.axleY + 0.06 * S, L.gaugeZ]
    ], 0.036 * S, 18, 10);
    animGroup.add(markNamedPart(makeMesh('mach_bypass_pipe', bypassGeo, matCopper)));
    bypassGeo.dispose();

    const gaugeBodyGeo = makeLatheProfile([
        [0, -0.055 * S],
        [L.rGauge * 0.92, -0.055 * S],
        [L.rGauge, -0.035 * S],
        [L.rGauge, 0.045 * S],
        [L.rGauge * 0.88, 0.055 * S],
        [0, 0.055 * S]
    ], 20);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('mach_gauge_body', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(L.gaugeX, L.gaugeY, L.gaugeZ);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    mountSurfaceDecal('mach_pressure_gauge_dial', gaugeBody, matGauge, [L.rGauge * 1.56, L.rGauge * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    makeStrutBetween('mach_gauge_bracket', [-0.30 * S, L.axleY + 0.08 * S, L.gaugeZ], [L.gaugeX + 0.04 * S, L.gaugeY, L.gaugeZ], 0.024 * S, matIron, {
        embed: 0.02 * S, radialSeg: 8, parent: animGroup
    });

    // 7. Status Beacon Dome (Localized Emissive Focal Accent)
    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.035 * S], [0.052 * S, 0.058 * S], [0, 0.058 * S]
    ], 12);
    const beaconBase = makeMesh('mach_beacon_base', beaconBaseGeo, matIron);
    beaconBase.position.set(-0.24 * S, L.axleY + L.rDrum - 0.02 * S, L.drumZ - 0.14 * S);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDome = markNamedPart(makeMesh('mach_status_beacon', new THREE.SphereGeometry(0.054 * S, 12, 10), matGlow, false));
    beaconDome.position.set(-0.24 * S, L.axleY + L.rDrum + 0.055 * S, L.drumZ - 0.14 * S);
    animGroup.add(beaconDome);

    // 8. Optional Top-Mounted Steam Regulator Valve Wheel (gear_pivot, Y-axis + radial_y AO)
    if (L.hasValveWheel) {
        const bonnetGeo = makeLatheProfile([
            [0, 0], [0.105 * S, 0], [0.105 * S, 0.05 * S], [0.065 * S, 0.09 * S], [0.036 * S, 0.20 * S], [0, 0.20 * S]
        ], 14);
        const bonnet = makeMesh('mach_valve_bonnet', bonnetGeo, matCopper);
        bonnet.position.set(0, L.axleY + L.rDrum - 0.02 * S, L.valveZ);
        animGroup.add(bonnet);
        bonnetGeo.dispose();

        const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.valveY, L.valveZ], {
            role: 'valve_wheel',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] }
        }));
        const rimGeo = new THREE.TorusGeometry(L.rValve, 0.024 * S, 10, 20);
        rimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(markNamedPart(makeMesh('mach_valve_rim', rimGeo, matValve)));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5);
        const spoke1 = makeMesh('mach_valve_spoke_1', spokeGeo, matBrass);
        const spoke2 = makeMesh('mach_valve_spoke_2', spokeGeo, matBrass);
        spoke2.rotation.y = Math.PI * 0.5;
        valvePivot.add(spoke1, spoke2);
        spokeGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, -0.024 * S], [0.044 * S, -0.024 * S], [0.044 * S, 0.028 * S], [0, 0.038 * S]
        ], 12);
        valvePivot.add(makeMesh('mach_valve_cap', capGeo, matIron));
        capGeo.dispose();
    }

    // 9. Optional Asymmetric +X Brass Exhaust Chimney Stack (Structure Knob)
    let exhaustStackMesh = null;
    if (L.hasExhaustStack) {
        const stackBase = makeMesh('mach_stack_manifold', makeRoundedBox(0.24 * S, 0.28 * S, 0.24 * S, 0.024 * S, 2, 2.4), matIron);
        stackBase.position.set(L.stackX, L.baseH + 0.13 * S, L.stackZ);
        animGroup.add(stackBase);

        const stackH = L.stackTopY - (L.baseH + 0.24 * S);
        const stackGeo = makeLatheProfile([
            [0, 0],
            [L.rStack * 1.15, 0],
            [L.rStack * 0.92, 0.08 * S],
            [L.rStack * 0.86, stackH * 0.78],
            [L.rStack * 1.24, stackH * 0.90],
            [L.rStack * 1.28, stackH],
            [L.rStack * 0.95, stackH],
            [L.rStack * 0.72, stackH * 0.92],
            [0, stackH * 0.92]
        ], 16);
        exhaustStackMesh = markNamedPart(makeMesh('mach_exhaust_stack', bakeConvexEdgeHighlight(stackGeo), matBrass));
        exhaustStackMesh.position.set(L.stackX, L.baseH + 0.24 * S, L.stackZ);
        animGroup.add(exhaustStackMesh);
        stackGeo.dispose();

        makeStrutBetween('mach_stack_brace', [L.rDrum - 0.02 * S, L.axleY + 0.14 * S, L.stackZ], [L.stackX, L.axleY + 0.14 * S, L.stackZ], 0.028 * S, matIron, {
            embed: 0.02 * S, radialSeg: 8, parent: animGroup
        });
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.axleY, L.drumZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.axleY, L.drumZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket(
        'vfx_exhaust',
        animGroup,
        L.hasExhaustStack ? [L.stackX, L.stackTopY + 0.02 * S, L.stackZ] : [0, L.axleY + L.rDrum + 0.06 * S, L.drumZ - 0.18 * S],
        [0, 0, 0],
        { accepts: ['vfx_trail', 'vfx_status'] }
    );

    addAutoCollider(basePlinth, { name: 'col_turbine_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([drumMesh, intakeShroud, rearGearbox], { name: 'col_turbine_housing', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (exhaustStackMesh) {
        addAutoCollider(exhaustStackMesh, { name: 'col_turbine_stack', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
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