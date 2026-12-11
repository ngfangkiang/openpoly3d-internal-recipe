// Asset: solar_array | Pack: green_energy | OpenPoly3D V1.0 Recipe
// Dual-axis photovoltaic solar tracker with yaw slew drive, telescoping tilt actuator, and telemetry cabinet.
export const meta = {
    id: 'solar_array',
    name: 'Dual-Axis Solar Tracker Array',
    pack: 'green_energy',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'solar_tracker'],
    sceneTags: ['solar', 'solar_array', 'photovoltaic', 'green_energy', 'machinery', 'tracker', 'clean_tech'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clean_eco', options: ['clean_eco', 'industrial_slate', 'orbital_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        panelColumns: { type: 'number', group: 'proportion', default: 4, min: 2, max: 6, step: 2 },
        hasBatteryUnit: { type: 'boolean', group: 'structure', default: true },
        tiltDeg: { type: 'number', group: 'state', default: 32, min: 10, max: 60, step: 2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Eco Utility Tracker', values: { colorway: 'clean_eco', accentColor: '', panelColumns: 4, hasBatteryUnit: true, tiltDeg: 32, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Bay Array', values: { colorway: 'industrial_slate', accentColor: '', panelColumns: 2, hasBatteryUnit: false, tiltDeg: 20, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 6-Bay Solar Wing', values: { colorway: 'orbital_gold', accentColor: '', panelColumns: 6, hasBatteryUnit: true, tiltDeg: 38, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Standby Telemetry', values: { colorway: 'clean_eco', accentColor: '#00E5FF', panelColumns: 4, hasBatteryUnit: true, tiltDeg: 14, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Clean-Mast Array', values: { colorway: 'industrial_slate', accentColor: '#FF9E2C', panelColumns: 6, hasBatteryUnit: false, tiltDeg: 46, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['wind_turbine_generator', 'battery_storage_bank', 'ev_charging_station', 'grid_transformer_hub'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clean_eco', 'industrial_slate', 'orbital_gold'], 'clean_eco');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const panelColumns = clampInt(options.panelColumns, 2, 6, 4);
    const hasBatteryUnit = options.hasBatteryUnit !== undefined ? Boolean(options.hasBatteryUnit) : true;
    const tiltDeg = clamp(options.tiltDeg, 10, 60, 32);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, panelColumns, hasBatteryUnit, tiltDeg, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clean_eco: { frame: '#DCE4EC', dark: '#3A414A', gear: '#B8C4D0', cell: '#14294A', cellGrid: '#3C78C8', cabinet: '#2E6F5E', concrete: '#707882', glow: '#3FB950' },
        industrial_slate: { frame: '#525964', dark: '#2A3038', gear: '#D4A24C', cell: '#182438', cellGrid: '#4D7AA8', cabinet: '#3E4652', concrete: '#5E646E', glow: '#FF9E2C' },
        orbital_gold: { frame: '#E5E9F0', dark: '#2F3540', gear: '#D4A24C', cell: '#111F3D', cellGrid: '#D4A24C', cabinet: '#36445C', concrete: '#646B76', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.clean_eco;
    const glowHex = resolveHex(accentColor, pal.glow);

    const colW = 0.42 * S;
    const L = strictLayout({
        S,
        panelColumns,
        hasBatteryUnit,
        tiltRad: THREE.MathUtils.degToRad(tiltDeg),
        baseW: (hasBatteryUnit ? 1.56 : 1.08) * S,
        baseH: 0.18 * S,
        baseD: 1.02 * S,
        mastX: hasBatteryUnit ? -0.22 * S : 0,
        rMastBot: 0.17 * S,
        rMastTop: 0.13 * S,
        mastTopY: 1.38 * S,
        slewY: 1.44 * S,
        rSlew: 0.21 * S,
        trunnionLocalY: 0.24 * S,
        arrayW: panelColumns * colW + 0.16 * S,
        arrayChord: 1.08 * S,
        arrayThick: 0.068 * S,
        rTorque: 0.052 * S,
        cabX: 0.42 * S,
        cabW: 0.50 * S,
        cabH: 0.58 * S,
        cabD: 0.42 * S,
        rGauge: 0.072 * S,
        rFlange: 0.12 * S
    });

    const matConcrete = makeMat('mat_solar_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.04 });
    const matFrame = makeMat('mat_solar_frame', 'primary_surface', { color: pal.frame, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matDark = makeMat('mat_solar_dark_metal', 'secondary_trim', { color: pal.dark, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.85, microKind: 'panel_lines' });
    const matGear = makeMat('mat_solar_gear', 'metal_hardware', { color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matChrome = makeMat('mat_solar_chrome', 'metal_hardware', { color: '#D8E2EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matCabinet = makeMat('mat_solar_cabinet', 'primary_surface', { color: pal.cabinet, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.72, microKind: 'panel_lines' });
    const matCell = makeMat('mat_solar_cell', 'glass_clear', { color: pal.cell, roughness: 0.12, metalness: 0.35, hdrMetalness: 0.55, clearcoat: 0.65, clearcoatRoughness: 0.10 });
    const matGlow = makeMat('mat_solar_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clean_eco;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_solar_frame) matByName.mat_solar_frame.color.set(p.frame);
        if (matByName.mat_solar_dark_metal) matByName.mat_solar_dark_metal.color.set(p.dark);
        if (matByName.mat_solar_gear) matByName.mat_solar_gear.color.set(p.gear);
        if (matByName.mat_solar_cabinet) matByName.mat_solar_cabinet.color.set(p.cabinet);
        if (matByName.mat_solar_concrete) matByName.mat_solar_concrete.color.set(p.concrete);
        if (matByName.mat_solar_cell) matByName.mat_solar_cell.color.set(p.cell);
        if (matByName.mat_solar_beacon) {
            matByName.mat_solar_beacon.color.set(g);
            setDayEmissive(matByName.mat_solar_beacon, g, 0.30);
            setNightEmissive(matByName.mat_solar_beacon, g, 1.55);
        }
    });

    const basePlinth = markNamedPart(makeMesh('solar_concrete_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, 2.5)), matConcrete));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const padGeo = makeRoundedBox(0.16 * S, 0.032 * S, 0.16 * S, 0.008 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.052 * S, 0.036 * S, 0.052 * S, 0.008 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.baseW * 0.42);
            const pz = sz * (L.baseD * 0.39);
            const pad = makeMesh(`solar_anchor_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matDark);
            pad.position.set(px, L.baseH + 0.012 * S, pz);
            const bolt = makeMesh(`solar_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matGear);
            bolt.position.set(px, L.baseH + 0.034 * S, pz);
            animGroup.add(pad, bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    const mastProfile = [
        [0, L.baseH - 0.02 * S],
        [L.rMastBot * 1.48, L.baseH - 0.02 * S],
        [L.rMastBot * 1.48, L.baseH + 0.06 * S],
        [L.rMastBot, L.baseH + 0.08 * S],
        [L.rMastBot * 0.92, L.baseH + 0.52 * S],
        [L.rMastTop, L.mastTopY - 0.10 * S],
        [L.rSlew * 0.96, L.mastTopY - 0.04 * S],
        [L.rSlew * 0.96, L.mastTopY + 0.02 * S],
        [0, L.mastTopY + 0.02 * S]
    ];
    const mastMesh = markNamedPart(makeMesh('solar_pedestal_mast', bakeConvexEdgeHighlight(makeLatheProfile(mastProfile, 18)), matFrame));
    mastMesh.position.set(L.mastX, 0, 0);
    animGroup.add(mastMesh);

    const gussetGeo = makeBeveledExtrude([[0, 0], [0.18 * S, 0], [0.04 * S, 0.28 * S], [0, 0.28 * S]], 0.036 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 });
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const gMesh = makeMesh(`solar_mast_gusset_${i + 1}`, gussetGeo, matDark);
        gMesh.position.set(L.mastX + Math.cos(ang) * (L.rMastBot * 0.82), L.baseH + 0.04 * S, Math.sin(ang) * (L.rMastBot * 0.82));
        gMesh.rotation.y = -ang;
        animGroup.add(gMesh);
    }
    gussetGeo.dispose();

    const flangeGeo = makeLatheProfile([[0, 0], [L.rFlange, 0], [L.rFlange, 0.036 * S], [L.rFlange * 0.76, 0.036 * S], [L.rFlange * 0.76, 0.15 * S], [0, 0.15 * S]], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`solar_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matDark);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.baseW * 0.5 - 0.02 * S), L.baseH * 0.52, -0.18 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const mastAccessBox = makeMesh('solar_mast_junction', makeRoundedBox(0.16 * S, 0.22 * S, 0.12 * S, 0.018 * S, 2, 2.5), matDark);
    mastAccessBox.position.set(L.mastX, L.baseH + 0.42 * S, -L.rMastBot * 0.88 - 0.04 * S);
    animGroup.add(mastAccessBox);

    if (L.hasBatteryUnit) {
        const cabBaseY = L.baseH + L.cabH * 0.5 - 0.01 * S;
        const cabMesh = markNamedPart(makeMesh('solar_inverter_cabinet', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.032 * S, 2, 2.5)), matCabinet));
        cabMesh.position.set(L.cabX, cabBaseY, 0.04 * S);
        animGroup.add(cabMesh);

        const screenBay = makeMesh('solar_telemetry_bay', makeRecessedPanel(0.30 * S, 0.22 * S, 0.048 * S, 0.028 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }), matDark);
        screenBay.position.set(L.cabX - 0.06 * S, cabBaseY + 0.10 * S, 0.04 * S + L.cabD * 0.5 + 0.016 * S);
        animGroup.add(screenBay);

        const matTelemetry = makeCanvasDecal('mat_solar_telemetry', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D1724';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 54px monospace';
            ctx2d.fillText('4.82 kW', 34, 96, w - 68);
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.fillText('TRACKING ACTIVE', 34, 142, w - 68);
            for (let b = 0; b < 6; b++) {
                ctx2d.fillStyle = b < 5 ? glowHex : '#283848';
                ctx2d.fillRect(36 + b * 68, 174, 52, 54);
            }
        }, { width: 512, height: 384, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });
        mountSurfaceDecal('solar_telemetry_screen', screenBay, matTelemetry, [0.23 * S, 0.15 * S], { face: '+z', insideRecess: true, recessDepth: 0.020 * S, surfaceOffset: 0.004 * S, parent: animGroup });

        const gaugeHousing = makeMesh('solar_volt_gauge_body', makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.045 * S], [L.rGauge * 0.88, 0.055 * S], [0, 0.055 * S]], 16), matGear);
        gaugeHousing.rotation.x = Math.PI * 0.5;
        gaugeHousing.position.set(L.cabX + 0.15 * S, cabBaseY - 0.12 * S, 0.04 * S + L.cabD * 0.5 - 0.008 * S);
        animGroup.add(gaugeHousing);

        const matGauge = makeCanvasDecal('mat_solar_volt_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141B24';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.8, Math.PI * 1.9); ctx2d.stroke();
            ctx2d.strokeStyle = '#FF9E2C';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.32); ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true });
        mountSurfaceDecal('solar_volt_dial_face', gaugeHousing, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

        const finGeo = makeRoundedBox(0.36 * S, 0.028 * S, 0.055 * S, 0.007 * S, 1, 2.5);
        for (let f = 0; f < 4; f++) {
            const fin = makeMesh(`solar_cab_fin_${f + 1}`, finGeo, matDark);
            fin.position.set(L.cabX, L.baseH + 0.12 * S + f * 0.11 * S, 0.04 * S - L.cabD * 0.5 - 0.020 * S);
            animGroup.add(fin);
        }
        finGeo.dispose();

        const conduitPts = [
            [L.cabX - L.cabW * 0.45, L.baseH + 0.24 * S, 0.02 * S],
            [(L.cabX + L.mastX) * 0.5, L.baseH + 0.16 * S, 0.02 * S],
            [L.mastX + L.rMastBot * 0.85, L.baseH + 0.28 * S, 0.02 * S]
        ];
        const conduit = makeMesh('solar_power_conduit', makeTaperedTube(conduitPts, [0.036 * S, 0.032 * S, 0.036 * S], 14, 10), matDark);
        animGroup.add(conduit);

        const beaconCollar = makeMesh('solar_beacon_collar', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.038 * S], [0.048 * S, 0.055 * S], [0, 0.055 * S]], 12), matDark);
        beaconCollar.position.set(L.cabX + 0.14 * S, L.baseH + L.cabH - 0.015 * S, 0.04 * S);
        const beaconDome = markNamedPart(makeMesh('solar_status_beacon', new THREE.SphereGeometry(0.052 * S, 12, 10), matGlow, false));
        beaconDome.position.set(L.cabX + 0.14 * S, L.baseH + L.cabH + 0.052 * S, 0.04 * S);
        animGroup.add(beaconCollar, beaconDome);
    } else {
        const mastBeaconBase = makeMesh('solar_mast_beacon_base', makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.036 * S], [0, 0.036 * S]], 10), matDark);
        mastBeaconBase.position.set(L.mastX + L.rMastBot * 0.92, L.baseH + 0.56 * S, 0);
        const mastBeacon = markNamedPart(makeMesh('solar_status_beacon', new THREE.SphereGeometry(0.046 * S, 10, 8), matGlow, false));
        mastBeacon.position.set(L.mastX + L.rMastBot * 0.92, L.baseH + 0.62 * S, 0);
        animGroup.add(mastBeaconBase, mastBeacon);
    }

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [L.mastX, L.slewY, 0], {
        role: 'azimuth_tracker', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 1.5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewRing = markNamedPart(makeMesh('solar_slew_ring', makeLatheProfile([
        [0, -0.055 * S], [L.rSlew, -0.055 * S], [L.rSlew * 1.08, -0.02 * S],
        [L.rSlew * 1.08, 0.03 * S], [L.rSlew * 0.92, 0.055 * S], [0, 0.055 * S]
    ], 20), matGear));
    turretYaw.add(slewRing);

    const yokeBase = makeMesh('solar_yoke_saddle', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.10 * S, 0.34 * S, 0.022 * S, 2, 2.5)), matDark);
    yokeBase.position.set(0, 0.075 * S, 0);
    turretYaw.add(yokeBase);

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.14 * S, 0], [0.14 * S, 0], [0.09 * S, L.trunnionLocalY + 0.04 * S], [-0.09 * S, L.trunnionLocalY + 0.04 * S]
    ], 0.068 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`solar_yoke_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sx * 0.175 * S, 0.06 * S, 0);
        turretYaw.add(cheek);
        const cap = makeMesh(`solar_trunnion_cap_${sx > 0 ? 'l' : 'r'}`, makeLatheProfile([[0, 0], [0.064 * S, 0], [0.064 * S, 0.036 * S], [0, 0.036 * S]], 12), matGear);
        cap.rotation.z = -sx * Math.PI * 0.5;
        cap.position.set(sx * 0.21 * S, L.trunnionLocalY, 0);
        turretYaw.add(cap);
    }
    cheekGeo.dispose();

    const motorBody = markNamedPart(makeMesh('solar_azimuth_motor', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.22 * S], [0.078 * S, 0.25 * S], [0, 0.25 * S]], 14), matDark));
    motorBody.rotation.x = -Math.PI * 0.5;
    motorBody.position.set(0.14 * S, 0.08 * S, -0.14 * S);
    turretYaw.add(motorBody);

    const clevisLow = makeMesh('solar_actuator_lug_low', makeRoundedBox(0.11 * S, 0.08 * S, 0.10 * S, 0.015 * S, 1, 2.5), matDark);
    clevisLow.position.set(0, 0.04 * S, -0.21 * S);
    turretYaw.add(clevisLow);

    const panelTiltPivot = markNamedPart(mountPivotAtLocal('panel_tilt_pivot', turretYaw, [0, L.trunnionLocalY, 0], {
        role: 'elevation_tilt', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 65] }
    }));
    const panelTiltOffset = makeOffsetGroup(panelTiltPivot, 'panel_tilt_offset', { rot: [L.tiltRad, 0, 0] });

    const torqueLen = L.arrayW * 0.90;
    const torqueGeo = makeLatheProfile([[0, -torqueLen * 0.5], [L.rTorque, -torqueLen * 0.5], [L.rTorque, torqueLen * 0.5], [0, torqueLen * 0.5]], 14);
    torqueGeo.rotateZ(Math.PI * 0.5);
    const torqueTube = markNamedPart(makeMesh('solar_torque_tube', torqueGeo, matDark));
    panelTiltOffset.add(torqueTube);
    torqueGeo.dispose();

    const purlinGeo = makeRoundedBox(L.arrayW * 0.86, 0.046 * S, 0.056 * S, 0.010 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const purlin = makeMesh(`solar_purlin_rail_${sz > 0 ? 'f' : 'b'}`, purlinGeo, matFrame);
        purlin.position.set(0, 0.042 * S, sz * (L.arrayChord * 0.32));
        panelTiltOffset.add(purlin);
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `solar_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.arrayW * 0.24), 0, 0],
                [sx * (L.arrayW * 0.34), 0.042 * S, sz * (L.arrayChord * 0.32)],
                [0.022 * S, 0.020 * S],
                matDark,
                { embed: 0.02 * S, radialSeg: 8, parent: panelTiltOffset }
            );
        }
    }
    purlinGeo.dispose();

    const rearBusBox = makeMesh('solar_rear_busbox', makeRoundedBox(0.28 * S, 0.09 * S, 0.18 * S, 0.018 * S, 2, 2.5), matDark);
    rearBusBox.position.set(0.18 * S, -0.025 * S, 0.09 * S);
    panelTiltOffset.add(rearBusBox);

    const clevisHigh = makeMesh('solar_actuator_lug_high', makeRoundedBox(0.11 * S, 0.09 * S, 0.10 * S, 0.015 * S, 1, 2.5), matDark);
    clevisHigh.position.set(0, -0.06 * S, -0.34 * S);
    panelTiltOffset.add(clevisHigh);

    buildTelescopingPiston(
        'tilt_actuator',
        turretYaw, [0, 0.04 * S, -0.22 * S],
        panelTiltOffset, [0, -0.08 * S, -0.34 * S],
        [0.042 * S, 0.024 * S],
        { cylinder: matDark, rod: matChrome },
        { embed: 0.02 * S, maxExtensionMeters: 0.52 * S }
    );

    const panelCenterY = 0.092 * S;
    const panelFrame = markNamedPart(makeMesh('solar_panel_frame', bakeConvexEdgeHighlight(makeRecessedPanel(
        L.arrayW, L.arrayThick, L.arrayChord, 0.052 * S, 0.026 * S, 0.012 * S, { upAxis: '+y' }
    )), matFrame));
    panelFrame.position.set(0, panelCenterY, 0);
    panelTiltOffset.add(panelFrame);

    const innerW = L.arrayW - 0.11 * S;
    const innerChord = L.arrayChord - 0.11 * S;
    const glassPlate = markNamedPart(makeMesh('solar_pv_glass', makeRoundedBox(innerW, 0.018 * S, innerChord, 0.004 * S, 1, 2.6), matCell));
    glassPlate.position.set(0, panelCenterY + L.arrayThick * 0.5 - 0.022 * S, 0);
    panelTiltOffset.add(glassPlate);

    const matPvGrid = makeCanvasDecal('mat_solar_pv_grid', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.cell;
        ctx2d.fillRect(0, 0, w, h);
        const cols = panelColumns * 3;
        const rows = 6;
        const cellW = w / cols;
        const cellH = h / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const x0 = c * cellW + 3;
                const y0 = r * cellH + 3;
                const cw = cellW - 6;
                const ch = cellH - 6;
                ctx2d.fillStyle = ((r + c) % 2 === 0) ? '#173158' : '#12284A';
                ctx2d.fillRect(x0, y0, cw, ch);
                ctx2d.strokeStyle = pal.cellGrid;
                ctx2d.lineWidth = 2;
                ctx2d.strokeRect(x0, y0, cw, ch);
                ctx2d.fillStyle = '#B8CBE0';
                ctx2d.fillRect(x0 + cw * 0.30, y0, 2, ch);
                ctx2d.fillRect(x0 + cw * 0.70, y0, 2, ch);
            }
        }
    }, { width: 512, height: 512, transparent: false, roughness: 0.14, metalness: 0.25 });
    mountSurfaceDecal('solar_pv_cell_grid', glassPlate, matPvGrid, [innerW * 0.985, innerChord * 0.985], { face: '+y', surfaceOffset: 0.0045 * S, parent: panelTiltOffset });

    const vMullionGeo = makeRoundedBox(0.024 * S, 0.022 * S, innerChord + 0.02 * S, 0.005 * S, 1, 2.5);
    for (let c = 1; c < panelColumns; c++) {
        const mx = -L.arrayW * 0.5 + 0.08 * S + c * colW;
        const mullion = makeMesh(`solar_mullion_col_${c}`, vMullionGeo, matFrame);
        mullion.position.set(mx, panelCenterY + L.arrayThick * 0.5 - 0.008 * S, 0);
        panelTiltOffset.add(mullion);
    }
    vMullionGeo.dispose();

    const hMullion = makeMesh('solar_mullion_center', makeRoundedBox(innerW + 0.02 * S, 0.026 * S, 0.028 * S, 0.006 * S, 1, 2.5), matFrame);
    hMullion.position.set(0, panelCenterY + L.arrayThick * 0.5 - 0.005 * S, 0);
    panelTiltOffset.add(hMullion);

    const sensorBase = makeMesh('solar_sun_sensor_pod', makeRoundedBox(0.11 * S, 0.06 * S, 0.11 * S, 0.014 * S, 1, 2.5), matDark);
    sensorBase.position.set(-L.arrayW * 0.5 + 0.12 * S, panelCenterY + L.arrayThick * 0.5 + 0.022 * S, -L.arrayChord * 0.5 + 0.09 * S);
    const sensorLed = makeMesh('solar_sun_sensor_led', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
    sensorLed.position.set(-L.arrayW * 0.5 + 0.12 * S, panelCenterY + L.arrayThick * 0.5 + 0.056 * S, -L.arrayChord * 0.5 + 0.09 * S);
    panelTiltOffset.add(sensorBase, sensorLed);

    addSocket('port_a', animGroup, [-L.baseW * 0.5 - 0.13 * S, L.baseH * 0.52, -0.18 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.baseW * 0.5 + 0.13 * S, L.baseH * 0.52, -0.18 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, mastMesh], { name: 'col_solar_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_solar_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(panelFrame, { name: 'col_solar_panels', type: 'box', parentNode: panelTiltOffset, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}