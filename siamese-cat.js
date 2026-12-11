// Asset: siamese_cat | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 2A pet_companion | Rig: quadruped_creature | Style: vinyl_chibi
// Features: Colorpoint markings, sapphire eyes, synced facial morphs, skinned limbs/tail, collar bow & bell

export const meta = {
    id: 'siamese_cat',
    name: 'Siamese Cat',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'cat', 'siamese', 'feline', 'kawaii', 'vinyl_chibi'],
    region: ['southeast_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'seal_point', options: ['seal_point', 'blue_point', 'chocolate_point', 'lilac_point'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.01 },
        collarStyle: { type: 'select', group: 'structure', default: 'bell_bow', options: ['bell_bow', 'simple_bell', 'none'] },
        hasTailRibbon: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Seal Point Mochi',
            values: { colorway: 'seal_point', accentColor: '', bodyLength: 0.26, collarStyle: 'bell_bow', hasTailRibbon: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Teacup Lilac Kitten',
            values: { colorway: 'lilac_point', accentColor: '', bodyLength: 0.23, collarStyle: 'simple_bell', hasTailRibbon: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Royal Chocolate Loaf',
            values: { colorway: 'chocolate_point', accentColor: '', bodyLength: 0.30, collarStyle: 'bell_bow', hasTailRibbon: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Moonlit Blue Point',
            values: { colorway: 'blue_point', accentColor: '#00E5FF', bodyLength: 0.27, collarStyle: 'simple_bell', hasTailRibbon: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sleek Bare Siamese',
            values: { colorway: 'blue_point', accentColor: '#FF9E2C', bodyLength: 0.28, collarStyle: 'none', hasTailRibbon: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['plush_cat_tree', 'ceramic_fish_bowl', 'cozy_pet_cushion', 'feather_teaser_wand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeLatheProfile, makeSmoothBlob, makeRoundedBox, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['seal_point', 'blue_point', 'chocolate_point', 'lilac_point'], 'seal_point');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const collarStyle = pick(options.collarStyle, ['bell_bow', 'simple_bell', 'none'], 'bell_bow');
    const hasTailRibbon = Boolean(options.hasTailRibbon);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, collarStyle, hasTailRibbon, nightMode, scale: S });

    const PALETTES = {
        seal_point: {
            coat: '#F3E5CE', belly: '#FFF8EC', point: '#3E2B22', pointSoft: '#C6AC8E',
            innerEar: '#D8A096', iris: '#2B8CE6', collar: '#C93B4B', bell: '#E6B84C', glow: '#00E5FF'
        },
        blue_point: {
            coat: '#E7ECF2', belly: '#F9FCFF', point: '#596A7D', pointSoft: '#B9C4D0',
            innerEar: '#DAB2BA', iris: '#38A6FF', collar: '#2F6FD6', bell: '#C8D4E0', glow: '#00E5FF'
        },
        chocolate_point: {
            coat: '#FAF1E4', belly: '#FFFBF2', point: '#6B442E', pointSoft: '#D1B69C',
            innerEar: '#E0ADA0', iris: '#2778DF', collar: '#3B8C5A', bell: '#E6B84C', glow: '#FF9E2C'
        },
        lilac_point: {
            coat: '#F3EEF5', belly: '#FFFFFF', point: '#8B7985', pointSoft: '#CFC5CE',
            innerEar: '#E8BFC8', iris: '#5294F5', collar: '#B84A7A', bell: '#E4A892', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.seal_point;
    const bellGlowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.200 * S,
        craniumW: 0.222 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.088 * S,
        chestRy: 0.088 * S,
        legLen: 0.106 * S,
        hipY: 0.144 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        hasCollar: collarStyle !== 'none',
        hasBow: collarStyle === 'bell_bow',
        hasTailRibbon
    });

    const matCoat = makeMat('mat_siamese_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.45, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_siamese_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matPoint = makeMat('mat_siamese_point', 'organic_skin', {
        color: pal.point, roughness: 0.44, metalness: 0.03, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.08
    });
    const matPointSoft = makeMat('mat_siamese_saddle', 'organic_skin', {
        color: pal.pointSoft, roughness: 0.47, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matInnerEar = makeMat('mat_siamese_inner_ear', 'organic_skin', {
        color: pal.innerEar, roughness: 0.50, metalness: 0.0
    });
    const matEyeBase = makeMat('mat_siamese_eye_base', 'glass_clear', {
        color: '#141B2B', roughness: 0.07, metalness: 0.12
    });
    const matIris = makeMat('mat_siamese_iris', 'glass_clear', {
        color: pal.iris, roughness: 0.08, metalness: 0.10,
        emissive: pal.iris, emissiveIntensity: nightMode ? 0.52 : 0.06,
        dayEmissive: pal.iris, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.iris, nightEmissiveIntensity: 0.52
    });
    const matCatchlight = makeMat('mat_siamese_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_siamese_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matWhisker = makeMat('mat_siamese_whisker', 'secondary_trim', {
        color: '#4A3A32', roughness: 0.42, metalness: 0.05
    });
    const matCollar = makeMat('mat_siamese_collar', 'cloth_accent', {
        color: pal.collar, roughness: 0.72, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matBell = makeMat('mat_siamese_bell', 'emissive_core', {
        color: pal.bell, roughness: 0.22, metalness: 0.54,
        emissive: bellGlowHex, emissiveIntensity: nightMode ? 1.25 : 0.14,
        dayEmissive: bellGlowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: bellGlowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matMetal = makeMat('mat_siamese_hardware', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.seal_point;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_siamese_coat) matByName.mat_siamese_coat.color.set(p.coat);
        if (matByName.mat_siamese_belly) matByName.mat_siamese_belly.color.set(p.belly);
        if (matByName.mat_siamese_point) matByName.mat_siamese_point.color.set(p.point);
        if (matByName.mat_siamese_saddle) matByName.mat_siamese_saddle.color.set(p.pointSoft);
        if (matByName.mat_siamese_inner_ear) matByName.mat_siamese_inner_ear.color.set(p.innerEar);
        if (matByName.mat_siamese_collar) matByName.mat_siamese_collar.color.set(p.collar);
        if (matByName.mat_siamese_iris) {
            matByName.mat_siamese_iris.color.set(p.iris);
            setDayEmissive(matByName.mat_siamese_iris, p.iris, 0.06);
            setNightEmissive(matByName.mat_siamese_iris, p.iris, 0.52);
        }
        if (matByName.mat_siamese_bell) {
            matByName.mat_siamese_bell.color.set(p.bell);
            setDayEmissive(matByName.mat_siamese_bell, g, 0.14);
            setNightEmissive(matByName.mat_siamese_bell, g, 1.25);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.94, 0.97, 0.015 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('pet_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.62, 0.007 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('pet_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const saddleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.56, L.halfL * 0.42, {
        segZ: 10, segA: 12, spanAngleDeg: 76, thickness: 0.0024 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('pet_back_shading', saddleGeo, matPointSoft));
    saddleGeo.dispose();

    const ruffGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.22, scaleY: 1.05, scaleZ: 0.72 });
    const chestRuff = makeMesh('pet_chest_ruff', ruffGeo, matBelly);
    chestRuff.position.set(0, sFront.cy - sFront.ry * 0.14, L.halfL * 0.82);
    bodyPivot.add(chestRuff);
    ruffGeo.dispose();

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
        cheekFullness: 0.09, snoutProtrude: 0.10, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('pet_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.142 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.98, 1.06, 0.52);
    const irisGeo = new THREE.SphereGeometry(rEye * 0.78, 12, 10);
    irisGeo.scale(0.95, 1.04, 0.46);
    const pupilGeo = new THREE.SphereGeometry(rEye * 0.46, 10, 8);
    pupilGeo.scale(0.68, 1.08, 0.34);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.25, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`pet_eye_${side}`, eyeGeo, matEyeBase, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const irisM = makeMesh(`pet_iris_${side}`, irisGeo, matIris, false);
        irisM.position.set(0, -rEye * 0.03, rEye * 0.14);
        irisM.userData.aoOccluder = false;
        irisM.userData.aoReceiver = false;
        const pupilM = makeMesh(`pet_pupil_${side}`, pupilGeo, matEyeBase, false);
        pupilM.position.set(0, 0, rEye * 0.28);
        pupilM.userData.aoOccluder = false;
        pupilM.userData.aoReceiver = false;
        const clA = makeMesh(`pet_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.43);
        clA.userData.aoOccluder = false;
        const clB = makeMesh(`pet_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.23, -rEye * 0.22, rEye * 0.43);
        clB.userData.aoOccluder = false;
        eyeM.add(irisM, pupilM, clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    irisGeo.dispose();
    pupilGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const maskBridgeGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.48, scaleY: 0.96, scaleZ: 0.42 });
    const maskBridge = makeMesh('pet_face_mask_bridge', maskBridgeGeo, matPoint, false);
    maskBridge.userData.aoOccluder = false;
    snapToSurface(maskBridge, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -10, normalOffset: -0.008 * S });
    maskBridgeGeo.dispose();

    const noseGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.28, scaleY: 0.78, scaleZ: 0.72 });
    const noseMesh = makeMesh('pet_nose', noseGeo, matEyeBase, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -14, normalOffset: 0.002 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.86, scaleZ: 0.76 });
    const muzzleMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`pet_muzzle_${side}`, puffGeo, matPoint);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
        muzzleMeshes[side] = puff;
    }
    puffGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, L.headLen * 0.36], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 26] }
    });
    const tongueGeo = makeSmoothBlob(0.0095 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.05, scaleY: 0.55, scaleZ: 1.15 });
    const tongueMesh = makeMesh('pet_tongue', tongueGeo, matBlush, false);
    tongueMesh.position.set(0, -0.004 * S, 0.028 * S);
    tongueMesh.rotation.x = 0.25;
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.70, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`pet_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const rWhisker = 0.0018 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (let i = 0; i < 2; i++) {
            const dy = i === 0 ? 0.006 * S : -0.007 * S;
            const wGeo = makeTaperedTube(
                [[0, 0, 0], [sgn * 0.024 * S, dy * 0.5, 0.003 * S], [sgn * 0.046 * S, dy - 0.004 * S, -0.004 * S]],
                [rWhisker, rWhisker * 0.72, rWhisker * 0.32], 5, 5
            );
            const wMesh = makeMesh(`pet_whisker_${side}${i + 1}`, wGeo, matWhisker, false);
            wMesh.userData.aoOccluder = false;
            snapToSurface(wMesh, headMesh, {
                parent: headPivot, azimuthDeg: sgn * 23, elevationDeg: -19 + (i === 0 ? 3 : -3), normalOffset: -0.005 * S
            });
            wGeo.dispose();
        }
    }

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: maskBridge, partRole: 'nose' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: muzzleMeshes.l, partRole: 'lip_upper' },
            { mesh: muzzleMeshes.r, partRole: 'lip_upper' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const earGeo = makeBeveledExtrude(
        [[-0.038 * S, 0], [0.038 * S, 0], [0, 0.106 * S]],
        0.022 * S, 0.0075 * S, { axis: 'z', cornerRadius: 0.015 * S }
    );
    const innerEarGeo = makeBeveledExtrude(
        [[-0.022 * S, 0.006 * S], [0.022 * S, 0.006 * S], [0, 0.072 * S]],
        0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.009 * S }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.064 * S, 0.066 * S, 0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 22], z: [-28, 28] }
        }));
        const tiltZ = side === 'l' ? 0.34 : -0.15;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.10, sgn * 0.12, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`pet_ear_${side}`, earGeo, matPoint);
        earMesh.position.set(0, -0.016 * S, 0);
        earOff.add(earMesh);
        const innerMesh = makeMesh(`pet_ear_inner_${side}`, innerEarGeo, matInnerEar, false);
        innerMesh.position.set(0, -0.010 * S, 0.010 * S);
        earOff.add(innerMesh);
    }
    earGeo.dispose();
    innerEarGeo.dispose();

    if (L.hasCollar) {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.078 * S,
                0.036 * S - Math.cos(a) * 0.020 * S,
                L.halfL * 0.65 + Math.cos(a) * 0.070 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('pet_collar', collarGeo, matCollar)));
        collarGeo.dispose();

        const rBell = 0.020 * S;
        const bellAnchorX = L.hasBow ? -0.014 * S : 0.0;
        const bellAnchorY = 0.002 * S;
        const bellAnchorZ = L.halfL * 0.65 + 0.078 * S;

        const bailGeo = makeTaperedTube(
            [
                [0, 0.012 * S, -0.005 * S], [0, 0.008 * S, 0.004 * S],
                [0, -0.002 * S, 0.004 * S], [0, 0.002 * S, -0.005 * S]
            ],
            0.0032 * S, 10, 6, { closed: true }
        );
        const bailMesh = makeMesh('pet_bell_ring', bailGeo, matMetal, false);
        bailMesh.position.set(bellAnchorX, bellAnchorY + rBell * 0.82, bellAnchorZ - 0.004 * S);
        bodyPivot.add(bailMesh);
        bailGeo.dispose();

        const bellGeo = new THREE.SphereGeometry(rBell, 12, 10);
        const bellMesh = makeMesh('pet_collar_bell', bellGeo, matBell, false);
        bellMesh.position.set(bellAnchorX, bellAnchorY, bellAnchorZ);
        bodyPivot.add(bellMesh);
        bellGeo.dispose();

        const bellBandGeo = makeLatheProfile(
            [[0, -0.003 * S], [rBell * 1.06, -0.003 * S], [rBell * 1.06, 0.003 * S], [0, 0.003 * S]],
            12
        );
        const bellBand = makeMesh('pet_bell_band', bellBandGeo, matMetal, false);
        bellBand.position.set(bellAnchorX, bellAnchorY, bellAnchorZ);
        bodyPivot.add(bellBand);
        bellBandGeo.dispose();

        if (L.hasBow) {
            const bowX = 0.046 * S;
            const bowY = 0.022 * S;
            const bowZ = L.halfL * 0.65 + 0.064 * S;
            const knotGeo = makeRoundedBox(0.016 * S, 0.014 * S, 0.014 * S, 0.005 * S, 2, 2.2);
            const knotMesh = makeMesh('pet_bow_knot', knotGeo, matCollar);
            knotMesh.position.set(bowX, bowY, bowZ);
            knotMesh.rotation.set(0.15, 0.45, -0.18);
            bodyPivot.add(knotMesh);
            knotGeo.dispose();

            const loopGeo = makeBeveledExtrude(
                [[0, -0.008 * S], [0.028 * S, -0.015 * S], [0.032 * S, 0], [0.028 * S, 0.015 * S], [0, 0.008 * S]],
                0.010 * S, 0.0035 * S, { axis: 'z', cornerRadius: 0.007 * S }
            );
            const tailStripGeo = makeRoundedBox(0.011 * S, 0.028 * S, 0.005 * S, 0.002 * S, 2, 2.1);
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const loopM = makeMesh(`pet_bow_loop_${side}`, loopGeo, matCollar);
                loopM.position.set(bowX, bowY, bowZ);
                loopM.rotation.set(0.15, 0.45 + (sgn < 0 ? Math.PI : 0), sgn * 0.14);
                bodyPivot.add(loopM);

                const tailM = makeMesh(`pet_bow_tail_${side}`, tailStripGeo, matCollar);
                tailM.position.set(bowX + sgn * 0.009 * S, bowY - 0.018 * S, bowZ + 0.002 * S);
                tailM.rotation.set(0.18, 0.45, sgn * 0.24);
                bodyPivot.add(tailM);
            }
            loopGeo.dispose();
            tailStripGeo.dispose();
        }
    }

    const pawGeo = makeRoundedBox(0.052 * S, 0.030 * S, 0.060 * S, 0.013 * S, 2, 2.25);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.052 * S, L.hipY + originY - 0.023 * S);
        legPairLens[prefix] = pairLegLen;
        const lowerLen = pairLegLen * 0.46;
        const rTop = 0.031 * S;
        const rJoint = 0.025 * S;
        const rEnd = 0.021 * S;
        const sockGeo = makeLatheProfile(
            [
                [0, -lowerLen * 1.04],
                [rEnd + 0.0024 * S, -lowerLen * 1.04],
                [rEnd + 0.0032 * S, -lowerLen * 0.72],
                [rJoint + 0.0028 * S, -lowerLen * 0.24],
                [0, -lowerLen * 0.24]
            ],
            12
        );
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.54, lowerLen,
                rTop, rJoint, rEnd, chubbyFlare: 0.18, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const sockMesh = makeMesh(`pet_sock_${prefix}${side}`, sockGeo, matPoint);
            leg.lowerAttachFrame.add(sockMesh);

            const paw = makeMesh(`pet_paw_${prefix}${side}`, pawGeo, matPoint);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.009 * S);
            leg.lowerBone.add(paw);
        }
        sockGeo.dispose();
    }
    pawGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.028 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-28, 36], y: [-48, 48] }
    }));
    const tailRes = makeSkinnedTube(
        'pet_tail',
        [
            [0, 0, 0.025 * S],
            [0, 0.048 * S, -0.056 * S],
            [0.006 * S, 0.118 * S, -0.094 * S],
            [0.022 * S, 0.168 * S, -0.056 * S]
        ],
        [0.023 * S, 0.022 * S, 0.019 * S, 0.014 * S],
        matPoint,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 14, radialSeg: 8 }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 32], y: [-42, 42] }
        });
    }

    if (L.hasTailRibbon && tailRes.bones[1]) {
        const tKnotGeo = makeRoundedBox(0.016 * S, 0.014 * S, 0.016 * S, 0.005 * S, 2, 2.2);
        const tKnot = makeMesh('pet_tail_ribbon_knot', tKnotGeo, matCollar);
        tKnot.position.set(0, 0.012 * S, -0.014 * S);
        tailRes.bones[1].add(tKnot);
        tKnotGeo.dispose();

        const tLoopGeo = makeBeveledExtrude(
            [[0, -0.007 * S], [0.024 * S, -0.013 * S], [0.027 * S, 0], [0.024 * S, 0.013 * S], [0, 0.007 * S]],
            0.009 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S }
        );
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const tLoop = makeMesh(`pet_tail_ribbon_${side}`, tLoopGeo, matCollar);
            tLoop.position.set(0, 0.012 * S, -0.014 * S);
            tLoop.rotation.set(0.18, sgn < 0 ? Math.PI : 0, sgn * 0.18);
            tailRes.bones[1].add(tLoop);
        }
        tLoopGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.004 * S, 0.036 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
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