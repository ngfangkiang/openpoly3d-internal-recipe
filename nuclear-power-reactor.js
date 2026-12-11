// Asset: nuclear_power_reactor | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'nuclear_power_reactor',
    name: 'Nuclear Power Reactor',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['nuclear', 'reactor', 'power', 'fission', 'factory', 'machinery', 'industrial', 'energy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_slate', options: ['industrial_slate', 'hazard_amber', 'clean_fission'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coolingFins: { type: 'number', group: 'proportion', default: 8, min: 4, max: 12, step: 2 },
        hasControlRodGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Fission Core', values: { colorway: 'industrial_slate', accentColor: '', coolingFins: 8, hasControlRodGantry: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Micro-Reactor', values: { colorway: 'clean_fission', accentColor: '', coolingFins: 4, hasControlRodGantry: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 12-Fin Reactor', values: { colorway: 'hazard_amber', accentColor: '', coolingFins: 12, hasControlRodGantry: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Cherenkov Active', values: { colorway: 'industrial_slate', accentColor: '#00E5FF', coolingFins: 10, hasControlRodGantry: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low-Profile Dome Core', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', coolingFins: 6, hasControlRodGantry: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cooling_tower_unit', 'steam_turbine_generator', 'reactor_control_console', 'spent_fuel_cask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_slate', 'hazard_amber', 'clean_fission'], 'industrial_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coolingFins = clampInt(options.coolingFins, 4, 12, 8);
    const hasControlRodGantry = options.hasControlRodGantry !== undefined ? Boolean(options.hasControlRodGantry) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coolingFins, hasControlRodGantry, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        industrial_slate: {
            armor: '#525964',
            housing: '#3A414A',
            trim: '#D4A24C',
            rotor: '#B8C4D0',
            base: '#2E333B',
            core: '#00E5FF',
            beacon: '#FF9E2C'
        },
        hazard_amber: {
            armor: '#C88428',
            housing: '#363C44',
            trim: '#E2B448',
            rotor: '#C6D0DA',
            base: '#262B32',
            core: '#FF9E2C',
            beacon: '#FF3B6B'
        },
        clean_fission: {
            armor: '#DCE4EC',
            housing: '#3E4A56',
            trim: '#2F6FD6',
            rotor: '#B8C4D0',
            base: '#2D343C',
            core: '#00E5FF',
            beacon: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_slate;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        coolingFins,
        hasControlRodGantry,
        baseH: 0.22 * S,
        rBase: 1.18 * S,
        vesselBotY: 0.20 * S,
        rVessel: 0.56 * S,
        rGlass: 0.44 * S,
        rCore: 0.22 * S,
        lowerCollarTopY: 0.72 * S,
        glassBotY: 0.70 * S,
        glassTopY: 1.38 * S,
        coreMidY: 1.04 * S,
        upperCollarBotY: 1.36 * S,
        upperCollarTopY: 1.62 * S,
        domeTopY: 1.92 * S,
        ringY: 1.04 * S,
        rRing: 0.62 * S,
        gantryTopY: 2.34 * S,
        pumpX: 0.86 * S,
        pumpY: 0.56 * S,
        pumpZ: 0.14 * S,
        rGear: 0.24 * S,
        consoleX: -0.78 * S,
        consoleZ: 0.56 * S,
        rGauge: 0.11 * S,
        portY: 0.54 * S,
        portX: 1.24 * S
    });

    const matBase = makeMat('mat_reactor_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matArmor = makeMat('mat_reactor_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.34, hdrMetalness: 0.68, microKind: 'panel_lines'
    });
    const matHousing = makeMat('mat_reactor_housing', 'metal_hardware', {
        color: pal.housing, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_reactor_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.86
    });
    const matRotorY = makeMat('mat_reactor_rotor_y', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGearZ = makeMat('mat_reactor_gear_z', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_reactor_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_reactor_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.48,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.48,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_reactor_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.12, metalness: 0.08,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.50
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_slate;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_reactor_armor) matByName.mat_reactor_armor.color.set(p.armor);
        if (matByName.mat_reactor_housing) matByName.mat_reactor_housing.color.set(p.housing);
        if (matByName.mat_reactor_trim) matByName.mat_reactor_trim.color.set(p.trim);
        if (matByName.mat_reactor_rotor_y) matByName.mat_reactor_rotor_y.color.set(p.rotor);
        if (matByName.mat_reactor_gear_z) matByName.mat_reactor_gear_z.color.set(p.trim);
        if (matByName.mat_reactor_base) matByName.mat_reactor_base.color.set(p.base);
        if (matByName.mat_reactor_core) {
            matByName.mat_reactor_core.color.set(cHex);
            setDayEmissive(matByName.mat_reactor_core, cHex, 0.48);
            setNightEmissive(matByName.mat_reactor_core, cHex, 1.65);
        }
        if (matByName.mat_reactor_beacon) {
            matByName.mat_reactor_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_reactor_beacon, p.beacon, 0.25);
            setNightEmissive(matByName.mat_reactor_beacon, p.beacon, 1.50);
        }
    });

    // 1. Octagonal Concrete Containment Plinth
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rBase, Math.sin(a) * L.rBase]);
    }
    const baseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.baseH, 0.028 * S, { axis: 'y', bevelSegments: 2 }));
    const basePlinth = markNamedPart(makeMesh('reactor_concrete_plinth', baseGeo, matBase));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);
    baseGeo.dispose();

    const stepPts = octPts.map(([x, z]) => [x * 0.84, z * 0.84]);
    const stepGeo = makeBeveledExtrude(stepPts, 0.06 * S, 0.014 * S, { axis: 'y', bevelSegments: 1 });
    const baseStep = makeMesh('reactor_plinth_collar', stepGeo, matHousing);
    baseStep.position.set(0, L.baseH + 0.025 * S, 0);
    animGroup.add(baseStep);
    stepGeo.dispose();

    const anchorGeo = makeRoundedBox(0.14 * S, 0.08 * S, 0.14 * S, 0.016 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const pad = makeMesh(`reactor_plinth_anchor_${i + 1}`, anchorGeo, matHousing);
        pad.position.set(Math.cos(a) * (L.rBase * 0.84), L.baseH + 0.03 * S, Math.sin(a) * (L.rBase * 0.84));
        pad.rotation.y = -a;
        animGroup.add(pad);
    }
    anchorGeo.dispose();

    // 2. Stepped Pressure Vessel (Lower Containment & Upper Crown)
    const segLathe = lodSeg(24, 14);
    const lowerVesselGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.vesselBotY],
        [L.rVessel * 1.12, L.vesselBotY],
        [L.rVessel * 1.14, L.vesselBotY + 0.10 * S],
        [L.rVessel * 1.02, L.vesselBotY + 0.14 * S],
        [L.rVessel * 0.98, L.lowerCollarTopY - 0.10 * S],
        [L.rVessel * 1.08, L.lowerCollarTopY - 0.06 * S],
        [L.rVessel * 1.08, L.lowerCollarTopY],
        [L.rGlass * 0.94, L.lowerCollarTopY + 0.02 * S],
        [0, L.lowerCollarTopY + 0.02 * S]
    ], segLathe));
    const lowerVessel = markNamedPart(makeMesh('reactor_vessel_lower', lowerVesselGeo, matArmor));
    animGroup.add(lowerVessel);
    lowerVesselGeo.dispose();

    const upperVesselGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.upperCollarBotY - 0.02 * S],
        [L.rGlass * 0.94, L.upperCollarBotY - 0.02 * S],
        [L.rVessel * 1.06, L.upperCollarBotY],
        [L.rVessel * 1.06, L.upperCollarBotY + 0.08 * S],
        [L.rVessel * 0.94, L.upperCollarBotY + 0.12 * S],
        [L.rVessel * 0.88, L.upperCollarTopY],
        [L.rVessel * 0.68, L.domeTopY - 0.12 * S],
        [L.rVessel * 0.36, L.domeTopY - 0.02 * S],
        [0, L.domeTopY]
    ], segLathe));
    const upperVessel = markNamedPart(makeMesh('reactor_vessel_crown', upperVesselGeo, matArmor));
    animGroup.add(upperVessel);
    upperVesselGeo.dispose();

    // Watertight Containment Glass Window Sleeve
    const glassGeo = makeLatheProfile([
        [0, L.glassBotY],
        [L.rGlass, L.glassBotY],
        [L.rGlass, L.glassTopY],
        [0, L.glassTopY]
    ], segLathe);
    const glassSleeve = markNamedPart(makeMesh('reactor_containment_glass', glassGeo, matGlass, false));
    animGroup.add(glassSleeve);
    glassGeo.dispose();

    // 4 Heavy Vertical Containment Tie-Columns Bridging Lower & Upper Vessel
    const pillarGeo = makeRoundedBox(0.085 * S, (L.upperCollarBotY - L.lowerCollarTopY) + 0.10 * S, 0.11 * S, 0.016 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const pillar = makeMesh(`reactor_tie_column_${i + 1}`, pillarGeo, matHousing);
        pillar.position.set(Math.cos(a) * (L.rVessel * 0.90), L.coreMidY, Math.sin(a) * (L.rVessel * 0.90));
        pillar.rotation.y = -a + Math.PI * 0.5;
        animGroup.add(pillar);
    }
    pillarGeo.dispose();

    // 3. Radial Cooling Fins (Proportional Knob)
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.36 * S, 0.16 * S, 0.010 * S, 1, 2.4));
    for (let i = 0; i < L.coolingFins; i++) {
        const a = (i / L.coolingFins) * Math.PI * 2;
        const fin = makeMesh(`reactor_cooling_fin_${i + 1}`, finGeo, matHousing);
        fin.position.set(Math.cos(a) * (L.rVessel * 1.02), L.vesselBotY + 0.30 * S, Math.sin(a) * (L.rVessel * 1.02));
        fin.rotation.y = -a + Math.PI * 0.5;
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Flange Bolts on Lower & Upper Vessel Collars
    const boltGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.044 * S, 0.008 * S, 1, 2.6);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const bBot = makeMesh(`reactor_bolt_lower_${i + 1}`, boltGeo, matTrim);
        bBot.position.set(Math.cos(a) * (L.rVessel * 1.01), L.lowerCollarTopY + 0.014 * S, Math.sin(a) * (L.rVessel * 1.01));
        bBot.rotation.y = -a;
        const bTop = makeMesh(`reactor_bolt_upper_${i + 1}`, boltGeo, matTrim);
        bTop.position.set(Math.cos(a) * (L.rVessel * 0.98), L.upperCollarBotY + 0.088 * S, Math.sin(a) * (L.rVessel * 0.98));
        bTop.rotation.y = -a;
        animGroup.add(bBot, bTop);
    }
    boltGeo.dispose();

    // 4. Energy Core Pivot (Floating/Pulsing Cherenkov Fuel Rod Bundle)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreMidY, 0], {
        role: 'energy_core', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [-0.04 * S, 0.04 * S] },
        idleMotion: { bobAmpMeters: 0.025 * S, bobHz: 0.8 }
    }));
    const centralRodGeo = makeLatheProfile([
        [0, -0.28 * S], [0.095 * S, -0.28 * S], [0.115 * S, -0.18 * S],
        [0.115 * S, 0.18 * S], [0.095 * S, 0.28 * S], [0, 0.28 * S]
    ], 12);
    corePivot.add(markNamedPart(makeMesh('reactor_fission_core', centralRodGeo, matCore, false)));
    centralRodGeo.dispose();

    const fuelRodGeo = makeLatheProfile([
        [0, -0.24 * S], [0.036 * S, -0.24 * S], [0.036 * S, 0.24 * S], [0, 0.24 * S]
    ], 8);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const rod = makeMesh(`reactor_fuel_rod_${i + 1}`, fuelRodGeo, matCore, false);
        rod.position.set(Math.cos(a) * (L.rCore * 0.82), 0, Math.sin(a) * (L.rCore * 0.82));
        corePivot.add(rod);
    }
    fuelRodGeo.dispose();

    const coreCapGeo = makeLatheProfile([
        [0, -0.025 * S], [L.rCore * 1.12, -0.025 * S], [L.rCore * 1.12, 0.025 * S], [0, 0.025 * S]
    ], 14);
    for (const sy of [-1, 1]) {
        const cap = makeMesh(`reactor_core_plate_${sy > 0 ? 'top' : 'bot'}`, coreCapGeo, matHousing);
        cap.position.set(0, sy * 0.24 * S, 0);
        corePivot.add(cap);
    }
    coreCapGeo.dispose();

    // 5. Concentric Inner Impeller Rotor (Y-Axis Continuous Spin)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.coreMidY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const impellerRingGeo = new THREE.TorusGeometry(L.rCore * 1.38, 0.024 * S, 8, 20);
    impellerRingGeo.rotateX(Math.PI * 0.5);
    for (const sy of [-1, 1]) {
        const rMesh = makeMesh(`reactor_impeller_ring_${sy > 0 ? 'top' : 'bot'}`, impellerRingGeo, matRotorY);
        rMesh.position.set(0, sy * 0.14 * S, 0);
        rotorPivot.add(rMesh);
    }
    impellerRingGeo.dispose();

    const bladeGeo = makeRoundedBox(0.028 * S, 0.28 * S, 0.075 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const blade = makeMesh(`reactor_impeller_vane_${i + 1}`, bladeGeo, matRotorY);
        blade.position.set(Math.cos(a) * (L.rCore * 1.38), 0, Math.sin(a) * (L.rCore * 1.38));
        blade.rotation.y = -a + 0.35;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // 6. Outer Counter-Rotating Magnetic Containment Ring (Y-Axis Continuous Spin)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ringY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerTorusGeo = new THREE.TorusGeometry(L.rRing, 0.036 * S, 10, 24);
    outerTorusGeo.rotateX(Math.PI * 0.5);
    ringOuterPivot.add(markNamedPart(makeMesh('reactor_magnetic_ring', outerTorusGeo, matRotorY)));
    outerTorusGeo.dispose();

    const coilGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.095 * S, 0.016 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const coil = makeMesh(`reactor_ring_coil_${i + 1}`, coilGeo, matRotorY);
        coil.position.set(Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing);
        coil.rotation.y = -a + Math.PI * 0.5;
        ringOuterPivot.add(coil);
    }
    coilGeo.dispose();

    // 7. Asymmetric Side Coolant Pump Skid (+X Side) + Spinning Flywheel Gear (Z-Axis)
    const pumpBody = markNamedPart(makeMesh('reactor_coolant_pump', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.58 * S, 0.44 * S, 0.032 * S, 2, 2.5)), matHousing));
    pumpBody.position.set(L.pumpX, L.baseH + 0.28 * S, L.pumpZ);
    animGroup.add(pumpBody);

    const pipeUpperGeo = makeTaperedTube([
        [L.rVessel * 0.92, L.lowerCollarTopY - 0.16 * S, L.pumpZ],
        [L.rVessel * 1.18, L.lowerCollarTopY - 0.12 * S, L.pumpZ],
        [L.pumpX, L.baseH + 0.54 * S, L.pumpZ]
    ], 0.072 * S, 12, 10);
    animGroup.add(makeMesh('reactor_coolant_pipe_upper', pipeUpperGeo, matArmor));
    pipeUpperGeo.dispose();

    const pipeLowerGeo = makeTaperedTube([
        [L.rVessel * 0.90, L.baseH + 0.16 * S, L.pumpZ - 0.12 * S],
        [L.pumpX - 0.14 * S, L.baseH + 0.16 * S, L.pumpZ - 0.12 * S],
        [L.pumpX, L.baseH + 0.22 * S, L.pumpZ - 0.06 * S]
    ], 0.064 * S, 10, 10);
    animGroup.add(makeMesh('reactor_coolant_pipe_lower', pipeLowerGeo, matHousing));
    pipeLowerGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.pumpX, L.pumpY, L.pumpZ + 0.28 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pumpCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rGear, L.rGear * 0.78, 0.46), 0.075 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('reactor_pump_gear', pumpCogGeo, matGearZ)));
    pumpCogGeo.dispose();

    const pumpHubGeo = makeLatheProfile([[0, -0.06 * S], [0.085 * S, -0.06 * S], [0.085 * S, 0.06 * S], [0, 0.06 * S]], 12);
    pumpHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('reactor_pump_hub', pumpHubGeo, matHousing));
    pumpHubGeo.dispose();

    // Circular Pressure Gauge Mounted on Upper Pump Housing
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.055 * S], [L.rGauge, 0.065 * S], [0, 0.065 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('reactor_pressure_gauge_housing', gaugeBodyGeo, matTrim));
    gaugeBody.position.set(L.pumpX, L.baseH + 0.64 * S, L.pumpZ + 0.06 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGauge = makeCanvasDecal('mat_reactor_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.35, Math.PI * 0.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = coreHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.45);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.20,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('reactor_gauge_face', gaugeBody, matGauge, [L.rGauge * 1.68, L.rGauge * 1.68], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 8. Asymmetric Telemetry Control Console (-X / +Z Front-Left)
    const consoleBody = markNamedPart(makeMesh('reactor_control_console', bakeConvexEdgeHighlight(makeRecessedPanel(0.46 * S, 0.76 * S, 0.34 * S, 0.048 * S, 0.025 * S, 0.014 * S, { face: '+z' })), matHousing));
    consoleBody.position.set(L.consoleX, L.baseH + 0.37 * S, L.consoleZ);
    animGroup.add(consoleBody);

    const matScreen = makeCanvasDecal('mat_reactor_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D141C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E3A4C';
        ctx2d.lineWidth = 3;
        for (let g = 1; g < 6; g++) {
            ctx2d.beginPath(); ctx2d.moveTo(0, (h / 6) * g); ctx2d.lineTo(w, (h / 6) * g); ctx2d.stroke();
        }
        ctx2d.fillStyle = coreHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('CORE NOMINAL', 24, 56, w - 48);
        ctx2d.strokeStyle = coreHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(24, h * 0.52);
        ctx2d.lineTo(w * 0.28, h * 0.44);
        ctx2d.lineTo(w * 0.48, h * 0.62);
        ctx2d.lineTo(w * 0.72, h * 0.32);
        ctx2d.lineTo(w - 24, h * 0.42);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(24, h * 0.74, w * 0.62, 26);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('OUTPUT: 980 MW', 24, h * 0.90, w - 48);
    }, {
        width: 512, height: 512, transparent: false,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.35
    });
    mountSurfaceDecal('reactor_telemetry_screen', consoleBody, matScreen, [0.34 * S, 0.38 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.025 * S, offsetUV: [0, 0.12 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const eStopBtn = makeMesh('reactor_estop_button', new THREE.SphereGeometry(0.042 * S, 10, 8), matBeacon, false);
    eStopBtn.position.set(L.consoleX + 0.11 * S, L.baseH + 0.76 * S, L.consoleZ + 0.04 * S);
    animGroup.add(eStopBtn);

    const consoleConduitGeo = makeTaperedTube([
        [L.consoleX + 0.14 * S, L.baseH + 0.18 * S, L.consoleZ - 0.12 * S],
        [-L.rVessel * 0.65, L.baseH + 0.16 * S, L.rVessel * 0.55]
    ], 0.045 * S, 8, 8);
    animGroup.add(makeMesh('reactor_console_conduit', consoleConduitGeo, matHousing));
    consoleConduitGeo.dispose();

    // 9. Rear Exhaust Transformer Bank (-Z Back-3/4 Polish) + Radiation Placard
    const rearBank = markNamedPart(makeMesh('reactor_rear_transformer', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.62 * S, 0.34 * S, 0.028 * S, 2, 2.5)), matHousing));
    rearBank.position.set(0, L.baseH + 0.30 * S, -0.78 * S);
    animGroup.add(rearBank);

    const rearRibGeo = makeRoundedBox(0.045 * S, 0.46 * S, 0.09 * S, 0.008 * S, 1, 2.5);
    for (let i = -2; i <= 2; i++) {
        const rib = makeMesh(`reactor_rear_rib_${i + 3}`, rearRibGeo, matArmor);
        rib.position.set(i * 0.14 * S, L.baseH + 0.30 * S, -0.96 * S);
        animGroup.add(rib);
    }
    rearRibGeo.dispose();

    const rearDuctGeo = makeTaperedTube([
        [-0.22 * S, L.baseH + 0.58 * S, -0.74 * S],
        [-0.22 * S, L.lowerCollarTopY + 0.04 * S, -0.62 * S],
        [-0.18 * S, L.lowerCollarTopY - 0.08 * S, -L.rVessel * 0.86]
    ], 0.062 * S, 10, 10);
    const rearDuctL = makeMesh('reactor_rear_duct_l', rearDuctGeo, matArmor);
    const rearDuctR = makeMesh('reactor_rear_duct_r', rearDuctGeo, matArmor);
    rearDuctR.position.x = 0.44 * S;
    animGroup.add(rearDuctL, rearDuctR);
    rearDuctGeo.dispose();

    const placardPlate = makeMesh('reactor_hazard_plate', makeRoundedBox(0.36 * S, 0.24 * S, 0.03 * S, 0.006 * S, 1, 2.5), matTrim);
    placardPlate.position.set(0, L.baseH + 0.44 * S, 0.62 * S);
    animGroup.add(placardPlate);

    const matHazard = makeCanvasDecal('mat_reactor_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E6B422';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#181C24';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#181C24';
        const cx = w * 0.28;
        const cy = h * 0.50;
        for (let k = 0; k < 3; k++) {
            const a0 = k * ((Math.PI * 2) / 3) - Math.PI * 0.5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.arc(cx, cy, h * 0.30, a0 - 0.48, a0 + 0.48);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E6B422';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, h * 0.09, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, h * 0.05, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('FISSION', w * 0.52, h * 0.44, w * 0.42);
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('UNIT-01', w * 0.52, h * 0.72, w * 0.42);
    }, { width: 512, height: 320, transparent: false });
    mountSurfaceDecal('reactor_hazard_placard', placardPlate, matHazard, [0.32 * S, 0.20 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 10. Flanged Coolant Pipe Ports (Left & Right Sockets)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.17 * S, 0], [0.17 * S, 0.045 * S], [0.13 * S, 0.045 * S], [0.13 * S, 0.22 * S], [0, 0.22 * S]
    ], 14);
    const portR = makeMesh('reactor_pipe_port_r', flangeGeo, matHousing);
    portR.rotation.z = Math.PI * 0.5;
    portR.position.set(-L.rVessel * 0.96, L.portY, 0);
    const portL = makeMesh('reactor_pipe_port_l', flangeGeo, matHousing);
    portL.rotation.z = -Math.PI * 0.5;
    portL.position.set(L.pumpX + 0.18 * S, L.portY, L.pumpZ);
    animGroup.add(portR, portL);
    flangeGeo.dispose();

    // 11. Optional Upper Control-Rod Drive Gantry (Structure Knob)
    if (L.hasControlRodGantry) {
        const gantryRingGeo = new THREE.TorusGeometry(0.46 * S, 0.038 * S, 10, 22);
        gantryRingGeo.rotateX(Math.PI * 0.5);
        const gantryRing = markNamedPart(makeMesh('reactor_gantry_ring', gantryRingGeo, matTrim));
        gantryRing.position.set(0, L.gantryTopY, 0);
        animGroup.add(gantryRing);
        gantryRingGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            makeStrutBetween(
                `reactor_gantry_strut_${i + 1}`,
                [Math.cos(a) * (L.rVessel * 0.78), L.upperCollarTopY - 0.02 * S, Math.sin(a) * (L.rVessel * 0.78)],
                [Math.cos(a) * (0.46 * S), L.gantryTopY, Math.sin(a) * (0.46 * S)],
                0.034 * S,
                matHousing,
                { embed: 0.025 * S, parent: animGroup }
            );
        }

        const driveRodGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.052 * S, 0.42 * S], [0.068 * S, 0.45 * S], [0.068 * S, 0.52 * S], [0, 0.52 * S]
        ], 10);
        const driveOffsets = [[0, 0], [0.19 * S, 0], [-0.19 * S, 0], [0, 0.19 * S], [0, -0.19 * S]];
        for (const [idx, [dx, dz]] of driveOffsets.entries()) {
            const rod = makeMesh(`reactor_control_rod_drive_${idx + 1}`, driveRodGeo, idx === 0 ? matTrim : matHousing);
            rod.position.set(dx, L.domeTopY - 0.08 * S, dz);
            animGroup.add(rod);
        }
        driveRodGeo.dispose();

        // Asymmetric Top Warning Beacon Mast
        makeStrutBetween(
            'reactor_beacon_mast',
            [0.34 * S, L.gantryTopY, -0.32 * S],
            [0.34 * S, L.gantryTopY + 0.24 * S, -0.32 * S],
            0.026 * S,
            matHousing,
            { embed: 0.02 * S, parent: animGroup }
        );
        const topBeacon = markNamedPart(makeMesh('reactor_warning_beacon', new THREE.SphereGeometry(0.068 * S, 12, 10), matBeacon, false));
        topBeacon.position.set(0.34 * S, L.gantryTopY + 0.28 * S, -0.32 * S);
        animGroup.add(topBeacon);
    } else {
        const capGeo = makeLatheProfile([
            [0, L.domeTopY - 0.04 * S], [0.22 * S, L.domeTopY - 0.04 * S],
            [0.18 * S, L.domeTopY + 0.12 * S], [0, L.domeTopY + 0.16 * S]
        ], 14);
        animGroup.add(makeMesh('reactor_compact_cap', capGeo, matTrim));
        capGeo.dispose();
    }

    // 12. Standard Pipe Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.rVessel * 0.96 - 0.22 * S, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.pumpX + 0.40 * S, L.portY, L.pumpZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', animGroup, [0, L.hasControlRodGantry ? L.gantryTopY + 0.12 * S : L.domeTopY + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(basePlinth, { name: 'col_reactor_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([lowerVessel, upperVessel], { name: 'col_reactor_vessel', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(pumpBody, { name: 'col_reactor_pump', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(consoleBody, { name: 'col_reactor_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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