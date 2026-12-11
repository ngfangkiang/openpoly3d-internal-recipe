// Asset: tactical_sniper_rifle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-hero bolt-action tactical sniper rifle with prismatic recoil bolt, modular optics, and folding bipod.
// Strict Z-order: stock (-Z) < grip (0,0,0) < receiver/handguard < barrel < muzzle_fx (+Z).

export const meta = {
    id: 'tactical_sniper_rifle',
    name: 'Tactical Sniper Rifle',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'prismatic_recoil', 'optic_rail'],
    sceneTags: ['weapon', 'rifle', 'sniper', 'firearm', 'tactical', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.30, max: 0.56, step: 0.04 },
        opticStyle: { type: 'select', group: 'structure', default: 'long_scope', options: ['long_scope', 'holo_rail', 'thermal_scope'] },
        hasBipod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apex Marksman',
            values: { rarity: 'legendary', accentColor: '', barrelLength: 0.42, opticStyle: 'long_scope', hasBipod: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Recon Carbine',
            values: { rarity: 'rare', accentColor: '', barrelLength: 0.30, opticStyle: 'holo_rail', hasBipod: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Heavy Anti-Materiel',
            values: { rarity: 'legendary', accentColor: '', barrelLength: 0.56, opticStyle: 'thermal_scope', hasBipod: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Thermal',
            values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.46, opticStyle: 'thermal_scope', hasBipod: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Scout Longshot',
            values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.36, opticStyle: 'long_scope', hasBipod: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_ammo_crate', 'cyber_recon_ranger', 'holographic_target_dummy', 'military_supply_drop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.30, 0.56, 0.42);
    const opticStyle = pick(options.opticStyle, ['long_scope', 'holo_rail', 'thermal_scope'], 'long_scope');
    const hasBipod = options.hasBipod !== undefined ? Boolean(options.hasBipod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, opticStyle, hasBipod, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { body: '#525964', barrel: '#8E99A8', core: '#2E333B', grip: '#2B2F36', trim: '#B8C4D0', glow: '#2F81F7' },
        epic: { body: '#3F4858', barrel: '#9BA6B8', core: '#232732', grip: '#262A32', trim: '#A371F7', glow: '#00E5FF' },
        legendary: { body: '#3B4A42', barrel: '#B8C4D0', core: '#2A2F36', grip: '#322E2B', trim: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const recFrontZ = 0.24 * S;
    const barrelLenScaled = barrelLength * S;
    const handguardLen = Math.max(0.18 * S, barrelLenScaled * 0.46);
    const barrelTipZ = recFrontZ + barrelLenScaled;
    const muzzleBrakeLen = 0.095 * S;

    const L = strictLayout({
        S,
        boreY: 0.132 * S,
        recW: 0.068 * S,
        recH: 0.088 * S,
        recL: 0.29 * S,
        recY: 0.122 * S,
        recZ: 0.095 * S,
        recRearZ: -0.05 * S,
        recFrontZ,
        railTopY: 0.174 * S,
        handguardLen,
        handguardW: 0.062 * S,
        handguardH: 0.072 * S,
        handguardY: 0.124 * S,
        handguardFrontZ: recFrontZ + handguardLen,
        handguardMidZ: recFrontZ + handguardLen * 0.5,
        handguardBotY: 0.088 * S,
        barrelLen: barrelLenScaled,
        barrelTipZ,
        muzzleBrakeLen,
        muzzleZ: barrelTipZ + muzzleBrakeLen,
        recoilStroke: 0.065 * S,
        rBarrel: 0.017 * S,
        rScope: 0.024 * S,
        rBoltKnob: 0.014 * S,
        rBipodLeg: 0.010 * S,
        bipodZ: recFrontZ + handguardLen - 0.036 * S
    });

    const matBody = makeMat('mat_sniper_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.78, weathering: roleProfile.weatheringPreset
    });
    const matBarrel = makeMat('mat_sniper_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCore = makeMat('mat_sniper_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.76
    });
    const matTrim = makeMat('mat_sniper_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_sniper_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_sniper_rubber', 'secondary_trim', {
        color: '#25282E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_sniper_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.16, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGem = makeMat('mat_sniper_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sniper_body) matByName.mat_sniper_body.color.set(p.body);
        if (matByName.mat_sniper_barrel) matByName.mat_sniper_barrel.color.set(p.barrel);
        if (matByName.mat_sniper_trim) matByName.mat_sniper_trim.color.set(p.trim);
        if (matByName.mat_sniper_glow) {
            matByName.mat_sniper_glow.color.set(g);
            setDayEmissive(matByName.mat_sniper_glow, g, 0.30);
            setNightEmissive(matByName.mat_sniper_glow, g, 1.45);
        }
    });

    // 1. Ergonomic Pistol Grip (strictly centered at [0, 0, 0] for grip-center pivot)
    const gripProfile = [
        [-0.034 * S, -0.056 * S], [0.016 * S, -0.052 * S],
        [0.030 * S, 0.022 * S], [0.024 * S, 0.088 * S],
        [-0.022 * S, 0.088 * S], [-0.038 * S, 0.014 * S]
    ];
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gripProfile, 0.044 * S, 0.008 * S, {
        axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
    }), 0.10);
    const gripMesh = markNamedPart(makeMesh('sniper_pistol_grip', gripGeo, matGrip));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.018 * S, 0.060 * S, 0.005 * S, 2, 2.4));
    const gripCap = makeMesh('sniper_grip_basecap', gripCapGeo, matTrim);
    gripCap.position.set(0, -0.058 * S, -0.010 * S);
    animGroup.add(gripCap);
    gripCapGeo.dispose();

    const gripStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.092 * S, 0.016 * S, 0.005 * S, 2, 2.4));
    const gripStrap = makeMesh('sniper_grip_backstrap', gripStrapGeo, matBody);
    gripStrap.position.set(0, 0.014 * S, -0.030 * S);
    gripStrap.rotation.x = 0.14;
    animGroup.add(gripStrap);
    gripStrapGeo.dispose();

    // 2. Sculpted Skeletonized Sniper Buttstock (z < 0)
    const stockOuter = [
        [-0.33 * S, 0.008 * S], [-0.24 * S, 0.018 * S], [-0.14 * S, 0.068 * S],
        [-0.02 * S, 0.082 * S], [-0.02 * S, 0.156 * S], [-0.21 * S, 0.154 * S],
        [-0.33 * S, 0.148 * S]
    ];
    const stockHole = [
        [-0.275 * S, 0.052 * S], [-0.155 * S, 0.095 * S],
        [-0.155 * S, 0.126 * S], [-0.275 * S, 0.122 * S]
    ];
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stockOuter, 0.054 * S, 0.009 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2, holes: [stockHole]
    }), 0.14);
    const stockMesh = markNamedPart(makeMesh('sniper_buttstock', stockGeo, matBody));
    animGroup.add(stockMesh);
    stockGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, 0.150 * S, 0.028 * S, 0.009 * S, 2, 2.4));
    const buttpad = markNamedPart(makeMesh('sniper_buttpad', buttpadGeo, matRubber));
    buttpad.position.set(0, 0.078 * S, -0.336 * S);
    animGroup.add(buttpad);
    buttpadGeo.dispose();

    const cheekRiserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.024 * S, 0.135 * S, 0.009 * S, 2, 2.5));
    const cheekRiser = markNamedPart(makeMesh('sniper_cheek_riser', cheekRiserGeo, matRubber));
    cheekRiser.position.set(0, 0.172 * S, -0.215 * S);
    animGroup.add(cheekRiser);
    cheekRiserGeo.dispose();

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.032 * S, 0.014 * S, 0.003 * S, 2, 2.3));
    for (const [i, pz] of [-0.255 * S, -0.175 * S].entries()) {
        const post = makeMesh(`sniper_cheek_post_${i}`, postGeo, matBarrel);
        post.position.set(0, 0.154 * S, pz);
        animGroup.add(post);
    }
    postGeo.dispose();

    const slingRingGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
    const slingRing = makeMesh('sniper_stock_sling_ring', slingRingGeo, matTrim);
    slingRing.position.set(0, 0.018 * S, -0.295 * S);
    slingRing.rotation.y = Math.PI * 0.5;
    animGroup.add(slingRing);
    slingRingGeo.dispose();

    // 3. Lower & Upper Receiver + Recessed Ejection Port + Trigger & Magazine
    const coreRecGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.84, L.recH * 0.84, L.recL * 0.96, 0.010 * S, 2, 2.5));
    const coreRec = makeMesh('sniper_receiver_core', coreRecGeo, matCore);
    coreRec.position.set(0, L.recY, L.recZ);
    animGroup.add(coreRec);
    coreRecGeo.dispose();

    const upperRecGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH * 0.72, L.recL, 0.013 * S, 2, 2.55), 0.14);
    const upperRec = markNamedPart(makeMesh('sniper_upper_receiver', upperRecGeo, matBody));
    upperRec.position.set(0, L.recY + 0.014 * S, L.recZ);
    animGroup.add(upperRec);
    upperRecGeo.dispose();

    const lowerRecGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.88, 0.044 * S, 0.24 * S, 0.009 * S, 2, 2.5));
    const lowerRec = markNamedPart(makeMesh('sniper_lower_receiver', lowerRecGeo, matCore));
    lowerRec.position.set(0, L.recY - 0.036 * S, 0.105 * S);
    animGroup.add(lowerRec);
    lowerRecGeo.dispose();

    // Side recessed ejection port on -X (non-decal side)
    const ejectRecessGeo = makeRecessedPanel(0.016 * S, 0.036 * S, 0.11 * S, 0.007 * S, 0.010 * S, 0.003 * S, { upAxis: '-x' });
    const ejectRecess = makeMesh('sniper_ejection_recess', ejectRecessGeo, matCore);
    ejectRecess.position.set(-L.recW * 0.5 - 0.001 * S, L.boreY, 0.105 * S);
    animGroup.add(ejectRecess);
    ejectRecessGeo.dispose();

    // Trigger guard + trigger
    const trigGuardPts = [
        [0.014 * S, 0.022 * S], [0.095 * S, 0.022 * S], [0.105 * S, 0.080 * S],
        [0.090 * S, 0.080 * S], [0.082 * S, 0.036 * S], [0.014 * S, 0.036 * S]
    ];
    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trigGuardPts, 0.024 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.10);
    const trigGuard = makeMesh('sniper_trigger_guard', trigGuardGeo, matCore);
    animGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.048 * S, 0.044 * S], [0.062 * S, 0.046 * S], [0.056 * S, 0.082 * S], [0.044 * S, 0.082 * S]
    ], 0.010 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }));
    const triggerMesh = makeMesh('sniper_trigger', triggerGeo, matTrim);
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // Detachable heavy sniper box magazine
    const magPts = [
        [0.118 * S, -0.072 * S], [0.212 * S, -0.056 * S],
        [0.205 * S, 0.078 * S], [0.116 * S, 0.078 * S]
    ];
    const magGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(magPts, 0.042 * S, 0.007 * S, {
        axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
    }), 0.12);
    const magMesh = markNamedPart(makeMesh('sniper_magazine', magGeo, matCore));
    animGroup.add(magMesh);
    magGeo.dispose();

    const magPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.018 * S, 0.106 * S, 0.005 * S, 2, 2.4));
    const magPlate = makeMesh('sniper_magazine_floorplate', magPlateGeo, matTrim);
    magPlate.position.set(0, -0.068 * S, 0.165 * S);
    magPlate.rotation.x = -0.16;
    animGroup.add(magPlate);
    magPlateGeo.dispose();

    // 4. Prismatic Recoil Bolt Assembly (strictly slides backward -Z)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.boreY, 0.095 * S], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    const boltBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.055 * S], [0.016 * S, -0.055 * S], [0.018 * S, -0.040 * S],
        [0.018 * S, 0.048 * S], [0.014 * S, 0.055 * S], [0, 0.055 * S]
    ], 12));
    const boltBody = makeMesh('sniper_bolt_carrier', boltBodyGeo, matBarrel);
    boltBody.rotation.x = Math.PI * 0.5;
    boltBody.position.set(-0.022 * S, 0, 0);
    recoilPivot.add(boltBody);
    boltBodyGeo.dispose();

    const boltArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.3));
    const boltArm = makeMesh('sniper_bolt_handle_arm', boltArmGeo, matTrim);
    boltArm.position.set(-0.048 * S, -0.006 * S, -0.028 * S);
    boltArm.rotation.z = 0.28;
    recoilPivot.add(boltArm);
    boltArmGeo.dispose();

    const boltKnobGeo = new THREE.SphereGeometry(L.rBoltKnob, 10, 8);
    const boltKnob = makeMesh('sniper_bolt_knob', boltKnobGeo, matGrip);
    boltKnob.position.set(-0.072 * S, -0.014 * S, -0.028 * S);
    recoilPivot.add(boltKnob);
    boltKnobGeo.dispose();

    // 5. Tactical Energy Core under core_pivot (localized <= 10% emissive accent)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.recY + 0.014 * S, L.recFrontZ - 0.036 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    corePivot.add(makeMesh('sniper_power_core', coreGemGeo, matGem, false));
    coreGemGeo.dispose();

    const coreCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW + 0.010 * S, 0.036 * S, 0.034 * S, 0.007 * S, 2, 2.4));
    const coreCollar = makeMesh('sniper_core_collar', coreCollarGeo, matTrim);
    coreCollar.position.set(0, L.recY + 0.014 * S, L.recFrontZ - 0.036 * S);
    animGroup.add(coreCollar);
    coreCollarGeo.dispose();

    // 6. 512px Tactical Receiver Decal on +X face
    const decalMat = makeCanvasDecal('mat_sniper_hud_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 30, 18, h - 60);
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.fillText('MK-IV', 66, 98, w - 90);
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillStyle = glowHex;
        ctx2d.fillText('.338 // 05', 66, 152, w - 90);
        for (let i = 0; i < 5; i++) {
            ctx2d.fillStyle = i < 4 ? glowHex : '#4A525E';
            ctx2d.fillRect(66 + i * 56, 178, 42, 26);
        }
    }, {
        width: 512, height: 256, roughness: 0.24, metalness: 0.20, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('sniper_receiver_decal', upperRec, decalMat, [0.115 * S, 0.050 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.025 * S, 0], conformToSurface: 'auto', parent: animGroup
    });

    // 7. Handguard / Forend + Side Cooling Recesses + Top Picatinny Rail
    const handguardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handguardW, L.handguardH, L.handguardLen, 0.012 * S, 2, 2.55), 0.14);
    const handguard = markNamedPart(makeMesh('sniper_handguard', handguardGeo, matBody));
    handguard.position.set(0, L.handguardY, L.handguardMidZ);
    animGroup.add(handguard);
    handguardGeo.dispose();

    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.014 * S, 0.032 * S, L.handguardLen * 0.66, 0.007 * S, 0.009 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const vent = makeMesh(`sniper_handguard_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matCore);
        vent.position.set(sx * (L.handguardW * 0.5 + 0.001 * S), L.handguardY, L.handguardMidZ);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    const railLen = L.recL * 0.92 + L.handguardLen * 0.88;
    const railCenterZ = L.recRearZ + 0.02 * S + railLen * 0.5;
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.016 * S, railLen, 0.004 * S, 2, 2.4));
    const railBase = markNamedPart(makeMesh('sniper_top_rail', railBaseGeo, matCore));
    railBase.position.set(0, L.railTopY - 0.006 * S, railCenterZ);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.008 * S, 0.016 * S, 0.002 * S, 2, 2.2));
    const lugCount = Math.max(6, Math.floor(railLen / (0.044 * S)));
    for (let i = 0; i < lugCount; i++) {
        const lz = (railCenterZ - railLen * 0.45) + (i / Math.max(1, lugCount - 1)) * (railLen * 0.90);
        const lug = makeMesh(`sniper_rail_lug_${i}`, lugGeo, matTrim);
        lug.position.set(0, L.railTopY + 0.003 * S, lz);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const underRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, L.handguardLen * 0.78, 0.004 * S, 2, 2.4));
    const underRail = makeMesh('sniper_under_rail', underRailGeo, matGrip);
    underRail.position.set(0, L.handguardBotY - 0.004 * S, L.handguardMidZ);
    animGroup.add(underRail);
    underRailGeo.dispose();

    // 8. Heavy Fluted Lathe Barrel & Oversized Dual-Baffle Muzzle Brake (+Z axis, zero bore obstruction)
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.02 * S],
        [L.rBarrel * 1.38, -0.02 * S],
        [L.rBarrel * 1.38, 0.06 * S],
        [L.rBarrel * 1.12, 0.09 * S],
        [L.rBarrel * 1.04, L.barrelLen * 0.72],
        [L.rBarrel * 0.94, L.barrelLen],
        [0, L.barrelLen]
    ], 14));
    const barrelMesh = markNamedPart(makeMesh('sniper_barrel', barrelGeo, matBarrel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.boreY, L.recFrontZ);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const gasBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.044 * S, 0.036 * S, 0.008 * S, 2, 2.4));
    const gasBlock = makeMesh('sniper_gas_block', gasBlockGeo, matCore);
    gasBlock.position.set(0, L.boreY - 0.002 * S, L.handguardFrontZ + 0.016 * S);
    animGroup.add(gasBlock);
    gasBlockGeo.dispose();

    // Oversized chunky muzzle brake
    const brakeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.040 * S, 0.024 * S, 0.007 * S, 2, 2.4));
    const brakeCollar = makeMesh('sniper_muzzle_collar', brakeCollarGeo, matTrim);
    brakeCollar.position.set(0, L.boreY, L.barrelTipZ + 0.008 * S);
    animGroup.add(brakeCollar);
    brakeCollarGeo.dispose();

    const brakeBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.044 * S, L.muzzleBrakeLen - 0.012 * S, 0.009 * S, 2, 2.5), 0.14);
    const brakeBody = markNamedPart(makeMesh('sniper_muzzle_brake', brakeBodyGeo, matCore));
    brakeBody.position.set(0, L.boreY, L.barrelTipZ + L.muzzleBrakeLen * 0.5 + 0.004 * S);
    animGroup.add(brakeBody);
    brakeBodyGeo.dispose();

    for (const sx of [-1, 1]) {
        const baffleGeo = makeRecessedPanel(0.014 * S, 0.024 * S, L.muzzleBrakeLen * 0.62, 0.006 * S, 0.009 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const baffle = makeMesh(`sniper_muzzle_port_${sx > 0 ? 'l' : 'r'}`, baffleGeo, matBarrel);
        baffle.position.set(sx * (0.027 * S + 0.001 * S), L.boreY, L.barrelTipZ + L.muzzleBrakeLen * 0.52);
        animGroup.add(baffle);
        baffleGeo.dispose();
    }

    // 9. Modular Top Optic Assembly (strictly above boreY and behind muzzleZ)
    const opticY = L.railTopY + 0.046 * S;
    const opticZ = 0.115 * S;

    if (opticStyle === 'long_scope') {
        const ringGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.056 * S, 0.024 * S, 0.008 * S, 2, 2.4));
        for (const [i, rz] of [opticZ - 0.068 * S, opticZ + 0.068 * S].entries()) {
            const ring = makeMesh(`sniper_scope_ring_${i}`, ringGeo, matTrim);
            ring.position.set(0, L.railTopY + 0.028 * S, rz);
            animGroup.add(ring);
        }
        ringGeo.dispose();

        const scopeTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.155 * S],
            [L.rScope * 1.24, -0.155 * S],
            [L.rScope * 1.28, -0.095 * S],
            [L.rScope * 0.88, -0.068 * S],
            [L.rScope * 0.88, 0.078 * S],
            [L.rScope * 1.44, 0.125 * S],
            [L.rScope * 1.48, 0.185 * S],
            [0, 0.185 * S]
        ], 16), 0.12);
        const scopeTube = markNamedPart(makeMesh('sniper_long_scope', scopeTubeGeo, matCore));
        scopeTube.rotation.x = Math.PI * 0.5;
        scopeTube.position.set(0, opticY, opticZ);
        animGroup.add(scopeTube);
        scopeTubeGeo.dispose();

        const turretGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.015 * S, 0], [0.016 * S, 0.024 * S], [0.012 * S, 0.028 * S], [0, 0.028 * S]
        ], 10));
        const topTurret = makeMesh('sniper_scope_elevation_turret', turretGeo, matTrim);
        topTurret.position.set(0, opticY + L.rScope * 0.85, opticZ);
        animGroup.add(topTurret);

        const sideTurret = makeMesh('sniper_scope_windage_turret', turretGeo, matTrim);
        sideTurret.rotation.z = -Math.PI * 0.5;
        sideTurret.position.set(L.rScope * 0.85, opticY, opticZ);
        animGroup.add(sideTurret);
        turretGeo.dispose();

        const frontLensGeo = new THREE.CylinderGeometry(L.rScope * 1.26, L.rScope * 1.26, 0.008 * S, 14);
        const frontLens = makeMesh('sniper_scope_front_lens', frontLensGeo, matGlass, false);
        frontLens.rotation.x = Math.PI * 0.5;
        frontLens.position.set(0, opticY, opticZ + 0.184 * S);
        animGroup.add(frontLens);
        frontLensGeo.dispose();

        const rearLensGeo = new THREE.CylinderGeometry(L.rScope * 1.05, L.rScope * 1.05, 0.008 * S, 14);
        const rearLens = makeMesh('sniper_scope_rear_lens', rearLensGeo, matGem, false);
        rearLens.rotation.x = Math.PI * 0.5;
        rearLens.position.set(0, opticY, opticZ - 0.154 * S);
        animGroup.add(rearLens);
        rearLensGeo.dispose();
    } else if (opticStyle === 'thermal_scope') {
        const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.024 * S, 0.17 * S, 0.006 * S, 2, 2.4));
        const mountMesh = makeMesh('sniper_thermal_mount', mountGeo, matTrim);
        mountMesh.position.set(0, L.railTopY + 0.012 * S, opticZ + 0.015 * S);
        animGroup.add(mountMesh);
        mountGeo.dispose();

        const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.22 * S, 0.014 * S, 2, 2.55), 0.14);
        const housing = markNamedPart(makeMesh('sniper_thermal_housing', housingGeo, matBody));
        housing.position.set(0, opticY + 0.008 * S, opticZ + 0.015 * S);
        animGroup.add(housing);
        housingGeo.dispose();

        const rangefinderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.026 * S, 0.12 * S, 0.008 * S, 2, 2.4));
        const rangefinder = makeMesh('sniper_thermal_rangefinder', rangefinderGeo, matCore);
        rangefinder.position.set(0.026 * S, opticY + 0.044 * S, opticZ + 0.025 * S);
        animGroup.add(rangefinder);
        rangefinderGeo.dispose();

        const thermLensGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.034 * S, 0.042 * S], [0.026 * S, 0.046 * S], [0, 0.046 * S]
        ], 14));
        const thermHood = makeMesh('sniper_thermal_lens_hood', thermLensGeo, matCore);
        thermHood.rotation.x = Math.PI * 0.5;
        thermHood.position.set(0, opticY + 0.008 * S, opticZ + 0.118 * S);
        animGroup.add(thermHood);
        thermLensGeo.dispose();

        const thermGlassGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.008 * S, 14);
        const thermGlass = makeMesh('sniper_thermal_glass', thermGlassGeo, matGlass, false);
        thermGlass.rotation.x = Math.PI * 0.5;
        thermGlass.position.set(0, opticY + 0.008 * S, opticZ + 0.162 * S);
        animGroup.add(thermGlass);
        thermGlassGeo.dispose();

        const statusStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.012 * S, 0.085 * S, 0.003 * S, 2, 2.2));
        const statusStrip = makeMesh('sniper_thermal_status_led', statusStripGeo, matGem, false);
        statusStrip.position.set(0.036 * S, opticY + 0.012 * S, opticZ + 0.015 * S);
        animGroup.add(statusStrip);
        statusStripGeo.dispose();
    } else {
        // Compact armored holographic reflex optic + backup iron sights
        const holoBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.020 * S, 0.095 * S, 0.006 * S, 2, 2.4));
        const holoBase = markNamedPart(makeMesh('sniper_holo_base', holoBaseGeo, matCore));
        holoBase.position.set(0, L.railTopY + 0.012 * S, opticZ);
        animGroup.add(holoBase);
        holoBaseGeo.dispose();

        const holoHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.042 * S, 0], [0.042 * S, 0], [0.034 * S, 0.056 * S], [-0.034 * S, 0.056 * S]
        ], 0.054 * S, 0.006 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2,
            holes: [[[-0.024 * S, 0.012 * S], [0.024 * S, 0.012 * S], [0.020 * S, 0.042 * S], [-0.020 * S, 0.042 * S]]]
        }), 0.12);
        const holoHood = markNamedPart(makeMesh('sniper_holo_hood', holoHoodGeo, matBody));
        holoHood.position.set(0, L.railTopY + 0.018 * S, opticZ);
        animGroup.add(holoHood);
        holoHoodGeo.dispose();

        const holoGlassGeo = makeRoundedBox(0.036 * S, 0.030 * S, 0.006 * S, 0.002 * S, 2, 2.2);
        const holoGlass = makeMesh('sniper_holo_glass', holoGlassGeo, matGlass, false);
        holoGlass.position.set(0, L.railTopY + 0.044 * S, opticZ + 0.012 * S);
        animGroup.add(holoGlass);
        holoGlassGeo.dispose();

        const reticleGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
        const reticleDot = makeMesh('sniper_holo_reticle', reticleGeo, matGem, false);
        reticleDot.position.set(0, L.railTopY + 0.044 * S, opticZ + 0.008 * S);
        animGroup.add(reticleDot);
        reticleGeo.dispose();

        const ironSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, 0.022 * S, 0.005 * S, 2, 2.3));
        const frontSight = makeMesh('sniper_front_iron_sight', ironSightGeo, matTrim);
        frontSight.position.set(0, L.railTopY + 0.016 * S, L.handguardFrontZ - 0.022 * S);
        animGroup.add(frontSight);
        ironSightGeo.dispose();
    }

    // 10. Optional Front Tactical Bipod (hasBipod structure knob)
    if (hasBipod) {
        const bipodHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, 0.048 * S, 0.007 * S, 2, 2.4));
        const bipodHub = markNamedPart(makeMesh('sniper_bipod_hub', bipodHubGeo, matCore));
        bipodHub.position.set(0, L.handguardBotY - 0.016 * S, L.bipodZ);
        animGroup.add(bipodHub);
        bipodHubGeo.dispose();

        const legGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBipodLeg * 1.15, 0], [L.rBipodLeg * 1.10, -0.09 * S],
            [L.rBipodLeg * 0.85, -0.16 * S], [0, -0.16 * S]
        ], 10));
        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.028 * S, 0.006 * S, 2, 2.4));
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const leg = makeMesh(`sniper_bipod_leg_${tag}`, legGeo, matBarrel);
            leg.position.set(sx * 0.024 * S, L.handguardBotY - 0.022 * S, L.bipodZ);
            leg.rotation.set(-0.22, 0, sx * 0.34);
            animGroup.add(leg);

            const foot = makeMesh(`sniper_bipod_foot_${tag}`, footGeo, matRubber);
            foot.position.set(sx * 0.076 * S, L.handguardBotY - 0.168 * S, L.bipodZ + 0.032 * S);
            animGroup.add(foot);
        }
        legGeo.dispose();
        footGeo.dispose();
    }

    // 11. Chunky Hardware Rivets along Receiver & Handguard
    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        for (const [i, rz] of [-0.015 * S, 0.215 * S, L.handguardFrontZ - 0.025 * S].entries()) {
            const riv = makeMesh(`sniper_rivet_${tag}_${i}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.recW * 0.49), L.recY - 0.006 * S, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 12. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.handguardBotY - 0.016 * S, L.handguardMidZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.008 * S, opticZ], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('muzzle_fx', animGroup, [0, L.boreY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([stockMesh, upperRec, lowerRec, gripMesh, magMesh], {
        name: 'col_sniper_chassis', type: 'box', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider([handguard, barrelMesh, brakeBody], {
        name: 'col_sniper_barrel', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment'
    });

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