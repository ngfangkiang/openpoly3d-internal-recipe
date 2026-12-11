// Asset: mochi_giant_panda | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02a_pet_companion) | Rig: quadruped_creature

export const meta = {
    id: 'mochi_giant_panda',
    name: 'Mochi Giant Panda',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'panda', 'bear', 'bamboo', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_giant', options: ['classic_giant', 'qinling_mocha', 'bamboo_spirit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.24, max: 0.31, step: 0.01 },
        collarStyle: { type: 'select', group: 'structure', default: 'jade_ribbon', options: ['jade_ribbon', 'silk_scarf', 'none'] },
        hasBambooSprig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mochi Panda',
            values: { colorway: 'classic_giant', accentColor: '', bodyLength: 0.27, collarStyle: 'jade_ribbon', hasBambooSprig: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Teacup Cub',
            values: { colorway: 'classic_giant', accentColor: '', bodyLength: 0.24, collarStyle: 'none', hasBambooSprig: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Chonky Qinling',
            values: { colorway: 'qinling_mocha', accentColor: '', bodyLength: 0.31, collarStyle: 'silk_scarf', hasBambooSprig: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Jade Spirit',
            values: { colorway: 'bamboo_spirit', accentColor: '#00E5FF', bodyLength: 0.28, collarStyle: 'jade_ribbon', hasBambooSprig: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Cozy Scarf Cub',
            values: { colorway: 'qinling_mocha', accentColor: '#FF9E2C', bodyLength: 0.29, collarStyle: 'silk_scarf', hasBambooSprig: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['bamboo_grove_cluster', 'cozy_pet_bed', 'stone_garden_lantern', 'ceramic_tea_bowl'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeConformedSaddlePad, makeCurvedPatch,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, makeLatheProfile, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_giant', 'qinling_mocha', 'bamboo_spirit'], 'classic_giant');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.31, 0.27);
    const collarStyle = pick(options.collarStyle, ['jade_ribbon', 'silk_scarf', 'none'], 'jade_ribbon');
    const hasBambooSprig = options.hasBambooSprig !== undefined ? Boolean(options.hasBambooSprig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, collarStyle, hasBambooSprig, nightMode, scale: S });

    const PALETTES = {
        classic_giant: { white: '#F7F3EA', dark: '#272A32', belly: '#FFF9EF', collar: '#C93B4B', charm: '#4CD4A0', glow: '#4CD4A0' },
        qinling_mocha: { white: '#F3E8D8', dark: '#6B4E3B', belly: '#FFF6E8', collar: '#2F6FD6', charm: '#E6B84C', glow: '#FF9E2C' },
        bamboo_spirit: { white: '#EEF7F4', dark: '#29404A', belly: '#FFFFFF', collar: '#3B8C5A', charm: '#00E5FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_giant;
    const charmGlow = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.205 * S,
        headLen: 0.21 * S,
        craniumW: 0.24 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.104 * S,
        chestRy: 0.098 * S,
        legLen: 0.105 * S,
        hipY: 0.146 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        pawDrop: 0.025 * S
    });

    const matWhite = makeMat('mat_panda_white', 'organic_skin', {
        color: pal.white, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matDark = makeMat('mat_panda_dark', 'organic_skin', {
        color: pal.dark, roughness: 0.46, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.07
    });
    const matBelly = makeMat('mat_panda_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.50, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matEye = makeMat('mat_panda_eye', 'glass_clear', { color: '#14171E', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_panda_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_panda_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matPink = makeMat('mat_panda_pink', 'organic_skin', { color: '#F29CA3', roughness: 0.48, metalness: 0.02 });
    const matCollar = makeMat('mat_panda_collar', 'cloth_accent', {
        color: pal.collar, roughness: 0.76, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_panda_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.54 });
    const matCharm = makeMat('mat_panda_charm', 'emissive_core', {
        color: pal.charm, roughness: 0.14, metalness: 0.12,
        emissive: charmGlow, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: charmGlow, dayEmissiveIntensity: 0.14,
        nightEmissive: charmGlow, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matBamboo = makeMat('mat_panda_bamboo', 'wood_natural', { color: '#5DA646', roughness: 0.66, metalness: 0.02 });
    const matLeaf = makeMat('mat_panda_leaf', 'primary_surface', { color: '#3E8738', roughness: 0.58, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_giant;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_panda_white) matByName.mat_panda_white.color.set(p.white);
        if (matByName.mat_panda_dark) matByName.mat_panda_dark.color.set(p.dark);
        if (matByName.mat_panda_belly) matByName.mat_panda_belly.color.set(p.belly);
        if (matByName.mat_panda_collar) matByName.mat_panda_collar.color.set(p.collar);
        if (matByName.mat_panda_charm) {
            matByName.mat_panda_charm.color.set(p.charm);
            setDayEmissive(matByName.mat_panda_charm, g, 0.14);
            setNightEmissive(matByName.mat_panda_charm, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.0, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('panda_torso', torsoGeo, matWhite)));
    torsoGeo.dispose();

    const bandGeo = makeConformedSaddlePad(torsoSpec, L.halfL * 0.10, L.halfL * 0.84, {
        segZ: 10, segA: 24, spanAngleDeg: 325, thickness: 0.0028 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(markNamedPart(makeMesh('panda_shoulder_band', bandGeo, matDark)));
    bandGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.58, 0.007 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('panda_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, -0.012 * S);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.058 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.07, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('panda_head', headGeo, matWhite));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rPatch = 0.215 * L.craniumH;
    const patchGeo = makeSmoothBlob(rPatch, { wSeg: 12, hSeg: 10, amp: 0.015, scaleX: 1.05, scaleY: 1.24, scaleZ: 0.24 });
    const rEye = 0.132 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);

    const patchMeshes = {};
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const patchM = makeMesh(`panda_eyepatch_${side}`, patchGeo, matDark, false);
        patchM.userData.aoOccluder = false;
        snapToSurface(patchM, headMesh, {
            parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -2, normalOffset: -0.002 * S, rollDeg: sgn * -16
        });
        patchMeshes[side] = patchM;

        const eyeM = makeMesh(`panda_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`panda_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`panda_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, {
            parent: headPivot, azimuthDeg: sgn * 27, elevationDeg: -2, normalOffset: -rEye * 0.06
        });
        eyeMeshes[side] = eyeM;
    }
    patchGeo.dispose(); eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.32, scaleY: 0.84, scaleZ: 0.78 });
    const noseMesh = makeMesh('panda_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.0015 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.88, scaleZ: 0.78 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`panda_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 10.5, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.32 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`panda_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.036 * S, L.headLen * 0.36], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const tongueGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.25 });
    const tongueMesh = makeMesh('panda_tongue', tongueGeo, matPink, false);
    tongueMesh.position.set(0, -0.004 * S, 0.014 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: patchMeshes.l, partRole: 'eye_iris' },
            { mesh: patchMeshes.r, partRole: 'eye_iris' },
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const rEar = 0.044 * S;
    const earOuterGeo = makeSmoothBlob(rEar, { wSeg: 12, hSeg: 10, amp: 0.01, scaleX: 1.04, scaleY: 0.96, scaleZ: 0.46 });
    const earInnerGeo = makeSmoothBlob(rEar * 0.54, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.96, scaleY: 0.90, scaleZ: 0.36 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.078 * S, 0.072 * S, 0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 18], z: [-22, 22] }
        });
        const tiltZ = side === 'l' ? 0.24 : -0.10;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.06, sgn * 0.14, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`panda_ear_${side}`, earOuterGeo, matDark);
        earOuter.position.set(0, 0.008 * S, 0);
        const earInner = makeMesh(`panda_ear_inner_${side}`, earInnerGeo, matPink, false);
        earInner.position.set(0, 0.006 * S, 0.013 * S);
        earOff.add(earOuter, earInner);
    }
    earOuterGeo.dispose(); earInnerGeo.dispose();

    if (hasBambooSprig) {
        const stalkPts = [
            [-0.012 * S, -0.002 * S, 0.010 * S],
            [-0.048 * S, 0.004 * S, 0.026 * S],
            [-0.088 * S, 0.016 * S, 0.036 * S],
            [-0.122 * S, 0.032 * S, 0.042 * S]
        ];
        const stalkGeo = makeTaperedTube(stalkPts, [0.0068 * S, 0.0062 * S, 0.0056 * S, 0.0044 * S], 12, 8);
        jawPivot.add(markNamedPart(makeMesh('panda_bamboo_stalk', stalkGeo, matBamboo)));
        stalkGeo.dispose();

        const nodeGeo = makeRoundedBox(0.015 * S, 0.015 * S, 0.008 * S, 0.003 * S, 2, 2.2);
        for (const [idx, pt] of [[1, stalkPts[1]], [2, stalkPts[2]]]) {
            const nodeM = makeMesh(`panda_bamboo_node_${idx}`, nodeGeo, matBamboo, false);
            nodeM.position.set(pt[0], pt[1], pt[2]);
            nodeM.rotation.set(0.12, 0.35, -0.25);
            jawPivot.add(nodeM);
        }
        nodeGeo.dispose();

        const leafPts = [[0, 0], [0.012 * S, 0.016 * S], [0.006 * S, 0.044 * S], [0, 0.056 * S], [-0.006 * S, 0.044 * S], [-0.012 * S, 0.016 * S]];
        const leafGeo = makeBeveledExtrude(leafPts, 0.004 * S, 0.0014 * S, { axis: 'z', cornerRadius: 0.003 * S });
        const leafA = makeMesh('panda_bamboo_leaf_1', leafGeo, matLeaf);
        leafA.position.set(stalkPts[2][0], stalkPts[2][1], stalkPts[2][2]);
        leafA.rotation.set(0.25, 0.40, 0.65);
        const leafB = makeMesh('panda_bamboo_leaf_2', leafGeo, matLeaf);
        leafB.position.set(stalkPts[3][0], stalkPts[3][1], stalkPts[3][2]);
        leafB.rotation.set(-0.18, 0.25, 1.15);
        leafB.scale.set(0.86, 0.86, 1.0);
        jawPivot.add(leafA, leafB);
        leafGeo.dispose();
    }

    if (collarStyle === 'jade_ribbon') {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.088 * S, 0.042 * S - Math.cos(a) * 0.022 * S, L.halfL * 0.66 + Math.cos(a) * 0.076 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('panda_collar_band', collarGeo, matCollar)));
        collarGeo.dispose();

        const rCharm = 0.023 * S;
        const charmGeo = makeLatheProfile([
            [0, -0.006 * S], [rCharm * 0.82, -0.006 * S], [rCharm, -0.002 * S],
            [rCharm, 0.002 * S], [rCharm * 0.82, 0.006 * S], [0, 0.006 * S]
        ], 14);
        const charmM = makeMesh('panda_jade_charm', charmGeo, matCharm, false);
        charmM.rotation.x = Math.PI * 0.5;
        charmM.position.set(0.016 * S, 0.006 * S, L.halfL * 0.66 + 0.084 * S);
        bodyPivot.add(charmM);
        charmGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.007 * S, 0.0022 * S, 6, 10);
        const ringM = makeMesh('panda_charm_ring', ringGeo, matBrass, false);
        ringM.position.set(0.016 * S, 0.026 * S, L.halfL * 0.66 + 0.082 * S);
        bodyPivot.add(ringM);
        ringGeo.dispose();

        const tasselGeo = makeLatheProfile([
            [0, -0.024 * S], [0.009 * S, -0.022 * S], [0.005 * S, 0], [0, 0.002 * S]
        ], 10);
        const tasselM = makeMesh('panda_charm_tassel', tasselGeo, matCollar, false);
        tasselM.position.set(0.016 * S, -0.014 * S, L.halfL * 0.66 + 0.085 * S);
        bodyPivot.add(tasselM);
        tasselGeo.dispose();
    } else if (collarStyle === 'silk_scarf') {
        const scarfPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            scarfPts.push([Math.sin(a) * 0.094 * S, 0.044 * S - Math.cos(a) * 0.024 * S, L.halfL * 0.66 + Math.cos(a) * 0.082 * S]);
        }
        const scarfGeo = makeTaperedTube(scarfPts, 0.020 * S, 18, 10, { closed: true, profile: 'round' });
        bodyPivot.add(markNamedPart(makeMesh('panda_scarf_wrap', scarfGeo, matCollar)));
        scarfGeo.dispose();

        const knotGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.85 });
        const knotM = makeMesh('panda_scarf_knot', knotGeo, matCollar);
        knotM.position.set(0.046 * S, 0.016 * S, L.halfL * 0.66 + 0.072 * S);
        bodyPivot.add(knotM);
        knotGeo.dispose();

        const tailAGeo = makeTaperedTube([
            [0.046 * S, 0.014 * S, L.halfL * 0.66 + 0.074 * S],
            [0.062 * S, -0.018 * S, L.halfL * 0.66 + 0.088 * S],
            [0.072 * S, -0.046 * S, L.halfL * 0.66 + 0.080 * S]
        ], [0.015 * S, 0.018 * S, 0.014 * S], 10, 8, { profile: 'ribbon', aspect: 0.45 });
        const tailBGeo = makeTaperedTube([
            [0.042 * S, 0.012 * S, L.halfL * 0.66 + 0.070 * S],
            [0.036 * S, -0.024 * S, L.halfL * 0.66 + 0.094 * S],
            [0.032 * S, -0.056 * S, L.halfL * 0.66 + 0.092 * S]
        ], [0.014 * S, 0.016 * S, 0.012 * S], 10, 8, { profile: 'ribbon', aspect: 0.45 });
        bodyPivot.add(makeMesh('panda_scarf_tail_a', tailAGeo, matCollar));
        bodyPivot.add(makeMesh('panda_scarf_tail_b', tailBGeo, matCollar));
        tailAGeo.dispose(); tailBGeo.dispose();

        const claspGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.55 });
        const claspM = makeMesh('panda_scarf_clasp', claspGeo, matCharm, false);
        claspM.position.set(0.048 * S, 0.016 * S, L.halfL * 0.66 + 0.092 * S);
        bodyPivot.add(claspM);
        claspGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.060 * S, 0.034 * S, 0.068 * S, 0.015 * S, 2, 2.3);
    const toePadGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.55, scaleY: 0.62, scaleZ: 0.68 });
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - L.pawDrop);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matDark, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.038 * S, rJoint: 0.032 * S, rEnd: 0.027 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.60), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`panda_paw_${prefix}${side}`, pawGeo, matDark);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            const toePad = makeMesh(`panda_toe_${prefix}${side}`, toePadGeo, matPink, false);
            toePad.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.014 * S, leg.endLocalPos[2] + 0.036 * S);
            leg.lowerBone.add(toePad);
        }
    }
    pawGeo.dispose(); toePadGeo.dispose();

    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.88);
    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.018 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 28], y: [-35, 35] }
    });
    const tailRes = makeSkinnedTube('panda_tail', [
        [0, 0, 0.032 * S],
        [0, 0.008 * S, -0.016 * S],
        [0, 0.016 * S, -0.044 * S]
    ], [0.022 * S, 0.030 * S, 0.024 * S], matWhite, { boneCount: 3, bonePrefix: 'tail', parent: tailPivot });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-35, 35] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.035 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_panda_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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