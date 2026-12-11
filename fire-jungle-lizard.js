// Asset: fire_jungle_lizard | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Elemental jungle reptile with countershaded scales, dorsal magma crest, articulated jaw, and flame-tipped tail.
// Unified quadruped_creature hybrid-skinned rig (3-bone digitigrade legs + skinned neck/tail + frill pivots).

export const meta = {
    id: 'fire_jungle_lizard',
    name: 'Fire Jungle Lizard',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_creature', 'elemental_fire', 'articulated_jaw'],
    sceneTags: ['lizard', 'reptile', 'fire', 'jungle', 'elemental', 'salamander', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jungle_magma', options: ['jungle_magma', 'volcanic_ash', 'sunfire_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.26, step: 0.06 },
        crestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.45, step: 0.1 },
        flameTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jungle Magma', values: { colorway: 'jungle_magma', accentColor: '', bodyLength: 1.08, crestScale: 1.0, flameTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Juvenile Skink', values: { colorway: 'jungle_magma', accentColor: '', bodyLength: 0.92, crestScale: 0.65, flameTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Apex Pyro-Iguana', values: { colorway: 'volcanic_ash', accentColor: '', bodyLength: 1.26, crestScale: 1.45, flameTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Ember Nightstalker', values: { colorway: 'volcanic_ash', accentColor: '#FF6B1A', bodyLength: 1.12, crestScale: 1.15, flameTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunfire Jade', values: { colorway: 'sunfire_jade', accentColor: '#00E5FF', bodyLength: 1.02, crestScale: 1.25, flameTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['jungle_temple_ruin', 'volcanic_obsidian_rock', 'tropical_fern_cluster', 'fire_ember_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedHeadArmor, makeConformedLimbCuff,
        makeCurvedPatch, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeBeveledExtrude, makeSmoothBlob, makeRoundedBox, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, blendSeamNormals,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jungle_magma', 'volcanic_ash', 'sunfire_jade'], 'jungle_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.92, 1.26, 1.08);
    const crestScale = clamp(options.crestScale, 0.65, 1.45, 1.0);
    const flameTier = clampInt(options.flameTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, crestScale, flameTier, nightMode, scale: S });

    const PALETTES = {
        jungle_magma: { scales: '#2D6E48', belly: '#E6C78A', plate: '#2B3038', horn: '#C9B38C', dark: '#3A414A', ember: '#FF6A1A', iris: '#FF9E2C' },
        volcanic_ash: { scales: '#363942', belly: '#B87B52', plate: '#23252C', horn: '#9E8F7B', dark: '#2C3038', ember: '#FF4518', iris: '#FF7B24' },
        sunfire_jade: { scales: '#1F7A70', belly: '#F2DE9B', plate: '#264642', horn: '#DCC59A', dark: '#34494E', ember: '#FF9E2C', iris: '#FFE066' }
    };
    const pal = PALETTES[colorway] || PALETTES.jungle_magma;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.21 * S,
        chestRy: 0.195 * S,
        hipY: 0.48 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        headLen: 0.36 * S,
        craniumW: 0.205 * S,
        craniumH: 0.175 * S,
        neckH: 0.25 * S,
        neckFwd: 0.24 * S,
        tailLen: bodyLength * 0.96 * S,
        crestScale,
        flameTier
    });

    const matScales = makeMat('mat_lizard_scales', 'organic_skin', {
        color: pal.scales, roughness: 0.44, metalness: 0.04,
        microKind: 'scales', aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_lizard_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.52, metalness: 0.02,
        microKind: 'hide_wrinkle', aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matPlate = makeMat('mat_lizard_plate', 'secondary_trim', {
        color: pal.plate, roughness: 0.66, metalness: 0.06, microKind: 'scales'
    });
    const matHorn = makeMat('mat_lizard_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.74, metalness: 0.03, microKind: 'horn_bone'
    });
    const matDark = makeMat('mat_lizard_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.84
    });
    const matEmber = makeMat('mat_lizard_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.08,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.45,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jungle_magma;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_lizard_scales) matByName.mat_lizard_scales.color.set(p.scales);
        if (matByName.mat_lizard_belly) matByName.mat_lizard_belly.color.set(p.belly);
        if (matByName.mat_lizard_plate) matByName.mat_lizard_plate.color.set(p.plate);
        if (matByName.mat_lizard_horn) matByName.mat_lizard_horn.color.set(p.horn);
        if (matByName.mat_lizard_dark) matByName.mat_lizard_dark.color.set(p.dark);
        if (matByName.mat_lizard_ember) {
            matByName.mat_lizard_ember.color.set(g);
            setDayEmissive(matByName.mat_lizard_ember, g, 0.45);
            setNightEmissive(matByName.mat_lizard_ember, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.90, 0.032 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.06, bellyFlat: 0.12,
        muscleProfile: { pectoralBulge: 0.08, ribFluting: 0.04, flankTuck: 0.06, haunchFlare: 0.10 }
    });
    const torsoMesh = markNamedPart(makeMesh('lizard_torso', torsoSpec.makeTorsoGeo(), matScales));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.28, L.len * 0.64, 0.010 * S, 1 / (sMid.rx * 1.08), 0, { segX: 6, segY: 3, oval: 0.82 });
    const bellyPatch = makeMesh('lizard_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const zScute = (-0.54 + i * 0.27) * L.halfL;
        const sl = torsoSpec.evalAtZ(zScute);
        const scuteGeo = makeRoundedBox(sl.rx * 1.08, 0.016 * S, 0.072 * S, 0.007 * S, 1, 2.3);
        const scute = makeMesh(`lizard_ventral_scute_${i}`, scuteGeo, matBelly);
        scute.position.set(0, sl.botY + 0.004 * S, zScute);
        bodyPivot.add(scute);
        scuteGeo.dispose();
    }

    const haunchGeo = makeSmoothBlob(0.082 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.78, scaleY: 1.08, scaleZ: 1.24 });
    for (const [prefix, sLeg, zPos] of [['f', sFront, L.frontZ], ['r', sRear, L.rearZ]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const capMesh = makeMesh(`lizard_muscle_${prefix}${side}`, haunchGeo.clone(), matScales);
            capMesh.position.set(sgn * (sLeg.rx * 0.76), sLeg.cy - sLeg.ry * 0.14, zPos);
            bodyPivot.add(capMesh);
            blendSeamNormals(capMesh, null, torsoMesh, null, 0.045 * S);
        }
    }
    haunchGeo.dispose();

    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.125 * S,
        snoutH: 0.098 * S,
        snoutDrop: 0.018 * S,
        browRidge: 0.022 * S,
        orbitIndent: 0.012 * S,
        cheekboneFlare: 0.024 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matScales, {
        scale: S, name: 'lizard_neck', zNeck: L.halfL * 0.82,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.115 * S, rMid: 0.095 * S, rTip: 0.078 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (let i = 0; i < 3; i++) {
        const u = 0.24 + i * 0.24;
        const tInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.002 * S);
        const throatGeo = makeRoundedBox(tInfo.radius * 1.12, 0.014 * S, 0.052 * S, 0.006 * S, 1, 2.3);
        const throatPlate = makeMesh(`lizard_throat_scute_${i}`, throatGeo, matBelly);
        throatPlate.position.set(...tInfo.localPos);
        throatPlate.rotation.x = tInfo.rotX;
        tInfo.bone.add(throatPlate);
        throatGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 30], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.18, 0, 0], [0, 0, 0], { isPreview: false });
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('lizard_head', headGeo, matScales));
    headOffset.add(headMesh);
    headGeo.dispose();

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matScales, primary: matScales, trim: matPlate, horn: matHorn, trimDark: matDark, teeth: matHorn
    }, {
        faceHost: headOffset, archetypeRole: 'draconic', irisColor: pal.iris,
        pupilShape: 'slit', browFierceness: 0.72, hasArticulatedJaw: true, fangPairs: 2, attachCorrectives: true
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const isChipped = side === 'r';
        const hornScale = (isChipped ? 0.76 : 1.0) * L.crestScale;
        const basePt = evalCreatureHeadPoint(headSpec, 0.20, sgn * 42, -0.014 * S);
        const hPts = [
            basePt,
            [basePt[0] + sgn * 0.036 * S * hornScale, basePt[1] + 0.046 * S * hornScale, basePt[2] - 0.058 * S * hornScale],
            [basePt[0] + sgn * 0.052 * S * hornScale, basePt[1] + (isChipped ? 0.068 : 0.092) * S * hornScale, basePt[2] - 0.125 * S * hornScale]
        ];
        const hornGeo = makeTaperedTube(hPts, [0.022 * S, 0.015 * S, isChipped ? 0.010 * S : 0.004 * S], 10, 7);
        headOffset.add(markNamedPart(makeMesh(`lizard_horn_${side}`, hornGeo, matHorn)));
        hornGeo.dispose();
        if (isChipped && L.flameTier >= 1) {
            const scarGeo = makeRoundedBox(0.026 * S, 0.014 * S, 0.026 * S, 0.005 * S, 1, 2.2);
            const scarBand = makeMesh('lizard_horn_scar_r', scarGeo, matDark);
            scarBand.position.set(hPts[1][0], hPts[1][1], hPts[1][2]);
            scarBand.rotation.set(0.45, sgn * 0.25, -sgn * 0.35);
            headOffset.add(scarBand);
            scarGeo.dispose();
        }
    }

    if (L.flameTier >= 1) {
        const frillPts = [
            [0, -0.032 * S], [0.062 * S * L.crestScale, -0.044 * S],
            [0.088 * S * L.crestScale, 0.005 * S], [0.068 * S * L.crestScale, 0.048 * S * L.crestScale],
            [0, 0.036 * S]
        ];
        const frillGeo = makeBeveledExtrude(frillPts, 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.009 * S });
        const frillCoreGeo = makeBeveledExtrude([
            [0.012 * S, -0.018 * S], [0.054 * S * L.crestScale, -0.024 * S],
            [0.066 * S * L.crestScale, 0.006 * S], [0.048 * S * L.crestScale, 0.028 * S * L.crestScale],
            [0.012 * S, 0.018 * S]
        ], 0.016 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const anchor = evalCreatureHeadPoint(headSpec, 0.16, sgn * 84, -0.012 * S);
            const frillPivot = makeBonePivot(`ear_${side}_pivot`, headOffset, anchor, {
                role: 'frill_flare', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
                limitsDeg: { y: [-28, 28], z: [-18, 18] }
            });
            const frillOff = makeBoneOffset(frillPivot, `ear_${side}_off`, [0, sgn > 0 ? -0.42 : Math.PI + 0.42, 0.12 * sgn], [0, 0, 0], { isPreview: false });
            frillOff.add(makeMesh(`lizard_frill_${side}`, frillGeo, matPlate));
            if (L.flameTier >= 2) {
                frillOff.add(makeMesh(`lizard_frill_glow_${side}`, frillCoreGeo, matEmber, false));
            }
        }
        frillGeo.dispose();
        frillCoreGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const u = 0.22 + i * 0.25;
            const nInfo = neckRes.evalNeckAt(u, -0.006 * S);
            const hFin = (0.048 + i * 0.008) * S * L.crestScale;
            const nFinGeo = makeBeveledExtrude([[0, 0], [0.044 * S, 0], [0.014 * S, hFin], [-0.016 * S, hFin * 0.72]], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S });
            const nFin = makeMesh(`lizard_neck_spine_${i}`, nFinGeo, matPlate);
            nFin.position.set(...nInfo.localPos);
            nInfo.bone.add(nFin);
            nFinGeo.dispose();
        }
    }

    if (L.flameTier >= 2) {
        const browArmorGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.16, tEnd: 0.60, spanAngleDeg: 58, thickness: 0.010 * S, clearance: 0.008 * S, crestHeight: 0.012 * S
        });
        headOffset.add(makeMesh('lizard_brow_armor', browArmorGeo, matPlate));
        browArmorGeo.dispose();

        const browGemPt = evalCreatureHeadPoint(headSpec, 0.36, 0, 0.036 * S);
        const browGemGeo = makeFaceted(makeRoundedBox(0.026 * S, 0.018 * S, 0.042 * S, 0.006 * S, 1, 2.2));
        bakeConvexEdgeHighlight(browGemGeo, 0.18, 0.45);
        const browGem = makeMesh('lizard_brow_ember', browGemGeo, matEmber, false);
        browGem.position.set(...browGemPt);
        headOffset.add(browGem);
        browGemGeo.dispose();
    }

    const deg = Math.PI / 180;
    const legPairLens = { f: L.hipY, r: L.hipY };
    let hockHeight = L.hipY * 0.26;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -20;
        const lowerX = isFront ? -16 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = isFront ? sFront : sRear;
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const footClearY = 0.040 * S;
        const totalDrop = (L.hipY + originY - footClearY) / Math.max(0.6, cosSum);
        legPairLens[prefix] = totalDrop;
        if (!isFront) hockHeight = footClearY + totalDrop * 0.22 * Math.cos(a3);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matScales, {
                digitigrade: true,
                upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.068 : 0.076) * S, rJoint: 0.048 * S, rEnd: 0.036 * S,
                chubbyFlare: 0.18, profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.78), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`, ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'reptile_talon', {
                primary: matScales, claw: matHorn, pad: matBelly
            }, { scale: S * 0.88 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (L.flameTier >= 2) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.74,
                    clearance: 0.010 * S, flareTop: 0.008 * S, flareBot: 0.004 * S
                });
                const cuffMesh = makeMesh(`lizard_bracer_${prefix}${side}`, cuffGeo, matPlate);
                leg.lowerAttachFrame.add(cuffMesh);
                cuffGeo.dispose();
            }
        }
    }

    if (L.flameTier >= 1) {
        const spineCount = L.flameTier >= 3 ? 7 : 5;
        for (let i = 0; i < spineCount; i++) {
            const u = i / Math.max(1, spineCount - 1);
            const zPos = (0.64 - u * 1.32) * L.halfL;
            const archMult = 1.0 - Math.abs(u - 0.42) * 0.55;
            const finH = (0.088 + (L.flameTier >= 3 ? 0.032 : 0)) * S * L.crestScale * archMult;
            const finW = 0.072 * S;
            const dorsalPt = torsoSpec.evalSurfaceAt(zPos, 0, -0.016 * S);

            const outerGeo = makeBeveledExtrude([
                [-finW * 0.5, 0], [finW * 0.5, 0],
                [finW * 0.18, finH * 0.78], [-finW * 0.34, finH]
            ], 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S });
            const outerFin = makeMesh(`lizard_dorsal_fin_${i}`, outerGeo, matPlate);
            outerFin.position.set(...dorsalPt);
            bodyPivot.add(outerFin);
            outerGeo.dispose();

            if (L.flameTier >= 2) {
                const innerGeo = makeBeveledExtrude([
                    [-finW * 0.32, 0.012 * S], [finW * 0.28, 0.012 * S],
                    [finW * 0.08, finH * 0.92], [-finW * 0.40, finH * 1.14]
                ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S });
                const innerFin = makeMesh(`lizard_dorsal_ember_${i}`, innerGeo, matEmber, false);
                innerFin.position.set(...dorsalPt);
                bodyPivot.add(innerFin);
                innerGeo.dispose();
            }
        }
    }

    if (L.flameTier >= 2) {
        const ventFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.26, Math.PI * 0.36, -0.008 * S);
        const ventCollarGeo = makeRoundedBox(0.078 * S, 0.028 * S, 0.115 * S, 0.010 * S, 1, 2.3);
        const ventCollar = makeMesh('lizard_flank_vent_l', ventCollarGeo, matDark);
        ventCollar.position.set(...ventFrame.pos);
        ventCollar.rotation.set(...ventFrame.rotLongitudinal);
        bodyPivot.add(ventCollar);
        ventCollarGeo.dispose();

        const crystalOffsets = [
            { pos: [0, 0.022 * S, 0.022 * S], rot: [0.22, 0.1, -0.18], r: 0.020 * S, h: 0.056 * S },
            { pos: [-0.016 * S, 0.018 * S, -0.018 * S], rot: [-0.28, -0.15, -0.32], r: 0.016 * S, h: 0.044 * S },
            { pos: [0.018 * S, 0.016 * S, -0.006 * S], rot: [0.08, 0.2, 0.24], r: 0.014 * S, h: 0.038 * S }
        ];
        for (let i = 0; i < crystalOffsets.length; i++) {
            const c = crystalOffsets[i];
            const cGeo = makeFaceted(makeRoundedBox(c.r * 1.4, c.h, c.r * 1.4, c.r * 0.32, 1, 2.0));
            bakeConvexEdgeHighlight(cGeo, 0.20, 0.45);
            const cMesh = makeMesh(`lizard_flank_crystal_${i}`, cGeo, matEmber, false);
            cMesh.position.set(...c.pos);
            cMesh.rotation.set(...c.rot);
            ventCollar.add(cMesh);
            cGeo.dispose();
        }
    }

    const hipFrameR = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.30, -Math.PI * 0.38, -0.006 * S);
    const hipPlateGeo = makeRoundedBox(0.064 * S, 0.018 * S, 0.092 * S, 0.008 * S, 1, 2.4);
    const hipPlateR = makeMesh('lizard_hip_scute_r', hipPlateGeo, matPlate);
    hipPlateR.position.set(...hipFrameR.pos);
    hipPlateR.rotation.set(...hipFrameR.rotLongitudinal);
    bodyPivot.add(hipPlateR);
    hipPlateGeo.dispose();

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScales, {
        scale: S, style: 'terrestrial', name: 'lizard_tail',
        length: L.tailLen, droopY: -0.04 * S,
        rBase: 0.095 * S, rMid: 0.056 * S, rTip: 0.022 * S,
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-45, 45] } });
    }

    if (L.flameTier >= 1) {
        const tSpGeo = makeBeveledExtrude([[-0.024 * S, 0], [0.024 * S, 0], [0.004 * S, 0.048 * S * L.crestScale], [-0.018 * S, 0.058 * S * L.crestScale]], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S });
        for (let i = 0; i < 2; i++) {
            const b = tailRes.bones[i];
            if (!b) continue;
            const sp = makeMesh(`lizard_tail_spine_${i}`, tSpGeo, matPlate);
            sp.position.set(0, (0.056 - i * 0.018) * S, -0.08 * S);
            b.add(sp);
        }
        tSpGeo.dispose();
    }

    if (L.flameTier >= 2 && tailRes.tipBone) {
        const fScale = (L.flameTier >= 3 ? 1.28 : 1.0) * L.crestScale;
        const flameBase = tailRes.caudalAnchorLocal || [0, 0, 0];
        const flameCoreGeo = makeSmoothBlob(0.042 * S * fScale, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.72, scaleY: 1.45, scaleZ: 0.82 });
        const flameCore = makeMesh('lizard_tail_flame_core', flameCoreGeo, matEmber, false);
        flameCore.position.set(flameBase[0], flameBase[1] + 0.042 * S * fScale, flameBase[2] - 0.018 * S);
        tailRes.tipBone.add(flameCore);
        flameCoreGeo.dispose();

        const tonguePts = [
            [-0.028 * S * fScale, 0], [0.028 * S * fScale, 0],
            [0.016 * S * fScale, 0.095 * S * fScale], [-0.012 * S * fScale, 0.145 * S * fScale],
            [-0.036 * S * fScale, 0.072 * S * fScale]
        ];
        const tongueGeo = makeBeveledExtrude(tonguePts, 0.016 * S * fScale, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S });
        for (const [idx, rotY, offY] of [[0, 0, 0.018 * S], [1, 0.65, 0.010 * S], [2, -0.65, 0.010 * S]]) {
            const tMesh = makeMesh(`lizard_tail_flame_tongue_${idx}`, tongueGeo, matEmber, false);
            tMesh.position.set(flameBase[0], flameBase[1] + offY, flameBase[2] - 0.020 * S);
            tMesh.rotation.set(-0.22, rotY, 0);
            tailRes.tipBone.add(tMesh);
        }
        tongueGeo.dispose();
    }

    addSocket('head_top', headOffset, [0, L.craniumH * 0.56, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.022 * S, L.headLen * 0.78];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_lizard_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_lizard_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legPairLens.f + legPairLens.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legPairLens.f.toFixed(4)),
            rearLegLength: Number(legPairLens.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number(hockHeight.toFixed(4))
        }
    });
}