// Asset: mochi_tabby_kitten | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2A pet_companion) | Rig: quadruped_creature
// Kawaii vinyl_chibi kitten with synced facial morphs, flush tabby stripes & collar options

export const meta = {
    id: 'mochi_tabby_kitten',
    name: 'Mochi Tabby Kitten',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'kitten', 'cat', 'tabby', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ginger_tabby', options: ['ginger_tabby', 'calico_cream', 'tuxedo_midnight', 'sakura_mochi'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.25, min: 0.22, max: 0.29, step: 0.01 },
        collarStyle: { type: 'select', group: 'structure', default: 'bow_bell', options: ['bow_bell', 'bandana', 'none'] },
        hasBackStripes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ginger Tabby', values: { colorway: 'ginger_tabby', accentColor: '', bodyLength: 0.25, collarStyle: 'bow_bell', hasBackStripes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Mochi', values: { colorway: 'sakura_mochi', accentColor: '', bodyLength: 0.22, collarStyle: 'none', hasBackStripes: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Calico', values: { colorway: 'calico_cream', accentColor: '', bodyLength: 0.29, collarStyle: 'bandana', hasBackStripes: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Tuxedo', values: { colorway: 'tuxedo_midnight', accentColor: '#00E5FF', bodyLength: 0.25, collarStyle: 'bow_bell', hasBackStripes: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bandana Kitten', values: { colorway: 'calico_cream', accentColor: '#FF9E2C', bodyLength: 0.27, collarStyle: 'bandana', hasBackStripes: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cozy_pet_bed', 'cat_scratching_post', 'yarn_ball_toy', 'ceramic_fish_bowl'],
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

    const colorway = pick(options.colorway, ['ginger_tabby', 'calico_cream', 'tuxedo_midnight', 'sakura_mochi'], 'ginger_tabby');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.22, 0.29, 0.25);
    const collarStyle = pick(options.collarStyle, ['bow_bell', 'bandana', 'none'], 'bow_bell');
    const hasBackStripes = options.hasBackStripes !== undefined ? Boolean(options.hasBackStripes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, collarStyle, hasBackStripes, nightMode, scale: S });

    const PALETTES = {
        ginger_tabby: { coat: '#E89B54', stripe: '#B86228', belly: '#FFF6E5', pink: '#F69A9E', collar: '#C93B4B', bell: '#E6B84C', glow: '#FF9E2C', whisker: '#FFF6E5' },
        calico_cream: { coat: '#FFF2DF', stripe: '#D67C3E', belly: '#FFFFFF', pink: '#F7A1A8', collar: '#3B8C5A', bell: '#E6B84C', glow: '#FF9E2C', whisker: '#E2D6C8' },
        tuxedo_midnight: { coat: '#363C47', stripe: '#22262E', belly: '#F2F6FA', pink: '#F294A0', collar: '#2F6FD6', bell: '#D4A24C', glow: '#00E5FF', whisker: '#EEF5FB' },
        sakura_mochi: { coat: '#F6CED8', stripe: '#DF98AD', belly: '#FFF7FA', pink: '#FF8A9E', collar: '#D64F72', bell: '#F2C65A', glow: '#FF3B6B', whisker: '#FFF7FA' }
    };
    const pal = PALETTES[colorway] || PALETTES.ginger_tabby;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.204 * S,
        craniumW: 0.232 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.092 * S,
        chestRy: 0.089 * S,
        legLen: 0.10 * S,
        hipY: 0.142 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matCoat = makeMat('mat_kitten_coat', 'organic_skin', { color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matStripe = makeMat('mat_kitten_stripe', 'organic_skin', { color: pal.stripe, roughness: 0.50, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matBelly = makeMat('mat_kitten_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matPink = makeMat('mat_kitten_pink', 'organic_skin', { color: pal.pink, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_kitten_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.52, metalness: 0.0 });
    const matEye = makeMat('mat_kitten_eye', 'glass_clear', { color: '#181B22', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_kitten_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matWhisker = makeMat('mat_kitten_whisker', 'secondary_trim', { color: pal.whisker, roughness: 0.42, metalness: 0.02 });
    const matCollar = makeMat('mat_kitten_collar', 'cloth_accent', { color: pal.collar, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold' });
    const matBell = makeMat('mat_kitten_bell', 'emissive_core', {
        color: pal.bell, roughness: 0.24, metalness: 0.54,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ginger_tabby;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kitten_coat) matByName.mat_kitten_coat.color.set(p.coat);
        if (matByName.mat_kitten_stripe) matByName.mat_kitten_stripe.color.set(p.stripe);
        if (matByName.mat_kitten_belly) matByName.mat_kitten_belly.color.set(p.belly);
        if (matByName.mat_kitten_pink) matByName.mat_kitten_pink.color.set(p.pink);
        if (matByName.mat_kitten_whisker) matByName.mat_kitten_whisker.color.set(p.whisker);
        if (matByName.mat_kitten_collar) matByName.mat_kitten_collar.color.set(p.collar);
        if (matByName.mat_kitten_bell) {
            matByName.mat_kitten_bell.color.set(p.bell);
            setDayEmissive(matByName.mat_kitten_bell, g, 0.15);
            setNightEmissive(matByName.mat_kitten_bell, g, 1.35);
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
    bodyPivot.add(markNamedPart(makeMesh('kitten_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.34, L.torsoLen * 0.62, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.85 });
    const bellyPatch = makeMesh('kitten_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const fluffGeo = makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.25, scaleY: 0.95, scaleZ: 0.72, seed: 11 });
    const chestFluff = makeMesh('kitten_chest_fluff', fluffGeo, matBelly);
    chestFluff.position.set(0, sFront.cy - 0.014 * S, L.halfL * 0.88);
    bodyPivot.add(chestFluff);
    fluffGeo.dispose();

    if (hasBackStripes) {
        const stripeBands = [
            [L.halfL * 0.34, L.halfL * 0.52],
            [-L.halfL * 0.08, L.halfL * 0.10],
            [-L.halfL * 0.50, -L.halfL * 0.32]
        ];
        for (let i = 0; i < stripeBands.length; i++) {
            const [zA, zB] = stripeBands[i];
            const sGeo = makeConformedSaddlePad(torsoSpec, zA, zB, {
                segZ: 5, segA: 14, spanAngleDeg: 112, thickness: 0.0024 * S, clearance: -0.0004 * S
            });
            bodyPivot.add(makeMesh(`kitten_stripe_${i + 1}`, sGeo, matStripe));
            sGeo.dispose();
        }
    }

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.45, L.halfL * 0.72], {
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
    const headMesh = markNamedPart(makeMesh('kitten_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.142 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`kitten_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`kitten_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.23, rEye * 0.27, rEye * 0.42);
        const clB = makeMesh(`kitten_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.23, -rEye * 0.21, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.28, scaleY: 0.82, scaleZ: 0.72 });
    const noseMesh = makeMesh('kitten_nose', noseGeo, matPink, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.16, scaleY: 0.86, scaleZ: 0.76 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`kitten_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 10.5, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.042 * S, L.headLen * 0.24], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    });
    const tongueGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.05, scaleY: 0.55, scaleZ: 1.25 });
    const tongueMesh = makeMesh('kitten_tongue', tongueGeo, matPink, false);
    tongueMesh.position.set(0, -0.004 * S, 0.036 * S);
    tongueMesh.rotation.x = 0.22;
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.70, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`kitten_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 40, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const whiskGeo = makeTaperedTube([[0, 0, 0], [0.022 * S, 0.002 * S, 0.004 * S], [0.042 * S, -0.003 * S, 0.002 * S]], [0.0032 * S, 0.0024 * S, 0.0012 * S], 6, 6);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (let i = 0; i < 2; i++) {
            const wMesh = makeMesh(`kitten_whisker_${side}${i + 1}`, whiskGeo, matWhisker, false);
            wMesh.position.set(sgn * 0.072 * S, (-0.028 - i * 0.014) * S, L.headLen * 0.32);
            wMesh.rotation.set(0, sgn > 0 ? -0.22 : Math.PI + 0.22, sgn * (0.08 - i * 0.20));
            headPivot.add(wMesh);
        }
    }
    whiskGeo.dispose();

    const cheekTuftGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.15, scaleY: 0.78, scaleZ: 0.82, seed: 23 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tuft = makeMesh(`kitten_cheek_tuft_${side}`, cheekTuftGeo, matCoat);
        tuft.position.set(sgn * (L.craniumW * 0.45), -0.026 * S, 0.006 * S);
        tuft.rotation.z = -sgn * 0.25;
        headPivot.add(tuft);
    }
    cheekTuftGeo.dispose();

    const crownTuftGeo = makeTaperedTube([[0, 0, 0], [0.012 * S, 0.022 * S, 0.008 * S], [0.024 * S, 0.026 * S, 0.014 * S]], [0.012 * S, 0.009 * S, 0.003 * S], 8, 6);
    const crownTuft = makeMesh('kitten_crown_tuft', crownTuftGeo, hasBackStripes ? matStripe : matCoat);
    crownTuft.position.set(0.018 * S, L.craniumH * 0.41, 0.018 * S);
    headPivot.add(crownTuft);
    crownTuftGeo.dispose();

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

    const earGeo = makeBeveledExtrude([[-0.038 * S, 0], [0.038 * S, 0], [0, 0.098 * S]], 0.024 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.016 * S });
    const earInnerGeo = makeBeveledExtrude([[-0.022 * S, 0.006 * S], [0.022 * S, 0.006 * S], [0, 0.068 * S]], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.066 * S, 0.068 * S, 0.008 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? 0.34 : -0.16;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.08, sgn * 0.14, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`kitten_ear_${side}`, earGeo, matCoat);
        earMesh.position.set(0, -0.014 * S, 0);
        earOff.add(earMesh);
        const innerMesh = makeMesh(`kitten_ear_inner_${side}`, earInnerGeo, matPink, false);
        innerMesh.position.set(0, -0.010 * S, 0.011 * S);
        earOff.add(innerMesh);
    }
    earGeo.dispose(); earInnerGeo.dispose();

    if (collarStyle !== 'none') {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.080 * S, 0.038 * S - Math.cos(a) * 0.020 * S, L.halfL * 0.66 + Math.cos(a) * 0.070 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('kitten_collar', collarGeo, matCollar));
        collarGeo.dispose();

        if (collarStyle === 'bow_bell') {
            const bellX = 0.016 * S;
            const bellZ = L.halfL * 0.66 + 0.078 * S;
            const ringGeo = new THREE.TorusGeometry(0.008 * S, 0.0028 * S, 6, 10);
            const bellRing = makeMesh('kitten_bell_ring', ringGeo, matBell, false);
            bellRing.position.set(bellX, 0.018 * S, bellZ);
            bodyPivot.add(bellRing);
            ringGeo.dispose();

            const bellMesh = makeMesh('kitten_collar_bell', new THREE.SphereGeometry(0.021 * S, 10, 8), matBell, false);
            bellMesh.position.set(bellX, 0.002 * S, bellZ + 0.004 * S);
            bodyPivot.add(bellMesh);

            const bowLoopGeo = makeRoundedBox(0.028 * S, 0.018 * S, 0.012 * S, 0.006 * S, 2, 2.2);
            for (const sgn of [-1, 1]) {
                const loop = makeMesh(`kitten_bow_${sgn > 0 ? 'l' : 'r'}`, bowLoopGeo, matCollar);
                loop.position.set(bellX + sgn * 0.020 * S, 0.024 * S, bellZ + 0.002 * S);
                loop.rotation.set(0, -sgn * 0.25, sgn * 0.18);
                bodyPivot.add(loop);
            }
            bowLoopGeo.dispose();

            const knotGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.0, scaleY: 0.9, scaleZ: 0.85 });
            const bowKnot = makeMesh('kitten_bow_knot', knotGeo, matCollar);
            bowKnot.position.set(bellX, 0.023 * S, bellZ + 0.005 * S);
            bodyPivot.add(bowKnot);
            knotGeo.dispose();
        } else if (collarStyle === 'bandana') {
            const bandGeo = makeBeveledExtrude([[-0.056 * S, 0.026 * S], [0.056 * S, 0.026 * S], [0, -0.044 * S]], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S });
            const bandMesh = makeMesh('kitten_bandana', bandGeo, matCollar);
            bandMesh.position.set(0, 0.004 * S, L.halfL * 0.66 + 0.072 * S);
            bandMesh.rotation.x = -0.34;
            bodyPivot.add(bandMesh);
            bandGeo.dispose();

            const sideKnotGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.2, scaleY: 0.8, scaleZ: 0.9 });
            const sideKnot = makeMesh('kitten_bandana_knot', sideKnotGeo, matCollar);
            sideKnot.position.set(0.076 * S, 0.036 * S, L.halfL * 0.66 + 0.014 * S);
            bodyPivot.add(sideKnot);
            sideKnotGeo.dispose();

            const charmGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.008 * S, 0.005 * S, 2, 2.2);
            const charm = makeMesh('kitten_bandana_charm', charmGeo, matBell, false);
            charm.position.set(0, -0.008 * S, L.halfL * 0.66 + 0.084 * S);
            charm.rotation.set(-0.34, 0, Math.PI * 0.25);
            bodyPivot.add(charm);
            charmGeo.dispose();
        }
    }

    const pawGeo = makeRoundedBox(0.055 * S, 0.031 * S, 0.062 * S, 0.014 * S, 2, 2.25);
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
            const paw = makeMesh(`kitten_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.009 * S);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();

    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);
    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.026 * S, -L.halfL * 0.82], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRes = makeSkinnedTube(
        'kitten_tail',
        [[0, 0, 0], [0, 0.048 * S, -0.068 * S], [0.012 * S, 0.125 * S, -0.095 * S], [0.022 * S, 0.175 * S, -0.062 * S]],
        [0.024 * S, 0.026 * S, 0.023 * S, 0.018 * S],
        matCoat,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.004 * S, 0.048 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_kitten_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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