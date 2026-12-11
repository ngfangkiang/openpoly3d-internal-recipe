// Asset: arctic_polar_bear | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-stylized Arctic Polar Bear (quadruped_creature) with 3-zone fur massing,
// sculpted shoulder hump, shaggy leg cuffs, articulated jaw/ears/tail, and tiered expedition gear.

export const meta = {
    id: 'arctic_polar_bear',
    name: 'Arctic Polar Bear',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.08, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ambient_wildlife', 'equippable_sockets'],
    sceneTags: ['polar_bear', 'bear', 'arctic', 'wildlife', 'quadruped', 'predator'],
    region: ['arctic'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_white', options: ['glacier_white', 'cream_tundra', 'aurora_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.36, min: 1.20, max: 1.54, step: 0.06 },
        gearTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Expedition Polar Bear', values: { colorway: 'glacier_white', accentColor: '', bodyLength: 1.36, gearTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Tundra Bear', values: { colorway: 'cream_tundra', accentColor: '', bodyLength: 1.20, gearTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Glacier Guardian', values: { colorway: 'glacier_white', accentColor: '', bodyLength: 1.54, gearTier: 2, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Aurora Frost Bear', values: { colorway: 'aurora_frost', accentColor: '#00E5FF', bodyLength: 1.42, gearTier: 2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wild Cream Bear', values: { colorway: 'cream_tundra', accentColor: '#FF9E2C', bodyLength: 1.30, gearTier: 0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arctic_fox', 'inuit_igloo', 'expedition_sled', 'frozen_ice_floe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, blendSeamNormals,
        makeConformedSaddlePad, buildSaddleBedroll, makeConformedLimbCuff, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeSmoothBlob, makeCurvedPatch, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_white', 'cream_tundra', 'aurora_frost'], 'glacier_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.20, 1.54, 1.36);
    const gearTier = clampInt(options.gearTier, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, gearTier, nightMode, scale: S });

    const PALETTES = {
        glacier_white: { fur: '#EEF5FB', belly: '#D6E4F0', nose: '#232933', earIn: '#C9B3B8', cloth: '#C93B4B', leather: '#5A3A22', brass: '#D4A24C', ice: '#9FE2FA', beacon: '#00E5FF' },
        cream_tundra: { fur: '#F3ECE0', belly: '#E2D6C2', nose: '#2B2420', earIn: '#D2B4AA', cloth: '#2F6FD6', leather: '#6B4423', brass: '#D4A24C', ice: '#B8E8F8', beacon: '#FF9E2C' },
        aurora_frost: { fur: '#DCEBF7', belly: '#BDD5EA', nose: '#1E2734', earIn: '#AEBDD0', cloth: '#2B4C7E', leather: '#3D2F28', brass: '#B8C4D0', ice: '#80E8FF', beacon: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_white;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.34 * S,
        chestRy: 0.36 * S,
        hipY: 0.64 * S,
        frontZ: bodyLength * 0.29 * S,
        rearZ: -bodyLength * 0.29 * S,
        saddleZ: -0.02 * S,
        headLen: 0.44 * S,
        neckH: 0.19 * S,
        neckFwd: 0.26 * S,
        rEar: 0.056 * S,
        rMedallion: 0.036 * S,
        gearTier
    });

    const matFur = makeMat('mat_bear_fur', 'organic_skin', {
        color: pal.fur, roughness: 0.86, metalness: 0.0, microKind: 'hide_wrinkle',
        aoMode: colorway === 'cream_tundra' ? 'warm' : 'cool'
    });
    const matBelly = makeMat('mat_bear_belly', 'primary_surface', {
        color: pal.belly, roughness: 0.88, metalness: 0.0, microKind: 'cloth',
        aoMode: colorway === 'cream_tundra' ? 'warm' : 'cool'
    });
    const matNose = makeMat('mat_bear_nose', 'secondary_trim', {
        color: pal.nose, roughness: 0.34, metalness: 0.06
    });
    const matEarIn = makeMat('mat_bear_ear_inner', 'organic_skin', {
        color: pal.earIn, roughness: 0.68, metalness: 0.0
    });
    const matCloth = makeMat('mat_bear_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_bear_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_bear_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIce = makeMat('mat_bear_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_bear_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.10,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_bear_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B3340';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.66, h * 0.54);
        ctx.lineTo(w * 0.34, h * 0.54);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ARC-07', w * 0.5, h * 0.78, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_white;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_bear_fur) matByName.mat_bear_fur.color.set(p.fur);
        if (matByName.mat_bear_belly) matByName.mat_bear_belly.color.set(p.belly);
        if (matByName.mat_bear_nose) matByName.mat_bear_nose.color.set(p.nose);
        if (matByName.mat_bear_cloth) matByName.mat_bear_cloth.color.set(p.cloth);
        if (matByName.mat_bear_leather) matByName.mat_bear_leather.color.set(p.leather);
        if (matByName.mat_bear_brass) matByName.mat_bear_brass.color.set(p.brass);
        if (matByName.mat_bear_ice) matByName.mat_bear_ice.color.set(p.ice);
        if (matByName.mat_bear_beacon) {
            matByName.mat_bear_beacon.color.set(b);
            setDayEmissive(matByName.mat_bear_beacon, b, 0.22);
            setNightEmissive(matByName.mat_bear_beacon, b, 1.4);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.94, 0.98, 0.05 * S, {
        dorsalRidge: 0.06, sternalKeel: 0.08, bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.04, flankTuck: 0.05, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('bear_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matFur));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const humpGeo = makeSmoothBlob(0.24 * S, { wSeg: 12, hSeg: 9, amp: 0.06, freq: 2.2, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.25, seed: 11 });
    const humpMesh = markNamedPart(makeMesh('bear_shoulder_hump', humpGeo, matFur));
    humpMesh.position.set(0, sFront.topY - 0.065 * S, L.frontZ - 0.04 * S);
    bodyPivot.add(humpMesh);

    const chestRuffGeo = makeSmoothBlob(0.22 * S, { wSeg: 12, hSeg: 9, amp: 0.09, freq: 2.6, scaleX: 1.08, scaleY: 0.96, scaleZ: 0.78, seed: 19 });
    const chestRuff = makeMesh('bear_chest_ruff', chestRuffGeo, matBelly);
    chestRuff.position.set(0, sFront.cy - 0.05 * S, L.halfL * 0.76);
    bodyPivot.add(chestRuff);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0, scaleX: 0.72, scaleY: 1.08, scaleZ: 1.15, seed: 23 + sgn });
        const scap = makeMesh(`bear_scapula_${side}`, scapGeo, matFur);
        scap.position.set(sgn * (sFront.rx * 0.76), sFront.cy + 0.02 * S, L.frontZ + 0.02 * S);
        bodyPivot.add(scap);

        const haunchGeo = makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.1, scaleX: 0.78, scaleY: 1.06, scaleZ: 1.22, seed: 31 + sgn });
        const haunch = makeMesh(`bear_haunch_${side}`, haunchGeo, matFur);
        haunch.position.set(sgn * (sRear.rx * 0.74), sRear.cy + 0.01 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunch);
    }

    const bellyZs = [-0.46 * L.halfL, 0.0, 0.44 * L.halfL];
    for (const [idx, zB] of bellyZs.entries()) {
        const sB = torsoSpec.evalAtZ(zB);
        const patchGeo = makeCurvedPatch(sB.rx * 1.18, 0.26 * S, 0.024 * S, 1.45, 0.35, { segX: 6, segY: 3, oval: 0.78 });
        const patch = makeMesh(`bear_belly_patch_${idx + 1}`, patchGeo, matBelly);
        patch.position.set(0, sB.botY + 0.014 * S, zB);
        patch.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(patch);
    }

    const dorsalTuftZs = [L.frontZ + 0.04 * S, L.rearZ + 0.06 * S, L.rearZ - 0.14 * S];
    for (const [idx, zT] of dorsalTuftZs.entries()) {
        const ptT = torsoSpec.evalSurfaceAt(zT, 0, -0.016 * S);
        const tuftGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.8, scaleX: 1.2, scaleY: 0.58, scaleZ: 1.45, seed: 41 + idx * 7 });
        const tuft = makeMesh(`bear_dorsal_tuft_${idx + 1}`, tuftGeo, matFur);
        tuft.position.set(...ptT);
        tuft.rotation.set(-0.18 + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.08);
        bodyPivot.add(tuft);
    }

    const headSpec = {
        headProfile: 'canine_fox', headLen: L.headLen,
        craniumW: 0.25 * S, craniumH: 0.23 * S,
        snoutW: 0.145 * S, snoutH: 0.135 * S,
        snoutDrop: 0.025 * S, browRidge: 0.08, cheekboneFlare: 0.14
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matFur, {
        scale: S, name: 'bear_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.21 * S, rMid: 0.185 * S, rTip: 0.155 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (const [idx, uN] of [0.28, 0.58].entries()) {
        const infoN = neckRes.evalNeckAt(uN, -0.012 * S);
        const nTuftGeo = makeSmoothBlob(0.064 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.6, scaleX: 1.28, scaleY: 0.56, scaleZ: 1.35, seed: 57 + idx * 5 });
        const nTuft = makeMesh(`bear_neck_tuft_${idx + 1}`, nTuftGeo, matFur);
        nTuft.position.set(...infoN.localPos);
        infoN.bone.add(nTuft);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-42, 42], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('bear_head', makeCreatureHeadLoft(headSpec), matFur));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matFur, trim: matNose, nostril: matNose, gum: matNose, teeth: matFur, tongue: matEarIn
    }, {
        faceHost: headOffset, archetypeRole: 'canine_fox', irisColor: '#2A1D16',
        pupilShape: 'round', hasArticulatedJaw: true, fangPairs: 1
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.22, sgn * 50, -0.012 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-15, 20], z: [-18, 18] }
        }));
        const earOuterGeo = makeSmoothBlob(L.rEar, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.0, scaleY: 0.96, scaleZ: 0.44, seed: 65 + sgn });
        const earOuter = makeMesh(`bear_ear_outer_${side}`, earOuterGeo, matFur);
        earOuter.position.set(0, L.rEar * 0.48, 0);
        earOuter.rotation.set(-0.14, sgn * 0.26, -sgn * 0.28);
        earPivot.add(earOuter);

        const earInnerGeo = makeSmoothBlob(L.rEar * 0.62, { wSeg: 8, hSeg: 6, amp: 0.03, freq: 2.0, scaleX: 0.92, scaleY: 0.88, scaleZ: 0.30, seed: 69 + sgn });
        const earInner = makeMesh(`bear_ear_inner_${side}`, earInnerGeo, matEarIn);
        earInner.position.set(0, L.rEar * 0.46, L.rEar * 0.24);
        earInner.rotation.set(-0.14, sgn * 0.26, -sgn * 0.28);
        earPivot.add(earInner);

        const cheekPt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 84, -0.010 * S);
        const cheekGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.4, scaleX: 0.65, scaleY: 0.88, scaleZ: 1.25, seed: 73 + sgn });
        const cheek = makeMesh(`bear_cheek_ruff_${side}`, cheekGeo, matBelly);
        cheek.position.set(...cheekPt);
        headOffset.add(cheek);
    }

    const browScarPt = evalCreatureHeadPoint(headSpec, 0.46, 28, 0.004 * S);
    const browScarGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.2, scaleX: 0.52, scaleY: 0.42, scaleZ: 1.95, seed: 81 });
    const browScar = makeMesh('bear_brow_scar_l', browScarGeo, matBelly);
    browScar.position.set(...browScarPt);
    browScar.rotation.set(0.18, 0.34, -0.22);
    headOffset.add(browScar);

    const deg = Math.PI / 180;
    let frontDropRef = L.hipY;
    let rearDropRef = L.hipY;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 36;
        const ankleX = isFront ? 4 : -18;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.44 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.20;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontDropRef = totalDrop;
        else rearDropRef = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matFur, {
                digitigrade: true,
                upperLen: totalDrop * 0.44, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.20,
                rTop: (isFront ? 0.132 : 0.142) * S, rJoint: 0.092 * S, rEnd: 0.078 * S,
                chubbyFlare: 0.22, profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const cuffGeo = makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.48, yEndFrac: 0.96,
                clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.018 * S, radialSeg: 10
            });
            const cuff = makeMesh(`bear_leg_cuff_${prefix}${side}`, cuffGeo, matBelly);
            leg.lowerAttachFrame.add(cuff);

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'canine_paw', {
                primary: matFur, claw: matNose, pad: matNose
            }, { scale: S * 1.16 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matFur, {
        scale: S, style: 'terrestrial', name: 'bear_tail',
        points: [[0, 0, 0], [0, -0.04 * S, -0.10 * S], [0, -0.08 * S, -0.17 * S]],
        radii: [0.068 * S, 0.064 * S, 0.042 * S], boneCount: 2, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-30, 30] } });
    }

    if (L.gearTier >= 1) {
        const collarInfo = neckRes.evalNeckAt(0.24, 0);
        const rCollar = collarInfo.radius + 0.022 * S;
        const collarPts = [
            [rCollar - 0.018 * S, -0.036 * S], [rCollar + 0.016 * S, -0.032 * S],
            [rCollar + 0.022 * S, 0], [rCollar + 0.016 * S, 0.032 * S],
            [rCollar - 0.018 * S, 0.036 * S]
        ];
        const collarMesh = markNamedPart(makeMesh('bear_expedition_collar', makeLatheProfile(collarPts, 18), matLeather));
        collarMesh.position.set(...collarInfo.localPos);
        collarMesh.rotation.set(0.46, 0, 0);
        collarInfo.bone.add(collarMesh);

        const buckle = makeMesh('bear_collar_buckle', makeRoundedBox(0.068 * S, 0.082 * S, 0.028 * S, 0.010 * S, 1, 2.3), matBrass);
        buckle.position.set(0, -rCollar - 0.012 * S, 0.028 * S);
        collarMesh.add(buckle);

        const medPts = [[0, -0.008 * S], [L.rMedallion, -0.008 * S], [L.rMedallion * 1.04, 0], [L.rMedallion, 0.008 * S], [0, 0.008 * S]];
        const medallion = markNamedPart(makeMesh('bear_tag_medallion', makeLatheProfile(medPts, 16), matBrass));
        medallion.position.set(0, -rCollar - 0.056 * S, 0.042 * S);
        medallion.rotation.set(Math.PI * 0.5, 0, 0);
        collarMesh.add(medallion);
        mountSurfaceDecal('bear_tag_badge_decal', medallion, matTagDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        const beaconHousing = makeMesh('bear_collar_beacon_housing', makeRoundedBox(0.056 * S, 0.056 * S, 0.038 * S, 0.012 * S, 1, 2.3), matBrass);
        beaconHousing.position.set(rCollar * 0.88, -0.01 * S, 0.015 * S);
        beaconHousing.rotation.set(0, 0.55, 0);
        collarMesh.add(beaconHousing);

        const beaconCore = makeMesh('bear_collar_beacon', makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.0, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.85 }), matBeacon);
        beaconCore.position.set(0, 0, 0.018 * S);
        beaconHousing.add(beaconCore);

        const scarfFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.04 * S, 1.05, 0.014 * S);
        const scarfTail = makeMesh('bear_scarf_tail_l', makeRoundedBox(0.032 * S, 0.22 * S, 0.11 * S, 0.012 * S, 2, 2.4, 1.18), matCloth);
        scarfTail.position.set(...scarfFrame.pos);
        scarfTail.rotation.set(0.28, 0.32, 0.22);
        bodyPivot.add(scarfTail);
    }

    if (L.gearTier >= 2) {
        const harnessMesh = markNamedPart(makeMesh('bear_arctic_harness', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.22 * S, {
            thickness: 0.022 * S, clearance: 0.010 * S
        }), matLeather));
        bodyPivot.add(harnessMesh);

        const trimPad = makeMesh('bear_harness_trim', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.18 * S, L.saddleZ + 0.16 * S, {
            thickness: 0.012 * S, clearance: 0.034 * S, spanAngleDeg: 118
        }), matCloth);
        bodyPivot.add(trimPad);

        buildSaddleBedroll('bear_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.22 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const satFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.04 * S, 1.38, 0.030 * S);
        const satchel = markNamedPart(makeMesh('bear_satchel_l', makeRoundedBox(0.088 * S, 0.18 * S, 0.22 * S, 0.022 * S, 2, 2.3), matLeather));
        satchel.position.set(...satFrame.pos);
        satchel.rotation.set(...satFrame.rotLongitudinal);
        bodyPivot.add(satchel);

        const satFlap = makeMesh('bear_satchel_flap_l', makeRoundedBox(0.026 * S, 0.095 * S, 0.228 * S, 0.010 * S, 1, 2.2), matCloth);
        satFlap.position.set(0.044 * S, 0.045 * S, 0);
        satchel.add(satFlap);

        const satClasp = makeMesh('bear_satchel_clasp_l', makeRoundedBox(0.020 * S, 0.038 * S, 0.042 * S, 0.006 * S, 1, 2.2), matBrass);
        satClasp.position.set(0.054 * S, -0.012 * S, 0);
        satchel.add(satClasp);

        const crystalOffsets = [
            { z: L.frontZ - 0.02 * S, ang: 0.82, h: 0.16 * S, r: 0.044 * S, tilt: 0.32 },
            { z: L.frontZ - 0.09 * S, ang: 0.96, h: 0.12 * S, r: 0.034 * S, tilt: 0.48 },
            { z: L.frontZ + 0.04 * S, ang: 0.92, h: 0.11 * S, r: 0.032 * S, tilt: 0.22 }
        ];
        for (const [idx, cSpec] of crystalOffsets.entries()) {
            const cFrame = torsoSpec.evalSurfaceFrameAt(cSpec.z, cSpec.ang, -0.010 * S);
            const rawIce = makeLatheProfile([[0, 0], [cSpec.r, cSpec.h * 0.25], [cSpec.r * 0.78, cSpec.h * 0.72], [0, cSpec.h]], 6);
            const facetedIce = bakeConvexEdgeHighlight(makeFaceted(rawIce), 0.14, 0.35);
            const crystal = makeMesh(`bear_ice_shard_${idx + 1}`, facetedIce, matIce);
            crystal.position.set(...cFrame.pos);
            crystal.rotation.set(-0.24, 0.25 * idx, -cSpec.tilt);
            bodyPivot.add(crystal);
        }

        const lanternFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.20 * S, 1.15, 0.028 * S);
        const lanternCage = makeMesh('bear_aurora_lantern_cage', makeRoundedBox(0.072 * S, 0.105 * S, 0.072 * S, 0.014 * S, 1, 2.3), matBrass);
        lanternCage.position.set(...lanternFrame.pos);
        lanternCage.rotation.set(0.12, 0.20, -0.35);
        bodyPivot.add(lanternCage);

        const lanternCore = makeMesh('bear_aurora_lantern_core', makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.0, scaleX: 0.92, scaleY: 1.35, scaleZ: 0.92 }), matBeacon);
        lanternCage.add(lanternCore);
    }

    bodyPivot.updateMatrixWorld(true);
    blendSeamNormals(humpMesh, humpMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.14 * S);
    blendSeamNormals(chestRuff, chestRuff.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.12 * S);

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (L.gearTier >= 2 ? 0.048 : 0.018) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('saddlebag_l', bodyPivot, [sMid.rx + 0.03 * S, sMid.cy + 0.04 * S, L.saddleZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('head_top', headOffset, [0, 0.14 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthParent = (faceRes && faceRes.jawHost) ? faceRes.jawHost : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.05 * S, L.headLen * 0.80];
    addSocket('mouth_fx', mouthParent, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_bear_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_bear_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontDropRef + rearDropRef) * 0.5).toFixed(4)),
            frontLegLength: Number(frontDropRef.toFixed(4)),
            rearLegLength: Number(rearDropRef.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}