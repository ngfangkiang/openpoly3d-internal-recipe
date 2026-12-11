// Asset: camel | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Desert Caravan Camel — Dromedary/Bactrian mount with conformed woven saddle, swinging stirrups, bedroll, panniers & lantern.

export const meta = {
    id: 'camel',
    name: 'Desert Caravan Camel',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'cargo_carrier'],
    sceneTags: ['camel', 'mount', 'desert', 'caravan', 'quadruped', 'dromedary', 'bactrian'],
    region: ['arabian_bazaar', 'arid_desert', 'ancient_egypt'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sahara_ochre', options: ['sahara_ochre', 'ivory_nomad', 'bactrian_umber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.52, min: 1.36, max: 1.68, step: 0.08 },
        humpStyle: { type: 'select', group: 'structure', default: 'dromedary', options: ['dromedary', 'bactrian'] },
        gearTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Caravan Dromedary', values: { colorway: 'sahara_ochre', accentColor: '', bodyLength: 1.52, humpStyle: 'dromedary', gearTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Desert Camel', values: { colorway: 'sahara_ochre', accentColor: '', bodyLength: 1.36, humpStyle: 'dromedary', gearTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Silk Road Bactrian', values: { colorway: 'bactrian_umber', accentColor: '', bodyLength: 1.68, humpStyle: 'bactrian', gearTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Caravan', values: { colorway: 'ivory_nomad', accentColor: '#FF9E2C', bodyLength: 1.52, humpStyle: 'dromedary', gearTier: 3, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Saddled Bactrian', values: { colorway: 'bactrian_umber', accentColor: '#00E5FF', bodyLength: 1.60, humpStyle: 'bactrian', gearTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['desert_nomad_merchant', 'oasis_date_palm', 'caravan_spice_tent', 'brass_desert_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeStrutBetween,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, blendSeamNormals,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeCurvedPatch, makeTaperedTube,
        makeCanvasDecal, drawCivilizationMotif, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sahara_ochre', 'ivory_nomad', 'bactrian_umber'], 'sahara_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.36, 1.68, 1.52);
    const humpStyle = pick(options.humpStyle, ['dromedary', 'bactrian'], 'dromedary');
    const gearTier = clampInt(options.gearTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, humpStyle, gearTier, nightMode, scale: S });

    const PALETTES = {
        sahara_ochre: {
            coat: '#C99B63', belly: '#E6CFA8', fur: '#8E6136',
            rug: '#B8343E', rugTrim: '#E2B44D', leather: '#5A3820',
            wood: '#7E522B', brass: '#D8A84E', gem: '#FF9E2C'
        },
        ivory_nomad: {
            coat: '#DFD2BC', belly: '#F3ECE0', fur: '#B59E7E',
            rug: '#275D8F', rugTrim: '#E6C15A', leather: '#6B4226',
            wood: '#8C6239', brass: '#E2B95C', gem: '#00E5FF'
        },
        bactrian_umber: {
            coat: '#8A5B36', belly: '#C49F74', fur: '#51341E',
            rug: '#2D6B4F', rugTrim: '#D99B38', leather: '#472B19',
            wood: '#694022', brass: '#CF9A44', gem: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sahara_ochre;
    const gemHex = resolveHex(accentColor, pal.gem);
    const isBactrian = humpStyle === 'bactrian';

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.29 * S,
        chestRy: 0.34 * S,
        hipY: 0.96 * S,
        frontZ: bodyLength * 0.32 * S,
        rearZ: -bodyLength * 0.32 * S,
        saddleZ: 0.0 * S,
        humpDromZ: 0.0 * S,
        humpFrontZ: 0.24 * S,
        humpRearZ: -0.25 * S,
        humpH: (isBactrian ? 0.26 : 0.30) * S,
        headLen: 0.46 * S,
        neckH: 0.62 * S,
        neckFwd: 0.42 * S
    });

    const matCoat = makeMat('mat_camel_coat', 'organic_skin', { color: pal.coat, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matBelly = makeMat('mat_camel_belly', 'organic_skin', { color: pal.belly, roughness: 0.68, metalness: 0.02 });
    const matFur = makeMat('mat_camel_fur', 'cloth_accent', { color: pal.fur, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matRug = makeMat('mat_camel_rug', 'cloth_accent', { color: pal.rug, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matRugTrim = makeMat('mat_camel_rug_trim', 'cloth_accent', { color: pal.rugTrim, roughness: 0.78, metalness: 0.04 });
    const matLeather = makeMat('mat_camel_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_camel_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matBrass = makeMat('mat_camel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_camel_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGem = makeMat('mat_camel_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalTapestryMat = makeCanvasDecal('decal_camel_tapestry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            bgColor: pal.rug, primaryColor: pal.rugTrim, accentColor: '#FFF6E5'
        });
        ctx.strokeStyle = pal.rugTrim;
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
    }, { width: 256, height: 256, roughness: 0.80, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sahara_ochre;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_camel_coat) matByName.mat_camel_coat.color.set(p.coat);
        if (matByName.mat_camel_belly) matByName.mat_camel_belly.color.set(p.belly);
        if (matByName.mat_camel_fur) matByName.mat_camel_fur.color.set(p.fur);
        if (matByName.mat_camel_rug) matByName.mat_camel_rug.color.set(p.rug);
        if (matByName.mat_camel_rug_trim) matByName.mat_camel_rug_trim.color.set(p.rugTrim);
        if (matByName.mat_camel_leather) matByName.mat_camel_leather.color.set(p.leather);
        if (matByName.mat_camel_wood) matByName.mat_camel_wood.color.set(p.wood);
        if (matByName.mat_camel_brass) matByName.mat_camel_brass.color.set(p.brass);
        if (matByName.mat_camel_gem) {
            matByName.mat_camel_gem.color.set(g);
            setDayEmissive(matByName.mat_camel_gem, g, 0.22);
            setNightEmissive(matByName.mat_camel_gem, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.90, 0.92, 0.05 * S, {
        proportionMode: 'chibi_steed',
        dorsalRidge: 0.05,
        sternalKeel: 0.14,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.08, ribFluting: 0.04, flankTuck: 0.06, haunchFlare: 0.08 }
    });
    const torsoMesh = markNamedPart(makeMesh('camel_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyPatchGeo = makeCurvedPatch(sMid.rx * 1.15, L.len * 0.56, 0.016 * S, 1.6, 0.4, { segX: 6, segY: 4, oval: 0.65 });
    const bellyPatch = makeMesh('camel_belly_patch', bellyPatchGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.016 * S, 0.02 * S);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);
    bellyPatchGeo.dispose();

    for (const [tag, zM, rSc, ryOff] of [['scapula', L.frontZ * 0.92, 0.145 * S, 0.02 * S], ['haunch', L.rearZ * 0.95, 0.155 * S, 0.01 * S]]) {
        const sl = torsoSpec.evalAtZ(zM);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const mGeo = makeSmoothBlob(rSc, { wSeg: 10, hSeg: 8, scaleX: 0.68, scaleY: 1.15, scaleZ: 1.05, amp: 0.03 });
            const mMesh = makeMesh(`camel_${tag}_${side}`, mGeo, matCoat);
            mMesh.position.set(sgn * (sl.rx * 0.66), sl.cy - sl.ry * 0.12 + ryOff, zM);
            bodyPivot.add(mMesh);
            blendSeamNormals(mMesh, null, torsoMesh, null, 0.06 * S);
            mGeo.dispose();
        }
    }

    const humpZs = isBactrian ? [L.humpFrontZ, L.humpRearZ] : [L.humpDromZ];
    let dromHumpTopY = sMid.topY;
    humpZs.forEach((hz, idx) => {
        const sH = torsoSpec.evalAtZ(hz);
        const rHump = (isBactrian ? 0.175 : 0.245) * S;
        const hGeo = makeSmoothBlob(rHump, {
            wSeg: 14, hSeg: 10,
            scaleX: isBactrian ? 0.86 : 0.94,
            scaleY: isBactrian ? 1.24 : 1.18,
            scaleZ: isBactrian ? 0.96 : 1.32,
            amp: 0.035, seed: 31 + idx * 17
        });
        const hMesh = markNamedPart(makeMesh(`camel_hump_${idx + 1}`, hGeo, matCoat));
        const humpCy = sH.topY + L.humpH * 0.28;
        hMesh.position.set(0, humpCy, hz);
        bodyPivot.add(hMesh);
        blendSeamNormals(hMesh, null, torsoMesh, null, 0.08 * S);
        hGeo.dispose();

        const humpCrestY = humpCy + rHump * (isBactrian ? 1.12 : 1.06);
        if (!isBactrian) dromHumpTopY = humpCrestY;

        if (isBactrian || gearTier === 0) {
            const tuftCount = isBactrian ? 2 : 3;
            for (let t = 0; t < tuftCount; t++) {
                const tGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, scaleX: 1.1, scaleY: 0.68, scaleZ: 1.35, amp: 0.14, seed: 70 + idx * 11 + t });
                const tuft = makeMesh(`camel_hump_tuft_${idx + 1}_${t + 1}`, tGeo, matFur);
                tuft.position.set((t - (tuftCount - 1) * 0.5) * 0.03 * S, humpCrestY - 0.012 * S, hz + (t - (tuftCount - 1) * 0.5) * 0.075 * S);
                bodyPivot.add(tuft);
                tGeo.dispose();
            }
        }
    });

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: 0.21 * S,
        craniumH: 0.22 * S,
        snoutW: 0.122 * S,
        snoutH: 0.126 * S,
        snoutDrop: 0.028 * S,
        browRidge: 0.018 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'camel_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.165 * S, rMid: 0.122 * S, rTip: 0.095 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (const [idx, u] of [0.22, 0.44, 0.66, 0.82].entries()) {
        const info = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.012 * S);
        const rTuft = (0.068 - idx * 0.008) * S;
        const bGeo = makeSmoothBlob(rTuft, { wSeg: 8, hSeg: 6, scaleX: 0.86, scaleY: 1.35, scaleZ: 1.05, amp: 0.14, seed: 120 + idx });
        const beard = makeMesh(`camel_throat_tuft_${idx + 1}`, bGeo, matFur);
        beard.position.set(...info.localPos);
        beard.rotation.x = info.rotX;
        info.bone.add(beard);
        bGeo.dispose();
    }

    for (const [idx, u] of [0.24, 0.50, 0.74].entries()) {
        const info = neckRes.evalNeckAt(u, 0.010 * S);
        const dGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 0.72, scaleZ: 1.35, amp: 0.12, seed: 150 + idx });
        const crest = makeMesh(`camel_neck_mane_${idx + 1}`, dGeo, matFur);
        crest.position.set(...info.localPos);
        info.bone.add(crest);
        dGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 34], y: [-45, 45], z: [-18, 18] }
    }));
    const headPitch = 0.72;
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('camel_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matCoat, trim: matFur, nostril: matLeather }, {
        faceHost: headOffset, archetypeRole: 'equine_horse', pupilShape: 'horizontal', hasArticulatedJaw: false
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.16, sgn * 56, -0.008 * S);
        const earGeo = makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, scaleX: 0.56, scaleY: 1.18, scaleZ: 0.76, amp: 0.05, seed: sgn > 0 ? 19 : 23 });
        const earMesh = makeMesh(`camel_ear_${side}`, earGeo, matCoat);
        earMesh.position.set(...earPt);
        earMesh.rotation.set(-headPitch * 0.78, sgn * 0.28, -sgn * 0.42);
        headOffset.add(earMesh);
        earGeo.dispose();
    }

    const pollPt = evalCreatureHeadPoint(headSpec, 0.16, 0, 0.006 * S);
    const pollGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.25, amp: 0.14, seed: 201 });
    const pollTuft = makeMesh('camel_forelock', pollGeo, matFur);
    pollTuft.position.set(...pollPt);
    headOffset.add(pollTuft);
    pollGeo.dispose();

    const browPt = evalCreatureHeadPoint(headSpec, 0.34, 0, (gearTier >= 2 ? 0.028 : 0.010) * S);
    const browGemGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.020 * S, 0.009 * S, 1, 2.4);
    const browGem = makeMesh('camel_brow_medallion', browGemGeo, matGem);
    browGem.position.set(...browPt);
    headOffset.add(browGem);
    browGemGeo.dispose();

    if (gearTier >= 2) {
        const halterGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.36, tEnd: 0.76, clearance: 0.012 * S, spanAngleDeg: 74, thickness: 0.012 * S
        });
        headOffset.add(markNamedPart(makeMesh('camel_halter_band', halterGeo, matLeather)));
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const ringPt = evalCreatureHeadPoint(headSpec, 0.68, sgn * 84, 0.014 * S);
            const rGeo = makeLatheProfile([[0, -0.008 * S], [0.022 * S, -0.006 * S], [0.022 * S, 0.006 * S], [0, 0.008 * S]], 10);
            const ring = makeMesh(`camel_bridle_ring_${side}`, rGeo, matBrass);
            ring.position.set(...ringPt);
            ring.rotation.z = Math.PI * 0.5;
            headOffset.add(ring);
            rGeo.dispose();

            const tasGeo = makeLatheProfile([[0, 0], [0.014 * S, -0.012 * S], [0.020 * S, -0.056 * S], [0, -0.064 * S]], 8);
            const tassel = makeMesh(`camel_cheek_tassel_${side}`, tasGeo, matRug);
            tassel.position.set(ringPt[0], ringPt[1] - 0.014 * S, ringPt[2]);
            tassel.rotation.x = -headPitch;
            headOffset.add(tassel);
            tasGeo.dispose();
        }
    }

    const deg = Math.PI / 180;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -6 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: 0.105 * S,
                rJoint: 0.064 * S,
                rEnd: 0.050 * S,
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

            if (isFront) {
                const padGeo = makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, scaleX: 0.92, scaleY: 1.15, scaleZ: 0.65, amp: 0.04 });
                const kneePad = makeMesh(`camel_knee_pad_${side}`, padGeo, matFur);
                kneePad.position.set(0, 0.01 * S, 0.044 * S);
                leg.lowerAttachFrame.add(kneePad);
                padGeo.dispose();
            }

            const foot = makeSculptedPawOrHoof(`foot_${prefix}${side}`, 'equine_hoof', { primary: matCoat, claw: matFur, pad: matLeather }, { scale: S * 1.08 });
            foot.position.set(...leg.footLocalPos);
            foot.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(foot);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S, style: 'terrestrial', name: 'camel_tail',
        points: [[0, 0, 0], [0, -0.16 * S, -0.12 * S], [0, -0.44 * S, -0.14 * S]],
        radii: [0.036 * S, 0.026 * S, 0.018 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailTuftGeo = makeSmoothBlob(0.056 * S, { wSeg: 8, hSeg: 6, scaleX: 0.78, scaleY: 1.48, scaleZ: 0.78, amp: 0.14, seed: 307 });
    const tailTuft = makeMesh('camel_tail_tuft', tailTuftGeo, matFur);
    tailTuft.position.set(0, -0.045 * S, 0);
    tailRes.tipBone.add(tailTuft);
    tailTuftGeo.dispose();

    const seatBaseY = isBactrian ? (sMid.topY + 0.032 * S) : (dromHumpTopY + 0.018 * S);

    if (gearTier >= 1) {
        const blanketGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.34 * S, L.saddleZ + 0.34 * S, {
            thickness: 0.022 * S, clearance: 0.008 * S, spanAngleDeg: 118
        });
        bodyPivot.add(markNamedPart(makeMesh('camel_saddle_rug', blanketGeo, matRug)));

        const trimBandGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.30 * S, L.saddleZ + 0.30 * S, {
            thickness: 0.012 * S, clearance: 0.028 * S, spanAngleDeg: 108
        });
        bodyPivot.add(makeMesh('camel_rug_border', trimBandGeo, matRugTrim));

        const cushionGeo = makeRoundedBox(0.32 * S, 0.085 * S, 0.30 * S, 0.032 * S, 2, 2.35);
        const cushion = markNamedPart(makeMesh('camel_saddle_cushion', cushionGeo, matLeather));
        cushion.position.set(0, seatBaseY + 0.014 * S, L.saddleZ);
        bodyPivot.add(cushion);
        cushionGeo.dispose();

        for (const [kTag, zHorn, tilt] of [['pommel', L.saddleZ + 0.165 * S, 0.24], ['cantle', L.saddleZ - 0.165 * S, -0.26]]) {
            const hornGeo = makeLatheProfile([
                [0, 0], [0.048 * S, 0.012 * S], [0.032 * S, 0.10 * S],
                [0.042 * S, 0.145 * S], [0.022 * S, 0.175 * S], [0, 0.185 * S]
            ], 10);
            const horn = makeMesh(`camel_saddle_${kTag}`, hornGeo, matWood);
            horn.position.set(0, seatBaseY + 0.02 * S, zHorn);
            horn.rotation.x = tilt;
            bodyPivot.add(horn);
            hornGeo.dispose();

            const capGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6 });
            const cap = makeMesh(`camel_${kTag}_finial`, capGeo, matBrass);
            cap.position.set(0, seatBaseY + 0.195 * S, zHorn + Math.sin(tilt) * 0.17 * S);
            bodyPivot.add(cap);
            capGeo.dispose();
        }

        buildSaddleBedroll('camel_bedroll_r', torsoSpec, { cloth: matRugTrim, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.24 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    if (gearTier >= 2) {
        const chestBandPts = [];
        for (let i = 0; i <= 8; i++) {
            const ang = (-0.52 + (i / 8) * 1.04) * Math.PI;
            const pt = torsoSpec.evalSurfaceAt(L.frontZ + 0.10 * S, ang, 0.016 * S);
            chestBandPts.push(pt);
        }
        const collarGeo = makeTaperedTube(chestBandPts, 0.024 * S, 16, 8, { profile: 'strap', aspect: 0.55 });
        bodyPivot.add(makeMesh('camel_chest_collar', collarGeo, matRug));
        collarGeo.dispose();

        for (const [bIdx, angDeg] of [-36, 0, 36].entries()) {
            const pt = torsoSpec.evalSurfaceAt(L.frontZ + 0.10 * S, Math.PI + angDeg * deg, 0.026 * S);
            const bellGeo = makeLatheProfile([
                [0, 0.012 * S], [0.014 * S, 0.008 * S], [0.022 * S, -0.028 * S],
                [0.028 * S, -0.046 * S], [0.016 * S, -0.048 * S], [0, -0.036 * S]
            ], 10);
            const bell = makeMesh(`camel_caravan_bell_${bIdx + 1}`, bellGeo, matBrass);
            bell.position.set(pt[0], pt[1] - 0.02 * S, pt[2]);
            bodyPivot.add(bell);
            bellGeo.dispose();
        }

        const pannierSides = gearTier >= 3 ? ['l', 'r'] : ['l'];
        for (const side of pannierSides) {
            const sgn = side === 'l' ? 1 : -1;
            const frame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.02 * S, sgn * Math.PI * 0.44, 0.055 * S);
            const panGroup = makeGroup(`camel_pannier_${side}_grp`);
            panGroup.position.set(...frame.pos);
            panGroup.rotation.z = -sgn * 0.14;
            bodyPivot.add(panGroup);

            const boxGeo = makeRoundedBox(0.14 * S, 0.28 * S, 0.36 * S, 0.024 * S, 2, 2.35);
            const panBox = markNamedPart(makeMesh(`camel_pannier_${side}`, boxGeo, matLeather));
            panGroup.add(panBox);
            boxGeo.dispose();

            const lidGeo = makeRoundedBox(0.152 * S, 0.055 * S, 0.372 * S, 0.018 * S, 2, 2.3);
            const panLid = makeMesh(`camel_pannier_lid_${side}`, lidGeo, matWood);
            panLid.position.set(0, 0.135 * S, 0);
            panGroup.add(panLid);
            lidGeo.dispose();

            for (const zStrap of [-0.11 * S, 0.11 * S]) {
                const clGeo = makeRoundedBox(0.022 * S, 0.042 * S, 0.032 * S, 0.006 * S, 1, 2.2);
                const clasp = makeMesh(`camel_pannier_clasp_${side}_${zStrap > 0 ? 'f' : 'r'}`, clGeo, matBrass);
                clasp.position.set(sgn * 0.072 * S, 0.095 * S, zStrap);
                panGroup.add(clasp);
                clGeo.dispose();
            }

            mountSurfaceDecal(`camel_pannier_emblem_${side}`, panBox, decalTapestryMat, [0.22 * S, 0.15 * S], {
                face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: panGroup
            });
        }

        const canPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.18 * S, -Math.PI * 0.38, 0.042 * S);
        const canGeo = makeSmoothBlob(0.072 * S, { wSeg: 10, hSeg: 8, scaleX: 0.65, scaleY: 1.25, scaleZ: 1.05, amp: 0.04, seed: 411 });
        const canteen = makeMesh('camel_waterskin_r', canGeo, matLeather);
        canteen.position.set(...canPt);
        canteen.rotation.z = 0.25;
        bodyPivot.add(canteen);
        canGeo.dispose();
    }

    if (gearTier >= 3) {
        const poleBase = [0.16 * S, seatBaseY + 0.02 * S, L.saddleZ - 0.18 * S];
        const poleTop = [0.24 * S, seatBaseY + 0.44 * S, L.saddleZ - 0.26 * S];
        const poleTip = [0.28 * S, seatBaseY + 0.42 * S, L.saddleZ - 0.40 * S];
        makeStrutBetween('camel_lantern_pole', poleBase, poleTop, [0.015 * S, 0.012 * S], matBrass, { embed: 0.018 * S, parent: bodyPivot });
        makeStrutBetween('camel_lantern_arm', poleTop, poleTip, [0.012 * S, 0.010 * S], matBrass, { embed: 0.012 * S, parent: bodyPivot });

        const lanGrp = makeGroup('camel_caravan_lantern');
        lanGrp.position.set(poleTip[0], poleTip[1] - 0.11 * S, poleTip[2]);
        bodyPivot.add(lanGrp);

        const capGeo = makeLatheProfile([
            [0, 0.09 * S], [0.048 * S, 0.065 * S], [0.062 * S, 0.048 * S], [0, 0.048 * S]
        ], 8);
        lanGrp.add(makeMesh('camel_lantern_cap', capGeo, matBrass));
        capGeo.dispose();

        const baseGeo = makeLatheProfile([
            [0, -0.062 * S], [0.056 * S, -0.056 * S], [0.048 * S, -0.078 * S], [0, -0.088 * S]
        ], 8);
        lanGrp.add(makeMesh('camel_lantern_base', baseGeo, matBrass));
        baseGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, -0.056 * S], [0.046 * S, -0.054 * S], [0.052 * S, 0.0], [0.046 * S, 0.048 * S], [0, 0.050 * S]
        ], 10);
        lanGrp.add(makeMesh('camel_lantern_glass', glassGeo, matGlass));
        glassGeo.dispose();

        const flameGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85 });
        lanGrp.add(markNamedPart(makeMesh('camel_lantern_core', flameGeo, matGem)));
        flameGeo.dispose();
    }

    const seatY = gearTier >= 1 ? (seatBaseY + 0.065 * S) : (seatBaseY + 0.015 * S);
    addSocket('rider_seat', bodyPivot, [0, seatY, L.saddleZ], [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.024 * S), sMid.cy + 0.08 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (gearTier >= 1) {
            const strapGeo = makeRoundedBox(0.022 * S, 0.34 * S, 0.032 * S, 0.006 * S, 1, 2.4);
            const strap = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
            strap.position.set(0, -0.17 * S, 0);
            stPivot.add(strap);
            strapGeo.dispose();

            const ironGeo = makeRoundedBox(0.036 * S, 0.09 * S, 0.095 * S, 0.014 * S, 1, 2.6);
            const iron = makeMesh(`stirrup_iron_${side}`, ironGeo, matBrass);
            iron.position.set(0, -0.35 * S, 0);
            stPivot.add(iron);
            ironGeo.dispose();
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -0.36 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.075 * S, -0.04 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sMid.rx + 0.08 * S), sMid.cy + 0.02 * S, L.saddleZ - 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headOffset, [0, 0.14 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.05 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_camel_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_camel_head', type: 'capsule', parentNode: headPivot, layer: 'creature', axis: 'y' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.06 * S).toFixed(4)),
            frontLegLength: Number((L.hipY - 0.06 * S).toFixed(4)),
            rearLegLength: Number((L.hipY - 0.06 * S).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.36 * S).toFixed(4))
        }
    });
}