// Asset: modular_tile_stairs | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'modular_tile_stairs',
    name: 'Modular Tile Stairs',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_stairs', 'tiling_architecture'],
    sceneTags: ['stairs', 'modular', 'architecture', 'tile', 'stone', 'balustrade'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_civic', options: ['limestone_civic', 'castle_slate', 'warm_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.4, max: 2.4, step: 0.2 },
        stepCount: { type: 'integer', group: 'proportion', default: 8, min: 6, max: 10, step: 1 },
        railingStyle: { type: 'select', group: 'structure', default: 'balustrade', options: ['balustrade', 'low_parapet', 'open_flank'] },
        hasRunnerAndLights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Civic Balustrade Flight',
            values: { colorway: 'limestone_civic', accentColor: '', stairHeight: 2.0, stepCount: 8, railingStyle: 'balustrade', hasRunnerAndLights: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Open Steps',
            values: { colorway: 'limestone_civic', accentColor: '', stairHeight: 1.4, stepCount: 6, railingStyle: 'open_flank', hasRunnerAndLights: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Sandstone Flight',
            values: { colorway: 'warm_sandstone', accentColor: '', stairHeight: 2.4, stepCount: 10, railingStyle: 'balustrade', hasRunnerAndLights: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Slate Night',
            values: { colorway: 'castle_slate', accentColor: '#FF9E2C', stairHeight: 2.0, stepCount: 8, railingStyle: 'low_parapet', hasRunnerAndLights: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Bare Slate Parapet',
            values: { colorway: 'castle_slate', accentColor: '#00E5FF', stairHeight: 1.8, stepCount: 7, railingStyle: 'low_parapet', hasRunnerAndLights: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_stone_floor_tile', 'modular_balcony_railing', 'modular_archway_wall', 'modular_pillar_corner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_civic', 'castle_slate', 'warm_sandstone'], 'limestone_civic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairHeight = clamp(options.stairHeight, 1.4, 2.4, 2.0);
    const stepCount = clampInt(options.stepCount, 6, 10, 8);
    const railingStyle = pick(options.railingStyle, ['balustrade', 'low_parapet', 'open_flank'], 'balustrade');
    const hasRunnerAndLights = options.hasRunnerAndLights !== undefined ? Boolean(options.hasRunnerAndLights) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stairHeight, stepCount, railingStyle, hasRunnerAndLights, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        limestone_civic: {
            stone: '#B8B4AA', trim: '#8F8B82', wood: '#7D5230',
            runner: '#A83842', metal: '#C89B4B', glow: '#FF9E2C', motifBg: '#9D998F'
        },
        castle_slate: {
            stone: '#66707D', trim: '#4A525E', wood: '#5A3A22',
            runner: '#2F5DA8', metal: '#B4BFC9', glow: '#FF9E2C', motifBg: '#535C68'
        },
        warm_sandstone: {
            stone: '#C9AD82', trim: '#9B7F58', wood: '#6E4726',
            runner: '#3B7A57', metal: '#D4A24C', glow: '#FFB347', motifBg: '#AC9067'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_civic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasSideWalls = railingStyle !== 'open_flank';
    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        stairH: stairHeight,
        stepCount,
        landingD: 0.42,
        treadThick: 0.048,
        bullnoseOverhang: 0.022,
        stringerW: hasSideWalls ? 0.16 : 0.0,
        railH: railingStyle === 'balustrade' ? 0.86 : 0.34,
        newelW: 0.17,
        runnerW: 0.96,
        rBaluster: 0.028,
        rRod: 0.011,
        aoMaxY: stairHeight + (railingStyle === 'balustrade' ? 0.95 : 0.40)
    });

    const runSteps = L.stepCount - 1;
    const runD = L.tileD - L.landingD;
    const stepDepth = runD / runSteps;
    const stepRise = L.stairH / L.stepCount;
    const innerSpanW = hasSideWalls ? (L.tileW - L.stringerW * 2 + 0.016) : L.tileW;
    const halfD = L.tileD * 0.5;
    const halfW = L.tileW * 0.5;

    const matStone = makeMat('mat_stair_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.aoMaxY], weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_stair_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04,
        aoYRange: [0, L.aoMaxY], weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_stair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matRunner = makeMat('mat_stair_runner', 'cloth_accent', {
        color: pal.runner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_stair_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_stair_glass', 'glass_clear', {
        color: '#DCEEF8', roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_stair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const medallionDecal = makeCanvasDecal('decal_landing_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.motifBg,
            primaryColor: pal.metal,
            accentColor: pal.runner,
            transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.62, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_civic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stair_stone) matByName.mat_stair_stone.color.set(p.stone);
        if (matByName.mat_stair_trim) matByName.mat_stair_trim.color.set(p.trim);
        if (matByName.mat_stair_wood) matByName.mat_stair_wood.color.set(p.wood);
        if (matByName.mat_stair_runner) matByName.mat_stair_runner.color.set(p.runner);
        if (matByName.mat_stair_metal) matByName.mat_stair_metal.color.set(p.metal);
        if (matByName.mat_stair_glow) {
            matByName.mat_stair_glow.color.set(g);
            setDayEmissive(matByName.mat_stair_glow, g, 0.25);
            setNightEmissive(matByName.mat_stair_glow, g, 1.65);
        }
    });

    // 1. Structural Foundation Plinth (flush 2.000m x 2.000m mating base)
    const plinthH = 0.06;
    const basePlinth = markNamedPart(makeMesh(
        'stair_foundation_plinth',
        makeRoundedBox(L.tileW, plinthH, L.tileD, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matTrim
    ));
    basePlinth.position.set(0, plinthH * 0.5, 0);
    animGroup.add(basePlinth);

    // 2. Stepped Risers, Bullnose Treads & Top Landing
    const riserBoxOpts = hasSideWalls
        ? { segments: 1, smoothness: 2.4 }
        : { segments: 1, smoothness: 2.4, flatAxes: ['x'] };
    const treadBoxOpts = hasSideWalls
        ? { segments: 2, smoothness: 2.4 }
        : { segments: 2, smoothness: 2.4, flatAxes: ['x'] };

    let topLandingMesh = null;

    for (let i = 0; i < L.stepCount; i++) {
        const isLanding = i === L.stepCount - 1;
        const yTop = (i + 1) * stepRise;
        const zFront = isLanding ? (-halfD + L.landingD) : (halfD - i * stepDepth);
        const zBack = isLanding ? -halfD : (zFront - stepDepth);
        const segD = zFront - zBack;
        const riserBotY = Math.max(plinthH - 0.008, i * stepRise - 0.014);
        const riserH = Math.max(0.04, (yTop - L.treadThick) - riserBotY);

        // Under-step support block (extends down to plinth for solid watertight stair carriage)
        const supportBotY = plinthH - 0.006;
        const supportH = Math.max(0.05, (yTop - L.treadThick) - supportBotY);
        const supportD = Math.max(0.06, segD - (isLanding ? 0.0 : 0.002));
        const riserMesh = makeMesh(
            isLanding ? 'stair_landing_core' : `stair_riser_${i + 1}`,
            makeRoundedBox(innerSpanW, supportH, supportD, 0.008, riserBoxOpts),
            matStone
        );
        riserMesh.position.set(0, supportBotY + supportH * 0.5, (zFront + zBack) * 0.5);
        animGroup.add(riserMesh);

        // Bullnose tread slab
        const treadD = segD + (isLanding ? 0.016 : L.bullnoseOverhang);
        const treadCenterZ = isLanding
            ? (-halfD + treadD * 0.5)
            : (zBack + segD * 0.5 + L.bullnoseOverhang * 0.5);
        const treadW = hasSideWalls ? (innerSpanW - 0.004) : L.tileW;
        const treadGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(treadW, L.treadThick, treadD, 0.012, treadBoxOpts)
        );
        const treadMesh = makeMesh(
            isLanding ? 'stair_top_landing' : `stair_tread_${i + 1}`,
            treadGeo,
            matTrim
        );
        treadMesh.position.set(0, yTop - L.treadThick * 0.5, treadCenterZ);
        animGroup.add(treadMesh);
        if (isLanding) {
            markNamedPart(treadMesh);
            topLandingMesh = treadMesh;
        }

        // Optional woven runner carpet & brass stair rods
        if (hasRunnerAndLights) {
            const runnerThick = 0.014;
            const runnerTreadD = treadD - 0.012;
            const runnerTread = makeMesh(
                `stair_runner_tread_${i + 1}`,
                makeRoundedBox(L.runnerW, runnerThick, runnerTreadD, 0.005, 1, 2.5),
                matRunner
            );
            runnerTread.position.set(0, yTop + runnerThick * 0.5 - 0.002, treadCenterZ);
            animGroup.add(runnerTread);

            if (i > 0) {
                const prevTopY = i * stepRise;
                const runnerRiserH = stepRise - L.treadThick + 0.014;
                const runnerRiser = makeMesh(
                    `stair_runner_riser_${i + 1}`,
                    makeRoundedBox(L.runnerW, runnerRiserH, runnerThick, 0.004, 1, 2.5),
                    matRunner
                );
                runnerRiser.position.set(0, prevTopY + runnerRiserH * 0.5, zFront + runnerThick * 0.5 + 0.002);
                animGroup.add(runnerRiser);

                const rodGeo = new THREE.CylinderGeometry(L.rRod, L.rRod, L.runnerW + 0.14, 8);
                rodGeo.rotateZ(Math.PI * 0.5);
                const rodMesh = makeMesh(`stair_brass_rod_${i}`, rodGeo, matMetal);
                rodMesh.position.set(0, prevTopY + 0.014, zFront + 0.014);
                animGroup.add(rodMesh);
                rodGeo.dispose();
            }
        }
    }

    // Mount decorative landing medallion decal when runner is off (unobstructed center landing)
    if (topLandingMesh && !hasRunnerAndLights) {
        mountSurfaceDecal('landing_crest_decal', topLandingMesh, medallionDecal, [0.32, 0.32], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 3. Back-3/4 Architectural Detail (Rear Vaulted Alcove, Pilasters, Keystone, Vent Grate & Corbels)
    const rearWallH = Math.max(0.4, L.stairH - L.treadThick - plinthH);
    const alcoveW = Math.min(1.18, innerSpanW - 0.24);
    const alcoveH = Math.min(rearWallH - 0.26, 1.32);
    if (alcoveH > 0.36) {
        const rearAlcove = markNamedPart(makeMesh(
            'rear_vault_alcove',
            makeRecessedPanel(alcoveW, alcoveH, 0.16, 0.08, 0.11, 0.010, { face: '-z' }),
            matTrim
        ));
        rearAlcove.position.set(0, plinthH + alcoveH * 0.5 + 0.08, -halfD + 0.082);
        animGroup.add(rearAlcove);

        const keystoneGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude([[-0.10, 0.11], [0.10, 0.11], [0.068, -0.11], [-0.068, -0.11]], 0.048, 0.008, { axis: 'z', cornerRadius: 0.010 })
        );
        const rearKeystone = markNamedPart(makeMesh('rear_arch_keystone', keystoneGeo, matTrim));
        rearKeystone.position.set(0, plinthH + alcoveH + 0.09, -halfD - 0.018);
        animGroup.add(rearKeystone);
        keystoneGeo.dispose();

        // Iron vent grille inside recessed rear alcove
        const ventY = plinthH + alcoveH * 0.56 + 0.08;
        const ventW = alcoveW * 0.62;
        const ventH = Math.min(0.42, alcoveH * 0.44);
        const ventFrame = makeMesh(
            'rear_vent_frame',
            makeRecessedPanel(ventW, ventH, 0.036, 0.035, 0.024, 0.005, { face: '-z' }),
            matMetal
        );
        ventFrame.position.set(0, ventY, -halfD + 0.098);
        animGroup.add(ventFrame);

        const barGeo = new THREE.CylinderGeometry(0.009, 0.009, ventW - 0.06, 6);
        barGeo.rotateZ(Math.PI * 0.5);
        for (let bi = -1; bi <= 1; bi++) {
            const bar = makeMesh(`rear_vent_bar_${bi + 2}`, barGeo, matMetal);
            bar.position.set(0, ventY + bi * (ventH * 0.24), -halfD + 0.094);
            animGroup.add(bar);
        }
        barGeo.dispose();
    }

    // Rear pilasters & upper landing cornice corbels (strictly within x in [-0.996, +0.996])
    const corbelGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude([[-0.05, 0.09], [0.05, 0.09], [0.035, -0.09], [-0.035, -0.09]], 0.06, 0.008, { axis: 'z', cornerRadius: 0.008 })
    );
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pilasterX = sgn * (alcoveW * 0.5 + 0.08);
        const pilaster = makeMesh(
            `rear_pilaster_${tag}`,
            makeRoundedBox(0.11, rearWallH - 0.04, 0.055, 0.009, 1, 2.5),
            matTrim
        );
        pilaster.position.set(pilasterX, plinthH + (rearWallH - 0.04) * 0.5, -halfD - 0.012);
        animGroup.add(pilaster);

        const corbel = makeMesh(`rear_corbel_${tag}`, corbelGeo, matTrim);
        corbel.position.set(sgn * 0.44, L.stairH - L.treadThick - 0.08, -halfD - 0.016);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // 4. Side Stringer Walls, Balustrades / Low Parapets & Optional Step-Guide Lanterns
    const zBotPost = halfD - 0.14;
    const zTopPost = -halfD + 0.14;
    const yBotPostBase = stepRise;
    const yTopPostBase = L.stairH;

    if (hasSideWalls) {
        // Sloped side stringer carriage profile (extruded along X, flat outer face at x = ±1.000)
        const stringerPts = [
            [-halfD, plinthH - 0.006],
            [halfD, plinthH - 0.006],
            [halfD, stepRise + 0.14],
            [-halfD + L.landingD, L.stairH + 0.14],
            [-halfD, L.stairH + 0.14]
        ];
        const stringerGeo = makeBeveledExtrude(stringerPts, L.stringerW, 0.006, {
            axis: 'x', cornerRadius: 0.006, bevelDepth: 0.002, bevelSegments: 1
        });

        const balusterProfile = [
            [0, 0],
            [L.rBaluster * 1.35, 0],
            [L.rBaluster * 1.35, 0.06],
            [L.rBaluster * 0.85, 0.11],
            [L.rBaluster * 1.28, 0.28],
            [L.rBaluster * 0.78, 0.48],
            [L.rBaluster * 1.25, 0.58],
            [L.rBaluster * 1.25, 0.64],
            [0, 0.64]
        ];
        const balusterGeo = makeLatheProfile(balusterProfile, 10);

        const finialProfile = [
            [0, 0],
            [0.062, 0],
            [0.068, 0.025],
            [0.036, 0.055],
            [0.052, 0.105],
            [0.024, 0.145],
            [0, 0.16]
        ];
        const finialGeo = makeLatheProfile(finialProfile, 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            // Stringer wall sits cleanly flush inside x = ±1.000
            const xStr = sgn * (halfW - L.stringerW * 0.5 - 0.002);
            const stringerMesh = markNamedPart(makeMesh(`stair_stringer_${tag}`, stringerGeo, matStone));
            stringerMesh.position.set(xStr, 0, 0);
            animGroup.add(stringerMesh);

            // Outer ashlar relief blocks (strictly inset within |x| <= 0.996)
            const xTrim = sgn * (halfW - L.stringerW * 0.5 - 0.006);
            const topCapW = L.stringerW - 0.012;

            // Sloped stringer coping rail
            const slopeStart = [xTrim, stepRise + 0.14, halfD - 0.06];
            const slopeEnd = [xTrim, L.stairH + 0.14, -halfD + L.landingD];
            const copingSlope = makeStrutBetween(
                `stringer_coping_slope_${tag}`, slopeStart, slopeEnd, [topCapW * 0.52, topCapW * 0.52], matTrim,
                { embed: 0.02, radialSeg: 8, parent: animGroup }
            );
            copingSlope.scale.set(1.0, 0.55, 1.0);

            const copingLanding = makeMesh(
                `stringer_coping_landing_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(topCapW, 0.055, L.landingD - 0.02, 0.008, 1, 2.5)),
                matTrim
            );
            copingLanding.position.set(xTrim, L.stairH + 0.145, -halfD + L.landingD * 0.5);
            animGroup.add(copingLanding);

            // Bottom & Top Newel Posts (inset strictly within |x| <= 0.996)
            const postX = sgn * (halfW - L.stringerW * 0.5 - 0.006);
            const postW = L.stringerW - 0.012;
            const postH = railingStyle === 'balustrade' ? L.railH : L.railH;

            for (const [pTag, pZ, pBaseY] of [['bot', zBotPost, yBotPostBase], ['top', zTopPost, yTopPostBase]]) {
                const postHAct = postH + 0.12;
                const postMesh = markNamedPart(makeMesh(
                    `newel_post_${pTag}_${tag}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(postW, postHAct, postW, 0.012, 2, 2.5)),
                    matTrim
                ));
                postMesh.position.set(postX, pBaseY + postHAct * 0.5 - 0.04, pZ);
                animGroup.add(postMesh);

                const capY = pBaseY + postHAct - 0.04;
                const capMesh = makeMesh(
                    `newel_cap_${pTag}_${tag}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(postW + 0.012, 0.042, postW + 0.012, 0.009, 1, 2.5)),
                    matTrim
                );
                capMesh.position.set(postX, capY + 0.018, pZ);
                animGroup.add(capMesh);

                if (pTag === 'bot' && hasRunnerAndLights) {
                    // Sculpted brass & glass newel lantern on bottom posts
                    const lanternBaseY = capY + 0.04;
                    const lPed = makeMesh(`lantern_pedestal_${tag}`, makeRoundedBox(0.088, 0.036, 0.088, 0.008, 1, 2.5), matMetal);
                    lPed.position.set(postX, lanternBaseY + 0.016, pZ);
                    const lGlass = makeMesh(`lantern_glass_${tag}`, makeRoundedBox(0.084, 0.125, 0.084, 0.008, 1, 2.4), matGlass, false);
                    lGlass.position.set(postX, lanternBaseY + 0.095, pZ);
                    const lCore = makeMesh(`lantern_core_${tag}`, makeRoundedBox(0.042, 0.068, 0.042, 0.012, 1, 2.2), matGlow, false);
                    lCore.position.set(postX, lanternBaseY + 0.095, pZ);
                    const lRoof = makeMesh(
                        `lantern_roof_${tag}`,
                        bakeConvexEdgeHighlight(makeRoundedBox(0.118, 0.036, 0.118, 0.010, 1, 2.6, 0.55)),
                        matMetal
                    );
                    lRoof.position.set(postX, lanternBaseY + 0.172, pZ);
                    animGroup.add(lPed, lGlass, lCore, lRoof);
                } else {
                    const finial = makeMesh(`newel_finial_${pTag}_${tag}`, finialGeo, matMetal);
                    finial.position.set(postX, capY + 0.036, pZ);
                    animGroup.add(finial);
                }
            }

            if (railingStyle === 'balustrade') {
                // Continuous sloped timber handrail between bottom & top newels
                const railStart = [postX, yBotPostBase + L.railH + 0.02, zBotPost];
                const railMid = [postX, yTopPostBase + L.railH + 0.02, -halfD + L.landingD];
                const railEnd = [postX, yTopPostBase + L.railH + 0.02, zTopPost];
                makeStrutBetween(`handrail_slope_${tag}`, railStart, railMid, [0.044, 0.044], matWood, {
                    embed: 0.04, radialSeg: 8, parent: animGroup
                });
                makeStrutBetween(`handrail_landing_${tag}`, railMid, railEnd, [0.044, 0.044], matWood, {
                    embed: 0.04, radialSeg: 8, parent: animGroup
                });

                // Turned balusters seated cleanly on sloped stringer under the handrail
                const balusterCount = 5;
                for (let bi = 1; bi <= balusterCount; bi++) {
                    const t = bi / (balusterCount + 1);
                    const bz = zBotPost + (-halfD + L.landingD - zBotPost) * t;
                    const by = (stepRise + 0.14) + ((L.stairH + 0.14) - (stepRise + 0.14)) * t;
                    const bMesh = makeMesh(`baluster_${tag}_${bi}`, balusterGeo, matTrim);
                    bMesh.position.set(postX, by - 0.015, bz);
                    const targetH = (yBotPostBase + L.railH + 0.02 + (yTopPostBase - yBotPostBase) * t) - by + 0.03;
                    bMesh.scale.set(1, clamp(targetH / 0.64, 0.65, 1.35, 1.0), 1);
                    animGroup.add(bMesh);
                }
            } else if (railingStyle === 'low_parapet') {
                // Low sloped parapet coping beam
                const paraStart = [postX, yBotPostBase + L.railH + 0.01, zBotPost];
                const paraMid = [postX, yTopPostBase + L.railH + 0.01, -halfD + L.landingD];
                const paraEnd = [postX, yTopPostBase + L.railH + 0.01, zTopPost];
                makeStrutBetween(`parapet_rail_slope_${tag}`, paraStart, paraMid, [0.056, 0.056], matTrim, {
                    embed: 0.04, radialSeg: 8, parent: animGroup
                });
                makeStrutBetween(`parapet_rail_landing_${tag}`, paraMid, paraEnd, [0.056, 0.056], matTrim, {
                    embed: 0.04, radialSeg: 8, parent: animGroup
                });
            }
        }

        stringerGeo.dispose();
        balusterGeo.dispose();
        finialGeo.dispose();
    } else {
        // Open-flank subtle side masonry relief accents (strictly inset within |x| <= 0.996)
        const flankGeo = makeRoundedBox(0.02, 0.14, 0.24, 0.006, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const f1 = makeMesh(`flank_masonry_${tag}_1`, flankGeo, matTrim);
            f1.position.set(sgn * (halfW - 0.018), L.stairH * 0.42, -0.36);
            animGroup.add(f1);
        }
        flankGeo.dispose();
    }

    // 5. Modular 2m Sockets & Analytical Sloped OBB Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall'] });
    addSocket('exit_port', animGroup, [0, L.stairH, -1.0], [0, Math.PI, 0], { accepts: ['modular_wall'] });

    const slopeLen = Math.hypot(runD, L.stairH);
    const slopePitch = Math.atan2(L.stairH, runD);
    addCollider({
        name: 'col_stair_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairH * 0.5 - 0.08, (halfD + (-halfD + L.landingD)) * 0.5],
        rot: [slopePitch, 0, 0],
        halfExtents: [halfW, 0.12, slopeLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_top_landing',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairH * 0.5, -halfD + L.landingD * 0.5],
        halfExtents: [halfW, L.stairH * 0.5, L.landingD * 0.5],
        layer: 'architecture'
    });
    if (hasSideWalls) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            addCollider({
                name: `col_railing_${tag}`,
                type: 'box',
                parentNode: animGroup,
                center: [sgn * (halfW - L.stringerW * 0.5), L.stairH * 0.5 + L.railH * 0.5, 0],
                halfExtents: [L.stringerW * 0.5, (L.stairH + L.railH) * 0.5, halfD],
                layer: 'architecture'
            });
        }
    }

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