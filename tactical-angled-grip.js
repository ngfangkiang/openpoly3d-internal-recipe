// Asset: tactical_angled_grip | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted tactical angled foregrip (AFG) with Picatinny rail channel, QD locking lever, knurled overmold & barricade stop.
export const meta = {
    id: 'tactical_angled_grip',
    name: 'Tactical Angled Grip',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'weapon_attachment', 'quick_detach_latch'],
    sceneTags: ['tactical', 'grip', 'foregrip', 'attachment', 'scifi', 'military', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'matte_black', options: ['matte_black', 'fde_tan', 'od_green', 'arctic_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gripLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.04 },
        hasBarricadeStop: { type: 'boolean', group: 'structure', default: true },
        hasFingerShelf: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops AFG-X4', values: { colorway: 'matte_black', accentColor: '', gripLength: 0.44, hasBarricadeStop: true, hasFingerShelf: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'CQB Stubby Grip', values: { colorway: 'od_green', accentColor: '', gripLength: 0.34, hasBarricadeStop: false, hasFingerShelf: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy DMR Foregrip', values: { colorway: 'fde_tan', accentColor: '', gripLength: 0.56, hasBarricadeStop: true, hasFingerShelf: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night-Ops Tritium', values: { colorway: 'matte_black', accentColor: '#00E5FF', gripLength: 0.48, hasBarricadeStop: true, hasFingerShelf: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Recon Sleek', values: { colorway: 'arctic_white', accentColor: '#FF9E2C', gripLength: 0.40, hasBarricadeStop: false, hasFingerShelf: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_red_dot_sight', 'tactical_suppressor_can', 'tactical_laser_module', 'tactical_vertical_foregrip'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferPropVfxRoleProfile, makeBeveledExtrude, makeRecessedPanel,
        makeRoundedBox, makeLatheProfile, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['matte_black', 'fde_tan', 'od_green', 'arctic_white'], 'matte_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gripLength = clamp(options.gripLength, 0.34, 0.56, 0.44);
    const hasBarricadeStop = options.hasBarricadeStop !== undefined ? Boolean(options.hasBarricadeStop) : true;
    const hasFingerShelf = options.hasFingerShelf !== undefined ? Boolean(options.hasFingerShelf) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, gripLength, hasBarricadeStop, hasFingerShelf, nightMode, scale: S });

    inferPropVfxRoleProfile({ id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags });

    const PALETTES = {
        matte_black: { polymer: '#363C45', rubber: '#22262C', alloy: '#56606E', steel: '#8B95A3', glow: '#38F27B', ink: '#D4DCE6' },
        fde_tan: { polymer: '#9E8562', rubber: '#3A3128', alloy: '#6C5A44', steel: '#7D8692', glow: '#FF9E2C', ink: '#2B241C' },
        od_green: { polymer: '#4D5C47', rubber: '#282E26', alloy: '#3C4738', steel: '#88929E', glow: '#66FF66', ink: '#DDE6D5' },
        arctic_white: { polymer: '#D8E0E8', rubber: '#3A424D', alloy: '#8A96A6', steel: '#525C68', glow: '#00E5FF', ink: '#262D36' }
    };
    const pal = PALETTES[colorway] || PALETTES.matte_black;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: gripLength * S,
        halfL: gripLength * 0.5 * S,
        bodyW: 0.106 * S,
        bodyH: 0.148 * S,
        railW: 0.090 * S,
        railH: 0.032 * S,
        railLen: gripLength * 0.90 * S,
        rBolt: 0.011 * S,
        rNut: 0.022 * S,
        rCup: 0.020 * S,
        rPip: 0.006 * S,
        rRing: 0.018 * S
    });

    const matPolymer = makeMat('mat_grip_polymer', 'primary_surface', {
        color: pal.polymer, roughness: 0.72, metalness: 0.04, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_grip_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matAlloy = makeMat('mat_grip_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_grip_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTritium = makeMat('mat_grip_tritium', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.matte_black;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_grip_polymer) matByName.mat_grip_polymer.color.set(p.polymer);
        if (matByName.mat_grip_rubber) matByName.mat_grip_rubber.color.set(p.rubber);
        if (matByName.mat_grip_alloy) matByName.mat_grip_alloy.color.set(p.alloy);
        if (matByName.mat_grip_steel) matByName.mat_grip_steel.color.set(p.steel);
        if (matByName.mat_grip_tritium) {
            matByName.mat_grip_tritium.color.set(g);
            setDayEmissive(matByName.mat_grip_tritium, g, 0.35);
            setNightEmissive(matByName.mat_grip_tritium, g, 1.45);
        }
    });

    // 1. Primary sculpted angled foregrip polymer chassis (2-point floor stance at rear heel & front handstop)
    const chassisPts = [
        [-L.halfL * 0.94, 0.0],
        [-L.halfL * 0.54, 0.0],
        [-L.halfL * 0.04, 0.034 * S],
        [L.halfL * 0.44, 0.056 * S],
        [L.halfL * 0.68, 0.008 * S],
        [L.halfL * 0.88, 0.0],
        [L.halfL * 0.98, 0.020 * S],
        [L.halfL, L.bodyH * 0.84],
        [L.halfL * 0.90, L.bodyH],
        [-L.halfL * 0.90, L.bodyH],
        [-L.halfL, L.bodyH * 0.84],
        [-L.halfL, 0.022 * S]
    ];
    const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chassisPts, L.bodyW, 0.009 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const chassisMesh = markNamedPart(makeMesh('grip_main_chassis', chassisGeo, matPolymer));
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    // 2. Top MIL-STD-1913 Picatinny rail clamp channel & steel recoil lugs
    const railY = L.bodyH + L.railH * 0.5 - 0.008 * S;
    const railGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.railW, L.railH, L.railLen, 0.015 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }
    ), 0.12);
    const railMesh = markNamedPart(makeMesh('grip_rail_channel', railGeo, matAlloy));
    railMesh.position.set(0, railY, 0);
    animGroup.add(railMesh);
    railGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW - 0.032 * S, 0.012 * S, 0.024 * S, 0.003 * S, 1, 2.5));
    for (const [li, zFrac] of [-0.30, -0.10, 0.10, 0.30].entries()) {
        const lug = makeMesh(`grip_recoil_lug_${li + 1}`, lugGeo, matSteel);
        lug.position.set(0, railY - 0.002 * S, zFrac * L.railLen);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 3. Underside knurled rubber grip ramp & tactile finger ribs
    const rampZ0 = -L.halfL * 0.50;
    const rampY0 = 0.006 * S;
    const rampZ1 = L.halfL * 0.42;
    const rampY1 = 0.056 * S;
    const rampLen = Math.hypot(rampZ1 - rampZ0, rampY1 - rampY0);
    const rampPitch = Math.atan2(rampY1 - rampY0, rampZ1 - rampZ0);
    const rampMidZ = (rampZ0 + rampZ1) * 0.5;
    const rampMidY = (rampY0 + rampY1) * 0.5;

    const overmoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bodyW * 1.07, 0.022 * S, rampLen * 0.96, 0.006 * S, 2, 2.4
    ), 0.08);
    const overmold = markNamedPart(makeMesh('grip_rubber_overmold', overmoldGeo, matRubber));
    overmold.position.set(0, rampMidY + 0.006 * S, rampMidZ);
    overmold.rotation.x = -rampPitch;
    animGroup.add(overmold);
    overmoldGeo.dispose();

    const ribGeo = makeRoundedBox(L.bodyW * 0.92, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.3);
    for (const [ri, u] of [-0.34, -0.12, 0.12, 0.34].entries()) {
        const rib = makeMesh(`grip_finger_rib_${ri + 1}`, ribGeo, matAlloy);
        const lz = u * rampLen;
        rib.position.set(
            0,
            rampMidY + 0.001 * S + lz * Math.sin(rampPitch),
            rampMidZ + lz * Math.cos(rampPitch)
        );
        rib.rotation.x = -rampPitch;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 4. Recessed side lightening cheek panels (+X / -X) & unobstructed serial plate (-X)
    const sidePocketGeoL = bakeConvexEdgeHighlight(makeRecessedPanel(
        0.018 * S, 0.044 * S, L.len * 0.52, 0.009 * S, 0.007 * S, 0.003 * S, { upAxis: '+x' }
    ), 0.12);
    const sidePocketL = markNamedPart(makeMesh('grip_side_pocket_l', sidePocketGeoL, matRubber));
    sidePocketL.position.set(L.bodyW * 0.5 + 0.005 * S, L.bodyH * 0.60, -L.halfL * 0.06);
    animGroup.add(sidePocketL);
    sidePocketGeoL.dispose();

    const sidePocketGeoR = bakeConvexEdgeHighlight(makeRecessedPanel(
        0.018 * S, 0.044 * S, L.len * 0.52, 0.009 * S, 0.007 * S, 0.003 * S, { upAxis: '-x' }
    ), 0.12);
    const sidePocketR = markNamedPart(makeMesh('grip_side_pocket_r', sidePocketGeoR, matRubber));
    sidePocketR.position.set(-(L.bodyW * 0.5 + 0.005 * S), L.bodyH * 0.60, -L.halfL * 0.06);
    animGroup.add(sidePocketR);
    sidePocketGeoR.dispose();

    const specPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.028 * S, L.len * 0.34, 0.003 * S, 1, 2.5));
    const specPlateR = markNamedPart(makeMesh('grip_spec_plate_r', specPlateGeo, matAlloy));
    specPlateR.position.set(-(L.bodyW * 0.5 + 0.003 * S), L.bodyH * 0.28, -L.halfL * 0.42);
    animGroup.add(specPlateR);
    specPlateGeo.dispose();

    const decalMat = makeCanvasDecal('mat_grip_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.rubber;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.ink;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(24, 26, 22, h - 52);
        ctx2d.fillStyle = pal.ink;
        ctx2d.font = 'bold 44px monospace';
        ctx2d.fillText('AFG-X4 // 1913', 62, 74, w - 84);
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('TORQUE 35 IN-LB', 62, 114, w - 84);
    }, { width: 512, height: 140, roughness: 0.42, metalness: 0.15, transparent: false });
    mountSurfaceDecal('grip_spec_decal', specPlateR, decalMat, [L.len * 0.30, 0.022 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Cross-bolt hex fasteners (+X / -X) & knurled tension wheel (-X)
    const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBolt * 0.72, 0], [L.rBolt * 0.72, 0.008 * S],
        [L.rBolt, 0.009 * S], [L.rBolt, 0.017 * S], [L.rBolt * 0.64, 0.019 * S], [0, 0.019 * S]
    ], 6));
    for (const [bi, zFrac] of [-0.62, 0.04, 0.60].entries()) {
        const boltL = makeMesh(`grip_crossbolt_l_${bi + 1}`, boltGeo, matSteel);
        boltL.position.set(L.bodyW * 0.5 - 0.004 * S, L.bodyH - 0.016 * S, zFrac * L.halfL);
        boltL.rotation.z = -Math.PI * 0.5;
        animGroup.add(boltL);

        const boltR = makeMesh(`grip_crossbolt_r_${bi + 1}`, boltGeo, matSteel);
        boltR.position.set(-(L.bodyW * 0.5 - 0.004 * S), L.bodyH - 0.016 * S, zFrac * L.halfL);
        boltR.rotation.z = Math.PI * 0.5;
        animGroup.add(boltR);
    }
    boltGeo.dispose();

    const nutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rNut * 0.85, 0], [L.rNut, 0.005 * S],
        [L.rNut, 0.018 * S], [L.rNut * 0.78, 0.022 * S], [0, 0.022 * S]
    ], 12));
    const tensionNut = markNamedPart(makeMesh('grip_tension_wheel', nutGeo, matSteel));
    tensionNut.position.set(-(L.bodyW * 0.5 - 0.003 * S), L.bodyH - 0.016 * S, -L.halfL * 0.24);
    tensionNut.rotation.z = Math.PI * 0.5;
    animGroup.add(tensionNut);
    nutGeo.dispose();

    // 6. Articulated Quick-Detach (QD) Rail Locking Lever (+X side, zeroed rest pose)
    const qdPivot = markNamedPart(mountPivotAtLocal('qd_lever_pivot', animGroup, [
        L.bodyW * 0.5 + 0.005 * S, L.bodyH - 0.016 * S, -L.halfL * 0.24
    ], {
        role: 'latch', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-48, 0] }
    }));

    const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [0.013 * S, -0.016 * S], [0.013 * S, 0.016 * S], [0, 0.016 * S]
    ], 10));
    const qdKnuckle = makeMesh('qd_lever_knuckle', knuckleGeo, matSteel);
    qdKnuckle.rotation.z = -Math.PI * 0.5;
    qdPivot.add(qdKnuckle);
    knuckleGeo.dispose();

    const leverLen = L.len * 0.34;
    const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.026 * S, leverLen, 0.004 * S, 2, 2.5));
    const qdArm = markNamedPart(makeMesh('qd_lever_arm', leverArmGeo, matAlloy));
    qdArm.position.set(0.011 * S, 0, leverLen * 0.44);
    qdPivot.add(qdArm);
    leverArmGeo.dispose();

    const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.4));
    const qdTab = makeMesh('qd_lever_safety_tab', tabGeo, matSteel);
    qdTab.position.set(0.015 * S, 0.002 * S, leverLen * 0.88);
    qdPivot.add(qdTab);
    tabGeo.dispose();

    // 7. Rear face (-Z) storage cap, QD sling cup & subtle tritium alignment pips
    const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, L.bodyH * 0.54, 0.018 * S, 0.005 * S, 2, 2.4));
    const rearCap = markNamedPart(makeMesh('grip_rear_cap', rearCapGeo, matRubber));
    rearCap.position.set(0, L.bodyH * 0.46, -L.halfL + 0.002 * S);
    animGroup.add(rearCap);
    rearCapGeo.dispose();

    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCup, 0], [L.rCup, 0.014 * S],
        [L.rCup * 0.62, 0.014 * S], [L.rCup * 0.62, 0.005 * S], [0, 0.005 * S]
    ], 12));
    const qdCup = makeMesh('grip_rear_qd_cup', cupGeo, matSteel);
    qdCup.position.set(0, L.bodyH * 0.46, -(L.halfL + 0.004 * S));
    qdCup.rotation.x = -Math.PI * 0.5;
    animGroup.add(qdCup);
    cupGeo.dispose();

    const pipGeo = new THREE.SphereGeometry(L.rPip, 8, 6);
    const rearPip = makeMesh('grip_rear_tritium_pip', pipGeo, matTritium, false);
    rearPip.position.set(0, L.bodyH * 0.80, -(L.halfL + 0.001 * S));
    animGroup.add(rearPip);

    for (const sx of [-1, 1]) {
        const frontPip = makeMesh(`grip_front_tritium_${sx > 0 ? 'l' : 'r'}`, pipGeo, matTritium, false);
        frontPip.position.set(sx * (L.bodyW * 0.34), L.bodyH * 0.74, L.halfL - 0.002 * S);
        animGroup.add(frontPip);
    }
    pipGeo.dispose();

    // 8. Optional Front Serrated Steel Barricade Stop (structure knob 1)
    if (hasBarricadeStop) {
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.86, L.bodyH * 0.62, 0.018 * S, 0.004 * S, 2, 2.5));
        const barricadePlate = markNamedPart(makeMesh('grip_barricade_plate', plateGeo, matAlloy));
        barricadePlate.position.set(0, L.bodyH * 0.44, L.halfL + 0.003 * S);
        animGroup.add(barricadePlate);
        plateGeo.dispose();

        const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, 0.014 * S, 0.018 * S, 0.003 * S, 1, 2.6));
        for (const [ti, yFrac] of [0.24, 0.44, 0.64].entries()) {
            const tooth = makeMesh(`grip_barricade_tooth_${ti + 1}`, toothGeo, matSteel);
            tooth.position.set(0, L.bodyH * yFrac, L.halfL + 0.012 * S);
            animGroup.add(tooth);
        }
        toothGeo.dispose();
    }

    // 9. Optional Modular Finger-Index Shelf, Thumb Ledge & Rear QD Swivel Ring (structure knob 2)
    if (hasFingerShelf) {
        const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.94, 0.024 * S, 0.036 * S, 0.007 * S, 2, 2.3));
        const fingerShelf = markNamedPart(makeMesh('grip_finger_shelf', shelfGeo, matPolymer));
        fingerShelf.position.set(0, rampMidY - 0.002 * S, rampMidZ + 0.012 * S);
        fingerShelf.rotation.x = -rampPitch;
        animGroup.add(fingerShelf);
        shelfGeo.dispose();

        const thumbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, L.len * 0.24, 0.005 * S, 2, 2.4));
        const thumbLedge = markNamedPart(makeMesh('grip_thumb_ledge_l', thumbGeo, matRubber));
        thumbLedge.position.set(L.bodyW * 0.5 + 0.008 * S, L.bodyH * 0.32, L.halfL * 0.26);
        animGroup.add(thumbLedge);
        thumbGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0045 * S, 6, 14);
        const slingRing = markNamedPart(makeMesh('grip_sling_ring', ringGeo, matSteel));
        slingRing.position.set(0, L.bodyH * 0.46, -(L.halfL + 0.018 * S));
        slingRing.rotation.y = Math.PI * 0.5;
        animGroup.add(slingRing);
        ringGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_angled_grip_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}