// Asset: gym_squat_rack | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy-duty 4-post power squat rack with oak/rubber lifting platform, sliding J-hook barbell carriage,
// safety spotter bars, multi-grip pull-up arch, optional Olympic barbell/plates, rear storage horns, and LED rep console.

export const meta = {
    id: 'gym_squat_rack',
    name: 'Power Squat Rack',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['fitness_station', 'adjustable_barbell_rack', 'pullup_bar'],
    sceneTags: ['gym', 'fitness', 'squat_rack', 'power_rack', 'barbell', 'weights', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pro_crimson', options: ['pro_crimson', 'stealth_volt', 'olympic_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.24, min: 1.10, max: 1.42, step: 0.08 },
        platePairs: { type: 'integer', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        hasWeightStorage: { type: 'boolean', group: 'structure', default: true },
        liftAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Pro Crimson Power Rack', values: { colorway: 'pro_crimson', accentColor: '', widthSpan: 1.24, platePairs: 2, hasWeightStorage: true, liftAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Open Frame', values: { colorway: 'stealth_volt', accentColor: '', widthSpan: 1.10, platePairs: 0, hasWeightStorage: false, liftAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Max-Load Olympic Station', values: { colorway: 'olympic_cobalt', accentColor: '', widthSpan: 1.42, platePairs: 3, hasWeightStorage: true, liftAmount: 0.6, nightMode: false } },
        night_or_state: { label: 'Night Studio Session', values: { colorway: 'pro_crimson', accentColor: '#00E5FF', widthSpan: 1.32, platePairs: 2, hasWeightStorage: true, liftAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Minimalist Squat Cage', values: { colorway: 'olympic_cobalt', accentColor: '#FF9E2C', widthSpan: 1.24, platePairs: 1, hasWeightStorage: false, liftAmount: 0.2, nightMode: false } }
    },
    relatedAssets: ['gym_adjustable_bench', 'gym_dumbbell_rack', 'gym_kettlebell_set', 'gym_rowing_machine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pro_crimson', 'stealth_volt', 'olympic_cobalt'], 'pro_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.10, 1.42, 1.24);
    const platePairs = clampInt(options.platePairs, 0, 3, 2);
    const hasWeightStorage = options.hasWeightStorage !== undefined ? Boolean(options.hasWeightStorage) : true;
    const liftAmount = clamp(options.liftAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, widthSpan, platePairs, hasWeightStorage, liftAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pro_crimson: { frame: '#2B3038', trim: '#C93B4B', steel: '#B8C4D0', rubber: '#262A30', wood: '#B6895B', plateA: '#C93B4B', plateB: '#2F6FD6', plateC: '#D4A24C', glow: '#FF4D5E' },
        stealth_volt: { frame: '#23272E', trim: '#D4A24C', steel: '#AEB9C6', rubber: '#1F2227', wood: '#9C6B3F', plateA: '#D4A24C', plateB: '#3B8C5A', plateC: '#525964', glow: '#B8FF2E' },
        olympic_cobalt: { frame: '#2F3846', trim: '#2F6FD6', steel: '#C2CDD8', rubber: '#252930', wood: '#C9A172', plateA: '#2F6FD6', plateB: '#C93B4B', plateC: '#3B8C5A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.pro_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rackW: widthSpan,
        rackH: 2.18,
        rackD: 1.24,
        platW: widthSpan + 0.48,
        platD: 1.56,
        platH: 0.036,
        oakW: widthSpan - 0.16,
        oakD: 1.38,
        postW: 0.078,
        halfX: widthSpan * 0.5 - 0.039,
        frontZ: 0.54,
        rearZ: -0.54,
        baseRailY: 0.036 + 0.044,
        topRailY: 2.18 - 0.044,
        spotterY: 0.78,
        jhookBaseY: 1.26,
        liftStroke: 0.34,
        barSpan: widthSpan + 0.88,
        rBar: 0.017,
        rSleeve: 0.027,
        rPlateLarge: 0.225,
        rPlateMed: 0.195,
        rPlateSmall: 0.165,
        rBolt: 0.0085,
        rPeg: 0.023,
        rGrip: 0.019,
        rKnob: 0.028,
        smooth: roleProfile.smoothness || 2.55,
        platePairs,
        hasWeightStorage
    });

    const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.68, microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_rack_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.36, metalness: 0.28, hdrMetalness: 0.58, microKind: 'metal'
    });
    const matSteel = makeMat('mat_rack_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matOak = makeMat('mat_rack_oak', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matPlateA = makeMat('mat_plate_a', 'secondary_trim', {
        color: pal.plateA, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matPlateB = makeMat('mat_plate_b', 'secondary_trim', {
        color: pal.plateB, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matPlateC = makeMat('mat_plate_c', 'secondary_trim', {
        color: pal.plateC, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matConsoleDecal = makeCanvasDecal('mat_rack_console_ui', (ctx, w, h) => {
        ctx.fillStyle = '#11161D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#8FA0B5';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('POWER STATION PRO', 28, 52, w - 56);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 58px monospace';
        const loadKg = L.platePairs > 0 ? `${20 + L.platePairs * 40} KG` : 'OPEN';
        ctx.fillText(loadKg, 28, 126, w * 0.52);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'right';
        ctx.fillText('01:30', w - 28, 120, w * 0.36);
        ctx.fillStyle = '#2A3340';
        ctx.fillRect(28, 152, w - 56, 22);
        ctx.fillStyle = glowHex;
        ctx.fillRect(28, 152, (w - 56) * (0.35 + L.platePairs * 0.2), 22);
    }, {
        width: 512, height: 204, roughness: 0.16, metalness: 0.05, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.25,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
    });

    const matBackBadgeDecal = makeCanvasDecal('mat_rack_back_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#E6EDF5';
        ctx.font = 'bold 56px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRO SERIES 4000', w * 0.5, h * 0.5, w - 48);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.22, transparent: false });

    const matScaleDecal = makeCanvasDecal('mat_rack_scale_marks', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E6EDF5';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < 12; i++) {
            const y = h - 42 - i * ((h - 84) / 11);
            ctx.fillStyle = '#181C22';
            ctx.beginPath();
            ctx.arc(w * 0.34, y, 12, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#B8C4D0';
            ctx.lineWidth = 3;
            ctx.stroke();
            ctx.fillStyle = '#DCE4EE';
            ctx.fillText(String(i + 1).padStart(2, '0'), w * 0.72, y, w * 0.42);
        }
    }, { width: 128, height: 512, roughness: 0.45, metalness: 0.15, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pro_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
        if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
        if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.steel);
        if (matByName.mat_rack_oak) matByName.mat_rack_oak.color.set(p.wood);
        if (matByName.mat_plate_a) matByName.mat_plate_a.color.set(p.plateA);
        if (matByName.mat_plate_b) matByName.mat_plate_b.color.set(p.plateB);
        if (matByName.mat_plate_c) matByName.mat_plate_c.color.set(p.plateC);
        if (matByName.mat_rack_glow) {
            matByName.mat_rack_glow.color.set(g);
            setDayEmissive(matByName.mat_rack_glow, g, 0.28);
            setNightEmissive(matByName.mat_rack_glow, g, 1.55);
        }
    });

    // 1. Lifting Platform (Rubber Border + Raised Oak Center Deck)
    const platBase = markNamedPart(makeMesh('rack_platform_rubber', makeRoundedBox(L.platW, L.platH, L.platD, 0.012, 2, L.smooth), matRubber));
    platBase.position.set(0, L.platH * 0.5, 0);
    const oakDeck = markNamedPart(makeMesh('rack_platform_oak', makeRoundedBox(L.oakW, 0.012, L.oakD, 0.005, 1, 2.6), matOak));
    oakDeck.position.set(0, L.platH + 0.003, 0.02);
    const platEdgeTrim = makeMesh('rack_platform_front_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.platW + 0.014, 0.018, 0.024, 0.006, 1, 2.5)), matTrim);
    platEdgeTrim.position.set(0, 0.018, L.platD * 0.5 + 0.004);
    animGroup.add(platBase, oakDeck, platEdgeTrim);

    // 2. Four Upright Posts, Base Feet, Side/Rear Rails & Gussets
    const uprightH = L.rackH - L.platH;
    const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, uprightH, L.postW, 0.012, 2, L.smooth));
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.068, 0.028, L.postW + 0.068, 0.008, 2, 2.5));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014, 6);
    const capGeo = makeRoundedBox(L.postW + 0.008, 0.018, L.postW + 0.008, 0.005, 1, 2.6);

    const colLeft = [];
    const colRight = [];
    const colTop = [];
    const frontUprights = {};

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const px = sx * L.halfX;
        const sideArr = sx > 0 ? colLeft : colRight;

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const pz = sz > 0 ? L.frontZ : L.rearZ;
            const post = markNamedPart(makeMesh(`rack_upright_${sTag}${zTag}`, uprightGeo, matFrame));
            post.position.set(px, L.platH + uprightH * 0.5 - 0.006, pz);
            const foot = makeMesh(`rack_foot_${sTag}${zTag}`, footGeo, matTrim);
            foot.position.set(px, L.platH + 0.012, pz);
            const cap = makeMesh(`rack_top_cap_${sTag}${zTag}`, capGeo, matRubber);
            cap.position.set(px, L.rackH + 0.004, pz);
            animGroup.add(post, foot, cap);
            sideArr.push(post, foot);

            if (sz > 0) {
                frontUprights[sTag] = post;
                mountSurfaceDecal(`rack_scale_${sTag}`, post, matScaleDecal, [L.postW * 0.72, 1.12], {
                    face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.06]
                });
            }

            for (const bx of [-1, 1]) {
                const bolt = makeMesh(`rack_foot_bolt_${sTag}${zTag}_${bx > 0 ? 'a' : 'b'}`, boltGeo, matSteel);
                bolt.position.set(px + bx * 0.048, L.platH + 0.026, pz + sz * 0.046);
                animGroup.add(bolt);
            }
        }

        const baseRail = markNamedPart(makeMesh(`rack_base_rail_${sTag}`, makeRoundedBox(L.postW * 0.88, 0.072, L.frontZ - L.rearZ, 0.010, 2, L.smooth), matFrame));
        baseRail.position.set(px, L.baseRailY, 0);
        const topRail = markNamedPart(makeMesh(`rack_top_rail_${sTag}`, makeRoundedBox(L.postW * 0.88, 0.076, L.frontZ - L.rearZ, 0.010, 2, L.smooth), matFrame));
        topRail.position.set(px, L.topRailY, 0);
        animGroup.add(baseRail, topRail);
        sideArr.push(baseRail, topRail);
    }

    // Rear lower & upper crossbeams + recessed rear nameplate
    const rearLowerBeam = markNamedPart(makeMesh('rack_rear_lower_beam', makeRoundedBox(L.halfX * 2, 0.072, L.postW * 0.88, 0.010, 2, L.smooth), matFrame));
    rearLowerBeam.position.set(0, L.baseRailY, L.rearZ);
    const rearUpperBeam = markNamedPart(makeMesh('rack_rear_upper_beam', makeRoundedBox(L.halfX * 2, 0.088, L.postW * 0.92, 0.010, 2, L.smooth), matFrame));
    rearUpperBeam.position.set(0, L.topRailY, L.rearZ);
    const rearBadgeHost = markNamedPart(makeMesh('rack_rear_badge_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW * 0.56, 0.125, 0.024, 0.008, 2, 2.5)), matTrim));
    rearBadgeHost.position.set(0, L.topRailY - 0.02, L.rearZ - L.postW * 0.5 - 0.008);
    animGroup.add(rearLowerBeam, rearUpperBeam, rearBadgeHost);
    colTop.push(rearUpperBeam);
    mountSurfaceDecal('rack_rear_badge_decal', rearBadgeHost, matBackBadgeDecal, [L.rackW * 0.50, 0.105], {
        face: '-z', surfaceOffset: 0.0045
    });

    // Corner triangular bolted gussets (front/rear + side)
    const gussetGeoZ = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, 0], [0.16, 0], [0, -0.16]], 0.018, 0.004, { axis: 'z', cornerRadius: 0.014, bevelSegments: 2 }));
    const gussetGeoX = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, 0], [0.15, 0], [0, -0.15]], 0.018, 0.004, { axis: 'x', cornerRadius: 0.014, bevelSegments: 2 }));
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const px = sx * L.halfX;
        const gRear = makeMesh(`rack_gusset_rear_${sTag}`, gussetGeoZ, matTrim);
        gRear.position.set(px - sx * 0.032, L.topRailY - 0.030, L.rearZ);
        if (sx > 0) gRear.rotation.y = Math.PI;
        const gSideTopF = makeMesh(`rack_gusset_side_tf_${sTag}`, gussetGeoX, matTrim);
        gSideTopF.position.set(px, L.topRailY - 0.030, L.frontZ - 0.032);
        gSideTopF.rotation.y = Math.PI;
        const gSideTopB = makeMesh(`rack_gusset_side_tb_${sTag}`, gussetGeoX, matTrim);
        gSideTopB.position.set(px, L.topRailY - 0.030, L.rearZ + 0.032);
        animGroup.add(gRear, gSideTopF, gSideTopB);
    }

    // 3. Front Multi-Grip Pull-Up Arch + Rep-Counter Console
    const frontTopBeam = markNamedPart(makeMesh('rack_front_top_beam', makeRoundedBox(L.halfX * 2, 0.072, 0.068, 0.010, 2, L.smooth), matFrame));
    frontTopBeam.position.set(0, L.topRailY, L.frontZ);
    animGroup.add(frontTopBeam);
    colTop.push(frontTopBeam);

    const pullupY = L.topRailY - 0.012;
    const pullupZ = L.frontZ + 0.145;
    makeStrutBetween('rack_pullup_arm_l', [L.halfX * 0.72, pullupY, L.frontZ + 0.01], [L.halfX * 0.72, pullupY + 0.04, pullupZ], L.rGrip, matFrame, { parent: animGroup, embed: 0.018 });
    makeStrutBetween('rack_pullup_arm_r', [-L.halfX * 0.72, pullupY, L.frontZ + 0.01], [-L.halfX * 0.72, pullupY + 0.04, pullupZ], L.rGrip, matFrame, { parent: animGroup, embed: 0.018 });
    makeStrutBetween('rack_pullup_main_bar', [-L.halfX * 0.78, pullupY + 0.04, pullupZ], [L.halfX * 0.78, pullupY + 0.04, pullupZ], L.rGrip, matSteel, { parent: animGroup, embed: 0.014 });

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const gx = sx * 0.24;
        makeStrutBetween(`rack_pullup_neutral_${sTag}`, [gx, pullupY + 0.04, pullupZ - 0.01], [gx, pullupY + 0.04, pullupZ + 0.125], L.rGrip * 0.92, matRubber, { parent: animGroup, embed: 0.012 });
        const gripSleeve = makeMesh(`rack_pullup_grip_${sTag}`, new THREE.CylinderGeometry(L.rGrip * 1.18, L.rGrip * 1.18, 0.17, lodSeg(12, 8)), matRubber);
        gripSleeve.rotation.z = Math.PI * 0.5;
        gripSleeve.position.set(sx * (L.halfX * 0.54), pullupY + 0.04, pullupZ);
        animGroup.add(gripSleeve);
    }

    // Smart Rep-Counter Console (Recessed bezel + glowing accent strip + 512px display)
    const consoleW = 0.34, consoleH = 0.14, consoleD = 0.046;
    const consoleY = L.topRailY + 0.095;
    const consoleBezel = markNamedPart(makeMesh('rack_console_bezel', makeRecessedPanel(consoleW, consoleH, consoleD, 0.018, 0.014, 0.006, { upAxis: '+z' }), matFrame));
    consoleBezel.position.set(0, consoleY, L.frontZ);
    const consoleMount = makeMesh('rack_console_neck', makeRoundedBox(0.14, 0.044, 0.036, 0.006, 1, 2.5), matTrim);
    consoleMount.position.set(0, L.topRailY + 0.034, L.frontZ);
    const consoleScreen = makeMesh('rack_console_screen', makeRoundedBox(consoleW - 0.042, consoleH - 0.042, 0.012, 0.003, 1, 2.6), matRubber);
    consoleScreen.position.set(0, consoleY, L.frontZ + consoleD * 0.5 - 0.012);
    const ledStrip = makeMesh('rack_console_led_strip', makeRoundedBox(L.rackW * 0.54, 0.012, 0.012, 0.004, 1, 2.6), matGlow, false);
    ledStrip.position.set(0, L.topRailY - 0.040, L.frontZ + 0.022);
    animGroup.add(consoleBezel, consoleMount, consoleScreen, ledStrip);
    colTop.push(consoleBezel);
    mountSurfaceDecal('rack_console_decal', consoleScreen, matConsoleDecal, [consoleW - 0.048, consoleH - 0.048], {
        face: '+z', surfaceOffset: 0.0045
    });

    // 4. Safety Spotter Bars (Front-to-Rear Pin-Pipes + Protective Liners + Lock Knobs)
    const knobGeo = makeLatheProfile([[0, 0], [L.rKnob, 0], [L.rKnob, 0.026], [L.rKnob * 0.62, 0.032], [0, 0.032]], lodSeg(12, 8));
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const px = sx * L.halfX;
        const spotter = markNamedPart(makeMesh(`rack_spotter_bar_${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.058, 0.056, L.frontZ - L.rearZ + 0.14, 0.010, 2, 2.5)), matTrim));
        spotter.position.set(px, L.spotterY, 0);
        const spotterPad = makeMesh(`rack_spotter_pad_${sTag}`, makeRoundedBox(0.046, 0.012, L.frontZ - L.rearZ - 0.08, 0.004, 1, 2.6), matRubber);
        spotterPad.position.set(px, L.spotterY + 0.030, 0);
        const lockKnob = makeMesh(`rack_spotter_knob_${sTag}`, knobGeo, matSteel);
        lockKnob.rotation.x = Math.PI * 0.5;
        lockKnob.position.set(px, L.spotterY, L.frontZ + L.postW * 0.5 + 0.028);
        animGroup.add(spotter, spotterPad, lockKnob);
    }

    // 5. Adjustable J-Hook Carriage (Zeroed Prismatic Slide Pivot) + Optional Olympic Barbell & Plates
    const jhookPivot = markNamedPart(mountPivotAtLocal('jhook_carriage_pivot', animGroup, [0, L.jhookBaseY, L.frontZ], {
        role: 'barbell_height_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.liftStroke] }, defaultOpenRatio: liftAmount
    }));
    const jhookOff = makeOffsetGroup(jhookPivot, 'jhook_slide_offset', { pos: [0, liftAmount * L.liftStroke, 0] });

    const jhookProfile = makeBeveledExtrude([
        [-0.048, -0.095], [0.048, -0.095], [0.048, -0.045],
        [0.122, -0.045], [0.122, 0.032], [0.094, 0.032],
        [0.094, -0.016], [0.048, -0.016], [0.048, 0.075], [-0.048, 0.075]
    ], 0.092, 0.005, { axis: 'x', cornerRadius: 0.008, bevelSegments: 2 });

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const px = sx * L.halfX;
        const jhook = markNamedPart(makeMesh(`rack_jhook_${sTag}`, jhookProfile, matTrim));
        jhook.position.set(px, 0, 0);
        const liner = makeMesh(`rack_jhook_liner_${sTag}`, makeRoundedBox(0.068, 0.014, 0.056, 0.004, 1, 2.6), matRubber);
        liner.position.set(px, -0.012, 0.072);
        const pin = makeMesh(`rack_jhook_pin_${sTag}`, knobGeo, matSteel);
        pin.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        pin.position.set(px + sx * 0.044, 0.025, 0);
        jhookOff.add(jhook, liner, pin);
    }

    const plateProfileLarge = makeLatheProfile([
        [0, 0], [L.rPlateLarge - 0.012, 0], [L.rPlateLarge, 0.008],
        [L.rPlateLarge, 0.038], [L.rPlateLarge - 0.012, 0.046], [0, 0.046]
    ], lodSeg(18, 12));
    const plateProfileMed = makeLatheProfile([
        [0, 0], [L.rPlateMed - 0.010, 0], [L.rPlateMed, 0.007],
        [L.rPlateMed, 0.031], [L.rPlateMed - 0.010, 0.038], [0, 0.038]
    ], lodSeg(18, 12));
    const plateProfileSmall = makeLatheProfile([
        [0, 0], [L.rPlateSmall - 0.009, 0], [L.rPlateSmall, 0.006],
        [L.rPlateSmall, 0.026], [L.rPlateSmall - 0.009, 0.032], [0, 0.032]
    ], lodSeg(16, 10));
    const hubRingGeo = makeLatheProfile([
        [0, 0], [0.054, 0], [0.054, 0.052], [0, 0.052]
    ], lodSeg(14, 10));

    if (L.platePairs > 0) {
        const barY = 0.012;
        const barZ = 0.072;
        const innerSpan = L.rackW + 0.14;
        const sleeveLen = 0.36;
        const shaft = markNamedPart(makeMesh('barbell_shaft', new THREE.CylinderGeometry(L.rBar, L.rBar, innerSpan, lodSeg(14, 10)), matSteel));
        shaft.rotation.z = Math.PI * 0.5;
        shaft.position.set(0, barY, barZ);
        jhookOff.add(shaft);

        for (const sx of [-1, 1]) {
            const sTag = sx > 0 ? 'l' : 'r';
            const collarX = sx * (innerSpan * 0.5);
            const collar = makeMesh(`barbell_collar_${sTag}`, new THREE.CylinderGeometry(L.rSleeve * 1.38, L.rSleeve * 1.38, 0.032, lodSeg(14, 10)), matSteel);
            collar.rotation.z = Math.PI * 0.5;
            collar.position.set(collarX, barY, barZ);

            const sleeve = makeMesh(`barbell_sleeve_${sTag}`, new THREE.CylinderGeometry(L.rSleeve, L.rSleeve, sleeveLen, lodSeg(14, 10)), matSteel);
            sleeve.rotation.z = Math.PI * 0.5;
            sleeve.position.set(collarX + sx * (sleeveLen * 0.5 + 0.012), barY, barZ);
            jhookOff.add(collar, sleeve);

            const plateConfigs = [
                { geo: plateProfileLarge, mat: matPlateA, thick: 0.046 },
                { geo: plateProfileMed, mat: matPlateB, thick: 0.038 },
                { geo: plateProfileSmall, mat: matPlateC, thick: 0.032 }
            ];
            let cursor = collarX + sx * 0.024;
            for (let i = 0; i < L.platePairs; i++) {
                const cfg = plateConfigs[i];
                const plate = markNamedPart(makeMesh(`barbell_plate_${sTag}_${i + 1}`, cfg.geo, cfg.mat));
                plate.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                plate.position.set(cursor, barY, barZ);
                const hub = makeMesh(`barbell_plate_hub_${sTag}_${i + 1}`, hubRingGeo, matSteel);
                hub.rotation.z = plate.rotation.z;
                hub.position.set(cursor - sx * 0.003, barY, barZ);
                jhookOff.add(plate, hub);
                cursor += sx * (cfg.thick + 0.006);
            }
            const lockClip = makeMesh(`barbell_clip_${sTag}`, makeRoundedBox(0.028, 0.072, 0.072, 0.008, 1, 2.5), matTrim);
            lockClip.position.set(cursor + sx * 0.016, barY, barZ);
            jhookOff.add(lockClip);
        }
    }

    // 6. Optional Rear Weight-Plate Storage Horns + Spare Plates + Asymmetric Bar Tube & Band Pegs
    if (L.hasWeightStorage) {
        const pegLen = 0.24;
        const pegHeights = [0.46, 0.94];
        for (const sx of [-1, 1]) {
            const sTag = sx > 0 ? 'l' : 'r';
            const baseX = sx * (L.halfX + L.postW * 0.45);
            for (let pi = 0; pi < pegHeights.length; pi++) {
                const py = pegHeights[pi];
                const peg = markNamedPart(makeMesh(`rack_storage_peg_${sTag}_${pi + 1}`, new THREE.CylinderGeometry(L.rPeg, L.rPeg, pegLen, lodSeg(12, 8)), matSteel));
                peg.rotation.z = Math.PI * 0.5;
                peg.position.set(baseX + sx * (pegLen * 0.5), py, L.rearZ);
                const bumperStop = makeMesh(`rack_storage_stop_${sTag}_${pi + 1}`, new THREE.CylinderGeometry(L.rPeg * 1.55, L.rPeg * 1.55, 0.022, lodSeg(12, 8)), matRubber);
                bumperStop.rotation.z = Math.PI * 0.5;
                bumperStop.position.set(baseX + sx * 0.014, py, L.rearZ);
                const sparePlate = makeMesh(`rack_spare_plate_${sTag}_${pi + 1}`, pi === 0 ? plateProfileLarge : plateProfileMed, pi === 0 ? matPlateA : matPlateB);
                sparePlate.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                sparePlate.position.set(baseX + sx * 0.032, py, L.rearZ);
                animGroup.add(peg, bumperStop, sparePlate);
            }
            const bandPeg = makeMesh(`rack_band_peg_${sTag}`, new THREE.CylinderGeometry(0.014, 0.014, 0.14, 8), matSteel);
            bandPeg.rotation.z = Math.PI * 0.5;
            bandPeg.position.set(baseX + sx * 0.065, L.baseRailY, 0.06);
            animGroup.add(bandPeg);
        }
        // Asymmetric rear-right vertical barbell storage sleeve
        const barHolder = markNamedPart(makeMesh('rack_vertical_bar_holder', new THREE.CylinderGeometry(0.036, 0.042, 0.24, lodSeg(12, 8)), matFrame));
        barHolder.position.set(-L.halfX + 0.12, L.platH + 0.12, L.rearZ - 0.09);
        const barHolderRim = makeMesh('rack_vertical_bar_rim', new THREE.CylinderGeometry(0.040, 0.040, 0.018, lodSeg(12, 8)), matTrim);
        barHolderRim.position.set(-L.halfX + 0.12, L.platH + 0.24, L.rearZ - 0.09);
        animGroup.add(barHolder, barHolderRim);
    }

    // Dispose shared geometries
    uprightGeo.dispose(); footGeo.dispose(); boltGeo.dispose(); capGeo.dispose();
    gussetGeoZ.dispose(); gussetGeoX.dispose(); knobGeo.dispose(); jhookProfile.dispose();
    plateProfileLarge.dispose(); plateProfileMed.dispose(); plateProfileSmall.dispose(); hubRingGeo.dispose();

    // 7. Standard Sockets & Walk-Through Analytical Colliders
    addSocket('interior_socket', animGroup, [0, L.platH + 0.01, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', jhookOff, [0, 0.012, 0.072], [0, 0, 0], { accepts: ['tool', 'prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.rackH, L.frontZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([platBase, oakDeck], { name: 'col_rack_platform', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(colLeft, { name: 'col_rack_frame_l', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(colRight, { name: 'col_rack_frame_r', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(colTop, { name: 'col_rack_top_bridge', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}