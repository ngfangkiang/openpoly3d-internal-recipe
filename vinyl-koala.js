// Asset: vinyl_koala | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Chibi mochi vinyl koala with oversized fluffy ears, sculpted leather nose, eucalyptus satchel, and unified skinned rig.

export const meta = {
    id: 'vinyl_koala',
    name: 'Vinyl Koala',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'koala', 'marsupial', 'australian', 'kawaii', 'vinyl_chibi'],
    region: ['oceania'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'eucalyptus_gray', options: ['eucalyptus_gray', 'outback_taupe', 'frost_cloud'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.01 },
        earFluff: { type: 'select', group: 'structure', default: 'tufted_plush', options: ['classic_round', 'tufted_plush'] },
        hasEucalyptusGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Eucalyptus Koala',
            values: { colorway: 'eucalyptus_gray', accentColor: '', bodyLength: 0.26, earFluff: 'tufted_plush', hasEucalyptusGear: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Joey Cub',
            values: { colorway: 'eucalyptus_gray', accentColor: '', bodyLength: 0.23, earFluff: 'classic_round', hasEucalyptusGear: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Plush Outback Loaf',
            values: { colorway: 'outback_taupe', accentColor: '', bodyLength: 0.30, earFluff: 'tufted_plush', hasEucalyptusGear: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Moonlit Dew Koala',
            values: { colorway: 'frost_cloud', accentColor: '#00E5FF', bodyLength: 0.27, earFluff: 'tufted_plush', hasEucalyptusGear: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Bush Koala',
            values: { colorway: 'outback_taupe', accentColor: '#FF9E2C', bodyLength: 0.28, earFluff: 'classic_round', hasEucalyptusGear: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['eucalyptus_branch_perch', 'woven_pet_basket', 'eucalyptus_leaf_bundle', 'wooden_garden_fence'],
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

    const colorway = pick(options.colorway, ['eucalyptus_gray', 'outback_taupe', 'frost_cloud'], 'eucalyptus_gray');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const earFluff = pick(options.earFluff, ['classic_round', 'tufted_plush'], 'tufted_plush');
    const hasEucalyptusGear = options.hasEucalyptusGear !== undefined ? Boolean(options.hasEucalyptusGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, earFluff, hasEucalyptusGear, nightMode, scale: S });

    const PALETTES = {
        eucalyptus_gray: {
            coat: '#8E969E', coatDark: '#6C747E', belly: '#F6F2E9', nose: '#262A30',
            collar: '#3B8C5A', leaf: '#56A846', satchel: '#9C6B3F', brass: '#D4A24C', glow: '#FF9E2C'
        },
        outback_taupe: {
            coat: '#95897E', coatDark: '#72665C', belly: '#F5EDE0', nose: '#2B231E',
            collar: '#C93B4B', leaf: '#649E4D', satchel: '#7A5230', brass: '#D4A24C', glow: '#00E5FF'
        },
        frost_cloud: {
            coat: '#C3D1DF', coatDark: '#95A7BA', belly: '#FFFFFF', nose: '#2B323D',
            collar: '#2F6FD6', leaf: '#4CC298', satchel: '#8C7A6B', brass: '#E6B84C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.eucalyptus_gray;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.205 * S,
        headLen: 0.205 * S,
        craniumW: 0.236 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.098 * S,
        chestRy: 0.095 * S,
        legLen: 0.102 * S,
        hipY: 0.144 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matCoat = makeMat('mat_koala_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matCoatDark = makeMat('mat_koala_coat_dark', 'organic_skin', {
        color: pal.coatDark, roughness: 0.52, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06
    });
    const matBelly = makeMat('mat_koala_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.50, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matNose = makeMat('mat_koala_nose', 'organic_skin', {
        color: pal.nose, roughness: 0.24, metalness: 0.06, microKind: 'leather'
    });
    const matEye = makeMat('mat_koala_eye', 'glass_clear', {
        color: '#171A20', roughness: 0.07, metalness: 0.10
    });
    const matCatchlight = makeMat('mat_koala_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_koala_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matTongue = makeMat('mat_koala_tongue', 'organic_skin', {
        color: '#F27D84', roughness: 0.42, metalness: 0.0
    });
    const matClaw = makeMat('mat_koala_claw', 'secondary_trim', {
        color: '#3A414A', roughness: 0.36, metalness: 0.08
    });
    const matCollar = makeMat('mat_koala_collar', 'cloth_accent', {
        color: pal.collar, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matLeaf = makeMat('mat_koala_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.64, metalness: 0.02
    });
    const matSatchel = makeMat('mat_koala_satchel', 'wood_natural', {
        color: pal.satchel, roughness: 0.78, metalness: 0.03, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_koala_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54
    });
    const matDewOrb = makeMat('mat_koala_dew_orb', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.eucalyptus_gray;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_koala_coat) matByName.mat_koala_coat.color.set(p.coat);
        if (matByName.mat_koala_coat_dark) matByName.mat_koala_coat_dark.color.set(p.coatDark);
        if (matByName.mat_koala_belly) matByName.mat_koala_belly.color.set(p.belly);
        if (matByName.mat_koala_nose) matByName.mat_koala_nose.color.set(p.nose);
        if (matByName.mat_koala_collar) matByName.mat_koala_collar.color.set(p.collar);
        if (matByName.mat_koala_leaf) matByName.mat_koala_leaf.color.set(p.leaf);
        if (matByName.mat_koala_satchel) matByName.mat_koala_satchel.color.set(p.satchel);
        if (matByName.mat_koala_brass) matByName.mat_koala_brass.color.set(p.brass);
        if (matByName.mat_koala_dew_orb) {
            matByName.mat_koala_dew_orb.color.set(g);
            setDayEmissive(matByName.mat_koala_dew_orb, g, 0.18);
            setNightEmissive(matByName.mat_koala_dew_orb, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.00, 0.015 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    bodyPivot.add(markNamedPart(makeMesh('koala_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('koala_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0.004 * S);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const dorsalGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.58, L.halfL * 0.44, {
        segZ: 10, segA: 12, spanAngleDeg: 112, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('koala_dorsal_fur', dorsalGeo, matCoatDark));
    dorsalGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.70], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.056 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.07, faceFlatten: 0.11
    });
    const headMesh = markNamedPart(makeMesh('koala_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, 0.058 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 28] }
    });
    const chinGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.35, scaleY: 0.65, scaleZ: 0.90 });
    const chinMesh = makeMesh('koala_chin', chinGeo, matBelly);
    chinMesh.position.set(0, -0.012 * S, 0.016 * S);
    jawPivot.add(chinMesh);
    chinGeo.dispose();

    const tongueGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.15, scaleY: 0.42, scaleZ: 1.10 });
    const tongueMesh = makeMesh('koala_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, -0.005 * S, 0.024 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const rEye = 0.135 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.95, 1.05, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const browGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.55, scaleY: 0.55, scaleZ: 0.42 });

    const eyeMeshes = {};
    const browMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`koala_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`koala_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`koala_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 30, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;

        const browM = makeMesh(`koala_brow_${side}`, browGeo, matCoatDark, false);
        browM.userData.aoOccluder = false;
        snapToSurface(browM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: 14, normalOffset: -0.002 * S, rollDeg: sgn * -8 });
        browMeshes[side] = browM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose(); browGeo.dispose();

    const rNose = 0.025 * S;
    const noseGeo = makeSmoothBlob(rNose, { wSeg: 12, hSeg: 10, amp: 0.015, scaleX: 0.94, scaleY: 1.48, scaleZ: 0.68 });
    const noseMesh = markNamedPart(makeMesh('koala_nose', noseGeo, matNose));
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -10, normalOffset: 0.002 * S });
    noseGeo.dispose();

    const noseBridgeGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.72, scaleY: 1.25, scaleZ: 0.45 });
    const noseBridge = makeMesh('koala_nose_bridge', noseBridgeGeo, matCoatDark, false);
    snapToSurface(noseBridge, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: 4, normalOffset: -0.002 * S });
    noseBridgeGeo.dispose();

    const puffGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.85, scaleZ: 0.74 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`koala_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 13, elevationDeg: -22, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.72, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`koala_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 42, elevationDeg: -16, normalOffset: -0.001 * S });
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
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const rEar = 0.062 * S;
    const earOuterGeo = makeSmoothBlob(rEar, { wSeg: 12, hSeg: 10, amp: 0.03, scaleX: 1.06, scaleY: 1.02, scaleZ: 0.42 });
    const earInnerGeo = makeSmoothBlob(rEar * 0.76, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.02, scaleY: 0.96, scaleZ: 0.34 });
    const tuftGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.25, scaleY: 0.82, scaleZ: 0.58 });

    const earHosts = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.098 * S, 0.044 * S, -0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 18], z: [-22, 22] }
        }));
        const tiltZ = side === 'l' ? -0.22 : 0.06;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.06, sgn * -0.18, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`koala_ear_outer_${side}`, earOuterGeo, matCoat);
        earOuter.position.set(sgn * 0.012 * S, 0.006 * S, 0);
        earOff.add(earOuter);

        const earInner = makeMesh(`koala_ear_inner_${side}`, earInnerGeo, matBelly);
        earInner.position.set(sgn * 0.016 * S, 0.004 * S, 0.015 * S);
        earOff.add(earInner);

        if (earFluff === 'tufted_plush') {
            const tuftTop = makeMesh(`koala_ear_tuft_top_${side}`, tuftGeo, matBelly);
            tuftTop.position.set(sgn * 0.048 * S, 0.044 * S, 0.008 * S);
            tuftTop.rotation.z = sgn * -0.45;
            earOff.add(tuftTop);

            const tuftMid = makeMesh(`koala_ear_tuft_mid_${side}`, tuftGeo, matBelly);
            tuftMid.position.set(sgn * 0.064 * S, 0.004 * S, 0.006 * S);
            tuftMid.rotation.z = sgn * -0.15;
            earOff.add(tuftMid);
        }
        earHosts[side] = earOff;
    }
    earOuterGeo.dispose(); earInnerGeo.dispose();

    if (earFluff === 'tufted_plush') {
        const crownTuftA = makeMesh('koala_crown_tuft_a', tuftGeo, matCoat);
        crownTuftA.position.set(-0.012 * S, L.craniumH * 0.45, 0.016 * S);
        crownTuftA.rotation.set(0.25, 0, 0.35);
        headPivot.add(crownTuftA);

        const crownTuftB = makeMesh('koala_crown_tuft_b', tuftGeo, matCoatDark);
        crownTuftB.position.set(0.014 * S, L.craniumH * 0.44, -0.004 * S);
        crownTuftB.rotation.set(-0.18, 0, -0.42);
        headPivot.add(crownTuftB);
    }
    tuftGeo.dispose();

    if (hasEucalyptusGear) {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.086 * S, 0.042 * S - Math.cos(a) * 0.018 * S, L.halfL * 0.64 + Math.cos(a) * 0.074 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.015 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('koala_neckerchief', collarGeo, matCollar));
        collarGeo.dispose();

        const knotGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.85 });
        const knot = makeMesh('koala_collar_knot', knotGeo, matCollar);
        knot.position.set(0.022 * S, 0.018 * S, L.halfL * 0.64 + 0.076 * S);
        bodyPivot.add(knot);
        knotGeo.dispose();

        const charmGeo = new THREE.SphereGeometry(0.017 * S, 10, 8);
        const charm = makeMesh('koala_brass_charm', charmGeo, matBrass, false);
        charm.position.set(0.024 * S, 0.002 * S, L.halfL * 0.64 + 0.088 * S);
        bodyPivot.add(charm);
        charmGeo.dispose();

        const leafPts = [[0, 0], [0.016 * S, 0.018 * S], [0.014 * S, 0.044 * S], [0, 0.060 * S], [-0.014 * S, 0.044 * S], [-0.016 * S, 0.018 * S]];
        const leafGeo = makeBeveledExtrude(leafPts, 0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.006 * S });
        const stemGeo = makeTaperedTube([[0, 0, 0], [-0.018 * S, 0.032 * S, 0.012 * S], [-0.034 * S, 0.064 * S, 0.020 * S]], [0.004 * S, 0.003 * S, 0.002 * S], 8, 6);
        const sprigStem = makeMesh('koala_eucalyptus_stem', stemGeo, matSatchel);
        sprigStem.position.set(-0.034 * S, 0.024 * S, 0.012 * S);
        earHosts.r.add(sprigStem);
        stemGeo.dispose();

        const leafOffsets = [
            { pos: [-0.044 * S, 0.052 * S, 0.022 * S], rot: [0.18, 0.25, 0.55] },
            { pos: [-0.024 * S, 0.062 * S, 0.026 * S], rot: [-0.12, -0.22, -0.38] },
            { pos: [-0.054 * S, 0.078 * S, 0.024 * S], rot: [0.10, 0.15, 0.24] }
        ];
        for (const [idx, cfg] of leafOffsets.entries()) {
            const lf = makeMesh(`koala_eucalyptus_leaf_${idx + 1}`, leafGeo, matLeaf);
            lf.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
            lf.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
            earHosts.r.add(lf);
        }
        leafGeo.dispose();

        const satchelGeo = makeRoundedBox(0.088 * S, 0.062 * S, 0.068 * S, 0.014 * S, 2, 2.35);
        const satchel = makeMesh('koala_leaf_satchel', satchelGeo, matSatchel);
        satchel.position.set(-0.008 * S, sMid.topY + 0.014 * S, -0.018 * S);
        satchel.rotation.set(-0.14, 0.06, 0.08);
        bodyPivot.add(satchel);
        satchelGeo.dispose();

        const flapGeo = makeRoundedBox(0.092 * S, 0.020 * S, 0.052 * S, 0.008 * S, 2, 2.2);
        const flap = makeMesh('koala_satchel_flap', flapGeo, matCollar);
        flap.position.set(-0.008 * S, sMid.topY + 0.038 * S, -0.026 * S);
        flap.rotation.set(-0.14, 0.06, 0.08);
        bodyPivot.add(flap);
        flapGeo.dispose();

        const strapPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            strapPts.push([Math.sin(a) * (sMid.rx + 0.005 * S), sMid.cy + Math.cos(a) * (sMid.ry + 0.005 * S), -0.018 * S]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.009 * S, 16, 6, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('koala_satchel_strap', strapGeo, matCollar));
        strapGeo.dispose();

        const buckleGeo = makeRoundedBox(0.020 * S, 0.016 * S, 0.010 * S, 0.003 * S, 2, 2.1);
        const buckle = makeMesh('koala_satchel_buckle', buckleGeo, matBrass);
        buckle.position.set(-0.008 * S, sMid.topY + 0.032 * S, -0.054 * S);
        bodyPivot.add(buckle);
        buckleGeo.dispose();

        const rOrb = 0.016 * S;
        const orbGeo = new THREE.SphereGeometry(rOrb, 10, 8);
        const dewOrb = makeMesh('koala_dew_orb', orbGeo, matDewOrb, false);
        dewOrb.position.set(0.044 * S, sMid.topY + 0.024 * S, -0.028 * S);
        bodyPivot.add(dewOrb);
        orbGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.058 * S, 0.032 * S, 0.064 * S, 0.014 * S, 2, 2.25);
    const rClaw = 0.008 * S;
    const clawGeo = makeSmoothBlob(rClaw, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 0.72, scaleY: 0.78, scaleZ: 1.55 });
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.024 * S);
        legPairLens[prefix] = pairLegLen;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.036 * S, rJoint: 0.029 * S, rEnd: 0.025 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`koala_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            for (const cIdx of [-1, 1]) {
                const claw = makeMesh(`koala_claw_${prefix}${side}_${cIdx > 0 ? 'a' : 'b'}`, clawGeo, matClaw);
                claw.position.set(cIdx * 0.013 * S, -0.005 * S, 0.028 * S);
                paw.add(claw);
            }
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose(); clawGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.012 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-20, 25], y: [-30, 30] }
    });
    const tailRes = makeSkinnedTube(
        'koala_tail',
        [[0, 0, 0], [0, 0.014 * S, -0.026 * S], [0, 0.024 * S, -0.044 * S]],
        [0.024 * S, 0.032 * S, 0.018 * S],
        matCoatDark,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-20, 25], y: [-30, 30] }
        });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.004 * S, 0.038 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_koala_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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