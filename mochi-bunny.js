// Asset: mochi_bunny | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2A pet_companion) | Rig: quadruped_creature | Vinyl Chibi

export const meta = {
    id: 'mochi_bunny',
    name: 'Mochi Bunny',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'bunny', 'rabbit', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'snow_mochi', options: ['snow_mochi', 'caramel_lop', 'lavender_plush'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.25, min: 0.22, max: 0.29, step: 0.01 },
        earStyle: { type: 'select', group: 'structure', default: 'upright_tilt', options: ['upright_tilt', 'floppy_lop'] },
        hasAccessory: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mochi Bunny', values: { colorway: 'snow_mochi', accentColor: '', bodyLength: 0.25, earStyle: 'upright_tilt', hasAccessory: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Bunny', values: { colorway: 'snow_mochi', accentColor: '', bodyLength: 0.22, earStyle: 'upright_tilt', hasAccessory: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Lop', values: { colorway: 'caramel_lop', accentColor: '', bodyLength: 0.29, earStyle: 'floppy_lop', hasAccessory: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Bunny', values: { colorway: 'lavender_plush', accentColor: '#00E5FF', bodyLength: 0.26, earStyle: 'upright_tilt', hasAccessory: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Lop', values: { colorway: 'caramel_lop', accentColor: '#FF9E2C', bodyLength: 0.27, earStyle: 'floppy_lop', hasAccessory: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['cozy_pet_bed', 'carrot_basket', 'wooden_garden_fence', 'golden_mochi_shiba'],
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

    const colorway = pick(options.colorway, ['snow_mochi', 'caramel_lop', 'lavender_plush'], 'snow_mochi');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.22, 0.29, 0.25);
    const earStyle = pick(options.earStyle, ['upright_tilt', 'floppy_lop'], 'upright_tilt');
    const hasAccessory = options.hasAccessory !== undefined ? Boolean(options.hasAccessory) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, earStyle, hasAccessory, nightMode, scale: S });

    const PALETTES = {
        snow_mochi: { coat: '#FFF6EC', belly: '#FFFFFF', stripe: '#F1DFD0', innerEar: '#F7A8B0', collar: '#C93B4B', charm: '#E6B84C', glow: '#FF9E2C' },
        caramel_lop: { coat: '#D99E6A', belly: '#FFF5E6', stripe: '#B37846', innerEar: '#F4A6A0', collar: '#3B8C5A', charm: '#E6B84C', glow: '#FF9E2C' },
        lavender_plush: { coat: '#CFC3E8', belly: '#F8F4FF', stripe: '#AE9DD4', innerEar: '#F2A7C2', collar: '#2F6FD6', charm: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.snow_mochi;
    const charmGlowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.202 * S,
        craniumW: 0.228 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.094 * S,
        chestRy: 0.092 * S,
        legLen: 0.102 * S,
        hipY: 0.142 * S,
        frontZ: bodyLength * 0.29 * S,
        rearZ: -bodyLength * 0.29 * S,
        earH: 0.112 * S,
        earHalfW: 0.029 * S
    });

    const matCoat = makeMat('mat_bunny_coat', 'organic_skin', { color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_bunny_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matStripe = makeMat('mat_bunny_stripe', 'organic_skin', { color: pal.stripe, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matInnerEar = makeMat('mat_bunny_inner_ear', 'organic_skin', { color: pal.innerEar, roughness: 0.50, metalness: 0.0 });
    const matNose = makeMat('mat_bunny_nose', 'organic_skin', { color: '#F07A86', roughness: 0.34, metalness: 0.02 });
    const matBlush = makeMat('mat_bunny_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matEye = makeMat('mat_bunny_eye', 'glass_clear', { color: '#1A1D24', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_bunny_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matCollar = makeMat('mat_bunny_collar', 'cloth_accent', { color: pal.collar, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold' });
    const matCharm = makeMat('mat_bunny_charm', 'emissive_core', {
        color: pal.charm, roughness: 0.22, metalness: 0.52,
        emissive: charmGlowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: charmGlowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: charmGlowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.snow_mochi;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bunny_coat) matByName.mat_bunny_coat.color.set(p.coat);
        if (matByName.mat_bunny_belly) matByName.mat_bunny_belly.color.set(p.belly);
        if (matByName.mat_bunny_stripe) matByName.mat_bunny_stripe.color.set(p.stripe);
        if (matByName.mat_bunny_inner_ear) matByName.mat_bunny_inner_ear.color.set(p.innerEar);
        if (matByName.mat_bunny_collar) matByName.mat_bunny_collar.color.set(p.collar);
        if (matByName.mat_bunny_charm) {
            matByName.mat_bunny_charm.color.set(p.charm);
            setDayEmissive(matByName.mat_bunny_charm, g, 0.15);
            setNightEmissive(matByName.mat_bunny_charm, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.01, 0.015 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('bunny_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.36, L.torsoLen * 0.62, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.85 });
    const bellyPatch = makeMesh('bunny_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const chestFluffGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.65 });
    const chestFluff = makeMesh('bunny_chest_fluff', chestFluffGeo, matBelly);
    chestFluff.position.set(0, sFront.cy - sFront.ry * 0.14, L.halfL * 0.84);
    bodyPivot.add(chestFluff);
    chestFluffGeo.dispose();

    const dorsalGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.54, L.halfL * 0.36, {
        segZ: 10, segA: 10, spanAngleDeg: 58, thickness: 0.0024 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('bunny_dorsal_stripe', dorsalGeo, matStripe));
    dorsalGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.44, L.halfL * 0.70], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.056 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.08, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('bunny_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const tuftGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.85, scaleY: 0.72, scaleZ: 1.12 });
    const tuftMesh = makeMesh('bunny_forehead_tuft', tuftGeo, matBelly);
    snapToSurface(tuftMesh, headMesh, { parent: headPivot, azimuthDeg: 10, elevationDeg: 74, normalOffset: -0.007 * S });
    tuftGeo.dispose();

    const rEye = 0.142 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`bunny_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`bunny_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`bunny_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.30, scaleY: 0.82, scaleZ: 0.72 });
    const noseMesh = makeMesh('bunny_nose', noseGeo, matNose, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.88, scaleZ: 0.76 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`bunny_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 10.5, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.036 * S, L.headLen * 0.40], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 26] }
    });
    const tongueGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.05, scaleY: 0.48, scaleZ: 1.15 });
    const tongueMesh = makeMesh('bunny_tongue', tongueGeo, matInnerEar, false);
    tongueMesh.position.set(0, -0.005 * S, 0.012 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.72, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`bunny_blush_${side}`, blushGeo, matBlush, false);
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
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' },
            { mesh: tongueMesh, partRole: 'tongue' }
        ]
    });

    const earOuterPts = [
        [-L.earHalfW * 0.68, 0],
        [L.earHalfW * 0.68, 0],
        [L.earHalfW * 1.04, L.earH * 0.54],
        [L.earHalfW * 0.66, L.earH],
        [-L.earHalfW * 0.66, L.earH],
        [-L.earHalfW * 1.04, L.earH * 0.54]
    ];
    const earOuterGeo = makeBeveledExtrude(earOuterPts, 0.020 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.016 * S });
    const earInnerPts = [
        [-L.earHalfW * 0.40, L.earH * 0.14],
        [L.earHalfW * 0.40, L.earH * 0.14],
        [L.earHalfW * 0.56, L.earH * 0.56],
        [L.earHalfW * 0.34, L.earH * 0.86],
        [-L.earHalfW * 0.34, L.earH * 0.86],
        [-L.earHalfW * 0.56, L.earH * 0.56]
    ];
    const earInnerGeo = makeBeveledExtrude(earInnerPts, 0.007 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.009 * S });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBasePos = earStyle === 'floppy_lop'
            ? [sgn * 0.078 * S, 0.060 * S, 0.002 * S]
            : [sgn * 0.052 * S, 0.074 * S, -0.004 * S];
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, earBasePos, {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-24, 24], z: [-28, 28] }
        }));
        const earRot = earStyle === 'floppy_lop'
            ? [0.12, sgn * 0.14, side === 'l' ? -1.46 : 1.36]
            : [side === 'l' ? 0.14 : 0.06, sgn * 0.10, side === 'l' ? 0.24 : -0.10];
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, earRot, [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`bunny_ear_${side}`, earOuterGeo, matCoat);
        earMesh.position.set(0, -0.020 * S, 0);
        const innerMesh = makeMesh(`bunny_ear_inner_${side}`, earInnerGeo, matInnerEar);
        innerMesh.position.set(0, -0.020 * S, 0.011 * S);
        earOff.add(earMesh, innerMesh);
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    if (hasAccessory) {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.080 * S,
                0.038 * S - Math.cos(a) * 0.018 * S,
                L.halfL * 0.64 + Math.cos(a) * 0.070 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('bunny_collar', collarGeo, matCollar));
        collarGeo.dispose();

        const bowX = 0.018 * S;
        const bowY = 0.016 * S;
        const bowZ = L.halfL * 0.64 + 0.076 * S;
        const knotGeo = makeRoundedBox(0.020 * S, 0.016 * S, 0.016 * S, 0.005 * S, 2, 2.2);
        const knot = makeMesh('bunny_bow_knot', knotGeo, matCollar);
        knot.position.set(bowX, bowY, bowZ);
        bodyPivot.add(knot);
        knotGeo.dispose();

        const loopGeo = makeBeveledExtrude([[0, -0.012 * S], [0.032 * S, -0.020 * S], [0.032 * S, 0.020 * S], [0, 0.012 * S]], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S });
        const tailRibbonGeo = makeRoundedBox(0.012 * S, 0.030 * S, 0.006 * S, 0.002 * S, 2, 2.2);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const loop = makeMesh(`bunny_bow_loop_${side}`, loopGeo, matCollar);
            loop.position.set(bowX + sgn * 0.006 * S, bowY, bowZ - 0.002 * S);
            loop.rotation.y = sgn < 0 ? Math.PI : 0;
            loop.rotation.z = sgn * 0.16;
            bodyPivot.add(loop);

            const rTail = makeMesh(`bunny_bow_tail_${side}`, tailRibbonGeo, matCollar);
            rTail.position.set(bowX + sgn * 0.012 * S, bowY - 0.018 * S, bowZ - 0.002 * S);
            rTail.rotation.z = sgn * 0.28;
            bodyPivot.add(rTail);
        }
        loopGeo.dispose();
        tailRibbonGeo.dispose();

        const rCharm = 0.017 * S;
        const charm = makeMesh('bunny_charm_bell', new THREE.SphereGeometry(rCharm, 10, 8), matCharm, false);
        charm.position.set(bowX, bowY - 0.014 * S, bowZ + 0.010 * S);
        bodyPivot.add(charm);
    }

    const frontPawGeo = makeRoundedBox(0.052 * S, 0.030 * S, 0.058 * S, 0.013 * S, 2, 2.25);
    const rearPawGeo = makeRoundedBox(0.056 * S, 0.030 * S, 0.072 * S, 0.014 * S, 2, 2.25);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.023 * S);
        legPairLens[prefix] = pairLegLen;
        const isRear = prefix === 'r';
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: (isRear ? 0.038 : 0.033) * S, rJoint: 0.027 * S, rEnd: 0.023 * S,
                chubbyFlare: isRear ? 0.24 : 0.18, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            const paw = makeMesh(`bunny_paw_${prefix}${side}`, isRear ? rearPawGeo : frontPawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + (isRear ? 0.015 : 0.009) * S);
            leg.lowerBone.add(paw);
        }
    }
    frontPawGeo.dispose();
    rearPawGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.016 * S, -L.halfL * 0.82], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-22, 28], y: [-35, 35] }
    }));
    const tailRes = makeSkinnedTube(
        'bunny_tail',
        [[0, 0, 0.014 * S], [0, 0.018 * S, -0.024 * S], [0, 0.042 * S, -0.044 * S], [0, 0.056 * S, -0.024 * S]],
        [0.026 * S, 0.041 * S, 0.043 * S, 0.020 * S],
        matBelly,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-35, 35] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.002 * S, 0.024 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_bunny_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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