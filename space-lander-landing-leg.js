// Asset: space_lander_landing_leg | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Articulated orbital lander hydraulic landing leg with deployment gear, dual pistons & terrain footpad

export const meta = {
    id: 'space_lander_landing_leg',
    name: 'Space Lander Landing Leg',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hydraulic_actuator', 'pipe_ports'],
    sceneTags: ['space', 'lander', 'landing_leg', 'rocket', 'hydraulic', 'aerospace', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'lunar_gold', 'mars_hazard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        legSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasThermalShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Deployed',
            values: { colorway: 'orbital_white', accentColor: '', legSpread: 1.0, teethCount: 12, hasThermalShield: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Skeletal Strut',
            values: { colorway: 'mars_hazard', accentColor: '', legSpread: 0.85, teethCount: 8, hasThermalShield: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Lunar Wide-Stance',
            values: { colorway: 'lunar_gold', accentColor: '', legSpread: 1.18, teethCount: 16, hasThermalShield: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Touchdown Active',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', legSpread: 1.05, teethCount: 12, hasThermalShield: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Exposed Lunar Truss',
            values: { colorway: 'lunar_gold', accentColor: '#FF9E2C', legSpread: 1.1, teethCount: 14, hasThermalShield: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['space_thruster_gimbal', 'space_airlock_hatch', 'space_cargo_lander_pod', 'space_solar_wing_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'lunar_gold', 'mars_hazard'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const legSpread = clamp(options.legSpread, 0.85, 1.2, 1.0);
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const hasThermalShield = options.hasThermalShield !== undefined ? Boolean(options.hasThermalShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, legSpread, teethCount, hasThermalShield, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { primary: '#DCE4EC', frame: '#3A414A', accent: '#E06B2E', gear: '#B8C4D0', rubber: '#252932', glow: '#00E5FF' },
        lunar_gold: { primary: '#D8B256', frame: '#323842', accent: '#C93B4B', gear: '#D4A24C', rubber: '#22262E', glow: '#FF9E2C' },
        mars_hazard: { primary: '#C85A32', frame: '#353B45', accent: '#E6B422', gear: '#B8C4D0', rubber: '#242830', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const trunnionY = 1.46 * S;
    const trunnionZ = -0.32 * S;
    const footH = 0.13 * S;
    const footZ = 0.44 * S * legSpread;
    const dyLeg = footH - trunnionY;
    const dzLeg = footZ - trunnionZ;
    const legTotalLen = Math.hypot(dyLeg, dzLeg);
    const legPitchRad = Math.atan2(dzLeg, -dyLeg);
    const upperSegLen = legTotalLen * 0.56;
    const lowerSegLen = legTotalLen - upperSegLen;

    const L = strictLayout({
        S, legSpread, teethCount, hasThermalShield,
        baseW: 0.78 * S, baseH: 0.12 * S, baseD: 0.58 * S,
        hullW: 0.56 * S, hullH: 1.56 * S, hullD: 0.36 * S, hullZ: -0.46 * S,
        trunnionY, trunnionZ,
        footH, footZ, legTotalLen, legPitchRad, upperSegLen, lowerSegLen,
        rGear: 0.17 * S, rFoot: 0.32 * S, rOleo: 0.068 * S, rGauge: 0.088 * S, rBeacon: 0.046 * S
    });

    const matPrimary = makeMat('mat_leg_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.26, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_leg_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matChrome = makeMat('mat_leg_chrome', 'metal_hardware', {
        color: '#D6E0EA', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_leg_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matAccent = makeMat('mat_leg_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.78
    });
    const matRubber = makeMat('mat_leg_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_leg_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_leg_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E06B2E';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.15, Math.PI * 1.85);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.75, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.6);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });

    const matStencil = makeCanvasDecal('mat_leg_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#E6B422';
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(22 + i * 78, 22, 44, 24);
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 72px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LG-04', w * 0.5, h * 0.60, w - 64);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('HYD 320 BAR // LOCK', w * 0.5, h * 0.84, w - 64);
    }, { width: 512, height: 256, roughness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_leg_primary) matByName.mat_leg_primary.color.set(p.primary);
        if (matByName.mat_leg_frame) matByName.mat_leg_frame.color.set(p.frame);
        if (matByName.mat_leg_accent) matByName.mat_leg_accent.color.set(p.accent);
        if (matByName.mat_leg_gear) matByName.mat_leg_gear.color.set(p.gear);
        if (matByName.mat_leg_rubber) matByName.mat_leg_rubber.color.set(p.rubber);
        if (matByName.mat_leg_beacon) {
            matByName.mat_leg_beacon.color.set(g);
            setDayEmissive(matByName.mat_leg_beacon, g, 0.32);
            setNightEmissive(matByName.mat_leg_beacon, g, 1.55);
        }
    });

    // ---- 1. Rear Hull Bulkhead & Ground Cradle Base ----
    const basePlinth = markNamedPart(makeMesh(
        'leg_bulkhead_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.025 * S, 2, 2.5)),
        matFrame
    ));
    basePlinth.position.set(0, L.baseH * 0.5, L.hullZ + 0.04 * S);
    animGroup.add(basePlinth);

    const padGeo = makeRoundedBox(0.24 * S, 0.032 * S, 0.46 * S, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const pad = makeMesh(`leg_base_pad_${sx > 0 ? 'l' : 'r'}`, padGeo, matRubber);
        pad.position.set(sx * 0.25 * S, 0.016 * S, L.hullZ + 0.04 * S);
        animGroup.add(pad);
    }
    padGeo.dispose();

    const hullBody = markNamedPart(makeMesh(
        'leg_bulkhead_tower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.035 * S, 2, 2.55, 0.92)),
        matPrimary
    ));
    hullBody.position.set(0, L.baseH + L.hullH * 0.5 - 0.02 * S, L.hullZ);
    animGroup.add(hullBody);

    const hullCap = makeMesh(
        'leg_bulkhead_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.96, 0.10 * S, L.hullD * 1.04, 0.025 * S, 2, 2.5)),
        matFrame
    );
    hullCap.position.set(0, L.baseH + L.hullH - 0.01 * S, L.hullZ);
    animGroup.add(hullCap);

    const bayPanel = markNamedPart(makeMesh(
        'leg_manifold_bay',
        makeRecessedPanel(0.36 * S, 0.46 * S, 0.06 * S, 0.036 * S, 0.036 * S, 0.01 * S, { upAxis: '+z' }),
        matFrame
    ));
    bayPanel.position.set(0, 0.72 * S, L.hullZ + L.hullD * 0.5 + 0.018 * S);
    animGroup.add(bayPanel);

    mountSurfaceDecal('leg_bulkhead_stencil', hullBody, matStencil, [0.34 * S, 0.17 * S], {
        face: '+z', offsetUV: [0, 0.34 * S], surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Rear thermal radiator fins for back_34 & top_down silhouette richness
    const rearFinGeo = makeRoundedBox(0.40 * S, 0.032 * S, 0.06 * S, 0.008 * S, 1, 2.6);
    for (let i = 0; i < 5; i++) {
        const fin = makeMesh(`leg_rear_fin_${i + 1}`, rearFinGeo, matFrame);
        fin.position.set(0, 0.42 * S + i * 0.22 * S, L.hullZ - L.hullD * 0.5 - 0.02 * S);
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    const boltGeo = makeRoundedBox(0.052 * S, 0.034 * S, 0.052 * S, 0.01 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`leg_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            b.position.set(sx * (L.baseW * 0.40), L.baseH + 0.014 * S, L.hullZ + 0.04 * S + sz * (L.baseD * 0.38));
            animGroup.add(b);
        }
    }
    boltGeo.dispose();

    // Twin hydraulic umbilical pipe flanges (port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.03 * S],
        [0.08 * S, 0.03 * S], [0.08 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`leg_pipe_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * (L.hullW * 0.5 - 0.02 * S), 0.54 * S, L.hullZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 2. Hero Asymmetry: Left Pressure Gauge + Hydraulic Hose + Telemetry Beacon ----
    const gaugeGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.045 * S],
        [L.rGauge * 0.96, 0.055 * S], [0, 0.055 * S]
    ], 16);
    const gaugeBody = markNamedPart(makeMesh('leg_pressure_gauge_body', gaugeGeo, matFrame));
    gaugeBody.rotation.z = -Math.PI * 0.5;
    gaugeBody.position.set(L.hullW * 0.5 - 0.015 * S, 1.02 * S, L.hullZ + 0.04 * S);
    animGroup.add(gaugeBody);
    gaugeGeo.dispose();

    mountSurfaceDecal('leg_pressure_gauge_dial', gaugeBody, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const hoseGeo = makeTaperedTube([
        [L.hullW * 0.46, 0.92 * S, L.hullZ + 0.04 * S],
        [L.hullW * 0.58, 0.78 * S, L.hullZ + 0.12 * S],
        [L.hullW * 0.52, 0.64 * S, L.hullZ + 0.10 * S],
        [L.hullW * 0.40, 0.54 * S, L.hullZ + 0.02 * S]
    ], 0.024 * S, 14, 8);
    animGroup.add(makeMesh('leg_hydraulic_hose_l', hoseGeo, matRubber));
    hoseGeo.dispose();

    const beaconBase = makeMesh(
        'leg_beacon_base',
        makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.036 * S], [0.048 * S, 0.052 * S], [0, 0.052 * S]], 12),
        matFrame
    );
    beaconBase.position.set(0.18 * S, L.baseH + L.hullH + 0.03 * S, L.hullZ);
    const beaconLens = markNamedPart(makeMesh('leg_status_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlow, false));
    beaconLens.position.set(0.18 * S, L.baseH + L.hullH + 0.095 * S, L.hullZ);
    animGroup.add(beaconBase, beaconLens);

    // ---- 3. Upper Trunnion Housing & Exposed Rotary Deployment Drive Gear (gear_pivot) ----
    const trunnionBar = markNamedPart(makeMesh(
        'leg_trunnion_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW + 0.14 * S, 0.20 * S, 0.24 * S, 0.03 * S, 2, 2.5)),
        matFrame
    ));
    trunnionBar.position.set(0, L.trunnionY, L.trunnionZ - 0.04 * S);
    animGroup.add(trunnionBar);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-L.hullW * 0.5 - 0.085 * S, L.trunnionY, L.trunnionZ], {
        role: 'actuator_drive_gear', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.teethCount, L.rGear, L.rGear * 0.78, 0.46),
        0.058 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('leg_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([[0, -0.05 * S], [0.068 * S, -0.05 * S], [0.068 * S, 0.05 * S], [0, 0.05 * S]], 12);
    hubGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('leg_drive_hub', hubGeo, matFrame));
    hubGeo.dispose();

    const gearGuard = makeMesh(
        'leg_gear_guard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.12 * S, 0.22 * S, 0.018 * S, 2, 2.5)),
        matAccent
    );
    gearGuard.position.set(-L.hullW * 0.5 - 0.085 * S, L.trunnionY + L.rGear + 0.035 * S, L.trunnionZ);
    animGroup.add(gearGuard);

    // ---- 4. Articulated Landing Leg Chain (leg_upper_pivot -> leg_slide_pivot -> footpad_pivot) ----
    const legUpperPivot = markNamedPart(mountPivotAtLocal('leg_upper_pivot', animGroup, [0, L.trunnionY, L.trunnionZ], {
        role: 'landing_leg_deploy', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 18] }
    }));
    const legUpperHost = makeOffsetGroup(legUpperPivot, 'leg_upper_offset', { rot: [-L.legPitchRad, 0, 0] });

    const upperYoke = makeMesh(
        'leg_upper_yoke',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.16 * S, 0.18 * S, 0.025 * S, 2, 2.5)),
        matAccent
    );
    upperYoke.position.set(0, -0.04 * S, 0);
    legUpperHost.add(upperYoke);

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.upperSegLen + 0.06 * S, 0.13 * S, 0.018 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`leg_upper_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matPrimary);
        rail.position.set(sx * 0.135 * S, -L.upperSegLen * 0.5, 0);
        legUpperHost.add(rail);
    }
    railGeo.dispose();

    const upperSleeve = markNamedPart(makeMesh(
        'leg_oleo_barrel',
        makeLatheProfile([
            [0, -L.upperSegLen - 0.04 * S], [L.rOleo * 1.42, -L.upperSegLen - 0.04 * S],
            [L.rOleo * 1.42, -L.upperSegLen + 0.08 * S], [L.rOleo * 1.24, -L.upperSegLen + 0.10 * S],
            [L.rOleo * 1.24, -0.06 * S], [0, -0.06 * S]
        ], 14),
        matFrame
    ));
    legUpperHost.add(upperSleeve);

    const midCollar = makeMesh(
        'leg_mid_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.11 * S, 0.20 * S, 0.02 * S, 2, 2.5)),
        matAccent
    );
    midCollar.position.set(0, -L.upperSegLen + 0.04 * S, 0);
    legUpperHost.add(midCollar);

    if (L.hasThermalShield) {
        const shieldFairing = markNamedPart(makeMesh(
            'leg_thermal_shield',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, L.upperSegLen * 0.86, 0.075 * S, 0.024 * S, 2, 2.4, 0.88)),
            matPrimary
        ));
        shieldFairing.position.set(0, -L.upperSegLen * 0.50, 0.085 * S);
        legUpperHost.add(shieldFairing);

        const ribGeo = makeRoundedBox(0.32 * S, 0.032 * S, 0.028 * S, 0.008 * S, 1, 2.6);
        for (let r = 0; r < 3; r++) {
            const rib = makeMesh(`leg_shield_rib_${r + 1}`, ribGeo, matAccent);
            rib.position.set(0, -L.upperSegLen * (0.28 + r * 0.22), 0.128 * S);
            legUpperHost.add(rib);
        }
        ribGeo.dispose();
    }

    // Prismatic oleo shock absorber slide
    const legSlidePivot = markNamedPart(mountPivotAtLocal('leg_slide_pivot', legUpperHost, [0, -L.upperSegLen, 0], {
        role: 'oleo_shock_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, 0.22 * S] }, defaultOpenRatio: 0
    }));

    const oleoRod = markNamedPart(makeMesh(
        'leg_oleo_rod',
        makeLatheProfile([
            [0, -L.lowerSegLen - 0.02 * S], [L.rOleo, -L.lowerSegLen - 0.02 * S],
            [L.rOleo, 0.12 * S], [0, 0.12 * S]
        ], 14),
        matChrome
    ));
    legSlidePivot.add(oleoRod);

    const bootGeo = makeLatheProfile([
        [0, -0.18 * S], [L.rOleo * 1.28, -0.18 * S], [L.rOleo * 1.12, -0.12 * S],
        [L.rOleo * 1.30, -0.06 * S], [L.rOleo * 1.15, 0.01 * S], [0, 0.01 * S]
    ], 14);
    legSlidePivot.add(makeMesh('leg_shock_boot', bootGeo, matRubber));
    bootGeo.dispose();

    const ankleClevis = makeMesh(
        'leg_ankle_clevis',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.18 * S, 0.024 * S, 2, 2.5)),
        matFrame
    );
    ankleClevis.position.set(0, -L.lowerSegLen + 0.05 * S, 0);
    legSlidePivot.add(ankleClevis);

    // ---- 5. Articulating Gimbal Footpad (Level at y = 0) ----
    const footpadPivot = markNamedPart(mountPivotAtLocal('footpad_pivot', legSlidePivot, [0, -L.lowerSegLen, 0], {
        role: 'footpad_gimbal', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-22, 22], z: [-22, 22] }
    }));
    const footpadHost = makeOffsetGroup(footpadPivot, 'footpad_level_offset', { rot: [L.legPitchRad, 0, 0] });

    const footDisc = markNamedPart(makeMesh(
        'leg_footpad_disc',
        makeLatheProfile([
            [0, -L.footH + 0.025 * S], [L.rFoot, -L.footH + 0.025 * S],
            [L.rFoot * 0.96, -L.footH + 0.075 * S], [L.rFoot * 0.56, -0.01 * S],
            [L.rFoot * 0.36, 0.02 * S], [0, 0.02 * S]
        ], 18),
        matPrimary
    ));
    footpadHost.add(footDisc);

    const footRim = makeMesh(
        'leg_footpad_rim',
        makeLatheProfile([
            [L.rFoot * 0.92, -L.footH + 0.02 * S], [L.rFoot * 1.04, -L.footH + 0.02 * S],
            [L.rFoot * 1.04, -L.footH + 0.068 * S], [L.rFoot * 0.92, -L.footH + 0.068 * S]
        ], 18),
        matAccent
    );
    footpadHost.add(footRim);

    const cleatGeo = makeRoundedBox(0.11 * S, 0.036 * S, 0.09 * S, 0.01 * S, 1, 2.5);
    for (let c = 0; c < 4; c++) {
        const ang = (c * Math.PI * 0.5) + Math.PI * 0.25;
        const cleat = makeMesh(`leg_foot_cleat_${c + 1}`, cleatGeo, matRubber);
        cleat.position.set(Math.cos(ang) * L.rFoot * 0.72, -L.footH + 0.018 * S, Math.sin(ang) * L.rFoot * 0.72);
        cleat.rotation.y = -ang;
        footpadHost.add(cleat);
    }
    cleatGeo.dispose();

    const sensorGeo = new THREE.SphereGeometry(0.026 * S, 8, 8);
    for (const sx of [-1, 1]) {
        const sensor = makeMesh(`leg_touchdown_led_${sx > 0 ? 'l' : 'r'}`, sensorGeo, matGlow, false);
        sensor.position.set(sx * L.rFoot * 0.68, -L.footH + 0.082 * S, L.rFoot * 0.42);
        footpadHost.add(sensor);
    }
    sensorGeo.dispose();

    // ---- 6. Coupled Hydraulic Actuators & Folding Drag-Brace Pistons (look_at_pair) ----
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `leg_deploy_piston_${side}`,
            animGroup, [sx * 0.22 * S, 1.06 * S, L.hullZ + L.hullD * 0.45],
            legUpperHost, [sx * 0.16 * S, -L.upperSegLen * 0.56, -0.02 * S],
            [0.038 * S, 0.024 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.025 * S, maxStrokeRatio: 1.5 }
        );

        buildTelescopingPiston(
            `leg_drag_brace_${side}`,
            animGroup, [sx * 0.24 * S, 0.30 * S, L.hullZ + L.hullD * 0.52],
            legUpperHost, [sx * 0.16 * S, -L.upperSegLen + 0.04 * S, -0.04 * S],
            [0.042 * S, 0.028 * S],
            { cylinder: matPrimary, rod: matChrome },
            { embed: 0.025 * S, maxStrokeRatio: 1.5 }
        );
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.hullW * 0.5 - 0.12 * S, 0.54 * S, L.hullZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.hullW * 0.5 + 0.12 * S, 0.54 * S, L.hullZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', footpadHost, [0, -L.footH + 0.01 * S, 0], [Math.PI, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });

    addAutoCollider([basePlinth, hullBody, trunnionBar], { name: 'col_leg_bulkhead', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([upperSleeve, midCollar], { name: 'col_leg_strut', type: 'capsule', parentNode: legUpperHost, axis: 'y', layer: 'mechanism' });
    addAutoCollider([footDisc, footRim], { name: 'col_leg_footpad', type: 'box', parentNode: footpadHost, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}