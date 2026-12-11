// Asset: clockwork_gear_assembly | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Multi-gear brass clockwork assembly with meshing pinion, optional escapement wheel, pressure dial & flanged ports

export const meta = {
    id: 'clockwork_gear_assembly',
    name: 'Clockwork Gear Assembly',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.15,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['clockwork', 'gear', 'steampunk', 'machinery', 'brass', 'escapement'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'aged_brass',
            options: ['aged_brass', 'copper_foundry', 'obsidian_clockwork']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 16, min: 12, max: 20, step: 2 },
        spokeCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasEscapementWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aged Brass Clockwork',
            values: {
                colorway: 'aged_brass',
                accentColor: '',
                teethCount: 16,
                spokeCount: 5,
                hasEscapementWheel: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact 12-Tooth Drive',
            values: {
                colorway: 'copper_foundry',
                accentColor: '',
                teethCount: 12,
                spokeCount: 4,
                hasEscapementWheel: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Grand 20-Tooth Masterwork',
            values: {
                colorway: 'aged_brass',
                accentColor: '#FF9E2C',
                teethCount: 20,
                spokeCount: 6,
                hasEscapementWheel: true,
                nightMode: false,
                scale: 1.18
            }
        },
        night_or_state: {
            label: 'Aether-Lit Night Shift',
            values: {
                colorway: 'obsidian_clockwork',
                accentColor: '#00E5FF',
                teethCount: 16,
                spokeCount: 6,
                hasEscapementWheel: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Copper Foundry Train',
            values: {
                colorway: 'copper_foundry',
                accentColor: '#FF3B6B',
                teethCount: 14,
                spokeCount: 4,
                hasEscapementWheel: true,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'steampunk_pressure_boiler',
        'brass_aether_conduit',
        'clockwork_pendulum_tower',
        'steam_piston_compressor'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_brass', 'copper_foundry', 'obsidian_clockwork'], 'aged_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 12, 20, 16);
    const spokeCount = clampInt(options.spokeCount, 4, 6, 5);
    const hasEscapementWheel = options.hasEscapementWheel !== undefined ? Boolean(options.hasEscapementWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, spokeCount, hasEscapementWheel, nightMode, scale: S });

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
        aged_brass: {
            frame: '#343A44',
            brass: '#D4A24C',
            copper: '#B96B42',
            steel: '#B8C4D0',
            base: '#252932',
            glow: '#FF9E2C'
        },
        copper_foundry: {
            frame: '#3B3532',
            brass: '#C97A4B',
            copper: '#D8A657',
            steel: '#A9B6C4',
            base: '#262426',
            glow: '#FF6B35'
        },
        obsidian_clockwork: {
            frame: '#262B35',
            brass: '#C49A45',
            copper: '#7E8D9E',
            steel: '#DCE4EC',
            base: '#1B1F27',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rMainGear = 0.42 * S;
    const rPinion = 0.21 * S;
    const rEscape = 0.25 * S;
    const pinionAngle = -Math.PI * 0.78;
    const escapeAngle = Math.PI * 0.24;
    const pinionDist = (rMainGear * 0.90) + (rPinion * 0.90);
    const escapeDist = (rMainGear * 0.90) + (rEscape * 0.90);

    const L = strictLayout({
        S,
        baseW: 1.46 * S,
        baseH: 0.16 * S,
        baseD: 0.94 * S,
        subPlateW: 1.28 * S,
        subPlateH: 0.06 * S,
        subPlateD: 0.78 * S,
        frameW: 0.96 * S,
        frameH: 0.92 * S,
        framePlateThick: 0.09 * S,
        frameFrontZ: 0.14 * S,
        frameRearZ: -0.22 * S,
        mainAxleY: 0.76 * S,
        frontGearZ: 0.28 * S,
        rearWheelZ: -0.34 * S,
        rMainGear,
        rPinion,
        rEscape,
        pinionX: Math.cos(pinionAngle) * pinionDist,
        pinionY: 0.76 * S + Math.sin(pinionAngle) * pinionDist,
        escapeX: Math.cos(escapeAngle) * escapeDist,
        escapeY: 0.76 * S + Math.sin(escapeAngle) * escapeDist,
        rGauge: 0.115 * S,
        rValve: 0.17 * S,
        portY: 0.56 * S,
        portZ: -0.04 * S
    });

    const matBase = makeMat('mat_cw_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_cw_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matBrassGear = makeMat('mat_cw_brass_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z', weathering: 'subtle'
    });
    const matCopperGear = makeMat('mat_cw_copper_gear', 'metal_hardware', {
        color: pal.copper, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_z', weathering: 'subtle'
    });
    const matValveBrass = makeMat('mat_cw_valve_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_cw_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_cw_glass', 'glass_clear', {
        color: '#CFE9F7', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_cw_aether_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cw_base) matByName.mat_cw_base.color.set(p.base);
        if (matByName.mat_cw_frame) matByName.mat_cw_frame.color.set(p.frame);
        if (matByName.mat_cw_brass_gear) matByName.mat_cw_brass_gear.color.set(p.brass);
        if (matByName.mat_cw_copper_gear) matByName.mat_cw_copper_gear.color.set(p.copper);
        if (matByName.mat_cw_valve_brass) matByName.mat_cw_valve_brass.color.set(p.brass);
        if (matByName.mat_cw_steel) matByName.mat_cw_steel.color.set(p.steel);
        if (matByName.mat_cw_aether_glow) {
            matByName.mat_cw_aether_glow.color.set(g);
            setDayEmissive(matByName.mat_cw_aether_glow, g, 0.32);
            setNightEmissive(matByName.mat_cw_aether_glow, g, 1.55);
        }
    });

    // 1. Plinth Base & Stepped Cast-Iron Sub-Plate
    const basePlinth = markNamedPart(makeMesh(
        'cw_stone_plinth',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, 2.4),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const subPlate = markNamedPart(makeMesh(
        'cw_iron_subplate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.subPlateW, L.subPlateH, L.subPlateD, 0.016 * S, 2, 2.5)),
        matFrame
    ));
    subPlate.position.set(0, L.baseH + L.subPlateH * 0.5 - 0.008 * S, 0);
    animGroup.add(subPlate);

    const anchorBoltGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.024 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`cw_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrassGear);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH - 0.005 * S, sz * (L.baseD * 0.39));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    const footPadGeo = makeRoundedBox(0.16 * S, 0.05 * S, 0.24 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const pad = makeMesh(`cw_side_brace_${sx > 0 ? 'l' : 'r'}`, footPadGeo, matFrame);
        pad.position.set(sx * 0.56 * S, L.baseH + L.subPlateH * 0.5, L.portZ);
        animGroup.add(pad);
    }
    footPadGeo.dispose();

    // 2. Twin Arched Cast-Iron Clockwork Gantry Plates + Tie-Rods
    const archPts = [
        [-L.frameW * 0.5, 0],
        [L.frameW * 0.5, 0],
        [L.frameW * 0.44, L.frameH * 0.62],
        [L.frameW * 0.26, L.frameH * 0.92],
        [0, L.frameH],
        [-L.frameW * 0.26, L.frameH * 0.92],
        [-L.frameW * 0.44, L.frameH * 0.62]
    ];
    const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.framePlateThick, 0.014 * S, {
        axis: 'z', cornerRadius: 0.04 * S, bevelSegments: 2
    }));
    const frameY = L.baseH + L.subPlateH - 0.018 * S;
    const frontPlate = markNamedPart(makeMesh('cw_gantry_front', plateGeo, matFrame));
    frontPlate.position.set(0, frameY, L.frameFrontZ);
    const rearPlate = markNamedPart(makeMesh('cw_gantry_rear', plateGeo, matFrame));
    rearPlate.position.set(0, frameY, L.frameRearZ);
    animGroup.add(frontPlate, rearPlate);
    plateGeo.dispose();

    const tieCoords = [
        [-0.34 * S, frameY + 0.16 * S],
        [0.34 * S, frameY + 0.16 * S],
        [-0.24 * S, frameY + 0.72 * S],
        [0.24 * S, frameY + 0.72 * S]
    ];
    for (let i = 0; i < tieCoords.length; i++) {
        const [tx, ty] = tieCoords[i];
        makeStrutBetween(
            `cw_tie_rod_${i + 1}`,
            [tx, ty, L.frameRearZ - 0.04 * S],
            [tx, ty, L.frameFrontZ + 0.04 * S],
            0.026 * S,
            matSteel,
            { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // Center Gearbox Core Drum (connects front & rear plates)
    const coreDrumGeo = makeLatheProfile([
        [0, -0.19 * S], [0.24 * S, -0.19 * S], [0.26 * S, -0.14 * S],
        [0.26 * S, 0.14 * S], [0.24 * S, 0.19 * S], [0, 0.19 * S]
    ], lodSeg(18, 12));
    coreDrumGeo.rotateX(Math.PI * 0.5);
    const coreDrum = markNamedPart(makeMesh('cw_gearbox_drum', coreDrumGeo, matFrame));
    coreDrum.position.set(0, L.mainAxleY, L.portZ);
    animGroup.add(coreDrum);
    coreDrumGeo.dispose();

    // Rear Cooling Ribs (back_34 detail)
    const ribGeo = makeRoundedBox(0.56 * S, 0.028 * S, 0.055 * S, 0.008 * S, 1, 2.5);
    for (let r = 0; r < 3; r++) {
        const rib = makeMesh(`cw_rear_rib_${r + 1}`, ribGeo, matFrame);
        rib.position.set(0, frameY + 0.18 * S + r * 0.11 * S, L.frameRearZ - 0.055 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 3. Flanged Side Pipe Manifolds
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.038 * S],
        [0.105 * S, 0.038 * S], [0.105 * S, 0.22 * S], [0, 0.22 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`cw_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        portMesh.rotation.z = sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * 0.64 * S, L.portY, L.portZ);
        animGroup.add(portMesh);

        const collar = makeMesh(
            `cw_pipe_collar_${sgn > 0 ? 'l' : 'r'}`,
            new THREE.TorusGeometry(0.115 * S, 0.016 * S, 8, 14),
            matCopperGear
        );
        collar.rotation.y = Math.PI * 0.5;
        collar.position.set(sgn * 0.54 * S, L.portY, L.portZ);
        animGroup.add(collar);
    }
    flangeGeo.dispose();

    // 4. Primary Open-Spoke Brass Gear (gear_pivot) + Rear Flywheel
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.mainAxleY, L.frontGearZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const holeSegs = lodSeg(20, 12);
    const mainHoleR = L.rMainGear * 0.60;
    const mainHolePts = [];
    for (let i = 0; i < holeSegs; i++) {
        const a = (i / holeSegs) * Math.PI * 2;
        mainHolePts.push([Math.cos(a) * mainHoleR, Math.sin(a) * mainHoleR]);
    }
    const mainCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(teethCount, L.rMainGear, L.rMainGear * 0.81, 0.47),
        0.10 * S,
        0.012 * S,
        { axis: 'z', bevelSegments: 1, holes: [mainHolePts] }
    ));
    gearPivot.add(markNamedPart(makeMesh('cw_primary_gear', mainCogGeo, matBrassGear)));
    mainCogGeo.dispose();

    const spokeLen = mainHoleR - 0.06 * S;
    const spokeGeo = makeRoundedBox(0.052 * S, spokeLen, 0.048 * S, 0.010 * S, 1, 2.4);
    for (let s = 0; s < spokeCount; s++) {
        const ang = (s / spokeCount) * Math.PI * 2;
        const spoke = makeMesh(`cw_main_spoke_${s + 1}`, spokeGeo, matBrassGear);
        const rMid = 0.075 * S + spokeLen * 0.5;
        spoke.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, 0);
        spoke.rotation.z = ang - Math.PI * 0.5;
        gearPivot.add(spoke);
    }
    spokeGeo.dispose();

    const mainHubGeo = makeLatheProfile([
        [0, -0.075 * S], [0.125 * S, -0.075 * S], [0.135 * S, -0.04 * S],
        [0.135 * S, 0.04 * S], [0.095 * S, 0.075 * S], [0, 0.075 * S]
    ], lodSeg(14, 10));
    mainHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('cw_main_hub', mainHubGeo, matSteel));
    mainHubGeo.dispose();

    // Central Axle connecting primary gear to rear counterweight flywheel
    const axleLen = (L.frontGearZ - L.rearWheelZ) + 0.08 * S;
    const axleGeo = makeLatheProfile([
        [0, -axleLen * 0.5], [0.055 * S, -axleLen * 0.5], [0.055 * S, axleLen * 0.5], [0, axleLen * 0.5]
    ], 10);
    axleGeo.rotateX(Math.PI * 0.5);
    const axleMesh = makeMesh('cw_main_axle', axleGeo, matSteel);
    axleMesh.position.set(0, 0, -(L.frontGearZ - L.rearWheelZ) * 0.5);
    gearPivot.add(axleMesh);
    axleGeo.dispose();

    const rearFlywheelGeo = makeLatheProfile([
        [0, -0.045 * S], [0.27 * S, -0.045 * S], [0.28 * S, -0.02 * S],
        [0.28 * S, 0.02 * S], [0.27 * S, 0.045 * S], [0, 0.045 * S]
    ], lodSeg(18, 12));
    rearFlywheelGeo.rotateX(Math.PI * 0.5);
    const rearFlywheel = markNamedPart(makeMesh('cw_rear_flywheel', rearFlywheelGeo, matCopperGear));
    rearFlywheel.position.set(0, 0, -(L.frontGearZ - L.rearWheelZ));
    gearPivot.add(rearFlywheel);
    rearFlywheelGeo.dispose();

    // 5. Meshing Secondary Pinion Gear (ring_inner_pivot)
    const pinionBossGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.075 * S, 0.14 * S], [0, 0.14 * S]
    ], 10);
    pinionBossGeo.rotateX(Math.PI * 0.5);
    const pinionBoss = makeMesh('cw_pinion_boss', pinionBossGeo, matFrame);
    pinionBoss.position.set(L.pinionX, L.pinionY, L.frameFrontZ);
    animGroup.add(pinionBoss);
    pinionBossGeo.dispose();

    const pinionPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [L.pinionX, L.pinionY, L.frontGearZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -32, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pinionTeeth = Math.max(8, Math.round(teethCount * 0.5));
    const pinionCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(pinionTeeth, L.rPinion, L.rPinion * 0.77, 0.46),
        0.092 * S,
        0.010 * S,
        { axis: 'z', bevelSegments: 1 }
    ));
    pinionPivot.add(markNamedPart(makeMesh('cw_secondary_pinion', pinionCogGeo, matCopperGear)));
    pinionCogGeo.dispose();

    const pinionCapGeo = makeLatheProfile([
        [0, -0.065 * S], [0.072 * S, -0.065 * S], [0.072 * S, 0.065 * S], [0, 0.065 * S]
    ], 10);
    pinionCapGeo.rotateX(Math.PI * 0.5);
    pinionPivot.add(makeMesh('cw_pinion_hub', pinionCapGeo, matSteel));
    pinionCapGeo.dispose();

    // 6. Optional Upper-Right Escapement Wheel & Support Bridge (hasEscapementWheel)
    if (hasEscapementWheel) {
        makeStrutBetween(
            'cw_escapement_bridge',
            [0.24 * S, frameY + 0.72 * S, L.frameFrontZ],
            [L.escapeX, L.escapeY, L.frontGearZ - 0.05 * S],
            [0.042 * S, 0.036 * S],
            matFrame,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );

        const escapePivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [L.escapeX, L.escapeY, L.frontGearZ], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const escHoleR = L.rEscape * 0.54;
        const escHolePts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            escHolePts.push([Math.cos(a) * escHoleR, Math.sin(a) * escHoleR]);
        }
        const escTeeth = Math.max(10, Math.round(teethCount * 0.65));
        const escCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            makeCogPoints(escTeeth, L.rEscape, L.rEscape * 0.76, 0.36),
            0.08 * S,
            0.009 * S,
            { axis: 'z', bevelSegments: 1, holes: [escHolePts] }
        ));
        escapePivot.add(markNamedPart(makeMesh('cw_escapement_wheel', escCogGeo, matCopperGear)));
        escCogGeo.dispose();

        const escSpokeGeo = makeRoundedBox(0.034 * S, escHoleR * 1.95, 0.036 * S, 0.007 * S, 1, 2.4);
        const es1 = makeMesh('cw_escape_spoke_1', escSpokeGeo, matBrassGear);
        const es2 = makeMesh('cw_escape_spoke_2', escSpokeGeo, matBrassGear);
        es2.rotation.z = Math.PI * 0.5;
        escapePivot.add(es1, es2);
        escSpokeGeo.dispose();

        const escCapGeo = makeLatheProfile([
            [0, -0.058 * S], [0.068 * S, -0.058 * S], [0.068 * S, 0.058 * S], [0, 0.058 * S]
        ], 10);
        escCapGeo.rotateX(Math.PI * 0.5);
        escapePivot.add(makeMesh('cw_escape_hub', escCapGeo, matSteel));
        escCapGeo.dispose();
    }

    // 7. Top Steam Regulator Dome & Valve Wheel (rotor_pivot)
    const domeY = frameY + L.frameH - 0.02 * S;
    const regDomeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.14 * S, 0.07 * S],
        [0.08 * S, 0.13 * S], [0.045 * S, 0.19 * S], [0, 0.19 * S]
    ], lodSeg(14, 10));
    const regDome = markNamedPart(makeMesh('cw_regulator_dome', regDomeGeo, matFrame));
    regDome.position.set(0, domeY, L.portZ);
    animGroup.add(regDome);
    regDomeGeo.dispose();

    const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, domeY + 0.19 * S, L.portZ], {
        role: 'valve_wheel',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 18);
    valveRimGeo.rotateX(Math.PI * 0.5);
    valvePivot.add(makeMesh('cw_valve_rim', valveRimGeo, matValveBrass));
    valveRimGeo.dispose();

    const valveSpokeGeo = makeRoundedBox(L.rValve * 1.92, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5);
    const vs1 = makeMesh('cw_valve_spoke_1', valveSpokeGeo, matFrame);
    const vs2 = makeMesh('cw_valve_spoke_2', valveSpokeGeo, matFrame);
    vs2.rotation.y = Math.PI * 0.5;
    valvePivot.add(vs1, vs2);
    valveSpokeGeo.dispose();

    const valveCapGeo = makeLatheProfile([[0, -0.02 * S], [0.045 * S, -0.02 * S], [0.04 * S, 0.03 * S], [0, 0.03 * S]], 10);
    valvePivot.add(makeMesh('cw_valve_cap', valveCapGeo, matSteel));
    valveCapGeo.dispose();

    // 8. Hero Asymmetry: Upper-Left Aether Indicator Lantern + Front-Left Pressure Dial
    const lanternX = -0.34 * S;
    const lanternY = frameY + L.frameH * 0.84;
    const lanternBaseGeo = makeLatheProfile([
        [0, 0], [0.08 * S, 0], [0.075 * S, 0.045 * S], [0.055 * S, 0.065 * S], [0, 0.065 * S]
    ], 10);
    const lanternBase = makeMesh('cw_lantern_base', lanternBaseGeo, matBrassGear);
    lanternBase.position.set(lanternX, lanternY, L.portZ);
    const lanternCore = markNamedPart(makeMesh('cw_aether_beacon', new THREE.SphereGeometry(0.058 * S, 10, 8), matGlow, false));
    lanternCore.position.set(lanternX, lanternY + 0.115 * S, L.portZ);
    const lanternCapGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.045 * S, 0.045 * S], [0.015 * S, 0.075 * S], [0, 0.075 * S]
    ], 10);
    const lanternCap = makeMesh('cw_lantern_cap', lanternCapGeo, matFrame);
    lanternCap.position.set(lanternX, lanternY + 0.165 * S, L.portZ);
    animGroup.add(lanternBase, lanternCore, lanternCap);
    lanternBaseGeo.dispose();
    lanternCapGeo.dispose();

    // Circular Brass Pressure Gauge (mounted on front-left of gantry)
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.065 * S], [L.rGauge * 0.90, 0.075 * S], [0, 0.075 * S]
    ], lodSeg(18, 12));
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('cw_pressure_gauge_body', gaugeBodyGeo, matBrassGear));
    gaugeBody.position.set(-0.32 * S, frameY + 0.62 * S, L.frameFrontZ + 0.03 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_cw_pressure_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx2d.fillStyle = '#F3E7CE';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#3B2D1F';
        ctx2d.lineWidth = 8;
        ctx2d.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const r0 = r * (i % 3 === 0 ? 0.72 : 0.80);
            ctx2d.strokeStyle = i >= 8 ? '#B83232' : '#2C2620';
            ctx2d.lineWidth = i % 3 === 0 ? 6 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx2d.lineTo(cx + Math.cos(a) * (r * 0.92), cy + Math.sin(a) * (r * 0.92));
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#2C2620';
        ctx2d.font = 'bold 26px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, cy + r * 0.52, w * 0.5);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.56, cy - r * 0.46);
        ctx2d.stroke();
        ctx2d.fillStyle = '#3B2D1F';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95
    });

    const dialDiam = L.rGauge * 2 * 0.88;
    mountSurfaceDecal('cw_pressure_dial_face', gaugeBody, matGaugeDial, [dialDiam, dialDiam], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const gaugeGlass = makeMesh('cw_gauge_glass', new THREE.SphereGeometry(L.rGauge * 0.86, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.45), matGlass, false);
    gaugeGlass.rotation.x = Math.PI * 0.5;
    gaugeGlass.scale.set(1, 0.35, 1);
    gaugeGlass.position.set(-0.32 * S, frameY + 0.62 * S, L.frameFrontZ + 0.108 * S);
    animGroup.add(gaugeGlass);

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.64 * S, L.portY, L.portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.64 * S, L.portY, L.portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, subPlate, frontPlate, rearPlate], {
        name: 'col_clockwork_chassis',
        type: 'box',
        parentNode: animGroup,
        layer: 'mechanism'
    });
    addAutoCollider([gearPivot, pinionPivot, regDome, valvePivot], {
        name: 'col_clockwork_rotary_train',
        type: 'box',
        parentNode: animGroup,
        layer: 'mechanism'
    });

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