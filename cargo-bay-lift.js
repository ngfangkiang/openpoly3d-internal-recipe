// Asset: cargo_bay_lift | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Twin-tower hydraulic cargo bay lift with telescoping rams, winch rotor, planetary drive gear, and cargo deck sockets.

export const meta = {
    id: 'cargo_bay_lift',
    name: 'Cargo Bay Lift',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cargo_lift', 'rotary_machinery', 'pipe_ports'],
    sceneTags: ['cargo_bay', 'lift', 'elevator', 'space', 'hangar', 'industrial', 'machinery', 'hydraulic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_hazard', options: ['orbital_hazard', 'deck_steel', 'colony_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        liftHeight: { type: 'number', group: 'proportion', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasSafetyRails: { type: 'boolean', group: 'structure', default: true },
        hasOverheadGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Hazard Bay Lift',
            values: { colorway: 'orbital_hazard', accentColor: '', liftHeight: 0.35, hasSafetyRails: true, hasOverheadGantry: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Low-Profile Deck Lift',
            values: { colorway: 'deck_steel', accentColor: '', liftHeight: 0.0, hasSafetyRails: false, hasOverheadGantry: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elevated Heavy Gantry',
            values: { colorway: 'colony_white', accentColor: '', liftHeight: 0.85, hasSafetyRails: true, hasOverheadGantry: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Hangar Shift',
            values: { colorway: 'orbital_hazard', accentColor: '#00E5FF', liftHeight: 0.50, hasSafetyRails: true, hasOverheadGantry: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Top Rail Platform',
            values: { colorway: 'deck_steel', accentColor: '#FF9E2C', liftHeight: 0.20, hasSafetyRails: true, hasOverheadGantry: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_cargo_container', 'hangar_gantry_crane', 'airlock_blast_door', 'docking_power_conduit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, buildTelescopingPiston,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_hazard', 'deck_steel', 'colony_white'], 'orbital_hazard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const liftHeight = clamp(options.liftHeight, 0.0, 1.0, 0.35);
    const hasSafetyRails = options.hasSafetyRails !== undefined ? Boolean(options.hasSafetyRails) : true;
    const hasOverheadGantry = options.hasOverheadGantry !== undefined ? Boolean(options.hasOverheadGantry) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, liftHeight, hasSafetyRails, hasOverheadGantry, nightMode, scale: S });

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
        orbital_hazard: {
            frame: '#D99326',
            trim: '#363D47',
            base: '#252A33',
            machined: '#C4CFD9',
            gear: '#D4A24C',
            glow: '#FF9E2C',
            screen: '#00E5FF'
        },
        deck_steel: {
            frame: '#4F5D6E',
            trim: '#2D343E',
            base: '#20242C',
            machined: '#BCC8D4',
            gear: '#B8C4D0',
            glow: '#00E5FF',
            screen: '#3FB950'
        },
        colony_white: {
            frame: '#DCE3EC',
            trim: '#3D4856',
            base: '#2B313B',
            machined: '#C8D2DC',
            gear: '#D4A24C',
            glow: '#FF3B6B',
            screen: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_hazard;
    const glowHex = resolveHex(accentColor, pal.glow);
    const screenHex = resolveHex(accentColor, pal.screen);

    const L = strictLayout({
        S,
        baseW: 2.38 * S,
        baseH: 0.20 * S,
        baseD: 1.98 * S,
        towerX: 1.02 * S,
        towerZ: -0.14 * S,
        towerW: 0.26 * S,
        towerD: 0.34 * S,
        towerH: 2.18 * S,
        deckW: 1.72 * S,
        deckH: 0.14 * S,
        deckD: 1.62 * S,
        deckRestY: 0.34 * S,
        maxTravel: 1.12 * S,
        liftTravelY: liftHeight * 1.12 * S,
        gantryY: 2.34 * S,
        pistonX: 0.62 * S,
        rGear: 0.21 * S,
        rWinch: 0.13 * S,
        rGauge: 0.095 * S,
        rPistonCyl: 0.058 * S,
        rPistonRod: 0.036 * S,
        rRail: 0.028 * S,
        rCable: 0.014 * S,
        railH: 0.44 * S,
        rampLen: 0.42 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBase = makeMat('mat_lift_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matFrame = makeMat('mat_lift_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.32, hdrMetalness: 0.64, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_lift_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.42, hdrMetalness: 0.72, microKind: 'rubber'
    });
    const matMachined = makeMat('mat_lift_machined', 'metal_hardware', {
        color: pal.machined, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGear = makeMat('mat_lift_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matWinch = makeMat('mat_lift_winch', 'metal_hardware', {
        color: pal.machined, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matGlow = makeMat('mat_lift_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_hazard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lift_frame) matByName.mat_lift_frame.color.set(p.frame);
        if (matByName.mat_lift_trim) matByName.mat_lift_trim.color.set(p.trim);
        if (matByName.mat_lift_base) matByName.mat_lift_base.color.set(p.base);
        if (matByName.mat_lift_gear) matByName.mat_lift_gear.color.set(p.gear);
        if (matByName.mat_lift_beacon) {
            matByName.mat_lift_beacon.color.set(g);
            setDayEmissive(matByName.mat_lift_beacon, g, 0.30);
            setNightEmissive(matByName.mat_lift_beacon, g, 1.55);
        }
    });

    // ---- 1. Base Plinth, Sump Bay & Corner Anchors ----
    const basePlinth = markNamedPart(makeMesh(
        'lift_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smooth)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const sumpBay = makeMesh(
        'lift_sump_bay',
        makeRecessedPanel(1.52 * S, 0.055 * S, 1.32 * S, 0.09 * S, 0.032 * S, 0.012 * S, { upAxis: '+y' }),
        matTrim
    );
    sumpBay.position.set(0, L.baseH + 0.016 * S, 0.02 * S);
    animGroup.add(sumpBay);

    const bumperGeo = makeRoundedBox(1.42 * S, 0.11 * S, 0.08 * S, 0.022 * S, 2, 2.5);
    for (const sz of [-1, 1]) {
        const bumper = makeMesh(`lift_base_bumper_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matTrim);
        bumper.position.set(0, L.baseH * 0.52, sz * (L.baseD * 0.5 + 0.02 * S));
        animGroup.add(bumper);
    }
    bumperGeo.dispose();

    const anchorPlateGeo = makeRoundedBox(0.24 * S, 0.038 * S, 0.24 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.026 * S], [0.020 * S, 0.034 * S], [0, 0.034 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * (L.baseW * 0.43);
            const pz = sz * (L.baseD * 0.42);
            const plate = makeMesh(`lift_anchor_plate_${tag}`, anchorPlateGeo, matTrim);
            plate.position.set(px, L.baseH + 0.012 * S, pz);
            const bolt = makeMesh(`lift_anchor_bolt_${tag}`, boltGeo, matMachined);
            bolt.position.set(px, L.baseH + 0.024 * S, pz);
            animGroup.add(plate, bolt);
        }
    }
    anchorPlateGeo.dispose();
    boltGeo.dispose();

    // ---- 2. Twin Guide Towers, Guide Rails & Rear Manifolds ----
    const towerCollarGeo = makeRoundedBox(L.towerW + 0.10 * S, 0.16 * S, L.towerD + 0.12 * S, 0.022 * S, 2, L.smooth);
    const towerCapGeo = makeRoundedBox(L.towerW + 0.06 * S, 0.09 * S, L.towerD + 0.06 * S, 0.018 * S, 2, L.smooth);
    const towerBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.026 * S, 2, L.smooth, 0.94));
    const rearFinGeo = makeRoundedBox(0.18 * S, 0.032 * S, 0.065 * S, 0.008 * S, 1, 2.5);

    const towerNodes = [];
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const tx = sx * L.towerX;

        const collar = makeMesh(`lift_tower_collar_${tag}`, towerCollarGeo, matTrim);
        collar.position.set(tx, L.baseH + 0.06 * S, L.towerZ);

        const tower = markNamedPart(makeMesh(`lift_guide_tower_${tag}`, towerBodyGeo, matFrame));
        tower.position.set(tx, L.baseH + L.towerH * 0.5 - 0.02 * S, L.towerZ);
        towerNodes.push(tower);

        const cap = makeMesh(`lift_tower_cap_${tag}`, towerCapGeo, matTrim);
        cap.position.set(tx, L.baseH + L.towerH + 0.01 * S, L.towerZ);

        const guideChannel = makeMesh(
            `lift_guide_channel_${tag}`,
            makeRecessedPanel(0.055 * S, L.towerH - 0.26 * S, 0.18 * S, 0.032 * S, 0.026 * S, 0.008 * S, { upAxis: sx > 0 ? '-x' : '+x' }),
            matTrim
        );
        guideChannel.position.set(tx - sx * (L.towerW * 0.5 + 0.012 * S), L.baseH + L.towerH * 0.5, L.towerZ);

        const rail = makeStrutBetween(
            `lift_guide_rail_${tag}`,
            [tx - sx * (L.towerW * 0.5 + 0.016 * S), L.baseH + 0.06 * S, L.towerZ],
            [tx - sx * (L.towerW * 0.5 + 0.016 * S), L.baseH + L.towerH - 0.08 * S, L.towerZ],
            L.rRail,
            matMachined,
            { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
        );

        const gusset = makeStrutBetween(
            `lift_tower_gusset_${tag}`,
            [tx, L.baseH + 0.04 * S, L.towerZ - 0.52 * S],
            [tx, L.baseH + 0.62 * S, L.towerZ - 0.12 * S],
            0.036 * S,
            matTrim,
            { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );

        for (let f = 0; f < 4; f++) {
            const fin = makeMesh(`lift_tower_fin_${tag}_${f + 1}`, rearFinGeo, matTrim);
            fin.position.set(tx, L.baseH + 0.78 * S + f * 0.28 * S, L.towerZ - L.towerD * 0.5 - 0.022 * S);
            animGroup.add(fin);
        }

        animGroup.add(collar, tower, cap, guideChannel);
        void rail;
        void gusset;
    }
    towerCollarGeo.dispose();
    towerCapGeo.dispose();
    towerBodyGeo.dispose();
    rearFinGeo.dispose();

    // Rear Hydraulic Pipe Flanges & Braided Conduits (Back-3/4 Detail + Pipe Ports)
    const flangeGeo = makeLatheProfile([
        [0.068 * S, 0], [0.125 * S, 0], [0.125 * S, 0.032 * S],
        [0.095 * S, 0.032 * S], [0.095 * S, 0.14 * S], [0.068 * S, 0.14 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * 0.54 * S;
        const port = makeMesh(`lift_rear_flange_${tag}`, flangeGeo, matTrim);
        port.rotation.x = -Math.PI * 0.5;
        port.position.set(px, L.baseH + 0.12 * S, -L.baseD * 0.5 + 0.04 * S);
        animGroup.add(port);

        const hoseGeo = makeTaperedTube([
            [px, L.baseH + 0.12 * S, -L.baseD * 0.5 + 0.04 * S],
            [px, L.baseH + 0.14 * S, -L.baseD * 0.34],
            [sx * (L.towerX - 0.08 * S), L.baseH + 0.18 * S, L.towerZ - 0.24 * S],
            [sx * L.towerX, L.baseH + 0.36 * S, L.towerZ - 0.12 * S]
        ], 0.032 * S, 16, 8);
        animGroup.add(makeMesh(`lift_hydraulic_hose_${tag}`, hoseGeo, matTrim));
        hoseGeo.dispose();
    }
    flangeGeo.dispose();

    const rearPlate = makeMesh(
        'lift_rear_spec_plate',
        makeRoundedBox(0.68 * S, 0.26 * S, 0.045 * S, 0.01 * S, 1, 2.5),
        matTrim
    );
    rearPlate.position.set(0, L.baseH + 0.14 * S, -L.baseD * 0.45);
    animGroup.add(rearPlate);

    const matRearHazard = makeCanvasDecal('mat_lift_rear_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2129';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B705';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 22, 0);
            ctx2d.lineTo(i - 18, h); ctx2d.lineTo(i - 40, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(46, 36, w - 92, h - 72);
        ctx2d.strokeStyle = '#F2B705';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(50, 40, w - 100, h - 80);
        ctx2d.fillStyle = '#EEF4FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HYDRAULIC BAY 04', w * 0.5, h * 0.5, w - 120);
    }, { width: 512, height: 192, transparent: false, roughness: 0.45 });
    mountSurfaceDecal('lift_rear_hazard_decal', rearPlate, matRearHazard, [0.60 * S, 0.21 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 3. Hero Asymmetry A: Right-Side (-X) HPU Motor, Pressure Gauge & Spinning Gear ----
    const hpuX = -L.towerX - 0.24 * S;
    const hpuBox = markNamedPart(makeMesh(
        'lift_hpu_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.54 * S, 0.46 * S, 0.028 * S, 2, L.smooth)),
        matTrim
    ));
    hpuBox.position.set(hpuX, L.baseH + 0.34 * S, L.towerZ + 0.04 * S);
    animGroup.add(hpuBox);

    const accumGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.105 * S, 0.04 * S],
        [0.105 * S, 0.38 * S], [0.082 * S, 0.44 * S], [0, 0.46 * S]
    ], 14);
    const accumTank = makeMesh('lift_accumulator_tank', accumGeo, matFrame);
    accumTank.position.set(hpuX - 0.02 * S, L.baseH + 0.59 * S, L.towerZ - 0.06 * S);
    animGroup.add(accumTank);
    accumGeo.dispose();

    const gaugeBezelGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.038 * S],
        [L.rGauge * 0.96, 0.048 * S], [0, 0.048 * S]
    ], 18);
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = makeMesh('lift_pressure_gauge_bezel', gaugeBezelGeo, matMachined);
    gaugeBezel.position.set(hpuX, L.baseH + 0.50 * S, L.towerZ + 0.28 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matGauge = makeCanvasDecal('mat_lift_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.85, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#EEF4FA';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('lift_pressure_gauge_face', gaugeBezel, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [hpuX, L.baseH + 0.25 * S, L.towerZ + 0.31 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.068 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('lift_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.055 * S], [0.068 * S, -0.055 * S], [0.068 * S, 0.055 * S], [0, 0.055 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('lift_drive_gear_hub', gearHubGeo, matTrim));
    gearHubGeo.dispose();

    // ---- 4. Hero Asymmetry B: Left-Side (+X) Operator Control Console ----
    const conX = L.towerX + 0.24 * S;
    const conZ = L.towerZ + 0.58 * S;
    const conPost = makeMesh(
        'lift_console_pedestal',
        makeRoundedBox(0.18 * S, 0.88 * S, 0.20 * S, 0.022 * S, 2, L.smooth),
        matTrim
    );
    conPost.position.set(conX, L.baseH + 0.42 * S, conZ);

    const conHead = markNamedPart(makeMesh(
        'lift_console_head',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.26 * S, 0.28 * S, 0.024 * S, 2, L.smooth)),
        matFrame
    ));
    conHead.position.set(conX, L.baseH + 0.94 * S, conZ + 0.02 * S);
    conHead.rotation.x = -0.34;
    animGroup.add(conPost, conHead);

    const matScreen = makeCanvasDecal('mat_lift_console_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0C141E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = screenHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = screenHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('LIFT CTRL', 34, 62, w - 68);
        const barH = Math.round((h - 140) * (0.2 + 0.75 * liftHeight));
        ctx2d.fillStyle = '#1B2A3A';
        ctx2d.fillRect(w - 110, 92, 62, h - 130);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w - 102, h - 42 - barH, 46, barH);
        ctx2d.fillStyle = '#DCE8F5';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText(`ELV ${Math.round(liftHeight * 100)}%`, 34, 130, w - 160);
        ctx2d.fillText('LOAD: OK', 34, 178, w - 160);
        ctx2d.fillText('HYD: 240B', 34, 224, w - 160);
    }, {
        width: 384, height: 256, transparent: false, roughness: 0.14,
        dayEmissive: screenHex, dayEmissiveIntensity: 0.45,
        nightEmissive: screenHex, nightEmissiveIntensity: 1.45
    });
    mountSurfaceDecal('lift_console_display', conHead, matScreen, [0.25 * S, 0.17 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const conBeaconBase = makeMesh(
        'lift_console_beacon_base',
        makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.03 * S], [0.036 * S, 0.045 * S], [0, 0.045 * S]], 10),
        matTrim
    );
    conBeaconBase.position.set(conX + 0.09 * S, L.baseH + 1.07 * S, conZ - 0.06 * S);
    const conBeacon = makeMesh('lift_console_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
    conBeacon.position.set(conX + 0.09 * S, L.baseH + 1.13 * S, conZ - 0.06 * S);
    animGroup.add(conBeaconBase, conBeacon);

    // ---- 5. Articulated Hydraulic Lift Platform (Prismatic Slide) ----
    const liftDeckPivot = markNamedPart(mountPivotAtLocal('lift_deck_pivot', animGroup, [0, L.deckRestY, 0.04 * S], {
        role: 'lift_platform',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['y'],
        limitsMeters: { y: [0, L.maxTravel] },
        defaultOpenRatio: liftHeight
    }));
    const liftDeckOffset = makeOffsetGroup(liftDeckPivot, 'lift_deck_offset', [0, 0, 0], [0, L.liftTravelY, 0]);

    const deckSlab = markNamedPart(makeMesh(
        'lift_platform_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.024 * S, 2, L.smooth)),
        matFrame
    ));
    deckSlab.position.set(0, L.deckH * 0.5, 0);
    liftDeckOffset.add(deckSlab);

    const treadPlate = makeMesh(
        'lift_deck_tread_plate',
        makeRecessedPanel(L.deckW - 0.18 * S, 0.036 * S, L.deckD - 0.18 * S, 0.075 * S, 0.018 * S, 0.008 * S, { upAxis: '+y' }),
        matTrim
    );
    treadPlate.position.set(0, L.deckH + 0.008 * S, 0);
    liftDeckOffset.add(treadPlate);

    const matDeckStencil = makeCanvasDecal('mat_lift_deck_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B313B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#F2B705';
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.strokeStyle = '#8A96A6';
        ctx2d.lineWidth = 5;
        for (let y = 76; y < h - 76; y += 44) {
            ctx2d.beginPath(); ctx2d.moveTo(56, y); ctx2d.lineTo(w - 56, y); ctx2d.stroke();
        }
        ctx2d.fillStyle = '#F2B705';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CARGO BAY LIFT // 8T', w * 0.5, h * 0.5, w - 120);
    }, { width: 512, height: 512, transparent: false, roughness: 0.62 });
    mountSurfaceDecal('lift_deck_stencil_decal', treadPlate, matDeckStencil, [L.deckW - 0.36 * S, L.deckD - 0.36 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: liftDeckOffset
    });

    // Twin Guide Carriages Locking Deck to Vertical Guide Rails
    const carriageGeo = makeRoundedBox(0.18 * S, 0.34 * S, 0.28 * S, 0.020 * S, 2, L.smooth);
    const shackleGeo = makeRoundedBox(0.08 * S, 0.09 * S, 0.08 * S, 0.014 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const carriage = makeMesh(`lift_guide_carriage_${tag}`, carriageGeo, matTrim);
        carriage.position.set(sx * (L.deckW * 0.5 + 0.05 * S), L.deckH * 0.5 + 0.04 * S, L.towerZ - 0.04 * S);
        const shackle = makeMesh(`lift_cable_shackle_${tag}`, shackleGeo, matMachined);
        shackle.position.set(sx * (L.deckW * 0.5 + 0.04 * S), L.deckH + 0.14 * S, L.towerZ - 0.04 * S);
        liftDeckOffset.add(carriage, shackle);
    }
    carriageGeo.dispose();
    shackleGeo.dispose();

    // Front Hinged Loading Ramp (child of liftDeckOffset)
    const rampPivot = markNamedPart(mountPivotAtLocal('ramp_pivot', liftDeckOffset, [0, 0.04 * S, L.deckD * 0.5], {
        role: 'loading_ramp', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 22] }
    }));
    const rampPreviewRad = liftHeight < 0.15 ? 0.26 : -0.32;
    const rampOffset = makeOffsetGroup(rampPivot, 'ramp_offset', [rampPreviewRad, 0, 0], [0, 0, 0]);
    const rampProfile = [
        [0, 0], [L.rampLen, 0], [L.rampLen, 0.028 * S], [0.04 * S, 0.082 * S], [0, 0.082 * S]
    ];
    const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampProfile, L.deckW - 0.26 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    const rampMesh = markNamedPart(makeMesh('lift_loading_ramp', rampGeo, matTrim));
    rampMesh.position.set(0, -0.02 * S, 0);
    rampOffset.add(rampMesh);
    rampGeo.dispose();

    const hingeGeo = makeLatheProfile([[0, -0.06 * S], [0.036 * S, -0.06 * S], [0.036 * S, 0.06 * S], [0, 0.06 * S]], 10);
    hingeGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const hinge = makeMesh(`lift_ramp_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMachined);
        hinge.position.set(sx * 0.52 * S, 0.02 * S, 0);
        rampOffset.add(hinge);
    }
    hingeGeo.dispose();

    // Optional Safety Guardrails on Lift Platform
    if (hasSafetyRails) {
        const postGeo = makeRoundedBox(0.044 * S, L.railH, 0.044 * S, 0.010 * S, 1, 2.5);
        const railEdgeX = L.deckW * 0.5 - 0.055 * S;
        const railEdgeZ = L.deckD * 0.5 - 0.055 * S;
        const postCoords = [
            [-railEdgeX, -railEdgeZ, 'rb'], [railEdgeX, -railEdgeZ, 'lb'],
            [-railEdgeX, 0, 'rm'], [railEdgeX, 0, 'lm'],
            [-railEdgeX, railEdgeZ, 'rf'], [railEdgeX, railEdgeZ, 'lf']
        ];
        for (const [px, pz, tag] of postCoords) {
            const post = makeMesh(`lift_rail_post_${tag}`, postGeo, matTrim);
            post.position.set(px, L.deckH + L.railH * 0.5 - 0.015 * S, pz);
            liftDeckOffset.add(post);
        }
        postGeo.dispose();

        const topBarY = L.deckH + L.railH - 0.03 * S;
        const midBarY = L.deckH + L.railH * 0.52;
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(`lift_rail_top_${tag}`, [sx * railEdgeX, topBarY, -railEdgeZ], [sx * railEdgeX, topBarY, railEdgeZ], 0.022 * S, matFrame, { embed: 0.015 * S, radialSeg: 8, parent: liftDeckOffset });
            makeStrutBetween(`lift_rail_mid_${tag}`, [sx * railEdgeX, midBarY, -railEdgeZ], [sx * railEdgeX, midBarY, railEdgeZ], 0.018 * S, matMachined, { embed: 0.015 * S, radialSeg: 8, parent: liftDeckOffset });
        }
        makeStrutBetween('lift_rail_top_rear', [-railEdgeX, topBarY, -railEdgeZ], [railEdgeX, topBarY, -railEdgeZ], 0.022 * S, matFrame, { embed: 0.015 * S, radialSeg: 8, parent: liftDeckOffset });
        makeStrutBetween('lift_rail_mid_rear', [-railEdgeX, midBarY, -railEdgeZ], [railEdgeX, midBarY, -railEdgeZ], 0.018 * S, matMachined, { embed: 0.015 * S, radialSeg: 8, parent: liftDeckOffset });

        const markerGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const marker = makeMesh(`lift_rail_marker_${sx > 0 ? 'l' : 'r'}`, markerGeo, matGlow, false);
            marker.position.set(sx * railEdgeX, L.deckH + L.railH + 0.012 * S, railEdgeZ);
            liftDeckOffset.add(marker);
        }
        markerGeo.dispose();
    }

    // ---- 6. Coupled Telescoping Hydraulic Actuators (Base -> Lift Deck) ----
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `lift_hydraulic_ram_${tag}`,
            animGroup,
            [sx * L.pistonX, L.baseH + 0.02 * S, -0.34 * S],
            liftDeckOffset,
            [sx * L.pistonX, 0.03 * S, 0.08 * S],
            [L.rPistonCyl, L.rPistonRod],
            { cylinder: matTrim, rod: matMachined },
            { embed: 0.02 * S, maxExtensionMeters: 1.75 * S }
        );
    }

    // ---- 7. Optional Overhead Gantry Crossbeam, Spinning Winch & Hoist Cables ----
    if (hasOverheadGantry) {
        const beamW = L.towerX * 2 + L.towerW + 0.16 * S;
        const gantryBeam = markNamedPart(makeMesh(
            'lift_overhead_gantry_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(beamW, 0.22 * S, 0.36 * S, 0.028 * S, 2, L.smooth)),
            matFrame
        ));
        gantryBeam.position.set(0, L.gantryY + 0.12 * S, L.towerZ);
        animGroup.add(gantryBeam);

        const topRibGeo = makeRoundedBox(beamW - 0.36 * S, 0.045 * S, 0.055 * S, 0.010 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const rib = makeMesh(`lift_gantry_top_rib_${sz > 0 ? 'f' : 'b'}`, topRibGeo, matTrim);
            rib.position.set(0, L.gantryY + 0.245 * S, L.towerZ + sz * 0.10 * S);
            animGroup.add(rib);
        }
        topRibGeo.dispose();

        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.035 * S], [0.046 * S, 0.052 * S], [0, 0.052 * S]], 10);
        const beaconBulbGeo = new THREE.SphereGeometry(0.052 * S, 10, 8);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(
                `lift_gantry_brace_${tag}`,
                [sx * (L.towerX - 0.06 * S), L.gantryY - 0.36 * S, L.towerZ],
                [sx * (L.towerX - 0.44 * S), L.gantryY + 0.06 * S, L.towerZ],
                0.032 * S,
                matTrim,
                { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
            );

            const bBase = makeMesh(`lift_gantry_beacon_base_${tag}`, beaconBaseGeo, matTrim);
            bBase.position.set(sx * L.towerX, L.gantryY + 0.22 * S, L.towerZ);
            const bBulb = makeMesh(`lift_gantry_beacon_${tag}`, beaconBulbGeo, matGlow, false);
            bBulb.position.set(sx * L.towerX, L.gantryY + 0.29 * S, L.towerZ);
            animGroup.add(bBase, bBulb);

            const deckShackleY = L.deckRestY + L.liftTravelY + L.deckH + 0.15 * S;
            makeStrutBetween(
                `lift_hoist_cable_${tag}`,
                [sx * (L.deckW * 0.5 + 0.04 * S), L.gantryY + 0.04 * S, L.towerZ],
                [sx * (L.deckW * 0.5 + 0.04 * S), deckShackleY, L.towerZ],
                L.rCable,
                matMachined,
                { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
            );
        }
        beaconBaseGeo.dispose();
        beaconBulbGeo.dispose();

        // Central Rotating Cable Winch Drum (rotor_pivot, radial_x AO)
        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.gantryY + 0.12 * S, L.towerZ + 0.22 * S], {
            role: 'winch_drum', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const winchGeo = makeLatheProfile([
            [0, -0.34 * S], [L.rWinch * 1.25, -0.34 * S], [L.rWinch * 1.25, -0.29 * S],
            [L.rWinch, -0.29 * S], [L.rWinch * 0.92, -0.18 * S], [L.rWinch, -0.09 * S],
            [L.rWinch * 0.92, 0], [L.rWinch, 0.09 * S], [L.rWinch * 0.92, 0.18 * S],
            [L.rWinch, 0.29 * S], [L.rWinch * 1.25, 0.29 * S], [L.rWinch * 1.25, 0.34 * S], [0, 0.34 * S]
        ], 16);
        winchGeo.rotateZ(Math.PI * 0.5);
        rotorPivot.add(markNamedPart(makeMesh('lift_winch_drum', winchGeo, matWinch)));
        winchGeo.dispose();

        const bracketGeo = makeRoundedBox(0.06 * S, 0.18 * S, 0.28 * S, 0.012 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const br = makeMesh(`lift_winch_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matTrim);
            br.position.set(sx * 0.38 * S, L.gantryY + 0.12 * S, L.towerZ + 0.14 * S);
            animGroup.add(br);
        }
        bracketGeo.dispose();
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-0.54 * S, L.baseH + 0.12 * S, -L.baseD * 0.5 - 0.10 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.54 * S, L.baseH + 0.12 * S, -L.baseD * 0.5 - 0.10 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('cargo_slot_1', liftDeckOffset, [-0.38 * S, L.deckH + 0.025 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', liftDeckOffset, [0.38 * S, L.deckH + 0.025 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(basePlinth, { name: 'col_lift_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(towerNodes[0], { name: 'col_lift_tower_r', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(towerNodes[1], { name: 'col_lift_tower_l', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(deckSlab, { name: 'col_lift_deck', type: 'box', parentNode: liftDeckOffset, layer: 'mechanism' });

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