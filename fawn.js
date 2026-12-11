// Asset: fawn | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 2A pet_companion | Rig: quadruped_creature | Vinyl Chibi Woodland Fawn
// Features: Synced facial morphs, flush fawn spots, articulated ears/jaw/tail, optional woodland collar & velvet antlers

export const meta = {
    id: 'fawn',
    name: 'Woodland Fawn',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'fawn', 'deer', 'woodland', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_fawn', options: ['meadow_fawn', 'autumn_russet', 'snow_fawn'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.01 },
        antlerStyle: { type: 'select', group: 'structure', default: 'velvet_buds', options: ['none', 'velvet_buds', 'sprout_antlers'] },
        hasWoodlandCollar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Meadow Fawn',
            values: { colorway: 'meadow_fawn', accentColor: '', bodyLength: 0.26, antlerStyle: 'velvet_buds', hasWoodlandCollar: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tiny Bambi',
            values: { colorway: 'meadow_fawn', accentColor: '', bodyLength: 0.23, antlerStyle: 'none', hasWoodlandCollar: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Autumn Prince',
            values: { colorway: 'autumn_russet', accentColor: '', bodyLength: 0.30, antlerStyle: 'sprout_antlers', hasWoodlandCollar: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Moonlit Fawn',
            values: { colorway: 'snow_fawn', accentColor: '#00E5FF', bodyLength: 0.27, antlerStyle: 'velvet_buds', hasWoodlandCollar: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wild Sprout',
            values: { colorway: 'autumn_russet', accentColor: '#FF9E2C', bodyLength: 0.28, antlerStyle: 'sprout_antlers', hasWoodlandCollar: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['woodland_stag_mount', 'mossy_forest_stump', 'forest_mushroom_cluster', 'wooden_garden_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, makeSkinnedLimb, makeSkinnedTube,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
        makeLatheProfile, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_fawn', 'autumn_russet', 'snow_fawn'], 'meadow_fawn');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const antlerStyle = pick(options.antlerStyle, ['none', 'velvet_buds', 'sprout_antlers'], 'velvet_buds');
    const hasWoodlandCollar = options.hasWoodlandCollar !== undefined ? Boolean(options.hasWoodlandCollar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, antlerStyle, hasWoodlandCollar, nightMode, scale: S });

    const PALETTES = {
        meadow_fawn: {
            coat: '#C98952',
            dorsal: '#9E6234',
            belly: '#FFF5E4',
            earInner: '#F4C2B8',
            hoof: '#4A3930',
            antler: '#8A6345',
            collar: '#3B8C5A',
            leaf: '#56A846',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        autumn_russet: {
            coat: '#B66038',
            dorsal: '#7F3B20',
            belly: '#FCECD6',
            earInner: '#F0B6A8',
            hoof: '#3E2E27',
            antler: '#6E4A32',
            collar: '#C93B4B',
            leaf: '#D97B29',
            brass: '#E0AE52',
            glow: '#FF9E2C'
        },
        snow_fawn: {
            coat: '#E4ECF4',
            dorsal: '#B9CADB',
            belly: '#FFFFFF',
            earInner: '#F7CDD4',
            hoof: '#4C5663',
            antler: '#A9B7C6',
            collar: '#2F6FD6',
            leaf: '#5EA8DC',
            brass: '#C8D4E0',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_fawn;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.21 * S,
        craniumW: 0.228 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.092 * S,
        chestRy: 0.090 * S,
        legLen: 0.105 * S,
        hipY: 0.148 * S,
        hoofH: 0.026 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matCoat = makeMat('mat_fawn_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matDorsal = makeMat('mat_fawn_dorsal', 'organic_skin', {
        color: pal.dorsal, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matBelly = makeMat('mat_fawn_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matEarInner = makeMat('mat_fawn_ear_inner', 'organic_skin', {
        color: pal.earInner, roughness: 0.50, metalness: 0.0
    });
    const matHoof = makeMat('mat_fawn_hoof', 'secondary_trim', {
        color: pal.hoof, roughness: 0.68, metalness: 0.04, microKind: 'horn_bone'
    });
    const matAntler = makeMat('mat_fawn_antler', 'wood_natural', {
        color: pal.antler, roughness: 0.72, metalness: 0.03, microKind: 'horn_bone'
    });
    const matEye = makeMat('mat_fawn_eye', 'glass_clear', {
        color: '#191C22', roughness: 0.07, metalness: 0.10
    });
    const matCatchlight = makeMat('mat_fawn_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_fawn_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matCollar = makeMat('mat_fawn_collar', 'cloth_accent', {
        color: pal.collar, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeaf = makeMat('mat_fawn_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.72, metalness: 0.02
    });
    const matBrass = makeMat('mat_fawn_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54
    });
    const matCharm = makeMat('mat_fawn_charm', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_fawn;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fawn_coat) matByName.mat_fawn_coat.color.set(p.coat);
        if (matByName.mat_fawn_dorsal) matByName.mat_fawn_dorsal.color.set(p.dorsal);
        if (matByName.mat_fawn_belly) matByName.mat_fawn_belly.color.set(p.belly);
        if (matByName.mat_fawn_ear_inner) matByName.mat_fawn_ear_inner.color.set(p.earInner);
        if (matByName.mat_fawn_hoof) matByName.mat_fawn_hoof.color.set(p.hoof);
        if (matByName.mat_fawn_antler) matByName.mat_fawn_antler.color.set(p.antler);
        if (matByName.mat_fawn_collar) matByName.mat_fawn_collar.color.set(p.collar);
        if (matByName.mat_fawn_leaf) matByName.mat_fawn_leaf.color.set(p.leaf);
        if (matByName.mat_fawn_brass) matByName.mat_fawn_brass.color.set(p.brass);
        if (matByName.mat_fawn_charm) {
            matByName.mat_fawn_charm.color.set(g);
            setDayEmissive(matByName.mat_fawn_charm, g, 0.18);
            setNightEmissive(matByName.mat_fawn_charm, g, 1.4);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.95, 0.99, 0.015 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('fawn_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.85 });
    const bellyPatch = makeMesh('fawn_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const chestFluffGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.08, scaleY: 1.05, scaleZ: 0.72, seed: 11 });
    const chestFluff = makeMesh('fawn_chest_fluff', chestFluffGeo, matBelly);
    chestFluff.position.set(0, sFront.cy - 0.012 * S, L.halfL * 0.86);
    bodyPivot.add(chestFluff);
    chestFluffGeo.dispose();

    const dorsalGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.64, L.halfL * 0.50, {
        segZ: 10, segA: 8, spanAngleDeg: 32, thickness: 0.0022 * S, clearance: -0.0004 * S
    });
    const dorsalStripe = makeMesh('fawn_dorsal_stripe', dorsalGeo, matDorsal);
    dorsalStripe.userData.aoOccluder = false;
    bodyPivot.add(dorsalStripe);
    dorsalGeo.dispose();

    const spotCoords = [
        [L.halfL * 0.34, 0.52, 1.05],
        [L.halfL * 0.34, -0.52, 1.05],
        [L.halfL * 0.04, 0.78, 1.15],
        [L.halfL * 0.04, -0.78, 1.15],
        [-L.halfL * 0.24, 0.56, 1.0],
        [-L.halfL * 0.24, -0.56, 1.0],
        [-L.halfL * 0.46, 0.84, 0.88],
        [-L.halfL * 0.46, -0.84, 0.88]
    ];
    const spotGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.92, scaleY: 1.18, scaleZ: 0.14 });
    spotCoords.forEach(([zPos, angRad, sc], idx) => {
        const frame = torsoSpec.evalSurfaceFrameAt(zPos, angRad, -0.0006 * S);
        const spot = makeMesh(`fawn_spot_${idx + 1}`, spotGeo, matBelly, false);
        spot.userData.aoOccluder = false;
        spot.scale.set(sc, sc, 1.0);
        spot.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
        spot.lookAt(
            frame.pos[0] + frame.normal[0],
            frame.pos[1] + frame.normal[1],
            frame.pos[2] + frame.normal[2]
        );
        bodyPivot.add(spot);
    });
    spotGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.064 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true,
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        cheekFullness: 0.10,
        snoutProtrude: 0.13,
        faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('fawn_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.142 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.08, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`fawn_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`fawn_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`fawn_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const browGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.30 });
    const browMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const brow = makeMesh(`fawn_brow_${side}`, browGeo, matBelly, false);
        brow.userData.aoOccluder = false;
        snapToSurface(brow, headMesh, { parent: headPivot, azimuthDeg: sgn * 24, elevationDeg: 18, normalOffset: -0.001 * S });
        browMeshes[side] = brow;
    }
    browGeo.dispose();

    const noseGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.22, scaleY: 0.85, scaleZ: 0.80 });
    const noseMesh = makeMesh('fawn_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.86, scaleZ: 0.78 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`fawn_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.005 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.70, scaleZ: 0.32 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`fawn_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 40, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, L.headLen * 0.36], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    });
    const tongueGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.05, scaleY: 0.45, scaleZ: 1.2 });
    const tongueMesh = makeMesh('fawn_tongue', tongueGeo, matBlush, false);
    tongueMesh.position.set(0, -0.004 * S, 0.012 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH,
        isPet: true,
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

    const earOuterGeo = makeBeveledExtrude(
        [[-0.032 * S, 0], [-0.040 * S, 0.045 * S], [0, 0.106 * S], [0.040 * S, 0.045 * S], [0.032 * S, 0]],
        0.022 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.016 * S }
    );
    const earInnerGeo = makeBeveledExtrude(
        [[-0.018 * S, 0.010 * S], [-0.024 * S, 0.044 * S], [0, 0.082 * S], [0.024 * S, 0.044 * S], [0.018 * S, 0.010 * S]],
        0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.072 * S, 0.064 * S, 0.004 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-28, 28] }
        });
        const tiltZ = side === 'l' ? 0.56 : -0.38;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.10, sgn * 0.18, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`fawn_ear_${side}`, earOuterGeo, matCoat);
        earOuter.position.set(0, -0.014 * S, 0);
        earOff.add(earOuter);
        const earInner = makeMesh(`fawn_ear_inner_${side}`, earInnerGeo, matEarInner, false);
        earInner.position.set(0, -0.012 * S, 0.010 * S);
        earOff.add(earInner);
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    if (antlerStyle === 'velvet_buds') {
        const budGeo = makeLatheProfile([
            [0, 0],
            [0.014 * S, 0],
            [0.013 * S, 0.016 * S],
            [0.010 * S, 0.030 * S],
            [0, 0.035 * S]
        ], 10);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bud = makeMesh(`fawn_antler_bud_${side}`, budGeo, matAntler);
            bud.position.set(sgn * 0.034 * S, 0.074 * S, 0.012 * S);
            bud.rotation.set(-0.14, 0, -sgn * 0.22);
            headPivot.add(bud);
        }
        budGeo.dispose();
    } else if (antlerStyle === 'sprout_antlers') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const mainGeo = makeTaperedTube(
                [[0, 0, 0], [sgn * 0.016 * S, 0.036 * S, -0.004 * S], [sgn * 0.032 * S, 0.074 * S, 0.008 * S]],
                [0.012 * S, 0.009 * S, 0.005 * S], 10, 8
            );
            const mainM = makeMesh(`fawn_antler_main_${side}`, mainGeo, matAntler);
            mainM.position.set(sgn * 0.034 * S, 0.070 * S, 0.010 * S);
            headPivot.add(mainM);
            mainGeo.dispose();

            const tineGeo = makeTaperedTube(
                [[sgn * 0.014 * S, 0.032 * S, -0.002 * S], [sgn * 0.022 * S, 0.050 * S, 0.022 * S]],
                [0.0075 * S, 0.0042 * S], 6, 8
            );
            const tineM = makeMesh(`fawn_antler_tine_${side}`, tineGeo, matAntler);
            tineM.position.set(sgn * 0.034 * S, 0.070 * S, 0.010 * S);
            headPivot.add(tineM);
            tineGeo.dispose();
        }
    }

    if (hasWoodlandCollar) {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.080 * S,
                0.038 * S - Math.cos(a) * 0.022 * S,
                L.halfL * 0.65 + Math.cos(a) * 0.070 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('fawn_collar_band', collarGeo, matCollar));
        collarGeo.dispose();

        const leafGeo = makeBeveledExtrude(
            [[0, 0], [-0.016 * S, 0.018 * S], [0, 0.040 * S], [0.016 * S, 0.018 * S]],
            0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.006 * S }
        );
        const leafL = makeMesh('fawn_collar_leaf_l', leafGeo, matLeaf);
        leafL.position.set(0.028 * S, 0.016 * S, L.halfL * 0.65 + 0.076 * S);
        leafL.rotation.set(0.45, 0.35, -0.68);
        bodyPivot.add(leafL);

        const leafR = makeMesh('fawn_collar_leaf_r', leafGeo, matLeaf);
        leafR.position.set(0.004 * S, 0.018 * S, L.halfL * 0.65 + 0.078 * S);
        leafR.rotation.set(0.55, -0.25, 0.52);
        bodyPivot.add(leafR);
        leafGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0],
            [0.015 * S, 0],
            [0.016 * S, 0.008 * S],
            [0.008 * S, 0.014 * S],
            [0, 0.016 * S]
        ], 10);
        const capM = makeMesh('fawn_collar_cap', capGeo, matBrass);
        capM.position.set(0.016 * S, 0.010 * S, L.halfL * 0.65 + 0.082 * S);
        bodyPivot.add(capM);
        capGeo.dispose();

        const charmGeo = makeLatheProfile([
            [0, -0.018 * S],
            [0.011 * S, -0.010 * S],
            [0.014 * S, 0.002 * S],
            [0.012 * S, 0.008 * S],
            [0, 0.009 * S]
        ], 10);
        const charmM = makeMesh('fawn_collar_charm', charmGeo, matCharm, false);
        charmM.position.set(0.016 * S, 0.004 * S, L.halfL * 0.65 + 0.082 * S);
        bodyPivot.add(charmM);
        charmGeo.dispose();
    }

    const hoofGeo = makeRoundedBox(0.048 * S, L.hoofH, 0.056 * S, 0.011 * S, 2, 2.25);
    const fetlockGeo = makeRoundedBox(0.052 * S, 0.020 * S, 0.056 * S, 0.009 * S, 2, 2.20);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - L.hoofH * 0.85);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.54,
                lowerLen: pairLegLen * 0.46,
                rTop: 0.032 * S,
                rJoint: 0.026 * S,
                rEnd: 0.022 * S,
                chubbyFlare: 0.18,
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.60), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const fetlock = makeMesh(`fawn_fetlock_${prefix}${side}`, fetlockGeo, matBelly);
            fetlock.position.set(leg.endLocalPos[0], leg.endLocalPos[1] + 0.008 * S, leg.endLocalPos[2] + 0.004 * S);
            leg.lowerBone.add(fetlock);

            const hoof = makeMesh(`fawn_hoof_${prefix}${side}`, hoofGeo, matHoof);
            hoof.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.008 * S);
            leg.lowerBone.add(hoof);
        }
    }
    hoofGeo.dispose();
    fetlockGeo.dispose();

    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.88);
    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.028 * S, -L.halfL * 0.82], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRes = makeSkinnedTube(
        'fawn_tail',
        [[0, 0, 0], [0, 0.032 * S, -0.040 * S], [0, 0.068 * S, -0.034 * S]],
        [0.024 * S, 0.032 * S, 0.016 * S],
        matBelly,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.022 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_fawn_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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