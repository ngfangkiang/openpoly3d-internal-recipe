// Asset: donkey | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_mount) | Rig: quadruped_creature
// Vinyl-chibi pack donkey with long erect ears, dorsal stripe, tufted tail, saddle tack & asymmetric wicker panniers

export const meta = {
    id: 'donkey',
    name: 'Pack Donkey',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'pack_carrier'],
    sceneTags: ['mount', 'donkey', 'burro', 'pack_animal', 'farm', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ash_burro', options: ['ash_burro', 'chestnut_mule', 'ivory_donkey'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.28, min: 1.14, max: 1.42, step: 0.06 },
        earScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        packTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Village Pack Donkey', values: { colorway: 'ash_burro', accentColor: '', bodyLength: 1.28, earScale: 1.0, packTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Young Burro', values: { colorway: 'ash_burro', accentColor: '', bodyLength: 1.14, earScale: 0.9, packTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Expedition Caravan Mule', values: { colorway: 'chestnut_mule', accentColor: '', bodyLength: 1.42, earScale: 1.2, packTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Lantern Trail Donkey', values: { colorway: 'chestnut_mule', accentColor: '#FF9E2C', bodyLength: 1.30, earScale: 1.05, packTier: 3, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Saddled Ivory Donkey', values: { colorway: 'ivory_donkey', accentColor: '#3B8C5A', bodyLength: 1.34, earScale: 1.15, packTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wooden_farm_cart', 'hay_bale_stack', 'village_trader', 'wooden_watering_trough'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset, makeOffsetGroup, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, blendSeamNormals,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeCurvedPatch, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ash_burro', 'chestnut_mule', 'ivory_donkey'], 'ash_burro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.14, 1.42, 1.28);
    const earScale = clamp(options.earScale, 0.85, 1.25, 1.0);
    const packTier = clampInt(options.packTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, earScale, packTier, nightMode, scale: S });

    const PALETTES = {
        ash_burro: {
            coat: '#86837D', coatLight: '#DED5C6', stripe: '#3B3835', mane: '#2E2B28',
            blanket: '#C93B4B', leather: '#6A4126', wicker: '#B68952', brass: '#D4A24C', glow: '#FF9E2C'
        },
        chestnut_mule: {
            coat: '#8A5638', coatLight: '#E5CFAF', stripe: '#3A2318', mane: '#261811',
            blanket: '#2F6FD6', leather: '#52321D', wicker: '#A67A44', brass: '#D9AA4E', glow: '#FF9E2C'
        },
        ivory_donkey: {
            coat: '#DDD5C7', coatLight: '#F6EFE3', stripe: '#6E655A', mane: '#544B41',
            blanket: '#3B8C5A', leather: '#744A2B', wicker: '#C29A63', brass: '#D4A24C', glow: '#FFD166'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ash_burro;
    const glowHex = resolveHex(accentColor, pal.glow);
    const blanketHex = accentColor ? resolveHex(accentColor, pal.blanket) : pal.blanket;

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.265 * S,
        chestRy: 0.295 * S,
        hipY: 0.74 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.01 * S,
        headLen: 0.43 * S,
        neckH: 0.44 * S,
        neckFwd: 0.29 * S,
        headPitch: 0.80,
        earLen: 0.27 * S * earScale
    });

    const matCoat = makeMat('mat_donkey_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matCoatLight = makeMat('mat_donkey_light', 'organic_skin', {
        color: pal.coatLight, roughness: 0.64, metalness: 0.02, aoMode: 'warm'
    });
    const matStripe = makeMat('mat_donkey_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.76, metalness: 0.02
    });
    const matMane = makeMat('mat_donkey_mane', 'cloth_accent', {
        color: pal.mane, roughness: 0.84, metalness: 0.01
    });
    const matBlanket = makeMat('mat_donkey_blanket', 'cloth_accent', {
        color: blanketHex, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_donkey_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matWicker = makeMat('mat_donkey_wicker', 'wood_natural', {
        color: pal.wicker, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
    });
    const matWood = makeMat('mat_donkey_wood', 'wood_natural', {
        color: '#8C5E36', roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matBrass = makeMat('mat_donkey_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_donkey_iron', 'metal_hardware', {
        color: '#3E444D', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matLanternGlow = makeMat('mat_donkey_lantern', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matCarrot = makeMat('mat_donkey_carrot', 'primary_surface', {
        color: '#E0722B', roughness: 0.54, metalness: 0.02
    });
    const matLeaf = makeMat('mat_donkey_leaf', 'cloth_accent', {
        color: '#4B9642', roughness: 0.72, metalness: 0.01
    });

    const matPannierBadge = makeCanvasDecal('mat_donkey_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F3E5C8';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6A4126';
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.35, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#5A3A22';
        ctx.font = `bold ${Math.round(w * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MULE', w * 0.5, h * 0.44, w * 0.58);
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.fillStyle = '#9C6B3F';
        ctx.fillText('POST', w * 0.5, h * 0.64, w * 0.52);
    }, { size: 256, clipCircle: true, roughness: 0.72 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ash_burro;
        const g = rHex(applied.accentColor, p.glow);
        const b = applied.accentColor ? rHex(applied.accentColor, p.blanket) : p.blanket;
        if (matByName.mat_donkey_coat) matByName.mat_donkey_coat.color.set(p.coat);
        if (matByName.mat_donkey_light) matByName.mat_donkey_light.color.set(p.coatLight);
        if (matByName.mat_donkey_stripe) matByName.mat_donkey_stripe.color.set(p.stripe);
        if (matByName.mat_donkey_mane) matByName.mat_donkey_mane.color.set(p.mane);
        if (matByName.mat_donkey_blanket) matByName.mat_donkey_blanket.color.set(b);
        if (matByName.mat_donkey_leather) matByName.mat_donkey_leather.color.set(p.leather);
        if (matByName.mat_donkey_wicker) matByName.mat_donkey_wicker.color.set(p.wicker);
        if (matByName.mat_donkey_brass) matByName.mat_donkey_brass.color.set(p.brass);
        if (matByName.mat_donkey_lantern) {
            matByName.mat_donkey_lantern.color.set(g);
            setDayEmissive(matByName.mat_donkey_lantern, g, 0.18);
            setNightEmissive(matByName.mat_donkey_lantern, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.94, 0.96, 0.025 * S, {
        proportionMode: 'chibi_steed', dorsalRidge: 0.03, sternalKeel: 0.08, bellyFlat: 0.05
    });
    const torsoMesh = markNamedPart(makeMesh('donkey_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.145 * S, { wSeg: 10, hSeg: 8, scaleX: 0.62, scaleY: 1.08, scaleZ: 1.05, amp: 0.02 });
        const scap = makeMesh(`donkey_scapula_${side}`, scapGeo, matCoat);
        scap.position.set(sgn * (sFront.rx * 0.72), sFront.cy - sFront.ry * 0.10, L.frontZ + 0.02 * S);
        bodyPivot.add(scap);
        scap.updateMatrix();
        torsoMesh.updateMatrix();
        blendSeamNormals(scap, scap.matrix, torsoMesh, torsoMesh.matrix, 0.08 * S);

        const haunchGeo = makeSmoothBlob(0.165 * S, { wSeg: 10, hSeg: 8, scaleX: 0.68, scaleY: 1.08, scaleZ: 1.12, amp: 0.02 });
        const haunch = makeMesh(`donkey_haunch_${side}`, haunchGeo, matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.70), sRear.cy - sRear.ry * 0.08, L.rearZ - 0.02 * S);
        bodyPivot.add(haunch);
        haunch.updateMatrix();
        blendSeamNormals(haunch, haunch.matrix, torsoMesh, torsoMesh.matrix, 0.08 * S);
    }

    const bellyPatchGeo = makeCurvedPatch(sMid.rx * 1.18, L.halfL * 1.28, 0.012 * S, 2.4 / S, 0.35 / S, { segX: 6, segY: 3, oval: 0.65 });
    const bellyPatch = makeMesh('donkey_belly_patch', bellyPatchGeo, matCoatLight);
    bellyPatch.position.set(0, sMid.botY + 0.012 * S, 0);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);

    const dorsalStripeGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.76, L.halfL * 0.74, {
        segZ: 10, segA: 6, spanAngleDeg: 14, thickness: 0.005 * S, clearance: 0.002 * S
    });
    bodyPivot.add(makeMesh('donkey_dorsal_stripe', dorsalStripeGeo, matStripe));

    const shoulderCrossGeo = makeConformedSaddlePad(torsoSpec, L.frontZ - 0.032 * S, L.frontZ + 0.032 * S, {
        segZ: 3, segA: 12, spanAngleDeg: 112, thickness: 0.005 * S, clearance: 0.0025 * S
    });
    bodyPivot.add(makeMesh('donkey_shoulder_cross', shoulderCrossGeo, matStripe));

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: 0.195 * S,
        craniumH: 0.215 * S,
        snoutW: 0.112 * S,
        snoutH: 0.118 * S,
        snoutDrop: 0.032 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'donkey_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.15 * S, rMid: 0.125 * S, rTip: 0.095 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (let i = 0; i < 6; i++) {
        const u = 0.14 + (i / 5) * 0.72;
        const nInfo = neckRes.evalNeckAt(u, 0.008 * S);
        const tuftH = (0.068 - Math.abs(u - 0.45) * 0.025) * S;
        const tuftGeo = makeRoundedBox(0.032 * S, tuftH, 0.062 * S, 0.012 * S, 1, 2.3, 0.62);
        const tuft = makeMesh(`donkey_mane_tuft_${i + 1}`, tuftGeo, matMane);
        tuft.position.set(nInfo.localPos[0], nInfo.localPos[1] + tuftH * 0.34, nInfo.localPos[2]);
        tuft.rotation.set(-0.32 + (rand() - 0.5) * 0.08, 0, (rand() - 0.5) * 0.06);
        nInfo.bone.add(tuft);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 34], y: [-45, 45], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('donkey_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matCoat, trim: matMane, nostril: matStripe }, {
        faceHost: headOffset, archetypeRole: 'equine_horse', pupilShape: 'horizontal', hasArticulatedJaw: false
    });

    const muzzlePt = evalCreatureHeadPoint(headSpec, 0.86, 0, -0.016 * S);
    const muzzleBlobGeo = makeSmoothBlob(0.072 * S, { wSeg: 12, hSeg: 10, scaleX: 1.02, scaleY: 0.92, scaleZ: 1.15, amp: 0.015 });
    const muzzleBlob = makeMesh('donkey_pale_muzzle', muzzleBlobGeo, matCoatLight);
    muzzleBlob.position.set(0, muzzlePt[1] - 0.022 * S, L.headLen * 0.72);
    headOffset.add(muzzleBlob);

    const forelockPt = evalCreatureHeadPoint(headSpec, 0.28, 0, -0.008 * S);
    const forelockGeo = makeRoundedBox(0.056 * S, 0.052 * S, 0.076 * S, 0.018 * S, 1, 2.3, 0.58);
    const forelock = makeMesh('donkey_forelock', forelockGeo, matMane);
    forelock.position.set(forelockPt[0], forelockPt[1] + 0.018 * S, forelockPt[2] + 0.018 * S);
    forelock.rotation.x = 0.25;
    headOffset.add(forelock);

    const earOuterGeo = makeLatheProfile([
        [0, 0],
        [0.030 * S, 0.024 * S],
        [0.044 * S, L.earLen * 0.36],
        [0.036 * S, L.earLen * 0.74],
        [0.017 * S, L.earLen * 0.93],
        [0, L.earLen]
    ], 14, [0.95, 1.0, 0.42]);
    const earInnerGeo = makeLatheProfile([
        [0, 0.024 * S],
        [0.024 * S, 0.052 * S],
        [0.028 * S, L.earLen * 0.44],
        [0.019 * S, L.earLen * 0.76],
        [0, L.earLen * 0.86]
    ], 12, [0.80, 1.0, 0.26]);
    const earTipGeo = makeLatheProfile([
        [0, L.earLen * 0.72],
        [0.037 * S, L.earLen * 0.76],
        [0.020 * S, L.earLen * 0.94],
        [0, L.earLen + 0.006 * S]
    ], 12, [0.98, 1.0, 0.45]);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earRoot = evalCreatureHeadPoint(headSpec, 0.20, sgn * 48, -0.014 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earRoot, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-28, 28] }
        }));
        const earOffset = makeBoneOffset(
            earPivot,
            `ear_${side}_offset`,
            [-L.headPitch * 0.78, sgn * 0.24, -sgn * (0.28 + (side === 'l' ? 0.05 : 0))],
            [0, 0, 0],
            { isPreview: false }
        );
        earOffset.add(makeMesh(`donkey_ear_outer_${side}`, earOuterGeo, matCoat));
        const earInner = makeMesh(`donkey_ear_inner_${side}`, earInnerGeo, matCoatLight);
        earInner.position.set(0, 0, 0.009 * S);
        earOffset.add(earInner);
        earOffset.add(makeMesh(`donkey_ear_tip_${side}`, earTipGeo, matStripe));
    }

    if (packTier >= 1) {
        headOffset.add(makeMesh('donkey_noseband', makeConformedHeadArmor(headSpec, {
            tStart: 0.66, tEnd: 0.77, spanAngleDeg: 72, clearance: 0.008 * S, thickness: 0.007 * S
        }), matLeather));
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pCheekTop = evalCreatureHeadPoint(headSpec, 0.26, sgn * 72, 0.006 * S);
            const pCheekBot = evalCreatureHeadPoint(headSpec, 0.72, sgn * 78, 0.006 * S);
            makeStrutBetween(`donkey_cheek_strap_${side}`, pCheekTop, pCheekBot, [0.008 * S, 0.008 * S], matLeather, {
                embed: 0.010 * S, radialSeg: 8, parent: headOffset
            });
            const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
            const ring = makeMesh(`donkey_bridle_ring_${side}`, ringGeo, matBrass);
            ring.position.set(pCheekBot[0] + sgn * 0.008 * S, pCheekBot[1], pCheekBot[2]);
            ring.rotation.y = Math.PI * 0.5;
            headOffset.add(ring);
        }
    }
    if (packTier >= 3) {
        headOffset.add(makeMesh('donkey_brow_plate', makeConformedHeadArmor(headSpec, {
            tStart: 0.24, tEnd: 0.44, spanAngleDeg: 64, clearance: 0.010 * S, thickness: 0.008 * S
        }), matBrass));
    }

    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -8 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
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
                upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
                rTop: 0.098 * S, rJoint: 0.064 * S, rEnd: 0.048 * S, chubbyFlare: 0.18,
                profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.70), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', {
                primary: matCoatLight, claw: matMane
            }, { scale: S * 0.92 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            const fetlockGeo = makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.08 });
            const fetlock = makeMesh(`fetlock_${prefix}${side}`, fetlockGeo, matCoatLight);
            fetlock.position.set(leg.footLocalPos[0], leg.footLocalPos[1] + 0.048 * S, leg.footLocalPos[2] - 0.008 * S);
            leg.ankleBone.add(fetlock);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S, style: 'terrestrial', name: 'donkey_tail',
        points: [[0, 0, 0], [0, -0.15 * S, -0.12 * S], [0, -0.38 * S, -0.15 * S]],
        radii: [0.032 * S, 0.022 * S, 0.016 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailTuftGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, -0.025 * S],
        [0.042 * S, -0.085 * S],
        [0.026 * S, -0.145 * S],
        [0, -0.175 * S]
    ], 12);
    const tailTuft = makeMesh('donkey_tail_tuft', tailTuftGeo, matMane);
    tailTuft.position.set(0, 0.012 * S, 0);
    tailRes.tipBone.add(tailTuft);

    if (packTier >= 1) {
        const blanketGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.25 * S, L.saddleZ + 0.24 * S, {
            segZ: 10, segA: 16, spanAngleDeg: 148, thickness: 0.014 * S, clearance: 0.008 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('donkey_blanket', blanketGeo, matBlanket)));

        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.19 * S, L.saddleZ + 0.18 * S, {
            segZ: 8, segA: 14, spanAngleDeg: 118, thickness: 0.018 * S, clearance: 0.026 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('donkey_saddle', saddleGeo, matLeather)));

        const girthPts = [];
        for (let i = 0; i <= 14; i++) {
            const ang = -Math.PI * 0.5 + (i / 14) * Math.PI * 2;
            const p = torsoSpec.evalSurfaceAt(L.saddleZ + 0.03 * S, ang, 0.016 * S);
            girthPts.push(p);
        }
        bodyPivot.add(makeMesh('donkey_girth_strap', makeTaperedTube(girthPts, 0.014 * S, 18, 6, { profile: 'strap', aspect: 0.45, closed: true }), matLeather));

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.175 * S, 0, 0.046 * S);
        const pommel = makeMesh('donkey_saddle_pommel', makeRoundedBox(0.16 * S, 0.072 * S, 0.052 * S, 0.018 * S, 1, 2.4), matWood);
        pommel.position.set(pommelPt[0], pommelPt[1] + 0.016 * S, pommelPt[2]);
        pommel.rotation.x = 0.18;
        bodyPivot.add(pommel);

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.185 * S, 0, 0.046 * S);
        const cantle = makeMesh('donkey_saddle_cantle', makeRoundedBox(0.18 * S, 0.078 * S, 0.050 * S, 0.018 * S, 1, 2.4), matWood);
        cantle.position.set(cantlePt[0], cantlePt[1] + 0.020 * S, cantlePt[2]);
        cantle.rotation.x = -0.22;
        bodyPivot.add(cantle);

        const collarPts = [];
        for (let i = 0; i <= 10; i++) {
            const t = i / 10;
            const ang = (-0.62 + t * 1.24) * Math.PI;
            const zCol = L.halfL * 0.72 + Math.cos(ang) * 0.04 * S;
            const p = torsoSpec.evalSurfaceAt(Math.min(L.halfL * 0.84, zCol), ang + Math.PI, 0.016 * S);
            collarPts.push(p);
        }
        bodyPivot.add(makeMesh('donkey_breast_collar', makeTaperedTube(collarPts, 0.015 * S, 14, 6, { profile: 'strap', aspect: 0.45 }), matLeather));

        const bellAnchor = torsoSpec.evalSurfaceAt(L.halfL * 0.78, Math.PI, 0.026 * S);
        const bellGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0.005 * S], [0.021 * S, 0.024 * S], [0.012 * S, 0.042 * S], [0, 0.048 * S]
        ], 12);
        const bell = makeMesh('donkey_chest_bell', bellGeo, matBrass);
        bell.position.set(bellAnchor[0], bellAnchor[1] - 0.042 * S, bellAnchor[2] + 0.022 * S);
        bodyPivot.add(bell);
    }

    const addPannierBasket = (side) => {
        const sgn = side === 'l' ? 1 : -1;
        const pGroup = makeGroup(`donkey_pannier_${side}`);
        const frame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.08 * S, sgn * Math.PI * 0.48, 0.082 * S);
        pGroup.position.set(frame.pos[0], frame.pos[1] - 0.035 * S, frame.pos[2]);
        pGroup.rotation.z = -sgn * 0.10;
        bodyPivot.add(pGroup);

        const basketBody = markNamedPart(makeMesh(
            `pannier_${side}_body`,
            makeRoundedBox(0.175 * S, 0.25 * S, 0.30 * S, 0.024 * S, 2, 2.4, 1.08),
            matWicker
        ));
        pGroup.add(basketBody);

        const rim = makeMesh(
            `pannier_${side}_rim`,
            makeRoundedBox(0.195 * S, 0.036 * S, 0.32 * S, 0.012 * S, 1, 2.3),
            matWood
        );
        rim.position.set(0, 0.118 * S, 0);
        pGroup.add(rim);

        for (const zBand of [-0.085 * S, 0.085 * S]) {
            const strap = makeMesh(
                `pannier_${side}_strap_${zBand > 0 ? 'f' : 'r'}`,
                makeRoundedBox(0.190 * S, 0.260 * S, 0.026 * S, 0.008 * S, 1, 2.2),
                matLeather
            );
            strap.position.set(0, 0.004 * S, zBand);
            pGroup.add(strap);

            const buckle = makeMesh(
                `pannier_${side}_buckle_${zBand > 0 ? 'f' : 'r'}`,
                makeRoundedBox(0.018 * S, 0.030 * S, 0.034 * S, 0.005 * S, 1, 2.2),
                matBrass
            );
            buckle.position.set(sgn * 0.095 * S, 0.055 * S, zBand);
            pGroup.add(buckle);
        }

        if (side === 'l') {
            mountSurfaceDecal('pannier_l_emblem', basketBody, matPannierBadge, [0.11 * S, 0.11 * S], {
                face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: pGroup
            });
            const carrotGeo = makeLatheProfile([
                [0, 0], [0.014 * S, 0.02 * S], [0.024 * S, 0.09 * S], [0.022 * S, 0.125 * S], [0, 0.135 * S]
            ], 10);
            for (let c = 0; c < 2; c++) {
                const carrot = makeMesh(`pannier_l_carrot_${c + 1}`, carrotGeo, matCarrot);
                carrot.position.set((c === 0 ? -0.02 : 0.025) * S, 0.115 * S, (c === 0 ? 0.055 : 0.095) * S);
                carrot.rotation.set(0.28 + c * 0.14, 0, -0.22 + c * 0.18);
                pGroup.add(carrot);
                const leaf = makeMesh(`pannier_l_leaf_${c + 1}`, makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, scaleY: 1.4 }), matLeaf);
                leaf.position.set(0, 0.145 * S, 0);
                carrot.add(leaf);
            }
            const scroll = makeMesh(
                'pannier_l_scroll',
                makeLatheProfile([[0, 0], [0.032 * S, 0.004 * S], [0.032 * S, 0.15 * S], [0, 0.154 * S]], 10),
                matCoatLight
            );
            scroll.position.set(0.015 * S, 0.10 * S, -0.065 * S);
            scroll.rotation.set(-0.22, 0, -0.18);
            pGroup.add(scroll);
        } else {
            const lid = makeMesh(
                'pannier_r_lid',
                makeRoundedBox(0.188 * S, 0.032 * S, 0.312 * S, 0.012 * S, 1, 2.3),
                matLeather
            );
            lid.position.set(0, 0.142 * S, 0);
            pGroup.add(lid);
        }
        return pGroup;
    };

    if (packTier >= 2) {
        addPannierBasket('l');
        buildSaddleBedroll('donkey_bedroll', torsoSpec, { cloth: matBlanket, strap: matLeather, buckle: matBrass }, {
            scale: S,
            zCenter: L.saddleZ - (packTier >= 3 ? 0.25 : 0.18) * S,
            placement: packTier >= 3 ? 'cantle_transverse' : 'flank_longitudinal',
            side: 'r',
            parent: bodyPivot
        });

        const lanAnchor = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.22 * S, -Math.PI * 0.46, 0.075 * S);
        const lanternGroup = makeGroup('donkey_trail_lantern');
        lanternGroup.position.set(lanAnchor.pos[0] - (packTier >= 3 ? 0.095 * S : 0.025 * S), lanAnchor.pos[1] - 0.02 * S, lanAnchor.pos[2] - 0.06 * S);
        bodyPivot.add(lanternGroup);

        makeStrutBetween('lantern_bracket', [0.065 * S, 0.05 * S, 0.02 * S], [0, 0.045 * S, 0], [0.008 * S, 0.007 * S], matIron, {
            embed: 0.012 * S, radialSeg: 8, parent: lanternGroup
        });
        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.038 * S, 0.006 * S], [0.036 * S, 0.018 * S], [0.018 * S, 0.042 * S], [0, 0.048 * S]
        ], 12);
        const lanCap = makeMesh('lantern_cap', lanCapGeo, matBrass);
        lanCap.position.set(0, 0.005 * S, 0);
        lanternGroup.add(lanCap);

        const lanGlassGeo = makeLatheProfile([
            [0, -0.072 * S], [0.028 * S, -0.068 * S], [0.031 * S, -0.034 * S], [0.028 * S, 0.004 * S], [0, 0.008 * S]
        ], 12);
        lanternGroup.add(makeMesh('lantern_glass', lanGlassGeo, matLanternGlow));

        const lanBaseGeo = makeLatheProfile([
            [0, -0.094 * S], [0.034 * S, -0.088 * S], [0.036 * S, -0.072 * S], [0, -0.068 * S]
        ], 12);
        lanternGroup.add(makeMesh('lantern_base', lanBaseGeo, matBrass));
    }

    if (packTier >= 3) {
        addPannierBasket('r');
        const ropeAnchor = torsoSpec.evalSurfaceFrameAt(L.saddleZ + 0.14 * S, Math.PI * 0.44, 0.048 * S);
        const ropeGeo = new THREE.TorusGeometry(0.065 * S, 0.016 * S, 8, 18);
        const rope = makeMesh('donkey_coiled_rope', ropeGeo, matWicker);
        rope.position.set(ropeAnchor.pos[0], ropeAnchor.pos[1] - 0.01 * S, ropeAnchor.pos[2]);
        rope.rotation.y = Math.PI * 0.45;
        bodyPivot.add(rope);
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (packTier >= 1 ? 0.046 : 0.012) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.026 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.06 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.016 * S, 0.24 * S, 0.028 * S, 0.005 * S, 1, 2.2), matLeather);
        strap.position.set(0, -0.12 * S, 0);
        stPivot.add(strap);
        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.028 * S, 0.088 * S, 0.072 * S, 0.012 * S, 1, 2.5), matIron);
        iron.position.set(0, -0.26 * S, 0);
        stPivot.add(iron);
        addSocket(`stirrup_${side}`, stPivot, [0, -0.29 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });

        const bridlePt = evalCreatureHeadPoint(headSpec, 0.74, sgn * 80, 0.014 * S);
        addSocket(`bridle_${side}`, headOffset, bridlePt, [0, 0, 0], { accepts: ['reins_anchor'] });
        const bagPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.10 * S, sgn * Math.PI * 0.48, 0.05 * S);
        addSocket(`saddlebag_${side}`, bodyPivot, bagPt, [0, sgn * Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });
    }

    const headTopPt = evalCreatureHeadPoint(headSpec, 0.28, 0, 0.036 * S);
    addSocket('head_top', headOffset, headTopPt, [-L.headPitch, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.055 * S, L.headLen * 0.86], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_donkey_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_donkey_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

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
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.29 * S).toFixed(4))
        }
    });
}