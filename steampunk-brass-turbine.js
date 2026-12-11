// Asset: steampunk_brass_turbine | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Blueprint: 16C Precision Machinery (rotary_mechanism) — Brass Steam Turbine with Concentric Impeller, Sight-Glass Accumulator, Pressure Gauge, Hand Valve & Asymmetric Exhaust Stack.
export const meta = {
    id: 'steampunk_brass_turbine',
    name: 'Steampunk Brass Turbine',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'steam_power'],
    sceneTags: ['steampunk', 'brass', 'turbine', 'machinery', 'industrial', 'clockwork', 'steam'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gilded_brass', options: ['gilded_brass', 'oxidized_copper', 'soot_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 10, min: 6, max: 14, step: 2 },
        hasSteamStack: { type: 'boolean', group: 'structure', default: true },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Gilded Brass Turbine',
            values: { colorway: 'gilded_brass', accentColor: '', bladeCount: 10, hasSteamStack: true, hasValveWheel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Soot Unit',
            values: { colorway: 'soot_iron', accentColor: '', bladeCount: 6, hasSteamStack: false, hasValveWheel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Copper Dynamo',
            values: { colorway: 'oxidized_copper', accentColor: '', bladeCount: 14, hasSteamStack: true, hasValveWheel: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Aether Overdrive',
            values: { colorway: 'gilded_brass', accentColor: '#00E5FF', bladeCount: 12, hasSteamStack: true, hasValveWheel: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Low-Profile Copper Drive',
            values: { colorway: 'oxidized_copper', accentColor: '#FF9E2C', bladeCount: 8, hasSteamStack: false, hasValveWheel: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: [
        'steampunk_pressure_boiler',
        'steampunk_clockwork_automaton',
        'steampunk_airship_gondola',
        'steampunk_copper_manifold'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gilded_brass', 'oxidized_copper', 'soot_iron'], 'gilded_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 6, 14, 10);
    const hasSteamStack = options.hasSteamStack !== undefined ? Boolean(options.hasSteamStack) : true;
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasSteamStack, hasValveWheel, nightMode, scale: S });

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
        gilded_brass: { brass: '#D4A24C', copper: '#B86B3B', iron: '#3A414A', plinth: '#282C34', glow: '#FF9E2C' },
        oxidized_copper: { brass: '#C47B4A', copper: '#4A8C7A', iron: '#363E46', plinth: '#262C30', glow: '#00E5FF' },
        soot_iron: { brass: '#B89B62', copper: '#8E6242', iron: '#2C3138', plinth: '#1E2228', glow: '#FF6B35' }
    };
    const pal = PALETTES[colorway] || PALETTES.gilded_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bladeCount,
        hasSteamStack: hasSteamStack ? 1 : 0,
        hasValveWheel: hasValveWheel ? 1 : 0,
        baseW: 1.48 * S,
        baseH: 0.16 * S,
        baseD: 1.12 * S,
        bedW: 1.32 * S,
        bedH: 0.08 * S,
        bedD: 0.96 * S,
        axleY: 0.78 * S,
        drumZ: -0.08 * S,
        rDrum: 0.38 * S,
        rotorZ: 0.27 * S,
        rRotor: 0.32 * S,
        rHub: 0.12 * S,
        rGauge: 0.12 * S,
        rValve: 0.19 * S,
        valveY: 1.40 * S
    });

    const matPlinth = makeMat('mat_turb_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_turb_cast_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_turb_brass_static', 'primary_surface', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matCopper = makeMat('mat_turb_copper_trim', 'metal_hardware', {
        color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRotor = makeMat('mat_turb_rotor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matValve = makeMat('mat_turb_valve_brass', 'metal_hardware', {
        color: pal.copper, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_turb_glass', 'glass_clear', {
        color: '#A8E0F8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_turb_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gilded_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turb_plinth) matByName.mat_turb_plinth.color.set(p.plinth);
        if (matByName.mat_turb_cast_iron) matByName.mat_turb_cast_iron.color.set(p.iron);
        if (matByName.mat_turb_brass_static) matByName.mat_turb_brass_static.color.set(p.brass);
        if (matByName.mat_turb_copper_trim) matByName.mat_turb_copper_trim.color.set(p.copper);
        if (matByName.mat_turb_rotor_brass) matByName.mat_turb_rotor_brass.color.set(p.brass);
        if (matByName.mat_turb_valve_brass) matByName.mat_turb_valve_brass.color.set(p.copper);
        if (matByName.mat_turb_core_glow) {
            matByName.mat_turb_core_glow.color.set(g);
            setDayEmissive(matByName.mat_turb_core_glow, g, 0.35);
            setNightEmissive(matByName.mat_turb_core_glow, g, 1.65);
        }
    });

    // 1. Stepped Plinth & Cast-Iron Bedplate
    const plinth = markNamedPart(makeMesh('turb_stone_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.5), matPlinth));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);

    const bedPlate = markNamedPart(makeMesh('turb_iron_bedplate', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.bedH, L.bedD, 0.024 * S, 2, 2.55)), matIron));
    bedPlate.position.set(0, L.baseH + L.bedH * 0.5 - 0.01 * S, 0);
    animGroup.add(bedPlate);

    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.022 * S], [0.024 * S, 0.034 * S], [0, 0.034 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`turb_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.bedW * 0.44), L.baseH + L.bedH - 0.014 * S, sz * (L.bedD * 0.42));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Twin Cast-Iron Cradle Pedestals & Diagonal Braces
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.44 * S, 0.16 * S, 0.026 * S, 2, 2.5, 0.78));
    for (const [idx, zOff] of [[-0.24 * S], [0.10 * S]].map((v, i) => [i, v[0]])) {
        const cradle = markNamedPart(makeMesh(`turb_cradle_frame_${idx + 1}`, cradleGeo, matIron));
        cradle.position.set(0, L.baseH + L.bedH + 0.19 * S, L.drumZ + zOff);
        animGroup.add(cradle);
    }
    cradleGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `turb_rear_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.36 * S, L.baseH + L.bedH - 0.01 * S, -0.40 * S],
            [sx * 0.24 * S, L.axleY - 0.18 * S, L.drumZ - 0.22 * S],
            [0.028 * S, 0.024 * S],
            matIron,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // 3. Main Horizontal Brass Turbine Drum & Flared Intake Shroud
    const drumProfile = [
        [0, -0.38 * S],
        [0.24 * S, -0.37 * S],
        [0.34 * S, -0.31 * S],
        [L.rDrum, -0.24 * S],
        [L.rDrum, -0.10 * S],
        [L.rDrum + 0.025 * S, -0.08 * S],
        [L.rDrum + 0.025 * S, -0.02 * S],
        [L.rDrum, 0.0],
        [L.rDrum, 0.22 * S],
        [L.rDrum + 0.04 * S, 0.26 * S],
        [L.rDrum + 0.04 * S, 0.30 * S],
        [0.33 * S, 0.30 * S],
        [0.28 * S, 0.22 * S],
        [0, 0.22 * S]
    ];
    const drumGeo = makeLatheProfile(drumProfile, lodSeg(24, 16));
    drumGeo.rotateX(Math.PI * 0.5);
    const drumMesh = markNamedPart(makeMesh('turb_brass_drum', drumGeo, matBrass));
    drumMesh.position.set(0, L.axleY, L.drumZ);
    animGroup.add(drumMesh);
    drumGeo.dispose();

    // Copper Reinforcement Bands around Drum
    const bandGeo = new THREE.TorusGeometry(L.rDrum + 0.012 * S, 0.022 * S, 8, lodSeg(24, 16));
    for (const [idx, zPos] of [-0.20 * S, 0.16 * S].entries()) {
        const band = makeMesh(`turb_copper_band_${idx + 1}`, bandGeo, matCopper);
        band.position.set(0, L.axleY, L.drumZ + zPos);
        animGroup.add(band);
    }
    bandGeo.dispose();

    // Front Flared Brass Intake Cowling Ring
    const cowlGeo = new THREE.TorusGeometry(0.365 * S, 0.042 * S, 10, lodSeg(24, 16));
    const cowlMesh = markNamedPart(makeMesh('turb_intake_cowl', cowlGeo, matBrass));
    cowlMesh.position.set(0, L.axleY, L.rotorZ + 0.02 * S);
    animGroup.add(cowlMesh);
    cowlGeo.dispose();

    // 4. Concentric Spinning Turbine Impeller & Gear Drive (gear_pivot, Z-axis)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, L.rotorZ], {
        role: 'turbine_rotor',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubProfile = [
        [0, -0.14 * S],
        [L.rHub, -0.14 * S],
        [L.rHub, 0.04 * S],
        [0.08 * S, 0.12 * S],
        [0.025 * S, 0.17 * S],
        [0, 0.18 * S]
    ];
    const hubGeo = makeLatheProfile(hubProfile, lodSeg(16, 12));
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('turb_rotor_nosecone', hubGeo, matRotor)));
    hubGeo.dispose();

    const cogRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.bladeCount * 2, L.rRotor * 0.92, L.rRotor * 0.78, 0.45),
        0.055 * S,
        0.008 * S,
        { axis: 'z', bevelSegments: 1 }
    ));
    const cogRing = markNamedPart(makeMesh('turb_drive_gear_ring', cogRingGeo, matRotor));
    cogRing.position.set(0, 0, -0.05 * S);
    gearPivot.add(cogRing);
    cogRingGeo.dispose();

    const bladeLen = (L.rRotor - L.rHub * 0.75);
    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, bladeLen, 0.020 * S, 0.006 * S, 1, 2.5, 0.76));
    for (let i = 0; i < L.bladeCount; i++) {
        const ang = (i / L.bladeCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.name = `turb_blade_holder_${i + 1}`;
        bladeHolder.rotation.z = ang;
        const blade = makeMesh(`turb_impeller_blade_${i + 1}`, bladeGeo, matRotor);
        blade.position.set(0, L.rHub * 0.75 + bladeLen * 0.46, 0.015 * S);
        blade.rotation.y = 0.48;
        bladeHolder.add(blade);
        gearPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // 5. Left & Right Flanged Pipe Ports (port_a, port_b)
    const flangeProfile = [
        [0, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.045 * S],
        [0.115 * S, 0.045 * S],
        [0.115 * S, 0.22 * S],
        [0.155 * S, 0.22 * S],
        [0.155 * S, 0.26 * S],
        [0.095 * S, 0.26 * S],
        [0.095 * S, 0.21 * S],
        [0, 0.21 * S]
    ];
    const flangeGeo = makeLatheProfile(flangeProfile, lodSeg(16, 12));
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`turb_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matCopper));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rDrum - 0.02 * S), L.axleY, L.drumZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 6. Front-Left Brass Pressure Gauge Pod (Circular Decal)
    makeStrutBetween(
        'turb_gauge_stalk',
        [0.30 * S, L.axleY + 0.16 * S, 0.06 * S],
        [0.47 * S, L.axleY + 0.22 * S, 0.08 * S],
        [0.030 * S, 0.024 * S],
        matCopper,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const gaugeProfile = [
        [0, -0.055 * S],
        [L.rGauge * 0.86, -0.055 * S],
        [L.rGauge, -0.02 * S],
        [L.rGauge, 0.045 * S],
        [L.rGauge * 0.90, 0.055 * S],
        [0, 0.055 * S]
    ];
    const gaugeGeo = makeLatheProfile(gaugeProfile, lodSeg(18, 12));
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('turb_pressure_gauge_pod', gaugeGeo, matBrass));
    gaugeBody.position.set(0.47 * S, L.axleY + 0.22 * S, 0.08 * S);
    animGroup.add(gaugeBody);
    gaugeGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_turb_gauge_face', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#F6EDD9';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#3A2E20';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t <= 10; t++) {
            const a = (Math.PI * 0.75) + (t / 10) * (Math.PI * 1.5);
            const r0 = w * (t >= 8 ? 0.30 : 0.33);
            const r1 = w * 0.40;
            ctx2d.strokeStyle = t >= 8 ? '#C93B4B' : '#2C241B';
            ctx2d.lineWidth = t % 2 === 0 ? 6 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#2C241B';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, cy + 54, w * 0.45);
        ctx2d.strokeStyle = '#B8292F';
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.25, cy - h * 0.18);
        ctx2d.stroke();
        ctx2d.fillStyle = '#3A2E20';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: '#FFF4DC',
        dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('turb_gauge_dial', gaugeBody, matGaugeDecal, [0.19 * S, 0.19 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // 7. Right-Side Sight-Glass Aether/Steam Accumulator Column
    const accX = -0.49 * S;
    const accZ = 0.12 * S;
    const accFoot = makeMesh('turb_acc_foot', makeRoundedBox(0.20 * S, 0.08 * S, 0.20 * S, 0.018 * S, 1, 2.5), matIron);
    accFoot.position.set(accX, L.baseH + L.bedH + 0.03 * S, accZ);
    animGroup.add(accFoot);

    const accCapGeo = makeLatheProfile([[0, 0], [0.10 * S, 0], [0.10 * S, 0.06 * S], [0.085 * S, 0.08 * S], [0, 0.08 * S]], 14);
    const accBotCap = markNamedPart(makeMesh('turb_acc_bot_cap', accCapGeo, matBrass));
    accBotCap.position.set(accX, L.baseH + L.bedH + 0.06 * S, accZ);
    const accTopCap = markNamedPart(makeMesh('turb_acc_top_cap', accCapGeo, matBrass));
    accTopCap.position.set(accX, L.baseH + L.bedH + 0.44 * S, accZ);
    animGroup.add(accBotCap, accTopCap);
    accCapGeo.dispose();

    const coreGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.36 * S], [0, 0.36 * S]], 12);
    const accCore = markNamedPart(makeMesh('turb_acc_energy_core', coreGeo, matGlow, false));
    accCore.position.set(accX, L.baseH + L.bedH + 0.11 * S, accZ);
    animGroup.add(accCore);
    coreGeo.dispose();

    const glassGeo = makeLatheProfile([[0, 0], [0.082 * S, 0], [0.082 * S, 0.36 * S], [0, 0.36 * S]], 14);
    const accGlass = markNamedPart(makeMesh('turb_acc_sight_glass', glassGeo, matGlass, false));
    accGlass.position.set(accX, L.baseH + L.bedH + 0.11 * S, accZ);
    animGroup.add(accGlass);
    glassGeo.dispose();

    const guardRodGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.38 * S, 6);
    for (let g = 0; g < 3; g++) {
        const ga = (g / 3) * Math.PI * 2 + 0.4;
        const rod = makeMesh(`turb_acc_guard_${g + 1}`, guardRodGeo, matCopper);
        rod.position.set(accX + Math.cos(ga) * 0.092 * S, L.baseH + L.bedH + 0.29 * S, accZ + Math.sin(ga) * 0.092 * S);
        animGroup.add(rod);
    }
    guardRodGeo.dispose();

    const feedTubeGeo = makeTaperedTube([
        [accX, L.baseH + L.bedH + 0.50 * S, accZ],
        [accX, L.axleY + 0.16 * S, accZ - 0.04 * S],
        [-0.36 * S, L.axleY + 0.18 * S, L.drumZ + 0.08 * S],
        [-0.24 * S, L.axleY + 0.12 * S, L.drumZ + 0.06 * S]
    ], 0.026 * S, 12, 8);
    animGroup.add(makeMesh('turb_acc_feed_pipe', feedTubeGeo, matCopper));
    feedTubeGeo.dispose();

    // 8. Rear Inspection Hatch, Serial Nameplate & Cooling Fins (-Z Back-3/4 Polish)
    const rearHatch = markNamedPart(makeMesh('turb_rear_hatch', makeRecessedPanel(0.32 * S, 0.28 * S, 0.06 * S, 0.04 * S, 0.025 * S, 0.008 * S, { face: '-z' }), matIron));
    rearHatch.position.set(0, L.axleY - 0.02 * S, L.drumZ - 0.37 * S);
    animGroup.add(rearHatch);

    const matPlateDecal = makeCanvasDecal('mat_turb_serial_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3B2B18';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F5DFAA';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-IV TURBINE', w * 0.5, h * 0.44, w * 0.80);
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('1889 • 140 PSI', w * 0.5, h * 0.74, w * 0.78);
    }, { width: 256, height: 128, transparent: false, roughness: 0.36, metalness: 0.45 });
    mountSurfaceDecal('turb_serial_nameplate', rearHatch, matPlateDecal, [0.22 * S, 0.11 * S], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const finGeo = makeRoundedBox(0.46 * S, 0.026 * S, 0.065 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`turb_rear_fin_${f + 1}`, finGeo, matCopper);
        fin.position.set(0, L.baseH + L.bedH + 0.10 * S + f * 0.085 * S, L.drumZ - 0.33 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 9. Rear-Right Status Beacon Lantern (Asymmetric Balance)
    const beaconX = -0.26 * S;
    const beaconZ = L.drumZ - 0.16 * S;
    const beaconY = L.axleY + 0.33 * S;
    const beaconPed = makeMesh('turb_beacon_pedestal', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.05 * S], [0.048 * S, 0.07 * S], [0, 0.07 * S]], 10), matIron);
    beaconPed.position.set(beaconX, beaconY, beaconZ);
    const beaconBulb = makeMesh('turb_beacon_core', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
    beaconBulb.position.set(beaconX, beaconY + 0.105 * S, beaconZ);
    const beaconDome = makeMesh('turb_beacon_dome', new THREE.SphereGeometry(0.062 * S, 12, 8), matGlass, false);
    beaconDome.position.set(beaconX, beaconY + 0.105 * S, beaconZ);
    const beaconCap = makeMesh('turb_beacon_cap', makeLatheProfile([[0, 0], [0.062 * S, 0], [0.042 * S, 0.028 * S], [0, 0.036 * S]], 10), matBrass);
    beaconCap.position.set(beaconX, beaconY + 0.155 * S, beaconZ);
    animGroup.add(beaconPed, beaconBulb, beaconDome, beaconCap);

    // 10. Optional Articulated Top Hand Valve Wheel (rotor_pivot, Y-axis)
    if (hasValveWheel) {
        const bonnetGeo = makeLatheProfile([
            [0, 0],
            [0.105 * S, 0],
            [0.105 * S, 0.06 * S],
            [0.065 * S, 0.11 * S],
            [0.032 * S, 0.11 * S],
            [0.032 * S, 0.28 * S],
            [0, 0.28 * S]
        ], 12);
        const bonnet = markNamedPart(makeMesh('turb_valve_bonnet', bonnetGeo, matIron));
        bonnet.position.set(0, L.axleY + L.rDrum - 0.04 * S, L.drumZ);
        animGroup.add(bonnet);
        bonnetGeo.dispose();

        const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.valveY, L.drumZ], {
            role: 'valve_wheel',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] }
        }));
        const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.024 * S, 8, lodSeg(18, 12));
        valveRimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(markNamedPart(makeMesh('turb_valve_rim', valveRimGeo, matValve)));
        valveRimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.6);
        const sp1 = makeMesh('turb_valve_spoke_1', spokeGeo, matValve);
        const sp2 = makeMesh('turb_valve_spoke_2', spokeGeo, matValve);
        sp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();

        const valveNut = makeMesh('turb_valve_nut', makeLatheProfile([[0, -0.02 * S], [0.046 * S, -0.02 * S], [0.046 * S, 0.032 * S], [0, 0.038 * S]], 6), matBrass);
        valvePivot.add(valveNut);
    }

    // 11. Optional Asymmetric Rear-Left Steam Exhaust Stack & Whistle
    if (hasSteamStack) {
        const stackX = 0.36 * S;
        const stackZ = L.drumZ - 0.24 * S;
        const stackBaseY = L.axleY + 0.14 * S;

        const elbowGeo = makeTaperedTube([
            [0.24 * S, L.axleY + 0.14 * S, L.drumZ - 0.16 * S],
            [0.34 * S, L.axleY + 0.16 * S, L.drumZ - 0.22 * S],
            [stackX, stackBaseY + 0.08 * S, stackZ]
        ], [0.085 * S, 0.078 * S, 0.072 * S], 10, 10);
        animGroup.add(markNamedPart(makeMesh('turb_stack_elbow', elbowGeo, matIron)));
        elbowGeo.dispose();

        const stackProfile = [
            [0, 0],
            [0.082 * S, 0],
            [0.072 * S, 0.56 * S],
            [0.115 * S, 0.68 * S],
            [0.115 * S, 0.72 * S],
            [0.068 * S, 0.72 * S],
            [0.056 * S, 0.58 * S],
            [0, 0.58 * S]
        ];
        const stackGeo = makeLatheProfile(stackProfile, lodSeg(16, 12));
        const stackMesh = markNamedPart(makeMesh('turb_steam_stack', stackGeo, matBrass));
        stackMesh.position.set(stackX, stackBaseY + 0.05 * S, stackZ);
        animGroup.add(stackMesh);
        stackGeo.dispose();

        const stackBandGeo = new THREE.TorusGeometry(0.080 * S, 0.014 * S, 6, 14);
        stackBandGeo.rotateX(Math.PI * 0.5);
        for (const [bIdx, bY] of [0.22 * S, 0.46 * S].entries()) {
            const sBand = makeMesh(`turb_stack_band_${bIdx + 1}`, stackBandGeo, matCopper);
            sBand.position.set(stackX, stackBaseY + bY, stackZ);
            animGroup.add(sBand);
        }
        stackBandGeo.dispose();

        const whistleGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.15 * S], [0.016 * S, 0.17 * S], [0, 0.17 * S]], 10);
        const whistle = makeMesh('turb_steam_whistle', whistleGeo, matCopper);
        whistle.position.set(stackX + 0.095 * S, stackBaseY + 0.34 * S, stackZ);
        animGroup.add(whistle);
        whistleGeo.dispose();

        makeStrutBetween(
            'turb_whistle_pipe',
            [stackX + 0.05 * S, stackBaseY + 0.36 * S, stackZ],
            [stackX + 0.095 * S, stackBaseY + 0.36 * S, stackZ],
            0.014 * S,
            matIron,
            { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
        );
    }

    // 12. Standard Sockets & Colliders
    addSocket('port_a', animGroup, [-(L.rDrum + 0.24 * S), L.axleY, L.drumZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rDrum + 0.24 * S, L.axleY, L.drumZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_steampunk_turbine_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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