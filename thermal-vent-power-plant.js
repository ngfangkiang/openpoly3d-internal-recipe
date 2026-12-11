// Asset: thermal_vent_power_plant | Pack: green_energy | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Geothermal hydrothermal vent turbine station with spinning rotor, condenser stacks, and relief valve

export const meta = {
    id: 'thermal_vent_power_plant',
    name: 'Thermal Vent Power Plant',
    pack: 'green_energy',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'geothermal_generator'],
    sceneTags: ['thermal_vent', 'power_plant', 'geothermal', 'green_energy', 'turbine', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_teal', options: ['abyssal_teal', 'volcanic_slate', 'eco_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasCondenserStacks: { type: 'boolean', group: 'structure', default: true },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Geothermal Hero',
            values: { colorway: 'abyssal_teal', accentColor: '', bladeCount: 8, hasCondenserStacks: true, hasValveWheel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Core Extractor',
            values: { colorway: 'volcanic_slate', accentColor: '', bladeCount: 6, hasCondenserStacks: false, hasValveWheel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'High-Output 12-Blade Plant',
            values: { colorway: 'eco_cobalt', accentColor: '', bladeCount: 12, hasCondenserStacks: true, hasValveWheel: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Overdrive Shift',
            values: { colorway: 'abyssal_teal', accentColor: '#FF9E2C', bladeCount: 10, hasCondenserStacks: true, hasValveWheel: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Low-Profile Vent Rig',
            values: { colorway: 'volcanic_slate', accentColor: '#00E5FF', bladeCount: 8, hasCondenserStacks: false, hasValveWheel: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['geothermal_cooling_tower', 'deep_sea_hydro_cable_hub', 'steam_pressure_manifold', 'solar_collector_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeSmoothBlob, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_teal', 'volcanic_slate', 'eco_cobalt'], 'abyssal_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 6, 12, 8);
    const hasCondenserStacks = options.hasCondenserStacks !== undefined ? Boolean(options.hasCondenserStacks) : true;
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasCondenserStacks, hasValveWheel, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_teal: { housing: '#2D6A6E', trim: '#3A414A', basalt: '#484E57', rotor: '#C8D3DE', brass: '#D4A24C', copper: '#B86E43', glow: '#FF7A24' },
        volcanic_slate: { housing: '#505966', trim: '#2E333B', basalt: '#3B3F46', rotor: '#B8C4D0', brass: '#C9963E', copper: '#A85E38', glow: '#FF5522' },
        eco_cobalt: { housing: '#2F6FD6', trim: '#3A414A', basalt: '#525964', rotor: '#DCE4EC', brass: '#D4A24C', copper: '#C27B48', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.20 * S;
    const deckH = 0.08 * S;
    const deckTopY = plinthH + deckH;
    const drumBotY = deckTopY + 0.56 * S;
    const drumH = 0.72 * S;

    const L = strictLayout({
        S,
        plinthW: 2.56 * S,
        plinthH,
        plinthD: 1.94 * S,
        deckW: 2.40 * S,
        deckH,
        deckD: 1.78 * S,
        deckTopY,
        drumBotY,
        drumH,
        drumTopY: drumBotY + drumH,
        rotorY: drumBotY + drumH * 0.58,
        rDrumOuter: 0.62 * S,
        rDrumInner: 0.50 * S,
        rRotor: 0.44 * S,
        genX: -0.84 * S,
        genW: 0.76 * S,
        genH: 0.84 * S,
        genD: 0.88 * S,
        genZ: 0.04 * S,
        portY: deckTopY + 0.34 * S,
        rFlange: 0.14 * S,
        rGauge: 0.115 * S,
        rGear: 0.24 * S,
        rStackMain: 0.21 * S,
        rStackSub: 0.15 * S,
        bladeCount,
        hasCondenserStacks: hasCondenserStacks ? 1 : 0,
        hasValveWheel: hasValveWheel ? 1 : 0
    });

    const matBasalt = makeMat('mat_vent_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_vent_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.70, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_vent_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.46, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matRotor = makeMat('mat_vent_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_vent_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matCopper = makeMat('mat_vent_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_vent_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_vent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vent_basalt) matByName.mat_vent_basalt.color.set(p.basalt);
        if (matByName.mat_vent_housing) matByName.mat_vent_housing.color.set(p.housing);
        if (matByName.mat_vent_trim) matByName.mat_vent_trim.color.set(p.trim);
        if (matByName.mat_vent_rotor) matByName.mat_vent_rotor.color.set(p.rotor);
        if (matByName.mat_vent_brass) matByName.mat_vent_brass.color.set(p.brass);
        if (matByName.mat_vent_copper) matByName.mat_vent_copper.color.set(p.copper);
        if (matByName.mat_vent_glow) {
            matByName.mat_vent_glow.color.set(g);
            setDayEmissive(matByName.mat_vent_glow, g, 0.45);
            setNightEmissive(matByName.mat_vent_glow, g, 1.65);
        }
    });

    const coreGroup = makeGroup('plant_core_assembly');
    animGroup.add(coreGroup);

    // 1. Stepped Industrial Basalt Plinth
    const plinthBase = markNamedPart(makeMesh(
        'vent_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 2, 2.45)),
        matBasalt
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    coreGroup.add(plinthBase);

    const plinthDeck = markNamedPart(makeMesh(
        'vent_plinth_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.024 * S, 2, 2.5)),
        matTrim
    ));
    plinthDeck.position.set(0, L.plinthH + L.deckH * 0.5, 0);
    coreGroup.add(plinthDeck);

    const matHazard = makeCanvasDecal('mat_vent_hazard_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, h);
            ctx2d.lineTo(i + 22, h);
            ctx2d.lineTo(i + 22 + h * 0.65, 0);
            ctx2d.lineTo(i + h * 0.65, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.14, h * 0.18, w * 0.72, h * 0.64);
        ctx2d.strokeStyle = '#E6A82E';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(w * 0.14, h * 0.18, w * 0.72, h * 0.64);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('THERMAL VENT // UNIT-01', w * 0.5, h * 0.52, w * 0.66);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.15 });
    mountSurfaceDecal('front_hazard_plaque', plinthBase, matHazard, [0.96 * S, 0.13 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: coreGroup
    });

    const boltGeo = makeRoundedBox(0.075 * S, 0.042 * S, 0.075 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.deckW * 0.44), L.deckTopY + 0.016 * S, sz * (L.deckD * 0.42));
            coreGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Hydrothermal Vent Throat, Basalt Clusters & Glowing Magma Core
    const ventConeGeo = makeLatheProfile([
        [0, 0],
        [0.54 * S, 0],
        [0.48 * S, 0.16 * S],
        [0.39 * S, 0.38 * S],
        [0.34 * S, 0.54 * S],
        [0.24 * S, 0.54 * S],
        [0.22 * S, 0.24 * S],
        [0, 0.24 * S]
    ], 16);
    const ventCone = markNamedPart(makeMesh('vent_throat_cone', ventConeGeo, matBasalt));
    ventCone.position.set(0, L.deckTopY - 0.02 * S, 0);
    coreGroup.add(ventCone);
    ventConeGeo.dispose();

    const rockOffsets = [
        [-0.36, 0.34, 0.19, 1.15, 0.72, 1.05],
        [0.38, 0.32, 0.17, 1.10, 0.68, 0.96],
        [-0.34, -0.35, 0.18, 1.08, 0.75, 1.12],
        [0.35, -0.34, 0.20, 1.18, 0.70, 1.02]
    ];
    for (let i = 0; i < rockOffsets.length; i++) {
        const [rx, rz, rad, sx, sy, sz] = rockOffsets[i];
        const rockGeo = makeSmoothBlob(rad * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 41 + i * 17 });
        const rock = makeMesh(`basalt_rock_${i + 1}`, rockGeo, matBasalt);
        rock.position.set(rx * S, L.deckTopY + rad * sy * 0.52 * S, rz * S);
        rock.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        coreGroup.add(rock);
        rockGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', coreGroup, [0, L.deckTopY + 0.36 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 0.65 }
    }));
    const coreGeo = makeLatheProfile([
        [0, -0.10 * S], [0.22 * S, -0.06 * S], [0.25 * S, 0.05 * S], [0.18 * S, 0.14 * S], [0, 0.16 * S]
    ], 14);
    corePivot.add(markNamedPart(makeMesh('vent_core_glow', coreGeo, matGlow, false)));
    coreGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(0.30 * S, 0.028 * S, 8, 18);
    coreRingGeo.rotateX(Math.PI * 0.5);
    const coreRing = makeMesh('vent_core_collar', coreRingGeo, matCopper);
    coreRing.position.set(0, L.deckTopY + 0.50 * S, 0);
    coreGroup.add(coreRing);
    coreRingGeo.dispose();

    // 3. Armored Turbine Collector Drum & 4 Structural Support Legs
    const footGeo = makeRoundedBox(0.20 * S, 0.06 * S, 0.20 * S, 0.014 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const bx = Math.cos(ang) * 0.66 * S;
        const bz = Math.sin(ang) * 0.66 * S;
        const tx = Math.cos(ang) * 0.54 * S;
        const tz = Math.sin(ang) * 0.54 * S;
        const foot = makeMesh(`drum_foot_${i + 1}`, footGeo, matTrim);
        foot.position.set(bx, L.deckTopY + 0.025 * S, bz);
        foot.rotation.y = -ang;
        coreGroup.add(foot);
        makeStrutBetween(
            `drum_leg_${i + 1}`,
            [bx, L.deckTopY + 0.03 * S, bz],
            [tx, L.drumBotY + 0.14 * S, tz],
            [0.055 * S, 0.048 * S],
            matTrim,
            { embed: 0.025 * S, radialSeg: 8, parent: coreGroup }
        );
    }
    footGeo.dispose();

    const drumGeo = makeLatheProfile([
        [L.rDrumInner, 0],
        [L.rDrumOuter, 0],
        [L.rDrumOuter + 0.04 * S, 0.08 * S],
        [L.rDrumOuter, 0.14 * S],
        [L.rDrumOuter, 0.34 * S],
        [L.rDrumOuter + 0.05 * S, 0.38 * S],
        [L.rDrumOuter + 0.05 * S, 0.44 * S],
        [L.rDrumOuter, 0.48 * S],
        [L.rDrumOuter - 0.02 * S, L.drumH - 0.08 * S],
        [L.rDrumOuter + 0.03 * S, L.drumH],
        [L.rDrumInner + 0.01 * S, L.drumH],
        [L.rDrumInner, L.drumH - 0.06 * S],
        [L.rDrumInner, 0]
    ], 24);
    const turbineDrum = markNamedPart(makeMesh('turbine_drum_shell', drumGeo, matHousing));
    turbineDrum.position.set(0, L.drumBotY, 0);
    coreGroup.add(turbineDrum);
    drumGeo.dispose();

    const shroudRingGeo = new THREE.TorusGeometry(L.rDrumOuter - 0.01 * S, 0.032 * S, 10, 24);
    shroudRingGeo.rotateX(Math.PI * 0.5);
    const shroudRing = makeMesh('turbine_shroud_ring', shroudRingGeo, matBrass);
    shroudRing.position.set(0, L.drumTopY + 0.015 * S, 0);
    coreGroup.add(shroudRing);
    shroudRingGeo.dispose();

    // 4. Spinning Vertical-Axis Geothermal Steam Turbine Rotor (Concentric Y-Axis)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', coreGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 32, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hubGeo = makeLatheProfile([
        [0, -0.14 * S],
        [0.15 * S, -0.12 * S],
        [0.16 * S, 0.04 * S],
        [0.11 * S, 0.16 * S],
        [0.05 * S, 0.22 * S],
        [0, 0.24 * S]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('rotor_hub_cone', hubGeo, matRotor)));
    hubGeo.dispose();

    const bladeLen = L.rRotor - 0.11 * S;
    const bladeGeo = makeRoundedBox(bladeLen, 0.028 * S, 0.13 * S, 0.008 * S, 1, 2.4);
    for (let b = 0; b < L.bladeCount; b++) {
        const ang = (b / L.bladeCount) * Math.PI * 2;
        const bladeHolder = makeGroup(`rotor_blade_holder_${b + 1}`);
        bladeHolder.rotation.y = ang;
        const blade = makeMesh(`rotor_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(0.11 * S + bladeLen * 0.5, 0, 0);
        blade.rotation.x = 0.42;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    const tieRingGeo = new THREE.TorusGeometry(L.rRotor - 0.02 * S, 0.018 * S, 8, 24);
    tieRingGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('rotor_tie_ring', tieRingGeo, matRotor));
    tieRingGeo.dispose();

    // 5. Left Generator & Telemetry Control Housing
    const genGroup = makeGroup('generator_bay_assembly');
    animGroup.add(genGroup);

    const genHousing = markNamedPart(makeMesh(
        'generator_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.genW, L.genH, L.genD, 0.042 * S, 2, 2.45)),
        matHousing
    ));
    genHousing.position.set(L.genX, L.deckTopY + L.genH * 0.5, L.genZ);
    genGroup.add(genHousing);

    const genCap = makeMesh(
        'generator_roof_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.genW - 0.06 * S, 0.08 * S, L.genD - 0.06 * S, 0.02 * S, 2, 2.5)),
        matTrim
    );
    genCap.position.set(L.genX, L.deckTopY + L.genH + 0.03 * S, L.genZ);
    genGroup.add(genCap);

    const driveTunnel = makeMesh(
        'generator_drive_tunnel',
        makeRoundedBox(0.56 * S, 0.30 * S, 0.32 * S, 0.03 * S, 2, 2.5),
        matTrim
    );
    driveTunnel.position.set(-0.46 * S, L.drumBotY + 0.16 * S, 0.02 * S);
    genGroup.add(driveTunnel);

    // Front recessed telemetry console
    const panelZ = L.genZ + L.genD * 0.5 + 0.02 * S;
    const panelGeo = makeRecessedPanel(0.54 * S, 0.34 * S, 0.08 * S, 0.04 * S, 0.03 * S, 0.01 * S, { face: '+z' });
    const controlPanel = markNamedPart(makeMesh('control_panel_recess', panelGeo, matTrim));
    controlPanel.position.set(L.genX, L.deckTopY + 0.58 * S, panelZ);
    genGroup.add(controlPanel);
    panelGeo.dispose();

    const matTelemetry = makeCanvasDecal('mat_vent_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1620';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('THERMAL OUTPUT', 28, 56, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText('482°C  94MW', 28, 126, w - 56);
        ctx2d.fillStyle = '#263848';
        ctx2d.fillRect(28, 158, w - 56, 56);
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(36, 200);
        ctx2d.lineTo(130, 178);
        ctx2d.lineTo(220, 192);
        ctx2d.lineTo(320, 168);
        ctx2d.lineTo(440, 174);
        ctx2d.stroke();
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('control_telemetry_decal', controlPanel, matTelemetry, [0.43 * S, 0.24 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.03 * S, surfaceOffset: 0.005 * S, parent: genGroup
    });

    // Circular Brass-Bezeled Pressure Gauge
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.06 * S], [L.rGauge * 0.94, 0.075 * S], [0, 0.075 * S]
    ], 18);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = makeMesh('gauge_body', gaugeBodyGeo, matTrim);
    gaugeBody.position.set(L.genX, L.deckTopY + 0.21 * S, L.genZ + L.genD * 0.5 - 0.01 * S);
    genGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const gaugeBezelGeo = new THREE.TorusGeometry(L.rGauge * 0.95, 0.016 * S, 8, 20);
    const gaugeBezel = makeMesh('gauge_bezel', gaugeBezelGeo, matBrass);
    gaugeBezel.position.set(L.genX, L.deckTopY + 0.21 * S, L.genZ + L.genD * 0.5 + 0.062 * S);
    genGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matGauge = makeCanvasDecal('mat_vent_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5EFE0';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2B313B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#D93829';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.2, Math.PI * 0.18);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#181C24';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.78, h * 0.32);
        ctx2d.stroke();
        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.05 });
    mountSurfaceDecal('pressure_gauge_dial', gaugeBody, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: genGroup
    });

    // Rear Radiator Cooling Fins (Back-3/4 Polish)
    const finGeo = makeRoundedBox(0.58 * S, 0.036 * S, 0.09 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`radiator_fin_${f + 1}`, finGeo, matTrim);
        fin.position.set(L.genX, L.deckTopY + 0.18 * S + f * 0.15 * S, L.genZ - L.genD * 0.5 - 0.03 * S);
        genGroup.add(fin);
    }
    finGeo.dispose();

    // Status Beacon on Generator Roof
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.085 * S, 0.045 * S], [0.06 * S, 0.07 * S], [0, 0.07 * S]], 12);
    const beaconBase = makeMesh('beacon_base', beaconBaseGeo, matTrim);
    beaconBase.position.set(L.genX - 0.18 * S, L.deckTopY + L.genH + 0.06 * S, L.genZ - 0.18 * S);
    const beaconCore = makeMesh('beacon_core', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
    beaconCore.position.set(L.genX - 0.18 * S, L.deckTopY + L.genH + 0.15 * S, L.genZ - 0.18 * S);
    const beaconGlass = makeMesh('beacon_dome', new THREE.SphereGeometry(0.078 * S, 12, 10), matGlass, false);
    beaconGlass.position.set(L.genX - 0.18 * S, L.deckTopY + L.genH + 0.15 * S, L.genZ - 0.18 * S);
    genGroup.add(beaconBase, beaconCore, beaconGlass);
    beaconBaseGeo.dispose();

    // 6. Standard Flanged Pipe Ports (Left & Right)
    const flangeGeo = makeLatheProfile([
        [0, 0], [L.rFlange * 1.15, 0], [L.rFlange * 1.15, 0.05 * S],
        [L.rFlange * 0.82, 0.05 * S], [L.rFlange * 0.82, 0.22 * S],
        [L.rFlange * 1.18, 0.22 * S], [L.rFlange * 1.18, 0.27 * S], [0, 0.27 * S]
    ], 16);
    const portL = markNamedPart(makeMesh('pipe_port_l', flangeGeo, matTrim));
    portL.rotation.z = Math.PI * 0.5;
    portL.position.set(L.genX - L.genW * 0.5 + 0.02 * S, L.portY, L.genZ);
    genGroup.add(portL);

    const rightManifold = makeMesh('right_manifold_block', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.44 * S, 0.46 * S, 0.03 * S, 2, 2.5)), matTrim);
    rightManifold.position.set(0.92 * S, L.deckTopY + 0.22 * S, 0.04 * S);
    coreGroup.add(rightManifold);

    const portR = markNamedPart(makeMesh('pipe_port_r', flangeGeo, matTrim));
    portR.rotation.z = -Math.PI * 0.5;
    portR.position.set(1.08 * S, L.portY, 0.04 * S);
    coreGroup.add(portR);
    flangeGeo.dispose();

    // Curved Copper Heat-Exchange Pipe from Drum to Right Manifold
    const mainPipeGeo = makeTaperedTube([
        [0.52 * S, L.drumBotY + 0.18 * S, 0.04 * S],
        [0.78 * S, L.drumBotY + 0.16 * S, 0.04 * S],
        [0.92 * S, L.drumBotY - 0.04 * S, 0.04 * S],
        [0.92 * S, L.deckTopY + 0.36 * S, 0.04 * S]
    ], 0.068 * S, 14, 10);
    coreGroup.add(makeMesh('copper_intake_pipe', mainPipeGeo, matCopper));
    mainPipeGeo.dispose();

    // 7. Optional Asymmetric Condenser & Steam Exhaust Stacks (Structure Knob)
    let condenserGroup = null;
    if (hasCondenserStacks) {
        condenserGroup = makeGroup('condenser_stacks_assembly');
        animGroup.add(condenserGroup);

        const tallStackGeo = makeLatheProfile([
            [0, 0], [L.rStackMain * 1.18, 0], [L.rStackMain * 1.18, 0.10 * S],
            [L.rStackMain, 0.14 * S], [L.rStackMain, 0.62 * S],
            [L.rStackMain * 1.16, 0.66 * S], [L.rStackMain * 1.16, 0.72 * S],
            [L.rStackMain * 0.96, 0.76 * S], [L.rStackMain * 0.92, 1.32 * S],
            [L.rStackMain * 1.12, 1.36 * S], [L.rStackMain * 1.12, 1.44 * S],
            [L.rStackMain * 0.84, 1.48 * S], [L.rStackMain * 0.78, 1.82 * S],
            [L.rStackMain * 0.94, 1.88 * S], [L.rStackMain * 0.72, 1.92 * S],
            [0, 1.92 * S]
        ], 18);
        const tallStack = markNamedPart(makeMesh('condenser_stack_main', tallStackGeo, matHousing));
        tallStack.position.set(0.86 * S, L.deckTopY - 0.01 * S, -0.48 * S);
        condenserGroup.add(tallStack);
        tallStackGeo.dispose();

        const subTankGeo = makeLatheProfile([
            [0, 0], [L.rStackSub * 1.15, 0], [L.rStackSub * 1.15, 0.08 * S],
            [L.rStackSub, 0.12 * S], [L.rStackSub, 1.06 * S],
            [L.rStackSub * 0.88, 1.18 * S], [0, 1.24 * S]
        ], 16);
        const subTank = markNamedPart(makeMesh('steam_separator_tank', subTankGeo, matCopper));
        subTank.position.set(0.46 * S, L.deckTopY - 0.01 * S, -0.62 * S);
        condenserGroup.add(subTank);
        subTankGeo.dispose();

        // Cooling Collar Bands & Steam Bridge Pipes
        const collarGeo = new THREE.TorusGeometry(L.rStackMain * 1.04, 0.022 * S, 8, 18);
        collarGeo.rotateX(Math.PI * 0.5);
        for (let c = 0; c < 2; c++) {
            const collar = makeMesh(`condenser_collar_${c + 1}`, collarGeo, matBrass);
            collar.position.set(0.86 * S, L.deckTopY + (0.94 + c * 0.24) * S, -0.48 * S);
            condenserGroup.add(collar);
        }
        collarGeo.dispose();

        const steamBridgeGeo = makeTaperedTube([
            [0.36 * S, L.drumBotY + 0.42 * S, -0.40 * S],
            [0.52 * S, L.drumBotY + 0.46 * S, -0.58 * S],
            [0.86 * S, L.drumBotY + 0.44 * S, -0.48 * S]
        ], 0.062 * S, 12, 10);
        condenserGroup.add(makeMesh('condenser_steam_bridge', steamBridgeGeo, matCopper));
        steamBridgeGeo.dispose();

        const tankPipeGeo = makeTaperedTube([
            [0.46 * S, L.deckTopY + 1.14 * S, -0.62 * S],
            [0.64 * S, L.deckTopY + 1.24 * S, -0.56 * S],
            [0.86 * S, L.deckTopY + 1.18 * S, -0.48 * S]
        ], 0.048 * S, 10, 8);
        condenserGroup.add(makeMesh('separator_link_pipe', tankPipeGeo, matTrim));
        tankPipeGeo.dispose();

        makeStrutBetween(
            'condenser_brace_strut',
            [0.86 * S, L.deckTopY + 0.36 * S, -0.32 * S],
            [0.88 * S, L.deckTopY + 0.34 * S, -0.10 * S],
            0.036 * S, matTrim, { embed: 0.02 * S, radialSeg: 8, parent: condenserGroup }
        );

        const stackGlowGeo = new THREE.TorusGeometry(L.rStackMain * 0.86, 0.020 * S, 8, 18);
        stackGlowGeo.rotateX(Math.PI * 0.5);
        const stackGlow = makeMesh('condenser_vent_ring_glow', stackGlowGeo, matGlow, false);
        stackGlow.position.set(0.86 * S, L.deckTopY + 1.82 * S, -0.48 * S);
        condenserGroup.add(stackGlow);
        stackGlowGeo.dispose();
    }

    // 8. Optional Front-Right Manual Relief Valve & Brass Drive Gear (Structure Knob)
    if (hasValveWheel) {
        const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', coreGroup, [0.92 * S, L.deckTopY + 0.24 * S, 0.34 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rGear, L.rGear * 0.78, 0.46), 0.075 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }));
        gearPivot.add(markNamedPart(makeMesh('relief_drive_gear', cogGeo, matBrass)));
        cogGeo.dispose();

        const valveRimGeo = new THREE.TorusGeometry(L.rGear * 0.72, 0.022 * S, 8, 18);
        const valveRim = makeMesh('relief_valve_rim', valveRimGeo, matCopper);
        valveRim.position.set(0, 0, 0.095 * S);
        gearPivot.add(valveRim);
        valveRimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rGear * 1.38, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.5);
        const sp1 = makeMesh('relief_valve_spoke_1', spokeGeo, matTrim);
        sp1.position.set(0, 0, 0.095 * S);
        const sp2 = makeMesh('relief_valve_spoke_2', spokeGeo, matTrim);
        sp2.position.set(0, 0, 0.095 * S);
        sp2.rotation.z = Math.PI * 0.5;
        gearPivot.add(sp1, sp2);
        spokeGeo.dispose();

        const stemGeo = makeLatheProfile([[0, -0.08 * S], [0.055 * S, -0.08 * S], [0.055 * S, 0.12 * S], [0, 0.13 * S]], 12);
        stemGeo.rotateX(Math.PI * 0.5);
        gearPivot.add(makeMesh('relief_valve_hub', stemGeo, matTrim));
        stemGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.genX - L.genW * 0.5 - 0.25 * S, L.portY, L.genZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [1.35 * S, L.portY, 0.04 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [0, L.drumTopY + 0.04 * S, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster', 'vfx_trail'] });

    addAutoCollider(coreGroup, { name: 'col_plant_core', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(genGroup, { name: 'col_generator_bay', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (condenserGroup) {
        addAutoCollider(condenserGroup, { name: 'col_condenser_stacks', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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