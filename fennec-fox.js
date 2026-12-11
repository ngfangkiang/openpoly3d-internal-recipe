// Asset: fennec_fox | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Chibi designer-vinyl fennec fox with oversized articulated ears, facial morphs, bushy skinned tail, and desert scarf/satchel.
export const meta = {
    id: 'fennec_fox',
    name: 'Fennec Fox',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'fennec', 'fox', 'desert', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sahara_cream', options: ['sahara_cream', 'sunset_ochre', 'moonlit_silver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.01 },
        earStyle: { type: 'select', group: 'structure', default: 'tall_fennec', options: ['tall_fennec', 'relaxed_tilt', 'tufted_royal'] },
        hasAccessory: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sahara Fennec', values: { colorway: 'sahara_cream', accentColor: '', bodyLength: 0.26, earStyle: 'tall_fennec', hasAccessory: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dune Kit', values: { colorway: 'sahara_cream', accentColor: '', bodyLength: 0.23, earStyle: 'relaxed_tilt', hasAccessory: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Oasis Guardian', values: { colorway: 'sunset_ochre', accentColor: '', bodyLength: 0.30, earStyle: 'tufted_royal', hasAccessory: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Fennec', values: { colorway: 'moonlit_silver', accentColor: '#00E5FF', bodyLength: 0.27, earStyle: 'tall_fennec', hasAccessory: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Desert Fox', values: { colorway: 'sunset_ochre', accentColor: '#FF9E2C', bodyLength: 0.28, earStyle: 'tufted_royal', hasAccessory: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['desert_oasis_tent', 'cozy_pet_bed', 'sandstone_lantern', 'dune_cactus_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sahara_cream', 'sunset_ochre', 'moonlit_silver'], 'sahara_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const earStyle = pick(options.earStyle, ['tall_fennec', 'relaxed_tilt', 'tufted_royal'], 'tall_fennec');
    const hasAccessory = options.hasAccessory !== undefined ? Boolean(options.hasAccessory) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, earStyle, hasAccessory, nightMode, scale: S });

    const PALETTES = {
        sahara_cream: {
            coat: '#EBC896', dorsal: '#D6A468', belly: '#FFF6E5', innerEar: '#F6B8A8',
            tailTip: '#8E6240', scarf: '#C93B4B', leather: '#6B4226', brass: '#D4A24C', glow: '#FF9E2C'
        },
        sunset_ochre: {
            coat: '#DE9252', dorsal: '#B96A34', belly: '#FDECD6', innerEar: '#F4A696',
            tailTip: '#5C3824', scarf: '#2F6FD6', leather: '#5A3A22', brass: '#E2B454', glow: '#FF9E2C'
        },
        moonlit_silver: {
            coat: '#D9E4EE', dorsal: '#9FB3C8', belly: '#F6FAFF', innerEar: '#E2B8CE',
            tailTip: '#4F6178', scarf: '#3B5C9B', leather: '#464C5C', brass: '#C8D4E2', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sahara_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const earScaleH = earStyle === 'tufted_royal' ? 1.12 : (earStyle === 'relaxed_tilt' ? 0.90 : 1.0);
    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.212 * S,
        craniumW: 0.226 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.092 * S,
        chestRy: 0.090 * S,
        legLen: 0.104 * S,
        hipY: 0.144 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        earH: 0.165 * S * earScaleH,
        earW: 0.056 * S
    });

    const matCoat = makeMat('mat_fennec_coat', 'organic_skin', { color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matDorsal = makeMat('mat_fennec_dorsal', 'organic_skin', { color: pal.dorsal, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.07 });
    const matBelly = makeMat('mat_fennec_belly', 'organic_skin', { color: pal.belly, roughness: 0.49, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.05 });
    const matInnerEar = makeMat('mat_fennec_inner_ear', 'organic_skin', { color: pal.innerEar, roughness: 0.44, metalness: 0.01, aoShadowTint: 'warm_peach', airbrushGradient: 0.04 });
    const matTailTip = makeMat('mat_fennec_tail_tip', 'organic_skin', { color: pal.tailTip, roughness: 0.50, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06 });
    const matEye = makeMat('mat_fennec_eye', 'glass_clear', { color: '#1B1822', roughness: 0.07, metalness: 0.12 });
    const matCatchlight = makeMat('mat_fennec_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_fennec_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matScarf = makeMat('mat_fennec_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_fennec_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_fennec_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86 });
    const matCharm = makeMat('mat_fennec_charm', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.25,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sahara_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fennec_coat) matByName.mat_fennec_coat.color.set(p.coat);
        if (matByName.mat_fennec_dorsal) matByName.mat_fennec_dorsal.color.set(p.dorsal);
        if (matByName.mat_fennec_belly) matByName.mat_fennec_belly.color.set(p.belly);
        if (matByName.mat_fennec_inner_ear) matByName.mat_fennec_inner_ear.color.set(p.innerEar);
        if (matByName.mat_fennec_tail_tip) matByName.mat_fennec_tail_tip.color.set(p.tailTip);
        if (matByName.mat_fennec_scarf) matByName.mat_fennec_scarf.color.set(p.scarf);
        if (matByName.mat_fennec_leather) matByName.mat_fennec_leather.color.set(p.leather);
        if (matByName.mat_fennec_brass) matByName.mat_fennec_brass.color.set(p.brass);
        if (matByName.mat_fennec_charm) {
            matByName.mat_fennec_charm.color.set(g);
            setDayEmissive(matByName.mat_fennec_charm, g, 0.18);
            setNightEmissive(matByName.mat_fennec_charm, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.95, 0.98, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('fennec_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('fennec_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const dorsalGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.56, L.halfL * 0.44, {
        segZ: 10, segA: 12, spanAngleDeg: 84, thickness: 0.0024 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('fennec_dorsal_marking', dorsalGeo, matDorsal));
    dorsalGeo.dispose();

    const chestRuffGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.78 });
    const chestRuff = makeMesh('fennec_chest_ruff', chestRuffGeo, matBelly);
    chestRuff.position.set(0, sFront.cy - 0.006 * S, L.halfL * 0.78);
    bodyPivot.add(chestRuff);
    chestRuffGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.48, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.058 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.14, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('fennec_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.142 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`fennec_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`fennec_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`fennec_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.0135 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.28, scaleY: 0.82, scaleZ: 0.78 });
    const noseMesh = makeMesh('fennec_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.0012 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.86, scaleZ: 0.78 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`fennec_muzzle_${side}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.036 * S, L.headLen * 0.34], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    });
    const tongueGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.05, scaleY: 0.55, scaleZ: 1.18 });
    const tongueMesh = makeMesh('fennec_tongue', tongueGeo, matBlush, false);
    tongueMesh.position.set(0, -0.004 * S, 0.024 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.70, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`fennec_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const browGeo = makeSmoothBlob(0.009 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 1.25, scaleY: 0.80, scaleZ: 0.45 });
    const cheekFluffGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.12, scaleY: 0.78, scaleZ: 0.85 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const brow = makeMesh(`fennec_brow_dot_${side}`, browGeo, matBelly, false);
        brow.userData.aoOccluder = false;
        snapToSurface(brow, headMesh, { parent: headPivot, azimuthDeg: sgn * 22, elevationDeg: 18, normalOffset: -0.0015 * S });

        const fluff = makeMesh(`fennec_cheek_fluff_${side}`, cheekFluffGeo, matBelly);
        snapToSurface(fluff, headMesh, { parent: headPivot, azimuthDeg: sgn * 64, elevationDeg: -14, normalOffset: -0.012 * S });
    }
    browGeo.dispose();
    cheekFluffGeo.dispose();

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

    const earOuterPts = [
        [-L.earW * 0.72, 0],
        [L.earW * 0.72, 0],
        [L.earW * 0.86, L.earH * 0.36],
        [0, L.earH],
        [-L.earW * 0.86, L.earH * 0.36]
    ];
    const earInnerPts = [
        [-L.earW * 0.44, L.earH * 0.12],
        [L.earW * 0.44, L.earH * 0.12],
        [L.earW * 0.52, L.earH * 0.38],
        [0, L.earH * 0.80],
        [-L.earW * 0.52, L.earH * 0.38]
    ];
    const earOuterGeo = makeBeveledExtrude(earOuterPts, 0.022 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.016 * S });
    const earInnerGeo = makeBeveledExtrude(earInnerPts, 0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S });
    const earTuftGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.65 });
    const earTipTuftGeo = makeBeveledExtrude([[-0.014 * S, 0], [0.014 * S, 0], [0, 0.036 * S]], 0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.068 * S, 0.066 * S, 0.004 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 22], z: [-28, 28] }
        }));
        const baseOutRoll = earStyle === 'relaxed_tilt' ? 0.58 : 0.36;
        const asymDelta = side === 'l' ? 0.18 : 0.0;
        const tiltZ = sgn * (baseOutRoll + asymDelta);
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.08, sgn * 0.14, -tiltZ], [0, 0, 0], { isPreview: false });

        const earOuter = makeMesh(`fennec_ear_${side}`, earOuterGeo, matCoat);
        earOuter.position.set(0, -0.020 * S, 0);
        earOff.add(earOuter);

        const earInner = makeMesh(`fennec_ear_inner_${side}`, earInnerGeo, matInnerEar, false);
        earInner.position.set(0, -0.018 * S, 0.009 * S);
        earOff.add(earInner);

        const earTuft = makeMesh(`fennec_ear_tuft_${side}`, earTuftGeo, matBelly);
        earTuft.position.set(-sgn * 0.014 * S, 0.012 * S, 0.014 * S);
        earOff.add(earTuft);

        if (earStyle === 'tufted_royal') {
            const tipTuft = makeMesh(`fennec_ear_tip_tuft_${side}`, earTipTuftGeo, matTailTip);
            tipTuft.position.set(0, L.earH - 0.026 * S, 0);
            earOff.add(tipTuft);
        }
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();
    earTuftGeo.dispose();
    earTipTuftGeo.dispose();

    if (hasAccessory) {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.082 * S,
                0.042 * S - Math.cos(a) * 0.022 * S,
                L.halfL * 0.64 + Math.cos(a) * 0.072 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.015 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('fennec_collar_band', collarGeo, matScarf)));
        collarGeo.dispose();

        const knotGeo = makeRoundedBox(0.030 * S, 0.024 * S, 0.024 * S, 0.009 * S, 2, 2.2);
        const knot = makeMesh('fennec_scarf_knot', knotGeo, matScarf);
        knot.position.set(0.022 * S, 0.016 * S, L.halfL * 0.64 + 0.076 * S);
        knot.rotation.set(0.18, 0.25, -0.12);
        bodyPivot.add(knot);
        knotGeo.dispose();

        const scarfTailGeo = makeBeveledExtrude([[-0.014 * S, 0], [0.014 * S, 0], [0.020 * S, -0.052 * S], [-0.018 * S, -0.048 * S]], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S });
        const scarfTailL = makeMesh('fennec_scarf_tail_l', scarfTailGeo, matScarf);
        scarfTailL.position.set(0.030 * S, 0.010 * S, L.halfL * 0.64 + 0.082 * S);
        scarfTailL.rotation.set(0.22, 0.35, 0.28);
        bodyPivot.add(scarfTailL);

        const scarfTailR = makeMesh('fennec_scarf_tail_r', scarfTailGeo, matScarf);
        scarfTailR.position.set(0.012 * S, 0.008 * S, L.halfL * 0.64 + 0.080 * S);
        scarfTailR.rotation.set(0.18, 0.15, -0.22);
        bodyPivot.add(scarfTailR);
        scarfTailGeo.dispose();

        const rCharm = 0.016 * S;
        const ringGeo = new THREE.TorusGeometry(rCharm, 0.0035 * S, 8, 14);
        const charmRing = makeMesh('fennec_charm_ring', ringGeo, matBrass, false);
        charmRing.position.set(-0.006 * S, 0.002 * S, L.halfL * 0.64 + 0.084 * S);
        charmRing.rotation.x = 0.20;
        bodyPivot.add(charmRing);
        ringGeo.dispose();

        const gemGeo = new THREE.OctahedronGeometry(rCharm * 0.72, 1);
        const charmGem = makeMesh('fennec_charm_gem', gemGeo, matCharm, false);
        charmGem.position.set(-0.006 * S, 0.002 * S, L.halfL * 0.64 + 0.086 * S);
        bodyPivot.add(charmGem);
        gemGeo.dispose();

        const strapPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            const p = torsoSpec.evalSurfaceAt(-L.halfL * 0.10, a, 0.004 * S);
            strapPts.push(p);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.007 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('fennec_satchel_strap', strapGeo, matLeather));
        strapGeo.dispose();

        const pouchFrame = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.12, -Math.PI * 0.48, 0.014 * S);
        const pouchGrp = new THREE.Group();
        pouchGrp.name = 'fennec_satchel_group';
        pouchGrp.position.set(pouchFrame.pos[0], pouchFrame.pos[1], pouchFrame.pos[2]);
        pouchGrp.rotation.set(0.04, 0.06, -0.18);
        bodyPivot.add(pouchGrp);

        const pouchBodyGeo = makeRoundedBox(0.032 * S, 0.048 * S, 0.054 * S, 0.008 * S, 2, 2.2);
        pouchGrp.add(makeMesh('fennec_satchel_body', pouchBodyGeo, matLeather));
        pouchBodyGeo.dispose();

        const pouchFlapGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.056 * S, 0.007 * S, 2, 2.2);
        const pouchFlap = makeMesh('fennec_satchel_flap', pouchFlapGeo, matLeather);
        pouchFlap.position.set(-0.002 * S, 0.015 * S, 0);
        pouchGrp.add(pouchFlap);
        pouchFlapGeo.dispose();

        const claspGeo = makeRoundedBox(0.010 * S, 0.014 * S, 0.016 * S, 0.003 * S, 2, 2.0);
        const pouchClasp = makeMesh('fennec_satchel_clasp', claspGeo, matBrass, false);
        pouchClasp.position.set(-0.018 * S, 0.004 * S, 0);
        pouchGrp.add(pouchClasp);
        claspGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.052 * S, 0.030 * S, 0.060 * S, 0.013 * S, 2, 2.25);
    const toeGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.88 });
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.022 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.55,
                lowerLen: pairLegLen * 0.45,
                rTop: 0.032 * S,
                rJoint: 0.026 * S,
                rEnd: 0.022 * S,
                chubbyFlare: 0.20,
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`fennec_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            const toeBump = makeMesh(`fennec_paw_toe_${prefix}${side}`, toeGeo, matCoat);
            toeBump.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.011 * S, leg.endLocalPos[2] + 0.034 * S);
            leg.lowerBone.add(toeBump);
        }
    }
    pawGeo.dispose();
    toeGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.024 * S, -L.halfL * 0.82], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    }));
    const tailPts = [
        [0, 0, 0.028 * S],
        [0, 0.024 * S, -0.058 * S],
        [0, 0.088 * S, -0.112 * S],
        [0, 0.142 * S, -0.086 * S]
    ];
    const tailRadii = [0.026 * S, 0.044 * S, 0.050 * S, 0.028 * S];
    const tailRes = makeSkinnedTube('fennec_tail', tailPts, tailRadii, matCoat, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 18, radialSeg: 10
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 30], y: [-42, 42] }
        });
    }

    const tailTipGeo = makeSmoothBlob(0.029 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.92, scaleY: 1.24, scaleZ: 0.92 });
    const tailTipMesh = makeMesh('fennec_tail_tip', tailTipGeo, matTailTip);
    tailTipMesh.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1] + 0.004 * S, tailRes.tipLocalPos[2] + 0.002 * S);
    tailRes.tipBone.add(tailTipMesh);
    tailTipGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.036 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_fennec_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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