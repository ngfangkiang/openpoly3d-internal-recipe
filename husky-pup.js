// Asset: husky_pup | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Siberian Husky designer vinyl pet with ice-blue eyes, flush dorsal mantle, snow goggles, bandana/harness & synced facial morphs.

export const meta = {
    id: 'husky_pup',
    name: 'Siberian Husky Pup',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'husky', 'dog', 'arctic', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_slate', options: ['classic_slate', 'copper_red', 'agouti_silver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.24, max: 0.31, step: 0.01 },
        collarStyle: { type: 'select', group: 'structure', default: 'scarf_bandana', options: ['scarf_bandana', 'sled_harness', 'none'] },
        hasSnowGoggles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arctic Husky', values: { colorway: 'classic_slate', accentColor: '', bodyLength: 0.27, collarStyle: 'scarf_bandana', hasSnowGoggles: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Husky', values: { colorway: 'classic_slate', accentColor: '', bodyLength: 0.24, collarStyle: 'none', hasSnowGoggles: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sled Leader', values: { colorway: 'copper_red', accentColor: '', bodyLength: 0.31, collarStyle: 'sled_harness', hasSnowGoggles: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Aurora Scout', values: { colorway: 'agouti_silver', accentColor: '#00E5FF', bodyLength: 0.27, collarStyle: 'sled_harness', hasSnowGoggles: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Copper Bandana', values: { colorway: 'copper_red', accentColor: '#FF9E2C', bodyLength: 0.29, collarStyle: 'scarf_bandana', hasSnowGoggles: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arctic_sled_crate', 'cozy_pet_bed', 'food_bowl_kibble', 'snowy_pine_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeConformedSaddlePad,
        makeCurvedPatch, makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, makeRoundedBox, makeCanvasDecal,
        mountSurfaceDecal, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_slate', 'copper_red', 'agouti_silver'], 'classic_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.31, 0.27);
    const collarStyle = pick(options.collarStyle, ['scarf_bandana', 'sled_harness', 'none'], 'scarf_bandana');
    const hasSnowGoggles = options.hasSnowGoggles !== undefined ? Boolean(options.hasSnowGoggles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, collarStyle, hasSnowGoggles, nightMode, scale: S });

    const PALETTES = {
        classic_slate: {
            coat: '#4A5464', mantle: '#343C48', belly: '#F5F9FC', earInner: '#E7B4AE',
            iris: '#5ED3FF', collar: '#C93B4B', harness: '#2F6FD6', goggleFrame: '#3A414A',
            goggleLens: '#5ED3FF', glow: '#00E5FF'
        },
        copper_red: {
            coat: '#B45F3C', mantle: '#8A4328', belly: '#FFF7EC', earInner: '#F0BFB4',
            iris: '#69D8FF', collar: '#3B8C5A', harness: '#5A3A22', goggleFrame: '#4C3B32',
            goggleLens: '#FF9E2C', glow: '#FF9E2C'
        },
        agouti_silver: {
            coat: '#76808E', mantle: '#4D5562', belly: '#EEF5FB', earInner: '#E6B7B5',
            iris: '#7FE6FF', collar: '#2F6FD6', harness: '#3A414A', goggleFrame: '#525964',
            goggleLens: '#7FE6FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.205 * S,
        headLen: 0.212 * S,
        craniumW: 0.232 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.098 * S,
        chestRy: 0.094 * S,
        legLen: 0.108 * S,
        hipY: 0.150 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matCoat = makeMat('mat_husky_coat', 'organic_skin', { color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.08 });
    const matMantle = makeMat('mat_husky_mantle', 'organic_skin', { color: pal.mantle, roughness: 0.48, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_husky_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matEarInner = makeMat('mat_husky_ear_inner', 'organic_skin', { color: pal.earInner, roughness: 0.50, metalness: 0.0 });
    const matEye = makeMat('mat_husky_eye', 'glass_clear', { color: '#161A22', roughness: 0.07, metalness: 0.10 });
    const matIris = makeMat('mat_husky_iris', 'glass_clear', { color: pal.iris, roughness: 0.09, metalness: 0.14 });
    const matCatchlight = makeMat('mat_husky_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_husky_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTongue = makeMat('mat_husky_tongue', 'organic_skin', { color: '#F27D8D', roughness: 0.44, metalness: 0.0 });
    const matCollar = makeMat('mat_husky_collar', 'cloth_accent', { color: pal.collar, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold' });
    const matHarness = makeMat('mat_husky_harness', 'secondary_trim', { color: pal.harness, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matHardware = makeMat('mat_husky_hardware', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.85 });
    const matGoggleFrame = makeMat('mat_husky_goggle_frame', 'secondary_trim', { color: pal.goggleFrame, roughness: 0.42, metalness: 0.18 });
    const matGoggleLens = makeMat('mat_husky_goggle_lens', 'glass_clear', { color: pal.goggleLens, roughness: 0.09, metalness: 0.24, hdrClearcoat: 0.9 });
    const matBeacon = makeMat('mat_husky_beacon', 'emissive_core', {
        color: '#E6B84C', roughness: 0.24, metalness: 0.52,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('decal_husky_tag', (ctx, w, h) => {
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(w * 0.5, h * 0.5);
            ctx.lineTo(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * w * 0.28);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_husky_coat) matByName.mat_husky_coat.color.set(p.coat);
        if (matByName.mat_husky_mantle) matByName.mat_husky_mantle.color.set(p.mantle);
        if (matByName.mat_husky_belly) matByName.mat_husky_belly.color.set(p.belly);
        if (matByName.mat_husky_ear_inner) matByName.mat_husky_ear_inner.color.set(p.earInner);
        if (matByName.mat_husky_iris) matByName.mat_husky_iris.color.set(p.iris);
        if (matByName.mat_husky_collar) matByName.mat_husky_collar.color.set(p.collar);
        if (matByName.mat_husky_harness) matByName.mat_husky_harness.color.set(p.harness);
        if (matByName.mat_husky_goggle_frame) matByName.mat_husky_goggle_frame.color.set(p.goggleFrame);
        if (matByName.mat_husky_goggle_lens) matByName.mat_husky_goggle_lens.color.set(p.goggleLens);
        if (matByName.mat_husky_beacon) {
            setDayEmissive(matByName.mat_husky_beacon, g, 0.12);
            setNightEmissive(matByName.mat_husky_beacon, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 0.99, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('husky_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const mantleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.78, L.halfL * 0.70, {
        segZ: 10, segA: 14, spanAngleDeg: 148, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('husky_saddle_coat', mantleGeo, matMantle));
    mantleGeo.dispose();

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.42, L.torsoLen * 0.66, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.88 });
    const bellyPatch = makeMesh('husky_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const ruffGeo = makeSmoothBlob(0.064 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.18, scaleY: 0.96, scaleZ: 0.72 });
    const chestRuff = makeMesh('husky_chest_fluff', ruffGeo, matBelly);
    chestRuff.position.set(0, sFront.cy - sFront.ry * 0.14, L.halfL * 0.78);
    bodyPivot.add(chestRuff);
    ruffGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.062 * S, 0.032 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.11, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('husky_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.14 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const irisGeo = new THREE.SphereGeometry(rEye * 0.76, 10, 8);
    irisGeo.scale(0.96, 1.04, 0.36);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.25, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`husky_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const irisM = makeMesh(`husky_iris_${side}`, irisGeo, matIris, false);
        irisM.userData.aoOccluder = false;
        irisM.userData.aoReceiver = false;
        irisM.position.set(0, -rEye * 0.10, rEye * 0.24);
        const clA = makeMesh(`husky_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.43);
        const clB = makeMesh(`husky_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.43);
        eyeM.add(irisM, clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); irisGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const browGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.42 });
    const browMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const browM = makeMesh(`husky_brow_dot_${side}`, browGeo, matBelly, false);
        browM.userData.aoOccluder = false;
        snapToSurface(browM, headMesh, { parent: headPivot, azimuthDeg: sgn * 22, elevationDeg: 17, normalOffset: -0.001 * S });
        browMeshes[side] = browM;
    }
    browGeo.dispose();

    const noseGeo = makeSmoothBlob(0.0155 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.78 });
    const noseMesh = makeMesh('husky_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.021 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.90, scaleZ: 0.82 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`husky_muzzle_${side}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -21, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const cheekGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.15, scaleY: 0.84, scaleZ: 0.70 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheek = makeMesh(`husky_cheek_tuft_${side}`, cheekGeo, matBelly);
        snapToSurface(cheek, headMesh, { parent: headPivot, azimuthDeg: sgn * 62, elevationDeg: -18, normalOffset: -0.008 * S });
    }
    cheekGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`husky_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, 0.068 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    });
    const chinGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.05 });
    const chinMesh = makeMesh('husky_chin_jaw', chinGeo, matBelly);
    chinMesh.position.set(0, -0.006 * S, 0.012 * S);
    jawPivot.add(chinMesh);
    chinGeo.dispose();

    const tongueGeo = makeRoundedBox(0.018 * S, 0.008 * S, 0.022 * S, 0.003 * S, 2, 2.3);
    const tongueMesh = makeMesh('husky_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, 0.002 * S, 0.024 * S);
    tongueMesh.rotation.x = 0.28;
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

    const earGeo = makeBeveledExtrude([[-0.036 * S, 0], [0.036 * S, 0], [0, 0.104 * S]], 0.024 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.015 * S });
    const earInGeo = makeBeveledExtrude([[-0.022 * S, 0.008 * S], [0.022 * S, 0.008 * S], [0, 0.076 * S]], 0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.009 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.066 * S, 0.070 * S, 0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? 0.30 : -0.14;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.07, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earM = makeMesh(`husky_ear_${side}`, earGeo, matMantle);
        earM.position.set(0, -0.014 * S, 0);
        const earIn = makeMesh(`husky_ear_inner_${side}`, earInGeo, matEarInner, false);
        earIn.position.set(0, -0.010 * S, 0.010 * S);
        earOff.add(earM, earIn);
    }
    earGeo.dispose(); earInGeo.dispose();

    if (hasSnowGoggles) {
        const gogglePts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            gogglePts.push([Math.sin(a) * (L.craniumW * 0.50), 0.044 * S - Math.cos(a) * 0.012 * S, Math.cos(a) * (L.headLen * 0.47)]);
        }
        const gStrapGeo = makeTaperedTube(gogglePts, 0.009 * S, 20, 8, { closed: true, profile: 'strap' });
        headPivot.add(makeMesh('husky_goggle_strap', gStrapGeo, matHarness));
        gStrapGeo.dispose();

        const gFrameGeo = makeRoundedBox(0.056 * S, 0.038 * S, 0.020 * S, 0.011 * S, 2, 2.35);
        const gLensGeo = makeRoundedBox(0.044 * S, 0.028 * S, 0.010 * S, 0.008 * S, 2, 2.35);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const frame = makeMesh(`husky_goggle_frame_${side}`, gFrameGeo, matGoggleFrame);
            const lens = makeMesh(`husky_goggle_lens_${side}`, gLensGeo, matGoggleLens, false);
            lens.position.set(0, 0, 0.008 * S);
            frame.add(lens);
            snapToSurface(frame, headMesh, { parent: headPivot, azimuthDeg: sgn * 24, elevationDeg: 32, normalOffset: 0.002 * S, rollDeg: 3 });
        }
        gFrameGeo.dispose(); gLensGeo.dispose();

        const bridgeGeo = makeRoundedBox(0.026 * S, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.2);
        const bridge = makeMesh('husky_goggle_bridge', bridgeGeo, matGoggleFrame);
        snapToSurface(bridge, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: 33, normalOffset: 0.006 * S, rollDeg: 3 });
        bridgeGeo.dispose();
    }

    if (collarStyle === 'scarf_bandana') {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.086 * S, 0.036 * S - Math.cos(a) * 0.020 * S, L.halfL * 0.64 + Math.cos(a) * 0.076 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.015 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('husky_bandana_strap', collarGeo, matCollar));
        collarGeo.dispose();

        const bibGeo = makeBeveledExtrude([[-0.056 * S, 0.024 * S], [0.056 * S, 0.024 * S], [0.006 * S, -0.052 * S]], 0.012 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.012 * S });
        const bibMesh = makeMesh('husky_bandana_bib', bibGeo, matCollar);
        bibMesh.position.set(0.008 * S, -0.008 * S, L.halfL * 0.64 + 0.078 * S);
        bibMesh.rotation.set(0.24, 0.08, -0.06);
        bodyPivot.add(bibMesh);
        bibGeo.dispose();

        const knotGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.2, scaleY: 0.85, scaleZ: 0.9 });
        const knot = makeMesh('husky_bandana_knot', knotGeo, matCollar);
        knot.position.set(-0.078 * S, 0.028 * S, L.halfL * 0.64 + 0.020 * S);
        bodyPivot.add(knot);
        knotGeo.dispose();

        const rTag = 0.016 * S;
        const tagPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            tagPts.push([Math.cos(a) * rTag, Math.sin(a) * rTag]);
        }
        const tagGeo = makeBeveledExtrude(tagPts, 0.006 * S, 0.002 * S, { axis: 'z' });
        const tagMedal = makeMesh('husky_tag_medal', tagGeo, matBeacon, false);
        tagMedal.position.set(0.018 * S, 0.004 * S, L.halfL * 0.64 + 0.090 * S);
        bodyPivot.add(tagMedal);
        tagGeo.dispose();
        mountSurfaceDecal('husky_tag_decal', tagMedal, matTagDecal, [rTag * 1.75, rTag * 1.75], {
            face: '+z', shape: 'circle', surfaceOffset: 0.002 * S, parent: tagMedal
        });
    } else if (collarStyle === 'sled_harness') {
        const neckLoopPts = [];
        const girthPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            neckLoopPts.push([Math.sin(a) * 0.088 * S, 0.036 * S - Math.cos(a) * 0.020 * S, L.halfL * 0.64 + Math.cos(a) * 0.078 * S]);
            girthPts.push([Math.sin(a) * (sMid.rx + 0.006 * S), sMid.cy + Math.cos(a) * (sMid.ry + 0.006 * S), -0.012 * S]);
        }
        const neckLoopGeo = makeTaperedTube(neckLoopPts, 0.012 * S, 18, 8, { closed: true, profile: 'strap' });
        const girthGeo = makeTaperedTube(girthPts, 0.012 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('husky_harness_neck', neckLoopGeo, matHarness));
        bodyPivot.add(makeMesh('husky_harness_girth', girthGeo, matHarness));
        neckLoopGeo.dispose(); girthGeo.dispose();

        const spineGeo = makeTaperedTube([
            [0, sFront.topY + 0.004 * S, L.halfL * 0.62],
            [0, sMid.topY + 0.008 * S, -0.012 * S],
            [0, sRear.topY + 0.004 * S, -L.halfL * 0.66]
        ], 0.013 * S, 12, 8, { profile: 'strap' });
        bodyPivot.add(makeMesh('husky_harness_spine', spineGeo, matHarness));
        spineGeo.dispose();

        const buckleGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.022 * S, 0.004 * S, 2, 2.2);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const buckle = makeMesh(`husky_harness_buckle_${side}`, buckleGeo, matHardware);
            buckle.position.set(sgn * (sMid.rx + 0.010 * S), sMid.cy + 0.018 * S, -0.012 * S);
            bodyPivot.add(buckle);
        }
        buckleGeo.dispose();

        const beaconGeo = makeRoundedBox(0.028 * S, 0.014 * S, 0.032 * S, 0.005 * S, 2, 2.3);
        const beacon = makeMesh('husky_harness_beacon', beaconGeo, matBeacon, false);
        beacon.position.set(0, sMid.topY + 0.012 * S, -0.012 * S);
        bodyPivot.add(beacon);
        beaconGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.066 * S, 0.014 * S, 2, 2.25);
    const sockGeo = makeRoundedBox(0.044 * S, 0.024 * S, 0.046 * S, 0.011 * S, 2, 2.2);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.024 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.035 * S, rJoint: 0.028 * S, rEnd: 0.024 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const sock = makeMesh(`husky_sock_${prefix}${side}`, sockGeo, matBelly);
            sock.position.set(leg.endLocalPos[0], leg.endLocalPos[1] + 0.008 * S, leg.endLocalPos[2]);
            leg.lowerBone.add(sock);

            const paw = makeMesh(`husky_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose(); sockGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.032 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRes = makeSkinnedTube(
        'husky_tail',
        [[0, -0.006 * S, 0.032 * S], [0, 0.048 * S, -0.054 * S], [0, 0.118 * S, -0.044 * S], [0, 0.132 * S, 0.004 * S]],
        [0.026 * S, 0.038 * S, 0.034 * S, 0.020 * S],
        matMantle,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }
    const tailTipGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.95, scaleY: 0.92, scaleZ: 1.18 });
    const tailTip = makeMesh('husky_tail_tip', tailTipGeo, matBelly);
    tailTip.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1], tailRes.tipLocalPos[2]);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.50, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.004 * S, 0.036 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_husky_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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