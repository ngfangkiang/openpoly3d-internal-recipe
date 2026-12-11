// Asset: rocket_rcs_block | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Quad-nozzle spacecraft Reaction Control System thruster block with gimbaled manifold, reaction flywheel & modular thermal/COPV kits.

export const meta = {
    id: 'rocket_rcs_block',
    name: 'Rocket RCS Thruster Block',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'rcs_thrusters'],
    sceneTags: ['rocket', 'rcs', 'thruster', 'spacecraft', 'propulsion', 'space', 'machinery', 'orbital'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apollo_white', options: ['apollo_white', 'orbital_gold', 'stealth_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        nozzleLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasThermalShield: { type: 'boolean', group: 'structure', default: true },
        hasPropellantTanks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apollo Orbital Quad',
            values: { colorway: 'apollo_white', accentColor: '', nozzleLength: 1.0, hasThermalShield: true, hasPropellantTanks: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stripped Micro Thruster',
            values: { colorway: 'stealth_carbon', accentColor: '', nozzleLength: 0.8, hasThermalShield: false, hasPropellantTanks: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Deep-Space Block',
            values: { colorway: 'orbital_gold', accentColor: '', nozzleLength: 1.25, hasThermalShield: true, hasPropellantTanks: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Active Burn Telemetry',
            values: { colorway: 'apollo_white', accentColor: '#00E5FF', nozzleLength: 1.05, hasThermalShield: true, hasPropellantTanks: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Exposed COPV Variant',
            values: { colorway: 'orbital_gold', accentColor: '#FF9E2C', nozzleLength: 1.15, hasThermalShield: false, hasPropellantTanks: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_docking_ring', 'cryo_fuel_manifold', 'solar_wing_actuator', 'eva_thruster_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apollo_white', 'orbital_gold', 'stealth_carbon'], 'apollo_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const nozzleLength = clamp(options.nozzleLength, 0.8, 1.25, 1.0);
    const hasThermalShield = options.hasThermalShield !== undefined ? Boolean(options.hasThermalShield) : true;
    const hasPropellantTanks = options.hasPropellantTanks !== undefined ? Boolean(options.hasPropellantTanks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, nozzleLength, hasThermalShield, hasPropellantTanks, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apollo_white: { pod: '#E6ECF2', frame: '#3A414A', nozzle: '#8E99A6', foil: '#D4A24C', base: '#252932', tank: '#C93B4B', glow: '#00E5FF' },
        orbital_gold: { pod: '#DCE2E8', frame: '#2E343E', nozzle: '#A4B0BE', foil: '#E0AC3F', base: '#22262E', tank: '#2F6FD6', glow: '#FF9E2C' },
        stealth_carbon: { pod: '#424954', frame: '#262B33', nozzle: '#7C8794', foil: '#B8C4D0', base: '#1B1E24', tank: '#D4A24C', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.apollo_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.06 * S,
        baseH: 0.14 * S,
        baseD: 1.06 * S,
        collarH: 0.24 * S,
        portY: 0.25 * S,
        portX: 0.56 * S,
        gimbalY: 0.42 * S,
        podW: 0.56 * S,
        podH: 0.42 * S,
        podD: 0.56 * S,
        podCenterY: 0.24 * S,
        nozzleStart: 0.27 * S,
        nozzleLen: 0.34 * nozzleLength * S,
        rNozzleBase: 0.088 * S,
        rNozzleNeck: 0.056 * S,
        rNozzleExit: 0.128 * S,
        rThroat: 0.042 * S,
        rGyro: 0.22 * S,
        gyroLocalY: 0.48 * S,
        rTank: 0.135 * S,
        rGauge: 0.082 * S,
        rBeacon: 0.052 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matBase = makeMat('mat_rcs_base', 'stone_mineral', {
        color: pal.base, roughness: 0.86, metalness: 0.04, microKind: 'carbon_weave'
    });
    const matPod = makeMat('mat_rcs_pod', 'primary_surface', {
        color: pal.pod, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_rcs_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matNozzle = makeMat('mat_rcs_nozzle', 'metal_hardware', {
        color: pal.nozzle, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_rcs_rotor', 'metal_hardware', {
        color: pal.foil, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matFoil = makeMat('mat_rcs_foil', 'metal_hardware', {
        color: pal.foil, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'cloth_fold'
    });
    const matTank = makeMat('mat_rcs_tank', 'cloth_accent', {
        color: pal.tank, roughness: 0.42, metalness: 0.16
    });
    const matGlow = makeMat('mat_rcs_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apollo_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rcs_base) matByName.mat_rcs_base.color.set(p.base);
        if (matByName.mat_rcs_pod) matByName.mat_rcs_pod.color.set(p.pod);
        if (matByName.mat_rcs_frame) matByName.mat_rcs_frame.color.set(p.frame);
        if (matByName.mat_rcs_nozzle) matByName.mat_rcs_nozzle.color.set(p.nozzle);
        if (matByName.mat_rcs_rotor) matByName.mat_rcs_rotor.color.set(p.foil);
        if (matByName.mat_rcs_foil) matByName.mat_rcs_foil.color.set(p.foil);
        if (matByName.mat_rcs_tank) matByName.mat_rcs_tank.color.set(p.tank);
        if (matByName.mat_rcs_glow) {
            matByName.mat_rcs_glow.color.set(g);
            setDayEmissive(matByName.mat_rcs_glow, g, 0.32);
            setNightEmissive(matByName.mat_rcs_glow, g, 1.65);
        }
    });

    // ---- 1. Static Hull Mounting Plinth & Lower Manifold ----
    const basePlinth = markNamedPart(makeMesh(
        'rcs_hull_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, L.smooth)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const lowerCollar = markNamedPart(makeMesh(
        'rcs_manifold_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, L.collarH, 0.76 * S, 0.04 * S, 2, L.smooth)),
        matFrame
    ));
    lowerCollar.position.set(0, L.baseH + L.collarH * 0.5 - 0.015 * S, 0);
    animGroup.add(lowerCollar);

    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.026 * S], [0.024 * S, 0.036 * S], [0, 0.036 * S]], 6);
    const boltOffsets = [
        [-0.44, -0.44], [0, -0.46], [0.44, -0.44],
        [-0.46, 0], [0.46, 0],
        [-0.44, 0.44], [0, 0.46], [0.44, 0.44]
    ];
    boltOffsets.forEach(([bx, bz], idx) => {
        const bolt = makeMesh(`rcs_flange_bolt_${idx + 1}`, boltGeo, matNozzle);
        bolt.position.set(bx * S, L.baseH - 0.006 * S, bz * S);
        animGroup.add(bolt);
    });
    boltGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.015 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const gusset = makeMesh(`rcs_corner_gusset_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, gussetGeo, matFrame);
            gusset.position.set(sx * 0.36 * S, L.baseH + 0.055 * S, sz * 0.36 * S);
            gusset.rotation.y = Math.PI * 0.25;
            animGroup.add(gusset);
        }
    }
    gussetGeo.dispose();

    // Twin side propellant feed pipe flanges (strictly below gimbal sweep plane)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.04 * S],
        [0.082 * S, 0.04 * S], [0.082 * S, 0.15 * S],
        [0.105 * S, 0.15 * S], [0.105 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const flange = markNamedPart(makeMesh(`rcs_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matNozzle));
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * 0.37 * S, L.portY, 0);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // Front lower telemetry console + circular pressure gauge + status beacon (asymmetric hero focal, clear below gimbal)
    const avionicsBox = markNamedPart(makeMesh(
        'rcs_avionics_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.19 * S, 0.16 * S, 0.02 * S, 2, 2.5)),
        matPod
    ));
    avionicsBox.position.set(-0.18 * S, L.baseH + 0.085 * S, 0.41 * S);
    animGroup.add(avionicsBox);

    const gaugeHousingGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.032 * S],
        [L.rGauge * 0.88, 0.042 * S], [0, 0.042 * S]
    ], 18);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = makeMesh('rcs_gauge_housing', gaugeHousingGeo, matFrame);
    gaugeHousing.position.set(-0.22 * S, L.baseH + 0.092 * S, 0.48 * S);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matGauge = makeCanvasDecal('mat_rcs_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 9; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 6 ? '#FF3B6B' : '#9EB0C4';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.30, h * 0.5 + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.39, h * 0.5 + Math.sin(ang) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.76, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('rcs_pressure_gauge', gaugeHousing, matGauge, [L.rGauge * 1.56, L.rGauge * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const beaconBase = makeMesh(
        'rcs_beacon_base',
        makeLatheProfile([[0, 0], [0.064 * S, 0], [0.064 * S, 0.032 * S], [0.048 * S, 0.048 * S], [0, 0.048 * S]], 12),
        matFrame
    );
    beaconBase.position.set(0.26 * S, L.baseH - 0.005 * S, 0.41 * S);
    const beaconDome = markNamedPart(makeMesh('rcs_status_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 8), matGlow, false));
    beaconDome.position.set(0.26 * S, L.baseH + 0.056 * S, 0.41 * S);
    animGroup.add(beaconBase, beaconDome);

    // Back-3/4 detail: recessed umbilical bulkhead + 4 staggered cooling fins on rear lower collar
    const umbilicalPanel = markNamedPart(makeMesh(
        'rcs_umbilical_panel',
        makeRecessedPanel(0.38 * S, 0.17 * S, 0.08 * S, 0.025 * S, 0.035 * S, 0.008 * S, { upAxis: '-z' }),
        matFrame
    ));
    umbilicalPanel.position.set(0, L.baseH + 0.10 * S, -0.39 * S);
    animGroup.add(umbilicalPanel);

    const finGeo = makeRoundedBox(0.56 * S, 0.024 * S, 0.06 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`rcs_rear_fin_${f + 1}`, finGeo, matNozzle);
        fin.position.set(0, L.baseH + 0.035 * S + f * 0.048 * S, -0.435 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Slewing ring bearing collar bridging static base to gimbaled thruster pod
    const slewRingGeo = makeLatheProfile([
        [0, 0], [0.33 * S, 0], [0.33 * S, 0.045 * S],
        [0.29 * S, 0.055 * S], [0.29 * S, 0.085 * S], [0, 0.085 * S]
    ], 20);
    const slewRing = markNamedPart(makeMesh('rcs_slewing_ring', slewRingGeo, matNozzle));
    slewRing.position.set(0, L.gimbalY - 0.065 * S, 0);
    animGroup.add(slewRing);
    slewRingGeo.dispose();

    // ---- 2. Rotary Gimbaled Quad-Thruster Block (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.gimbalY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const corePod = markNamedPart(makeMesh(
        'rcs_core_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podD, 0.065 * S, 2, L.smooth, 0.94)),
        matPod
    ));
    corePod.position.set(0, L.podCenterY, 0);
    turretYawPivot.add(corePod);

    const coreCap = makeMesh(
        'rcs_core_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.84, 0.06 * S, L.podD * 0.84, 0.02 * S, 2, 2.5)),
        matFrame
    );
    coreCap.position.set(0, L.podCenterY + L.podH * 0.5 + 0.015 * S, 0);
    turretYawPivot.add(coreCap);

    // Front aerospace stencil decal on unobstructed front face of core pod
    const matStencil = makeCanvasDecal('mat_rcs_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E0AC3F';
        ctx2d.fillRect(0, 0, w, h * 0.20);
        ctx2d.fillStyle = '#141820';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION // THRUSTER', w * 0.5, h * 0.15, w * 0.88);
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.fillText('RCS-04', w * 0.5, h * 0.66, w * 0.86);
        ctx2d.fillStyle = '#9EB0C4';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('ATTITUDE QUAD BLOCK', w * 0.5, h * 0.88, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.45 });
    mountSurfaceDecal('rcs_front_stencil', corePod, matStencil, [0.28 * S, 0.12 * S], {
        face: '+z', offsetUV: [0, 0.12 * S], surfaceOffset: 0.005 * S, parent: turretYawPivot
    });

    // 4x Radial Bell Thruster Nozzles (+Z, -Z, +X, -X)
    const chamberGeo = makeLatheProfile([
        [0, 0], [L.rNozzleBase * 1.15, 0], [L.rNozzleBase * 1.15, 0.075 * S],
        [L.rNozzleBase * 0.96, 0.095 * S], [0, 0.095 * S]
    ], 14);
    const nozzleGeo = makeLatheProfile([
        [0, 0.07 * S],
        [L.rThroat, 0.07 * S],
        [L.rNozzleExit * 0.86, L.nozzleLen],
        [L.rNozzleExit, L.nozzleLen],
        [L.rNozzleExit * 0.78, L.nozzleLen * 0.55],
        [L.rNozzleNeck, 0.06 * S],
        [L.rNozzleBase, 0],
        [0, 0]
    ], 18);
    const throatGeo = makeLatheProfile([
        [0, 0], [L.rThroat * 0.92, 0], [L.rThroat * 0.78, 0.055 * S], [0, 0.065 * S]
    ], 12);
    const solenoidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.085 * S, 0.075 * S, 0.014 * S, 1, 2.5));

    const nozzleDirs = [
        { tag: 'fwd', dir: [0, 0, 1], rot: [Math.PI * 0.5, 0, 0], sockRot: [0, 0, 0] },
        { tag: 'aft', dir: [0, 0, -1], rot: [-Math.PI * 0.5, 0, 0], sockRot: [0, Math.PI, 0] },
        { tag: 'left', dir: [1, 0, 0], rot: [0, 0, -Math.PI * 0.5], sockRot: [0, Math.PI * 0.5, 0] },
        { tag: 'right', dir: [-1, 0, 0], rot: [0, 0, Math.PI * 0.5], sockRot: [0, -Math.PI * 0.5, 0] }
    ];

    nozzleDirs.forEach((nd, idx) => {
        const [dx, dy, dz] = nd.dir;
        const baseX = dx * (L.nozzleStart - 0.04 * S);
        const baseY = L.podCenterY - 0.02 * S;
        const baseZ = dz * (L.nozzleStart - 0.04 * S);

        const chamber = makeMesh(`rcs_chamber_${nd.tag}`, chamberGeo, matFrame);
        chamber.position.set(baseX, baseY, baseZ);
        chamber.rotation.set(nd.rot[0], nd.rot[1], nd.rot[2]);
        turretYawPivot.add(chamber);

        const nozzle = markNamedPart(makeMesh(`rcs_nozzle_${nd.tag}`, nozzleGeo, matNozzle));
        nozzle.position.set(dx * (L.nozzleStart + 0.02 * S), baseY, dz * (L.nozzleStart + 0.02 * S));
        nozzle.rotation.set(nd.rot[0], nd.rot[1], nd.rot[2]);
        turretYawPivot.add(nozzle);

        const throat = makeMesh(`rcs_throat_${nd.tag}`, throatGeo, matGlow, false);
        throat.position.set(dx * (L.nozzleStart + 0.075 * S), baseY, dz * (L.nozzleStart + 0.075 * S));
        throat.rotation.set(nd.rot[0], nd.rot[1], nd.rot[2]);
        turretYawPivot.add(throat);

        const solenoid = makeMesh(`rcs_solenoid_${nd.tag}`, solenoidGeo, matRotor);
        solenoid.position.set(dx * (L.nozzleStart - 0.01 * S), baseY + 0.115 * S, dz * (L.nozzleStart - 0.01 * S));
        turretYawPivot.add(solenoid);

        const exitDist = L.nozzleStart + 0.02 * S + L.nozzleLen + 0.01 * S;
        addSocket(`thruster_fx_${idx + 1}`, turretYawPivot, [dx * exitDist, baseY, dz * exitDist], nd.sockRot, {
            accepts: ['vfx_thruster']
        });
    });
    chamberGeo.dispose();
    nozzleGeo.dispose();
    throatGeo.dispose();
    solenoidGeo.dispose();

    // ---- 3. Top Spinning Reaction Flywheel / Regulator (rotor_pivot) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0, L.gyroLocalY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const gyroGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rGyro, L.rGyro * 0.80, 0.45),
        0.065 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }
    ));
    rotorPivot.add(markNamedPart(makeMesh('rcs_gyro_flywheel', gyroGearGeo, matRotor)));
    gyroGearGeo.dispose();

    const gyroHubGeo = makeLatheProfile([
        [0, -0.045 * S], [0.095 * S, -0.045 * S], [0.095 * S, 0.055 * S],
        [0.065 * S, 0.085 * S], [0, 0.085 * S]
    ], 14);
    rotorPivot.add(makeMesh('rcs_gyro_hub', gyroHubGeo, matFrame));
    gyroHubGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rGyro * 1.56, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.5);
    const spokeA = makeMesh('rcs_gyro_spoke_1', spokeGeo, matNozzle);
    spokeA.position.set(0, 0.035 * S, 0);
    const spokeB = makeMesh('rcs_gyro_spoke_2', spokeGeo, matNozzle);
    spokeB.position.set(0, 0.035 * S, 0);
    spokeB.rotation.y = Math.PI * 0.5;
    rotorPivot.add(spokeA, spokeB);
    spokeGeo.dispose();

    // ---- 4. Optional Modular Thermal Shield Kit (hasThermalShield) ----
    if (hasThermalShield) {
        const shieldPlateGeo = makeCurvedPatch(0.24 * S, 0.24 * S, 0.022 * S, 0.25, 0.12, { segX: 6, segY: 4 });
        const guardBarGeo = makeRoundedBox(0.22 * S, 0.026 * S, 0.026 * S, 0.007 * S, 1, 2.5);
        const diagAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
        diagAngles.forEach((ang, idx) => {
            const cx = Math.sin(ang) * 0.31 * S;
            const cz = Math.cos(ang) * 0.31 * S;
            const plate = markNamedPart(makeMesh(`rcs_thermal_shield_${idx + 1}`, shieldPlateGeo, matFoil));
            plate.position.set(cx, L.podCenterY, cz);
            plate.rotation.y = ang;
            turretYawPivot.add(plate);

            const guard = makeMesh(`rcs_shield_brace_${idx + 1}`, guardBarGeo, matFrame);
            guard.position.set(Math.sin(ang) * 0.26 * S, L.podCenterY + 0.19 * S, Math.cos(ang) * 0.26 * S);
            guard.rotation.y = ang + Math.PI * 0.5;
            turretYawPivot.add(guard);
        });
        shieldPlateGeo.dispose();
        guardBarGeo.dispose();
    }

    // ---- 5. Optional Twin COPV Propellant Tanks + Feed Manifold (hasPropellantTanks) ----
    if (hasPropellantTanks) {
        const tankGeo = makeLatheProfile([
            [0, -L.rTank * 1.15],
            [L.rTank * 0.78, -L.rTank * 0.92],
            [L.rTank, -L.rTank * 0.35],
            [L.rTank, L.rTank * 0.35],
            [L.rTank * 0.78, L.rTank * 0.92],
            [0, L.rTank * 1.15]
        ], 16);
        const strapGeo = makeLatheProfile([
            [L.rTank * 0.98, -0.022 * S],
            [L.rTank * 1.08, -0.022 * S],
            [L.rTank * 1.08, 0.022 * S],
            [L.rTank * 0.98, 0.022 * S]
        ], 16);

        const tankCoords = [
            { tag: 'l', x: 0.27 * S, z: -0.27 * S },
            { tag: 'r', x: -0.27 * S, z: -0.27 * S }
        ];
        tankCoords.forEach((tc) => {
            const tankY = L.podCenterY + 0.18 * S;
            const tank = markNamedPart(makeMesh(`rcs_copv_tank_${tc.tag}`, tankGeo, matTank));
            tank.position.set(tc.x, tankY, tc.z);
            turretYawPivot.add(tank);

            const strap = makeMesh(`rcs_tank_strap_${tc.tag}`, strapGeo, matNozzle);
            strap.position.set(tc.x, tankY, tc.z);
            turretYawPivot.add(strap);

            makeStrutBetween(
                `rcs_tank_feed_${tc.tag}`,
                [tc.x, tankY - L.rTank * 0.95, tc.z],
                [tc.x * 0.45, L.podCenterY + 0.04 * S, tc.z * 0.45],
                0.024 * S, matNozzle, { embed: 0.02 * S, radialSeg: 8, parent: turretYawPivot }
            );
        });
        tankGeo.dispose();
        strapGeo.dispose();
    }

    // ---- 6. Standard Pipe Ports & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, lowerCollar, avionicsBox], {
        name: 'col_rcs_base', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider(turretYawPivot, {
        name: 'col_rcs_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism'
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