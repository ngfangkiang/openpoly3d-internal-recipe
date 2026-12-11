// Asset: raccoon | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Kawaii vinyl chibi bandit raccoon with ringed plush tail, facial morphs & bandana/bell collar.

export const meta = {
    id: 'raccoon',
    name: 'Mochi Bandit Raccoon',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'raccoon', 'bandit', 'woodland', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_gray', options: ['classic_gray', 'cinnamon_tanuki', 'frost_bandit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.23, max: 0.31, step: 0.02 },
        collarStyle: { type: 'select', group: 'structure', default: 'bandana', options: ['bandana', 'bell_collar', 'none'] },
        hasForageLeaf: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Bandit', values: { colorway: 'classic_gray', accentColor: '', bodyLength: 0.27, collarStyle: 'bandana', hasForageLeaf: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Kit Raccoon', values: { colorway: 'classic_gray', accentColor: '', bodyLength: 0.23, collarStyle: 'none', hasForageLeaf: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Tanuki', values: { colorway: 'cinnamon_tanuki', accentColor: '', bodyLength: 0.31, collarStyle: 'bell_collar', hasForageLeaf: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Bandit', values: { colorway: 'frost_bandit', accentColor: '#00E5FF', bodyLength: 0.27, collarStyle: 'bell_collar', hasForageLeaf: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autumn Scout', values: { colorway: 'cinnamon_tanuki', accentColor: '#FF9E2C', bodyLength: 0.29, collarStyle: 'bandana', hasForageLeaf: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['camp_trash_can', 'acorn_stash_basket', 'cozy_pet_bed', 'mossy_forest_stump'],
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

    const colorway = pick(options.colorway, ['classic_gray', 'cinnamon_tanuki', 'frost_bandit'], 'classic_gray');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.31, 0.27);
    const collarStyle = pick(options.collarStyle, ['bandana', 'bell_collar', 'none'], 'bandana');
    const hasForageLeaf = options.hasForageLeaf !== undefined ? Boolean(options.hasForageLeaf) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, collarStyle, hasForageLeaf, nightMode, scale: S });

    const PALETTES = {
        classic_gray: { coat: '#8E939C', mask: '#2E333B', cream: '#F5EFE4', cloth: '#C93B4B', leaf: '#56A846', brass: '#D4A24C', glow: '#FF9E2C' },
        cinnamon_tanuki: { coat: '#B57B52', mask: '#3E2B22', cream: '#FFF4E2', cloth: '#3B8C5A', leaf: '#74B843', brass: '#E0AE4E', glow: '#FF9E2C' },
        frost_bandit: { coat: '#B8C6D6', mask: '#2B3548', cream: '#F7FAFE', cloth: '#2F6FD6', leaf: '#4FA89A', brass: '#C8D4E2', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_gray;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.208 * S,
        craniumW: 0.236 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.098 * S,
        chestRy: 0.094 * S,
        legLen: 0.104 * S,
        hipY: 0.146 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matCoat = makeMat('mat_raccoon_coat', 'organic_skin', { color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matMask = makeMat('mat_raccoon_mask', 'organic_skin', { color: pal.mask, roughness: 0.50, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06 });
    const matCream = makeMat('mat_raccoon_cream', 'organic_skin', { color: pal.cream, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matEye = makeMat('mat_raccoon_eye', 'glass_clear', { color: '#161920', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_raccoon_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_raccoon_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matCloth = makeMat('mat_raccoon_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeaf = makeMat('mat_raccoon_leaf', 'organic_skin', { color: pal.leaf, roughness: 0.44, metalness: 0.02, aoShadowTint: 'warm_peach' });
    const matBrass = makeMat('mat_raccoon_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.55 });
    const matGlow = makeMat('mat_raccoon_glow', 'emissive_core', {
        color: pal.brass, roughness: 0.18, metalness: 0.30,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_gray;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_raccoon_coat) matByName.mat_raccoon_coat.color.set(p.coat);
        if (matByName.mat_raccoon_mask) matByName.mat_raccoon_mask.color.set(p.mask);
        if (matByName.mat_raccoon_cream) matByName.mat_raccoon_cream.color.set(p.cream);
        if (matByName.mat_raccoon_cloth) matByName.mat_raccoon_cloth.color.set(p.cloth);
        if (matByName.mat_raccoon_leaf) matByName.mat_raccoon_leaf.color.set(p.leaf);
        if (matByName.mat_raccoon_brass) matByName.mat_raccoon_brass.color.set(p.brass);
        if (matByName.mat_raccoon_glow) {
            matByName.mat_raccoon_glow.color.set(p.brass);
            setDayEmissive(matByName.mat_raccoon_glow, g, 0.16);
            setNightEmissive(matByName.mat_raccoon_glow, g, 1.40);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.00, 0.015 * S, { dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08 });
    bodyPivot.add(markNamedPart(makeMesh('raccoon_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.62, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('raccoon_belly_patch', bellyGeo, matCream);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const stripeGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.56, L.halfL * 0.42, { segZ: 10, segA: 10, spanAngleDeg: 52, thickness: 0.0024 * S, clearance: -0.0004 * S });
    const stripeMesh = makeMesh('raccoon_dorsal_stripe', stripeGeo, matMask, false);
    stripeMesh.userData.aoOccluder = false;
    bodyPivot.add(stripeMesh);
    stripeGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.058 * S, 0.032 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.13, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('raccoon_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const maskPatchGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.18, scaleY: 0.82, scaleZ: 0.26 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const maskPatch = makeMesh(`raccoon_mask_${side}`, maskPatchGeo, matMask, false);
        maskPatch.userData.aoOccluder = false;
        snapToSurface(maskPatch, headMesh, { parent: headPivot, azimuthDeg: sgn * 30, elevationDeg: -2, normalOffset: -0.008 * S, rollDeg: sgn * -10 });
    }
    maskPatchGeo.dispose();

    const blazeGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.68, scaleY: 2.35, scaleZ: 0.25 });
    const blazeMesh = makeMesh('raccoon_forehead_blaze', blazeGeo, matMask, false);
    blazeMesh.userData.aoOccluder = false;
    snapToSurface(blazeMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: 14, normalOffset: -0.003 * S });
    blazeGeo.dispose();

    const browGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.62, scaleZ: 0.30 });
    const browMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const brow = makeMesh(`raccoon_brow_${side}`, browGeo, matCream, false);
        brow.userData.aoOccluder = false;
        snapToSurface(brow, headMesh, { parent: headPivot, azimuthDeg: sgn * 19, elevationDeg: 16, normalOffset: -0.002 * S, rollDeg: sgn * 12 });
        browMeshes[side] = brow;
    }
    browGeo.dispose();

    const cheekTuftGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.25, scaleY: 0.82, scaleZ: 0.58 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tuft = makeMesh(`raccoon_cheek_tuft_${side}`, cheekTuftGeo, matCream);
        snapToSurface(tuft, headMesh, { parent: headPivot, azimuthDeg: sgn * 56, elevationDeg: -16, normalOffset: -0.009 * S });
    }
    cheekTuftGeo.dispose();

    const rEye = 0.14 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`raccoon_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`raccoon_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`raccoon_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.14 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.82 });
    const noseMesh = makeMesh('raccoon_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.0015 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.86, scaleZ: 0.82 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`raccoon_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matCream);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.005 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.32, scaleY: 0.70, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`raccoon_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -19, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, 0.056 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    });
    const chinGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.05 });
    const chinMesh = makeMesh('raccoon_chin', chinGeo, matCream);
    chinMesh.position.set(0, -0.006 * S, 0.024 * S);
    jawPivot.add(chinMesh);
    chinGeo.dispose();

    const tongueGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.95, scaleY: 0.42, scaleZ: 1.15 });
    const tongueMesh = makeMesh('raccoon_tongue', tongueGeo, matBlush, false);
    tongueMesh.position.set(0, 0.001 * S, 0.030 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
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

    const earOuterGeo = makeBeveledExtrude([[-0.036 * S, 0], [0.036 * S, 0], [0.024 * S, 0.072 * S], [0, 0.088 * S], [-0.024 * S, 0.072 * S]], 0.022 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.018 * S });
    const earInnerGeo = makeBeveledExtrude([[-0.024 * S, 0.008 * S], [0.024 * S, 0.008 * S], [0.015 * S, 0.056 * S], [0, 0.068 * S], [-0.015 * S, 0.056 * S]], 0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S });
    const earPinkGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.95, scaleY: 1.35, scaleZ: 0.35 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.072 * S, 0.066 * S, 0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? 0.36 : -0.18;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.06, sgn * -0.12, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`raccoon_ear_outer_${side}`, earOuterGeo, matMask);
        earOuter.position.set(0, -0.014 * S, 0);
        const earInner = makeMesh(`raccoon_ear_inner_${side}`, earInnerGeo, matCream);
        earInner.position.set(0, -0.010 * S, 0.009 * S);
        const earPink = makeMesh(`raccoon_ear_pink_${side}`, earPinkGeo, matBlush, false);
        earPink.position.set(0, 0.022 * S, 0.015 * S);
        earOff.add(earOuter, earInner, earPink);
    }
    earOuterGeo.dispose(); earInnerGeo.dispose(); earPinkGeo.dispose();

    if (hasForageLeaf) {
        const leafGroup = makeBoneOffset(headPivot, 'forage_leaf_off', [-0.22, -0.35, -0.28], [-0.022 * S, L.craniumH * 0.45, 0.016 * S], { isPreview: false });
        const leafGeo = makeBeveledExtrude([[0, 0], [0.028 * S, 0.018 * S], [0.022 * S, 0.052 * S], [0, 0.070 * S], [-0.022 * S, 0.052 * S], [-0.028 * S, 0.018 * S]], 0.007 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.012 * S });
        const leafBlade = makeMesh('raccoon_leaf_blade', leafGeo, matLeaf);
        leafBlade.position.set(0, 0.006 * S, 0.004 * S);
        leafGroup.add(leafBlade);
        leafGeo.dispose();

        const stemGeo = makeTaperedTube([[0, -0.014 * S, -0.004 * S], [0, 0.006 * S, 0.006 * S], [0, 0.012 * S, 0.024 * S]], [0.0045 * S, 0.0038 * S, 0.0028 * S], 6, 6);
        leafGroup.add(makeMesh('raccoon_leaf_stem', stemGeo, matLeaf));
        stemGeo.dispose();

        const dewMesh = makeMesh('raccoon_leaf_dew', new THREE.SphereGeometry(0.010 * S, 10, 8), matGlow, false);
        dewMesh.position.set(-0.008 * S, 0.015 * S, 0.036 * S);
        leafGroup.add(dewMesh);
    }

    if (collarStyle === 'bandana') {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.088 * S, 0.038 * S - Math.cos(a) * 0.020 * S, L.halfL * 0.62 + Math.cos(a) * 0.076 * S]);
        }
        const bandGeo = makeTaperedTube(collarPts, 0.016 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('raccoon_bandana_band', bandGeo, matCloth));
        bandGeo.dispose();

        const bibGeo = makeBeveledExtrude([[-0.054 * S, 0], [0.054 * S, 0], [0, -0.070 * S]], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S });
        const bibMesh = makeMesh('raccoon_bandana_bib', bibGeo, matCloth);
        bibMesh.position.set(0, 0.020 * S, L.halfL * 0.62 + 0.076 * S);
        bibMesh.rotation.x = 0.24;
        bodyPivot.add(bibMesh);
        bibGeo.dispose();

        const knotMesh = makeMesh('raccoon_bandana_knot', makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.15, scaleY: 0.95, scaleZ: 0.95 }), matCloth);
        knotMesh.position.set(0.048 * S, 0.052 * S, L.halfL * 0.62 - 0.068 * S);
        bodyPivot.add(knotMesh);

        const tailFlagGeo = makeBeveledExtrude([[-0.014 * S, 0], [0.014 * S, 0], [0.009 * S, -0.048 * S], [-0.009 * S, -0.048 * S]], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S });
        for (const [idx, rotZ] of [-0.36, 0.24].entries()) {
            const flag = makeMesh(`raccoon_bandana_tail_${idx + 1}`, tailFlagGeo, matCloth);
            flag.position.set(0.052 * S + idx * 0.008 * S, 0.046 * S, L.halfL * 0.62 - 0.076 * S);
            flag.rotation.set(-0.42, 0.28, rotZ);
            bodyPivot.add(flag);
        }
        tailFlagGeo.dispose();

        const charmMesh = makeMesh('raccoon_bandana_charm', new THREE.SphereGeometry(0.014 * S, 10, 8), matGlow, false);
        charmMesh.position.set(0.010 * S, 0.002 * S, L.halfL * 0.62 + 0.088 * S);
        bodyPivot.add(charmMesh);
    } else if (collarStyle === 'bell_collar') {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.086 * S, 0.038 * S - Math.cos(a) * 0.020 * S, L.halfL * 0.64 + Math.cos(a) * 0.074 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('raccoon_collar_strap', collarGeo, matCloth));
        collarGeo.dispose();

        const rBell = 0.022 * S;
        const bellMesh = makeMesh('raccoon_collar_bell', new THREE.SphereGeometry(rBell, 12, 8), matGlow, false);
        bellMesh.position.set(0.014 * S, 0.004 * S, L.halfL * 0.64 + 0.084 * S);
        bodyPivot.add(bellMesh);

        const bellRim = makeMesh('raccoon_collar_bell_rim', new THREE.TorusGeometry(rBell * 0.96, 0.0038 * S, 6, 14), matBrass);
        bellRim.position.copy(bellMesh.position);
        bellRim.rotation.x = Math.PI * 0.5;
        bodyPivot.add(bellRim);

        const buckleMesh = makeMesh('raccoon_collar_buckle', makeRoundedBox(0.022 * S, 0.020 * S, 0.012 * S, 0.004 * S, 2), matBrass);
        buckleMesh.position.set(-0.068 * S, 0.044 * S, L.halfL * 0.64 + 0.044 * S);
        buckleMesh.rotation.y = -0.78;
        bodyPivot.add(buckleMesh);
    } else {
        const fluffGeo = makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.72 });
        const fluffMesh = makeMesh('raccoon_chest_fluff', fluffGeo, matCream);
        fluffMesh.position.set(0, 0.016 * S, L.halfL * 0.88);
        bodyPivot.add(fluffMesh);
        fluffGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.056 * S, 0.030 * S, 0.064 * S, 0.014 * S, 2, 2.25);
    const toeGeo = makeSmoothBlob(0.0095 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 0.90, scaleY: 0.85, scaleZ: 1.25 });
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.023 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.034 * S, rJoint: 0.028 * S, rEnd: 0.024 * S, chubbyFlare: 0.20, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`raccoon_paw_${prefix}${side}`, pawGeo, matMask);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            for (const [ti, tx] of [-0.016 * S, 0, 0.016 * S].entries()) {
                const toe = makeMesh(`raccoon_toe_${prefix}${side}_${ti + 1}`, toeGeo, matMask);
                toe.position.set(tx, -0.004 * S, 0.028 * S);
                paw.add(toe);
            }
        }
    }
    pawGeo.dispose();
    toeGeo.dispose();

    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);
    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.022 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailPts = [
        [0, 0, 0.020 * S],
        [0, 0.018 * S, -0.055 * S],
        [0, 0.068 * S, -0.125 * S],
        [0, 0.132 * S, -0.155 * S],
        [0, 0.175 * S, -0.130 * S]
    ];
    const tailRadii = [0.028 * S, 0.044 * S, 0.052 * S, 0.046 * S, 0.022 * S];
    const tailRes = makeSkinnedTube('raccoon_tail', tailPts, tailRadii, matCoat, { boneCount: 3, bonePrefix: 'tail', parent: tailPivot });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    const ringSpecs = [
        { boneIdx: 0, pos: [0, 0.016 * S, -0.044 * S], rotX: 0.42, rRing: 0.044 * S, rTube: 0.012 * S },
        { boneIdx: 1, pos: [0, 0.024 * S, -0.028 * S], rotX: 0.72, rRing: 0.051 * S, rTube: 0.013 * S },
        { boneIdx: 2, pos: [0, 0.026 * S, -0.012 * S], rotX: 1.05, rRing: 0.045 * S, rTube: 0.012 * S }
    ];
    for (const [idx, rs] of ringSpecs.entries()) {
        const hostBone = tailRes.bones[rs.boneIdx];
        if (!hostBone) continue;
        const ringGeo = new THREE.TorusGeometry(rs.rRing, rs.rTube, 8, 16);
        const ringMesh = makeMesh(`raccoon_tail_ring_${idx + 1}`, ringGeo, matMask);
        ringMesh.position.set(rs.pos[0], rs.pos[1], rs.pos[2]);
        ringMesh.rotation.x = rs.rotX;
        hostBone.add(ringMesh);
        ringGeo.dispose();
    }
    const tipGeo = makeSmoothBlob(0.029 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0 });
    const tipMesh = makeMesh('raccoon_tail_tip', tipGeo, matMask);
    tipMesh.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1] - 0.008 * S, tailRes.tipLocalPos[2] - 0.004 * S);
    tailRes.tipBone.add(tipMesh);
    tipGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.044 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_raccoon_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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