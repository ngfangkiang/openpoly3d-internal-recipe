// Asset: lunar_lander_ascent_stage | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Faceted LM cabin, recessed EVA hatch, Kapton MLI tanks, 4x RCS quads, steerable S-band dish, rendezvous radar

export const meta = {
    id: 'lunar_lander_ascent_stage',
    name: 'Lunar Lander Ascent Stage',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'spacecraft_module', 'docking_port', 'thruster_array'],
    sceneTags: ['lunar_lander', 'ascent_stage', 'spacecraft', 'apollo', 'space', 'aerospace', 'orbital'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apollo_gold', options: ['apollo_gold', 'artemis_white', 'orbital_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cabinWidthRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.14, step: 0.02 },
        hasDockingDrogue: { type: 'boolean', group: 'structure', default: true },
        hasRendezvousRadar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apollo Gold Ascent',
            values: { colorway: 'apollo_gold', accentColor: '', cabinWidthRatio: 1.0, hasDockingDrogue: true, hasRendezvousRadar: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stripped Orbital Shell',
            values: { colorway: 'artemis_white', accentColor: '', cabinWidthRatio: 0.90, hasDockingDrogue: false, hasRendezvousRadar: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Deep-Space Ascent',
            values: { colorway: 'apollo_gold', accentColor: '', cabinWidthRatio: 1.12, hasDockingDrogue: true, hasRendezvousRadar: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Lunar Night Telemetry',
            values: { colorway: 'orbital_stealth', accentColor: '#00E5FF', cabinWidthRatio: 1.02, hasDockingDrogue: true, hasRendezvousRadar: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Artemis Docking Variant',
            values: { colorway: 'artemis_white', accentColor: '#FF9E2C', cabinWidthRatio: 0.96, hasDockingDrogue: true, hasRendezvousRadar: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['lunar_lander_descent_stage', 'orbital_command_module', 'lunar_roving_vehicle', 'deep_space_comms_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apollo_gold', 'artemis_white', 'orbital_stealth'], 'apollo_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cabinWidthRatio = clamp(options.cabinWidthRatio, 0.88, 1.14, 1.0);
    const hasDockingDrogue = options.hasDockingDrogue !== undefined ? Boolean(options.hasDockingDrogue) : true;
    const hasRendezvousRadar = options.hasRendezvousRadar !== undefined ? Boolean(options.hasRendezvousRadar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cabinWidthRatio, hasDockingDrogue, hasRendezvousRadar, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apollo_gold: {
            hull: '#C6CDD6', trim: '#39404A', foil: '#D4A24C', thermal: '#242830',
            steel: '#B8C4D0', glass: '#5FA8D3', glow: '#FF9E2C'
        },
        artemis_white: {
            hull: '#E6ECF2', trim: '#2E3540', foil: '#C9963E', thermal: '#20242C',
            steel: '#C4CED8', glass: '#74C0E8', glow: '#00E5FF'
        },
        orbital_stealth: {
            hull: '#505864', trim: '#232830', foil: '#B8893C', thermal: '#191D24',
            steel: '#94A0AE', glass: '#4B8CB8', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apollo_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const W = cabinWidthRatio;
    const L = strictLayout({
        S, W,
        ringH: 0.22 * S,
        rRing: 0.78 * S,
        rBell: 0.34 * S,
        bellH: 0.52 * S,
        cabinBotY: 0.42 * S,
        cabinH: 1.54 * S,
        cabinW: 1.66 * S * W,
        cabinD: 1.46 * S,
        roofY: 1.96 * S,
        aftW: 1.22 * S * W,
        aftH: 1.16 * S,
        aftD: 0.78 * S,
        rTankL: 0.44 * S,
        rTankR: 0.37 * S,
        rDock: 0.30 * S,
        rDish: 0.22 * S,
        rRadar: 0.17 * S,
        rNozzle: 0.042 * S,
        dishMastX: -0.74 * S * W,
        dishMastZ: 0.08 * S,
        radarMastZ: 0.56 * S,
        vhfMastX: 0.74 * S * W,
        vhfMastZ: -0.18 * S,
        hasDockingDrogue,
        hasRendezvousRadar
    });

    const matHull = makeMat('mat_lm_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.38, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_lm_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matFoil = makeMat('mat_lm_kapton', 'metal_hardware', {
        color: pal.foil, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matThermal = makeMat('mat_lm_thermal', 'stone_mineral', {
        color: pal.thermal, roughness: 0.86, metalness: 0.04, microKind: 'carbon_weave'
    });
    const matSteel = makeMat('mat_lm_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDishRotary = makeMat('mat_lm_dish_rotary', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matScannerRotary = makeMat('mat_lm_scanner_rotary', 'metal_hardware', {
        color: pal.foil, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_lm_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.26, transparent: true, opacity: 0.82, depthWrite: false
    });
    const matGlow = makeMat('mat_lm_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apollo_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lm_hull) matByName.mat_lm_hull.color.set(p.hull);
        if (matByName.mat_lm_trim) matByName.mat_lm_trim.color.set(p.trim);
        if (matByName.mat_lm_kapton) matByName.mat_lm_kapton.color.set(p.foil);
        if (matByName.mat_lm_thermal) matByName.mat_lm_thermal.color.set(p.thermal);
        if (matByName.mat_lm_steel) matByName.mat_lm_steel.color.set(p.steel);
        if (matByName.mat_lm_dish_rotary) matByName.mat_lm_dish_rotary.color.set(p.steel);
        if (matByName.mat_lm_scanner_rotary) matByName.mat_lm_scanner_rotary.color.set(p.foil);
        if (matByName.mat_lm_glass) matByName.mat_lm_glass.color.set(p.glass);
        if (matByName.mat_lm_beacon) {
            matByName.mat_lm_beacon.color.set(g);
            setDayEmissive(matByName.mat_lm_beacon, g, 0.28);
            setNightEmissive(matByName.mat_lm_beacon, g, 1.60);
        }
    });

    // ---- 1. Interstage Separation Ring, Mounting Feet & Main Ascent Engine Bell ----
    const interstageRingGeo = makeLatheProfile([
        [0, 0.04 * S], [L.rRing * 0.92, 0.04 * S], [L.rRing, 0.08 * S],
        [L.rRing, L.ringH + 0.16 * S], [L.rRing * 0.86, L.cabinBotY + 0.06 * S], [0, L.cabinBotY + 0.06 * S]
    ], 16);
    const interstageRing = markNamedPart(makeMesh('lm_interstage_ring', bakeConvexEdgeHighlight(interstageRingGeo), matThermal));
    animGroup.add(interstageRing);
    interstageRingGeo.dispose();

    const lugFootGeo = makeRoundedBox(0.22 * S, 0.16 * S, 0.24 * S, 0.025 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const lx = Math.cos(ang) * (L.rRing * 0.94);
        const lz = Math.sin(ang) * (L.rRing * 0.94);
        const lug = makeMesh(`lm_sep_lug_${i + 1}`, lugFootGeo, matSteel);
        lug.position.set(lx, 0.08 * S, lz);
        lug.rotation.y = -ang;
        animGroup.add(lug);
        makeStrutBetween(
            `lm_sep_strut_${i + 1}`,
            [lx * 0.95, 0.14 * S, lz * 0.95],
            [lx * 0.72, L.cabinBotY + 0.12 * S, lz * 0.72],
            [0.036 * S, 0.030 * S], matTrim, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
    }
    lugFootGeo.dispose();

    const bellGeo = makeLatheProfile([
        [0, 0.04 * S], [L.rBell * 0.86, 0.04 * S], [L.rBell, 0.06 * S],
        [L.rBell * 0.82, 0.22 * S], [L.rBell * 0.52, 0.40 * S], [L.rBell * 0.44, L.bellH], [0, L.bellH]
    ], 18);
    const engineBell = markNamedPart(makeMesh('lm_ascent_engine_bell', bellGeo, matTrim));
    animGroup.add(engineBell);
    bellGeo.dispose();

    const nozzleCoreGeo = makeLatheProfile([
        [0, 0.05 * S], [L.rBell * 0.62, 0.05 * S], [L.rBell * 0.46, 0.14 * S], [0, 0.14 * S]
    ], 14);
    const nozzleCore = makeMesh('lm_engine_throat_glow', nozzleCoreGeo, matGlow, false);
    animGroup.add(nozzleCore);
    nozzleCoreGeo.dispose();

    // ---- 2. Faceted Pressurized Crew Cabin Core ----
    const cw = L.cabinW * 0.5;
    const ch = L.cabinH;
    const cabinProfile = [
        [-cw * 0.76, 0], [cw * 0.76, 0],
        [cw, ch * 0.24], [cw * 0.96, ch * 0.76],
        [cw * 0.68, ch], [-cw * 0.68, ch],
        [-cw * 0.96, ch * 0.76], [-cw, ch * 0.24]
    ];
    const cabinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cabinProfile, L.cabinD, 0.045 * S, {
        axis: 'z', cornerRadius: 0.05 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const cabinCore = markNamedPart(makeMesh('lm_crew_cabin', cabinGeo, matHull));
    cabinCore.position.set(0, L.cabinBotY, 0.04 * S);
    animGroup.add(cabinCore);
    cabinGeo.dispose();

    // Forward faceted snout housing for twin triangular windows & recessed hatch
    const snoutW = L.cabinW * 0.64;
    const snoutH = L.cabinH * 0.84;
    const snoutD = 0.28 * S;
    const snoutMesh = markNamedPart(makeMesh('lm_forward_snout', bakeConvexEdgeHighlight(makeRoundedBox(snoutW, snoutH, snoutD, 0.038 * S, 2, 2.35)), matHull));
    snoutMesh.position.set(0, L.cabinBotY + L.cabinH * 0.48, 0.04 * S + L.cabinD * 0.5 + snoutD * 0.36);
    animGroup.add(snoutMesh);

    const snoutFrontZ = snoutMesh.position.z + snoutD * 0.5;

    // Upper brow thermal shield panel & 512px Mission Insignia Decal
    const browPlate = makeMesh('lm_brow_shield', makeRoundedBox(snoutW * 0.86, 0.24 * S, 0.04 * S, 0.014 * S, 1, 2.5), matThermal);
    browPlate.position.set(0, L.roofY - 0.16 * S, snoutFrontZ + 0.012 * S);
    animGroup.add(browPlate);

    const matHullDecal = makeCanvasDecal('mat_lm_insignia', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1B212A';
        ctx2d.fillRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(22, 22, w - 44, h - 44);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LM-11 ASCENT', w * 0.5, h * 0.48, w - 72);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('LUNAR ORBITAL MODULE', w * 0.5, h * 0.78, w - 72);
    }, { width: 512, height: 192, roughness: 0.45, metalness: 0.12 });
    mountSurfaceDecal('lm_hull_stencil_decal', browPlate, matHullDecal, [snoutW * 0.74, 0.19 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Twin downward-canted triangular cockpit windows
    for (const sgn of [-1, 1]) {
        const triPts = [
            [0, 0],
            [sgn * 0.29 * S, 0.26 * S],
            [sgn * 0.02 * S, 0.30 * S]
        ];
        const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(triPts, 0.08 * S, 0.016 * S, {
            axis: 'z', cornerRadius: 0.022 * S, cornerSegments: 2, bevelSegments: 1
        }));
        const winFrame = markNamedPart(makeMesh(`lm_window_frame_${sgn > 0 ? 'l' : 'r'}`, frameGeo, matTrim));
        winFrame.position.set(sgn * 0.10 * S, L.cabinBotY + L.cabinH * 0.54, snoutFrontZ + 0.012 * S);
        winFrame.rotation.y = sgn * 0.14;
        winFrame.rotation.x = 0.08;
        animGroup.add(winFrame);
        frameGeo.dispose();

        const panePts = [
            [sgn * 0.03 * S, 0.035 * S],
            [sgn * 0.24 * S, 0.23 * S],
            [sgn * 0.04 * S, 0.26 * S]
        ];
        const paneGeo = makeBeveledExtrude(panePts, 0.024 * S, 0.005 * S, {
            axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 1
        });
        const winPane = makeMesh(`lm_window_glass_${sgn > 0 ? 'l' : 'r'}`, paneGeo, matGlass, false);
        winPane.position.set(0, 0, 0.034 * S);
        winFrame.add(winPane);
        paneGeo.dispose();

        const dashGlow = makeMesh(`lm_cockpit_dsky_glow_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.035 * S, 0.02 * S, 0.006 * S, 1, 2.4), matGlow, false);
        dashGlow.position.set(sgn * 0.11 * S, 0.11 * S, 0.012 * S);
        winFrame.add(dashGlow);
    }

    // Recessed Forward EVA Hatch Alcove + Articulated Hatch Door (`hatch_pivot`)
    const hatchW = 0.52 * S;
    const hatchH = 0.56 * S;
    const hatchBayGeo = makeRecessedPanel(hatchW + 0.10 * S, hatchH + 0.10 * S, 0.18 * S, 0.048 * S, 0.15 * S, 0.012 * S, { upAxis: '+z' });
    const hatchBay = markNamedPart(makeMesh('lm_eva_hatch_bay', hatchBayGeo, matThermal));
    hatchBay.position.set(0, L.cabinBotY + 0.36 * S, snoutFrontZ + 0.015 * S);
    animGroup.add(hatchBay);
    hatchBayGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', animGroup, [
        -hatchW * 0.5, L.cabinBotY + 0.36 * S, snoutFrontZ + 0.095 * S
    ], {
        role: 'door_hinge', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-85, 0] }
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
    const hatchDoor = markNamedPart(makeMesh('lm_eva_hatch_door', bakeConvexEdgeHighlight(makeRoundedBox(hatchW, hatchH, 0.055 * S, 0.016 * S, 2, 2.4)), matHull));
    hatchDoor.position.set(hatchW * 0.5, 0, 0);
    hatchOffset.add(hatchDoor);

    const hatchHandle = makeMesh('lm_eva_hatch_handle', makeRoundedBox(0.14 * S, 0.038 * S, 0.045 * S, 0.010 * S, 1, 2.4), matFoil);
    hatchHandle.position.set(hatchW * 0.78, 0.02 * S, 0.042 * S);
    hatchOffset.add(hatchHandle);

    const porchMesh = makeMesh('lm_eva_porch_plate', makeRoundedBox(0.68 * S, 0.045 * S, 0.24 * S, 0.012 * S, 1, 2.5), matTrim);
    porchMesh.position.set(0, L.cabinBotY + 0.04 * S, snoutFrontZ + 0.13 * S);
    animGroup.add(porchMesh);

    // ---- 3. Asymmetric Side Propellant Tank Bulges (Hero Asymmetry) ----
    // Port (+X): Larger Gold Kapton MLI Oxidizer Tank Bulge
    const tankLGeo = makeLatheProfile([
        [0, -0.50 * S], [L.rTankL * 0.62, -0.46 * S], [L.rTankL, -0.24 * S],
        [L.rTankL, 0.24 * S], [L.rTankL * 0.68, 0.46 * S], [0, 0.50 * S]
    ], 14);
    const tankL = markNamedPart(makeMesh('lm_oxidizer_tank_l', tankLGeo, matFoil));
    tankL.position.set(L.cabinW * 0.5 + L.rTankL * 0.26, L.cabinBotY + L.cabinH * 0.46, -0.04 * S);
    animGroup.add(tankL);
    tankLGeo.dispose();

    const tankLCollar = makeMesh('lm_tank_l_band', makeRoundedBox(0.18 * S, 0.07 * S, L.rTankL * 2.04, 0.018 * S, 1, 2.4), matTrim);
    tankLCollar.position.set(L.cabinW * 0.5 + L.rTankL * 0.18, L.cabinBotY + L.cabinH * 0.46, -0.04 * S);
    animGroup.add(tankLCollar);

    // Starboard (-X): Compact Fuel Tank + Umbilical/ECS Side Module
    const tankRGeo = makeLatheProfile([
        [0, -0.42 * S], [L.rTankR * 0.64, -0.38 * S], [L.rTankR, -0.18 * S],
        [L.rTankR, 0.18 * S], [L.rTankR * 0.66, 0.38 * S], [0, 0.42 * S]
    ], 14);
    const tankR = markNamedPart(makeMesh('lm_fuel_tank_r', tankRGeo, matFoil));
    tankR.position.set(-(L.cabinW * 0.5 + L.rTankR * 0.22), L.cabinBotY + L.cabinH * 0.42, -0.08 * S);
    animGroup.add(tankR);
    tankRGeo.dispose();

    const ecsBox = markNamedPart(makeMesh('lm_ecs_umbilical_box', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.46 * S, 0.36 * S, 0.022 * S, 2, 2.4)), matThermal));
    ecsBox.position.set(-(L.cabinW * 0.5 + 0.16 * S), L.cabinBotY + L.cabinH * 0.52, 0.34 * S);
    animGroup.add(ecsBox);

    const umbilicalFlangeGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.03 * S], [0.07 * S, 0.03 * S], [0.07 * S, 0.11 * S], [0, 0.11 * S]
    ], 12);
    const umbilicalPort = makeMesh('lm_umbilical_port_r', umbilicalFlangeGeo, matSteel);
    umbilicalPort.rotation.z = Math.PI * 0.5;
    umbilicalPort.position.set(-(L.cabinW * 0.5 + 0.27 * S), L.cabinBotY + L.cabinH * 0.52, 0.34 * S);
    animGroup.add(umbilicalPort);
    umbilicalFlangeGeo.dispose();

    // ---- 4. Aft Equipment Bay, Cryo-Spheres & Radiator Louvers (back_34 Polish) ----
    const aftZ = 0.04 * S - L.cabinD * 0.5 - L.aftD * 0.42;
    const aftBay = markNamedPart(makeMesh('lm_aft_equipment_bay', bakeConvexEdgeHighlight(makeRoundedBox(L.aftW, L.aftH, L.aftD, 0.04 * S, 2, 2.4)), matThermal));
    aftBay.position.set(0, L.cabinBotY + L.aftH * 0.54, aftZ);
    animGroup.add(aftBay);

    const aftGoldPanel = makeMesh('lm_aft_kapton_blanket', makeRoundedBox(L.aftW * 0.82, L.aftH * 0.44, 0.045 * S, 0.012 * S, 1, 2.4), matFoil);
    aftGoldPanel.position.set(0, L.cabinBotY + L.aftH * 0.32, aftZ - L.aftD * 0.5 - 0.016 * S);
    animGroup.add(aftGoldPanel);

    const louverGeo = makeRoundedBox(L.aftW * 0.72, 0.038 * S, 0.065 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`lm_aft_radiator_louver_${i + 1}`, louverGeo, matSteel);
        louver.position.set(0, L.cabinBotY + L.aftH * 0.62 + i * 0.095 * S, aftZ - L.aftD * 0.5 - 0.025 * S);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const cryoGeo = makeLatheProfile([
        [0, -0.17 * S], [0.14 * S, -0.12 * S], [0.17 * S, 0], [0.14 * S, 0.12 * S], [0, 0.17 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const cryo = makeMesh(`lm_aft_cryo_tank_${sgn > 0 ? 'l' : 'r'}`, cryoGeo, matSteel);
        cryo.position.set(sgn * (L.aftW * 0.5 + 0.12 * S), L.cabinBotY + L.aftH * 0.50, aftZ + 0.04 * S);
        animGroup.add(cryo);
        makeStrutBetween(
            `lm_cryo_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.aftW * 0.44), L.cabinBotY + L.aftH * 0.68, aftZ + 0.04 * S],
            [sgn * (L.aftW * 0.5 + 0.12 * S), L.cabinBotY + L.aftH * 0.50, aftZ + 0.04 * S],
            0.024 * S, matTrim, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }
    cryoGeo.dispose();

    // ---- 5. Four Outrigger RCS Thruster Quads ----
    const rcsPodGeo = makeRoundedBox(0.16 * S, 0.18 * S, 0.16 * S, 0.022 * S, 1, 2.4);
    const rcsNozGeo = makeLatheProfile([
        [0, 0], [L.rNozzle, 0], [L.rNozzle * 0.72, 0.065 * S], [L.rNozzle * 0.45, 0.11 * S], [0, 0.11 * S]
    ], 10);
    const rcsCorners = [
        { tag: 'fl', sx: 1, sz: 1, z: 0.54 * S },
        { tag: 'fr', sx: -1, sz: 1, z: 0.54 * S },
        { tag: 'rl', sx: 1, sz: -1, z: -0.44 * S },
        { tag: 'rr', sx: -1, sz: -1, z: -0.44 * S }
    ];
    for (const c of rcsCorners) {
        const px = c.sx * (L.cabinW * 0.5 + 0.34 * S);
        const py = L.cabinBotY + L.cabinH * 0.58;
        const pz = c.z;
        makeStrutBetween(
            `lm_rcs_pylon_${c.tag}`,
            [c.sx * (L.cabinW * 0.44), py, pz * 0.88],
            [px, py, pz],
            [0.036 * S, 0.028 * S], matTrim, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
        const pod = markNamedPart(makeMesh(`lm_rcs_quad_${c.tag}`, rcsPodGeo, matFoil));
        pod.position.set(px, py, pz);
        animGroup.add(pod);

        const nozUp = makeMesh(`lm_rcs_${c.tag}_up`, rcsNozGeo, matSteel);
        nozUp.position.set(0, 0.17 * S, 0);
        nozUp.rotation.x = Math.PI;
        const nozDn = makeMesh(`lm_rcs_${c.tag}_dn`, rcsNozGeo, matSteel);
        nozDn.position.set(0, -0.17 * S, 0);
        const nozOut = makeMesh(`lm_rcs_${c.tag}_out`, rcsNozGeo, matSteel);
        nozOut.position.set(c.sx * 0.16 * S, 0, 0);
        nozOut.rotation.z = c.sx * Math.PI * 0.5;
        const nozFwd = makeMesh(`lm_rcs_${c.tag}_dir`, rcsNozGeo, matSteel);
        nozFwd.position.set(0, 0, c.sz * 0.16 * S);
        nozFwd.rotation.x = -c.sz * Math.PI * 0.5;
        pod.add(nozUp, nozDn, nozOut, nozFwd);
    }
    rcsPodGeo.dispose();
    rcsNozGeo.dispose();

    // ---- 6. Top Deck, Overhead Docking Tunnel & Optional Drogue (top_down Polish) ----
    const roofDeck = markNamedPart(makeMesh('lm_top_thermal_deck', makeRoundedBox(L.cabinW * 0.72, 0.08 * S, L.cabinD * 0.78, 0.022 * S, 2, 2.4), matThermal));
    roofDeck.position.set(0, L.roofY + 0.02 * S, 0.02 * S);
    animGroup.add(roofDeck);

    const dockBaseGeo = makeLatheProfile([
        [0, 0], [L.rDock * 1.12, 0], [L.rDock * 1.06, 0.10 * S], [L.rDock * 0.94, 0.12 * S], [0, 0.12 * S]
    ], 16);
    const dockRing = markNamedPart(makeMesh('lm_docking_ring', bakeConvexEdgeHighlight(dockBaseGeo), matSteel));
    dockRing.position.set(0, L.roofY + 0.05 * S, -0.05 * S);
    animGroup.add(dockRing);
    dockBaseGeo.dispose();

    // Circular Docking Alignment Target Decal
    const matDockDial = makeCanvasDecal('mat_lm_dock_target', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#191E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, w * 0.14); ctx2d.lineTo(w * 0.5, w * 0.86);
        ctx2d.moveTo(w * 0.14, h * 0.5); ctx2d.lineTo(w * 0.86, h * 0.5);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('lm_dock_target_decal', dockRing, matDockDial, [L.rDock * 1.56, L.rDock * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    if (L.hasDockingDrogue) {
        const drogueGeo = makeLatheProfile([
            [0, 0], [L.rDock * 0.88, 0], [L.rDock * 0.72, 0.14 * S],
            [L.rDock * 0.44, 0.22 * S], [L.rDock * 0.36, 0.24 * S], [0, 0.24 * S]
        ], 16);
        const drogue = markNamedPart(makeMesh('lm_docking_drogue', drogueGeo, matFoil));
        drogue.position.set(0, L.roofY + 0.16 * S, -0.05 * S);
        animGroup.add(drogue);
        drogueGeo.dispose();

        const handrailPts = [
            [-0.42 * S, L.roofY + 0.04 * S, 0.34 * S],
            [-0.42 * S, L.roofY + 0.20 * S, 0.34 * S],
            [0.42 * S, L.roofY + 0.20 * S, 0.34 * S],
            [0.42 * S, L.roofY + 0.04 * S, 0.34 * S]
        ];
        const handrail = makeMesh('lm_eva_roof_handrail', makeTaperedTube(handrailPts, 0.018 * S, 16, 8), matSteel);
        animGroup.add(handrail);
    }

    // ---- 7. Articulated S-Band Steerable Communications Dish (`turret_yaw_pivot` -> `dish_pitch_pivot`) ----
    const dishMastBaseY = L.roofY + 0.04 * S;
    const dishMastTopY = L.roofY + 0.34 * S;
    makeStrutBetween(
        'lm_sband_mast',
        [L.dishMastX, dishMastBaseY - 0.04 * S, L.dishMastZ],
        [L.dishMastX, dishMastTopY, L.dishMastZ],
        [0.044 * S, 0.036 * S], matTrim, { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    );

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [L.dishMastX, dishMastTopY, L.dishMastZ], {
        role: 'radar_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const yokeBase = makeMesh('lm_sband_yoke', makeRoundedBox(0.14 * S, 0.08 * S, 0.12 * S, 0.015 * S, 1, 2.4), matTrim);
    yokeBase.position.set(0, 0.03 * S, 0);
    turretYawPivot.add(yokeBase);

    const dishPitchPivot = markNamedPart(mountPivotAtLocal('dish_pitch_pivot', turretYawPivot, [0, 0.10 * S, 0], {
        role: 'radar_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 35] }
    }));
    const dishOffset = makeOffsetGroup(dishPitchPivot, 'dish_offset', { rot: [-0.28, 0, 0], pos: [0, 0, 0] });

    const dishGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rDish * 0.36, -0.03 * S], [L.rDish * 0.78, 0.02 * S],
        [L.rDish, 0.08 * S], [L.rDish * 0.92, 0.095 * S], [L.rDish * 0.30, 0.01 * S], [0, 0.005 * S]
    ], 18);
    dishGeo.rotateX(Math.PI * 0.5);
    const sbandDish = markNamedPart(makeMesh('lm_sband_parabolic_dish', dishGeo, matDishRotary));
    dishOffset.add(sbandDish);
    dishGeo.dispose();

    const feedHorn = makeMesh('lm_sband_feedhorn', makeRoundedBox(0.05 * S, 0.05 * S, 0.08 * S, 0.010 * S, 1, 2.4), matGlow, false);
    feedHorn.position.set(0, 0, 0.16 * S);
    dishOffset.add(feedHorn);

    for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI * 2) / 3;
        makeStrutBetween(
            `lm_sband_tripod_${i + 1}`,
            [Math.cos(a) * L.rDish * 0.68, Math.sin(a) * L.rDish * 0.68, 0.03 * S],
            [0, 0, 0.16 * S],
            0.009 * S, matSteel, { embed: 0.012 * S, radialSeg: 6, parent: dishOffset }
        );
    }

    // ---- 8. Optional Forward Rendezvous Radar Scanner (`rotor_pivot`) ----
    if (L.hasRendezvousRadar) {
        const radarBaseY = L.roofY + 0.04 * S;
        const radarTopY = L.roofY + 0.32 * S;
        makeStrutBetween(
            'lm_rendezvous_mast',
            [0, radarBaseY - 0.04 * S, L.radarMastZ],
            [0, radarTopY, L.radarMastZ],
            [0.042 * S, 0.034 * S], matTrim, { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
        );

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, radarTopY + 0.04 * S, L.radarMastZ + 0.04 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const radarDishGeo = makeLatheProfile([
            [0, -0.035 * S], [L.rRadar * 0.48, -0.025 * S], [L.rRadar, 0.055 * S],
            [L.rRadar * 0.90, 0.068 * S], [L.rRadar * 0.35, 0.01 * S], [0, 0.005 * S]
        ], 16);
        radarDishGeo.rotateX(Math.PI * 0.5);
        const radarDish = markNamedPart(makeMesh('lm_rendezvous_dish', radarDishGeo, matScannerRotary));
        rotorPivot.add(radarDish);
        radarDishGeo.dispose();

        const scannerBar = makeMesh('lm_rendezvous_scanner_bar', makeRoundedBox(L.rRadar * 1.45, 0.032 * S, 0.028 * S, 0.008 * S, 1, 2.4), matTrim);
        scannerBar.position.set(0, 0, 0.055 * S);
        rotorPivot.add(scannerBar);
    }

    // ---- 9. Port VHF Dipole Antenna Mast & Navigation Beacons (Asymmetric Balance) ----
    makeStrutBetween(
        'lm_vhf_mast',
        [L.vhfMastX, L.roofY, L.vhfMastZ],
        [L.vhfMastX, L.roofY + 0.44 * S, L.vhfMastZ],
        [0.022 * S, 0.014 * S], matSteel, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
    const vhfCross = makeMesh('lm_vhf_dipole', makeRoundedBox(0.28 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.4), matFoil);
    vhfCross.position.set(L.vhfMastX, L.roofY + 0.36 * S, L.vhfMastZ);
    animGroup.add(vhfCross);

    const beaconGeo = new THREE.SphereGeometry(0.048 * S, 10, 8);
    const topBeacon = makeMesh('lm_nav_beacon_top', beaconGeo, matGlow, false);
    topBeacon.position.set(L.vhfMastX, L.roofY + 0.46 * S, L.vhfMastZ);
    animGroup.add(topBeacon);

    for (const sgn of [-1, 1]) {
        const navPod = makeMesh(`lm_nav_light_${sgn > 0 ? 'l' : 'r'}`, beaconGeo, matGlow, false);
        navPod.position.set(sgn * (L.cabinW * 0.48), L.roofY - 0.14 * S, 0.04 * S + L.cabinD * 0.48);
        animGroup.add(navPod);
    }
    beaconGeo.dispose();

    // ---- 10. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.cabinW * 0.5 + 0.38 * S), L.cabinBotY + L.cabinH * 0.52, 0.34 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.roofY + (L.hasDockingDrogue ? 0.40 * S : 0.18 * S), -0.05 * S], [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx_1', animGroup, [0, 0.03 * S, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('turret_muzzle', dishPitchPivot, [0, 0, 0.22 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addCollider({
        name: 'col_ascent_cabin', type: 'box', parentNode: animGroup,
        center: [0, L.cabinBotY + L.cabinH * 0.5, 0.10 * S],
        halfExtents: [L.cabinW * 0.5 + L.rTankL * 0.52, L.cabinH * 0.5, L.cabinD * 0.5 + 0.18 * S],
        layer: 'mechanism'
    });
    addCollider({
        name: 'col_aft_bay', type: 'box', parentNode: animGroup,
        center: [0, L.cabinBotY + L.aftH * 0.54, aftZ],
        halfExtents: [L.aftW * 0.5 + 0.22 * S, L.aftH * 0.5, L.aftD * 0.5],
        layer: 'mechanism'
    });
    addCollider({
        name: 'col_interstage_base', type: 'box', parentNode: animGroup,
        center: [0, L.cabinBotY * 0.5, 0],
        halfExtents: [L.rRing, L.cabinBotY * 0.5, L.rRing],
        layer: 'mechanism'
    });
    addCollider({
        name: 'col_top_comms', type: 'box', parentNode: animGroup,
        center: [0, L.roofY + 0.24 * S, 0.12 * S],
        halfExtents: [L.cabinW * 0.48, 0.24 * S, 0.56 * S],
        layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {}
    });
}