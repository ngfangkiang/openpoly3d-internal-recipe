// Asset: underwater_laser_cutter | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'underwater_laser_cutter',
    name: 'Underwater Laser Cutter',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'prismatic_recoil'],
    sceneTags: ['weapon', 'tool', 'scifi', 'underwater', 'laser', 'cutter', 'salvage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_yellow', options: ['abyssal_yellow', 'rescue_orange', 'deep_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.46, step: 0.04 },
        shroudWidth: { type: 'number', group: 'proportion', default: 0.15, min: 0.12, max: 0.20, step: 0.02 },
        hasSideTank: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Salvage MK-IV', values: { colorway: 'abyssal_yellow', accentColor: '', barrelLength: 0.34, shroudWidth: 0.15, hasSideTank: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Diver Torch', values: { colorway: 'rescue_orange', accentColor: '', barrelLength: 0.24, shroudWidth: 0.12, hasSideTank: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Hull Breacher', values: { colorway: 'abyssal_yellow', accentColor: '', barrelLength: 0.46, shroudWidth: 0.20, hasSideTank: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Deep Trench Night-Ops', values: { colorway: 'deep_cobalt', accentColor: '#00E5FF', barrelLength: 0.38, shroudWidth: 0.15, hasSideTank: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide-Shroud Cutter', values: { colorway: 'rescue_orange', accentColor: '#FF9E2C', barrelLength: 0.30, shroudWidth: 0.19, hasSideTank: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['abyssal_diving_helmet', 'salvage_scuba_tank', 'deep_sea_salvage_crate', 'underwater_plasma_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeCogPoints,
        makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_yellow', 'rescue_orange', 'deep_cobalt'], 'abyssal_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.24, 0.46, 0.34);
    const shroudWidth = clamp(options.shroudWidth, 0.12, 0.20, 0.15);
    const hasSideTank = options.hasSideTank !== undefined ? Boolean(options.hasSideTank) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, shroudWidth, hasSideTank, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic', hostRoleTrack: 'scifi_trooper' });

    const PALETTES = {
        abyssal_yellow: { hull: '#E8B429', chassis: '#3A434E', rubber: '#252A30', steel: '#BCC8D4', brass: '#D49642', glow: '#00E5FF' },
        rescue_orange: { hull: '#E05A2B', chassis: '#363D47', rubber: '#23272D', steel: '#C2CEDB', brass: '#D4A24C', glow: '#FF9E2C' },
        deep_cobalt: { hull: '#2E6BC6', chassis: '#323A46', rubber: '#22262C', steel: '#C8D4E0', brass: '#D4A24C', glow: '#00F0FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rGrip: 0.025 * S,
        gripTopY: 0.070 * S,
        gripBotY: -0.098 * S,
        barrelY: 0.132 * S,
        receiverW: Math.max(0.116, shroudWidth * 0.86) * S,
        receiverH: 0.142 * S,
        receiverL: 0.185 * S,
        receiverZ: 0.040 * S,
        batteryW: Math.max(0.096, shroudWidth * 0.72) * S,
        batteryH: 0.118 * S,
        batteryL: 0.132 * S,
        batteryZ: -0.102 * S,
        coreZ: 0.175 * S,
        coreLen: 0.096 * S,
        rCore: 0.026 * S,
        rGlass: 0.044 * S,
        shroudBaseZ: 0.220 * S,
        barrelLen: barrelLength * S,
        shroudW: shroudWidth * S,
        shroudH: Math.max(0.106, shroudWidth * 0.74) * S,
        rBarrel: 0.024 * S,
        muzzleZ: (0.220 + barrelLength) * S,
        recoilStroke: 0.032 * S,
        rTank: 0.030 * S,
        tankLen: 0.175 * S,
        tankX: (Math.max(0.116, shroudWidth * 0.86) * 0.5 + 0.036) * S,
        tankY: 0.118 * S,
        tankZ: 0.042 * S,
        hasSideTank
    });

    const matHull = makeMat('mat_cutter_hull', 'primary_surface', { color: pal.hull, roughness: 0.42, metalness: 0.06, microKind: 'panel_lines' });
    const matRubber = makeMat('mat_cutter_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matChassis = makeMat('mat_cutter_chassis', 'metal_hardware', { color: pal.chassis, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matSteel = makeMat('mat_cutter_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_cutter_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matGlass = makeMat('mat_cutter_glass', 'glass_clear', {
        color: '#9BE4FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_cutter_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const hudDecalMat = makeCanvasDecal('mat_cutter_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#111922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('LASER CUTTER MK4', 28, 56, w - 56);
        ctx2d.fillStyle = '#E8F4FA';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('300M  |  PWR 98%', 28, 104, w - 56);
        for (let i = 0; i < 8; i++) {
            ctx2d.fillStyle = i < 6 ? glowHex : '#FF9E2C';
            ctx2d.fillRect(28 + i * 54, 134, 42, 46);
        }
        ctx2d.fillStyle = '#2A3440';
        ctx2d.fillRect(28, 198, w - 56, 30);
        ctx2d.fillStyle = pal.hull;
        for (let x = 28; x < w - 44; x += 36) {
            ctx2d.fillRect(x, 198, 20, 30);
        }
    }, {
        width: 512, height: 256, roughness: 0.16, metalness: 0.10, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const dialDecalMat = makeCanvasDecal('mat_cutter_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#182028';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (-0.75 + (i / 11) * 1.5) * Math.PI - Math.PI * 0.5;
            ctx2d.strokeStyle = i >= 9 ? '#FF4D4D' : '#E6F2F8';
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * h * 0.40);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.22, cy - h * 0.22);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#DCE8F0';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, cy + h * 0.28, w * 0.5);
    }, { width: 256, height: 256, roughness: 0.18, metalness: 0.12, clipCircle: true });

    const hazardDecalMat = makeCanvasDecal('mat_cutter_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8B429';
        ctx2d.fillRect(10, 10, w - 20, 44);
        ctx2d.fillStyle = '#181C20';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION LASER', w * 0.5, 42, w - 32);
        ctx2d.fillStyle = '#E8F2F8';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('CLASS 4 HYDRO', w * 0.5, 96, w - 32);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cutter_hull) matByName.mat_cutter_hull.color.set(p.hull);
        if (matByName.mat_cutter_chassis) matByName.mat_cutter_chassis.color.set(p.chassis);
        if (matByName.mat_cutter_brass) matByName.mat_cutter_brass.color.set(p.brass);
        if (matByName.mat_cutter_core) {
            matByName.mat_cutter_core.color.set(g);
            setDayEmissive(matByName.mat_cutter_core, g, 0.45);
            setNightEmissive(matByName.mat_cutter_core, g, 1.55);
        }
        if (matByName.mat_cutter_hud) {
            setDayEmissive(matByName.mat_cutter_hud, g, 0.25);
            setNightEmissive(matByName.mat_cutter_hud, g, 0.95);
        }
    });

    // 1. Ergonomic Diving Grip & Gloved Trigger Guard (Centered at [0, 0, 0])
    const gripGeo = makeLatheProfile([
        [0, L.gripBotY],
        [L.rGrip * 1.18, L.gripBotY],
        [L.rGrip * 1.15, L.gripBotY + 0.020 * S],
        [L.rGrip * 0.96, -0.025 * S],
        [L.rGrip * 1.06, 0.015 * S],
        [L.rGrip * 0.94, L.gripTopY - 0.015 * S],
        [L.rGrip * 1.16, L.gripTopY],
        [0, L.gripTopY]
    ], 16, [0.92, 1.0, 1.38]);
    const gripMesh = markNamedPart(makeMesh('cutter_grip_core', gripGeo, matChassis));
    gripMesh.rotation.x = -0.16;
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(
        (y) => L.rGrip * (1.02 + 0.06 * Math.sin(y * 36)) * 1.05,
        L.gripBotY + 0.022 * S,
        L.gripTopY - 0.018 * S,
        { turns: 4.5, samples: 44, thickness: 0.005 * S, width: 0.018 * S, embed: 0.002 * S, profile: 'strap' }
    );
    const gripWrap = makeMesh('cutter_grip_wrap', gripWrapGeo, matRubber);
    gripWrap.scale.set(0.94, 1.0, 1.34);
    gripWrap.rotation.x = -0.16;
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.030 * S, 0.082 * S, 0.010 * S, 2, 2.5));
    const buttCap = markNamedPart(makeMesh('cutter_grip_butt', buttGeo, matHull));
    buttCap.position.set(0, L.gripBotY - 0.008 * S, -0.014 * S);
    animGroup.add(buttCap);
    buttGeo.dispose();

    const lanyardGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
    const lanyardRing = makeMesh('cutter_lanyard_ring', lanyardGeo, matSteel);
    lanyardRing.position.set(0, L.gripBotY - 0.022 * S, -0.044 * S);
    lanyardRing.rotation.y = Math.PI * 0.5;
    animGroup.add(lanyardRing);
    lanyardGeo.dispose();

    const guardPts = [
        [0.012 * S, L.gripBotY + 0.005 * S],
        [0.095 * S, L.gripBotY + 0.010 * S],
        [0.118 * S, 0.015 * S],
        [0.108 * S, 0.072 * S],
        [0.086 * S, 0.072 * S],
        [0.094 * S, 0.018 * S],
        [0.078 * S, L.gripBotY + 0.028 * S],
        [0.012 * S, L.gripBotY + 0.025 * S]
    ];
    const triggerGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.028 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }));
    const triggerGuard = markNamedPart(makeMesh('cutter_trigger_guard', triggerGuardGeo, matChassis));
    animGroup.add(triggerGuard);
    triggerGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.042 * S, 0.056 * S], [0.068 * S, 0.056 * S],
        [0.074 * S, 0.005 * S], [0.054 * S, -0.008 * S], [0.044 * S, 0.016 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }));
    const triggerMesh = markNamedPart(makeMesh('cutter_trigger', triggerGeo, matBrass));
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // 2. Main Hard-Surface Receiver & Top Telemetry Deck
    const recCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.88, L.receiverH * 0.86, L.receiverL, 0.018 * S, 2, 2.55));
    const recCore = markNamedPart(makeMesh('cutter_receiver_core', recCoreGeo, matChassis));
    recCore.position.set(0, L.barrelY, L.receiverZ);
    animGroup.add(recCore);
    recCoreGeo.dispose();

    const cowlPts = [
        [-0.056 * S, 0.020 * S],
        [0.136 * S, 0.020 * S],
        [0.148 * S, 0.058 * S],
        [0.118 * S, 0.096 * S],
        [-0.036 * S, 0.096 * S],
        [-0.064 * S, 0.062 * S]
    ];
    const topCowlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cowlPts, L.receiverW * 1.02, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const topCowl = markNamedPart(makeMesh('cutter_upper_cowling', topCowlGeo, matHull));
    topCowl.position.set(0, L.barrelY - 0.016 * S, 0);
    animGroup.add(topCowl);
    topCowlGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.022 * S, 0.120 * S, 0.006 * S, 2, 2.5));
    const topRail = markNamedPart(makeMesh('cutter_top_rail', railGeo, matChassis));
    topRail.position.set(0, L.barrelY + 0.088 * S, L.receiverZ + 0.010 * S);
    animGroup.add(topRail);
    railGeo.dispose();

    const hudPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.66, 0.024 * S, 0.064 * S, 0.006 * S, 2, 2.5));
    const hudPod = markNamedPart(makeMesh('cutter_hud_housing', hudPodGeo, matChassis));
    hudPod.position.set(0, L.barrelY + 0.084 * S, L.receiverZ - 0.088 * S);
    animGroup.add(hudPod);
    hudPodGeo.dispose();

    mountSurfaceDecal('cutter_hud_screen', hudPod, hudDecalMat, [L.receiverW * 0.56, 0.046 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    for (const sx of [-1, 1]) {
        const sideRecGeo = makeRecessedPanel(0.022 * S, 0.066 * S, 0.118 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const sideRec = makeMesh(`cutter_side_recess_${sx > 0 ? 'l' : 'r'}`, sideRecGeo, matChassis);
        sideRec.position.set(sx * (L.receiverW * 0.50 + 0.004 * S), L.barrelY + 0.014 * S, L.receiverZ + 0.006 * S);
        animGroup.add(sideRec);
        sideRecGeo.dispose();
    }

    const hazardPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.046 * S, 0.086 * S, 0.004 * S, 2, 2.4));
    const hazardPlate = markNamedPart(makeMesh('cutter_right_placard', hazardPlateGeo, matHull));
    hazardPlate.position.set(-(L.receiverW * 0.50 + 0.010 * S), L.barrelY + 0.014 * S, L.receiverZ + 0.006 * S);
    animGroup.add(hazardPlate);
    hazardPlateGeo.dispose();

    mountSurfaceDecal('cutter_hazard_decal', hazardPlate, hazardDecalMat, [0.072 * S, 0.036 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const safetyLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.024 * S, 0.036 * S, 0.005 * S, 2, 2.4));
    const safetyLatch = makeMesh('cutter_safety_latch', safetyLatchGeo, matBrass);
    safetyLatch.position.set(-(L.receiverW * 0.48 + 0.006 * S), L.barrelY - 0.038 * S, L.receiverZ - 0.038 * S);
    animGroup.add(safetyLatch);
    safetyLatchGeo.dispose();

    // 3. Rear Pressurized Power Cell & Back-3/4 Gauge Detail
    const batGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.batteryW, L.batteryH, L.batteryL, 0.016 * S, 2, 2.55));
    const batHousing = markNamedPart(makeMesh('cutter_battery_pack', batGeo, matHull));
    batHousing.position.set(0, L.barrelY - 0.004 * S, L.batteryZ);
    animGroup.add(batHousing);
    batGeo.dispose();

    const batCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.batteryW + 0.014 * S, L.batteryH + 0.012 * S, 0.026 * S, 0.008 * S, 2, 2.5));
    const batCollar = makeMesh('cutter_battery_collar', batCollarGeo, matRubber);
    batCollar.position.set(0, L.barrelY - 0.004 * S, L.batteryZ + L.batteryL * 0.38);
    animGroup.add(batCollar);
    batCollarGeo.dispose();

    const rearCapGeo = makeRecessedPanel(L.batteryW * 0.82, L.batteryH * 0.78, 0.022 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
    const rearCap = markNamedPart(makeMesh('cutter_rear_bulkhead', rearCapGeo, matChassis));
    rearCap.position.set(0, L.barrelY - 0.004 * S, L.batteryZ - L.batteryL * 0.50 - 0.004 * S);
    animGroup.add(rearCap);
    rearCapGeo.dispose();

    const gaugePodGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.030 * S, 0.010 * S], [0.025 * S, 0.018 * S], [0, 0.018 * S]
    ], 16);
    const gaugePod = markNamedPart(makeMesh('cutter_rear_gauge_bezel', gaugePodGeo, matBrass));
    gaugePod.rotation.x = -Math.PI * 0.5;
    gaugePod.position.set(0, L.barrelY + 0.006 * S, L.batteryZ - L.batteryL * 0.50 - 0.004 * S);
    animGroup.add(gaugePod);
    gaugePodGeo.dispose();

    mountSurfaceDecal('cutter_rear_pressure_dial', gaugePod, dialDecalMat, [0.044 * S, 0.044 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    for (const sx of [-1, 1]) {
        const prongGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.4);
        const chargeProng = makeMesh(`cutter_charge_pin_${sx > 0 ? 'l' : 'r'}`, prongGeo, matSteel);
        chargeProng.position.set(sx * 0.024 * S, L.barrelY - 0.038 * S, L.batteryZ - L.batteryL * 0.50 - 0.010 * S);
        animGroup.add(chargeProng);
        prongGeo.dispose();
    }

    // 4. Visible Plasma Core Chamber (core_pivot + Armored Cage + Glass Viewport)
    const chamberRearZ = L.coreZ - L.coreLen * 0.50;
    const chamberFrontZ = L.coreZ + L.coreLen * 0.50;

    const bulkheadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.92, L.shroudH * 0.96, 0.024 * S, 0.008 * S, 2, 2.5));
    const rearBulkhead = makeMesh('cutter_chamber_rear_ring', bulkheadGeo, matSteel);
    rearBulkhead.position.set(0, L.barrelY, chamberRearZ);
    animGroup.add(rearBulkhead);

    const frontBulkhead = makeMesh('cutter_chamber_front_ring', bulkheadGeo, matSteel);
    frontBulkhead.position.set(0, L.barrelY, chamberFrontZ);
    animGroup.add(frontBulkhead);
    bulkheadGeo.dispose();

    const glassCylGeo = makeLatheProfile([
        [L.rGlass * 0.88, -L.coreLen * 0.48],
        [L.rGlass, -L.coreLen * 0.42],
        [L.rGlass, L.coreLen * 0.42],
        [L.rGlass * 0.88, L.coreLen * 0.48]
    ], 18);
    const glassViewport = markNamedPart(makeMesh('cutter_core_viewport', glassCylGeo, matGlass, false));
    glassViewport.rotation.x = Math.PI * 0.5;
    glassViewport.position.set(0, L.barrelY, L.coreZ);
    animGroup.add(glassViewport);
    glassCylGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const crystalMesh = makeMesh('cutter_plasma_crystal', crystalGeo, matCore, false);
    crystalMesh.scale.set(0.85, 0.85, 1.85);
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const focusRingGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.005 * S, 6, 14);
    for (const sz of [-1, 1]) {
        const fRing = makeMesh(`cutter_focus_ring_${sz > 0 ? 'f' : 'b'}`, focusRingGeo, matBrass);
        fRing.position.set(0, 0, sz * 0.026 * S);
        corePivot.add(fRing);
    }
    focusRingGeo.dispose();

    const cageRadius = L.rGlass + 0.011 * S;
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const cx = Math.cos(ang) * cageRadius;
        const cy = L.barrelY + Math.sin(ang) * cageRadius;
        makeStrutBetween(`cutter_cage_bar_${i + 1}`, [cx, cy, chamberRearZ], [cx, cy, chamberFrontZ], 0.0075 * S, matChassis, {
            embed: 0.010 * S, radialSeg: 8, parent: animGroup
        });
    }

    // 5. Reciprocating Thermal Shroud & Laser Focusing Barrel (recoil_slide_pivot, -Z stroke)
    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.shroudBaseZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    const shroudLen = L.barrelLen * 0.58;
    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW, L.shroudH, shroudLen, 0.016 * S, 2, 2.55), 0.14);
    const shroudMesh = markNamedPart(makeMesh('cutter_front_shroud', shroudGeo, matHull));
    shroudMesh.position.set(0, 0, shroudLen * 0.50 - 0.006 * S);
    recoilSlidePivot.add(shroudMesh);
    shroudGeo.dispose();

    const foregripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.56, 0.044 * S, shroudLen * 0.72, 0.010 * S, 2, 2.5));
    const foregripLug = markNamedPart(makeMesh('cutter_under_foregrip', foregripGeo, matRubber));
    foregripLug.position.set(0, -(L.shroudH * 0.50 + 0.014 * S), shroudLen * 0.48);
    recoilSlidePivot.add(foregripLug);
    foregripGeo.dispose();

    const barrelGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rBarrel * 1.32, -0.012 * S],
        [L.rBarrel * 1.32, shroudLen * 0.92],
        [L.rBarrel * 1.05, shroudLen * 0.98],
        [L.rBarrel * 1.05, L.barrelLen * 0.84],
        [L.rBarrel * 1.36, L.barrelLen * 0.88],
        [L.rBarrel * 1.36, L.barrelLen * 0.96],
        [L.rBarrel * 0.92, L.barrelLen],
        [0, L.barrelLen]
    ], 18);
    const barrelMesh = markNamedPart(makeMesh('cutter_laser_barrel', barrelGeo, matSteel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilSlidePivot.add(barrelMesh);
    barrelGeo.dispose();

    const finCount = 3;
    const finGeo = makeLatheProfile([
        [L.rBarrel * 1.02, -0.008 * S],
        [L.rBarrel * 1.56, -0.005 * S],
        [L.rBarrel * 1.56, 0.005 * S],
        [L.rBarrel * 1.02, 0.008 * S]
    ], 16);
    for (let i = 0; i < finCount; i++) {
        const fin = makeMesh(`cutter_cooling_fin_${i + 1}`, finGeo, matBrass);
        fin.rotation.x = Math.PI * 0.5;
        fin.position.set(0, 0, shroudLen + (L.barrelLen - shroudLen) * (0.22 + i * 0.24));
        recoilSlidePivot.add(fin);
    }
    finGeo.dispose();

    const emitterRingGeo = new THREE.TorusGeometry(L.rBarrel * 0.96, 0.0055 * S, 8, 16);
    const emitterRing = markNamedPart(makeMesh('cutter_emitter_glow_ring', emitterRingGeo, matCore, false));
    emitterRing.position.set(0, 0, L.barrelLen - 0.004 * S);
    recoilSlidePivot.add(emitterRing);
    emitterRingGeo.dispose();

    const prongLen = L.barrelLen - shroudLen - 0.006 * S;
    const prongPts = [
        [0, -0.018 * S],
        [prongLen, -0.012 * S],
        [prongLen * 0.90, 0.014 * S],
        [0, 0.022 * S]
    ];
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }));
    for (const sx of [-1, 1]) {
        const prong = makeMesh(`cutter_guide_prong_${sx > 0 ? 'l' : 'r'}`, prongGeo, matChassis);
        prong.position.set(sx * (L.shroudW * 0.44), 0, shroudLen - 0.012 * S);
        recoilSlidePivot.add(prong);
    }
    prongGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const zf of [0.22, 0.78]) {
            const riv = makeMesh(`cutter_shroud_rivet_${sx > 0 ? 'l' : 'r'}_${zf > 0.5 ? 'f' : 'b'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.shroudW * 0.50), L.shroudH * 0.26, shroudLen * zf);
            recoilSlidePivot.add(riv);
        }
    }
    rivetGeo.dispose();

    // 6. Hero Asymmetric Left-Flank Pressurized Coolant Tank (Structure Knob: hasSideTank)
    if (L.hasSideTank) {
        const halfTank = L.tankLen * 0.5;
        const tankGeo = makeLatheProfile([
            [0, -halfTank],
            [L.rTank * 0.85, -halfTank],
            [L.rTank, -halfTank + 0.018 * S],
            [L.rTank, halfTank - 0.024 * S],
            [L.rTank * 0.78, halfTank - 0.008 * S],
            [L.rTank * 0.42, halfTank],
            [0, halfTank]
        ], 18);
        const tankMesh = markNamedPart(makeMesh('cutter_side_coolant_tank', tankGeo, matSteel));
        tankMesh.rotation.x = Math.PI * 0.5;
        tankMesh.position.set(L.tankX, L.tankY, L.tankZ);
        animGroup.add(tankMesh);
        tankGeo.dispose();

        const bandGeo = new THREE.TorusGeometry(L.rTank + 0.003 * S, 0.0055 * S, 6, 16);
        const clampArmGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.018 * S, 0.004 * S, 2, 2.4);
        for (const sz of [-1, 1]) {
            const bz = L.tankZ + sz * (halfTank * 0.52);
            const band = makeMesh(`cutter_tank_band_${sz > 0 ? 'f' : 'b'}`, bandGeo, matBrass);
            band.position.set(L.tankX, L.tankY, bz);
            animGroup.add(band);

            const arm = makeMesh(`cutter_tank_bracket_${sz > 0 ? 'f' : 'b'}`, clampArmGeo, matChassis);
            arm.position.set(L.tankX - L.rTank * 0.78, L.tankY, bz);
            animGroup.add(arm);
        }
        bandGeo.dispose();
        clampArmGeo.dispose();

        const valvePts = makeCogPoints(6, 0.018 * S, 0.012 * S, 0.48);
        const valveGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(valvePts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
        const valveWheel = markNamedPart(makeMesh('cutter_tank_valve', valveGeo, matBrass));
        valveWheel.position.set(L.tankX, L.tankY, L.tankZ + halfTank + 0.004 * S);
        animGroup.add(valveWheel);
        valveGeo.dispose();

        const hoseGeo = makeTaperedTube([
            [L.tankX, L.tankY, L.tankZ - halfTank + 0.008 * S],
            [L.tankX + 0.012 * S, L.tankY - 0.016 * S, L.tankZ - halfTank - 0.032 * S],
            [L.receiverW * 0.44, L.barrelY - 0.020 * S, L.batteryZ + 0.022 * S],
            [L.receiverW * 0.28, L.barrelY - 0.014 * S, L.batteryZ + 0.016 * S]
        ], 0.0085 * S, 16, 10, { profile: 'round' });
        const hoseMesh = markNamedPart(makeMesh('cutter_coolant_hose', hoseGeo, matRubber));
        animGroup.add(hoseMesh);
        hoseGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.barrelY - (L.shroudH * 0.50 + 0.032 * S), L.shroudBaseZ + shroudLen * 0.48], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ + 0.006 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.barrelY + 0.099 * S, L.receiverZ + 0.010 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([recCore, batHousing, shroudMesh, barrelMesh], { name: 'col_cutter_body', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([gripMesh, buttCap, triggerGuard], { name: 'col_cutter_grip', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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