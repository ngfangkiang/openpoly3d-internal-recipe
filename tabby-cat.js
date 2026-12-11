// Asset: tabby_cat | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Kawaii vinyl_chibi Mochi Tabby Cat with flush dorsal stripes, forehead M decal,
// articulated ears/jaw/tail/limbs, synced glTF 2.0 facial morphs, and collar variants.

export const meta = {
    id: 'tabby_cat',
    name: 'Mochi Tabby Cat',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'cat', 'tabby', 'feline', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orange_marmalade', options: ['orange_marmalade', 'silver_mackerel', 'brown_classic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.22, max: 0.30, step: 0.02 },
        collarStyle: { type: 'select', group: 'structure', default: 'bell_bow', options: ['bell_bow', 'bandana', 'none'] },
        hasWhiskers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Marmalade Tabby', values: { colorway: 'orange_marmalade', accentColor: '', bodyLength: 0.26, collarStyle: 'bell_bow', hasWhiskers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Kitten', values: { colorway: 'orange_marmalade', accentColor: '', bodyLength: 0.22, collarStyle: 'none', hasWhiskers: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Loaf Cat', values: { colorway: 'brown_classic', accentColor: '', bodyLength: 0.30, collarStyle: 'bell_bow', hasWhiskers: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Silver Tabby', values: { colorway: 'silver_mackerel', accentColor: '#00E5FF', bodyLength: 0.26, collarStyle: 'bandana', hasWhiskers: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bandana Stray', values: { colorway: 'silver_mackerel', accentColor: '#FF9E2C', bodyLength: 0.28, collarStyle: 'bandana', hasWhiskers: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cat_scratching_post', 'cozy_pet_bed', 'ceramic_fish_bowl', 'yarn_ball_toy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, makeCanvasDecal, mountSurfaceDecal,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orange_marmalade', 'silver_mackerel', 'brown_classic'], 'orange_marmalade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.22, 0.30, 0.26);
    const collarStyle = pick(options.collarStyle, ['bell_bow', 'bandana', 'none'], 'bell_bow');
    const hasWhiskers = options.hasWhiskers !== undefined ? Boolean(options.hasWhiskers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, collarStyle, hasWhiskers, nightMode, scale: S });

    const PALETTES = {
        orange_marmalade: { coat: '#E89B4C', stripe: '#B85D22', belly: '#FFF6E5', earInner: '#F7A8A0', nose: '#E88388', collar: '#C93B4B', bell: '#E6B84C', glow: '#FF9E2C' },
        silver_mackerel: { coat: '#BCC5D1', stripe: '#525B68', belly: '#F4F7FA', earInner: '#F2B2B8', nose: '#D98C96', collar: '#2F6FD6', bell: '#D4A24C', glow: '#00E5FF' },
        brown_classic: { coat: '#9B7653', stripe: '#4F3624', belly: '#F2E5D2', earInner: '#E5A29B', nose: '#C97B7E', collar: '#3B8C5A', bell: '#E6B84C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orange_marmalade;
    const bellHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.194 * S,
        craniumW: 0.226 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.094 * S,
        chestRy: 0.090 * S,
        legLen: 0.104 * S,
        hipY: 0.144 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matCoat = makeMat('mat_cat_coat', 'organic_skin', { color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matStripe = makeMat('mat_cat_stripe', 'organic_skin', { color: pal.stripe, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matBelly = makeMat('mat_cat_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matEarInner = makeMat('mat_cat_ear_inner', 'organic_skin', { color: pal.earInner, roughness: 0.50, metalness: 0.0 });
    const matNose = makeMat('mat_cat_nose', 'organic_skin', { color: pal.nose, roughness: 0.36, metalness: 0.02 });
    const matBlush = makeMat('mat_cat_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matEye = makeMat('mat_cat_eye', 'glass_clear', { color: '#1A1D24', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_cat_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matWhisker = makeMat('mat_cat_whisker', 'secondary_trim', { color: '#FFF8EC', roughness: 0.44, metalness: 0.02 });
    const matCollar = makeMat('mat_cat_collar', 'cloth_accent', { color: pal.collar, roughness: 0.72, metalness: 0.04, microKind: 'cloth_fold' });
    const matBell = makeMat('mat_cat_bell', 'emissive_core', {
        color: pal.bell, roughness: 0.22, metalness: 0.52,
        emissive: bellHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: bellHex, dayEmissiveIntensity: 0.15, nightEmissive: bellHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matForeheadM = makeCanvasDecal('mat_cat_forehead_m', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFFFFF';
        const bars = [
            { x: w * 0.50, y: h * 0.22, rw: w * 0.075, rh: h * 0.54, rot: 0 },
            { x: w * 0.28, y: h * 0.28, rw: w * 0.068, rh: h * 0.48, rot: -0.26 },
            { x: w * 0.72, y: h * 0.28, rw: w * 0.068, rh: h * 0.48, rot: 0.26 }
        ];
        for (const b of bars) {
            ctx.save();
            ctx.translate(b.x, b.y + b.rh * 0.5);
            ctx.rotate(b.rot);
            ctx.beginPath();
            ctx.ellipse(0, 0, b.rw, b.rh * 0.5, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }, { size: 256, tint: pal.stripe, roughness: 0.48, metalness: 0.02, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orange_marmalade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cat_coat) matByName.mat_cat_coat.color.set(p.coat);
        if (matByName.mat_cat_stripe) matByName.mat_cat_stripe.color.set(p.stripe);
        if (matByName.mat_cat_forehead_m) matByName.mat_cat_forehead_m.color.set(p.stripe);
        if (matByName.mat_cat_belly) matByName.mat_cat_belly.color.set(p.belly);
        if (matByName.mat_cat_ear_inner) matByName.mat_cat_ear_inner.color.set(p.earInner);
        if (matByName.mat_cat_nose) matByName.mat_cat_nose.color.set(p.nose);
        if (matByName.mat_cat_collar) matByName.mat_cat_collar.color.set(p.collar);
        if (matByName.mat_cat_bell) {
            matByName.mat_cat_bell.color.set(p.bell);
            setDayEmissive(matByName.mat_cat_bell, g, 0.15);
            setNightEmissive(matByName.mat_cat_bell, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 0.99, 0.014 * S, { dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08 });
    bodyPivot.add(markNamedPart(makeMesh('cat_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.82);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.62, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('cat_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const chestFluffGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.15, scaleY: 1.05, scaleZ: 0.72 });
    const chestFluff = makeMesh('cat_chest_fluff', chestFluffGeo, matBelly);
    chestFluff.position.set(0, sFront.cy - 0.014 * S, L.halfL * 0.78);
    bodyPivot.add(chestFluff);
    chestFluffGeo.dispose();

    const stripeBands = [
        { name: 'cat_stripe_front', z0: L.halfL * 0.24, z1: L.halfL * 0.50, span: 112 },
        { name: 'cat_stripe_mid', z0: -L.halfL * 0.14, z1: L.halfL * 0.12, span: 122 },
        { name: 'cat_stripe_rear', z0: -L.halfL * 0.54, z1: -L.halfL * 0.28, span: 110 }
    ];
    for (const sb of stripeBands) {
        const sg = makeConformedSaddlePad(torsoSpec, sb.z0, sb.z1, {
            segZ: 6, segA: 14, spanAngleDeg: sb.span, thickness: 0.0024 * S, clearance: -0.0004 * S
        });
        bodyPivot.add(makeMesh(sb.name, sg, matStripe));
        sg.dispose();
    }

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.70], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.058 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.065, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('cat_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    mountSurfaceDecal('cat_forehead_mark', headMesh, matForeheadM, [0.068 * S, 0.044 * S], {
        face: '+z', surfaceOffset: 0.0038 * S, offsetUV: [0, 0.052 * S], conformToSurface: 'auto', parent: headPivot
    });

    const rEye = 0.142 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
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
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.28, scaleY: 0.82, scaleZ: 0.72 });
    const noseMesh = makeMesh('cat_nose', noseGeo, matNose, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.16, scaleY: 0.86, scaleZ: 0.76 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`cat_muzzle_${side}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, 0.070 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    });
    const tongueGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.25 });
    const tongueMesh = makeMesh('cat_tongue', tongueGeo, matEarInner, false);
    tongueMesh.position.set(0, -0.003 * S, 0.016 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`cat_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 40, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    if (hasWhiskers) {
        const whiskerSpec = [
            { tag: 'top', yOff: 0.009 * S, zOff: 0.002 * S, tipY: 0.015 * S, len: 0.056 * S },
            { tag: 'mid', yOff: 0.0, zOff: 0.004 * S, tipY: 0.001 * S, len: 0.062 * S },
            { tag: 'bot', yOff: -0.009 * S, zOff: 0.001 * S, tipY: -0.014 * S, len: 0.052 * S }
        ];
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            for (const ws of whiskerSpec) {
                const wPts = [
                    [sgn * 0.068 * S, -0.026 * S + ws.yOff, 0.072 * S + ws.zOff],
                    [sgn * (0.068 * S + ws.len * 0.55), -0.026 * S + ws.yOff + ws.tipY * 0.45, 0.072 * S + ws.zOff - 0.005 * S],
                    [sgn * (0.068 * S + ws.len), -0.026 * S + ws.yOff + ws.tipY, 0.072 * S + ws.zOff - 0.014 * S]
                ];
                const wg = makeTaperedTube(wPts, [0.0028 * S, 0.0020 * S, 0.0010 * S], 6, 5);
                headPivot.add(makeMesh(`cat_whisker_${side}_${ws.tag}`, wg, matWhisker, false));
                wg.dispose();
            }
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

    const earOuterGeo = makeBeveledExtrude([[-0.038 * S, 0], [0.038 * S, 0], [0, 0.098 * S]], 0.024 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.015 * S });
    const earInnerGeo = makeBeveledExtrude([[-0.022 * S, 0.008 * S], [0.022 * S, 0.008 * S], [0, 0.068 * S]], 0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.009 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.068 * S, 0.066 * S, 0.008 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? 0.36 : -0.16;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.08, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`cat_ear_${side}`, earOuterGeo, matCoat);
        earMesh.position.set(0, -0.016 * S, 0);
        earOff.add(earMesh);
        const earIn = makeMesh(`cat_ear_inner_${side}`, earInnerGeo, matEarInner, false);
        earIn.position.set(0, -0.014 * S, 0.011 * S);
        earOff.add(earIn);
    }
    earOuterGeo.dispose(); earInnerGeo.dispose();

    if (collarStyle !== 'none') {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.082 * S, 0.038 * S - Math.cos(a) * 0.020 * S, L.halfL * 0.64 + Math.cos(a) * 0.072 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('cat_collar_band', collarGeo, matCollar));
        collarGeo.dispose();

        if (collarStyle === 'bell_bow') {
            const rBell = 0.021 * S;
            const bellMesh = makeMesh('cat_collar_bell', new THREE.SphereGeometry(rBell, 10, 8), matBell, false);
            bellMesh.position.set(0.016 * S, 0.004 * S, L.halfL * 0.64 + 0.082 * S);
            bodyPivot.add(bellMesh);

            const bowLoopGeo = makeRoundedBox(0.028 * S, 0.018 * S, 0.012 * S, 0.007 * S, 2, 2.2);
            for (const sgn of [-1, 1]) {
                const loopM = makeMesh(`cat_collar_bow_${sgn > 0 ? 'l' : 'r'}`, bowLoopGeo, matCollar);
                loopM.position.set(0.016 * S + sgn * 0.018 * S, 0.022 * S, L.halfL * 0.64 + 0.078 * S);
                loopM.rotation.z = sgn * -0.18;
                bodyPivot.add(loopM);
            }
            bowLoopGeo.dispose();

            const bowKnotGeo = makeSmoothBlob(0.009 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.9 });
            const bowKnot = makeMesh('cat_collar_bow_knot', bowKnotGeo, matCollar);
            bowKnot.position.set(0.016 * S, 0.022 * S, L.halfL * 0.64 + 0.081 * S);
            bodyPivot.add(bowKnot);
            bowKnotGeo.dispose();
        } else if (collarStyle === 'bandana') {
            const bandGeo = makeBeveledExtrude([[-0.056 * S, 0.028 * S], [0.056 * S, 0.028 * S], [0, -0.042 * S]], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S });
            const bandanaMesh = makeMesh('cat_bandana_bib', bandGeo, matCollar);
            bandanaMesh.position.set(0, -0.006 * S, L.halfL * 0.64 + 0.076 * S);
            bandanaMesh.rotation.x = 0.24;
            bodyPivot.add(bandanaMesh);
            bandGeo.dispose();

            const tagGeo = makeRoundedBox(0.020 * S, 0.020 * S, 0.008 * S, 0.006 * S, 2, 2.2);
            const tagMesh = makeMesh('cat_bandana_charm', tagGeo, matBell, false);
            tagMesh.position.set(-0.024 * S, 0.008 * S, L.halfL * 0.64 + 0.084 * S);
            tagMesh.rotation.z = 0.35;
            bodyPivot.add(tagMesh);
            tagGeo.dispose();
        }
    }

    const pawGeo = makeRoundedBox(0.055 * S, 0.032 * S, 0.062 * S, 0.014 * S, 2, 2.25);
    const toeGeo = makeSmoothBlob(0.011 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 0.95, scaleY: 0.78, scaleZ: 1.10 });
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
                rTop: 0.033 * S, rJoint: 0.027 * S, rEnd: 0.023 * S, chubbyFlare: 0.20, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`cat_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            const toe = makeMesh(`cat_paw_toe_${prefix}${side}`, toeGeo, matBelly, false);
            toe.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.012 * S, leg.endLocalPos[2] + 0.036 * S);
            leg.lowerBone.add(toe);
        }
    }
    pawGeo.dispose(); toeGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.026 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRes = makeSkinnedTube(
        'cat_tail',
        [
            [0, 0, 0.018 * S],
            [0, 0.042 * S, -0.068 * S],
            [0, 0.125 * S, -0.095 * S],
            [0, 0.175 * S, -0.055 * S]
        ],
        [0.024 * S, 0.026 * S, 0.025 * S, 0.020 * S],
        matCoat,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    const tailRingGeo = new THREE.TorusGeometry(0.0235 * S, 0.0055 * S, 6, 12);
    if (tailRes.bones[1]) {
        const ringA = makeMesh('cat_tail_stripe_1', tailRingGeo, matStripe, false);
        ringA.rotation.x = Math.PI * 0.35;
        tailRes.bones[1].add(ringA);
    }
    if (tailRes.bones[2]) {
        const ringB = makeMesh('cat_tail_stripe_2', tailRingGeo, matStripe, false);
        ringB.rotation.x = Math.PI * 0.55;
        tailRes.bones[2].add(ringB);
    }
    tailRingGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.024 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_cat_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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