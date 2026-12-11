// Asset: cozy_quill_hedgehog | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Vinyl-chibi woodland hedgehog companion with layered sculpted quills, knitted scarf, foraged toadstool & synced facial morphs.

export const meta = {
    id: 'cozy_quill_hedgehog',
    name: 'Cozy Quill Hedgehog',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'hedgehog', 'woodland', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'woodland_chestnut', options: ['woodland_chestnut', 'albino_cream', 'mossy_truffle'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.24, max: 0.32, step: 0.02 },
        quillStyle: { type: 'select', group: 'structure', default: 'classic_layered', options: ['classic_layered', 'tufted_spiky', 'crown_frosted'] },
        hasForestAccessory: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Woodland Hedgehog',
            values: { colorway: 'woodland_chestnut', accentColor: '', bodyLength: 0.28, quillStyle: 'classic_layered', hasForestAccessory: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Hoglet',
            values: { colorway: 'woodland_chestnut', accentColor: '', bodyLength: 0.24, quillStyle: 'classic_layered', hasForestAccessory: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Truffle Forager',
            values: { colorway: 'mossy_truffle', accentColor: '', bodyLength: 0.32, quillStyle: 'tufted_spiky', hasForestAccessory: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Firefly Hog',
            values: { colorway: 'albino_cream', accentColor: '#00E5FF', bodyLength: 0.28, quillStyle: 'crown_frosted', hasForestAccessory: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Snow Hog',
            values: { colorway: 'albino_cream', accentColor: '#FF9E2C', bodyLength: 0.30, quillStyle: 'tufted_spiky', hasForestAccessory: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cozy_pet_bed', 'woodland_toadstool_cluster', 'forager_berry_basket', 'mossy_hollow_log'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeConformedSaddlePad, makeCurvedPatch,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
        makeSmoothBlob, makeRoundedBox, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['woodland_chestnut', 'albino_cream', 'mossy_truffle'], 'woodland_chestnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.32, 0.28);
    const quillStyle = pick(options.quillStyle, ['classic_layered', 'tufted_spiky', 'crown_frosted'], 'classic_layered');
    const hasForestAccessory = options.hasForestAccessory !== undefined ? Boolean(options.hasForestAccessory) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, quillStyle, hasForestAccessory, nightMode, scale: S });

    const PALETTES = {
        woodland_chestnut: {
            face: '#E9CFAF', belly: '#FFF6E5', quillDark: '#6E4726', quillTip: '#D8B994',
            earInner: '#F4A9A0', scarf: '#C93B4B', leaf: '#56A846', cap: '#D94343', brass: '#D4A24C', glow: '#FF9E2C'
        },
        albino_cream: {
            face: '#FFF6EC', belly: '#FFFFFF', quillDark: '#D8CCB8', quillTip: '#F7F1E5',
            earInner: '#FFB5B0', scarf: '#2F6FD6', leaf: '#3B8C5A', cap: '#E86A58', brass: '#E2B858', glow: '#00E5FF'
        },
        mossy_truffle: {
            face: '#D7B996', belly: '#F4E7D3', quillDark: '#4D3B2E', quillTip: '#A58E74',
            earInner: '#E59B8E', scarf: '#3B8C5A', leaf: '#76B84B', cap: '#C9483B', brass: '#C89844', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.woodland_chestnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.215 * S,
        craniumW: 0.222 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.114 * S,
        chestRy: 0.104 * S,
        legLen: 0.088 * S,
        hipY: 0.148 * S,
        frontZ: bodyLength * 0.27 * S,
        rearZ: -bodyLength * 0.28 * S,
        quillLenMul: quillStyle === 'tufted_spiky' ? 1.24 : (quillStyle === 'crown_frosted' ? 1.08 : 1.0)
    });

    const matFace = makeMat('mat_hh_face', 'organic_skin', { color: pal.face, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_hh_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matQuillDark = makeMat('mat_hh_quill_dark', 'organic_skin', { color: pal.quillDark, roughness: 0.76, metalness: 0.02, microKind: 'horn_bone', aoShadowTint: 'plum_vinyl' });
    const matQuillTip = makeMat('mat_hh_quill_tip', 'organic_skin', { color: pal.quillTip, roughness: 0.64, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matEarInner = makeMat('mat_hh_ear_inner', 'organic_skin', { color: pal.earInner, roughness: 0.50, metalness: 0.0 });
    const matBlush = makeMat('mat_hh_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matEye = makeMat('mat_hh_eye', 'glass_clear', { color: '#1A1D24', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_hh_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matScarf = makeMat('mat_hh_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_hh_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54 });
    const matLeaf = makeMat('mat_hh_leaf', 'cloth_accent', { color: pal.leaf, roughness: 0.68, metalness: 0.02 });
    const matMushroomCap = makeMat('mat_hh_shroom_cap', 'organic_skin', { color: pal.cap, roughness: 0.40, metalness: 0.04, aoShadowTint: 'warm_peach' });
    const matLantern = makeMat('mat_hh_lantern', 'emissive_core', {
        color: pal.brass, roughness: 0.20, metalness: 0.45,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.woodland_chestnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hh_face) matByName.mat_hh_face.color.set(p.face);
        if (matByName.mat_hh_belly) matByName.mat_hh_belly.color.set(p.belly);
        if (matByName.mat_hh_quill_dark) matByName.mat_hh_quill_dark.color.set(p.quillDark);
        if (matByName.mat_hh_quill_tip) matByName.mat_hh_quill_tip.color.set(p.quillTip);
        if (matByName.mat_hh_ear_inner) matByName.mat_hh_ear_inner.color.set(p.earInner);
        if (matByName.mat_hh_scarf) matByName.mat_hh_scarf.color.set(p.scarf);
        if (matByName.mat_hh_leaf) matByName.mat_hh_leaf.color.set(p.leaf);
        if (matByName.mat_hh_shroom_cap) matByName.mat_hh_shroom_cap.color.set(p.cap);
        if (matByName.mat_hh_brass) matByName.mat_hh_brass.color.set(p.brass);
        if (matByName.mat_hh_lantern) {
            matByName.mat_hh_lantern.color.set(p.brass);
            setDayEmissive(matByName.mat_hh_lantern, g, 0.18);
            setNightEmissive(matByName.mat_hh_lantern, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.98, 1.02, 0.016 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.09
    });
    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    bodyPivot.add(markNamedPart(makeMesh('hh_torso', torsoSpec.makeTorsoGeo(), matFace)));

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('hh_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0.005 * S);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const mantleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.94, L.halfL * 0.56, {
        segZ: 12, segA: 14, spanAngleDeg: 215, thickness: 0.018 * S, clearance: -0.002 * S
    });
    bodyPivot.add(markNamedPart(makeMesh('hh_quill_mantle', mantleGeo, matQuillDark)));
    mantleGeo.dispose();

    const rQuillBase = 0.017 * S;
    const quillLen = 0.058 * S * L.quillLenMul;
    const quillGeo = makeLatheProfile([
        [0, 0],
        [rQuillBase * 0.82, 0.004 * S],
        [rQuillBase, quillLen * 0.24],
        [rQuillBase * 0.78, quillLen * 0.60],
        [rQuillBase * 0.36, quillLen * 0.88],
        [0, quillLen]
    ], 7);

    const UP_VEC = new THREE.Vector3(0, 1, 0);
    const quillRows = quillStyle === 'tufted_spiky'
        ? [
            { zFrac: 0.44, angles: [-72, -38, 0, 38, 72], scale: 0.86 },
            { zFrac: 0.16, angles: [-84, -52, -20, 20, 52, 84], scale: 1.02 },
            { zFrac: -0.14, angles: [-86, -54, -22, 0, 22, 54, 86], scale: 1.12 },
            { zFrac: -0.44, angles: [-78, -46, -16, 16, 46, 78], scale: 1.06 },
            { zFrac: -0.72, angles: [-58, -24, 24, 58], scale: 0.90 }
        ]
        : [
            { zFrac: 0.42, angles: [-64, -32, 0, 32, 64], scale: 0.84 },
            { zFrac: 0.12, angles: [-80, -48, -16, 16, 48, 80], scale: 1.0 },
            { zFrac: -0.20, angles: [-82, -50, -18, 18, 50, 82], scale: 1.08 },
            { zFrac: -0.52, angles: [-68, -34, 0, 34, 68], scale: 0.96 },
            { zFrac: -0.76, angles: [-42, 0, 42], scale: 0.82 }
        ];

    let qIdx = 0;
    for (const [rowIdx, row] of quillRows.entries()) {
        const zVal = row.zFrac * L.halfL;
        for (const [colIdx, deg] of row.angles.entries()) {
            const angRad = (deg * Math.PI) / 180;
            const frame = torsoSpec.evalSurfaceFrameAt(zVal, angRad, -0.004 * S);
            const isFrosted = quillStyle === 'crown_frosted'
                ? (rowIdx === 0 || (rowIdx + colIdx) % 2 === 0)
                : ((rowIdx + colIdx) % 3 === 1);
            const qMat = isFrosted ? matQuillTip : matQuillDark;
            const qMesh = makeMesh(`hh_quill_${qIdx++}`, quillGeo, qMat);
            const jitterX = (rand() - 0.5) * 0.08;
            const jitterY = (rand() - 0.5) * 0.08;
            const dir = new THREE.Vector3(
                frame.normal[0] * 0.58 + jitterX,
                frame.normal[1] * 0.58 + 0.14 + jitterY,
                frame.normal[2] * 0.58 - 0.86
            ).normalize();
            qMesh.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
            qMesh.quaternion.setFromUnitVectors(UP_VEC, dir);
            const sLen = row.scale * (0.94 + rand() * 0.14);
            qMesh.scale.set(row.scale * 0.95, sLen, row.scale * 0.95);
            bodyPivot.add(qMesh);
        }
    }

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.36, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-32, 32], z: [-14, 14] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.036 * S, 0.032 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-40, 40], z: [-18, 18] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.15, faceFlatten: 0.08
    });
    const headMesh = markNamedPart(makeMesh('hh_head', headGeo, matFace));
    headPivot.add(headMesh);
    headGeo.dispose();

    const browCapGeo = makeSmoothBlob(L.craniumW * 0.44, { wSeg: 12, hSeg: 10, amp: 0.02, scaleX: 1.06, scaleY: 0.86, scaleZ: 0.92, seed: 11 });
    const browCap = makeMesh('hh_crown_quill_cap', browCapGeo, matQuillDark);
    browCap.position.set(0, L.craniumH * 0.14, -L.headLen * 0.14);
    headPivot.add(browCap);
    browCapGeo.dispose();

    const browQuillSpecs = [
        { x: 0, y: L.craniumH * 0.42, z: 0.012 * S, dx: 0, dy: 0.56, dz: -0.82, sc: 0.78 },
        { x: 0.042 * S, y: L.craniumH * 0.38, z: 0.004 * S, dx: 0.28, dy: 0.50, dz: -0.82, sc: 0.74 },
        { x: -0.042 * S, y: L.craniumH * 0.38, z: 0.004 * S, dx: -0.28, dy: 0.50, dz: -0.82, sc: 0.74 },
        { x: 0.072 * S, y: L.craniumH * 0.26, z: -0.014 * S, dx: 0.46, dy: 0.34, dz: -0.82, sc: 0.70 },
        { x: -0.072 * S, y: L.craniumH * 0.26, z: -0.014 * S, dx: -0.46, dy: 0.34, dz: -0.82, sc: 0.70 }
    ];
    for (const [bIdx, bq] of browQuillSpecs.entries()) {
        const bMat = (quillStyle === 'crown_frosted' || bIdx % 2 === 0) ? matQuillTip : matQuillDark;
        const bMesh = makeMesh(`hh_brow_quill_${bIdx}`, quillGeo, bMat);
        bMesh.position.set(bq.x, bq.y, bq.z);
        bMesh.quaternion.setFromUnitVectors(UP_VEC, new THREE.Vector3(bq.dx, bq.dy, bq.dz).normalize());
        bMesh.scale.set(bq.sc, bq.sc * 0.92, bq.sc);
        headPivot.add(bMesh);
    }
    quillGeo.dispose();

    const rEye = 0.135 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`hh_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`hh_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`hh_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.017 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.18, scaleY: 0.90, scaleZ: 0.88 });
    const noseMesh = makeMesh('hh_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -11, normalOffset: 0.003 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.86, scaleZ: 0.76 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`hh_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 10, elevationDeg: -19, normalOffset: -0.005 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`hh_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 39, elevationDeg: -17, normalOffset: -0.001 * S });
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

    const earOuterGeo = makeRoundedBox(0.048 * S, 0.056 * S, 0.020 * S, 0.016 * S, 2, 2.4);
    const earInnerGeo = makeRoundedBox(0.028 * S, 0.034 * S, 0.010 * S, 0.009 * S, 2, 2.3);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.088 * S, 0.042 * S, 0.014 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 18], z: [-22, 22] }
        });
        const tiltZ = side === 'l' ? 0.36 : -0.18;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.06, sgn * 0.22, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`hh_ear_${side}`, earOuterGeo, matFace);
        earOuter.position.set(0, 0.010 * S, 0);
        const earInner = makeMesh(`hh_ear_inner_${side}`, earInnerGeo, matEarInner, false);
        earInner.position.set(0, 0.009 * S, 0.007 * S);
        earOff.add(earOuter, earInner);
    }
    earOuterGeo.dispose(); earInnerGeo.dispose();

    if (hasForestAccessory) {
        const scarfPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            scarfPts.push([
                Math.sin(a) * 0.094 * S,
                0.028 * S - Math.cos(a) * 0.024 * S,
                L.halfL * 0.64 + Math.cos(a) * 0.074 * S
            ]);
        }
        const scarfGeo = makeTaperedTube(scarfPts, 0.016 * S, 18, 8, { closed: true, profile: 'strap', aspect: 1.25 });
        bodyPivot.add(makeMesh('hh_scarf_loop', scarfGeo, matScarf));
        scarfGeo.dispose();

        const scarfTailGeo = makeTaperedTube([
            [0.044 * S, 0.008 * S, L.halfL * 0.64 + 0.066 * S],
            [0.056 * S, -0.024 * S, L.halfL * 0.64 + 0.076 * S],
            [0.062 * S, -0.054 * S, L.halfL * 0.64 + 0.068 * S]
        ], [0.015 * S, 0.017 * S, 0.014 * S], 10, 8, { profile: 'ribbon', aspect: 1.45, normalHint: [0, 0, 1] });
        bodyPivot.add(makeMesh('hh_scarf_tail', scarfTailGeo, matScarf));
        scarfTailGeo.dispose();

        const pinRing = makeMesh('hh_scarf_pin', makeRoundedBox(0.022 * S, 0.022 * S, 0.012 * S, 0.006 * S, 2, 2.3), matBrass);
        pinRing.position.set(0.044 * S, 0.006 * S, L.halfL * 0.64 + 0.074 * S);
        bodyPivot.add(pinRing);

        const rLantern = 0.018 * S;
        const lanternOrb = makeMesh('hh_firefly_charm', new THREE.SphereGeometry(rLantern, 10, 8), matLantern, false);
        lanternOrb.position.set(0.012 * S, -0.012 * S, L.halfL * 0.64 + 0.084 * S);
        const lanternCap = makeMesh('hh_firefly_cap', makeRoundedBox(0.020 * S, 0.010 * S, 0.020 * S, 0.004 * S, 2, 2.2), matBrass);
        lanternCap.position.set(0.012 * S, 0.004 * S, L.halfL * 0.64 + 0.084 * S);
        bodyPivot.add(lanternOrb, lanternCap);

        const shroomFrame = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.10, (32 * Math.PI) / 180, 0.008 * S);
        const shroomStemGeo = makeLatheProfile([
            [0, 0], [0.011 * S, 0.002 * S], [0.009 * S, 0.024 * S], [0.012 * S, 0.036 * S], [0, 0.038 * S]
        ], 8);
        const shroomCapGeo = makeLatheProfile([
            [0, 0.026 * S], [0.028 * S, 0.028 * S], [0.030 * S, 0.038 * S], [0.020 * S, 0.052 * S], [0, 0.056 * S]
        ], 10);
        const shroomGroup = new THREE.Group();
        shroomGroup.name = 'hh_foraged_shroom';
        shroomGroup.position.set(shroomFrame.pos[0], shroomFrame.pos[1], shroomFrame.pos[2]);
        shroomGroup.quaternion.setFromUnitVectors(UP_VEC, new THREE.Vector3(shroomFrame.normal[0] + 0.15, shroomFrame.normal[1] + 0.35, shroomFrame.normal[2] - 0.18).normalize());
        shroomGroup.add(makeMesh('hh_shroom_stem', shroomStemGeo, matBelly));
        shroomGroup.add(makeMesh('hh_shroom_cap', shroomCapGeo, matMushroomCap));
        const spotGeo = makeSmoothBlob(0.006 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 1.1, scaleY: 0.65, scaleZ: 1.1 });
        for (const [spIdx, [sx, sy, sz]] of [[0.016, 0.044, 0.010], [-0.014, 0.046, 0.012], [0.004, 0.048, -0.015]].entries()) {
            const sp = makeMesh(`hh_shroom_spot_${spIdx}`, spotGeo, matBelly, false);
            sp.position.set(sx * S, sy * S, sz * S);
            shroomGroup.add(sp);
        }
        bodyPivot.add(shroomGroup);
        shroomStemGeo.dispose(); shroomCapGeo.dispose(); spotGeo.dispose();

        const leafFrame = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.44, (-26 * Math.PI) / 180, 0.014 * S);
        const leafGeo = makeBeveledExtrude([
            [0, 0], [0.020 * S, 0.016 * S], [0.014 * S, 0.044 * S], [0, 0.058 * S], [-0.014 * S, 0.044 * S], [-0.020 * S, 0.016 * S]
        ], 0.005 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.006 * S });
        const leafMesh = makeMesh('hh_autumn_leaf', leafGeo, matLeaf);
        leafMesh.position.set(leafFrame.pos[0], leafFrame.pos[1], leafFrame.pos[2]);
        leafMesh.quaternion.setFromUnitVectors(UP_VEC, new THREE.Vector3(leafFrame.normal[0], leafFrame.normal[1], leafFrame.normal[2]).normalize());
        bodyPivot.add(leafMesh);
        leafGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.050 * S, 0.028 * S, 0.058 * S, 0.012 * S, 2, 2.3);
    const toeGeo = makeSmoothBlob(0.0085 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 0.9, scaleY: 0.78, scaleZ: 1.15 });
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.36;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.022 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matFace, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.032 * S, rJoint: 0.026 * S, rEnd: 0.022 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.60), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            const paw = makeMesh(`hh_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.009 * S);
            leg.lowerBone.add(paw);
            for (const [tIdx, tx] of [-0.013, 0, 0.013].entries()) {
                const toe = makeMesh(`hh_toe_${prefix}${side}_${tIdx}`, toeGeo, matEarInner, false);
                toe.position.set(tx * S, -0.004 * S, 0.026 * S);
                paw.add(toe);
            }
        }
    }
    pawGeo.dispose(); toeGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy - 0.016 * S, -L.halfL * 0.88], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-35, 35] }
    });
    const tailRes = makeSkinnedTube('hh_tail', [
        [0, 0, 0],
        [0, -0.008 * S, -0.028 * S],
        [0, -0.004 * S, -0.050 * S]
    ], [0.018 * S, 0.015 * S, 0.008 * S], matFace, { boneCount: 3, bonePrefix: 'tail', parent: tailPivot });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-35, 35] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.032 * S, L.headLen * 0.54], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_hedgehog_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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