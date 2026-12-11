// Asset: shiba_inu | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Kawaii vinyl_chibi Shiba Inu with urajiro countershading, maro brows, curled skinned tail & Japanese karakusa bandana

export const meta = {
    id: 'shiba_inu',
    name: 'Shiba Inu',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'shiba', 'shiba_inu', 'dog', 'kawaii', 'vinyl_chibi', 'japanese'],
    region: ['japan'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_shiba', options: ['red_shiba', 'black_tan', 'cream_shiba'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.01 },
        collarStyle: { type: 'select', group: 'structure', default: 'karakusa_bandana', options: ['karakusa_bandana', 'leather_bell', 'none'] },
        hasBackPouch: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Red Shiba',
            values: { colorway: 'red_shiba', accentColor: '', bodyLength: 0.26, collarStyle: 'karakusa_bandana', hasBackPouch: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mame Shiba Pup',
            values: { colorway: 'cream_shiba', accentColor: '', bodyLength: 0.23, collarStyle: 'none', hasBackPouch: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Chonky Hiker Shiba',
            values: { colorway: 'red_shiba', accentColor: '#FF9E2C', bodyLength: 0.30, collarStyle: 'karakusa_bandana', hasBackPouch: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Starlight Kuroshiba',
            values: { colorway: 'black_tan', accentColor: '#00E5FF', bodyLength: 0.26, collarStyle: 'leather_bell', hasBackPouch: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Courier Kuroshiba',
            values: { colorway: 'black_tan', accentColor: '#FF9E2C', bodyLength: 0.28, collarStyle: 'leather_bell', hasBackPouch: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cozy_shiba_bed', 'ceramic_pet_bowl', 'japanese_garden_lantern', 'wooden_pet_house'],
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

    const colorway = pick(options.colorway, ['red_shiba', 'black_tan', 'cream_shiba'], 'red_shiba');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const collarStyle = pick(options.collarStyle, ['karakusa_bandana', 'leather_bell', 'none'], 'karakusa_bandana');
    const hasBackPouch = Boolean(options.hasBackPouch);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, collarStyle, hasBackPouch, nightMode, scale: S });

    const PALETTES = {
        red_shiba: {
            coat: '#D9853B',
            saddle: '#B86426',
            urajiro: '#FFF6E5',
            earInner: '#F4C6A8',
            bandana: '#2E6F40',
            bandanaVine: '#EEF5FB',
            leather: '#5A3A22',
            pouch: '#C93B4B',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        black_tan: {
            coat: '#343842',
            saddle: '#23262E',
            urajiro: '#E8BC84',
            earInner: '#D4A07A',
            bandana: '#C93B4B',
            bandanaVine: '#FFF6E5',
            leather: '#6E4726',
            pouch: '#2F6FD6',
            brass: '#E2B454',
            glow: '#00E5FF'
        },
        cream_shiba: {
            coat: '#F3E3C8',
            saddle: '#DFC59B',
            urajiro: '#FFFDF8',
            earInner: '#F7D2BE',
            bandana: '#2F6FD6',
            bandanaVine: '#FFF6E5',
            leather: '#7A5030',
            pouch: '#3B8C5A',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_shiba;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.205 * S,
        headLen: 0.21 * S,
        craniumW: 0.236 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.096 * S,
        chestRy: 0.093 * S,
        legLen: 0.104 * S,
        hipY: 0.146 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        collarY: 0.044 * S,
        collarZ: bodyLength * 0.33 * S
    });

    const matCoat = makeMat('mat_shiba_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matSaddle = makeMat('mat_shiba_saddle', 'organic_skin', {
        color: pal.saddle, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matUrajiro = makeMat('mat_shiba_urajiro', 'organic_skin', {
        color: pal.urajiro, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matEarInner = makeMat('mat_shiba_ear_inner', 'organic_skin', {
        color: pal.earInner, roughness: 0.50, metalness: 0.0
    });
    const matEye = makeMat('mat_shiba_eye', 'glass_clear', {
        color: '#191C22', roughness: 0.07, metalness: 0.10
    });
    const matCatchlight = makeMat('mat_shiba_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_shiba_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matTongue = makeMat('mat_shiba_tongue', 'organic_skin', {
        color: '#F27D88', roughness: 0.38, metalness: 0.02
    });
    const matPawPad = makeMat('mat_shiba_paw_pad', 'organic_skin', {
        color: '#6E4C46', roughness: 0.62, metalness: 0.02
    });
    const matBandana = makeMat('mat_shiba_bandana', 'cloth_accent', {
        color: pal.bandana, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_shiba_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matPouch = makeMat('mat_shiba_pouch', 'cloth_accent', {
        color: pal.pouch, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_shiba_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBellGlow = makeMat('mat_shiba_bell_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.20,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matKarakusaDecal = makeCanvasDecal('mat_shiba_karakusa_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.bandanaVine;
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        const centers = [
            [w * 0.28, h * 0.34, w * 0.14],
            [w * 0.72, h * 0.34, w * 0.14],
            [w * 0.50, h * 0.64, w * 0.16]
        ];
        for (const [cx, cy, r] of centers) {
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0.25 * Math.PI, 1.85 * Math.PI);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx + r * 0.22, cy - r * 0.12, r * 0.45, 0, 1.55 * Math.PI);
            ctx.stroke();
        }
    }, { size: 256, roughness: 0.76, metalness: 0.0, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_shiba;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shiba_coat) matByName.mat_shiba_coat.color.set(p.coat);
        if (matByName.mat_shiba_saddle) matByName.mat_shiba_saddle.color.set(p.saddle);
        if (matByName.mat_shiba_urajiro) matByName.mat_shiba_urajiro.color.set(p.urajiro);
        if (matByName.mat_shiba_ear_inner) matByName.mat_shiba_ear_inner.color.set(p.earInner);
        if (matByName.mat_shiba_bandana) matByName.mat_shiba_bandana.color.set(p.bandana);
        if (matByName.mat_shiba_leather) matByName.mat_shiba_leather.color.set(p.leather);
        if (matByName.mat_shiba_pouch) matByName.mat_shiba_pouch.color.set(p.pouch);
        if (matByName.mat_shiba_brass) matByName.mat_shiba_brass.color.set(p.brass);
        if (matByName.mat_shiba_bell_glow) {
            matByName.mat_shiba_bell_glow.color.set(g);
            setDayEmissive(matByName.mat_shiba_bell_glow, g, 0.18);
            setNightEmissive(matByName.mat_shiba_bell_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 0.99, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoMesh = markNamedPart(makeMesh('shiba_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.66, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('shiba_belly_patch', bellyGeo, matUrajiro);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0.004 * S);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const chestFluffGeo = makeSmoothBlob(0.058 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.08, scaleY: 0.96, scaleZ: 0.68 });
    const chestFluff = makeMesh('shiba_chest_fluff', chestFluffGeo, matUrajiro);
    chestFluff.position.set(0, sFront.cy - 0.008 * S, L.halfL * 0.78);
    bodyPivot.add(chestFluff);
    chestFluffGeo.dispose();

    const saddleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.56, L.halfL * 0.50, {
        segZ: 10, segA: 12, spanAngleDeg: 108, thickness: 0.0025 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('shiba_back_marking', saddleGeo, matSaddle));
    saddleGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.70], {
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
        snoutProtrude: 0.11,
        faceFlatten: 0.09
    });
    const headMesh = markNamedPart(makeMesh('shiba_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const cheekTuftGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.05, scaleY: 0.76, scaleZ: 0.72 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tuft = makeMesh(`shiba_cheek_fluff_${side}`, cheekTuftGeo, matUrajiro);
        snapToSurface(tuft, headMesh, { parent: headPivot, azimuthDeg: sgn * 56, elevationDeg: -22, normalOffset: -0.018 * S });
    }
    cheekTuftGeo.dispose();

    const rEye = 0.138 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`shiba_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`shiba_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`shiba_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const browDotGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.42 });
    const browMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const brow = makeMesh(`shiba_brow_dot_${side}`, browDotGeo, matUrajiro, false);
        brow.userData.aoOccluder = false;
        snapToSurface(brow, headMesh, { parent: headPivot, azimuthDeg: sgn * 21, elevationDeg: 18, normalOffset: -0.0012 * S });
        browMeshes[side] = brow;
    }
    browDotGeo.dispose();

    const noseGeo = makeSmoothBlob(0.0155 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.28, scaleY: 0.84, scaleZ: 0.78 });
    const noseMesh = makeMesh('shiba_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.0012 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.90, scaleZ: 0.80 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`shiba_muzzle_${side}`, puffGeo, matUrajiro);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.007 * S });
    }
    puffGeo.dispose();

    const chinGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.68 });
    const chinMesh = makeMesh('shiba_chin', chinGeo, matUrajiro);
    snapToSurface(chinMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -31, normalOffset: -0.006 * S });
    chinGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.036 * S, L.headLen * 0.34], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    }));
    const tongueGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.92, scaleY: 0.48, scaleZ: 1.28 });
    const tongueMesh = makeMesh('shiba_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, -0.004 * S, 0.034 * S);
    tongueMesh.rotation.x = 0.22;
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const blushGeo = makeSmoothBlob(0.0165 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.72, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`shiba_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 40, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH,
        isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: browMeshes.l, partRole: 'brow_l' },
            { mesh: browMeshes.r, partRole: 'brow_r' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const earOuterGeo = makeBeveledExtrude(
        [[-0.038 * S, 0], [0.038 * S, 0], [0, 0.098 * S]],
        0.025 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.016 * S }
    );
    const earInnerGeo = makeBeveledExtrude(
        [[-0.021 * S, 0.010 * S], [0.021 * S, 0.010 * S], [0, 0.068 * S]],
        0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.068 * S, 0.068 * S, 0.008 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 22], z: [-25, 25] }
        }));
        const tiltZ = side === 'l' ? 0.36 : -0.18;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.10, sgn * 0.14, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`shiba_ear_${side}`, earOuterGeo, matCoat);
        earMesh.position.set(0, -0.016 * S, 0);
        earOff.add(earMesh);
        const earInner = makeMesh(`shiba_ear_inner_${side}`, earInnerGeo, matEarInner, false);
        earInner.position.set(0, -0.012 * S, 0.012 * S);
        earOff.add(earInner);
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    if (collarStyle !== 'none') {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.084 * S,
                L.collarY - Math.cos(a) * 0.022 * S,
                L.collarZ + Math.cos(a) * 0.074 * S
            ]);
        }
        const collarMat = collarStyle === 'karakusa_bandana' ? matBandana : matLeather;
        const collarGeo = makeTaperedTube(collarPts, 0.0145 * S, 18, 8, { closed: true, profile: 'strap', aspect: 1.2 });
        bodyPivot.add(markNamedPart(makeMesh('shiba_collar_band', collarGeo, collarMat)));
        collarGeo.dispose();

        if (collarStyle === 'karakusa_bandana') {
            const bibGeo = makeBeveledExtrude(
                [[-0.058 * S, 0], [0.058 * S, 0], [0, -0.072 * S]],
                0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S }
            );
            const bibMesh = markNamedPart(makeMesh('shiba_bandana_bib', bibGeo, matBandana));
            bibMesh.position.set(0, L.collarY - 0.018 * S, L.collarZ + 0.078 * S);
            bibMesh.rotation.x = -0.34;
            bodyPivot.add(bibMesh);
            bibGeo.dispose();
            mountSurfaceDecal('shiba_bandana_pattern', bibMesh, matKarakusaDecal, [0.072 * S, 0.052 * S], {
                face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.010 * S], conformToSurface: 'auto'
            });
        } else {
            const buckleGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.010 * S, 0.003 * S, 2, 2.2);
            const buckleMesh = makeMesh('shiba_collar_buckle', buckleGeo, matBrass);
            buckleMesh.position.set(-0.074 * S, L.collarY + 0.006 * S, L.collarZ + 0.036 * S);
            buckleMesh.rotation.y = -0.72;
            bodyPivot.add(buckleMesh);
            buckleGeo.dispose();
        }

        const rBell = 0.020 * S;
        const bellX = 0.018 * S;
        const bellY = L.collarY - 0.036 * S;
        const bellZ = L.collarZ + 0.088 * S;
        const bellRingGeo = new THREE.TorusGeometry(0.008 * S, 0.0025 * S, 6, 10);
        const bellRing = makeMesh('shiba_bell_ring', bellRingGeo, matBrass);
        bellRing.position.set(bellX, bellY + rBell * 0.95, bellZ - 0.004 * S);
        bodyPivot.add(bellRing);
        bellRingGeo.dispose();

        const bellGeo = new THREE.SphereGeometry(rBell, 12, 10);
        const bellMesh = markNamedPart(makeMesh('shiba_collar_bell', bellGeo, matBrass));
        bellMesh.position.set(bellX, bellY, bellZ);
        bodyPivot.add(bellMesh);
        bellGeo.dispose();

        const bellCoreGeo = new THREE.SphereGeometry(rBell * 0.42, 8, 6);
        const bellCore = makeMesh('shiba_bell_core', bellCoreGeo, matBellGlow, false);
        bellCore.position.set(bellX, bellY - rBell * 0.25, bellZ + rBell * 0.72);
        bodyPivot.add(bellCore);
        bellCoreGeo.dispose();
    }

    if (hasBackPouch) {
        const packY = sMid.topY + 0.022 * S;
        const packZ = -0.012 * S;
        const packGeo = makeRoundedBox(0.118 * S, 0.056 * S, 0.096 * S, 0.016 * S, 2, 2.3);
        const packMesh = markNamedPart(makeMesh('shiba_back_pouch', packGeo, matPouch));
        packMesh.position.set(0, packY, packZ);
        bodyPivot.add(packMesh);
        packGeo.dispose();

        const flapGeo = makeRoundedBox(0.124 * S, 0.020 * S, 0.082 * S, 0.008 * S, 2, 2.2);
        const flapMesh = makeMesh('shiba_pouch_flap', flapGeo, matLeather);
        flapMesh.position.set(0, packY + 0.024 * S, packZ + 0.006 * S);
        bodyPivot.add(flapMesh);
        flapGeo.dispose();

        const claspGeo = makeRoundedBox(0.020 * S, 0.018 * S, 0.012 * S, 0.003 * S, 2, 2.1);
        const claspMesh = makeMesh('shiba_pouch_clasp', claspGeo, matBrass);
        claspMesh.position.set(0, packY + 0.014 * S, packZ - 0.048 * S);
        bodyPivot.add(claspMesh);
        claspGeo.dispose();

        const rollGeo = makeRoundedBox(0.132 * S, 0.032 * S, 0.034 * S, 0.014 * S, 2, 2.4);
        const rollMesh = makeMesh('shiba_pouch_roll', rollGeo, matBandana);
        rollMesh.position.set(0, packY + 0.040 * S, packZ + 0.016 * S);
        bodyPivot.add(rollMesh);
        rollGeo.dispose();

        const girthPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            girthPts.push([
                Math.sin(a) * (sMid.rx + 0.006 * S),
                sMid.cy + Math.cos(a) * (sMid.ry + 0.006 * S),
                packZ
            ]);
        }
        const girthGeo = makeTaperedTube(girthPts, 0.010 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('shiba_pouch_strap', girthGeo, matLeather));
        girthGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.065 * S, 0.014 * S, 2, 2.25);
    const padGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.15, scaleY: 0.42, scaleZ: 1.15 });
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
                rJoint: 0.028 * S,
                rEnd: 0.024 * S,
                chubbyFlare: 0.22,
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`shiba_paw_${prefix}${side}`, pawGeo, matUrajiro);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            const pad = makeMesh(`shiba_pad_${prefix}${side}`, padGeo, matPawPad, false);
            pad.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.021 * S, leg.endLocalPos[2] + 0.012 * S);
            leg.lowerBone.add(pad);
        }
    }
    pawGeo.dispose();
    padGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.032 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    }));
    const tailRes = makeSkinnedTube(
        'shiba_tail',
        [
            [0, 0, 0.016 * S],
            [0, 0.056 * S, -0.054 * S],
            [0.010 * S, 0.118 * S, -0.028 * S],
            [0.014 * S, 0.112 * S, 0.028 * S]
        ],
        [0.028 * S, 0.039 * S, 0.035 * S, 0.023 * S],
        matCoat,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot, normalHint: [0, 1, 0] }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 30], y: [-40, 40] }
        });
    }
    const tailTipGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.95, scaleY: 0.95, scaleZ: 1.15 });
    const tailTipMesh = makeMesh('shiba_tail_tip', tailTipGeo, matUrajiro);
    tailTipMesh.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1], tailRes.tipLocalPos[2]);
    tailRes.tipBone.add(tailTipMesh);
    tailTipGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.044 * S], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_shiba_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_shiba_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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