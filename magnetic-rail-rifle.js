// Asset: magnetic_rail_rifle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Trooper Heavy Magnetic Rail Rifle (vinyl_chibi chunky proportions, dual-rail bore corridor)
// Rig: handheld_showcase | Pivot: grip-center [0,0,0] | Muzzle: +Z

export const meta = {
    id: 'magnetic_rail_rifle',
    name: 'Magnetic Rail Rifle',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'prismatic_recoil'],
    sceneTags: ['weapon', 'rifle', 'railgun', 'scifi', 'trooper', 'magnetic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.54, min: 0.40, max: 0.70, step: 0.06 },
        coilCount: { type: 'integer', group: 'structure', default: 3, min: 2, max: 5, step: 1 },
        hasOpticScope: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Rail Rifle', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.54, coilCount: 3, hasOpticScope: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Carbine Railgun', values: { rarity: 'rare', accentColor: '', barrelLength: 0.40, coilCount: 2, hasOpticScope: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Siege Railgun', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.70, coilCount: 5, hasOpticScope: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Night Rail', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.58, coilCount: 4, hasOpticScope: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'CQB Pulse Rail', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.46, coilCount: 4, hasOpticScope: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cyber_trooper_hero', 'plasma_cell_pickup', 'rail_slug_projectile', 'tactical_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.40, 0.70, 0.54);
    const coilCount = clampInt(options.coilCount, 2, 5, 3);
    const hasOpticScope = options.hasOpticScope !== undefined ? Boolean(options.hasOpticScope) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, coilCount, hasOpticScope, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { chassis: '#B8C4D0', frame: '#3A414A', rail: '#9AA8B8', coil: '#C68B45', grip: '#2B3038', glow: '#2F81F7' },
        epic: { chassis: '#5A6274', frame: '#262B34', rail: '#B0BCD0', coil: '#8E6BC8', grip: '#23262E', glow: '#A371F7' },
        legendary: { chassis: '#E4EAF0', frame: '#323842', rail: '#C4D0DC', coil: '#D4A24C', grip: '#2A2E35', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelStartZ = 0.23 * S;
    const barrelLen = barrelLength * S;
    const barrelMaxZ = barrelStartZ + barrelLen;

    const L = strictLayout({
        S,
        coilCount,
        hasOpticScope,
        boreY: 0.165 * S,
        recW: 0.088 * S,
        recH: 0.132 * S,
        recZStart: -0.07 * S,
        recZEnd: 0.28 * S,
        stockZEnd: -0.31 * S,
        forendZStart: 0.21 * S,
        forendZEnd: 0.43 * S,
        forendBotY: 0.068 * S,
        forendGripY: 0.078 * S,
        forendGripZ: 0.33 * S,
        barrelStartZ,
        barrelLen,
        barrelMaxZ,
        railGapY: 0.036 * S,
        railW: 0.044 * S,
        railH: 0.026 * S,
        topRailY: 0.232 * S,
        opticZ: 0.085 * S,
        slideY: 0.198 * S,
        slideZ: 0.065 * S,
        recoilStroke: 0.065 * S,
        coreY: 0.165 * S,
        coreZ: 0.115 * S,
        rCore: 0.028 * S,
        rOpticFront: 0.030 * S,
        rOpticRear: 0.024 * S,
        rRivet: 0.008 * S
    });

    const matChassis = makeMat('mat_rail_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.28, metalness: 0.36, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_rail_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRail = makeMat('mat_rail_steel', 'metal_hardware', {
        color: pal.rail, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCoil = makeMat('mat_rail_coil', 'metal_hardware', {
        color: pal.coil, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_rail_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_rail_rubber', 'secondary_trim', {
        color: '#22262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matLens = makeMat('mat_rail_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matEnergy = makeMat('mat_rail_energy', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rail_chassis) matByName.mat_rail_chassis.color.set(p.chassis);
        if (matByName.mat_rail_frame) matByName.mat_rail_frame.color.set(p.frame);
        if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.rail);
        if (matByName.mat_rail_coil) matByName.mat_rail_coil.color.set(p.coil);
        if (matByName.mat_rail_energy) {
            matByName.mat_rail_energy.color.set(g);
            setDayEmissive(matByName.mat_rail_energy, g, 0.40);
            setNightEmissive(matByName.mat_rail_energy, g, 1.55);
        }
    });

    // 1. Ergonomic Pistol Grip (Strictly centered at [0, 0, 0]) & Trigger Assembly
    const gripGroup = markNamedPart(K.makeGroup('rifle_pistol_grip'));
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, -0.072 * S], [0.022 * S, -0.068 * S], [0.036 * S, 0.015 * S],
        [0.034 * S, 0.095 * S], [-0.026 * S, 0.095 * S], [-0.036 * S, 0.010 * S]
    ], 0.050 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.10);
    gripGroup.add(makeMesh('grip_body', gripGeo, matGrip));
    gripGeo.dispose();

    const gripPommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.026 * S, 0.066 * S, 0.008 * S, 2, 2.5));
    const gripPommel = makeMesh('grip_pommel_cap', gripPommelGeo, matFrame);
    gripPommel.position.set(0, -0.074 * S, -0.006 * S);
    gripGroup.add(gripPommel);
    gripPommelGeo.dispose();
    animGroup.add(gripGroup);

    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.016 * S, 0.008 * S], [0.108 * S, 0.012 * S], [0.118 * S, 0.088 * S],
        [0.098 * S, 0.088 * S], [0.092 * S, 0.026 * S], [0.018 * S, 0.024 * S]
    ], 0.028 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const trigGuard = markNamedPart(makeMesh('rifle_trigger_guard', trigGuardGeo, matFrame));
    animGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.042 * S, 0.016 * S, 0.004 * S, 2, 2.4));
    const triggerMesh = makeMesh('rifle_trigger', triggerGeo, matCoil);
    triggerMesh.position.set(0, 0.056 * S, 0.058 * S);
    triggerMesh.rotation.x = 0.24;
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // 2. Sculpted Skeletonized Buttstock (stock.z < 0)
    const stockGroup = markNamedPart(K.makeGroup('rifle_buttstock'));
    const stockBeamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.stockZEnd + 0.018 * S, 0.060 * S], [-0.045 * S, 0.085 * S],
        [-0.045 * S, 0.205 * S], [L.stockZEnd + 0.018 * S, 0.195 * S]
    ], 0.064 * S, 0.011 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.12);
    stockGroup.add(makeMesh('stock_main_frame', stockBeamGeo, matChassis));
    stockBeamGeo.dispose();

    const stockStrut = makeStrutBetween('stock_lower_brace', [0, 0.028 * S, -0.025 * S], [0, 0.072 * S, L.stockZEnd + 0.032 * S], 0.014 * S, matFrame, { embed: 0.012 * S, parent: stockGroup });
    stockStrut.castShadow = true;

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.156 * S, 0.034 * S, 0.012 * S, 2, 2.5));
    const buttpad = makeMesh('stock_buttpad', buttpadGeo, matRubber);
    buttpad.position.set(0, 0.128 * S, L.stockZEnd + 0.006 * S);
    stockGroup.add(buttpad);
    buttpadGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.030 * S, 0.135 * S, 0.010 * S, 2, 2.4));
    const cheekRest = makeMesh('stock_cheek_riser', cheekGeo, matRubber);
    cheekRest.position.set(0, 0.206 * S, -0.175 * S);
    stockGroup.add(cheekRest);
    cheekGeo.dispose();
    animGroup.add(stockGroup);

    // 3. Lower & Upper Receiver Body (Dark Inner Tang + Chamfered Outer Shroud)
    const bodyGroup = markNamedPart(K.makeGroup('rifle_receiver_assembly'));
    const innerCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.78, L.recH * 0.90, 0.36 * S, 0.012 * S, 2, 2.5));
    const innerCore = makeMesh('receiver_inner_tang', innerCoreGeo, matFrame);
    innerCore.position.set(0, 0.148 * S, 0.105 * S);
    bodyGroup.add(innerCore);
    innerCoreGeo.dispose();

    const lowerRecGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.068 * S, 0.078 * S], [0.275 * S, 0.078 * S], [0.290 * S, 0.135 * S],
        [0.245 * S, 0.155 * S], [-0.068 * S, 0.155 * S]
    ], L.recW, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.13);
    const lowerRec = makeMesh('receiver_lower_shroud', lowerRecGeo, matChassis);
    bodyGroup.add(lowerRec);
    lowerRecGeo.dispose();

    const upperSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.072 * S, 0.315 * S, 0.008 * S, 2, 2.6));
    for (const sx of [-1, 1]) {
        const sidePlate = makeMesh(`receiver_upper_cheek_${sx > 0 ? 'l' : 'r'}`, upperSideGeo, matChassis);
        sidePlate.position.set(sx * (L.recW * 0.44), 0.184 * S, 0.100 * S);
        bodyGroup.add(sidePlate);

        const ventGeo = makeRecessedPanel(0.016 * S, 0.044 * S, 0.115 * S, 0.009 * S, 0.008 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const vent = makeMesh(`receiver_heatsink_${sx > 0 ? 'l' : 'r'}`, ventGeo, matFrame);
        vent.position.set(sx * (L.recW * 0.50 + 0.006 * S), 0.116 * S, 0.045 * S);
        bodyGroup.add(vent);
        ventGeo.dispose();
    }
    upperSideGeo.dispose();

    // 4. Detachable Magnetic Power-Cell Magazine
    const magGroup = markNamedPart(K.makeGroup('rifle_power_cell'));
    const magGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.145 * S, 0.076 * S, 0.010 * S, 2, 2.5));
    const magBody = makeMesh('power_cell_housing', magGeo, matFrame);
    magGroup.add(magBody);
    magGeo.dispose();

    const magFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.026 * S, 0.086 * S, 0.008 * S, 2, 2.5));
    const magFoot = makeMesh('power_cell_baseplate', magFootGeo, matRubber);
    magFoot.position.set(0, -0.072 * S, 0);
    magGroup.add(magFoot);
    magFootGeo.dispose();

    const magGlowGeo = makeRoundedBox(0.060 * S, 0.082 * S, 0.018 * S, 0.004 * S, 2, 2.2);
    const magGlow = makeMesh('power_cell_charge_bar', magGlowGeo, matEnergy, false);
    magGlow.position.set(0, -0.008 * S, 0.024 * S);
    magGroup.add(magGlow);
    magGlowGeo.dispose();

    magGroup.position.set(0, 0.022 * S, 0.168 * S);
    magGroup.rotation.x = 0.14;
    bodyGroup.add(magGroup);

    // 5. Holographic Telemetry Decal (+X) & Asymmetric Hazard/Serial Plate (-X)
    const hudDecalMat = makeCanvasDecal('mat_rail_hud_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 72px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('MAG-09', 28, 92, w - 56);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 5 ? glowHex : '#485466';
            ctx2d.fillRect(28 + i * 74, 128, 58, 44);
        }
        ctx2d.fillStyle = '#E4EAF0';
        ctx2d.font = 'bold 40px monospace';
        ctx2d.fillText('CAP 98%  LOCK', 28, 224, w - 56);
    }, {
        width: 512, height: 256, roughness: 0.18, metalness: 0.10, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('receiver_hud_screen', lowerRec, hudDecalMat, [0.115 * S, 0.056 * S], {
        face: '+x', offsetUV: [0.090 * S, -0.002 * S], surfaceOffset: 0.0045 * S, parent: bodyGroup
    });

    const serialDecalMat = makeCanvasDecal('mat_rail_serial_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.coil;
        for (let i = 0; i < 5; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(16 + i * 36, 16);
            ctx2d.lineTo(36 + i * 36, 16);
            ctx2d.lineTo(22 + i * 36, 62);
            ctx2d.lineTo(2 + i * 36, 62);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('HV-RAIL', 208, 56, 280);
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillStyle = '#9AA8B8';
        ctx2d.fillText('SN-4402-K', 20, 110, w - 40);
    }, { width: 512, height: 140, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('receiver_serial_plate', lowerRec, serialDecalMat, [0.125 * S, 0.036 * S], {
        face: '-x', offsetUV: [-0.085 * S, -0.004 * S], surfaceOffset: 0.0045 * S, parent: bodyGroup
    });

    animGroup.add(bodyGroup);

    // 6. Prismatic Recoil Slide Pivot (slides strictly backward -Z)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.slideY, L.slideZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));
    const slideOffset = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', [0, 0, 0], [0, 0, 0]);

    const slideCarrierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.72, 0.044 * S, 0.24 * S, 0.008 * S, 2, 2.5));
    slideOffset.add(makeMesh('recoil_bolt_carrier', slideCarrierGeo, matRail));
    slideCarrierGeo.dispose();

    const chargeHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, 0.022 * S, 0.005 * S, 2, 2.4));
    const chargeHandle = makeMesh('recoil_charging_handle', chargeHandleGeo, matCoil);
    chargeHandle.position.set(L.recW * 0.48, 0.004 * S, 0.045 * S);
    slideOffset.add(chargeHandle);
    chargeHandleGeo.dispose();

    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, 0.285 * S, 0.004 * S, 2, 2.5));
    const topRail = markNamedPart(makeMesh('rifle_top_picatinny', topRailGeo, matFrame));
    topRail.position.set(0, L.topRailY, 0.095 * S);
    animGroup.add(topRail);
    topRailGeo.dispose();

    // 7. Magnetic Capacitor Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGeo.scale(0.85, 0.85, 1.45);
    corePivot.add(makeMesh('rifle_magnetic_core', coreGeo, matEnergy, false));
    coreGeo.dispose();

    // 8. Ergonomic Forend Handguard (Two-handed offhand grip)
    const forendGroup = markNamedPart(K.makeGroup('rifle_forend_handguard'));
    const forendGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.forendZStart, L.forendBotY], [L.forendZEnd, L.forendBotY + 0.008 * S],
        [L.forendZEnd + 0.015 * S, 0.132 * S], [L.forendZStart, 0.138 * S]
    ], 0.082 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.12);
    forendGroup.add(makeMesh('forend_body', forendGeo, matGrip));
    forendGeo.dispose();

    const handStopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.032 * S, 0.038 * S, 0.008 * S, 2, 2.4));
    const handStop = makeMesh('forend_handstop', handStopGeo, matFrame);
    handStop.position.set(0, L.forendBotY - 0.006 * S, L.forendZEnd - 0.022 * S);
    forendGroup.add(handStop);
    handStopGeo.dispose();
    animGroup.add(forendGroup);

    // 9. Dual Magnetic Accelerator Rails & Modular Induction Coils (Zero-Obstruction +Z Bore Corridor)
    const barrelGroup = markNamedPart(K.makeGroup('rifle_dual_rail_barrel'));
    const railMidZ = L.barrelStartZ + L.barrelLen * 0.5;

    const railBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.barrelLen, 0.007 * S, 2, 2.6));
    const upperRail = makeMesh('rail_barrel_upper', railBeamGeo, matRail);
    upperRail.position.set(0, L.boreY + L.railGapY, railMidZ);
    barrelGroup.add(upperRail);

    const lowerRail = makeMesh('rail_barrel_lower', railBeamGeo, matRail);
    lowerRail.position.set(0, L.boreY - L.railGapY, railMidZ);
    barrelGroup.add(lowerRail);
    railBeamGeo.dispose();

    const plasmaStripGeo = makeRoundedBox(0.014 * S, 0.009 * S, L.barrelLen * 0.90, 0.003 * S, 2, 2.2);
    for (const sy of [-1, 1]) {
        const strip = makeMesh(`rail_inner_conductor_${sy > 0 ? 'top' : 'bot'}`, plasmaStripGeo, matEnergy, false);
        strip.position.set(0, L.boreY + sy * (L.railGapY - L.railH * 0.46), railMidZ);
        barrelGroup.add(strip);
    }
    plasmaStripGeo.dispose();

    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.railGapY * 2 + L.railH * 1.15, 0.042 * S, 0.006 * S, 2, 2.5));
    const coilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.036 * S, 0.016 * S, 0.036 * S, 0.005 * S, 2, 2.5));
    const coilStartZ = L.barrelStartZ + 0.075 * S;
    const coilSpanZ = Math.max(0.10 * S, L.barrelLen - 0.16 * S);

    for (let i = 0; i < L.coilCount; i++) {
        const frac = L.coilCount > 1 ? i / (L.coilCount - 1) : 0.5;
        const cz = coilStartZ + frac * coilSpanZ;
        for (const sx of [-1, 1]) {
            const yoke = makeMesh(`accelerator_coil_${i + 1}_${sx > 0 ? 'l' : 'r'}`, yokeGeo, matCoil);
            yoke.position.set(sx * (L.railW * 0.50 + 0.008 * S), L.boreY, cz);
            barrelGroup.add(yoke);
        }
        for (const sy of [-1, 1]) {
            const cap = makeMesh(`accelerator_bridge_${i + 1}_${sy > 0 ? 't' : 'b'}`, coilCapGeo, matFrame);
            cap.position.set(0, L.boreY + sy * (L.railGapY + L.railH * 0.52), cz);
            barrelGroup.add(cap);
        }
    }
    yokeGeo.dispose();
    coilCapGeo.dispose();

    const muzzleTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.020 * S, 0.032 * S, 0.056 * S, 0.008 * S, 2, 2.6));
    for (const sy of [-1, 1]) {
        const tip = makeMesh(`muzzle_brake_prong_${sy > 0 ? 'top' : 'bot'}`, muzzleTipGeo, matFrame);
        tip.position.set(0, L.boreY + sy * (L.railGapY + 0.004 * S), L.barrelMaxZ - 0.026 * S);
        barrelGroup.add(tip);
    }
    muzzleTipGeo.dispose();

    // Chunky Vinyl Rivets along Receiver & Barrel Shroud
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [idx, rz] of [-0.035 * S, 0.195 * S, 0.255 * S].entries()) {
            const riv = makeMesh(`receiver_rivet_${sx > 0 ? 'l' : 'r'}_${idx}`, rivetGeo, matRail);
            riv.position.set(sx * (L.recW * 0.50 + 0.002 * S), 0.150 * S, rz);
            barrelGroup.add(riv);
        }
    }
    rivetGeo.dispose();
    animGroup.add(barrelGroup);

    // 10. Optional Tactical Holographic Optic Scope (hasOpticScope structure knob)
    if (L.hasOpticScope) {
        const opticGroup = markNamedPart(K.makeGroup('rifle_holo_optic'));
        const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.034 * S, 0.125 * S, 0.006 * S, 2, 2.4));
        const riser = makeMesh('optic_mount_riser', riserGeo, matFrame);
        riser.position.set(0, L.topRailY + 0.020 * S, L.opticZ);
        opticGroup.add(riser);
        riserGeo.dispose();

        const scopeTubeGeo = makeLatheProfile([
            [0, -0.095 * S], [L.rOpticRear, -0.095 * S], [L.rOpticRear, -0.045 * S],
            [0.020 * S, -0.030 * S], [0.020 * S, 0.035 * S],
            [L.rOpticFront, 0.055 * S], [L.rOpticFront, 0.105 * S], [0, 0.105 * S]
        ], 16);
        const scopeTube = makeMesh('optic_scope_tube', scopeTubeGeo, matFrame);
        scopeTube.rotation.x = Math.PI * 0.5;
        scopeTube.position.set(0, L.topRailY + 0.056 * S, L.opticZ);
        opticGroup.add(scopeTube);
        scopeTubeGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.066 * S, 0.090 * S, 0.012 * S, 2, 2.5));
        const hood = makeMesh('optic_armor_hood', hoodGeo, matChassis);
        hood.position.set(0, L.topRailY + 0.056 * S, L.opticZ + 0.025 * S);
        opticGroup.add(hood);
        hoodGeo.dispose();

        const turretGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.024 * S, 0.005 * S, 2, 2.4));
        const turret = makeMesh('optic_elevation_turret', turretGeo, matCoil);
        turret.position.set(0, L.topRailY + 0.094 * S, L.opticZ + 0.025 * S);
        opticGroup.add(turret);
        turretGeo.dispose();

        const frontLensGeo = new THREE.CylinderGeometry(L.rOpticFront * 0.82, L.rOpticFront * 0.82, 0.008 * S, 12);
        const frontLens = makeMesh('optic_front_lens', frontLensGeo, matLens, false);
        frontLens.rotation.x = Math.PI * 0.5;
        frontLens.position.set(0, L.topRailY + 0.056 * S, L.opticZ + 0.104 * S);
        opticGroup.add(frontLens);
        frontLensGeo.dispose();

        const rearLensGeo = new THREE.CylinderGeometry(L.rOpticRear * 0.78, L.rOpticRear * 0.78, 0.008 * S, 12);
        const rearLens = makeMesh('optic_rear_lens', rearLensGeo, matLens, false);
        rearLens.rotation.x = Math.PI * 0.5;
        rearLens.position.set(0, L.topRailY + 0.056 * S, L.opticZ - 0.094 * S);
        opticGroup.add(rearLens);
        rearLensGeo.dispose();

        if (roleProfile.enableEnergyCore) {
            const opticDotGeo = makeRoundedBox(0.016 * S, 0.008 * S, 0.042 * S, 0.002 * S, 2, 2.2);
            const opticDot = makeMesh('optic_status_strip', opticDotGeo, matEnergy, false);
            opticDot.position.set(0, L.topRailY + 0.090 * S, L.opticZ - 0.015 * S);
            opticGroup.add(opticDot);
            opticDotGeo.dispose();
        }
        animGroup.add(opticGroup);
    }

    // 11. Strongly-Bound Hardware Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.forendGripY, L.forendGripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.boreY, L.barrelMaxZ + 0.015 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.topRailY + 0.010 * S, L.opticZ], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addSocket('underbarrel_slot', animGroup, [0, L.forendBotY - 0.008 * S, L.forendGripZ + 0.03 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider([gripGroup, stockGroup, bodyGroup, forendGroup], { name: 'col_rifle_body', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(barrelGroup, { name: 'col_rifle_barrel', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}