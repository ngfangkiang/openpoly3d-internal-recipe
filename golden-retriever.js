// Asset: golden_retriever | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02a_pet_companion) | Rig: quadruped_creature | Pivot: bottom-center

export const meta = {
    id: 'golden_retriever',
    name: 'Golden Retriever',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'golden_retriever', 'dog', 'puppy', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'honey_gold', options: ['honey_gold', 'cream_english', 'amber_field'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.23, max: 0.31, step: 0.02 },
        earOrCollarStyle: { type: 'select', group: 'structure', default: 'bandana_tag', options: ['bandana_tag', 'bow_collar', 'bare_collar'] },
        hasAccessory: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunny Golden', values: { colorway: 'honey_gold', accentColor: '', bodyLength: 0.27, earOrCollarStyle: 'bandana_tag', hasAccessory: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cream Puppy', values: { colorway: 'cream_english', accentColor: '', bodyLength: 0.23, earOrCollarStyle: 'bare_collar', hasAccessory: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Fluffy Good Boy', values: { colorway: 'amber_field', accentColor: '', bodyLength: 0.31, earOrCollarStyle: 'bow_collar', hasAccessory: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Firefly Guide', values: { colorway: 'honey_gold', accentColor: '#00E5FF', bodyLength: 0.27, earOrCollarStyle: 'bow_collar', hasAccessory: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Field Retriever', values: { colorway: 'amber_field', accentColor: '#FF9E2C', bodyLength: 0.29, earOrCollarStyle: 'bare_collar', hasAccessory: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_mochi_shiba', 'cozy_pet_bed', 'food_bowl_kibble', 'tennis_ball_toy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeConformedSaddlePad, makeCurvedPatch,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['honey_gold', 'cream_english', 'amber_field'], 'honey_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.31, 0.27);
    const earOrCollarStyle = pick(options.earOrCollarStyle, ['bandana_tag', 'bow_collar', 'bare_collar'], 'bandana_tag');
    const hasAccessory = options.hasAccessory !== undefined ? Boolean(options.hasAccessory) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, earOrCollarStyle, hasAccessory, nightMode, scale: S });

    const PALETTES = {
        honey_gold: { coat: '#E5A855', ear: '#C98338', dorsal: '#F0BC6E', belly: '#FFF6E5', collar: '#C93B4B', pouch: '#6E4726', brass: '#E4B44C', glow: '#FF9E2C' },
        cream_english: { coat: '#F2E3C6', ear: '#D9BE94', dorsal: '#FBF3E2', belly: '#FFFFFF', collar: '#2F6FD6', pouch: '#7B5436', brass: '#D8A84E', glow: '#00E5FF' },
        amber_field: { coat: '#CA7D36', ear: '#A35C22', dorsal: '#D9914A', belly: '#F7E7CF', collar: '#3B8C5A', pouch: '#5A3A22', brass: '#E2B24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.honey_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.205 * S,
        headLen: 0.215 * S,
        craniumW: 0.236 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.098 * S,
        chestRy: 0.094 * S,
        legLen: 0.106 * S,
        hipY: 0.148 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matCoat = makeMat('mat_pet_coat', 'organic_skin', { color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matEar = makeMat('mat_pet_ear_coat', 'organic_skin', { color: pal.ear, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matDorsal = makeMat('mat_pet_dorsal', 'organic_skin', { color: pal.dorsal, roughness: 0.44, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matBelly = makeMat('mat_pet_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matEye = makeMat('mat_pet_eye', 'glass_clear', { color: '#1A1716', roughness: 0.07, metalness: 0.10 });
    const matNose = makeMat('mat_pet_nose', 'organic_skin', { color: '#261C18', roughness: 0.20, metalness: 0.04 });
    const matCatchlight = makeMat('mat_pet_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_pet_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTongue = makeMat('mat_pet_tongue', 'organic_skin', { color: '#FF7A88', roughness: 0.34, metalness: 0.02 });
    const matCollar = makeMat('mat_pet_collar', 'cloth_accent', { color: pal.collar, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold' });
    const matPouch = makeMat('mat_pet_pouch', 'secondary_trim', { color: pal.pouch, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_pet_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86 });
    const matGlowCharm = makeMat('mat_pet_glow_charm', 'emissive_core', {
        color: pal.brass, roughness: 0.22, metalness: 0.52,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.honey_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pet_coat) matByName.mat_pet_coat.color.set(p.coat);
        if (matByName.mat_pet_ear_coat) matByName.mat_pet_ear_coat.color.set(p.ear);
        if (matByName.mat_pet_dorsal) matByName.mat_pet_dorsal.color.set(p.dorsal);
        if (matByName.mat_pet_belly) matByName.mat_pet_belly.color.set(p.belly);
        if (matByName.mat_pet_collar) matByName.mat_pet_collar.color.set(p.collar);
        if (matByName.mat_pet_pouch) matByName.mat_pet_pouch.color.set(p.pouch);
        if (matByName.mat_pet_brass) matByName.mat_pet_brass.color.set(p.brass);
        if (matByName.mat_pet_glow_charm) {
            matByName.mat_pet_glow_charm.color.set(p.brass);
            setDayEmissive(matByName.mat_pet_glow_charm, g, 0.15);
            setNightEmissive(matByName.mat_pet_glow_charm, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 0.99, 0.014 * S, { dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08 });
    bodyPivot.add(markNamedPart(makeMesh('pet_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('pet_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const dorsalGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.62, L.halfL * 0.52, {
        segZ: 8, segA: 10, spanAngleDeg: 78, thickness: 0.0024 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('pet_dorsal_coat', dorsalGeo, matDorsal));
    dorsalGeo.dispose();

    const ruffGeoC = makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.18, scaleY: 1.05, scaleZ: 0.85, seed: 11 });
    const ruffC = makeMesh('pet_chest_ruff_c', ruffGeoC, matBelly);
    ruffC.position.set(0, sFront.cy - 0.016 * S, L.halfL * 0.86);
    bodyPivot.add(ruffC);
    ruffGeoC.dispose();

    const ruffGeoS = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.05, scaleY: 1.12, scaleZ: 0.82, seed: 23 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ruffS = makeMesh(`pet_chest_ruff_${side}`, ruffGeoS, matBelly);
        ruffS.position.set(sgn * 0.034 * S, sFront.cy - 0.008 * S, L.halfL * 0.80);
        ruffS.rotation.set(0.12, sgn * 0.35, -sgn * 0.18);
        bodyPivot.add(ruffS);
    }
    ruffGeoS.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.062 * S, 0.032 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.14, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('pet_head', headGeo, matCoat));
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
        const eyeM = makeMesh(`pet_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`pet_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`pet_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const browGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.55, scaleY: 0.68, scaleZ: 0.52 });
    const browMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const brow = makeMesh(`pet_brow_${side}`, browGeo, matBelly, false);
        brow.userData.aoOccluder = false;
        snapToSurface(brow, headMesh, { parent: headPivot, azimuthDeg: sgn * 24, elevationDeg: 13, normalOffset: -0.0025 * S, rollDeg: -sgn * 12 });
        browMeshes[side] = brow;
    }
    browGeo.dispose();

    const noseGeo = makeSmoothBlob(0.0165 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.28, scaleY: 0.86, scaleZ: 0.82 });
    const noseMesh = makeMesh('pet_nose', noseGeo, matNose, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -12, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.021 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.16, scaleY: 0.88, scaleZ: 0.82 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`pet_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -L.craniumH * 0.25, L.headLen * 0.34], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    });
    const tongueGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.92, scaleY: 0.44, scaleZ: 1.48 });
    const tongueMesh = makeMesh('pet_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, -0.004 * S, 0.018 * S);
    tongueMesh.rotation.x = 0.26;
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`pet_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 40, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: browMeshes.l, partRole: 'brow_l' },
            { mesh: browMeshes.r, partRole: 'brow_r' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' },
            { mesh: tongueMesh, partRole: 'tongue' }
        ]
    });

    const earPts = [
        [-0.032 * S, 0.012 * S],
        [0.032 * S, 0.012 * S],
        [0.042 * S, -0.056 * S],
        [0.016 * S, -0.096 * S],
        [-0.018 * S, -0.096 * S],
        [-0.040 * S, -0.052 * S]
    ];
    const earGeo = makeBeveledExtrude(earPts, 0.022 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.016 * S });
    const earInnerGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.45, scaleY: 1.45, scaleZ: 0.95 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * (L.craniumW * 0.43), L.craniumH * 0.22, -0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 22], z: [-28, 28] }
        });
        const tiltZ = side === 'l' ? 0.30 : -0.14;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.12, sgn * 0.14, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`pet_ear_${side}`, earGeo, matEar);
        earMesh.position.set(sgn * 0.006 * S, 0.008 * S, 0);
        earOff.add(earMesh);
        const earIn = makeMesh(`pet_ear_inner_${side}`, earInnerGeo, matCoat);
        earIn.position.set(-sgn * 0.004 * S, -0.040 * S, 0.004 * S);
        earOff.add(earIn);
    }
    earGeo.dispose(); earInnerGeo.dispose();

    const collarPts = [];
    for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        collarPts.push([Math.sin(a) * 0.086 * S, 0.042 * S - Math.cos(a) * 0.020 * S, L.halfL * 0.64 + Math.cos(a) * 0.076 * S]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 18, 8, { closed: true, profile: 'strap' });
    bodyPivot.add(makeMesh('pet_collar_strap', collarGeo, matCollar));
    collarGeo.dispose();

    const buckleGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.2);
    const buckleMesh = makeMesh('pet_collar_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(-0.078 * S, 0.042 * S, L.halfL * 0.64 + 0.028 * S);
    buckleMesh.rotation.y = -0.78;
    bodyPivot.add(buckleMesh);
    buckleGeo.dispose();

    if (earOrCollarStyle === 'bandana_tag') {
        const bandGeo = makeBeveledExtrude([[-0.056 * S, 0.010 * S], [0.056 * S, 0.010 * S], [0, -0.068 * S]], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S });
        const bandMesh = makeMesh('pet_bandana_front', bandGeo, matCollar);
        bandMesh.position.set(0, 0.012 * S, L.halfL * 0.64 + 0.078 * S);
        bandMesh.rotation.x = 0.24;
        bodyPivot.add(bandMesh);
        bandGeo.dispose();

        const knotGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.78 });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const knot = makeMesh(`pet_bandana_knot_${side}`, knotGeo, matCollar);
            knot.position.set(sgn * 0.020 * S, 0.062 * S, L.halfL * 0.64 - 0.072 * S);
            knot.rotation.z = sgn * 0.35;
            bodyPivot.add(knot);
        }
        knotGeo.dispose();

        const tagBarGeo = makeRoundedBox(0.032 * S, 0.012 * S, 0.008 * S, 0.004 * S, 2, 2.2);
        const tagMesh = makeMesh('pet_id_tag', tagBarGeo, matBrass);
        tagMesh.position.set(0.012 * S, 0.006 * S, L.halfL * 0.64 + 0.090 * S);
        tagMesh.rotation.z = -0.14;
        bodyPivot.add(tagMesh);
        tagBarGeo.dispose();

        const tagGemGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        const tagGem = makeMesh('pet_id_tag_gem', tagGemGeo, matGlowCharm, false);
        tagGem.position.set(0.012 * S, 0.006 * S, L.halfL * 0.64 + 0.094 * S);
        bodyPivot.add(tagGem);
        tagGemGeo.dispose();
    } else if (earOrCollarStyle === 'bow_collar') {
        const bowWingGeo = makeBeveledExtrude([[0, -0.008 * S], [0.036 * S, -0.022 * S], [0.036 * S, 0.022 * S], [0, 0.008 * S]], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wing = makeMesh(`pet_bow_${side}`, bowWingGeo, matCollar);
            wing.position.set(0.018 * S, 0.014 * S, L.halfL * 0.64 + 0.082 * S);
            wing.rotation.set(0.18, sgn < 0 ? Math.PI : 0, -0.12);
            bodyPivot.add(wing);
        }
        bowWingGeo.dispose();

        const bowCenterGeo = makeRoundedBox(0.016 * S, 0.018 * S, 0.015 * S, 0.005 * S, 2, 2.2);
        const bowCenter = makeMesh('pet_bow_center', bowCenterGeo, matCollar);
        bowCenter.position.set(0.018 * S, 0.014 * S, L.halfL * 0.64 + 0.084 * S);
        bowCenter.rotation.z = -0.12;
        bodyPivot.add(bowCenter);
        bowCenterGeo.dispose();

        const bellGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
        const bell = makeMesh('pet_collar_bell', bellGeo, matGlowCharm, false);
        bell.position.set(0.020 * S, -0.006 * S, L.halfL * 0.64 + 0.088 * S);
        bodyPivot.add(bell);
        bellGeo.dispose();
    }

    if (hasAccessory) {
        const strapPts = [];
        const sPouch = torsoSpec.evalAtZ(-0.02 * S);
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            strapPts.push([Math.sin(a) * (sPouch.rx + 0.005 * S), sPouch.cy + Math.cos(a) * (sPouch.ry + 0.005 * S), -0.02 * S]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.009 * S, 18, 6, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('pet_pouch_strap', strapGeo, matPouch));
        strapGeo.dispose();

        const pouchBodyGeo = makeRoundedBox(0.032 * S, 0.046 * S, 0.056 * S, 0.009 * S, 2, 2.25);
        const pouchBody = makeMesh('pet_pouch_body', pouchBodyGeo, matPouch);
        pouchBody.position.set(-(sPouch.rx + 0.006 * S), sPouch.cy + 0.006 * S, -0.02 * S);
        pouchBody.rotation.z = 0.14;
        bodyPivot.add(pouchBody);
        pouchBodyGeo.dispose();

        const flapGeo = makeRoundedBox(0.036 * S, 0.020 * S, 0.058 * S, 0.006 * S, 2, 2.2);
        const flapMesh = makeMesh('pet_pouch_flap', flapGeo, matPouch);
        flapMesh.position.set(-(sPouch.rx + 0.008 * S), sPouch.cy + 0.024 * S, -0.02 * S);
        flapMesh.rotation.z = 0.14;
        bodyPivot.add(flapMesh);
        flapGeo.dispose();

        const claspGeo = makeRoundedBox(0.008 * S, 0.014 * S, 0.014 * S, 0.003 * S, 2, 2.2);
        const claspMesh = makeMesh('pet_pouch_clasp', claspGeo, matBrass);
        claspMesh.position.set(-(sPouch.rx + 0.024 * S), sPouch.cy + 0.013 * S, -0.02 * S);
        bodyPivot.add(claspMesh);
        claspGeo.dispose();

        const charmGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        const charmMesh = makeMesh('pet_pouch_charm', charmGeo, matGlowCharm, false);
        charmMesh.position.set(-(sPouch.rx + 0.020 * S), sPouch.cy - 0.018 * S, 0.006 * S);
        bodyPivot.add(charmMesh);
        charmGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.058 * S, 0.032 * S, 0.066 * S, 0.014 * S, 2, 2.25);
    const featherGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.72, scaleY: 1.35, scaleZ: 0.92, seed: 37 });
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.024 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: 0.035 * S, rJoint: 0.029 * S, rEnd: 0.024 * S, chubbyFlare: 0.20, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`pet_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            const legFeather = makeMesh(`pet_paw_feather_${prefix}${side}`, featherGeo, matBelly);
            legFeather.position.set(leg.endLocalPos[0], leg.endLocalPos[1] + 0.022 * S, leg.endLocalPos[2] - 0.022 * S);
            legFeather.rotation.x = 0.25;
            leg.lowerBone.add(legFeather);
        }
    }
    pawGeo.dispose(); featherGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.028 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRes = makeSkinnedTube(
        'pet_tail',
        [[0, 0, 0.028 * S], [0, 0.020 * S, -0.030 * S], [0, 0.062 * S, -0.090 * S], [0, 0.102 * S, -0.128 * S]],
        [0.024 * S, 0.032 * S, 0.035 * S, 0.018 * S],
        matCoat,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot, aspect: 1.24, normalHint: [0, 1, 0] }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }
    const tailPlumeGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.78, scaleY: 1.25, scaleZ: 1.25, seed: 51 });
    const tailPlume = makeMesh('pet_tail_plume', tailPlumeGeo, matBelly);
    tailPlume.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1] - 0.008 * S, tailRes.tipLocalPos[2] - 0.006 * S);
    tailRes.tipBone.add(tailPlume);
    tailPlumeGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.006 * S, 0.026 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_pet_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legPairLens.f + legPairLens.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legPairLens.f.toFixed(4)),
            rearLegLength: Number(legPairLens.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}