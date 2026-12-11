// Asset: woodland_squirrel | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2A pet_companion) | Rig: quadruped_creature | Vinyl Chibi
// Unified skeleton (body_pivot -> legs + neck/head/ears + bushy S-curved tail) + synced facial morphs

export const meta = {
    id: 'woodland_squirrel',
    name: 'Woodland Squirrel',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['squirrel', 'woodland', 'wildlife', 'acorn', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'russet_red', options: ['russet_red', 'silver_gray', 'autumn_cinnamon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.21, max: 0.28, step: 0.01 },
        tailFluff: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasAcornSatchel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Russet Forager',
            values: { colorway: 'russet_red', accentColor: '', bodyLength: 0.24, tailFluff: 1.0, hasAcornSatchel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Baby Kit',
            values: { colorway: 'russet_red', accentColor: '', bodyLength: 0.21, tailFluff: 0.85, hasAcornSatchel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Autumn Chonk',
            values: { colorway: 'autumn_cinnamon', accentColor: '', bodyLength: 0.28, tailFluff: 1.25, hasAcornSatchel: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Moonlit Scout',
            values: { colorway: 'silver_gray', accentColor: '#FF9E2C', bodyLength: 0.25, tailFluff: 1.1, hasAcornSatchel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wild Park Gray',
            values: { colorway: 'silver_gray', accentColor: '#00E5FF', bodyLength: 0.26, tailFluff: 1.15, hasAcornSatchel: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['oak_acorn_cluster', 'hollow_tree_stump', 'woodland_mushroom_ring', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeConformedSaddlePad, makeCurvedPatch,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeLatheProfile, makeSmoothBlob, makeRoundedBox, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['russet_red', 'silver_gray', 'autumn_cinnamon'], 'russet_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.21, 0.28, 0.24);
    const tailFluff = clamp(options.tailFluff, 0.8, 1.25, 1.0);
    const hasAcornSatchel = options.hasAcornSatchel !== undefined ? Boolean(options.hasAcornSatchel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tailFluff, hasAcornSatchel, nightMode, scale: S });

    const PALETTES = {
        russet_red: {
            coat: '#C65D2E', belly: '#FFF4E2', stripe: '#7E3518', earInner: '#E89B82',
            leather: '#5A3A22', acornNut: '#D49A4A', acornCap: '#6E4726', glow: '#FF9E2C'
        },
        silver_gray: {
            coat: '#828B96', belly: '#F4F7FA', stripe: '#4F5762', earInner: '#D9A7A0',
            leather: '#3B6E52', acornNut: '#D4A24C', acornCap: '#59422C', glow: '#00E5FF'
        },
        autumn_cinnamon: {
            coat: '#B46936', belly: '#FCEFD8', stripe: '#6E3C1E', earInner: '#E39A7E',
            leather: '#8C343A', acornNut: '#E0A84B', acornCap: '#5E3B20', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.russet_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.205 * S,
        craniumW: 0.222 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.090 * S,
        chestRy: 0.088 * S,
        legLen: 0.098 * S,
        hipY: 0.138 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        tailFluff
    });

    const matCoat = makeMat('mat_sq_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_sq_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.50, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matStripe = makeMat('mat_sq_stripe', 'organic_skin', {
        color: pal.stripe, roughness: 0.52, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.05
    });
    const matEarInner = makeMat('mat_sq_ear_inner', 'organic_skin', {
        color: pal.earInner, roughness: 0.52, metalness: 0.01, aoShadowTint: 'warm_peach'
    });
    const matEye = makeMat('mat_sq_eye', 'glass_clear', { color: '#181B22', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_sq_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matTooth = makeMat('mat_sq_tooth', 'secondary_trim', { color: '#FFFDF8', roughness: 0.32, metalness: 0.02 });
    const matBlush = makeMat('mat_sq_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matLeather = makeMat('mat_sq_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matAcornCap = makeMat('mat_sq_acorn_cap', 'wood_natural', {
        color: pal.acornCap, roughness: 0.78, metalness: 0.03, microKind: 'bark'
    });
    const matBrass = makeMat('mat_sq_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.55, hdrMetalness: 0.86
    });
    const matAcornGlow = makeMat('mat_sq_acorn_glow', 'emissive_core', {
        color: pal.acornNut, roughness: 0.24, metalness: 0.35,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.russet_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sq_coat) matByName.mat_sq_coat.color.set(p.coat);
        if (matByName.mat_sq_belly) matByName.mat_sq_belly.color.set(p.belly);
        if (matByName.mat_sq_stripe) matByName.mat_sq_stripe.color.set(p.stripe);
        if (matByName.mat_sq_ear_inner) matByName.mat_sq_ear_inner.color.set(p.earInner);
        if (matByName.mat_sq_leather) matByName.mat_sq_leather.color.set(p.leather);
        if (matByName.mat_sq_acorn_cap) matByName.mat_sq_acorn_cap.color.set(p.acornCap);
        if (matByName.mat_sq_acorn_glow) {
            matByName.mat_sq_acorn_glow.color.set(p.acornNut);
            setDayEmissive(matByName.mat_sq_acorn_glow, g, 0.12);
            setNightEmissive(matByName.mat_sq_acorn_glow, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.95, 1.00, 0.015 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('sq_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.82);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('sq_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const stripeGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.58, L.halfL * 0.46, {
        segZ: 10, segA: 10, spanAngleDeg: 52, thickness: 0.0024 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('sq_dorsal_stripe', stripeGeo, matStripe));
    stripeGeo.dispose();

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
        cheekFullness: 0.12, snoutProtrude: 0.12, faceFlatten: 0.08
    });
    const headMesh = markNamedPart(makeMesh('sq_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.145 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`sq_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`sq_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`sq_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const browGeo = makeSmoothBlob(0.012 * S, { wSeg: 6, hSeg: 5, amp: 0, scaleX: 1.35, scaleY: 0.55, scaleZ: 0.42 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const brow = makeMesh(`sq_brow_${side}`, browGeo, matBelly, false);
        snapToSurface(brow, headMesh, { parent: headPivot, azimuthDeg: sgn * 25, elevationDeg: 18, normalOffset: -0.002 * S });
    }
    browGeo.dispose();

    const noseGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.20, scaleY: 0.82, scaleZ: 0.80 });
    const noseMesh = makeMesh('sq_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -12, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.90, scaleZ: 0.78 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`sq_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -19, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const toothGeo = makeRoundedBox(0.009 * S, 0.013 * S, 0.006 * S, 0.002 * S, 2, 2.2);
    for (const sgn of [-1, 1]) {
        const tooth = makeMesh(`sq_tooth_${sgn > 0 ? 'l' : 'r'}`, toothGeo, matTooth, false);
        snapToSurface(tooth, headMesh, { parent: headPivot, azimuthDeg: sgn * 3.8, elevationDeg: -26, normalOffset: -0.001 * S });
    }
    toothGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`sq_blush_${side}`, blushGeo, matBlush, false);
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
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const earGeo = makeBeveledExtrude(
        [[-0.030 * S, 0], [0.030 * S, 0], [0.022 * S, 0.068 * S], [0, 0.094 * S], [-0.022 * S, 0.068 * S]],
        0.022 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.015 * S }
    );
    const earInnerGeo = makeBeveledExtrude(
        [[-0.017 * S, 0.010 * S], [0.017 * S, 0.010 * S], [0, 0.066 * S]],
        0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.007 * S }
    );
    const tuftGeo = makeTaperedTube(
        [[0, 0, 0], [0, 0.016 * S, -0.003 * S], [0, 0.032 * S, -0.008 * S]],
        [0.011 * S, 0.008 * S, 0.002 * S], 8, 7
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.064 * S, 0.066 * S, 0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? 0.34 : -0.15;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.06, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`sq_ear_${side}`, earGeo, matCoat);
        earMesh.position.set(0, -0.014 * S, 0);
        earOff.add(earMesh);

        const earIn = makeMesh(`sq_ear_inner_${side}`, earInnerGeo, matEarInner, false);
        earIn.position.set(0, -0.010 * S, 0.010 * S);
        earOff.add(earIn);

        const tuft = makeMesh(`sq_ear_tuft_${side}`, tuftGeo, matStripe);
        tuft.position.set(0, 0.068 * S, 0);
        earOff.add(tuft);
    }
    earGeo.dispose(); earInnerGeo.dispose(); tuftGeo.dispose();

    if (hasAcornSatchel) {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.078 * S,
                0.036 * S - Math.cos(a) * 0.018 * S,
                L.halfL * 0.64 + Math.cos(a) * 0.068 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.012 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('sq_collar_strap', collarGeo, matLeather));
        collarGeo.dispose();

        const rAcorn = 0.018 * S;
        const nutGeo = makeLatheProfile([
            [0, -rAcorn * 1.15],
            [rAcorn * 0.38, -rAcorn * 0.92],
            [rAcorn * 0.92, -rAcorn * 0.25],
            [rAcorn * 0.98, rAcorn * 0.35],
            [0, rAcorn * 0.45]
        ], 12);
        const capGeo = makeLatheProfile([
            [0, rAcorn * 0.20],
            [rAcorn * 1.12, rAcorn * 0.25],
            [rAcorn * 1.05, rAcorn * 0.72],
            [rAcorn * 0.32, rAcorn * 1.02],
            [0, rAcorn * 1.08]
        ], 12);
        const stemGeo = makeTaperedTube([[0, rAcorn * 0.96, 0], [0, rAcorn * 1.48, -0.003 * S]], [0.0035 * S, 0.0025 * S], 6, 6);

        const charmPos = [0.016 * S, 0.004 * S, L.halfL * 0.64 + 0.076 * S];
        const charmNut = makeMesh('sq_acorn_charm_nut', nutGeo, matAcornGlow, false);
        charmNut.position.set(charmPos[0], charmPos[1], charmPos[2]);
        charmNut.rotation.z = -0.14;
        const charmCap = makeMesh('sq_acorn_charm_cap', capGeo, matAcornCap);
        const charmStem = makeMesh('sq_acorn_charm_stem', stemGeo, matBrass);
        charmNut.add(charmCap, charmStem);
        bodyPivot.add(charmNut);

        const pouchGeo = makeRoundedBox(0.036 * S, 0.052 * S, 0.062 * S, 0.011 * S, 2, 2.3);
        const pouchMesh = makeMesh('sq_side_pouch', pouchGeo, matLeather);
        pouchMesh.position.set(-(sMid.rx * 0.88), sMid.cy + 0.006 * S, -0.012 * S);
        pouchMesh.rotation.z = 0.16;
        const flapGeo = makeRoundedBox(0.042 * S, 0.022 * S, 0.066 * S, 0.007 * S, 2, 2.2);
        const flapMesh = makeMesh('sq_pouch_flap', flapGeo, matAcornCap);
        flapMesh.position.set(-0.002 * S, 0.018 * S, 0);
        const claspGeo = makeRoundedBox(0.010 * S, 0.012 * S, 0.014 * S, 0.003 * S, 2, 2.2);
        const claspMesh = makeMesh('sq_pouch_clasp', claspGeo, matBrass, false);
        claspMesh.position.set(-0.021 * S, 0.006 * S, 0);
        pouchMesh.add(flapMesh, claspMesh);
        bodyPivot.add(pouchMesh);

        nutGeo.dispose(); capGeo.dispose(); stemGeo.dispose();
        pouchGeo.dispose(); flapGeo.dispose(); claspGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.050 * S, 0.028 * S, 0.058 * S, 0.013 * S, 2, 2.25);
    const toeGeo = makeSmoothBlob(0.009 * S, { wSeg: 6, hSeg: 5, amp: 0, scaleX: 0.9, scaleY: 0.85, scaleZ: 1.35 });
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.34;
        const pairLegLen = Math.max(0.048 * S, L.hipY + originY - 0.022 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: 0.032 * S, rJoint: 0.026 * S, rEnd: 0.022 * S, chubbyFlare: 0.20, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            const paw = makeMesh(`sq_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            for (const [ti, tx] of [-0.013 * S, 0, 0.013 * S].entries()) {
                const toe = makeMesh(`sq_toe_${prefix}${side}_${ti}`, toeGeo, matCoat, false);
                toe.position.set(tx, -0.003 * S, 0.026 * S);
                paw.add(toe);
            }
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose(); toeGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.020 * S, -L.halfL * 0.78], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    }));
    const tf = L.tailFluff;
    const tailPts = [
        [0, 0, 0.022 * S],
        [0, 0.036 * S, -0.056 * S],
        [0, 0.128 * S, -0.098 * S],
        [0, 0.228 * S, -0.058 * S],
        [0, 0.246 * S, 0.016 * S]
    ];
    const tailRadii = [
        0.026 * S,
        0.044 * S * tf,
        0.068 * S * tf,
        0.064 * S * tf,
        0.034 * S * tf
    ];
    const tailRes = makeSkinnedTube('sq_bushy_tail', tailPts, tailRadii, matCoat, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 20, radialSeg: 12
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 30], y: [-40, 40] }
        });
    }

    const tailPlumeGeo = makeSmoothBlob(0.032 * S * tf, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.92, scaleY: 1.05, scaleZ: 1.25 });
    const tailTipPlume = makeMesh('sq_tail_tip_plume', tailPlumeGeo, matBelly);
    tailTipPlume.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1] - 0.008 * S, tailRes.tipLocalPos[2] + 0.014 * S);
    tailRes.tipBone.add(tailTipPlume);
    tailPlumeGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.034 * S, L.headLen * 0.52], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_squirrel_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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