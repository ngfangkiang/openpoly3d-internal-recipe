// Asset: ancient_egypt_sphinx_statue | Pack: ancient_egypt | OpenPoly3D V1.0 Recipe
// Monumental Great Sphinx Guardian Statue on stepped sandstone plinth with Nemes headdress, Dream Stele & braziers.
// Archetype: #15 nature_structure | Rig: static_diorama | Pivot: bottom-center (+Z front)

export const meta = {
    id: 'ancient_egypt_sphinx_statue',
    name: 'Great Sphinx Guardian Statue',
    pack: 'ancient_egypt',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['monument_landmark', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['sphinx', 'statue', 'ancient_egypt', 'monument', 'desert', 'sandstone', 'vinyl_chibi'],
    region: ['ancient_egypt'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'giza_limestone', options: ['giza_limestone', 'obsidian_gold', 'desert_terracotta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        hasTempleBraziers: { type: 'boolean', group: 'structure', default: true },
        hasRoyalUraeus: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Giza Limestone Sphinx',
            values: { colorway: 'giza_limestone', accentColor: '', bodyLength: 5.6, hasTempleBraziers: true, hasRoyalUraeus: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Desert Relic',
            values: { colorway: 'desert_terracotta', accentColor: '', bodyLength: 4.8, hasTempleBraziers: false, hasRoyalUraeus: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Pharaoh Monument',
            values: { colorway: 'giza_limestone', accentColor: '', bodyLength: 6.4, hasTempleBraziers: true, hasRoyalUraeus: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Obsidian Temple Vigil',
            values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', bodyLength: 5.6, hasTempleBraziers: true, hasRoyalUraeus: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Royal Basalt Guardian',
            values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', bodyLength: 6.0, hasTempleBraziers: false, hasRoyalUraeus: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'ancient_egypt_step_pyramid',
        'ancient_egypt_obelisk_plaza',
        'ancient_egypt_temple_pylon',
        'ancient_egypt_sandstone_brazier'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile, createCreatureTorsoSpec,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeVinylHead,
        makeFaceted, bakeConvexEdgeHighlight, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['giza_limestone', 'obsidian_gold', 'desert_terracotta'], 'giza_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 4.8, 6.4, 5.6);
    const hasTempleBraziers = options.hasTempleBraziers !== undefined ? Boolean(options.hasTempleBraziers) : true;
    const hasRoyalUraeus = options.hasRoyalUraeus !== undefined ? Boolean(options.hasRoyalUraeus) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasTempleBraziers, hasRoyalUraeus, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        giza_limestone: {
            stone: '#DEC293', trim: '#B89462', dark: '#544638',
            lapis: '#244C8A', gold: '#D8A848', sand: '#E6CB96', glow: '#FF9E2C'
        },
        obsidian_gold: {
            stone: '#363B46', trim: '#4E5563', dark: '#1F232B',
            lapis: '#1D5E7A', gold: '#E2B44F', sand: '#C8AE7D', glow: '#FF9E2C'
        },
        desert_terracotta: {
            stone: '#C68860', trim: '#9B603E', dark: '#4A3126',
            lapis: '#2A636E', gold: '#D49E48', sand: '#DFBC87', glow: '#FF8A3D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.giza_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 4.8 * S,
        plinthH: 0.42 * S,
        plinthD: (bodyLength + 1.9) * S,
        tier2W: 4.15 * S,
        tier2H: 0.34 * S,
        tier2D: (bodyLength + 1.15) * S,
        deckY: 0.72 * S,
        torsoLen: bodyLength * 0.56 * S,
        torsoZ: -0.58 * S,
        chestRx: 0.96 * S,
        chestRy: 0.86 * S,
        forelegLen: bodyLength * 0.38 * S,
        forelegW: 0.56 * S,
        forelegH: 0.52 * S,
        forelegX: 0.88 * S,
        headH: 1.32 * S,
        headY: 3.12 * S,
        headZ: bodyLength * 0.14 * S,
        rNeck: 0.46 * S,
        rCollar: 0.92 * S,
        rEye: 0.085 * S,
        rBrazierBowl: 0.32 * S
    });

    const matStone = makeMat('mat_sphinx_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_sphinx_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.03, microKind: 'stone'
    });
    const matDark = makeMat('mat_sphinx_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.76, metalness: 0.06, microKind: 'stone'
    });
    const matSand = makeMat('mat_sphinx_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.92, metalness: 0.0
    });
    const matLapis = makeMat('mat_sphinx_lapis', 'primary_surface', {
        color: pal.lapis, roughness: 0.36, metalness: 0.08
    });
    const matGold = makeMat('mat_sphinx_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matObsidian = makeMat('mat_sphinx_kohl', 'glass_clear', {
        color: '#181C24', roughness: 0.12, metalness: 0.22
    });
    const matFlame = makeMat('mat_sphinx_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.giza_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sphinx_stone) matByName.mat_sphinx_stone.color.set(p.stone);
        if (matByName.mat_sphinx_trim) matByName.mat_sphinx_trim.color.set(p.trim);
        if (matByName.mat_sphinx_dark) matByName.mat_sphinx_dark.color.set(p.dark);
        if (matByName.mat_sphinx_sand) matByName.mat_sphinx_sand.color.set(p.sand);
        if (matByName.mat_sphinx_lapis) matByName.mat_sphinx_lapis.color.set(p.lapis);
        if (matByName.mat_sphinx_gold) matByName.mat_sphinx_gold.color.set(p.gold);
        if (matByName.mat_sphinx_glow) {
            matByName.mat_sphinx_glow.color.set(g);
            setDayEmissive(matByName.mat_sphinx_glow, g, 0.30);
            setNightEmissive(matByName.mat_sphinx_glow, g, 1.65);
        }
    });

    // 1. Stepped Sandstone Plinth, Entrance Stairs & Asymmetric Desert Sand Drifts
    const plinth = markNamedPart(makeMesh(
        'sphinx_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45, 0.95)),
        matTrim
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const tier2 = markNamedPart(makeMesh(
        'sphinx_plinth_tier2',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.07 * S, 2, 2.45, 0.94)),
        matStone
    ));
    tier2.position.set(0, L.plinthH + L.tier2H * 0.5 - 0.04 * S, -0.06 * S);
    animGroup.add(tier2);

    for (let si = 0; si < 3; si++) {
        const sw = (1.75 - si * 0.14) * S;
        const sh = (0.20 + si * 0.16) * S;
        const sd = 0.34 * S;
        const stepMesh = makeMesh(`sphinx_front_step_${si + 1}`, makeRoundedBox(sw, sh, sd, 0.03 * S, 1, 2.5), matTrim);
        stepMesh.position.set(0, sh * 0.5, L.plinthD * 0.5 + (0.48 - si * 0.24) * S);
        animGroup.add(stepMesh);
    }

    const rearPlaqueMat = makeCanvasDecal('mat_sphinx_rear_cartouche', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.dark, primaryColor: pal.gold, accentColor: pal.lapis
        });
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.16 });
    mountSurfaceDecal('sphinx_rear_cartouche', tier2, rearPlaqueMat, [1.45 * S, 0.26 * S], {
        face: '-z', surfaceOffset: 0.014 * S, parent: animGroup
    });

    const sandDriftL = makeMesh(
        'sphinx_sand_drift_l',
        makeSmoothBlob(0.72 * S, { wSeg: 12, hSeg: 9, amp: 0.12, scaleX: 1.35, scaleY: 0.46, scaleZ: 1.65, seed: 19 }),
        matSand
    );
    sandDriftL.position.set(L.tier2W * 0.36, L.deckY + 0.10 * S, -L.tier2D * 0.24);
    sandDriftL.rotation.y = 0.24;
    animGroup.add(sandDriftL);

    const sandDriftR = makeMesh(
        'sphinx_sand_drift_r',
        makeSmoothBlob(0.56 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.42, scaleZ: 1.35, seed: 47 }),
        matSand
    );
    sandDriftR.position.set(-L.tier2W * 0.38, L.plinthH + 0.08 * S, L.tier2D * 0.22);
    sandDriftR.rotation.y = -0.35;
    animGroup.add(sandDriftR);

    const relicBlock = makeMesh(
        'sphinx_weathered_block_r',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.36 * S, 0.46 * S, 0.04 * S, 1, 2.4)),
        matTrim
    );
    relicBlock.position.set(-L.tier2W * 0.36, L.deckY + 0.15 * S, -L.tier2D * 0.05);
    relicBlock.rotation.set((rand() - 0.5) * 0.06, 0.38, (rand() - 0.5) * 0.06);
    animGroup.add(relicBlock);

    // 2. Monumental Recumbent Lion Body, Masonry Courses, Forelegs & Rear Haunches
    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.88, 0.96, 0.10, {
        proportionMode: 'heroic_steed', dorsalRidge: 0.07, bellyFlat: 0.30
    });
    const torsoMesh = markNamedPart(makeMesh(
        'sphinx_lion_torso',
        torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16, smoothCapNormals: true }),
        matStone
    ));
    torsoMesh.position.set(0, L.deckY + L.chestRy * 0.78, L.torsoZ);
    animGroup.add(torsoMesh);

    const chestApron = markNamedPart(makeMesh(
        'sphinx_chest_apron',
        bakeConvexEdgeHighlight(makeRoundedBox(1.78 * S, 1.56 * S, 1.18 * S, 0.16 * S, 2, 2.35, 0.82)),
        matStone
    ));
    chestApron.position.set(0, L.deckY + 0.76 * S, L.headZ - 0.12 * S);
    animGroup.add(chestApron);

    const ribGeo = makeRoundedBox(0.28 * S, 0.34 * S, L.torsoLen * 0.68, 0.04 * S, 1, 2.45);
    for (const sx of [-1, 1]) {
        for (let ci = 0; ci < 2; ci++) {
            const course = makeMesh(`sphinx_masonry_course_${sx > 0 ? 'l' : 'r'}_${ci + 1}`, ribGeo, ci === 0 ? matTrim : matStone);
            course.position.set(sx * (L.chestRx * 0.92 - ci * 0.08 * S), L.deckY + (0.20 + ci * 0.36) * S, L.torsoZ - 0.06 * S);
            animGroup.add(course);
        }
    }
    ribGeo.dispose();

    const forelegGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.forelegW, L.forelegH, L.forelegLen, 0.10 * S, 2, 2.35, 0.88));
    const shoulderGeo = makeSmoothBlob(0.56 * S, { wSeg: 12, hSeg: 9, amp: 0.05, scaleX: 0.88, scaleY: 1.08, scaleZ: 1.16, seed: 11 });
    const pawBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.forelegW * 1.16, L.forelegH * 0.72, 0.68 * S, 0.10 * S, 2, 2.3, 0.90));
    const toeGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 7, amp: 0.04, scaleX: 0.92, scaleY: 0.82, scaleZ: 1.38, seed: 23 });
    const forelegZ = L.headZ + L.forelegLen * 0.42;

    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const shoulder = makeMesh(`sphinx_shoulder_${side}`, shoulderGeo, matStone);
        shoulder.position.set(sx * (L.forelegX * 0.94), L.deckY + 0.74 * S, L.headZ - 0.10 * S);
        animGroup.add(shoulder);

        const foreleg = markNamedPart(makeMesh(`sphinx_foreleg_${side}`, forelegGeo, matStone));
        foreleg.position.set(sx * L.forelegX, L.deckY + L.forelegH * 0.48, forelegZ);
        animGroup.add(foreleg);

        const pawZ = forelegZ + L.forelegLen * 0.48;
        const paw = markNamedPart(makeMesh(`sphinx_paw_${side}`, pawBaseGeo, matTrim));
        paw.position.set(sx * L.forelegX, L.deckY + L.forelegH * 0.34, pawZ);
        animGroup.add(paw);

        for (let ti = -1; ti <= 1; ti++) {
            const toe = makeMesh(`sphinx_paw_toe_${side}_${ti + 2}`, toeGeo, matStone);
            toe.position.set(sx * L.forelegX + ti * 0.19 * S, L.deckY + 0.13 * S, pawZ + 0.30 * S);
            animGroup.add(toe);
        }
    }
    forelegGeo.dispose();
    shoulderGeo.dispose();
    pawBaseGeo.dispose();
    toeGeo.dispose();

    const haunchGeo = makeSmoothBlob(0.76 * S, { wSeg: 12, hSeg: 10, amp: 0.05, scaleX: 0.82, scaleY: 0.96, scaleZ: 1.34, seed: 31 });
    const rearPawGeo = makeRoundedBox(0.52 * S, 0.34 * S, 0.78 * S, 0.08 * S, 2, 2.35);
    const haunchZ = L.torsoZ - L.torsoLen * 0.30;
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const haunch = markNamedPart(makeMesh(`sphinx_haunch_${side}`, haunchGeo, matStone));
        haunch.position.set(sx * (L.chestRx * 0.88), L.deckY + 0.66 * S, haunchZ);
        animGroup.add(haunch);

        const rearPaw = makeMesh(`sphinx_rear_paw_${side}`, rearPawGeo, matTrim);
        rearPaw.position.set(sx * (L.chestRx * 1.06), L.deckY + 0.16 * S, haunchZ + 0.54 * S);
        animGroup.add(rearPaw);
    }
    haunchGeo.dispose();
    rearPawGeo.dispose();

    const tailPts = [
        [0, L.deckY + 0.72 * S, L.torsoZ - L.torsoLen * 0.48],
        [-0.58 * S, L.deckY + 0.44 * S, L.torsoZ - L.torsoLen * 0.54],
        [-1.18 * S, L.deckY + 0.22 * S, haunchZ - 0.14 * S],
        [-1.28 * S, L.deckY + 0.18 * S, haunchZ + 0.64 * S],
        [-1.08 * S, L.deckY + 0.20 * S, haunchZ + 1.08 * S]
    ];
    const tailMesh = markNamedPart(makeMesh(
        'sphinx_tail_curl',
        makeTaperedTube(tailPts, [0.16 * S, 0.14 * S, 0.12 * S, 0.10 * S, 0.09 * S], 16, 10),
        matTrim
    ));
    animGroup.add(tailMesh);

    const tailTuft = makeMesh(
        'sphinx_tail_tuft',
        makeSmoothBlob(0.18 * S, { wSeg: 9, hSeg: 7, amp: 0.08, scaleX: 0.9, scaleY: 0.8, scaleZ: 1.4, seed: 55 }),
        matGold
    );
    tailTuft.position.set(-1.06 * S, L.deckY + 0.21 * S, haunchZ + 1.18 * S);
    animGroup.add(tailTuft);

    // 3. Royal Usekh Collar, Pharaoh Head, Facial Sculpture & Nemes Headdress
    const neckGeo = makeLatheProfile([
        [0, 0], [L.rNeck * 1.18, 0], [L.rNeck * 1.08, 0.26 * S],
        [L.rNeck * 0.94, 0.62 * S], [L.rNeck * 0.88, 0.92 * S], [0, 0.92 * S]
    ], 16);
    const neckMesh = markNamedPart(makeMesh('sphinx_neck_column', neckGeo, matStone));
    neckMesh.position.set(0, L.deckY + 1.38 * S, L.headZ - 0.10 * S);
    animGroup.add(neckMesh);
    neckGeo.dispose();

    const collarOuterGeo = makeLatheProfile([
        [0, 0], [L.rCollar * 1.04, 0], [L.rCollar * 1.02, 0.12 * S],
        [L.rCollar * 0.78, 0.30 * S], [L.rCollar * 0.56, 0.36 * S], [0, 0.36 * S]
    ], 20, [1.06, 1, 0.94]);
    const usekhCollar = markNamedPart(makeMesh('sphinx_usekh_collar', collarOuterGeo, matGold));
    usekhCollar.position.set(0, L.deckY + 1.46 * S, L.headZ - 0.06 * S);
    animGroup.add(usekhCollar);
    collarOuterGeo.dispose();

    const collarBandGeo = makeLatheProfile([
        [0, 0], [L.rCollar * 0.96, 0], [L.rCollar * 0.92, 0.10 * S],
        [L.rCollar * 0.72, 0.22 * S], [0, 0.22 * S]
    ], 20, [1.06, 1, 0.95]);
    const usekhLapis = makeMesh('sphinx_usekh_lapis_band', collarBandGeo, matLapis);
    usekhLapis.position.set(0, L.deckY + 1.56 * S, L.headZ - 0.06 * S);
    animGroup.add(usekhLapis);
    collarBandGeo.dispose();

    const headMesh = markNamedPart(makeMesh('sphinx_pharaoh_head', makeVinylHead(L.headH, 16), matStone));
    headMesh.position.set(0, L.headY, L.headZ);
    animGroup.add(headMesh);

    const browMesh = makeMesh('sphinx_brow_ridge', makeRoundedBox(0.68 * S, 0.12 * S, 0.22 * S, 0.04 * S, 1, 2.4), matTrim);
    browMesh.position.set(0, L.headY + 0.16 * S, L.headZ + 0.50 * S);
    animGroup.add(browMesh);

    const eyeFrameGeo = makeRoundedBox(0.24 * S, 0.11 * S, 0.10 * S, 0.03 * S, 1, 2.5);
    const eyeIrisGeo = new THREE.SphereGeometry(L.rEye, 10, 8);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const eyeRim = makeMesh(`sphinx_eye_kohl_${side}`, eyeFrameGeo, matGold);
        eyeRim.position.set(sx * 0.21 * S, L.headY + 0.05 * S, L.headZ + 0.52 * S);
        eyeRim.rotation.y = sx * 0.24;
        const eyeBall = makeMesh(`sphinx_eye_iris_${side}`, eyeIrisGeo, matObsidian);
        eyeBall.scale.set(1.18, 0.76, 0.72);
        eyeBall.position.set(sx * 0.21 * S, L.headY + 0.05 * S, L.headZ + 0.55 * S);
        eyeBall.rotation.y = sx * 0.24;
        animGroup.add(eyeRim, eyeBall);
    }
    eyeFrameGeo.dispose();
    eyeIrisGeo.dispose();

    const noseMesh = makeMesh('sphinx_royal_nose', makeRoundedBox(0.14 * S, 0.22 * S, 0.16 * S, 0.04 * S, 1, 2.4, 0.76), matTrim);
    noseMesh.position.set(0, L.headY - 0.06 * S, L.headZ + 0.58 * S);
    const lipsMesh = makeMesh('sphinx_serene_lips', makeRoundedBox(0.28 * S, 0.08 * S, 0.12 * S, 0.03 * S, 1, 2.4), matTrim);
    lipsMesh.position.set(0, L.headY - 0.25 * S, L.headZ + 0.54 * S);
    animGroup.add(noseMesh, lipsMesh);

    const earGeo = makeRoundedBox(0.14 * S, 0.30 * S, 0.20 * S, 0.04 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const ear = makeMesh(`sphinx_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matStone);
        ear.position.set(sx * 0.56 * S, L.headY + 0.02 * S, L.headZ + 0.02 * S);
        animGroup.add(ear);
    }
    earGeo.dispose();

    // Nemes Headdress: Crown, Headband, Flared Wings, Stripes & Back Braided Tail
    const nemesCrown = markNamedPart(makeMesh(
        'sphinx_nemes_crown',
        makeSmoothBlob(0.76 * S, { wSeg: 14, hSeg: 10, amp: 0.04, scaleX: 1.08, scaleY: 0.92, scaleZ: 1.18, seed: 73 }),
        matLapis
    ));
    nemesCrown.position.set(0, L.headY + 0.24 * S, L.headZ - 0.16 * S);
    animGroup.add(nemesCrown);

    const headband = makeMesh('sphinx_nemes_headband', makeRoundedBox(1.22 * S, 0.16 * S, 0.96 * S, 0.05 * S, 2, 2.45), matGold);
    headband.position.set(0, L.headY + 0.36 * S, L.headZ + 0.12 * S);
    animGroup.add(headband);

    const wingPts = [
        [0.0, 0.72 * S],
        [0.46 * S, 0.56 * S],
        [0.82 * S, 0.06 * S],
        [0.64 * S, -0.78 * S],
        [0.14 * S, -0.84 * S],
        [-0.08 * S, 0.10 * S]
    ];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.52 * S, 0.05 * S, {
        axis: 'z', cornerRadius: 0.06 * S, bevelSegments: 2
    }));
    const stripeGeo = makeRoundedBox(0.56 * S, 0.09 * S, 0.58 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const wing = markNamedPart(makeMesh(`sphinx_nemes_wing_${side}`, wingGeo, matLapis));
        wing.scale.set(sx, 1, 1);
        wing.position.set(sx * 0.42 * S, L.headY - 0.08 * S, L.headZ - 0.06 * S);
        animGroup.add(wing);

        for (let bi = 0; bi < 3; bi++) {
            const stripe = makeMesh(`sphinx_nemes_stripe_${side}_${bi + 1}`, stripeGeo, matGold);
            stripe.position.set(sx * (0.82 - bi * 0.04) * S, L.headY + (0.20 - bi * 0.34) * S, L.headZ - 0.04 * S);
            stripe.rotation.z = sx * -0.18;
            animGroup.add(stripe);
        }
    }
    wingGeo.dispose();
    stripeGeo.dispose();

    const nemesBackPts = [
        [0, L.headY + 0.18 * S, L.headZ - 0.62 * S],
        [0, L.headY - 0.42 * S, L.headZ - 0.84 * S],
        [0, L.headY - 1.04 * S, L.headZ - 0.78 * S],
        [0, L.headY - 1.42 * S, L.headZ - 0.64 * S]
    ];
    const nemesBackTail = markNamedPart(makeMesh(
        'sphinx_nemes_back_tail',
        makeTaperedTube(nemesBackPts, [0.26 * S, 0.22 * S, 0.16 * S, 0.11 * S], 12, 10),
        matLapis
    ));
    animGroup.add(nemesBackTail);

    const nemesTieRing = makeMesh('sphinx_nemes_back_clasp', makeRoundedBox(0.32 * S, 0.12 * S, 0.32 * S, 0.03 * S, 1, 2.5), matGold);
    nemesTieRing.position.set(0, L.headY - 1.06 * S, L.headZ - 0.78 * S);
    animGroup.add(nemesTieRing);

    // 4. Optional Royal Uraeus Cobra Crest, Pharaoh Beard & Solar Scarab (Structure Knob 1)
    if (hasRoyalUraeus) {
        const cobraPts = [
            [0, L.headY + 0.38 * S, L.headZ + 0.56 * S],
            [0, L.headY + 0.62 * S, L.headZ + 0.66 * S],
            [0, L.headY + 0.84 * S, L.headZ + 0.58 * S],
            [0, L.headY + 0.90 * S, L.headZ + 0.68 * S]
        ];
        const cobraBody = markNamedPart(makeMesh(
            'sphinx_uraeus_cobra',
            makeTaperedTube(cobraPts, [0.08 * S, 0.07 * S, 0.06 * S, 0.045 * S], 12, 8),
            matGold
        ));
        animGroup.add(cobraBody);

        const hoodPts = [[0, 0.18 * S], [0.16 * S, 0.06 * S], [0.12 * S, -0.14 * S], [-0.12 * S, -0.14 * S], [-0.16 * S, 0.06 * S]];
        const cobraHood = makeMesh('sphinx_uraeus_hood', makeBeveledExtrude(hoodPts, 0.06 * S, 0.015 * S, { axis: 'z', cornerRadius: 0.03 * S }), matGold);
        cobraHood.position.set(0, L.headY + 0.70 * S, L.headZ + 0.61 * S);
        animGroup.add(cobraHood);

        const solarGem = makeMesh('sphinx_uraeus_solar_gem', new THREE.SphereGeometry(0.065 * S, 10, 8), matFlame, false);
        solarGem.position.set(0, L.headY + 0.96 * S, L.headZ + 0.63 * S);
        animGroup.add(solarGem);

        const beardPts = [
            [0, L.headY - 0.42 * S, L.headZ + 0.44 * S],
            [0, L.headY - 0.82 * S, L.headZ + 0.46 * S],
            [0, L.headY - 1.16 * S, L.headZ + 0.54 * S]
        ];
        const beardMesh = markNamedPart(makeMesh(
            'sphinx_pharaoh_beard',
            makeTaperedTube(beardPts, [0.11 * S, 0.095 * S, 0.08 * S], 10, 8),
            matGold
        ));
        animGroup.add(beardMesh);

        const scarab = makeMesh('sphinx_pectoral_scarab', makeRoundedBox(0.58 * S, 0.24 * S, 0.14 * S, 0.04 * S, 1, 2.4), matGold);
        scarab.position.set(0, L.deckY + 1.48 * S, L.headZ + 0.56 * S);
        const scarabGem = makeMesh('sphinx_scarab_gem', new THREE.SphereGeometry(0.09 * S, 10, 8), matFlame, false);
        scarabGem.position.set(0, L.deckY + 1.48 * S, L.headZ + 0.62 * S);
        animGroup.add(scarab, scarabGem);
    }

    // 5. Dream Stele Shrine & Flanking Temple Braziers + Rear Obelisk Markers (Structure Knob 2)
    const stelePts = [
        [-0.44 * S, 0], [0.44 * S, 0], [0.42 * S, 0.92 * S],
        [0.30 * S, 1.18 * S], [0, 1.28 * S], [-0.30 * S, 1.18 * S], [-0.42 * S, 0.92 * S]
    ];
    const steleMesh = markNamedPart(makeMesh(
        'sphinx_dream_stele',
        bakeConvexEdgeHighlight(makeBeveledExtrude(stelePts, 0.26 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.03 * S })),
        matDark
    ));
    steleMesh.position.set(0, L.deckY - 0.03 * S, forelegZ + 0.14 * S);
    animGroup.add(steleMesh);

    const steleBase = makeMesh('sphinx_stele_pedestal', makeRoundedBox(1.12 * S, 0.18 * S, 0.52 * S, 0.03 * S, 1, 2.5), matTrim);
    steleBase.position.set(0, L.deckY + 0.06 * S, forelegZ + 0.14 * S);
    animGroup.add(steleBase);

    const matSteleDecal = makeCanvasDecal('mat_sphinx_stele_glyphs', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.dark, primaryColor: pal.gold, accentColor: glowHex
        });
    }, {
        width: 512, height: 512, roughness: 0.38, metalness: 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.68
    });
    mountSurfaceDecal('sphinx_stele_hieroglyphs', steleMesh, matSteleDecal, [0.68 * S, 0.92 * S], {
        face: '+z', offsetUV: [0, -0.02 * S], surfaceOffset: 0.015 * S, parent: animGroup
    });

    if (hasTempleBraziers) {
        const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.96 * S, 0.56 * S, 0.05 * S, 2, 2.45, 0.84));
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.22 * S, 0.10 * S],
            [L.rBrazierBowl, 0.24 * S], [L.rBrazierBowl * 0.94, 0.30 * S], [0, 0.22 * S]
        ], 14);
        const flameGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 0.86, scaleY: 1.48, scaleZ: 0.86, seed: 89 });

        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const ped = markNamedPart(makeMesh(`sphinx_brazier_pedestal_${side}`, pedGeo, matTrim));
            placeOnPlinth(ped, plinth, { xRatio: sx * 0.84, zRatio: 0.86, margin: 0.12 * S, embed: 0.03 * S });
            animGroup.add(ped);

            const bowl = makeMesh(`sphinx_brazier_bowl_${side}`, bowlGeo, matGold);
            bowl.position.set(ped.position.x, ped.position.y + 0.45 * S, ped.position.z);
            const flame = makeMesh(`sphinx_brazier_flame_${side}`, flameGeo, matFlame, false);
            flame.position.set(ped.position.x, ped.position.y + 0.80 * S, ped.position.z);
            animGroup.add(bowl, flame);
        }
        pedGeo.dispose();
        bowlGeo.dispose();
        flameGeo.dispose();

        const obeliskGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 1.92 * S, 0.42 * S, 0.04 * S, 1, 2.5, 0.62));
        const obCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.22 * S, 0.42 * S, 4)));
        obCapGeo.rotateY(Math.PI * 0.25);
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const ob = markNamedPart(makeMesh(`sphinx_rear_obelisk_${side}`, obeliskGeo, matStone));
            placeOnPlinth(ob, plinth, { xRatio: sx * 0.84, zRatio: -0.84, margin: 0.14 * S, embed: 0.03 * S });
            const obCap = makeMesh(`sphinx_rear_obelisk_cap_${side}`, obCapGeo, matGold);
            obCap.position.set(ob.position.x, ob.position.y + 1.12 * S, ob.position.z);
            animGroup.add(ob, obCap);
        }
        obeliskGeo.dispose();
        obCapGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.45 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.headY + 0.96 * S, L.headZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_sphinx_monument', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}