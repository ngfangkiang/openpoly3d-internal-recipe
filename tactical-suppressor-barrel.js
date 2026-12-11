// Asset: tactical_suppressor_barrel | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'tactical_suppressor_barrel',
    name: 'Tactical Suppressor Barrel Attachment',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'muzzle_attachment', 'prismatic_qd_collar', 'energy_core'],
    sceneTags: ['weapon', 'attachment', 'suppressor', 'barrel', 'tactical', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.64, step: 0.04 },
        canisterRadius: { type: 'number', group: 'proportion', default: 0.062, min: 0.050, max: 0.076, step: 0.004 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'thermal_wrap', options: ['sleek_fluted', 'thermal_wrap', 'heavy_breacher'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spec-Ops Thermal Can',
            values: { rarity: 'epic', accentColor: '', barrelLength: 0.48, canisterRadius: 0.062, attachmentStyle: 'thermal_wrap', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Fluted Micro',
            values: { rarity: 'rare', accentColor: '', barrelLength: 0.36, canisterRadius: 0.050, attachmentStyle: 'sleek_fluted', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Heavy Breacher Suppressor',
            values: { rarity: 'legendary', accentColor: '', barrelLength: 0.64, canisterRadius: 0.076, attachmentStyle: 'heavy_breacher', nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night-Ops Tritium Can',
            values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.52, canisterRadius: 0.064, attachmentStyle: 'thermal_wrap', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Vanguard Breacher',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', barrelLength: 0.44, canisterRadius: 0.070, attachmentStyle: 'heavy_breacher', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_carbine_rifle', 'reflex_holo_optic', 'tactical_ammo_crate', 'cyber_trooper_hero'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.36, 0.64, 0.48);
    const canisterRadius = clamp(options.canisterRadius, 0.050, 0.076, 0.062);
    const attachmentStyle = pick(options.attachmentStyle, ['sleek_fluted', 'thermal_wrap', 'heavy_breacher'], 'thermal_wrap');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, canisterRadius, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { body: '#4A535E', steel: '#B8C4D0', core: '#2A3038', hardware: '#8E99A8', wrap: '#3B4A42', strap: '#38322C', glow: '#2F81F7' },
        epic: { body: '#3C424E', steel: '#C2CDD8', core: '#242932', hardware: '#D4A24C', wrap: '#4D4438', strap: '#5A3A22', glow: '#00E5FF' },
        legendary: { body: '#2F353F', steel: '#DCE4EC', core: '#20242C', hardware: '#E0AE52', wrap: '#3D4C3E', strap: '#6A4226', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bodyLen = barrelLength * S;
    const rBody = canisterRadius * S;
    const zCanStart = 0.095 * S;
    const zCanEnd = bodyLen * 0.76;
    const zStepEnd = bodyLen * 0.90;
    const muzzleZ = bodyLen + (attachmentStyle === 'heavy_breacher' ? 0.032 * S : 0.008 * S);

    const L = strictLayout({
        S,
        bodyLen,
        rBody,
        rQd: rBody * 0.96,
        rNeck: rBody * 0.70,
        rFront: rBody * 0.78,
        rTip: rBody * 0.62,
        rBore: rBody * 0.28,
        rThread: rBody * 0.56,
        zRear: -0.056 * S,
        zQdStart: -0.030 * S,
        zQdEnd: 0.054 * S,
        zNeckStart: 0.044 * S,
        zNeckEnd: 0.106 * S,
        zCanStart,
        zCanEnd,
        canLen: zCanEnd - zCanStart,
        bodyMidZ: (zCanStart + zCanEnd) * 0.5,
        zStepStart: bodyLen * 0.74,
        zStepEnd,
        zTipStart: bodyLen * 0.88,
        muzzleZ,
        recoilStroke: 0.028 * S,
        topRailY: rBody + 0.024 * S
    });

    const matBody = makeMat('mat_sup_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_sup_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_sup_core', 'metal_hardware', {
        color: pal.core, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matHardware = makeMat('mat_sup_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matWrap = makeMat('mat_sup_wrap', 'cloth_accent', {
        color: pal.wrap, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGrip = makeMat('mat_sup_grip', 'secondary_trim', {
        color: pal.strap, roughness: 0.74, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matGlow = makeMat('mat_sup_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sup_body) matByName.mat_sup_body.color.set(p.body);
        if (matByName.mat_sup_steel) matByName.mat_sup_steel.color.set(p.steel);
        if (matByName.mat_sup_hardware) matByName.mat_sup_hardware.color.set(p.hardware);
        if (matByName.mat_sup_wrap) matByName.mat_sup_wrap.color.set(p.wrap);
        if (matByName.mat_sup_grip) matByName.mat_sup_grip.color.set(p.strap);
        if (matByName.mat_sup_glow) {
            matByName.mat_sup_glow.color.set(g);
            setDayEmissive(matByName.mat_sup_glow, g, 0.30);
            setNightEmissive(matByName.mat_sup_glow, g, 1.45);
        }
    });

    const threadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zRear + 0.018 * S],
        [L.rBore * 1.15, L.zRear + 0.018 * S],
        [L.rBore * 1.15, L.zRear],
        [L.rThread * 0.88, L.zRear],
        [L.rThread, L.zRear + 0.008 * S],
        [L.rThread, L.zQdStart + 0.014 * S],
        [L.rThread * 0.92, L.zQdStart + 0.022 * S],
        [0, L.zQdStart + 0.022 * S]
    ], 16), 0.12);
    const threadMesh = markNamedPart(makeMesh('rear_thread_adapter', threadGeo, matCore));
    threadMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(threadMesh);
    threadGeo.dispose();

    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, 0, 0], {
        role: 'recoil_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] },
        defaultOpenRatio: 0
    }));
    const recoilOffset = makeOffsetGroup(recoilSlidePivot, 'recoil_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const qdCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zQdStart],
        [L.rQd * 0.82, L.zQdStart],
        [L.rQd, L.zQdStart + 0.010 * S],
        [L.rQd * 1.04, L.zQdStart + 0.024 * S],
        [L.rQd * 0.94, L.zQdStart + 0.036 * S],
        [L.rQd * 1.06, L.zQdStart + 0.048 * S],
        [L.rQd * 1.02, L.zQdEnd - 0.008 * S],
        [L.rQd * 0.84, L.zQdEnd],
        [0, L.zQdEnd]
    ], 12), 0.15);
    const qdCollar = markNamedPart(makeMesh('qd_locking_collar', qdCollarGeo, matSteel));
    qdCollar.rotation.x = Math.PI * 0.5;
    recoilOffset.add(qdCollar);
    qdCollarGeo.dispose();

    const knurlBandGeo = makeLatheProfile([
        [0, L.zQdStart + 0.016 * S],
        [L.rQd * 1.09, L.zQdStart + 0.016 * S],
        [L.rQd * 1.11, L.zQdStart + 0.024 * S],
        [L.rQd * 1.11, L.zQdStart + 0.040 * S],
        [L.rQd * 1.09, L.zQdStart + 0.048 * S],
        [0, L.zQdStart + 0.048 * S]
    ], 10);
    const knurlBand = markNamedPart(makeMesh('qd_knurled_ring', knurlBandGeo, matGrip));
    knurlBand.rotation.x = Math.PI * 0.5;
    recoilOffset.add(knurlBand);
    knurlBandGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, -0.010 * S], [0.024 * S, -0.012 * S],
        [0.030 * S, 0.004 * S], [0.016 * S, 0.014 * S],
        [-0.018 * S, 0.012 * S]
    ], 0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    const qdLatch = markNamedPart(makeMesh('qd_release_latch', latchGeo, matHardware));
    qdLatch.position.set(-(L.rQd + 0.008 * S), 0, (L.zQdStart + L.zQdEnd) * 0.5);
    recoilOffset.add(qdLatch);
    latchGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.016 * S, 0.026 * S, 0.004 * S, 2, 2.4));
        const lug = makeMesh(`qd_index_lug_${i}`, lugGeo, matHardware);
        lug.position.set(Math.cos(ang) * (L.rQd * 0.96), Math.sin(ang) * (L.rQd * 0.96), L.zQdStart + 0.014 * S);
        lug.rotation.z = ang;
        recoilOffset.add(lug);
        lugGeo.dispose();
    }

    const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zNeckStart],
        [L.rNeck * 1.06, L.zNeckStart],
        [L.rNeck * 0.94, L.zNeckStart + 0.018 * S],
        [L.rNeck * 0.94, L.zNeckEnd - 0.016 * S],
        [L.rBody * 0.92, L.zNeckEnd],
        [0, L.zNeckEnd]
    ], 16), 0.12);
    const neckMesh = markNamedPart(makeMesh('blast_chamber_throat', neckGeo, matCore));
    neckMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(neckMesh);
    neckGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const finZ = L.zNeckStart + (0.020 + i * 0.020) * S;
        const finGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, finZ - 0.004 * S],
            [L.rNeck * 1.18, finZ - 0.004 * S],
            [L.rNeck * 1.22, finZ],
            [L.rNeck * 1.18, finZ + 0.004 * S],
            [0, finZ + 0.004 * S]
        ], 12), 0.14);
        const finMesh = makeMesh(`throat_cooling_fin_${i}`, finGeo, matSteel);
        finMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(finMesh);
        finGeo.dispose();
    }

    const canisterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zCanStart],
        [L.rBody * 0.90, L.zCanStart],
        [L.rBody, L.zCanStart + 0.012 * S],
        [L.rBody * 1.02, L.zCanStart + L.canLen * 0.25],
        [L.rBody * 0.99, L.bodyMidZ],
        [L.rBody * 1.02, L.zCanStart + L.canLen * 0.75],
        [L.rBody, L.zCanEnd - 0.012 * S],
        [L.rBody * 0.88, L.zCanEnd],
        [0, L.zCanEnd]
    ], 16), 0.14);
    const canisterMesh = markNamedPart(makeMesh('suppressor_main_canister', canisterGeo, matBody));
    canisterMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(canisterMesh);
    canisterGeo.dispose();

    const rearCollarRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zCanStart + 0.008 * S],
        [L.rBody * 1.09, L.zCanStart + 0.008 * S],
        [L.rBody * 1.11, L.zCanStart + 0.018 * S],
        [L.rBody * 1.09, L.zCanStart + 0.028 * S],
        [0, L.zCanStart + 0.028 * S]
    ], 12), 0.15);
    const rearCollarRing = markNamedPart(makeMesh('canister_rear_bulkhead_ring', rearCollarRingGeo, matSteel));
    rearCollarRing.rotation.x = Math.PI * 0.5;
    animGroup.add(rearCollarRing);
    rearCollarRingGeo.dispose();

    const frontCollarRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zCanEnd - 0.028 * S],
        [L.rBody * 1.09, L.zCanEnd - 0.028 * S],
        [L.rBody * 1.11, L.zCanEnd - 0.018 * S],
        [L.rBody * 1.09, L.zCanEnd - 0.008 * S],
        [0, L.zCanEnd - 0.008 * S]
    ], 12), 0.15);
    const frontCollarRing = markNamedPart(makeMesh('canister_front_bulkhead_ring', frontCollarRingGeo, matSteel));
    frontCollarRing.rotation.x = Math.PI * 0.5;
    animGroup.add(frontCollarRing);
    frontCollarRingGeo.dispose();

    const baffleStepGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zStepStart],
        [L.rFront * 0.96, L.zStepStart],
        [L.rFront * 1.04, L.zStepStart + 0.010 * S],
        [L.rFront, L.zStepEnd - 0.010 * S],
        [L.rFront * 0.86, L.zStepEnd],
        [0, L.zStepEnd]
    ], 14), 0.14);
    const baffleStep = markNamedPart(makeMesh('forward_baffle_collar', baffleStepGeo, matCore));
    baffleStep.rotation.x = Math.PI * 0.5;
    animGroup.add(baffleStep);
    baffleStepGeo.dispose();

    const tipCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zTipStart],
        [L.rTip * 1.08, L.zTipStart],
        [L.rTip * 1.02, L.bodyLen - 0.010 * S],
        [L.rTip * 0.88, L.bodyLen],
        [L.rBore * 1.06, L.bodyLen],
        [L.rBore, L.bodyLen - 0.004 * S],
        [L.rBore, L.bodyLen - 0.032 * S],
        [0, L.bodyLen - 0.032 * S]
    ], 16), 0.15);
    const tipCap = markNamedPart(makeMesh('muzzle_end_cap', tipCapGeo, matSteel));
    tipCap.rotation.x = Math.PI * 0.5;
    animGroup.add(tipCap);
    tipCapGeo.dispose();

    for (const sx of [-1, 1]) {
        const ventPanelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            0.016 * S, 0.036 * S, L.canLen * 0.36, 0.006 * S, 0.006 * S, 0.003 * S,
            { upAxis: sx > 0 ? '+x' : '-x' }
        ), 0.12);
        const ventPanel = markNamedPart(makeMesh(`side_vent_bay_${sx > 0 ? 'l' : 'r'}`, ventPanelGeo, matCore));
        ventPanel.position.set(sx * (L.rBody + 0.002 * S), -0.014 * S, L.bodyMidZ);
        animGroup.add(ventPanel);
        ventPanelGeo.dispose();
    }

    const decalPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, L.canLen * 0.38, 0.003 * S, 2, 2.5));
    const decalPlate = markNamedPart(makeMesh('top_serial_plate', decalPlateGeo, matCore));
    decalPlate.position.set(0, L.rBody + 0.002 * S, L.zCanStart + L.canLen * 0.28);
    animGroup.add(decalPlate);
    decalPlateGeo.dispose();

    const serialDecalMat = makeCanvasDecal('mat_sup_serial_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(22, 26, 26, h - 52);
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SUP-762 MK4', 64, h * 0.38, w - 84);
        ctx2d.fillStyle = pal.hardware;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('QD-LOCK // +Z', 64, h * 0.72, w - 84);
    }, { width: 512, height: 192, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('top_serial_decal', decalPlate, serialDecalMat, [0.036 * S, L.canLen * 0.32], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.034 * S, 0.056 * S, 0.005 * S, 2, 2.5));
    const sensorBezel = markNamedPart(makeMesh('thermal_sensor_bezel', bezelGeo, matHardware));
    sensorBezel.position.set(L.rBody + 0.002 * S, 0.016 * S, L.zCanEnd - 0.052 * S);
    animGroup.add(sensorBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.rBody + 0.014 * S, 0.016 * S, L.zCanEnd - 0.052 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['x'],
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
    corePivot.add(makeMesh('thermal_core_crystal', coreGemGeo, matGlow, false));
    coreGemGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const rvx = Math.cos(ang) * (L.rBody * 1.07);
        const rvy = Math.sin(ang) * (L.rBody * 1.07);
        const rRear = makeMesh(`bulkhead_rivet_rear_${i}`, rivetGeo, matHardware);
        rRear.position.set(rvx, rvy, L.zCanStart + 0.018 * S);
        animGroup.add(rRear);
        const rFront = makeMesh(`bulkhead_rivet_front_${i}`, rivetGeo, matHardware);
        rFront.position.set(rvx, rvy, L.zCanEnd - 0.018 * S);
        animGroup.add(rFront);
    }
    rivetGeo.dispose();

    if (attachmentStyle === 'sleek_fluted') {
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.012 * S, L.canLen * 0.72, 0.003 * S, 2, 2.4));
            const rib = makeMesh(`fluted_cooling_rib_${i}`, ribGeo, matSteel);
            rib.position.set(Math.cos(ang) * (L.rBody * 0.98), Math.sin(ang) * (L.rBody * 0.98), L.bodyMidZ);
            rib.rotation.z = ang;
            animGroup.add(rib);
            ribGeo.dispose();
        }
    }

    if (attachmentStyle === 'thermal_wrap') {
        const wrapStartZ = L.zCanStart + L.canLen * 0.14;
        const wrapLen = L.canLen * 0.68;
        const wrapSleeveGeo = makeLatheProfile([
            [0, wrapStartZ],
            [L.rBody * 1.11, wrapStartZ],
            [L.rBody * 1.13, wrapStartZ + 0.012 * S],
            [L.rBody * 1.13, wrapStartZ + wrapLen - 0.012 * S],
            [L.rBody * 1.11, wrapStartZ + wrapLen],
            [0, wrapStartZ + wrapLen]
        ], 14);
        const wrapSleeve = markNamedPart(makeMesh('thermal_mirage_sleeve', wrapSleeveGeo, matWrap));
        wrapSleeve.rotation.x = Math.PI * 0.5;
        animGroup.add(wrapSleeve);
        wrapSleeveGeo.dispose();

        const cordGeo = wrapRibbonOnSurface(L.rBody * 1.14, 0, wrapLen * 0.90, {
            turns: 3.5, samples: 44, thickness: 0.005 * S, width: 0.012 * S, embed: 0.002 * S, profile: 'strap'
        });
        const cordMesh = markNamedPart(makeMesh('thermal_retention_cord', cordGeo, matGrip));
        cordMesh.rotation.x = Math.PI * 0.5;
        cordMesh.position.set(0, 0, wrapStartZ + wrapLen * 0.05);
        animGroup.add(cordMesh);
        cordGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const cz = wrapStartZ + wrapLen * (0.18 + i * 0.32);
            const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, 0.020 * S, 0.003 * S, 2, 2.4));
            const buckle = makeMesh(`wrap_cinch_buckle_${i}`, buckleGeo, matHardware);
            buckle.position.set(0, -(L.rBody * 1.14), cz);
            animGroup.add(buckle);
            buckleGeo.dispose();
        }
    }

    if (attachmentStyle === 'thermal_wrap' || attachmentStyle === 'heavy_breacher') {
        const railLen = L.canLen * 0.44;
        const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, railLen, 0.003 * S, 2, 2.5));
        const railBase = markNamedPart(makeMesh('top_picatinny_rail', railBaseGeo, matSteel));
        railBase.position.set(0, L.rBody + 0.013 * S, L.zCanStart + L.canLen * 0.66);
        animGroup.add(railBase);
        railBaseGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const cleatZ = L.zCanStart + L.canLen * 0.50 + i * (railLen * 0.24);
            const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.008 * S, 0.014 * S, 0.002 * S, 2, 2.4));
            const cleat = makeMesh(`rail_cleat_${i}`, cleatGeo, matCore);
            cleat.position.set(0, L.rBody + 0.021 * S, cleatZ);
            animGroup.add(cleat);
            cleatGeo.dispose();
        }
    }

    if (attachmentStyle === 'heavy_breacher') {
        for (const sx of [-1, 1]) {
            const guardRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.024 * S, L.canLen * 0.84, 0.004 * S, 2, 2.5));
            const guardRail = markNamedPart(makeMesh(`side_armor_shroud_${sx > 0 ? 'l' : 'r'}`, guardRailGeo, matSteel));
            guardRail.position.set(sx * (L.rBody + 0.006 * S), 0.018 * S, L.bodyMidZ);
            animGroup.add(guardRail);
            guardRailGeo.dispose();
        }

        const tineCount = 4;
        for (let i = 0; i < tineCount; i++) {
            const ang = (i / tineCount) * Math.PI * 2 + Math.PI * 0.25;
            const tineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [0, -0.008 * S], [0.032 * S, -0.005 * S], [0.036 * S, 0.003 * S], [0, 0.008 * S]
            ], 0.010 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.16);
            const tine = makeMesh(`breacher_crown_tine_${i}`, tineGeo, matHardware);
            tine.position.set(Math.cos(ang) * (L.rTip * 0.86), Math.sin(ang) * (L.rTip * 0.86), L.bodyLen - 0.006 * S);
            tine.rotation.z = ang;
            animGroup.add(tine);
            tineGeo.dispose();
        }
    }

    const heatPipCount = 3;
    for (let i = 0; i < heatPipCount; i++) {
        const pz = L.zStepStart + (0.014 + i * 0.016) * S;
        const pipGeo = makeTaperedTube([
            [-0.010 * S, L.rFront + 0.001 * S, pz],
            [0.010 * S, L.rFront + 0.001 * S, pz]
        ], [0.003 * S, 0.003 * S], 6, 6, { profile: 'round' });
        const pip = makeMesh(`baffle_heat_pip_${i}`, pipGeo, roleProfile.enableEnergyCore ? matGlow : matHardware, false);
        animGroup.add(pip);
        pipGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, 0, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    if (attachmentStyle !== 'sleek_fluted') {
        addSocket('optic_rail', animGroup, [0, L.topRailY, L.zCanStart + L.canLen * 0.66], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    }
    addAutoCollider(animGroup, { name: 'col_suppressor_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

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