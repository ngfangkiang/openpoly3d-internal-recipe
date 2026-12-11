// Asset: woodland_chipmunk | Pack: animal_wild | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'woodland_chipmunk',
    name: 'Woodland Chipmunk',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['chipmunk', 'squirrel', 'rodent', 'woodland', 'forest', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'eastern_russet', options: ['eastern_russet', 'golden_autumn', 'frost_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.01 },
        cheekPouchFullness: { type: 'number', group: 'proportion', default: 0.13, min: 0.08, max: 0.18, step: 0.02 },
        hasAcornSatchel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Acorn Forager',
            values: { colorway: 'eastern_russet', accentColor: '', bodyLength: 0.26, cheekPouchFullness: 0.13, hasAcornSatchel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Baby Kit',
            values: { colorway: 'eastern_russet', accentColor: '', bodyLength: 0.23, cheekPouchFullness: 0.08, hasAcornSatchel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Stuffed Cheeks',
            values: { colorway: 'golden_autumn', accentColor: '', bodyLength: 0.30, cheekPouchFullness: 0.18, hasAcornSatchel: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Moonlit Forager',
            values: { colorway: 'frost_pine', accentColor: '#00E5FF', bodyLength: 0.27, cheekPouchFullness: 0.14, hasAcornSatchel: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wild Chipmunk',
            values: { colorway: 'golden_autumn', accentColor: '#FF9E2C', bodyLength: 0.28, cheekPouchFullness: 0.12, hasAcornSatchel: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['forest_red_squirrel', 'mossy_oak_stump', 'acorn_stash_basket', 'woodland_mushroom_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeSkinnedLimb, makeSkinnedTube, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, makeLatheProfile,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['eastern_russet', 'golden_autumn', 'frost_pine'], 'eastern_russet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const cheekPouchFullness = clamp(options.cheekPouchFullness, 0.08, 0.18, 0.13);
    const hasAcornSatchel = options.hasAcornSatchel !== undefined ? Boolean(options.hasAcornSatchel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, cheekPouchFullness, hasAcornSatchel, nightMode, scale: S });

    const PALETTES = {
        eastern_russet: {
            coat: '#B86B38', stripeDark: '#3E2516', belly: '#FFF3DF', innerEar: '#E7A390',
            scarf: '#3B8C5A', leather: '#6E4726', brass: '#D4A24C', acorn: '#9C6B3F', acornCap: '#5A3A22', glow: '#FF9E2C'
        },
        golden_autumn: {
            coat: '#D48A42', stripeDark: '#4D2C16', belly: '#FFF6E5', innerEar: '#F2B29B',
            scarf: '#C93B4B', leather: '#5A3A22', brass: '#E6B84C', acorn: '#A87444', acornCap: '#643E24', glow: '#FF9E2C'
        },
        frost_pine: {
            coat: '#9E8570', stripeDark: '#342D2A', belly: '#F2F6FA', innerEar: '#D9A7A0',
            scarf: '#2F6FD6', leather: '#4B392E', brass: '#B8C4D0', acorn: '#8C6C50', acornCap: '#46372C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.eastern_russet;
    const charmGlowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.20 * S,
        craniumW: 0.222 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.092 * S,
        chestRy: 0.090 * S,
        legLen: 0.098 * S,
        hipY: 0.138 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        cheekScale: 0.78 + (cheekPouchFullness - 0.08) * 3.8
    });

    const matCoat = makeMat('mat_chipmunk_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matStripeDark = makeMat('mat_chipmunk_stripe_dark', 'organic_skin', {
        color: pal.stripeDark, roughness: 0.50, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.05
    });
    const matBelly = makeMat('mat_chipmunk_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matInnerEar = makeMat('mat_chipmunk_inner_ear', 'organic_skin', {
        color: pal.innerEar, roughness: 0.48, metalness: 0.0
    });
    const matEye = makeMat('mat_chipmunk_eye', 'glass_clear', {
        color: '#191B22', roughness: 0.07, metalness: 0.10
    });
    const matCatchlight = makeMat('mat_chipmunk_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_chipmunk_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matTooth = makeMat('mat_chipmunk_tooth', 'secondary_trim', {
        color: '#FFFDF7', roughness: 0.24, metalness: 0.02
    });
    const matScarf = makeMat('mat_chipmunk_scarf', 'cloth_accent', {
        color: pal.scarf, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_chipmunk_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.05, microKind: 'leather'
    });
    const matBrass = makeMat('mat_chipmunk_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.85
    });
    const matAcorn = makeMat('mat_chipmunk_acorn', 'wood_natural', {
        color: pal.acorn, roughness: 0.42, metalness: 0.04
    });
    const matAcornCap = makeMat('mat_chipmunk_acorn_cap', 'wood_natural', {
        color: pal.acornCap, roughness: 0.78, metalness: 0.03, microKind: 'woven_basket'
    });
    const matCharm = makeMat('mat_chipmunk_charm', 'emissive_core', {
        color: pal.brass, roughness: 0.22, metalness: 0.50,
        emissive: charmGlowHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
        dayEmissive: charmGlowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: charmGlowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.eastern_russet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chipmunk_coat) matByName.mat_chipmunk_coat.color.set(p.coat);
        if (matByName.mat_chipmunk_stripe_dark) matByName.mat_chipmunk_stripe_dark.color.set(p.stripeDark);
        if (matByName.mat_chipmunk_belly) matByName.mat_chipmunk_belly.color.set(p.belly);
        if (matByName.mat_chipmunk_inner_ear) matByName.mat_chipmunk_inner_ear.color.set(p.innerEar);
        if (matByName.mat_chipmunk_scarf) matByName.mat_chipmunk_scarf.color.set(p.scarf);
        if (matByName.mat_chipmunk_leather) matByName.mat_chipmunk_leather.color.set(p.leather);
        if (matByName.mat_chipmunk_brass) matByName.mat_chipmunk_brass.color.set(p.brass);
        if (matByName.mat_chipmunk_acorn) matByName.mat_chipmunk_acorn.color.set(p.acorn);
        if (matByName.mat_chipmunk_acorn_cap) matByName.mat_chipmunk_acorn_cap.color.set(p.acornCap);
        if (matByName.mat_chipmunk_charm) {
            matByName.mat_chipmunk_charm.color.set(p.brass);
            setDayEmissive(matByName.mat_chipmunk_charm, g, 0.16);
            setNightEmissive(matByName.mat_chipmunk_charm, g, 1.40);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.01, 0.015 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('chipmunk_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.66, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('chipmunk_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const stripeSpecs = [
        { name: 'chipmunk_stripe_center', ang: 0.0, mat: matStripeDark, w: 0.014 * S },
        { name: 'chipmunk_stripe_cream_l', ang: 0.34, mat: matBelly, w: 0.013 * S },
        { name: 'chipmunk_stripe_cream_r', ang: -0.34, mat: matBelly, w: 0.013 * S },
        { name: 'chipmunk_stripe_outer_l', ang: 0.64, mat: matStripeDark, w: 0.012 * S },
        { name: 'chipmunk_stripe_outer_r', ang: -0.64, mat: matStripeDark, w: 0.012 * S }
    ];
    for (const st of stripeSpecs) {
        const pts = [];
        const radii = [];
        const zStart = L.halfL * 0.66;
        const zEnd = -L.halfL * 0.78;
        const steps = 8;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const z = zStart + (zEnd - zStart) * t;
            const taper = Math.sin(t * Math.PI);
            const pos = torsoSpec.evalSurfaceAt(z, st.ang, -0.0018 * S);
            pts.push(pos);
            radii.push(st.w * (0.35 + 0.65 * Math.pow(taper, 0.55)));
        }
        const nHint = [Math.sin(st.ang), Math.cos(st.ang), 0];
        const stripeGeo = makeTaperedTube(pts, radii, 14, 6, { profile: 'ribbon', aspect: 0.32, normalHint: nHint });
        bodyPivot.add(makeMesh(st.name, stripeGeo, st.mat, false));
        stripeGeo.dispose();
    }

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.45, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.056 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true,
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        cheekFullness: Math.min(0.12, cheekPouchFullness * 0.82),
        snoutProtrude: 0.12,
        faceFlatten: 0.08
    });
    const headMesh = markNamedPart(makeMesh('chipmunk_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const cheekPouchGeo = makeSmoothBlob(0.036 * S * L.cheekScale, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.05, scaleY: 0.88, scaleZ: 0.92 });
    const faceStripeGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.85, scaleY: 0.46, scaleZ: 0.34 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheek = makeMesh(`chipmunk_cheek_${side}`, cheekPouchGeo, matBelly);
        snapToSurface(cheek, headMesh, { parent: headPivot, azimuthDeg: sgn * 50, elevationDeg: -17, normalOffset: -0.016 * S });

        const fStripe = makeMesh(`chipmunk_face_stripe_${side}`, faceStripeGeo, matStripeDark, false);
        fStripe.userData.aoOccluder = false;
        snapToSurface(fStripe, headMesh, { parent: headPivot, azimuthDeg: sgn * 48, elevationDeg: 8, normalOffset: -0.002 * S, rollDeg: sgn * 10 });
    }
    cheekPouchGeo.dispose();
    faceStripeGeo.dispose();

    const rEye = 0.14 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`chipmunk_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`chipmunk_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`chipmunk_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 29, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.22, scaleY: 0.82, scaleZ: 0.78 });
    const noseMesh = makeMesh('chipmunk_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -12, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.86, scaleZ: 0.78 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`chipmunk_muzzle_${side}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 10, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const toothGeo = makeRoundedBox(0.012 * S, 0.013 * S, 0.007 * S, 0.0025 * S, 2, 2.2);
    const toothMesh = makeMesh('chipmunk_bucktooth', toothGeo, matTooth, false);
    snapToSurface(toothMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -27, normalOffset: -0.002 * S });
    toothGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.32, scaleY: 0.72, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`chipmunk_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -16, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [idx, dy] of [[1, 0.005 * S], [2, -0.004 * S]]) {
            const wPts = [
                [sgn * 0.022 * S, -0.032 * S + dy, L.headLen * 0.44],
                [sgn * 0.056 * S, -0.030 * S + dy * 1.4, L.headLen * 0.46],
                [sgn * 0.088 * S, -0.034 * S + dy * 1.8, L.headLen * 0.41]
            ];
            const wGeo = makeTaperedTube(wPts, [0.0022 * S, 0.0016 * S, 0.0008 * S], 6, 5);
            headPivot.add(makeMesh(`chipmunk_whisker_${side}${idx}`, wGeo, matStripeDark, false));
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

    const earOuterGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 0.86, scaleY: 1.15, scaleZ: 0.46 });
    const earInnerGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.78, scaleY: 1.02, scaleZ: 0.34 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.066 * S, 0.068 * S, 0.002 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? 0.30 : -0.14;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.08, sgn * 0.16, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`chipmunk_ear_${side}`, earOuterGeo, matCoat);
        earOuter.position.set(0, 0.018 * S, 0);
        const earInner = makeMesh(`chipmunk_ear_inner_${side}`, earInnerGeo, matInnerEar, false);
        earInner.position.set(0, 0.016 * S, 0.008 * S);
        earOff.add(earOuter, earInner);
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    if (hasAcornSatchel) {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.082 * S, 0.038 * S - Math.cos(a) * 0.018 * S, L.halfL * 0.66 + Math.cos(a) * 0.070 * S]);
        }
        const scarfGeo = makeTaperedTube(collarPts, 0.015 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('chipmunk_leaf_scarf', scarfGeo, matScarf));
        scarfGeo.dispose();

        const rCharm = 0.019 * S;
        const charmGeo = new THREE.SphereGeometry(rCharm, 10, 8);
        const charmMesh = makeMesh('chipmunk_forest_charm', charmGeo, matCharm, false);
        charmMesh.position.set(0.016 * S, 0.006 * S, L.halfL * 0.66 + 0.080 * S);
        bodyPivot.add(charmMesh);
        charmGeo.dispose();

        const satchelFrame = torsoSpec.evalSurfaceFrameAt(-0.02 * S, -Math.PI * 0.48, 0.008 * S);
        const satchelHost = new THREE.Group();
        satchelHost.name = 'chipmunk_satchel_mount';
        satchelHost.position.set(satchelFrame.pos[0], satchelFrame.pos[1], satchelFrame.pos[2]);
        satchelHost.rotation.set(0, 0, -0.14);
        bodyPivot.add(satchelHost);

        const bagGeo = makeRoundedBox(0.032 * S, 0.056 * S, 0.068 * S, 0.010 * S, 2, 2.25);
        satchelHost.add(makeMesh('chipmunk_satchel_bag', bagGeo, matLeather));
        bagGeo.dispose();

        const flapGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.070 * S, 0.008 * S, 2, 2.2);
        const flapMesh = makeMesh('chipmunk_satchel_flap', flapGeo, matLeather);
        flapMesh.position.set(-0.003 * S, 0.018 * S, 0);
        satchelHost.add(flapMesh);
        flapGeo.dispose();

        const claspGeo = makeRoundedBox(0.008 * S, 0.014 * S, 0.014 * S, 0.002 * S, 2, 2.2);
        const claspMesh = makeMesh('chipmunk_satchel_clasp', claspGeo, matBrass, false);
        claspMesh.position.set(-0.020 * S, 0.010 * S, 0);
        satchelHost.add(claspMesh);
        claspGeo.dispose();

        const acornBodyGeo = makeLatheProfile([
            [0, -0.020 * S], [0.010 * S, -0.015 * S], [0.015 * S, -0.004 * S],
            [0.015 * S, 0.008 * S], [0.012 * S, 0.014 * S], [0, 0.016 * S]
        ], 10);
        const acornCapGeo = makeLatheProfile([
            [0, 0.008 * S], [0.017 * S, 0.010 * S], [0.016 * S, 0.018 * S], [0.008 * S, 0.024 * S], [0, 0.026 * S]
        ], 10);
        const acornStemGeo = makeTaperedTube([[0, 0.022 * S, 0], [0.002 * S, 0.032 * S, -0.002 * S]], [0.0026 * S, 0.0018 * S], 6, 6);

        const acornGroup = new THREE.Group();
        acornGroup.name = 'chipmunk_satchel_acorn';
        acornGroup.position.set(-0.002 * S, 0.032 * S, 0.012 * S);
        acornGroup.rotation.set(0.28, 0, -0.22);
        acornGroup.add(
            makeMesh('chipmunk_acorn_body', acornBodyGeo, matAcorn),
            makeMesh('chipmunk_acorn_cap', acornCapGeo, matAcornCap),
            makeMesh('chipmunk_acorn_stem', acornStemGeo, matAcornCap, false)
        );
        satchelHost.add(acornGroup);
        acornBodyGeo.dispose();
        acornCapGeo.dispose();
        acornStemGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.050 * S, 0.028 * S, 0.060 * S, 0.012 * S, 2, 2.25);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.022 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.54,
                lowerLen: pairLegLen * 0.46,
                rTop: 0.032 * S,
                rJoint: 0.026 * S,
                rEnd: 0.022 * S,
                chubbyFlare: 0.22,
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`chipmunk_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.007 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.022 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRes = makeSkinnedTube(
        'chipmunk_tail',
        [
            [0, 0, 0],
            [0, 0.045 * S, -0.068 * S],
            [0, 0.125 * S, -0.088 * S],
            [0, 0.195 * S, -0.038 * S]
        ],
        [0.024 * S, 0.042 * S, 0.046 * S, 0.024 * S],
        matCoat,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 18, radialSeg: 10 }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 30], y: [-40, 40] }
        });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.034 * S, L.headLen * 0.52], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_chipmunk_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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