// Asset: dungeon_stone_stairs | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m dungeon stone staircase with rear vaulted alcove, configurable balustrades, and brazier sconces.

export const meta = {
    id: 'dungeon_stone_stairs',
    name: 'Dungeon Stone Stairs',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'traversable_stairs', 'dungeon_elevation'],
    sceneTags: ['dungeon', 'stairs', 'modular', 'stone', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_keep', 'mossy_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairHeight: { type: 'number', group: 'proportion', default: 1.5, min: 1.0, max: 2.0, step: 0.25 },
        stepCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        balustradeStyle: { type: 'select', group: 'structure', default: 'parapet_brazier', options: ['parapet_brazier', 'iron_rail', 'open_ruin'] },
        hasWallSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Parapet Stairs',
            values: { colorway: 'crypt_slate', accentColor: '', stairHeight: 1.5, stepCount: 6, balustradeStyle: 'parapet_brazier', hasWallSconces: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Ruin Steps',
            values: { colorway: 'crypt_slate', accentColor: '', stairHeight: 1.0, stepCount: 4, balustradeStyle: 'open_ruin', hasWallSconces: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Keep Ascent',
            values: { colorway: 'sandstone_keep', accentColor: '', stairHeight: 2.0, stepCount: 8, balustradeStyle: 'parapet_brazier', hasWallSconces: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Iron Rail Night',
            values: { colorway: 'crypt_slate', accentColor: '#FF9E2C', stairHeight: 1.5, stepCount: 6, balustradeStyle: 'iron_rail', hasWallSconces: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Iron Stairs',
            values: { colorway: 'mossy_ruin', accentColor: '#3FB950', stairHeight: 1.75, stepCount: 7, balustradeStyle: 'iron_rail', hasWallSconces: false, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_arch_wall', 'dungeon_floor_grate', 'dungeon_corner_pillar', 'dungeon_iron_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_keep', 'mossy_ruin'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairHeight = clamp(options.stairHeight, 1.0, 2.0, 1.5);
    const stepCount = clampInt(options.stepCount, 4, 8, 6);
    const balustradeStyle = pick(options.balustradeStyle, ['parapet_brazier', 'iron_rail', 'open_ruin'], 'parapet_brazier');
    const hasWallSconces = options.hasWallSconces !== undefined ? Boolean(options.hasWallSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stairHeight, stepCount, balustradeStyle, hasWallSconces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#68717E', trim: '#4B5260', tread: '#7A8391', wood: '#5E3D24', iron: '#343A44', brass: '#C89844', flame: '#FF9E2C' },
        sandstone_keep: { stone: '#C4A87E', trim: '#8F7655', tread: '#D1B892', wood: '#6E4726', iron: '#3A3E46', brass: '#D4A24C', flame: '#FF9E2C' },
        mossy_ruin: { stone: '#5F6E64', trim: '#434F47', tread: '#6E7D73', wood: '#4D3828', iron: '#2E343B', brass: '#B6934A', flame: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const stepRiseVal = stairHeight / stepCount;
    const landingDepthVal = 0.44;
    const runDepthVal = 2.0 - landingDepthVal;
    const stepDepthVal = runDepthVal / Math.max(1, stepCount - 1);
    const treadThickVal = Math.min(0.064, stepRiseVal * 0.34);
    const cheekWidthVal = balustradeStyle === 'parapet_brazier' ? 0.24 : 0.18;
    const parapetExtraVal = balustradeStyle === 'parapet_brazier' ? 0.56 : (balustradeStyle === 'iron_rail' ? 0.72 : 0.14);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        stairH: stairHeight,
        totalH: stairHeight + parapetExtraVal,
        plinthH: 0.075,
        rearWallD: 0.22,
        landingD: landingDepthVal,
        runD: runDepthVal,
        stepCount,
        stepRise: stepRiseVal,
        stepDepth: stepDepthVal,
        treadThick: treadThickVal,
        cheekW: cheekWidthVal,
        treadW: 2.0 - cheekWidthVal * 2 + 0.024,
        parapetH: 0.54,
        railH: 0.72,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_stair_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_stair_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.totalH]
    });
    const matTread = makeMat('mat_stair_tread', 'stone_mineral', {
        color: pal.tread, roughness: 0.80, metalness: 0.03, aoYRange: [0, L.totalH]
    });
    const matWood = makeMat('mat_stair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matIron = makeMat('mat_stair_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_stair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_stair_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matLandingDecal = makeCanvasDecal('mat_stair_landing_medallion', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim, primaryColor: pal.tread, accentColor: pal.brass, transparentBg: true
        });
    }, { size: 256, roughness: 0.76, metalness: 0.12, clipCircle: true, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_stair_stone) matByName.mat_stair_stone.color.set(p.stone);
        if (matByName.mat_stair_trim) matByName.mat_stair_trim.color.set(p.trim);
        if (matByName.mat_stair_tread) matByName.mat_stair_tread.color.set(p.tread);
        if (matByName.mat_stair_wood) matByName.mat_stair_wood.color.set(p.wood);
        if (matByName.mat_stair_iron) matByName.mat_stair_iron.color.set(p.iron);
        if (matByName.mat_stair_brass) matByName.mat_stair_brass.color.set(p.brass);
        if (matByName.mat_stair_flame) {
            matByName.mat_stair_flame.color.set(f);
            setDayEmissive(matByName.mat_stair_flame, f, 0.35);
            setNightEmissive(matByName.mat_stair_flame, f, 1.55);
        }
    });

    // 1. Primary Flush 2.0m Base Plinth & Rear Mating Wall (flatAxes: ['x'] for seamless 2m snap)
    const basePlinth = markNamedPart(makeMesh(
        'stair_base_plinth',
        makeRoundedBox(L.tileW, L.plinthH, L.tileD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    basePlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(basePlinth);

    const rearWallH = Math.max(0.24, L.stairH - L.treadThick - L.plinthH);
    const rearWall = markNamedPart(makeMesh(
        'stair_rear_wall',
        makeRoundedBox(L.tileW, rearWallH, L.rearWallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    rearWall.position.set(0, L.plinthH + rearWallH * 0.5, -L.tileD * 0.5 + L.rearWallD * 0.5);
    animGroup.add(rearWall);

    // 2. Solid Monolithic Sloped Masonry Carriage (inset from outer cheeks & below treads to prevent coplanar faces)
    const carriageTopY = Math.max(L.plinthH + 0.06, L.stairH - L.treadThick - 0.018);
    const carriageFrontY = Math.max(L.plinthH + 0.02, L.stepRise - L.treadThick - 0.012);
    const carriagePts = [
        [-L.tileD * 0.5 + L.rearWallD - 0.015, L.plinthH - 0.008],
        [L.tileD * 0.5 - 0.045, L.plinthH - 0.008],
        [L.tileD * 0.5 - 0.045, carriageFrontY],
        [-L.tileD * 0.5 + L.landingD + 0.02, carriageTopY],
        [-L.tileD * 0.5 + L.rearWallD - 0.015, carriageTopY]
    ];
    const carriageGeo = makeBeveledExtrude(carriagePts, L.tileW - 0.036, 0.006, { axis: 'x', cornerRadius: 0.008 });
    const carriageMesh = markNamedPart(makeMesh('stair_masonry_carriage', carriageGeo, matStone));
    carriageMesh.position.set(0, 0, 0);
    animGroup.add(carriageMesh);
    carriageGeo.dispose();

    // 3. Individual Non-Overlapping Stone Risers, Overhanging Treads & Iron Nosing Brackets
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.024, 0.036, 0.004, 1, 2.6));
    let topLandingMesh = null;

    for (let i = 0; i < L.stepCount; i++) {
        const isLanding = i === L.stepCount - 1;
        const botY = i * L.stepRise;
        const topY = (i + 1) * L.stepRise;
        const zFront = L.tileD * 0.5 - i * L.stepDepth;
        const zBack = isLanding ? -L.tileD * 0.5 : (zFront - L.stepDepth);

        const riserBot = Math.max(L.plinthH - 0.006, botY - 0.014);
        const riserTop = topY - L.treadThick + 0.006;
        const riserH = Math.max(0.04, riserTop - riserBot);
        const riserD = 0.075;
        const riserW = L.treadW - 0.022;

        const riserGeo = makeRoundedBox(riserW, riserH, riserD, 0.006, 1, L.smoothness);
        const riserMesh = makeMesh(`stair_riser_${i + 1}`, riserGeo, matTrim);
        riserMesh.position.set(0, riserBot + riserH * 0.5, zFront - riserD * 0.5 - 0.012);
        animGroup.add(riserMesh);
        riserGeo.dispose();

        const noseOverhang = 0.014;
        const treadBackEmbed = isLanding ? 0.0 : 0.014;
        const treadD = (zFront + noseOverhang) - (zBack - treadBackEmbed);
        const treadW = isLanding ? (L.tileW - 0.016) : L.treadW;
        const treadGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(treadW, L.treadThick, treadD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: isLanding ? ['x'] : [] })
        );
        const treadMesh = makeMesh(isLanding ? 'stair_top_landing' : `stair_tread_${i + 1}`, treadGeo, matTread);
        treadMesh.position.set(0, topY - L.treadThick * 0.5, (zBack - treadBackEmbed) + treadD * 0.5);
        if (!isLanding && balustradeStyle === 'open_ruin') {
            treadMesh.rotation.z = (rand() - 0.5) * 0.016;
        }
        animGroup.add(treadMesh);
        if (isLanding) {
            markNamedPart(treadMesh);
            topLandingMesh = treadMesh;
        }
        treadGeo.dispose();

        if (i % 2 === 0 || isLanding) {
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const brk = makeMesh(`stair_step_clamp_${i + 1}_${tag}`, bracketGeo, matIron);
                brk.position.set(sgn * (L.treadW * 0.5 - 0.065), topY - L.treadThick * 0.48, zFront + noseOverhang - 0.012);
                animGroup.add(brk);
            }
        }
    }
    bracketGeo.dispose();

    if (topLandingMesh) {
        const medallionSize = Math.min(0.36, L.landingD * 0.78);
        mountSurfaceDecal('stair_landing_medallion', topLandingMesh, matLandingDecal, [medallionSize, medallionSize], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 4. Rear Under-Stair Vaulted Alcove, Timber Lintel & Forged Iron Grate (Back-3/4 Polish)
    const alcoveW = 0.96;
    const alcoveH = Math.min(1.18, Math.max(0.56, rearWallH - 0.18));
    const alcoveY = L.plinthH + alcoveH * 0.5 + 0.03;
    const alcoveZ = -L.tileD * 0.5 + 0.06;

    const rearAlcove = markNamedPart(makeMesh(
        'stair_rear_alcove',
        makeRecessedPanel(alcoveW, alcoveH, 0.14, 0.07, 0.11, 0.008, { face: '-z' }),
        matTrim
    ));
    rearAlcove.position.set(0, alcoveY, alcoveZ);
    animGroup.add(rearAlcove);

    const lintelMesh = markNamedPart(makeMesh(
        'stair_rear_lintel',
        makeRoundedBox(alcoveW + 0.16, 0.09, 0.08, 0.010, 1, L.smoothness),
        matWood
    ));
    lintelMesh.position.set(0, alcoveY + alcoveH * 0.5 + 0.04, -L.tileD * 0.5 + 0.02);
    animGroup.add(lintelMesh);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.085, 0.095], [0.085, 0.095], [0.055, -0.095], [-0.055, -0.095]],
        0.09, 0.008, { axis: 'z', cornerRadius: 0.008 }
    ));
    const rearKeystone = markNamedPart(makeMesh('stair_rear_keystone', keystoneGeo, matTrim));
    rearKeystone.position.set(0, alcoveY + alcoveH * 0.5 + 0.045, -L.tileD * 0.5 - 0.005);
    animGroup.add(rearKeystone);
    keystoneGeo.dispose();

    const rBar = 0.014;
    const barGeo = new THREE.CylinderGeometry(rBar, rBar, alcoveH - 0.12, 8);
    for (let bi = -1; bi <= 1; bi++) {
        const bar = makeMesh(`stair_rear_grate_${bi + 2}`, barGeo, matIron);
        bar.position.set(bi * 0.24, alcoveY, -L.tileD * 0.5 + 0.025);
        animGroup.add(bar);
    }
    barGeo.dispose();

    const ashlarGeo = makeRoundedBox(0.22, 0.12, 0.028, 0.007, 1, 2.5);
    const ashlarSpecs = [
        [-0.72, L.plinthH + rearWallH * 0.34, -L.tileD * 0.5 - 0.008],
        [0.74, L.plinthH + rearWallH * 0.68, -L.tileD * 0.5 - 0.008],
        [-0.76, L.plinthH + rearWallH * 0.76, -L.tileD * 0.5 - 0.008],
        [0.70, L.plinthH + rearWallH * 0.24, -L.tileD * 0.5 - 0.008]
    ];
    for (let ai = 0; ai < ashlarSpecs.length; ai++) {
        const stoneBlock = makeMesh(`stair_rear_ashlar_${ai + 1}`, ashlarGeo, matTrim);
        stoneBlock.position.set(ashlarSpecs[ai][0], ashlarSpecs[ai][1], ashlarSpecs[ai][2]);
        animGroup.add(stoneBlock);
    }
    ashlarGeo.dispose();

    // 5. Side Cheek Walls & Configurable Balustrade Structure (Strictly within x in [-0.994, +0.994])
    const cheekCenterX = L.tileW * 0.5 - L.cheekW * 0.5 - 0.008;
    const frontPostZ = L.tileD * 0.5 - 0.13;
    const rearPostZ = -L.tileD * 0.5 + 0.15;
    const sconceAnchors = [];

    if (balustradeStyle === 'parapet_brazier') {
        const parapetPts = [
            [-L.tileD * 0.5 + 0.02, L.plinthH - 0.006],
            [L.tileD * 0.5 - 0.02, L.plinthH - 0.006],
            [L.tileD * 0.5 - 0.02, L.stepRise + L.parapetH * 0.72],
            [-L.tileD * 0.5 + L.landingD, L.stairH + L.parapetH],
            [-L.tileD * 0.5 + 0.02, L.stairH + L.parapetH]
        ];
        const parapetGeo = makeBeveledExtrude(parapetPts, L.cheekW - 0.014, 0.008, { axis: 'x', cornerRadius: 0.008 });
        const copingSlantLen = Math.hypot(L.runD - 0.18, L.stairH - L.stepRise + L.parapetH * 0.28);
        const copingAngle = Math.atan2(L.stairH - L.stepRise + L.parapetH * 0.28, L.runD - 0.18);
        const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW + 0.016, 0.068, copingSlantLen, 0.010, 1, L.smoothness));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const parapet = markNamedPart(makeMesh(`stair_parapet_${tag}`, parapetGeo, matStone));
            parapet.position.set(sgn * cheekCenterX, 0, 0);
            animGroup.add(parapet);

            const coping = makeMesh(`stair_coping_${tag}`, copingGeo, matTrim);
            const midZ = (frontPostZ + (-L.tileD * 0.5 + L.landingD)) * 0.5;
            const midY = ((L.stepRise + L.parapetH * 0.72) + (L.stairH + L.parapetH)) * 0.5 + 0.028;
            coping.position.set(sgn * (cheekCenterX - 0.008), midY, midZ);
            coping.rotation.x = copingAngle;
            animGroup.add(coping);

            const fNewelH = L.stepRise + L.parapetH * 0.88;
            const fNewel = markNamedPart(makeMesh(
                `stair_newel_front_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW + 0.012, fNewelH, 0.24, 0.012, 1, L.smoothness)),
                matTrim
            ));
            fNewel.position.set(sgn * (cheekCenterX - 0.006), L.plinthH + fNewelH * 0.5 - 0.006, frontPostZ);
            animGroup.add(fNewel);

            const fCap = makeMesh(`stair_newel_cap_front_${tag}`, makeRoundedBox(L.cheekW + 0.028, 0.056, 0.26, 0.010, 1, L.smoothness), matTread);
            fCap.position.set(sgn * (cheekCenterX - 0.014), L.plinthH + fNewelH + 0.016, frontPostZ);
            animGroup.add(fCap);

            const rNewelH = L.stairH + L.parapetH + 0.08;
            const rNewel = markNamedPart(makeMesh(
                `stair_newel_rear_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW + 0.012, rNewelH, 0.26, 0.012, 1, L.smoothness)),
                matTrim
            ));
            rNewel.position.set(sgn * (cheekCenterX - 0.006), L.plinthH + rNewelH * 0.5 - 0.006, rearPostZ);
            animGroup.add(rNewel);

            const rCap = makeMesh(`stair_newel_cap_rear_${tag}`, makeRoundedBox(L.cheekW + 0.028, 0.056, 0.28, 0.010, 1, L.smoothness), matTread);
            rCap.position.set(sgn * (cheekCenterX - 0.014), L.plinthH + rNewelH + 0.016, rearPostZ);
            animGroup.add(rCap);

            sconceAnchors.push({ tag, x: sgn * (cheekCenterX - 0.014), y: L.plinthH + fNewelH + 0.044, z: frontPostZ });
        }
        parapetGeo.dispose();
        copingGeo.dispose();
    } else {
        const curbPts = [
            [-L.tileD * 0.5 + 0.02, L.plinthH - 0.006],
            [L.tileD * 0.5 - 0.02, L.plinthH - 0.006],
            [L.tileD * 0.5 - 0.02, L.stepRise + 0.08],
            [-L.tileD * 0.5 + L.landingD, L.stairH + 0.08],
            [-L.tileD * 0.5 + 0.02, L.stairH + 0.08]
        ];
        const curbGeo = makeBeveledExtrude(curbPts, L.cheekW - 0.012, 0.006, { axis: 'x', cornerRadius: 0.008 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const curb = markNamedPart(makeMesh(`stair_curb_${tag}`, curbGeo, matTrim));
            curb.position.set(sgn * cheekCenterX, 0, 0);
            animGroup.add(curb);

            const postX = sgn * (cheekCenterX - 0.01);
            if (balustradeStyle === 'iron_rail') {
                const postSpecs = [
                    { idx: 1, z: frontPostZ, baseY: L.stepRise + 0.06 },
                    { idx: 2, z: 0.16, baseY: L.stepRise + (L.stairH - L.stepRise) * 0.48 + 0.06 },
                    { idx: 3, z: -L.tileD * 0.5 + L.landingD + 0.02, baseY: L.stairH + 0.06 },
                    { idx: 4, z: rearPostZ, baseY: L.stairH + 0.06 }
                ];
                for (const ps of postSpecs) {
                    const stBase = makeMesh(`stair_stanchion_base_${tag}_${ps.idx}`, makeRoundedBox(0.085, 0.042, 0.085, 0.008, 1, 2.6), matIron);
                    stBase.position.set(postX, ps.baseY + 0.016, ps.z);
                    const stRod = makeMesh(`stair_stanchion_${tag}_${ps.idx}`, makeRoundedBox(0.036, L.railH, 0.036, 0.006, 1, 2.6), matIron);
                    stRod.position.set(postX, ps.baseY + L.railH * 0.5, ps.z);
                    const finial = makeMesh(`stair_stanchion_finial_${tag}_${ps.idx}`, makeFaceted(new THREE.OctahedronGeometry(0.032, 0)), matBrass);
                    finial.position.set(postX, ps.baseY + L.railH + 0.024, ps.z);
                    animGroup.add(stBase, stRod, finial);
                }

                const pFrontTop = [postX, postSpecs[0].baseY + L.railH - 0.04, postSpecs[0].z];
                const pLandTop = [postX, postSpecs[2].baseY + L.railH - 0.04, postSpecs[2].z];
                const pRearTop = [postX, postSpecs[3].baseY + L.railH - 0.04, postSpecs[3].z];
                makeStrutBetween(`stair_handrail_slope_${tag}`, pFrontTop, pLandTop, 0.022, matIron, { embed: 0.015, radialSeg: 8, parent: animGroup });
                makeStrutBetween(`stair_handrail_top_${tag}`, pLandTop, pRearTop, 0.022, matIron, { embed: 0.015, radialSeg: 8, parent: animGroup });

                const pFrontMid = [postX, postSpecs[0].baseY + L.railH * 0.48, postSpecs[0].z];
                const pLandMid = [postX, postSpecs[2].baseY + L.railH * 0.48, postSpecs[2].z];
                makeStrutBetween(`stair_midrail_slope_${tag}`, pFrontMid, pLandMid, 0.014, matIron, { embed: 0.012, radialSeg: 8, parent: animGroup });

                sconceAnchors.push({ tag, x: postX, y: postSpecs[0].baseY + L.railH + 0.035, z: frontPostZ });
            } else {
                const capFront = makeMesh(`stair_ruin_cap_front_${tag}`, makeRoundedBox(L.cheekW - 0.01, 0.11, 0.24, 0.010, 1, L.smoothness), matStone);
                capFront.position.set(sgn * (cheekCenterX - 0.004), L.stepRise + 0.11, frontPostZ);
                capFront.rotation.z = sgn * (0.02 + rand() * 0.025);
                const capRear = makeMesh(`stair_ruin_cap_rear_${tag}`, makeRoundedBox(L.cheekW - 0.01, 0.11, 0.26, 0.010, 1, L.smoothness), matStone);
                capRear.position.set(sgn * (cheekCenterX - 0.004), L.stairH + 0.11, rearPostZ);
                animGroup.add(capFront, capRear);

                sconceAnchors.push({ tag, x: sgn * (cheekCenterX - 0.004), y: L.stepRise + 0.165, z: frontPostZ });
            }
        }
        curbGeo.dispose();
    }

    // 6. Optional Forged Iron Brazier Sconces (Watertight Lathe Bowl + Localized Emissive Flame)
    if (hasWallSconces) {
        const bowlGeo = makeLatheProfile([
            [0, 0.0],
            [0.055, 0.0],
            [0.042, 0.045],
            [0.095, 0.105],
            [0.105, 0.145],
            [0.082, 0.145],
            [0.068, 0.095],
            [0, 0.095]
        ], 12);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.062, 1));
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.052, 0));

        for (const anc of sconceAnchors) {
            const bowl = markNamedPart(makeMesh(`stair_brazier_bowl_${anc.tag}`, bowlGeo, matIron));
            bowl.position.set(anc.x, anc.y - 0.008, anc.z);
            const ringTrim = makeMesh(`stair_brazier_ring_${anc.tag}`, new THREE.TorusGeometry(0.098, 0.010, 6, 12), matBrass);
            ringTrim.rotation.x = Math.PI * 0.5;
            ringTrim.position.set(anc.x, anc.y + 0.132, anc.z);
            const embers = makeMesh(`stair_brazier_embers_${anc.tag}`, emberGeo, matFlame, false);
            embers.scale.set(1.0, 0.55, 1.0);
            embers.position.set(anc.x, anc.y + 0.128, anc.z);
            const flame = makeMesh(`stair_brazier_flame_${anc.tag}`, flameGeo, matFlame, false);
            flame.scale.set(0.75, 1.45, 0.75);
            flame.position.set(anc.x, anc.y + 0.205, anc.z);
            animGroup.add(bowl, ringTrim, embers, flame);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
        flameGeo.dispose();
    }

    // 7. Asymmetric Hero Accent: Forged Iron Dungeon Mooring Ring on Left Top Landing
    const ringPlate = markNamedPart(makeMesh(
        'stair_shackle_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.022, 0.11, 0.006, 1, 2.6)),
        matIron
    ));
    ringPlate.position.set(0.56, L.stairH + 0.006, -0.78);
    const rShackle = 0.042;
    const shackleRing = makeMesh('stair_shackle_ring', new THREE.TorusGeometry(rShackle, 0.009, 6, 12), matIron);
    shackleRing.position.set(0.56, L.stairH + 0.026, -0.74);
    shackleRing.rotation.x = Math.PI * 0.36;
    animGroup.add(ringPlate, shackleRing);

    // 8. Standard Modular Sockets & Analytical OBB Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.stairH, -0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    const rampPitch = Math.atan2(L.stairH, L.runD);
    const rampLen = Math.hypot(L.runD, L.stairH);
    addCollider({
        name: 'col_stair_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairH * 0.46, L.landingD * 0.5],
        rot: [rampPitch, 0, 0],
        halfExtents: [L.tileW * 0.5, 0.14, rampLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_stair_landing',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairH * 0.5, -L.tileD * 0.5 + L.landingD * 0.5],
        halfExtents: [L.tileW * 0.5, L.stairH * 0.5, L.landingD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_stair_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.tileW * 0.5, L.plinthH * 0.5, L.tileD * 0.5],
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