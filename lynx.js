// Asset: lynx | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Boreal Lynx: digitigrade feline anatomy, tufted ears, cheek ruffs, bobtail, and tiered scout collar/harness.

export const meta = {
    id: 'lynx',
    name: 'Boreal Lynx',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wildlife_creature', 'quadruped_gait', 'equippable_sockets'],
    sceneTags: ['lynx', 'wildcat', 'feline', 'wildlife', 'arctic', 'forest', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'eurasian_tawny', options: ['eurasian_tawny', 'canada_silver', 'iberian_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.74, max: 0.98, step: 0.04 },
        tuftAndRuffScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        gearTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Eurasian Lynx',
            values: { colorway: 'eurasian_tawny', accentColor: '', bodyLength: 0.86, tuftAndRuffScale: 1.0, gearTier: 1, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Iberian Cub',
            values: { colorway: 'iberian_amber', accentColor: '', bodyLength: 0.74, tuftAndRuffScale: 0.8, gearTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Alpine Silver Tracker',
            values: { colorway: 'canada_silver', accentColor: '', bodyLength: 0.98, tuftAndRuffScale: 1.35, gearTier: 2, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Moonlit Stalker',
            values: { colorway: 'canada_silver', accentColor: '#00E5FF', bodyLength: 0.88, tuftAndRuffScale: 1.1, gearTier: 1, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Highland Scout',
            values: { colorway: 'iberian_amber', accentColor: '#FF9E2C', bodyLength: 0.82, tuftAndRuffScale: 1.25, gearTier: 2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arctic_fox', 'snow_pine_tree', 'ranger_campfire', 'wooden_trail_signpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail,
        makeConformedSaddlePad, buildSaddleBedroll, makeCurvedPatch,
        makeSkinnedLimb, makeSculptedPawOrHoof, blendSeamNormals,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['eurasian_tawny', 'canada_silver', 'iberian_amber'], 'eurasian_tawny');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.74, 0.98, 0.86);
    const tuftAndRuffScale = clamp(options.tuftAndRuffScale, 0.75, 1.35, 1.0);
    const gearTier = clampInt(options.gearTier, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tuftAndRuffScale, gearTier, nightMode, scale: S });

    const PALETTES = {
        eurasian_tawny: {
            coat: '#C99668', belly: '#F4EAE0', spot: '#3A2E28', nose: '#A86258', innerEar: '#DDA69B',
            eye: '#D9A436', leather: '#5A3A22', metal: '#D4A24C', cloth: '#3B6E52', beacon: '#FF9E2C'
        },
        canada_silver: {
            coat: '#B4BAC2', belly: '#EEF3F8', spot: '#2E343E', nose: '#8E5A58', innerEar: '#D6A8A6',
            eye: '#74C7E5', leather: '#3F342E', metal: '#B8C4D0', cloth: '#2F5C8F', beacon: '#00E5FF'
        },
        iberian_amber: {
            coat: '#C67D42', belly: '#F7E7D2', spot: '#2A1D18', nose: '#9A5448', innerEar: '#E2A48E',
            eye: '#E6A82E', leather: '#6B3E22', metal: '#D8A24A', cloth: '#8C3B3B', beacon: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.eurasian_tawny;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const eyeHex = resolveHex(accentColor, pal.eye);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.175 * S,
        chestRy: 0.188 * S,
        hipY: 0.56 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        neckH: 0.22 * S,
        neckFwd: 0.15 * S,
        headLen: 0.275 * S,
        craniumW: 0.215 * S,
        craniumH: 0.195 * S,
        snoutW: 0.104 * S,
        snoutH: 0.092 * S,
        tuftScale: tuftAndRuffScale,
        gearTier,
        saddleZ: -0.02 * S
    });

    const matCoat = makeMat('mat_lynx_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.58, metalness: 0.02,
        microKind: 'hide_wrinkle', aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_lynx_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.64, metalness: 0.01,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matSpot = makeMat('mat_lynx_spot', 'organic_skin', {
        color: pal.spot, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matNose = makeMat('mat_lynx_nose', 'organic_skin', {
        color: pal.nose, roughness: 0.36, metalness: 0.04
    });
    const matInnerEar = makeMat('mat_lynx_inner_ear', 'organic_skin', {
        color: pal.innerEar, roughness: 0.56, metalness: 0.01
    });
    const matClaw = makeMat('mat_lynx_claw', 'secondary_trim', {
        color: '#E5DCCB', roughness: 0.42, metalness: 0.04, microKind: 'horn_bone'
    });
    const matPad = makeMat('mat_lynx_pad', 'secondary_trim', {
        color: '#342B28', roughness: 0.72, metalness: 0.02
    });
    const matLeather = makeMat('mat_lynx_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_lynx_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_lynx_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBeacon = makeMat('mat_lynx_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.12,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.20,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.eurasian_tawny;
        const glow = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_lynx_coat) matByName.mat_lynx_coat.color.set(p.coat);
        if (matByName.mat_lynx_belly) matByName.mat_lynx_belly.color.set(p.belly);
        if (matByName.mat_lynx_spot) matByName.mat_lynx_spot.color.set(p.spot);
        if (matByName.mat_lynx_nose) matByName.mat_lynx_nose.color.set(p.nose);
        if (matByName.mat_lynx_inner_ear) matByName.mat_lynx_inner_ear.color.set(p.innerEar);
        if (matByName.mat_lynx_leather) matByName.mat_lynx_leather.color.set(p.leather);
        if (matByName.mat_lynx_cloth) matByName.mat_lynx_cloth.color.set(p.cloth);
        if (matByName.mat_lynx_metal) matByName.mat_lynx_metal.color.set(p.metal);
        if (matByName.mat_lynx_beacon) {
            matByName.mat_lynx_beacon.color.set(glow);
            setDayEmissive(matByName.mat_lynx_beacon, glow, 0.20);
            setNightEmissive(matByName.mat_lynx_beacon, glow, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 1.05, 0.032 * S, {
        dorsalRidge: 0.03,
        sternalKeel: 0.08,
        bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.04, flankTuck: 0.14, haunchFlare: 0.20 }
    });
    const torsoMesh = markNamedPart(makeMesh('lynx_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.len * 0.66, 0.008 * S, 1 / (sMid.rx * 1.06), 0, { segX: 6, segY: 3, oval: 0.85 });
    const bellyPatch = makeMesh('lynx_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const spineStripeGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.72, L.halfL * 0.62, {
        segZ: 10, segA: 6, spanAngleDeg: 28, thickness: 0.003 * S, clearance: -0.0005 * S
    });
    bodyPivot.add(makeMesh('lynx_dorsal_stripe', spineStripeGeo, matSpot));
    spineStripeGeo.dispose();

    const scapulaGeo = makeSmoothBlob(0.082 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.78, scaleY: 1.18, scaleZ: 1.15 });
    const haunchGeo = makeSmoothBlob(0.098 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.82, scaleY: 1.16, scaleZ: 1.24 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scap = makeMesh(`lynx_scapula_${side}`, scapulaGeo, matCoat);
        scap.position.set(sgn * (sFront.rx * 0.64), sFront.cy + 0.015 * S, L.frontZ - 0.01 * S);
        bodyPivot.add(scap);
        blendSeamNormals(scap, null, torsoMesh, null, 0.045 * S);

        const haunch = makeMesh(`lynx_haunch_${side}`, haunchGeo, matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.64), sRear.cy + 0.025 * S, L.rearZ + 0.01 * S);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.05 * S);
    }
    scapulaGeo.dispose();
    haunchGeo.dispose();

    const spotDefs = [
        [0.24, 1.05, 0.026], [0.06, 0.88, 0.030], [-0.14, 1.12, 0.028],
        [-0.30, 0.92, 0.024], [0.18, -1.02, 0.027], [-0.04, -0.94, 0.031],
        [-0.22, -1.16, 0.025], [-0.34, -0.82, 0.022]
    ];
    for (let i = 0; i < spotDefs.length; i++) {
        const [zFrac, ang, rSpot] = spotDefs[i];
        const frame = torsoSpec.evalSurfaceFrameAt(zFrac * L.halfL * 1.4, ang, 0.001 * S);
        const spotGeo = makeSmoothBlob(rSpot * S, { wSeg: 6, hSeg: 5, amp: 0.05, scaleX: 0.42, scaleY: 1.0, scaleZ: 1.25, seed: i + 11 });
        const spotMesh = makeMesh(`lynx_flank_spot_${i + 1}`, spotGeo, matSpot, false);
        spotMesh.position.set(...frame.pos);
        spotMesh.rotation.set(...frame.rotLongitudinal);
        bodyPivot.add(spotMesh);
        spotGeo.dispose();
    }

    const headSpec = {
        headProfile: 'feline',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.018 * S,
        browRidge: 0.014 * S,
        cheekboneFlare: 0.022 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'lynx_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.112 * S, rMid: 0.095 * S, rTip: 0.080 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    const jabotGeoA = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.15, scaleY: 1.05, scaleZ: 0.82 });
    const jabotInfoA = neckRes.evalNeckSurfaceAt(0.26, Math.PI, -0.014 * S);
    const jabotA = makeMesh('lynx_chest_ruff_lower', jabotGeoA, matBelly);
    jabotA.position.set(...jabotInfoA.localPos);
    jabotA.rotation.x = jabotInfoA.rotX;
    jabotInfoA.bone.add(jabotA);
    jabotGeoA.dispose();

    const jabotGeoB = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.12, scaleY: 0.95, scaleZ: 0.78 });
    const jabotInfoB = neckRes.evalNeckSurfaceAt(0.56, Math.PI, -0.010 * S);
    const jabotB = makeMesh('lynx_chest_ruff_upper', jabotGeoB, matBelly);
    jabotB.position.set(...jabotInfoB.localPos);
    jabotB.rotation.x = jabotInfoB.rotX;
    jabotInfoB.bone.add(jabotB);
    jabotGeoB.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-48, 48], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pose_offset', [0.08, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('lynx_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, trim: matSpot, horn: matClaw, nostril: matNose, trimDark: matSpot
    }, {
        faceHost: headOffset, archetypeRole: 'feline', irisColor: eyeHex,
        pupilShape: 'slit', hasArticulatedJaw: true, fangPairs: 1
    });

    const ruffScale = L.tuftScale;
    const ruffGeo = makeBeveledExtrude([
        [-0.032 * S * ruffScale, 0.025 * S],
        [0.036 * S * ruffScale, 0.020 * S],
        [0.046 * S * ruffScale, -0.045 * S * ruffScale],
        [0.010 * S * ruffScale, -0.088 * S * ruffScale],
        [-0.028 * S * ruffScale, -0.042 * S * ruffScale]
    ], 0.026 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S });
    const ruffTipGeo = makeSmoothBlob(0.018 * S * ruffScale, { wSeg: 6, hSeg: 6, amp: 0.03, scaleX: 1.0, scaleY: 1.35, scaleZ: 0.65 });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ruffPt = evalCreatureHeadPoint(headSpec, 0.42, sgn * 106, -0.008 * S);
        const ruffMesh = makeMesh(`lynx_cheek_ruff_${side}`, ruffGeo, matBelly);
        ruffMesh.position.set(ruffPt[0], ruffPt[1] - 0.008 * S, ruffPt[2] + 0.006 * S);
        ruffMesh.rotation.set(0.10, sgn * 0.56, sgn * 0.22);
        headOffset.add(ruffMesh);

        const ruffTip = makeMesh(`lynx_cheek_ruff_tip_${side}`, ruffTipGeo, matSpot, false);
        ruffTip.position.set(sgn * 0.010 * S * ruffScale, -0.068 * S * ruffScale, 0.005 * S);
        ruffMesh.add(ruffTip);
    }
    ruffGeo.dispose();
    ruffTipGeo.dispose();

    const browStripeGeo = makeSmoothBlob(0.014 * S, { wSeg: 6, hSeg: 5, amp: 0.02, scaleX: 0.45, scaleY: 0.55, scaleZ: 2.1 });
    for (const [tag, az] of [['l', 16], ['r', -16]]) {
        const bp = evalCreatureHeadPoint(headSpec, 0.40, az, -0.002 * S);
        const bStripe = makeMesh(`lynx_brow_stripe_${tag}`, browStripeGeo, matSpot, false);
        bStripe.position.set(...bp);
        headOffset.add(bStripe);
    }
    browStripeGeo.dispose();

    const earH = 0.135 * S * (0.85 + 0.15 * ruffScale);
    const earGeo = makeBeveledExtrude([
        [-0.044 * S, 0], [0.044 * S, 0], [0.020 * S, earH * 0.68], [0, earH], [-0.022 * S, earH * 0.68]
    ], 0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S });
    const innerEarGeo = makeBeveledExtrude([
        [-0.026 * S, 0.012 * S], [0.026 * S, 0.012 * S], [0, earH * 0.78]
    ], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S });
    const tuftH = 0.068 * S * ruffScale;
    const tuftGeo = makeTaperedTube(
        [[0, 0, 0], [0, tuftH * 0.55, -0.006 * S], [0, tuftH, -0.016 * S]],
        [0.013 * S, 0.008 * S, 0.002 * S],
        6, 6, { capEnds: true }
    );

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.24, sgn * 44, -0.014 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 22], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? -0.34 : 0.18;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [-0.08, sgn * 0.22, tiltZ], [0, 0, 0], { isPreview: false });

        const earMesh = makeMesh(`lynx_ear_${side}`, earGeo, matCoat);
        earMesh.position.set(0, -0.010 * S, 0);
        earOff.add(earMesh);

        const innerEar = makeMesh(`lynx_inner_ear_${side}`, innerEarGeo, matInnerEar, false);
        innerEar.position.set(0, -0.006 * S, 0.008 * S);
        earOff.add(innerEar);

        const earTuft = makeMesh(`lynx_ear_tuft_${side}`, tuftGeo, matSpot);
        earTuft.position.set(0, earH - 0.022 * S, 0);
        earOff.add(earTuft);
    }
    earGeo.dispose();
    innerEarGeo.dispose();
    tuftGeo.dispose();

    const deg = Math.PI / 180;
    const legPairLens = { f: L.hipY, r: L.hipY };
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
        const totalDrop = (L.hipY + originY - 0.044 * S) / Math.max(0.6, cosSum);
        legPairLens[prefix] = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.068 : 0.078) * S,
                rJoint: 0.048 * S,
                rEnd: 0.038 * S,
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

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'feline_paw', {
                primary: matBelly, skin: matCoat, claw: matClaw, pad: matPad
            }, { scale: S * 1.18 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S, style: 'terrestrial', name: 'lynx_bobtail',
        zAttach: -L.halfL * 0.82,
        points: [[0, 0, 0], [0, 0.025 * S, -0.095 * S], [0, 0.062 * S, -0.175 * S]],
        radii: [0.044 * S, 0.048 * S, 0.036 * S],
        boneCount: 2, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-40, 40] } });
    }
    const tailTipGeo = makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 0.96, scaleY: 1.02, scaleZ: 1.25 });
    const tailTip = makeMesh('lynx_tail_black_tip', tailTipGeo, matSpot);
    tailTip.position.set(0, 0.004 * S, -0.018 * S);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    if (L.gearTier >= 1) {
        const collarPts = [];
        const rCollarX = 0.116 * S;
        const rCollarZ = 0.104 * S;
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([Math.sin(a) * rCollarX, 0.035 * S - Math.cos(a) * 0.018 * S, Math.cos(a) * rCollarZ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.016 * S, 16, 8, { closed: true, profile: 'strap' });
        neckRes.bones[0].add(markNamedPart(makeMesh('lynx_tracker_collar', collarGeo, matLeather)));
        collarGeo.dispose();

        const buckleGeo = makeRoundedBox(0.032 * S, 0.034 * S, 0.016 * S, 0.006 * S, 1, 2.4);
        const buckle = makeMesh('lynx_collar_buckle', buckleGeo, matMetal);
        buckle.position.set(0.045 * S, 0.020 * S, rCollarZ * 0.96);
        buckle.rotation.y = 0.36;
        neckRes.bones[0].add(buckle);
        buckleGeo.dispose();

        const beaconBodyGeo = makeRoundedBox(0.036 * S, 0.030 * S, 0.022 * S, 0.008 * S, 1, 2.4);
        const beaconBody = makeMesh('lynx_beacon_housing', beaconBodyGeo, matMetal);
        beaconBody.position.set(-0.026 * S, 0.012 * S, rCollarZ + 0.008 * S);
        beaconBody.rotation.y = -0.22;
        neckRes.bones[0].add(beaconBody);
        beaconBodyGeo.dispose();

        const beaconLensGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        const beaconLens = makeMesh('lynx_beacon_lens', beaconLensGeo, matBeacon, false);
        beaconLens.position.set(0, 0, 0.010 * S);
        beaconBody.add(beaconLens);
        beaconLensGeo.dispose();
    }

    if (L.gearTier >= 2) {
        const harnessGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.14 * S, L.saddleZ + 0.14 * S, {
            segZ: 8, segA: 10, spanAngleDeg: 135, thickness: 0.012 * S, clearance: 0.004 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('lynx_scout_harness', harnessGeo, matLeather)));
        harnessGeo.dispose();

        buildSaddleBedroll('lynx_scout_roll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matMetal }, {
            scale: S * 0.72, zCenter: L.saddleZ - 0.06 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const pouchFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ + 0.02 * S, 1.32, 0.022 * S);
        const pouchGeo = makeRoundedBox(0.048 * S, 0.072 * S, 0.088 * S, 0.012 * S, 2, 2.3);
        const pouch = makeMesh('lynx_scout_pouch_l', pouchGeo, matLeather);
        pouch.position.set(...pouchFrame.pos);
        pouch.rotation.set(...pouchFrame.rotLongitudinal);
        bodyPivot.add(pouch);
        pouchGeo.dispose();

        const claspGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.020 * S, 0.004 * S, 1, 2.4);
        const clasp = makeMesh('lynx_pouch_clasp_l', claspGeo, matMetal);
        clasp.position.set(0.022 * S, 0.006 * S, 0);
        pouch.add(clasp);
        claspGeo.dispose();
    }

    const headTopPt = evalCreatureHeadPoint(headSpec, 0.30, 0, 0.012 * S);
    addSocket('head_top', headOffset, headTopPt, [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawHost) ? faceRes.jawHost : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.032 * S, L.headLen * 0.80];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_lynx_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_lynx_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legPairLens.f + legPairLens.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legPairLens.f.toFixed(4)),
            rearLegLength: Number(legPairLens.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}