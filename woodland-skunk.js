// Asset: woodland_skunk | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2A vinyl_chibi) | Rig: quadruped_creature | Pivot: bottom-center

export const meta = {
    id: 'woodland_skunk',
    name: 'Woodland Skunk',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['skunk', 'woodland', 'wildlife', 'mammal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_ebony', options: ['classic_ebony', 'cinnamon_woodland', 'silver_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.24, max: 0.31, step: 0.01 },
        tailPlume: { type: 'select', group: 'structure', default: 'high_plume', options: ['high_plume', 'curled_relaxed', 'split_fan'] },
        hasBandana: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Skunk',
            values: { colorway: 'classic_ebony', accentColor: '', bodyLength: 0.27, tailPlume: 'high_plume', hasBandana: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Woodland Kit',
            values: { colorway: 'classic_ebony', accentColor: '', bodyLength: 0.24, tailPlume: 'curled_relaxed', hasBandana: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Fluffy Forager',
            values: { colorway: 'cinnamon_woodland', accentColor: '', bodyLength: 0.31, tailPlume: 'split_fan', hasBandana: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Firefly Scout',
            values: { colorway: 'silver_frost', accentColor: '#00E5FF', bodyLength: 0.27, tailPlume: 'high_plume', hasBandana: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Alert Plume',
            values: { colorway: 'cinnamon_woodland', accentColor: '#FF9E2C', bodyLength: 0.29, tailPlume: 'split_fan', hasBandana: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['woodland_raccoon', 'hollow_moss_log', 'forest_berry_bush', 'camping_lantern_brass'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_ebony', 'cinnamon_woodland', 'silver_frost'], 'classic_ebony');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.31, 0.27);
    const tailPlume = pick(options.tailPlume, ['high_plume', 'curled_relaxed', 'split_fan'], 'high_plume');
    const hasBandana = options.hasBandana !== undefined ? Boolean(options.hasBandana) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tailPlume, hasBandana, nightMode, scale: S });

    const PALETTES = {
        classic_ebony: { coat: '#262832', stripe: '#FAF6EE', belly: '#3B3F4C', bandana: '#3B8C5A', glow: '#FF9E2C' },
        cinnamon_woodland: { coat: '#5C3B28', stripe: '#FFF4E0', belly: '#75503A', bandana: '#C93B4B', glow: '#FF9E2C' },
        silver_frost: { coat: '#4A5260', stripe: '#F4F9FF', belly: '#697384', bandana: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_ebony;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.212 * S,
        craniumW: 0.222 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.098 * S,
        chestRy: 0.094 * S,
        legLen: 0.098 * S,
        hipY: 0.140 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matCoat = makeMat('mat_skunk_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.44, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.08
    });
    const matStripe = makeMat('mat_skunk_stripe', 'organic_skin', {
        color: pal.stripe, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matBelly = makeMat('mat_skunk_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06
    });
    const matInnerEar = makeMat('mat_skunk_inner_ear', 'organic_skin', {
        color: '#F0B2AE', roughness: 0.50, metalness: 0.0
    });
    const matBlush = makeMat('mat_skunk_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matEye = makeMat('mat_skunk_eye', 'glass_clear', {
        color: '#151820', roughness: 0.07, metalness: 0.12
    });
    const matNose = makeMat('mat_skunk_nose', 'glass_clear', {
        color: '#2B2228', roughness: 0.14, metalness: 0.08
    });
    const matCatchlight = makeMat('mat_skunk_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matClaw = makeMat('mat_skunk_claw', 'secondary_trim', {
        color: '#E8DFCF', roughness: 0.36, metalness: 0.04, microKind: 'horn_bone'
    });
    const matBandana = makeMat('mat_skunk_bandana', 'cloth_accent', {
        color: pal.bandana, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_skunk_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.54
    });
    const matCharm = makeMat('mat_skunk_charm', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_ebony;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_skunk_coat) matByName.mat_skunk_coat.color.set(p.coat);
        if (matByName.mat_skunk_stripe) matByName.mat_skunk_stripe.color.set(p.stripe);
        if (matByName.mat_skunk_belly) matByName.mat_skunk_belly.color.set(p.belly);
        if (matByName.mat_skunk_bandana) matByName.mat_skunk_bandana.color.set(p.bandana);
        if (matByName.mat_skunk_charm) {
            matByName.mat_skunk_charm.color.set(g);
            setDayEmissive(matByName.mat_skunk_charm, g, 0.18);
            setNightEmissive(matByName.mat_skunk_charm, g, 1.40);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.02, 0.015 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('skunk_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.62, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.85 });
    const bellyPatch = makeMesh('skunk_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stripePts = [];
        const stripeRadii = [];
        const steps = 8;
        for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const z = L.halfL * (0.72 - u * 1.50);
            const s = torsoSpec.evalAtZ(z);
            const theta = 0.14 + Math.sin(u * Math.PI) * 0.30 + u * 0.08;
            const px = sgn * s.rx * Math.sin(theta) * 0.99;
            const py = s.cy + s.ry * Math.cos(theta) * 0.99;
            stripePts.push([px, py, z]);
            stripeRadii.push((0.014 + Math.sin(u * Math.PI) * 0.012) * S);
        }
        const stripeGeo = makeTaperedTube(stripePts, stripeRadii, 16, 8, {
            profile: 'strap', aspect: 0.28, normalHint: [0, 1, 0]
        });
        bodyPivot.add(markNamedPart(makeMesh(`skunk_stripe_${side}`, stripeGeo, matStripe)));
        stripeGeo.dispose();
    }

    const sNape = torsoSpec.evalAtZ(L.halfL * 0.68);
    const napeGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.35, scaleY: 0.42, scaleZ: 1.25 });
    const napeBlaze = makeMesh('skunk_nape_blaze', napeGeo, matStripe);
    napeBlaze.position.set(0, sNape.topY - 0.004 * S, L.halfL * 0.68);
    bodyPivot.add(napeBlaze);
    napeGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.44, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.056 * S, 0.032 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true,
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        cheekFullness: 0.10,
        snoutProtrude: 0.14,
        faceFlatten: 0.08
    });
    const headMesh = markNamedPart(makeMesh('skunk_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const blazeForeGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 0.56, scaleY: 1.85, scaleZ: 0.34 });
    const blazeFore = makeMesh('skunk_head_blaze', blazeForeGeo, matStripe, false);
    snapToSurface(blazeFore, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: 18, normalOffset: -0.003 * S });
    blazeForeGeo.dispose();

    const crownTuftGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.92, scaleY: 0.65, scaleZ: 1.35 });
    const crownTuft = makeMesh('skunk_crown_blaze', crownTuftGeo, matStripe);
    snapToSurface(crownTuft, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: 58, normalOffset: -0.008 * S });
    crownTuftGeo.dispose();

    const rEye = 0.135 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`skunk_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`skunk_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`skunk_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.82 });
    const noseMesh = makeMesh('skunk_nose', noseGeo, matNose, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -12, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.12, scaleY: 0.86, scaleZ: 0.78 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`skunk_muzzle_${side}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`skunk_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, L.headLen * 0.28], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 26] }
    });
    const jawGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.25, scaleY: 0.55, scaleZ: 1.10 });
    const jawMesh = makeMesh('skunk_jaw', jawGeo, matBelly);
    jawMesh.position.set(0, -0.006 * S, 0.014 * S);
    jawPivot.add(jawMesh);
    jawGeo.dispose();

    const tongueGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.15, scaleY: 0.45, scaleZ: 1.35 });
    const tongueMesh = makeMesh('skunk_tongue', tongueGeo, matInnerEar, false);
    tongueMesh.position.set(0, -0.001 * S, 0.018 * S);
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
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const earPts = [
        [-0.026 * S, 0],
        [0.026 * S, 0],
        [0.030 * S, 0.032 * S],
        [0.018 * S, 0.058 * S],
        [0, 0.066 * S],
        [-0.018 * S, 0.058 * S],
        [-0.030 * S, 0.032 * S]
    ];
    const earGeo = makeBeveledExtrude(earPts, 0.020 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.015 * S });
    const earInGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.85, scaleY: 1.05, scaleZ: 0.42 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.072 * S, 0.064 * S, 0.004 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? 0.42 : -0.24;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.06, sgn * 0.14, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`skunk_ear_${side}`, earGeo, matCoat);
        earMesh.position.set(0, -0.014 * S, 0);
        earOff.add(earMesh);
        const earIn = makeMesh(`skunk_ear_inner_${side}`, earInGeo, matInnerEar, false);
        earIn.position.set(0, 0.018 * S, 0.008 * S);
        earOff.add(earIn);
    }
    earGeo.dispose();
    earInGeo.dispose();

    if (hasBandana) {
        const bandPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            bandPts.push([
                Math.sin(a) * 0.086 * S,
                0.036 * S - Math.cos(a) * 0.024 * S,
                L.halfL * 0.64 + Math.cos(a) * 0.076 * S
            ]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.015 * S, 16, 8, { closed: true, profile: 'strap', aspect: 0.72 });
        bodyPivot.add(makeMesh('skunk_bandana_ring', bandGeo, matBandana));
        bandGeo.dispose();

        const bibGeo = makeBeveledExtrude(
            [[-0.044 * S, 0], [0.044 * S, 0], [0.006 * S, -0.056 * S]],
            0.012 * S,
            0.004 * S,
            { axis: 'z', cornerRadius: 0.010 * S }
        );
        const bibMesh = makeMesh('skunk_bandana_bib', bibGeo, matBandana);
        bibMesh.position.set(0.012 * S, 0.012 * S, L.halfL * 0.64 + 0.080 * S);
        bibMesh.rotation.set(-0.22, 0.16, 0.08);
        bodyPivot.add(bibMesh);
        bibGeo.dispose();

        const knotGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.25, scaleY: 0.90, scaleZ: 0.90 });
        const knotMesh = makeMesh('skunk_bandana_knot', knotGeo, matBandana);
        knotMesh.position.set(-0.046 * S, 0.018 * S, L.halfL * 0.64 + 0.068 * S);
        bodyPivot.add(knotMesh);
        knotGeo.dispose();

        const capGeo = makeRoundedBox(0.018 * S, 0.010 * S, 0.018 * S, 0.003 * S, 2, 2.2);
        const capMesh = makeMesh('skunk_charm_cap', capGeo, matBrass);
        capMesh.position.set(0.016 * S, -0.002 * S, L.halfL * 0.64 + 0.090 * S);
        bodyPivot.add(capMesh);
        capGeo.dispose();

        const rCharm = 0.015 * S;
        const charmGeo = new THREE.SphereGeometry(rCharm, 10, 8);
        const charmMesh = makeMesh('skunk_charm_glow', charmGeo, matCharm, false);
        charmMesh.position.set(0.016 * S, -0.018 * S, L.halfL * 0.64 + 0.090 * S);
        bodyPivot.add(charmMesh);
        charmGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.054 * S, 0.030 * S, 0.062 * S, 0.013 * S, 2, 2.25);
    const clawGeo = makeSmoothBlob(0.007 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 0.65, scaleY: 0.65, scaleZ: 1.75 });
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.36;
        const pairLegLen = Math.max(0.048 * S, L.hipY + originY - 0.022 * S);
        legPairLens[prefix] = pairLegLen;
        const clawOffsets = prefix === 'f' ? [-0.014 * S, 0, 0.014 * S] : [-0.010 * S, 0.010 * S];
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.54,
                lowerLen: pairLegLen * 0.46,
                rTop: 0.033 * S,
                rJoint: 0.027 * S,
                rEnd: 0.023 * S,
                chubbyFlare: 0.22,
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`skunk_paw_${prefix}${side}`, pawGeo, matCoat);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.007 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            for (let ci = 0; ci < clawOffsets.length; ci++) {
                const claw = makeMesh(`skunk_claw_${prefix}${side}_${ci + 1}`, clawGeo, matClaw);
                claw.position.set(clawOffsets[ci], -0.004 * S, 0.028 * S);
                paw.add(claw);
            }
        }
    }
    pawGeo.dispose();
    clawGeo.dispose();

    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.026 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    }));

    const TAIL_PROFILES = {
        high_plume: {
            pts: [
                [0, 0, 0.024 * S],
                [0, 0.055 * S, -0.058 * S],
                [0, 0.155 * S, -0.088 * S],
                [0, 0.245 * S, -0.026 * S],
                [0, 0.275 * S, 0.042 * S]
            ],
            radii: [0.028 * S, 0.050 * S, 0.066 * S, 0.056 * S, 0.024 * S],
            tuftOffsets: [
                [0, 0.022 * S, -0.018 * S, 0.036 * S, 1.15],
                [0, 0.028 * S, -0.022 * S, 0.048 * S, 1.30],
                [0, 0.030 * S, -0.012 * S, 0.042 * S, 1.25]
            ]
        },
        curled_relaxed: {
            pts: [
                [0, 0, 0.024 * S],
                [0, 0.028 * S, -0.068 * S],
                [0, 0.082 * S, -0.138 * S],
                [0, 0.145 * S, -0.112 * S]
            ],
            radii: [0.026 * S, 0.044 * S, 0.054 * S, 0.022 * S],
            tuftOffsets: [
                [0, 0.018 * S, -0.016 * S, 0.030 * S, 1.10],
                [0, 0.022 * S, -0.020 * S, 0.040 * S, 1.22],
                [0, 0.024 * S, -0.014 * S, 0.034 * S, 1.15]
            ]
        },
        split_fan: {
            pts: [
                [0, 0, 0.024 * S],
                [0, 0.072 * S, -0.052 * S],
                [0, 0.185 * S, -0.068 * S],
                [0, 0.285 * S, 0.012 * S]
            ],
            radii: [0.030 * S, 0.056 * S, 0.074 * S, 0.030 * S],
            tuftOffsets: [
                [0, 0.024 * S, -0.018 * S, 0.042 * S, 1.25],
                [0, 0.032 * S, -0.024 * S, 0.056 * S, 1.40],
                [0, 0.034 * S, -0.014 * S, 0.048 * S, 1.32]
            ]
        }
    };
    const tCfg = TAIL_PROFILES[tailPlume] || TAIL_PROFILES.high_plume;

    const tailRes = makeSkinnedTube('skunk_tail_main', tCfg.pts, tCfg.radii, matCoat, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 18, radialSeg: 10
    });
    for (let i = 0; i < tailRes.bones.length; i++) {
        const b = tailRes.bones[i];
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 30], y: [-40, 40] }
        });
        const tf = tCfg.tuftOffsets[i] || tCfg.tuftOffsets[tCfg.tuftOffsets.length - 1];
        const plumeGeo = makeSmoothBlob(tf[3], {
            wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.72 * tf[4], scaleY: 1.25, scaleZ: 0.86, seed: 41 + i * 17
        });
        const plumeMesh = makeMesh(`skunk_tail_plume_${i + 1}`, plumeGeo, matStripe);
        plumeMesh.position.set(tf[0], tf[1], tf[2]);
        b.add(plumeMesh);
        plumeGeo.dispose();
    }

    const tipGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.85, scaleY: 1.20, scaleZ: 0.95, seed: 97 });
    const tipMesh = makeMesh('skunk_tail_tip', tipGeo, matStripe);
    tipMesh.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1] + 0.008 * S, tailRes.tipLocalPos[2] + 0.008 * S);
    tailRes.tipBone.add(tipMesh);
    tipGeo.dispose();

    if (tailPlume === 'split_fan' && tailRes.bones.length >= 2) {
        const fanGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.78, scaleY: 1.28, scaleZ: 0.82, seed: 131 });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const fanMesh = makeMesh(`skunk_tail_fan_${side}`, fanGeo, matStripe);
            fanMesh.position.set(sgn * 0.044 * S, 0.032 * S, -0.012 * S);
            fanMesh.rotation.z = -sgn * 0.34;
            tailRes.bones[1].add(fanMesh);
        }
        fanGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.032 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_skunk_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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