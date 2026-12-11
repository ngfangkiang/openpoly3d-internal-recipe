// Asset: savanna_giraffe | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi savanna giraffe with reticulated spots, upright mane, ossicones, and optional expedition gear.

export const meta = {
    id: 'savanna_giraffe',
    name: 'Savanna Giraffe',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wildlife_creature', 'equippable_sockets'],
    sceneTags: ['giraffe', 'savanna', 'wildlife', 'animal', 'quadruped'],
    region: ['africa', 'savanna'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'reticulated_gold', options: ['reticulated_gold', 'masai_ochre', 'albino_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckLength: { type: 'number', group: 'proportion', default: 1.42, min: 1.12, max: 1.72, step: 0.06 },
        ossiconeScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        gearTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Reticulated Tracker', values: { colorway: 'reticulated_gold', accentColor: '', neckLength: 1.42, ossiconeScale: 1.0, gearTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Savanna Calf', values: { colorway: 'masai_ochre', accentColor: '', neckLength: 1.12, ossiconeScale: 0.75, gearTier: 0, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Caravan Bull Giraffe', values: { colorway: 'reticulated_gold', accentColor: '#FF9E2C', neckLength: 1.72, ossiconeScale: 1.35, gearTier: 2, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Twilight Lantern Guide', values: { colorway: 'masai_ochre', accentColor: '#FF9E2C', neckLength: 1.48, ossiconeScale: 1.10, gearTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rare White Giraffe', values: { colorway: 'albino_cream', accentColor: '#00E5FF', neckLength: 1.56, ossiconeScale: 1.20, gearTier: 0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['savanna_acacia_tree', 'african_elephant', 'savanna_watering_hole', 'safari_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeSmoothBlob, makeRoundedBox, makeLatheProfile,
        makeCurvedPatch, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal, blendSeamNormals,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['reticulated_gold', 'masai_ochre', 'albino_cream'], 'reticulated_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckLength = clamp(options.neckLength, 1.12, 1.72, 1.42);
    const ossiconeScale = clamp(options.ossiconeScale, 0.75, 1.35, 1.0);
    const gearTier = clampInt(options.gearTier, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, neckLength, ossiconeScale, gearTier, nightMode, scale: S });

    const PALETTES = {
        reticulated_gold: {
            coat: '#F2C777', spot: '#8F471F', belly: '#FFF2D6', mane: '#4E2A16',
            dark: '#322620', leather: '#6B4226', blanket: '#B83B32', brass: '#D4A24C', glow: '#FF9E2C'
        },
        masai_ochre: {
            coat: '#E5B263', spot: '#663419', belly: '#F7E7C8', mane: '#3B2214',
            dark: '#2C221D', leather: '#5A3A22', blanket: '#2F6F5E', brass: '#C9963B', glow: '#FF9E2C'
        },
        albino_cream: {
            coat: '#F7F2E8', spot: '#DFD2BD', belly: '#FFFFFF', mane: '#C7B89E',
            dark: '#6D6258', leather: '#7D5436', blanket: '#3B6DA8', brass: '#E0B85A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.reticulated_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: 1.24 * S,
        halfL: 0.62 * S,
        chestRx: 0.27 * S,
        chestRy: 0.34 * S,
        hipY: 1.18 * S,
        frontZ: 0.38 * S,
        rearZ: -0.39 * S,
        saddleZ: -0.04 * S,
        neckH: neckLength * S,
        neckFwd: neckLength * 0.34 * S,
        headLen: 0.44 * S,
        craniumW: 0.185 * S,
        craniumH: 0.195 * S,
        snoutW: 0.092 * S,
        snoutH: 0.095 * S,
        ossiconeH: 0.125 * ossiconeScale * S,
        ossiconeScale,
        gearTier
    });

    const matCoat = makeMat('mat_giraffe_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matSpot = makeMat('mat_giraffe_spot', 'primary_surface', {
        color: pal.spot, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_giraffe_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.54, metalness: 0.02, aoMode: 'warm'
    });
    const matMane = makeMat('mat_giraffe_mane', 'cloth_accent', {
        color: pal.mane, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matDark = makeMat('mat_giraffe_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.44, metalness: 0.06, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_giraffe_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBlanket = makeMat('mat_giraffe_blanket', 'cloth_accent', {
        color: pal.blanket, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_giraffe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_giraffe_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalTracker = makeCanvasDecal('decal_giraffe_tag', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3B281A';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF2D6';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.20);
        ctx2d.lineTo(w * 0.62, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.80);
        ctx2d.lineTo(w * 0.38, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SV-04', w * 0.5, h * 0.52, w * 0.52);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.reticulated_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_giraffe_coat) matByName.mat_giraffe_coat.color.set(p.coat);
        if (matByName.mat_giraffe_spot) matByName.mat_giraffe_spot.color.set(p.spot);
        if (matByName.mat_giraffe_belly) matByName.mat_giraffe_belly.color.set(p.belly);
        if (matByName.mat_giraffe_mane) matByName.mat_giraffe_mane.color.set(p.mane);
        if (matByName.mat_giraffe_dark) matByName.mat_giraffe_dark.color.set(p.dark);
        if (matByName.mat_giraffe_leather) matByName.mat_giraffe_leather.color.set(p.leather);
        if (matByName.mat_giraffe_blanket) matByName.mat_giraffe_blanket.color.set(p.blanket);
        if (matByName.mat_giraffe_brass) matByName.mat_giraffe_brass.color.set(p.brass);
        if (matByName.mat_giraffe_glow) {
            matByName.mat_giraffe_glow.color.set(g);
            setDayEmissive(matByName.mat_giraffe_glow, g, 0.18);
            setNightEmissive(matByName.mat_giraffe_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.78, -0.05 * S, {
        dorsalRidge: 0.08,
        sternalKeel: 0.14,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.05, flankTuck: 0.12, haunchFlare: 0.08 }
    });
    const torsoMesh = markNamedPart(makeMesh('giraffe_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const withersGeo = makeSmoothBlob(0.16 * S, { wSeg: 12, hSeg: 10, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.35, amp: 0.03, seed: 11 });
    const withersMesh = makeMesh('giraffe_withers_hump', withersGeo, matCoat);
    withersMesh.position.set(0, sFront.topY - 0.055 * S, L.frontZ * 0.92);
    bodyPivot.add(withersMesh);
    blendSeamNormals(withersMesh, null, torsoMesh, null, 0.09 * S);

    const bellyGeo = makeCurvedPatch(0.30 * S, L.len * 0.62, 0.014 * S, 2.2, 0.45, { segX: 6, segY: 3, oval: 0.85 });
    const bellyPatch = makeMesh('giraffe_belly_patch', bellyGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.012 * S, 0.02 * S);
    bellyPatch.rotation.set(Math.PI * 0.5, 0, 0);
    bodyPivot.add(bellyPatch);

    const torsoSpotSpecs = [
        [0.34, 1.05, 0.085, 0.068], [0.16, 1.32, 0.092, 0.072], [-0.04, 1.12, 0.088, 0.074],
        [-0.24, 1.35, 0.078, 0.064], [-0.38, 0.95, 0.074, 0.060], [0.28, -1.12, 0.096, 0.074],
        [0.08, -1.36, 0.084, 0.066], [-0.14, -1.08, 0.090, 0.072], [-0.32, -1.32, 0.076, 0.062],
        [0.24, 0.38, 0.072, 0.062], [-0.08, -0.35, 0.078, 0.065], [-0.34, 0.30, 0.070, 0.058],
        [0.42, 0.72, 0.076, 0.060], [-0.42, -0.78, 0.068, 0.056]
    ];
    for (const [idx, [zFrac, angRad, wSpot, hSpot]] of torsoSpotSpecs.entries()) {
        const zVal = zFrac * L.len;
        const frame = torsoSpec.evalSurfaceFrameAt(zVal, angRad, -0.004 * S);
        const spotGeo = makeSmoothBlob(wSpot * S, {
            wSeg: 6, hSeg: 5, amp: 0.14, freq: 2.2,
            scaleX: 1.0, scaleY: 0.22, scaleZ: hSpot / wSpot, seed: 30 + idx * 7
        });
        const spotMesh = makeMesh(`giraffe_torso_spot_${idx + 1}`, spotGeo, matSpot);
        spotMesh.position.set(...frame.pos);
        spotMesh.rotation.set(...frame.rotLongitudinal);
        spotMesh.rotateY((rand() - 0.5) * 0.45);
        bodyPivot.add(spotMesh);
    }

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.028 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'giraffe_neck',
        zNeck: L.halfL * 0.78,
        embedChest: 0.06 * S,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.165 * S,
        rMid: 0.112 * S,
        rTip: 0.080 * S,
        aspect: 1.18,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    for (let i = 0; i < 8; i++) {
        const u = 0.08 + (i / 7) * 0.78;
        const info = neckRes.evalNeckAt(u, 0.006 * S);
        const tuftH = (0.048 + (1 - Math.abs(u - 0.45)) * 0.024) * S;
        const tuftGeo = makeRoundedBox(0.032 * S, tuftH, 0.082 * S, 0.010 * S, 1, 2.3, 0.62);
        const tuft = makeMesh(`giraffe_mane_tuft_${i + 1}`, tuftGeo, matMane);
        tuft.position.set(info.localPos[0], info.localPos[1] + tuftH * 0.25, info.localPos[2] - 0.014 * S);
        tuft.rotation.set(-0.32 + (rand() - 0.5) * 0.12, 0, (rand() - 0.5) * 0.08);
        info.bone.add(tuft);
    }

    const neckSpotSpecs = [
        [0.16, 1.35, 0.062], [0.24, -1.40, 0.060], [0.36, 1.55, 0.056],
        [0.48, -1.25, 0.054], [0.60, 1.45, 0.048], [0.72, -1.50, 0.044],
        [0.32, Math.PI, 0.052], [0.58, Math.PI, 0.044]
    ];
    for (const [idx, [u, angRad, rSpot]] of neckSpotSpecs.entries()) {
        const surf = neckRes.evalNeckSurfaceAt(u, angRad, -0.003 * S);
        const nSpotGeo = makeSmoothBlob(rSpot * S, {
            wSeg: 6, hSeg: 5, amp: 0.12, freq: 2.1,
            scaleX: 0.26, scaleY: 1.15, scaleZ: 0.92, seed: 80 + idx * 5
        });
        const nSpot = makeMesh(`giraffe_neck_spot_${idx + 1}`, nSpotGeo, matSpot);
        nSpot.position.set(...surf.localPos);
        nSpot.rotation.set(surf.rotX, Math.atan2(surf.surfaceNormal[0], surf.surfaceNormal[2]) + Math.PI * 0.5, 0);
        surf.bone.add(nSpot);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 34], y: [-48, 48], z: [-18, 18] }
    }));
    const headPitch = 0.58;
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('giraffe_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, trim: matMane, nostril: matDark
    }, {
        faceHost: headOffset,
        archetypeRole: 'equine_horse',
        pupilShape: 'horizontal',
        irisColor: '#4A2C16',
        hasArticulatedJaw: false
    });

    const muzzleTipPt = evalCreatureHeadPoint(headSpec, 0.90, 180, -0.006 * S);
    const chinGeo = makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.22, seed: 101 });
    const chinMesh = makeMesh('giraffe_muzzle_chin', chinGeo, matBelly);
    chinMesh.position.set(0, muzzleTipPt[1] - 0.004 * S, muzzleTipPt[2] - 0.020 * S);
    headOffset.add(chinMesh);

    const browPt = evalCreatureHeadPoint(headSpec, 0.42, 0, -0.006 * S);
    const browBossGeo = makeSmoothBlob(0.028 * ossiconeScale * S, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 0.75, scaleZ: 1.25, seed: 105 });
    const browBoss = makeMesh('giraffe_brow_boss', browBossGeo, matCoat);
    browBoss.position.set(...browPt);
    headOffset.add(browBoss);

    const ossiconeProfile = [
        [0, 0], [0.022 * ossiconeScale * S, 0], [0.018 * ossiconeScale * S, L.ossiconeH * 0.45],
        [0.015 * ossiconeScale * S, L.ossiconeH * 0.85], [0.021 * ossiconeScale * S, L.ossiconeH], [0, L.ossiconeH]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ossPt = evalCreatureHeadPoint(headSpec, 0.22, sgn * 28, -0.012 * S);
        const ossGrp = makeOffsetGroup(headOffset, `ossicone_${side}_offset`, {
            rot: [-headPitch * 0.82, 0, -sgn * 0.14],
            pos: ossPt
        });
        const ossShaft = makeMesh(`giraffe_ossicone_${side}`, makeLatheProfile(ossiconeProfile, 10), matCoat);
        ossGrp.add(ossShaft);
        const tuftGeo = makeSmoothBlob(0.024 * ossiconeScale * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.0, scaleY: 0.88, scaleZ: 1.0, seed: side === 'l' ? 111 : 117 });
        const ossTuft = makeMesh(`giraffe_ossicone_tuft_${side}`, tuftGeo, matMane);
        ossTuft.position.set(0, L.ossiconeH + 0.004 * S, 0);
        ossGrp.add(ossTuft);

        const earPt = evalCreatureHeadPoint(headSpec, 0.14, sgn * 68, -0.010 * S);
        const earPivot = markNamedPart(mountPivotAtLocal(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-24, 24], z: [-28, 28] }
        }));
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_pose`, {
            rot: [-headPitch * 0.72, sgn * 0.28, -sgn * 0.92]
        });
        const earOuterGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, scaleX: 0.56, scaleY: 1.28, scaleZ: 0.26, amp: 0.04, seed: side === 'l' ? 121 : 129 });
        const earOuter = makeMesh(`giraffe_ear_outer_${side}`, earOuterGeo, matCoat);
        earOuter.position.set(0, 0.062 * S, 0);
        earOffset.add(earOuter);
        const earInnerGeo = makeSmoothBlob(0.046 * S, { wSeg: 8, hSeg: 6, scaleX: 0.45, scaleY: 1.12, scaleZ: 0.18, seed: side === 'l' ? 131 : 137 });
        const earInner = makeMesh(`giraffe_ear_inner_${side}`, earInnerGeo, matBelly);
        earInner.position.set(0, 0.060 * S, 0.009 * S);
        earOffset.add(earInner);
    }

    const deg = Math.PI / 180;
    let frontLegTotal = 0;
    let rearLegTotal = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 8 : -16;
        const lowerX = isFront ? -10 : 34;
        const ankleX = isFront ? -6 : -18;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegTotal = totalDrop;
        else rearLegTotal = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.095 : 0.102) * S,
                chubbyFlare: 0.16,
                rJoint: 0.054 * S,
                rEnd: 0.042 * S,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
                restAngleXDeg: restX,
                lowerBendXDeg: lowerX,
                ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', {
                primary: matBelly, claw: matDark
            }, { scale: S * 0.90 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        style: 'terrestrial',
        name: 'giraffe_tail',
        points: [[0, 0, 0], [0, -0.22 * S, -0.14 * S], [0, -0.54 * S, -0.17 * S]],
        radii: [0.032 * S, 0.022 * S, 0.015 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-38, 38] } });
    }
    const tasselProfile = [
        [0, 0], [0.018 * S, -0.015 * S], [0.038 * S, -0.065 * S],
        [0.030 * S, -0.115 * S], [0.010 * S, -0.145 * S], [0, -0.155 * S]
    ];
    const tailTassel = markNamedPart(makeMesh('giraffe_tail_tassel', makeLatheProfile(tasselProfile, 10), matMane));
    tailTassel.position.set(0, 0.010 * S, 0);
    tailRes.tipBone.add(tailTassel);

    if (gearTier >= 1) {
        const collarInfo = neckRes.evalNeckAt(0.24, 0);
        const rCollar = collarInfo.radius + 0.016 * S;
        const ringPts = [];
        for (let k = 0; k < 14; k++) {
            const a = (k / 14) * Math.PI * 2;
            ringPts.push([Math.sin(a) * rCollar, 0, Math.cos(a) * rCollar * 1.12]);
        }
        const collarStrap = markNamedPart(makeMesh('giraffe_tracker_collar', makeTaperedTube(ringPts, 0.020 * S, 18, 8, { profile: 'strap', closed: true }), matLeather));
        collarStrap.position.set(collarInfo.localPos[0], collarInfo.localPos[1], collarInfo.localPos[2]);
        collarInfo.bone.add(collarStrap);

        const throatSurf = neckRes.evalNeckSurfaceAt(0.24, Math.PI, 0.024 * S);
        const tagProfile = [
            [0, -0.008 * S], [0.042 * S, -0.008 * S], [0.046 * S, 0],
            [0.042 * S, 0.008 * S], [0, 0.008 * S]
        ];
        const tagDisc = makeMesh('giraffe_tracker_tag', makeLatheProfile(tagProfile, 14), matBrass);
        tagDisc.position.set(throatSurf.localPos[0], throatSurf.localPos[1] - 0.028 * S, throatSurf.localPos[2] + 0.016 * S);
        tagDisc.rotation.set(Math.PI * 0.5, 0, 0);
        throatSurf.bone.add(tagDisc);
        mountSurfaceDecal('giraffe_tag_face', tagDisc, decalTracker, [0.072 * S, 0.072 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S
        });

        const satchelFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.12 * S, -1.12, 0.036 * S);
        const satchelGrp = makeOffsetGroup(bodyPivot, 'giraffe_satchel_r_group', {
            rot: satchelFrame.rotLongitudinal,
            pos: satchelFrame.pos
        });
        const pouchMesh = markNamedPart(makeMesh('giraffe_satchel_pouch', makeRoundedBox(0.16 * S, 0.072 * S, 0.18 * S, 0.018 * S, 2, 2.3), matLeather));
        satchelGrp.add(pouchMesh);
        const flapMesh = makeMesh('giraffe_satchel_flap', makeRoundedBox(0.166 * S, 0.024 * S, 0.12 * S, 0.008 * S, 1, 2.4), matLeather);
        flapMesh.position.set(0, 0.034 * S, 0.024 * S);
        satchelGrp.add(flapMesh);
        const claspMesh = makeMesh('giraffe_satchel_clasp', makeRoundedBox(0.036 * S, 0.028 * S, 0.026 * S, 0.006 * S, 1, 2.5), matBrass);
        claspMesh.position.set(0, 0.020 * S, 0.088 * S);
        satchelGrp.add(claspMesh);
    }

    if (gearTier >= 2) {
        const padMesh = markNamedPart(makeMesh('giraffe_savanna_blanket', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.20 * S, {
            thickness: 0.020 * S, clearance: 0.008 * S, spanAngleDeg: 112
        }), matBlanket));
        bodyPivot.add(padMesh);

        buildSaddleBedroll('giraffe_bedroll_l', torsoSpec, {
            cloth: matBlanket, strap: matLeather, buckle: matBrass
        }, {
            scale: S, zCenter: L.saddleZ - 0.22 * S, placement: 'flank_longitudinal', side: 'l', parent: bodyPivot
        });

        const lanternSurf = neckRes.evalNeckSurfaceAt(0.22, Math.PI * 0.78, 0.044 * S);
        const lanternGrp = makeOffsetGroup(lanternSurf.bone, 'giraffe_lantern_group', {
            pos: [lanternSurf.localPos[0], lanternSurf.localPos[1] - 0.045 * S, lanternSurf.localPos[2] + 0.018 * S]
        });
        const lCapProfile = [
            [0, 0.056 * S], [0.036 * S, 0.044 * S], [0.042 * S, 0.032 * S],
            [0.034 * S, 0.032 * S], [0.034 * S, -0.038 * S], [0.042 * S, -0.044 * S],
            [0.032 * S, -0.054 * S], [0, -0.054 * S]
        ];
        lanternGrp.add(markNamedPart(makeMesh('giraffe_lantern_frame', makeLatheProfile(lCapProfile, 10), matBrass)));
        const lCoreGeo = makeSmoothBlob(0.030 * S, { wSeg: 10, hSeg: 8, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0, seed: 161 });
        lanternGrp.add(markNamedPart(makeMesh('giraffe_lantern_core', lCoreGeo, matGlow)));
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.032 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.13 * S, 0.02 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.05 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });
    const bagSocketPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.12 * S, -1.12, 0.06 * S);
    addSocket('saddlebag_r', bodyPivot, bagSocketPt, [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_giraffe_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(neckRes.neckPivot, { name: 'col_giraffe_neck', type: 'capsule', parentNode: neckRes.neckPivot, layer: 'creature', axis: 'y' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegTotal + rearLegTotal) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegTotal.toFixed(4)),
            rearLegLength: Number(rearLegTotal.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            neckHeight: Number(L.neckH.toFixed(4))
        }
    });
}