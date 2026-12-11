// Asset: chihuahua_pup | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl chibi apple-head Chihuahua with oversized flared ears, sweater/collar options, synced morphs & unified quadruped rig.

export const meta = {
    id: 'chihuahua_pup',
    name: 'Apple-Head Chihuahua Pup',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'chihuahua', 'dog', 'puppy', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fawn_cream', options: ['fawn_cream', 'chocolate_tan', 'silver_merle'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.21, max: 0.28, step: 0.01 },
        collarStyle: { type: 'select', group: 'structure', default: 'bow_charm', options: ['bow_charm', 'bandana_tag', 'bare'] },
        hasSweater: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cozy Fawn Chi',
            values: { colorway: 'fawn_cream', accentColor: '', bodyLength: 0.24, collarStyle: 'bow_charm', hasSweater: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Teacup Pup',
            values: { colorway: 'fawn_cream', accentColor: '', bodyLength: 0.21, collarStyle: 'bare', hasSweater: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Bandana Chonk',
            values: { colorway: 'chocolate_tan', accentColor: '', bodyLength: 0.28, collarStyle: 'bandana_tag', hasSweater: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Starlight Chi',
            values: { colorway: 'silver_merle', accentColor: '#00E5FF', bodyLength: 0.25, collarStyle: 'bow_charm', hasSweater: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Choco Bandana',
            values: { colorway: 'chocolate_tan', accentColor: '#FF9E2C', bodyLength: 0.26, collarStyle: 'bandana_tag', hasSweater: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['plush_pet_cushion', 'ceramic_kibble_bowl', 'teacup_carrier_tote', 'squeaky_bone_toy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, makeSkinnedLimb, makeSkinnedTube,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fawn_cream', 'chocolate_tan', 'silver_merle'], 'fawn_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.21, 0.28, 0.24);
    const collarStyle = pick(options.collarStyle, ['bow_charm', 'bandana_tag', 'bare'], 'bow_charm');
    const hasSweater = options.hasSweater !== undefined ? Boolean(options.hasSweater) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, collarStyle, hasSweater, nightMode, scale: S });

    const PALETTES = {
        fawn_cream: {
            coat: '#E3B27C', marking: '#C28A54', belly: '#FFF6E5', innerEar: '#F4B6B0',
            sweater: '#C93B4B', collar: '#2F6FD6', charm: '#E6B84C', glow: '#FF9E2C'
        },
        chocolate_tan: {
            coat: '#6B4733', marking: '#4E3122', belly: '#EBC89E', innerEar: '#E8A59E',
            sweater: '#3B8C5A', collar: '#C93B4B', charm: '#D4A24C', glow: '#FF9E2C'
        },
        silver_merle: {
            coat: '#B6C0CC', marking: '#7A8696', belly: '#F4F7FA', innerEar: '#F2B8C0',
            sweater: '#2F6FD6', collar: '#C93B4B', charm: '#E6B84C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fawn_cream;
    const charmGlow = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.205 * S,
        headLen: 0.208 * S,
        craniumW: 0.232 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.088 * S,
        chestRy: 0.086 * S,
        legLen: 0.098 * S,
        hipY: 0.136 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matCoat = makeMat('mat_pet_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.45, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matMarking = makeMat('mat_pet_marking', 'organic_skin', {
        color: pal.marking, roughness: 0.47, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matBelly = makeMat('mat_pet_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matInnerEar = makeMat('mat_pet_inner_ear', 'organic_skin', {
        color: pal.innerEar, roughness: 0.50, metalness: 0.0
    });
    const matBlush = makeMat('mat_pet_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matTongue = makeMat('mat_pet_tongue', 'organic_skin', {
        color: '#F27D8A', roughness: 0.36, metalness: 0.02
    });
    const matEye = makeMat('mat_pet_eye', 'glass_clear', {
        color: '#181B22', roughness: 0.07, metalness: 0.10
    });
    const matCatchlight = makeMat('mat_pet_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matSweater = makeMat('mat_pet_sweater', 'cloth_accent', {
        color: pal.sweater, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCollar = makeMat('mat_pet_collar', 'secondary_trim', {
        color: pal.collar, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matHardware = makeMat('mat_pet_hardware', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.54
    });
    const matCharm = makeMat('mat_pet_charm', 'emissive_core', {
        color: pal.charm, roughness: 0.22, metalness: 0.52,
        emissive: charmGlow, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: charmGlow, dayEmissiveIntensity: 0.15,
        nightEmissive: charmGlow, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fawn_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pet_coat) matByName.mat_pet_coat.color.set(p.coat);
        if (matByName.mat_pet_marking) matByName.mat_pet_marking.color.set(p.marking);
        if (matByName.mat_pet_belly) matByName.mat_pet_belly.color.set(p.belly);
        if (matByName.mat_pet_inner_ear) matByName.mat_pet_inner_ear.color.set(p.innerEar);
        if (matByName.mat_pet_sweater) matByName.mat_pet_sweater.color.set(p.sweater);
        if (matByName.mat_pet_collar) matByName.mat_pet_collar.color.set(p.collar);
        if (matByName.mat_pet_charm) {
            matByName.mat_pet_charm.color.set(p.charm);
            setDayEmissive(matByName.mat_pet_charm, g, 0.15);
            setNightEmissive(matByName.mat_pet_charm, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.95, 0.97, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    bodyPivot.add(markNamedPart(makeMesh('pet_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.82);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('pet_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const chestRuffGeo = makeSmoothBlob(0.038 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.18, scaleY: 0.92, scaleZ: 0.72 });
    const chestRuff = makeMesh('pet_chest_ruff', chestRuffGeo, matBelly);
    chestRuff.position.set(0, sFront.cy - sFront.ry * 0.18, L.halfL * 0.78);
    bodyPivot.add(chestRuff);
    chestRuffGeo.dispose();

    if (hasSweater) {
        const sweaterGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.50, L.halfL * 0.58, {
            segZ: 12, segA: 18, spanAngleDeg: 245, thickness: 0.0075 * S, clearance: 0.0025 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('pet_sweater_body', sweaterGeo, matSweater)));
        sweaterGeo.dispose();

        for (const [tag, zRing, rTube] of [['front', L.halfL * 0.58, 0.009 * S], ['rear', -L.halfL * 0.50, 0.0075 * S]]) {
            const sRing = torsoSpec.evalAtZ(zRing);
            const ringPts = [];
            for (let i = 0; i < 14; i++) {
                const a = (i / 14) * Math.PI * 2;
                ringPts.push([
                    Math.sin(a) * (sRing.rx + 0.006 * S),
                    sRing.cy + Math.cos(a) * (sRing.ry + 0.006 * S),
                    zRing
                ]);
            }
            const cuffGeo = makeTaperedTube(ringPts, rTube, 18, 8, { closed: true, profile: 'round' });
            bodyPivot.add(makeMesh(`pet_sweater_cuff_${tag}`, cuffGeo, matBelly));
            cuffGeo.dispose();
        }

        const badgeFrame = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.06, 0, 0.011 * S);
        const badgeGeo = makeBeveledExtrude(
            [[0, -0.014 * S], [0.016 * S, 0.004 * S], [0.009 * S, 0.015 * S], [0, 0.007 * S], [-0.009 * S, 0.015 * S], [-0.016 * S, 0.004 * S]],
            0.005 * S, 0.0018 * S, { axis: 'y', cornerRadius: 0.003 * S }
        );
        const badgeMesh = makeMesh('pet_sweater_emblem', badgeGeo, matBelly, false);
        badgeMesh.position.set(badgeFrame.pos[0], badgeFrame.pos[1], badgeFrame.pos[2]);
        bodyPivot.add(badgeMesh);
        badgeGeo.dispose();
    } else {
        const dorsalGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.55, L.halfL * 0.42, {
            segZ: 10, segA: 12, spanAngleDeg: 86, thickness: 0.0026 * S, clearance: -0.0004 * S
        });
        bodyPivot.add(makeMesh('pet_dorsal_marking', dorsalGeo, matMarking));
        dorsalGeo.dispose();
    }

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.058 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true,
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        cheekFullness: 0.11,
        snoutProtrude: 0.11,
        faceFlatten: 0.09
    });
    const headMesh = markNamedPart(makeMesh('pet_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.148 * L.craniumH;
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
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 29, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const browGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.45 });
    const browMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const brow = makeMesh(`pet_brow_${side}`, browGeo, matBelly, false);
        brow.userData.aoOccluder = false;
        snapToSurface(brow, headMesh, { parent: headPivot, azimuthDeg: sgn * 23, elevationDeg: 14, normalOffset: -0.001 * S });
        browMeshes[side] = brow;
    }
    browGeo.dispose();

    const noseGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.76 });
    const noseMesh = makeMesh('pet_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.0015 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.86, scaleZ: 0.78 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`pet_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.0055 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.70, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`pet_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, L.headLen * 0.34], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    });
    const tongueGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.05, scaleY: 0.55, scaleZ: 1.25 });
    const tongueMesh = makeMesh('pet_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, -0.004 * S, 0.022 * S);
    tongueMesh.rotation.x = 0.25;
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH,
        isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: browMeshes.l, partRole: 'brow_l' },
            { mesh: browMeshes.r, partRole: 'brow_r' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const earOuterGeo = makeBeveledExtrude(
        [[-0.040 * S, 0], [0.040 * S, 0], [0.048 * S, 0.046 * S], [0.022 * S, 0.114 * S], [-0.022 * S, 0.114 * S], [-0.048 * S, 0.046 * S]],
        0.022 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.016 * S }
    );
    const earInnerGeo = makeBeveledExtrude(
        [[-0.025 * S, 0.008 * S], [0.025 * S, 0.008 * S], [0.030 * S, 0.046 * S], [0.011 * S, 0.092 * S], [-0.011 * S, 0.092 * S], [-0.030 * S, 0.046 * S]],
        0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.072 * S, 0.064 * S, 0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 22], z: [-28, 28] }
        }));
        const tiltZ = side === 'l' ? 0.46 : -0.28;
        const pitchX = side === 'l' ? 0.06 : 0.16;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [pitchX, sgn * 0.18, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`pet_ear_${side}`, earOuterGeo, matCoat);
        earOuter.position.set(0, -0.016 * S, 0);
        const earInner = makeMesh(`pet_ear_inner_${side}`, earInnerGeo, matInnerEar, false);
        earInner.position.set(0, -0.014 * S, 0.009 * S);
        earOff.add(earOuter, earInner);
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    if (collarStyle !== 'bare') {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.080 * S,
                0.038 * S - Math.cos(a) * 0.018 * S,
                L.halfL * 0.66 + Math.cos(a) * 0.068 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('pet_collar', collarGeo, matCollar)));
        collarGeo.dispose();

        const claspGeo = makeRoundedBox(0.016 * S, 0.018 * S, 0.010 * S, 0.003 * S, 2, 2.2);
        const claspMesh = makeMesh('pet_collar_clasp', claspGeo, matHardware, false);
        claspMesh.position.set(0, 0.056 * S, L.halfL * 0.66 - 0.068 * S);
        bodyPivot.add(claspMesh);
        claspGeo.dispose();

        if (collarStyle === 'bow_charm') {
            const bowWingGeo = makeBeveledExtrude(
                [[0, -0.010 * S], [0.026 * S, -0.018 * S], [0.028 * S, 0.018 * S], [0, 0.010 * S]],
                0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S }
            );
            const bowX = 0.024 * S;
            const bowY = 0.020 * S;
            const bowZ = L.halfL * 0.66 + 0.073 * S;
            const bowL = makeMesh('pet_collar_bow_l', bowWingGeo, matCollar);
            bowL.position.set(bowX, bowY, bowZ);
            bowL.rotation.set(0, -0.22, 0.12);
            const bowR = makeMesh('pet_collar_bow_r', bowWingGeo, matCollar);
            bowR.position.set(bowX, bowY, bowZ);
            bowR.rotation.set(0, Math.PI - 0.22, -0.12);
            const bowKnotGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.0, scaleY: 1.1, scaleZ: 0.9 });
            const bowKnot = makeMesh('pet_collar_bow_knot', bowKnotGeo, matHardware, false);
            bowKnot.position.set(bowX, bowY, bowZ + 0.006 * S);
            bodyPivot.add(bowL, bowR, bowKnot);
            bowWingGeo.dispose();
            bowKnotGeo.dispose();

            const rCharm = 0.019 * S;
            const charmBell = makeMesh('pet_collar_charm', new THREE.SphereGeometry(rCharm, 10, 8), matCharm, false);
            charmBell.position.set(0.004 * S, 0.002 * S, L.halfL * 0.66 + 0.079 * S);
            bodyPivot.add(charmBell);
        } else {
            const bandanaGeo = makeBeveledExtrude(
                [[-0.048 * S, 0], [0.048 * S, 0], [0, -0.068 * S]],
                0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S }
            );
            const bandana = makeMesh('pet_bandana', bandanaGeo, matCollar);
            bandana.position.set(0, 0.020 * S, L.halfL * 0.66 + 0.069 * S);
            bandana.rotation.x = -0.24;
            bodyPivot.add(bandana);
            bandanaGeo.dispose();

            const tagGeo = makeRoundedBox(0.028 * S, 0.014 * S, 0.006 * S, 0.004 * S, 2, 2.2);
            const tagMesh = makeMesh('pet_bandana_tag', tagGeo, matCharm, false);
            tagMesh.position.set(0.018 * S, 0.002 * S, L.halfL * 0.66 + 0.080 * S);
            tagMesh.rotation.set(-0.20, 0.16, -0.12);
            bodyPivot.add(tagMesh);
            tagGeo.dispose();
        }
    }

    const pawGeo = makeRoundedBox(0.050 * S, 0.030 * S, 0.058 * S, 0.013 * S, 2, 2.25);
    const toeGeo = makeSmoothBlob(0.009 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 0.92, scaleY: 0.78, scaleZ: 1.05 });
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.023 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.55,
                lowerLen: pairLegLen * 0.45,
                rTop: 0.030 * S,
                rJoint: 0.025 * S,
                rEnd: 0.021 * S,
                chubbyFlare: 0.20,
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`pet_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            for (const [ti, tx] of [-0.012 * S, 0.012 * S].entries()) {
                const toe = makeMesh(`pet_toe_${prefix}${side}_${ti}`, toeGeo, matBelly, false);
                toe.position.set(tx, -0.005 * S, 0.026 * S);
                paw.add(toe);
            }
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();
    toeGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.028 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    }));
    const tailRes = makeSkinnedTube(
        'pet_tail',
        [[0, 0, 0], [0, 0.048 * S, -0.056 * S], [0, 0.105 * S, -0.038 * S], [0, 0.128 * S, 0.006 * S]],
        [0.022 * S, 0.026 * S, 0.022 * S, 0.014 * S],
        matCoat,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }
    const tailTipGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.9, scaleY: 1.0, scaleZ: 1.1 });
    const tailTip = makeMesh('pet_tail_tip', tailTipGeo, matBelly);
    tailTip.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1], tailRes.tipLocalPos[2]);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.002 * S, 0.036 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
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