// Asset: chinchilla | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Velvet Mochi Chinchilla — kawaii vinyl chibi companion pet with dish ears, plush curled tail & facial morphs

export const meta = {
    id: 'chinchilla',
    name: 'Velvet Mochi Chinchilla',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'chinchilla', 'rodent', 'kawaii', 'vinyl_chibi', 'fluffy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silver_gray', options: ['silver_gray', 'beige_cream', 'ebony_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.21, max: 0.28, step: 0.01 },
        earStyle: { type: 'select', group: 'structure', default: 'round_velvet', options: ['round_velvet', 'wide_dish', 'folded_tip'] },
        hasAccessory: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Silver Velvet', values: { colorway: 'silver_gray', accentColor: '', bodyLength: 0.24, earStyle: 'round_velvet', hasAccessory: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Baby Kit', values: { colorway: 'silver_gray', accentColor: '', bodyLength: 0.21, earStyle: 'folded_tip', hasAccessory: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Fluff Loaf', values: { colorway: 'beige_cream', accentColor: '', bodyLength: 0.28, earStyle: 'wide_dish', hasAccessory: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Violet', values: { colorway: 'ebony_violet', accentColor: '#00E5FF', bodyLength: 0.25, earStyle: 'round_velvet', hasAccessory: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Natural Beige', values: { colorway: 'beige_cream', accentColor: '#FF9E2C', bodyLength: 0.26, earStyle: 'wide_dish', hasAccessory: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['chinchilla_dust_bath', 'cozy_pet_bed', 'applewood_chew_bundle', 'wooden_pet_hutch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeConformedSaddlePad,
        makeCurvedPatch, makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, makeRoundedBox, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silver_gray', 'beige_cream', 'ebony_violet'], 'silver_gray');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.21, 0.28, 0.24);
    const earStyle = pick(options.earStyle, ['round_velvet', 'wide_dish', 'folded_tip'], 'round_velvet');
    const hasAccessory = options.hasAccessory !== undefined ? Boolean(options.hasAccessory) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, earStyle, hasAccessory, nightMode, scale: S });

    const PALETTES = {
        silver_gray: {
            coat: '#9EA6B2', veil: '#6E7684', belly: '#F6F4EF', earInner: '#E8A8AE',
            nose: '#5E4B56', collar: '#C93B4B', hardware: '#D4A24C', glow: '#00E5FF'
        },
        beige_cream: {
            coat: '#D6C0A4', veil: '#AF9679', belly: '#FFF8EC', earInner: '#F0B4B0',
            nose: '#8C625B', collar: '#3B8C5A', hardware: '#E0AF4E', glow: '#FF9E2C'
        },
        ebony_violet: {
            coat: '#6B6578', veil: '#484356', belly: '#EAE6F2', earInner: '#D89AA8',
            nose: '#403445', collar: '#2F6FD6', hardware: '#D4A24C', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.silver_gray;
    const charmGlowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.205 * S,
        headLen: 0.205 * S,
        craniumW: 0.238 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.102 * S,
        chestRy: 0.098 * S,
        legLen: 0.098 * S,
        hipY: 0.142 * S,
        frontZ: bodyLength * 0.29 * S,
        rearZ: -bodyLength * 0.29 * S,
        earWScale: earStyle === 'wide_dish' ? 1.18 : 1.0,
        earHScale: earStyle === 'wide_dish' ? 1.12 : (earStyle === 'folded_tip' ? 0.94 : 1.0)
    });

    const matCoat = makeMat('mat_chinchilla_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.50, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matVeil = makeMat('mat_chinchilla_veil', 'organic_skin', {
        color: pal.veil, roughness: 0.52, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.07
    });
    const matBelly = makeMat('mat_chinchilla_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matEarInner = makeMat('mat_chinchilla_ear_inner', 'organic_skin', {
        color: pal.earInner, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach'
    });
    const matNose = makeMat('mat_chinchilla_nose', 'organic_skin', {
        color: pal.nose, roughness: 0.34, metalness: 0.04
    });
    const matEye = makeMat('mat_chinchilla_eye', 'glass_clear', {
        color: '#171920', roughness: 0.07, metalness: 0.10
    });
    const matCatchlight = makeMat('mat_chinchilla_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_chinchilla_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matWhisker = makeMat('mat_chinchilla_whisker', 'secondary_trim', {
        color: '#EEF2F7', roughness: 0.44, metalness: 0.02
    });
    const matCollar = makeMat('mat_chinchilla_collar', 'cloth_accent', {
        color: pal.collar, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matHardware = makeMat('mat_chinchilla_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.85
    });
    const matCharmGlow = makeMat('mat_chinchilla_charm_glow', 'emissive_core', {
        color: pal.hardware, roughness: 0.22, metalness: 0.48,
        emissive: charmGlowHex, emissiveIntensity: nightMode ? 1.4 : 0.14,
        dayEmissive: charmGlowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: charmGlowHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_chinchilla_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#E6B84C';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#9A6F22';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#5A3A22';
        ctx.beginPath();
        ctx.ellipse(cx, cy + h * 0.08, w * 0.15, h * 0.12, 0, 0, Math.PI * 2);
        ctx.fill();
        for (const [dx, dy] of [[-0.16, -0.09], [0, -0.16], [0.16, -0.09]]) {
            ctx.beginPath();
            ctx.arc(cx + dx * w, cy + dy * h, w * 0.065, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silver_gray;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chinchilla_coat) matByName.mat_chinchilla_coat.color.set(p.coat);
        if (matByName.mat_chinchilla_veil) matByName.mat_chinchilla_veil.color.set(p.veil);
        if (matByName.mat_chinchilla_belly) matByName.mat_chinchilla_belly.color.set(p.belly);
        if (matByName.mat_chinchilla_ear_inner) matByName.mat_chinchilla_ear_inner.color.set(p.earInner);
        if (matByName.mat_chinchilla_nose) matByName.mat_chinchilla_nose.color.set(p.nose);
        if (matByName.mat_chinchilla_collar) matByName.mat_chinchilla_collar.color.set(p.collar);
        if (matByName.mat_chinchilla_hardware) matByName.mat_chinchilla_hardware.color.set(p.hardware);
        if (matByName.mat_chinchilla_charm_glow) {
            matByName.mat_chinchilla_charm_glow.color.set(p.hardware);
            setDayEmissive(matByName.mat_chinchilla_charm_glow, g, 0.14);
            setNightEmissive(matByName.mat_chinchilla_charm_glow, g, 1.4);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.97, 1.02, 0.016 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoMesh = markNamedPart(makeMesh('chinchilla_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const veilGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.72, L.halfL * 0.56, {
        segZ: 14, segA: 16, spanAngleDeg: 112, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('chinchilla_dorsal_veil', veilGeo, matVeil));
    veilGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.40, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.88 });
    const bellyPatch = makeMesh('chinchilla_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.82);
    const ruffGeo = makeSmoothBlob(0.056 * S, { wSeg: 12, hSeg: 10, amp: 0.03, scaleX: 1.18, scaleY: 0.78, scaleZ: 0.68, seed: 11 });
    const chestRuff = makeMesh('chinchilla_chest_ruff', ruffGeo, matBelly);
    chestRuff.position.set(0, sFront.cy - 0.012 * S, L.halfL * 0.82);
    bodyPivot.add(chestRuff);
    ruffGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.44, L.halfL * 0.70], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.056 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.08, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('chinchilla_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.145 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`chinchilla_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`chinchilla_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.23, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`chinchilla_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.20, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 29, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.28, scaleY: 0.82, scaleZ: 0.74 });
    const noseMesh = makeMesh('chinchilla_nose', noseGeo, matNose, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.88, scaleZ: 0.78 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`chinchilla_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.042 * S, L.headLen * 0.40], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    }));
    const tongueGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.15 });
    const tongueMesh = makeMesh('chinchilla_tongue', tongueGeo, matEarInner, false);
    tongueMesh.position.set(0, -0.004 * S, 0.006 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const teethGeo = makeRoundedBox(0.013 * S, 0.010 * S, 0.007 * S, 0.0025 * S, 2, 2.2);
    const teethMesh = makeMesh('chinchilla_teeth', teethGeo, matBelly, false);
    teethMesh.position.set(0, 0.002 * S, 0.011 * S);
    jawPivot.add(teethMesh);
    teethGeo.dispose();

    const blushGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.72, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`chinchilla_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [idx, cfg] of [
            { dy: 0.006, dz: -0.006, len: 0.068, drop: 0.004 },
            { dy: 0.0, dz: -0.012, len: 0.076, drop: -0.005 },
            { dy: -0.006, dz: -0.010, len: 0.062, drop: -0.014 }
        ].entries()) {
            const wPts = [
                [sgn * 0.022 * S, (-0.026 + cfg.dy) * S, L.headLen * 0.44],
                [sgn * (0.022 + cfg.len * 0.52) * S, (-0.026 + cfg.dy + cfg.drop * 0.4) * S, L.headLen * 0.44 + cfg.dz * S],
                [sgn * (0.022 + cfg.len) * S, (-0.026 + cfg.dy + cfg.drop) * S, L.headLen * 0.44 + cfg.dz * 2.1 * S]
            ];
            const wGeo = makeTaperedTube(wPts, [0.0022 * S, 0.0014 * S, 0.0007 * S], 8, 6);
            const wMesh = makeMesh(`chinchilla_whisker_${side}${idx + 1}`, wGeo, matWhisker, false);
            wMesh.userData.aoOccluder = false;
            headPivot.add(wMesh);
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

    const ew = 0.056 * S * L.earWScale;
    const eh = 0.118 * S * L.earHScale;
    const earOuterPts = [
        [-ew * 0.52, 0],
        [ew * 0.52, 0],
        [ew * 0.96, eh * 0.42],
        [ew * 0.72, eh * 0.88],
        [0, eh],
        [-ew * 0.72, eh * 0.88],
        [-ew * 0.96, eh * 0.42]
    ];
    const earInnerPts = [
        [-ew * 0.34, eh * 0.10],
        [ew * 0.34, eh * 0.10],
        [ew * 0.66, eh * 0.44],
        [ew * 0.48, eh * 0.78],
        [0, eh * 0.86],
        [-ew * 0.48, eh * 0.78],
        [-ew * 0.66, eh * 0.44]
    ];
    const earOuterGeo = makeBeveledExtrude(earOuterPts, 0.022 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.018 * S });
    const earInnerGeo = makeBeveledExtrude(earInnerPts, 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.012 * S });
    const earTuftGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.2, scaleY: 0.85, scaleZ: 0.8 });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.072 * S, 0.068 * S, -0.008 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 22], z: [-28, 28] }
        }));
        const asymTiltZ = side === 'l' ? 0.44 : -0.26;
        const foldPitchX = (earStyle === 'folded_tip' && side === 'r') ? 0.34 : 0.08;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [foldPitchX, sgn * 0.20, asymTiltZ], [0, 0, 0], { isPreview: false });

        const outerM = makeMesh(`chinchilla_ear_${side}`, earOuterGeo, matCoat);
        outerM.position.set(0, -0.020 * S, 0);
        earOff.add(outerM);

        const innerM = makeMesh(`chinchilla_ear_inner_${side}`, earInnerGeo, matEarInner, false);
        innerM.position.set(0, -0.018 * S, 0.010 * S);
        earOff.add(innerM);

        const tuftM = makeMesh(`chinchilla_ear_tuft_${side}`, earTuftGeo, matBelly);
        tuftM.position.set(-sgn * 0.012 * S, 0.002 * S, 0.014 * S);
        earOff.add(tuftM);
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();
    earTuftGeo.dispose();

    if (hasAccessory) {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.088 * S,
                0.036 * S - Math.cos(a) * 0.022 * S,
                L.halfL * 0.64 + Math.cos(a) * 0.076 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('chinchilla_collar', collarGeo, matCollar));
        collarGeo.dispose();

        const bowLoopGeo = makeBeveledExtrude([[0, 0], [0.032 * S, 0.016 * S], [0.034 * S, -0.016 * S]], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S });
        const bowBaseX = 0.052 * S;
        const bowBaseY = 0.024 * S;
        const bowBaseZ = L.halfL * 0.64 + 0.068 * S;
        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const loopM = makeMesh(`chinchilla_bow_${tag}`, bowLoopGeo, matCollar);
            loopM.position.set(bowBaseX, bowBaseY, bowBaseZ);
            loopM.rotation.set(0.12, 0.55, sgn > 0 ? 0.12 : Math.PI - 0.12);
            bodyPivot.add(loopM);
        }
        bowLoopGeo.dispose();

        const knotGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.01 });
        const knotM = makeMesh('chinchilla_bow_knot', knotGeo, matCollar);
        knotM.position.set(bowBaseX, bowBaseY, bowBaseZ + 0.004 * S);
        bodyPivot.add(knotM);
        knotGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.010 * S, 0.0028 * S, 6, 12);
        const ringM = makeMesh('chinchilla_charm_ring', ringGeo, matHardware, false);
        ringM.position.set(-0.008 * S, 0.014 * S, L.halfL * 0.64 + 0.084 * S);
        bodyPivot.add(ringM);
        ringGeo.dispose();

        const rTag = 0.019 * S;
        const tagGeo = makeLatheProfile([[0, -0.004 * S], [rTag, -0.004 * S], [rTag, 0.004 * S], [0, 0.004 * S]], 14);
        const tagDisc = makeMesh('chinchilla_tag_disc', tagGeo, matHardware);
        tagDisc.rotation.x = Math.PI * 0.5;
        tagDisc.position.set(-0.008 * S, -0.004 * S, L.halfL * 0.64 + 0.086 * S);
        bodyPivot.add(tagDisc);
        tagGeo.dispose();

        mountSurfaceDecal('chinchilla_tag_decal', tagDisc, matTagDecal, [rTag * 1.72, rTag * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0018 * S, parent: tagDisc
        });

        const starPts = [];
        for (let i = 0; i < 10; i++) {
            const rad = i % 2 === 0 ? 0.014 * S : 0.0065 * S;
            const a = (i / 10) * Math.PI * 2 - Math.PI * 0.5;
            starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        const starGeo = makeBeveledExtrude(starPts, 0.007 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.0015 * S });
        const starCharm = makeMesh('chinchilla_charm_star', starGeo, matCharmGlow, false);
        starCharm.position.set(bowBaseX + 0.006 * S, bowBaseY - 0.014 * S, bowBaseZ + 0.010 * S);
        starCharm.rotation.y = 0.45;
        bodyPivot.add(starCharm);
        starGeo.dispose();
    }

    const frontPawGeo = makeRoundedBox(0.048 * S, 0.028 * S, 0.056 * S, 0.012 * S, 2, 2.3);
    const rearPawGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.072 * S, 0.014 * S, 2, 2.3);
    const padGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.25, scaleY: 0.55, scaleZ: 1.1 });

    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pawDrop = prefix === 'f' ? 0.021 * S : 0.024 * S;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - pawDrop);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: (prefix === 'r' ? 0.036 : 0.032) * S,
                rJoint: (prefix === 'r' ? 0.030 : 0.026) * S,
                rEnd: 0.023 * S,
                chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.60), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const pawMesh = makeMesh(`chinchilla_paw_${prefix}${side}`, prefix === 'f' ? frontPawGeo : rearPawGeo, matBelly);
            pawMesh.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.007 * S, leg.endLocalPos[2] + (prefix === 'r' ? 0.015 : 0.009) * S);
            leg.lowerBone.add(pawMesh);

            const padMesh = makeMesh(`chinchilla_paw_pad_${prefix}${side}`, padGeo, matEarInner, false);
            padMesh.position.set(0, -0.002 * S, (prefix === 'r' ? 0.026 : 0.020) * S);
            pawMesh.add(padMesh);
        }
    }
    frontPawGeo.dispose();
    rearPawGeo.dispose();
    padGeo.dispose();

    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.024 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    }));
    const tailPts = [
        [0, 0, 0.016 * S],
        [0, 0.032 * S, -0.056 * S],
        [0, 0.105 * S, -0.095 * S],
        [0, 0.168 * S, -0.048 * S]
    ];
    const tailRadii = [0.030 * S, 0.048 * S, 0.046 * S, 0.026 * S];
    const tailRes = makeSkinnedTube('chinchilla_tail', tailPts, tailRadii, matVeil, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 18, radialSeg: 12
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    const tailPlumeGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.92, scaleY: 1.15, scaleZ: 1.10, seed: 23 });
    const tailPlume = makeMesh('chinchilla_tail_plume', tailPlumeGeo, matBelly);
    tailPlume.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1] - 0.010 * S, tailRes.tipLocalPos[2] + 0.008 * S);
    tailRes.tipBone.add(tailPlume);
    tailPlumeGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.024 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_chinchilla_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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