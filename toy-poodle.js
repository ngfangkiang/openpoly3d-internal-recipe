// Asset: toy_poodle | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Kawaii vinyl-chibi Toy Poodle with curly pom-pom grooming styles, floppy asymmetric ears,
// synchronized glTF 2.0 facial morphs, and unified quadruped hybrid skinning.

export const meta = {
    id: 'toy_poodle',
    name: 'Toy Poodle',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'poodle', 'dog', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apricot_cream', options: ['apricot_cream', 'snow_cloud', 'truffle_cocoa'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.02 },
        groomingStyle: { type: 'select', group: 'structure', default: 'pom_pom_classic', options: ['pom_pom_classic', 'teddy_bear', 'royal_lion'] },
        hasCollarBow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apricot Pom-Pom',
            values: { colorway: 'apricot_cream', accentColor: '', bodyLength: 0.26, groomingStyle: 'pom_pom_classic', hasCollarBow: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Teacup Teddy',
            values: { colorway: 'apricot_cream', accentColor: '', bodyLength: 0.23, groomingStyle: 'teddy_bear', hasCollarBow: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Royal Show Poodle',
            values: { colorway: 'truffle_cocoa', accentColor: '', bodyLength: 0.30, groomingStyle: 'royal_lion', hasCollarBow: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Starlight Cloud',
            values: { colorway: 'snow_cloud', accentColor: '#00E5FF', bodyLength: 0.26, groomingStyle: 'teddy_bear', hasCollarBow: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Snow Lion Cut',
            values: { colorway: 'snow_cloud', accentColor: '#FF3B6B', bodyLength: 0.28, groomingStyle: 'royal_lion', hasCollarBow: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cozy_pet_bed', 'food_bowl_kibble', 'grooming_brush_prop', 'wooden_garden_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeSkinnedLimb, makeSkinnedTube, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apricot_cream', 'snow_cloud', 'truffle_cocoa'], 'apricot_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const groomingStyle = pick(options.groomingStyle, ['pom_pom_classic', 'teddy_bear', 'royal_lion'], 'pom_pom_classic');
    const hasCollarBow = options.hasCollarBow !== undefined ? Boolean(options.hasCollarBow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, groomingStyle, hasCollarBow, nightMode, scale: S });

    const PALETTES = {
        apricot_cream: { coat: '#E6A874', trim: '#FFF4E4', collar: '#C93B4B', ribbon: '#E85B73', brass: '#D4A24C', glow: '#FF9E2C' },
        snow_cloud: { coat: '#F2F6FA', trim: '#FFFFFF', collar: '#2F6FD6', ribbon: '#5CA4F6', brass: '#E2B857', glow: '#00E5FF' },
        truffle_cocoa: { coat: '#6B4835', trim: '#D9BCA3', collar: '#3B8C5A', ribbon: '#59B47C', brass: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.apricot_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.20 * S,
        craniumW: 0.222 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.092 * S,
        chestRy: 0.090 * S,
        legLen: 0.106 * S,
        hipY: 0.148 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        hasPomPoms: groomingStyle === 'pom_pom_classic' || groomingStyle === 'royal_lion',
        hasLionMane: groomingStyle === 'royal_lion'
    });

    const matFleece = makeMat('mat_poodle_fleece', 'organic_skin', {
        color: pal.coat, roughness: 0.86, metalness: 0.0,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.08, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_poodle_trim', 'organic_skin', {
        color: pal.trim, roughness: 0.48, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matEye = makeMat('mat_poodle_eye', 'glass_clear', { color: '#181B22', roughness: 0.08, metalness: 0.10 });
    const matCatchlight = makeMat('mat_poodle_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_poodle_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTongue = makeMat('mat_poodle_tongue', 'organic_skin', { color: '#F0788C', roughness: 0.36, metalness: 0.02 });
    const matCollar = makeMat('mat_poodle_collar', 'cloth_accent', {
        color: pal.collar, roughness: 0.68, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matRibbon = makeMat('mat_poodle_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_poodle_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCharm = makeMat('mat_poodle_charm', 'emissive_core', {
        color: pal.brass, roughness: 0.22, metalness: 0.52,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apricot_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_poodle_fleece) matByName.mat_poodle_fleece.color.set(p.coat);
        if (matByName.mat_poodle_trim) matByName.mat_poodle_trim.color.set(p.trim);
        if (matByName.mat_poodle_collar) matByName.mat_poodle_collar.color.set(p.collar);
        if (matByName.mat_poodle_ribbon) matByName.mat_poodle_ribbon.color.set(p.ribbon);
        if (matByName.mat_poodle_brass) matByName.mat_poodle_brass.color.set(p.brass);
        if (matByName.mat_poodle_charm) {
            matByName.mat_poodle_charm.color.set(p.brass);
            setDayEmissive(matByName.mat_poodle_charm, g, 0.15);
            setNightEmissive(matByName.mat_poodle_charm, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.95, 0.98, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('poodle_torso', torsoGeo, matFleece)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.60, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.85 });
    const bellyPatch = makeMesh('poodle_belly_patch', bellyGeo, matTrim);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const chestFluffGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.25, scaleY: 0.96, scaleZ: 0.85, seed: 11 });
    const chestFluff = makeMesh('poodle_chest_fluff', chestFluffGeo, matFleece);
    chestFluff.position.set(0, sFront.cy - 0.006 * S, L.halfL * 0.86);
    bodyPivot.add(chestFluff);
    chestFluffGeo.dispose();

    if (L.hasLionMane) {
        const sShoulder = torsoSpec.evalAtZ(L.halfL * 0.48);
        const maneTopGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.4, scaleX: 1.48, scaleY: 0.86, scaleZ: 1.05, seed: 23 });
        const maneTop = makeMesh('poodle_mane_top', maneTopGeo, matFleece);
        maneTop.position.set(0, sShoulder.topY - 0.012 * S, L.halfL * 0.44);
        bodyPivot.add(maneTop);
        maneTopGeo.dispose();

        const maneSideGeo = makeSmoothBlob(0.054 * S, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 3.1, scaleX: 0.82, scaleY: 1.12, scaleZ: 1.18, seed: 29 });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const maneSide = makeMesh(`poodle_mane_${side}`, maneSideGeo, matFleece);
            maneSide.position.set(sgn * (sShoulder.rx * 0.78), sShoulder.cy + 0.012 * S, L.halfL * 0.46);
            bodyPivot.add(maneSide);
        }
        maneSideGeo.dispose();

        const sHip = torsoSpec.evalAtZ(-L.halfL * 0.52);
        const rosetteGeo = makeSmoothBlob(0.036 * S, { wSeg: 9, hSeg: 7, amp: 0.10, freq: 3.6, scaleX: 0.75, scaleY: 0.96, scaleZ: 1.05, seed: 37 });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const rosette = makeMesh(`poodle_hip_rosette_${side}`, rosetteGeo, matFleece);
            rosette.position.set(sgn * (sHip.rx * 0.88), sHip.cy + 0.022 * S, -L.halfL * 0.50);
            bodyPivot.add(rosette);
        }
        rosetteGeo.dispose();
    }

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.48, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.060 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.11, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('poodle_head', headGeo, matTrim));
    headPivot.add(headMesh);
    headGeo.dispose();

    const crownMainGeo = makeSmoothBlob(0.068 * S, { wSeg: 11, hSeg: 9, amp: 0.10, freq: 3.5, scaleX: 1.28, scaleY: 0.86, scaleZ: 1.15, seed: 41 });
    const crownMain = makeMesh('poodle_topknot_main', crownMainGeo, matFleece);
    crownMain.position.set(0, L.craniumH * 0.44, 0.004 * S);
    headPivot.add(crownMain);
    crownMainGeo.dispose();

    const crownSideGeo = makeSmoothBlob(0.044 * S, { wSeg: 9, hSeg: 7, amp: 0.09, freq: 3.3, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.08, seed: 47 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`poodle_topknot_${side}`, crownSideGeo, matFleece);
        puff.position.set(sgn * 0.048 * S, L.craniumH * 0.36, 0.012 * S);
        headPivot.add(puff);
    }
    crownSideGeo.dispose();

    const cheekCurlGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 3.2, scaleX: 0.90, scaleY: 0.92, scaleZ: 1.05, seed: 53 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const curl = makeMesh(`poodle_cheek_curl_${side}`, cheekCurlGeo, matFleece);
        curl.position.set(sgn * 0.088 * S, -0.022 * S, 0.022 * S);
        headPivot.add(curl);
    }
    cheekCurlGeo.dispose();

    const rEye = 0.14 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`poodle_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`poodle_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`poodle_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -4, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.78 });
    const noseMesh = makeMesh('poodle_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.0015 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.15, scaleY: 0.88, scaleZ: 0.82 });
    const muzzleMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`poodle_muzzle_${side}`, puffGeo, matTrim);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.005 * S });
        muzzleMeshes[side] = puff;
    }
    puffGeo.dispose();

    const chinGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.20, scaleY: 0.75, scaleZ: 0.80 });
    const chinMesh = makeMesh('poodle_chin_puff', chinGeo, matTrim);
    snapToSurface(chinMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -29, normalOffset: -0.005 * S });
    chinGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, L.headLen * 0.36], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    });
    const tongueGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.0, scaleX: 1.10, scaleY: 0.45, scaleZ: 1.35 });
    const tongueMesh = makeMesh('poodle_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, -0.004 * S, 0.022 * S);
    tongueMesh.rotation.x = 0.25;
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`poodle_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 40, elevationDeg: -18, normalOffset: -0.001 * S });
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
            { mesh: blushMeshes.r, partRole: 'blush' },
            { mesh: muzzleMeshes.l, partRole: 'lip_upper' },
            { mesh: muzzleMeshes.r, partRole: 'lip_upper' }
        ]
    });

    const earUpperGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 3.4, scaleX: 0.78, scaleY: 1.35, scaleZ: 0.96, seed: 61 });
    const earLowerGeo = makeSmoothBlob(0.046 * S, { wSeg: 10, hSeg: 8, amp: 0.11, freq: 3.6, scaleX: 0.88, scaleY: 1.10, scaleZ: 1.05, seed: 67 });
    const earHosts = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.092 * S, 0.032 * S, -0.008 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 22], z: [-28, 28] }
        });
        const flareZ = side === 'l' ? 0.34 : -0.16;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.06, 0, flareZ], [0, 0, 0], { isPreview: false });
        const earUpper = makeMesh(`poodle_ear_upper_${side}`, earUpperGeo, matFleece);
        earUpper.position.set(sgn * 0.010 * S, -0.028 * S, 0);
        const earLower = makeMesh(`poodle_ear_fluff_${side}`, earLowerGeo, matFleece);
        earLower.position.set(sgn * 0.018 * S, -0.072 * S, 0.006 * S);
        earOff.add(earUpper, earLower);
        earHosts[side] = earOff;
    }
    earUpperGeo.dispose();
    earLowerGeo.dispose();

    if (hasCollarBow) {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.080 * S, 0.042 * S - Math.cos(a) * 0.020 * S, L.halfL * 0.65 + Math.cos(a) * 0.070 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('poodle_collar', collarGeo, matCollar));
        collarGeo.dispose();

        const bowWingGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.35, scaleY: 0.85, scaleZ: 0.55 });
        const bowKnotGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.0, scaleY: 0.95, scaleZ: 0.90 });

        const bowOffsetX = 0.018 * S;
        const bowY = 0.022 * S;
        const bowZ = L.halfL * 0.65 + 0.078 * S;
        for (const sgn of [-1, 1]) {
            const wing = makeMesh(`poodle_collar_bow_${sgn > 0 ? 'l' : 'r'}`, bowWingGeo, matRibbon);
            wing.position.set(bowOffsetX + sgn * 0.019 * S, bowY, bowZ);
            wing.rotation.z = -sgn * 0.22;
            bodyPivot.add(wing);
        }
        const knot = makeMesh('poodle_collar_bow_knot', bowKnotGeo, matRibbon);
        knot.position.set(bowOffsetX, bowY, bowZ + 0.005 * S);
        bodyPivot.add(knot);

        const ringGeo = new THREE.TorusGeometry(0.009 * S, 0.003 * S, 6, 12);
        const ring = makeMesh('poodle_collar_ring', ringGeo, matBrass, false);
        ring.position.set(bowOffsetX, bowY - 0.014 * S, bowZ + 0.004 * S);
        bodyPivot.add(ring);
        ringGeo.dispose();

        const rCharm = 0.018 * S;
        const charmGeo = new THREE.SphereGeometry(rCharm, 10, 8);
        const charm = makeMesh('poodle_collar_charm', charmGeo, matCharm, false);
        charm.position.set(bowOffsetX, bowY - 0.026 * S, bowZ + 0.005 * S);
        bodyPivot.add(charm);
        charmGeo.dispose();

        for (const sgn of [-1, 1]) {
            const earWing = makeMesh(`poodle_ear_bow_${sgn > 0 ? 'l' : 'r'}`, bowWingGeo, matRibbon);
            earWing.position.set(0.008 * S + sgn * 0.015 * S, 0.018 * S, 0.026 * S);
            earWing.rotation.z = -sgn * 0.24;
            earWing.scale.setScalar(0.82);
            earHosts.l.add(earWing);
        }
        const earKnot = makeMesh('poodle_ear_bow_knot', bowKnotGeo, matRibbon);
        earKnot.position.set(0.008 * S, 0.018 * S, 0.030 * S);
        earKnot.scale.setScalar(0.82);
        earHosts.l.add(earKnot);

        bowWingGeo.dispose();
        bowKnotGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.052 * S, 0.030 * S, 0.060 * S, 0.013 * S, 2, 2.25);
    const pomGeo = makeSmoothBlob(0.034 * S, { wSeg: 9, hSeg: 7, amp: 0.10, freq: 3.4, scaleX: 1.08, scaleY: 0.88, scaleZ: 1.08, seed: 73 });
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.022 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const legMat = L.hasPomPoms ? matTrim : matFleece;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, legMat, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: 0.032 * S, rJoint: 0.026 * S, rEnd: 0.022 * S, chubbyFlare: 0.18, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`poodle_paw_${prefix}${side}`, pawGeo, matTrim);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.007 * S, leg.endLocalPos[2] + 0.009 * S);
            leg.lowerBone.add(paw);

            if (L.hasPomPoms) {
                const legPom = makeMesh(`poodle_leg_pom_${prefix}${side}`, pomGeo, matFleece);
                legPom.position.set(leg.endLocalPos[0], leg.endLocalPos[1] + 0.022 * S, leg.endLocalPos[2]);
                leg.lowerBone.add(legPom);
            }
        }
    }
    pawGeo.dispose();
    pomGeo.dispose();

    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.88);
    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.032 * S, -L.halfL * 0.82], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRadii = L.hasPomPoms
        ? [0.022 * S, 0.015 * S, 0.038 * S, 0.044 * S, 0.026 * S]
        : [0.024 * S, 0.028 * S, 0.034 * S, 0.032 * S, 0.022 * S];
    const tailRes = makeSkinnedTube(
        'poodle_tail',
        [
            [0, 0, 0.02 * S],
            [0, 0.024 * S, -0.028 * S],
            [0, 0.062 * S, -0.052 * S],
            [0, 0.095 * S, -0.044 * S],
            [0, 0.114 * S, -0.032 * S]
        ],
        tailRadii,
        matFleece,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.56, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.036 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_poodle_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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