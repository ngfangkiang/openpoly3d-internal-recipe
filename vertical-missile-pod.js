// Asset: vertical_missile_pod | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Slewing armored vertical launch missile pod with recessed silo bay, hinged blast hatches, telescoping pistons, and rotating radar scanner.

export const meta = {
    id: 'vertical_missile_pod',
    name: 'Vertical Missile Pod',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'hatch_open'],
    sceneTags: ['missile', 'pod', 'vls', 'launcher', 'scifi', 'space', 'machinery', 'turret'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_slate', options: ['orbital_slate', 'vanguard_olive', 'arctic_interceptor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cellGrid: { type: 'select', group: 'structure', default: '2x2', options: ['2x2', '2x3'] },
        hasRadarMast: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.65, min: 0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital 4-Cell Pod',
            values: { colorway: 'orbital_slate', accentColor: '', cellGrid: '2x2', hasRadarMast: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sealed Compact Pod',
            values: { colorway: 'arctic_interceptor', accentColor: '', cellGrid: '2x2', hasRadarMast: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 6-Cell Battery',
            values: { colorway: 'vanguard_olive', accentColor: '', cellGrid: '2x3', hasRadarMast: true, openAmount: 0.9, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Launch Ready',
            values: { colorway: 'orbital_slate', accentColor: '#00E5FF', cellGrid: '2x3', hasRadarMast: true, openAmount: 1.0, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Low-Profile 6-Cell',
            values: { colorway: 'vanguard_olive', accentColor: '#FF9E2C', cellGrid: '2x3', hasRadarMast: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_radar_array', 'sci_fi_ammo_crate', 'heavy_power_generator', 'deck_blast_deflector'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_slate', 'vanguard_olive', 'arctic_interceptor'], 'orbital_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cellGrid = pick(options.cellGrid, ['2x2', '2x3'], '2x2');
    const hasRadarMast = options.hasRadarMast !== undefined ? Boolean(options.hasRadarMast) : true;
    const openAmount = clamp(options.openAmount, 0, 1, 0.65);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cellGrid, hasRadarMast, openAmount, nightMode, scale: S });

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
        orbital_slate: {
            armor: '#4A5568',
            frame: '#2D3440',
            machined: '#B8C4D0',
            base: '#242933',
            hazard: '#D4A24C',
            warhead: '#C93B4B',
            glow: '#00E5FF'
        },
        vanguard_olive: {
            armor: '#4B5D4A',
            frame: '#2E342D',
            machined: '#A9B4A6',
            base: '#232824',
            hazard: '#E09F3E',
            warhead: '#D95D39',
            glow: '#FF9E2C'
        },
        arctic_interceptor: {
            armor: '#CBD5E1',
            frame: '#3B4454',
            machined: '#DCE4EC',
            base: '#2A303C',
            hazard: '#2F6FD6',
            warhead: '#C93B4B',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rows = cellGrid === '2x3' ? 3 : 2;
    const cols = 2;
    const cellPitch = 0.40 * S;
    const podW = (cols * cellPitch + 0.30 * S);
    const podD = (rows * cellPitch + 0.30 * S);
    const baseH = 0.22 * S;
    const slewH = 0.14 * S;
    const slewY = baseH + slewH;
    const lowerH = 0.62 * S;
    const bayH = 0.56 * S;
    const bayTopY = lowerH + bayH - 0.02 * S;
    const maxOpenRad = (96 * Math.PI) / 180;
    const openRad = openAmount * maxOpenRad;

    const L = strictLayout({
        S,
        rows,
        cols,
        cellPitch,
        baseW: Math.max(1.38 * S, podW + 0.32 * S),
        baseH,
        baseD: Math.max(1.38 * S, podD + 0.26 * S),
        slewH,
        slewY,
        rSlew: 0.48 * S,
        podW,
        podD,
        lowerH,
        bayH,
        bayTopY,
        wallT: 0.11 * S,
        hatchW: podW * 0.5 - 0.028 * S,
        hatchH: 0.068 * S,
        hatchD: podD - 0.08 * S,
        rCell: 0.155 * S,
        rWarhead: 0.105 * S,
        rFlange: 0.14 * S,
        rGauge: 0.115 * S,
        rBeacon: 0.052 * S,
        rRadar: 0.24 * S,
        portX: Math.max(1.38 * S, podW + 0.32 * S) * 0.5 + 0.08 * S,
        portY: baseH * 0.58,
        openRad,
        smooth: roleProfile.smoothness || 2.4
    });

    const matBase = makeMat('mat_pod_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_pod_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.42,
        metalness: 0.34,
        hdrMetalness: 0.70,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_pod_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.56,
        metalness: 0.44,
        hdrMetalness: 0.78,
        microKind: 'metal'
    });
    const matMachined = makeMat('mat_pod_machined', 'metal_hardware', {
        color: pal.machined,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_pod_rotor', 'metal_hardware', {
        color: pal.machined,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matHazard = makeMat('mat_pod_hazard', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.48,
        metalness: 0.18
    });
    const matWarhead = makeMat('mat_pod_warhead', 'cloth_accent', {
        color: pal.warhead,
        roughness: 0.36,
        metalness: 0.24,
        hdrMetalness: 0.52
    });
    const matGlass = makeMat('mat_pod_optic', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.74,
        depthWrite: false
    });
    const matGlow = makeMat('mat_pod_beacon', 'emissive_core', {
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

    const matScreen = makeCanvasDecal('mat_pod_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText(`VLS-${L.rows * L.cols} READY`, 28, 56, w - 56);
        const boxW = 48;
        const boxH = 38;
        for (let r = 0; r < L.rows; r++) {
            for (let c = 0; c < L.cols; c++) {
                const bx = 34 + c * 68;
                const by = 82 + r * 50;
                ctx2d.fillStyle = openAmount > 0.2 ? '#3FB950' : '#D4A24C';
                ctx2d.fillRect(bx, by, boxW, boxH);
                ctx2d.strokeStyle = '#DCE4EC';
                ctx2d.lineWidth = 3;
                ctx2d.strokeRect(bx, by, boxW, boxH);
            }
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText(openAmount > 0.2 ? 'HATCH: OPEN' : 'HATCH: LOCK', 210, 128, w - 230);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillText('PRESS: 98%', 210, 174, w - 230);
    }, {
        width: 512,
        height: 256,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_pod_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, -0.5, 0.8);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15
    });

    const matStencil = makeCanvasDecal('mat_pod_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(16, 20, w - 32, h - 40);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 20);
            ctx2d.lineTo(i * 48 + 24, 20);
            ctx2d.lineTo(i * 48 + 4, 48);
            ctx2d.lineTo(i * 48 - 20, 48);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('VLS BLAST ZONE', 34, 108, w - 68);
    }, { width: 512, height: 140, roughness: 0.55, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pod_armor) matByName.mat_pod_armor.color.set(p.armor);
        if (matByName.mat_pod_frame) matByName.mat_pod_frame.color.set(p.frame);
        if (matByName.mat_pod_machined) matByName.mat_pod_machined.color.set(p.machined);
        if (matByName.mat_pod_rotor) matByName.mat_pod_rotor.color.set(p.machined);
        if (matByName.mat_pod_hazard) matByName.mat_pod_hazard.color.set(p.hazard);
        if (matByName.mat_pod_warhead) matByName.mat_pod_warhead.color.set(p.warhead);
        if (matByName.mat_pod_beacon) {
            matByName.mat_pod_beacon.color.set(g);
            setDayEmissive(matByName.mat_pod_beacon, g, 0.30);
            setNightEmissive(matByName.mat_pod_beacon, g, 1.55);
        }
        if (matByName.mat_pod_telemetry) {
            setDayEmissive(matByName.mat_pod_telemetry, g, 0.28);
            setNightEmissive(matByName.mat_pod_telemetry, g, 1.35);
        }
    });

    // ---- 1. Stationary Armored Pedestal, Outrigger Feet, Slew Ring & Deck Pipe Ports ----
    const basePlinth = markNamedPart(makeMesh(
        'pod_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, L.smooth)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const footGeo = makeRoundedBox(0.28 * S, 0.12 * S, 0.28 * S, 0.022 * S, 2, 2.4);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.03 * S], [0.024 * S, 0.042 * S], [0, 0.042 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`pod_outrigger_foot_${tag}`, footGeo, matFrame);
            foot.position.set(sx * (L.baseW * 0.44), 0.06 * S, sz * (L.baseD * 0.44));
            animGroup.add(foot);
            const bolt = makeMesh(`pod_anchor_bolt_${tag}`, boltGeo, matMachined);
            bolt.position.set(sx * (L.baseW * 0.46), 0.115 * S, sz * (L.baseD * 0.46));
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    const slewGeo = makeLatheProfile([
        [0, 0],
        [L.rSlew * 1.12, 0],
        [L.rSlew * 1.12, 0.045 * S],
        [L.rSlew * 1.02, 0.055 * S],
        [L.rSlew * 1.02, L.slewH - 0.02 * S],
        [L.rSlew * 0.94, L.slewH],
        [0, L.slewH]
    ], 20);
    const slewRing = markNamedPart(makeMesh('pod_slew_ring', bakeConvexEdgeHighlight(slewGeo), matFrame));
    slewRing.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(slewRing);
    slewGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [L.rFlange, 0],
        [L.rFlange, 0.035 * S],
        [L.rFlange * 0.72, 0.04 * S],
        [L.rFlange * 0.72, 0.14 * S],
        [L.rFlange * 0.56, 0.14 * S],
        [0, 0.14 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`pod_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMachined);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.baseW * 0.5 - 0.04 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 2. Slewing Vertical Launch Pod Assembly (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const lowerChassis = markNamedPart(makeMesh(
        'pod_lower_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.lowerH, L.podD, 0.045 * S, 2, L.smooth)),
        matArmor
    ));
    lowerChassis.position.set(0, L.lowerH * 0.5 - 0.02 * S, 0);
    turretYaw.add(lowerChassis);

    const upperBay = markNamedPart(makeMesh(
        'pod_upper_launch_bay',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.podW, L.bayH, L.podD, L.wallT, L.bayH - 0.08 * S, 0.018 * S, { upAxis: '+y' })),
        matArmor
    ));
    upperBay.position.set(0, L.lowerH + L.bayH * 0.5 - 0.035 * S, 0);
    turretYaw.add(upperBay);

    // Side armored cheek plates (stepped proud for zero Z-fighting)
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.lowerH * 0.72, L.podD * 0.76, 0.014 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`pod_side_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sgn * (L.podW * 0.5 + 0.018 * S), L.lowerH * 0.52, 0);
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    // Front armored telemetry housing + screen decal + hazard bumper
    const frontConsole = markNamedPart(makeMesh(
        'pod_front_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.34 * S, 0.11 * S, 0.018 * S, 2, 2.5)),
        matFrame
    ));
    frontConsole.position.set(0, L.lowerH * 0.56, L.podD * 0.5 + 0.036 * S);
    turretYaw.add(frontConsole);
    mountSurfaceDecal('pod_telemetry_screen', frontConsole, matScreen, [0.44 * S, 0.22 * S], {
        face: '+z',
        surfaceOffset: 0.005 * S,
        parent: turretYaw
    });

    const frontBumper = makeMesh(
        'pod_front_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.86, 0.11 * S, 0.09 * S, 0.016 * S, 2, 2.5)),
        matHazard
    );
    frontBumper.position.set(0, 0.11 * S, L.podD * 0.5 + 0.03 * S);
    turretYaw.add(frontBumper);
    mountSurfaceDecal('pod_front_stencil', upperBay, matStencil, [L.podW * 0.76, 0.18 * S], {
        face: '+z',
        offsetUV: [0, 0.04 * S],
        surfaceOffset: 0.005 * S,
        parent: turretYaw
    });

    // Rear exhaust-gas blast plenum, louvers, coolant pipes, and circular pressure gauge (back_34 detail)
    const exhaustPlenum = markNamedPart(makeMesh(
        'pod_rear_exhaust_plenum',
        bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.64, L.lowerH + L.bayH * 0.52, 0.16 * S, 0.024 * S, 2, 2.5)),
        matFrame
    ));
    exhaustPlenum.position.set(0, (L.lowerH + L.bayH * 0.52) * 0.5, -(L.podD * 0.5 + 0.06 * S));
    turretYaw.add(exhaustPlenum);

    const louverGeo = makeRoundedBox(L.podW * 0.50, 0.032 * S, 0.075 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 5; i++) {
        const louver = makeMesh(`pod_exhaust_louver_${i + 1}`, louverGeo, matHazard);
        louver.position.set(0, 0.22 * S + i * 0.135 * S, -(L.podD * 0.5 + 0.145 * S));
        louver.rotation.x = 0.34;
        turretYaw.add(louver);
    }
    louverGeo.dispose();

    const gaugeDialGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge, 0],
        [L.rGauge, 0.045 * S],
        [L.rGauge * 0.88, 0.052 * S],
        [0, 0.052 * S]
    ], 16);
    gaugeDialGeo.rotateX(-Math.PI * 0.5);
    const gaugeHousing = makeMesh('pod_rear_gauge_housing', gaugeDialGeo, matMachined);
    gaugeHousing.position.set(L.podW * 0.38, L.lowerH * 0.65, -(L.podD * 0.5 + 0.015 * S));
    turretYaw.add(gaugeHousing);
    gaugeDialGeo.dispose();
    mountSurfaceDecal('pod_rear_gauge_dial', gaugeHousing, matGauge, [L.rGauge * 1.62, L.rGauge * 1.62], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: turretYaw
    });

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `pod_rear_coolant_pipe_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.podW * 0.36), 0.14 * S, -(L.podD * 0.5 + 0.05 * S)],
            [sgn * (L.podW * 0.36), L.lowerH + 0.26 * S, -(L.podD * 0.5 + 0.05 * S)],
            [0.028 * S, 0.028 * S],
            matMachined,
            { embed: 0.02 * S, radialSeg: 8, parent: turretYaw }
        );
    }

    // ---- 3. Vertical Launch Silo Tubes & Stylized Interceptor Missiles ----
    const tubeH = L.bayH - 0.06 * S;
    const tubeGeo = makeLatheProfile([
        [0, 0],
        [L.rCell, 0],
        [L.rCell, tubeH - 0.03 * S],
        [L.rCell * 1.07, tubeH - 0.015 * S],
        [L.rCell * 1.07, tubeH],
        [L.rCell * 0.88, tubeH],
        [L.rCell * 0.88, 0.06 * S],
        [0, 0.06 * S]
    ], 16);
    const missileBodyGeo = makeLatheProfile([
        [0, 0],
        [L.rWarhead, 0],
        [L.rWarhead, tubeH * 0.62],
        [L.rWarhead * 0.92, tubeH * 0.72],
        [L.rWarhead * 0.55, tubeH * 0.88],
        [L.rWarhead * 0.18, tubeH * 0.98],
        [0, tubeH * 1.01]
    ], 14);
    const finGeo = makeBeveledExtrude([[0, 0], [0.048 * S, 0], [0.034 * S, 0.11 * S], [0, 0.14 * S]], 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });

    const bayFloorY = L.lowerH + 0.045 * S;
    let cellIdx = 0;
    for (let r = 0; r < L.rows; r++) {
        const cz = (r - (L.rows - 1) * 0.5) * L.cellPitch;
        for (let c = 0; c < L.cols; c++) {
            cellIdx++;
            const cx = (c - (L.cols - 1) * 0.5) * L.cellPitch;
            const tube = makeMesh(`pod_silo_tube_${cellIdx}`, tubeGeo, matFrame);
            tube.position.set(cx, bayFloorY, cz);
            turretYaw.add(tube);

            const missile = makeMesh(`pod_missile_${cellIdx}`, missileBodyGeo, matWarhead);
            missile.position.set(cx, bayFloorY + 0.04 * S, cz);
            turretYaw.add(missile);

            for (let f = 0; f < 4; f++) {
                const ang = (f * Math.PI) * 0.5 + Math.PI * 0.25;
                const fin = makeMesh(`pod_missile_${cellIdx}_fin_${f + 1}`, finGeo, matMachined);
                fin.position.set(cx + Math.cos(ang) * (L.rWarhead * 0.82), bayFloorY + 0.14 * S, cz + Math.sin(ang) * (L.rWarhead * 0.82));
                fin.rotation.y = -ang;
                turretYaw.add(fin);
            }
        }
    }
    tubeGeo.dispose();
    missileBodyGeo.dispose();
    finGeo.dispose();

    // ---- 4. Twin Hinged Armored Blast Hatches + Coupled Telescoping Pistons ----
    const hatchPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.hatchH, L.hatchD, 0.016 * S, 2, 2.4));
    const ribGeo = makeRoundedBox(L.hatchW * 0.78, 0.024 * S, 0.045 * S, 0.006 * S, 1, 2.5);
    const knuckleGeo = makeLatheProfile([[0, -0.045 * S], [0.036 * S, -0.045 * S], [0.036 * S, 0.045 * S], [0, 0.045 * S]], 10);
    knuckleGeo.rotateX(Math.PI * 0.5);

    const hatchOffsets = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingeX = sgn * (L.podW * 0.5 - 0.02 * S);
        const hPivot = markNamedPart(mountPivotAtLocal(`hatch_${side}_pivot`, turretYaw, [hingeX, L.bayTopY, 0], {
            role: 'lid_hinge',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: side === 'l' ? [-110, 0] : [0, 110] },
            defaultOpenRatio: openAmount
        }));

        const hOffset = makeOffsetGroup(hPivot, `hatch_${side}_offset`, { rot: [0, 0, -sgn * L.openRad] });
        hatchOffsets[side] = hOffset;

        const panel = markNamedPart(makeMesh(`pod_blast_hatch_${side}`, hatchPanelGeo, matArmor));
        panel.position.set(-sgn * (L.hatchW * 0.5), L.hatchH * 0.5, 0);
        hOffset.add(panel);

        for (let b = 0; b < 3; b++) {
            const bz = (b - 1) * (L.hatchD * 0.34);
            const rib = makeMesh(`pod_hatch_${side}_rib_${b + 1}`, ribGeo, matFrame);
            rib.position.set(-sgn * (L.hatchW * 0.5), L.hatchH + 0.008 * S, bz);
            hOffset.add(rib);

            const knuckle = makeMesh(`pod_hatch_${side}_hinge_${b + 1}`, knuckleGeo, matMachined);
            knuckle.position.set(0, 0.015 * S, bz);
            turretYaw.add(knuckle);
        }

        // Front-mounted telescoping hydraulic piston coupling pod side lug to hatch front lug
        const lugZ = L.podD * 0.5 + 0.025 * S;
        const lugBracket = makeMesh(`pod_piston_lug_${side}`, makeRoundedBox(0.06 * S, 0.07 * S, 0.06 * S, 0.01 * S, 1, 2.5), matFrame);
        lugBracket.position.set(sgn * (L.podW * 0.5 - 0.04 * S), L.bayTopY - 0.26 * S, lugZ);
        turretYaw.add(lugBracket);

        buildTelescopingPiston(
            `hatch_piston_${side}`,
            turretYaw,
            [sgn * (L.podW * 0.5 - 0.04 * S), L.bayTopY - 0.26 * S, lugZ],
            hOffset,
            [-sgn * 0.16 * S, L.hatchH * 0.5, L.hatchD * 0.5 + 0.01 * S],
            [0.024 * S, 0.014 * S],
            { cylinder: matFrame, rod: matMachined },
            { embed: 0.014 * S, maxStrokeRatio: 1.9 }
        );
    }
    hatchPanelGeo.dispose();
    ribGeo.dispose();
    knuckleGeo.dispose();

    // ---- 5. Localized Status Beacons (<= 10% Emissive Accent Budget) ----
    const beaconBaseGeo = makeLatheProfile([[0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.18, 0.032 * S], [L.rBeacon * 0.9, 0.048 * S], [0, 0.048 * S]], 10);
    const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 10, 8);
    for (const sgn of [-1, 1]) {
        const bBase = makeMesh(`pod_beacon_base_${sgn > 0 ? 'l' : 'r'}`, beaconBaseGeo, matFrame);
        bBase.position.set(sgn * (L.podW * 0.40), L.bayTopY - 0.01 * S, L.podD * 0.44);
        const bDome = makeMesh(`pod_status_beacon_${sgn > 0 ? 'l' : 'r'}`, beaconDomeGeo, matGlow, false);
        bDome.position.set(sgn * (L.podW * 0.40), L.bayTopY + 0.055 * S, L.podD * 0.44);
        turretYaw.add(bBase, bDome);
    }
    beaconBaseGeo.dispose();
    beaconDomeGeo.dispose();

    // ---- 6. Asymmetric Side Telemetry Box & Optional Rotating Targeting Radar Mast ----
    const sideBox = markNamedPart(makeMesh(
        'pod_side_telemetry_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.42 * S, 0.34 * S, 0.02 * S, 2, 2.5)),
        matFrame
    ));
    sideBox.position.set(-(L.podW * 0.5 + 0.075 * S), L.lowerH * 0.72, -L.podD * 0.16);
    turretYaw.add(sideBox);

    let radarMastMesh = null;
    if (hasRadarMast) {
        const mastBaseX = -(L.podW * 0.5 + 0.095 * S);
        const mastBaseZ = -L.podD * 0.22;
        const mastTopY = L.bayTopY + 0.42 * S;
        radarMastMesh = markNamedPart(makeStrutBetween(
            'pod_radar_mast_post',
            [mastBaseX, L.lowerH * 0.78, mastBaseZ],
            [mastBaseX, mastTopY, mastBaseZ],
            [0.052 * S, 0.042 * S],
            matFrame,
            { embed: 0.025 * S, radialSeg: 10, parent: turretYaw }
        ));

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [mastBaseX, mastTopY + 0.02 * S, mastBaseZ], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const radarHubGeo = makeLatheProfile([[0, -0.02 * S], [0.075 * S, -0.02 * S], [0.075 * S, 0.08 * S], [0, 0.08 * S]], 12);
        rotorPivot.add(makeMesh('pod_radar_hub', radarHubGeo, matRotor));
        radarHubGeo.dispose();

        const radarBar = markNamedPart(makeMesh(
            'pod_radar_array_bar',
            bakeConvexEdgeHighlight(makeRoundedBox(L.rRadar * 2.1, 0.095 * S, 0.065 * S, 0.016 * S, 2, 2.5)),
            matRotor
        ));
        radarBar.position.set(0, 0.09 * S, 0);
        rotorPivot.add(radarBar);

        const opticLens = makeMesh('pod_radar_optic_lens', makeRoundedBox(L.rRadar * 1.4, 0.045 * S, 0.024 * S, 0.008 * S, 1, 2.5), matGlass, false);
        opticLens.position.set(0, 0.09 * S, 0.032 * S);
        rotorPivot.add(opticLens);

        const tipBeacon = makeMesh('pod_radar_tip_beacon', new THREE.SphereGeometry(0.028 * S, 8, 6), matGlow, false);
        tipBeacon.position.set(0, 0.155 * S, 0);
        rotorPivot.add(tipBeacon);
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', turretYaw, [0, L.bayTopY + 0.06 * S, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(basePlinth, { name: 'col_pod_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([lowerChassis, upperBay, exhaustPlenum], { name: 'col_pod_hull', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(hatchOffsets.l, { name: 'col_hatch_l', type: 'box', parentNode: hatchOffsets.l, layer: 'mechanism' });
    addAutoCollider(hatchOffsets.r, { name: 'col_hatch_r', type: 'box', parentNode: hatchOffsets.r, layer: 'mechanism' });
    if (radarMastMesh) {
        addAutoCollider(radarMastMesh, { name: 'col_radar_mast', type: 'capsule', parentNode: turretYaw, layer: 'mechanism' });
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