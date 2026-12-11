// Asset: kitsune | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02a_pet_companion) | Rig: quadruped_creature | Vinyl Chibi Spirit Fox

export const meta = {
    id: 'kitsune',
    name: 'Kitsune Spirit Fox',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.38, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'kitsune', 'fox', 'spirit', 'shrine', 'kawaii', 'vinyl_chibi'],
    region: ['feudal_japan'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'inari_white', options: ['inari_white', 'autumn_ember', 'celestial_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.23, max: 0.31, step: 0.02 },
        tailCount: { type: 'select', group: 'structure', default: '3', options: ['1', '3', '5'] },
        hasShrineCollar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Inari Kitsune',
            values: { colorway: 'inari_white', accentColor: '', bodyLength: 0.27, tailCount: '3', hasShrineCollar: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Shrine Kit',
            values: { colorway: 'autumn_ember', accentColor: '', bodyLength: 0.23, tailCount: '1', hasShrineCollar: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Five-Tail Elder',
            values: { colorway: 'inari_white', accentColor: '#FF9E2C', bodyLength: 0.31, tailCount: '5', hasShrineCollar: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Kitsunebi Spirit',
            values: { colorway: 'celestial_indigo', accentColor: '#00E5FF', bodyLength: 0.27, tailCount: '5', hasShrineCollar: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wild Ember Fox',
            values: { colorway: 'autumn_ember', accentColor: '#FF3B6B', bodyLength: 0.29, tailCount: '3', hasShrineCollar: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['shrine_torii_gate', 'stone_lantern_toro', 'kitsune_mask_wearable', 'cozy_pet_bed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, makeSkinnedLimb, makeSkinnedTube,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
        makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['inari_white', 'autumn_ember', 'celestial_indigo'], 'inari_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.31, 0.27);
    const tailCount = pick(String(options.tailCount ?? '3'), ['1', '3', '5'], '3');
    const tailNum = Number(tailCount);
    const hasShrineCollar = options.hasShrineCollar !== undefined ? Boolean(options.hasShrineCollar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tailCount, hasShrineCollar, nightMode, scale: S });

    const PALETTES = {
        inari_white: {
            coat: '#FAF5EC', belly: '#FFFDF7', marking: '#C93B4B', earInner: '#F4A6A0',
            collar: '#C93B4B', rope: '#E2C285', bell: '#E0B046', sock: '#C93B4B',
            glow: '#FF9E2C', eye: '#1C1624'
        },
        autumn_ember: {
            coat: '#DF7A3B', belly: '#FFF5E2', marking: '#B83227', earInner: '#F5B8A0',
            collar: '#2F6FD6', rope: '#E6CFA0', bell: '#D4A24C', sock: '#4A3128',
            glow: '#FF9E2C', eye: '#1A1B22'
        },
        celestial_indigo: {
            coat: '#34416B', belly: '#DCE8F7', marking: '#7B6CE8', earInner: '#8FB2E8',
            collar: '#3B8C5A', rope: '#C8D6E8', bell: '#C4D2E0', sock: '#1E2540',
            glow: '#00E5FF', eye: '#141826'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.inari_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.212 * S,
        craniumW: 0.228 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.094 * S,
        chestRy: 0.090 * S,
        legLen: 0.102 * S,
        hipY: 0.144 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        tailNum
    });

    const matCoat = makeMat('mat_kitsune_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_kitsune_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matMarking = makeMat('mat_kitsune_marking', 'cloth_accent', {
        color: pal.marking, roughness: 0.58, metalness: 0.02
    });
    const matEarInner = makeMat('mat_kitsune_ear_inner', 'organic_skin', {
        color: pal.earInner, roughness: 0.54, metalness: 0.0
    });
    const matSock = makeMat('mat_kitsune_sock', 'organic_skin', {
        color: pal.sock, roughness: 0.52, metalness: 0.02
    });
    const matEye = makeMat('mat_kitsune_eye', 'glass_clear', {
        color: pal.eye, roughness: 0.07, metalness: 0.10
    });
    const matCatchlight = makeMat('mat_kitsune_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_kitsune_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matCollar = makeMat('mat_kitsune_collar', 'cloth_accent', {
        color: pal.collar, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matRope = makeMat('mat_kitsune_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.76, metalness: 0.02, microKind: 'woven_basket'
    });
    const matPaper = makeMat('mat_kitsune_shide', 'cloth_accent', {
        color: '#FFF9F0', roughness: 0.86, metalness: 0.0
    });
    const matBell = makeMat('mat_kitsune_bell', 'metal_hardware', {
        color: pal.bell, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.86
    });
    const matSpiritGlow = makeMat('mat_kitsune_spirit_glow', 'emissive_core', {
        color: glowHex, roughness: 0.20, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_kitsune_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.42;
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F6D365';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.56);
        ctx.bezierCurveTo(cx + r * 0.36, cy - r * 0.10, cx + r * 0.32, cy + r * 0.40, cx, cy + r * 0.48);
        ctx.bezierCurveTo(cx - r * 0.32, cy + r * 0.40, cx - r * 0.36, cy - r * 0.10, cx, cy - r * 0.56);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.inari_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kitsune_coat) matByName.mat_kitsune_coat.color.set(p.coat);
        if (matByName.mat_kitsune_belly) matByName.mat_kitsune_belly.color.set(p.belly);
        if (matByName.mat_kitsune_marking) matByName.mat_kitsune_marking.color.set(p.marking);
        if (matByName.mat_kitsune_ear_inner) matByName.mat_kitsune_ear_inner.color.set(p.earInner);
        if (matByName.mat_kitsune_sock) matByName.mat_kitsune_sock.color.set(p.sock);
        if (matByName.mat_kitsune_collar) matByName.mat_kitsune_collar.color.set(p.collar);
        if (matByName.mat_kitsune_rope) matByName.mat_kitsune_rope.color.set(p.rope);
        if (matByName.mat_kitsune_bell) matByName.mat_kitsune_bell.color.set(p.bell);
        if (matByName.mat_kitsune_spirit_glow) {
            matByName.mat_kitsune_spirit_glow.color.set(g);
            setDayEmissive(matByName.mat_kitsune_spirit_glow, g, 0.22);
            setNightEmissive(matByName.mat_kitsune_spirit_glow, g, 1.55);
        }
    });

    // ---- 1. Root & Plump Bean Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.95, 0.99, 0.015 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoMesh = markNamedPart(makeMesh('kitsune_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('kitsune_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const chestRuffGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.4, scaleX: 1.28, scaleY: 0.94, scaleZ: 0.82, seed: 19 });
    const chestRuff = makeMesh('kitsune_chest_ruff', chestRuffGeo, matBelly);
    chestRuff.position.set(0, sFront.cy - 0.014 * S, L.halfL * 0.86);
    bodyPivot.add(chestRuff);
    chestRuffGeo.dispose();

    const dorsalGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.52, L.halfL * 0.42, {
        segZ: 10, segA: 12, spanAngleDeg: 54, thickness: 0.0024 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('kitsune_dorsal_stripe', dorsalGeo, matMarking));
    dorsalGeo.dispose();

    // ---- 2. Embedded Neck, Hero Fox Head & Kawaii Facial Triangle ----
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.062 * S, 0.030 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.14, faceFlatten: 0.09
    });
    const headMesh = markNamedPart(makeMesh('kitsune_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const cheekFluffGeo = makeBeveledExtrude(
        [[-0.014 * S, -0.022 * S], [0.036 * S, -0.012 * S], [0.022 * S, 0.014 * S], [-0.014 * S, 0.020 * S]],
        0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.009 * S }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cf = makeMesh(`kitsune_cheek_fluff_${side}`, cheekFluffGeo, matBelly);
        cf.scale.x = sgn;
        snapToSurface(cf, headMesh, { parent: headPivot, azimuthDeg: sgn * 72, elevationDeg: -14, normalOffset: -0.009 * S });
    }
    cheekFluffGeo.dispose();

    const rEye = 0.138 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.98, 1.04, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const linerGeo = makeBeveledExtrude(
        [[-0.004 * S, -0.005 * S], [0.022 * S, 0.006 * S], [0.014 * S, 0.012 * S], [-0.006 * S, 0.004 * S]],
        0.004 * S, 0.001 * S, { axis: 'z', cornerRadius: 0.002 * S }
    );
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`kitsune_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`kitsune_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`kitsune_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;

        const liner = makeMesh(`kitsune_eyeliner_${side}`, linerGeo, matMarking, false);
        liner.userData.aoOccluder = false;
        liner.scale.x = sgn;
        snapToSurface(liner, headMesh, { parent: headPivot, azimuthDeg: sgn * 38, elevationDeg: -1, normalOffset: -0.0012 * S });
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose(); linerGeo.dispose();

    const crestGeo = makeBeveledExtrude(
        [[0, -0.014 * S], [0.011 * S, -0.002 * S], [0, 0.020 * S], [-0.011 * S, -0.002 * S]],
        0.003 * S, 0.0008 * S, { axis: 'z', cornerRadius: 0.003 * S }
    );
    const crestMesh = makeMesh('kitsune_forehead_crest', crestGeo, matSpiritGlow, false);
    crestMesh.userData.aoOccluder = false;
    snapToSurface(crestMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: 22, normalOffset: -0.0008 * S });
    crestGeo.dispose();

    const browGeo = makeSmoothBlob(0.0075 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 1.45, scaleY: 0.65, scaleZ: 0.35 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const brow = makeMesh(`kitsune_brow_${side}`, browGeo, matMarking, false);
        brow.userData.aoOccluder = false;
        snapToSurface(brow, headMesh, { parent: headPivot, azimuthDeg: sgn * 18, elevationDeg: 14, normalOffset: -0.0012 * S });
    }
    browGeo.dispose();

    const noseGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.22, scaleY: 0.82, scaleZ: 0.78 });
    const noseMesh = makeMesh('kitsune_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.16, scaleY: 0.86, scaleZ: 0.78 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`kitsune_muzzle_${side}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`kitsune_blush_${side}`, blushGeo, matBlush, false);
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
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    // ---- 3. Tall Sculpted Fox Ears with Asymmetric Tilt & Inner Tufts ----
    const earGeo = makeBeveledExtrude(
        [[-0.038 * S, 0], [0.038 * S, 0], [0.022 * S, 0.072 * S], [0, 0.112 * S], [-0.022 * S, 0.072 * S]],
        0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.014 * S }
    );
    const earInnerGeo = makeBeveledExtrude(
        [[-0.021 * S, 0.012 * S], [0.021 * S, 0.012 * S], [0, 0.084 * S]],
        0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S }
    );
    const earTipGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.05, scaleY: 1.25, scaleZ: 0.82 });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.068 * S, 0.070 * S, 0.008 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? 0.34 : -0.17;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.07, sgn * -0.10, tiltZ], [0, 0, 0], { isPreview: false });

        const earMesh = makeMesh(`kitsune_ear_${side}`, earGeo, matCoat);
        earMesh.position.set(0, -0.018 * S, 0);
        earOff.add(earMesh);

        const innerMesh = makeMesh(`kitsune_ear_inner_${side}`, earInnerGeo, matEarInner);
        innerMesh.position.set(0, -0.012 * S, 0.010 * S);
        earOff.add(innerMesh);

        const tipMesh = makeMesh(`kitsune_ear_tip_${side}`, earTipGeo, matMarking);
        tipMesh.position.set(0, 0.082 * S, 0);
        earOff.add(tipMesh);
    }
    earGeo.dispose(); earInnerGeo.dispose(); earTipGeo.dispose();

    // ---- 4. Optional Shimenawa Shrine Collar, Asymmetric Bow, Suzu Bell & Shide ----
    if (hasShrineCollar) {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.086 * S,
                0.036 * S - Math.cos(a) * 0.022 * S,
                L.halfL * 0.64 + Math.cos(a) * 0.074 * S
            ]);
        }
        const ropeGeo = makeTaperedTube(collarPts, 0.013 * S, 18, 8, { closed: true, profile: 'round' });
        bodyPivot.add(makeMesh('kitsune_shimenawa_collar', ropeGeo, matRope));
        ropeGeo.dispose();

        const ribbonBandGeo = makeTaperedTube(collarPts, 0.0085 * S, 16, 6, { closed: true, profile: 'strap' });
        const ribbonBand = makeMesh('kitsune_collar_ribbon', ribbonBandGeo, matCollar);
        ribbonBand.position.set(0, -0.008 * S, 0.004 * S);
        bodyPivot.add(ribbonBand);
        ribbonBandGeo.dispose();

        const rBell = 0.023 * S;
        const bellGeo = new THREE.SphereGeometry(rBell, 12, 10);
        const bellMesh = makeMesh('kitsune_suzu_bell', bellGeo, matBell);
        bellMesh.position.set(0, 0.002 * S, L.halfL * 0.64 + 0.086 * S);
        bodyPivot.add(bellMesh);
        bellGeo.dispose();

        const bellBandGeo = makeLatheProfile(
            [[0, -0.004 * S], [rBell * 1.07, -0.004 * S], [rBell * 1.07, 0.004 * S], [0, 0.004 * S]],
            12
        );
        const bellBand = makeMesh('kitsune_suzu_ring', bellBandGeo, matSpiritGlow, false);
        bellBand.position.set(0, 0.002 * S, L.halfL * 0.64 + 0.086 * S);
        bodyPivot.add(bellBand);
        bellBandGeo.dispose();

        const medalGeo = makeLatheProfile(
            [[0, -0.003 * S], [0.017 * S, -0.003 * S], [0.017 * S, 0.003 * S], [0, 0.003 * S]],
            12
        );
        medalGeo.rotateX(Math.PI * 0.5);
        const medalMesh = makeMesh('kitsune_collar_medallion', medalGeo, matBell);
        medalMesh.position.set(0.044 * S, 0.016 * S, L.halfL * 0.64 + 0.072 * S);
        medalMesh.rotation.y = 0.52;
        bodyPivot.add(medalMesh);
        mountSurfaceDecal('kitsune_medallion_crest', medalMesh, matCrestDecal, [0.029 * S, 0.029 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0035 * S, parent: bodyPivot
        });
        medalGeo.dispose();

        const bowLoopGeo = makeBeveledExtrude(
            [[0, -0.008 * S], [0.036 * S, -0.020 * S], [0.040 * S, 0.016 * S], [0, 0.008 * S]],
            0.011 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S }
        );
        const bowL = makeMesh('kitsune_collar_bow_l', bowLoopGeo, matCollar);
        bowL.position.set(0.068 * S, 0.034 * S, L.halfL * 0.64 + 0.040 * S);
        bowL.rotation.set(0.12, 0.85, 0.20);
        bodyPivot.add(bowL);

        const bowR = makeMesh('kitsune_collar_bow_r', bowLoopGeo, matCollar);
        bowR.scale.x = -1;
        bowR.position.set(0.068 * S, 0.034 * S, L.halfL * 0.64 + 0.040 * S);
        bowR.rotation.set(0.12, 0.85, -0.18);
        bodyPivot.add(bowR);
        bowLoopGeo.dispose();

        const shideGeo = makeBeveledExtrude(
            [[-0.008 * S, 0], [0.008 * S, 0], [0.005 * S, -0.015 * S], [0.013 * S, -0.015 * S], [0.006 * S, -0.036 * S], [-0.008 * S, -0.036 * S], [-0.003 * S, -0.018 * S], [-0.011 * S, -0.018 * S]],
            0.003 * S, 0.0008 * S, { axis: 'z', cornerRadius: 0.001 * S }
        );
        for (const [idx, [sx, sz, ry]] of [[-0.056 * S, 0.062 * S, -0.62], [0.058 * S, -0.050 * S, 2.35]].entries()) {
            const shide = makeMesh(`kitsune_shide_${idx + 1}`, shideGeo, matPaper);
            shide.position.set(sx, 0.020 * S, L.halfL * 0.64 + sz);
            shide.rotation.y = ry;
            bodyPivot.add(shide);
        }
        shideGeo.dispose();
    }

    // ---- 5. Short Plump Skinned Legs, Paws & Fox Sock Cuffs ----
    const pawGeo = makeRoundedBox(0.054 * S, 0.030 * S, 0.062 * S, 0.013 * S, 2, 2.25);
    const sockRingGeo = makeLatheProfile(
        [[0, 0], [0.027 * S, 0], [0.030 * S, 0.014 * S], [0.026 * S, 0.026 * S], [0, 0.026 * S]],
        10
    );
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
                rTop: 0.033 * S, rJoint: 0.027 * S, rEnd: 0.023 * S, chubbyFlare: 0.18, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const sockCuff = makeMesh(`kitsune_sock_${prefix}${side}`, sockRingGeo, matSock);
            sockCuff.position.set(leg.endLocalPos[0], leg.endLocalPos[1] + 0.002 * S, leg.endLocalPos[2]);
            leg.lowerBone.add(sockCuff);

            const paw = makeMesh(`kitsune_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.009 * S);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();
    sockRingGeo.dispose();

    // ---- 6. Plush Multi-Tail Kitsune Fan (1, 3, or 5 Tails) ----
    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.026 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-22, 32], y: [-40, 40] }
    });

    const centerTailPts = [
        [0, 0, 0.022 * S],
        [0, 0.034 * S, -0.058 * S],
        [0, 0.115 * S, -0.108 * S],
        [0, 0.188 * S, -0.072 * S]
    ];
    const centerTailRadii = [0.024 * S, 0.044 * S, 0.050 * S, 0.018 * S];
    const tailRes = makeSkinnedTube('kitsune_tail_center', centerTailPts, centerTailRadii, matCoat, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 16, radialSeg: 10
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-22, 28], y: [-35, 35] }
        });
    }

    const tipFlameGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.92, scaleY: 1.38, scaleZ: 0.92 });
    const centerTip = makeMesh('kitsune_tail_tip_center', tipFlameGeo, matMarking);
    centerTip.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1] + 0.006 * S, tailRes.tipLocalPos[2]);
    tailRes.tipBone.add(centerTip);

    const wispGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const centerWisp = makeMesh('kitsune_tail_wisp_center', wispGeo, matSpiritGlow, false);
    centerWisp.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1] + 0.022 * S, tailRes.tipLocalPos[2]);
    tailRes.tipBone.add(centerWisp);

    if (tailNum >= 3) {
        const fanConfigs = tailNum >= 5
            ? [
                { tag: 'l1', sgn: 1, xSpread: 0.095, yPeak: 0.160, zBack: -0.112, rScale: 0.90 },
                { tag: 'r1', sgn: -1, xSpread: 0.095, yPeak: 0.160, zBack: -0.112, rScale: 0.90 },
                { tag: 'l2', sgn: 1, xSpread: 0.168, yPeak: 0.112, zBack: -0.092, rScale: 0.78 },
                { tag: 'r2', sgn: -1, xSpread: 0.168, yPeak: 0.112, zBack: -0.092, rScale: 0.78 }
            ]
            : [
                { tag: 'l1', sgn: 1, xSpread: 0.108, yPeak: 0.154, zBack: -0.106, rScale: 0.90 },
                { tag: 'r1', sgn: -1, xSpread: 0.108, yPeak: 0.154, zBack: -0.106, rScale: 0.90 }
            ];

        for (const cfg of fanConfigs) {
            const pts = [
                [cfg.sgn * 0.010 * S, -0.004 * S, 0.022 * S],
                [cfg.sgn * cfg.xSpread * 0.42 * S, cfg.yPeak * 0.28 * S, cfg.zBack * 0.56 * S],
                [cfg.sgn * cfg.xSpread * 0.92 * S, cfg.yPeak * 0.72 * S, cfg.zBack * S],
                [cfg.sgn * cfg.xSpread * 1.02 * S, cfg.yPeak * S, cfg.zBack * 0.68 * S]
            ];
            const rads = [
                0.020 * S * cfg.rScale,
                0.040 * S * cfg.rScale,
                0.044 * S * cfg.rScale,
                0.015 * S * cfg.rScale
            ];
            const sideTailGeo = makeTaperedTube(pts, rads, 14, 9, { capEnds: true });
            tailPivot.add(makeMesh(`kitsune_tail_${cfg.tag}`, sideTailGeo, matCoat));
            sideTailGeo.dispose();

            const tipPos = pts[3];
            const sideTip = makeMesh(`kitsune_tail_tip_${cfg.tag}`, tipFlameGeo, matMarking);
            sideTip.scale.setScalar(cfg.rScale * 0.90);
            sideTip.position.set(tipPos[0], tipPos[1] + 0.004 * S, tipPos[2]);
            tailPivot.add(sideTip);

            const sideWisp = makeMesh(`kitsune_tail_wisp_${cfg.tag}`, wispGeo, matSpiritGlow, false);
            sideWisp.scale.setScalar(cfg.rScale * 0.85);
            sideWisp.position.set(tipPos[0], tipPos[1] + 0.018 * S, tipPos[2]);
            tailPivot.add(sideWisp);
        }
    }
    tipFlameGeo.dispose();
    wispGeo.dispose();

    // ---- 7. Sockets, Analytical Colliders & Finalize ----
    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.034 * S, L.headLen * 0.52], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_kitsune_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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