// Asset: cozy_mochi_cat | Pack: pet_companion | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'cozy_mochi_cat',
    name: 'Cozy Mochi Cat',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'cat', 'kitty', 'tabby', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ginger_tabby', options: ['ginger_tabby', 'calico_cream', 'tuxedo_midnight', 'sakura_ragdoll'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.25, min: 0.22, max: 0.29, step: 0.01 },
        earCollarStyle: { type: 'select', group: 'structure', default: 'bell_ribbon', options: ['bell_ribbon', 'scarf_bandana', 'none'] },
        hasStripes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ginger Tabby', values: { colorway: 'ginger_tabby', accentColor: '', bodyLength: 0.25, earCollarStyle: 'bell_ribbon', hasStripes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Kitten', values: { colorway: 'sakura_ragdoll', accentColor: '', bodyLength: 0.22, earCollarStyle: 'none', hasStripes: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Calico', values: { colorway: 'calico_cream', accentColor: '', bodyLength: 0.29, earCollarStyle: 'scarf_bandana', hasStripes: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Tuxedo', values: { colorway: 'tuxedo_midnight', accentColor: '#00E5FF', bodyLength: 0.25, earCollarStyle: 'bell_ribbon', hasStripes: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bandana Kitty', values: { colorway: 'calico_cream', accentColor: '#FF9E2C', bodyLength: 0.27, earCollarStyle: 'scarf_bandana', hasStripes: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cozy_cat_tree', 'ceramic_fish_bowl', 'yarn_ball_toy', 'plush_pet_cushion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ginger_tabby', 'calico_cream', 'tuxedo_midnight', 'sakura_ragdoll'], 'ginger_tabby');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.22, 0.29, 0.25);
    const earCollarStyle = pick(options.earCollarStyle, ['bell_ribbon', 'scarf_bandana', 'none'], 'bell_ribbon');
    const hasStripes = options.hasStripes !== undefined ? Boolean(options.hasStripes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, earCollarStyle, hasStripes, nightMode, scale: S });

    const PALETTES = {
        ginger_tabby: { coat: '#E69A52', belly: '#FFF6E5', stripe: '#B8652A', earInner: '#F4A6A6', nose: '#E88388', collar: '#C93B4B', bell: '#E6B84C', glow: '#FF9E2C', whisker: '#FFF4E0' },
        calico_cream: { coat: '#F6E8D5', belly: '#FFFFFF', stripe: '#D67B3A', earInner: '#F7B2B2', nose: '#E88B90', collar: '#3B8C5A', bell: '#E6B84C', glow: '#FF9E2C', whisker: '#5A4A42' },
        tuxedo_midnight: { coat: '#323846', belly: '#F4F7FA', stripe: '#222630', earInner: '#E89BA5', nose: '#F098A4', collar: '#2F6FD6', bell: '#D4A24C', glow: '#00E5FF', whisker: '#EEF5FB' },
        sakura_ragdoll: { coat: '#F2E7E4', belly: '#FFFBF9', stripe: '#A88E8A', earInner: '#F6A8B8', nose: '#EE8C9B', collar: '#E06C88', bell: '#F2C15A', glow: '#FF3B6B', whisker: '#8C7A78' }
    };
    const pal = PALETTES[colorway] || PALETTES.ginger_tabby;
    const bellHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.208 * S,
        craniumW: 0.236 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.094 * S,
        chestRy: 0.090 * S,
        legLen: 0.102 * S,
        hipY: 0.142 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        pawW: 0.058 * S,
        pawH: 0.030 * S,
        pawD: 0.064 * S
    });

    const matCoat = makeMat('mat_cat_coat', 'organic_skin', { color: pal.coat, roughness: 0.45, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_cat_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matStripe = makeMat('mat_cat_stripe', 'organic_skin', { color: pal.stripe, roughness: 0.50, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matEarInner = makeMat('mat_cat_ear_inner', 'organic_skin', { color: pal.earInner, roughness: 0.52, metalness: 0.0 });
    const matNose = makeMat('mat_cat_nose', 'organic_skin', { color: pal.nose, roughness: 0.36, metalness: 0.02 });
    const matEye = makeMat('mat_cat_eye', 'glass_clear', { color: '#181B22', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_cat_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_cat_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matWhisker = makeMat('mat_cat_whisker', 'secondary_trim', { color: pal.whisker, roughness: 0.42, metalness: 0.02 });
    const matCollar = makeMat('mat_cat_collar', 'cloth_accent', { color: pal.collar, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold' });
    const matBell = makeMat('mat_cat_bell', 'emissive_core', {
        color: pal.bell, roughness: 0.22, metalness: 0.54,
        emissive: bellHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: bellHex, dayEmissiveIntensity: 0.15,
        nightEmissive: bellHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matForeheadMark = makeCanvasDecal('mat_cat_forehead_mark', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.lineWidth = Math.round(w * 0.085);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.20);
        ctx2d.lineTo(w * 0.50, h * 0.80);
        ctx2d.moveTo(w * 0.26, h * 0.28);
        ctx2d.quadraticCurveTo(w * 0.30, h * 0.58, w * 0.24, h * 0.78);
        ctx2d.moveTo(w * 0.74, h * 0.28);
        ctx2d.quadraticCurveTo(w * 0.70, h * 0.58, w * 0.76, h * 0.78);
        ctx2d.stroke();
    }, { width: 256, height: 128, roughness: 0.50, metalness: 0.0, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ginger_tabby;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cat_coat) matByName.mat_cat_coat.color.set(p.coat);
        if (matByName.mat_cat_belly) matByName.mat_cat_belly.color.set(p.belly);
        if (matByName.mat_cat_stripe) matByName.mat_cat_stripe.color.set(p.stripe);
        if (matByName.mat_cat_ear_inner) matByName.mat_cat_ear_inner.color.set(p.earInner);
        if (matByName.mat_cat_nose) matByName.mat_cat_nose.color.set(p.nose);
        if (matByName.mat_cat_whisker) matByName.mat_cat_whisker.color.set(p.whisker);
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

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 0.98, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('cat_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.88);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.34, L.torsoLen * 0.62, 0.007 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('cat_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const bibGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.18, scaleY: 1.02, scaleZ: 0.58 });
    const chestBib = makeMesh('cat_chest_bib', bibGeo, matBelly);
    chestBib.position.set(0, sFront.cy - sFront.ry * 0.14, L.halfL * 0.86);
    bodyPivot.add(chestBib);
    bibGeo.dispose();

    if (hasStripes) {
        const stripeBands = [
            [-L.halfL * 0.52, -L.halfL * 0.34],
            [-L.halfL * 0.12, L.halfL * 0.08],
            [L.halfL * 0.24, L.halfL * 0.42]
        ];
        for (const [idx, [z0, z1]] of stripeBands.entries()) {
            const stGeo = makeConformedSaddlePad(torsoSpec, z0, z1, {
                segZ: 6, segA: 14, spanAngleDeg: 112, thickness: 0.0026 * S, clearance: -0.0004 * S
            });
            bodyPivot.add(makeMesh(`cat_dorsal_stripe_${idx + 1}`, stGeo, matStripe));
            stGeo.dispose();
        }
    }

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.056 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.075, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('cat_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    if (hasStripes) {
        mountSurfaceDecal('cat_forehead_mark', headMesh, matForeheadMark, [0.068 * S, 0.036 * S], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.044 * S], conformToSurface: 'auto', parent: headPivot
        });
    }

    const rEye = 0.145 * L.craniumH;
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
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.28, scaleY: 0.82, scaleZ: 0.72 });
    const noseMesh = makeMesh('cat_nose', noseGeo, matNose, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.86, scaleZ: 0.76 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`cat_muzzle_${side}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.036 * S, L.headLen * 0.44], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 26] }
    });
    const tongueGeo = makeSmoothBlob(0.009 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.25 });
    const tongueMesh = makeMesh('cat_tongue', tongueGeo, matEarInner, false);
    tongueMesh.position.set(0, -0.004 * S, 0.006 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.72, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`cat_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const rWhisker = 0.0022 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [wIdx, elev] of [-14, -19, -24].entries()) {
            const wLen = (0.044 - wIdx * 0.003) * S;
            const wGeo = makeTaperedTube(
                [[0, 0, -0.006 * S], [sgn * wLen * 0.52, (1 - wIdx) * 0.003 * S, 0.004 * S], [sgn * wLen, (1 - wIdx) * 0.004 * S - 0.003 * S, -0.004 * S]],
                [rWhisker, rWhisker * 0.75, rWhisker * 0.35], 6, 5
            );
            const wMesh = makeMesh(`cat_whisker_${side}_${wIdx + 1}`, wGeo, matWhisker, false);
            snapToSurface(wMesh, headMesh, { parent: headPivot, azimuthDeg: sgn * 36, elevationDeg: elev, normalOffset: -0.004 * S });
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

    const earGeo = makeBeveledExtrude([[-0.036 * S, 0], [0.036 * S, 0], [0, 0.094 * S]], 0.022 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.015 * S });
    const earInnerGeo = makeBeveledExtrude([[-0.021 * S, 0], [0.021 * S, 0], [0, 0.058 * S]], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.009 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.068 * S, 0.070 * S, 0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-25, 25] }
        }));
        const tiltZ = side === 'l' ? 0.36 : -0.18;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.07, sgn * 0.14, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`cat_ear_${side}`, earGeo, matCoat);
        earMesh.position.set(0, -0.018 * S, 0);
        earOff.add(earMesh);
        const earIn = makeMesh(`cat_ear_inner_${side}`, earInnerGeo, matEarInner, false);
        earIn.position.set(0, -0.006 * S, 0.010 * S);
        earOff.add(earIn);
    }
    earGeo.dispose();
    earInnerGeo.dispose();

    if (earCollarStyle !== 'none') {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.084 * S, 0.038 * S - Math.cos(a) * 0.022 * S, L.halfL * 0.66 + Math.cos(a) * 0.072 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('cat_collar', collarGeo, matCollar));
        collarGeo.dispose();

        if (earCollarStyle === 'bell_ribbon') {
            const rBell = 0.021 * S;
            const bellGeo = new THREE.SphereGeometry(rBell, 12, 8);
            const bell = makeMesh('cat_collar_bell', bellGeo, matBell, false);
            bell.position.set(0.015 * S, 0.004 * S, L.halfL * 0.66 + 0.084 * S);
            bodyPivot.add(bell);
            bellGeo.dispose();

            const bowLoopGeo = makeBeveledExtrude([[0, -0.010 * S], [0.026 * S, -0.018 * S], [0.028 * S, 0.018 * S], [0, 0.010 * S]], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.007 * S });
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const bowLoop = makeMesh(`cat_collar_bow_${side}`, bowLoopGeo, matCollar);
                bowLoop.position.set(-0.022 * S, 0.018 * S, L.halfL * 0.66 + 0.076 * S);
                bowLoop.rotation.set(0.15, sgn > 0 ? 0.22 : Math.PI - 0.22, sgn * 0.14);
                bodyPivot.add(bowLoop);
            }
            bowLoopGeo.dispose();

            const knotGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.0, scaleY: 0.9, scaleZ: 0.8 });
            const bowKnot = makeMesh('cat_collar_bow_knot', knotGeo, matCollar);
            bowKnot.position.set(-0.022 * S, 0.018 * S, L.halfL * 0.66 + 0.080 * S);
            bodyPivot.add(bowKnot);
            knotGeo.dispose();
        } else {
            const scarfGeo = makeBeveledExtrude([[-0.048 * S, 0.016 * S], [0.048 * S, 0.016 * S], [0, -0.056 * S]], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S });
            const scarfFlap = makeMesh('cat_bandana_flap', scarfGeo, matCollar);
            scarfFlap.position.set(0.008 * S, 0.012 * S, L.halfL * 0.66 + 0.078 * S);
            scarfFlap.rotation.set(-0.24, 0.12, -0.08);
            bodyPivot.add(scarfFlap);
            scarfGeo.dispose();

            const knotGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.2, scaleY: 0.9, scaleZ: 0.9 });
            const backKnot = makeMesh('cat_bandana_knot', knotGeo, matCollar);
            backKnot.position.set(0, 0.062 * S, L.halfL * 0.66 - 0.068 * S);
            bodyPivot.add(backKnot);
            knotGeo.dispose();
        }
    }

    const pawGeo = makeRoundedBox(L.pawW, L.pawH, L.pawD, 0.013 * S, 2, 2.30);
    const toeCapGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.55, scaleY: 0.72, scaleZ: 0.85 });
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
                rTop: 0.032 * S, rJoint: 0.026 * S, rEnd: 0.023 * S, chubbyFlare: 0.20, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.60), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`cat_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            const toe = makeMesh(`cat_paw_toe_${prefix}${side}`, toeCapGeo, matBelly);
            toe.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.011 * S, leg.endLocalPos[2] + 0.032 * S);
            leg.lowerBone.add(toe);
        }
    }
    pawGeo.dispose();
    toeCapGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.028 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    }));
    const tailRes = makeSkinnedTube(
        'cat_tail',
        [[0, 0, 0.032 * S], [0, 0.022 * S, -0.036 * S], [0.012 * S, 0.095 * S, -0.072 * S], [0.024 * S, 0.165 * S, -0.036 * S]],
        [0.022 * S, 0.025 * S, 0.022 * S, 0.017 * S],
        matCoat,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 18, radialSeg: 10 }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.004 * S, 0.018 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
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