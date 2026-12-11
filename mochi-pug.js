// Asset: mochi_pug | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Kawaii designer vinyl Mochi Pug with brachycephalic mask, floppy velvet button ears, curled tail, blep tongue & collar accessories.

export const meta = {
    id: 'mochi_pug',
    name: 'Mochi Pug',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'pug', 'dog', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fawn_classic', options: ['fawn_classic', 'apricot_peach', 'silver_fawn', 'midnight_pug'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.25, min: 0.22, max: 0.29, step: 0.01 },
        collarStyle: { type: 'select', group: 'structure', default: 'bandana_bell', options: ['bandana_bell', 'bowtie_tag', 'none'] },
        hasTongue: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Fawn Pug', values: { colorway: 'fawn_classic', accentColor: '', bodyLength: 0.25, collarStyle: 'bandana_bell', hasTongue: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Pug', values: { colorway: 'apricot_peach', accentColor: '', bodyLength: 0.22, collarStyle: 'none', hasTongue: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Loaf Pug', values: { colorway: 'silver_fawn', accentColor: '', bodyLength: 0.29, collarStyle: 'bowtie_tag', hasTongue: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Pug', values: { colorway: 'midnight_pug', accentColor: '#00E5FF', bodyLength: 0.26, collarStyle: 'bandana_bell', hasTongue: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Dapper Pug', values: { colorway: 'fawn_classic', accentColor: '#FF9E2C', bodyLength: 0.27, collarStyle: 'bowtie_tag', hasTongue: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cozy_pet_bed', 'pet_food_bowl', 'squeaky_bone_toy', 'vinyl_pet_carrier'],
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

    const colorway = pick(options.colorway, ['fawn_classic', 'apricot_peach', 'silver_fawn', 'midnight_pug'], 'fawn_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.22, 0.29, 0.25);
    const collarStyle = pick(options.collarStyle, ['bandana_bell', 'bowtie_tag', 'none'], 'bandana_bell');
    const hasTongue = options.hasTongue !== undefined ? Boolean(options.hasTongue) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, collarStyle, hasTongue, nightMode, scale: S });

    const PALETTES = {
        fawn_classic: { coat: '#E4C598', belly: '#F8EBD4', mask: '#2C2826', collar: '#C93B4B', hardware: '#D4A24C', glow: '#FF9E2C' },
        apricot_peach: { coat: '#E8B17E', belly: '#FFF2DF', mask: '#3A2B24', collar: '#3B8C5A', hardware: '#E6B84C', glow: '#00E5FF' },
        silver_fawn: { coat: '#D2CBBF', belly: '#F4F2EE', mask: '#2A2C32', collar: '#2F6FD6', hardware: '#D4A24C', glow: '#00E5FF' },
        midnight_pug: { coat: '#363840', belly: '#4C4F59', mask: '#1E2026', collar: '#FF3B6B', hardware: '#E6B84C', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.fawn_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.205 * S,
        headLen: 0.200 * S,
        craniumW: 0.236 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.100 * S,
        chestRy: 0.096 * S,
        legLen: 0.102 * S,
        hipY: 0.144 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matCoat = makeMat('mat_pug_coat', 'organic_skin', { color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_pug_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matMask = makeMat('mat_pug_mask', 'organic_skin', { color: pal.mask, roughness: 0.50, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.05 });
    const matEye = makeMat('mat_pug_eye', 'glass_clear', { color: '#16181F', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_pug_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_pug_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTongue = makeMat('mat_pug_tongue', 'organic_skin', { color: '#F47C8A', roughness: 0.38, metalness: 0.02 });
    const matCollar = makeMat('mat_pug_collar', 'cloth_accent', { color: pal.collar, roughness: 0.76, metalness: 0.04, microKind: 'cloth_fold' });
    const matHardware = makeMat('mat_pug_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.82 });
    const matCharm = makeMat('mat_pug_charm', 'emissive_core', {
        color: pal.hardware, roughness: 0.22, metalness: 0.52,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matBandanaDecal = makeCanvasDecal('mat_pug_bandana_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.62, w * 0.22, h * 0.17, 0, 0, Math.PI * 2);
        ctx.fill();
        const toes = [
            [0.28, 0.38, -0.35],
            [0.43, 0.28, -0.12],
            [0.57, 0.28, 0.12],
            [0.72, 0.38, 0.35]
        ];
        for (const [tx, ty, rot] of toes) {
            ctx.save();
            ctx.translate(w * tx, h * ty);
            ctx.rotate(rot);
            ctx.beginPath();
            ctx.ellipse(0, 0, w * 0.075, h * 0.095, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }, { size: 256, roughness: 0.68, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fawn_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pug_coat) matByName.mat_pug_coat.color.set(p.coat);
        if (matByName.mat_pug_belly) matByName.mat_pug_belly.color.set(p.belly);
        if (matByName.mat_pug_mask) matByName.mat_pug_mask.color.set(p.mask);
        if (matByName.mat_pug_collar) matByName.mat_pug_collar.color.set(p.collar);
        if (matByName.mat_pug_hardware) matByName.mat_pug_hardware.color.set(p.hardware);
        if (matByName.mat_pug_charm) {
            matByName.mat_pug_charm.color.set(p.hardware);
            setDayEmissive(matByName.mat_pug_charm, g, 0.14);
            setNightEmissive(matByName.mat_pug_charm, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 0.98, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('pet_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.82);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.36, L.torsoLen * 0.62, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('pet_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const traceGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.64, L.halfL * 0.50, {
        segZ: 10, segA: 8, spanAngleDeg: 22, thickness: 0.0024 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('pug_dorsal_trace', traceGeo, matMask));
    traceGeo.dispose();

    for (const [idx, zRoll] of [[1, L.halfL * 0.46], [2, L.halfL * 0.24]]) {
        const sRoll = torsoSpec.evalAtZ(zRoll);
        const rollPts = [];
        for (let i = 0; i <= 8; i++) {
            const a = -1.10 + (i / 8) * 2.20;
            rollPts.push([
                Math.sin(a) * sRoll.rx * 0.93,
                sRoll.cy + Math.cos(a) * sRoll.ry * 0.93,
                zRoll - Math.abs(Math.sin(a)) * 0.012 * S
            ]);
        }
        const rollGeo = makeTaperedTube(rollPts, [0.007 * S, 0.014 * S, 0.007 * S], 12, 6, { capEnds: true });
        bodyPivot.add(makeMesh(`pug_neck_roll_${idx}`, rollGeo, matCoat));
        rollGeo.dispose();
    }

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.44, L.halfL * 0.70], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.054 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.06, faceFlatten: 0.14
    });
    const headMesh = markNamedPart(makeMesh('pet_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const maskGeo = makeSmoothBlob(0.056 * S, { wSeg: 12, hSeg: 10, amp: 0.01, scaleX: 1.18, scaleY: 0.88, scaleZ: 0.62 });
    const maskMesh = makeMesh('pug_mask_patch', maskGeo, matMask);
    snapToSurface(maskMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -14, normalOffset: -0.025 * S });
    maskGeo.dispose();

    const wrinklePts1 = [[-0.032 * S, 0.002 * S, 0], [0, 0.008 * S, 0.004 * S], [0.032 * S, 0.002 * S, 0]];
    const wrinklePts2 = [[-0.022 * S, 0.001 * S, 0], [0, 0.006 * S, 0.003 * S], [0.022 * S, 0.001 * S, 0]];
    const wrGeo1 = makeTaperedTube(wrinklePts1, [0.003 * S, 0.007 * S, 0.003 * S], 10, 6, { capEnds: true });
    const wrMesh1 = makeMesh('pug_wrinkle_1', wrGeo1, matCoat);
    snapToSurface(wrMesh1, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: 10, normalOffset: -0.002 * S });
    wrGeo1.dispose();

    const wrGeo2 = makeTaperedTube(wrinklePts2, [0.0025 * S, 0.0055 * S, 0.0025 * S], 10, 6, { capEnds: true });
    const wrMesh2 = makeMesh('pug_wrinkle_2', wrGeo2, matCoat);
    snapToSurface(wrMesh2, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: 22, normalOffset: -0.002 * S });
    wrGeo2.dispose();

    const rEye = 0.15 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(1.0, 1.04, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`pet_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`pet_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.26, rEye * 0.42);
        const clB = makeMesh(`pet_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 30, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.32, scaleY: 0.80, scaleZ: 0.72 });
    const noseMesh = makeMesh('pet_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.0015 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.021 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.90, scaleZ: 0.76 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`pet_muzzle_${side}`, puffGeo, matMask);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -21, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.34 });
    const moleGeo = new THREE.SphereGeometry(0.0055 * S, 6, 6);
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`pet_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;

        const mole = makeMesh(`pug_mole_${side}`, moleGeo, matMask, false);
        mole.userData.aoOccluder = false;
        snapToSurface(mole, headMesh, { parent: headPivot, azimuthDeg: sgn * 35, elevationDeg: -26, normalOffset: -0.0015 * S });
    }
    blushGeo.dispose(); moleGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.048 * S, L.headLen * 0.36], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 26] }
    }));
    const chinGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.85 });
    const chinMesh = makeMesh('pug_chin', chinGeo, matMask);
    chinMesh.position.set(0, -0.006 * S, 0.008 * S);
    jawPivot.add(chinMesh);
    chinGeo.dispose();

    if (hasTongue) {
        const tongueGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.92, scaleY: 0.42, scaleZ: 1.32 });
        const tongueMesh = makeMesh('pug_tongue', tongueGeo, matTongue, false);
        tongueMesh.position.set(0.003 * S, -0.001 * S, 0.023 * S);
        tongueMesh.rotation.set(0.28, 0, -0.10);
        jawPivot.add(tongueMesh);
        tongueGeo.dispose();
    }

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

    const earFlapGeo = makeBeveledExtrude(
        [[-0.032 * S, 0.012 * S], [0.032 * S, 0.012 * S], [0.004 * S, -0.068 * S]],
        0.016 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.014 * S }
    );
    const earFoldGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.20, scaleY: 0.72, scaleZ: 0.92 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.088 * S, 0.060 * S, 0.012 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 22], z: [-24, 24] }
        });
        const perkOffset = side === 'l' ? 0.16 : 0.0;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [-0.26 - perkOffset * 0.4, -sgn * 0.56, sgn * (0.24 + perkOffset)], [0, 0, 0], { isPreview: false });
        const earFlap = makeMesh(`pet_ear_${side}`, earFlapGeo, matMask);
        earFlap.position.set(sgn * 0.004 * S, -0.004 * S, 0.010 * S);
        const earFold = makeMesh(`pet_ear_fold_${side}`, earFoldGeo, matMask);
        earFold.position.set(-sgn * 0.008 * S, 0.006 * S, -0.002 * S);
        earOff.add(earFlap, earFold);
    }
    earFlapGeo.dispose(); earFoldGeo.dispose();

    if (collarStyle !== 'none') {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.086 * S,
                0.036 * S - Math.cos(a) * 0.022 * S,
                L.halfL * 0.64 + Math.cos(a) * 0.076 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('pug_collar', collarGeo, matCollar));
        collarGeo.dispose();

        const frontCollarZ = L.halfL * 0.64 + 0.076 * S;
        if (collarStyle === 'bandana_bell') {
            const bandanaGeo = makeBeveledExtrude(
                [[-0.056 * S, 0.018 * S], [0.056 * S, 0.018 * S], [0, -0.062 * S]],
                0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S }
            );
            const bandanaMesh = makeMesh('pug_bandana', bandanaGeo, matCollar);
            bandanaMesh.position.set(0, -0.008 * S, frontCollarZ - 0.002 * S);
            bandanaMesh.rotation.x = 0.14;
            bodyPivot.add(bandanaMesh);
            bandanaGeo.dispose();

            mountSurfaceDecal('pug_bandana_decal', bandanaMesh, matBandanaDecal, [0.044 * S, 0.044 * S], {
                face: '+z', surfaceOffset: 0.0035, conformToSurface: 'auto', offsetUV: [0, 0.008 * S]
            });

            const ringGeo = new THREE.TorusGeometry(0.010 * S, 0.003 * S, 6, 12);
            const ringMesh = makeMesh('pug_collar_ring', ringGeo, matHardware);
            ringMesh.position.set(0.016 * S, 0.018 * S, frontCollarZ + 0.006 * S);
            bodyPivot.add(ringMesh);
            ringGeo.dispose();

            const bellGeo = new THREE.SphereGeometry(0.019 * S, 10, 8);
            const bellMesh = makeMesh('pug_collar_bell', bellGeo, matCharm, false);
            bellMesh.position.set(0.016 * S, 0.002 * S, frontCollarZ + 0.011 * S);
            bodyPivot.add(bellMesh);
            bellGeo.dispose();
        } else {
            const bowWingGeo = makeBeveledExtrude(
                [[0, -0.009 * S], [0.036 * S, -0.020 * S], [0.036 * S, 0.020 * S], [0, 0.009 * S]],
                0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S }
            );
            const bowPivotY = 0.012 * S;
            const bowX = 0.014 * S;
            const bowL = makeMesh('pug_bow_l', bowWingGeo, matCollar);
            bowL.position.set(bowX, bowPivotY, frontCollarZ + 0.006 * S);
            bowL.rotation.z = 0.08;
            const bowR = makeMesh('pug_bow_r', bowWingGeo, matCollar);
            bowR.position.set(bowX, bowPivotY, frontCollarZ + 0.006 * S);
            bowR.rotation.y = Math.PI;
            bowR.rotation.z = -0.08;
            bodyPivot.add(bowL, bowR);
            bowWingGeo.dispose();

            const knotGeo = makeRoundedBox(0.018 * S, 0.020 * S, 0.016 * S, 0.005 * S, 2, 2.2);
            const knotMesh = makeMesh('pug_bow_knot', knotGeo, matCollar);
            knotMesh.position.set(bowX, bowPivotY, frontCollarZ + 0.008 * S);
            bodyPivot.add(knotMesh);
            knotGeo.dispose();

            const tagGeo = makeRoundedBox(0.034 * S, 0.018 * S, 0.008 * S, 0.004 * S, 2, 2.2);
            const tagMesh = makeMesh('pug_id_tag', tagGeo, matCharm, false);
            tagMesh.position.set(bowX, bowPivotY - 0.022 * S, frontCollarZ + 0.008 * S);
            bodyPivot.add(tagMesh);
            tagGeo.dispose();
        }
    }

    const pawGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.064 * S, 0.014 * S, 2, 2.25);
    const toeGeo = new THREE.SphereGeometry(0.008 * S, 6, 6);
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
                rTop: 0.035 * S, rJoint: 0.029 * S, rEnd: 0.024 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`pet_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            const toe = makeMesh(`pet_toe_${prefix}${side}`, toeGeo, matMask, false);
            toe.position.set(0, -0.004 * S, 0.026 * S);
            paw.add(toe);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose(); toeGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.036 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-20, 30], y: [-40, 40] }
    });
    const tailPts = [
        [0, 0, 0.024 * S],
        [0.002 * S, 0.030 * S, -0.028 * S],
        [0.010 * S, 0.080 * S, -0.026 * S],
        [0.015 * S, 0.086 * S, 0.022 * S],
        [0.012 * S, 0.056 * S, 0.030 * S]
    ];
    const tailRes = makeSkinnedTube('pet_tail', tailPts, [0.024 * S, 0.026 * S, 0.024 * S, 0.020 * S, 0.014 * S], matCoat, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 28], y: [-35, 35] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.032 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_pug_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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