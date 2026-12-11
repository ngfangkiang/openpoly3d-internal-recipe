// Asset: sunny_mochi_duckling | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02a_pet_companion) | Rig: quadruped_creature (biped avian)
// Proportions: vinyl_chibi mochi duckling with articulated wings, bill jaw, webbed feet & facial morphs

export const meta = {
    id: 'sunny_mochi_duckling',
    name: 'Sunny Mochi Duckling',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'duckling', 'bird', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunny_yellow', options: ['sunny_yellow', 'mallard_mint', 'sakura_peach'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.21, max: 0.28, step: 0.01 },
        headwearStyle: { type: 'select', group: 'structure', default: 'tuft_only', options: ['tuft_only', 'sailor_cap', 'leaf_hat'] },
        hasNeckerchief: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunny Duckling', values: { colorway: 'sunny_yellow', accentColor: '', bodyLength: 0.24, headwearStyle: 'tuft_only', hasNeckerchief: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Hatchling', values: { colorway: 'sunny_yellow', accentColor: '', bodyLength: 0.21, headwearStyle: 'tuft_only', hasNeckerchief: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Captain Plump', values: { colorway: 'mallard_mint', accentColor: '#FF9E2C', bodyLength: 0.28, headwearStyle: 'sailor_cap', hasNeckerchief: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Pond Firefly', values: { colorway: 'mallard_mint', accentColor: '#00E5FF', bodyLength: 0.25, headwearStyle: 'leaf_hat', hasNeckerchief: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sakura Leafie', values: { colorway: 'sakura_peach', accentColor: '#FF3B6B', bodyLength: 0.26, headwearStyle: 'leaf_hat', hasNeckerchief: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wooden_pond_dock', 'lilypad_water_cluster', 'cozy_woven_nest', 'golden_mochi_shiba'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunny_yellow', 'mallard_mint', 'sakura_peach'], 'sunny_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.21, 0.28, 0.24);
    const headwearStyle = pick(options.headwearStyle, ['tuft_only', 'sailor_cap', 'leaf_hat'], 'tuft_only');
    const hasNeckerchief = options.hasNeckerchief !== undefined ? Boolean(options.hasNeckerchief) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, headwearStyle, hasNeckerchief, nightMode, scale: S });

    const PALETTES = {
        sunny_yellow: { down: '#FFD54F', belly: '#FFF6D6', marking: '#F5B82E', bill: '#FF8A2B', scarf: '#2F6FD6', hat: '#EEF5FB', hatTrim: '#2F6FD6', charm: '#E6B84C', glow: '#FF9E2C' },
        mallard_mint: { down: '#8ED8B8', belly: '#F4FBF7', marking: '#4AA886', bill: '#F29D35', scarf: '#C93B4B', hat: '#FFF6E5', hatTrim: '#1F3B6E', charm: '#D4A24C', glow: '#00E5FF' },
        sakura_peach: { down: '#FFC2C7', belly: '#FFF4F5', marking: '#F299A5', bill: '#FF944D', scarf: '#3B8C5A', hat: '#FFF6E5', hatTrim: '#C93B4B', charm: '#F2B83B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.sunny_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.198 * S,
        craniumW: 0.220 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.098 * S,
        chestRy: 0.094 * S,
        hipY: 0.138 * S,
        legZ: -bodyLength * 0.06 * S,
        wingZ: bodyLength * 0.12 * S,
        footSoleDrop: 0.018 * S
    });

    const matDown = makeMat('mat_duck_down', 'organic_skin', { color: pal.down, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_duck_belly', 'organic_skin', { color: pal.belly, roughness: 0.50, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matMarking = makeMat('mat_duck_marking', 'organic_skin', { color: pal.marking, roughness: 0.50, metalness: 0.02, aoShadowTint: 'warm_peach' });
    const matBill = makeMat('mat_duck_bill', 'organic_skin', { color: pal.bill, roughness: 0.34, metalness: 0.04, aoShadowTint: 'warm_peach' });
    const matEye = makeMat('mat_duck_eye', 'glass_clear', { color: '#1A1D24', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_duck_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_duck_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTongue = makeMat('mat_duck_tongue', 'organic_skin', { color: '#F07080', roughness: 0.36, metalness: 0.02 });
    const matScarf = makeMat('mat_duck_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold' });
    const matHat = makeMat('mat_duck_hat', 'cloth_accent', { color: pal.hat, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
    const matHatTrim = makeMat('mat_duck_hat_trim', 'cloth_accent', { color: pal.hatTrim, roughness: 0.70, metalness: 0.03, microKind: 'cloth_fold' });
    const matLeaf = makeMat('mat_duck_leaf', 'secondary_trim', { color: '#56A846', roughness: 0.56, metalness: 0.02 });
    const matDew = makeMat('mat_duck_dew', 'glass_clear', { color: '#B8EEFF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.78, depthWrite: false });
    const matCharm = makeMat('mat_duck_charm', 'emissive_core', {
        color: pal.charm, roughness: 0.22, metalness: 0.52,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunny_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_duck_down) matByName.mat_duck_down.color.set(p.down);
        if (matByName.mat_duck_belly) matByName.mat_duck_belly.color.set(p.belly);
        if (matByName.mat_duck_marking) matByName.mat_duck_marking.color.set(p.marking);
        if (matByName.mat_duck_bill) matByName.mat_duck_bill.color.set(p.bill);
        if (matByName.mat_duck_scarf) matByName.mat_duck_scarf.color.set(p.scarf);
        if (matByName.mat_duck_hat) matByName.mat_duck_hat.color.set(p.hat);
        if (matByName.mat_duck_hat_trim) matByName.mat_duck_hat_trim.color.set(p.hatTrim);
        if (matByName.mat_duck_charm) {
            matByName.mat_duck_charm.color.set(p.charm);
            setDayEmissive(matByName.mat_duck_charm, g, 0.15);
            setNightEmissive(matByName.mat_duck_charm, g, 1.35);
        }
    });

    // Root body pivot & plump loaf torso
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-18, 18] }
    }));
    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.00, 0.015 * S, { dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08 });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('duck_torso', torsoGeo, matDown)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.80);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    // Ventral countershading belly & soft chest fluff
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.62, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('duck_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0.006 * S);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const chestFluffGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.25, scaleY: 1.05, scaleZ: 0.65 });
    const chestFluff = makeMesh('duck_chest_fluff', chestFluffGeo, matBelly);
    chestFluff.position.set(0, sFront.cy - 0.008 * S, L.halfL * 0.72);
    bodyPivot.add(chestFluff);
    chestFluffGeo.dispose();

    // Flush dorsal down-feather saddle marking for back_34 & top_down polish
    const backMarkGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.54, L.halfL * 0.36, { thickness: 0.0026 * S, clearance: -0.0004 * S, spanAngleDeg: 66 });
    bodyPivot.add(makeMesh('duck_back_marking', backMarkGeo, matMarking));
    backMarkGeo.dispose();

    // Hidden neck overlap -> hero mochi head
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.44, L.halfL * 0.58], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-20, 25], y: [-40, 40], z: [-18, 18] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.068 * S, 0.018 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-25, 25], y: [-48, 48], z: [-22, 22] }
    }));
    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.05, faceFlatten: 0.12
    });
    const headMesh = markNamedPart(makeMesh('duck_head', headGeo, matDown));
    headPivot.add(headMesh);
    headGeo.dispose();

    // Kawaii glossy eyes + dual catchlights snapped onto headMesh
    const rEye = 0.145 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`duck_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`duck_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`duck_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 30, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    // Soft coral cheek blush
    const blushGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`duck_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 44, elevationDeg: -16, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    // Sculpted spatulate upper duck bill + nostrils + articulated lower jaw bill & tongue
    const upperBillGeo = makeSmoothBlob(0.036 * S, { wSeg: 12, hSeg: 8, amp: 0.015, scaleX: 1.28, scaleY: 0.46, scaleZ: 1.48 });
    const upperBill = markNamedPart(makeMesh('duck_bill_upper', upperBillGeo, matBill));
    snapToSurface(upperBill, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -14, normalOffset: 0.012 * S });
    upperBillGeo.dispose();

    const billNailGeo = makeSmoothBlob(0.009 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.05 });
    const billNail = makeMesh('duck_bill_nail', billNailGeo, matBill);
    billNail.position.set(0, -0.001 * S, 0.048 * S);
    upperBill.add(billNail);
    billNailGeo.dispose();

    const nostrilGeo = new THREE.SphereGeometry(0.0038 * S, 6, 6);
    nostrilGeo.scale(0.85, 0.55, 1.35);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nos = makeMesh(`duck_nostril_${side}`, nostrilGeo, matEye, false);
        nos.position.set(sgn * 0.011 * S, 0.012 * S, 0.014 * S);
        upperBill.add(nos);
    }
    nostrilGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.042 * S, 0.072 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const lowerBillGeo = makeSmoothBlob(0.030 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.18, scaleY: 0.36, scaleZ: 1.32 });
    const lowerBill = makeMesh('duck_bill_lower', lowerBillGeo, matBill);
    lowerBill.position.set(0, -0.004 * S, 0.030 * S);
    jawPivot.add(lowerBill);
    lowerBillGeo.dispose();

    const tongueGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.05, scaleY: 0.38, scaleZ: 1.15 });
    const tongue = makeMesh('duck_tongue', tongueGeo, matTongue, false);
    tongue.position.set(0, 0.003 * S, 0.022 * S);
    jawPivot.add(tongue);
    tongueGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: upperBill, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    // Asymmetric fluffy crown down-tuft (always present; tucked neatly if wearing hat)
    const tuftScale = headwearStyle === 'tuft_only' ? 1.0 : 0.72;
    const tuftMainGeo = makeTaperedTube([[0, -0.012 * S, 0], [0.008 * S, 0.026 * S, 0.006 * S], [0.024 * S, 0.044 * S, -0.008 * S]], [0.014 * S * tuftScale, 0.011 * S * tuftScale, 0.003 * S], 8, 8);
    const tuftMain = makeMesh('duck_tuft_main', tuftMainGeo, matDown);
    tuftMain.position.set(0.006 * S, L.craniumH * 0.46, headwearStyle === 'tuft_only' ? 0.004 * S : 0.046 * S);
    headPivot.add(tuftMain);
    tuftMainGeo.dispose();

    const tuftSideGeo = makeTaperedTube([[0, -0.010 * S, 0], [-0.010 * S, 0.018 * S, -0.004 * S], [-0.022 * S, 0.030 * S, -0.012 * S]], [0.011 * S * tuftScale, 0.008 * S * tuftScale, 0.0025 * S], 8, 7);
    const tuftSideL = makeMesh('duck_tuft_side_l', tuftSideGeo, matDown);
    tuftSideL.position.set(0.016 * S, L.craniumH * 0.44, headwearStyle === 'tuft_only' ? -0.006 * S : 0.042 * S);
    tuftSideL.rotation.y = Math.PI * 0.85;
    headPivot.add(tuftSideL);
    const tuftSideR = makeMesh('duck_tuft_side_r', tuftSideGeo, matDown);
    tuftSideR.position.set(-0.010 * S, L.craniumH * 0.44, headwearStyle === 'tuft_only' ? 0.008 * S : 0.044 * S);
    tuftSideR.rotation.y = -0.35;
    headPivot.add(tuftSideR);
    tuftSideGeo.dispose();

    // Optional headwear structure knob: Sailor Cap or Dewdrop Leaf Hat (tilted hero asymmetry)
    if (headwearStyle === 'sailor_cap') {
        const capGroup = new THREE.Group();
        capGroup.name = 'duck_sailor_cap_group';
        capGroup.position.set(0.016 * S, L.craniumH * 0.45, -0.006 * S);
        capGroup.rotation.set(-0.08, 0.06, -0.18);
        headPivot.add(capGroup);

        const capCrownGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.060 * S, 0.016 * S], [0.056 * S, 0.036 * S], [0.038 * S, 0.046 * S], [0, 0.048 * S]], 16);
        const capCrown = makeMesh('duck_cap_crown', capCrownGeo, matHat);
        capCrown.position.set(0, -0.010 * S, 0);
        capGroup.add(capCrown);
        capCrownGeo.dispose();

        const capBandGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.056 * S, 0.014 * S], [0, 0.014 * S]], 16);
        const capBand = makeMesh('duck_cap_band', capBandGeo, matHatTrim);
        capBand.position.set(0, -0.009 * S, 0);
        capGroup.add(capBand);
        capBandGeo.dispose();

        const capBtnGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        const capBtn = makeMesh('duck_cap_button', capBtnGeo, matCharm, false);
        capBtn.position.set(0, 0.039 * S, 0);
        capGroup.add(capBtn);
        capBtnGeo.dispose();

        const ribGeo = makeBeveledExtrude([[-0.007 * S, 0], [0.007 * S, 0], [0.010 * S, -0.050 * S], [0, -0.042 * S], [-0.010 * S, -0.050 * S]], 0.004 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.002 * S });
        for (const sgn of [-1, 1]) {
            const rib = makeMesh(`duck_cap_ribbon_${sgn > 0 ? 'l' : 'r'}`, ribGeo, matHatTrim);
            rib.position.set(sgn * 0.014 * S, 0.002 * S, -0.054 * S);
            rib.rotation.set(0.32, sgn * 0.14, sgn * 0.16);
            capGroup.add(rib);
        }
        ribGeo.dispose();

        const anchorDecalMat = makeCanvasDecal('mat_duck_cap_badge', (ctx, w, h) => {
            ctx.fillStyle = '#1F3B6E';
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#F2C94C';
            ctx.lineWidth = w * 0.08;
            ctx.beginPath();
            ctx.moveTo(w * 0.5, h * 0.24);
            ctx.lineTo(w * 0.5, h * 0.74);
            ctx.moveTo(w * 0.34, h * 0.38);
            ctx.lineTo(w * 0.66, h * 0.38);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.56, w * 0.22, 0.18 * Math.PI, 0.82 * Math.PI);
            ctx.stroke();
        }, { size: 128, clipCircle: true, roughness: 0.35, metalness: 0.18 });
        mountSurfaceDecal('duck_cap_badge', capCrown, anchorDecalMat, [0.022 * S, 0.022 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.006 * S] });
    } else if (headwearStyle === 'leaf_hat') {
        const leafGroup = new THREE.Group();
        leafGroup.name = 'duck_leaf_hat_group';
        leafGroup.position.set(-0.012 * S, L.craniumH * 0.46, -0.004 * S);
        leafGroup.rotation.set(-0.06, -0.10, 0.16);
        headPivot.add(leafGroup);

        const leafGeo = makeCurvedPatch(0.145 * S, 0.135 * S, 0.009 * S, 1 / (0.14 * S), 1 / (0.14 * S), { oval: 0.92, segX: 12, segY: 12 });
        const leafCap = makeMesh('duck_leaf_cap', leafGeo, matLeaf);
        leafCap.rotation.x = -Math.PI * 0.5;
        leafCap.position.set(0, 0.012 * S, 0);
        leafGroup.add(leafCap);
        leafGeo.dispose();

        const stemGeo = makeTaperedTube([[0, 0.006 * S, 0], [0.008 * S, 0.032 * S, -0.006 * S], [0.022 * S, 0.044 * S, -0.014 * S]], [0.007 * S, 0.005 * S, 0.003 * S], 8, 7);
        leafGroup.add(makeMesh('duck_leaf_stem', stemGeo, matLeaf));
        stemGeo.dispose();

        const rDrop = 0.010 * S;
        const dropGeo = new THREE.SphereGeometry(rDrop, 10, 8);
        dropGeo.scale(1.0, 0.72, 1.0);
        const dropA = makeMesh('duck_leaf_dew_a', dropGeo, matDew, false);
        dropA.position.set(0.032 * S, 0.011 * S, 0.024 * S);
        const dropB = makeMesh('duck_leaf_dew_b', dropGeo, matDew, false);
        dropB.scale.setScalar(0.65);
        dropB.position.set(-0.028 * S, 0.011 * S, -0.020 * S);
        leafGroup.add(dropA, dropB);
        dropGeo.dispose();
    }

    // Optional cozy neckerchief + off-center knot & star charm
    if (hasNeckerchief) {
        const scarfPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            scarfPts.push([Math.sin(a) * 0.084 * S, sFront.cy + 0.044 * S - Math.cos(a) * 0.018 * S, L.halfL * 0.54 + Math.cos(a) * 0.076 * S]);
        }
        const scarfGeo = makeTaperedTube(scarfPts, 0.016 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('duck_neckerchief', scarfGeo, matScarf));
        scarfGeo.dispose();

        const knotGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.2, scaleY: 0.9, scaleZ: 0.85 });
        const knot = makeMesh('duck_scarf_knot', knotGeo, matScarf);
        knot.position.set(0.022 * S, sFront.cy + 0.024 * S, L.halfL * 0.54 + 0.080 * S);
        bodyPivot.add(knot);
        knotGeo.dispose();

        const tailScarfGeo = makeBeveledExtrude([[-0.012 * S, 0], [0.012 * S, 0], [0.018 * S, -0.056 * S], [0, -0.064 * S], [-0.018 * S, -0.056 * S]], 0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S });
        const scarfEndL = makeMesh('duck_scarf_end_l', tailScarfGeo, matScarf);
        scarfEndL.position.set(0.028 * S, sFront.cy + 0.018 * S, L.halfL * 0.54 + 0.082 * S);
        scarfEndL.rotation.set(-0.26, 0.12, 0.24);
        const scarfEndR = makeMesh('duck_scarf_end_r', tailScarfGeo, matScarf);
        scarfEndR.position.set(0.014 * S, sFront.cy + 0.016 * S, L.halfL * 0.54 + 0.084 * S);
        scarfEndR.rotation.set(-0.34, -0.10, -0.18);
        bodyPivot.add(scarfEndL, scarfEndR);
        tailScarfGeo.dispose();

        const rCharm = 0.018 * S;
        const charmGeo = new THREE.OctahedronGeometry(rCharm, 1);
        charmGeo.scale(1.0, 1.0, 0.55);
        const charm = makeMesh('duck_scarf_charm', charmGeo, matCharm, false);
        charm.position.set(0.022 * S, sFront.cy + 0.002 * S, L.halfL * 0.54 + 0.094 * S);
        bodyPivot.add(charm);
        charmGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.007 * S, 0.0022 * S, 6, 10);
        const ring = makeMesh('duck_charm_ring', ringGeo, matCharm, false);
        ring.position.set(0.022 * S, sFront.cy + 0.018 * S, L.halfL * 0.54 + 0.092 * S);
        bodyPivot.add(ring);
        ringGeo.dispose();
    }

    // Articulated stubby duckling wings with layered covert scallops (+X=left, -X=right)
    const sWing = torsoSpec.evalAtZ(L.wingZ);
    const wingBaseGeo = makeSmoothBlob(0.056 * S, { wSeg: 12, hSeg: 8, amp: 0.015, scaleX: 0.42, scaleY: 0.72, scaleZ: 1.32 });
    const wingCovertGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.36, scaleY: 0.62, scaleZ: 1.15 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPivot = markNamedPart(makeBonePivot(`wing_${side}_pivot`, bodyPivot, [sgn * (sWing.rx * 0.88), sWing.cy + 0.008 * S, L.wingZ], {
            role: 'wing_flap', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-30, 30], z: side === 'l' ? [-15, 65] : [-65, 15] }
        }));
        const flapRoll = side === 'l' ? 0.24 : -0.18;
        const wingOff = makeBoneOffset(wingPivot, `wing_${side}_off`, [0.06, sgn * -0.14, flapRoll], [0, 0, 0], { isPreview: false });
        const wingMesh = makeMesh(`duck_wing_${side}`, wingBaseGeo, matDown);
        wingMesh.position.set(sgn * 0.012 * S, -0.008 * S, -0.026 * S);
        wingOff.add(wingMesh);

        const covA = makeMesh(`duck_wing_cov1_${side}`, wingCovertGeo, matMarking);
        covA.position.set(sgn * 0.020 * S, -0.014 * S, -0.056 * S);
        covA.rotation.x = 0.14;
        const covB = makeMesh(`duck_wing_cov2_${side}`, wingCovertGeo, matDown);
        covB.position.set(sgn * 0.018 * S, -0.026 * S, -0.044 * S);
        covB.rotation.x = 0.24;
        wingOff.add(covA, covB);
    }
    wingBaseGeo.dispose(); wingCovertGeo.dispose();

    // Short stubby biped legs (leg_rl_pivot / leg_rr_pivot) + sculpted webbed feet flat on y = 0
    const sLeg = torsoSpec.evalAtZ(L.legZ);
    const legOriginY = sLeg.cy - sLeg.ry * 0.36;
    const legLen = Math.max(0.052 * S, L.hipY + legOriginY - L.footSoleDrop);

    const heelGeo = makeRoundedBox(0.042 * S, 0.018 * S, 0.040 * S, 0.008 * S, 2, 2.25);
    const toeGeo = makeRoundedBox(0.016 * S, 0.015 * S, 0.050 * S, 0.006 * S, 2, 2.25);
    const webGeo = makeBeveledExtrude([[-0.018 * S, 0], [0.018 * S, 0], [0.026 * S, 0.042 * S], [0, 0.036 * S], [-0.026 * S, 0.042 * S]], 0.007 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.004 * S });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_r${side}`, matBill, {
            upperLen: legLen * 0.52, lowerLen: legLen * 0.48,
            rTop: 0.024 * S, rJoint: 0.019 * S, rEnd: 0.016 * S, chubbyFlare: 0.14, isLeg: true,
            origin: [sgn * (sLeg.rx * 0.48), legOriginY, L.legZ],
            upperBoneName: `leg_r${side}_pivot`, lowerBoneName: `shin_r${side}_pivot`,
            parent: bodyPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footGroup = new THREE.Group();
        footGroup.name = `duck_foot_${side}_group`;
        footGroup.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.009 * S, leg.endLocalPos[2] + 0.006 * S);
        footGroup.rotation.y = sgn * 0.14;
        leg.lowerBone.add(footGroup);

        const heel = makeMesh(`duck_foot_heel_${side}`, heelGeo, matBill);
        heel.position.set(0, 0, -0.004 * S);
        footGroup.add(heel);

        const toeAngles = [-0.36, 0, 0.36];
        for (let ti = 0; ti < 3; ti++) {
            const ang = toeAngles[ti];
            const toe = makeMesh(`duck_toe_${side}_${ti}`, toeGeo, matBill);
            toe.position.set(Math.sin(ang) * 0.024 * S, -0.001 * S, 0.024 * S);
            toe.rotation.y = ang;
            footGroup.add(toe);
        }

        const webA = makeMesh(`duck_web_${side}_a`, webGeo, matBill);
        webA.position.set(-0.010 * S, -0.004 * S, 0.002 * S);
        webA.rotation.y = -0.18;
        const webB = makeMesh(`duck_web_${side}_b`, webGeo, matBill);
        webB.position.set(0.010 * S, -0.004 * S, 0.002 * S);
        webB.rotation.y = 0.18;
        footGroup.add(webA, webB);
    }
    heelGeo.dispose(); toeGeo.dispose(); webGeo.dispose();

    // Plush upturned duckling tail (skinned 3-bone tube + layered feather tips)
    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.024 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRes = makeSkinnedTube('duck_tail', [[0, 0, 0.012 * S], [0, 0.026 * S, -0.036 * S], [0, 0.056 * S, -0.068 * S]], [0.036 * S, 0.026 * S, 0.012 * S], matDown, { boneCount: 3, bonePrefix: 'tail', parent: tailPivot });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }
    const tailTipGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.72, scaleY: 0.65, scaleZ: 1.45 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tTip = makeMesh(`duck_tail_tip_${side}`, tailTipGeo, matMarking);
        tTip.position.set(sgn * 0.010 * S, 0.004 * S, -0.006 * S);
        tTip.rotation.set(0.42, sgn * 0.28, 0);
        tailRes.tipBone.add(tTip);
    }
    tailTipGeo.dispose();

    // Standard sockets & analytical capsule collider
    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.002 * S, 0.058 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_duck_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(legLen.toFixed(4)),
            frontLegLength: Number(legLen.toFixed(4)),
            rearLegLength: Number(legLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number(Math.abs(L.wingZ - L.legZ).toFixed(4))
        }
    });
}