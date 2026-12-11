// Asset: collapsible_carbine_stock | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Role: Modular 6-position telescoping tactical carbine stock (prismatic_slide + hinged latch)
// Rig: handheld_showcase | Pivot: grip-center | Align: locked

export const meta = {
    id: 'collapsible_carbine_stock',
    name: 'Collapsible Carbine Stock',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'telescoping_stock', 'modular_attachment', 'energy_core'],
    sceneTags: ['weapon', 'carbine', 'stock', 'tactical', 'attachment', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'tactical_fde', options: ['tactical_fde', 'stealth_black', 'od_ranger', 'arctic_spec'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stockStyle: { type: 'select', group: 'structure', default: 'tactical_sopmod', options: ['tactical_sopmod', 'skeleton_pdw', 'precision_marksman'] },
        hasCheekRiser: { type: 'boolean', group: 'structure', default: true },
        extendAmount: { type: 'number', group: 'proportion', default: 0.45, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'SOPMOD Tactical FDE', values: { finish: 'tactical_fde', accentColor: '', stockStyle: 'tactical_sopmod', hasCheekRiser: true, extendAmount: 0.45, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Collapsed PDW', values: { finish: 'stealth_black', accentColor: '', stockStyle: 'skeleton_pdw', hasCheekRiser: false, extendAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Extended Marksman', values: { finish: 'od_ranger', accentColor: '', stockStyle: 'precision_marksman', hasCheekRiser: true, extendAmount: 1.0, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ops Tritium', values: { finish: 'stealth_black', accentColor: '#00E5FF', stockStyle: 'tactical_sopmod', hasCheekRiser: true, extendAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Skeleton', values: { finish: 'arctic_spec', accentColor: '#FF9E2C', stockStyle: 'skeleton_pdw', hasCheekRiser: true, extendAmount: 0.75, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_carbine_receiver', 'holographic_reflex_optic', 'angled_foregrip_rail', 'suppressor_muzzle_brake'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeStrutBetween, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['tactical_fde', 'stealth_black', 'od_ranger', 'arctic_spec'], 'tactical_fde');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stockStyle = pick(options.stockStyle, ['tactical_sopmod', 'skeleton_pdw', 'precision_marksman'], 'tactical_sopmod');
    const hasCheekRiser = options.hasCheekRiser !== undefined ? Boolean(options.hasCheekRiser) : true;
    const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.45);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, stockStyle, hasCheekRiser, extendAmount, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        tactical_fde: { body: '#A48D6E', trim: '#464C54', metal: '#5E6670', steel: '#B4BFC9', rubber: '#262A30', glow: '#39FF88' },
        stealth_black: { body: '#343A42', trim: '#23282E', metal: '#4C545E', steel: '#9BA6B2', rubber: '#1D2025', glow: '#00E5FF' },
        od_ranger: { body: '#4D5E47', trim: '#353C34', metal: '#555E68', steel: '#A8B3BE', rubber: '#24282C', glow: '#FF9E2C' },
        arctic_spec: { body: '#DCE3EA', trim: '#5A6470', metal: '#788492', steel: '#C2CDD8', rubber: '#2C323A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[finish] || PALETTES.tactical_fde;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rTube: 0.022 * S,
        zFrontTube: 0.165 * S,
        zRearTube: -0.095 * S,
        maxExtend: 0.115 * S,
        saddleW: 0.056 * S,
        collarW: 0.064 * S,
        collarH: 0.072 * S,
        collarD: 0.064 * S,
        collarZ: 0.068 * S,
        buttZ: -0.164 * S,
        buttH: 0.164 * S,
        buttW: 0.066 * S,
        rPod: 0.017 * S,
        rQd: 0.013 * S,
        rThumb: 0.011 * S
    });

    const matBody = makeMat('mat_stock_body', 'primary_surface', {
        color: pal.body, roughness: 0.54, metalness: 0.06, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_stock_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.08, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_stock_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_stock_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_stock_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_stock_tritium', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.tactical_fde;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stock_body) matByName.mat_stock_body.color.set(p.body);
        if (matByName.mat_stock_trim) matByName.mat_stock_trim.color.set(p.trim);
        if (matByName.mat_stock_metal) matByName.mat_stock_metal.color.set(p.metal);
        if (matByName.mat_stock_steel) matByName.mat_stock_steel.color.set(p.steel);
        if (matByName.mat_stock_rubber) matByName.mat_stock_rubber.color.set(p.rubber);
        if (matByName.mat_stock_tritium) {
            matByName.mat_stock_tritium.color.set(g);
            setDayEmissive(matByName.mat_stock_tritium, g, 0.35);
            setNightEmissive(matByName.mat_stock_tritium, g, 1.45);
        }
    });

    // 1. Stationary MIL-SPEC Buffer Tube, Castle Nut & 6-Position Detent Track
    const tubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zRearTube],
        [L.rTube * 0.86, L.zRearTube],
        [L.rTube, L.zRearTube + 0.008 * S],
        [L.rTube, L.zFrontTube - 0.036 * S],
        [L.rTube * 1.08, L.zFrontTube - 0.032 * S],
        [L.rTube * 1.08, L.zFrontTube - 0.006 * S],
        [L.rTube * 0.92, L.zFrontTube],
        [0, L.zFrontTube]
    ], 18), 0.12);
    const bufferTube = markNamedPart(makeMesh('buffer_tube_main', tubeGeo, matMetal));
    bufferTube.rotation.x = Math.PI * 0.5;
    animGroup.add(bufferTube);
    tubeGeo.dispose();

    const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rTube * 0.72, -0.008 * S], [L.rTube * 0.78, 0], [L.rTube * 0.72, 0.006 * S], [0, 0.006 * S]
    ], 14), 0.10);
    const endCap = makeMesh('buffer_end_cap', endCapGeo, matSteel);
    endCap.rotation.x = Math.PI * 0.5;
    endCap.position.set(0, 0, L.zRearTube - 0.002 * S);
    animGroup.add(endCap);
    endCapGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.024 * S, 0.028 * S], [0.024 * S, 0.028 * S], [0.028 * S, 0.0],
        [0.022 * S, -0.040 * S], [-0.022 * S, -0.040 * S], [-0.028 * S, 0.0]
    ], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const receiverPlate = markNamedPart(makeMesh('receiver_end_plate', plateGeo, matTrim));
    receiverPlate.position.set(0, -0.004 * S, L.zFrontTube - 0.012 * S);
    animGroup.add(receiverPlate);
    plateGeo.dispose();

    const nutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [L.rTube * 1.32, -0.012 * S], [L.rTube * 1.38, -0.007 * S],
        [L.rTube * 1.38, 0.007 * S], [L.rTube * 1.32, 0.012 * S], [0, 0.012 * S]
    ], 16), 0.14);
    const castleNut = markNamedPart(makeMesh('castle_nut_ring', nutGeo, matSteel));
    castleNut.rotation.x = Math.PI * 0.5;
    castleNut.position.set(0, 0, L.zFrontTube - 0.027 * S);
    animGroup.add(castleNut);
    nutGeo.dispose();

    const notchGeo = makeRoundedBox(0.009 * S, 0.009 * S, 0.016 * S, 0.002 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const lug = makeMesh(`castle_nut_notch_${i}`, notchGeo, matTrim);
        lug.position.set(Math.cos(ang) * L.rTube * 1.34, Math.sin(ang) * L.rTube * 1.34, L.zFrontTube - 0.027 * S);
        lug.rotation.z = ang;
        animGroup.add(lug);
    }
    notchGeo.dispose();

    const trackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.020 * S, 0.214 * S, 0.004 * S, 2, 2.4), 0.10);
    const detentTrack = markNamedPart(makeMesh('detent_track_rail', trackGeo, matMetal));
    detentTrack.position.set(0, -(L.rTube + 0.006 * S), 0.016 * S);
    animGroup.add(detentTrack);
    trackGeo.dispose();

    const detentPinGeo = makeRoundedBox(0.010 * S, 0.007 * S, 0.010 * S, 0.002 * S, 2, 2.3);
    for (let i = 0; i < 6; i++) {
        const zDet = -0.070 * S + i * 0.030 * S;
        const det = makeMesh(`detent_index_pin_${i}`, detentPinGeo, matTrim);
        det.position.set(0, -(L.rTube + 0.015 * S), zDet);
        animGroup.add(det);
    }
    detentPinGeo.dispose();

    // 2. Telescoping Stock Assembly (Prismatic Slide along -Z)
    const stockSlidePivot = markNamedPart(mountPivotAtLocal('stock_slide_pivot', animGroup, [0, 0, 0], {
        role: 'stock_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.maxExtend, 0] },
        defaultOpenRatio: extendAmount
    }));
    const stockSlideOffset = makeOffsetGroup(stockSlidePivot, 'stock_slide_offset', {
        rot: [0, 0, 0],
        pos: [0, 0, -extendAmount * L.maxExtend]
    });

    const saddlePts = stockStyle === 'skeleton_pdw'
        ? [
            [0.086 * S, 0.036 * S], [0.086 * S, -0.036 * S], [0.024 * S, -0.036 * S],
            [0.008 * S, -0.018 * S], [-0.118 * S, -0.018 * S], [-0.126 * S, -0.108 * S],
            [-0.156 * S, -0.112 * S], [-0.156 * S, 0.040 * S], [-0.035 * S, 0.042 * S]
        ]
        : [
            [0.088 * S, 0.036 * S], [0.088 * S, -0.038 * S], [0.006 * S, -0.044 * S],
            [-0.140 * S, -0.118 * S], [-0.158 * S, -0.114 * S], [-0.158 * S, 0.040 * S],
            [-0.035 * S, 0.042 * S]
        ];
    const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddlePts, L.saddleW, 0.008 * S, {
        axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
    }), 0.14);
    const saddleMesh = markNamedPart(makeMesh('stock_saddle_main', saddleGeo, matBody));
    stockSlideOffset.add(saddleMesh);
    saddleGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.012 * S, 2, 2.55), 0.12);
    const frontCollar = markNamedPart(makeMesh('stock_collar_front', collarGeo, matTrim));
    frontCollar.position.set(0, 0, L.collarZ);
    stockSlideOffset.add(frontCollar);
    collarGeo.dispose();

    const lowerBridge = makeStrutBetween(
        'stock_lower_bridge',
        [0, -0.044 * S, 0.056 * S],
        [0, -0.102 * S, -0.132 * S],
        [0.013 * S, 0.014 * S],
        matTrim,
        { embed: 0.012 * S, radialSeg: 10, parent: stockSlideOffset }
    );
    markNamedPart(lowerBridge);

    // Style-Specific Secondary Structure (SOPMOD Pods / PDW Struts / Marksman Bag Rider)
    if (stockStyle === 'tactical_sopmod') {
        const podGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.072 * S], [L.rPod * 0.92, -0.072 * S], [L.rPod, -0.064 * S],
            [L.rPod, 0.062 * S], [L.rPod * 0.72, 0.074 * S], [0, 0.074 * S]
        ], 14), 0.12);
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPod * 1.45, L.rPod * 1.45, 0.014 * S, 0.004 * S, 2, 2.4), 0.10);
        const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const pod = markNamedPart(makeMesh(`battery_pod_${side}`, podGeo, matBody));
            pod.rotation.x = Math.PI * 0.5;
            pod.position.set(sx * (L.saddleW * 0.5 + L.rPod * 0.42), 0.018 * S, -0.072 * S);
            stockSlideOffset.add(pod);

            const cap = makeMesh(`battery_cap_${side}`, capGeo, matTrim);
            cap.position.set(sx * (L.saddleW * 0.5 + L.rPod * 0.42), 0.018 * S, -0.145 * S);
            stockSlideOffset.add(cap);

            for (const rz of [-0.115 * S, -0.032 * S]) {
                const riv = makeMesh(`pod_rivet_${side}_${rz > -0.07 * S ? 'f' : 'b'}`, rivetGeo, matSteel);
                riv.position.set(sx * (L.saddleW * 0.5 + L.rPod * 1.24), 0.018 * S, rz);
                stockSlideOffset.add(riv);
            }
        }
        podGeo.dispose();
        capGeo.dispose();
        rivetGeo.dispose();
    } else if (stockStyle === 'skeleton_pdw') {
        const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.026 * S, 0.034 * S, 0.003 * S, 2, 2.4), 0.10);
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            makeStrutBetween(
                `pdw_strut_${side}`,
                [sx * 0.026 * S, -0.018 * S, 0.048 * S],
                [sx * 0.026 * S, -0.088 * S, -0.142 * S],
                [0.0085 * S, 0.0095 * S],
                matSteel,
                { embed: 0.010 * S, radialSeg: 10, parent: stockSlideOffset }
            );
            const gus = makeMesh(`pdw_gusset_${side}`, gussetGeo, matTrim);
            gus.position.set(sx * 0.026 * S, -0.056 * S, -0.068 * S);
            stockSlideOffset.add(gus);
        }
        gussetGeo.dispose();
    } else {
        const riderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.saddleW * 0.92, 0.042 * S, 0.088 * S, 0.008 * S, 2, 2.5), 0.12);
        const bagRider = markNamedPart(makeMesh('marksman_bag_rider', riderGeo, matTrim));
        bagRider.position.set(0, -0.124 * S, -0.108 * S);
        stockSlideOffset.add(bagRider);
        riderGeo.dispose();

        const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.014 * S], [0.020 * S, -0.014 * S], [0.022 * S, 0], [0.020 * S, 0.014 * S], [0, 0.014 * S]
        ], 14), 0.12);
        const dial = markNamedPart(makeMesh('monopod_dial', dialGeo, matSteel));
        dial.position.set(0, -0.132 * S, -0.082 * S);
        stockSlideOffset.add(dial);
        dialGeo.dispose();

        const toeGeo = makeRoundedBox(L.buttW * 0.94, 0.026 * S, 0.036 * S, 0.006 * S, 2, 2.4);
        const toePad = makeMesh('marksman_toe_pad', toeGeo, matRubber);
        toePad.position.set(0, -0.138 * S, -0.156 * S);
        stockSlideOffset.add(toePad);
        toeGeo.dispose();
    }

    // 3. Optional Adjustable Cheek Riser (Structure Knob)
    if (hasCheekRiser) {
        const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.saddleW + 0.014 * S, 0.034 * S, 0.134 * S, 0.011 * S, 2, 2.6), 0.12);
        const riserSaddle = markNamedPart(makeMesh('cheek_riser_saddle', riserGeo, matBody));
        riserSaddle.position.set(0, 0.056 * S, -0.062 * S);
        stockSlideOffset.add(riserSaddle);
        riserGeo.dispose();

        const padGeo = makeRoundedBox(L.saddleW + 0.004 * S, 0.012 * S, 0.118 * S, 0.005 * S, 2, 2.5);
        const riserPad = makeMesh('cheek_riser_pad', padGeo, matRubber);
        riserPad.position.set(0, 0.072 * S, -0.062 * S);
        stockSlideOffset.add(riserPad);
        padGeo.dispose();

        const railGeo = makeRoundedBox(0.008 * S, 0.044 * S, 0.016 * S, 0.002 * S, 2, 2.3);
        const wheelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.006 * S], [L.rThumb, -0.006 * S], [L.rThumb * 1.08, 0], [L.rThumb, 0.006 * S], [0, 0.006 * S]
        ], 12), 0.12);
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const rail = makeMesh(`riser_guide_rail_${side}`, railGeo, matMetal);
            rail.position.set(sx * (L.saddleW * 0.5 + 0.004 * S), 0.038 * S, -0.062 * S);
            stockSlideOffset.add(rail);

            const wheel = makeMesh(`riser_thumbwheel_${side}`, wheelGeo, matSteel);
            wheel.rotation.z = Math.PI * 0.5;
            wheel.position.set(sx * (L.saddleW * 0.5 + 0.011 * S), 0.048 * S, -0.062 * S);
            stockSlideOffset.add(wheel);
        }
        railGeo.dispose();
        wheelGeo.dispose();
    }

    // 4. Sculpted Rubber Recoil Buttpad & Rear Hex Hardware (Back 3/4 Detail)
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttW - 0.006 * S, L.buttH, 0.016 * S, 0.006 * S, 2, 2.5), 0.12);
    const buttPlate = markNamedPart(makeMesh('buttpad_base_plate', backPlateGeo, matTrim));
    buttPlate.position.set(0, -0.038 * S, L.buttZ);
    stockSlideOffset.add(buttPlate);
    backPlateGeo.dispose();

    const padPts = [
        [-0.170 * S, 0.044 * S], [-0.170 * S, -0.122 * S],
        [-0.194 * S, -0.118 * S], [-0.188 * S, -0.038 * S], [-0.196 * S, 0.040 * S]
    ];
    const cushionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(padPts, L.buttW, 0.007 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.08);
    const buttCushion = markNamedPart(makeMesh('buttpad_rubber_cushion', cushionGeo, matRubber));
    stockSlideOffset.add(buttCushion);
    cushionGeo.dispose();

    const ribGeo = makeRoundedBox(L.buttW * 0.82, 0.010 * S, 0.008 * S, 0.003 * S, 2, 2.3);
    for (let i = 0; i < 4; i++) {
        const yRib = -0.092 * S + i * 0.036 * S;
        const rib = makeMesh(`buttpad_rib_${i}`, ribGeo, matTrim);
        rib.position.set(0, yRib, -0.194 * S);
        stockSlideOffset.add(rib);
    }
    ribGeo.dispose();

    const boltGeo = makeLatheProfile([
        [0, -0.005 * S], [0.007 * S, -0.005 * S], [0.007 * S, 0.005 * S], [0, 0.005 * S]
    ], 6);
    for (const [tag, yBolt] of [['top', 0.022 * S], ['bot', -0.098 * S]]) {
        const bolt = makeMesh(`buttpad_bolt_${tag}`, boltGeo, matSteel);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(0, yBolt, -0.194 * S);
        stockSlideOffset.add(bolt);
    }
    boltGeo.dispose();

    // 5. Left QD Sling Swivel, Rear Sling Slot & Right Tactical Stencil Decal
    const qdCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rQd, -0.008 * S], [L.rQd * 1.12, 0.002 * S], [L.rQd, 0.008 * S], [0, 0.008 * S]
    ], 14), 0.14);
    const qdCup = markNamedPart(makeMesh('qd_socket_cup_l', qdCupGeo, matSteel));
    qdCup.rotation.z = Math.PI * 0.5;
    qdCup.position.set(L.saddleW * 0.5 + 0.004 * S, -0.048 * S, -0.104 * S);
    stockSlideOffset.add(qdCup);
    qdCupGeo.dispose();

    const qdStudGeo = makeLatheProfile([[0, -0.005 * S], [0.006 * S, -0.005 * S], [0.006 * S, 0.006 * S], [0, 0.006 * S]], 10);
    const qdStud = makeMesh('qd_button_stud_l', qdStudGeo, matMetal);
    qdStud.rotation.z = Math.PI * 0.5;
    qdStud.position.set(L.saddleW * 0.5 + 0.010 * S, -0.048 * S, -0.104 * S);
    stockSlideOffset.add(qdStud);
    qdStudGeo.dispose();

    const loopGeo = new THREE.TorusGeometry(0.017 * S, 0.0042 * S, 8, 16);
    const qdLoop = markNamedPart(makeMesh('qd_sling_loop_l', loopGeo, matMetal));
    qdLoop.position.set(L.saddleW * 0.5 + 0.016 * S, -0.062 * S, -0.104 * S);
    qdLoop.rotation.y = Math.PI * 0.5;
    qdLoop.rotation.x = 0.25;
    stockSlideOffset.add(qdLoop);
    loopGeo.dispose();

    const slotFrameGeo = makeRoundedBox(L.saddleW + 0.010 * S, 0.046 * S, 0.018 * S, 0.004 * S, 2, 2.4);
    const slingSlot = makeMesh('sling_slot_frame', slotFrameGeo, matTrim);
    slingSlot.position.set(0, -0.068 * S, -0.142 * S);
    stockSlideOffset.add(slingSlot);
    slotFrameGeo.dispose();

    const stencilPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.040 * S, 0.088 * S, 0.003 * S, 2, 2.4), 0.10);
    const stencilPlate = markNamedPart(makeMesh('stencil_plate_r', stencilPlateGeo, matTrim));
    stencilPlate.position.set(-(L.saddleW * 0.5 + 0.003 * S), -0.046 * S, -0.086 * S);
    stockSlideOffset.add(stencilPlate);
    stencilPlateGeo.dispose();

    const stencilMat = makeCanvasDecal('mat_stock_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252A30';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#9BA6B2';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText('OP3D-CS06', 28, 86, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 40px monospace';
        ctx2d.fillText('1  2  3  4  5  6', 28, 162, w - 56);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i === 3 ? glowHex : '#7D8794';
            ctx2d.fillRect(30 + i * 74, 186, 44, 24);
        }
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.24 });
    mountSurfaceDecal('stock_stencil_decal', stencilPlate, stencilMat, [0.078 * S, 0.032 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: stockSlideOffset
    });

    // 6. Top Witness Window & Illuminated Position Indicator (core_pivot)
    const winGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.012 * S, 0.032 * S, 0.003 * S, 2, 2.4), 0.12);
    const witnessFrame = markNamedPart(makeMesh('witness_window_frame', winGeo, matSteel));
    witnessFrame.position.set(0, 0.038 * S, L.collarZ);
    stockSlideOffset.add(witnessFrame);
    winGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', stockSlideOffset, [0, 0.044 * S, L.collarZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
    const pipMesh = makeMesh('position_indicator_pip', pipGeo, matGlow, false);
    pipMesh.scale.set(1.0, 0.55, 1.35);
    corePivot.add(pipMesh);
    pipGeo.dispose();

    // 7. Articulated Underside Release Latch Lever (Hinged Pivot)
    const latchPivot = markNamedPart(mountPivotAtLocal('latch_pivot', stockSlideOffset, [0, -0.038 * S, 0.056 * S], {
        role: 'release_latch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 0] }
    }));
    const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, 0.006 * S], [0.012 * S, -0.014 * S], [-0.016 * S, -0.034 * S],
        [-0.062 * S, -0.044 * S], [-0.068 * S, -0.026 * S], [-0.022 * S, -0.010 * S]
    ], 0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const latchLever = markNamedPart(makeMesh('release_latch_lever', leverGeo, matTrim));
    latchPivot.add(latchLever);
    leverGeo.dispose();

    const pinGeo = makeLatheProfile([[0, -0.022 * S], [0.0055 * S, -0.022 * S], [0.0055 * S, 0.022 * S], [0, 0.022 * S]], 10);
    const latchPin = makeMesh('release_latch_pin', pinGeo, matSteel);
    latchPin.rotation.z = Math.PI * 0.5;
    latchPivot.add(latchPin);
    pinGeo.dispose();

    const lockTabGeo = makeRoundedBox(0.032 * S, 0.014 * S, 0.022 * S, 0.003 * S, 2, 2.3);
    const frictionTab = makeMesh('friction_lock_tab', lockTabGeo, matMetal);
    frictionTab.position.set(0, -0.024 * S, -0.034 * S);
    latchPivot.add(frictionTab);
    lockTabGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, 0, L.zFrontTube], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_stock_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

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