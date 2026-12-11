// Asset: space_solar_wing | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Orbital sun-tracking solar array wing with rotary slew gimbal, telescoping pitch actuators, and articulated photovoltaic bays.

export const meta = {
    id: 'space_solar_wing',
    name: 'Orbital Space Solar Wing',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'solar_tracking', 'pipe_ports'],
    sceneTags: ['space', 'solar', 'wing', 'satellite', 'orbital', 'station', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_gold', options: ['orbital_gold', 'deep_space_titanium', 'lunar_ceramic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        panelBays: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        deployAngle: { type: 'number', group: 'state', default: 22, min: 0, max: 55, step: 5 },
        hasTelemetryDish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Gold 3-Bay', values: { colorway: 'orbital_gold', accentColor: '', panelBays: 3, deployAngle: 22, hasTelemetryDish: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Bay Array', values: { colorway: 'deep_space_titanium', accentColor: '', panelBays: 2, deployAngle: 0, hasTelemetryDish: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Lunar 4-Bay Heavy Wing', values: { colorway: 'lunar_ceramic', accentColor: '', panelBays: 4, deployAngle: 35, hasTelemetryDish: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Orbital Eclipse Telemetry', values: { colorway: 'orbital_gold', accentColor: '#00E5FF', panelBays: 3, deployAngle: 45, hasTelemetryDish: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Titanium 4-Bay', values: { colorway: 'deep_space_titanium', accentColor: '#FF9E2C', panelBays: 4, deployAngle: 15, hasTelemetryDish: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['space_comm_relay_dish', 'space_docking_airlock', 'space_lunar_rover', 'space_habitat_dome'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_gold', 'deep_space_titanium', 'lunar_ceramic'], 'orbital_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const panelBays = clampInt(options.panelBays, 2, 4, 3);
    const deployAngle = clamp(options.deployAngle, 0, 55, 22);
    const hasTelemetryDish = options.hasTelemetryDish !== undefined ? Boolean(options.hasTelemetryDish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, panelBays, deployAngle, hasTelemetryDish, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_gold: { frame: '#DCE4EC', housing: '#3A414A', foil: '#D4A24C', cell: '#1A2D5A', base: '#262B34', glow: '#00E5FF' },
        deep_space_titanium: { frame: '#8E9AA8', housing: '#2D343E', foil: '#B8C4D0', cell: '#142448', base: '#1E222A', glow: '#FF9E2C' },
        lunar_ceramic: { frame: '#EEF5FB', housing: '#4A5260', foil: '#D8B25C', cell: '#1F3A68', base: '#2D333C', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bayW = 0.56 * S;
    const bayH = 0.82 * S;
    const bayGap = 0.036 * S;
    const deployRad = THREE.MathUtils.degToRad(deployAngle);

    const L = strictLayout({
        S,
        panelBays,
        hasTelemetryDish,
        deployRad,
        rBase: 0.62 * S,
        baseH: 0.16 * S,
        pedestalW: 0.82 * S,
        pedestalH: 0.56 * S,
        pedestalD: 0.72 * S,
        slewY: 0.74 * S,
        rSlew: 0.36 * S,
        yokeSpanX: 0.42 * S,
        yokeH: 0.64 * S,
        trunnionLocalY: 0.58 * S,
        rHub: 0.13 * S,
        boomHalfW: 0.30 * S,
        bayW,
        bayH,
        bayD: 0.044 * S,
        bayGap,
        rDish: 0.21 * S,
        rCore: 0.11 * S
    });

    const matBase = makeMat('mat_solar_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_solar_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.32, microKind: 'panel_lines'
    });
    const matHousing = makeMat('mat_solar_housing', 'secondary_trim', {
        color: pal.housing, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matRotaryY = makeMat('mat_solar_slew', 'metal_hardware', {
        color: pal.foil, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matFoil = makeMat('mat_solar_foil', 'metal_hardware', {
        color: pal.foil, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microKind: 'cloth_fold'
    });
    const matCell = makeMat('mat_solar_cell', 'glass_clear', {
        color: pal.cell, roughness: 0.14, metalness: 0.36, hdrMetalness: 0.58
    });
    const matGlow = makeMat('mat_solar_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matPvDecal = makeCanvasDecal('mat_solar_pv_grid', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12224A';
        ctx2d.fillRect(0, 0, w, h);
        const cols = 4;
        const rows = 6;
        const pad = 16;
        const cellW = (w - pad * 2) / cols;
        const cellH = (h - pad * 2) / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const x = pad + c * cellW + 4;
                const y = pad + r * cellH + 4;
                const cw = cellW - 8;
                const ch = cellH - 8;
                const grad = ctx2d.createLinearGradient(x, y, x + cw, y + ch);
                grad.addColorStop(0, '#1B3A78');
                grad.addColorStop(0.5, '#132858');
                grad.addColorStop(1, '#234C96');
                ctx2d.fillStyle = grad;
                ctx2d.fillRect(x, y, cw, ch);
                ctx2d.strokeStyle = 'rgba(184, 196, 208, 0.55)';
                ctx2d.lineWidth = 2;
                ctx2d.strokeRect(x, y, cw, ch);
                ctx2d.fillStyle = '#D4A24C';
                ctx2d.fillRect(x + cw * 0.47, y, cw * 0.06, ch);
            }
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(6, 6, w - 12, h - 12);
    }, { width: 512, height: 512, roughness: 0.16, metalness: 0.25, transparent: false });

    const matBackFoilDecal = makeCanvasDecal('mat_solar_back_radiator', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B323C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        for (let y = 36; y < h - 24; y += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(22, y);
            ctx2d.lineTo(w - 22, y);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#8E9AA8';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PV-ARRAY BUS', w * 0.5, h * 0.52, w - 60);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.42, transparent: false });

    const matGauge = makeCanvasDecal('mat_solar_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kW', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20
    });

    const matConsole = makeCanvasDecal('mat_solar_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101620';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('SOLAR TRACK', 32, 68, w - 64);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('OUT: 124.8 kW', 32, 126, w - 64);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(32, 156, w * 0.68, 22);
        ctx2d.strokeStyle = '#8E9AA8';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(32, 156, w - 64, 22);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_solar_frame) matByName.mat_solar_frame.color.set(p.frame);
        if (matByName.mat_solar_housing) matByName.mat_solar_housing.color.set(p.housing);
        if (matByName.mat_solar_slew) matByName.mat_solar_slew.color.set(p.foil);
        if (matByName.mat_solar_foil) matByName.mat_solar_foil.color.set(p.foil);
        if (matByName.mat_solar_cell) matByName.mat_solar_cell.color.set(p.cell);
        if (matByName.mat_solar_base) matByName.mat_solar_base.color.set(p.base);
        if (matByName.mat_solar_beacon) {
            matByName.mat_solar_beacon.color.set(g);
            setDayEmissive(matByName.mat_solar_beacon, g, 0.30);
            setNightEmissive(matByName.mat_solar_beacon, g, 1.50);
        }
    });

    // ---- 1. Static Orbital Docking Base & Pedestal (animGroup) ----
    const basePlinthGeo = makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase, L.baseH * 0.62],
        [L.rBase * 0.90, L.baseH], [0, L.baseH]
    ], 16);
    const basePlinth = markNamedPart(makeMesh('solar_docking_base', bakeConvexEdgeHighlight(basePlinthGeo), matBase));
    animGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const anchorLugGeo = makeRoundedBox(0.22 * S, 0.14 * S, 0.22 * S, 0.022 * S, 2, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.026 * S], [0, 0.030 * S]], 8);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const lx = Math.cos(ang) * (L.rBase * 0.82);
        const lz = Math.sin(ang) * (L.rBase * 0.82);
        const lug = makeMesh(`solar_anchor_lug_${i + 1}`, anchorLugGeo, matHousing);
        lug.position.set(lx, L.baseH * 0.5 + 0.01 * S, lz);
        lug.rotation.y = -ang;
        animGroup.add(lug);

        const bolt = makeMesh(`solar_anchor_bolt_${i + 1}`, boltGeo, matFoil);
        bolt.position.set(lx, L.baseH + 0.012 * S, lz);
        animGroup.add(bolt);
    }
    anchorLugGeo.dispose();
    boltGeo.dispose();

    const pedestalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.045 * S, 2, 2.55, 0.88));
    const pedestal = markNamedPart(makeMesh('solar_power_pedestal', pedestalGeo, matFrame));
    pedestal.position.set(0, L.baseH + L.pedestalH * 0.5 - 0.015 * S, 0);
    animGroup.add(pedestal);
    pedestalGeo.dispose();

    const consoleBayGeo = makeRecessedPanel(0.46 * S, 0.24 * S, 0.06 * S, 0.028 * S, 0.026 * S, 0.010 * S, { upAxis: '+z' });
    const consoleBay = makeMesh('solar_telemetry_bay', consoleBayGeo, matHousing);
    consoleBay.position.set(-0.08 * S, L.baseH + 0.30 * S, L.pedestalD * 0.48);
    animGroup.add(consoleBay);
    consoleBayGeo.dispose();
    mountSurfaceDecal('solar_telemetry_screen', consoleBay, matConsole, [0.38 * S, 0.18 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.024 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gaugePodGeo = makeLatheProfile([[0, 0], [0.105 * S, 0], [0.105 * S, 0.042 * S], [0.092 * S, 0.052 * S], [0, 0.052 * S]], 16);
    gaugePodGeo.rotateX(Math.PI * 0.5);
    const gaugePod = makeMesh('solar_pressure_gauge_pod', gaugePodGeo, matHousing);
    gaugePod.position.set(0.24 * S, L.baseH + 0.30 * S, L.pedestalD * 0.47);
    animGroup.add(gaugePod);
    gaugePodGeo.dispose();
    mountSurfaceDecal('solar_pressure_gauge_dial', gaugePod, matGauge, [0.165 * S, 0.165 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearFinGeo = makeRoundedBox(0.56 * S, 0.032 * S, 0.08 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`solar_rear_heatsink_${f + 1}`, rearFinGeo, matHousing);
        fin.position.set(0, L.baseH + 0.13 * S + f * 0.105 * S, -L.pedestalD * 0.50);
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.145 * S, 0], [0.145 * S, 0.036 * S],
        [0.108 * S, 0.036 * S], [0.108 * S, 0.15 * S], [0, 0.15 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const port = makeMesh(`solar_umbilical_flange_${tag}`, flangeGeo, matHousing);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.pedestalW * 0.47), L.baseH + 0.25 * S, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 2. Rotary Sun-Tracking Slew Gimbal (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 1.5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(18, L.rSlew, L.rSlew * 0.86, 0.48), 0.085 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('solar_slew_gear', slewGearGeo, matRotaryY));
    slewGear.position.set(0, 0.03 * S, 0);
    turretYawPivot.add(slewGear);
    slewGearGeo.dispose();

    const turntableGeo = makeLatheProfile([
        [0, 0.06 * S], [L.rSlew * 0.88, 0.06 * S], [L.rSlew * 0.88, 0.15 * S],
        [L.rSlew * 0.78, 0.18 * S], [0, 0.18 * S]
    ], 16);
    turretYawPivot.add(markNamedPart(makeMesh('solar_gimbal_turntable', turntableGeo, matHousing)));
    turntableGeo.dispose();

    const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.yokeH, 0.24 * S, 0.022 * S, 2, 2.5));
    const trunnionCapGeo = makeLatheProfile([[0, -0.075 * S], [0.115 * S, -0.075 * S], [0.115 * S, 0.075 * S], [0, 0.075 * S]], 14);
    trunnionCapGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = makeMesh(`solar_yoke_arm_${tag}`, yokeArmGeo, matFrame);
        arm.position.set(sgn * (L.yokeSpanX * 0.5), 0.14 * S + L.yokeH * 0.46, 0);
        turretYawPivot.add(arm);

        const cap = makeMesh(`solar_trunnion_cap_${tag}`, trunnionCapGeo, matFoil);
        cap.position.set(sgn * (L.yokeSpanX * 0.5 + 0.018 * S), L.trunnionLocalY, 0);
        turretYawPivot.add(cap);

        makeStrutBetween(`solar_yoke_brace_${tag}`,
            [sgn * (L.rSlew * 0.68), 0.15 * S, -0.09 * S],
            [sgn * (L.yokeSpanX * 0.5), 0.44 * S, -0.04 * S],
            0.022 * S, matHousing, { embed: 0.02 * S, parent: turretYawPivot });
    }
    yokeArmGeo.dispose();
    trunnionCapGeo.dispose();

    // Central Energy Conditioning Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYawPivot, [0, 0.28 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreDrumGeo = makeLatheProfile([
        [0, -0.09 * S], [L.rCore * 0.85, -0.09 * S], [L.rCore, 0],
        [L.rCore * 0.85, 0.09 * S], [0, 0.09 * S]
    ], 12);
    corePivot.add(markNamedPart(makeMesh('solar_power_core', coreDrumGeo, matGlow, false)));
    coreDrumGeo.dispose();
    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.06, 0.016 * S, 8, 16);
    coreRingGeo.rotateX(Math.PI * 0.5);
    for (const ry of [-0.06 * S, 0.06 * S]) {
        const ring = makeMesh(`solar_core_ring_${ry > 0 ? 'top' : 'bot'}`, coreRingGeo, matFoil);
        ring.position.set(0, ry, 0);
        corePivot.add(ring);
    }
    coreRingGeo.dispose();

    // Asymmetric Focal Accent: Telemetry Dish & Radiator Counterweight (on turretYawPivot -> zero sweep clip)
    if (L.hasTelemetryDish) {
        const dishMount = makeMesh('solar_dish_pedestal', makeRoundedBox(0.09 * S, 0.14 * S, 0.10 * S, 0.016 * S, 1, 2.5), matHousing);
        dishMount.position.set(L.yokeSpanX * 0.5 + 0.075 * S, 0.30 * S, 0.08 * S);
        turretYawPivot.add(dishMount);

        const dishPivot = markNamedPart(mountPivotAtLocal('dish_pivot', turretYawPivot, [L.yokeSpanX * 0.5 + 0.10 * S, 0.36 * S, 0.13 * S], {
            role: 'telemetry_dish', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-30, 30], y: [-50, 50] }
        }));
        const dishOffset = makeOffsetGroup(dishPivot, 'dish_aim_offset', { rot: [-0.32, 0.25, 0] });
        const dishGeo = makeLatheProfile([
            [0, 0], [L.rDish * 0.45, 0.014 * S], [L.rDish, 0.068 * S],
            [L.rDish * 0.96, 0.078 * S], [L.rDish * 0.40, 0.026 * S], [0, 0.014 * S]
        ], 16);
        dishGeo.rotateX(Math.PI * 0.5);
        dishOffset.add(markNamedPart(makeMesh('solar_telemetry_dish', dishGeo, matFrame)));
        dishGeo.dispose();

        const feedGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.016 * S, 0.12 * S], [0, 0.12 * S]], 10);
        feedGeo.rotateX(Math.PI * 0.5);
        dishOffset.add(makeMesh('solar_dish_feed_horn', feedGeo, matFoil));
        feedGeo.dispose();

        const feedTip = makeMesh('solar_dish_emitter', new THREE.SphereGeometry(0.022 * S, 8, 8), matGlow, false);
        feedTip.position.set(0, 0, 0.125 * S);
        dishOffset.add(feedTip);

        // Opposite-side thermal radiator vane for hero asymmetry
        const radFinGeo = makeRoundedBox(0.14 * S, 0.26 * S, 0.022 * S, 0.006 * S, 1, 2.5);
        const radFin = makeMesh('solar_yoke_radiator', radFinGeo, matFoil);
        radFin.position.set(-(L.yokeSpanX * 0.5 + 0.095 * S), 0.32 * S, -0.05 * S);
        turretYawPivot.add(radFin);
        radFinGeo.dispose();
    }

    // ---- 3. Sun-Tracking Pitch Rotor & Telescoping Actuators (rotor_pivot) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0, L.trunnionLocalY, 0], {
        role: 'solar_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 65] }
    }));
    const pitchOffset = makeOffsetGroup(rotorPivot, 'wing_pitch_offset', { rot: [-L.deployRad, 0, 0] });

    const boomHubGeo = makeLatheProfile([
        [0, -L.boomHalfW], [L.rHub, -L.boomHalfW], [L.rHub * 1.12, -L.boomHalfW * 0.55],
        [L.rHub * 1.12, L.boomHalfW * 0.55], [L.rHub, L.boomHalfW], [0, L.boomHalfW]
    ], 16);
    boomHubGeo.rotateZ(Math.PI * 0.5);
    pitchOffset.add(markNamedPart(makeMesh('solar_boom_hub', bakeConvexEdgeHighlight(boomHubGeo), matFoil)));
    boomHubGeo.dispose();

    const hubBandGeo = makeLatheProfile([[0, -0.045 * S], [L.rHub * 1.18, -0.045 * S], [L.rHub * 1.18, 0.045 * S], [0, 0.045 * S]], 14);
    hubBandGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-0.14 * S, 0.14 * S]) {
        const band = makeMesh(`solar_hub_collar_${sx > 0 ? 'l' : 'r'}`, hubBandGeo, matHousing);
        band.position.set(sx, 0, 0);
        pitchOffset.add(band);
    }
    hubBandGeo.dispose();

    // Coupled Telescoping Pitch Actuator bridging turretYawPivot -> pitchOffset
    buildTelescopingPiston('solar_pitch_actuator',
        turretYawPivot, [0, 0.18 * S, -0.18 * S],
        pitchOffset, [0, -0.06 * S, -0.16 * S],
        [0.028 * S, 0.016 * S],
        { cylinder: matHousing, rod: matFoil },
        { embed: 0.02 * S, maxStrokeRatio: 0.72 }
    );

    // ---- 4. Articulated Left & Right Photovoltaic Solar Wings ----
    const sparRailGeo = makeRoundedBox(L.bayW + 0.01 * S, 0.044 * S, 0.058 * S, 0.010 * S, 1, 2.5);
    const crossRibGeo = makeRoundedBox(0.042 * S, L.bayH + 0.02 * S, 0.056 * S, 0.009 * S, 1, 2.5);
    const cellBlanketGeo = makeRecessedPanel(L.bayW - 0.036 * S, L.bayH - 0.06 * S, L.bayD, 0.022 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
    const hingeKnuckleGeo = makeLatheProfile([[0, -0.042 * S], [0.024 * S, -0.042 * S], [0.024 * S, 0.042 * S], [0, 0.042 * S]], 10);
    const strobeBezelGeo = makeRoundedBox(0.052 * S, 0.064 * S, 0.068 * S, 0.012 * S, 1, 2.5);
    const strobeBulbGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);

    const wingPivots = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${tag}_pivot`, pitchOffset, [sgn * L.boomHalfW, 0, 0], {
            role: 'solar_wing_fold', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: sgn > 0 ? [-12, 85] : [-85, 12] }
        }));
        wingPivots[tag] = wingPivot;

        const rootBracket = makeMesh(`solar_wing_root_${tag}`, makeRoundedBox(0.10 * S, 0.34 * S, 0.14 * S, 0.020 * S, 2, 2.5), matHousing);
        rootBracket.position.set(sgn * 0.04 * S, 0, 0);
        wingPivot.add(rootBracket);

        const totalWingLen = L.panelBays * L.bayW + (L.panelBays - 1) * L.bayGap + 0.10 * S;
        makeStrutBetween(`solar_wing_spine_${tag}`,
            [sgn * 0.02 * S, 0, -0.048 * S],
            [sgn * (totalWingLen - 0.04 * S), 0, -0.048 * S],
            0.022 * S, matHousing, { embed: 0.02 * S, parent: wingPivot });

        for (let b = 0; b < L.panelBays; b++) {
            const xCenter = sgn * (0.10 * S + b * (L.bayW + L.bayGap) + L.bayW * 0.5);

            const topRail = makeMesh(`solar_rail_top_${tag}_${b + 1}`, sparRailGeo, matFrame);
            topRail.position.set(xCenter, L.bayH * 0.5, 0);
            const botRail = makeMesh(`solar_rail_bot_${tag}_${b + 1}`, sparRailGeo, matFrame);
            botRail.position.set(xCenter, -L.bayH * 0.5, 0);
            wingPivot.add(topRail, botRail);

            const outerRib = makeMesh(`solar_rib_${tag}_${b + 1}`, crossRibGeo, matFrame);
            outerRib.position.set(xCenter + sgn * (L.bayW * 0.5), 0, 0);
            wingPivot.add(outerRib);

            const cellSlab = makeMesh(`solar_cell_bay_${tag}_${b + 1}`, cellBlanketGeo, matCell);
            cellSlab.position.set(xCenter, 0, 0);
            wingPivot.add(cellSlab);

            mountSurfaceDecal(`solar_pv_front_${tag}_${b + 1}`, cellSlab, matPvDecal, [L.bayW - 0.085 * S, L.bayH - 0.105 * S], {
                face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.0045 * S, parent: wingPivot
            });
            mountSurfaceDecal(`solar_pv_back_${tag}_${b + 1}`, cellSlab, matBackFoilDecal, [L.bayW - 0.10 * S, L.bayH - 0.12 * S], {
                face: '-z', surfaceOffset: 0.0045 * S, parent: wingPivot
            });

            if (b > 0) {
                const hingeX = xCenter - sgn * (L.bayW * 0.5 + L.bayGap * 0.5);
                for (const hy of [-L.bayH * 0.34, L.bayH * 0.34]) {
                    const knuckle = makeMesh(`solar_hinge_${tag}_${b}_${hy > 0 ? 't' : 'b'}`, hingeKnuckleGeo, matFoil);
                    knuckle.position.set(hingeX, hy, 0);
                    wingPivot.add(knuckle);
                }
            }
        }

        const tipX = sgn * (totalWingLen + 0.03 * S);
        const strobeBezel = makeMesh(`solar_tip_bezel_${tag}`, strobeBezelGeo, matHousing);
        strobeBezel.position.set(tipX, 0, 0);
        const strobeBulb = makeMesh(`solar_tip_strobe_${tag}`, strobeBulbGeo, matGlow, false);
        strobeBulb.position.set(tipX + sgn * 0.032 * S, 0, 0);
        wingPivot.add(strobeBezel, strobeBulb);
    }

    sparRailGeo.dispose();
    crossRibGeo.dispose();
    cellBlanketGeo.dispose();
    hingeKnuckleGeo.dispose();
    strobeBezelGeo.dispose();
    strobeBulbGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.pedestalW * 0.47 + 0.15 * S), L.baseH + 0.25 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [(L.pedestalW * 0.47 + 0.15 * S), L.baseH + 0.25 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, pedestal, slewGear], { name: 'col_solar_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(wingPivots.l, { name: 'col_solar_wing_l', type: 'box', parentNode: wingPivots.l, layer: 'mechanism' });
    addAutoCollider(wingPivots.r, { name: 'col_solar_wing_r', type: 'box', parentNode: wingPivots.r, layer: 'mechanism' });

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