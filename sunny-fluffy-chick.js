// Asset: sunny_fluffy_chick | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Kawaii vinyl chibi baby chick with flapping wings, articulated lower beak, plush tail, and eggshell/sprout headwear.

export const meta = {
    id: 'sunny_fluffy_chick',
    name: 'Sunny Fluffy Chick',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'chick', 'bird', 'farm', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunny_yellow', options: ['sunny_yellow', 'peach_blossom', 'mint_hatchling', 'midnight_star'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.15, step: 0.03 },
        headAccessory: { type: 'select', group: 'structure', default: 'eggshell_cap', options: ['eggshell_cap', 'leaf_sprout', 'none'] },
        hasNeckRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunny Hatchling', values: { colorway: 'sunny_yellow', accentColor: '', plumpness: 1.0, headAccessory: 'eggshell_cap', hasNeckRibbon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Peep', values: { colorway: 'sunny_yellow', accentColor: '', plumpness: 0.88, headAccessory: 'none', hasNeckRibbon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Chick', values: { colorway: 'peach_blossom', accentColor: '', plumpness: 1.15, headAccessory: 'eggshell_cap', hasNeckRibbon: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Chick', values: { colorway: 'midnight_star', accentColor: '#00E5FF', plumpness: 1.0, headAccessory: 'leaf_sprout', hasNeckRibbon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Spring Sprout', values: { colorway: 'mint_hatchling', accentColor: '#FF9E2C', plumpness: 1.06, headAccessory: 'leaf_sprout', hasNeckRibbon: false, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['cozy_straw_nest', 'farm_egg_basket', 'wooden_chick_coop', 'mother_hen_companion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, makeSkinnedLimb, makeSkinnedTube,
        makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
        makeSmoothBlob, makeRoundedBox, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunny_yellow', 'peach_blossom', 'mint_hatchling', 'midnight_star'], 'sunny_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.88, 1.15, 1.0);
    const headAccessory = pick(options.headAccessory, ['eggshell_cap', 'leaf_sprout', 'none'], 'eggshell_cap');
    const hasNeckRibbon = options.hasNeckRibbon !== undefined ? Boolean(options.hasNeckRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, plumpness, headAccessory, hasNeckRibbon, nightMode, scale: S });

    const PALETTES = {
        sunny_yellow: { coat: '#FFD54F', belly: '#FFF8D6', marking: '#F5B82E', beak: '#FF8A2B', ribbon: '#E0485A', shell: '#FFF6E8', leaf: '#56A846', glow: '#FF9E2C' },
        peach_blossom: { coat: '#FFB899', belly: '#FFF2EB', marking: '#F29372', beak: '#FF7B29', ribbon: '#2F6FD6', shell: '#FFF8F0', leaf: '#5EB85C', glow: '#FF9E2C' },
        mint_hatchling: { coat: '#9BE3C2', belly: '#EEFFF7', marking: '#6CC7A1', beak: '#FF9436', ribbon: '#E05B78', shell: '#F7FBF8', leaf: '#3B8C5A', glow: '#FF9E2C' },
        midnight_star: { coat: '#4D5C8C', belly: '#DCE6FA', marking: '#3A4770', beak: '#F5A63B', ribbon: '#C93B4B', shell: '#E8EEF8', leaf: '#42B883', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.sunny_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plumpness,
        craniumH: 0.195 * S,
        headLen: 0.198 * S,
        craniumW: 0.218 * S,
        torsoLen: 0.228 * plumpness * S,
        halfL: 0.114 * plumpness * S,
        chestRx: 0.104 * plumpness * S,
        chestRy: 0.098 * plumpness * S,
        hipY: 0.138 * S,
        legHalfX: 0.044 * plumpness * S,
        legZ: -0.008 * S,
        footDrop: 0.022 * S
    });

    const matCoat = makeMat('mat_chick_coat', 'organic_skin', { color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.09 });
    const matBelly = makeMat('mat_chick_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matMark = makeMat('mat_chick_marking', 'organic_skin', { color: pal.marking, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach' });
    const matBeak = makeMat('mat_chick_beak', 'organic_skin', { color: pal.beak, roughness: 0.42, metalness: 0.03, aoShadowTint: 'warm_peach' });
    const matTongue = makeMat('mat_chick_tongue', 'organic_skin', { color: '#FF7C8A', roughness: 0.38, metalness: 0.02 });
    const matEye = makeMat('mat_chick_eye', 'glass_clear', { color: '#181B22', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_chick_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_chick_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matRibbon = makeMat('mat_chick_ribbon', 'cloth_accent', { color: pal.ribbon, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold' });
    const matShell = makeMat('mat_chick_shell', 'stone_mineral', { color: pal.shell, roughness: 0.38, metalness: 0.02, aoShadowTint: 'warm_peach' });
    const matLeaf = makeMat('mat_chick_leaf', 'secondary_trim', { color: pal.leaf, roughness: 0.52, metalness: 0.02 });
    const matCharm = makeMat('mat_chick_charm', 'emissive_core', {
        color: '#F2C14E', roughness: 0.22, metalness: 0.52,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matDew = makeMat('mat_chick_dew', 'emissive_core', {
        color: '#E6FAFF', roughness: 0.14, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunny_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chick_coat) matByName.mat_chick_coat.color.set(p.coat);
        if (matByName.mat_chick_belly) matByName.mat_chick_belly.color.set(p.belly);
        if (matByName.mat_chick_marking) matByName.mat_chick_marking.color.set(p.marking);
        if (matByName.mat_chick_beak) matByName.mat_chick_beak.color.set(p.beak);
        if (matByName.mat_chick_ribbon) matByName.mat_chick_ribbon.color.set(p.ribbon);
        if (matByName.mat_chick_shell) matByName.mat_chick_shell.color.set(p.shell);
        if (matByName.mat_chick_leaf) matByName.mat_chick_leaf.color.set(p.leaf);
        if (matByName.mat_chick_charm) {
            setDayEmissive(matByName.mat_chick_charm, g, 0.14);
            setNightEmissive(matByName.mat_chick_charm, g, 1.35);
        }
        if (matByName.mat_chick_dew) {
            setDayEmissive(matByName.mat_chick_dew, g, 0.10);
            setNightEmissive(matByName.mat_chick_dew, g, 1.25);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.02, 0.012 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('chick_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.72);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.30, L.torsoLen * 0.56, 0.007 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.88 });
    const bellyPatch = makeMesh('chick_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0.008 * S);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const dorsalMarkGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.42, L.halfL * 0.34, {
        segZ: 10, segA: 12, spanAngleDeg: 68, thickness: 0.0024 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('chick_dorsal_mark', dorsalMarkGeo, matMark));
    dorsalMarkGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.52], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 26], y: [-40, 40], z: [-18, 18] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.062 * S, 0.020 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-26, 26], y: [-48, 48], z: [-22, 22] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.05, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('chick_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.14 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`chick_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`chick_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`chick_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const browGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.55, scaleY: 0.58, scaleZ: 0.55 });
    const browMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const br = makeMesh(`chick_brow_${side}`, browGeo, matMark, false);
        snapToSurface(br, headMesh, { parent: headPivot, azimuthDeg: sgn * 25, elevationDeg: 17, normalOffset: -0.002 * S, rollDeg: sgn * -12 });
        browMeshes[side] = br;
    }
    browGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.72, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`chick_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -17, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const beakUpperGeo = makeLatheProfile([
        [0, 0],
        [0.024 * S, 0.003 * S],
        [0.021 * S, 0.016 * S],
        [0.011 * S, 0.032 * S],
        [0, 0.040 * S]
    ], 12, [1.22, 1.0, 0.78]);
    beakUpperGeo.rotateX(Math.PI * 0.5);
    const beakUpperMesh = markNamedPart(makeMesh('chick_beak_upper', beakUpperGeo, matBeak));
    snapToSurface(beakUpperMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -11, normalOffset: -0.010 * S });
    beakUpperGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.028 * S, L.headLen * 0.42], {
        role: 'jaw_chirp', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const beakLowerGeo = makeLatheProfile([
        [0, 0],
        [0.017 * S, 0.002 * S],
        [0.013 * S, 0.014 * S],
        [0.006 * S, 0.024 * S],
        [0, 0.029 * S]
    ], 10, [1.15, 1.0, 0.68]);
    beakLowerGeo.rotateX(Math.PI * 0.54);
    const beakLowerMesh = makeMesh('chick_beak_lower', beakLowerGeo, matBeak);
    beakLowerMesh.position.set(0, -0.004 * S, -0.004 * S);
    jawPivot.add(beakLowerMesh);
    beakLowerGeo.dispose();

    const tongueGeo = makeSmoothBlob(0.008 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.15, scaleY: 0.45, scaleZ: 1.35 });
    const tongueMesh = makeMesh('chick_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, 0.001 * S, 0.006 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: beakUpperMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' },
            { mesh: browMeshes.l, partRole: 'brow_l' },
            { mesh: browMeshes.r, partRole: 'brow_r' }
        ]
    });

    const tuftSpecs = [
        { name: 'chick_tuft_main', pts: [[0, 0, 0], [0.005 * S, 0.028 * S, 0.006 * S], [0.012 * S, 0.052 * S, -0.004 * S]], rad: [0.015 * S, 0.012 * S, 0.004 * S], pos: [0.004 * S, L.craniumH * 0.44, 0.008 * S] },
        { name: 'chick_tuft_l', pts: [[0, 0, 0], [0.012 * S, 0.022 * S, 0.002 * S], [0.022 * S, 0.036 * S, -0.006 * S]], rad: [0.011 * S, 0.009 * S, 0.003 * S], pos: [0.014 * S, L.craniumH * 0.42, 0.002 * S] },
        { name: 'chick_tuft_r', pts: [[0, 0, 0], [-0.010 * S, 0.020 * S, -0.002 * S], [-0.018 * S, 0.032 * S, -0.010 * S]], rad: [0.010 * S, 0.008 * S, 0.003 * S], pos: [-0.010 * S, L.craniumH * 0.42, -0.002 * S] }
    ];
    for (const tf of tuftSpecs) {
        const tg = makeTaperedTube(tf.pts, tf.rad, 8, 8, { capEnds: true });
        const tm = makeMesh(tf.name, tg, matCoat);
        tm.position.set(...tf.pos);
        headPivot.add(tm);
        tg.dispose();
    }

    if (headAccessory === 'eggshell_cap') {
        const capGrp = makeBoneOffset(headPivot, 'eggshell_cap_off', [-0.14, 0.08, -0.22], [-0.012 * S, L.craniumH * 0.36, -0.006 * S], { isPreview: false });
        const shellPts = [
            [0, 0.072 * S],
            [0.036 * S, 0.068 * S],
            [0.068 * S, 0.048 * S],
            [0.084 * S, 0.014 * S],
            [0.082 * S, 0.000 * S],
            [0.074 * S, 0.000 * S],
            [0.073 * S, 0.014 * S],
            [0.058 * S, 0.042 * S],
            [0.030 * S, 0.060 * S],
            [0, 0.064 * S]
        ];
        const shellGeo = makeLatheProfile(shellPts, 18);
        capGrp.add(markNamedPart(makeMesh('chick_eggshell_dome', shellGeo, matShell)));
        shellGeo.dispose();

        const shardGeo = makeBeveledExtrude([[-0.018 * S, 0], [0.018 * S, 0], [0.002 * S, -0.024 * S]], 0.009 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S });
        const shardAngles = [0.35, 1.45, 2.55, 3.85, 5.10];
        for (let i = 0; i < shardAngles.length; i++) {
            const ang = shardAngles[i];
            const sh = makeMesh(`chick_eggshell_shard_${i + 1}`, shardGeo, matShell);
            sh.position.set(Math.sin(ang) * 0.078 * S, 0.004 * S, Math.cos(ang) * 0.078 * S);
            sh.rotation.y = ang;
            capGrp.add(sh);
        }
        shardGeo.dispose();
    } else if (headAccessory === 'leaf_sprout') {
        const sproutGrp = makeBoneOffset(headPivot, 'leaf_sprout_off', [0.04, 0.18, -0.10], [0.006 * S, L.craniumH * 0.45, 0.002 * S], { isPreview: false });
        const stemGeo = makeTaperedTube([[0, -0.012 * S, 0], [0.004 * S, 0.030 * S, 0], [0.002 * S, 0.062 * S, -0.004 * S]], [0.006 * S, 0.0045 * S, 0.0035 * S], 8, 8, { capEnds: true });
        sproutGrp.add(markNamedPart(makeMesh('chick_sprout_stem', stemGeo, matLeaf)));
        stemGeo.dispose();

        const leafGeo = makeBeveledExtrude([[0, 0], [0.018 * S, 0.016 * S], [0.014 * S, 0.044 * S], [0, 0.056 * S], [-0.014 * S, 0.044 * S], [-0.018 * S, 0.016 * S]], 0.007 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.005 * S });
        const leafL = makeMesh('chick_sprout_leaf_l', leafGeo, matLeaf);
        leafL.position.set(0.002 * S, 0.056 * S, -0.004 * S);
        leafL.rotation.set(0.18, 0.25, -0.78);
        const leafR = makeMesh('chick_sprout_leaf_r', leafGeo, matLeaf);
        leafR.position.set(0.002 * S, 0.050 * S, -0.004 * S);
        leafR.rotation.set(-0.15, -0.28, 0.92);
        sproutGrp.add(leafL, leafR);
        leafGeo.dispose();

        const dewGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
        const dewMesh = makeMesh('chick_sprout_dew', dewGeo, matDew, false);
        dewMesh.position.set(0.022 * S, 0.072 * S, 0.002 * S);
        sproutGrp.add(dewMesh);
        dewGeo.dispose();
    }

    if (hasNeckRibbon) {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([Math.sin(a) * (L.chestRx * 0.78), sFront.cy + sFront.ry * 0.34 - Math.cos(a) * 0.016 * S, L.halfL * 0.44 + Math.cos(a) * 0.074 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('chick_neck_ribbon', collarGeo, matRibbon)));
        collarGeo.dispose();

        const knotGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.82 });
        const knot = makeMesh('chick_ribbon_knot', knotGeo, matRibbon);
        knot.position.set(0.018 * S, sFront.cy + sFront.ry * 0.16, L.halfL * 0.44 + 0.078 * S);
        bodyPivot.add(knot);
        knotGeo.dispose();

        const bowLoopGeo = makeBeveledExtrude([[0, -0.010 * S], [0.032 * S, -0.018 * S], [0.036 * S, 0.014 * S], [0, 0.008 * S]], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S });
        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const loop = makeMesh(`chick_ribbon_bow_${tag}`, bowLoopGeo, matRibbon);
            loop.position.set(0.018 * S + sgn * 0.006 * S, sFront.cy + sFront.ry * 0.16, L.halfL * 0.44 + 0.076 * S);
            loop.rotation.set(0.12, sgn * -0.24, sgn === 1 ? 0.14 : Math.PI - 0.14);
            bodyPivot.add(loop);
        }
        bowLoopGeo.dispose();

        const rCharm = 0.016 * S;
        const charmGeo = makeBeveledExtrude([
            [0, rCharm], [rCharm * 0.34, rCharm * 0.32], [rCharm, rCharm * 0.24],
            [rCharm * 0.46, -rCharm * 0.22], [rCharm * 0.62, -rCharm * 0.92],
            [0, -rCharm * 0.48], [-rCharm * 0.62, -rCharm * 0.92],
            [-rCharm * 0.46, -rCharm * 0.22], [-rCharm, rCharm * 0.24], [-rCharm * 0.34, rCharm * 0.32]
        ], 0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S });
        const charm = markNamedPart(makeMesh('chick_star_charm', charmGeo, matCharm, false));
        charm.position.set(0.018 * S, sFront.cy + sFront.ry * 0.16 - 0.022 * S, L.halfL * 0.44 + 0.084 * S);
        bodyPivot.add(charm);
        charmGeo.dispose();
    }

    const wingBodyGeo = makeBeveledExtrude([
        [0, 0.026 * S],
        [0.056 * S, 0.018 * S],
        [0.078 * S, -0.010 * S],
        [0.048 * S, -0.036 * S],
        [0, -0.028 * S]
    ], 0.024 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S });
    const wingTipGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.65, scaleY: 0.72, scaleZ: 0.56 });
    const wingCovertGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.35, scaleY: 0.78, scaleZ: 0.45 });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPivot = markNamedPart(makeBonePivot(`wing_${side}_pivot`, bodyPivot, [sgn * (sMid.rx * 0.86), sMid.cy + 0.014 * S, 0.006 * S], {
            role: 'wing_flap', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-30, 30], z: side === 'l' ? [-25, 65] : [-65, 25] }
        }));
        const flapLiftZ = side === 'l' ? 0.34 : -0.22;
        const sweepY = side === 'l' ? -0.46 : 0.46;
        const wingOff = makeBoneOffset(wingPivot, `wing_${side}_off`, [0.12, sweepY, flapLiftZ], [0, 0, 0], { isPreview: false });

        const wMain = makeMesh(`chick_wing_${side}`, wingBodyGeo, matCoat);
        if (side === 'r') wMain.rotation.y = Math.PI;
        wMain.position.set(-sgn * 0.012 * S, 0, 0);
        wingOff.add(wMain);

        const covert = makeMesh(`chick_wing_covert_${side}`, wingCovertGeo, matMark);
        covert.position.set(sgn * 0.022 * S, 0.006 * S, 0.010 * S);
        covert.rotation.z = sgn * -0.18;
        wingOff.add(covert);

        const tip1 = makeMesh(`chick_wing_tip1_${side}`, wingTipGeo, matCoat);
        tip1.position.set(sgn * 0.062 * S, 0.002 * S, -0.002 * S);
        tip1.rotation.z = sgn * -0.22;
        const tip2 = makeMesh(`chick_wing_tip2_${side}`, wingTipGeo, matCoat);
        tip2.position.set(sgn * 0.054 * S, -0.018 * S, -0.004 * S);
        tip2.rotation.z = sgn * -0.42;
        wingOff.add(tip1, tip2);
    }
    wingBodyGeo.dispose(); wingTipGeo.dispose(); wingCovertGeo.dispose();

    const sLeg = torsoSpec.evalAtZ(L.legZ);
    const originY = sLeg.cy - sLeg.ry * 0.35;
    const legLengthVal = Math.max(0.055 * S, L.hipY + originY - L.footDrop);

    const drumstickGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.05 });
    const ankleGeo = makeRoundedBox(0.024 * S, 0.016 * S, 0.026 * S, 0.006 * S, 2, 2.2);
    const footPadGeo = makeRoundedBox(0.032 * S, L.footDrop, 0.036 * S, 0.008 * S, 2, 2.25);
    const rToe = 0.011 * S;
    const toeFrontGeo = makeSmoothBlob(rToe, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.92, scaleY: 0.85, scaleZ: 2.15 });
    const toeBackGeo = makeSmoothBlob(rToe * 0.88, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.88, scaleY: 0.80, scaleZ: 1.45 });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_r${side}`, matBeak, {
            upperLen: legLengthVal * 0.50, lowerLen: legLengthVal * 0.50,
            rTop: 0.018 * S, rJoint: 0.013 * S, rEnd: 0.011 * S, chubbyFlare: 0.16, isLeg: true,
            origin: [sgn * L.legHalfX, originY, L.legZ],
            upperBoneName: `leg_r${side}_pivot`, lowerBoneName: `shin_r${side}_pivot`,
            parent: bodyPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const drumstick = makeMesh(`chick_drumstick_${side}`, drumstickGeo, matCoat);
        drumstick.position.set(0, -legLengthVal * 0.18, 0);
        leg.upperAttachFrame.add(drumstick);

        const ankle = makeMesh(`chick_ankle_${side}`, ankleGeo, matBeak);
        ankle.position.set(leg.endLocalPos[0], leg.endLocalPos[1] + 0.004 * S, leg.endLocalPos[2]);
        leg.lowerBone.add(ankle);

        const footY = leg.endLocalPos[1] - L.footDrop * 0.5;
        const pad = makeMesh(`chick_foot_pad_${side}`, footPadGeo, matBeak);
        pad.position.set(leg.endLocalPos[0], footY, leg.endLocalPos[2] + 0.006 * S);
        leg.lowerBone.add(pad);

        const toeDefs = [
            { tag: 'c', dx: 0, dz: 0.026 * S, ry: 0 },
            { tag: 'in', dx: -sgn * 0.016 * S, dz: 0.022 * S, ry: -sgn * 0.42 },
            { tag: 'out', dx: sgn * 0.016 * S, dz: 0.022 * S, ry: sgn * 0.42 }
        ];
        for (const td of toeDefs) {
            const toe = makeMesh(`chick_toe_${td.tag}_${side}`, toeFrontGeo, matBeak);
            toe.position.set(leg.endLocalPos[0] + td.dx, footY - 0.001 * S, leg.endLocalPos[2] + td.dz);
            toe.rotation.y = td.ry;
            leg.lowerBone.add(toe);
        }
        const toeBack = makeMesh(`chick_toe_back_${side}`, toeBackGeo, matBeak);
        toeBack.position.set(leg.endLocalPos[0], footY - 0.001 * S, leg.endLocalPos[2] - 0.016 * S);
        leg.lowerBone.add(toeBack);
    }
    drumstickGeo.dispose(); ankleGeo.dispose(); footPadGeo.dispose(); toeFrontGeo.dispose(); toeBackGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.022 * S, -L.halfL * 0.78], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 32], y: [-40, 40] }
    }));
    const tailRes = makeSkinnedTube('chick_tail', [
        [0, 0, 0.015 * S],
        [0, 0.024 * S, -0.028 * S],
        [0, 0.056 * S, -0.048 * S]
    ], [0.026 * S, 0.028 * S, 0.014 * S], matCoat, { boneCount: 3, bonePrefix: 'tail', parent: tailPivot });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 28], y: [-35, 35] } });
    }

    const tailPuffGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.85, scaleY: 0.85, scaleZ: 1.55 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tp = makeMesh(`chick_tail_puff_${side}`, tailPuffGeo, matMark);
        tp.position.set(sgn * 0.018 * S, 0.006 * S, -0.008 * S);
        tp.rotation.set(0.38, sgn * 0.36, 0);
        tailRes.bones[1].add(tp);
    }
    tailPuffGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.002 * S, 0.026 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_chick_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'y' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(legLengthVal.toFixed(4)),
            frontLegLength: Number(legLengthVal.toFixed(4)),
            rearLegLength: Number(legLengthVal.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.legHalfX * 2).toFixed(4))
        }
    });
}