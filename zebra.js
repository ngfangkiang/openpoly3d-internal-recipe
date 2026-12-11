// Asset: zebra | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02b_quadruped_mount) | Rig: quadruped_creature | Vinyl-Stylized Savanna Zebra
// Hybrid skinned quadruped with conformed zebra striping, upright dual-tone mane, articulated ears/tail, and optional tracker/expedition gear.

export const meta = {
    id: 'zebra',
    name: 'Savanna Zebra',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wildlife_quadruped', 'rideable_mount', 'equippable_sockets'],
    sceneTags: ['zebra', 'savanna', 'wildlife', 'equine', 'quadruped', 'african'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'plains_classic', options: ['plains_classic', 'grevy_slate', 'golden_quagga'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.36, min: 1.20, max: 1.54, step: 0.06 },
        maneHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.70, max: 1.35, step: 0.05 },
        gearTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Savanna Tracker Zebra', values: { colorway: 'plains_classic', accentColor: '', bodyLength: 1.36, maneHeight: 1.0, gearTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Zebra Foal', values: { colorway: 'plains_classic', accentColor: '', bodyLength: 1.20, maneHeight: 0.75, gearTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Expedition Mount Zebra', values: { colorway: 'grevy_slate', accentColor: '', bodyLength: 1.54, maneHeight: 1.30, gearTier: 2, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Patrol Zebra', values: { colorway: 'grevy_slate', accentColor: '#00E5FF', bodyLength: 1.40, maneHeight: 1.10, gearTier: 1, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Golden Quagga Steed', values: { colorway: 'golden_quagga', accentColor: '#FFB347', bodyLength: 1.44, maneHeight: 0.90, gearTier: 2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['savanna_giraffe', 'acacia_tree_hero', 'safari_ranger_hero', 'savanna_watering_hole'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['plains_classic', 'grevy_slate', 'golden_quagga'], 'plains_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.20, 1.54, 1.36);
    const maneHeight = clamp(options.maneHeight, 0.70, 1.35, 1.0);
    const gearTier = clampInt(options.gearTier, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, maneHeight, gearTier, nightMode, scale: S });

    const PALETTES = {
        plains_classic: {
            coat: '#F3EFE6', stripe: '#1F1E22', belly: '#FAF6EC', muzzle: '#2C2A30',
            earInner: '#D8C5B8', hoof: '#2B2826', leather: '#7A4B2A', canvas: '#C9B28B',
            hardware: '#D4A24C', beacon: '#FF9E2C', iris: '#4B2E1A'
        },
        grevy_slate: {
            coat: '#EBF0F5', stripe: '#181C24', belly: '#F6F9FC', muzzle: '#252B36',
            earInner: '#C9C4C8', hoof: '#22262E', leather: '#4F3524', canvas: '#9BA8B4',
            hardware: '#B8C4D0', beacon: '#00E5FF', iris: '#3A2A22'
        },
        golden_quagga: {
            coat: '#EAD5AD', stripe: '#4A2E1B', belly: '#F7EBD2', muzzle: '#3A2518',
            earInner: '#D6B89A', hoof: '#33241A', leather: '#5A3A22', canvas: '#3B8C5A',
            hardware: '#D4A24C', beacon: '#FFB347', iris: '#523418'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.plains_classic;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.275 * S,
        chestRy: 0.315 * S,
        hipY: 0.80 * S,
        frontZ: bodyLength * 0.315 * S,
        rearZ: -bodyLength * 0.315 * S,
        saddleZ: 0.01 * S,
        headLen: 0.45 * S,
        headPitch: 0.84,
        neckH: 0.50 * S,
        neckFwd: 0.32 * S,
        maneH: 0.095 * maneHeight * S
    });

    const matCoat = makeMat('mat_zebra_coat', 'organic_skin', { color: pal.coat, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matStripe = makeMat('mat_zebra_stripe', 'primary_surface', { color: pal.stripe, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matBelly = makeMat('mat_zebra_belly', 'organic_skin', { color: pal.belly, roughness: 0.58, metalness: 0.02 });
    const matMuzzle = makeMat('mat_zebra_muzzle', 'organic_skin', { color: pal.muzzle, roughness: 0.50, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matEarInner = makeMat('mat_zebra_ear_inner', 'organic_skin', { color: pal.earInner, roughness: 0.66, metalness: 0.02 });
    const matManeLight = makeMat('mat_zebra_mane_light', 'cloth_accent', { color: pal.coat, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matManeDark = makeMat('mat_zebra_mane_dark', 'cloth_accent', { color: pal.stripe, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matHoof = makeMat('mat_zebra_hoof', 'secondary_trim', { color: pal.hoof, roughness: 0.36, metalness: 0.06, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_zebra_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCanvas = makeMat('mat_zebra_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.86, metalness: 0.02, microKind: 'cloth' });
    const matHardware = makeMat('mat_zebra_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matBeacon = makeMat('mat_zebra_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.10,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.20,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    const badgeDecalMat = makeCanvasDecal('mat_zebra_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#24303C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = '#F3EFE6';
        ctx.font = `bold ${Math.round(w * 0.26)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ZB-04', w * 0.5, h * 0.52, w * 0.72);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.plains_classic;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_zebra_coat) matByName.mat_zebra_coat.color.set(p.coat);
        if (matByName.mat_zebra_stripe) matByName.mat_zebra_stripe.color.set(p.stripe);
        if (matByName.mat_zebra_belly) matByName.mat_zebra_belly.color.set(p.belly);
        if (matByName.mat_zebra_muzzle) matByName.mat_zebra_muzzle.color.set(p.muzzle);
        if (matByName.mat_zebra_ear_inner) matByName.mat_zebra_ear_inner.color.set(p.earInner);
        if (matByName.mat_zebra_mane_light) matByName.mat_zebra_mane_light.color.set(p.coat);
        if (matByName.mat_zebra_mane_dark) matByName.mat_zebra_mane_dark.color.set(p.stripe);
        if (matByName.mat_zebra_hoof) matByName.mat_zebra_hoof.color.set(p.hoof);
        if (matByName.mat_zebra_leather) matByName.mat_zebra_leather.color.set(p.leather);
        if (matByName.mat_zebra_canvas) matByName.mat_zebra_canvas.color.set(p.canvas);
        if (matByName.mat_zebra_hardware) matByName.mat_zebra_hardware.color.set(p.hardware);
        if (matByName.mat_zebra_beacon) {
            matByName.mat_zebra_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_zebra_beacon, bHex, 0.20);
            setNightEmissive(matByName.mat_zebra_beacon, bHex, 1.40);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.89, 0.96, 0.036 * S, {
        dorsalRidge: 0.03,
        sternalKeel: 0.11,
        bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.05, flankTuck: 0.12, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('zebra_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matCoat));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const bellyPatch = makeMesh('zebra_belly_patch', makeCurvedPatch(sMid.rx * 1.18, L.len * 0.56, 0.010 * S, 1.15, 0.35, { segX: 6, segY: 3, oval: 0.72 }), matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.008 * S, 0);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);

    const stripeBands = [
        { z0: 0.54, z1: 0.68, span: 126 },
        { z0: 0.34, z1: 0.45, span: 144 },
        { z0: 0.14, z1: 0.25, span: 152 },
        { z0: -0.05, z1: 0.05, span: 150 },
        { z0: -0.24, z1: -0.14, span: 146 },
        { z0: -0.44, z1: -0.34, span: 142 },
        { z0: -0.64, z1: -0.54, span: 132 }
    ];
    for (const [idx, band] of stripeBands.entries()) {
        const zStart = band.z0 * L.halfL;
        const zEnd = band.z1 * L.halfL;
        const stripeGeo = makeConformedSaddlePad(torsoSpec, zStart, zEnd, {
            segZ: 3, segA: 12, spanAngleDeg: band.span, thickness: 0.0045 * S, clearance: 0.0045 * S
        });
        bodyPivot.add(makeMesh(`zebra_torso_stripe_${idx}`, stripeGeo, matStripe));
    }

    const dorsalStripe = makeMesh('zebra_dorsal_stripe', makeConformedSaddlePad(torsoSpec, -L.halfL * 0.74, L.halfL * 0.72, {
        segZ: 8, segA: 4, spanAngleDeg: 14, thickness: 0.004 * S, clearance: 0.005 * S
    }), matStripe);
    bodyPivot.add(dorsalStripe);

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: 0.195 * S,
        craniumH: 0.215 * S,
        snoutW: 0.108 * S,
        snoutH: 0.114 * S,
        snoutDrop: 0.032 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'zebra_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.155 * S, rMid: 0.125 * S, rTip: 0.092 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (const [idx, u] of [0.16, 0.36, 0.56, 0.76].entries()) {
        const nInfo = neckRes.evalNeckAt(u, 0);
        const rBand = nInfo.radius + 0.005 * S;
        const ringPts = [];
        for (let a = 0; a <= 12; a++) {
            const ang = (a / 12) * Math.PI * 2;
            ringPts.push([Math.sin(ang) * rBand * 0.88, Math.cos(ang) * rBand * 0.42, Math.cos(ang) * rBand * 0.92]);
        }
        const collarStripe = makeMesh(`zebra_neck_stripe_${idx}`, makeTaperedTube(ringPts, 0.018 * S, 12, 6, { closed: true }), matStripe);
        collarStripe.position.set(...nInfo.localPos);
        nInfo.bone.add(collarStripe);
    }

    const maneU = [0.06, 0.18, 0.30, 0.42, 0.54, 0.66, 0.78, 0.88];
    for (const [idx, u] of maneU.entries()) {
        const mInfo = neckRes.evalNeckAt(u, -0.012 * S);
        const crestH = L.maneH * (0.78 + 0.32 * Math.sin(u * Math.PI));
        const tuftMat = idx % 2 === 0 ? matManeDark : matManeLight;
        const tuftGeo = makeRoundedBox(0.030 * S, crestH, 0.056 * S, 0.010 * S, 1, 2.3, 0.68);
        const tuft = makeMesh(`zebra_mane_tuft_${idx}`, tuftGeo, tuftMat);
        tuft.position.set(
            mInfo.localPos[0] + mInfo.normal[0] * (crestH * 0.42),
            mInfo.localPos[1] + mInfo.normal[1] * (crestH * 0.42),
            mInfo.localPos[2] + mInfo.normal[2] * (crestH * 0.42)
        );
        tuft.rotation.x = -0.34;
        mInfo.bone.add(tuft);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('zebra_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, primary: matCoat, trim: matMuzzle, nostril: matMuzzle, trimDark: matStripe
    }, {
        faceHost: headOffset, archetypeRole: 'equine_horse', irisColor: pal.iris, pupilShape: 'horizontal', hasArticulatedJaw: false
    });

    const muzzleCap = makeMesh('zebra_muzzle_cap', makeConformedHeadArmor(headSpec, {
        tStart: 0.72, tEnd: 0.96, segZ: 4, segA: 10, spanAngleDeg: 132, thickness: 0.0055 * S, clearance: 0.005 * S
    }), matMuzzle);
    headOffset.add(muzzleCap);

    const browBlaze = makeMesh('zebra_brow_blaze', makeConformedHeadArmor(headSpec, {
        tStart: 0.14, tEnd: 0.62, segZ: 5, segA: 6, spanAngleDeg: 32, thickness: 0.0045 * S, clearance: 0.005 * S
    }), matStripe);
    headOffset.add(browBlaze);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.44, sgn * 84, 0.003 * S);
        const cheekStripe = makeMesh(`zebra_cheek_stripe_${side}`, makeRoundedBox(0.010 * S, 0.064 * S, 0.022 * S, 0.004 * S, 1, 2.2), matStripe);
        cheekStripe.position.set(...cheekPt);
        cheekStripe.rotation.set(0.22, sgn * 0.18, sgn * 0.12);
        headOffset.add(cheekStripe);
    }

    const forelockPt = evalCreatureHeadPoint(headSpec, 0.12, 16, -0.006 * S);
    const forelock = makeMesh('zebra_forelock_l', makeTaperedTube(
        [[0, 0, 0], [0.018 * S, 0.036 * S, 0.042 * S], [0.032 * S, 0.018 * S, 0.088 * S]],
        [0.024 * S, 0.020 * S, 0.008 * S], 6, 6, { profile: 'ribbon', aspect: 0.72 }
    ), matManeDark);
    forelock.position.set(...forelockPt);
    headOffset.add(forelock);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.14, sgn * 48, -0.010 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 20], z: [-22, 22] }
        }));
        const earOffset = makeBoneOffset(earPivot, `ear_${side}_offset`, [-L.headPitch * 0.78, sgn * 0.24, -sgn * 0.26], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`zebra_ear_outer_${side}`, makeLatheProfile([
            [0, 0], [0.026 * S, 0.012 * S], [0.036 * S, 0.068 * S], [0.028 * S, 0.128 * S], [0.012 * S, 0.156 * S], [0, 0.162 * S]
        ], 10, [1.0, 1.0, 0.52]), matCoat);
        earOffset.add(earOuter);

        const earInner = makeMesh(`zebra_ear_inner_${side}`, makeLatheProfile([
            [0, 0.022 * S], [0.022 * S, 0.056 * S], [0.016 * S, 0.112 * S], [0, 0.128 * S]
        ], 8, [0.92, 1.0, 0.36]), matEarInner);
        earInner.position.set(0, 0, 0.009 * S);
        earOffset.add(earInner);

        const earTip = makeMesh(`zebra_ear_tip_${side}`, makeLatheProfile([
            [0, 0.118 * S], [0.029 * S, 0.124 * S], [0.016 * S, 0.154 * S], [0, 0.166 * S]
        ], 10, [1.04, 1.0, 0.56]), matStripe);
        earOffset.add(earTip);

        if (side === 'l' && gearTier >= 1) {
            const earTag = makeMesh('zebra_ear_tag_l', makeRoundedBox(0.028 * S, 0.034 * S, 0.008 * S, 0.003 * S, 1, 2.2), matHardware);
            earTag.position.set(0.026 * S, 0.052 * S, 0.004 * S);
            earTag.rotation.z = -0.35;
            earOffset.add(earTag);
        }
    }

    const deg = Math.PI / 180;
    let frontLegLen = L.hipY - 0.06 * S;
    let rearLegLen = L.hipY - 0.06 * S;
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
                rTop: (isFront ? 0.095 : 0.105) * S,
                rJoint: 0.062 * S,
                rEnd: 0.048 * S,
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

            const upperCuff = makeMesh(`zebra_leg_stripe_u_${prefix}${side}`, makeConformedLimbCuff(leg, {
                segment: 'upper', yStartFrac: 0.28, yEndFrac: 0.54, clearance: 0.0055 * S, flareTop: 0.001 * S, flareBot: 0.001 * S, radialSeg: 10
            }), matStripe);
            leg.upperAttachFrame.add(upperCuff);

            const lowerCuff = makeMesh(`zebra_leg_stripe_l_${prefix}${side}`, makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.26, yEndFrac: 0.52, clearance: 0.0055 * S, flareTop: 0.001 * S, flareBot: 0.001 * S, radialSeg: 10
            }), matStripe);
            leg.lowerAttachFrame.add(lowerCuff);

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', { primary: matCoat, claw: matHoof, pad: matHoof }, { scale: S * 0.94 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S, style: 'terrestrial', name: 'zebra_tail',
        points: [[0, 0, 0], [0, -0.15 * S, -0.14 * S], [0, -0.38 * S, -0.17 * S]],
        radii: [0.036 * S, 0.026 * S, 0.018 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tuftH = 0.19 * (0.85 + 0.15 * maneHeight) * S;
    const tailTuft = markNamedPart(makeMesh('zebra_tail_tuft', makeLatheProfile([
        [0, 0.012 * S], [0.022 * S, -0.02 * S], [0.044 * S, -tuftH * 0.45], [0.032 * S, -tuftH * 0.80], [0, -tuftH]
    ], 10), matManeDark));
    tailTuft.position.set(0, 0, 0);
    tailRes.tipBone.add(tailTuft);

    if (gearTier >= 1) {
        const colInfo = neckRes.evalNeckAt(0.24, 0);
        const rCol = colInfo.radius + 0.012 * S;
        const colPts = [];
        for (let a = 0; a <= 14; a++) {
            const ang = (a / 14) * Math.PI * 2;
            colPts.push([Math.sin(ang) * rCol * 0.90, Math.cos(ang) * rCol * 0.44, Math.cos(ang) * rCol * 0.94]);
        }
        const collarStrap = markNamedPart(makeMesh('zebra_tracker_collar', makeTaperedTube(colPts, 0.020 * S, 14, 8, { closed: true, profile: 'strap', aspect: 0.45 }), matLeather));
        collarStrap.position.set(...colInfo.localPos);
        colInfo.bone.add(collarStrap);

        const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_charm_pivot', colInfo.bone, [
            colInfo.localPos[0] + 0.038 * S,
            colInfo.localPos[1] - rCol * 0.56,
            colInfo.localPos[2] + rCol * 0.84
        ], {
            role: 'charm_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 25], z: [-25, 25] }
        }));

        const beaconHousing = makeMesh('zebra_tracker_housing', makeRoundedBox(0.068 * S, 0.072 * S, 0.036 * S, 0.012 * S, 2, 2.3), matHardware);
        beaconHousing.position.set(0, -0.034 * S, 0);
        beaconPivot.add(beaconHousing);

        const beaconCore = makeMesh('zebra_tracker_beacon', makeLatheProfile([
            [0, -0.014 * S], [0.016 * S, -0.010 * S], [0.018 * S, 0], [0.016 * S, 0.010 * S], [0, 0.014 * S]
        ], 10), matBeacon);
        beaconCore.position.set(0, -0.034 * S, 0.016 * S);
        beaconCore.rotation.x = Math.PI * 0.5;
        beaconPivot.add(beaconCore);

        const badgePlate = makeMesh('zebra_tracker_plate', makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.028 * S, 0.008 * S], [0, 0.008 * S]
        ], 12), matHardware);
        badgePlate.position.set(colInfo.localPos[0] - rCol * 0.88, colInfo.localPos[1], colInfo.localPos[2] + 0.01 * S);
        badgePlate.rotation.z = Math.PI * 0.5;
        colInfo.bone.add(badgePlate);
        mountSurfaceDecal('zebra_badge_decal', badgePlate, badgeDecalMat, [0.048 * S, 0.048 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: badgePlate
        });
    }

    if (gearTier >= 2) {
        const saddlePad = markNamedPart(makeMesh('zebra_expedition_saddle', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.20 * S, {
            segZ: 6, segA: 14, spanAngleDeg: 108, thickness: 0.022 * S, clearance: 0.010 * S
        }), matLeather));
        bodyPivot.add(saddlePad);

        const blanketTrim = makeMesh('zebra_saddle_blanket', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.24 * S, {
            segZ: 6, segA: 14, spanAngleDeg: 120, thickness: 0.010 * S, clearance: 0.006 * S
        }), matCanvas);
        bodyPivot.add(blanketTrim);

        buildSaddleBedroll('zebra_bedroll_r', torsoSpec, { cloth: matCanvas, strap: matLeather, buckle: matHardware }, {
            scale: S, zCenter: L.saddleZ - 0.22 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const pouchFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.14 * S, Math.PI * 0.48, 0.042 * S);
        const sidePouch = markNamedPart(makeMesh('zebra_side_pouch_l', makeRoundedBox(0.085 * S, 0.14 * S, 0.15 * S, 0.018 * S, 2, 2.3), matLeather));
        sidePouch.position.set(...pouchFrame.pos);
        sidePouch.rotation.set(...pouchFrame.rotLongitudinal);
        bodyPivot.add(sidePouch);

        const pouchClasp = makeMesh('zebra_pouch_clasp_l', makeRoundedBox(0.024 * S, 0.030 * S, 0.032 * S, 0.005 * S, 1, 2.2), matHardware);
        pouchClasp.position.set(0.038 * S, -0.012 * S, 0);
        sidePouch.add(pouchClasp);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.024 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.05 * S], {
                role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
            });
            const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.014 * S, 0.26 * S, 0.028 * S, 0.004 * S, 1, 2.2), matLeather);
            strap.position.set(0, -0.13 * S, 0);
            stPivot.add(strap);
            const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.026 * S, 0.085 * S, 0.074 * S, 0.010 * S, 1, 2.6), matHardware);
            iron.position.set(0, -0.28 * S, 0);
            stPivot.add(iron);
            addSocket(`stirrup_${side}`, stPivot, [0, -0.30 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });

            const bridleRing = makeMesh(`bridle_ring_${side}`, makeLatheProfile([
                [0.012 * S, -0.004 * S], [0.018 * S, 0], [0.012 * S, 0.004 * S]
            ], 10), matHardware);
            bridleRing.position.set(sgn * 0.062 * S, -0.034 * S, L.headLen * 0.68);
            bridleRing.rotation.z = Math.PI * 0.5;
            headOffset.add(bridleRing);
            addSocket(`bridle_${side}`, headOffset, [sgn * 0.066 * S, -0.034 * S, L.headLen * 0.68], [0, 0, 0], { accepts: ['reins_anchor'] });
        }
        addSocket('saddlebag_l', bodyPivot, pouchFrame.pos, [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (gearTier >= 2 ? 0.034 : 0.016) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.13 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.055 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_zebra_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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
            stirrupDropY: Number((0.30 * S).toFixed(4))
        }
    });
}