// Asset: alligator | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Blueprint: Low-slung armored crocodilian quadruped with articulated jaw, dorsal osteoderm rows, lateral swimming tail, and asymmetric swamp-moss/tracker accents.
// Rig: quadruped_creature (hybrid_skinned: body_pivot -> neck/head/jaw + 4 digitigrade legs + 3-bone swimming tail).

export const meta = {
    id: 'alligator',
    name: 'Alligator',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_predator', 'articulated_jaw', 'equippable_sockets'],
    sceneTags: ['alligator', 'reptile', 'swamp', 'predator', 'quadruped', 'wildlife'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bayou_olive', options: ['bayou_olive', 'albino_ivory', 'obsidian_mire'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.28, min: 1.08, max: 1.52, step: 0.06 },
        scuteTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        jawOpen: { type: 'number', group: 'state', default: 0.12, min: 0.0, max: 0.85, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bayou Bull Alligator', values: { colorway: 'bayou_olive', accentColor: '', bodyLength: 1.28, scuteTier: 2, jawOpen: 0.12, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Juvenile Gator', values: { colorway: 'bayou_olive', accentColor: '', bodyLength: 1.08, scuteTier: 0, jawOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ancient Swamp Sovereign', values: { colorway: 'obsidian_mire', accentColor: '#FF9E2C', bodyLength: 1.52, scuteTier: 3, jawOpen: 0.45, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Nocturnal Stalker', values: { colorway: 'obsidian_mire', accentColor: '#00E5FF', bodyLength: 1.34, scuteTier: 2, jawOpen: 0.30, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Albino Marsh Monarch', values: { colorway: 'albino_ivory', accentColor: '#FF3B6B', bodyLength: 1.22, scuteTier: 1, jawOpen: 0.20, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['swamp_cypress_tree', 'bayou_wooden_dock', 'snapping_turtle', 'marsh_reed_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeSkinnedLimb, makeSculptedPawOrHoof, makeConformedLimbCuff,
        makeCurvedPatch, makeSmoothBlob, makeRoundedBox, blendSeamNormals,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bayou_olive', 'albino_ivory', 'obsidian_mire'], 'bayou_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.08, 1.52, 1.28);
    const scuteTier = clampInt(options.scuteTier, 0, 3, 2);
    const jawOpen = clamp(options.jawOpen, 0.0, 0.85, 0.12);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, scuteTier, jawOpen, nightMode, scale: S });

    const PALETTES = {
        bayou_olive: { skin: '#3D5635', scute: '#24361F', belly: '#D8C89B', horn: '#E8DFC5', moss: '#527E3A', brass: '#D4A24C', eye: '#D9A726', glow: '#FF9E2C' },
        albino_ivory: { skin: '#EAE4D4', scute: '#CFC4AE', belly: '#FFF8EA', horn: '#F5EFE2', moss: '#6B9154', brass: '#C89B54', eye: '#E0485A', glow: '#FF3B6B' },
        obsidian_mire: { skin: '#2A332D', scute: '#181F1B', belly: '#9E9B84', horn: '#D9D2BE', moss: '#3B5C34', brass: '#B68C48', eye: '#E89B24', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.bayou_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.255 * S,
        chestRy: 0.165 * S,
        hipY: 0.36 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        headLen: 0.52 * S,
        craniumW: 0.22 * S,
        craniumH: 0.145 * S,
        snoutW: 0.155 * S,
        snoutH: 0.082 * S,
        neckH: 0.055 * S,
        neckFwd: 0.23 * S,
        tailLen: bodyLength * 1.08 * S,
        scuteScale: (0.85 + scuteTier * 0.18) * S
    });

    const matSkin = makeMat('mat_gator_skin', 'organic_skin', { color: pal.skin, roughness: 0.54, metalness: 0.03, microKind: 'scales' });
    const matScute = makeMat('mat_gator_scute', 'secondary_trim', { color: pal.scute, roughness: 0.44, metalness: 0.06, microKind: 'scales' });
    const matBelly = makeMat('mat_gator_belly', 'organic_skin', { color: pal.belly, roughness: 0.68, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matHorn = makeMat('mat_gator_horn', 'stone_mineral', { color: pal.horn, roughness: 0.34, metalness: 0.04, microKind: 'horn_bone' });
    const matGum = makeMat('mat_gator_gum', 'organic_skin', { color: '#632B32', roughness: 0.42, metalness: 0.02 });
    const matMoss = makeMat('mat_gator_moss', 'cloth_accent', { color: pal.moss, roughness: 0.88, metalness: 0.01 });
    const matBrass = makeMat('mat_gator_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_gator_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bayou_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gator_skin) matByName.mat_gator_skin.color.set(p.skin);
        if (matByName.mat_gator_scute) matByName.mat_gator_scute.color.set(p.scute);
        if (matByName.mat_gator_belly) matByName.mat_gator_belly.color.set(p.belly);
        if (matByName.mat_gator_horn) matByName.mat_gator_horn.color.set(p.horn);
        if (matByName.mat_gator_moss) matByName.mat_gator_moss.color.set(p.moss);
        if (matByName.mat_gator_brass) matByName.mat_gator_brass.color.set(p.brass);
        if (matByName.mat_gator_glow) {
            matByName.mat_gator_glow.color.set(g);
            setDayEmissive(matByName.mat_gator_glow, g, 0.12);
            setNightEmissive(matByName.mat_gator_glow, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-32, 32], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.92, 0.84, 0.015 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.02, bellyFlat: 0.24,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.08, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('alligator_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 24, radialSeg: 18 }), matSkin));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyCount = 5;
    for (let i = 0; i < bellyCount; i++) {
        const u = i / (bellyCount - 1);
        const z = -L.halfL * 0.72 + u * (L.halfL * 1.44);
        const sl = torsoSpec.evalAtZ(z);
        const pw = sl.rx * 1.56;
        const ph = (L.halfL * 1.44) / bellyCount * 1.06;
        const patchGeo = makeCurvedPatch(pw, ph, 0.016 * S, 1.65 / Math.max(0.2, S), 0.15, { segX: 6, segY: 3, oval: 0.25 });
        const plate = makeMesh(`belly_scute_${i}`, patchGeo, matBelly);
        plate.position.set(0, sl.botY + 0.008 * S, z);
        plate.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(plate);
    }

    if (scuteTier >= 1) {
        const rowZCount = scuteTier >= 3 ? 7 : 6;
        const innerAng = 0.26;
        const outerAng = 0.62;
        for (let i = 0; i < rowZCount; i++) {
            const u = i / (rowZCount - 1);
            const z = -L.halfL * 0.76 + u * (L.halfL * 1.52);
            const taper = 1.0 - Math.abs(u - 0.5) * 0.38;
            const rBaseScute = 0.028 * L.scuteScale * taper;
            for (const sgn of [-1, 1]) {
                const fr = torsoSpec.evalSurfaceFrameAt(z, sgn * innerAng, -0.008 * S);
                const geo = makeSmoothBlob(rBaseScute, {
                    wSeg: 6, hSeg: 4, amp: 0.08, scaleX: 0.72, scaleY: 0.95 + (scuteTier >= 3 ? 0.35 : 0), scaleZ: 1.55, seed: i * 17 + (sgn > 0 ? 3 : 9)
                });
                const scute = makeMesh(`dorsal_scute_in_${sgn > 0 ? 'l' : 'r'}_${i}`, geo, matScute);
                scute.position.set(...fr.pos);
                scute.rotation.set(fr.rotLongitudinal[0] + (rand() - 0.5) * 0.06, fr.rotLongitudinal[1], fr.rotLongitudinal[2] + sgn * 0.12);
                bodyPivot.add(scute);

                if (scuteTier >= 2 && i > 0 && i < rowZCount - 1) {
                    const frOut = torsoSpec.evalSurfaceFrameAt(z, sgn * outerAng, -0.010 * S);
                    const geoOut = makeSmoothBlob(rBaseScute * 0.82, {
                        wSeg: 6, hSeg: 4, amp: 0.08, scaleX: 0.68, scaleY: 0.75, scaleZ: 1.42, seed: i * 29 + (sgn > 0 ? 5 : 11)
                    });
                    const scuteOut = makeMesh(`dorsal_scute_out_${sgn > 0 ? 'l' : 'r'}_${i}`, geoOut, matScute);
                    scuteOut.position.set(...frOut.pos);
                    scuteOut.rotation.set(frOut.rotLongitudinal[0], frOut.rotLongitudinal[1], frOut.rotLongitudinal[2] + sgn * 0.32);
                    bodyPivot.add(scuteOut);
                }
            }
        }
    }

    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.018 * S,
        browRidge: 0.14,
        orbitIndent: 0.12,
        cheekboneFlare: 0.14
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matSkin, {
        scale: S, name: 'alligator_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.135 * S, rMid: 0.122 * S, rTip: 0.102 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (const uNeck of [0.28, 0.58]) {
        const thInfo = neckRes.evalNeckSurfaceAt(uNeck, Math.PI, -0.006 * S);
        const thPlate = makeMesh(`neck_throat_${Math.round(uNeck * 100)}`, makeRoundedBox(0.14 * S, 0.022 * S, 0.068 * S, 0.008 * S, 1, 2.3), matBelly);
        thPlate.position.set(...thInfo.localPos);
        thPlate.rotation.set(thInfo.rotX, 0, 0);
        thInfo.bone.add(thPlate);

        if (scuteTier >= 1) {
            const dnInfo = neckRes.evalNeckAt(uNeck, -0.006 * S);
            for (const sgn of [-1, 1]) {
                const nScute = makeMesh(`neck_nuchal_${sgn > 0 ? 'l' : 'r'}_${Math.round(uNeck * 100)}`, makeSmoothBlob(0.024 * L.scuteScale, {
                    wSeg: 6, hSeg: 4, amp: 0.07, scaleX: 0.72, scaleY: 0.85, scaleZ: 1.38, seed: Math.round(uNeck * 100) + (sgn > 0 ? 1 : 4)
                }), matScute);
                nScute.position.set(dnInfo.localPos[0] + sgn * 0.036 * S, dnInfo.localPos[1], dnInfo.localPos[2]);
                dnInfo.bone.add(nScute);
            }
        }
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 26], y: [-38, 38], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.05, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('alligator_head', makeCreatureHeadLoft(headSpec), matSkin));
    headOffset.add(headMesh);

    const facial = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matSkin, primary: matSkin, trim: matScute, horn: matHorn, nostril: matScute, gum: matGum, teeth: matHorn, tongue: matGum
    }, {
        faceHost: headOffset, archetypeRole: 'draconic', irisColor: pal.eye, pupilShape: 'slit',
        gumColor: '#632B32', browFierceness: 0.72, jawOpenRatio: jawOpen, hasArticulatedJaw: true, fangPairs: 5, attachCorrectives: true
    });

    for (const sgn of [-1, 1]) {
        const nosPt = evalCreatureHeadPoint(headSpec, 0.88, sgn * 28, -0.004 * S);
        const nosBoss = makeMesh(`snout_nostril_boss_${sgn > 0 ? 'l' : 'r'}`, makeSmoothBlob(0.022 * S, {
            wSeg: 6, hSeg: 5, amp: 0.05, scaleX: 0.95, scaleY: 0.72, scaleZ: 1.25, seed: sgn > 0 ? 21 : 22
        }), matScute);
        nosBoss.position.set(...nosPt);
        headOffset.add(nosBoss);

        if (scuteTier >= 1) {
            const browPt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 42, -0.003 * S);
            const browCrest = makeMesh(`brow_ridge_${sgn > 0 ? 'l' : 'r'}`, makeSmoothBlob(0.026 * L.scuteScale, {
                wSeg: 6, hSeg: 4, amp: 0.06, scaleX: 0.75, scaleY: 0.82, scaleZ: 1.55, seed: sgn > 0 ? 31 : 32
            }), matScute);
            browCrest.position.set(...browPt);
            headOffset.add(browCrest);
        }

        if (nightMode) {
            const glintPt = evalCreatureHeadPoint(headSpec, 0.36, sgn * 56, 0.004 * S);
            const eyeGlint = makeMesh(`eye_tapetum_glint_${sgn > 0 ? 'l' : 'r'}`, makeSmoothBlob(0.011 * S, { wSeg: 6, hSeg: 4 }), matGlow);
            eyeGlint.position.set(...glintPt);
            headOffset.add(eyeGlint);
        }
    }

    if (scuteTier >= 2) {
        const crownPt = evalCreatureHeadPoint(headSpec, 0.16, 0, -0.004 * S);
        const crownPlate = makeMesh('cranial_table_plate', makeRoundedBox(0.11 * S, 0.022 * S, 0.10 * S, 0.008 * S, 1, 2.3), matScute);
        crownPlate.position.set(...crownPt);
        headOffset.add(crownPlate);
    }

    const deg = Math.PI / 180;
    let frontLegLen = 0.28 * S;
    let rearLegLen = 0.28 * S;
    let frontRightLeg = null;

    for (const [prefix, isFront, zPos, sRef] of [['f', true, L.frontZ, sFront], ['r', false, L.rearZ, sRear]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const originY = sRef.cy - sRef.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.045 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const haunch = makeMesh(`haunch_${prefix}${side}`, makeSmoothBlob(0.088 * S, {
                wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.85, scaleY: 0.95, scaleZ: 1.25, seed: (isFront ? 40 : 60) + (sgn > 0 ? 1 : 2)
            }), matSkin);
            haunch.position.set(sgn * (sRef.rx * 0.72), originY + 0.02 * S, zPos);
            bodyPivot.add(haunch);
            bodyPivot.updateMatrixWorld(true);
            blendSeamNormals(haunch, haunch.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.06 * S);

            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSkin, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: 0.072 * S,
                chubbyFlare: 0.20,
                rJoint: 0.052 * S,
                rEnd: 0.042 * S,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sRef.rx * 0.82), originY, zPos],
                restAngleXDeg: restX,
                lowerBendXDeg: lowerX,
                ankleBendXDeg: ankleX,
                restAngleZDeg: sgn * 10,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'reptile_talon', { primary: matSkin, claw: matHorn, pad: matBelly }, { scale: S * 0.92 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (isFront && side === 'r') frontRightLeg = leg;
        }
    }

    if (frontRightLeg) {
        const bandGeo = makeConformedLimbCuff(frontRightLeg, {
            segment: 'lower', yStartFrac: 0.52, yEndFrac: 0.82, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S, radialSeg: 12
        });
        const trackerBand = markNamedPart(makeMesh('wildlife_tracker_band_r', bandGeo, matBrass));
        frontRightLeg.lowerAttachFrame.add(trackerBand);
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matSkin, {
        scale: S, style: 'terrestrial', name: 'alligator_tail',
        zAttach: -L.halfL * 0.80, length: L.tailLen, droopY: -0.05 * S,
        rBase: 0.145 * S, rMid: 0.095 * S, rTip: 0.022 * S,
        aspect: 1.28, boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-18, 22], y: [-38, 38] } });
    }

    if (scuteTier >= 1) {
        const tailSegLen = L.tailLen / 3;
        for (let bIdx = 0; bIdx < tailRes.bones.length; bIdx++) {
            const bone = tailRes.bones[bIdx];
            const isDouble = bIdx === 0;
            const finsPerBone = scuteTier >= 3 ? 3 : 2;
            for (let f = 0; f < finsPerBone; f++) {
                const uLocal = (f + 0.45) / finsPerBone;
                const zLoc = -uLocal * tailSegLen;
                const yTop = (0.12 - (bIdx * 0.036 + uLocal * 0.028)) * S;
                const finH = (0.042 + (bIdx === 1 ? 0.016 : 0)) * L.scuteScale;
                if (isDouble) {
                    for (const sgn of [-1, 1]) {
                        const tFin = makeMesh(`tail_crest_b${bIdx}_${sgn > 0 ? 'l' : 'r'}_${f}`, makeSmoothBlob(finH * 0.62, {
                            wSeg: 6, hSeg: 4, amp: 0.06, scaleX: 0.42, scaleY: 1.35, scaleZ: 1.48, seed: 80 + f * 5 + (sgn > 0 ? 1 : 2)
                        }), matScute);
                        tFin.position.set(sgn * 0.032 * S, yTop, zLoc);
                        bone.add(tFin);
                    }
                } else {
                    const tFin = makeMesh(`tail_crest_single_b${bIdx}_${f}`, makeSmoothBlob(finH * 0.72, {
                        wSeg: 6, hSeg: 4, amp: 0.06, scaleX: 0.32, scaleY: 1.55, scaleZ: 1.65, seed: 100 + bIdx * 11 + f
                    }), matScute);
                    tFin.position.set(0, yTop, zLoc);
                    bone.add(tFin);
                }
            }
        }
    }

    const mossFr1 = torsoSpec.evalSurfaceFrameAt(L.frontZ * 0.45, 0.52, -0.008 * S);
    const mossClusterL = markNamedPart(makeMesh('swamp_moss_shoulder_l', makeSmoothBlob(0.056 * S, {
        wSeg: 7, hSeg: 5, amp: 0.14, scaleX: 1.15, scaleY: 0.42, scaleZ: 1.45, seed: 201
    }), matMoss));
    mossClusterL.position.set(...mossFr1.pos);
    mossClusterL.rotation.set(...mossFr1.rotLongitudinal);
    bodyPivot.add(mossClusterL);

    if (scuteTier >= 2) {
        for (let m = 0; m < 2; m++) {
            const spFr = torsoSpec.evalSurfaceFrameAt(L.frontZ * (0.28 + m * 0.30), 0.46 + m * 0.14, 0.006 * S);
            const spore = makeMesh(`marsh_spore_bud_${m}`, makeSmoothBlob(0.015 * S, { wSeg: 6, hSeg: 4 }), matGlow);
            spore.position.set(...spFr.pos);
            bodyPivot.add(spore);
        }
    }

    const scarFr = torsoSpec.evalSurfaceFrameAt(L.rearZ * 0.42, -0.78, -0.005 * S);
    const battleScarR = makeMesh('battle_scar_flank_r', makeRoundedBox(0.014 * S, 0.010 * S, 0.13 * S, 0.004 * S, 1, 2.2), matBelly);
    battleScarR.position.set(...scarFr.pos);
    battleScarR.rotation.set(scarFr.rotLongitudinal[0] + 0.18, scarFr.rotLongitudinal[1], scarFr.rotLongitudinal[2] - 0.35);
    bodyPivot.add(battleScarR);

    addSocket('head_top', headOffset, [0, L.craniumH * 0.55, L.headLen * 0.14], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = facial && facial.jawHost ? facial.jawHost : headOffset;
    const mouthPos = facial && facial.jawMouthAnchorLocal ? facial.jawMouthAnchorLocal : [0, -0.02 * S, L.headLen * 0.74];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_alligator_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_alligator_head', type: 'box', parentNode: headOffset, layer: 'creature' });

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