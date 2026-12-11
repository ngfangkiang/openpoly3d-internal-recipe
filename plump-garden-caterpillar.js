// Asset: plump_garden_caterpillar | Pack: insects_micro | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'plump_garden_caterpillar',
    name: 'Plump Garden Caterpillar',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['insect', 'caterpillar', 'garden', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_leaf', options: ['meadow_leaf', 'monarch_gold', 'berry_plush'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.28, max: 0.42, step: 0.02 },
        hasLeafHat: { type: 'boolean', group: 'structure', default: true },
        hasDorsalTufts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Meadow Sprout', values: { colorway: 'meadow_leaf', accentColor: '', bodyLength: 0.34, hasLeafHat: true, hasDorsalTufts: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tiny Inchworm', values: { colorway: 'meadow_leaf', accentColor: '', bodyLength: 0.28, hasLeafHat: false, hasDorsalTufts: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Monarch Chonker', values: { colorway: 'monarch_gold', accentColor: '', bodyLength: 0.42, hasLeafHat: true, hasDorsalTufts: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Glowworm Dusk', values: { colorway: 'berry_plush', accentColor: '#00E5FF', bodyLength: 0.36, hasLeafHat: true, hasDorsalTufts: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Fuzzy Monarch', values: { colorway: 'monarch_gold', accentColor: '#FF9E2C', bodyLength: 0.38, hasLeafHat: false, hasDorsalTufts: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['garden_ladybug_pet', 'dewy_mushroom_stool', 'wildflower_patch', 'wooden_garden_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_leaf', 'monarch_gold', 'berry_plush'], 'meadow_leaf');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.28, 0.42, 0.34);
    const hasLeafHat = options.hasLeafHat !== undefined ? Boolean(options.hasLeafHat) : true;
    const hasDorsalTufts = options.hasDorsalTufts !== undefined ? Boolean(options.hasDorsalTufts) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasLeafHat, hasDorsalTufts, nightMode, scale: S });

    const PALETTES = {
        meadow_leaf: { body: '#66BD55', band: '#3B8C5A', belly: '#F4F7D8', tuft: '#FFF6E5', leaf: '#2E6F40', glow: '#FF9E2C' },
        monarch_gold: { body: '#F0B63A', band: '#3A414A', belly: '#FFF6E5', tuft: '#EEF5FB', leaf: '#56A846', glow: '#FF9E2C' },
        berry_plush: { body: '#D96B8A', band: '#6E3B6E', belly: '#FFF2F6', tuft: '#FFE0B5', leaf: '#3B8C5A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_leaf;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.165 * S,
        headLen: 0.170 * S,
        craniumW: 0.190 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.078 * S,
        chestRy: 0.076 * S,
        legLen: 0.068 * S,
        hipY: 0.106 * S,
        frontZ: bodyLength * 0.34 * S,
        rearZ: -bodyLength * 0.34 * S,
        segCount: 5,
        hasLeafHat,
        hasDorsalTufts
    });

    const matBody = makeMat('mat_cat_body', 'organic_skin', { color: pal.body, roughness: 0.44, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBand = makeMat('mat_cat_band', 'secondary_trim', { color: pal.band, roughness: 0.48, metalness: 0.03, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matBelly = makeMat('mat_cat_belly', 'organic_skin', { color: pal.belly, roughness: 0.50, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matTuft = makeMat('mat_cat_tuft', 'cloth_accent', { color: pal.tuft, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
    const matLeaf = makeMat('mat_cat_leaf', 'primary_surface', { color: pal.leaf, roughness: 0.62, metalness: 0.02 });
    const matBrass = makeMat('mat_cat_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.84 });
    const matEye = makeMat('mat_cat_eye', 'glass_clear', { color: '#1A1D24', roughness: 0.07, metalness: 0.10 });
    const matDew = makeMat('mat_cat_dew', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.72, depthWrite: false });
    const matCatchlight = makeMat('mat_cat_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_cat_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matGlow = makeMat('mat_cat_glow', 'emissive_core', {
        color: glowHex, roughness: 0.24, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_leaf;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cat_body) matByName.mat_cat_body.color.set(p.body);
        if (matByName.mat_cat_band) matByName.mat_cat_band.color.set(p.band);
        if (matByName.mat_cat_belly) matByName.mat_cat_belly.color.set(p.belly);
        if (matByName.mat_cat_tuft) matByName.mat_cat_tuft.color.set(p.tuft);
        if (matByName.mat_cat_leaf) matByName.mat_cat_leaf.color.set(p.leaf);
        if (matByName.mat_cat_glow) {
            matByName.mat_cat_glow.color.set(g);
            setDayEmissive(matByName.mat_cat_glow, g, 0.12);
            setNightEmissive(matByName.mat_cat_glow, g, 1.40);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.98, 0.94, 0.016 * S, { dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.06 });
    bodyPivot.add(markNamedPart(makeMesh('caterpillar_torso', torsoSpec.makeTorsoGeo(), matBody)));

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.72, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('caterpillar_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const rSpot = 0.0105 * S;
    const spotGeo = new THREE.SphereGeometry(rSpot, 8, 6);
    const rimGeo = new THREE.TorusGeometry(rSpot * 0.92, 0.0022 * S, 6, 10);
    const tuftGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.05, scaleY: 1.35, scaleZ: 0.95 });

    for (let i = 0; i < L.segCount; i++) {
        const u = i / (L.segCount - 1);
        const zSeg = L.halfL * 0.68 - u * (L.torsoLen * 0.72);
        const sSeg = torsoSpec.evalAtZ(zSeg);
        const segScale = 1.05 - Math.abs(u - 0.35) * 0.10;
        const segGeo = makeSmoothBlob(sSeg.rx * segScale, {
            wSeg: 14, hSeg: 10, amp: 0.018,
            scaleX: 1.06, scaleY: 1.02, scaleZ: 0.76, seed: 11 + i * 7
        });
        const segMat = i % 2 === 1 ? matBand : matBody;
        const segMesh = makeMesh(`caterpillar_seg_${i}`, segGeo, segMat);
        segMesh.position.set(0, sSeg.cy + 0.004 * S, zSeg);
        bodyPivot.add(segMesh);
        segGeo.dispose();

        if (i < L.segCount - 1) {
            const stripeW = sSeg.rx * 1.42;
            const stripeL = (L.torsoLen / L.segCount) * 0.44;
            const stripeGeo = makeCurvedPatch(stripeW, stripeL, 0.006 * S, 1 / (sSeg.rx * 1.12), 0, { oval: 0.80 });
            const stripeMesh = makeMesh(`caterpillar_stripe_${i}`, stripeGeo, i % 2 === 0 ? matBand : matBelly);
            stripeMesh.rotation.x = -Math.PI * 0.5;
            stripeMesh.position.set(0, sSeg.cy + sSeg.ry * segScale * 1.01, zSeg);
            bodyPivot.add(stripeMesh);
            stripeGeo.dispose();
        }

        if (i >= 1 && i <= 4) {
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const spotX = sgn * (sSeg.rx * segScale * 1.01);
                const spotY = sSeg.cy - 0.004 * S;
                const spotMesh = makeMesh(`caterpillar_spot_${side}${i}`, spotGeo, matGlow, false);
                spotMesh.position.set(spotX, spotY, zSeg);
                bodyPivot.add(spotMesh);

                const rimMesh = makeMesh(`caterpillar_spot_rim_${side}${i}`, rimGeo, matBrass, false);
                rimMesh.position.set(spotX + sgn * 0.0015 * S, spotY, zSeg);
                rimMesh.rotation.y = Math.PI * 0.5;
                bodyPivot.add(rimMesh);
            }
        }

        if (L.hasDorsalTufts && i >= 1 && i <= 4) {
            const tuftTopY = sSeg.cy + sSeg.ry * segScale * 1.02;
            const tuft = makeMesh(`caterpillar_tuft_${i}`, tuftGeo, matTuft);
            tuft.position.set(0, tuftTopY + 0.004 * S, zSeg);
            tuft.rotation.x = -0.18 - i * 0.04;
            bodyPivot.add(tuft);
        }
    }
    spotGeo.dispose();
    rimGeo.dispose();
    tuftGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.42, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 24], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.046 * S, 0.036 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.06, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('caterpillar_head', headGeo, matBody));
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
        const eyeM = makeMesh(`caterpillar_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`caterpillar_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`caterpillar_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.25, scaleY: 0.82, scaleZ: 0.72 });
    const noseMesh = makeMesh('caterpillar_nose', noseGeo, matBand, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -14, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.86, scaleZ: 0.76 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`caterpillar_cheek_puff_${side}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -21, normalOffset: -0.005 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`caterpillar_blush_${side}`, blushGeo, matBlush, false);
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

    const rBobble = 0.0145 * S;
    const bobbleGeo = new THREE.SphereGeometry(rBobble, 10, 8);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antPivot = markNamedPart(makeBonePivot(`antenna_${side}_pivot`, headPivot, [sgn * 0.036 * S, 0.062 * S, 0.022 * S], {
            role: 'antenna_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-25, 25] }
        }));
        const tiltZ = side === 'l' ? 0.34 : -0.18;
        const antOff = makeBoneOffset(antPivot, `antenna_${side}_off`, [0.16, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const stalkPts = [[0, -0.010 * S, 0], [sgn * 0.010 * S, 0.034 * S, 0.012 * S], [sgn * 0.024 * S, 0.072 * S, 0.030 * S]];
        const stalkGeo = makeTaperedTube(stalkPts, [0.009 * S, 0.007 * S, 0.006 * S], 10, 8);
        antOff.add(makeMesh(`caterpillar_antenna_stalk_${side}`, stalkGeo, matBand));
        stalkGeo.dispose();

        const bobble = makeMesh(`caterpillar_antenna_tip_${side}`, bobbleGeo, matGlow, false);
        bobble.position.set(sgn * 0.024 * S, 0.074 * S, 0.031 * S);
        antOff.add(bobble);
    }
    bobbleGeo.dispose();

    if (L.hasLeafHat) {
        const leafPts = [
            [0, -0.052 * S], [0.038 * S, -0.034 * S], [0.056 * S, 0.004 * S],
            [0.034 * S, 0.044 * S], [0, 0.064 * S],
            [-0.034 * S, 0.044 * S], [-0.056 * S, 0.004 * S], [-0.038 * S, -0.034 * S]
        ];
        const leafGeo = makeBeveledExtrude(leafPts, 0.010 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.012 * S });
        const leafMesh = markNamedPart(makeMesh('caterpillar_leaf_hat', leafGeo, matLeaf));
        leafMesh.position.set(0.014 * S, 0.076 * S, -0.008 * S);
        leafMesh.rotation.set(-0.14, 0.22, -0.20);
        headPivot.add(leafMesh);
        leafGeo.dispose();

        const stemGeo = makeTaperedTube([[0, 0, -0.048 * S], [0.005 * S, 0.014 * S, -0.068 * S], [0.010 * S, 0.022 * S, -0.078 * S]], [0.005 * S, 0.004 * S, 0.003 * S], 8, 6);
        const stemMesh = makeMesh('caterpillar_leaf_stem', stemGeo, matBand);
        leafMesh.add(stemMesh);
        stemGeo.dispose();

        const rDew = 0.011 * S;
        const dewGeo = new THREE.SphereGeometry(rDew, 10, 8);
        dewGeo.scale(1.1, 0.72, 1.1);
        const dewMesh = makeMesh('caterpillar_leaf_dewdrop', dewGeo, matDew, false);
        dewMesh.position.set(-0.018 * S, 0.008 * S, 0.014 * S);
        leafMesh.add(dewMesh);
        dewGeo.dispose();
    }

    const footGeo = makeRoundedBox(0.038 * S, 0.022 * S, 0.044 * S, 0.009 * S, 2, 2.30);
    const padGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.05, scaleY: 0.45, scaleZ: 1.15 });
    const legZList = [
        L.frontZ,
        L.frontZ * 0.34,
        -L.frontZ * 0.34,
        L.rearZ
    ];
    const legLens = [];
    for (let idx = 0; idx < legZList.length; idx++) {
        const zPos = legZList[idx];
        const legNum = idx + 1;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.38;
        const pairLegLen = Math.max(0.046 * S, L.hipY + originY - 0.018 * S);
        legLens.push(pairLegLen);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${side}${legNum}`, matBody, {
                upperLen: pairLegLen * 0.54,
                lowerLen: pairLegLen * 0.46,
                rTop: 0.024 * S, rJoint: 0.020 * S, rEnd: 0.017 * S,
                chubbyFlare: 0.22, isLeg: true, radialSeg: 8, rings: 8,
                origin: [sgn * (sLeg.rx * 0.64), originY, zPos],
                upperBoneName: `leg_${side}${legNum}_pivot`,
                lowerBoneName: `shin_${side}${legNum}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const foot = makeMesh(`caterpillar_foot_${side}${legNum}`, footGeo, matBand);
            foot.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.006 * S, leg.endLocalPos[2] + 0.007 * S);
            leg.lowerBone.add(foot);

            const sole = makeMesh(`caterpillar_sole_${side}${legNum}`, padGeo, matBelly, false);
            sole.position.set(0, -0.009 * S, 0.002 * S);
            foot.add(sole);
        }
    }
    footGeo.dispose();
    padGeo.dispose();

    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.014 * S, -L.halfL * 0.78], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    }));
    const tailRes = makeSkinnedTube('caterpillar_tail', [
        [0, 0, 0.026 * S],
        [0, 0.026 * S, -0.032 * S],
        [0, 0.068 * S, -0.050 * S]
    ], [0.024 * S, 0.019 * S, 0.012 * S], matBand, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }
    const tailTipGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
    const tailTip = makeMesh('caterpillar_tail_tip', tailTipGeo, matTuft);
    tailTip.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1], tailRes.tipLocalPos[2]);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    addSocket('rider_seat', bodyPivot, [0, sMid.topY + 0.012 * S, 0], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.028 * S, L.headLen * 0.52], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_caterpillar_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    const avgLegLen = legLens.reduce((a, b) => a + b, 0) / legLens.length;
    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLegLen.toFixed(4)),
            frontLegLength: Number(legLens[0].toFixed(4)),
            rearLegLength: Number(legLens[legLens.length - 1].toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            stridePhaseCount: 4
        }
    });
}