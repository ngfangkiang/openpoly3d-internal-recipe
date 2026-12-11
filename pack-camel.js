// Asset: pack_camel | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_creature) | Dromedary & Bactrian Caravan Pack Camel
// Proportions: vinyl_chibi stylized mount with 3-zone countershading, 4 cargo tiers & asymmetric desert tack

export const meta = {
    id: 'pack_camel',
    name: 'Caravan Pack Camel',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'cargo_carrier'],
    sceneTags: ['mount', 'camel', 'caravan', 'desert', 'quadruped', 'pack_beast'],
    region: ['arid_desert', 'arabian_bazaar'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sahara_sand', options: ['sahara_sand', 'bactrian_ochre', 'oasis_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.52, min: 1.36, max: 1.70, step: 0.06 },
        humpStyle: { type: 'select', group: 'structure', default: 'dromedary', options: ['dromedary', 'bactrian'] },
        cargoTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sahara Pack Camel',
            values: { colorway: 'sahara_sand', accentColor: '', bodyLength: 1.52, humpStyle: 'dromedary', cargoTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Desert Camel',
            values: { colorway: 'sahara_sand', accentColor: '', bodyLength: 1.36, humpStyle: 'dromedary', cargoTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Bactrian Caravan',
            values: { colorway: 'bactrian_ochre', accentColor: '', bodyLength: 1.70, humpStyle: 'bactrian', cargoTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Lantern Caravan',
            values: { colorway: 'oasis_ivory', accentColor: '#FF9E2C', bodyLength: 1.54, humpStyle: 'dromedary', cargoTier: 3, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Saddled Bactrian Mount',
            values: { colorway: 'bactrian_ochre', accentColor: '#C93B4B', bodyLength: 1.58, humpStyle: 'bactrian', cargoTier: 1, nightMode: false, scale: 1.02 }
        }
    },
    relatedAssets: ['desert_caravan_merchant', 'arabian_spice_stall', 'oasis_palm_cluster', 'wooden_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedHeadArmor,
        makeConformedSaddlePad, buildSaddleBedroll, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeCurvedPatch, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, blendSeamNormals,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sahara_sand', 'bactrian_ochre', 'oasis_ivory'], 'sahara_sand');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.36, 1.70, 1.52);
    const humpStyle = pick(options.humpStyle, ['dromedary', 'bactrian'], 'dromedary');
    const cargoTier = clampInt(options.cargoTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, humpStyle, cargoTier, nightMode, scale: S });

    const PALETTES = {
        sahara_sand: {
            coat: '#C99E67', belly: '#E5CCA3', mane: '#7B542E',
            rug: '#B8363E', rugAlt: '#245B7A', leather: '#5A3A22',
            wood: '#8C5B32', brass: '#D4A24C', glow: '#FF9E2C'
        },
        bactrian_ochre: {
            coat: '#9F6D3B', belly: '#CBA779', mane: '#52341B',
            rug: '#2A636E', rugAlt: '#C93B4B', leather: '#4B2E1A',
            wood: '#784D2B', brass: '#D8A852', glow: '#FFB140'
        },
        oasis_ivory: {
            coat: '#DFD1B8', belly: '#F4ECDC', mane: '#9A8363',
            rug: '#2F5DA8', rugAlt: '#C93B4B', leather: '#684326',
            wood: '#94663C', brass: '#E0B45A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sahara_sand;
    const rugHex = resolveHex(accentColor, pal.rug);
    const glowHex = resolveHex(accentColor, pal.glow);

    const isBactrian = humpStyle === 'bactrian';
    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.30 * S,
        chestRy: 0.35 * S,
        hipY: 1.00 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: -0.02 * S,
        headLen: 0.45 * S,
        neckH: 0.52 * S,
        neckFwd: 0.48 * S,
        humpH: (isBactrian ? 0.25 : 0.29) * S,
        humpR: (isBactrian ? 0.165 : 0.225) * S
    });

    const matCoat = makeMat('mat_camel_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.72, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_camel_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.78, metalness: 0.01, aoMode: 'warm'
    });
    const matMane = makeMat('mat_camel_mane', 'cloth_accent', {
        color: pal.mane, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matRug = makeMat('mat_camel_rug', 'cloth_accent', {
        color: rugHex, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRugAlt = makeMat('mat_camel_rug_alt', 'cloth_accent', {
        color: pal.rugAlt, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_camel_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matWood = makeMat('mat_camel_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood'
    });
    const matBrass = makeMat('mat_camel_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_camel_glass', 'glass_clear', {
        color: '#DDF2FA', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_camel_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matMotif = makeCanvasDecal('mat_camel_motif', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            bgColor: rugHex, primaryColor: pal.brass, accentColor: '#FFF6E5', transparentBg: false
        });
    }, { size: 256, roughness: 0.78, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sahara_sand;
        const rC = rHex(applied.accentColor, p.rug);
        const gC = rHex(applied.accentColor, p.glow);
        if (matByName.mat_camel_coat) matByName.mat_camel_coat.color.set(p.coat);
        if (matByName.mat_camel_belly) matByName.mat_camel_belly.color.set(p.belly);
        if (matByName.mat_camel_mane) matByName.mat_camel_mane.color.set(p.mane);
        if (matByName.mat_camel_rug) matByName.mat_camel_rug.color.set(rC);
        if (matByName.mat_camel_rug_alt) matByName.mat_camel_rug_alt.color.set(p.rugAlt);
        if (matByName.mat_camel_leather) matByName.mat_camel_leather.color.set(p.leather);
        if (matByName.mat_camel_wood) matByName.mat_camel_wood.color.set(p.wood);
        if (matByName.mat_camel_brass) matByName.mat_camel_brass.color.set(p.brass);
        if (matByName.mat_camel_glow) {
            matByName.mat_camel_glow.color.set(gC);
            setDayEmissive(matByName.mat_camel_glow, gC, 0.22);
            setNightEmissive(matByName.mat_camel_glow, gC, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.86, 0.90, 0.05 * S, {
        dorsalRidge: 0.03, sternalKeel: 0.14, bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.10, ribFluting: 0.04, flankTuck: 0.08, haunchFlare: 0.10 }
    });
    const torsoMesh = markNamedPart(makeMesh('camel_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);
    torsoMesh.updateMatrix();

    // Ventral countershading belly patch & desert chest callus pad
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sChest = torsoSpec.evalAtZ(L.frontZ * 0.85);
    const bellyPatch = makeMesh('camel_belly_patch', makeCurvedPatch(sMid.rx * 1.45, L.len * 0.62, 0.016 * S, 1.65 / S, 0.25 / S, { segX: 6, segY: 3, oval: 0.85 }), matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.022 * S, L.saddleZ);
    bellyPatch.rotation.set(Math.PI * 0.5, 0, 0);
    bodyPivot.add(bellyPatch);

    const sternumPad = makeMesh('camel_sternum_pad', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.35, amp: 0.04, seed: 11 }), matMane);
    sternumPad.position.set(0, sChest.botY + 0.02 * S, L.frontZ * 0.72);
    bodyPivot.add(sternumPad);

    // Static shoulder & haunch muscle pads blended seamlessly into torso
    for (const [mTag, zPos, rxScale, ryScale, zScale] of [['shoulder', L.frontZ * 0.92, 0.42, 0.58, 0.62], ['haunch', L.rearZ * 0.92, 0.44, 0.62, 0.68]]) {
        const sM = torsoSpec.evalAtZ(zPos);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const musc = makeMesh(`camel_${mTag}_${side}`, makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, scaleX: rxScale * 1.6, scaleY: ryScale * 1.6, scaleZ: zScale * 1.6, amp: 0.03, seed: sgn > 0 ? 17 : 23 }), matCoat);
            musc.position.set(sgn * sM.rx * 0.62, sM.cy - sM.ry * 0.14, zPos);
            musc.updateMatrix();
            blendSeamNormals(musc, musc.matrix, torsoMesh, torsoMesh.matrix, 0.045 * S);
            bodyPivot.add(musc);
        }
    }

    // Sculpted Camel Hump(s): Dromedary (1 central) or Bactrian (2 fore/aft)
    const humpZones = isBactrian
        ? [{ name: 'camel_hump_front', z: L.saddleZ + 0.26 * S, r: L.humpR, h: L.humpH, seed: 31 },
           { name: 'camel_hump_rear', z: L.saddleZ - 0.26 * S, r: L.humpR * 0.96, h: L.humpH * 0.96, seed: 37 }]
        : [{ name: 'camel_hump_main', z: L.saddleZ, r: L.humpR, h: L.humpH, seed: 41 }];
    let humpCrownY = sMid.topY;
    for (const hz of humpZones) {
        const sH = torsoSpec.evalAtZ(hz.z);
        const humpGeo = makeSmoothBlob(hz.r, { wSeg: 14, hSeg: 10, amp: 0.045, freq: 2.2, scaleX: 0.82, scaleY: hz.h / hz.r, scaleZ: 1.18, seed: hz.seed });
        const humpMesh = markNamedPart(makeMesh(hz.name, humpGeo, matCoat));
        humpMesh.position.set(0, sH.topY + hz.h * 0.42, hz.z);
        bodyPivot.add(humpMesh);
        const tuftMesh = makeMesh(`${hz.name}_tuft`, makeSmoothBlob(hz.r * 0.48, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.1, scaleX: 0.9, scaleY: 0.55, scaleZ: 1.25, seed: hz.seed + 5 }), matMane);
        tuftMesh.position.set(0, sH.topY + hz.h * 1.12, hz.z);
        bodyPivot.add(tuftMesh);
        if (!isBactrian) humpCrownY = sH.topY + hz.h * 1.30;
    }

    // Signature Curved Camel Neck & Ventral Throat Mane
    const headSpec = {
        headProfile: 'equine_horse', headLen: L.headLen,
        craniumW: 0.195 * S, craniumH: 0.21 * S,
        snoutW: 0.115 * S, snoutH: 0.125 * S, snoutDrop: 0.022 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'camel_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.165 * S, rMid: 0.122 * S, rTip: 0.092 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    // Ventral throat fleece tufts via evalNeckSurfaceAt(u, Math.PI, ...)
    for (const [idx, uVal] of [0.22, 0.44, 0.66].entries()) {
        const info = neckRes.evalNeckSurfaceAt(uVal, Math.PI, -0.012 * S);
        const tuft = makeMesh(`camel_throat_tuft_${idx + 1}`, makeSmoothBlob((0.068 - idx * 0.010) * S, {
            wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.4, scaleX: 0.85, scaleY: 1.15, scaleZ: 1.15, seed: 50 + idx
        }), matMane);
        tuft.position.set(...info.localPos);
        tuft.rotation.set(info.rotX, 0, 0);
        info.bone.add(tuft);
    }

    // Head Pivot + Proud Camel Head Pitch + Facial Features + Rounded Ears
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-18, 18] }
    }));
    const headPitchRad = 0.40;
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [headPitchRad, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('camel_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matCoat, trim: matMane, nostril: matLeather }, {
        faceHost: headOffset, archetypeRole: 'equine_horse', pupilShape: 'horizontal', hasArticulatedJaw: false
    });

    // Crown fluff tuft & rounded camel ears
    const crownPt = evalCreatureHeadPoint(headSpec, 0.24, 0, -0.008 * S);
    const crownTuft = makeMesh('camel_crown_tuft', makeSmoothBlob(0.056 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.1, scaleY: 0.65, scaleZ: 1.2, seed: 61 }), matMane);
    crownTuft.position.set(...crownPt);
    headOffset.add(crownTuft);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.18, sgn * 62, -0.010 * S);
        const ear = makeMesh(`camel_ear_${side}`, makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.72, scaleY: 1.18, scaleZ: 0.68, seed: sgn > 0 ? 71 : 73 }), matCoat);
        ear.position.set(...earPt);
        ear.rotation.set(-headPitchRad * 0.75, sgn * 0.22, -sgn * 0.42);
        headOffset.add(ear);
    }

    // Brow amulet gem (elevated cleanly when forehead harness plate is present)
    const browPt = evalCreatureHeadPoint(headSpec, 0.36, 0, (cargoTier >= 1 ? 0.026 : 0.008) * S);
    const browGem = makeMesh('camel_brow_amulet', makeRoundedBox(0.034 * S, 0.034 * S, 0.022 * S, 0.009 * S, 1, 2.4), matGlow);
    browGem.position.set(...browPt);
    headOffset.add(browGem);

    // 4 Long Digitigrade Camel Legs + Cushion-Pad Hooves (Zero Inverted Knees/Hocks)
    const deg = Math.PI / 180;
    let frontDropLen = L.hipY - 0.06 * S;
    let rearDropLen = L.hipY - 0.06 * S;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -6 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.06 * S) / Math.max(0.6, cosSum);
        if (isFront) frontDropLen = totalDrop;
        else rearDropLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
                rTop: 0.105 * S, rJoint: 0.066 * S, rEnd: 0.052 * S,
                profile: 'anatomical_leg', isLeg: true, chubbyFlare: 0.16,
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

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', { primary: matBelly, claw: matMane }, { scale: S * 1.08 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);
        }
    }

    // Tufted Camel Tail
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S, style: 'terrestrial', name: 'camel_tail',
        points: [[0, 0, 0], [0, -0.22 * S, -0.10 * S], [0, -0.46 * S, -0.12 * S]],
        radii: [0.036 * S, 0.024 * S, 0.017 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailTuft = makeMesh('camel_tail_tuft', makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 0.78, scaleY: 1.45, scaleZ: 0.78, seed: 83 }), matMane);
    tailTuft.position.set(0, -0.02 * S, 0);
    tailRes.tipBone.add(tailTuft);

    // =========================================================================
    // CARAVAN TACK, SADDLE, PANNIERS & ASYMMETRIC DESERT CARGO (cargoTier 1..3)
    // =========================================================================
    if (cargoTier >= 1) {
        // Woven desert saddle blanket & leather saddle pad
        const rugPad = markNamedPart(makeMesh('camel_saddle_blanket', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.34 * S, L.saddleZ + 0.34 * S, {
            thickness: 0.022 * S, clearance: 0.008 * S, spanAngleDeg: 132
        }), matRug));
        bodyPivot.add(rugPad);

        const trimBand = makeMesh('camel_saddle_trim', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.24 * S, {
            thickness: 0.016 * S, clearance: 0.028 * S, spanAngleDeg: 112
        }), matRugAlt);
        bodyPivot.add(trimBand);

        // Wooden camel saddle fore & aft X-trees (strictly outside |z - saddleZ| <= 0.14 * S)
        const saddleBaseY = isBactrian ? sMid.topY + 0.05 * S : humpCrownY - 0.02 * S;
        const cushion = markNamedPart(makeMesh('camel_saddle_cushion', makeRoundedBox(0.38 * S, 0.08 * S, 0.30 * S, 0.032 * S, 2, 2.3), matLeather));
        cushion.position.set(0, saddleBaseY + 0.03 * S, L.saddleZ);
        bodyPivot.add(cushion);

        for (const [tTag, zOff] of [['front', 0.20 * S], ['rear', -0.20 * S]]) {
            const zTree = L.saddleZ + zOff;
            const sTree = torsoSpec.evalAtZ(zTree);
            const arch = makeMesh(`camel_saddle_tree_${tTag}`, makeRoundedBox(0.42 * S, 0.075 * S, 0.065 * S, 0.018 * S, 2, 2.2), matWood);
            arch.position.set(0, saddleBaseY + 0.04 * S, zTree);
            bodyPivot.add(arch);
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const rib = makeStrutBetween(`camel_saddle_rib_${tTag}_${side}`,
                    [sgn * 0.18 * S, saddleBaseY + 0.03 * S, zTree],
                    [sgn * (sTree.rx + 0.01 * S), sTree.cy + 0.02 * S, zTree],
                    0.022 * S, matWood, { embed: 0.014 * S, parent: bodyPivot });
                void rib;
            }
        }

        // Belly cinch girth strap with brass buckle
        const girthPts = [];
        for (let i = 0; i <= 14; i++) {
            const ang = -Math.PI + (i / 14) * Math.PI * 2;
            girthPts.push(torsoSpec.evalSurfaceAt(L.saddleZ, ang, 0.016 * S));
        }
        const girth = makeMesh('camel_girth_strap', makeTaperedTube(girthPts, 0.022 * S, 18, 6, { profile: 'strap', aspect: 0.45, closed: true }), matLeather);
        bodyPivot.add(girth);

        // Desert headstall halter, forehead ornament plate & cheek tassels
        const halterPlate = makeMesh('camel_halter_plate', makeConformedHeadArmor(headSpec, {
            tStart: 0.22, tEnd: 0.56, clearance: 0.010 * S, thickness: 0.010 * S, spanAngleDeg: 62
        }), matLeather);
        headOffset.add(halterPlate);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cheekPt = evalCreatureHeadPoint(headSpec, 0.52, sgn * 84, 0.012 * S);
            const tassel = makeMesh(`camel_halter_tassel_${side}`, makeLatheProfile([
                [0, 0], [0.022 * S, -0.012 * S], [0.016 * S, -0.075 * S], [0, -0.088 * S]
            ], 8), matRug);
            tassel.position.set(...cheekPt);
            headOffset.add(tassel);
        }

        // Woven neck collar & hanging brass caravan bell
        const collarInfo = neckRes.evalNeckSurfaceAt(0.28, Math.PI, 0.014 * S);
        const bellGeo = makeLatheProfile([
            [0, 0.045 * S], [0.022 * S, 0.036 * S], [0.034 * S, 0.0], [0.044 * S, -0.042 * S], [0, -0.048 * S]
        ], 12);
        const bell = markNamedPart(makeMesh('camel_neck_bell', bellGeo, matBrass));
        bell.position.set(collarInfo.localPos[0], collarInfo.localPos[1] - 0.032 * S, collarInfo.localPos[2] + 0.02 * S);
        collarInfo.bone.add(bell);
    }

    if (cargoTier >= 2) {
        // Paired Flank Caravan Panniers conformed via torsoSpec.evalSurfaceFrameAt
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const fP = torsoSpec.evalSurfaceFrameAt(L.saddleZ + 0.02 * S, sgn * 1.38, 0.085 * S);
            const pannier = markNamedPart(makeMesh(`camel_pannier_${side}`, makeRoundedBox(0.18 * S, 0.30 * S, 0.44 * S, 0.036 * S, 2, 2.3), matLeather));
            pannier.position.set(...fP.pos);
            pannier.rotation.set(0, 0, -sgn * 0.14);
            bodyPivot.add(pannier);

            const lid = makeMesh(`camel_pannier_lid_${side}`, makeRoundedBox(0.195 * S, 0.055 * S, 0.455 * S, 0.018 * S, 2, 2.2), matRug);
            lid.position.set(0, 0.135 * S, 0);
            pannier.add(lid);

            for (const zStrap of [-0.12 * S, 0.12 * S]) {
                const clasp = makeMesh(`camel_pannier_clasp_${side}_${zStrap > 0 ? 'f' : 'r'}`, makeRoundedBox(0.026 * S, 0.048 * S, 0.034 * S, 0.006 * S, 1, 2.4), matBrass);
                clasp.position.set(sgn * 0.092 * S, 0.065 * S, zStrap);
                pannier.add(clasp);
            }

            // Geometric desert sunburst motif decal on outer pannier face
            mountSurfaceDecal(`camel_pannier_motif_${side}`, pannier, matMotif, [0.28 * S, 0.18 * S], {
                face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.02 * S]
            });
        }

        // Hero Asymmetric Accent #1: Rolled desert bedroll on right flank
        buildSaddleBedroll('camel_bedroll_r', torsoSpec, { cloth: matRugAlt, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.28 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Hero Asymmetric Accent #2: Hanging leather water canteen on left-front flank
        const fCan = torsoSpec.evalSurfaceFrameAt(L.saddleZ + 0.28 * S, 1.24, 0.052 * S);
        const canteenGeo = makeLatheProfile([
            [0, -0.09 * S], [0.068 * S, -0.06 * S], [0.072 * S, 0.02 * S],
            [0.026 * S, 0.08 * S], [0.030 * S, 0.105 * S], [0, 0.11 * S]
        ], 12, [0.65, 1.0, 1.0]);
        const canteen = markNamedPart(makeMesh('camel_water_canteen_l', canteenGeo, matLeather));
        canteen.position.set(...fCan.pos);
        canteen.rotation.set(0.10, 0, -0.18);
        bodyPivot.add(canteen);
        const cork = makeMesh('camel_canteen_stopper', makeRoundedBox(0.028 * S, 0.032 * S, 0.028 * S, 0.006 * S, 1, 2.2), matWood);
        cork.position.set(0, 0.118 * S, 0);
        canteen.add(cork);
    }

    if (cargoTier >= 3) {
        // Grand Merchant Cargo: Spice Crates, Terracotta Amphora, Rolled Carpet & Hanging Brass Lantern
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const fCr = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.04 * S, sgn * 1.05, 0.165 * S);
            const crate = markNamedPart(makeMesh(`camel_spice_crate_${side}`, makeRoundedBox(0.18 * S, 0.18 * S, 0.24 * S, 0.018 * S, 2, 2.2), matWood));
            crate.position.set(...fCr.pos);
            crate.rotation.set(0.06, 0, -sgn * 0.22);
            bodyPivot.add(crate);

            const band = makeMesh(`camel_crate_band_${side}`, makeRoundedBox(0.192 * S, 0.032 * S, 0.252 * S, 0.008 * S, 1, 2.2), matBrass);
            crate.add(band);
        }

        // Rolled Arabian carpet lashed transversely across rear croup
        const sRearRoll = torsoSpec.evalAtZ(L.saddleZ - 0.36 * S);
        const carpetGeo = makeLatheProfile([
            [0, -0.28 * S], [0.072 * S, -0.275 * S], [0.076 * S, 0], [0.072 * S, 0.275 * S], [0, 0.28 * S]
        ], 14);
        const carpet = markNamedPart(makeMesh('camel_rolled_carpet', carpetGeo, matRug));
        carpet.position.set(0, sRearRoll.topY + 0.065 * S, L.saddleZ - 0.36 * S);
        carpet.rotation.set(0, 0, Math.PI * 0.5);
        bodyPivot.add(carpet);

        // Hero Asymmetric Accent #3: Left-rear curved brass lantern pole + glowing caravan lantern
        const poleBase = [0.22 * S, sRearRoll.topY + 0.04 * S, L.saddleZ - 0.24 * S];
        const poleMid = [0.34 * S, sRearRoll.topY + 0.34 * S, L.saddleZ - 0.28 * S];
        const poleTip = [0.42 * S, sRearRoll.topY + 0.42 * S, L.saddleZ - 0.20 * S];
        const pole = makeMesh('camel_lantern_pole', makeTaperedTube([poleBase, poleMid, poleTip], [0.018 * S, 0.014 * S, 0.011 * S], 12, 8), matBrass);
        bodyPivot.add(pole);

        const lanternY = poleTip[1] - 0.11 * S;
        const lanternCap = makeMesh('camel_lantern_cap', makeLatheProfile([
            [0, 0.09 * S], [0.042 * S, 0.045 * S], [0.062 * S, 0.015 * S], [0, 0.010 * S]
        ], 10), matBrass);
        lanternCap.position.set(poleTip[0], lanternY + 0.03 * S, poleTip[2]);
        bodyPivot.add(lanternCap);

        const lanternGlass = makeMesh('camel_lantern_glass', makeLatheProfile([
            [0, -0.055 * S], [0.046 * S, -0.050 * S], [0.052 * S, 0.035 * S], [0, 0.040 * S]
        ], 10), matGlass, false);
        lanternGlass.position.set(poleTip[0], lanternY, poleTip[2]);
        bodyPivot.add(lanternGlass);

        const lanternCore = markNamedPart(makeMesh('camel_lantern_core', makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, scaleY: 1.35 }), matGlow, false));
        lanternCore.position.set(poleTip[0], lanternY - 0.005 * S, poleTip[2]);
        bodyPivot.add(lanternCore);

        const lanternBase = makeMesh('camel_lantern_base', makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.008 * S, 1, 2.2), matBrass);
        lanternBase.position.set(poleTip[0], lanternY - 0.062 * S, poleTip[2]);
        bodyPivot.add(lanternBase);
    }

    // =========================================================================
    // MANDATORY SOCKETS, SWINGING STIRRUPS & COLLIDERS
    // =========================================================================
    const seatSurfaceY = isBactrian
        ? (cargoTier >= 1 ? sMid.topY + 0.125 * S : sMid.topY + 0.035 * S)
        : (cargoTier >= 1 ? humpCrownY + 0.055 * S : humpCrownY + 0.020 * S);
    addSocket('rider_seat', bodyPivot, [0, seatSurfaceY, L.saddleZ], [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.024 * S), sMid.cy + 0.08 * S, L.saddleZ + 0.06 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (cargoTier >= 1) {
            const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.024 * S, 0.34 * S, 0.042 * S, 0.008 * S, 1, 2.4), matLeather);
            strap.position.set(0, -0.17 * S, 0);
            stPivot.add(strap);
            const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.036 * S, 0.085 * S, 0.10 * S, 0.012 * S, 1, 2.4), matBrass);
            iron.position.set(0, -0.35 * S, 0);
            stPivot.add(iron);
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -0.36 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.072 * S, -0.035 * S, L.headLen * 0.70], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sMid.rx + 0.14 * S), sMid.cy + 0.06 * S, L.saddleZ], [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }
    addSocket('head_top', headOffset, [0, 0.14 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.05 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_camel_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(neckRes.neckPivot, { name: 'col_camel_neck', type: 'capsule', parentNode: neckRes.neckPivot, layer: 'creature', axis: 'y' });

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
            frontLegLength: Number(frontDropLen.toFixed(4)),
            rearLegLength: Number(rearDropLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.36 * S).toFixed(4))
        }
    });
}