// Asset: rocket_battery_pack | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Trooper Rocket Power Cell Pickup | Rig: handheld_showcase (core_pivot)
// Proportions: vinyl_chibi G2 rounded aerospace hull + twin booster cells + recessed plasma sight bay

export const meta = {
    id: 'rocket_battery_pack',
    name: 'Rocket Battery Pack',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'power_cell', 'rocket_fuel_pack'],
    sceneTags: ['rocket', 'battery', 'power_cell', 'scifi', 'space', 'pickup', 'powerup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_orange', options: ['orbital_orange', 'ion_cobalt', 'hazard_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chargeLevel: { type: 'number', group: 'proportion', default: 0.80, min: 0.35, max: 1.0, step: 0.05 },
        cellHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasAeroFins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Booster Cell', values: { colorway: 'orbital_orange', accentColor: '', chargeLevel: 0.80, cellHeight: 1.0, hasAeroFins: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Reserve Micro-Pack', values: { colorway: 'ion_cobalt', accentColor: '', chargeLevel: 0.45, cellHeight: 0.85, hasAeroFins: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Heavy Launch Battery', values: { colorway: 'hazard_yellow', accentColor: '', chargeLevel: 1.0, cellHeight: 1.18, hasAeroFins: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Overcharged Night Core', values: { colorway: 'orbital_orange', accentColor: '#00E5FF', chargeLevel: 0.90, cellHeight: 1.05, hasAeroFins: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Ion Canister', values: { colorway: 'ion_cobalt', accentColor: '#FF3B6B', chargeLevel: 0.65, cellHeight: 1.10, hasAeroFins: false, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['plasma_fuel_canister', 'orbital_booster_jetpack', 'cryo_shield_battery', 'launch_pad_charger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeRecessedPanel, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, mountPivotAtLocal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_orange', 'ion_cobalt', 'hazard_yellow'], 'orbital_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chargeLevel = clamp(options.chargeLevel, 0.35, 1.0, 0.80);
    const cellHeight = clamp(options.cellHeight, 0.82, 1.22, 1.0);
    const hasAeroFins = options.hasAeroFins !== undefined ? Boolean(options.hasAeroFins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, chargeLevel, cellHeight, hasAeroFins, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        orbital_orange: { hull: '#D95B2B', glow: '#00E5FF', brass: '#D4A24C', chassis: '#3A414A', metal: '#B8C4D0' },
        ion_cobalt: { hull: '#2F6FD6', glow: '#38F2C6', brass: '#C9A85B', chassis: '#343C47', metal: '#C4D0DC' },
        hazard_yellow: { hull: '#E0A42A', glow: '#FF9E2C', brass: '#D48A3B', chassis: '#383C42', metal: '#B4BFC9' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.048 * S;
    const collarH = 0.036 * S;
    const hullH = 0.24 * S * cellHeight;
    const hullCenterY = baseH + collarH - 0.016 * S + hullH * 0.5;
    const hullTopY = hullCenterY + hullH * 0.5;
    const upperCollarH = 0.032 * S;
    const shoulderTopY = hullTopY + upperCollarH - 0.010 * S;
    const noseH = 0.074 * S;
    const noseTopY = shoulderTopY + noseH - 0.010 * S;
    const hullD = 0.156 * S;
    const hullFrontZ = hullD * 0.5;
    const bayH = hullH * 0.56;
    const bayCenterY = hullCenterY - hullH * 0.13;
    const plateH = Math.max(0.046 * S, hullH * 0.22);
    const plateY = bayCenterY + bayH * 0.5 + plateH * 0.5 + 0.008 * S;

    const L = strictLayout({
        S,
        chargeLevel,
        cellHeight,
        hasAeroFins,
        baseW: 0.244 * S,
        baseH,
        baseD: 0.194 * S,
        collarW: 0.220 * S,
        collarH,
        collarD: 0.172 * S,
        hullW: 0.198 * S,
        hullH,
        hullD,
        hullFrontZ,
        hullCenterY,
        hullTopY,
        upperCollarW: 0.182 * S,
        upperCollarH,
        upperCollarD: 0.142 * S,
        shoulderTopY,
        rNoseBot: 0.070 * S,
        rNoseTop: 0.048 * S,
        noseH,
        noseTopY,
        bayW: 0.116 * S,
        bayH,
        bayD: 0.040 * S,
        bayRecess: 0.026 * S,
        bayCenterY,
        plateW: 0.132 * S,
        plateH,
        plateD: 0.016 * S,
        plateY,
        rCell: 0.043 * S,
        rCore: 0.0095 * S,
        rGauge: 0.031 * S,
        totalH: noseTopY + 0.056 * S
    });

    const matHull = makeMat('mat_pack_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matChassis = makeMat('mat_pack_chassis', 'secondary_trim', {
        color: pal.chassis, roughness: 0.78, metalness: 0.06,
        microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_pack_rubber', 'secondary_trim', {
        color: '#2A2F36', roughness: 0.88, metalness: 0.02,
        microKind: 'rubber'
    });
    const matMetal = makeMat('mat_pack_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_pack_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_pack_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_pack_core', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matTelemetry = makeCanvasDecal('mat_pack_telemetry', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242D';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#E0A42A';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(24 + i * 32, h - 38);
            ctx.lineTo(40 + i * 32, h - 38);
            ctx.lineTo(28 + i * 32, h - 18);
            ctx.lineTo(12 + i * 32, h - 18);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('RB-09', 30, 86, w * 0.44);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('1200 kW', w - 28, 72, w * 0.42);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('THRUST CELL', w - 28, 108, w * 0.42);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.08, transparent: true });

    const matGauge = makeCanvasDecal('mat_pack_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#182028';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#8FD3F4';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.80, Math.PI * 0.75, Math.PI * 2.25);
        ctx.stroke();
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.80, Math.PI * 1.85, Math.PI * 2.25);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.58, cy - r * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('PWR', cx, cy + r * 0.55, r * 0.9);
    }, { size: 256, roughness: 0.20, metalness: 0.08, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pack_hull) matByName.mat_pack_hull.color.set(p.hull);
        if (matByName.mat_pack_chassis) matByName.mat_pack_chassis.color.set(p.chassis);
        if (matByName.mat_pack_metal) matByName.mat_pack_metal.color.set(p.metal);
        if (matByName.mat_pack_brass) matByName.mat_pack_brass.color.set(p.brass);
        if (matByName.mat_pack_core) {
            matByName.mat_pack_core.color.set(g);
            setDayEmissive(matByName.mat_pack_core, g, 0.38);
            setNightEmissive(matByName.mat_pack_core, g, 1.35);
        }
    });

    // 1. Primary Base Plinth, Lower Collar & Main Rocket Battery Hull
    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.020 * S, 2, 2.4));
    const baseMesh = markNamedPart(makeMesh('pack_base_plinth', baseGeo, matRubber));
    baseMesh.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const lowerCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.014 * S, 2, 2.4));
    const lowerCollar = markNamedPart(makeMesh('pack_lower_collar', lowerCollarGeo, matChassis));
    lowerCollar.position.set(0, L.baseH + L.collarH * 0.5 - 0.008 * S, 0);
    animGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    const hullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.026 * S, 2, 2.5, 0.94));
    const hullMesh = markNamedPart(makeMesh('pack_main_hull', hullGeo, matHull));
    hullMesh.position.set(0, L.hullCenterY, 0);
    animGroup.add(hullMesh);
    hullGeo.dispose();

    const upperCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperCollarW, L.upperCollarH, L.upperCollarD, 0.012 * S, 2, 2.4));
    const upperCollar = markNamedPart(makeMesh('pack_upper_collar', upperCollarGeo, matChassis));
    upperCollar.position.set(0, L.hullTopY + L.upperCollarH * 0.5 - 0.010 * S, 0);
    animGroup.add(upperCollar);
    upperCollarGeo.dispose();

    const noseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rNoseBot, 0], [L.rNoseBot, L.noseH * 0.24],
        [L.rNoseBot * 0.88, L.noseH * 0.58], [L.rNoseTop, L.noseH * 0.92],
        [L.rNoseTop * 0.92, L.noseH], [0, L.noseH]
    ], 18));
    const noseCap = markNamedPart(makeMesh('pack_nose_cap', noseGeo, matHull));
    noseCap.position.set(0, L.shoulderTopY - 0.010 * S, 0);
    animGroup.add(noseCap);
    noseGeo.dispose();

    // 2. Front Recessed Sight-Glass Bay & Energy Core Pivot
    const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.015 * S, L.bayRecess, 0.005 * S, { face: '+z' }));
    const bayMesh = markNamedPart(makeMesh('pack_sight_bay', bayGeo, matChassis));
    bayMesh.position.set(0, L.bayCenterY, L.hullFrontZ + L.bayD * 0.5 - 0.004 * S);
    animGroup.add(bayMesh);
    bayGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.bayCenterY, L.hullFrontZ + 0.021 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.003 * S, bobHz: 1.2 }
    });

    const usableCoreH = L.bayH - 0.038 * S;
    const activeCoreH = usableCoreH * L.chargeLevel;
    const coreBotY = -usableCoreH * 0.5;

    const coreRodGeo = makeLatheProfile([
        [0, coreBotY], [L.rCore * 0.82, coreBotY], [L.rCore, coreBotY + 0.008 * S],
        [L.rCore, coreBotY + activeCoreH - 0.008 * S], [L.rCore * 0.82, coreBotY + activeCoreH],
        [0, coreBotY + activeCoreH]
    ], 12);
    corePivot.add(markNamedPart(makeMesh('pack_plasma_core', coreRodGeo, matCore, false)));
    coreRodGeo.dispose();

    const coreCapGeo = makeLatheProfile([
        [0, 0], [L.rCore * 1.45, 0], [L.rCore * 1.45, 0.010 * S], [L.rCore * 1.10, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const coreCapBot = makeMesh('pack_core_cap_bot', coreCapGeo, matBrass);
    coreCapBot.position.set(0, coreBotY - 0.010 * S, 0);
    corePivot.add(coreCapBot);
    const coreCapTop = makeMesh('pack_core_cap_top', coreCapGeo, matBrass);
    coreCapTop.position.set(0, usableCoreH * 0.5 + 0.010 * S, 0);
    coreCapTop.rotation.z = Math.PI;
    corePivot.add(coreCapTop);
    coreCapGeo.dispose();

    const segCount = 5;
    const segBarGeo = makeRoundedBox(0.024 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < segCount; i++) {
        const frac = (i + 1) / segCount;
        const barY = L.bayCenterY - usableCoreH * 0.42 + (i / (segCount - 1)) * usableCoreH * 0.84;
        const barMat = frac <= L.chargeLevel + 0.08 ? matCore : matRubber;
        for (const [sideIdx, sx] of [-1, 1].entries()) {
            const bar = makeMesh(`pack_charge_bar_${sideIdx === 0 ? 'l' : 'r'}_${i + 1}`, segBarGeo, barMat, false);
            bar.position.set(sx * (L.bayW * 0.28), barY, L.hullFrontZ + 0.016 * S);
            animGroup.add(bar);
        }
    }
    segBarGeo.dispose();

    const glassGeo = makeRoundedBox(L.bayW - 0.028 * S, L.bayH - 0.028 * S, 0.003 * S, 0.001 * S, 1, 2.0);
    const glassMesh = markNamedPart(makeMesh('pack_sight_glass', glassGeo, matGlass, false));
    glassMesh.position.set(0, L.bayCenterY, L.hullFrontZ + 0.032 * S);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    // 3. Upper Front Telemetry Plate & Decal
    const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.005 * S, 1, 2.4));
    const frontPlate = markNamedPart(makeMesh('pack_front_plate', frontPlateGeo, matMetal));
    frontPlate.position.set(0, L.plateY, L.hullFrontZ + L.plateD * 0.5 - 0.004 * S);
    animGroup.add(frontPlate);
    frontPlateGeo.dispose();
    mountSurfaceDecal('pack_telemetry_decal', frontPlate, matTelemetry, [L.plateW * 0.86, L.plateH * 0.78], { face: '+z', surfaceOffset: 0.0045 });

    // 4. Twin Side Rocket Booster Cells + Clamp Bands + Nozzle Bells
    const cellLen = L.hullH * 0.90;
    const cellBotY = L.baseH + 0.016 * S;
    const cellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCell * 0.78, 0], [L.rCell, cellLen * 0.10],
        [L.rCell, cellLen * 0.82], [L.rCell * 0.74, cellLen * 0.95],
        [L.rCell * 0.36, cellLen], [0, cellLen]
    ], 16));
    const clampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCell * 0.96, 0], [L.rCell * 1.15, 0.003 * S],
        [L.rCell * 1.15, 0.022 * S], [L.rCell * 0.96, 0.025 * S]
    ], 16));
    const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCell * 0.76, 0], [L.rCell * 0.54, 0.022 * S],
        [L.rCell * 0.66, 0.032 * S], [0, 0.032 * S]
    ], 14));

    const cellOffsetX = L.hullW * 0.5 + L.rCell * 0.56;
    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const cx = sx * cellOffsetX;

        const cellMesh = markNamedPart(makeMesh(`pack_booster_cell_${tag}`, cellGeo, matMetal));
        cellMesh.position.set(cx, cellBotY, 0);
        animGroup.add(cellMesh);

        const clampBot = makeMesh(`pack_cell_clamp_bot_${tag}`, clampGeo, matChassis);
        clampBot.position.set(cx, cellBotY + cellLen * 0.16, 0);
        animGroup.add(clampBot);

        const clampTop = makeMesh(`pack_cell_clamp_top_${tag}`, clampGeo, matChassis);
        clampTop.position.set(cx, cellBotY + cellLen * 0.68, 0);
        animGroup.add(clampTop);

        const nozzleMesh = markNamedPart(makeMesh(`pack_cell_nozzle_${tag}`, nozzleGeo, matBrass));
        nozzleMesh.position.set(cx, cellBotY - 0.024 * S, 0);
        animGroup.add(nozzleMesh);
    }
    cellGeo.dispose();
    clampGeo.dispose();
    nozzleGeo.dispose();

    // 5. Top Carry Handle, Brass Terminals & Circular Voltage Gauge
    const handlePts = [
        [-0.060 * S, L.shoulderTopY - 0.008 * S, 0],
        [-0.062 * S, L.noseTopY + 0.034 * S, 0],
        [-0.038 * S, L.noseTopY + 0.056 * S, 0],
        [0.038 * S, L.noseTopY + 0.056 * S, 0],
        [0.062 * S, L.noseTopY + 0.034 * S, 0],
        [0.060 * S, L.shoulderTopY - 0.008 * S, 0]
    ];
    const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, 0.011 * S, 20, 8, { profile: 'round' }));
    animGroup.add(markNamedPart(makeMesh('pack_carry_handle', handleGeo, matChassis)));
    handleGeo.dispose();

    const gripGeo = makeRoundedBox(0.064 * S, 0.026 * S, 0.026 * S, 0.009 * S, 2, 2.3);
    const gripMesh = makeMesh('pack_handle_grip', gripGeo, matRubber);
    gripMesh.position.set(0, L.noseTopY + 0.055 * S, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gaugeBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.010 * S],
        [L.rGauge * 0.88, 0.014 * S], [0, 0.014 * S]
    ], 16));
    const gaugeBezel = markNamedPart(makeMesh('pack_top_gauge_bezel', gaugeBezelGeo, matBrass));
    gaugeBezel.position.set(0, L.noseTopY - 0.004 * S, 0);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();
    mountSurfaceDecal('pack_top_gauge_decal', gaugeBezel, matGauge, [L.rGauge * 1.56, L.rGauge * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const termGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.015 * S, 0.014 * S],
        [0.011 * S, 0.016 * S], [0.011 * S, 0.034 * S], [0, 0.034 * S]
    ], 12));
    for (const [idx, sx] of [-1, 1].entries()) {
        const term = makeMesh(`pack_terminal_${idx === 0 ? 'neg' : 'pos'}`, termGeo, matBrass);
        term.position.set(sx * 0.066 * S, L.shoulderTopY - 0.006 * S, 0.034 * S);
        animGroup.add(term);
    }
    termGeo.dispose();

    // 6. Back-3/4 Polish: Rear Radiator, Cooling Fins, Dock Port, Power Conduit & Side Antenna
    const rearRadW = L.hullW * 0.72;
    const rearRadH = L.hullH * 0.62;
    const rearRadD = 0.022 * S;
    const rearRadGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearRadW, rearRadH, rearRadD, 0.006 * S, 1, 2.3));
    const rearRad = markNamedPart(makeMesh('pack_rear_radiator', rearRadGeo, matChassis));
    rearRad.position.set(0, L.hullCenterY + 0.010 * S, -L.hullFrontZ - rearRadD * 0.5 + 0.006 * S);
    animGroup.add(rearRad);
    rearRadGeo.dispose();

    const rearFinGeo = makeRoundedBox(rearRadW * 0.86, 0.009 * S, 0.014 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const fy = L.hullCenterY - rearRadH * 0.28 + i * (rearRadH * 0.21);
        const rFin = makeMesh(`pack_rear_cooling_fin_${i + 1}`, rearFinGeo, matMetal);
        rFin.position.set(0, fy, -L.hullFrontZ - rearRadD + 0.002 * S);
        animGroup.add(rFin);
    }
    rearFinGeo.dispose();

    const dockGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.064 * S, 0.040 * S, 0.018 * S, 0.009 * S, 0.010 * S, 0.003 * S, { face: '-z' }));
    const dockMesh = makeMesh('pack_rear_dock_port', dockGeo, matBrass);
    dockMesh.position.set(0, L.baseH + L.collarH + 0.012 * S, -L.hullFrontZ - 0.007 * S);
    animGroup.add(dockMesh);
    dockGeo.dispose();

    const conduitPts = [
        [0.058 * S, L.hullTopY - 0.018 * S, -L.hullFrontZ + 0.006 * S],
        [0.072 * S, L.hullCenterY + 0.030 * S, -L.hullFrontZ - 0.024 * S],
        [0.062 * S, L.hullCenterY - 0.045 * S, -L.hullFrontZ - 0.020 * S],
        [0.036 * S, L.baseH + L.collarH + 0.010 * S, -L.hullFrontZ - 0.004 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.0085 * S, 14, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('pack_rear_conduit', conduitGeo, matRubber)));
    conduitGeo.dispose();

    // Asymmetric side telemetry antenna (+X upper shoulder)
    const antBaseGeo = makeLatheProfile([
        [0, 0], [0.013 * S, 0], [0.010 * S, 0.018 * S], [0.004 * S, 0.068 * S], [0, 0.070 * S]
    ], 10);
    const antMesh = makeMesh('pack_side_antenna', antBaseGeo, matMetal);
    antMesh.position.set(0.072 * S, L.shoulderTopY - 0.006 * S, -0.036 * S);
    animGroup.add(antMesh);
    antBaseGeo.dispose();

    const antTipGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    const antTip = makeMesh('pack_antenna_beacon', antTipGeo, matCore, false);
    antTip.position.set(0.072 * S, L.shoulderTopY + 0.064 * S, -0.036 * S);
    animGroup.add(antTip);
    antTipGeo.dispose();

    // 7. Structure Knob: Rocket Aero Stabilizer Fins & Front Protective Roll Guards
    if (L.hasAeroFins) {
        const sideFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0.018 * S],
            [0.062 * S, 0.0],
            [0.066 * S, 0.038 * S],
            [0.016 * S, 0.128 * S],
            [0, 0.128 * S]
        ], 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));

        const finY = L.baseH - 0.014 * S;
        const finL = markNamedPart(makeMesh('pack_aero_fin_l', sideFinGeo, matHull));
        finL.position.set(cellOffsetX + L.rCell * 0.72, finY, 0);
        animGroup.add(finL);

        const finRGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0.018 * S],
            [-0.062 * S, 0.0],
            [-0.066 * S, 0.038 * S],
            [-0.016 * S, 0.128 * S],
            [0, 0.128 * S]
        ], 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
        const finR = markNamedPart(makeMesh('pack_aero_fin_r', finRGeo, matHull));
        finR.position.set(-cellOffsetX - L.rCell * 0.72, finY, 0);
        animGroup.add(finR);
        sideFinGeo.dispose();
        finRGeo.dispose();

        const rearFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0.018 * S],
            [-0.056 * S, 0.0],
            [-0.058 * S, 0.034 * S],
            [-0.012 * S, 0.118 * S],
            [0, 0.118 * S]
        ], 0.014 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 }));
        const rearFin = markNamedPart(makeMesh('pack_aero_fin_rear', rearFinGeo, matHull));
        rearFin.position.set(0, finY, -L.hullFrontZ - 0.004 * S);
        animGroup.add(rearFin);
        rearFinGeo.dispose();

        for (const [idx, sx] of [-1, 1].entries()) {
            const gx = sx * (L.bayW * 0.5 + 0.010 * S);
            const guardPts = [
                [gx, L.bayCenterY - L.bayH * 0.42, L.hullFrontZ - 0.006 * S],
                [gx, L.bayCenterY - L.bayH * 0.38, L.hullFrontZ + L.bayD + 0.010 * S],
                [gx, L.bayCenterY + L.bayH * 0.38, L.hullFrontZ + L.bayD + 0.010 * S],
                [gx, L.bayCenterY + L.bayH * 0.42, L.hullFrontZ - 0.006 * S]
            ];
            const guardGeo = makeTaperedTube(guardPts, 0.0065 * S, 12, 6, { profile: 'round' });
            animGroup.add(makeMesh(`pack_roll_guard_${idx === 0 ? 'r' : 'l'}`, guardGeo, matMetal));
            guardGeo.dispose();
        }
    }

    // 8. Tertiary Hardware: Chunky Brass Rivets & Status LEDs
    const rivetGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 6);
    const rivetCoords = [
        [-0.082, L.baseH + L.collarH * 0.42, L.collarD * 0.5],
        [0.082, L.baseH + L.collarH * 0.42, L.collarD * 0.5],
        [-0.082, L.baseH + L.collarH * 0.42, -L.collarD * 0.5],
        [0.082, L.baseH + L.collarH * 0.42, -L.collarD * 0.5],
        [-0.068, L.hullTopY + L.upperCollarH * 0.32, L.upperCollarD * 0.5],
        [0.068, L.hullTopY + L.upperCollarH * 0.32, L.upperCollarD * 0.5]
    ];
    for (let i = 0; i < rivetCoords.length; i++) {
        const [rx, ry, rz] = rivetCoords[i];
        const riv = makeMesh(`pack_collar_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(rx * S, ry, rz);
        riv.rotation.x = Math.PI * 0.5;
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const [idx, sx] of [-1, 1].entries()) {
        const led = makeMesh(`pack_status_led_${idx === 0 ? 'r' : 'l'}`, ledGeo, matCore, false);
        led.position.set(sx * 0.036 * S, L.hullTopY + L.upperCollarH * 0.32, L.upperCollarD * 0.5 + 0.002 * S);
        animGroup.add(led);
    }
    ledGeo.dispose();

    // 9. Sockets & Analytical Physics Collider
    addSocket('pickup_center', animGroup, [0, L.hullCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_rocket_battery_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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