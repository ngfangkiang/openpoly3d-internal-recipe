// Asset: studio_camera_monopod | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Role: Pro Creator Studio Camera Monopod with Telescoping Carbon Shaft, Stabilizer Base & Articulated Head
// Rig: hinge_mechanism (2 prismatic_slide column stages + pan/tilt head pivots, zeroed rest pose)

export const meta = {
    id: 'studio_camera_monopod',
    name: 'Studio Camera Monopod',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['studio_support', 'telescoping_column', 'tilt_mount', 'camera_rig'],
    sceneTags: ['monopod', 'camera', 'studio', 'creator', 'photography', 'carbon_fiber', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carbon_pro', options: ['carbon_pro', 'titanium_cine', 'crimson_creator'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        headStyle: { type: 'select', group: 'structure', default: 'fluid_pan', options: ['fluid_pan', 'ball_head', 'direct_plate'] },
        hasStabilizerBase: { type: 'boolean', group: 'structure', default: true },
        extensionAmount: { type: 'number', group: 'state', default: 0.65, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro Fluid Studio', values: { colorway: 'carbon_pro', accentColor: '', headStyle: 'fluid_pan', hasStabilizerBase: true, extensionAmount: 0.65, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Travel Collapsed', values: { colorway: 'titanium_cine', accentColor: '', headStyle: 'direct_plate', hasStabilizerBase: false, extensionAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Full Cinema Reach', values: { colorway: 'crimson_creator', accentColor: '', headStyle: 'fluid_pan', hasStabilizerBase: true, extensionAmount: 1.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Set Tally', values: { colorway: 'carbon_pro', accentColor: '#00E5FF', headStyle: 'ball_head', hasStabilizerBase: true, extensionAmount: 0.50, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Run-and-Gun Ball', values: { colorway: 'titanium_cine', accentColor: '#FF9E2C', headStyle: 'ball_head', hasStabilizerBase: false, extensionAmount: 0.80, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['creator_studio_ring_light', 'studio_boom_mic_arm', 'cinema_camera_rig', 'foldable_studio_tripod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carbon_pro', 'titanium_cine', 'crimson_creator'], 'carbon_pro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const headStyle = pick(options.headStyle, ['fluid_pan', 'ball_head', 'direct_plate'], 'fluid_pan');
    const hasStabilizerBase = options.hasStabilizerBase !== undefined ? Boolean(options.hasStabilizerBase) : true;
    const extensionAmount = clamp(options.extensionAmount, 0.0, 1.0, 0.65);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, headStyle, hasStabilizerBase, extensionAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carbon_pro: { carbon: '#2E333B', body: '#3A414A', accent: '#E05A2B', grip: '#24282F', strap: '#353C47', chrome: '#C8D2DC', glow: '#00E5FF' },
        titanium_cine: { carbon: '#454D59', body: '#7A8594', accent: '#D4A24C', grip: '#2C313A', strap: '#485260', chrome: '#D6DFE8', glow: '#FF9E2C' },
        crimson_creator: { carbon: '#2B2E36', body: '#343A44', accent: '#C93B4B', grip: '#20242A', strap: '#8C2D39', chrome: '#C6D0DA', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.carbon_pro;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        footTopY: 0.085 * S,
        sec1TopY: 0.52 * S,
        midStroke: 0.32 * S,
        topStroke: 0.32 * S,
        midCollarY: 0.06 * S,
        gripBotY: 0.03 * S,
        gripTopY: 0.25 * S,
        deckTopY: 0.295 * S,
        rTube1: 0.024 * S,
        rTube2: 0.020 * S,
        rTube3: 0.0165 * S,
        rGrip: 0.027 * S,
        rDeck: 0.038 * S,
        rBall: 0.026 * S,
        stabSpreadR: 0.205 * S,
        stabHubY: 0.068 * S,
        headBaseY: 0.295 * S,
        mountTopLocalY: headStyle === 'fluid_pan' ? 0.068 * S : (headStyle === 'ball_head' ? 0.072 * S : 0.030 * S),
        smoothness: roleProfile.smoothness || 2.45
    });

    const matCarbon = makeMat('mat_monopod_carbon', 'primary_surface', {
        color: pal.carbon, roughness: 0.38, metalness: 0.14,
        microKind: 'carbon_weave', clearcoat: 0.32, clearcoatRoughness: 0.24
    });
    const matBody = makeMat('mat_monopod_body', 'secondary_trim', {
        color: pal.body, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matAccent = makeMat('mat_monopod_accent', 'metal_hardware', {
        color: pal.accent, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_monopod_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGrip = makeMat('mat_monopod_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_monopod_rubber', 'secondary_trim', {
        color: '#22262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matStrap = makeMat('mat_monopod_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_monopod_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_monopod_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E05A2B';
        ctx.fillRect(18, 22, 16, h - 44);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 44px sans-serif';
        ctx.fillText('OP-M1 PRO', 48, 72, w - 70);
        ctx.fillStyle = '#9BA7B4';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('CARBON STUDIO RIG', 48, 114, w - 70);
        ctx.fillStyle = '#00E5FF';
        for (let i = 0; i < 8; i++) {
            const x = 48 + i * 28;
            ctx.fillRect(x, 140, i % 2 === 0 ? 4 : 2, i % 2 === 0 ? 22 : 14);
        }
    }, { width: 384, height: 192, roughness: 0.34, metalness: 0.22, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carbon_pro;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_monopod_carbon) matByName.mat_monopod_carbon.color.set(p.carbon);
        if (matByName.mat_monopod_body) matByName.mat_monopod_body.color.set(p.body);
        if (matByName.mat_monopod_accent) matByName.mat_monopod_accent.color.set(p.accent);
        if (matByName.mat_monopod_grip) matByName.mat_monopod_grip.color.set(p.grip);
        if (matByName.mat_monopod_strap) matByName.mat_monopod_strap.color.set(p.strap);
        if (matByName.mat_monopod_chrome) matByName.mat_monopod_chrome.color.set(p.chrome);
        if (matByName.mat_monopod_glow) {
            matByName.mat_monopod_glow.color.set(g);
            setDayEmissive(matByName.mat_monopod_glow, g, 0.28);
            setNightEmissive(matByName.mat_monopod_glow, g, 1.45);
        }
    });

    // ---- 1. Base Foot & Stabilizer Assembly ----
    const footPadGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.032 * S, 0.008 * S], [0.030 * S, 0.022 * S],
        [0.024 * S, 0.034 * S], [0.020 * S, 0.044 * S], [0, 0.044 * S]
    ], 16);
    const footPad = markNamedPart(makeMesh('monopod_foot_pad', footPadGeo, matRubber));
    animGroup.add(footPad);
    footPadGeo.dispose();

    const baseHubGeo = makeLatheProfile([
        [0, 0.038 * S], [0.022 * S, 0.038 * S], [0.030 * S, 0.050 * S],
        [0.032 * S, 0.072 * S], [0.028 * S, 0.088 * S], [0.026 * S, 0.098 * S], [0, 0.098 * S]
    ], 16);
    const baseHub = markNamedPart(makeMesh('monopod_base_hub', baseHubGeo, matBody));
    animGroup.add(baseHub);
    baseHubGeo.dispose();

    const baseAccentRingGeo = makeLatheProfile([
        [0, 0.082 * S], [0.031 * S, 0.082 * S], [0.032 * S, 0.092 * S], [0.028 * S, 0.096 * S], [0, 0.096 * S]
    ], 16);
    const baseAccentRing = makeMesh('monopod_base_accent_ring', baseAccentRingGeo, matAccent);
    animGroup.add(baseAccentRing);
    baseAccentRingGeo.dispose();

    const tensionKnobGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.014 * S, 0.012 * S], [0.013 * S, 0.026 * S], [0.008 * S, 0.030 * S], [0, 0.030 * S]
    ], 12);
    const baseTensionKnob = makeMesh('monopod_base_tension_knob', tensionKnobGeo, matAccent);
    baseTensionKnob.rotation.z = Math.PI * 0.5;
    baseTensionKnob.position.set(-0.024 * S, 0.064 * S, 0);
    animGroup.add(baseTensionKnob);

    if (hasStabilizerBase) {
        const spiderCollarGeo = makeLatheProfile([
            [0, 0.052 * S], [0.038 * S, 0.052 * S], [0.042 * S, 0.064 * S],
            [0.040 * S, 0.078 * S], [0.033 * S, 0.084 * S], [0, 0.084 * S]
        ], 18);
        const spiderCollar = markNamedPart(makeMesh('stabilizer_spider_hub', spiderCollarGeo, matBody));
        animGroup.add(spiderCollar);
        spiderCollarGeo.dispose();

        const stabAngles = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2];
        const tipGeo = makeRoundedBox(0.038 * S, 0.020 * S, 0.052 * S, 0.008 * S, 2, L.smoothness);
        const lugGeo = makeRoundedBox(0.024 * S, 0.028 * S, 0.030 * S, 0.006 * S, 1, 2.4);
        const pinGeo = makeLatheProfile([[0, -0.016 * S], [0.0055 * S, -0.016 * S], [0.0055 * S, 0.016 * S], [0, 0.016 * S]], 8);

        for (let i = 0; i < 3; i++) {
            const ang = stabAngles[i];
            const dirX = Math.cos(ang);
            const dirZ = Math.sin(ang);
            const hubPt = [dirX * 0.036 * S, L.stabHubY, dirZ * 0.036 * S];
            const tipPt = [dirX * L.stabSpreadR, 0.012 * S, dirZ * L.stabSpreadR];

            const lug = makeMesh(`stabilizer_lug_${i + 1}`, lugGeo, matBody);
            lug.position.set(hubPt[0], L.stabHubY, hubPt[2]);
            lug.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(lug);

            const pin = makeMesh(`stabilizer_pin_${i + 1}`, pinGeo, matChrome);
            pin.position.set(dirX * 0.042 * S, L.stabHubY, dirZ * 0.042 * S);
            pin.rotation.set(0, -ang + Math.PI * 0.5, Math.PI * 0.5);
            animGroup.add(pin);

            makeStrutBetween(`stabilizer_leg_${i + 1}`, hubPt, tipPt, [0.012 * S, 0.0095 * S], matBody, {
                parent: animGroup, embed: 0.014 * S, radialSeg: 10
            });

            const footTip = markNamedPart(makeMesh(`stabilizer_foot_${i + 1}`, tipGeo, matRubber));
            footTip.position.set(tipPt[0], 0.010 * S, tipPt[2]);
            footTip.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(footTip);
        }
        tipGeo.dispose(); lugGeo.dispose(); pinGeo.dispose();
    } else {
        const heavyBootGeo = makeLatheProfile([
            [0, 0.014 * S], [0.035 * S, 0.014 * S], [0.038 * S, 0.032 * S],
            [0.034 * S, 0.052 * S], [0.026 * S, 0.060 * S], [0, 0.060 * S]
        ], 16);
        const heavyBoot = markNamedPart(makeMesh('monopod_compact_foot_collar', heavyBootGeo, matGrip));
        animGroup.add(heavyBoot);
        heavyBootGeo.dispose();
    }

    // ---- 2. Lower Outer Shaft & Flip-Lock Collar 1 ----
    const shaft1Geo = makeLatheProfile([
        [0, L.footTopY], [L.rTube1, L.footTopY], [L.rTube1, L.sec1TopY], [0, L.sec1TopY]
    ], 18);
    const shaft1 = markNamedPart(makeMesh('shaft_lower_tube', shaft1Geo, matCarbon));
    animGroup.add(shaft1);
    shaft1Geo.dispose();

    const buildFlipLockCollar = (prefix, parent, yPos, rOuter) => {
        const collarGeo = makeLatheProfile([
            [0, -0.026 * S], [rOuter + 0.004 * S, -0.026 * S], [rOuter + 0.007 * S, -0.016 * S],
            [rOuter + 0.007 * S, 0.016 * S], [rOuter + 0.003 * S, 0.024 * S], [0, 0.024 * S]
        ], 16);
        const collar = markNamedPart(makeMesh(`${prefix}_collar`, collarGeo, matBody));
        collar.position.set(0, yPos, 0);
        parent.add(collar);
        collarGeo.dispose();

        const trimGeo = makeLatheProfile([
            [0, 0.015 * S], [rOuter + 0.0082 * S, 0.015 * S], [rOuter + 0.0082 * S, 0.021 * S], [0, 0.021 * S]
        ], 16);
        const trim = makeMesh(`${prefix}_accent_band`, trimGeo, matAccent);
        trim.position.set(0, yPos, 0);
        parent.add(trim);
        trimGeo.dispose();

        const knuckle = makeMesh(`${prefix}_knuckle`, makeRoundedBox(0.018 * S, 0.036 * S, 0.022 * S, 0.005 * S, 1, 2.4), matBody);
        knuckle.position.set(rOuter + 0.008 * S, yPos, 0);
        parent.add(knuckle);

        const leverPts = [
            [-0.006 * S, -0.022 * S], [0.008 * S, -0.020 * S],
            [0.012 * S, 0.004 * S], [0.006 * S, 0.024 * S], [-0.006 * S, 0.022 * S]
        ];
        const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leverPts, 0.018 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
        const lever = makeMesh(`${prefix}_flip_lever`, leverGeo, matAccent);
        lever.position.set(rOuter + 0.018 * S, yPos - 0.002 * S, 0);
        parent.add(lever);

        const rearBolt = makeMesh(`${prefix}_rear_bolt`, makeRoundedBox(0.012 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.4), matChrome);
        rearBolt.position.set(0, yPos, -(rOuter + 0.006 * S));
        parent.add(rearBolt);
    };

    buildFlipLockCollar('lock_lower', animGroup, L.sec1TopY - 0.018 * S, L.rTube1);

    // Front Brand Spec Plate on Lower Shaft
    const badgePlate = makeMesh('shaft_brand_plate', makeRoundedBox(0.030 * S, 0.062 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBody);
    badgePlate.position.set(0, L.sec1TopY - 0.14 * S, L.rTube1 + 0.001 * S);
    animGroup.add(badgePlate);
    mountSurfaceDecal('shaft_brand_decal', badgePlate, matBadgeDecal, [0.024 * S, 0.050 * S], {
        face: '+z', surfaceOffset: 0.0025 * S, parent: animGroup
    });

    // ---- 3. Mid Telescoping Column (Prismatic Slide Stage 1) ----
    const midPivot = markNamedPart(mountPivotAtLocal('column_mid_pivot', animGroup, [0, L.sec1TopY, 0], {
        role: 'telescoping_mid', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.midStroke] }, defaultOpenRatio: extensionAmount
    }));
    const midOff = makeOffsetGroup(midPivot, 'column_mid_offset', { pos: [0, extensionAmount * L.midStroke, 0] });

    const shaft2Geo = makeLatheProfile([
        [0, -0.38 * S], [L.rTube2, -0.38 * S], [L.rTube2, L.midCollarY], [0, L.midCollarY]
    ], 18);
    const shaft2 = markNamedPart(makeMesh('shaft_mid_tube', shaft2Geo, matCarbon));
    midOff.add(shaft2);
    shaft2Geo.dispose();

    buildFlipLockCollar('lock_mid', midOff, L.midCollarY - 0.016 * S, L.rTube2);

    // ---- 4. Upper Telescoping Column, Grip & Wrist Lanyard (Prismatic Slide Stage 2) ----
    const topPivot = markNamedPart(mountPivotAtLocal('column_top_pivot', midOff, [0, L.midCollarY, 0], {
        role: 'telescoping_top', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.topStroke] }, defaultOpenRatio: extensionAmount
    }));
    const topOff = makeOffsetGroup(topPivot, 'column_top_offset', { pos: [0, extensionAmount * L.topStroke, 0] });

    const shaft3Geo = makeLatheProfile([
        [0, -0.42 * S], [L.rTube3, -0.42 * S], [L.rTube3, L.deckTopY - 0.01 * S], [0, L.deckTopY - 0.01 * S]
    ], 16);
    const shaft3 = markNamedPart(makeMesh('shaft_top_tube', shaft3Geo, matCarbon));
    topOff.add(shaft3);
    shaft3Geo.dispose();

    // Sculpted Foam Grip Sleeve
    const gripGeo = makeLatheProfile([
        [0, L.gripBotY], [L.rGrip * 0.88, L.gripBotY], [L.rGrip, L.gripBotY + 0.02 * S],
        [L.rGrip * 0.96, L.gripBotY + 0.06 * S], [L.rGrip * 1.02, L.gripBotY + 0.11 * S],
        [L.rGrip * 0.97, L.gripBotY + 0.16 * S], [L.rGrip, L.gripTopY - 0.018 * S],
        [L.rGrip * 0.88, L.gripTopY], [0, L.gripTopY]
    ], 18);
    const gripMesh = markNamedPart(makeMesh('monopod_foam_grip', gripGeo, matGrip));
    topOff.add(gripMesh);
    gripGeo.dispose();

    const gripRingBotGeo = makeLatheProfile([
        [0, L.gripBotY - 0.012 * S], [L.rGrip * 0.94, L.gripBotY - 0.012 * S],
        [L.rGrip * 0.98, L.gripBotY + 0.004 * S], [0, L.gripBotY + 0.004 * S]
    ], 16);
    const gripRingBot = makeMesh('grip_collar_bottom', gripRingBotGeo, matBody);
    topOff.add(gripRingBot);
    gripRingBotGeo.dispose();

    const gripRingTopGeo = makeLatheProfile([
        [0, L.gripTopY - 0.004 * S], [L.rGrip * 1.04, L.gripTopY - 0.004 * S],
        [L.rGrip * 1.08, L.gripTopY + 0.018 * S], [L.rDeck, L.deckTopY - 0.012 * S],
        [L.rDeck, L.deckTopY], [0, L.deckTopY]
    ], 18);
    const topDeck = markNamedPart(makeMesh('monopod_top_mount_deck', gripRingTopGeo, matBody));
    topOff.add(topDeck);
    gripRingTopGeo.dispose();

    // Localized Emissive Status Ring under Top Deck
    const statusRingGeo = makeLatheProfile([
        [0, L.deckTopY - 0.018 * S], [L.rDeck + 0.0018 * S, L.deckTopY - 0.018 * S],
        [L.rDeck + 0.0018 * S, L.deckTopY - 0.012 * S], [0, L.deckTopY - 0.012 * S]
    ], 18);
    const statusRing = makeMesh('monopod_status_led_ring', statusRingGeo, matGlow, false);
    topOff.add(statusRing);
    statusRingGeo.dispose();

    // Side 1/4" Accessory Boss (+X)
    const accBossGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.012 * S], [0, 0.012 * S]], 10);
    const accBoss = makeMesh('monopod_accessory_boss', accBossGeo, matChrome);
    accBoss.rotation.z = -Math.PI * 0.5;
    accBoss.position.set(L.rGrip * 0.98, L.gripTopY + 0.010 * S, 0);
    topOff.add(accBoss);
    accBossGeo.dispose();

    // Asymmetric Wrist Lanyard Strap (-X / +Z Side)
    const lanyardLug = makeMesh('lanyard_d_ring_lug', makeRoundedBox(0.014 * S, 0.014 * S, 0.018 * S, 0.003 * S, 1, 2.4), matChrome);
    lanyardLug.position.set(-(L.rGrip * 0.98), L.gripTopY + 0.006 * S, 0.010 * S);
    topOff.add(lanyardLug);

    const strapPts = [
        [-(L.rGrip + 0.004 * S), L.gripTopY + 0.004 * S, 0.010 * S],
        [-(L.rGrip + 0.042 * S), L.gripTopY - 0.045 * S, 0.032 * S],
        [-(L.rGrip + 0.056 * S), L.gripTopY - 0.135 * S, 0.022 * S],
        [-(L.rGrip + 0.032 * S), L.gripTopY - 0.165 * S, -0.018 * S],
        [-(L.rGrip + 0.018 * S), L.gripTopY - 0.085 * S, -0.020 * S],
        [-(L.rGrip + 0.004 * S), L.gripTopY + 0.002 * S, 0.006 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.0065 * S, 24, 8, { profile: 'strap', aspect: 0.35, normalHint: [0, 0, 1] });
    const strapMesh = markNamedPart(makeMesh('monopod_wrist_lanyard', strapGeo, matStrap));
    topOff.add(strapMesh);

    const strapBead = makeMesh('lanyard_cord_lock', makeRoundedBox(0.016 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.4), matAccent);
    strapBead.position.set(-(L.rGrip + 0.028 * S), L.gripTopY - 0.042 * S, 0.010 * S);
    topOff.add(strapBead);

    // ---- 5. Articulated Camera Head (Pan Pivot -> Tilt Pivot) ----
    const headPanPivot = markNamedPart(mountPivotAtLocal('head_pan_pivot', topOff, [0, L.headBaseY, 0], {
        role: 'head_pan', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    }));

    const panBaseGeo = makeLatheProfile([
        [0, -0.006 * S], [L.rDeck * 0.94, -0.006 * S], [L.rDeck * 0.96, 0.018 * S],
        [L.rDeck * 0.88, 0.024 * S], [0, 0.024 * S]
    ], 18);
    const panBase = markNamedPart(makeMesh('head_pan_base', panBaseGeo, matBody));
    headPanPivot.add(panBase);
    panBaseGeo.dispose();

    const panKnob = makeMesh('head_pan_lock_knob', tensionKnobGeo, matAccent);
    panKnob.rotation.x = -Math.PI * 0.5;
    panKnob.position.set(0, 0.010 * S, -(L.rDeck * 0.88));
    headPanPivot.add(panKnob);

    let headTiltPivot = null;
    let tiltOff = null;

    if (headStyle === 'fluid_pan') {
        const cradleBody = markNamedPart(makeMesh('fluid_head_cradle', makeRoundedBox(0.072 * S, 0.056 * S, 0.068 * S, 0.012 * S, 2, L.smoothness), matBody));
        cradleBody.position.set(0, 0.044 * S, 0);
        headPanPivot.add(cradleBody);

        const dragDialGeo = makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.022 * S, 0.010 * S], [0.020 * S, 0.022 * S], [0.014 * S, 0.026 * S], [0, 0.026 * S]
        ], 14);
        const dragDial = makeMesh('fluid_drag_dial', dragDialGeo, matAccent);
        dragDial.rotation.z = -Math.PI * 0.5;
        dragDial.position.set(0.032 * S, 0.046 * S, 0);
        headPanPivot.add(dragDial);
        dragDialGeo.dispose();

        headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', headPanPivot, [0, 0.062 * S, 0], {
            role: 'head_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-75, 85] }, defaultOpenRatio: extensionAmount
        }));
        tiltOff = makeOffsetGroup(headTiltPivot, 'head_tilt_offset', { rot: [-0.12 * extensionAmount, 0, 0] });

        const qrClamp = markNamedPart(makeMesh('qr_clamp_receiver', makeRecessedPanel(0.076 * S, 0.022 * S, 0.088 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' }), matBody));
        qrClamp.position.set(0, 0.028 * S, 0);
        tiltOff.add(qrClamp);

        const qrPlate = markNamedPart(makeMesh('qr_camera_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.014 * S, 0.078 * S, 0.004 * S, 2, 2.5)), matAccent));
        qrPlate.position.set(0, 0.044 * S, 0);
        tiltOff.add(qrPlate);

        for (const sx of [-1, 1]) {
            const pad = makeMesh(`qr_antislip_pad_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.010 * S, 0.005 * S, 0.066 * S, 0.002 * S, 1, 2.5), matRubber);
            pad.position.set(sx * 0.016 * S, 0.051 * S, 0);
            tiltOff.add(pad);
        }

        const screwGeo = makeLatheProfile([[0, 0], [0.0055 * S, 0], [0.0055 * S, 0.016 * S], [0.004 * S, 0.018 * S], [0, 0.018 * S]], 10);
        const mountScrew = makeMesh('qr_mount_screw', screwGeo, matChrome);
        mountScrew.position.set(0, 0.050 * S, 0);
        tiltOff.add(mountScrew);
        screwGeo.dispose();

        const qrKnob = makeMesh('qr_release_knob', tensionKnobGeo, matChrome);
        qrKnob.rotation.z = Math.PI * 0.5;
        qrKnob.position.set(-0.036 * S, 0.028 * S, 0.016 * S);
        tiltOff.add(qrKnob);

        const bubbleVial = makeMesh('head_bubble_level', makeRoundedBox(0.018 * S, 0.008 * S, 0.003 * S, 1, 2.4), matGlow, false);
        bubbleVial.position.set(0, 0.038 * S, -0.042 * S);
        tiltOff.add(bubbleVial);

        // Pro Pan Bar Handle extending aft-left (-X, -Z)
        const rosette = makeMesh('pan_bar_rosette', makeRoundedBox(0.020 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.4), matChrome);
        rosette.position.set(-0.038 * S, 0.006 * S, -0.022 * S);
        tiltOff.add(rosette);

        const barEnd = [-0.072 * S, -0.22 * S];
        makeStrutBetween('pan_bar_arm', [-0.042 * S, 0.006 * S, -0.024 * S], barEnd, 0.0075 * S, matChrome, {
            parent: tiltOff, embed: 0.012 * S, radialSeg: 10
        });
        const barGripGeo = makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.014 * S, 0.02 * S], [0.013 * S, 0.11 * S], [0.010 * S, 0.125 * S], [0, 0.125 * S]
        ], 12);
        const barGrip = markNamedPart(makeMesh('pan_bar_handle_grip', barGripGeo, matGrip));
        barGrip.position.set(barEnd[0], barEnd[1], barEnd[2]);
        barGrip.rotation.set(-Math.PI * 0.5 + 0.36, -0.14, 0);
        tiltOff.add(barGrip);
        barGripGeo.dispose();

    } else if (headStyle === 'ball_head') {
        const cupGeo = makeLatheProfile([
            [0, 0.020 * S], [0.035 * S, 0.020 * S], [0.037 * S, 0.044 * S],
            [0.032 * S, 0.062 * S], [0.024 * S, 0.064 * S], [0, 0.064 * S]
        ], 18);
        const cupMesh = markNamedPart(makeMesh('ball_head_housing', cupGeo, matBody));
        headPanPivot.add(cupMesh);
        cupGeo.dispose();

        const mainKnob = makeMesh('ball_main_lock_knob', tensionKnobGeo, matAccent);
        mainKnob.rotation.z = -Math.PI * 0.5;
        mainKnob.position.set(0.032 * S, 0.044 * S, 0);
        headPanPivot.add(mainKnob);

        headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', headPanPivot, [0, 0.064 * S, 0], {
            role: 'ball_joint_tilt', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 90], z: [-45, 45] }, defaultOpenRatio: extensionAmount
        }));
        tiltOff = makeOffsetGroup(headTiltPivot, 'head_tilt_offset', { rot: [-0.10 * extensionAmount, 0, 0.06 * extensionAmount] });

        const ballSphere = markNamedPart(makeMesh('ball_head_sphere', new THREE.SphereGeometry(L.rBall, 16, 12), matChrome));
        tiltOff.add(ballSphere);

        const stemGeo = makeLatheProfile([[0, 0.016 * S], [0.010 * S, 0.016 * S], [0.012 * S, 0.042 * S], [0, 0.042 * S]], 12);
        const stem = makeMesh('ball_head_stem', stemGeo, matChrome);
        tiltOff.add(stem);
        stemGeo.dispose();

        const qrClamp = markNamedPart(makeMesh('qr_clamp_receiver', makeRecessedPanel(0.066 * S, 0.018 * S, 0.066 * S, 0.010 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' }), matBody));
        qrClamp.position.set(0, 0.044 * S, 0);
        tiltOff.add(qrClamp);

        const qrPlate = markNamedPart(makeMesh('qr_camera_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.012 * S, 0.056 * S, 0.004 * S, 2, 2.5)), matAccent));
        qrPlate.position.set(0, 0.058 * S, 0);
        tiltOff.add(qrPlate);

        const screwGeo = makeLatheProfile([[0, 0], [0.0055 * S, 0], [0.0055 * S, 0.014 * S], [0, 0.014 * S]], 10);
        const mountScrew = makeMesh('qr_mount_screw', screwGeo, matChrome);
        mountScrew.position.set(0, 0.063 * S, 0);
        tiltOff.add(mountScrew);
        screwGeo.dispose();

        const bubbleVial = makeMesh('head_bubble_level', makeRoundedBox(0.016 * S, 0.007 * S, 0.007 * S, 0.003 * S, 1, 2.4), matGlow, false);
        bubbleVial.position.set(0, 0.052 * S, -0.032 * S);
        tiltOff.add(bubbleVial);

    } else {
        headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', headPanPivot, [0, 0.024 * S, 0], {
            role: 'direct_plate_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-15, 15] }, defaultOpenRatio: 0
        }));
        tiltOff = makeOffsetGroup(headTiltPivot, 'head_tilt_offset', { rot: [0, 0, 0] });

        const discGeo = makeLatheProfile([
            [0, 0], [L.rDeck * 0.92, 0], [L.rDeck * 1.02, 0.008 * S],
            [L.rDeck * 1.02, 0.018 * S], [L.rDeck * 0.96, 0.022 * S], [0, 0.022 * S]
        ], 18);
        const disc = markNamedPart(makeMesh('direct_mount_disc', discGeo, matAccent));
        tiltOff.add(disc);
        discGeo.dispose();

        const padGeo = makeLatheProfile([[0, 0.020 * S], [L.rDeck * 0.84, 0.020 * S], [L.rDeck * 0.84, 0.026 * S], [0, 0.026 * S]], 16);
        const topPad = makeMesh('direct_mount_rubber_pad', padGeo, matRubber);
        tiltOff.add(topPad);
        padGeo.dispose();

        const screwGeo = makeLatheProfile([[0, 0.024 * S], [0.006 * S, 0.024 * S], [0.006 * S, 0.040 * S], [0.004 * S, 0.042 * S], [0, 0.042 * S]], 10);
        const mountScrew = makeMesh('direct_mount_screw', screwGeo, matChrome);
        tiltOff.add(mountScrew);
        screwGeo.dispose();

        const bubbleVial = makeMesh('head_bubble_level', makeRoundedBox(0.014 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4), matGlow, false);
        bubbleVial.position.set(0, 0.020 * S, -(L.rDeck * 0.88));
        tiltOff.add(bubbleVial);
    }

    tensionKnobGeo.dispose();

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('top_stack', tiltOff, [0, L.mountTopLocalY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tabletop_center', tiltOff, [0, L.mountTopLocalY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', topOff, [L.rGrip + 0.012 * S, L.gripTopY + 0.010 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider([footPad, baseHub], { name: 'col_monopod_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([shaft1, midPivot], { name: 'col_monopod_column', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'prop' });
    addAutoCollider(headPanPivot, { name: 'col_monopod_head', type: 'box', parentNode: headPanPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}