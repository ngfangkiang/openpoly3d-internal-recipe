// Asset: pony | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2B quadruped_mount) | Rig: quadruped_creature | Vinyl-Chibi Meadow Pony
// Knobs: colorway, accentColor, bodyLength, maneFullness, tackTier (0-3), nightMode, scale

export const meta = {
    id: 'pony',
    name: 'Meadow Pony',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['pony', 'mount', 'horse', 'farm', 'quadruped', 'chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'chestnut_meadow', options: ['chestnut_meadow', 'palomino_cream', 'dapple_piebald', 'starlight_plum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.18, min: 1.04, max: 1.34, step: 0.05 },
        maneFullness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        tackTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Meadow Chestnut Pony', values: { colorway: 'chestnut_meadow', accentColor: '', bodyLength: 1.18, maneFullness: 1.0, tackTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Pasture Foal', values: { colorway: 'palomino_cream', accentColor: '', bodyLength: 1.04, maneFullness: 0.80, tackTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Festival Parade Pony', values: { colorway: 'dapple_piebald', accentColor: '', bodyLength: 1.34, maneFullness: 1.25, tackTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Trail Pony', values: { colorway: 'starlight_plum', accentColor: '#FF9E2C', bodyLength: 1.20, maneFullness: 1.05, tackTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Palomino Saddle Pony', values: { colorway: 'palomino_cream', accentColor: '#C93B4B', bodyLength: 1.22, maneFullness: 1.15, tackTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wooden_stable_stall', 'hay_bale_cart', 'meadow_fence_gate', 'grooming_brush_bucket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof, blendSeamNormals,
        makeRoundedBox, makeSmoothBlob, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['chestnut_meadow', 'palomino_cream', 'dapple_piebald', 'starlight_plum'], 'chestnut_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.04, 1.34, 1.18);
    const maneFullness = clamp(options.maneFullness, 0.75, 1.30, 1.0);
    const tackTier = clampInt(options.tackTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, maneFullness, tackTier, nightMode, scale: S });

    const PALETTES = {
        chestnut_meadow: {
            coat: '#9E5834', belly: '#E6C6A4', mane: '#3B251A', hoof: '#3A312C',
            cloth: '#3B8C5A', leather: '#6B4226', brass: '#D4A24C', innerEar: '#E8A598', lantern: '#FF9E2C'
        },
        palomino_cream: {
            coat: '#D4A55D', belly: '#F6E6C8', mane: '#FFF5E1', hoof: '#5C4A3D',
            cloth: '#C93B4B', leather: '#7A4B2A', brass: '#E2B659', innerEar: '#F2B5A7', lantern: '#FF9E2C'
        },
        dapple_piebald: {
            coat: '#565D68', belly: '#ECEEF2', mane: '#252932', hoof: '#2D3038',
            cloth: '#2F6FD6', leather: '#5A3A22', brass: '#D4A24C', innerEar: '#DCA3A0', lantern: '#00E5FF'
        },
        starlight_plum: {
            coat: '#4A3C5C', belly: '#CBBAD8', mane: '#251D33', hoof: '#292334',
            cloth: '#7C3AED', leather: '#3F2D46', brass: '#E0B963', innerEar: '#D99BB8', lantern: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.chestnut_meadow;
    const clothHex = resolveHex(accentColor, pal.cloth);
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.285 * S,
        chestRy: 0.315 * S,
        hipY: 0.68 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.01 * S,
        headLen: 0.42 * S,
        craniumW: 0.215 * S,
        craniumH: 0.235 * S,
        snoutW: 0.118 * S,
        snoutH: 0.122 * S,
        neckH: 0.44 * S,
        neckFwd: 0.28 * S,
        headPitch: 0.84,
        stirrupDrop: 0.28 * S,
        maneScale: maneFullness * S,
        footClearY: 0.052 * S
    });

    const matCoat = makeMat('mat_pony_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.50, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_pony_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.56, metalness: 0.02, aoMode: 'warm'
    });
    const matInnerEar = makeMat('mat_pony_inner_ear', 'organic_skin', {
        color: pal.innerEar, roughness: 0.52, metalness: 0.02, aoMode: 'warm'
    });
    const matMane = makeMat('mat_pony_mane', 'cloth_accent', {
        color: pal.mane, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHoof = makeMat('mat_pony_hoof', 'secondary_trim', {
        color: pal.hoof, roughness: 0.42, metalness: 0.04, microKind: 'horn_bone'
    });
    const matCloth = makeMat('mat_pony_cloth', 'cloth_accent', {
        color: clothHex, roughness: 0.86, metalness: 0.02, microKind: 'cloth'
    });
    const matLeather = makeMat('mat_pony_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_pony_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLantern = makeMat('mat_pony_lantern', 'emissive_core', {
        color: lanternHex, roughness: 0.12, metalness: 0.10,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.18,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const decalBagEmblem = makeCanvasDecal('decal_pony_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = clothHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const rr = i % 2 === 0 ? rad * 0.52 : rad * 0.22;
            const px = cx + Math.cos(ang) * rr;
            const py = cy + Math.sin(ang) * rr;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.chestnut_meadow;
        const cHex = rHex(applied.accentColor, p.cloth);
        const lHex = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_pony_coat) matByName.mat_pony_coat.color.set(p.coat);
        if (matByName.mat_pony_belly) matByName.mat_pony_belly.color.set(p.belly);
        if (matByName.mat_pony_inner_ear) matByName.mat_pony_inner_ear.color.set(p.innerEar);
        if (matByName.mat_pony_mane) matByName.mat_pony_mane.color.set(p.mane);
        if (matByName.mat_pony_hoof) matByName.mat_pony_hoof.color.set(p.hoof);
        if (matByName.mat_pony_cloth) matByName.mat_pony_cloth.color.set(cHex);
        if (matByName.mat_pony_leather) matByName.mat_pony_leather.color.set(p.leather);
        if (matByName.mat_pony_brass) matByName.mat_pony_brass.color.set(p.brass);
        if (matByName.mat_pony_lantern) {
            matByName.mat_pony_lantern.color.set(lHex);
            setDayEmissive(matByName.mat_pony_lantern, lHex, 0.18);
            setNightEmissive(matByName.mat_pony_lantern, lHex, 1.40);
        }
    });

    // 1. Root & 3-Zone Anatomical Torso
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.90, 0.98, 0.035 * S, {
        proportionMode: 'chibi_steed',
        dorsalRidge: 0.03,
        sternalKeel: 0.10,
        bellyFlat: 0.05,
        muscleProfile: { pectoralBulge: 0.10, ribFluting: 0.04, flankTuck: 0.08, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('pony_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Static muscular shoulder & haunch masses blended seamlessly into torso
    for (const [tag, sSlice, zOff, rBulk, sy] of [
        ['shoulder', sFront, L.frontZ - 0.02 * S, 0.135 * S, 1.15],
        ['haunch', sRear, L.rearZ + 0.02 * S, 0.150 * S, 1.12]
    ]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bulkGeo = makeSmoothBlob(rBulk, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.68, scaleY: sy, scaleZ: 1.08, seed: sgn > 0 ? 11 : 17 });
            const bulkMesh = makeMesh(`pony_${tag}_${side}`, bulkGeo, matCoat);
            bulkMesh.position.set(sgn * (sSlice.rx * 0.72), sSlice.cy - sSlice.ry * 0.10, zOff);
            bodyPivot.add(bulkMesh);
            blendSeamNormals(bulkMesh, null, torsoMesh, null, 0.06 * S);
        }
    }

    // Ventral warm countershading patches (strictly inside [-0.72 * halfL, +0.72 * halfL])
    for (let i = 0; i < 2; i++) {
        const zPatch = (-0.24 + i * 0.46) * L.halfL;
        const sPatch = torsoSpec.evalAtZ(zPatch);
        const bellyGeo = makeCurvedPatch(sPatch.rx * 1.15, L.len * 0.34, 0.010 * S, 1.65, 0.45, { segX: 6, segY: 3, oval: 0.85 });
        const bellyMesh = makeMesh(`pony_belly_patch_${i}`, bellyGeo, matBelly);
        bellyMesh.position.set(0, sPatch.botY + 0.012 * S, zPatch);
        bellyMesh.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(bellyMesh);
    }

    // Chest cream blaze patch
    const sChestFront = torsoSpec.evalAtZ(L.halfL * 0.76);
    const chestBlazeGeo = makeCurvedPatch(sChestFront.rx * 0.72, sChestFront.ry * 0.78, 0.010 * S, 1.4, 0.8, { segX: 6, segY: 3, oval: 0.9 });
    const chestBlaze = makeMesh('pony_chest_blaze', chestBlazeGeo, matBelly);
    chestBlaze.position.set(0, sChestFront.cy - 0.03 * S, L.halfL * 0.92);
    chestBlaze.rotation.set(0.24, 0, 0);
    bodyPivot.add(chestBlaze);

    // 2. Skinned Neck, Dorsal Mane Tufts & Sculpted Head
    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.028 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'pony_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.155 * S,
        rMid: 0.128 * S,
        rTip: 0.098 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    // Sculpted vinyl-chibi dorsal mane tufts sweeping gently to the right (-X asymmetry)
    for (let i = 0; i < 6; i++) {
        const u = 0.12 + i * 0.145;
        const info = neckRes.evalNeckAt(u, 0.012 * S);
        const rTuft = (0.048 + Math.sin(u * Math.PI) * 0.022) * L.maneScale;
        const tuftGeo = makeSmoothBlob(rTuft, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.72, scaleY: 1.28, scaleZ: 1.35, seed: 31 + i * 7 });
        const tuft = makeMesh(`pony_mane_tuft_${i}`, tuftGeo, matMane);
        tuft.position.set(info.localPos[0] - 0.018 * S, info.localPos[1], info.localPos[2] - 0.014 * S);
        tuft.rotation.set(-0.35 + (rand() - 0.5) * 0.12, 0, -0.32 - i * 0.04);
        info.bone.add(tuft);
    }

    // Head Pivot + Structural Equine Pitch Offset
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });

    const headMesh = markNamedPart(makeMesh('pony_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, primary: matCoat, trim: matMane, trimDark: matHoof
    }, {
        faceHost: headOffset,
        archetypeRole: 'equine_horse',
        pupilShape: 'horizontal',
        hasArticulatedJaw: false,
        irisColor: colorway === 'starlight_plum' ? '#7C3AED' : '#4A2C1A'
    });

    // Conformed natural cream facial blaze along nose bridge
    const blazeGeo = makeConformedHeadArmor(headSpec, {
        tStart: 0.28, tEnd: 0.86, clearance: 0.003 * S, thickness: 0.004 * S, spanAngleDeg: 22, crestHeight: 0
    });
    headOffset.add(makeMesh('pony_face_blaze', blazeGeo, matBelly));

    // Asymmetric fluffy forelock tufts sweeping across brow (3:7 vinyl hair part)
    for (let i = 0; i < 2; i++) {
        const pt = evalCreatureHeadPoint(headSpec, 0.20 + i * 0.08, -14 + i * 24, 0.006 * S);
        const rLock = (0.044 - i * 0.008) * L.maneScale;
        const lockGeo = makeSmoothBlob(rLock, { wSeg: 8, hSeg: 6, amp: 0.07, scaleX: 0.85, scaleY: 0.65, scaleZ: 1.55, seed: 83 + i * 11 });
        const lockMesh = makeMesh(`pony_forelock_${i}`, lockGeo, matMane);
        lockMesh.position.set(pt[0], pt[1], pt[2]);
        lockMesh.rotation.set(0.28, -0.25 + i * 0.18, -0.22);
        headOffset.add(lockMesh);
    }

    // Counter-pitched upright pony ears (zeroed ear_l/r_pivot -> structural counter-pitch offset)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.16, sgn * 48, -0.014 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_flick', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 20], z: [-20, 20] }
        }));
        const earOffset = makeBoneOffset(earPivot, `ear_${side}_offset`, [-L.headPitch * 0.78, sgn * 0.18, -sgn * 0.16], [0, 0, 0], { isPreview: false });
        const earOuterGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0.012 * S], [0.042 * S, 0.055 * S], [0.026 * S, 0.115 * S], [0.008 * S, 0.148 * S], [0, 0.155 * S]
        ], 10, [0.95, 1.0, 0.52]);
        const earOuter = makeMesh(`pony_ear_outer_${side}`, earOuterGeo, matCoat);
        earOffset.add(earOuter);

        const earInnerGeo = makeLatheProfile([
            [0, 0.018 * S], [0.022 * S, 0.032 * S], [0.024 * S, 0.072 * S], [0.012 * S, 0.118 * S], [0, 0.132 * S]
        ], 8, [0.85, 1.0, 0.36]);
        const earInner = makeMesh(`pony_ear_inner_${side}`, earInnerGeo, matInnerEar);
        earInner.position.set(0, 0, 0.010 * S);
        earOffset.add(earInner);
    }

    // 3. Quadruped Digitigrade Legs + Fetlock Fluff + Sculpted Equine Hooves
    const deg = Math.PI / 180;
    let frontLegLen = L.hipY - L.footClearY;
    let rearLegLen = L.hipY - L.footClearY;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -10 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - L.footClearY) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.095 : 0.105) * S,
                rJoint: 0.064 * S,
                rEnd: 0.052 * S,
                chubbyFlare: 0.20,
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

            // Chunky pony fetlock tuft wrapping ankle
            const fetlockGeo = makeSmoothBlob(0.056 * S, { wSeg: 8, hSeg: 6, amp: 0.09, scaleX: 1.05, scaleY: 0.82, scaleZ: 1.18, seed: (isFront ? 41 : 67) + (sgn > 0 ? 1 : 3) });
            const fetlock = makeMesh(`pony_fetlock_${prefix}${side}`, fetlockGeo, matMane);
            fetlock.position.set(leg.footLocalPos[0], leg.footLocalPos[1] + 0.036 * S, leg.footLocalPos[2] - 0.012 * S);
            leg.ankleBone.add(fetlock);

            // Sculpted equine hoof planted flat on y = 0
            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', {
                primary: matCoat, claw: matHoof, trim: matHoof
            }, { scale: S * 0.92 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);
        }
    }

    // 4. Lush Skinned Flowing Pony Tail
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matMane, {
        scale: S,
        style: 'terrestrial',
        name: 'pony_tail',
        points: [
            [0, 0, 0],
            [0, -0.10 * S, -0.16 * S],
            [0, -0.32 * S, -0.22 * S],
            [0, -0.50 * S, -0.18 * S]
        ],
        radii: [0.044 * L.maneScale, 0.074 * L.maneScale, 0.082 * L.maneScale, 0.032 * L.maneScale],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailPlumeGeo = makeSmoothBlob(0.062 * L.maneScale, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.90, scaleY: 1.35, scaleZ: 1.05, seed: 97 });
    const tailPlume = makeMesh('pony_tail_plume', tailPlumeGeo, matMane);
    tailPlume.position.set(0, -0.02 * S, -0.02 * S);
    tailRes.tipBone.add(tailPlume);

    // 5. Layered Pony Tack (Tier 1: Saddle Pad & Bridle | Tier 2: Full Saddle, Bedroll & Trail Lantern | Tier 3: Parade Chamfron & Satchel)
    if (tackTier >= 1) {
        // Quilted saddle blanket (conformed to torso)
        const padGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.24 * S, {
            thickness: 0.018 * S, clearance: 0.008 * S, spanAngleDeg: 118
        });
        bodyPivot.add(markNamedPart(makeMesh('pony_saddle_pad', padGeo, matCloth)));

        // Leather girth cinch strap wrapping barrel cleanly
        const girthPts = [];
        for (let i = 0; i <= 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            girthPts.push(torsoSpec.evalSurfaceAt(L.saddleZ + 0.05 * S, ang, 0.014 * S));
        }
        const girthGeo = makeTaperedTube(girthPts, 0.016 * S, 20, 6, { profile: 'strap', aspect: 2.2, closed: true });
        bodyPivot.add(makeMesh('pony_girth_strap', girthGeo, matLeather));

        // Bridle noseband, browband & cheekpieces on headOffset
        const noseRingPts = [];
        for (let i = 0; i <= 14; i++) {
            const ang = (i / 14) * 360;
            noseRingPts.push(evalCreatureHeadPoint(headSpec, 0.72, ang, 0.008 * S));
        }
        headOffset.add(makeMesh('pony_bridle_noseband', makeTaperedTube(noseRingPts, 0.009 * S, 16, 6, { profile: 'strap', aspect: 1.8, closed: true }), matLeather));

        const browPts = [];
        for (let i = 0; i <= 8; i++) {
            const ang = -66 + (i / 8) * 132;
            browPts.push(evalCreatureHeadPoint(headSpec, 0.28, ang, 0.010 * S));
        }
        headOffset.add(makeMesh('pony_bridle_browband', makeTaperedTube(browPts, 0.009 * S, 10, 6, { profile: 'strap', aspect: 1.8 }), matLeather));

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pCheekTop = evalCreatureHeadPoint(headSpec, 0.28, sgn * 66, 0.008 * S);
            const pCheekBot = evalCreatureHeadPoint(headSpec, 0.72, sgn * 72, 0.008 * S);
            makeStrutBetween(`pony_bridle_cheek_${side}`, pCheekTop, pCheekBot, 0.008 * S, matLeather, { embed: 0.006 * S, parent: headOffset });

            const pBit = evalCreatureHeadPoint(headSpec, 0.74, sgn * 82, 0.012 * S);
            const bitRingGeo = new THREE.TorusGeometry(0.020 * S, 0.005 * S, 6, 12);
            const bitRing = makeMesh(`pony_bit_ring_${side}`, bitRingGeo, matBrass);
            bitRing.position.set(pBit[0], pBit[1], pBit[2]);
            bitRing.rotation.set(0, Math.PI * 0.5, 0);
            headOffset.add(bitRing);
        }
    }

    if (tackTier >= 2) {
        // Sculpted leather riding saddle (pommel + cantle clear of |z - saddleZ| <= 0.14*S)
        const saddleBaseGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.18 * S, L.saddleZ + 0.18 * S, {
            thickness: 0.014 * S, clearance: 0.028 * S, spanAngleDeg: 86
        });
        bodyPivot.add(markNamedPart(makeMesh('pony_saddle_tree', saddleBaseGeo, matLeather)));

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.165 * S, 0, 0.036 * S);
        const pommelGeo = makeRoundedBox(0.19 * S, 0.055 * S, 0.052 * S, 0.018 * S, 2, 2.4);
        const pommel = makeMesh('pony_saddle_pommel', pommelGeo, matLeather);
        pommel.position.set(pommelPt[0], pommelPt[1] + 0.012 * S, pommelPt[2]);
        pommel.rotation.set(-0.22, 0, 0);
        bodyPivot.add(pommel);

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.165 * S, 0, 0.036 * S);
        const cantleGeo = makeRoundedBox(0.22 * S, 0.068 * S, 0.056 * S, 0.020 * S, 2, 2.4);
        const cantle = makeMesh('pony_saddle_cantle', cantleGeo, matLeather);
        cantle.position.set(cantlePt[0], cantlePt[1] + 0.018 * S, cantlePt[2]);
        cantle.rotation.set(0.28, 0, 0);
        bodyPivot.add(cantle);

        // Hero Asymmetry #1: Right-flank rolled expedition bedroll via buildSaddleBedroll
        buildSaddleBedroll('pony_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.25 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Breastplate collar + glowing trail lantern charm (<= 5% emissive accent)
        const chestPts = [];
        for (let i = 0; i <= 10; i++) {
            const ang = -85 + (i / 10) * 170;
            const rad = ang * deg;
            const zCol = L.saddleZ + 0.16 * S + Math.cos(rad) * (L.halfL * 0.72);
            const sCol = torsoSpec.evalAtZ(Math.min(L.halfL * 0.84, zCol));
            chestPts.push([Math.sin(rad) * (sCol.rx + 0.014 * S), sCol.cy - 0.02 * S, Math.min(L.halfL * 0.90, zCol)]);
        }
        bodyPivot.add(makeMesh('pony_breastplate', makeTaperedTube(chestPts, 0.014 * S, 14, 6, { profile: 'strap', aspect: 1.8 }), matLeather));

        const lanternCenter = [0, sChestFront.cy - 0.04 * S, L.halfL * 0.955];
        const lanternHousingGeo = makeLatheProfile([
            [0, -0.045 * S], [0.028 * S, -0.040 * S], [0.036 * S, 0], [0.028 * S, 0.040 * S], [0, 0.052 * S]
        ], 8);
        const lanternCapTop = makeMesh('pony_lantern_frame', lanternHousingGeo, matBrass);
        lanternCapTop.position.set(lanternCenter[0], lanternCenter[1], lanternCenter[2]);
        lanternCapTop.scale.set(1.0, 0.35, 1.0);
        lanternCapTop.position.y += 0.032 * S;
        bodyPivot.add(lanternCapTop);

        const lanternCoreGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 1.18, scaleZ: 1.0 });
        const lanternCore = makeMesh('pony_trail_lantern', lanternCoreGeo, matLantern);
        lanternCore.position.set(lanternCenter[0], lanternCenter[1], lanternCenter[2]);
        bodyPivot.add(lanternCore);
    }

    if (tackTier >= 3) {
        // Parade brow chamfron (conformed, clears blaze by 6mm) + forehead star gem
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.22, tEnd: 0.78, clearance: 0.013 * S, thickness: 0.010 * S, spanAngleDeg: 66, crestHeight: 0.012 * S
        });
        headOffset.add(markNamedPart(makeMesh('pony_parade_chamfron', chamfronGeo, matBrass)));

        const gemPt = evalCreatureHeadPoint(headSpec, 0.34, 0, 0.042 * S);
        const gemGeo = makeRoundedBox(0.034 * S, 0.034 * S, 0.020 * S, 0.010 * S, 1, 2.4);
        const browGem = makeMesh('pony_brow_gem', gemGeo, matLantern);
        browGem.position.set(gemPt[0], gemPt[1], gemPt[2]);
        browGem.rotation.set(0, 0, Math.PI * 0.25);
        headOffset.add(browGem);

        // Hero Asymmetry #2: Left-flank cozy leather saddlebag embedded cleanly into curved flank + circular emblem decal
        const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.23 * S, 62 * deg, 0.032 * S);
        const bagMesh = markNamedPart(makeMesh('pony_saddlebag_l', makeRoundedBox(0.095 * S, 0.165 * S, 0.20 * S, 0.022 * S, 2, 2.3), matLeather));
        bagMesh.position.set(bagFrame.pos[0], bagFrame.pos[1], bagFrame.pos[2]);
        bagMesh.rotation.set(bagFrame.rotLongitudinal[0], bagFrame.rotLongitudinal[1], bagFrame.rotLongitudinal[2]);
        bodyPivot.add(bagMesh);

        const bagClasp = makeMesh('pony_saddlebag_clasp_l', makeRoundedBox(0.018 * S, 0.034 * S, 0.042 * S, 0.005 * S, 1, 2.2), matBrass);
        bagClasp.position.set(0.046 * S, 0.010 * S, 0);
        bagMesh.add(bagClasp);

        mountSurfaceDecal('pony_bag_emblem_decal', bagMesh, decalBagEmblem, [0.11 * S, 0.11 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.012 * S]
        });

        // Braided mane rosette accents along neck
        for (let i = 0; i < 3; i++) {
            const uRos = 0.22 + i * 0.26;
            const rInfo = neckRes.evalNeckAt(uRos, 0.048 * S);
            const rosetteGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.65, seed: 121 + i * 5 });
            const rosette = makeMesh(`pony_mane_rosette_${i}`, rosetteGeo, matCloth);
            rosette.position.set(rInfo.localPos[0] - 0.045 * S, rInfo.localPos[1], rInfo.localPos[2]);
            rInfo.bone.add(rosette);
        }
    }

    // 6. Mandatory Mount Sockets, Swinging Stirrup Pivots & Colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (tackTier >= 2 ? 0.044 : tackTier >= 1 ? 0.028 : 0.010) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [
            sgn * (sMid.rx + 0.018 * S),
            sMid.cy + 0.04 * S,
            L.saddleZ + 0.04 * S
        ], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });

        if (tackTier >= 1) {
            const strapMesh = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.014 * S, L.stirrupDrop * 0.82, 0.026 * S, 0.004 * S, 1, 2.2), matLeather);
            strapMesh.position.set(0, -L.stirrupDrop * 0.40, 0);
            stPivot.add(strapMesh);

            const ironMesh = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.024 * S, 0.072 * S, 0.078 * S, 0.012 * S, 1, 2.6), matBrass);
            ironMesh.position.set(0, -L.stirrupDrop * 0.86, 0);
            stPivot.add(ironMesh);
        }

        addSocket(`stirrup_${side}`, stPivot, [0, -L.stirrupDrop, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });

        const bridleAnchor = evalCreatureHeadPoint(headSpec, 0.74, sgn * 82, 0.018 * S);
        addSocket(`bridle_${side}`, headOffset, bridleAnchor, [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    const headTopAnchor = evalCreatureHeadPoint(headSpec, 0.24, 0, 0.032 * S);
    addSocket('head_top', headOffset, headTopAnchor, [0, 0, 0], { accepts: ['hat', 'vfx_status'] });

    const mouthAnchor = evalCreatureHeadPoint(headSpec, 0.96, 155, 0.014 * S);
    addSocket('mouth_fx', headOffset, mouthAnchor, [0, 0, 0], { accepts: ['vfx_breath'] });

    const bagSlotL = torsoSpec.evalSurfaceAt(L.saddleZ - 0.22 * S, 64 * deg, 0.04 * S);
    const bagSlotR = torsoSpec.evalSurfaceAt(L.saddleZ - 0.22 * S, -64 * deg, 0.04 * S);
    addSocket('saddlebag_l', bodyPivot, bagSlotL, [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('saddlebag_r', bodyPivot, bagSlotR, [0, -Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(torsoMesh, { name: 'col_pony_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z', pad: 0.04 * S });
    addAutoCollider(headMesh, { name: 'col_pony_head', type: 'capsule', parentNode: headOffset, layer: 'creature', axis: 'z', pad: 0.02 * S });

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
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number(L.stirrupDrop.toFixed(4))
        }
    });
}