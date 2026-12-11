// Asset: updraft_fan_vent | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Industrial floor-mounted updraft turbine fan vent with Y-axis rotor, optional safety grille & diffuser cowl.

export const meta = {
    id: 'updraft_fan_vent',
    name: 'Updraft Fan Vent',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'updraft_airflow'],
    sceneTags: ['vent', 'fan', 'updraft', 'turbine', 'factory', 'machinery', 'industrial', 'exhaust'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_hazard', options: ['industrial_hazard', 'factory_steel', 'clean_turbine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasSafetyGrille: { type: 'boolean', group: 'structure', default: true },
        hasIntakeShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Updraft Unit', values: { colorway: 'industrial_hazard', accentColor: '', bladeCount: 6, hasSafetyGrille: true, hasIntakeShroud: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Open Fan', values: { colorway: 'factory_steel', accentColor: '', bladeCount: 4, hasSafetyGrille: false, hasIntakeShroud: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 8-Blade Turbine', values: { colorway: 'clean_turbine', accentColor: '', bladeCount: 8, hasSafetyGrille: true, hasIntakeShroud: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Vent', values: { colorway: 'industrial_hazard', accentColor: '#00E5FF', bladeCount: 6, hasSafetyGrille: true, hasIntakeShroud: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Shrouded 5-Blade Duct', values: { colorway: 'factory_steel', accentColor: '#FF9E2C', bladeCount: 5, hasSafetyGrille: false, hasIntakeShroud: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['industrial_exhaust_stack', 'factory_pressure_manifold', 'airlock_blast_vent', 'steam_turbine_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_hazard', 'factory_steel', 'clean_turbine'], 'industrial_hazard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasSafetyGrille = options.hasSafetyGrille !== undefined ? Boolean(options.hasSafetyGrille) : true;
    const hasIntakeShroud = options.hasIntakeShroud !== undefined ? Boolean(options.hasIntakeShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasSafetyGrille, hasIntakeShroud, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_hazard: { housing: '#D49A2A', dark: '#363D47', blade: '#B8C4D0', brass: '#D4A24C', base: '#252932', glow: '#00E5FF' },
        factory_steel: { housing: '#5A6573', dark: '#2E343D', blade: '#C8D3DF', brass: '#C99642', base: '#21252D', glow: '#FF9E2C' },
        clean_turbine: { housing: '#34695C', dark: '#29333A', blade: '#DCE4EC', brass: '#D4A24C', base: '#242A2E', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_hazard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.56 * S,
        baseH: 0.16 * S,
        baseD: 1.56 * S,
        rOuter: 0.66 * S,
        rInner: 0.56 * S,
        drumH: 0.62 * S,
        drumTopY: (0.16 + 0.62) * S,
        cowlH: hasIntakeShroud ? 0.22 * S : 0,
        rCowlTop: 0.72 * S,
        rotorY: (0.16 + 0.36) * S,
        rHub: 0.155 * S,
        rBladeTip: 0.525 * S,
        grilleY: (0.16 + 0.62) * S,
        portY: (0.16 + 0.26) * S,
        portX: 0.78 * S,
        rPortOuter: 0.17 * S,
        ctrlW: 0.44 * S,
        ctrlH: 0.34 * S,
        ctrlD: 0.16 * S,
        ctrlRecess: 0.036 * S,
        topSocketY: (0.16 + 0.62 + (hasIntakeShroud ? 0.22 : 0.04)) * S
    });

    const matBase = makeMat('mat_vent_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_vent_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.40, metalness: 0.38, hdrMetalness: 0.68,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matDark = makeMat('mat_vent_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.56, metalness: 0.44, hdrMetalness: 0.74
    });
    const matBlade = makeMat('mat_vent_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_vent_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_vent_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_hazard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vent_housing) matByName.mat_vent_housing.color.set(p.housing);
        if (matByName.mat_vent_dark) matByName.mat_vent_dark.color.set(p.dark);
        if (matByName.mat_vent_blade) matByName.mat_vent_blade.color.set(p.blade);
        if (matByName.mat_vent_brass) matByName.mat_vent_brass.color.set(p.brass);
        if (matByName.mat_vent_base) matByName.mat_vent_base.color.set(p.base);
        if (matByName.mat_vent_beacon) {
            matByName.mat_vent_beacon.color.set(g);
            setDayEmissive(matByName.mat_vent_beacon, g, 0.32);
            setNightEmissive(matByName.mat_vent_beacon, g, 1.65);
        }
    });

    // 1. Primary Base Plinth & Heavy Corner Anchor Feet
    const basePlinth = markNamedPart(makeMesh(
        'vent_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.055 * S, 2, 2.45)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.016 * S, 1, 2.5));
    const boltGeo = makeRoundedBox(0.062 * S, 0.042 * S, 0.062 * S, 0.012 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`vent_mount_foot_${tag}`, footGeo, matDark);
            foot.position.set(sx * (L.baseW * 0.41), L.baseH + 0.02 * S, sz * (L.baseD * 0.41));
            const bolt = makeMesh(`vent_anchor_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.062 * S, sz * (L.baseD * 0.41));
            animGroup.add(foot, bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    // 2. Hollow Double-Walled Updraft Drum Shroud (Watertight Annular Profile)
    const drumSeg = lodSeg(28, 16);
    const drumProfile = [
        [L.rInner, L.baseH - 0.015 * S],
        [L.rOuter + 0.055 * S, L.baseH - 0.015 * S],
        [L.rOuter + 0.055 * S, L.baseH + 0.065 * S],
        [L.rOuter, L.baseH + 0.085 * S],
        [L.rOuter, L.drumTopY - 0.06 * S],
        [L.rOuter + 0.032 * S, L.drumTopY - 0.04 * S],
        [L.rOuter + 0.032 * S, L.drumTopY],
        [L.rInner, L.drumTopY],
        [L.rInner, L.baseH - 0.015 * S]
    ];
    const drumOuter = markNamedPart(makeMesh(
        'vent_drum_outer',
        bakeConvexEdgeHighlight(makeLatheProfile(drumProfile, drumSeg, null, 38)),
        matHousing
    ));
    animGroup.add(drumOuter);

    // Inner plenum floor + central motor stator pedestal + 4 structural stator struts
    const floorGeo = makeLatheProfile([
        [0, L.baseH - 0.01 * S],
        [L.rInner + 0.02 * S, L.baseH - 0.01 * S],
        [L.rInner + 0.02 * S, L.baseH + 0.06 * S],
        [0, L.baseH + 0.06 * S]
    ], lodSeg(20, 12));
    animGroup.add(makeMesh('vent_motor_floor', floorGeo, matDark));
    floorGeo.dispose();

    const statorGeo = makeLatheProfile([
        [0, L.baseH + 0.04 * S],
        [0.19 * S, L.baseH + 0.04 * S],
        [0.19 * S, L.rotorY - 0.10 * S],
        [0.15 * S, L.rotorY - 0.04 * S],
        [0, L.rotorY - 0.04 * S]
    ], lodSeg(16, 10));
    animGroup.add(markNamedPart(makeMesh('vent_motor_stator', statorGeo, matDark)));
    statorGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const pA = [Math.cos(ang) * 0.14 * S, L.rotorY - 0.14 * S, Math.sin(ang) * 0.14 * S];
        const pB = [Math.cos(ang) * (L.rInner + 0.02 * S), L.rotorY - 0.16 * S, Math.sin(ang) * (L.rInner + 0.02 * S)];
        makeStrutBetween(`vent_stator_strut_${i + 1}`, pA, pB, [0.028 * S, 0.024 * S], matDark, {
            embed: 0.02 * S, radialSeg: 8, parent: animGroup
        });
    }

    // Exterior drum flange bolts around the lower ring
    const ringBoltGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rBolt = L.rOuter + 0.032 * S;
        const b = makeMesh(`vent_flange_bolt_${i + 1}`, ringBoltGeo, matBrass);
        b.position.set(Math.cos(ang) * rBolt, L.baseH + 0.072 * S, Math.sin(ang) * rBolt);
        b.rotation.y = -ang;
        animGroup.add(b);
    }
    ringBoltGeo.dispose();

    // 3. Rotary Fan Core (Y-Axis Continuous Spinner, radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'fan_rotor',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.07 * S],
        [L.rHub, -0.07 * S],
        [L.rHub, 0.055 * S],
        [L.rHub * 0.62, 0.115 * S],
        [0, 0.135 * S]
    ], lodSeg(18, 12));
    rotorPivot.add(markNamedPart(makeMesh('vent_rotor_hub', hubGeo, matBlade)));
    hubGeo.dispose();

    const bladeLen = L.rBladeTip - L.rHub * 0.62;
    const bladePts = [
        [0, -0.055 * S],
        [bladeLen * 0.35, -0.095 * S],
        [bladeLen * 0.88, -0.105 * S],
        [bladeLen, -0.045 * S],
        [bladeLen, 0.055 * S],
        [bladeLen * 0.84, 0.095 * S],
        [bladeLen * 0.30, 0.075 * S],
        [0, 0.045 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.022 * S, 0.006 * S, {
        axis: 'y', bevelSegments: 1, cornerRadius: 0.015 * S
    }));
    const collarGeo = makeRoundedBox(0.075 * S, 0.042 * S, 0.068 * S, 0.010 * S, 1, 2.5);

    for (let i = 0; i < bladeCount; i++) {
        const ang = (i / bladeCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.name = `vent_blade_arm_${i + 1}`;
        bladeHolder.rotation.y = ang;

        const blade = makeMesh(`vent_fan_blade_${i + 1}`, bladeGeo, matBlade);
        blade.position.set(L.rHub * 0.62, 0, 0);
        blade.rotation.x = 0.44;
        bladeHolder.add(blade);

        const collar = makeMesh(`vent_blade_collar_${i + 1}`, collarGeo, matDark);
        collar.position.set(L.rHub * 0.94, 0, 0);
        bladeHolder.add(collar);

        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();
    collarGeo.dispose();

    // 4. Optional Flared Upper Diffuser Cowl (Structure Knob 1)
    if (hasIntakeShroud) {
        const cowlProfile = [
            [L.rInner + 0.006 * S, L.drumTopY - 0.02 * S],
            [L.rOuter + 0.026 * S, L.drumTopY - 0.02 * S],
            [L.rCowlTop, L.drumTopY + L.cowlH],
            [L.rCowlTop - 0.052 * S, L.drumTopY + L.cowlH],
            [L.rInner + 0.006 * S, L.drumTopY + 0.012 * S],
            [L.rInner + 0.006 * S, L.drumTopY - 0.02 * S]
        ];
        const cowlMesh = markNamedPart(makeMesh(
            'vent_diffuser_cowl',
            bakeConvexEdgeHighlight(makeLatheProfile(cowlProfile, drumSeg, null, 36)),
            matHousing
        ));
        animGroup.add(cowlMesh);

        const ribGeo = makeRoundedBox(0.055 * S, L.cowlH * 0.85, 0.095 * S, 0.010 * S, 1, 2.5);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const rMid = (L.rOuter + L.rCowlTop) * 0.5;
            const rib = makeMesh(`vent_cowl_rib_${i + 1}`, ribGeo, matDark);
            rib.position.set(Math.cos(ang) * rMid, L.drumTopY + L.cowlH * 0.46, Math.sin(ang) * rMid);
            rib.rotation.y = -ang + Math.PI * 0.5;
            rib.rotation.x = -0.22;
            animGroup.add(rib);
        }
        ribGeo.dispose();
    }

    // 5. Optional Protective Top Safety Grille (Structure Knob 2)
    if (hasSafetyGrille) {
        const gY = L.grilleY + 0.012 * S;
        const archH = 0.055 * S;
        const rSpan = L.rInner + 0.028 * S;
        const barPts = [
            [-rSpan, gY, 0],
            [-rSpan * 0.5, gY + archH * 0.78, 0],
            [0, gY + archH, 0],
            [rSpan * 0.5, gY + archH * 0.78, 0],
            [rSpan, gY, 0]
        ];
        const barGeo = makeTaperedTube(barPts, 0.015 * S, 12, 8);
        const barX = markNamedPart(makeMesh('vent_grille_bar_x', barGeo, matDark));
        const barZ = makeMesh('vent_grille_bar_z', barGeo, matDark);
        barZ.rotation.y = Math.PI * 0.5;
        animGroup.add(barX, barZ);
        barGeo.dispose();

        const ringRadii = [0.20 * S, 0.36 * S, 0.50 * S];
        ringRadii.forEach((rRing, idx) => {
            const u = rRing / rSpan;
            const ringLift = archH * (1 - u * u * 0.86);
            const ringGeo = new THREE.TorusGeometry(rRing, 0.012 * S, 8, lodSeg(24, 14));
            ringGeo.rotateX(Math.PI * 0.5);
            const ring = makeMesh(`vent_grille_ring_${idx + 1}`, ringGeo, matDark);
            ring.position.set(0, gY + ringLift, 0);
            animGroup.add(ring);
            ringGeo.dispose();
        });

        const capGeo = makeLatheProfile([
            [0, 0], [0.082 * S, 0], [0.082 * S, 0.022 * S], [0.058 * S, 0.036 * S], [0, 0.036 * S]
        ], 12);
        const cap = makeMesh('vent_grille_cap', capGeo, matBrass);
        cap.position.set(0, gY + archH - 0.01 * S, 0);
        animGroup.add(cap);
        capGeo.dispose();
    }

    // 6. Side Flanged Intake Duct Ports (+X / -X)
    const portGeo = makeLatheProfile([
        [0, 0],
        [L.rPortOuter, 0],
        [L.rPortOuter, 0.045 * S],
        [L.rPortOuter * 0.74, 0.045 * S],
        [L.rPortOuter * 0.74, 0.22 * S],
        [0, 0.22 * S]
    ], lodSeg(16, 10));
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`vent_duct_port_${sgn > 0 ? 'l' : 'r'}`, portGeo, matDark));
        port.rotation.z = sgn * Math.PI * 0.5;
        port.position.set(sgn * L.portX, L.portY, 0);
        animGroup.add(port);
    }
    portGeo.dispose();

    // 7. Front (+Z) Recessed Control Box, Circular Pressure Gauge & Airflow LED
    const ctrlGeo = makeRecessedPanel(L.ctrlW, L.ctrlH, L.ctrlD, 0.032 * S, L.ctrlRecess, 0.012 * S, { upAxis: '+z' });
    const controlBox = markNamedPart(makeMesh('vent_control_box', ctrlGeo, matDark));
    controlBox.position.set(0, L.baseH + L.ctrlH * 0.5 + 0.04 * S, L.rOuter + L.ctrlD * 0.26);
    animGroup.add(controlBox);

    const matGauge = makeCanvasDecal('mat_vent_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, -Math.PI * 0.25, Math.PI * 0.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', w * 0.5, h * 0.78, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20
    });
    mountSurfaceDecal('vent_rpm_gauge', controlBox, matGauge, [0.165 * S, 0.165 * S], {
        face: '+z', shape: 'circle', insideRecess: true, recessDepth: L.ctrlRecess,
        offsetUV: [-0.075 * S, 0.005 * S], surfaceOffset: 0.004 * S, parent: animGroup
    });

    const gaugeRimGeo = new THREE.TorusGeometry(0.088 * S, 0.011 * S, 8, 18);
    const gaugeRim = makeMesh('vent_gauge_rim', gaugeRimGeo, matBrass);
    gaugeRim.position.set(-0.075 * S, controlBox.position.y + 0.005 * S, controlBox.position.z + L.ctrlD * 0.5 - L.ctrlRecess + 0.006 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const leverBase = makeMesh('vent_switch_base', makeRoundedBox(0.065 * S, 0.095 * S, 0.028 * S, 0.008 * S, 1, 2.5), matHousing);
    leverBase.position.set(0.105 * S, controlBox.position.y - 0.025 * S, controlBox.position.z + L.ctrlD * 0.5 - L.ctrlRecess + 0.012 * S);
    const leverKnob = makeMesh('vent_switch_knob', makeRoundedBox(0.032 * S, 0.065 * S, 0.042 * S, 0.008 * S, 1, 2.4), matBrass);
    leverKnob.position.set(0.105 * S, controlBox.position.y - 0.015 * S, leverBase.position.z + 0.024 * S);
    leverKnob.rotation.x = -0.35;
    const ledStrip = makeMesh('vent_airflow_led', makeRoundedBox(0.105 * S, 0.028 * S, 0.018 * S, 0.006 * S, 1, 2.5), matGlow, false);
    ledStrip.position.set(0.105 * S, controlBox.position.y + 0.075 * S, controlBox.position.z + L.ctrlD * 0.5 - L.ctrlRecess + 0.009 * S);
    animGroup.add(leverBase, leverKnob, ledStrip);

    // 8. Rear (-Z) Louvered Cooling Manifold & Hazard Stencil Decal (Back-3/4 Polish)
    const rearManifold = markNamedPart(makeMesh(
        'vent_rear_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.44 * S, 0.16 * S, 0.024 * S, 1, 2.5)),
        matDark
    ));
    rearManifold.position.set(0, L.baseH + 0.25 * S, -(L.rOuter + 0.04 * S));
    animGroup.add(rearManifold);

    const louverGeo = makeRoundedBox(0.42 * S, 0.026 * S, 0.046 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const lv = makeMesh(`vent_rear_louver_${i + 1}`, louverGeo, matHousing);
        lv.position.set(0, L.baseH + 0.14 * S + i * 0.068 * S, rearManifold.position.z - 0.076 * S);
        lv.rotation.x = 0.32;
        animGroup.add(lv);
    }
    louverGeo.dispose();

    const matHazard = makeCanvasDecal('mat_vent_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A823';
        for (let x = -h; x < w + h; x += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 18, 0);
            ctx2d.lineTo(x - 10, h); ctx2d.lineTo(x - 28, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.14, h * 0.22, w * 0.72, h * 0.56);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('UPDRAFT', w * 0.5, h * 0.5, w * 0.64);
    }, { width: 256, height: 128, roughness: 0.55 });
    mountSurfaceDecal('vent_hazard_stencil', rearManifold, matHazard, [0.42 * S, 0.11 * S], {
        face: '-z', offsetUV: [0, 0.13 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 9. Asymmetric Status Beacon Mast (Strictly Outside Rotor Sweep)
    const mastX = 0.56 * S;
    const mastZ = 0.52 * S;
    const mastTopY = L.drumTopY + 0.06 * S;
    makeStrutBetween('vent_beacon_mast', [mastX, L.baseH - 0.01 * S, mastZ], [mastX, mastTopY, mastZ], 0.026 * S, matDark, {
        embed: 0.015 * S, radialSeg: 10, parent: animGroup
    });
    makeStrutBetween('vent_beacon_brace', [mastX * 0.74, L.drumTopY - 0.12 * S, mastZ * 0.74], [mastX, L.drumTopY - 0.12 * S, mastZ], 0.020 * S, matDark, {
        embed: 0.02 * S, radialSeg: 8, parent: animGroup
    });
    const beaconCollar = makeMesh(
        'vent_beacon_collar',
        makeLatheProfile([[0.056 * S, 0], [0.056 * S, 0.035 * S], [0.044 * S, 0.052 * S], [0, 0.052 * S]], 12),
        matBrass
    );
    beaconCollar.position.set(mastX, mastTopY - 0.01 * S, mastZ);
    const beaconDome = markNamedPart(makeMesh(
        'vent_status_beacon',
        new THREE.SphereGeometry(0.048 * S, 12, 8),
        matGlow,
        false
    ));
    beaconDome.position.set(mastX, mastTopY + 0.052 * S, mastZ);
    animGroup.add(beaconCollar, beaconDome);

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.portX + 0.01 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX + 0.01 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [0, L.topSocketY, 0], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider(basePlinth, { name: 'col_vent_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(drumOuter, { name: 'col_vent_drum', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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