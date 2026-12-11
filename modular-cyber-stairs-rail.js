// Asset: modular_cyber_stairs_rail | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | Grid-Locked 2.000m Seamless Cyber Stairway + Guardrail
// Features: Flat-X 2m mating treads/plinth, sloped beveled stringers, LED nosings, glass/bar rail configs, rear utility bay & 512px decals

export const meta = {
    id: 'modular_cyber_stairs_rail',
    name: 'Modular Cyber Stairs Rail',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'cyber_stairway', 'tiling_railing'],
    sceneTags: ['cyberpunk', 'scifi', 'stairs', 'railing', 'modular', 'industrial', 'walkway'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neo_slate', options: ['neo_slate', 'corp_titanium', 'hazard_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        riseHeight: { type: 'number', group: 'proportion', default: 1.2, min: 1.0, max: 1.6, step: 0.2 },
        stepCount: { type: 'number', group: 'structure', default: 6, min: 5, max: 8, step: 1 },
        railConfig: { type: 'select', group: 'structure', default: 'dual_glass', options: ['dual_glass', 'dual_bar', 'left_only'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Neo Slate Glass Rail',
            values: { colorway: 'neo_slate', accentColor: '', riseHeight: 1.2, stepCount: 6, railConfig: 'dual_glass', nightMode: false }
        },
        compact_min: {
            label: 'Compact Left-Rail Run',
            values: { colorway: 'neo_slate', accentColor: '', riseHeight: 1.0, stepCount: 5, railConfig: 'left_only', nightMode: false }
        },
        grand_max: {
            label: 'Tall Titanium 8-Step',
            values: { colorway: 'corp_titanium', accentColor: '', riseHeight: 1.6, stepCount: 8, railConfig: 'dual_glass', nightMode: false }
        },
        night_or_state: {
            label: 'Night Cyan Corridor',
            values: { colorway: 'neo_slate', accentColor: '#00E5FF', riseHeight: 1.2, stepCount: 7, railConfig: 'dual_glass', nightMode: true }
        },
        alt_silhouette: {
            label: 'Foundry Dual-Bar Rail',
            values: { colorway: 'hazard_foundry', accentColor: '#FF9E2C', riseHeight: 1.4, stepCount: 6, railConfig: 'dual_bar', nightMode: false }
        }
    },
    relatedAssets: [
        'modular_cyber_walkway_deck',
        'modular_cyber_blast_door',
        'modular_cyber_wall_panel',
        'cyber_neon_terminal_kiosk'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neo_slate', 'corp_titanium', 'hazard_foundry'], 'neo_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const riseHeight = clamp(options.riseHeight, 1.0, 1.6, 1.2);
    const stepCount = clampInt(options.stepCount, 5, 8, 6);
    const railConfig = pick(options.railConfig, ['dual_glass', 'dual_bar', 'left_only'], 'dual_glass');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, riseHeight, stepCount, railConfig, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        neo_slate: {
            hull: '#3E4652',
            tread: '#272C34',
            metal: '#A6B4C4',
            trim: '#546070',
            glass: '#64C8F0',
            glow: '#00E5FF'
        },
        corp_titanium: {
            hull: '#8E99A8',
            tread: '#363C46',
            metal: '#C8D3DF',
            trim: '#4A5564',
            glass: '#8FD8FA',
            glow: '#38B6FF'
        },
        hazard_foundry: {
            hull: '#4A4E54',
            tread: '#282A2E',
            metal: '#9CA6B0',
            trim: '#D49A3A',
            glass: '#9EC4D6',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.neo_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        moduleW: 2.0,
        moduleD: 2.0,
        riseH: riseHeight,
        stepN: stepCount,
        stepRise: riseHeight / stepCount,
        stepRun: 2.0 / stepCount,
        plinthH: 0.10,
        treadThick: 0.056,
        stringerW: 0.11,
        stringerX: 0.935,
        railX: 0.915,
        railH: 0.92,
        totalH: riseHeight + 0.96,
        rHandrail: 0.024,
        rBar: 0.014,
        rConduit: 0.022,
        rBolt: 0.012
    });

    const slopeAtZ = (zVal) => {
        const t = Math.max(0, Math.min(1, (1.0 - zVal) / L.moduleD));
        return t * L.riseH;
    };

    const matHull = makeMat('mat_cyber_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.70,
        metalness: 0.14,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.totalH]
    });
    const matTread = makeMat('mat_cyber_tread', 'secondary_trim', {
        color: pal.tread,
        roughness: 0.86,
        metalness: 0.05,
        microTexture: true,
        microKind: 'knurled_grip',
        aoYRange: [0, L.totalH]
    });
    const matMetal = makeMat('mat_cyber_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_cyber_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.82,
        aoYRange: [0, L.totalH]
    });
    const matGlass = makeMat('mat_cyber_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.36,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cyber_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSectorDecal = makeCanvasDecal('mat_cyber_sector_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242C';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 24, w - 48, h - 48);

        ctx.fillStyle = pal.trim;
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(42 + i * 74, 42);
            ctx.lineTo(78 + i * 74, 42);
            ctx.lineTo(54 + i * 74, 92);
            ctx.lineTo(18 + i * 74, 92);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillStyle = '#E6EEF7';
        ctx.font = 'bold 68px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('SEC-04 // STAIR', 44, 198, w - 88);

        ctx.fillStyle = glowHex;
        ctx.font = 'bold 42px monospace';
        ctx.fillText('MOD-2M ACCESS UNIT', 44, 266, w - 88);

        ctx.fillStyle = '#8FA0B5';
        ctx.fillRect(44, 304, w - 88, 8);
        for (let b = 0; b < 14; b++) {
            const bw = (b % 3 === 0) ? 20 : 10;
            ctx.fillStyle = b % 4 === 0 ? glowHex : '#C8D4E2';
            ctx.fillRect(44 + b * 28, 336, bw, 56);
        }
    }, {
        width: 512,
        height: 432,
        roughness: 0.42,
        metalness: 0.12,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.45 : 0.10,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neo_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cyber_hull) matByName.mat_cyber_hull.color.set(p.hull);
        if (matByName.mat_cyber_tread) matByName.mat_cyber_tread.color.set(p.tread);
        if (matByName.mat_cyber_metal) matByName.mat_cyber_metal.color.set(p.metal);
        if (matByName.mat_cyber_trim) matByName.mat_cyber_trim.color.set(p.trim);
        if (matByName.mat_cyber_glass) matByName.mat_cyber_glass.color.set(p.glass);
        if (matByName.mat_cyber_glow) {
            matByName.mat_cyber_glow.color.set(g);
            setDayEmissive(matByName.mat_cyber_glow, g, 0.42);
            setNightEmissive(matByName.mat_cyber_glow, g, 1.65);
        }
        if (matByName.mat_cyber_sector_decal) {
            setDayEmissive(matByName.mat_cyber_sector_decal, g, 0.10);
            setNightEmissive(matByName.mat_cyber_sector_decal, g, 0.45);
        }
    });

    // 1. Primary 2.000m Grid-Locked Base Plinth (flatAxes: ['x'] for seamless modular tiling)
    const plinth = markNamedPart(makeMesh(
        'stair_base_plinth',
        makeRoundedBox(L.moduleW, L.plinthH, L.moduleD, 0.010, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matHull
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // 2. Sculpted Sloped Cyber Stringers (strictly inset within |x| <= 0.990m)
    const stringerPts = [
        [0.98, 0.06],
        [0.98, L.stepRise + 0.05],
        [-0.98, L.riseH + 0.04],
        [-0.98, 0.06]
    ];
    const stringerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stringerPts, L.stringerW, 0.012, {
        axis: 'x',
        cornerRadius: 0.014,
        bevelSegments: 2
    }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stringer = markNamedPart(makeMesh(`stair_stringer_${tag}`, stringerGeo, matHull));
        stringer.position.set(sgn * L.stringerX, 0, 0);
        animGroup.add(stringer);
    }
    stringerGeo.dispose();

    // 3. Recessed Rear Maintenance Bulkhead (-Z back-3/4 visual polish)
    const rearH = Math.max(0.56, L.riseH - L.plinthH - 0.04);
    const rearBulkhead = markNamedPart(makeMesh(
        'stair_rear_bulkhead',
        makeRecessedPanel(1.72, rearH, 0.22, 0.09, 0.10, 0.012, { face: '-z' }),
        matHull
    ));
    rearBulkhead.position.set(0, L.plinthH + rearH * 0.5 - 0.01, -0.87);
    animGroup.add(rearBulkhead);

    const rearHeaderBar = makeMesh(
        'rear_status_strip',
        makeRoundedBox(1.24, 0.024, 0.022, 0.006, 1, 2.4),
        matGlow,
        false
    );
    rearHeaderBar.position.set(0, L.plinthH + rearH - 0.13, -0.975);
    animGroup.add(rearHeaderBar);

    mountSurfaceDecal('decal_rear_sector', rearBulkhead, matSectorDecal, [0.76, Math.min(0.46, rearH * 0.56)], {
        face: '-z',
        insideRecess: true,
        recessDepth: 0.10,
        surfaceOffset: 0.005,
        offsetUV: [-0.22, -0.04]
    });

    // Rear power conduits & under-carriage structural diagonal ribs
    for (const [ci, cx] of [[1, 0.44], [2, 0.58]]) {
        const conduitGeo = makeTaperedTube([
            [cx, L.plinthH - 0.02, -0.78],
            [cx, L.plinthH + rearH * 0.35, -0.84],
            [cx, L.plinthH + rearH * 0.72, -0.84],
            [cx, L.plinthH + rearH * 0.84, -0.74]
        ], L.rConduit, 14, 8, { profile: 'round' });
        const conduit = makeMesh(`rear_power_conduit_${ci}`, conduitGeo, matTrim);
        animGroup.add(conduit);
        conduitGeo.dispose();
    }

    for (const [ri, rx] of [[1, -0.52], [2, 0.0], [3, 0.52]]) {
        makeStrutBetween(
            `under_carriage_rib_${ri}`,
            [rx, L.plinthH - 0.01, 0.46],
            [rx, L.riseH - 0.14, -0.72],
            [0.032, 0.032],
            matTrim,
            { embed: 0.02, radialSeg: 6, parent: animGroup }
        );
    }

    // 4. Seamless 2.000m Stair Treads, Anti-Slip Grip Pads, Risers & Localized LED Nosings
    const treadGeo = makeRoundedBox(L.moduleW, L.treadThick, L.stepRun + 0.034, 0.009, {
        segments: 1,
        smoothness: 2.5,
        flatAxes: ['x']
    });
    const gripGeo = makeRoundedBox(1.66, 0.016, Math.max(0.12, L.stepRun - 0.075), 0.005, 1, 2.4);
    const riserGeo = makeRoundedBox(1.74, Math.max(0.06, L.stepRise - L.treadThick + 0.024), 0.042, 0.006, 1, 2.4);
    const noseLedGeo = makeRoundedBox(1.52, 0.014, 0.016, 0.004, 1, 2.4);

    for (let i = 0; i < L.stepN; i++) {
        const idx = i + 1;
        const zFront = 1.0 - i * L.stepRun;
        const zCenter = zFront - L.stepRun * 0.5;
        const yTop = (i + 1) * L.stepRise;

        const tread = markNamedPart(makeMesh(`stair_tread_${idx}`, treadGeo, matHull));
        tread.position.set(0, yTop - L.treadThick * 0.5, zCenter);
        animGroup.add(tread);

        const grip = makeMesh(`stair_grip_${idx}`, gripGeo, matTread);
        grip.position.set(0, yTop + 0.004, zCenter - 0.012);
        animGroup.add(grip);

        const riser = makeMesh(`stair_riser_${idx}`, riserGeo, matTrim);
        riser.position.set(0, yTop - L.stepRise * 0.5 - 0.01, zFront - 0.026);
        animGroup.add(riser);

        const noseLed = makeMesh(`stair_nose_led_${idx}`, noseLedGeo, matGlow, false);
        noseLed.position.set(0, yTop - 0.014, zFront + 0.014);
        animGroup.add(noseLed);
    }
    treadGeo.dispose();
    gripGeo.dispose();
    riserGeo.dispose();
    noseLedGeo.dispose();

    // 5. Cyber Guardrail Assemblies (dual_glass | dual_bar | left_only — strictly inside |x| <= 0.992m)
    const activeSides = railConfig === 'left_only' ? [1] : [-1, 1];
    const postZList = [0.84, 0.0, -0.84];
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.11, 0.13, 0.010, 1, 2.5));
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.railH, 0.072, 0.010, 2, 2.5));
    const saddleGeo = makeRoundedBox(0.074, 0.044, 0.088, 0.008, 1, 2.5);
    const beaconGeo = makeRoundedBox(0.040, 0.020, 0.048, 0.005, 1, 2.4);
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.112, 6);
    boltGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of activeSides) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.railX;

        for (let pi = 0; pi < postZList.length; pi++) {
            const pz = postZList[pi];
            const pyBase = slopeAtZ(pz);
            const pTag = `${tag}_${pi + 1}`;

            const clampBase = makeMesh(`rail_clamp_${pTag}`, clampGeo, matTrim);
            clampBase.position.set(rx, pyBase + 0.04, pz);
            animGroup.add(clampBase);

            const post = markNamedPart(makeMesh(`rail_post_${pTag}`, postGeo, matMetal));
            post.position.set(rx, pyBase + L.railH * 0.5 + 0.03, pz);
            animGroup.add(post);

            const saddle = makeMesh(`rail_saddle_${pTag}`, saddleGeo, matTrim);
            saddle.position.set(rx, pyBase + L.railH + 0.03, pz);
            animGroup.add(saddle);

            const bolt = makeMesh(`rail_bolt_${pTag}`, boltGeo, matMetal);
            bolt.position.set(rx, pyBase + 0.04, pz);
            animGroup.add(bolt);

            if (pi === 0 || pi === postZList.length - 1) {
                const beacon = makeMesh(`rail_beacon_${pTag}`, beaconGeo, matGlow, false);
                beacon.position.set(rx, pyBase + L.railH + 0.062, pz);
                animGroup.add(beacon);
            }
        }

        // Ergonomic Continuous Sloped Handrail + Under-Rail LED Diffuser
        const yBotTop = slopeAtZ(0.84) + L.railH + 0.065;
        const yMidTop = slopeAtZ(0.0) + L.railH + 0.065;
        const yRearTop = slopeAtZ(-0.84) + L.railH + 0.065;

        const handrailGeo = makeTaperedTube([
            [rx, yBotTop - 0.055, 0.94],
            [rx, yBotTop, 0.84],
            [rx, yMidTop, 0.0],
            [rx, yRearTop, -0.84],
            [rx, yRearTop + 0.015, -0.94]
        ], L.rHandrail, 20, 10, { profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0] });
        const handrail = markNamedPart(makeMesh(`rail_handrail_${tag}`, handrailGeo, matMetal));
        animGroup.add(handrail);
        handrailGeo.dispose();

        const railLedGeo = makeTaperedTube([
            [rx, yBotTop - 0.032, 0.82],
            [rx, yMidTop - 0.032, 0.0],
            [rx, yRearTop - 0.032, -0.82]
        ], 0.009, 14, 6, { profile: 'round' });
        const railLed = makeMesh(`rail_led_strip_${tag}`, railLedGeo, matGlow, false);
        animGroup.add(railLed);
        railLedGeo.dispose();

        // Lower toe-kick guard bar across both spans
        makeStrutBetween(
            `rail_kickbar_${tag}`,
            [rx, slopeAtZ(0.84) + 0.16, 0.84],
            [rx, slopeAtZ(-0.84) + 0.16, -0.84],
            [L.rBar, L.rBar],
            matTrim,
            { embed: 0.015, radialSeg: 6, parent: animGroup }
        );

        if (railConfig === 'dual_glass') {
            for (const [si, z0, z1] of [[1, 0.78, 0.06], [2, -0.06, -0.78]]) {
                const y0 = slopeAtZ(z0) + 0.22;
                const y1 = slopeAtZ(z1) + 0.22;
                const panelH = L.railH - 0.26;
                const glassPts = [
                    [z0, y0],
                    [z0, y0 + panelH],
                    [z1, y1 + panelH],
                    [z1, y1]
                ];
                const glassGeo = makeBeveledExtrude(glassPts, 0.018, 0.004, {
                    axis: 'x',
                    cornerRadius: 0.010,
                    bevelSegments: 1
                });
                const glassPane = markNamedPart(makeMesh(`rail_glass_${tag}_${si}`, glassGeo, matGlass, false));
                glassPane.position.set(rx, 0, 0);
                animGroup.add(glassPane);
                glassGeo.dispose();

                for (const [gi, gz] of [[1, z0 - 0.04], [2, z1 + 0.04]]) {
                    const gy = slopeAtZ(gz) + 0.22 + panelH * 0.5;
                    const spiderClamp = makeMesh(`rail_spider_${tag}_${si}_${gi}`, makeRoundedBox(0.044, 0.054, 0.054, 0.006, 1, 2.4), matTrim);
                    spiderClamp.position.set(rx, gy, gz);
                    animGroup.add(spiderClamp);
                }
            }
        } else {
            // Industrial Dual-Bar & Cross-Braced Silhouette (dual_bar & left_only)
            for (const [bi, yOff] of [[1, 0.42], [2, 0.68]]) {
                makeStrutBetween(
                    `rail_guard_bar_${tag}_${bi}`,
                    [rx, slopeAtZ(0.84) + yOff, 0.84],
                    [rx, slopeAtZ(-0.84) + yOff, -0.84],
                    [L.rBar, L.rBar],
                    matMetal,
                    { embed: 0.018, radialSeg: 6, parent: animGroup }
                );
            }
            for (const [xi, z0, z1] of [[1, 0.82, 0.02], [2, -0.02, -0.82]]) {
                makeStrutBetween(
                    `rail_diag_brace_${tag}_${xi}`,
                    [rx, slopeAtZ(z0) + 0.18, z0],
                    [rx, slopeAtZ(z1) + 0.68, z1],
                    [0.010, 0.010],
                    matTrim,
                    { embed: 0.015, radialSeg: 6, parent: animGroup }
                );
            }
        }
    }

    clampGeo.dispose();
    postGeo.dispose();
    saddleGeo.dispose();
    beaconGeo.dispose();
    boltGeo.dispose();

    // 6. Standard Modular 2m Snap Sockets & Sloped Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['prop_small'] });

    const slopeRad = Math.atan2(L.riseH, L.moduleD);
    const rampLen = Math.hypot(L.moduleD, L.riseH);
    addCollider({
        name: 'col_stair_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.riseH * 0.5 - 0.04, 0],
        rot: [slopeRad, 0, 0],
        halfExtents: [1.0, 0.08, rampLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_stair_carriage',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.riseH * 0.25, -0.35],
        halfExtents: [0.98, L.riseH * 0.25, 0.62],
        layer: 'architecture'
    });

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