// Asset: repair_drone_station | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Autonomous repair drone docking pad, concentric alignment turntable, hydraulic multi-link repair arm & telemetry console.

export const meta = {
    id: 'repair_drone_station',
    name: 'Repair Drone Station',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'drone_dock', 'repair_arm', 'pipe_ports'],
    sceneTags: ['repair', 'drone', 'station', 'dock', 'robotics', 'factory', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_amber', options: ['industrial_amber', 'orbital_white', 'cyber_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasDiagnosticConsole: { type: 'boolean', group: 'structure', default: true },
        hasDockedDrone: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Industrial Amber Bay',
            values: { colorway: 'industrial_amber', accentColor: '', armReach: 1.0, hasDiagnosticConsole: true, hasDockedDrone: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Empty Pad',
            values: { colorway: 'cyber_slate', accentColor: '', armReach: 0.85, hasDiagnosticConsole: false, hasDockedDrone: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Orbital Heavy Dock',
            values: { colorway: 'orbital_white', accentColor: '', armReach: 1.20, hasDiagnosticConsole: true, hasDockedDrone: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Repair',
            values: { colorway: 'industrial_amber', accentColor: '#00E5FF', armReach: 1.05, hasDiagnosticConsole: true, hasDockedDrone: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Streamlined Field Dock',
            values: { colorway: 'orbital_white', accentColor: '#FF9E2C', armReach: 1.10, hasDiagnosticConsole: false, hasDockedDrone: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['autonomous_repair_drone', 'industrial_welding_gantry', 'factory_power_conduit', 'mobile_tool_caddy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_amber', 'orbital_white', 'cyber_slate'], 'industrial_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armReach = clamp(options.armReach, 0.82, 1.22, 1.0);
    const hasDiagnosticConsole = options.hasDiagnosticConsole !== undefined ? Boolean(options.hasDiagnosticConsole) : true;
    const hasDockedDrone = options.hasDockedDrone !== undefined ? Boolean(options.hasDockedDrone) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armReach, hasDiagnosticConsole, hasDockedDrone, nightMode, scale: S });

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
        industrial_amber: { armor: '#E2982E', deck: '#3A414A', base: '#252932', gear: '#D4A24C', chrome: '#C8D3DF', glow: '#00E5FF', drone: '#ECEFF4' },
        orbital_white: { armor: '#E6ECF2', deck: '#444E5C', base: '#262B34', gear: '#B8C4D0', chrome: '#D5E0EC', glow: '#FF9E2C', drone: '#3B8C5A' },
        cyber_slate: { armor: '#4E5D73', deck: '#2F3640', base: '#1E222A', gear: '#C59A4B', chrome: '#BCC8D6', glow: '#FF3B6B', drone: '#E0A43B' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        armReach,
        hasDiagnosticConsole,
        hasDockedDrone,
        baseW: 1.90 * S,
        baseH: 0.14 * S,
        baseD: 1.66 * S,
        deckW: 1.72 * S,
        deckH: 0.08 * S,
        deckD: 1.48 * S,
        deckTopY: 0.22 * S,
        padZ: 0.18 * S,
        rPad: 0.46 * S,
        towerW: 0.94 * S,
        towerH: 0.72 * S,
        towerD: 0.44 * S,
        towerZ: -0.44 * S,
        towerTopY: 0.94 * S,
        rSlew: 0.22 * S,
        upperLen: 0.54 * S * armReach,
        foreLen: 0.52 * S * armReach,
        portY: 0.56 * S,
        consoleX: -0.72 * S,
        consoleZ: 0.28 * S
    });

    const matBase = makeMat('mat_rds_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matDeck = makeMat('mat_rds_deck', 'secondary_trim', {
        color: pal.deck,
        roughness: 0.44,
        metalness: 0.48,
        hdrMetalness: 0.84,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_rds_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.36,
        metalness: 0.14,
        hdrClearcoat: 0.32,
        hdrClearcoatRoughness: 0.26,
        weathering: roleProfile.weatheringPreset
    });
    const matDrone = makeMat('mat_rds_drone', 'primary_surface', {
        color: pal.drone,
        roughness: 0.34,
        metalness: 0.16,
        hdrClearcoat: 0.38
    });
    const matGear = makeMat('mat_rds_gear', 'metal_hardware', {
        color: pal.gear,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_rds_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.16,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_rds_rubber', 'secondary_trim', {
        color: '#23272E',
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_rds_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.54,
        depthWrite: false
    });
    const matGlow = makeMat('mat_rds_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rds_base) matByName.mat_rds_base.color.set(p.base);
        if (matByName.mat_rds_deck) matByName.mat_rds_deck.color.set(p.deck);
        if (matByName.mat_rds_armor) matByName.mat_rds_armor.color.set(p.armor);
        if (matByName.mat_rds_drone) matByName.mat_rds_drone.color.set(p.drone);
        if (matByName.mat_rds_gear) matByName.mat_rds_gear.color.set(p.gear);
        if (matByName.mat_rds_chrome) matByName.mat_rds_chrome.color.set(p.chrome);
        if (matByName.mat_rds_glow) {
            matByName.mat_rds_glow.color.set(g);
            setDayEmissive(matByName.mat_rds_glow, g, 0.35);
            setNightEmissive(matByName.mat_rds_glow, g, 1.65);
        }
    });

    // ---- 1. Foundation Plinth & Stepped Landing Deck ----
    const baseSlab = markNamedPart(makeMesh(
        'station_foundation_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const upperDeck = markNamedPart(makeMesh(
        'station_landing_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.022 * S, 2, 2.55)),
        matDeck
    ));
    upperDeck.position.set(0, L.baseH + L.deckH * 0.5 - 0.006 * S, 0);
    animGroup.add(upperDeck);

    const frontRamp = makeMesh(
        'station_front_cable_ramp',
        makeRoundedBox(0.76 * S, 0.055 * S, 0.16 * S, 0.014 * S, 2, 2.4, 0.88),
        matRubber
    );
    frontRamp.position.set(0, L.baseH + 0.022 * S, L.deckD * 0.5 + 0.04 * S);
    animGroup.add(frontRamp);

    const boltGeo = makeRoundedBox(0.062 * S, 0.036 * S, 0.062 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`station_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matGear);
            bolt.position.set(sx * (L.baseW * 0.45), L.baseH + 0.012 * S, sz * (L.baseD * 0.44));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // ---- 2. Concentric Magnetic Charging Turntable (rotor_pivot) ----
    const padWellRim = makeMesh(
        'pad_perimeter_bezel',
        makeLatheProfile([
            [L.rPad * 0.92, 0],
            [L.rPad * 1.12, 0],
            [L.rPad * 1.12, 0.028 * S],
            [L.rPad * 1.02, 0.042 * S],
            [L.rPad * 0.92, 0.042 * S]
        ], 24),
        matArmor
    );
    padWellRim.position.set(0, L.deckTopY - 0.008 * S, L.padZ);
    animGroup.add(padWellRim);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.deckTopY + 0.022 * S, L.padZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const turntableDisc = markNamedPart(makeMesh(
        'pad_turntable_disc',
        makeLatheProfile([
            [0, -0.024 * S],
            [L.rPad * 0.94, -0.024 * S],
            [L.rPad * 0.96, 0.0],
            [L.rPad * 0.91, 0.020 * S],
            [0, 0.020 * S]
        ], 24),
        matGear
    ));
    rotorPivot.add(turntableDisc);

    const matPadDecal = makeCanvasDecal('mat_rds_pad_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E2982E';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.setLineDash([24, 16]);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.setLineDash([]);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - 54, cy - 68); ctx2d.lineTo(cx - 54, cy + 68);
        ctx2d.moveTo(cx + 54, cy - 68); ctx2d.lineTo(cx + 54, cy + 68);
        ctx2d.moveTo(cx - 54, cy); ctx2d.lineTo(cx + 54, cy);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAY 04', cx, cy + 126, 220);
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85
    });
    mountSurfaceDecal('pad_alignment_decal', turntableDisc, matPadDecal, [L.rPad * 1.56, L.rPad * 1.56], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: rotorPivot
    });

    const clampGeo = makeRoundedBox(0.075 * S, 0.042 * S, 0.11 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const clampMesh = makeMesh(`pad_mag_clamp_${i + 1}`, clampGeo, matDeck);
        clampMesh.position.set(Math.cos(ang) * L.rPad * 0.84, 0.022 * S, Math.sin(ang) * L.rPad * 0.84);
        clampMesh.rotation.y = -ang;
        rotorPivot.add(clampMesh);
    }
    clampGeo.dispose();

    const bollardGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.030 * S, 0.095 * S], [0, 0.095 * S]], 10);
    const bollardTipGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const bx = Math.cos(ang) * (L.rPad * 1.18);
        const bz = L.padZ + Math.sin(ang) * (L.rPad * 1.18);
        const bol = makeMesh(`pad_guide_bollard_${i + 1}`, bollardGeo, matDeck);
        bol.position.set(bx, L.deckTopY - 0.008 * S, bz);
        const tip = makeMesh(`pad_guide_light_${i + 1}`, bollardTipGeo, matGlow, false);
        tip.position.set(bx, L.deckTopY + 0.094 * S, bz);
        animGroup.add(bol, tip);
    }
    bollardGeo.dispose();
    bollardTipGeo.dispose();

    // ---- 3. Rear Power & Gantry Tower + Flanged Pipe Ports ----
    const towerBody = markNamedPart(makeMesh(
        'station_gantry_tower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.038 * S, 2, 2.55)),
        matDeck
    ));
    towerBody.position.set(0, L.deckTopY + L.towerH * 0.5 - 0.012 * S, L.towerZ);
    animGroup.add(towerBody);

    const towerArmorCap = makeMesh(
        'tower_shoulder_armor',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerW * 0.88, 0.10 * S, L.towerD * 0.86, 0.024 * S, 2, 2.5)),
        matArmor
    );
    towerArmorCap.position.set(0, L.towerTopY - 0.045 * S, L.towerZ);
    animGroup.add(towerArmorCap);

    const frontBay = makeMesh(
        'tower_front_recess_bay',
        makeRecessedPanel(0.62 * S, 0.42 * S, 0.075 * S, 0.055 * S, 0.032 * S, 0.012 * S, { upAxis: '+z' }),
        matArmor
    );
    frontBay.position.set(0, L.deckTopY + 0.36 * S, L.towerZ + L.towerD * 0.5 + 0.018 * S);
    animGroup.add(frontBay);

    const dialGeo = makeLatheProfile([[0, 0], [0.092 * S, 0], [0.092 * S, 0.030 * S], [0.078 * S, 0.038 * S], [0, 0.038 * S]], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = makeMesh('tower_pressure_gauge_body', dialGeo, matGear);
    gaugeBody.position.set(-0.14 * S, L.deckTopY + 0.38 * S, L.towerZ + L.towerD * 0.5 + 0.022 * S);
    animGroup.add(gaugeBody);
    dialGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_rds_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, -Math.PI * 0.25, Math.PI * 0.2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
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
    mountSurfaceDecal('tower_pressure_gauge_face', gaugeBody, matGaugeDecal, [0.135 * S, 0.135 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.004 * S,
        parent: animGroup
    });

    const chargeCellGeo = makeRoundedBox(0.068 * S, 0.19 * S, 0.042 * S, 0.012 * S, 1, 2.5);
    for (let c = 0; c < 3; c++) {
        const cell = makeMesh(`tower_capacitor_cell_${c + 1}`, chargeCellGeo, c === 1 ? matGlow : matChrome, c !== 1);
        cell.position.set(0.05 * S + c * 0.09 * S, L.deckTopY + 0.38 * S, L.towerZ + L.towerD * 0.5 + 0.025 * S);
        animGroup.add(cell);
    }
    chargeCellGeo.dispose();

    // Rear cooling fins & power junction box (back_34 detail)
    const finGeo = makeRoundedBox(0.72 * S, 0.032 * S, 0.068 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`tower_rear_fin_${f + 1}`, finGeo, matDeck);
        fin.position.set(0, L.deckTopY + 0.15 * S + f * 0.11 * S, L.towerZ - L.towerD * 0.5 - 0.024 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearBox = makeMesh('tower_rear_junction_box', makeRoundedBox(0.28 * S, 0.24 * S, 0.12 * S, 0.02 * S, 2, 2.5), matArmor);
    rearBox.position.set(-0.26 * S, L.deckTopY + 0.22 * S, L.towerZ - L.towerD * 0.5 - 0.055 * S);
    animGroup.add(rearBox);

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.14 * S, 0.035 * S],
        [0.105 * S, 0.035 * S],
        [0.105 * S, 0.16 * S],
        [0, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`station_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matDeck);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.towerW * 0.5 - 0.015 * S), L.portY, L.towerZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 4. Rotating Slew-Ring & Nested Multi-Link Articulated Robotic Repair Arm ----
    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(16, L.rSlew, L.rSlew * 0.84, 0.48), 0.075 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = makeMesh('gantry_slew_ring_gear', slewGearGeo, matGear);
    slewGear.position.set(0, L.towerTopY + 0.028 * S, L.towerZ);
    animGroup.add(slewGear);
    slewGearGeo.dispose();

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.towerTopY + 0.06 * S, L.towerZ], {
        role: 'turret_yaw',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    }));

    const turretBase = markNamedPart(makeMesh(
        'arm_turret_carriage',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.14 * S, 0.44 * S, 0.026 * S, 2, 2.5)),
        matArmor
    ));
    turretBase.position.set(0, 0.06 * S, -0.02 * S);
    turretYawPivot.add(turretBase);

    const counterweight = makeMesh(
        'arm_rear_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.18 * S, 0.22 * S, 0.024 * S, 2, 2.5)),
        matDeck
    );
    counterweight.position.set(0, 0.11 * S, -0.26 * S);
    turretYawPivot.add(counterweight);

    const cheekGeo = makeRoundedBox(0.055 * S, 0.22 * S, 0.20 * S, 0.014 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`arm_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matDeck);
        cheek.position.set(sgn * 0.125 * S, 0.14 * S, 0.04 * S);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const beaconBase = makeMesh('turret_beacon_base', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.044 * S, 0.042 * S], [0, 0.042 * S]], 10), matDeck);
    beaconBase.position.set(0.11 * S, 0.19 * S, -0.24 * S);
    const beaconCore = makeMesh('turret_status_beacon', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
    beaconCore.position.set(0.11 * S, 0.255 * S, -0.24 * S);
    const beaconDome = makeMesh('turret_beacon_dome', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlass, false);
    beaconDome.position.set(0.11 * S, 0.255 * S, -0.24 * S);
    turretYawPivot.add(beaconBase, beaconCore, beaconDome);

    // Shoulder Boom Pivot (nested under turret_yaw_pivot)
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretYawPivot, [0, 0.17 * S, 0.05 * S], {
        role: 'arm_shoulder',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-40, 35] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [0.22, 0, 0] });

    const shoulderAxleGeo = makeLatheProfile([[0, -0.17 * S], [0.048 * S, -0.17 * S], [0.048 * S, 0.17 * S], [0, 0.17 * S]], 12);
    shoulderAxleGeo.rotateZ(Math.PI * 0.5);
    boomOffset.add(makeMesh('arm_shoulder_pin', shoulderAxleGeo, matChrome));
    shoulderAxleGeo.dispose();

    const upperPlateGeo = makeRoundedBox(0.048 * S, L.upperLen + 0.06 * S, 0.125 * S, 0.014 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const plate = makeMesh(`arm_upper_spar_${sgn > 0 ? 'l' : 'r'}`, upperPlateGeo, matArmor);
        plate.position.set(sgn * 0.068 * S, L.upperLen * 0.5, 0);
        boomOffset.add(plate);
    }
    upperPlateGeo.dispose();

    const upperCore = makeMesh('arm_upper_core', makeRoundedBox(0.095 * S, L.upperLen * 0.78, 0.085 * S, 0.012 * S, 1, 2.5), matDeck);
    upperCore.position.set(0, L.upperLen * 0.5, 0);
    boomOffset.add(upperCore);

    // Coupled Hydraulic Lift Piston (look_at_pair across shoulder joint)
    buildTelescopingPiston(
        'arm_lift_piston',
        turretYawPivot,
        [0, 0.08 * S, 0.18 * S],
        boomOffset,
        [0, L.upperLen * 0.46, 0.065 * S],
        [0.034 * S, 0.020 * S],
        { cylinder: matDeck, rod: matChrome },
        { embed: 0.018 * S, maxStrokeRatio: 0.85 }
    );

    // Elbow Pivot (nested at end of upper arm inside boomOffset)
    const elbowPivot = markNamedPart(mountPivotAtLocal('elbow_pivot', boomOffset, [0, L.upperLen, 0], {
        role: 'arm_elbow',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-90, 30] }
    }));
    const elbowOffset = makeOffsetGroup(elbowPivot, 'elbow_offset', { rot: [1.85, 0, 0] });

    const elbowHubGeo = makeLatheProfile([[0, -0.115 * S], [0.062 * S, -0.115 * S], [0.062 * S, 0.115 * S], [0, 0.115 * S]], 12);
    elbowHubGeo.rotateZ(Math.PI * 0.5);
    elbowOffset.add(makeMesh('arm_elbow_joint', elbowHubGeo, matGear));
    elbowHubGeo.dispose();

    const foreTube = markNamedPart(makeMesh(
        'arm_forearm_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.foreLen + 0.04 * S, 0.105 * S, 0.020 * S, 2, 2.5, 0.84)),
        matArmor
    ));
    foreTube.position.set(0, L.foreLen * 0.5, 0);
    elbowOffset.add(foreTube);

    const foreRail = makeMesh('arm_forearm_conduit', makeRoundedBox(0.052 * S, L.foreLen * 0.72, 0.048 * S, 0.010 * S, 1, 2.5), matDeck);
    foreRail.position.set(0, L.foreLen * 0.48, -0.052 * S);
    elbowOffset.add(foreRail);

    // Coupled Hydraulic Elbow Piston (look_at_pair across elbow joint)
    buildTelescopingPiston(
        'arm_elbow_piston',
        boomOffset,
        [0, L.upperLen * 0.54, -0.068 * S],
        elbowOffset,
        [0, L.foreLen * 0.36, -0.062 * S],
        [0.026 * S, 0.016 * S],
        { cylinder: matDeck, rod: matChrome },
        { embed: 0.016 * S, maxStrokeRatio: 0.85 }
    );

    // Wrist & Precision Repair Welder Head (nested at end of forearm)
    const wristPivot = markNamedPart(mountPivotAtLocal('wrist_pivot', elbowOffset, [0, L.foreLen, 0], {
        role: 'arm_wrist',
        order: 'YXZ',
        axes: ['y', 'z'],
        limitsDeg: { y: [-180, 180], z: [-45, 45] }
    }));

    const wristCollar = makeMesh(
        'arm_wrist_collar',
        makeLatheProfile([[0, -0.02 * S], [0.068 * S, -0.02 * S], [0.068 * S, 0.06 * S], [0.052 * S, 0.08 * S], [0, 0.08 * S]], 12),
        matDeck
    );
    wristPivot.add(wristCollar);

    const welderTip = makeMesh('arm_welder_emitter', new THREE.SphereGeometry(0.026 * S, 8, 6), matGlow, false);
    welderTip.position.set(0, 0.095 * S, 0);
    wristPivot.add(welderTip);

    const prongGeo = makeRoundedBox(0.022 * S, 0.115 * S, 0.032 * S, 0.006 * S, 1, 2.5);
    for (let p = 0; p < 3; p++) {
        const ang = (p * Math.PI * 2) / 3;
        const prong = makeMesh(`arm_repair_prong_${p + 1}`, prongGeo, matChrome);
        prong.position.set(Math.cos(ang) * 0.048 * S, 0.115 * S, Math.sin(ang) * 0.048 * S);
        prong.rotation.y = -ang;
        prong.rotation.z = 0.20;
        wristPivot.add(prong);
    }
    prongGeo.dispose();

    // ---- 5. Optional Side Diagnostic Telemetry Console (Outside 360° Arm Sweep) ----
    if (L.hasDiagnosticConsole) {
        const consoleGroup = makeOffsetGroup(animGroup, 'diagnostic_console_group', { rot: [0, 0.42, 0], pos: [L.consoleX, L.deckTopY - 0.008 * S, L.consoleZ] });

        const pedestal = markNamedPart(makeMesh(
            'console_pedestal',
            makeRoundedBox(0.14 * S, 0.50 * S, 0.14 * S, 0.022 * S, 2, 2.5, 0.85),
            matDeck
        ));
        pedestal.position.set(0, 0.25 * S, 0);
        consoleGroup.add(pedestal);

        const screenHousing = markNamedPart(makeMesh(
            'console_monitor_housing',
            makeRecessedPanel(0.38 * S, 0.26 * S, 0.085 * S, 0.028 * S, 0.024 * S, 0.012 * S, { upAxis: '+z' }),
            matArmor
        ));
        screenHousing.position.set(0, 0.55 * S, 0.03 * S);
        screenHousing.rotation.x = -0.34;
        consoleGroup.add(screenHousing);

        const matScreen = makeCanvasDecal('mat_rds_telemetry_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0E1520';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 4;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 34px monospace';
            ctx2d.fillText('DRONE BAY 04', 32, 64, w - 64);
            ctx2d.fillStyle = '#56D364';
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText('CHARGE: 94%  [OK]', 32, 114, w - 64);
            ctx2d.fillStyle = '#243448';
            ctx2d.fillRect(32, 138, w - 64, 34);
            ctx2d.fillStyle = '#56D364';
            ctx2d.fillRect(36, 142, (w - 72) * 0.94, 26);
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = '22px monospace';
            ctx2d.fillText('ARM SERVO: ONLINE', 32, 218, w - 64);
            ctx2d.fillText('SYNC: READY', 32, 256, w - 64);
        }, {
            width: 512,
            height: 320,
            transparent: false,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.42,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.35
        });
        mountSurfaceDecal('console_telemetry_screen', screenHousing, matScreen, [0.31 * S, 0.195 * S], {
            face: '+z',
            insideRecess: true,
            recessDepth: 0.020 * S,
            surfaceOffset: 0.004 * S,
            parent: consoleGroup
        });

        const cableGeo = makeTaperedTube([
            [L.consoleX + 0.04 * S, L.deckTopY + 0.06 * S, L.consoleZ - 0.04 * S],
            [L.consoleX * 0.85, L.deckTopY + 0.025 * S, -0.05 * S],
            [-L.towerW * 0.42, L.deckTopY + 0.08 * S, L.towerZ + 0.16 * S]
        ], [0.024 * S, 0.024 * S, 0.024 * S], 14, 8);
        animGroup.add(makeMesh('console_power_conduit', cableGeo, matRubber));
        cableGeo.dispose();
    }

    // ---- 6. Optional Docked Quad-Rotor Repair Drone (Parented on rotor_pivot) ----
    if (L.hasDockedDrone) {
        const droneGroup = makeOffsetGroup(rotorPivot, 'docked_repair_drone', { pos: [0, 0.018 * S, 0] });

        const droneHull = markNamedPart(makeMesh(
            'drone_chassis_body',
            bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.125 * S, 0.34 * S, 0.036 * S, 2, 2.45)),
            matDrone
        ));
        droneHull.position.set(0, 0.135 * S, 0);
        droneGroup.add(droneHull);

        const droneDome = makeMesh(
            'drone_sensor_dome',
            makeLatheProfile([[0, 0], [0.105 * S, 0], [0.095 * S, 0.038 * S], [0.058 * S, 0.064 * S], [0, 0.072 * S]], 14),
            matDeck
        );
        droneDome.position.set(0, 0.192 * S, -0.01 * S);
        droneGroup.add(droneDome);

        const droneEyeRing = makeMesh('drone_optic_bezel', makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.026 * S], [0, 0.026 * S]], 12), matChrome);
        droneEyeRing.rotation.x = Math.PI * 0.5;
        droneEyeRing.position.set(0, 0.135 * S, 0.16 * S);
        const droneEye = makeMesh('drone_optic_lens', new THREE.SphereGeometry(0.030 * S, 10, 8), matGlow, false);
        droneEye.position.set(0, 0.135 * S, 0.18 * S);
        droneGroup.add(droneEyeRing, droneEye);

        const skidGeo = makeRoundedBox(0.028 * S, 0.026 * S, 0.32 * S, 0.008 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const skid = makeMesh(`drone_landing_skid_${sgn > 0 ? 'l' : 'r'}`, skidGeo, matRubber);
            skid.position.set(sgn * 0.145 * S, 0.010 * S, 0);
            droneGroup.add(skid);
            makeStrutBetween(`drone_skid_strut_f_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.11 * S, 0.095 * S, 0.09 * S], [sgn * 0.145 * S, 0.018 * S, 0.09 * S], 0.013 * S, matDeck, { embed: 0.012 * S, parent: droneGroup });
            makeStrutBetween(`drone_skid_strut_b_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.11 * S, 0.095 * S, -0.09 * S], [sgn * 0.145 * S, 0.018 * S, -0.09 * S], 0.013 * S, matDeck, { embed: 0.012 * S, parent: droneGroup });
        }
        skidGeo.dispose();

        const rDuct = 0.092 * S;
        const ductGeo = new THREE.TorusGeometry(rDuct, 0.014 * S, 8, 16);
        ductGeo.rotateX(Math.PI * 0.5);
        const hubGeo = makeLatheProfile([[0, -0.016 * S], [0.024 * S, -0.016 * S], [0.024 * S, 0.020 * S], [0, 0.020 * S]], 10);
        const bladeGeo = makeRoundedBox(rDuct * 1.65, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.4);

        const rotorOffsets = [
            ['fl', 1, 1],
            ['fr', -1, 1],
            ['bl', 1, -1],
            ['br', -1, -1]
        ];
        for (const [tag, sx, sz] of rotorOffsets) {
            const rx = sx * 0.255 * S;
            const rz = sz * 0.245 * S;
            const ry = 0.155 * S;
            makeStrutBetween(`drone_rotor_arm_${tag}`, [sx * 0.11 * S, 0.135 * S, sz * 0.12 * S], [rx, ry, rz], 0.016 * S, matDeck, { embed: 0.018 * S, parent: droneGroup });
            const duct = makeMesh(`drone_rotor_shroud_${tag}`, ductGeo, matArmor);
            duct.position.set(rx, ry, rz);
            const hub = makeMesh(`drone_rotor_hub_${tag}`, hubGeo, matGear);
            hub.position.set(rx, ry, rz);
            const blade = makeMesh(`drone_rotor_blade_${tag}`, bladeGeo, matChrome);
            blade.position.set(rx, ry + 0.006 * S, rz);
            blade.rotation.y = (sx * sz) * 0.6;
            droneGroup.add(duct, hub, blade);
        }
        ductGeo.dispose();
        hubGeo.dispose();
        bladeGeo.dispose();
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.towerW * 0.5 + 0.145 * S), L.portY, L.towerZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.towerW * 0.5 + 0.145 * S, L.portY, L.towerZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', wristPivot, [0, 0.14 * S, 0], [0, 0, 0], { accepts: ['tool', 'vfx_muzzle'] });
    addSocket('drone_pad', rotorPivot, [0, 0.025 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([baseSlab, upperDeck], { name: 'col_station_deck', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(towerBody, { name: 'col_gantry_tower', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turretBase, foreTube], { name: 'col_repair_arm', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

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