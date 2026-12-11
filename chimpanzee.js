// Asset: chimpanzee | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Knuckle-walking rainforest chimpanzee with bare facial mask, cupped ears, and optional forager gear.
// Hybrid skinned quadruped rig (body_pivot -> neck/head/jaw/ears + 4 digitigrade/knuckle limbs).

export const meta = {
    id: 'chimpanzee',
    name: 'Chimpanzee',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_animal', 'facial_morphs', 'equippable_sockets'],
    sceneTags: ['chimpanzee', 'primate', 'ape', 'jungle', 'wildlife', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rainforest_ebony', options: ['rainforest_ebony', 'silverback_elder', 'sunlit_chestnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.72, min: 0.62, max: 0.84, step: 0.04 },
        earSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.25, step: 0.05 },
        foragerGear: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Rainforest Forager',
            values: { colorway: 'rainforest_ebony', accentColor: '', bodyLength: 0.72, earSpread: 1.0, foragerGear: 1, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Juvenile Chimp',
            values: { colorway: 'sunlit_chestnut', accentColor: '', bodyLength: 0.62, earSpread: 1.15, foragerGear: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Alpha Elder',
            values: { colorway: 'silverback_elder', accentColor: '', bodyLength: 0.84, earSpread: 0.92, foragerGear: 2, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Firefly Forager',
            values: { colorway: 'rainforest_ebony', accentColor: '#FF9E2C', bodyLength: 0.74, earSpread: 1.05, foragerGear: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wild Canopy Chimp',
            values: { colorway: 'sunlit_chestnut', accentColor: '#3B8C5A', bodyLength: 0.76, earSpread: 1.20, foragerGear: 0, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tropical_banana_tree', 'jungle_vine_bridge', 'wooden_forager_basket', 'savanna_rock_outcrop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureNeck,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff,
        buildSaddleBedroll, makeSkinnedLimb, makeCurvedPatch,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
        blendSeamNormals, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rainforest_ebony', 'silverback_elder', 'sunlit_chestnut'], 'rainforest_ebony');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.62, 0.84, 0.72);
    const earSpread = clamp(options.earSpread, 0.82, 1.25, 1.0);
    const foragerGear = clampInt(options.foragerGear, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, earSpread, foragerGear, nightMode, scale: S });

    const PALETTES = {
        rainforest_ebony: {
            coat: '#2C2826', mantle: '#3E3834', skin: '#CFA07E', skinInner: '#B47D62',
            iris: '#6E4526', vine: '#4A7C3F', pouch: '#8A5B36', hardware: '#D4A24C', glow: '#FF9E2C'
        },
        silverback_elder: {
            coat: '#26272B', mantle: '#9EA4AE', skin: '#B58970', skinInner: '#916754',
            iris: '#52443A', vine: '#3B6E47', pouch: '#6E4726', hardware: '#B8C4D0', glow: '#00E5FF'
        },
        sunlit_chestnut: {
            coat: '#4F3424', mantle: '#734D34', skin: '#DDA985', skinInner: '#C08364',
            iris: '#7D4B22', vine: '#56A846', pouch: '#9C6B3F', hardware: '#E0AE52', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rainforest_ebony;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.215 * S,
        chestRy: 0.225 * S,
        hipY: 0.55 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        headLen: 0.30 * S,
        craniumW: 0.245 * S,
        craniumH: 0.235 * S,
        snoutW: 0.155 * S,
        snoutH: 0.132 * S,
        neckH: 0.155 * S,
        neckFwd: 0.145 * S,
        earScale: earSpread * S
    });

    const matCoat = makeMat('mat_chimp_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.78, metalness: 0.02,
        microKind: 'hide_wrinkle', aoShadowTint: 'plum_vinyl', airbrushGradient: 0.08
    });
    const matMantle = makeMat('mat_chimp_mantle', 'cloth_accent', {
        color: pal.mantle, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matSkin = makeMat('mat_chimp_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.46, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matSkinInner = makeMat('mat_chimp_skin_inner', 'organic_skin', {
        color: pal.skinInner, roughness: 0.52, metalness: 0.02, aoShadowTint: 'warm_peach'
    });
    const matGum = makeMat('mat_chimp_gum', 'organic_skin', { color: '#7A3D3E', roughness: 0.44, metalness: 0.02 });
    const matTeeth = makeMat('mat_chimp_teeth', 'secondary_trim', { color: '#F2EAD9', roughness: 0.28, metalness: 0.02 });
    const matVine = makeMat('mat_chimp_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.72, metalness: 0.02, microKind: 'woven_basket'
    });
    const matPouch = makeMat('mat_chimp_pouch', 'secondary_trim', {
        color: pal.pouch, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matHardware = makeMat('mat_chimp_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_chimp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rainforest_ebony;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chimp_coat) matByName.mat_chimp_coat.color.set(p.coat);
        if (matByName.mat_chimp_mantle) matByName.mat_chimp_mantle.color.set(p.mantle);
        if (matByName.mat_chimp_skin) matByName.mat_chimp_skin.color.set(p.skin);
        if (matByName.mat_chimp_skin_inner) matByName.mat_chimp_skin_inner.color.set(p.skinInner);
        if (matByName.mat_chimp_vine) matByName.mat_chimp_vine.color.set(p.vine);
        if (matByName.mat_chimp_pouch) matByName.mat_chimp_pouch.color.set(p.pouch);
        if (matByName.mat_chimp_hardware) matByName.mat_chimp_hardware.color.set(p.hardware);
        if (matByName.mat_chimp_glow) {
            matByName.mat_chimp_glow.color.set(g);
            setDayEmissive(matByName.mat_chimp_glow, g, 0.18);
            setNightEmissive(matByName.mat_chimp_glow, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.88, 0.84, 0.042 * S, {
        dorsalRidge: 0.02, sternalKeel: 0.06, bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.14, flankTuck: 0.06, haunchFlare: 0.08 }
    });
    const torsoMesh = markNamedPart(makeMesh('chimp_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.18, L.len * 0.56, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { segX: 6, segY: 3, oval: 0.84 });
    const bellyPatch = makeMesh('chimp_belly_patch', bellyGeo, matSkin);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.004 * S, 0.03 * S);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const backMantleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.62, L.halfL * 0.64, {
        segZ: 8, segA: 10, spanAngleDeg: 108, thickness: 0.009 * S, clearance: -0.001 * S
    });
    bodyPivot.add(makeMesh('chimp_back_mantle', backMantleGeo, matMantle));
    backMantleGeo.dispose();

    const shGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.92, scaleY: 1.05, scaleZ: 1.18, seed: 11 });
    const haunchGeo = makeSmoothBlob(0.098 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.88, scaleY: 1.02, scaleZ: 1.12, seed: 19 });
    const rumpGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.08, scaleY: 0.88, scaleZ: 0.72, seed: 27 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sh = makeMesh(`chimp_shoulder_${side}`, shGeo, matCoat);
        sh.position.set(sgn * (sFront.rx * 0.68), sFront.cy + sFront.ry * 0.16, L.frontZ + 0.01 * S);
        bodyPivot.add(sh);
        blendSeamNormals(sh, null, torsoMesh, null, 0.05 * S);

        const ha = makeMesh(`chimp_haunch_${side}`, haunchGeo, matCoat);
        ha.position.set(sgn * (sRear.rx * 0.62), sRear.cy - sRear.ry * 0.06, L.rearZ);
        bodyPivot.add(ha);
        blendSeamNormals(ha, null, torsoMesh, null, 0.05 * S);

        const rp = makeMesh(`chimp_rump_pad_${side}`, rumpGeo, matSkinInner);
        rp.position.set(sgn * 0.052 * S, sRear.cy - 0.015 * S, -L.halfL * 0.84);
        bodyPivot.add(rp);
    }
    shGeo.dispose();
    haunchGeo.dispose();
    rumpGeo.dispose();

    const headSpec = {
        headProfile: 'default',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.032 * S,
        browRidge: 0.022 * S,
        orbitIndent: 0.014 * S,
        cheekboneFlare: 0.018 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'chimp_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.135 * S, rMid: 0.118 * S, rTip: 0.102 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 2
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-48, 48], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_posture_offset', [0.16, 0, 0], [0, -0.015 * S, 0.015 * S], { isPreview: false });

    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('chimp_head', headGeo, matSkin));
    headOffset.add(headMesh);
    headGeo.dispose();

    const faceRes = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matSkin, primary: matCoat, trim: matSkinInner, nostril: matSkinInner, gum: matGum, teeth: matTeeth, tongue: matGum },
        { faceHost: headOffset, archetypeRole: 'default', irisColor: pal.iris, pupilShape: 'round', hasArticulatedJaw: true, jawOpenRatio: 0.08, fangPairs: 1, attachCorrectives: true }
    );

    const furCapGeo = makeConformedHeadArmor(headSpec, {
        tStart: 0.02, tEnd: 0.62, segZ: 8, segA: 12, spanAngleDeg: 126,
        thickness: 0.016 * S, clearance: 0.003 * S, crestHeight: 0.008 * S
    });
    headOffset.add(markNamedPart(makeMesh('chimp_fur_cap', furCapGeo, matCoat)));
    furCapGeo.dispose();

    const browPts = [
        evalCreatureHeadPoint(headSpec, 0.56, -54, 0.004 * S),
        evalCreatureHeadPoint(headSpec, 0.58, -22, 0.009 * S),
        evalCreatureHeadPoint(headSpec, 0.59, 0, 0.008 * S),
        evalCreatureHeadPoint(headSpec, 0.58, 22, 0.009 * S),
        evalCreatureHeadPoint(headSpec, 0.56, 54, 0.004 * S)
    ];
    const browGeo = makeTaperedTube(browPts, [0.014 * S, 0.021 * S, 0.018 * S, 0.021 * S, 0.014 * S], 12, 8);
    headOffset.add(makeMesh('chimp_brow_ridge', browGeo, matCoat));
    browGeo.dispose();

    const crownTuftGeo = makeSmoothBlob(0.056 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.35, seed: 31 });
    const crownPt = evalCreatureHeadPoint(headSpec, 0.34, 0, 0.012 * S);
    const crownTuft = makeMesh('chimp_crown_tuft', crownTuftGeo, matMantle);
    crownTuft.position.set(crownPt[0], crownPt[1], crownPt[2]);
    crownTuft.rotation.set(-0.14, 0, (rand() - 0.5) * 0.08);
    headOffset.add(crownTuft);
    crownTuftGeo.dispose();

    const ruffGeo = makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, amp: 0.07, scaleX: 0.72, scaleY: 1.18, scaleZ: 1.05, seed: 41 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ruffPt = evalCreatureHeadPoint(headSpec, 0.44, sgn * 84, -0.008 * S);
        const ruff = makeMesh(`chimp_cheek_ruff_${side}`, ruffGeo, matCoat);
        ruff.position.set(ruffPt[0], ruffPt[1] - 0.022 * S, ruffPt[2] - 0.005 * S);
        ruff.rotation.set(0.08, sgn * 0.25, sgn * -0.18);
        headOffset.add(ruff);
    }
    ruffGeo.dispose();

    const earOuterPts = [
        [0, -0.042 * L.earScale],
        [0.044 * L.earScale, -0.034 * L.earScale],
        [0.068 * L.earScale, 0.004 * L.earScale],
        [0.058 * L.earScale, 0.048 * L.earScale],
        [0.018 * L.earScale, 0.062 * L.earScale],
        [-0.012 * L.earScale, 0.032 * L.earScale],
        [-0.012 * L.earScale, -0.028 * L.earScale]
    ];
    const earOuterGeo = makeBeveledExtrude(earOuterPts, 0.018 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.016 * L.earScale });
    const earInnerPts = [
        [0.008 * L.earScale, -0.024 * L.earScale],
        [0.036 * L.earScale, -0.018 * L.earScale],
        [0.048 * L.earScale, 0.008 * L.earScale],
        [0.040 * L.earScale, 0.034 * L.earScale],
        [0.016 * L.earScale, 0.042 * L.earScale],
        [0.004 * L.earScale, 0.016 * L.earScale]
    ];
    const earInnerGeo = makeBeveledExtrude(earInnerPts, 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.010 * L.earScale });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.34, sgn * 88, -0.014 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-20, 20], z: [-18, 18] }
        });
        const asymRoll = side === 'l' ? 0.14 : -0.04;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.06, sgn * -0.26, asymRoll], [0, 0, 0], { isPreview: false });
        const outerM = makeMesh(`chimp_ear_outer_${side}`, earOuterGeo, matSkin);
        const innerM = makeMesh(`chimp_ear_inner_${side}`, earInnerGeo, matSkinInner);
        if (side === 'r') {
            outerM.rotation.y = Math.PI;
            innerM.rotation.y = Math.PI;
            innerM.position.set(0, 0, 0.008 * S);
        } else {
            innerM.position.set(0, 0, 0.008 * S);
        }
        earOff.add(outerM, innerM);
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    const deg = Math.PI / 180;
    const legPairLens = { f: 0.48 * S, r: 0.42 * S };
    let frontLeftLeg = null;

    const palmGeo = makeRoundedBox(0.088 * S, 0.044 * S, 0.086 * S, 0.016 * S, 2, 2.3);
    const knuckleGeo = makeRoundedBox(0.082 * S, 0.036 * S, 0.046 * S, 0.013 * S, 2, 2.2);
    const thumbGeo = makeRoundedBox(0.028 * S, 0.026 * S, 0.052 * S, 0.009 * S, 1, 2.3);
    const soleGeo = makeRoundedBox(0.078 * S, 0.038 * S, 0.118 * S, 0.014 * S, 2, 2.3);
    const toeBlockGeo = makeRoundedBox(0.072 * S, 0.028 * S, 0.046 * S, 0.010 * S, 2, 2.2);
    const halluxGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.048 * S, 0.008 * S, 1, 2.3);

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.44 + Math.cos(a2) * 0.40 + Math.cos(a3) * 0.16;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = isFront ? (sLeg.cy - sLeg.ry * 0.10) : (sLeg.cy - sLeg.ry * 0.26);
        const footClearY = isFront ? 0.036 * S : 0.030 * S;
        const totalDrop = (L.hipY + originY - footClearY) / Math.max(0.6, cosSum);
        legPairLens[prefix] = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.44,
                lowerLen: totalDrop * 0.40,
                tarsusLen: totalDrop * 0.16,
                rTop: (isFront ? 0.086 : 0.080) * S,
                rJoint: (isFront ? 0.066 : 0.058) * S,
                rEnd: (isFront ? 0.052 : 0.046) * S,
                chubbyFlare: 0.18,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * (isFront ? 0.80 : 0.72)), originY, zPos],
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

            if (isFront && side === 'l') frontLeftLeg = leg;

            const footGrp = makeGroup(`chimp_${isFront ? 'hand' : 'foot'}_${prefix}${side}`);
            footGrp.position.set(...leg.footLocalPos);
            footGrp.rotation.set(...leg.footWorldFlatRot);
            if (isFront) {
                const palm = makeMesh(`chimp_palm_${side}`, palmGeo, matSkin);
                palm.position.set(0, -0.008 * S, 0.010 * S);
                const knuckles = makeMesh(`chimp_knuckles_${side}`, knuckleGeo, matSkinInner);
                knuckles.position.set(0, -0.016 * S, 0.044 * S);
                const thumb = makeMesh(`chimp_thumb_${side}`, thumbGeo, matSkin);
                thumb.position.set(-sgn * 0.048 * S, -0.012 * S, 0.006 * S);
                thumb.rotation.set(0, -sgn * 0.42, 0);
                footGrp.add(palm, knuckles, thumb);
            } else {
                const sole = makeMesh(`chimp_sole_${side}`, soleGeo, matSkin);
                sole.position.set(0, -0.008 * S, 0.018 * S);
                const toes = makeMesh(`chimp_toes_${side}`, toeBlockGeo, matSkinInner);
                toes.position.set(0, -0.012 * S, 0.072 * S);
                const hallux = makeMesh(`chimp_hallux_${side}`, halluxGeo, matSkin);
                hallux.position.set(-sgn * 0.044 * S, -0.012 * S, 0.036 * S);
                hallux.rotation.set(0, -sgn * 0.58, 0);
                footGrp.add(sole, toes, hallux);
            }
            leg.ankleBone.add(footGrp);
        }
    }
    palmGeo.dispose(); knuckleGeo.dispose(); thumbGeo.dispose();
    soleGeo.dispose(); toeBlockGeo.dispose(); halluxGeo.dispose();

    if (foragerGear >= 1) {
        const bandPts = [];
        const samples = 14;
        for (let i = 0; i <= samples; i++) {
            const u = i / samples;
            const ang = u * Math.PI * 2;
            const zBand = Math.cos(ang) * (L.halfL * 0.56) + 0.02 * S;
            const frame = torsoSpec.evalSurfaceFrameAt(zBand, ang, 0.012 * S);
            bandPts.push(frame.pos);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.018 * S, 24, 8, { closed: true, profile: 'strap', aspect: 0.45 });
        bodyPivot.add(markNamedPart(makeMesh('chimp_vine_bandolier', bandGeo, matVine)));
        bandGeo.dispose();

        buildSaddleBedroll('chimp_leaf_bundle_r', torsoSpec, { cloth: matVine, strap: matPouch, buckle: matHardware }, {
            scale: S * 0.72, zCenter: -0.06 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const pouchFrame = torsoSpec.evalSurfaceFrameAt(0.08 * S, -Math.PI * 0.52, 0.028 * S);
        const pouchGrp = makeGroup('chimp_forager_pouch_r');
        pouchGrp.position.set(...pouchFrame.pos);
        pouchGrp.rotation.set(...pouchFrame.rotLongitudinal);
        const pouchBodyGeo = makeRoundedBox(0.056 * S, 0.115 * S, 0.110 * S, 0.016 * S, 2, 2.3);
        const pouchFlapGeo = makeRoundedBox(0.062 * S, 0.044 * S, 0.116 * S, 0.012 * S, 2, 2.3);
        const claspGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.02 });
        const pouchBody = makeMesh('chimp_pouch_body', pouchBodyGeo, matPouch);
        const pouchFlap = makeMesh('chimp_pouch_flap', pouchFlapGeo, matVine);
        pouchFlap.position.set(0.004 * S, 0.042 * S, 0);
        const pouchClasp = makeMesh('chimp_pouch_clasp', claspGeo, matGlow, false);
        pouchClasp.position.set(0.032 * S, 0.018 * S, 0);
        pouchGrp.add(pouchBody, pouchFlap, pouchClasp);
        bodyPivot.add(pouchGrp);
        pouchBodyGeo.dispose(); pouchFlapGeo.dispose(); claspGeo.dispose();
    }

    if (foragerGear >= 2) {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const zCol = L.halfL * 0.68 + Math.cos(a) * 0.045 * S;
            const pt = torsoSpec.evalSurfaceAt(Math.min(L.halfL * 0.84, zCol), a, 0.012 * S);
            collarPts.push(pt);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.015 * S, 18, 8, { closed: true, profile: 'round' });
        bodyPivot.add(makeMesh('chimp_tribal_collar', collarGeo, matPouch));
        collarGeo.dispose();

        const rBead = 0.018 * S;
        const beadGeo = makeSmoothBlob(rBead, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 0.86, scaleZ: 1.0 });
        for (let i = -2; i <= 2; i++) {
            const ang = Math.PI + i * 0.28;
            const bPt = torsoSpec.evalSurfaceAt(L.halfL * 0.72, ang, 0.022 * S);
            const bead = makeMesh(`chimp_collar_bead_${i + 3}`, beadGeo, i === 0 ? matGlow : matHardware, i !== 0);
            bead.position.set(bPt[0], bPt[1], bPt[2]);
            bodyPivot.add(bead);
        }
        beadGeo.dispose();

        if (frontLeftLeg) {
            const cuffGeo = makeConformedLimbCuff(frontLeftLeg, {
                segment: 'lower', yStartFrac: 0.45, yEndFrac: 0.85,
                clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S, radialSeg: 10
            });
            frontLeftLeg.lowerAttachFrame.add(makeMesh('chimp_vine_cuff_l', cuffGeo, matVine));
            cuffGeo.dispose();
        }
    }

    const seatPt = torsoSpec.evalSurfaceAt(-0.02 * S, 0, 0.020 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, evalCreatureHeadPoint(headSpec, 0.34, 0, 0.024 * S), [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.04 * S, L.headLen * 0.78];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });
    const bagPt = torsoSpec.evalSurfaceAt(0.08 * S, -Math.PI * 0.5, 0.035 * S);
    addSocket('saddlebag_r', bodyPivot, bagPt, [0, -Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_chimp_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_chimp_head', type: 'sphere', parentNode: headPivot, layer: 'creature', pad: 0.01 * S });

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