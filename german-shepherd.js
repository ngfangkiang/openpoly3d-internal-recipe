// Asset: german_shepherd | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 2A pet_companion (vinyl_chibi) | Rig: quadruped_creature (hybrid_skinned)
// Features: Conformed black saddle, tall asymmetric ears, synced facial morphs, K9 gear variants

export const meta = {
    id: 'german_shepherd',
    name: 'German Shepherd',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'german_shepherd', 'dog', 'k9', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'black_tan', options: ['black_tan', 'sable_wolf', 'silver_shepherd'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.24, max: 0.31, step: 0.01 },
        gearStyle: { type: 'select', group: 'structure', default: 'tactical_collar', options: ['tactical_collar', 'k9_vest', 'bare'] },
        hasBandana: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Black & Tan K9',
            values: { colorway: 'black_tan', accentColor: '', bodyLength: 0.27, gearStyle: 'tactical_collar', hasBandana: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Shepherd Pup',
            values: { colorway: 'black_tan', accentColor: '', bodyLength: 0.24, gearStyle: 'bare', hasBandana: true, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Patrol K9 Unit',
            values: { colorway: 'sable_wolf', accentColor: '#FF9E2C', bodyLength: 0.31, gearStyle: 'k9_vest', hasBandana: false, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Watch K9',
            values: { colorway: 'silver_shepherd', accentColor: '#00E5FF', bodyLength: 0.28, gearStyle: 'k9_vest', hasBandana: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Off-Duty Sable',
            values: { colorway: 'sable_wolf', accentColor: '#FF9E2C', bodyLength: 0.29, gearStyle: 'bare', hasBandana: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['k9_dog_house', 'cozy_pet_bed', 'food_bowl_kibble', 'tactical_pet_leash'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeConformedSaddlePad, makeCurvedPatch,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['black_tan', 'sable_wolf', 'silver_shepherd'], 'black_tan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.31, 0.27);
    const gearStyle = pick(options.gearStyle, ['tactical_collar', 'k9_vest', 'bare'], 'tactical_collar');
    const hasBandana = Boolean(options.hasBandana);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, gearStyle, hasBandana, nightMode, scale: S });

    const PALETTES = {
        black_tan: {
            coat: '#D69450',
            saddle: '#282A30',
            belly: '#F6E4C6',
            innerEar: '#E6A698',
            gear: '#2D5166',
            bandana: '#C93B4B',
            metal: '#D4A24C',
            glow: '#FF9E2C'
        },
        sable_wolf: {
            coat: '#B4895D',
            saddle: '#34302C',
            belly: '#F0E1CA',
            innerEar: '#DE9E90',
            gear: '#3A6B4C',
            bandana: '#2F6FD6',
            metal: '#D4A24C',
            glow: '#FF9E2C'
        },
        silver_shepherd: {
            coat: '#B9C0C9',
            saddle: '#252933',
            belly: '#F2F6FA',
            innerEar: '#DFAAAA',
            gear: '#2F5BA6',
            bandana: '#D4A24C',
            metal: '#B8C4D0',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.black_tan;
    const beaconHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.214 * S,
        craniumW: 0.228 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.098 * S,
        chestRy: 0.094 * S,
        legLen: 0.108 * S,
        hipY: 0.148 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matCoat = makeMat('mat_gsd_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.46, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matSaddle = makeMat('mat_gsd_saddle', 'organic_skin', {
        color: pal.saddle, roughness: 0.48, metalness: 0.02,
        aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06
    });
    const matBelly = makeMat('mat_gsd_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matInnerEar = makeMat('mat_gsd_inner_ear', 'organic_skin', {
        color: pal.innerEar, roughness: 0.52, metalness: 0.0
    });
    const matEye = makeMat('mat_gsd_eye', 'glass_clear', {
        color: '#181B22', roughness: 0.07, metalness: 0.10
    });
    const matCatchlight = makeMat('mat_gsd_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_gsd_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matTongue = makeMat('mat_gsd_tongue', 'organic_skin', {
        color: '#F28B82', roughness: 0.36, metalness: 0.02
    });
    const matGear = makeMat('mat_gsd_gear', 'cloth_accent', {
        color: pal.gear, roughness: 0.72, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matBandana = makeMat('mat_gsd_bandana', 'cloth_accent', {
        color: pal.bandana, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHardware = makeMat('mat_gsd_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.85
    });
    const matBeacon = makeMat('mat_gsd_beacon', 'emissive_core', {
        color: pal.metal, roughness: 0.22, metalness: 0.50,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.4 : 0.16,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    const matK9Patch = makeCanvasDecal('mat_gsd_k9_patch', (ctx, w, h) => {
        ctx.fillStyle = '#1E242D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(6, w * 0.045);
        ctx.strokeRect(w * 0.06, h * 0.10, w * 0.88, h * 0.80);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.54)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('K9', w * 0.5, h * 0.53, w * 0.76);
    }, {
        width: 256, height: 128, roughness: 0.65, metalness: 0.05, transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.black_tan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gsd_coat) matByName.mat_gsd_coat.color.set(p.coat);
        if (matByName.mat_gsd_saddle) matByName.mat_gsd_saddle.color.set(p.saddle);
        if (matByName.mat_gsd_belly) matByName.mat_gsd_belly.color.set(p.belly);
        if (matByName.mat_gsd_inner_ear) matByName.mat_gsd_inner_ear.color.set(p.innerEar);
        if (matByName.mat_gsd_gear) matByName.mat_gsd_gear.color.set(p.gear);
        if (matByName.mat_gsd_bandana) matByName.mat_gsd_bandana.color.set(p.bandana);
        if (matByName.mat_gsd_hardware) matByName.mat_gsd_hardware.color.set(p.metal);
        if (matByName.mat_gsd_beacon) {
            matByName.mat_gsd_beacon.color.set(p.metal);
            setDayEmissive(matByName.mat_gsd_beacon, g, 0.16);
            setNightEmissive(matByName.mat_gsd_beacon, g, 1.4);
        }
    });

    // ---- Trunk & Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(
        L.torsoLen, L.chestRx, L.chestRy, 0.94, 0.96, 0.015 * S,
        { dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08 }
    );
    const torsoMesh = markNamedPart(makeMesh('gsd_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    // Flush black dorsal saddle marking
    const saddleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.72, L.halfL * 0.44, {
        segZ: 14, segA: 18, spanAngleDeg: 136, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    const saddleMesh = markNamedPart(makeMesh('gsd_saddle', saddleGeo, matSaddle));
    bodyPivot.add(saddleMesh);
    saddleGeo.dispose();

    // Cream ventral belly countershading
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.62, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.85 });
    const bellyPatch = makeMesh('gsd_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    // Plush chest ruff
    const ruffGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.15, scaleY: 0.95, scaleZ: 0.72, seed: 11 });
    const ruffMesh = makeMesh('gsd_chest_ruff', ruffGeo, matBelly);
    ruffMesh.position.set(0, sFront.cy - 0.014 * S, L.halfL * 0.76);
    bodyPivot.add(ruffMesh);
    ruffGeo.dispose();

    // ---- Neck, Head & Kawaii Shepherd Face ----
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.058 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.10, snoutProtrude: 0.13, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('gsd_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    // Subtle dark German Shepherd facial muzzle mask
    const maskGeo = makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.18, scaleY: 0.78, scaleZ: 0.85, seed: 3 });
    const maskMesh = makeMesh('gsd_muzzle_mask', maskGeo, matSaddle);
    snapToSurface(maskMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -14, normalOffset: -0.028 * S });
    maskGeo.dispose();

    // Glossy wide-set eyes with dual catchlights
    const rEye = 0.135 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`gsd_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`gsd_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`gsd_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    // Iconic tan eyebrow pips
    const browGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.40 });
    const browMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const br = makeMesh(`gsd_brow_${side}`, browGeo, matBelly, false);
        br.userData.aoOccluder = false;
        snapToSurface(br, headMesh, { parent: headPivot, azimuthDeg: sgn * 23, elevationDeg: 16, normalOffset: -0.001 * S });
        browMeshes[side] = br;
    }
    browGeo.dispose();

    // Button nose & :3 muzzle puffs
    const noseGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.28, scaleY: 0.86, scaleZ: 0.80 });
    const noseMesh = makeMesh('gsd_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -12, normalOffset: 0.002 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.88, scaleZ: 0.78 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`gsd_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matSaddle);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 10.5, elevationDeg: -20, normalOffset: -0.005 * S });
    }
    puffGeo.dispose();

    // Recessed jaw pivot + happy pink tongue
    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.036 * S, L.headLen * 0.34], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    }));
    const tongueGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.35 });
    const tongueMesh = makeMesh('gsd_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, -0.008 * S, 0.036 * S);
    tongueMesh.rotation.x = 0.28;
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    // Soft cheek blush
    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`gsd_blush_${side}`, blushGeo, matBlush, false);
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
            { mesh: browMeshes.l, partRole: 'brow_l' },
            { mesh: browMeshes.r, partRole: 'brow_r' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    // Tall pointed German Shepherd ears with inner pink recess & asymmetric right-ear tilt
    const earOuterGeo = makeBeveledExtrude(
        [[-0.036 * S, 0], [0.036 * S, 0], [0, 0.112 * S]],
        0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.015 * S }
    );
    const earInnerGeo = makeBeveledExtrude(
        [[-0.022 * S, 0.008 * S], [0.022 * S, 0.008 * S], [0, 0.082 * S]],
        0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.009 * S }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.062 * S, 0.072 * S, 0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 22], z: [-28, 28] }
        }));
        const tiltZ = side === 'l' ? 0.12 : -0.32;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.10, sgn * 0.12, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`gsd_ear_${side}`, earOuterGeo, matSaddle);
        earOuter.position.set(0, -0.018 * S, 0);
        const earInner = makeMesh(`gsd_ear_inner_${side}`, earInnerGeo, matInnerEar);
        earInner.position.set(0, -0.016 * S, 0.011 * S);
        earOff.add(earOuter, earInner);
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    // ---- Structure Knobs: Collar, K9 Harness Vest & Optional Bandana ----
    if (gearStyle !== 'bare') {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.086 * S,
                0.040 * S - Math.cos(a) * 0.022 * S,
                L.halfL * 0.64 + Math.cos(a) * 0.074 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.015 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('gsd_collar', collarGeo, matGear)));
        collarGeo.dispose();

        // Top-back brass D-ring buckle (back-3/4 & top-down detail)
        const dRingGeo = makeRoundedBox(0.026 * S, 0.014 * S, 0.024 * S, 0.005 * S, 2, 2.2);
        const dRing = makeMesh('gsd_collar_buckle', dRingGeo, matHardware);
        dRing.position.set(0, 0.068 * S, L.halfL * 0.64 - 0.072 * S);
        bodyPivot.add(dRing);
        dRingGeo.dispose();

        // Off-center glowing K9 tag / night beacon on chest
        const tagFrameGeo = new THREE.CylinderGeometry(0.017 * S, 0.017 * S, 0.008 * S, 12);
        tagFrameGeo.rotateX(Math.PI * 0.5);
        const tagFrame = makeMesh('gsd_collar_tag_frame', tagFrameGeo, matHardware);
        tagFrame.position.set(0.016 * S, 0.004 * S, L.halfL * 0.64 + 0.084 * S);
        bodyPivot.add(tagFrame);
        tagFrameGeo.dispose();

        const beaconGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
        const beaconMesh = makeMesh('gsd_k9_beacon', beaconGeo, matBeacon, false);
        beaconMesh.position.set(0.016 * S, 0.004 * S, L.halfL * 0.64 + 0.090 * S);
        bodyPivot.add(beaconMesh);
        beaconGeo.dispose();
    }

    if (gearStyle === 'k9_vest') {
        const vestGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.44, L.halfL * 0.46, {
            segZ: 12, segA: 18, spanAngleDeg: 184, thickness: 0.009 * S, clearance: 0.005 * S
        });
        const vestMesh = markNamedPart(makeMesh('gsd_k9_vest', vestGeo, matGear));
        bodyPivot.add(vestMesh);
        vestGeo.dispose();

        // Top-back tactical grab handle
        const handlePts = [
            [0, sMid.topY + 0.006 * S, L.halfL * 0.24],
            [0, sMid.topY + 0.036 * S, L.halfL * 0.14],
            [0, sMid.topY + 0.036 * S, -L.halfL * 0.14],
            [0, sMid.topY + 0.006 * S, -L.halfL * 0.24]
        ];
        const handleGeo = makeTaperedTube(handlePts, 0.009 * S, 12, 8, { profile: 'strap' });
        bodyPivot.add(makeMesh('gsd_vest_handle', handleGeo, matGear));
        handleGeo.dispose();

        // Asymmetric right-flank tactical pouch (-X)
        const pouchGeo = makeRoundedBox(0.032 * S, 0.056 * S, 0.072 * S, 0.009 * S, 2, 2.3);
        const pouchMesh = makeMesh('gsd_vest_pouch', pouchGeo, matGear);
        pouchMesh.position.set(-(sMid.rx + 0.014 * S), sMid.cy + 0.012 * S, -L.halfL * 0.06);
        pouchMesh.rotation.z = 0.14;
        bodyPivot.add(pouchMesh);
        pouchGeo.dispose();

        const claspGeo = makeRoundedBox(0.010 * S, 0.016 * S, 0.018 * S, 0.003 * S, 2, 2.2);
        const claspMesh = makeMesh('gsd_pouch_clasp', claspGeo, matHardware);
        claspMesh.position.set(-(sMid.rx + 0.030 * S), sMid.cy + 0.006 * S, -L.halfL * 0.06);
        bodyPivot.add(claspMesh);
        claspGeo.dispose();

        // Left-flank K9 unit patch plaque (+X)
        const patchBaseGeo = makeRoundedBox(0.012 * S, 0.042 * S, 0.076 * S, 0.004 * S, 2, 2.2);
        const patchBase = makeMesh('gsd_k9_plaque', patchBaseGeo, matSaddle);
        patchBase.position.set(sMid.rx + 0.010 * S, sMid.cy + 0.016 * S, L.halfL * 0.02);
        patchBase.rotation.z = -0.14;
        bodyPivot.add(patchBase);
        patchBaseGeo.dispose();

        mountSurfaceDecal('gsd_k9_decal', patchBase, matK9Patch, [0.068 * S, 0.034 * S], {
            face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    if (hasBandana) {
        const bandGeo = makeBeveledExtrude(
            [[-0.054 * S, 0.012 * S], [0.054 * S, 0.012 * S], [0, -0.064 * S]],
            0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S }
        );
        const bandMesh = markNamedPart(makeMesh('gsd_bandana', bandGeo, matBandana));
        bandMesh.position.set(0, sFront.cy - 0.006 * S, L.halfL * 0.94);
        bandMesh.rotation.x = -0.32;
        bodyPivot.add(bandMesh);
        bandGeo.dispose();

        const knotGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.3, scaleY: 0.85, scaleZ: 0.85 });
        const knotMesh = makeMesh('gsd_bandana_knot', knotGeo, matBandana);
        knotMesh.position.set(-0.020 * S, sFront.cy + 0.048 * S, L.halfL * 0.44);
        bodyPivot.add(knotMesh);
        knotGeo.dispose();
    }

    // ---- Short Plump Legs & Sculpted Paws (Independent Front/Rear Ground Solve) ----
    const pawGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.066 * S, 0.014 * S, 2, 2.25);
    const sockGeo = makeRoundedBox(0.048 * S, 0.024 * S, 0.050 * S, 0.012 * S, 2, 2.2);
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.024 * S);
        legPairLens[prefix] = pairLegLen;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.55,
                lowerLen: pairLegLen * 0.45,
                rTop: 0.035 * S,
                rJoint: 0.028 * S,
                rEnd: 0.024 * S,
                chubbyFlare: 0.20,
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const sock = makeMesh(`gsd_ankle_${prefix}${side}`, sockGeo, matBelly);
            sock.position.set(leg.endLocalPos[0], leg.endLocalPos[1] + 0.010 * S, leg.endLocalPos[2] + 0.002 * S);
            leg.lowerBone.add(sock);

            const paw = makeMesh(`gsd_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.011 * S);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();
    sockGeo.dispose();

    // ---- Plush Bushy Shepherd Saber Tail (Unified Skeleton) ----
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.018 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    }));
    const tailRes = makeSkinnedTube(
        'gsd_tail',
        [
            [0, 0, 0],
            [0, -0.018 * S, -0.068 * S],
            [0, 0.022 * S, -0.132 * S],
            [0, 0.072 * S, -0.148 * S]
        ],
        [0.026 * S, 0.036 * S, 0.030 * S, 0.016 * S],
        matSaddle,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 30], y: [-40, 40] }
        });
    }

    // ---- Sockets & Colliders ----
    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.048 * S], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_gsd_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headPivot, { name: 'col_gsd_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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