// Asset: blood_press_extractor | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Steampunk alchemical blood press extractor with rotary handwheel, pump gear, glass vat & gauges.

export const meta = {
    id: 'blood_press_extractor',
    name: 'Blood Press Extractor',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'alchemical_press'],
    sceneTags: ['steampunk', 'alchemy', 'press', 'extractor', 'machinery', 'gothic', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gothic_brass', options: ['gothic_brass', 'obsidian_iron', 'verdigris_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        pressCompression: { type: 'number', group: 'state', default: 0.3, min: 0, max: 1, step: 0.1 },
        hasCollectionVials: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Gothic Brass Press',
            values: { colorway: 'gothic_brass', accentColor: '', teethCount: 12, pressCompression: 0.3, hasCollectionVials: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Iron Extractor',
            values: { colorway: 'obsidian_iron', accentColor: '', teethCount: 8, pressCompression: 0.1, hasCollectionVials: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Verdigris Press',
            values: { colorway: 'verdigris_copper', accentColor: '', teethCount: 16, pressCompression: 0.8, hasCollectionVials: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Extraction',
            values: { colorway: 'gothic_brass', accentColor: '#FF2A55', teethCount: 14, pressCompression: 0.6, hasCollectionVials: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimal Obsidian Unit',
            values: { colorway: 'obsidian_iron', accentColor: '#FF9E2C', teethCount: 10, pressCompression: 0.5, hasCollectionVials: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['alchemical_distillation_vat', 'brass_pressure_boiler', 'gothic_siphon_manifold', 'steampunk_specimen_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gothic_brass', 'obsidian_iron', 'verdigris_copper'], 'gothic_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const pressCompression = clamp(options.pressCompression, 0, 1, 0.3);
    const hasCollectionVials = options.hasCollectionVials !== undefined ? Boolean(options.hasCollectionVials) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, pressCompression, hasCollectionVials, nightMode, scale: S });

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
        gothic_brass: { frame: '#363A44', brass: '#D4A24C', copper: '#B86B43', base: '#25272E', liquid: '#B8182C', glow: '#FF2A55' },
        obsidian_iron: { frame: '#282C34', brass: '#A9B6C4', copper: '#6E7A88', base: '#1E2128', liquid: '#C91D38', glow: '#FF3B6B' },
        verdigris_copper: { frame: '#2E4C48', brass: '#CC844E', copper: '#5C9688', base: '#242A2C', liquid: '#A81C3A', glow: '#FF5A79' }
    };
    const pal = PALETTES[colorway] || PALETTES.gothic_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.38 * S,
        baseH: 0.16 * S,
        baseD: 0.96 * S,
        plinthStepH: 0.08 * S,
        pillarX: 0.44 * S,
        pillarW: 0.16 * S,
        pillarD: 0.24 * S,
        pillarH: 1.18 * S,
        crossheadY: 1.44 * S,
        crossheadW: 1.14 * S,
        crossheadH: 0.22 * S,
        crossheadD: 0.34 * S,
        chamberBotY: 0.34 * S,
        chamberH: 0.82 * S,
        rChamberOuter: 0.25 * S,
        rChamberLiquid: 0.205 * S,
        wheelY: 1.80 * S,
        rWheel: 0.31 * S,
        gearX: 0.56 * S,
        gearY: 0.78 * S,
        gearZ: 0.19 * S,
        rGear: 0.24 * S,
        portY: 0.62 * S,
        rGauge: 0.105 * S,
        platenTravel: 0.18 * S,
        pressCompression,
        hasCollectionVials
    });

    const matBase = makeMat('mat_bpe_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matFrame = makeMat('mat_bpe_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_bpe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCopper = makeMat('mat_bpe_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrassRadialY = makeMat('mat_bpe_wheel_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGearRadialZ = makeMat('mat_bpe_gear_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_bpe_glass', 'glass_clear', {
        color: '#DCEFF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34,
        depthWrite: false, side: THREE.FrontSide
    });
    const matBlood = makeMat('mat_bpe_blood_core', 'emissive_core', {
        color: pal.liquid, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_bpe_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gothic_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bpe_base) matByName.mat_bpe_base.color.set(p.base);
        if (matByName.mat_bpe_frame) matByName.mat_bpe_frame.color.set(p.frame);
        if (matByName.mat_bpe_brass) matByName.mat_bpe_brass.color.set(p.brass);
        if (matByName.mat_bpe_copper) matByName.mat_bpe_copper.color.set(p.copper);
        if (matByName.mat_bpe_wheel_brass) matByName.mat_bpe_wheel_brass.color.set(p.brass);
        if (matByName.mat_bpe_gear_brass) matByName.mat_bpe_gear_brass.color.set(p.brass);
        if (matByName.mat_bpe_blood_core) {
            matByName.mat_bpe_blood_core.color.set(p.liquid);
            setDayEmissive(matByName.mat_bpe_blood_core, g, 0.24);
            setNightEmissive(matByName.mat_bpe_blood_core, g, 1.15);
        }
        if (matByName.mat_bpe_beacon) {
            matByName.mat_bpe_beacon.color.set(g);
            setDayEmissive(matByName.mat_bpe_beacon, g, 0.32);
            setNightEmissive(matByName.mat_bpe_beacon, g, 1.65);
        }
    });

    // 1. Primary Base Plinth & Drip Basin
    const basePlinth = markNamedPart(makeMesh(
        'bpe_stone_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const baseDeck = markNamedPart(makeMesh(
        'bpe_iron_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, L.plinthStepH, L.baseD - 0.14 * S, 0.022 * S, 2, 2.55)),
        matFrame
    ));
    baseDeck.position.set(0, L.baseH + L.plinthStepH * 0.5 - 0.01 * S, 0);
    animGroup.add(baseDeck);

    const cornerBoltGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.032 * S], [0.028 * S, 0.046 * S], [0, 0.046 * S]
    ], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`bpe_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBoltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH - 0.008 * S, sz * (L.baseD * 0.39));
            animGroup.add(bolt);
        }
    }
    cornerBoltGeo.dispose();

    const basinGeo = makeLatheProfile([
        [0, 0],
        [0.32 * S, 0],
        [0.34 * S, 0.05 * S],
        [0.32 * S, 0.13 * S],
        [0.28 * S, 0.13 * S],
        [0.27 * S, 0.07 * S],
        [0, 0.07 * S]
    ], 22);
    const catchBasin = markNamedPart(makeMesh('bpe_catch_basin', basinGeo, matFrame));
    catchBasin.position.set(0, L.baseH + L.plinthStepH - 0.025 * S, 0);
    animGroup.add(catchBasin);

    // 2. Twin Press Pillars & Crosshead Arch
    const pillarBaseGeo = makeRoundedBox(L.pillarW + 0.08 * S, 0.12 * S, L.pillarD + 0.08 * S, 0.02 * S, 2, 2.5);
    const pillarShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.026 * S, 2, 2.55, 0.90));
    const pillarCollarGeo = makeRoundedBox(L.pillarW + 0.05 * S, 0.07 * S, L.pillarD + 0.05 * S, 0.015 * S, 2, 2.5);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pFoot = makeMesh(`bpe_pillar_foot_${tag}`, pillarBaseGeo, matBrass);
        pFoot.position.set(sx * L.pillarX, L.baseH + L.plinthStepH + 0.03 * S, 0);
        const pShaft = markNamedPart(makeMesh(`bpe_pillar_${tag}`, pillarShaftGeo, matFrame));
        pShaft.position.set(sx * L.pillarX, L.baseH + L.plinthStepH + L.pillarH * 0.5, 0);
        const pMidCollar = makeMesh(`bpe_pillar_collar_${tag}`, pillarCollarGeo, matCopper);
        pMidCollar.position.set(sx * L.pillarX, L.baseH + L.plinthStepH + L.pillarH * 0.56, 0);
        animGroup.add(pFoot, pShaft, pMidCollar);
    }
    pillarBaseGeo.dispose();
    pillarShaftGeo.dispose();
    pillarCollarGeo.dispose();

    const crosshead = markNamedPart(makeMesh(
        'bpe_crosshead_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.crossheadW, L.crossheadH, L.crossheadD, 0.034 * S, 2, 2.5)),
        matFrame
    ));
    crosshead.position.set(0, L.crossheadY, 0);
    animGroup.add(crosshead);

    const crossheadPanel = makeMesh(
        'bpe_crosshead_recess',
        makeRecessedPanel(0.68 * S, 0.13 * S, 0.05 * S, 0.022 * S, 0.02 * S, 0.008 * S, { upAxis: '+z' }),
        matCopper
    );
    crossheadPanel.position.set(0, L.crossheadY, L.crossheadD * 0.5 + 0.01 * S);
    animGroup.add(crossheadPanel);

    const matPlateDecal = makeCanvasDecal('mat_bpe_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E1B1A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2D08B';
        ctx2d.font = 'bold 46px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HEMO-PRESS IV', w * 0.5, h * 0.5, w - 48);
    }, { width: 512, height: 128, roughness: 0.35, metalness: 0.20, transparent: false });
    mountSurfaceDecal('bpe_nameplate_decal', crossheadPanel, matPlateDecal, [0.58 * S, 0.085 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, insideRecess: true, recessDepth: 0.018 * S, parent: animGroup
    });

    const nutBossGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.07 * S], [0.11 * S, 0.11 * S], [0, 0.11 * S]
    ], 14);
    const crossheadBoss = markNamedPart(makeMesh('bpe_screw_bushing', nutBossGeo, matBrass));
    crossheadBoss.position.set(0, L.crossheadY + L.crossheadH * 0.5 - 0.015 * S, 0);
    animGroup.add(crossheadBoss);
    nutBossGeo.dispose();

    // 3. Central Glass Extraction Chamber, Blood Core & Brass Tie-Rods
    const ringGeo = makeLatheProfile([
        [L.rChamberOuter - 0.03 * S, 0],
        [L.rChamberOuter + 0.036 * S, 0],
        [L.rChamberOuter + 0.036 * S, 0.065 * S],
        [L.rChamberOuter - 0.03 * S, 0.065 * S]
    ], 24);
    const botRing = markNamedPart(makeMesh('bpe_chamber_ring_bot', ringGeo, matBrass));
    botRing.position.set(0, L.chamberBotY - 0.02 * S, 0);
    const topRing = markNamedPart(makeMesh('bpe_chamber_ring_top', ringGeo, matBrass));
    topRing.position.set(0, L.chamberBotY + L.chamberH - 0.045 * S, 0);
    animGroup.add(botRing, topRing);
    ringGeo.dispose();

    const glassGeo = makeLatheProfile([
        [L.rChamberOuter - 0.012 * S, 0],
        [L.rChamberOuter, 0],
        [L.rChamberOuter, L.chamberH],
        [L.rChamberOuter - 0.012 * S, L.chamberH]
    ], 24);
    const chamberGlass = markNamedPart(makeMesh('bpe_chamber_glass', glassGeo, matGlass, false));
    chamberGlass.position.set(0, L.chamberBotY, 0);
    animGroup.add(chamberGlass);
    glassGeo.dispose();

    const liquidH = L.chamberH * (0.44 + (1 - pressCompression) * 0.22);
    const liquidGeo = makeLatheProfile([
        [0, 0],
        [L.rChamberLiquid, 0],
        [L.rChamberLiquid, liquidH],
        [L.rChamberLiquid * 0.92, liquidH + 0.018 * S],
        [0, liquidH + 0.018 * S]
    ], 20);
    const bloodCore = markNamedPart(makeMesh('bpe_blood_liquid_core', liquidGeo, matBlood, false));
    bloodCore.position.set(0, L.chamberBotY + 0.02 * S, 0);
    animGroup.add(bloodCore);
    liquidGeo.dispose();

    const tieRodR = L.rChamberOuter + 0.024 * S;
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rx = Math.cos(ang) * tieRodR;
        const rz = Math.sin(ang) * tieRodR;
        makeStrutBetween(
            `bpe_tie_rod_${i + 1}`,
            [rx, L.chamberBotY, rz],
            [rx, L.chamberBotY + L.chamberH, rz],
            0.016 * S,
            matCopper,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // 4. Prismatic Press Platen (Zeroed Pivot + Offset Sink)
    const platenPivot = markNamedPart(mountPivotAtLocal('press_platen_pivot', animGroup, [0, L.chamberBotY + L.chamberH - 0.06 * S, 0], {
        role: 'press_platen', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-L.platenTravel, 0.06 * S] }, defaultOpenRatio: pressCompression
    }));
    const platenOffset = makeOffsetGroup(platenPivot, 'press_platen_offset', {
        rot: [0, 0, 0],
        pos: [0, -pressCompression * L.platenTravel, 0]
    });
    const platenGeo = makeLatheProfile([
        [0, -0.045 * S],
        [L.rChamberLiquid - 0.008 * S, -0.045 * S],
        [L.rChamberLiquid - 0.008 * S, 0.025 * S],
        [0.095 * S, 0.045 * S],
        [0.095 * S, 0.14 * S],
        [0, 0.14 * S]
    ], 20);
    platenOffset.add(markNamedPart(makeMesh('bpe_press_platen', platenGeo, matBrass)));
    platenGeo.dispose();

    const rodGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.56 * S], [0, 0.56 * S]
    ], 12);
    const pistonRod = makeMesh('bpe_press_rod', rodGeo, matFrame);
    pistonRod.position.set(0, 0.10 * S, 0);
    platenOffset.add(pistonRod);
    rodGeo.dispose();

    // 5. Top Rotary Handwheel (Centered strictly at [0,0,0], radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.wheelY, 0], {
        role: 'press_handwheel', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.028 * S, 10, 24);
    wheelRimGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('bpe_handwheel_rim', wheelRimGeo, matBrassRadialY)));
    wheelRimGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rWheel * 1.92, 0.032 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    const spokeA = makeMesh('bpe_handwheel_spoke_a', spokeGeo, matBrassRadialY);
    const spokeB = makeMesh('bpe_handwheel_spoke_b', spokeGeo, matBrassRadialY);
    spokeB.rotation.y = Math.PI * 0.5;
    rotorPivot.add(spokeA, spokeB);
    spokeGeo.dispose();

    const wheelHubGeo = makeLatheProfile([
        [0, -0.24 * S], [0.055 * S, -0.24 * S], [0.055 * S, -0.04 * S],
        [0.088 * S, -0.02 * S], [0.088 * S, 0.045 * S], [0.042 * S, 0.085 * S], [0, 0.085 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('bpe_handwheel_screw_hub', wheelHubGeo, matBrassRadialY)));
    wheelHubGeo.dispose();

    // 6. Side Rotary Extraction Pump Gear (Centered at [0,0,0], radial_z AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.gearX, L.gearY, L.gearZ], {
        role: 'pump_gear', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(teethCount, L.rGear, L.rGear * 0.78, 0.46),
        0.075 * S, 0.011 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('bpe_pump_gear', cogGeo, matGearRadialZ)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([
        [0, -0.11 * S], [0.068 * S, -0.11 * S], [0.068 * S, 0.062 * S], [0, 0.062 * S]
    ], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('bpe_pump_gear_hub', gearHubGeo, matFrame));
    gearHubGeo.dispose();

    // 7. Flanged Pipe Ports, Curved Siphon & Extraction Spigot
    const flangeGeo = makeLatheProfile([
        [0.06 * S, 0], [0.135 * S, 0], [0.135 * S, 0.038 * S],
        [0.095 * S, 0.038 * S], [0.095 * S, 0.16 * S], [0.06 * S, 0.16 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const port = markNamedPart(makeMesh(`bpe_pipe_port_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * (L.pillarX + 0.08 * S), L.portY, -0.02 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const siphonPipeGeo = makeTaperedTube([
        [-L.pillarX - 0.04 * S, L.portY, -0.02 * S],
        [-L.pillarX + 0.06 * S, L.portY + 0.24 * S, -0.02 * S],
        [-L.rChamberOuter - 0.04 * S, L.chamberBotY + L.chamberH - 0.06 * S, -0.02 * S],
        [-L.rChamberOuter + 0.03 * S, L.chamberBotY + L.chamberH - 0.06 * S, -0.02 * S]
    ], 0.032 * S, 16, 10);
    animGroup.add(makeMesh('bpe_intake_siphon', siphonPipeGeo, matCopper));
    siphonPipeGeo.dispose();

    const outletPipeGeo = makeTaperedTube([
        [L.rChamberOuter - 0.02 * S, L.chamberBotY + 0.08 * S, 0.04 * S],
        [L.pillarX + 0.06 * S, L.chamberBotY + 0.08 * S, 0.08 * S],
        [L.pillarX + 0.12 * S, L.portY, -0.02 * S]
    ], 0.030 * S, 14, 10);
    animGroup.add(makeMesh('bpe_outlet_pipe', outletPipeGeo, matCopper));
    outletPipeGeo.dispose();

    const spigotGeo = makeTaperedTube([
        [0, L.chamberBotY + 0.05 * S, L.rChamberOuter - 0.02 * S],
        [0, L.chamberBotY + 0.05 * S, L.rChamberOuter + 0.14 * S],
        [0, L.chamberBotY - 0.04 * S, L.rChamberOuter + 0.15 * S]
    ], [0.026 * S, 0.024 * S, 0.018 * S], 12, 10);
    animGroup.add(markNamedPart(makeMesh('bpe_front_spigot', spigotGeo, matBrass)));
    spigotGeo.dispose();

    // 8. Analog Circular Pressure Gauge & Status Beacon
    const gaugeGeo = makeLatheProfile([
        [0, -0.032 * S], [L.rGauge, -0.032 * S], [L.rGauge, 0.028 * S],
        [L.rGauge * 0.94, 0.034 * S], [0, 0.034 * S]
    ], 18);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('bpe_pressure_gauge', gaugeGeo, matBrass));
    gaugeHousing.position.set(-L.pillarX, L.chamberBotY + L.chamberH * 0.72, L.pillarD * 0.5 + 0.022 * S);
    animGroup.add(gaugeHousing);
    gaugeGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_bpe_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#F3EAD8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#363A44';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#C91D38';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.34, -Math.PI * 0.15, Math.PI * 0.35); ctx2d.stroke();
        ctx2d.strokeStyle = '#1E2128';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + w * 0.25, cy - h * 0.16); ctx2d.stroke();
        ctx2d.fillStyle = '#C91D38';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#25272E';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.75
    });
    const dialDiam = L.rGauge * 1.72;
    mountSurfaceDecal('bpe_gauge_dial_decal', gaugeHousing, matGaugeDial, [dialDiam, dialDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.042 * S], [0.048 * S, 0.062 * S], [0, 0.062 * S]
    ], 12);
    const beaconBase = makeMesh('bpe_beacon_base', beaconBaseGeo, matBrass);
    beaconBase.position.set(L.pillarX, L.crossheadY + L.crossheadH * 0.5 - 0.01 * S, 0);
    const beaconBulb = markNamedPart(makeMesh('bpe_status_beacon', new THREE.SphereGeometry(0.054 * S, 12, 10), matBeacon, false));
    beaconBulb.position.set(L.pillarX, L.crossheadY + L.crossheadH * 0.5 + 0.072 * S, 0);
    animGroup.add(beaconBase, beaconBulb);
    beaconBaseGeo.dispose();

    // 9. Back-3/4 Detail: Rear Condenser Manifold, Cooling Fins & Inspection Hatch
    const rearManifold = markNamedPart(makeMesh(
        'bpe_rear_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.54 * S, 0.24 * S, 0.028 * S, 2, 2.5)),
        matFrame
    ));
    rearManifold.position.set(0, L.baseH + L.plinthStepH + 0.34 * S, -0.32 * S);
    animGroup.add(rearManifold);

    const finGeo = makeRoundedBox(0.54 * S, 0.024 * S, 0.065 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`bpe_rear_fin_${f + 1}`, finGeo, matCopper);
        fin.position.set(0, L.baseH + L.plinthStepH + 0.17 * S + f * 0.11 * S, -0.45 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `bpe_rear_conduit_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.24 * S, L.baseH + L.plinthStepH + 0.58 * S, -0.30 * S],
            [sx * 0.24 * S, L.crossheadY - 0.06 * S, -0.10 * S],
            0.024 * S,
            matBrass,
            { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
        );
    }

    // 10. Structure Knob: Optional Front-Right Collection Vial Rack & Sample Vials
    if (hasCollectionVials) {
        const tray = markNamedPart(makeMesh(
            'bpe_vial_tray',
            makeRoundedBox(0.42 * S, 0.055 * S, 0.22 * S, 0.014 * S, 2, 2.5),
            matCopper
        ));
        tray.position.set(0.28 * S, L.baseH + L.plinthStepH + 0.02 * S, 0.32 * S);
        animGroup.add(tray);

        const vialGlassGeo = makeLatheProfile([
            [0.042 * S, 0], [0.052 * S, 0], [0.052 * S, 0.18 * S],
            [0.032 * S, 0.21 * S], [0.032 * S, 0.25 * S], [0.024 * S, 0.25 * S],
            [0.024 * S, 0.20 * S], [0.042 * S, 0.17 * S]
        ], 14);
        const vialLiquidGeo = makeLatheProfile([
            [0, 0], [0.040 * S, 0], [0.040 * S, 0.13 * S], [0, 0.13 * S]
        ], 12);
        const corkGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.034 * S, 0.042 * S], [0, 0.042 * S]
        ], 10);

        for (let v = 0; v < 2; v++) {
            const vx = (0.19 + v * 0.18) * S;
            const vy = L.baseH + L.plinthStepH + 0.04 * S;
            const vz = 0.32 * S;
            const vGlass = makeMesh(`bpe_sample_vial_${v + 1}`, vialGlassGeo, matGlass, false);
            vGlass.position.set(vx, vy, vz);
            const vFill = makeMesh(`bpe_sample_blood_${v + 1}`, vialLiquidGeo, matBlood, false);
            vFill.position.set(vx, vy + 0.01 * S, vz);
            const vCork = makeMesh(`bpe_sample_cap_${v + 1}`, corkGeo, matBrass);
            vCork.position.set(vx, vy + 0.23 * S, vz);
            animGroup.add(vGlass, vFill, vCork);
        }
        vialGlassGeo.dispose();
        vialLiquidGeo.dispose();
        corkGeo.dispose();
    }

    // 11. Standard Machinery Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.pillarX - 0.24 * S, L.portY, -0.02 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.pillarX + 0.24 * S, L.portY, -0.02 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, baseDeck, catchBasin], { name: 'col_bpe_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([crosshead, chamberGlass, rearManifold], { name: 'col_bpe_frame', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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