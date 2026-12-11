// Asset: steel_crossbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi heavy steel crossbow with recurve laminated prod, sliding nut carriage, and modular sights.
// Grip-center locked at [0,0,0], muzzle +Z unobstructed, two-handed offhand grip + optic rail sockets.

export const meta = {
    id: 'steel_crossbow',
    name: 'Steel Crossbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'crossbow', 'ranged', 'steel', 'medieval', 'ranger', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.70, step: 0.06 },
        prodSpan: { type: 'number', group: 'proportion', default: 0.72, min: 0.56, max: 0.88, step: 0.08 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'iron_sight', options: ['iron_sight', 'ranger_scope', 'heavy_guard'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Garrison Steel Arbalest', values: { rarity: 'rare', accentColor: '', barrelLength: 0.56, prodSpan: 0.72, attachmentStyle: 'iron_sight', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Pistol Arbalest', values: { rarity: 'rare', accentColor: '', barrelLength: 0.44, prodSpan: 0.56, attachmentStyle: 'iron_sight', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Pavise Crossbow', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.70, prodSpan: 0.88, attachmentStyle: 'heavy_guard', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nightstalker Scoped', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.60, prodSpan: 0.74, attachmentStyle: 'ranger_scope', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Marksman Recurve', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.50, prodSpan: 0.80, attachmentStyle: 'ranger_scope', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['steel_crossbow_bolt', 'leather_bolt_quiver', 'ranger_cloak_hood', 'medieval_target_dummy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeDiamondBlade, makeFaceted, bakeConvexEdgeHighlight,
        wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.44, 0.70, 0.56);
    const prodSpan = clamp(options.prodSpan, 0.56, 0.88, 0.72);
    const attachmentStyle = pick(options.attachmentStyle, ['iron_sight', 'ranger_scope', 'heavy_guard'], 'iron_sight');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, prodSpan, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { steel: '#B8C4D0', brass: '#D4A24C', core: '#3A414A', wood: '#8B5A32', grip: '#4E3220', string: '#D8CDB8', glow: '#2F81F7' },
        epic: { steel: '#9AA8BC', brass: '#9E82C4', core: '#2A2F3A', wood: '#5A4338', grip: '#362432', string: '#C6CED8', glow: '#A371F7' },
        legendary: { steel: '#D2DCE6', brass: '#E0AE4E', core: '#2E343E', wood: '#724424', grip: '#5A3A22', string: '#EDE2C8', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        railLen: barrelLength * S,
        prodHalfSpan: prodSpan * 0.5 * S,
        rGrip: 0.023 * S,
        gripLen: 0.145 * S,
        receiverY: 0.072 * S,
        receiverW: 0.068 * S,
        receiverH: 0.066 * S,
        receiverTopY: 0.105 * S,
        flightLineY: 0.114 * S,
        railW: 0.056 * S,
        railH: 0.036 * S,
        stockRearZ: -0.30 * S,
        riserZ: (barrelLength - 0.045) * S,
        muzzleZ: (barrelLength + 0.042) * S,
        drawStroke: Math.min(0.18, barrelLength * 0.30) * S,
        nutRestZ: 0.135 * S,
        forendGripZ: Math.min(barrelLength * 0.48, 0.27) * S,
        forendGripY: 0.032 * S,
        rBolt: 0.0085 * S,
        rNock: 0.017 * S,
        rScope: 0.024 * S
    });

    const matSteel = makeMat('mat_xbow_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_xbow_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_xbow_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matWood = makeMat('mat_xbow_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood' });
    const matGrip = makeMat('mat_xbow_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matString = makeMat('mat_xbow_string', 'cloth_accent', { color: pal.string, roughness: 0.86, metalness: 0.02, microKind: 'cloth' });
    const matGlass = makeMat('mat_xbow_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52, depthWrite: false });
    const matGem = makeMat('mat_xbow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_xbow_steel) matByName.mat_xbow_steel.color.set(p.steel);
        if (matByName.mat_xbow_brass) matByName.mat_xbow_brass.color.set(p.brass);
        if (matByName.mat_xbow_core) matByName.mat_xbow_core.color.set(p.core);
        if (matByName.mat_xbow_wood) matByName.mat_xbow_wood.color.set(p.wood);
        if (matByName.mat_xbow_grip) matByName.mat_xbow_grip.color.set(p.grip);
        if (matByName.mat_xbow_string) matByName.mat_xbow_string.color.set(p.string);
        if (matByName.mat_xbow_gem) {
            matByName.mat_xbow_gem.color.set(g);
            setDayEmissive(matByName.mat_xbow_gem, g, 0.35);
            setNightEmissive(matByName.mat_xbow_gem, g, 1.50);
        }
    });

    const bodyColNodes = [];
    const prodColNodes = [];

    // ---- 1. Ergonomic Pistol Grip (Locked at [0,0,0]) & Sculpted Walnut Buttstock ----
    const gripGroup = markNamedPart(new THREE.Group());
    gripGroup.name = 'xbow_pistol_grip_group';
    const gripProfile = [
        [0, -0.078 * S],
        [L.rGrip * 1.18, -0.072 * S],
        [L.rGrip * 1.02, -0.048 * S],
        [L.rGrip * 0.94, -0.012 * S],
        [L.rGrip * 1.06, 0.024 * S],
        [L.rGrip * 1.15, 0.068 * S],
        [0, 0.076 * S]
    ];
    const gripGeo = makeLatheProfile(gripProfile, 14, [0.92, 1.0, 1.16]);
    const gripMesh = makeMesh('xbow_grip_core', gripGeo, matWood);
    gripMesh.rotation.x = -0.24;
    gripMesh.position.set(0, 0.004 * S, -0.004 * S);
    gripGroup.add(gripMesh);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.04, -0.052 * S, 0.044 * S, {
        turns: 4.5, samples: 48, thickness: 0.0045 * S, width: 0.015 * S, embed: 0.001 * S, profile: 'strap'
    });
    const wrapMesh = makeMesh('xbow_grip_leather_wrap', wrapGeo, matGrip);
    wrapMesh.rotation.x = -0.24;
    wrapMesh.position.set(0, 0.004 * S, -0.004 * S);
    gripGroup.add(wrapMesh);
    wrapGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 2.4, 0.022 * S, L.rGrip * 2.8, 0.007 * S, 2, 2.4));
    const pommelMesh = makeMesh('xbow_grip_pommel_cap', pommelGeo, matBrass);
    pommelMesh.rotation.x = -0.24;
    pommelMesh.position.set(0, -0.068 * S, -0.022 * S);
    gripGroup.add(pommelMesh);
    pommelGeo.dispose();
    animGroup.add(gripGroup);
    bodyColNodes.push(gripGroup);

    const stockPts = [
        [0.02 * S, 0.046 * S],
        [-0.045 * S, 0.034 * S],
        [-0.14 * S, 0.012 * S],
        [L.stockRearZ + 0.022 * S, -0.032 * S],
        [L.stockRearZ + 0.012 * S, 0.072 * S],
        [-0.12 * S, 0.094 * S],
        [-0.03 * S, 0.098 * S],
        [0.03 * S, 0.096 * S]
    ];
    const stockGeo = makeBeveledExtrude(stockPts, 0.050 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 });
    const stockMesh = markNamedPart(makeMesh('xbow_wooden_stock', stockGeo, matWood));
    animGroup.add(stockMesh);
    bodyColNodes.push(stockMesh);
    stockGeo.dispose();

    const buttPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.114 * S, 0.024 * S, 0.008 * S, 2, 2.4));
    const buttPlate = markNamedPart(makeMesh('xbow_brass_buttplate', buttPlateGeo, matBrass));
    buttPlate.position.set(0, 0.020 * S, L.stockRearZ + 0.008 * S);
    animGroup.add(buttPlate);
    bodyColNodes.push(buttPlate);
    buttPlateGeo.dispose();

    // Asymmetric side windlass crank handle on -X rear stock for rich back_34 silhouette
    const crankHubGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.018 * S], [0, 0.020 * S]], 10);
    const crankHub = makeMesh('xbow_windlass_hub', crankHubGeo, matCore);
    crankHub.rotation.z = Math.PI * 0.5;
    crankHub.position.set(-0.022 * S, 0.052 * S, -0.175 * S);
    animGroup.add(crankHub);
    crankHubGeo.dispose();

    const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.058 * S, 0.016 * S, 0.004 * S, 2, 2.3));
    const crankArm = makeMesh('xbow_windlass_arm', crankArmGeo, matSteel);
    crankArm.rotation.x = 0.42;
    crankArm.position.set(-0.042 * S, 0.032 * S, -0.188 * S);
    animGroup.add(crankArm);
    crankArmGeo.dispose();

    const crankKnobGeo = makeLatheProfile([[0, 0], [0.009 * S, 0.002 * S], [0.011 * S, 0.024 * S], [0.008 * S, 0.034 * S], [0, 0.036 * S]], 10);
    const crankKnob = makeMesh('xbow_windlass_knob', crankKnobGeo, matBrass);
    crankKnob.rotation.z = Math.PI * 0.5;
    crankKnob.position.set(-0.046 * S, 0.012 * S, -0.200 * S);
    animGroup.add(crankKnob);
    crankKnobGeo.dispose();

    // ---- 2. Heavy Steel Receiver, Trigger Guard & Recessed Side Plates ----
    const recLen = 0.24 * S;
    const recCenterZ = 0.085 * S;
    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, recLen, 0.012 * S, 2, 2.5));
    const recMesh = markNamedPart(makeMesh('xbow_steel_receiver', recGeo, matCore));
    recMesh.position.set(0, L.receiverY, recCenterZ);
    animGroup.add(recMesh);
    bodyColNodes.push(recMesh);
    recGeo.dispose();

    for (const sx of [-1, 1]) {
        const sidePanelGeo = makeRecessedPanel(0.014 * S, 0.040 * S, 0.165 * S, 0.008 * S, 0.006 * S, 0.003 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const sidePanel = makeMesh(`xbow_receiver_plate_${sx > 0 ? 'l' : 'r'}`, sidePanelGeo, matSteel);
        sidePanel.position.set(sx * (L.receiverW * 0.5 + 0.002 * S), L.receiverY, recCenterZ);
        animGroup.add(sidePanel);
        sidePanelGeo.dispose();
    }

    // Heraldic Steelmaker Decal on unobstructed +X stock flank
    const crestMat = makeCanvasDecal('mat_xbow_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = pal.steel;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.72);
        ctx2d.lineTo(w * 0.76, h * 0.28);
        ctx2d.moveTo(w * 0.24, h * 0.28);
        ctx2d.lineTo(w * 0.76, h * 0.72);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.28 });
    mountSurfaceDecal('xbow_stock_crest_decal', stockMesh, crestMat, [0.048 * S, 0.048 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [-0.04 * S, 0.008 * S], parent: animGroup
    });

    // Trigger Guard & Articulated Trigger Pivot
    const tgPts = [
        [0.015 * S, 0.042 * S],
        [0.018 * S, 0.002 * S],
        [0.045 * S, -0.012 * S],
        [0.098 * S, -0.006 * S],
        [0.116 * S, 0.042 * S],
        [0.102 * S, 0.042 * S],
        [0.088 * S, 0.008 * S],
        [0.048 * S, 0.004 * S],
        [0.032 * S, 0.014 * S],
        [0.030 * S, 0.042 * S]
    ];
    const tgGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tgPts, 0.020 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }));
    const tgMesh = markNamedPart(makeMesh('xbow_trigger_guard', tgGeo, matBrass));
    animGroup.add(tgMesh);
    tgGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.042 * S, 0.068 * S], {
        role: 'trigger', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    }));
    const trigGeo = makeBeveledExtrude([
        [-0.006 * S, 0.004 * S], [0.008 * S, 0.004 * S], [0.004 * S, -0.016 * S],
        [-0.008 * S, -0.034 * S], [-0.014 * S, -0.030 * S], [-0.004 * S, -0.014 * S]
    ], 0.008 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 });
    triggerPivot.add(makeMesh('xbow_trigger_blade', trigGeo, matSteel));
    trigGeo.dispose();

    // ---- 3. Tiller Flight Rail, Wooden Forend & Offhand Leather Grip ----
    const railStartZ = 0.02 * S;
    const railSpanZ = L.railLen - railStartZ;
    const railCenterZ = railStartZ + railSpanZ * 0.5;

    const railBedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, railSpanZ, 0.008 * S, 2, 2.4));
    const railBed = markNamedPart(makeMesh('xbow_tiller_rail_bed', railBedGeo, matCore));
    railBed.position.set(0, 0.088 * S, railCenterZ);
    animGroup.add(railBed);
    bodyColNodes.push(railBed);
    railBedGeo.dispose();

    for (const sx of [-1, 1]) {
        const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.020 * S, railSpanZ + 0.012 * S, 0.004 * S, 2, 2.4));
        const cheek = makeMesh(`xbow_flight_rail_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matSteel);
        cheek.position.set(sx * 0.020 * S, 0.110 * S, railCenterZ);
        animGroup.add(cheek);
        cheekGeo.dispose();
    }

    const forendLen = Math.max(0.16 * S, L.railLen * 0.44);
    const forendGeo = makeRoundedBox(0.056 * S, 0.044 * S, forendLen, 0.012 * S, 2, 2.45);
    const forendMesh = markNamedPart(makeMesh('xbow_wooden_forend', forendGeo, matWood));
    forendMesh.position.set(0, 0.054 * S, L.forendGripZ);
    animGroup.add(forendMesh);
    bodyColNodes.push(forendMesh);
    forendGeo.dispose();

    const forendGripGeo = makeRoundedBox(0.062 * S, 0.036 * S, forendLen * 0.62, 0.010 * S, 2, 2.35);
    const forendGrip = makeMesh('xbow_forend_leather_pad', forendGripGeo, matGrip);
    forendGrip.position.set(0, 0.046 * S, L.forendGripZ);
    animGroup.add(forendGrip);
    forendGripGeo.dispose();

    // ---- 4. Sliding Nut Carriage (Prismatic -Z Recoil Slide) ----
    const slidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.flightLineY, L.nutRestZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.drawStroke, 0] }, defaultOpenRatio: 0
    }));
    const nutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [0.018 * S, -0.022 * S], [0.020 * S, -0.014 * S],
        [0.015 * S, 0], [0.020 * S, 0.014 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]
    ], 12));
    const nutMesh = makeMesh('xbow_rolling_nut', nutGeo, matBrass);
    nutMesh.rotation.z = Math.PI * 0.5;
    slidePivot.add(nutMesh);
    nutGeo.dispose();

    const sledGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.024 * S, 0.048 * S, 0.006 * S, 2, 2.4));
    const sledMesh = makeMesh('xbow_string_catch_sled', sledGeo, matSteel);
    sledMesh.position.set(0, -0.004 * S, -0.006 * S);
    slidePivot.add(sledMesh);
    sledGeo.dispose();

    for (const sx of [-1, 1]) {
        const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.014 * S, 0.020 * S, 0.005 * S, 2, 2.4));
        const ear = makeMesh(`xbow_cocking_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matBrass);
        ear.position.set(sx * 0.040 * S, -0.004 * S, -0.006 * S);
        slidePivot.add(ear);
        earGeo.dispose();
    }

    // ---- 5. Chunky Steel Nose Riser, Recurve Bow Limbs (Prod), Nocks & Foot Stirrup ----
    const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.088 * S, 0.095 * S, 0.016 * S, 2, 2.5));
    const riserMesh = markNamedPart(makeMesh('xbow_steel_riser_block', riserGeo, matCore));
    riserMesh.position.set(0, 0.082 * S, L.riserZ);
    animGroup.add(riserMesh);
    prodColNodes.push(riserMesh);
    riserGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.128 * S, 0.056 * S, 0.052 * S, 0.010 * S, 2, 2.4));
    const clampMesh = makeMesh('xbow_prod_clamp_strap', clampGeo, matBrass);
    clampMesh.position.set(0, 0.086 * S, L.riserZ + 0.008 * S);
    animGroup.add(clampMesh);
    clampGeo.dispose();

    const limbSweepZ = Math.max(0.14 * S, L.prodHalfSpan * 0.48);
    const nockPositions = [];
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const limbPts = [
            [sx * 0.032 * S, 0.092 * S, L.riserZ + 0.006 * S],
            [sx * (L.prodHalfSpan * 0.34), 0.094 * S, L.riserZ - limbSweepZ * 0.16],
            [sx * (L.prodHalfSpan * 0.68), 0.098 * S, L.riserZ - limbSweepZ * 0.56],
            [sx * (L.prodHalfSpan * 0.92), 0.104 * S, L.riserZ - limbSweepZ * 0.88],
            [sx * L.prodHalfSpan, 0.108 * S, L.riserZ - limbSweepZ]
        ];
        const limbRadii = [0.024 * S, 0.021 * S, 0.017 * S, 0.014 * S, 0.011 * S];
        const limbGeo = bakeConvexEdgeHighlight(makeTaperedTube(limbPts, limbRadii, 16, 8, {
            profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true
        }), 0.15);
        const limbMesh = markNamedPart(makeMesh(`xbow_steel_prod_${tag}`, limbGeo, matSteel));
        animGroup.add(limbMesh);
        prodColNodes.push(limbMesh);
        limbGeo.dispose();

        // Secondary leaf-spring lamination on front of prod
        const leafPts = [
            [sx * 0.036 * S, 0.092 * S, L.riserZ + 0.024 * S],
            [sx * (L.prodHalfSpan * 0.28), 0.093 * S, L.riserZ + 0.004 * S],
            [sx * (L.prodHalfSpan * 0.56), 0.096 * S, L.riserZ - limbSweepZ * 0.34]
        ];
        const leafGeo = bakeConvexEdgeHighlight(makeTaperedTube(leafPts, [0.015 * S, 0.013 * S, 0.008 * S], 10, 6, {
            profile: 'rect', aspect: 0.65, normalHint: [0, 1, 0], capEnds: true
        }), 0.12);
        animGroup.add(makeMesh(`xbow_prod_leaf_${tag}`, leafGeo, matCore));
        leafGeo.dispose();

        // Brass prod tip nock cap
        const nockPos = [sx * L.prodHalfSpan, 0.108 * S, L.riserZ - limbSweepZ];
        nockPositions.push(nockPos);
        const nockGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.020 * S], [L.rNock * 0.85, -0.020 * S], [L.rNock * 1.10, -0.008 * S],
            [L.rNock * 0.72, 0], [L.rNock * 1.10, 0.008 * S], [L.rNock * 0.85, 0.020 * S], [0, 0.020 * S]
        ], 12));
        const nockMesh = makeMesh(`xbow_prod_nock_${tag}`, nockGeo, matBrass);
        nockMesh.position.set(nockPos[0], nockPos[1], nockPos[2]);
        animGroup.add(nockMesh);
        prodColNodes.push(nockMesh);
        nockGeo.dispose();
    }

    // Drawn Braided Bowstring (Left Nock -> Sliding Nut -> Right Nock)
    const strPts = [
        [nockPositions[0][0], nockPositions[0][1], nockPositions[0][2]],
        [nockPositions[0][0] * 0.5, L.flightLineY, (nockPositions[0][2] + L.nutRestZ) * 0.5],
        [0, L.flightLineY, L.nutRestZ - 0.006 * S],
        [nockPositions[1][0] * 0.5, L.flightLineY, (nockPositions[1][2] + L.nutRestZ) * 0.5],
        [nockPositions[1][0], nockPositions[1][1], nockPositions[1][2]]
    ];
    const stringGeo = makeTaperedTube(strPts, 0.0042 * S, 16, 6, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('xbow_bowstring', stringGeo, matString)));
    stringGeo.dispose();

    // Steel Foot Stirrup (Mounted strictly below flightLineY and terminating before muzzleZ for zero bore obstruction)
    const stirrupZ = L.riserZ + 0.036 * S;
    const stirrupPts = [
        [-0.038 * S, 0.056 * S, L.riserZ + 0.012 * S],
        [-0.068 * S, 0.024 * S, stirrupZ + 0.022 * S],
        [-0.048 * S, -0.022 * S, stirrupZ + 0.036 * S],
        [0, -0.032 * S, stirrupZ + 0.040 * S],
        [0.048 * S, -0.022 * S, stirrupZ + 0.036 * S],
        [0.068 * S, 0.024 * S, stirrupZ + 0.022 * S],
        [0.038 * S, 0.056 * S, L.riserZ + 0.012 * S]
    ];
    const stirrupGeo = bakeConvexEdgeHighlight(makeTaperedTube(stirrupPts, 0.0095 * S, 18, 8, { capEnds: true }), 0.12);
    const stirrupMesh = markNamedPart(makeMesh('xbow_foot_stirrup', stirrupGeo, matSteel));
    animGroup.add(stirrupMesh);
    stirrupGeo.dispose();

    // ---- 6. Loaded Steel Quarrel Bolt (Seated inside flight groove, tip strictly <= muzzleZ) ----
    const boltTailZ = L.nutRestZ + 0.014 * S;
    const boltHeadBaseZ = L.muzzleZ - 0.072 * S;
    const boltShaftLen = Math.max(0.18 * S, boltHeadBaseZ - boltTailZ);
    const boltShaftGeo = makeLatheProfile([
        [0, 0], [L.rBolt * 1.1, 0.006 * S], [L.rBolt * 0.92, boltShaftLen * 0.5],
        [L.rBolt * 1.15, boltShaftLen], [0, boltShaftLen + 0.004 * S]
    ], 10);
    const boltShaft = markNamedPart(makeMesh('xbow_bolt_shaft', boltShaftGeo, matWood));
    boltShaft.rotation.x = Math.PI * 0.5;
    boltShaft.position.set(0, L.flightLineY, boltTailZ);
    animGroup.add(boltShaft);
    boltShaftGeo.dispose();

    const broadheadGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.062 * S, 0.024 * S, 0.034 * S, 0.012 * S, 0.28), 0.16);
    const broadhead = makeMesh('xbow_bolt_broadhead', broadheadGeo, matSteel);
    broadhead.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.5);
    broadhead.position.set(0, L.flightLineY, boltHeadBaseZ);
    animGroup.add(broadhead);
    broadheadGeo.dispose();

    const fletchGeo = makeBeveledExtrude([
        [0, 0], [0.056 * S, 0], [0.044 * S, 0.018 * S], [0.006 * S, 0.015 * S]
    ], 0.003 * S, 0.001 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 });
    for (const [idx, ang] of [Math.PI * 0.25, -Math.PI * 0.25].entries()) {
        const vane = makeMesh(`xbow_bolt_fletch_${idx}`, fletchGeo, matBrass);
        vane.position.set(0, L.flightLineY, boltTailZ + 0.012 * S);
        vane.rotation.z = ang;
        animGroup.add(vane);
    }
    fletchGeo.dispose();

    // ---- 7. Focal Energy Core Pivot (Localized <= 10% Emissive Accent) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.receiverTopY + 0.008 * S, -0.008 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [0.022 * S, -0.008 * S], [0.024 * S, 0.004 * S], [0.018 * S, 0.008 * S], [0, 0.008 * S]
    ], 12));
    const bezelMesh = makeMesh('xbow_core_bezel', bezelGeo, matBrass);
    bezelMesh.position.set(0, L.receiverTopY + 0.004 * S, -0.008 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), 0.14);
    corePivot.add(makeMesh('xbow_rune_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // ---- 8. Structure Knob: Modular Attachments (iron_sight | ranger_scope | heavy_guard) ----
    if (attachmentStyle === 'iron_sight') {
        const rearBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, 0.032 * S, 0.004 * S, 2, 2.4));
        const rearBridge = markNamedPart(makeMesh('xbow_iron_sight_rear_base', rearBridgeGeo, matCore));
        rearBridge.position.set(0, L.receiverTopY + 0.024 * S, 0.045 * S);
        animGroup.add(rearBridge);
        rearBridgeGeo.dispose();

        for (const sx of [-1, 1]) {
            const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.034 * S, 0.022 * S, 0.003 * S, 2, 2.3));
            const post = makeMesh(`xbow_iron_sight_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matSteel);
            post.position.set(sx * 0.026 * S, L.receiverTopY + 0.014 * S, 0.045 * S);
            animGroup.add(post);
            postGeo.dispose();

            const frontWingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, 0.028 * S, 0.020 * S, 0.003 * S, 2, 2.3));
            const frontWing = makeMesh(`xbow_front_sight_wing_${sx > 0 ? 'l' : 'r'}`, frontWingGeo, matBrass);
            frontWing.position.set(sx * 0.024 * S, 0.128 * S, L.riserZ);
            animGroup.add(frontWing);
            frontWingGeo.dispose();
        }
    } else if (attachmentStyle === 'ranger_scope') {
        const scopeY = L.receiverTopY + 0.056 * S;
        const scopeCenterZ = 0.088 * S;
        for (const [idx, rz] of [0.038 * S, 0.138 * S].entries()) {
            const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.042 * S, 0.020 * S, 0.005 * S, 2, 2.4));
            const mount = makeMesh(`xbow_scope_mount_${idx}`, mountGeo, matCore);
            mount.position.set(0, L.receiverTopY + 0.024 * S, rz);
            animGroup.add(mount);
            mountGeo.dispose();

            const ringGeo = new THREE.TorusGeometry(L.rScope * 0.88, 0.0055 * S, 8, 16);
            const ring = makeMesh(`xbow_scope_ring_${idx}`, ringGeo, matBrass);
            ring.position.set(0, scopeY, rz);
            animGroup.add(ring);
            ringGeo.dispose();
        }

        const scopeTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.095 * S], [L.rScope * 0.92, -0.095 * S], [L.rScope * 0.92, -0.068 * S],
            [L.rScope * 0.68, -0.045 * S], [L.rScope * 0.68, 0.045 * S],
            [L.rScope * 1.15, 0.072 * S], [L.rScope * 1.15, 0.105 * S], [0, 0.105 * S]
        ], 16));
        const scopeTube = markNamedPart(makeMesh('xbow_ranger_scope_tube', scopeTubeGeo, matSteel));
        scopeTube.rotation.x = Math.PI * 0.5;
        scopeTube.position.set(0, scopeY, scopeCenterZ);
        animGroup.add(scopeTube);
        scopeTubeGeo.dispose();

        const frontLensGeo = new THREE.CircleGeometry(L.rScope * 0.96, 16);
        const frontLens = makeMesh('xbow_scope_front_lens', frontLensGeo, matGlass, false);
        frontLens.position.set(0, scopeY, scopeCenterZ + 0.106 * S);
        animGroup.add(frontLens);
        frontLensGeo.dispose();

        const turretGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.014 * S], [0, 0.015 * S]], 10);
        const turret = makeMesh('xbow_scope_turret', turretGeo, matBrass);
        turret.position.set(0, scopeY + L.rScope * 0.64, scopeCenterZ);
        animGroup.add(turret);
        turretGeo.dispose();
    } else if (attachmentStyle === 'heavy_guard') {
        const shieldPts = [
            [-0.012 * S, -0.068 * S], [0.088 * S, -0.056 * S], [0.102 * S, 0.015 * S],
            [0.082 * S, 0.082 * S], [-0.012 * S, 0.092 * S]
        ];
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.016 * S, 0.005 * S, {
            axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.15);
        for (const sx of [-1, 1]) {
            const shield = markNamedPart(makeMesh(`xbow_pavise_guard_${sx > 0 ? 'l' : 'r'}`, shieldGeo, matSteel));
            shield.position.set(sx * 0.044 * S, 0.118 * S, L.riserZ - 0.055 * S);
            shield.rotation.y = sx * -0.28;
            if (sx < 0) shield.rotation.y = 0.28;
            shield.scale.x = sx > 0 ? 1 : -1;
            // Avoid negative scale on hierarchy: mirror via Y rotation instead
            shield.scale.set(1, 1, 1);
            shield.rotation.y = sx > 0 ? -0.28 : Math.PI + 0.28;
            animGroup.add(shield);
        }
        shieldGeo.dispose();

        const guardBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.022 * S, 0.028 * S, 0.006 * S, 2, 2.4));
        const guardBracket = makeMesh('xbow_pavise_bracket', guardBracketGeo, matBrass);
        guardBracket.position.set(0, 0.068 * S, L.riserZ - 0.052 * S);
        animGroup.add(guardBracket);
        guardBracketGeo.dispose();
    }

    // Chunky Hardware Rivets along Receiver & Riser
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [idx, rz] of [0.025 * S, 0.145 * S, L.riserZ].entries()) {
            const riv = makeMesh(`xbow_rivet_${sx > 0 ? 'l' : 'r'}_${idx}`, rivetGeo, matBrass);
            riv.position.set(sx * (idx === 2 ? 0.058 * S : L.receiverW * 0.52), L.receiverY + 0.014 * S, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // ---- 9. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.forendGripY, L.forendGripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.flightLineY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.receiverTopY + 0.012 * S, 0.088 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(bodyColNodes, { name: 'col_crossbow_body', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(prodColNodes, { name: 'col_crossbow_prod', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}