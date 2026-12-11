// Asset: persian_cat | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Fluffy vinyl-chibi Persian cat with plush chest ruff, flat doll-face morphs, plume tail, and collar/tiara options.

export const meta = {
    id: 'persian_cat',
    name: 'Fluffy Persian Cat',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'cat', 'persian', 'feline', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'snow_cream', options: ['snow_cream', 'silver_chinchilla', 'golden_ginger', 'smoky_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.23, max: 0.31, step: 0.02 },
        collarStyle: { type: 'select', group: 'structure', default: 'velvet_bow', options: ['velvet_bow', 'royal_bell', 'none'] },
        hasTiara: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Snow Persian', values: { colorway: 'snow_cream', accentColor: '', bodyLength: 0.27, collarStyle: 'velvet_bow', hasTiara: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Kitten', values: { colorway: 'golden_ginger', accentColor: '', bodyLength: 0.23, collarStyle: 'royal_bell', hasTiara: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Chinchilla', values: { colorway: 'silver_chinchilla', accentColor: '', bodyLength: 0.31, collarStyle: 'velvet_bow', hasTiara: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Blue', values: { colorway: 'smoky_blue', accentColor: '#00E5FF', bodyLength: 0.27, collarStyle: 'royal_bell', hasTiara: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Fluffy Ginger', values: { colorway: 'golden_ginger', accentColor: '#FF9E2C', bodyLength: 0.29, collarStyle: 'none', hasTiara: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cozy_pet_bed', 'cat_scratching_tree', 'ceramic_cat_bowl', 'golden_mochi_shiba'],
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

    const colorway = pick(options.colorway, ['snow_cream', 'silver_chinchilla', 'golden_ginger', 'smoky_blue'], 'snow_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.31, 0.27);
    const collarStyle = pick(options.collarStyle, ['velvet_bow', 'royal_bell', 'none'], 'velvet_bow');
    const hasTiara = Boolean(options.hasTiara);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, collarStyle, hasTiara, nightMode, scale: S });

    const PALETTES = {
        snow_cream: { coat: '#FBF5EC', belly: '#FFFFFF', back: '#EDE1D0', nose: '#F39EA8', iris: '#D89638', collar: '#C93B4B', hardware: '#D9AD52', glow: '#FF9E2C' },
        silver_chinchilla: { coat: '#E6EAEF', belly: '#F9FBFD', back: '#BCC5D1', nose: '#E88E9B', iris: '#3EA87A', collar: '#2F6FD6', hardware: '#D4A24C', glow: '#00E5FF' },
        golden_ginger: { coat: '#E8A55E', belly: '#FFF6E5', back: '#C97F3B', nose: '#EB949B', iris: '#52A86C', collar: '#3B8C5A', hardware: '#E2B44F', glow: '#FF9E2C' },
        smoky_blue: { coat: '#8D99AE', belly: '#DCE3EC', back: '#69758A', nose: '#D98996', iris: '#E09A3A', collar: '#7B3F8C', hardware: '#C8D3E0', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.snow_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.198 * S,
        headLen: 0.194 * S,
        craniumW: 0.234 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.102 * S,
        chestRy: 0.096 * S,
        legLen: 0.098 * S,
        hipY: 0.140 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matCoat = makeMat('mat_persian_coat', 'organic_skin', { color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_persian_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matBack = makeMat('mat_persian_back', 'organic_skin', { color: pal.back, roughness: 0.52, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06 });
    const matNose = makeMat('mat_persian_nose', 'organic_skin', { color: pal.nose, roughness: 0.36, metalness: 0.02 });
    const matBlush = makeMat('mat_persian_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matEye = makeMat('mat_persian_eye', 'glass_clear', { color: '#171A21', roughness: 0.07, metalness: 0.10 });
    const matIris = makeMat('mat_persian_iris', 'glass_clear', { color: pal.iris, roughness: 0.10, metalness: 0.14 });
    const matCatchlight = makeMat('mat_persian_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matCollar = makeMat('mat_persian_collar', 'cloth_accent', { color: pal.collar, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold' });
    const matHardware = makeMat('mat_persian_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.26, metalness: 0.54 });
    const matGlow = makeMat('mat_persian_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.28,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.snow_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_persian_coat) matByName.mat_persian_coat.color.set(p.coat);
        if (matByName.mat_persian_belly) matByName.mat_persian_belly.color.set(p.belly);
        if (matByName.mat_persian_back) matByName.mat_persian_back.color.set(p.back);
        if (matByName.mat_persian_nose) matByName.mat_persian_nose.color.set(p.nose);
        if (matByName.mat_persian_iris) matByName.mat_persian_iris.color.set(p.iris);
        if (matByName.mat_persian_collar) matByName.mat_persian_collar.color.set(p.collar);
        if (matByName.mat_persian_hardware) matByName.mat_persian_hardware.color.set(p.hardware);
        if (matByName.mat_persian_glow) {
            matByName.mat_persian_glow.color.set(g);
            setDayEmissive(matByName.mat_persian_glow, g, 0.15);
            setNightEmissive(matByName.mat_persian_glow, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.97, 1.0, 0.014 * S, { dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08 });
    bodyPivot.add(markNamedPart(makeMesh('persian_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.36, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('persian_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const mantleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.64, L.halfL * 0.42, { segZ: 10, segA: 12, spanAngleDeg: 118, thickness: 0.0026 * S, clearance: -0.0004 * S });
    bodyPivot.add(makeMesh('persian_back_mantle', mantleGeo, matBack));
    mantleGeo.dispose();

    const ruffCenterGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.2, scaleX: 1.32, scaleY: 0.92, scaleZ: 0.72, seed: 11 });
    const ruffCenter = makeMesh('persian_chest_ruff_c', ruffCenterGeo, matBelly);
    ruffCenter.position.set(0, sFront.cy - 0.018 * S, L.halfL * 0.86);
    bodyPivot.add(ruffCenter);
    ruffCenterGeo.dispose();

    const ruffSideGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 3.0, scaleX: 1.05, scaleY: 0.92, scaleZ: 0.76, seed: 17 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rMesh = makeMesh(`persian_chest_ruff_${side}`, ruffSideGeo, matBelly);
        rMesh.position.set(sgn * 0.048 * S, sFront.cy + 0.002 * S, L.halfL * 0.78);
        rMesh.rotation.y = sgn * 0.32;
        bodyPivot.add(rMesh);
    }
    ruffSideGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.45, L.halfL * 0.70], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.056 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.06, faceFlatten: 0.12
    });
    const headMesh = markNamedPart(makeMesh('persian_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const cheekFluffGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.06, freq: 3.1, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.88, seed: 23 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cf = makeMesh(`persian_cheek_fluff_${side}`, cheekFluffGeo, matBelly);
        cf.position.set(sgn * 0.098 * S, -0.028 * S, 0.024 * S);
        cf.rotation.z = sgn * 0.18;
        headPivot.add(cf);
    }
    cheekFluffGeo.dispose();

    const tuftGeo = makeTaperedTube([[0, 0, 0], [0.008 * S, 0.022 * S, 0.008 * S], [0.022 * S, 0.028 * S, 0.016 * S]], [0.014 * S, 0.011 * S, 0.003 * S], 8, 6);
    const crownTuft = makeMesh('persian_crown_tuft', tuftGeo, matBelly);
    crownTuft.position.set(0.012 * S, L.craniumH * 0.44, 0.022 * S);
    headPivot.add(crownTuft);
    tuftGeo.dispose();

    const rEye = 0.145 * L.craniumH;
    const irisGeo = new THREE.SphereGeometry(rEye, 12, 10);
    irisGeo.scale(1.0, 1.04, 0.50);
    const pupilGeo = new THREE.SphereGeometry(rEye * 0.78, 10, 8);
    pupilGeo.scale(0.96, 1.04, 0.56);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.25, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const irisM = makeMesh(`persian_iris_${side}`, irisGeo, matIris, false);
        irisM.userData.aoOccluder = false;
        irisM.userData.aoReceiver = false;
        const pupilM = makeMesh(`persian_eye_${side}`, pupilGeo, matEye, false);
        pupilM.userData.aoOccluder = false;
        pupilM.userData.aoReceiver = false;
        pupilM.position.set(0, 0, rEye * 0.09);
        const clA = makeMesh(`persian_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.44);
        const clB = makeMesh(`persian_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.44);
        irisM.add(pupilM, clA, clB);
        snapToSurface(irisM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = irisM;
    }
    irisGeo.dispose(); pupilGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.28, scaleY: 0.78, scaleZ: 0.72 });
    const noseMesh = makeMesh('persian_nose', noseGeo, matNose, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -11, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.90, scaleZ: 0.76 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`persian_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -19, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.70, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`persian_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -17, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [idx, dy] of [[1, 0.006 * S], [2, -0.008 * S]]) {
            const wGeo = makeTaperedTube(
                [[sgn * 0.048 * S, -0.036 * S + dy, 0.088 * S], [sgn * 0.095 * S, -0.036 * S + dy * 1.4, 0.080 * S], [sgn * 0.132 * S, -0.042 * S + dy * 1.9, 0.064 * S]],
                [0.0028 * S, 0.0020 * S, 0.0010 * S], 6, 5
            );
            headPivot.add(makeMesh(`persian_whisker_${side}${idx}`, wGeo, matBelly, false));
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

    const earGeo = makeBeveledExtrude([[-0.033 * S, 0], [0.033 * S, 0], [0, 0.072 * S]], 0.022 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.018 * S });
    const earInnerGeo = makeBeveledExtrude([[-0.019 * S, 0.006 * S], [0.019 * S, 0.006 * S], [0, 0.046 * S]], 0.006 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.010 * S });
    const earTuftGeo = makeSmoothBlob(0.014 * S, { wSeg: 6, hSeg: 6, amp: 0.05, scaleX: 0.9, scaleY: 1.2, scaleZ: 0.7 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.074 * S, 0.062 * S, 0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? 0.44 : -0.26;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.10, sgn * 0.14, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`persian_ear_${side}`, earGeo, matCoat);
        earMesh.position.set(0, -0.014 * S, 0);
        const earInner = makeMesh(`persian_ear_inner_${side}`, earInnerGeo, matNose, false);
        earInner.position.set(0, -0.012 * S, 0.010 * S);
        const earTuft = makeMesh(`persian_ear_tuft_${side}`, earTuftGeo, matBelly, false);
        earTuft.position.set(-sgn * 0.006 * S, 0.002 * S, 0.014 * S);
        earOff.add(earMesh, earInner, earTuft);
    }
    earGeo.dispose(); earInnerGeo.dispose(); earTuftGeo.dispose();

    if (hasTiara) {
        const tiaraPts = [];
        for (let i = 0; i <= 8; i++) {
            const a = -0.78 + (i / 8) * 1.56;
            tiaraPts.push([Math.sin(a) * 0.044 * S, 0, Math.cos(a) * 0.036 * S - 0.022 * S]);
        }
        const tiaraBandGeo = makeTaperedTube(tiaraPts, 0.005 * S, 12, 6, { profile: 'd_trim' });
        const tiaraBand = makeMesh('persian_tiara_band', tiaraBandGeo, matHardware);
        tiaraBand.position.set(-0.006 * S, L.craniumH * 0.47, 0.024 * S);
        tiaraBand.rotation.set(-0.18, 0, -0.10);
        headPivot.add(tiaraBand);
        tiaraBandGeo.dispose();

        const peakGeo = makeBeveledExtrude([[-0.016 * S, 0], [0.016 * S, 0], [0, 0.032 * S]], 0.005 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.005 * S });
        const peakMesh = makeMesh('persian_tiara_peak', peakGeo, matHardware);
        peakMesh.position.set(0, 0.002 * S, 0.013 * S);
        tiaraBand.add(peakMesh);
        peakGeo.dispose();

        const gemGeo = new THREE.OctahedronGeometry(0.009 * S, 1);
        const gemMesh = makeMesh('persian_tiara_gem', gemGeo, matGlow, false);
        gemMesh.position.set(0, 0.017 * S, 0.018 * S);
        tiaraBand.add(gemMesh);
        gemGeo.dispose();
    }

    if (collarStyle !== 'none') {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.088 * S, 0.036 * S - Math.cos(a) * 0.022 * S, L.halfL * 0.64 + Math.cos(a) * 0.078 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('persian_collar', collarGeo, matCollar));
        collarGeo.dispose();

        if (collarStyle === 'velvet_bow') {
            const bowX = 0.022 * S;
            const bowY = 0.006 * S;
            const bowZ = L.halfL * 0.64 + 0.086 * S;
            const wingGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.45, scaleY: 0.92, scaleZ: 0.56 });
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const wMesh = makeMesh(`persian_bow_${side}`, wingGeo, matCollar);
                wMesh.position.set(bowX + sgn * 0.022 * S, bowY, bowZ);
                wMesh.rotation.set(0.10, -sgn * 0.24, sgn * 0.14);
                bodyPivot.add(wMesh);
            }
            wingGeo.dispose();

            const knotGeo = makeRoundedBox(0.016 * S, 0.018 * S, 0.015 * S, 0.005 * S, 2, 2.2);
            const knot = makeMesh('persian_bow_knot', knotGeo, matCollar);
            knot.position.set(bowX, bowY, bowZ + 0.004 * S);
            bodyPivot.add(knot);
            knotGeo.dispose();

            const gemGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
            const gem = makeMesh('persian_collar_gem', gemGeo, matGlow, false);
            gem.position.set(bowX, bowY, bowZ + 0.012 * S);
            bodyPivot.add(gem);
            gemGeo.dispose();
        } else {
            const ringGeo = new THREE.TorusGeometry(0.009 * S, 0.0028 * S, 6, 12);
            const ring = makeMesh('persian_bell_ring', ringGeo, matHardware);
            ring.position.set(0.018 * S, 0.018 * S, L.halfL * 0.64 + 0.082 * S);
            bodyPivot.add(ring);
            ringGeo.dispose();

            const bellGeo = new THREE.SphereGeometry(0.021 * S, 10, 8);
            const bell = makeMesh('persian_collar_bell', bellGeo, matGlow, false);
            bell.position.set(0.018 * S, -0.002 * S, L.halfL * 0.64 + 0.086 * S);
            bodyPivot.add(bell);
            bellGeo.dispose();
        }
    }

    const pawGeo = makeRoundedBox(0.058 * S, 0.032 * S, 0.066 * S, 0.015 * S, 2, 2.3);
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
                rTop: 0.036 * S, rJoint: 0.030 * S, rEnd: 0.026 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            const paw = makeMesh(`persian_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.026 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRes = makeSkinnedTube(
        'persian_tail',
        [[0, 0, 0], [0, 0.052 * S, -0.068 * S], [0, 0.130 * S, -0.088 * S], [0, 0.172 * S, -0.036 * S]],
        [0.028 * S, 0.048 * S, 0.054 * S, 0.034 * S],
        matCoat,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 18, radialSeg: 10 }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.032 * S, L.headLen * 0.50], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_persian_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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