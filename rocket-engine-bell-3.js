// Asset: rocket_engine_bell | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Regenerative De Laval rocket engine bell on static-fire cradle with spinning turbopump impeller, cooling ribs, TVC pistons & throat core.
export const meta = {
    id: 'rocket_engine_bell',
    name: 'Rocket Engine Bell',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster'],
    sceneTags: ['rocket', 'engine', 'nozzle', 'bell', 'thruster', 'space', 'machinery', 'turbopump'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titanium_gold', options: ['titanium_gold', 'orbital_white', 'cryo_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coolingRibs: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasGimbalActuators: { type: 'boolean', group: 'structure', default: true },
        hasHeatShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Titanium Gold Flight', values: { colorway: 'titanium_gold', accentColor: '', coolingRibs: 12, hasGimbalActuators: true, hasHeatShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Bell', values: { colorway: 'orbital_white', accentColor: '', coolingRibs: 8, hasGimbalActuators: false, hasHeatShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 16-Rib Cryo', values: { colorway: 'cryo_cobalt', accentColor: '', coolingRibs: 16, hasGimbalActuators: true, hasHeatShield: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Static-Fire Test', values: { colorway: 'titanium_gold', accentColor: '#00E5FF', coolingRibs: 12, hasGimbalActuators: true, hasHeatShield: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Orbital Shielded Unit', values: { colorway: 'orbital_white', accentColor: '#FF9E2C', coolingRibs: 14, hasGimbalActuators: false, hasHeatShield: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_fuel_tank', 'thruster_gimbal_ring', 'cryo_turbopump_unit', 'launch_pad_clamps'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titanium_gold', 'orbital_white', 'cryo_cobalt'], 'titanium_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coolingRibs = clampInt(options.coolingRibs, 8, 16, 12);
    const hasGimbalActuators = options.hasGimbalActuators !== undefined ? Boolean(options.hasGimbalActuators) : true;
    const hasHeatShield = options.hasHeatShield !== undefined ? Boolean(options.hasHeatShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coolingRibs, hasGimbalActuators, hasHeatShield, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        titanium_gold: { bell: '#5A6370', trim: '#D4A24C', frame: '#323842', shield: '#B8C4D0', base: '#252932', glow: '#FF9E2C' },
        orbital_white: { bell: '#C8D2DC', trim: '#E07A2F', frame: '#3A414A', shield: '#EEF5FB', base: '#282D36', glow: '#00E5FF' },
        cryo_cobalt: { bell: '#3D5475', trim: '#C6D4E4', frame: '#293240', shield: '#2F6FD6', base: '#20242C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.titanium_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coolingRibs,
        baseH: 0.14 * S,
        rBase: 0.68 * S,
        exitY: 0.12 * S,
        rExit: 0.56 * S,
        rMid: 0.42 * S,
        midRingY: 0.66 * S,
        throatY: 1.16 * S,
        rThroat: 0.21 * S,
        chamberY: 1.44 * S,
        rChamber: 0.30 * S,
        domeTopY: 1.72 * S,
        topMountY: 1.94 * S,
        pumpX: 0.44 * S,
        pumpY: 1.38 * S,
        pumpZ: 0.04 * S,
        rRotor: 0.15 * S,
        rGauge: 0.095 * S
    });

    const matBell = makeMat('mat_engine_bell', 'primary_surface', {
        color: pal.bell, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matTrim = makeMat('mat_engine_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matFrame = makeMat('mat_engine_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matShield = makeMat('mat_engine_shield', 'primary_surface', {
        color: pal.shield, roughness: 0.38, metalness: 0.34, hdrMetalness: 0.64, microKind: 'panel_lines'
    });
    const matRotor = makeMat('mat_engine_rotor', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matBase = makeMat('mat_engine_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matCore = makeMat('mat_engine_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titanium_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_engine_bell) matByName.mat_engine_bell.color.set(p.bell);
        if (matByName.mat_engine_trim) matByName.mat_engine_trim.color.set(p.trim);
        if (matByName.mat_engine_frame) matByName.mat_engine_frame.color.set(p.frame);
        if (matByName.mat_engine_shield) matByName.mat_engine_shield.color.set(p.shield);
        if (matByName.mat_engine_rotor) matByName.mat_engine_rotor.color.set(p.trim);
        if (matByName.mat_engine_base) matByName.mat_engine_base.color.set(p.base);
        if (matByName.mat_engine_core) {
            matByName.mat_engine_core.color.set(g);
            setDayEmissive(matByName.mat_engine_core, g, 0.28);
            setNightEmissive(matByName.mat_engine_core, g, 1.65);
        }
    });

    // 1. Static-Fire Transport Cradle Base & Stabilizer Feet
    const baseRingGeo = makeLatheProfile([
        [0.44 * S, 0], [L.rBase, 0], [L.rBase, L.baseH * 0.72],
        [L.rBase - 0.05 * S, L.baseH], [0.46 * S, L.baseH], [0.44 * S, 0]
    ], lodSeg(24, 16));
    const baseRing = markNamedPart(makeMesh('engine_cradle_ring', baseRingGeo, matBase));
    animGroup.add(baseRing);
    baseRingGeo.dispose();

    const deflectorGeo = makeLatheProfile([
        [0, 0], [0.45 * S, 0], [0.45 * S, 0.045 * S], [0.18 * S, 0.095 * S], [0, 0.115 * S]
    ], lodSeg(20, 12));
    const deflector = markNamedPart(makeMesh('engine_blast_deflector', deflectorGeo, matFrame));
    animGroup.add(deflector);
    deflectorGeo.dispose();

    const footGeo = makeRoundedBox(0.22 * S, 0.12 * S, 0.28 * S, 0.025 * S, 2, 2.5);
    const boltGeo = makeRoundedBox(0.055 * S, 0.04 * S, 0.055 * S, 0.01 * S, 1, 2.6);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.16 * S, 0.14 * S, 0.018 * S, 2, 2.5));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const foot = makeMesh(`engine_cradle_foot_${i + 1}`, footGeo, matBase);
        foot.position.set(ca * (L.rBase + 0.03 * S), 0.06 * S, sa * (L.rBase + 0.03 * S));
        foot.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(foot);

        const bolt = makeMesh(`engine_cradle_bolt_${i + 1}`, boltGeo, matTrim);
        bolt.position.set(ca * (L.rBase + 0.07 * S), 0.13 * S, sa * (L.rBase + 0.07 * S));
        animGroup.add(bolt);

        const clampBlk = makeMesh(`engine_skirt_clamp_${i + 1}`, clampGeo, matFrame);
        clampBlk.position.set(ca * (L.rExit + 0.02 * S), L.baseH + 0.05 * S, sa * (L.rExit + 0.02 * S));
        clampBlk.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(clampBlk);
    }
    footGeo.dispose();
    boltGeo.dispose();
    clampGeo.dispose();

    // 2. Primary Parabolic De Laval Nozzle Bell (Watertight Double-Walled Profile)
    const bellPts = [
        [L.rExit, L.exitY],
        [L.rExit + 0.024 * S, L.exitY + 0.035 * S],
        [L.rExit + 0.016 * S, L.exitY + 0.095 * S],
        [0.525 * S, 0.34 * S],
        [0.465 * S, 0.52 * S],
        [L.rMid, L.midRingY],
        [0.345 * S, 0.84 * S],
        [0.265 * S, 1.01 * S],
        [L.rThroat + 0.02 * S, L.throatY],
        [L.rThroat - 0.035 * S, L.throatY],
        [0.225 * S, 1.01 * S],
        [0.305 * S, 0.84 * S],
        [L.rMid - 0.042 * S, L.midRingY],
        [0.425 * S, 0.52 * S],
        [0.485 * S, 0.34 * S],
        [L.rExit - 0.036 * S, L.exitY + 0.02 * S],
        [L.rExit, L.exitY]
    ];
    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile(bellPts, lodSeg(28, 18), null, 34));
    const bellMesh = markNamedPart(makeMesh('engine_nozzle_bell', bellGeo, matBell));
    animGroup.add(bellMesh);
    bellGeo.dispose();

    // 3. Circumferential Stiffening & Regenerative Coolant Manifold Rings
    const ringSpecs = [
        { name: 'engine_exit_manifold', rIn: L.rExit - 0.008 * S, rOut: L.rExit + 0.052 * S, y: L.exitY + 0.055 * S, h: 0.075 * S, mat: matTrim },
        { name: 'engine_mid_stiffener', rIn: L.rMid - 0.008 * S, rOut: L.rMid + 0.052 * S, y: L.midRingY, h: 0.072 * S, mat: matFrame },
        { name: 'engine_throat_collar', rIn: L.rThroat + 0.005 * S, rOut: L.rThroat + 0.078 * S, y: L.throatY, h: 0.088 * S, mat: matTrim }
    ];
    for (const rs of ringSpecs) {
        const rGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rs.rIn, rs.y - rs.h * 0.5], [rs.rOut, rs.y - rs.h * 0.42],
            [rs.rOut + 0.012 * S, rs.y], [rs.rOut, rs.y + rs.h * 0.42],
            [rs.rIn, rs.y + rs.h * 0.5], [rs.rIn, rs.y - rs.h * 0.5]
        ], lodSeg(24, 16)));
        animGroup.add(markNamedPart(makeMesh(rs.name, rGeo, rs.mat)));
        rGeo.dispose();
    }

    // 4. Parabolic Regenerative Cooling Rib Pipes (Controlled by coolingRibs Knob)
    const evalBellOuterR = (y) => {
        const t = clamp((y - L.exitY) / (L.throatY - L.exitY), 0, 1, 0);
        return L.rExit * (1 - t) * (1 - t) + 2 * (1 - t) * t * (L.rMid + 0.025 * S) + t * t * (L.rThroat + 0.022 * S);
    };
    for (let i = 0; i < L.coolingRibs; i++) {
        const ang = (i / L.coolingRibs) * Math.PI * 2;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const pts = [];
        for (let s = 0; s <= 5; s++) {
            const u = s / 5;
            const y = L.exitY + 0.055 * S + u * (L.throatY - L.exitY - 0.055 * S);
            const r = evalBellOuterR(y) + 0.014 * S;
            pts.push([ca * r, y, sa * r]);
        }
        const ribGeo = makeTaperedTube(pts, [0.017 * S, 0.014 * S], lodSeg(8, 6), 6, { capEnds: true });
        animGroup.add(makeMesh(`engine_cooling_rib_${i + 1}`, ribGeo, i % 2 === 0 ? matTrim : matFrame));
        ribGeo.dispose();
    }

    // 5. Combustion Chamber, Injector Dome & Upper Gimbal Crosshead
    const chamberGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.throatY - 0.02 * S],
        [L.rThroat + 0.015 * S, L.throatY],
        [L.rChamber, L.throatY + 0.14 * S],
        [L.rChamber + 0.012 * S, L.chamberY],
        [L.rChamber, L.domeTopY - 0.12 * S],
        [L.rChamber * 0.72, L.domeTopY - 0.03 * S],
        [L.rChamber * 0.34, L.domeTopY + 0.01 * S],
        [0, L.domeTopY + 0.015 * S]
    ], lodSeg(24, 16), null, 34));
    const chamberMesh = markNamedPart(makeMesh('engine_combustion_chamber', chamberGeo, matBell));
    animGroup.add(chamberMesh);
    chamberGeo.dispose();

    const gimbalHead = markNamedPart(makeMesh(
        'engine_gimbal_crosshead',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.18 * S, 0.36 * S, 0.03 * S, 2, 2.5)),
        matFrame
    ));
    gimbalHead.position.set(0, L.domeTopY + 0.09 * S, 0);
    animGroup.add(gimbalHead);

    const topFlangeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.04 * S], [0.12 * S, 0.04 * S],
        [0.12 * S, 0.12 * S], [0.075 * S, 0.12 * S], [0, 0.12 * S]
    ], 16);
    const topFlange = markNamedPart(makeMesh('engine_top_feed_flange', topFlangeGeo, matTrim));
    topFlange.position.set(0, L.domeTopY + 0.16 * S, 0);
    animGroup.add(topFlange);
    topFlangeGeo.dispose();

    // 6. Recessed Throat Plasma Core (Standard core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.throatY - 0.08 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const coreRingGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rThroat - 0.04 * S, -0.04 * S],
        [L.rThroat - 0.025 * S, 0.02 * S], [0, 0.04 * S]
    ], 16);
    corePivot.add(markNamedPart(makeMesh('engine_throat_plasma_core', coreRingGeo, matCore, false)));
    coreRingGeo.dispose();

    // 7. Side-Mounted Turbopump Assembly + Spinning Impeller Rotor (Asymmetric Hero Accent)
    const pumpBox = markNamedPart(makeMesh(
        'engine_turbopump_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, 0.30 * S, 0.035 * S, 2, 2.5)),
        matFrame
    ));
    pumpBox.position.set(L.pumpX, L.pumpY, L.pumpZ);
    animGroup.add(pumpBox);

    const voluteGeo = makeLatheProfile([
        [0, -0.11 * S], [0.16 * S, -0.11 * S], [0.19 * S, -0.06 * S],
        [0.19 * S, 0.06 * S], [0.16 * S, 0.11 * S], [0, 0.11 * S]
    ], 16);
    voluteGeo.rotateX(Math.PI * 0.5);
    const volute = markNamedPart(makeMesh('engine_turbopump_volute', voluteGeo, matShield));
    volute.position.set(L.pumpX, L.pumpY - 0.02 * S, L.pumpZ + 0.14 * S);
    animGroup.add(volute);
    voluteGeo.dispose();

    const intakeGeo = makeLatheProfile([
        [0.06 * S, 0], [0.12 * S, 0], [0.12 * S, 0.035 * S],
        [0.095 * S, 0.035 * S], [0.095 * S, 0.14 * S], [0.06 * S, 0.14 * S]
    ], 14);
    const intakeFlange = markNamedPart(makeMesh('engine_pump_intake_flange', intakeGeo, matTrim));
    intakeFlange.rotation.z = -Math.PI * 0.5;
    intakeFlange.position.set(L.pumpX + 0.13 * S, L.pumpY, L.pumpZ);
    animGroup.add(intakeFlange);
    intakeGeo.dispose();

    const ductTopGeo = makeTaperedTube([
        [L.pumpX - 0.06 * S, L.pumpY + 0.14 * S, L.pumpZ],
        [L.pumpX - 0.10 * S, L.domeTopY - 0.06 * S, L.pumpZ],
        [0.18 * S, L.domeTopY - 0.04 * S, L.pumpZ]
    ], [0.048 * S, 0.044 * S], 10, 8, { capEnds: true });
    animGroup.add(makeMesh('engine_lox_feed_duct', ductTopGeo, matTrim));
    ductTopGeo.dispose();

    const ductBotGeo = makeTaperedTube([
        [L.pumpX, L.pumpY - 0.15 * S, L.pumpZ],
        [L.pumpX + 0.04 * S, L.throatY - 0.04 * S, L.pumpZ],
        [L.rMid + 0.01 * S, L.midRingY + 0.02 * S, L.pumpZ]
    ], [0.042 * S, 0.036 * S], 10, 8, { capEnds: true });
    animGroup.add(makeMesh('engine_coolant_return_duct', ductBotGeo, matBell));
    ductBotGeo.dispose();

    animGroup.add(makeStrutBetween('engine_pump_brace', [0.22 * S, L.throatY + 0.04 * S, L.pumpZ], [L.pumpX - 0.08 * S, L.pumpY - 0.10 * S, L.pumpZ], 0.026 * S, matFrame));

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.pumpX, L.pumpY - 0.02 * S, L.pumpZ + 0.275 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const impellerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rRotor, L.rRotor * 0.72, 0.45), 0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('engine_turbopump_impeller', impellerGeo, matRotor)));
    impellerGeo.dispose();
    const rotorHubGeo = makeLatheProfile([[0, -0.042 * S], [0.052 * S, -0.042 * S], [0.052 * S, 0.042 * S], [0, 0.042 * S]], 12);
    rotorHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('engine_rotor_hub', rotorHubGeo, matFrame));
    rotorHubGeo.dispose();

    // 8. Front Pressure Gauge (Circular Clipped Decal) & Stencil Decal + Telemetry Beacon
    const gaugeBodyGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.08 * S], [0, 0.08 * S]], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('engine_pressure_gauge_body', gaugeBodyGeo, matFrame));
    gaugeBody.position.set(-0.24 * S, L.chamberY + 0.02 * S, L.rChamber - 0.03 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.012 * S, 8, 16);
    const gaugeRim = makeMesh('engine_pressure_gauge_rim', gaugeRimGeo, matTrim);
    gaugeRim.position.set(-0.24 * S, L.chamberY + 0.02 * S, L.rChamber + 0.05 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_engine_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, -Math.PI * 0.25, Math.PI * 0.22); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.6);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('engine_pressure_gauge_face', gaugeBody, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const matStencil = makeCanvasDecal('mat_engine_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(0, 0, w, h * 0.24);
        ctx2d.fillStyle = '#1D222B';
        ctx2d.font = 'bold 36px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION // HIGH THRUST', w * 0.5, h * 0.18, w * 0.9);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.fillText('OP-3D V10', w * 0.5, h * 0.68, w * 0.88);
        ctx2d.fillStyle = '#9BA7B8';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('LOX / RP-1 REGEN BELL', w * 0.5, h * 0.88, w * 0.88);
    }, { width: 512, height: 256, dayEmissive: '#000000', dayEmissiveIntensity: 0, nightEmissive: '#000000', nightEmissiveIntensity: 0 });
    mountSurfaceDecal('engine_serial_plate', pumpBox, matStencil, [0.22 * S, 0.11 * S], {
        face: '-z', offsetUV: [0, 0.03 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const beaconBase = makeMesh('engine_beacon_base', makeLatheProfile([[0.055 * S, 0], [0.055 * S, 0.03 * S], [0.042 * S, 0.045 * S], [0, 0.045 * S]], 10), matFrame);
    beaconBase.position.set(L.pumpX + 0.06 * S, L.pumpY + 0.165 * S, L.pumpZ - 0.04 * S);
    const beaconDome = makeMesh('engine_status_beacon', new THREE.SphereGeometry(0.046 * S, 10, 8), matCore, false);
    beaconDome.position.set(L.pumpX + 0.06 * S, L.pumpY + 0.215 * S, L.pumpZ - 0.04 * S);
    animGroup.add(beaconBase, beaconDome);

    // 9. Rear Fuel-Cutoff Manifold & Rotary Valve Wheel (Back-3/4 Detail)
    const rearManifold = markNamedPart(makeMesh(
        'engine_rear_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.16 * S, 0.025 * S, 2, 2.5)),
        matFrame
    ));
    rearManifold.position.set(0, L.chamberY, -(L.rChamber + 0.05 * S));
    animGroup.add(rearManifold);

    const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.chamberY, -(L.rChamber + 0.175 * S)], {
        role: 'valve_wheel', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const vRimGeo = new THREE.TorusGeometry(0.115 * S, 0.017 * S, 8, 16);
    valvePivot.add(makeMesh('engine_valve_rim', vRimGeo, matRotor));
    vRimGeo.dispose();
    const vSpokeGeo = makeRoundedBox(0.21 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.6);
    const vSp1 = makeMesh('engine_valve_spoke_1', vSpokeGeo, matFrame);
    const vSp2 = makeMesh('engine_valve_spoke_2', vSpokeGeo, matFrame);
    vSp2.rotation.z = Math.PI * 0.5;
    valvePivot.add(vSp1, vSp2);
    vSpokeGeo.dispose();

    // 10. Optional Twin Hydraulic TVC Gimbal Actuators (Structure Knob)
    if (hasGimbalActuators) {
        const clevisGeo = makeRoundedBox(0.09 * S, 0.08 * S, 0.09 * S, 0.014 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const topPt = [sgn * 0.22 * S, L.domeTopY + 0.06 * S, 0.14 * S];
            const botPt = [sgn * (L.rMid + 0.02 * S), L.midRingY + 0.02 * S, 0.16 * S];
            const topClevis = makeMesh(`engine_tvc_clevis_top_${tag}`, clevisGeo, matFrame);
            topClevis.position.set(topPt[0], topPt[1], topPt[2]);
            const botClevis = makeMesh(`engine_tvc_clevis_bot_${tag}`, clevisGeo, matFrame);
            botClevis.position.set(botPt[0], botPt[1], botPt[2]);
            animGroup.add(topClevis, botClevis);

            buildTelescopingPiston(
                `tvc_actuator_${tag}`,
                animGroup, topPt,
                animGroup, botPt,
                [0.036 * S, 0.020 * S],
                { cylinder: matFrame, rod: matTrim },
                { embed: 0.018 * S }
            );
        }
        clevisGeo.dispose();
    }

    // 11. Optional Segmented Upper Thermal Heat-Shield Shroud (Structure Knob)
    if (hasHeatShield) {
        const shieldArcGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.26 * S, 0.045 * S, 0.012 * S, 2, 2.5));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);
            const panel = makeMesh(`engine_heat_shield_${i + 1}`, shieldArcGeo, matShield);
            panel.position.set(ca * (L.rChamber + 0.055 * S), L.chamberY + 0.02 * S, sa * (L.rChamber + 0.055 * S));
            panel.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(panel);
        }
        shieldArcGeo.dispose();

        const bypassGeo = makeTaperedTube([
            [-0.24 * S, L.domeTopY - 0.06 * S, -0.08 * S],
            [-0.36 * S, L.throatY + 0.06 * S, -0.10 * S],
            [-(L.rMid + 0.02 * S), L.midRingY + 0.02 * S, -0.06 * S]
        ], [0.028 * S, 0.024 * S], 10, 8, { capEnds: true });
        animGroup.add(makeMesh('engine_aux_coolant_loop', bypassGeo, matTrim));
        bypassGeo.dispose();
    }

    // 12. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0, L.topMountY, 0], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.pumpX + 0.27 * S, L.pumpY, L.pumpZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, L.exitY, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([baseRing, deflector], { name: 'col_engine_cradle', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([bellMesh, chamberMesh, gimbalHead], { name: 'col_engine_bell_body', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([pumpBox, volute], { name: 'col_engine_turbopump', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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