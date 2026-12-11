// Asset: mochi_piglet | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02a_pet_companion) | Rig: quadruped_creature
// Vinyl Chibi Piglet with cloven trotters, corkscrew tail, asymmetric ears, bandana & facial morphs

export const meta = {
    id: 'mochi_piglet',
    name: 'Mochi Piglet',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'pig', 'piglet', 'farm', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'peach_pink', options: ['peach_pink', 'spotted_berkshire', 'golden_truffle'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.23, max: 0.31, step: 0.02 },
        earStyle: { type: 'select', group: 'structure', default: 'floppy_charm', options: ['floppy_charm', 'perky_folded'] },
        hasBandana: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mochi Piglet', values: { colorway: 'peach_pink', accentColor: '', bodyLength: 0.27, earStyle: 'floppy_charm', hasBandana: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Piglet', values: { colorway: 'peach_pink', accentColor: '', bodyLength: 0.23, earStyle: 'perky_folded', hasBandana: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Berkshire', values: { colorway: 'spotted_berkshire', accentColor: '', bodyLength: 0.31, earStyle: 'floppy_charm', hasBandana: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Starlight Truffle', values: { colorway: 'golden_truffle', accentColor: '#00E5FF', bodyLength: 0.27, earStyle: 'perky_folded', hasBandana: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Barnyard Spot', values: { colorway: 'spotted_berkshire', accentColor: '#FF9E2C', bodyLength: 0.29, earStyle: 'floppy_charm', hasBandana: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cozy_pet_bed', 'wooden_garden_fence', 'apple_basket', 'golden_mochi_shiba'],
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

    const colorway = pick(options.colorway, ['peach_pink', 'spotted_berkshire', 'golden_truffle'], 'peach_pink');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.31, 0.27);
    const earStyle = pick(options.earStyle, ['floppy_charm', 'perky_folded'], 'floppy_charm');
    const hasBandana = options.hasBandana !== undefined ? Boolean(options.hasBandana) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, earStyle, hasBandana, nightMode, scale: S });

    const PALETTES = {
        peach_pink: { skin: '#F4B6B8', belly: '#FCE2DF', snout: '#EA8D96', spot: '#E69A9F', hoof: '#6A4B42', bandana: '#C93B4B', charm: '#D4A24C', glow: '#FF9E2C' },
        spotted_berkshire: { skin: '#F2E5DC', belly: '#FFF6EE', snout: '#E6949B', spot: '#4B444A', hoof: '#3A353B', bandana: '#2F6FD6', charm: '#E0B24C', glow: '#00E5FF' },
        golden_truffle: { skin: '#E5B285', belly: '#FAF0DF', snout: '#D98E76', spot: '#B3744C', hoof: '#593E2E', bandana: '#3B8C5A', charm: '#E6B84C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.peach_pink;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.208 * S,
        craniumW: 0.232 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.104 * S,
        chestRy: 0.098 * S,
        legLen: 0.098 * S,
        hipY: 0.142 * S,
        hoofH: 0.024 * S,
        frontZ: bodyLength * 0.29 * S,
        rearZ: -bodyLength * 0.29 * S
    });

    const matSkin = makeMat('mat_pig_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_pig_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matSnout = makeMat('mat_pig_snout', 'organic_skin', { color: pal.snout, roughness: 0.38, metalness: 0.03, aoShadowTint: 'warm_peach', airbrushGradient: 0.05 });
    const matSpot = makeMat('mat_pig_spot', 'organic_skin', { color: pal.spot, roughness: 0.50, metalness: 0.02, aoShadowTint: 'warm_peach' });
    const matHoof = makeMat('mat_pig_hoof', 'secondary_trim', { color: pal.hoof, roughness: 0.62, metalness: 0.04, microKind: 'horn_bone' });
    const matEye = makeMat('mat_pig_eye', 'glass_clear', { color: '#1A1D24', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_pig_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_pig_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTongue = makeMat('mat_pig_tongue', 'organic_skin', { color: '#E86A7A', roughness: 0.36, metalness: 0.02 });
    const matBandana = makeMat('mat_pig_bandana', 'cloth_accent', { color: pal.bandana, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matCharm = makeMat('mat_pig_charm', 'emissive_core', {
        color: pal.charm, roughness: 0.24, metalness: 0.54,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.peach_pink;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pig_skin) matByName.mat_pig_skin.color.set(p.skin);
        if (matByName.mat_pig_belly) matByName.mat_pig_belly.color.set(p.belly);
        if (matByName.mat_pig_snout) matByName.mat_pig_snout.color.set(p.snout);
        if (matByName.mat_pig_spot) matByName.mat_pig_spot.color.set(p.spot);
        if (matByName.mat_pig_hoof) matByName.mat_pig_hoof.color.set(p.hoof);
        if (matByName.mat_pig_bandana) matByName.mat_pig_bandana.color.set(p.bandana);
        if (matByName.mat_pig_charm) {
            matByName.mat_pig_charm.color.set(p.charm);
            setDayEmissive(matByName.mat_pig_charm, g, 0.12);
            setNightEmissive(matByName.mat_pig_charm, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.98, 1.02, 0.012 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('pig_torso', torsoGeo, matSkin)));
    torsoGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('pig_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const spotMainGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.34, L.halfL * 0.24, {
        segZ: 10, segA: 14, spanAngleDeg: 66, thickness: 0.0024 * S, clearance: -0.0004 * S
    });
    const spotMain = makeMesh('pig_dorsal_spot', spotMainGeo, matSpot);
    spotMain.rotation.z = 0.16;
    bodyPivot.add(spotMain);
    spotMainGeo.dispose();

    const spotRumpGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.78, -L.halfL * 0.42, {
        segZ: 8, segA: 12, spanAngleDeg: 52, thickness: 0.0022 * S, clearance: -0.0004 * S
    });
    const spotRump = makeMesh('pig_rump_spot', spotRumpGeo, matSpot);
    spotRump.rotation.z = -0.24;
    bodyPivot.add(spotRump);
    spotRumpGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.40, L.halfL * 0.70], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-32, 32], z: [-14, 14] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.048 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-42, 42], z: [-18, 18] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.07, faceFlatten: 0.11
    });
    const headMesh = markNamedPart(makeMesh('pig_head', headGeo, matSkin));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.135 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`pig_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`pig_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`pig_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 29, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const snoutGeo = makeRoundedBox(0.068 * S, 0.048 * S, 0.036 * S, 0.017 * S, 3, 2.35);
    const snoutMesh = markNamedPart(makeMesh('pig_snout', snoutGeo, matSnout));
    snapToSurface(snoutMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.004 * S });
    snoutGeo.dispose();

    const rNostril = 0.0068 * S;
    const nostrilGeo = new THREE.SphereGeometry(rNostril, 8, 6);
    nostrilGeo.scale(0.76, 1.32, 0.45);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nost = makeMesh(`pig_nostril_${side}`, nostrilGeo, matHoof, false);
        nost.userData.aoOccluder = false;
        nost.position.set(sgn * 0.014 * S, 0.001 * S, 0.0165 * S);
        snoutMesh.add(nost);
    }
    nostrilGeo.dispose();

    const blushGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`pig_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -17, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, L.headLen * 0.36], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    });
    const tongueGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.12, scaleY: 0.55, scaleZ: 1.05 });
    const tongueMesh = makeMesh('pig_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, -0.004 * S, 0.012 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const chinGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.35, scaleY: 0.75, scaleZ: 0.82 });
    const chinMesh = makeMesh('pig_chin_puff', chinGeo, matBelly);
    chinMesh.position.set(0, -0.011 * S, 0.002 * S);
    jawPivot.add(chinMesh);
    chinGeo.dispose();

    const tuftGeo = makeTaperedTube([[0, 0, 0], [0.008 * S, 0.022 * S, 0.006 * S], [0.020 * S, 0.018 * S, 0.014 * S]], [0.009 * S, 0.007 * S, 0.0025 * S], 8, 6);
    const crownTuft = makeMesh('pig_crown_tuft', tuftGeo, matSpot);
    crownTuft.position.set(0.010 * S, L.craniumH * 0.45, 0.014 * S);
    headPivot.add(crownTuft);
    tuftGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: snoutMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const isFloppy = earStyle === 'floppy_charm';
    const earOuterPts = isFloppy
        ? [[-0.036 * S, 0], [0.036 * S, 0], [0.044 * S, 0.048 * S], [0.018 * S, 0.094 * S], [-0.024 * S, 0.088 * S], [-0.042 * S, 0.044 * S]]
        : [[-0.034 * S, 0], [0.034 * S, 0], [0.036 * S, 0.045 * S], [0.004 * S, 0.096 * S], [-0.034 * S, 0.048 * S]];
    const earInnerPts = [[-0.021 * S, 0.012 * S], [0.021 * S, 0.012 * S], [0.012 * S, 0.068 * S], [-0.014 * S, 0.066 * S]];
    const earOuterGeo = makeBeveledExtrude(earOuterPts, 0.018 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.016 * S });
    const earInnerGeo = makeBeveledExtrude(earInnerPts, 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.010 * S });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.072 * S, 0.064 * S, 0.012 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-22, 26], z: [-25, 25] }
        }));
        const pitchX = isFloppy ? (side === 'l' ? 0.62 : 0.44) : (side === 'l' ? 0.28 : 0.16);
        const rollZ = isFloppy ? (side === 'l' ? -0.48 : 0.34) : (side === 'l' ? -0.34 : 0.22);
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [pitchX, sgn * 0.18, rollZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`pig_ear_${side}`, earOuterGeo, matSkin);
        earOuter.position.set(0, -0.014 * S, 0);
        earOff.add(earOuter);

        const earInner = makeMesh(`pig_ear_inner_${side}`, earInnerGeo, matSnout, false);
        earInner.position.set(0, -0.012 * S, 0.0075 * S);
        earOff.add(earInner);
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    if (hasBandana) {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.088 * S, 0.036 * S - Math.cos(a) * 0.022 * S, L.halfL * 0.64 + Math.cos(a) * 0.076 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('pig_bandana_collar', collarGeo, matBandana)));
        collarGeo.dispose();

        const bibGeo = makeBeveledExtrude([[-0.056 * S, 0.022 * S], [0.056 * S, 0.022 * S], [0.004 * S, -0.048 * S]], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S });
        const bibMesh = makeMesh('pig_bandana_bib', bibGeo, matBandana);
        bibMesh.position.set(0, 0.006 * S, L.halfL * 0.64 + 0.076 * S);
        bibMesh.rotation.x = 0.22;
        bodyPivot.add(bibMesh);
        bibGeo.dispose();

        const knotGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.2, scaleY: 0.9, scaleZ: 0.85 });
        const knotMesh = makeMesh('pig_bandana_knot', knotGeo, matBandana);
        knotMesh.position.set(0.076 * S, 0.038 * S, L.halfL * 0.66);
        bodyPivot.add(knotMesh);
        knotGeo.dispose();

        const rCharm = 0.019 * S;
        const ringGeo = new THREE.TorusGeometry(0.009 * S, 0.003 * S, 6, 12);
        const charmRing = makeMesh('pig_charm_ring', ringGeo, matCharm, false);
        charmRing.position.set(0.012 * S, 0.010 * S, L.halfL * 0.64 + 0.088 * S);
        bodyPivot.add(charmRing);
        ringGeo.dispose();

        const charmGeo = new THREE.SphereGeometry(rCharm, 12, 8);
        const charmMesh = markNamedPart(makeMesh('pig_collar_charm', charmGeo, matCharm, false));
        charmMesh.position.set(0.012 * S, -0.006 * S, L.halfL * 0.64 + 0.090 * S);
        bodyPivot.add(charmMesh);
        charmGeo.dispose();
    }

    const toeGeo = makeRoundedBox(0.024 * S, L.hoofH, 0.042 * S, 0.008 * S, 2, 2.2);
    const ankleGeo = makeRoundedBox(0.048 * S, 0.014 * S, 0.048 * S, 0.006 * S, 2, 2.2);
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.048 * S, L.hipY + originY - L.hoofH * 0.85);
        legPairLens[prefix] = pairLegLen;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSkin, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.036 * S, rJoint: 0.029 * S, rEnd: 0.024 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.60), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const cuff = makeMesh(`pig_ankle_${prefix}${side}`, ankleGeo, matBelly);
            cuff.position.set(leg.endLocalPos[0], leg.endLocalPos[1] + 0.004 * S, leg.endLocalPos[2] + 0.003 * S);
            leg.lowerBone.add(cuff);

            for (const toeIdx of [-1, 1]) {
                const toe = makeMesh(`pig_hoof_${prefix}${side}_${toeIdx < 0 ? 'in' : 'out'}`, toeGeo, matHoof);
                toe.position.set(
                    leg.endLocalPos[0] + toeIdx * 0.013 * S,
                    leg.endLocalPos[1] - L.hoofH * 0.34,
                    leg.endLocalPos[2] + 0.008 * S
                );
                toe.rotation.y = toeIdx * 0.08;
                leg.lowerBone.add(toe);
            }
        }
    }
    toeGeo.dispose();
    ankleGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.028 * S, -L.halfL * 0.82], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 30], y: [-40, 40], z: [-25, 25] }
    }));
    const tailPts = [
        [0, 0, 0.024 * S],
        [0, 0.012 * S, -0.022 * S],
        [0.022 * S, 0.036 * S, -0.044 * S],
        [-0.006 * S, 0.056 * S, -0.032 * S],
        [-0.018 * S, 0.032 * S, -0.056 * S],
        [0.008 * S, 0.048 * S, -0.072 * S]
    ];
    const tailRes = makeSkinnedTube('pig_curly_tail', tailPts, [0.015 * S, 0.013 * S, 0.011 * S, 0.010 * S, 0.009 * S, 0.007 * S], matSnout, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 20, radialSeg: 8
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-35, 35] } });
    }
    const tailTipGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    const tailTip = makeMesh('pig_tail_tip', tailTipGeo, matSnout, false);
    tailTip.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1], tailRes.tipLocalPos[2]);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.004 * S, 0.028 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_pig_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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