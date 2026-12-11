// Asset: woodland_red_fox | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Kawaii vinyl chibi red fox companion with articulated ears, jaw, 4 legs & plush brush tail
// Unified quadruped_creature skeleton + synced glTF 2.0 facial morph targets

export const meta = {
    id: 'woodland_red_fox',
    name: 'Woodland Red Fox',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['fox', 'pet', 'woodland', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'autumn_red', options: ['autumn_red', 'snow_arctic', 'silver_dusk'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.23, max: 0.31, step: 0.02 },
        tailFluff: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        collarStyle: { type: 'select', group: 'structure', default: 'scarf_bell', options: ['scarf_bell', 'leaf_bandana', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Autumn Red Fox', values: { colorway: 'autumn_red', accentColor: '', bodyLength: 0.27, tailFluff: 1.0, collarStyle: 'scarf_bell', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Fennec Kit', values: { colorway: 'autumn_red', accentColor: '', bodyLength: 0.23, tailFluff: 0.85, collarStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Plump Silver Fox', values: { colorway: 'silver_dusk', accentColor: '', bodyLength: 0.31, tailFluff: 1.25, collarStyle: 'scarf_bell', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Spirit Lantern Fox', values: { colorway: 'snow_arctic', accentColor: '#00E5FF', bodyLength: 0.27, tailFluff: 1.15, collarStyle: 'scarf_bell', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Woodland Scout', values: { colorway: 'autumn_red', accentColor: '#FF9E2C', bodyLength: 0.29, tailFluff: 1.05, collarStyle: 'leaf_bandana', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'mossy_hollow_log', 'woodland_berry_basket', 'lantern_trail_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeLatheProfile, makeSmoothBlob, makeRoundedBox, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['autumn_red', 'snow_arctic', 'silver_dusk'], 'autumn_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.31, 0.27);
    const tailFluff = clamp(options.tailFluff, 0.80, 1.25, 1.0);
    const collarStyle = pick(options.collarStyle, ['scarf_bell', 'leaf_bandana', 'none'], 'scarf_bell');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tailFluff, collarStyle, nightMode, scale: S });

    const PALETTES = {
        autumn_red: { coat: '#D96B38', belly: '#FFF6E5', dark: '#3A3236', collar: '#3B8C5A', hardware: '#D4A24C', glow: '#FF9E2C' },
        snow_arctic: { coat: '#E9F2FA', belly: '#FFFFFF', dark: '#7E8D9E', collar: '#2F6FD6', hardware: '#C8D4E0', glow: '#00E5FF' },
        silver_dusk: { coat: '#636B78', belly: '#F0EDE6', dark: '#2E333B', collar: '#C93B4B', hardware: '#D4A24C', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.autumn_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.198 * S,
        headLen: 0.208 * S,
        craniumW: 0.228 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.094 * S,
        chestRy: 0.090 * S,
        legLen: 0.104 * S,
        hipY: 0.144 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        earH: 0.108 * S,
        tailScale: tailFluff
    });

    const matCoat = makeMat('mat_fox_coat', 'organic_skin', { color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_fox_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matDarkFur = makeMat('mat_fox_dark', 'organic_skin', { color: pal.dark, roughness: 0.52, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06 });
    const matEye = makeMat('mat_fox_eye', 'glass_clear', { color: '#171A21', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_fox_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_fox_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTongue = makeMat('mat_fox_tongue', 'organic_skin', { color: '#F27D8D', roughness: 0.36, metalness: 0.02 });
    const matCollar = makeMat('mat_fox_collar', 'cloth_accent', { color: pal.collar, roughness: 0.76, metalness: 0.03, microKind: 'cloth_fold' });
    const matHardware = makeMat('mat_fox_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.26, metalness: 0.54 });
    const matAccentGlow = makeMat('mat_fox_glow', 'emissive_core', {
        color: pal.hardware, roughness: 0.20, metalness: 0.48,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.autumn_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fox_coat) matByName.mat_fox_coat.color.set(p.coat);
        if (matByName.mat_fox_belly) matByName.mat_fox_belly.color.set(p.belly);
        if (matByName.mat_fox_dark) matByName.mat_fox_dark.color.set(p.dark);
        if (matByName.mat_fox_collar) matByName.mat_fox_collar.color.set(p.collar);
        if (matByName.mat_fox_hardware) matByName.mat_fox_hardware.color.set(p.hardware);
        if (matByName.mat_fox_glow) {
            matByName.mat_fox_glow.color.set(p.hardware);
            setDayEmissive(matByName.mat_fox_glow, g, 0.14);
            setNightEmissive(matByName.mat_fox_glow, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.95, 0.98, 0.014 * S, { dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08 });
    bodyPivot.add(markNamedPart(makeMesh('fox_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('fox_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0.006 * S);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const chestFluffGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.05, scaleY: 1.15, scaleZ: 0.72, seed: 11 });
    const chestFluff = makeMesh('fox_chest_fluff', chestFluffGeo, matBelly);
    chestFluff.position.set(0, sFront.cy - 0.012 * S, L.halfL * 0.84);
    bodyPivot.add(chestFluff);
    chestFluffGeo.dispose();

    const stripeGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.66, L.halfL * 0.42, { segZ: 10, segA: 10, spanAngleDeg: 52, thickness: 0.0026 * S, clearance: -0.0004 * S });
    bodyPivot.add(makeMesh('fox_dorsal_stripe', stripeGeo, matDarkFur));
    stripeGeo.dispose();

    const rumpTuftGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.75, scaleY: 0.85, scaleZ: 1.25, seed: 23 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tuft = makeMesh(`fox_rump_tuft_${side}`, rumpTuftGeo, matCoat);
        tuft.position.set(sgn * (sRear.rx * 0.64), sRear.cy + 0.008 * S, -L.halfL * 0.76);
        bodyPivot.add(tuft);
    }
    rumpTuftGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.48, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.058 * S, 0.032 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true,
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        cheekFullness: 0.11,
        snoutProtrude: 0.14,
        faceFlatten: 0.09
    });
    const headMesh = markNamedPart(makeMesh('fox_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const cheekGeo = makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.30, scaleY: 0.78, scaleZ: 0.62, seed: 7 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheek = makeMesh(`fox_cheek_fluff_${side}`, cheekGeo, matBelly);
        snapToSurface(cheek, headMesh, { parent: headPivot, azimuthDeg: sgn * 56, elevationDeg: -26, normalOffset: -0.012 * S });
    }
    cheekGeo.dispose();

    const rEye = 0.14 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`fox_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`fox_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`fox_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const browGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.45 });
    const browMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const brow = makeMesh(`fox_brow_${side}`, browGeo, matBelly, false);
        brow.userData.aoOccluder = false;
        snapToSurface(brow, headMesh, { parent: headPivot, azimuthDeg: sgn * 24, elevationDeg: 18, normalOffset: -0.002 * S });
        browMeshes[side] = brow;
    }
    browGeo.dispose();

    const rNose = 0.014 * S;
    const noseGeo = makeSmoothBlob(rNose, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.78 });
    const noseMesh = makeMesh('fox_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.002 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.86, scaleZ: 0.82 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`fox_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.036 * S, L.headLen * 0.34], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    }));
    const tongueGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.30 });
    const tongueMesh = makeMesh('fox_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, -0.005 * S, 0.018 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.70, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`fox_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 40, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH,
        isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' },
            { mesh: browMeshes.l, partRole: 'brow_l' },
            { mesh: browMeshes.r, partRole: 'brow_r' }
        ]
    });

    const earGeo = makeBeveledExtrude([[-0.038 * S, 0], [0.038 * S, 0], [0, L.earH]], 0.022 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.015 * S });
    const earInnerGeo = makeBeveledExtrude([[-0.022 * S, 0], [0.022 * S, 0], [0, L.earH * 0.62]], 0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S });
    const earTipGeo = makeBeveledExtrude([[-0.018 * S, 0], [0.018 * S, 0], [0, L.earH * 0.36]], 0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.012 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.064 * S, 0.068 * S, 0.008 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-25, 25] }
        }));
        const tiltZ = side === 'l' ? 0.36 : -0.18;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.06, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`fox_ear_${side}`, earGeo, matCoat);
        earMesh.position.set(0, -0.018 * S, 0);
        const earInner = makeMesh(`fox_ear_inner_${side}`, earInnerGeo, matBelly);
        earInner.position.set(0, -0.006 * S, 0.009 * S);
        const earTip = makeMesh(`fox_ear_tip_${side}`, earTipGeo, matDarkFur);
        earTip.position.set(0, L.earH * 0.48, 0);
        earOff.add(earMesh, earInner, earTip);
    }
    earGeo.dispose(); earInnerGeo.dispose(); earTipGeo.dispose();

    if (collarStyle !== 'none') {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.084 * S, 0.038 * S - Math.cos(a) * 0.020 * S, L.halfL * 0.64 + Math.cos(a) * 0.072 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.015 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('fox_collar_band', collarGeo, matCollar));
        collarGeo.dispose();

        if (collarStyle === 'scarf_bell') {
            const knotGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.15, scaleY: 0.90, scaleZ: 0.85 });
            const knot = makeMesh('fox_scarf_knot', knotGeo, matCollar);
            knot.position.set(0.036 * S, 0.020 * S, L.halfL * 0.64 + 0.068 * S);
            bodyPivot.add(knot);
            knotGeo.dispose();

            const scarfTailGeo = makeTaperedTube(
                [[0.036 * S, 0.018 * S, L.halfL * 0.64 + 0.068 * S], [0.068 * S, -0.002 * S, L.halfL * 0.64 + 0.056 * S], [0.082 * S, -0.028 * S, L.halfL * 0.64 + 0.032 * S]],
                [0.013 * S, 0.016 * S, 0.011 * S], 10, 6, { profile: 'ribbon', aspect: 0.45 }
            );
            bodyPivot.add(makeMesh('fox_scarf_tail', scarfTailGeo, matCollar));
            scarfTailGeo.dispose();

            const ringGeo = new THREE.TorusGeometry(0.008 * S, 0.0025 * S, 6, 10);
            const ring = makeMesh('fox_bell_ring', ringGeo, matHardware);
            ring.position.set(0.012 * S, 0.018 * S, L.halfL * 0.64 + 0.082 * S);
            bodyPivot.add(ring);
            ringGeo.dispose();

            const rBell = 0.021 * S;
            const bellGeo = new THREE.SphereGeometry(rBell, 10, 8);
            const bell = makeMesh('fox_collar_bell', bellGeo, matAccentGlow, false);
            bell.position.set(0.012 * S, 0.002 * S, L.halfL * 0.64 + 0.084 * S);
            bodyPivot.add(bell);
            bellGeo.dispose();
        } else {
            const bibGeo = makeBeveledExtrude([[-0.044 * S, 0], [0.044 * S, 0], [0, -0.058 * S]], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.009 * S });
            const bib = makeMesh('fox_bandana_bib', bibGeo, matCollar);
            bib.position.set(0, 0.024 * S, L.halfL * 0.64 + 0.074 * S);
            bib.rotation.x = 0.24;
            bodyPivot.add(bib);
            bibGeo.dispose();

            const leafGeo = makeBeveledExtrude([[0, 0.018 * S], [0.014 * S, 0], [0, -0.018 * S], [-0.014 * S, 0]], 0.007 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.005 * S });
            const leaf = makeMesh('fox_leaf_charm', leafGeo, matHardware);
            leaf.position.set(0.018 * S, 0.004 * S, L.halfL * 0.64 + 0.084 * S);
            leaf.rotation.z = -0.32;
            bodyPivot.add(leaf);
            leafGeo.dispose();

            const gemGeo = new THREE.OctahedronGeometry(0.009 * S, 1);
            const gem = makeMesh('fox_leaf_gem', gemGeo, matAccentGlow, false);
            gem.position.set(0.018 * S, 0.004 * S, L.halfL * 0.64 + 0.089 * S);
            bodyPivot.add(gem);
            gemGeo.dispose();
        }
    }

    const pawGeo = makeRoundedBox(0.054 * S, 0.032 * S, 0.062 * S, 0.014 * S, 2, 2.25);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.024 * S);
        legPairLens[prefix] = pairLegLen;
        const lowerLen = pairLegLen * 0.45;
        const sockGeo = makeLatheProfile([
            [0, -lowerLen * 0.96],
            [0.025 * S, -lowerLen * 0.96],
            [0.027 * S, -lowerLen * 0.18],
            [0.025 * S, -lowerLen * 0.10],
            [0, -lowerLen * 0.10]
        ], 10);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.55,
                lowerLen,
                rTop: 0.033 * S,
                rJoint: 0.027 * S,
                rEnd: 0.023 * S,
                chubbyFlare: 0.20,
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const sock = makeMesh(`fox_sock_${prefix}${side}`, sockGeo, matDarkFur);
            sock.position.set(0, 0, 0);
            leg.lowerAttachFrame.add(sock);

            const paw = makeMesh(`fox_paw_${prefix}${side}`, pawGeo, matDarkFur);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);
        }
        sockGeo.dispose();
    }
    pawGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.022 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    }));
    const rTailBase = 0.028 * S * L.tailScale;
    const rTailMid = 0.056 * S * L.tailScale;
    const rTailTip = 0.032 * S * L.tailScale;
    const tailPts = [
        [0, 0, 0.018 * S],
        [0, 0.028 * S, -0.068 * S],
        [0.012 * S, 0.072 * S, -0.145 * S],
        [0.024 * S, 0.112 * S, -0.195 * S]
    ];
    const tailRes = makeSkinnedTube('fox_tail', tailPts, [rTailBase, rTailMid, rTailMid * 0.92, rTailTip], matCoat, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 14, radialSeg: 10
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    const tailTipGeo = makeSmoothBlob(rTailTip * 1.18, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.92, scaleY: 0.96, scaleZ: 1.38, seed: 31 });
    const tailTipMesh = makeMesh('fox_tail_tip', tailTipGeo, matBelly);
    tailTipMesh.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1] + 0.006 * S, tailRes.tipLocalPos[2] - 0.012 * S);
    tailRes.tipBone.add(tailTipMesh);
    tailTipGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.008 * S, 0.026 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_fox_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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