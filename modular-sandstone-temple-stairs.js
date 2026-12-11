// Asset: modular_sandstone_temple_stairs | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2m modular sandstone temple staircase with stepped balustrades, bronze braziers, and carved hieroglyph frieze.
export const meta = {
    id: 'modular_sandstone_temple_stairs',
    name: 'Modular Sandstone Temple Stairs',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_stairs', 'temple_module'],
    sceneTags: ['temple', 'sandstone', 'stairs', 'modular', 'dungeon', 'desert', 'ancient'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'desert_sandstone', options: ['desert_sandstone', 'sun_gold_temple', 'weathered_redrock'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairHeight: { type: 'number', group: 'proportion', default: 1.5, min: 1.0, max: 2.0, step: 0.25 },
        stepCount: { type: 'integer', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasBalustrade: { type: 'boolean', group: 'structure', default: true },
        hasBrazierPosts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Sandstone Temple Stairs',
            values: { colorway: 'desert_sandstone', accentColor: '', stairHeight: 1.5, stepCount: 6, hasBalustrade: true, hasBrazierPosts: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Steps',
            values: { colorway: 'desert_sandstone', accentColor: '', stairHeight: 1.0, stepCount: 4, hasBalustrade: false, hasBrazierPosts: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Sun Temple Ascent',
            values: { colorway: 'sun_gold_temple', accentColor: '', stairHeight: 2.0, stepCount: 8, hasBalustrade: true, hasBrazierPosts: true, nightMode: false }
        },
        night_or_state: {
            label: 'Torchlit Night Temple',
            values: { colorway: 'desert_sandstone', accentColor: '#FF9E2C', stairHeight: 1.75, stepCount: 7, hasBalustrade: true, hasBrazierPosts: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Redrock Balustrade Steps',
            values: { colorway: 'weathered_redrock', accentColor: '#00E5FF', stairHeight: 1.25, stepCount: 5, hasBalustrade: true, hasBrazierPosts: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_sandstone_temple_wall',
        'modular_sandstone_temple_pillar',
        'modular_sandstone_temple_archway',
        'sandstone_temple_brazier'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, inferSpatialPropRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['desert_sandstone', 'sun_gold_temple', 'weathered_redrock'], 'desert_sandstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairHeight = clamp(options.stairHeight, 1.0, 2.0, 1.5);
    const stepCount = clampInt(options.stepCount, 4, 8, 6);
    const hasBalustrade = options.hasBalustrade !== undefined ? Boolean(options.hasBalustrade) : true;
    const hasBrazierPosts = options.hasBrazierPosts !== undefined ? Boolean(options.hasBrazierPosts) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stairHeight, stepCount, hasBalustrade, hasBrazierPosts, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        desert_sandstone: {
            stone: '#D8B986',
            trim: '#B68F5A',
            carved: '#9A7546',
            runner: '#C59E68',
            bronze: '#6F5438',
            gold: '#D4A24C',
            flame: '#FF9E2C'
        },
        sun_gold_temple: {
            stone: '#E3C892',
            trim: '#C29A58',
            carved: '#A67E3E',
            runner: '#D2AA67',
            bronze: '#7A5B32',
            gold: '#E6B84C',
            flame: '#FFB43B'
        },
        weathered_redrock: {
            stone: '#C1805E',
            trim: '#9A5D41',
            carved: '#7D4730',
            runner: '#AE6E4D',
            bronze: '#5A463A',
            gold: '#C9974A',
            flame: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.desert_sandstone;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        stairH: stairHeight,
        stepCount,
        landingD: 0.36,
        runD: 1.64,
        nosingH: 0.048,
        nosingOverhang: 0.022,
        runnerW: hasBalustrade ? 0.88 : 1.08,
        runnerH: 0.012,
        cheekX: 0.88,
        cheekW: 0.18,
        newelW: 0.22,
        newelD: 0.26,
        railRise: 0.44,
        maxH: stairHeight + 0.85,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_temple_sandstone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, aoYRange: [0, L.maxH]
    });
    const matTrim = makeMat('mat_temple_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.85, metalness: 0.03, aoYRange: [0, L.maxH]
    });
    const matCarved = makeMat('mat_temple_carved', 'stone_mineral', {
        color: pal.carved, roughness: 0.81, metalness: 0.04, aoYRange: [0, L.maxH]
    });
    const matRunner = makeMat('mat_temple_runner', 'stone_mineral', {
        color: pal.runner, roughness: 0.83, metalness: 0.03, aoYRange: [0, L.maxH]
    });
    const matBronze = makeMat('mat_temple_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGold = makeMat('mat_temple_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matEmber = makeMat('mat_temple_ember', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.06,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matGlyphDecal = makeCanvasDecal('mat_temple_hieroglyph', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.carved,
            primaryColor: pal.stone,
            accentColor: pal.gold,
            transparentBg: true
        });
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.08, alphaTest: 0.12 });

    const matSunDecal = makeCanvasDecal('mat_temple_sunburst', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            bgColor: pal.carved,
            primaryColor: pal.gold,
            accentColor: pal.stone,
            transparentBg: true
        });
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.36, alphaTest: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.desert_sandstone;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_temple_sandstone) matByName.mat_temple_sandstone.color.set(p.stone);
        if (matByName.mat_temple_trim) matByName.mat_temple_trim.color.set(p.trim);
        if (matByName.mat_temple_carved) matByName.mat_temple_carved.color.set(p.carved);
        if (matByName.mat_temple_runner) matByName.mat_temple_runner.color.set(p.runner);
        if (matByName.mat_temple_bronze) matByName.mat_temple_bronze.color.set(p.bronze);
        if (matByName.mat_temple_gold) matByName.mat_temple_gold.color.set(p.gold);
        if (matByName.mat_temple_ember) {
            matByName.mat_temple_ember.color.set(f);
            setDayEmissive(matByName.mat_temple_ember, f, 0.35);
            setNightEmissive(matByName.mat_temple_ember, f, 1.55);
        }
    });

    const stepRise = L.stairH / L.stepCount;
    const stepRun = L.runD / L.stepCount;

    // Primary: stepped sandstone risers, nosing treads, and central carved runner inlays
    for (let i = 0; i < L.stepCount; i++) {
        const yBot = i * stepRise;
        const yTop = (i + 1) * stepRise;
        const riserH = Math.max(0.06, stepRise - L.nosingH);
        const zFront = L.tileD * 0.5 - i * stepRun;
        const zBack = -L.tileD * 0.5;
        const riserD = Math.max(0.18, (zFront - L.nosingOverhang) - zBack);
        const riserCenterZ = zBack + riserD * 0.5;

        const riserGeo = makeRoundedBox(L.tileW, riserH, riserD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
        const riserMesh = markNamedPart(makeMesh(`stair_riser_${i + 1}`, riserGeo, matStone));
        riserMesh.position.set(0, yBot + riserH * 0.5, riserCenterZ);
        animGroup.add(riserMesh);
        riserGeo.dispose();

        const treadD = Math.max(0.20, zFront - zBack);
        const treadCenterZ = zBack + treadD * 0.5;
        const treadGeo = makeRoundedBox(L.tileW, L.nosingH, treadD, 0.012, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] });
        const treadMesh = markNamedPart(makeMesh(`stair_tread_${i + 1}`, treadGeo, matTrim));
        treadMesh.position.set(0, yTop - L.nosingH * 0.5, treadCenterZ);
        animGroup.add(treadMesh);
        treadGeo.dispose();

        const visibleTreadD = (i === L.stepCount - 1) ? L.landingD : stepRun;
        const runnerD = Math.max(0.10, visibleTreadD - 0.044);
        const runnerCenterZ = zFront - visibleTreadD * 0.5;
        const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.runnerW, L.runnerH, runnerD, 0.005, 1, 2.5));
        const runnerMesh = makeMesh(`stair_runner_${i + 1}`, runnerGeo, matRunner);
        runnerMesh.position.set(0, yTop + L.runnerH * 0.5 - 0.002, runnerCenterZ);
        animGroup.add(runnerMesh);
        runnerGeo.dispose();

        // Subtle deterministic chiseled stone relief accents on riser fronts
        const ashlarW = 0.24 + rand() * 0.14;
        const ashlarH = Math.min(riserH * 0.52, 0.09);
        const ashlarX = (i % 2 === 0 ? -1 : 1) * (0.28 + rand() * 0.28);
        const ashlarGeo = makeRoundedBox(ashlarW, ashlarH, 0.020, 0.006, 1, 2.5);
        const ashlarMesh = makeMesh(`riser_ashlar_${i + 1}`, ashlarGeo, matCarved);
        ashlarMesh.position.set(ashlarX, yBot + riserH * 0.5, zFront - L.nosingOverhang + 0.004);
        ashlarMesh.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(ashlarMesh);
        ashlarGeo.dispose();
    }

    // Secondary: gilded bronze threshold bars at bottom entry and top landing
    const entryBarW = hasBalustrade ? 1.48 : 1.84;
    const entryBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(entryBarW, 0.026, 0.056, 0.008, 1, 2.6));
    const entryBar = markNamedPart(makeMesh('temple_threshold_entry', entryBarGeo, matGold));
    entryBar.position.set(0, 0.013, L.tileD * 0.5 - 0.028);
    animGroup.add(entryBar);

    const topBar = markNamedPart(makeMesh('temple_threshold_top', entryBarGeo, matGold));
    topBar.position.set(0, L.stairH + 0.010, -L.tileD * 0.5 + 0.048);
    animGroup.add(topBar);
    entryBarGeo.dispose();

    // Back-3/4 architectural detail: recessed carved temple frieze, buttress ribs & hieroglyph decal
    const backFriezeW = 1.24;
    const backFriezeH = Math.max(0.56, L.stairH - 0.34);
    const backFriezeY = L.stairH * 0.5;
    const backFriezeGeo = makeRecessedPanel(backFriezeW, backFriezeH, 0.09, 0.075, 0.045, 0.010, { upAxis: '-z' });
    const backFrieze = markNamedPart(makeMesh('back_temple_frieze', backFriezeGeo, matCarved));
    backFrieze.position.set(0, backFriezeY, -L.tileD * 0.5 + 0.028);
    animGroup.add(backFrieze);
    backFriezeGeo.dispose();

    mountSurfaceDecal('back_hieroglyph_decal', backFrieze, matGlyphDecal, [backFriezeW * 0.72, backFriezeH * 0.68], {
        face: '-z',
        surfaceOffset: 0.005,
        insideRecess: true,
        recessDepth: 0.045,
        conformToSurface: 'auto'
    });

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.stairH - 0.14, 0.08, 0.010, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const buttress = makeMesh(`back_buttress_${tag}`, buttressGeo, matTrim);
        buttress.position.set(sgn * 0.74, (L.stairH - 0.14) * 0.5, -L.tileD * 0.5 + 0.024);
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    // Subtle side-face stone masonry bands (inset strictly inside x in [-0.992, +0.992])
    const sideKeyGeo = makeRoundedBox(0.028, 0.12, 0.36, 0.006, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideKey = makeMesh(`side_masonry_key_${tag}`, sideKeyGeo, matCarved);
        sideKey.position.set(sgn * 0.976, L.stairH * 0.48, -0.52);
        animGroup.add(sideKey);
    }
    sideKeyGeo.dispose();

    // Structure Knob 1: Stepped temple balustrades, corner newels, bronze rings & lotus obelisk finials
    const frontPostTopY = stepRise + L.railRise;
    const rearPostTopY = L.stairH + L.railRise;
    if (hasBalustrade) {
        const cheekProfile = [
            [L.tileD * 0.5 - 0.18, stepRise - 0.02],
            [-L.tileD * 0.5 + 0.18, L.stairH - 0.02],
            [-L.tileD * 0.5 + 0.18, rearPostTopY - 0.04],
            [L.tileD * 0.5 - 0.18, frontPostTopY - 0.06]
        ];
        const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekProfile, L.cheekW, 0.012, {
            axis: 'x', cornerRadius: 0.012, bevelSegments: 2
        }));

        const copingProfile = [
            [L.tileD * 0.5 - 0.14, frontPostTopY - 0.07],
            [-L.tileD * 0.5 + 0.14, rearPostTopY - 0.05],
            [-L.tileD * 0.5 + 0.14, rearPostTopY + 0.025],
            [L.tileD * 0.5 - 0.14, frontPostTopY + 0.005]
        ];
        const copingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(copingProfile, L.cheekW + 0.036, 0.008, {
            axis: 'x', cornerRadius: 0.008, bevelSegments: 2
        }));

        const frontNewelH = frontPostTopY - stepRise + 0.04;
        const frontNewelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelW, frontNewelH, L.newelD, 0.014, 2, 2.5));
        const frontCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelW + 0.02, 0.055, L.newelD + 0.02, 0.010, 1, 2.5));

        const rearNewelH = L.railRise + 0.08;
        const rearNewelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelW, rearNewelH, L.newelD, 0.014, 2, 2.5));
        const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelW + 0.02, 0.055, L.newelD + 0.02, 0.010, 1, 2.5));

        const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.0, 0.0],
            [0.072, 0.0],
            [0.078, 0.03],
            [0.054, 0.06],
            [0.062, 0.11],
            [0.034, 0.19],
            [0.0, 0.24]
        ], 8));

        const ringMountGeo = makeRoundedBox(0.032, 0.075, 0.075, 0.008, 1, 2.5);
        const ringGeo = new THREE.TorusGeometry(0.046, 0.011, 6, 12);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cheek = markNamedPart(makeMesh(`balustrade_cheek_${tag}`, cheekGeo, matStone));
            cheek.position.set(sgn * L.cheekX, 0, 0);
            animGroup.add(cheek);

            const coping = makeMesh(`balustrade_coping_${tag}`, copingGeo, matTrim);
            coping.position.set(sgn * L.cheekX, 0, 0);
            animGroup.add(coping);

            const frontNewel = markNamedPart(makeMesh(`newel_front_${tag}`, frontNewelGeo, matTrim));
            frontNewel.position.set(sgn * L.cheekX, stepRise - 0.02 + frontNewelH * 0.5, L.tileD * 0.5 - 0.15);
            animGroup.add(frontNewel);

            const frontCap = makeMesh(`newel_front_cap_${tag}`, frontCapGeo, matCarved);
            frontCap.position.set(sgn * L.cheekX, frontPostTopY + 0.035, L.tileD * 0.5 - 0.15);
            animGroup.add(frontCap);

            mountSurfaceDecal(`newel_sun_decal_${tag}`, frontNewel, matSunDecal, [0.14, 0.14], {
                face: '+z',
                surfaceOffset: 0.005,
                conformToSurface: 'auto'
            });

            const rearNewel = markNamedPart(makeMesh(`newel_rear_${tag}`, rearNewelGeo, matTrim));
            rearNewel.position.set(sgn * L.cheekX, L.stairH - 0.02 + rearNewelH * 0.5, -L.tileD * 0.5 + 0.15);
            animGroup.add(rearNewel);

            const rearCap = makeMesh(`newel_rear_cap_${tag}`, rearCapGeo, matCarved);
            rearCap.position.set(sgn * L.cheekX, rearPostTopY + 0.065, -L.tileD * 0.5 + 0.15);
            animGroup.add(rearCap);

            const finial = markNamedPart(makeMesh(`newel_finial_${tag}`, finialGeo, matGold));
            finial.position.set(sgn * L.cheekX, rearPostTopY + 0.085, -L.tileD * 0.5 + 0.15);
            animGroup.add(finial);

            // Inner bronze tie-ring hardware on cheek wall
            const ringMount = makeMesh(`cheek_ring_mount_${tag}`, ringMountGeo, matBronze);
            ringMount.position.set(sgn * (L.cheekX - L.cheekW * 0.5 - 0.008), L.stairH * 0.58 + 0.18, 0.02);
            animGroup.add(ringMount);

            const ring = makeMesh(`cheek_bronze_ring_${tag}`, ringGeo, matGold);
            ring.position.set(sgn * (L.cheekX - L.cheekW * 0.5 - 0.026), L.stairH * 0.58 + 0.14, 0.02);
            ring.rotation.y = Math.PI * 0.5;
            animGroup.add(ring);
        }

        cheekGeo.dispose();
        copingGeo.dispose();
        frontNewelGeo.dispose();
        frontCapGeo.dispose();
        rearNewelGeo.dispose();
        rearCapGeo.dispose();
        finialGeo.dispose();
        ringMountGeo.dispose();
        ringGeo.dispose();
    }

    // Structure Knob 2: Carved sandstone pedestals + hammered bronze temple braziers with glowing flames
    if (hasBrazierPosts) {
        const brazierBaseY = hasBalustrade ? frontPostTopY + 0.055 : stepRise + 0.24;
        const brazierZ = L.tileD * 0.5 - 0.15;

        const standPedestalGeo = !hasBalustrade
            ? bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.28, 0.22, 0.012, 2, 2.5))
            : null;

        const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.0, 0.0],
            [0.072, 0.0],
            [0.062, 0.032],
            [0.044, 0.062],
            [0.095, 0.105],
            [0.118, 0.155],
            [0.108, 0.172],
            [0.088, 0.165],
            [0.070, 0.118],
            [0.0, 0.105]
        ], 12));

        const collarGeo = makeLatheProfile([
            [0.0, 0.0],
            [0.088, 0.0],
            [0.096, 0.018],
            [0.082, 0.032],
            [0.0, 0.032]
        ], 10);

        const emberGeo = makeFaceted(new THREE.DodecahedronGeometry(0.062, 0));
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.054, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            if (standPedestalGeo) {
                const ped = markNamedPart(makeMesh(`brazier_pedestal_${tag}`, standPedestalGeo, matTrim));
                ped.position.set(sgn * L.cheekX, stepRise - 0.02 + 0.14, brazierZ);
                animGroup.add(ped);
            }

            const collar = makeMesh(`brazier_collar_${tag}`, collarGeo, matGold);
            collar.position.set(sgn * L.cheekX, brazierBaseY - 0.008, brazierZ);
            animGroup.add(collar);

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matBronze));
            bowl.position.set(sgn * L.cheekX, brazierBaseY + 0.018, brazierZ);
            animGroup.add(bowl);

            const ember = makeMesh(`brazier_ember_${tag}`, emberGeo, matEmber, false);
            ember.position.set(sgn * L.cheekX, brazierBaseY + 0.145, brazierZ);
            ember.scale.set(1.0, 0.65, 1.0);
            animGroup.add(ember);

            const flame = markNamedPart(makeMesh(`brazier_flame_${tag}`, flameGeo, matEmber, false));
            flame.position.set(sgn * L.cheekX, brazierBaseY + 0.225, brazierZ);
            flame.scale.set(0.85, 1.55, 0.85);
            animGroup.add(flame);
        }

        if (standPedestalGeo) standPedestalGeo.dispose();
        bowlGeo.dispose();
        collarGeo.dispose();
        emberGeo.dispose();
        flameGeo.dispose();
    }

    // Standard modular 2m sockets + entry/exit ports
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall'] });
    addSocket('exit_port', animGroup, [0, L.stairH, -1.0], [0, Math.PI, 0], { accepts: ['modular_wall'] });

    // Analytical OBB ramp collider + top landing + optional balustrades
    const slopeAngle = Math.atan2(L.stairH, L.runD);
    const rampLen = Math.hypot(L.runD, L.stairH);
    addCollider({
        name: 'col_stairs_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairH * 0.5 - 0.06, L.tileD * 0.5 - L.runD * 0.5],
        rot: [slopeAngle, 0, 0],
        halfExtents: [L.tileW * 0.5, 0.14, rampLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_landing_top',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairH * 0.5, -L.tileD * 0.5 + L.landingD * 0.5],
        halfExtents: [L.tileW * 0.5, L.stairH * 0.5, L.landingD * 0.5],
        layer: 'architecture'
    });
    if (hasBalustrade) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            addCollider({
                name: `col_balustrade_${tag}`,
                type: 'box',
                parentNode: animGroup,
                center: [sgn * L.cheekX, (frontPostTopY + rearPostTopY) * 0.5 - 0.16, 0],
                rot: [slopeAngle, 0, 0],
                halfExtents: [L.newelW * 0.5, L.railRise * 0.5, rampLen * 0.52],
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