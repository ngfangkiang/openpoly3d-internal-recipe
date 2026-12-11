// Asset: skeletonized_rifle_stock | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'skeletonized_rifle_stock',
    name: 'Skeletonized Rifle Stock',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'weapon_attachment', 'modular_hardware'],
    sceneTags: ['weapon_mod', 'stock', 'rifle_stock', 'skeletonized', 'tactical', 'scifi_trooper', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'tactical_titanium', options: ['tactical_titanium', 'carbon_stealth', 'desert_fde', 'cyber_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stockLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.50, step: 0.04 },
        hasCheekRiser: { type: 'boolean', group: 'structure', default: true },
        hasMonopodRail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Titanium Spec-Ops Stock', values: { finish: 'tactical_titanium', accentColor: '', stockLength: 0.42, hasCheekRiser: true, hasMonopodRail: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ultralight CQB Frame', values: { finish: 'carbon_stealth', accentColor: '', stockLength: 0.34, hasCheekRiser: false, hasMonopodRail: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'DMR Precision Stock', values: { finish: 'desert_fde', accentColor: '', stockLength: 0.50, hasCheekRiser: true, hasMonopodRail: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Cyber Tritium Night', values: { finish: 'cyber_cobalt', accentColor: '#00E5FF', stockLength: 0.44, hasCheekRiser: true, hasMonopodRail: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'FDE Marksman Lite', values: { finish: 'desert_fde', accentColor: '#FF9E2C', stockLength: 0.46, hasCheekRiser: true, hasMonopodRail: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_reflex_optic', 'modular_foregrip_handle', 'extended_polymer_magazine', 'muzzle_brake_compensator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferPropVfxRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['tactical_titanium', 'carbon_stealth', 'desert_fde', 'cyber_cobalt'], 'tactical_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stockLength = clamp(options.stockLength, 0.34, 0.50, 0.42);
    const hasCheekRiser = options.hasCheekRiser !== undefined ? Boolean(options.hasCheekRiser) : true;
    const hasMonopodRail = options.hasMonopodRail !== undefined ? Boolean(options.hasMonopodRail) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, stockLength, hasCheekRiser, hasMonopodRail, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        tactical_titanium: { body: '#6C7582', truss: '#3A414A', hardware: '#C4D0DC', rubber: '#262B32', glow: '#00E5FF' },
        carbon_stealth: { body: '#3B4049', truss: '#252930', hardware: '#9DA7B4', rubber: '#1C2026', glow: '#FF3B6B' },
        desert_fde: { body: '#B59B78', truss: '#5D4F3E', hardware: '#D4A24C', rubber: '#332C24', glow: '#FF9E2C' },
        cyber_cobalt: { body: '#38588A', truss: '#26344A', hardware: '#B8C4D0', rubber: '#1F242D', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.tactical_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const len = stockLength * S;
    const halfL = len * 0.5;
    const L = strictLayout({
        S, len, halfL,
        frameW: 0.056 * S,
        trussW: 0.038 * S,
        buttW: 0.066 * S,
        topSpineY: 0.158 * S,
        botToeY: 0.034 * S,
        rBuffer: 0.025 * S,
        rPost: 0.0085 * S,
        rPin: 0.009 * S,
        rBolt: 0.0075 * S,
        rQd: 0.014 * S,
        collarZ: halfL - 0.036 * S,
        buttZ: -halfL + 0.026 * S,
        buttH: 0.172 * S,
        hasCheekRiser: hasCheekRiser ? 1 : 0,
        hasMonopodRail: hasMonopodRail ? 1 : 0
    });

    const matBody = makeMat('mat_stock_body', 'primary_surface', {
        color: pal.body, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88,
        microKind: finish === 'carbon_stealth' ? 'carbon_weave' : 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTruss = makeMat('mat_stock_truss', 'metal_hardware', {
        color: pal.truss, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matHardware = makeMat('mat_stock_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_stock_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matEmissive = makeMat('mat_stock_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.tactical_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stock_body) matByName.mat_stock_body.color.set(p.body);
        if (matByName.mat_stock_truss) matByName.mat_stock_truss.color.set(p.truss);
        if (matByName.mat_stock_hardware) matByName.mat_stock_hardware.color.set(p.hardware);
        if (matByName.mat_stock_rubber) matByName.mat_stock_rubber.color.set(p.rubber);
        if (matByName.mat_stock_led) {
            matByName.mat_stock_led.color.set(g);
            setDayEmissive(matByName.mat_stock_led, g, 0.28);
            setNightEmissive(matByName.mat_stock_led, g, 1.45);
        }
    });

    // 1. Upper Buffer Tube Spine (along Z, watertight lathe)
    const tubeLen = L.len - 0.048 * S;
    const bufferGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBuffer * 0.92, 0], [L.rBuffer, 0.012 * S],
        [L.rBuffer, tubeLen * 0.42], [L.rBuffer * 1.08, tubeLen * 0.46],
        [L.rBuffer * 1.08, tubeLen * 0.56], [L.rBuffer, tubeLen * 0.60],
        [L.rBuffer, tubeLen - 0.014 * S], [L.rBuffer * 0.90, tubeLen], [0, tubeLen]
    ], 16), 0.12);
    const bufferMesh = markNamedPart(makeMesh('stock_buffer_tube', bufferGeo, matTruss));
    bufferMesh.rotation.x = Math.PI * 0.5;
    bufferMesh.position.set(0, L.topSpineY, -L.halfL + 0.032 * S);
    animGroup.add(bufferMesh);
    bufferGeo.dispose();

    // 2. Front Receiver Mounting Block & Castle Nut (+Z interface)
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 1.12, 0.088 * S, 0.072 * S, 0.011 * S, 2, 2.4), 0.14);
    const collarMesh = markNamedPart(makeMesh('stock_receiver_block', collarGeo, matBody));
    collarMesh.position.set(0, L.topSpineY - 0.014 * S, L.collarZ);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const castleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBuffer * 1.28, 0], [L.rBuffer * 1.34, 0.008 * S],
        [L.rBuffer * 1.34, 0.022 * S], [L.rBuffer * 1.26, 0.028 * S], [0, 0.028 * S]
    ], 14), 0.14);
    const castleMesh = markNamedPart(makeMesh('stock_castle_nut', castleGeo, matHardware));
    castleMesh.rotation.x = Math.PI * 0.5;
    castleMesh.position.set(0, L.topSpineY, L.collarZ + 0.030 * S);
    animGroup.add(castleMesh);
    castleGeo.dispose();

    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.66, 0.044 * S, 0.038 * S, 0.008 * S, 2, 2.5), 0.12);
    const tangMesh = makeMesh('stock_mount_tang', tangGeo, matTruss);
    tangMesh.position.set(0, L.topSpineY - 0.018 * S, L.halfL + 0.008 * S);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    const lockPinGeo = makeLatheProfile([
        [0, -L.frameW * 0.64], [L.rPin, -L.frameW * 0.64],
        [L.rPin, L.frameW * 0.64], [0, L.frameW * 0.64]
    ], 10);
    const lockPin = makeMesh('stock_receiver_pin', lockPinGeo, matHardware);
    lockPin.rotation.z = Math.PI * 0.5;
    lockPin.position.set(0, L.topSpineY - 0.034 * S, L.collarZ + 0.004 * S);
    animGroup.add(lockPin);
    lockPinGeo.dispose();

    // 3. Recessed Side Cheek Panels on Front Receiver Block (+X and -X)
    for (const [si, sgn] of [-1, 1].entries()) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const pocketGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.012 * S, 0.044 * S, 0.046 * S, 0.007 * S, 0.006 * S, 0.003 * S, {
            upAxis: sgn > 0 ? '+x' : '-x'
        }), 0.12);
        const pocketMesh = makeMesh(`stock_neck_pocket_${sideTag}`, pocketGeo, matTruss);
        pocketMesh.position.set(sgn * (L.frameW * 0.56 + 0.004 * S), L.topSpineY - 0.014 * S, L.collarZ - 0.004 * S);
        animGroup.add(pocketMesh);
        pocketGeo.dispose();

        const nutLug = makeMesh(`stock_castle_lug_${sideTag}_${si}`, makeRoundedBox(0.012 * S, 0.016 * S, 0.022 * S, 0.003 * S, 1, 2.4), matTruss);
        nutLug.position.set(sgn * (L.rBuffer * 1.28), L.topSpineY, L.collarZ + 0.044 * S);
        animGroup.add(nutLug);
    }

    // 4. Primary Skeletonized Chassis Beams (Upper Spine Beam, Angled Lower Toe Strut, Rear Carrier)
    const upperBeamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.buttZ + 0.012 * S, L.topSpineY - 0.034 * S],
        [L.collarZ - 0.018 * S, L.topSpineY - 0.030 * S],
        [L.collarZ - 0.018 * S, L.topSpineY - 0.006 * S],
        [L.buttZ + 0.012 * S, L.topSpineY - 0.004 * S]
    ], L.frameW * 0.92, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    animGroup.add(markNamedPart(makeMesh('stock_upper_beam', upperBeamGeo, matBody)));
    upperBeamGeo.dispose();

    const lowerStrutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.buttZ + 0.014 * S, L.botToeY],
        [L.buttZ + 0.098 * S, L.botToeY + 0.004 * S],
        [L.collarZ - 0.012 * S, L.topSpineY - 0.056 * S],
        [L.collarZ - 0.012 * S, L.topSpineY - 0.032 * S],
        [L.buttZ + 0.094 * S, L.botToeY + 0.028 * S],
        [L.buttZ + 0.014 * S, L.botToeY + 0.026 * S]
    ], L.frameW * 0.88, 0.008 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);
    animGroup.add(markNamedPart(makeMesh('stock_lower_strut', lowerStrutGeo, matBody)));
    lowerStrutGeo.dispose();

    const carrierGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.buttZ - 0.006 * S, L.botToeY - 0.004 * S],
        [L.buttZ + 0.030 * S, L.botToeY - 0.004 * S],
        [L.buttZ + 0.030 * S, L.topSpineY + 0.024 * S],
        [L.buttZ - 0.006 * S, L.topSpineY + 0.024 * S]
    ], L.frameW * 0.96, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    animGroup.add(markNamedPart(makeMesh('stock_butt_carrier', carrierGeo, matBody)));
    carrierGeo.dispose();

    // 5. Internal Skeletonized Diagonal Truss Ribs (True Open Negative-Space Windows)
    const midZ = (L.buttZ + L.collarZ) * 0.46;
    const midBotY = L.botToeY + 0.034 * S;
    const rearMidZ = L.buttZ + 0.024 * S;
    const diag1 = makeStrutBetween(
        'stock_truss_diag_rear',
        [0, L.topSpineY - 0.022 * S, rearMidZ],
        [0, midBotY, midZ],
        [0.011 * S, 0.011 * S],
        matTruss,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(diag1);

    const diag2 = makeStrutBetween(
        'stock_truss_diag_front',
        [0, midBotY, midZ],
        [0, L.topSpineY - 0.022 * S, L.collarZ - 0.048 * S],
        [0.010 * S, 0.010 * S],
        matTruss,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(diag2);

    const vertStrut = makeStrutBetween(
        'stock_truss_vertical',
        [0, L.botToeY + 0.016 * S, L.buttZ + 0.088 * S],
        [0, L.topSpineY - 0.018 * S, L.buttZ + 0.088 * S],
        [0.010 * S, 0.010 * S],
        matTruss,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(vertStrut);

    // Truss Junction Gusset Bolts
    const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
    for (const [bi, by, bz] of [
        [1, L.topSpineY - 0.018 * S, L.buttZ + 0.088 * S],
        [2, L.botToeY + 0.016 * S, L.buttZ + 0.088 * S],
        [3, midBotY + 0.004 * S, midZ],
        [4, L.topSpineY - 0.018 * S, L.collarZ - 0.048 * S]
    ]) {
        for (const sgn of [-1, 1]) {
            const bMesh = makeMesh(`stock_truss_bolt_${bi}_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matHardware);
            bMesh.position.set(sgn * (L.frameW * 0.48), by, bz);
            animGroup.add(bMesh);
        }
    }
    boltGeo.dispose();

    // 6. Chunky Ribbed Rubber Recoil Buttpad (-Z Rear Surface)
    const buttCenterY = (L.botToeY + L.topSpineY + 0.022 * S) * 0.5;
    const buttPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttW, L.buttH, 0.032 * S, 0.012 * S, 2, 2.35), 0.10);
    const buttPadMesh = markNamedPart(makeMesh('stock_recoil_buttpad', buttPadGeo, matRubber));
    buttPadMesh.position.set(0, buttCenterY, L.buttZ - 0.018 * S);
    animGroup.add(buttPadMesh);
    buttPadGeo.dispose();

    const ribGeo = makeRoundedBox(L.buttW * 0.78, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.4);
    for (let i = 0; i < 5; i++) {
        const ry = buttCenterY - L.buttH * 0.34 + i * (L.buttH * 0.17);
        const rib = makeMesh(`stock_butt_rib_${i + 1}`, ribGeo, matTruss);
        rib.position.set(0, ry, L.buttZ - 0.033 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const rearBoltGeo = makeLatheProfile([
        [0, 0], [L.rBolt * 1.15, 0], [L.rBolt * 1.15, 0.007 * S], [L.rBolt * 0.75, 0.010 * S], [0, 0.010 * S]
    ], 8);
    for (const [ri, ry] of [[1, buttCenterY + L.buttH * 0.40], [2, buttCenterY - L.buttH * 0.40]]) {
        const rb = makeMesh(`stock_butt_bolt_${ri}`, rearBoltGeo, matHardware);
        rb.rotation.x = -Math.PI * 0.5;
        rb.position.set(0, ry, L.buttZ - 0.032 * S);
        animGroup.add(rb);
    }
    rearBoltGeo.dispose();

    // 7. Quick-Adjust Locking Latch Pivot (Zeroed Rest Pose)
    const latchPivot = markNamedPart(mountPivotAtLocal('latch_pivot', animGroup, [0, L.topSpineY - 0.040 * S, L.collarZ - 0.072 * S], {
        role: 'adjust_latch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 0] }
    }));
    const latchOffset = makeOffsetGroup(latchPivot, 'latch_offset', { rot: [-0.14, 0, 0], pos: [0, 0, 0] });
    const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trussW * 0.88, 0.018 * S, 0.068 * S, 0.006 * S, 2, 2.4), 0.12);
    const leverMesh = markNamedPart(makeMesh('stock_adjust_lever', leverGeo, matHardware));
    leverMesh.position.set(0, -0.008 * S, -0.024 * S);
    latchOffset.add(leverMesh);
    leverGeo.dispose();

    // 8. Adjustable Cheek Riser Assembly (Prismatic Slide Pivot on Y, conditional)
    if (hasCheekRiser) {
        const riserLen = Math.min(0.165 * S, L.len * 0.44);
        const riserZ = -0.028 * S;
        const cheekRiserPivot = markNamedPart(mountPivotAtLocal('cheek_riser_pivot', animGroup, [0, L.topSpineY + 0.022 * S, riserZ], {
            role: 'cheek_riser', kind: 'prismatic_slide', axes: ['y'],
            limitsMeters: { y: [0, 0.042 * S] }, defaultOpenRatio: 0.35
        }));
        const riserOffset = makeOffsetGroup(cheekRiserPivot, 'cheek_riser_offset', { rot: [0, 0, 0], pos: [0, 0.015 * S, 0] });

        const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 1.18, 0.032 * S, riserLen, 0.012 * S, 2, 2.35), 0.14);
        const saddleMesh = markNamedPart(makeMesh('stock_cheek_saddle', saddleGeo, matBody));
        saddleMesh.position.set(0, 0.008 * S, 0);
        riserOffset.add(saddleMesh);
        saddleGeo.dispose();

        const padGeo = makeRoundedBox(L.frameW * 1.04, 0.014 * S, riserLen * 0.88, 0.006 * S, 2, 2.4);
        const padMesh = markNamedPart(makeMesh('stock_cheek_pad', padGeo, matRubber));
        padMesh.position.set(0, 0.024 * S, 0);
        riserOffset.add(padMesh);
        padGeo.dispose();

        const postGeo = makeLatheProfile([
            [0, -0.056 * S], [L.rPost, -0.056 * S], [L.rPost, 0.006 * S], [0, 0.006 * S]
        ], 10);
        for (const [pi, pz] of [[1, riserLen * 0.30], [2, -riserLen * 0.30]]) {
            const post = makeMesh(`stock_riser_post_${pi}`, postGeo, matHardware);
            post.position.set(0, 0, pz);
            riserOffset.add(post);
        }
        postGeo.dispose();

        const wheelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S], [0.015 * S, -0.008 * S], [0.017 * S, -0.004 * S],
            [0.017 * S, 0.004 * S], [0.015 * S, 0.008 * S], [0, 0.008 * S]
        ], 12), 0.14);
        const wheelL = makeMesh('stock_riser_thumbwheel_l', wheelGeo, matHardware);
        wheelL.rotation.z = Math.PI * 0.5;
        wheelL.position.set(L.frameW * 0.62, -0.002 * S, 0);
        riserOffset.add(wheelL);
        wheelGeo.dispose();
    }

    // 9. Optional Under-Toe Monopod Picatinny Rail & Asymmetric QD Sling Loop
    if (hasMonopodRail) {
        const railLen = 0.095 * S;
        const railZ = L.buttZ + 0.058 * S;
        const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.72, 0.014 * S, railLen, 0.004 * S, 1, 2.5), 0.12);
        const railBase = markNamedPart(makeMesh('stock_monopod_rail', railBaseGeo, matTruss));
        railBase.position.set(0, L.botToeY - 0.006 * S, railZ);
        animGroup.add(railBase);
        railBaseGeo.dispose();

        const lugGeo = makeRoundedBox(L.frameW * 0.80, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.5);
        for (let i = 0; i < 4; i++) {
            const lz = railZ - railLen * 0.36 + i * (railLen * 0.24);
            const lug = makeMesh(`stock_rail_lug_${i + 1}`, lugGeo, matHardware);
            lug.position.set(0, L.botToeY - 0.013 * S, lz);
            animGroup.add(lug);
        }
        lugGeo.dispose();

        const qdGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rQd, 0], [L.rQd, 0.010 * S], [L.rQd * 0.72, 0.012 * S], [0, 0.012 * S]
        ], 12), 0.12);
        for (const sgn of [-1, 1]) {
            const qd = makeMesh(`stock_qd_socket_${sgn > 0 ? 'l' : 'r'}`, qdGeo, matHardware);
            qd.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            qd.position.set(sgn * (L.frameW * 0.44), L.botToeY + 0.014 * S, L.buttZ + 0.018 * S);
            animGroup.add(qd);
        }
        qdGeo.dispose();

        const slingRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 14);
        const slingLoop = markNamedPart(makeMesh('stock_qd_sling_loop_l', slingRingGeo, matHardware));
        slingLoop.rotation.y = Math.PI * 0.5;
        slingLoop.position.set(L.frameW * 0.62, L.botToeY + 0.014 * S, L.buttZ + 0.018 * S);
        animGroup.add(slingLoop);
        slingRingGeo.dispose();
    }

    // 10. Localized Emissive Lock-Status Indicator (core_pivot, <= 5% accent area)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.topSpineY + 0.004 * S, L.collarZ - 0.018 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y']
    }));
    const ledGeo = makeRoundedBox(L.frameW * 1.18, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.5);
    corePivot.add(makeMesh('stock_status_tritium', ledGeo, matEmissive, false));
    ledGeo.dispose();

    // 11. 512x256 Tactical Spec Stencil Decal (Mounted on unobstructed receiver block)
    const specMat = makeCanvasDecal('mat_stock_spec_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 28, 22, h - 56);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('MK-IV SKEL', 68, 92, w - 96);
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.fillText('LOP 340-500MM', 68, 152, w - 96);
        ctx2d.fillText('MIL-STD-1913', 68, 200, w - 96);
    }, { width: 512, height: 256, roughness: 0.35, metalness: 0.15 });
    mountSurfaceDecal('stock_spec_decal_top', collarMesh, specMat, [0.048 * S, 0.024 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 12. Sockets & Analytical Physics Collider
    addSocket('pickup_center', animGroup, [0, (L.botToeY + L.topSpineY) * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('receiver_mount', animGroup, [0, L.topSpineY - 0.014 * S, L.halfL + 0.024 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });
    addAutoCollider(animGroup, { name: 'col_stock_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}