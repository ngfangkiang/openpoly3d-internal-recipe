// Asset: heavy_industrial_flamethrower | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl_chibi industrial-tactical flamethrower with twin/single fuel canisters, recessed side bays, PSI gauge, prismatic pump slide, and glowing pilot core.
// Pivot: grip-center [0,0,0] | Muzzle: +Z | Rig: handheld_showcase (core_pivot + recoil_slide_pivot)

export const meta = {
    id: 'heavy_industrial_flamethrower',
    name: 'Heavy Industrial Flamethrower',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'prismatic_slide'],
    sceneTags: ['weapon', 'flamethrower', 'ranged', 'heavy', 'scifi', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.52, min: 0.36, max: 0.68, step: 0.08 },
        tankScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.15 },
        hasTwinTanks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Pyro MK-IV', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.52, tankScale: 1.0, hasTwinTanks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Breacher Carbine', values: { rarity: 'rare', accentColor: '', barrelLength: 0.36, tankScale: 0.8, hasTwinTanks: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Incinerator', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.68, tankScale: 1.25, hasTwinTanks: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cryo-Plasma Igniter', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.56, tankScale: 1.05, hasTwinTanks: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Underslung Napalm', values: { rarity: 'epic', accentColor: '#FF6B00', barrelLength: 0.44, tankScale: 1.15, hasTwinTanks: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hazard_pyro_trooper', 'pressurized_fuel_pack', 'napalm_canister_pickup', 'flame_jet_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.36, 0.68, 0.52);
    const tankScale = clamp(options.tankScale, 0.8, 1.25, 1.0);
    const hasTwinTanks = options.hasTwinTanks !== undefined ? Boolean(options.hasTwinTanks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, tankScale, hasTwinTanks, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { primary: '#4D6B53', brass: '#B8C4D0', core: '#363D47', grip: '#252930', trim: '#D9822B', glow: '#FF9E2C' },
        epic: { primary: '#42526E', brass: '#A6B8CC', core: '#262C36', grip: '#1E222A', trim: '#38B6FF', glow: '#00E5FF' },
        legendary: { primary: '#D95B26', brass: '#D4A24C', core: '#323842', grip: '#242830', trim: '#C93B4B', glow: '#FF7B1C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const recW = 0.132 * S;
    const recH = 0.148 * S;
    const recLen = 0.34 * S;
    const recCenterY = 0.132 * S;
    const recCenterZ = 0.068 * S;
    const barrelStartZ = recCenterZ + recLen * 0.5 - 0.02 * S;
    const bLen = barrelLength * S;
    const muzzleZ = barrelStartZ + bLen;
    const rBarrel = 0.024 * S;
    const rShroud = 0.044 * S;
    const rNozzle = 0.048 * S;
    const rTank = (hasTwinTanks ? 0.056 : 0.072) * tankScale * S;
    const tankLen = (hasTwinTanks ? 0.28 : 0.30) * tankScale * S;

    const L = strictLayout({
        S,
        hasTwinTanks,
        recW,
        recH,
        recLen,
        recCenterY,
        recCenterZ,
        recFrontZ: recCenterZ + recLen * 0.5,
        recRearZ: recCenterZ - recLen * 0.5,
        recTopY: recCenterY + recH * 0.5,
        recBotY: recCenterY - recH * 0.5,
        barrelY: recCenterY + 0.014 * S,
        barrelStartZ,
        bLen,
        muzzleZ,
        rBarrel,
        rShroud,
        rNozzle,
        rTank,
        tankLen,
        tankOffsetX: recW * 0.5 + rTank + 0.016 * S,
        tankY: recCenterY - 0.052 * S,
        tankZ: recCenterZ + 0.032 * S,
        singleTankY: recCenterY - recH * 0.5 - rTank - 0.012 * S,
        singleTankZ: recCenterZ + 0.14 * S,
        coreY: recCenterY + recH * 0.5 + 0.012 * S,
        coreZ: recCenterZ + 0.035 * S,
        offhandY: recCenterY - 0.054 * S,
        offhandZ: barrelStartZ + bLen * 0.36,
        recoilStroke: 0.065 * S,
        railTopY: recCenterY + recH * 0.5 + 0.076 * S,
        railCenterZ: recCenterZ + 0.025 * S,
        rGauge: 0.034 * S,
        rValve: 0.036 * S
    });

    const matPrimary = makeMat('mat_flamer_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.32,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_flamer_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matCore = makeMat('mat_flamer_core', 'metal_hardware', {
        color: pal.core, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, weathering: 'subtle'
    });
    const matGrip = makeMat('mat_flamer_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.82, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matHose = makeMat('mat_flamer_hose', 'secondary_trim', {
        color: '#2B3038', roughness: 0.76, metalness: 0.08, microKind: 'rubber'
    });
    const matTrim = makeMat('mat_flamer_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.48, metalness: 0.10
    });
    const matGlass = makeMat('mat_flamer_glass', 'glass_clear', {
        color: '#AEE4FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matEmissive = makeMat('mat_flamer_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flamer_primary) matByName.mat_flamer_primary.color.set(p.primary);
        if (matByName.mat_flamer_brass) matByName.mat_flamer_brass.color.set(p.brass);
        if (matByName.mat_flamer_core) matByName.mat_flamer_core.color.set(p.core);
        if (matByName.mat_flamer_trim) matByName.mat_flamer_trim.color.set(p.trim);
        if (matByName.mat_flamer_emissive) {
            matByName.mat_flamer_emissive.color.set(g);
            setDayEmissive(matByName.mat_flamer_emissive, g, 0.45);
            setNightEmissive(matByName.mat_flamer_emissive, g, 1.55);
        }
    });

    // ---- 1. Ergonomic Pistol Grip (Center locked at [0, 0, 0]) & Trigger Assembly ----
    const gripGroup = markNamedPart(makeGroup('weapon_grip_assembly'));
    animGroup.add(gripGroup);

    const gripProfileGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, -0.088 * S], [0.022 * S, -0.084 * S], [0.036 * S, 0.068 * S],
        [-0.024 * S, 0.072 * S], [-0.038 * S, -0.015 * S]
    ], 0.044 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.12);
    const gripBody = makeMesh('grip_handle_main', gripProfileGeo, matGrip);
    gripGroup.add(gripBody);
    gripProfileGeo.dispose();

    const gripPommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.026 * S, 0.068 * S, 0.008 * S, 2, 2.4));
    const gripPommel = makeMesh('grip_pommel_cap', gripPommelGeo, matCore);
    gripPommel.position.set(0, -0.092 * S, -0.006 * S);
    gripGroup.add(gripPommel);
    gripPommelGeo.dispose();

    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.018 * S, 0.056 * S], [0.092 * S, 0.056 * S], [0.084 * S, -0.004 * S],
        [0.020 * S, -0.008 * S], [0.020 * S, 0.008 * S], [0.068 * S, 0.010 * S],
        [0.074 * S, 0.042 * S], [0.018 * S, 0.042 * S]
    ], 0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.10);
    const trigGuard = makeMesh('grip_trigger_guard', trigGuardGeo, matCore);
    gripGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.044 * S, 0.048 * S], [0.056 * S, 0.048 * S], [0.048 * S, 0.016 * S], [0.038 * S, 0.020 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    const triggerMesh = makeMesh('grip_trigger_blade', triggerGeo, matTrim);
    gripGroup.add(triggerMesh);
    triggerGeo.dispose();

    // ---- 2. Rear Shoulder Stock & Buttpad (Strict Z < 0) ----
    const stockGroup = markNamedPart(makeGroup('weapon_rear_stock'));
    animGroup.add(stockGroup);

    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.265 * S, -0.032 * S], [-0.228 * S, -0.036 * S], [-0.072 * S, 0.066 * S],
        [-0.072 * S, 0.168 * S], [-0.265 * S, 0.156 * S]
    ], 0.064 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.12);
    const stockMain = makeMesh('stock_frame_body', stockGeo, matCore);
    stockGroup.add(stockMain);
    stockGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.194 * S, 0.032 * S, 0.010 * S, 2, 2.5));
    const buttpad = makeMesh('stock_rubber_buttpad', buttpadGeo, matGrip);
    buttpad.position.set(0, 0.062 * S, -0.268 * S);
    stockGroup.add(buttpad);
    buttpadGeo.dispose();

    const cheekRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.080 * S, 0.036 * S, 0.135 * S, 0.010 * S, 2, 2.5));
    const cheekRest = makeMesh('stock_cheek_rest', cheekRestGeo, matPrimary);
    cheekRest.position.set(0, 0.164 * S, -0.172 * S);
    stockGroup.add(cheekRest);
    cheekRestGeo.dispose();

    makeStrutBetween('stock_lower_brace', [0, -0.074 * S, -0.012 * S], [0, -0.012 * S, -0.228 * S], [0.014 * S, 0.016 * S], matCore, {
        embed: 0.015 * S, parent: stockGroup
    });

    // ---- 3. Heavy Industrial Receiver, Recessed Side Bays & Rear Manifold ----
    const receiverGroup = markNamedPart(makeGroup('weapon_receiver_assembly'));
    animGroup.add(receiverGroup);

    const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.84, L.recH * 0.90, L.recLen * 1.04, 0.012 * S, 2, 2.5));
    const chassisMesh = makeMesh('receiver_inner_chassis', chassisGeo, matCore);
    chassisMesh.position.set(0, L.recCenterY, L.recCenterZ);
    receiverGroup.add(chassisMesh);
    chassisGeo.dispose();

    const shellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH * 0.78, L.recLen * 0.88, 0.016 * S, 2, 2.55));
    const shellMesh = markNamedPart(makeMesh('receiver_armor_shell', shellGeo, matPrimary));
    shellMesh.position.set(0, L.recCenterY + 0.006 * S, L.recCenterZ);
    receiverGroup.add(shellMesh);
    shellGeo.dispose();

    for (const sx of [-1, 1]) {
        const panelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            0.022 * S, L.recH * 0.50, L.recLen * 0.58,
            0.012 * S, 0.010 * S, 0.004 * S,
            { upAxis: sx > 0 ? '+x' : '-x' }
        ), 0.12);
        const sidePanel = makeMesh(`receiver_vent_bay_${sx > 0 ? 'l' : 'r'}`, panelGeo, matCore);
        sidePanel.position.set(sx * (L.recW * 0.5 + 0.007 * S), L.recCenterY + 0.006 * S, L.recCenterZ + 0.012 * S);
        receiverGroup.add(sidePanel);
        panelGeo.dispose();
    }

    const rearManifoldGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.048 * S, 0.012 * S], [0.040 * S, 0.036 * S], [0.026 * S, 0.044 * S], [0, 0.044 * S]
    ], 12), 0.12);
    const rearManifold = makeMesh('receiver_rear_manifold', rearManifoldGeo, matBrass);
    rearManifold.rotation.x = -Math.PI * 0.5;
    rearManifold.position.set(0, L.recCenterY + 0.012 * S, L.recRearZ + 0.008 * S);
    receiverGroup.add(rearManifold);
    rearManifoldGeo.dispose();

    // ---- 4. Top Tactical Carry Handle & Optic Rail ----
    const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.125 * S, 0], [-0.092 * S, 0], [-0.072 * S, 0.048 * S], [0.074 * S, 0.048 * S],
        [0.098 * S, 0], [0.132 * S, 0], [0.104 * S, 0.074 * S], [-0.098 * S, 0.074 * S]
    ], 0.046 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const carryRail = markNamedPart(makeMesh('weapon_carry_rail', railGeo, matCore));
    carryRail.position.set(0, L.recTopY - 0.008 * S, L.railCenterZ);
    receiverGroup.add(carryRail);
    railGeo.dispose();

    const ribGeo = makeRoundedBox(0.052 * S, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.2);
    for (let i = -3; i <= 3; i++) {
        const rib = makeMesh(`rail_slot_${i + 4}`, ribGeo, matBrass);
        rib.position.set(0, L.railTopY - 0.008 * S, L.railCenterZ + i * 0.026 * S);
        receiverGroup.add(rib);
    }
    ribGeo.dispose();

    // ---- 5. Pressurized Ignition Core (`core_pivot`, role: 'energy_core') ----
    const coreCageGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.086 * S, 0.008 * S, 2, 2.4));
    const coreCage = makeMesh('receiver_core_housing', coreCageGeo, matBrass);
    coreCage.position.set(0, L.coreY - 0.010 * S, L.coreZ);
    receiverGroup.add(coreCage);
    coreCageGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY + 0.006 * S, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    coreGemGeo.scale(0.95, 0.95, 1.35);
    corePivot.add(makeMesh('ignition_plasma_core', coreGemGeo, matEmissive, false));
    coreGemGeo.dispose();

    // ---- 6. Asymmetric Focal Accents: Left PSI Pressure Gauge & Right Shutoff Valve + Hazard Decal ----
    const gaugeBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGauge * 0.85, 0], [L.rGauge * 1.04, 0.012 * S], [L.rGauge * 1.04, 0.028 * S],
        [L.rGauge * 0.90, 0.032 * S], [0, 0.032 * S]
    ], 16), 0.14);
    const gaugeMesh = markNamedPart(makeMesh('receiver_psi_gauge', gaugeBezelGeo, matBrass));
    gaugeMesh.rotation.z = -Math.PI * 0.5;
    gaugeMesh.position.set(L.recW * 0.5 + 0.004 * S, L.recCenterY + 0.022 * S, L.recCenterZ - 0.072 * S);
    receiverGroup.add(gaugeMesh);
    gaugeBezelGeo.dispose();

    const gaugeDialMat = makeCanvasDecal('mat_flamer_psi_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2B3038';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#D93829';
        ctx2d.lineWidth = 16;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, -Math.PI * 0.18, Math.PI * 0.32);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#1E222A';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.25, cy - h * 0.16);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D93829';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#1E222A';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', cx, cy + h * 0.28, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.08 });

    mountSurfaceDecal('psi_gauge_face', gaugeMesh, gaugeDialMat, [L.rGauge * 1.62, L.rGauge * 1.62], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: receiverGroup
    });

    const valveStemGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.036 * S], [0.020 * S, 0.040 * S], [0, 0.044 * S]
    ], 10);
    const valveStem = makeMesh('right_valve_stem', valveStemGeo, matBrass);
    valveStem.rotation.z = Math.PI * 0.5;
    valveStem.position.set(-L.recW * 0.5 + 0.006 * S, L.recCenterY + 0.018 * S, L.recCenterZ - 0.072 * S);
    receiverGroup.add(valveStem);
    valveStemGeo.dispose();

    const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.008 * S, 8, 16);
    const valveWheel = markNamedPart(makeMesh('right_shutoff_valve', valveRimGeo, matTrim));
    valveWheel.rotation.y = Math.PI * 0.5;
    valveWheel.position.set(-L.recW * 0.5 - 0.032 * S, L.recCenterY + 0.018 * S, L.recCenterZ - 0.072 * S);
    receiverGroup.add(valveWheel);
    valveRimGeo.dispose();

    for (let k = 0; k < 2; k++) {
        const ang = k * Math.PI * 0.5;
        const dy = Math.sin(ang) * L.rValve;
        const dz = Math.cos(ang) * L.rValve;
        makeStrutBetween(`valve_spoke_${k}`,
            [-L.recW * 0.5 - 0.032 * S, L.recCenterY + 0.018 * S - dy, L.recCenterZ - 0.072 * S - dz],
            [-L.recW * 0.5 - 0.032 * S, L.recCenterY + 0.018 * S + dy, L.recCenterZ - 0.072 * S + dz],
            0.005 * S, matTrim, { embed: 0.003 * S, parent: receiverGroup }
        );
    }

    const hazardDecalMat = makeCanvasDecal('mat_flamer_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2A93B';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 32, 0);
            ctx2d.lineTo(i * 64 + 10, 44);
            ctx2d.lineTo(i * 64 - 22, 44);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PYRO-X7', w * 0.5, h * 0.56, w * 0.86);
        ctx2d.fillStyle = '#FF7B1C';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('MAX 450 PSI', w * 0.5, h * 0.84, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12 });

    mountSurfaceDecal('receiver_hazard_plate', shellMesh, hazardDecalMat, [0.135 * S, 0.068 * S], {
        face: '-x', offsetUV: [0.025 * S, 0], surfaceOffset: 0.005 * S, parent: receiverGroup
    });

    // ---- 7. Pressurized Fuel Canister(s) & Braided Feed Hoses (`hasTwinTanks` structure knob) ----
    const fuelGroup = markNamedPart(makeGroup('weapon_fuel_system'));
    animGroup.add(fuelGroup);

    const makeFuelCanisterGeo = (rad, len) => bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -len * 0.5],
        [rad * 0.55, -len * 0.49],
        [rad * 0.94, -len * 0.42],
        [rad, -len * 0.34],
        [rad, len * 0.34],
        [rad * 0.94, len * 0.42],
        [rad * 0.58, len * 0.48],
        [rad * 0.36, len * 0.50],
        [rad * 0.36, len * 0.54],
        [0, len * 0.54]
    ], 18), 0.14);

    const tankGeo = makeFuelCanisterGeo(L.rTank, L.tankLen);
    const bandGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rTank + 0.007 * S, -0.012 * S], [L.rTank + 0.007 * S, 0.012 * S], [0, 0.012 * S]
    ], 16);

    if (L.hasTwinTanks) {
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const tx = sx * L.tankOffsetX;
            const tank = makeMesh(`fuel_tank_${side}`, tankGeo, matPrimary);
            tank.rotation.x = Math.PI * 0.5;
            tank.position.set(tx, L.tankY, L.tankZ);
            fuelGroup.add(tank);

            for (const zb of [-0.24, 0.24]) {
                const band = makeMesh(`fuel_tank_band_${side}_${zb > 0 ? 'f' : 'b'}`, bandGeo, matCore);
                band.rotation.x = Math.PI * 0.5;
                band.position.set(tx, L.tankY, L.tankZ + zb * L.tankLen);
                fuelGroup.add(band);

                makeStrutBetween(`fuel_tank_strut_${side}_${zb > 0 ? 'f' : 'b'}`,
                    [sx * (L.recW * 0.42), L.recCenterY - 0.022 * S, L.tankZ + zb * L.tankLen],
                    [tx, L.tankY + L.rTank * 0.25, L.tankZ + zb * L.tankLen],
                    0.014 * S, matCore, { embed: 0.015 * S, parent: fuelGroup }
                );
            }

            const hoseGeo = makeTaperedTube([
                [tx, L.tankY, L.tankZ - L.tankLen * 0.46],
                [tx * 0.92, L.tankY + 0.025 * S, L.recRearZ - 0.035 * S],
                [sx * 0.030 * S, L.recCenterY + 0.012 * S, L.recRearZ - 0.022 * S],
                [sx * 0.022 * S, L.recCenterY + 0.012 * S, L.recRearZ + 0.012 * S]
            ], 0.012 * S, 14, 8);
            fuelGroup.add(makeMesh(`fuel_feed_hose_${side}`, hoseGeo, matHose));
            hoseGeo.dispose();
        }
    } else {
        const drum = makeMesh('fuel_tank_underslung', tankGeo, matPrimary);
        drum.rotation.x = Math.PI * 0.5;
        drum.position.set(0, L.singleTankY, L.singleTankZ);
        fuelGroup.add(drum);

        for (const zb of [-0.24, 0.24]) {
            const band = makeMesh(`fuel_drum_band_${zb > 0 ? 'f' : 'b'}`, bandGeo, matCore);
            band.rotation.x = Math.PI * 0.5;
            band.position.set(0, L.singleTankY, L.singleTankZ + zb * L.tankLen);
            fuelGroup.add(band);

            makeStrutBetween(`fuel_drum_mount_${zb > 0 ? 'f' : 'b'}`,
                [0, L.recBotY + 0.015 * S, L.singleTankZ + zb * L.tankLen],
                [0, L.singleTankY + L.rTank * 0.65, L.singleTankZ + zb * L.tankLen],
                0.018 * S, matCore, { embed: 0.016 * S, parent: fuelGroup }
            );
        }

        const singleHoseGeo = makeTaperedTube([
            [0, L.singleTankY + 0.010 * S, L.singleTankZ - L.tankLen * 0.46],
            [0.056 * S, L.singleTankY + 0.032 * S, L.recCenterZ - 0.025 * S],
            [0.068 * S, L.recCenterY - 0.012 * S, L.recCenterZ - 0.055 * S],
            [0.042 * S, L.recCenterY - 0.008 * S, L.recCenterZ - 0.055 * S]
        ], 0.013 * S, 14, 8);
        fuelGroup.add(makeMesh('fuel_drum_hose', singleHoseGeo, matHose));
        singleHoseGeo.dispose();
    }
    tankGeo.dispose();
    bandGeo.dispose();

    // ---- 8. Forward Pump / Offhand Foregrip (`recoil_slide_pivot`, prismatic -Z) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.offhandY, L.offhandZ], {
        role: 'pump_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const slideCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.062 * S, 0.138 * S, 0.012 * S, 2, 2.5));
    const slideCollar = makeMesh('pump_foregrip_body', slideCollarGeo, matGrip);
    recoilPivot.add(slideCollar);
    slideCollarGeo.dispose();

    const slideBrassGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.094 * S, 0.068 * S, 0.022 * S, 0.006 * S, 2, 2.4));
    for (const zs of [-0.062 * S, 0.062 * S]) {
        const cap = makeMesh(`pump_collar_${zs > 0 ? 'f' : 'b'}`, slideBrassGeo, matBrass);
        cap.position.set(0, 0, zs);
        recoilPivot.add(cap);
    }
    slideBrassGeo.dispose();

    makeStrutBetween('pump_barrel_bridge', [0, 0.024 * S, 0], [0, L.barrelY - L.offhandY, 0], 0.018 * S, matCore, {
        embed: 0.015 * S, parent: recoilPivot
    });

    // ---- 9. Heavy Barrel, Cooling Shroud, Flared Nozzle & Pilot Igniter (Zero +Z Bore Obstruction) ----
    const barrelGroup = markNamedPart(makeGroup('weapon_barrel_assembly'));
    animGroup.add(barrelGroup);

    const innerBarrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel, 0], [L.rBarrel, L.bLen * 0.88], [L.rBarrel * 0.82, L.bLen * 0.98], [0, L.bLen * 0.98]
    ], 16);
    const innerBarrel = makeMesh('barrel_main_tube', innerBarrelGeo, matCore);
    innerBarrel.rotation.x = Math.PI * 0.5;
    innerBarrel.position.set(0, L.barrelY, L.barrelStartZ);
    barrelGroup.add(innerBarrel);
    innerBarrelGeo.dispose();

    const shroudLen = L.bLen * 0.72;
    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShroud * 2.0, L.rShroud * 1.88, shroudLen, 0.014 * S, 2, 2.55));
    const shroudMesh = markNamedPart(makeMesh('barrel_heat_shroud', shroudGeo, matCore));
    shroudMesh.position.set(0, L.barrelY, L.barrelStartZ + shroudLen * 0.5 + 0.014 * S);
    barrelGroup.add(shroudMesh);
    shroudGeo.dispose();

    const finCount = Math.max(4, Math.round(barrelLength * 11));
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShroud * 2.16, L.rShroud * 2.02, 0.014 * S, 0.004 * S, 1, 2.3));
    for (let i = 0; i < finCount; i++) {
        const u = (i + 0.5) / finCount;
        const fin = makeMesh(`barrel_cooling_fin_${i + 1}`, finGeo, i % 2 === 0 ? matBrass : matPrimary);
        fin.position.set(0, L.barrelY, L.barrelStartZ + 0.028 * S + u * (shroudLen - 0.028 * S));
        barrelGroup.add(fin);
    }
    finGeo.dispose();

    const nozzleLen = 0.108 * S;
    const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.15, 0],
        [L.rBarrel * 1.38, nozzleLen * 0.25],
        [L.rNozzle * 0.82, nozzleLen * 0.58],
        [L.rNozzle, nozzleLen * 0.88],
        [L.rNozzle * 0.92, nozzleLen],
        [L.rBarrel * 0.65, nozzleLen],
        [L.rBarrel * 0.55, nozzleLen * 0.72],
        [0, nozzleLen * 0.72]
    ], 18), 0.16);
    const nozzleMesh = markNamedPart(makeMesh('barrel_projector_nozzle', nozzleGeo, matBrass));
    nozzleMesh.rotation.x = Math.PI * 0.5;
    nozzleMesh.position.set(0, L.barrelY, L.muzzleZ - nozzleLen);
    barrelGroup.add(nozzleMesh);
    nozzleGeo.dispose();

    // Under-barrel pilot gas tube & pilot flame igniter (strictly below bore & Z <= muzzleZ - 0.012*S)
    const pilotY = L.barrelY - L.rShroud - 0.020 * S;
    const pilotTipZ = L.muzzleZ - 0.018 * S;
    const pilotTubeGeo = makeTaperedTube([
        [0, L.recBotY + 0.020 * S, L.recFrontZ - 0.015 * S],
        [0, pilotY, L.barrelStartZ + 0.06 * S],
        [0, pilotY, pilotTipZ - 0.032 * S],
        [0, L.barrelY - L.rNozzle * 1.32, pilotTipZ]
    ], 0.008 * S, 12, 8);
    barrelGroup.add(makeMesh('pilot_gas_line', pilotTubeGeo, matBrass));
    pilotTubeGeo.dispose();

    const igniterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.038 * S, 0.006 * S, 2, 2.4));
    const igniterCap = makeMesh('pilot_igniter_bracket', igniterCapGeo, matCore);
    igniterCap.position.set(0, L.barrelY - L.rNozzle * 1.48, pilotTipZ - 0.012 * S);
    barrelGroup.add(igniterCap);
    igniterCapGeo.dispose();

    const pilotFlameGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
    pilotFlameGeo.scale(0.85, 1.35, 0.95);
    const pilotFlame = makeMesh('pilot_igniter_flame', pilotFlameGeo, matEmissive, false);
    pilotFlame.position.set(0, L.barrelY - L.rNozzle * 1.24, pilotTipZ);
    barrelGroup.add(pilotFlame);
    pilotFlameGeo.dispose();

    const glassLensGeo = new THREE.CylinderGeometry(L.rGauge * 0.84, L.rGauge * 0.84, 0.004 * S, 14);
    const gaugeGlass = makeMesh('psi_gauge_lens', glassLensGeo, matGlass, false);
    gaugeGlass.rotation.z = Math.PI * 0.5;
    gaugeGlass.position.set(L.recW * 0.5 + 0.039 * S, L.recCenterY + 0.022 * S, L.recCenterZ - 0.072 * S);
    receiverGroup.add(gaugeGlass);
    glassLensGeo.dispose();

    // ---- 10. Hardware Sockets & Analytical Physics Colliders ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY - 0.032 * S, L.offhandZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY, L.railCenterZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_flamethrower_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}