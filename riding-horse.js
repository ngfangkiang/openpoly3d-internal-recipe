// Asset: riding_horse | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2B quadruped_mount) | Rig: quadruped_creature
// Features: 3-zone countershaded steed torso, digitigrade skinned legs, layered mane, 4-tier tack & asymmetric gear

export const meta = {
    id: 'riding_horse',
    name: 'Riding Horse',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['horse', 'mount', 'steed', 'equine', 'quadruped', 'riding'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'chestnut_bay', options: ['chestnut_bay', 'dapple_gray', 'midnight_black', 'palomino_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.50, min: 1.34, max: 1.66, step: 0.04 },
        tackTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        maneLength: { type: 'number', group: 'structure', default: 1.0, min: 0.5, max: 1.4, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Chestnut Trail Horse', values: { colorway: 'chestnut_bay', accentColor: '', bodyLength: 1.50, tackTier: 2, maneLength: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Mustang', values: { colorway: 'palomino_gold', accentColor: '', bodyLength: 1.34, tackTier: 0, maneLength: 0.5, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Parade Charger', values: { colorway: 'dapple_gray', accentColor: '', bodyLength: 1.66, tackTier: 3, maneLength: 1.4, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Courier', values: { colorway: 'midnight_black', accentColor: '#FF9E2C', bodyLength: 1.54, tackTier: 2, maneLength: 1.15, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Saddled Courser', values: { colorway: 'palomino_gold', accentColor: '#2F6FD6', bodyLength: 1.46, tackTier: 1, maneLength: 0.85, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['trail_rider', 'wooden_stable_barn', 'horse_watering_trough', 'caravan_supply_wagon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, blendSeamNormals,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeSmoothBlob, makeTaperedTube, makeCurvedPatch, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['chestnut_bay', 'dapple_gray', 'midnight_black', 'palomino_gold'], 'chestnut_bay');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.34, 1.66, 1.50);
    const tackTier = clampInt(options.tackTier, 0, 3, 2);
    const maneLength = clamp(options.maneLength, 0.5, 1.4, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tackTier, maneLength, nightMode, scale: S });

    const PALETTES = {
        chestnut_bay: {
            coat: '#8A4E2A', belly: '#B87B50', blaze: '#F5EDE0', mane: '#271B15',
            hoof: '#312A26', leather: '#5A371F', cloth: '#C93B4B', brass: '#D4A24C',
            iron: '#4C5562', iris: '#4E301B', glow: '#FF9E2C'
        },
        dapple_gray: {
            coat: '#D4D6DC', belly: '#ECEEF2', blaze: '#FAFBFC', mane: '#525864',
            hoof: '#3B4048', leather: '#4B3222', cloth: '#2F6FD6', brass: '#DFB256',
            iron: '#7A8696', iris: '#3A4658', glow: '#00E5FF'
        },
        midnight_black: {
            coat: '#2C303A', belly: '#444A58', blaze: '#EAE6DE', mane: '#181A20',
            hoof: '#1E2026', leather: '#3C271E', cloth: '#8B2E3C', brass: '#C99848',
            iron: '#626C7A', iris: '#7A5428', glow: '#FF9E2C'
        },
        palomino_gold: {
            coat: '#C9954A', belly: '#E8C589', blaze: '#FFF8EB', mane: '#F2E7CF',
            hoof: '#4C3D30', leather: '#6B4226', cloth: '#3B8C5A', brass: '#D8A84E',
            iron: '#555E6B', iris: '#5A3A1E', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.chestnut_bay;
    const clothHex = resolveHex(accentColor, pal.cloth);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.29 * S,
        chestRy: 0.34 * S,
        hipY: 0.90 * S,
        frontZ: bodyLength * 0.32 * S,
        rearZ: -bodyLength * 0.32 * S,
        saddleZ: 0.02 * S,
        headLen: 0.49 * S,
        craniumW: 0.205 * S,
        craniumH: 0.225 * S,
        snoutW: 0.112 * S,
        snoutH: 0.118 * S,
        snoutDrop: 0.036 * S,
        headPitch: 0.84,
        neckH: 0.58 * S,
        neckFwd: 0.36 * S,
        rLegTop: 0.108 * S,
        rLegJoint: 0.068 * S,
        rLegEnd: 0.052 * S,
        stirrupDrop: 0.36 * S,
        tackTier,
        maneLength
    });

    const matCoat = makeMat('mat_horse_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.52, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_horse_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.58, metalness: 0.02, aoMode: 'warm'
    });
    const matBlaze = makeMat('mat_horse_blaze', 'organic_skin', {
        color: pal.blaze, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
    });
    const matMane = makeMat('mat_horse_mane', 'cloth_accent', {
        color: pal.mane, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHoof = makeMat('mat_horse_hoof', 'secondary_trim', {
        color: pal.hoof, roughness: 0.42, metalness: 0.04, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_horse_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_horse_cloth', 'cloth_accent', {
        color: clothHex, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_horse_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_horse_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_horse_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('decal_horse_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = pal.leather;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? r * 0.58 : r * 0.26;
            const px = cx + Math.cos(a) * rad;
            const py = cy + Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.chestnut_bay;
        const cHex = rHex(applied.accentColor, p.cloth);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_horse_coat) matByName.mat_horse_coat.color.set(p.coat);
        if (matByName.mat_horse_belly) matByName.mat_horse_belly.color.set(p.belly);
        if (matByName.mat_horse_blaze) matByName.mat_horse_blaze.color.set(p.blaze);
        if (matByName.mat_horse_mane) matByName.mat_horse_mane.color.set(p.mane);
        if (matByName.mat_horse_hoof) matByName.mat_horse_hoof.color.set(p.hoof);
        if (matByName.mat_horse_leather) matByName.mat_horse_leather.color.set(p.leather);
        if (matByName.mat_horse_cloth) matByName.mat_horse_cloth.color.set(cHex);
        if (matByName.mat_horse_brass) matByName.mat_horse_brass.color.set(p.brass);
        if (matByName.mat_horse_iron) matByName.mat_horse_iron.color.set(p.iron);
        if (matByName.mat_horse_glow) {
            matByName.mat_horse_glow.color.set(gHex);
            setDayEmissive(matByName.mat_horse_glow, gHex, 0.16);
            setNightEmissive(matByName.mat_horse_glow, gHex, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.86, 0.96, 0.045 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.045,
        sternalKeel: 0.13,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.05, flankTuck: 0.12, haunchFlare: 0.15 }
    });
    const torsoMesh = markNamedPart(makeMesh('horse_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 24, radialSeg: 18 }), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyPatchGeo = makeCurvedPatch(sMid.rx * 1.15, L.len * 0.56, 0.014 * S, 1.65, 0.25, { segX: 6, segY: 3, oval: 0.72 });
    const bellyPatch = makeMesh('horse_belly_patch', bellyPatchGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.008 * S, -0.02 * S);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);
    bellyPatchGeo.dispose();

    const chestBossGeo = makeSmoothBlob(0.175 * S, { wSeg: 12, hSeg: 9, amp: 0.04, scaleX: 1.18, scaleY: 1.05, scaleZ: 0.82, seed: 17 });
    const chestBoss = makeMesh('horse_pectoral_chest', chestBossGeo, matCoat);
    chestBoss.position.set(0, sFront.cy - 0.04 * S, L.halfL * 0.74);
    bodyPivot.add(chestBoss);
    chestBossGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.145 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.65, scaleY: 1.24, scaleZ: 1.08, seed: 23 + sgn });
        const scapMesh = makeMesh(`horse_scapula_${side}`, scapGeo, matCoat);
        scapMesh.position.set(sgn * (sFront.rx * 0.76), sFront.cy - 0.02 * S, L.frontZ - 0.02 * S);
        bodyPivot.add(scapMesh);
        scapGeo.dispose();

        const haunchGeo = makeSmoothBlob(0.165 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.68, scaleY: 1.22, scaleZ: 1.16, seed: 31 + sgn });
        const haunchMesh = makeMesh(`horse_haunch_${side}`, haunchGeo, matCoat);
        haunchMesh.position.set(sgn * (sRear.rx * 0.76), sRear.cy - 0.01 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunchMesh);
        haunchGeo.dispose();

        bodyPivot.updateMatrixWorld(true);
        blendSeamNormals(scapMesh, scapMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.09 * S);
        blendSeamNormals(haunchMesh, haunchMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.10 * S);
    }

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: L.snoutDrop
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'horse_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.168 * S,
        rMid: 0.132 * S,
        rTip: 0.096 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    const maneLocks = 6;
    for (let i = 0; i < maneLocks; i++) {
        const u = 0.14 + (i / (maneLocks - 1)) * 0.72;
        const info = neckRes.evalNeckAt(u, -0.012 * S);
        const lockLen = (0.14 + Math.sin(u * Math.PI) * 0.08) * L.maneLength * S;
        const lockW = (0.042 + Math.sin(u * Math.PI) * 0.014) * S;
        const swayX = -(0.032 + 0.038 * L.maneLength) * S;
        const jitter = (rand() - 0.5) * 0.012 * S;
        const pts = [
            [0, 0, 0],
            [swayX * 0.45, lockLen * 0.22, -lockLen * 0.34 + jitter],
            [swayX, -lockLen * 0.42, -lockLen * 0.62 + jitter]
        ];
        const lockGeo = makeTaperedTube(pts, [lockW * 0.85, lockW, lockW * 0.24], 8, 6, {
            profile: 'ribbon', aspect: 0.52, normalHint: [1, 0, 0]
        });
        const lockMesh = makeMesh(`horse_mane_lock_${i + 1}`, lockGeo, matMane);
        lockMesh.position.set(...info.localPos);
        info.bone.add(lockMesh);
        lockGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('horse_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, trim: matMane, nostril: matHoof
    }, {
        faceHost: headOffset,
        archetypeRole: 'equine_horse',
        pupilShape: 'horizontal',
        irisColor: pal.iris,
        hasArticulatedJaw: false
    });

    const blazeGeo = makeConformedHeadArmor(headSpec, {
        tStart: 0.18, tEnd: 0.80, segZ: 10, segA: 6,
        spanAngleDeg: 22, thickness: 0.005 * S, clearance: 0.004 * S
    });
    headOffset.add(makeMesh('horse_facial_blaze', blazeGeo, matBlaze));
    blazeGeo.dispose();

    const forelockPts = [
        evalCreatureHeadPoint(headSpec, 0.14, 0, -0.008 * S),
        evalCreatureHeadPoint(headSpec, 0.28, -14, 0.022 * S),
        evalCreatureHeadPoint(headSpec, 0.44, -22, 0.018 * S + 0.022 * L.maneLength * S)
    ];
    const forelockGeo = makeTaperedTube(forelockPts, [0.036 * S, 0.044 * S, 0.014 * S], 8, 6, {
        profile: 'ribbon', aspect: 0.48, normalHint: [0, 1, 0]
    });
    headOffset.add(makeMesh('horse_forelock', forelockGeo, matMane));
    forelockGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.14, sgn * 36, -0.012 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_flick', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-18, 18] }
        }));
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_upright_offset`, {
            rot: [-L.headPitch * 0.78, sgn * 0.14, -sgn * 0.16]
        });
        const earLen = 0.128 * S;
        const earOuterGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.008 * S, earLen * 0.52, 0.008 * S], [sgn * 0.004 * S, earLen, 0.016 * S]],
            [0.030 * S, 0.026 * S, 0.006 * S], 7, 7,
            { profile: 'd_trim', aspect: 0.62, normalHint: [0, 0, 1] }
        );
        earOffset.add(makeMesh(`horse_ear_${side}`, earOuterGeo, matCoat));
        earOuterGeo.dispose();

        const earInnerGeo = makeTaperedTube(
            [[0, 0.012 * S, 0.006 * S], [sgn * 0.006 * S, earLen * 0.52, 0.013 * S], [sgn * 0.003 * S, earLen * 0.86, 0.017 * S]],
            [0.018 * S, 0.016 * S, 0.004 * S], 6, 6,
            { profile: 'd_trim', aspect: 0.45, normalHint: [0, 0, 1] }
        );
        earOffset.add(makeMesh(`horse_ear_inner_${side}`, earInnerGeo, matBelly));
        earInnerGeo.dispose();
    }

    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    let hockHeightVal = 0;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -12 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = isFront ? sFront : sRear;
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.06 * S) / Math.max(0.6, cosSum);

        if (isFront) {
            frontLegLen = totalDrop;
        } else {
            rearLegLen = totalDrop;
            hockHeightVal = totalDrop * 0.22 * Math.cos(a3) + 0.06 * S;
        }

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: L.rLegTop,
                rJoint: L.rLegJoint,
                rEnd: L.rLegEnd,
                chubbyFlare: 0.18,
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

            const hoofMatPrimary = (prefix === 'r' && side === 'l') ? matBlaze : matCoat;
            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', {
                primary: hoofMatPrimary, claw: matHoof, trim: matIron
            }, { scale: S });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            const fetlockGeo = makeSmoothBlob(0.036 * S, { wSeg: 7, hSeg: 6, amp: 0.08, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.92, seed: 41 + sgn });
            const fetlock = makeMesh(`horse_fetlock_${prefix}${side}`, fetlockGeo, matMane);
            fetlock.position.set(leg.footLocalPos[0], leg.footLocalPos[1] + 0.055 * S, leg.footLocalPos[2] - 0.042 * S);
            leg.ankleBone.add(fetlock);
            fetlockGeo.dispose();

            if (L.tackTier >= 3) {
                const wrapGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.78,
                    clearance: 0.011 * S, flareTop: 0.007 * S, flareBot: 0.006 * S, radialSeg: 10
                });
                leg.lowerAttachFrame.add(makeMesh(`horse_leg_wrap_${prefix}${side}`, wrapGeo, matLeather));
                wrapGeo.dispose();
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matMane, {
        scale: S,
        style: 'terrestrial',
        name: 'horse_tail',
        zAttach: -L.halfL * 0.84,
        points: [
            [0, 0, 0],
            [0, -0.15 * S, -0.18 * S],
            [0, -0.46 * S, -0.24 * S],
            [0, -0.74 * S, -0.20 * S]
        ],
        radii: [0.048 * S, 0.082 * S, 0.072 * S, 0.024 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 30], y: [-35, 35] }
        });
    }
    if (L.tackTier >= 2) {
        const tieGeo = makeLatheProfile([
            [0, -0.022 * S], [0.058 * S, -0.022 * S], [0.062 * S, 0], [0.058 * S, 0.022 * S], [0, 0.022 * S]
        ], 10);
        const tieMesh = makeMesh('horse_tail_tie', tieGeo, matBrass);
        tieMesh.position.set(0, -0.07 * S, -0.10 * S);
        tieMesh.rotation.x = 0.72;
        tailRes.bones[0].add(tieMesh);
        tieGeo.dispose();
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, L.tackTier >= 1 ? 0.048 * S : 0.016 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = markNamedPart(mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [
            sgn * (sMid.rx + 0.028 * S), sMid.cy + 0.05 * S, L.saddleZ + 0.05 * S
        ], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 35], z: [-15, 25] }
        }));

        if (L.tackTier >= 1) {
            const strapGeo = makeRoundedBox(0.016 * S, L.stirrupDrop * 0.82, 0.036 * S, 0.005 * S, 1, 2.4);
            const strapMesh = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
            strapMesh.position.set(0, -L.stirrupDrop * 0.42, 0);
            stPivot.add(strapMesh);
            strapGeo.dispose();

            const ironArchPts = [
                [0, -L.stirrupDrop * 0.78, -0.044 * S],
                [0, -L.stirrupDrop * 0.94, -0.046 * S],
                [0, -L.stirrupDrop * 0.98, 0],
                [0, -L.stirrupDrop * 0.94, 0.046 * S],
                [0, -L.stirrupDrop * 0.78, 0.044 * S]
            ];
            const ironArchGeo = makeTaperedTube(ironArchPts, 0.010 * S, 10, 6);
            stPivot.add(makeMesh(`stirrup_iron_${side}`, ironArchGeo, matIron));
            ironArchGeo.dispose();

            const treadGeo = makeRoundedBox(0.032 * S, 0.014 * S, 0.088 * S, 0.004 * S, 1, 2.4);
            const treadMesh = makeMesh(`stirrup_tread_${side}`, treadGeo, matIron);
            treadMesh.position.set(0, -L.stirrupDrop * 0.97, 0);
            stPivot.add(treadMesh);
            treadGeo.dispose();
        }

        addSocket(`stirrup_${side}`, stPivot, [0, -L.stirrupDrop * 0.94, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.068 * S, -0.042 * S, L.headLen * 0.70], [0, 0, 0], { accepts: ['reins_anchor'] });
        const bagSlot = torsoSpec.evalSurfaceAt(L.saddleZ - 0.25 * S, sgn * Math.PI * 0.44, 0.05 * S);
        addSocket(`saddlebag_${side}`, bodyPivot, bagSlot, [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }

    if (L.tackTier >= 1) {
        const blanketGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.28 * S, L.saddleZ + 0.26 * S, {
            thickness: 0.016 * S, clearance: 0.008 * S, spanAngleDeg: 112
        });
        bodyPivot.add(markNamedPart(makeMesh('horse_saddle_blanket', blanketGeo, matCloth)));
        blanketGeo.dispose();

        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.20 * S, {
            thickness: 0.022 * S, clearance: 0.026 * S, spanAngleDeg: 84
        });
        bodyPivot.add(markNamedPart(makeMesh('horse_saddle', saddleGeo, matLeather)));
        saddleGeo.dispose();

        const pommelPts = [];
        const cantlePts = [];
        for (let i = 0; i <= 6; i++) {
            const a = (-0.75 + (i / 6) * 1.50);
            const archLift = Math.cos(a * 1.4) * 0.032 * S;
            pommelPts.push(torsoSpec.evalSurfaceAt(L.saddleZ + 0.18 * S, a, 0.046 * S + archLift));
            cantlePts.push(torsoSpec.evalSurfaceAt(L.saddleZ - 0.18 * S, a, 0.048 * S + archLift * 1.25));
        }
        const pommelGeo = makeTaperedTube(pommelPts, [0.018 * S, 0.026 * S, 0.018 * S], 10, 6);
        bodyPivot.add(makeMesh('horse_saddle_pommel', pommelGeo, matLeather));
        pommelGeo.dispose();

        const cantleGeo = makeTaperedTube(cantlePts, [0.020 * S, 0.030 * S, 0.020 * S], 10, 6);
        bodyPivot.add(makeMesh('horse_saddle_cantle', cantleGeo, matLeather));
        cantleGeo.dispose();

        const girthPts = [];
        for (let i = 0; i <= 14; i++) {
            const ang = (i / 14) * Math.PI * 2;
            girthPts.push(torsoSpec.evalSurfaceAt(L.saddleZ + 0.05 * S, ang, 0.015 * S));
        }
        const girthGeo = makeTaperedTube(girthPts, 0.018 * S, 18, 6, { profile: 'strap', aspect: 0.42, closed: true });
        bodyPivot.add(makeMesh('horse_girth_strap', girthGeo, matLeather));
        girthGeo.dispose();

        buildSaddleBedroll('horse_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.25 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const nosebandPts = [];
        for (let i = 0; i <= 10; i++) {
            const th = -150 + (i / 10) * 300;
            nosebandPts.push(evalCreatureHeadPoint(headSpec, 0.72, th, 0.010 * S));
        }
        const nosebandGeo = makeTaperedTube(nosebandPts, 0.011 * S, 12, 6, { profile: 'strap', aspect: 0.48 });
        headOffset.add(makeMesh('horse_bridle_noseband', nosebandGeo, matLeather));
        nosebandGeo.dispose();

        const browbandPts = [];
        for (let i = 0; i <= 8; i++) {
            const th = -82 + (i / 8) * 164;
            browbandPts.push(evalCreatureHeadPoint(headSpec, 0.26, th, 0.012 * S));
        }
        const browbandGeo = makeTaperedTube(browbandPts, 0.011 * S, 10, 6, { profile: 'strap', aspect: 0.48 });
        headOffset.add(makeMesh('horse_bridle_browband', browbandGeo, matLeather));
        browbandGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cheekPts = [
                evalCreatureHeadPoint(headSpec, 0.22, sgn * 84, 0.010 * S),
                evalCreatureHeadPoint(headSpec, 0.48, sgn * 88, 0.010 * S),
                evalCreatureHeadPoint(headSpec, 0.72, sgn * 92, 0.012 * S)
            ];
            const cheekGeo = makeTaperedTube(cheekPts, 0.010 * S, 8, 6, { profile: 'strap', aspect: 0.48 });
            headOffset.add(makeMesh(`horse_bridle_cheek_${side}`, cheekGeo, matLeather));
            cheekGeo.dispose();

            const bitPt = evalCreatureHeadPoint(headSpec, 0.74, sgn * 96, 0.018 * S);
            const bitRingGeo = makeLatheProfile([
                [0.014 * S, -0.005 * S], [0.022 * S, -0.005 * S], [0.024 * S, 0], [0.022 * S, 0.005 * S], [0.014 * S, 0.005 * S], [0.014 * S, -0.005 * S]
            ], 10);
            const bitRing = makeMesh(`horse_bit_ring_${side}`, bitRingGeo, matBrass);
            bitRing.position.set(...bitPt);
            bitRing.rotation.z = Math.PI * 0.5;
            headOffset.add(bitRing);
            bitRingGeo.dispose();
        }
    }

    if (L.tackTier >= 2) {
        const breastPts = [];
        for (let i = 0; i <= 10; i++) {
            const ang = -1.42 + (i / 10) * 2.84;
            breastPts.push(torsoSpec.evalSurfaceAt(L.halfL * 0.68, ang, 0.016 * S));
        }
        const breastGeo = makeTaperedTube(breastPts, 0.020 * S, 12, 6, { profile: 'strap', aspect: 0.44 });
        bodyPivot.add(makeMesh('horse_breastcollar', breastGeo, matLeather));
        breastGeo.dispose();

        const medPt = torsoSpec.evalSurfaceAt(L.halfL * 0.72, 0, 0.024 * S);
        const medGeo = makeLatheProfile([
            [0, -0.012 * S], [0.056 * S, -0.012 * S], [0.060 * S, 0], [0.052 * S, 0.014 * S], [0, 0.016 * S]
        ], 14);
        const medMesh = makeMesh('horse_chest_medallion', medGeo, matBrass);
        medMesh.position.set(0, sFront.cy - 0.04 * S, L.halfL * 0.87);
        medMesh.rotation.x = Math.PI * 0.5;
        bodyPivot.add(medMesh);
        medGeo.dispose();
        mountSurfaceDecal('horse_crest_decal', medMesh, crestDecalMat, [0.082 * S, 0.082 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005 * S
        });

        const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.25 * S, Math.PI * 0.44, 0.036 * S);
        const bagGroup = makeOffsetGroup(bodyPivot, 'horse_saddlebag_l_group', {
            pos: bagFrame.pos,
            rot: bagFrame.rotLongitudinal
        });
        const bagBodyGeo = makeRoundedBox(0.095 * S, 0.165 * S, 0.21 * S, 0.022 * S, 2, 2.4);
        const bagBody = makeMesh('horse_saddlebag_l', bagBodyGeo, matLeather);
        bagGroup.add(bagBody);
        bagBodyGeo.dispose();

        const bagFlapGeo = makeRoundedBox(0.024 * S, 0.095 * S, 0.218 * S, 0.010 * S, 2, 2.4);
        const bagFlap = makeMesh('horse_saddlebag_flap_l', bagFlapGeo, matLeather);
        bagFlap.position.set(0.046 * S, 0.032 * S, 0);
        bagGroup.add(bagFlap);
        bagFlapGeo.dispose();

        const bagBuckleGeo = makeRoundedBox(0.016 * S, 0.034 * S, 0.034 * S, 0.005 * S, 1, 2.4);
        const bagBuckle = makeMesh('horse_saddlebag_buckle_l', bagBuckleGeo, matBrass);
        bagBuckle.position.set(0.056 * S, -0.022 * S, 0);
        bagGroup.add(bagBuckle);
        bagBuckleGeo.dispose();

        const lanternPos = torsoSpec.evalSurfaceAt(L.saddleZ + 0.18 * S, Math.PI * 0.36, 0.058 * S);
        const lanternCapGeo = makeLatheProfile([
            [0, -0.048 * S], [0.032 * S, -0.048 * S], [0.036 * S, -0.036 * S], [0.036 * S, 0.036 * S], [0.024 * S, 0.052 * S], [0, 0.056 * S]
        ], 10);
        const lanternCoreGeo = makeLatheProfile([
            [0, -0.032 * S], [0.028 * S, -0.032 * S], [0.030 * S, 0], [0.028 * S, 0.032 * S], [0, 0.032 * S]
        ], 10);
        const lanternFrame = makeMesh('horse_trail_lantern_frame', lanternCapGeo, matBrass);
        lanternFrame.position.set(lanternPos[0], lanternPos[1] - 0.045 * S, lanternPos[2]);
        bodyPivot.add(lanternFrame);
        lanternCapGeo.dispose();

        const lanternCore = makeMesh('horse_trail_lantern_glow', lanternCoreGeo, matGlow);
        lanternCore.position.set(lanternPos[0], lanternPos[1] - 0.045 * S, lanternPos[2]);
        bodyPivot.add(lanternCore);
        lanternCoreGeo.dispose();
    }

    if (L.tackTier >= 3) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.12, tEnd: 0.74, clearance: 0.014 * S, thickness: 0.012 * S,
            spanAngleDeg: 72, crestHeight: 0.010 * S
        });
        headOffset.add(markNamedPart(makeMesh('horse_chamfron', chamfronGeo, matBrass)));
        chamfronGeo.dispose();

        const browGemPt = evalCreatureHeadPoint(headSpec, 0.28, 0, 0.042 * S);
        const browGemGeo = makeRoundedBox(0.034 * S, 0.038 * S, 0.022 * S, 0.009 * S, 1, 2.4);
        const browGem = makeMesh('horse_chamfron_gem', browGemGeo, matGlow);
        browGem.position.set(...browGemPt);
        headOffset.add(browGem);
        browGemGeo.dispose();

        const caparisonGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.78, L.saddleZ - 0.22 * S, {
            thickness: 0.014 * S, clearance: 0.012 * S, spanAngleDeg: 104
        });
        bodyPivot.add(markNamedPart(makeMesh('horse_croup_caparison', caparisonGeo, matCloth)));
        caparisonGeo.dispose();
    }

    addSocket('head_top', headOffset, [0, 0.15 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.055 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_horse_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number(hockHeightVal.toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number(L.stirrupDrop.toFixed(4))
        }
    });
}