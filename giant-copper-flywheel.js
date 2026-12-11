// Asset: giant_copper_flywheel | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Z-axis flywheel + Y-axis governor)
// Features: S-curved copper flywheel, twin A-frame pillow blocks, rear steam gearbox, side condenser & flyball governor

export const meta = {
    id: 'giant_copper_flywheel',
    name: 'Giant Copper Flywheel',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['flywheel', 'copper', 'steampunk', 'machinery', 'turbine', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'burnished_copper', options: ['burnished_copper', 'verdigris_bronze', 'foundry_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spokeCount: { type: 'number', group: 'proportion', default: 6, min: 5, max: 8, step: 1 },
        hasGovernorUnit: { type: 'boolean', group: 'structure', default: true },
        hasSafetyGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Burnished Copper Hero',
            values: { colorway: 'burnished_copper', accentColor: '', spokeCount: 6, hasGovernorUnit: true, hasSafetyGuard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Foundry Unit',
            values: { colorway: 'foundry_brass', accentColor: '', spokeCount: 5, hasGovernorUnit: false, hasSafetyGuard: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand 8-Spoke Dynamo',
            values: { colorway: 'verdigris_bronze', accentColor: '', spokeCount: 8, hasGovernorUnit: true, hasSafetyGuard: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Night Steam Overdrive',
            values: { colorway: 'burnished_copper', accentColor: '#FF9E2C', spokeCount: 6, hasGovernorUnit: true, hasSafetyGuard: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Verdigris Rim',
            values: { colorway: 'verdigris_bronze', accentColor: '#00E5FF', spokeCount: 7, hasGovernorUnit: false, hasSafetyGuard: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['steam_boiler_furnace', 'brass_clockwork_gear_train', 'pneumatic_valve_manifold', 'industrial_steam_piston_press'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['burnished_copper', 'verdigris_bronze', 'foundry_brass'], 'burnished_copper');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spokeCount = clampInt(options.spokeCount, 5, 8, 6);
    const hasGovernorUnit = options.hasGovernorUnit !== undefined ? Boolean(options.hasGovernorUnit) : true;
    const hasSafetyGuard = options.hasSafetyGuard !== undefined ? Boolean(options.hasSafetyGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, spokeCount, hasGovernorUnit, hasSafetyGuard, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        burnished_copper: { copper: '#C86D44', brass: '#D4A24C', iron: '#3A414A', plinth: '#525964', rubber: '#262A30', glow: '#FF9E2C' },
        verdigris_bronze: { copper: '#5C8D82', brass: '#C99B4E', iron: '#333C44', plinth: '#58606A', rubber: '#22272D', glow: '#00E5FF' },
        foundry_brass: { copper: '#B87C3E', brass: '#E0B65E', iron: '#434952', plinth: '#4D525B', rubber: '#24282E', glow: '#FF6B35' }
    };
    const pal = PALETTES[colorway] || PALETTES.burnished_copper;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spokeCount,
        hasGovernorUnit,
        hasSafetyGuard,
        plinthW: 2.68 * S,
        plinthH1: 0.16 * S,
        plinthH2: 0.08 * S,
        plinthD: 1.48 * S,
        baseTopY: 0.24 * S,
        axleY: 1.32 * S,
        rWheel: 1.00 * S,
        rRimIn: 0.80 * S,
        rRimMid: 0.90 * S,
        rHub: 0.24 * S,
        rAxle: 0.085 * S,
        rimHalfW: 0.13 * S,
        frontStanchionZ: 0.34 * S,
        rearStanchionZ: -0.34 * S,
        gearboxZ: -0.56 * S,
        gearboxW: 0.96 * S,
        gearboxH: 0.86 * S,
        gearboxD: 0.42 * S,
        tankX: -1.14 * S,
        tankZ: -0.32 * S,
        rTank: 0.175 * S,
        govX: 1.16 * S,
        govZ: -0.32 * S,
        rGauge: 0.11 * S
    });

    const weatherMode = roleProfile.weatheringPreset || 'subtle';

    const matPlinth = makeMat('mat_fw_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04, weathering: weatherMode
    });
    const matRubber = makeMat('mat_fw_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matIron = makeMat('mat_fw_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines', weathering: weatherMode
    });
    const matCopperStatic = makeMat('mat_fw_copper_static', 'metal_hardware', {
        color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal', weathering: weatherMode
    });
    const matBrassStatic = makeMat('mat_fw_brass_static', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matCopperRotor = makeMat('mat_fw_copper_rotor', 'primary_surface', {
        color: pal.copper, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z', microKind: 'metal'
    });
    const matBrassRotor = makeMat('mat_fw_brass_rotor', 'metal_hardware', {
        color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matIronRotor = makeMat('mat_fw_iron_rotor', 'secondary_trim', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, aoAxis: 'radial_z'
    });
    const matBrassGov = makeMat('mat_fw_brass_gov', 'metal_hardware', {
        color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_fw_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_fw_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.burnished_copper;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fw_copper_static) matByName.mat_fw_copper_static.color.set(p.copper);
        if (matByName.mat_fw_copper_rotor) matByName.mat_fw_copper_rotor.color.set(p.copper);
        if (matByName.mat_fw_brass_static) matByName.mat_fw_brass_static.color.set(p.brass);
        if (matByName.mat_fw_brass_rotor) matByName.mat_fw_brass_rotor.color.set(p.brass);
        if (matByName.mat_fw_brass_gov) matByName.mat_fw_brass_gov.color.set(p.brass);
        if (matByName.mat_fw_iron) matByName.mat_fw_iron.color.set(p.iron);
        if (matByName.mat_fw_iron_rotor) matByName.mat_fw_iron_rotor.color.set(p.iron);
        if (matByName.mat_fw_plinth) matByName.mat_fw_plinth.color.set(p.plinth);
        if (matByName.mat_fw_glow) {
            matByName.mat_fw_glow.color.set(g);
            setDayEmissive(matByName.mat_fw_glow, g, 0.35);
            setNightEmissive(matByName.mat_fw_glow, g, 1.55);
        }
    });

    // ---- 1. Stepped Masonry Plinth & Isolator Pads ----
    const plinthLower = markNamedPart(makeMesh(
        'fw_plinth_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.025 * S, 2, 2.4)),
        matPlinth
    ));
    plinthLower.position.set(0, L.plinthH1 * 0.5, 0);
    animGroup.add(plinthLower);

    const plinthUpper = makeMesh(
        'fw_plinth_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.14 * S, L.plinthH2, L.plinthD - 0.14 * S, 0.02 * S, 2, 2.5)),
        matPlinth
    );
    plinthUpper.position.set(0, L.plinthH1 + L.plinthH2 * 0.5, 0);
    animGroup.add(plinthUpper);

    const anchorBoltGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.048 * S, 0.022 * S], [0.032 * S, 0.022 * S],
        [0.032 * S, 0.055 * S], [0, 0.055 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`fw_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrassStatic);
            bolt.position.set(sx * (L.plinthW * 0.44), L.plinthH1 + L.plinthH2 - 0.004 * S, sz * (L.plinthD * 0.41));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    const pitRailGeo = makeRoundedBox(0.08 * S, 0.045 * S, 0.52 * S, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`fw_pit_rail_${sx > 0 ? 'l' : 'r'}`, pitRailGeo, matIron);
        rail.position.set(sx * 0.62 * S, L.baseTopY + 0.018 * S, 0);
        animGroup.add(rail);
    }
    pitRailGeo.dispose();

    // ---- 2. Twin Cast-Iron A-Frame Pillow-Block Stanchions ----
    const stanchionH = L.axleY - L.baseTopY;
    const framePts = [
        [-0.56 * S, 0], [0.56 * S, 0], [0.48 * S, 0.14 * S], [0.24 * S, stanchionH - 0.04 * S],
        [0.16 * S, stanchionH + 0.05 * S], [-0.16 * S, stanchionH + 0.05 * S],
        [-0.24 * S, stanchionH - 0.04 * S], [-0.48 * S, 0.14 * S]
    ];
    const frameHole = [
        [-0.26 * S, 0.16 * S], [0.26 * S, 0.16 * S], [0.13 * S, stanchionH - 0.24 * S], [-0.13 * S, stanchionH - 0.24 * S]
    ];
    const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(framePts, 0.15 * S, 0.018 * S, {
        axis: 'z', bevelSegments: 2, holes: [frameHole]
    }));
    const padGeo = makeRoundedBox(1.22 * S, 0.04 * S, 0.24 * S, 0.01 * S, 1, 2.5);
    const capGeo = makeLatheProfile([
        [0, -0.105 * S], [0.165 * S, -0.105 * S], [0.175 * S, -0.08 * S],
        [0.175 * S, 0.08 * S], [0.165 * S, 0.105 * S], [0, 0.105 * S]
    ], 16);
    capGeo.rotateX(Math.PI * 0.5);

    const oilCupGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.035 * S], [0.042 * S, 0.045 * S],
        [0.042 * S, 0.095 * S], [0.028 * S, 0.11 * S], [0, 0.11 * S]
    ], 10);

    for (const side of [{ tag: 'front', z: L.frontStanchionZ }, { tag: 'rear', z: L.rearStanchionZ }]) {
        const pad = makeMesh(`fw_isolator_${side.tag}`, padGeo, matRubber);
        pad.position.set(0, L.baseTopY + 0.016 * S, side.z);
        animGroup.add(pad);

        const frame = markNamedPart(makeMesh(`fw_stanchion_${side.tag}`, stanchionGeo, matIron));
        frame.position.set(0, L.baseTopY + 0.028 * S, side.z);
        animGroup.add(frame);

        const cap = makeMesh(`fw_bearing_cap_${side.tag}`, capGeo, matBrassStatic);
        cap.position.set(0, L.axleY, side.z);
        animGroup.add(cap);

        const cup = makeMesh(`fw_oil_cup_${side.tag}`, oilCupGeo, matCopperStatic);
        cup.position.set(0, L.axleY + 0.155 * S, side.z);
        animGroup.add(cup);
    }
    stanchionGeo.dispose();
    padGeo.dispose();
    capGeo.dispose();
    oilCupGeo.dispose();

    // ---- 3. Rear Steam Drive Gearbox, Cooling Fins & Pipe Flanges ----
    const gearbox = markNamedPart(makeMesh(
        'fw_rear_gearbox',
        bakeConvexEdgeHighlight(makeRoundedBox(L.gearboxW, L.gearboxH, L.gearboxD, 0.04 * S, 2, 2.5)),
        matIron
    ));
    gearbox.position.set(0, L.baseTopY + L.gearboxH * 0.5 - 0.01 * S, L.gearboxZ);
    animGroup.add(gearbox);

    const inspectPanel = makeMesh(
        'fw_rear_inspect_panel',
        makeRecessedPanel(0.56 * S, 0.38 * S, 0.045 * S, 0.045 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' }),
        matBrassStatic
    );
    inspectPanel.position.set(0, L.baseTopY + 0.52 * S, L.gearboxZ - L.gearboxD * 0.5 - 0.012 * S);
    animGroup.add(inspectPanel);

    const finGeo = makeRoundedBox(0.76 * S, 0.028 * S, 0.06 * S, 0.007 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`fw_rear_fin_${f + 1}`, finGeo, matCopperStatic);
        fin.position.set(0, L.baseTopY + 0.12 * S + f * 0.075 * S, L.gearboxZ - L.gearboxD * 0.5 - 0.02 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_fw_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A2018';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8C574';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-IV FLYWHEEL', w * 0.5, h * 0.44, w - 36);
        ctx2d.fillStyle = '#C86D44';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('180 PSI · 14 RPM', w * 0.5, h * 0.74, w - 36);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.35 });
    mountSurfaceDecal('fw_spec_plaque', gearbox, matPlaque, [0.42 * S, 0.21 * S], {
        face: '-z', offsetUV: [0, 0.09 * S], surfaceOffset: 0.038 * S, parent: animGroup
    });

    const flangeGeo = makeLatheProfile([
        [0.085 * S, 0], [0.155 * S, 0], [0.155 * S, 0.04 * S],
        [0.122 * S, 0.04 * S], [0.122 * S, 0.20 * S], [0.085 * S, 0.20 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`fw_steam_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matCopperStatic);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.gearboxW * 0.5 - 0.02 * S), L.baseTopY + 0.46 * S, L.gearboxZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 4. Primary Rotary Assembly: Giant Copper Flywheel (gear_pivot, Z-axis) ----
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, 0], {
        role: 'flywheel_rotor',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rimProfile = [
        [L.rRimIn, -L.rimHalfW * 0.72],
        [L.rRimIn + 0.03 * S, -L.rimHalfW],
        [L.rWheel - 0.035 * S, -L.rimHalfW],
        [L.rWheel, -L.rimHalfW + 0.035 * S],
        [L.rWheel, L.rimHalfW - 0.035 * S],
        [L.rWheel - 0.035 * S, L.rimHalfW],
        [L.rRimIn + 0.03 * S, L.rimHalfW],
        [L.rRimIn, L.rimHalfW * 0.72],
        [L.rRimIn, -L.rimHalfW * 0.72]
    ];
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile(rimProfile, 36));
    rimGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('fw_copper_rim', rimGeo, matCopperRotor)));
    rimGeo.dispose();

    const trimRingProfile = [
        [L.rRimIn - 0.015 * S, -L.rimHalfW * 0.88],
        [L.rRimIn + 0.045 * S, -L.rimHalfW * 0.88],
        [L.rRimIn + 0.045 * S, L.rimHalfW * 0.88],
        [L.rRimIn - 0.015 * S, L.rimHalfW * 0.88],
        [L.rRimIn - 0.015 * S, -L.rimHalfW * 0.88]
    ];
    const trimRingGeo = makeLatheProfile(trimRingProfile, 32);
    trimRingGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('fw_inner_brass_ring', trimRingGeo, matBrassRotor));
    trimRingGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.18 * S], [L.rHub * 0.78, -0.18 * S], [L.rHub, -0.14 * S],
        [L.rHub, 0.14 * S], [L.rHub * 0.78, 0.18 * S], [0, 0.18 * S]
    ], 18);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('fw_center_hub', hubGeo, matIronRotor)));
    hubGeo.dispose();

    const axleGeo = makeLatheProfile([
        [0, -0.50 * S], [L.rAxle, -0.50 * S], [L.rAxle, 0.44 * S],
        [L.rAxle * 1.25, 0.44 * S], [L.rAxle * 1.25, 0.48 * S], [0, 0.48 * S]
    ], 14);
    axleGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('fw_drive_axle', axleGeo, matBrassRotor));
    axleGeo.dispose();

    for (let i = 0; i < L.spokeCount; i++) {
        const a0 = (i / L.spokeCount) * Math.PI * 2;
        const pts = [];
        const rads = [];
        const steps = 6;
        for (let k = 0; k <= steps; k++) {
            const u = k / steps;
            const r = (L.rHub * 0.72) + u * (L.rRimIn + 0.04 * S - L.rHub * 0.72);
            const da = Math.sin(u * Math.PI * 2) * 0.16;
            pts.push([Math.cos(a0 + da) * r, Math.sin(a0 + da) * r, 0]);
            const bulge = 1.0 - 0.28 * Math.sin(u * Math.PI);
            rads.push(0.062 * S * bulge);
        }
        const spokeGeo = makeTaperedTube(pts, rads, 10, 8, { profile: 'rect', aspect: 0.72, normalHint: [0, 0, 1] });
        gearPivot.add(makeMesh(`fw_spoke_${i + 1}`, spokeGeo, matBrassRotor));
        spokeGeo.dispose();
    }

    const rivetGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.026 * S, 0.014 * S], [0.016 * S, 0.024 * S], [0, 0.026 * S]
    ], 8);
    const rivetCount = 12;
    for (let i = 0; i < rivetCount; i++) {
        const ang = (i / rivetCount) * Math.PI * 2;
        const rx = Math.cos(ang) * L.rRimMid;
        const ry = Math.sin(ang) * L.rRimMid;
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`fw_rim_rivet_${i + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrassRotor);
            riv.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            riv.position.set(rx, ry, sz * (L.rimHalfW - 0.004 * S));
            gearPivot.add(riv);
        }
    }
    rivetGeo.dispose();

    // ---- 5. Asymmetric Left-Side Copper Condenser Tank & Circular Pressure Gauge ----
    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 1.08, 0], [L.rTank * 1.08, 0.05 * S], [L.rTank, 0.06 * S],
        [L.rTank, 0.74 * S], [L.rTank * 0.86, 0.86 * S], [L.rTank * 0.45, 0.92 * S], [0, 0.94 * S]
    ], 18);
    const tank = markNamedPart(makeMesh('fw_condenser_tank', bakeConvexEdgeHighlight(tankGeo), matCopperStatic));
    tank.position.set(L.tankX, L.baseTopY - 0.01 * S, L.tankZ);
    animGroup.add(tank);
    tankGeo.dispose();

    const bandGeo = makeLatheProfile([
        [L.rTank - 0.005 * S, 0], [L.rTank + 0.016 * S, 0],
        [L.rTank + 0.016 * S, 0.042 * S], [L.rTank - 0.005 * S, 0.042 * S], [L.rTank - 0.005 * S, 0]
    ], 16);
    for (const by of [0.22 * S, 0.62 * S]) {
        const band = makeMesh(`fw_tank_band_${by > 0.4 * S ? 'top' : 'bot'}`, bandGeo, matBrassStatic);
        band.position.set(L.tankX, L.baseTopY + by, L.tankZ);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const sightCore = makeMesh('fw_sight_core', makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.026 * S, 0.34 * S], [0, 0.34 * S]
    ], 10), matGlow, false);
    sightCore.position.set(L.tankX - L.rTank - 0.02 * S, L.baseTopY + 0.24 * S, L.tankZ);
    animGroup.add(sightCore);

    const sightGlass = makeMesh('fw_sight_glass', makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.042 * S, 0.36 * S], [0, 0.36 * S]
    ], 12), matGlass, false);
    sightGlass.position.set(L.tankX - L.rTank - 0.02 * S, L.baseTopY + 0.23 * S, L.tankZ);
    animGroup.add(sightGlass);

    const tankPipe = makeMesh('fw_tank_feed_pipe', makeTaperedTube([
        [L.tankX + L.rTank * 0.7, L.baseTopY + 0.68 * S, L.tankZ],
        [L.tankX + 0.34 * S, L.baseTopY + 0.68 * S, L.gearboxZ],
        [-L.gearboxW * 0.46, L.baseTopY + 0.68 * S, L.gearboxZ]
    ], 0.042 * S, 10, 10), matBrassStatic);
    animGroup.add(tankPipe);

    const gaugeBodyGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rGauge, -0.04 * S], [L.rGauge * 1.06, 0.02 * S],
        [L.rGauge * 0.96, 0.045 * S], [0, 0.045 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('fw_pressure_gauge_body', gaugeBodyGeo, matBrassStatic));
    gaugeBody.position.set(L.tankX, L.baseTopY + 0.56 * S, L.tankZ + L.rTank + 0.02 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGauge = makeCanvasDecal('mat_fw_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F7EFE0';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3A2E24';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t <= 8; t++) {
            const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = t >= 6 ? '#C93B4B' : '#2E333B';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#2E333B';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.5);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.08 });
    mountSurfaceDecal('fw_pressure_gauge_dial', gaugeBody, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // ---- 6. Optional Structure: Centrifugal Flyball Governor (+X Side) ----
    if (L.hasGovernorUnit) {
        const govColGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.14 * S, 0.06 * S], [0.095 * S, 0.12 * S],
            [0.08 * S, 0.64 * S], [0.11 * S, 0.68 * S], [0.11 * S, 0.74 * S], [0, 0.74 * S]
        ], 14);
        const govCol = markNamedPart(makeMesh('fw_governor_pedestal', govColGeo, matIron));
        govCol.position.set(L.govX, L.baseTopY - 0.01 * S, L.govZ);
        animGroup.add(govCol);
        govColGeo.dispose();

        const govPipe = makeMesh('fw_governor_pipe', makeTaperedTube([
            [L.govX - 0.07 * S, L.baseTopY + 0.52 * S, L.govZ],
            [L.govX - 0.32 * S, L.baseTopY + 0.52 * S, L.gearboxZ],
            [L.gearboxW * 0.46, L.baseTopY + 0.52 * S, L.gearboxZ]
        ], 0.036 * S, 10, 10), matCopperStatic);
        animGroup.add(govPipe);

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.govX, L.baseTopY + 0.72 * S, L.govZ], {
            role: 'centrifugal_governor',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const spindleGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.032 * S, 0.42 * S], [0.055 * S, 0.44 * S], [0, 0.50 * S]
        ], 10);
        rotorPivot.add(makeMesh('fw_gov_spindle', spindleGeo, matBrassGov));
        spindleGeo.dispose();

        const ballGeo = new THREE.SphereGeometry(0.068 * S, 12, 10);
        for (const sgn of [-1, 1]) {
            const armUpper = makeStrutBetween(`fw_gov_arm_u_${sgn > 0 ? 'l' : 'r'}`, [0, 0.38 * S, 0], [sgn * 0.19 * S, 0.16 * S, 0], 0.016 * S, matBrassGov, { parent: rotorPivot });
            const armLower = makeStrutBetween(`fw_gov_arm_l_${sgn > 0 ? 'l' : 'r'}`, [0, 0.08 * S, 0], [sgn * 0.13 * S, 0.22 * S, 0], 0.014 * S, matBrassGov, { parent: rotorPivot });
            const ball = makeMesh(`fw_gov_ball_${sgn > 0 ? 'l' : 'r'}`, ballGeo, matBrassGov);
            ball.position.set(sgn * 0.19 * S, 0.16 * S, 0);
            rotorPivot.add(armUpper, armLower, ball);
        }
        ballGeo.dispose();

        const beaconDome = makeMesh('fw_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
        beaconDome.position.set(0, 0.52 * S, 0);
        rotorPivot.add(beaconDome);
    }

    // ---- 7. Optional Structure: Front Lower Safety Guard Rail ----
    if (L.hasSafetyGuard) {
        const postGeo = makeLatheProfile([
            [0, 0], [0.055 * S, 0], [0.055 * S, 0.03 * S], [0.032 * S, 0.04 * S],
            [0.032 * S, 0.56 * S], [0.046 * S, 0.58 * S], [0, 0.61 * S]
        ], 10);
        for (const sx of [-1, 1]) {
            const post = makeMesh(`fw_guard_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matIron);
            post.position.set(sx * 0.84 * S, L.baseTopY - 0.01 * S, 0.56 * S);
            animGroup.add(post);
        }
        postGeo.dispose();

        const railTop = makeMesh('fw_guard_rail_top', makeTaperedTube([
            [-0.84 * S, L.baseTopY + 0.52 * S, 0.56 * S],
            [0, L.baseTopY + 0.52 * S, 0.62 * S],
            [0.84 * S, L.baseTopY + 0.52 * S, 0.56 * S]
        ], 0.024 * S, 12, 8), matBrassStatic);
        const railMid = makeMesh('fw_guard_rail_mid', makeTaperedTube([
            [-0.84 * S, L.baseTopY + 0.28 * S, 0.56 * S],
            [0, L.baseTopY + 0.28 * S, 0.62 * S],
            [0.84 * S, L.baseTopY + 0.28 * S, 0.56 * S]
        ], 0.020 * S, 12, 8), matIron);
        animGroup.add(railTop, railMid);
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.gearboxW * 0.5 + 0.18 * S), L.baseTopY + 0.46 * S, L.gearboxZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.gearboxW * 0.5 + 0.18 * S, L.baseTopY + 0.46 * S, L.gearboxZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(plinthLower, { name: 'col_fw_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(gearPivot, { name: 'col_fw_rotor', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(gearbox, { name: 'col_fw_gearbox', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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