// Asset: sleepy_canopy_sloth | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Kawaii vinyl-chibi rainforest sloth with teardrop eye mask, sculpted curved claws,
// synced facial morphs, skinned quadruped/tail rig, and asymmetric hibiscus-vine collar.

export const meta = {
    id: 'sleepy_canopy_sloth',
    name: 'Sleepy Canopy Sloth',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'sloth', 'rainforest', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'three_toed_cocoa', options: ['three_toed_cocoa', 'mossy_rainforest', 'albino_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.01 },
        hasLeafAccessory: { type: 'boolean', group: 'structure', default: true },
        clawStyle: { type: 'select', group: 'structure', default: 'three_toed', options: ['three_toed', 'two_toed'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Canopy Sloth', values: { colorway: 'three_toed_cocoa', accentColor: '', bodyLength: 0.26, hasLeafAccessory: true, clawStyle: 'three_toed', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Baby Two-Toe', values: { colorway: 'three_toed_cocoa', accentColor: '', bodyLength: 0.23, hasLeafAccessory: false, clawStyle: 'two_toed', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Mossy Elder', values: { colorway: 'mossy_rainforest', accentColor: '', bodyLength: 0.30, hasLeafAccessory: true, clawStyle: 'three_toed', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Firefly Sloth', values: { colorway: 'mossy_rainforest', accentColor: '#00E5FF', bodyLength: 0.27, hasLeafAccessory: true, clawStyle: 'three_toed', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cream Cloud', values: { colorway: 'albino_cream', accentColor: '#FF9E2C', bodyLength: 0.28, hasLeafAccessory: false, clawStyle: 'two_toed', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['canopy_hammock_branch', 'tropical_hibiscus_pot', 'cozy_pet_bed', 'golden_mochi_shiba'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, makeSkinnedTube, makeTaperedTube, makeBeveledExtrude,
        makeSmoothBlob, makeRoundedBox, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['three_toed_cocoa', 'mossy_rainforest', 'albino_cream'], 'three_toed_cocoa');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const hasLeafAccessory = options.hasLeafAccessory !== undefined ? Boolean(options.hasLeafAccessory) : true;
    const clawStyle = pick(options.clawStyle, ['three_toed', 'two_toed'], 'three_toed');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasLeafAccessory, clawStyle, nightMode, scale: S });

    const PALETTES = {
        three_toed_cocoa: {
            coat: '#8E715B', face: '#F2E5D2', mask: '#4A3629', belly: '#DFD0BC',
            dorsal: '#6B513E', claw: '#E9DFC8', vine: '#3B8C5A', flower: '#FF6B7A',
            brass: '#D4A24C', glow: '#FF9E2C'
        },
        mossy_rainforest: {
            coat: '#707B63', face: '#ECE5D0', mask: '#3E362E', belly: '#D8D4BF',
            dorsal: '#4E6B47', claw: '#E4DAC2', vine: '#2E6F40', flower: '#FF8A5B',
            brass: '#D4A24C', glow: '#00E5FF'
        },
        albino_cream: {
            coat: '#EFE7DA', face: '#FFF8EE', mask: '#B99E86', belly: '#FFFFFF',
            dorsal: '#D8C7B2', claw: '#F6EFE0', vine: '#56A846', flower: '#FF758F',
            brass: '#E2B455', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.three_toed_cocoa;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.194 * S,
        craniumW: 0.228 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.098 * S,
        chestRy: 0.094 * S,
        legLen: 0.102 * S,
        hipY: 0.144 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        clawCount: clawStyle === 'two_toed' ? 2 : 3
    });

    const matCoat = makeMat('mat_sloth_coat', 'organic_skin', { color: pal.coat, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matFace = makeMat('mat_sloth_face', 'organic_skin', { color: pal.face, roughness: 0.45, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.07 });
    const matMask = makeMat('mat_sloth_mask', 'organic_skin', { color: pal.mask, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.05 });
    const matBelly = makeMat('mat_sloth_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matDorsal = makeMat('mat_sloth_dorsal', 'organic_skin', { color: pal.dorsal, roughness: 0.50, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matClaw = makeMat('mat_sloth_claw', 'secondary_trim', { color: pal.claw, roughness: 0.52, metalness: 0.04, microKind: 'horn_bone' });
    const matEye = makeMat('mat_sloth_eye', 'glass_clear', { color: '#1A1C22', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_sloth_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_sloth_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matVine = makeMat('mat_sloth_vine', 'cloth_accent', { color: pal.vine, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold' });
    const matFlower = makeMat('mat_sloth_flower', 'cloth_accent', { color: pal.flower, roughness: 0.58, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_sloth_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.85 });
    const matFirefly = makeMat('mat_sloth_firefly', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.three_toed_cocoa;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sloth_coat) matByName.mat_sloth_coat.color.set(p.coat);
        if (matByName.mat_sloth_face) matByName.mat_sloth_face.color.set(p.face);
        if (matByName.mat_sloth_mask) matByName.mat_sloth_mask.color.set(p.mask);
        if (matByName.mat_sloth_belly) matByName.mat_sloth_belly.color.set(p.belly);
        if (matByName.mat_sloth_dorsal) matByName.mat_sloth_dorsal.color.set(p.dorsal);
        if (matByName.mat_sloth_claw) matByName.mat_sloth_claw.color.set(p.claw);
        if (matByName.mat_sloth_vine) matByName.mat_sloth_vine.color.set(p.vine);
        if (matByName.mat_sloth_flower) matByName.mat_sloth_flower.color.set(p.flower);
        if (matByName.mat_sloth_brass) matByName.mat_sloth_brass.color.set(p.brass);
        if (matByName.mat_sloth_firefly) {
            matByName.mat_sloth_firefly.color.set(g);
            setDayEmissive(matByName.mat_sloth_firefly, g, 0.16);
            setNightEmissive(matByName.mat_sloth_firefly, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.00, 0.015 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('sloth_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.36, L.torsoLen * 0.62, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.85 });
    const bellyPatch = makeMesh('sloth_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const dorsalGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.60, L.halfL * 0.55, {
        segZ: 10, segA: 12, spanAngleDeg: 82, thickness: 0.0026 * S, clearance: -0.0003 * S
    });
    bodyPivot.add(makeMesh('sloth_dorsal_marking', dorsalGeo, matDorsal));
    dorsalGeo.dispose();

    const tuftGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.35, seed: 17 });
    const tuftSpecs = [
        { name: 'sloth_back_tuft_1', z: -L.halfL * 0.25, ang: 0.16, rotY: 0.22 },
        { name: 'sloth_back_tuft_2', z: -L.halfL * 0.48, ang: -0.20, rotY: -0.18 }
    ];
    for (const ts of tuftSpecs) {
        const f = torsoSpec.evalSurfaceFrameAt(ts.z, ts.ang, -0.004 * S);
        const tuft = makeMesh(ts.name, tuftGeo, matDorsal);
        tuft.position.set(f.pos[0], f.pos[1], f.pos[2]);
        tuft.rotation.set(f.rotLongitudinal[0] - 0.15, ts.rotY + (rand() - 0.5) * 0.06, f.rotLongitudinal[2]);
        bodyPivot.add(tuft);
    }
    tuftGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.70], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });

    const ruffPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ruffPts.push([Math.sin(a) * 0.072 * S, 0.008 * S - Math.cos(a) * 0.012 * S, Math.cos(a) * 0.068 * S]);
    }
    const ruffGeo = makeTaperedTube(ruffPts, 0.022 * S, 16, 8, { closed: true, profile: 'round' });
    neckPivot.add(makeMesh('sloth_neck_ruff', ruffGeo, matCoat));
    ruffGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.056 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.06, faceFlatten: 0.14
    });
    const headMesh = markNamedPart(makeMesh('sloth_head', headGeo, matFace));
    headPivot.add(headMesh);
    headGeo.dispose();

    const hoodCapGeo = makeSmoothBlob(L.craniumW * 0.515, { wSeg: 14, hSeg: 10, amp: 0.015, scaleX: 1.0, scaleY: 0.90, scaleZ: 0.88, seed: 5 });
    const hoodCap = makeMesh('sloth_head_fur_cap', hoodCapGeo, matCoat);
    hoodCap.position.set(0, 0.014 * S, -0.020 * S);
    headPivot.add(hoodCap);
    hoodCapGeo.dispose();

    const maskPatchGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.48, scaleY: 0.86, scaleZ: 0.11 });
    const maskMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mPatch = makeMesh(`sloth_eyemask_${side}`, maskPatchGeo, matMask, false);
        mPatch.userData.aoOccluder = false;
        snapToSurface(mPatch, headMesh, { parent: headPivot, azimuthDeg: sgn * 31, elevationDeg: -4, normalOffset: -0.0008 * S, rollDeg: sgn * -16 });
        maskMeshes[side] = mPatch;
    }
    maskPatchGeo.dispose();

    const rEye = 0.135 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.98, 1.02, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.25, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const lidGeo = makeSmoothBlob(rEye * 1.08, { wSeg: 10, hSeg: 6, amp: 0, scaleX: 1.06, scaleY: 0.42, scaleZ: 0.56 });
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`sloth_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`sloth_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.22, rEye * 0.43);
        const clB = makeMesh(`sloth_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.22, -rEye * 0.20, rEye * 0.43);
        const lid = makeMesh(`sloth_eyelid_${side}`, lidGeo, matMask, false);
        lid.position.set(0, rEye * 0.56, rEye * 0.14);
        lid.rotation.z = sgn * -0.14;
        eyeM.add(clA, clB, lid);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 27, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose(); lidGeo.dispose();

    const noseGeo = makeSmoothBlob(0.017 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.38, scaleY: 0.82, scaleZ: 0.72 });
    const noseMesh = makeMesh('sloth_nose', noseGeo, matMask, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -12, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.22, scaleY: 0.82, scaleZ: 0.68 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`sloth_muzzle_${side}`, puffGeo, matFace);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 10, elevationDeg: -19, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.32, scaleY: 0.68, scaleZ: 0.30 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`sloth_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: maskMeshes.l, partRole: 'generic' },
            { mesh: maskMeshes.r, partRole: 'generic' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const crownTuftGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.15, seed: 9 });
    const ct1 = makeMesh('sloth_crown_tuft_1', crownTuftGeo, matCoat);
    snapToSurface(ct1, headMesh, { parent: headPivot, azimuthDeg: -14, elevationDeg: 74, normalOffset: -0.006 * S, rollDeg: 18 });
    const ct2 = makeMesh('sloth_crown_tuft_2', crownTuftGeo, matDorsal);
    ct2.scale.set(0.80, 0.80, 0.80);
    snapToSurface(ct2, headMesh, { parent: headPivot, azimuthDeg: 155, elevationDeg: 64, normalOffset: -0.005 * S, rollDeg: -12 });
    crownTuftGeo.dispose();

    const earGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.78, scaleY: 1.05, scaleZ: 0.62 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.088 * S, 0.044 * S, -0.008 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 15], z: [-18, 18] }
        });
        const tiltZ = side === 'l' ? 0.24 : -0.10;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.05, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`sloth_ear_${side}`, earGeo, matCoat);
        earMesh.position.set(sgn * 0.004 * S, -0.004 * S, 0);
        earOff.add(earMesh);
    }
    earGeo.dispose();

    if (hasLeafAccessory) {
        const vinePts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            vinePts.push([
                Math.sin(a) * 0.084 * S,
                0.036 * S - Math.cos(a) * 0.020 * S,
                L.halfL * 0.62 + Math.cos(a) * 0.075 * S
            ]);
        }
        const vineGeo = makeTaperedTube(vinePts, 0.011 * S, 18, 8, { closed: true, profile: 'round' });
        bodyPivot.add(makeMesh('sloth_vine_collar', vineGeo, matVine));
        vineGeo.dispose();

        const rCharm = 0.019 * S;
        const charmX = 0.018 * S;
        const charmY = 0.002 * S;
        const charmZ = L.halfL * 0.62 + 0.082 * S;
        const bailGeo = new THREE.TorusGeometry(0.008 * S, 0.0028 * S, 6, 10);
        const bail = makeMesh('sloth_charm_bail', bailGeo, matBrass, false);
        bail.position.set(charmX, charmY + rCharm * 0.95, charmZ);
        bodyPivot.add(bail);
        bailGeo.dispose();

        const capGeo = new THREE.CylinderGeometry(rCharm * 0.56, rCharm * 0.68, 0.008 * S, 8);
        const cap = makeMesh('sloth_charm_cap', capGeo, matBrass, false);
        cap.position.set(charmX, charmY + rCharm * 0.72, charmZ);
        bodyPivot.add(cap);
        capGeo.dispose();

        const fireflyGeo = makeSmoothBlob(rCharm, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.95, scaleY: 1.08, scaleZ: 0.95 });
        const firefly = makeMesh('sloth_firefly_charm', fireflyGeo, matFirefly, false);
        firefly.position.set(charmX, charmY, charmZ);
        bodyPivot.add(firefly);
        fireflyGeo.dispose();

        const stemGeo = makeTaperedTube([[0, 0, 0], [0.014 * S, 0.024 * S, 0.006 * S], [0.022 * S, 0.040 * S, 0.012 * S]], [0.005 * S, 0.004 * S, 0.003 * S], 8, 6);
        const stem = makeMesh('sloth_leaf_stem', stemGeo, matVine);
        stem.position.set(0.062 * S, 0.062 * S, 0.004 * S);
        headPivot.add(stem);
        stemGeo.dispose();

        const leafPts = [[0, 0], [0.018 * S, 0.016 * S], [0.020 * S, 0.038 * S], [0, 0.056 * S], [-0.020 * S, 0.038 * S], [-0.018 * S, 0.016 * S]];
        const leafGeo = makeBeveledExtrude(leafPts, 0.005 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.006 * S });
        const leaf1 = makeMesh('sloth_ear_leaf_1', leafGeo, matVine);
        leaf1.position.set(0.078 * S, 0.092 * S, 0.012 * S);
        leaf1.rotation.set(0.18, 0.22, -0.58);
        headPivot.add(leaf1);

        const leaf2 = makeMesh('sloth_ear_leaf_2', leafGeo, matVine);
        leaf2.scale.set(0.76, 0.76, 0.76);
        leaf2.position.set(0.082 * S, 0.084 * S, 0.002 * S);
        leaf2.rotation.set(-0.22, -0.35, -1.18);
        headPivot.add(leaf2);
        leafGeo.dispose();

        const flCenterX = 0.072 * S;
        const flCenterY = 0.084 * S;
        const flCenterZ = 0.022 * S;
        const flCoreGeo = makeSmoothBlob(0.009 * S, { wSeg: 8, hSeg: 6, amp: 0 });
        const flCore = makeMesh('sloth_hibiscus_core', flCoreGeo, matFirefly, false);
        flCore.position.set(flCenterX, flCenterY, flCenterZ);
        headPivot.add(flCore);
        flCoreGeo.dispose();

        const rPetal = 0.013 * S;
        const petalGeo = makeSmoothBlob(rPetal, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 1.25, scaleZ: 0.36 });
        for (let p = 0; p < 5; p++) {
            const ang = (p / 5) * Math.PI * 2 + 0.25;
            const petal = makeMesh(`sloth_hibiscus_petal_${p}`, petalGeo, matFlower, false);
            petal.position.set(
                flCenterX + Math.cos(ang) * 0.013 * S,
                flCenterY + Math.sin(ang) * 0.013 * S,
                flCenterZ - 0.003 * S
            );
            petal.rotation.set(0.15, 0.22, ang - Math.PI * 0.5);
            headPivot.add(petal);
        }
        petalGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.062 * S, 0.014 * S, 2, 2.25);
    const clawThick = clawStyle === 'two_toed' ? 0.0068 * S : 0.0054 * S;
    const clawGeo = makeTaperedTube(
        [[0, 0.002 * S, -0.006 * S], [0, 0.003 * S, 0.012 * S], [0, -0.007 * S, 0.024 * S]],
        [clawThick, clawThick * 0.78, clawThick * 0.24],
        10, 6
    );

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
                rTop: 0.035 * S, rJoint: 0.029 * S, rEnd: 0.025 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`sloth_paw_${prefix}${side}`, pawGeo, matDorsal);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            const spreadX = L.clawCount === 2 ? [-0.011 * S, 0.011 * S] : [-0.015 * S, 0, 0.015 * S];
            for (let c = 0; c < spreadX.length; c++) {
                const claw = makeMesh(`sloth_claw_${prefix}${side}_${c + 1}`, clawGeo, matClaw);
                claw.position.set(spreadX[c], -0.004 * S, 0.026 * S);
                claw.rotation.y = spreadX[c] * 5.2;
                paw.add(claw);
            }
        }
    }
    pawGeo.dispose();
    clawGeo.dispose();

    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);
    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.010 * S, -L.halfL * 0.82], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-35, 35] }
    });
    const tailRes = makeSkinnedTube(
        'sloth_tail',
        [[0, 0, 0.028 * S], [0, -0.006 * S, -0.022 * S], [0, -0.012 * S, -0.048 * S]],
        [0.024 * S, 0.026 * S, 0.016 * S],
        matCoat,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-35, 35] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.032 * S, L.headLen * 0.50], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_sloth_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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