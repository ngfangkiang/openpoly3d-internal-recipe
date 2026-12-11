// Asset: mochi_hamster | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 2A pet_companion | Rig: quadruped_creature | Vinyl Chibi Mochi Hamster
// Features: Stuffed cheek pouches, dorsal stripe, synced facial morphs, foraging seed pack

export const meta = {
    id: 'mochi_hamster',
    name: 'Mochi Golden Hamster',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'hamster', 'rodent', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_syrian', options: ['golden_syrian', 'winter_white', 'roborovski_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.21, max: 0.28, step: 0.01 },
        collarStyle: { type: 'select', group: 'structure', default: 'scarf_bell', options: ['scarf_bell', 'ribbon_bow', 'none'] },
        hasSeedPack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Forager', values: { colorway: 'golden_syrian', accentColor: '', bodyLength: 0.24, collarStyle: 'scarf_bell', hasSeedPack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Robo', values: { colorway: 'roborovski_cream', accentColor: '', bodyLength: 0.21, collarStyle: 'none', hasSeedPack: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Loaf', values: { colorway: 'golden_syrian', accentColor: '#FF9E2C', bodyLength: 0.28, collarStyle: 'scarf_bell', hasSeedPack: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Starlight Snowball', values: { colorway: 'winter_white', accentColor: '#00E5FF', bodyLength: 0.25, collarStyle: 'ribbon_bow', hasSeedPack: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Ribbon Pearl', values: { colorway: 'winter_white', accentColor: '#FF3B6B', bodyLength: 0.26, collarStyle: 'ribbon_bow', hasSeedPack: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hamster_exercise_wheel', 'cozy_pet_bed', 'ceramic_seed_bowl', 'wooden_tunnel_hideout'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_syrian', 'winter_white', 'roborovski_cream'], 'golden_syrian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.21, 0.28, 0.24);
    const collarStyle = pick(options.collarStyle, ['scarf_bell', 'ribbon_bow', 'none'], 'scarf_bell');
    const hasSeedPack = options.hasSeedPack !== undefined ? Boolean(options.hasSeedPack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, collarStyle, hasSeedPack, nightMode, scale: S });

    const PALETTES = {
        golden_syrian: { coat: '#DF9B55', belly: '#FFF6E5', stripe: '#A8642E', collar: '#C93B4B', leather: '#7C4F2B', glow: '#FF9E2C' },
        winter_white: { coat: '#E6EDF5', belly: '#FFFFFF', stripe: '#8B96A6', collar: '#2F6FD6', leather: '#5A3A22', glow: '#00E5FF' },
        roborovski_cream: { coat: '#E8C594', belly: '#FFF9F0', stripe: '#B98C5A', collar: '#3B8C5A', leather: '#6E4726', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_syrian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.198 * S,
        craniumW: 0.228 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.102 * S,
        chestRy: 0.096 * S,
        legLen: 0.092 * S,
        hipY: 0.138 * S,
        frontZ: bodyLength * 0.28 * S,
        rearZ: -bodyLength * 0.28 * S
    });

    const matCoat = makeMat('mat_pet_coat', 'organic_skin', { color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_pet_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matStripe = makeMat('mat_pet_stripe', 'organic_skin', { color: pal.stripe, roughness: 0.50, metalness: 0.02, aoShadowTint: 'warm_peach' });
    const matPink = makeMat('mat_pet_pink', 'organic_skin', { color: '#F4A6A8', roughness: 0.44, metalness: 0.0 });
    const matBlush = makeMat('mat_pet_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTooth = makeMat('mat_pet_tooth', 'organic_skin', { color: '#FFFDF7', roughness: 0.36, metalness: 0.02 });
    const matEye = makeMat('mat_pet_eye', 'glass_clear', { color: '#1A1D24', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_pet_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matCollar = makeMat('mat_pet_collar', 'cloth_accent', { color: pal.collar, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_pet_leather', 'wood_natural', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_pet_metal', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.54 });
    const matSeed = makeMat('mat_pet_seed', 'stone_mineral', { color: '#454A52', roughness: 0.86, metalness: 0.02 });
    const matGlow = makeMat('mat_pet_glow', 'emissive_core', {
        color: '#E6B84C', roughness: 0.20, metalness: 0.50,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalBadgeMat = makeCanvasDecal('decal_seed_emblem', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = '#F2B83B';
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.save();
            ctx.translate(w * 0.5 + Math.cos(ang) * w * 0.22, h * 0.5 + Math.sin(ang) * h * 0.22);
            ctx.rotate(ang);
            ctx.beginPath();
            ctx.ellipse(0, 0, w * 0.12, h * 0.06, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = '#5A3A22';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.48, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_syrian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pet_coat) matByName.mat_pet_coat.color.set(p.coat);
        if (matByName.mat_pet_belly) matByName.mat_pet_belly.color.set(p.belly);
        if (matByName.mat_pet_stripe) matByName.mat_pet_stripe.color.set(p.stripe);
        if (matByName.mat_pet_collar) matByName.mat_pet_collar.color.set(p.collar);
        if (matByName.mat_pet_leather) matByName.mat_pet_leather.color.set(p.leather);
        if (matByName.mat_pet_glow) {
            setDayEmissive(matByName.mat_pet_glow, g, 0.15);
            setNightEmissive(matByName.mat_pet_glow, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.02, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('pet_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.82);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.88 });
    const bellyPatch = makeMesh('pet_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const stripeGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.68, L.halfL * 0.56, {
        segZ: 10, segA: 8, spanAngleDeg: 24, thickness: 0.0024 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('pet_dorsal_stripe', stripeGeo, matStripe));
    stripeGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.42, L.halfL * 0.68], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-32, 32], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.052 * S, 0.026 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-42, 42], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.08, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('pet_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const cheekGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.015, scaleX: 1.05, scaleY: 0.92, scaleZ: 0.88 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheek = makeMesh(`pet_cheek_pouch_${side}`, cheekGeo, matBelly);
        snapToSurface(cheek, headMesh, { parent: headPivot, azimuthDeg: sgn * 52, elevationDeg: -16, normalOffset: -0.014 * S });
    }
    cheekGeo.dispose();

    const rEye = 0.145 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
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
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.78 });
    const noseMesh = makeMesh('pet_nose', noseGeo, matPink, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.86, scaleZ: 0.76 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`pet_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.036 * S, L.headLen * 0.36], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    });
    const tongueGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.25 });
    const tongue = makeMesh('pet_tongue', tongueGeo, matPink, false);
    tongue.position.set(0, -0.004 * S, 0.028 * S);
    jawPivot.add(tongue);
    tongueGeo.dispose();

    const toothGeo = makeRoundedBox(0.007 * S, 0.010 * S, 0.005 * S, 0.002 * S, 2, 2.2);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tooth = makeMesh(`pet_tooth_${side}`, toothGeo, matTooth, false);
        tooth.position.set(sgn * 0.0045 * S, 0.003 * S, 0.036 * S);
        jawPivot.add(tooth);
    }
    toothGeo.dispose();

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

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [idx, yOff] of [[1, 0.004], [2, -0.008]]) {
            const wGeo = makeTaperedTube(
                [[0, 0, 0], [sgn * 0.018 * S, yOff * S, 0.003 * S], [sgn * 0.034 * S, (yOff - 0.004) * S, -0.002 * S]],
                [0.0028 * S, 0.0022 * S, 0.0014 * S], 6, 6
            );
            const whisker = makeMesh(`pet_whisker_${side}${idx}`, wGeo, matStripe, false);
            snapToSurface(whisker, headMesh, { parent: headPivot, azimuthDeg: sgn * 32, elevationDeg: -17 - idx * 3, normalOffset: -0.003 * S });
            wGeo.dispose();
        }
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

    const earOuterGeo = makeBeveledExtrude(
        [[-0.028 * S, 0], [0.028 * S, 0], [0.036 * S, 0.038 * S], [0.020 * S, 0.072 * S], [-0.020 * S, 0.072 * S], [-0.036 * S, 0.038 * S]],
        0.018 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.016 * S }
    );
    const earInnerGeo = makeBeveledExtrude(
        [[-0.016 * S, 0.008 * S], [0.016 * S, 0.008 * S], [0.022 * S, 0.036 * S], [0.012 * S, 0.056 * S], [-0.012 * S, 0.056 * S], [-0.022 * S, 0.036 * S]],
        0.006 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.010 * S }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.072 * S, 0.068 * S, 0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 18], z: [-22, 22] }
        });
        const tiltZ = side === 'l' ? -0.34 : 0.16;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.10, sgn * 0.24, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`pet_ear_${side}`, earOuterGeo, matCoat);
        earOuter.position.set(0, -0.016 * S, 0);
        const earInner = makeMesh(`pet_ear_inner_${side}`, earInnerGeo, matPink, false);
        earInner.position.set(0, -0.016 * S, 0.009 * S);
        earOff.add(earOuter, earInner);
    }
    earOuterGeo.dispose(); earInnerGeo.dispose();

    if (collarStyle !== 'none') {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.088 * S, 0.034 * S - Math.cos(a) * 0.020 * S, L.halfL * 0.62 + Math.cos(a) * 0.074 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('pet_collar', collarGeo, matCollar));
        collarGeo.dispose();

        if (collarStyle === 'scarf_bell') {
            const bellRingGeo = new THREE.TorusGeometry(0.010 * S, 0.003 * S, 6, 10);
            const bellRing = makeMesh('pet_bell_ring', bellRingGeo, matMetal, false);
            bellRing.position.set(0.016 * S, 0.016 * S, L.halfL * 0.62 + 0.082 * S);
            bodyPivot.add(bellRing);
            bellRingGeo.dispose();

            const bellGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
            const bell = makeMesh('pet_collar_bell', bellGeo, matGlow, false);
            bell.position.set(0.016 * S, -0.002 * S, L.halfL * 0.62 + 0.086 * S);
            bodyPivot.add(bell);
            bellGeo.dispose();

            const knotGeo = makeBeveledExtrude(
                [[-0.018 * S, -0.028 * S], [0.018 * S, -0.028 * S], [0.012 * S, 0.012 * S], [-0.012 * S, 0.012 * S]],
                0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S }
            );
            const knot = makeMesh('pet_collar_knot', knotGeo, matCollar);
            knot.position.set(-0.048 * S, 0.018 * S, L.halfL * 0.62 + 0.068 * S);
            knot.rotation.set(0.22, -0.45, -0.32);
            bodyPivot.add(knot);
            knotGeo.dispose();
        } else if (collarStyle === 'ribbon_bow') {
            const bowGroup = makeGroup('pet_bow_group');
            bowGroup.position.set(0.018 * S, 0.006 * S, L.halfL * 0.62 + 0.082 * S);
            bowGroup.rotation.set(0.15, 0.18, -0.10);
            const wingGeo = makeBeveledExtrude(
                [[0, -0.010 * S], [0.036 * S, -0.020 * S], [0.036 * S, 0.020 * S], [0, 0.010 * S]],
                0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S }
            );
            const bowL = makeMesh('pet_bow_l', wingGeo, matCollar);
            const bowR = makeMesh('pet_bow_r', wingGeo, matCollar);
            bowR.rotation.y = Math.PI;
            const knotGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.016 * S, 0.006 * S, 2, 2.2);
            const bowKnot = makeMesh('pet_bow_knot', knotGeo, matCollar);
            const gemGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
            const bowGem = makeMesh('pet_bow_gem', gemGeo, matGlow, false);
            bowGem.position.set(0, 0, 0.008 * S);
            bowGroup.add(bowL, bowR, bowKnot, bowGem);
            bodyPivot.add(bowGroup);
            wingGeo.dispose(); knotGeo.dispose(); gemGeo.dispose();
        }
    }

    if (hasSeedPack) {
        const packGroup = makeGroup('pet_seed_pack_group');
        packGroup.position.set(-0.006 * S, sMid.topY + 0.008 * S, -0.020 * S);
        packGroup.rotation.set(-0.18, 0.08, 0.06);

        const bagGeo = makeRoundedBox(0.092 * S, 0.056 * S, 0.072 * S, 0.016 * S, 2, 2.3);
        const bagMesh = makeMesh('pet_seed_pack', bagGeo, matLeather);
        packGroup.add(bagMesh);
        bagGeo.dispose();

        const flapGeo = makeRoundedBox(0.088 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.2);
        const flapMesh = makeMesh('pet_pack_flap', flapGeo, matCollar);
        flapMesh.position.set(0, 0.004 * S, -0.032 * S);
        packGroup.add(flapMesh);
        flapGeo.dispose();

        mountSurfaceDecal('pet_pack_badge', flapMesh, decalBadgeMat, [0.038 * S, 0.038 * S], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: packGroup
        });

        const claspGeo = makeRoundedBox(0.024 * S, 0.016 * S, 0.010 * S, 0.004 * S, 2, 2.1);
        const clasp = makeMesh('pet_pack_buckle', claspGeo, matMetal);
        clasp.position.set(0, -0.020 * S, -0.042 * S);
        packGroup.add(clasp);
        claspGeo.dispose();

        const seedGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.72, scaleY: 1.45, scaleZ: 0.58 });
        const seed1 = makeMesh('pet_sunflower_seed_1', seedGeo, matSeed);
        seed1.position.set(-0.018 * S, 0.030 * S, 0.012 * S);
        seed1.rotation.set(0.18, 0.25, 0.28);
        const seed2 = makeMesh('pet_sunflower_seed_2', seedGeo, matSeed);
        seed2.position.set(0.016 * S, 0.032 * S, 0.006 * S);
        seed2.rotation.set(-0.12, -0.30, -0.22);
        packGroup.add(seed1, seed2);
        seedGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const strapPts = [
                [sgn * 0.036 * S, sMid.topY - 0.004 * S, 0.012 * S],
                [sgn * (sMid.rx * 0.96), sMid.cy + 0.010 * S, 0.024 * S],
                [sgn * (sMid.rx * 0.72), sMid.botY + 0.018 * S, 0.010 * S]
            ];
            const strapGeo = makeTaperedTube(strapPts, 0.007 * S, 10, 6, { profile: 'strap' });
            bodyPivot.add(makeMesh(`pet_pack_strap_${side}`, strapGeo, matLeather));
            strapGeo.dispose();
        }
        bodyPivot.add(packGroup);
    }

    const pawGeo = makeRoundedBox(0.052 * S, 0.028 * S, 0.060 * S, 0.012 * S, 2, 2.25);
    const toeGeo = makeSmoothBlob(0.012 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 1.65, scaleY: 0.65, scaleZ: 0.85 });
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.048 * S, L.hipY + originY - 0.022 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: 0.032 * S, rJoint: 0.026 * S, rEnd: 0.022 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.60), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`pet_paw_${prefix}${side}`, pawGeo, matPink);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.006 * S, leg.endLocalPos[2] + 0.008 * S);
            leg.lowerBone.add(paw);

            const toe = makeMesh(`pet_toe_${prefix}${side}`, toeGeo, matBelly, false);
            toe.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.032 * S);
            leg.lowerBone.add(toe);
        }
    }
    pawGeo.dispose(); toeGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.018 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-20, 30], y: [-35, 35] }
    });
    const tailRes = makeSkinnedTube(
        'pet_tail',
        [[0, 0, 0.020 * S], [0, 0.014 * S, -0.022 * S], [0, 0.026 * S, -0.044 * S]],
        [0.022 * S, 0.028 * S, 0.018 * S],
        matBelly,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-30, 30] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.040 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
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