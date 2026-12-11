// Asset: gravity_gun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Zero-Point Gravity Gun: 5-layer vinyl_chibi sci-fi manipulator with floating core_pivot, gyro ring, recoil_slide_pivot & 3 splayed emitter claws.
export const meta = {
    id: 'gravity_gun',
    name: 'Zero-Point Gravity Gun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'prismatic_recoil'],
    sceneTags: ['weapon', 'scifi', 'gravity_gun', 'manipulator', 'ranged', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.60, step: 0.06 },
        clawSpread: { type: 'number', group: 'proportion', default: 0.145, min: 0.115, max: 0.185, step: 0.015 },
        hasSideCapacitors: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Zero-Point Amber', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.48, clawSpread: 0.145, hasSideCapacitors: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Manipulator', values: { rarity: 'rare', accentColor: '', barrelLength: 0.36, clawSpread: 0.115, hasSideCapacitors: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Singularity', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.60, clawSpread: 0.185, hasSideCapacitors: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Cyan', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.54, clawSpread: 0.160, hasSideCapacitors: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide-Claw Vortex', values: { rarity: 'epic', accentColor: '#FF3B6B', barrelLength: 0.42, clawSpread: 0.175, hasSideCapacitors: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['scifi_plasma_rifle', 'orbital_energy_cell', 'cyber_trooper_helmet', 'zero_g_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFaceted, makeVolumetricShellPair, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.36, 0.60, 0.48);
    const clawSpread = clamp(options.clawSpread, 0.115, 0.185, 0.145);
    const hasSideCapacitors = options.hasSideCapacitors !== undefined ? Boolean(options.hasSideCapacitors) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, clawSpread, hasSideCapacitors, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper' });

    const PALETTES = {
        rare: { primary: '#5A7896', chassis: '#323944', steel: '#B8C4D0', brass: '#C49A52', grip: '#2B3038', glow: '#00E5FF' },
        epic: { primary: '#4D466E', chassis: '#282C36', steel: '#C2CCE0', brass: '#D09E56', grip: '#272A32', glow: '#A371F7' },
        legendary: { primary: '#D97B2B', chassis: '#343A44', steel: '#C4CFD9', brass: '#D4A24C', grip: '#2B3038', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const chamberLen = barrelLength * 0.48 * S;
    const clawLen = barrelLength * 0.44 * S;
    const collarZ = 0.165 * S + chamberLen;

    const L = strictLayout({
        S,
        barrelY: 0.148 * S,
        recW: 0.148 * S,
        recH: 0.152 * S,
        recMinZ: -0.095 * S,
        recMaxZ: 0.180 * S,
        stockW: 0.122 * S,
        stockH: 0.136 * S,
        stockMinZ: -0.235 * S,
        chamberLen,
        rChamber: 0.060 * S,
        coreZ: 0.165 * S + chamberLen * 0.50,
        rCore: 0.040 * S,
        collarZ,
        recoilStroke: 0.055 * S,
        clawLen,
        clawSpread: clawSpread * S,
        muzzleZ: collarZ + 0.068 * S + clawLen,
        rGrip: 0.025 * S,
        rPod: 0.036 * S,
        handleTopY: 0.285 * S
    });

    const matPrimary = makeMat('mat_gg_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.34, metalness: 0.18, hdrMetalness: 0.32, microKind: 'panel_lines'
    });
    const matChassis = makeMat('mat_gg_chassis', 'metal_hardware', {
        color: pal.chassis, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matSteel = makeMat('mat_gg_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_gg_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_gg_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_gg_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_gg_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHalo = makeMat('mat_gg_halo', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.6, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gg_primary) matByName.mat_gg_primary.color.set(p.primary);
        if (matByName.mat_gg_chassis) matByName.mat_gg_chassis.color.set(p.chassis);
        if (matByName.mat_gg_steel) matByName.mat_gg_steel.color.set(p.steel);
        if (matByName.mat_gg_brass) matByName.mat_gg_brass.color.set(p.brass);
        if (matByName.mat_gg_core) {
            matByName.mat_gg_core.color.set(g);
            setDayEmissive(matByName.mat_gg_core, g, 0.65);
            setNightEmissive(matByName.mat_gg_core, g, 1.75);
        }
        if (matByName.mat_gg_halo) {
            matByName.mat_gg_halo.color.set(g);
            setDayEmissive(matByName.mat_gg_halo, g, 0.30);
            setNightEmissive(matByName.mat_gg_halo, g, 1.25);
        }
    });

    // 1. Ergonomic Pistol Grip (strictly centered at [0, 0, 0]) & Trigger Assembly
    const gripGroup = markNamedPart(makeGroup('weapon_grip_assembly'));
    const gripGeo = makeLatheProfile([
        [0, -0.072 * S], [L.rGrip * 1.18, -0.068 * S], [L.rGrip * 1.22, -0.052 * S],
        [L.rGrip * 0.96, -0.036 * S], [L.rGrip * 1.06, 0.0], [L.rGrip * 0.98, 0.044 * S],
        [L.rGrip * 1.14, 0.078 * S], [0, 0.084 * S]
    ], 16, [0.92, 1.0, 1.28]);
    const gripMesh = makeMesh('weapon_pistol_grip', gripGeo, matGrip);
    gripMesh.rotation.x = -0.20;
    gripGroup.add(gripMesh);
    gripGeo.dispose();

    const pommelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.072 * S, 0.008 * S, 2, 2.4));
    const pommelCap = makeMesh('grip_pommel_cap', pommelCapGeo, matChassis);
    pommelCap.position.set(0, -0.074 * S, -0.015 * S);
    pommelCap.rotation.x = -0.20;
    gripGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, 0.076 * S], [0.118 * S, 0.076 * S], [0.104 * S, -0.006 * S],
        [0.022 * S, -0.016 * S], [0.022 * S, 0.004 * S], [0.088 * S, 0.010 * S],
        [0.096 * S, 0.060 * S], [0.012 * S, 0.060 * S]
    ], 0.024 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.10);
    const trigGuard = makeMesh('weapon_trigger_guard', trigGuardGeo, matChassis);
    gripGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const triggerGeo = makeBeveledExtrude([
        [0.046 * S, 0.068 * S], [0.062 * S, 0.068 * S], [0.056 * S, 0.026 * S], [0.040 * S, 0.032 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 });
    const triggerMesh = makeMesh('weapon_trigger', triggerGeo, matBrass);
    gripGroup.add(triggerMesh);
    triggerGeo.dispose();
    animGroup.add(gripGroup);

    // 2. Main Receiver Chassis, Rear Power-Cell Stock & Armored Cowling
    const recLen = L.recMaxZ - L.recMinZ;
    const recCenterZ = (L.recMinZ + L.recMaxZ) * 0.5;
    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, recLen, 0.020 * S, 2, 2.55), 0.12);
    const receiverMesh = markNamedPart(makeMesh('weapon_receiver_core', receiverGeo, matChassis));
    receiverMesh.position.set(0, L.barrelY, recCenterZ);
    animGroup.add(receiverMesh);
    receiverGeo.dispose();

    const cowlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.recMinZ - 0.008 * S, L.barrelY + 0.005 * S],
        [L.recMaxZ + 0.014 * S, L.barrelY + 0.005 * S],
        [L.recMaxZ + 0.006 * S, L.barrelY + 0.072 * S],
        [L.recMaxZ - 0.045 * S, L.barrelY + 0.094 * S],
        [L.recMinZ + 0.032 * S, L.barrelY + 0.094 * S],
        [L.recMinZ - 0.008 * S, L.barrelY + 0.064 * S]
    ], L.recW + 0.018 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const cowlMesh = markNamedPart(makeMesh('weapon_armor_cowling', cowlGeo, matPrimary));
    animGroup.add(cowlMesh);
    cowlGeo.dispose();

    const stockLen = L.recMinZ - L.stockMinZ + 0.025 * S;
    const stockCenterZ = L.stockMinZ + stockLen * 0.5;
    const stockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockW, L.stockH, stockLen, 0.018 * S, 2, 2.45), 0.10);
    const stockMesh = markNamedPart(makeMesh('weapon_rear_power_stock', stockGeo, matChassis));
    stockMesh.position.set(0, L.barrelY - 0.008 * S, stockCenterZ);
    animGroup.add(stockMesh);
    stockGeo.dispose();

    const buttPadGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.stockW * 0.88, L.stockH * 0.84, 0.026 * S, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }), 0.08);
    const buttPad = makeMesh('stock_rear_vent', buttPadGeo, matGrip);
    buttPad.position.set(0, L.barrelY - 0.008 * S, L.stockMinZ - 0.004 * S);
    animGroup.add(buttPad);
    buttPadGeo.dispose();

    const stockCellGeo = makeRoundedBox(L.stockW * 0.56, 0.026 * S, stockLen * 0.62, 0.008 * S, 2, 2.4);
    const stockCell = makeMesh('stock_charge_bar', stockCellGeo, matCore, false);
    stockCell.position.set(0, L.barrelY + L.stockH * 0.5 - 0.004 * S, stockCenterZ - 0.012 * S);
    animGroup.add(stockCell);
    stockCellGeo.dispose();

    // Recessed Side Intake Louvers + Copper Induction Fins
    const finGeo = makeRoundedBox(0.012 * S, 0.010 * S, 0.112 * S, 0.003 * S, 2, 2.3);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const intakeGeo = makeRecessedPanel(0.024 * S, 0.072 * S, 0.138 * S, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const intakeMesh = makeMesh(`receiver_intake_${sideTag}`, intakeGeo, matSteel);
        intakeMesh.position.set(sx * (L.recW * 0.5 + 0.004 * S), L.barrelY - 0.016 * S, recCenterZ + 0.012 * S);
        animGroup.add(intakeMesh);
        intakeGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const fin = makeMesh(`receiver_fin_${sideTag}_${i}`, finGeo, matBrass);
            fin.position.set(sx * (L.recW * 0.5 + 0.006 * S), L.barrelY - 0.034 * S + i * 0.018 * S, recCenterZ + 0.012 * S);
            animGroup.add(fin);
        }
    }
    finGeo.dispose();

    // Asymmetric Hero Details: Left Pressure Gauge Pod & Right Safety Lever
    const gaugeGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.032 * S, 0.008 * S], [0.032 * S, 0.028 * S], [0.026 * S, 0.034 * S], [0, 0.034 * S]
    ], 16);
    const gaugeMesh = markNamedPart(makeMesh('receiver_pressure_gauge', gaugeGeo, matBrass));
    gaugeMesh.rotation.z = -Math.PI * 0.5;
    gaugeMesh.position.set(L.recW * 0.5 + 0.004 * S, L.barrelY + 0.044 * S, L.recMinZ + 0.056 * S);
    animGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    const dialMat = makeCanvasDecal('mat_gg_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B222C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, Math.PI * 0.8, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#EEF5FB';
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.15, emissive: glowHex, emissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.1, nightUseAccent: true });
    mountSurfaceDecal('gauge_dial_face', gaugeMesh, dialMat, [0.046 * S, 0.046 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.068 * S, 0.006 * S, 2, 2.4));
    const safetyLever = makeMesh('receiver_safety_lever', leverGeo, matSteel);
    safetyLever.position.set(-(L.recW * 0.5 + 0.012 * S), L.barrelY + 0.042 * S, L.recMinZ + 0.068 * S);
    safetyLever.rotation.x = 0.24;
    animGroup.add(safetyLever);
    leverGeo.dispose();

    // Top Telemetry Screen & Warning Hazard Decals
    const hudMat = makeCanvasDecal('mat_gg_top_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#182028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(30 + i * 38, h * 0.48, 28, h * 0.32);
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ZERO-PT 09', w * 0.5, h * 0.34, w - 36);
    }, { width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.12, emissive: glowHex, emissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true });
    mountSurfaceDecal('receiver_telemetry_screen', cowlMesh, hudMat, [0.098 * S, 0.056 * S], { face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.045 * S], parent: animGroup });

    const hazardMat = makeCanvasDecal('mat_gg_hazard_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.primary;
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0);
            ctx2d.lineTo(i * 48 + 24, 0);
            ctx2d.lineTo(i * 48 - 16, h);
            ctx2d.lineTo(i * 48 - 40, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(24, h * 0.24, w - 48, h * 0.52);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 36px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FLUX FIELD', w * 0.5, h * 0.62, w - 64);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.10 });
    mountSurfaceDecal('receiver_hazard_r', cowlMesh, hazardMat, [0.088 * S, 0.036 * S], { face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0.042 * S, 0.008 * S], parent: animGroup });

    // Top Carry Handle / Forward Offhand Grip Bar
    const handleEndZ = L.collarZ - 0.018 * S;
    const handleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.005 * S, L.barrelY + 0.082 * S],
        [0.046 * S, L.barrelY + 0.082 * S],
        [0.068 * S, L.handleTopY - 0.022 * S],
        [handleEndZ - 0.048 * S, L.handleTopY - 0.022 * S],
        [handleEndZ - 0.024 * S, L.barrelY + 0.056 * S],
        [handleEndZ + 0.010 * S, L.barrelY + 0.056 * S],
        [handleEndZ - 0.006 * S, L.handleTopY + 0.006 * S],
        [0.046 * S, L.handleTopY + 0.006 * S]
    ], 0.036 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const handleMesh = markNamedPart(makeMesh('weapon_top_carry_handle', handleGeo, matSteel));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const offhandGripGeo = makeRoundedBox(0.044 * S, 0.032 * S, Math.max(0.11 * S, (handleEndZ - 0.09 * S) * 0.62), 0.010 * S, 2, 2.5);
    const offhandGrip = makeMesh('weapon_offhand_grip_pad', offhandGripGeo, matGrip);
    offhandGrip.position.set(0, L.handleTopY - 0.008 * S, (0.06 * S + handleEndZ - 0.03 * S) * 0.5);
    animGroup.add(offhandGrip);
    offhandGripGeo.dispose();

    // 3. Open Zero-Point Containment Chamber, Cage Struts, Floating Core & Gyro Ring
    const rearRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rChamber * 1.24, 0], [L.rChamber * 1.32, 0.014 * S],
        [L.rChamber * 1.28, 0.034 * S], [L.rChamber * 1.12, 0.042 * S], [0, 0.042 * S]
    ], 20), 0.12);
    const rearBulkhead = markNamedPart(makeMesh('chamber_rear_bulkhead', rearRingGeo, matSteel));
    rearBulkhead.rotation.x = Math.PI * 0.5;
    rearBulkhead.position.set(0, L.barrelY, 0.160 * S);
    animGroup.add(rearBulkhead);
    rearRingGeo.dispose();

    const frontRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rChamber * 1.18, -0.022 * S], [L.rChamber * 1.26, -0.008 * S],
        [L.rChamber * 1.26, 0.010 * S], [L.rChamber * 1.14, 0.016 * S], [0, 0.016 * S]
    ], 20), 0.12);
    const frontBulkhead = markNamedPart(makeMesh('chamber_front_bulkhead', frontRingGeo, matSteel));
    frontBulkhead.rotation.x = Math.PI * 0.5;
    frontBulkhead.position.set(0, L.barrelY, L.collarZ - 0.012 * S);
    animGroup.add(frontBulkhead);
    frontRingGeo.dispose();

    const glassTubeGeo = makeLatheProfile([
        [L.rChamber * 0.94, 0], [L.rChamber, 0.008 * S],
        [L.rChamber, L.chamberLen - 0.008 * S], [L.rChamber * 0.94, L.chamberLen]
    ], 22);
    const glassTube = markNamedPart(makeMesh('chamber_glass_sleeve', glassTubeGeo, matGlass, false));
    glassTube.rotation.x = Math.PI * 0.5;
    glassTube.position.set(0, L.barrelY, 0.168 * S);
    animGroup.add(glassTube);
    glassTubeGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ang = (Math.PI * 0.5) + i * ((Math.PI * 2) / 3);
        const rStrut = L.rChamber + 0.017 * S;
        const sx = Math.cos(ang) * rStrut;
        const sy = L.barrelY + Math.sin(ang) * rStrut;
        makeStrutBetween(
            `chamber_cage_strut_${i}`,
            [sx, sy, 0.175 * S],
            [sx, sy, L.collarZ - 0.015 * S],
            0.0085 * S,
            matBrass,
            { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // Floating Zero-Point Energy Core (under core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 0)));
    const corePair = makeVolumetricShellPair('gravity_core_orb', coreGeo, matCore, matHalo, { coreScale: 1.0 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);

    // Counter-Rotating Gyro Stabilizer Ring (ring_1_pivot)
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.barrelY, L.coreZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gyroRingGeo = new THREE.TorusGeometry(L.rCore * 1.24, 0.0065 * S, 8, 22);
    const gyroRing = makeMesh('chamber_gyro_ring', gyroRingGeo, matBrass);
    gyroRing.userData.allowFloat = true;
    ringPivot.add(gyroRing);
    gyroRingGeo.dispose();

    const nodeGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 3; i++) {
        const ang = i * ((Math.PI * 2) / 3);
        const node = makeMesh(`gyro_node_${i}`, nodeGeo, matCore, false);
        node.position.set(Math.cos(ang) * L.rCore * 1.24, Math.sin(ang) * L.rCore * 1.24, 0);
        node.userData.allowFloat = true;
        ringPivot.add(node);
    }
    nodeGeo.dispose();

    // 4. Articulated Recoil Slide Assembly & 3 Splayed Gravity Emitter Claws (Zero +Z Bore Obstruction)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.collarZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        slideAxis: [0, 0, 1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rChamber * 0.72, -0.014 * S], [L.rChamber * 1.38, -0.014 * S],
        [L.rChamber * 1.48, 0.004 * S], [L.rChamber * 1.44, 0.048 * S],
        [L.rChamber * 1.22, 0.068 * S], [L.rChamber * 0.76, 0.068 * S],
        [L.rChamber * 0.68, 0.042 * S], [L.rChamber * 0.72, -0.014 * S]
    ], 18), 0.14);
    const emitterCollar = markNamedPart(makeMesh('emitter_recoil_collar', collarGeo, matPrimary));
    emitterCollar.rotation.x = Math.PI * 0.5;
    recoilPivot.add(emitterCollar);
    collarGeo.dispose();

    const coilGeo = new THREE.TorusGeometry(L.rChamber * 1.10, 0.008 * S, 8, 20);
    for (let i = 0; i < 2; i++) {
        const coil = makeMesh(`emitter_coil_${i}`, coilGeo, matBrass);
        coil.position.set(0, 0, 0.014 * S + i * 0.028 * S);
        recoilPivot.add(coil);
    }
    coilGeo.dispose();

    const nozzleRingGeo = new THREE.TorusGeometry(L.rChamber * 0.74, 0.007 * S, 8, 20);
    const nozzleRing = makeMesh('emitter_bore_ring', nozzleRingGeo, matCore, false);
    nozzleRing.position.set(0, 0, 0.066 * S);
    recoilPivot.add(nozzleRing);
    nozzleRingGeo.dispose();

    // 3 Splayed Gravity Gun Claws (120 deg intervals, strictly outside bore corridor)
    const clawKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.042 * S, 0.056 * S, 0.009 * S, 2, 2.4));
    const clawProngGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.0, -0.014 * S],
        [L.clawLen * 0.42, L.clawSpread * 0.46],
        [L.clawLen, L.clawSpread * 0.24],
        [L.clawLen - 0.014 * S, L.clawSpread * 0.44],
        [L.clawLen * 0.40, L.clawSpread * 0.68],
        [-0.012 * S, 0.022 * S]
    ], 0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.15);
    const tipPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.014 * S, 0.032 * S, 0.004 * S, 2, 2.3));

    for (let i = 0; i < 3; i++) {
        const ang = (Math.PI * 0.5) + i * ((Math.PI * 2) / 3);
        const clawArm = makeGroup(`gravity_claw_arm_${i}`);
        clawArm.rotation.z = ang - Math.PI * 0.5;
        recoilPivot.add(clawArm);

        const knuckle = makeMesh(`claw_knuckle_${i}`, clawKnuckleGeo, matChassis);
        knuckle.position.set(0, L.rChamber * 1.24, 0.036 * S);
        clawArm.add(knuckle);

        const prong = markNamedPart(makeMesh(`gravity_claw_prong_${i}`, clawProngGeo, matSteel));
        prong.position.set(0, L.rChamber * 1.24, 0.052 * S);
        clawArm.add(prong);

        makeStrutBetween(
            `claw_actuator_${i}`,
            [0, L.rChamber * 1.18, 0.018 * S],
            [0, L.rChamber * 1.24 + L.clawSpread * 0.48, 0.052 * S + L.clawLen * 0.40],
            0.0075 * S,
            matBrass,
            { embed: 0.014 * S, radialSeg: 8, parent: clawArm }
        );

        const tipPad = makeMesh(`claw_emitter_pad_${i}`, tipPadGeo, matCore, false);
        tipPad.position.set(0, L.rChamber * 1.24 + L.clawSpread * 0.25, 0.052 * S + L.clawLen - 0.016 * S);
        tipPad.rotation.x = 0.28;
        clawArm.add(tipPad);
    }
    clawKnuckleGeo.dispose();
    clawProngGeo.dispose();
    tipPadGeo.dispose();

    // 5. Optional Structural Knob: Twin Side Plasma Capacitor Pods & Armored Coolant Hoses
    if (hasSideCapacitors) {
        const podGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.075 * S], [L.rPod * 0.82, -0.072 * S], [L.rPod, -0.058 * S],
            [L.rPod, 0.058 * S], [L.rPod * 0.84, 0.074 * S], [0, 0.078 * S]
        ], 16), 0.12);
        const podBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.038 * S, 0.095 * S, 0.008 * S, 2, 2.4));
        const podGlowGeo = makeRoundedBox(0.012 * S, 0.016 * S, 0.096 * S, 0.004 * S, 2, 2.3);

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const podX = sx * (L.recW * 0.5 + L.rPod + 0.016 * S);
            const podY = L.barrelY - 0.014 * S;
            const podZ = recCenterZ + 0.018 * S;

            const bracket = makeMesh(`cap_pod_bracket_${sideTag}`, podBracketGeo, matChassis);
            bracket.position.set(sx * (L.recW * 0.5 + 0.012 * S), podY, podZ);
            animGroup.add(bracket);

            const pod = markNamedPart(makeMesh(`side_capacitor_pod_${sideTag}`, podGeo, matPrimary));
            pod.rotation.x = Math.PI * 0.5;
            pod.position.set(podX, podY, podZ);
            animGroup.add(pod);

            const podGlow = makeMesh(`cap_pod_strip_${sideTag}`, podGlowGeo, matCore, false);
            podGlow.position.set(podX + sx * (L.rPod - 0.002 * S), podY, podZ);
            animGroup.add(podGlow);

            const hoseGeo = makeTaperedTube([
                [podX, podY, podZ - 0.068 * S],
                [podX + sx * 0.014 * S, podY - 0.012 * S, L.recMinZ - 0.025 * S],
                [sx * (L.stockW * 0.46), L.barrelY - 0.016 * S, L.stockMinZ + 0.055 * S]
            ], [0.010 * S, 0.010 * S, 0.010 * S], 14, 8, { profile: 'round' });
            animGroup.add(makeMesh(`cap_coolant_hose_${sideTag}`, hoseGeo, matGrip));
            hoseGeo.dispose();
        }
        podGeo.dispose();
        podBracketGeo.dispose();
        podGlowGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.handleTopY - 0.008 * S, (0.06 * S + handleEndZ - 0.03 * S) * 0.5], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.handleTopY + 0.008 * S, 0.095 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([receiverMesh, cowlMesh, stockMesh, emitterCollar], {
        name: 'col_gravity_gun_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider(gripGroup, {
        name: 'col_gravity_gun_grip', type: 'box', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}