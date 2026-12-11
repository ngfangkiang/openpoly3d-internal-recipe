// Asset: holographic_red_dot_sight | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical rail-mounted holographic reflex optic with hollow armor hood, QD throw lever, and 3D 65-MOA reticle.

export const meta = {
    id: 'holographic_red_dot_sight',
    name: 'Holographic Red Dot Sight',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tactical_optic', 'holographic_reticle'],
    sceneTags: ['optic', 'sight', 'red_dot', 'holographic', 'tactical', 'scifi_trooper', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'matte_black', options: ['matte_black', 'flat_dark_earth', 'arctic_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hoodLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.30, max: 0.44, step: 0.02 },
        hasRiserMount: { type: 'boolean', group: 'structure', default: true },
        hasSunshade: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops Matte Black', values: { colorway: 'matte_black', accentColor: '', hoodLength: 0.36, hasRiserMount: true, hasSunshade: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low-Profile CQB Sight', values: { colorway: 'matte_black', accentColor: '', hoodLength: 0.30, hasRiserMount: false, hasSunshade: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Desert Recon Extended', values: { colorway: 'flat_dark_earth', accentColor: '', hoodLength: 0.44, hasRiserMount: true, hasSunshade: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'NVG Night-Vision Mode', values: { colorway: 'arctic_titanium', accentColor: '#00E5FF', hoodLength: 0.38, hasRiserMount: true, hasSunshade: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'FDE Direct-Mount Shade', values: { colorway: 'flat_dark_earth', accentColor: '#22E568', hoodLength: 0.34, hasRiserMount: false, hasSunshade: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_reflex_magnifier', 'compact_laser_sight_module', 'tactical_ammo_crate', 'golden_aegis_greatsword'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['matte_black', 'flat_dark_earth', 'arctic_titanium'], 'matte_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hoodLength = clamp(options.hoodLength, 0.30, 0.44, 0.36);
    const hasRiserMount = options.hasRiserMount !== undefined ? Boolean(options.hasRiserMount) : true;
    const hasSunshade = options.hasSunshade !== undefined ? Boolean(options.hasSunshade) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, hoodLength, hasRiserMount, hasSunshade, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper', rarity: 'epic'
    });

    const PALETTES = {
        matte_black: { hood: '#343A42', chassis: '#262B32', rubber: '#1D2126', metal: '#8F9AA8', brass: '#D4A24C', glow: '#FF2A3C' },
        flat_dark_earth: { hood: '#9B8263', chassis: '#5A4D3E', rubber: '#282420', metal: '#7E8690', brass: '#D4A24C', glow: '#22E568' },
        arctic_titanium: { hood: '#C8D2DC', chassis: '#4B5563', rubber: '#262C34', metal: '#A6B4C4', brass: '#C49A48', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.matte_black;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalL = hoodLength * S;
    const baseH = 0.050 * S;
    const riserH = hasRiserMount ? 0.048 * S : 0;
    const bodyY = baseH + riserH;

    const L = strictLayout({
        S,
        totalL,
        baseW: 0.156 * S,
        baseH,
        baseL: totalL * 0.72,
        riserH,
        riserW: 0.136 * S,
        riserL: totalL * 0.66,
        bodyY,
        chassisW: 0.178 * S,
        chassisH: 0.068 * S,
        chassisL: totalL * 0.86,
        hoodW: 0.214 * S,
        hoodH: 0.184 * S,
        hoodL: totalL * 0.56,
        hoodWall: 0.024 * S,
        hoodZ: -totalL * 0.12,
        battZ: totalL * 0.28,
        rBatt: 0.044 * S,
        rTurret: 0.022 * S,
        rBolt: 0.011 * S,
        rReticle: 0.036 * S,
        sunshadeL: 0.088 * S,
        hasRiserMount,
        hasSunshade
    });

    const matHood = makeMat('mat_optic_hood', 'primary_surface', {
        color: pal.hood, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.84,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matChassis = makeMat('mat_optic_chassis', 'secondary_trim', {
        color: pal.chassis, roughness: 0.66, metalness: 0.12, microKind: 'rubber'
    });
    const matRubber = makeMat('mat_optic_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_optic_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_optic_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_optic_glass', 'glass_clear', {
        color: '#9EE6FF', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.28, side: THREE.FrontSide, depthWrite: false
    });
    const matReticle = makeMat('mat_optic_reticle', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.matte_black;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_optic_hood) matByName.mat_optic_hood.color.set(p.hood);
        if (matByName.mat_optic_chassis) matByName.mat_optic_chassis.color.set(p.chassis);
        if (matByName.mat_optic_rubber) matByName.mat_optic_rubber.color.set(p.rubber);
        if (matByName.mat_optic_metal) matByName.mat_optic_metal.color.set(p.metal);
        if (matByName.mat_optic_reticle) {
            matByName.mat_optic_reticle.color.set(g);
            setDayEmissive(matByName.mat_optic_reticle, g, 0.65);
            setNightEmissive(matByName.mat_optic_reticle, g, 1.85);
        }
    });

    // 1. Picatinny Rail Clamp Base (sculpted dovetail cross-section along Z)
    const bw = L.baseW * 0.5;
    const railBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-bw * 0.82, 0], [bw * 0.82, 0],
        [bw, L.baseH * 0.34], [bw * 0.94, L.baseH],
        [-bw * 0.94, L.baseH], [-bw, L.baseH * 0.34]
    ], L.baseL, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const railBase = markNamedPart(makeMesh('optic_rail_base', railBaseGeo, matChassis));
    railBase.position.set(0, 0, -L.totalL * 0.04);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    // Side clamp jaw bar (+X) & tension nut (-X)
    const clampBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.baseH * 0.66, L.baseL * 0.74, 0.005 * S, 2, 2.5));
    const clampBar = makeMesh('optic_clamp_jaw', clampBarGeo, matMetal);
    clampBar.position.set(bw + 0.003 * S, L.baseH * 0.48, -L.totalL * 0.04);
    animGroup.add(clampBar);
    clampBarGeo.dispose();

    const nutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.020 * S, 0.005 * S], [0.020 * S, 0.018 * S],
        [0.015 * S, 0.022 * S], [0, 0.022 * S]
    ], 8));
    const tensionNut = makeMesh('optic_tension_nut', nutGeo, matMetal);
    tensionNut.rotation.z = Math.PI * 0.5;
    tensionNut.position.set(-bw + 0.004 * S, L.baseH * 0.50, -L.totalL * 0.04);
    animGroup.add(tensionNut);
    nutGeo.dispose();

    // Articulated Quick-Detach (QD) Throw Lever (+X side)
    const qdPivot = markNamedPart(mountPivotAtLocal('qd_lever_pivot', animGroup, [bw + 0.010 * S, L.baseH * 0.48, -L.totalL * 0.04 - L.baseL * 0.22], {
        role: 'qd_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 75] }
    }));
    const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.014 * S], [L.baseL * 0.44, -0.012 * S],
        [L.baseL * 0.50, -0.018 * S], [L.baseL * 0.50, 0.018 * S],
        [L.baseL * 0.42, 0.014 * S], [0, 0.014 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    const leverMesh = makeMesh('optic_qd_lever_arm', leverGeo, matMetal);
    leverMesh.position.set(0.010 * S, 0, 0);
    qdPivot.add(leverMesh);
    leverGeo.dispose();

    const leverLockGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.028 * S, 0.004 * S, 2, 2.4);
    const leverLock = makeMesh('optic_qd_safety_tab', leverLockGeo, matBrass);
    leverLock.position.set(0.016 * S, 0, L.baseL * 0.16);
    qdPivot.add(leverLock);
    leverLockGeo.dispose();

    // 2. Optional Skeletonized Lower-1/3 Co-Witness Riser
    if (L.hasRiserMount) {
        const rl = L.riserL * 0.5;
        const riserGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-rl, 0], [rl, 0], [rl * 0.90, L.riserH + 0.010 * S], [-rl * 0.90, L.riserH + 0.010 * S]
        ], L.riserW, 0.004 * S, {
            axis: 'x',
            cornerRadius: 0.004 * S,
            bevelSegments: 2,
            holes: [[
                [-rl * 0.52, 0.012 * S], [rl * 0.52, 0.012 * S],
                [rl * 0.44, L.riserH - 0.008 * S], [-rl * 0.44, L.riserH - 0.008 * S]
            ]]
        }), 0.12);
        const riserMesh = markNamedPart(makeMesh('optic_riser_block', riserGeo, matHood));
        riserMesh.position.set(0, L.baseH - 0.005 * S, -L.totalL * 0.04);
        animGroup.add(riserMesh);
        riserGeo.dispose();

        const crossBoltGeo = makeLatheProfile([
            [0, -L.riserW * 0.54], [L.rBolt, -L.riserW * 0.54],
            [L.rBolt, L.riserW * 0.54], [0, L.riserW * 0.54]
        ], 8);
        for (const [bi, bz] of [[1, -rl * 0.72], [2, rl * 0.72]]) {
            const bolt = makeMesh(`optic_riser_bolt_${bi}`, crossBoltGeo, matMetal);
            bolt.rotation.z = Math.PI * 0.5;
            bolt.position.set(0, L.baseH + L.riserH * 0.48, -L.totalL * 0.04 + bz);
            animGroup.add(bolt);
        }
        crossBoltGeo.dispose();
    }

    // 3. Lower Electronics Chassis
    const chassisCenterY = L.bodyY + L.chassisH * 0.5 - 0.004 * S;
    const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisL, 0.014 * S, 2, 2.55), 0.10);
    const chassisMesh = markNamedPart(makeMesh('optic_lower_chassis', chassisGeo, matChassis));
    chassisMesh.position.set(0, chassisCenterY, 0.008 * S);
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    // 4. Transverse Front Battery Compartment (+Z) + Knurled Cap (+X) + Retention Tether
    const battY = L.bodyY + L.chassisH * 0.86;
    const battHalfSpan = L.chassisW * 0.56;
    const battGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -battHalfSpan], [L.rBatt * 0.82, -battHalfSpan],
        [L.rBatt, -battHalfSpan + 0.010 * S], [L.rBatt, battHalfSpan - 0.010 * S],
        [L.rBatt * 0.84, battHalfSpan], [0, battHalfSpan]
    ], 18), 0.10);
    const battMesh = markNamedPart(makeMesh('optic_battery_housing', battGeo, matChassis));
    battMesh.rotation.z = -Math.PI * 0.5;
    battMesh.position.set(0, battY, L.battZ);
    animGroup.add(battMesh);
    battGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBatt * 0.90, 0], [L.rBatt * 1.06, 0.005 * S],
        [L.rBatt * 1.06, 0.026 * S], [L.rBatt * 0.88, 0.032 * S], [0, 0.032 * S]
    ], 14), 0.14);
    const battCap = markNamedPart(makeMesh('optic_battery_cap', capGeo, matRubber));
    battCap.rotation.z = -Math.PI * 0.5;
    battCap.position.set(battHalfSpan - 0.004 * S, battY, L.battZ);
    animGroup.add(battCap);
    capGeo.dispose();

    const capRingGeo = new THREE.TorusGeometry(L.rBatt * 0.92, 0.005 * S, 6, 16);
    const capRing = makeMesh('optic_battery_ring', capRingGeo, matBrass);
    capRing.rotation.y = Math.PI * 0.5;
    capRing.position.set(battHalfSpan + 0.002 * S, battY, L.battZ);
    animGroup.add(capRing);
    capRingGeo.dispose();

    const tetherGeo = makeTaperedTube([
        [battHalfSpan + 0.028 * S, battY - 0.006 * S, L.battZ],
        [battHalfSpan + 0.032 * S, battY - 0.032 * S, L.battZ - 0.028 * S],
        [L.chassisW * 0.44, chassisCenterY, L.battZ - 0.056 * S]
    ], [0.005 * S, 0.0045 * S, 0.005 * S], 10, 6, { profile: 'round' });
    animGroup.add(makeMesh('optic_battery_tether', tetherGeo, matRubber));
    tetherGeo.dispose();

    // Forward sloped bridge linking battery housing into the optical hood
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 0.86, 0.044 * S, L.totalL * 0.24, 0.010 * S, 2, 2.5));
    const bridgeMesh = makeMesh('optic_emitter_bridge', bridgeGeo, matChassis);
    bridgeMesh.position.set(0, L.bodyY + L.chassisH + 0.006 * S, L.battZ - 0.058 * S);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    // 5. Hollow Armored Protective Hood (True See-Through Window via holes)
    const hoodBaseY = L.bodyY + L.chassisH - 0.016 * S;
    const hw = L.hoodW * 0.5;
    const iw = hw - L.hoodWall;
    const iy0 = L.hoodWall * 0.82;
    const iy1 = L.hoodH - L.hoodWall;
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0], [hw, 0],
        [hw * 0.96, L.hoodH * 0.82], [hw * 0.80, L.hoodH],
        [-hw * 0.80, L.hoodH], [-hw * 0.96, L.hoodH * 0.82]
    ], L.hoodL, 0.006 * S, {
        axis: 'z',
        cornerRadius: 0.008 * S,
        bevelSegments: 2,
        holes: [[
            [-iw, iy0], [iw, iy0],
            [iw * 0.95, iy1 * 0.86], [iw * 0.80, iy1],
            [-iw * 0.80, iy1], [-iw * 0.95, iy1 * 0.86]
        ]]
    }), 0.14);
    const hoodMesh = markNamedPart(makeMesh('optic_armor_hood', hoodGeo, matHood));
    hoodMesh.position.set(0, hoodBaseY, L.hoodZ);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    // Top hood reinforcement ribs (Top-Down visual detail)
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.64, 0.012 * S, 0.022 * S, 0.004 * S, 2, 2.5));
    for (const [ri, rz] of [[1, -L.hoodL * 0.28], [2, 0], [3, L.hoodL * 0.28]]) {
        const rib = makeMesh(`optic_hood_top_rib_${ri}`, ribGeo, matMetal);
        rib.position.set(0, hoodBaseY + L.hoodH + 0.002 * S, L.hoodZ + rz);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 4 Oversized Hex Retention Bolts locking hood onto lower chassis
    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt * 1.15, 0], [L.rBolt * 1.15, 0.012 * S],
        [L.rBolt * 0.82, 0.016 * S], [0, 0.016 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const [bi, bz] of [[1, -L.hoodL * 0.28], [2, L.hoodL * 0.28]]) {
            const bolt = makeMesh(`optic_hood_bolt_${sx > 0 ? 'l' : 'r'}_${bi}`, boltGeo, matMetal);
            bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            bolt.position.set(sx * (hw - 0.003 * S), hoodBaseY + 0.018 * S, L.hoodZ + bz);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 6. Inner Stepped Optical Frame & Coated Front/Rear Glass Lenses
    const inW = iw + 0.006 * S;
    const inHoleW = iw - 0.010 * S;
    const innerFrameGeo = makeBeveledExtrude([
        [-inW, iy0 - 0.004 * S], [inW, iy0 - 0.004 * S],
        [inW * 0.94, iy1 * 0.86], [inW * 0.78, iy1 + 0.004 * S],
        [-inW * 0.78, iy1 + 0.004 * S], [-inW * 0.94, iy1 * 0.86]
    ], L.hoodL * 0.76, 0.003 * S, {
        axis: 'z',
        cornerRadius: 0.005 * S,
        bevelSegments: 2,
        holes: [[
            [-inHoleW, iy0 + 0.008 * S], [inHoleW, iy0 + 0.008 * S],
            [inHoleW * 0.94, iy1 * 0.85], [inHoleW * 0.78, iy1 - 0.008 * S],
            [-inHoleW * 0.78, iy1 - 0.008 * S], [-inHoleW * 0.94, iy1 * 0.85]
        ]]
    });
    const innerFrame = makeMesh('optic_inner_bezel', innerFrameGeo, matRubber);
    innerFrame.position.set(0, hoodBaseY, L.hoodZ);
    animGroup.add(innerFrame);
    innerFrameGeo.dispose();

    const winCenterY = hoodBaseY + (iy0 + iy1) * 0.5;
    const lensW = inHoleW * 2.02;
    const lensH = (iy1 - iy0) * 0.94;
    const lensGeo = makeRoundedBox(lensW, lensH, 0.005 * S, 0.002 * S, 1, 2.4);
    const frontLens = markNamedPart(makeMesh('optic_lens_front', lensGeo, matGlass, false));
    frontLens.position.set(0, winCenterY, L.hoodZ + L.hoodL * 0.24);
    const rearLens = markNamedPart(makeMesh('optic_lens_rear', lensGeo, matGlass, false));
    rearLens.position.set(0, winCenterY, L.hoodZ - L.hoodL * 0.24);
    animGroup.add(frontLens, rearLens);
    lensGeo.dispose();

    // 7. Holographic 65-MOA Ring & 1-MOA Dot Reticle inside core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, winCenterY, L.hoodZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0.003 * S, bobHz: 1.2 }
    }));
    const retRingGeo = new THREE.TorusGeometry(L.rReticle, 0.0030 * S, 6, 24);
    const retRing = makeMesh('optic_holo_ring', retRingGeo, matReticle, false);
    retRing.userData.allowFloat = true;
    corePivot.add(retRing);
    retRingGeo.dispose();

    const retDotGeo = new THREE.SphereGeometry(0.0062 * S, 8, 6);
    const retDot = makeMesh('optic_holo_dot', retDotGeo, matReticle, false);
    retDot.userData.allowFloat = true;
    corePivot.add(retDot);
    retDotGeo.dispose();

    const tickGeo = makeRoundedBox(0.004 * S, 0.013 * S, 0.004 * S, 0.001 * S, 1, 2.2);
    for (let ti = 0; ti < 4; ti++) {
        const ang = ti * Math.PI * 0.5;
        const tick = makeMesh(`optic_holo_tick_${ti + 1}`, tickGeo, matReticle, false);
        tick.position.set(Math.sin(ang) * L.rReticle, Math.cos(ang) * L.rReticle, 0);
        tick.rotation.z = -ang;
        tick.userData.allowFloat = true;
        corePivot.add(tick);
    }
    tickGeo.dispose();

    // 8. Windage & Elevation Adjustment Turrets (-X right flank) with Circular Index Decals
    const turretGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rTurret * 1.12, 0], [L.rTurret * 1.12, 0.006 * S],
        [L.rTurret, 0.008 * S], [L.rTurret, 0.020 * S], [L.rTurret * 0.88, 0.022 * S], [0, 0.022 * S]
    ], 14), 0.14);
    const turretCollarGeo = new THREE.TorusGeometry(L.rTurret * 0.96, 0.0035 * S, 6, 16);

    const turretElev = markNamedPart(makeMesh('optic_turret_elevation', turretGeo, matMetal));
    turretElev.rotation.z = Math.PI * 0.5;
    turretElev.position.set(-hw + 0.003 * S, hoodBaseY + L.hoodH * 0.34, L.hoodZ + L.hoodL * 0.12);
    const turretWind = markNamedPart(makeMesh('optic_turret_windage', turretGeo, matMetal));
    turretWind.rotation.z = Math.PI * 0.5;
    turretWind.position.set(-L.chassisW * 0.5 + 0.004 * S, chassisCenterY + 0.006 * S, L.hoodZ - L.hoodL * 0.14);
    animGroup.add(turretElev, turretWind);
    turretGeo.dispose();

    const collarElev = makeMesh('optic_turret_collar_elev', turretCollarGeo, matBrass);
    collarElev.rotation.y = Math.PI * 0.5;
    collarElev.position.set(-hw - 0.004 * S, hoodBaseY + L.hoodH * 0.34, L.hoodZ + L.hoodL * 0.12);
    const collarWind = makeMesh('optic_turret_collar_wind', turretCollarGeo, matBrass);
    collarWind.rotation.y = Math.PI * 0.5;
    collarWind.position.set(-L.chassisW * 0.5 - 0.004 * S, chassisCenterY + 0.006 * S, L.hoodZ - L.hoodL * 0.14);
    animGroup.add(collarElev, collarWind);
    turretCollarGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_optic_turret_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20262E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.fillRect(w * 0.16, h * 0.45, w * 0.68, h * 0.10);
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('UP', w * 0.5, h * 0.34, w * 0.6);
        ctx2d.fillText('0.5', w * 0.5, h * 0.78, w * 0.6);
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.25, clipCircle: true });
    mountSurfaceDecal('optic_turret_elev_cap', turretElev, matDialDecal, [L.rTurret * 1.68, L.rTurret * 1.68], {
        face: '-x', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
    });
    mountSurfaceDecal('optic_turret_wind_cap', turretWind, matDialDecal, [L.rTurret * 1.68, L.rTurret * 1.68], {
        face: '-x', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
    });

    // 9. Rear Control Pad (Back-3/4 Hero Detail on -Z Face)
    const rearPadZ = 0.008 * S - L.chassisL * 0.5;
    const rearPanelGeo = makeRecessedPanel(L.chassisW * 0.78, L.chassisH * 0.74, 0.022 * S, 0.012 * S, 0.008 * S, 0.003 * S, { face: '-z' });
    const rearPanel = markNamedPart(makeMesh('optic_rear_control_panel', rearPanelGeo, matRubber));
    rearPanel.position.set(0, chassisCenterY, rearPadZ - 0.006 * S);
    animGroup.add(rearPanel);
    rearPanelGeo.dispose();

    const btnGeo = makeRoundedBox(0.026 * S, 0.020 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    for (const [bName, bx, by] of [
        ['optic_btn_down', -0.036 * S, chassisCenterY - 0.004 * S],
        ['optic_btn_nv', 0, chassisCenterY - 0.004 * S],
        ['optic_btn_up', 0.036 * S, chassisCenterY - 0.004 * S]
    ]) {
        const btn = makeMesh(bName, btnGeo, bName === 'optic_btn_nv' ? matBrass : matChassis);
        btn.position.set(bx, by, rearPadZ - 0.015 * S);
        animGroup.add(btn);
    }
    btnGeo.dispose();

    const nvLedGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const nvLed = makeMesh('optic_nv_status_led', nvLedGeo, matReticle, false);
    nvLed.position.set(0, chassisCenterY + 0.014 * S, rearPadZ - 0.014 * S);
    animGroup.add(nvLed);
    nvLedGeo.dispose();

    // 10. Side Tactical Spec & Laser Warning Decals (+X and -X Hood Flanks)
    const matSideDecal = makeCanvasDecal('mat_optic_side_spec', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(20, 24, 30, 0.82)';
        ctx2d.fillRect(8, 8, w - 16, h - 16);
        ctx2d.strokeStyle = '#9AA6B4';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('HOLO-X1', 36, 92, w * 0.56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('65 MOA · NV', 36, 148, w * 0.56);
        // Laser warning triangle
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(w - 92, 42);
        ctx2d.lineTo(w - 36, 146);
        ctx2d.lineTo(w - 148, 146);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.beginPath();
        ctx2d.arc(w - 92, 114, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 192, roughness: 0.38, metalness: 0.20, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true });

    mountSurfaceDecal('optic_flank_decal_l', hoodMesh, matSideDecal, [L.hoodL * 0.68, L.hoodH * 0.34], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.010 * S], parent: animGroup
    });
    mountSurfaceDecal('optic_flank_decal_r', hoodMesh, matSideDecal, [L.hoodL * 0.68, L.hoodH * 0.34], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.028 * S], parent: animGroup
    });

    // 11. Optional Forward Anti-Glare Sunshade & Killflash Baffle
    if (L.hasSunshade) {
        const shW = hw * 0.96;
        const shInW = iw * 0.98;
        const shGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-shW, iy0 * 0.55], [shW, iy0 * 0.55],
            [shW * 0.95, L.hoodH * 0.82], [shW * 0.79, L.hoodH * 0.98],
            [-shW * 0.79, L.hoodH * 0.98], [-shW * 0.95, L.hoodH * 0.82]
        ], L.sunshadeL, 0.004 * S, {
            axis: 'z',
            cornerRadius: 0.006 * S,
            bevelSegments: 2,
            holes: [[
                [-shInW, iy0 + 0.004 * S], [shInW, iy0 + 0.004 * S],
                [shInW * 0.95, iy1 * 0.86], [shInW * 0.80, iy1 - 0.002 * S],
                [-shInW * 0.80, iy1 - 0.002 * S], [-shInW * 0.95, iy1 * 0.86]
            ]]
        }), 0.14);
        const shadeMesh = markNamedPart(makeMesh('optic_front_sunshade', shGeo, matHood));
        shadeMesh.position.set(0, hoodBaseY, L.hoodZ + L.hoodL * 0.5 + L.sunshadeL * 0.42);
        animGroup.add(shadeMesh);
        shGeo.dispose();

        // Anti-reflection killflash cross-vane louvers recessed inside the sunshade
        const vaneVGeo = makeRoundedBox(0.004 * S, (iy1 - iy0) * 0.92, L.sunshadeL * 0.65, 0.001 * S, 1, 2.2);
        const vaneHGeo = makeRoundedBox(shInW * 1.94, 0.004 * S, L.sunshadeL * 0.65, 0.001 * S, 1, 2.2);
        const shadeZ = L.hoodZ + L.hoodL * 0.5 + L.sunshadeL * 0.46;
        for (const [vi, vx] of [[1, -shInW * 0.42], [2, shInW * 0.42]]) {
            const vMesh = makeMesh(`optic_killflash_v_${vi}`, vaneVGeo, matRubber);
            vMesh.position.set(vx, winCenterY, shadeZ);
            animGroup.add(vMesh);
        }
        const hMesh = makeMesh('optic_killflash_h_1', vaneHGeo, matRubber);
        hMesh.position.set(0, winCenterY, shadeZ - 0.006 * S);
        animGroup.add(hMesh);
        vaneVGeo.dispose();
        vaneHGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyY + L.hoodH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_optic_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}