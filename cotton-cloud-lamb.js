// Asset: cotton_cloud_lamb | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Kawaii vinyl-chibi meadow lamb companion with layered fleece puffs, droopy asymmetric ears, pasture bell, and synced facial morphs.
// Rig: quadruped_creature (unified hybrid skeleton, 4 stubby legs planted flat on y=0, skinned plush tail, jaw_pivot, ear_l/r_pivot).

export const meta = {
    id: 'cotton_cloud_lamb',
    name: 'Cotton Cloud Lamb',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'lamb', 'sheep', 'farm', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_meadow', options: ['ivory_meadow', 'blacknose_valais', 'caramel_oat'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.24, max: 0.31, step: 0.01 },
        woolFluffStyle: { type: 'select', group: 'structure', default: 'cloud_puff', options: ['cloud_puff', 'sheared_trim'] },
        hasCollarBell: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Meadow Lamb', values: { colorway: 'ivory_meadow', accentColor: '', bodyLength: 0.27, woolFluffStyle: 'cloud_puff', hasCollarBell: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Lambkin', values: { colorway: 'ivory_meadow', accentColor: '', bodyLength: 0.24, woolFluffStyle: 'sheared_trim', hasCollarBell: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Fluffy Cloud Ram', values: { colorway: 'caramel_oat', accentColor: '', bodyLength: 0.31, woolFluffStyle: 'cloud_puff', hasCollarBell: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Lamb', values: { colorway: 'blacknose_valais', accentColor: '#00E5FF', bodyLength: 0.28, woolFluffStyle: 'cloud_puff', hasCollarBell: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Summer Sheared', values: { colorway: 'blacknose_valais', accentColor: '#FF9E2C', bodyLength: 0.29, woolFluffStyle: 'sheared_trim', hasCollarBell: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_mochi_shiba', 'wooden_pasture_fence', 'hay_bale_bundle', 'cozy_pet_bed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, makeLatheProfile, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_meadow', 'blacknose_valais', 'caramel_oat'], 'ivory_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.31, 0.27);
    const woolFluffStyle = pick(options.woolFluffStyle, ['cloud_puff', 'sheared_trim'], 'cloud_puff');
    const hasCollarBell = options.hasCollarBell !== undefined ? Boolean(options.hasCollarBell) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, woolFluffStyle, hasCollarBell, nightMode, scale: S });

    const PALETTES = {
        ivory_meadow: { wool: '#F7F1E3', woolShade: '#ECE0CA', skin: '#E9C8AE', earInner: '#F5B5B0', hoof: '#52443C', collar: '#C93B4B', bell: '#D4A24C', glow: '#FF9E2C', flower: '#FFE066' },
        blacknose_valais: { wool: '#F2F6FA', woolShade: '#DFE8F0', skin: '#383C45', earInner: '#6E5A62', hoof: '#22252B', collar: '#2F6FD6', bell: '#E6B84C', glow: '#00E5FF', flower: '#FF85A1' },
        caramel_oat: { wool: '#E3CCB0', woolShade: '#D2B592', skin: '#8F6446', earInner: '#D99B8C', hoof: '#473226', collar: '#3B8C5A', bell: '#D4A24C', glow: '#FF9E2C', flower: '#FFF6E5' }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_meadow;
    const glowHex = resolveHex(accentColor, pal.glow);
    const collarHex = resolveHex(accentColor, pal.collar);

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.205 * S,
        craniumW: 0.222 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.102 * S,
        chestRy: 0.098 * S,
        legLen: 0.102 * S,
        hipY: 0.148 * S,
        frontZ: bodyLength * 0.29 * S,
        rearZ: -bodyLength * 0.29 * S,
        hoofH: 0.026 * S
    });

    const matWool = makeMat('mat_lamb_wool', 'cloth_accent', { color: pal.wool, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold', aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matWoolShade = makeMat('mat_lamb_wool_shade', 'cloth_accent', { color: pal.woolShade, roughness: 0.92, metalness: 0.0, microKind: 'cloth_fold', aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matSkin = makeMat('mat_lamb_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matEarInner = makeMat('mat_lamb_ear_inner', 'organic_skin', { color: pal.earInner, roughness: 0.48, metalness: 0.02 });
    const matHoof = makeMat('mat_lamb_hoof', 'secondary_trim', { color: pal.hoof, roughness: 0.34, metalness: 0.06, microKind: 'horn_bone' });
    const matEye = makeMat('mat_lamb_eye', 'glass_clear', { color: '#1A1D24', roughness: 0.07, metalness: 0.12 });
    const matCatchlight = makeMat('mat_lamb_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_lamb_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matCollar = makeMat('mat_lamb_collar', 'cloth_accent', { color: collarHex, roughness: 0.72, metalness: 0.04, microKind: 'cloth_fold' });
    const matBell = makeMat('mat_lamb_bell', 'metal_hardware', { color: pal.bell, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.86 });
    const matBellGlow = makeMat('mat_lamb_bell_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matFlower = makeMat('mat_lamb_flower', 'cloth_accent', { color: pal.flower, roughness: 0.52, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_meadow;
        const g = rHex(applied.accentColor, p.glow);
        const c = rHex(applied.accentColor, p.collar);
        if (matByName.mat_lamb_wool) matByName.mat_lamb_wool.color.set(p.wool);
        if (matByName.mat_lamb_wool_shade) matByName.mat_lamb_wool_shade.color.set(p.woolShade);
        if (matByName.mat_lamb_skin) matByName.mat_lamb_skin.color.set(p.skin);
        if (matByName.mat_lamb_ear_inner) matByName.mat_lamb_ear_inner.color.set(p.earInner);
        if (matByName.mat_lamb_hoof) matByName.mat_lamb_hoof.color.set(p.hoof);
        if (matByName.mat_lamb_collar) matByName.mat_lamb_collar.color.set(c);
        if (matByName.mat_lamb_bell) matByName.mat_lamb_bell.color.set(p.bell);
        if (matByName.mat_lamb_flower) matByName.mat_lamb_flower.color.set(p.flower);
        if (matByName.mat_lamb_bell_glow) {
            matByName.mat_lamb_bell_glow.color.set(g);
            setDayEmissive(matByName.mat_lamb_bell_glow, g, 0.18);
            setNightEmissive(matByName.mat_lamb_bell_glow, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.00, 0.015 * S, { dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08 });
    bodyPivot.add(markNamedPart(makeMesh('lamb_torso', torsoSpec.makeTorsoGeo(), matWool)));

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.62, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('lamb_belly_patch', bellyGeo, matWoolShade);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const corePuffs = [
        ['lamb_fleece_chest', L.halfL * 0.68, Math.PI, -0.022 * S, 0.056 * S, 1.25, 0.95, 0.92, 11],
        ['lamb_fleece_dorsal', L.halfL * 0.05, 0, -0.026 * S, 0.062 * S, 1.22, 0.78, 1.35, 17],
        ['lamb_fleece_flank_l', -L.halfL * 0.06, Math.PI * 0.48, -0.028 * S, 0.058 * S, 0.88, 0.92, 1.30, 23],
        ['lamb_fleece_flank_r', -L.halfL * 0.06, -Math.PI * 0.48, -0.028 * S, 0.058 * S, 0.88, 0.92, 1.30, 29],
        ['lamb_fleece_rump_l', -L.halfL * 0.62, Math.PI * 0.28, -0.024 * S, 0.052 * S, 1.05, 0.95, 1.05, 31],
        ['lamb_fleece_rump_r', -L.halfL * 0.62, -Math.PI * 0.28, -0.024 * S, 0.052 * S, 1.05, 0.95, 1.05, 37]
    ];
    for (const [pName, zAt, ang, off, rPuff, sx, sy, sz, pSeed] of corePuffs) {
        const pGeo = makeSmoothBlob(rPuff, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: pSeed });
        const pMesh = makeMesh(pName, pGeo, matWool);
        const pt = torsoSpec.evalSurfaceAt(zAt, ang, off);
        pMesh.position.set(pt[0], pt[1], pt[2]);
        bodyPivot.add(pMesh);
        pGeo.dispose();
    }

    if (woolFluffStyle === 'cloud_puff') {
        const extraPuffs = [
            ['lamb_cloud_shldr_l', L.halfL * 0.42, Math.PI * 0.42, -0.022 * S, 0.054 * S, 0.95, 0.96, 1.08, 41],
            ['lamb_cloud_shldr_r', L.halfL * 0.42, -Math.PI * 0.42, -0.022 * S, 0.054 * S, 0.95, 0.96, 1.08, 43],
            ['lamb_cloud_back_a', L.halfL * 0.36, 0, -0.020 * S, 0.052 * S, 1.18, 0.80, 1.05, 47],
            ['lamb_cloud_back_b', -L.halfL * 0.42, 0, -0.022 * S, 0.056 * S, 1.24, 0.82, 1.05, 53],
            ['lamb_cloud_hip_l', -L.halfL * 0.46, Math.PI * 0.56, -0.024 * S, 0.050 * S, 0.90, 0.95, 1.08, 59],
            ['lamb_cloud_hip_r', -L.halfL * 0.46, -Math.PI * 0.56, -0.024 * S, 0.050 * S, 0.90, 0.95, 1.08, 61]
        ];
        for (const [pName, zAt, ang, off, rPuff, sx, sy, sz, pSeed] of extraPuffs) {
            const pGeo = makeSmoothBlob(rPuff, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.4, scaleX: sx, scaleY: sy, scaleZ: sz, seed: pSeed });
            const pMesh = makeMesh(pName, pGeo, matWool);
            const pt = torsoSpec.evalSurfaceAt(zAt, ang, off);
            pMesh.position.set(pt[0], pt[1], pt[2]);
            bodyPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.70], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.058 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.11, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('lamb_head', headGeo, matSkin));
    headPivot.add(headMesh);
    headGeo.dispose();

    const crownPuffs = [
        ['lamb_crown_center', 0, 0.086 * S, 0.012 * S, 0.048 * S, 1.25, 0.85, 1.15, 71],
        ['lamb_crown_l', 0.044 * S, 0.078 * S, 0.004 * S, 0.038 * S, 1.05, 0.88, 1.08, 73],
        ['lamb_crown_r', -0.044 * S, 0.078 * S, 0.004 * S, 0.038 * S, 1.05, 0.88, 1.08, 79],
        ['lamb_crown_back', 0, 0.068 * S, -0.048 * S, 0.046 * S, 1.25, 0.92, 0.95, 83]
    ];
    if (woolFluffStyle === 'cloud_puff') {
        crownPuffs.push(
            ['lamb_crown_bang_l', 0.026 * S, 0.076 * S, 0.046 * S, 0.030 * S, 1.08, 0.82, 0.92, 89],
            ['lamb_crown_bang_r', -0.024 * S, 0.074 * S, 0.044 * S, 0.028 * S, 1.05, 0.80, 0.90, 97]
        );
    }
    for (const [cName, cx, cy, cz, rC, sx, sy, sz, cSeed] of crownPuffs) {
        const cGeo = makeSmoothBlob(rC, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.3, scaleX: sx, scaleY: sy, scaleZ: sz, seed: cSeed });
        const cMesh = makeMesh(cName, cGeo, matWool);
        cMesh.position.set(cx, cy, cz);
        headPivot.add(cMesh);
        cGeo.dispose();
    }

    const rEye = 0.14 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`lamb_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`lamb_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`lamb_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.28, scaleY: 0.82, scaleZ: 0.72 });
    const noseMesh = makeMesh('lamb_nose', noseGeo, matEarInner, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.16, scaleY: 0.86, scaleZ: 0.76 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`lamb_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matSkin);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`lamb_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 40, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, 0.040 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 26] }
    });
    const tongueGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.1, scaleY: 0.55, scaleZ: 0.9 });
    const tongueMesh = makeMesh('lamb_tongue', tongueGeo, matBlush, false);
    snapToSurface(tongueMesh, headMesh, { parent: jawPivot, azimuthDeg: 0, elevationDeg: -26, normalOffset: -0.004 * S });
    tongueGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' },
            { mesh: tongueMesh, partRole: 'tongue' }
        ]
    });

    const earOuterGeo = makeBeveledExtrude(
        [[-0.017 * S, 0.012 * S], [0.017 * S, 0.012 * S], [0.026 * S, -0.036 * S], [0.016 * S, -0.074 * S], [0, -0.086 * S], [-0.016 * S, -0.074 * S], [-0.026 * S, -0.036 * S]],
        0.018 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.015 * S }
    );
    const earInnerGeo = makeBeveledExtrude(
        [[-0.010 * S, 0.002 * S], [0.010 * S, 0.002 * S], [0.015 * S, -0.036 * S], [0, -0.064 * S], [-0.015 * S, -0.036 * S]],
        0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.008 * S }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.088 * S, 0.044 * S, 0.004 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-28, 28] }
        });
        const tiltZ = side === 'l' ? 0.62 : -0.44;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.10, sgn * 0.14, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`lamb_ear_${side}`, earOuterGeo, matSkin);
        earOff.add(earMesh);
        const earInMesh = makeMesh(`lamb_ear_inner_${side}`, earInnerGeo, matEarInner, false);
        earInMesh.position.set(0, -0.005 * S, 0.009 * S);
        earOff.add(earInMesh);
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    const daisyCenter = makeMesh('lamb_daisy_center', new THREE.SphereGeometry(0.011 * S, 8, 6), matBell, false);
    daisyCenter.position.set(0.064 * S, 0.072 * S, 0.034 * S);
    daisyCenter.rotation.set(0.25, 0.45, -0.35);
    const petalGeo = makeSmoothBlob(0.010 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 0.72, scaleY: 1.25, scaleZ: 0.45 });
    for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const pM = makeMesh(`lamb_daisy_petal_${i}`, petalGeo, matFlower, false);
        pM.position.set(Math.cos(a) * 0.013 * S, Math.sin(a) * 0.013 * S, -0.002 * S);
        pM.rotation.z = a - Math.PI * 0.5;
        daisyCenter.add(pM);
    }
    headPivot.add(daisyCenter);
    petalGeo.dispose();

    if (hasCollarBell) {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.088 * S, 0.038 * S - Math.cos(a) * 0.020 * S, L.halfL * 0.64 + Math.cos(a) * 0.076 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('lamb_collar', collarGeo, matCollar));
        collarGeo.dispose();

        const bellGeo = makeLatheProfile([
            [0, 0],
            [0.018 * S, 0],
            [0.020 * S, 0.004 * S],
            [0.015 * S, 0.022 * S],
            [0.010 * S, 0.032 * S],
            [0, 0.034 * S]
        ], 12);
        const bellMesh = makeMesh('lamb_collar_bell', bellGeo, matBell);
        bellMesh.position.set(0.016 * S, -0.016 * S, L.halfL * 0.64 + 0.084 * S);
        bellMesh.rotation.set(0.18, 0, -0.14);
        bodyPivot.add(bellMesh);
        bellGeo.dispose();

        const clapperMesh = makeMesh('lamb_bell_clapper', new THREE.SphereGeometry(0.008 * S, 8, 6), matBellGlow, false);
        clapperMesh.position.set(0, -0.003 * S, 0);
        bellMesh.add(clapperMesh);

        const bowLoopGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.52 });
        const bowL = makeMesh('lamb_ribbon_bow_l', bowLoopGeo, matCollar);
        bowL.position.set(0.074 * S, 0.038 * S, L.halfL * 0.64 + 0.044 * S);
        bowL.rotation.set(0.12, 0.85, 0.22);
        const bowR = makeMesh('lamb_ribbon_bow_r', bowLoopGeo, matCollar);
        bowR.position.set(0.082 * S, 0.024 * S, L.halfL * 0.64 + 0.026 * S);
        bowR.rotation.set(-0.14, 0.92, -0.28);
        bodyPivot.add(bowL, bowR);
        bowLoopGeo.dispose();
    }

    const hoofGeo = makeRoundedBox(0.046 * S, L.hoofH, 0.054 * S, 0.010 * S, 2, 2.25);
    const legCuffGeo = makeSmoothBlob(0.035 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.08, scaleY: 0.82, scaleZ: 1.08, seed: 101 });
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.36;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - L.hoofH * 0.85);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSkin, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.032 * S, rJoint: 0.026 * S, rEnd: 0.022 * S, chubbyFlare: 0.18, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.60), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const cuff = makeMesh(`lamb_leg_cuff_${prefix}${side}`, legCuffGeo, matWool);
            cuff.position.set(0, -pairLegLen * 0.14, 0);
            leg.upperAttachFrame.add(cuff);

            const hoof = makeMesh(`lamb_hoof_${prefix}${side}`, hoofGeo, matHoof);
            hoof.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - L.hoofH * 0.28, leg.endLocalPos[2] + 0.006 * S);
            leg.lowerBone.add(hoof);
        }
    }
    hoofGeo.dispose();
    legCuffGeo.dispose();

    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);
    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.024 * S, -L.halfL * 0.82], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRes = makeSkinnedTube(
        'lamb_tail',
        [[0, 0, 0.02 * S], [0, -0.010 * S, -0.032 * S], [0, -0.048 * S, -0.056 * S]],
        [0.026 * S, 0.036 * S, 0.024 * S],
        matWool,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.56, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.004 * S, 0.068 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_lamb_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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