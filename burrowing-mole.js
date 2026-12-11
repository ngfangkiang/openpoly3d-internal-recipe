// Asset: burrowing_mole | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Kawaii vinyl-chibi burrowing mole with oversized digging spade paws, pink snout, and optional miner gear.

export const meta = {
    id: 'burrowing_mole',
    name: 'Burrowing Mole',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'mole', 'burrower', 'miner', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'velvet_charcoal', options: ['velvet_charcoal', 'cocoa_earth', 'golden_albino'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.24, max: 0.31, step: 0.01 },
        hatStyle: { type: 'select', group: 'structure', default: 'hard_hat', options: ['hard_hat', 'bandana', 'none'] },
        hasMinerGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Miner Mole', values: { colorway: 'velvet_charcoal', accentColor: '', bodyLength: 0.27, hatStyle: 'hard_hat', hasMinerGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Garden Mole', values: { colorway: 'cocoa_earth', accentColor: '', bodyLength: 0.24, hatStyle: 'none', hasMinerGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Digger', values: { colorway: 'cocoa_earth', accentColor: '', bodyLength: 0.31, hatStyle: 'hard_hat', hasMinerGear: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Tunnel Lantern', values: { colorway: 'velvet_charcoal', accentColor: '#FF9E2C', bodyLength: 0.28, hatStyle: 'hard_hat', hasMinerGear: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Golden Scout', values: { colorway: 'golden_albino', accentColor: '#00E5FF', bodyLength: 0.26, hatStyle: 'bandana', hasMinerGear: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mole_burrow_mound', 'mini_brass_lantern', 'wooden_garden_fence', 'carrot_basket_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
        makeSmoothBlob, makeRoundedBox, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['velvet_charcoal', 'cocoa_earth', 'golden_albino'], 'velvet_charcoal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.31, 0.27);
    const hatStyle = pick(options.hatStyle, ['hard_hat', 'bandana', 'none'], 'hard_hat');
    const hasMinerGear = options.hasMinerGear !== undefined ? Boolean(options.hasMinerGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hatStyle, hasMinerGear, nightMode, scale: S });

    const PALETTES = {
        velvet_charcoal: { coat: '#4A4E59', dorsal: '#3A3E48', belly: '#8C8894', pink: '#F4A6B8', hat: '#E8B339', cloth: '#C93B4B', leather: '#6B4426', glow: '#FF9E2C' },
        cocoa_earth: { coat: '#6E503B', dorsal: '#563D2C', belly: '#C9A889', pink: '#F29FA8', hat: '#D98A36', cloth: '#3B8C5A', leather: '#52341D', glow: '#FF9E2C' },
        golden_albino: { coat: '#F2E5CF', dorsal: '#E2CFAF', belly: '#FFF8EC', pink: '#FFB3C1', hat: '#2F6FD6', cloth: '#C93B4B', leather: '#7B5030', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.velvet_charcoal;
    const lampHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.215 * S,
        craniumW: 0.220 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.104 * S,
        chestRy: 0.095 * S,
        legLen: 0.096 * S,
        hipY: 0.142 * S,
        frontZ: bodyLength * 0.28 * S,
        rearZ: -bodyLength * 0.29 * S,
        pawDrop: 0.022 * S
    });

    const matCoat = makeMat('mat_mole_coat', 'organic_skin', { color: pal.coat, roughness: 0.48, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.08 });
    const matDorsal = makeMat('mat_mole_dorsal', 'organic_skin', { color: pal.dorsal, roughness: 0.50, metalness: 0.02, aoShadowTint: 'plum_vinyl' });
    const matBelly = makeMat('mat_mole_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matPink = makeMat('mat_mole_pink', 'organic_skin', { color: pal.pink, roughness: 0.42, metalness: 0.02, aoShadowTint: 'warm_peach' });
    const matClaw = makeMat('mat_mole_claw', 'secondary_trim', { color: '#FFF4E0', roughness: 0.36, metalness: 0.04, microKind: 'horn_bone' });
    const matEye = makeMat('mat_mole_eye', 'glass_clear', { color: '#171A21', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_mole_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_mole_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matHat = makeMat('mat_mole_hat', 'primary_surface', { color: pal.hat, roughness: 0.34, metalness: 0.06 });
    const matCloth = makeMat('mat_mole_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_mole_leather', 'cloth_accent', { color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_mole_wood', 'wood_natural', { color: '#9C6B3F', roughness: 0.72, metalness: 0.02 });
    const matMetal = makeMat('mat_mole_metal', 'metal_hardware', { color: '#B8C4D0', roughness: 0.28, metalness: 0.54 });
    const matBrass = makeMat('mat_mole_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56 });
    const matLamp = makeMat('mat_mole_lamp', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.08,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.22,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.velvet_charcoal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mole_coat) matByName.mat_mole_coat.color.set(p.coat);
        if (matByName.mat_mole_dorsal) matByName.mat_mole_dorsal.color.set(p.dorsal);
        if (matByName.mat_mole_belly) matByName.mat_mole_belly.color.set(p.belly);
        if (matByName.mat_mole_pink) matByName.mat_mole_pink.color.set(p.pink);
        if (matByName.mat_mole_hat) matByName.mat_mole_hat.color.set(p.hat);
        if (matByName.mat_mole_cloth) matByName.mat_mole_cloth.color.set(p.cloth);
        if (matByName.mat_mole_leather) matByName.mat_mole_leather.color.set(p.leather);
        if (matByName.mat_mole_lamp) {
            setDayEmissive(matByName.mat_mole_lamp, g, 0.22);
            setNightEmissive(matByName.mat_mole_lamp, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.98, 0.99, 0.012 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.10
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('mole_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.62, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('mole_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const dorsalGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.62, L.halfL * 0.54, {
        segZ: 10, segA: 10, spanAngleDeg: 58, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('mole_dorsal_stripe', dorsalGeo, matDorsal));
    dorsalGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.40, L.halfL * 0.70], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-32, 32], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.048 * S, 0.026 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-40, 40], z: [-18, 18] }
    }));
    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.046 * S, 0.056 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 26] }
    });

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.14, faceFlatten: 0.08
    });
    const headMesh = markNamedPart(makeMesh('mole_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.132 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.04, 0.54);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`mole_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`mole_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.22, rEye * 0.26, rEye * 0.42);
        const clB = makeMesh(`mole_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.22, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const browGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.85, scaleY: 0.55, scaleZ: 0.50 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const brow = makeMesh(`mole_brow_${side}`, browGeo, matBelly, false);
        snapToSurface(brow, headMesh, { parent: headPivot, azimuthDeg: sgn * 25, elevationDeg: 13, normalOffset: -0.002 * S, rollDeg: sgn * -10 });
    }
    browGeo.dispose();

    const snoutGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0.002 * S], [0.024 * S, 0.014 * S],
        [0.016 * S, 0.032 * S], [0.009 * S, 0.044 * S], [0, 0.048 * S]
    ], 14);
    snoutGeo.rotateX(Math.PI * 0.5);
    const snoutMesh = markNamedPart(makeMesh('mole_snout', snoutGeo, matPink));
    snapToSurface(snoutMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -11, normalOffset: -0.012 * S });
    snoutGeo.dispose();

    const noseGeo = makeSmoothBlob(0.014 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.20, scaleY: 0.92, scaleZ: 0.85 });
    const noseMesh = makeMesh('mole_nose_tip', noseGeo, matBlush, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -11, normalOffset: 0.032 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.78 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`mole_muzzle_${side}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 12, elevationDeg: -21, normalOffset: -0.005 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`mole_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const whiskerGeo = makeTaperedTube([[0, 0, 0], [0.022 * S, -0.002 * S, 0.004 * S], [0.040 * S, -0.006 * S, 0.002 * S]], [0.0024 * S, 0.0018 * S, 0.0010 * S], 6, 6);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [idx, elDeg] of [[-14], [-21]].map(([e], i) => [i + 1, e])) {
            const wMesh = makeMesh(`mole_whisker_${side}${idx}`, whiskerGeo, matBelly, false);
            if (sgn < 0) wMesh.rotation.y = Math.PI;
            snapToSurface(wMesh, headMesh, { parent: headPivot, azimuthDeg: sgn * 24, elevationDeg: elDeg, normalOffset: -0.003 * S, rollDeg: sgn * (idx === 1 ? 8 : -8) });
        }
    }
    whiskerGeo.dispose();

    const tongueGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.05, scaleY: 0.55, scaleZ: 1.20 });
    const tongueMesh = makeMesh('mole_tongue', tongueGeo, matPink, false);
    tongueMesh.position.set(0, 0.002 * S, 0.012 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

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

    const earGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.95, scaleY: 1.15, scaleZ: 0.56 });
    const earInnerGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.85, scaleY: 1.02, scaleZ: 0.35 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.078 * S, 0.056 * S, -0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 18], z: [-22, 22] }
        });
        const tiltZ = side === 'l' ? 0.32 : -0.14;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.06, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earM = makeMesh(`mole_ear_${side}`, earGeo, matCoat);
        const earIn = makeMesh(`mole_ear_in_${side}`, earInnerGeo, matPink, false);
        earIn.position.set(0, 0, 0.009 * S);
        earM.add(earIn);
        earOff.add(earM);
    }
    earGeo.dispose();
    earInnerGeo.dispose();

    if (hatStyle === 'hard_hat') {
        const hatOff = makeBoneOffset(headPivot, 'miner_hat_off', [-0.06, 0, -0.11], [0, L.craniumH * 0.34, 0.004 * S], { isPreview: false });
        const domeGeo = makeLatheProfile([
            [0, 0], [0.094 * S, 0], [0.106 * S, 0.005 * S], [0.092 * S, 0.014 * S],
            [0.086 * S, 0.044 * S], [0.064 * S, 0.070 * S], [0.032 * S, 0.082 * S], [0, 0.085 * S]
        ], 20, [1.0, 1.0, 1.06]);
        hatOff.add(markNamedPart(makeMesh('mole_miner_hat', domeGeo, matHat)));
        domeGeo.dispose();

        const ridgeGeo = makeRoundedBox(0.028 * S, 0.022 * S, 0.145 * S, 0.008 * S, 2, 2.2);
        const ridge = makeMesh('mole_hat_ridge', ridgeGeo, matHat);
        ridge.position.set(0, 0.074 * S, 0);
        hatOff.add(ridge);
        ridgeGeo.dispose();

        const brimGeo = makeBeveledExtrude([
            [-0.072 * S, 0], [0.072 * S, 0], [0.054 * S, 0.044 * S], [-0.054 * S, 0.044 * S]
        ], 0.011 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.016 * S });
        const brim = makeMesh('mole_hat_brim', brimGeo, matHat);
        brim.position.set(0, 0.006 * S, 0.074 * S);
        brim.rotation.x = 0.12;
        hatOff.add(brim);
        brimGeo.dispose();

        const bezelGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.026 * S, 0.018 * S], [0.022 * S, 0.024 * S], [0, 0.024 * S]
        ], 14);
        bezelGeo.rotateX(Math.PI * 0.5);
        const bezel = makeMesh('mole_headlamp_bezel', bezelGeo, matBrass);
        bezel.position.set(0, 0.042 * S, 0.082 * S);
        hatOff.add(bezel);
        bezelGeo.dispose();

        const lensGeo = new THREE.SphereGeometry(0.019 * S, 12, 8);
        lensGeo.scale(1, 1, 0.45);
        const lens = makeMesh('mole_headlamp_lens', lensGeo, matLamp, false);
        lens.position.set(0, 0.042 * S, 0.104 * S);
        hatOff.add(lens);
        lensGeo.dispose();
    } else {
        const tuftGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.65, scaleY: 1.45, scaleZ: 0.72 });
        const tuftA = makeMesh('mole_crown_tuft_1', tuftGeo, matDorsal);
        tuftA.position.set(-0.008 * S, L.craniumH * 0.47, 0.010 * S);
        tuftA.rotation.set(0.18, 0, 0.24);
        const tuftB = makeMesh('mole_crown_tuft_2', tuftGeo, matCoat);
        tuftB.scale.setScalar(0.82);
        tuftB.position.set(0.014 * S, L.craniumH * 0.46, -0.006 * S);
        tuftB.rotation.set(-0.12, 0, -0.32);
        headPivot.add(tuftA, tuftB);
        tuftGeo.dispose();
    }

    if (hatStyle === 'bandana') {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.088 * S, 0.036 * S - Math.cos(a) * 0.022 * S, L.halfL * 0.62 + Math.cos(a) * 0.074 * S]);
        }
        const bandGeo = makeTaperedTube(collarPts, 0.016 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('mole_bandana', bandGeo, matCloth)));
        bandGeo.dispose();

        const bibGeo = makeBeveledExtrude([
            [-0.042 * S, 0], [0.042 * S, 0], [0.006 * S, -0.056 * S]
        ], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S });
        const bib = makeMesh('mole_bandana_bib', bibGeo, matCloth);
        bib.position.set(0.010 * S, 0.014 * S, L.halfL * 0.62 + 0.074 * S);
        bib.rotation.set(-0.22, 0.14, 0.08);
        bodyPivot.add(bib);
        bibGeo.dispose();

        const charmGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
        const charm = makeMesh('mole_bandana_charm', charmGeo, matLamp, false);
        charm.position.set(0.014 * S, 0.004 * S, L.halfL * 0.62 + 0.084 * S);
        bodyPivot.add(charm);
        charmGeo.dispose();
    }

    if (hasMinerGear) {
        const zGear = -L.halfL * 0.10;
        const sGear = torsoSpec.evalAtZ(zGear);
        const strapPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            strapPts.push([Math.sin(a) * (sGear.rx + 0.004 * S), sGear.cy + Math.cos(a) * (sGear.ry + 0.004 * S), zGear]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 20, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('mole_gear_strap', strapGeo, matLeather));
        strapGeo.dispose();

        const pouchGeo = makeRoundedBox(0.036 * S, 0.062 * S, 0.072 * S, 0.012 * S, 2, 2.2);
        const pouch = markNamedPart(makeMesh('mole_satchel_body', pouchGeo, matLeather));
        pouch.position.set(-(sGear.rx + 0.006 * S), sGear.cy + 0.006 * S, zGear - 0.008 * S);
        pouch.rotation.z = -0.14;
        bodyPivot.add(pouch);
        pouchGeo.dispose();

        const flapGeo = makeRoundedBox(0.042 * S, 0.028 * S, 0.076 * S, 0.008 * S, 2, 2.2);
        const flap = makeMesh('mole_satchel_flap', flapGeo, matLeather);
        flap.position.set(0, 0.020 * S, 0);
        pouch.add(flap);
        flapGeo.dispose();

        const buckleGeo = makeRoundedBox(0.010 * S, 0.016 * S, 0.018 * S, 0.003 * S, 2, 2.1);
        const buckle = makeMesh('mole_satchel_buckle', buckleGeo, matBrass);
        buckle.position.set(-0.019 * S, 0.008 * S, 0);
        pouch.add(buckle);
        buckleGeo.dispose();

        const shovelGroup = new THREE.Group();
        shovelGroup.name = 'mole_mini_shovel_grp';
        shovelGroup.position.set(sGear.rx + 0.006 * S, sGear.cy + 0.018 * S, zGear - 0.006 * S);
        shovelGroup.rotation.set(0.32, 0.10, -0.18);
        bodyPivot.add(shovelGroup);

        const shaftGeo = makeLatheProfile([
            [0, -0.068 * S], [0.009 * S, -0.065 * S], [0.008 * S, 0.056 * S], [0.011 * S, 0.064 * S], [0, 0.068 * S]
        ], 10);
        shaftGeo.rotateX(Math.PI * 0.5);
        shovelGroup.add(markNamedPart(makeMesh('mole_shovel_handle', shaftGeo, matWood)));
        shaftGeo.dispose();

        const spadeGeo = makeBeveledExtrude([
            [-0.022 * S, 0], [0.022 * S, 0], [0.020 * S, 0.036 * S], [0, 0.052 * S], [-0.020 * S, 0.036 * S]
        ], 0.008 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.008 * S });
        const spade = makeMesh('mole_shovel_blade', spadeGeo, matMetal);
        spade.position.set(0, 0, -0.064 * S);
        spade.rotation.y = Math.PI;
        shovelGroup.add(spade);
        spadeGeo.dispose();
    }

    const frontPawGeo = makeRoundedBox(0.072 * S, 0.028 * S, 0.078 * S, 0.012 * S, 2, 2.25);
    const rearPawGeo = makeRoundedBox(0.052 * S, 0.028 * S, 0.062 * S, 0.012 * S, 2, 2.25);
    const frontClawGeo = makeLatheProfile([
        [0, 0], [0.008 * S, 0.001 * S], [0.007 * S, 0.012 * S], [0.003 * S, 0.026 * S], [0, 0.030 * S]
    ], 8);
    frontClawGeo.rotateX(Math.PI * 0.5);
    const rearClawGeo = makeLatheProfile([
        [0, 0], [0.006 * S, 0.001 * S], [0.004 * S, 0.012 * S], [0, 0.018 * S]
    ], 8);
    rearClawGeo.rotateX(Math.PI * 0.5);

    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - L.pawDrop);
        legPairLens[prefix] = pairLegLen;
        const isFront = prefix === 'f';

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.54,
                lowerLen: pairLegLen * 0.46,
                rTop: (isFront ? 0.038 : 0.033) * S,
                rJoint: (isFront ? 0.032 : 0.027) * S,
                rEnd: (isFront ? 0.028 : 0.023) * S,
                chubbyFlare: 0.22,
                isLeg: true,
                origin: [sgn * (sLeg.rx * (isFront ? 0.68 : 0.60)), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`mole_paw_${prefix}${side}`, isFront ? frontPawGeo : rearPawGeo, matPink);
            paw.position.set(
                leg.endLocalPos[0] + (isFront ? sgn * 0.012 * S : 0),
                leg.endLocalPos[1] - 0.008 * S,
                leg.endLocalPos[2] + (isFront ? 0.014 * S : 0.008 * S)
            );
            if (isFront) paw.rotation.y = sgn * 0.28;
            leg.lowerBone.add(paw);

            const clawOffsets = isFront ? [-0.019 * S, 0, 0.019 * S] : [-0.011 * S, 0.011 * S];
            for (const [cIdx, cx] of clawOffsets.entries()) {
                const claw = makeMesh(`mole_claw_${prefix}${side}_${cIdx + 1}`, isFront ? frontClawGeo : rearClawGeo, matClaw);
                claw.position.set(cx, -0.003 * S, (isFront ? 0.028 : 0.022) * S);
                claw.rotation.x = 0.14;
                paw.add(claw);
            }
        }
    }
    frontPawGeo.dispose();
    rearPawGeo.dispose();
    frontClawGeo.dispose();
    rearClawGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.006 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 28], y: [-38, 38] }
    });
    const tailRes = makeSkinnedTube(
        'mole_tail',
        [[0, 0, 0], [0, -0.004 * S, -0.028 * S], [0, 0.006 * S, -0.056 * S]],
        [0.018 * S, 0.015 * S, 0.009 * S],
        matPink,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-35, 35] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.002 * S, 0.044 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_mole_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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