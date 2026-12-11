// Asset: rat | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Chibi vinyl rat companion with dish ears, whiskered snout, hooded dorsal stripe, curled tail, and optional bandana/cheese charm.

export const meta = {
    id: 'rat',
    name: 'Chibi Vinyl Rat',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'rat', 'rodent', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'slate_hooded', options: ['slate_hooded', 'albino_pearl', 'cinnamon_agouti'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.23, max: 0.31, step: 0.02 },
        earStyle: { type: 'select', group: 'structure', default: 'dumbo_round', options: ['dumbo_round', 'perky_dish'] },
        hasCheeseAndBandana: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hooded Dumbo Rat', values: { colorway: 'slate_hooded', accentColor: '', bodyLength: 0.27, earStyle: 'dumbo_round', hasCheeseAndBandana: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Lab Mouse', values: { colorway: 'albino_pearl', accentColor: '', bodyLength: 0.23, earStyle: 'perky_dish', hasCheeseAndBandana: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Chef Rat', values: { colorway: 'cinnamon_agouti', accentColor: '', bodyLength: 0.31, earStyle: 'dumbo_round', hasCheeseAndBandana: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Midnight Sewer Scout', values: { colorway: 'slate_hooded', accentColor: '#00E5FF', bodyLength: 0.27, earStyle: 'perky_dish', hasCheeseAndBandana: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Agouti Rat', values: { colorway: 'cinnamon_agouti', accentColor: '#FF9E2C', bodyLength: 0.29, earStyle: 'perky_dish', hasCheeseAndBandana: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_mochi_shiba', 'cheese_wedge_wheel', 'cozy_pet_bed', 'dungeon_wooden_crate'],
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

    const colorway = pick(options.colorway, ['slate_hooded', 'albino_pearl', 'cinnamon_agouti'], 'slate_hooded');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.31, 0.27);
    const earStyle = pick(options.earStyle, ['dumbo_round', 'perky_dish'], 'dumbo_round');
    const hasCheeseAndBandana = options.hasCheeseAndBandana !== undefined ? Boolean(options.hasCheeseAndBandana) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, earStyle, hasCheeseAndBandana, nightMode, scale: S });

    const PALETTES = {
        slate_hooded: { coat: '#7B8492', stripe: '#4F5764', belly: '#F4EFE6', pink: '#F2A7B0', bandana: '#C93B4B', charm: '#E6B84C', eye: '#1A1D24', glow: '#FF9E2C' },
        albino_pearl: { coat: '#F5F2EC', stripe: '#E4DDD2', belly: '#FFFFFF', pink: '#F7B0BA', bandana: '#2F6FD6', charm: '#D4A24C', eye: '#7A1C2E', glow: '#00E5FF' },
        cinnamon_agouti: { coat: '#9B7658', stripe: '#6E4E37', belly: '#F7EAD8', pink: '#EDA1A8', bandana: '#3B8C5A', charm: '#F2B83B', eye: '#1C1A19', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_hooded;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.205 * S,
        craniumW: 0.222 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.094 * S,
        chestRy: 0.092 * S,
        legLen: 0.098 * S,
        hipY: 0.142 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        rEye: 0.138 * 0.195 * S
    });

    const matCoat = makeMat('mat_rat_coat', 'organic_skin', { color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matStripe = makeMat('mat_rat_stripe', 'organic_skin', { color: pal.stripe, roughness: 0.48, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06 });
    const matBelly = makeMat('mat_rat_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matPink = makeMat('mat_rat_pink', 'organic_skin', { color: pal.pink, roughness: 0.44, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matEye = makeMat('mat_rat_eye', 'glass_clear', { color: pal.eye, roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_rat_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_rat_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTooth = makeMat('mat_rat_tooth', 'secondary_trim', { color: '#FFFDF5', roughness: 0.26, metalness: 0.02 });
    const matWhisker = makeMat('mat_rat_whisker', 'secondary_trim', { color: '#DCD6CE', roughness: 0.42, metalness: 0.02 });
    const matBandana = makeMat('mat_rat_bandana', 'cloth_accent', { color: pal.bandana, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold' });
    const matCheese = makeMat('mat_rat_cheese', 'secondary_trim', { color: '#F4C44E', roughness: 0.62, metalness: 0.02 });
    const matCheeseHole = makeMat('mat_rat_cheese_hole', 'secondary_trim', { color: '#D4982A', roughness: 0.72, metalness: 0.02 });
    const matCharm = makeMat('mat_rat_charm', 'emissive_core', {
        color: pal.charm, roughness: 0.24, metalness: 0.54,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_hooded;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rat_coat) matByName.mat_rat_coat.color.set(p.coat);
        if (matByName.mat_rat_stripe) matByName.mat_rat_stripe.color.set(p.stripe);
        if (matByName.mat_rat_belly) matByName.mat_rat_belly.color.set(p.belly);
        if (matByName.mat_rat_pink) matByName.mat_rat_pink.color.set(p.pink);
        if (matByName.mat_rat_eye) matByName.mat_rat_eye.color.set(p.eye);
        if (matByName.mat_rat_bandana) matByName.mat_rat_bandana.color.set(p.bandana);
        if (matByName.mat_rat_charm) {
            matByName.mat_rat_charm.color.set(p.charm);
            setDayEmissive(matByName.mat_rat_charm, g, 0.15);
            setNightEmissive(matByName.mat_rat_charm, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.02, 0.015 * S, { dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08 });
    bodyPivot.add(markNamedPart(makeMesh('rat_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.34, L.torsoLen * 0.62, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('rat_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const stripeGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.62, L.halfL * 0.56, {
        segZ: 10, segA: 10, spanAngleDeg: 58, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('rat_hood_stripe', stripeGeo, matStripe));
    stripeGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.44, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.056 * S, 0.032 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.09, snoutProtrude: 0.15, faceFlatten: 0.08
    });
    const headMesh = markNamedPart(makeMesh('rat_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.042 * S, 0.072 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 26] }
    }));
    const tongueGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.45, scaleZ: 1.35 });
    const tongueMesh = makeMesh('rat_tongue', tongueGeo, matPink, false);
    tongueMesh.position.set(0, -0.003 * S, 0.014 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const rEye = L.rEye;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.54);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`rat_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`rat_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`rat_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.18, scaleY: 0.88, scaleZ: 0.86 });
    const noseMesh = makeMesh('rat_nose', noseGeo, matPink, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -12, normalOffset: 0.002 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.12, scaleY: 0.88, scaleZ: 0.80 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`rat_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 10, elevationDeg: -19, normalOffset: -0.005 * S });
    }
    puffGeo.dispose();

    const toothGeo = makeRoundedBox(0.0085 * S, 0.013 * S, 0.006 * S, 0.0025 * S, 2, 2.2);
    const toothMeshes = [];
    for (const sgn of [-1, 1]) {
        const tooth = makeMesh(`rat_tooth_${sgn > 0 ? 'l' : 'r'}`, toothGeo, matTooth, false);
        snapToSurface(tooth, headMesh, { parent: headPivot, azimuthDeg: sgn * 3.5, elevationDeg: -26, normalOffset: 0.001 * S });
        toothMeshes.push(tooth);
    }
    toothGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`rat_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 40, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const whiskerOffsets = [
        { el: -15, dy: 0.006, len: 0.058 },
        { el: -19, dy: 0.0, len: 0.064 },
        { el: -23, dy: -0.007, len: 0.052 }
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [idx, wk] of whiskerOffsets.entries()) {
            const wGeo = makeTaperedTube(
                [[0, 0, -0.004 * S], [sgn * wk.len * 0.52 * S, wk.dy * 0.5 * S, 0.006 * S], [sgn * wk.len * S, wk.dy * S, -0.006 * S]],
                [0.0022 * S, 0.0015 * S, 0.0008 * S], 6, 5
            );
            const wMesh = makeMesh(`rat_whisker_${side}_${idx + 1}`, wGeo, matWhisker, false);
            snapToSurface(wMesh, headMesh, { parent: headPivot, azimuthDeg: sgn * 17, elevationDeg: wk.el, normalOffset: -0.003 * S });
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
            { mesh: blushMeshes.r, partRole: 'blush' },
            { mesh: toothMeshes[0], partRole: 'teeth_upper' },
            { mesh: toothMeshes[1], partRole: 'teeth_upper' }
        ]
    });

    const isDumbo = earStyle === 'dumbo_round';
    const earW = (isDumbo ? 0.048 : 0.040) * S;
    const earH = (isDumbo ? 0.088 : 0.098) * S;
    const outerEarPts = [
        [-earW * 0.55, 0],
        [-earW, earH * 0.42],
        [-earW * 0.72, earH * 0.90],
        [0, earH],
        [earW * 0.72, earH * 0.90],
        [earW, earH * 0.42],
        [earW * 0.55, 0]
    ];
    const innerEarPts = outerEarPts.map(([x, y]) => [x * 0.68, y * 0.72 + earH * 0.14]);
    const outerEarGeo = makeBeveledExtrude(outerEarPts, 0.018 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.018 * S });
    const innerEarGeo = makeBeveledExtrude(innerEarPts, 0.007 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.012 * S });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earY = (isDumbo ? 0.056 : 0.068) * S;
        const earX = (isDumbo ? 0.082 : 0.068) * S;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * earX, earY, -0.012 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-25, 25] }
        });
        const baseRoll = isDumbo ? 0.56 : 0.24;
        const tiltZ = side === 'l' ? (baseRoll + 0.16) : (-baseRoll);
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.10, sgn * 0.22, tiltZ], [0, 0, 0], { isPreview: false });
        const outerM = makeMesh(`rat_ear_outer_${side}`, outerEarGeo, matCoat);
        outerM.position.set(0, -0.014 * S, 0);
        const innerM = makeMesh(`rat_ear_inner_${side}`, innerEarGeo, matPink, false);
        innerM.position.set(0, -0.014 * S, 0.008 * S);
        earOff.add(outerM, innerM);
    }
    outerEarGeo.dispose();
    innerEarGeo.dispose();

    if (hasCheeseAndBandana) {
        const strapPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            strapPts.push([Math.sin(a) * 0.084 * S, 0.036 * S - Math.cos(a) * 0.022 * S, L.halfL * 0.64 + Math.cos(a) * 0.072 * S]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.013 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('rat_bandana_strap', strapGeo, matBandana));
        strapGeo.dispose();

        const bibGeo = makeBeveledExtrude([[-0.044 * S, 0], [0.044 * S, 0], [0.004 * S, -0.056 * S]], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S });
        const bibMesh = makeMesh('rat_bandana_bib', bibGeo, matBandana);
        bibMesh.position.set(0.008 * S, 0.012 * S, L.halfL * 0.64 + 0.074 * S);
        bibMesh.rotation.set(-0.24, 0.14, 0.08);
        bodyPivot.add(bibMesh);
        bibGeo.dispose();

        const knotGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.2, scaleY: 0.9, scaleZ: 0.85 });
        const knotMesh = makeMesh('rat_bandana_knot', knotGeo, matBandana);
        knotMesh.position.set(0.058 * S, 0.028 * S, L.halfL * 0.64 + 0.046 * S);
        bodyPivot.add(knotMesh);
        knotGeo.dispose();

        const charmGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
        const charmMesh = makeMesh('rat_collar_charm', charmGeo, matCharm, false);
        charmMesh.position.set(0.012 * S, -0.004 * S, L.halfL * 0.64 + 0.084 * S);
        bodyPivot.add(charmMesh);
        charmGeo.dispose();

        const cheesePts = [[0, 0], [0.052 * S, -0.016 * S], [0.048 * S, 0.024 * S]];
        const cheeseGeo = makeBeveledExtrude(cheesePts, 0.024 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.005 * S });
        const cheeseMesh = makeMesh('rat_cheese_wedge', cheeseGeo, matCheese);
        const sFlank = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.12, -Math.PI * 0.36, 0.006 * S);
        cheeseMesh.position.set(sFlank.pos[0], sFlank.pos[1], sFlank.pos[2]);
        cheeseMesh.rotation.set(0.18, -0.55, -0.42);
        bodyPivot.add(cheeseMesh);
        cheeseGeo.dispose();

        const holeGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        const holeA = makeMesh('rat_cheese_hole_1', holeGeo, matCheeseHole, false);
        holeA.position.set(0.032 * S, 0.012 * S, 0.002 * S);
        const holeB = makeMesh('rat_cheese_hole_2', holeGeo, matCheeseHole, false);
        holeB.position.set(0.042 * S, 0.004 * S, -0.008 * S);
        cheeseMesh.add(holeA, holeB);
        holeGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.048 * S, 0.028 * S, 0.060 * S, 0.012 * S, 2, 2.25);
    const toeGeo = makeSmoothBlob(0.0078 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 0.9, scaleY: 0.78, scaleZ: 1.25 });
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.022 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.033 * S, rJoint: 0.026 * S, rEnd: 0.022 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`rat_paw_${prefix}${side}`, pawGeo, matPink);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.012 * S);
            leg.lowerBone.add(paw);

            for (const [ti, tx] of [-0.014 * S, 0, 0.014 * S].entries()) {
                const toe = makeMesh(`rat_toe_${prefix}${side}_${ti + 1}`, toeGeo, matPink, false);
                toe.position.set(tx, -0.004 * S, 0.029 * S);
                paw.add(toe);
            }
        }
    }
    pawGeo.dispose();
    toeGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.014 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailPts = [
        [0, 0, 0.032 * S],
        [0, -0.006 * S, -0.045 * S],
        [0.036 * S, -0.024 * S, -0.118 * S],
        [0.088 * S, -0.028 * S, -0.162 * S],
        [0.122 * S, -0.012 * S, -0.126 * S]
    ];
    const tailRadii = [0.021 * S, 0.016 * S, 0.012 * S, 0.0085 * S, 0.0055 * S];
    const tailRes = makeSkinnedTube('rat_tail', tailPts, tailRadii, matPink, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 18, radialSeg: 8
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.004 * S, 0.032 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_rat_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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