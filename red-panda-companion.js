// Asset: red_panda_companion | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Vinyl chibi red panda companion with ringed skinned tail, facial morphs, and modular forest accessories.

export const meta = {
    id: 'red_panda_companion',
    name: 'Red Panda Companion',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'red_panda', 'panda', 'kawaii', 'vinyl_chibi', 'forest'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'autumn_russet', options: ['autumn_russet', 'cinnamon_maple', 'snow_firefox'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.23, max: 0.31, step: 0.02 },
        accessoryStyle: { type: 'select', group: 'structure', default: 'bandana_leaf', options: ['bandana_leaf', 'lantern_collar', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Autumn Russet', values: { colorway: 'autumn_russet', accentColor: '', bodyLength: 0.27, accessoryStyle: 'bandana_leaf', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Cub', values: { colorway: 'cinnamon_maple', accentColor: '', bodyLength: 0.23, accessoryStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Forest Explorer', values: { colorway: 'autumn_russet', accentColor: '', bodyLength: 0.31, accessoryStyle: 'lantern_collar', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Lantern', values: { colorway: 'snow_firefox', accentColor: '#00E5FF', bodyLength: 0.27, accessoryStyle: 'lantern_collar', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Natural Maple', values: { colorway: 'cinnamon_maple', accentColor: '#FF9E2C', bodyLength: 0.29, accessoryStyle: 'none', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bamboo_snack_basket', 'cozy_pet_bed', 'mossy_forest_log', 'forest_spirit_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, makeLatheProfile,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['autumn_russet', 'cinnamon_maple', 'snow_firefox'], 'autumn_russet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.31, 0.27);
    const accessoryStyle = pick(options.accessoryStyle, ['bandana_leaf', 'lantern_collar', 'none'], 'bandana_leaf');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, accessoryStyle, nightMode, scale: S });

    const PALETTES = {
        autumn_russet: {
            coat: '#C85228',
            saddle: '#9B381B',
            darkFur: '#2E2220',
            cream: '#FFF5E4',
            cloth: '#2E7D5B',
            leaf: '#4DA84B',
            brass: '#D9A84E',
            glow: '#FF9E2C'
        },
        cinnamon_maple: {
            coat: '#D87236',
            saddle: '#AE4F22',
            darkFur: '#382824',
            cream: '#FFF7EB',
            cloth: '#C93B4B',
            leaf: '#5BB44F',
            brass: '#DFB054',
            glow: '#FF9E2C'
        },
        snow_firefox: {
            coat: '#E08A58',
            saddle: '#B85D32',
            darkFur: '#2B2830',
            cream: '#F4F8FC',
            cloth: '#2F6FD6',
            leaf: '#3FA482',
            brass: '#C8D4E0',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.autumn_russet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.205 * S,
        craniumW: 0.236 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.098 * S,
        chestRy: 0.094 * S,
        legLen: 0.105 * S,
        hipY: 0.145 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        tailLen: 0.31 * S
    });

    const matCoat = makeMat('mat_panda_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matSaddle = makeMat('mat_panda_saddle', 'organic_skin', {
        color: pal.saddle, roughness: 0.50, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.07
    });
    const matDarkFur = makeMat('mat_panda_dark_fur', 'organic_skin', {
        color: pal.darkFur, roughness: 0.52, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06
    });
    const matCream = makeMat('mat_panda_cream', 'organic_skin', {
        color: pal.cream, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matEye = makeMat('mat_panda_eye', 'glass_clear', {
        color: '#171920', roughness: 0.08, metalness: 0.10
    });
    const matCatchlight = makeMat('mat_panda_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_panda_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matTongue = makeMat('mat_panda_tongue', 'organic_skin', {
        color: '#F27D88', roughness: 0.38, metalness: 0.02
    });
    const matCloth = makeMat('mat_panda_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.76, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_panda_leather', 'wood_natural', {
        color: '#5C3A24', roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matLeaf = makeMat('mat_panda_leaf', 'organic_skin', {
        color: pal.leaf, roughness: 0.44, metalness: 0.02, aoShadowTint: 'warm_peach'
    });
    const matBrass = makeMat('mat_panda_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.85
    });
    const matGlow = makeMat('mat_panda_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.autumn_russet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_panda_coat) matByName.mat_panda_coat.color.set(p.coat);
        if (matByName.mat_panda_saddle) matByName.mat_panda_saddle.color.set(p.saddle);
        if (matByName.mat_panda_dark_fur) matByName.mat_panda_dark_fur.color.set(p.darkFur);
        if (matByName.mat_panda_cream) matByName.mat_panda_cream.color.set(p.cream);
        if (matByName.mat_panda_cloth) matByName.mat_panda_cloth.color.set(p.cloth);
        if (matByName.mat_panda_leaf) matByName.mat_panda_leaf.color.set(p.leaf);
        if (matByName.mat_panda_brass) matByName.mat_panda_brass.color.set(p.brass);
        if (matByName.mat_panda_glow) {
            matByName.mat_panda_glow.color.set(g);
            setDayEmissive(matByName.mat_panda_glow, g, 0.18);
            setNightEmissive(matByName.mat_panda_glow, g, 1.35);
        }
    });

    // ---- 1. Root & Mochi Loaf Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.0, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoMesh = markNamedPart(makeMesh('panda_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.82);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.82);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.42, L.torsoLen * 0.68, 0.007 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.88 });
    const bellyPatch = makeMesh('panda_belly_patch', bellyGeo, matDarkFur);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0.004 * S);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const dorsalGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.62, L.halfL * 0.44, {
        segZ: 10, segA: 12, spanAngleDeg: 76, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('panda_dorsal_stripe', dorsalGeo, matSaddle));
    dorsalGeo.dispose();

    const chestTuftGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.35, scaleY: 0.95, scaleZ: 0.72 });
    const chestTuftL = makeMesh('panda_chest_ruff_l', chestTuftGeo, matDarkFur);
    chestTuftL.position.set(0.026 * S, sFront.cy - 0.018 * S, L.halfL * 0.76);
    const chestTuftR = makeMesh('panda_chest_ruff_r', chestTuftGeo, matDarkFur);
    chestTuftR.position.set(-0.026 * S, sFront.cy - 0.018 * S, L.halfL * 0.76);
    bodyPivot.add(chestTuftL, chestTuftR);
    chestTuftGeo.dispose();

    // ---- 2. Embedded Neck, Kawaii Head & Red Panda Facial Markings ----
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
        cheekFullness: 0.12, snoutProtrude: 0.10, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('panda_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.138 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`panda_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`panda_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`panda_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    // Iconic red panda white eyebrow spots
    const browSpotGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.36 });
    const browMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bs = makeMesh(`panda_brow_spot_${side}`, browSpotGeo, matCream, false);
        bs.userData.aoOccluder = false;
        snapToSurface(bs, headMesh, { parent: headPivot, azimuthDeg: sgn * 22, elevationDeg: 17, normalOffset: -0.0015 * S });
        browMeshes[side] = bs;
    }
    browSpotGeo.dispose();

    // Iconic white cheek whisker masks
    const cheekMaskGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.15, scaleY: 0.82, scaleZ: 0.40 });
    const cheekMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cm = makeMesh(`panda_cheek_mask_${side}`, cheekMaskGeo, matCream, false);
        cm.userData.aoOccluder = false;
        snapToSurface(cm, headMesh, { parent: headPivot, azimuthDeg: sgn * 48, elevationDeg: -14, normalOffset: -0.005 * S });
        cheekMeshes[side] = cm;
    }
    cheekMaskGeo.dispose();

    // Dark russet tear-stripes under eyes
    const tearGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.72, scaleY: 1.45, scaleZ: 0.32 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ts = makeMesh(`panda_tear_stripe_${side}`, tearGeo, matDarkFur, false);
        ts.userData.aoOccluder = false;
        snapToSurface(ts, headMesh, { parent: headPivot, azimuthDeg: sgn * 26, elevationDeg: -19, normalOffset: -0.0018 * S });
    }
    tearGeo.dispose();

    const noseGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.28, scaleY: 0.86, scaleZ: 0.78 });
    const noseMesh = makeMesh('panda_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.021 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.20, scaleY: 0.90, scaleZ: 0.78 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`panda_muzzle_${side}`, puffGeo, matCream);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 10.5, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const chinGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.25, scaleY: 0.75, scaleZ: 0.65 });
    const chinPuff = makeMesh('panda_chin', chinGeo, matCream);
    snapToSurface(chinPuff, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -29, normalOffset: -0.005 * S });
    chinGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.32, scaleY: 0.72, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`panda_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 39, elevationDeg: -19, normalOffset: -0.0008 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.036 * S, L.headLen * 0.36], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    });
    const tongueGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.35 });
    const tongueMesh = makeMesh('panda_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, -0.004 * S, 0.022 * S);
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

    // ---- 3. Rounded White-Rimmed Ears (Hero Asymmetry) ----
    const earOuterGeo = makeBeveledExtrude(
        [[-0.038 * S, 0], [0.038 * S, 0], [0.024 * S, 0.072 * S], [0, 0.088 * S], [-0.024 * S, 0.072 * S]],
        0.022 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.016 * S }
    );
    const earInnerGeo = makeBeveledExtrude(
        [[-0.024 * S, 0.008 * S], [0.024 * S, 0.008 * S], [0.014 * S, 0.056 * S], [0, 0.068 * S], [-0.014 * S, 0.056 * S]],
        0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S }
    );
    const earBackGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.05, scaleY: 1.32, scaleZ: 0.45 });
    const earOffsets = {};

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.074 * S, 0.066 * S, 0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? 0.34 : -0.14;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.06, sgn * 0.14, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`panda_ear_rim_${side}`, earOuterGeo, matCream);
        earOuter.position.set(0, -0.014 * S, 0);
        const earInner = makeMesh(`panda_ear_inner_${side}`, earInnerGeo, matDarkFur);
        earInner.position.set(0, -0.010 * S, 0.008 * S);
        const earBack = makeMesh(`panda_ear_back_${side}`, earBackGeo, matCoat);
        earBack.position.set(0, 0.026 * S, -0.008 * S);
        earOff.add(earOuter, earInner, earBack);
        earOffsets[side] = earOff;
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();
    earBackGeo.dispose();

    // ---- 4. Modular Accessories (Structure Knob) ----
    if (accessoryStyle !== 'none') {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.086 * S,
                0.036 * S - Math.cos(a) * 0.022 * S,
                L.halfL * 0.65 + Math.cos(a) * 0.074 * S
            ]);
        }
        const collarMat = accessoryStyle === 'bandana_leaf' ? matCloth : matLeather;
        const collarGeo = makeTaperedTube(collarPts, 0.015 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('panda_collar', collarGeo, collarMat));
        collarGeo.dispose();

        if (accessoryStyle === 'bandana_leaf') {
            const bibGeo = makeBeveledExtrude(
                [[-0.044 * S, 0.012 * S], [0.044 * S, 0.012 * S], [0.008 * S, -0.056 * S]],
                0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S }
            );
            const bibMesh = makeMesh('panda_bandana_bib', bibGeo, matCloth);
            bibMesh.position.set(-0.012 * S, 0.010 * S, L.halfL * 0.65 + 0.076 * S);
            bibMesh.rotation.set(-0.18, -0.14, 0.08);
            bodyPivot.add(bibMesh);
            bibGeo.dispose();

            const knotGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.2, scaleY: 0.85, scaleZ: 0.9 });
            const knotMesh = makeMesh('panda_bandana_knot', knotGeo, matCloth);
            knotMesh.position.set(0.036 * S, 0.052 * S, L.halfL * 0.65 - 0.068 * S);
            bodyPivot.add(knotMesh);
            knotGeo.dispose();

            const tieTailGeo = makeBeveledExtrude(
                [[-0.012 * S, 0], [0.012 * S, 0], [0.018 * S, -0.046 * S], [-0.016 * S, -0.042 * S]],
                0.006 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.005 * S }
            );
            const tieTail = makeMesh('panda_bandana_tail', tieTailGeo, matCloth);
            tieTail.position.set(0.040 * S, 0.046 * S, L.halfL * 0.65 - 0.072 * S);
            tieTail.rotation.set(0.32, 0.35, -0.25);
            bodyPivot.add(tieTail);
            tieTailGeo.dispose();

            const charmRing = makeMesh('panda_charm_ring', new THREE.TorusGeometry(0.011 * S, 0.003 * S, 6, 12), matBrass, false);
            charmRing.position.set(-0.008 * S, 0.002 * S, L.halfL * 0.65 + 0.086 * S);
            bodyPivot.add(charmRing);

            const charmGem = makeMesh('panda_charm_bead', new THREE.SphereGeometry(0.014 * S, 10, 8), matGlow, false);
            charmGem.position.set(-0.008 * S, -0.014 * S, L.halfL * 0.65 + 0.088 * S);
            bodyPivot.add(charmGem);

            // Playful bamboo leaf tucked behind left ear
            const leafGeo = makeBeveledExtrude(
                [[0, 0], [0.018 * S, 0.028 * S], [0.008 * S, 0.068 * S], [-0.012 * S, 0.040 * S]],
                0.006 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.006 * S }
            );
            const leafMesh = makeMesh('panda_ear_leaf', leafGeo, matLeaf);
            leafMesh.position.set(0.016 * S, 0.018 * S, -0.010 * S);
            leafMesh.rotation.set(-0.22, -0.25, -0.45);
            earOffsets.l.add(leafMesh);
            leafGeo.dispose();
        } else if (accessoryStyle === 'lantern_collar') {
            const lanternCapGeo = makeLatheProfile(
                [[0, 0], [0.014 * S, 0], [0.018 * S, 0.007 * S], [0.010 * S, 0.014 * S], [0, 0.014 * S]],
                12
            );
            const lanternTop = makeMesh('panda_lantern_top', lanternCapGeo, matBrass, false);
            lanternTop.position.set(0.018 * S, 0.006 * S, L.halfL * 0.65 + 0.086 * S);
            const lanternBot = makeMesh('panda_lantern_bot', lanternCapGeo, matBrass, false);
            lanternBot.rotation.x = Math.PI;
            lanternBot.position.set(0.018 * S, -0.024 * S, L.halfL * 0.65 + 0.086 * S);
            bodyPivot.add(lanternTop, lanternBot);
            lanternCapGeo.dispose();

            const lanternCoreGeo = makeRoundedBox(0.024 * S, 0.026 * S, 0.024 * S, 0.008 * S, 2, 2.2);
            const lanternCore = makeMesh('panda_lantern_core', lanternCoreGeo, matGlow, false);
            lanternCore.position.set(0.018 * S, -0.009 * S, L.halfL * 0.65 + 0.086 * S);
            bodyPivot.add(lanternCore);
            lanternCoreGeo.dispose();

            // Explorer mini-pack on upper back for back_34 & top_down silhouette
            const packGeo = makeRoundedBox(0.11 * S, 0.052 * S, 0.095 * S, 0.016 * S, 2, 2.25);
            const packMesh = makeMesh('panda_explorer_pack', packGeo, matCloth);
            packMesh.position.set(0, sMid.topY + 0.012 * S, -0.018 * S);
            bodyPivot.add(packMesh);
            packGeo.dispose();

            const strapGeo = makeRoundedBox(0.118 * S, 0.018 * S, 0.024 * S, 0.005 * S, 2, 2.1);
            const strapMesh = makeMesh('panda_pack_strap', strapGeo, matLeather);
            strapMesh.position.set(0, sMid.topY + 0.032 * S, -0.018 * S);
            bodyPivot.add(strapMesh);
            strapGeo.dispose();

            const buckleGeo = makeRoundedBox(0.024 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.1);
            const buckleMesh = makeMesh('panda_pack_buckle', buckleGeo, matBrass);
            buckleMesh.position.set(0, sMid.topY + 0.022 * S, -0.068 * S);
            bodyPivot.add(buckleMesh);
            buckleGeo.dispose();

            const bedrollGeo = makeTaperedTube([[-0.058 * S, 0, 0], [0.058 * S, 0, 0]], 0.020 * S, 8, 10);
            const bedrollMesh = makeMesh('panda_pack_roll', bedrollGeo, matCream);
            bedrollMesh.position.set(0, sMid.topY + 0.036 * S, 0.028 * S);
            bodyPivot.add(bedrollMesh);
            bedrollGeo.dispose();
        }
    }

    // ---- 5. Short Stubby Dark Legs & Plush Paws ----
    const pawGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.064 * S, 0.014 * S, 2, 2.25);
    const toeGeo = makeSmoothBlob(0.011 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 0.9, scaleY: 0.85, scaleZ: 1.15 });
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.024 * S);
        legPairLens[prefix] = pairLegLen;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matDarkFur, {
                upperLen: pairLegLen * 0.55,
                lowerLen: pairLegLen * 0.45,
                rTop: 0.035 * S,
                rJoint: 0.029 * S,
                rEnd: 0.025 * S,
                chubbyFlare: 0.22,
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`panda_paw_${prefix}${side}`, pawGeo, matDarkFur);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            const toeL = makeMesh(`panda_toe_a_${prefix}${side}`, toeGeo, matCream, false);
            toeL.position.set(0.012 * S, -0.004 * S, 0.026 * S);
            const toeR = makeMesh(`panda_toe_b_${prefix}${side}`, toeGeo, matCream, false);
            toeR.position.set(-0.012 * S, -0.004 * S, 0.026 * S);
            paw.add(toeL, toeR);
        }
    }
    pawGeo.dispose();
    toeGeo.dispose();

    // ---- 6. Iconic Big Bushy Ringed Tail (Unified Skinned Chain) ----
    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.016 * S, -L.halfL * 0.78], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailPts = [
        [0, 0, 0.020 * S],
        [0, 0.012 * S, -0.080 * S],
        [0, 0.052 * S, -0.185 * S],
        [0, 0.095 * S, -0.265 * S],
        [0, 0.118 * S, -L.tailLen]
    ];
    const tailRadii = [0.032 * S, 0.048 * S, 0.054 * S, 0.046 * S, 0.026 * S];
    const tailRes = makeSkinnedTube('panda_tail', tailPts, tailRadii, matCoat, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 18, radialSeg: 12
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-22, 28], y: [-40, 40] }
        });
    }

    // Mount plush alternating cream & dark rings directly onto tail bones so they ride tail_wag cleanly
    const upVec = new THREE.Vector3(0, 1, 0);
    const ringSpecs = [
        { boneIdx: 0, frac: 0.62, rMajor: 0.043 * S, rTube: 0.012 * S, mat: matCream, name: 'panda_tail_ring_1' },
        { boneIdx: 1, frac: 0.28, rMajor: 0.049 * S, rTube: 0.013 * S, mat: matDarkFur, name: 'panda_tail_ring_2' },
        { boneIdx: 1, frac: 0.78, rMajor: 0.047 * S, rTube: 0.012 * S, mat: matCream, name: 'panda_tail_ring_3' },
        { boneIdx: 2, frac: 0.42, rMajor: 0.039 * S, rTube: 0.011 * S, mat: matDarkFur, name: 'panda_tail_ring_4' }
    ];
    for (const rs of ringSpecs) {
        const bHost = tailRes.bones[rs.boneIdx];
        if (!bHost) continue;
        const segVec = rs.boneIdx + 1 < tailRes.bones.length
            ? tailRes.bones[rs.boneIdx + 1].position.clone()
            : new THREE.Vector3(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1], tailRes.tipLocalPos[2]);
        const dir = segVec.clone().normalize();
        const ringGeo = new THREE.TorusGeometry(rs.rMajor, rs.rTube, 8, 16);
        ringGeo.rotateX(Math.PI * 0.5);
        const ringMesh = makeMesh(rs.name, ringGeo, rs.mat);
        ringMesh.position.copy(segVec).multiplyScalar(rs.frac);
        ringMesh.quaternion.setFromUnitVectors(upVec, dir);
        bHost.add(ringMesh);
        ringGeo.dispose();
    }

    const rTip = 0.028 * S;
    const tailTipGeo = makeSmoothBlob(rTip, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.15 });
    const tailTip = makeMesh('panda_tail_tip', tailTipGeo, matDarkFur);
    tailTip.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1], tailRes.tipLocalPos[2]);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.036 * S], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_panda_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_panda_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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