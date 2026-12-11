// Asset: plasma_injector_manifold | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'plasma_injector_manifold',
    name: 'Plasma Injector Manifold',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.95,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['plasma', 'injector', 'manifold', 'reactor', 'scifi', 'machinery', 'space_station'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'orbital_slate',
            options: ['orbital_slate', 'reactor_cobalt', 'hazard_titanium']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        injectorCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasContainmentCage: { type: 'boolean', group: 'structure', default: true },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Quad Manifold',
            values: {
                colorway: 'orbital_slate',
                accentColor: '',
                injectorCount: 4,
                hasContainmentCage: true,
                hasValveWheel: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Tri-Injector',
            values: {
                colorway: 'hazard_titanium',
                accentColor: '',
                injectorCount: 3,
                hasContainmentCage: false,
                hasValveWheel: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Heavy Hex-Core Reactor',
            values: {
                colorway: 'reactor_cobalt',
                accentColor: '',
                injectorCount: 6,
                hasContainmentCage: true,
                hasValveWheel: true,
                nightMode: false,
                scale: 1.2
            }
        },
        night_or_state: {
            label: 'Night Active Plasma',
            values: {
                colorway: 'orbital_slate',
                accentColor: '#00E5FF',
                injectorCount: 4,
                hasContainmentCage: true,
                hasValveWheel: false,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Open Penta-Nozzle Array',
            values: {
                colorway: 'hazard_titanium',
                accentColor: '#FF9E2C',
                injectorCount: 5,
                hasContainmentCage: false,
                hasValveWheel: true,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'cryo_coolant_pump',
        'fusion_capacitor_bank',
        'orbital_pipe_junction',
        'magnetic_containment_ring'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_slate', 'reactor_cobalt', 'hazard_titanium'], 'orbital_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const injectorCount = clampInt(options.injectorCount, 3, 6, 4);
    const hasContainmentCage = options.hasContainmentCage !== undefined ? Boolean(options.hasContainmentCage) : true;
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        injectorCount,
        hasContainmentCage,
        hasValveWheel,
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
        orbital_slate: {
            housing: '#46505E',
            frame: '#2C323B',
            machined: '#B8C4D0',
            brass: '#D4A24C',
            base: '#22262E',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        },
        reactor_cobalt: {
            housing: '#2F5480',
            frame: '#262E3A',
            machined: '#C4D0DC',
            brass: '#D8A852',
            base: '#1F242C',
            glass: '#9BE0FF',
            glow: '#4DF2FF'
        },
        hazard_titanium: {
            housing: '#68707A',
            frame: '#333942',
            machined: '#D0D7DE',
            brass: '#E09A34',
            base: '#24272D',
            glass: '#A8D8EA',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        injectorCount,
        baseW: 1.38 * S,
        baseH: 0.14 * S,
        baseD: 1.34 * S,
        deckW: 1.22 * S,
        deckH: 0.06 * S,
        deckD: 1.18 * S,
        deckTopY: 0.20 * S,
        rPlenum: 0.44 * S,
        lowerBotY: 0.18 * S,
        lowerTopY: 0.46 * S,
        portY: 0.32 * S,
        portOutX: 0.76 * S,
        chamberBotY: 0.44 * S,
        chamberTopY: 1.10 * S,
        chamberMidY: 0.77 * S,
        rGlass: 0.24 * S,
        rCore: 0.085 * S,
        rRotor: 0.195 * S,
        rUpper: 0.40 * S,
        upperBotY: 1.06 * S,
        upperTopY: 1.30 * S,
        rBranchArch: 0.47 * S,
        rCage: 0.33 * S,
        rTank: 0.125 * S,
        tankX: -0.46 * S,
        tankZ: -0.38 * S,
        consoleZ: 0.56 * S,
        rGauge: 0.085 * S,
        valveX: 0.39 * S,
        valveY: 0.34 * S,
        valveZ: 0.50 * S,
        rValve: 0.125 * S
    });

    const matBase = makeMat('mat_pim_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber',
        weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_pim_housing', 'primary_surface', {
        color: pal.housing,
        roughness: 0.44,
        metalness: 0.38,
        hdrMetalness: 0.72,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_pim_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.52,
        metalness: 0.44,
        hdrMetalness: 0.78,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matMachined = makeMat('mat_pim_machined', 'metal_hardware', {
        color: pal.machined,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_pim_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matRotor = makeMat('mat_pim_rotor', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matValve = makeMat('mat_pim_valve', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_pim_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.32,
        depthWrite: false,
        side: THREE.FrontSide,
        transparentLayer: 'outer',
        renderOrder: 6
    });
    const matPlasma = makeMat('mat_pim_plasma', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pim_base) matByName.mat_pim_base.color.set(p.base);
        if (matByName.mat_pim_housing) matByName.mat_pim_housing.color.set(p.housing);
        if (matByName.mat_pim_frame) matByName.mat_pim_frame.color.set(p.frame);
        if (matByName.mat_pim_machined) matByName.mat_pim_machined.color.set(p.machined);
        if (matByName.mat_pim_brass) matByName.mat_pim_brass.color.set(p.brass);
        if (matByName.mat_pim_rotor) matByName.mat_pim_rotor.color.set(p.brass);
        if (matByName.mat_pim_valve) matByName.mat_pim_valve.color.set(p.brass);
        if (matByName.mat_pim_glass) matByName.mat_pim_glass.color.set(p.glass);
        if (matByName.mat_pim_plasma) {
            matByName.mat_pim_plasma.color.set(g);
            setDayEmissive(matByName.mat_pim_plasma, g, 0.38);
            setNightEmissive(matByName.mat_pim_plasma, g, 1.65);
        }
    });

    // 1. Stepped Industrial Plinth & Anchor Pads
    const baseSlab = markNamedPart(makeMesh(
        'pim_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, 2.5)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const upperDeck = markNamedPart(makeMesh(
        'pim_upper_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.018 * S, 2, 2.5)),
        matFrame
    ));
    upperDeck.position.set(0, L.baseH + L.deckH * 0.5 - 0.008 * S, 0);
    animGroup.add(upperDeck);

    const padGeo = makeRoundedBox(0.18 * S, 0.055 * S, 0.18 * S, 0.014 * S, 1, 2.4);
    const boltGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.026 * S, 0.024 * S], [0.018 * S, 0.030 * S], [0, 0.030 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`pim_anchor_pad_${tag}`, padGeo, matHousing);
            pad.position.set(sx * (L.baseW * 0.43), L.baseH + 0.012 * S, sz * (L.baseD * 0.42));
            animGroup.add(pad);

            const bolt = makeMesh(`pim_anchor_bolt_${tag}`, boltGeo, matMachined);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.036 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    // 2. Lower Distribution Plenum & Upper Collector Crown
    const segRad = lodSeg(22, 14);
    const lowerPlenumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.lowerBotY],
        [L.rPlenum * 1.06, L.lowerBotY],
        [L.rPlenum * 1.06, L.lowerBotY + 0.045 * S],
        [L.rPlenum, L.lowerBotY + 0.065 * S],
        [L.rPlenum, L.lowerTopY - 0.045 * S],
        [L.rPlenum * 1.04, L.lowerTopY - 0.035 * S],
        [L.rPlenum * 1.04, L.lowerTopY],
        [L.rGlass * 1.16, L.lowerTopY + 0.025 * S],
        [0, L.lowerTopY + 0.025 * S]
    ], segRad));
    const lowerPlenum = markNamedPart(makeMesh('pim_lower_plenum', lowerPlenumGeo, matHousing));
    animGroup.add(lowerPlenum);

    const upperCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.upperBotY - 0.02 * S],
        [L.rGlass * 1.16, L.upperBotY - 0.02 * S],
        [L.rUpper * 1.04, L.upperBotY + 0.01 * S],
        [L.rUpper * 1.04, L.upperBotY + 0.05 * S],
        [L.rUpper, L.upperBotY + 0.065 * S],
        [L.rUpper * 0.96, L.upperTopY - 0.04 * S],
        [L.rUpper * 0.72, L.upperTopY],
        [L.rUpper * 0.42, L.upperTopY + 0.065 * S],
        [0, L.upperTopY + 0.075 * S]
    ], segRad));
    const upperCrown = markNamedPart(makeMesh('pim_upper_crown', upperCrownGeo, matHousing));
    animGroup.add(upperCrown);

    // Top collector flange & status beacon
    const capCollarGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.035 * S], [0.12 * S, 0.055 * S], [0, 0.055 * S]
    ], lodSeg(14, 10));
    const capCollar = makeMesh('pim_top_collar', capCollarGeo, matMachined);
    capCollar.position.set(0, L.upperTopY + 0.055 * S, 0);
    animGroup.add(capCollar);

    const beaconBase = makeMesh(
        'pim_beacon_base',
        makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.03 * S], [0.038 * S, 0.045 * S], [0, 0.045 * S]], 10),
        matFrame
    );
    beaconBase.position.set(0.24 * S, L.upperTopY - 0.005 * S, -0.14 * S);
    const beaconLens = makeMesh('pim_status_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matPlasma, false);
    beaconLens.position.set(0.24 * S, L.upperTopY + 0.048 * S, -0.14 * S);
    animGroup.add(beaconBase, beaconLens);

    // 3. Central Plasma Containment Chamber, Energy Core & Rotary Accelerator
    const glassGeo = makeLatheProfile([
        [0, L.chamberBotY],
        [L.rGlass, L.chamberBotY],
        [L.rGlass, L.chamberTopY],
        [0, L.chamberTopY]
    ], lodSeg(20, 14));
    const glassChamber = markNamedPart(makeMesh('pim_containment_glass', glassGeo, matGlass, false));
    animGroup.add(glassChamber);

    // Glass sealing rings top & bottom
    const sealGeo = new THREE.TorusGeometry(L.rGlass + 0.012 * S, 0.020 * S, 8, lodSeg(20, 14));
    sealGeo.rotateX(Math.PI * 0.5);
    const sealBot = makeMesh('pim_glass_seal_bot', sealGeo, matMachined);
    sealBot.position.set(0, L.chamberBotY + 0.035 * S, 0);
    const sealTop = makeMesh('pim_glass_seal_top', sealGeo, matMachined);
    sealTop.position.set(0, L.chamberTopY - 0.035 * S, 0);
    animGroup.add(sealBot, sealTop);
    sealGeo.dispose();

    // Standard energy core pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chamberMidY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));
    const coreH = (L.chamberTopY - L.chamberBotY) * 0.44;
    const plasmaCoreGeo = makeLatheProfile([
        [0, -coreH],
        [L.rCore * 0.55, -coreH * 0.92],
        [L.rCore * 0.85, -coreH * 0.52],
        [L.rCore * 0.58, -coreH * 0.16],
        [L.rCore * 1.12, 0],
        [L.rCore * 0.58, coreH * 0.16],
        [L.rCore * 0.85, coreH * 0.52],
        [L.rCore * 0.55, coreH * 0.92],
        [0, coreH]
    ], lodSeg(16, 12));
    corePivot.add(markNamedPart(makeMesh('pim_plasma_core', plasmaCoreGeo, matPlasma, false)));

    const cathodeGeo = makeLatheProfile([
        [0, 0], [L.rCore * 1.25, 0], [L.rCore * 0.95, 0.055 * S], [L.rCore * 0.48, 0.085 * S], [0, 0.09 * S]
    ], 12);
    const cathodeBot = makeMesh('pim_cathode_bot', cathodeGeo, matMachined);
    cathodeBot.position.set(0, -coreH - 0.02 * S, 0);
    const cathodeTop = makeMesh('pim_cathode_top', cathodeGeo, matMachined);
    cathodeTop.rotation.x = Math.PI;
    cathodeTop.position.set(0, coreH + 0.02 * S, 0);
    corePivot.add(cathodeBot, cathodeTop);
    cathodeGeo.dispose();

    // Spinning magnetic accelerator rotor inside containment chamber
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.chamberMidY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const accelRingGeo = new THREE.TorusGeometry(L.rRotor, 0.016 * S, 8, lodSeg(18, 12));
    accelRingGeo.rotateX(Math.PI * 0.5);
    const ringTop = makeMesh('pim_accel_ring_top', accelRingGeo, matRotor);
    ringTop.position.set(0, 0.14 * S, 0);
    const ringBot = makeMesh('pim_accel_ring_bot', accelRingGeo, matRotor);
    ringBot.position.set(0, -0.14 * S, 0);
    rotorPivot.add(ringTop, ringBot);
    accelRingGeo.dispose();

    const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.30 * S, 0.068 * S, 0.006 * S, 1, 2.5));
    for (let v = 0; v < 4; v++) {
        const ang = (v * Math.PI) * 0.5;
        const vane = makeMesh(`pim_accel_vane_${v + 1}`, vaneGeo, matRotor);
        vane.position.set(Math.sin(ang) * L.rRotor, 0, Math.cos(ang) * L.rRotor);
        vane.rotation.y = ang + 0.35;
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    // 4. Parametric Radial Plasma Injector Branches (3-6 nozzles)
    const startAngle = Math.PI / injectorCount;
    const collarGeo = makeLatheProfile([
        [0, -0.028 * S], [0.064 * S, -0.028 * S], [0.064 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    const sightGeo = makeLatheProfile([
        [0, -0.048 * S], [0.048 * S, -0.048 * S], [0.048 * S, 0.048 * S], [0, 0.048 * S]
    ], 12);
    for (let i = 0; i < injectorCount; i++) {
        const ang = startAngle + (i * Math.PI * 2) / injectorCount;
        const sinA = Math.sin(ang);
        const cosA = Math.cos(ang);

        const pts = [
            [sinA * (L.rUpper * 0.78), L.upperBotY + 0.10 * S, cosA * (L.rUpper * 0.78)],
            [sinA * (L.rBranchArch * 0.96), L.upperBotY + 0.04 * S, cosA * (L.rBranchArch * 0.96)],
            [sinA * L.rBranchArch, L.chamberMidY + 0.08 * S, cosA * L.rBranchArch],
            [sinA * L.rBranchArch, L.chamberMidY - 0.10 * S, cosA * L.rBranchArch],
            [sinA * (L.rPlenum * 0.98), L.lowerTopY - 0.04 * S, cosA * (L.rPlenum * 0.98)],
            [sinA * (L.rPlenum * 0.74), L.lowerTopY - 0.11 * S, cosA * (L.rPlenum * 0.74)]
        ];
        const radii = [0.042 * S, 0.046 * S, 0.042 * S, 0.042 * S, 0.048 * S, 0.042 * S];
        const branchGeo = makeTaperedTube(pts, radii, 16, 10, { capEnds: true });
        const branchMesh = markNamedPart(makeMesh(`pim_injector_pipe_${i + 1}`, branchGeo, matMachined));
        animGroup.add(branchMesh);

        const collarTop = makeMesh(`pim_injector_collar_top_${i + 1}`, collarGeo, matFrame);
        collarTop.position.set(sinA * L.rBranchArch, L.chamberMidY + 0.13 * S, cosA * L.rBranchArch);
        const collarBot = makeMesh(`pim_injector_collar_bot_${i + 1}`, collarGeo, matFrame);
        collarBot.position.set(sinA * L.rBranchArch, L.chamberMidY - 0.13 * S, cosA * L.rBranchArch);
        const sightBand = makeMesh(`pim_injector_sight_${i + 1}`, sightGeo, matPlasma, false);
        sightBand.position.set(sinA * L.rBranchArch, L.chamberMidY, cosA * L.rBranchArch);
        animGroup.add(collarTop, collarBot, sightBand);
    }
    collarGeo.dispose();
    sightGeo.dispose();

    // 5. Optional Armored Containment Cage
    if (hasContainmentCage) {
        const cageRingGeo = new THREE.TorusGeometry(L.rCage, 0.018 * S, 8, lodSeg(20, 14));
        cageRingGeo.rotateX(Math.PI * 0.5);
        const cageRingMid = markNamedPart(makeMesh('pim_cage_ring_mid', cageRingGeo, matFrame));
        cageRingMid.position.set(0, L.chamberMidY, 0);
        animGroup.add(cageRingMid);
        cageRingGeo.dispose();

        for (let c = 0; c < 4; c++) {
            const ang = c * Math.PI * 0.5;
            const sx = Math.sin(ang);
            const cz = Math.cos(ang);
            makeStrutBetween(
                `pim_cage_rib_${c + 1}`,
                [sx * L.rCage, L.lowerTopY - 0.01 * S, cz * L.rCage],
                [sx * L.rCage, L.upperBotY + 0.02 * S, cz * L.rCage],
                0.018 * S,
                matFrame,
                { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }

    // 6. Side Flanged Pipe Ports (-X port_a, +X port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.115 * S, 0],
        [0.115 * S, 0.24 * S],
        [0.165 * S, 0.24 * S],
        [0.165 * S, 0.295 * S],
        [0.102 * S, 0.295 * S],
        [0.102 * S, 0.35 * S],
        [0, 0.35 * S]
    ], lodSeg(16, 12));
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`pim_pipe_port_${sgn > 0 ? 'b' : 'a'}`, flangeGeo, matFrame));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPlenum - 0.03 * S), L.portY, 0);
        animGroup.add(port);

        const portCollar = makeMesh(
            `pim_port_ring_${sgn > 0 ? 'b' : 'a'}`,
            makeLatheProfile([[0, 0], [0.132 * S, 0], [0.132 * S, 0.04 * S], [0, 0.04 * S]], 12),
            matBrass
        );
        portCollar.rotation.z = -sgn * Math.PI * 0.5;
        portCollar.position.set(sgn * (L.rPlenum + 0.06 * S), L.portY, 0);
        animGroup.add(portCollar);
    }
    flangeGeo.dispose();

    // 7. Front Telemetry Console & Circular Pressure Gauge (+Z)
    const consolePedestal = markNamedPart(makeMesh(
        'pim_front_console',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.36 * S, 0.36 * S, 0.14 * S, 0.036 * S, 0.026 * S, 0.012 * S, { upAxis: '+z' })),
        matFrame
    ));
    consolePedestal.position.set(0, L.deckTopY + 0.16 * S, L.consoleZ);
    animGroup.add(consolePedestal);

    makeStrutBetween(
        'pim_console_brace',
        [0, L.deckTopY + 0.18 * S, L.consoleZ - 0.05 * S],
        [0, L.deckTopY + 0.18 * S, L.rPlenum - 0.04 * S],
        0.042 * S,
        matHousing,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const matScreen = makeCanvasDecal('mat_pim_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('PLASMA FLUX', 24, 52, w - 48);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.fillText(`${injectorCount * 240} kW`, 24, 118, w - 48);
        for (let b = 0; b < 6; b++) {
            ctx2d.fillStyle = b < 4 ? glowHex : '#FF9E2C';
            ctx2d.fillRect(24 + b * 34, 148, 24, 66);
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
    mountSurfaceDecal('pim_telemetry_screen', consolePedestal, matScreen, [0.26 * S, 0.26 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.026 * S,
        surfaceOffset: 0.004 * S,
        parent: animGroup
    });

    // Circular pressure gauge mounted on front-left lower plenum boss
    const gaugeBodyGeo = makeLatheProfile([
        [0, -0.05 * S],
        [L.rGauge, -0.05 * S],
        [L.rGauge * 1.06, 0.02 * S],
        [L.rGauge * 1.06, 0.045 * S],
        [L.rGauge * 0.94, 0.045 * S],
        [0, 0.045 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('pim_pressure_gauge_body', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(-0.34 * S, L.valveY, L.valveZ - 0.04 * S);
    animGroup.add(gaugeBody);

    makeStrutBetween(
        'pim_gauge_stem',
        [-0.34 * S, L.valveY, L.valveZ - 0.07 * S],
        [-0.22 * S, L.valveY, L.rPlenum * 0.65],
        0.026 * S,
        matMachined,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const matGaugeDial = makeCanvasDecal('mat_pim_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.26);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('BAR', w * 0.36, h * 0.78, w * 0.32);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    const dialDiam = L.rGauge * 1.72;
    mountSurfaceDecal('pim_pressure_gauge_dial', gaugeBody, matGaugeDial, [dialDiam, dialDiam], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // 8. Optional Front-Right Manual Override Valve Wheel (gear_pivot, radial_z)
    if (hasValveWheel) {
        makeStrutBetween(
            'pim_valve_stem',
            [L.valveX, L.valveY, L.valveZ - 0.02 * S],
            [0.24 * S, L.valveY, L.rPlenum * 0.65],
            0.028 * S,
            matMachined,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );

        const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.valveX, L.valveY, L.valveZ], {
            role: 'valve_wheel',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] }
        }));
        const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.020 * S, 8, 16);
        valvePivot.add(markNamedPart(makeMesh('pim_valve_rim', valveRimGeo, matValve)));
        valveRimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rValve * 1.9, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('pim_valve_spoke_1', spokeGeo, matValve);
        const sp2 = makeMesh('pim_valve_spoke_2', spokeGeo, matValve);
        sp2.rotation.z = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();

        const hubGeo = makeLatheProfile([[0, -0.025 * S], [0.036 * S, -0.025 * S], [0.036 * S, 0.025 * S], [0, 0.025 * S]], 10);
        hubGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(makeMesh('pim_valve_hub', hubGeo, matFrame));
        hubGeo.dispose();
    }

    // 9. Hero Asymmetry: Rear-Left Coolant Expansion Tank (-X, -Z)
    const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.deckTopY - 0.01 * S],
        [L.rTank * 0.88, L.deckTopY - 0.01 * S],
        [L.rTank, L.deckTopY + 0.04 * S],
        [L.rTank, L.deckTopY + 0.62 * S],
        [L.rTank * 0.72, L.deckTopY + 0.72 * S],
        [L.rTank * 0.36, L.deckTopY + 0.76 * S],
        [0, L.deckTopY + 0.76 * S]
    ], lodSeg(16, 12)));
    const coolantTank = markNamedPart(makeMesh('pim_coolant_tank', tankGeo, matHousing));
    coolantTank.position.set(L.tankX, 0, L.tankZ);
    animGroup.add(coolantTank);

    const strapGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.012 * S, 6, 14);
    strapGeo.rotateX(Math.PI * 0.5);
    for (const sy of [0.18, 0.48]) {
        const strap = makeMesh(`pim_tank_strap_${sy > 0.3 ? 'top' : 'bot'}`, strapGeo, matBrass);
        strap.position.set(L.tankX, L.deckTopY + sy * S, L.tankZ);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const feedPipeGeo = makeTaperedTube([
        [L.tankX, L.deckTopY + 0.72 * S, L.tankZ],
        [L.tankX * 0.82, L.upperBotY + 0.14 * S, L.tankZ * 0.82],
        [L.tankX * 0.42, L.upperBotY + 0.12 * S, L.tankZ * 0.42]
    ], [0.028 * S, 0.028 * S, 0.032 * S], 12, 8, { capEnds: true });
    animGroup.add(makeMesh('pim_coolant_feed_pipe', feedPipeGeo, matMachined));

    // 10. Rear Heat-Exchanger Radiator Bank & Junction Box (-Z, Back-3/4 Polish)
    const rearRack = markNamedPart(makeMesh(
        'pim_rear_radiator_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.38 * S, 0.14 * S, 0.018 * S, 2, 2.5)),
        matFrame
    ));
    rearRack.position.set(0.14 * S, L.deckTopY + 0.18 * S, -0.48 * S);
    animGroup.add(rearRack);

    const finGeo = makeRoundedBox(0.36 * S, 0.022 * S, 0.055 * S, 0.005 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`pim_rear_fin_${f + 1}`, finGeo, matMachined);
        fin.position.set(0.14 * S, L.deckTopY + 0.06 * S + f * 0.062 * S, -0.56 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    makeStrutBetween(
        'pim_rear_conduit',
        [0.14 * S, L.deckTopY + 0.34 * S, -0.44 * S],
        [0.08 * S, L.lowerTopY - 0.06 * S, -L.rPlenum * 0.72],
        0.034 * S,
        matMachined,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    // 11. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portOutX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portOutX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', animGroup, [0, L.upperTopY + 0.11 * S, 0], [0, 0, 0], { accepts: ['pipe_port', 'vfx_status'] });

    addAutoCollider(baseSlab, { name: 'col_pim_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([lowerPlenum, glassChamber, upperCrown], {
        name: 'col_pim_core',
        type: 'capsule',
        axis: 'y',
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