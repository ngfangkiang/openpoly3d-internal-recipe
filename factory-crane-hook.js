// Asset: factory_crane_hook | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Z-Sheave Rotor + Y-Swivel Hook + Z-Safety Latch)
// Vinyl-Industrial PBR: Painted Cheek Plates, Forged Brushed Steel Hook, Grooved Pulleys, Rubber Bumpers & Telemetry Decals

export const meta = {
    id: 'factory_crane_hook',
    name: 'Factory Crane Hook',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'crane_hoist', 'pipe_ports'],
    sceneTags: ['crane', 'hook', 'pulley', 'hoist', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'foundry_orange', 'steel_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sheaveCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasSafetyCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Twin-Sheave Hazard Hook', values: { colorway: 'hazard_yellow', accentColor: '', sheaveCount: 2, hasSafetyCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single Hoist', values: { colorway: 'steel_blue', accentColor: '', sheaveCount: 1, hasSafetyCage: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Foundry 25T Block', values: { colorway: 'foundry_orange', accentColor: '', sheaveCount: 2, hasSafetyCage: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Active', values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', sheaveCount: 2, hasSafetyCage: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Caged Single-Sheave Rig', values: { colorway: 'steel_blue', accentColor: '#00E5FF', sheaveCount: 1, hasSafetyCage: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['factory_overhead_gantry', 'factory_cable_winch_drum', 'factory_hydraulic_press', 'factory_cargo_pallet_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'foundry_orange', 'steel_blue'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sheaveCount = clampInt(options.sheaveCount, 1, 2, 2);
    const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, sheaveCount, hasSafetyCage, nightMode, scale: S });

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
        hazard_yellow: { shell: '#E6A817', frame: '#363D47', hook: '#B8C4D0', pulley: '#D4A24C', latch: '#C93B4B', rubber: '#23272E', glow: '#FF9E2C' },
        foundry_orange: { shell: '#D95D24', frame: '#323842', hook: '#C2CCD6', pulley: '#C89B54', latch: '#E6B830', rubber: '#22262C', glow: '#FF6B2B' },
        steel_blue: { shell: '#3B6EA5', frame: '#2E3540', hook: '#C6D0DC', pulley: '#B8C4D0', latch: '#D9483B', rubber: '#20242A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);
    const isTwin = sheaveCount === 2;

    const L = strictLayout({
        S,
        isTwin: isTwin ? 1 : 0,
        blockW: 0.68 * S,
        blockH: 0.74 * S,
        blockD: (isTwin ? 0.42 : 0.26) * S,
        cheekThick: 0.056 * S,
        swivelY: 0.72 * S,
        crossheadY: 0.79 * S,
        sheaveY: 1.16 * S,
        rSheave: 0.24 * S,
        rAxle: 0.068 * S,
        rCable: 0.018 * S,
        sheaveSpacingZ: isTwin ? 0.14 * S : 0,
        topShoulderY: 1.50 * S,
        topBeamY: 1.76 * S,
        topShackleY: 1.96 * S,
        rBeacon: 0.056 * S,
        rGauge: 0.088 * S
    });

    const cheekCenterZ = L.blockD * 0.5 - L.cheekThick * 0.5;
    const sheaveZs = isTwin ? [-L.sheaveSpacingZ * 0.5, L.sheaveSpacingZ * 0.5] : [0];

    const matShell = makeMat('mat_crane_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.36,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_crane_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.50, metalness: 0.44, hdrMetalness: 0.78,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matHook = makeMat('mat_crane_hook', 'metal_hardware', {
        color: pal.hook, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matPulley = makeMat('mat_crane_pulley', 'metal_hardware', {
        color: pal.pulley, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matCable = makeMat('mat_crane_cable', 'metal_hardware', {
        color: '#464E59', roughness: 0.46, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'knurled_grip'
    });
    const matLatch = makeMat('mat_crane_latch', 'cloth_accent', {
        color: pal.latch, roughness: 0.36, metalness: 0.22, hdrMetalness: 0.46
    });
    const matRubber = makeMat('mat_crane_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_crane_glass', 'glass_clear', {
        color: '#CFE8F7', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matBeacon = makeMat('mat_crane_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crane_shell) matByName.mat_crane_shell.color.set(p.shell);
        if (matByName.mat_crane_frame) matByName.mat_crane_frame.color.set(p.frame);
        if (matByName.mat_crane_hook) matByName.mat_crane_hook.color.set(p.hook);
        if (matByName.mat_crane_pulley) matByName.mat_crane_pulley.color.set(p.pulley);
        if (matByName.mat_crane_latch) matByName.mat_crane_latch.color.set(p.latch);
        if (matByName.mat_crane_rubber) matByName.mat_crane_rubber.color.set(p.rubber);
        if (matByName.mat_crane_beacon) {
            matByName.mat_crane_beacon.color.set(g);
            setDayEmissive(matByName.mat_crane_beacon, g, 0.28);
            setNightEmissive(matByName.mat_crane_beacon, g, 1.55);
        }
    });

    const cheekPts = [
        [-0.24 * S, -0.40 * S],
        [0.24 * S, -0.40 * S],
        [0.34 * S, -0.14 * S],
        [0.34 * S, 0.14 * S],
        [0.25 * S, 0.34 * S],
        [-0.25 * S, 0.34 * S],
        [-0.34 * S, 0.14 * S],
        [-0.34 * S, -0.14 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.014 * S, {
        axis: 'z', cornerRadius: 0.042 * S, cornerSegments: 3, bevelSegments: 2
    }));
    const cheekFront = markNamedPart(makeMesh('crane_cheek_front', cheekGeo, matShell));
    cheekFront.position.set(0, L.sheaveY, cheekCenterZ);
    const cheekBack = markNamedPart(makeMesh('crane_cheek_back', cheekGeo, matShell));
    cheekBack.position.set(0, L.sheaveY, -cheekCenterZ);
    animGroup.add(cheekFront, cheekBack);
    cheekGeo.dispose();

    const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.16 * S, 0.022 * S, 0.008 * S, 2, 2.5));
    const skirtFront = makeMesh('crane_skirt_panel_front', skirtGeo, matFrame);
    skirtFront.position.set(0, L.sheaveY - 0.28 * S, L.blockD * 0.5 + 0.009 * S);
    const skirtBack = makeMesh('crane_skirt_panel_back', skirtGeo, matFrame);
    skirtBack.position.set(0, L.sheaveY - 0.28 * S, -(L.blockD * 0.5 + 0.009 * S));
    animGroup.add(skirtFront, skirtBack);
    skirtGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_crane_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2228';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F0B418';
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, h);
            ctx2d.lineTo(i + 32, h);
            ctx2d.lineTo(i + 32 + h * 0.65, 0);
            ctx2d.lineTo(i + h * 0.65, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#16191F';
        ctx2d.fillRect(w * 0.16, h * 0.22, w * 0.68, h * 0.56);
        ctx2d.strokeStyle = '#F0B418';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.16, h * 0.22, w * 0.68, h * 0.56);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(isTwin ? 'MAX 25T' : 'MAX 12T', w * 0.5, h * 0.52, w * 0.60);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.08 });

    mountSurfaceDecal('crane_hazard_front', skirtFront, matHazardDecal, [0.38 * S, 0.13 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('crane_hazard_back', skirtBack, matHazardDecal, [0.38 * S, 0.13 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const crosshead = markNamedPart(makeMesh('crane_crosshead_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.15 * S, L.blockD - 0.012 * S, 0.022 * S, 2, 2.45)), matFrame));
    crosshead.position.set(0, L.crossheadY, 0);
    animGroup.add(crosshead);

    const topBridge = makeMesh('crane_top_spreader', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.095 * S, L.blockD - 0.016 * S, 0.018 * S, 2, 2.45)), matFrame);
    topBridge.position.set(0, L.topShoulderY - 0.025 * S, 0);
    animGroup.add(topBridge);

    const workLight = makeMesh('crane_work_light_bar', makeRoundedBox(0.24 * S, 0.022 * S, 0.05 * S, 0.006 * S, 1, 2.4), matBeacon, false);
    workLight.position.set(0, L.crossheadY - 0.070 * S, L.blockD * 0.34);
    animGroup.add(workLight);

    const axleCapGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.028 * S],
        [0.086 * S, 0.044 * S], [0.068 * S, 0.048 * S], [0, 0.048 * S]
    ], 16);
    const axleCapFront = makeMesh('crane_axle_cap_front', axleCapGeo, matFrame);
    axleCapFront.rotation.x = Math.PI * 0.5;
    axleCapFront.position.set(0, L.sheaveY, L.blockD * 0.5 - 0.006 * S);
    const axleCapBack = makeMesh('crane_axle_cap_back', axleCapGeo, matFrame);
    axleCapBack.rotation.x = -Math.PI * 0.5;
    axleCapBack.position.set(0, L.sheaveY, -(L.blockD * 0.5 - 0.006 * S));
    animGroup.add(axleCapFront, axleCapBack);
    axleCapGeo.dispose();

    const boltGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.020 * S, 0.018 * S], [0.014 * S, 0.024 * S], [0, 0.024 * S]
    ], 6);
    const boltOffsets = [
        [-0.22 * S, 0.24 * S], [0.22 * S, 0.24 * S],
        [-0.25 * S, -0.04 * S], [0.25 * S, -0.04 * S]
    ];
    for (const sz of [-1, 1]) {
        for (let b = 0; b < boltOffsets.length; b++) {
            const [bx, by] = boltOffsets[b];
            const bolt = makeMesh(`crane_cheek_bolt_${sz > 0 ? 'f' : 'b'}_${b + 1}`, boltGeo, matHook);
            bolt.rotation.x = sz * Math.PI * 0.5;
            bolt.position.set(bx, L.sheaveY + by, sz * (L.blockD * 0.5 - 0.004 * S));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const gaugeHousingGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.030 * S],
        [L.rGauge * 0.86, 0.036 * S], [0, 0.036 * S]
    ], 18);
    const gaugeHousing = markNamedPart(makeMesh('crane_load_gauge_housing', gaugeHousingGeo, matFrame));
    gaugeHousing.rotation.x = Math.PI * 0.5;
    gaugeHousing.position.set(-0.14 * S, L.sheaveY + 0.16 * S, L.blockD * 0.5 - 0.006 * S);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_crane_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141921';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E6A817';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 0.78, Math.PI * 1.92);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 1.92, Math.PI * 2.22);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LOAD', w * 0.5, h * 0.74, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const gaugeDialDiameter = L.rGauge * 2 * 0.80;
    mountSurfaceDecal('crane_load_gauge_face', gaugeHousing, matGaugeDecal, [gaugeDialDiameter, gaugeDialDiameter], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const conduitBossGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.025 * S],
        [0.036 * S, 0.030 * S], [0.036 * S, 0.070 * S], [0, 0.070 * S]
    ], 12);
    const conduitBoss = makeMesh('crane_conduit_port', conduitBossGeo, matFrame);
    conduitBoss.rotation.z = Math.PI * 0.5;
    conduitBoss.position.set(-0.27 * S, L.sheaveY + 0.16 * S, 0);
    animGroup.add(conduitBoss);
    conduitBossGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.sheaveY, 0], {
        role: 'sheave_rotor',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const axleShaftGeo = makeLatheProfile([
        [0, -L.blockD * 0.46], [L.rAxle, -L.blockD * 0.46],
        [L.rAxle, L.blockD * 0.46], [0, L.blockD * 0.46]
    ], 14);
    axleShaftGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('crane_sheave_axle', axleShaftGeo, matFrame));
    axleShaftGeo.dispose();

    const sheaveW = 0.092 * S;
    const sheaveGeo = makeLatheProfile([
        [0, -sheaveW * 0.5],
        [L.rAxle * 1.15, -sheaveW * 0.5],
        [L.rAxle * 1.15, -sheaveW * 0.34],
        [L.rSheave * 0.76, -sheaveW * 0.34],
        [L.rSheave * 0.86, -sheaveW * 0.50],
        [L.rSheave, -sheaveW * 0.48],
        [L.rSheave, -sheaveW * 0.34],
        [L.rSheave * 0.84, -sheaveW * 0.14],
        [L.rSheave * 0.82, 0],
        [L.rSheave * 0.84, sheaveW * 0.14],
        [L.rSheave, sheaveW * 0.34],
        [L.rSheave, sheaveW * 0.48],
        [L.rSheave * 0.86, sheaveW * 0.50],
        [L.rSheave * 0.76, sheaveW * 0.34],
        [L.rAxle * 1.15, sheaveW * 0.34],
        [L.rAxle * 1.15, sheaveW * 0.5],
        [0, sheaveW * 0.5]
    ], 24);
    sheaveGeo.rotateX(Math.PI * 0.5);

    const spokeGeo = makeRoundedBox(L.rSheave * 1.44, 0.036 * S, sheaveW * 0.66, 0.008 * S, 1, 2.5);
    for (let i = 0; i < sheaveZs.length; i++) {
        const zPos = sheaveZs[i];
        const wheel = markNamedPart(makeMesh(`crane_sheave_wheel_${i + 1}`, sheaveGeo, matPulley));
        wheel.position.set(0, 0, zPos);
        rotorPivot.add(wheel);

        const spA = makeMesh(`crane_sheave_spoke_${i + 1}_a`, spokeGeo, matFrame);
        spA.position.set(0, 0, zPos);
        const spB = makeMesh(`crane_sheave_spoke_${i + 1}_b`, spokeGeo, matFrame);
        spB.position.set(0, 0, zPos);
        spB.rotation.z = Math.PI * 0.5;
        rotorPivot.add(spA, spB);
    }
    sheaveGeo.dispose();
    spokeGeo.dispose();

    const cableX = L.rSheave * 0.85;
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.034 * S, 0.052 * S],
        [0.024 * S, 0.068 * S], [0, 0.068 * S]
    ], 10);
    for (let i = 0; i < sheaveZs.length; i++) {
        const zPos = sheaveZs[i];
        for (const sx of [-1, 1]) {
            const cablePts = [
                [sx * cableX, L.sheaveY - 0.02 * S, zPos],
                [sx * cableX, L.topShoulderY + 0.06 * S, zPos],
                [sx * (cableX * 0.88), L.topBeamY - 0.01 * S, zPos]
            ];
            const cableGeo = makeTaperedTube(cablePts, [L.rCable, L.rCable, L.rCable], 10, 8, { capEnds: true });
            const cable = makeMesh(`crane_hoist_cable_${i + 1}_${sx > 0 ? 'l' : 'r'}`, cableGeo, matCable);
            animGroup.add(cable);
            cableGeo.dispose();

            const ferrule = makeMesh(`crane_cable_ferrule_${i + 1}_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matHook);
            ferrule.position.set(sx * (cableX * 0.88), L.topBeamY - 0.085 * S, zPos);
            animGroup.add(ferrule);
        }
    }
    ferruleGeo.dispose();

    const topEqualizer = markNamedPart(makeMesh('crane_top_equalizer_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.11 * S, L.blockD * 0.76, 0.022 * S, 2, 2.5)), matShell));
    topEqualizer.position.set(0, L.topBeamY, 0);
    animGroup.add(topEqualizer);

    const shackleBowPts = [
        [-0.085 * S, L.topBeamY + 0.035 * S, 0],
        [-0.095 * S, L.topBeamY + 0.135 * S, 0],
        [-0.052 * S, L.topShackleY, 0],
        [0, L.topShackleY + 0.018 * S, 0],
        [0.052 * S, L.topShackleY, 0],
        [0.095 * S, L.topBeamY + 0.135 * S, 0],
        [0.085 * S, L.topBeamY + 0.035 * S, 0]
    ];
    const shackleBowGeo = makeTaperedTube(shackleBowPts, 0.026 * S, 16, 10, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('crane_top_shackle_bow', shackleBowGeo, matHook)));
    shackleBowGeo.dispose();

    const shacklePinGeo = makeLatheProfile([
        [0, -0.135 * S], [0.024 * S, -0.135 * S], [0.024 * S, 0.135 * S], [0, 0.135 * S]
    ], 12);
    shacklePinGeo.rotateZ(-Math.PI * 0.5);
    const shacklePin = makeMesh('crane_top_shackle_pin', shacklePinGeo, matFrame);
    shacklePin.position.set(0, L.topBeamY + 0.055 * S, 0);
    animGroup.add(shacklePin);
    shacklePinGeo.dispose();

    const beaconX = 0.20 * S;
    const beaconMount = makeMesh('crane_beacon_base', makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.034 * S],
        [0.054 * S, 0.048 * S], [0, 0.048 * S]
    ], 12), matFrame);
    beaconMount.position.set(beaconX, L.topShoulderY - 0.005 * S, 0);
    const beaconDome = markNamedPart(makeMesh('crane_warning_beacon', makeLatheProfile([
        [0, 0], [L.rBeacon * 0.88, 0], [L.rBeacon, 0.028 * S],
        [L.rBeacon * 0.90, 0.068 * S], [L.rBeacon * 0.52, 0.096 * S], [0, 0.104 * S]
    ], 14), matBeacon, false));
    beaconDome.position.set(beaconX, L.topShoulderY + 0.038 * S, 0);
    const beaconLens = makeMesh('crane_beacon_glass', makeLatheProfile([
        [0, 0], [L.rBeacon * 1.08, 0], [L.rBeacon * 1.14, 0.034 * S],
        [L.rBeacon * 1.02, 0.080 * S], [L.rBeacon * 0.58, 0.110 * S], [0, 0.118 * S]
    ], 14), matGlass, false);
    beaconLens.position.set(beaconX, L.topShoulderY + 0.036 * S, 0);
    animGroup.add(beaconMount, beaconDome, beaconLens);

    if (hasSafetyCage) {
        const grabR = 0.020 * S;
        for (const sx of [-1, 1]) {
            const barPts = [
                [sx * 0.30 * S, L.sheaveY + 0.16 * S, 0],
                [sx * 0.40 * S, L.sheaveY + 0.15 * S, 0],
                [sx * 0.42 * S, L.sheaveY, 0],
                [sx * 0.40 * S, L.sheaveY - 0.15 * S, 0],
                [sx * 0.30 * S, L.sheaveY - 0.16 * S, 0]
            ];
            const barGeo = makeTaperedTube(barPts, grabR, 14, 8, { capEnds: true });
            animGroup.add(makeMesh(`crane_grab_bar_${sx > 0 ? 'l' : 'r'}`, barGeo, matFrame));
            barGeo.dispose();

            const gripGeo = makeLatheProfile([
                [0, -0.09 * S], [grabR * 1.48, -0.09 * S],
                [grabR * 1.56, 0], [grabR * 1.48, 0.09 * S], [0, 0.09 * S]
            ], 12);
            const grip = makeMesh(`crane_grab_grip_${sx > 0 ? 'l' : 'r'}`, gripGeo, matRubber);
            grip.position.set(sx * 0.418 * S, L.sheaveY, 0);
            animGroup.add(grip);
            gripGeo.dispose();
        }

        const bumperGeo = makeRoundedBox(0.11 * S, 0.075 * S, L.blockD + 0.038 * S, 0.018 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            const botBumper = makeMesh(`crane_rubber_bumper_bot_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
            botBumper.position.set(sx * 0.24 * S, L.crossheadY - 0.02 * S, 0);
            animGroup.add(botBumper);
        }
        bumperGeo.dispose();

        const guardGeo = makeRoundedBox(0.09 * S, 0.065 * S, L.blockD * 0.72, 0.014 * S, 1, 2.4);
        for (const sx of [-1, 1]) {
            const guard = makeMesh(`crane_cable_guard_${sx > 0 ? 'l' : 'r'}`, guardGeo, matRubber);
            guard.position.set(sx * cableX, L.topShoulderY + 0.018 * S, 0);
            animGroup.add(guard);
        }
        guardGeo.dispose();
    }

    const swivelPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.swivelY, 0], {
        role: 'hook_swivel',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const collarGeo = makeLatheProfile([
        [0, -0.15 * S], [0.062 * S, -0.15 * S], [0.068 * S, -0.11 * S],
        [0.105 * S, -0.10 * S], [0.105 * S, -0.02 * S], [0.088 * S, 0.01 * S],
        [0.048 * S, 0.01 * S], [0.048 * S, 0.08 * S], [0, 0.08 * S]
    ], 16);
    swivelPivot.add(markNamedPart(makeMesh('crane_swivel_collar', collarGeo, matHook)));
    collarGeo.dispose();

    const nutGeo = makeLatheProfile([
        [0, -0.095 * S], [0.098 * S, -0.095 * S], [0.098 * S, -0.032 * S], [0, -0.032 * S]
    ], 6);
    swivelPivot.add(makeMesh('crane_swivel_locknut', nutGeo, matFrame));
    nutGeo.dispose();

    const hookPts = [
        [0, -0.13 * S, 0],
        [-0.035 * S, -0.23 * S, 0],
        [-0.115 * S, -0.37 * S, 0],
        [-0.105 * S, -0.53 * S, 0],
        [0.015 * S, -0.635 * S, 0],
        [0.160 * S, -0.585 * S, 0],
        [0.228 * S, -0.455 * S, 0],
        [0.205 * S, -0.355 * S, 0]
    ];
    const hookRadii = [
        0.056 * S, 0.062 * S, 0.072 * S, 0.082 * S,
        0.088 * S, 0.070 * S, 0.050 * S, 0.034 * S
    ];
    const hookGeo = makeTaperedTube(hookPts, hookRadii, 28, 14, {
        aspect: 0.72, normalHint: [0, 0, 1], capEnds: true
    });
    swivelPivot.add(markNamedPart(makeMesh('crane_forged_hook', hookGeo, matHook)));
    hookGeo.dispose();

    const spinePts = [
        [-0.062 * S, -0.27 * S, 0],
        [-0.145 * S, -0.40 * S, 0],
        [-0.138 * S, -0.54 * S, 0],
        [-0.008 * S, -0.668 * S, 0],
        [0.148 * S, -0.618 * S, 0]
    ];
    const spineGeo = makeTaperedTube(spinePts, [0.022 * S, 0.028 * S, 0.032 * S, 0.034 * S, 0.022 * S], 16, 10, {
        aspect: 0.65, normalHint: [0, 0, 1], capEnds: true
    });
    swivelPivot.add(makeMesh('crane_hook_spine_rib', spineGeo, matFrame));
    spineGeo.dispose();

    const latchEar = makeMesh('crane_latch_clevis_ear', makeRoundedBox(0.056 * S, 0.056 * S, 0.066 * S, 0.012 * S, 1, 2.5), matFrame);
    latchEar.position.set(0.036 * S, -0.205 * S, 0);
    swivelPivot.add(latchEar);

    const latchPivot = markNamedPart(mountPivotAtLocal('latch_pivot', swivelPivot, [0.048 * S, -0.205 * S, 0], {
        role: 'safety_latch',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-45, 0] }
    }));
    const latchOffset = makeOffsetGroup(latchPivot, 'latch_offset', { rot: [0, 0, 0] });

    const latchSpringGeo = makeLatheProfile([
        [0, -0.040 * S], [0.022 * S, -0.040 * S], [0.022 * S, 0.040 * S], [0, 0.040 * S]
    ], 10);
    latchSpringGeo.rotateX(Math.PI * 0.5);
    latchOffset.add(makeMesh('crane_latch_pin', latchSpringGeo, matHook));
    latchSpringGeo.dispose();

    const latchDx = 0.148 * S;
    const latchDy = -0.145 * S;
    const latchLen = Math.hypot(latchDx, latchDy);
    const latchAng = Math.atan2(latchDy, latchDx);
    const latchBar = markNamedPart(makeMesh('crane_safety_latch', bakeConvexEdgeHighlight(makeRoundedBox(latchLen, 0.026 * S, 0.046 * S, 0.008 * S, 1, 2.5)), matLatch));
    latchBar.position.set(latchDx * 0.5, latchDy * 0.5, 0);
    latchBar.rotation.z = latchAng;
    latchOffset.add(latchBar);

    const latchPad = makeMesh('crane_latch_tip_pad', makeRoundedBox(0.034 * S, 0.036 * S, 0.052 * S, 0.008 * S, 1, 2.4), matRubber);
    latchPad.position.set(latchDx * 0.96, latchDy * 0.96, 0);
    latchPad.rotation.z = latchAng;
    latchOffset.add(latchPad);

    addSocket('port_a', animGroup, [0, L.topShackleY, 0], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-0.34 * S, L.sheaveY + 0.16 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('cargo_hook_slot', swivelPivot, [0.04 * S, -0.53 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([cheekFront, cheekBack, crosshead], { name: 'col_sheave_block', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(topEqualizer, { name: 'col_hoist_head', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(swivelPivot, { name: 'col_swivel_hook', type: 'capsule', parentNode: swivelPivot, layer: 'mechanism' });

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