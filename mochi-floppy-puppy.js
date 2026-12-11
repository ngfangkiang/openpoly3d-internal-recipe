// Asset: mochi_floppy_puppy | Pack: pet_companion | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'mochi_floppy_puppy',
    name: 'Mochi Floppy Puppy',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'puppy', 'dog', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_biscuit', options: ['golden_biscuit', 'cocoa_beagle', 'milk_dalmatian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.01 },
        earStyle: { type: 'select', group: 'structure', default: 'floppy_velvet', options: ['floppy_velvet', 'perky_pup'] },
        hasCollarBandana: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mochi Puppy', values: { colorway: 'golden_biscuit', accentColor: '', bodyLength: 0.26, earStyle: 'floppy_velvet', hasCollarBandana: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Pup', values: { colorway: 'golden_biscuit', accentColor: '', bodyLength: 0.23, earStyle: 'floppy_velvet', hasCollarBandana: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Beagle', values: { colorway: 'cocoa_beagle', accentColor: '', bodyLength: 0.30, earStyle: 'floppy_velvet', hasCollarBandana: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Pup', values: { colorway: 'milk_dalmatian', accentColor: '#00E5FF', bodyLength: 0.27, earStyle: 'perky_pup', hasCollarBandana: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Perky Biscuit', values: { colorway: 'cocoa_beagle', accentColor: '#FF9E2C', bodyLength: 0.28, earStyle: 'perky_pup', hasCollarBandana: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cozy_pet_bed', 'kibble_food_bowl', 'squeaky_bone_toy', 'wooden_doghouse'],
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

    const colorway = pick(options.colorway, ['golden_biscuit', 'cocoa_beagle', 'milk_dalmatian'], 'golden_biscuit');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const earStyle = pick(options.earStyle, ['floppy_velvet', 'perky_pup'], 'floppy_velvet');
    const hasCollarBandana = options.hasCollarBandana !== undefined ? Boolean(options.hasCollarBandana) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, earStyle, hasCollarBandana, nightMode, scale: S });

    const PALETTES = {
        golden_biscuit: { coat: '#E5A863', patch: '#B87236', belly: '#FFF6E5', collar: '#C93B4B', tag: '#E6B84C', glow: '#FF9E2C' },
        cocoa_beagle: { coat: '#F5E8D5', patch: '#6E4726', belly: '#FFFFFF', collar: '#2F6FD6', tag: '#D4A24C', glow: '#00E5FF' },
        milk_dalmatian: { coat: '#F4F7FA', patch: '#3A414A', belly: '#FFFFFF', collar: '#3B8C5A', tag: '#F2B83B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_biscuit;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.202 * S,
        headLen: 0.208 * S,
        craniumW: 0.232 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.096 * S,
        chestRy: 0.093 * S,
        legLen: 0.102 * S,
        hipY: 0.144 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matCoat = makeMat('mat_pet_coat', 'organic_skin', { color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matPatch = makeMat('mat_pet_patch', 'organic_skin', { color: pal.patch, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matBelly = makeMat('mat_pet_belly', 'organic_skin', { color: pal.belly, roughness: 0.50, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matEarInner = makeMat('mat_pet_ear_inner', 'organic_skin', { color: '#F4C6A8', roughness: 0.52, metalness: 0.0 });
    const matEye = makeMat('mat_pet_eye', 'glass_clear', { color: '#1A1D24', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_pet_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_pet_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.52, metalness: 0.0 });
    const matTongue = makeMat('mat_pet_tongue', 'organic_skin', { color: '#FF7B89', roughness: 0.34, metalness: 0.02 });
    const matCollar = makeMat('mat_pet_collar', 'cloth_accent', { color: pal.collar, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_pet_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.54 });
    const matTag = makeMat('mat_pet_tag', 'emissive_core', {
        color: pal.tag, roughness: 0.22, metalness: 0.52,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('decal_paw_tag', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#5A3A22';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.60, w * 0.20, h * 0.16, 0, 0, Math.PI * 2);
        ctx.fill();
        const toes = [[0.28, 0.39], [0.42, 0.30], [0.58, 0.30], [0.72, 0.39]];
        for (const [tx, ty] of toes) {
            ctx.beginPath();
            ctx.ellipse(w * tx, h * ty, w * 0.075, h * 0.09, 0, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.35, metalness: 0.2 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_biscuit;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pet_coat) matByName.mat_pet_coat.color.set(p.coat);
        if (matByName.mat_pet_patch) matByName.mat_pet_patch.color.set(p.patch);
        if (matByName.mat_pet_belly) matByName.mat_pet_belly.color.set(p.belly);
        if (matByName.mat_pet_collar) matByName.mat_pet_collar.color.set(p.collar);
        if (matByName.mat_pet_tag) {
            matByName.mat_pet_tag.color.set(p.tag);
            setDayEmissive(matByName.mat_pet_tag, g, 0.12);
            setNightEmissive(matByName.mat_pet_tag, g, 1.35);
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
    bodyPivot.add(markNamedPart(makeMesh('pet_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.36, L.torsoLen * 0.62, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('pet_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const chestFluffGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.05, scaleY: 0.92, scaleZ: 0.68 });
    const chestFluff = makeMesh('pet_chest_fluff', chestFluffGeo, matBelly);
    chestFluff.position.set(0, sFront.cy - 0.010 * S, L.halfL * 0.78);
    bodyPivot.add(chestFluff);
    chestFluffGeo.dispose();

    const saddleSpotGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.42, L.halfL * 0.24, {
        segZ: 10, segA: 14, spanAngleDeg: 102, thickness: 0.0025 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('pet_dorsal_saddle', saddleSpotGeo, matPatch));
    saddleSpotGeo.dispose();

    const rumpSpotGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.78, -L.halfL * 0.48, {
        segZ: 6, segA: 10, spanAngleDeg: 58, thickness: 0.0022 * S, clearance: -0.0004 * S
    });
    const rumpSpot = makeMesh('pet_rump_spot', rumpSpotGeo, matPatch);
    rumpSpot.rotation.z = -0.26;
    bodyPivot.add(rumpSpot);
    rumpSpotGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.70], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.058 * S, 0.030 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.11, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('pet_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.14 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`pet_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`pet_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`pet_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const browGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.52 });
    const browMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const brow = makeMesh(`pet_brow_${side}`, browGeo, matBelly, false);
        brow.userData.aoOccluder = false;
        snapToSurface(brow, headMesh, { parent: headPivot, azimuthDeg: sgn * 22, elevationDeg: 19, normalOffset: -0.002 * S });
        browMeshes[side] = brow;
    }
    browGeo.dispose();

    const noseGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.28, scaleY: 0.84, scaleZ: 0.80 });
    const noseMesh = makeMesh('pet_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.16, scaleY: 0.88, scaleZ: 0.80 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`pet_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`pet_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 40, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, 0.056 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    });
    const jawOff = makeBoneOffset(jawPivot, 'jaw_off', [0.22, 0, 0], [0, 0, 0], { isPreview: false });
    const tongueGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.92, scaleY: 0.42, scaleZ: 1.35 });
    const tongueMesh = makeMesh('pet_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, -0.004 * S, 0.026 * S);
    jawOff.add(tongueMesh);
    tongueGeo.dispose();

    const tuftGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.95, scaleY: 1.20, scaleZ: 1.05 });
    const crownTuft = makeMesh('pet_crown_tuft', tuftGeo, matCoat);
    crownTuft.position.set(0.016 * S, L.craniumH * 0.44, 0.014 * S);
    crownTuft.rotation.set(0.18, 0.12, -0.28);
    headPivot.add(crownTuft);
    tuftGeo.dispose();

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

    if (earStyle === 'floppy_velvet') {
        const floppyGeo = makeBeveledExtrude(
            [[-0.026 * S, 0.010 * S], [0.026 * S, 0.010 * S], [0.036 * S, -0.058 * S], [0.018 * S, -0.098 * S], [-0.018 * S, -0.098 * S], [-0.036 * S, -0.058 * S]],
            0.020 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.016 * S }
        );
        const floppyInnerGeo = makeBeveledExtrude(
            [[-0.016 * S, -0.004 * S], [0.016 * S, -0.004 * S], [0.020 * S, -0.072 * S], [-0.020 * S, -0.072 * S]],
            0.008 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S }
        );
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.088 * S, 0.050 * S, 0.002 * S], {
                role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-28, 28] }
            });
            const tiltZ = side === 'l' ? 0.34 : -0.16;
            const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.10, sgn * 0.32, tiltZ], [0, 0, 0], { isPreview: false });
            const earM = makeMesh(`pet_ear_${side}`, floppyGeo, matPatch);
            earM.position.set(sgn * 0.004 * S, 0.004 * S, 0);
            const innerM = makeMesh(`pet_ear_inner_${side}`, floppyInnerGeo, matEarInner);
            innerM.position.set(sgn * 0.004 * S, 0.002 * S, 0.009 * S);
            earOff.add(earM, innerM);
        }
        floppyGeo.dispose();
        floppyInnerGeo.dispose();
    } else {
        const perkyGeo = makeBeveledExtrude(
            [[-0.036 * S, 0], [0.036 * S, 0], [0, 0.098 * S]],
            0.024 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.016 * S }
        );
        const perkyInnerGeo = makeBeveledExtrude(
            [[-0.020 * S, 0.010 * S], [0.020 * S, 0.010 * S], [0, 0.068 * S]],
            0.008 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S }
        );
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.068 * S, 0.068 * S, 0.008 * S], {
                role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-25, 25] }
            });
            const tiltZ = side === 'l' ? 0.36 : -0.16;
            const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.08, 0, tiltZ], [0, 0, 0], { isPreview: false });
            const earM = makeMesh(`pet_ear_${side}`, perkyGeo, matPatch);
            earM.position.set(0, -0.012 * S, 0);
            const innerM = makeMesh(`pet_ear_inner_${side}`, perkyInnerGeo, matEarInner);
            innerM.position.set(0, -0.010 * S, 0.011 * S);
            earOff.add(earM, innerM);
        }
        perkyGeo.dispose();
        perkyInnerGeo.dispose();
    }

    if (hasCollarBandana) {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.084 * S, 0.038 * S - Math.cos(a) * 0.020 * S, L.halfL * 0.64 + Math.cos(a) * 0.074 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('pet_collar', collarGeo, matCollar));
        collarGeo.dispose();

        const buckleGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.024 * S, 0.004 * S, 2, 2.2);
        const buckle = makeMesh('pet_collar_buckle', buckleGeo, matBrass);
        buckle.position.set(-0.084 * S, 0.038 * S, L.halfL * 0.64);
        bodyPivot.add(buckle);
        buckleGeo.dispose();

        const bandanaGeo = makeBeveledExtrude(
            [[-0.048 * S, 0], [0.048 * S, 0], [0, -0.064 * S]],
            0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S }
        );
        const bandana = makeMesh('pet_bandana', bandanaGeo, matCollar);
        bandana.position.set(0.010 * S, 0.016 * S, L.halfL * 0.64 + 0.078 * S);
        bandana.rotation.set(-0.24, 0.14, 0.08);
        bodyPivot.add(bandana);
        bandanaGeo.dispose();

        const tagGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.008 * S, 0.004 * S, 2, 2.35);
        const tagMesh = makeMesh('pet_collar_tag', tagGeo, matTag, false);
        tagMesh.position.set(0.014 * S, 0.004 * S, L.halfL * 0.64 + 0.088 * S);
        tagMesh.rotation.set(-0.18, 0.14, 0.06);
        bodyPivot.add(tagMesh);
        tagGeo.dispose();
        mountSurfaceDecal('decal_collar_tag_paw', tagMesh, matTagDecal, [0.023 * S, 0.023 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: tagMesh
        });
    }

    const pawGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.064 * S, 0.014 * S, 2, 2.25);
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
                rTop: 0.035 * S, rJoint: 0.029 * S, rEnd: 0.025 * S, chubbyFlare: 0.21, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            const paw = makeMesh(`pet_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.028 * S, -L.halfL * 0.82], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRes = makeSkinnedTube(
        'pet_tail',
        [[0, 0, 0.028 * S], [0, 0.042 * S, -0.048 * S], [0, 0.102 * S, -0.058 * S], [0, 0.122 * S, -0.026 * S]],
        [0.024 * S, 0.032 * S, 0.030 * S, 0.016 * S],
        matCoat,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-42, 42] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.042 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_pet_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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