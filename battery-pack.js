// Asset: battery_pack | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Tactical sci-fi / industrial battery pack pickup with recessed sight-glass energy core,
// dynamic charge-level LED array, heavy-duty terminals, rear heat-sink fins, and carry handle.

export const meta = {
    id: 'battery_pack',
    name: 'Tactical Battery Pack',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'power_recharge'],
    sceneTags: ['battery', 'power_cell', 'energy', 'pickup', 'scifi', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_amber', options: ['industrial_amber', 'tactical_olive', 'cyber_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chargeLevel: { type: 'number', group: 'proportion', default: 0.85, min: 0.25, max: 1.0, step: 0.05 },
        cellTier: { type: 'select', group: 'structure', default: 'dual', options: ['single', 'dual', 'quad'] },
        hasCarryHandle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Industrial Dual-Cell Pack',
            values: { colorway: 'industrial_amber', accentColor: '', chargeLevel: 0.85, cellTier: 'dual', hasCarryHandle: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Cell',
            values: { colorway: 'tactical_olive', accentColor: '', chargeLevel: 0.40, cellTier: 'single', hasCarryHandle: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Heavy Quad-Cell Reserve',
            values: { colorway: 'cyber_cobalt', accentColor: '', chargeLevel: 1.0, cellTier: 'quad', hasCarryHandle: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Overcharged Night Core',
            values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', chargeLevel: 0.90, cellTier: 'dual', hasCarryHandle: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Quad Rack Module',
            values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', chargeLevel: 0.65, cellTier: 'quad', hasCarryHandle: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['tactical_med_stim', 'portable_charge_dock', 'plasma_ammo_cell', 'field_repair_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_amber', 'tactical_olive', 'cyber_cobalt'], 'industrial_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chargeLevel = clamp(options.chargeLevel, 0.25, 1.0, 0.85);
    const cellTier = pick(options.cellTier, ['single', 'dual', 'quad'], 'dual');
    const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, chargeLevel, cellTier, hasCarryHandle, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        industrial_amber: { chassis: '#E0922B', rubber: '#2E333B', metal: '#9AA7B5', energy: '#00E5FF', positive: '#D9433B' },
        tactical_olive: { chassis: '#4E6648', rubber: '#2B302C', metal: '#8B959E', energy: '#7CE838', positive: '#C93B4B' },
        cyber_cobalt: { chassis: '#2F6FD6', rubber: '#252B36', metal: '#B8C4D0', energy: '#00E5FF', positive: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_amber;
    const energyHex = resolveHex(accentColor, pal.energy);

    const tierW = cellTier === 'single' ? 0.24 : cellTier === 'quad' ? 0.38 : 0.32;
    const tierD = cellTier === 'single' ? 0.20 : cellTier === 'quad' ? 0.26 : 0.22;
    const tierH = cellTier === 'single' ? 0.29 : cellTier === 'quad' ? 0.34 : 0.31;
    const cellCount = cellTier === 'single' ? 1 : cellTier === 'quad' ? 3 : 2;

    const L = strictLayout({
        S,
        bodyW: tierW * S,
        bodyD: tierD * S,
        bodyH: tierH * S,
        baseH: 0.036 * S,
        topCapH: 0.028 * S,
        sightW: (tierW * 0.64) * S,
        sightH: (tierH * 0.44) * S,
        sightD: 0.036 * S,
        sightCenterY: (0.036 + tierH * 0.56) * S,
        ledCenterY: (0.036 + tierH * 0.87) * S,
        handleH: 0.072 * S,
        rPost: 0.022 * S,
        rCell: (cellTier === 'single' ? 0.024 : 0.019) * S,
        rBolt: 0.008 * S,
        rHandle: 0.013 * S,
        cellCount
    });

    const chassisBottomY = L.baseH - 0.008 * S;
    const chassisTopY = chassisBottomY + L.bodyH;
    const topDeckY = chassisTopY + L.topCapH - 0.006 * S;
    const frontZ = L.bodyD * 0.5;
    const rearZ = -L.bodyD * 0.5;

    const matChassis = makeMat('mat_pack_chassis', 'primary_surface', {
        color: pal.chassis,
        roughness: 0.44,
        metalness: 0.12,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'warm'
    });
    const matRubber = makeMat('mat_pack_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matMetal = makeMat('mat_pack_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_pack_brass', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matPositive = makeMat('mat_pack_pos_ring', 'cloth_accent', {
        color: pal.positive,
        roughness: 0.42,
        metalness: 0.08
    });
    const matGlass = makeMat('mat_pack_glass', 'glass_clear', {
        color: '#D8F3FF',
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.34,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matEnergy = makeMat('mat_pack_energy', 'emissive_core', {
        color: energyHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: energyHex,
        emissiveIntensity: nightMode ? 1.35 : 0.42,
        dayEmissive: energyHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: energyHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matLedOff = makeMat('mat_pack_led_off', 'secondary_trim', {
        color: '#20262E',
        roughness: 0.36,
        metalness: 0.10
    });

    const matFrontDecal = makeCanvasDecal('mat_pack_telemetry_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2B830';
        for (let x = -h; x < w + h; x += 48) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + 22, 0);
            ctx.lineTo(x - 10, 34);
            ctx.lineTo(x - 32, 34);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#6E7A8A';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 44, w - 20, h - 54);
        ctx.fillStyle = '#F2B830';
        ctx.beginPath();
        ctx.moveTo(64, 62);
        ctx.lineTo(36, 132);
        ctx.lineTo(58, 132);
        ctx.lineTo(44, 194);
        ctx.lineTo(94, 114);
        ctx.lineTo(68, 114);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('48V // LI-CELL', 114, 116, w - 134);
        ctx.fillStyle = '#9AA7B5';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('HIGH OUTPUT RESERVE', 114, 158, w - 134);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 22px monospace';
        ctx.fillText(`CLASS-${cellTier.toUpperCase()}  OP3D-48`, 114, 196, w - 134);
    }, { width: 512, height: 224, roughness: 0.42, metalness: 0.08, transparent: false });

    const matRearDecal = makeCanvasDecal('mat_pack_caution_decal', (ctx, w, h) => {
        ctx.fillStyle = '#20262E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#D9433B';
        ctx.fillRect(14, 14, w - 28, 48);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('CAUTION: HIGH CURRENT', 28, 48, w - 56);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('DO NOT PUNCTURE OR INCINERATE', 28, 102, w - 56);
        ctx.fillText('TEMP RANGE: -20C TO +65C', 28, 138, w - 56);
        for (let i = 0; i < 24; i++) {
            ctx.fillStyle = '#EEF5FB';
            const bw = (i % 3 === 0) ? 8 : 4;
            ctx.fillRect(28 + i * 18, 158, bw, 46);
        }
    }, { width: 512, height: 224, roughness: 0.48, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_amber;
        const g = rHex(applied.accentColor, p.energy);
        if (matByName.mat_pack_chassis) matByName.mat_pack_chassis.color.set(p.chassis);
        if (matByName.mat_pack_rubber) matByName.mat_pack_rubber.color.set(p.rubber);
        if (matByName.mat_pack_metal) matByName.mat_pack_metal.color.set(p.metal);
        if (matByName.mat_pack_pos_ring) matByName.mat_pack_pos_ring.color.set(p.positive);
        if (matByName.mat_pack_energy) {
            matByName.mat_pack_energy.color.set(g);
            setDayEmissive(matByName.mat_pack_energy, g, 0.42);
            setNightEmissive(matByName.mat_pack_energy, g, 1.35);
        }
    });

    // ---- 1. Primary Massing: Base Plinth, Main Chassis, Stepped Top Cap ----
    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.024 * S, L.baseH, L.bodyD + 0.024 * S, 0.010 * S, 2, 2.4));
    const baseMesh = makeMesh('pack_base_plinth', baseGeo, matRubber);
    baseMesh.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(markNamedPart(baseMesh));
    baseGeo.dispose();

    const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.018 * S, 2, 2.6, 0.96));
    const chassisMesh = makeMesh('pack_main_chassis', chassisGeo, matChassis);
    chassisMesh.position.set(0, chassisBottomY + L.bodyH * 0.5, 0);
    animGroup.add(markNamedPart(chassisMesh));
    chassisGeo.dispose();

    const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.024 * S, L.topCapH, L.bodyD - 0.024 * S, 0.008 * S, 2, 2.5));
    const topCapMesh = makeMesh('pack_top_cap', topCapGeo, matRubber);
    topCapMesh.position.set(0, chassisTopY + L.topCapH * 0.5 - 0.006 * S, 0);
    animGroup.add(markNamedPart(topCapMesh));
    topCapGeo.dispose();

    // ---- 2. Corner Shock Bumpers (4x) ----
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH * 0.78, 0.036 * S, 0.008 * S, 1, 2.4));
    for (const [bi, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const bumper = makeMesh(`pack_corner_bumper_${bi}`, bumperGeo, matRubber);
        bumper.position.set(sx * (L.bodyW * 0.5 - 0.008 * S), chassisBottomY + L.bodyH * 0.48, sz * (L.bodyD * 0.5 - 0.008 * S));
        animGroup.add(bumper);
    }
    bumperGeo.dispose();

    // ---- 3. Front Sight-Glass Bay & core_pivot Energy Cells ----
    const sightBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.sightW, L.sightH, L.sightD, 0.016 * S, 0.018 * S, 0.004 * S, { upAxis: '+z' }));
    const sightBezel = makeMesh('pack_sight_bezel', sightBezelGeo, matMetal);
    sightBezel.position.set(0, L.sightCenterY, frontZ + 0.010 * S);
    animGroup.add(markNamedPart(sightBezel));
    sightBezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.sightCenterY, frontZ + 0.018 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });

    const cellMaxH = L.sightH - 0.044 * S;
    const activeCellH = Math.max(0.028 * S, cellMaxH * chargeLevel);
    const cellSpacing = L.cellCount === 1 ? 0 : (L.sightW - 0.068 * S) / Math.max(1, L.cellCount);
    const cellStartX = -cellSpacing * (L.cellCount - 1) * 0.5;

    const coreShellGeo = makeLatheProfile([
        [0, -cellMaxH * 0.5], [L.rCell * 0.82, -cellMaxH * 0.5],
        [L.rCell * 0.82, cellMaxH * 0.5], [0, cellMaxH * 0.5]
    ], 12);
    const coreGlowGeo = makeLatheProfile([
        [0, -cellMaxH * 0.5 + 0.006 * S],
        [L.rCell, -cellMaxH * 0.5 + 0.006 * S],
        [L.rCell, -cellMaxH * 0.5 + 0.006 * S + activeCellH],
        [0, -cellMaxH * 0.5 + 0.006 * S + activeCellH]
    ], 12);
    const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCell * 1.12, 0], [L.rCell * 1.12, 0.010 * S], [0, 0.010 * S]
    ], 10));

    for (let i = 0; i < L.cellCount; i++) {
        const cx = cellStartX + i * cellSpacing;
        const spine = makeMesh(`pack_cell_spine_${i + 1}`, coreShellGeo, matLedOff, false);
        spine.position.set(cx, 0, -0.002 * S);
        corePivot.add(spine);

        const cellGlow = makeMesh(`pack_cell_core_${i + 1}`, coreGlowGeo, matEnergy, false);
        cellGlow.position.set(cx, 0, 0);
        corePivot.add(markNamedPart(cellGlow));

        const botCap = makeMesh(`pack_cell_cap_bot_${i + 1}`, endCapGeo, matBrass);
        botCap.position.set(cx, -cellMaxH * 0.5 - 0.002 * S, 0);
        corePivot.add(botCap);

        const topCap = makeMesh(`pack_cell_cap_top_${i + 1}`, endCapGeo, matBrass);
        topCap.position.set(cx, cellMaxH * 0.5 - 0.008 * S, 0);
        corePivot.add(topCap);
    }
    coreShellGeo.dispose();
    coreGlowGeo.dispose();
    endCapGeo.dispose();

    const sightGlassGeo = makeRoundedBox(L.sightW - 0.030 * S, L.sightH - 0.030 * S, 0.004 * S, 0.002 * S, 1, 2.2);
    const sightGlass = makeMesh('pack_sight_glass', sightGlassGeo, matGlass, false);
    sightGlass.position.set(0, L.sightCenterY, frontZ + 0.028 * S);
    animGroup.add(markNamedPart(sightGlass));
    sightGlassGeo.dispose();

    // Bezel corner hex bolts (4x)
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.008 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const [bi, sx, sy] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const bolt = makeMesh(`pack_bezel_bolt_${bi}`, boltGeo, matBrass);
        bolt.position.set(sx * (L.sightW * 0.5 - 0.010 * S), L.sightCenterY + sy * (L.sightH * 0.5 - 0.010 * S), frontZ + 0.030 * S);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // ---- 4. Front LED Charge Bar Array (5 Segments) ----
    const ledHousingW = L.sightW * 0.92;
    const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(ledHousingW, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.4));
    const ledHousing = makeMesh('pack_led_housing', ledHousingGeo, matRubber);
    ledHousing.position.set(0, L.ledCenterY, frontZ + 0.002 * S);
    animGroup.add(markNamedPart(ledHousing));
    ledHousingGeo.dispose();

    const litSegments = Math.max(1, Math.min(5, Math.round(chargeLevel * 5)));
    const segW = (ledHousingW - 0.032 * S) / 5;
    const ledSegGeo = makeRoundedBox(segW * 0.78, 0.012 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 5; i++) {
        const lx = -((5 - 1) * 0.5) * segW + i * segW;
        const led = makeMesh(`pack_led_seg_${i + 1}`, ledSegGeo, i < litSegments ? matEnergy : matLedOff, false);
        led.position.set(lx, L.ledCenterY, frontZ + 0.009 * S);
        animGroup.add(led);
    }
    ledSegGeo.dispose();

    // ---- 5. Front & Rear Telemetry Plates + Surface Decals ----
    const frontPlateW = L.sightW * 0.92;
    const frontPlateH = 0.068 * S;
    const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(frontPlateW, frontPlateH, 0.010 * S, 0.003 * S, 1, 2.4));
    const frontPlate = makeMesh('pack_front_plate', frontPlateGeo, matRubber);
    frontPlate.position.set(0, chassisBottomY + 0.052 * S, frontZ + 0.002 * S);
    animGroup.add(frontPlate);
    mountSurfaceDecal('pack_front_telemetry_decal', frontPlate, matFrontDecal, [frontPlateW * 0.90, frontPlateH * 0.84], {
        face: '+z',
        surfaceOffset: 0.0045
    });
    frontPlateGeo.dispose();

    const rearPlateW = L.bodyW * 0.68;
    const rearPlateH = 0.080 * S;
    const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearPlateW, rearPlateH, 0.010 * S, 0.003 * S, 1, 2.4));
    const rearPlate = makeMesh('pack_rear_plate', rearPlateGeo, matRubber);
    rearPlate.position.set(0, chassisBottomY + 0.064 * S, rearZ - 0.002 * S);
    animGroup.add(rearPlate);
    mountSurfaceDecal('pack_rear_caution_decal', rearPlate, matRearDecal, [rearPlateW * 0.90, rearPlateH * 0.84], {
        face: '-z',
        surfaceOffset: 0.0045
    });
    rearPlateGeo.dispose();

    // ---- 6. Rear Aluminum Heat-Sink Fins (Back-3/4 Polish) ----
    const finCount = cellTier === 'quad' ? 6 : 4;
    const finSpanW = L.bodyW * 0.62;
    const finStep = finSpanW / Math.max(1, finCount - 1);
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.bodyH * 0.48, 0.026 * S, 0.003 * S, 1, 2.3));
    for (let i = 0; i < finCount; i++) {
        const fx = -finSpanW * 0.5 + i * finStep;
        const fin = makeMesh(`pack_rear_heatsink_${i + 1}`, finGeo, matMetal);
        fin.position.set(fx, chassisBottomY + L.bodyH * 0.68, rearZ - 0.006 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // ---- 7. Top Power Terminals, Guards & Diagnostic Port (Top-Down Polish) ----
    const termX = L.bodyW * 0.28;
    const termZ = cellTier === 'quad' ? L.bodyD * 0.14 : 0;
    const postGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPost, 0], [L.rPost, 0.022 * S],
        [L.rPost * 0.72, 0.025 * S], [L.rPost * 0.72, 0.044 * S],
        [L.rPost * 0.92, 0.047 * S], [L.rPost * 0.92, 0.056 * S], [0, 0.058 * S]
    ], 14));
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.38, 0], [L.rPost * 1.38, 0.014 * S], [L.rPost * 1.05, 0.018 * S], [0, 0.018 * S]
    ], 14);

    const posPost = makeMesh('pack_terminal_pos', postGeo, matBrass);
    posPost.position.set(termX, topDeckY - 0.004 * S, termZ);
    animGroup.add(markNamedPart(posPost));

    const posCollar = makeMesh('pack_terminal_pos_collar', collarGeo, matPositive);
    posCollar.position.set(termX, topDeckY - 0.004 * S, termZ);
    animGroup.add(posCollar);

    const negPost = makeMesh('pack_terminal_neg', postGeo, matMetal);
    negPost.position.set(-termX, topDeckY - 0.004 * S, termZ);
    animGroup.add(markNamedPart(negPost));

    const negCollar = makeMesh('pack_terminal_neg_collar', collarGeo, matRubber);
    negCollar.position.set(-termX, topDeckY - 0.004 * S, termZ);
    animGroup.add(negCollar);

    if (cellTier === 'quad') {
        const auxPostGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rPost * 0.76, 0], [L.rPost * 0.76, 0.036 * S], [0, 0.038 * S]
        ], 12));
        for (const [ai, sx] of [[1, 1], [2, -1]]) {
            const auxPost = makeMesh(`pack_aux_terminal_${ai}`, auxPostGeo, ai === 1 ? matBrass : matMetal);
            auxPost.position.set(sx * termX, topDeckY - 0.004 * S, -L.bodyD * 0.20);
            animGroup.add(auxPost);
        }
        auxPostGeo.dispose();
    }
    postGeo.dispose();
    collarGeo.dispose();

    const diagCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.024 * S, 0.016 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]
    ], 12));
    const diagCap = makeMesh('pack_diagnostic_port', diagCapGeo, matMetal);
    diagCap.position.set(0, topDeckY - 0.004 * S, L.bodyD * 0.16);
    animGroup.add(markNamedPart(diagCap));
    diagCapGeo.dispose();

    // Asymmetric right-shoulder charge dongle / voltage cap
    const auxCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.024 * S], [0.014 * S, 0.028 * S], [0, 0.028 * S]
    ], 10));
    auxCapGeo.rotateZ(Math.PI * 0.5);
    const auxCap = makeMesh('pack_side_charge_cap', auxCapGeo, matBrass);
    auxCap.position.set(-L.bodyW * 0.5 + 0.004 * S, chassisTopY - 0.044 * S, L.bodyD * 0.16);
    animGroup.add(auxCap);
    auxCapGeo.dispose();

    // ---- 8. Side Power Bus Conduits (Dual & Quad Tiers) ----
    if (cellTier !== 'single') {
        for (const [si, sx] of [[1, 1], [2, -1]]) {
            const busPts = [
                [sx * (L.bodyW * 0.5 - 0.006 * S), chassisBottomY + 0.06 * S, 0],
                [sx * (L.bodyW * 0.5 + 0.018 * S), chassisBottomY + 0.09 * S, 0],
                [sx * (L.bodyW * 0.5 + 0.018 * S), chassisTopY - 0.07 * S, 0],
                [sx * (L.bodyW * 0.5 - 0.006 * S), chassisTopY - 0.04 * S, 0]
            ];
            const busGeo = makeTaperedTube(busPts, 0.010 * S, 12, 8, { profile: 'round' });
            animGroup.add(makeMesh(`pack_side_bus_conduit_${si}`, busGeo, matMetal));
            busGeo.dispose();
        }
    }

    // ---- 9. Optional Carry Handle & Side Locking Clasps ----
    if (hasCarryHandle) {
        const hSpan = L.bodyW * 0.38;
        const hZ = -L.bodyD * 0.08;
        const handlePts = [
            [-hSpan, topDeckY - 0.008 * S, hZ],
            [-hSpan, topDeckY + L.handleH * 0.82, hZ],
            [-hSpan * 0.72, topDeckY + L.handleH, hZ],
            [hSpan * 0.72, topDeckY + L.handleH, hZ],
            [hSpan, topDeckY + L.handleH * 0.82, hZ],
            [hSpan, topDeckY - 0.008 * S, hZ]
        ];
        const handleGeo = makeTaperedTube(handlePts, L.rHandle, 18, 10, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('pack_carry_handle', handleGeo, matMetal)));
        handleGeo.dispose();

        const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(hSpan * 1.15, L.rHandle * 2.5, L.rHandle * 2.5, 0.008 * S, 2, 2.5));
        const gripMesh = makeMesh('pack_handle_grip', gripGeo, matRubber);
        gripMesh.position.set(0, topDeckY + L.handleH, hZ);
        animGroup.add(markNamedPart(gripMesh));
        gripGeo.dispose();

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.038 * S, 0.005 * S, 1, 2.3));
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.056 * S, 0.040 * S, 0.004 * S, 1, 2.4));
        for (const [ci, sx] of [[1, 1], [2, -1]]) {
            const bracket = makeMesh(`pack_handle_bracket_${ci}`, bracketGeo, matRubber);
            bracket.position.set(sx * hSpan, topDeckY + 0.004 * S, hZ);
            animGroup.add(bracket);

            const clasp = makeMesh(`pack_side_clasp_${ci}`, claspGeo, matMetal);
            clasp.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), chassisBottomY + L.bodyH * 0.52, -L.bodyD * 0.14);
            animGroup.add(clasp);
        }
        bracketGeo.dispose();
        claspGeo.dispose();
    }

    // ---- 10. Sockets & Analytical Collider ----
    addSocket('pickup_center', animGroup, [0, L.baseH + L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_battery_pack_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}