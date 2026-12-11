// Asset: tree_frog | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Red-Eyed Tree Frog — Vinyl Chibi Rainforest Amphibian (quadruped_creature)
// Sculpted dorsal eye turrets, articulated jaw & vocal sac, webbed suction-pad toes, tilted leaf hat.

export const meta = {
    id: 'tree_frog',
    name: 'Red-Eyed Tree Frog',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'wild_critter', 'facial_morphs'],
    sceneTags: ['frog', 'tree_frog', 'amphibian', 'rainforest', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_eyed_emerald', options: ['red_eyed_emerald', 'poison_dart_cobalt', 'golden_bell_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.24, max: 0.32, step: 0.01 },
        hasLeafHat: { type: 'boolean', group: 'structure', default: true },
        vocalSacPuff: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Tree Frog', values: { colorway: 'red_eyed_emerald', accentColor: '', bodyLength: 0.27, hasLeafHat: true, vocalSacPuff: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tadpole Sprout', values: { colorway: 'red_eyed_emerald', accentColor: '', bodyLength: 0.24, hasLeafHat: false, vocalSacPuff: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Golden Bell Bullfrog', values: { colorway: 'golden_bell_amber', accentColor: '', bodyLength: 0.31, hasLeafHat: true, vocalSacPuff: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Dart', values: { colorway: 'poison_dart_cobalt', accentColor: '#00E5FF', bodyLength: 0.27, hasLeafHat: true, vocalSacPuff: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Cobalt Croaker', values: { colorway: 'poison_dart_cobalt', accentColor: '#FF9E2C', bodyLength: 0.29, hasLeafHat: false, vocalSacPuff: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tropical_monstera_leaf', 'mossy_rainforest_log', 'water_lily_pad', 'glowing_firefly_jar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, makeSkinnedLimb, makeBeveledExtrude,
        makeTaperedTube, makeLatheProfile, makeSmoothBlob, makeRoundedBox,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_eyed_emerald', 'poison_dart_cobalt', 'golden_bell_amber'], 'red_eyed_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.32, 0.27);
    const hasLeafHat = options.hasLeafHat !== undefined ? Boolean(options.hasLeafHat) : true;
    const vocalSacPuff = options.vocalSacPuff !== undefined ? Boolean(options.vocalSacPuff) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasLeafHat, vocalSacPuff, nightMode, scale: S });

    const PALETTES = {
        red_eyed_emerald: {
            skin: '#49B64E', dorsal: '#2F8A3A', belly: '#F6F3D4', flank: '#3E82D6',
            foot: '#F07828', iris: '#E5352B', leaf: '#2E7D3B', stem: '#4F7A32', glow: '#FF9E2C'
        },
        poison_dart_cobalt: {
            skin: '#2B6CE0', dorsal: '#19357A', belly: '#B8E0F8', flank: '#1E283C',
            foot: '#1B3A78', iris: '#FF9E2C', leaf: '#286E58', stem: '#3B6648', glow: '#00E5FF'
        },
        golden_bell_amber: {
            skin: '#E6A832', dorsal: '#9C5E1A', belly: '#FFF6D8', flank: '#56A846',
            foot: '#D95D2B', iris: '#C93B4B', leaf: '#3E8C44', stem: '#6E5A2E', glow: '#FFE066'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_eyed_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.175 * S,
        headLen: 0.195 * S,
        craniumW: 0.225 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.098 * S,
        chestRy: 0.088 * S,
        legLen: 0.098 * S,
        hipY: 0.128 * S,
        frontZ: bodyLength * 0.28 * S,
        rearZ: -bodyLength * 0.28 * S,
        hasLeafHat,
        vocalSacPuff
    });

    const matSkin = makeMat('mat_frog_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.38, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matDorsal = makeMat('mat_frog_dorsal', 'organic_skin', {
        color: pal.dorsal, roughness: 0.42, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matBelly = makeMat('mat_frog_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matFlank = makeMat('mat_frog_flank', 'secondary_trim', {
        color: pal.flank, roughness: 0.44, metalness: 0.03
    });
    const matFoot = makeMat('mat_frog_foot', 'secondary_trim', {
        color: pal.foot, roughness: 0.44, metalness: 0.04, microKind: 'rubber'
    });
    const matIris = makeMat('mat_frog_iris', 'glass_clear', {
        color: pal.iris, roughness: 0.08, metalness: 0.12,
        emissive: pal.iris, emissiveIntensity: nightMode ? 0.85 : 0.05,
        dayEmissive: pal.iris, dayEmissiveIntensity: 0.05, nightEmissive: pal.iris, nightEmissiveIntensity: 0.85
    });
    const matPupil = makeMat('mat_frog_pupil', 'glass_clear', {
        color: '#14171E', roughness: 0.06, metalness: 0.10
    });
    const matCatchlight = makeMat('mat_frog_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.70
    });
    const matBlush = makeMat('mat_frog_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matTongue = makeMat('mat_frog_tongue', 'organic_skin', {
        color: '#F26B7A', roughness: 0.36, metalness: 0.02
    });
    const matLeaf = makeMat('mat_frog_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.64, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStem = makeMat('mat_frog_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.72, metalness: 0.02
    });
    const matDew = makeMat('mat_frog_dew', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_eyed_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_frog_skin) matByName.mat_frog_skin.color.set(p.skin);
        if (matByName.mat_frog_dorsal) matByName.mat_frog_dorsal.color.set(p.dorsal);
        if (matByName.mat_frog_belly) matByName.mat_frog_belly.color.set(p.belly);
        if (matByName.mat_frog_flank) matByName.mat_frog_flank.color.set(p.flank);
        if (matByName.mat_frog_foot) matByName.mat_frog_foot.color.set(p.foot);
        if (matByName.mat_frog_leaf) matByName.mat_frog_leaf.color.set(p.leaf);
        if (matByName.mat_frog_stem) matByName.mat_frog_stem.color.set(p.stem);
        if (matByName.mat_frog_iris) {
            matByName.mat_frog_iris.color.set(p.iris);
            setDayEmissive(matByName.mat_frog_iris, p.iris, 0.05);
            setNightEmissive(matByName.mat_frog_iris, p.iris, 0.85);
        }
        if (matByName.mat_frog_dew) {
            matByName.mat_frog_dew.color.set(g);
            setDayEmissive(matByName.mat_frog_dew, g, 0.18);
            setNightEmissive(matByName.mat_frog_dew, g, 1.40);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-32, 32], z: [-16, 16] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 0.94, 0.018 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.10
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('frog_torso', torsoGeo, matSkin)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.42, L.torsoLen * 0.66, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.88 });
    const bellyPatch = makeMesh('frog_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0.005 * S);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const dorsalGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.72, L.halfL * 0.58, {
        segZ: 10, segA: 12, spanAngleDeg: 72, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('frog_dorsal_saddle', dorsalGeo, matDorsal));
    dorsalGeo.dispose();

    const flankBarGeo = makeRoundedBox(0.012 * S, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.2);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [idx, zFrac] of [-0.34, -0.05, 0.24].entries()) {
            const zPos = zFrac * L.halfL;
            const frame = torsoSpec.evalSurfaceFrameAt(zPos, sgn * Math.PI * 0.44, -0.002 * S);
            const bar = makeMesh(`frog_flank_stripe_${side}_${idx + 1}`, flankBarGeo, matFlank);
            bar.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
            bar.rotation.set(0.18, sgn * 0.14, sgn * 0.26);
            bodyPivot.add(bar);
        }
    }
    flankBarGeo.dispose();

    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.88);
    const rumpGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.95 });
    const rumpNub = makeMesh('frog_rump_nub', rumpGeo, matDorsal);
    rumpNub.position.set(0, sRear.cy + 0.018 * S, -L.halfL * 0.86);
    bodyPivot.add(rumpNub);
    rumpGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.82);
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.36, L.halfL * 0.66], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-35, 35], z: [-14, 14] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.036 * S, 0.034 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-45, 45], z: [-18, 18] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.10, faceFlatten: 0.12
    });
    const headMesh = markNamedPart(makeMesh('frog_head', headGeo, matSkin));
    headPivot.add(headMesh);
    headGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -L.craniumH * 0.24, L.headLen * 0.14], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 32] }
    }));
    const chinGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.48, scaleY: 0.54, scaleZ: 1.18 });
    const chinMesh = makeMesh('frog_jaw_chin', chinGeo, matBelly);
    chinMesh.position.set(0, -0.014 * S, 0.034 * S);
    jawPivot.add(chinMesh);
    chinGeo.dispose();

    const tongueGeo = makeTaperedTube(
        [[0, 0.004 * S, 0.016 * S], [0, 0.008 * S, 0.048 * S], [0, 0.003 * S, 0.068 * S]],
        [0.016 * S, 0.018 * S, 0.012 * S], 8, 8, { profile: 'ribbon', aspect: 0.45 }
    );
    const tongueMesh = makeMesh('frog_tongue', tongueGeo, matTongue);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    if (L.vocalSacPuff) {
        const sacGeo = makeSmoothBlob(0.054 * S, { wSeg: 12, hSeg: 10, amp: 0.015, scaleX: 1.32, scaleY: 0.88, scaleZ: 1.06 });
        const sacMesh = markNamedPart(makeMesh('frog_vocal_sac', sacGeo, matBelly));
        sacMesh.position.set(0, -0.044 * S, 0.030 * S);
        jawPivot.add(sacMesh);
        sacGeo.dispose();

        const dewThroatGeo = new THREE.SphereGeometry(0.011 * S, 8, 8);
        const dewThroat = makeMesh('frog_throat_dew', dewThroatGeo, matDew, false);
        dewThroat.position.set(0.038 * S, -0.040 * S, 0.072 * S);
        jawPivot.add(dewThroat);
        dewThroatGeo.dispose();
    }

    const rTurret = 0.24 * L.craniumH;
    const rEye = 0.175 * L.craniumH;
    const turretGeo = makeSmoothBlob(rTurret, { wSeg: 12, hSeg: 10, amp: 0.01, scaleX: 1.02, scaleY: 1.06, scaleZ: 1.02 });
    const eyeGeo = new THREE.SphereGeometry(rEye, 14, 12);
    eyeGeo.scale(0.96, 1.04, 0.72);
    const pupilGeo = new THREE.SphereGeometry(rEye * 0.56, 10, 8);
    pupilGeo.scale(0.32, 1.18, 0.42);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.24, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const turret = makeMesh(`frog_eye_dome_${side}`, turretGeo, matSkin);
        snapToSurface(turret, headMesh, { parent: headPivot, azimuthDeg: sgn * 34, elevationDeg: 24, normalOffset: rTurret * 0.20 });

        const eyeM = makeMesh(`frog_eye_iris_${side}`, eyeGeo, matIris, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;

        const pupilM = makeMesh(`frog_eye_pupil_${side}`, pupilGeo, matPupil, false);
        pupilM.position.set(0, 0, rEye * 0.54);
        const clA = makeMesh(`frog_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.28, rEye * 0.30, rEye * 0.58);
        const clB = makeMesh(`frog_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.26, -rEye * 0.24, rEye * 0.56);
        eyeM.add(pupilM, clA, clB);

        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 34, elevationDeg: 22, normalOffset: rTurret * 0.62 });
        eyeMeshes[side] = eyeM;
    }
    turretGeo.dispose(); eyeGeo.dispose(); pupilGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const rNostril = 0.0075 * S;
    const nostrilGeo = new THREE.SphereGeometry(rNostril, 8, 6);
    nostrilGeo.scale(1.1, 0.8, 0.65);
    const nostrilMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nos = makeMesh(`frog_nostril_${side}`, nostrilGeo, matDorsal, false);
        snapToSurface(nos, headMesh, { parent: headPivot, azimuthDeg: sgn * 12, elevationDeg: -6, normalOffset: 0.001 * S });
        nostrilMeshes[side] = nos;
    }
    nostrilGeo.dispose();

    const blushGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`frog_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 44, elevationDeg: -16, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const smileGeo = makeTaperedTube(
        [[-0.056 * S, -0.002 * S, -0.018 * S], [-0.026 * S, -0.010 * S, 0.002 * S], [0, -0.012 * S, 0.008 * S], [0.026 * S, -0.010 * S, 0.002 * S], [0.056 * S, -0.002 * S, -0.018 * S]],
        0.0038 * S, 12, 6
    );
    const smileMesh = makeMesh('frog_smile_line', smileGeo, matDorsal, false);
    snapToSurface(smileMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -22, normalOffset: 0.001 * S });
    smileGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: nostrilMeshes.l, partRole: 'nose' },
            { mesh: nostrilMeshes.r, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    if (L.hasLeafHat) {
        const hatPivot = makeBonePivot('leaf_hat_pivot', headPivot, [0.012 * S, L.craniumH * 0.44, -0.006 * S], {
            role: 'hat_wobble', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-15, 15], z: [-18, 18] }
        });
        const hatOff = makeBoneOffset(hatPivot, 'leaf_hat_off', [-0.14, 0.16, -0.22], [0, 0, 0], { isPreview: false });
        const leafPts = [
            [0, -0.068 * S], [0.052 * S, -0.056 * S], [0.094 * S, -0.012 * S],
            [0.088 * S, 0.044 * S], [0.042 * S, 0.084 * S], [0, 0.106 * S],
            [-0.042 * S, 0.084 * S], [-0.088 * S, 0.044 * S], [-0.094 * S, -0.012 * S],
            [-0.052 * S, -0.056 * S]
        ];
        const leafGeo = makeBeveledExtrude(leafPts, 0.010 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.014 * S });
        const leafMesh = markNamedPart(makeMesh('frog_leaf_hat', leafGeo, matLeaf));
        leafMesh.position.set(0, -0.006 * S, 0.006 * S);
        hatOff.add(leafMesh);
        leafGeo.dispose();

        const veinGeo = makeTaperedTube(
            [[0, 0.002 * S, -0.062 * S], [0, 0.005 * S, 0.010 * S], [0, 0.002 * S, 0.088 * S]],
            [0.0055 * S, 0.0042 * S, 0.0024 * S], 8, 6
        );
        hatOff.add(makeMesh('frog_leaf_vein', veinGeo, matStem));
        veinGeo.dispose();

        const stemGeo = makeTaperedTube(
            [[0, 0.002 * S, -0.060 * S], [0.008 * S, 0.022 * S, -0.084 * S], [0.018 * S, 0.036 * S, -0.096 * S]],
            [0.006 * S, 0.0045 * S, 0.0032 * S], 8, 6
        );
        hatOff.add(makeMesh('frog_leaf_stem', stemGeo, matStem));
        stemGeo.dispose();

        const dewGeo = makeLatheProfile(
            [[0, 0], [0.012 * S, 0.002 * S], [0.014 * S, 0.009 * S], [0.009 * S, 0.018 * S], [0.003 * S, 0.024 * S], [0, 0.026 * S]],
            10
        );
        const dewMesh = makeMesh('frog_leaf_dew', dewGeo, matDew, false);
        dewMesh.position.set(0.036 * S, 0.004 * S, 0.044 * S);
        hatOff.add(dewMesh);
        dewGeo.dispose();
    }

    const palmGeo = makeRoundedBox(0.042 * S, 0.018 * S, 0.044 * S, 0.008 * S, 2, 2.2);
    const toeGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.030 * S, 0.005 * S, 2, 2.2);
    const rPad = 0.0115 * S;
    const padGeo = makeLatheProfile(
        [[0, 0], [rPad * 0.96, 0.001 * S], [rPad, 0.005 * S], [rPad * 0.82, 0.011 * S], [0, 0.013 * S]],
        10
    );
    const haunchGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.84, scaleY: 1.18, scaleZ: 1.24 });

    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.34;
        const pairLegLen = Math.max(0.055 * S, L.hipY + originY - 0.018 * S);
        legPairLens[prefix] = pairLegLen;
        const isRear = prefix === 'r';

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSkin, {
                upperLen: pairLegLen * 0.52,
                lowerLen: pairLegLen * 0.48,
                rTop: (isRear ? 0.036 : 0.028) * S,
                rJoint: (isRear ? 0.026 : 0.022) * S,
                rEnd: 0.020 * S,
                chubbyFlare: isRear ? 0.24 : 0.16,
                isLeg: true,
                origin: [sgn * (sLeg.rx * (isRear ? 0.72 : 0.66)), originY, zPos],
                restAngleZDeg: sgn * (isRear ? 10 : 6),
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            if (isRear) {
                const haunch = makeMesh(`frog_haunch_${side}`, haunchGeo, matSkin);
                haunch.position.set(sgn * 0.008 * S, -pairLegLen * 0.18, -0.014 * S);
                haunch.rotation.set(0.28, 0, sgn * 0.14);
                leg.upperAttachFrame.add(haunch);
            }

            const footPalm = makeMesh(`frog_foot_${prefix}${side}`, palmGeo, matFoot);
            const fx = leg.endLocalPos[0] + sgn * 0.006 * S;
            const fy = leg.endLocalPos[1] - 0.006 * S;
            const fz = leg.endLocalPos[2] + 0.014 * S;
            footPalm.position.set(fx, fy, fz);
            leg.lowerBone.add(footPalm);

            for (const [tIdx, angDeg] of [-30, 0, 30].entries()) {
                const rad = (angDeg * Math.PI) / 180;
                const toe = makeMesh(`frog_toe_${prefix}${side}_${tIdx + 1}`, toeGeo, matFoot);
                const toeReach = 0.024 * S;
                toe.position.set(fx + Math.sin(rad) * toeReach, fy - 0.002 * S, fz + Math.cos(rad) * toeReach);
                toe.rotation.y = rad;
                leg.lowerBone.add(toe);

                const pad = makeMesh(`frog_toepad_${prefix}${side}_${tIdx + 1}`, padGeo, matFoot);
                const padReach = 0.038 * S;
                pad.position.set(fx + Math.sin(rad) * padReach, fy - 0.009 * S, fz + Math.cos(rad) * padReach);
                leg.lowerBone.add(pad);
            }
        }
    }
    palmGeo.dispose(); toeGeo.dispose(); padGeo.dispose(); haunchGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.006 * S, 0.068 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_frog_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legPairLens.f + legPairLens.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legPairLens.f.toFixed(4)),
            rearLegLength: Number(legPairLens.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}