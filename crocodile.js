// Asset: crocodile | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi marsh crocodile with 3-zone armored torso, articulated jaw, osteoderm scutes, and skinned propulsion tail.
export const meta = {
    id: 'crocodile',
    name: 'Marsh Crocodile',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ambient_wildlife', 'animated_creature', 'bite_attack'],
    sceneTags: ['crocodile', 'reptile', 'swamp', 'river', 'predator', 'wildlife'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'marsh_olive', options: ['marsh_olive', 'albino_ivory', 'obsidian_caiman'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.32, max: 1.82, step: 0.06 },
        crestTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        jawOpen: { type: 'number', group: 'state', default: 0.18, min: 0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Marsh Crocodile', values: { colorway: 'marsh_olive', accentColor: '', bodyLength: 1.56, crestTier: 2, jawOpen: 0.18, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Smooth Juvenile', values: { colorway: 'marsh_olive', accentColor: '', bodyLength: 1.32, crestTier: 0, jawOpen: 0.0, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Ancient Alpha', values: { colorway: 'obsidian_caiman', accentColor: '#FF9E2C', bodyLength: 1.82, crestTier: 3, jawOpen: 0.55, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Swamp Stalker', values: { colorway: 'obsidian_caiman', accentColor: '#00E5FF', bodyLength: 1.62, crestTier: 2, jawOpen: 0.35, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Albino Snapper', values: { colorway: 'albino_ivory', accentColor: '#FF3B6B', bodyLength: 1.44, crestTier: 1, jawOpen: 0.7, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['hippopotamus', 'swamp_mangrove_tree', 'wooden_river_raft', 'river_reed_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeRoundedBox, makeSmoothBlob, makeCurvedPatch,
        makeFaceted, bakeConvexEdgeHighlight, blendSeamNormals,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['marsh_olive', 'albino_ivory', 'obsidian_caiman'], 'marsh_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.32, 1.82, 1.56);
    const crestTier = clampInt(options.crestTier, 0, 3, 2);
    const jawOpen = clamp(options.jawOpen, 0, 1.0, 0.18);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, crestTier, jawOpen, nightMode, scale: S });

    const PALETTES = {
        marsh_olive: {
            skin: '#3F5D3A', scute: '#2A3F28', belly: '#D8CFAF', dark: '#1D291C',
            teeth: '#F5EFE0', gum: '#8E4A4E', tongue: '#B35D63', moss: '#4F8A44', eye: '#E5A92A', glow: '#FF9E2C'
        },
        albino_ivory: {
            skin: '#EAE2CF', scute: '#CFC3A8', belly: '#F7F3E8', dark: '#8C7E6A',
            teeth: '#FFFDF7', gum: '#C97A82', tongue: '#D98C94', moss: '#6B9B5E', eye: '#D9465F', glow: '#FF3B6B'
        },
        obsidian_caiman: {
            skin: '#2B3238', scute: '#1C2228', belly: '#8C897C', dark: '#13171B',
            teeth: '#EAE4D4', gum: '#6E363E', tongue: '#8F4850', moss: '#2E6B5C', eye: '#00E5FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.marsh_olive;
    const glowHex = resolveHex(accentColor, pal.glow);
    const eyeHex = resolveHex(accentColor, pal.eye);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.28 * S,
        chestRy: 0.19 * S,
        hipY: 0.40 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        seatZ: 0.04 * S,
        headLen: 0.68 * S,
        craniumW: 0.26 * S,
        craniumH: 0.16 * S,
        snoutW: 0.155 * S,
        snoutH: 0.085 * S,
        neckH: 0.06 * S,
        neckFwd: 0.24 * S,
        tailLen: 1.18 * S,
        footClearY: 0.046 * S
    });

    const matSkin = makeMat('mat_croc_skin', 'primary_surface', {
        color: pal.skin, roughness: 0.50, metalness: 0.02, microKind: 'scales', normalScale: 0.9, weathering: 'subtle'
    });
    const matScute = makeMat('mat_croc_scute', 'stone_mineral', {
        color: pal.scute, roughness: 0.74, metalness: 0.03, microKind: 'horn_bone', normalScale: 1.0
    });
    const matBelly = makeMat('mat_croc_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matDark = makeMat('mat_croc_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.68, metalness: 0.04, microKind: 'scales'
    });
    const matTeeth = makeMat('mat_croc_teeth', 'secondary_trim', {
        color: pal.teeth, roughness: 0.28, metalness: 0.04, microKind: 'horn_bone'
    });
    const matGum = makeMat('mat_croc_gum', 'organic_skin', {
        color: pal.gum, roughness: 0.34, metalness: 0.02
    });
    const matTongue = makeMat('mat_croc_tongue', 'organic_skin', {
        color: pal.tongue, roughness: 0.38, metalness: 0.02
    });
    const matMoss = makeMat('mat_croc_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.88, metalness: 0.01
    });
    const matGlow = makeMat('mat_croc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.marsh_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_croc_skin) matByName.mat_croc_skin.color.set(p.skin);
        if (matByName.mat_croc_scute) matByName.mat_croc_scute.color.set(p.scute);
        if (matByName.mat_croc_belly) matByName.mat_croc_belly.color.set(p.belly);
        if (matByName.mat_croc_dark) matByName.mat_croc_dark.color.set(p.dark);
        if (matByName.mat_croc_teeth) matByName.mat_croc_teeth.color.set(p.teeth);
        if (matByName.mat_croc_gum) matByName.mat_croc_gum.color.set(p.gum);
        if (matByName.mat_croc_tongue) matByName.mat_croc_tongue.color.set(p.tongue);
        if (matByName.mat_croc_moss) matByName.mat_croc_moss.color.set(p.moss);
        if (matByName.mat_croc_glow) {
            matByName.mat_croc_glow.color.set(g);
            setDayEmissive(matByName.mat_croc_glow, g, 0.15);
            setNightEmissive(matByName.mat_croc_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-35, 35], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.96, 0.88, 0.02 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.02, bellyFlat: 0.34,
        muscleProfile: { pectoralBulge: 0.10, ribFluting: 0.08, flankTuck: 0.06, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('croc_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 20, radialSeg: 18 }), matSkin));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.seatZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    for (let i = 0; i < 6; i++) {
        const u = i / 5;
        const zPos = (-0.72 + u * 1.44) * L.halfL;
        const s = torsoSpec.evalAtZ(zPos);
        const plateW = s.rx * 1.42;
        const plateLen = (L.len * 0.72) / 5.4;
        const patchGeo = makeCurvedPatch(plateW, plateLen, 0.016 * S, 1.15 / S, 0.18 / S, { segX: 6, segY: 3, oval: 0.25 });
        const bellyPlate = makeMesh(`croc_belly_scute_${i + 1}`, patchGeo, matBelly);
        bellyPlate.position.set(0, s.botY + 0.004 * S, zPos);
        bellyPlate.rotation.x = Math.PI * 0.5;
        bodyPivot.add(bellyPlate);
    }

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matSkin, {
        scale: S, name: 'croc_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.148 * S, rMid: 0.132 * S, rTip: 0.116 * S,
        aspect: 0.86, craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 3,
        limitsDeg: { x: [-18, 20], y: [-35, 35], z: [-14, 14] }
    });

    for (let i = 0; i < 3; i++) {
        const u = 0.22 + i * 0.28;
        const info = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.005 * S);
        const throatGeo = makeRoundedBox(info.radius * 1.32, 0.022 * S, 0.058 * S, 0.008 * S, 1, 2.3);
        const throatPlate = makeMesh(`croc_throat_scute_${i + 1}`, throatGeo, matBelly);
        throatPlate.position.set(...info.localPos);
        throatPlate.rotation.x = info.rotX;
        info.bone.add(throatPlate);
    }

    if (crestTier >= 1) {
        const neckScuteCount = crestTier >= 3 ? 3 : 2;
        for (let i = 0; i < neckScuteCount; i++) {
            const u = 0.22 + (i / Math.max(1, neckScuteCount - 1)) * 0.52;
            const info = neckRes.evalNeckAt(u, -0.006 * S);
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const scuteGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.032 * S, {
                    wSeg: 6, hSeg: 5, scaleX: 0.72, scaleY: crestTier >= 3 ? 1.05 : 0.78, scaleZ: 1.25, seed: 30 + i * 5 + sgn
                })), 0.12);
                const scute = makeMesh(`croc_neck_scute_${i + 1}_${side}`, scuteGeo, matScute);
                scute.position.set(info.localPos[0] + sgn * 0.044 * S, info.localPos[1], info.localPos[2]);
                scute.rotation.z = -sgn * 0.22;
                info.bone.add(scute);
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
        snoutDrop: 0.012 * S,
        browRidge: 0.022 * S,
        cheekboneFlare: 0.024 * S
    };
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 22], y: [-40, 40], z: [-18, 18] }
    }));
    const headMesh = markNamedPart(makeMesh('croc_head', makeCreatureHeadLoft(headSpec), matSkin));
    headPivot.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matSkin, primary: matSkin, trim: matScute, horn: matTeeth,
        nostril: matDark, trimDark: matDark, gum: matGum, teeth: matTeeth, tongue: matTongue
    }, {
        archetypeRole: 'draconic',
        irisColor: eyeHex,
        pupilShape: 'slit',
        gumColor: pal.gum,
        browFierceness: 0.75,
        jawOpenRatio: jawOpen,
        hasArticulatedJaw: true,
        fangPairs: 4,
        attachCorrectives: true
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const browPt = evalCreatureHeadPoint(headSpec, 0.30, sgn * 34, -0.006 * S);
        const browGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.036 * S, {
            wSeg: 6, hSeg: 5, scaleX: 0.85, scaleY: side === 'r' ? 0.62 : 0.82, scaleZ: 1.45, seed: 11 + sgn
        })), 0.14);
        const browBoss = makeMesh(`croc_brow_ridge_${side}`, browGeo, matScute);
        browBoss.position.set(...browPt);
        browBoss.rotation.set(0.08, sgn * 0.14, -sgn * 0.18);
        headPivot.add(browBoss);

        const glintPt = evalCreatureHeadPoint(headSpec, 0.32, sgn * 50, 0.004 * S);
        const glint = makeMesh(`croc_eye_glint_${side}`, makeRoundedBox(0.012 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.2), matGlow);
        glint.position.set(...glintPt);
        headPivot.add(glint);
    }

    const nasalPt = evalCreatureHeadPoint(headSpec, 0.86, 0, -0.005 * S);
    const nasalGeo = makeRoundedBox(0.088 * S, 0.032 * S, 0.072 * S, 0.012 * S, 2, 2.4);
    const nasalBoss = makeMesh('croc_nasal_boss', nasalGeo, matScute);
    nasalBoss.position.set(...nasalPt);
    headPivot.add(nasalBoss);

    const snagPt = evalCreatureHeadPoint(headSpec, 0.74, -108, 0.002 * S);
    const snagGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.014 * S, {
        wSeg: 6, hSeg: 5, scaleX: 0.75, scaleY: 1.95, scaleZ: 0.85, seed: 77
    })), 0.10);
    const snagTooth = makeMesh('croc_snag_fang_r', snagGeo, matTeeth);
    snagTooth.position.set(snagPt[0], snagPt[1] - 0.012 * S, snagPt[2]);
    snagTooth.rotation.set(0.14, 0, 0.22);
    headPivot.add(snagTooth);

    if (crestTier >= 1) {
        const dorsalCount = crestTier >= 3 ? 7 : 6;
        for (let i = 0; i < dorsalCount; i++) {
            const u = i / Math.max(1, dorsalCount - 1);
            const zPos = (-0.74 + u * 1.46) * L.halfL;
            const inSeatZone = Math.abs(zPos - L.seatZ) <= 0.14 * S;
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const ang = inSeatZone ? sgn * 0.44 : sgn * 0.32;
                const frame = torsoSpec.evalSurfaceFrameAt(zPos, ang, -0.006 * S);
                const hScale = crestTier >= 3 ? 1.15 : (crestTier >= 2 ? 0.92 : 0.72);
                const scuteGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.038 * S, {
                    wSeg: 6, hSeg: 5, scaleX: 0.85, scaleY: hScale, scaleZ: 1.35, seed: 100 + i * 7 + sgn
                })), 0.14);
                const scute = makeMesh(`croc_dorsal_scute_${i + 1}_${side}`, scuteGeo, matScute);
                scute.position.set(...frame.pos);
                scute.rotation.set(frame.rotLongitudinal[0] + (rand() - 0.5) * 0.05, frame.rotLongitudinal[1], frame.rotLongitudinal[2] - sgn * 0.24);
                bodyPivot.add(scute);

                if (crestTier >= 2 && i > 0 && i < dorsalCount - 1) {
                    const fLat = torsoSpec.evalSurfaceFrameAt(zPos, sgn * 0.78, -0.006 * S);
                    const latGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.028 * S, {
                        wSeg: 6, hSeg: 4, scaleX: 0.78, scaleY: 0.65, scaleZ: 1.22, seed: 160 + i * 7 + sgn
                    })), 0.12);
                    const latScute = makeMesh(`croc_flank_scute_${i}_${side}`, latGeo, matDark);
                    latScute.position.set(...fLat.pos);
                    latScute.rotation.set(fLat.rotLongitudinal[0], fLat.rotLongitudinal[1], fLat.rotLongitudinal[2] - sgn * 0.58);
                    bodyPivot.add(latScute);
                }
            }

            if (crestTier >= 3 && !inSeatZone) {
                const fCenter = torsoSpec.evalSurfaceFrameAt(zPos, 0, -0.005 * S);
                const keelGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.034 * S, {
                    wSeg: 6, hSeg: 5, scaleX: 0.58, scaleY: 1.32, scaleZ: 1.38, seed: 220 + i
                })), 0.16);
                const keel = makeMesh(`croc_alpha_keel_${i + 1}`, keelGeo, matDark);
                keel.position.set(...fCenter.pos);
                keel.rotation.set(...fCenter.rotLongitudinal);
                bodyPivot.add(keel);
            }
        }

        const mossFrame = torsoSpec.evalSurfaceFrameAt(L.seatZ - 0.24 * S, 0.58, -0.004 * S);
        const mossPatch = makeMesh('croc_swamp_moss_l', makeSmoothBlob(0.048 * S, {
            wSeg: 7, hSeg: 5, scaleX: 1.25, scaleY: 0.42, scaleZ: 1.65, seed: 312
        }), matMoss);
        mossPatch.position.set(...mossFrame.pos);
        mossPatch.rotation.set(mossFrame.rotLongitudinal[0], mossFrame.rotLongitudinal[1], mossFrame.rotLongitudinal[2] - 0.45);
        bodyPivot.add(mossPatch);

        const sporeFrame = torsoSpec.evalSurfaceFrameAt(L.seatZ - 0.22 * S, 0.55, 0.012 * S);
        const sporeNode = makeMesh('croc_swamp_spore_l', makeRoundedBox(0.022 * S, 0.016 * S, 0.022 * S, 0.006 * S, 1, 2.4), matGlow);
        sporeNode.position.set(...sporeFrame.pos);
        bodyPivot.add(sporeNode);
    }

    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    for (const [prefix, isFront, zPos, sLeg] of [['f', true, L.frontZ, sFront], ['r', false, L.rearZ, sRear]]) {
        const restX = isFront ? 12 : -18;
        const lowerX = isFront ? -16 : 38;
        const ankleX = isFront ? 4 : -20;
        const restZDeg = 10;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const cosZ = Math.cos(restZDeg * deg);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - L.footClearY) / Math.max(0.6, cosSum * cosZ);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const haunchGeo = makeSmoothBlob(0.115 * S, {
                wSeg: 8, hSeg: 6, scaleX: 0.78, scaleY: 0.84, scaleZ: 1.24, seed: isFront ? 40 + sgn : 50 + sgn
            });
            const haunch = makeMesh(`croc_haunch_${prefix}${side}`, haunchGeo, matSkin);
            haunch.position.set(sgn * (sLeg.rx * 0.74), originY + 0.02 * S, zPos);
            bodyPivot.add(haunch);
            blendSeamNormals(haunch, null, torsoMesh, null, 0.05 * S);

            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSkin, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: 0.088 * S,
                chubbyFlare: 0.18,
                rJoint: 0.062 * S,
                rEnd: 0.048 * S,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.78), originY, zPos],
                restAngleXDeg: restX,
                restAngleZDeg: sgn * restZDeg,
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

            if (crestTier >= 3) {
                const guardGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.76, clearance: 0.010 * S, flareTop: 0.008 * S, flareBot: 0.005 * S, radialSeg: 10
                });
                leg.lowerAttachFrame.add(makeMesh(`croc_leg_scute_${prefix}${side}`, guardGeo, matScute));
            }

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'reptile_talon', {
                primary: matSkin, claw: matDark, pad: matBelly
            }, { scale: S * 0.92 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matSkin, {
        scale: S, style: 'terrestrial', name: 'croc_tail',
        length: L.tailLen, droopY: -0.05 * S,
        rBase: 0.142 * S, rMid: 0.092 * S, rTip: 0.024 * S,
        aspect: 1.34, boneCount: 4, bonePrefix: 'tail',
        limitsDeg: { x: [-18, 22], y: [-44, 44] }
    });
    for (let i = 0; i < tailRes.bones.length; i++) {
        const b = tailRes.bones[i];
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-18, 22], y: [-44, 44] }
        });
        if (crestTier >= 1) {
            const tFrac = i / Math.max(1, tailRes.bones.length - 1);
            const rLocal = (0.125 - tFrac * 0.088) * S;
            const segZ = -(L.tailLen / tailRes.bones.length) * 0.45;
            if (i < 2) {
                for (const side of ['l', 'r']) {
                    const sgn = side === 'l' ? 1 : -1;
                    const tGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob((0.032 - tFrac * 0.008) * S, {
                        wSeg: 6, hSeg: 4, scaleX: 0.55, scaleY: crestTier >= 2 ? 1.45 : 1.05, scaleZ: 1.55, seed: 400 + i * 9 + sgn
                    })), 0.14);
                    const tScute = makeMesh(`croc_tail_crest_${i + 1}_${side}`, tGeo, matScute);
                    tScute.position.set(sgn * (0.036 - i * 0.012) * S, rLocal * 1.15, segZ);
                    tScute.rotation.z = -sgn * 0.16;
                    b.add(tScute);
                }
            } else {
                const finGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob((0.028 - tFrac * 0.008) * S, {
                    wSeg: 6, hSeg: 4, scaleX: 0.42, scaleY: crestTier >= 2 ? 1.75 : 1.25, scaleZ: 1.75, seed: 440 + i
                })), 0.14);
                const finScute = makeMesh(`croc_tail_fin_${i + 1}`, finGeo, matDark);
                finScute.position.set(0, rLocal * 1.15, segZ);
                b.add(finScute);
            }
        }
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.seatZ, 0, 0.028 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headPivot, [0, L.craniumH * 0.62, L.headLen * 0.16], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = faceRes && faceRes.jawPivot ? faceRes.jawPivot : headPivot;
    const mouthPos = faceRes && faceRes.jawMouthAnchorLocal ? faceRes.jawMouthAnchorLocal : [0, -0.02 * S, L.headLen * 0.78];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_croc_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_croc_head', type: 'box', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(tailRes.mesh, { name: 'col_croc_tail', type: 'capsule', parentNode: tailRes.tailPivot, layer: 'creature', axis: 'z' });

    const avgLegLen = (frontLegLen + rearLegLen) * 0.5;
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLegLen.toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}