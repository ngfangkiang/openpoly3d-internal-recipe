// Asset: railway_turntable_platform | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'railway_turntable_platform',
    name: 'Railway Turntable Platform',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'rail_turntable'],
    sceneTags: ['railway', 'turntable', 'platform', 'depot', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'depot_iron', options: ['depot_iron', 'heritage_brass', 'hazard_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sleeperCount: { type: 'number', group: 'proportion', default: 10, min: 6, max: 14, step: 2 },
        hasControlBooth: { type: 'boolean', group: 'structure', default: true },
        hasOverheadGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Depot Iron Turntable',
            values: { colorway: 'depot_iron', accentColor: '', sleeperCount: 10, hasControlBooth: true, hasOverheadGantry: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Deck',
            values: { colorway: 'hazard_yellow', accentColor: '', sleeperCount: 6, hasControlBooth: false, hasOverheadGantry: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Heritage Yard',
            values: { colorway: 'heritage_brass', accentColor: '', sleeperCount: 14, hasControlBooth: true, hasOverheadGantry: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Shift Depot',
            values: { colorway: 'depot_iron', accentColor: '#FF9E2C', sleeperCount: 10, hasControlBooth: true, hasOverheadGantry: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gantry Arch Only',
            values: { colorway: 'heritage_brass', accentColor: '#00E5FF', sleeperCount: 12, hasControlBooth: false, hasOverheadGantry: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['depot_water_crane_column', 'rail_yard_signal_gantry', 'industrial_coal_coaling_tower', 'hydraulic_rail_buffer_stop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['depot_iron', 'heritage_brass', 'hazard_yellow'], 'depot_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sleeperCount = clampInt(options.sleeperCount, 6, 14, 10);
    const hasControlBooth = options.hasControlBooth !== undefined ? Boolean(options.hasControlBooth) : true;
    const hasOverheadGantry = options.hasOverheadGantry !== undefined ? Boolean(options.hasOverheadGantry) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, sleeperCount, hasControlBooth, hasOverheadGantry, nightMode, scale: S });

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
        depot_iron: { girder: '#3A4654', trim: '#D4A24C', steel: '#B8C4D0', concrete: '#7A828E', ballast: '#4A505A', wood: '#7D5330', glow: '#FF9E2C' },
        heritage_brass: { girder: '#2F5246', trim: '#D9A74A', steel: '#C6D0DA', concrete: '#85898E', ballast: '#4C5054', wood: '#6E4726', glow: '#00E5FF' },
        hazard_yellow: { girder: '#C98E2B', trim: '#383F48', steel: '#BDC8D4', concrete: '#757D88', ballast: '#434850', wood: '#875C36', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.depot_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        sleeperCount,
        rPitOuter: 1.62 * S,
        rPitInner: 1.36 * S,
        pitFloorH: 0.14 * S,
        pitRimH: 0.42 * S,
        rRingRail: 1.16 * S,
        rCenterPier: 0.30 * S,
        pivotY: 0.24 * S,
        bridgeLen: 2.62 * S,
        bridgeW: 0.94 * S,
        girderX: 0.42 * S,
        girderThick: 0.062 * S,
        railGauge: 0.48 * S,
        rGear: 0.34 * S,
        rRoller: 0.068 * S,
        rDial: 0.095 * S,
        deckLocalY: 0.12 * S
    });

    const matConcrete = makeMat('mat_tt_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBallast = makeMat('mat_tt_ballast', 'stone_mineral', {
        color: pal.ballast, roughness: 0.90, metalness: 0.03, microKind: 'stone'
    });
    const matIronStatic = makeMat('mat_tt_iron_static', 'metal_hardware', {
        color: '#3A414A', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.85
    });
    const matGirder = makeMat('mat_tt_girder', 'primary_surface', {
        color: pal.girder, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.80, microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matSteelRotor = makeMat('mat_tt_steel_rotor', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matTrimRotor = makeMat('mat_tt_trim_rotor', 'secondary_trim', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matTimber = makeMat('mat_tt_timber', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_tt_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_tt_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.depot_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tt_girder) matByName.mat_tt_girder.color.set(p.girder);
        if (matByName.mat_tt_trim_rotor) matByName.mat_tt_trim_rotor.color.set(p.trim);
        if (matByName.mat_tt_steel_rotor) matByName.mat_tt_steel_rotor.color.set(p.steel);
        if (matByName.mat_tt_concrete) matByName.mat_tt_concrete.color.set(p.concrete);
        if (matByName.mat_tt_timber) matByName.mat_tt_timber.color.set(p.wood);
        if (matByName.mat_tt_beacon) {
            matByName.mat_tt_beacon.color.set(g);
            setDayEmissive(matByName.mat_tt_beacon, g, 0.28);
            setNightEmissive(matByName.mat_tt_beacon, g, 1.55);
        }
    });

    // ---- 1. Static Circular Concrete Pit & Ring Rail (animGroup) ----
    const pitProfile = [
        [0, 0],
        [L.rPitOuter, 0],
        [L.rPitOuter, L.pitRimH - 0.025 * S],
        [L.rPitOuter - 0.025 * S, L.pitRimH],
        [L.rPitInner + 0.025 * S, L.pitRimH],
        [L.rPitInner, L.pitRimH - 0.025 * S],
        [L.rPitInner, L.pitFloorH],
        [L.rCenterPier + 0.14 * S, L.pitFloorH],
        [L.rCenterPier + 0.14 * S, L.pitFloorH + 0.03 * S],
        [L.rCenterPier, L.pitFloorH + 0.03 * S],
        [L.rCenterPier, L.pivotY],
        [0, L.pivotY]
    ];
    const pitGeo = makeLatheProfile(pitProfile, lodSeg(32, 20));
    const pitBase = markNamedPart(makeMesh('tt_concrete_pit', pitGeo, matConcrete));
    animGroup.add(pitBase);
    pitGeo.dispose();

    const ringRailGeo = new THREE.TorusGeometry(L.rRingRail, 0.024 * S, 8, lodSeg(32, 20));
    ringRailGeo.rotateX(Math.PI * 0.5);
    const ringRail = markNamedPart(makeMesh('tt_pit_ring_rail', ringRailGeo, matIronStatic));
    ringRail.position.set(0, L.pitFloorH + 0.016 * S, 0);
    animGroup.add(ringRail);
    ringRailGeo.dispose();

    const chairGeo = makeRoundedBox(0.065 * S, 0.022 * S, 0.085 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const chair = makeMesh(`tt_ring_chair_${i + 1}`, chairGeo, matIronStatic);
        chair.position.set(Math.sin(ang) * L.rRingRail, L.pitFloorH + 0.006 * S, Math.cos(ang) * L.rRingRail);
        chair.rotation.y = ang;
        animGroup.add(chair);
    }
    chairGeo.dispose();

    const drainGeo = makeRecessedPanel(0.24 * S, 0.028 * S, 0.24 * S, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' });
    const drainGrate = makeMesh('tt_pit_drain_grate', drainGeo, matBallast);
    drainGrate.position.set(0.46 * S, L.pitFloorH + 0.008 * S, 0.58 * S);
    animGroup.add(drainGrate);
    drainGeo.dispose();

    // Static Approach Track Stubs (+Z and -Z outer coping rim, outside 360-deg bridge sweep)
    const stubRailGeo = makeRoundedBox(0.044 * S, 0.048 * S, 0.23 * S, 0.008 * S, 1, 2.4);
    const stubTieGeo = makeRoundedBox(0.68 * S, 0.024 * S, 0.09 * S, 0.006 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const zMid = sz * (L.rPitInner + 0.135 * S);
        const tie = makeMesh(`tt_approach_tie_${sz > 0 ? 'f' : 'b'}`, stubTieGeo, matBallast);
        tie.position.set(0, L.pitRimH + 0.004 * S, zMid);
        animGroup.add(tie);
        for (const sx of [-1, 1]) {
            const sRail = makeMesh(`tt_approach_rail_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, stubRailGeo, matIronStatic);
            sRail.position.set(sx * L.railGauge * 0.5, L.pitRimH + 0.028 * S, zMid);
            animGroup.add(sRail);
        }
    }
    stubRailGeo.dispose();
    stubTieGeo.dispose();

    // Static Coping Anchor Bolts (radial around outer rim)
    const rimBoltGeo = makeRoundedBox(0.052 * S, 0.024 * S, 0.052 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI * 0.125;
        const rB = L.rPitOuter - 0.12 * S;
        const bolt = makeMesh(`tt_coping_bolt_${i + 1}`, rimBoltGeo, matIronStatic);
        bolt.position.set(Math.sin(ang) * rB, L.pitRimH + 0.008 * S, Math.cos(ang) * rB);
        bolt.rotation.y = ang;
        animGroup.add(bolt);
    }
    rimBoltGeo.dispose();

    // Asymmetric Static Trackside Junction Box (strictly outside rPitInner sweep cylinder)
    const jBox = markNamedPart(makeMesh('tt_static_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.18 * S, 0.018 * S, 2, 2.5)), matIronStatic));
    jBox.position.set(-1.49 * S, L.pitRimH + 0.15 * S, -0.36 * S);
    jBox.rotation.y = 0.24;
    animGroup.add(jBox);
    const jCap = makeMesh('tt_junction_cap', makeRoundedBox(0.27 * S, 0.036 * S, 0.21 * S, 0.010 * S, 1, 2.5), matConcrete);
    jCap.position.set(-1.49 * S, L.pitRimH + 0.33 * S, -0.36 * S);
    jCap.rotation.y = 0.24;
    animGroup.add(jCap);
    const jBeacon = makeMesh('tt_junction_status_lamp', new THREE.SphereGeometry(0.032 * S, 8, 6), matBeacon, false);
    jBeacon.position.set(-1.49 * S, L.pitRimH + 0.365 * S, -0.36 * S);
    animGroup.add(jBeacon);

    // ---- 2. Rotating Turntable Bridge Assembly (rotor_pivot) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.pivotY, 0], {
        role: 'turntable_deck',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 3.5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Central Slew Bull Gear & Bearing Drum
    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(16, L.rGear, L.rGear * 0.84, 0.45), 0.056 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('tt_slew_bull_gear', slewGearGeo, matSteelRotor));
    slewGear.position.set(0, 0.022 * S, 0);
    rotorPivot.add(slewGear);
    slewGearGeo.dispose();

    const bearingHubGeo = makeLatheProfile([[0, -0.01 * S], [0.22 * S, -0.01 * S], [0.22 * S, 0.09 * S], [0.16 * S, 0.11 * S], [0, 0.11 * S]], 16);
    rotorPivot.add(makeMesh('tt_slew_bearing_hub', bearingHubGeo, matGirder));
    bearingHubGeo.dispose();

    // Twin Tapered Fishbelly Steel Plate Girders (axis: 'x' maps 2D (u, v) to 3D (-w, v, u))
    const halfL = L.bridgeLen * 0.5;
    const girderPts = [
        [-halfL, 0.02 * S],
        [-halfL * 0.56, -0.045 * S],
        [halfL * 0.56, -0.045 * S],
        [halfL, 0.02 * S],
        [halfL, 0.22 * S],
        [halfL * 0.62, 0.27 * S],
        [-halfL * 0.62, 0.27 * S],
        [-halfL, 0.22 * S]
    ];
    const girderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(girderPts, L.girderThick, 0.012 * S, { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 1 }));
    const girderL = markNamedPart(makeMesh('tt_main_girder_l', girderGeo, matGirder));
    girderL.position.set(L.girderX, 0, 0);
    const girderR = markNamedPart(makeMesh('tt_main_girder_r', girderGeo, matGirder));
    girderR.position.set(-L.girderX, 0, 0);
    rotorPivot.add(girderL, girderR);
    girderGeo.dispose();

    // Girder Web Stiffener Ribs
    const ribGeo = makeRoundedBox(0.082 * S, 0.21 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (let r = -2; r <= 2; r++) {
            const zRib = r * (L.bridgeLen * 0.19);
            const rib = makeMesh(`tt_girder_rib_${sx > 0 ? 'l' : 'r'}_${r + 3}`, ribGeo, matTrimRotor);
            rib.position.set(sx * L.girderX, 0.12 * S, zRib);
            rotorPivot.add(rib);
        }
    }
    ribGeo.dispose();

    // Capacity & Hazard Stencil Decal on -X Girder Outer Face
    const matGirderDecal = makeCanvasDecal('mat_tt_girder_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E0A82E';
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 22, 0);
            ctx2d.lineTo(x + 22 - h * 0.35, h * 0.26); ctx2d.lineTo(x - h * 0.35, h * 0.26);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF3F8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TURNTABLE 01 · 180T', w * 0.5, h * 0.66, w * 0.90);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.12 });
    mountSurfaceDecal('tt_girder_stencil_r', girderR, matGirderDecal, [0.88 * S, 0.14 * S], {
        face: '-x', offsetUV: [0, 0.02 * S], surfaceOffset: 0.005 * S, parent: rotorPivot
    });

    // Central Stringer Deck, Timber Sleepers & Twin Steel I-Rails
    const stringerDeck = markNamedPart(makeMesh('tt_stringer_deck', makeRoundedBox(L.bridgeW * 0.78, 0.068 * S, L.bridgeLen * 0.96, 0.014 * S, 1, 2.5), matGirder));
    stringerDeck.position.set(0, L.deckLocalY - 0.036 * S, 0);
    rotorPivot.add(stringerDeck);

    const sleeperGeo = makeRoundedBox(0.70 * S, 0.042 * S, 0.095 * S, 0.010 * S, 1, 2.5);
    const sleeperSpan = L.bridgeLen * 0.88;
    for (let i = 0; i < L.sleeperCount; i++) {
        const t = L.sleeperCount > 1 ? i / (L.sleeperCount - 1) : 0.5;
        const zPos = -sleeperSpan * 0.5 + t * sleeperSpan;
        const sleeper = makeMesh(`tt_deck_sleeper_${i + 1}`, sleeperGeo, matTimber);
        sleeper.position.set(0, L.deckLocalY + 0.014 * S, zPos);
        rotorPivot.add(sleeper);
    }
    sleeperGeo.dispose();

    const railProfile = [
        [-0.030 * S, 0],
        [0.030 * S, 0],
        [0.030 * S, 0.012 * S],
        [0.012 * S, 0.016 * S],
        [0.012 * S, 0.036 * S],
        [0.022 * S, 0.040 * S],
        [0.022 * S, 0.056 * S],
        [-0.022 * S, 0.056 * S],
        [-0.022 * S, 0.040 * S],
        [-0.012 * S, 0.036 * S],
        [-0.012 * S, 0.016 * S],
        [-0.030 * S, 0.012 * S]
    ];
    const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(railProfile, L.bridgeLen * 0.985, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`tt_bridge_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matSteelRotor));
        rail.position.set(sx * L.railGauge * 0.5, L.deckLocalY + 0.032 * S, 0);
        rotorPivot.add(rail);
    }
    railGeo.dispose();

    // Side Catwalks & Safety Handrails
    const catwalkGeo = makeRoundedBox(0.14 * S, 0.026 * S, L.bridgeLen * 0.86, 0.008 * S, 1, 2.5);
    const handrailGeo = makeRoundedBox(0.026 * S, 0.026 * S, L.bridgeLen * 0.82, 0.008 * S, 1, 2.5);
    const postGeo = makeRoundedBox(0.026 * S, 0.24 * S, 0.026 * S, 0.006 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const xWalk = sx * (L.girderX + 0.085 * S);
        const catwalk = makeMesh(`tt_catwalk_${sx > 0 ? 'l' : 'r'}`, catwalkGeo, matTimber);
        catwalk.position.set(xWalk, L.deckLocalY + 0.04 * S, 0);
        rotorPivot.add(catwalk);

        const xRail = sx * (L.girderX + 0.135 * S);
        const topBar = makeMesh(`tt_handrail_${sx > 0 ? 'l' : 'r'}`, handrailGeo, matTrimRotor);
        topBar.position.set(xRail, L.deckLocalY + 0.26 * S, 0);
        rotorPivot.add(topBar);

        for (let p = 0; p < 4; p++) {
            const zP = -L.bridgeLen * 0.39 + (p / 3) * (L.bridgeLen * 0.78);
            const post = makeMesh(`tt_handrail_post_${sx > 0 ? 'l' : 'r'}_${p + 1}`, postGeo, matSteelRotor);
            post.position.set(xRail, L.deckLocalY + 0.145 * S, zP);
            rotorPivot.add(post);
        }
    }
    catwalkGeo.dispose();
    handrailGeo.dispose();
    postGeo.dispose();

    // End Bogie Rollers Riding Pit Ring Rail + End Lock Levers
    const rollerGeo = makeLatheProfile([
        [0, -0.026 * S], [L.rRoller, -0.026 * S], [L.rRoller, 0.026 * S], [0, 0.026 * S]
    ], 14);
    rollerGeo.rotateZ(Math.PI * 0.5);
    const bracketGeo = makeRoundedBox(0.11 * S, 0.11 * S, 0.18 * S, 0.012 * S, 1, 2.5);
    const lockLeverGeo = makeRoundedBox(0.032 * S, 0.18 * S, 0.032 * S, 0.008 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const roller = makeMesh(`tt_end_roller_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, rollerGeo, matSteelRotor);
            roller.position.set(sx * L.girderX, -0.032 * S, sz * L.rRingRail);
            rotorPivot.add(roller);

            const bracket = makeMesh(`tt_roller_bracket_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matGirder);
            bracket.position.set(sx * L.girderX, 0.018 * S, sz * L.rRingRail);
            rotorPivot.add(bracket);
        }
        const lever = makeMesh(`tt_lock_lever_${sz > 0 ? 'f' : 'b'}`, lockLeverGeo, matTrimRotor);
        lever.position.set(-L.girderX - 0.06 * S, L.deckLocalY + 0.12 * S, sz * (halfL - 0.08 * S));
        lever.rotation.x = sz * 0.22;
        rotorPivot.add(lever);
    }
    rollerGeo.dispose();
    bracketGeo.dispose();
    lockLeverGeo.dispose();

    // ---- 3. Optional Structure Knob 1: Operator Control Booth + Counterweight Drive Motor ----
    let boothMesh = null;
    if (hasControlBooth) {
        const xBooth = L.girderX + 0.30 * S;
        const zBooth = 0.08 * S;
        const boothDeck = makeMesh('tt_booth_cantilever', makeRoundedBox(0.46 * S, 0.052 * S, 0.58 * S, 0.012 * S, 1, 2.5), matGirder);
        boothDeck.position.set(xBooth, L.deckLocalY + 0.03 * S, zBooth);
        rotorPivot.add(boothDeck);

        makeStrutBetween('tt_booth_strut_f', [L.girderX + 0.01 * S, 0.01 * S, zBooth + 0.18 * S], [xBooth + 0.14 * S, L.deckLocalY + 0.03 * S, zBooth + 0.18 * S], 0.024 * S, matTrimRotor, { embed: 0.02 * S, parent: rotorPivot });
        makeStrutBetween('tt_booth_strut_b', [L.girderX + 0.01 * S, 0.01 * S, zBooth - 0.18 * S], [xBooth + 0.14 * S, L.deckLocalY + 0.03 * S, zBooth - 0.18 * S], 0.024 * S, matTrimRotor, { embed: 0.02 * S, parent: rotorPivot });

        boothMesh = markNamedPart(makeMesh('tt_control_booth', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.56 * S, 0.48 * S, 0.028 * S, 2, 2.45)), matGirder));
        boothMesh.position.set(xBooth + 0.02 * S, L.deckLocalY + 0.33 * S, zBooth);
        rotorPivot.add(boothMesh);

        const boothRoof = makeMesh('tt_booth_roof', makeRoundedBox(0.45 * S, 0.048 * S, 0.55 * S, 0.016 * S, 2, 2.5), matTrimRotor);
        boothRoof.position.set(xBooth + 0.02 * S, L.deckLocalY + 0.625 * S, zBooth);
        boothRoof.rotation.z = -0.06;
        rotorPivot.add(boothRoof);

        const frontWinFrame = makeMesh('tt_booth_win_front', makeRecessedPanel(0.26 * S, 0.20 * S, 0.045 * S, 0.026 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' }), matTrimRotor);
        frontWinFrame.position.set(xBooth + 0.02 * S, L.deckLocalY + 0.43 * S, zBooth + 0.232 * S);
        rotorPivot.add(frontWinFrame);
        const frontGlass = makeMesh('tt_booth_glass_front', makeRoundedBox(0.20 * S, 0.14 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlass, false);
        frontGlass.position.set(xBooth + 0.02 * S, L.deckLocalY + 0.43 * S, zBooth + 0.236 * S);
        rotorPivot.add(frontGlass);

        const sideWinFrame = makeMesh('tt_booth_win_side', makeRecessedPanel(0.045 * S, 0.20 * S, 0.28 * S, 0.026 * S, 0.024 * S, 0.008 * S, { upAxis: '+x' }), matTrimRotor);
        sideWinFrame.position.set(xBooth + 0.202 * S, L.deckLocalY + 0.43 * S, zBooth);
        rotorPivot.add(sideWinFrame);
        const sideGlass = makeMesh('tt_booth_glass_side', makeRoundedBox(0.012 * S, 0.14 * S, 0.22 * S, 0.004 * S, 1, 2.5), matGlass, false);
        sideGlass.position.set(xBooth + 0.206 * S, L.deckLocalY + 0.43 * S, zBooth);
        rotorPivot.add(sideGlass);

        // Circular Heading / Alignment Dial on Booth Outer Wall
        const dialDrumGeo = makeLatheProfile([[0, 0], [L.rDial, 0], [L.rDial, 0.036 * S], [L.rDial * 0.88, 0.042 * S], [0, 0.042 * S]], 16);
        dialDrumGeo.rotateZ(-Math.PI * 0.5);
        const dialDrum = makeMesh('tt_heading_dial_drum', dialDrumGeo, matSteelRotor);
        dialDrum.position.set(xBooth + 0.205 * S, L.deckLocalY + 0.22 * S, zBooth + 0.10 * S);
        rotorPivot.add(dialDrum);
        dialDrumGeo.dispose();

        const matDialDecal = makeCanvasDecal('mat_tt_heading_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181E26';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.28); ctx2d.stroke();
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('DEG', w * 0.5, h * 0.78, w * 0.48);
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
        const dialFaceDiam = L.rDial * 2 * 0.84;
        mountSurfaceDecal('tt_heading_dial_face', dialDrum, matDialDecal, [dialFaceDiam, dialFaceDiam], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: rotorPivot
        });

        // Booth Roof Warning Beacon
        const beaconBase = makeMesh('tt_booth_beacon_base', makeLatheProfile([[0.058 * S, 0], [0.058 * S, 0.032 * S], [0.044 * S, 0.048 * S], [0, 0.048 * S]], 12), matSteelRotor);
        beaconBase.position.set(xBooth + 0.02 * S, L.deckLocalY + 0.645 * S, zBooth);
        const boothBeacon = makeMesh('tt_booth_warning_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matBeacon, false);
        boothBeacon.position.set(xBooth + 0.02 * S, L.deckLocalY + 0.705 * S, zBooth);
        rotorPivot.add(beaconBase, boothBeacon);

        // Counterweight Drive Motor Gearbox on Opposite (-X) Flank (keeps rotor_pivot centroid balanced)
        const xMotor = -L.girderX - 0.24 * S;
        const motorMount = makeMesh('tt_motor_mount', makeRoundedBox(0.32 * S, 0.048 * S, 0.42 * S, 0.010 * S, 1, 2.5), matGirder);
        motorMount.position.set(xMotor, L.deckLocalY + 0.03 * S, -0.06 * S);
        const motorDrumGeo = makeLatheProfile([[0, -0.15 * S], [0.115 * S, -0.15 * S], [0.115 * S, 0.15 * S], [0, 0.15 * S]], 14);
        motorDrumGeo.rotateX(Math.PI * 0.5);
        const motorDrum = markNamedPart(makeMesh('tt_drive_motor_drum', motorDrumGeo, matSteelRotor));
        motorDrum.position.set(xMotor, L.deckLocalY + 0.16 * S, -0.06 * S);
        rotorPivot.add(motorMount, motorDrum);
        motorDrumGeo.dispose();

        const wheelPivot = markNamedPart(mountPivotAtLocal('gear_pivot', rotorPivot, [xMotor - 0.14 * S, L.deckLocalY + 0.16 * S, -0.06 * S], {
            role: 'manual_handwheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const hwRimGeo = new THREE.TorusGeometry(0.11 * S, 0.016 * S, 8, 16);
        hwRimGeo.rotateY(Math.PI * 0.5);
        wheelPivot.add(makeMesh('tt_handwheel_rim', hwRimGeo, matTrimRotor));
        hwRimGeo.dispose();
        const hwSpokeGeo = makeRoundedBox(0.018 * S, 0.21 * S, 0.018 * S, 0.005 * S, 1, 2.5);
        const spA = makeMesh('tt_handwheel_spoke_a', hwSpokeGeo, matSteelRotor);
        const spB = makeMesh('tt_handwheel_spoke_b', hwSpokeGeo, matSteelRotor);
        spB.rotation.x = Math.PI * 0.5;
        wheelPivot.add(spA, spB);
        hwSpokeGeo.dispose();
    }

    // ---- 4. Optional Structure Knob 2: Overhead Power-Collector Arch Gantry ----
    let gantryCross = null;
    if (hasOverheadGantry) {
        const legTopY = L.deckLocalY + 0.88 * S;
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `tt_gantry_leg_f_${sx > 0 ? 'l' : 'r'}`,
                [sx * L.girderX, L.deckLocalY + 0.12 * S, 0.12 * S],
                [sx * (L.girderX - 0.08 * S), legTopY, 0.04 * S],
                0.030 * S, matGirder, { embed: 0.025 * S, parent: rotorPivot }
            );
            makeStrutBetween(
                `tt_gantry_leg_b_${sx > 0 ? 'l' : 'r'}`,
                [sx * L.girderX, L.deckLocalY + 0.12 * S, -0.12 * S],
                [sx * (L.girderX - 0.08 * S), legTopY, -0.04 * S],
                0.030 * S, matGirder, { embed: 0.025 * S, parent: rotorPivot }
            );
        }

        gantryCross = markNamedPart(makeMesh('tt_gantry_crossbeam', bakeConvexEdgeHighlight(makeRoundedBox(L.girderX * 2.02, 0.085 * S, 0.14 * S, 0.016 * S, 2, 2.5)), matGirder));
        gantryCross.position.set(0, legTopY + 0.02 * S, 0);
        rotorPivot.add(gantryCross);

        const collectorGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.11 * S, 0.05 * S], [0.085 * S, 0.06 * S],
            [0.085 * S, 0.14 * S], [0.105 * S, 0.15 * S], [0.06 * S, 0.21 * S], [0, 0.21 * S]
        ], 14);
        const collector = markNamedPart(makeMesh('tt_power_collector', collectorGeo, matTrimRotor));
        collector.position.set(0, legTopY + 0.055 * S, 0);
        rotorPivot.add(collector);
        collectorGeo.dispose();

        const lampBodyGeo = makeRoundedBox(0.08 * S, 0.055 * S, 0.08 * S, 0.012 * S, 1, 2.5);
        const lampLensGeo = makeRoundedBox(0.062 * S, 0.018 * S, 0.062 * S, 0.005 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const lBody = makeMesh(`tt_gantry_lamp_${sx > 0 ? 'l' : 'r'}`, lampBodyGeo, matSteelRotor);
            lBody.position.set(sx * 0.24 * S, legTopY - 0.035 * S, 0);
            const lLens = makeMesh(`tt_gantry_lens_${sx > 0 ? 'l' : 'r'}`, lampLensGeo, matBeacon, false);
            lLens.position.set(sx * 0.24 * S, legTopY - 0.064 * S, 0);
            rotorPivot.add(lBody, lLens);
        }
        lampBodyGeo.dispose();
        lampLensGeo.dispose();
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [0, L.pitRimH, -L.rPitOuter], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.pitRimH, L.rPitOuter], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('deck_mount', rotorPivot, [0, L.deckLocalY + 0.08 * S, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(pitBase, { name: 'col_turntable_pit', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([girderL, girderR, stringerDeck], { name: 'col_turntable_bridge', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });
    if (boothMesh) {
        addAutoCollider(boothMesh, { name: 'col_control_booth', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });
    }
    if (gantryCross) {
        addAutoCollider(gantryCross, { name: 'col_overhead_gantry', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });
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