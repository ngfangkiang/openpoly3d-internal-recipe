// Asset: harvester_dump_bed | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Hydraulic tipping harvester dump bed with coupled telescoping pistons, hinged tailgate & rotary discharge auger.

export const meta = {
    id: 'harvester_dump_bed',
    name: 'Harvester Dump Bed',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.95,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'hydraulic_dump', 'pipe_ports', 'cargo_hopper'],
    sceneTags: ['harvester', 'dump_bed', 'hopper', 'agricultural', 'hydraulic', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harvest_yellow', options: ['harvest_yellow', 'agri_green', 'crimson_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hasSideExtensions: { type: 'boolean', group: 'structure', default: true },
        hasCargoLoad: { type: 'boolean', group: 'structure', default: true },
        dumpAmount: { type: 'number', group: 'state', default: 0.12, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Harvest Yellow Full Bed',
            values: { colorway: 'harvest_yellow', accentColor: '', hasSideExtensions: true, hasCargoLoad: true, dumpAmount: 0.12, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stripped Bed',
            values: { colorway: 'agri_green', accentColor: '', hasSideExtensions: false, hasCargoLoad: false, dumpAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Crimson Tipping',
            values: { colorway: 'crimson_steel', accentColor: '', hasSideExtensions: true, hasCargoLoad: true, dumpAmount: 0.65, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Harvest Work Mode',
            values: { colorway: 'harvest_yellow', accentColor: '#FF9E2C', hasSideExtensions: true, hasCargoLoad: false, dumpAmount: 0.35, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'High-Dump Low-Side Bed',
            values: { colorway: 'agri_green', accentColor: '#00E5FF', hasSideExtensions: false, hasCargoLoad: true, dumpAmount: 0.85, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['combine_harvester_header', 'hydraulic_grain_auger', 'heavy_tractor_chassis', 'industrial_silo_hopper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harvest_yellow', 'agri_green', 'crimson_steel'], 'harvest_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hasSideExtensions = options.hasSideExtensions !== undefined ? Boolean(options.hasSideExtensions) : true;
    const hasCargoLoad = options.hasCargoLoad !== undefined ? Boolean(options.hasCargoLoad) : true;
    const dumpAmount = clamp(options.dumpAmount, 0.0, 1.0, 0.12);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, hasSideExtensions, hasCargoLoad, dumpAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        harvest_yellow: { body: '#E0A11B', trim: '#343B44', wood: '#9C6B3F', grain: '#E2C285', glow: '#FF9E2C' },
        agri_green: { body: '#2F7D44', trim: '#2E343C', wood: '#8B5E34', grain: '#DEC07C', glow: '#FFB703' },
        crimson_steel: { body: '#B8333D', trim: '#2B3038', wood: '#7A5230', grain: '#E5C687', glow: '#FF6B35' }
    };
    const pal = PALETTES[colorway] || PALETTES.harvest_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bedW: 2.12 * S,
        bedL: 3.16 * S,
        bedWallH: 0.78 * S,
        wallThick: 0.09 * S,
        floorThick: 0.11 * S,
        extH: 0.34 * S,
        railSpanX: 0.64 * S,
        frameH: 0.42 * S,
        trunnionY: 0.42 * S,
        trunnionZ: -1.30 * S,
        bedRearLocalZ: -0.20 * S,
        bedFrontLocalZ: 2.96 * S,
        rAuger: 0.145 * S,
        rPtoGear: 0.18 * S,
        rGauge: 0.095 * S,
        pistonX: 0.44 * S,
        bedTiltRad: -dumpAmount * (38 * Math.PI / 180),
        tailgateSwingRad: dumpAmount * (42 * Math.PI / 180)
    });

    const matBody = makeMat('mat_bed_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.42,
        metalness: 0.14,
        hdrClearcoat: 0.32,
        hdrClearcoatRoughness: 0.28,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matDarkIron = makeMat('mat_bed_iron', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.44,
        metalness: 0.52,
        hdrMetalness: 0.84,
        microKind: 'metal'
    });
    const matChrome = makeMat('mat_bed_chrome', 'metal_hardware', {
        color: '#D4DEE8',
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matAuger = makeMat('mat_bed_auger', 'metal_hardware', {
        color: '#B8C4D0',
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matPtoGear = makeMat('mat_bed_pto_gear', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_bed_rubber', 'secondary_trim', {
        color: '#252930',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matWood = makeMat('mat_bed_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matGrain = makeMat('mat_bed_grain', 'stone_mineral', {
        color: pal.grain,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'woven_basket'
    });
    const matBeacon = makeMat('mat_bed_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.6 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });
    const matTailLamp = makeMat('mat_bed_taillamp', 'emissive_core', {
        color: '#E53935',
        roughness: 0.14,
        metalness: 0.08,
        emissive: '#FF3B30',
        emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FF3B30',
        dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3B30',
        nightEmissiveIntensity: 1.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harvest_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bed_body) matByName.mat_bed_body.color.set(p.body);
        if (matByName.mat_bed_iron) matByName.mat_bed_iron.color.set(p.trim);
        if (matByName.mat_bed_wood) matByName.mat_bed_wood.color.set(p.wood);
        if (matByName.mat_bed_grain) matByName.mat_bed_grain.color.set(p.grain);
        if (matByName.mat_bed_beacon) {
            matByName.mat_bed_beacon.color.set(g);
            setDayEmissive(matByName.mat_bed_beacon, g, 0.28);
            setNightEmissive(matByName.mat_bed_beacon, g, 1.6);
        }
        if (matByName.mat_bed_taillamp) {
            setDayEmissive(matByName.mat_bed_taillamp, '#FF3B30', 0.25);
            setNightEmissive(matByName.mat_bed_taillamp, '#FF3B30', 1.55);
        }
    });

    // ---- 1. Heavy Welded Steel Subframe & Skid Base ----
    const subframeGroup = makeGroup('subframe_group');
    animGroup.add(subframeGroup);

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.24 * S, 2.94 * S, 0.02 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`subframe_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matDarkIron));
        rail.position.set(sgn * L.railSpanX, 0.22 * S, 0.08 * S);
        subframeGroup.add(rail);
    }
    railGeo.dispose();

    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.11 * S, 0.42 * S, 0.02 * S, 2, 2.5));
    const boltGeo = makeRoundedBox(0.05 * S, 0.04 * S, 0.05 * S, 0.008 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`subframe_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
            pad.position.set(sx * L.railSpanX, 0.055 * S, sz * 1.18 * S + 0.06 * S);
            subframeGroup.add(pad);

            const bolt = makeMesh(`subframe_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.railSpanX + 0.11 * S), 0.12 * S, sz * 1.18 * S + 0.06 * S);
            subframeGroup.add(bolt);
        }
    }
    footPadGeo.dispose();
    boltGeo.dispose();

    const crossBeamGeo = makeRoundedBox(L.railSpanX * 2.0 - 0.10 * S, 0.18 * S, 0.16 * S, 0.018 * S, 2, 2.5);
    const crossZs = [-1.24 * S, -0.40 * S, 0.24 * S, 1.38 * S];
    for (let i = 0; i < crossZs.length; i++) {
        const beam = makeMesh(`subframe_crossbeam_${i + 1}`, crossBeamGeo, matDarkIron);
        beam.position.set(0, 0.22 * S, crossZs[i]);
        subframeGroup.add(beam);
    }
    crossBeamGeo.dispose();

    const hitchPlate = markNamedPart(makeMesh('subframe_front_hitch', bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.26 * S, 0.14 * S, 0.022 * S, 2, 2.5)), matDarkIron));
    hitchPlate.position.set(0, 0.25 * S, 1.56 * S);
    subframeGroup.add(hitchPlate);

    const hitchRingGeo = new THREE.TorusGeometry(0.085 * S, 0.026 * S, 8, 16);
    hitchRingGeo.rotateX(Math.PI * 0.5);
    const hitchRing = makeMesh('subframe_tow_eye', hitchRingGeo, matChrome);
    hitchRing.position.set(0, 0.25 * S, 1.68 * S);
    subframeGroup.add(hitchRing);
    hitchRingGeo.dispose();

    // Rear trunnion pillow blocks & hinge pin at Z = L.trunnionZ
    const trunnionBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.24 * S, 0.024 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const block = makeMesh(`rear_trunnion_block_${sgn > 0 ? 'l' : 'r'}`, trunnionBlockGeo, matDarkIron);
        block.position.set(sgn * L.railSpanX, 0.36 * S, L.trunnionZ);
        subframeGroup.add(block);
    }
    trunnionBlockGeo.dispose();

    const trunnionPinGeo = makeLatheProfile([[0, -0.78 * S], [0.048 * S, -0.78 * S], [0.048 * S, 0.78 * S], [0, 0.78 * S]], 12);
    trunnionPinGeo.rotateZ(Math.PI * 0.5);
    const trunnionPin = markNamedPart(makeMesh('rear_trunnion_axle', trunnionPinGeo, matChrome));
    trunnionPin.position.set(0, L.trunnionY, L.trunnionZ);
    subframeGroup.add(trunnionPin);
    trunnionPinGeo.dispose();

    // Rear bumper guard + rubber mudflaps + tail lamps
    const rearBumper = markNamedPart(makeMesh('subframe_rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(1.88 * S, 0.14 * S, 0.14 * S, 0.02 * S, 2, 2.5)), matDarkIron));
    rearBumper.position.set(0, 0.22 * S, -1.44 * S);
    subframeGroup.add(rearBumper);

    const mudflapGeo = makeRoundedBox(0.34 * S, 0.16 * S, 0.03 * S, 0.008 * S, 1, 2.5);
    const tailLampGeo = makeRoundedBox(0.16 * S, 0.075 * S, 0.04 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const flap = makeMesh(`rear_mudflap_${sgn > 0 ? 'l' : 'r'}`, mudflapGeo, matRubber);
        flap.position.set(sgn * 0.70 * S, 0.11 * S, -1.46 * S);
        subframeGroup.add(flap);

        const lamp = makeMesh(`rear_tail_lamp_${sgn > 0 ? 'l' : 'r'}`, tailLampGeo, matTailLamp, false);
        lamp.position.set(sgn * 0.78 * S, 0.22 * S, -1.51 * S);
        subframeGroup.add(lamp);
    }
    mudflapGeo.dispose();
    tailLampGeo.dispose();

    // ---- 2. Hero Asymmetry: Left (+X) Hydraulic Power Pack & Right (-X) Tool Box + PTO Drive Gear ----
    const hydTank = markNamedPart(makeMesh('hydraulic_reservoir', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.46 * S, 0.028 * S, 2, 2.5)), matDarkIron));
    hydTank.position.set(L.railSpanX + 0.20 * S, 0.25 * S, 0.72 * S);
    subframeGroup.add(hydTank);

    const gaugeDialGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.042 * S], [L.rGauge * 0.88, 0.048 * S], [0, 0.048 * S]
    ], 16);
    gaugeDialGeo.rotateZ(-Math.PI * 0.5);
    const gaugeBody = makeMesh('hydraulic_gauge_body', gaugeDialGeo, matChrome);
    gaugeBody.position.set(L.railSpanX + 0.33 * S, 0.29 * S, 0.80 * S);
    subframeGroup.add(gaugeBody);
    gaugeDialGeo.dispose();

    const matGauge = makeCanvasDecal('mat_bed_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B30';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.15, Math.PI * 0.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.78, h * 0.32);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.2,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.2
    });
    mountSurfaceDecal('hydraulic_gauge_face', gaugeBody, matGauge, [L.rGauge * 1.65, L.rGauge * 1.65], {
        face: '+x',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: subframeGroup
    });

    const portFlangeGeo = makeLatheProfile([[0.036 * S, 0], [0.068 * S, 0], [0.068 * S, 0.025 * S], [0.052 * S, 0.025 * S], [0.052 * S, 0.08 * S], [0.036 * S, 0.08 * S]], 12);
    for (let i = 0; i < 2; i++) {
        const port = makeMesh(`hydraulic_port_flange_${i + 1}`, portFlangeGeo, matChrome);
        port.rotation.z = -Math.PI * 0.5;
        port.position.set(L.railSpanX + 0.32 * S, 0.20 * S, 0.54 * S + i * 0.14 * S);
        subframeGroup.add(port);
    }
    portFlangeGeo.dispose();

    const hoseCurve = makeTaperedTube([
        [L.railSpanX + 0.18 * S, 0.22 * S, 0.52 * S],
        [L.railSpanX + 0.10 * S, 0.18 * S, 0.36 * S],
        [L.pistonX, 0.22 * S, 0.26 * S]
    ], 0.022 * S, 12, 8);
    subframeGroup.add(makeMesh('hydraulic_supply_hose', hoseCurve, matRubber));
    hoseCurve.dispose();

    // Right (-X) welded steel utility box + step stirrup
    const toolBox = markNamedPart(makeMesh('subframe_toolbox', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.42 * S, 0.022 * S, 2, 2.5)), matDarkIron));
    toolBox.position.set(-(L.railSpanX + 0.18 * S), 0.24 * S, 0.72 * S);
    subframeGroup.add(toolBox);

    const toolClasp = makeMesh('toolbox_clasp', makeRoundedBox(0.03 * S, 0.08 * S, 0.07 * S, 0.006 * S, 1, 2.5), matPtoGear);
    toolClasp.position.set(-(L.railSpanX + 0.305 * S), 0.25 * S, 0.72 * S);
    subframeGroup.add(toolClasp);

    // Front-Right (-X) PTO Rotary Drive Gear (gear_pivot spinning on Z, radial_z AO)
    const ptoHousing = makeMesh('pto_gearbox_housing', makeRoundedBox(0.22 * S, 0.24 * S, 0.26 * S, 0.024 * S, 2, 2.5), matDarkIron);
    ptoHousing.position.set(-(L.railSpanX - 0.14 * S), 0.24 * S, 1.38 * S);
    subframeGroup.add(ptoHousing);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-(L.railSpanX - 0.14 * S), 0.24 * S, 1.56 * S], {
        role: 'pto_drive_gear',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 30, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ptoCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rPtoGear, L.rPtoGear * 0.78, 0.48), 0.065 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('pto_drive_cog', ptoCogGeo, matPtoGear)));
    ptoCogGeo.dispose();

    const ptoHubGeo = makeLatheProfile([[0, -0.05 * S], [0.06 * S, -0.05 * S], [0.06 * S, 0.05 * S], [0, 0.05 * S]], 12);
    ptoHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('pto_drive_hub', ptoHubGeo, matChrome));
    ptoHubGeo.dispose();

    // ---- 3. Articulated Tipping Dump Bed (bed_pivot -> bed_tilt_offset) ----
    const bedPivot = markNamedPart(mountPivotAtLocal('bed_pivot', animGroup, [0, L.trunnionY, L.trunnionZ], {
        role: 'dump_bed_tilt',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-42, 0] },
        defaultOpenRatio: dumpAmount
    }));
    const bedHost = makeOffsetGroup(bedPivot, 'bed_tilt_offset', { rot: [L.bedTiltRad, 0, 0] });

    const bedCenterZ = (L.bedRearLocalZ + L.bedFrontLocalZ) * 0.5;
    const floorY = 0.09 * S;

    // Bed floor plate & under-bed longitudinal runner beams
    const bedFloor = markNamedPart(makeMesh('bed_floor_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.floorThick, L.bedL, 0.022 * S, 2, 2.5)), matBody));
    bedFloor.position.set(0, floorY, bedCenterZ);
    bedHost.add(bedFloor);

    const runnerGeo = makeRoundedBox(0.12 * S, 0.09 * S, L.bedL - 0.16 * S, 0.014 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const runner = makeMesh(`bed_runner_${sgn > 0 ? 'l' : 'r'}`, runnerGeo, matDarkIron);
        runner.position.set(sgn * L.railSpanX, 0.005 * S, bedCenterZ + 0.04 * S);
        bedHost.add(runner);
    }
    runnerGeo.dispose();

    // Left & Right heavy steel side walls with vertical stiffening ribs & rolled top rails
    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, L.bedWallH, L.bedL, 0.018 * S, 2, 2.5));
    const topLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick + 0.05 * S, 0.075 * S, L.bedL + 0.04 * S, 0.018 * S, 2, 2.5));
    const sideRibGeo = makeRoundedBox(0.055 * S, L.bedWallH - 0.06 * S, 0.085 * S, 0.012 * S, 1, 2.5);
    const ribZs = [L.bedRearLocalZ + 0.16 * S, L.bedRearLocalZ + 0.86 * S, L.bedFrontLocalZ - 0.86 * S, L.bedFrontLocalZ - 0.16 * S];

    const sideWalls = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wallX = sgn * (L.bedW * 0.5 - L.wallThick * 0.5);
        const wall = markNamedPart(makeMesh(`bed_side_wall_${tag}`, sideWallGeo, matBody));
        wall.position.set(wallX, floorY + L.floorThick * 0.5 + L.bedWallH * 0.5 - 0.015 * S, bedCenterZ);
        bedHost.add(wall);
        sideWalls[tag] = wall;

        const lip = makeMesh(`bed_top_rail_${tag}`, topLipGeo, matDarkIron);
        lip.position.set(wallX, floorY + L.floorThick * 0.5 + L.bedWallH + 0.01 * S, bedCenterZ);
        bedHost.add(lip);

        for (let r = 0; r < ribZs.length; r++) {
            const rib = makeMesh(`bed_side_rib_${tag}_${r + 1}`, sideRibGeo, matBody);
            rib.position.set(sgn * (L.bedW * 0.5 + 0.012 * S), floorY + L.floorThick * 0.5 + L.bedWallH * 0.5 - 0.015 * S, ribZs[r]);
            bedHost.add(rib);
        }
    }
    sideWallGeo.dispose();
    topLipGeo.dispose();
    sideRibGeo.dispose();

    // Front headboard + cab-guard protective brow canopy
    const headboardH = L.bedWallH + 0.24 * S;
    const frontHeadboard = markNamedPart(makeMesh('bed_front_headboard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.02 * S, headboardH, L.wallThick + 0.02 * S, 0.022 * S, 2, 2.5)), matBody));
    frontHeadboard.position.set(0, floorY + L.floorThick * 0.5 + headboardH * 0.5 - 0.015 * S, L.bedFrontLocalZ - L.wallThick * 0.5);
    bedHost.add(frontHeadboard);

    const browCanopy = markNamedPart(makeMesh('bed_cab_guard_brow', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.06 * S, 0.075 * S, 0.44 * S, 0.018 * S, 2, 2.5)), matDarkIron));
    browCanopy.position.set(0, floorY + L.floorThick * 0.5 + headboardH - 0.01 * S, L.bedFrontLocalZ + 0.14 * S);
    browCanopy.rotation.x = 0.14;
    bedHost.add(browCanopy);

    for (const sgn of [-1, 1]) {
        const gusset = makeStrutBetween(
            `brow_gusset_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.bedW * 0.42), floorY + L.floorThick * 0.5 + headboardH - 0.24 * S, L.bedFrontLocalZ + 0.01 * S],
            [sgn * (L.bedW * 0.42), floorY + L.floorThick * 0.5 + headboardH - 0.04 * S, L.bedFrontLocalZ + 0.28 * S],
            0.026 * S,
            matDarkIron,
            { embed: 0.02 * S, parent: bedHost }
        );
        bedHost.add(gusset);
    }

    // Top-front amber work beacons on headboard corners
    const beaconBaseGeo = makeLatheProfile([[0.055 * S, 0], [0.055 * S, 0.03 * S], [0.042 * S, 0.045 * S], [0, 0.045 * S]], 10);
    const beaconBulbGeo = new THREE.SphereGeometry(0.048 * S, 10, 8);
    for (const sgn of [-1, 1]) {
        const bBase = makeMesh(`bed_beacon_base_${sgn > 0 ? 'l' : 'r'}`, beaconBaseGeo, matDarkIron);
        bBase.position.set(sgn * (L.bedW * 0.43), floorY + L.floorThick * 0.5 + headboardH + 0.03 * S, L.bedFrontLocalZ - 0.04 * S);
        const bBulb = makeMesh(`bed_work_beacon_${sgn > 0 ? 'l' : 'r'}`, beaconBulbGeo, matBeacon, false);
        bBulb.position.set(sgn * (L.bedW * 0.43), floorY + L.floorThick * 0.5 + headboardH + 0.085 * S, L.bedFrontLocalZ - 0.04 * S);
        bedHost.add(bBase, bBulb);
    }
    beaconBaseGeo.dispose();
    beaconBulbGeo.dispose();

    // 512px Side & Front Industrial Stencil Decals
    const matSideStencil = makeCanvasDecal('mat_bed_side_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = '#E0A11B';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HD-400', w * 0.5, h * 0.46, w - 72);
        ctx2d.fillStyle = '#E0A11B';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('HARVESTER DUMP', w * 0.5, h * 0.74, w - 72);
    }, { width: 512, height: 256, roughness: 0.46 });

    mountSurfaceDecal('bed_stencil_l', sideWalls.l, matSideStencil, [0.96 * S, 0.44 * S], {
        face: '+x',
        surfaceOffset: 0.005 * S,
        parent: bedHost
    });
    mountSurfaceDecal('bed_stencil_r', sideWalls.r, matSideStencil, [0.96 * S, 0.44 * S], {
        face: '-x',
        surfaceOffset: 0.005 * S,
        parent: bedHost
    });

    // ---- 4. Optional Structure: Removable Slatted Wood/Steel Side Extensions ----
    const wallTopLocalY = floorY + L.floorThick * 0.5 + L.bedWallH + 0.04 * S;
    if (hasSideExtensions) {
        const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.13 * S, L.bedL - 0.10 * S, 0.01 * S, 1, 2.5));
        const stakeGeo = makeRoundedBox(0.068 * S, L.extH + 0.06 * S, 0.068 * S, 0.01 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const extX = sgn * (L.bedW * 0.5 - L.wallThick * 0.5);
            for (let p = 0; p < 2; p++) {
                const plank = makeMesh(`bed_ext_plank_${tag}_${p + 1}`, plankGeo, matWood);
                plank.position.set(extX, wallTopLocalY + 0.08 * S + p * 0.16 * S, bedCenterZ);
                plank.rotation.x = (rand() - 0.5) * 0.012;
                bedHost.add(plank);
            }
            for (let k = 0; k < ribZs.length; k++) {
                const stake = makeMesh(`bed_ext_stake_${tag}_${k + 1}`, stakeGeo, matDarkIron);
                stake.position.set(extX + sgn * 0.012 * S, wallTopLocalY + L.extH * 0.5 - 0.01 * S, ribZs[k]);
                bedHost.add(stake);
            }
        }
        plankGeo.dispose();
        stakeGeo.dispose();
    }

    // ---- 5. Optional Structure: Sculpted Harvested Grain / Crop Load ----
    if (hasCargoLoad) {
        const moundH = hasSideExtensions ? 0.58 * S : 0.40 * S;
        const grainMain = markNamedPart(makeMesh('bed_cargo_grain_mound', makeSmoothBlob(1.0 * S, {
            wSeg: 18,
            hSeg: 14,
            amp: 0.06,
            freq: 2.6,
            scaleX: (L.bedW * 0.5 - L.wallThick - 0.06 * S) / S,
            scaleY: moundH / S,
            scaleZ: (L.bedL * 0.44) / S,
            seed: 42
        }), matGrain));
        grainMain.position.set(0, floorY + L.floorThick * 0.5 + moundH * 0.62, bedCenterZ + 0.08 * S);
        bedHost.add(grainMain);

        const grainCrest = makeMesh('bed_cargo_grain_crest', makeSmoothBlob(0.55 * S, {
            wSeg: 12,
            hSeg: 10,
            amp: 0.08,
            freq: 3.1,
            scaleX: 1.05,
            scaleY: 0.48,
            scaleZ: 1.55,
            seed: 91
        }), matGrain);
        grainCrest.position.set(0.06 * S, floorY + L.floorThick * 0.5 + moundH * 1.12, bedCenterZ + 0.18 * S);
        bedHost.add(grainCrest);
    }

    // ---- 6. Rotary Discharge Auger (rotor_pivot centered at [0,0,0], radial_x AO) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', bedHost, [0, floorY + L.floorThick * 0.5 + L.rAuger * 1.05, L.bedRearLocalZ + 0.24 * S], {
        role: 'auger_rotor',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const augerLen = L.bedW - L.wallThick * 2.0 - 0.04 * S;
    const shaftGeo = makeLatheProfile([
        [0, -augerLen * 0.5], [0.052 * S, -augerLen * 0.5], [0.052 * S, augerLen * 0.5], [0, augerLen * 0.5]
    ], 12);
    shaftGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('auger_central_shaft', shaftGeo, matAuger)));
    shaftGeo.dispose();

    const paddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(6, L.rAuger, L.rAuger * 0.52, 0.42), 0.036 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }));
    const paddleCount = 7;
    for (let i = 0; i < paddleCount; i++) {
        const u = (i / (paddleCount - 1)) - 0.5;
        const paddle = makeMesh(`auger_flight_${i + 1}`, paddleGeo, matAuger);
        paddle.position.set(u * (augerLen - 0.16 * S), 0, 0);
        paddle.rotation.x = i * (Math.PI / 3);
        rotorPivot.add(paddle);
    }
    paddleGeo.dispose();

    // ---- 7. Articulated Hinged Rear Tailgate (tailgate_pivot -> tailgate_swing_offset) ----
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', bedHost, [0, wallTopLocalY - 0.05 * S, L.bedRearLocalZ + 0.045 * S], {
        role: 'tailgate_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [0, 55] },
        defaultOpenRatio: dumpAmount
    }));
    const tailgateHost = makeOffsetGroup(tailgatePivot, 'tailgate_swing_offset', { rot: [L.tailgateSwingRad, 0, 0] });

    const gateW = L.bedW - L.wallThick * 2.0 - 0.02 * S;
    const gateH = L.bedWallH - 0.02 * S;
    const gatePanel = markNamedPart(makeMesh('tailgate_main_panel', bakeConvexEdgeHighlight(makeRoundedBox(gateW, gateH, 0.082 * S, 0.016 * S, 2, 2.5)), matBody));
    gatePanel.position.set(0, -gateH * 0.5 + 0.02 * S, 0);
    tailgateHost.add(gatePanel);

    const gateRibGeo = makeRoundedBox(gateW - 0.06 * S, 0.065 * S, 0.045 * S, 0.01 * S, 1, 2.5);
    for (let r = 0; r < 2; r++) {
        const gRib = makeMesh(`tailgate_rib_${r + 1}`, gateRibGeo, matDarkIron);
        gRib.position.set(0, -0.14 * S - r * 0.46 * S, -0.04 * S);
        tailgateHost.add(gRib);
    }
    gateRibGeo.dispose();

    const hingeKnuckleGeo = makeLatheProfile([[0, -0.05 * S], [0.042 * S, -0.05 * S], [0.042 * S, 0.05 * S], [0, 0.05 * S]], 10);
    hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const knuckle = makeMesh(`tailgate_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matChrome);
        knuckle.position.set(sgn * (gateW * 0.46), 0, 0);
        tailgateHost.add(knuckle);
    }
    hingeKnuckleGeo.dispose();

    const matRearHazard = makeCanvasDecal('mat_bed_rear_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E0A11B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C2026';
        for (let x = -h; x < w + h; x += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 32, 0);
            ctx2d.lineTo(x + 32 - h * 0.5, h);
            ctx2d.lineTo(x - h * 0.5, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.14, h * 0.22, w * 0.72, h * 0.56);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION · HYDRAULIC DUMP', w * 0.5, h * 0.58, w * 0.68);
    }, { width: 512, height: 160, roughness: 0.48 });

    mountSurfaceDecal('tailgate_hazard_stripe', gatePanel, matRearHazard, [1.28 * S, 0.28 * S], {
        face: '-z',
        surfaceOffset: 0.005 * S,
        parent: tailgateHost
    });

    // ---- 8. Coupled Twin Telescoping Hydraulic Lift Pistons (look_at_pair) ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `lift_piston_${tag}`,
            animGroup,
            [sgn * L.pistonX, 0.24 * S, 0.24 * S],
            bedHost,
            [sgn * L.pistonX, 0.04 * S, 1.88 * S],
            [0.068 * S, 0.042 * S],
            { cylinder: matDarkIron, rod: matChrome },
            { embed: 0.025 * S, maxStrokeRatio: 2.6 }
        );
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [L.railSpanX + 0.40 * S, 0.20 * S, 0.54 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.railSpanX + 0.40 * S, 0.20 * S, 0.68 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('cargo_slot_1', bedHost, [0, floorY + L.floorThick * 0.5 + 0.02 * S, bedCenterZ + 0.62 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', bedHost, [0, floorY + L.floorThick * 0.5 + 0.02 * S, bedCenterZ - 0.52 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(subframeGroup, { name: 'col_subframe', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(bedHost, { name: 'col_dump_bed', type: 'box', parentNode: bedHost, layer: 'mechanism' });
    addAutoCollider(tailgateHost, { name: 'col_tailgate', type: 'box', parentNode: tailgateHost, layer: 'mechanism' });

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