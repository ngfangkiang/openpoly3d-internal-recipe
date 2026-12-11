// Asset: ring_tailed_lemur | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Ring-Tailed Lemur with articulated ringed tail, facial morphs, and explorer gear.

export const meta = {
    id: 'ring_tailed_lemur',
    name: 'Ring-Tailed Lemur',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'lemur', 'ringtail', 'tropical', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ringtail_silver', options: ['ringtail_silver', 'golden_bamboo', 'midnight_aye'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.02 },
        neckGear: { type: 'select', group: 'structure', default: 'explorer_bandana', options: ['explorer_bandana', 'leaf_collar', 'none'] },
        hasBackSatchel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ringtail Explorer',
            values: { colorway: 'ringtail_silver', accentColor: '', bodyLength: 0.26, neckGear: 'explorer_bandana', hasBackSatchel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Baby Ringtail',
            values: { colorway: 'ringtail_silver', accentColor: '', bodyLength: 0.23, neckGear: 'none', hasBackSatchel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Chonky Bamboo',
            values: { colorway: 'golden_bamboo', accentColor: '', bodyLength: 0.30, neckGear: 'leaf_collar', hasBackSatchel: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Moonlit Lemur',
            values: { colorway: 'midnight_aye', accentColor: '#00E5FF', bodyLength: 0.26, neckGear: 'leaf_collar', hasBackSatchel: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wild Ringtail',
            values: { colorway: 'ringtail_silver', accentColor: '#FF9E2C', bodyLength: 0.28, neckGear: 'explorer_bandana', hasBackSatchel: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tropical_baobab_tree', 'jungle_fruit_basket', 'cozy_pet_bed', 'bamboo_garden_fence'],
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

    const colorway = pick(options.colorway, ['ringtail_silver', 'golden_bamboo', 'midnight_aye'], 'ringtail_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const neckGear = pick(options.neckGear, ['explorer_bandana', 'leaf_collar', 'none'], 'explorer_bandana');
    const hasBackSatchel = options.hasBackSatchel !== undefined ? Boolean(options.hasBackSatchel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, neckGear, hasBackSatchel, nightMode, scale: S });

    const PALETTES = {
        ringtail_silver: {
            coat: '#9AA2AC', belly: '#FAF6EE', dark: '#2A2E36', earInner: '#E5B2A8',
            bandana: '#C93B4B', leaf: '#3B8C5A', satchel: '#7A4E2D', brass: '#D4A24C',
            iris: '#E59B28', glow: '#FF9E2C'
        },
        golden_bamboo: {
            coat: '#C98A4B', belly: '#FFF6E5', dark: '#3E2B20', earInner: '#E8B69A',
            bandana: '#3B8C5A', leaf: '#56A846', satchel: '#5A3A22', brass: '#E0B454',
            iris: '#D97B29', glow: '#FF9E2C'
        },
        midnight_aye: {
            coat: '#4A5568', belly: '#E6ECF5', dark: '#1B202A', earInner: '#9B8CA6',
            bandana: '#2F6FD6', leaf: '#2E6F40', satchel: '#3A414A', brass: '#B8C4D0',
            iris: '#00E5FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ringtail_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.205 * S,
        craniumW: 0.224 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.092 * S,
        chestRy: 0.090 * S,
        legLen: 0.102 * S,
        hipY: 0.142 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matCoat = makeMat('mat_lemur_coat', 'organic_skin', { color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_lemur_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matDark = makeMat('mat_lemur_dark', 'organic_skin', { color: pal.dark, roughness: 0.44, metalness: 0.03, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06 });
    const matEarInner = makeMat('mat_lemur_ear_inner', 'organic_skin', { color: pal.earInner, roughness: 0.50, metalness: 0.02 });
    const matEye = makeMat('mat_lemur_eye', 'glass_clear', { color: '#181B22', roughness: 0.07, metalness: 0.10 });
    const matIris = makeMat('mat_lemur_iris', 'glass_clear', { color: pal.iris, roughness: 0.10, metalness: 0.12 });
    const matCatchlight = makeMat('mat_lemur_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_lemur_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matBandana = makeMat('mat_lemur_bandana', 'cloth_accent', { color: pal.bandana, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold' });
    const matLeaf = makeMat('mat_lemur_leaf', 'cloth_accent', { color: pal.leaf, roughness: 0.68, metalness: 0.04, microKind: 'cloth_fold' });
    const matSatchel = makeMat('mat_lemur_satchel', 'secondary_trim', { color: pal.satchel, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_lemur_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54 });
    const matCharm = makeMat('mat_lemur_charm', 'emissive_core', {
        color: pal.brass, roughness: 0.22, metalness: 0.52,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ringtail_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lemur_coat) matByName.mat_lemur_coat.color.set(p.coat);
        if (matByName.mat_lemur_belly) matByName.mat_lemur_belly.color.set(p.belly);
        if (matByName.mat_lemur_dark) matByName.mat_lemur_dark.color.set(p.dark);
        if (matByName.mat_lemur_ear_inner) matByName.mat_lemur_ear_inner.color.set(p.earInner);
        if (matByName.mat_lemur_iris) matByName.mat_lemur_iris.color.set(p.iris);
        if (matByName.mat_lemur_bandana) matByName.mat_lemur_bandana.color.set(p.bandana);
        if (matByName.mat_lemur_leaf) matByName.mat_lemur_leaf.color.set(p.leaf);
        if (matByName.mat_lemur_satchel) matByName.mat_lemur_satchel.color.set(p.satchel);
        if (matByName.mat_lemur_brass) matByName.mat_lemur_brass.color.set(p.brass);
        if (matByName.mat_lemur_charm) {
            matByName.mat_lemur_charm.color.set(p.brass);
            setDayEmissive(matByName.mat_lemur_charm, g, 0.16);
            setNightEmissive(matByName.mat_lemur_charm, g, 1.40);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 0.98, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('lemur_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('lemur_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const dorsalGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.58, L.halfL * 0.42, {
        segZ: 10, segA: 12, spanAngleDeg: 64, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('lemur_dorsal_stripe', dorsalGeo, matDark));
    dorsalGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.48, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.058 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.10, snoutProtrude: 0.13, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('lemur_head', headGeo, matBelly));
    headPivot.add(headMesh);
    headGeo.dispose();

    const crownGeo = makeSmoothBlob(L.craniumW * 0.46, { wSeg: 12, hSeg: 8, amp: 0.01, scaleX: 1.02, scaleY: 0.58, scaleZ: 0.92 });
    const crownCap = makeMesh('lemur_crown_cap', crownGeo, matCoat);
    crownCap.position.set(0, L.craniumH * 0.24, -0.014 * S);
    headPivot.add(crownCap);
    crownGeo.dispose();

    const rEye = 0.14 * L.craniumH;
    const maskGeo = makeSmoothBlob(rEye * 1.48, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.12, scaleY: 1.05, scaleZ: 0.24 });
    const irisGeo = new THREE.SphereGeometry(rEye * 1.04, 12, 10);
    irisGeo.scale(0.98, 1.06, 0.48);
    const eyeGeo = new THREE.SphereGeometry(rEye * 0.80, 12, 10);
    eyeGeo.scale(0.96, 1.04, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.24, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.11, 6, 6);

    const eyeMeshes = {};
    const maskMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const maskM = makeMesh(`lemur_eye_mask_${side}`, maskGeo, matDark, false);
        maskM.userData.aoOccluder = false;
        snapToSurface(maskM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.24 });
        maskMeshes[side] = maskM;

        const eyeM = makeMesh(`lemur_eye_${side}`, irisGeo, matIris, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;

        const pupilM = makeMesh(`lemur_pupil_${side}`, eyeGeo, matEye, false);
        pupilM.position.set(0, 0, rEye * 0.14);
        pupilM.userData.aoOccluder = false;
        pupilM.userData.aoReceiver = false;

        const clA = makeMesh(`lemur_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.22, rEye * 0.26, rEye * 0.46);
        const clB = makeMesh(`lemur_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.20, -rEye * 0.20, rEye * 0.46);
        eyeM.add(pupilM, clA, clB);

        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.16 });
        eyeMeshes[side] = eyeM;
    }
    maskGeo.dispose();
    irisGeo.dispose();
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.22, scaleY: 0.90, scaleZ: 0.85 });
    const noseMesh = makeMesh('lemur_nose', noseGeo, matDark, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.002 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.86, scaleZ: 0.78 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`lemur_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.32, scaleY: 0.70, scaleZ: 0.32 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`lemur_blush_${side}`, blushGeo, matBlush, false);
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
            { mesh: maskMeshes.l, partRole: 'eye_iris' },
            { mesh: maskMeshes.r, partRole: 'eye_iris' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const earGeo = makeBeveledExtrude(
        [[-0.038 * S, 0], [0.038 * S, 0], [0.028 * S, 0.072 * S], [0, 0.088 * S], [-0.028 * S, 0.072 * S]],
        0.022 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.016 * S }
    );
    const earInnerGeo = makeBeveledExtrude(
        [[-0.022 * S, 0.008 * S], [0.022 * S, 0.008 * S], [0.014 * S, 0.056 * S], [0, 0.066 * S], [-0.014 * S, 0.056 * S]],
        0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.010 * S }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.076 * S, 0.058 * S, -0.004 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? -0.44 : 0.26;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.06, sgn * 0.14, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`lemur_ear_${side}`, earGeo, matBelly);
        earMesh.position.set(0, -0.014 * S, 0);
        const earInner = makeMesh(`lemur_ear_inner_${side}`, earInnerGeo, matEarInner, false);
        earInner.position.set(0, -0.012 * S, 0.011 * S);
        earOff.add(earMesh, earInner);
    }
    earGeo.dispose();
    earInnerGeo.dispose();

    if (neckGear !== 'none') {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.080 * S,
                0.036 * S - Math.cos(a) * 0.018 * S,
                L.halfL * 0.65 + Math.cos(a) * 0.070 * S
            ]);
        }
        const collarMat = neckGear === 'leaf_collar' ? matLeaf : matBandana;
        const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('lemur_neck_collar', collarGeo, collarMat));
        collarGeo.dispose();

        if (neckGear === 'explorer_bandana') {
            const bibGeo = makeBeveledExtrude(
                [[-0.048 * S, 0], [0.048 * S, 0], [0.008 * S, -0.054 * S]],
                0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S }
            );
            const bibMesh = makeMesh('lemur_bandana_bib', bibGeo, matBandana);
            bibMesh.position.set(0.010 * S, 0.016 * S, L.halfL * 0.65 + 0.072 * S);
            bibMesh.rotation.set(-0.24, 0.14, 0.08);
            bodyPivot.add(bibMesh);
            bibGeo.dispose();

            const charmGeo = new THREE.SphereGeometry(0.017 * S, 10, 8);
            const charmMesh = makeMesh('lemur_collar_charm', charmGeo, matCharm, false);
            charmMesh.position.set(0.018 * S, 0.006 * S, L.halfL * 0.65 + 0.082 * S);
            bodyPivot.add(charmMesh);
            charmGeo.dispose();
        } else {
            const leafGeo = makeBeveledExtrude(
                [[0, 0], [0.022 * S, -0.016 * S], [0.016 * S, -0.044 * S], [0, -0.056 * S], [-0.016 * S, -0.044 * S], [-0.022 * S, -0.016 * S]],
                0.006 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.006 * S }
            );
            for (const [idx, ang] of [-0.55, 0.05, 0.60].entries()) {
                const lf = makeMesh(`lemur_collar_leaf_${idx + 1}`, leafGeo, matLeaf);
                lf.position.set(Math.sin(ang) * 0.068 * S, 0.018 * S, L.halfL * 0.65 + Math.cos(ang) * 0.074 * S);
                lf.rotation.set(-0.28, ang, -ang * 0.25);
                bodyPivot.add(lf);
            }
            leafGeo.dispose();

            const dewGeo = new THREE.OctahedronGeometry(0.016 * S, 1);
            const dewMesh = makeMesh('lemur_firefly_gem', dewGeo, matCharm, false);
            dewMesh.position.set(-0.016 * S, 0.004 * S, L.halfL * 0.65 + 0.083 * S);
            bodyPivot.add(dewMesh);
            dewGeo.dispose();
        }
    }

    if (hasBackSatchel) {
        const strapPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            const zS = -0.012 * S + Math.sin(a) * 0.028 * S;
            const sl = torsoSpec.evalAtZ(zS);
            strapPts.push([
                Math.sin(a) * (sl.rx + 0.004 * S),
                sl.cy + Math.cos(a) * (sl.ry + 0.004 * S),
                zS
            ]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.007 * S, 18, 6, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('lemur_satchel_strap', strapGeo, matSatchel));
        strapGeo.dispose();

        const bagHost = makeMesh('lemur_satchel_body', makeRoundedBox(0.044 * S, 0.052 * S, 0.062 * S, 0.010 * S, 2, 2.2), matSatchel);
        bagHost.position.set(-sMid.rx - 0.012 * S, sMid.cy + 0.006 * S, -0.018 * S);
        bagHost.rotation.set(0.06, -0.10, -0.18);
        bodyPivot.add(bagHost);

        const flapGeo = makeRoundedBox(0.048 * S, 0.022 * S, 0.066 * S, 0.007 * S, 2, 2.15);
        const flapMesh = makeMesh('lemur_satchel_flap', flapGeo, matSatchel);
        flapMesh.position.set(-0.004 * S, 0.018 * S, 0);
        bagHost.add(flapMesh);
        flapGeo.dispose();

        const buckleGeo = makeRoundedBox(0.010 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.0);
        const buckleMesh = makeMesh('lemur_satchel_buckle', buckleGeo, matBrass, false);
        buckleMesh.position.set(-0.024 * S, 0.006 * S, 0);
        bagHost.add(buckleMesh);
        buckleGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.052 * S, 0.030 * S, 0.062 * S, 0.013 * S, 2, 2.25);
    const pawTipGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.72 });
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.023 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: 0.032 * S, rJoint: 0.026 * S, rEnd: 0.022 * S, chubbyFlare: 0.20, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`lemur_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            const pawTip = makeMesh(`lemur_paw_tip_${prefix}${side}`, pawTipGeo, matDark, false);
            pawTip.position.set(0, -0.002 * S, 0.022 * S);
            paw.add(pawTip);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();
    pawTipGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.028 * S, -L.halfL * 0.82], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailPts = [
        [0, 0, 0],
        [0, 0.072 * S, -0.082 * S],
        [0, 0.185 * S, -0.078 * S],
        [0, 0.248 * S, -0.016 * S]
    ];
    const tailRadii = [0.024 * S, 0.027 * S, 0.025 * S, 0.020 * S];
    const tailRes = makeSkinnedTube('lemur_tail', tailPts, tailRadii, matBelly, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 18, radialSeg: 10
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 30], y: [-40, 40] }
        });
    }

    const zAxis = new THREE.Vector3(0, 0, 1);
    const ringBandRadii = [0.0245 * S, 0.0255 * S, 0.0220 * S];
    const ringTubeRadii = [0.0062 * S, 0.0062 * S, 0.0056 * S];
    let ringIdx = 0;
    for (let bi = 0; bi < tailRes.bones.length; bi++) {
        const bone = tailRes.bones[bi];
        const segVec = bi < tailRes.bones.length - 1
            ? tailRes.bones[bi + 1].position.clone()
            : new THREE.Vector3(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1], tailRes.tipLocalPos[2]);
        const segLen = segVec.length();
        if (segLen < 1e-4) continue;
        const dir = segVec.clone().normalize();
        const rBand = ringBandRadii[bi] || 0.022 * S;
        const rTube = ringTubeRadii[bi] || 0.0055 * S;
        const ringGeo = new THREE.TorusGeometry(rBand, rTube, 8, 12);
        for (const frac of [0.28, 0.74]) {
            ringIdx += 1;
            const ringMesh = makeMesh(`lemur_tail_ring_${ringIdx}`, ringGeo, matDark);
            ringMesh.position.copy(dir).multiplyScalar(segLen * frac);
            ringMesh.quaternion.setFromUnitVectors(zAxis, dir);
            bone.add(ringMesh);
        }
        ringGeo.dispose();
    }

    const tailTipGeo = new THREE.SphereGeometry(0.021 * S, 10, 8);
    const tailTip = makeMesh('lemur_tail_tip', tailTipGeo, matDark);
    tailTip.position.set(
        tailRes.tipLocalPos[0] * 0.94,
        tailRes.tipLocalPos[1] * 0.94,
        tailRes.tipLocalPos[2] * 0.94
    );
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.032 * S, L.headLen * 0.52], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_lemur_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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