// Asset: deployable_solar_wing | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Sun-tracking orbital solar wing array with accordion-folding photovoltaic panels.

export const meta = {
    id: 'deployable_solar_wing',
    name: 'Deployable Solar Wing',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'solar_tracker'],
    sceneTags: ['solar', 'wing', 'satellite', 'space', 'outpost', 'machinery', 'deployable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'gold_foil', 'deep_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        panelCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        deployRatio: { type: 'number', group: 'state', default: 0.85, min: 0.15, max: 1.0, step: 0.05 },
        hasTelemetryMast: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Deployed Array', values: { colorway: 'orbital_white', accentColor: '', panelCount: 3, deployRatio: 0.85, hasTelemetryMast: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stowed 2-Panel Pod', values: { colorway: 'deep_cobalt', accentColor: '', panelCount: 2, deployRatio: 0.35, hasTelemetryMast: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Full 4-Panel Gold Wing', values: { colorway: 'gold_foil', accentColor: '', panelCount: 4, deployRatio: 1.0, hasTelemetryMast: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Orbital Tracking', values: { colorway: 'orbital_white', accentColor: '#00E5FF', panelCount: 3, deployRatio: 0.9, hasTelemetryMast: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Mid-Fold Array', values: { colorway: 'gold_foil', accentColor: '#FF9E2C', panelCount: 3, deployRatio: 0.65, hasTelemetryMast: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_comms_dish', 'lunar_battery_bank', 'space_radiator_fin', 'habitat_power_node'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'gold_foil', 'deep_cobalt'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const panelCount = clampInt(options.panelCount, 2, 4, 3);
    const deployRatio = clamp(options.deployRatio, 0.15, 1.0, 0.85);
    const hasTelemetryMast = options.hasTelemetryMast !== undefined ? Boolean(options.hasTelemetryMast) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, panelCount, deployRatio, hasTelemetryMast, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { housing: '#DCE4EC', frame: '#3A414A', foil: '#D4A24C', cell: '#173A7A', base: '#252A33', glow: '#00E5FF' },
        gold_foil: { housing: '#C99A3B', frame: '#323842', foil: '#E5B85C', cell: '#142C5C', base: '#22262E', glow: '#FF9E2C' },
        deep_cobalt: { housing: '#2B4C7E', frame: '#4A5464', foil: '#B8C4D0', cell: '#0E2448', base: '#1E232B', glow: '#38BDF8' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.26 * S,
        baseH: 0.16 * S,
        baseD: 1.06 * S,
        housingW: 0.88 * S,
        housingH: 0.62 * S,
        housingD: 0.72 * S,
        slewY: 0.86 * S,
        rSlew: 0.28 * S,
        axleLocalY: 0.30 * S,
        rDrum: 0.14 * S,
        rootArmX: 0.34 * S,
        panelW: 0.66 * S,
        panelH: 0.84 * S,
        panelD: 0.052 * S,
        rPin: 0.022 * S,
        rFlange: 0.13 * S,
        rDish: 0.18 * S,
        foldAng: (1.0 - deployRatio) * (Math.PI * 0.42),
        pitchTilt: -0.22
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matBase = makeMat('mat_solar_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matHousing = makeMat('mat_solar_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.44, metalness: 0.12, hdrMetalness: 0.35, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_solar_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, microKind: 'panel_lines'
    });
    const matFoil = makeMat('mat_solar_foil', 'secondary_trim', {
        color: pal.foil, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGearY = makeMat('mat_solar_gear_y', 'metal_hardware', {
        color: pal.foil, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matDrumX = makeMat('mat_solar_drum_x', 'metal_hardware', {
        color: pal.frame, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matCell = makeMat('mat_solar_cell', 'glass_clear', {
        color: pal.cell, roughness: 0.12, metalness: 0.36, clearcoat: 0.72, clearcoatRoughness: 0.10
    });
    const matGlow = makeMat('mat_solar_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSolarGrid = makeCanvasDecal('mat_solar_grid_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.cell;
        ctx2d.fillRect(0, 0, w, h);
        const cols = 4;
        const rows = 6;
        const pad = 14;
        const cellW = (w - pad * 2) / cols;
        const cellH = (h - pad * 2) / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cx = pad + c * cellW + 4;
                const cy = pad + r * cellH + 4;
                const cw = cellW - 8;
                const ch = cellH - 8;
                ctx2d.fillStyle = (r + c) % 2 === 0 ? '#183E82' : '#14346E';
                ctx2d.fillRect(cx, cy, cw, ch);
                ctx2d.strokeStyle = 'rgba(184, 214, 255, 0.35)';
                ctx2d.lineWidth = 2;
                ctx2d.strokeRect(cx, cy, cw, ch);
                ctx2d.fillStyle = 'rgba(210, 232, 255, 0.22)';
                ctx2d.fillRect(cx + cw * 0.28, cy + 2, 2, ch - 4);
                ctx2d.fillRect(cx + cw * 0.70, cy + 2, 2, ch - 4);
            }
        }
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(pad, h * 0.5 - 4, w - pad * 2, 8);
        ctx2d.fillRect(w * 0.5 - 3, pad, 6, h - pad * 2);
    }, { width: 512, height: 512, roughness: 0.14, metalness: 0.28, transparent: false });

    const matScreen = makeCanvasDecal('mat_solar_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SOLAR ARRAY', w * 0.5, 86, w - 56);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText(`DEPLOY ${Math.round(deployRatio * 100)}%`, w * 0.5, 146, w - 56);
        const barW = w - 96;
        ctx2d.fillStyle = '#1E2A3A';
        ctx2d.fillRect(48, 176, barW, 38);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(52, 180, (barW - 8) * deployRatio, 30);
        ctx2d.fillStyle = '#94A3B8';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('BUS 28.4V  OK', w * 0.5, 258, w - 56);
    }, {
        width: 512, height: 320, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_solar_voltage_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.85, Math.PI * 1.85); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_solar_housing) matByName.mat_solar_housing.color.set(p.housing);
        if (matByName.mat_solar_frame) matByName.mat_solar_frame.color.set(p.frame);
        if (matByName.mat_solar_foil) matByName.mat_solar_foil.color.set(p.foil);
        if (matByName.mat_solar_gear_y) matByName.mat_solar_gear_y.color.set(p.foil);
        if (matByName.mat_solar_drum_x) matByName.mat_solar_drum_x.color.set(p.frame);
        if (matByName.mat_solar_cell) matByName.mat_solar_cell.color.set(p.cell);
        if (matByName.mat_solar_beacon) {
            matByName.mat_solar_beacon.color.set(g);
            setDayEmissive(matByName.mat_solar_beacon, g, 0.30);
            setNightEmissive(matByName.mat_solar_beacon, g, 1.55);
        }
        if (matByName.mat_solar_telemetry_screen) {
            setDayEmissive(matByName.mat_solar_telemetry_screen, g, 0.22);
            setNightEmissive(matByName.mat_solar_telemetry_screen, g, 1.15);
        }
        if (matByName.mat_solar_voltage_gauge) {
            setDayEmissive(matByName.mat_solar_voltage_gauge, g, 0.20);
            setNightEmissive(matByName.mat_solar_voltage_gauge, g, 1.05);
        }
    });

    // ---- 1. Grounded Pedestal, Power Housing & Side Ports ----
    const basePlinth = markNamedPart(makeMesh(
        'solar_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, smooth, 0.94)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const boltGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.024 * S], [0.030 * S, 0.042 * S], [0, 0.044 * S]
    ], 10);
    const padGeo = makeRoundedBox(0.22 * S, 0.05 * S, 0.22 * S, 0.014 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`solar_anchor_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matFrame);
            pad.position.set(sx * (L.baseW * 0.41), L.baseH + 0.012 * S, sz * (L.baseD * 0.39));
            animGroup.add(pad);
            const bolt = makeMesh(`solar_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matFoil);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.034 * S, sz * (L.baseD * 0.39));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();
    padGeo.dispose();

    const housing = markNamedPart(makeMesh(
        'solar_power_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.042 * S, 2, smooth, 0.93)),
        matHousing
    ));
    housing.position.set(0, L.baseH + L.housingH * 0.5 - 0.01 * S, 0);
    animGroup.add(housing);

    const collarGeo = makeRoundedBox(L.housingW + 0.05 * S, 0.07 * S, L.housingD + 0.05 * S, 0.018 * S, 2, smooth);
    const baseCollar = makeMesh('solar_housing_collar', collarGeo, matFrame);
    baseCollar.position.set(0, L.baseH + 0.035 * S, 0);
    animGroup.add(baseCollar);
    collarGeo.dispose();

    // Front recessed telemetry bay + display + round voltage gauge
    const bayW = 0.44 * S;
    const bayH = 0.28 * S;
    const bayD = 0.055 * S;
    const screenBay = makeMesh(
        'solar_telemetry_bay',
        makeRecessedPanel(bayW, bayH, bayD, 0.030 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' }),
        matFrame
    );
    screenBay.position.set(-0.12 * S, L.baseH + 0.34 * S, L.housingD * 0.5 + 0.008 * S);
    animGroup.add(screenBay);
    mountSurfaceDecal('solar_telemetry_display', screenBay, matScreen, [bayW - 0.068 * S, bayH - 0.068 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.020 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const dialBase = makeMesh(
        'solar_gauge_housing',
        makeLatheProfile([[0, 0], [0.098 * S, 0], [0.098 * S, 0.036 * S], [0.086 * S, 0.044 * S], [0, 0.044 * S]], 16),
        matFrame
    );
    dialBase.rotation.x = Math.PI * 0.5;
    dialBase.position.set(0.26 * S, L.baseH + 0.38 * S, L.housingD * 0.5 - 0.004 * S);
    animGroup.add(dialBase);
    mountSurfaceDecal('solar_voltage_dial', dialBase, matGauge, [0.156 * S, 0.156 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const dialRimGeo = new THREE.TorusGeometry(0.088 * S, 0.011 * S, 8, 18);
    const dialRim = makeMesh('solar_gauge_bezel', dialRimGeo, matFoil);
    dialRim.position.set(0.26 * S, L.baseH + 0.38 * S, L.housingD * 0.5 + 0.041 * S);
    animGroup.add(dialRim);
    dialRimGeo.dispose();

    // Rear radiator fins + asymmetric low-profile capacitor pack (strictly below slewY)
    const finGeo = makeRoundedBox(0.66 * S, 0.030 * S, 0.085 * S, 0.008 * S, 1, smooth);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`solar_rear_radiator_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.baseH + 0.14 * S + f * 0.115 * S, -L.housingD * 0.5 - 0.025 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const capPack = markNamedPart(makeMesh(
        'solar_capacitor_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.30 * S, 0.28 * S, 0.022 * S, 2, smooth)),
        matFoil
    ));
    capPack.position.set(-L.housingW * 0.5 - 0.07 * S, L.baseH + 0.20 * S, 0.16 * S);
    animGroup.add(capPack);

    const conduitGeo = makeTaperedTube(
        [
            [-L.housingW * 0.5 - 0.06 * S, L.baseH + 0.34 * S, 0.16 * S],
            [-L.housingW * 0.5 - 0.05 * S, L.baseH + 0.48 * S, 0.06 * S],
            [-L.housingW * 0.5 + 0.04 * S, L.baseH + 0.50 * S, -0.02 * S]
        ],
        0.024 * S, 10, 8
    );
    animGroup.add(makeMesh('solar_power_conduit', conduitGeo, matFrame));
    conduitGeo.dispose();

    // Twin flanged power/coolant ports (port_a on -X, port_b on +X)
    const flangeGeo = makeLatheProfile([
        [0.068 * S, 0], [L.rFlange, 0], [L.rFlange, 0.038 * S],
        [0.095 * S, 0.038 * S], [0.095 * S, 0.14 * S], [0.068 * S, 0.14 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`solar_bus_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.housingW * 0.5 - 0.01 * S), L.baseH + 0.34 * S, -0.14 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Pedestal slew ring housing
    const slewBaseGeo = makeLatheProfile([
        [0, 0], [L.rSlew + 0.04 * S, 0], [L.rSlew + 0.04 * S, 0.07 * S],
        [L.rSlew - 0.02 * S, 0.10 * S], [0, 0.10 * S]
    ], 18);
    const slewBase = makeMesh('solar_slew_collar', slewBaseGeo, matFrame);
    slewBase.position.set(0, L.baseH + L.housingH - 0.02 * S, 0);
    animGroup.add(slewBase);
    slewBaseGeo.dispose();

    // ---- 2. Azimuth Sun-Tracking Gimbal (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(16, L.rSlew, L.rSlew * 0.84, 0.45), 0.065 * S, 0.009 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewGear = markNamedPart(makeMesh('solar_slew_gear', slewGearGeo, matGearY));
    slewGear.position.set(0, 0.035 * S, 0);
    turretYawPivot.add(slewGear);
    slewGearGeo.dispose();

    const yokeBase = makeMesh(
        'solar_gimbal_deck',
        makeRoundedBox(0.50 * S, 0.12 * S, 0.40 * S, 0.024 * S, 2, smooth),
        matHousing
    );
    yokeBase.position.set(0, 0.11 * S, 0);
    turretYawPivot.add(yokeBase);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.28 * S, 0.26 * S, 0.018 * S, 2, smooth, 0.88));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`solar_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sgn * 0.19 * S, 0.24 * S, 0);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    // Optional Telemetry Dish Mast + Spinning Sun-Sensor Ring (strictly aft of X-axis wing sweep)
    if (hasTelemetryMast) {
        const mastPost = makeStrutBetween(
            'solar_telemetry_mast',
            [0, 0.14 * S, -0.14 * S],
            [0, 0.68 * S, -0.16 * S],
            [0.036 * S, 0.026 * S],
            matFrame,
            { embed: 0.02 * S, parent: turretYawPivot }
        );
        markNamedPart(mastPost);

        const dishGeo = makeLatheProfile([
            [0, 0], [0.05 * S, 0.01 * S], [0.12 * S, 0.04 * S], [L.rDish, 0.10 * S],
            [L.rDish - 0.012 * S, 0.108 * S], [0.11 * S, 0.055 * S], [0, 0.022 * S]
        ], 16);
        const dish = markNamedPart(makeMesh('solar_telemetry_dish', dishGeo, matHousing));
        dish.position.set(0, 0.56 * S, -0.19 * S);
        dish.rotation.x = -Math.PI * 0.36;
        turretYawPivot.add(dish);
        dishGeo.dispose();

        const feedHorn = makeMesh(
            'solar_dish_feed_horn',
            makeLatheProfile([[0, 0], [0.026 * S, 0], [0.016 * S, 0.08 * S], [0, 0.085 * S]], 10),
            matFoil
        );
        feedHorn.position.set(0, 0.59 * S, -0.25 * S);
        feedHorn.rotation.x = -Math.PI * 0.36;
        turretYawPivot.add(feedHorn);

        const sensorPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', turretYawPivot, [0, 0.69 * S, -0.16 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(0.085 * S, 0.014 * S, 8, 16);
        ringGeo.rotateX(Math.PI * 0.5);
        sensorPivot.add(makeMesh('solar_sensor_ring', ringGeo, matGearY));
        ringGeo.dispose();

        const mastBeacon = makeMesh('solar_mast_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
        mastBeacon.position.set(0, 0.72 * S, -0.16 * S);
        turretYawPivot.add(mastBeacon);
    }

    // ---- 3. Elevation Drive Drum (rotor_pivot) & Accordion Deployable Solar Wings ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0, L.axleLocalY, 0], {
        role: 'elevation_drive', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 75] }
    }));

    const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_pitch_offset', [L.pitchTilt, 0, 0]);

    const drumGeo = makeLatheProfile([
        [0, -0.26 * S], [L.rDrum * 0.85, -0.26 * S], [L.rDrum, -0.22 * S],
        [L.rDrum, 0.22 * S], [L.rDrum * 0.85, 0.26 * S], [0, 0.26 * S]
    ], 16);
    drumGeo.rotateZ(Math.PI * 0.5);
    rotorOffset.add(markNamedPart(makeMesh('solar_drive_drum', drumGeo, matDrumX)));
    drumGeo.dispose();

    const hubCapGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.09 * S], [0.068 * S, 0.11 * S], [0, 0.11 * S]
    ], 12);
    const wingRootColliders = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const rootHub = makeMesh(`solar_wing_hub_${tag}`, hubCapGeo, matFoil);
        rootHub.rotation.z = -sgn * Math.PI * 0.5;
        rootHub.position.set(sgn * 0.24 * S, 0, 0);
        rotorOffset.add(rootHub);

        const rootStrutTop = makeStrutBetween(
            `solar_root_yoke_top_${tag}`,
            [sgn * 0.24 * S, 0.05 * S, 0],
            [sgn * L.rootArmX, 0.22 * S, 0],
            0.022 * S, matFrame, { embed: 0.018 * S, parent: rotorOffset }
        );
        const rootStrutBot = makeStrutBetween(
            `solar_root_yoke_bot_${tag}`,
            [sgn * 0.24 * S, -0.05 * S, 0],
            [sgn * L.rootArmX, -0.22 * S, 0],
            0.022 * S, matFrame, { embed: 0.018 * S, parent: rotorOffset }
        );
        rotorOffset.add(rootStrutTop, rootStrutBot);

        // Nested parent -> child accordion panel chain
        let parentNode = rotorOffset;
        let nextLocalX = sgn * L.rootArmX;

        for (let idx = 0; idx < panelCount; idx++) {
            const pNum = idx + 1;
            const hingePivot = markNamedPart(mountPivotAtLocal(
                `wing_${tag}_${pNum}_pivot`,
                parentNode,
                [nextLocalX, 0, 0],
                { role: 'wing_fold_hinge', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-155, 155] } }
            ));

            const foldSign = idx % 2 === 0 ? sgn : -sgn;
            const angleY = idx === 0 ? foldSign * L.foldAng : foldSign * L.foldAng * 2.0;
            const segOffset = makeOffsetGroup(hingePivot, `wing_${tag}_${pNum}_offset`, [0, angleY, 0]);

            // Twin vertical hinge knuckles at local x = 0
            const pinGeo = makeLatheProfile([
                [0, -0.055 * S], [L.rPin, -0.055 * S], [L.rPin, 0.055 * S], [0, 0.055 * S]
            ], 10);
            for (const sy of [-1, 1]) {
                const pin = makeMesh(`solar_hinge_pin_${tag}_${pNum}_${sy > 0 ? 't' : 'b'}`, pinGeo, matFoil);
                pin.position.set(0, sy * (L.panelH * 0.30), 0);
                segOffset.add(pin);
            }
            pinGeo.dispose();

            // Panel structural frame (recessed +Z face for photovoltaic array)
            const segW = L.panelW - 0.024 * S;
            const segCenterX = sgn * (L.panelW * 0.5);
            const panelFrame = makeMesh(
                `solar_panel_frame_${tag}_${pNum}`,
                bakeConvexEdgeHighlight(makeRecessedPanel(segW, L.panelH, L.panelD, 0.036 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' })),
                matFrame
            );
            panelFrame.position.set(segCenterX, 0, 0);
            segOffset.add(panelFrame);

            // Glossy photovoltaic wafer backing + solar cell grid decal on +Z
            const wafer = makeMesh(
                `solar_panel_wafer_${tag}_${pNum}`,
                makeRoundedBox(segW - 0.068 * S, L.panelH - 0.068 * S, 0.010 * S, 0.003 * S, 1, smooth),
                matCell
            );
            wafer.position.set(segCenterX, 0, 0.010 * S);
            segOffset.add(wafer);
            mountSurfaceDecal(
                `solar_panel_grid_${tag}_${pNum}`,
                wafer,
                matSolarGrid,
                [segW - 0.076 * S, L.panelH - 0.076 * S],
                { face: '+z', surfaceOffset: 0.0045 * S, parent: segOffset }
            );

            // Back-3/4 structural ribs + thermal gold foil strip on -Z face
            const ribGeo = makeRoundedBox(segW - 0.05 * S, 0.032 * S, 0.020 * S, 0.006 * S, 1, smooth);
            for (const sy of [-1, 1]) {
                const rib = makeMesh(`solar_back_rib_${tag}_${pNum}_${sy > 0 ? 't' : 'b'}`, ribGeo, matHousing);
                rib.position.set(segCenterX, sy * (L.panelH * 0.28), -L.panelD * 0.5 - 0.004 * S);
                segOffset.add(rib);
            }
            ribGeo.dispose();

            const foilStrip = makeMesh(
                `solar_back_foil_${tag}_${pNum}`,
                makeRoundedBox(segW * 0.58, 0.065 * S, 0.014 * S, 0.004 * S, 1, smooth),
                matFoil
            );
            foilStrip.position.set(segCenterX, 0, -L.panelD * 0.5 - 0.002 * S);
            segOffset.add(foilStrip);

            // Tip end-cap bumper + navigation strobe on outermost segment
            if (idx === panelCount - 1) {
                const tipCap = makeMesh(
                    `solar_wing_tip_${tag}`,
                    makeRoundedBox(0.038 * S, L.panelH * 0.86, L.panelD + 0.012 * S, 0.010 * S, 1, smooth),
                    matHousing
                );
                tipCap.position.set(sgn * (L.panelW + 0.004 * S), 0, 0);
                segOffset.add(tipCap);

                const tipLed = makeMesh(
                    `solar_tip_beacon_${tag}`,
                    new THREE.SphereGeometry(0.026 * S, 8, 8),
                    matGlow,
                    false
                );
                tipLed.position.set(sgn * (L.panelW + 0.024 * S), L.panelH * 0.34, 0);
                segOffset.add(tipLed);
            }

            if (idx === 0) wingRootColliders.push(hingePivot);
            parentNode = segOffset;
            nextLocalX = sgn * L.panelW;
        }
    }
    hubCapGeo.dispose();

    // ---- 4. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.housingW * 0.5 - 0.13 * S, L.baseH + 0.34 * S, -0.14 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.housingW * 0.5 + 0.13 * S, L.baseH + 0.34 * S, -0.14 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, housing], { name: 'col_solar_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (wingRootColliders[0]) {
        addAutoCollider(wingRootColliders[0], { name: 'col_solar_wing_r', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });
    }
    if (wingRootColliders[1]) {
        addAutoCollider(wingRootColliders[1], { name: 'col_solar_wing_l', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });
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