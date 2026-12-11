// Asset: woodland_badger | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Quadruped Badger with Iconic Facial Mask, Digging Claws, Synced Morphs & Forager Gear
export const meta = {
    id: 'woodland_badger',
    name: 'Woodland Badger',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['badger', 'woodland', 'forest', 'wildlife', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'european_silver', options: ['european_silver', 'american_tawny', 'honey_midnight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.24, max: 0.33, step: 0.01 },
        gearStyle: { type: 'select', group: 'structure', default: 'bandana_charm', options: ['none', 'bandana_charm', 'forager_pack'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Woodland Badger', values: { colorway: 'european_silver', accentColor: '', bodyLength: 0.28, gearStyle: 'bandana_charm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Badger Cub', values: { colorway: 'european_silver', accentColor: '', bodyLength: 0.24, gearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Forager', values: { colorway: 'american_tawny', accentColor: '', bodyLength: 0.33, gearStyle: 'forager_pack', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Lantern Forager', values: { colorway: 'honey_midnight', accentColor: '#00E5FF', bodyLength: 0.29, gearStyle: 'forager_pack', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wild Honey Badger', values: { colorway: 'honey_midnight', accentColor: '#FF9E2C', bodyLength: 0.30, gearStyle: 'none', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['woodland_red_fox', 'hollow_oak_burrow', 'forest_mushroom_cluster', 'mossy_fallen_log'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, makeSkinnedLimb, makeSkinnedTube,
        makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
        makeSmoothBlob, makeRoundedBox, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['european_silver', 'american_tawny', 'honey_midnight'], 'european_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.33, 0.28);
    const gearStyle = pick(options.gearStyle, ['none', 'bandana_charm', 'forager_pack'], 'bandana_charm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, gearStyle, nightMode, scale: S });

    const PALETTES = {
        european_silver: { coat: '#767D86', mantle: '#B8BFC7', face: '#F5F0E6', dark: '#282C34', bandana: '#C93B4B', leather: '#6B4426', glow: '#FF9E2C' },
        american_tawny: { coat: '#9B7B58', mantle: '#C9B193', face: '#F7EFE2', dark: '#362A24', bandana: '#3B8C5A', leather: '#5A3A22', glow: '#FF9E2C' },
        honey_midnight: { coat: '#252932', mantle: '#D8DFE6', face: '#EAEFF5', dark: '#181B22', bandana: '#2F6FD6', leather: '#4D3322', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.european_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.215 * S,
        craniumW: 0.220 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.104 * S,
        chestRy: 0.094 * S,
        legLen: 0.102 * S,
        hipY: 0.142 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matCoat = makeMat('mat_badger_coat', 'organic_skin', { color: pal.coat, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matMantle = makeMat('mat_badger_mantle', 'organic_skin', { color: pal.mantle, roughness: 0.50, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matFace = makeMat('mat_badger_face', 'organic_skin', { color: pal.face, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.07 });
    const matDarkFur = makeMat('mat_badger_dark', 'organic_skin', { color: pal.dark, roughness: 0.50, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06 });
    const matClaw = makeMat('mat_badger_claw', 'secondary_trim', { color: '#E8DEC8', roughness: 0.36, metalness: 0.04, microKind: 'horn_bone' });
    const matEye = makeMat('mat_badger_eye', 'glass_clear', { color: '#14171E', roughness: 0.07, metalness: 0.12 });
    const matCatchlight = makeMat('mat_badger_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_badger_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTongue = makeMat('mat_badger_tongue', 'organic_skin', { color: '#E87A82', roughness: 0.44, metalness: 0.0 });
    const matBandana = makeMat('mat_badger_bandana', 'cloth_accent', { color: pal.bandana, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_badger_leather', 'wood_natural', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_badger_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.85 });
    const matCharmGlow = makeMat('mat_badger_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.european_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_badger_coat) matByName.mat_badger_coat.color.set(p.coat);
        if (matByName.mat_badger_mantle) matByName.mat_badger_mantle.color.set(p.mantle);
        if (matByName.mat_badger_face) matByName.mat_badger_face.color.set(p.face);
        if (matByName.mat_badger_dark) matByName.mat_badger_dark.color.set(p.dark);
        if (matByName.mat_badger_bandana) matByName.mat_badger_bandana.color.set(p.bandana);
        if (matByName.mat_badger_leather) matByName.mat_badger_leather.color.set(p.leather);
        if (matByName.mat_badger_glow) {
            matByName.mat_badger_glow.color.set(g);
            setDayEmissive(matByName.mat_badger_glow, g, 0.12);
            setNightEmissive(matByName.mat_badger_glow, g, 1.35);
        }
    });

    // Primary Torso & Countershading
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));
    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.00, 0.015 * S, { dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.09 });
    bodyPivot.add(markNamedPart(makeMesh('badger_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    const mantleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.78, L.halfL * 0.72, {
        segZ: 14, segA: 14, spanAngleDeg: 132, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('badger_dorsal_mantle', mantleGeo, matMantle));
    mantleGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.42, L.torsoLen * 0.66, 0.008 * S, 1 / (sMid.rx * 1.04), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('badger_belly_patch', bellyGeo, matDarkFur);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    // Neck, Head & Iconic Badger Facial Mask
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.44, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.055 * S, 0.032 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));
    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.14, faceFlatten: 0.09
    });
    const headMesh = markNamedPart(makeMesh('badger_head', headGeo, matFace));
    headPivot.add(headMesh);
    headGeo.dispose();

    // Twin iconic badger facial mask stripes (snapped flush over eyes toward ears)
    const stripeFrontGeo = makeSmoothBlob(0.025 * S, { wSeg: 10, hSeg: 8, amp: 0, scaleX: 0.78, scaleY: 1.55, scaleZ: 0.18 });
    const stripeMidGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0, scaleX: 0.86, scaleY: 1.65, scaleZ: 0.16 });
    const stripeBackGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.16 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stFront = makeMesh(`badger_stripe_front_${side}`, stripeFrontGeo, matDarkFur, false);
        stFront.userData.aoOccluder = false;
        snapToSurface(stFront, headMesh, { parent: headPivot, azimuthDeg: sgn * 22, elevationDeg: -8, normalOffset: -0.0018 * S, rollDeg: sgn * -14 });

        const stMid = makeMesh(`badger_stripe_mid_${side}`, stripeMidGeo, matDarkFur, false);
        stMid.userData.aoOccluder = false;
        snapToSurface(stMid, headMesh, { parent: headPivot, azimuthDeg: sgn * 30, elevationDeg: 10, normalOffset: -0.0020 * S, rollDeg: sgn * -18 });

        const stBack = makeMesh(`badger_stripe_back_${side}`, stripeBackGeo, matDarkFur, false);
        stBack.userData.aoOccluder = false;
        snapToSurface(stBack, headMesh, { parent: headPivot, azimuthDeg: sgn * 42, elevationDeg: 32, normalOffset: -0.0018 * S, rollDeg: sgn * -22 });
    }
    stripeFrontGeo.dispose(); stripeMidGeo.dispose(); stripeBackGeo.dispose();

    // Kawaii Golden Triangle Facial Features
    const rEye = 0.135 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`badger_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`badger_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`badger_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -2, normalOffset: -rEye * 0.16 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.32, scaleY: 0.84, scaleZ: 0.80 });
    const noseMesh = makeMesh('badger_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -12, normalOffset: 0.0012 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.86, scaleZ: 0.78 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`badger_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matFace);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`badger_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.036 * S, L.headLen * 0.34], {
        role: 'jaw_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    });
    const tongueGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.05, scaleY: 0.45, scaleZ: 1.25 });
    const tongueMesh = makeMesh('badger_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, -0.006 * S, 0.022 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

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

    // Compact Rounded White-Tipped Badger Ears (Asymmetric Tilt)
    const earPts = [[-0.032 * S, 0], [0.032 * S, 0], [0.034 * S, 0.044 * S], [0, 0.068 * S], [-0.034 * S, 0.044 * S]];
    const earGeo = makeBeveledExtrude(earPts, 0.022 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.018 * S });
    const earTipGeo = makeSmoothBlob(0.021 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.32, scaleY: 0.58, scaleZ: 0.72 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.072 * S, 0.068 * S, -0.008 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 18], z: [-22, 22] }
        });
        const tiltZ = side === 'l' ? 0.34 : -0.18;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.06, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`badger_ear_${side}`, earGeo, matDarkFur);
        earMesh.position.set(0, -0.014 * S, 0);
        earOff.add(earMesh);
        const tipMesh = makeMesh(`badger_ear_tip_${side}`, earTipGeo, matFace);
        tipMesh.position.set(0, 0.046 * S, 0.002 * S);
        earOff.add(tipMesh);
    }
    earGeo.dispose(); earTipGeo.dispose();

    // Optional Woodland Bandana Collar, Acorn Charm & Forager Pack (Structure Knob + Hero Asymmetry)
    if (gearStyle === 'bandana_charm' || gearStyle === 'forager_pack') {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.088 * S, 0.036 * S - Math.cos(a) * 0.022 * S, L.halfL * 0.64 + Math.cos(a) * 0.074 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.015 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('badger_bandana_collar', collarGeo, matBandana));
        collarGeo.dispose();

        const bibGeo = makeBeveledExtrude([[-0.048 * S, 0.015 * S], [0.048 * S, 0.015 * S], [0, -0.052 * S]], 0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S });
        const bibMesh = makeMesh('badger_bandana_bib', bibGeo, matBandana);
        bibMesh.position.set(0, 0.004 * S, L.halfL * 0.64 + 0.076 * S);
        bibMesh.rotation.x = 0.24;
        bodyPivot.add(bibMesh);
        bibGeo.dispose();

        const acornGeo = makeLatheProfile([
            [0, -0.020 * S], [0.012 * S, -0.012 * S], [0.017 * S, 0.002 * S],
            [0.015 * S, 0.012 * S], [0, 0.016 * S]
        ], 10);
        const acornCapGeo = makeLatheProfile([
            [0, 0.008 * S], [0.019 * S, 0.010 * S], [0.017 * S, 0.020 * S],
            [0.005 * S, 0.025 * S], [0, 0.028 * S]
        ], 10);
        const acornBody = makeMesh('badger_acorn_charm', acornGeo, matCharmGlow, false);
        acornBody.position.set(0.022 * S, -0.008 * S, L.halfL * 0.64 + 0.090 * S);
        const acornCap = makeMesh('badger_acorn_cap', acornCapGeo, matBrass);
        acornBody.add(acornCap);
        bodyPivot.add(acornBody);
        acornGeo.dispose(); acornCapGeo.dispose();
    }

    if (gearStyle === 'forager_pack') {
        const harnessGeo = makeConformedSaddlePad(torsoSpec, -0.028 * S, 0.028 * S, {
            segZ: 6, segA: 14, spanAngleDeg: 170, thickness: 0.006 * S, clearance: 0.0025 * S
        });
        bodyPivot.add(makeMesh('badger_forager_strap', harnessGeo, matLeather));
        harnessGeo.dispose();

        const pouchGeo = makeRoundedBox(0.042 * S, 0.064 * S, 0.078 * S, 0.012 * S, 2, 2.3);
        const pouchMesh = makeMesh('badger_forager_pouch', pouchGeo, matLeather);
        pouchMesh.position.set(sMid.rx + 0.010 * S, sMid.cy + 0.004 * S, -0.006 * S);
        pouchMesh.rotation.z = -0.14;
        bodyPivot.add(pouchMesh);
        pouchGeo.dispose();

        const flapGeo = makeRoundedBox(0.048 * S, 0.024 * S, 0.082 * S, 0.008 * S, 2, 2.2);
        const flapMesh = makeMesh('badger_pouch_flap', flapGeo, matLeather);
        flapMesh.position.set(0.003 * S, 0.024 * S, 0);
        pouchMesh.add(flapMesh);
        flapGeo.dispose();

        const buckleGeo = makeRoundedBox(0.010 * S, 0.018 * S, 0.022 * S, 0.003 * S, 2, 2.2);
        const buckleMesh = makeMesh('badger_pouch_buckle', buckleGeo, matBrass);
        buckleMesh.position.set(0.022 * S, 0.010 * S, 0);
        pouchMesh.add(buckleMesh);
        buckleGeo.dispose();

        const vialGeo = makeLatheProfile([
            [0, -0.022 * S], [0.012 * S, -0.018 * S], [0.013 * S, 0.006 * S],
            [0.007 * S, 0.016 * S], [0, 0.018 * S]
        ], 10);
        const vialMesh = makeMesh('badger_spore_vial', vialGeo, matCharmGlow, false);
        vialMesh.position.set(0.014 * S, 0.016 * S, 0.046 * S);
        vialMesh.rotation.x = 0.18;
        pouchMesh.add(vialMesh);
        vialGeo.dispose();
    }

    // Short Plump Legs & Sculpted Digging Claws (Per-Pair Grounding to y = 0)
    const pawGeo = makeRoundedBox(0.058 * S, 0.032 * S, 0.068 * S, 0.014 * S, 2, 2.25);
    const clawFrontGeo = makeTaperedTube([[0, 0, 0], [0, -0.004 * S, 0.020 * S], [0, -0.011 * S, 0.032 * S]], [0.0065 * S, 0.0045 * S, 0.0018 * S], 6, 6);
    const clawRearGeo = makeTaperedTube([[0, 0, 0], [0, -0.003 * S, 0.015 * S], [0, -0.008 * S, 0.022 * S]], [0.0055 * S, 0.0038 * S, 0.0016 * S], 6, 6);
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.024 * S);
        legPairLens[prefix] = pairLegLen;
        const clawGeo = prefix === 'f' ? clawFrontGeo : clawRearGeo;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matDarkFur, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: 0.036 * S, rJoint: 0.030 * S, rEnd: 0.025 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`badger_paw_${prefix}${side}`, pawGeo, matDarkFur);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.012 * S);
            leg.lowerBone.add(paw);

            for (const [cIdx, cx] of [-0.016 * S, 0, 0.016 * S].entries()) {
                const claw = makeMesh(`badger_claw_${prefix}${side}_${cIdx}`, clawGeo, matClaw);
                claw.position.set(cx, -0.004 * S, 0.026 * S);
                paw.add(claw);
            }
        }
    }
    pawGeo.dispose(); clawFrontGeo.dispose(); clawRearGeo.dispose();

    // Plush Short Badger Tail with Cream Tip
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);
    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.018 * S, -L.halfL * 0.82], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 30], y: [-38, 38] }
    });
    const tailRes = makeSkinnedTube(
        'badger_tail',
        [[0, 0, 0.025 * S], [0, 0.010 * S, -0.038 * S], [0, 0.024 * S, -0.088 * S]],
        [0.030 * S, 0.034 * S, 0.020 * S],
        matCoat,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 28], y: [-35, 35] } });
    }
    const tailTipGeo = makeSmoothBlob(0.023 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 0.95, scaleZ: 1.25 });
    const tailTip = makeMesh('badger_tail_tip', tailTipGeo, matFace);
    tailTip.position.set(0, 0.002 * S, -0.010 * S);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    // Standard Sockets & Analytical Collider
    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.042 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_badger_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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