// Asset: lightning_bolt_pickup | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'lightning_bolt_pickup',
    name: 'Lightning Bolt Pickup',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'speed_boost', 'energy_charge'],
    sceneTags: ['lightning', 'bolt', 'powerup', 'pickup', 'electric', 'arcade', 'relic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'overcharged', options: ['standard', 'overcharged', 'mythic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boltHeight: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.56, step: 0.04 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Overcharged Volt', values: { rarity: 'overcharged', accentColor: '', boltHeight: 0.42, hasOrbitRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Spark Cell', values: { rarity: 'standard', accentColor: '', boltHeight: 0.32, hasOrbitRings: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Mythic Storm Surge', values: { rarity: 'mythic', accentColor: '', boltHeight: 0.56, hasOrbitRings: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Neon Arc Night', values: { rarity: 'overcharged', accentColor: '#00E5FF', boltHeight: 0.44, hasOrbitRings: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crimson Plasma Bolt', values: { rarity: 'mythic', accentColor: '#FF3B6B', boltHeight: 0.48, hasOrbitRings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['shield_orb_pickup', 'heart_crystal_pickup', 'star_coin_pickup', 'plasma_battery_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
        makeTaperedTube, makeLightningBoltGeo, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['standard', 'overcharged', 'mythic'], 'overcharged');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boltHeight = clamp(options.boltHeight, 0.32, 0.56, 0.42);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, boltHeight, hasOrbitRings, nightMode, scale: S });

    const rarityMap = { standard: 'rare', overcharged: 'epic', mythic: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: rarityMap[rarity]
    });

    const PALETTES = {
        standard: { core: '#FFD23F', metal: '#B8C4D0', housing: '#3A414A', ceramic: '#EEF5FB', ring: '#FF9E2C' },
        overcharged: { core: '#FFE047', metal: '#D4A24C', housing: '#2E333B', ceramic: '#E8F4FC', ring: '#00E5FF' },
        mythic: { core: '#FF9E2C', metal: '#E6B84C', housing: '#2B2838', ceramic: '#FFF6E5', ring: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.overcharged;
    const coreHex = resolveHex(accentColor, pal.core);
    const ringHex = resolveHex(accentColor, pal.ring);

    const boltH = boltHeight * S;
    const boltHalfW = boltH * 0.33;
    const baseH = 0.088 * S;
    const boltBotY = baseH - 0.012 * S;
    const coreCenterY = boltBotY + boltH * 0.50;
    const rBoltEnvelope = Math.hypot(boltHalfW * 0.90, boltH * 0.50);
    const rBase = 0.122 * S;
    const rRing1 = Math.max(rBoltEnvelope + 0.030 * S, rBase + 0.044 * S);
    const rRing2 = rRing1 + 0.026 * S;

    const L = strictLayout({
        S,
        boltH,
        boltHalfW,
        boltDepth: 0.048 * S,
        boltBevel: 0.008 * S,
        baseH,
        rBase,
        rCup: 0.044 * S,
        boltBotY,
        coreCenterY,
        rBoltEnvelope,
        rRing1,
        rRing2,
        rRingTube: 0.0075 * S,
        rMedallion: 0.034 * S,
        rNode: 0.018 * S,
        hasOrbitRings
    });

    const matRubber = makeMat('mat_base_rubber', 'stone_mineral', {
        color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matHousing = makeMat('mat_base_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.44, metalness: 0.18, microKind: 'panel_lines'
    });
    const matCeramic = makeMat('mat_insulator_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.38, metalness: 0.04
    });
    const matMetal = makeMat('mat_bolt_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_bolt_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matRing = makeMat('mat_energy_ring', 'emissive_core', {
        color: ringHex, roughness: 0.16, metalness: 0.12,
        aoAxis: 'radial_y',
        emissive: ringHex, emissiveIntensity: nightMode ? 1.25 : 0.28,
        dayEmissive: ringHex, dayEmissiveIntensity: 0.28,
        nightEmissive: ringHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerMaterialEffect(matCore, {
        pulseHz: roleProfile.materialEffects.pulseHz || 1.8,
        pulseAmpRange: [0.88, 1.15]
    });

    const matBadgeDecal = makeCanvasDecal('mat_volt_badge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#242933';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.06;
        ctx.strokeStyle = pal.metal;
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.moveTo(cx + w * 0.08, cy - h * 0.30);
        ctx.lineTo(cx - w * 0.18, cy + h * 0.02);
        ctx.lineTo(cx - w * 0.02, cy + h * 0.02);
        ctx.lineTo(cx - w * 0.10, cy + h * 0.30);
        ctx.lineTo(cx + w * 0.18, cy - h * 0.02);
        ctx.lineTo(cx + w * 0.02, cy - h * 0.02);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(h * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('HV', cx, cy + h * 0.40, w * 0.55);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.30,
        metalness: 0.15,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.overcharged;
        const cHex = rHex(applied.accentColor, p.core);
        const rClr = rHex(applied.accentColor, p.ring);
        if (matByName.mat_base_housing) matByName.mat_base_housing.color.set(p.housing);
        if (matByName.mat_insulator_ceramic) matByName.mat_insulator_ceramic.color.set(p.ceramic);
        if (matByName.mat_bolt_metal) matByName.mat_bolt_metal.color.set(p.metal);
        if (matByName.mat_bolt_core) {
            matByName.mat_bolt_core.color.set(cHex);
            setDayEmissive(matByName.mat_bolt_core, cHex, 0.42);
            setNightEmissive(matByName.mat_bolt_core, cHex, 1.45);
        }
        if (matByName.mat_energy_ring) {
            matByName.mat_energy_ring.color.set(rClr);
            setDayEmissive(matByName.mat_energy_ring, rClr, 0.28);
            setNightEmissive(matByName.mat_energy_ring, rClr, 1.25);
        }
        if (matByName.mat_volt_badge) {
            setDayEmissive(matByName.mat_volt_badge, cHex, 0.12);
            setNightEmissive(matByName.mat_volt_badge, cHex, 0.55);
        }
    });

    // ---- 1. Grounded Insulator Pedestal Base ----
    const baseGroup = animGroup;
    const padGeo = makeLatheProfile([
        [0, 0], [L.rBase * 1.04, 0], [L.rBase * 1.04, 0.016 * S], [L.rBase * 0.96, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const padMesh = markNamedPart(makeMesh('pickup_base_pad', padGeo, matRubber));
    baseGroup.add(padMesh);
    padGeo.dispose();

    const housingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.016 * S], [L.rBase * 0.95, 0.016 * S], [L.rBase * 0.98, 0.032 * S],
        [L.rBase * 0.88, 0.064 * S], [L.rBase * 0.74, L.baseH - 0.008 * S], [0, L.baseH - 0.008 * S]
    ], 16));
    const housingMesh = markNamedPart(makeMesh('pickup_base_housing', housingGeo, matHousing));
    baseGroup.add(housingMesh);
    housingGeo.dispose();

    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.018 * S], [L.rBase * 0.76, L.baseH - 0.014 * S],
        [L.rBase * 0.78, L.baseH], [L.rBase * 0.56, L.baseH + 0.006 * S],
        [L.rCup * 1.08, L.baseH - 0.006 * S], [0, L.baseH - 0.006 * S]
    ], 16));
    baseGroup.add(markNamedPart(makeMesh('pickup_emitter_dish', dishGeo, matMetal)));
    dishGeo.dispose();

    const coilRingGeo = makeLatheProfile([
        [L.rBase * 0.44, L.baseH - 0.002 * S], [L.rBase * 0.58, L.baseH - 0.002 * S],
        [L.rBase * 0.58, L.baseH + 0.010 * S], [L.rBase * 0.44, L.baseH + 0.010 * S]
    ], 16);
    baseGroup.add(makeMesh('pickup_emitter_coil', coilRingGeo, matCore, false));
    coilRingGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.034 * S, 0.040 * S, 0.006 * S, 2, 2.3));
    const boltStudGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.012 * S, 8);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const lug = makeMesh(`pickup_terminal_lug_${i + 1}`, lugGeo, matMetal);
        lug.position.set(c * L.rBase * 0.88, 0.036 * S, s * L.rBase * 0.88);
        lug.rotation.y = -ang;
        baseGroup.add(lug);

        const stud = makeMesh(`pickup_terminal_bolt_${i + 1}`, boltStudGeo, matCeramic);
        stud.position.set(c * L.rBase * 0.94, 0.054 * S, s * L.rBase * 0.94);
        baseGroup.add(stud);

        const prongPts = [
            [c * L.rBase * 0.72, L.baseH - 0.014 * S, s * L.rBase * 0.72],
            [c * L.rBase * 0.84, L.baseH + 0.022 * S, s * L.rBase * 0.84],
            [c * L.rBase * 0.62, L.baseH + 0.062 * S, s * L.rBase * 0.62]
        ];
        const prongGeo = makeTaperedTube(prongPts, [0.011 * S, 0.009 * S, 0.0055 * S], 8, 8);
        baseGroup.add(makeMesh(`pickup_insulator_prong_${i + 1}`, prongGeo, matCeramic));
        prongGeo.dispose();
    }
    lugGeo.dispose();
    boltStudGeo.dispose();

    // ---- 2. Hero Energy Core & Sculpted 3D Lightning Bolt (core_pivot) ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.boltBotY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: {
            spinRpm: roleProfile.idleMotion.spinRpm || 18,
            spinAxis: 'y',
            bobAmpMeters: 0,
            bobHz: 0
        }
    });
    const coreOffset = makeOffsetGroup(corePivot, 'core_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rCup * 0.82, -0.008 * S], [L.rCup, 0.014 * S],
        [L.rCup * 0.86, 0.036 * S], [L.rCup * 0.56, 0.044 * S], [0, 0.036 * S]
    ], 14));
    coreOffset.add(markNamedPart(makeMesh('bolt_emitter_cup', cupGeo, matMetal)));
    cupGeo.dispose();

    const H = L.boltH;
    const W = L.boltHalfW;
    const boltOuterPts = [
        [0.46 * W, H],
        [-0.08 * W, H],
        [-0.84 * W, 0.55 * H],
        [-0.14 * W, 0.55 * H],
        [-0.055 * W, 0.012 * S],
        [0.055 * W, 0.012 * S],
        [0.86 * W, 0.45 * H],
        [0.16 * W, 0.45 * H]
    ];
    const boltFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boltOuterPts, L.boltDepth, L.boltBevel, {
        axis: 'z',
        cornerRadius: 0.008 * S,
        cornerSegments: 2,
        bevelSegments: 2,
        smoothBevel: true,
        bevelHighlight: 0.14
    }));
    const boltFrameMesh = markNamedPart(makeMesh('bolt_outer_frame', boltFrameGeo, matMetal));
    coreOffset.add(boltFrameMesh);
    boltFrameGeo.dispose();

    const boltCorePts = boltOuterPts.map(([x, y]) => [
        x * 0.72,
        0.50 * H + (y - 0.50 * H) * 0.84
    ]);
    const boltCoreGeo = makeBeveledExtrude(boltCorePts, L.boltDepth + 0.014 * S, 0.005 * S, {
        axis: 'z',
        cornerRadius: 0.005 * S,
        cornerSegments: 2,
        bevelSegments: 2,
        smoothBevel: true
    });
    const boltCoreMesh = markNamedPart(makeMesh('bolt_plasma_core', boltCoreGeo, matCore, false));
    coreOffset.add(boltCoreMesh);
    boltCoreGeo.dispose();

    const spineZ = L.boltDepth * 0.5 + 0.012 * S;
    for (const [tag, sgn] of [['front', 1], ['back', -1]]) {
        const spinePts = [
            [0.0, 0.08 * H, sgn * spineZ],
            [0.34 * W, 0.46 * H, sgn * (spineZ + 0.006 * S)],
            [-0.32 * W, 0.55 * H, sgn * (spineZ + 0.006 * S)],
            [0.16 * W, 0.90 * H, sgn * spineZ]
        ];
        const spineGeo = makeTaperedTube(spinePts, [0.005 * S, 0.009 * S, 0.009 * S, 0.005 * S], 10, 6);
        coreOffset.add(makeMesh(`bolt_spine_${tag}`, spineGeo, matCore, false));
        spineGeo.dispose();
    }

    const clampMesh = markNamedPart(makeMesh(
        'bolt_waist_clamp',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * W, 0.068 * S, L.boltDepth + 0.026 * S, 0.008 * S, 2, 2.3)),
        matHousing
    ));
    clampMesh.position.set(0.01 * W, 0.50 * H, 0);
    coreOffset.add(clampMesh);

    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion, 0.009 * S], [L.rMedallion * 0.88, 0.013 * S], [0, 0.013 * S]
    ], 16));
    const medFront = makeMesh('bolt_clamp_medallion_front', medGeo, matMetal);
    medFront.rotation.x = Math.PI * 0.5;
    medFront.position.set(0.01 * W, 0.50 * H, (L.boltDepth + 0.026 * S) * 0.5 - 0.002 * S);
    coreOffset.add(medFront);

    const medBack = makeMesh('bolt_clamp_medallion_back', medGeo, matMetal);
    medBack.rotation.x = -Math.PI * 0.5;
    medBack.position.set(0.01 * W, 0.50 * H, -(L.boltDepth + 0.026 * S) * 0.5 + 0.002 * S);
    coreOffset.add(medBack);
    medGeo.dispose();

    const decalDiam = L.rMedallion * 1.72;
    mountSurfaceDecal('bolt_decal_front', medFront, matBadgeDecal, [decalDiam, decalDiam], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: coreOffset
    });
    mountSurfaceDecal('bolt_decal_back', medBack, matBadgeDecal, [decalDiam, decalDiam], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: coreOffset
    });

    const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (const [idx, rx, ry, rz] of [
        [1, -0.18 * W, 0.50 * H + 0.020 * S, (L.boltDepth + 0.026 * S) * 0.5],
        [2, 0.20 * W, 0.50 * H - 0.020 * S, (L.boltDepth + 0.026 * S) * 0.5],
        [3, -0.18 * W, 0.50 * H + 0.020 * S, -(L.boltDepth + 0.026 * S) * 0.5],
        [4, 0.20 * W, 0.50 * H - 0.020 * S, -(L.boltDepth + 0.026 * S) * 0.5]
    ]) {
        const riv = makeMesh(`bolt_clamp_rivet_${idx}`, rivetGeo, matMetal);
        riv.position.set(rx, ry, rz);
        coreOffset.add(riv);
    }
    rivetGeo.dispose();

    // Crackling side energy micro-arcs anchored cleanly on the bolt silhouette
    const arcGeo1 = makeLightningBoltGeo([-0.74 * W, 0.55 * H, 0], [-0.04 * W, 0.96 * H, 0], {
        segments: 7, jaggedness: 0.020 * S, radius: 0.0042 * S, branches: 1, seed: 17
    });
    const arc1 = makeMesh('bolt_spark_arc_1', arcGeo1, matRing, false);
    arc1.userData.allowFloat = true;
    coreOffset.add(arc1);
    arcGeo1.dispose();

    const arcGeo2 = makeLightningBoltGeo([0.76 * W, 0.45 * H, 0], [0.06 * W, 0.08 * H, 0], {
        segments: 7, jaggedness: 0.020 * S, radius: 0.0042 * S, branches: 1, seed: 41
    });
    const arc2 = makeMesh('bolt_spark_arc_2', arcGeo2, matRing, false);
    arc2.userData.allowFloat = true;
    coreOffset.add(arc2);
    arcGeo2.dispose();

    // ---- 3. Optional Dual Orbiting Energy Gyro-Rings (hasOrbitRings) ----
    if (L.hasOrbitRings) {
        const makeRingBandGeo = (rRing) => makeLatheProfile([
            [rRing - L.rRingTube, -L.rRingTube * 0.55],
            [rRing + L.rRingTube, -L.rRingTube * 0.55],
            [rRing + L.rRingTube * 1.15, 0],
            [rRing + L.rRingTube, L.rRingTube * 0.55],
            [rRing - L.rRingTube, L.rRingTube * 0.55],
            [rRing - L.rRingTube * 1.15, 0],
            [rRing - L.rRingTube, -L.rRingTube * 0.55]
        ], 28);

        const nodeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rNode * 1.8, L.rNode * 1.4, L.rNode * 2.2, 0.005 * S, 2, 2.3));

        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.34, 0, 0.22] });
        const ring1Geo = makeRingBandGeo(L.rRing1);
        const ring1Mesh = markNamedPart(makeMesh('orbit_ring_inner', ring1Geo, matRing, false));
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        for (const [idx, sgn] of [[1, 1], [2, -1]]) {
            const node = makeMesh(`orbit_ring_inner_node_${idx}`, nodeCapGeo, matMetal);
            node.position.set(sgn * L.rRing1, 0, 0);
            node.userData.allowFloat = true;
            ring1Offset.add(node);
        }

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -16, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.30, 0, -0.26] });
        const ring2Geo = makeRingBandGeo(L.rRing2);
        const ring2Mesh = markNamedPart(makeMesh('orbit_ring_outer', ring2Geo, matMetal));
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        for (const [idx, sgn] of [[1, 1], [2, -1]]) {
            const node = makeMesh(`orbit_ring_outer_node_${idx}`, nodeCapGeo, matCore, false);
            node.position.set(0, 0, sgn * L.rRing2);
            node.rotation.y = Math.PI * 0.5;
            node.userData.allowFloat = true;
            ring2Offset.add(node);
        }
        nodeCapGeo.dispose();
    }

    // ---- 4. Sockets & Colliders ----
    addSocket('pickup_center', animGroup, [0, L.coreCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider([padMesh, housingMesh], { name: 'col_pickup_base', type: 'box', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider([boltFrameMesh, boltCoreMesh], { name: 'col_pickup_bolt', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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