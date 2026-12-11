// Asset: giant_rat | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Hunched sewer giant rat with skinned digitigrade limbs, articulated jaw, ears, and long whip tail.

export const meta = {
    id: 'giant_rat',
    name: 'Giant Sewer Rat',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ambient_wildlife', 'hostile_creature', 'equippable_sockets'],
    sceneTags: ['rat', 'rodent', 'giant_rat', 'sewer', 'dungeon', 'wildlife', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sewer_brown', options: ['sewer_brown', 'albino_lab', 'plague_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.22, step: 0.04 },
        tailLength: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.10 },
        scarredGear: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sewer Giant Rat', values: { colorway: 'sewer_brown', accentColor: '', bodyLength: 1.04, tailLength: 1.15, scarredGear: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Juvenile Rat', values: { colorway: 'sewer_brown', accentColor: '', bodyLength: 0.90, tailLength: 0.85, scarredGear: 0, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Brood Alpha Rat', values: { colorway: 'plague_slate', accentColor: '', bodyLength: 1.22, tailLength: 1.45, scarredGear: 2, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Blight Glow Rat', values: { colorway: 'plague_slate', accentColor: '#39FF14', bodyLength: 1.08, tailLength: 1.25, scarredGear: 2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Albino Lab Rat', values: { colorway: 'albino_lab', accentColor: '#FF3B6B', bodyLength: 0.96, tailLength: 1.05, scarredGear: 0, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['wooden_dungeon_crate', 'sewer_iron_grate', 'alchemist_poison_vial', 'mossy_dungeon_barrel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedHeadArmor, makeConformedSaddlePad,
        buildSaddleBedroll, makeSkinnedLimb, makeSculptedPawOrHoof, blendSeamNormals,
        makeSmoothBlob, makeTaperedTube, makeCurvedPatch, makeRoundedBox, makeLatheProfile,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sewer_brown', 'albino_lab', 'plague_slate'], 'sewer_brown');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.90, 1.22, 1.04);
    const tailLength = clamp(options.tailLength, 0.85, 1.45, 1.15);
    const scarredGear = clampInt(options.scarredGear, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tailLength, scarredGear, nightMode, scale: S });

    const PALETTES = {
        sewer_brown: { fur: '#6B5644', belly: '#B8A28B', pink: '#D69492', darkSkin: '#8A5A5C', teeth: '#EDE1B8', leather: '#5A3A22', metal: '#C49A48', eye: '#2C1814', glow: '#FF9E2C' },
        albino_lab: { fur: '#ECE7DF', belly: '#F8F4EE', pink: '#E6A0A6', darkSkin: '#B6727A', teeth: '#F7F0D4', leather: '#734C32', metal: '#B8C4D0', eye: '#D9364E', glow: '#FF3B6B' },
        plague_slate: { fur: '#434A54', belly: '#7E868C', pink: '#B6848A', darkSkin: '#63484E', teeth: '#DDD6A8', leather: '#3C322A', metal: '#7D8792', eye: '#6BFF2E', glow: '#39FF14' }
    };
    const pal = PALETTES[colorway] || PALETTES.sewer_brown;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        tailLen: tailLength * S,
        chestRx: 0.21 * S,
        chestRy: 0.22 * S,
        hipY: 0.45 * S,
        frontZ: bodyLength * 0.28 * S,
        rearZ: -bodyLength * 0.27 * S,
        saddleZ: -0.02 * S,
        headLen: 0.36 * S,
        craniumW: 0.195 * S,
        craniumH: 0.175 * S,
        snoutW: 0.072 * S,
        snoutH: 0.068 * S,
        neckH: 0.095 * S,
        neckFwd: 0.155 * S,
        scarredGear
    });

    const matFur = makeMat('mat_rat_fur', 'organic_skin', { color: pal.fur, roughness: 0.82, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm' });
    const matBelly = makeMat('mat_rat_belly', 'organic_skin', { color: pal.belly, roughness: 0.78, metalness: 0.02, aoMode: 'warm' });
    const matPink = makeMat('mat_rat_pink', 'organic_skin', { color: pal.pink, roughness: 0.46, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm' });
    const matDarkSkin = makeMat('mat_rat_dark_skin', 'organic_skin', { color: pal.darkSkin, roughness: 0.54, metalness: 0.02 });
    const matTeeth = makeMat('mat_rat_teeth', 'secondary_trim', { color: pal.teeth, roughness: 0.34, metalness: 0.04, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_rat_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_rat_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_rat_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sewer_brown;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rat_fur) matByName.mat_rat_fur.color.set(p.fur);
        if (matByName.mat_rat_belly) matByName.mat_rat_belly.color.set(p.belly);
        if (matByName.mat_rat_pink) matByName.mat_rat_pink.color.set(p.pink);
        if (matByName.mat_rat_dark_skin) matByName.mat_rat_dark_skin.color.set(p.darkSkin);
        if (matByName.mat_rat_teeth) matByName.mat_rat_teeth.color.set(p.teeth);
        if (matByName.mat_rat_leather) matByName.mat_rat_leather.color.set(p.leather);
        if (matByName.mat_rat_metal) matByName.mat_rat_metal.color.set(p.metal);
        if (matByName.mat_rat_glow) {
            matByName.mat_rat_glow.color.set(g);
            setDayEmissive(matByName.mat_rat_glow, g, 0.22);
            setNightEmissive(matByName.mat_rat_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.96, 1.12, 0.065 * S, {
        dorsalRidge: 0.05, sternalKeel: 0.04, bellyFlat: 0.14,
        muscleProfile: { pectoralBulge: 0.08, flankTuck: 0.04, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('rat_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matFur));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.45, L.len * 0.62, 0.012 * S, 1 / (sMid.rx * 1.04), 0.35, { segX: 6, segY: 3, oval: 0.85 });
    const bellyPatch = makeMesh('rat_belly_patch', bellyGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.010 * S, 0.02 * S);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const haunchGeo = makeSmoothBlob(0.135 * S, { wSeg: 10, hSeg: 8, scaleX: 0.82, scaleY: 1.08, scaleZ: 1.18, amp: 0.04, seed: sgn > 0 ? 11 : 17 });
        const haunchMesh = makeMesh(`rat_haunch_${side}`, haunchGeo, matFur);
        haunchMesh.position.set(sgn * (sRear.rx * 0.72), sRear.cy - 0.015 * S, L.rearZ - 0.01 * S);
        bodyPivot.add(haunchMesh);
        blendSeamNormals(haunchMesh, null, torsoMesh, null, 0.045 * S);
        haunchGeo.dispose();
    }

    const tuftZs = [L.halfL * 0.42, L.halfL * 0.14, -L.halfL * 0.14, -L.halfL * 0.42];
    for (const [idx, zT] of tuftZs.entries()) {
        const sf = torsoSpec.evalSurfaceFrameAt(zT, 0, -0.012 * S);
        const tuftLen = (0.085 - idx * 0.010) * S;
        const tuftGeo = makeTaperedTube(
            [[0, 0, 0], [0, tuftLen * 0.52, -tuftLen * 0.45], [(rand() - 0.5) * 0.015 * S, tuftLen * 0.68, -tuftLen * 1.05]],
            [0.026 * S, 0.018 * S, 0.004 * S],
            6, 6, { normalHint: [0, 1, 0] }
        );
        const tuftMesh = makeMesh(`rat_dorsal_tuft_${idx + 1}`, tuftGeo, idx % 2 === 0 ? matFur : matBelly);
        tuftMesh.position.set(...sf.pos);
        bodyPivot.add(tuftMesh);
        tuftGeo.dispose();
    }

    const headSpec = {
        headProfile: 'canine_fox',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.024 * S,
        cheekboneFlare: 0.10
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matFur, {
        scale: S, name: 'rat_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.125 * S, rMid: 0.105 * S, rTip: 0.092 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 2
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 32], y: [-48, 48], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('rat_head', makeCreatureHeadLoft(headSpec), matFur));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matFur, trim: matBelly, nostril: matPink, gum: matDarkSkin, teeth: matTeeth, tongue: matPink },
        { faceHost: headOffset, archetypeRole: 'canine_fox', irisColor: pal.eye, pupilShape: 'round', hasArticulatedJaw: true, fangPairs: 0, jawOpenRatio: 0.14 }
    );

    const nosePt = evalCreatureHeadPoint(headSpec, 0.96, 0, 0.004 * S);
    const noseGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.95, amp: 0.02, seed: 3 });
    const noseMesh = markNamedPart(makeMesh('rat_pink_nose', noseGeo, matPink));
    noseMesh.position.set(...nosePt);
    headOffset.add(noseMesh);
    noseGeo.dispose();

    const snoutTipPt = evalCreatureHeadPoint(headSpec, 0.88, 180, -0.014 * S);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const incisorGeo = makeTaperedTube(
            [[0, 0.012 * S, 0], [0, -0.024 * S, 0.008 * S], [0, -0.056 * S, 0.002 * S]],
            [0.011 * S, 0.010 * S, 0.006 * S],
            6, 6, { profile: 'rect', aspect: 0.72, normalHint: [0, 0, 1] }
        );
        const incisorMesh = markNamedPart(makeMesh(`rat_incisor_${side}`, incisorGeo, matTeeth));
        incisorMesh.position.set(sgn * 0.013 * S, snoutTipPt[1] + 0.008 * S, snoutTipPt[2] - 0.008 * S);
        headOffset.add(incisorMesh);
        incisorGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [wIdx, wAngle] of [-0.14, 0.0, 0.15].entries()) {
            const wRoot = evalCreatureHeadPoint(headSpec, 0.78 - wIdx * 0.03, sgn * (72 + wIdx * 8), -0.008 * S);
            const wLen = (0.145 + (wIdx === 1 ? 0.025 : 0)) * S;
            const whiskerGeo = makeTaperedTube(
                [[0, 0, 0], [sgn * wLen * 0.55, wAngle * wLen * 0.4, 0.012 * S], [sgn * wLen, wAngle * wLen - 0.022 * S, -0.035 * S]],
                [0.0038 * S, 0.0026 * S, 0.0012 * S],
                6, 5
            );
            const whiskerMesh = makeMesh(`rat_whisker_${side}_${wIdx + 1}`, whiskerGeo, matBelly);
            whiskerMesh.position.set(...wRoot);
            headOffset.add(whiskerMesh);
            whiskerGeo.dispose();
        }
    }

    const rEar = 0.088 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.24, sgn * 50, -0.014 * S);
        const earPivot = markNamedPart(mountPivotAtLocal(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 25], z: [-25, 25] }
        }));
        const earTiltZ = sgn * (side === 'r' ? -0.46 : -0.32);
        const earOffset = makeBoneOffset(earPivot, `ear_${side}_offset`, [-0.18, sgn * 0.34, earTiltZ], [0, 0, 0], { isPreview: false });

        const outerEarGeo = makeCurvedPatch(rEar * 1.48, rEar * 1.56, 0.014 * S, 4.8, 3.2, { segX: 8, segY: 6, oval: 0.96 });
        const outerEar = makeMesh(`rat_ear_outer_${side}`, outerEarGeo, matFur);
        outerEar.position.set(0, rEar * 0.62, 0);
        earOffset.add(outerEar);
        outerEarGeo.dispose();

        const innerEarGeo = makeCurvedPatch(rEar * 1.14, rEar * 1.22, 0.006 * S, 5.0, 3.3, { segX: 6, segY: 5, oval: 0.96 });
        const innerEar = makeMesh(`rat_ear_inner_${side}`, innerEarGeo, matPink);
        innerEar.position.set(0, rEar * 0.62, 0.008 * S);
        earOffset.add(innerEar);
        innerEarGeo.dispose();

        if (side === 'l' && scarredGear >= 1) {
            const ringPts = [];
            const rRing = 0.022 * S;
            for (let i = 0; i <= 10; i++) {
                const a = (i / 10) * Math.PI * 2;
                ringPts.push([Math.cos(a) * rRing, Math.sin(a) * rRing, 0]);
            }
            const ringGeo = makeTaperedTube(ringPts, 0.0045 * S, 10, 6, { closed: true });
            const earRing = makeMesh('rat_ear_ring_l', ringGeo, matMetal);
            earRing.position.set(rEar * 0.62, rEar * 0.78, 0.006 * S);
            earRing.rotation.y = Math.PI * 0.5;
            earOffset.add(earRing);
            ringGeo.dispose();
        }
    }

    const deg = Math.PI / 180;
    let frontLegLen = 0.34 * S;
    let rearLegLen = 0.38 * S;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 12 : -22;
        const lowerX = isFront ? -16 : 42;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = isFront ? sFront : sRear;
        const originY = sLeg.cy - sLeg.ry * 0.26;
        const pawClearY = 0.044 * S;
        const totalDrop = (L.hipY + originY - pawClearY) / Math.max(0.62, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matFur, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.068 : 0.088) * S,
                chubbyFlare: 0.18,
                rJoint: (isFront ? 0.044 : 0.054) * S,
                rEnd: 0.030 * S,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.74), originY, zPos],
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

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'canine_paw', {
                primary: matPink, claw: matTeeth, pad: matDarkSkin
            }, { scale: S * (isFront ? 0.74 : 0.86) });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matPink, {
        scale: S, style: 'terrestrial', name: 'rat_tail',
        zAttach: -L.halfL * 0.80,
        points: [
            [0, 0, 0],
            [0.03 * S, -0.14 * S, -L.tailLen * 0.32],
            [-0.08 * S, -0.26 * S, -L.tailLen * 0.68],
            [-0.18 * S, -0.22 * S, -L.tailLen]
        ],
        radii: [0.052 * S, 0.036 * S, 0.022 * S, 0.008 * S],
        boneCount: 4, bonePrefix: 'tail', tubularSeg: 18, radialSeg: 10
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    if (scarredGear >= 1) {
        const collarPts = [];
        const rCollarX = L.chestRx * 0.66;
        const rCollarY = L.chestRy * 0.64;
        for (let i = 0; i <= 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            collarPts.push([Math.cos(a) * rCollarX, Math.sin(a) * rCollarY, 0]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.020 * S, 16, 8, { closed: true, profile: 'strap', aspect: 1.35 });
        const collarMesh = markNamedPart(makeMesh('rat_rope_collar', collarGeo, matLeather));
        collarMesh.position.set(0, sFront.cy + 0.03 * S, L.halfL * 0.78);
        collarMesh.rotation.x = 0.28;
        bodyPivot.add(collarMesh);
        collarGeo.dispose();

        const tagGeo = makeLatheProfile([
            [0, -0.032 * S], [0.026 * S, -0.026 * S], [0.032 * S, 0], [0.024 * S, 0.026 * S], [0, 0.034 * S]
        ], 10);
        const tagMesh = makeMesh('rat_collar_bell', tagGeo, matMetal);
        tagMesh.position.set(0.045 * S, sFront.cy - rCollarY * 0.92, L.halfL * 0.84);
        bodyPivot.add(tagMesh);
        tagGeo.dispose();

        const tailBandGeo = makeLatheProfile([
            [0.034 * S, -0.018 * S], [0.042 * S, -0.012 * S], [0.042 * S, 0.012 * S], [0.034 * S, 0.018 * S]
        ], 10);
        const tailBand = makeMesh('rat_tail_band', tailBandGeo, matLeather);
        tailBand.rotation.x = Math.PI * 0.5;
        tailRes.bones[1].add(tailBand);
        tailBandGeo.dispose();
    }

    if (scarredGear >= 2) {
        const harnessGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.16 * S, L.saddleZ + 0.18 * S, {
            thickness: 0.016 * S, clearance: 0.008 * S, spanAngleDeg: 118
        });
        bodyPivot.add(markNamedPart(makeMesh('rat_scavenger_harness', harnessGeo, matLeather)));
        harnessGeo.dispose();

        buildSaddleBedroll('rat_loot_pack_r', torsoSpec, { cloth: matBelly, strap: matLeather, buckle: matMetal }, {
            scale: S * 0.82, zCenter: L.saddleZ - 0.06 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const vialFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ + 0.02 * S, Math.PI * 0.36, 0.022 * S);
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyPivot, vialFrame.pos, {
            role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-15, 15] }
        }));
        const vialGeo = makeLatheProfile([
            [0, -0.045 * S], [0.024 * S, -0.042 * S], [0.028 * S, 0.012 * S], [0.015 * S, 0.036 * S], [0, 0.042 * S]
        ], 10);
        const vialMesh = makeMesh('rat_blight_vial', vialGeo, matGlow);
        vialMesh.rotation.set(...vialFrame.rotLongitudinal);
        corePivot.add(vialMesh);
        vialGeo.dispose();

        const capGeo = makeRoundedBox(0.034 * S, 0.020 * S, 0.034 * S, 0.006 * S, 1, 2.4);
        const capMesh = makeMesh('rat_vial_cap', capGeo, matMetal);
        capMesh.position.set(0, 0.044 * S, 0);
        corePivot.add(capMesh);
        capGeo.dispose();

        const browArmorGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.22, tEnd: 0.72, clearance: 0.011 * S, thickness: 0.010 * S, spanAngleDeg: 66
        });
        headOffset.add(markNamedPart(makeMesh('rat_brow_plate', browArmorGeo, matMetal)));
        browArmorGeo.dispose();
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.024 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.56, L.headLen * 0.14], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawHost) ? faceRes.jawHost : headOffset;
    addSocket('mouth_fx', mouthHost, [0, -0.02 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddlebag_r', bodyPivot, torsoSpec.evalSurfaceAt(L.saddleZ, -Math.PI * 0.42, 0.028 * S), [0, -Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(torsoMesh, { name: 'col_rat_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addCollider({ name: 'col_rat_head', type: 'sphere', parentNode: headOffset, center: [0, 0, L.headLen * 0.34], radius: L.craniumW * 0.62, layer: 'creature' });
    addCollider({ name: 'col_rat_tail', type: 'capsule', parentNode: tailRes.bones[1], center: [0, -0.04 * S, -L.tailLen * 0.24], radius: 0.048 * S, height: L.tailLen * 0.55, axis: 'z', layer: 'creature' });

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
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}