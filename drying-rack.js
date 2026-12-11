// Asset: drying_rack | Pack: interior | OpenPoly3D V1.0 Recipe
// Gull-wing folding laundry drying rack with articulated side wings, X-frame legs, optional lower shoe shelf & draped linen towels.

export const meta = {
    id: 'drying_rack',
    name: 'Folding Gull-Wing Drying Rack',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['laundry_drying', 'foldable_wings', 'surface_placement'],
    sceneTags: ['drying_rack', 'laundry', 'furniture', 'interior', 'folding', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nordic_oak', options: ['nordic_oak', 'laundry_sage', 'matte_graphite'] },
        rackWidth: { type: 'number', group: 'proportion', default: 1.05, min: 0.80, max: 1.30, step: 0.10 },
        hasLowerShelf: { type: 'boolean', group: 'structure', default: true },
        hasLaundry: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.6, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nordic Gull-Wing Hero', values: { colorway: 'nordic_oak', rackWidth: 1.05, hasLowerShelf: true, hasLaundry: true, openAmount: 0.6, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Flat Rack', values: { colorway: 'matte_graphite', rackWidth: 0.80, hasLowerShelf: false, hasLaundry: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Balcony Laundry', values: { colorway: 'laundry_sage', rackWidth: 1.30, hasLowerShelf: true, hasLaundry: true, openAmount: 1.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Sensor Standby', values: { colorway: 'matte_graphite', rackWidth: 1.05, hasLowerShelf: true, hasLaundry: false, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Sage Low-Wing', values: { colorway: 'laundry_sage', rackWidth: 1.15, hasLowerShelf: false, hasLaundry: true, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['laundry_basket', 'ironing_board', 'washing_machine', 'linen_hamper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeStrutBetween, makeSubdividedSheet,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nordic_oak', 'laundry_sage', 'matte_graphite'], 'nordic_oak');
    const rackWidth = clamp(options.rackWidth, 0.80, 1.30, 1.05);
    const hasLowerShelf = options.hasLowerShelf !== undefined ? Boolean(options.hasLowerShelf) : true;
    const hasLaundry = options.hasLaundry !== undefined ? Boolean(options.hasLaundry) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.6);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, rackWidth, hasLowerShelf, hasLaundry, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'ergonomic_furniture',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        nordic_oak: {
            frame: '#ECE7DF',
            steel: '#C4CDD6',
            rubber: '#4A525D',
            wood: '#B98A58',
            towelA: '#3B78A8',
            towelB: '#E07A5F',
            stripe: '#FFF6E5',
            glow: '#00E5FF'
        },
        laundry_sage: {
            frame: '#7D9B87',
            steel: '#CED6DE',
            rubber: '#3C4742',
            wood: '#C8A16E',
            towelA: '#F2E8CF',
            towelB: '#D97B59',
            stripe: '#53735E',
            glow: '#FF9E2C'
        },
        matte_graphite: {
            frame: '#3C424B',
            steel: '#B8C4D0',
            rubber: '#252A31',
            wood: '#8D623C',
            towelA: '#C94C4C',
            towelB: '#5B8FB9',
            stripe: '#EEF5FB',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nordic_oak;

    const L = strictLayout({
        S,
        centerW: rackWidth * S,
        centerHalfW: rackWidth * 0.5 * S,
        rackD: 0.58 * S,
        rackHalfD: 0.29 * S,
        deckY: 0.90 * S,
        crossY: 0.43 * S,
        footH: 0.036 * S,
        wingLen: 0.44 * S,
        wingTiltRad: openAmount * (36 * Math.PI / 180),
        legFootX: rackWidth * 0.46 * S,
        legTopX: rackWidth * 0.37 * S,
        legFootZ: 0.275 * S,
        rRail: 0.014 * S,
        rLeg: 0.013 * S,
        rRod: 0.0058 * S,
        rHub: 0.026 * S,
        rPin: 0.011 * S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4)
    });

    const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.36, metalness: 0.42, hdrMetalness: 0.78, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_rack_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matWood = makeMat('mat_rack_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matTowelA = makeMat('mat_towel_primary', 'cloth_accent', {
        color: pal.towelA, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matTowelB = makeMat('mat_towel_secondary', 'cloth_accent', {
        color: pal.towelB, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matStripe = makeMat('mat_towel_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.85, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_sensor_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const badgeDecalMat = makeCanvasDecal('mat_rack_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A3038';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.03);
        ctx.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(h * 0.30)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AIR DRY', w * 0.5, h * 0.36, w * 0.78);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `600 ${Math.round(h * 0.22)}px sans-serif`;
        ctx.fillText('MAX 20 KG', w * 0.5, h * 0.68, w * 0.78);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nordic_oak;
        if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
        if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.steel);
        if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_towel_primary) matByName.mat_towel_primary.color.set(p.towelA);
        if (matByName.mat_towel_secondary) matByName.mat_towel_secondary.color.set(p.towelB);
        if (matByName.mat_towel_stripe) matByName.mat_towel_stripe.color.set(p.stripe);
        if (matByName.mat_sensor_glow) {
            matByName.mat_sensor_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_sensor_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_sensor_glow, p.glow, 1.45);
        }
    });

    // 1. Grounded Rubber Boots, Floor Stabilizers & X-Frame Folding Legs
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH, 0.068 * S, 0.012 * S, 2, L.smooth));
    const hubGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rHub, -0.022 * S], [L.rHub * 1.04, 0], [L.rHub, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const pinGeo = makeLatheProfile([
        [0, -0.027 * S], [L.rPin, -0.027 * S], [L.rPin, 0.027 * S], [0, 0.027 * S]
    ], 10);

    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const zLeg = sz * L.legFootZ;

        for (const sx of [-1, 1]) {
            const xTag = sx > 0 ? 'l' : 'r';
            const foot = markNamedPart(makeMesh(`rack_foot_${xTag}_${zTag}`, footGeo, matRubber));
            foot.position.set(sx * L.legFootX, L.footH * 0.5, zLeg);
            animGroup.add(foot);
        }

        // X-legs: outer-left foot to upper-right rail, and outer-right foot to upper-left rail
        const legA = markNamedPart(makeStrutBetween(
            `rack_leg_a_${zTag}`,
            [L.legFootX, L.footH * 0.72, zLeg - sz * 0.008 * S],
            [-L.legTopX, L.deckY - L.rRail * 0.4, zLeg - sz * 0.008 * S],
            L.rLeg, matFrame, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
        ));
        const legB = markNamedPart(makeStrutBetween(
            `rack_leg_b_${zTag}`,
            [-L.legFootX, L.footH * 0.72, zLeg + sz * 0.008 * S],
            [L.legTopX, L.deckY - L.rRail * 0.4, zLeg + sz * 0.008 * S],
            L.rLeg, matFrame, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
        ));
        void legA; void legB;

        const hub = markNamedPart(makeMesh(`rack_cross_hub_${zTag}`, hubGeo, matRubber));
        hub.rotation.x = Math.PI * 0.5;
        hub.position.set(0, L.crossY, zLeg);
        const pin = makeMesh(`rack_cross_pin_${zTag}`, pinGeo, matSteel);
        pin.rotation.x = Math.PI * 0.5;
        pin.position.set(0, L.crossY, zLeg);
        animGroup.add(hub, pin);
    }

    // Side floor stabilizer skids & central X-hub tie bar
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `rack_floor_skid_${tag}`,
            [sx * L.legFootX, L.footH * 0.55, -L.legFootZ],
            [sx * L.legFootX, L.footH * 0.55, L.legFootZ],
            0.011 * S, matSteel, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
        );
    }
    makeStrutBetween(
        'rack_center_hub_brace',
        [0, L.crossY, -L.legFootZ],
        [0, L.crossY, L.legFootZ],
        0.012 * S, matSteel, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
    );
    footGeo.dispose(); hubGeo.dispose(); pinGeo.dispose();

    // 2. Main Center Drying Deck Perimeter, Molded Corners & Drying Rods
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.040 * S, 0.044 * S, 0.011 * S, 2, L.smooth));
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        markNamedPart(makeStrutBetween(
            `rack_deck_rail_${zTag}`,
            [-L.centerHalfW, L.deckY, sz * L.rackHalfD],
            [L.centerHalfW, L.deckY, sz * L.rackHalfD],
            L.rRail, matFrame, { parent: animGroup, embed: 0.014 * S, radialSeg: 10 }
        ));
        for (const sx of [-1, 1]) {
            const xTag = sx > 0 ? 'l' : 'r';
            const corner = markNamedPart(makeMesh(`rack_corner_${xTag}_${zTag}`, cornerGeo, matRubber));
            corner.position.set(sx * L.centerHalfW, L.deckY, sz * L.rackHalfD);
            animGroup.add(corner);
        }
    }
    for (const sx of [-1, 1]) {
        const xTag = sx > 0 ? 'l' : 'r';
        markNamedPart(makeStrutBetween(
            `rack_deck_end_${xTag}`,
            [sx * L.centerHalfW, L.deckY, -L.rackHalfD],
            [sx * L.centerHalfW, L.deckY, L.rackHalfD],
            L.rRail, matFrame, { parent: animGroup, embed: 0.014 * S, radialSeg: 10 }
        ));
    }
    cornerGeo.dispose();

    // Upper leg-to-deck mounting collars
    const collarGeo = makeRoundedBox(0.046 * S, 0.036 * S, 0.038 * S, 0.008 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const collar = makeMesh(`rack_leg_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matRubber);
            collar.position.set(sx * L.legTopX, L.deckY - 0.008 * S, sz * L.rackHalfD);
            animGroup.add(collar);
        }
    }
    collarGeo.dispose();

    const centerRodCount = 6;
    const rodSpanZ = L.rackD - 0.10 * S;
    for (let i = 0; i < centerRodCount; i++) {
        const zPos = -rodSpanZ * 0.5 + (i / (centerRodCount - 1)) * rodSpanZ;
        makeStrutBetween(
            `rack_center_rod_${i}`,
            [-L.centerHalfW, L.deckY, zPos],
            [L.centerHalfW, L.deckY, zPos],
            L.rRod, matSteel, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
        );
    }

    // Front Care Label Plaque & Clip-On Dryness Sensor Pod
    const badgeBase = markNamedPart(makeMesh(
        'rack_care_badge',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.048 * S, 0.016 * S, 0.004 * S, 1, 2.5)),
        matRubber
    ));
    badgeBase.position.set(-L.centerHalfW * 0.42, L.deckY, L.rackHalfD + L.rRail + 0.005 * S);
    animGroup.add(badgeBase);
    mountSurfaceDecal('rack_care_badge_decal', badgeBase, badgeDecalMat, [0.098 * S, 0.040 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const sensorPod = markNamedPart(makeMesh(
        'rack_dry_sensor_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.042 * S, 0.028 * S, 0.009 * S, 2, 2.4)),
        matRubber
    ));
    sensorPod.position.set(L.centerHalfW * 0.54, L.deckY + 0.004 * S, L.rackHalfD + L.rRail + 0.008 * S);
    const sensorLed = makeMesh(
        'rack_dry_sensor_led',
        makeRoundedBox(0.028 * S, 0.010 * S, 0.010 * S, 0.004 * S, 1, 2.4),
        matGlow,
        false
    );
    sensorLed.position.set(L.centerHalfW * 0.54, L.deckY + 0.006 * S, L.rackHalfD + L.rRail + 0.020 * S);
    animGroup.add(sensorPod, sensorLed);

    // 3. Optional Lower Slatted Shoe & Sweater Shelf
    if (hasLowerShelf) {
        const shelfW = L.centerW * 0.58;
        const shelfD = L.rackD * 0.84;
        const shelfY = L.crossY + 0.026 * S;
        const sHalfW = shelfW * 0.5;
        const sHalfD = shelfD * 0.5;

        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `rack_shelf_rail_${sz > 0 ? 'f' : 'b'}`,
                [-sHalfW, shelfY, sz * sHalfD],
                [sHalfW, shelfY, sz * sHalfD],
                0.010 * S, matFrame, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
            );
        }
        for (const sx of [-1, 1]) {
            const xTag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(
                `rack_shelf_end_${xTag}`,
                [sx * sHalfW, shelfY, -sHalfD],
                [sx * sHalfW, shelfY, sHalfD],
                0.010 * S, matFrame, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
            );
            // Support brackets anchoring lower shelf to X-legs
            for (const sz of [-1, 1]) {
                const clip = makeMesh(
                    `rack_shelf_clip_${xTag}_${sz > 0 ? 'f' : 'b'}`,
                    makeRoundedBox(0.032 * S, 0.036 * S, 0.032 * S, 0.007 * S, 1, 2.4),
                    matRubber
                );
                clip.position.set(sx * (sHalfW - 0.02 * S), shelfY - 0.012 * S, sz * (L.legFootZ * 0.88));
                animGroup.add(clip);
            }
        }
        const slatCount = 5;
        const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW - 0.03 * S, 0.012 * S, 0.044 * S, 0.004 * S, 1, 2.5));
        for (let i = 0; i < slatCount; i++) {
            const zSlat = -(sHalfD - 0.055 * S) + (i / (slatCount - 1)) * (shelfD - 0.11 * S);
            const slat = markNamedPart(makeMesh(`rack_shelf_slat_${i}`, slatGeo, matWood));
            slat.position.set(0, shelfY + 0.005 * S, zSlat);
            animGroup.add(slat);
        }
        slatGeo.dispose();
    }

    // 4. Articulated Gull-Wing Side Extensions (wing_l_pivot & wing_r_pivot)
    const wingTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.034 * S, 0.038 * S, 0.010 * S, 2, L.smooth));
    const dialGeo = makeLatheProfile([
        [0, -0.014 * S], [0.022 * S, -0.014 * S], [0.024 * S, 0], [0.022 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);

    const wingOffsets = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pivot = markNamedPart(mountPivotAtLocal(`wing_${tag}_pivot`, animGroup, [sgn * L.centerHalfW, L.deckY, 0], {
            role: 'wing_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: sgn > 0 ? { z: [-10, 45] } : { z: [-45, 10] },
            defaultOpenRatio: openAmount
        }));
        const wingOff = makeOffsetGroup(pivot, `wing_${tag}_open_offset`, {
            rot: [0, 0, sgn * L.wingTiltRad]
        });
        wingOffsets[tag] = wingOff;

        // Ratchet hinge dials at front & rear pivots
        for (const sz of [-1, 1]) {
            const dial = makeMesh(`wing_hinge_dial_${tag}_${sz > 0 ? 'f' : 'b'}`, dialGeo, matSteel);
            dial.rotation.x = Math.PI * 0.5;
            dial.position.set(0, 0, sz * (L.rackHalfD + 0.018 * S));
            wingOff.add(dial);
        }

        // Wing U-frame (2 side arms + 1 outer tip rail + 2 tip bumpers)
        const wHalfD = L.rackHalfD - 0.014 * S;
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            markNamedPart(makeStrutBetween(
                `wing_arm_${tag}_${zTag}`,
                [0, 0, sz * wHalfD],
                [sgn * L.wingLen, 0, sz * wHalfD],
                L.rRail * 0.92, matFrame, { parent: wingOff, embed: 0.014 * S, radialSeg: 8 }
            ));
            const tip = makeMesh(`wing_tip_${tag}_${zTag}`, wingTipGeo, matRubber);
            tip.position.set(sgn * L.wingLen, 0, sz * wHalfD);
            wingOff.add(tip);
        }
        markNamedPart(makeStrutBetween(
            `wing_outer_bar_${tag}`,
            [sgn * L.wingLen, 0, -wHalfD],
            [sgn * L.wingLen, 0, wHalfD],
            L.rRail * 0.92, matFrame, { parent: wingOff, embed: 0.014 * S, radialSeg: 8 }
        ));

        // Wing drying rods (parallel to Z so clothes drape neatly across each wing)
        const wingRodCount = 4;
        for (let i = 0; i < wingRodCount; i++) {
            const xRod = sgn * (0.085 * S + (i / (wingRodCount - 1)) * (L.wingLen - 0.14 * S));
            makeStrutBetween(
                `wing_rod_${tag}_${i}`,
                [xRod, 0, -wHalfD],
                [xRod, 0, wHalfD],
                L.rRod, matSteel, { parent: wingOff, embed: 0.012 * S, radialSeg: 8 }
            );
        }
    }
    wingTipGeo.dispose(); dialGeo.dispose();

    // 5. Optional Cozy Laundry Props (Asymmetric Draped Towels + Wooden Clothespins)
    if (hasLaundry) {
        // Large plush bath towel draped over front-left center rods
        const towelW = L.centerW * 0.34;
        const towelDrop = 0.30 * S;
        const towelX = -L.centerHalfW * 0.34;
        const towelZ = -rodSpanZ * 0.5 + (4 / (centerRodCount - 1)) * rodSpanZ;

        const towelTop = markNamedPart(makeMesh(
            'laundry_bath_towel_arch',
            makeRoundedBox(towelW, 0.024 * S, 0.068 * S, 0.010 * S, 2, 2.2),
            matTowelA
        ));
        towelTop.position.set(towelX, L.deckY + 0.010 * S, towelZ);
        towelTop.rotation.y = (rand() - 0.5) * 0.04;
        animGroup.add(towelTop);

        const frontSheet = markNamedPart(makeMesh(
            'laundry_bath_towel_front',
            makeSubdividedSheet(towelW, towelDrop, 0.012 * S, {
                segX: 8, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 1.03,
                curveZ: 0.018 * S, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
            }),
            matTowelA
        ));
        frontSheet.position.set(towelX, L.deckY + 0.004 * S, towelZ + 0.022 * S);
        const backSheet = makeMesh(
            'laundry_bath_towel_back',
            makeSubdividedSheet(towelW, towelDrop * 0.86, 0.012 * S, {
                segX: 8, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 1.02,
                curveZ: -0.015 * S, pleatAmp: 0.007 * S, pleatCount: 3, centered: false
            }),
            matTowelA
        );
        backSheet.position.set(towelX, L.deckY + 0.004 * S, towelZ - 0.022 * S);

        const stripeBand = makeMesh(
            'laundry_bath_towel_stripe',
            makeRoundedBox(towelW + 0.006 * S, 0.028 * S, 0.016 * S, 0.004 * S, 1, 2.4),
            matStripe
        );
        stripeBand.position.set(towelX, L.deckY - towelDrop * 0.78, towelZ + 0.036 * S);
        animGroup.add(frontSheet, backSheet, stripeBand);

        // Secondary hand towel draped over right gull-wing (moves with wing_r_pivot!)
        const handW = 0.24 * S;
        const handDrop = 0.20 * S;
        const handX = -(0.085 * S + (2 / 3) * (L.wingLen - 0.14 * S));
        const wingROff = wingOffsets.r;

        const handArch = markNamedPart(makeMesh(
            'laundry_hand_towel_arch',
            makeRoundedBox(0.052 * S, 0.020 * S, handW, 0.008 * S, 2, 2.2),
            matTowelB
        ));
        handArch.position.set(handX, 0.009 * S, -0.02 * S);
        wingROff.add(handArch);

        const handOuter = makeMesh(
            'laundry_hand_towel_outer',
            makeSubdividedSheet(handW, handDrop, 0.010 * S, {
                segX: 6, segY: 6, curveZ: 0.014 * S, pleatAmp: 0.006 * S, pleatCount: 2, centered: false
            }),
            matTowelB
        );
        handOuter.rotation.y = -Math.PI * 0.5;
        handOuter.position.set(handX - 0.018 * S, 0.004 * S, -0.02 * S);

        const handInner = makeMesh(
            'laundry_hand_towel_inner',
            makeSubdividedSheet(handW, handDrop * 0.85, 0.010 * S, {
                segX: 6, segY: 6, curveZ: -0.012 * S, pleatAmp: 0.005 * S, pleatCount: 2, centered: false
            }),
            matTowelB
        );
        handInner.rotation.y = -Math.PI * 0.5;
        handInner.position.set(handX + 0.018 * S, 0.004 * S, -0.02 * S);
        wingROff.add(handOuter, handInner);

        // Chunky wooden clothespins clipped onto the towels
        const pegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.056 * S, 0.018 * S, 0.004 * S, 1, 2.4));
        const pegCoords = [
            { parent: animGroup, pos: [towelX - towelW * 0.36, L.deckY + 0.032 * S, towelZ], rot: [0, 0, 0.08] },
            { parent: animGroup, pos: [towelX + towelW * 0.36, L.deckY + 0.032 * S, towelZ], rot: [0, 0, -0.06] },
            { parent: wingROff, pos: [handX, 0.030 * S, -0.02 * S - handW * 0.34], rot: [0.06, Math.PI * 0.5, 0] },
            { parent: wingROff, pos: [handX, 0.030 * S, -0.02 * S + handW * 0.34], rot: [-0.05, Math.PI * 0.5, 0] }
        ];
        pegCoords.forEach((cfg, idx) => {
            const peg = markNamedPart(makeMesh(`laundry_clothespin_${idx}`, pegGeo, matWood));
            peg.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
            peg.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
            cfg.parent.add(peg);
        });
        pegGeo.dispose();
    }

    // 6. Standard Hardware Sockets & Analytical Physics Collider
    addSocket('tabletop_center', animGroup, [0, L.deckY + L.rRail, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.crossY + 0.032 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', wingOffsets.l, [L.wingLen * 0.5, L.rRail, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', wingOffsets.r, [-L.wingLen * 0.5, L.rRail, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_drying_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}