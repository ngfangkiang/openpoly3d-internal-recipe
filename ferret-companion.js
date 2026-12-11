// Asset: ferret_companion | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Kawaii vinyl chibi ferret companion with bandit mask, rounded ears, dark stockings & bottlebrush tail
export const meta = {
    id: 'ferret_companion',
    name: 'Mochi Ferret Companion',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'ferret', 'mustelid', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sable_bandit', options: ['sable_bandit', 'cinnamon_cream', 'albino_snow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.24, max: 0.32, step: 0.02 },
        collarStyle: { type: 'select', group: 'structure', default: 'bell_collar', options: ['bell_collar', 'scarf_bandana', 'none'] },
        hasBackSaddlePouch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sable Bandit', values: { colorway: 'sable_bandit', accentColor: '', bodyLength: 0.28, collarStyle: 'bell_collar', hasBackSaddlePouch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Kit Ferret', values: { colorway: 'cinnamon_cream', accentColor: '', bodyLength: 0.24, collarStyle: 'none', hasBackSaddlePouch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Long Noodle', values: { colorway: 'sable_bandit', accentColor: '', bodyLength: 0.32, collarStyle: 'scarf_bandana', hasBackSaddlePouch: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Snow', values: { colorway: 'albino_snow', accentColor: '#00E5FF', bodyLength: 0.28, collarStyle: 'bell_collar', hasBackSaddlePouch: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cinnamon Scout', values: { colorway: 'cinnamon_cream', accentColor: '#FF9E2C', bodyLength: 0.30, collarStyle: 'scarf_bandana', hasBackSaddlePouch: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cozy_pet_hammock', 'ferret_tunnel_tube', 'kibble_treat_bowl', 'brass_jingle_toy'],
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

    const colorway = pick(options.colorway, ['sable_bandit', 'cinnamon_cream', 'albino_snow'], 'sable_bandit');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.32, 0.28);
    const collarStyle = pick(options.collarStyle, ['bell_collar', 'scarf_bandana', 'none'], 'bell_collar');
    const hasBackSaddlePouch = options.hasBackSaddlePouch !== undefined ? Boolean(options.hasBackSaddlePouch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, collarStyle, hasBackSaddlePouch, nightMode, scale: S });

    const PALETTES = {
        sable_bandit: {
            coat: '#EBD8BC', darkCoat: '#4A3628', belly: '#FFF6E5', nose: '#3B2820',
            earInner: '#F4B8A8', collar: '#C93B4B', leather: '#6B4429', brass: '#E0AE46', glow: '#FF9E2C'
        },
        cinnamon_cream: {
            coat: '#D99E6A', darkCoat: '#7B4B2E', belly: '#FFF5E4', nose: '#A85852',
            earInner: '#F7C2B2', collar: '#3B8C5A', leather: '#5A3A22', brass: '#D4A24C', glow: '#FF9E2C'
        },
        albino_snow: {
            coat: '#F3F6FA', darkCoat: '#DDD2C5', belly: '#FFFFFF', nose: '#F29A9B',
            earInner: '#FFD1D1', collar: '#2F6FD6', leather: '#6E5A4F', brass: '#F2B83B', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sable_bandit;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.205 * S,
        craniumW: 0.222 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.088 * S,
        chestRy: 0.086 * S,
        legLen: 0.098 * S,
        hipY: 0.136 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S
    });

    const matCoat = makeMat('mat_ferret_coat', 'organic_skin', { color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matDarkCoat = makeMat('mat_ferret_dark', 'organic_skin', { color: pal.darkCoat, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.07 });
    const matBelly = makeMat('mat_ferret_belly', 'organic_skin', { color: pal.belly, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matEarInner = makeMat('mat_ferret_ear_inner', 'organic_skin', { color: pal.earInner, roughness: 0.48, metalness: 0.01 });
    const matNose = makeMat('mat_ferret_nose', 'organic_skin', { color: pal.nose, roughness: 0.26, metalness: 0.04 });
    const matEye = makeMat('mat_ferret_eye', 'glass_clear', { color: '#181B22', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_ferret_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_ferret_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTongue = makeMat('mat_ferret_tongue', 'organic_skin', { color: '#FF7E8A', roughness: 0.34, metalness: 0.02 });
    const matCollar = makeMat('mat_ferret_collar', 'cloth_accent', { color: pal.collar, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_ferret_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_ferret_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86 });
    const matBell = makeMat('mat_ferret_bell', 'emissive_core', {
        color: pal.brass, roughness: 0.22, metalness: 0.52,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sable_bandit;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ferret_coat) matByName.mat_ferret_coat.color.set(p.coat);
        if (matByName.mat_ferret_dark) matByName.mat_ferret_dark.color.set(p.darkCoat);
        if (matByName.mat_ferret_belly) matByName.mat_ferret_belly.color.set(p.belly);
        if (matByName.mat_ferret_ear_inner) matByName.mat_ferret_ear_inner.color.set(p.earInner);
        if (matByName.mat_ferret_nose) matByName.mat_ferret_nose.color.set(p.nose);
        if (matByName.mat_ferret_collar) matByName.mat_ferret_collar.color.set(p.collar);
        if (matByName.mat_ferret_leather) matByName.mat_ferret_leather.color.set(p.leather);
        if (matByName.mat_ferret_brass) matByName.mat_ferret_brass.color.set(p.brass);
        if (matByName.mat_ferret_bell) {
            matByName.mat_ferret_bell.color.set(p.brass);
            setDayEmissive(matByName.mat_ferret_bell, g, 0.12);
            setNightEmissive(matByName.mat_ferret_bell, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.95, 0.98, 0.016 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('ferret_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.88);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.34, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('ferret_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const dorsalGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.62, L.halfL * 0.42, {
        segZ: 12, segA: 14, spanAngleDeg: 66, thickness: 0.0024 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('ferret_dorsal_stripe', dorsalGeo, matDarkCoat));
    dorsalGeo.dispose();

    const rumpGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.88, -L.halfL * 0.44, {
        segZ: 8, segA: 14, spanAngleDeg: 84, thickness: 0.0022 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('ferret_rump_patch', rumpGeo, matDarkCoat));
    rumpGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 26], y: [-38, 38], z: [-18, 18] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.058 * S, 0.032 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-22, 22] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.10, snoutProtrude: 0.11, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('ferret_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const maskLobeGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.18, scaleY: 0.88, scaleZ: 0.22 });
    const maskMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mLobe = makeMesh(`ferret_mask_${side}`, maskLobeGeo, matDarkCoat, false);
        mLobe.userData.aoOccluder = false;
        mLobe.userData.aoReceiver = false;
        snapToSurface(mLobe, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -2, normalOffset: -0.0055 * S });
        maskMeshes[side] = mLobe;
    }
    maskLobeGeo.dispose();

    const maskBridgeGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.55, scaleY: 0.62, scaleZ: 0.22 });
    const maskBridge = makeMesh('ferret_mask_bridge', maskBridgeGeo, matDarkCoat, false);
    maskBridge.userData.aoOccluder = false;
    maskBridge.userData.aoReceiver = false;
    snapToSurface(maskBridge, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -2, normalOffset: -0.003 * S });
    maskBridgeGeo.dispose();

    const rEye = 0.14 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`ferret_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`ferret_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`ferret_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const browGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const browMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const br = makeMesh(`ferret_brow_${side}`, browGeo, matBelly, false);
        br.userData.aoOccluder = false;
        snapToSurface(br, headMesh, { parent: headPivot, azimuthDeg: sgn * 23, elevationDeg: 15, normalOffset: -0.002 * S });
        browMeshes[side] = br;
    }
    browGeo.dispose();

    const noseGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.32, scaleY: 0.84, scaleZ: 0.76 });
    const noseMesh = makeMesh('ferret_nose', noseGeo, matNose, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.86, scaleZ: 0.78 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`ferret_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.32 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`ferret_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, L.headLen * 0.34], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const tongueGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.15, scaleY: 0.45, scaleZ: 1.25 });
    const tongueMesh = makeMesh('ferret_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, -0.004 * S, 0.018 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' },
            { mesh: browMeshes.l, partRole: 'brow_l' },
            { mesh: browMeshes.r, partRole: 'brow_r' }
        ]
    });

    const earOuterGeo = makeBeveledExtrude(
        [[-0.034 * S, 0], [0.034 * S, 0], [0.028 * S, 0.058 * S], [-0.028 * S, 0.058 * S]],
        0.020 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.022 * S }
    );
    const earInnerGeo = makeBeveledExtrude(
        [[-0.020 * S, 0.006 * S], [0.020 * S, 0.006 * S], [0.016 * S, 0.044 * S], [-0.016 * S, 0.044 * S]],
        0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.013 * S }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.072 * S, 0.064 * S, 0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 18], z: [-22, 22] }
        });
        const tiltZ = side === 'l' ? 0.34 : -0.16;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.10, sgn * 0.16, tiltZ], [0, 0, 0], { isPreview: false });
        const earM = makeMesh(`ferret_ear_${side}`, earOuterGeo, matCoat);
        earM.position.set(0, -0.014 * S, 0);
        const earIn = makeMesh(`ferret_ear_inner_${side}`, earInnerGeo, matEarInner, false);
        earIn.position.set(0, -0.012 * S, 0.011 * S);
        earOff.add(earM, earIn);
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    if (collarStyle === 'bell_collar') {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.078 * S, 0.036 * S - Math.cos(a) * 0.018 * S, L.halfL * 0.66 + Math.cos(a) * 0.068 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('ferret_collar', collarGeo, matCollar));
        collarGeo.dispose();

        const bellRingGeo = new THREE.TorusGeometry(0.008 * S, 0.003 * S, 6, 10);
        const bellRing = makeMesh('ferret_bell_ring', bellRingGeo, matBrass, false);
        bellRing.position.set(0.014 * S, 0.018 * S, L.halfL * 0.66 + 0.076 * S);
        bodyPivot.add(bellRing);
        bellRingGeo.dispose();

        const bellGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
        const bell = makeMesh('ferret_collar_bell', bellGeo, matBell, false);
        bell.position.set(0.014 * S, 0.002 * S, L.halfL * 0.66 + 0.080 * S);
        bodyPivot.add(bell);
        bellGeo.dispose();
    } else if (collarStyle === 'scarf_bandana') {
        const wrapPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            wrapPts.push([Math.sin(a) * 0.082 * S, 0.034 * S - Math.cos(a) * 0.020 * S, L.halfL * 0.66 + Math.cos(a) * 0.072 * S]);
        }
        const wrapGeo = makeTaperedTube(wrapPts, 0.016 * S, 16, 8, { closed: true, profile: 'round' });
        bodyPivot.add(makeMesh('ferret_bandana_wrap', wrapGeo, matCollar));
        wrapGeo.dispose();

        const bibGeo = makeBeveledExtrude(
            [[-0.044 * S, 0], [0.044 * S, 0], [0, -0.064 * S]],
            0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S }
        );
        const bib = makeMesh('ferret_bandana_bib', bibGeo, matCollar);
        bib.position.set(0, 0.016 * S, L.halfL * 0.66 + 0.072 * S);
        bib.rotation.x = -0.22;
        bodyPivot.add(bib);
        bibGeo.dispose();

        const knotGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.15, scaleY: 0.9, scaleZ: 0.9 });
        const knot = makeMesh('ferret_bandana_knot', knotGeo, matCollar);
        knot.position.set(0.068 * S, 0.032 * S, L.halfL * 0.66 + 0.032 * S);
        bodyPivot.add(knot);
        knotGeo.dispose();

        const tailScarfGeo = makeBeveledExtrude(
            [[-0.014 * S, 0], [0.014 * S, 0], [0.020 * S, -0.048 * S], [-0.010 * S, -0.044 * S]],
            0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S }
        );
        const tailScarf = makeMesh('ferret_bandana_tail', tailScarfGeo, matCollar);
        tailScarf.position.set(0.078 * S, 0.024 * S, L.halfL * 0.66 + 0.030 * S);
        tailScarf.rotation.set(0.12, 0.45, 0.32);
        bodyPivot.add(tailScarf);
        tailScarfGeo.dispose();
    }

    if (hasBackSaddlePouch) {
        const strapGeo = makeConformedSaddlePad(torsoSpec, -0.024 * S, 0.024 * S, {
            segZ: 6, segA: 18, spanAngleDeg: 160, thickness: 0.004 * S, clearance: 0.002 * S
        });
        bodyPivot.add(makeMesh('ferret_harness_strap', strapGeo, matLeather));
        strapGeo.dispose();

        const topBuckleGeo = makeRoundedBox(0.030 * S, 0.010 * S, 0.024 * S, 0.004 * S, 2, 2.2);
        const topBuckle = makeMesh('ferret_back_buckle', topBuckleGeo, matBrass);
        topBuckle.position.set(0, sMid.topY + 0.006 * S, 0);
        bodyPivot.add(topBuckle);
        topBuckleGeo.dispose();

        const pouchGeo = makeRoundedBox(0.034 * S, 0.048 * S, 0.056 * S, 0.010 * S, 2, 2.3);
        const pouch = makeMesh('ferret_side_pouch', pouchGeo, matLeather);
        pouch.position.set(-(sMid.rx + 0.010 * S), sMid.cy + 0.006 * S, -0.004 * S);
        pouch.rotation.z = -0.14;
        bodyPivot.add(pouch);
        pouchGeo.dispose();

        const flapGeo = makeRoundedBox(0.038 * S, 0.018 * S, 0.058 * S, 0.007 * S, 2, 2.2);
        const flap = makeMesh('ferret_pouch_flap', flapGeo, matLeather);
        flap.position.set(-(sMid.rx + 0.012 * S), sMid.cy + 0.028 * S, -0.004 * S);
        flap.rotation.z = -0.18;
        bodyPivot.add(flap);
        flapGeo.dispose();

        const claspGeo = makeRoundedBox(0.010 * S, 0.016 * S, 0.016 * S, 0.003 * S, 2, 2.1);
        const clasp = makeMesh('ferret_pouch_clasp', claspGeo, matBell, false);
        clasp.position.set(-(sMid.rx + 0.028 * S), sMid.cy + 0.016 * S, -0.004 * S);
        bodyPivot.add(clasp);
        claspGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.050 * S, 0.028 * S, 0.058 * S, 0.012 * S, 2, 2.25);
    const toeGeo = makeRoundedBox(0.036 * S, 0.012 * S, 0.014 * S, 0.005 * S, 2, 2.2);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.022 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matDarkCoat, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: 0.031 * S, rJoint: 0.026 * S, rEnd: 0.022 * S, chubbyFlare: 0.20, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            const paw = makeMesh(`ferret_paw_${prefix}${side}`, pawGeo, matDarkCoat);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.007 * S, leg.endLocalPos[2] + 0.010 * S);
            const toes = makeMesh(`ferret_toes_${prefix}${side}`, toeGeo, matBelly, false);
            toes.position.set(0, -0.005 * S, 0.025 * S);
            paw.add(toes);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();
    toeGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.018 * S, -L.halfL * 0.82], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRes = makeSkinnedTube(
        'ferret_tail',
        [[0, 0, 0.022 * S], [0, 0.010 * S, -0.052 * S], [0, 0.048 * S, -0.125 * S], [0, 0.098 * S, -0.150 * S]],
        [0.028 * S, 0.034 * S, 0.030 * S, 0.016 * S],
        matDarkCoat,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.032 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_ferret_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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