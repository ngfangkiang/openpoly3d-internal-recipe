// Asset: vinyl_platypus | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Vinyl chibi semi-aquatic river platypus with sculpted duckbill, webbed paddle feet, skinned beaver tail & explorer gear.
// Unified quadruped_creature hybrid skeleton with synced facial morphs and 4-view polish.

export const meta = {
    id: 'vinyl_platypus',
    name: 'Vinyl River Platypus',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.38, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs', 'semi_aquatic'],
    sceneTags: ['pet', 'platypus', 'aquatic', 'river', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'river_cocoa', options: ['river_cocoa', 'teal_agent', 'billabong_mist'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.24, max: 0.33, step: 0.01 },
        billSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        accessoryStyle: { type: 'select', group: 'structure', default: 'bandana_charm', options: ['bandana_charm', 'explorer_hat', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'River Platypus', values: { colorway: 'river_cocoa', accentColor: '', bodyLength: 0.28, billSize: 1.0, accessoryStyle: 'bandana_charm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Puggle Hatchling', values: { colorway: 'river_cocoa', accentColor: '', bodyLength: 0.24, billSize: 0.85, accessoryStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Paddle-Loaf', values: { colorway: 'billabong_mist', accentColor: '', bodyLength: 0.33, billSize: 1.15, accessoryStyle: 'explorer_hat', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bio-Glow Platypus', values: { colorway: 'teal_agent', accentColor: '#00E5FF', bodyLength: 0.29, billSize: 1.05, accessoryStyle: 'bandana_charm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Agent Platy', values: { colorway: 'teal_agent', accentColor: '#FF9E2C', bodyLength: 0.27, billSize: 1.1, accessoryStyle: 'explorer_hat', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['river_pebble_nest', 'cozy_wooden_dock', 'lily_pad_cluster', 'wooden_fish_bucket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeBonePivot,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, makeLoftSurface, makeSkinnedLimb, makeSkinnedTube,
        makeBeveledExtrude, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
        makeRoundedBox, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['river_cocoa', 'teal_agent', 'billabong_mist'], 'river_cocoa');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.33, 0.28);
    const billSize = clamp(options.billSize, 0.85, 1.2, 1.0);
    const accessoryStyle = pick(options.accessoryStyle, ['bandana_charm', 'explorer_hat', 'none'], 'bandana_charm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, billSize, accessoryStyle, nightMode, scale: S });

    const PALETTES = {
        river_cocoa: {
            coat: '#6E472D', mantle: '#543521', belly: '#EAD8BD', bill: '#4A525E',
            tail: '#4D3C33', cloth: '#C94A38', hat: '#5A3A22', hatBand: '#2E333B',
            hardware: '#D4A24C', glow: '#FF9E2C'
        },
        teal_agent: {
            coat: '#2C8C8E', mantle: '#206E72', belly: '#DCF2EE', bill: '#E68A2E',
            tail: '#C97828', cloth: '#C93B4B', hat: '#5A3A22', hatBand: '#23272E',
            hardware: '#D4A24C', glow: '#00E5FF'
        },
        billabong_mist: {
            coat: '#987A5C', mantle: '#785D43', belly: '#FFF4E0', bill: '#536073',
            tail: '#5E5148', cloth: '#3B8C5A', hat: '#6B4E32', hatBand: '#C94A38',
            hardware: '#E6B84C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.river_cocoa;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.185 * S,
        headLen: 0.195 * S,
        craniumW: 0.215 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.102 * S,
        chestRy: 0.086 * S,
        legLen: 0.088 * S,
        hipY: 0.128 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        billLen: 0.105 * billSize * S,
        billW: 0.092 * billSize * S,
        billH: 0.030 * billSize * S,
        tailLen: 0.22 * S,
        tailHalfW: 0.068 * S
    });

    const matCoat = makeMat('mat_platy_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matMantle = makeMat('mat_platy_mantle', 'organic_skin', {
        color: pal.mantle, roughness: 0.50, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matBelly = makeMat('mat_platy_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matBill = makeMat('mat_platy_bill', 'organic_skin', {
        color: pal.bill, roughness: 0.36, metalness: 0.04, microKind: 'rubber', aoShadowTint: 'plum_vinyl'
    });
    const matTail = makeMat('mat_platy_tail', 'secondary_trim', {
        color: pal.tail, roughness: 0.62, metalness: 0.02, microKind: 'leather'
    });
    const matEye = makeMat('mat_platy_eye', 'glass_clear', {
        color: '#181B22', roughness: 0.07, metalness: 0.10
    });
    const matCatchlight = makeMat('mat_platy_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_platy_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matTongue = makeMat('mat_platy_tongue', 'organic_skin', {
        color: '#F07884', roughness: 0.38, metalness: 0.02
    });
    const matClaw = makeMat('mat_platy_claw', 'secondary_trim', {
        color: '#DFCFAF', roughness: 0.42, metalness: 0.04, microKind: 'horn_bone'
    });
    const matCloth = makeMat('mat_platy_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHat = makeMat('mat_platy_hat', 'cloth_accent', {
        color: pal.hat, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matHatBand = makeMat('mat_platy_hatband', 'cloth_accent', {
        color: pal.hatBand, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matHardware = makeMat('mat_platy_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_platy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.river_cocoa;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_platy_coat) matByName.mat_platy_coat.color.set(p.coat);
        if (matByName.mat_platy_mantle) matByName.mat_platy_mantle.color.set(p.mantle);
        if (matByName.mat_platy_belly) matByName.mat_platy_belly.color.set(p.belly);
        if (matByName.mat_platy_bill) matByName.mat_platy_bill.color.set(p.bill);
        if (matByName.mat_platy_tail) matByName.mat_platy_tail.color.set(p.tail);
        if (matByName.mat_platy_cloth) matByName.mat_platy_cloth.color.set(p.cloth);
        if (matByName.mat_platy_hat) matByName.mat_platy_hat.color.set(p.hat);
        if (matByName.mat_platy_hatband) matByName.mat_platy_hatband.color.set(p.hatBand);
        if (matByName.mat_platy_hardware) matByName.mat_platy_hardware.color.set(p.hardware);
        if (matByName.mat_platy_glow) {
            matByName.mat_platy_glow.color.set(g);
            setDayEmissive(matByName.mat_platy_glow, g, 0.18);
            setNightEmissive(matByName.mat_platy_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.02, 0.012 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.12
    });
    bodyPivot.add(markNamedPart(makeMesh('platypus_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.42, L.torsoLen * 0.66, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('platypus_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const mantleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.62, L.halfL * 0.52, {
        segZ: 10, segA: 12, spanAngleDeg: 86, thickness: 0.0025 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('platypus_dorsal_mantle', mantleGeo, matMantle));
    mantleGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.40, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-32, 32], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.048 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-42, 42], z: [-18, 18] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.06, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('platypus_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const billZ0 = L.headLen * 0.28;
    const upperBillGeo = makeLoftSurface(
        [
            [0, -0.014 * S, billZ0],
            [0, -0.017 * S, billZ0 + L.billLen * 0.35],
            [0, -0.024 * S, billZ0 + L.billLen * 0.74],
            [0, -0.029 * S, billZ0 + L.billLen]
        ],
        [
            { t: 0.0, profile: 'd_trim', scaleX: L.billH * 0.78, scaleY: L.billW * 0.42 },
            { t: 0.35, profile: 'd_trim', scaleX: L.billH * 0.62, scaleY: L.billW * 0.50 },
            { t: 0.76, profile: 'd_trim', scaleX: L.billH * 0.52, scaleY: L.billW * 0.54 },
            { t: 1.0, profile: 'd_trim', scaleX: L.billH * 0.22, scaleY: L.billW * 0.34 }
        ],
        { tubularSeg: 14, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true }
    );
    headPivot.add(markNamedPart(makeMesh('platypus_bill_upper', upperBillGeo, matBill)));
    upperBillGeo.dispose();

    const shieldGeo = makeBeveledExtrude(
        [
            [-L.billW * 0.44, -0.008 * S],
            [L.billW * 0.44, -0.008 * S],
            [L.billW * 0.32, 0.024 * S],
            [0, 0.032 * S],
            [-L.billW * 0.32, 0.024 * S]
        ],
        0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S }
    );
    const billShield = makeMesh('platypus_bill_shield', shieldGeo, matBill);
    billShield.position.set(0, -0.002 * S, billZ0 + 0.010 * S);
    billShield.rotation.x = -0.32;
    headPivot.add(billShield);
    shieldGeo.dispose();

    const nostrilGeo = makeSmoothBlob(0.0052 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.85, scaleY: 0.45, scaleZ: 1.35 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nostril = makeMesh(`platypus_nostril_${side}`, nostrilGeo, matEye, false);
        nostril.position.set(sgn * L.billW * 0.14, -0.013 * S, billZ0 + L.billLen * 0.66);
        nostril.rotation.set(0.14, sgn * 0.15, 0);
        headPivot.add(nostril);
    }
    nostrilGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.026 * S, billZ0 + 0.008 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const lowerBillGeo = makeLoftSurface(
        [
            [0, 0, 0],
            [0, -0.004 * S, L.billLen * 0.46],
            [0, -0.006 * S, L.billLen * 0.86]
        ],
        [
            { t: 0.0, profile: 'd_trim', scaleX: L.billH * 0.34, scaleY: L.billW * 0.36 },
            { t: 0.5, profile: 'd_trim', scaleX: L.billH * 0.28, scaleY: L.billW * 0.42 },
            { t: 1.0, profile: 'd_trim', scaleX: L.billH * 0.14, scaleY: L.billW * 0.26 }
        ],
        { tubularSeg: 10, radialSeg: 10, normalHint: [0, -1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true }
    );
    jawPivot.add(makeMesh('platypus_bill_lower', lowerBillGeo, matBill));
    lowerBillGeo.dispose();

    const tongueGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.25, scaleY: 0.38, scaleZ: 1.65 });
    const tongueMesh = makeMesh('platypus_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, 0.002 * S, L.billLen * 0.38);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const rEye = 0.138 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.04, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeSpotGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.32 });
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`platypus_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`platypus_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.22, rEye * 0.26, rEye * 0.42);
        const clB = makeMesh(`platypus_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.22, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 30, elevationDeg: 4, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;

        const eyeSpot = makeMesh(`platypus_eyespot_${side}`, eyeSpotGeo, matBelly, false);
        eyeSpot.userData.aoOccluder = false;
        snapToSurface(eyeSpot, headMesh, { parent: headPivot, azimuthDeg: sgn * 42, elevationDeg: -2, normalOffset: -0.002 * S });
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose(); eyeSpotGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.70, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`platypus_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 45, elevationDeg: -15, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const cheekTuftGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.72, scaleY: 0.85, scaleZ: 1.15 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tuft = makeMesh(`platypus_cheek_tuft_${side}`, cheekTuftGeo, matCoat);
        snapToSurface(tuft, headMesh, { parent: headPivot, azimuthDeg: sgn * 76, elevationDeg: -10, normalOffset: -0.006 * S });
    }
    cheekTuftGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    if (accessoryStyle !== 'explorer_hat') {
        const tuftA = makeTaperedTube([[0, 0, 0], [0.008 * S, 0.022 * S, -0.006 * S], [0.020 * S, 0.032 * S, -0.014 * S]], [0.011 * S, 0.009 * S, 0.003 * S], 8, 6);
        const crownA = makeMesh('platypus_crown_tuft_a', tuftA, matMantle);
        crownA.position.set(0.004 * S, L.craniumH * 0.44, 0.006 * S);
        headPivot.add(crownA);
        tuftA.dispose();

        const tuftB = makeTaperedTube([[0, 0, 0], [-0.008 * S, 0.018 * S, -0.008 * S], [-0.016 * S, 0.024 * S, -0.016 * S]], [0.009 * S, 0.007 * S, 0.0025 * S], 8, 6);
        const crownB = makeMesh('platypus_crown_tuft_b', tuftB, matCoat);
        crownB.position.set(-0.006 * S, L.craniumH * 0.43, -0.004 * S);
        headPivot.add(crownB);
        tuftB.dispose();
    }

    if (accessoryStyle === 'bandana_charm' || accessoryStyle === 'explorer_hat') {
        const neckBandPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            neckBandPts.push([
                Math.sin(a) * 0.088 * S,
                sFront.cy + 0.026 * S - Math.cos(a) * 0.020 * S,
                L.halfL * 0.62 + Math.cos(a) * 0.072 * S
            ]);
        }
        const collarGeo = makeTaperedTube(neckBandPts, 0.014 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('platypus_neckerchief', collarGeo, matCloth));
        collarGeo.dispose();

        const bibGeo = makeBeveledExtrude(
            [[-0.044 * S, 0], [0.044 * S, 0], [0.006 * S, -0.056 * S]],
            0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S }
        );
        const bibMesh = makeMesh('platypus_bandana_bib', bibGeo, matCloth);
        bibMesh.position.set(0.010 * S, sFront.cy + 0.004 * S, L.halfL * 0.62 + 0.074 * S);
        bibMesh.rotation.set(-0.26, 0.14, 0.08);
        bodyPivot.add(bibMesh);
        bibGeo.dispose();

        const knotTailGeo = makeBeveledExtrude(
            [[-0.010 * S, 0], [0.010 * S, 0], [0.014 * S, -0.042 * S], [-0.014 * S, -0.042 * S]],
            0.008 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.004 * S }
        );
        for (const [idx, sgn] of [-1, 1].entries()) {
            const tailM = makeMesh(`platypus_bandana_knot_${idx}`, knotTailGeo, matCloth);
            tailM.position.set(sgn * 0.014 * S - 0.012 * S, sFront.cy + 0.044 * S, L.halfL * 0.62 - 0.072 * S);
            tailM.rotation.set(0.42, sgn * 0.25, sgn * 0.34);
            bodyPivot.add(tailM);
        }
        knotTailGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.012 * S, 0.0032 * S, 8, 14);
        const charmRing = makeMesh('platypus_charm_ring', ringGeo, matHardware);
        charmRing.position.set(-0.022 * S, sFront.cy - 0.004 * S, L.halfL * 0.62 + 0.079 * S);
        charmRing.rotation.y = -0.24;
        bodyPivot.add(charmRing);
        ringGeo.dispose();

        const rCharm = 0.016 * S;
        const charmGeo = makeSmoothBlob(rCharm, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.0, scaleY: 1.12, scaleZ: 0.68 });
        const charmMesh = makeMesh('platypus_glow_charm', charmGeo, matGlow, false);
        charmMesh.position.set(-0.022 * S, sFront.cy - 0.022 * S, L.halfL * 0.62 + 0.082 * S);
        charmMesh.rotation.y = -0.24;
        bodyPivot.add(charmMesh);
        charmGeo.dispose();
    }

    if (accessoryStyle === 'explorer_hat') {
        const hatGroup = makeGroup('platypus_explorer_hat');
        hatGroup.position.set(0.008 * S, L.craniumH * 0.43, -0.004 * S);
        hatGroup.rotation.set(-0.08, 0.12, -0.16);
        headPivot.add(hatGroup);

        const brimGeo = makeLatheProfile(
            [
                [0, 0],
                [0.082 * S, 0.002 * S],
                [0.106 * S, 0.010 * S],
                [0.108 * S, 0.017 * S],
                [0.080 * S, 0.013 * S],
                [0, 0.012 * S]
            ],
            20, [1.0, 1.0, 1.12]
        );
        hatGroup.add(makeMesh('platypus_hat_brim', brimGeo, matHat));
        brimGeo.dispose();

        const crownGeo = makeRoundedBox(0.118 * S, 0.068 * S, 0.132 * S, 0.022 * S, { segments: 3, smoothness: 2.35, taper: 0.80 });
        const crownMesh = makeMesh('platypus_hat_crown', crownGeo, matHat);
        crownMesh.position.set(0, 0.038 * S, 0);
        hatGroup.add(crownMesh);
        crownGeo.dispose();

        const bandGeo = makeRoundedBox(0.124 * S, 0.018 * S, 0.138 * S, 0.008 * S, { segments: 2, smoothness: 2.2, taper: 0.96 });
        const bandMesh = makeMesh('platypus_hat_band', bandGeo, matHatBand);
        bandMesh.position.set(0, 0.020 * S, 0);
        hatGroup.add(bandMesh);
        bandGeo.dispose();

        const buckleGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.024 * S, 0.003 * S, 2, 2.2);
        const buckleMesh = makeMesh('platypus_hat_buckle', buckleGeo, matHardware);
        buckleMesh.position.set(0.059 * S, 0.020 * S, 0.022 * S);
        hatGroup.add(buckleMesh);
        buckleGeo.dispose();

        const pinGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        const pinMesh = makeMesh('platypus_hat_pin', pinGeo, matGlow, false);
        pinMesh.position.set(0.064 * S, 0.020 * S, 0.022 * S);
        hatGroup.add(pinMesh);
        pinGeo.dispose();
    }

    const webFootGeo = makeBeveledExtrude(
        [
            [-0.024 * S, -0.020 * S],
            [0.024 * S, -0.020 * S],
            [0.044 * S, 0.028 * S],
            [0.022 * S, 0.042 * S],
            [0, 0.036 * S],
            [-0.022 * S, 0.042 * S],
            [-0.044 * S, 0.028 * S]
        ],
        0.015 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.008 * S }
    );
    const toeGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.85, scaleY: 0.72, scaleZ: 1.55 });
    const spurGeo = makeTaperedTube([[0, 0, 0], [0, -0.005 * S, -0.012 * S]], [0.005 * S, 0.002 * S], 6, 6);

    const legPairLens = { f: L.legLen, r: L.legLen };
    const footClearY = 0.016 * S;
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.36;
        const pairLegLen = Math.max(0.046 * S, L.hipY + originY - footClearY);
        legPairLens[prefix] = pairLegLen;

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
                origin: [sgn * (sLeg.rx * 0.68), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const footGroup = makeGroup(`platypus_foot_grp_${prefix}${side}`);
            footGroup.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.014 * S);
            footGroup.rotation.y = sgn * (prefix === 'f' ? 0.24 : 0.34);
            leg.lowerBone.add(footGroup);

            const webMesh = makeMesh(`platypus_foot_${prefix}${side}`, webFootGeo, matBill);
            footGroup.add(webMesh);

            for (const [tIdx, tAng] of [-0.36, 0, 0.36].entries()) {
                const toe = makeMesh(`platypus_claw_${prefix}${side}_${tIdx}`, toeGeo, matClaw);
                toe.position.set(Math.sin(tAng) * 0.032 * S, 0.002 * S, 0.028 * S + Math.cos(tAng) * 0.012 * S);
                toe.rotation.y = tAng;
                footGroup.add(toe);
            }

            if (prefix === 'r') {
                const spur = makeMesh(`platypus_spur_${side}`, spurGeo, matClaw);
                spur.position.set(-sgn * 0.018 * S, 0.010 * S, -0.012 * S);
                spur.rotation.y = -sgn * 0.45;
                footGroup.add(spur);
            }
        }
    }
    webFootGeo.dispose(); toeGeo.dispose(); spurGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy - 0.004 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 28], y: [-40, 40] }
    }));
    const tailRes = makeSkinnedTube(
        'platypus_tail',
        [
            [0, 0.006 * S, 0.024 * S],
            [0, -0.004 * S, -L.tailLen * 0.34],
            [0, -0.018 * S, -L.tailLen * 0.72],
            [0, -0.024 * S, -L.tailLen]
        ],
        [0.044 * S, L.tailHalfW * 0.96, L.tailHalfW, 0.042 * S],
        matTail,
        {
            boneCount: 3, bonePrefix: 'tail', parent: tailPivot,
            profile: 'round', aspect: 0.34, normalHint: [0, 1, 0], tubularSeg: 16, radialSeg: 14
        }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-35, 35] } });
    }

    const ridgeGeo = makeRoundedBox(L.tailHalfW * 1.18, 0.007 * S, 0.014 * S, 0.003 * S, 2, 2.1);
    for (const [rIdx, boneIdx] of [0, 1, 2].entries()) {
        const hostBone = tailRes.bones[Math.min(boneIdx, tailRes.bones.length - 1)];
        const ridge = makeMesh(`platypus_tail_ridge_${rIdx}`, ridgeGeo, matMantle);
        ridge.position.set(0, 0.018 * S - rIdx * 0.002 * S, -0.022 * S);
        ridge.scale.set(1.0 - rIdx * 0.14, 1.0, 1.0);
        hostBone.add(ridge);
    }
    ridgeGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.50, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, L.billLen * 0.85], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('back_mount', bodyPivot, [0, sMid.topY, 0], [0, Math.PI, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_platypus_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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