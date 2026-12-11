// Asset: mech_chest_reactor_core | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'mech_chest_reactor_core',
    name: 'Mech Chest Reactor Core',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'energy_core', 'pipe_ports'],
    sceneTags: ['mech', 'reactor', 'core', 'turbine', 'scifi', 'machinery', 'energy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_cobalt', options: ['vanguard_cobalt', 'titan_crimson', 'hazard_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        finCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasBlastShutter: { type: 'boolean', group: 'structure', default: true },
        hasCoolantManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Cobalt Core',
            values: { colorway: 'vanguard_cobalt', accentColor: '', finCount: 8, hasBlastShutter: true, hasCoolantManifold: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stripped Core',
            values: { colorway: 'hazard_titanium', accentColor: '', finCount: 6, hasBlastShutter: false, hasCoolantManifold: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Titan Heavy Overdrive',
            values: { colorway: 'titan_crimson', accentColor: '', finCount: 12, hasBlastShutter: true, hasCoolantManifold: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Plasma Core',
            values: { colorway: 'vanguard_cobalt', accentColor: '#00E5FF', finCount: 10, hasBlastShutter: true, hasCoolantManifold: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Aperture Crimson',
            values: { colorway: 'titan_crimson', accentColor: '#FF9E2C', finCount: 8, hasBlastShutter: false, hasCoolantManifold: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'mech_hydraulic_shoulder_pod',
        'mech_plasma_vent_thruster',
        'mech_cockpit_hatch_module',
        'mech_coolant_pump_manifold'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_cobalt', 'titan_crimson', 'hazard_titanium'], 'vanguard_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const finCount = clampInt(options.finCount, 6, 12, 8);
    const hasBlastShutter = options.hasBlastShutter !== undefined ? Boolean(options.hasBlastShutter) : true;
    const hasCoolantManifold = options.hasCoolantManifold !== undefined ? Boolean(options.hasCoolantManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, finCount, hasBlastShutter, hasCoolantManifold, nightMode, scale: S });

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
        vanguard_cobalt: { armor: '#2E5B9A', frame: '#363E4A', metal: '#B8C4D0', brass: '#D4A24C', base: '#242830', glow: '#00E5FF' },
        titan_crimson: { armor: '#B53844', frame: '#343A44', metal: '#C4CCD4', brass: '#D8A852', base: '#23262E', glow: '#FF9E2C' },
        hazard_titanium: { armor: '#5E6875', frame: '#2E343D', metal: '#CFD8E2', brass: '#E0AA3E', base: '#1E2228', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.32 * S,
        baseH: 0.16 * S,
        baseD: 0.90 * S,
        hullW: 1.06 * S,
        hullH: 0.92 * S,
        hullD: 0.54 * S,
        coreY: 0.66 * S,
        coreZ: 0.25 * S,
        rBezelOuter: 0.38 * S,
        rBezelInner: 0.30 * S,
        rRotor: 0.285 * S,
        rInnerRing: 0.185 * S,
        rCore: 0.115 * S,
        rLens: 0.24 * S,
        rFlange: 0.145 * S,
        rTank: 0.105 * S,
        rGauge: 0.088 * S,
        portX: 0.56 * S,
        portY: 0.64 * S,
        portZ: -0.04 * S
    });

    const matBase = makeMat('mat_reactor_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber',
        weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_reactor_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.42,
        metalness: 0.24,
        hdrMetalness: 0.48,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_reactor_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.40,
        metalness: 0.50,
        hdrMetalness: 0.82,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matMachined = makeMat('mat_reactor_machined', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_reactor_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_reactor_rotor', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matInnerRing = makeMat('mat_reactor_inner_ring', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_reactor_lens', 'glass_clear', {
        color: '#A8E6FF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        side: THREE.FrontSide,
        transparentLayer: 'outer'
    });
    const matCore = makeMat('mat_reactor_core_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.36,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reactor_armor) matByName.mat_reactor_armor.color.set(p.armor);
        if (matByName.mat_reactor_frame) matByName.mat_reactor_frame.color.set(p.frame);
        if (matByName.mat_reactor_machined) matByName.mat_reactor_machined.color.set(p.metal);
        if (matByName.mat_reactor_rotor) matByName.mat_reactor_rotor.color.set(p.metal);
        if (matByName.mat_reactor_brass) matByName.mat_reactor_brass.color.set(p.brass);
        if (matByName.mat_reactor_inner_ring) matByName.mat_reactor_inner_ring.color.set(p.brass);
        if (matByName.mat_reactor_base) matByName.mat_reactor_base.color.set(p.base);
        if (matByName.mat_reactor_core_glow) {
            matByName.mat_reactor_core_glow.color.set(g);
            setDayEmissive(matByName.mat_reactor_core_glow, g, 0.36);
            setNightEmissive(matByName.mat_reactor_core_glow, g, 1.65);
        }
    });

    const baseSlab = markNamedPart(makeMesh(
        'reactor_mount_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.45)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const footGeo = makeRoundedBox(0.22 * S, 0.055 * S, 0.22 * S, 0.014 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.028 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`reactor_isolator_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFrame);
            foot.position.set(sx * (L.baseW * 0.40), L.baseH + 0.015 * S, sz * (L.baseD * 0.36));
            animGroup.add(foot);
            const bolt = makeMesh(`reactor_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.40), L.baseH + 0.038 * S, sz * (L.baseD * 0.36));
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.96, 0.14 * S, L.hullD * 0.92, 0.024 * S, 2, 2.5));
    const cradle = markNamedPart(makeMesh('reactor_lower_cradle', cradleGeo, matFrame));
    cradle.position.set(0, L.baseH + 0.06 * S, -0.02 * S);
    animGroup.add(cradle);

    const hw = L.hullW * 0.5;
    const hh = L.hullH * 0.5;
    const ch = 0.16 * S;
    const chestProfile = [
        [-hw + ch, -hh],
        [hw - ch, -hh],
        [hw, -hh + ch],
        [hw, hh - ch],
        [hw - ch, hh],
        [-hw + ch, hh],
        [-hw, hh - ch],
        [-hw, -hh + ch]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chestProfile, L.hullD, 0.028 * S, {
        axis: 'z',
        bevelSegments: 2,
        cornerRadius: 0.03 * S,
        cornerSegments: 2
    }));
    const mainHull = markNamedPart(makeMesh('reactor_chest_housing', hullGeo, matArmor));
    mainHull.position.set(0, L.coreY, -0.04 * S);
    animGroup.add(mainHull);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.66 * S, 0.40 * S, 0.026 * S, 2, 2.4, 0.88));
    for (const sx of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`reactor_pectoral_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(sx * (hw - 0.04 * S), L.coreY - 0.02 * S, -0.02 * S);
        cheek.rotation.z = -sx * 0.08;
        animGroup.add(cheek);

        const intakeGeo = makeRecessedPanel(0.08 * S, 0.34 * S, 0.24 * S, 0.028 * S, 0.045 * S, 0.010 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const intake = makeMesh(`reactor_side_intake_${sx > 0 ? 'l' : 'r'}`, intakeGeo, matFrame);
        intake.position.set(sx * (hw + 0.055 * S), L.coreY - 0.02 * S, -0.02 * S);
        animGroup.add(intake);
    }
    cheekGeo.dispose();

    const crownDeck = markNamedPart(makeMesh(
        'reactor_top_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.09 * S, 0.36 * S, 0.02 * S, 2, 2.5)),
        matFrame
    ));
    crownDeck.position.set(0, L.coreY + hh + 0.025 * S, -0.05 * S);
    animGroup.add(crownDeck);

    const matTopStencil = makeCanvasDecal('mat_reactor_top_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E0AA3E';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E0AA3E';
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(24 + i * 36, 22, 18, 22);
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RX-09 CORE', w * 0.5, h * 0.58, w - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('HIGH OUTPUT', w * 0.5, h * 0.80, w - 36);
    }, { width: 256, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.75 });
    mountSurfaceDecal('reactor_top_stencil_decal', crownDeck, matTopStencil, [0.36 * S, 0.24 * S], {
        face: '+y',
        offsetUV: [-0.06 * S, 0],
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    const mastBase = makeMesh('reactor_telemetry_base', makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.058 * S, 0.04 * S], [0.042 * S, 0.065 * S], [0, 0.065 * S]
    ], 10), matMachined);
    mastBase.position.set(0.24 * S, L.coreY + hh + 0.062 * S, -0.14 * S);
    const beaconDome = makeMesh('reactor_status_beacon', new THREE.SphereGeometry(0.044 * S, 10, 8), matCore, false);
    beaconDome.position.set(0.24 * S, L.coreY + hh + 0.145 * S, -0.14 * S);
    const mastRod = makeMesh('reactor_antenna_rod', makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.010 * S, 0.26 * S], [0.018 * S, 0.28 * S], [0, 0.295 * S]
    ], 8), matMachined);
    mastRod.position.set(-0.27 * S, L.coreY + hh + 0.055 * S, -0.16 * S);
    animGroup.add(mastBase, beaconDome, mastRod);

    const spinePlate = markNamedPart(makeMesh(
        'reactor_rear_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.72 * S, 0.12 * S, 0.022 * S, 2, 2.5)),
        matFrame
    ));
    spinePlate.position.set(0, L.coreY, -0.04 * S - L.hullD * 0.5 - 0.03 * S);
    animGroup.add(spinePlate);

    const rearFinGeo = makeRoundedBox(0.56 * S, 0.028 * S, 0.08 * S, 0.007 * S, 1, 2.5);
    for (let i = 0; i < 5; i++) {
        const fin = makeMesh(`reactor_rear_heatsink_${i + 1}`, rearFinGeo, matMachined);
        fin.position.set(0, L.coreY - 0.22 * S + i * 0.11 * S, -0.04 * S - L.hullD * 0.5 - 0.105 * S);
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    for (const sx of [-1, 1]) {
        const cableGeo = makeTaperedTube([
            [sx * 0.24 * S, L.coreY + 0.26 * S, -0.34 * S],
            [sx * 0.34 * S, L.coreY + 0.06 * S, -0.40 * S],
            [sx * 0.26 * S, L.baseH + 0.08 * S, -0.32 * S]
        ], 0.026 * S, 10, 8);
        animGroup.add(makeMesh(`reactor_rear_conduit_${sx > 0 ? 'l' : 'r'}`, cableGeo, matBrass));
    }

    const matRearPlate = makeCanvasDecal('mat_reactor_rear_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#E0AA3E';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION: FUSION', w * 0.5, h * 0.44, w - 28);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('UNIT MK-IV', w * 0.5, h * 0.74, w - 28);
    }, { width: 256, height: 128 });
    mountSurfaceDecal('reactor_rear_plate_decal', spinePlate, matRearPlate, [0.34 * S, 0.16 * S], {
        face: '-z',
        offsetUV: [0, 0.25 * S],
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    const bezelGeo = makeLatheProfile([
        [0, -0.06 * S],
        [L.rBezelOuter, -0.06 * S],
        [L.rBezelOuter, 0.04 * S],
        [L.rBezelOuter - 0.03 * S, 0.095 * S],
        [L.rBezelInner, 0.095 * S],
        [L.rBezelInner, -0.01 * S],
        [0, -0.01 * S]
    ], lodSeg(24, 16));
    bezelGeo.rotateX(Math.PI * 0.5);
    const bezelMesh = markNamedPart(makeMesh('reactor_aperture_bezel', bakeConvexEdgeHighlight(bezelGeo), matFrame));
    bezelMesh.position.set(0, L.coreY, L.coreZ);
    animGroup.add(bezelMesh);

    const bezelBoltGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.020 * S, 0.022 * S], [0, 0.026 * S]
    ], 6);
    bezelBoltGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const b = makeMesh(`reactor_bezel_bolt_${i + 1}`, bezelBoltGeo, matBrass);
        b.position.set(
            Math.cos(ang) * (L.rBezelOuter - 0.042 * S),
            L.coreY + Math.sin(ang) * (L.rBezelOuter - 0.042 * S),
            L.coreZ + 0.088 * S
        );
        animGroup.add(b);
    }
    bezelBoltGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.coreY, L.coreZ + 0.02 * S], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(finCount, L.rRotor, L.rRotor * 0.84, 0.44),
        0.065 * S,
        0.010 * S,
        { axis: 'z', bevelSegments: 1 }
    ));
    rotorPivot.add(markNamedPart(makeMesh('reactor_turbine_ring', rotorCogGeo, matRotor)));
    rotorCogGeo.dispose();

    const vaneGeo = makeRoundedBox(0.036 * S, 0.095 * S, 0.048 * S, 0.007 * S, 1, 2.5);
    for (let i = 0; i < finCount; i++) {
        const ang = (i / finCount) * Math.PI * 2;
        const vane = makeMesh(`reactor_turbine_vane_${i + 1}`, vaneGeo, matRotor);
        const rMid = L.rRotor * 0.72;
        vane.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, 0.01 * S);
        vane.rotation.z = ang + 0.35;
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    const innerRingPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, L.coreZ + 0.055 * S], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -36, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const irisTorusGeo = new THREE.TorusGeometry(L.rInnerRing, 0.024 * S, 8, lodSeg(20, 14));
    innerRingPivot.add(markNamedPart(makeMesh('reactor_gyro_ring', irisTorusGeo, matInnerRing)));
    irisTorusGeo.dispose();

    const prongGeo = makeRoundedBox(0.032 * S, 0.075 * S, 0.034 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const prong = makeMesh(`reactor_focus_prong_${i + 1}`, prongGeo, matInnerRing);
        prong.position.set(Math.cos(ang) * (L.rInnerRing - 0.03 * S), Math.sin(ang) * (L.rInnerRing - 0.03 * S), 0.008 * S);
        prong.rotation.z = ang + Math.PI * 0.5;
        innerRingPivot.add(prong);
    }
    prongGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ + 0.035 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1)));
    corePivot.add(markNamedPart(makeMesh('reactor_plasma_crystal', crystalGeo, matCore, false)));
    crystalGeo.dispose();

    const coreCollarGeo = makeLatheProfile([
        [0, -0.04 * S], [0.08 * S, -0.04 * S], [0.08 * S, 0.02 * S], [0.055 * S, 0.035 * S], [0, 0.035 * S]
    ], 12);
    coreCollarGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('reactor_core_socket', coreCollarGeo, matFrame));
    coreCollarGeo.dispose();

    const lensGeo = makeLatheProfile([
        [0, 0.055 * S],
        [L.rLens * 0.45, 0.050 * S],
        [L.rLens * 0.82, 0.032 * S],
        [L.rLens, 0.0],
        [L.rLens * 0.96, -0.008 * S],
        [0, -0.008 * S]
    ], lodSeg(20, 14));
    lensGeo.rotateX(Math.PI * 0.5);
    const lensMesh = markNamedPart(makeMesh('reactor_containment_lens', lensGeo, matGlass, false));
    lensMesh.position.set(0, L.coreY, L.coreZ + 0.085 * S);
    animGroup.add(lensMesh);

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [L.rFlange, 0],
        [L.rFlange, 0.038 * S],
        [L.rFlange * 0.76, 0.038 * S],
        [L.rFlange * 0.76, 0.16 * S],
        [L.rFlange * 0.58, 0.16 * S],
        [0, 0.16 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const port = markNamedPart(makeMesh(`reactor_coolant_port_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matMachined));
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * L.portX, L.portY, L.portZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    if (hasBlastShutter) {
        const topShutterPivot = markNamedPart(mountPivotAtLocal('shutter_top_pivot', animGroup, [0, L.coreY + L.rBezelOuter + 0.03 * S, L.coreZ + 0.04 * S], {
            role: 'blast_shutter',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-45, 18] }
        }));
        const topShutterOff = makeOffsetGroup(topShutterPivot, 'shutter_top_offset', { rot: [-0.28, 0, 0] });
        topShutterOff.add(makeMesh(
            'reactor_blast_brow',
            bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.095 * S, 0.13 * S, 0.018 * S, 2, 2.4)),
            matArmor
        ));

        const botShutterPivot = markNamedPart(mountPivotAtLocal('shutter_bot_pivot', animGroup, [0, L.coreY - L.rBezelOuter - 0.03 * S, L.coreZ + 0.04 * S], {
            role: 'blast_shutter',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-18, 45] }
        }));
        const botShutterOff = makeOffsetGroup(botShutterPivot, 'shutter_bot_offset', { rot: [0.24, 0, 0] });
        botShutterOff.add(makeMesh(
            'reactor_blast_chin',
            bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.09 * S, 0.12 * S, 0.016 * S, 2, 2.4)),
            matArmor
        ));

        const barGeo = makeTaperedTube([
            [0, -0.26 * S, -0.02 * S],
            [0, -0.18 * S, 0.11 * S],
            [0, 0.18 * S, 0.11 * S],
            [0, 0.26 * S, -0.02 * S]
        ], 0.022 * S, 10, 8);
        for (const sx of [-1, 1]) {
            const bar = makeMesh(`reactor_roll_guard_${sx > 0 ? 'l' : 'r'}`, barGeo, matBrass);
            bar.position.set(sx * (L.rBezelOuter + 0.055 * S), L.coreY, L.coreZ + 0.02 * S);
            animGroup.add(bar);
        }
        barGeo.dispose();
    }

    if (hasCoolantManifold) {
        const tankGeo = makeLatheProfile([
            [0, 0],
            [L.rTank * 0.85, 0],
            [L.rTank, 0.04 * S],
            [L.rTank, 0.36 * S],
            [L.rTank * 0.82, 0.42 * S],
            [0.04 * S, 0.44 * S],
            [0, 0.44 * S]
        ], 14);
        const strapGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.014 * S, 8, 16);
        strapGeo.rotateX(Math.PI * 0.5);

        for (const sx of [-1, 1]) {
            const tx = sx * (hw + 0.14 * S);
            const ty = L.baseH + 0.04 * S;
            const tz = -0.24 * S;
            const tank = markNamedPart(makeMesh(`reactor_coolant_tank_${sx > 0 ? 'l' : 'r'}`, tankGeo, matMachined));
            tank.position.set(tx, ty, tz);
            animGroup.add(tank);

            const strap = makeMesh(`reactor_tank_collar_${sx > 0 ? 'l' : 'r'}`, strapGeo, matBrass);
            strap.position.set(tx, ty + 0.22 * S, tz);
            animGroup.add(strap);

            const hoseGeo = makeTaperedTube([
                [tx, ty + 0.40 * S, tz],
                [tx - sx * 0.04 * S, ty + 0.52 * S, tz + 0.06 * S],
                [sx * (hw - 0.04 * S), ty + 0.50 * S, tz + 0.16 * S]
            ], 0.024 * S, 10, 8);
            animGroup.add(makeMesh(`reactor_coolant_hose_${sx > 0 ? 'l' : 'r'}`, hoseGeo, matFrame));
        }
        tankGeo.dispose();
        strapGeo.dispose();

        const gaugeBodyGeo = makeLatheProfile([
            [0, 0],
            [L.rGauge, 0],
            [L.rGauge, 0.055 * S],
            [L.rGauge * 0.90, 0.062 * S],
            [0, 0.062 * S]
        ], 16);
        gaugeBodyGeo.rotateX(Math.PI * 0.5);
        const gaugeHost = markNamedPart(makeMesh('reactor_pressure_gauge_housing', gaugeBodyGeo, matBrass));
        gaugeHost.position.set(-0.36 * S, L.coreY + hh - 0.04 * S, L.coreZ - 0.01 * S);
        animGroup.add(gaugeHost);

        const matGaugeDial = makeCanvasDecal('mat_reactor_pressure_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#151A22';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#FF3B6B';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.85, Math.PI * 2.25);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.74, h * 0.30);
            ctx2d.stroke();
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.55);
        }, {
            width: 256,
            height: 256,
            clipCircle: true,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.15
        });
        mountSurfaceDecal('reactor_pressure_dial_decal', gaugeHost, matGaugeDial, [L.rGauge * 1.62, L.rGauge * 1.62], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.005 * S,
            parent: animGroup
        });
    }

    addSocket('port_a', animGroup, [-(L.portX + 0.16 * S), L.portY, L.portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX + 0.16 * S, L.portY, L.portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_core_fx', corePivot, [0, 0, L.rCore + 0.02 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_mount', animGroup, [0, L.coreY + hh + 0.075 * S, -0.05 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([baseSlab, mainHull, spinePlate], { name: 'col_reactor_chassis', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([bezelMesh, lensMesh], { name: 'col_reactor_aperture', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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