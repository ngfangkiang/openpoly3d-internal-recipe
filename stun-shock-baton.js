// Asset: stun_shock_baton | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Tactical Stun Shock Baton (vinyl_chibi chunky proportions, twin-prong arc emitter)
// Rig: handheld_showcase | Pivot: grip-center [0,0,0] | Tip: +Y | Striking Prongs: +Z/-Z

export const meta = {
    id: 'stun_shock_baton',
    name: 'Stun Shock Baton',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core', 'stun_discharge'],
    sceneTags: ['weapon', 'baton', 'stun', 'shock', 'scifi', 'tactical', 'cyber', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.74, step: 0.04 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.20, min: 0.15, max: 0.26, step: 0.02 },
        hasArcCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volt Enforcer Baton', values: { rarity: 'epic', accentColor: '', shaftLength: 0.56, guardWidth: 0.20, hasArcCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Patrol Prod', values: { rarity: 'rare', accentColor: '', shaftLength: 0.42, guardWidth: 0.15, hasArcCage: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Riot Arc-Staff', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.74, guardWidth: 0.26, hasArcCage: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Night Pulse', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.60, guardWidth: 0.20, hasArcCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Amber Disruptor', values: { rarity: 'legendary', accentColor: '#FF9E2C', shaftLength: 0.50, guardWidth: 0.24, hasArcCage: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cyber_riot_shield', 'tactical_enforcer_trooper', 'emp_stun_grenade', 'security_charging_locker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFaceted, makeSkinnedTube, makeLightningBoltGeo,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.42, 0.74, 0.56);
    const guardWidth = clamp(options.guardWidth, 0.15, 0.26, 0.20);
    const hasArcCage = options.hasArcCage !== undefined ? Boolean(options.hasArcCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, guardWidth, hasArcCage, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { primary: '#3B4554', metal: '#A6B4C4', brass: '#C79B4B', core: '#272D36', grip: '#2B3038', ceramic: '#C8D0D8', lanyard: '#2F6FD6', glow: '#38BDF8' },
        epic: { primary: '#2F384A', metal: '#B8C4D4', brass: '#D4A24C', core: '#20252E', grip: '#252A32', ceramic: '#D2DAE2', lanyard: '#1E88E5', glow: '#00E5FF' },
        legendary: { primary: '#262C38', metal: '#D0DCE8', brass: '#E2B04A', core: '#1B1F27', grip: '#2A2624', ceramic: '#E4E9EE', lanyard: '#D97706', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.026 * S,
        guardW: guardWidth * S,
        guardH: 0.068 * S,
        guardThickX: 0.068 * S,
        capH: 0.145 * S,
        capW: 0.088 * S,
        capD: 0.112 * S,
        shaftLen: shaftLength * S,
        rShaft: 0.032 * S,
        rCore: 0.028 * S,
        headW: 0.086 * S,
        headH: 0.082 * S,
        headD: 0.142 * S,
        prongH: 0.095 * S,
        prongZ: 0.056 * S,
        hasArcCage
    });

    const matPrimary = makeMat('mat_baton_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.56, metalness: 0.08, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_baton_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_baton_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_baton_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.78
    });
    const matGrip = makeMat('mat_baton_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matCeramic = makeMat('mat_baton_ceramic', 'stone_mineral', {
        color: pal.ceramic, roughness: 0.74, metalness: 0.04
    });
    const matLanyard = makeMat('mat_baton_lanyard', 'cloth_accent', {
        color: pal.lanyard, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matArc = makeMat('mat_baton_arc', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matArc, { pulseHz: 2.2, pulseAmpRange: [0.85, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_baton_primary) matByName.mat_baton_primary.color.set(p.primary);
        if (matByName.mat_baton_metal) matByName.mat_baton_metal.color.set(p.metal);
        if (matByName.mat_baton_brass) matByName.mat_baton_brass.color.set(p.brass);
        if (matByName.mat_baton_lanyard) matByName.mat_baton_lanyard.color.set(p.lanyard);
        if (matByName.mat_baton_arc) {
            matByName.mat_baton_arc.color.set(g);
            setDayEmissive(matByName.mat_baton_arc, g, 0.45);
            setNightEmissive(matByName.mat_baton_arc, g, 1.65);
        }
    });

    // 1. Ergonomic Tactical Grip & Pommel (Grip center locked at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip(
        { grip: matGrip, metal: matMetal, gem: matArc },
        { scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'baton_grip' }
    );
    animGroup.add(markNamedPart(gripRes.group));

    // Asymmetric thumb activation trigger pad on +Z upper grip
    const triggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.052 * S, 0.024 * S, 0.006 * S, 2, 2.5));
    const triggerMesh = markNamedPart(makeMesh('baton_trigger_pad', triggerGeo, matBrass));
    triggerMesh.position.set(0, gripRes.topY - 0.042 * S, L.rGrip + 0.006 * S);
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // 2. Sculpted Tactical Crossguard & Swept Knuckle-Bow (+Z front)
    const guardY = gripRes.topY + 0.022 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.88, -0.018 * S], [0, -0.028 * S], [hw, -0.014 * S],
        [hw * 1.04, 0.024 * S], [hw * 0.52, 0.036 * S], [0, 0.040 * S],
        [-hw * 0.52, 0.032 * S], [-hw * 0.92, 0.018 * S]
    ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('baton_handguard', guardGeo, matMetal));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const bowBotY = gripRes.pommelBottomY + 0.028 * S;
    const bowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.014 * S, bowBotY], [hw * 0.84, bowBotY - 0.004 * S],
        [hw * 0.96, bowBotY + 0.038 * S], [hw * 0.96, guardY - 0.024 * S],
        [hw * 0.80, guardY + 0.004 * S], [hw * 0.62, guardY - 0.004 * S],
        [hw * 0.72, guardY - 0.030 * S], [hw * 0.72, bowBotY + 0.044 * S],
        [hw * 0.60, bowBotY + 0.018 * S], [0.014 * S, bowBotY + 0.022 * S]
    ], 0.032 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const bowMesh = markNamedPart(makeMesh('baton_knuckle_bow', bowGeo, matPrimary));
    animGroup.add(bowMesh);
    bowGeo.dispose();

    // 3. Capacitor Collar Housing + Open Window for core_pivot
    const capY = guardY + 0.028 * S + L.capH * 0.5;
    const capBotY = capY - L.capH * 0.5;
    const capTopY = capY + L.capH * 0.5;

    const capLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, 0.044 * S, L.capD, 0.012 * S, 2, 2.5));
    const capLower = markNamedPart(makeMesh('baton_capacitor_base', capLowerGeo, matPrimary));
    capLower.position.set(0, capBotY + 0.022 * S, 0);
    animGroup.add(capLower);
    capLowerGeo.dispose();

    const capUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW * 0.96, 0.048 * S, L.capD * 0.94, 0.012 * S, 2, 2.5));
    const capUpper = markNamedPart(makeMesh('baton_capacitor_top', capUpperGeo, matPrimary));
    capUpper.position.set(0, capTopY - 0.024 * S, 0);
    animGroup.add(capUpper);
    capUpperGeo.dispose();

    // Twin front/back armored capacitor cheeks flanking the exposed plasma core
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW * 0.88, L.capH * 0.86, 0.030 * S, 0.008 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const cheek = makeMesh(`baton_cap_cheek_${sz > 0 ? 'f' : 'b'}`, cheekGeo, matCore);
        cheek.position.set(0, capY, sz * (L.capD * 0.5 - 0.016 * S));
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // Oversized domed hex rivets on capacitor corners
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`baton_cap_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.capW * 0.46), capTopY - 0.024 * S, sz * (L.capD * 0.34));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Exposed Spinning Energy Core inside capacitor bay
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, capY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('baton_core_cell', coreGemGeo, matArc, false));
    coreGemGeo.dispose();
    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.005 * S, 6, 14);
    const coreRing = makeMesh('baton_core_ring', coreRingGeo, matBrass, false);
    coreRing.rotation.x = Math.PI * 0.5;
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    // 4. Segmented Shock Shaft (Inner Spine + Ceramic Insulators + Chamfered Conductor Rails)
    const shaftStartY = capTopY - 0.012 * S;
    const shaftEndY = shaftStartY + L.shaftLen;
    const shaftMidY = (shaftStartY + shaftEndY) * 0.5;

    const spineGeo = makeLatheProfile([
        [0, 0], [L.rShaft * 1.05, 0], [L.rShaft * 0.92, 0.04 * S],
        [L.rShaft * 0.84, L.shaftLen * 0.5], [L.rShaft * 0.90, L.shaftLen - 0.03 * S],
        [L.rShaft * 1.02, L.shaftLen], [0, L.shaftLen]
    ], 14);
    const spineMesh = markNamedPart(makeMesh('baton_shaft_spine', spineGeo, matCore));
    spineMesh.position.set(0, shaftStartY, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // Stepped ceramic high-voltage insulator collars along the shaft
    const ringCount = 3;
    const collarGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rShaft * 1.24, -0.018 * S], [L.rShaft * 1.36, -0.008 * S],
        [L.rShaft * 1.36, 0.008 * S], [L.rShaft * 1.24, 0.018 * S], [0, 0.018 * S]
    ], 14);
    for (let i = 0; i < ringCount; i++) {
        const u = 0.22 + i * 0.28;
        const ring = makeMesh(`baton_insulator_ring_${i + 1}`, collarGeo, matCeramic);
        ring.position.set(0, shaftStartY + L.shaftLen * u, 0);
        animGroup.add(ring);
    }
    collarGeo.dispose();

    // Chamfered +Z / -Z metallic conductor rails flanking the shaft
    const railLen = L.shaftLen * 0.88;
    const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * S, -railLen * 0.5], [0.016 * S, -railLen * 0.5],
        [0.022 * S, railLen * 0.5], [-0.016 * S, railLen * 0.5]
    ], 0.036 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`baton_conductor_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matMetal);
        rail.position.set(0, shaftMidY, sz * (L.rShaft + 0.014 * S));
        if (sz < 0) rail.rotation.y = Math.PI;
        animGroup.add(rail);
    }
    railGeo.dispose();

    // Recessed side cooling vents on the upper shaft housing
    const ventH = 0.078 * S;
    const ventD = 0.054 * S;
    const ventY = shaftStartY + L.shaftLen * 0.78;
    const ventHostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShaft * 2.28, ventH + 0.024 * S, ventD + 0.026 * S, 0.010 * S, 2, 2.5));
    const ventHost = markNamedPart(makeMesh('baton_emitter_neck', ventHostGeo, matPrimary));
    ventHost.position.set(0, ventY, 0);
    animGroup.add(ventHost);
    ventHostGeo.dispose();

    for (const sx of [-1, 1]) {
        const upAxis = sx > 0 ? '+x' : '-x';
        const ventGeo = makeRecessedPanel(0.018 * S, ventH * 0.76, ventD * 0.80, 0.008 * S, 0.007 * S, 0.003 * S, { upAxis });
        const vent = makeMesh(`baton_heatsink_${sx > 0 ? 'l' : 'r'}`, ventGeo, matCore);
        vent.position.set(sx * (L.rShaft * 1.14 + 0.003 * S), ventY, 0);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    // 5. Flared High-Voltage Emitter Crown + Twin Discharge Prongs + Arc Bolt
    const crownY = shaftEndY + L.headH * 0.36;
    const hHeadD = L.headD * 0.5;
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hHeadD * 0.74, -L.headH * 0.5], [hHeadD * 0.74, -L.headH * 0.5],
        [hHeadD, 0.008 * S], [hHeadD * 0.90, L.headH * 0.5],
        [hHeadD * 0.36, L.headH * 0.34], [-hHeadD * 0.36, L.headH * 0.34],
        [-hHeadD * 0.90, L.headH * 0.5], [-hHeadD, 0.008 * S]
    ], L.headW, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const crownMesh = markNamedPart(makeMesh('baton_emitter_crown', crownGeo, matPrimary));
    crownMesh.position.set(0, crownY, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    // 512px High-Voltage Telemetry & Hazard Decals on unobstructed +X/-X crown faces
    const decalMat = makeCanvasDecal('mat_baton_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.brass;
        ctx2d.fillRect(28, 32, w - 56, 36);
        ctx2d.fillStyle = '#141820';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ARC-90K VOLT', w * 0.5, 60, w - 72);
        for (let b = 0; b < 5; b++) {
            ctx2d.fillStyle = b < 4 ? glowHex : '#3A4454';
            ctx2d.fillRect(36 + b * 88, 92, 72, 48);
        }
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('STUN PULSE READY', w * 0.5, 184, w - 64);
    }, { width: 512, height: 224, roughness: 0.24, metalness: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 0.55 });
    mountSurfaceDecal('baton_telemetry_l', crownMesh, decalMat, [0.094 * S, 0.042 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('baton_telemetry_r', crownMesh, decalMat, [0.094 * S, 0.042 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Twin Ceramic Prong Collars & Chunky Brass Discharge Prongs
    const prongBaseY = crownY + L.headH * 0.34;
    const prongTipY = prongBaseY + L.prongH;
    const prongCollarGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.012 * S], [0.020 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.018 * S, 0], [0.018 * S, 0],
        [0.013 * S, L.prongH * 0.72], [0.006 * S, L.prongH],
        [-0.012 * S, L.prongH * 0.88], [-0.022 * S, L.prongH * 0.45]
    ], 0.030 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.16);

    for (const sz of [-1, 1]) {
        const pCol = makeMesh(`baton_prong_collar_${sz > 0 ? 'f' : 'b'}`, prongCollarGeo, matCeramic);
        pCol.position.set(0, prongBaseY - 0.008 * S, sz * L.prongZ);
        animGroup.add(pCol);

        const prong = makeMesh(`baton_prong_${sz > 0 ? 'f' : 'b'}`, prongGeo, matBrass);
        prong.position.set(0, prongBaseY + 0.004 * S, sz * L.prongZ);
        if (sz < 0) prong.rotation.y = Math.PI;
        animGroup.add(prong);
    }
    prongCollarGeo.dispose();
    prongGeo.dispose();

    // High-Voltage Plasma Arc Bridging the Twin Prongs
    const arcGeo = makeLightningBoltGeo(
        [0, prongTipY - 0.018 * S, -L.prongZ + 0.004 * S],
        [0, prongTipY - 0.018 * S, L.prongZ - 0.004 * S],
        { segments: 9, jaggedness: 0.022 * S, radius: 0.007 * S, branches: 1, seed: 42 }
    );
    const arcMesh = markNamedPart(makeMesh('baton_arc_bolt', arcGeo, matArc, false));
    animGroup.add(arcMesh);
    arcGeo.dispose();

    // 6. Optional Structure Extension: Twin Outer Conductive Arc Cage Rails
    if (L.hasArcCage) {
        const cageBotY = capTopY - 0.010 * S;
        const cageTopY = crownY + 0.010 * S;
        const cageX = L.headW * 0.5 + 0.020 * S;
        const cageH = cageTopY - cageBotY;
        const cageRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, cageH, 0.024 * S, 0.005 * S, 2, 2.4));
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const cRail = makeMesh(`baton_cage_rail_${side}`, cageRailGeo, matMetal);
            cRail.position.set(sx * cageX, (cageBotY + cageTopY) * 0.5, 0);
            animGroup.add(cRail);

            makeStrutBetween(
                `baton_cage_strut_bot_${side}`,
                [sx * (L.capW * 0.38), cageBotY + 0.018 * S, 0],
                [sx * cageX, cageBotY + 0.024 * S, 0],
                [0.010 * S, 0.009 * S], matBrass, { embed: 0.010 * S, parent: animGroup }
            );
            makeStrutBetween(
                `baton_cage_strut_top_${side}`,
                [sx * (L.headW * 0.40), cageTopY - 0.016 * S, 0],
                [sx * cageX, cageTopY - 0.020 * S, 0],
                [0.010 * S, 0.009 * S], matBrass, { embed: 0.010 * S, parent: animGroup }
            );
        }
        cageRailGeo.dispose();
    }

    // 7. Pommel Tactical D-Ring & Skinned Wrist Lanyard
    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('baton_pommel_ring', ringGeo, matMetal);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const lanyard = makeSkinnedTube('baton_lanyard', [
        [0, 0, 0], [0.006 * S, -0.068 * S, -0.012 * S], [0.012 * S, -0.135 * S, -0.020 * S]
    ], [0.014 * S, 0.018 * S, 0.010 * S], matLanyard, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.28
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, prongTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_baton_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}