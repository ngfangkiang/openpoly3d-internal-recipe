// Asset: coral_convergence_reactor | Pack: green_energy | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Bio-marine convergence reactor with counter-rotating emitter rings, coral energy core & pipe ports

export const meta = {
    id: 'coral_convergence_reactor',
    name: 'Coral Convergence Reactor',
    pack: 'green_energy',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['reactor', 'coral', 'convergence', 'energy', 'turbine', 'biotech', 'machinery', 'green_energy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'reef_teal', options: ['reef_teal', 'abyssal_brass', 'pearl_ceramic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        finCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasCoralCrown: { type: 'boolean', group: 'structure', default: true },
        hasSideManifolds: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Reef Teal Convergence',
            values: { colorway: 'reef_teal', accentColor: '', finCount: 6, hasCoralCrown: true, hasSideManifolds: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Vane Core',
            values: { colorway: 'pearl_ceramic', accentColor: '', finCount: 4, hasCoralCrown: false, hasSideManifolds: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Abyssal 8-Vane Array',
            values: { colorway: 'abyssal_brass', accentColor: '', finCount: 8, hasCoralCrown: true, hasSideManifolds: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Bioluminescent Night Surge',
            values: { colorway: 'reef_teal', accentColor: '#00E5FF', finCount: 6, hasCoralCrown: true, hasSideManifolds: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Brass Manifold',
            values: { colorway: 'abyssal_brass', accentColor: '#FF6B9D', finCount: 8, hasCoralCrown: false, hasSideManifolds: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['tidal_capacitor_pylon', 'bioluminescent_filter_pump', 'reef_conduit_manifold', 'deepsea_relay_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['reef_teal', 'abyssal_brass', 'pearl_ceramic'], 'reef_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const finCount = clampInt(options.finCount, 4, 8, 6);
    const hasCoralCrown = options.hasCoralCrown !== undefined ? Boolean(options.hasCoralCrown) : true;
    const hasSideManifolds = options.hasSideManifolds !== undefined ? Boolean(options.hasSideManifolds) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, finCount, hasCoralCrown, hasSideManifolds, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        reef_teal: {
            base: '#2D353C',
            housing: '#235A5E',
            coral: '#E87368',
            brass: '#D4A24C',
            rotor: '#B8C4D0',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        },
        abyssal_brass: {
            base: '#252A32',
            housing: '#37424F',
            coral: '#D96B52',
            brass: '#DCA850',
            rotor: '#C8B07A',
            glass: '#7CC6E8',
            glow: '#FF9E2C'
        },
        pearl_ceramic: {
            base: '#39404A',
            housing: '#455A64',
            coral: '#F08A7E',
            brass: '#C9A255',
            rotor: '#DCE4EC',
            glass: '#A4E2FA',
            glow: '#38F2C2'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.reef_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        finCount,
        hasCoralCrown,
        hasSideManifolds,
        baseH: 0.22 * S,
        rBase: 0.78 * S,
        statorH: 0.26 * S,
        coreY: 0.92 * S,
        rGlass: 0.25 * S,
        glassH: 0.86 * S,
        rInnerRing: 0.34 * S,
        rOuterRing: 0.43 * S,
        rPylon: 0.62 * S,
        capY: 1.44 * S,
        rCap: 0.44 * S,
        portY: 0.38 * S,
        portX: 0.82 * S,
        rValve: 0.14 * S,
        rDial: 0.095 * S,
        topEmitterY: (hasCoralCrown ? 1.88 : 1.62) * S
    });

    const matBase = makeMat('mat_reactor_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matHousing = makeMat('mat_reactor_housing', 'secondary_trim', {
        color: pal.housing, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matCoral = makeMat('mat_reactor_coral', 'primary_surface', {
        color: pal.coral, roughness: 0.46, metalness: 0.06, microKind: 'scales'
    });
    const matBrass = makeMat('mat_reactor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_reactor_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matValve = makeMat('mat_reactor_valve', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_reactor_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.34,
        depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_reactor_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.reef_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reactor_base) matByName.mat_reactor_base.color.set(p.base);
        if (matByName.mat_reactor_housing) matByName.mat_reactor_housing.color.set(p.housing);
        if (matByName.mat_reactor_coral) matByName.mat_reactor_coral.color.set(p.coral);
        if (matByName.mat_reactor_brass) matByName.mat_reactor_brass.color.set(p.brass);
        if (matByName.mat_reactor_rotor) matByName.mat_reactor_rotor.color.set(p.rotor);
        if (matByName.mat_reactor_valve) matByName.mat_reactor_valve.color.set(p.brass);
        if (matByName.mat_reactor_glass) matByName.mat_reactor_glass.color.set(p.glass);
        if (matByName.mat_reactor_glow) {
            matByName.mat_reactor_glow.color.set(g);
            setDayEmissive(matByName.mat_reactor_glow, g, 0.45);
            setNightEmissive(matByName.mat_reactor_glow, g, 1.65);
        }
    });

    // 1. Octagonal Basalt Plinth & Stepped Collar
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rBase, Math.sin(a) * L.rBase]);
    }
    const basePlinth = markNamedPart(makeMesh(
        'reactor_base_plinth',
        bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.baseH, 0.022 * S, { axis: 'y', bevelSegments: 2 })),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const baseCollarGeo = makeLatheProfile([
        [0, 0], [0.68 * S, 0], [0.68 * S, 0.055 * S], [0.62 * S, 0.08 * S], [0, 0.08 * S]
    ], 16);
    const baseCollar = markNamedPart(makeMesh('reactor_base_collar', baseCollarGeo, matHousing));
    baseCollar.position.set(0, L.baseH - 0.01 * S, 0);
    animGroup.add(baseCollar);
    baseCollarGeo.dispose();

    const anchorGeo = makeRoundedBox(0.14 * S, 0.07 * S, 0.14 * S, 0.016 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const anchor = makeMesh(`reactor_base_anchor_${i + 1}`, anchorGeo, matBrass);
        anchor.position.set(Math.cos(a) * (L.rBase * 0.84), L.baseH + 0.02 * S, Math.sin(a) * (L.rBase * 0.84));
        anchor.rotation.y = -a;
        animGroup.add(anchor);
    }
    anchorGeo.dispose();

    // 2. Side Flanged Pipe Ports (port_a / port_b)
    const portGeo = makeLatheProfile([
        [0, 0], [0.155 * S, 0], [0.155 * S, 0.04 * S], [0.125 * S, 0.04 * S],
        [0.125 * S, 0.22 * S], [0.15 * S, 0.22 * S], [0.15 * S, 0.25 * S], [0, 0.25 * S]
    ], 14);
    const portCollarGeo = makeLatheProfile([
        [0, 0], [0.175 * S, 0], [0.175 * S, 0.05 * S], [0, 0.05 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const portPipe = markNamedPart(makeMesh(`reactor_pipe_port_${tag}`, portGeo, matHousing));
        portPipe.rotation.z = -sgn * Math.PI * 0.5;
        portPipe.position.set(sgn * (L.portX - 0.25 * S), L.portY, 0);
        animGroup.add(portPipe);

        const collar = makeMesh(`reactor_pipe_collar_${tag}`, portCollarGeo, matBrass);
        collar.rotation.z = -sgn * Math.PI * 0.5;
        collar.position.set(sgn * (L.portX - 0.16 * S), L.portY, 0);
        animGroup.add(collar);
    }
    portGeo.dispose();
    portCollarGeo.dispose();

    // 3. Lower Stator Pedestal & Containment Glass Chamber
    const statorGeo = makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.44 * S, 0.12 * S], [0.34 * S, 0.18 * S],
        [0.32 * S, L.statorH], [0, L.statorH]
    ], 18);
    const lowerStator = markNamedPart(makeMesh('reactor_stator_lower', statorGeo, matHousing));
    lowerStator.position.set(0, L.baseH + 0.05 * S, 0);
    animGroup.add(lowerStator);
    statorGeo.dispose();

    const glassGeo = makeLatheProfile([
        [0, 0], [L.rGlass, 0], [L.rGlass * 1.04, L.glassH * 0.5], [L.rGlass, L.glassH], [0, L.glassH]
    ], 20);
    const glassChamber = markNamedPart(makeMesh('reactor_glass_chamber', glassGeo, matGlass, false));
    glassChamber.position.set(0, L.baseH + 0.05 * S + L.statorH - 0.02 * S, 0);
    animGroup.add(glassChamber);
    glassGeo.dispose();

    // 4. Central Coral Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.85 }
    }));

    const nucleus = markNamedPart(makeMesh(
        'reactor_core_nucleus',
        makeSmoothBlob(0.115 * S, { wSeg: 14, hSeg: 10, amp: 0.18, freq: 2.6, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0, seed: 17 }),
        matGlow,
        false
    ));
    corePivot.add(nucleus);

    const coreRingGeo = makeLatheProfile([
        [0.125 * S, -0.02 * S], [0.165 * S, -0.02 * S], [0.165 * S, 0.02 * S], [0.125 * S, 0.02 * S]
    ], 16);
    corePivot.add(makeMesh('reactor_core_focus_ring', coreRingGeo, matBrass));
    coreRingGeo.dispose();

    for (let t = 0; t < 3; t++) {
        const a0 = (t / 3) * Math.PI * 2;
        const pts = [];
        for (let k = 0; k <= 5; k++) {
            const u = k / 5;
            const ang = a0 + u * Math.PI * 0.9;
            const r = (0.05 + Math.sin(u * Math.PI) * 0.11) * S;
            pts.push([Math.cos(ang) * r, (-0.30 + u * 0.60) * S, Math.sin(ang) * r]);
        }
        const tendril = makeMesh(
            `reactor_coral_tendril_${t + 1}`,
            makeTaperedTube(pts, [0.022 * S, 0.030 * S, 0.026 * S, 0.018 * S], 12, 8),
            matCoral
        );
        corePivot.add(tendril);
    }

    // 5. Outer Counter-Rotating Convergence Ring (ring_outer_pivot, radial_y AO)
    const outerRingPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerCogPts = makeCogPoints(L.finCount * 2, L.rOuterRing, L.rOuterRing * 0.88, 0.44);
    const innerHolePts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        innerHolePts.push([Math.cos(a) * (L.rOuterRing * 0.72), Math.sin(a) * (L.rOuterRing * 0.72)]);
    }
    const outerRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerCogPts, 0.075 * S, 0.012 * S, {
        axis: 'y', bevelSegments: 1, holes: [innerHolePts]
    }));
    outerRingPivot.add(markNamedPart(makeMesh('reactor_outer_ring', outerRingGeo, matRotor)));
    outerRingGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.18 * S, 0.11 * S, 0.010 * S, 1, 2.5, 0.82));
    const tipGeo = makeRoundedBox(0.028 * S, 0.042 * S, 0.036 * S, 0.008 * S, 1, 2.4);
    for (let f = 0; f < L.finCount; f++) {
        const a = (f / L.finCount) * Math.PI * 2;
        const fin = makeMesh(`reactor_convergence_fin_${f + 1}`, finGeo, matCoral);
        fin.position.set(Math.cos(a) * (L.rOuterRing + 0.03 * S), 0, Math.sin(a) * (L.rOuterRing + 0.03 * S));
        fin.rotation.y = -a + Math.PI * 0.5;
        outerRingPivot.add(fin);

        const tip = makeMesh(`reactor_fin_emitter_${f + 1}`, tipGeo, matGlow, false);
        tip.position.set(Math.cos(a) * (L.rOuterRing + 0.075 * S), 0.045 * S, Math.sin(a) * (L.rOuterRing + 0.075 * S));
        tip.rotation.y = -a + Math.PI * 0.5;
        outerRingPivot.add(tip);
    }
    finGeo.dispose();
    tipGeo.dispose();

    // 6. Inner Counter-Rotating Stator Ring (ring_inner_pivot, radial_y AO)
    const innerRingPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY + 0.24 * S, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerRingGeo = makeLatheProfile([
        [L.rInnerRing * 0.78, -0.028 * S], [L.rInnerRing, -0.028 * S],
        [L.rInnerRing, 0.028 * S], [L.rInnerRing * 0.78, 0.028 * S]
    ], 18);
    innerRingPivot.add(markNamedPart(makeMesh('reactor_inner_ring', innerRingGeo, matRotor)));
    innerRingGeo.dispose();

    const lugGeo = makeRoundedBox(0.045 * S, 0.07 * S, 0.065 * S, 0.010 * S, 1, 2.5);
    for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2;
        const lug = makeMesh(`reactor_inner_lug_${k + 1}`, lugGeo, matRotor);
        lug.position.set(Math.cos(a) * (L.rInnerRing + 0.01 * S), 0, Math.sin(a) * (L.rInnerRing + 0.01 * S));
        lug.rotation.y = -a;
        innerRingPivot.add(lug);
    }
    lugGeo.dispose();

    // 7. 3-Pylon Sweep-Safe Containment Frame (Outside 360° Ring Sweep Cylinder)
    const pylonAngles = [Math.PI / 3, Math.PI, (5 * Math.PI) / 3];
    const pylonFootGeo = makeRoundedBox(0.18 * S, 0.14 * S, 0.20 * S, 0.02 * S, 1, 2.5);
    const pylonBracketGeo = makeRoundedBox(0.12 * S, 0.09 * S, 0.16 * S, 0.016 * S, 1, 2.5);
    for (let p = 0; p < 3; p++) {
        const a = pylonAngles[p];
        const ca = Math.cos(a);
        const sa = Math.sin(a);

        const foot = makeMesh(`reactor_pylon_foot_${p + 1}`, pylonFootGeo, matHousing);
        foot.position.set(ca * L.rPylon, L.baseH + 0.09 * S, sa * L.rPylon);
        foot.rotation.y = -a + Math.PI * 0.5;
        animGroup.add(foot);

        const archPts = [
            [ca * L.rPylon, L.baseH + 0.12 * S, sa * L.rPylon],
            [ca * (L.rPylon + 0.03 * S), L.coreY, sa * (L.rPylon + 0.03 * S)],
            [ca * (L.rPylon - 0.04 * S), L.capY - 0.10 * S, sa * (L.rPylon - 0.04 * S)],
            [ca * (L.rCap * 0.85), L.capY + 0.04 * S, sa * (L.rCap * 0.85)]
        ];
        const pylonTube = markNamedPart(makeMesh(
            `reactor_containment_pylon_${p + 1}`,
            makeTaperedTube(archPts, [0.068 * S, 0.056 * S, 0.050 * S, 0.044 * S], 14, 10),
            matHousing
        ));
        animGroup.add(pylonTube);

        const bracket = makeMesh(`reactor_pylon_collar_${p + 1}`, pylonBracketGeo, matBrass);
        bracket.position.set(ca * (L.rPylon + 0.02 * S), L.coreY, sa * (L.rPylon + 0.02 * S));
        bracket.rotation.y = -a + Math.PI * 0.5;
        animGroup.add(bracket);
    }
    pylonFootGeo.dispose();
    pylonBracketGeo.dispose();

    // 8. Upper Convergence Collector Cap & Optional Coral Crown
    const capGeo = makeLatheProfile([
        [0, 0], [L.rCap, 0], [L.rCap * 0.96, 0.08 * S], [L.rCap * 0.72, 0.14 * S],
        [L.rCap * 0.42, 0.18 * S], [0, 0.18 * S]
    ], 18);
    const upperCap = markNamedPart(makeMesh('reactor_upper_cap', capGeo, matHousing));
    upperCap.position.set(0, L.capY - 0.02 * S, 0);
    animGroup.add(upperCap);
    capGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.11 * S, 0.08 * S], [0.05 * S, 0.16 * S], [0, 0.18 * S]
    ], 14);
    const capFinial = makeMesh('reactor_cap_finial', finialGeo, matBrass);
    capFinial.position.set(0, L.capY + 0.14 * S, 0);
    animGroup.add(capFinial);
    finialGeo.dispose();

    if (hasCoralCrown) {
        const crownRingGeo = makeLatheProfile([
            [0.20 * S, 0], [0.27 * S, 0], [0.25 * S, 0.06 * S], [0.20 * S, 0.06 * S]
        ], 16);
        const crownRing = markNamedPart(makeMesh('reactor_crown_collar', crownRingGeo, matBrass));
        crownRing.position.set(0, L.capY + 0.12 * S, 0);
        animGroup.add(crownRing);
        crownRingGeo.dispose();

        for (let c = 0; c < 5; c++) {
            const a = (c / 5) * Math.PI * 2 + 0.25;
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            const branchPts = [
                [ca * 0.22 * S, L.capY + 0.14 * S, sa * 0.22 * S],
                [ca * 0.30 * S, L.capY + 0.28 * S, sa * 0.30 * S],
                [ca * 0.25 * S, L.capY + 0.42 * S, sa * 0.25 * S]
            ];
            const branch = makeMesh(
                `reactor_coral_crown_horn_${c + 1}`,
                makeTaperedTube(branchPts, [0.034 * S, 0.026 * S, 0.014 * S], 10, 8),
                matCoral
            );
            animGroup.add(branch);
        }

        const spireOrb = makeMesh(
            'reactor_crown_beacon',
            makeSmoothBlob(0.058 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.0, seed: 7 }),
            matGlow,
            false
        );
        spireOrb.position.set(0, L.capY + 0.34 * S, 0);
        animGroup.add(spireOrb);
    }

    // 9. Front (+Z) Telemetry Console & Circular Pressure Gauge
    const consoleBody = markNamedPart(makeMesh(
        'reactor_front_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.32 * S, 0.20 * S, 0.024 * S, 2, 2.5)),
        matHousing
    ));
    consoleBody.position.set(0, L.baseH + 0.15 * S, 0.56 * S);
    animGroup.add(consoleBody);

    const consoleBay = makeMesh(
        'reactor_console_bay',
        makeRecessedPanel(0.28 * S, 0.22 * S, 0.05 * S, 0.028 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' }),
        matBrass
    );
    consoleBay.position.set(0, L.baseH + 0.16 * S, 0.65 * S);
    animGroup.add(consoleBay);

    const dialBodyGeo = makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial, 0.042 * S], [L.rDial * 0.86, 0.046 * S], [0, 0.046 * S]
    ], 18);
    dialBodyGeo.rotateX(Math.PI * 0.5);
    const dialBody = markNamedPart(makeMesh('reactor_pressure_dial', dialBodyGeo, matBrass));
    dialBody.position.set(0, L.baseH + 0.16 * S, 0.648 * S);
    animGroup.add(dialBody);
    dialBodyGeo.dispose();

    const matGauge = makeCanvasDecal('mat_reactor_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.78, Math.PI * 1.92);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.45);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('reactor_gauge_face', dialBody, matGauge, [L.rDial * 1.56, L.rDial * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 10. Asymmetric Side Telemetry Regulator & Articulated Valve Wheel (+X Side, Outside Sweep)
    const regColGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.075 * S, 0.56 * S], [0.095 * S, 0.58 * S], [0.095 * S, 0.62 * S], [0, 0.62 * S]
    ], 14);
    const regCol = markNamedPart(makeMesh('reactor_side_regulator', regColGeo, matHousing));
    regCol.position.set(0.66 * S, L.baseH - 0.01 * S, 0.24 * S);
    animGroup.add(regCol);
    regColGeo.dispose();

    const regBeacon = makeMesh(
        'reactor_regulator_beacon',
        makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0, seed: 3 }),
        matGlow,
        false
    );
    regBeacon.position.set(0.66 * S, L.baseH + 0.65 * S, 0.24 * S);
    animGroup.add(regBeacon);

    const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0.66 * S, L.baseH + 0.42 * S, 0.36 * S], {
        role: 'valve_wheel',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.020 * S, 8, 16);
    valvePivot.add(makeMesh('reactor_valve_rim', valveRimGeo, matValve));
    valveRimGeo.dispose();
    const spokeGeo = makeRoundedBox(L.rValve * 1.88, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    const sp1 = makeMesh('reactor_valve_spoke_1', spokeGeo, matValve);
    const sp2 = makeMesh('reactor_valve_spoke_2', spokeGeo, matValve);
    sp2.rotation.z = Math.PI * 0.5;
    valvePivot.add(sp1, sp2);
    spokeGeo.dispose();
    makeStrutBetween('reactor_valve_stem', [0.66 * S, L.baseH + 0.42 * S, 0.26 * S], [0.66 * S, L.baseH + 0.42 * S, 0.36 * S], 0.024 * S, matBrass, {
        embed: 0.015 * S, parent: animGroup
    });

    // 11. Rear (-Z) Heat-Exchanger Louvers, Stencil & Optional Coolant Manifolds
    const rearPlate = markNamedPart(makeMesh(
        'reactor_rear_service_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.34 * S, 0.08 * S, 0.014 * S, 1, 2.5)),
        matHousing
    ));
    rearPlate.position.set(0, L.baseH + 0.26 * S, -0.62 * S);
    animGroup.add(rearPlate);

    const matStencil = makeCanvasDecal('mat_reactor_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(16, 20, w - 32, 24);
        ctx2d.fillRect(16, h - 44, w - 32, 24);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CORAL-04', w * 0.5, h * 0.52, w * 0.80);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('CONVERGENCE', w * 0.5, h * 0.72, w * 0.80);
    }, { width: 256, height: 256, transparent: true });
    mountSurfaceDecal('reactor_rear_stencil', rearPlate, matStencil, [0.28 * S, 0.26 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const louverGeo = makeRoundedBox(0.28 * S, 0.026 * S, 0.06 * S, 0.006 * S, 1, 2.5);
    for (let lv = 0; lv < 4; lv++) {
        const louver = makeMesh(`reactor_rear_louver_${lv + 1}`, louverGeo, matBrass);
        louver.position.set(0, L.baseH + 0.50 * S + lv * 0.09 * S, -0.66 * S);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    if (hasSideManifolds) {
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const tubePts = [
                [sgn * 0.34 * S, L.capY + 0.02 * S, -0.20 * S],
                [sgn * 0.58 * S, L.capY - 0.14 * S, -0.34 * S],
                [sgn * 0.64 * S, L.coreY - 0.06 * S, -0.44 * S],
                [sgn * 0.42 * S, L.baseH + 0.18 * S, -0.50 * S]
            ];
            const manifold = markNamedPart(makeMesh(
                `reactor_coolant_manifold_${tag}`,
                makeTaperedTube(tubePts, [0.036 * S, 0.042 * S, 0.042 * S, 0.038 * S], 14, 10),
                matBrass
            ));
            animGroup.add(manifold);
        }
    }

    // 12. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_emitter', animGroup, [0, L.topEmitterY, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(basePlinth, { name: 'col_reactor_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([lowerStator, glassChamber, upperCap], { name: 'col_reactor_core', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });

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