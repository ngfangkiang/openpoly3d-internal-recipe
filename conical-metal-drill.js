// Asset: conical_metal_drill | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'conical_metal_drill',
    name: 'Conical Metal Drill',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'mining_drill'],
    sceneTags: ['drill', 'conical', 'metal', 'machinery', 'factory', 'industrial', 'mining', 'auger'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_steel', options: ['industrial_steel', 'hazard_yellow', 'deep_mining'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fluteCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        drillLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        hasDebrisGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Industrial Steel Drill',
            values: { colorway: 'industrial_steel', accentColor: '', fluteCount: 3, drillLength: 1.0, hasDebrisGuard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Dual-Flute Bore',
            values: { colorway: 'deep_mining', accentColor: '', fluteCount: 2, drillLength: 0.75, hasDebrisGuard: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 4-Flute Tunnel Auger',
            values: { colorway: 'hazard_yellow', accentColor: '', fluteCount: 4, drillLength: 1.35, hasDebrisGuard: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Shift Active Bore',
            values: { colorway: 'deep_mining', accentColor: '#00E5FF', fluteCount: 3, drillLength: 1.05, hasDebrisGuard: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Exposed Hazard Auger',
            values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', fluteCount: 4, drillLength: 1.15, hasDebrisGuard: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['industrial_hydraulic_press', 'mining_conveyor_hopper', 'heavy_rotary_compressor', 'factory_coolant_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_steel', 'hazard_yellow', 'deep_mining'], 'industrial_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fluteCount = clampInt(options.fluteCount, 2, 4, 3);
    const drillLength = clamp(options.drillLength, 0.75, 1.35, 1.0);
    const hasDebrisGuard = options.hasDebrisGuard !== undefined ? Boolean(options.hasDebrisGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, fluteCount, drillLength, hasDebrisGuard, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_steel: { housing: '#4A5462', iron: '#343B44', drill: '#C4CED8', carbide: '#3F4650', brass: '#D4A24C', base: '#262B33', glow: '#FF9E2C' },
        hazard_yellow: { housing: '#D99B26', iron: '#2F353E', drill: '#BFCAD4', carbide: '#3A404A', brass: '#E0B45A', base: '#23272F', glow: '#FF3B6B' },
        deep_mining: { housing: '#35505E', iron: '#2A313A', drill: '#B4C0CC', carbide: '#323842', brass: '#C89644', base: '#20242B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        fluteCount,
        drillLength,
        hasDebrisGuard,
        baseW: 1.18 * S,
        baseH: 0.16 * S,
        baseD: 1.12 * S,
        cradleW: 0.94 * S,
        cradleH: 0.24 * S,
        cradleD: 0.88 * S,
        housingW: 0.78 * S,
        housingH: 0.62 * S,
        housingD: 0.78 * S,
        housingZ: -0.22 * S,
        axleY: 0.68 * S,
        collarFrontZ: 0.34 * S,
        rotorZ: 0.38 * S,
        drillLen: 1.06 * drillLength * S,
        rConeBase: 0.255 * S,
        rConeMid: 0.088 * S,
        rCarbideBase: 0.082 * S,
        rCollar: 0.31 * S,
        rChuck: 0.285 * S,
        rFluteBase: 0.036 * S,
        rFluteTip: 0.011 * S,
        rGuardIn: 0.325 * S,
        rGuardOut: 0.365 * S,
        rGauge: 0.105 * S,
        portX: 0.56 * S,
        portY: 0.58 * S,
        portZ: -0.26 * S
    });

    const matBase = makeMat('mat_drill_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_drill_rubber', 'secondary_trim', {
        color: '#22262E', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matHousing = makeMat('mat_drill_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_drill_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
        weathering: roleProfile.weatheringPreset
    });
    const matDrillSteel = makeMat('mat_drill_steel', 'metal_hardware', {
        color: pal.drill, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matCarbide = makeMat('mat_drill_carbide', 'metal_hardware', {
        color: pal.carbide, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        aoAxis: 'radial_z'
    });
    const matBrassRotor = makeMat('mat_drill_brass_rotor', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matBrassStatic = makeMat('mat_drill_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_drill_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drill_housing) matByName.mat_drill_housing.color.set(p.housing);
        if (matByName.mat_drill_iron) matByName.mat_drill_iron.color.set(p.iron);
        if (matByName.mat_drill_steel) matByName.mat_drill_steel.color.set(p.drill);
        if (matByName.mat_drill_carbide) matByName.mat_drill_carbide.color.set(p.carbide);
        if (matByName.mat_drill_brass_rotor) matByName.mat_drill_brass_rotor.color.set(p.brass);
        if (matByName.mat_drill_brass) matByName.mat_drill_brass.color.set(p.brass);
        if (matByName.mat_drill_beacon) {
            matByName.mat_drill_beacon.color.set(g);
            setDayEmissive(matByName.mat_drill_beacon, g, 0.32);
            setNightEmissive(matByName.mat_drill_beacon, g, 1.55);
        }
    });

    // 1. Heavy Skid Base & Vibration Isolation Plinth
    const basePlinth = markNamedPart(makeMesh(
        'drill_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, 2.5)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, L.housingZ + 0.10 * S);
    animGroup.add(basePlinth);

    const footPadGeo = makeRoundedBox(0.22 * S, 0.05 * S, 0.24 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.056 * S, 0.038 * S, 0.056 * S, 0.010 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        const pad = makeMesh(`drill_level_pad_${sx > 0 ? 'l' : 'r'}`, footPadGeo, matRubber);
        pad.position.set(sx * (L.baseW * 0.48), 0.025 * S, L.housingZ + 0.10 * S);
        animGroup.add(pad);
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`drill_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrassStatic);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.014 * S, L.housingZ + 0.10 * S + sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    footPadGeo.dispose();
    boltGeo.dispose();

    // 2. Structural Cradle & Side Gussets
    const cradle = markNamedPart(makeMesh(
        'drill_steel_cradle',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.026 * S, 2, 2.5)),
        matIron
    ));
    cradle.position.set(0, L.baseH + L.cradleH * 0.46, L.housingZ + 0.04 * S);
    animGroup.add(cradle);

    const gussetPts = [[0, 0], [0.22 * S, 0], [0.06 * S, 0.24 * S], [0, 0.24 * S]];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
        const gusset = makeMesh(`drill_cradle_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matIron);
        gusset.position.set(sx * (L.housingW * 0.48), L.baseH + L.cradleH * 0.72, L.housingZ + 0.24 * S);
        if (sx < 0) gusset.rotation.y = Math.PI;
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    // 3. Drive Gearbox Housing, Cowling & Cooling Fins
    const housing = markNamedPart(makeMesh(
        'drill_drive_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.042 * S, 2, 2.55)),
        matHousing
    ));
    housing.position.set(0, L.axleY, L.housingZ);
    animGroup.add(housing);

    const topCowl = markNamedPart(makeMesh(
        'drill_top_cowling',
        bakeConvexEdgeHighlight(makeRoundedBox(L.housingW * 0.76, 0.14 * S, L.housingD * 0.74, 0.028 * S, 2, 2.45)),
        matIron
    ));
    topCowl.position.set(0, L.axleY + L.housingH * 0.5 + 0.052 * S, L.housingZ - 0.03 * S);
    animGroup.add(topCowl);

    const finGeo = makeRoundedBox(0.034 * S, 0.065 * S, L.housingD * 0.62, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 5; i++) {
        const fin = makeMesh(`drill_cooling_fin_${i + 1}`, finGeo, matHousing);
        fin.position.set((-0.18 + i * 0.09) * S, L.axleY + L.housingH * 0.5 + 0.132 * S, L.housingZ - 0.03 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Recessed Side Intake Panels (zero manual rotation via upAxis)
    const intakeL = makeMesh(
        'drill_intake_panel_l',
        makeRecessedPanel(0.056 * S, 0.30 * S, 0.42 * S, 0.032 * S, 0.026 * S, 0.008 * S, { upAxis: '+x' }),
        matIron
    );
    intakeL.position.set(L.housingW * 0.5 + 0.014 * S, L.axleY - 0.04 * S, L.housingZ - 0.06 * S);
    const intakeR = makeMesh(
        'drill_intake_panel_r',
        makeRecessedPanel(0.056 * S, 0.30 * S, 0.42 * S, 0.032 * S, 0.026 * S, 0.008 * S, { upAxis: '-x' }),
        matIron
    );
    intakeR.position.set(-L.housingW * 0.5 - 0.014 * S, L.axleY - 0.04 * S, L.housingZ - 0.06 * S);
    animGroup.add(intakeL, intakeR);

    // Rear Service Hatch, Junction Box & Dual Hydraulic Conduits (Back-3/4 polish)
    const rearHatch = markNamedPart(makeMesh(
        'drill_rear_hatch',
        makeRecessedPanel(0.52 * S, 0.40 * S, 0.056 * S, 0.036 * S, 0.026 * S, 0.008 * S, { upAxis: '-z' }),
        matIron
    ));
    rearHatch.position.set(0, L.axleY, L.housingZ - L.housingD * 0.5 - 0.014 * S);
    animGroup.add(rearHatch);

    const junctionBox = makeMesh(
        'drill_rear_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.11 * S, 0.016 * S, 1, 2.5)),
        matHousing
    );
    junctionBox.position.set(0.16 * S, L.axleY - 0.12 * S, L.housingZ - L.housingD * 0.5 - 0.048 * S);
    animGroup.add(junctionBox);

    for (const [idx, sx] of [-1, 1].entries()) {
        const hosePts = [
            [sx * 0.24 * S, L.axleY + 0.14 * S, L.housingZ - L.housingD * 0.5 + 0.01 * S],
            [sx * 0.29 * S, L.axleY + 0.06 * S, L.housingZ - L.housingD * 0.5 - 0.12 * S],
            [sx * 0.26 * S, L.baseH + L.cradleH * 0.55, L.housingZ - L.housingD * 0.5 - 0.09 * S],
            [sx * 0.20 * S, L.baseH + L.cradleH * 0.42, L.housingZ - L.housingD * 0.5 + 0.04 * S]
        ];
        const hoseGeo = makeTaperedTube(hosePts, 0.024 * S, 16, 8, { capEnds: true });
        animGroup.add(makeMesh(`drill_rear_conduit_${idx + 1}`, hoseGeo, matRubber));
        hoseGeo.dispose();
    }

    // 4. Asymmetric Pressure Gauge (+X) & Spec Stencil Plaque (-X)
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 0.88, 0], [L.rGauge, 0.02 * S],
        [L.rGauge, 0.08 * S], [L.rGauge * 0.90, 0.09 * S], [0, 0.09 * S]
    ], 16);
    gaugeBodyGeo.rotateZ(-Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('drill_gauge_body', gaugeBodyGeo, matIron));
    gaugeBody.position.set(L.housingW * 0.5 - 0.015 * S, L.axleY + 0.19 * S, L.housingZ + 0.18 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const gaugeBezelGeo = new THREE.TorusGeometry(L.rGauge * 0.94, 0.013 * S, 8, 18);
    gaugeBezelGeo.rotateY(Math.PI * 0.5);
    const gaugeBezel = makeMesh('drill_gauge_bezel', gaugeBezelGeo, matBrassStatic);
    gaugeBezel.position.set(L.housingW * 0.5 + 0.072 * S, L.axleY + 0.19 * S, L.housingZ + 0.18 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_drill_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.15); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('drill_pressure_gauge', gaugeBody, matGaugeDecal, [L.rGauge * 1.56, L.rGauge * 1.56], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const specPlaque = makeMesh(
        'drill_spec_plaque',
        makeRoundedBox(0.032 * S, 0.14 * S, 0.34 * S, 0.006 * S, 1, 2.5),
        matIron
    );
    specPlaque.position.set(-L.housingW * 0.5 - 0.008 * S, L.axleY + 0.19 * S, L.housingZ + 0.12 * S);
    animGroup.add(specPlaque);

    const matHazard = makeCanvasDecal('mat_drill_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A924';
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 24, 0);
            ctx2d.lineTo(x - 12, 34); ctx2d.lineTo(x - 36, 34);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF4FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BORE-09', w * 0.5, h * 0.68, w * 0.88);
        ctx2d.fillStyle = '#9AA6B4';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('HIGH TORQUE', w * 0.5, h * 0.90, w * 0.88);
    }, { width: 512, height: 224, roughness: 0.55 });
    mountSurfaceDecal('drill_hazard_plate', specPlaque, matHazard, [0.30 * S, 0.115 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Dual Flanged Hydraulic/Coolant Ports & Asymmetric Status Beacon
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.145 * S, 0], [0.145 * S, 0.036 * S],
        [0.112 * S, 0.036 * S], [0.112 * S, 0.17 * S], [0.08 * S, 0.17 * S], [0, 0.17 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`drill_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.housingW * 0.5 - 0.01 * S), L.portY, L.portZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const beaconBase = makeMesh(
        'drill_beacon_base',
        makeLatheProfile([[0, 0], [0.072 * S, 0], [0.068 * S, 0.045 * S], [0.052 * S, 0.065 * S], [0, 0.065 * S]], 12),
        matIron
    );
    beaconBase.position.set(-0.24 * S, L.axleY + L.housingH * 0.5 + 0.095 * S, L.housingZ + 0.22 * S);
    const beaconDome = markNamedPart(makeMesh('drill_status_beacon', new THREE.SphereGeometry(0.056 * S, 12, 8), matGlow, false));
    beaconDome.position.set(-0.24 * S, L.axleY + L.housingH * 0.5 + 0.175 * S, L.housingZ + 0.22 * S);
    const powerLed = makeMesh('drill_power_led_strip', makeRoundedBox(0.22 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.4), matGlow, false);
    powerLed.position.set(0, L.axleY + L.housingH * 0.5 + 0.055 * S, L.housingZ + L.housingD * 0.36);
    animGroup.add(beaconBase, beaconDome, powerLed);

    // 6. Front Bearing Collar & Retaining Bolts
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rCollar * 1.06, 0], [L.rCollar * 1.06, 0.06 * S],
        [L.rCollar, 0.08 * S], [L.rCollar, 0.18 * S],
        [L.rCollar * 0.88, 0.21 * S], [0, 0.21 * S]
    ], 20);
    collarGeo.rotateX(Math.PI * 0.5);
    const bearingCollar = markNamedPart(makeMesh('drill_bearing_collar', collarGeo, matIron));
    bearingCollar.position.set(0, L.axleY, L.housingZ + L.housingD * 0.5 - 0.03 * S);
    animGroup.add(bearingCollar);
    collarGeo.dispose();

    const cBoltGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.036 * S, 0.007 * S, 1, 2.5);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2 + Math.PI / 6;
        const cBolt = makeMesh(`drill_collar_bolt_${b + 1}`, cBoltGeo, matBrassStatic);
        cBolt.position.set(
            Math.cos(ang) * (L.rCollar * 0.86),
            L.axleY + Math.sin(ang) * (L.rCollar * 0.86),
            L.collarFrontZ + 0.015 * S
        );
        animGroup.add(cBolt);
    }
    cBoltGeo.dispose();

    // 7. Optional Curved Steel Debris Guard (Structure Knob)
    if (L.hasDebrisGuard) {
        const arcSegs = 14;
        const guardPts = [];
        for (let i = 0; i <= arcSegs; i++) {
            const a = (-12 + (204 * i) / arcSegs) * (Math.PI / 180);
            guardPts.push([Math.cos(a) * L.rGuardOut, Math.sin(a) * L.rGuardOut]);
        }
        for (let i = arcSegs; i >= 0; i--) {
            const a = (-12 + (204 * i) / arcSegs) * (Math.PI / 180);
            guardPts.push([Math.cos(a) * L.rGuardIn, Math.sin(a) * L.rGuardIn]);
        }
        const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.34 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
        const debrisGuard = markNamedPart(makeMesh('drill_debris_guard', guardGeo, matHousing));
        debrisGuard.position.set(0, L.axleY, L.rotorZ + 0.14 * S);
        animGroup.add(debrisGuard);
        guardGeo.dispose();

        const armGeo = makeRoundedBox(0.055 * S, 0.095 * S, 0.32 * S, 0.010 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const arm = makeMesh(`drill_guard_bracket_${sx > 0 ? 'l' : 'r'}`, armGeo, matIron);
            arm.position.set(sx * (L.rGuardOut - 0.01 * S), L.axleY - 0.02 * S, L.rotorZ + 0.02 * S);
            animGroup.add(arm);
        }
        armGeo.dispose();
    }

    // 8. Spinning Conical Metal Drill Assembly (Centered on rotor_pivot, radial_z AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.rotorZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const chuckGearGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(12, L.rChuck, L.rChuck * 0.84, 0.44), 0.075 * S, 0.009 * S, { axis: 'z', bevelSegments: 1 })
    );
    const chuckGear = markNamedPart(makeMesh('drill_chuck_gear', chuckGearGeo, matBrassRotor));
    chuckGear.position.set(0, 0, -0.02 * S);
    rotorPivot.add(chuckGear);
    chuckGearGeo.dispose();

    const jawGeo = makeRoundedBox(0.068 * S, 0.052 * S, 0.11 * S, 0.009 * S, 1, 2.5);
    for (let j = 0; j < 3; j++) {
        const ang = (j / 3) * Math.PI * 2;
        const jaw = makeMesh(`drill_chuck_jaw_${j + 1}`, jawGeo, matCarbide);
        jaw.position.set(Math.cos(ang) * (L.rConeBase * 0.96), Math.sin(ang) * (L.rConeBase * 0.96), 0.04 * S);
        jaw.rotation.z = ang + Math.PI * 0.5;
        rotorPivot.add(jaw);
    }
    jawGeo.dispose();

    const coneBodyLen = L.drillLen * 0.78;
    const coneCoreGeo = makeLatheProfile([
        [0, -0.04 * S],
        [L.rConeBase, -0.04 * S],
        [L.rConeBase, 0.05 * S],
        [L.rConeBase * 0.86, coneBodyLen * 0.25],
        [L.rConeBase * 0.62, coneBodyLen * 0.55],
        [L.rConeMid, coneBodyLen],
        [0, coneBodyLen]
    ], 22);
    coneCoreGeo.rotateX(Math.PI * 0.5);
    const coneCore = markNamedPart(makeMesh('drill_cone_core', coneCoreGeo, matDrillSteel));
    rotorPivot.add(coneCore);
    coneCoreGeo.dispose();

    const carbideTipGeo = makeLatheProfile([
        [0, coneBodyLen - 0.03 * S],
        [L.rCarbideBase * 1.12, coneBodyLen - 0.03 * S],
        [L.rCarbideBase * 1.14, coneBodyLen + 0.025 * S],
        [L.rCarbideBase * 0.64, coneBodyLen + (L.drillLen - coneBodyLen) * 0.55],
        [0.012 * S, L.drillLen - 0.012 * S],
        [0, L.drillLen]
    ], 16);
    carbideTipGeo.rotateX(Math.PI * 0.5);
    const carbideTip = markNamedPart(makeMesh('drill_carbide_tip', carbideTipGeo, matCarbide));
    rotorPivot.add(carbideTip);
    carbideTipGeo.dispose();

    // Helical Cutting Flutes (Symmetrically balanced around Z axis)
    const fluteStartZ = 0.05 * S;
    const fluteEndZ = coneBodyLen - 0.015 * S;
    const turns = 1.45 * L.drillLength;
    const samples = 22;
    for (let f = 0; f < L.fluteCount; f++) {
        const baseAng = (f / L.fluteCount) * Math.PI * 2;
        const pts = [];
        const radii = [];
        for (let i = 0; i <= samples; i++) {
            const t = i / samples;
            const z = fluteStartZ + t * (fluteEndZ - fluteStartZ);
            const uCone = z / coneBodyLen;
            const rSurface = L.rConeBase * (1 - uCone) + L.rConeMid * uCone;
            const rTube = L.rFluteBase * (1 - t) + L.rFluteTip * t;
            const rPath = rSurface + rTube * 0.25;
            const ang = baseAng + t * turns * Math.PI * 2;
            pts.push([Math.cos(ang) * rPath, Math.sin(ang) * rPath, z]);
            radii.push(rTube);
        }
        const fluteGeo = makeTaperedTube(pts, radii, 26, 7, { profile: 'd_trim', aspect: 1.32, capEnds: true });
        rotorPivot.add(markNamedPart(makeMesh(`drill_helical_flute_${f + 1}`, fluteGeo, matCarbide)));
        fluteGeo.dispose();
    }

    const studGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.020 * S, 0.028 * S], [0, 0.042 * S]], 8);
    for (let s = 0; s < 3; s++) {
        const ang = (s / 3) * Math.PI * 2 + Math.PI / 3;
        const stud = makeMesh(`drill_cutter_stud_${s + 1}`, studGeo, matBrassRotor);
        stud.position.set(
            Math.cos(ang) * (L.rConeMid * 1.15),
            Math.sin(ang) * (L.rConeMid * 1.15),
            coneBodyLen + 0.012 * S
        );
        stud.rotation.z = ang - Math.PI * 0.5;
        rotorPivot.add(stud);
    }
    studGeo.dispose();

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, L.portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, L.portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('drill_tip', rotorPivot, [0, 0, L.drillLen], [0, 0, 0], { accepts: ['vfx_impact'] });

    addAutoCollider([basePlinth, cradle, housing, bearingCollar], {
        name: 'col_drill_housing', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider(rotorPivot, {
        name: 'col_drill_cone', type: 'capsule', axis: 'z', parentNode: rotorPivot, layer: 'mechanism'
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