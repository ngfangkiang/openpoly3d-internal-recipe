// Asset: mochi_tanuki | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Kawaii vinyl-chibi Japanese Tanuki companion with bandit mask, plush striped tail,
// synchronized facial morphs, and modular folklore leaf / kasa hat + sake gourd.

export const meta = {
    id: 'mochi_tanuki',
    name: 'Mochi Tanuki',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'tanuki', 'raccoon_dog', 'folklore', 'kawaii', 'vinyl_chibi'],
    region: ['japan'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'autumn_tanuki', options: ['autumn_tanuki', 'moss_spirit', 'snow_tanuki'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.02 },
        headgearStyle: { type: 'select', group: 'structure', default: 'leaf', options: ['leaf', 'straw_hat', 'none'] },
        hasCollarAndGourd: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Folklore Tanuki',
            values: { colorway: 'autumn_tanuki', accentColor: '', bodyLength: 0.26, headgearStyle: 'leaf', hasCollarAndGourd: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Cub',
            values: { colorway: 'autumn_tanuki', accentColor: '', bodyLength: 0.23, headgearStyle: 'none', hasCollarAndGourd: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Master Kasa Tanuki',
            values: { colorway: 'moss_spirit', accentColor: '', bodyLength: 0.30, headgearStyle: 'straw_hat', hasCollarAndGourd: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Moonlit Bake-Danuki',
            values: { colorway: 'moss_spirit', accentColor: '#00E5FF', bodyLength: 0.25, headgearStyle: 'leaf', hasCollarAndGourd: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Winter Traveler',
            values: { colorway: 'snow_tanuki', accentColor: '#FF9E2C', bodyLength: 0.28, headgearStyle: 'straw_hat', hasCollarAndGourd: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['shrine_torii_mini', 'mossy_stone_lantern', 'ceramic_sake_jar', 'bamboo_garden_bench'],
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

    const colorway = pick(options.colorway, ['autumn_tanuki', 'moss_spirit', 'snow_tanuki'], 'autumn_tanuki');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const headgearStyle = pick(options.headgearStyle, ['leaf', 'straw_hat', 'none'], 'leaf');
    const hasCollarAndGourd = options.hasCollarAndGourd !== undefined ? Boolean(options.hasCollarAndGourd) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, headgearStyle, hasCollarAndGourd, nightMode, scale: S });

    const PALETTES = {
        autumn_tanuki: {
            coat: '#B9804D', darkFur: '#463327', belly: '#F7EBD7', collar: '#C93B4B',
            leaf: '#56A846', straw: '#DFBE7E', gourd: '#C68642', bell: '#D4A24C', glow: '#FF9E2C'
        },
        moss_spirit: {
            coat: '#8F7A5B', darkFur: '#342C26', belly: '#EFE9D8', collar: '#2F6FD6',
            leaf: '#3B8C5A', straw: '#C8B078', gourd: '#9C6B3F', bell: '#E6B84C', glow: '#00E5FF'
        },
        snow_tanuki: {
            coat: '#D9CFC3', darkFur: '#4E4B52', belly: '#FAF7F2', collar: '#C93B4B',
            leaf: '#4E9A6E', straw: '#E2C285', gourd: '#B87A45', bell: '#E6B84C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.autumn_tanuki;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.206 * S,
        craniumW: 0.232 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.098 * S,
        chestRy: 0.095 * S,
        legLen: 0.104 * S,
        hipY: 0.144 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matCoat = makeMat('mat_tanuki_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matDarkFur = makeMat('mat_tanuki_dark', 'organic_skin', {
        color: pal.darkFur, roughness: 0.48, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06
    });
    const matBelly = makeMat('mat_tanuki_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matEye = makeMat('mat_tanuki_eye', 'glass_clear', { color: '#181A20', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_tanuki_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_tanuki_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTongue = makeMat('mat_tanuki_tongue', 'organic_skin', { color: '#F07585', roughness: 0.38, metalness: 0.02 });
    const matCollar = makeMat('mat_tanuki_collar', 'cloth_accent', {
        color: pal.collar, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matLeaf = makeMat('mat_tanuki_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStraw = makeMat('mat_tanuki_straw', 'wood_natural', {
        color: pal.straw, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGourd = makeMat('mat_tanuki_gourd', 'wood_natural', {
        color: pal.gourd, roughness: 0.42, metalness: 0.04, microKind: 'cork'
    });
    const matCork = makeMat('mat_tanuki_cork', 'wood_natural', {
        color: '#8C6239', roughness: 0.86, metalness: 0.02, microKind: 'cork'
    });
    const matBell = makeMat('mat_tanuki_bell', 'emissive_core', {
        color: pal.bell, roughness: 0.24, metalness: 0.54,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.autumn_tanuki;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tanuki_coat) matByName.mat_tanuki_coat.color.set(p.coat);
        if (matByName.mat_tanuki_dark) matByName.mat_tanuki_dark.color.set(p.darkFur);
        if (matByName.mat_tanuki_belly) matByName.mat_tanuki_belly.color.set(p.belly);
        if (matByName.mat_tanuki_collar) matByName.mat_tanuki_collar.color.set(p.collar);
        if (matByName.mat_tanuki_leaf) matByName.mat_tanuki_leaf.color.set(p.leaf);
        if (matByName.mat_tanuki_straw) matByName.mat_tanuki_straw.color.set(p.straw);
        if (matByName.mat_tanuki_gourd) matByName.mat_tanuki_gourd.color.set(p.gourd);
        if (matByName.mat_tanuki_bell) {
            matByName.mat_tanuki_bell.color.set(p.bell);
            setDayEmissive(matByName.mat_tanuki_bell, g, 0.12);
            setNightEmissive(matByName.mat_tanuki_bell, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.00, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('tanuki_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.42, L.torsoLen * 0.64, 0.007 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.88 });
    const bellyPatch = makeMesh('tanuki_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const backMarkGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.36, L.halfL * 0.44, {
        segZ: 10, segA: 14, spanAngleDeg: 138, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    const backMark = makeMesh('tanuki_back_marking', backMarkGeo, matDarkFur);
    bodyPivot.add(backMark);
    backMarkGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.058 * S, 0.030 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.10, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('tanuki_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.135 * L.craniumH;
    const maskGeo = makeSmoothBlob(rEye * 1.52, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.32, scaleY: 1.06, scaleZ: 0.28 });
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const browGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.42 });

    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const maskM = makeMesh(`tanuki_mask_${side}`, maskGeo, matDarkFur, false);
        maskM.userData.aoOccluder = false;
        maskM.userData.aoReceiver = false;
        snapToSurface(maskM, headMesh, {
            parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.26, rollDeg: sgn * -10
        });

        const eyeM = makeMesh(`tanuki_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`tanuki_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`tanuki_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, {
            parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.16
        });
        eyeMeshes[side] = eyeM;

        const browM = makeMesh(`tanuki_brow_${side}`, browGeo, matBelly, false);
        browM.userData.aoOccluder = false;
        snapToSurface(browM, headMesh, {
            parent: headPivot, azimuthDeg: sgn * 20, elevationDeg: 18, normalOffset: -0.0015 * S
        });
    }
    maskGeo.dispose(); eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose(); browGeo.dispose();

    const noseGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.22, scaleY: 0.84, scaleZ: 0.78 });
    const noseMesh = makeMesh('tanuki_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.88, scaleZ: 0.78 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`tanuki_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.036 * S, L.headLen * 0.36], {
        role: 'jaw_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 30] }
    }));
    const tongueGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.1 });
    const tongueMesh = makeMesh('tanuki_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, -0.006 * S, 0.016 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`tanuki_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const earPts = [
        [-0.032 * S, 0], [0.032 * S, 0], [0.034 * S, 0.045 * S],
        [0.020 * S, 0.072 * S], [0, 0.078 * S], [-0.020 * S, 0.072 * S], [-0.034 * S, 0.045 * S]
    ];
    const earGeo = makeBeveledExtrude(earPts, 0.022 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.014 * S });
    const earInPts = [
        [-0.018 * S, 0.010 * S], [0.018 * S, 0.010 * S], [0.016 * S, 0.046 * S],
        [0, 0.056 * S], [-0.016 * S, 0.046 * S]
    ];
    const earInGeo = makeBeveledExtrude(earInPts, 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.072 * S, 0.064 * S, 0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? 0.42 : -0.22;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.08, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`tanuki_ear_${side}`, earGeo, matDarkFur);
        earMesh.position.set(0, -0.014 * S, 0);
        const earIn = makeMesh(`tanuki_ear_in_${side}`, earInGeo, matBelly, false);
        earIn.position.set(0, -0.012 * S, 0.010 * S);
        earOff.add(earMesh, earIn);
    }
    earGeo.dispose(); earInGeo.dispose();

    if (headgearStyle === 'leaf') {
        const leafPts = [
            [0, 0], [0.028 * S, 0.022 * S], [0.032 * S, 0.058 * S],
            [0.016 * S, 0.088 * S], [0, 0.104 * S], [-0.016 * S, 0.088 * S],
            [-0.032 * S, 0.058 * S], [-0.028 * S, 0.022 * S]
        ];
        const leafGeo = makeBeveledExtrude(leafPts, 0.007 * S, 0.0025 * S, { axis: 'y', cornerRadius: 0.008 * S });
        const leafGroup = makeBoneOffset(headPivot, 'tanuki_leaf_off', [0.16, -0.28, -0.18], [-0.014 * S, L.craniumH * 0.46, 0.020 * S], { isPreview: false });
        const leafMesh = makeMesh('tanuki_magic_leaf', leafGeo, matLeaf);
        leafMesh.position.set(0, -0.006 * S, -0.042 * S);
        leafGroup.add(leafMesh);
        leafGeo.dispose();

        const stemGeo = makeTaperedTube(
            [[0, -0.004 * S, -0.042 * S], [0, 0.008 * S, -0.062 * S], [0.005 * S, 0.024 * S, -0.072 * S]],
            [0.0045 * S, 0.0038 * S, 0.0028 * S], 10, 6
        );
        leafGroup.add(makeMesh('tanuki_leaf_stem', stemGeo, matLeaf));
        stemGeo.dispose();

        const rDew = 0.0085 * S;
        const dewGeo = new THREE.SphereGeometry(rDew, 8, 6);
        const dewMesh = makeMesh('tanuki_leaf_dew', dewGeo, matBell, false);
        dewMesh.position.set(0.008 * S, 0.006 * S, 0.012 * S);
        leafGroup.add(dewMesh);
        dewGeo.dispose();
    } else if (headgearStyle === 'straw_hat') {
        const kasaOff = makeBoneOffset(headPivot, 'tanuki_kasa_off', [-0.14, 0.08, -0.10], [0, L.craniumH * 0.41, -0.012 * S], { isPreview: false });
        const kasaGeo = makeLatheProfile([
            [0, 0.056 * S], [0.028 * S, 0.050 * S], [0.072 * S, 0.032 * S],
            [0.128 * S, 0.008 * S], [0.136 * S, 0.0], [0.126 * S, -0.006 * S],
            [0.070 * S, 0.018 * S], [0.024 * S, 0.036 * S], [0, 0.040 * S]
        ], 20);
        kasaOff.add(makeMesh('tanuki_kasa_hat', kasaGeo, matStraw));
        kasaGeo.dispose();

        const rimPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            rimPts.push([Math.cos(a) * 0.134 * S, 0.0, Math.sin(a) * 0.134 * S]);
        }
        const rimGeo = makeTaperedTube(rimPts, 0.006 * S, 20, 6, { closed: true });
        kasaOff.add(makeMesh('tanuki_kasa_rim', rimGeo, matCollar));
        rimGeo.dispose();

        const capKnotGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.2, scaleY: 0.65, scaleZ: 1.2 });
        const capKnot = makeMesh('tanuki_kasa_knot', capKnotGeo, matCollar);
        capKnot.position.set(0, 0.056 * S, 0);
        kasaOff.add(capKnot);
        capKnotGeo.dispose();
    }

    if (hasCollarAndGourd) {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.086 * S, 0.038 * S - Math.cos(a) * 0.020 * S, L.halfL * 0.64 + Math.cos(a) * 0.074 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('tanuki_collar', collarGeo, matCollar));
        collarGeo.dispose();

        const rBell = 0.021 * S;
        const bellGeo = new THREE.SphereGeometry(rBell, 10, 8);
        const bellMesh = makeMesh('tanuki_collar_bell', bellGeo, matBell, false);
        bellMesh.position.set(0.016 * S, 0.004 * S, L.halfL * 0.64 + 0.084 * S);
        bodyPivot.add(bellMesh);
        bellGeo.dispose();

        const bellBandGeo = new THREE.TorusGeometry(rBell * 0.96, 0.003 * S, 6, 12);
        const bellBand = makeMesh('tanuki_bell_band', bellBandGeo, matDarkFur, false);
        bellBand.rotation.x = Math.PI * 0.5;
        bellBand.position.copy(bellMesh.position);
        bodyPivot.add(bellBand);
        bellBandGeo.dispose();

        const sFlank = torsoSpec.evalAtZ(-L.halfL * 0.14);
        const strapPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            strapPts.push([Math.sin(a) * (sFlank.rx + 0.005 * S), sFlank.cy + Math.cos(a) * (sFlank.ry + 0.005 * S), -L.halfL * 0.14]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.0075 * S, 18, 6, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('tanuki_gourd_strap', strapGeo, matCollar));
        strapGeo.dispose();

        const gourdOff = makeBoneOffset(bodyPivot, 'tanuki_gourd_off', [0.18, 0.12, -0.34], [-(sFlank.rx + 0.026 * S), sFlank.cy - 0.012 * S, -L.halfL * 0.16], { isPreview: false });
        const gourdGeo = makeLatheProfile([
            [0, -0.044 * S], [0.022 * S, -0.042 * S], [0.032 * S, -0.022 * S],
            [0.028 * S, -0.004 * S], [0.014 * S, 0.008 * S], [0.022 * S, 0.024 * S],
            [0.018 * S, 0.038 * S], [0.010 * S, 0.046 * S], [0, 0.046 * S]
        ], 14);
        gourdOff.add(makeMesh('tanuki_sake_gourd', gourdGeo, matGourd));
        gourdGeo.dispose();

        const corkGeo = makeLatheProfile([
            [0, 0.042 * S], [0.0085 * S, 0.042 * S], [0.010 * S, 0.056 * S], [0, 0.056 * S]
        ], 10);
        gourdOff.add(makeMesh('tanuki_gourd_cork', corkGeo, matCork));
        corkGeo.dispose();

        const cordGeo = new THREE.TorusGeometry(0.0155 * S, 0.0038 * S, 6, 12);
        const cordMesh = makeMesh('tanuki_gourd_cord', cordGeo, matCollar);
        cordMesh.rotation.x = Math.PI * 0.5;
        cordMesh.position.set(0, 0.008 * S, 0);
        gourdOff.add(cordMesh);
        cordGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.064 * S, 0.014 * S, 2, 2.25);
    const padGeo = makeSmoothBlob(0.011 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 1.25, scaleY: 0.55, scaleZ: 0.72 });
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.024 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matDarkFur, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: 0.035 * S, rJoint: 0.029 * S, rEnd: 0.024 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`tanuki_paw_${prefix}${side}`, pawGeo, matDarkFur);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            const toePad = makeMesh(`tanuki_paw_pad_${prefix}${side}`, padGeo, matBelly, false);
            toePad.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.010 * S, leg.endLocalPos[2] + 0.038 * S);
            leg.lowerBone.add(toePad);
        }
    }
    pawGeo.dispose(); padGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.022 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRes = makeSkinnedTube(
        'tanuki_tail',
        [[0, 0, 0.024 * S], [0, 0.028 * S, -0.056 * S], [0, 0.072 * S, -0.118 * S], [0, 0.112 * S, -0.132 * S]],
        [0.030 * S, 0.052 * S, 0.048 * S, 0.026 * S],
        matCoat,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 18, radialSeg: 12 }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 30], y: [-40, 40] }
        });
    }

    const tailRing1Geo = new THREE.TorusGeometry(0.048 * S, 0.006 * S, 8, 16);
    const tailRing1 = makeMesh('tanuki_tail_ring_1', tailRing1Geo, matDarkFur);
    tailRing1.rotation.x = 0.55;
    tailRing1.position.set(0, 0.008 * S, -0.012 * S);
    if (tailRes.bones[1]) tailRes.bones[1].add(tailRing1);
    tailRing1Geo.dispose();

    const tailRing2Geo = new THREE.TorusGeometry(0.041 * S, 0.0055 * S, 8, 16);
    const tailRing2 = makeMesh('tanuki_tail_ring_2', tailRing2Geo, matDarkFur);
    tailRing2.rotation.x = 0.85;
    tailRing2.position.set(0, 0.012 * S, -0.010 * S);
    if (tailRes.bones[2]) tailRes.bones[2].add(tailRing2);
    tailRing2Geo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.032 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_tanuki_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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