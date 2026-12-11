// Asset: mochi_pond_frog | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Chibi vinyl pond frog companion with perched eye domes, vocal sac jaw, webbed feet, and lily/crown headgear.

export const meta = {
    id: 'mochi_pond_frog',
    name: 'Mochi Pond Frog',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['frog', 'amphibian', 'pet', 'pond', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pond_emerald', options: ['pond_emerald', 'dart_cobalt', 'sakura_peach'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.25, min: 0.22, max: 0.29, step: 0.01 },
        headgearStyle: { type: 'select', group: 'structure', default: 'lily_cap', options: ['lily_cap', 'crown_mini', 'none'] },
        hasNeckScarf: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pond Frog', values: { colorway: 'pond_emerald', accentColor: '', bodyLength: 0.25, headgearStyle: 'lily_cap', hasNeckScarf: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tadpole Sprout', values: { colorway: 'pond_emerald', accentColor: '', bodyLength: 0.22, headgearStyle: 'none', hasNeckScarf: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Frog Prince', values: { colorway: 'dart_cobalt', accentColor: '#FF9E2C', bodyLength: 0.29, headgearStyle: 'crown_mini', hasNeckScarf: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Firefly Frog', values: { colorway: 'dart_cobalt', accentColor: '#00E5FF', bodyLength: 0.26, headgearStyle: 'lily_cap', hasNeckScarf: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sakura Mochi', values: { colorway: 'sakura_peach', accentColor: '#FF3B6B', bodyLength: 0.27, headgearStyle: 'crown_mini', hasNeckScarf: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pond_lily_pad_stage', 'wooden_garden_bridge', 'firefly_jar_lantern', 'cozy_pet_bed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
        makeSmoothBlob, makeRoundedBox, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pond_emerald', 'dart_cobalt', 'sakura_peach'], 'pond_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.22, 0.29, 0.25);
    const headgearStyle = pick(options.headgearStyle, ['lily_cap', 'crown_mini', 'none'], 'lily_cap');
    const hasNeckScarf = options.hasNeckScarf !== undefined ? Boolean(options.hasNeckScarf) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, headgearStyle, hasNeckScarf, nightMode, scale: S });

    const PALETTES = {
        pond_emerald: { skin: '#4FA84B', belly: '#FFF6E0', spots: '#2D6E3B', iris: '#F4D06F', leaf: '#3A8B49', scarf: '#C93B4B', gold: '#D4A24C', glow: '#9EFF4A' },
        dart_cobalt: { skin: '#2E6FD6', belly: '#E2F1FF', spots: '#1A3B7A', iris: '#FFD15C', leaf: '#2E7D6B', scarf: '#E08A2E', gold: '#E0B24F', glow: '#00E5FF' },
        sakura_peach: { skin: '#F29BB2', belly: '#FFF7F4', spots: '#D96888', iris: '#FFE699', leaf: '#5EA866', scarf: '#3B8C5A', gold: '#E6B85C', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.pond_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.19 * S,
        headLen: 0.20 * S,
        craniumW: 0.24 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.102 * S,
        chestRy: 0.094 * S,
        legLen: 0.095 * S,
        hipY: 0.132 * S,
        frontZ: bodyLength * 0.28 * S,
        rearZ: -bodyLength * 0.29 * S,
        pawDrop: 0.022 * S
    });

    const matSkin = makeMat('mat_frog_skin', 'organic_skin', { color: pal.skin, roughness: 0.42, metalness: 0.04, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_frog_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matSpots = makeMat('mat_frog_spots', 'secondary_trim', { color: pal.spots, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach' });
    const matIris = makeMat('mat_frog_iris', 'organic_skin', { color: pal.iris, roughness: 0.16, metalness: 0.08 });
    const matEye = makeMat('mat_frog_eye', 'glass_clear', { color: '#181C24', roughness: 0.08, metalness: 0.12 });
    const matCatchlight = makeMat('mat_frog_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_frog_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matMouth = makeMat('mat_frog_mouth', 'organic_skin', { color: '#C45368', roughness: 0.56, metalness: 0.0 });
    const matLeaf = makeMat('mat_frog_leaf', 'cloth_accent', { color: pal.leaf, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_frog_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold' });
    const matGold = makeMat('mat_frog_gold', 'metal_hardware', { color: pal.gold, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_frog_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.20,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pond_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_frog_skin) matByName.mat_frog_skin.color.set(p.skin);
        if (matByName.mat_frog_belly) matByName.mat_frog_belly.color.set(p.belly);
        if (matByName.mat_frog_spots) matByName.mat_frog_spots.color.set(p.spots);
        if (matByName.mat_frog_iris) matByName.mat_frog_iris.color.set(p.iris);
        if (matByName.mat_frog_leaf) matByName.mat_frog_leaf.color.set(p.leaf);
        if (matByName.mat_frog_scarf) matByName.mat_frog_scarf.color.set(p.scarf);
        if (matByName.mat_frog_gold) matByName.mat_frog_gold.color.set(p.gold);
        if (matByName.mat_frog_glow) {
            matByName.mat_frog_glow.color.set(g);
            setDayEmissive(matByName.mat_frog_glow, g, 0.18);
            setNightEmissive(matByName.mat_frog_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.00, 0.016 * S, { dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.10 });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('frog_torso', torsoGeo, matSkin)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.82);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.42, L.torsoLen * 0.66, 0.007 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.88 });
    const bellyPatch = makeMesh('frog_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0.004 * S);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const saddleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.54, L.halfL * 0.42, { thickness: 0.0024 * S, clearance: -0.0004 * S, spanAngleDeg: 82 });
    bodyPivot.add(makeMesh('frog_dorsal_saddle', saddleGeo, matSpots));
    saddleGeo.dispose();

    const spotGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.15, scaleY: 0.30, scaleZ: 1.05 });
    const spotCoords = [
        [0, 0.02 * S, 0],
        [-0.036 * S, -0.042 * S, -0.42],
        [0.036 * S, -0.048 * S, 0.42]
    ];
    for (let i = 0; i < spotCoords.length; i++) {
        const [, zVal, ang] = spotCoords[i];
        const sf = torsoSpec.evalSurfaceFrameAt(zVal, ang, -0.0015 * S);
        const sp = makeMesh(`frog_spot_${i + 1}`, spotGeo, matSpots, false);
        sp.position.set(sf.pos[0], sf.pos[1], sf.pos[2]);
        sp.rotation.set(sf.rotLongitudinal[0], sf.rotLongitudinal[1], sf.rotLongitudinal[2]);
        bodyPivot.add(sp);
    }
    spotGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.42, L.halfL * 0.68], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 24], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.052 * S, 0.034 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 24], y: [-45, 45], z: [-18, 18] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.10, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('frog_head', headGeo, matSkin));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rDome = 0.038 * S;
    const rEye = 0.145 * L.craniumH;
    const domeGeo = makeSmoothBlob(rDome, { wSeg: 12, hSeg: 10, amp: 0.02, scaleX: 1.04, scaleY: 1.12, scaleZ: 0.96 });
    const irisGeo = new THREE.SphereGeometry(rEye * 1.12, 12, 10);
    irisGeo.scale(1.0, 1.06, 0.56);
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.92, 1.0, 0.54);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const dome = makeMesh(`frog_eye_dome_${side}`, domeGeo, matSkin);
        dome.position.set(sgn * 0.068 * S, 0.066 * S, 0.038 * S);
        headPivot.add(dome);

        const irisM = makeMesh(`frog_eye_iris_${side}`, irisGeo, matIris, false);
        irisM.userData.aoOccluder = false;
        irisM.userData.aoReceiver = false;
        snapToSurface(irisM, headMesh, { parent: headPivot, azimuthDeg: sgn * 30, elevationDeg: 14, normalOffset: rEye * 0.04 });

        const eyeM = makeMesh(`frog_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`frog_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.44);
        const clB = makeMesh(`frog_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.44);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 30, elevationDeg: 14, normalOffset: rEye * 0.22 });
        eyeMeshes[side] = eyeM;
    }
    domeGeo.dispose(); irisGeo.dispose(); eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const rNostril = 0.0065 * S;
    const nostrilGeo = makeSmoothBlob(rNostril, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.1, scaleY: 0.8, scaleZ: 0.65 });
    const nostrilMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nMesh = makeMesh(`frog_nostril_${side}`, nostrilGeo, matSpots, false);
        snapToSurface(nMesh, headMesh, { parent: headPivot, azimuthDeg: sgn * 10, elevationDeg: -6, normalOffset: 0.0005 * S });
        nostrilMeshes[side] = nMesh;
    }
    nostrilGeo.dispose();

    const blushGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`frog_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 42, elevationDeg: -16, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, 0.036 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 32] }
    }));
    const vocalSacGeo = makeSmoothBlob(0.058 * S, { wSeg: 12, hSeg: 10, amp: 0.02, scaleX: 1.24, scaleY: 0.72, scaleZ: 0.96 });
    const vocalSac = makeMesh('frog_vocal_sac', vocalSacGeo, matBelly);
    vocalSac.position.set(0, -0.018 * S, 0.026 * S);
    jawPivot.add(vocalSac);
    vocalSacGeo.dispose();

    const smilePts = [
        [-0.056 * S, 0.014 * S, 0.056 * S],
        [-0.026 * S, 0.006 * S, 0.072 * S],
        [0, 0.009 * S, 0.076 * S],
        [0.026 * S, 0.006 * S, 0.072 * S],
        [0.056 * S, 0.014 * S, 0.056 * S]
    ];
    const smileGeo = makeTaperedTube(smilePts, [0.003 * S, 0.0045 * S, 0.0045 * S, 0.0045 * S, 0.003 * S], 12, 6, { capEnds: true });
    jawPivot.add(makeMesh('frog_smile', smileGeo, matMouth, false));
    smileGeo.dispose();

    const tongueGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.1, scaleY: 0.42, scaleZ: 1.35 });
    const tongue = makeMesh('frog_tongue', tongueGeo, matMouth, false);
    tongue.position.set(0, 0.002 * S, 0.048 * S);
    jawPivot.add(tongue);
    tongueGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: nostrilMeshes.l, partRole: 'nose' },
            { mesh: nostrilMeshes.r, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    if (headgearStyle === 'lily_cap') {
        const capOff = makeBoneOffset(headPivot, 'lily_cap_off', [-0.08, 0.14, 0.17], [0.008 * S, L.craniumH * 0.44, -0.004 * S], { isPreview: false });
        const leafPts = [];
        for (let i = 0; i <= 14; i++) {
            const a = 0.24 + (i / 14) * (Math.PI * 2 - 0.48);
            const r = (0.084 + Math.sin(a * 3) * 0.005) * S;
            leafPts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        leafPts.push([0, 0]);
        const padGeo = makeBeveledExtrude(leafPts, 0.010 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.008 * S });
        capOff.add(makeMesh('frog_lily_pad', padGeo, matLeaf));
        padGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const ang = (i - 1) * 1.15 + Math.PI * 0.5;
            const vGeo = makeTaperedTube([[0, 0.008 * S, 0], [Math.cos(ang) * 0.068 * S, 0.009 * S, Math.sin(ang) * 0.068 * S]], [0.0038 * S, 0.0018 * S], 6, 6);
            capOff.add(makeMesh(`frog_lily_vein_${i + 1}`, vGeo, matSkin, false));
            vGeo.dispose();
        }
        const dewGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
        const dew = makeMesh('frog_lily_dewdrop', dewGeo, matGlow, false);
        dew.position.set(0.032 * S, 0.019 * S, 0.022 * S);
        capOff.add(dew);
        dewGeo.dispose();
    } else if (headgearStyle === 'crown_mini') {
        const crownOff = makeBoneOffset(headPivot, 'crown_mini_off', [-0.05, 0, -0.15], [-0.006 * S, L.craniumH * 0.42, 0.004 * S], { isPreview: false });
        const bandGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.040 * S, 0.028 * S], [0.034 * S, 0.032 * S], [0, 0.024 * S]], 16);
        crownOff.add(makeMesh('frog_crown_band', bandGeo, matGold));
        bandGeo.dispose();

        const spikeGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.85, scaleY: 1.75, scaleZ: 0.85 });
        for (let i = 0; i < 5; i++) {
            const a = (i / 5) * Math.PI * 2;
            const sp = makeMesh(`frog_crown_spike_${i + 1}`, spikeGeo, matGold);
            sp.position.set(Math.sin(a) * 0.035 * S, 0.036 * S, Math.cos(a) * 0.035 * S);
            crownOff.add(sp);
        }
        spikeGeo.dispose();

        const gemGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
        const gem = makeMesh('frog_crown_gem', gemGeo, matGlow, false);
        gem.position.set(0, 0.018 * S, 0.039 * S);
        crownOff.add(gem);
        gemGeo.dispose();
    }

    if (hasNeckScarf) {
        const scarfPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            scarfPts.push([Math.sin(a) * 0.090 * S, 0.036 * S - Math.cos(a) * 0.022 * S, L.halfL * 0.60 + Math.cos(a) * 0.076 * S]);
        }
        const scarfGeo = makeTaperedTube(scarfPts, 0.016 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('frog_scarf_band', scarfGeo, matScarf));
        scarfGeo.dispose();

        const knotGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.05, scaleY: 0.9, scaleZ: 0.95 });
        const knot = makeMesh('frog_scarf_knot', knotGeo, matScarf);
        knot.position.set(-0.072 * S, 0.022 * S, L.halfL * 0.60 + 0.048 * S);
        bodyPivot.add(knot);
        knotGeo.dispose();

        const tail1Geo = makeTaperedTube([
            [-0.072 * S, 0.022 * S, L.halfL * 0.60 + 0.048 * S],
            [-0.096 * S, -0.008 * S, L.halfL * 0.60 + 0.034 * S],
            [-0.106 * S, -0.042 * S, L.halfL * 0.60 + 0.012 * S]
        ], [0.012 * S, 0.016 * S, 0.018 * S], 10, 6, { profile: 'ribbon', aspect: 0.45, capEnds: true });
        bodyPivot.add(makeMesh('frog_scarf_tail_a', tail1Geo, matScarf));
        tail1Geo.dispose();

        const tail2Geo = makeTaperedTube([
            [-0.072 * S, 0.022 * S, L.halfL * 0.60 + 0.048 * S],
            [-0.088 * S, -0.004 * S, L.halfL * 0.60 + 0.068 * S],
            [-0.095 * S, -0.034 * S, L.halfL * 0.60 + 0.078 * S]
        ], [0.010 * S, 0.014 * S, 0.015 * S], 10, 6, { profile: 'ribbon', aspect: 0.45, capEnds: true });
        bodyPivot.add(makeMesh('frog_scarf_tail_b', tail2Geo, matScarf));
        tail2Geo.dispose();

        const charmGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
        const charm = makeMesh('frog_scarf_charm', charmGeo, matGlow, false);
        charm.position.set(-0.074 * S, 0.002 * S, L.halfL * 0.60 + 0.064 * S);
        bodyPivot.add(charm);
        charmGeo.dispose();
    }

    const palmGeo = makeRoundedBox(0.048 * S, 0.020 * S, 0.048 * S, 0.009 * S, 2, 2.25);
    const toeGeo = makeSmoothBlob(0.0115 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.85, scaleY: 0.72, scaleZ: 1.55 });
    const webGeo = makeBeveledExtrude([[-0.034 * S, 0.006 * S], [0.034 * S, 0.006 * S], [0.022 * S, 0.044 * S], [-0.022 * S, 0.044 * S]], 0.005 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.006 * S });
    const thighGeo = makeSmoothBlob(0.046 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.84, scaleY: 1.12, scaleZ: 1.24 });

    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.34;
        const pairLegLen = Math.max(0.052 * S, L.hipY + originY - L.pawDrop);
        legPairLens[prefix] = pairLegLen;
        const isRear = prefix === 'r';
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSkin, {
                upperLen: pairLegLen * 0.54,
                lowerLen: pairLegLen * 0.46,
                rTop: (isRear ? 0.038 : 0.031) * S,
                rJoint: (isRear ? 0.030 : 0.025) * S,
                rEnd: 0.022 * S,
                chubbyFlare: 0.22,
                isLeg: true,
                origin: [sgn * (sLeg.rx * (isRear ? 0.70 : 0.64)), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            if (isRear) {
                const thigh = makeMesh(`frog_thigh_${side}`, thighGeo, matSkin);
                thigh.position.set(sgn * 0.012 * S, -pairLegLen * 0.14, 0.008 * S);
                leg.upperAttachFrame.add(thigh);
            }

            const footY = leg.endLocalPos[1] - 0.008 * S;
            const footZ = leg.endLocalPos[2] + 0.012 * S;
            const palm = makeMesh(`frog_foot_palm_${prefix}${side}`, palmGeo, matBelly);
            palm.position.set(leg.endLocalPos[0], footY, footZ);
            leg.lowerBone.add(palm);

            const web = makeMesh(`frog_foot_web_${prefix}${side}`, webGeo, matSkin);
            web.position.set(leg.endLocalPos[0], footY - 0.004 * S, footZ + 0.004 * S);
            leg.lowerBone.add(web);

            for (const [ti, toeAng] of [-0.46, 0, 0.46].entries()) {
                const toe = makeMesh(`frog_toe_${prefix}${side}_${ti + 1}`, toeGeo, matBelly);
                toe.position.set(leg.endLocalPos[0] + Math.sin(toeAng) * 0.028 * S, footY - 0.002 * S, footZ + Math.cos(toeAng) * 0.032 * S);
                toe.rotation.y = toeAng;
                leg.lowerBone.add(toe);
            }
        }
    }
    palmGeo.dispose(); toeGeo.dispose(); webGeo.dispose(); thighGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.006 * S, -L.halfL * 0.86], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-20, 25], y: [-30, 30] }
    });
    const tailRes = makeSkinnedTube('frog_tail_nub', [[0, 0, 0], [0, 0.012 * S, -0.018 * S], [0, 0.018 * S, -0.032 * S]], [0.020 * S, 0.016 * S, 0.010 * S], matSkin, { boneCount: 3, bonePrefix: 'tail', parent: tailPivot });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 20], y: [-30, 30] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.46, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.006 * S, 0.068 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_frog_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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