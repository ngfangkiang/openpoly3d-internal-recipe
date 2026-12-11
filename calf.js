// Asset: calf | Pack: pet_companion | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'calf',
    name: 'Pasture Vinyl Calf',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['calf', 'cow', 'farm', 'pet', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'holstein_milk', options: ['holstein_milk', 'jersey_caramel', 'strawberry_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.24, max: 0.32, step: 0.02 },
        collarStyle: { type: 'select', group: 'structure', default: 'cowbell', options: ['cowbell', 'bandana', 'none'] },
        hasHornBuds: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Holstein Calf', values: { colorway: 'holstein_milk', accentColor: '', bodyLength: 0.28, collarStyle: 'cowbell', hasHornBuds: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Newborn Calf', values: { colorway: 'holstein_milk', accentColor: '', bodyLength: 0.24, collarStyle: 'none', hasHornBuds: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Jersey', values: { colorway: 'jersey_caramel', accentColor: '', bodyLength: 0.32, collarStyle: 'cowbell', hasHornBuds: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Calf', values: { colorway: 'strawberry_cream', accentColor: '#00E5FF', bodyLength: 0.28, collarStyle: 'cowbell', hasHornBuds: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bandana Calf', values: { colorway: 'jersey_caramel', accentColor: '#FF9E2C', bodyLength: 0.30, collarStyle: 'bandana', hasHornBuds: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dairy_cow', 'milk_churn_can', 'hay_bale_stack', 'wooden_pasture_fence'],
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

    const colorway = pick(options.colorway, ['holstein_milk', 'jersey_caramel', 'strawberry_cream'], 'holstein_milk');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.32, 0.28);
    const collarStyle = pick(options.collarStyle, ['cowbell', 'bandana', 'none'], 'cowbell');
    const hasHornBuds = options.hasHornBuds !== undefined ? Boolean(options.hasHornBuds) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, collarStyle, hasHornBuds, nightMode, scale: S });

    const PALETTES = {
        holstein_milk: {
            coat: '#FAF5EC', spot: '#2F2B2A', belly: '#FFFDF8', snout: '#F5A6A6',
            hoof: '#3A3533', horn: '#E8D8BE', collar: '#C93B4B', bell: '#E6B84C', glow: '#FF9E2C'
        },
        jersey_caramel: {
            coat: '#D6955B', spot: '#6B442A', belly: '#F7E7D0', snout: '#F2B49A',
            hoof: '#42342B', horn: '#EFE2C8', collar: '#3B8C5A', bell: '#D4A24C', glow: '#FF9E2C'
        },
        strawberry_cream: {
            coat: '#FCE8EC', spot: '#D96B84', belly: '#FFF7F9', snout: '#F799AD',
            hoof: '#59434D', horn: '#FFF4E4', collar: '#2F6FD6', bell: '#F2C14E', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.holstein_milk;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.205 * S,
        headLen: 0.215 * S,
        craniumW: 0.238 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.098 * S,
        chestRy: 0.095 * S,
        legLen: 0.112 * S,
        hipY: 0.155 * S,
        hoofH: 0.032 * S,
        hoofDrop: 0.022 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S
    });

    const matCoat = makeMat('mat_calf_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matSpot = makeMat('mat_calf_spot', 'organic_skin', {
        color: pal.spot, roughness: 0.48, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06
    });
    const matBelly = makeMat('mat_calf_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matSnout = makeMat('mat_calf_snout', 'organic_skin', {
        color: pal.snout, roughness: 0.42, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matHoof = makeMat('mat_calf_hoof', 'secondary_trim', {
        color: pal.hoof, roughness: 0.74, metalness: 0.04, microKind: 'horn_bone'
    });
    const matHorn = makeMat('mat_calf_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.54, metalness: 0.03, microKind: 'horn_bone'
    });
    const matEye = makeMat('mat_calf_eye', 'glass_clear', {
        color: '#1A1D24', roughness: 0.07, metalness: 0.10
    });
    const matCatchlight = makeMat('mat_calf_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_calf_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matCollar = makeMat('mat_calf_collar', 'cloth_accent', {
        color: pal.collar, roughness: 0.72, metalness: 0.04, microKind: collarStyle === 'bandana' ? 'cloth_fold' : 'leather'
    });
    const matBell = makeMat('mat_calf_bell', 'metal_hardware', {
        color: pal.bell, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.85
    });
    const matGem = makeMat('mat_calf_gem', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.holstein_milk;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_calf_coat) matByName.mat_calf_coat.color.set(p.coat);
        if (matByName.mat_calf_spot) matByName.mat_calf_spot.color.set(p.spot);
        if (matByName.mat_calf_belly) matByName.mat_calf_belly.color.set(p.belly);
        if (matByName.mat_calf_snout) matByName.mat_calf_snout.color.set(p.snout);
        if (matByName.mat_calf_hoof) matByName.mat_calf_hoof.color.set(p.hoof);
        if (matByName.mat_calf_horn) matByName.mat_calf_horn.color.set(p.horn);
        if (matByName.mat_calf_collar) matByName.mat_calf_collar.color.set(p.collar);
        if (matByName.mat_calf_bell) matByName.mat_calf_bell.color.set(p.bell);
        if (matByName.mat_calf_gem) {
            matByName.mat_calf_gem.color.set(g);
            setDayEmissive(matByName.mat_calf_gem, g, 0.18);
            setNightEmissive(matByName.mat_calf_gem, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.00, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoMesh = markNamedPart(makeMesh('calf_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.62, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('calf_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const spotBackGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.24, L.halfL * 0.34, {
        segZ: 10, segA: 12, spanAngleDeg: 112, thickness: 0.0024 * S, clearance: -0.0004 * S
    });
    const spotBack = makeMesh('calf_spot_back', spotBackGeo, matSpot, false);
    bodyPivot.add(spotBack);
    spotBackGeo.dispose();

    const spotRumpGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.78, -L.halfL * 0.36, {
        segZ: 8, segA: 10, spanAngleDeg: 92, thickness: 0.0022 * S, clearance: -0.0004 * S
    });
    const spotRump = makeMesh('calf_spot_rump', spotRumpGeo, matSpot, false);
    spotRump.rotation.z = -0.34;
    bodyPivot.add(spotRump);
    spotRumpGeo.dispose();

    const spotFlankGeo = makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.36, scaleY: 0.92, scaleZ: 1.15 });
    const spotFlank = makeMesh('calf_spot_flank_l', spotFlankGeo, matSpot, false);
    const fFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.16, Math.PI * 0.54, -0.009 * S);
    spotFlank.position.set(...fFrame.pos);
    bodyPivot.add(spotFlank);
    spotFlankGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.44, L.halfL * 0.70], {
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
    const headMesh = markNamedPart(makeMesh('calf_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const headSpotGeo = makeSmoothBlob(0.054 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.05, scaleY: 1.15, scaleZ: 0.24 });
    const headSpot = makeMesh('calf_head_spot_l', headSpotGeo, matSpot, false);
    headSpot.userData.aoOccluder = false;
    snapToSurface(headSpot, headMesh, { parent: headPivot, azimuthDeg: 34, elevationDeg: 18, normalOffset: -0.007 * S });
    headSpotGeo.dispose();

    const rEye = 0.138 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`calf_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`calf_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`calf_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 29, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const snoutGeo = makeSmoothBlob(0.048 * S, { wSeg: 12, hSeg: 10, amp: 0.015, scaleX: 1.42, scaleY: 0.86, scaleZ: 0.72 });
    const snoutMesh = markNamedPart(makeMesh('calf_snout_pad', snoutGeo, matSnout));
    snapToSurface(snoutMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -19, normalOffset: -0.010 * S });
    snoutGeo.dispose();

    const rNostril = 0.0085 * S;
    const nostrilGeo = makeSmoothBlob(rNostril, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.55 });
    const nostrilMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nos = makeMesh(`calf_nostril_${side}`, nostrilGeo, matEye, false);
        nos.userData.aoOccluder = false;
        snapToSurface(nos, snoutMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: 18, normalOffset: -0.001 * S });
        nostrilMeshes[side] = nos;
    }
    nostrilGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.056 * S, 0.088 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 26] }
    });
    const lipGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.55, scaleZ: 0.75 });
    const lowerLip = makeMesh('calf_lower_lip', lipGeo, matSnout, false);
    lowerLip.position.set(0, -0.006 * S, 0.010 * S);
    jawPivot.add(lowerLip);
    lipGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`calf_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -17, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: snoutMesh, partRole: 'nose' },
            { mesh: nostrilMeshes.l, partRole: 'nose' },
            { mesh: nostrilMeshes.r, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const forelockGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.92, scaleY: 0.65, scaleZ: 1.30 });
    const forelockA = makeMesh('calf_forelock_main', forelockGeo, matSpot);
    forelockA.position.set(0.008 * S, L.craniumH * 0.45, 0.022 * S);
    forelockA.rotation.set(0.25, 0.12, -0.18);
    headPivot.add(forelockA);
    const forelockB = makeMesh('calf_forelock_curl', forelockGeo, matCoat);
    forelockB.scale.set(0.76, 0.72, 0.82);
    forelockB.position.set(-0.014 * S, L.craniumH * 0.44, 0.032 * S);
    forelockB.rotation.set(0.32, -0.18, 0.22);
    headPivot.add(forelockB);
    forelockGeo.dispose();

    const earPts = [
        [-0.024 * S, -0.010 * S],
        [0.024 * S, -0.010 * S],
        [0.036 * S, 0.038 * S],
        [0.018 * S, 0.088 * S],
        [0, 0.098 * S],
        [-0.018 * S, 0.088 * S],
        [-0.036 * S, 0.038 * S]
    ];
    const earOuterGeo = makeBeveledExtrude(earPts, 0.020 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.016 * S });
    const earInnerGeo = makeBeveledExtrude(
        earPts.map(([x, y]) => [x * 0.62, y * 0.72 + 0.008 * S]),
        0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.010 * S }
    );
    const tagGeo = makeRoundedBox(0.024 * S, 0.028 * S, 0.007 * S, 0.003 * S, 2, 2.2);
    const tagPinGeo = new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.026 * S, 8);
    tagPinGeo.rotateX(Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.086 * S, 0.048 * S, -0.004 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-28, 28] }
        });
        const tiltZ = side === 'l' ? -1.04 : 1.24;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.10, sgn * 0.14, tiltZ], [0, 0, 0], { isPreview: false });
        const earMat = side === 'l' ? matSpot : matCoat;
        const earOuter = makeMesh(`calf_ear_${side}`, earOuterGeo, earMat);
        earOuter.position.set(0, -0.012 * S, 0);
        const earInner = makeMesh(`calf_ear_inner_${side}`, earInnerGeo, matSnout, false);
        earInner.position.set(0, -0.010 * S, 0.009 * S);
        earOff.add(earOuter, earInner);

        if (side === 'l') {
            const tagPlate = makeMesh('calf_ear_tag', tagGeo, matBell);
            tagPlate.position.set(0.018 * S, 0.046 * S, 0.012 * S);
            tagPlate.rotation.z = -0.22;
            const tagPin = makeMesh('calf_ear_tag_pin', tagPinGeo, matCollar, false);
            tagPin.position.set(0.016 * S, 0.048 * S, 0.002 * S);
            earOff.add(tagPlate, tagPin);
        }
    }
    earOuterGeo.dispose(); earInnerGeo.dispose(); tagGeo.dispose(); tagPinGeo.dispose();

    if (hasHornBuds) {
        const hornPts = [[0, 0, 0], [0.006 * S, 0.024 * S, 0.004 * S], [0.003 * S, 0.044 * S, 0.010 * S]];
        const hornGeoL = makeTaperedTube(hornPts, [0.017 * S, 0.013 * S, 0.006 * S], 10, 8, { capEnds: true });
        const hornGeoR = makeTaperedTube(hornPts.map(([x, y, z]) => [-x, y, z]), [0.017 * S, 0.013 * S, 0.006 * S], 10, 8, { capEnds: true });
        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0038 * S, 6, 12);
        ringGeo.rotateX(Math.PI * 0.5);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const horn = makeMesh(`calf_horn_${side}`, side === 'l' ? hornGeoL : hornGeoR, matHorn);
            horn.position.set(sgn * 0.056 * S, L.craniumH * 0.36, 0.004 * S);
            horn.rotation.set(0.14, 0, -sgn * 0.32);
            const hRing = makeMesh(`calf_horn_ring_${side}`, ringGeo, matCoat, false);
            hRing.position.set(0, 0.008 * S, 0);
            horn.add(hRing);
            headPivot.add(horn);
        }
        hornGeoL.dispose(); hornGeoR.dispose(); ringGeo.dispose();
    }

    if (collarStyle !== 'none') {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.086 * S,
                0.036 * S - Math.cos(a) * 0.024 * S,
                L.halfL * 0.64 + Math.cos(a) * 0.076 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.015 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('calf_collar', collarGeo, matCollar)));
        collarGeo.dispose();

        if (collarStyle === 'cowbell') {
            const buckleGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.012 * S, 0.004 * S, 2, 2.2);
            const buckle = makeMesh('calf_collar_buckle', buckleGeo, matBell);
            buckle.position.set(0.068 * S, 0.032 * S, L.halfL * 0.64 + 0.052 * S);
            buckle.rotation.y = 0.85;
            bodyPivot.add(buckle);
            buckleGeo.dispose();

            const loopGeo = new THREE.TorusGeometry(0.010 * S, 0.0032 * S, 6, 12);
            const bellLoop = makeMesh('calf_bell_loop', loopGeo, matBell, false);
            bellLoop.position.set(0.012 * S, 0.008 * S, L.halfL * 0.64 + 0.082 * S);
            bodyPivot.add(bellLoop);
            loopGeo.dispose();

            const bellGeo = makeRoundedBox(0.036 * S, 0.040 * S, 0.026 * S, 0.006 * S, { segments: 2, smoothness: 2.2, taper: 0.72 });
            const bellBody = markNamedPart(makeMesh('calf_cowbell', bellGeo, matBell));
            bellBody.position.set(0.014 * S, -0.014 * S, L.halfL * 0.64 + 0.085 * S);
            bellBody.rotation.z = 0.10;
            bodyPivot.add(bellBody);
            bellGeo.dispose();

            const clapperGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
            const clapper = makeMesh('calf_cowbell_clapper', clapperGeo, matHoof, false);
            clapper.position.set(0, -0.022 * S, 0);
            bellBody.add(clapper);
            clapperGeo.dispose();

            const gemGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
            gemGeo.scale(1.0, 1.0, 0.55);
            const gem = makeMesh('calf_cowbell_gem', gemGeo, matGem, false);
            gem.position.set(0, 0.002 * S, 0.0125 * S);
            bellBody.add(gem);
            gemGeo.dispose();
        } else {
            const bibPts = [[-0.054 * S, 0.010 * S], [0.054 * S, 0.010 * S], [0, -0.062 * S]];
            const bibGeo = makeBeveledExtrude(bibPts, 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.012 * S });
            const bib = markNamedPart(makeMesh('calf_bandana_bib', bibGeo, matCollar));
            bib.position.set(0, 0.006 * S, L.halfL * 0.64 + 0.078 * S);
            bib.rotation.x = -0.22;
            bodyPivot.add(bib);
            bibGeo.dispose();

            const knotGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.35, scaleY: 0.85, scaleZ: 0.90 });
            const knot = makeMesh('calf_bandana_knot', knotGeo, matCollar, false);
            knot.position.set(0, 0.058 * S, L.halfL * 0.64 - 0.070 * S);
            bodyPivot.add(knot);
            knotGeo.dispose();

            const charmGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
            charmGeo.scale(1.0, 1.0, 0.55);
            const charm = makeMesh('calf_bandana_charm', charmGeo, matGem, false);
            charm.position.set(0, -0.018 * S, 0.008 * S);
            bib.add(charm);
            charmGeo.dispose();
        }
    }

    const hoofGeo = makeRoundedBox(0.050 * S, L.hoofH, 0.056 * S, 0.011 * S, { segments: 2, smoothness: 2.25, taper: 0.88 });
    const fetlockGeo = new THREE.CylinderGeometry(0.028 * S, 0.030 * S, 0.018 * S, 10);
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - L.hoofDrop);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const legMat = (prefix === 'f' && side === 'r') ? matSpot : matCoat;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, legMat, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.035 * S, rJoint: 0.028 * S, rEnd: 0.024 * S, chubbyFlare: 0.18, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const fetlock = makeMesh(`calf_fetlock_${prefix}${side}`, fetlockGeo, matBelly, false);
            fetlock.position.set(leg.endLocalPos[0], leg.endLocalPos[1] + 0.010 * S, leg.endLocalPos[2] + 0.002 * S);
            leg.lowerBone.add(fetlock);

            const hoof = makeMesh(`calf_hoof_${prefix}${side}`, hoofGeo, matHoof);
            hoof.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.006 * S, leg.endLocalPos[2] + 0.006 * S);
            leg.lowerBone.add(hoof);
        }
    }
    hoofGeo.dispose(); fetlockGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.024 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRes = makeSkinnedTube(
        'calf_tail',
        [[0, 0, 0], [0, -0.022 * S, -0.054 * S], [0.010 * S, -0.068 * S, -0.072 * S]],
        [0.018 * S, 0.014 * S, 0.010 * S],
        matCoat,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }
    const tuftGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.88, scaleY: 1.32, scaleZ: 0.92 });
    const tailTuft = makeMesh('calf_tail_tuft', tuftGeo, matSpot);
    tailTuft.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1] - 0.008 * S, tailRes.tipLocalPos[2] - 0.004 * S);
    tailRes.tipBone.add(tailTuft);
    tuftGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.024 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_calf_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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