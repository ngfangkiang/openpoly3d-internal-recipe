// Asset: origami_paper_fox | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Origami folded-paper chibi fox companion with faceted washi geometry, unified quadruped rig, and facial morphs.

export const meta = {
    id: 'origami_paper_fox',
    name: 'Origami Paper Fox',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'fox', 'origami', 'paper_craft', 'kawaii', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'washi_vermilion', options: ['washi_vermilion', 'sakura_washi', 'indigo_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.01 },
        tailStyle: { type: 'select', group: 'structure', default: 'single_brush', options: ['single_brush', 'twin_kitsune', 'curled_fan'] },
        hasLanternCollar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Washi Vermilion', values: { colorway: 'washi_vermilion', accentColor: '', bodyLength: 0.26, tailStyle: 'single_brush', hasLanternCollar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Origami', values: { colorway: 'sakura_washi', accentColor: '', bodyLength: 0.23, tailStyle: 'curled_fan', hasLanternCollar: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Kitsune', values: { colorway: 'washi_vermilion', accentColor: '#FF9E2C', bodyLength: 0.30, tailStyle: 'twin_kitsune', hasLanternCollar: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Lantern Spirit', values: { colorway: 'indigo_gold', accentColor: '#00E5FF', bodyLength: 0.27, tailStyle: 'twin_kitsune', hasLanternCollar: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sakura Fan', values: { colorway: 'sakura_washi', accentColor: '#FF3B6B', bodyLength: 0.28, tailStyle: 'curled_fan', hasLanternCollar: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['origami_paper_crane', 'tatami_display_mat', 'washi_paper_lantern', 'wooden_shoji_screen'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['washi_vermilion', 'sakura_washi', 'indigo_gold'], 'washi_vermilion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const tailStyle = pick(options.tailStyle, ['single_brush', 'twin_kitsune', 'curled_fan'], 'single_brush');
    const hasLanternCollar = options.hasLanternCollar !== undefined ? Boolean(options.hasLanternCollar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tailStyle, hasLanternCollar, nightMode, scale: S });

    const PALETTES = {
        washi_vermilion: { paper: '#E65B2C', cream: '#FFF6E5', dark: '#2E333B', cord: '#C93B4B', gold: '#E6B84C', glow: '#FF9E2C' },
        sakura_washi: { paper: '#F092A8', cream: '#FFF8F4', dark: '#4A3945', cord: '#B83358', gold: '#E6C265', glow: '#FF3B6B' },
        indigo_gold: { paper: '#35588A', cream: '#F5EFE2', dark: '#1F2633', cord: '#C93B4B', gold: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.washi_vermilion;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.215 * S,
        craniumW: 0.232 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.095 * S,
        chestRy: 0.092 * S,
        legLen: 0.105 * S,
        hipY: 0.145 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        rEye: 0.028 * S
    });

    const creaseGeo = (rawGeo, boost = 0.09) => bakeConvexEdgeHighlight(makeFaceted(rawGeo, true), boost, 0.22);

    const matPaper = makeMat('mat_fox_paper', 'primary_surface', {
        color: pal.paper, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold',
        aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matCream = makeMat('mat_fox_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold',
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matDark = makeMat('mat_fox_dark', 'cloth_accent', {
        color: pal.dark, roughness: 0.72, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matCord = makeMat('mat_fox_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.68, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matGold = makeMat('mat_fox_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86
    });
    const matEye = makeMat('mat_fox_eye', 'glass_clear', {
        color: '#1A1D24', roughness: 0.08, metalness: 0.12
    });
    const matCatchlight = makeMat('mat_fox_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_fox_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.48, metalness: 0.0
    });
    const matLantern = makeMat('mat_fox_lantern', 'emissive_core', {
        color: pal.cream, roughness: 0.22, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalStamp = makeCanvasDecal('decal_fox_hanko', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.56);
        ctx.lineTo(cx + r * 0.44, cy + r * 0.12);
        ctx.lineTo(cx, cy + r * 0.54);
        ctx.lineTo(cx - r * 0.44, cy + r * 0.12);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FOX', cx, cy + r * 0.04, r * 1.1);
    }, { size: 256, clipCircle: true, roughness: 0.84, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.washi_vermilion;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fox_paper) matByName.mat_fox_paper.color.set(p.paper);
        if (matByName.mat_fox_cream) matByName.mat_fox_cream.color.set(p.cream);
        if (matByName.mat_fox_dark) matByName.mat_fox_dark.color.set(p.dark);
        if (matByName.mat_fox_cord) matByName.mat_fox_cord.color.set(p.cord);
        if (matByName.mat_fox_gold) matByName.mat_fox_gold.color.set(p.gold);
        if (matByName.mat_fox_lantern) {
            matByName.mat_fox_lantern.color.set(p.cream);
            setDayEmissive(matByName.mat_fox_lantern, g, 0.18);
            setNightEmissive(matByName.mat_fox_lantern, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.95, 0.98, 0.014 * S, {
        dorsalRidge: 0.008 * S, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = creaseGeo(torsoSpec.makeTorsoGeo({ tubularSeg: 8, radialSeg: 8 }), 0.09);
    const torsoMesh = markNamedPart(makeMesh('fox_torso', torsoGeo, matPaper));
    bodyPivot.add(torsoMesh);
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = creaseGeo(makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.62, 0.007 * S, 1 / (sMid.rx * 1.05), 0, { segX: 4, segY: 4, oval: 0.85 }), 0.06);
    const bellyPatch = makeMesh('fox_belly_fold', bellyGeo, matCream);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const dorsalPadGeo = creaseGeo(makeConformedSaddlePad(torsoSpec, -L.halfL * 0.56, L.halfL * 0.42, {
        segZ: 4, segA: 6, spanAngleDeg: 112, thickness: 0.0028 * S, clearance: -0.0004 * S
    }), 0.08);
    const dorsalPad = markNamedPart(makeMesh('fox_dorsal_fold', dorsalPadGeo, matCream));
    bodyPivot.add(dorsalPad);
    dorsalPadGeo.dispose();

    mountSurfaceDecal('fox_back_hanko', dorsalPad, decalStamp, [0.068 * S, 0.068 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: bodyPivot
    });

    const chestBibGeo = creaseGeo(makeBeveledExtrude([
        [0, -0.062 * S], [0.058 * S, 0.018 * S], [0, 0.044 * S], [-0.058 * S, 0.018 * S]
    ], 0.016 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }), 0.09);
    const chestBib = makeMesh('fox_chest_bib', chestBibGeo, matCream);
    chestBib.position.set(0, sFront.cy - 0.008 * S, L.halfL * 0.86);
    chestBib.rotation.x = -0.26;
    bodyPivot.add(chestBib);
    chestBibGeo.dispose();

    const flankPleatGeo = creaseGeo(makeBeveledExtrude([
        [-0.046 * S, 0], [0.046 * S, -0.012 * S], [0.022 * S, 0.036 * S], [-0.032 * S, 0.028 * S]
    ], 0.012 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }), 0.09);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const shPleat = makeMesh(`fox_shoulder_fold_${side}`, flankPleatGeo, matPaper);
        shPleat.position.set(sgn * (sMid.rx * 0.92), sMid.cy + 0.006 * S, L.frontZ * 0.55);
        shPleat.rotation.y = sgn * 0.14;
        bodyPivot.add(shPleat);

        const hipPleat = makeMesh(`fox_haunch_fold_${side}`, flankPleatGeo, matPaper);
        hipPleat.position.set(sgn * (sMid.rx * 0.90), sMid.cy + 0.004 * S, L.rearZ * 0.72);
        hipPleat.rotation.y = -sgn * 0.16;
        hipPleat.scale.set(0.92, 0.95, 0.95);
        bodyPivot.add(hipPleat);
    }
    flankPleatGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.70], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.056 * S, 0.034 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = creaseGeo(makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.14, faceFlatten: 0.10, tubularSeg: 8, radialSeg: 10
    }), 0.10);
    const headMesh = markNamedPart(makeMesh('fox_head', headGeo, matPaper));
    headPivot.add(headMesh);
    headGeo.dispose();

    const cheekRuffGeo = creaseGeo(makeBeveledExtrude([
        [0, -0.026 * S], [0.054 * S, -0.006 * S], [0.022 * S, 0.028 * S], [-0.012 * S, 0.018 * S]
    ], 0.016 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }), 0.09);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ruff = makeMesh(`fox_cheek_ruff_${side}`, cheekRuffGeo, matCream);
        ruff.scale.x = sgn;
        ruff.position.set(sgn * (L.craniumW * 0.36), -0.028 * S, 0.032 * S);
        ruff.rotation.set(0.08, sgn * 0.32, -sgn * 0.14);
        headPivot.add(ruff);
    }
    cheekRuffGeo.dispose();

    const crownSealGeo = creaseGeo(makeBeveledExtrude([
        [0, -0.018 * S], [0.013 * S, 0], [0, 0.020 * S], [-0.013 * S, 0]
    ], 0.006 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.001 * S, bevelSegments: 1 }), 0.08);
    const crownSeal = makeMesh('fox_forehead_seal', crownSealGeo, matLantern, false);
    snapToSurface(crownSeal, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: 24, normalOffset: 0.001 * S });
    crownSealGeo.dispose();

    const eyeGeo = new THREE.SphereGeometry(L.rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(L.rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(L.rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`fox_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`fox_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-L.rEye * 0.24, L.rEye * 0.28, L.rEye * 0.42);
        const clB = makeMesh(`fox_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(L.rEye * 0.24, -L.rEye * 0.22, L.rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -L.rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = creaseGeo(makeSmoothBlob(0.015 * S, { wSeg: 6, hSeg: 5, amp: 0.01, scaleX: 1.20, scaleY: 0.85, scaleZ: 0.85 }), 0.08);
    const noseMesh = makeMesh('fox_nose', noseGeo, matDark, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.0015 * S });
    noseGeo.dispose();

    const puffGeo = creaseGeo(makeSmoothBlob(0.019 * S, { wSeg: 6, hSeg: 5, amp: 0.01, scaleX: 1.15, scaleY: 0.88, scaleZ: 0.78 }), 0.06);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`fox_muzzle_${side}`, puffGeo, matCream);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.005 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.32, scaleY: 0.70, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`fox_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 40, elevationDeg: -18, normalOffset: -0.001 * S });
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

    const earOuterGeo = creaseGeo(makeBeveledExtrude([
        [-0.040 * S, 0], [0.040 * S, 0], [0, 0.112 * S]
    ], 0.022 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }), 0.10);
    const earInnerGeo = creaseGeo(makeBeveledExtrude([
        [-0.024 * S, 0.010 * S], [0.024 * S, 0.010 * S], [0, 0.072 * S]
    ], 0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }), 0.07);
    const earTipGeo = creaseGeo(makeBeveledExtrude([
        [-0.015 * S, 0.072 * S], [0.015 * S, 0.072 * S], [0, 0.115 * S]
    ], 0.024 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }), 0.09);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.068 * S, 0.066 * S, 0.008 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? 0.34 : -0.16;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.06, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = markNamedPart(makeMesh(`fox_ear_outer_${side}`, earOuterGeo, matPaper));
        earOuter.position.set(0, -0.014 * S, 0);
        const earInner = makeMesh(`fox_ear_inner_${side}`, earInnerGeo, matCream);
        earInner.position.set(0, -0.010 * S, 0.011 * S);
        const earTip = makeMesh(`fox_ear_tip_${side}`, earTipGeo, matDark);
        earTip.position.set(0, -0.014 * S, 0);
        earOff.add(earOuter, earInner, earTip);
    }
    earOuterGeo.dispose(); earInnerGeo.dispose(); earTipGeo.dispose();

    if (hasLanternCollar) {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.084 * S, 0.038 * S - Math.cos(a) * 0.020 * S, L.halfL * 0.65 + Math.cos(a) * 0.074 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 16, 6, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('fox_mizuhiki_collar', collarGeo, matCord)));
        collarGeo.dispose();

        const knotGeo = creaseGeo(makeRoundedBox(0.028 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.1), 0.08);
        const knot = makeMesh('fox_collar_knot', knotGeo, matGold);
        knot.position.set(0.022 * S, 0.016 * S, L.halfL * 0.65 + 0.080 * S);
        knot.rotation.z = -0.18;
        bodyPivot.add(knot);
        knotGeo.dispose();

        const lanternGeo = creaseGeo(new THREE.OctahedronGeometry(0.022 * S, 0), 0.10);
        const lantern = markNamedPart(makeMesh('fox_lantern_charm', lanternGeo, matLantern, false));
        lantern.position.set(0.024 * S, -0.008 * S, L.halfL * 0.65 + 0.088 * S);
        lantern.scale.set(0.88, 1.16, 0.88);
        bodyPivot.add(lantern);
        lanternGeo.dispose();

        const capGeo = creaseGeo(new THREE.CylinderGeometry(0.011 * S, 0.014 * S, 0.008 * S, 6), 0.08);
        const capTop = makeMesh('fox_lantern_cap_top', capGeo, matGold);
        capTop.position.set(0.024 * S, 0.016 * S, L.halfL * 0.65 + 0.088 * S);
        const capBot = makeMesh('fox_lantern_cap_bot', capGeo, matGold);
        capBot.position.set(0.024 * S, -0.032 * S, L.halfL * 0.65 + 0.088 * S);
        bodyPivot.add(capTop, capBot);
        capGeo.dispose();
    }

    const pawGeo = creaseGeo(makeRoundedBox(0.054 * S, 0.030 * S, 0.062 * S, 0.010 * S, 2, 2.15), 0.09);
    const cuffGeo = creaseGeo(new THREE.CylinderGeometry(0.028 * S, 0.033 * S, 0.018 * S, 6), 0.08);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.023 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matPaper, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: 0.033 * S, rJoint: 0.027 * S, rEnd: 0.023 * S, chubbyFlare: 0.18,
                radialSeg: 6, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const cuff = makeMesh(`fox_sock_cuff_${prefix}${side}`, cuffGeo, matDark);
            cuff.position.set(leg.endLocalPos[0], leg.endLocalPos[1] + 0.008 * S, leg.endLocalPos[2]);
            leg.lowerBone.add(cuff);

            const paw = makeMesh(`fox_paw_${prefix}${side}`, pawGeo, matDark);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.009 * S);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose(); cuffGeo.dispose();

    const tailTipGeo = creaseGeo(new THREE.ConeGeometry(0.036 * S, 0.072 * S, 6), 0.10);
    const buildOrigamiTail = (pivotName, bonePrefix, xOffset, yawTilt, pts, radii) => {
        const tPivot = makeBonePivot(pivotName, bodyPivot, [xOffset, sRear.cy + 0.028 * S, -L.halfL * 0.82], {
            role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 35], y: [-45, 45] }
        });
        const tRes = makeSkinnedTube(`fox_${bonePrefix}`, pts, radii, matPaper, {
            boneCount: 3, bonePrefix, parent: tPivot, radialSeg: 6, tubularSeg: 12
        });
        for (const b of tRes.bones) {
            registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
        }
        const tipCap = makeMesh(`fox_${bonePrefix}_tip`, tailTipGeo, matCream);
        tipCap.position.set(tRes.tipLocalPos[0], tRes.tipLocalPos[1], tRes.tipLocalPos[2]);
        tipCap.rotation.set(-0.55, yawTilt, 0);
        tRes.tipBone.add(tipCap);
        return tRes;
    };

    if (tailStyle === 'twin_kitsune') {
        buildOrigamiTail('tail_pivot', 'tail', 0.026 * S, 0.25,
            [[0, 0, 0], [0.028 * S, 0.068 * S, -0.064 * S], [0.048 * S, 0.145 * S, -0.036 * S]],
            [0.026 * S, 0.044 * S, 0.028 * S]);
        buildOrigamiTail('tail_r_pivot', 'tail_r', -0.026 * S, -0.25,
            [[0, 0, 0], [-0.028 * S, 0.068 * S, -0.064 * S], [-0.048 * S, 0.145 * S, -0.036 * S]],
            [0.026 * S, 0.044 * S, 0.028 * S]);
        const ribbonGeo = creaseGeo(makeBeveledExtrude([
            [-0.038 * S, -0.012 * S], [0.038 * S, -0.012 * S], [0.026 * S, 0.014 * S], [-0.026 * S, 0.014 * S]
        ], 0.016 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }), 0.09);
        const tailRibbon = makeMesh('fox_tail_gold_tie', ribbonGeo, matGold);
        tailRibbon.position.set(0, sRear.cy + 0.036 * S, -L.halfL * 0.90);
        bodyPivot.add(tailRibbon);
        ribbonGeo.dispose();
    } else if (tailStyle === 'curled_fan') {
        const fanTail = buildOrigamiTail('tail_pivot', 'tail', 0, 0,
            [[0, 0, 0], [0.018 * S, 0.072 * S, -0.056 * S], [0.032 * S, 0.132 * S, 0.012 * S]],
            [0.028 * S, 0.048 * S, 0.032 * S]);
        const fanGeo = creaseGeo(makeBeveledExtrude([
            [0, 0], [0.052 * S, 0.046 * S], [0, 0.072 * S], [-0.052 * S, 0.046 * S]
        ], 0.014 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }), 0.09);
        const fanPlume = makeMesh('fox_tail_fan_fold', fanGeo, matCream);
        fanPlume.position.set(fanTail.tipLocalPos[0], fanTail.tipLocalPos[1] - 0.010 * S, fanTail.tipLocalPos[2]);
        fanPlume.rotation.x = 0.25;
        fanTail.tipBone.add(fanPlume);
        fanGeo.dispose();
    } else {
        buildOrigamiTail('tail_pivot', 'tail', 0, 0,
            [[0, 0, 0], [0, 0.062 * S, -0.068 * S], [0, 0.138 * S, -0.042 * S]],
            [0.028 * S, 0.048 * S, 0.030 * S]);
    }
    tailTipGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.035 * S, L.headLen * 0.52], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_fox_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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