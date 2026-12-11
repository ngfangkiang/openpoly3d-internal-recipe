// Asset: chibi_jungle_monkey | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Vinyl chibi monkey companion with peach face mask, oversized round ears, prehensile curled tail, and banana bandana charm.

export const meta = {
    id: 'chibi_jungle_monkey',
    name: 'Chibi Jungle Monkey',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['monkey', 'primate', 'pet', 'jungle', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cocoa_macaque', options: ['cocoa_macaque', 'golden_tamarin', 'snow_macaque'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.25, min: 0.22, max: 0.29, step: 0.01 },
        accessoryStyle: { type: 'select', group: 'structure', default: 'bandana_banana', options: ['bandana_banana', 'explorer_scarf', 'bare_wild'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jungle Monkey', values: { colorway: 'cocoa_macaque', accentColor: '', bodyLength: 0.25, accessoryStyle: 'bandana_banana', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Baby Marmoset', values: { colorway: 'cocoa_macaque', accentColor: '', bodyLength: 0.22, accessoryStyle: 'bare_wild', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Golden Tamarin', values: { colorway: 'golden_tamarin', accentColor: '', bodyLength: 0.29, accessoryStyle: 'bandana_banana', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Snow Monkey', values: { colorway: 'snow_macaque', accentColor: '#00E5FF', bodyLength: 0.25, accessoryStyle: 'explorer_scarf', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Tamarin', values: { colorway: 'golden_tamarin', accentColor: '#FF9E2C', bodyLength: 0.27, accessoryStyle: 'bare_wild', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tropical_banana_bunch', 'cozy_pet_bed', 'jungle_bamboo_perch', 'wooden_fruit_crate'],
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

    const colorway = pick(options.colorway, ['cocoa_macaque', 'golden_tamarin', 'snow_macaque'], 'cocoa_macaque');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.22, 0.29, 0.25);
    const accessoryStyle = pick(options.accessoryStyle, ['bandana_banana', 'explorer_scarf', 'bare_wild'], 'bandana_banana');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, accessoryStyle, nightMode, scale: S });

    const PALETTES = {
        cocoa_macaque: { coat: '#7A4B2E', coatDark: '#59341E', skin: '#F4C6A8', cloth: '#C93B4B', charm: '#F2C94C', hardware: '#D4A24C', glow: '#FF9E2C' },
        golden_tamarin: { coat: '#D9863B', coatDark: '#A85C22', skin: '#F7D2B8', cloth: '#3B8C5A', charm: '#FFE066', hardware: '#D4A24C', glow: '#FF9E2C' },
        snow_macaque: { coat: '#E8EDF2', coatDark: '#C4CFD9', skin: '#F2A99B', cloth: '#2F6FD6', charm: '#8FD3F4', hardware: '#B8C4D0', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cocoa_macaque;
    const charmGlow = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.198 * S,
        headLen: 0.202 * S,
        craniumW: 0.226 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.092 * S,
        chestRy: 0.090 * S,
        legLen: 0.102 * S,
        hipY: 0.144 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matCoat = makeMat('mat_monkey_coat', 'organic_skin', { color: pal.coat, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matCoatDark = makeMat('mat_monkey_coat_dark', 'organic_skin', { color: pal.coatDark, roughness: 0.52, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06 });
    const matSkin = makeMat('mat_monkey_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matEye = makeMat('mat_monkey_eye', 'glass_clear', { color: '#1A1D24', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_monkey_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_monkey_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTongue = makeMat('mat_monkey_tongue', 'organic_skin', { color: '#E86A7A', roughness: 0.36, metalness: 0.02 });
    const matCloth = makeMat('mat_monkey_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold' });
    const matHardware = makeMat('mat_monkey_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.85 });
    const matCharm = makeMat('mat_monkey_charm', 'emissive_core', {
        color: pal.charm, roughness: 0.28, metalness: 0.12,
        emissive: charmGlow, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: charmGlow, dayEmissiveIntensity: 0.12,
        nightEmissive: charmGlow, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cocoa_macaque;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_monkey_coat) matByName.mat_monkey_coat.color.set(p.coat);
        if (matByName.mat_monkey_coat_dark) matByName.mat_monkey_coat_dark.color.set(p.coatDark);
        if (matByName.mat_monkey_skin) matByName.mat_monkey_skin.color.set(p.skin);
        if (matByName.mat_monkey_cloth) matByName.mat_monkey_cloth.color.set(p.cloth);
        if (matByName.mat_monkey_hardware) matByName.mat_monkey_hardware.color.set(p.hardware);
        if (matByName.mat_monkey_charm) {
            matByName.mat_monkey_charm.color.set(p.charm);
            setDayEmissive(matByName.mat_monkey_charm, g, 0.12);
            setNightEmissive(matByName.mat_monkey_charm, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.95, 0.98, 0.014 * S, { dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08 });
    bodyPivot.add(markNamedPart(makeMesh('monkey_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.36, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('monkey_belly_patch', bellyGeo, matSkin);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const dorsalMarkGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.48, L.halfL * 0.44, { segZ: 10, segA: 12, spanAngleDeg: 68, thickness: 0.0026 * S, clearance: -0.0004 * S });
    bodyPivot.add(makeMesh('monkey_dorsal_saddle_mark', dorsalMarkGeo, matCoatDark));
    dorsalMarkGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.82);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    const chestTuftGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.68 });
    const chestTuft = makeMesh('monkey_chest_tuft', chestTuftGeo, matSkin);
    chestTuft.position.set(0, sFront.cy - 0.012 * S, L.halfL * 0.88);
    bodyPivot.add(chestTuft);
    chestTuftGeo.dispose();

    const rumpTuftGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.72 });
    const rumpTuft = makeMesh('monkey_rump_tuft', rumpTuftGeo, matCoatDark);
    rumpTuft.position.set(0, sRear.cy + sRear.ry * 0.56, -L.halfL * 0.72);
    bodyPivot.add(rumpTuft);
    rumpTuftGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.70], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.056 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.10, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('monkey_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const maskLobeGeo = makeSmoothBlob(0.052 * S, { wSeg: 12, hSeg: 10, amp: 0.01, scaleX: 1.05, scaleY: 1.08, scaleZ: 0.42 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const lobe = makeMesh(`monkey_face_mask_${side}`, maskLobeGeo, matSkin);
        lobe.userData.aoOccluder = false;
        snapToSurface(lobe, headMesh, { parent: headPivot, azimuthDeg: sgn * 19, elevationDeg: 2, normalOffset: -0.014 * S });
    }
    maskLobeGeo.dispose();

    const maskMuzzleGeo = makeSmoothBlob(0.058 * S, { wSeg: 12, hSeg: 10, amp: 0.01, scaleX: 1.32, scaleY: 0.88, scaleZ: 0.44 });
    const maskMuzzle = makeMesh('monkey_face_muzzle_base', maskMuzzleGeo, matSkin);
    maskMuzzle.userData.aoOccluder = false;
    snapToSurface(maskMuzzle, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -16, normalOffset: -0.014 * S });
    maskMuzzleGeo.dispose();

    const tuftMainGeo = makeTaperedTube(
        [[0, 0, 0], [0.008 * S, 0.028 * S, 0.008 * S], [0.022 * S, 0.044 * S, 0.002 * S]],
        [0.018 * S, 0.013 * S, 0.004 * S], 10, 8
    );
    const tuftMain = makeMesh('monkey_crown_tuft_1', tuftMainGeo, matCoatDark);
    tuftMain.position.set(0.004 * S, L.craniumH * 0.42, 0.018 * S);
    headPivot.add(tuftMain);
    tuftMainGeo.dispose();

    const tuftSubGeo = makeTaperedTube(
        [[0, 0, 0], [-0.010 * S, 0.022 * S, 0.006 * S], [-0.020 * S, 0.032 * S, -0.004 * S]],
        [0.013 * S, 0.009 * S, 0.003 * S], 8, 8
    );
    const tuftSub = makeMesh('monkey_crown_tuft_2', tuftSubGeo, matCoat);
    tuftSub.position.set(-0.008 * S, L.craniumH * 0.41, 0.010 * S);
    headPivot.add(tuftSub);
    tuftSubGeo.dispose();

    const rEye = 0.14 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const browGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.55, scaleY: 0.42, scaleZ: 0.40 });
    const eyeMeshes = {};
    const browMeshes = {};

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`monkey_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`monkey_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`monkey_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -2, normalOffset: -rEye * 0.16 });
        eyeMeshes[side] = eyeM;

        const browM = makeMesh(`monkey_brow_${side}`, browGeo, matCoatDark, false);
        browM.userData.aoOccluder = false;
        snapToSurface(browM, headMesh, { parent: headPivot, azimuthDeg: sgn * 24, elevationDeg: 14, normalOffset: 0.004 * S, rollDeg: sgn * -8 });
        browMeshes[side] = browM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose(); browGeo.dispose();

    const noseGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.35, scaleY: 0.78, scaleZ: 0.72 });
    const noseMesh = makeMesh('monkey_nose', noseGeo, matCoatDark, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -12, normalOffset: 0.008 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.86, scaleZ: 0.74 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`monkey_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matSkin);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 10, elevationDeg: -20, normalOffset: 0.001 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`monkey_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 39, elevationDeg: -17, normalOffset: 0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.046 * S, 0.068 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    });
    const tongueGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.05, scaleY: 0.45, scaleZ: 1.10 });
    const tongueMesh = makeMesh('monkey_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, -0.004 * S, 0.020 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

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

    const rEar = 0.044 * S;
    const earOuterGeo = makeSmoothBlob(rEar, { wSeg: 12, hSeg: 10, amp: 0.02, scaleX: 0.96, scaleY: 1.04, scaleZ: 0.46 });
    const earInnerGeo = makeSmoothBlob(rEar * 0.66, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 0.94, scaleY: 1.02, scaleZ: 0.36 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * (L.craniumW * 0.44), 0.014 * S, 0.002 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-20, 20], z: [-18, 18] }
        });
        const tiltZ = side === 'l' ? 0.18 : -0.08;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0, sgn * -0.18, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`monkey_ear_outer_${side}`, earOuterGeo, matCoat);
        earOuter.position.set(sgn * (rEar * 0.46), 0, 0);
        const earInner = makeMesh(`monkey_ear_inner_${side}`, earInnerGeo, matSkin);
        earInner.position.set(sgn * (rEar * 0.48), 0, rEar * 0.24);
        earOff.add(earOuter, earInner);
    }
    earOuterGeo.dispose(); earInnerGeo.dispose();

    if (accessoryStyle !== 'bare_wild') {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.080 * S, 0.036 * S - Math.cos(a) * 0.022 * S, L.halfL * 0.64 + Math.cos(a) * 0.072 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.015 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('monkey_neck_band', collarGeo, matCloth));
        collarGeo.dispose();

        if (accessoryStyle === 'bandana_banana') {
            const knotGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.15, scaleY: 0.90, scaleZ: 0.85 });
            const knot = makeMesh('monkey_bandana_knot', knotGeo, matCloth);
            knot.position.set(0.024 * S, 0.008 * S, L.halfL * 0.64 + 0.078 * S);
            bodyPivot.add(knot);
            knotGeo.dispose();

            const flapGeo = makeBeveledExtrude(
                [[-0.034 * S, 0], [0.034 * S, 0], [0.004 * S, -0.056 * S]],
                0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S }
            );
            const flap = makeMesh('monkey_bandana_flap', flapGeo, matCloth);
            flap.position.set(0.018 * S, 0.004 * S, L.halfL * 0.64 + 0.074 * S);
            flap.rotation.set(-0.22, 0.24, -0.14);
            bodyPivot.add(flap);
            flapGeo.dispose();

            const ringGeo = new THREE.TorusGeometry(0.008 * S, 0.0025 * S, 6, 12);
            const ring = makeMesh('monkey_charm_ring', ringGeo, matHardware);
            ring.position.set(0.026 * S, -0.008 * S, L.halfL * 0.64 + 0.088 * S);
            bodyPivot.add(ring);
            ringGeo.dispose();

            const bananaGeo = makeTaperedTube(
                [[0, 0, 0], [0.008 * S, -0.014 * S, 0.005 * S], [0.005 * S, -0.030 * S, 0.006 * S], [-0.006 * S, -0.040 * S, 0.003 * S]],
                [0.004 * S, 0.009 * S, 0.0085 * S, 0.003 * S], 10, 8
            );
            const banana = makeMesh('monkey_banana_charm', bananaGeo, matCharm, false);
            banana.position.set(0.026 * S, -0.012 * S, L.halfL * 0.64 + 0.088 * S);
            bodyPivot.add(banana);
            bananaGeo.dispose();

            const tipGeo = makeSmoothBlob(0.0045 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 1, scaleY: 1.2, scaleZ: 1 });
            const tip = makeMesh('monkey_banana_tip', tipGeo, matCoatDark, false);
            tip.position.set(0.026 * S, -0.010 * S, L.halfL * 0.64 + 0.088 * S);
            bodyPivot.add(tip);
            tipGeo.dispose();
        } else if (accessoryStyle === 'explorer_scarf') {
            const tailGeo = makeTaperedTube(
                [[0, 0, 0], [0.022 * S, -0.022 * S, 0.012 * S], [0.032 * S, -0.052 * S, 0.006 * S]],
                [0.014 * S, 0.016 * S, 0.010 * S], 8, 8, { profile: 'ribbon', aspect: 0.45 }
            );
            const scarfTail = makeMesh('monkey_scarf_flap', tailGeo, matCloth);
            scarfTail.position.set(0.028 * S, 0.008 * S, L.halfL * 0.64 + 0.072 * S);
            bodyPivot.add(scarfTail);
            tailGeo.dispose();

            const bezelGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.010 * S, 14);
            bezelGeo.rotateX(Math.PI * 0.5);
            const bezel = makeMesh('monkey_compass_bezel', bezelGeo, matHardware);
            bezel.position.set(0.012 * S, 0.002 * S, L.halfL * 0.64 + 0.084 * S);
            bodyPivot.add(bezel);
            bezelGeo.dispose();

            const coreGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
            coreGeo.scale(1, 1, 0.48);
            const core = makeMesh('monkey_compass_core', coreGeo, matCharm, false);
            core.position.set(0.012 * S, 0.002 * S, L.halfL * 0.64 + 0.090 * S);
            bodyPivot.add(core);
            coreGeo.dispose();
        }
    }

    const pawGeo = makeRoundedBox(0.054 * S, 0.030 * S, 0.064 * S, 0.013 * S, 2, 2.25);
    const thumbGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.75, scaleZ: 1.25 });
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.022 * S);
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

            const paw = makeMesh(`monkey_paw_${prefix}${side}`, pawGeo, matSkin);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.007 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            const thumb = makeMesh(`monkey_thumb_${prefix}${side}`, thumbGeo, matSkin);
            thumb.position.set(leg.endLocalPos[0] - sgn * 0.024 * S, leg.endLocalPos[1] - 0.010 * S, leg.endLocalPos[2] + 0.024 * S);
            leg.lowerBone.add(thumb);
        }
    }
    pawGeo.dispose(); thumbGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.024 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-30, 35], y: [-50, 50] }
    });
    const tailPts = [
        [0, 0, 0.028 * S],
        [0, 0.028 * S, -0.055 * S],
        [0.010 * S, 0.095 * S, -0.105 * S],
        [0.016 * S, 0.165 * S, -0.088 * S],
        [0.012 * S, 0.186 * S, -0.042 * S],
        [0.008 * S, 0.156 * S, -0.028 * S]
    ];
    const tailRadii = [0.020 * S, 0.017 * S, 0.015 * S, 0.014 * S, 0.012 * S, 0.010 * S];
    const tailRes = makeSkinnedTube('monkey_tail', tailPts, tailRadii, matCoat, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 22, radialSeg: 10
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-45, 45] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.028 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_monkey_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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