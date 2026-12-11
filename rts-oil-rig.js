// Asset: rts_oil_rig | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi RTS oil derrick & rotary extraction station with optional crude storage tank and flare stack.
// Rig: rotary_mechanism (rotor_pivot Y-spin drill table + gear_pivot Z-spin drive flywheel) · Sockets: front_entry, roof_mount, port_a, port_b.

export const meta = {
    id: 'rts_oil_rig',
    name: 'RTS Oil Rig',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rts_resource_extractor', 'rotary_machinery', 'pipe_ports', 'night_beacons'],
    sceneTags: ['rts', 'oil_rig', 'derrick', 'pumpjack', 'refinery', 'industrial', 'base', 'resource', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'faction_blue', 'crimson_syndicate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        derrickHeight: { type: 'number', group: 'proportion', default: 4.5, min: 3.6, max: 5.4, step: 0.45 },
        hasStorageTank: { type: 'boolean', group: 'structure', default: true },
        hasFlareStack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Amber Rig',
            values: { colorway: 'hazard_amber', accentColor: '', derrickHeight: 4.5, hasStorageTank: true, hasFlareStack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Derrick',
            values: { colorway: 'faction_blue', accentColor: '', derrickHeight: 3.6, hasStorageTank: false, hasFlareStack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Syndicate Refinery',
            values: { colorway: 'crimson_syndicate', accentColor: '', derrickHeight: 5.4, hasStorageTank: true, hasFlareStack: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Extractor',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', derrickHeight: 4.95, hasStorageTank: true, hasFlareStack: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Flare Outpost Derrick',
            values: { colorway: 'faction_blue', accentColor: '#00E5FF', derrickHeight: 4.05, hasStorageTank: false, hasFlareStack: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_power_plant', 'rts_command_center', 'rts_radar_turret', 'rts_oil_tanker_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'faction_blue', 'crimson_syndicate'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const derrickHeight = clamp(options.derrickHeight, 3.6, 5.4, 4.5);
    const hasStorageTank = options.hasStorageTank !== undefined ? Boolean(options.hasStorageTank) : true;
    const hasFlareStack = options.hasFlareStack !== undefined ? Boolean(options.hasFlareStack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, derrickHeight, hasStorageTank, hasFlareStack, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_amber: { armor: '#D6942A', frame: '#3A414A', concrete: '#757D87', brass: '#D4A24C', tank: '#C4CBD4', barrel: '#C9443B', glow: '#FF9E2C' },
        faction_blue: { armor: '#2F6FD6', frame: '#353D48', concrete: '#7A828E', brass: '#C8B06A', tank: '#DCE3EC', barrel: '#D6942A', glow: '#00E5FF' },
        crimson_syndicate: { armor: '#B83342', frame: '#2E333B', concrete: '#6A707A', brass: '#D4A24C', tank: '#8C949E', barrel: '#3A414A', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 4.6 * S,
        plinthH: 0.30 * S,
        plinthD: 4.2 * S,
        deckW: 4.24 * S,
        deckH: 0.08 * S,
        deckD: 3.84 * S,
        deckY: 0.37 * S,
        wellX: 0.05 * S,
        wellZ: -0.35 * S,
        wellBaseW: 1.56 * S,
        wellBaseH: 0.42 * S,
        derrickH: derrickHeight * S,
        rRotor: 0.42 * S,
        rGear: 0.40 * S,
        rTank: 0.56 * S,
        tankH: 1.92 * S,
        rBarrel: 0.19 * S,
        rGauge: 0.14 * S,
        motorX: 0.05 * S,
        motorZ: 0.94 * S,
        motorW: 1.06 * S,
        motorH: 0.86 * S,
        motorD: 0.78 * S,
        cabinX: -1.24 * S,
        cabinZ: 0.68 * S,
        cabinW: 1.18 * S,
        cabinH: 1.48 * S,
        cabinD: 1.24 * S,
        tankX: 1.38 * S,
        tankZ: -0.18 * S,
        flareX: -1.36 * S,
        flareZ: -1.16 * S,
        wallTaper: roleProfile.wallTaper || 0.93
    });

    const matConcrete = makeMat('mat_rig_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matIron = makeMat('mat_rig_iron', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matArmor = makeMat('mat_rig_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.14, microKind: 'panel_lines'
    });
    const matTank = makeMat('mat_rig_tank', 'secondary_trim', {
        color: pal.tank, roughness: 0.34, metalness: 0.36, hdrMetalness: 0.76, microKind: 'panel_lines'
    });
    const matBarrel = makeMat('mat_rig_barrel', 'cloth_accent', {
        color: pal.barrel, roughness: 0.50, metalness: 0.18
    });
    const matBrass = makeMat('mat_rig_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGearZ = makeMat('mat_rig_gear_z', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matRotorY = makeMat('mat_rig_rotor_y', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matPipe = makeMat('mat_rig_pipe', 'secondary_trim', {
        color: '#2A2F38', roughness: 0.76, metalness: 0.08, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_rig_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rig_armor) matByName.mat_rig_armor.color.set(p.armor);
        if (matByName.mat_rig_iron) matByName.mat_rig_iron.color.set(p.frame);
        if (matByName.mat_rig_concrete) matByName.mat_rig_concrete.color.set(p.concrete);
        if (matByName.mat_rig_tank) matByName.mat_rig_tank.color.set(p.tank);
        if (matByName.mat_rig_barrel) matByName.mat_rig_barrel.color.set(p.barrel);
        if (matByName.mat_rig_brass) matByName.mat_rig_brass.color.set(p.brass);
        if (matByName.mat_rig_gear_z) matByName.mat_rig_gear_z.color.set(p.brass);
        if (matByName.mat_rig_glow) {
            matByName.mat_rig_glow.color.set(g);
            setDayEmissive(matByName.mat_rig_glow, g, 0.28);
            setNightEmissive(matByName.mat_rig_glow, g, 1.55);
        }
    });

    // ---- 1. Foundation Plinth, Steel Deck & Corner Bumpers ----
    const plinth = markNamedPart(makeMesh('rig_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckPlate = markNamedPart(makeMesh('rig_deck_plate', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.03 * S, 2, 2.5), matIron));
    deckPlate.position.set(0, L.plinthH + L.deckH * 0.5 - 0.01 * S, 0);
    animGroup.add(deckPlate);

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.20 * S, 0.38 * S, 0.04 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bumper = makeMesh(`rig_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matArmor);
            bumper.position.set(sx * (L.plinthW * 0.5 - 0.24 * S), L.deckY + 0.08 * S, sz * (L.plinthD * 0.5 - 0.24 * S));
            animGroup.add(bumper);
        }
    }
    bumperGeo.dispose();

    const rampPts = [[-0.42 * S, 0], [0.42 * S, 0], [0.42 * S, L.deckY], [-0.06 * S, L.deckY]];
    const rampGeo = makeBeveledExtrude(rampPts, 0.78 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const entryRamp = markNamedPart(makeMesh('rig_entry_ramp', rampGeo, matConcrete));
    entryRamp.position.set(L.cabinX, 0.01 * S, L.plinthD * 0.5 + 0.10 * S);
    entryRamp.rotation.y = Math.PI;
    animGroup.add(entryRamp);
    rampGeo.dispose();

    // ---- 2. Wellhead Pedestal, Blowout Preventer & Tapered Lattice Derrick ----
    const wellBase = markNamedPart(makeMesh('rig_wellhead_base', makeRoundedBox(L.wellBaseW, L.wellBaseH, L.wellBaseW, 0.05 * S, 2, 2.45, 0.90), matConcrete));
    wellBase.position.set(L.wellX, L.deckY + L.wellBaseH * 0.5 - 0.02 * S, L.wellZ);
    animGroup.add(wellBase);

    const wellTopY = L.deckY + L.wellBaseH - 0.02 * S;
    const bopGeo = makeLatheProfile([
        [0, 0], [0.30 * S, 0], [0.30 * S, 0.14 * S], [0.22 * S, 0.18 * S],
        [0.26 * S, 0.32 * S], [0.26 * S, 0.46 * S], [0.18 * S, 0.52 * S],
        [0.24 * S, 0.62 * S], [0.24 * S, 0.74 * S], [0.14 * S, 0.80 * S], [0, 0.80 * S]
    ], 14);
    const bopStack = markNamedPart(makeMesh('rig_bop_stack', bopGeo, matArmor));
    bopStack.position.set(L.wellX, wellTopY - 0.02 * S, L.wellZ);
    animGroup.add(bopStack);
    bopGeo.dispose();

    const derrickGroup = markNamedPart(K.makeGroup('rig_derrick_tower'));
    animGroup.add(derrickGroup);

    const baseSpan = 0.66 * S;
    const topSpan = 0.30 * S;
    const crownY = wellTopY + L.derrickH;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `rig_derrick_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [L.wellX + sx * baseSpan, wellTopY - 0.05 * S, L.wellZ + sz * baseSpan],
                [L.wellX + sx * topSpan, crownY + 0.04 * S, L.wellZ + sz * topSpan],
                [0.075 * S, 0.058 * S],
                matIron,
                { parent: derrickGroup, embed: 0.03 * S, radialSeg: 8 }
            );
        }
    }

    const tierFracs = [0.28, 0.58, 0.88];
    for (let ti = 0; ti < tierFracs.length; ti++) {
        const tf = tierFracs[ti];
        const hs = baseSpan + (topSpan - baseSpan) * tf;
        const ty = wellTopY + L.derrickH * tf;
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `rig_tier_${ti + 1}_x_${sz > 0 ? 'f' : 'b'}`,
                [L.wellX - hs, ty + 0.012 * S, L.wellZ + sz * hs],
                [L.wellX + hs, ty + 0.012 * S, L.wellZ + sz * hs],
                0.040 * S, matIron, { parent: derrickGroup, embed: 0.02 * S, radialSeg: 6 }
            );
        }
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `rig_tier_${ti + 1}_z_${sx > 0 ? 'l' : 'r'}`,
                [L.wellX + sx * hs, ty - 0.012 * S, L.wellZ - hs],
                [L.wellX + sx * hs, ty - 0.012 * S, L.wellZ + hs],
                0.040 * S, matIron, { parent: derrickGroup, embed: 0.02 * S, radialSeg: 6 }
            );
        }
    }

    // Diagonal cross-braces on front/back and left/right bays for strong 4-view lattice silhouette
    const bayPairs = [[0.02, 0.28], [0.28, 0.58], [0.58, 0.88]];
    for (let bi = 0; bi < bayPairs.length; bi++) {
        const [f0, f1] = bayPairs[bi];
        const hs0 = baseSpan + (topSpan - baseSpan) * f0;
        const hs1 = baseSpan + (topSpan - baseSpan) * f1;
        const y0 = wellTopY + L.derrickH * f0;
        const y1 = wellTopY + L.derrickH * f1;
        const dir = bi % 2 === 0 ? 1 : -1;
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `rig_brace_z_${bi + 1}_${sz > 0 ? 'f' : 'b'}`,
                [L.wellX - dir * hs0, y0, L.wellZ + sz * (hs0 + 0.012 * S)],
                [L.wellX + dir * hs1, y1, L.wellZ + sz * (hs1 + 0.012 * S)],
                0.028 * S, matArmor, { parent: derrickGroup, embed: 0.02 * S, radialSeg: 6 }
            );
        }
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `rig_brace_x_${bi + 1}_${sx > 0 ? 'l' : 'r'}`,
                [L.wellX + sx * (hs0 + 0.012 * S), y0, L.wellZ - dir * hs0],
                [L.wellX + sx * (hs1 + 0.012 * S), y1, L.wellZ + dir * hs1],
                0.028 * S, matArmor, { parent: derrickGroup, embed: 0.02 * S, radialSeg: 6 }
            );
        }
    }

    const crownPlatform = markNamedPart(makeMesh('rig_crown_platform', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.14 * S, 0.96 * S, 0.03 * S, 2, 2.5)), matIron));
    crownPlatform.position.set(L.wellX, crownY + 0.05 * S, L.wellZ);
    derrickGroup.add(crownPlatform);

    const crownSheave = markNamedPart(makeMesh('rig_crown_sheave', makeRoundedBox(0.46 * S, 0.40 * S, 0.46 * S, 0.05 * S, 2, 2.4), matArmor));
    crownSheave.position.set(L.wellX, crownY + 0.30 * S, L.wellZ);
    derrickGroup.add(crownSheave);

    const crownCapGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.08 * S], [0.10 * S, 0.14 * S], [0, 0.14 * S]], 12);
    const crownCap = makeMesh('rig_crown_cap', crownCapGeo, matBrass);
    crownCap.position.set(L.wellX, crownY + 0.49 * S, L.wellZ);
    derrickGroup.add(crownCap);
    crownCapGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.09 * S, 0.05 * S], [0.06 * S, 0.08 * S], [0, 0.08 * S]], 10);
    const beaconBase = makeMesh('rig_crown_beacon_base', beaconBaseGeo, matIron);
    beaconBase.position.set(L.wellX + 0.30 * S, crownY + 0.11 * S, L.wellZ);
    const crownBeacon = markNamedPart(makeMesh('rig_crown_beacon', new THREE.SphereGeometry(0.085 * S, 10, 8), matGlow, false));
    crownBeacon.position.set(L.wellX + 0.30 * S, crownY + 0.25 * S, L.wellZ);
    derrickGroup.add(beaconBase, crownBeacon);
    beaconBaseGeo.dispose();

    // ---- 3. Rotary Drill Table & Drill String (`rotor_pivot`, Y-axis continuous spin) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.wellX, wellTopY + 0.78 * S, L.wellZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rRotor, L.rRotor * 0.82, 0.45), 0.10 * S, 0.014 * S, { axis: 'y', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('rig_rotary_table', rotorCogGeo, matRotorY)));
    rotorCogGeo.dispose();

    const drillStemLen = Math.max(1.2 * S, L.derrickH - 0.80 * S);
    const drillStemGeo = makeLatheProfile([
        [0, -0.10 * S], [0.16 * S, -0.10 * S], [0.16 * S, 0.14 * S],
        [0.095 * S, 0.20 * S], [0.095 * S, drillStemLen * 0.52],
        [0.14 * S, drillStemLen * 0.55], [0.14 * S, drillStemLen * 0.62],
        [0.085 * S, drillStemLen * 0.66], [0.085 * S, drillStemLen], [0, drillStemLen]
    ], 12);
    rotorPivot.add(markNamedPart(makeMesh('rig_drill_string', drillStemGeo, matRotorY)));
    drillStemGeo.dispose();

    // ---- 4. Heavy Drive Motor Housing & Counterweight Flywheel (`gear_pivot`, Z-axis spin) ----
    const motorHousing = markNamedPart(makeMesh('rig_motor_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.motorW, L.motorH, L.motorD, 0.05 * S, 2, 2.5, L.wallTaper)), matArmor));
    motorHousing.position.set(L.motorX, L.deckY + L.motorH * 0.5 - 0.02 * S, L.motorZ);
    animGroup.add(motorHousing);

    const finGeo = makeRoundedBox(L.motorW * 0.78, 0.06 * S, 0.08 * S, 0.012 * S, 1, 2.5);
    for (let fi = 0; fi < 3; fi++) {
        const fin = makeMesh(`rig_motor_fin_${fi + 1}`, finGeo, matIron);
        fin.position.set(L.motorX, L.deckY + L.motorH - 0.01 * S, L.motorZ + (fi - 1) * 0.18 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const driveConduitGeo = makeTaperedTube([
        [L.motorX, L.deckY + 0.44 * S, L.motorZ - L.motorD * 0.42],
        [L.motorX, L.deckY + 0.44 * S, (L.motorZ + L.wellZ) * 0.5],
        [L.wellX, wellTopY + 0.36 * S, L.wellZ + 0.18 * S]
    ], [0.10 * S, 0.095 * S, 0.10 * S], 10, 10);
    animGroup.add(makeMesh('rig_drive_conduit', driveConduitGeo, matPipe));
    driveConduitGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.motorX, L.deckY + 0.44 * S, L.motorZ + L.motorD * 0.5 + 0.12 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const mainCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.80, 0.46), 0.12 * S, 0.015 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('rig_drive_gear', mainCogGeo, matGearZ)));
    mainCogGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.18 * S], [0.13 * S, -0.18 * S], [0.13 * S, 0.11 * S], [0, 0.11 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('rig_drive_gear_hub', gearHubGeo, matIron));
    gearHubGeo.dispose();

    // ---- 5. Armored Control Cabin (Front-Left Asymmetric Anchor) ----
    const cabin = markNamedPart(makeMesh('rig_control_cabin', makeRoundedBox(L.cabinW, L.cabinH, L.cabinD, 0.06 * S, 2, 2.45, L.wallTaper), matIron));
    cabin.position.set(L.cabinX, L.deckY + L.cabinH * 0.5 - 0.02 * S, L.cabinZ);
    animGroup.add(cabin);

    const cabinRoof = markNamedPart(makeMesh('rig_cabin_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW + 0.18 * S, 0.14 * S, L.cabinD + 0.18 * S, 0.03 * S, 2, 2.5)), matArmor));
    cabinRoof.position.set(L.cabinX, L.deckY + L.cabinH + 0.04 * S, L.cabinZ);
    animGroup.add(cabinRoof);

    const cabinDoor = markNamedPart(makeMesh('rig_cabin_door', makeRecessedPanel(0.56 * S, 0.96 * S, 0.20 * S, 0.06 * S, 0.12 * S, 0.016 * S), matArmor));
    cabinDoor.position.set(L.cabinX, L.deckY + 0.49 * S, L.cabinZ + L.cabinD * 0.5 + 0.02 * S);
    animGroup.add(cabinDoor);

    const sideWinFrame = makeMesh('rig_cabin_win_frame_side', makeRecessedPanel(0.18 * S, 0.46 * S, 0.68 * S, 0.05 * S, 0.10 * S, 0.014 * S, { upAxis: '-x' }), matArmor);
    sideWinFrame.position.set(L.cabinX - L.cabinW * 0.5 - 0.01 * S, L.deckY + 0.98 * S, L.cabinZ);
    const sideWinGlow = makeMesh('rig_cabin_win_glow_side', makeRoundedBox(0.04 * S, 0.34 * S, 0.56 * S, 0.01 * S, 1, 2.6), matGlow, false);
    sideWinGlow.position.set(L.cabinX - L.cabinW * 0.5 - 0.02 * S, L.deckY + 0.98 * S, L.cabinZ);
    animGroup.add(sideWinFrame, sideWinGlow);

    const frontWinFrame = makeMesh('rig_cabin_win_frame_front', makeRecessedPanel(0.76 * S, 0.30 * S, 0.16 * S, 0.05 * S, 0.09 * S, 0.014 * S), matIron);
    frontWinFrame.position.set(L.cabinX, L.deckY + 1.18 * S, L.cabinZ + L.cabinD * 0.5 + 0.01 * S);
    const frontWinGlow = makeMesh('rig_cabin_win_glow_front', makeRoundedBox(0.62 * S, 0.18 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    frontWinGlow.position.set(L.cabinX, L.deckY + 1.18 * S, L.cabinZ + L.cabinD * 0.5 + 0.02 * S);
    animGroup.add(frontWinFrame, frontWinGlow);

    makeStrutBetween('rig_cabin_antenna', [L.cabinX - 0.34 * S, L.deckY + L.cabinH + 0.08 * S, L.cabinZ - 0.32 * S], [L.cabinX - 0.34 * S, L.deckY + L.cabinH + 0.96 * S, L.cabinZ - 0.32 * S], [0.026 * S, 0.012 * S], matBrass, { parent: animGroup, embed: 0.02 * S });
    const antennaTip = makeMesh('rig_cabin_antenna_tip', new THREE.SphereGeometry(0.05 * S, 8, 6), matGlow, false);
    antennaTip.position.set(L.cabinX - 0.34 * S, L.deckY + L.cabinH + 0.98 * S, L.cabinZ - 0.32 * S);
    animGroup.add(antennaTip);

    // 512px Faction & Hazard Stencil Sign on Cabin Side Fascia
    const emblemBoard = makeMesh('rig_emblem_board', makeRoundedBox(0.06 * S, 0.42 * S, 0.62 * S, 0.014 * S, 1, 2.5), matIron);
    emblemBoard.position.set(L.cabinX - L.cabinW * 0.5 - 0.03 * S, L.deckY + 0.46 * S, L.cabinZ);
    animGroup.add(emblemBoard);

    const matFactionDecal = makeCanvasDecal('mat_rig_faction_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#222730', primaryColor: pal.armor, accentColor: glowHex });
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 78px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OIL-01', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 512, height: 340, roughness: 0.36, metalness: 0.16 });
    mountSurfaceDecal('rig_faction_decal', emblemBoard, matFactionDecal, [0.54 * S, 0.34 * S], { face: '-x', surfaceOffset: 0.005 * S, parent: animGroup });

    // ---- 6. Side Export Pipe Flanges (Left / Right Plinth Ports) ----
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.18 * S, 0], [0.18 * S, 0.05 * S], [0.13 * S, 0.05 * S],
        [0.13 * S, 0.24 * S], [0.17 * S, 0.24 * S], [0.17 * S, 0.29 * S], [0, 0.29 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`rig_export_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.plinthW * 0.5 - 0.06 * S), L.plinthH * 0.62, -0.35 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 7. Optional Structure Knob 1: Crude Storage Tank, Pressure Gauge & Oil Barrels ----
    let tankMesh = null;
    if (hasStorageTank) {
        const tankCradle = makeMesh('rig_tank_cradle', makeRoundedBox(1.24 * S, 0.22 * S, 1.24 * S, 0.04 * S, 2, 2.5), matConcrete);
        tankCradle.position.set(L.tankX, L.deckY + 0.10 * S, L.tankZ);
        animGroup.add(tankCradle);

        const tankGeo = makeLatheProfile([
            [0, 0], [L.rTank * 0.94, 0], [L.rTank, 0.08 * S],
            [L.rTank, L.tankH * 0.30], [L.rTank * 1.04, L.tankH * 0.33], [L.rTank * 1.04, L.tankH * 0.38], [L.rTank, L.tankH * 0.41],
            [L.rTank, L.tankH * 0.68], [L.rTank * 1.04, L.tankH * 0.71], [L.rTank * 1.04, L.tankH * 0.76], [L.rTank, L.tankH * 0.79],
            [L.rTank, L.tankH * 0.90], [L.rTank * 0.78, L.tankH * 0.98], [L.rTank * 0.36, L.tankH * 1.03], [0, L.tankH * 1.04]
        ], 18);
        tankMesh = markNamedPart(makeMesh('rig_storage_tank', tankGeo, matTank));
        tankMesh.position.set(L.tankX, L.deckY + 0.20 * S, L.tankZ);
        animGroup.add(tankMesh);
        tankGeo.dispose();

        const hatchGeo = makeLatheProfile([[0, 0], [0.20 * S, 0], [0.20 * S, 0.12 * S], [0.24 * S, 0.12 * S], [0.24 * S, 0.18 * S], [0, 0.18 * S]], 12);
        const tankHatch = makeMesh('rig_tank_hatch', hatchGeo, matBrass);
        tankHatch.position.set(L.tankX, L.deckY + 0.20 * S + L.tankH * 1.01, L.tankZ);
        animGroup.add(tankHatch);
        hatchGeo.dispose();

        // Circular Pressure Gauge Drum & Clipped Circular Decal
        const gaugeDrumGeo = makeLatheProfile([[0, -0.09 * S], [L.rGauge, -0.09 * S], [L.rGauge, 0.08 * S], [0, 0.08 * S]], 16);
        gaugeDrumGeo.rotateX(Math.PI * 0.5);
        const gaugeDrum = makeMesh('rig_tank_gauge_drum', gaugeDrumGeo, matBrass);
        gaugeDrum.position.set(L.tankX, L.deckY + 1.08 * S, L.tankZ + L.rTank + 0.04 * S);
        animGroup.add(gaugeDrum);
        gaugeDrumGeo.dispose();

        const matGaugeDecal = makeCanvasDecal('mat_rig_pressure_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181C24';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = '#FF4B4B';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.5, 0.6); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 11;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
            ctx2d.fillStyle = '#E8EDF2';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('PSI', w * 0.5, h * 0.78, w * 0.48);
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15
        });
        const gaugeSize = L.rGauge * 2 * 0.88;
        mountSurfaceDecal('rig_tank_pressure_gauge', gaugeDrum, matGaugeDecal, [gaugeSize, gaugeSize], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });

        const pipeToTankGeo = makeTaperedTube([
            [L.wellX + 0.20 * S, wellTopY + 0.56 * S, L.wellZ],
            [L.wellX + 0.74 * S, wellTopY + 1.54 * S, L.wellZ + 0.06 * S],
            [L.tankX - 0.18 * S, L.deckY + 0.20 * S + L.tankH * 0.96, L.tankZ]
        ], [0.08 * S, 0.075 * S, 0.08 * S], 14, 10);
        animGroup.add(makeMesh('rig_transfer_pipeline', pipeToTankGeo, matPipe));
        pipeToTankGeo.dispose();

        const barrelGeo = makeLatheProfile([
            [0, 0], [L.rBarrel, 0], [L.rBarrel, 0.16 * S], [L.rBarrel * 1.07, 0.19 * S], [L.rBarrel, 0.22 * S],
            [L.rBarrel, 0.38 * S], [L.rBarrel * 1.07, 0.41 * S], [L.rBarrel, 0.44 * S],
            [L.rBarrel, 0.58 * S], [L.rBarrel * 0.92, 0.60 * S], [0, 0.60 * S]
        ], 14);
        for (const [bi, bx, bz] of [[1, 1.44 * S, 1.12 * S], [2, 1.02 * S, 1.28 * S]]) {
            const barrel = makeMesh(`rig_oil_barrel_${bi}`, barrelGeo, matBarrel);
            barrel.position.set(bx, L.deckY - 0.01 * S, bz);
            animGroup.add(barrel);
        }
        barrelGeo.dispose();
    }

    // ---- 8. Optional Structure Knob 2: Rear-Left Flare Stack & Pilot Burner ----
    if (hasFlareStack) {
        const flareH = L.derrickH * 0.78;
        const flareBaseGeo = makeLatheProfile([
            [0, 0], [0.34 * S, 0], [0.34 * S, 0.14 * S], [0.22 * S, 0.22 * S],
            [0.22 * S, 0.36 * S], [0.14 * S, 0.42 * S], [0, 0.42 * S]
        ], 14);
        const flareBase = markNamedPart(makeMesh('rig_flare_base', flareBaseGeo, matIron));
        flareBase.position.set(L.flareX, L.deckY - 0.01 * S, L.flareZ);
        animGroup.add(flareBase);
        flareBaseGeo.dispose();

        const stackGeo = makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.10 * S, flareH * 0.86],
            [0.16 * S, flareH * 0.93], [0.18 * S, flareH], [0.13 * S, flareH], [0, flareH - 0.06 * S]
        ], 14);
        const flareStack = markNamedPart(makeMesh('rig_flare_stack', stackGeo, matIron));
        flareStack.position.set(L.flareX, L.deckY + 0.36 * S, L.flareZ);
        animGroup.add(flareStack);
        stackGeo.dispose();

        const flameGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 0.85, scaleY: 1.85, scaleZ: 0.85 });
        const flareFlame = markNamedPart(makeMesh('rig_flare_flame', flameGeo, matGlow, false));
        flareFlame.position.set(L.flareX, L.deckY + 0.36 * S + flareH + 0.16 * S, L.flareZ);
        animGroup.add(flareFlame);
        flameGeo.dispose();

        makeStrutBetween('rig_flare_brace_x', [L.flareX + 0.48 * S, L.deckY, L.flareZ], [L.flareX + 0.08 * S, L.deckY + 1.35 * S, L.flareZ], 0.032 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('rig_flare_brace_z', [L.flareX, L.deckY, L.flareZ + 0.48 * S], [L.flareX, L.deckY + 1.35 * S, L.flareZ + 0.08 * S], 0.032 * S, matBrass, { parent: animGroup, embed: 0.03 * S });

        const flareFeedGeo = makeTaperedTube([
            [L.wellX - 0.22 * S, wellTopY + 0.24 * S, L.wellZ - 0.14 * S],
            [L.flareX + 0.45 * S, L.deckY + 0.22 * S, L.flareZ + 0.35 * S],
            [L.flareX + 0.12 * S, L.deckY + 0.22 * S, L.flareZ]
        ], [0.075 * S, 0.07 * S, 0.075 * S], 12, 10);
        animGroup.add(makeMesh('rig_flare_feed_pipe', flareFeedGeo, matPipe));
        flareFeedGeo.dispose();
    }

    // ---- 9. Standard Hardware Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [L.cabinX, L.deckY, L.plinthD * 0.5 + 0.16 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [L.wellX, crownY + 0.64 * S, L.wellZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [-(L.plinthW * 0.5 + 0.22 * S), L.plinthH * 0.62, -0.35 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.plinthW * 0.5 + 0.22 * S, L.plinthH * 0.62, -0.35 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(plinth, { name: 'col_rig_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(derrickGroup, { name: 'col_rig_derrick', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(cabin, { name: 'col_rig_cabin', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (tankMesh) {
        addAutoCollider(tankMesh, { name: 'col_rig_storage_tank', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}