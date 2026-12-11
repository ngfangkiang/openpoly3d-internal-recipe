// Asset: power_squat_cage | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Industrial-grade Olympic power squat cage with sliding barbell J-cup carriage, pull-up rig, weight storage, and optional bench.
// Archetype: ergonomic_furniture | RigClass: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'power_squat_cage',
    name: 'Power Squat Cage',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['squat_rack', 'olympic_barbell', 'pullup_bar', 'weight_bench', 'plate_storage'],
    sceneTags: ['gym', 'fitness', 'squat_cage', 'power_rack', 'barbell', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pro_crimson', options: ['pro_crimson', 'stealth_volt', 'titanium_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cageWidth: { type: 'number', group: 'proportion', default: 1.24, min: 1.10, max: 1.42, step: 0.08 },
        platePairs: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasWeightBench: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.45, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Pro Crimson Power Cage',
            values: { colorway: 'pro_crimson', accentColor: '', cageWidth: 1.24, platePairs: 2, hasWeightBench: true, openAmount: 0.45, nightMode: false }
        },
        compact_min: {
            label: 'Compact Home Rack',
            values: { colorway: 'titanium_cobalt', accentColor: '', cageWidth: 1.10, platePairs: 1, hasWeightBench: false, openAmount: 0.15, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Competition Rig',
            values: { colorway: 'stealth_volt', accentColor: '', cageWidth: 1.42, platePairs: 3, hasWeightBench: true, openAmount: 0.85, nightMode: false }
        },
        night_or_state: {
            label: 'Night Gym Session',
            values: { colorway: 'stealth_volt', accentColor: '#00E5FF', cageWidth: 1.24, platePairs: 3, hasWeightBench: false, openAmount: 0.60, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Squat Station',
            values: { colorway: 'titanium_cobalt', accentColor: '#FF9E2C', cageWidth: 1.34, platePairs: 2, hasWeightBench: false, openAmount: 0.30, nightMode: false }
        }
    },
    relatedAssets: ['adjustable_dumbbell_rack', 'olympic_incline_bench', 'commercial_treadmill', 'kettlebell_storage_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pro_crimson', 'stealth_volt', 'titanium_cobalt'], 'pro_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cageWidth = clamp(options.cageWidth, 1.10, 1.42, 1.24);
    const platePairs = clampInt(options.platePairs, 1, 3, 2);
    const hasWeightBench = options.hasWeightBench !== undefined ? Boolean(options.hasWeightBench) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, cageWidth, platePairs, hasWeightBench, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pro_crimson: { frame: '#2B303A', accent: '#C93B4B', wood: '#A6784B', bench: '#262B34', plate: '#C93B4B', glow: '#FF5252' },
        stealth_volt: { frame: '#22262E', accent: '#D9A726', wood: '#8B6239', bench: '#1F232A', plate: '#D9A726', glow: '#B8FF2C' },
        titanium_cobalt: { frame: '#485260', accent: '#2F6FD6', wood: '#B88D5E', bench: '#2C3440', plate: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.pro_crimson;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = 1.0;
    const smooth = roleProfile.smoothness || 2.55;
    const weather = roleProfile.weatheringPreset || 'subtle';

    const L = strictLayout({
        S,
        cageW: cageWidth * S,
        halfW: cageWidth * 0.5 * S,
        cageD: 1.16 * S,
        halfD: 0.58 * S,
        cageH: 2.18 * S,
        postW: 0.082 * S,
        railH: 0.082 * S,
        railW: 0.094 * S,
        railD: 1.46 * S,
        deckH: 0.026 * S,
        safetyY: 0.78 * S,
        barBaseY: 1.04 * S,
        barStroke: 0.54 * S,
        barLen: Math.max(2.04, cageWidth + 0.80) * S,
        rBar: 0.016 * S,
        rSleeve: 0.026 * S,
        rPlateMax: 0.225 * S,
        plateThick: 0.046 * S,
        rGrip: 0.018 * S,
        rPeg: 0.024 * S,
        benchSeatY: 0.45 * S
    });

    const matFrame = makeMat('mat_cage_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86, weathering: weather, microKind: 'metal'
    });
    const matAccent = makeMat('mat_cage_accent', 'secondary_trim', {
        color: accentHex, roughness: 0.32, metalness: 0.46, hdrMetalness: 0.78, weathering: weather
    });
    const matChrome = makeMat('mat_cage_chrome', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_cage_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_cage_rubber', 'secondary_trim', {
        color: '#20242B', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matWood = makeMat('mat_platform_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matBench = makeMat('mat_bench_leather', 'cloth_accent', {
        color: pal.bench, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matPlateRing = makeMat('mat_plate_ring', 'secondary_trim', {
        color: pal.plate, roughness: 0.44, metalness: 0.08, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_console_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_console_screen', (ctx, w, h) => {
        ctx.fillStyle = '#11161F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3A4659';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('POWER CAGE', w * 0.5, 72, w - 48);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 76px monospace';
        ctx.fillText('00:45', w * 0.5, 164, w - 48);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('MAX LOAD 450 KG', w * 0.5, 222, w - 48);
    }, {
        width: 512, height: 256, roughness: 0.16, metalness: 0.05, transparent: false,
        dayEmissive: '#4488AA', dayEmissiveIntensity: 0.22,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85
    });

    const matRulerDecal = makeCanvasDecal('mat_upright_ruler', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1A1E26';
        ctx.fillRect(28, 0, w - 56, h);
        for (let i = 0; i < 16; i++) {
            const cy = 24 + i * 30;
            ctx.fillStyle = '#0B0D11';
            ctx.beginPath();
            ctx.arc(w * 0.5, cy, 9, 0, Math.PI * 2);
            ctx.fill();
            if (i % 2 === 0) {
                ctx.fillStyle = '#D8E2EC';
                ctx.font = 'bold 16px monospace';
                ctx.textAlign = 'right';
                ctx.fillText(String(18 - i), w * 0.5 - 14, cy + 5, 36);
            }
        }
    }, { width: 128, height: 512, roughness: 0.55, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pro_crimson;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cage_frame) matByName.mat_cage_frame.color.set(p.frame);
        if (matByName.mat_cage_accent) matByName.mat_cage_accent.color.set(aHex);
        if (matByName.mat_platform_wood) matByName.mat_platform_wood.color.set(p.wood);
        if (matByName.mat_bench_leather) matByName.mat_bench_leather.color.set(p.bench);
        if (matByName.mat_plate_ring) matByName.mat_plate_ring.color.set(aHex);
        if (matByName.mat_console_glow) {
            matByName.mat_console_glow.color.set(gHex);
            setDayEmissive(matByName.mat_console_glow, gHex, 0.25);
            setNightEmissive(matByName.mat_console_glow, gHex, 1.45);
        }
        if (matByName.mat_console_screen) {
            setDayEmissive(matByName.mat_console_screen, '#4488AA', 0.22);
            setNightEmissive(matByName.mat_console_screen, gHex, 0.85);
        }
    });

    // --- 1. Floor Platform & Base Rails ---
    const deckMat = markNamedPart(makeMesh(
        'platform_rubber_deck',
        makeRoundedBox(L.cageW + 0.18 * S, L.deckH, L.railD - 0.06 * S, 0.008 * S, 1, 2.6),
        matRubber
    ));
    deckMat.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(deckMat);

    const woodStrip = markNamedPart(makeMesh(
        'platform_oak_inlay',
        makeRoundedBox(L.cageW * 0.62, 0.008 * S, L.railD - 0.14 * S, 0.003 * S, 1, 2.6),
        matWood
    ));
    woodStrip.position.set(0, L.deckH + 0.003 * S, 0);
    animGroup.add(woodStrip);

    const baseRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.railD, 0.012 * S, 2, smooth));
    const footPadGeo = makeRoundedBox(L.railW + 0.024 * S, 0.024 * S, 0.13 * S, 0.008 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.012 * S], [0.008 * S, 0.018 * S], [0, 0.018 * S]], 8);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`base_rail_${sideTag}`, baseRailGeo, matFrame));
        rail.position.set(sx * L.halfW, L.railH * 0.5 + 0.004 * S, 0);
        animGroup.add(rail);

        for (const sz of [-1, 1]) {
            const ft = makeMesh(`base_foot_${sideTag}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
            ft.position.set(sx * L.halfW, 0.012 * S, sz * (L.railD * 0.5 - 0.06 * S));
            animGroup.add(ft);

            const bolt = makeMesh(`base_bolt_${sideTag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * L.halfW, L.railH + 0.002 * S, sz * (L.railD * 0.5 - 0.08 * S));
            animGroup.add(bolt);
        }
    }
    baseRailGeo.dispose();
    footPadGeo.dispose();

    const rearCrossTie = markNamedPart(makeMesh(
        'base_rear_cross_tie',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cageW - L.railW + 0.04 * S, L.railH * 0.88, 0.084 * S, 0.010 * S, 2, smooth)),
        matFrame
    ));
    rearCrossTie.position.set(0, L.railH * 0.44 + 0.006 * S, -L.halfD);
    animGroup.add(rearCrossTie);

    // --- 2. Four Heavy Uprights, Gussets & Top Beams ---
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.cageH - L.railH * 0.4, L.postW, 0.012 * S, 2, smooth));
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0], [0.17 * S, 0], [0, 0.17 * S]], 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
    ));

    let frontPostL = null;
    let frontPostR = null;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * L.halfW;
            const pz = sz * L.halfD;
            const post = markNamedPart(makeMesh(`upright_post_${tag}`, postGeo, matFrame));
            post.position.set(px, L.railH * 0.4 + (L.cageH - L.railH * 0.4) * 0.5, pz);
            animGroup.add(post);
            if (sz > 0) {
                if (sx > 0) frontPostL = post;
                else frontPostR = post;
            }

            // Upper inward corner gusset plate
            const gUp = makeMesh(`gusset_upper_${tag}`, gussetGeo, matAccent);
            gUp.position.set(px - sx * (L.postW * 0.5 - 0.012 * S), L.cageH - L.postW - 0.01 * S, pz);
            gUp.rotation.set(Math.PI, sx > 0 ? Math.PI : 0, 0);
            animGroup.add(gUp);

            // Lower side-brace gusset along Z
            const gLow = makeMesh(`gusset_lower_${tag}`, gussetGeo, matAccent);
            gLow.position.set(px, L.railH - 0.008 * S, pz - sz * (L.postW * 0.5 - 0.012 * S));
            gLow.rotation.set(0, sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, 0);
            animGroup.add(gLow);
        }
    }
    postGeo.dispose();
    gussetGeo.dispose();

    if (frontPostL) {
        mountSurfaceDecal('upright_ruler_l', frontPostL, matRulerDecal, [L.postW * 0.72, 1.32 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.02 * S]
        });
    }
    if (frontPostR) {
        mountSurfaceDecal('upright_ruler_r', frontPostR, matRulerDecal, [L.postW * 0.72, 1.32 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.02 * S]
        });
    }

    const topSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 0.94, L.postW * 0.92, L.cageD + L.postW * 0.4, 0.010 * S, 2, smooth));
    for (const sx of [-1, 1]) {
        const beam = markNamedPart(makeMesh(`top_side_beam_${sx > 0 ? 'l' : 'r'}`, topSideGeo, matFrame));
        beam.position.set(sx * L.halfW, L.cageH - L.postW * 0.46, 0);
        animGroup.add(beam);
    }
    topSideGeo.dispose();

    const topRearBeam = markNamedPart(makeMesh(
        'top_rear_crossbeam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cageW + L.postW * 0.5, L.postW * 1.15, L.postW * 0.96, 0.010 * S, 2, smooth)),
        matFrame
    ));
    topRearBeam.position.set(0, L.cageH - L.postW * 0.56, -L.halfD);
    animGroup.add(topRearBeam);

    // Rear 3/4 architectural detail: recessed nameplate bay on -Z
    const rearBadgeBay = makeMesh(
        'rear_spec_panel',
        makeRecessedPanel(L.cageW * 0.58, 0.14 * S, 0.036 * S, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' }),
        matAccent
    );
    rearBadgeBay.position.set(0, L.cageH - 0.18 * S, -L.halfD - L.postW * 0.5 - 0.006 * S);
    animGroup.add(rearBadgeBay);

    // Front top header + digital rep console
    const topFrontHeader = markNamedPart(makeMesh(
        'top_front_header',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cageW + L.postW * 0.5, 0.12 * S, L.postW * 0.92, 0.010 * S, 2, smooth)),
        matFrame
    ));
    topFrontHeader.position.set(0, L.cageH - 0.06 * S, L.halfD);
    animGroup.add(topFrontHeader);

    const consoleBezel = markNamedPart(makeMesh(
        'console_housing',
        makeRecessedPanel(0.36 * S, 0.17 * S, 0.048 * S, 0.018 * S, 0.022 * S, 0.006 * S, { upAxis: '+z' }),
        matFrame
    ));
    mountOnBounds(consoleBezel, topFrontHeader, '+z', 0.006 * S, [0, 0.02 * S, 0], animGroup);
    mountSurfaceDecal('console_screen_decal', consoleBezel, matScreenDecal, [0.30 * S, 0.125 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.020 * S, surfaceOffset: 0.004 * S
    });

    const ledStripGeo = makeRoundedBox(0.018 * S, 0.13 * S, 0.016 * S, 0.005 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const led = makeMesh(`console_led_${sx > 0 ? 'l' : 'r'}`, ledStripGeo, matGlow, false);
        led.position.set(sx * 0.21 * S, L.cageH - 0.04 * S, L.halfD + L.postW * 0.46 + 0.016 * S);
        animGroup.add(led);
    }
    ledStripGeo.dispose();

    // --- 3. Multi-Grip Pull-Up Bar Assembly ---
    const pullupY = L.cageH - 0.18 * S;
    const pullupZ = L.halfD + 0.11 * S;
    makeStrutBetween('pullup_bracket_l', [L.halfW, L.cageH - 0.09 * S, L.halfD], [L.halfW - 0.05 * S, pullupY, pullupZ], 0.022 * S, matAccent, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('pullup_bracket_r', [-L.halfW, L.cageH - 0.09 * S, L.halfD], [-L.halfW + 0.05 * S, pullupY, pullupZ], 0.022 * S, matAccent, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('pullup_main_bar', [-L.halfW + 0.03 * S, pullupY, pullupZ], [L.halfW - 0.03 * S, pullupY, pullupZ], L.rGrip, matChrome, { parent: animGroup, embed: 0.012 * S });

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`pullup_neutral_grip_${tag}`, [sx * 0.24 * S, pullupY, pullupZ], [sx * 0.28 * S, pullupY - 0.03 * S, pullupZ + 0.16 * S], L.rGrip * 1.15, matRubber, { parent: animGroup, embed: 0.010 * S });
        const cap = makeMesh(`pullup_cap_${tag}`, boltGeo, matBrass);
        cap.rotation.x = Math.PI * 0.5;
        cap.position.set(sx * 0.28 * S, pullupY - 0.03 * S, pullupZ + 0.16 * S);
        animGroup.add(cap);
    }

    // --- 4. Mid-Height Safety Spotter Bars ---
    const spotterBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.064 * S, L.cageD + 0.14 * S, 0.010 * S, 2, smooth));
    const spotterPadGeo = makeRoundedBox(0.052 * S, 0.016 * S, L.cageD - 0.10 * S, 0.005 * S, 1, 2.5);
    const lockPinGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.032 * S], [0.012 * S, 0.032 * S], [0.012 * S, 0.065 * S], [0, 0.065 * S]], 10);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sBar = markNamedPart(makeMesh(`safety_spotter_${tag}`, spotterBarGeo, matFrame));
        sBar.position.set(sx * (L.halfW - L.postW * 0.5 - 0.022 * S), L.safetyY, 0);
        const sPad = makeMesh(`safety_wear_pad_${tag}`, spotterPadGeo, matRubber);
        sPad.position.set(sx * (L.halfW - L.postW * 0.5 - 0.022 * S), L.safetyY + 0.036 * S, 0);
        const sPin = makeMesh(`safety_lock_pin_${tag}`, lockPinGeo, matAccent);
        sPin.rotation.x = Math.PI * 0.5;
        sPin.position.set(sx * L.halfW, L.safetyY, L.halfD + L.postW * 0.45);
        animGroup.add(sBar, sPad, sPin);
    }
    spotterBarGeo.dispose();
    spotterPadGeo.dispose();

    // --- 5. Prismatic Sliding Barbell & J-Cup Carriage ---
    const barbellPivot = markNamedPart(mountPivotAtLocal('barbell_slide_pivot', animGroup, [0, L.barBaseY, L.halfD + 0.072 * S], {
        role: 'barbell_rack_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.barStroke] }, defaultOpenRatio: openAmount
    }));
    const barbellOff = makeOffsetGroup(barbellPivot, 'barbell_slide_offset', { pos: [0, openAmount * L.barStroke, 0] });

    const jCupGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, 0.14 * S, 0.14 * S, 0.010 * S, 2, smooth));
    const jLipGeo = makeRoundedBox(L.postW + 0.012 * S, 0.065 * S, 0.026 * S, 0.008 * S, 1, 2.5);
    const jPadGeo = makeRoundedBox(L.postW + 0.008 * S, 0.024 * S, 0.068 * S, 0.006 * S, 1, 2.4);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const jBody = markNamedPart(makeMesh(`jcup_hook_${tag}`, jCupGeo, matAccent));
        jBody.position.set(sx * L.halfW, -0.028 * S, -0.048 * S);
        const jLip = makeMesh(`jcup_lip_${tag}`, jLipGeo, matAccent);
        jLip.position.set(sx * L.halfW, -0.012 * S, 0.032 * S);
        const jPad = makeMesh(`jcup_pad_${tag}`, jPadGeo, matRubber);
        jPad.position.set(sx * L.halfW, -0.022 * S, -0.002 * S);
        barbellOff.add(jBody, jLip, jPad);
    }
    jCupGeo.dispose();
    jLipGeo.dispose();
    jPadGeo.dispose();

    // Olympic Barbell Shaft & Sleeves
    const halfBar = L.barLen * 0.5;
    const sleeveStart = L.halfW + 0.10 * S;
    const barbellGeo = makeLatheProfile([
        [0, -halfBar],
        [L.rSleeve, -halfBar],
        [L.rSleeve, -sleeveStart - 0.025 * S],
        [L.rSleeve * 1.48, -sleeveStart - 0.025 * S],
        [L.rSleeve * 1.48, -sleeveStart],
        [L.rBar, -sleeveStart],
        [L.rBar, sleeveStart],
        [L.rSleeve * 1.48, sleeveStart],
        [L.rSleeve * 1.48, sleeveStart + 0.025 * S],
        [L.rSleeve, sleeveStart + 0.025 * S],
        [L.rSleeve, halfBar],
        [0, halfBar]
    ], 14);
    const barbellMesh = markNamedPart(makeMesh('olympic_barbell_shaft', barbellGeo, matChrome));
    barbellMesh.rotation.z = -Math.PI * 0.5;
    barbellOff.add(barbellMesh);
    barbellGeo.dispose();

    // Bumper Weight Plates (1..3 pairs per side)
    const plateRadii = [L.rPlateMax, L.rPlateMax * 0.88, L.rPlateMax * 0.76];
    const plateHubGeo = makeLatheProfile([
        [0, -0.026 * S], [L.rSleeve * 1.75, -0.026 * S], [L.rSleeve * 1.75, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rSleeve * 1.55, -0.022 * S], [L.rSleeve * 1.65, -0.010 * S],
        [L.rSleeve * 1.65, 0.010 * S], [L.rSleeve * 1.55, 0.022 * S], [0, 0.022 * S]
    ], 12);

    for (let pIdx = 0; pIdx < platePairs; pIdx++) {
        const rP = plateRadii[pIdx] || L.rPlateMax * 0.72;
        const tHalf = L.plateThick * 0.5;
        const pGeo = makeLatheProfile([
            [0, -tHalf * 0.75],
            [rP * 0.62, -tHalf * 0.75],
            [rP * 0.76, -tHalf],
            [rP * 0.94, -tHalf],
            [rP, -tHalf * 0.72],
            [rP, tHalf * 0.72],
            [rP * 0.94, tHalf],
            [rP * 0.76, tHalf],
            [rP * 0.62, tHalf * 0.75],
            [0, tHalf * 0.75]
        ], 18);
        const pMat = pIdx === 0 ? matPlateRing : matRubber;
        const xOff = sleeveStart + 0.032 * S + pIdx * (L.plateThick + 0.008 * S) + tHalf;
        for (const sx of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${pIdx + 1}`;
            const plate = markNamedPart(makeMesh(`bumper_plate_${tag}`, pGeo, pMat));
            plate.rotation.z = -Math.PI * 0.5;
            plate.position.set(sx * xOff, 0, 0);
            const hub = makeMesh(`bumper_hub_${tag}`, plateHubGeo, matChrome);
            hub.rotation.z = -Math.PI * 0.5;
            hub.position.set(sx * xOff, 0, 0);
            barbellOff.add(plate, hub);
        }
        pGeo.dispose();
    }
    const collarX = sleeveStart + 0.038 * S + platePairs * (L.plateThick + 0.008 * S) + 0.024 * S;
    for (const sx of [-1, 1]) {
        const collar = makeMesh(`barbell_collar_${sx > 0 ? 'l' : 'r'}`, collarGeo, matBrass);
        collar.rotation.z = -Math.PI * 0.5;
        collar.position.set(sx * collarX, 0, 0);
        barbellOff.add(collar);
    }
    plateHubGeo.dispose();
    collarGeo.dispose();

    // --- 6. Rear Weight-Plate Storage Horns & Spare Plates ---
    const pegGeo = makeLatheProfile([
        [0, 0], [L.rPeg * 1.45, 0], [L.rPeg * 1.45, 0.024 * S],
        [L.rPeg, 0.024 * S], [L.rPeg, 0.24 * S], [L.rPeg * 0.78, 0.255 * S], [0, 0.255 * S]
    ], 12);
    const sparePlateGeo = makeLatheProfile([
        [0, -0.020 * S], [0.16 * S, -0.020 * S], [0.175 * S, -0.012 * S],
        [0.175 * S, 0.012 * S], [0.16 * S, 0.020 * S], [0, 0.020 * S]
    ], 16);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        for (const [idx, py] of [0.54 * S, 1.04 * S].entries()) {
            const peg = markNamedPart(makeMesh(`storage_peg_${sideTag}_${idx + 1}`, pegGeo, matChrome));
            peg.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            peg.position.set(sx * (L.halfW + L.postW * 0.42), py, -L.halfD);
            animGroup.add(peg);

            const spare = makeMesh(`spare_plate_${sideTag}_${idx + 1}`, sparePlateGeo, idx === 0 ? matRubber : matPlateRing);
            spare.rotation.z = -Math.PI * 0.5;
            spare.position.set(sx * (L.halfW + L.postW * 0.42 + 0.068 * S), py, -L.halfD);
            animGroup.add(spare);
        }
    }
    pegGeo.dispose();
    sparePlateGeo.dispose();

    // Rear vertical barbell storage sleeve (asymmetric focal detail on back-left)
    const rearBarTubeGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.34 * S], [0.028 * S, 0.35 * S], [0, 0.35 * S]
    ], 12);
    const rearBarTube = makeMesh('rear_bar_storage_tube', rearBarTubeGeo, matFrame);
    rearBarTube.position.set(L.halfW - 0.14 * S, L.railH * 0.5, -L.halfD - 0.072 * S);
    animGroup.add(rearBarTube);
    rearBarTubeGeo.dispose();

    // --- 7. Articulated Landmine Lever Arm (Hinge Mechanism) ---
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.halfW - 0.055 * S, 0.20 * S, -L.halfD + 0.06 * S], {
        role: 'landmine_lever', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-65, 0] }, defaultOpenRatio: openAmount
    }));
    const leverAngle = -(0.22 + openAmount * 0.55);
    const leverOff = makeOffsetGroup(leverPivot, 'lever_angle_offset', { rot: [leverAngle, 0, 0] });

    const swivelCollar = makeMesh('landmine_swivel_collar', makeRoundedBox(0.068 * S, 0.068 * S, 0.076 * S, 0.010 * S, 1, 2.5), matBrass);
    const leverTubeGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.44 * S], [0.020 * S, 0.46 * S], [0, 0.46 * S]], 12);
    const leverTube = markNamedPart(makeMesh('landmine_arm_tube', leverTubeGeo, matFrame));
    leverTube.rotation.x = Math.PI * 0.5;
    leverTube.position.set(0, 0, 0.02 * S);
    const leverHandle = makeMesh('landmine_grip_handle', makeRoundedBox(0.16 * S, 0.032 * S, 0.032 * S, 0.012 * S, 1, 2.5), matRubber);
    leverHandle.position.set(0, 0, 0.45 * S);
    leverOff.add(swivelCollar, leverTube, leverHandle);
    leverTubeGeo.dispose();

    // --- 8. Optional Detachable Olympic Weight Bench ---
    if (hasWeightBench) {
        const bZ = 0.08 * S;
        const padThick = 0.074 * S;
        const spineY = L.benchSeatY - padThick - 0.036 * S;

        const benchSpine = markNamedPart(makeMesh(
            'bench_spine_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.074 * S, 1.12 * S, 0.010 * S, 2, smooth)),
            matFrame
        ));
        benchSpine.position.set(0, spineY, bZ);
        animGroup.add(benchSpine);

        const benchFootGeo = makeRoundedBox(0.46 * S, 0.056 * S, 0.068 * S, 0.010 * S, 2, smooth);
        const benchLegGeo = makeRoundedBox(0.068 * S, spineY - L.deckH + 0.02 * S, 0.068 * S, 0.010 * S, 2, smooth);
        for (const [idx, fz] of [bZ - 0.44 * S, bZ + 0.44 * S].entries()) {
            const bFoot = makeMesh(`bench_foot_${idx + 1}`, benchFootGeo, matFrame);
            bFoot.position.set(0, L.deckH + 0.026 * S, fz);
            const bLeg = makeMesh(`bench_leg_${idx + 1}`, benchLegGeo, matFrame);
            bLeg.position.set(0, L.deckH + (spineY - L.deckH) * 0.5 + 0.008 * S, fz);
            animGroup.add(bFoot, bLeg);
        }
        benchFootGeo.dispose();
        benchLegGeo.dispose();

        const benchBackPad = markNamedPart(makeMesh(
            'bench_back_cushion',
            makeRoundedBox(0.32 * S, padThick, 0.80 * S, 0.024 * S, 3, 2.2),
            matBench
        ));
        benchBackPad.position.set(0, L.benchSeatY - padThick * 0.5, bZ - 0.14 * S);

        const benchSeatPad = markNamedPart(makeMesh(
            'bench_seat_cushion',
            makeRoundedBox(0.30 * S, padThick, 0.34 * S, 0.024 * S, 3, 2.2),
            matBench
        ));
        benchSeatPad.position.set(0, L.benchSeatY - padThick * 0.5, bZ + 0.45 * S);

        const benchTrimStripe = makeMesh(
            'bench_accent_stripe',
            makeRoundedBox(0.332 * S, 0.016 * S, 0.78 * S, 0.005 * S, 1, 2.5),
            matAccent
        );
        benchTrimStripe.position.set(0, L.benchSeatY - padThick + 0.012 * S, bZ - 0.14 * S);
        animGroup.add(benchBackPad, benchSeatPad, benchTrimStripe);
    }

    boltGeo.dispose();
    lockPinGeo.dispose();

    // --- 9. Sockets & Analytical Colliders ---
    addSocket('seat_point', animGroup, [0, L.benchSeatY, 0.12 * S], [0, 0, 0], { accepts: ['character_driver', 'character_rider', 'prop_small'] });
    addSocket('interior_socket', barbellOff, [0, 0, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('slot_1', animGroup, [L.halfW + 0.18 * S, 0.54 * S, -L.halfD], [0, Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [-L.halfW - 0.18 * S, 0.54 * S, -L.halfD], [0, -Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.cageH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_cage_envelope', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(barbellOff, { name: 'col_barbell_carriage', type: 'box', parentNode: barbellOff, layer: 'mechanism' });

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