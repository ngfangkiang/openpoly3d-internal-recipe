// Asset: beagle | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Vinyl chibi mochi beagle with floppy ears, tricolor saddle, white-tipped flag tail & synced facial morphs.
export const meta = {
    id: 'beagle',
    name: 'Mochi Beagle',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'beagle', 'dog', 'hound', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tricolor_classic', options: ['tricolor_classic', 'lemon_white', 'chocolate_tri'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.24, max: 0.31, step: 0.01 },
        collarStyle: { type: 'select', group: 'structure', default: 'bone_tag', options: ['bone_tag', 'bandana', 'none'] },
        hasTreatPouch: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Beagle', values: { colorway: 'tricolor_classic', accentColor: '', bodyLength: 0.27, collarStyle: 'bone_tag', hasTreatPouch: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Pup', values: { colorway: 'tricolor_classic', accentColor: '', bodyLength: 0.24, collarStyle: 'none', hasTreatPouch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Hound', values: { colorway: 'chocolate_tri', accentColor: '', bodyLength: 0.31, collarStyle: 'bandana', hasTreatPouch: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Pup', values: { colorway: 'tricolor_classic', accentColor: '#00E5FF', bodyLength: 0.27, collarStyle: 'bone_tag', hasTreatPouch: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Lemon Trail', values: { colorway: 'lemon_white', accentColor: '#FF9E2C', bodyLength: 0.29, collarStyle: 'bandana', hasTreatPouch: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cozy_pet_bed', 'food_bowl_kibble', 'plush_bone_toy', 'wooden_doghouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeConformedSaddlePad,
        makeCurvedPatch, makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, makeRoundedBox, makeCanvasDecal,
        mountSurfaceDecal, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tricolor_classic', 'lemon_white', 'chocolate_tri'], 'tricolor_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.31, 0.27);
    const collarStyle = pick(options.collarStyle, ['bone_tag', 'bandana', 'none'], 'bone_tag');
    const hasTreatPouch = Boolean(options.hasTreatPouch);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, collarStyle, hasTreatPouch, nightMode, scale: S });

    const PALETTES = {
        tricolor_classic: {
            coat: '#C88242', ear: '#A9662E', saddle: '#2E2C32', belly: '#FFF8EE',
            collar: '#C93B4B', pouch: '#5A3A22', tag: '#D4A24C', glow: '#FF9E2C'
        },
        lemon_white: {
            coat: '#E5B769', ear: '#CC984A', saddle: '#B98443', belly: '#FFFBF2',
            collar: '#2F6FD6', pouch: '#7B5436', tag: '#E6B84C', glow: '#00E5FF'
        },
        chocolate_tri: {
            coat: '#98613E', ear: '#74452B', saddle: '#3B2822', belly: '#F8EFE2',
            collar: '#3B8C5A', pouch: '#4F3424', tag: '#D4A24C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tricolor_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.21 * S,
        craniumW: 0.228 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.096 * S,
        chestRy: 0.093 * S,
        legLen: 0.104 * S,
        hipY: 0.144 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matCoat = makeMat('mat_beagle_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matEar = makeMat('mat_beagle_ear', 'organic_skin', {
        color: pal.ear, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.07
    });
    const matSaddle = makeMat('mat_beagle_saddle', 'organic_skin', {
        color: pal.saddle, roughness: 0.50, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06
    });
    const matBelly = makeMat('mat_beagle_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matEye = makeMat('mat_beagle_eye', 'glass_clear', { color: '#1B181A', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_beagle_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_beagle_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTongue = makeMat('mat_beagle_tongue', 'organic_skin', { color: '#F27D89', roughness: 0.34, metalness: 0.02 });
    const matCollar = makeMat('mat_beagle_collar', 'cloth_accent', {
        color: pal.collar, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matPouch = makeMat('mat_beagle_pouch', 'secondary_trim', {
        color: pal.pouch, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matHardware = makeMat('mat_beagle_hardware', 'metal_hardware', {
        color: pal.tag, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.85
    });
    const matTagCore = makeMat('mat_beagle_tag', 'emissive_core', {
        color: pal.tag, roughness: 0.24, metalness: 0.52,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matPawDecal = makeCanvasDecal('mat_beagle_paw_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2820';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.60, w * 0.20, h * 0.15, 0, 0, Math.PI * 2);
        ctx.fill();
        const toes = [[0.28, 0.42], [0.42, 0.30], [0.58, 0.30], [0.72, 0.42]];
        for (const [tx, ty] of toes) {
            ctx.beginPath();
            ctx.ellipse(w * tx, h * ty, w * 0.075, h * 0.095, 0, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tricolor_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beagle_coat) matByName.mat_beagle_coat.color.set(p.coat);
        if (matByName.mat_beagle_ear) matByName.mat_beagle_ear.color.set(p.ear);
        if (matByName.mat_beagle_saddle) matByName.mat_beagle_saddle.color.set(p.saddle);
        if (matByName.mat_beagle_belly) matByName.mat_beagle_belly.color.set(p.belly);
        if (matByName.mat_beagle_collar) matByName.mat_beagle_collar.color.set(p.collar);
        if (matByName.mat_beagle_pouch) matByName.mat_beagle_pouch.color.set(p.pouch);
        if (matByName.mat_beagle_hardware) matByName.mat_beagle_hardware.color.set(p.tag);
        if (matByName.mat_beagle_tag) {
            matByName.mat_beagle_tag.color.set(p.tag);
            setDayEmissive(matByName.mat_beagle_tag, g, 0.12);
            setNightEmissive(matByName.mat_beagle_tag, g, 1.35);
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
    bodyPivot.add(markNamedPart(makeMesh('beagle_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.88);

    const saddleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.62, L.halfL * 0.42, {
        segZ: 10, segA: 14, spanAngleDeg: 150, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(markNamedPart(makeMesh('beagle_saddle_blanket', saddleGeo, matSaddle)));
    saddleGeo.dispose();

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.85 });
    const bellyPatch = makeMesh('beagle_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const chestBibGeo = makeSmoothBlob(0.064 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.05, scaleY: 1.02, scaleZ: 0.62 });
    const chestBib = makeMesh('beagle_chest_bib', chestBibGeo, matBelly);
    chestBib.position.set(0, sFront.cy - 0.012 * S, L.halfL * 0.72);
    bodyPivot.add(chestBib);
    chestBibGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.058 * S, 0.032 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.12, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('beagle_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const blazeGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.58, scaleY: 2.15, scaleZ: 0.24 });
    const blazeMesh = makeMesh('beagle_blaze', blazeGeo, matBelly, false);
    blazeMesh.userData.aoOccluder = false;
    snapToSurface(blazeMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: 18, normalOffset: -0.002 * S });
    blazeGeo.dispose();

    const rEye = 0.14 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const browGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.35 });
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`beagle_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`beagle_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`beagle_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;

        const brow = makeMesh(`beagle_brow_${side}`, browGeo, matBelly, false);
        brow.userData.aoOccluder = false;
        snapToSurface(brow, headMesh, { parent: headPivot, azimuthDeg: sgn * 24, elevationDeg: 16, normalOffset: -0.0015 * S });
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose(); browGeo.dispose();

    const noseGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.28, scaleY: 0.86, scaleZ: 0.78 });
    const noseMesh = makeMesh('beagle_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.90, scaleZ: 0.82 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`beagle_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, L.headLen * 0.36], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    });
    const tongueGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.92, scaleY: 0.50, scaleZ: 1.25 });
    const tongueMesh = makeMesh('beagle_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, -0.005 * S, 0.022 * S);
    tongueMesh.rotation.x = 0.22;
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`beagle_blush_${side}`, blushGeo, matBlush, false);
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
            { mesh: blushMeshes.r, partRole: 'blush' },
            { mesh: tongueMesh, partRole: 'tongue' }
        ]
    });

    const earProfile = [
        [-0.024 * S, 0.012 * S], [0.024 * S, 0.012 * S],
        [0.038 * S, -0.048 * S], [0.032 * S, -0.102 * S],
        [0, -0.118 * S], [-0.032 * S, -0.102 * S], [-0.038 * S, -0.048 * S]
    ];
    const earGeo = makeBeveledExtrude(earProfile, 0.022 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.016 * S });
    const earInnerGeo = makeBeveledExtrude([
        [-0.014 * S, -0.012 * S], [0.014 * S, -0.012 * S],
        [0.020 * S, -0.082 * S], [0, -0.094 * S], [-0.020 * S, -0.082 * S]
    ], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.092 * S, 0.044 * S, -0.004 * S], {
            role: 'ear_flop', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 22], z: [-28, 28] }
        }));
        const rotZ = side === 'l' ? 0.34 : -0.16;
        const rotX = side === 'l' ? 0.14 : 0.04;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [rotX, sgn * 1.38, rotZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`beagle_ear_${side}`, earGeo, matEar);
        earOuter.position.set(0, 0.004 * S, 0);
        earOff.add(earOuter);
        const earInner = makeMesh(`beagle_ear_inner_${side}`, earInnerGeo, matCoat);
        earInner.position.set(0, 0.002 * S, -0.009 * S);
        earOff.add(earInner);
    }
    earGeo.dispose(); earInnerGeo.dispose();

    if (collarStyle !== 'none') {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.084 * S,
                0.036 * S - Math.cos(a) * 0.020 * S,
                L.halfL * 0.65 + Math.cos(a) * 0.074 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('beagle_collar', collarGeo, matCollar)));
        collarGeo.dispose();

        if (collarStyle === 'bone_tag') {
            const ringGeo = new THREE.TorusGeometry(0.008 * S, 0.0028 * S, 6, 12);
            const ringMesh = makeMesh('beagle_tag_ring', ringGeo, matHardware);
            ringMesh.position.set(0.014 * S, 0.018 * S, L.halfL * 0.65 + 0.082 * S);
            bodyPivot.add(ringMesh);
            ringGeo.dispose();

            const tagGeo = makeRoundedBox(0.030 * S, 0.030 * S, 0.009 * S, 0.003 * S, 2, 2.3);
            const tagMesh = makeMesh('beagle_collar_tag', tagGeo, matTagCore, false);
            tagMesh.position.set(0.014 * S, -0.004 * S, L.halfL * 0.65 + 0.084 * S);
            bodyPivot.add(tagMesh);
            mountSurfaceDecal('beagle_tag_emblem', tagMesh, matPawDecal, [0.020 * S, 0.020 * S], {
                face: '+z', shape: 'circle', surfaceOffset: 0.0025 * S, conformToSurface: 'auto', parent: bodyPivot
            });
            tagGeo.dispose();
        } else {
            const bibGeo = makeBeveledExtrude([
                [-0.056 * S, 0.012 * S], [0.056 * S, 0.012 * S], [0, -0.064 * S]
            ], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S });
            const bibMesh = makeMesh('beagle_bandana_bib', bibGeo, matCollar);
            bibMesh.position.set(0, 0.014 * S, L.halfL * 0.65 + 0.078 * S);
            bibMesh.rotation.x = -0.24;
            bodyPivot.add(bibMesh);
            bibGeo.dispose();

            const knotGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.85 });
            const knotMesh = makeMesh('beagle_bandana_knot', knotGeo, matCollar);
            knotMesh.position.set(0.048 * S, 0.026 * S, L.halfL * 0.65 + 0.062 * S);
            bodyPivot.add(knotMesh);
            knotGeo.dispose();

            const tailStripGeo = makeRoundedBox(0.014 * S, 0.032 * S, 0.007 * S, 0.003 * S, 2, 2.2);
            const tailA = makeMesh('beagle_bandana_tail_a', tailStripGeo, matCollar);
            tailA.position.set(0.056 * S, 0.008 * S, L.halfL * 0.65 + 0.066 * S);
            tailA.rotation.set(0.18, 0.25, 0.35);
            bodyPivot.add(tailA);
            tailStripGeo.dispose();

            const charmGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
            const charmMesh = makeMesh('beagle_bandana_charm', charmGeo, matTagCore, false);
            charmMesh.position.set(0, -0.036 * S, L.halfL * 0.65 + 0.094 * S);
            bodyPivot.add(charmMesh);
            charmGeo.dispose();
        }
    }

    if (hasTreatPouch) {
        const pFrame = torsoSpec.evalSurfaceFrameAt(-0.01 * S, 1.28, -0.004 * S);
        const pouchGroup = new THREE.Group();
        pouchGroup.name = 'beagle_pouch_anchor';
        pouchGroup.position.set(pFrame.pos[0], pFrame.pos[1], pFrame.pos[2]);
        pouchGroup.rotation.set(0, 0, -0.28);
        bodyPivot.add(pouchGroup);

        const pouchBodyGeo = makeRoundedBox(0.034 * S, 0.052 * S, 0.064 * S, 0.008 * S, 2, 2.3);
        const pouchBody = makeMesh('beagle_treat_pouch', pouchBodyGeo, matPouch);
        pouchBody.position.set(0.010 * S, 0, 0);
        pouchGroup.add(pouchBody);
        pouchBodyGeo.dispose();

        const flapGeo = makeRoundedBox(0.038 * S, 0.022 * S, 0.068 * S, 0.006 * S, 2, 2.2);
        const flap = makeMesh('beagle_pouch_flap', flapGeo, matPouch);
        flap.position.set(0.012 * S, 0.018 * S, 0);
        pouchGroup.add(flap);
        flapGeo.dispose();

        const claspGeo = makeRoundedBox(0.008 * S, 0.014 * S, 0.014 * S, 0.002 * S, 2, 2.2);
        const clasp = makeMesh('beagle_pouch_clasp', claspGeo, matHardware);
        clasp.position.set(0.030 * S, 0.006 * S, 0);
        pouchGroup.add(clasp);
        claspGeo.dispose();

        const girthPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const pt = torsoSpec.evalSurfaceAt(-0.01 * S, a, 0.004 * S);
            girthPts.push(pt);
        }
        const girthGeo = makeTaperedTube(girthPts, 0.008 * S, 16, 6, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('beagle_pouch_strap', girthGeo, matPouch));
        girthGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.066 * S, 0.014 * S, 2, 2.25);
    const toeGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.0, scaleY: 0.78, scaleZ: 1.15 });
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
                rTop: 0.034 * S, rJoint: 0.028 * S, rEnd: 0.024 * S, chubbyFlare: 0.20, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`beagle_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            const toe = makeMesh(`beagle_toe_${prefix}${side}`, toeGeo, matBelly);
            toe.position.set(0, -0.004 * S, 0.024 * S);
            paw.add(toe);
        }
    }
    pawGeo.dispose(); toeGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.026 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    }));
    const tailRes = makeSkinnedTube(
        'beagle_tail',
        [[0, 0, 0.015 * S], [0, 0.048 * S, -0.044 * S], [0, 0.118 * S, -0.034 * S]],
        [0.024 * S, 0.028 * S, 0.020 * S],
        matCoat,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }
    const tailTipGeo = makeSmoothBlob(0.021 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.94, scaleY: 1.42, scaleZ: 0.94 });
    const tailTip = makeMesh('beagle_tail_tip', tailTipGeo, matBelly);
    tailTip.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1] + 0.008 * S, tailRes.tipLocalPos[2]);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.030 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_beagle_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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