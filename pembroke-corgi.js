// Asset: pembroke_corgi | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02a_pet_companion) | Rig: quadruped_creature | Unified Vinyl Chibi

export const meta = {
    id: 'pembroke_corgi',
    name: 'Pembroke Welsh Corgi',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'corgi', 'dog', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_white', options: ['red_white', 'tricolor', 'fawn_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.24, max: 0.32, step: 0.02 },
        collarStyle: { type: 'select', group: 'structure', default: 'bandana_bell', options: ['bandana_bell', 'royal_collar', 'none'] },
        hasBackpack: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Corgi', values: { colorway: 'red_white', accentColor: '', bodyLength: 0.28, collarStyle: 'bandana_bell', hasBackpack: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Corgi', values: { colorway: 'fawn_cream', accentColor: '', bodyLength: 0.24, collarStyle: 'none', hasBackpack: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Adventure Loaf', values: { colorway: 'red_white', accentColor: '', bodyLength: 0.32, collarStyle: 'bandana_bell', hasBackpack: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Tri', values: { colorway: 'tricolor', accentColor: '#00E5FF', bodyLength: 0.28, collarStyle: 'royal_collar', hasBackpack: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Royal Scout', values: { colorway: 'tricolor', accentColor: '#FF9E2C', bodyLength: 0.30, collarStyle: 'royal_collar', hasBackpack: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['corgi_plush_bed', 'kibble_food_bowl', 'squeaky_bone_toy', 'wooden_garden_fence'],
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

    const colorway = pick(options.colorway, ['red_white', 'tricolor', 'fawn_cream'], 'red_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.32, 0.28);
    const collarStyle = pick(options.collarStyle, ['bandana_bell', 'royal_collar', 'none'], 'bandana_bell');
    const hasBackpack = Boolean(options.hasBackpack);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, collarStyle, hasBackpack, nightMode, scale: S });

    const PALETTES = {
        red_white: {
            coat: '#D98543', saddle: '#C26C2D', belly: '#FFF7EB', brow: '#FFF2DC',
            innerEar: '#F4B4A8', collar: '#C93B4B', pack: '#3B8C5A', bell: '#E6B84C', glow: '#FF9E2C'
        },
        tricolor: {
            coat: '#D48A4B', saddle: '#36333B', belly: '#FFF7EB', brow: '#E5A25D',
            innerEar: '#EBA69B', collar: '#2F6FD6', pack: '#8C4A32', bell: '#E6B84C', glow: '#00E5FF'
        },
        fawn_cream: {
            coat: '#E4B67E', saddle: '#CE9B60', belly: '#FFFDF7', brow: '#FFF8EC',
            innerEar: '#F7C2B6', collar: '#3B8C5A', pack: '#C95B48', bell: '#E6B84C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.212 * S,
        craniumW: 0.232 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.096 * S,
        chestRy: 0.090 * S,
        legLen: 0.092 * S,
        hipY: 0.132 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        earH: 0.114 * S
    });

    const matCoat = makeMat('mat_corgi_coat', 'organic_skin', { color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matSaddle = makeMat('mat_corgi_saddle', 'organic_skin', { color: pal.saddle, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matBelly = makeMat('mat_corgi_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matBrow = makeMat('mat_corgi_brow', 'organic_skin', { color: pal.brow, roughness: 0.46, metalness: 0.02 });
    const matInnerEar = makeMat('mat_corgi_inner_ear', 'organic_skin', { color: pal.innerEar, roughness: 0.50, metalness: 0.0 });
    const matEye = makeMat('mat_corgi_eye', 'glass_clear', { color: '#1A1D24', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_corgi_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_corgi_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTongue = makeMat('mat_corgi_tongue', 'organic_skin', { color: '#F47C8C', roughness: 0.38, metalness: 0.02 });
    const matCollar = makeMat('mat_corgi_collar', 'cloth_accent', { color: pal.collar, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold' });
    const matPack = makeMat('mat_corgi_pack', 'cloth_accent', { color: pal.pack, roughness: 0.76, metalness: 0.03, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_corgi_leather', 'secondary_trim', { color: '#5A3A22', roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_corgi_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.85 });
    const matBell = makeMat('mat_corgi_bell', 'emissive_core', {
        color: pal.bell, roughness: 0.22, metalness: 0.52,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matPackBadge = makeCanvasDecal('corgi_pack_badge', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.08;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#5A3A22';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.60, w * 0.17, h * 0.14, 0, 0, Math.PI * 2);
        ctx.fill();
        const toes = [[0.32, 0.42], [0.44, 0.34], [0.56, 0.34], [0.68, 0.42]];
        for (const [tx, ty] of toes) {
            ctx.beginPath();
            ctx.ellipse(w * tx, h * ty, w * 0.065, h * 0.08, 0, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.44, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_corgi_coat) matByName.mat_corgi_coat.color.set(p.coat);
        if (matByName.mat_corgi_saddle) matByName.mat_corgi_saddle.color.set(p.saddle);
        if (matByName.mat_corgi_belly) matByName.mat_corgi_belly.color.set(p.belly);
        if (matByName.mat_corgi_brow) matByName.mat_corgi_brow.color.set(p.brow);
        if (matByName.mat_corgi_inner_ear) matByName.mat_corgi_inner_ear.color.set(p.innerEar);
        if (matByName.mat_corgi_collar) matByName.mat_corgi_collar.color.set(p.collar);
        if (matByName.mat_corgi_pack) matByName.mat_corgi_pack.color.set(p.pack);
        if (matByName.mat_corgi_bell) {
            matByName.mat_corgi_bell.color.set(p.bell);
            setDayEmissive(matByName.mat_corgi_bell, g, 0.15);
            setNightEmissive(matByName.mat_corgi_bell, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.00, 0.013 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('corgi_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const saddleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.68, L.halfL * 0.44, {
        segZ: 12, segA: 16, spanAngleDeg: 145, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('corgi_dorsal_saddle', saddleGeo, matSaddle));
    saddleGeo.dispose();

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.40, L.torsoLen * 0.68, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('corgi_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const ruffGeo = makeSmoothBlob(0.068 * S, { wSeg: 12, hSeg: 10, amp: 0.03, scaleX: 1.15, scaleY: 0.95, scaleZ: 0.72 });
    const chestRuff = makeMesh('corgi_chest_ruff', ruffGeo, matBelly);
    chestRuff.position.set(0, sFront.cy - 0.008 * S, L.halfL * 0.78);
    bodyPivot.add(chestRuff);
    ruffGeo.dispose();

    const rumpGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.05, scaleY: 1.12, scaleZ: 0.82 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rump = makeMesh(`corgi_rump_fluff_${side}`, rumpGeo, matBelly);
        rump.position.set(sgn * 0.034 * S, sRear.cy - 0.006 * S, -L.halfL * 0.88);
        bodyPivot.add(rump);
    }
    rumpGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.44, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.056 * S, 0.030 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.12, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('corgi_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const blazeGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 8, amp: 0, scaleX: 0.68, scaleY: 2.35, scaleZ: 0.28 });
    const blazeMesh = makeMesh('corgi_forehead_blaze', blazeGeo, matBelly, false);
    blazeMesh.userData.aoOccluder = false;
    snapToSurface(blazeMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: 18, normalOffset: -0.002 * S });
    blazeGeo.dispose();

    const rEye = 0.14 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`corgi_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`corgi_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`corgi_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const browGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.35 });
    const browMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const br = makeMesh(`corgi_brow_${side}`, browGeo, matBrow, false);
        br.userData.aoOccluder = false;
        snapToSurface(br, headMesh, { parent: headPivot, azimuthDeg: sgn * 24, elevationDeg: 16, normalOffset: -0.001 * S });
        browMeshes[side] = br;
    }
    browGeo.dispose();

    const noseGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.28, scaleY: 0.85, scaleZ: 0.80 });
    const noseMesh = makeMesh('corgi_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -12, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.021 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.88, scaleZ: 0.80 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`corgi_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, L.headLen * 0.36], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    });
    const tongueGeo = makeRoundedBox(0.020 * S, 0.008 * S, 0.022 * S, 0.0035 * S, 2, 2.3);
    const tongueMesh = makeMesh('corgi_tongue', tongueGeo, matTongue, false);
    tongueMesh.rotation.x = 0.28;
    tongueMesh.position.set(0, -0.004 * S, 0.024 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const blushGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`corgi_blush_${side}`, blushGeo, matBlush, false);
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
            { mesh: blushMeshes.r, partRole: 'blush' },
            { mesh: browMeshes.l, partRole: 'brow_l' },
            { mesh: browMeshes.r, partRole: 'brow_r' }
        ]
    });

    const earOuterGeo = makeBeveledExtrude(
        [[-0.044 * S, 0], [0.044 * S, 0], [0.032 * S, L.earH * 0.64], [0, L.earH], [-0.032 * S, L.earH * 0.64]],
        0.026 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.022 * S }
    );
    const earInnerGeo = makeBeveledExtrude(
        [[-0.024 * S, 0.006 * S], [0.024 * S, 0.006 * S], [0.016 * S, L.earH * 0.56], [0, L.earH * 0.80], [-0.016 * S, L.earH * 0.56]],
        0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.072 * S, 0.064 * S, 0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 22], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? 0.44 : -0.26;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.06, -sgn * 0.14, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`corgi_ear_${side}`, earOuterGeo, matCoat);
        earOuter.position.set(0, -0.016 * S, 0);
        const earInner = makeMesh(`corgi_ear_inner_${side}`, earInnerGeo, matInnerEar, false);
        earInner.position.set(0, -0.014 * S, 0.010 * S);
        earOff.add(earOuter, earInner);
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    if (collarStyle !== 'none') {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.084 * S,
                0.036 * S - Math.cos(a) * 0.022 * S,
                L.halfL * 0.65 + Math.cos(a) * 0.076 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('corgi_collar_strap', collarGeo, matCollar));
        collarGeo.dispose();

        if (collarStyle === 'bandana_bell') {
            const bandanaGeo = makeBeveledExtrude(
                [[-0.056 * S, 0.012 * S], [0.056 * S, 0.012 * S], [0, -0.062 * S]],
                0.014 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.012 * S }
            );
            const bandana = makeMesh('corgi_bandana', bandanaGeo, matCollar);
            bandana.rotation.x = -0.26;
            bandana.position.set(0, 0.004 * S, L.halfL * 0.65 + 0.082 * S);
            bodyPivot.add(bandana);
            bandanaGeo.dispose();

            const rBell = 0.021 * S;
            const bell = makeMesh('corgi_collar_bell', new THREE.SphereGeometry(rBell, 12, 8), matBell, false);
            bell.position.set(0.016 * S, 0.002 * S, L.halfL * 0.65 + 0.094 * S);
            bodyPivot.add(bell);
        } else {
            const trimGeo = makeTaperedTube(collarPts, 0.006 * S, 18, 6, { closed: true, profile: 'round' });
            const collarTrim = makeMesh('corgi_collar_trim', trimGeo, matBrass);
            collarTrim.position.set(0, 0.008 * S, 0.003 * S);
            bodyPivot.add(collarTrim);
            trimGeo.dispose();

            const tagGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.010 * S, 0.005 * S, 2, 2.3);
            const tag = makeMesh('corgi_royal_tag', tagGeo, matBell, false);
            tag.rotation.z = 0.14;
            tag.position.set(-0.014 * S, -0.006 * S, L.halfL * 0.65 + 0.088 * S);
            bodyPivot.add(tag);
            tagGeo.dispose();
        }
    }

    if (hasBackpack) {
        const packTopY = sMid.topY + 0.016 * S;
        const packBodyGeo = makeRoundedBox(0.118 * S, 0.062 * S, 0.105 * S, 0.016 * S, 2, 2.3);
        const packBody = makeMesh('corgi_pack_body', packBodyGeo, matPack);
        packBody.position.set(0, packTopY, -0.016 * S);
        bodyPivot.add(packBody);
        packBodyGeo.dispose();

        const packFlapGeo = makeRoundedBox(0.104 * S, 0.018 * S, 0.086 * S, 0.007 * S, 2, 2.2);
        const packFlap = makeMesh('corgi_pack_flap', packFlapGeo, matLeather);
        packFlap.position.set(0, packTopY + 0.032 * S, -0.016 * S);
        bodyPivot.add(packFlap);
        packFlapGeo.dispose();

        mountSurfaceDecal('corgi_pack_decal', packFlap, matPackBadge, [0.044 * S, 0.044 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: bodyPivot
        });

        const buckleGeo = makeRoundedBox(0.024 * S, 0.016 * S, 0.012 * S, 0.003 * S, 2, 2.1);
        const buckle = makeMesh('corgi_pack_buckle', buckleGeo, matBrass);
        buckle.position.set(0.026 * S, packTopY + 0.004 * S, -0.016 * S + 0.052 * S);
        bodyPivot.add(buckle);
        buckleGeo.dispose();

        const girthPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            girthPts.push([Math.cos(a) * (sMid.rx + 0.004 * S), sMid.cy + Math.sin(a) * (sMid.ry + 0.004 * S), -0.016 * S]);
        }
        const girthGeo = makeTaperedTube(girthPts, 0.009 * S, 18, 6, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('corgi_pack_strap', girthGeo, matLeather));
        girthGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.056 * S, 0.030 * S, 0.066 * S, 0.013 * S, 2, 2.25);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.023 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.035 * S, rJoint: 0.029 * S, rEnd: 0.025 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`corgi_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.011 * S);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.026 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRes = makeSkinnedTube(
        'corgi_tail',
        [[0, 0, 0.015 * S], [0, 0.026 * S, -0.028 * S], [0, 0.048 * S, -0.046 * S]],
        [0.026 * S, 0.032 * S, 0.018 * S],
        matCoat,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.032 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_corgi_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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