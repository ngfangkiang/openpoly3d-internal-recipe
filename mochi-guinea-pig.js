// Asset: mochi_guinea_pig | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl Chibi Guinea Pig (Kawaii Cavy Loaf) with calico saddle patches, floppy petal ears,
// articulated jaw & ear wiggle pivots, stubby skinned legs, plush rump tuft, and asymmetric ribbon charm.

export const meta = {
    id: 'mochi_guinea_pig',
    name: 'Mochi Guinea Pig',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'guinea_pig', 'cavy', 'rodent', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tricolor_calico', options: ['tricolor_calico', 'caramel_dutch', 'snow_abyssinian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.24, max: 0.33, step: 0.01 },
        earStyle: { type: 'select', group: 'structure', default: 'petal_flop', options: ['petal_flop', 'perky_rosette'] },
        hasSnackRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Calico Loaf', values: { colorway: 'tricolor_calico', accentColor: '', bodyLength: 0.28, earStyle: 'petal_flop', hasSnackRibbon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Cavy', values: { colorway: 'caramel_dutch', accentColor: '', bodyLength: 0.24, earStyle: 'petal_flop', hasSnackRibbon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Abyssinian', values: { colorway: 'tricolor_calico', accentColor: '', bodyLength: 0.33, earStyle: 'perky_rosette', hasSnackRibbon: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Snow', values: { colorway: 'snow_abyssinian', accentColor: '#00E5FF', bodyLength: 0.29, earStyle: 'petal_flop', hasSnackRibbon: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Dutch Rosette', values: { colorway: 'caramel_dutch', accentColor: '#FF9E2C', bodyLength: 0.30, earStyle: 'perky_rosette', hasSnackRibbon: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['golden_mochi_shiba', 'cozy_pet_bed', 'veggie_snack_bowl', 'wooden_pet_hutch'],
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

    const colorway = pick(options.colorway, ['tricolor_calico', 'caramel_dutch', 'snow_abyssinian'], 'tricolor_calico');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.33, 0.28);
    const earStyle = pick(options.earStyle, ['petal_flop', 'perky_rosette'], 'petal_flop');
    const hasSnackRibbon = options.hasSnackRibbon !== undefined ? Boolean(options.hasSnackRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, earStyle, hasSnackRibbon, nightMode, scale: S });

    const PALETTES = {
        tricolor_calico: {
            coat: '#FFF5E4', patchA: '#D98245', patchB: '#4A372D', belly: '#FFFBF2',
            earOuter: '#4A372D', pink: '#F4A6A6', ribbon: '#3B8C5A', charm: '#E6B84C', glow: '#FF9E2C'
        },
        caramel_dutch: {
            coat: '#D68B4C', patchA: '#FFF6E5', patchB: '#9E5828', belly: '#FFF8EC',
            earOuter: '#9E5828', pink: '#F29F9F', ribbon: '#C93B4B', charm: '#D4A24C', glow: '#FF9E2C'
        },
        snow_abyssinian: {
            coat: '#F2F6FA', patchA: '#D8DFEA', patchB: '#8E99A8', belly: '#FFFFFF',
            earOuter: '#C7D0DC', pink: '#F6B4B8', ribbon: '#2F6FD6', charm: '#E6B84C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tricolor_calico;
    const charmGlowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.185 * S,
        headLen: 0.195 * S,
        craniumW: 0.215 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.112 * S,
        chestRy: 0.104 * S,
        legLen: 0.088 * S,
        hipY: 0.132 * S,
        frontZ: bodyLength * 0.29 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matCoat = makeMat('mat_cavy_coat', 'organic_skin', { color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matPatchA = makeMat('mat_cavy_patch_a', 'organic_skin', { color: pal.patchA, roughness: 0.47, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matPatchB = makeMat('mat_cavy_patch_b', 'organic_skin', { color: pal.patchB, roughness: 0.48, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_cavy_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matEarOuter = makeMat('mat_cavy_ear_outer', 'organic_skin', { color: pal.earOuter, roughness: 0.48, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06 });
    const matPink = makeMat('mat_cavy_pink', 'organic_skin', { color: pal.pink, roughness: 0.42, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matEye = makeMat('mat_cavy_eye', 'glass_clear', { color: '#181A20', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_cavy_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_cavy_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.52, metalness: 0.0 });
    const matTooth = makeMat('mat_cavy_tooth', 'primary_surface', { color: '#FFFDF8', roughness: 0.22, metalness: 0.02 });
    const matWhisker = makeMat('mat_cavy_whisker', 'secondary_trim', { color: '#5A4A42', roughness: 0.58, metalness: 0.02 });
    const matRibbon = makeMat('mat_cavy_ribbon', 'cloth_accent', { color: pal.ribbon, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold' });
    const matCharm = makeMat('mat_cavy_charm', 'emissive_core', {
        color: pal.charm, roughness: 0.24, metalness: 0.54,
        emissive: charmGlowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: charmGlowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: charmGlowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tricolor_calico;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cavy_coat) matByName.mat_cavy_coat.color.set(p.coat);
        if (matByName.mat_cavy_patch_a) matByName.mat_cavy_patch_a.color.set(p.patchA);
        if (matByName.mat_cavy_patch_b) matByName.mat_cavy_patch_b.color.set(p.patchB);
        if (matByName.mat_cavy_belly) matByName.mat_cavy_belly.color.set(p.belly);
        if (matByName.mat_cavy_ear_outer) matByName.mat_cavy_ear_outer.color.set(p.earOuter);
        if (matByName.mat_cavy_pink) matByName.mat_cavy_pink.color.set(p.pink);
        if (matByName.mat_cavy_ribbon) matByName.mat_cavy_ribbon.color.set(p.ribbon);
        if (matByName.mat_cavy_charm) {
            matByName.mat_cavy_charm.color.set(p.charm);
            setDayEmissive(matByName.mat_cavy_charm, g, 0.14);
            setNightEmissive(matByName.mat_cavy_charm, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.98, 1.02, 0.012 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.10
    });
    bodyPivot.add(markNamedPart(makeMesh('pet_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.36, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.85 });
    const bellyPatch = makeMesh('pet_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const patchMidGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.18, L.halfL * 0.54, {
        spanAngleDeg: 132, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    const patchMid = makeMesh('pet_patch_dorsal', patchMidGeo, matPatchA);
    patchMid.rotation.z = 0.08;
    bodyPivot.add(patchMid);
    patchMidGeo.dispose();

    const patchRumpGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.82, -L.halfL * 0.24, {
        spanAngleDeg: 148, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    const patchRump = makeMesh('pet_patch_rump', patchRumpGeo, matPatchB);
    patchRump.rotation.z = -0.06;
    bodyPivot.add(patchRump);
    patchRumpGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.34, L.halfL * 0.68], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-32, 32], z: [-14, 14] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.036 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-42, 42], z: [-18, 18] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.10, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('pet_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const cheekPatchGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.05, scaleY: 0.88, scaleZ: 0.42 });
    const cheekPatch = makeMesh('pet_head_patch_l', cheekPatchGeo, matPatchA);
    snapToSurface(cheekPatch, headMesh, { parent: headPivot, azimuthDeg: 52, elevationDeg: 12, normalOffset: -0.020 * S });
    cheekPatchGeo.dispose();

    const rEye = 0.142 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.05, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`pet_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`pet_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`pet_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 29, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.32, scaleY: 0.82, scaleZ: 0.72 });
    const noseMesh = makeMesh('pet_nose', noseGeo, matPink, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.021 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.90, scaleZ: 0.80 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`pet_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -21, normalOffset: -0.007 * S });
    }
    puffGeo.dispose();

    const toothGeo = makeRoundedBox(0.014 * S, 0.013 * S, 0.008 * S, 0.003 * S, 2, 2.2);
    const toothMesh = makeMesh('pet_bucktooth', toothGeo, matTooth, false);
    snapToSurface(toothMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -28, normalOffset: -0.001 * S });
    toothGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.052 * S, 0.058 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 26] }
    }));
    const tongueGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.05, scaleY: 0.45, scaleZ: 1.25 });
    const tongueMesh = makeMesh('pet_tongue', tongueGeo, matPink, false);
    tongueMesh.position.set(0, -0.004 * S, 0.012 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const blushGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.72, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`pet_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -17, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [idx, elOff] of [-18, -23].entries()) {
            const wGeo = makeTaperedTube(
                [[0, 0, -0.008 * S], [sgn * 0.022 * S, (idx === 0 ? 0.004 : -0.005) * S, 0.006 * S], [sgn * 0.040 * S, (idx === 0 ? 0.002 : -0.012) * S, 0.002 * S]],
                [0.0024 * S, 0.0018 * S, 0.0010 * S], 6, 5
            );
            const wMesh = makeMesh(`pet_whisker_${side}${idx + 1}`, wGeo, matWhisker, false);
            snapToSurface(wMesh, headMesh, { parent: headPivot, azimuthDeg: sgn * 24, elevationDeg: elOff, normalOffset: -0.003 * S });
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

    const isRosette = earStyle === 'perky_rosette';
    const earOuterPts = [
        [-0.026 * S, -0.008 * S], [0.026 * S, -0.008 * S],
        [0.038 * S, 0.036 * S], [0.020 * S, 0.072 * S],
        [-0.020 * S, 0.072 * S], [-0.038 * S, 0.036 * S]
    ];
    const earGeo = makeBeveledExtrude(earOuterPts, 0.016 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.015 * S });
    const earInnerPts = [
        [-0.016 * S, 0.006 * S], [0.016 * S, 0.006 * S],
        [0.022 * S, 0.036 * S], [0.010 * S, 0.056 * S],
        [-0.010 * S, 0.056 * S], [-0.022 * S, 0.036 * S]
    ];
    const earInnerGeo = makeBeveledExtrude(earInnerPts, 0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.009 * S });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.078 * S, 0.056 * S, -0.008 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 22], z: [-28, 28] }
        });
        const baseFlopZ = isRosette ? (sgn * -0.52) : (sgn * -1.08);
        const asymDelta = side === 'l' ? -0.18 : 0.0;
        const pitchFwd = isRosette ? 0.14 : 0.34;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [pitchFwd, sgn * 0.22, baseFlopZ + asymDelta], [0, 0, 0], { isPreview: false });
        const earM = makeMesh(`pet_ear_${side}`, earGeo, side === 'l' ? matEarOuter : matPatchA);
        earM.position.set(0, -0.010 * S, 0);
        earOff.add(earM);
        const innerM = makeMesh(`pet_ear_inner_${side}`, earInnerGeo, matPink, false);
        innerM.position.set(0, -0.008 * S, 0.009 * S);
        earOff.add(innerM);
    }
    earGeo.dispose(); earInnerGeo.dispose();

    if (isRosette) {
        const tuftGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85 });
        const crownSpec = [
            ['crown_c', 0, 62, 0.0, matPatchA],
            ['crown_l', 22, 54, -0.004 * S, matCoat],
            ['crown_r', -18, 56, -0.004 * S, matPatchB]
        ];
        for (const [tag, az, el, nOff, m] of crownSpec) {
            const tuft = makeMesh(`pet_rosette_${tag}`, tuftGeo, m);
            snapToSurface(tuft, headMesh, { parent: headPivot, azimuthDeg: az, elevationDeg: el, normalOffset: nOff });
        }
        for (const [idx, xOff] of [-0.024 * S, 0.026 * S].entries()) {
            const rTuft = makeMesh(`pet_rump_rosette_${idx + 1}`, tuftGeo, idx === 0 ? matPatchA : matPatchB);
            rTuft.position.set(xOff, sRear.topY - 0.008 * S, -L.halfL * 0.56 + idx * 0.024 * S);
            rTuft.rotation.set(-0.45, 0, idx === 0 ? 0.35 : -0.35);
            bodyPivot.add(rTuft);
        }
        tuftGeo.dispose();
    }

    if (hasSnackRibbon) {
        const bandPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            bandPts.push([Math.sin(a) * 0.094 * S, 0.024 * S - Math.cos(a) * 0.028 * S, L.halfL * 0.62 + Math.cos(a) * 0.074 * S]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.013 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('pet_ribbon_band', bandGeo, matRibbon));
        bandGeo.dispose();

        const bowCenter = [0.054 * S, 0.006 * S, L.halfL * 0.62 + 0.068 * S];
        const bowLoopGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.35, scaleY: 0.78, scaleZ: 0.55 });
        for (const [idx, sgn] of [-1, 1].entries()) {
            const loop = makeMesh(`pet_bow_loop_${idx === 0 ? 'r' : 'l'}`, bowLoopGeo, matRibbon);
            loop.position.set(bowCenter[0] + sgn * 0.022 * S, bowCenter[1] + 0.004 * S, bowCenter[2] + 0.004 * S);
            loop.rotation.set(0.15, 0.45, sgn * 0.25);
            bodyPivot.add(loop);
        }
        bowLoopGeo.dispose();

        const knotGeo = makeRoundedBox(0.018 * S, 0.016 * S, 0.014 * S, 0.005 * S, 2, 2.2);
        const knot = makeMesh('pet_bow_knot', knotGeo, matRibbon);
        knot.position.set(bowCenter[0], bowCenter[1], bowCenter[2] + 0.008 * S);
        knot.rotation.y = 0.45;
        bodyPivot.add(knot);
        knotGeo.dispose();

        const tailRibGeo = makeRoundedBox(0.012 * S, 0.036 * S, 0.006 * S, 0.002 * S, 2, 2.1);
        for (const [idx, sgn] of [-1, 1].entries()) {
            const rib = makeMesh(`pet_bow_tail_${idx === 0 ? 'r' : 'l'}`, tailRibGeo, matRibbon);
            rib.position.set(bowCenter[0] + sgn * 0.012 * S, bowCenter[1] - 0.022 * S, bowCenter[2] + 0.006 * S);
            rib.rotation.set(-0.18, 0.45, sgn * 0.28);
            bodyPivot.add(rib);
        }
        tailRibGeo.dispose();

        const rCharm = 0.019 * S;
        const charmGeo = new THREE.SphereGeometry(rCharm, 10, 8);
        const charm = makeMesh('pet_charm_bell', charmGeo, matCharm, false);
        charm.position.set(0.004 * S, -0.010 * S, L.halfL * 0.62 + 0.084 * S);
        bodyPivot.add(charm);
        charmGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.052 * S, 0.028 * S, 0.060 * S, 0.012 * S, 2, 2.25);
    const rToe = 0.008 * S;
    const toeGeo = new THREE.SphereGeometry(rToe, 8, 6);
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.36;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.020 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const legMat = (prefix === 'r' && side === 'r') ? matPatchB : matCoat;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, legMat, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.032 * S, rJoint: 0.027 * S, rEnd: 0.023 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.58), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`pet_paw_${prefix}${side}`, pawGeo, matPink);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.006 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            for (const [tIdx, tx] of [-0.014 * S, 0, 0.014 * S].entries()) {
                const toe = makeMesh(`pet_toe_${prefix}${side}_${tIdx + 1}`, toeGeo, matPink, false);
                toe.position.set(tx, -0.004 * S, 0.027 * S);
                paw.add(toe);
            }
        }
    }
    pawGeo.dispose(); toeGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.008 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-18, 24], y: [-30, 30] }
    });
    const tailRes = makeSkinnedTube(
        'pet_tail',
        [[0, 0, 0.018 * S], [0, 0.006 * S, -0.022 * S], [0, 0.010 * S, -0.044 * S]],
        [0.022 * S, 0.026 * S, 0.016 * S],
        matPatchB,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-18, 22], y: [-28, 28] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.028 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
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