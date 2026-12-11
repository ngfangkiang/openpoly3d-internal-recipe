// Asset: pack_mule | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Sturdy frontier pack mule with articulated long ears, roached mane, equine tack & tiered cargo rig.

export const meta = {
    id: 'pack_mule',
    name: 'Frontier Pack Mule',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.12, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'cargo_carrier', 'equippable_sockets'],
    sceneTags: ['mount', 'mule', 'pack_animal', 'frontier', 'quadruped', 'expedition'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'chestnut_bay', options: ['chestnut_bay', 'dun_buckskin', 'slate_grey'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.38, min: 1.24, max: 1.54, step: 0.06 },
        earLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        packTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Expedition Pack Mule',
            values: { colorway: 'chestnut_bay', accentColor: '', bodyLength: 1.38, earLength: 1.0, packTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Farm Mule',
            values: { colorway: 'dun_buckskin', accentColor: '', bodyLength: 1.24, earLength: 0.85, packTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Prospector Mule',
            values: { colorway: 'chestnut_bay', accentColor: '#FF9E2C', bodyLength: 1.54, earLength: 1.2, packTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Trail Mule',
            values: { colorway: 'slate_grey', accentColor: '#FF9E2C', bodyLength: 1.40, earLength: 1.05, packTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Saddled Trail Mule',
            values: { colorway: 'dun_buckskin', accentColor: '#2F6FD6', bodyLength: 1.44, earLength: 1.15, packTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['frontier_prospector', 'camping_lantern', 'wooden_supply_crate', 'western_hitching_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        makeStrutBetween, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        createCreatureTorsoSpec, blendSeamNormals, evalCreatureHeadPoint, makeCreatureHeadLoft,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail,
        makeConformedSaddlePad, buildSaddleBedroll, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['chestnut_bay', 'dun_buckskin', 'slate_grey'], 'chestnut_bay');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.24, 1.54, 1.38);
    const earLength = clamp(options.earLength, 0.8, 1.25, 1.0);
    const packTier = clampInt(options.packTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, earLength, packTier, nightMode, scale: S });

    const PALETTES = {
        chestnut_bay: {
            coat: '#7E5234', belly: '#D9C3A3', mane: '#2D2018',
            blanket: '#B8423A', leather: '#5A3A22', wood: '#9C6B3F',
            brass: '#D4A24C', glow: '#FF9E2C'
        },
        dun_buckskin: {
            coat: '#B69362', belly: '#E8D9BE', mane: '#3B2B1E',
            blanket: '#2F6FD6', leather: '#633F24', wood: '#8F6239',
            brass: '#D9AA52', glow: '#FFAE38'
        },
        slate_grey: {
            coat: '#6B727D', belly: '#CFD4DC', mane: '#282C33',
            blanket: '#3B8C5A', leather: '#473123', wood: '#7A5434',
            brass: '#C99B49', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.chestnut_bay;
    const glowHex = resolveHex(accentColor, pal.glow);
    const blanketHex = resolveHex(accentColor, pal.blanket);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.30 * S,
        chestRy: 0.33 * S,
        hipY: 0.80 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.01 * S,
        headLen: 0.46 * S,
        headPitch: 0.82,
        neckH: 0.48 * S,
        neckFwd: 0.32 * S,
        earLen: 0.25 * earLength * S,
        packTier
    });

    const matCoat = makeMat('mat_mule_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_mule_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.68, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matMane = makeMat('mat_mule_mane', 'cloth_accent', {
        color: pal.mane, roughness: 0.84, metalness: 0.02, aoMode: 'warm'
    });
    const matBlanket = makeMat('mat_mule_blanket', 'cloth_accent', {
        color: blanketHex, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_mule_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', aoMode: 'warm'
    });
    const matWood = makeMat('mat_mule_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_mule_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_mule_lantern_glass', 'glass_clear', {
        color: '#DDEFF8', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_mule_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPannierDecal = makeCanvasDecal('mat_mule_pannier_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.46, w * 0.22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MULE', w * 0.5, h * 0.46, w * 0.42);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillStyle = '#FFF6E5';
        ctx.fillText('TRAIL CO.', w * 0.5, h * 0.80, w * 0.68);
    }, { size: 256, roughness: 0.68, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.chestnut_bay;
        const gHex = rHex(applied.accentColor, p.glow);
        const bHex = rHex(applied.accentColor, p.blanket);
        if (matByName.mat_mule_coat) matByName.mat_mule_coat.color.set(p.coat);
        if (matByName.mat_mule_belly) matByName.mat_mule_belly.color.set(p.belly);
        if (matByName.mat_mule_mane) matByName.mat_mule_mane.color.set(p.mane);
        if (matByName.mat_mule_blanket) matByName.mat_mule_blanket.color.set(bHex);
        if (matByName.mat_mule_leather) matByName.mat_mule_leather.color.set(p.leather);
        if (matByName.mat_mule_wood) matByName.mat_mule_wood.color.set(p.wood);
        if (matByName.mat_mule_brass) matByName.mat_mule_brass.color.set(p.brass);
        if (matByName.mat_mule_lantern_core) {
            matByName.mat_mule_lantern_core.color.set(gHex);
            setDayEmissive(matByName.mat_mule_lantern_core, gHex, 0.18);
            setNightEmissive(matByName.mat_mule_lantern_core, gHex, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.90, 0.96, 0.03 * S, {
        proportionMode: 'chibi_steed', dorsalRidge: 0.03, sternalKeel: 0.10, bellyFlat: 0.08
    });
    const torsoMesh = markNamedPart(makeMesh('mule_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const bellyPatch = makeMesh(
        'mule_belly_patch',
        makeCurvedPatch(sMid.rx * 1.12, L.halfL * 1.24, 0.014 * S, 1.45, 0.16, { segX: 6, segY: 3, oval: 0.86 }),
        matBelly
    );
    bellyPatch.position.set(0, sMid.botY + 0.010 * S, 0);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);

    const stripePts = [];
    for (let i = 0; i < 6; i++) {
        const z = -L.halfL * 0.70 + (i / 5) * (L.halfL * 1.40);
        stripePts.push(torsoSpec.evalSurfaceAt(z, 0, -0.004 * S));
    }
    const dorsalStripe = makeMesh(
        'mule_dorsal_stripe',
        makeTaperedTube(stripePts, [0.014 * S, 0.020 * S, 0.016 * S], 10, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] }),
        matMane
    );
    bodyPivot.add(dorsalStripe);

    for (const [tag, zPos] of [['shoulder', L.frontZ], ['haunch', L.rearZ]]) {
        const sZone = torsoSpec.evalAtZ(zPos);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pad = makeMesh(
                `mule_${tag}_${side}`,
                makeSmoothBlob(0.145 * S, { wSeg: 10, hSeg: 8, scaleX: 0.50, scaleY: 1.05, scaleZ: 0.94, seed: sgn > 0 ? 11 : 17 }),
                matCoat
            );
            pad.position.set(sgn * (sZone.rx * 0.76), sZone.cy - sZone.ry * 0.06, zPos);
            bodyPivot.add(pad);
            blendSeamNormals(pad, null, torsoMesh, null, 0.09 * S);
        }
    }

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: 0.21 * S,
        craniumH: 0.225 * S,
        snoutW: 0.118 * S,
        snoutH: 0.122 * S,
        snoutDrop: 0.032 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'mule_neck', zNeck: L.halfL * 0.82,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.155 * S, rMid: 0.125 * S, rTip: 0.092 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (let i = 0; i < 6; i++) {
        const u = 0.14 + i * 0.13;
        const info = neckRes.evalNeckAt(u, 0.008 * S);
        const tuft = makeMesh(
            `mule_mane_tuft_${i}`,
            makeRoundedBox(0.036 * S, 0.058 * S, 0.062 * S, 0.012 * S, 1, 2.3),
            matMane
        );
        tuft.position.set(...info.localPos);
        tuft.rotation.set(-0.35 + (rand() - 0.5) * 0.12, 0, (rand() - 0.5) * 0.08);
        info.bone.add(tuft);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('mule_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matCoat, trim: matMane, nostril: matMane },
        { faceHost: headOffset, archetypeRole: 'equine_horse', pupilShape: 'horizontal', hasArticulatedJaw: false }
    );

    const muzzlePatch = makeMesh(
        'mule_mealy_muzzle',
        makeSmoothBlob(0.062 * S, { wSeg: 10, hSeg: 8, scaleX: 0.96, scaleY: 0.80, scaleZ: 1.06, seed: 31 }),
        matBelly
    );
    muzzlePatch.position.set(0, -0.026 * S, L.headLen * 0.70);
    headOffset.add(muzzlePatch);

    const forelock = makeMesh(
        'mule_forelock',
        makeTaperedTube([[0, 0.095 * S, 0.04 * S], [0, 0.075 * S, 0.13 * S], [0, 0.038 * S, 0.18 * S]], [0.028 * S, 0.022 * S, 0.008 * S], 6, 6, { profile: 'ribbon', aspect: 0.65, normalHint: [0, 1, 0] }),
        matMane
    );
    headOffset.add(forelock);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalCreatureHeadPoint(headSpec, 0.16, sgn * 34, -0.012 * S);
        const earPivot = markNamedPart(mountPivotAtLocal(`ear_${side}_pivot`, headOffset, earBase, {
            role: 'ear_flick', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: [-18, 18] }
        }));
        const earOff = makeOffsetGroup(earPivot, `ear_${side}_offset`, {
            rot: [-L.headPitch * 0.78, sgn * 0.16, sgn * 0.22]
        });
        const earOuter = makeMesh(
            `mule_ear_outer_${side}`,
            makeTaperedTube(
                [[0, -0.014 * S, 0], [0, L.earLen * 0.48, 0.008 * S], [0, L.earLen, -0.012 * S]],
                [0.034 * S, 0.042 * S, 0.013 * S], 8, 8, { profile: 'd_trim', aspect: 0.56, normalHint: [0, 0, 1] }
            ),
            matCoat
        );
        earOff.add(earOuter);

        const earInner = makeMesh(
            `mule_ear_inner_${side}`,
            makeTaperedTube(
                [[0, 0.018 * S, 0.010 * S], [0, L.earLen * 0.48, 0.018 * S], [0, L.earLen * 0.84, 0.003 * S]],
                [0.018 * S, 0.024 * S, 0.008 * S], 6, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1] }
            ),
            matBelly
        );
        earOff.add(earInner);

        const earTip = makeMesh(
            `mule_ear_tip_${side}`,
            makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.7 }),
            matMane
        );
        earTip.position.set(0, L.earLen * 0.94, -0.010 * S);
        earOff.add(earTip);
    }

    const noseZ = L.headLen * 0.62;
    const nosePts = [];
    for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        nosePts.push([Math.sin(a) * 0.072 * S, -0.018 * S + Math.cos(a) * 0.068 * S, noseZ]);
    }
    headOffset.add(makeMesh('mule_halter_noseband', makeTaperedTube(nosePts, 0.010 * S, 12, 6, { closed: true, profile: 'strap', aspect: 0.55 }), matLeather));

    const crownPts = [];
    for (let i = 0; i < 8; i++) {
        const a = -Math.PI * 0.65 + (i / 7) * Math.PI * 1.30;
        crownPts.push([Math.sin(a) * 0.112 * S, 0.018 * S + Math.cos(a) * 0.105 * S, L.headLen * 0.16]);
    }
    headOffset.add(makeMesh('mule_halter_crown', makeTaperedTube(crownPts, 0.010 * S, 10, 6, { profile: 'strap', aspect: 0.55 }), matLeather));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        headOffset.add(makeStrutBetween(
            `mule_halter_cheek_${side}`,
            [sgn * 0.070 * S, -0.018 * S, noseZ],
            [sgn * 0.106 * S, 0.020 * S, L.headLen * 0.16],
            0.009 * S, matLeather, { embed: 0.008 * S, radialSeg: 6 }
        ));
        const bitRing = makeMesh(
            `mule_bit_ring_${side}`,
            makeLatheProfile([[0, -0.006 * S], [0.020 * S, -0.006 * S], [0.020 * S, 0.006 * S], [0, 0.006 * S]], 10),
            matBrass
        );
        bitRing.position.set(sgn * 0.074 * S, -0.036 * S, noseZ + 0.012 * S);
        bitRing.rotation.z = Math.PI * 0.5;
        headOffset.add(bitRing);
    }

    if (L.packTier >= 3) {
        const browPt = evalCreatureHeadPoint(headSpec, 0.34, 0, 0.006 * S);
        const medallion = makeMesh(
            'mule_brow_medallion',
            makeLatheProfile([[0, -0.006 * S], [0.026 * S, -0.005 * S], [0.022 * S, 0.008 * S], [0, 0.012 * S]], 10),
            matBrass
        );
        medallion.position.set(...browPt);
        medallion.rotation.x = 0.25;
        headOffset.add(medallion);
    }

    const deg = Math.PI / 180;
    let frontLegLen = L.hipY - 0.06 * S;
    let rearLegLen = L.hipY - 0.06 * S;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -10 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: 0.105 * S,
                rJoint: 0.068 * S,
                rEnd: 0.052 * S,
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

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', { primary: matCoat, claw: matMane }, { scale: S });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S, style: 'terrestrial', name: 'mule_tail',
        points: [[0, 0, 0], [0, -0.16 * S, -0.14 * S], [0, -0.40 * S, -0.17 * S]],
        radii: [0.036 * S, 0.026 * S, 0.018 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailTuft = makeMesh(
        'mule_tail_tuft',
        makeLatheProfile([
            [0, -0.14 * S], [0.024 * S, -0.11 * S], [0.044 * S, -0.05 * S], [0.022 * S, 0.02 * S], [0, 0.03 * S]
        ], 8),
        matMane
    );
    tailTuft.position.set(0, -0.01 * S, 0);
    tailRes.tipBone.add(tailTuft);

    if (L.packTier >= 1) {
        bodyPivot.add(markNamedPart(makeMesh(
            'mule_saddle_blanket',
            makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.25 * S, L.saddleZ + 0.25 * S, {
                thickness: 0.016 * S, clearance: 0.006 * S, spanAngleDeg: 145
            }),
            matBlanket
        )));
        bodyPivot.add(markNamedPart(makeMesh(
            'mule_pack_saddle',
            makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.20 * S, {
                thickness: 0.022 * S, clearance: 0.024 * S, spanAngleDeg: 112
            }),
            matLeather
        )));

        for (const [archTag, zArch] of [['front', L.saddleZ + 0.18 * S], ['rear', L.saddleZ - 0.18 * S]]) {
            const pL = torsoSpec.evalSurfaceAt(zArch, 0.72, 0.038 * S);
            const pR = torsoSpec.evalSurfaceAt(zArch, -0.72, 0.038 * S);
            const pTopL = torsoSpec.evalSurfaceAt(zArch, 0.18, 0.088 * S);
            const pTopR = torsoSpec.evalSurfaceAt(zArch, -0.18, 0.088 * S);
            bodyPivot.add(makeStrutBetween(`sawbuck_${archTag}_l`, pL, pTopR, 0.017 * S, matWood, { embed: 0.012 * S, radialSeg: 8 }));
            bodyPivot.add(makeStrutBetween(`sawbuck_${archTag}_r`, pR, pTopL, 0.017 * S, matWood, { embed: 0.012 * S, radialSeg: 8 }));
            const rivet = makeMesh(`sawbuck_rivet_${archTag}`, makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6 }), matBrass);
            rivet.position.set(0, (pTopL[1] + pTopR[1]) * 0.5 - 0.018 * S, zArch);
            bodyPivot.add(rivet);
        }

        const girthPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            girthPts.push(torsoSpec.evalSurfaceAt(L.saddleZ + 0.07 * S, a, 0.018 * S));
        }
        bodyPivot.add(makeMesh('mule_girth_strap', makeTaperedTube(girthPts, 0.016 * S, 16, 6, { closed: true, profile: 'strap', aspect: 0.45 }), matLeather));

        const breastPts = [];
        for (let i = 0; i < 9; i++) {
            const t = i / 8;
            const ang = -1.25 + t * 2.50;
            const z = L.saddleZ + 0.14 * S + Math.cos(ang) * (L.halfL * 0.64);
            breastPts.push(torsoSpec.evalSurfaceAt(Math.min(z, L.halfL * 0.84), ang, 0.016 * S));
        }
        bodyPivot.add(makeMesh('mule_breast_collar', makeTaperedTube(breastPts, 0.015 * S, 12, 6, { profile: 'strap', aspect: 0.45 }), matLeather));
    }

    if (L.packTier >= 2) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const frame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.02 * S, sgn * 1.36, 0.056 * S);
            const bagGrp = makeGroup(`pannier_${side}_group`);
            bagGrp.position.set(...frame.pos);
            bagGrp.rotation.set(0, 0, -sgn * 0.22);

            const bagBody = markNamedPart(makeMesh(
                `mule_pannier_${side}`,
                makeRoundedBox(0.14 * S, 0.26 * S, 0.34 * S, 0.028 * S, 2, 2.35),
                matLeather
            ));
            bagGrp.add(bagBody);

            const bagFlap = makeMesh(
                `mule_pannier_flap_${side}`,
                makeRoundedBox(0.156 * S, 0.095 * S, 0.352 * S, 0.022 * S, 2, 2.3),
                matLeather
            );
            bagFlap.position.set(sgn * 0.008 * S, 0.088 * S, 0);
            bagGrp.add(bagFlap);

            for (const zOff of [-0.10 * S, 0.10 * S]) {
                const strap = makeMesh(`pannier_strap_${side}_${zOff > 0 ? 'f' : 'r'}`, makeRoundedBox(0.016 * S, 0.16 * S, 0.026 * S, 0.005 * S, 1, 2.2), matWood);
                strap.position.set(sgn * 0.076 * S, -0.01 * S, zOff);
                bagGrp.add(strap);

                const buckle = makeMesh(`pannier_buckle_${side}_${zOff > 0 ? 'f' : 'r'}`, makeRoundedBox(0.020 * S, 0.032 * S, 0.034 * S, 0.005 * S, 1, 2.2), matBrass);
                buckle.position.set(sgn * 0.082 * S, -0.025 * S, zOff);
                bagGrp.add(buckle);
            }

            if (side === 'l') {
                mountSurfaceDecal('mule_pannier_badge_l', bagBody, matPannierDecal, [0.16 * S, 0.12 * S], {
                    face: '+x', surfaceOffset: 0.005 * S, offsetUV: [0, -0.04 * S], conformToSurface: 'auto', parent: bagGrp
                });
            }
            bodyPivot.add(bagGrp);
        }

        buildSaddleBedroll('mule_bedroll_r', torsoSpec, { cloth: matBlanket, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.27 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const lFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ + 0.18 * S, 1.18, 0.068 * S);
        const lanternGrp = makeGroup('mule_trail_lantern');
        lanternGrp.position.set(...lFrame.pos);

        lanternGrp.add(makeStrutBetween('lantern_hook', [-0.055 * S, 0.035 * S, 0], [0.010 * S, 0.025 * S, 0], 0.007 * S, matBrass, { embed: 0.010 * S, radialSeg: 6 }));
        const lCap = makeMesh('lantern_cap', makeLatheProfile([[0, 0], [0.046 * S, 0], [0.034 * S, 0.026 * S], [0.014 * S, 0.042 * S], [0, 0.044 * S]], 10), matBrass);
        lCap.position.set(0.010 * S, -0.022 * S, 0);
        lanternGrp.add(lCap);

        const lBase = makeMesh('lantern_base', makeLatheProfile([[0, -0.026 * S], [0.044 * S, -0.026 * S], [0.048 * S, 0], [0, 0]], 10), matBrass);
        lBase.position.set(0.010 * S, -0.118 * S, 0);
        lanternGrp.add(lBase);

        const lGlass = makeMesh('lantern_glass', makeLatheProfile([[0, 0], [0.038 * S, 0], [0.042 * S, 0.048 * S], [0.036 * S, 0.096 * S], [0, 0.096 * S]], 10), matGlass, false);
        lGlass.position.set(0.010 * S, -0.118 * S, 0);
        lanternGrp.add(lGlass);

        const lCore = makeMesh('lantern_flame_core', makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85 }), matGlow, false);
        lCore.position.set(0.010 * S, -0.072 * S, 0);
        lanternGrp.add(lCore);
        bodyPivot.add(lanternGrp);
    }

    if (L.packTier >= 3) {
        const ropeFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.25 * S, 1.24, 0.045 * S);
        const ropePts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ropePts.push([0, Math.cos(a) * 0.095 * S, Math.sin(a) * 0.095 * S]);
        }
        const ropeCoil = makeMesh('mule_rope_coil_l', makeTaperedTube(ropePts, 0.020 * S, 14, 6, { closed: true }), matBelly);
        ropeCoil.position.set(...ropeFrame.pos);
        ropeCoil.rotation.set(0, 0, -0.25);
        bodyPivot.add(ropeCoil);

        const canteen = makeMesh(
            'mule_canteen_l',
            makeLatheProfile([[0, -0.028 * S], [0.068 * S, -0.028 * S], [0.074 * S, 0], [0.068 * S, 0.028 * S], [0, 0.028 * S]], 12),
            matBrass
        );
        canteen.position.set(ropeFrame.pos[0] + 0.048 * S, ropeFrame.pos[1] - 0.02 * S, ropeFrame.pos[2] + 0.05 * S);
        canteen.rotation.z = Math.PI * 0.5 - 0.22;
        bodyPivot.add(canteen);

        const crateFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ + 0.02 * S, -1.36, 0.14 * S);
        const supplyCrate = makeMesh('mule_side_crate_r', makeRoundedBox(0.11 * S, 0.16 * S, 0.22 * S, 0.014 * S, 1, 2.2), matWood);
        supplyCrate.position.set(crateFrame.pos[0] - 0.02 * S, crateFrame.pos[1] + 0.08 * S, crateFrame.pos[2]);
        supplyCrate.rotation.set(0, 0, 0.20);
        bodyPivot.add(supplyCrate);
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (L.packTier >= 1 ? 0.048 : 0.022) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(
            `stirrup_${side}_pivot`,
            bodyPivot,
            [sgn * (sMid.rx + 0.022 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.08 * S],
            { role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] } }
        );
        const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.014 * S, 0.28 * S, 0.028 * S, 0.004 * S, 1, 2.2), matLeather);
        strap.position.set(0, -0.14 * S, 0);
        stPivot.add(strap);

        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.028 * S, 0.075 * S, 0.082 * S, 0.010 * S, 1, 2.4), L.packTier >= 1 ? matWood : matBrass);
        iron.position.set(0, -0.30 * S, 0);
        stPivot.add(iron);

        addSocket(`stirrup_${side}`, stPivot, [0, -0.33 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.074 * S, -0.036 * S, noseZ + 0.012 * S], [0, 0, 0], { accepts: ['reins_anchor'] });

        const bagPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.02 * S, sgn * 1.36, 0.06 * S);
        addSocket(`saddlebag_${side}`, bodyPivot, bagPt, [0, sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, 0], { accepts: ['backpack', 'prop_small'] });
    }

    addSocket('head_top', headOffset, [0, 0.13 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.055 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_mule_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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
            hockHeight: Number((rearLegLen * 0.28).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.33 * S).toFixed(4))
        }
    });
}