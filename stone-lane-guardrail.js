// Asset: stone_lane_guardrail | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m stone-and-iron lane guardrail with seamless X-mating curb, piers, twin crash rails, and optional lantern beacons.

export const meta = {
    id: 'stone_lane_guardrail',
    name: 'Stone Lane Guardrail',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'lane_guardrail', 'stone_barrier'],
    sceneTags: ['guardrail', 'stone', 'lane', 'barrier', 'fence', 'railing', 'modular', 'roadside'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_lane', options: ['granite_lane', 'sandstone_pass', 'slate_mountain'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.30, step: 0.05 },
        balusterCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 5, step: 1 },
        hasLanternBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Granite Lane Guardrail', values: { colorway: 'granite_lane', accentColor: '', railHeight: 1.05, balusterCount: 3, hasLanternBeacon: true, nightMode: false } },
        compact_min: { label: 'Low Bare Barrier', values: { colorway: 'granite_lane', accentColor: '', railHeight: 0.85, balusterCount: 2, hasLanternBeacon: false, nightMode: false } },
        grand_max: { label: 'Tall Sandstone Guard', values: { colorway: 'sandstone_pass', accentColor: '', railHeight: 1.30, balusterCount: 5, hasLanternBeacon: true, nightMode: false } },
        night_or_state: { label: 'Night Mountain Pass', values: { colorway: 'slate_mountain', accentColor: '#FF9E2C', railHeight: 1.05, balusterCount: 4, hasLanternBeacon: true, nightMode: true } },
        alt_silhouette: { label: 'Open Sandstone Rail', values: { colorway: 'sandstone_pass', accentColor: '#00E5FF', railHeight: 1.15, balusterCount: 3, hasLanternBeacon: false, nightMode: false } }
    },
    relatedAssets: ['stone_lane_corner_post', 'stone_lane_bollard_gate', 'cobble_lane_curb_2m', 'stone_arch_footbridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_lane', 'sandstone_pass', 'slate_mountain'], 'granite_lane');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railHeight = clamp(options.railHeight, 0.85, 1.30, 1.05);
    const balusterCount = clampInt(options.balusterCount, 2, 5, 3);
    const hasLanternBeacon = options.hasLanternBeacon !== undefined ? Boolean(options.hasLanternBeacon) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, railHeight, balusterCount, hasLanternBeacon, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_lane: { stone: '#7C8490', trim: '#5B626E', iron: '#3A414A', brass: '#D4A24C', glass: '#8FD3F4', glow: '#FF9E2C', chevronBg: '#2B3038', chevronFg: '#F2C94C' },
        sandstone_pass: { stone: '#C4A87E', trim: '#8F7653', iron: '#43403D', brass: '#D9A74A', glass: '#A2DCE8', glow: '#FF9E2C', chevronBg: '#3A3128', chevronFg: '#FFF0C2' },
        slate_mountain: { stone: '#545D6B', trim: '#3C434F', iron: '#2F3640', brass: '#C49A48', glass: '#7CC6EB', glow: '#00E5FF', chevronBg: '#20262E', chevronFg: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_lane;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        spanW: 2.0,
        baseH: 0.08,
        baseD: 0.44,
        plinthH: 0.14,
        plinthD: 0.36,
        kneeH: Math.max(0.24, railHeight * 0.30),
        kneeD: 0.24,
        pierX: 0.81,
        pierW: 0.26,
        pierD: 0.31,
        pierTopY: railHeight + 0.06,
        capH: 0.068,
        railY: railHeight,
        midRailY: Math.max(0.54, railHeight * 0.66),
        lowBeamY: Math.max(0.42, railHeight * 0.46),
        beamZ: 0.215,
        lanternH: hasLanternBeacon ? 0.24 : 0.0,
        totalH: railHeight + 0.14 + (hasLanternBeacon ? 0.24 : 0.0)
    });

    const smooth = Math.min(2.6, Math.max(2.2, roleProfile.smoothness || 2.4));
    const matStone = makeMat('mat_guard_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.totalH], microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_guard_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.totalH], microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matIron = makeMat('mat_guard_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_guard_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_guard_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.46, depthWrite: false, renderOrder: 4
    });
    const matGlow = makeMat('mat_guard_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matChevron = makeCanvasDecal('mat_guard_chevron_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.chevronBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.chevronFg;
        for (let i = 0; i < 3; i++) {
            const y0 = 36 + i * 68;
            ctx.beginPath();
            ctx.moveTo(34, y0 + 26);
            ctx.lineTo(w * 0.5, y0);
            ctx.lineTo(w - 34, y0 + 26);
            ctx.lineTo(w - 34, y0 + 50);
            ctx.lineTo(w * 0.5, y0 + 24);
            ctx.lineTo(34, y0 + 50);
            ctx.closePath();
            ctx.fill();
        }
    }, {
        width: 256, height: 256, roughness: 0.34, metalness: 0.12,
        transparent: false, polygonOffset: true,
        dayEmissive: pal.chevronFg, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_lane;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_guard_stone) matByName.mat_guard_stone.color.set(p.stone);
        if (matByName.mat_guard_trim) matByName.mat_guard_trim.color.set(p.trim);
        if (matByName.mat_guard_iron) matByName.mat_guard_iron.color.set(p.iron);
        if (matByName.mat_guard_brass) matByName.mat_guard_brass.color.set(p.brass);
        if (matByName.mat_guard_glass) matByName.mat_guard_glass.color.set(p.glass);
        if (matByName.mat_guard_glow) {
            matByName.mat_guard_glow.color.set(g);
            setDayEmissive(matByName.mat_guard_glow, g, 0.22);
            setNightEmissive(matByName.mat_guard_glow, g, 1.45);
        }
        if (matByName.mat_guard_chevron_decal) {
            setNightEmissive(matByName.mat_guard_chevron_decal, g, 0.65);
        }
    });

    // Primary modular 2.0m stone curb base, plinth, and knee-wall (flatAxes: ['x'] for seamless tiling)
    const footingMesh = markNamedPart(makeMesh(
        'guard_curb_footing',
        makeRoundedBox(L.spanW, L.baseH, L.baseD, 0.014, { segments: 2, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    footingMesh.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(footingMesh);

    const plinthY = L.baseH + L.plinthH * 0.5;
    const plinthMesh = markNamedPart(makeMesh(
        'guard_curb_plinth',
        makeRoundedBox(L.spanW, L.plinthH, L.plinthD, 0.016, { segments: 2, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    plinthMesh.position.set(0, plinthY, 0);
    animGroup.add(plinthMesh);

    const kneeBaseY = L.baseH + L.plinthH;
    const kneeTopY = kneeBaseY + L.kneeH;
    const kneeMesh = markNamedPart(makeMesh(
        'guard_stone_kneewall',
        makeRoundedBox(L.spanW, L.kneeH, L.kneeD, 0.014, { segments: 2, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    kneeMesh.position.set(0, kneeBaseY + L.kneeH * 0.5, 0);
    animGroup.add(kneeMesh);

    const copingH = 0.056;
    const copingMesh = markNamedPart(makeMesh(
        'guard_kneewall_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, copingH, L.kneeD + 0.044, 0.012, { segments: 2, smoothness: smooth, flatAxes: ['x'] })),
        matTrim
    ));
    copingMesh.position.set(0, kneeTopY + copingH * 0.5, 0);
    animGroup.add(copingMesh);

    // Back-side (-Z) recessed architectural relief panel on knee-wall for 4-view richness
    const backReliefW = 1.18;
    const backReliefH = Math.max(0.14, L.kneeH - 0.06);
    const backRelief = markNamedPart(makeMesh(
        'guard_back_relief_panel',
        makeRecessedPanel(backReliefW, backReliefH, 0.056, 0.044, 0.026, 0.008, { face: '-z' }),
        matTrim
    ));
    backRelief.position.set(0, kneeBaseY + L.kneeH * 0.5, -L.kneeD * 0.5 - 0.016);
    animGroup.add(backRelief);

    // Deterministic chiseled ashlar relief blocks inboard of x = ±0.62m
    const ashlarSpecs = [
        [-0.36, kneeBaseY + L.kneeH * 0.34, L.kneeD * 0.5 + 0.006, 0.24, 0.095],
        [0.28, kneeBaseY + L.kneeH * 0.62, L.kneeD * 0.5 + 0.006, 0.28, 0.10],
        [-0.08, L.baseH + L.plinthH * 0.5, L.plinthD * 0.5 + 0.006, 0.32, 0.088],
        [0.42, L.baseH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.006, 0.26, 0.086]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const ashGeo = makeRoundedBox(aw, ah, 0.022, 0.007, 1, 2.4);
        const ash = makeMesh(`guard_ashlar_${i + 1}`, ashGeo, matTrim);
        ash.position.set(ax, ay, az);
        ash.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(ash);
        ashGeo.dispose();
    }

    // Continuous forged-iron top handrail + lane-side (+Z) twin crash-guard beams (flatAxes: ['x'])
    const topRailMesh = markNamedPart(makeMesh(
        'guard_top_handrail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, 0.058, 0.072, 0.014, { segments: 2, smoothness: smooth, flatAxes: ['x'] })),
        matIron
    ));
    topRailMesh.position.set(0, L.railY, 0);
    animGroup.add(topRailMesh);

    const upperBeamMesh = markNamedPart(makeMesh(
        'guard_crash_beam_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, 0.105, 0.048, 0.012, { segments: 2, smoothness: smooth, flatAxes: ['x'] })),
        matIron
    ));
    upperBeamMesh.position.set(0, L.midRailY, L.beamZ);
    animGroup.add(upperBeamMesh);

    const lowerBeamMesh = markNamedPart(makeMesh(
        'guard_crash_beam_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, 0.084, 0.044, 0.010, { segments: 2, smoothness: smooth, flatAxes: ['x'] })),
        matIron
    ));
    lowerBeamMesh.position.set(0, L.lowBeamY, L.beamZ);
    animGroup.add(lowerBeamMesh);

    // Secondary sculpted stone anchor piers at x = ±0.81m (caps strictly inside |x| <= 0.96m)
    const pierBodyH = L.pierTopY - (L.baseH + L.plinthH - 0.02);
    const pierBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, pierBodyH, L.pierD, 0.016, 2, smooth));
    const pierCollarGeo = makeRoundedBox(L.pierW + 0.032, 0.078, L.pierD + 0.032, 0.012, 1, smooth);
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.044, L.capH, L.pierD + 0.044, 0.014, 2, smooth));
    const brassBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.018, 0.032, L.pierD + 0.018, 0.008, 1, smooth));
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.08, 0.0], [0.05, 0.0], [0.05, 0.30], [-0.01, 0.30]],
        0.09, 0.010, { axis: 'x', cornerRadius: 0.010 }
    ));
    const standoffGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.062, 0.095, 0.009, 1, smooth));
    const boltGeo = makeLatheProfile([[0, 0], [0.018, 0], [0.018, 0.018], [0.011, 0.024], [0, 0.024]], lodSeg(8, 6));
    const reflFrameGeo = makeRoundedBox(0.072, 0.054, 0.022, 0.006, 1, smooth);
    const reflLensGeo = makeRoundedBox(0.052, 0.034, 0.016, 0.005, 1, smooth);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pierX;

        const pier = markNamedPart(makeMesh(`guard_stone_pier_${tag}`, pierBodyGeo, matStone));
        pier.position.set(px, (L.baseH + L.plinthH - 0.02) + pierBodyH * 0.5, 0);
        animGroup.add(pier);

        const collar = makeMesh(`guard_pier_collar_${tag}`, pierCollarGeo, matTrim);
        collar.position.set(px, kneeBaseY + 0.039, 0);
        animGroup.add(collar);

        const cap = markNamedPart(makeMesh(`guard_pier_cap_${tag}`, pierCapGeo, matTrim));
        cap.position.set(px, L.pierTopY + L.capH * 0.5, 0);
        animGroup.add(cap);

        const band = makeMesh(`guard_pier_brass_band_${tag}`, brassBandGeo, matBrass);
        band.position.set(px, L.pierTopY - 0.042, 0);
        animGroup.add(band);

        // Back-side stone buttress bracing pier onto curb plinth
        const buttress = makeMesh(`guard_pier_buttress_${tag}`, buttressGeo, matTrim);
        buttress.position.set(px, kneeBaseY - 0.01, -L.pierD * 0.5 - 0.02);
        animGroup.add(buttress);

        // Retro-reflective chevron decal mounted on unobstructed +Z upper pier face
        mountSurfaceDecal(`guard_pier_chevron_${tag}`, pier, matChevron, [0.14, 0.14], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, (L.pierTopY - 0.16) - pier.position.y], clampToHost: true
        });

        // Twin cast-iron crash-beam standoffs + chunky hex bolts
        for (const [bi, by] of [[1, L.midRailY], [2, L.lowBeamY]]) {
            const standoff = makeMesh(`guard_standoff_${tag}_${bi}`, standoffGeo, matIron);
            standoff.position.set(px, by, L.pierD * 0.5 + 0.028);
            animGroup.add(standoff);

            const bolt = makeMesh(`guard_beam_bolt_${tag}_${bi}`, boltGeo, matBrass);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(px, by, L.beamZ + 0.018);
            animGroup.add(bolt);
        }

        // Optional carved stone-and-iron lane lantern beacon atop each pier cap
        if (hasLanternBeacon) {
            const lanBaseY = L.pierTopY + L.capH - 0.008;
            const lanPed = makeMesh(`guard_lantern_pedestal_${tag}`, makeRoundedBox(0.16, 0.044, 0.16, 0.010, 1, smooth), matIron);
            lanPed.position.set(px, lanBaseY + 0.022, 0);
            animGroup.add(lanPed);

            const lanCore = makeMesh(`guard_lantern_core_${tag}`, makeRoundedBox(0.068, 0.105, 0.068, 0.014, 1, smooth), matGlow, false);
            lanCore.position.set(px, lanBaseY + 0.096, 0);
            animGroup.add(lanCore);

            const lanGlass = makeMesh(`guard_lantern_glass_${tag}`, makeRoundedBox(0.116, 0.125, 0.116, 0.016, 1, smooth), matGlass, false);
            lanGlass.position.set(px, lanBaseY + 0.102, 0);
            animGroup.add(lanGlass);

            const lanRoof = markNamedPart(makeMesh(`guard_lantern_cap_${tag}`, makeLatheProfile([
                [0, 0], [0.095, 0], [0.095, 0.018], [0.056, 0.058], [0.024, 0.072], [0.024, 0.096], [0, 0.104]
            ], lodSeg(8, 6)), matBrass));
            lanRoof.position.set(px, lanBaseY + 0.158, 0);
            animGroup.add(lanRoof);
        }
    }

    // Parametric forged-iron balusters between stone piers + mid-span lane reflector studs
    const balStartY = kneeTopY + copingH - 0.015;
    const balEndY = L.railY + 0.005;
    const balH = Math.max(0.16, balEndY - balStartY);
    const balShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054, balH, 0.054, 0.010, 1, smooth));
    const balFootGeo = makeRoundedBox(0.092, 0.032, 0.092, 0.008, 1, smooth);
    const balRingGeo = makeRoundedBox(0.074, 0.036, 0.074, 0.008, 1, smooth);
    const spanInnerW = (L.pierX - L.pierW * 0.5) * 2.0;

    for (let i = 0; i < balusterCount; i++) {
        const bx = -spanInnerW * 0.5 + (i + 1) * (spanInnerW / (balusterCount + 1));
        const bal = markNamedPart(makeMesh(`guard_baluster_${i + 1}`, balShaftGeo, matIron));
        bal.position.set(bx, balStartY + balH * 0.5, 0);
        animGroup.add(bal);

        const foot = makeMesh(`guard_baluster_flange_${i + 1}`, balFootGeo, matIron);
        foot.position.set(bx, kneeTopY + copingH + 0.008, 0);
        animGroup.add(foot);

        const midRing = makeMesh(`guard_baluster_collar_${i + 1}`, balRingGeo, matBrass);
        midRing.position.set(bx, balStartY + balH * 0.52, 0);
        animGroup.add(midRing);

        // Standoff tie from baluster to upper lane crash-beam
        const tie = makeMesh(`guard_baluster_tie_${i + 1}`, makeRoundedBox(0.044, 0.042, L.beamZ + 0.01, 0.007, 1, smooth), matIron);
        tie.position.set(bx, L.midRailY, L.beamZ * 0.5);
        animGroup.add(tie);
    }

    // Localized cat's-eye reflector markers along the upper crash beam (+Z)
    for (const [ri, rx] of [[1, -0.36], [2, 0.36]]) {
        const rf = makeMesh(`guard_reflector_housing_${ri}`, reflFrameGeo, matIron);
        rf.position.set(rx, L.midRailY, L.beamZ + 0.022);
        animGroup.add(rf);

        const rl = makeMesh(`guard_reflector_lens_${ri}`, reflLensGeo, matGlow, false);
        rl.position.set(rx, L.midRailY, L.beamZ + 0.032);
        animGroup.add(rl);
    }

    pierBodyGeo.dispose();
    pierCollarGeo.dispose();
    pierCapGeo.dispose();
    brassBandGeo.dispose();
    buttressGeo.dispose();
    standoffGeo.dispose();
    boltGeo.dispose();
    reflFrameGeo.dispose();
    reflLensGeo.dispose();
    balShaftGeo.dispose();
    balFootGeo.dispose();
    balRingGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_guardrail_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}