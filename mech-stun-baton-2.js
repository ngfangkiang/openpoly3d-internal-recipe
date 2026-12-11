// Asset: mech_stun_baton | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Chunky Sci-Fi Mech Stun Baton with induction coils, articulated shock prongs, and plasma core_pivot

export const meta = {
    id: 'mech_stun_baton',
    name: 'Mech Stun Baton',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'shock_emitter', 'energy_core'],
    sceneTags: ['weapon', 'baton', 'stun', 'mech', 'scifi', 'trooper', 'cyber', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        batonLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 1.02, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.38, step: 0.04 },
        coilTier: { type: 'select', group: 'structure', default: 'twin_prong', options: ['compact_baton', 'twin_prong', 'overload_cage'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Shock Baton', values: { rarity: 'epic', accentColor: '', batonLength: 0.78, guardWidth: 0.28, coilTier: 'twin_prong', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Patrol Stun Rod', values: { rarity: 'rare', accentColor: '', batonLength: 0.58, guardWidth: 0.22, coilTier: 'compact_baton', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Overload Maul', values: { rarity: 'legendary', accentColor: '', batonLength: 1.02, guardWidth: 0.38, coilTier: 'overload_cage', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Arc Surge', values: { rarity: 'epic', accentColor: '#00E5FF', batonLength: 0.84, guardWidth: 0.28, coilTier: 'twin_prong', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Riot Breaker Cage', values: { rarity: 'legendary', accentColor: '#FF9E2C', batonLength: 0.72, guardWidth: 0.36, coilTier: 'overload_cage', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mech_riot_shield', 'scifi_trooper_chibi', 'plasma_emp_grenade', 'mech_charging_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeFaceted, makeSkinnedTube, makeLightningBoltGeo,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const batonLength = clamp(options.batonLength, 0.58, 1.02, 0.78);
    const guardWidth = clamp(options.guardWidth, 0.22, 0.38, 0.28);
    const coilTier = pick(options.coilTier, ['compact_baton', 'twin_prong', 'overload_cage'], 'twin_prong');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, batonLength, guardWidth, coilTier, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { armor: '#68768A', steel: '#BCC8D4', brass: '#C89B4B', frame: '#2E343E', rubber: '#262A30', strap: '#3A4A5E', glow: '#2F81F7' },
        epic: { armor: '#E2E7EE', steel: '#C2CEDB', brass: '#D4A24C', frame: '#2B313B', rubber: '#23272E', strap: '#2F6FD6', glow: '#00E5FF' },
        legendary: { armor: '#E8A838', steel: '#D0DCE8', brass: '#D99B38', frame: '#262B34', rubber: '#20242A', strap: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const coilCount = coilTier === 'compact_baton' ? 2 : (coilTier === 'overload_cage' ? 4 : 3);
    const hasSidePods = coilTier !== 'compact_baton';
    const hasArcCage = coilTier === 'overload_cage';

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.026 * S,
        guardW: guardWidth * S,
        guardThickX: 0.072 * S,
        receiverW: 0.092 * S,
        receiverH: 0.145 * S,
        receiverD: 0.132 * S,
        shaftLen: batonLength * S,
        rShaft: 0.032 * S,
        rCoil: 0.054 * S,
        prongLen: (coilTier === 'compact_baton' ? 0.17 : (coilTier === 'overload_cage' ? 0.26 : 0.22)) * S,
        prongSpanZ: (coilTier === 'compact_baton' ? 0.052 : (coilTier === 'overload_cage' ? 0.078 : 0.066)) * S,
        rCore: 0.030 * S,
        coilCount
    });

    const matArmor = makeMat('mat_baton_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.26, hdrMetalness: 0.56,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_baton_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_baton_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matFrame = makeMat('mat_baton_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matRubber = makeMat('mat_baton_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.04, microTexture: true, microKind: 'knurled_grip'
    });
    const matStrap = makeMat('mat_baton_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_baton_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_baton_armor) matByName.mat_baton_armor.color.set(p.armor);
        if (matByName.mat_baton_steel) matByName.mat_baton_steel.color.set(p.steel);
        if (matByName.mat_baton_brass) matByName.mat_baton_brass.color.set(p.brass);
        if (matByName.mat_baton_strap) matByName.mat_baton_strap.color.set(p.strap);
        if (matByName.mat_baton_glow) {
            matByName.mat_baton_glow.color.set(g);
            setDayEmissive(matByName.mat_baton_glow, g, 0.42);
            setNightEmissive(matByName.mat_baton_glow, g, 1.55);
        }
    });

    // 1. Ergonomic Knurled Grip & Heavy Pommel Counterweight (centered at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matRubber, metal: matFrame, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'baton_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.052 * S], [0.022 * S, -0.048 * S], [0.044 * S, -0.024 * S],
        [0.046 * S, 0.008 * S], [0.036 * S, 0.022 * S], [0, 0.022 * S]
    ], 14), 0.12);
    const pommelCap = markNamedPart(makeMesh('baton_pommel_cap', pommelCapGeo, matArmor));
    pommelCap.position.set(0, gripRes.pommelBottomY - 0.008 * S, 0);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('baton_pommel_ring', ringGeo, matSteel);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.062 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.068 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const lanyard = makeSkinnedTube('baton_lanyard', [
        [0, 0, 0], [0.006 * S, -0.065 * S, -0.010 * S], [0.012 * S, -0.132 * S, -0.016 * S]
    ], [0.013 * S, 0.018 * S, 0.009 * S], matStrap, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.28
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-32, 32], z: [-32, 32] } });
    }

    // 2. Oversized Sculpted Mech Crossguard & Knuckle D-Guard
    const guardY = gripRes.topY + 0.026 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.022 * S], [-hw * 0.72, -0.028 * S], [0, -0.042 * S],
        [hw * 0.72, -0.028 * S], [hw, 0.022 * S], [hw * 0.88, 0.056 * S],
        [hw * 0.34, 0.044 * S], [0, 0.060 * S], [-hw * 0.34, 0.044 * S], [-hw * 0.88, 0.056 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('baton_handguard', guardGeo, matArmor));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const knuckleBowGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, gripRes.pommelBottomY + 0.006 * S, 0.024 * S],
        [0, gripRes.pommelBottomY + 0.016 * S, hw * 0.76],
        [0, 0, hw * 0.88],
        [0, guardY - 0.012 * S, hw * 0.78]
    ], [0.016 * S, 0.018 * S, 0.018 * S, 0.017 * S], 14, 8, { profile: 'rect', aspect: 0.72, capEnds: true }), 0.12);
    const knuckleBow = markNamedPart(makeMesh('baton_knuckle_bow', knuckleBowGeo, matFrame));
    animGroup.add(knuckleBow);
    knuckleBowGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.046 * S, 0.042 * S, 0.010 * S, 2, 2.5));
        const bumper = makeMesh(`guard_bumper_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matFrame);
        bumper.position.set(0, guardY + 0.026 * S, sz * (hw - 0.008 * S));
        animGroup.add(bumper);
        bumperGeo.dispose();
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.010 * S, sz * (hw * 0.56));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 3. Armored Receiver Housing, Asymmetric Power Cell & 512px Decals
    const receiverY = guardY + 0.046 * S + L.receiverH * 0.5;
    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, L.receiverD, 0.016 * S, 2, 2.55), 0.14);
    const receiverMesh = markNamedPart(makeMesh('baton_receiver', receiverGeo, matArmor));
    receiverMesh.position.set(0, receiverY, 0);
    animGroup.add(receiverMesh);
    receiverGeo.dispose();

    for (const sz of [-1, 1]) {
        const ventGeo = makeRecessedPanel(L.receiverW * 0.62, L.receiverH * 0.56, 0.018 * S, 0.008 * S, 0.008 * S, 0.003 * S, {
            upAxis: sz > 0 ? '+z' : '-z'
        });
        const vent = makeMesh(`receiver_vent_${sz > 0 ? 'f' : 'b'}`, ventGeo, matFrame);
        vent.position.set(0, receiverY, sz * (L.receiverD * 0.5 + 0.006 * S));
        animGroup.add(vent);
        ventGeo.dispose();
    }

    // Asymmetric +X side battery cartridge
    const packW = 0.044 * S;
    const packH = L.receiverH * 0.78;
    const packD = L.receiverD * 0.68;
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(packW, packH, packD, 0.010 * S, 2, 2.5), 0.12);
    const batteryPack = markNamedPart(makeMesh('baton_battery_pack', packGeo, matFrame));
    batteryPack.position.set(L.receiverW * 0.5 + packW * 0.34, receiverY - 0.004 * S, 0);
    animGroup.add(batteryPack);
    packGeo.dispose();

    const chargeBarGeo = makeRoundedBox(0.010 * S, packH * 0.62, 0.020 * S, 0.004 * S, 2, 2.4);
    const chargeBar = makeMesh('baton_charge_bar', chargeBarGeo, matGlow, false);
    chargeBar.position.set(L.receiverW * 0.5 + packW * 0.84, receiverY - 0.004 * S, 0.018 * S);
    animGroup.add(chargeBar);
    chargeBarGeo.dispose();

    const hazardDecalMat = makeCanvasDecal('mat_baton_decal_main', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.brass;
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 32, 0);
            ctx2d.lineTo(i * 64 - 24, 90);
            ctx2d.lineTo(i * 64 - 56, 90);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(24, 112, w - 48, h - 140);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 112, w - 48, h - 140);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 76px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HV-8K', w * 0.5, 250, w - 80);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 46px monospace';
        ctx2d.fillText('MK-IV ARC', w * 0.5, 330, w - 80);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('CAUTION HIGH VOLTAGE', w * 0.5, 420, w - 72);
    }, { width: 512, height: 512, roughness: 0.30, metalness: 0.22 });
    mountSurfaceDecal('baton_receiver_badge', receiverMesh, hazardDecalMat, [L.receiverD * 0.72, L.receiverH * 0.72], {
        face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 4. Inner Core Shaft, Stepped Induction Coils & Emitter Collar
    const shaftBaseY = receiverY + L.receiverH * 0.5 - 0.018 * S;
    const shaftTopY = guardY + L.shaftLen - L.prongLen;
    const shaftSpan = Math.max(0.18 * S, shaftTopY - shaftBaseY);

    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShaft * 1.18, 0], [L.rShaft * 1.12, shaftSpan * 0.14],
        [L.rShaft * 0.94, shaftSpan * 0.22], [L.rShaft * 0.94, shaftSpan * 0.82],
        [L.rShaft * 1.16, shaftSpan * 0.92], [L.rShaft * 1.16, shaftSpan], [0, shaftSpan]
    ], 16), 0.10);
    const shaftMesh = markNamedPart(makeMesh('baton_core_shaft', shaftGeo, matFrame));
    shaftMesh.position.set(0, shaftBaseY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const coilRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [L.rCoil * 0.84, -0.018 * S], [L.rCoil, -0.009 * S],
        [L.rCoil, 0.009 * S], [L.rCoil * 0.84, 0.018 * S], [0, 0.018 * S]
    ], 16), 0.14);
    const spacerGeo = makeLatheProfile([
        [0, -0.010 * S], [L.rCoil * 0.72, -0.010 * S], [L.rCoil * 0.76, 0],
        [L.rCoil * 0.72, 0.010 * S], [0, 0.010 * S]
    ], 14);
    for (let i = 0; i < L.coilCount; i++) {
        const t = (i + 0.5) / L.coilCount;
        const cy = shaftBaseY + shaftSpan * (0.14 + t * 0.72);
        const coil = makeMesh(`baton_induction_coil_${i + 1}`, coilRingGeo, matBrass);
        coil.position.set(0, cy, 0);
        animGroup.add(coil);
        const spacer = makeMesh(`baton_coil_spacer_${i + 1}`, spacerGeo, matRubber);
        spacer.position.set(0, cy - 0.022 * S, 0);
        animGroup.add(spacer);
    }
    coilRingGeo.dispose();
    spacerGeo.dispose();

    // Upper Emitter Collar
    const collarY = shaftBaseY + shaftSpan + 0.012 * S;
    const collarH = 0.068 * S;
    const collarD = L.prongSpanZ * 2 + 0.056 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.94, collarH, collarD, 0.014 * S, 2, 2.55), 0.14);
    const emitterCollar = markNamedPart(makeMesh('baton_emitter_collar', collarGeo, matArmor));
    emitterCollar.position.set(0, collarY, 0);
    animGroup.add(emitterCollar);
    collarGeo.dispose();

    // Side Capacitor Cylinders & Struts (twin_prong & overload_cage)
    if (hasSidePods) {
        const podGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.062 * S], [0.020 * S, -0.056 * S], [0.024 * S, -0.040 * S],
            [0.024 * S, 0.040 * S], [0.020 * S, 0.056 * S], [0, 0.062 * S]
        ], 12), 0.12);
        const podY = shaftBaseY + shaftSpan * 0.54;
        for (const sx of [-1, 1]) {
            const podX = sx * (L.rCoil + 0.022 * S);
            const pod = makeMesh(`baton_capacitor_${sx > 0 ? 'l' : 'r'}`, podGeo, matSteel);
            pod.position.set(podX, podY, 0);
            animGroup.add(pod);
            makeStrutBetween(`baton_cap_strut_lo_${sx > 0 ? 'l' : 'r'}`, [sx * L.rShaft * 0.7, receiverY + L.receiverH * 0.36, 0], [podX, podY - 0.045 * S, 0], 0.010 * S, matFrame, { embed: 0.016 * S, parent: animGroup });
            makeStrutBetween(`baton_cap_strut_hi_${sx > 0 ? 'l' : 'r'}`, [sx * L.rShaft * 0.7, collarY, 0], [podX, podY + 0.045 * S, 0], 0.010 * S, matFrame, { embed: 0.016 * S, parent: animGroup });
        }
        podGeo.dispose();
    }

    // 5. Twin Armored Shock Prongs, Central Plasma Core & Overload Cage
    const prongBaseY = collarY + collarH * 0.36;
    const tipY = prongBaseY + L.prongLen;
    for (const sz of [-1, 1]) {
        const prongPts = [
            [0, 0],
            [sz * 0.036 * S, 0.012 * S],
            [sz * 0.042 * S, L.prongLen * 0.58],
            [sz * 0.024 * S, L.prongLen],
            [sz * 0.004 * S, L.prongLen * 0.96],
            [sz * 0.008 * S, L.prongLen * 0.24],
            [-sz * 0.008 * S, 0]
        ];
        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, 0.048 * S, 0.009 * S, {
            axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
        }), 0.16);
        const prong = markNamedPart(makeMesh(`baton_shock_prong_${sz > 0 ? 'f' : 'b'}`, prongGeo, matSteel));
        prong.position.set(0, prongBaseY, sz * (L.prongSpanZ - 0.008 * S));
        animGroup.add(prong);
        prongGeo.dispose();

        const padGeo = makeRoundedBox(0.024 * S, L.prongLen * 0.58, 0.014 * S, 0.004 * S, 2, 2.4);
        const pad = makeMesh(`baton_electrode_pad_${sz > 0 ? 'f' : 'b'}`, padGeo, matGlow, false);
        pad.position.set(0, prongBaseY + L.prongLen * 0.56, sz * (L.prongSpanZ - 0.008 * S));
        animGroup.add(pad);
        padGeo.dispose();
    }

    // Standard Energy Core Pivot (core_pivot) inside emitter bay
    const coreY = prongBaseY + L.prongLen * 0.44;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.14);
    corePivot.add(makeMesh('baton_plasma_core', coreGeo, matGlow, false));
    coreGeo.dispose();

    const arcBoltGeo = makeLightningBoltGeo(
        [0, 0.024 * S, -L.prongSpanZ + 0.016 * S],
        [0, 0.024 * S, L.prongSpanZ - 0.016 * S],
        { segments: 7, jaggedness: 0.014 * S, radius: 0.0055 * S, branches: 1, seed: 42 }
    );
    const arcBolt = makeMesh('baton_plasma_arc', arcBoltGeo, matGlow, false);
    arcBolt.userData.allowFloat = true;
    corePivot.add(arcBolt);
    arcBoltGeo.dispose();

    // Overload Faraday Arc Cage (overload_cage structure tier)
    if (hasArcCage) {
        const cageSpanX = L.receiverW * 0.56;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const railGeo = bakeConvexEdgeHighlight(makeTaperedTube([
                    [sx * cageSpanX * 0.72, collarY, sz * (L.prongSpanZ * 0.72)],
                    [sx * cageSpanX * 1.18, prongBaseY + L.prongLen * 0.48, sz * (L.prongSpanZ * 1.18)],
                    [sx * cageSpanX * 0.44, tipY - 0.024 * S, sz * (L.prongSpanZ * 0.96)]
                ], [0.010 * S, 0.011 * S, 0.009 * S], 10, 6, { profile: 'rect', aspect: 0.8, capEnds: true }), 0.12);
                const rail = makeMesh(`baton_cage_rail_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, railGeo, matBrass);
                animGroup.add(rail);
                railGeo.dispose();
            }
        }
    }

    // Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_baton_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}