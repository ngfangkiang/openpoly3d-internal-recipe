// Asset: midnight_black_cat | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02a_pet_companion) | Rig: quadruped_creature | Unified Hybrid Skeleton
// Vinyl Chibi Black Cat with Luminous Slit Eyes, Flush Dorsal Markings, Collar Variants & Ear Bow

export const meta = {
    id: 'midnight_black_cat',
    name: 'Midnight Black Cat',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'cat', 'black_cat', 'feline', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_velvet', options: ['obsidian_velvet', 'tuxedo_midnight', 'witch_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.25, min: 0.22, max: 0.29, step: 0.01 },
        collarStyle: { type: 'select', group: 'structure', default: 'bell_ribbon', options: ['bell_ribbon', 'moon_charm', 'none'] },
        hasAccessory: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Midnight Cat', values: { colorway: 'obsidian_velvet', accentColor: '', bodyLength: 0.25, collarStyle: 'bell_ribbon', hasAccessory: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Kitten Loaf', values: { colorway: 'obsidian_velvet', accentColor: '', bodyLength: 0.22, collarStyle: 'none', hasAccessory: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Tuxedo', values: { colorway: 'tuxedo_midnight', accentColor: '', bodyLength: 0.29, collarStyle: 'bell_ribbon', hasAccessory: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Familiar', values: { colorway: 'witch_indigo', accentColor: '#FF9E2C', bodyLength: 0.25, collarStyle: 'moon_charm', hasAccessory: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Starlight Tuxedo', values: { colorway: 'tuxedo_midnight', accentColor: '#00E5FF', bodyLength: 0.27, collarStyle: 'moon_charm', hasAccessory: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cozy_pet_bed', 'cat_scratching_post', 'food_bowl_kibble', 'witch_cauldron_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeConformedSaddlePad,
        makeCurvedPatch, makeSkinnedLimb, makeSkinnedTube,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_velvet', 'tuxedo_midnight', 'witch_indigo'], 'obsidian_velvet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.22, 0.29, 0.25);
    const collarStyle = pick(options.collarStyle, ['bell_ribbon', 'moon_charm', 'none'], 'bell_ribbon');
    const hasAccessory = options.hasAccessory !== undefined ? Boolean(options.hasAccessory) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, collarStyle, hasAccessory, nightMode, scale: S });

    const PALETTES = {
        obsidian_velvet: {
            coat: '#232530', stripe: '#313444', belly: '#3A3E4F', paw: '#353848',
            earInner: '#E08A95', iris: '#F5B82E', collar: '#C93B4B',
            hardware: '#D4A24C', bow: '#C93B4B', glow: '#FF9E2C'
        },
        tuxedo_midnight: {
            coat: '#22242C', stripe: '#2F3340', belly: '#F4F0E8', paw: '#F4F0E8',
            earInner: '#E89AA5', iris: '#46D496', collar: '#2F6FD6',
            hardware: '#D8B25A', bow: '#2F6FD6', glow: '#00E5FF'
        },
        witch_indigo: {
            coat: '#262238', stripe: '#383154', belly: '#433B61', paw: '#3E3759',
            earInner: '#D988A6', iris: '#FFB732', collar: '#7A3BA6',
            hardware: '#E0B24C', bow: '#7A3BA6', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_velvet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.198 * S,
        craniumW: 0.226 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.092 * S,
        chestRy: 0.088 * S,
        legLen: 0.102 * S,
        hipY: 0.142 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matCoat = makeMat('mat_cat_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.44, metalness: 0.04,
        aoShadowTint: 'plum_vinyl', airbrushGradient: 0.08
    });
    const matStripe = makeMat('mat_cat_stripe', 'organic_skin', {
        color: pal.stripe, roughness: 0.48, metalness: 0.03,
        aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06
    });
    const matBelly = makeMat('mat_cat_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02,
        aoShadowTint: 'plum_vinyl', airbrushGradient: 0.07
    });
    const matPaw = makeMat('mat_cat_paw', 'organic_skin', {
        color: pal.paw, roughness: 0.46, metalness: 0.02,
        aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06
    });
    const matPink = makeMat('mat_cat_pink', 'organic_skin', {
        color: pal.earInner, roughness: 0.46, metalness: 0.02,
        aoShadowTint: 'warm_peach'
    });
    const matBlush = makeMat('mat_cat_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matIris = makeMat('mat_cat_iris', 'glass_clear', {
        color: pal.iris, roughness: 0.08, metalness: 0.12,
        emissive: pal.iris, emissiveIntensity: nightMode ? 0.65 : 0.06,
        dayEmissive: pal.iris, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    const matPupil = makeMat('mat_cat_pupil', 'glass_clear', {
        color: '#101218', roughness: 0.07, metalness: 0.10
    });
    const matCatchlight = makeMat('mat_cat_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.68
    });
    const matWhisker = makeMat('mat_cat_whisker', 'secondary_trim', {
        color: '#494D5E', roughness: 0.42, metalness: 0.06
    });
    const matCollar = makeMat('mat_cat_collar', 'cloth_accent', {
        color: pal.collar, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matBow = makeMat('mat_cat_bow', 'cloth_accent', {
        color: pal.bow, roughness: 0.72, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matHardware = makeMat('mat_cat_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCharmGlow = makeMat('mat_cat_charm', 'emissive_core', {
        color: pal.hardware, roughness: 0.22, metalness: 0.52,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_velvet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cat_coat) matByName.mat_cat_coat.color.set(p.coat);
        if (matByName.mat_cat_stripe) matByName.mat_cat_stripe.color.set(p.stripe);
        if (matByName.mat_cat_belly) matByName.mat_cat_belly.color.set(p.belly);
        if (matByName.mat_cat_paw) matByName.mat_cat_paw.color.set(p.paw);
        if (matByName.mat_cat_pink) matByName.mat_cat_pink.color.set(p.earInner);
        if (matByName.mat_cat_collar) matByName.mat_cat_collar.color.set(p.collar);
        if (matByName.mat_cat_bow) matByName.mat_cat_bow.color.set(p.bow);
        if (matByName.mat_cat_hardware) matByName.mat_cat_hardware.color.set(p.hardware);
        if (matByName.mat_cat_iris) {
            matByName.mat_cat_iris.color.set(p.iris);
            setDayEmissive(matByName.mat_cat_iris, p.iris, 0.06);
            setNightEmissive(matByName.mat_cat_iris, g, 0.65);
        }
        if (matByName.mat_cat_charm) {
            matByName.mat_cat_charm.color.set(p.hardware);
            setDayEmissive(matByName.mat_cat_charm, g, 0.14);
            setNightEmissive(matByName.mat_cat_charm, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ',
        axes: ['x', 'y', 'z'], limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));
    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.95, 0.99, 0.015 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    bodyPivot.add(markNamedPart(makeMesh('cat_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.60, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('cat_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const chestTuftGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.12, scaleY: 0.96, scaleZ: 0.62 });
    const chestTuft = makeMesh('cat_chest_tuft', chestTuftGeo, matBelly);
    chestTuft.position.set(0, sFront.cy - 0.012 * S, L.halfL * 0.84);
    bodyPivot.add(chestTuft);
    chestTuftGeo.dispose();

    const stripeRanges = [[L.halfL * 0.14, L.halfL * 0.34], [-L.halfL * 0.32, -L.halfL * 0.12]];
    for (let i = 0; i < stripeRanges.length; i++) {
        const [z0, z1] = stripeRanges[i];
        const stripeGeo = makeConformedSaddlePad(torsoSpec, z0, z1, {
            segZ: 6, segA: 14, spanAngleDeg: 112, thickness: 0.0024 * S, clearance: -0.0004 * S
        });
        bodyPivot.add(makeMesh(`cat_dorsal_stripe_${i + 1}`, stripeGeo, matStripe));
        stripeGeo.dispose();
    }

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ',
        axes: ['x', 'y', 'z'], limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.058 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ',
        axes: ['x', 'y', 'z'], limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));
    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.07, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('cat_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, 0.022 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [0, 26] }
    });
    const tongueGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.48, scaleZ: 1.25 });
    const tongueMesh = makeMesh('cat_tongue', tongueGeo, matPink, false);
    tongueMesh.position.set(0, -0.004 * S, L.headLen * 0.34);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const rEye = 0.145 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.08, 0.52);
    const pupilGeo = new THREE.SphereGeometry(rEye * 0.54, 10, 8);
    pupilGeo.scale(0.56, 1.16, 0.42);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.25, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`cat_eye_${side}`, eyeGeo, matIris, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const pupilM = makeMesh(`cat_pupil_${side}`, pupilGeo, matPupil, false);
        pupilM.position.set(0, 0, rEye * 0.33);
        pupilM.userData.aoOccluder = false;
        const clA = makeMesh(`cat_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.23, rEye * 0.28, rEye * 0.44);
        const clB = makeMesh(`cat_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.22, -rEye * 0.22, rEye * 0.44);
        eyeM.add(pupilM, clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); pupilGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.28, scaleY: 0.80, scaleZ: 0.72 });
    const noseMesh = makeMesh('cat_nose', noseGeo, matPink, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.16, scaleY: 0.86, scaleZ: 0.76 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`cat_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.70, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`cat_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (let idx = 0; idx < 2; idx++) {
            const yOff = idx === 0 ? 0.005 * S : -0.007 * S;
            const droop = idx === 0 ? 0.004 * S : -0.006 * S;
            const wPts = [
                [sgn * 0.068 * S, -0.022 * S + yOff, 0.062 * S],
                [sgn * 0.118 * S, -0.021 * S + yOff + droop * 0.5, 0.066 * S],
                [sgn * 0.146 * S, -0.022 * S + yOff + droop, 0.056 * S]
            ];
            const wGeo = makeTaperedTube(wPts, [0.0042 * S, 0.0030 * S, 0.0016 * S], 6, 6);
            headPivot.add(makeMesh(`cat_whisker_${side}${idx + 1}`, wGeo, matWhisker, false));
            wGeo.dispose();
        }
    }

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

    const earOuterGeo = makeBeveledExtrude(
        [[-0.038 * S, 0], [0.038 * S, 0], [0, 0.102 * S]],
        0.022 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.015 * S }
    );
    const earInnerGeo = makeBeveledExtrude(
        [[-0.022 * S, 0.010 * S], [0.022 * S, 0.010 * S], [0, 0.072 * S]],
        0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.009 * S }
    );
    let earOffL = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.066 * S, 0.068 * S, 0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? 0.34 : -0.17;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.06, sgn * 0.10, tiltZ], [0, 0, 0], { isPreview: false });
        if (side === 'l') earOffL = earOff;
        const earMesh = makeMesh(`cat_ear_${side}`, earOuterGeo, matCoat);
        earMesh.position.set(0, -0.016 * S, 0);
        earOff.add(earMesh);
        const earInner = makeMesh(`cat_ear_inner_${side}`, earInnerGeo, matPink, false);
        earInner.position.set(0, -0.014 * S, 0.010 * S);
        earOff.add(earInner);
    }
    earOuterGeo.dispose(); earInnerGeo.dispose();

    if (hasAccessory && earOffL) {
        const bowWingGeo = makeBeveledExtrude(
            [[0, -0.006 * S], [0.026 * S, -0.015 * S], [0.030 * S, 0.015 * S], [0, 0.006 * S]],
            0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S }
        );
        const bowL = makeMesh('cat_ear_bow_l', bowWingGeo, matBow);
        bowL.position.set(0.004 * S, 0.014 * S, 0.014 * S);
        bowL.rotation.z = 0.22;
        earOffL.add(bowL);
        const bowR = makeMesh('cat_ear_bow_r', bowWingGeo, matBow);
        bowR.position.set(0.004 * S, 0.014 * S, 0.014 * S);
        bowR.rotation.y = Math.PI;
        bowR.rotation.z = -0.22;
        earOffL.add(bowR);
        bowWingGeo.dispose();

        const knotGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        const bowKnot = makeMesh('cat_ear_bow_knot', knotGeo, matHardware, false);
        bowKnot.position.set(0.004 * S, 0.014 * S, 0.019 * S);
        earOffL.add(bowKnot);
        knotGeo.dispose();
    }

    if (collarStyle !== 'none') {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.080 * S,
                0.038 * S - Math.cos(a) * 0.018 * S,
                L.halfL * 0.65 + Math.cos(a) * 0.070 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('cat_collar', collarGeo, matCollar));
        collarGeo.dispose();

        const claspGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.012 * S, 0.004 * S, 2, 2.2);
        const clasp = makeMesh('cat_collar_clasp_back', claspGeo, matHardware);
        clasp.position.set(0, 0.056 * S, L.halfL * 0.65 - 0.072 * S);
        bodyPivot.add(clasp);
        claspGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.008 * S, 0.0025 * S, 6, 10);
        const ring = makeMesh('cat_collar_ring', ringGeo, matHardware, false);
        ring.position.set(0.012 * S, 0.018 * S, L.halfL * 0.65 + 0.076 * S);
        ring.rotation.y = Math.PI * 0.5;
        bodyPivot.add(ring);
        ringGeo.dispose();

        if (collarStyle === 'bell_ribbon') {
            const bellGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
            const bell = makeMesh('cat_collar_bell', bellGeo, matCharmGlow, false);
            bell.position.set(0.012 * S, 0.002 * S, L.halfL * 0.65 + 0.082 * S);
            bodyPivot.add(bell);
            bellGeo.dispose();

            const cBowGeo = makeBeveledExtrude(
                [[0, -0.005 * S], [0.024 * S, -0.013 * S], [0.026 * S, 0.013 * S], [0, 0.005 * S]],
                0.008 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.004 * S }
            );
            const cBowL = makeMesh('cat_collar_bow_l', cBowGeo, matCollar);
            cBowL.position.set(-0.022 * S, 0.020 * S, L.halfL * 0.65 + 0.072 * S);
            cBowL.rotation.y = -0.32;
            bodyPivot.add(cBowL);
            const cBowR = makeMesh('cat_collar_bow_r', cBowGeo, matCollar);
            cBowR.position.set(-0.022 * S, 0.020 * S, L.halfL * 0.65 + 0.072 * S);
            cBowR.rotation.y = Math.PI - 0.32;
            bodyPivot.add(cBowR);
            cBowGeo.dispose();
        } else if (collarStyle === 'moon_charm') {
            const moonPts = [
                [0.004 * S, 0.022 * S], [-0.014 * S, 0.015 * S], [-0.022 * S, 0],
                [-0.014 * S, -0.015 * S], [0.004 * S, -0.022 * S], [0.016 * S, -0.014 * S],
                [0.002 * S, -0.010 * S], [-0.006 * S, 0], [0.002 * S, 0.010 * S], [0.016 * S, 0.014 * S]
            ];
            const moonGeo = makeBeveledExtrude(moonPts, 0.007 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S });
            const moonMesh = makeMesh('cat_collar_moon', moonGeo, matCharmGlow, false);
            moonMesh.position.set(0.012 * S, -0.002 * S, L.halfL * 0.65 + 0.080 * S);
            moonMesh.rotation.z = -0.18;
            bodyPivot.add(moonMesh);
            moonGeo.dispose();
        }
    }

    const pawGeo = makeRoundedBox(0.054 * S, 0.032 * S, 0.062 * S, 0.014 * S, 2, 2.25);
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
                rTop: 0.032 * S, rJoint: 0.027 * S, rEnd: 0.023 * S,
                chubbyFlare: 0.21, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            const paw = makeMesh(`cat_paw_${prefix}${side}`, pawGeo, matPaw);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.024 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ',
        axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRes = makeSkinnedTube(
        'cat_tail',
        [
            [0, 0, 0.020 * S],
            [0, 0.036 * S, -0.052 * S],
            [0.010 * S, 0.118 * S, -0.072 * S],
            [0.018 * S, 0.176 * S, -0.036 * S]
        ],
        [0.023 * S, 0.021 * S, 0.019 * S, 0.016 * S],
        matCoat,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] }
        });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.006 * S, L.headLen * 0.40], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_pet_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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