// Asset: woodland_beaver | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi River Beaver with Articulated Paddle Tail, Twin Buck Teeth & Optional Builder Gear
// Rig: quadruped_creature (Unified Skeleton + Synced Facial Morphs)

export const meta = {
    id: 'woodland_beaver',
    name: 'Woodland Beaver',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['beaver', 'woodland', 'river', 'animal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'chestnut_river', options: ['chestnut_river', 'cinnamon_oak', 'frost_tundra'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.02 },
        headgearStyle: { type: 'select', group: 'structure', default: 'bandana', options: ['none', 'bandana', 'hard_hat'] },
        hasWoodLog: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'River Builder', values: { colorway: 'chestnut_river', accentColor: '', bodyLength: 0.26, headgearStyle: 'bandana', hasWoodLog: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Baby Kit', values: { colorway: 'chestnut_river', accentColor: '', bodyLength: 0.23, headgearStyle: 'none', hasWoodLog: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Master Dam Chief', values: { colorway: 'cinnamon_oak', accentColor: '', bodyLength: 0.30, headgearStyle: 'hard_hat', hasWoodLog: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Beaver', values: { colorway: 'frost_tundra', accentColor: '#00E5FF', bodyLength: 0.26, headgearStyle: 'hard_hat', hasWoodLog: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Forager', values: { colorway: 'cinnamon_oak', accentColor: '#FF9E2C', bodyLength: 0.28, headgearStyle: 'none', hasWoodLog: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['river_log_dam', 'woodland_stump_gnawed', 'forest_pine_tree', 'cozy_camp_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, makeSkinnedTube, makeTaperedTube, makeLatheProfile,
        makeSmoothBlob, makeRoundedBox, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['chestnut_river', 'cinnamon_oak', 'frost_tundra'], 'chestnut_river');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const headgearStyle = pick(options.headgearStyle, ['none', 'bandana', 'hard_hat'], 'bandana');
    const hasWoodLog = options.hasWoodLog !== undefined ? Boolean(options.hasWoodLog) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, headgearStyle, hasWoodLog, nightMode, scale: S });

    const PALETTES = {
        chestnut_river: { coat: '#7A4B2A', stripe: '#56331C', belly: '#E8CFAF', tail: '#3A312C', paw: '#43352D', bandana: '#C93B4B', hat: '#E6A82E', glow: '#FF9E2C' },
        cinnamon_oak: { coat: '#9E5E35', stripe: '#6F3E20', belly: '#F4DFC4', tail: '#443832', paw: '#4F3E34', bandana: '#3B8C5A', hat: '#D97B29', glow: '#FF9E2C' },
        frost_tundra: { coat: '#6F635B', stripe: '#4A413B', belly: '#EAE4DC', tail: '#2E3136', paw: '#37393E', bandana: '#2F6FD6', hat: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.chestnut_river;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.208 * S,
        craniumW: 0.232 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.104 * S,
        chestRy: 0.096 * S,
        legLen: 0.098 * S,
        hipY: 0.142 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        tailLen: 0.21 * S
    });

    const matCoat = makeMat('mat_beaver_coat', 'organic_skin', { color: pal.coat, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matStripe = makeMat('mat_beaver_stripe', 'organic_skin', { color: pal.stripe, roughness: 0.50, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matBelly = makeMat('mat_beaver_belly', 'organic_skin', { color: pal.belly, roughness: 0.50, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matInnerEar = makeMat('mat_beaver_inner_ear', 'organic_skin', { color: '#D99B88', roughness: 0.54, metalness: 0.0 });
    const matTail = makeMat('mat_beaver_tail', 'organic_skin', { color: pal.tail, roughness: 0.62, metalness: 0.04, microKind: 'scales' });
    const matPaw = makeMat('mat_beaver_paw', 'organic_skin', { color: pal.paw, roughness: 0.60, metalness: 0.03, microKind: 'leather' });
    const matTooth = makeMat('mat_beaver_tooth', 'organic_skin', { color: '#FFF3D1', roughness: 0.24, metalness: 0.04 });
    const matEye = makeMat('mat_beaver_eye', 'glass_clear', { color: '#1A1D24', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_beaver_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_beaver_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matBandana = makeMat('mat_beaver_bandana', 'cloth_accent', { color: pal.bandana, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_beaver_leather', 'secondary_trim', { color: '#5A3A22', roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_beaver_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.54 });
    const matWoodBark = makeMat('mat_beaver_bark', 'wood_natural', { color: '#6E4726', roughness: 0.78, metalness: 0.02, microKind: 'bark' });
    const matWoodCore = makeMat('mat_beaver_wood_core', 'wood_natural', { color: '#D8B384', roughness: 0.70, metalness: 0.02, microKind: 'wood' });
    const matHat = makeMat('mat_beaver_hat', 'primary_surface', { color: pal.hat, roughness: 0.36, metalness: 0.08 });
    const matGlow = makeMat('mat_beaver_glow', 'emissive_core', {
        color: '#E6B84C', roughness: 0.20, metalness: 0.48,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.chestnut_river;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beaver_coat) matByName.mat_beaver_coat.color.set(p.coat);
        if (matByName.mat_beaver_stripe) matByName.mat_beaver_stripe.color.set(p.stripe);
        if (matByName.mat_beaver_belly) matByName.mat_beaver_belly.color.set(p.belly);
        if (matByName.mat_beaver_tail) matByName.mat_beaver_tail.color.set(p.tail);
        if (matByName.mat_beaver_paw) matByName.mat_beaver_paw.color.set(p.paw);
        if (matByName.mat_beaver_bandana) matByName.mat_beaver_bandana.color.set(p.bandana);
        if (matByName.mat_beaver_hat) matByName.mat_beaver_hat.color.set(p.hat);
        if (matByName.mat_beaver_glow) {
            setDayEmissive(matByName.mat_beaver_glow, g, 0.14);
            setNightEmissive(matByName.mat_beaver_glow, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.98, 1.04, 0.015 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    bodyPivot.add(markNamedPart(makeMesh('beaver_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.36, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('beaver_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const stripeGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.62, L.halfL * 0.45, {
        spanAngleDeg: 54, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('beaver_dorsal_stripe', stripeGeo, matStripe));
    stripeGeo.dispose();

    const chestFluffGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.35, scaleY: 0.92, scaleZ: 0.68 });
    const chestFluff = makeMesh('beaver_chest_fluff', chestFluffGeo, matBelly);
    chestFluff.position.set(0, sFront.cy - 0.018 * S, L.halfL * 0.78);
    bodyPivot.add(chestFluff);
    chestFluffGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.44, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 24], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.056 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.10, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('beaver_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.135 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`beaver_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`beaver_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`beaver_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.017 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.32, scaleY: 0.86, scaleZ: 0.80 });
    const noseMesh = makeMesh('beaver_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -12, normalOffset: 0.002 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.22, scaleY: 0.90, scaleZ: 0.80 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`beaver_muzzle_${side}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 12, elevationDeg: -20, normalOffset: -0.005 * S });
    }
    puffGeo.dispose();

    const toothGeo = makeRoundedBox(0.014 * S, 0.028 * S, 0.009 * S, 0.003 * S, 2, 2.2);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tooth = makeMesh(`beaver_tooth_${side}`, toothGeo, matTooth);
        snapToSurface(tooth, headMesh, { parent: headPivot, azimuthDeg: sgn * 5.2, elevationDeg: -31, normalOffset: 0.004 * S });
        tooth.rotation.x += 0.18;
    }
    toothGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, L.headLen * 0.34], {
        role: 'jaw_chomp', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    });
    const chinGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.35, scaleY: 0.62, scaleZ: 0.85 });
    const chinMesh = makeMesh('beaver_jaw_chin', chinGeo, matBelly);
    chinMesh.position.set(0, -0.012 * S, 0.018 * S);
    jawPivot.add(chinMesh);
    chinGeo.dispose();

    const tongueGeo = makeSmoothBlob(0.009 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.15, scaleY: 0.45, scaleZ: 1.2 });
    const tongueMesh = makeMesh('beaver_tongue', tongueGeo, matBlush, false);
    tongueMesh.position.set(0, -0.004 * S, 0.022 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`beaver_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const whiskerGeo = makeTaperedTube([[0, 0, 0], [0.028 * S, -0.004 * S, 0.005 * S]], [0.0022 * S, 0.0008 * S], 4, 6);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [idx, el] of [[-17], [-23]].entries()) {
            const wMesh = makeMesh(`beaver_whisker_${side}${idx + 1}`, whiskerGeo, matTail, false);
            snapToSurface(wMesh, headMesh, { parent: headPivot, azimuthDeg: sgn * 26, elevationDeg: el[0], normalOffset: -0.002 * S });
            if (sgn < 0) wMesh.rotation.y += Math.PI;
            wMesh.rotation.z += sgn * (idx === 0 ? 0.14 : -0.10);
        }
    }
    whiskerGeo.dispose();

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

    const earOuterGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.05, scaleY: 1.12, scaleZ: 0.56 });
    const earInnerGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.92, scaleY: 1.0, scaleZ: 0.42 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.084 * S, 0.068 * S, -0.005 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 18], z: [-22, 22] }
        });
        const tiltZ = side === 'l' ? 0.24 : -0.08;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.06, sgn * 0.22, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`beaver_ear_${side}`, earOuterGeo, matCoat);
        earOuter.position.set(0, 0.006 * S, 0);
        const earInner = makeMesh(`beaver_ear_inner_${side}`, earInnerGeo, matInnerEar, false);
        earInner.position.set(0, 0.006 * S, 0.009 * S);
        earOff.add(earOuter, earInner);
    }
    earOuterGeo.dispose(); earInnerGeo.dispose();

    if (headgearStyle !== 'none') {
        const bandanaPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            bandanaPts.push([Math.sin(a) * 0.086 * S, 0.038 * S - Math.cos(a) * 0.020 * S, L.halfL * 0.64 + Math.cos(a) * 0.078 * S]);
        }
        const bandanaGeo = makeTaperedTube(bandanaPts, 0.016 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('beaver_bandana_ring', bandanaGeo, matBandana));
        bandanaGeo.dispose();

        const knotGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.90 });
        const knot = makeMesh('beaver_bandana_knot', knotGeo, matBandana);
        knot.position.set(0.022 * S, 0.010 * S, L.halfL * 0.64 + 0.082 * S);
        bodyPivot.add(knot);
        knotGeo.dispose();

        const flapGeo = makeRoundedBox(0.034 * S, 0.042 * S, 0.010 * S, 0.004 * S, 2, 2.2, 0.55);
        const flap = makeMesh('beaver_bandana_flap', flapGeo, matBandana);
        flap.position.set(0.024 * S, -0.014 * S, L.halfL * 0.64 + 0.086 * S);
        flap.rotation.set(-0.24, 0.15, 0.14);
        bodyPivot.add(flap);
        flapGeo.dispose();

        const charm = makeMesh('beaver_charm_tag', new THREE.SphereGeometry(0.015 * S, 10, 8), matGlow, false);
        charm.position.set(0.022 * S, 0.004 * S, L.halfL * 0.64 + 0.095 * S);
        bodyPivot.add(charm);
    }

    if (headgearStyle === 'hard_hat') {
        const hatGroup = makeBoneOffset(headPivot, 'beaver_hat_off', [-0.08, 0.12, -0.10], [0, L.craniumH * 0.44, 0.005 * S], { isPreview: false });
        const rHat = 0.072 * S;
        const hatProfile = [
            [0, 0.056 * S],
            [rHat * 0.52, 0.052 * S],
            [rHat * 0.86, 0.034 * S],
            [rHat * 1.0, 0.006 * S],
            [rHat * 1.16, 0.004 * S],
            [rHat * 1.16, -0.004 * S],
            [rHat * 0.88, -0.006 * S],
            [0, -0.006 * S]
        ];
        const hatDomeGeo = makeLatheProfile(hatProfile, 18);
        hatGroup.add(makeMesh('beaver_hard_hat', hatDomeGeo, matHat));
        hatDomeGeo.dispose();

        const ridgeGeo = makeRoundedBox(0.020 * S, 0.014 * S, rHat * 1.65, 0.005 * S, 2, 2.2);
        const ridge = makeMesh('beaver_hat_ridge', ridgeGeo, matHat);
        ridge.position.set(0, 0.052 * S, 0);
        hatGroup.add(ridge);
        ridgeGeo.dispose();

        const lampCaseGeo = makeRoundedBox(0.030 * S, 0.024 * S, 0.020 * S, 0.006 * S, 2, 2.2);
        const lampCase = makeMesh('beaver_hat_lamp_case', lampCaseGeo, matLeather);
        lampCase.position.set(0, 0.022 * S, rHat * 0.94);
        hatGroup.add(lampCase);
        lampCaseGeo.dispose();

        const lampLensGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.008 * S, 10);
        lampLensGeo.rotateX(Math.PI * 0.5);
        const lampLens = makeMesh('beaver_hat_lamp_lens', lampLensGeo, matGlow, false);
        lampLens.position.set(0, 0.022 * S, rHat * 1.03);
        hatGroup.add(lampLens);
        lampLensGeo.dispose();
    }

    if (hasWoodLog) {
        const harnessPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const zH = -0.018 * S + Math.sin(a) * 0.012 * S;
            const sl = torsoSpec.evalAtZ(zH);
            harnessPts.push([Math.cos(a) * (sl.rx + 0.005 * S), sl.cy + Math.sin(a) * (sl.ry + 0.005 * S), zH]);
        }
        const harnessGeo = makeTaperedTube(harnessPts, 0.010 * S, 18, 6, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('beaver_log_harness', harnessGeo, matLeather));
        harnessGeo.dispose();

        const buckleGeo = makeRoundedBox(0.020 * S, 0.018 * S, 0.010 * S, 0.003 * S, 2, 2.2);
        const buckle = makeMesh('beaver_harness_buckle', buckleGeo, matBrass);
        buckle.position.set(sMid.rx + 0.006 * S, sMid.cy + 0.012 * S, -0.018 * S);
        buckle.rotation.y = Math.PI * 0.5;
        bodyPivot.add(buckle);
        buckleGeo.dispose();

        const rLog = 0.032 * S;
        const logGroup = makeBoneOffset(bodyPivot, 'beaver_log_off', [0.08, -0.14, -0.12], [-sMid.rx * 0.78, sMid.cy + sMid.ry * 0.52, -0.022 * S], { isPreview: false });
        const barkProfile = [
            [0, -0.072 * S], [rLog * 0.96, -0.072 * S], [rLog * 1.02, -0.02 * S],
            [rLog * 0.98, 0.03 * S], [rLog * 1.0, 0.072 * S], [0, 0.072 * S]
        ];
        const barkGeo = makeLatheProfile(barkProfile, 12);
        barkGeo.rotateX(Math.PI * 0.5);
        logGroup.add(makeMesh('beaver_wood_log', barkGeo, matWoodBark));
        barkGeo.dispose();

        const gnawProfile = [
            [0, 0], [rLog * 0.94, 0.002 * S], [rLog * 0.68, 0.018 * S],
            [rLog * 0.30, 0.032 * S], [0, 0.038 * S]
        ];
        const gnawGeo = makeLatheProfile(gnawProfile, 10);
        gnawGeo.rotateX(Math.PI * 0.5);
        const gnawF = makeMesh('beaver_log_gnaw_f', gnawGeo, matWoodCore);
        gnawF.position.set(0, 0, 0.068 * S);
        const gnawR = makeMesh('beaver_log_gnaw_r', gnawGeo, matWoodCore);
        gnawR.position.set(0, 0, -0.068 * S);
        gnawR.rotation.y = Math.PI;
        logGroup.add(gnawF, gnawR);
        gnawGeo.dispose();

        const knotGeo = makeSmoothBlob(0.010 * S, { wSeg: 6, hSeg: 6, amp: 0.05, scaleX: 1.1, scaleY: 0.75, scaleZ: 1.1 });
        const knotA = makeMesh('beaver_log_knot_1', knotGeo, matWoodBark);
        knotA.position.set(-rLog * 0.85, 0.010 * S, 0.020 * S);
        const knotB = makeMesh('beaver_log_knot_2', knotGeo, matWoodBark);
        knotB.position.set(0.006 * S, rLog * 0.85, -0.025 * S);
        logGroup.add(knotA, knotB);
        knotGeo.dispose();
    }

    const frontPawGeo = makeRoundedBox(0.050 * S, 0.028 * S, 0.058 * S, 0.012 * S, 2, 2.25);
    const rearPawGeo = makeRoundedBox(0.062 * S, 0.026 * S, 0.072 * S, 0.012 * S, 2, 2.25);
    const toeGeo = makeSmoothBlob(0.009 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 0.9, scaleY: 0.72, scaleZ: 1.25 });
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.34;
        const pawDrop = prefix === 'f' ? 0.022 * S : 0.021 * S;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - pawDrop);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: 0.036 * S, rJoint: 0.029 * S, rEnd: 0.024 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`beaver_paw_${prefix}${side}`, prefix === 'f' ? frontPawGeo : rearPawGeo, matPaw);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + (prefix === 'f' ? 0.010 * S : 0.014 * S));
            leg.lowerBone.add(paw);

            const toeSpan = prefix === 'f' ? 0.014 * S : 0.018 * S;
            const toeZ = prefix === 'f' ? 0.024 * S : 0.031 * S;
            for (const [ti, tx] of [-toeSpan, 0, toeSpan].entries()) {
                const toe = makeMesh(`beaver_toe_${prefix}${side}_${ti + 1}`, toeGeo, matPaw);
                toe.position.set(tx, -0.003 * S, toeZ);
                paw.add(toe);
            }
        }
    }
    frontPawGeo.dispose(); rearPawGeo.dispose(); toeGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy - 0.010 * S, -L.halfL * 0.82], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 35], y: [-45, 45] }
    });
    const tailTuftGeo = makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.90 });
    const tailTuft = makeMesh('beaver_tail_root_tuft', tailTuftGeo, matCoat);
    tailTuft.position.set(0, 0.004 * S, -0.008 * S);
    tailPivot.add(tailTuft);
    tailTuftGeo.dispose();

    const tailPts = [
        [0, 0, 0.012 * S],
        [0, -0.018 * S, -L.tailLen * 0.30],
        [0, -0.034 * S, -L.tailLen * 0.68],
        [0, -0.038 * S, -L.tailLen]
    ];
    const tailRadii = [0.030 * S, 0.062 * S, 0.072 * S, 0.036 * S];
    const tailRes = makeSkinnedTube('beaver_tail', tailPts, tailRadii, matTail, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot,
        profile: 'ribbon', aspect: 0.28, normalHint: [0, 1, 0], tubularSeg: 16, radialSeg: 12
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_slap', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.032 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, sMid.topY + 0.006 * S, 0], [0, 0, 0], { accepts: ['character_rider'] });
    addAutoCollider(animGroup, { name: 'col_beaver_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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