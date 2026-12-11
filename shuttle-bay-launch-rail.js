// Asset: shuttle_bay_launch_rail | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Electromagnetic hangar catapult rail with prismatic launch sled, rotary drive drum, hydraulic blast deflector & telemetry pylon.

export const meta = {
    id: 'shuttle_bay_launch_rail',
    name: 'Shuttle Bay Launch Rail',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'prismatic_launch_sled', 'pipe_ports', 'blast_deflector'],
    sceneTags: ['space', 'shuttle', 'hangar', 'launch_rail', 'catapult', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'industrial_hazard', 'stealth_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railLength: { type: 'number', group: 'proportion', default: 3.6, min: 2.8, max: 4.4, step: 0.4 },
        hasBlastDeflector: { type: 'boolean', group: 'structure', default: true },
        hasTelemetryPylon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Hangar Catapult', values: { colorway: 'orbital_white', accentColor: '', railLength: 3.6, hasBlastDeflector: true, hasTelemetryPylon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Shuttle Track', values: { colorway: 'industrial_hazard', accentColor: '', railLength: 2.8, hasBlastDeflector: false, hasTelemetryPylon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Dreadnought Rail', values: { colorway: 'stealth_cobalt', accentColor: '', railLength: 4.4, hasBlastDeflector: true, hasTelemetryPylon: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Launch Sequence', values: { colorway: 'orbital_white', accentColor: '#00E5FF', railLength: 4.0, hasBlastDeflector: true, hasTelemetryPylon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hazard Deck Catapult', values: { colorway: 'industrial_hazard', accentColor: '#FF9E2C', railLength: 3.2, hasBlastDeflector: true, hasTelemetryPylon: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_shuttle_craft', 'hangar_fuel_umbilical', 'space_bay_blast_door', 'cargo_loader_mech'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'industrial_hazard', 'stealth_cobalt'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railLength = clamp(options.railLength, 2.8, 4.4, 3.6);
    const hasBlastDeflector = options.hasBlastDeflector !== undefined ? Boolean(options.hasBlastDeflector) : true;
    const hasTelemetryPylon = options.hasTelemetryPylon !== undefined ? Boolean(options.hasTelemetryPylon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, railLength, hasBlastDeflector, hasTelemetryPylon, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { armor: '#DCE4EC', frame: '#3A414A', deck: '#262B34', rail: '#B8C4D0', rotor: '#D4A24C', glow: '#00E5FF' },
        industrial_hazard: { armor: '#E09F2D', frame: '#323842', deck: '#23272E', rail: '#C4CDD6', rotor: '#D4A24C', glow: '#FF9E2C' },
        stealth_cobalt: { armor: '#2E4A6B', frame: '#282E38', deck: '#1E222A', rail: '#A8B8C8', rotor: '#B8C4D0', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const len = railLength * S;
    const halfLen = len * 0.5;
    const coilCount = clampInt(Math.round(railLength * 1.25), 4, 6, 5);

    const L = strictLayout({
        S, len, halfLen, coilCount,
        deckW: 1.72 * S, deckH: 0.16 * S,
        curbW: 0.24 * S, curbH: 0.10 * S,
        railGauge: 0.50 * S, railW: 0.11 * S, railH: 0.14 * S,
        railTopY: 0.30 * S,
        trenchW: 0.72 * S,
        rearHousingW: 1.22 * S, rearHousingH: 0.56 * S, rearHousingD: 0.62 * S,
        rearDriveZ: -halfLen + 0.38 * S,
        driveAxleY: 0.44 * S,
        rDriveGear: 0.28 * S,
        sledRestZ: -halfLen + 1.08 * S,
        sledTravel: Math.max(0.95 * S, len - 1.75 * S),
        deflectorHingeZ: -halfLen + 0.80 * S,
        deflectorHingeY: 0.20 * S,
        pylonX: -0.96 * S,
        pylonZ: -halfLen + 0.68 * S,
        pylonH: 1.18 * S,
        rGauge: 0.11 * S
    });

    const matDeck = makeMat('mat_rail_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_rail_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.36,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_rail_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matRail = makeMat('mat_rail_steel', 'metal_hardware', {
        color: pal.rail, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotorX = makeMat('mat_rail_rotor_x', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotorY = makeMat('mat_rail_rotor_y', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_rail_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_rail_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rail_armor) matByName.mat_rail_armor.color.set(p.armor);
        if (matByName.mat_rail_frame) matByName.mat_rail_frame.color.set(p.frame);
        if (matByName.mat_rail_deck) matByName.mat_rail_deck.color.set(p.deck);
        if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.rail);
        if (matByName.mat_rail_rotor_x) matByName.mat_rail_rotor_x.color.set(p.rotor);
        if (matByName.mat_rail_rotor_y) matByName.mat_rail_rotor_y.color.set(p.rotor);
        if (matByName.mat_rail_emissive) {
            matByName.mat_rail_emissive.color.set(g);
            setDayEmissive(matByName.mat_rail_emissive, g, 0.30);
            setNightEmissive(matByName.mat_rail_emissive, g, 1.55);
        }
    });

    const basePlinth = markNamedPart(makeMesh(
        'rail_deck_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.len, 0.03 * S, 2, 2.45)),
        matDeck
    ));
    basePlinth.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(basePlinth);

    const trenchLen = L.len - 0.88 * S;
    const trench = markNamedPart(makeMesh(
        'rail_magnetic_trench',
        makeRecessedPanel(L.trenchW, 0.06 * S, trenchLen, 0.06 * S, 0.038 * S, 0.008 * S, { upAxis: '+y' }),
        matFrame
    ));
    trench.position.set(0, L.deckH + 0.015 * S, 0.24 * S);
    animGroup.add(trench);

    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, L.len - 0.14 * S, 0.022 * S, 2, 2.45));
    for (const sx of [-1, 1]) {
        const curb = markNamedPart(makeMesh(`rail_side_curb_${sx > 0 ? 'l' : 'r'}`, curbGeo, matArmor));
        curb.position.set(sx * (L.deckW * 0.5 - L.curbW * 0.5 - 0.03 * S), L.deckH + L.curbH * 0.5 - 0.01 * S, 0);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    const railBeamLen = L.len - 0.58 * S;
    const railBaseGeo = makeRoundedBox(L.railW, L.railH, railBeamLen, 0.016 * S, 2, 2.5);
    const railCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW * 0.72, 0.042 * S, railBeamLen - 0.04 * S, 0.010 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const railBase = markNamedPart(makeMesh(`rail_guide_beam_${tag}`, railBaseGeo, matFrame));
        railBase.position.set(sx * L.railGauge, L.deckH + L.railH * 0.5 - 0.012 * S, 0.18 * S);
        const railCap = makeMesh(`rail_guide_cap_${tag}`, railCapGeo, matRail);
        railCap.position.set(sx * L.railGauge, L.deckH + L.railH + 0.006 * S, 0.18 * S);
        animGroup.add(railBase, railCap);
    }
    railBaseGeo.dispose();
    railCapGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.22 * S, 0.024 * S, 2, 2.4));
    const bumperPadGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.045 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bumper = markNamedPart(makeMesh(`rail_fwd_bumper_${tag}`, bumperGeo, matArmor));
        bumper.position.set(sx * L.railGauge, L.deckH + 0.11 * S, L.halfLen - 0.16 * S);
        const pad = makeMesh(`rail_fwd_bumper_pad_${tag}`, bumperPadGeo, matGlow, false);
        pad.position.set(sx * L.railGauge, L.deckH + 0.13 * S, L.halfLen - 0.275 * S);
        animGroup.add(bumper, pad);
    }
    bumperGeo.dispose();
    bumperPadGeo.dispose();

    const coilSpanStart = -L.halfLen + 0.96 * S;
    const coilSpanEnd = L.halfLen - 0.42 * S;
    const coilBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.24 * S, 0.022 * S, 2, 2.45));
    const coilCoreGeo = makeRoundedBox(0.055 * S, 0.12 * S, 0.16 * S, 0.010 * S, 1, 2.5);
    for (let i = 0; i < L.coilCount; i++) {
        const t = L.coilCount > 1 ? i / (L.coilCount - 1) : 0.5;
        const cz = coilSpanStart + t * (coilSpanEnd - coilSpanStart);
        for (const sx of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${i + 1}`;
            const coil = makeMesh(`rail_induction_coil_${tag}`, coilBodyGeo, matFrame);
            coil.position.set(sx * (L.railGauge + 0.19 * S), L.deckH + L.curbH + 0.07 * S, cz);
            const core = makeMesh(`rail_coil_emitter_${tag}`, coilCoreGeo, matGlow, false);
            core.position.set(sx * (L.railGauge + 0.095 * S), L.deckH + L.curbH + 0.08 * S, cz);
            animGroup.add(coil, core);
        }
    }
    coilBodyGeo.dispose();
    coilCoreGeo.dispose();

    const chevronGeo = makeRoundedBox(0.32 * S, 0.016 * S, 0.08 * S, 0.004 * S, 1, 2.5);
    for (let c = 0; c < 4; c++) {
        const cz = coilSpanStart + 0.24 * S + c * ((coilSpanEnd - coilSpanStart - 0.32 * S) / 3);
        const strip = makeMesh(`rail_trench_light_${c + 1}`, chevronGeo, matGlow, false);
        strip.position.set(0, L.deckH + 0.018 * S, cz);
        animGroup.add(strip);
    }
    chevronGeo.dispose();

    const driveHousing = markNamedPart(makeMesh(
        'rail_drive_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rearHousingW, L.rearHousingH, L.rearHousingD, 0.04 * S, 2, 2.5)),
        matArmor
    ));
    driveHousing.position.set(0, L.deckH + L.rearHousingH * 0.5 - 0.015 * S, L.rearDriveZ);
    animGroup.add(driveHousing);

    const rearFinGeo = makeRoundedBox(0.84 * S, 0.036 * S, 0.08 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`rail_rear_cooler_fin_${f + 1}`, rearFinGeo, matFrame);
        fin.position.set(0, L.deckH + 0.12 * S + f * 0.11 * S, L.rearDriveZ - L.rearHousingD * 0.5 - 0.025 * S);
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.driveAxleY, L.rearDriveZ + 0.26 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rDriveGear, L.rDriveGear * 0.80, 0.46), 0.16 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('rail_winch_cog', cogGeo, matRotorX)));
    cogGeo.dispose();
    const drumHubGeo = makeLatheProfile([[0, -0.22 * S], [0.14 * S, -0.22 * S], [0.14 * S, 0.22 * S], [0, 0.22 * S]], 12);
    drumHubGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('rail_winch_drum_hub', drumHubGeo, matFrame));
    drumHubGeo.dispose();
    const drumCollarGeo = makeLatheProfile([[0, -0.025 * S], [0.19 * S, -0.025 * S], [0.19 * S, 0.025 * S], [0, 0.025 * S]], 12);
    drumCollarGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const collar = makeMesh(`rail_winch_collar_${sx > 0 ? 'l' : 'r'}`, drumCollarGeo, matRail);
        collar.position.set(sx * 0.14 * S, 0, 0);
        gearPivot.add(collar);
    }
    drumCollarGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.04 * S], [0.115 * S, 0.04 * S],
        [0.115 * S, 0.18 * S], [0.08 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    const portA = markNamedPart(makeMesh('rail_power_port_a', flangeGeo, matFrame));
    portA.rotation.z = -Math.PI * 0.5;
    portA.position.set(L.rearHousingW * 0.5 - 0.02 * S, L.driveAxleY, L.rearDriveZ - 0.08 * S);
    const portB = markNamedPart(makeMesh('rail_power_port_b', flangeGeo, matFrame));
    portB.rotation.z = Math.PI * 0.5;
    portB.position.set(-L.rearHousingW * 0.5 + 0.02 * S, L.driveAxleY, L.rearDriveZ - 0.08 * S);
    animGroup.add(portA, portB);
    flangeGeo.dispose();

    const sledPivot = markNamedPart(mountPivotAtLocal('sled_pivot', animGroup, [0, L.railTopY, L.sledRestZ], {
        role: 'launch_sled_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.sledTravel] }, defaultOpenRatio: 0
    }));
    const sledBody = markNamedPart(makeMesh(
        'rail_sled_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.14 * S, 0.72 * S, 0.026 * S, 2, 2.45)),
        matArmor
    ));
    sledBody.position.set(0, 0.06 * S, 0);
    sledPivot.add(sledBody);

    const shoeGeo = makeRoundedBox(0.18 * S, 0.12 * S, 0.56 * S, 0.018 * S, 2, 2.5);
    const cradleArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.18 * S, 0.44 * S, 0.020 * S, 2, 2.45));
    const chockGeo = makeRoundedBox(0.14 * S, 0.11 * S, 0.12 * S, 0.016 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const shoe = makeMesh(`rail_sled_shoe_${tag}`, shoeGeo, matFrame);
        shoe.position.set(sx * L.railGauge, 0.01 * S, 0);
        const arm = makeMesh(`rail_sled_cradle_${tag}`, cradleArmGeo, matRail);
        arm.position.set(sx * 0.34 * S, 0.18 * S, -0.04 * S);
        const chock = makeMesh(`rail_sled_chock_${tag}`, chockGeo, matFrame);
        chock.position.set(sx * 0.24 * S, 0.15 * S, 0.26 * S);
        sledPivot.add(shoe, arm, chock);
    }
    shoeGeo.dispose();
    cradleArmGeo.dispose();
    chockGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', sledPivot, [0, 0.145 * S, 0.02 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const coreRingGeo = new THREE.TorusGeometry(0.12 * S, 0.018 * S, 8, 16);
    coreRingGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('rail_sled_core_ring', coreRingGeo, matFrame));
    coreRingGeo.dispose();
    const coreCellGeo = makeLatheProfile([[0, -0.025 * S], [0.095 * S, -0.025 * S], [0.095 * S, 0.025 * S], [0, 0.025 * S]], 12);
    corePivot.add(makeMesh('rail_sled_capacitor_core', coreCellGeo, matGlow, false));
    coreCellGeo.dispose();

    let deflectorOffset = null;
    if (hasBlastDeflector) {
        const deflectorPivot = markNamedPart(mountPivotAtLocal('deflector_pivot', animGroup, [0, L.deflectorHingeY, L.deflectorHingeZ], {
            role: 'blast_deflector_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
        }));
        deflectorOffset = makeOffsetGroup(deflectorPivot, 'deflector_offset', { rot: [-0.46, 0, 0] });

        const shieldPlate = markNamedPart(makeMesh(
            'rail_blast_deflector_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.68 * S, 0.075 * S, 0.022 * S, 2, 2.45)),
            matArmor
        ));
        shieldPlate.position.set(0, 0.34 * S, 0);
        deflectorOffset.add(shieldPlate);

        const louverGeo = makeRoundedBox(0.76 * S, 0.055 * S, 0.045 * S, 0.008 * S, 1, 2.5);
        for (let r = 0; r < 4; r++) {
            const louver = makeMesh(`rail_deflector_louver_${r + 1}`, louverGeo, matFrame);
            louver.position.set(0, 0.14 * S + r * 0.14 * S, 0.042 * S);
            louver.rotation.x = 0.25;
            deflectorOffset.add(louver);
        }
        louverGeo.dispose();

        const hingePinGeo = makeLatheProfile([[0, -0.48 * S], [0.036 * S, -0.48 * S], [0.036 * S, 0.48 * S], [0, 0.48 * S]], 10);
        hingePinGeo.rotateZ(Math.PI * 0.5);
        deflectorPivot.add(makeMesh('rail_deflector_hinge_pin', hingePinGeo, matRail));
        hingePinGeo.dispose();

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            buildTelescopingPiston(
                `deflector_piston_${tag}`,
                animGroup, [sx * 0.32 * S, L.deckH + 0.12 * S, L.deflectorHingeZ - 0.34 * S],
                deflectorOffset, [sx * 0.32 * S, 0.44 * S, -0.045 * S],
                [0.034 * S, 0.020 * S],
                { cylinder: matFrame, rod: matRail },
                { maxStrokeRatio: 1.55 }
            );
        }
    }

    let pylonGroup = null;
    if (hasTelemetryPylon) {
        pylonGroup = makeGroup('rail_telemetry_pylon_group');
        animGroup.add(pylonGroup);

        const pylonBase = markNamedPart(makeMesh(
            'rail_pylon_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.pylonH, 0.38 * S, 0.03 * S, 2, 2.45)),
            matArmor
        ));
        pylonBase.position.set(L.pylonX, L.pylonH * 0.5, L.pylonZ);
        pylonGroup.add(pylonBase);

        makeStrutBetween('rail_pylon_bridge_strut', [L.pylonX + 0.14 * S, 0.22 * S, L.pylonZ], [-L.deckW * 0.45, 0.22 * S, L.pylonZ], 0.055 * S, matFrame, { embed: 0.03 * S, parent: pylonGroup });

        const consoleHead = markNamedPart(makeMesh(
            'rail_telemetry_console',
            makeRecessedPanel(0.42 * S, 0.34 * S, 0.26 * S, 0.035 * S, 0.035 * S, 0.012 * S, { upAxis: '+z' }),
            matFrame
        ));
        consoleHead.position.set(L.pylonX, L.pylonH * 0.72, L.pylonZ + 0.14 * S);
        pylonGroup.add(consoleHead);

        const matScreen = makeCanvasDecal('mat_rail_telemetry_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0E1726';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 42px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('CATAPULT READY', w * 0.5, h * 0.36, w - 48);
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('COIL 98.4% | LOCK OK', w * 0.5, h * 0.58, w - 48);
            for (let b = 0; b < 6; b++) {
                ctx2d.fillStyle = b < 5 ? glowHex : '#3A414A';
                ctx2d.fillRect(46 + b * 70, h * 0.70, 52, 34);
            }
        }, { width: 512, height: 384, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
        mountSurfaceDecal('rail_telemetry_display', consoleHead, matScreen, [0.33 * S, 0.25 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.032 * S, surfaceOffset: 0.004 * S, parent: pylonGroup
        });

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.pylonX, L.pylonH + 0.10 * S, L.pylonZ], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const mastGeo = makeLatheProfile([[0, -0.10 * S], [0.06 * S, -0.10 * S], [0.048 * S, 0.14 * S], [0, 0.14 * S]], 10);
        rotorPivot.add(makeMesh('rail_radar_mast', mastGeo, matRotorY));
        mastGeo.dispose();
        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.08 * S, 0.07 * S, 0.016 * S, 2, 2.45));
        const radarBar = markNamedPart(makeMesh('rail_radar_array_bar', barGeo, matRotorY));
        radarBar.position.set(0, 0.12 * S, 0);
        rotorPivot.add(radarBar);
        barGeo.dispose();
        const domeGeo = new THREE.SphereGeometry(0.055 * S, 10, 8);
        const beaconDome = makeMesh('rail_pylon_beacon_dome', domeGeo, matGlass, false);
        beaconDome.position.set(0, 0.19 * S, 0);
        const beaconCore = makeMesh('rail_pylon_beacon_core', new THREE.SphereGeometry(0.032 * S, 8, 6), matGlow, false);
        beaconCore.position.set(0, 0.19 * S, 0);
        rotorPivot.add(beaconDome, beaconCore);
        domeGeo.dispose();
    }

    const matStencil = makeCanvasDecal('mat_rail_bay_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#E09F2D';
        for (let s = -2; s < 10; s++) {
            ctx2d.beginPath();
            ctx2d.moveTo(s * 64, 0);
            ctx2d.lineTo(s * 64 + 34, 0);
            ctx2d.lineTo(s * 64 + 10, 44);
            ctx2d.lineTo(s * 64 - 24, 44);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 62px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAY-04 LAUNCH', w * 0.5, h * 0.68, w - 32);
    }, { width: 512, height: 192, transparent: true });
    mountSurfaceDecal('rail_deck_stencil', basePlinth, matStencil, [0.84 * S, 0.28 * S], {
        face: '+y', offsetUV: [0, -(L.halfLen - 0.18 * S)], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const matGauge = makeCanvasDecal('mat_rail_cap_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.30); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('rail_drive_gauge', driveHousing, matGauge, [L.rGauge * 1.80, L.rGauge * 1.80], {
        face: '+x', shape: 'circle', offsetUV: [0.12 * S, 0.06 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.94, 0.014 * S, 8, 16);
    gaugeRimGeo.rotateY(Math.PI * 0.5);
    const gaugeRim = makeMesh('rail_drive_gauge_rim', gaugeRimGeo, matRail);
    gaugeRim.position.set(L.rearHousingW * 0.5 + 0.004 * S, L.deckH + L.rearHousingH * 0.5 + 0.045 * S, L.rearDriveZ + 0.12 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const boltGeo = makeRoundedBox(0.06 * S, 0.036 * S, 0.06 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`rail_deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matRail);
            bolt.position.set(sx * (L.deckW * 0.45), L.deckH + 0.014 * S, sz * (L.halfLen - 0.10 * S));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    addSocket('port_a', animGroup, [L.rearHousingW * 0.5 + 0.16 * S, L.driveAxleY, L.rearDriveZ - 0.08 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-L.rearHousingW * 0.5 - 0.16 * S, L.driveAxleY, L.rearDriveZ - 0.08 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', sledPivot, [0, 0.24 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'projectile'] });
    addSocket('thruster_fx', animGroup, [0, L.railTopY + 0.12 * S, L.deflectorHingeZ + 0.18 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(basePlinth, { name: 'col_rail_deck', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(driveHousing, { name: 'col_drive_housing', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(sledPivot, { name: 'col_launch_sled', type: 'box', parentNode: sledPivot, layer: 'mechanism' });
    if (deflectorOffset) {
        addAutoCollider(deflectorOffset, { name: 'col_blast_deflector', type: 'box', parentNode: deflectorOffset, layer: 'mechanism' });
    }
    if (pylonGroup) {
        addAutoCollider(pylonGroup, { name: 'col_telemetry_pylon', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}