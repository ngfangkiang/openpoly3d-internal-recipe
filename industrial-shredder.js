// Asset: industrial_shredder | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Dual-shaft heavy industrial shredder with counter-rotating interlocking cutter rotors,
// flared feed hopper, ribbed drive motor, rear pipe ports, and asymmetric control pedestal.

export const meta = {
    id: 'industrial_shredder',
    name: 'Industrial Shredder',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.35,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'pipe_ports', 'industrial_hazard'],
    sceneTags: ['shredder', 'crusher', 'factory', 'machinery', 'industrial', 'recycling', 'gear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'safety_yellow',
            options: ['safety_yellow', 'foundry_red', 'eco_teal']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 10, min: 6, max: 14, step: 2 },
        hasFeedHopper: { type: 'boolean', group: 'structure', default: true },
        hasControlPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Safety Yellow Shredder',
            values: {
                colorway: 'safety_yellow',
                accentColor: '',
                bladeCount: 10,
                hasFeedHopper: true,
                hasControlPedestal: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Open-Top Unit',
            values: {
                colorway: 'eco_teal',
                accentColor: '',
                bladeCount: 6,
                hasFeedHopper: false,
                hasControlPedestal: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Heavy Foundry 14-Tooth',
            values: {
                colorway: 'foundry_red',
                accentColor: '',
                bladeCount: 14,
                hasFeedHopper: true,
                hasControlPedestal: true,
                nightMode: false,
                scale: 1.2
            }
        },
        night_or_state: {
            label: 'Night Shift Active',
            values: {
                colorway: 'safety_yellow',
                accentColor: '#FF9E2C',
                bladeCount: 10,
                hasFeedHopper: true,
                hasControlPedestal: true,
                nightMode: true,
                scale: 1.05
            }
        },
        alt_silhouette: {
            label: 'Standalone Hopper Core',
            values: {
                colorway: 'foundry_red',
                accentColor: '#00E5FF',
                bladeCount: 12,
                hasFeedHopper: true,
                hasControlPedestal: false,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'industrial_conveyor_belt',
        'hydraulic_scrap_baler',
        'overhead_gantry_crane',
        'factory_control_console'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_yellow', 'foundry_red', 'eco_teal'], 'safety_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 6, 14, 10);
    const hasFeedHopper = options.hasFeedHopper !== undefined ? Boolean(options.hasFeedHopper) : true;
    const hasControlPedestal = options.hasControlPedestal !== undefined ? Boolean(options.hasControlPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        bladeCount,
        hasFeedHopper,
        hasControlPedestal,
        nightMode,
        scale: S
    });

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
        safety_yellow: {
            body: '#E2A924',
            iron: '#343B44',
            steel: '#C2CDD8',
            brass: '#D4A24C',
            base: '#23272E',
            glow: '#FF9E2C'
        },
        foundry_red: {
            body: '#C63D36',
            iron: '#30363E',
            steel: '#C4CFD9',
            brass: '#D4A24C',
            base: '#21252C',
            glow: '#FF3B6B'
        },
        eco_teal: {
            body: '#2C7A6B',
            iron: '#353D47',
            steel: '#CCD6DF',
            brass: '#D2A854',
            base: '#22282F',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.56 * S,
        baseH: 0.14 * S,
        baseD: 1.12 * S,
        legH: 0.44 * S,
        chamberBotY: 0.56 * S,
        chamberH: 0.46 * S,
        chamberTopY: 1.02 * S,
        chamberW: 1.04 * S,
        chamberD: 0.86 * S,
        wallThick: 0.10 * S,
        shaftY: 0.80 * S,
        shaftOffZ: 0.165 * S,
        shaftSpan: 0.84 * S,
        rShaft: 0.068 * S,
        rBlade: 0.195 * S,
        rMotor: 0.19 * S,
        motorLen: 0.46 * S,
        hopperH: 0.56 * S,
        hopperTopW: 1.38 * S,
        hopperTopD: 1.16 * S,
        rGauge: 0.105 * S,
        rBeacon: 0.062 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matBase = makeMat('mat_shred_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber',
        weathering: roleProfile.weatheringPreset
    });
    const matBody = makeMat('mat_shred_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.44,
        metalness: 0.24,
        hdrMetalness: 0.42,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_shred_iron', 'secondary_trim', {
        color: pal.iron,
        roughness: 0.40,
        metalness: 0.50,
        hdrMetalness: 0.82,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matBladeSteel = makeMat('mat_shred_blade_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_shred_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matStopRed = makeMat('mat_shred_estop', 'cloth_accent', {
        color: '#D93232',
        roughness: 0.34,
        metalness: 0.06
    });
    const matBeacon = makeMat('mat_shred_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shred_body) matByName.mat_shred_body.color.set(p.body);
        if (matByName.mat_shred_iron) matByName.mat_shred_iron.color.set(p.iron);
        if (matByName.mat_shred_blade_steel) matByName.mat_shred_blade_steel.color.set(p.steel);
        if (matByName.mat_shred_brass) matByName.mat_shred_brass.color.set(p.brass);
        if (matByName.mat_shred_beacon) {
            matByName.mat_shred_beacon.color.set(g);
            setDayEmissive(matByName.mat_shred_beacon, g, 0.30);
            setNightEmissive(matByName.mat_shred_beacon, g, 1.55);
        }
    });

    // 1. Heavy Anti-Vibration Plinth, Corner Pads & Discharge Tray
    const chassisGroup = makeGroup('shredder_chassis_group');
    animGroup.add(chassisGroup);

    const baseSlab = markNamedPart(makeMesh(
        'shred_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, L.smooth)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    chassisGroup.add(baseSlab);

    const footPadGeo = makeRoundedBox(0.24 * S, 0.05 * S, 0.24 * S, 0.014 * S, 1, L.smooth);
    const boltGeo = makeRoundedBox(0.052 * S, 0.038 * S, 0.052 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`shred_foot_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matIron);
            pad.position.set(sx * (L.baseW * 0.41), L.baseH + 0.02 * S, sz * (L.baseD * 0.39));
            chassisGroup.add(pad);

            const bolt = makeMesh(`shred_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.054 * S, sz * (L.baseD * 0.39));
            chassisGroup.add(bolt);
        }
    }
    footPadGeo.dispose();
    boltGeo.dispose();

    // Support H-Frame Columns & Cross Braces
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.legH + 0.06 * S, 0.14 * S, 0.024 * S, 2, L.smooth));
    const legOffX = L.chamberW * 0.43;
    const legOffZ = L.chamberD * 0.40;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const leg = makeMesh(`shred_support_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, legGeo, matIron);
            leg.position.set(sx * legOffX, L.baseH + L.legH * 0.5, sz * legOffZ);
            chassisGroup.add(leg);
        }
        makeStrutBetween(
            `shred_side_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * legOffX, L.baseH + 0.12 * S, -legOffZ],
            [sx * legOffX, L.chamberBotY - 0.04 * S, legOffZ],
            0.032 * S,
            matBody,
            { embed: 0.02 * S, parent: chassisGroup }
        );
    }
    legGeo.dispose();

    // Sloped Scrap Discharge Chute (+Z front output)
    const chuteFloor = markNamedPart(makeMesh(
        'shred_discharge_chute',
        makeRoundedBox(L.chamberW * 0.72, 0.05 * S, 0.76 * S, 0.012 * S, 1, L.smooth),
        matIron
    ));
    chuteFloor.position.set(0, L.baseH + 0.19 * S, 0.14 * S);
    chuteFloor.rotation.x = 0.24;
    chassisGroup.add(chuteFloor);

    const chuteSideGeo = makeRoundedBox(0.045 * S, 0.16 * S, 0.72 * S, 0.010 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        const cSide = makeMesh(`shred_chute_wall_${sx > 0 ? 'l' : 'r'}`, chuteSideGeo, matBody);
        cSide.position.set(sx * (L.chamberW * 0.365), L.baseH + 0.24 * S, 0.14 * S);
        cSide.rotation.x = 0.24;
        chassisGroup.add(cSide);
    }
    chuteSideGeo.dispose();

    const scrapChunkGeo = makeRoundedBox(0.11 * S, 0.042 * S, 0.08 * S, 0.008 * S, 1, 2.2);
    const scrapOffsets = [
        [-0.14, 0.16, 0.34, 0.25, 0.4],
        [0.04, 0.15, 0.39, 0.20, -0.5],
        [0.16, 0.17, 0.31, 0.28, 0.9]
    ];
    for (let i = 0; i < scrapOffsets.length; i++) {
        const [ox, oy, oz, rx, ry] = scrapOffsets[i];
        const chunk = makeMesh(`shred_scrap_chunk_${i + 1}`, scrapChunkGeo, matBladeSteel);
        chunk.position.set(ox * S, L.baseH + oy * S, oz * S);
        chunk.rotation.set(rx, ry, 0.12 * (i - 1));
        chassisGroup.add(chunk);
    }
    scrapChunkGeo.dispose();

    // 2. Armored Dual-Shaft Shredding Chamber (Open Top Cavity)
    const chamberMidY = L.chamberBotY + L.chamberH * 0.5;
    const frontWall = markNamedPart(makeMesh(
        'shred_chamber_front_wall',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chamberW, L.chamberH, L.wallThick, 0.022 * S, 2, L.smooth)),
        matBody
    ));
    frontWall.position.set(0, chamberMidY, L.chamberD * 0.5 - L.wallThick * 0.5);
    chassisGroup.add(frontWall);

    const rearWall = markNamedPart(makeMesh(
        'shred_chamber_rear_wall',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chamberW, L.chamberH, L.wallThick, 0.022 * S, 2, L.smooth)),
        matBody
    ));
    rearWall.position.set(0, chamberMidY, -L.chamberD * 0.5 + L.wallThick * 0.5);
    chassisGroup.add(rearWall);

    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.wallThick + 0.02 * S,
        L.chamberH + 0.02 * S,
        L.chamberD - L.wallThick * 1.4,
        0.022 * S,
        2,
        L.smooth
    ));
    for (const sx of [-1, 1]) {
        const sWall = markNamedPart(makeMesh(`shred_chamber_side_${sx > 0 ? 'l' : 'r'}`, sideWallGeo, matIron));
        sWall.position.set(sx * (L.chamberW * 0.5 - L.wallThick * 0.45), chamberMidY, 0);
        chassisGroup.add(sWall);
    }
    sideWallGeo.dispose();

    // Front Recessed Inspection Hatch & Hazard Spec Decal
    const frontHatch = makeMesh(
        'shred_front_inspection_hatch',
        makeRecessedPanel(0.56 * S, 0.24 * S, 0.045 * S, 0.036 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' }),
        matIron
    );
    frontHatch.position.set(0, chamberMidY - 0.02 * S, L.chamberD * 0.5 + 0.018 * S);
    chassisGroup.add(frontHatch);

    const matHazardPlate = makeCanvasDecal('mat_shred_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D2229';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8B122';
        ctx2d.fillRect(0, 0, w, h * 0.24);
        ctx2d.fillRect(0, h * 0.76, w, h * 0.24);
        ctx2d.fillStyle = '#181B20';
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 24, 0);
            ctx2d.lineTo(x + 8, h * 0.24);
            ctx2d.lineTo(x - 16, h * 0.24);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(x, h * 0.76);
            ctx2d.lineTo(x + 24, h * 0.76);
            ctx2d.lineTo(x + 8, h);
            ctx2d.lineTo(x - 16, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SHREDDER X-200', w * 0.5, h * 0.44, w * 0.88);
        ctx2d.fillStyle = '#E8B122';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('KEEP HANDS CLEAR', w * 0.5, h * 0.64, w * 0.86);
    }, { width: 512, height: 256, transparent: false, roughness: 0.42 });

    mountSurfaceDecal('shred_front_hazard_decal', frontHatch, matHazardPlate, [0.46 * S, 0.165 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.022 * S,
        surfaceOffset: 0.005 * S,
        parent: chassisGroup
    });

    // Rear Hydraulic Manifold, Cooling Fins & Pipe Flanges (Back-3/4 Polish)
    const rearManifold = markNamedPart(makeMesh(
        'shred_rear_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, 0.28 * S, 0.12 * S, 0.02 * S, 2, L.smooth)),
        matIron
    ));
    rearManifold.position.set(0, chamberMidY, -L.chamberD * 0.5 - 0.04 * S);
    chassisGroup.add(rearManifold);

    const finGeo = makeRoundedBox(0.56 * S, 0.024 * S, 0.06 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`shred_rear_fin_${f + 1}`, finGeo, matBody);
        fin.position.set(0, chamberMidY - 0.08 * S + f * 0.054 * S, -L.chamberD * 0.5 - 0.105 * S);
        chassisGroup.add(fin);
    }
    finGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.125 * S, 0],
        [0.125 * S, 0.036 * S],
        [0.095 * S, 0.036 * S],
        [0.095 * S, 0.14 * S],
        [0.11 * S, 0.14 * S],
        [0.11 * S, 0.165 * S],
        [0, 0.165 * S]
    ], 14);
    flangeGeo.rotateX(-Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const portMesh = makeMesh(`shred_rear_port_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matBrass);
        portMesh.position.set(sx * 0.30 * S, chamberMidY, -L.chamberD * 0.5 - 0.06 * S);
        chassisGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // 3. Counter-Rotating Dual Shredder Cutter Shafts (rotor_pivot & gear_pivot)
    const shaftGeo = makeLatheProfile([
        [0, -L.shaftSpan * 0.54],
        [L.rShaft * 1.35, -L.shaftSpan * 0.54],
        [L.rShaft * 1.35, -L.shaftSpan * 0.46],
        [L.rShaft, -L.shaftSpan * 0.46],
        [L.rShaft, L.shaftSpan * 0.46],
        [L.rShaft * 1.35, L.shaftSpan * 0.46],
        [L.rShaft * 1.35, L.shaftSpan * 0.54],
        [0, L.shaftSpan * 0.54]
    ], 12);
    shaftGeo.rotateZ(-Math.PI * 0.5);

    const cutterDiscGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(bladeCount, L.rBlade, L.rBlade * 0.68, 0.40),
        0.056 * S,
        0.008 * S,
        { axis: 'x', bevelSegments: 1 }
    ));

    const spacerRingGeo = makeLatheProfile([
        [0, -0.022 * S],
        [L.rBlade * 0.52, -0.022 * S],
        [L.rBlade * 0.52, 0.022 * S],
        [0, 0.022 * S]
    ], 12);
    spacerRingGeo.rotateZ(-Math.PI * 0.5);

    // Front Cutter Shaft (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.shaftY, L.shaftOffZ], {
        role: 'shredder_rotor_front',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    rotorPivot.add(markNamedPart(makeMesh('shred_front_axle', shaftGeo, matBladeSteel)));
    const frontDiscXs = [-0.30, -0.15, 0, 0.15, 0.30];
    for (let i = 0; i < frontDiscXs.length; i++) {
        const disc = makeMesh(`shred_front_cutter_${i + 1}`, cutterDiscGeo, matBladeSteel);
        disc.position.set(frontDiscXs[i] * S, 0, 0);
        disc.rotation.x = i * (Math.PI / bladeCount);
        rotorPivot.add(disc);
    }

    // Rear Counter-Rotating Cutter Shaft (gear_pivot)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.shaftY, -L.shaftOffZ], {
        role: 'shredder_rotor_rear',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: -16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    gearPivot.add(markNamedPart(makeMesh('shred_rear_axle', shaftGeo, matBladeSteel)));
    const rearDiscXs = [-0.225, -0.075, 0.075, 0.225];
    for (let i = 0; i < rearDiscXs.length; i++) {
        const disc = makeMesh(`shred_rear_cutter_${i + 1}`, cutterDiscGeo, matBladeSteel);
        disc.position.set(rearDiscXs[i] * S, 0, 0);
        disc.rotation.x = (i + 0.5) * (Math.PI / bladeCount);
        gearPivot.add(disc);
    }
    for (const sx of [-0.34, 0.34]) {
        const sp = makeMesh(`shred_rear_spacer_${sx > 0 ? 'l' : 'r'}`, spacerRingGeo, matBladeSteel);
        sp.position.set(sx * S, 0, 0);
        gearPivot.add(sp);
    }

    shaftGeo.dispose();
    cutterDiscGeo.dispose();
    spacerRingGeo.dispose();

    // Bearing Pillow Blocks on Exterior Side Walls
    const bearingGeo = makeLatheProfile([
        [0, 0],
        [0.105 * S, 0],
        [0.105 * S, 0.045 * S],
        [0.078 * S, 0.06 * S],
        [0, 0.06 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const brg = makeMesh(`shred_bearing_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bearingGeo, matBrass);
            brg.rotation.z = -sx * Math.PI * 0.5;
            brg.position.set(sx * (L.chamberW * 0.5 + 0.015 * S), L.shaftY, sz * L.shaftOffZ);
            chassisGroup.add(brg);
        }
    }
    bearingGeo.dispose();

    // 4. Left-Side (+X) High-Torque Gearbox, Ribbed Electric Motor & Pressure Gauge (Macro Asymmetry #1)
    const driveGroup = makeGroup('shredder_drive_assembly');
    animGroup.add(driveGroup);

    const gearbox = markNamedPart(makeMesh(
        'shred_drive_gearbox',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.44 * S, 0.62 * S, 0.026 * S, 2, L.smooth)),
        matIron
    ));
    gearbox.position.set(L.chamberW * 0.5 + 0.10 * S, chamberMidY + 0.01 * S, 0);
    driveGroup.add(gearbox);

    const motorGeo = makeLatheProfile([
        [0, 0],
        [L.rMotor * 0.85, 0],
        [L.rMotor, 0.04 * S],
        [L.rMotor, L.motorLen - 0.06 * S],
        [L.rMotor * 0.88, L.motorLen],
        [L.rMotor * 0.55, L.motorLen + 0.03 * S],
        [0, L.motorLen + 0.03 * S]
    ], 16);
    motorGeo.rotateZ(-Math.PI * 0.5);
    const motorHousing = markNamedPart(makeMesh('shred_electric_motor', motorGeo, matBody));
    motorHousing.position.set(L.chamberW * 0.5 + 0.20 * S, chamberMidY + 0.02 * S, -0.04 * S);
    driveGroup.add(motorHousing);
    motorGeo.dispose();

    const motorFinGeo = makeLatheProfile([
        [L.rMotor * 0.96, -0.014 * S],
        [L.rMotor * 1.11, -0.010 * S],
        [L.rMotor * 1.11, 0.010 * S],
        [L.rMotor * 0.96, 0.014 * S]
    ], 16);
    motorFinGeo.rotateZ(-Math.PI * 0.5);
    for (let k = 0; k < 5; k++) {
        const mFin = makeMesh(`shred_motor_rib_${k + 1}`, motorFinGeo, matIron);
        mFin.position.set(L.chamberW * 0.5 + 0.28 * S + k * 0.072 * S, chamberMidY + 0.02 * S, -0.04 * S);
        driveGroup.add(mFin);
    }
    motorFinGeo.dispose();

    // Circular Torque/Pressure Dial Gauge on Gearbox Front (+Z)
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge, 0],
        [L.rGauge, 0.045 * S],
        [L.rGauge * 0.90, 0.052 * S],
        [0, 0.052 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('shred_torque_gauge_housing', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(L.chamberW * 0.5 + 0.11 * S, chamberMidY + 0.06 * S, 0.29 * S);
    driveGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matTorqueDial = makeCanvasDecal('mat_shred_torque_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#D93232';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.4, 0.7);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15
    });

    const dialSize = L.rGauge * 1.62;
    mountSurfaceDecal('shred_torque_dial_face', gaugeBody, matTorqueDial, [dialSize, dialSize], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: driveGroup
    });

    // 5. Conditional Flared Feed Hopper vs Low-Profile Safety Collar
    const hopperGroup = makeGroup('shredder_hopper_group');
    animGroup.add(hopperGroup);

    if (hasFeedHopper) {
        const flareTiltZ = Math.atan2((L.hopperTopD - L.chamberD) * 0.5, L.hopperH);
        const flareTiltX = Math.atan2((L.hopperTopW - L.chamberW) * 0.5, L.hopperH);
        const wallH = Math.hypot(L.hopperH, (L.hopperTopD - L.chamberD) * 0.5) + 0.04 * S;
        const hopMidY = L.chamberTopY + L.hopperH * 0.5 - 0.01 * S;
        const hopMidZ = (L.chamberD + L.hopperTopD) * 0.25;
        const hopMidX = (L.chamberW + L.hopperTopW) * 0.25;

        const frontBackHopGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.hopperTopW * 0.90,
            wallH,
            0.068 * S,
            0.016 * S,
            2,
            L.smooth,
            1.28
        ));
        for (const sz of [-1, 1]) {
            const hWall = markNamedPart(makeMesh(`shred_hopper_wall_${sz > 0 ? 'front' : 'rear'}`, frontBackHopGeo, matBody));
            hWall.position.set(0, hopMidY, sz * hopMidZ);
            hWall.rotation.x = sz * flareTiltZ;
            hopperGroup.add(hWall);
        }
        frontBackHopGeo.dispose();

        const sideHopGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            0.068 * S,
            wallH,
            L.hopperTopD * 0.88,
            0.016 * S,
            2,
            L.smooth,
            1.28
        ));
        for (const sx of [-1, 1]) {
            const hSide = markNamedPart(makeMesh(`shred_hopper_wall_${sx > 0 ? 'l' : 'r'}`, sideHopGeo, matBody));
            hSide.position.set(sx * hopMidX, hopMidY, 0);
            hSide.rotation.z = -sx * flareTiltX;
            hopperGroup.add(hSide);
        }
        sideHopGeo.dispose();

        // Top Rolled Safety Lip Collar (4 non-coplanar stepped rails)
        const lipY = L.chamberTopY + L.hopperH;
        const lipFBGeo = makeRoundedBox(L.hopperTopW + 0.08 * S, 0.072 * S, 0.085 * S, 0.02 * S, 2, L.smooth);
        for (const sz of [-1, 1]) {
            const lipFB = makeMesh(`shred_hopper_lip_${sz > 0 ? 'f' : 'b'}`, lipFBGeo, matIron);
            lipFB.position.set(0, lipY, sz * (L.hopperTopD * 0.5));
            hopperGroup.add(lipFB);
        }
        lipFBGeo.dispose();

        const lipLRGeo = makeRoundedBox(0.085 * S, 0.064 * S, L.hopperTopD - 0.04 * S, 0.018 * S, 2, L.smooth);
        for (const sx of [-1, 1]) {
            const lipLR = makeMesh(`shred_hopper_lip_${sx > 0 ? 'l' : 'r'}`, lipLRGeo, matIron);
            lipLR.position.set(sx * (L.hopperTopW * 0.5), lipY - 0.004 * S, 0);
            hopperGroup.add(lipLR);
        }
        lipLRGeo.dispose();

        // Corner Structural Struts on Hopper
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `shred_hopper_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [sx * (L.chamberW * 0.48), L.chamberTopY - 0.02 * S, sz * (L.chamberD * 0.48)],
                    [sx * (L.hopperTopW * 0.48), lipY, sz * (L.hopperTopD * 0.48)],
                    0.036 * S,
                    matIron,
                    { embed: 0.015 * S, parent: hopperGroup }
                );
            }
        }
    } else {
        // Low-Profile Protective Top Rim Collar (Compact Mode)
        const collarY = L.chamberTopY + 0.045 * S;
        const colFBGeo = makeRoundedBox(L.chamberW + 0.06 * S, 0.08 * S, 0.09 * S, 0.018 * S, 2, L.smooth);
        for (const sz of [-1, 1]) {
            const colFB = makeMesh(`shred_collar_${sz > 0 ? 'f' : 'b'}`, colFBGeo, matIron);
            colFB.position.set(0, collarY, sz * (L.chamberD * 0.5 - 0.02 * S));
            hopperGroup.add(colFB);
        }
        colFBGeo.dispose();

        const colLRGeo = makeRoundedBox(0.09 * S, 0.072 * S, L.chamberD - 0.10 * S, 0.016 * S, 2, L.smooth);
        for (const sx of [-1, 1]) {
            const colLR = makeMesh(`shred_collar_${sx > 0 ? 'l' : 'r'}`, colLRGeo, matIron);
            colLR.position.set(sx * (L.chamberW * 0.5 - 0.01 * S), collarY - 0.004 * S, 0);
            hopperGroup.add(colLR);
        }
        colLRGeo.dispose();
    }

    // 6. Right-Side (-X) Control Pedestal, E-Stop, Conduit & Status Beacon Tower (Macro Asymmetry #2)
    if (hasControlPedestal) {
        const pedGroup = makeGroup('shredder_control_pedestal');
        animGroup.add(pedGroup);

        const pedX = -L.chamberW * 0.5 - 0.24 * S;
        const pedZ = 0.14 * S;

        const pedPost = markNamedPart(makeMesh(
            'shred_pedestal_post',
            makeRoundedBox(0.11 * S, 0.86 * S, 0.11 * S, 0.02 * S, 2, L.smooth),
            matIron
        ));
        pedPost.position.set(pedX, L.baseH + 0.42 * S, pedZ);
        pedGroup.add(pedPost);

        makeStrutBetween(
            'shred_pedestal_arm',
            [-L.chamberW * 0.48, chamberMidY, pedZ],
            [pedX, chamberMidY, pedZ],
            0.036 * S,
            matIron,
            { embed: 0.02 * S, parent: pedGroup }
        );

        const consoleBox = markNamedPart(makeMesh(
            'shred_control_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.36 * S, 0.22 * S, 0.024 * S, 2, L.smooth)),
            matIron
        ));
        consoleBox.position.set(pedX, L.baseH + 0.92 * S, pedZ);
        pedGroup.add(consoleBox);

        const matScreen = makeCanvasDecal('mat_shred_telemetry_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F1820';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 30px sans-serif';
            ctx2d.fillText('RPM 16.0', 26, 58, w - 52);
            const bars = [0.45, 0.72, 0.86, 0.62, 0.91, 0.54];
            for (let b = 0; b < bars.length; b++) {
                const bh = bars[b] * 92;
                ctx2d.fillRect(28 + b * 34, h - 30 - bh, 22, bh);
            }
        }, {
            width: 256,
            height: 256,
            transparent: false,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.35,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.35,
            nightUseAccent: true
        });

        mountSurfaceDecal('shred_console_screen', consoleBox, matScreen, [0.22 * S, 0.14 * S], {
            face: '+z',
            offsetUV: [0, 0.06 * S],
            surfaceOffset: 0.005 * S,
            parent: pedGroup
        });

        // Chunky Red Mushroom E-Stop Button
        const estopCollar = makeMesh(
            'shred_estop_collar',
            makeRoundedBox(0.095 * S, 0.095 * S, 0.032 * S, 0.012 * S, 1, L.smooth),
            matBody
        );
        estopCollar.position.set(pedX - 0.06 * S, L.baseH + 0.82 * S, pedZ + 0.11 * S);
        pedGroup.add(estopCollar);

        const estopCapGeo = makeLatheProfile([
            [0, 0],
            [0.022 * S, 0],
            [0.022 * S, 0.022 * S],
            [0.040 * S, 0.026 * S],
            [0.038 * S, 0.044 * S],
            [0, 0.048 * S]
        ], 12);
        estopCapGeo.rotateX(Math.PI * 0.5);
        const estopCap = markNamedPart(makeMesh('shred_estop_button', estopCapGeo, matStopRed));
        estopCap.position.set(pedX - 0.06 * S, L.baseH + 0.82 * S, pedZ + 0.122 * S);
        pedGroup.add(estopCap);
        estopCapGeo.dispose();

        // Armored Flexible Conduit Cable
        const conduitGeo = makeTaperedTube([
            [pedX + 0.04 * S, L.baseH + 0.76 * S, pedZ - 0.02 * S],
            [pedX + 0.08 * S, L.baseH + 0.54 * S, pedZ - 0.16 * S],
            [-L.chamberW * 0.52, L.baseH + 0.56 * S, -0.06 * S],
            [-L.chamberW * 0.44, chamberMidY - 0.06 * S, -0.08 * S]
        ], 0.026 * S, 14, 8);
        pedGroup.add(makeMesh('shred_armored_conduit', conduitGeo, matBrass));
        conduitGeo.dispose();

        // Beacon Stack Light on Top of Control Console
        const beaconStem = makeMesh(
            'shred_beacon_stem',
            makeLatheProfile([
                [0, 0],
                [0.052 * S, 0],
                [0.052 * S, 0.03 * S],
                [0.026 * S, 0.03 * S],
                [0.026 * S, 0.15 * S],
                [0.056 * S, 0.15 * S],
                [0.056 * S, 0.18 * S],
                [0, 0.18 * S]
            ], 12),
            matIron
        );
        beaconStem.position.set(pedX, L.baseH + 1.09 * S, pedZ);
        pedGroup.add(beaconStem);

        const beaconLamp = markNamedPart(makeMesh(
            'shred_status_beacon',
            makeLatheProfile([
                [0, 0],
                [L.rBeacon, 0],
                [L.rBeacon, 0.11 * S],
                [L.rBeacon * 0.72, 0.145 * S],
                [0, 0.155 * S]
            ], 14),
            matBeacon,
            false
        ));
        beaconLamp.position.set(pedX, L.baseH + 1.26 * S, pedZ);
        pedGroup.add(beaconLamp);
    } else {
        // Compact Direct-Mounted Status Beacon on Gearbox Shoulder
        const compactStem = makeMesh(
            'shred_compact_beacon_base',
            makeLatheProfile([
                [0, 0],
                [0.068 * S, 0],
                [0.068 * S, 0.04 * S],
                [0.052 * S, 0.055 * S],
                [0, 0.055 * S]
            ], 12),
            matIron
        );
        compactStem.position.set(L.chamberW * 0.5 + 0.10 * S, chamberMidY + 0.22 * S, 0);
        driveGroup.add(compactStem);

        const compactLamp = markNamedPart(makeMesh(
            'shred_status_beacon',
            makeLatheProfile([
                [0, 0],
                [L.rBeacon, 0],
                [L.rBeacon, 0.095 * S],
                [L.rBeacon * 0.70, 0.13 * S],
                [0, 0.14 * S]
            ], 14),
            matBeacon,
            false
        ));
        compactLamp.position.set(L.chamberW * 0.5 + 0.10 * S, chamberMidY + 0.27 * S, 0);
        driveGroup.add(compactLamp);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.30 * S, chamberMidY, -L.chamberD * 0.5 - 0.225 * S], [0, Math.PI, 0], {
        accepts: ['pipe_port']
    });
    addSocket('port_b', animGroup, [0.30 * S, chamberMidY, -L.chamberD * 0.5 - 0.225 * S], [0, Math.PI, 0], {
        accepts: ['pipe_port']
    });

    addAutoCollider(chassisGroup, { name: 'col_shredder_chassis', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(driveGroup, { name: 'col_shredder_drive', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (hasFeedHopper) {
        addAutoCollider(hopperGroup, { name: 'col_shredder_hopper', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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