// Asset: v8_engine_block | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// 90-degree V8 engine block with concentric crank fan, cogged drive pulley, headers, and interchangeable induction.

export const meta = {
    id: 'v8_engine_block',
    name: 'V8 Engine Block',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['v8', 'engine', 'motor', 'automotive', 'machinery', 'factory', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'muscle_red', options: ['muscle_red', 'billet_chrome', 'cobalt_race'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        superchargerStyle: { type: 'select', group: 'structure', default: 'blower', options: ['blower', 'velocity_stacks', 'clean_manifold'] },
        hasExhaustHeaders: { type: 'boolean', group: 'structure', default: true },
        fanBlades: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Blown Muscle V8',
            values: { colorway: 'muscle_red', accentColor: '', superchargerStyle: 'blower', hasExhaustHeaders: true, fanBlades: 6, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Crate V8',
            values: { colorway: 'billet_chrome', accentColor: '', superchargerStyle: 'clean_manifold', hasExhaustHeaders: false, fanBlades: 4, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Drag Blower V8',
            values: { colorway: 'cobalt_race', accentColor: '', superchargerStyle: 'blower', hasExhaustHeaders: true, fanBlades: 8, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Dyno Run V8',
            values: { colorway: 'muscle_red', accentColor: '#FF9E2C', superchargerStyle: 'blower', hasExhaustHeaders: true, fanBlades: 6, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Billet Velocity Stack V8',
            values: { colorway: 'billet_chrome', accentColor: '#00E5FF', superchargerStyle: 'velocity_stacks', hasExhaustHeaders: true, fanBlades: 6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['hydraulic_engine_hoist', 'turbocharger_assembly', 'industrial_dyno_stand', 'pneumatic_impact_wrench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['muscle_red', 'billet_chrome', 'cobalt_race'], 'muscle_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const superchargerStyle = pick(options.superchargerStyle, ['blower', 'velocity_stacks', 'clean_manifold'], 'blower');
    const hasExhaustHeaders = options.hasExhaustHeaders !== undefined ? Boolean(options.hasExhaustHeaders) : true;
    const fanBlades = clampInt(options.fanBlades, 4, 8, 6);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, superchargerStyle, hasExhaustHeaders, fanBlades, nightMode, scale: S });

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
        muscle_red: { valve: '#C93B4B', block: '#3A414A', alloy: '#B8C4D0', chrome: '#DCE4EC', header: '#9AA6B4', stand: '#242932', glow: '#FF9E2C' },
        billet_chrome: { valve: '#2F3640', block: '#48505C', alloy: '#C6D0DA', chrome: '#E6EEF5', header: '#C8A878', stand: '#20242C', glow: '#00E5FF' },
        cobalt_race: { valve: '#2F6FD6', block: '#343B46', alloy: '#BCC6D2', chrome: '#E0E8F0', header: '#A4B0BE', stand: '#1E232B', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.muscle_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        standW: 0.88 * S,
        standH: 0.08 * S,
        standD: 1.02 * S,
        sumpY: 0.24 * S,
        sumpW: 0.44 * S,
        sumpH: 0.16 * S,
        sumpD: 0.78 * S,
        crankY: 0.44 * S,
        blockD: 0.84 * S,
        crankW: 0.44 * S,
        crankH: 0.24 * S,
        bankAngle: Math.PI * 0.25,
        bankLen: 0.34 * S,
        bankW: 0.24 * S,
        bankD: 0.80 * S,
        valleyY: 0.74 * S,
        frontCoverZ: 0.45 * S,
        frontDriveZ: 0.56 * S,
        upperPulleyY: superchargerStyle === 'blower' ? 0.90 * S : 0.68 * S,
        rCrankPulley: 0.125 * S,
        rUpperPulley: superchargerStyle === 'blower' ? 0.095 * S : 0.075 * S,
        rAltPulley: 0.055 * S,
        rFan: 0.20 * S,
        rFlywheel: 0.23 * S,
        rGauge: 0.068 * S,
        rearFlangeZ: -0.46 * S,
        altX: 0.30 * S,
        altY: 0.56 * S,
        portX: 0.52 * S,
        portY: 0.42 * S,
        portZ: -0.36 * S
    });

    const matStand = makeMat('mat_v8_stand', 'stone_mineral', {
        color: pal.stand, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matBelt = makeMat('mat_v8_belt', 'secondary_trim', {
        color: '#20242A', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matBlock = makeMat('mat_v8_block', 'metal_hardware', {
        color: pal.block, roughness: 0.56, metalness: 0.34, hdrMetalness: 0.65, microKind: 'panel_lines'
    });
    const matValve = makeMat('mat_v8_valve_cover', 'primary_surface', {
        color: pal.valve, roughness: 0.34, metalness: 0.24, hdrMetalness: 0.48, clearcoat: 0.35, clearcoatRoughness: 0.22
    });
    const matAlloy = makeMat('mat_v8_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matChrome = makeMat('mat_v8_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matHeader = makeMat('mat_v8_header', 'metal_hardware', {
        color: pal.header, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matPulley = makeMat('mat_v8_pulley', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matFan = makeMat('mat_v8_fan', 'secondary_trim', {
        color: '#2B313B', roughness: 0.42, metalness: 0.32, hdrMetalness: 0.60, aoAxis: 'radial_z'
    });
    const matGlow = makeMat('mat_v8_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.muscle_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_v8_valve_cover) matByName.mat_v8_valve_cover.color.set(p.valve);
        if (matByName.mat_v8_block) matByName.mat_v8_block.color.set(p.block);
        if (matByName.mat_v8_alloy) matByName.mat_v8_alloy.color.set(p.alloy);
        if (matByName.mat_v8_chrome) matByName.mat_v8_chrome.color.set(p.chrome);
        if (matByName.mat_v8_header) matByName.mat_v8_header.color.set(p.header);
        if (matByName.mat_v8_stand) matByName.mat_v8_stand.color.set(p.stand);
        if (matByName.mat_v8_beacon) {
            matByName.mat_v8_beacon.color.set(g);
            setDayEmissive(matByName.mat_v8_beacon, g, 0.28);
            setNightEmissive(matByName.mat_v8_beacon, g, 1.55);
        }
    });

    // ---- 1. Heavy Shop Cradle Stand & Finned Oil Sump ----
    const standRailGeo = makeRoundedBox(0.11 * S, L.standH, L.standD, 0.018 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`v8_stand_rail_${sx > 0 ? 'l' : 'r'}`, standRailGeo, matStand));
        rail.position.set(sx * (L.standW * 0.5 - 0.055 * S), L.standH * 0.5, 0);
        animGroup.add(rail);
    }
    standRailGeo.dispose();

    const crossBarGeo = makeRoundedBox(L.standW - 0.16 * S, 0.065 * S, 0.10 * S, 0.014 * S, 2, 2.5);
    for (const sz of [-0.42 * S, 0.42 * S]) {
        const bar = makeMesh(`v8_stand_cross_${sz > 0 ? 'f' : 'b'}`, crossBarGeo, matStand);
        bar.position.set(0, L.standH * 0.52, sz);
        animGroup.add(bar);
    }
    crossBarGeo.dispose();

    const footBoltGeo = makeRoundedBox(0.045 * S, 0.026 * S, 0.045 * S, 0.008 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`v8_stand_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footBoltGeo, matChrome);
            bolt.position.set(sx * (L.standW * 0.5 - 0.055 * S), L.standH + 0.008 * S, sz * (L.standD * 0.42));
            animGroup.add(bolt);
            makeStrutBetween(
                `v8_mount_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.standW * 0.5 - 0.06 * S), L.standH * 0.75, sz * 0.28 * S],
                [sx * 0.20 * S, L.crankY - 0.04 * S, sz * 0.28 * S],
                [0.032 * S, 0.026 * S],
                matStand,
                { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }
    footBoltGeo.dispose();

    const oilPan = markNamedPart(makeMesh(
        'v8_oil_pan_sump',
        bakeConvexEdgeHighlight(makeRoundedBox(L.sumpW, L.sumpH, L.sumpD, 0.035 * S, 2, 2.4, 1.15)),
        matAlloy
    ));
    oilPan.position.set(0, L.sumpY, -0.02 * S);
    animGroup.add(oilPan);

    const sumpRibGeo = makeRoundedBox(L.sumpW + 0.03 * S, 0.018 * S, 0.04 * S, 0.005 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const rib = makeMesh(`v8_sump_rib_${i + 1}`, sumpRibGeo, matAlloy);
        rib.position.set(0, L.sumpY - 0.04 * S, (-0.24 + i * 0.16) * S);
        animGroup.add(rib);
    }
    sumpRibGeo.dispose();

    // Asymmetric oil filter canister on lower right (-X) flank
    const filterGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.062 * S, 0.02 * S], [0.062 * S, 0.14 * S], [0.050 * S, 0.16 * S], [0, 0.16 * S]
    ], lodSeg(12, 8));
    const oilFilter = markNamedPart(makeMesh('v8_oil_filter', filterGeo, matValve));
    oilFilter.position.set(-0.22 * S, L.sumpY + 0.06 * S, -0.14 * S);
    oilFilter.rotation.z = Math.PI * 0.62;
    animGroup.add(oilFilter);
    filterGeo.dispose();

    // ---- 2. Cast-Iron Crankcase & 90-Degree V8 Cylinder Banks ----
    const crankcase = markNamedPart(makeMesh(
        'v8_crankcase_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.crankW, L.crankH, L.blockD, 0.035 * S, 2, 2.5)),
        matBlock
    ));
    crankcase.position.set(0, L.crankY, 0);
    animGroup.add(crankcase);

    const cylZPositions = [-0.27 * S, -0.09 * S, 0.09 * S, 0.27 * S];
    const bankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bankW, L.bankLen, L.bankD, 0.028 * S, 2, 2.5));
    const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bankW + 0.03 * S, 0.10 * S, L.bankD + 0.02 * S, 0.022 * S, 2, 2.5));
    const valveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bankW + 0.01 * S, 0.105 * S, L.bankD - 0.02 * S, 0.030 * S, 2, 2.35, 0.90));
    const vRibGeo = makeRoundedBox(0.018 * S, 0.014 * S, L.bankD - 0.10 * S, 0.004 * S, 1, 2.6);
    const cylBulgeGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.076 * S, 0.02 * S], [0.076 * S, 0.22 * S], [0.072 * S, 0.24 * S], [0, 0.24 * S]
    ], lodSeg(12, 8));
    const acornGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.014 * S], [0.010 * S, 0.024 * S], [0, 0.026 * S]], 8);
    const plugGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.045 * S], [0.012 * S, 0.060 * S], [0, 0.062 * S]], 8);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bankGroup = makeGroup(`v8_bank_${side}_group`);
        bankGroup.position.set(sgn * 0.07 * S, L.crankY + 0.05 * S, 0);
        bankGroup.rotation.z = -sgn * L.bankAngle;
        animGroup.add(bankGroup);

        const bankBlock = markNamedPart(makeMesh(`v8_cylinder_bank_${side}`, bankGeo, matBlock));
        bankBlock.position.set(0, L.bankLen * 0.5, 0);
        bankGroup.add(bankBlock);

        for (const [idx, cz] of cylZPositions.entries()) {
            const barrel = makeMesh(`v8_cyl_barrel_${side}_${idx + 1}`, cylBulgeGeo, matBlock);
            barrel.position.set(sgn * (L.bankW * 0.44), 0.06 * S, cz);
            bankGroup.add(barrel);
        }

        const head = markNamedPart(makeMesh(`v8_cylinder_head_${side}`, headGeo, matAlloy));
        head.position.set(0, L.bankLen + 0.035 * S, 0);
        bankGroup.add(head);

        const valveCover = markNamedPart(makeMesh(`v8_valve_cover_${side}`, valveGeo, matValve));
        valveCover.position.set(0, L.bankLen + 0.13 * S, 0);
        bankGroup.add(valveCover);

        for (const rx of [-0.055 * S, 0, 0.055 * S]) {
            const vRib = makeMesh(`v8_valve_rib_${side}_${rx === 0 ? 'c' : rx > 0 ? 'o' : 'i'}`, vRibGeo, matChrome);
            vRib.position.set(rx, L.bankLen + 0.184 * S, 0);
            bankGroup.add(vRib);
        }

        for (const [idx, cz] of cylZPositions.entries()) {
            const bolt = makeMesh(`v8_valve_bolt_${side}_${idx + 1}`, acornGeo, matChrome);
            bolt.position.set(sgn * 0.088 * S, L.bankLen + 0.175 * S, cz);
            bankGroup.add(bolt);

            const plug = makeMesh(`v8_spark_plug_${side}_${idx + 1}`, plugGeo, matChrome);
            plug.position.set(sgn * (L.bankW * 0.52), L.bankLen + 0.035 * S, cz);
            plug.rotation.z = -sgn * Math.PI * 0.42;
            bankGroup.add(plug);
        }

        // Asymmetric oil filler cap on left valve cover (+X)
        if (side === 'l') {
            const capGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.042 * S, 0.015 * S], [0.042 * S, 0.036 * S], [0.034 * S, 0.042 * S], [0, 0.042 * S]], 10);
            const oilCap = markNamedPart(makeMesh('v8_oil_filler_cap', capGeo, matChrome));
            oilCap.position.set(0, L.bankLen + 0.18 * S, 0.24 * S);
            bankGroup.add(oilCap);
            capGeo.dispose();
        }
    }
    bankGeo.dispose();
    headGeo.dispose();
    valveGeo.dispose();
    vRibGeo.dispose();
    cylBulgeGeo.dispose();
    acornGeo.dispose();
    plugGeo.dispose();

    // Asymmetric oil dipstick tube on right side (-X)
    const dipTube = makeMesh(
        'v8_dipstick_tube',
        makeTaperedTube([
            [-0.20 * S, L.sumpY + 0.06 * S, 0.18 * S],
            [-0.31 * S, L.crankY + 0.10 * S, 0.20 * S],
            [-0.36 * S, L.crankY + 0.26 * S, 0.22 * S]
        ], [0.012 * S, 0.010 * S, 0.014 * S], 10, 8),
        matChrome
    );
    const dipHandle = makeMesh('v8_dipstick_handle', new THREE.TorusGeometry(0.026 * S, 0.007 * S, 6, 12), matPulley);
    dipHandle.position.set(-0.365 * S, L.crankY + 0.28 * S, 0.225 * S);
    animGroup.add(dipTube, dipHandle);

    // ---- 3. Intake Valley & Configurable Top Induction ----
    const intakePlenum = markNamedPart(makeMesh(
        'v8_intake_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.14 * S, 0.72 * S, 0.024 * S, 2, 2.5)),
        matAlloy
    ));
    intakePlenum.position.set(0, L.valleyY, 0);
    animGroup.add(intakePlenum);

    if (superchargerStyle === 'blower') {
        const blowerBody = markNamedPart(makeMesh(
            'v8_supercharger_blower',
            bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.20 * S, 0.60 * S, 0.032 * S, 2, 2.35)),
            matAlloy
        ));
        blowerBody.position.set(0, L.valleyY + 0.16 * S, 0.01 * S);
        animGroup.add(blowerBody);

        const blowerFinGeo = makeRoundedBox(0.37 * S, 0.016 * S, 0.52 * S, 0.004 * S, 1, 2.6);
        for (let i = 0; i < 4; i++) {
            const fin = makeMesh(`v8_blower_fin_${i + 1}`, blowerFinGeo, matChrome);
            fin.position.set(0, L.valleyY + 0.10 * S + i * 0.042 * S, 0.01 * S);
            animGroup.add(fin);
        }
        blowerFinGeo.dispose();

        const snoutGeo = makeLatheProfile([
            [0, 0], [0.078 * S, 0], [0.068 * S, 0.04 * S], [0.052 * S, 0.24 * S], [0.062 * S, 0.26 * S], [0, 0.26 * S]
        ], lodSeg(12, 8));
        snoutGeo.rotateX(Math.PI * 0.5);
        const blowerSnout = markNamedPart(makeMesh('v8_blower_snout', snoutGeo, matAlloy));
        blowerSnout.position.set(0, L.upperPulleyY, 0.28 * S);
        animGroup.add(blowerSnout);
        snoutGeo.dispose();

        const scoopBase = markNamedPart(makeMesh(
            'v8_air_scoop',
            bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.14 * S, 0.42 * S, 0.035 * S, 2, 2.25, 0.88)),
            matChrome
        ));
        scoopBase.position.set(0, L.valleyY + 0.31 * S, 0.06 * S);
        animGroup.add(scoopBase);

        const butterflyGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.028 * S], [0, 0.028 * S]], 12);
        butterflyGeo.rotateX(Math.PI * 0.5);
        for (const [idx, bx] of [-0.088 * S, 0, 0.088 * S].entries()) {
            const bfly = makeMesh(`v8_scoop_butterfly_${idx + 1}`, butterflyGeo, matValve);
            bfly.position.set(bx, L.valleyY + 0.31 * S, 0.26 * S);
            animGroup.add(bfly);
        }
        butterflyGeo.dispose();
    } else if (superchargerStyle === 'velocity_stacks') {
        const stackGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.034 * S, 0.14 * S], [0.052 * S, 0.19 * S], [0.056 * S, 0.20 * S],
            [0.046 * S, 0.20 * S], [0.030 * S, 0.15 * S], [0.026 * S, 0.02 * S], [0, 0.02 * S]
        ], lodSeg(14, 10));
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const fuelRail = makeMesh(`v8_fuel_rail_${side}`, makeRoundedBox(0.035 * S, 0.035 * S, 0.66 * S, 0.008 * S, 1, 2.5), matValve);
            fuelRail.position.set(sgn * 0.13 * S, L.valleyY + 0.08 * S, 0);
            animGroup.add(fuelRail);
            for (const [idx, cz] of cylZPositions.entries()) {
                const stack = makeMesh(`v8_velocity_stack_${side}_${idx + 1}`, stackGeo, matChrome);
                stack.position.set(sgn * 0.075 * S, L.valleyY + 0.06 * S, cz);
                stack.rotation.z = -sgn * 0.14;
                animGroup.add(stack);
            }
        }
        stackGeo.dispose();
    } else {
        const carbBase = makeMesh('v8_carb_riser', makeRoundedBox(0.24 * S, 0.09 * S, 0.24 * S, 0.02 * S, 2, 2.5), matAlloy);
        carbBase.position.set(0, L.valleyY + 0.10 * S, 0);
        const airCleanerGeo = makeLatheProfile([
            [0, 0], [0.19 * S, 0], [0.20 * S, 0.02 * S], [0.20 * S, 0.09 * S], [0.18 * S, 0.11 * S], [0, 0.11 * S]
        ], lodSeg(18, 12));
        const airCleaner = markNamedPart(makeMesh('v8_air_cleaner', airCleanerGeo, matChrome));
        airCleaner.position.set(0, L.valleyY + 0.13 * S, 0);
        const wingNut = makeMesh('v8_air_cleaner_nut', makeRoundedBox(0.06 * S, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.5), matValve);
        wingNut.position.set(0, L.valleyY + 0.245 * S, 0);
        animGroup.add(carbBase, airCleaner, wingNut);
        airCleanerGeo.dispose();
    }

    // ---- 4. Front Timing Cover, Gauge, Alternator & Rotary Drive ----
    const timingCover = markNamedPart(makeMesh(
        'v8_timing_cover',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.34 * S, 0.10 * S, 0.026 * S, 2, 2.4)),
        matAlloy
    ));
    timingCover.position.set(0, L.crankY + 0.08 * S, L.frontCoverZ);
    animGroup.add(timingCover);

    // Circular oil pressure gauge on front-right (-X) timing bracket
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.055 * S], [L.rGauge * 0.92, 0.062 * S], [0, 0.062 * S]
    ], lodSeg(16, 10));
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('v8_oil_pressure_gauge', gaugeBodyGeo, matChrome));
    gaugeBody.position.set(-0.24 * S, L.crankY + 0.20 * S, L.frontCoverZ - 0.01 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_v8_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6EEF5';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t < 7; t++) {
            const ang = Math.PI * 0.8 + (t / 6) * Math.PI * 1.4;
            ctx2d.strokeStyle = t >= 5 ? '#FF3B6B' : '#DCE4EC';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.30, h * 0.5 + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.39, h * 0.5 + Math.sin(ang) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.78, w * 0.55);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.30);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('v8_gauge_face', gaugeBody, matGaugeDial, [L.rGauge * 1.65, L.rGauge * 1.65], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric alternator on front-left (+X) bracket
    const altGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.082 * S, 0.02 * S], [0.082 * S, 0.14 * S], [0.068 * S, 0.16 * S], [0, 0.16 * S]
    ], lodSeg(14, 10));
    altGeo.rotateX(Math.PI * 0.5);
    const alternator = markNamedPart(makeMesh('v8_alternator', altGeo, matAlloy));
    alternator.position.set(L.altX, L.altY, L.frontCoverZ - 0.06 * S);
    animGroup.add(alternator);
    altGeo.dispose();

    makeStrutBetween('v8_alt_bracket', [0.14 * S, L.crankY + 0.12 * S, L.frontCoverZ], [L.altX, L.altY, L.frontCoverZ + 0.01 * S], 0.022 * S, matStand, { embed: 0.02 * S, parent: animGroup });

    const altPulleyGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rAltPulley, -0.024 * S], [L.rAltPulley * 0.86, -0.014 * S],
        [L.rAltPulley * 0.86, 0.014 * S], [L.rAltPulley, 0.024 * S], [0, 0.024 * S]
    ], 12);
    altPulleyGeo.rotateX(Math.PI * 0.5);
    const altPulley = makeMesh('v8_alt_pulley', altPulleyGeo, matPulley);
    altPulley.position.set(L.altX, L.altY, L.frontDriveZ);
    animGroup.add(altPulley);
    altPulleyGeo.dispose();

    // Primary Rotary Pivot: Crankshaft Pulley & Multi-Blade Cooling Fan
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.crankY, L.frontDriveZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const crankPulleyGeo = makeLatheProfile([
        [0, -0.038 * S], [L.rCrankPulley, -0.038 * S], [L.rCrankPulley * 0.86, -0.024 * S],
        [L.rCrankPulley * 0.86, 0.024 * S], [L.rCrankPulley, 0.038 * S], [0.055 * S, 0.042 * S],
        [0.055 * S, 0.088 * S], [0, 0.092 * S]
    ], lodSeg(16, 12));
    crankPulleyGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('v8_crank_pulley', crankPulleyGeo, matPulley)));
    crankPulleyGeo.dispose();

    const bladeGeo = makeRoundedBox(0.052 * S, L.rFan * 0.78, 0.012 * S, 0.004 * S, 1, 2.4, 1.25);
    for (let b = 0; b < fanBlades; b++) {
        const ang = (b / fanBlades) * Math.PI * 2;
        const bladeHolder = makeGroup(`v8_fan_blade_holder_${b + 1}`);
        bladeHolder.rotation.z = ang;
        const blade = makeMesh(`v8_fan_blade_${b + 1}`, bladeGeo, matFan);
        blade.position.set(0, L.rFan * 0.54, 0.068 * S);
        blade.rotation.y = 0.42;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // Secondary Rotary Pivot: Upper Cogged Supercharger / Water-Pump Drive Pulley
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.upperPulleyY, L.frontDriveZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -64, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogPulleyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(14, L.rUpperPulley, L.rUpperPulley * 0.84, 0.48),
        0.056 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('v8_upper_cog_pulley', cogPulleyGeo, matPulley)));
    cogPulleyGeo.dispose();

    const upperHubGeo = makeLatheProfile([[0, -0.036 * S], [0.038 * S, -0.036 * S], [0.038 * S, 0.042 * S], [0, 0.044 * S]], 10);
    upperHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('v8_upper_pulley_hub', upperHubGeo, matChrome));
    upperHubGeo.dispose();

    // Continuous Serpentine Drive Belt looping around crank, upper pulley, and alternator
    const beltPts = [
        [0, L.crankY - L.rCrankPulley * 0.92, L.frontDriveZ],
        [-L.rCrankPulley * 0.92, L.crankY, L.frontDriveZ],
        [-L.rUpperPulley * 0.92, L.upperPulleyY, L.frontDriveZ],
        [0, L.upperPulleyY + L.rUpperPulley * 0.92, L.frontDriveZ],
        [L.rUpperPulley * 0.90, L.upperPulleyY, L.frontDriveZ],
        [L.altX + L.rAltPulley * 0.90, L.altY + L.rAltPulley * 0.35, L.frontDriveZ],
        [L.altX + L.rAltPulley * 0.85, L.altY - L.rAltPulley * 0.55, L.frontDriveZ],
        [L.rCrankPulley * 0.88, L.crankY - L.rCrankPulley * 0.45, L.frontDriveZ]
    ];
    const driveBelt = markNamedPart(makeMesh(
        'v8_drive_belt',
        makeTaperedTube(beltPts, 0.016 * S, 24, 6, { closed: true, profile: 'strap', aspect: 2.2, normalHint: [0, 0, 1] }),
        matBelt
    ));
    animGroup.add(driveBelt);

    // ---- 5. Rear Bellhousing, Flywheel Gear, Starter & Telemetry Beacon (Back-3/4 Polish) ----
    const bellGeo = makeLatheProfile([
        [0, 0], [0.27 * S, 0], [0.28 * S, 0.04 * S], [0.26 * S, 0.10 * S], [0, 0.10 * S]
    ], lodSeg(16, 12));
    bellGeo.rotateX(Math.PI * 0.5);
    const bellhousing = markNamedPart(makeMesh('v8_rear_bellhousing', bellGeo, matBlock));
    bellhousing.position.set(0, L.crankY + 0.02 * S, L.rearFlangeZ - 0.02 * S);
    animGroup.add(bellhousing);
    bellGeo.dispose();

    const flywheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(20, L.rFlywheel, L.rFlywheel * 0.88, 0.45),
        0.04 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }
    ));
    const flywheel = markNamedPart(makeMesh('v8_rear_flywheel', flywheelGeo, matChrome));
    flywheel.position.set(0, L.crankY + 0.02 * S, L.rearFlangeZ - 0.045 * S);
    animGroup.add(flywheel);
    flywheelGeo.dispose();

    // Rear spec plate decal on bellhousing rear hub
    const matSpecBadge = makeCanvasDecal('mat_v8_spec_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E6EEF5';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('V8-500', w * 0.5, h * 0.48, w * 0.80);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('DYNO READY', w * 0.5, h * 0.78, w * 0.80);
    }, {
        width: 256, height: 128,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    mountSurfaceDecal('v8_rear_spec_plate', flywheel, matSpecBadge, [0.22 * S, 0.11 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric starter motor on lower-left (-X) rear flank
    const starterGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.062 * S, 0.02 * S], [0.062 * S, 0.22 * S], [0.046 * S, 0.24 * S], [0, 0.24 * S]
    ], lodSeg(12, 8));
    starterGeo.rotateX(Math.PI * 0.5);
    const starter = markNamedPart(makeMesh('v8_starter_motor', starterGeo, matStand));
    starter.position.set(-0.26 * S, L.crankY - 0.08 * S, L.rearFlangeZ + 0.04 * S);
    animGroup.add(starter);
    starterGeo.dispose();

    // Rear distributor tower + localized telemetry beacon (<= 10% emissive accent)
    const distGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.09 * S], [0.054 * S, 0.10 * S], [0.054 * S, 0.15 * S], [0, 0.15 * S]
    ], 10);
    const distributor = markNamedPart(makeMesh('v8_distributor_cap', distGeo, matValve));
    distributor.position.set(0, L.valleyY + 0.03 * S, -0.34 * S);
    animGroup.add(distributor);
    distGeo.dispose();

    const beaconPod = makeMesh('v8_telemetry_beacon', new THREE.SphereGeometry(0.034 * S, 10, 8), matGlow, false);
    beaconPod.position.set(0, L.valleyY + 0.195 * S, -0.34 * S);
    animGroup.add(beaconPod);

    // ---- 6. Optional 4-Into-1 Tubular Exhaust Headers ----
    if (hasExhaustHeaders) {
        const collectorGeo = makeLatheProfile([
            [0, 0], [0.058 * S, 0], [0.066 * S, 0.02 * S], [0.054 * S, 0.22 * S], [0.072 * S, 0.24 * S], [0, 0.24 * S]
        ], lodSeg(12, 8));
        collectorGeo.rotateX(-Math.PI * 0.5);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const collector = markNamedPart(makeMesh(`v8_exhaust_collector_${side}`, collectorGeo, matHeader));
            collector.position.set(sgn * L.portX, L.portY, L.portZ + 0.22 * S);
            animGroup.add(collector);

            for (const [idx, cz] of cylZPositions.entries()) {
                const runner = makeMesh(
                    `v8_exhaust_runner_${side}_${idx + 1}`,
                    makeTaperedTube([
                        [sgn * 0.29 * S, L.crankY + 0.22 * S, cz],
                        [sgn * 0.48 * S, L.crankY + 0.18 * S, cz - 0.04 * S],
                        [sgn * (L.portX + 0.02 * S), L.portY + 0.06 * S, cz - 0.12 * S],
                        [sgn * L.portX, L.portY, L.portZ + 0.16 * S]
                    ], 0.026 * S, 10, 8),
                    matHeader
                );
                animGroup.add(runner);
            }
        }
        collectorGeo.dispose();
    }

    // ---- 7. Standard Pipe Ports & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.portX, L.portY, L.portZ], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, L.portZ], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([crankcase, oilPan, timingCover, bellhousing], {
        name: 'col_v8_block_main', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider(animGroup, {
        name: 'col_v8_assembly_bounds', type: 'box', parentNode: animGroup, layer: 'mechanism'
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