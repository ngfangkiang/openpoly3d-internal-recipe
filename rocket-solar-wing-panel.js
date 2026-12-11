// Asset: rocket_solar_wing_panel | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Sun-tracking orbital solar wing array with accordion-folding PV bays & hydraulic actuators

export const meta = {
    id: 'rocket_solar_wing_panel',
    name: 'Rocket Solar Wing Panel',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'solar_array'],
    sceneTags: ['rocket', 'solar', 'wing', 'panel', 'spacecraft', 'satellite', 'orbital', 'space', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'deep_space_gold', 'lunar_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        panelCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        deployAmount: { type: 'number', group: 'state', default: 0.85, min: 0.15, max: 1.0, step: 0.05 },
        hasTelemetryPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White 3-Bay',
            values: { colorway: 'orbital_white', accentColor: '', panelCount: 3, deployAmount: 0.85, hasTelemetryPod: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stowed 2-Bay Compact',
            values: { colorway: 'lunar_titanium', accentColor: '', panelCount: 2, deployAmount: 0.25, hasTelemetryPod: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Deep Space 4-Bay Full',
            values: { colorway: 'deep_space_gold', accentColor: '', panelCount: 4, deployAmount: 1.0, hasTelemetryPod: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Eclipse Telemetry Active',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', panelCount: 3, deployAmount: 0.95, hasTelemetryPod: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Half-Folded Titanium 4-Bay',
            values: { colorway: 'lunar_titanium', accentColor: '#FF9E2C', panelCount: 4, deployAmount: 0.55, hasTelemetryPod: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['rocket_booster_nozzle', 'orbital_comms_dish_array', 'spacecraft_docking_collar', 'lunar_habitat_power_core'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, buildTelescopingPiston, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'deep_space_gold', 'lunar_titanium'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const panelCount = clampInt(options.panelCount, 2, 4, 3);
    const deployAmount = clamp(options.deployAmount, 0.15, 1.0, 0.85);
    const hasTelemetryPod = options.hasTelemetryPod !== undefined ? Boolean(options.hasTelemetryPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, panelCount, deployAmount, hasTelemetryPod, nightMode, scale: S });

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
        orbital_white: {
            ceramic: '#E8EDF2',
            frame: '#3A424E',
            foil: '#D4A24C',
            base: '#252A33',
            cellBg: '#10254D',
            cellHi: '#1D4488',
            glow: '#00E5FF'
        },
        deep_space_gold: {
            ceramic: '#49515E',
            frame: '#2A303A',
            foil: '#E0A838',
            base: '#1E222A',
            cellBg: '#161D42',
            cellHi: '#27387A',
            glow: '#FF9E2C'
        },
        lunar_titanium: {
            ceramic: '#B8C4D0',
            frame: '#363E4A',
            foil: '#C98348',
            base: '#242930',
            cellBg: '#0E2942',
            cellHi: '#1B4E75',
            glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const innerCount = Math.max(1, Math.floor(panelCount * 0.5));
    const outerCount = panelCount - innerCount;

    const L = strictLayout({
        S,
        panelCount,
        innerCount,
        outerCount,
        deployAmount,
        hasTelemetryPod,
        baseW: 0.96 * S,
        baseH: 0.16 * S,
        baseD: 0.86 * S,
        pedestalH: 0.34 * S,
        slewY: 0.52 * S,
        rSlew: 0.29 * S,
        rDrum: 0.21 * S,
        yokeH: 0.40 * S,
        yokeHalfW: 0.23 * S,
        axleLocalY: 0.36 * S,
        rootSpanX: 0.34 * S,
        panelW: 0.42 * S,
        panelH: 0.72 * S,
        panelT: 0.038 * S,
        panelGap: 0.022 * S,
        rHub: 0.075 * S,
        rPin: 0.018 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBase = makeMat('mat_solar_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04
    });
    const matCeramic = makeMat('mat_solar_ceramic', 'primary_surface', {
        color: pal.ceramic,
        roughness: 0.44,
        metalness: 0.12,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_solar_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.36,
        metalness: 0.52,
        hdrMetalness: 0.86,
        microKind: 'panel_lines'
    });
    const matFoil = makeMat('mat_solar_foil', 'metal_hardware', {
        color: pal.foil,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_solar_chrome', 'metal_hardware', {
        color: '#D2DCE6',
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_solar_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.16,
        transparent: true,
        opacity: 0.22,
        depthWrite: false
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

    const matPvCells = makeCanvasDecal('mat_solar_pv_cells', (ctx2d, w, h) => {
        const grad = ctx2d.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, pal.cellBg);
        grad.addColorStop(0.5, pal.cellHi);
        grad.addColorStop(1, pal.cellBg);
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);

        const cols = 4;
        const rows = 6;
        const pad = 12;
        const cw = (w - pad * (cols + 1)) / cols;
        const ch = (h - pad * (rows + 1)) / rows;

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const x = pad + c * (cw + pad);
                const y = pad + r * (ch + pad);
                ctx2d.fillStyle = (r + c) % 2 === 0 ? '#112E63' : '#163975';
                ctx2d.fillRect(x, y, cw, ch);

                ctx2d.strokeStyle = 'rgba(186, 214, 248, 0.55)';
                ctx2d.lineWidth = 2;
                ctx2d.strokeRect(x + 1, y + 1, cw - 2, ch - 2);

                ctx2d.strokeStyle = 'rgba(218, 232, 248, 0.72)';
                ctx2d.lineWidth = 2.5;
                ctx2d.beginPath();
                ctx2d.moveTo(x + cw * 0.33, y);
                ctx2d.lineTo(x + cw * 0.33, y + ch);
                ctx2d.moveTo(x + cw * 0.67, y);
                ctx2d.lineTo(x + cw * 0.67, y + ch);
                ctx2d.stroke();

                ctx2d.fillStyle = '#D8E4F0';
                ctx2d.fillRect(x, y, 7, 7);
                ctx2d.fillRect(x + cw - 7, y, 7, 7);
                ctx2d.fillRect(x, y + ch - 7, 7, 7);
                ctx2d.fillRect(x + cw - 7, y + ch - 7, 7, 7);
            }
        }
    }, {
        width: 512,
        height: 512,
        transparent: false,
        roughness: 0.24,
        metalness: 0.32,
        dayEmissive: '#0B1D3D',
        dayEmissiveIntensity: 0.08,
        nightEmissive: '#102B5C',
        nightEmissiveIntensity: 0.22
    });

    const matBusStencil = makeCanvasDecal('mat_solar_bus_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E0A838';
        for (let i = -h; i < w; i += 28) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 14, 0);
            ctx2d.lineTo(i + 14 + h * 0.22, h * 0.22);
            ctx2d.lineTo(i + h * 0.22, h * 0.22);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PV-BUS 04', w * 0.5, h * 0.58, w - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('28V DC ARRAY', w * 0.5, h * 0.82, w - 36);
    }, {
        width: 256,
        height: 160,
        transparent: false,
        roughness: 0.42,
        metalness: 0.12,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95
    });

    const matSunDial = makeCanvasDecal('mat_solar_sun_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.moveTo(w * 0.14, h * 0.5);
        ctx2d.lineTo(w * 0.86, h * 0.5);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.58, h * 0.42, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.20,
        metalness: 0.14,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_solar_ceramic) matByName.mat_solar_ceramic.color.set(p.ceramic);
        if (matByName.mat_solar_frame) matByName.mat_solar_frame.color.set(p.frame);
        if (matByName.mat_solar_foil) matByName.mat_solar_foil.color.set(p.foil);
        if (matByName.mat_solar_base) matByName.mat_solar_base.color.set(p.base);
        if (matByName.mat_solar_beacon) {
            matByName.mat_solar_beacon.color.set(g);
            setDayEmissive(matByName.mat_solar_beacon, g, 0.30);
            setNightEmissive(matByName.mat_solar_beacon, g, 1.55);
        }
        if (matByName.mat_solar_bus_stencil) {
            setDayEmissive(matByName.mat_solar_bus_stencil, g, 0.18);
            setNightEmissive(matByName.mat_solar_bus_stencil, g, 0.95);
        }
        if (matByName.mat_solar_sun_dial) {
            setDayEmissive(matByName.mat_solar_sun_dial, g, 0.24);
            setNightEmissive(matByName.mat_solar_sun_dial, g, 1.25);
        }
    });

    // ---- 1. Static Rocket Hull Adapter Pedestal (animGroup) ----
    const basePlinth = markNamedPart(makeMesh(
        'solar_adapter_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smooth)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const boltGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.068 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`solar_clamp_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.016 * S, sz * (L.baseD * 0.39));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, L.pedestalH, 0.62 * S, 0.035 * S, 2, L.smooth, 0.90));
    const pedestal = markNamedPart(makeMesh('solar_hull_pedestal', pedGeo, matCeramic));
    pedestal.position.set(0, L.baseH + L.pedestalH * 0.5 - 0.01 * S, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0],
        [0.33 * S, 0],
        [0.33 * S, 0.045 * S],
        [0.29 * S, 0.075 * S],
        [0, 0.075 * S]
    ], 16);
    const thermalCollar = makeMesh('solar_thermal_collar', collarGeo, matFoil);
    thermalCollar.position.set(0, L.baseH + L.pedestalH - 0.025 * S, 0);
    animGroup.add(thermalCollar);
    collarGeo.dispose();

    const busPanel = makeMesh(
        'solar_bus_front_plate',
        makeRoundedBox(0.36 * S, 0.21 * S, 0.036 * S, 0.008 * S, 1, 2.5),
        matFrame
    );
    busPanel.position.set(0, L.baseH + L.pedestalH * 0.50, 0.305 * S);
    animGroup.add(busPanel);
    mountSurfaceDecal('solar_bus_stencil_decal', busPanel, matBusStencil, [0.31 * S, 0.17 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const louverGeo = makeRoundedBox(0.46 * S, 0.028 * S, 0.055 * S, 0.006 * S, 1, 2.6);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`solar_rear_radiator_${i + 1}`, louverGeo, matFrame);
        fin.position.set(0, L.baseH + 0.09 * S + i * 0.08 * S, -0.315 * S);
        animGroup.add(fin);
    }
    louverGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.065 * S, 0],
        [0.125 * S, 0],
        [0.125 * S, 0.032 * S],
        [0.092 * S, 0.032 * S],
        [0.092 * S, 0.145 * S],
        [0.065 * S, 0.145 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`solar_umbilical_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.33 * S, L.baseH + L.pedestalH * 0.48, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 2. Sun-Tracking Azimuth Slew Drive (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 1.5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(18, L.rSlew, L.rSlew * 0.84, 0.48),
        0.075 * S,
        0.010 * S,
        { axis: 'y', bevelSegments: 1 }
    ));
    const slewGear = markNamedPart(makeMesh('solar_slew_ring_gear', slewGearGeo, matFoil));
    slewGear.position.set(0, 0.036 * S, 0);
    turretYawPivot.add(slewGear);
    slewGearGeo.dispose();

    const drumGeo = makeLatheProfile([
        [0, 0.06 * S],
        [L.rDrum, 0.06 * S],
        [L.rDrum, 0.19 * S],
        [L.rDrum * 0.84, 0.22 * S],
        [0, 0.22 * S]
    ], 16);
    const driveDrum = markNamedPart(makeMesh('solar_drive_drum', drumGeo, matCeramic));
    turretYawPivot.add(driveDrum);
    drumGeo.dispose();

    const yokeBase = makeMesh(
        'solar_yoke_saddle',
        bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2.25, 0.095 * S, 0.28 * S, 0.022 * S, 2, L.smooth)),
        matFrame
    );
    yokeBase.position.set(0, 0.22 * S, 0);
    turretYawPivot.add(yokeBase);

    const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.24 * S, 0.19 * S, 0.018 * S, 2, L.smooth, 0.86));
    for (const sgn of [-1, 1]) {
        const arm = makeMesh(`solar_yoke_arm_${sgn > 0 ? 'l' : 'r'}`, yokeArmGeo, matCeramic);
        arm.position.set(sgn * L.yokeHalfW, 0.31 * S, 0);
        turretYawPivot.add(arm);

        const capGeo = makeLatheProfile([[0, -0.02 * S], [0.062 * S, -0.02 * S], [0.062 * S, 0.028 * S], [0, 0.028 * S]], 12);
        const cap = makeMesh(`solar_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matChrome);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfW + 0.042 * S), L.axleLocalY, 0);
        turretYawPivot.add(cap);
        capGeo.dispose();
    }
    yokeArmGeo.dispose();

    const battPack = makeMesh(
        'solar_yoke_battery_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.16 * S, 0.14 * S, 0.02 * S, 2, L.smooth)),
        matFrame
    );
    battPack.position.set(0, 0.22 * S, -0.175 * S);
    turretYawPivot.add(battPack);

    const battCellGeo = makeLatheProfile([[0, -0.055 * S], [0.042 * S, -0.055 * S], [0.042 * S, 0.055 * S], [0, 0.055 * S]], 10);
    for (const sx of [-1, 1]) {
        const cell = makeMesh(`solar_capacitor_cell_${sx > 0 ? 'l' : 'r'}`, battCellGeo, matFoil);
        cell.position.set(sx * 0.095 * S, 0.22 * S, -0.245 * S);
        turretYawPivot.add(cell);
    }
    battCellGeo.dispose();

    // ---- 3. Beta-Gimbal Elevation Pitch Rotor (rotor_pivot) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0, L.axleLocalY, 0], {
        role: 'beta_gimbal_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-75, 75] }
    }));

    const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_offset', { rot: [-0.26, 0, 0], pos: [0, 0, 0] });

    const axleShaftGeo = makeLatheProfile([
        [0, -L.rootSpanX],
        [L.rHub, -L.rootSpanX],
        [L.rHub, L.rootSpanX],
        [0, L.rootSpanX]
    ], 14);
    axleShaftGeo.rotateZ(-Math.PI * 0.5);
    const axleShaft = markNamedPart(makeMesh('solar_central_boom_axle', axleShaftGeo, matFrame));
    rotorOffset.add(axleShaft);
    axleShaftGeo.dispose();

    const centerHub = markNamedPart(makeMesh(
        'solar_gimbal_core_hub',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.22 * S, 0.22 * S, 0.032 * S, 2, L.smooth)),
        matCeramic
    ));
    rotorOffset.add(centerHub);

    const statusStrip = makeMesh(
        'solar_hub_status_strip',
        makeRoundedBox(0.14 * S, 0.032 * S, 0.028 * S, 0.008 * S, 1, 2.5),
        matGlow,
        false
    );
    statusStrip.position.set(0, 0.055 * S, 0.106 * S);
    rotorOffset.add(statusStrip);

    // ---- 4. Optional Asymmetric Sun-Tracker Telemetry Pod (hasTelemetryPod) ----
    if (hasTelemetryPod) {
        const podMast = makeStrutBetween(
            'solar_telemetry_mast',
            [0.095 * S, 0.08 * S, -0.02 * S],
            [0.14 * S, 0.25 * S, -0.02 * S],
            0.026 * S,
            matFrame,
            { parent: rotorOffset }
        );
        void podMast;

        const podBody = markNamedPart(makeMesh(
            'solar_telemetry_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.16 * S, 0.18 * S, 0.024 * S, 2, L.smooth)),
            matCeramic
        ));
        podBody.position.set(0.14 * S, 0.31 * S, -0.02 * S);
        rotorOffset.add(podBody);

        const opticConeGeo = makeLatheProfile([
            [0, 0],
            [0.058 * S, 0],
            [0.068 * S, 0.048 * S],
            [0, 0.048 * S]
        ], 14);
        opticConeGeo.rotateX(Math.PI * 0.5);
        const opticHood = makeMesh('solar_sun_sensor_hood', opticConeGeo, matFrame);
        opticHood.position.set(0.14 * S, 0.31 * S, 0.065 * S);
        rotorOffset.add(opticHood);
        opticConeGeo.dispose();

        mountSurfaceDecal('solar_sun_sensor_dial', opticHood, matSunDial, [0.105 * S, 0.105 * S], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: rotorOffset
        });

        const antennaGeo = makeTaperedTube(
            [
                [0.21 * S, 0.37 * S, -0.06 * S],
                [0.23 * S, 0.54 * S, -0.09 * S],
                [0.24 * S, 0.72 * S, -0.11 * S]
            ],
            [0.015 * S, 0.009 * S, 0.005 * S],
            8,
            8
        );
        const antenna = makeMesh('solar_telemetry_antenna', antennaGeo, matChrome);
        rotorOffset.add(antenna);
        antennaGeo.dispose();

        const beaconOrb = makeMesh('solar_telemetry_beacon', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
        beaconOrb.position.set(0.14 * S, 0.415 * S, -0.02 * S);
        rotorOffset.add(beaconOrb);
    }

    // ---- 5. Dual Articulated Accordion-Folding Solar Wings ----
    const foldRatio = 1.0 - L.deployAmount;
    const rootFoldRad = foldRatio * 0.92;
    const outerFoldRad = foldRatio * 1.48;

    const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.panelW,
        L.panelH,
        L.panelT,
        0.032 * S,
        0.012 * S,
        0.006 * S,
        { face: '+z' }
    ));
    const glassGeo = makeRoundedBox(L.panelW - 0.072 * S, L.panelH - 0.072 * S, 0.006 * S, 0.002 * S, 1, 2.5);
    const backFoilGeo = makeRoundedBox(L.panelW - 0.056 * S, L.panelH - 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.5);
    const backRibGeo = makeRoundedBox(L.panelW - 0.024 * S, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    const knuckleGeo = makeLatheProfile([
        [0, -0.042 * S],
        [L.rPin, -0.042 * S],
        [L.rPin, 0.042 * S],
        [0, 0.042 * S]
    ], 10);

    const wingOffsets = { l: null, r: null };

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        const wingRootPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, rotorOffset, [sgn * L.rootSpanX, 0, 0], {
            role: 'wing_deploy_hinge',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-85, 85] }
        }));

        const wingRootOffset = makeOffsetGroup(wingRootPivot, `wing_${side}_offset`, {
            rot: [0, -sgn * rootFoldRad, 0],
            pos: [0, 0, 0]
        });
        wingOffsets[side] = wingRootOffset;

        const rootBracket = makeMesh(
            `solar_wing_yoke_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.34 * S, 0.095 * S, 0.014 * S, 2, L.smooth)),
            matFrame
        );
        rootBracket.position.set(sgn * 0.025 * S, 0, 0);
        wingRootOffset.add(rootBracket);

        const buildPanelBay = (hostGroup, bayIndex, xStart) => {
            const centerX = xStart + sgn * (L.panelW * 0.5);
            const panelFrame = makeMesh(`solar_panel_${side}_${bayIndex}`, frameGeo, matFrame);
            panelFrame.position.set(centerX, 0, 0);
            hostGroup.add(panelFrame);

            mountSurfaceDecal(`solar_pv_decal_${side}_${bayIndex}`, panelFrame, matPvCells, [L.panelW - 0.072 * S, L.panelH - 0.072 * S], {
                face: '+z',
                insideRecess: true,
                recessDepth: 0.012 * S,
                surfaceOffset: 0.0035 * S,
                parent: hostGroup
            });

            const coverGlass = makeMesh(`solar_glass_${side}_${bayIndex}`, glassGeo, matGlass, false);
            coverGlass.position.set(centerX, 0, L.panelT * 0.5 - 0.003 * S);
            hostGroup.add(coverGlass);

            const backFoil = makeMesh(`solar_back_foil_${side}_${bayIndex}`, backFoilGeo, matFoil);
            backFoil.position.set(centerX, 0, -(L.panelT * 0.5 + 0.004 * S));
            hostGroup.add(backFoil);

            for (const ry of [-0.21 * S, 0.21 * S]) {
                const rib = makeMesh(`solar_back_rib_${side}_${bayIndex}_${ry > 0 ? 't' : 'b'}`, backRibGeo, matCeramic);
                rib.position.set(centerX, ry, -(L.panelT * 0.5 + 0.012 * S));
                hostGroup.add(rib);
            }

            for (const hy of [-0.24 * S, 0.24 * S]) {
                const knuckle = makeMesh(`solar_hinge_knuckle_${side}_${bayIndex}_${hy > 0 ? 't' : 'b'}`, knuckleGeo, matChrome);
                knuckle.position.set(xStart - sgn * (L.panelGap * 0.5), hy, 0);
                hostGroup.add(knuckle);
            }
        };

        let cursorX = sgn * (0.055 * S + L.panelGap);
        for (let b = 1; b <= L.innerCount; b++) {
            buildPanelBay(wingRootOffset, b, cursorX);
            cursorX += sgn * (L.panelW + L.panelGap);
        }

        const innerEndX = cursorX - sgn * (L.panelGap * 0.5);
        const wingOuterPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_outer_pivot`, wingRootOffset, [innerEndX, 0, 0], {
            role: 'wing_accordion_hinge',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-120, 120] }
        }));

        const wingOuterOffset = makeOffsetGroup(wingOuterPivot, `wing_${side}_outer_offset`, {
            rot: [0, sgn * outerFoldRad, 0],
            pos: [0, 0, 0]
        });

        let outerCursorX = sgn * (L.panelGap * 0.5);
        for (let b = L.innerCount + 1; b <= L.panelCount; b++) {
            buildPanelBay(wingOuterOffset, b, outerCursorX);
            outerCursorX += sgn * (L.panelW + L.panelGap);
        }

        const tipCapX = outerCursorX - sgn * (L.panelGap * 0.5) + sgn * 0.016 * S;
        const tipCap = makeMesh(
            `solar_wing_tip_cap_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.panelH * 0.92, 0.048 * S, 0.010 * S, 1, 2.5)),
            matCeramic
        );
        tipCap.position.set(tipCapX, 0, 0);
        wingOuterOffset.add(tipCap);

        const tipLed = makeMesh(
            `solar_wing_tip_led_${side}`,
            new THREE.SphereGeometry(0.022 * S, 8, 6),
            matGlow,
            false
        );
        tipLed.position.set(tipCapX + sgn * 0.018 * S, L.panelH * 0.36, 0);
        wingOuterOffset.add(tipLed);

        buildTelescopingPiston(
            `solar_deploy_piston_${side}`,
            rotorOffset,
            [sgn * 0.13 * S, -0.08 * S, -0.095 * S],
            wingRootOffset,
            [sgn * 0.24 * S, -0.18 * S, -0.028 * S],
            [0.022 * S, 0.013 * S],
            { cylinder: matFrame, chrome: matChrome },
            { maxStrokeRatio: 1.85 }
        );
    }

    frameGeo.dispose();
    glassGeo.dispose();
    backFoilGeo.dispose();
    backRibGeo.dispose();
    knuckleGeo.dispose();

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-0.475 * S, L.baseH + L.pedestalH * 0.48, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.475 * S, L.baseH + L.pedestalH * 0.48, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, pedestal, driveDrum], { name: 'col_solar_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(wingOffsets.l, { name: 'col_solar_wing_l', type: 'box', parentNode: wingOffsets.l, layer: 'mechanism' });
    addAutoCollider(wingOffsets.r, { name: 'col_solar_wing_r', type: 'box', parentNode: wingOffsets.r, layer: 'mechanism' });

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