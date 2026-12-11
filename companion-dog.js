// Asset: companion_dog | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Quadruped Puppy Companion · Unified Skinned Rig + Synced Facial Morphs

export const meta = {
    id: 'companion_dog',
    name: 'Companion Dog',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'dog', 'puppy', 'companion', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'corgi_caramel', options: ['corgi_caramel', 'husky_frost', 'beagle_tricolor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.23, max: 0.31, step: 0.02 },
        earOrCollarStyle: { type: 'select', group: 'structure', default: 'floppy_bandana', options: ['floppy_bandana', 'perky_bell'] },
        hasAccessory: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Caramel Pup',
            values: { colorway: 'corgi_caramel', accentColor: '', bodyLength: 0.27, earOrCollarStyle: 'floppy_bandana', hasAccessory: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Teacup Pup',
            values: { colorway: 'corgi_caramel', accentColor: '', bodyLength: 0.23, earOrCollarStyle: 'perky_bell', hasAccessory: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Chonky Beagle',
            values: { colorway: 'beagle_tricolor', accentColor: '', bodyLength: 0.31, earOrCollarStyle: 'floppy_bandana', hasAccessory: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Starlight Husky',
            values: { colorway: 'husky_frost', accentColor: '#00E5FF', bodyLength: 0.27, earOrCollarStyle: 'perky_bell', hasAccessory: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Beagle',
            values: { colorway: 'beagle_tricolor', accentColor: '#FF9E2C', bodyLength: 0.29, earOrCollarStyle: 'floppy_bandana', hasAccessory: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cozy_pet_bed', 'dog_food_bowl', 'pet_bone_toy', 'wooden_doghouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['corgi_caramel', 'husky_frost', 'beagle_tricolor'], 'corgi_caramel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.31, 0.27);
    const earOrCollarStyle = pick(options.earOrCollarStyle, ['floppy_bandana', 'perky_bell'], 'floppy_bandana');
    const hasAccessory = options.hasAccessory !== undefined ? Boolean(options.hasAccessory) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, earOrCollarStyle, hasAccessory, nightMode, scale: S });

    const PALETTES = {
        corgi_caramel: { coat: '#DF9550', belly: '#FFF6E5', marking: '#B86A2E', collar: '#C93B4B', charm: '#E6B84C', glow: '#FF9E2C' },
        husky_frost: { coat: '#6B7A8C', belly: '#F4F8FC', marking: '#3E4856', collar: '#2F6FD6', charm: '#D4E4F4', glow: '#00E5FF' },
        beagle_tricolor: { coat: '#C67B3E', belly: '#FFF7EC', marking: '#3A322D', collar: '#3B8C5A', charm: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.corgi_caramel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.208 * S,
        craniumW: 0.232 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.096 * S,
        chestRy: 0.093 * S,
        legLen: 0.104 * S,
        hipY: 0.144 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        pawDrop: 0.024 * S
    });

    const matCoat = makeMat('mat_dog_coat', 'organic_skin', { color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_dog_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matMarking = makeMat('mat_dog_marking', 'organic_skin', { color: pal.marking, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matEarInner = makeMat('mat_dog_ear_inner', 'organic_skin', { color: '#F7B7A8', roughness: 0.50, metalness: 0.0 });
    const matEye = makeMat('mat_dog_eye', 'glass_clear', { color: '#181B22', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_dog_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_dog_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTongue = makeMat('mat_dog_tongue', 'organic_skin', { color: '#FF7B89', roughness: 0.36, metalness: 0.02 });
    const matCollar = makeMat('mat_dog_collar', 'cloth_accent', { color: pal.collar, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_dog_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.54 });
    const matCharm = makeMat('mat_dog_charm', 'emissive_core', {
        color: pal.charm, roughness: 0.22, metalness: 0.52,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.corgi_caramel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dog_coat) matByName.mat_dog_coat.color.set(p.coat);
        if (matByName.mat_dog_belly) matByName.mat_dog_belly.color.set(p.belly);
        if (matByName.mat_dog_marking) matByName.mat_dog_marking.color.set(p.marking);
        if (matByName.mat_dog_collar) matByName.mat_dog_collar.color.set(p.collar);
        if (matByName.mat_dog_charm) {
            matByName.mat_dog_charm.color.set(p.charm);
            setDayEmissive(matByName.mat_dog_charm, g, 0.15);
            setNightEmissive(matByName.mat_dog_charm, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 0.99, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('dog_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.36, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('dog_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const saddleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.56, L.halfL * 0.28, {
        segZ: 10, segA: 12, spanAngleDeg: 118, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('dog_saddle_marking', saddleGeo, matMarking));
    saddleGeo.dispose();

    const chestFluffGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.08, scaleY: 0.92, scaleZ: 0.72 });
    const chestFluff = makeMesh('dog_chest_fluff', chestFluffGeo, matBelly);
    chestFluff.position.set(0, sFront.cy - 0.012 * S, L.halfL * 0.82);
    bodyPivot.add(chestFluff);
    chestFluffGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.058 * S, 0.032 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.12, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('dog_head', headGeo, matCoat));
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
        const eyeM = makeMesh(`dog_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`dog_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`dog_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const browGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.75, scaleZ: 0.42 });
    const browMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const brow = makeMesh(`dog_eyebrow_${side}`, browGeo, matBelly, false);
        brow.userData.aoOccluder = false;
        snapToSurface(brow, headMesh, { parent: headPivot, azimuthDeg: sgn * 22, elevationDeg: 18, normalOffset: -0.002 * S });
        browMeshes[side] = brow;
    }
    browGeo.dispose();

    const noseGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.28, scaleY: 0.86, scaleZ: 0.78 });
    const noseMesh = makeMesh('dog_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.88, scaleZ: 0.80 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`dog_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`dog_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 40, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, 0.056 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    }));
    const tongueGeo = makeRoundedBox(0.024 * S, 0.010 * S, 0.028 * S, 0.0045 * S, 2, 2.3);
    const tongueMesh = makeMesh('dog_jaw_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, -0.006 * S, 0.036 * S);
    tongueMesh.rotation.x = 0.24;
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH,
        isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' },
            { mesh: browMeshes.l, partRole: 'brow_l' },
            { mesh: browMeshes.r, partRole: 'brow_r' }
        ]
    });

    if (earOrCollarStyle === 'floppy_bandana') {
        const floppyGeo = makeBeveledExtrude(
            [[-0.032 * S, 0.012 * S], [0.032 * S, 0.012 * S], [0.040 * S, -0.088 * S], [-0.038 * S, -0.092 * S]],
            0.022 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.018 * S }
        );
        const innerGeo = makeBeveledExtrude(
            [[-0.018 * S, 0.002 * S], [0.018 * S, 0.002 * S], [0.022 * S, -0.064 * S], [-0.020 * S, -0.066 * S]],
            0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.010 * S }
        );
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.094 * S, 0.048 * S, 0.008 * S], {
                role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 22], z: [-28, 28] }
            });
            const tiltZ = side === 'l' ? 0.34 : -0.16;
            const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.08, sgn * 0.16, tiltZ], [0, 0, 0], { isPreview: false });
            const earMesh = makeMesh(`dog_ear_${side}`, floppyGeo, matMarking);
            earMesh.position.set(sgn * 0.006 * S, 0.004 * S, 0);
            const earIn = makeMesh(`dog_ear_inner_${side}`, innerGeo, matEarInner, false);
            earIn.position.set(sgn * 0.002 * S, -0.002 * S, 0.008 * S);
            earOff.add(earMesh, earIn);
        }
        floppyGeo.dispose();
        innerGeo.dispose();
    } else {
        const perkyGeo = makeBeveledExtrude(
            [[-0.038 * S, 0], [0.038 * S, 0], [0, 0.098 * S]],
            0.024 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.016 * S }
        );
        const perkyInGeo = makeBeveledExtrude(
            [[-0.021 * S, 0.008 * S], [0.021 * S, 0.008 * S], [0, 0.068 * S]],
            0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.009 * S }
        );
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.070 * S, 0.068 * S, 0.010 * S], {
                role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-25, 25] }
            });
            const tiltZ = side === 'l' ? 0.36 : -0.18;
            const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.08, 0, tiltZ], [0, 0, 0], { isPreview: false });
            const earMesh = makeMesh(`dog_ear_${side}`, perkyGeo, matCoat);
            earMesh.position.set(0, -0.012 * S, 0);
            const earIn = makeMesh(`dog_ear_inner_${side}`, perkyInGeo, matEarInner, false);
            earIn.position.set(0, -0.006 * S, 0.009 * S);
            earOff.add(earMesh, earIn);
        }
        perkyGeo.dispose();
        perkyInGeo.dispose();
    }

    if (hasAccessory) {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.084 * S, 0.042 * S - Math.cos(a) * 0.022 * S, L.halfL * 0.65 + Math.cos(a) * 0.074 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('dog_collar', collarGeo, matCollar));
        collarGeo.dispose();

        const buckleGeo = makeRoundedBox(0.028 * S, 0.020 * S, 0.012 * S, 0.004 * S, 2, 2.2);
        const buckle = makeMesh('dog_collar_buckle', buckleGeo, matBrass);
        buckle.position.set(0, 0.064 * S, L.halfL * 0.65 - 0.074 * S);
        bodyPivot.add(buckle);
        buckleGeo.dispose();

        if (earOrCollarStyle === 'floppy_bandana') {
            const bibGeo = makeBeveledExtrude(
                [[-0.056 * S, 0.016 * S], [0.056 * S, 0.016 * S], [0.008 * S, -0.064 * S]],
                0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S }
            );
            const bib = makeMesh('dog_bandana_bib', bibGeo, matCollar);
            bib.position.set(0.008 * S, 0.012 * S, L.halfL * 0.65 + 0.078 * S);
            bib.rotation.x = 0.22;
            bib.rotation.z = 0.08;
            bodyPivot.add(bib);
            bibGeo.dispose();

            const knotGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.90 });
            const knot = makeMesh('dog_bandana_knot', knotGeo, matCollar);
            knot.position.set(-0.026 * S, 0.062 * S, L.halfL * 0.65 - 0.072 * S);
            bodyPivot.add(knot);
            knotGeo.dispose();

            const tagGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.009 * S, 0.0045 * S, 2, 2.2);
            const tagBar = makeMesh('dog_bone_tag', tagGeo, matCharm, false);
            tagBar.position.set(0.014 * S, 0.010 * S, L.halfL * 0.65 + 0.090 * S);
            tagBar.rotation.z = -0.10;
            bodyPivot.add(tagBar);
            tagGeo.dispose();
        } else {
            const rBell = 0.022 * S;
            const bellGeo = new THREE.SphereGeometry(rBell, 10, 8);
            const bell = makeMesh('dog_collar_bell', bellGeo, matCharm, false);
            bell.position.set(0.014 * S, 0.004 * S, L.halfL * 0.65 + 0.084 * S);
            bodyPivot.add(bell);
            bellGeo.dispose();

            const ringGeo = new THREE.TorusGeometry(0.009 * S, 0.003 * S, 6, 10);
            const ring = makeMesh('dog_collar_bell_ring', ringGeo, matBrass, false);
            ring.position.set(0.014 * S, 0.024 * S, L.halfL * 0.65 + 0.080 * S);
            bodyPivot.add(ring);
            ringGeo.dispose();

            const bowLoopGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.35, scaleY: 0.78, scaleZ: 0.62 });
            for (const sgn of [-1, 1]) {
                const bowWing = makeMesh(`dog_collar_bow_${sgn > 0 ? 'l' : 'r'}`, bowLoopGeo, matCollar);
                bowWing.position.set(sgn * 0.022 * S + 0.008 * S, 0.066 * S, L.halfL * 0.65 - 0.078 * S);
                bowWing.rotation.z = -sgn * 0.25;
                bodyPivot.add(bowWing);
            }
            bowLoopGeo.dispose();
        }
    }

    const pawGeo = makeRoundedBox(0.058 * S, 0.032 * S, 0.066 * S, 0.014 * S, 2, 2.25);
    const toePuffGeo = makeSmoothBlob(0.011 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 1.15, scaleY: 0.78, scaleZ: 0.90 });
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - L.pawDrop);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.55,
                lowerLen: pairLegLen * 0.45,
                rTop: 0.035 * S,
                rJoint: 0.029 * S,
                rEnd: 0.024 * S,
                chubbyFlare: 0.22,
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`dog_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            const toeTip = makeMesh(`dog_toe_${prefix}${side}`, toePuffGeo, matMarking, false);
            toeTip.position.set(0, -0.004 * S, 0.026 * S);
            paw.add(toeTip);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();
    toePuffGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.028 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-48, 48] }
    });
    const tailRes = makeSkinnedTube(
        'dog_tail',
        [[0, -0.005 * S, 0.034 * S], [0, 0.022 * S, -0.020 * S], [0, 0.072 * S, -0.056 * S], [0, 0.118 * S, -0.026 * S]],
        [0.024 * S, 0.032 * S, 0.035 * S, 0.022 * S],
        matCoat,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-42, 42] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.004 * S, 0.052 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_dog_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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