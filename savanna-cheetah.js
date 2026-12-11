// Asset: savanna_cheetah | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Sleek savanna cheetah with 3-zone countershading, spot decals, tear marks, digitigrade limbs, and modular wildlife tracker/regalia tiers.
// Rig: quadruped_creature (hybrid_skinned) | Pivot: bottom-center (+Z forward, +Y up)

export const meta = {
    id: 'savanna_cheetah',
    name: 'Savanna Cheetah',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_creature', 'equippable_sockets'],
    sceneTags: ['cheetah', 'feline', 'big_cat', 'savanna', 'predator', 'quadruped', 'wildlife'],
    region: ['africa', 'savanna'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'savanna_gold', options: ['savanna_gold', 'king_cheetah', 'shadow_melanistic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.24, min: 1.08, max: 1.42, step: 0.06 },
        gearTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Savanna Tracker', values: { colorway: 'savanna_gold', accentColor: '', bodyLength: 1.24, gearTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Lean Runner', values: { colorway: 'savanna_gold', accentColor: '', bodyLength: 1.08, gearTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'King Sovereign', values: { colorway: 'king_cheetah', accentColor: '#FF9E2C', bodyLength: 1.42, gearTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Nocturnal Stalker', values: { colorway: 'shadow_melanistic', accentColor: '#00E5FF', bodyLength: 1.28, gearTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'King Hunter', values: { colorway: 'king_cheetah', accentColor: '#FF9E2C', bodyLength: 1.32, gearTier: 2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['savanna_acacia_tree', 'savanna_gazelle', 'wildlife_ranger', 'savanna_boulder_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        makeRoundedBox, makeSmoothBlob, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        createCreatureTorsoSpec, blendSeamNormals, evalCreatureHeadPoint, makeCreatureHeadLoft,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff,
        makeSkinnedLimb, makeSculptedPawOrHoof,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['savanna_gold', 'king_cheetah', 'shadow_melanistic'], 'savanna_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.08, 1.42, 1.24);
    const gearTier = clampInt(options.gearTier, 0, 3, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, gearTier, nightMode, scale: S });

    const PALETTES = {
        savanna_gold: {
            coat: '#D99B3E', belly: '#F5E6C8', spot: '#261D17',
            leather: '#5A3A22', metal: '#D4A24C', eye: '#D98A1C', glow: '#FF9E2C',
            gum: '#6E3538', teeth: '#F3ECE0', tongue: '#C76A6E'
        },
        king_cheetah: {
            coat: '#C98A32', belly: '#F2DFBA', spot: '#1C1410',
            leather: '#4E301B', metal: '#E2B44B', eye: '#E89B24', glow: '#FF9E2C',
            gum: '#693236', teeth: '#F3ECE0', tongue: '#C46468'
        },
        shadow_melanistic: {
            coat: '#34323A', belly: '#4E4A56', spot: '#16151A',
            leather: '#2E2624', metal: '#9AA6B4', eye: '#4CC9F0', glow: '#00E5FF',
            gum: '#5A2C32', teeth: '#ECE8E0', tongue: '#B25C64'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.savanna_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.175 * S,
        chestRy: 0.215 * S,
        hipY: 0.78 * S,
        frontZ: bodyLength * 0.34 * S,
        rearZ: -bodyLength * 0.34 * S,
        saddleZ: 0.01 * S,
        headLen: 0.28 * S,
        craniumW: 0.155 * S,
        craniumH: 0.150 * S,
        neckH: 0.29 * S,
        neckFwd: 0.24 * S,
        footClearY: 0.048 * S,
        gearTier
    });

    const matCoat = makeMat('mat_cheetah_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.58, metalness: 0.02, microKind: 'hide_wrinkle', normalScale: 0.35
    });
    const matBelly = makeMat('mat_cheetah_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle', normalScale: 0.25
    });
    const matSpot = makeMat('mat_cheetah_spot', 'cloth_accent', {
        color: pal.spot, roughness: 0.74, metalness: 0.02
    });
    const matLeather = makeMat('mat_cheetah_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_cheetah_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matClaw = makeMat('mat_cheetah_claw', 'secondary_trim', {
        color: '#2B2420', roughness: 0.42, metalness: 0.06, microKind: 'horn_bone'
    });
    const matGum = makeMat('mat_cheetah_gum', 'organic_skin', { color: pal.gum, roughness: 0.46, metalness: 0.02 });
    const matTeeth = makeMat('mat_cheetah_teeth', 'secondary_trim', { color: pal.teeth, roughness: 0.22, metalness: 0.04 });
    const matTongue = makeMat('mat_cheetah_tongue', 'organic_skin', { color: pal.tongue, roughness: 0.38, metalness: 0.02 });
    const matGlow = makeMat('mat_cheetah_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const isKingPattern = colorway === 'king_cheetah';
    const spotDecalMat = makeCanvasDecal('mat_cheetah_spots_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.spot;
        const rows = isKingPattern ? 6 : 8;
        const cols = isKingPattern ? 8 : 11;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const u = (c + 0.5 + (r % 2) * 0.35 + (rand() - 0.5) * 0.36) / cols;
                const v = (r + 0.5 + (rand() - 0.5) * 0.34) / rows;
                if (u < 0.08 || u > 0.92 || v < 0.10 || v > 0.88) continue;
                const rx = (isKingPattern ? 0.038 : 0.021) * w * (0.75 + rand() * 0.5);
                const ry = (isKingPattern ? 0.024 : 0.019) * h * (0.75 + rand() * 0.5);
                ctx.save();
                ctx.translate(u * w, v * h);
                ctx.rotate((rand() - 0.5) * 0.6);
                ctx.beginPath();
                ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }
    }, { size: 512, roughness: 0.68, metalness: 0.02, transparent: true, alphaTest: 0.35 });

    const dorsalDecalMat = makeCanvasDecal('mat_cheetah_dorsal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.spot;
        if (isKingPattern) {
            for (const xFrac of [0.36, 0.50, 0.64]) {
                ctx.beginPath();
                ctx.roundRect(w * (xFrac - 0.032), h * 0.12, w * 0.064, h * 0.76, w * 0.03);
                ctx.fill();
            }
        } else {
            for (let i = 0; i < 24; i++) {
                const u = 0.24 + rand() * 0.52;
                const v = 0.12 + rand() * 0.76;
                const rad = (0.020 + rand() * 0.014) * w;
                ctx.beginPath();
                ctx.ellipse(u * w, v * h, rad, rad * 1.18, (rand() - 0.5) * 0.5, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }, { size: 512, roughness: 0.68, metalness: 0.02, transparent: true, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.savanna_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cheetah_coat) matByName.mat_cheetah_coat.color.set(p.coat);
        if (matByName.mat_cheetah_belly) matByName.mat_cheetah_belly.color.set(p.belly);
        if (matByName.mat_cheetah_spot) matByName.mat_cheetah_spot.color.set(p.spot);
        if (matByName.mat_cheetah_leather) matByName.mat_cheetah_leather.color.set(p.leather);
        if (matByName.mat_cheetah_metal) matByName.mat_cheetah_metal.color.set(p.metal);
        if (matByName.mat_cheetah_beacon) {
            matByName.mat_cheetah_beacon.color.set(g);
            setDayEmissive(matByName.mat_cheetah_beacon, g, 0.18);
            setNightEmissive(matByName.mat_cheetah_beacon, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-38, 38], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.68, 0.86, 0.045 * S, {
        dorsalRidge: 0.03,
        sternalKeel: 0.10,
        bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.06, flankTuck: 0.18, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('cheetah_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 22, radialSeg: 18 }), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyGeo = makeCurvedPatch(L.chestRx * 1.18, L.len * 0.62, 0.016 * S, 3.2, 0.28, { segX: 6, segY: 3, oval: 0.85 });
    const bellyPatch = makeMesh('cheetah_belly_patch', bellyGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.012 * S, 0.02 * S);
    bellyPatch.rotation.set(Math.PI * 0.5, 0, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const chestRuffGeo = makeSmoothBlob(0.105 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.92, scaleY: 1.18, scaleZ: 0.72, seed: 17 });
    const chestRuff = makeMesh('cheetah_chest_ruff', chestRuffGeo, matBelly);
    chestRuff.position.set(0, sFront.cy - sFront.ry * 0.34, L.halfL * 0.78);
    bodyPivot.add(chestRuff);
    chestRuffGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.092 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.62, scaleY: 1.25, scaleZ: 1.05, seed: side === 'l' ? 31 : 37 });
        const scapMesh = makeMesh(`cheetah_scapula_${side}`, scapGeo, matCoat);
        scapMesh.position.set(sgn * (sFront.rx * 0.78), sFront.cy + 0.01 * S, L.frontZ);
        bodyPivot.add(scapMesh);
        scapGeo.dispose();
        blendSeamNormals(scapMesh, null, torsoMesh, null, 0.06 * S);

        const haunchGeo = makeSmoothBlob(0.108 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.66, scaleY: 1.22, scaleZ: 1.18, seed: side === 'l' ? 41 : 47 });
        const haunchMesh = makeMesh(`cheetah_haunch_${side}`, haunchGeo, matCoat);
        haunchMesh.position.set(sgn * (sRear.rx * 0.74), sRear.cy - 0.01 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunchMesh);
        haunchGeo.dispose();
        blendSeamNormals(haunchMesh, null, torsoMesh, null, 0.06 * S);

        mountSurfaceDecal(`cheetah_flank_spots_${side}`, torsoMesh, spotDecalMat, [L.len * 0.68, L.chestRy * 1.18], {
            face: side === 'l' ? '+x' : '-x',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            clampToHost: true,
            parent: bodyPivot
        });
    }
    mountSurfaceDecal('cheetah_dorsal_spots', torsoMesh, dorsalDecalMat, [L.chestRx * 1.15, L.len * 0.68], {
        face: '+y',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        clampToHost: true,
        parent: bodyPivot
    });

    const headSpec = {
        headProfile: 'feline',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.088 * S,
        snoutH: 0.078 * S,
        snoutDrop: 0.018 * S,
        browRidge: 0.012 * S,
        cheekboneFlare: 0.016 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'cheetah_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.105 * S,
        rMid: 0.086 * S,
        rTip: 0.074 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3,
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-22, 22] }
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-32, 36], y: [-52, 52], z: [-24, 24] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('cheetah_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat,
        trim: matSpot,
        horn: matClaw,
        nostril: matSpot,
        gum: matGum,
        teeth: matTeeth,
        tongue: matTongue
    }, {
        faceHost: headOffset,
        archetypeRole: 'feline',
        irisColor: pal.eye,
        pupilShape: 'round',
        hasArticulatedJaw: true,
        fangPairs: 1,
        jawOpenRatio: 0.05
    });

    const chinPatchGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.05, scaleY: 0.65, scaleZ: 1.15, seed: 53 });
    const chinPatch = makeMesh('cheetah_muzzle_cream', chinPatchGeo, matBelly);
    const chinPt = evalCreatureHeadPoint(headSpec, 0.78, 180, -0.008 * S);
    chinPatch.position.set(chinPt[0], chinPt[1] - 0.006 * S, chinPt[2]);
    headOffset.add(chinPatch);
    chinPatchGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tearPts = [
            evalCreatureHeadPoint(headSpec, 0.48, sgn * 36, 0.002 * S),
            evalCreatureHeadPoint(headSpec, 0.62, sgn * 48, 0.002 * S),
            evalCreatureHeadPoint(headSpec, 0.78, sgn * 62, 0.002 * S),
            evalCreatureHeadPoint(headSpec, 0.88, sgn * 82, 0.001 * S)
        ];
        const tearGeo = makeTaperedTube(tearPts, [0.0075 * S, 0.0068 * S, 0.0060 * S, 0.0045 * S], 10, 6, { profile: 'd_trim', dFlat: 0.55 });
        headOffset.add(makeMesh(`cheetah_tear_mark_${side}`, tearGeo, matSpot));
        tearGeo.dispose();

        const earAnchor = evalCreatureHeadPoint(headSpec, 0.24, sgn * 50, -0.010 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 28], z: [-22, 22] }
        });
        const earOuterGeo = makeRoundedBox(0.052 * S, 0.058 * S, 0.020 * S, 0.016 * S, 2, 2.5, 0.82);
        const earOuter = makeMesh(`ear_outer_${side}`, earOuterGeo, matCoat);
        earOuter.position.set(sgn * 0.012 * S, 0.026 * S, -0.004 * S);
        earOuter.rotation.set(-0.18, sgn * 0.34, -sgn * 0.32);
        earPivot.add(earOuter);
        earOuterGeo.dispose();

        const earInnerGeo = makeRoundedBox(0.032 * S, 0.038 * S, 0.012 * S, 0.010 * S, 1, 2.4, 0.80);
        const earInner = makeMesh(`ear_inner_${side}`, earInnerGeo, matBelly);
        earInner.position.set(sgn * 0.013 * S, 0.024 * S, 0.003 * S);
        earInner.rotation.set(-0.18, sgn * 0.34, -sgn * 0.32);
        earPivot.add(earInner);
        earInnerGeo.dispose();

        const earBackGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.012 * S, 0.008 * S, 1, 2.3);
        const earBack = makeMesh(`ear_back_patch_${side}`, earBackGeo, matSpot);
        earBack.position.set(sgn * 0.011 * S, 0.018 * S, -0.011 * S);
        earBack.rotation.set(-0.18, sgn * 0.34, -sgn * 0.32);
        earPivot.add(earBack);
        earBackGeo.dispose();
    }

    const deg = Math.PI / 180;
    const legDrops = { front: 0, rear: 0 };
    let hockHeightVal = 0.22 * S;
    const builtLegs = [];

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -20;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - L.footClearY) / Math.max(0.6, cosSum);
        if (isFront) legDrops.front = totalDrop;
        else {
            legDrops.rear = totalDrop;
            hockHeightVal = L.footClearY + totalDrop * 0.22 * Math.cos(a3);
        }

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.068 : 0.078) * S,
                rJoint: 0.044 * S,
                rEnd: 0.032 * S,
                chubbyFlare: 0.16,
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
            builtLegs.push({ prefix, side, leg });

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'feline_paw', {
                primary: matCoat,
                claw: matClaw,
                pad: matSpot
            }, { scale: S * 0.78 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        style: 'terrestrial',
        name: 'cheetah_tail',
        zAttach: -L.halfL * 0.80,
        points: [
            [0, 0, 0],
            [0, -0.14 * S, -0.26 * S],
            [0, -0.22 * S, -0.54 * S],
            [0, -0.08 * S, -0.78 * S]
        ],
        radii: [0.036 * S, 0.031 * S, 0.027 * S, 0.022 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-28, 34], y: [-45, 45] }
        });
    }

    const ringSpecs = [
        { boneIdx: 1, zOff: -0.05 * S, rRing: 0.033 * S },
        { boneIdx: 1, zOff: -0.16 * S, rRing: 0.030 * S },
        { boneIdx: 2, zOff: -0.06 * S, rRing: 0.027 * S }
    ];
    for (const [idx, rs] of ringSpecs.entries()) {
        const ringGeo = makeLatheProfile([
            [0, -0.024 * S], [rs.rRing, -0.022 * S], [rs.rRing * 1.06, 0], [rs.rRing, 0.022 * S], [0, 0.024 * S]
        ], 12);
        const ringMesh = makeMesh(`cheetah_tail_ring_${idx + 1}`, ringGeo, matSpot);
        ringMesh.rotation.set(Math.PI * 0.5, 0, 0);
        ringMesh.position.set(0, -0.01 * S, rs.zOff);
        tailRes.bones[Math.min(rs.boneIdx, tailRes.bones.length - 1)].add(ringMesh);
        ringGeo.dispose();
    }

    const tailTipGeo = makeSmoothBlob(0.030 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.92, scaleY: 0.96, scaleZ: 1.85, seed: 73 });
    const tailTip = markNamedPart(makeMesh('cheetah_tail_tip', tailTipGeo, matBelly));
    tailTip.position.set(0, 0.012 * S, -0.036 * S);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    if (gearTier >= 1) {
        const collarInfo = neckRes.evalNeckAt(0.24, 0);
        const rCollar = collarInfo.radius + 0.010 * S;
        const collarPts = [];
        for (let i = 0; i <= 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            collarPts.push([Math.sin(ang) * rCollar, 0, Math.cos(ang) * rCollar * 1.08]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 16, 8, { profile: 'strap', aspect: 0.65, closed: true });
        const collarMesh = markNamedPart(makeMesh('tracker_collar', collarGeo, matLeather));
        collarMesh.position.set(...collarInfo.localPos);
        collarInfo.bone.add(collarMesh);
        collarGeo.dispose();

        const buckleGeo = makeRoundedBox(0.022 * S, 0.030 * S, 0.028 * S, 0.005 * S, 1, 2.4);
        const buckle = makeMesh('tracker_collar_buckle_l', buckleGeo, matMetal);
        buckle.position.set(collarInfo.localPos[0] + rCollar + 0.006 * S, collarInfo.localPos[1], collarInfo.localPos[2] + 0.01 * S);
        collarInfo.bone.add(buckle);
        buckleGeo.dispose();

        const podGeo = makeRoundedBox(0.028 * S, 0.044 * S, 0.056 * S, 0.008 * S, 2, 2.4);
        const pod = markNamedPart(makeMesh('tracker_gps_pod_r', podGeo, matMetal));
        pod.position.set(collarInfo.localPos[0] - rCollar - 0.008 * S, collarInfo.localPos[1], collarInfo.localPos[2]);
        collarInfo.bone.add(pod);
        podGeo.dispose();

        const ledGeo = makeRoundedBox(0.012 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4);
        const led = makeMesh('tracker_status_led', ledGeo, matGlow);
        led.position.set(collarInfo.localPos[0] - rCollar - 0.020 * S, collarInfo.localPos[1] + 0.006 * S, collarInfo.localPos[2] + 0.010 * S);
        collarInfo.bone.add(led);
        ledGeo.dispose();

        const antPts = [
            [collarInfo.localPos[0] - rCollar - 0.006 * S, collarInfo.localPos[1] + 0.014 * S, collarInfo.localPos[2] - 0.012 * S],
            [collarInfo.localPos[0] - rCollar - 0.024 * S, collarInfo.localPos[1] + 0.088 * S, collarInfo.localPos[2] - 0.042 * S]
        ];
        const antGeo = makeTaperedTube(antPts, [0.0045 * S, 0.0025 * S], 6, 6);
        collarInfo.bone.add(makeMesh('tracker_antenna_r', antGeo, matClaw));
        antGeo.dispose();
    }

    if (gearTier >= 2) {
        for (const [idx, u] of [0.18, 0.38, 0.58, 0.78].entries()) {
            const info = neckRes.evalNeckAt(u, 0.006 * S);
            const tuftGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 0.65, scaleY: 1.15, scaleZ: 1.35, seed: 81 + idx * 7 });
            const tuft = makeMesh(`cheetah_nape_ruff_${idx + 1}`, tuftGeo, matSpot);
            tuft.position.set(...info.localPos);
            tuft.rotation.set(0.32 + (rand() - 0.5) * 0.08, 0, (rand() - 0.5) * 0.10);
            info.bone.add(tuft);
            tuftGeo.dispose();
        }

        const harnessGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.10 * S, L.saddleZ + 0.14 * S, {
            thickness: 0.014 * S, clearance: 0.006 * S, spanAngleDeg: 108
        });
        bodyPivot.add(markNamedPart(makeMesh('stalker_harness_band', harnessGeo, matLeather)));
        harnessGeo.dispose();

        const pouchFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.02 * S, Math.PI * 0.42, 0.016 * S);
        const pouchGeo = makeRoundedBox(0.046 * S, 0.095 * S, 0.125 * S, 0.012 * S, 2, 2.3);
        const pouch = markNamedPart(makeMesh('stalker_flank_pouch_l', pouchGeo, matLeather));
        pouch.position.set(...pouchFrame.pos);
        pouch.rotation.set(...pouchFrame.rotLongitudinal);
        bodyPivot.add(pouch);
        pouchGeo.dispose();

        const claspGeo = makeRoundedBox(0.014 * S, 0.024 * S, 0.032 * S, 0.004 * S, 1, 2.3);
        const clasp = makeMesh('stalker_pouch_clasp_l', claspGeo, matMetal);
        const claspFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.02 * S, Math.PI * 0.42, 0.038 * S);
        clasp.position.set(...claspFrame.pos);
        clasp.rotation.set(...claspFrame.rotLongitudinal);
        bodyPivot.add(clasp);
        claspGeo.dispose();
    }

    if (gearTier >= 3) {
        const circletGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.24, tEnd: 0.54, clearance: 0.009 * S, spanAngleDeg: 66, thickness: 0.010 * S, crestHeight: 0.008 * S
        });
        headOffset.add(markNamedPart(makeMesh('sovereign_brow_circlet', circletGeo, matMetal)));
        circletGeo.dispose();

        const gemPt = evalCreatureHeadPoint(headSpec, 0.39, 0, 0.026 * S);
        const gemGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.018 * S, 0.008 * S, 1, 2.5);
        const browGem = markNamedPart(makeMesh('sovereign_brow_gem', gemGeo, matGlow));
        browGem.position.set(...gemPt);
        headOffset.add(browGem);
        gemGeo.dispose();

        for (const item of builtLegs) {
            const cuffGeo = makeConformedLimbCuff(item.leg, {
                segment: 'lower', yStartFrac: 0.66, yEndFrac: 0.88,
                clearance: 0.010 * S, flareTop: 0.004 * S, flareBot: 0.004 * S, radialSeg: 12
            });
            item.leg.lowerAttachFrame.add(makeMesh(`sovereign_anklet_${item.prefix}${item.side}`, cuffGeo, matMetal));
            cuffGeo.dispose();
        }
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.026 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.56, L.headLen * 0.16], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawHost) ? faceRes.jawHost : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.03 * S, L.headLen * 0.82];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('collar_tag', neckRes.bones[0], [0, -0.06 * S, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_cheetah_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_cheetah_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    const avgLegLen = (legDrops.front + legDrops.rear) * 0.5;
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
            frontLegLength: Number(legDrops.front.toFixed(4)),
            rearLegLength: Number(legDrops.rear.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number(hockHeightVal.toFixed(4))
        }
    });
}