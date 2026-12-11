// Asset: bumblebee | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02c_aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// Vinyl-chibi fuzzy bumblebee with articulated wings, 6-leg tripod rig, pollen baskets & flower crown

export const meta = {
    id: 'bumblebee',
    name: 'Fuzzy Bumblebee',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_insect', 'pollinator_companion'],
    sceneTags: ['insect', 'bumblebee', 'bee', 'pollinator', 'flyer', 'meadow', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_gold', options: ['meadow_gold', 'honey_amber', 'twilight_orchid'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.10, min: 0.95, max: 1.30, step: 0.05 },
        wingSpan: { type: 'number', group: 'proportion', default: 1.35, min: 1.05, max: 1.65, step: 0.10 },
        foragerGear: { type: 'select', group: 'structure', default: 'pollen_baskets', options: ['pollen_baskets', 'flower_crown', 'worker_clean'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Meadow Bumblebee', values: { colorway: 'meadow_gold', accentColor: '', bodyLength: 1.10, wingSpan: 1.35, foragerGear: 'pollen_baskets', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Worker Bee', values: { colorway: 'honey_amber', accentColor: '', bodyLength: 0.95, wingSpan: 1.10, foragerGear: 'worker_clean', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Queen Bee', values: { colorway: 'meadow_gold', accentColor: '#FF9E2C', bodyLength: 1.30, wingSpan: 1.65, foragerGear: 'flower_crown', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Nectar Bee', values: { colorway: 'twilight_orchid', accentColor: '#00E5FF', bodyLength: 1.15, wingSpan: 1.40, foragerGear: 'pollen_baskets', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Blossom Forager', values: { colorway: 'honey_amber', accentColor: '#FF3B6B', bodyLength: 1.05, wingSpan: 1.45, foragerGear: 'flower_crown', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['honeycomb_hive', 'monarch_butterfly', 'meadow_daisy_cluster', 'ladybug_beetle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, makeRoundedBox,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_gold', 'honey_amber', 'twilight_orchid'], 'meadow_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.95, 1.30, 1.10);
    const wingSpan = clamp(options.wingSpan, 1.05, 1.65, 1.35);
    const foragerGear = pick(options.foragerGear, ['pollen_baskets', 'flower_crown', 'worker_clean'], 'pollen_baskets');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan, foragerGear, nightMode, scale: S });

    const PALETTES = {
        meadow_gold: { furGold: '#F4C430', furDark: '#262328', tailCream: '#FFF6E5', chitin: '#2E2B33', wing: '#DDF3FF', pollen: '#F59E2D', petal: '#FF8A80', sepal: '#56A846', glow: '#FF9E2C' },
        honey_amber: { furGold: '#E89B2D', furDark: '#36231C', tailCream: '#FFEBD2', chitin: '#3D2921', wing: '#FFF3DC', pollen: '#F7C948', petal: '#FFB74D', sepal: '#4C9A42', glow: '#FFB833' },
        twilight_orchid: { furGold: '#E6B84C', furDark: '#252038', tailCream: '#E8E4F8', chitin: '#2D2745', wing: '#C8E8FF', pollen: '#FF70A6', petal: '#C884FF', sepal: '#3E8C68', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasPollen = foragerGear === 'pollen_baskets' || foragerGear === 'flower_crown';
    const hasFlowerCrown = foragerGear === 'flower_crown';

    const L = strictLayout({
        S,
        thoraxLen: bodyLength * 0.44 * S,
        thoraxHalfL: bodyLength * 0.22 * S,
        thoraxRx: 0.24 * S,
        thoraxRy: 0.23 * S,
        thoraxZ: 0.14 * S,
        abdLen: bodyLength * 0.56 * S,
        abdMaxR: 0.27 * S,
        headLen: 0.26 * S,
        headW: 0.26 * S,
        headH: 0.24 * S,
        wingRootX: 0.17 * S,
        wingLen: Math.max(0.32 * S, (wingSpan * 0.5 * S) - 0.17 * S),
        wingChord: 0.28 * S,
        femurLen: 0.15 * S,
        tibiaLen: 0.18 * S,
        legLength: 0.33 * S,
        hipHeight: 0.28 * S
    });

    const matFurGold = makeMat('mat_bee_fur_gold', 'organic_skin', { color: pal.furGold, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matFurDark = makeMat('mat_bee_fur_dark', 'organic_skin', { color: pal.furDark, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTailCream = makeMat('mat_bee_tail_cream', 'organic_skin', { color: pal.tailCream, roughness: 0.90, metalness: 0.01, microKind: 'cloth_fold' });
    const matChitin = makeMat('mat_bee_chitin', 'secondary_trim', { color: pal.chitin, roughness: 0.30, metalness: 0.16 });
    const matWing = makeMat('mat_bee_wing', 'glass_clear', {
        color: pal.wing, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
    });
    const matPollen = makeMat('mat_bee_pollen', 'cloth_accent', { color: pal.pollen, roughness: 0.74, metalness: 0.02 });
    const matPetal = makeMat('mat_bee_petal', 'cloth_accent', { color: pal.petal, roughness: 0.46, metalness: 0.04 });
    const matSepal = makeMat('mat_bee_sepal', 'primary_surface', { color: pal.sepal, roughness: 0.62, metalness: 0.03 });
    const matGlow = makeMat('mat_bee_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bee_fur_gold) matByName.mat_bee_fur_gold.color.set(p.furGold);
        if (matByName.mat_bee_fur_dark) matByName.mat_bee_fur_dark.color.set(p.furDark);
        if (matByName.mat_bee_tail_cream) matByName.mat_bee_tail_cream.color.set(p.tailCream);
        if (matByName.mat_bee_chitin) matByName.mat_bee_chitin.color.set(p.chitin);
        if (matByName.mat_bee_wing) matByName.mat_bee_wing.color.set(p.wing);
        if (matByName.mat_bee_pollen) matByName.mat_bee_pollen.color.set(p.pollen);
        if (matByName.mat_bee_petal) matByName.mat_bee_petal.color.set(p.petal);
        if (matByName.mat_bee_sepal) matByName.mat_bee_sepal.color.set(p.sepal);
        if (matByName.mat_bee_glow) {
            matByName.mat_bee_glow.color.set(g);
            setDayEmissive(matByName.mat_bee_glow, g, 0.35);
            setNightEmissive(matByName.mat_bee_glow, g, 1.55);
        }
    });

    // 1. Root & Thorax (Centered at [0, 0, 0] for locked flyer pivot)
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-25, 25] }
    }));

    const thoraxSpec = createCreatureTorsoSpec(L.thoraxLen, L.thoraxRx, L.thoraxRy, 0.94, 0.86, 0.02 * S, {
        dorsalRidge: 0.06, sternalKeel: 0.08, bellyFlat: 0.14
    });
    const thoraxMesh = markNamedPart(makeMesh('bee_thorax', thoraxSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 16 }), matFurDark));
    thoraxMesh.position.set(0, 0, L.thoraxZ);
    bodyPivot.add(thoraxMesh);

    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.thoraxRx * 0.90, 0.01 * S],
        [L.thoraxRx * 1.07, 0.06 * S],
        [L.thoraxRx * 1.09, 0.12 * S],
        [L.thoraxRx * 0.92, 0.17 * S],
        [0, 0.18 * S]
    ], 18, [1.0, 1.0, 0.96]);
    const collarMesh = markNamedPart(makeMesh('bee_thorax_collar', collarGeo, matFurGold));
    collarMesh.rotation.x = Math.PI * 0.5;
    collarMesh.position.set(0, 0.01 * S, L.thoraxZ + L.thoraxHalfL * 0.18);
    bodyPivot.add(collarMesh);

    const dorsalTuft = makeMesh('bee_dorsal_fuzz', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.45, scaleY: 0.65, scaleZ: 1.1, seed: 11 }), matFurGold);
    dorsalTuft.position.set(0, L.thoraxRy * 0.88, L.thoraxZ + L.thoraxHalfL * 0.36);
    bodyPivot.add(dorsalTuft);

    const sternite = makeMesh('bee_ventral_sternite', makeRoundedBox(L.thoraxRx * 1.12, 0.05 * S, L.thoraxLen * 0.72, 0.02 * S, { segments: 2, smoothness: 2.3 }), matChitin);
    sternite.position.set(0, -L.thoraxRy * 0.76, L.thoraxZ);
    bodyPivot.add(sternite);

    // 2. Articulated Plump Striped Abdomen
    const abdPivot = markNamedPart(mountPivotAtLocal('abdomen_pivot', bodyPivot, [0, -0.02 * S, L.thoraxZ - L.thoraxHalfL + 0.03 * S], {
        role: 'tail_swim', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-18, 18] }
    }));
    const abdOffset = makeOffsetGroup(abdPivot, 'abdomen_offset', { rot: [0.22, 0, 0] });

    const petioleGeo = makeLatheProfile([[0, 0], [0.11 * S, 0.01 * S], [0.10 * S, 0.06 * S], [0.12 * S, 0.09 * S], [0, 0.10 * S]], 12);
    const petiole = makeMesh('bee_petiole_waist', petioleGeo, matChitin);
    petiole.rotation.x = -Math.PI * 0.5;
    petiole.position.set(0, 0, 0.04 * S);
    abdOffset.add(petiole);

    const evalAbdR = (u) => {
        const s = Math.sin(Math.pow(u, 0.76) * Math.PI);
        return L.abdMaxR * (0.34 + 0.66 * s);
    };
    const abdPairs = [[0, 0]];
    for (let i = 0; i <= 14; i++) {
        const u = i / 14;
        const r = i === 0 ? L.abdMaxR * 0.38 : (i === 14 ? L.abdMaxR * 0.16 : evalAbdR(u));
        abdPairs.push([r, u * L.abdLen]);
    }
    abdPairs.push([0, L.abdLen * 1.01]);
    const abdMesh = markNamedPart(makeMesh('bee_abdomen', makeLatheProfile(abdPairs, 20, [1.0, 1.0, 0.94]), matFurDark));
    abdMesh.rotation.x = -Math.PI * 0.5;
    abdOffset.add(abdMesh);

    const stripeDefs = [
        { name: 'bee_stripe_gold_1', u0: 0.10, u1: 0.31, mat: matFurGold, extra: 0.015 * S },
        { name: 'bee_stripe_dark_mid', u0: 0.33, u1: 0.51, mat: matFurDark, extra: 0.009 * S },
        { name: 'bee_stripe_gold_2', u0: 0.53, u1: 0.74, mat: matFurGold, extra: 0.015 * S }
    ];
    for (const st of stripeDefs) {
        const uMid = (st.u0 + st.u1) * 0.5;
        const r0 = evalAbdR(st.u0);
        const rM = evalAbdR(uMid) + st.extra;
        const r1 = evalAbdR(st.u1);
        const bandGeo = makeLatheProfile([
            [r0 * 0.88, st.u0 * L.abdLen],
            [r0 + st.extra * 0.55, (st.u0 + 0.02) * L.abdLen],
            [rM, uMid * L.abdLen],
            [r1 + st.extra * 0.55, (st.u1 - 0.02) * L.abdLen],
            [r1 * 0.88, st.u1 * L.abdLen]
        ], 20, [1.0, 1.0, 0.94]);
        const bandMesh = makeMesh(st.name, bandGeo, st.mat);
        bandMesh.rotation.x = -Math.PI * 0.5;
        abdOffset.add(bandMesh);
    }

    const tailTip = makeMesh('bee_tail_fuzz_tip', makeSmoothBlob(L.abdMaxR * 0.56, { wSeg: 12, hSeg: 10, amp: 0.08, freq: 3.5, scaleX: 1.0, scaleY: 0.95, scaleZ: 1.05, seed: 27 }), matTailCream);
    tailTip.position.set(0, 0, -L.abdLen * 0.86);
    abdOffset.add(tailTip);

    const stingerGeo = makeLatheProfile([[0, 0], [0.032 * S, 0.01 * S], [0.018 * S, 0.055 * S], [0.005 * S, 0.095 * S], [0, 0.105 * S]], 10);
    const stinger = markNamedPart(makeMesh('bee_stinger', stingerGeo, matChitin));
    stinger.rotation.x = -Math.PI * 0.5;
    stinger.position.set(0, -0.01 * S, -L.abdLen * 0.96);
    abdOffset.add(stinger);

    // 3. Head, Compound Eyes, Mandibles & Articulated Antennae
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, -0.01 * S, L.thoraxZ + L.thoraxHalfL - 0.03 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-30, 30], z: [-18, 18] }
    }));
    const headSpec = {
        headProfile: 'arthropod_insect', headLen: L.headLen,
        craniumW: L.headW, craniumH: L.headH, snoutW: 0.14 * S, snoutH: 0.11 * S, snoutDrop: 0.03 * S
    };
    const headMesh = markNamedPart(makeMesh('bee_head', makeCreatureHeadLoft(headSpec), matChitin));
    headPivot.add(headMesh);
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matChitin, trim: matFurGold, horn: matChitin
    }, { archetypeRole: 'arthropod_insect', irisColor: glowHex });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.52, sgn * 72, -0.006 * S);
        const cheekFuzz = makeMesh(`bee_cheek_fuzz_${side}`, makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 0.85, scaleY: 0.9, scaleZ: 1.0, seed: side === 'l' ? 31 : 37 }), matFurGold);
        cheekFuzz.position.set(cheekPt[0], cheekPt[1], cheekPt[2]);
        headPivot.add(cheekFuzz);

        const antRoot = evalCreatureHeadPoint(headSpec, 0.46, sgn * 34, -0.012 * S);
        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, antRoot, {
            role: 'antenna_feel', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-25, 25] }
        }));
        const antPts = [
            [0, 0, -0.008 * S],
            [sgn * 0.035 * S, 0.075 * S, 0.055 * S],
            [sgn * 0.088 * S, 0.105 * S, 0.125 * S],
            [sgn * 0.115 * S, 0.078 * S, 0.185 * S]
        ];
        antPivot.add(makeMesh(`bee_antenna_stalk_${side}`, makeTaperedTube(antPts, [0.014 * S, 0.011 * S, 0.009 * S, 0.012 * S], 10, 6), matChitin));
        const antTip = makeMesh(`bee_antenna_tip_${side}`, makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.9, scaleY: 0.9, scaleZ: 1.2 }), matGlow, false);
        antTip.position.set(antPts[3][0], antPts[3][1], antPts[3][2]);
        antPivot.add(antTip);
    }

    // 4. Optional Structure: Tilted Vinyl Flower Crown (Asymmetric Hero Accent)
    if (hasFlowerCrown) {
        const crownRoot = evalCreatureHeadPoint(headSpec, 0.36, 18, -0.015 * S);
        const crownGroup = makeOffsetGroup(headPivot, 'bee_flower_crown_offset', { rot: [-0.18, 0.14, 0.22], pos: crownRoot });
        const sepalCup = makeMesh('bee_crown_sepal', makeLatheProfile([[0, 0], [0.055 * S, 0.005 * S], [0.072 * S, 0.025 * S], [0.035 * S, 0.035 * S], [0, 0.036 * S]], 10), matSepal);
        crownGroup.add(sepalCup);
        for (let p = 0; p < 5; p++) {
            const ang = (p / 5) * Math.PI * 2;
            const petal = makeMesh(`bee_crown_petal_${p}`, makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.35, scaleY: 0.38, scaleZ: 0.85, seed: 40 + p }), matPetal);
            petal.position.set(Math.cos(ang) * 0.062 * S, 0.030 * S, Math.sin(ang) * 0.062 * S);
            petal.rotation.y = -ang;
            petal.rotation.z = 0.24;
            crownGroup.add(petal);
        }
        const stamen = makeMesh('bee_crown_stamen', makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 0.72 }), matGlow, false);
        stamen.position.set(0, 0.042 * S, 0);
        crownGroup.add(stamen);
    }

    // 5. Dual-Pair Translucent Veined Wings (+X = Left, -X = Right)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, bodyPivot, [sgn * L.wingRootX, L.thoraxRy * 0.62, L.thoraxZ + 0.02 * S], {
            role: 'wing_flap', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-28, 28], z: sgn > 0 ? [-45, 55] : [-55, 45] }
        }));
        const wingOffset = makeOffsetGroup(wingPivot, `wing_${side}_offset`, { rot: [0.10, sgn * -0.18, sgn * 0.34] });

        const tegula = makeMesh(`bee_wing_tegula_${side}`, makeSmoothBlob(0.045 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.1, scaleY: 0.75, scaleZ: 1.3 }), matChitin);
        tegula.position.set(sgn * 0.015 * S, 0.006 * S, 0);
        wingOffset.add(tegula);

        const fwPtsRaw = [
            [-0.015 * S, 0.03 * S],
            [L.wingLen * 0.35, L.wingChord * 0.44],
            [L.wingLen * 0.78, L.wingChord * 0.48],
            [L.wingLen * 1.00, L.wingChord * 0.16],
            [L.wingLen * 0.94, -L.wingChord * 0.24],
            [L.wingLen * 0.56, -L.wingChord * 0.42],
            [L.wingLen * 0.16, -L.wingChord * 0.24],
            [-0.015 * S, -0.04 * S]
        ].map(([x, y]) => [sgn * x, y]);
        const fwPts = sgn > 0 ? fwPtsRaw : fwPtsRaw.slice().reverse();
        const forewing = markNamedPart(makeMesh(`bee_forewing_${side}`, makeBeveledExtrude(fwPts, 0.008 * S, 0.003 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.03 * S }), matWing, false));
        forewing.rotation.x = Math.PI * 0.5;
        wingOffset.add(forewing);

        const hwPtsRaw = [
            [-0.01 * S, -0.02 * S],
            [L.wingLen * 0.38, -L.wingChord * 0.08],
            [L.wingLen * 0.66, -L.wingChord * 0.30],
            [L.wingLen * 0.54, -L.wingChord * 0.62],
            [L.wingLen * 0.20, -L.wingChord * 0.56],
            [-0.01 * S, -0.14 * S]
        ].map(([x, y]) => [sgn * x, y]);
        const hwPts = sgn > 0 ? hwPtsRaw : hwPtsRaw.slice().reverse();
        const hindwing = makeMesh(`bee_hindwing_${side}`, makeBeveledExtrude(hwPts, 0.006 * S, 0.002 * S, { axis: 'z', bevelSegments: 1, cornerRadius: 0.025 * S }), matWing, false);
        hindwing.rotation.x = Math.PI * 0.5;
        hindwing.position.set(0, -0.010 * S, -0.03 * S);
        wingOffset.add(hindwing);

        const veins = [
            [[0, 0.007 * S, 0.01 * S], [sgn * L.wingLen * 0.45, 0.008 * S, L.wingChord * 0.34], [sgn * L.wingLen * 0.90, 0.007 * S, L.wingChord * 0.26]],
            [[sgn * 0.04 * S, 0.007 * S, 0], [sgn * L.wingLen * 0.42, 0.008 * S, 0.02 * S], [sgn * L.wingLen * 0.84, 0.007 * S, -L.wingChord * 0.14]],
            [[sgn * 0.04 * S, -0.004 * S, -0.04 * S], [sgn * L.wingLen * 0.36, -0.004 * S, -L.wingChord * 0.26], [sgn * L.wingLen * 0.54, -0.004 * S, -L.wingChord * 0.44]]
        ];
        veins.forEach((pts, idx) => {
            wingOffset.add(makeMesh(`bee_wing_vein_${side}_${idx + 1}`, makeTaperedTube(pts, [0.006 * S, 0.0045 * S, 0.003 * S], 8, 5), matChitin, false));
        });

        addCollider({
            name: `col_bumblebee_wing_${side}`, type: 'box', parentNode: wingPivot,
            center: [sgn * L.wingLen * 0.5, L.wingLen * 0.16, -0.04 * S],
            rot: [0.10, sgn * -0.18, sgn * 0.34],
            halfExtents: [L.wingLen * 0.48, 0.04 * S, L.wingChord * 0.52],
            layer: 'creature'
        });
    }

    // 6. Six Articulated Tripod Insect Legs (leg_l1..3_pivot / leg_r1..3_pivot) + Optional Pollen Baskets
    const legConfigs = [
        { idx: 1, zOff: 0.12 * S, xBase: 0.13 * S, yawDeg: 28, spreadX: 0.09 * S, dropY: 0.20 * S, fwdZ: 0.11 * S },
        { idx: 2, zOff: 0.01 * S, xBase: 0.15 * S, yawDeg: -6, spreadX: 0.11 * S, dropY: 0.23 * S, fwdZ: -0.02 * S },
        { idx: 3, zOff: -0.11 * S, xBase: 0.14 * S, yawDeg: -36, spreadX: 0.10 * S, dropY: 0.25 * S, fwdZ: -0.14 * S }
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const cfg of legConfigs) {
            const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}${cfg.idx}_pivot`, bodyPivot, [sgn * cfg.xBase, -L.thoraxRy * 0.68, L.thoraxZ + cfg.zOff], {
                role: 'insect_leg', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-25, 25] }
            }));
            const tiltJitter = (rand() - 0.5) * 0.05;
            const legOffset = makeOffsetGroup(legPivot, `leg_${side}${cfg.idx}_offset`, { rot: [tiltJitter, sgn * (cfg.yawDeg * Math.PI / 180), 0] });

            const kneePt = [sgn * cfg.spreadX, -cfg.dropY * 0.44, cfg.fwdZ * 0.42];
            const footPt = [sgn * (cfg.spreadX * 0.68), -cfg.dropY, cfg.fwdZ];

            legOffset.add(makeMesh(`bee_leg_femur_${side}${cfg.idx}`, makeTaperedTube([[0, 0.02 * S, 0], [kneePt[0] * 0.55, kneePt[1] * 0.48, kneePt[2] * 0.5], kneePt], [0.024 * S, 0.020 * S, 0.016 * S], 6, 6), matChitin));
            const kneeJoint = makeMesh(`bee_leg_knee_${side}${cfg.idx}`, makeSmoothBlob(0.018 * S, { wSeg: 6, hSeg: 6, amp: 0.03 }), matChitin);
            kneeJoint.position.set(kneePt[0], kneePt[1], kneePt[2]);
            legOffset.add(kneeJoint);
            legOffset.add(makeMesh(`bee_leg_tibia_${side}${cfg.idx}`, makeTaperedTube([kneePt, [(kneePt[0] + footPt[0]) * 0.5, (kneePt[1] + footPt[1]) * 0.54, (kneePt[2] + footPt[2]) * 0.52], footPt], [0.016 * S, 0.013 * S, 0.009 * S], 6, 6), matChitin));

            if (hasPollen && cfg.idx === 3) {
                const basketPos = [(kneePt[0] + footPt[0]) * 0.52 + sgn * 0.018 * S, (kneePt[1] + footPt[1]) * 0.50, (kneePt[2] + footPt[2]) * 0.52];
                const rPollen = side === 'l' ? 0.058 * S : 0.050 * S;
                const pollenOrb = markNamedPart(makeMesh(`bee_pollen_basket_${side}`, makeSmoothBlob(rPollen, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.8, scaleX: 0.88, scaleY: 1.15, scaleZ: 1.05, seed: side === 'l' ? 61 : 67 }), matPollen));
                pollenOrb.position.set(basketPos[0], basketPos[1], basketPos[2]);
                legOffset.add(pollenOrb);

                const dewGem = makeMesh(`bee_nectar_bead_${side}`, makeSmoothBlob(0.017 * S, { wSeg: 6, hSeg: 6, amp: 0.04 }), matGlow, false);
                dewGem.position.set(basketPos[0] + sgn * rPollen * 0.62, basketPos[1] + rPollen * 0.35, basketPos[2] + rPollen * 0.38);
                legOffset.add(dewGem);

                if (side === 'l') {
                    const extraClump = makeMesh('bee_pollen_extra_clump_l', makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.14, seed: 73 }), matPollen);
                    extraClump.position.set(basketPos[0] + 0.022 * S, basketPos[1] - 0.036 * S, basketPos[2] - 0.018 * S);
                    legOffset.add(extraClump);

                    const strayPetal = makeMesh('bee_pollen_petal_accent_l', makeSmoothBlob(0.030 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.35, scaleY: 0.30, scaleZ: 0.85, seed: 79 }), matPetal);
                    strayPetal.position.set(basketPos[0] + 0.035 * S, basketPos[1] + 0.015 * S, basketPos[2] + 0.028 * S);
                    strayPetal.rotation.set(0.45, 0.35, -0.55);
                    legOffset.add(strayPetal);
                }
            }
        }
    }

    // 7. Standard Sockets & Colliders
    addSocket('head_top', headPivot, [0, L.headH * 0.56, L.headLen * 0.25], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.05 * S, L.headLen * 0.82], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider([thoraxMesh, abdMesh, headMesh], { name: 'col_bumblebee_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number((2 * (L.wingRootX + L.wingLen)).toFixed(4)),
            legLength: Number(L.legLength.toFixed(4)),
            hipHeight: Number(L.hipHeight.toFixed(4)),
            stridePhaseCount: 3
        }
    });
}