// Asset: mochi_rabbit | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Chibi vinyl lop/upright rabbit with synced facial morphs, skinned cottontail & limbs.
// Strict 1:1 physical layout, zeroed rest pose, unified skeleton, 4-view countershading.

export const meta = {
    id: 'mochi_rabbit',
    name: 'Mochi Rabbit',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'rabbit', 'bunny', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'snow_mochi', options: ['snow_mochi', 'cinnamon_dutch', 'lavender_lop'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.02 },
        earStyle: { type: 'select', group: 'structure', default: 'half_lop', options: ['upright', 'half_lop', 'full_lop'] },
        hasRibbonBell: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mochi Rabbit', values: { colorway: 'snow_mochi', accentColor: '', bodyLength: 0.26, earStyle: 'half_lop', hasRibbonBell: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Bunny', values: { colorway: 'snow_mochi', accentColor: '', bodyLength: 0.23, earStyle: 'upright', hasRibbonBell: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Lop', values: { colorway: 'cinnamon_dutch', accentColor: '', bodyLength: 0.30, earStyle: 'full_lop', hasRibbonBell: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Bunny', values: { colorway: 'lavender_lop', accentColor: '#00E5FF', bodyLength: 0.26, earStyle: 'upright', hasRibbonBell: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Meadow Dutch', values: { colorway: 'cinnamon_dutch', accentColor: '#FF9E2C', bodyLength: 0.28, earStyle: 'full_lop', hasRibbonBell: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carrot_basket_prop', 'cozy_pet_bed', 'meadow_clover_patch', 'wooden_garden_fence'],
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

    const colorway = pick(options.colorway, ['snow_mochi', 'cinnamon_dutch', 'lavender_lop'], 'snow_mochi');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const earStyle = pick(options.earStyle, ['upright', 'half_lop', 'full_lop'], 'half_lop');
    const hasRibbonBell = options.hasRibbonBell !== undefined ? Boolean(options.hasRibbonBell) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, earStyle, hasRibbonBell, nightMode, scale: S });

    const PALETTES = {
        snow_mochi: { coat: '#F6F1EA', belly: '#FFFFFF', marking: '#E8D8C8', pink: '#F6A5B0', ribbon: '#C93B4B', bell: '#E6B84C', glow: '#FF9E2C' },
        cinnamon_dutch: { coat: '#C88558', belly: '#FFF6E5', marking: '#8C5232', pink: '#F29A9E', ribbon: '#3B8C5A', bell: '#D4A24C', glow: '#FF9E2C' },
        lavender_lop: { coat: '#CFC3DC', belly: '#FAF6FF', marking: '#9D8EB8', pink: '#F5A3C0', ribbon: '#2F6FD6', bell: '#E8C468', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.snow_mochi;
    const bellHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.202 * S,
        craniumW: 0.228 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.096 * S,
        chestRy: 0.094 * S,
        legLen: 0.098 * S,
        hipY: 0.140 * S,
        frontZ: bodyLength * 0.28 * S,
        rearZ: -bodyLength * 0.28 * S,
        earH: 0.150 * S
    });

    const matCoat = makeMat('mat_rabbit_coat', 'organic_skin', { color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_rabbit_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matMarking = makeMat('mat_rabbit_marking', 'organic_skin', { color: pal.marking, roughness: 0.50, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matPink = makeMat('mat_rabbit_pink', 'organic_skin', { color: pal.pink, roughness: 0.44, metalness: 0.02, aoShadowTint: 'warm_peach' });
    const matBlush = makeMat('mat_rabbit_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTooth = makeMat('mat_rabbit_tooth', 'organic_skin', { color: '#FFFDF8', roughness: 0.24, metalness: 0.02 });
    const matEye = makeMat('mat_rabbit_eye', 'glass_clear', { color: '#1A1D24', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_rabbit_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matRibbon = makeMat('mat_rabbit_ribbon', 'cloth_accent', { color: pal.ribbon, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_rabbit_metal', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.54 });
    const matBell = makeMat('mat_rabbit_bell', 'emissive_core', {
        color: pal.bell, roughness: 0.22, metalness: 0.54,
        emissive: bellHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: bellHex, dayEmissiveIntensity: 0.14, nightEmissive: bellHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.snow_mochi;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rabbit_coat) matByName.mat_rabbit_coat.color.set(p.coat);
        if (matByName.mat_rabbit_belly) matByName.mat_rabbit_belly.color.set(p.belly);
        if (matByName.mat_rabbit_marking) matByName.mat_rabbit_marking.color.set(p.marking);
        if (matByName.mat_rabbit_pink) matByName.mat_rabbit_pink.color.set(p.pink);
        if (matByName.mat_rabbit_ribbon) matByName.mat_rabbit_ribbon.color.set(p.ribbon);
        if (matByName.mat_rabbit_bell) {
            matByName.mat_rabbit_bell.color.set(p.bell);
            setDayEmissive(matByName.mat_rabbit_bell, g, 0.14);
            setNightEmissive(matByName.mat_rabbit_bell, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));
    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.02, 0.015 * S, { dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08 });
    bodyPivot.add(markNamedPart(makeMesh('rabbit_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.85 });
    const bellyPatch = makeMesh('rabbit_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const saddleMarkGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.52, L.halfL * 0.24, {
        segZ: 10, segA: 14, spanAngleDeg: 118, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('rabbit_dorsal_marking', saddleMarkGeo, matMarking));
    saddleMarkGeo.dispose();

    const ruffGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.25, scaleY: 0.86, scaleZ: 0.72 });
    const chestRuff = makeMesh('rabbit_chest_ruff', ruffGeo, matBelly);
    chestRuff.position.set(0, sFront.cy - 0.008 * S, L.halfL * 0.82);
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
        cheekFullness: 0.12, snoutProtrude: 0.07, faceFlatten: 0.11
    });
    const headMesh = markNamedPart(makeMesh('rabbit_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const tuftGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.25, scaleY: 0.82, scaleZ: 1.15 });
    const crownTuft = makeMesh('rabbit_forehead_tuft', tuftGeo, matBelly);
    snapToSurface(crownTuft, headMesh, { parent: headPivot, azimuthDeg: 10, elevationDeg: 68, normalOffset: -0.004 * S });
    tuftGeo.dispose();

    const rEye = 0.142 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`rabbit_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`rabbit_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`rabbit_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 29, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.32, scaleY: 0.80, scaleZ: 0.72 });
    const noseMesh = makeMesh('rabbit_nose', noseGeo, matPink, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -12, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.90, scaleZ: 0.76 });
    const muzzleMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`rabbit_muzzle_${side}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
        muzzleMeshes[side] = puff;
    }
    puffGeo.dispose();

    const toothGeo = makeRoundedBox(0.009 * S, 0.012 * S, 0.006 * S, 0.0025 * S, 1, 2.2);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tooth = makeMesh(`rabbit_tooth_${side}`, toothGeo, matTooth, false);
        snapToSurface(tooth, headMesh, { parent: headPivot, azimuthDeg: sgn * 3.5, elevationDeg: -26, normalOffset: -0.002 * S });
    }
    toothGeo.dispose();

    const blushGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.36, scaleY: 0.72, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`rabbit_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, 0.046 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    });
    const tongueGeo = makeSmoothBlob(0.011 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.25 });
    const tongueMesh = makeMesh('rabbit_tongue', tongueGeo, matPink, false);
    tongueMesh.position.set(0, -0.004 * S, 0.022 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: muzzleMeshes.l, partRole: 'lip_upper' },
            { mesh: muzzleMeshes.r, partRole: 'lip_upper' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const earOuterPts = [
        [-0.016 * S, 0], [0.016 * S, 0],
        [0.032 * S, L.earH * 0.42], [0.026 * S, L.earH * 0.84],
        [0, L.earH],
        [-0.026 * S, L.earH * 0.84], [-0.032 * S, L.earH * 0.42]
    ];
    const earInnerPts = [
        [-0.009 * S, L.earH * 0.14], [0.009 * S, L.earH * 0.14],
        [0.017 * S, L.earH * 0.46], [0.013 * S, L.earH * 0.78],
        [0, L.earH * 0.88],
        [-0.013 * S, L.earH * 0.78], [-0.017 * S, L.earH * 0.46]
    ];
    const earOuterGeo = makeBeveledExtrude(earOuterPts, 0.020 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.016 * S });
    const earInnerGeo = makeBeveledExtrude(earInnerPts, 0.007 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.009 * S });
    const earBaseGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.05, scaleY: 0.85, scaleZ: 0.95 });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.064 * S, 0.074 * S, -0.014 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-22, 22], z: [-28, 28] }
        }));
        let tiltZ = sgn * -0.14;
        let tiltX = -0.04;
        if (earStyle === 'upright') {
            tiltZ = side === 'l' ? -0.14 : 0.30;
            tiltX = side === 'l' ? -0.05 : 0.06;
        } else if (earStyle === 'half_lop') {
            tiltZ = side === 'l' ? -0.16 : 1.85;
            tiltX = side === 'l' ? -0.05 : 0.14;
        } else {
            tiltZ = side === 'l' ? -2.42 : 2.30;
            tiltX = side === 'l' ? 0.12 : 0.16;
        }
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [tiltX, sgn * 0.12, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`rabbit_ear_outer_${side}`, earOuterGeo, matCoat);
        earOuter.position.set(0, -0.014 * S, 0);
        const earInner = makeMesh(`rabbit_ear_inner_${side}`, earInnerGeo, matPink, false);
        earInner.position.set(0, -0.014 * S, 0.009 * S);
        const earBase = makeMesh(`rabbit_ear_base_${side}`, earBaseGeo, matCoat);
        earBase.position.set(0, -0.008 * S, 0);
        earOff.add(earOuter, earInner, earBase);
    }
    earOuterGeo.dispose(); earInnerGeo.dispose(); earBaseGeo.dispose();

    if (hasRibbonBell) {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.084 * S, 0.036 * S - Math.cos(a) * 0.020 * S, L.halfL * 0.64 + Math.cos(a) * 0.074 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('rabbit_collar', collarGeo, matRibbon));
        collarGeo.dispose();

        const bowLoopGeo = makeBeveledExtrude([[0, -0.008 * S], [0.032 * S, -0.018 * S], [0.034 * S, 0.018 * S], [0, 0.008 * S]], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.007 * S });
        const bowTailGeo = makeBeveledExtrude([[-0.008 * S, 0], [0.008 * S, 0], [0.012 * S, -0.034 * S], [-0.012 * S, -0.034 * S]], 0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S });
        const bowCenter = [0.022 * S, 0.014 * S, L.halfL * 0.64 + 0.080 * S];
        const bowKnot = makeMesh('rabbit_bow_knot', makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matRibbon);
        bowKnot.position.set(bowCenter[0], bowCenter[1], bowCenter[2]);
        bodyPivot.add(bowKnot);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const loop = makeMesh(`rabbit_bow_${side}`, bowLoopGeo, matRibbon);
            loop.position.set(bowCenter[0], bowCenter[1], bowCenter[2] - 0.002 * S);
            loop.rotation.set(0.08, side === 'l' ? -0.22 : Math.PI + 0.22, sgn * 0.14);
            bodyPivot.add(loop);

            const bTail = makeMesh(`rabbit_bow_tail_${side}`, bowTailGeo, matRibbon);
            bTail.position.set(bowCenter[0] + sgn * 0.008 * S, bowCenter[1] - 0.004 * S, bowCenter[2] - 0.004 * S);
            bTail.rotation.set(-0.18, 0, sgn * 0.28);
            bodyPivot.add(bTail);
        }
        bowLoopGeo.dispose(); bowTailGeo.dispose();

        const rBell = 0.019 * S;
        const bellRing = makeMesh('rabbit_bell_ring', new THREE.TorusGeometry(0.007 * S, 0.0022 * S, 6, 10), matMetal, false);
        bellRing.position.set(bowCenter[0], bowCenter[1] - 0.012 * S, bowCenter[2] + 0.004 * S);
        bodyPivot.add(bellRing);

        const bellMesh = makeMesh('rabbit_collar_bell', new THREE.SphereGeometry(rBell, 10, 8), matBell, false);
        bellMesh.position.set(bowCenter[0], bowCenter[1] - 0.026 * S, bowCenter[2] + 0.006 * S);
        bodyPivot.add(bellMesh);
    }

    const frontPawGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.058 * S, 0.014 * S, 2, 2.25);
    const rearPawGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.078 * S, 0.014 * S, 2, 2.25);
    const pawToeGeo = makeSmoothBlob(0.011 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.1 });
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.024 * S);
        legPairLens[prefix] = pairLegLen;
        const isRear = prefix === 'r';
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: (isRear ? 0.038 : 0.033) * S, rJoint: (isRear ? 0.031 : 0.027) * S, rEnd: 0.024 * S,
                chubbyFlare: isRear ? 0.24 : 0.18, isLeg: true,
                origin: [sgn * (sLeg.rx * (isRear ? 0.66 : 0.60)), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`rabbit_paw_${prefix}${side}`, isRear ? rearPawGeo : frontPawGeo, matBelly);
            const pawFwd = isRear ? 0.018 * S : 0.010 * S;
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + pawFwd);
            leg.lowerBone.add(paw);

            const toeTip = makeMesh(`rabbit_paw_tip_${prefix}${side}`, pawToeGeo, matPink, false);
            toeTip.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.012 * S, leg.endLocalPos[2] + pawFwd + (isRear ? 0.032 : 0.022) * S);
            leg.lowerBone.add(toeTip);
        }
    }
    frontPawGeo.dispose(); rearPawGeo.dispose(); pawToeGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.018 * S, -L.halfL * 0.82], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] }
    }));
    const tailRes = makeSkinnedTube(
        'rabbit_tail',
        [[0, 0, 0.022 * S], [0, 0.018 * S, -0.026 * S], [0, 0.034 * S, -0.062 * S]],
        [0.026 * S, 0.044 * S, 0.022 * S],
        matBelly,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-35, 35] } });
    }
    const puffTailGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 1.05, scaleZ: 0.95 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sidePuff = makeMesh(`rabbit_tail_puff_${side}`, puffTailGeo, matBelly);
        sidePuff.position.set(sgn * 0.022 * S, 0.008 * S, -0.006 * S);
        tailRes.bones[1].add(sidePuff);
    }
    puffTailGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.004 * S, 0.048 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_rabbit_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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