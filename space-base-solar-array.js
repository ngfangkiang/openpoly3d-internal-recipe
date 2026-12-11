// Asset: space_base_solar_array | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Two-axis sun-tracking colony solar array with coupled elevation piston and modular wing segments.

export const meta = {
    id: 'space_base_solar_array',
    name: 'Space Base Solar Array',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'solar_tracker'],
    sceneTags: ['space', 'solar', 'array', 'colony', 'energy', 'sci_fi', 'machinery', 'base'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_ceramic', options: ['lunar_ceramic', 'mars_industrial', 'orbital_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingPairs: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        tiltDeg: { type: 'number', group: 'proportion', default: 32, min: 15, max: 55, step: 5 },
        hasRelayDish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Lunar Ceramic Dual-Wing',
            values: { colorway: 'lunar_ceramic', accentColor: '', wingPairs: 2, tiltDeg: 32, hasRelayDish: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Outpost Unit',
            values: { colorway: 'mars_industrial', accentColor: '', wingPairs: 1, tiltDeg: 20, hasRelayDish: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Orbital 3-Wing Array',
            values: { colorway: 'orbital_navy', accentColor: '', wingPairs: 3, tiltDeg: 45, hasRelayDish: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Telemetry Active',
            values: { colorway: 'lunar_ceramic', accentColor: '#00E5FF', wingPairs: 2, tiltDeg: 35, hasRelayDish: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Mars Low-Angle Collector',
            values: { colorway: 'mars_industrial', accentColor: '#FF9E2C', wingPairs: 3, tiltDeg: 18, hasRelayDish: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['space_colony_hab_module', 'space_lunar_rover', 'space_comms_relay_tower', 'space_cargo_lander'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lunar_ceramic', 'mars_industrial', 'orbital_navy'], 'lunar_ceramic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingPairs = clampInt(options.wingPairs, 1, 3, 2);
    const tiltDeg = clamp(options.tiltDeg, 15, 55, 32);
    const hasRelayDish = options.hasRelayDish !== undefined ? Boolean(options.hasRelayDish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wingPairs, tiltDeg, hasRelayDish, nightMode, scale: S });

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
        lunar_ceramic: { hull: '#E6ECF2', frame: '#3A414A', base: '#2B3038', gold: '#D4A24C', cell: '#163B70', glow: '#00E5FF' },
        mars_industrial: { hull: '#D27D46', frame: '#343A42', base: '#2A2624', gold: '#D4A24C', cell: '#1A345C', glow: '#FF9E2C' },
        orbital_navy: { hull: '#3C5473', frame: '#2E3540', base: '#222730', gold: '#E0B25B', cell: '#122E58', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.lunar_ceramic;
    const glowHex = resolveHex(accentColor, pal.glow);
    const tiltRad = THREE.MathUtils.degToRad(tiltDeg);

    const L = strictLayout({
        S,
        wingPairs,
        tiltRad,
        baseW: 1.72 * S,
        baseH: 0.20 * S,
        baseD: 1.48 * S,
        upperPadW: 1.18 * S,
        upperPadH: 0.14 * S,
        upperPadD: 1.06 * S,
        slewY: 1.18 * S,
        trunnionLocalY: 0.54 * S,
        rMastBot: 0.30 * S,
        rMastTop: 0.22 * S,
        rSlew: 0.28 * S,
        rFlange: 0.125 * S,
        rGauge: 0.085 * S,
        rTube: 0.052 * S,
        rDish: 0.22 * S,
        panelW: 0.72 * S,
        panelH: 0.96 * S,
        panelD: 0.064 * S,
        panelGap: 0.055 * S,
        wingStartX: 0.36 * S
    });

    const matBase = makeMat('mat_solar_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matHull = makeMat('mat_solar_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.44,
        metalness: 0.08,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_solar_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.38,
        metalness: 0.48,
        hdrMetalness: 0.84,
        microKind: 'panel_lines'
    });
    const matSlew = makeMat('mat_solar_slew', 'metal_hardware', {
        color: '#B8C4D0',
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_solar_chrome', 'metal_hardware', {
        color: '#D8E2EC',
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matGold = makeMat('mat_solar_gold', 'metal_hardware', {
        color: pal.gold,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matCell = makeMat('mat_solar_cell', 'glass_clear', {
        color: pal.cell,
        roughness: 0.14,
        metalness: 0.34,
        hdrMetalness: 0.65
    });
    const matGlow = makeMat('mat_solar_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCellDecal = makeCanvasDecal('mat_solar_wafer_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F2B56';
        ctx2d.fillRect(0, 0, w, h);
        const cols = 4;
        const rows = 6;
        const pad = 14;
        const cellW = (w - pad * (cols + 1)) / cols;
        const cellH = (h - pad * (rows + 1)) / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const x = pad + c * (cellW + pad);
                const y = pad + r * (cellH + pad);
                ctx2d.fillStyle = (r + c) % 2 === 0 ? '#184484' : '#153C76';
                ctx2d.fillRect(x, y, cellW, cellH);
                ctx2d.strokeStyle = 'rgba(184, 212, 240, 0.38)';
                ctx2d.lineWidth = 2;
                ctx2d.strokeRect(x + 1, y + 1, cellW - 2, cellH - 2);
                ctx2d.strokeStyle = 'rgba(220, 236, 252, 0.24)';
                ctx2d.lineWidth = 1.5;
                ctx2d.beginPath();
                ctx2d.moveTo(x + cellW * 0.5, y);
                ctx2d.lineTo(x + cellW * 0.5, y + cellH);
                ctx2d.stroke();
            }
        }
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 512, height: 512, roughness: 0.14, metalness: 0.28, transparent: false });

    const matGaugeDecal = makeCanvasDecal('mat_solar_gauge_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#151A22';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, Math.PI * 1.45, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.25, cy - h * 0.20);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kW', cx, cy + h * 0.28, w * 0.45);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15
    });

    const matConsoleDecal = makeCanvasDecal('mat_solar_console_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('ARRAY-04', 22, 46, w - 44);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('SYNC 98.4%', 22, 82, w - 44);
        const bars = [0.65, 0.85, 0.92, 0.78, 0.96, 0.88];
        for (let i = 0; i < bars.length; i++) {
            const bx = 22 + i * 36;
            const bh = bars[i] * 34;
            ctx2d.fillStyle = i >= 4 ? '#FF9E2C' : glowHex;
            ctx2d.fillRect(bx, 132 - bh, 24, bh);
        }
    }, {
        width: 256,
        height: 160,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_ceramic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_solar_hull) matByName.mat_solar_hull.color.set(p.hull);
        if (matByName.mat_solar_frame) matByName.mat_solar_frame.color.set(p.frame);
        if (matByName.mat_solar_base) matByName.mat_solar_base.color.set(p.base);
        if (matByName.mat_solar_gold) matByName.mat_solar_gold.color.set(p.gold);
        if (matByName.mat_solar_cell) matByName.mat_solar_cell.color.set(p.cell);
        if (matByName.mat_solar_beacon) {
            matByName.mat_solar_beacon.color.set(g);
            setDayEmissive(matByName.mat_solar_beacon, g, 0.30);
            setNightEmissive(matByName.mat_solar_beacon, g, 1.55);
        }
    });

    // 1. Stationary Foundation Plinth & Pylon Pedestal (animGroup)
    const baseSlab = markNamedPart(makeMesh(
        'solar_foundation_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, 2.45)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const upperPad = markNamedPart(makeMesh(
        'solar_upper_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.upperPadW, L.upperPadH, L.upperPadD, 0.032 * S, 2, 2.5)),
        matFrame
    ));
    upperPad.position.set(0, L.baseH + L.upperPadH * 0.5 - 0.012 * S, 0);
    animGroup.add(upperPad);

    const footGeo = makeRoundedBox(0.28 * S, 0.08 * S, 0.28 * S, 0.02 * S, 2, 2.5);
    const boltGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.068 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`solar_anchor_foot_${tag}`, footGeo, matFrame);
            foot.position.set(sx * (L.baseW * 0.45), 0.04 * S, sz * (L.baseD * 0.44));
            const bolt = makeMesh(`solar_anchor_bolt_${tag}`, boltGeo, matGold);
            bolt.position.set(sx * (L.baseW * 0.45), 0.095 * S, sz * (L.baseD * 0.44));
            animGroup.add(foot, bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    const pylonY0 = L.baseH + L.upperPadH - 0.025 * S;
    const pylonH = L.slewY - pylonY0;
    const pylonGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rMastBot * 1.18, 0],
        [L.rMastBot * 1.18, 0.08 * S],
        [L.rMastBot, 0.14 * S],
        [L.rMastTop, pylonH - 0.09 * S],
        [L.rSlew * 0.96, pylonH - 0.05 * S],
        [L.rSlew * 0.96, pylonH],
        [0, pylonH]
    ], 16));
    const pylonMesh = markNamedPart(makeMesh('solar_central_pylon', pylonGeo, matHull));
    pylonMesh.position.set(0, pylonY0, 0);
    animGroup.add(pylonMesh);
    pylonGeo.dispose();

    // Twin standard OD=0.25m flanged power/coolant conduit ports on +/-X
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.16 * S, 0],
        [0.16 * S, 0.045 * S],
        [L.rFlange, 0.045 * S],
        [L.rFlange, 0.24 * S],
        [0, 0.24 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`solar_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rMastBot * 0.85), pylonY0 + 0.22 * S, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Asymmetric Low-Profile Power Inverter & Telemetry Console (strictly below wing sweep clearance)
    const invBox = markNamedPart(makeMesh(
        'solar_inverter_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.44 * S, 0.36 * S, 0.028 * S, 2, 2.5)),
        matHull
    ));
    invBox.position.set(0.56 * S, L.baseH + 0.20 * S, 0.28 * S);
    animGroup.add(invBox);

    const invCap = makeMesh('solar_inverter_cap', makeRoundedBox(0.38 * S, 0.045 * S, 0.32 * S, 0.012 * S, 1, 2.5), matFrame);
    invCap.position.set(0.56 * S, L.baseH + 0.43 * S, 0.28 * S);
    animGroup.add(invCap);

    const invFinGeo = makeRoundedBox(0.036 * S, 0.30 * S, 0.24 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`solar_inverter_fin_${i + 1}`, invFinGeo, matFrame);
        fin.position.set(0.77 * S, L.baseH + 0.20 * S, 0.18 * S + i * 0.095 * S);
        animGroup.add(fin);
    }
    invFinGeo.dispose();

    const gaugeGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge, 0],
        [L.rGauge, 0.038 * S],
        [L.rGauge * 0.88, 0.048 * S],
        [0, 0.048 * S]
    ], 16);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = makeMesh('solar_gauge_housing', gaugeGeo, matGold);
    gaugeHousing.position.set(0.56 * S, L.baseH + 0.31 * S, 0.45 * S);
    animGroup.add(gaugeHousing);
    gaugeGeo.dispose();

    mountSurfaceDecal('solar_power_gauge', gaugeHousing, matGaugeDecal, [0.135 * S, 0.135 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    mountSurfaceDecal('solar_telemetry_screen', invBox, matConsoleDecal, [0.28 * S, 0.15 * S], {
        face: '+z',
        offsetUV: [0, -0.095 * S],
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // Rear Power Junction Box & Conduit Strut for back_34 richness
    const rearBox = makeMesh('solar_rear_junction_box', makeRoundedBox(0.52 * S, 0.34 * S, 0.24 * S, 0.024 * S, 2, 2.5), matFrame);
    rearBox.position.set(-0.22 * S, L.baseH + 0.22 * S, -0.44 * S);
    animGroup.add(rearBox);

    const rearGoldPanel = makeMesh('solar_rear_mli_blanket', makeRoundedBox(0.36 * S, 0.20 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGold);
    rearGoldPanel.position.set(-0.22 * S, L.baseH + 0.23 * S, -0.555 * S);
    animGroup.add(rearGoldPanel);

    makeStrutBetween(
        'solar_inverter_conduit',
        [0.36 * S, L.baseH + 0.22 * S, 0.24 * S],
        [0.18 * S, pylonY0 + 0.18 * S, 0.10 * S],
        0.036 * S,
        matGold,
        { embed: 0.02 * S, parent: animGroup }
    );

    // 2. Azimuth Tracking Turntable (turret_yaw_pivot)
    const yawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 3, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.02 * S],
        [L.rSlew * 1.08, -0.02 * S],
        [L.rSlew * 1.12, 0.03 * S],
        [L.rSlew * 1.12, 0.12 * S],
        [L.rSlew * 0.98, 0.16 * S],
        [0, 0.16 * S]
    ], 18));
    yawPivot.add(markNamedPart(makeMesh('solar_slew_ring', slewGeo, matSlew)));
    slewGeo.dispose();

    const yokeBase = markNamedPart(makeMesh(
        'solar_azimuth_yoke',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.20 * S, 0.44 * S, 0.032 * S, 2, 2.5)),
        matHull
    ));
    yokeBase.position.set(0, 0.22 * S, 0);
    yawPivot.add(yokeBase);

    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.44 * S, 0.22 * S, 0.022 * S, 2, 2.5));
    const capGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.045 * S], [0.072 * S, 0.065 * S], [0, 0.065 * S]], 12);
    for (const sgn of [-1, 1]) {
        const yokeArm = makeMesh(`solar_trunnion_arm_${sgn > 0 ? 'l' : 'r'}`, armGeo, matFrame);
        yokeArm.position.set(sgn * 0.22 * S, 0.42 * S, 0);
        const cap = makeMesh(`solar_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matGold);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * 0.27 * S, L.trunnionLocalY, 0);
        yawPivot.add(yokeArm, cap);
    }
    armGeo.dispose();
    capGeo.dispose();

    // Optional Asymmetric Telemetry Relay Dish mounted on rear of yaw yoke (clears wings & torque tube)
    if (hasRelayDish) {
        makeStrutBetween(
            'solar_relay_boom',
            [0.12 * S, 0.22 * S, -0.18 * S],
            [0.14 * S, 0.34 * S, -0.44 * S],
            0.032 * S,
            matFrame,
            { embed: 0.02 * S, parent: yawPivot }
        );
        const dishHub = makeMesh('solar_relay_hub', makeRoundedBox(0.12 * S, 0.12 * S, 0.12 * S, 0.02 * S, 1, 2.5), matFrame);
        dishHub.position.set(0.14 * S, 0.34 * S, -0.44 * S);
        yawPivot.add(dishHub);

        const dishGeo = makeLatheProfile([
            [0, 0],
            [0.05 * S, 0],
            [L.rDish * 0.55, 0.03 * S],
            [L.rDish, 0.10 * S],
            [L.rDish * 0.94, 0.115 * S],
            [L.rDish * 0.50, 0.055 * S],
            [0, 0.025 * S]
        ], 16);
        const dish = markNamedPart(makeMesh('solar_telemetry_dish', dishGeo, matHull));
        dish.position.set(0.14 * S, 0.38 * S, -0.46 * S);
        dish.rotation.x = -Math.PI * 0.28;
        yawPivot.add(dish);
        dishGeo.dispose();

        const feedGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.020 * S, 0.13 * S], [0.036 * S, 0.15 * S], [0, 0.16 * S]], 10);
        const feed = makeMesh('solar_relay_feedhorn', feedGeo, matGold);
        feed.position.set(0.14 * S, 0.38 * S, -0.46 * S);
        feed.rotation.x = -Math.PI * 0.28;
        yawPivot.add(feed);
        feedGeo.dispose();
    }

    // 3. Elevation Pitch Assembly (barrel_pitch_pivot -> array_tilt_offset)
    const pitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', yawPivot, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-40, 25] }
    }));

    const arrayOffset = makeOffsetGroup(pitchPivot, 'array_tilt_offset', { rot: [-L.tiltRad, 0, 0] });

    const totalWingSpan = L.wingStartX + L.wingPairs * L.panelW + (L.wingPairs - 1) * L.panelGap;
    const torqueGeo = makeLatheProfile([
        [0, -totalWingSpan * 0.94],
        [L.rTube, -totalWingSpan * 0.94],
        [L.rTube, totalWingSpan * 0.94],
        [0, totalWingSpan * 0.94]
    ], 12);
    torqueGeo.rotateZ(-Math.PI * 0.5);
    arrayOffset.add(markNamedPart(makeMesh('solar_torque_tube', torqueGeo, matFrame)));
    torqueGeo.dispose();

    const hubBox = markNamedPart(makeMesh(
        'solar_power_bus_hub',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.34 * S, 0.24 * S, 0.03 * S, 2, 2.5)),
        matHull
    ));
    arrayOffset.add(hubBox);

    const hubFoil = makeMesh('solar_hub_mli_core', makeRoundedBox(0.24 * S, 0.18 * S, 0.26 * S, 0.015 * S, 1, 2.5), matGold);
    arrayOffset.add(hubFoil);

    const hubStatus = makeMesh('solar_hub_status_strip', makeRoundedBox(0.18 * S, 0.036 * S, 0.03 * S, 0.008 * S, 1, 2.5), matGlow, false);
    hubStatus.position.set(0, 0.12 * S, 0.118 * S);
    arrayOffset.add(hubStatus);

    // Build Left & Right Modular Solar Wing Segments
    const panelFrameGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(L.panelW, L.panelH, L.panelD, 0.044 * S, 0.022 * S, 0.010 * S, { upAxis: '+z' })
    );
    const cellBedGeo = makeRoundedBox(L.panelW - 0.094 * S, L.panelH - 0.094 * S, 0.014 * S, 0.004 * S, 1, 2.5);
    const ribGeo = makeRoundedBox(L.panelW - 0.08 * S, 0.046 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    const hingeGeo = makeRoundedBox(L.panelGap + 0.05 * S, 0.075 * S, 0.075 * S, 0.014 * S, 1, 2.5);
    const beaconGeo = new THREE.SphereGeometry(0.038 * S, 10, 8);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < L.wingPairs; i++) {
            const cx = sgn * (L.wingStartX + i * (L.panelW + L.panelGap) + L.panelW * 0.5);

            const frameMesh = markNamedPart(makeMesh(`solar_wing_frame_${sideTag}_${i + 1}`, panelFrameGeo, matFrame));
            frameMesh.position.set(cx, 0, 0);
            arrayOffset.add(frameMesh);

            const cellBed = makeMesh(`solar_cell_bed_${sideTag}_${i + 1}`, cellBedGeo, matCell);
            cellBed.position.set(cx, 0, 0.014 * S);
            arrayOffset.add(cellBed);

            mountSurfaceDecal(
                `solar_cell_grid_${sideTag}_${i + 1}`,
                cellBed,
                matCellDecal,
                [L.panelW - 0.115 * S, L.panelH - 0.115 * S],
                { face: '+z', surfaceOffset: 0.0045 * S, parent: arrayOffset }
            );

            // Rear structural thermal radiator ribs for back_34 polish
            for (const sy of [-0.28 * S, 0.28 * S]) {
                const rib = makeMesh(`solar_rear_rib_${sideTag}_${i + 1}_${sy > 0 ? 't' : 'b'}`, ribGeo, matHull);
                rib.position.set(cx, sy, -L.panelD * 0.5 - 0.014 * S);
                arrayOffset.add(rib);
            }

            // Inter-segment hinge knuckles
            const jointX = sgn * (L.wingStartX + i * (L.panelW + L.panelGap) - L.panelGap * 0.5);
            for (const sy of [-0.24 * S, 0.24 * S]) {
                const hinge = makeMesh(`solar_wing_hinge_${sideTag}_${i + 1}_${sy > 0 ? 't' : 'b'}`, hingeGeo, matGold);
                hinge.position.set(jointX, sy, 0);
                arrayOffset.add(hinge);
            }
        }

        // Wingtip navigation beacon
        const tipX = sgn * (totalWingSpan + 0.032 * S);
        const tipCap = makeMesh(`solar_wingtip_cap_${sideTag}`, makeRoundedBox(0.055 * S, 0.14 * S, 0.072 * S, 0.012 * S, 1, 2.5), matFrame);
        tipCap.position.set(tipX, 0, 0);
        const tipBeacon = makeMesh(`solar_wingtip_beacon_${sideTag}`, beaconGeo, matGlow, false);
        tipBeacon.position.set(tipX + sgn * 0.025 * S, 0, 0);
        arrayOffset.add(tipCap, tipBeacon);
    }
    panelFrameGeo.dispose();
    cellBedGeo.dispose();
    ribGeo.dispose();
    hingeGeo.dispose();
    beaconGeo.dispose();

    // 4. Coupled Elevation Hydraulic Piston (look_at_pair across barrel_pitch_pivot)
    buildTelescopingPiston(
        'elev_piston',
        yawPivot,
        [0, 0.18 * S, 0.20 * S],
        arrayOffset,
        [0, -0.15 * S, 0.10 * S],
        [0.042 * S, 0.024 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.015 * S, maxStrokeRatio: 1.85 }
    );

    // 5. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.50 * S, pylonY0 + 0.22 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.50 * S, pylonY0 + 0.22 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([baseSlab, upperPad, pylonMesh, invBox], {
        name: 'col_solar_pedestal',
        type: 'box',
        parentNode: animGroup,
        layer: 'mechanism'
    });
    addAutoCollider(arrayOffset, {
        name: 'col_solar_wings',
        type: 'box',
        parentNode: pitchPivot,
        layer: 'mechanism'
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