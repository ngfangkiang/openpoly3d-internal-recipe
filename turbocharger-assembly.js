// Asset: turbocharger_assembly | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Sculpted twin-volute turbocharger assembly with spinning impeller/turbine shaft, wastegate actuator, and boost gauge.

export const meta = {
    id: 'turbocharger_assembly',
    name: 'Turbocharger Assembly',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['turbocharger', 'turbine', 'compressor', 'engine', 'machinery', 'automotive', 'industrial', 'factory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'billet_race', options: ['billet_race', 'factory_cast', 'titanium_track'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasWastegate: { type: 'boolean', group: 'structure', default: true },
        hasBoostGauge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Billet Race Spec',
            values: { colorway: 'billet_race', accentColor: '', bladeCount: 8, hasWastegate: true, hasBoostGauge: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact OEM Core',
            values: { colorway: 'factory_cast', accentColor: '', bladeCount: 6, hasWastegate: false, hasBoostGauge: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Pro 12-Blade Dyno Rig',
            values: { colorway: 'titanium_track', accentColor: '', bladeCount: 12, hasWastegate: true, hasBoostGauge: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Dyno Boost Run',
            values: { colorway: 'billet_race', accentColor: '#00E5FF', bladeCount: 8, hasWastegate: true, hasBoostGauge: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Track Wastegate Spec',
            values: { colorway: 'titanium_track', accentColor: '#FF9E2C', bladeCount: 10, hasWastegate: true, hasBoostGauge: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'intercooler_manifold_unit',
        'dyno_test_bench',
        'exhaust_header_assembly',
        'high_pressure_fuel_pump'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['billet_race', 'factory_cast', 'titanium_track'], 'billet_race');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 6, 12, 8);
    const hasWastegate = options.hasWastegate !== undefined ? Boolean(options.hasWastegate) : true;
    const hasBoostGauge = options.hasBoostGauge !== undefined ? Boolean(options.hasBoostGauge) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasWastegate, hasBoostGauge, nightMode, scale: S });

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
        billet_race: {
            compressor: '#C8D3DF',
            turbine: '#463E3B',
            chra: '#38404A',
            impeller: '#E2ECF5',
            anodized: '#C93B4B',
            brass: '#D4A24C',
            base: '#242931',
            rubber: '#1F2329',
            glow: '#FF6B2B'
        },
        factory_cast: {
            compressor: '#9BA6B2',
            turbine: '#4F443E',
            chra: '#3B424C',
            impeller: '#C4D0DC',
            anodized: '#2F6FD6',
            brass: '#C99640',
            base: '#2A2F38',
            rubber: '#20242A',
            glow: '#FF9E2C'
        },
        titanium_track: {
            compressor: '#AEB8C6',
            turbine: '#5A4A42',
            chra: '#2F3640',
            impeller: '#DCE6F2',
            anodized: '#2E7D6B',
            brass: '#D8AD58',
            base: '#22262E',
            rubber: '#1C2026',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.billet_race;
    const accentHex = resolveHex(accentColor, pal.anodized);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        padW: 1.06 * S,
        padH: 0.055 * S,
        padD: 0.94 * S,
        plinthW: 0.94 * S,
        plinthH: 0.11 * S,
        plinthD: 0.82 * S,
        deckY: 0.165 * S,
        axleY: 0.62 * S,
        compZ: 0.22 * S,
        turbZ: -0.22 * S,
        rChra: 0.135 * S,
        rIntakeOuter: 0.185 * S,
        rIntakeInner: 0.145 * S,
        rImpeller: 0.132 * S,
        rTurbineWheel: 0.122 * S,
        rShaft: 0.028 * S,
        rCanister: 0.088 * S,
        rGaugeFace: 0.074 * S,
        outletX: 0.34 * S,
        outletY: 0.92 * S,
        exhaustInX: -0.34 * S,
        exhaustInY: 0.38 * S,
        bladeCount,
        hasWastegate,
        hasBoostGauge
    });

    const matRubber = makeMat('mat_turbo_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matBase = makeMat('mat_turbo_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.72,
        metalness: 0.18,
        hdrMetalness: 0.35
    });
    const matChra = makeMat('mat_turbo_chra', 'metal_hardware', {
        color: pal.chra,
        roughness: 0.44,
        metalness: 0.46,
        hdrMetalness: 0.78,
        microKind: 'panel_lines'
    });
    const matTurbine = makeMat('mat_turbo_turbine', 'metal_hardware', {
        color: pal.turbine,
        roughness: 0.48,
        metalness: 0.44,
        hdrMetalness: 0.76,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCompressor = makeMat('mat_turbo_compressor', 'primary_surface', {
        color: pal.compressor,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matAnodized = makeMat('mat_turbo_anodized', 'cloth_accent', {
        color: accentHex,
        roughness: 0.28,
        metalness: 0.52,
        hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_turbo_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matImpeller = makeMat('mat_turbo_impeller', 'metal_hardware', {
        color: pal.impeller,
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matTurbineBlade = makeMat('mat_turbo_turbine_blade', 'metal_hardware', {
        color: '#8C7A6B',
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_z'
    });
    const matBraided = makeMat('mat_turbo_braided', 'metal_hardware', {
        color: '#9BA5B0',
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.84,
        microKind: 'knurled_grip'
    });
    const matGlow = makeMat('mat_turbo_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.billet_race;
        const aHex = rHex(applied.accentColor, p.anodized);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turbo_compressor) matByName.mat_turbo_compressor.color.set(p.compressor);
        if (matByName.mat_turbo_turbine) matByName.mat_turbo_turbine.color.set(p.turbine);
        if (matByName.mat_turbo_chra) matByName.mat_turbo_chra.color.set(p.chra);
        if (matByName.mat_turbo_impeller) matByName.mat_turbo_impeller.color.set(p.impeller);
        if (matByName.mat_turbo_anodized) matByName.mat_turbo_anodized.color.set(aHex);
        if (matByName.mat_turbo_brass) matByName.mat_turbo_brass.color.set(p.brass);
        if (matByName.mat_turbo_base) matByName.mat_turbo_base.color.set(p.base);
        if (matByName.mat_turbo_beacon) {
            matByName.mat_turbo_beacon.color.set(gHex);
            setDayEmissive(matByName.mat_turbo_beacon, gHex, 0.28);
            setNightEmissive(matByName.mat_turbo_beacon, gHex, 1.55);
        }
    });

    // 1. Grounded Rubber Damping Pad & Cast-Iron Dyno Plinth
    const rubberPad = markNamedPart(makeMesh('turbo_rubber_pad', makeRoundedBox(L.padW, L.padH, L.padD, 0.018 * S, 2, 2.5), matRubber));
    rubberPad.position.set(0, L.padH * 0.5, 0);
    animGroup.add(rubberPad);

    const plinth = markNamedPart(makeMesh('turbo_cast_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, 2.55)), matBase));
    plinth.position.set(0, L.padH + L.plinthH * 0.5 - 0.004 * S, 0);
    animGroup.add(plinth);

    const anchorBoltGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.028 * S, 0.014 * S], [0.022 * S, 0.014 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`turbo_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrass);
            bolt.position.set(sx * (L.plinthW * 0.42), L.deckY - 0.008 * S, sz * (L.plinthD * 0.40));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    const matPlate = makeCanvasDecal('mat_turbo_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E6EEF8';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TURBO-X  T4-68MM', w * 0.5, h * 0.46, w - 44);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('MAX 2.4 BAR · OIL COOLED', w * 0.5, h * 0.78, w - 44);
    }, { width: 512, height: 192, roughness: 0.35, metalness: 0.42 });
    mountSurfaceDecal('turbo_spec_plate', plinth, matPlate, [0.38 * S, 0.082 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Twin Cradle Supports (embed into plinth and CHRA / exhaust flange)
    const cradlePts = [
        [-0.14 * S, 0], [0.14 * S, 0], [0.11 * S, 0.36 * S], [0.06 * S, 0.39 * S],
        [-0.06 * S, 0.39 * S], [-0.11 * S, 0.36 * S]
    ];
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.07 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }));
    for (const [tag, zPos] of [['front', 0.07 * S], ['rear', -0.09 * S]]) {
        const cradle = markNamedPart(makeMesh(`turbo_cradle_${tag}`, cradleGeo, matChra));
        cradle.position.set(0, L.deckY - 0.015 * S, zPos);
        animGroup.add(cradle);
    }
    cradleGeo.dispose();

    // 2. Center Housing Rotating Assembly (CHRA) along Z-axis
    const chraGeo = makeLatheProfile([
        [0, -0.18 * S],
        [0.148 * S, -0.18 * S],
        [0.148 * S, -0.145 * S],
        [0.128 * S, -0.135 * S],
        [0.128 * S, -0.095 * S],
        [0.146 * S, -0.088 * S],
        [0.146 * S, -0.065 * S],
        [0.125 * S, -0.058 * S],
        [0.125 * S, 0.058 * S],
        [0.146 * S, 0.065 * S],
        [0.146 * S, 0.088 * S],
        [0.128 * S, 0.095 * S],
        [0.128 * S, 0.135 * S],
        [0.152 * S, 0.145 * S],
        [0.152 * S, 0.18 * S],
        [0, 0.18 * S]
    ], 20);
    chraGeo.rotateX(Math.PI * 0.5);
    const chraMesh = markNamedPart(makeMesh('turbo_chra_core', chraGeo, matChra));
    chraMesh.position.set(0, L.axleY, 0);
    animGroup.add(chraMesh);

    // Oil Feed Top Boss, AN Fitting & Braided Oil Line
    const oilBoss = makeMesh('turbo_oil_feed_boss', makeRoundedBox(0.09 * S, 0.065 * S, 0.09 * S, 0.014 * S, 1, 2.5), matChra);
    oilBoss.position.set(0, L.axleY + L.rChra + 0.012 * S, 0);
    animGroup.add(oilBoss);

    const anFitGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.026 * S, 0.024 * S], [0.018 * S, 0.028 * S], [0.018 * S, 0.052 * S], [0, 0.052 * S]
    ], 6);
    const oilFit = makeMesh('turbo_oil_an_fitting', anFitGeo, matAnodized);
    oilFit.position.set(0, L.axleY + L.rChra + 0.036 * S, 0);
    animGroup.add(oilFit);
    anFitGeo.dispose();

    const oilLinePts = [
        [0, L.axleY + L.rChra + 0.075 * S, 0],
        [-0.08 * S, L.axleY + L.rChra + 0.15 * S, 0.02 * S],
        [-0.24 * S, L.axleY + 0.14 * S, 0.06 * S],
        [-0.32 * S, L.deckY + 0.14 * S, 0.14 * S],
        [-0.32 * S, L.deckY - 0.01 * S, 0.14 * S]
    ];
    const oilLine = markNamedPart(makeMesh('turbo_braided_oil_line', makeTaperedTube(oilLinePts, 0.017 * S, 20, 8), matBraided));
    animGroup.add(oilLine);

    const oilReturnBlock = makeMesh('turbo_oil_drain_flange', makeRoundedBox(0.11 * S, 0.08 * S, 0.11 * S, 0.014 * S, 1, 2.5), matBrass);
    oilReturnBlock.position.set(0, L.axleY - L.rChra - 0.02 * S, 0);
    animGroup.add(oilReturnBlock);

    // Dual Machined V-Band Clamps with T-Bolt Latches
    const vBandGeo = makeLatheProfile([
        [0.148 * S, -0.026 * S], [0.172 * S, -0.022 * S], [0.172 * S, 0.022 * S],
        [0.148 * S, 0.026 * S], [0.148 * S, -0.026 * S]
    ], 22);
    vBandGeo.rotateX(Math.PI * 0.5);
    const latchGeo = makeRoundedBox(0.055 * S, 0.034 * S, 0.044 * S, 0.008 * S, 1, 2.5);
    for (const [tag, zClamp] of [['comp', 0.145 * S], ['turb', -0.145 * S]]) {
        const vBand = markNamedPart(makeMesh(`turbo_vband_${tag}`, vBandGeo, matBrass));
        vBand.position.set(0, L.axleY, zClamp);
        animGroup.add(vBand);
        const latch = makeMesh(`turbo_vband_latch_${tag}`, latchGeo, matAnodized);
        latch.position.set(0.174 * S, L.axleY + 0.04 * S, zClamp);
        animGroup.add(latch);
    }
    vBandGeo.dispose();
    latchGeo.dispose();

    // 3. Cold Side: Compressor Snail Volute Housing (+Z)
    const compScrollPts = [];
    const compScrollRadii = [];
    const scrollSteps = 18;
    for (let i = 0; i <= scrollSteps; i++) {
        const t = i / scrollSteps;
        const ang = -0.35 * Math.PI + t * 1.65 * Math.PI;
        const rOrbit = (0.165 + 0.105 * t) * S;
        const rTube = (0.052 + 0.068 * t) * S;
        compScrollPts.push([
            Math.cos(ang) * rOrbit,
            L.axleY + Math.sin(ang) * rOrbit,
            L.compZ
        ]);
        compScrollRadii.push(rTube);
    }
    compScrollPts.push(
        [0.19 * S, L.axleY + 0.285 * S, L.compZ],
        [L.outletX, L.outletY, L.compZ]
    );
    compScrollRadii.push(0.115 * S, 0.102 * S);

    const compVolute = markNamedPart(makeMesh(
        'turbo_compressor_volute',
        makeTaperedTube(compScrollPts, compScrollRadii, 28, 14, { capEnds: true }),
        matCompressor
    ));
    animGroup.add(compVolute);

    // Compressor Backplate Disc closing the volute cleanly against CHRA
    const compBackGeo = makeLatheProfile([
        [0, -0.025 * S], [0.22 * S, -0.025 * S], [0.22 * S, 0.025 * S], [0, 0.025 * S]
    ], 22);
    compBackGeo.rotateX(Math.PI * 0.5);
    const compBack = makeMesh('turbo_compressor_backplate', compBackGeo, matCompressor);
    compBack.position.set(0, L.axleY, L.compZ - 0.055 * S);
    animGroup.add(compBack);
    compBackGeo.dispose();

    // Compressor Hollow Bellmouth Intake (+Z, reveals spinning impeller)
    const intakeGeo = makeLatheProfile([
        [L.rIntakeInner, 0.0],
        [L.rIntakeOuter + 0.032 * S, 0.0],
        [L.rIntakeOuter + 0.028 * S, 0.075 * S],
        [L.rIntakeOuter + 0.008 * S, 0.145 * S],
        [L.rIntakeOuter + 0.022 * S, 0.175 * S],
        [L.rIntakeOuter + 0.012 * S, 0.195 * S],
        [L.rIntakeInner + 0.012 * S, 0.195 * S],
        [L.rIntakeInner, 0.165 * S],
        [L.rIntakeInner, 0.0]
    ], 24);
    intakeGeo.rotateX(Math.PI * 0.5);
    const compIntake = markNamedPart(makeMesh('turbo_compressor_intake', intakeGeo, matCompressor));
    compIntake.position.set(0, L.axleY, L.compZ + 0.02 * S);
    animGroup.add(compIntake);
    intakeGeo.dispose();

    // Anodized Anti-Surge Intake Trim Ring
    const intakeTrimGeo = makeLatheProfile([
        [L.rIntakeInner + 0.006 * S, 0],
        [L.rIntakeOuter + 0.024 * S, 0],
        [L.rIntakeOuter + 0.024 * S, 0.022 * S],
        [L.rIntakeInner + 0.006 * S, 0.022 * S],
        [L.rIntakeInner + 0.006 * S, 0]
    ], 24);
    intakeTrimGeo.rotateX(Math.PI * 0.5);
    const intakeTrim = makeMesh('turbo_intake_trim_ring', intakeTrimGeo, matAnodized);
    intakeTrim.position.set(0, L.axleY, L.compZ + 0.205 * S);
    animGroup.add(intakeTrim);
    intakeTrimGeo.dispose();

    // Charge-Air Outlet Collar & Coupler Bead (port_a)
    const outletGeo = makeLatheProfile([
        [0.078 * S, 0], [0.108 * S, 0], [0.108 * S, 0.08 * S],
        [0.118 * S, 0.092 * S], [0.108 * S, 0.105 * S], [0.078 * S, 0.105 * S], [0.078 * S, 0]
    ], 18);
    const outletNozzle = markNamedPart(makeMesh('turbo_charge_outlet', outletGeo, matCompressor));
    outletNozzle.rotation.z = -Math.PI * 0.42;
    outletNozzle.position.set(L.outletX - 0.02 * S, L.outletY - 0.01 * S, L.compZ);
    animGroup.add(outletNozzle);
    outletGeo.dispose();

    // 4. Hot Side: Cast-Iron Turbine Snail Volute Housing (-Z)
    const turbScrollPts = [];
    const turbScrollRadii = [];
    for (let i = 0; i <= scrollSteps; i++) {
        const t = i / scrollSteps;
        const ang = 0.65 * Math.PI + t * 1.55 * Math.PI;
        const rOrbit = (0.155 + 0.092 * t) * S;
        const rTube = (0.048 + 0.056 * t) * S;
        turbScrollPts.push([
            Math.cos(ang) * rOrbit,
            L.axleY + Math.sin(ang) * rOrbit,
            L.turbZ
        ]);
        turbScrollRadii.push(rTube);
    }
    turbScrollPts.push(
        [-0.24 * S, L.axleY - 0.19 * S, L.turbZ],
        [L.exhaustInX, L.exhaustInY, L.turbZ]
    );
    turbScrollRadii.push(0.095 * S, 0.086 * S);

    const turbVolute = markNamedPart(makeMesh(
        'turbo_turbine_volute',
        makeTaperedTube(turbScrollPts, turbScrollRadii, 26, 14, { capEnds: true }),
        matTurbine
    ));
    animGroup.add(turbVolute);

    const turbBackGeo = makeLatheProfile([
        [0, -0.024 * S], [0.205 * S, -0.024 * S], [0.205 * S, 0.024 * S], [0, 0.024 * S]
    ], 20);
    turbBackGeo.rotateX(Math.PI * 0.5);
    const turbBack = makeMesh('turbo_turbine_backplate', turbBackGeo, matTurbine);
    turbBack.position.set(0, L.axleY, L.turbZ + 0.052 * S);
    animGroup.add(turbBack);
    turbBackGeo.dispose();

    // Rear Exhaust Downpipe V-Band Outlet (-Z, reveals spinning turbine wheel)
    const downpipeGeo = makeLatheProfile([
        [0.128 * S, 0],
        [0.172 * S, 0],
        [0.168 * S, 0.11 * S],
        [0.184 * S, 0.125 * S],
        [0.184 * S, 0.155 * S],
        [0.132 * S, 0.155 * S],
        [0.128 * S, 0]
    ], 22);
    downpipeGeo.rotateX(-Math.PI * 0.5);
    const downpipeCollar = markNamedPart(makeMesh('turbo_exhaust_outlet', downpipeGeo, matTurbine));
    downpipeCollar.position.set(0, L.axleY, L.turbZ - 0.02 * S);
    animGroup.add(downpipeCollar);
    downpipeGeo.dispose();

    // T4 Exhaust Inlet Flange + 4 Studs & Cradle Strut
    const t4Flange = markNamedPart(makeMesh(
        'turbo_t4_exhaust_flange',
        bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.21 * S, 0.19 * S, 0.010 * S, 1, 2.5)),
        matTurbine
    ));
    t4Flange.position.set(L.exhaustInX - 0.02 * S, L.exhaustInY, L.turbZ);
    animGroup.add(t4Flange);

    const studGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.042 * S], [0, 0.042 * S]], 6);
    studGeo.rotateZ(Math.PI * 0.5);
    for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const stud = makeMesh(`turbo_t4_stud_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'r'}`, studGeo, matBrass);
            stud.position.set(L.exhaustInX - 0.036 * S, L.exhaustInY + sy * 0.072 * S, L.turbZ + sz * 0.062 * S);
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    animGroup.add(makeStrutBetween(
        'turbo_exhaust_support_strut',
        [L.exhaustInX + 0.04 * S, L.exhaustInY - 0.06 * S, L.turbZ],
        [L.exhaustInX + 0.08 * S, L.deckY - 0.01 * S, L.turbZ],
        [0.024 * S, 0.03 * S],
        matChra,
        { embed: 0.02 * S }
    ));

    // 5. Concentric Spinning Rotor Assembly (rotor_pivot centered at [0, L.axleY, 0], Z-axis)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
        role: 'turbine_rotor',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const shaftGeo = makeLatheProfile([
        [0, -0.35 * S], [0.022 * S, -0.35 * S], [0.036 * S, -0.31 * S],
        [0.044 * S, -0.20 * S], [L.rShaft, -0.18 * S], [L.rShaft, 0.18 * S],
        [0.048 * S, 0.21 * S], [0.038 * S, 0.34 * S], [0.018 * S, 0.385 * S], [0, 0.395 * S]
    ], 14);
    shaftGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('turbo_rotor_shaft', shaftGeo, matImpeller)));
    shaftGeo.dispose();

    const compBladePts = [
        [0.026 * S, -0.045 * S],
        [L.rImpeller, -0.045 * S],
        [L.rImpeller * 0.94, 0.028 * S],
        [0.046 * S, 0.062 * S],
        [0.024 * S, 0.052 * S]
    ];
    const compBladeGeo = makeBeveledExtrude(compBladePts, 0.009 * S, 0.0025 * S, { axis: 'z', bevelSegments: 1 });
    compBladeGeo.rotateX(Math.PI * 0.5);
    compBladeGeo.rotateY(0.48);

    for (let i = 0; i < L.bladeCount; i++) {
        const ang = (i / L.bladeCount) * Math.PI * 2;
        const bHolder = new THREE.Group();
        bHolder.name = `turbo_impeller_slot_${i + 1}`;
        bHolder.rotation.z = ang;
        bHolder.position.set(0, 0, L.compZ + 0.065 * S);
        const blade = makeMesh(`turbo_impeller_blade_${i + 1}`, compBladeGeo, matImpeller);
        bHolder.add(blade);
        rotorPivot.add(bHolder);
    }
    compBladeGeo.dispose();

    const turbBladePts = [
        [0.024 * S, -0.042 * S],
        [L.rTurbineWheel, -0.038 * S],
        [L.rTurbineWheel * 0.90, 0.036 * S],
        [0.038 * S, 0.054 * S],
        [0.022 * S, 0.044 * S]
    ];
    const turbBladeGeo = makeBeveledExtrude(turbBladePts, 0.009 * S, 0.0025 * S, { axis: 'z', bevelSegments: 1 });
    turbBladeGeo.rotateX(Math.PI * 0.5);
    turbBladeGeo.rotateY(-0.55);

    for (let i = 0; i < L.bladeCount; i++) {
        const ang = (i / L.bladeCount) * Math.PI * 2;
        const tHolder = new THREE.Group();
        tHolder.name = `turbo_turbine_slot_${i + 1}`;
        tHolder.rotation.z = ang;
        tHolder.position.set(0, 0, L.turbZ - 0.058 * S);
        const blade = makeMesh(`turbo_turbine_blade_${i + 1}`, turbBladeGeo, matTurbineBlade);
        tHolder.add(blade);
        rotorPivot.add(tHolder);
    }
    turbBladeGeo.dispose();

    // 6. Optional External Wastegate Actuator & Hinged Linkage (Structure Knob)
    let wastegateGroup = null;
    if (L.hasWastegate) {
        wastegateGroup = new THREE.Group();
        wastegateGroup.name = 'turbo_wastegate_assembly';
        animGroup.add(wastegateGroup);

        const canX = 0.28 * S;
        const canY = L.axleY - 0.14 * S;
        const canZ = L.compZ - 0.02 * S;

        const bracket = makeMesh('turbo_wastegate_bracket', makeRoundedBox(0.14 * S, 0.032 * S, 0.09 * S, 0.006 * S, 1, 2.5), matChra);
        bracket.position.set(canX - 0.06 * S, canY + 0.035 * S, canZ);
        wastegateGroup.add(bracket);

        const canisterGeo = makeLatheProfile([
            [0, -0.08 * S], [0.068 * S, -0.08 * S], [L.rCanister, -0.058 * S],
            [L.rCanister, -0.006 * S], [L.rCanister + 0.012 * S, 0], [L.rCanister, 0.008 * S],
            [L.rCanister * 0.94, 0.065 * S], [0.042 * S, 0.082 * S], [0, 0.082 * S]
        ], 18);
        canisterGeo.rotateX(Math.PI * 0.5);
        const canister = markNamedPart(makeMesh('turbo_wastegate_canister', canisterGeo, matAnodized));
        canister.position.set(canX, canY, canZ);
        wastegateGroup.add(canister);
        canisterGeo.dispose();

        const vacNippleGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.035 * S], [0, 0.035 * S]], 8);
        vacNippleGeo.rotateX(Math.PI * 0.5);
        const vacNipple = makeMesh('turbo_wastegate_nipple', vacNippleGeo, matBrass);
        vacNipple.position.set(canX, canY, canZ + 0.075 * S);
        wastegateGroup.add(vacNipple);
        vacNippleGeo.dispose();

        const vacHosePts = [
            [canX, canY, canZ + 0.105 * S],
            [canX + 0.05 * S, canY + 0.12 * S, canZ + 0.12 * S],
            [0.24 * S, L.axleY + 0.14 * S, L.compZ + 0.04 * S]
        ];
        wastegateGroup.add(makeMesh('turbo_wastegate_hose', makeTaperedTube(vacHosePts, 0.011 * S, 14, 8), matRubber));

        const wgPivot = markNamedPart(mountPivotAtLocal('wastegate_pivot', wastegateGroup, [0.21 * S, L.axleY - 0.14 * S, L.turbZ], {
            role: 'wastegate_crank',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-18, 18] }
        }));
        const wgOffset = makeOffsetGroup(wgPivot, 'wastegate_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
        const crankArm = makeMesh('turbo_wastegate_crank', makeRoundedBox(0.085 * S, 0.026 * S, 0.028 * S, 0.006 * S, 1, 2.5), matBrass);
        crankArm.position.set(0.035 * S, 0, 0);
        wgOffset.add(crankArm);

        wastegateGroup.add(makeStrutBetween(
            'turbo_wastegate_rod',
            [canX, canY, canZ - 0.07 * S],
            [0.255 * S, L.axleY - 0.14 * S, L.turbZ],
            0.011 * S,
            matBraided,
            { embed: 0.018 * S }
        ));
    }

    // 7. Optional Analog Boost Pressure Gauge & Status Beacon (Structure Knob)
    if (L.hasBoostGauge) {
        const gX = -0.34 * S;
        const gY = L.deckY + 0.24 * S;
        const gZ = 0.26 * S;

        animGroup.add(makeStrutBetween(
            'turbo_gauge_stand',
            [gX, L.deckY - 0.01 * S, gZ],
            [gX, gY - 0.05 * S, gZ],
            [0.024 * S, 0.018 * S],
            matChra,
            { embed: 0.015 * S }
        ));

        const gaugeGeo = makeLatheProfile([
            [0, -0.048 * S], [0.082 * S, -0.048 * S], [0.088 * S, -0.036 * S],
            [0.088 * S, 0.034 * S], [0.078 * S, 0.044 * S], [0, 0.044 * S]
        ], 20);
        gaugeGeo.rotateX(Math.PI * 0.5);
        const gaugeHousing = markNamedPart(makeMesh('turbo_boost_gauge_body', gaugeGeo, matChra));
        gaugeHousing.position.set(gX, gY, gZ);
        animGroup.add(gaugeHousing);
        gaugeGeo.dispose();

        const bezelGeo = makeLatheProfile([
            [L.rGaugeFace, 0], [0.088 * S, 0], [0.088 * S, 0.018 * S],
            [L.rGaugeFace, 0.018 * S], [L.rGaugeFace, 0]
        ], 20);
        bezelGeo.rotateX(Math.PI * 0.5);
        const bezel = makeMesh('turbo_boost_gauge_bezel', bezelGeo, matBrass);
        bezel.position.set(gX, gY, gZ + 0.034 * S);
        animGroup.add(bezel);
        bezelGeo.dispose();

        const matBoostDial = makeCanvasDecal('mat_turbo_boost_dial', (ctx2d, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            const r = w * 0.45;
            ctx2d.fillStyle = '#141820';
            ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
            ctx2d.strokeStyle = '#DCE6F2';
            ctx2d.lineWidth = 6;
            for (let t = 0; t <= 8; t++) {
                const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
                ctx2d.beginPath();
                ctx2d.moveTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
                ctx2d.lineTo(cx + Math.cos(a) * r * 0.90, cy + Math.sin(a) * r * 0.90);
                ctx2d.stroke();
            }
            ctx2d.fillStyle = '#E6EEF8';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', cx, cy + r * 0.52, w * 0.45);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.55, cy - r * 0.45); ctx2d.stroke();
            ctx2d.fillStyle = '#DCE6F2';
            ctx2d.beginPath(); ctx2d.arc(cx, cy, 10, 0, Math.PI * 2); ctx2d.fill();
        }, {
            width: 256,
            height: 256,
            clipCircle: true,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.35,
            nightUseAccent: true
        });
        const dialD = L.rGaugeFace * 2 * 0.90;
        mountSurfaceDecal('turbo_boost_dial_decal', gaugeHousing, matBoostDial, [dialD, dialD], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const sensorLinePts = [
            [gX, gY - 0.02 * S, gZ - 0.04 * S],
            [gX + 0.08 * S, gY + 0.08 * S, L.compZ - 0.02 * S],
            [-0.18 * S, L.axleY - 0.08 * S, L.compZ]
        ];
        animGroup.add(makeMesh('turbo_boost_sensor_line', makeTaperedTube(sensorLinePts, 0.009 * S, 14, 8), matRubber));
    }

    // Localized Thermal / Boost Telemetry Beacon on Top-Rear Plinth Corner (<= 10% Emissive Rule)
    const beaconPedGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, 0.042 * S], [0, 0.042 * S]], 12);
    const beaconPed = makeMesh('turbo_beacon_collar', beaconPedGeo, matChra);
    beaconPed.position.set(0.35 * S, L.deckY - 0.008 * S, -0.28 * S);
    animGroup.add(beaconPed);
    beaconPedGeo.dispose();

    const beaconLamp = markNamedPart(makeMesh('turbo_status_beacon', new THREE.SphereGeometry(0.034 * S, 12, 10), matGlow, false));
    beaconLamp.position.set(0.35 * S, L.deckY + 0.048 * S, -0.28 * S);
    animGroup.add(beaconLamp);

    // 8. Standard Pipe Port Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.outletX + 0.06 * S, L.outletY + 0.02 * S, L.compZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.axleY, L.turbZ - 0.175 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([rubberPad, plinth], { name: 'col_turbo_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([chraMesh, compVolute, turbVolute, compIntake, downpipeCollar], { name: 'col_turbo_housing', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (wastegateGroup) {
        addAutoCollider(wastegateGroup, { name: 'col_turbo_wastegate', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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