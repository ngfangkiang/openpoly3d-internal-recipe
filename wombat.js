// Asset: wombat | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Kawaii vinyl_chibi Australian wombat burrower with articulated jaw, digging claws, and outback explorer gear.
export const meta = {
    id: 'wombat',
    name: 'Outback Mochi Wombat',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.38, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['wombat', 'marsupial', 'australian', 'outback', 'wildlife', 'kawaii', 'vinyl_chibi'],
    region: ['australia'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'common_brown', options: ['common_brown', 'tasmanian_ash', 'hairy_nosed_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.30, min: 0.26, max: 0.34, step: 0.02 },
        collarStyle: { type: 'select', group: 'structure', default: 'bandana', options: ['bandana', 'bell_collar', 'none'] },
        hasAccessory: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Outback Wombat', values: { colorway: 'common_brown', accentColor: '', bodyLength: 0.30, collarStyle: 'bandana', hasAccessory: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Joeys Cub', values: { colorway: 'common_brown', accentColor: '', bodyLength: 0.26, collarStyle: 'none', hasAccessory: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Burrower', values: { colorway: 'tasmanian_ash', accentColor: '', bodyLength: 0.34, collarStyle: 'bandana', hasAccessory: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bushfire Firefly', values: { colorway: 'tasmanian_ash', accentColor: '#FF9E2C', bodyLength: 0.30, collarStyle: 'bell_collar', hasAccessory: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sandy Bell Wombat', values: { colorway: 'hairy_nosed_sand', accentColor: '#00E5FF', bodyLength: 0.32, collarStyle: 'bell_collar', hasAccessory: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['eucalyptus_gum_tree', 'outback_burrow_mound', 'koala_companion', 'camping_billy_kettle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['common_brown', 'tasmanian_ash', 'hairy_nosed_sand'], 'common_brown');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.26, 0.34, 0.30);
    const collarStyle = pick(options.collarStyle, ['bandana', 'bell_collar', 'none'], 'bandana');
    const hasAccessory = options.hasAccessory !== undefined ? Boolean(options.hasAccessory) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, collarStyle, hasAccessory, nightMode, scale: S });

    const PALETTES = {
        common_brown: {
            coat: '#8A6549', dark: '#5C402D', belly: '#DEC7AE', earInner: '#D99E93',
            nose: '#2C2625', claw: '#E6D6BC', collar: '#C93B4B', leather: '#5A3A22',
            leaf: '#4B8E64', brass: '#D4A24C', glow: '#FF9E2C'
        },
        tasmanian_ash: {
            coat: '#6E6964', dark: '#474340', belly: '#D6D0C8', earInner: '#CFA09B',
            nose: '#232225', claw: '#DDD4C6', collar: '#2F6FD6', leather: '#4C3626',
            leaf: '#52936E', brass: '#D9AE59', glow: '#FF9E2C'
        },
        hairy_nosed_sand: {
            coat: '#B6946E', dark: '#846547', belly: '#F4E7D3', earInner: '#E4ADA1',
            nose: '#3A302C', claw: '#EFE2CB', collar: '#3B8C5A', leather: '#6E4726',
            leaf: '#589C68', brass: '#E0B24F', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.common_brown;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.215 * S,
        craniumW: 0.240 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.112 * S,
        chestRy: 0.102 * S,
        legLen: 0.095 * S,
        hipY: 0.140 * S,
        pawDrop: 0.024 * S,
        frontZ: bodyLength * 0.29 * S,
        rearZ: -bodyLength * 0.29 * S
    });

    const matCoat = makeMat('mat_wombat_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.48, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.08, microKind: 'hide_wrinkle'
    });
    const matDark = makeMat('mat_wombat_dark', 'organic_skin', {
        color: pal.dark, roughness: 0.52, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matBelly = makeMat('mat_wombat_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.50, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matEarInner = makeMat('mat_wombat_ear_inner', 'organic_skin', {
        color: pal.earInner, roughness: 0.54, metalness: 0.0
    });
    const matBlush = makeMat('mat_wombat_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matNose = makeMat('mat_wombat_nose', 'secondary_trim', {
        color: pal.nose, roughness: 0.28, metalness: 0.05, microKind: 'leather'
    });
    const matClaw = makeMat('mat_wombat_claw', 'secondary_trim', {
        color: pal.claw, roughness: 0.38, metalness: 0.04, microKind: 'horn_bone'
    });
    const matEye = makeMat('mat_wombat_eye', 'glass_clear', {
        color: '#181B22', roughness: 0.07, metalness: 0.10
    });
    const matCatchlight = makeMat('mat_wombat_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matCollar = makeMat('mat_wombat_collar', 'cloth_accent', {
        color: pal.collar, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_wombat_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matLeaf = makeMat('mat_wombat_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.60, metalness: 0.02
    });
    const matBrass = makeMat('mat_wombat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.85
    });
    const matGlow = makeMat('mat_wombat_glow', 'emissive_core', {
        color: pal.brass, roughness: 0.20, metalness: 0.48,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalBadge = makeCanvasDecal('mat_wombat_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B281B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.58, w * 0.16, h * 0.13, 0, 0, Math.PI * 2);
        ctx.fill();
        for (const [dx, dy] of [[-0.17, -0.05], [0, -0.14], [0.17, -0.05]]) {
            ctx.beginPath();
            ctx.arc(w * (0.5 + dx), h * (0.5 + dy), w * 0.065, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.common_brown;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wombat_coat) matByName.mat_wombat_coat.color.set(p.coat);
        if (matByName.mat_wombat_dark) matByName.mat_wombat_dark.color.set(p.dark);
        if (matByName.mat_wombat_belly) matByName.mat_wombat_belly.color.set(p.belly);
        if (matByName.mat_wombat_ear_inner) matByName.mat_wombat_ear_inner.color.set(p.earInner);
        if (matByName.mat_wombat_nose) matByName.mat_wombat_nose.color.set(p.nose);
        if (matByName.mat_wombat_claw) matByName.mat_wombat_claw.color.set(p.claw);
        if (matByName.mat_wombat_collar) matByName.mat_wombat_collar.color.set(p.collar);
        if (matByName.mat_wombat_leather) matByName.mat_wombat_leather.color.set(p.leather);
        if (matByName.mat_wombat_leaf) matByName.mat_wombat_leaf.color.set(p.leaf);
        if (matByName.mat_wombat_brass) matByName.mat_wombat_brass.color.set(p.brass);
        if (matByName.mat_wombat_glow) {
            matByName.mat_wombat_glow.color.set(p.brass);
            setDayEmissive(matByName.mat_wombat_glow, g, 0.15);
            setNightEmissive(matByName.mat_wombat_glow, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.98, 1.04, 0.016 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.10
    });
    const torsoMesh = markNamedPart(makeMesh('wombat_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('wombat_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const saddleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.42, L.halfL * 0.32, {
        spanAngleDeg: 108, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('wombat_dorsal_saddle', saddleGeo, matDark));
    saddleGeo.dispose();

    const rumpGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.82, -L.halfL * 0.48, {
        spanAngleDeg: 92, thickness: 0.0024 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('wombat_rump_patch', rumpGeo, matDark));
    rumpGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.36, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-32, 32], z: [-14, 14] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.042 * S, 0.036 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-42, 42], z: [-18, 18] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.13, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('wombat_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.135 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.04, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`wombat_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`wombat_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`wombat_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.22, -rEye * 0.20, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 30, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const browGeo = makeSmoothBlob(0.011 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 1.55, scaleY: 0.62, scaleZ: 0.42 });
    const browMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const brow = makeMesh(`wombat_brow_${side}`, browGeo, matDark, false);
        brow.userData.aoOccluder = false;
        snapToSurface(brow, headMesh, { parent: headPivot, azimuthDeg: sgn * 25, elevationDeg: 14, normalOffset: -0.002 * S });
        browMeshes[side] = brow;
    }
    browGeo.dispose();

    const noseGeo = makeSmoothBlob(0.025 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.48, scaleY: 0.92, scaleZ: 0.72 });
    const noseMesh = markNamedPart(makeMesh('wombat_nose', noseGeo, matNose, false));
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -11, normalOffset: 0.002 * S });
    noseGeo.dispose();

    const nostrilGeo = new THREE.SphereGeometry(0.0045 * S, 6, 6);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nostril = makeMesh(`wombat_nostril_${side}`, nostrilGeo, matEye, false);
        nostril.position.set(sgn * 0.014 * S, -0.002 * S, 0.015 * S);
        noseMesh.add(nostril);
    }
    nostrilGeo.dispose();

    const puffGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.22, scaleY: 0.88, scaleZ: 0.78 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`wombat_muzzle_${side}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 12, elevationDeg: -21, normalOffset: -0.007 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`wombat_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 42, elevationDeg: -17, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const whiskerGeo = makeTaperedTube([[0, 0, 0], [0.022 * S, -0.003 * S, 0.004 * S]], [0.0032 * S, 0.0014 * S], 6, 6);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [idx, el] of [[-16, 0], [-24, 1]].entries()) {
            const wMesh = makeMesh(`wombat_whisker_${side}${idx + 1}`, whiskerGeo, matDark, false);
            snapToSurface(wMesh, headMesh, {
                parent: headPivot, azimuthDeg: sgn * 32, elevationDeg: el[0],
                normalOffset: -0.003 * S, rollDeg: sgn > 0 ? (idx === 0 ? -8 : 10) : (idx === 0 ? 188 : 170)
            });
        }
    }
    whiskerGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, 0.056 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    }));
    const jawGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.25, scaleY: 0.52, scaleZ: 1.05 });
    const jawMesh = makeMesh('wombat_lower_jaw', jawGeo, matBelly);
    jawMesh.position.set(0, -0.006 * S, 0.016 * S);
    jawPivot.add(jawMesh);
    jawGeo.dispose();

    const tongueGeo = makeSmoothBlob(0.013 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 1.05, scaleY: 0.40, scaleZ: 1.20 });
    const tongueMesh = makeMesh('wombat_tongue', tongueGeo, matBlush, false);
    tongueMesh.position.set(0, 0.001 * S, 0.022 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const toothGeo = makeRoundedBox(0.015 * S, 0.011 * S, 0.007 * S, 0.003 * S, 2, 2.2);
    const toothMesh = makeMesh('wombat_tooth', toothGeo, matClaw, false);
    toothMesh.position.set(0, 0.006 * S, 0.032 * S);
    jawPivot.add(toothMesh);
    toothGeo.dispose();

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
        [[-0.030 * S, 0], [0.030 * S, 0], [0.026 * S, 0.056 * S], [0, 0.072 * S], [-0.026 * S, 0.056 * S]],
        0.022 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.018 * S }
    );
    const earInnerGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.85, scaleY: 1.15, scaleZ: 0.35 });
    const earPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.082 * S, 0.064 * S, -0.004 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 18], z: [-22, 22] }
        });
        const tiltZ = side === 'l' ? 0.44 : -0.26;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.06, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`wombat_ear_${side}`, earOuterGeo, matCoat);
        earOuter.position.set(0, -0.014 * S, 0);
        earOff.add(earOuter);
        const earInner = makeMesh(`wombat_ear_inner_${side}`, earInnerGeo, matEarInner, false);
        earInner.position.set(0, 0.020 * S, 0.011 * S);
        earOff.add(earInner);
        earPivots[side] = earOff;
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    if (collarStyle !== 'none') {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * (sFront.rx * 0.94),
                sFront.cy + 0.012 * S - Math.cos(a) * 0.024 * S,
                L.halfL * 0.64 + Math.cos(a) * 0.076 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.015 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('wombat_collar_strap', collarGeo, matCollar)));
        collarGeo.dispose();

        if (collarStyle === 'bandana') {
            const bandanaGeo = makeBeveledExtrude(
                [[-0.056 * S, 0], [0.056 * S, 0], [0.008 * S, -0.076 * S], [-0.008 * S, -0.076 * S]],
                0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S }
            );
            const bandanaMesh = makeMesh('wombat_bandana_front', bandanaGeo, matCollar);
            bandanaMesh.position.set(0.010 * S, sFront.cy - 0.016 * S, L.halfL * 0.64 + 0.078 * S);
            bandanaMesh.rotation.set(0.28, 0.12, -0.08);
            bodyPivot.add(bandanaMesh);
            bandanaGeo.dispose();

            const claspGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.014 * S, 0.006 * S, 2, 2.3);
            const claspMesh = makeMesh('wombat_bandana_clasp', claspGeo, matGlow, false);
            claspMesh.position.set(0.012 * S, sFront.cy - 0.018 * S, L.halfL * 0.64 + 0.086 * S);
            bodyPivot.add(claspMesh);
            claspGeo.dispose();
        } else {
            const ringGeo = new THREE.TorusGeometry(0.008 * S, 0.0025 * S, 6, 10);
            const ringMesh = makeMesh('wombat_bell_ring', ringGeo, matBrass, false);
            ringMesh.position.set(0.014 * S, sFront.cy - 0.014 * S, L.halfL * 0.64 + 0.084 * S);
            bodyPivot.add(ringMesh);
            ringGeo.dispose();

            const bellGeo = new THREE.SphereGeometry(0.021 * S, 10, 8);
            const bellMesh = makeMesh('wombat_collar_bell', bellGeo, matGlow, false);
            bellMesh.position.set(0.014 * S, sFront.cy - 0.032 * S, L.halfL * 0.64 + 0.086 * S);
            bodyPivot.add(bellMesh);
            bellGeo.dispose();
        }
    }

    if (hasAccessory) {
        const stemGeo = makeTaperedTube([[0, 0, 0], [-0.016 * S, 0.034 * S, 0.014 * S], [-0.032 * S, 0.062 * S, 0.010 * S]], [0.004 * S, 0.003 * S, 0.002 * S], 8, 6);
        const stemMesh = makeMesh('wombat_eucalyptus_stem', stemGeo, matLeather, false);
        stemMesh.position.set(-0.012 * S, 0.028 * S, -0.006 * S);
        earPivots.r.add(stemMesh);
        stemGeo.dispose();

        const leafGeo = makeBeveledExtrude(
            [[0, 0], [0.014 * S, 0.016 * S], [0, 0.044 * S], [-0.014 * S, 0.016 * S]],
            0.005 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.008 * S }
        );
        const leafConfigs = [
            { pos: [-0.014 * S, 0.030 * S, 0.012 * S], rot: [0.25, 0.45, 0.62] },
            { pos: [-0.024 * S, 0.048 * S, 0.012 * S], rot: [-0.18, -0.35, -0.48] },
            { pos: [-0.032 * S, 0.060 * S, 0.010 * S], rot: [0.12, 0.22, 0.18] }
        ];
        for (const [idx, cfg] of leafConfigs.entries()) {
            const leaf = makeMesh(`wombat_eucalyptus_leaf_${idx + 1}`, leafGeo, matLeaf);
            leaf.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
            leaf.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
            earPivots.r.add(leaf);
        }
        leafGeo.dispose();

        const strapPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const zLoop = -0.015 * S;
            const sLoop = torsoSpec.evalAtZ(zLoop);
            strapPts.push([Math.sin(a) * (sLoop.rx + 0.004 * S), sLoop.cy + Math.cos(a) * (sLoop.ry + 0.004 * S), zLoop]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.0085 * S, 20, 6, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('wombat_pouch_strap', strapGeo, matLeather));
        strapGeo.dispose();

        const flankFrame = torsoSpec.evalSurfaceFrameAt(-0.015 * S, Math.PI * 0.5, 0.002 * S);
        const pouchGeo = makeRoundedBox(0.034 * S, 0.062 * S, 0.072 * S, 0.010 * S, 2, 2.3);
        const pouchMesh = markNamedPart(makeMesh('wombat_flank_pouch', pouchGeo, matLeather));
        pouchMesh.position.set(flankFrame.pos[0] + 0.010 * S, flankFrame.pos[1] - 0.004 * S, flankFrame.pos[2]);
        bodyPivot.add(pouchMesh);
        pouchGeo.dispose();

        const flapGeo = makeRoundedBox(0.038 * S, 0.024 * S, 0.076 * S, 0.007 * S, 2, 2.3);
        const flapMesh = makeMesh('wombat_pouch_flap', flapGeo, matDark);
        flapMesh.position.set(0.003 * S, 0.020 * S, 0);
        pouchMesh.add(flapMesh);
        flapGeo.dispose();

        mountSurfaceDecal('wombat_pouch_badge', pouchMesh, decalBadge, [0.034 * S, 0.034 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.008 * S], conformToSurface: 'auto'
        });

        const charmGeo = new THREE.SphereGeometry(0.012 * S, 8, 8);
        const charmMesh = makeMesh('wombat_firefly_charm', charmGeo, matGlow, false);
        charmMesh.position.set(0.014 * S, -0.034 * S, 0.022 * S);
        pouchMesh.add(charmMesh);
        charmGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.062 * S, 0.030 * S, 0.070 * S, 0.013 * S, 2, 2.25);
    const clawFrontGeo = makeTaperedTube([[0, 0, 0], [0, -0.004 * S, 0.022 * S]], [0.0062 * S, 0.0018 * S], 6, 6);
    const clawRearGeo = makeTaperedTube([[0, 0, 0], [0, -0.003 * S, 0.015 * S]], [0.0054 * S, 0.0018 * S], 6, 6);
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - L.pawDrop);
        legPairLens[prefix] = pairLegLen;
        const activeClawGeo = prefix === 'f' ? clawFrontGeo : clawRearGeo;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.040 * S, rJoint: 0.033 * S, rEnd: 0.027 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.64), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`wombat_paw_${prefix}${side}`, pawGeo, matDark);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.012 * S);
            leg.lowerBone.add(paw);

            for (const [cIdx, cx] of [-0.016 * S, 0, 0.016 * S].entries()) {
                const claw = makeMesh(`wombat_claw_${prefix}${side}_${cIdx + 1}`, activeClawGeo, matClaw);
                claw.position.set(cx, -0.006 * S, 0.028 * S);
                paw.add(claw);
            }
        }
    }
    pawGeo.dispose();
    clawFrontGeo.dispose();
    clawRearGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.008 * S, -L.halfL * 0.88], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-18, 24], y: [-30, 30] }
    });
    const tailRes = makeSkinnedTube(
        'wombat_tail',
        [[0, 0, 0], [0, -0.004 * S, -0.026 * S], [0, -0.008 * S, -0.046 * S]],
        [0.026 * S, 0.024 * S, 0.014 * S],
        matDark,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-18, 22], y: [-28, 28] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.002 * S, 0.042 * S], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_wombat_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_wombat_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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