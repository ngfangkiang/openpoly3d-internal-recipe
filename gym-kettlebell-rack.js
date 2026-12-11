// Asset: gym_kettlebell_rack | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Tiered steel A-frame gym kettlebell rack with rubber-lined recessed trays, color-coded cast-iron kettlebells, and optional chalk bowl & header plaque.

export const meta = {
    id: 'gym_kettlebell_rack',
    name: 'Gym Kettlebell Rack',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['weight_storage', 'gym_equipment', 'surface_placement'],
    sceneTags: ['gym', 'fitness', 'kettlebell', 'rack', 'weights', 'steel', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'matte_obsidian', options: ['matte_obsidian', 'pro_crimson', 'nordic_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.24, min: 0.96, max: 1.56, step: 0.12 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasSideAccessories: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian 3-Tier Rack', values: { colorway: 'matte_obsidian', accentColor: '', widthSpan: 1.24, shelfTiers: 3, hasSideAccessories: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Tier Rack', values: { colorway: 'nordic_steel', accentColor: '', widthSpan: 0.96, shelfTiers: 2, hasSideAccessories: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Pro Crimson Rack', values: { colorway: 'pro_crimson', accentColor: '', widthSpan: 1.56, shelfTiers: 3, hasSideAccessories: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Studio Rack', values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', widthSpan: 1.36, shelfTiers: 3, hasSideAccessories: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low-Profile Club Rack', values: { colorway: 'pro_crimson', accentColor: '#FF9E2C', widthSpan: 1.24, shelfTiers: 2, hasSideAccessories: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['gym_adjustable_bench', 'gym_dumbbell_rack', 'gym_squat_power_rack', 'gym_rowing_machine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['matte_obsidian', 'pro_crimson', 'nordic_steel'], 'matte_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.96, 1.56, 1.24);
    const shelfTiers = clampInt(options.shelfTiers, 2, 3, 3);
    const hasSideAccessories = options.hasSideAccessories !== undefined ? Boolean(options.hasSideAccessories) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, hasSideAccessories, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        matte_obsidian: {
            frame: '#2C313B',
            trim: '#464F5E',
            chrome: '#C2CDD8',
            rubber: '#1E2228',
            iron: '#343A44',
            bandA: '#C93B4B',
            bandB: '#E6A82E',
            bandC: '#2F6FD6',
            glow: '#FF9E2C'
        },
        pro_crimson: {
            frame: '#B82E3D',
            trim: '#2E333C',
            chrome: '#C8D2DC',
            rubber: '#20242A',
            iron: '#30353E',
            bandA: '#E6A82E',
            bandB: '#2F6FD6',
            bandC: '#3B8C5A',
            glow: '#FF9E2C'
        },
        nordic_steel: {
            frame: '#6E7886',
            trim: '#3A414A',
            chrome: '#D2DCE6',
            rubber: '#24282E',
            iron: '#383E48',
            bandA: '#2F6FD6',
            bandB: '#3B8C5A',
            bandC: '#C93B4B',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.matte_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const kbPerRow = clampInt(Math.round(widthSpan / 0.30), 3, 5, 4);
    const rackH = (shelfTiers === 3 ? 0.96 : 0.66) * S;

    const L = strictLayout({
        S,
        rackW: widthSpan * S,
        rackH,
        rackD: 0.62 * S,
        sideX: widthSpan * 0.5 * S - 0.048 * S,
        footH: 0.032 * S,
        footW: 0.088 * S,
        footD: 0.115 * S,
        zFrontFoot: 0.255 * S,
        zRearFoot: -0.255 * S,
        zTopFront: (shelfTiers === 3 ? -0.02 : 0.05) * S,
        zTopRear: -0.225 * S,
        trayW: widthSpan * S - 0.12 * S,
        trayH: 0.046 * S,
        kbPerRow,
        shelfTiers,
        hasSideAccessories: hasSideAccessories ? 1 : 0,
        rUpright: 0.026 * S,
        rBrace: 0.015 * S,
        rBolt: 0.009 * S
    });

    const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
        color: pal.frame,
        roughness: 0.46,
        metalness: 0.44,
        hdrMetalness: 0.74,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_rack_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.40,
        metalness: 0.48,
        hdrMetalness: 0.78
    });
    const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matChrome = makeMat('mat_rack_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_kb_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.62,
        metalness: 0.48,
        hdrMetalness: 0.76,
        microKind: 'knurled_grip'
    });
    const matBandA = makeMat('mat_kb_band_a', 'cloth_accent', {
        color: pal.bandA,
        roughness: 0.42,
        metalness: 0.04
    });
    const matBandB = makeMat('mat_kb_band_b', 'cloth_accent', {
        color: pal.bandB,
        roughness: 0.42,
        metalness: 0.04
    });
    const matBandC = makeMat('mat_kb_band_c', 'cloth_accent', {
        color: pal.bandC,
        roughness: 0.42,
        metalness: 0.04
    });
    const matChalk = makeMat('mat_gym_chalk', 'stone_mineral', {
        color: '#EEF2F6',
        roughness: 0.92,
        metalness: 0.0
    });
    const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_rack_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(26, 28, 12, h - 56);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PRO KETTLEBELLS', 56, h * 0.38, w - 84);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('8 KG  ·  16 KG  ·  24 KG  ·  32 KG', 56, h * 0.70, w - 84);
    }, {
        width: 512,
        height: 160,
        roughness: 0.28,
        metalness: 0.12,
        transparent: false,
        dayEmissive: '#1D222A',
        dayEmissiveIntensity: 0.05,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.matte_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
        if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
        if (matByName.mat_rack_chrome) matByName.mat_rack_chrome.color.set(p.chrome);
        if (matByName.mat_kb_band_a) matByName.mat_kb_band_a.color.set(p.bandA);
        if (matByName.mat_kb_band_b) matByName.mat_kb_band_b.color.set(p.bandB);
        if (matByName.mat_kb_band_c) matByName.mat_kb_band_c.color.set(p.bandC);
        if (matByName.mat_rack_glow) {
            matByName.mat_rack_glow.color.set(g);
            setDayEmissive(matByName.mat_rack_glow, g, 0.20);
            setNightEmissive(matByName.mat_rack_glow, g, 1.55);
        }
    });

    const footGeo = makeRoundedBox(L.footW, L.footH, L.footD, 0.010 * S, 2, 2.5);
    const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, L.rackD - 0.06 * S, 0.010 * S, 2, 2.5));
    const gussetPts = [[0, 0], [0.11 * S, 0], [0.02 * S, 0.11 * S], [0, 0.11 * S]];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.sideX;

        const footFront = markNamedPart(makeMesh(`rack_foot_front_${tag}`, footGeo, matRubber));
        footFront.position.set(sx, L.footH * 0.5, L.zFrontFoot);
        const footRear = markNamedPart(makeMesh(`rack_foot_rear_${tag}`, footGeo, matRubber));
        footRear.position.set(sx, L.footH * 0.5, L.zRearFoot);
        animGroup.add(footFront, footRear);

        const runner = markNamedPart(makeMesh(`rack_side_runner_${tag}`, runnerGeo, matFrame));
        runner.position.set(sx, L.footH + 0.018 * S, 0);
        animGroup.add(runner);

        makeStrutBetween(
            `rack_upright_front_${tag}`,
            [sx, L.footH + 0.022 * S, L.zFrontFoot - 0.03 * S],
            [sx, L.rackH - 0.028 * S, L.zTopFront],
            L.rUpright,
            matFrame,
            { parent: animGroup, embed: 0.018 * S, radialSeg: lodSeg(10, 8) }
        );
        makeStrutBetween(
            `rack_upright_rear_${tag}`,
            [sx, L.footH + 0.022 * S, L.zRearFoot + 0.025 * S],
            [sx, L.rackH - 0.028 * S, L.zTopRear],
            L.rUpright,
            matFrame,
            { parent: animGroup, embed: 0.018 * S, radialSeg: lodSeg(10, 8) }
        );

        const topCapLen = Math.abs(L.zTopFront - L.zTopRear) + 0.08 * S;
        const topCap = markNamedPart(makeMesh(`rack_side_top_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.044 * S, topCapLen, 0.012 * S, 2, 2.5)), matTrim));
        topCap.position.set(sx, L.rackH - 0.022 * S, (L.zTopFront + L.zTopRear) * 0.5);
        animGroup.add(topCap);

        const gusset = makeMesh(`rack_gusset_${tag}`, gussetGeo, matTrim);
        gusset.position.set(sx, L.footH + 0.032 * S, L.zRearFoot + 0.035 * S);
        animGroup.add(gusset);

        for (const [bi, by] of [0.18 * S, L.rackH - 0.022 * S].entries()) {
            const bolt = makeMesh(`rack_bolt_${tag}_${bi}`, boltGeo, matChrome);
            bolt.rotation.z = Math.PI * 0.5;
            bolt.position.set(sx + sgn * 0.033 * S, by, bi === 0 ? L.zRearFoot + 0.04 * S : L.zTopRear + 0.03 * S);
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    runnerGeo.dispose();
    gussetGeo.dispose();

    const rearCrossLow = markNamedPart(makeMesh('rack_rear_crossbar_low', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - 0.08 * S, 0.046 * S, 0.046 * S, 0.010 * S, 2, 2.5)), matTrim));
    rearCrossLow.position.set(0, 0.13 * S, L.zRearFoot + 0.03 * S);
    const rearCrossTop = markNamedPart(makeMesh('rack_rear_crossbar_top', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - 0.08 * S, 0.044 * S, 0.044 * S, 0.010 * S, 2, 2.5)), matTrim));
    rearCrossTop.position.set(0, L.rackH - 0.024 * S, L.zTopRear);
    animGroup.add(rearCrossLow, rearCrossTop);

    const rearBraceY0 = 0.15 * S;
    const rearBraceY1 = L.rackH - 0.04 * S;
    const rearBraceZ = L.zRearFoot + 0.045 * S;
    makeStrutBetween('rack_rear_xbrace_a', [-L.sideX + 0.02 * S, rearBraceY0, rearBraceZ], [L.sideX - 0.02 * S, rearBraceY1, rearBraceZ], L.rBrace, matTrim, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('rack_rear_xbrace_b', [L.sideX - 0.02 * S, rearBraceY0, rearBraceZ - 0.016 * S], [-L.sideX + 0.02 * S, rearBraceY1, rearBraceZ - 0.016 * S], L.rBrace, matTrim, { parent: animGroup, embed: 0.018 * S });

    const unionDiscGeo = makeLatheProfile([[0, -0.016 * S], [0.046 * S, -0.016 * S], [0.050 * S, 0], [0.046 * S, 0.016 * S], [0, 0.016 * S]], lodSeg(14, 10));
    const rearUnion = markNamedPart(makeMesh('rack_rear_union_hub', unionDiscGeo, matFrame));
    rearUnion.rotation.x = Math.PI * 0.5;
    rearUnion.position.set(0, (rearBraceY0 + rearBraceY1) * 0.5, rearBraceZ - 0.008 * S);
    const rearPanel = markNamedPart(makeMesh('rack_rear_stiffener_panel', makeRecessedPanel(L.rackW * 0.46, 0.13 * S, 0.026 * S, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }), matFrame));
    rearPanel.position.set(0, 0.26 * S, rearBraceZ - 0.022 * S);
    animGroup.add(rearUnion, rearPanel);
    unionDiscGeo.dispose();

    const tierConfigs = shelfTiers === 3
        ? [
            { y: 0.19 * S, z: 0.075 * S, d: 0.295 * S, rBell: 0.088 * S, bandMat: matBandA },
            { y: 0.53 * S, z: -0.015 * S, d: 0.265 * S, rBell: 0.076 * S, bandMat: matBandB },
            { y: 0.84 * S, z: -0.095 * S, d: 0.235 * S, rBell: 0.064 * S, bandMat: matBandC }
        ]
        : [
            { y: 0.20 * S, z: 0.065 * S, d: 0.295 * S, rBell: 0.088 * S, bandMat: matBandA },
            { y: 0.56 * S, z: -0.035 * S, d: 0.255 * S, rBell: 0.072 * S, bandMat: matBandB }
        ];

    const kbSeg = lodSeg(12, 8);
    for (const [ti, tier] of tierConfigs.entries()) {
        const tray = markNamedPart(makeMesh(
            `rack_shelf_tray_${ti + 1}`,
            makeRecessedPanel(L.trayW, L.trayH, tier.d, 0.018 * S, L.trayH * 0.62, 0.006 * S, { upAxis: '+y' }),
            matFrame
        ));
        tray.position.set(0, tier.y, tier.z);
        animGroup.add(tray);

        const linerW = L.trayW - 0.044 * S;
        const linerD = tier.d - 0.044 * S;
        const linerH = 0.014 * S;
        const linerY = tier.y - L.trayH * 0.5 + L.trayH * 0.38 + linerH * 0.5 + 0.002 * S;
        const liner = makeMesh(`rack_shelf_liner_${ti + 1}`, makeRoundedBox(linerW, linerH, linerD, 0.004 * S, 1, 2.5), matRubber);
        liner.position.set(0, linerY, tier.z);
        animGroup.add(liner);

        const frontBumper = makeMesh(`rack_shelf_bumper_${ti + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.trayW - 0.02 * S, 0.020 * S, 0.018 * S, 0.006 * S, 1, 2.6)), matTrim);
        frontBumper.position.set(0, tier.y - 0.006 * S, tier.z + tier.d * 0.5 + 0.005 * S);
        animGroup.add(frontBumper);

        if (ti === tierConfigs.length - 1) {
            const ledStrip = makeMesh('rack_top_led_strip', makeRoundedBox(L.trayW * 0.72, 0.010 * S, 0.010 * S, 0.004 * S, 1, 2.5), matGlow, false);
            ledStrip.position.set(0, tier.y - L.trayH * 0.5 - 0.004 * S, tier.z + tier.d * 0.5 - 0.018 * S);
            animGroup.add(ledStrip);
        }

        const rBell = tier.rBell;
        const bellH = rBell * 1.72;
        const bellProfile = [
            [0, 0],
            [rBell * 0.62, 0],
            [rBell * 0.74, bellH * 0.08],
            [rBell * 0.96, bellH * 0.34],
            [rBell, bellH * 0.54],
            [rBell * 0.92, bellH * 0.78],
            [rBell * 0.68, bellH * 0.94],
            [0, bellH]
        ];
        const bellGeo = makeLatheProfile(bellProfile, kbSeg);
        const bandProfile = [
            [rBell * 0.995, bellH * 0.44],
            [rBell * 1.035, bellH * 0.47],
            [rBell * 1.035, bellH * 0.57],
            [rBell * 0.995, bellH * 0.60]
        ];
        const bandGeo = makeLatheProfile(bandProfile, kbSeg);

        const handleSpan = rBell * 0.74;
        const handleTopY = bellH + rBell * 0.88;
        const handlePts = [
            [-handleSpan * 0.76, bellH * 0.76, 0],
            [-handleSpan, bellH * 1.04, 0],
            [-handleSpan * 0.84, handleTopY, 0],
            [0, handleTopY + rBell * 0.08, 0],
            [handleSpan * 0.84, handleTopY, 0],
            [handleSpan, bellH * 1.04, 0],
            [handleSpan * 0.76, bellH * 0.76, 0]
        ];
        const rHandle = rBell * 0.165;
        const handleGeo = makeTaperedTube(handlePts, rHandle, 10, 7, { profile: 'round', capEnds: true });

        const seatY = linerY + linerH * 0.5 - 0.002 * S;
        const usableSpan = linerW - rBell * 2.3;
        for (let ki = 0; ki < L.kbPerRow; ki++) {
            const frac = L.kbPerRow > 1 ? ki / (L.kbPerRow - 1) - 0.5 : 0;
            const kx = frac * usableSpan;
            const kz = tier.z + (rand() - 0.5) * 0.014 * S;
            const yaw = (rand() - 0.5) * 0.24;

            const kbBody = makeMesh(`kettlebell_t${ti + 1}_b${ki + 1}`, bellGeo, matIron);
            kbBody.position.set(kx, seatY, kz);
            kbBody.rotation.y = yaw;

            const kbBand = makeMesh(`kettlebell_t${ti + 1}_band_${ki + 1}`, bandGeo, tier.bandMat);
            kbBand.position.set(kx, seatY, kz);
            kbBand.rotation.y = yaw;

            const kbHandle = makeMesh(`kettlebell_t${ti + 1}_handle_${ki + 1}`, handleGeo, matChrome);
            kbHandle.position.set(kx, seatY, kz);
            kbHandle.rotation.y = yaw;

            animGroup.add(kbBody, kbBand, kbHandle);
        }
        bellGeo.dispose();
        bandGeo.dispose();
        handleGeo.dispose();

        addSocket(`shelf_slot_${ti + 1}`, animGroup, [0, seatY, tier.z], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    if (hasSideAccessories) {
        const plaqueW = Math.min(0.46 * S, L.rackW * 0.44);
        const plaqueH = 0.125 * S;
        const plaqueY = L.rackH + 0.095 * S;
        const plaqueZ = L.zTopRear + 0.02 * S;

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `rack_plaque_post_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * plaqueW * 0.34, L.rackH - 0.024 * S, L.zTopRear],
                [sgn * plaqueW * 0.34, plaqueY - plaqueH * 0.30, plaqueZ],
                0.012 * S,
                matTrim,
                { parent: animGroup, embed: 0.012 * S }
            );
        }
        const plaqueFrame = markNamedPart(makeMesh('rack_header_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.024 * S, 0.008 * S, 2, 2.5)), matTrim));
        plaqueFrame.position.set(0, plaqueY, plaqueZ);
        animGroup.add(plaqueFrame);
        mountSurfaceDecal('rack_header_decal', plaqueFrame, matPlaque, [plaqueW * 0.90, plaqueH * 0.82], {
            face: '+z',
            surfaceOffset: 0.0045
        });

        const bowlX = -L.sideX - 0.115 * S;
        const bowlY = L.rackH * 0.68;
        const bowlZ = -0.08 * S;
        makeStrutBetween('rack_chalk_arm', [-L.sideX + 0.01 * S, bowlY - 0.03 * S, bowlZ], [bowlX, bowlY - 0.03 * S, bowlZ], 0.014 * S, matTrim, { parent: animGroup, embed: 0.016 * S });
        const bowlProfile = [
            [0, 0],
            [0.056 * S, 0],
            [0.082 * S, 0.042 * S],
            [0.088 * S, 0.088 * S],
            [0.074 * S, 0.088 * S],
            [0.066 * S, 0.026 * S],
            [0, 0.022 * S]
        ];
        const bowlGeo = makeLatheProfile(bowlProfile, lodSeg(14, 10));
        const chalkBowl = markNamedPart(makeMesh('rack_chalk_bowl', bowlGeo, matFrame));
        chalkBowl.position.set(bowlX, bowlY - 0.04 * S, bowlZ);
        const chalkMound = makeMesh('rack_chalk_mound', makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.05, scaleY: 0.62, scaleZ: 1.05, seed: 42 }), matChalk);
        chalkMound.position.set(bowlX, bowlY + 0.022 * S, bowlZ);
        animGroup.add(chalkBowl, chalkMound);
        bowlGeo.dispose();

        const pegX = L.sideX + 0.01 * S;
        const pegY = L.rackH * 0.72;
        const pegZ = -0.06 * S;
        makeStrutBetween('rack_band_peg', [pegX - 0.02 * S, pegY, pegZ], [pegX + 0.125 * S, pegY + 0.018 * S, pegZ], 0.014 * S, matChrome, { parent: animGroup, embed: 0.015 * S });
        const pegCap = makeMesh('rack_band_peg_cap', new THREE.SphereGeometry(0.020 * S, 8, 6), matRubber);
        pegCap.position.set(pegX + 0.128 * S, pegY + 0.019 * S, pegZ);
        animGroup.add(pegCap);
    }

    boltGeo.dispose();

    const topTier = tierConfigs[tierConfigs.length - 1];
    addSocket('tabletop_center', animGroup, [0, topTier.y + L.trayH * 0.5, topTier.z], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_kettlebell_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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