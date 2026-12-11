// Asset: crystal_crossbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi arcane crystal crossbow (grip-center [0,0,0], muzzle +Z)
// Rig: handheld_showcase (core_pivot energy_core + recoil_slide_pivot prismatic_slide)

export const meta = {
    id: 'crystal_crossbow',
    name: 'Crystal Crossbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'prismatic_draw_slide'],
    sceneTags: ['weapon', 'crossbow', 'crystal', 'arcane', 'ranged', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        prodSpan: { type: 'number', group: 'proportion', default: 0.72, min: 0.56, max: 0.90, step: 0.04 },
        barrelLength: { type: 'number', group: 'proportion', default: 0.54, min: 0.42, max: 0.68, step: 0.04 },
        hasCrystalScope: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Astral Crystal Crossbow',
            values: { rarity: 'legendary', accentColor: '', prodSpan: 0.72, barrelLength: 0.54, hasCrystalScope: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Hand Crossbow',
            values: { rarity: 'rare', accentColor: '', prodSpan: 0.56, barrelLength: 0.42, hasCrystalScope: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Sovereign Siege Arbalest',
            values: { rarity: 'legendary', accentColor: '', prodSpan: 0.90, barrelLength: 0.68, hasCrystalScope: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Voidlight Night Arbalest',
            values: { rarity: 'epic', accentColor: '#00E5FF', prodSpan: 0.76, barrelLength: 0.56, hasCrystalScope: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Recurve Striker',
            values: { rarity: 'epic', accentColor: '#FF3B6B', prodSpan: 0.84, barrelLength: 0.46, hasCrystalScope: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['crystal_quiver_pack', 'arcane_crystal_bolt', 'crystal_mage_staff', 'aegis_kite_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, wrapRibbonOnSurface, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const prodSpan = clamp(options.prodSpan, 0.56, 0.90, 0.72);
    const barrelLength = clamp(options.barrelLength, 0.42, 0.68, 0.54);
    const hasCrystalScope = options.hasCrystalScope !== undefined ? Boolean(options.hasCrystalScope) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, prodSpan, barrelLength, hasCrystalScope, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: {
            frame: '#2D3542', trim: '#B8C4D0', wood: '#6E4726', grip: '#4A3222',
            crystal: '#4CC9F0', glow: '#00E5FF', glass: '#8FD3F4'
        },
        epic: {
            frame: '#262436', trim: '#C2B4D6', wood: '#523438', grip: '#3A2634',
            crystal: '#B06BF7', glow: '#D580FF', glass: '#B8E0FF'
        },
        legendary: {
            frame: '#2C313A', trim: '#D4A24C', wood: '#7C4F2B', grip: '#5A3A22',
            crystal: '#38D6E8', glow: '#00E5FF', glass: '#8FD3F4'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        S,
        halfSpan: prodSpan * 0.5 * S,
        barrelLen: barrelLength * S,
        receiverW: 0.088 * S,
        receiverH: 0.098 * S,
        receiverBotY: 0.036 * S,
        receiverTopY: 0.134 * S,
        receiverRearZ: -0.068 * S,
        railTopY: 0.146 * S,
        boreY: 0.162 * S,
        muzzleZ: (barrelLength + 0.036) * S,
        yokeZ: barrelLength * 0.82 * S,
        tipZ: barrelLength * 0.40 * S,
        carriageRestZ: barrelLength * 0.34 * S,
        drawStroke: Math.min(0.18, barrelLength * 0.30) * S,
        coreY: 0.112 * S,
        coreZ: barrelLength * 0.20 * S,
        foregripZ: barrelLength * 0.48 * S,
        stockRearZ: -0.285 * S,
        rGrip: 0.024 * S,
        rForegrip: 0.022 * S,
        rRivet: 0.008 * S,
        rBolt: 0.0085 * S,
        rLens: 0.020 * S
    });

    const matFrame = makeMat('mat_xbow_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matTrim = makeMat('mat_xbow_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_xbow_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_xbow_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matCrystal = makeMat('mat_xbow_crystal', 'primary_surface', {
        color: crystalHex, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.38 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.38, nightUseAccent: true
    });
    const matCore = makeMat('mat_xbow_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGlass = makeMat('mat_xbow_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        const c = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_xbow_frame) matByName.mat_xbow_frame.color.set(p.frame);
        if (matByName.mat_xbow_trim) matByName.mat_xbow_trim.color.set(p.trim);
        if (matByName.mat_xbow_wood) matByName.mat_xbow_wood.color.set(p.wood);
        if (matByName.mat_xbow_grip) matByName.mat_xbow_grip.color.set(p.grip);
        if (matByName.mat_xbow_crystal) {
            matByName.mat_xbow_crystal.color.set(c);
            setDayEmissive(matByName.mat_xbow_crystal, g, 0.10);
            setNightEmissive(matByName.mat_xbow_crystal, g, 0.38);
        }
        if (matByName.mat_xbow_core) {
            matByName.mat_xbow_core.color.set(g);
            setDayEmissive(matByName.mat_xbow_core, g, 0.36);
            setNightEmissive(matByName.mat_xbow_core, g, 1.45);
        }
    });

    // 1. Ergonomic Pistol Grip (strictly centered at [0, 0, 0]) & Trigger Assembly
    const gripGroup = markNamedPart(makeGroup('crossbow_pistol_grip'));
    const gripTilt = makeGroup('grip_tilt_offset');
    gripTilt.rotation.x = 0.24;
    gripGroup.add(gripTilt);

    const gripCoreGeo = makeLatheProfile([
        [0, -0.095 * S], [L.rGrip * 1.15, -0.088 * S], [L.rGrip * 1.05, -0.055 * S],
        [L.rGrip * 0.96, 0.0], [L.rGrip * 1.08, 0.052 * S], [L.rGrip * 1.18, 0.072 * S], [0, 0.078 * S]
    ], 14, [0.92, 1.0, 1.18]);
    gripTilt.add(makeMesh('grip_handle_core', gripCoreGeo, matGrip));
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
        (y) => L.rGrip * (1.02 + 0.08 * Math.abs(y / (0.08 * S))),
        -0.068 * S, 0.044 * S,
        { turns: 5, samples: 40, thickness: 0.005 * S, width: 0.014 * S, embed: 0.002 * S, profile: 'strap' }
    );
    wrapGeo.scale(0.94, 1.0, 1.16);
    gripTilt.add(makeMesh('grip_leather_wrap', wrapGeo, matWood));
    wrapGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.122 * S], [0.018 * S, -0.114 * S], [0.032 * S, -0.098 * S],
        [0.028 * S, -0.082 * S], [0, -0.080 * S]
    ], 12, [0.95, 1.0, 1.18]), 0.12);
    gripTilt.add(makeMesh('grip_pommel_cap', pommelGeo, matTrim));
    pommelGeo.dispose();
    animGroup.add(gripGroup);

    const guardLoopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.008 * S, -0.012 * S], [0.088 * S, -0.012 * S], [0.098 * S, 0.048 * S],
        [0.082 * S, 0.052 * S], [0.072 * S, 0.006 * S], [0.004 * S, 0.006 * S]
    ], 0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.10);
    const guardLoop = markNamedPart(makeMesh('trigger_guard', guardLoopGeo, matTrim));
    guardLoop.position.set(0, 0.006 * S, 0.010 * S);
    animGroup.add(guardLoop);
    guardLoopGeo.dispose();

    const triggerGeo = makeBeveledExtrude([
        [0.010 * S, 0.048 * S], [0.028 * S, 0.048 * S], [0.020 * S, 0.014 * S],
        [0.004 * S, 0.008 * S], [0.012 * S, 0.026 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 });
    const triggerMesh = makeMesh('trigger_blade', triggerGeo, matTrim);
    triggerMesh.position.set(0, 0.006 * S, 0.024 * S);
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // 2. Sculpted Shoulder Stock (strictly behind grip: z < 0)
    const stockGroup = markNamedPart(makeGroup('crossbow_stock'));
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.stockRearZ + 0.015 * S, 0.004 * S],
        [L.stockRearZ + 0.006 * S, 0.118 * S],
        [-0.048 * S, 0.128 * S],
        [-0.042 * S, 0.050 * S],
        [-0.115 * S, 0.036 * S]
    ], 0.062 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.10);
    stockGroup.add(makeMesh('stock_wood_body', stockGeo, matWood));
    stockGeo.dispose();

    const cheekGeo = makeRoundedBox(0.072 * S, 0.032 * S, 0.135 * S, 0.014 * S, 2, 2.5);
    const cheekMesh = makeMesh('stock_cheek_rest', cheekGeo, matGrip);
    cheekMesh.position.set(0, 0.126 * S, -0.178 * S);
    stockGroup.add(cheekMesh);
    cheekGeo.dispose();

    const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.136 * S, 0.028 * S, 0.010 * S, 2, 2.4), 0.12);
    const buttMesh = makeMesh('stock_buttplate', buttGeo, matTrim);
    buttMesh.position.set(0, 0.064 * S, L.stockRearZ);
    stockGroup.add(buttMesh);
    buttGeo.dispose();

    const slingGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
    const slingMesh = makeMesh('stock_sling_ring', slingGeo, matTrim);
    slingMesh.position.set(0, 0.004 * S, L.stockRearZ + 0.045 * S);
    slingMesh.rotation.y = Math.PI * 0.5;
    stockGroup.add(slingMesh);
    slingGeo.dispose();
    animGroup.add(stockGroup);

    // 3. Main Receiver, Recessed Flight Track & Armored Side Shrouds
    const receiverLen = L.barrelLen - L.receiverRearZ;
    const receiverCenterZ = (L.barrelLen + L.receiverRearZ) * 0.5;
    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.receiverW, L.receiverH, receiverLen, 0.014 * S, 2, 2.45
    ), 0.10);
    const receiverMesh = markNamedPart(makeMesh('crossbow_receiver', receiverGeo, matFrame));
    receiverMesh.position.set(0, (L.receiverBotY + L.receiverTopY) * 0.5, receiverCenterZ);
    animGroup.add(receiverMesh);
    receiverGeo.dispose();

    const railLen = L.barrelLen * 0.94;
    const railGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.receiverW * 0.86, 0.024 * S, railLen, 0.018 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' }
    ), 0.12);
    const railMesh = markNamedPart(makeMesh('flight_rail_track', railGeo, matTrim));
    railMesh.position.set(0, L.receiverTopY + 0.008 * S, L.barrelLen * 0.51);
    animGroup.add(railMesh);
    railGeo.dispose();

    const shroudLen = L.barrelLen * 0.62;
    const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.045 * S, 0.048 * S],
        [shroudLen, 0.056 * S],
        [shroudLen + 0.036 * S, 0.124 * S],
        [-0.028 * S, 0.130 * S]
    ], 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);

    let shroudL = null;
    let shroudR = null;
    const ventGeoL = makeRecessedPanel(0.012 * S, 0.036 * S, shroudLen * 0.42, 0.008 * S, 0.007 * S, 0.003 * S, { upAxis: '+x' });
    const ventGeoR = makeRecessedPanel(0.012 * S, 0.036 * S, shroudLen * 0.42, 0.008 * S, 0.007 * S, 0.003 * S, { upAxis: '-x' });

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const shroud = markNamedPart(makeMesh(`receiver_shroud_${tag}`, shroudGeo, matTrim));
        shroud.position.set(sx * (L.receiverW * 0.5 + 0.006 * S), 0, 0.020 * S);
        animGroup.add(shroud);
        if (sx > 0) shroudL = shroud;
        else shroudR = shroud;

        const vent = makeMesh(`receiver_vent_${tag}`, sx > 0 ? ventGeoL : ventGeoR, matFrame);
        vent.position.set(sx * (L.receiverW * 0.5 + 0.016 * S), 0.090 * S, L.barrelLen * 0.48);
        animGroup.add(vent);
    }
    shroudGeo.dispose();
    ventGeoL.dispose();
    ventGeoR.dispose();

    // 4. Sculpted Offhand Foregrip & Under-Barrel Foot Stirrup (strictly below bore corridor)
    const foregripGeo = makeLatheProfile([
        [0, -0.098 * S], [L.rForegrip * 1.12, -0.088 * S], [L.rForegrip * 0.92, -0.048 * S],
        [L.rForegrip * 1.06, -0.012 * S], [L.rForegrip * 1.24, 0.012 * S], [0, 0.018 * S]
    ], 12);
    const foregripMesh = markNamedPart(makeMesh('offhand_foregrip', foregripGeo, matGrip));
    foregripMesh.position.set(0, L.receiverBotY + 0.004 * S, L.foregripZ);
    foregripMesh.rotation.x = -0.14;
    animGroup.add(foregripMesh);
    foregripGeo.dispose();

    const foreCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.068 * S, 0.008 * S, 2, 2.4), 0.12);
    const foreCap = makeMesh('foregrip_collar', foreCapGeo, matTrim);
    foreCap.position.set(0, L.receiverBotY + 0.004 * S, L.foregripZ);
    animGroup.add(foreCap);
    foreCapGeo.dispose();

    const stirrupGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [-0.036 * S, L.receiverBotY + 0.016 * S, L.yokeZ - 0.012 * S],
        [-0.072 * S, L.receiverBotY - 0.052 * S, L.muzzleZ - 0.022 * S],
        [0, L.receiverBotY - 0.078 * S, L.muzzleZ - 0.010 * S],
        [0.072 * S, L.receiverBotY - 0.052 * S, L.muzzleZ - 0.022 * S],
        [0.036 * S, L.receiverBotY + 0.016 * S, L.yokeZ - 0.012 * S]
    ], 0.011 * S, 20, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), 0.12);
    animGroup.add(markNamedPart(makeMesh('front_foot_stirrup', stirrupGeo, matFrame)));
    stirrupGeo.dispose();

    // 5. Front Prod Yoke, Swept Crystal Recurve Limbs & Faceted Crystal Fins
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.receiverW * 1.85, 0.092 * S, 0.098 * S, 0.016 * S, 2, 2.45
    ), 0.14);
    const yokeMesh = markNamedPart(makeMesh('prod_yoke_riser', yokeGeo, matTrim));
    yokeMesh.position.set(0, L.receiverBotY + 0.044 * S, L.yokeZ);
    animGroup.add(yokeMesh);
    yokeGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const camGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S], [0.026 * S, -0.020 * S], [0.032 * S, 0.0],
        [0.026 * S, 0.020 * S], [0, 0.024 * S]
    ], 12), 0.14);
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)), 0.18);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';

        // Heavy metallic prod root collar
        const rootSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.062 * S, 0.012 * S, 2, 2.4), 0.12);
        const rootSocket = makeMesh(`prod_socket_${tag}`, rootSocketGeo, matFrame);
        rootSocket.position.set(sx * (L.receiverW * 0.85), L.boreY - 0.036 * S, L.yokeZ);
        rootSocket.rotation.y = -sx * 0.24;
        animGroup.add(rootSocket);
        rootSocketGeo.dispose();

        // Twin split recurve crystal limbs (upper & lower)
        for (const [tier, yOff] of [['upper', 0.016 * S], ['lower', -0.024 * S]]) {
            const limbPts = [
                [sx * 0.052 * S, L.boreY - 0.018 * S + yOff, L.yokeZ + 0.006 * S],
                [sx * (L.halfSpan * 0.36), L.boreY - 0.008 * S + yOff * 0.9, L.yokeZ + 0.024 * S],
                [sx * (L.halfSpan * 0.72), L.boreY - 0.002 * S + yOff * 0.65, L.yokeZ - 0.048 * S],
                [sx * L.halfSpan, L.boreY + yOff * 0.35, L.tipZ]
            ];
            const limbGeo = bakeConvexEdgeHighlight(makeTaperedTube(
                limbPts, [0.022 * S, 0.024 * S, 0.018 * S, 0.013 * S], 18, 8,
                { profile: 'blade_lock', aspect: 0.65, normalHint: [0, 1, 0] }
            ), 0.16);
            animGroup.add(markNamedPart(makeMesh(`crystal_limb_${tier}_${tag}`, limbGeo, matCrystal)));
            limbGeo.dispose();
        }

        // Outer swept metallic reinforcement spine along prod mid-span
        const spinePts = [
            [sx * 0.062 * S, L.boreY - 0.022 * S, L.yokeZ + 0.012 * S],
            [sx * (L.halfSpan * 0.40), L.boreY - 0.012 * S, L.yokeZ + 0.032 * S],
            [sx * (L.halfSpan * 0.68), L.boreY - 0.006 * S, L.yokeZ - 0.028 * S]
        ];
        const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            spinePts, [0.014 * S, 0.012 * S, 0.009 * S], 12, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }
        ), 0.12);
        animGroup.add(makeMesh(`prod_spine_${tag}`, spineGeo, matTrim));
        spineGeo.dispose();

        // Faceted hero crystal shards projecting from limb elbows
        const shard1 = makeMesh(`prod_crystal_fin_${tag}_a`, shardGeo, matCrystal);
        shard1.position.set(sx * (L.halfSpan * 0.44), L.boreY - 0.006 * S, L.yokeZ + 0.036 * S);
        shard1.scale.set(1.55, 0.62, 0.85);
        shard1.rotation.set(0.18, -sx * 0.52, sx * 0.24);
        animGroup.add(shard1);

        const shard2 = makeMesh(`prod_crystal_fin_${tag}_b`, shardGeo, matCore, false);
        shard2.position.set(sx * (L.halfSpan * 0.72), L.boreY, L.yokeZ - 0.036 * S);
        shard2.scale.set(1.10, 0.48, 0.62);
        shard2.rotation.set(-0.14, -sx * 0.78, sx * 0.18);
        animGroup.add(shard2);

        // Limb tip cam pulley / nock cap
        const cam = markNamedPart(makeMesh(`prod_tip_cam_${tag}`, camGeo, matTrim));
        cam.position.set(sx * L.halfSpan, L.boreY, L.tipZ);
        animGroup.add(cam);

        // Chunky rivets on yoke
        for (const rz of [-0.026 * S, 0.026 * S]) {
            const riv = makeMesh(`yoke_rivet_${tag}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matFrame);
            riv.position.set(sx * (L.receiverW * 0.68), L.receiverBotY + 0.088 * S, L.yokeZ + rz);
            animGroup.add(riv);
        }
    }
    camGeo.dispose();
    shardGeo.dispose();
    rivetGeo.dispose();

    // 6. Prismatic Draw Carriage (recoil_slide_pivot -> slides backward -Z) & Loaded Crystal Bolt
    const slidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.boreY, L.carriageRestZ], {
        role: 'recoil_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.drawStroke, 0] },
        defaultOpenRatio: 0
    }));

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.028 * S, 0.044 * S, 0.008 * S, 2, 2.4), 0.14);
    const latchMesh = makeMesh('draw_latch_carriage', latchGeo, matTrim);
    latchMesh.position.set(0, -0.004 * S, 0);
    slidePivot.add(latchMesh);
    latchGeo.dispose();

    // Loaded Crystal Bolt (stops strictly behind muzzleZ to keep +Z bore corridor unobstructed)
    const boltShaftLen = Math.max(0.18 * S, (L.muzzleZ - L.carriageRestZ) - 0.068 * S);
    const boltShaftGeo = makeTaperedTube(
        [[0, 0, 0.006 * S], [0, 0, boltShaftLen]],
        [L.rBolt, L.rBolt * 0.85], 8, 8, { profile: 'round' }
    );
    slidePivot.add(makeMesh('crystal_bolt_shaft', boltShaftGeo, matFrame));
    boltShaftGeo.dispose();

    const headGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.18);
    const boltHead = makeMesh('crystal_bolt_head', headGeo, matCore, false);
    boltHead.scale.set(0.85, 0.55, 2.35);
    boltHead.position.set(0, 0, boltShaftLen + 0.024 * S);
    slidePivot.add(boltHead);
    headGeo.dispose();

    const vaneGeo = makeBeveledExtrude([
        [0, 0], [0.052 * S, 0], [0.042 * S, 0.020 * S], [0.008 * S, 0.016 * S]
    ], 0.004 * S, 0.0015 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 });
    for (const ang of [-Math.PI * 0.38, Math.PI * 0.38]) {
        const vane = makeMesh(`bolt_vane_${ang > 0 ? 'l' : 'r'}`, vaneGeo, matCrystal, false);
        vane.position.set(0, 0, 0.016 * S);
        vane.rotation.z = ang;
        slidePivot.add(vane);
    }
    vaneGeo.dispose();

    // Taut Glowing Arcane Energy Bowstring (left & right segments from limb cams to latch)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const stringGeo = makeTaperedTube([
            [sx * L.halfSpan, L.boreY, L.tipZ],
            [sx * (L.halfSpan * 0.48), L.boreY, (L.tipZ + L.carriageRestZ) * 0.5],
            [sx * 0.022 * S, L.boreY, L.carriageRestZ]
        ], 0.0045 * S, 10, 6, { profile: 'round' });
        animGroup.add(makeMesh(`arcane_bowstring_${tag}`, stringGeo, matCore, false));
        stringGeo.dispose();
    }

    // 7. Arcane Energy Core Chamber (core_pivot, role: 'energy_core')
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), 0.18);
    const coreGem = makeMesh('arcane_core_crystal', coreGemGeo, matCore, false);
    coreGem.scale.set(0.95, 1.18, 0.95);
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const coreHaloGeo = new THREE.TorusGeometry(0.044 * S, 0.0045 * S, 6, 16);
    const coreHalo = makeMesh('arcane_core_ring', coreHaloGeo, matTrim, false);
    coreHalo.rotation.x = Math.PI * 0.5;
    coreHalo.userData.allowFloat = true;
    corePivot.add(coreHalo);
    coreHaloGeo.dispose();

    // Containment ribs cradling the crystal core from the receiver sides
    for (const sx of [-1, 1]) {
        const ribGeo = makeTaperedTube([
            [sx * (L.receiverW * 0.52), L.receiverBotY + 0.042 * S, L.coreZ - 0.036 * S],
            [sx * (L.receiverW * 0.68), L.coreY + 0.018 * S, L.coreZ],
            [sx * (L.receiverW * 0.52), L.receiverBotY + 0.042 * S, L.coreZ + 0.036 * S]
        ], 0.008 * S, 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`core_cage_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matTrim));
        ribGeo.dispose();
    }

    // 8. Optional Structure Knob: Arcane Crystal Prism Scope (elevated cleanly over bolt channel)
    if (hasCrystalScope) {
        const scopeGroup = markNamedPart(makeGroup('crystal_prism_scope'));
        const scopeY = L.railTopY + 0.072 * S;
        const scopeZ = 0.085 * S;

        // Twin arched bridge risers spanning over the flight groove
        for (const rz of [-0.042 * S, 0.042 * S]) {
            for (const sx of [-1, 1]) {
                const strutGeo = makeRoundedBox(0.014 * S, 0.068 * S, 0.022 * S, 0.004 * S, 2, 2.3);
                const strut = makeMesh(`scope_riser_${rz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, strutGeo, matFrame);
                strut.position.set(sx * 0.034 * S, L.railTopY + 0.034 * S, scopeZ + rz);
                strut.rotation.z = sx * 0.24;
                scopeGroup.add(strut);
                strutGeo.dispose();
            }
        }

        const tubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.095 * S], [0.024 * S, -0.092 * S], [0.028 * S, -0.068 * S],
            [0.021 * S, -0.045 * S], [0.021 * S, 0.045 * S],
            [0.030 * S, 0.072 * S], [0.028 * S, 0.098 * S], [0, 0.098 * S]
        ], 14), 0.14);
        const tubeMesh = makeMesh('scope_body_tube', tubeGeo, matFrame);
        tubeMesh.position.set(0, scopeY, scopeZ);
        tubeMesh.rotation.x = Math.PI * 0.5;
        scopeGroup.add(tubeMesh);
        tubeGeo.dispose();

        // Scope collar rings
        for (const rz of [-0.042 * S, 0.042 * S]) {
            const collarGeo = makeRoundedBox(0.056 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.4);
            const collar = makeMesh(`scope_mount_ring_${rz > 0 ? 'f' : 'b'}`, collarGeo, matTrim);
            collar.position.set(0, scopeY, scopeZ + rz);
            scopeGroup.add(collar);
            collarGeo.dispose();
        }

        // Front & rear crystal lenses
        const lensGeo = new THREE.SphereGeometry(L.rLens, 12, 8);
        for (const [lTag, lz] of [['front', 0.094 * S], ['rear', -0.090 * S]]) {
            const lens = makeMesh(`scope_lens_${lTag}`, lensGeo, matGlass, false);
            lens.scale.set(1.0, 1.0, 0.28);
            lens.position.set(0, scopeY, scopeZ + lz);
            scopeGroup.add(lens);
        }
        lensGeo.dispose();

        // Faceted top crystal prism crest + asymmetric +X arcane charge cell
        const prismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)), 0.18);
        const prism = makeMesh('scope_prism_crest', prismGeo, matCrystal, false);
        prism.scale.set(0.75, 0.95, 1.65);
        prism.position.set(0, scopeY + 0.030 * S, scopeZ + 0.010 * S);
        scopeGroup.add(prism);
        prismGeo.dispose();

        const sideCellGeo = makeLatheProfile([
            [0, -0.032 * S], [0.011 * S, -0.028 * S], [0.011 * S, 0.028 * S], [0, 0.032 * S]
        ], 10);
        const sideCell = makeMesh('scope_charge_cell', sideCellGeo, matCore, false);
        sideCell.position.set(0.030 * S, scopeY + 0.004 * S, scopeZ);
        sideCell.rotation.x = Math.PI * 0.5;
        scopeGroup.add(sideCell);
        sideCellGeo.dispose();

        animGroup.add(scopeGroup);
    }

    // 9. Arcane Guild Emblem & Charge Rune Decal on Receiver Side Shrouds
    const emblemMat = makeCanvasDecal('mat_xbow_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.50);
        ctx2d.lineTo(w * 0.50, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.16, h * 0.50);
        ctx2d.lineTo(w * 0.84, h * 0.50);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, roughness: 0.28, metalness: 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    if (shroudL) {
        mountSurfaceDecal('xbow_emblem_l', shroudL, emblemMat, [0.056 * S, 0.056 * S], {
            face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [-0.045 * S, 0], parent: animGroup
        });
    }
    if (shroudR) {
        mountSurfaceDecal('xbow_emblem_r', shroudR, emblemMat, [0.056 * S, 0.056 * S], {
            face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0.045 * S, 0], parent: animGroup
        });
    }

    // 10. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.receiverBotY - 0.045 * S, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.boreY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'projectile'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.018 * S, 0.085 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_xbow_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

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