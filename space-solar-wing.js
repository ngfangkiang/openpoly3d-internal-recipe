// Asset: space_solar_wing | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'space_solar_wing',
    name: 'Space Solar Wing',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'solar_array'],
    sceneTags: ['space', 'solar', 'wing', 'satellite', 'orbital', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'kapton_gold', 'deep_space_dark'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        panelBays: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        wingPitchDeg: { type: 'number', group: 'state', default: 20, min: 0, max: 60, step: 10 },
        hasRadiatorFins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White Array', values: { colorway: 'orbital_white', accentColor: '', panelBays: 3, wingPitchDeg: 20, hasRadiatorFins: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Bay Wing', values: { colorway: 'deep_space_dark', accentColor: '', panelBays: 2, wingPitchDeg: 0, hasRadiatorFins: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Extended 4-Bay Kapton', values: { colorway: 'kapton_gold', accentColor: '', panelBays: 4, wingPitchDeg: 30, hasRadiatorFins: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Eclipse Telemetry Mode', values: { colorway: 'orbital_white', accentColor: '#00E5FF', panelBays: 3, wingPitchDeg: 40, hasRadiatorFins: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Gold Array', values: { colorway: 'kapton_gold', accentColor: '#FF9E2C', panelBays: 3, wingPitchDeg: 10, hasRadiatorFins: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_comm_dish', 'space_docking_ring', 'lunar_rover_mk2', 'orbital_hab_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'kapton_gold', 'deep_space_dark'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const panelBays = clampInt(options.panelBays, 2, 4, 3);
    const wingPitchDeg = clampInt(options.wingPitchDeg, 0, 60, 20);
    const hasRadiatorFins = options.hasRadiatorFins !== undefined ? Boolean(options.hasRadiatorFins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, panelBays, wingPitchDeg, hasRadiatorFins, nightMode, scale: S });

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
        orbital_white: {
            housing: '#DCE4EC',
            truss: '#3A414A',
            kapton: '#D4A24C',
            steel: '#B8C4D0',
            base: '#2B303A',
            cell: '#173A7A',
            glow: '#00E5FF'
        },
        kapton_gold: {
            housing: '#C9B896',
            truss: '#2F3540',
            kapton: '#E0A83C',
            steel: '#C4CDD8',
            base: '#252932',
            cell: '#1B346E',
            glow: '#FF9E2C'
        },
        deep_space_dark: {
            housing: '#4A5260',
            truss: '#272C35',
            kapton: '#C89238',
            steel: '#9AA8B8',
            base: '#1E222A',
            cell: '#132C5C',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bayLen = 0.56 * S;
    const bayGap = 0.045 * S;
    const wingRootX = 0.28 * S;
    const wingSpanOne = panelBays * bayLen + (panelBays - 1) * bayGap;

    const L = strictLayout({
        S,
        panelBays,
        hasRadiatorFins,
        pitchRad: (wingPitchDeg * Math.PI) / 180,
        rBase: 0.58 * S,
        baseH: 0.16 * S,
        housingW: 0.86 * S,
        housingH: 0.56 * S,
        housingD: 0.68 * S,
        housingY: 0.16 * S + 0.28 * S,
        portY: 0.44 * S,
        gimbalY: 0.78 * S,
        rGimbal: 0.26 * S,
        yokeH: 0.44 * S,
        rotorY: 0.42 * S,
        rDrum: 0.15 * S,
        wingRootX,
        bayLen,
        bayGap,
        bayChord: 0.64 * S,
        bayThick: 0.036 * S,
        wingSpanOne,
        rGauge: 0.095 * S,
        rBeacon: 0.048 * S
    });

    const matBase = makeMat('mat_sw_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matHousing = makeMat('mat_sw_housing', 'primary_surface', {
        color: pal.housing,
        roughness: 0.44,
        metalness: 0.12,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTruss = makeMat('mat_sw_truss', 'secondary_trim', {
        color: pal.truss,
        roughness: 0.38,
        metalness: 0.52,
        hdrMetalness: 0.84,
        aoAxis: 'uniform'
    });
    const matKapton = makeMat('mat_sw_kapton', 'metal_hardware', {
        color: pal.kapton,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'uniform'
    });
    const matYawDrum = makeMat('mat_sw_yaw_drum', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matPitchDrum = makeMat('mat_sw_pitch_drum', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matSolarCell = makeMat('mat_sw_solar_cell', 'glass_clear', {
        color: pal.cell,
        roughness: 0.14,
        metalness: 0.42,
        hdrMetalness: 0.55,
        clearcoat: 0.45,
        clearcoatRoughness: 0.12,
        aoAxis: 'uniform'
    });
    const matRadiator = makeMat('mat_sw_radiator', 'primary_surface', {
        color: '#EEF5FB',
        roughness: 0.48,
        metalness: 0.08,
        aoAxis: 'uniform'
    });
    const matGlow = makeMat('mat_sw_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSolarDecal = makeCanvasDecal('mat_sw_cell_grid', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#122E66';
        ctx2d.fillRect(0, 0, w, h);
        const cols = 6;
        const rows = 4;
        const pad = 10;
        const cw = (w - pad * (cols + 1)) / cols;
        const ch = (h - pad * (rows + 1)) / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const x = pad + c * (cw + pad);
                const y = pad + r * (ch + pad);
                ctx2d.fillStyle = (r + c) % 2 === 0 ? '#1A4492' : '#163B80';
                ctx2d.fillRect(x, y, cw, ch);
                ctx2d.strokeStyle = 'rgba(184, 214, 248, 0.45)';
                ctx2d.lineWidth = 2;
                ctx2d.strokeRect(x + 2, y + 2, cw - 4, ch - 4);
                ctx2d.strokeStyle = 'rgba(218, 232, 248, 0.75)';
                ctx2d.lineWidth = 2;
                ctx2d.beginPath();
                ctx2d.moveTo(x + cw * 0.5, y);
                ctx2d.lineTo(x + cw * 0.5, y + ch);
                ctx2d.stroke();
            }
        }
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 512, height: 256, roughness: 0.16, metalness: 0.35, transparent: false });

    const matGaugeDecal = makeCanvasDecal('mat_sw_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (-0.75 + i * 0.214) * Math.PI;
            ctx2d.strokeStyle = i >= 6 ? '#FF9E2C' : '#9AA8B8';
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.38, h * 0.5 + Math.sin(a) * h * 0.38);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kW', w * 0.5, h * 0.78, w * 0.45);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.20,
        nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_sw_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1724';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(6, 6, w - 12, h - 12);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('SOLAR BUS OK', 18, 40, w - 36);
        for (let b = 0; b < 5; b++) {
            const bh = 22 + b * 9;
            ctx2d.fillStyle = b === 4 ? '#FF9E2C' : glowHex;
            ctx2d.fillRect(20 + b * 44, h - 18 - bh, 30, bh);
        }
    }, {
        width: 256,
        height: 128,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sw_base) matByName.mat_sw_base.color.set(p.base);
        if (matByName.mat_sw_housing) matByName.mat_sw_housing.color.set(p.housing);
        if (matByName.mat_sw_truss) matByName.mat_sw_truss.color.set(p.truss);
        if (matByName.mat_sw_kapton) matByName.mat_sw_kapton.color.set(p.kapton);
        if (matByName.mat_sw_yaw_drum) matByName.mat_sw_yaw_drum.color.set(p.steel);
        if (matByName.mat_sw_pitch_drum) matByName.mat_sw_pitch_drum.color.set(p.steel);
        if (matByName.mat_sw_solar_cell) matByName.mat_sw_solar_cell.color.set(p.cell);
        if (matByName.mat_sw_beacon) {
            matByName.mat_sw_beacon.color.set(g);
            setDayEmissive(matByName.mat_sw_beacon, g, 0.30);
            setNightEmissive(matByName.mat_sw_beacon, g, 1.65);
        }
        if (matByName.mat_sw_gauge_dial) {
            setDayEmissive(matByName.mat_sw_gauge_dial, g, 0.22);
            setNightEmissive(matByName.mat_sw_gauge_dial, g, 1.20);
        }
        if (matByName.mat_sw_telemetry_screen) {
            setDayEmissive(matByName.mat_sw_telemetry_screen, g, 0.25);
            setNightEmissive(matByName.mat_sw_telemetry_screen, g, 1.15);
        }
    });

    // ---- 1. Static Orbital Docking Base & Power Bus Housing ----
    const baseGroup = makeGroup('sw_base_assembly');
    animGroup.add(baseGroup);

    const dockingPedestal = markNamedPart(makeMesh(
        'sw_docking_pedestal',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBase, 0],
            [L.rBase, 0.07 * S],
            [L.rBase * 0.92, 0.11 * S],
            [L.rBase * 0.86, L.baseH],
            [0, L.baseH]
        ], 16)),
        matBase
    ));
    baseGroup.add(dockingPedestal);

    const clampGeo = makeRoundedBox(0.11 * S, 0.08 * S, 0.14 * S, 0.015 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const clampMesh = makeMesh(`sw_dock_clamp_${i + 1}`, clampGeo, matKapton);
        clampMesh.position.set(Math.cos(a) * L.rBase * 0.88, 0.06 * S, Math.sin(a) * L.rBase * 0.88);
        clampMesh.rotation.y = -a + Math.PI * 0.5;
        baseGroup.add(clampMesh);
    }
    clampGeo.dispose();

    const housing = markNamedPart(makeMesh(
        'sw_power_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.045 * S, 2, 2.45)),
        matHousing
    ));
    housing.position.set(0, L.housingY, 0);
    baseGroup.add(housing);

    const kaptonBand = makeMesh(
        'sw_kapton_thermal_band',
        makeRoundedBox(L.housingW + 0.024 * S, 0.12 * S, L.housingD + 0.024 * S, 0.02 * S, 2, 2.5),
        matKapton
    );
    kaptonBand.position.set(0, L.baseH + 0.11 * S, 0);
    baseGroup.add(kaptonBand);

    // Front recessed telemetry console (+Z)
    const frontConsole = makeMesh(
        'sw_front_console',
        makeRecessedPanel(0.42 * S, 0.24 * S, 0.06 * S, 0.032 * S, 0.022 * S, 0.008 * S, { face: '+z' }),
        matTruss
    );
    frontConsole.position.set(-0.14 * S, L.housingY + 0.04 * S, L.housingD * 0.5 + 0.02 * S);
    baseGroup.add(frontConsole);
    mountSurfaceDecal('sw_telemetry_screen_decal', frontConsole, matScreenDecal, [0.32 * S, 0.15 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.018 * S,
        surfaceOffset: 0.0045 * S,
        parent: baseGroup
    });

    // Front circular power dial (+Z, right side)
    const dialHousingGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 1.15, 0],
        [L.rGauge * 1.15, 0.035 * S],
        [L.rGauge, 0.045 * S],
        [0, 0.045 * S]
    ], 16);
    dialHousingGeo.rotateX(Math.PI * 0.5);
    const dialHousing = makeMesh('sw_gauge_bezel', dialHousingGeo, matTruss);
    dialHousing.position.set(0.24 * S, L.housingY + 0.04 * S, L.housingD * 0.5 - 0.005 * S);
    baseGroup.add(dialHousing);
    dialHousingGeo.dispose();

    mountSurfaceDecal('sw_power_gauge_decal', dialHousing, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: baseGroup
    });

    // Rear thermal cooling fins (-Z for back_34 detail)
    const rearFinGeo = makeRoundedBox(0.62 * S, 0.034 * S, 0.075 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`sw_rear_heatsink_${f + 1}`, rearFinGeo, matTruss);
        fin.position.set(0, L.baseH + 0.16 * S + f * 0.105 * S, -(L.housingD * 0.5 + 0.025 * S));
        baseGroup.add(fin);
    }
    rearFinGeo.dispose();

    // Side power bus pipe flanges (port_a / port_b)
    const portGeo = makeLatheProfile([
        [0, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.04 * S],
        [0.105 * S, 0.04 * S],
        [0.105 * S, 0.19 * S],
        [0.125 * S, 0.19 * S],
        [0.125 * S, 0.22 * S],
        [0, 0.22 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const portMesh = markNamedPart(makeMesh(`sw_power_port_${tag}`, portGeo, matTruss));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.housingW * 0.5 - 0.02 * S), L.portY, 0);
        baseGroup.add(portMesh);
    }
    portGeo.dispose();

    // Energy capacitor core pivot (core_pivot contract) on front-lower deck
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', baseGroup, [0, L.baseH + 0.11 * S, L.housingD * 0.5 + 0.03 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    const coreRingGeo = new THREE.TorusGeometry(0.068 * S, 0.014 * S, 8, 16);
    corePivot.add(makeMesh('sw_core_collar', coreRingGeo, matTruss));
    coreRingGeo.dispose();
    const coreOrb = makeMesh('sw_core_capacitor', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false);
    corePivot.add(coreOrb);

    // Asymmetric focal accent: side telemetry beacon pod on +X corner (strictly below yaw sweep envelope)
    const beaconPod = makeMesh(
        'sw_side_beacon_pod',
        makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.06 * S], [0.046 * S, 0.08 * S], [0, 0.08 * S]], 10),
        matTruss
    );
    beaconPod.position.set(0.32 * S, L.baseH + L.housingH - 0.01 * S, 0.22 * S);
    const beaconLens = makeMesh('sw_status_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false);
    beaconLens.position.set(0.32 * S, L.baseH + L.housingH + 0.075 * S, 0.22 * S);
    baseGroup.add(beaconPod, beaconLens);

    // ---- 2. Sun-Tracking Rotary Gimbal (turret_yaw_pivot -> rotor_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.gimbalY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 2, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const yawCollar = markNamedPart(makeMesh(
        'sw_yaw_slew_ring',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.08 * S],
            [L.rGimbal, -0.08 * S],
            [L.rGimbal, 0.05 * S],
            [L.rGimbal * 0.84, 0.10 * S],
            [L.rGimbal * 0.78, 0.18 * S],
            [0, 0.18 * S]
        ], 18)),
        matYawDrum
    ));
    turretYawPivot.add(yawCollar);

    const yokeBridge = makeMesh(
        'sw_yoke_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.11 * S, 0.24 * S, 0.025 * S, 2, 2.5)),
        matHousing
    );
    yokeBridge.position.set(0, 0.19 * S, 0);
    turretYawPivot.add(yokeBridge);

    const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.yokeH, 0.20 * S, 0.02 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const arm = makeMesh(`sw_yoke_arm_${sgn > 0 ? 'l' : 'r'}`, yokeArmGeo, matTruss);
        arm.position.set(sgn * 0.22 * S, 0.18 * S + L.yokeH * 0.44, 0);
        turretYawPivot.add(arm);
    }
    yokeArmGeo.dispose();

    // Central pitch rotor pivot (X-axis sun tracking)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0, L.rotorY, 0], {
        role: 'solar_pitch_drive',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-90, 90] }
    }));
    const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_pitch_offset', { rot: [L.pitchRad, 0, 0] });

    const pitchDrumGeo = makeLatheProfile([
        [0, -0.27 * S],
        [L.rDrum, -0.27 * S],
        [L.rDrum, -0.20 * S],
        [L.rDrum * 0.86, -0.18 * S],
        [L.rDrum * 0.86, 0.18 * S],
        [L.rDrum, 0.20 * S],
        [L.rDrum, 0.27 * S],
        [0, 0.27 * S]
    ], 16);
    pitchDrumGeo.rotateZ(Math.PI * 0.5);
    const pitchDrum = markNamedPart(makeMesh('sw_pitch_drive_drum', pitchDrumGeo, matPitchDrum));
    rotorOffset.add(pitchDrum);
    pitchDrumGeo.dispose();

    const drumCollarGeo = makeRoundedBox(0.18 * S, 0.26 * S, 0.26 * S, 0.03 * S, 2, 2.5);
    const drumCollar = makeMesh('sw_center_gearbox', drumCollarGeo, matKapton);
    rotorOffset.add(drumCollar);
    drumCollarGeo.dispose();

    // ---- 3. Twin Deployable Solar Array Wings (+X Left, -X Right) ----
    const wingOffsets = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${tag}_pivot`, rotorOffset, [sgn * L.wingRootX, 0, 0], {
            role: 'wing_deploy_hinge',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: sgn > 0 ? [-15, 85] : [-85, 15] }
        }));
        const wingOffset = makeOffsetGroup(wingPivot, `wing_${tag}_offset`, { rot: [0, 0, 0] });
        wingOffsets.push({ tag, node: wingOffset });

        // Root hinge knuckle bridging drum to wing truss
        const knuckle = makeMesh(
            `sw_wing_knuckle_${tag}`,
            makeRoundedBox(0.12 * S, 0.14 * S, 0.18 * S, 0.022 * S, 2, 2.5),
            matTruss
        );
        knuckle.position.set(sgn * 0.03 * S, 0, 0);
        wingOffset.add(knuckle);

        // Twin longitudinal truss booms running full span of the wing
        const boomLen = L.wingSpanOne + 0.10 * S;
        const boomGeo = makeRoundedBox(boomLen, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const boom = makeMesh(`sw_truss_boom_${tag}_${sz > 0 ? 'f' : 'b'}`, boomGeo, matTruss);
            boom.position.set(sgn * (0.04 * S + boomLen * 0.5), 0, sz * (L.bayChord * 0.5 + 0.024 * S));
            wingOffset.add(boom);
        }
        boomGeo.dispose();

        // Central spine conduit on underside (-Y)
        const spine = makeMesh(
            `sw_wing_spine_${tag}`,
            makeRoundedBox(boomLen * 0.96, 0.038 * S, 0.068 * S, 0.008 * S, 1, 2.5),
            matKapton
        );
        spine.position.set(sgn * (0.04 * S + boomLen * 0.48), -0.028 * S, 0);
        wingOffset.add(spine);

        // Photovoltaic panel bays
        for (let b = 0; b < L.panelBays; b++) {
            const bayCenterX = sgn * (0.08 * S + L.bayLen * 0.5 + b * (L.bayLen + L.bayGap));

            const panelFrame = makeMesh(
                `sw_panel_frame_${tag}_${b + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.bayLen, L.bayThick, L.bayChord, 0.009 * S, 1, 2.5)),
                matHousing
            );
            panelFrame.position.set(bayCenterX, 0, 0);
            wingOffset.add(panelFrame);

            const cellSlab = makeMesh(
                `sw_solar_cell_${tag}_${b + 1}`,
                makeRoundedBox(L.bayLen - 0.05 * S, 0.016 * S, L.bayChord - 0.05 * S, 0.004 * S, 1, 2.4),
                matSolarCell
            );
            cellSlab.position.set(bayCenterX, L.bayThick * 0.5 - 0.002 * S, 0);
            wingOffset.add(cellSlab);

            mountSurfaceDecal(`sw_cell_grid_${tag}_${b + 1}`, cellSlab, matSolarDecal, [L.bayLen - 0.07 * S, L.bayChord - 0.07 * S], {
                face: '+y',
                surfaceOffset: 0.0045 * S,
                parent: wingOffset
            });

            // Underside thermal rib for back_34 / underside detail
            const underRib = makeMesh(
                `sw_panel_rib_${tag}_${b + 1}`,
                makeRoundedBox(0.045 * S, 0.024 * S, L.bayChord + 0.04 * S, 0.006 * S, 1, 2.5),
                matTruss
            );
            underRib.position.set(bayCenterX, -L.bayThick * 0.5 - 0.008 * S, 0);
            wingOffset.add(underRib);

            // Hinge coupler between adjacent bays
            if (b > 0) {
                const jointX = sgn * (0.08 * S + b * (L.bayLen + L.bayGap) - L.bayGap * 0.5);
                for (const sz of [-1, 1]) {
                    const coupler = makeMesh(
                        `sw_bay_hinge_${tag}_${b}_${sz > 0 ? 'f' : 'b'}`,
                        makeRoundedBox(0.065 * S, 0.052 * S, 0.052 * S, 0.01 * S, 1, 2.5),
                        matKapton
                    );
                    coupler.position.set(jointX, 0, sz * (L.bayChord * 0.34));
                    wingOffset.add(coupler);
                }
            }
        }

        // Wingtip end-cap bar + navigation beacon
        const tipX = sgn * (0.08 * S + L.wingSpanOne + 0.03 * S);
        const tipCap = makeMesh(
            `sw_wing_tip_cap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.062 * S, L.bayChord + 0.09 * S, 0.014 * S, 2, 2.5)),
            matTruss
        );
        tipCap.position.set(tipX, 0, 0);
        wingOffset.add(tipCap);

        const tipLight = makeMesh(`sw_tip_beacon_${tag}`, new THREE.SphereGeometry(0.032 * S, 8, 8), matGlow, false);
        tipLight.position.set(tipX + sgn * 0.038 * S, 0, 0);
        wingOffset.add(tipLight);

        // Optional thermal radiator vanes + diagonal root braces (hasRadiatorFins structure knob)
        if (L.hasRadiatorFins) {
            const braceLenX = sgn * 0.24 * S;
            makeStrutBetween(
                `sw_root_brace_${tag}_f`,
                [0, -0.02 * S, 0.06 * S],
                [braceLenX, 0, L.bayChord * 0.5 + 0.02 * S],
                0.016 * S,
                matPitchDrum,
                { embed: 0.018 * S, parent: wingOffset }
            );
            makeStrutBetween(
                `sw_root_brace_${tag}_b`,
                [0, -0.02 * S, -0.06 * S],
                [braceLenX, 0, -(L.bayChord * 0.5 + 0.02 * S)],
                0.016 * S,
                matPitchDrum,
                { embed: 0.018 * S, parent: wingOffset }
            );

            const radVane = makeMesh(
                `sw_radiator_vane_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.bayLen * 0.82, 0.022 * S, 0.16 * S, 0.006 * S, 1, 2.5)),
                matRadiator
            );
            radVane.position.set(sgn * (0.08 * S + L.bayLen * 0.5), 0, -(L.bayChord * 0.5 + 0.11 * S));
            wingOffset.add(radVane);
        }
    }

    // ---- 4. Sockets & Colliders ----
    addSocket('port_a', animGroup, [-(L.housingW * 0.5 + 0.20 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.housingW * 0.5 + 0.20 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseGroup, { name: 'col_solar_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    for (const w of wingOffsets) {
        addAutoCollider(w.node, { name: `col_solar_wing_${w.tag}`, type: 'box', parentNode: w.node, layer: 'mechanism' });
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