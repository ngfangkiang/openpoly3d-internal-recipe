// Asset: bolt_action_sniper_rifle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky stylized bolt-action sniper rifle with prismatic bolt carrier, scoped optic, optional bipod & suppressor.

export const meta = {
    id: 'bolt_action_sniper_rifle',
    name: 'Bolt-Action Sniper Rifle',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed', 'bolt_action', 'scoped_optic'],
    sceneTags: ['weapon', 'rifle', 'sniper', 'bolt_action', 'firearm', 'tactical', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'tactical_od', options: ['tactical_od', 'woodland_classic', 'arctic_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.72, step: 0.06 },
        hasBipod: { type: 'boolean', group: 'structure', default: true },
        hasSuppressor: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field Marksman', values: { finish: 'tactical_od', accentColor: '', barrelLength: 0.56, hasBipod: true, hasSuppressor: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Carbine', values: { finish: 'woodland_classic', accentColor: '', barrelLength: 0.42, hasBipod: false, hasSuppressor: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Heavy Anti-Materiel', values: { finish: 'arctic_ops', accentColor: '', barrelLength: 0.72, hasBipod: true, hasSuppressor: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Recon', values: { finish: 'tactical_od', accentColor: '#00E5FF', barrelLength: 0.60, hasBipod: true, hasSuppressor: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Hunter', values: { finish: 'woodland_classic', accentColor: '#FF9E2C', barrelLength: 0.50, hasBipod: false, hasSuppressor: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_sniper_scope_pickup', 'heavy_ammo_crate', 'tactical_recon_ranger', 'sniper_caliber_round'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['tactical_od', 'woodland_classic', 'arctic_ops'], 'tactical_od');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.42, 0.72, 0.56);
    const hasBipod = options.hasBipod !== undefined ? Boolean(options.hasBipod) : true;
    const hasSuppressor = options.hasSuppressor !== undefined ? Boolean(options.hasSuppressor) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, barrelLength, hasBipod, hasSuppressor, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        tactical_od: { chassis: '#4E5D46', metal: '#2D323A', steel: '#9AA6B4', trim: '#252930', brass: '#C89B4B', lens: '#2AA8C4', glow: '#00E5FF' },
        woodland_classic: { chassis: '#7D4E2D', metal: '#30353E', steel: '#B4C0CC', trim: '#262322', brass: '#D4A24C', lens: '#38B6A0', glow: '#FF9E2C' },
        arctic_ops: { chassis: '#D8E2EA', metal: '#363E48', steel: '#B8C4D0', trim: '#2A3038', brass: '#7E8E9E', lens: '#46C2E8', glow: '#38E8FF' }
    };
    const pal = PALETTES[finish] || PALETTES.tactical_od;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        recW: 0.068 * S, recH: 0.086 * S, recLen: 0.255 * S, recCenterZ: 0.112 * S, recCenterY: 0.082 * S,
        stockBackZ: -0.345 * S,
        forendW: 0.062 * S, forendH: 0.068 * S, forendLen: 0.255 * S, forendCenterZ: 0.355 * S, forendCenterY: 0.080 * S,
        barrelY: 0.098 * S, barrelStartZ: 0.235 * S, barrelLen: barrelLength * S, rBarrelBase: 0.022 * S, rBarrelTip: 0.0155 * S,
        brakeLen: 0.072 * S, suppressorLen: 0.175 * S, rSuppressor: 0.027 * S,
        boltZ: 0.075 * S, boltStroke: 0.088 * S, rBolt: 0.0145 * S, rBoltKnob: 0.0165 * S,
        railY: 0.132 * S, railStartZ: 0.005 * S, railEndZ: 0.345 * S,
        scopeY: 0.194 * S, rScopeTube: 0.020 * S, rScopeObj: 0.036 * S, rScopeOcular: 0.028 * S,
        magCenterZ: 0.142 * S, magCenterY: -0.008 * S,
        bipodZ: 0.435 * S, forendBotY: 0.046 * S, forendGripZ: 0.335 * S, forendGripY: 0.044 * S
    });

    const isWood = finish === 'woodland_classic';
    const matChassis = makeMat('mat_sniper_chassis', isWood ? 'wood_natural' : 'primary_surface', {
        color: pal.chassis, roughness: isWood ? 0.68 : 0.62, metalness: 0.04,
        microKind: isWood ? 'wood' : 'panel_lines'
    });
    const matMetal = makeMat('mat_sniper_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matSteel = makeMat('mat_sniper_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_sniper_rubber', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_sniper_grip', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_sniper_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matLens = makeMat('mat_sniper_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.08, metalness: 0.35, clearcoat: 1.0, clearcoatRoughness: 0.06
    });
    const matGlow = makeMat('mat_sniper_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.tactical_od;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sniper_chassis) matByName.mat_sniper_chassis.color.set(p.chassis);
        if (matByName.mat_sniper_metal) matByName.mat_sniper_metal.color.set(p.metal);
        if (matByName.mat_sniper_steel) matByName.mat_sniper_steel.color.set(p.steel);
        if (matByName.mat_sniper_brass) matByName.mat_sniper_brass.color.set(p.brass);
        if (matByName.mat_sniper_lens) matByName.mat_sniper_lens.color.set(p.lens);
        if (matByName.mat_sniper_glow) {
            matByName.mat_sniper_glow.color.set(g);
            setDayEmissive(matByName.mat_sniper_glow, g, 0.28);
            setNightEmissive(matByName.mat_sniper_glow, g, 1.45);
        }
    });

    // 1. Ergonomic Pistol Grip (centered at grip-center [0, 0, 0]) & Trigger Assembly
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.026 * S, 0.062 * S], [0.024 * S, 0.062 * S],
        [0.014 * S, -0.008 * S], [0.002 * S, -0.072 * S],
        [-0.044 * S, -0.076 * S], [-0.036 * S, -0.012 * S]
    ], 0.044 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.10);
    const gripMesh = markNamedPart(makeMesh('sniper_pistol_grip', gripGeo, matGrip));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripHeelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.018 * S, 0.056 * S, 0.006 * S, 2, 2.5));
    const gripHeel = makeMesh('sniper_grip_heel', gripHeelGeo, matMetal);
    gripHeel.position.set(0, -0.076 * S, -0.021 * S);
    animGroup.add(gripHeel);
    gripHeelGeo.dispose();

    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, 0.044 * S], [0.095 * S, 0.044 * S],
        [0.088 * S, -0.010 * S], [0.016 * S, -0.014 * S]
    ], 0.024 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2,
        holes: [[[0.026 * S, 0.034 * S], [0.082 * S, 0.034 * S], [0.076 * S, 0.000 * S], [0.028 * S, -0.002 * S]][0] ? [
            [0.026 * S, 0.034 * S], [0.082 * S, 0.034 * S], [0.076 * S, 0.000 * S], [0.028 * S, -0.002 * S]
        ] : []]
    }), 0.10);
    const trigGuard = makeMesh('sniper_trigger_guard', trigGuardGeo, matMetal);
    animGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.042 * S, 0.040 * S], [0.054 * S, 0.040 * S],
        [0.048 * S, 0.006 * S], [0.038 * S, 0.008 * S]
    ], 0.009 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.12);
    const triggerMesh = makeMesh('sniper_trigger', triggerGeo, matSteel);
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // 2. Sculpted Skeletonized Sniper Stock & Adjustable Cheek Rest
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, 0.048 * S], [-0.012 * S, 0.108 * S],
        [-0.145 * S, 0.106 * S], [-0.320 * S, 0.112 * S],
        [-0.328 * S, -0.042 * S], [-0.255 * S, -0.044 * S],
        [-0.185 * S, -0.018 * S], [-0.046 * S, 0.018 * S]
    ], 0.054 * S, 0.010 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2,
        holes: [[
            [-0.278 * S, 0.068 * S], [-0.155 * S, 0.068 * S],
            [-0.172 * S, 0.008 * S], [-0.275 * S, -0.006 * S]
        ]]
    }), 0.12);
    const stockMesh = markNamedPart(makeMesh('sniper_buttstock', stockGeo, matChassis));
    animGroup.add(stockMesh);
    stockGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.158 * S, 0.030 * S, 0.009 * S, 2, 2.5));
    const buttpad = markNamedPart(makeMesh('sniper_buttpad', buttpadGeo, matRubber));
    buttpad.position.set(0, 0.034 * S, L.stockBackZ + 0.012 * S);
    animGroup.add(buttpad);
    buttpadGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, 0.034 * S, 0.135 * S, 0.011 * S, 2, 2.6));
    const cheekRest = markNamedPart(makeMesh('sniper_cheek_rest', cheekGeo, matRubber));
    cheekRest.position.set(0, 0.132 * S, -0.215 * S);
    animGroup.add(cheekRest);
    cheekGeo.dispose();

    for (const cz of [-0.255 * S, -0.175 * S]) {
        const post = makeStrutBetween(`cheek_post_${cz < -0.2 ? 'r' : 'f'}`, [0, 0.095 * S, cz], [0, 0.130 * S, cz], 0.0075 * S, matSteel, { parent: animGroup });
        post.castShadow = true;
    }

    const cheekKnobGeo = makeLatheProfile([
        [0, -0.008 * S], [0.016 * S, -0.008 * S], [0.016 * S, 0.008 * S], [0, 0.008 * S]
    ], 12);
    cheekKnobGeo.rotateZ(Math.PI * 0.5);
    const cheekKnob = makeMesh('sniper_cheek_wheel', cheekKnobGeo, matGrip);
    cheekKnob.position.set(0.032 * S, 0.088 * S, -0.215 * S);
    animGroup.add(cheekKnob);
    cheekKnobGeo.dispose();

    const monoLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.058 * S, 0.006 * S, 2, 2.4));
    const monoLug = makeMesh('sniper_rear_lug', monoLugGeo, matMetal);
    monoLug.position.set(0, -0.044 * S, -0.285 * S);
    animGroup.add(monoLug);
    monoLugGeo.dispose();

    // 3. Heavy Chamfered Receiver Core & Detachable Box Magazine
    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recLen, 0.012 * S, 2, 2.55), 0.14);
    const receiver = markNamedPart(makeMesh('sniper_receiver', recGeo, matMetal));
    receiver.position.set(0, L.recCenterY, L.recCenterZ);
    animGroup.add(receiver);
    recGeo.dispose();

    const ejectPortGeo = makeRecessedPanel(0.016 * S, 0.036 * S, 0.105 * S, 0.006 * S, 0.010 * S, 0.003 * S, { upAxis: '-x' });
    const ejectPort = makeMesh('sniper_ejection_port', ejectPortGeo, matSteel);
    ejectPort.position.set(-(L.recW * 0.5 + 0.003 * S), L.barrelY - 0.002 * S, L.boltZ + 0.038 * S);
    animGroup.add(ejectPort);
    ejectPortGeo.dispose();

    const chassisBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 1.08, 0.042 * S, 0.215 * S, 0.009 * S, 2, 2.5));
    const chassisBridge = makeMesh('sniper_chassis_cradle', chassisBridgeGeo, matChassis);
    chassisBridge.position.set(0, 0.048 * S, 0.130 * S);
    animGroup.add(chassisBridge);
    chassisBridgeGeo.dispose();

    const magGroup = markNamedPart(makeGroup('sniper_magazine_assembly'));
    const magBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.112 * S, 0.092 * S, 0.008 * S, 2, 2.5));
    const magBody = makeMesh('sniper_mag_body', magBodyGeo, matMetal);
    magBody.position.set(0, L.magCenterY, L.magCenterZ);
    magBody.rotation.x = 0.08;
    magGroup.add(magBody);
    magBodyGeo.dispose();

    const magBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.022 * S, 0.104 * S, 0.007 * S, 2, 2.5));
    const magBase = makeMesh('sniper_mag_baseplate', magBaseGeo, matRubber);
    magBase.position.set(0, L.magCenterY - 0.058 * S, L.magCenterZ - 0.005 * S);
    magBase.rotation.x = 0.08;
    magGroup.add(magBase);
    magBaseGeo.dispose();

    for (const sx of [-1, 1]) {
        const ribGeo = makeRoundedBox(0.008 * S, 0.068 * S, 0.016 * S, 0.003 * S, 1, 2.4);
        const rib = makeMesh(`sniper_mag_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matSteel);
        rib.position.set(sx * 0.024 * S, L.magCenterY - 0.006 * S, L.magCenterZ);
        rib.rotation.x = 0.08;
        magGroup.add(rib);
        ribGeo.dispose();
    }
    animGroup.add(magGroup);

    // 4. Articulated Bolt-Action Carrier (prismatic_slide strictly -Z)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.boltZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.boltStroke, 0] }, defaultOpenRatio: 0
    }));

    const boltBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.072 * S], [L.rBolt * 0.85, -0.072 * S], [L.rBolt * 1.15, -0.058 * S],
        [L.rBolt, -0.044 * S], [L.rBolt, 0.078 * S], [L.rBolt * 0.82, 0.088 * S], [0, 0.088 * S]
    ], 14), 0.14);
    boltBodyGeo.rotateX(Math.PI * 0.5);
    const boltBody = makeMesh('sniper_bolt_carrier', boltBodyGeo, matSteel);
    recoilPivot.add(boltBody);
    boltBodyGeo.dispose();

    const boltArmGeo = makeTaperedTube([
        [-0.008 * S, 0, -0.036 * S],
        [-0.046 * S, -0.004 * S, -0.044 * S],
        [-0.064 * S, -0.032 * S, -0.056 * S]
    ], [0.0095 * S, 0.0085 * S, 0.0075 * S], 10, 8);
    const boltArm = makeMesh('sniper_bolt_handle_arm', boltArmGeo, matSteel);
    recoilPivot.add(boltArm);
    boltArmGeo.dispose();

    const boltKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.020 * S], [L.rBoltKnob * 0.68, -0.017 * S], [L.rBoltKnob, -0.004 * S],
        [L.rBoltKnob * 0.94, 0.012 * S], [L.rBoltKnob * 0.55, 0.020 * S], [0, 0.022 * S]
    ], 12), 0.12);
    boltKnobGeo.rotateZ(Math.PI * 0.32);
    const boltKnob = makeMesh('sniper_bolt_knob', boltKnobGeo, matGrip);
    boltKnob.position.set(-0.068 * S, -0.038 * S, -0.059 * S);
    recoilPivot.add(boltKnob);
    boltKnobGeo.dispose();

    // 5. Sculpted Forend / Handguard, Vents & Top Picatinny Rail
    const forendGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.forendW, L.forendH, L.forendLen, 0.012 * S, 2, 2.55), 0.12);
    const forend = markNamedPart(makeMesh('sniper_handguard', forendGeo, matChassis));
    forend.position.set(0, L.forendCenterY, L.forendCenterZ);
    animGroup.add(forend);
    forendGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 1.06, L.recH * 0.92, 0.038 * S, 0.009 * S, 2, 2.5));
    const collar = makeMesh('sniper_barrel_trunnion', collarGeo, matMetal);
    collar.position.set(0, L.recCenterY + 0.003 * S, L.barrelStartZ);
    animGroup.add(collar);
    collarGeo.dispose();

    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.014 * S, 0.026 * S, 0.165 * S, 0.006 * S, 0.008 * S, 0.003 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const vent = makeMesh(`sniper_handguard_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matMetal);
        vent.position.set(sx * (L.forendW * 0.5 + 0.002 * S), L.forendCenterY + 0.004 * S, L.forendCenterZ + 0.010 * S);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    // Side tactical rangefinder module (hero asymmetry on +X left forend)
    const laserBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, 0.068 * S, 0.006 * S, 2, 2.5));
    const laserBox = markNamedPart(makeMesh('sniper_rangefinder_pod', laserBoxGeo, matMetal));
    laserBox.position.set(L.forendW * 0.5 + 0.011 * S, L.forendCenterY + 0.005 * S, L.forendCenterZ + 0.068 * S);
    animGroup.add(laserBox);
    laserBoxGeo.dispose();

    const laserLedGeo = makeRoundedBox(0.010 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4);
    const laserLed = makeMesh('sniper_rangefinder_led', laserLedGeo, matGlow, false);
    laserLed.position.set(L.forendW * 0.5 + 0.012 * S, L.forendCenterY + 0.005 * S, L.forendCenterZ + 0.101 * S);
    animGroup.add(laserLed);
    laserLedGeo.dispose();

    // Sculpted sawtooth Picatinny top rail
    const railPts = [[L.railStartZ, L.railY - 0.009 * S], [L.railEndZ, L.railY - 0.009 * S], [L.railEndZ, L.railY + 0.005 * S]];
    const toothCount = 14;
    const railSpan = L.railEndZ - L.railStartZ;
    for (let i = toothCount - 1; i >= 0; i--) {
        const zHi = L.railStartZ + ((i + 0.82) / toothCount) * railSpan;
        const zLo = L.railStartZ + ((i + 0.22) / toothCount) * railSpan;
        railPts.push([zHi, L.railY + 0.009 * S], [zLo, L.railY + 0.009 * S], [zLo, L.railY + 0.003 * S]);
    }
    railPts.push([L.railStartZ, L.railY + 0.003 * S]);
    const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(railPts, 0.030 * S, 0.0025 * S, { axis: 'x', bevelSegments: 1 }), 0.12);
    const topRail = markNamedPart(makeMesh('sniper_picatinny_rail', railGeo, matSteel));
    animGroup.add(topRail);
    railGeo.dispose();

    // 6. Heavy Fluted Free-Floating Barrel & Muzzle Brake / Suppressor (Zero-Obstruction +Z Bore)
    const barrelEndZ = L.barrelStartZ + L.barrelLen;
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBarrelBase * 1.25, 0], [L.rBarrelBase * 1.25, 0.045 * S],
        [L.rBarrelBase, 0.065 * S], [L.rBarrelTip * 1.06, L.barrelLen * 0.65],
        [L.rBarrelTip, L.barrelLen - 0.015 * S], [L.rBarrelTip * 1.12, L.barrelLen - 0.010 * S],
        [L.rBarrelTip * 1.12, L.barrelLen], [0, L.barrelLen]
    ], 16), 0.14);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('sniper_heavy_barrel', barrelGeo, matMetal));
    barrelMesh.position.set(0, L.barrelY, L.barrelStartZ);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const fluteLen = Math.max(0.10 * S, L.barrelLen - 0.26 * S);
    const fluteZ = L.barrelStartZ + 0.22 * S + fluteLen * 0.5;
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const fluteGeo = makeRoundedBox(0.006 * S, 0.006 * S, fluteLen, 0.002 * S, 1, 2.4);
        const flute = makeMesh(`sniper_barrel_flute_${i}`, fluteGeo, matSteel);
        flute.position.set(Math.cos(ang) * (L.rBarrelTip * 0.96), L.barrelY + Math.sin(ang) * (L.rBarrelTip * 0.96), fluteZ);
        animGroup.add(flute);
        fluteGeo.dispose();
    }

    let muzzleZ = barrelEndZ;
    if (hasSuppressor) {
        muzzleZ = barrelEndZ + L.suppressorLen;
        const supGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S], [L.rBarrelTip * 1.28, -0.012 * S], [L.rSuppressor * 0.92, 0.008 * S],
            [L.rSuppressor, 0.016 * S], [L.rSuppressor, 0.048 * S], [L.rSuppressor * 0.92, 0.054 * S],
            [L.rSuppressor, 0.062 * S], [L.rSuppressor, L.suppressorLen - 0.022 * S],
            [L.rSuppressor * 0.88, L.suppressorLen - 0.006 * S], [L.rSuppressor * 0.52, L.suppressorLen], [0, L.suppressorLen]
        ], 18), 0.14);
        supGeo.rotateX(Math.PI * 0.5);
        const suppressor = markNamedPart(makeMesh('sniper_suppressor', supGeo, matMetal));
        suppressor.position.set(0, L.barrelY, barrelEndZ);
        animGroup.add(suppressor);
        supGeo.dispose();

        const supRingGeo = makeLatheProfile([
            [0, -0.010 * S], [L.rSuppressor * 1.06, -0.010 * S], [L.rSuppressor * 1.06, 0.010 * S], [0, 0.010 * S]
        ], 16);
        supRingGeo.rotateX(Math.PI * 0.5);
        const supRing = makeMesh('sniper_suppressor_collar', supRingGeo, matGrip);
        supRing.position.set(0, L.barrelY, barrelEndZ + 0.028 * S);
        animGroup.add(supRing);
        supRingGeo.dispose();
    } else {
        muzzleZ = barrelEndZ + L.brakeLen;
        const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, L.brakeLen, 0.007 * S, 2, 2.5), 0.16);
        const brake = markNamedPart(makeMesh('sniper_muzzle_brake', brakeGeo, matSteel));
        brake.position.set(0, L.barrelY, barrelEndZ + L.brakeLen * 0.5 - 0.006 * S);
        animGroup.add(brake);
        brakeGeo.dispose();

        for (const sx of [-1, 1]) {
            const baffleGeo = makeRecessedPanel(0.010 * S, 0.020 * S, L.brakeLen * 0.62, 0.004 * S, 0.007 * S, 0.002 * S, { upAxis: sx > 0 ? '+x' : '-x' });
            const baffle = makeMesh(`sniper_brake_baffle_${sx > 0 ? 'l' : 'r'}`, baffleGeo, matMetal);
            baffle.position.set(sx * 0.021 * S, L.barrelY, barrelEndZ + L.brakeLen * 0.48);
            animGroup.add(baffle);
            baffleGeo.dispose();
        }
    }

    // 7. Chunky High-Magnification Sniper Scope & Turrets
    const scopeGroup = markNamedPart(makeGroup('sniper_scope_assembly'));
    const scopeStartZ = -0.035 * S;
    const scopeTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rScopeOcular * 0.85, 0], [L.rScopeOcular, 0.012 * S],
        [L.rScopeOcular, 0.072 * S], [L.rScopeTube * 1.18, 0.088 * S],
        [L.rScopeTube, 0.105 * S], [L.rScopeTube, 0.215 * S],
        [L.rScopeObj, 0.258 * S], [L.rScopeObj, 0.345 * S],
        [L.rScopeObj * 0.90, 0.352 * S], [0, 0.352 * S]
    ], 18), 0.14);
    scopeTubeGeo.rotateX(Math.PI * 0.5);
    const scopeTube = makeMesh('sniper_scope_body', scopeTubeGeo, matMetal);
    scopeTube.position.set(0, L.scopeY, scopeStartZ);
    scopeGroup.add(scopeTube);
    scopeTubeGeo.dispose();

    const scopeSaddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.048 * S, 0.056 * S, 0.008 * S, 2, 2.5));
    const scopeSaddle = makeMesh('sniper_scope_saddle', scopeSaddleGeo, matMetal);
    scopeSaddle.position.set(0, L.scopeY, 0.132 * S);
    scopeGroup.add(scopeSaddle);
    scopeSaddleGeo.dispose();

    // Twin scope mounting rings
    for (const [idx, rz] of [0.068 * S, 0.198 * S].entries()) {
        const ringFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.030 * S, 0.006 * S, 2, 2.5));
        const ringFoot = makeMesh(`sniper_scope_mount_${idx}`, ringFootGeo, matSteel);
        ringFoot.position.set(0, (L.railY + L.scopeY) * 0.5 - 0.004 * S, rz);
        scopeGroup.add(ringFoot);
        ringFootGeo.dispose();

        const ringCapGeo = makeLatheProfile([
            [0, -0.016 * S], [L.rScopeTube * 1.32, -0.016 * S], [L.rScopeTube * 1.32, 0.016 * S], [0, 0.016 * S]
        ], 16);
        ringCapGeo.rotateX(Math.PI * 0.5);
        const ringCap = makeMesh(`sniper_scope_ring_${idx}`, ringCapGeo, matSteel);
        ringCap.position.set(0, L.scopeY, rz);
        scopeGroup.add(ringCap);
        ringCapGeo.dispose();
    }

    // Elevation (+Y), Windage (-X), and Parallax (+X) turrets
    const elevTurretGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.019 * S, 0], [0.019 * S, 0.010 * S],
        [0.021 * S, 0.014 * S], [0.021 * S, 0.030 * S], [0.017 * S, 0.034 * S], [0, 0.034 * S]
    ], 16), 0.12);
    const elevTurret = makeMesh('sniper_elevation_turret', elevTurretGeo, matGrip);
    elevTurret.position.set(0, L.scopeY + 0.020 * S, 0.132 * S);
    scopeGroup.add(elevTurret);
    elevTurretGeo.dispose();

    for (const sx of [-1, 1]) {
        const sideTurretGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.017 * S, 0.024 * S], [0.014 * S, 0.028 * S], [0, 0.028 * S]
        ], 14);
        sideTurretGeo.rotateZ(sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        const sideTurret = makeMesh(`sniper_side_turret_${sx > 0 ? 'l' : 'r'}`, sideTurretGeo, matGrip);
        sideTurret.position.set(sx * 0.020 * S, L.scopeY, 0.132 * S);
        scopeGroup.add(sideTurret);
        sideTurretGeo.dispose();
    }

    // Optical lenses & illuminated reticle ring
    const frontLensGeo = makeLatheProfile([
        [0, 0], [L.rScopeObj * 0.80, 0], [L.rScopeObj * 0.80, 0.006 * S], [0, 0.008 * S]
    ], 16);
    frontLensGeo.rotateX(Math.PI * 0.5);
    const frontLens = makeMesh('sniper_scope_lens_front', frontLensGeo, matLens, false);
    frontLens.position.set(0, L.scopeY, scopeStartZ + 0.348 * S);
    scopeGroup.add(frontLens);
    frontLensGeo.dispose();

    const rearLensGeo = makeLatheProfile([
        [0, 0], [L.rScopeOcular * 0.78, 0], [L.rScopeOcular * 0.78, 0.006 * S], [0, 0.008 * S]
    ], 16);
    rearLensGeo.rotateX(-Math.PI * 0.5);
    const rearLens = makeMesh('sniper_scope_lens_rear', rearLensGeo, matLens, false);
    rearLens.position.set(0, L.scopeY, scopeStartZ + 0.004 * S);
    scopeGroup.add(rearLens);
    rearLensGeo.dispose();

    const reticleRingGeo = new THREE.TorusGeometry(L.rScopeOcular * 0.84, 0.0028 * S, 6, 18);
    const reticleRing = makeMesh('sniper_reticle_glow_ring', reticleRingGeo, matGlow, false);
    reticleRing.position.set(0, L.scopeY, scopeStartZ + 0.014 * S);
    scopeGroup.add(reticleRing);
    reticleRingGeo.dispose();

    animGroup.add(scopeGroup);

    // 8. Optional Folding Tactical Bipod (Structure Knob)
    if (hasBipod) {
        const bipodGroup = markNamedPart(makeGroup('sniper_bipod_assembly'));
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.058 * S, 0.007 * S, 2, 2.5));
        const bipodClamp = makeMesh('sniper_bipod_clamp', clampGeo, matMetal);
        bipodClamp.position.set(0, L.forendBotY - 0.010 * S, L.bipodZ);
        bipodGroup.add(bipodClamp);
        clampGeo.dispose();

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const legTop = [sx * 0.022 * S, L.forendBotY - 0.016 * S, L.bipodZ];
            const legMid = [sx * 0.072 * S, -0.068 * S, L.bipodZ + 0.032 * S];
            const legBot = [sx * 0.112 * S, -0.155 * S, L.bipodZ + 0.056 * S];

            makeStrutBetween(`sniper_bipod_upper_${tag}`, legTop, legMid, [0.0105 * S, 0.009 * S], matSteel, { parent: bipodGroup, embed: 0.010 * S });
            makeStrutBetween(`sniper_bipod_lower_${tag}`, legMid, legBot, [0.008 * S, 0.007 * S], matMetal, { parent: bipodGroup, embed: 0.010 * S });
            makeStrutBetween(`sniper_bipod_spring_${tag}`, [sx * 0.018 * S, L.forendBotY - 0.012 * S, L.bipodZ - 0.020 * S], legMid, 0.0045 * S, matBrass, { parent: bipodGroup, embed: 0.006 * S });

            const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.034 * S, 0.006 * S, 2, 2.4));
            const foot = makeMesh(`sniper_bipod_foot_${tag}`, footGeo, matRubber);
            foot.position.set(legBot[0], legBot[1] - 0.006 * S, legBot[2]);
            bipodGroup.add(foot);
            footGeo.dispose();
        }
        animGroup.add(bipodGroup);
    }

    // 9. Tertiary Hardware Fasteners & High-Res 512px / 256px Decals
    const rivetGeo = new THREE.SphereGeometry(0.0068 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [idx, rz] of [0.035 * S, 0.185 * S, 0.280 * S, 0.410 * S].entries()) {
            const riv = makeMesh(`sniper_rivet_${sx > 0 ? 'l' : 'r'}_${idx}`, rivetGeo, matBrass);
            const hostHalfW = idx < 2 ? L.recW * 0.5 : L.forendW * 0.5;
            riv.position.set(sx * (hostHalfW + 0.001 * S), L.recCenterY - 0.014 * S, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const receiverDecalMat = makeCanvasDecal('mat_sniper_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 58px monospace';
        ctx2d.fillText('M98-B .338', 34, 96, w - 68);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(34, 126, w - 68, 12);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('SAFE  ●  FIRE', 34, 198, w - 68);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.25 });
    mountSurfaceDecal('sniper_receiver_stencil', receiver, receiverDecalMat, [0.145 * S, 0.056 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const dialDecalMat = makeCanvasDecal('mat_sniper_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#20252C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8EEF4';
        ctx2d.lineWidth = 5;
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const r0 = i % 4 === 0 ? w * 0.30 : w * 0.36;
            const r1 = w * 0.46;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('UP', cx, cy + 14, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.20 });
    mountSurfaceDecal('sniper_turret_dial', elevTurret, dialDecalMat, [0.030 * S, 0.030 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035 * S, parent: scopeGroup
    });

    // 10. Hardware Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.forendGripY, L.forendGripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, muzzleZ + 0.004 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railY + 0.010 * S, 0.145 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('underbarrel_slot', animGroup, [0, L.forendBotY - 0.004 * S, L.bipodZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([stockMesh, receiver, forend, barrelMesh], { name: 'col_sniper_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(scopeGroup, { name: 'col_sniper_scope', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}