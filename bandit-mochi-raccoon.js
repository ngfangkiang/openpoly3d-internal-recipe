// Asset: bandit_mochi_raccoon | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Archetype: #2A creature_mount (pet_companion) | Rig: quadruped_creature | Vinyl Chibi Direction

export const meta = {
    id: 'bandit_mochi_raccoon',
    name: 'Bandit Mochi Raccoon',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'raccoon', 'tanuki', 'bandit', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_bandit', options: ['classic_bandit', 'cinnamon_tanuki', 'snow_trash_panda'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.02 },
        earOrCollarStyle: { type: 'select', group: 'structure', default: 'bandana_kerchief', options: ['bandana_kerchief', 'collar_bell'] },
        hasAccessory: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bandit Mochi Raccoon', values: { colorway: 'classic_bandit', accentColor: '', bodyLength: 0.26, earOrCollarStyle: 'bandana_kerchief', hasAccessory: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Kit', values: { colorway: 'classic_bandit', accentColor: '', bodyLength: 0.23, earOrCollarStyle: 'collar_bell', hasAccessory: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Tanuki Boss', values: { colorway: 'cinnamon_tanuki', accentColor: '', bodyLength: 0.30, earOrCollarStyle: 'bandana_kerchief', hasAccessory: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Midnight Forager', values: { colorway: 'snow_trash_panda', accentColor: '#00E5FF', bodyLength: 0.26, earOrCollarStyle: 'collar_bell', hasAccessory: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bell Collar Kit', values: { colorway: 'cinnamon_tanuki', accentColor: '#FF9E2C', bodyLength: 0.28, earOrCollarStyle: 'collar_bell', hasAccessory: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_mochi_shiba', 'cozy_pet_bed', 'trash_can_interactive', 'wooden_picnic_basket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, buildCreatureTail,
        makeSkinnedLimb, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, makeLatheProfile, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_bandit', 'cinnamon_tanuki', 'snow_trash_panda'], 'classic_bandit');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const earOrCollarStyle = pick(options.earOrCollarStyle, ['bandana_kerchief', 'collar_bell'], 'bandana_kerchief');
    const hasAccessory = options.hasAccessory !== undefined ? Boolean(options.hasAccessory) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, earOrCollarStyle, hasAccessory, nightMode, scale: S });

    const PALETTES = {
        classic_bandit: {
            coat: '#7A828E', mask: '#2E333B', belly: '#FFF6E5',
            collar: '#C93B4B', hardware: '#D4A24C', strap: '#5A3A22', glow: '#FF9E2C'
        },
        cinnamon_tanuki: {
            coat: '#9C6B3F', mask: '#4A301D', belly: '#F7EBD9',
            collar: '#3B8C5A', hardware: '#E6B84C', strap: '#6E4726', glow: '#FF9E2C'
        },
        snow_trash_panda: {
            coat: '#D8E2EC', mask: '#525964', belly: '#FFFFFF',
            collar: '#2F6FD6', hardware: '#B8C4D0', strap: '#3A414A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_bandit;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.205 * S,
        headLen: 0.212 * S,
        craniumW: 0.238 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.098 * S,
        chestRy: 0.094 * S,
        legLen: 0.104 * S,
        hipY: 0.144 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        tailLen: 0.21 * S,
        hasAccessory,
        isBandana: earOrCollarStyle === 'bandana_kerchief'
    });

    const matCoat = makeMat('mat_raccoon_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.08
    });
    const matMask = makeMat('mat_raccoon_mask', 'secondary_trim', {
        color: pal.mask, roughness: 0.50, metalness: 0.03, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06
    });
    const matBelly = makeMat('mat_raccoon_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.44, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matEye = makeMat('mat_raccoon_eye', 'glass_clear', {
        color: '#161920', roughness: 0.07, metalness: 0.12
    });
    const matCatchlight = makeMat('mat_raccoon_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.68
    });
    const matBlush = makeMat('mat_raccoon_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.48, metalness: 0.0
    });
    const matCollar = makeMat('mat_raccoon_collar', 'cloth_accent', {
        color: pal.collar, roughness: 0.72, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_raccoon_leather', 'wood_natural', {
        color: pal.strap, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matHardware = makeMat('mat_raccoon_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.82
    });
    const matCharmGlow = makeMat('mat_raccoon_charm_glow', 'emissive_core', {
        color: pal.hardware, roughness: 0.20, metalness: 0.48,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_bandit;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_raccoon_coat) matByName.mat_raccoon_coat.color.set(p.coat);
        if (matByName.mat_raccoon_mask) matByName.mat_raccoon_mask.color.set(p.mask);
        if (matByName.mat_raccoon_belly) matByName.mat_raccoon_belly.color.set(p.belly);
        if (matByName.mat_raccoon_collar) matByName.mat_raccoon_collar.color.set(p.collar);
        if (matByName.mat_raccoon_leather) matByName.mat_raccoon_leather.color.set(p.strap);
        if (matByName.mat_raccoon_hardware) matByName.mat_raccoon_hardware.color.set(p.hardware);
        if (matByName.mat_raccoon_charm_glow) {
            matByName.mat_raccoon_charm_glow.color.set(p.hardware);
            setDayEmissive(matByName.mat_raccoon_charm_glow, g, 0.18);
            setNightEmissive(matByName.mat_raccoon_charm_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 0.99, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    bodyPivot.add(markNamedPart(makeMesh('raccoon_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('raccoon_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const stripeA = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.18, L.halfL * 0.24, {
        spanAngleDeg: 105, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('raccoon_dorsal_stripe_1', stripeA, matMask));
    stripeA.dispose();

    const stripeB = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.62, -L.halfL * 0.30, {
        spanAngleDeg: 95, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('raccoon_dorsal_stripe_2', stripeB, matMask));
    stripeB.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.72], {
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
        cheekFullness: 0.12,
        snoutProtrude: 0.08,
        faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('raccoon_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const maskPatchGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.38, scaleY: 0.92, scaleZ: 0.32 });
    const browSpotGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.35 });
    const cheekTuftGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.32, scaleY: 0.82, scaleZ: 0.55 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const maskPatch = makeMesh(`raccoon_mask_${side}`, maskPatchGeo, matMask, false);
        maskPatch.userData.aoOccluder = false;
        snapToSurface(maskPatch, headMesh, {
            parent: headPivot, azimuthDeg: sgn * 27, elevationDeg: -3, normalOffset: -0.008 * S, rollDeg: -sgn * 10
        });

        const browSpot = makeMesh(`raccoon_brow_${side}`, browSpotGeo, matBelly, false);
        browSpot.userData.aoOccluder = false;
        snapToSurface(browSpot, headMesh, {
            parent: headPivot, azimuthDeg: sgn * 18, elevationDeg: 14, normalOffset: -0.003 * S, rollDeg: sgn * 12
        });

        const cheekTuft = makeMesh(`raccoon_cheek_tuft_${side}`, cheekTuftGeo, matBelly);
        snapToSurface(cheekTuft, headMesh, {
            parent: headPivot, azimuthDeg: sgn * 54, elevationDeg: -16, normalOffset: -0.006 * S, rollDeg: -sgn * 14
        });
    }
    maskPatchGeo.dispose(); browSpotGeo.dispose(); cheekTuftGeo.dispose();

    const rEye = 0.14 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`raccoon_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`raccoon_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`raccoon_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.25, scaleY: 0.86, scaleZ: 0.80 });
    const noseMesh = makeMesh('raccoon_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.16, scaleY: 0.88, scaleZ: 0.78 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`raccoon_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`raccoon_blush_${side}`, blushGeo, matBlush, false);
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
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const earOuterGeo = makeBeveledExtrude(
        [[-0.038 * S, 0], [0.038 * S, 0], [0.026 * S, 0.088 * S], [-0.026 * S, 0.088 * S]],
        0.024 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.018 * S }
    );
    const earInnerGeo = makeBeveledExtrude(
        [[-0.024 * S, 0.008 * S], [0.024 * S, 0.008 * S], [0.016 * S, 0.068 * S], [-0.016 * S, 0.068 * S]],
        0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.072 * S, 0.068 * S, 0.008 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? -0.34 : 0.16;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.06, -sgn * 0.10, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`raccoon_ear_outer_${side}`, earOuterGeo, matMask);
        earOuter.position.set(0, -0.016 * S, 0);
        const earInner = makeMesh(`raccoon_ear_inner_${side}`, earInnerGeo, matBelly);
        earInner.position.set(0, -0.014 * S, 0.009 * S);
        earOff.add(earOuter, earInner);
    }
    earOuterGeo.dispose(); earInnerGeo.dispose();

    const collarPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarPts.push([
            Math.sin(a) * 0.084 * S,
            0.038 * S - Math.cos(a) * 0.020 * S,
            L.halfL * 0.66 + Math.cos(a) * 0.074 * S
        ]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 16, 8, { closed: true, profile: 'strap' });
    bodyPivot.add(makeMesh('raccoon_neck_collar', collarGeo, matCollar));
    collarGeo.dispose();

    if (L.isBandana) {
        const bibGeo = makeBeveledExtrude(
            [[-0.046 * S, 0.022 * S], [0.046 * S, 0.022 * S], [0.004 * S, -0.056 * S]],
            0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S }
        );
        const bibMesh = makeMesh('raccoon_bandana_bib', bibGeo, matCollar);
        bibMesh.position.set(0.012 * S, 0.008 * S, L.halfL * 0.66 + 0.078 * S);
        bibMesh.rotation.set(0.24, 0.14, -0.12);
        bodyPivot.add(bibMesh);
        bibGeo.dispose();

        const pinGeo = makeLatheProfile([[0, -0.005 * S], [0.014 * S, -0.005 * S], [0.016 * S, 0.003 * S], [0.011 * S, 0.008 * S], [0, 0.008 * S]], 12);
        const pinMesh = makeMesh('raccoon_bandana_charm', pinGeo, matCharmGlow, false);
        pinMesh.rotation.x = Math.PI * 0.5;
        pinMesh.position.set(0.014 * S, 0.004 * S, L.halfL * 0.66 + 0.088 * S);
        bodyPivot.add(pinMesh);
        pinGeo.dispose();
    } else {
        const bellGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        const bellMesh = makeMesh('raccoon_collar_bell', bellGeo, matCharmGlow, false);
        bellMesh.position.set(0.015 * S, 0.004 * S, L.halfL * 0.66 + 0.084 * S);
        bodyPivot.add(bellMesh);
        bellGeo.dispose();
    }

    if (L.hasAccessory) {
        const strapPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const zS = Math.sin(a) * 0.042 * S;
            const sl = torsoSpec.evalAtZ(zS);
            strapPts.push([
                Math.cos(a) * (sl.rx + 0.004 * S),
                sl.cy + Math.sin(a) * (sl.ry + 0.004 * S),
                zS
            ]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.008 * S, 18, 6, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('raccoon_satchel_strap', strapGeo, matLeather));
        strapGeo.dispose();

        const pouchFrame = torsoSpec.evalSurfaceFrameAt(-0.018 * S, -Math.PI * 0.42, 0.012 * S);
        const pouchBodyGeo = makeRoundedBox(0.036 * S, 0.056 * S, 0.068 * S, 0.011 * S, 2, 2.25);
        const pouchMesh = makeMesh('raccoon_satchel_pouch', pouchBodyGeo, matLeather);
        pouchMesh.position.set(pouchFrame.pos[0], pouchFrame.pos[1], pouchFrame.pos[2]);
        pouchMesh.rotation.set(0, 0, 0.18);
        bodyPivot.add(pouchMesh);
        pouchBodyGeo.dispose();

        const flapGeo = makeRoundedBox(0.040 * S, 0.026 * S, 0.072 * S, 0.009 * S, 2, 2.25);
        const flapMesh = makeMesh('raccoon_satchel_flap', flapGeo, matCollar);
        flapMesh.position.set(-0.003 * S, 0.018 * S, 0);
        pouchMesh.add(flapMesh);
        flapGeo.dispose();

        const buckleGeo = makeRoundedBox(0.012 * S, 0.016 * S, 0.018 * S, 0.004 * S, 2, 2.15);
        const buckleMesh = makeMesh('raccoon_satchel_buckle', buckleGeo, matHardware);
        buckleMesh.position.set(-0.018 * S, 0.004 * S, 0);
        pouchMesh.add(buckleMesh);
        buckleGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.064 * S, 0.014 * S, 2, 2.25);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.024 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.55,
                lowerLen: pairLegLen * 0.45,
                rTop: 0.035 * S,
                rJoint: 0.029 * S,
                rEnd: 0.024 * S,
                chubbyFlare: 0.21,
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            const paw = makeMesh(`raccoon_paw_${prefix}${side}`, pawGeo, matMask);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        style: 'terrestrial',
        zAttach: -L.halfL * 0.84,
        length: L.tailLen,
        points: [
            [0, 0, 0],
            [0, 0.038 * S, -0.072 * S],
            [0, 0.095 * S, -0.145 * S],
            [0, 0.138 * S, -0.195 * S]
        ],
        radii: [0.034 * S, 0.052 * S, 0.056 * S, 0.032 * S],
        boneCount: 3,
        bonePrefix: 'tail',
        pivotName: 'tail_pivot',
        name: 'raccoon_tail'
    });

    if (tailRes && tailRes.bones && tailRes.bones.length >= 2) {
        const ringGeoA = makeLatheProfile([
            [0, -0.018 * S], [0.052 * S, -0.018 * S], [0.056 * S, 0], [0.051 * S, 0.018 * S], [0, 0.018 * S]
        ], 14);
        const ringA = makeMesh('raccoon_tail_ring_1', ringGeoA, matMask);
        ringA.rotation.x = Math.PI * 0.32;
        ringA.position.set(0, 0.012 * S, -0.025 * S);
        tailRes.bones[1].add(ringA);
        ringGeoA.dispose();

        const tailTipBone = tailRes.bones[tailRes.bones.length - 1];
        const ringGeoB = makeLatheProfile([
            [0, -0.022 * S], [0.044 * S, -0.022 * S], [0.050 * S, 0], [0.036 * S, 0.022 * S], [0, 0.022 * S]
        ], 14);
        const ringB = makeMesh('raccoon_tail_ring_2', ringGeoB, matMask);
        ringB.rotation.x = Math.PI * 0.28;
        ringB.position.set(0, 0.014 * S, -0.018 * S);
        tailTipBone.add(ringB);
        ringGeoB.dispose();
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.035 * S, L.headLen * 0.52], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_raccoon_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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