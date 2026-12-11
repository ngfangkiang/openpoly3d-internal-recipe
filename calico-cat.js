// Asset: calico_cat | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Kawaii vinyl-chibi tri-color calico cat with synced facial morphs, calico coat patches, and curled skinned tail.

export const meta = {
    id: 'calico_cat',
    name: 'Calico Cat',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'cat', 'calico', 'feline', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_calico', options: ['classic_calico', 'dilute_pastel', 'lucky_maneki'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.02 },
        collarStyle: { type: 'select', group: 'structure', default: 'bell_ribbon', options: ['bell_ribbon', 'neckerchief', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Calico', values: { colorway: 'classic_calico', accentColor: '', bodyLength: 0.26, collarStyle: 'bell_ribbon', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Kitten', values: { colorway: 'dilute_pastel', accentColor: '', bodyLength: 0.23, collarStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Maneki', values: { colorway: 'lucky_maneki', accentColor: '', bodyLength: 0.30, collarStyle: 'bell_ribbon', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Lantern Neko', values: { colorway: 'classic_calico', accentColor: '#FF9E2C', bodyLength: 0.26, collarStyle: 'neckerchief', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Pastel Bandana', values: { colorway: 'dilute_pastel', accentColor: '#00E5FF', bodyLength: 0.28, collarStyle: 'neckerchief', nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['cozy_pet_bed', 'cat_scratching_post', 'fish_treat_bowl', 'yarn_ball_toy'],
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

    const colorway = pick(options.colorway, ['classic_calico', 'dilute_pastel', 'lucky_maneki'], 'classic_calico');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const collarStyle = pick(options.collarStyle, ['bell_ribbon', 'neckerchief', 'none'], 'bell_ribbon');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, collarStyle, nightMode, scale: S });

    const PALETTES = {
        classic_calico: { base: '#FFF7EB', orange: '#E6833E', dark: '#3A3538', pink: '#F49CA8', collar: '#C93B4B', bell: '#E6B84C', glow: '#FF9E2C' },
        dilute_pastel: { base: '#FFF9F2', orange: '#F0B68A', dark: '#767D8A', pink: '#F7B0BC', collar: '#3B8C5A', bell: '#E8C568', glow: '#00E5FF' },
        lucky_maneki: { base: '#FFFFFF', orange: '#E8742E', dark: '#2E2A30', pink: '#FF8FA0', collar: '#D62839', bell: '#F2C14E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_calico;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.202 * S,
        craniumW: 0.232 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.094 * S,
        chestRy: 0.092 * S,
        legLen: 0.102 * S,
        hipY: 0.142 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matWhite = makeMat('mat_cat_white', 'organic_skin', { color: pal.base, roughness: 0.45, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matOrange = makeMat('mat_cat_orange', 'organic_skin', { color: pal.orange, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matDark = makeMat('mat_cat_dark', 'organic_skin', { color: pal.dark, roughness: 0.48, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.07 });
    const matPink = makeMat('mat_cat_pink', 'organic_skin', { color: pal.pink, roughness: 0.48, metalness: 0.0, aoShadowTint: 'warm_peach', airbrushGradient: 0.04 });
    const matEye = makeMat('mat_cat_eye', 'glass_clear', { color: '#1A1D24', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_cat_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_cat_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matWhisker = makeMat('mat_cat_whisker', 'secondary_trim', { color: '#E8DFD2', roughness: 0.62, metalness: 0.02 });
    const matCollar = makeMat('mat_cat_collar', 'cloth_accent', { color: pal.collar, roughness: 0.72, metalness: 0.04, microKind: 'cloth_fold' });
    const matMetalDark = makeMat('mat_cat_metal_dark', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.54 });
    const matBell = makeMat('mat_cat_bell', 'emissive_core', {
        color: pal.bell, roughness: 0.22, metalness: 0.54,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_calico;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cat_white) matByName.mat_cat_white.color.set(p.base);
        if (matByName.mat_cat_orange) matByName.mat_cat_orange.color.set(p.orange);
        if (matByName.mat_cat_dark) matByName.mat_cat_dark.color.set(p.dark);
        if (matByName.mat_cat_pink) matByName.mat_cat_pink.color.set(p.pink);
        if (matByName.mat_cat_collar) matByName.mat_cat_collar.color.set(p.collar);
        if (matByName.mat_cat_bell) {
            matByName.mat_cat_bell.color.set(p.bell);
            setDayEmissive(matByName.mat_cat_bell, g, 0.14);
            setNightEmissive(matByName.mat_cat_bell, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));
    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.00, 0.014 * S, { dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08 });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    const torsoMesh = markNamedPart(makeMesh('cat_torso', torsoGeo, matWhite));
    bodyPivot.add(torsoMesh);
    torsoGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.60, 0.007 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('cat_belly_patch', bellyGeo, matWhite);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const chestFluffGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.25, scaleY: 0.95, scaleZ: 0.68 });
    const chestFluff = makeMesh('cat_chest_fluff', chestFluffGeo, matWhite);
    chestFluff.position.set(0, sFront.cy - 0.018 * S, L.halfL * 0.82);
    bodyPivot.add(chestFluff);
    chestFluffGeo.dispose();

    const saddleOrangeGeo = makeConformedSaddlePad(torsoSpec, L.halfL * 0.04, L.halfL * 0.68, {
        segZ: 10, segA: 14, spanAngleDeg: 112, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('cat_saddle_orange', saddleOrangeGeo, matOrange));
    saddleOrangeGeo.dispose();

    const rumpDarkGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.78, -L.halfL * 0.14, {
        segZ: 10, segA: 14, spanAngleDeg: 102, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('cat_rump_dark', rumpDarkGeo, matDark));
    rumpDarkGeo.dispose();

    const spotLGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.15, scaleY: 0.86, scaleZ: 0.14 });
    const spotL = makeMesh('cat_flank_spot_l', spotLGeo, matDark);
    snapToSurface(spotL, torsoMesh, { parent: bodyPivot, azimuthDeg: 98, elevationDeg: 8, normalOffset: -0.0022 * S });
    spotLGeo.dispose();

    const spotRGeo = makeSmoothBlob(0.048 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.22, scaleY: 0.88, scaleZ: 0.14 });
    const spotR = makeMesh('cat_flank_spot_r', spotRGeo, matOrange);
    snapToSurface(spotR, torsoMesh, { parent: bodyPivot, azimuthDeg: -108, elevationDeg: 12, normalOffset: -0.0022 * S });
    spotRGeo.dispose();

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
        cheekFullness: 0.12, snoutProtrude: 0.06, faceFlatten: 0.12
    });
    const headMesh = markNamedPart(makeMesh('cat_head', headGeo, matWhite));
    headPivot.add(headMesh);
    headGeo.dispose();

    const headPatchLGeo = makeSmoothBlob(0.054 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.12, scaleY: 0.92, scaleZ: 0.14 });
    const headPatchL = makeMesh('cat_head_patch_l', headPatchLGeo, matOrange);
    snapToSurface(headPatchL, headMesh, { parent: headPivot, azimuthDeg: 38, elevationDeg: 38, normalOffset: -0.0024 * S });
    headPatchLGeo.dispose();

    const headPatchRGeo = makeSmoothBlob(0.048 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.05, scaleY: 0.96, scaleZ: 0.14 });
    const headPatchR = makeMesh('cat_head_patch_r', headPatchRGeo, matDark);
    snapToSurface(headPatchR, headMesh, { parent: headPivot, azimuthDeg: -42, elevationDeg: 34, normalOffset: -0.0024 * S });
    headPatchRGeo.dispose();

    const tuftGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.72 });
    const crownTuft = makeMesh('cat_crown_tuft', tuftGeo, matOrange);
    snapToSurface(crownTuft, headMesh, { parent: headPivot, azimuthDeg: 14, elevationDeg: 78, normalOffset: -0.006 * S });
    tuftGeo.dispose();

    const rEye = 0.145 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.08, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`cat_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`cat_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`cat_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 29, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.25, scaleY: 0.80, scaleZ: 0.74 });
    const noseMesh = makeMesh('cat_nose', noseGeo, matPink, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.86, scaleZ: 0.76 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`cat_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matWhite);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 10.5, elevationDeg: -20, normalOffset: -0.0055 * S });
    }
    puffGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, 0.044 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    });
    const tongueGeo = makeSmoothBlob(0.009 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.15, scaleY: 0.62, scaleZ: 1.25 });
    const tongueMesh = makeMesh('cat_tongue', tongueGeo, matPink, false);
    tongueMesh.position.set(0, -0.004 * S, 0.042 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.32 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`cat_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const whiskerTopGeo = makeTaperedTube([[0, 0, -0.008 * S], [0, 0.003 * S, 0.018 * S], [0, 0.005 * S, 0.042 * S]], [0.0022 * S, 0.0016 * S, 0.0009 * S], 6, 5);
    const whiskerBotGeo = makeTaperedTube([[0, 0, -0.008 * S], [0, -0.002 * S, 0.016 * S], [0, -0.006 * S, 0.036 * S]], [0.0020 * S, 0.0015 * S, 0.0009 * S], 6, 5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const w1 = makeMesh(`cat_whisker_${side}1`, whiskerTopGeo, matWhisker, false);
        snapToSurface(w1, headMesh, { parent: headPivot, azimuthDeg: sgn * 48, elevationDeg: -15, normalOffset: -0.003 * S });
        const w2 = makeMesh(`cat_whisker_${side}2`, whiskerBotGeo, matWhisker, false);
        snapToSurface(w2, headMesh, { parent: headPivot, azimuthDeg: sgn * 50, elevationDeg: -22, normalOffset: -0.003 * S });
    }
    whiskerTopGeo.dispose(); whiskerBotGeo.dispose();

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

    const earGeo = makeBeveledExtrude([[-0.036 * S, 0], [0.036 * S, 0], [0, 0.098 * S]], 0.022 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.015 * S });
    const earInnerGeo = makeBeveledExtrude([[-0.021 * S, 0], [0.021 * S, 0], [0, 0.060 * S]], 0.006 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.068 * S, 0.066 * S, 0.008 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-25, 25] }
        }));
        const tiltZ = side === 'l' ? 0.30 : -0.14;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.08, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earMat = side === 'l' ? matOrange : matDark;
        const earMesh = makeMesh(`cat_ear_${side}`, earGeo, earMat);
        earMesh.position.set(0, -0.014 * S, 0);
        const innerMesh = makeMesh(`cat_ear_inner_${side}`, earInnerGeo, matPink, false);
        innerMesh.position.set(0, -0.002 * S, 0.010 * S);
        earOff.add(earMesh, innerMesh);
    }
    earGeo.dispose(); earInnerGeo.dispose();

    if (collarStyle !== 'none') {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.082 * S, 0.038 * S - Math.cos(a) * 0.020 * S, L.halfL * 0.64 + Math.cos(a) * 0.072 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('cat_collar', collarGeo, matCollar)));
        collarGeo.dispose();

        if (collarStyle === 'bell_ribbon') {
            const rBell = 0.021 * S;
            const bellGeo = new THREE.SphereGeometry(rBell, 12, 10);
            const bell = markNamedPart(makeMesh('cat_collar_bell', bellGeo, matBell, false));
            bell.position.set(0.016 * S, 0.004 * S, L.halfL * 0.64 + 0.082 * S);
            bodyPivot.add(bell);
            bellGeo.dispose();

            const ringGeo = new THREE.TorusGeometry(rBell * 0.94, 0.0024 * S, 6, 14);
            const bellRing = makeMesh('cat_bell_ring', ringGeo, matMetalDark, false);
            bellRing.position.set(0.016 * S, 0.004 * S, L.halfL * 0.64 + 0.082 * S);
            bellRing.rotation.x = Math.PI * 0.5;
            bodyPivot.add(bellRing);
            ringGeo.dispose();

            const bowKnotGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.1, scaleY: 0.95, scaleZ: 0.78 });
            const bowLoopGeo = makeBeveledExtrude([[0, 0], [0.028 * S, 0.014 * S], [0.030 * S, -0.014 * S]], 0.009 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S });
            const bowX = -0.028 * S;
            const bowY = 0.012 * S;
            const bowZ = L.halfL * 0.64 + 0.076 * S;
            const bowKnot = makeMesh('cat_bow_knot', bowKnotGeo, matCollar);
            bowKnot.position.set(bowX, bowY, bowZ);
            const bowL = makeMesh('cat_bow_l', bowLoopGeo, matCollar);
            bowL.position.set(bowX + 0.004 * S, bowY, bowZ - 0.002 * S);
            bowL.rotation.set(0, -0.22, 0.16);
            const bowR = makeMesh('cat_bow_r', bowLoopGeo, matCollar);
            bowR.position.set(bowX - 0.004 * S, bowY, bowZ - 0.002 * S);
            bowR.rotation.set(0, Math.PI + 0.22, -0.16);
            bodyPivot.add(bowKnot, bowL, bowR);
            bowKnotGeo.dispose(); bowLoopGeo.dispose();
        } else if (collarStyle === 'neckerchief') {
            const kerchiefGeo = makeBeveledExtrude([[-0.056 * S, 0.024 * S], [0.056 * S, 0.024 * S], [0, -0.054 * S]], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S });
            const kerchief = markNamedPart(makeMesh('cat_neckerchief', kerchiefGeo, matCollar));
            kerchief.position.set(0, -0.006 * S, L.halfL * 0.64 + 0.074 * S);
            kerchief.rotation.x = 0.28;
            bodyPivot.add(kerchief);
            kerchiefGeo.dispose();

            const charmGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.008 * S, 0.008 * S, 2, 2.2);
            const charm = makeMesh('cat_neckerchief_charm', charmGeo, matBell, false);
            charm.position.set(0, -0.004 * S, L.halfL * 0.64 + 0.084 * S);
            charm.rotation.set(0.28, 0, Math.PI * 0.25);
            bodyPivot.add(charm);
            charmGeo.dispose();
        }
    }

    const pawGeo = makeRoundedBox(0.054 * S, 0.030 * S, 0.062 * S, 0.013 * S, 2, 2.25);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.023 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const legMat = (prefix === 'f' && side === 'l') ? matOrange : (prefix === 'r' && side === 'r') ? matDark : matWhite;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, legMat, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.033 * S, rJoint: 0.027 * S, rEnd: 0.023 * S, chubbyFlare: 0.20, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            const paw = makeMesh(`cat_paw_${prefix}${side}`, pawGeo, matWhite);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.028 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-45, 45] }
    }));
    const tailRes = makeSkinnedTube(
        'cat_tail',
        [
            [0, 0, 0.032 * S],
            [0, 0.024 * S, -0.024 * S],
            [0, 0.094 * S, -0.066 * S],
            [0, 0.164 * S, -0.050 * S],
            [0, 0.194 * S, -0.018 * S]
        ],
        [0.023 * S, 0.026 * S, 0.024 * S, 0.022 * S, 0.018 * S],
        matDark,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.004 * S, 0.056 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_cat_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_cat_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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