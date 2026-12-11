// Asset: bornean_orangutan | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2B Wild Quadruped Great Ape) | Rig: quadruped_creature
// Vinyl-Chibi Rainforest Primate: Flanged Cheeks, Knuckle-Walking Arms, Back Fur Mantle & Hibiscus Vine

export const meta = {
    id: 'bornean_orangutan',
    name: 'Bornean Orangutan',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wildlife_primate', 'facial_morphs', 'quadruped_knuckle_walk'],
    sceneTags: ['orangutan', 'ape', 'primate', 'rainforest', 'borneo', 'wildlife', 'vinyl_chibi'],
    region: ['southeast_asia', 'borneo'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bornean_rust', options: ['bornean_rust', 'sumatran_amber', 'silverback_elder'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cheekFlangeScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.0, max: 1.3, step: 0.1 },
        hasForestGarland: { type: 'boolean', group: 'structure', default: true },
        hasBackShawl: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Flanged Rainforest King',
            values: { colorway: 'bornean_rust', accentColor: '', cheekFlangeScale: 1.0, hasForestGarland: true, hasBackShawl: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Canopy Forager',
            values: { colorway: 'sumatran_amber', accentColor: '', cheekFlangeScale: 0.0, hasForestGarland: false, hasBackShawl: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Alpha Male',
            values: { colorway: 'silverback_elder', accentColor: '', cheekFlangeScale: 1.3, hasForestGarland: true, hasBackShawl: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Firefly Grove Spirit',
            values: { colorway: 'bornean_rust', accentColor: '#FF9E2C', cheekFlangeScale: 0.9, hasForestGarland: true, hasBackShawl: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unflanged Matriarch',
            values: { colorway: 'sumatran_amber', accentColor: '#FF3B6B', cheekFlangeScale: 0.2, hasForestGarland: true, hasBackShawl: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['rainforest_fig_tree', 'borneo_hornbill', 'bamboo_canopy_bridge', 'tropical_fern_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, buildCreatureNeck, makeCreatureHeadLoft,
        makeConformedSaddlePad, makeCurvedPatch, makeSkinnedLimb,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
        snapToSurface, attachFacialMorphTargets, blendSeamNormals,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bornean_rust', 'sumatran_amber', 'silverback_elder'], 'bornean_rust');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cheekFlangeScale = clamp(options.cheekFlangeScale, 0.0, 1.3, 1.0);
    const hasForestGarland = options.hasForestGarland !== undefined ? Boolean(options.hasForestGarland) : true;
    const hasBackShawl = options.hasBackShawl !== undefined ? Boolean(options.hasBackShawl) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cheekFlangeScale, hasForestGarland, hasBackShawl, nightMode, scale: S });

    const PALETTES = {
        bornean_rust: {
            fur: '#B84A24', shawl: '#D6632E', belly: '#7A3E28', skin: '#3D2E28',
            flower: '#D9414E', vine: '#3B8C5A', fruit: '#E6A832', glow: '#FF9E2C'
        },
        sumatran_amber: {
            fur: '#D16528', shawl: '#EA863B', belly: '#8C4D2D', skin: '#4A362C',
            flower: '#FF6B6B', vine: '#4B9B52', fruit: '#F2C14E', glow: '#FF9E2C'
        },
        silverback_elder: {
            fur: '#8E3E24', shawl: '#B8744B', belly: '#5C382B', skin: '#2F2522',
            flower: '#E07A5F', vine: '#2E6F40', fruit: '#D4A24C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bornean_rust;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        torsoLen: 0.66 * S,
        halfL: 0.33 * S,
        chestRx: 0.24 * S,
        chestRy: 0.22 * S,
        hipY: 0.55 * S,
        frontZ: 0.21 * S,
        rearZ: -0.21 * S,
        craniumW: 0.275 * S,
        craniumH: 0.265 * S,
        headLen: 0.255 * S,
        handH: 0.052 * S,
        footH: 0.042 * S,
        flangeScale: cheekFlangeScale
    });

    const matFur = makeMat('mat_ape_fur', 'organic_skin', {
        color: pal.fur, roughness: 0.78, metalness: 0.02,
        microKind: 'cloth_fold', aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matShawl = makeMat('mat_ape_shawl', 'primary_surface', {
        color: pal.shawl, roughness: 0.74, metalness: 0.02,
        microKind: 'cloth_fold', aoShadowTint: 'warm_peach', airbrushGradient: 0.07
    });
    const matBelly = makeMat('mat_ape_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.62, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matSkin = makeMat('mat_ape_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.50, metalness: 0.04,
        microKind: 'hide_wrinkle', aoShadowTint: 'plum_vinyl', airbrushGradient: 0.05
    });
    const matEye = makeMat('mat_ape_eye', 'glass_clear', { color: '#1F140E', roughness: 0.08, metalness: 0.12 });
    const matCatchlight = makeMat('mat_ape_catchlight', 'emissive_core', {
        color: '#FFF8EB', roughness: 0.08, emissive: '#FFF8EB', emissiveIntensity: 0.65
    });
    const matVine = makeMat('mat_ape_vine', 'cloth_accent', {
        color: pal.vine, roughness: 0.66, metalness: 0.02, microKind: 'bark'
    });
    const matFlower = makeMat('mat_ape_flower', 'secondary_trim', {
        color: pal.flower, roughness: 0.44, metalness: 0.04
    });
    const matFruit = makeMat('mat_ape_fruit', 'secondary_trim', {
        color: pal.fruit, roughness: 0.42, metalness: 0.04
    });
    const matPouch = makeMat('mat_ape_pouch', 'wood_natural', {
        color: '#8C6239', roughness: 0.72, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGlow = makeMat('mat_ape_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bornean_rust;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ape_fur) matByName.mat_ape_fur.color.set(p.fur);
        if (matByName.mat_ape_shawl) matByName.mat_ape_shawl.color.set(p.shawl);
        if (matByName.mat_ape_belly) matByName.mat_ape_belly.color.set(p.belly);
        if (matByName.mat_ape_skin) matByName.mat_ape_skin.color.set(p.skin);
        if (matByName.mat_ape_vine) matByName.mat_ape_vine.color.set(p.vine);
        if (matByName.mat_ape_flower) matByName.mat_ape_flower.color.set(p.flower);
        if (matByName.mat_ape_fruit) matByName.mat_ape_fruit.color.set(p.fruit);
        if (matByName.mat_ape_glow) {
            matByName.mat_ape_glow.color.set(g);
            setDayEmissive(matByName.mat_ape_glow, g, 0.14);
            setNightEmissive(matByName.mat_ape_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 1.03, 0.86, 0.055 * S, {
        dorsalRidge: 0.014 * S, sternalKeel: 0.0, bellyFlat: 0.02,
        muscleProfile: { pectoralBulge: 0.08, flankTuck: 0.02, haunchFlare: 0.06 }
    });
    const torsoMesh = markNamedPart(makeMesh('ape_torso', torsoSpec.makeTorsoGeo(), matFur));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.42, L.torsoLen * 0.64, 0.012 * S, 1 / (sMid.rx * 1.04), 0, { segX: 6, segY: 4, oval: 0.88 });
    const bellyPatch = makeMesh('ape_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.004 * S, 0.02 * S);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const shDomeGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.05, scaleY: 1.15, scaleZ: 1.12 });
    const haunchGeo = makeSmoothBlob(0.105 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.95, scaleY: 1.08, scaleZ: 1.16 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const shDome = makeMesh(`ape_shoulder_dome_${side}`, shDomeGeo, matFur);
        shDome.position.set(sgn * (sFront.rx * 0.68), sFront.cy + sFront.ry * 0.25, L.frontZ + 0.02 * S);
        bodyPivot.add(shDome);
        blendSeamNormals(shDome, null, torsoMesh, null, 0.06 * S);

        const haunch = makeMesh(`ape_haunch_${side}`, haunchGeo, matFur);
        haunch.position.set(sgn * (sRear.rx * 0.60), sRear.cy - sRear.ry * 0.08, L.rearZ - 0.02 * S);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.06 * S);
    }
    shDomeGeo.dispose();
    haunchGeo.dispose();

    const neck = buildCreatureNeck(torsoSpec, bodyPivot, matFur, {
        scale: S, zNeck: L.halfL * 0.78, embedChest: 0.06 * S, embedHead: 0.05 * S,
        neckH: 0.095 * S, neckFwd: 0.065 * S, rBase: 0.145 * S, rMid: 0.125 * S, rTip: 0.108 * S,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 2,
        pivotName: 'neck_pivot', bonePrefix: 'neck', name: 'ape_neck',
        limitsDeg: { x: [-18, 22], y: [-35, 35], z: [-14, 14] }
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neck.tipBone, neck.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 24], y: [-42, 42], z: [-18, 18] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.13, snoutProtrude: 0.13, faceFlatten: 0.09
    });
    const headMesh = markNamedPart(makeMesh('ape_head', headGeo, matFur));
    headPivot.add(headMesh);
    headGeo.dispose();

    const maskGeo = makeSmoothBlob(0.108 * S, { wSeg: 12, hSeg: 10, amp: 0.02, scaleX: 0.92, scaleY: 0.98, scaleZ: 0.56 });
    const maskMesh = makeMesh('ape_face_mask', maskGeo, matSkin);
    snapToSurface(maskMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -6, normalOffset: -0.044 * S });
    maskGeo.dispose();

    const browPts = [
        [-0.082 * S, 0.036 * S, 0.092 * S],
        [-0.038 * S, 0.046 * S, 0.120 * S],
        [0, 0.042 * S, 0.126 * S],
        [0.038 * S, 0.046 * S, 0.120 * S],
        [0.082 * S, 0.036 * S, 0.092 * S]
    ];
    const browGeo = makeTaperedTube(browPts, [0.015 * S, 0.022 * S, 0.020 * S, 0.022 * S, 0.015 * S], 14, 8, { profile: 'round' });
    const browMesh = makeMesh('ape_brow_ridge', browGeo, matSkin);
    headPivot.add(browMesh);
    browGeo.dispose();

    const muzzleGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.24, scaleY: 0.78, scaleZ: 0.85 });
    const muzzleMesh = makeMesh('ape_upper_muzzle', muzzleGeo, matSkin);
    snapToSurface(muzzleMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -22, normalOffset: -0.010 * S });
    muzzleGeo.dispose();

    const nostrilGeo = makeSmoothBlob(0.011 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 1.25, scaleY: 0.75, scaleZ: 0.65 });
    const noseBridge = makeMesh('ape_nose_bridge', nostrilGeo, matSkin, false);
    snapToSurface(noseBridge, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -10, normalOffset: 0.002 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nMesh = makeMesh(`ape_nostril_${side}`, nostrilGeo, matEye, false);
        snapToSurface(nMesh, headMesh, { parent: headPivot, azimuthDeg: sgn * 8, elevationDeg: -15, normalOffset: 0.006 * S });
    }
    nostrilGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.058 * S, 0.045 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    }));
    const jawGeo = makeSmoothBlob(0.048 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.18, scaleY: 0.68, scaleZ: 0.92 });
    const jawMesh = makeMesh('ape_lower_jaw', jawGeo, matSkin);
    jawMesh.position.set(0, -0.018 * S, 0.052 * S);
    jawPivot.add(jawMesh);
    jawGeo.dispose();

    const beardGeo = makeBeveledExtrude([
        [-0.052 * S, 0.012 * S], [0.052 * S, 0.012 * S],
        [0.034 * S, -0.046 * S], [0, -0.068 * S], [-0.034 * S, -0.046 * S]
    ], 0.028 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S });
    const beardMesh = makeMesh('ape_chin_beard', beardGeo, matShawl);
    beardMesh.position.set(0, -0.036 * S, 0.066 * S);
    jawPivot.add(beardMesh);
    beardGeo.dispose();

    const rEye = 0.105 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.98, 1.02, 0.58);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.25, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const lidGeo = makeTaperedTube([
        [-rEye * 1.12, 0, rEye * 0.15],
        [0, rEye * 0.78, rEye * 0.56],
        [rEye * 1.12, 0, rEye * 0.15]
    ], [rEye * 0.18, rEye * 0.28, rEye * 0.18], 10, 6, { profile: 'round' });
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`ape_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`ape_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.22, rEye * 0.26, rEye * 0.48);
        const clB = makeMesh(`ape_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.22, -rEye * 0.20, rEye * 0.46);
        const lidUp = makeMesh(`ape_eyelid_up_${side}`, lidGeo, matSkin, false);
        lidUp.position.set(0, rEye * 0.18, 0.002 * S);
        const lidLow = makeMesh(`ape_eyelid_low_${side}`, lidGeo, matSkin, false);
        lidLow.rotation.z = Math.PI;
        lidLow.position.set(0, -rEye * 0.22, 0.002 * S);
        eyeM.add(clA, clB, lidUp, lidLow);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 21, elevationDeg: 4, normalOffset: -rEye * 0.14 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose(); lidGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: noseBridge, partRole: 'nose' }
        ]
    });

    if (L.flangeScale > 0.05) {
        const fS = L.flangeScale * S;
        const flangePts = [
            [0, -0.088 * fS], [0.048 * fS, -0.072 * fS], [0.068 * fS, -0.015 * fS],
            [0.062 * fS, 0.056 * fS], [0.022 * fS, 0.094 * fS], [-0.016 * fS, 0.078 * fS],
            [-0.020 * fS, 0], [-0.016 * fS, -0.078 * fS]
        ];
        const flangeGeo = makeBeveledExtrude(flangePts, 0.032 * fS, 0.012 * fS, { axis: 'z', cornerRadius: 0.018 * fS });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flange = makeMesh(`ape_cheek_flange_${side}`, flangeGeo, matSkin);
            flange.position.set(sgn * (0.098 * S + 0.016 * fS), -0.012 * S, 0.042 * S);
            flange.rotation.set(0.06, sgn * -0.28, sgn * 0.06);
            if (sgn < 0) flange.rotation.y = Math.PI + 0.28;
            headPivot.add(flange);
        }
        flangeGeo.dispose();
    }

    const earGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.55, scaleY: 1.05, scaleZ: 0.85 });
    const innerEarGeo = makeSmoothBlob(0.018 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 0.45, scaleY: 0.88, scaleZ: 0.65 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.126 * S, 0.008 * S, -0.012 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-18, 18], z: [-15, 15] }
        });
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0, sgn * -0.14, sgn * (side === 'l' ? 0.12 : -0.05)], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`ape_ear_${side}`, earGeo, matSkin);
        const earInner = makeMesh(`ape_ear_inner_${side}`, innerEarGeo, matBelly, false);
        earInner.position.set(sgn * 0.006 * S, 0, 0.006 * S);
        earOff.add(earOuter, earInner);
    }
    earGeo.dispose(); innerEarGeo.dispose();

    const tuftConfigs = [
        { name: 'ape_crown_tuft_c', pts: [[0, 0.10 * S, 0.03 * S], [0.012 * S, 0.148 * S, -0.02 * S], [0.018 * S, 0.132 * S, -0.08 * S]], r: [0.044 * S, 0.036 * S, 0.016 * S] },
        { name: 'ape_crown_tuft_l', pts: [[0.06 * S, 0.095 * S, 0.01 * S], [0.105 * S, 0.115 * S, -0.03 * S], [0.122 * S, 0.072 * S, -0.06 * S]], r: [0.036 * S, 0.030 * S, 0.014 * S] },
        { name: 'ape_crown_tuft_r', pts: [[-0.06 * S, 0.095 * S, 0.01 * S], [-0.105 * S, 0.112 * S, -0.03 * S], [-0.118 * S, 0.068 * S, -0.06 * S]], r: [0.036 * S, 0.030 * S, 0.014 * S] }
    ];
    for (const tc of tuftConfigs) {
        const tGeo = makeTaperedTube(tc.pts, tc.r, 10, 7, { profile: 'round' });
        headPivot.add(makeMesh(tc.name, tGeo, matShawl));
        tGeo.dispose();
    }

    const frontRestXDeg = 10;
    const frontLowerXDeg = -14;
    const frontA1 = THREE.MathUtils.degToRad(frontRestXDeg);
    const frontA2 = THREE.MathUtils.degToRad(frontRestXDeg + frontLowerXDeg);
    const frontCosSum = 0.52 * Math.cos(frontA1) + 0.48 * Math.cos(frontA2);
    const originYf = sFront.cy + 0.02 * S;
    const frontLegLen = Math.max(0.28 * S, (L.hipY + originYf - L.handH) / Math.max(0.65, frontCosSum));

    const palmGeo = makeRoundedBox(0.096 * S, 0.056 * S, 0.108 * S, 0.022 * S, 2, 2.35);
    const knuckleGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.95, scaleY: 0.95, scaleZ: 1.45 });
    const thumbGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.35, scaleY: 0.85, scaleZ: 0.90 });
    const fringeGeo = makeBeveledExtrude([
        [-0.012 * S, 0.05 * S], [0.014 * S, 0.05 * S], [0.038 * S, -0.04 * S], [0.010 * S, -0.09 * S], [-0.014 * S, -0.05 * S]
    ], 0.022 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`leg_f${side}`, matFur, {
            upperLen: frontLegLen * 0.52, lowerLen: frontLegLen * 0.48,
            rTop: 0.088 * S, rJoint: 0.072 * S, rEnd: 0.056 * S, chubbyFlare: 0.18,
            isLeg: true, profile: 'anatomical_leg',
            restAngleXDeg: frontRestXDeg, lowerBendXDeg: frontLowerXDeg, restAngleZDeg: sgn * 4,
            origin: [sgn * (sFront.rx * 0.84), originYf, L.frontZ],
            upperBoneName: `leg_f${side}_pivot`, lowerBoneName: `shin_f${side}_pivot`,
            parent: bodyPivot
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const handGroup = new THREE.Group();
        handGroup.name = `ape_hand_f${side}_group`;
        handGroup.position.set(arm.endLocalPos[0], arm.endLocalPos[1], arm.endLocalPos[2]);
        handGroup.rotation.set(arm.endRestRot[0], arm.endRestRot[1], arm.endRestRot[2]);
        const palm = makeMesh(`ape_palm_f${side}`, palmGeo, matSkin);
        palm.position.set(0, -L.handH * 0.48, 0.014 * S);
        handGroup.add(palm);

        for (let k = -1; k <= 1; k++) {
            const kn = makeMesh(`ape_knuckle_f${side}_${k + 2}`, knuckleGeo, matSkin);
            kn.position.set(k * 0.028 * S, -L.handH * 0.54, 0.048 * S);
            handGroup.add(kn);
        }
        const thumb = makeMesh(`ape_thumb_f${side}`, thumbGeo, matSkin);
        thumb.position.set(-sgn * 0.046 * S, -L.handH * 0.48, 0.008 * S);
        handGroup.add(thumb);
        arm.lowerBone.add(handGroup);

        if (hasBackShawl) {
            for (let f = 0; f < 2; f++) {
                const fr = makeMesh(`ape_arm_fringe_${side}_${f + 1}`, fringeGeo, matShawl);
                fr.position.set(sgn * 0.048 * S, -frontLegLen * (0.14 + f * 0.16), -0.022 * S);
                fr.rotation.set(0.18, 0, sgn * 0.12);
                arm.lowerAttachFrame.add(fr);
            }
        }
    }
    palmGeo.dispose(); knuckleGeo.dispose(); thumbGeo.dispose(); fringeGeo.dispose();

    const rearRestXDeg = -18;
    const rearLowerXDeg = 36;
    const rearAnkleXDeg = -18;
    const rA1 = THREE.MathUtils.degToRad(rearRestXDeg);
    const rA2 = THREE.MathUtils.degToRad(rearRestXDeg + rearLowerXDeg);
    const rA3 = THREE.MathUtils.degToRad(rearRestXDeg + rearLowerXDeg + rearAnkleXDeg);
    const rearCosSum = 0.40 * Math.cos(rA1) + 0.36 * Math.cos(rA2) + 0.24 * Math.cos(rA3);
    const originYr = sRear.cy - sRear.ry * 0.24;
    const rearLegLen = Math.max(0.22 * S, (L.hipY + originYr - L.footH) / Math.max(0.65, rearCosSum));

    const footSoleGeo = makeRoundedBox(0.088 * S, 0.042 * S, 0.124 * S, 0.018 * S, 2, 2.30);
    const toeGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.90, scaleY: 0.85, scaleZ: 1.55 });
    const halluxGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.45, scaleY: 0.80, scaleZ: 0.95 });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_r${side}`, matFur, {
            digitigrade: true,
            upperLen: rearLegLen * 0.40, lowerLen: rearLegLen * 0.36, tarsusLen: rearLegLen * 0.24,
            rTop: 0.084 * S, rJoint: 0.064 * S, rEnd: 0.050 * S, chubbyFlare: 0.20,
            isLeg: true, profile: 'anatomical_leg',
            restAngleXDeg: rearRestXDeg, lowerBendXDeg: rearLowerXDeg, ankleBendXDeg: rearAnkleXDeg,
            origin: [sgn * (sRear.rx * 0.72), originYr, L.rearZ],
            upperBoneName: `leg_r${side}_pivot`, lowerBoneName: `shin_r${side}_pivot`, ankleBoneName: `ankle_r${side}_pivot`,
            parent: bodyPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        if (leg.ankleBone && leg.jointSpecs.ankle) registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

        const footGroup = new THREE.Group();
        footGroup.name = `ape_foot_r${side}_group`;
        footGroup.position.set(leg.footLocalPos[0], leg.footLocalPos[1], leg.footLocalPos[2]);
        footGroup.rotation.set(leg.footWorldFlatRot[0], leg.footWorldFlatRot[1], leg.footWorldFlatRot[2]);

        const sole = makeMesh(`ape_sole_r${side}`, footSoleGeo, matSkin);
        sole.position.set(0, -L.footH * 0.48, 0.022 * S);
        footGroup.add(sole);

        for (let t = -1; t <= 1; t++) {
            const toe = makeMesh(`ape_toe_r${side}_${t + 2}`, toeGeo, matSkin);
            toe.position.set(t * 0.026 * S, -L.footH * 0.56, 0.080 * S);
            footGroup.add(toe);
        }
        const hallux = makeMesh(`ape_hallux_r${side}`, halluxGeo, matSkin);
        hallux.position.set(-sgn * 0.048 * S, -L.footH * 0.52, 0.026 * S);
        hallux.rotation.y = sgn * 0.45;
        footGroup.add(hallux);

        leg.ankleBone.add(footGroup);
    }
    footSoleGeo.dispose(); toeGeo.dispose(); halluxGeo.dispose();

    if (hasBackShawl) {
        const mantleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.62, L.halfL * 0.68, {
            segZ: 10, segA: 12, spanAngleDeg: 135, thickness: 0.022 * S, clearance: 0.002 * S
        });
        bodyPivot.add(makeMesh('ape_back_mantle', mantleGeo, matShawl));
        mantleGeo.dispose();

        const lockGeo = makeBeveledExtrude([
            [-0.036 * S, 0.02 * S], [0.036 * S, 0.02 * S], [0.022 * S, -0.065 * S], [0, -0.095 * S], [-0.022 * S, -0.065 * S]
        ], 0.020 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S });
        const lockOffsets = [
            { z: 0.14 * S, ang: 0.72, s: 1.05 },
            { z: 0.04 * S, ang: 0.85, s: 1.12 },
            { z: -0.07 * S, ang: 0.78, s: 1.0 },
            { z: 0.10 * S, ang: -0.78, s: 1.08 },
            { z: -0.03 * S, ang: -0.84, s: 1.02 }
        ];
        for (const [idx, lo] of lockOffsets.entries()) {
            const frame = torsoSpec.evalSurfaceFrameAt(lo.z, lo.ang, 0.008 * S);
            const lk = makeMesh(`ape_shawl_lock_${idx + 1}`, lockGeo, matShawl);
            lk.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
            lk.rotation.set(0.32 + (rand() - 0.5) * 0.08, lo.ang > 0 ? 1.35 : -1.35, lo.ang > 0 ? -0.18 : 0.18);
            lk.scale.setScalar(lo.s);
            bodyPivot.add(lk);
        }
        lockGeo.dispose();
    }

    if (hasForestGarland) {
        const vinePts = [];
        for (let i = 0; i <= 14; i++) {
            const u = i / 14;
            const z = L.halfL * (0.62 - u * 0.88);
            const ang = -0.35 + u * Math.PI * 1.15;
            const p = torsoSpec.evalSurfaceAt(z, ang, 0.014 * S);
            vinePts.push(p);
        }
        const vineGeo = makeTaperedTube(vinePts, 0.014 * S, 20, 7, { profile: 'round' });
        bodyPivot.add(makeMesh('ape_forest_vine', vineGeo, matVine));
        vineGeo.dispose();

        const leafGeo = makeBeveledExtrude([
            [0, 0], [0.024 * S, 0.022 * S], [0.028 * S, 0.056 * S], [0, 0.082 * S], [-0.028 * S, 0.056 * S], [-0.024 * S, 0.022 * S]
        ], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S });
        for (const [idx, u] of [0.16, 0.42, 0.68, 0.88].entries()) {
            const z = L.halfL * (0.62 - u * 0.88);
            const ang = -0.35 + u * Math.PI * 1.15;
            const f = torsoSpec.evalSurfaceFrameAt(z, ang, 0.016 * S);
            const lf = makeMesh(`ape_vine_leaf_${idx + 1}`, leafGeo, matVine);
            lf.position.set(f.pos[0], f.pos[1], f.pos[2]);
            lf.rotation.set(0.35 + (rand() - 0.5) * 0.2, ang, (idx % 2 === 0 ? 0.45 : -0.45));
            bodyPivot.add(lf);
        }
        leafGeo.dispose();

        const petalGeo = makeBeveledExtrude([
            [0, 0], [0.026 * S, 0.018 * S], [0.022 * S, 0.054 * S], [0, 0.062 * S], [-0.022 * S, 0.054 * S], [-0.026 * S, 0.018 * S]
        ], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.010 * S });
        const flowerGroup = new THREE.Group();
        flowerGroup.name = 'ape_hibiscus_group';
        flowerGroup.position.set(0.118 * S, 0.052 * S, 0.015 * S);
        flowerGroup.rotation.set(0.18, 0.92, -0.25);
        for (let p = 0; p < 5; p++) {
            const pt = makeMesh(`ape_hibiscus_petal_${p + 1}`, petalGeo, matFlower);
            pt.rotation.z = (p / 5) * Math.PI * 2;
            pt.rotation.x = 0.24;
            flowerGroup.add(pt);
        }
        const stamenGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
        const stamen = makeMesh('ape_hibiscus_stamen', stamenGeo, matGlow, false);
        stamen.position.set(0, 0, 0.014 * S);
        flowerGroup.add(stamen);
        headPivot.add(flowerGroup);
        petalGeo.dispose();

        const pouchFrame = torsoSpec.evalSurfaceFrameAt(-0.08 * S, -1.32, 0.028 * S);
        const pouchGeo = makeRoundedBox(0.082 * S, 0.115 * S, 0.118 * S, 0.024 * S, 2, 2.30);
        const pouch = makeMesh('ape_fruit_pouch', pouchGeo, matPouch);
        pouch.position.set(pouchFrame.pos[0], pouchFrame.pos[1], pouchFrame.pos[2]);
        pouch.rotation.set(0.08, 0.14, 0.16);
        bodyPivot.add(pouch);
        pouchGeo.dispose();

        const mangoGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.92, scaleY: 1.24, scaleZ: 0.96 });
        const mango = makeMesh('ape_wild_mango', mangoGeo, matFruit);
        mango.position.set(pouchFrame.pos[0] - 0.012 * S, pouchFrame.pos[1] + 0.056 * S, pouchFrame.pos[2] + 0.012 * S);
        mango.rotation.z = 0.28;
        bodyPivot.add(mango);
        mangoGeo.dispose();

        const berryGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
        for (const [idx, u] of [0.28, 0.76].entries()) {
            const z = L.halfL * (0.62 - u * 0.88);
            const ang = -0.35 + u * Math.PI * 1.15;
            const p = torsoSpec.evalSurfaceAt(z, ang, 0.022 * S);
            const berry = makeMesh(`ape_firefly_berry_${idx + 1}`, berryGeo, matGlow, false);
            berry.position.set(p[0], p[1], p[2]);
            bodyPivot.add(berry);
        }
        stamenGeo.dispose();
        berryGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.52, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.012 * S, 0.095 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, sMid.topY + 0.02 * S, -0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(bodyPivot, { name: 'col_ape_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headPivot, { name: 'col_ape_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}