// Asset: bulldog | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Vinyl Chibi English Bulldog with rose ears, underbite jaw, flush saddle markings & modular collar/treat pack.

export const meta = {
    id: 'bulldog',
    name: 'Vinyl Chibi Bulldog',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'bulldog', 'dog', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fawn_white', options: ['fawn_white', 'brindle_mocha', 'pied_tuxedo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.01 },
        collarStyle: { type: 'select', group: 'structure', default: 'spiked_stud', options: ['spiked_stud', 'bowtie_bandana', 'none'] },
        hasTreatPack: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Bulldog',
            values: { colorway: 'fawn_white', accentColor: '', bodyLength: 0.26, collarStyle: 'spiked_stud', hasTreatPack: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Teacup Pup',
            values: { colorway: 'fawn_white', accentColor: '', bodyLength: 0.23, collarStyle: 'none', hasTreatPack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Chonky Champion',
            values: { colorway: 'brindle_mocha', accentColor: '', bodyLength: 0.30, collarStyle: 'spiked_stud', hasTreatPack: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Patrol Pup',
            values: { colorway: 'pied_tuxedo', accentColor: '#00E5FF', bodyLength: 0.26, collarStyle: 'spiked_stud', hasTreatPack: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Dapper Bowtie',
            values: { colorway: 'pied_tuxedo', accentColor: '#FF9E2C', bodyLength: 0.27, collarStyle: 'bowtie_bandana', hasTreatPack: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cozy_pet_bed', 'food_bowl_kibble', 'squeaky_bone_toy', 'wooden_dog_house'],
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

    const colorway = pick(options.colorway, ['fawn_white', 'brindle_mocha', 'pied_tuxedo'], 'fawn_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const collarStyle = pick(options.collarStyle, ['spiked_stud', 'bowtie_bandana', 'none'], 'spiked_stud');
    const hasTreatPack = Boolean(options.hasTreatPack);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, collarStyle, hasTreatPack, nightMode, scale: S });

    const PALETTES = {
        fawn_white: {
            coat: '#D2925A', belly: '#FFF6E5', spot: '#9E6236',
            earInner: '#D98E82', collar: '#C93B4B', pack: '#3B8C5A', glow: '#FF9E2C'
        },
        brindle_mocha: {
            coat: '#6E4F3A', belly: '#F2E4D0', spot: '#422F22',
            earInner: '#B8786C', collar: '#2F6FD6', pack: '#8C5B36', glow: '#00E5FF'
        },
        pied_tuxedo: {
            coat: '#3A414A', belly: '#F7F5F0', spot: '#242930',
            earInner: '#C98982', collar: '#C93B4B', pack: '#2F6FD6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fawn_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.205 * S,
        headLen: 0.205 * S,
        craniumW: 0.236 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.112 * S,
        chestRy: 0.098 * S,
        legLen: 0.098 * S,
        hipY: 0.144 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S
    });

    const matCoat = makeMat('mat_bulldog_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_bulldog_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matSpot = makeMat('mat_bulldog_spot', 'organic_skin', {
        color: pal.spot, roughness: 0.47, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matEarInner = makeMat('mat_bulldog_ear_inner', 'organic_skin', {
        color: pal.earInner, roughness: 0.52, metalness: 0.0
    });
    const matEye = makeMat('mat_bulldog_eye', 'glass_clear', {
        color: '#1A1D24', roughness: 0.07, metalness: 0.10
    });
    const matNose = makeMat('mat_bulldog_nose', 'organic_skin', {
        color: '#262930', roughness: 0.18, metalness: 0.05
    });
    const matCatchlight = makeMat('mat_bulldog_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_bulldog_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matTongue = makeMat('mat_bulldog_tongue', 'organic_skin', {
        color: '#F07588', roughness: 0.34, metalness: 0.02
    });
    const matTooth = makeMat('mat_bulldog_tooth', 'organic_skin', {
        color: '#FFFDF7', roughness: 0.22, metalness: 0.04
    });
    const matCollar = makeMat('mat_bulldog_collar', 'cloth_accent', {
        color: pal.collar, roughness: 0.72, metalness: 0.03,
        microKind: collarStyle === 'bowtie_bandana' ? 'cloth_fold' : 'leather'
    });
    const matBrass = makeMat('mat_bulldog_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.85
    });
    const matPack = makeMat('mat_bulldog_pack', 'cloth_accent', {
        color: pal.pack, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matAccentGlow = makeMat('mat_bulldog_glow', 'emissive_core', {
        color: glowHex, roughness: 0.20, metalness: 0.35,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const tagDecalMat = makeCanvasDecal('mat_bulldog_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#3A2414';
        ctx.font = `bold ${Math.round(h * 0.44)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('B', w * 0.5, h * 0.53, w * 0.56);
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fawn_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bulldog_coat) matByName.mat_bulldog_coat.color.set(p.coat);
        if (matByName.mat_bulldog_belly) matByName.mat_bulldog_belly.color.set(p.belly);
        if (matByName.mat_bulldog_spot) matByName.mat_bulldog_spot.color.set(p.spot);
        if (matByName.mat_bulldog_ear_inner) matByName.mat_bulldog_ear_inner.color.set(p.earInner);
        if (matByName.mat_bulldog_collar) matByName.mat_bulldog_collar.color.set(p.collar);
        if (matByName.mat_bulldog_pack) matByName.mat_bulldog_pack.color.set(p.pack);
        if (matByName.mat_bulldog_glow) {
            matByName.mat_bulldog_glow.color.set(g);
            setDayEmissive(matByName.mat_bulldog_glow, g, 0.14);
            setNightEmissive(matByName.mat_bulldog_glow, g, 1.40);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.94, 0.94, 0.012 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.09
    });
    const torsoMesh = markNamedPart(makeMesh('bulldog_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.82);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.42, L.torsoLen * 0.66, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.88 });
    const bellyPatch = makeMesh('bulldog_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0.005 * S);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const chestBibGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.015, scaleX: 1.18, scaleY: 0.92, scaleZ: 0.64 });
    const chestBib = makeMesh('bulldog_chest_ruff', chestBibGeo, matBelly);
    chestBib.position.set(0, sFront.cy - sFront.ry * 0.14, L.halfL * 0.80);
    bodyPivot.add(chestBib);
    chestBibGeo.dispose();

    const saddleSpotGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.44, L.halfL * 0.36, {
        segZ: 12, segA: 16, spanAngleDeg: 112, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    const saddleSpot = makeMesh('bulldog_dorsal_patch', saddleSpotGeo, matSpot);
    bodyPivot.add(saddleSpot);
    saddleSpotGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.44, L.halfL * 0.70], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-32, 32], z: [-14, 14] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.056 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-40, 40], z: [-18, 18] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true,
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        cheekFullness: 0.12,
        snoutProtrude: 0.07,
        faceFlatten: 0.12
    });
    const headMesh = markNamedPart(makeMesh('bulldog_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.135 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.04, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`bulldog_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`bulldog_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`bulldog_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 29, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const browGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.45, scaleY: 0.62, scaleZ: 0.48 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const brow = makeMesh(`bulldog_brow_${side}`, browGeo, matSpot, false);
        snapToSurface(brow, headMesh, { parent: headPivot, azimuthDeg: sgn * 22, elevationDeg: 16, normalOffset: -0.004 * S, rollDeg: -sgn * 14 });
    }
    const wrinkleMid = makeMesh('bulldog_wrinkle_mid', browGeo, matCoat, false);
    wrinkleMid.scale.set(1.35, 0.85, 0.85);
    snapToSurface(wrinkleMid, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: 11, normalOffset: -0.0045 * S });
    browGeo.dispose();

    const noseGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.42, scaleY: 0.82, scaleZ: 0.72 });
    const noseMesh = makeMesh('bulldog_nose', noseGeo, matNose, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -12, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const jowlGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.015, scaleX: 1.18, scaleY: 0.96, scaleZ: 0.82 });
    const jowlMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const jowl = makeMesh(`bulldog_jowl_${side}`, jowlGeo, matBelly);
        snapToSurface(jowl, headMesh, { parent: headPivot, azimuthDeg: sgn * 14, elevationDeg: -22, normalOffset: -0.007 * S });
        jowlMeshes[side] = jowl;
    }
    jowlGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`bulldog_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -17, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.056 * S, 0.048 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const chinGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.55, scaleY: 0.65, scaleZ: 0.95 });
    const chinMesh = makeMesh('bulldog_jaw_chin', chinGeo, matBelly);
    chinMesh.position.set(0, -0.006 * S, 0.042 * S);
    jawPivot.add(chinMesh);
    chinGeo.dispose();

    const fangGeo = makeRoundedBox(0.008 * S, 0.015 * S, 0.008 * S, 0.003 * S, 2, 2.2, 0.55);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fang = makeMesh(`bulldog_fang_${side}`, fangGeo, matTooth, false);
        fang.position.set(sgn * 0.018 * S, 0.007 * S, 0.054 * S);
        fang.rotation.x = 0.14;
        jawPivot.add(fang);
    }
    fangGeo.dispose();

    const tongueGeo = makeRoundedBox(0.024 * S, 0.009 * S, 0.026 * S, 0.004 * S, 2, 2.3);
    const tongueMesh = makeMesh('bulldog_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, 0.002 * S, 0.052 * S);
    tongueMesh.rotation.x = 0.24;
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH,
        isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' },
            { mesh: jowlMeshes.l, partRole: 'lip_upper' },
            { mesh: jowlMeshes.r, partRole: 'lip_upper' }
        ]
    });

    const earPts = [[-0.032 * S, 0], [0.034 * S, 0], [0.026 * S, 0.072 * S], [-0.022 * S, 0.064 * S]];
    const earOuterGeo = makeBeveledExtrude(earPts, 0.020 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.015 * S });
    const earInnerGeo = makeBeveledExtrude(
        [[-0.018 * S, 0.010 * S], [0.018 * S, 0.010 * S], [0.014 * S, 0.052 * S], [-0.012 * S, 0.048 * S]],
        0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.084 * S, 0.068 * S, 0.004 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 22], z: [-22, 22] }
        });
        const tiltZ = side === 'l' ? -1.08 : 0.88;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.22, sgn * 0.25, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`bulldog_ear_${side}`, earOuterGeo, matSpot);
        earMesh.position.set(0, -0.014 * S, 0);
        const earIn = makeMesh(`bulldog_ear_inner_${side}`, earInnerGeo, matEarInner, false);
        earIn.position.set(0, -0.012 * S, 0.008 * S);
        earOff.add(earMesh, earIn);
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    if (collarStyle !== 'none') {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.094 * S,
                0.036 * S - Math.cos(a) * 0.020 * S,
                L.halfL * 0.64 + Math.cos(a) * 0.078 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.017 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('bulldog_collar', collarGeo, matCollar)));
        collarGeo.dispose();

        if (collarStyle === 'spiked_stud') {
            const rStud = 0.0085 * S;
            const studGeo = makeRoundedBox(rStud * 1.9, rStud * 1.9, rStud * 1.8, rStud * 0.55, 2, 2.2, 0.52);
            const studAngles = [-1.4, -0.85, -0.35, 0.35, 0.85, 1.4];
            for (const [idx, ang] of studAngles.entries()) {
                const stud = makeMesh(`bulldog_collar_stud_${idx}`, studGeo, matBrass);
                stud.position.set(
                    Math.sin(ang) * 0.104 * S,
                    0.036 * S - Math.cos(ang) * 0.022 * S,
                    L.halfL * 0.64 + Math.cos(ang) * 0.088 * S
                );
                stud.rotation.y = ang;
                bodyPivot.add(stud);
            }
            studGeo.dispose();

            const tagDiskGeo = makeRoundedBox(0.034 * S, 0.034 * S, 0.009 * S, 0.014 * S, 2, 2.5);
            const tagMesh = makeMesh('bulldog_collar_tag', tagDiskGeo, matBrass);
            tagMesh.position.set(0.012 * S, 0.001 * S, L.halfL * 0.64 + 0.094 * S);
            tagMesh.rotation.z = -0.14;
            bodyPivot.add(tagMesh);
            mountSurfaceDecal('bulldog_tag_emblem', tagMesh, tagDecalMat, [0.026 * S, 0.026 * S], {
                face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: bodyPivot
            });
            tagDiskGeo.dispose();

            const charmGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
            const charm = makeMesh('bulldog_tag_glow_gem', charmGeo, matAccentGlow, false);
            charm.position.set(0.012 * S, 0.018 * S, L.halfL * 0.64 + 0.092 * S);
            bodyPivot.add(charm);
            charmGeo.dispose();
        } else {
            const wingGeo = makeRoundedBox(0.034 * S, 0.026 * S, 0.014 * S, 0.008 * S, 2, 2.3);
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const wing = makeMesh(`bulldog_bowtie_${side}`, wingGeo, matCollar);
                wing.position.set(sgn * 0.020 * S + 0.008 * S, 0.009 * S, L.halfL * 0.64 + 0.090 * S);
                wing.rotation.z = sgn * 0.16 - 0.08;
                bodyPivot.add(wing);
            }
            wingGeo.dispose();
            const knotGeo = makeRoundedBox(0.016 * S, 0.018 * S, 0.018 * S, 0.006 * S, 2, 2.3);
            const knot = makeMesh('bulldog_bowtie_knot', knotGeo, matAccentGlow);
            knot.position.set(0.008 * S, 0.009 * S, L.halfL * 0.64 + 0.094 * S);
            knot.rotation.z = -0.08;
            bodyPivot.add(knot);
            knotGeo.dispose();
        }
    }

    if (hasTreatPack) {
        const strapPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            strapPts.push([
                Math.sin(a) * (sMid.rx + 0.008 * S),
                sMid.cy + Math.cos(a) * (sMid.ry + 0.008 * S),
                -0.010 * S
            ]);
        }
        const harnessGeo = makeTaperedTube(strapPts, 0.012 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('bulldog_pack_strap', harnessGeo, matCollar));
        harnessGeo.dispose();

        const packGeo = makeRoundedBox(0.118 * S, 0.056 * S, 0.098 * S, 0.016 * S, 2, 2.35);
        const packMesh = markNamedPart(makeMesh('bulldog_treat_pack', packGeo, matPack));
        packMesh.position.set(0, sMid.topY + 0.022 * S, -0.014 * S);
        bodyPivot.add(packMesh);
        packGeo.dispose();

        const flapGeo = makeRoundedBox(0.106 * S, 0.018 * S, 0.082 * S, 0.007 * S, 2, 2.3);
        const flap = makeMesh('bulldog_pack_flap', flapGeo, matCollar);
        flap.position.set(0, sMid.topY + 0.048 * S, -0.010 * S);
        bodyPivot.add(flap);
        flapGeo.dispose();

        const claspGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.012 * S, 0.004 * S, 2, 2.2);
        const clasp = makeMesh('bulldog_pack_clasp', claspGeo, matBrass);
        clasp.position.set(0, sMid.topY + 0.036 * S, -0.062 * S);
        bodyPivot.add(clasp);
        claspGeo.dispose();

        const stripGeo = makeRoundedBox(0.066 * S, 0.010 * S, 0.008 * S, 0.003 * S, 2, 2.2);
        const strip = makeMesh('bulldog_pack_glow_strip', stripGeo, matAccentGlow, false);
        strip.position.set(0, sMid.topY + 0.020 * S, -0.062 * S);
        bodyPivot.add(strip);
        stripGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.062 * S, 0.032 * S, 0.068 * S, 0.014 * S, 2, 2.3);
    const rToe = 0.011 * S;
    const toeGeo = new THREE.SphereGeometry(rToe, 8, 6);
    toeGeo.scale(0.95, 0.85, 1.15);
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.024 * S);
        legPairLens[prefix] = pairLegLen;
        const stanceFactor = prefix === 'f' ? 0.68 : 0.62;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.54,
                lowerLen: pairLegLen * 0.46,
                rTop: 0.038 * S,
                rJoint: 0.031 * S,
                rEnd: 0.026 * S,
                chubbyFlare: 0.24,
                isLeg: true,
                origin: [sgn * (sLeg.rx * stanceFactor), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`bulldog_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            for (const [ti, tx] of [-0.017 * S, 0, 0.017 * S].entries()) {
                const toe = makeMesh(`bulldog_toe_${prefix}${side}_${ti}`, toeGeo, matBelly, false);
                toe.position.set(tx, -0.004 * S, 0.028 * S);
                paw.add(toe);
            }
        }
    }
    pawGeo.dispose();
    toeGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.026 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-20, 28], y: [-35, 35] }
    });
    const tailRes = makeSkinnedTube(
        'bulldog_tail',
        [[0, 0, 0], [0.006 * S, 0.028 * S, -0.032 * S], [-0.004 * S, 0.056 * S, -0.018 * S]],
        [0.026 * S, 0.028 * S, 0.018 * S],
        matSpot,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-32, 32] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.005 * S, 0.068 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_bulldog_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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