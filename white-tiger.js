// Asset: white_tiger | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02B quadruped_mount) | Rig: quadruped_creature
// Vinyl-stylized White Tiger with sculpted 3D stripes, feline craniofacial rig, and tiered Baihu guardian regalia.

export const meta = {
    id: 'white_tiger',
    name: 'White Tiger',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_sockets', 'rideable_mount'],
    sceneTags: ['tiger', 'white_tiger', 'feline', 'wildlife', 'quadruped', 'predator', 'baihu'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_white', options: ['royal_white', 'snow_spirit', 'bengal_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.36, min: 1.20, max: 1.52, step: 0.04 },
        gearTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 3, step: 1 },
        maneFluff: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal White Tiger', values: { colorway: 'royal_white', accentColor: '', bodyLength: 1.36, gearTier: 1, maneFluff: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Cub', values: { colorway: 'royal_white', accentColor: '', bodyLength: 1.20, gearTier: 0, maneFluff: 0.80, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Mythic Baihu Guardian', values: { colorway: 'royal_white', accentColor: '#FF9E2C', bodyLength: 1.52, gearTier: 3, maneFluff: 1.25, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Spirit Tiger', values: { colorway: 'snow_spirit', accentColor: '#00E5FF', bodyLength: 1.40, gearTier: 2, maneFluff: 1.10, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Golden Bengal', values: { colorway: 'bengal_gold', accentColor: '', bodyLength: 1.44, gearTier: 0, maneFluff: 0.90, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['snow_leopard', 'asian_bamboo_grove', 'jade_guardian_lantern', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, blendSeamNormals,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff,
        makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeSmoothBlob, makeTaperedTube, makeCurvedPatch, makeLatheProfile,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_white', 'snow_spirit', 'bengal_gold'], 'royal_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.20, 1.52, 1.36);
    const gearTier = clampInt(options.gearTier, 0, 3, 1);
    const maneFluff = clamp(options.maneFluff, 0.75, 1.30, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, gearTier, maneFluff, nightMode, scale: S });

    const PALETTES = {
        royal_white: {
            coat: '#F1F3F6', belly: '#FFF9F0', stripe: '#282E36', nose: '#E8969A',
            cloth: '#B8323F', metal: '#D4A24C', eye: '#38BDF8', gem: '#38BDF8'
        },
        snow_spirit: {
            coat: '#E6F0FA', belly: '#F7FBFF', stripe: '#2C3A52', nose: '#D99BA8',
            cloth: '#2E5B9A', metal: '#B8C4D0', eye: '#00E5FF', gem: '#00E5FF'
        },
        bengal_gold: {
            coat: '#DE8536', belly: '#F9EBD6', stripe: '#241B17', nose: '#D8827E',
            cloth: '#9E2F3A', metal: '#D4A24C', eye: '#F59E0B', gem: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_white;
    const gemHex = resolveHex(accentColor, pal.gem);
    const eyeHex = resolveHex(accentColor, pal.eye);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.255 * S,
        chestRy: 0.275 * S,
        hipY: 0.72 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.01 * S,
        headLen: 0.38 * S,
        craniumW: 0.255 * S,
        craniumH: 0.235 * S,
        neckH: 0.23 * S,
        neckFwd: 0.26 * S,
        fluff: maneFluff,
        gearTier
    });

    const matCoat = makeMat('mat_tiger_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_tiger_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.72, metalness: 0.01, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matStripe = makeMat('mat_tiger_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.76, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matNose = makeMat('mat_tiger_nose', 'organic_skin', {
        color: pal.nose, roughness: 0.38, metalness: 0.02
    });
    const matTeeth = makeMat('mat_tiger_teeth', 'secondary_trim', {
        color: '#F5EFE2', roughness: 0.28, metalness: 0.04, microKind: 'horn_bone'
    });
    const matGum = makeMat('mat_tiger_gum', 'organic_skin', {
        color: '#8E4850', roughness: 0.44, metalness: 0.02
    });
    const matCloth = makeMat('mat_tiger_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_tiger_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGem = makeMat('mat_tiger_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_white;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_tiger_coat) matByName.mat_tiger_coat.color.set(p.coat);
        if (matByName.mat_tiger_belly) matByName.mat_tiger_belly.color.set(p.belly);
        if (matByName.mat_tiger_stripe) matByName.mat_tiger_stripe.color.set(p.stripe);
        if (matByName.mat_tiger_nose) matByName.mat_tiger_nose.color.set(p.nose);
        if (matByName.mat_tiger_cloth) matByName.mat_tiger_cloth.color.set(p.cloth);
        if (matByName.mat_tiger_metal) matByName.mat_tiger_metal.color.set(p.metal);
        if (matByName.mat_tiger_gem) {
            matByName.mat_tiger_gem.color.set(g);
            setDayEmissive(matByName.mat_tiger_gem, g, 0.22);
            setNightEmissive(matByName.mat_tiger_gem, g, 1.4);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-16, 16] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.90, 0.03 * S, {
        proportionMode: 'chibi_steed',
        dorsalRidge: 0.03,
        sternalKeel: 0.14,
        bellyFlat: 0.16,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.05, flankTuck: 0.14, haunchFlare: 0.15 }
    });
    const torsoMesh = markNamedPart(makeMesh('tiger_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 22, radialSeg: 18 }), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Muscular scapula & haunch masses blended seamlessly into static torso
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scap = makeMesh(`tiger_scapula_${side}`, makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.65, scaleY: 1.05, scaleZ: 1.15 }), matCoat);
        scap.position.set(sgn * (sFront.rx * 0.72), sFront.cy + 0.02 * S, L.frontZ - 0.02 * S);
        bodyPivot.add(scap);
        blendSeamNormals(scap, null, torsoMesh, null, 0.06 * S);

        const haunch = makeMesh(`tiger_haunch_${side}`, makeSmoothBlob(0.145 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.68, scaleY: 1.10, scaleZ: 1.18 }), matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.72), sRear.cy + 0.01 * S, L.rearZ + 0.02 * S);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.06 * S);
    }

    // Countershaded plush cream ventral belly patches & chest ruff
    const bellyZones = [-0.52, -0.18, 0.18, 0.50];
    for (let i = 0; i < bellyZones.length; i++) {
        const zVal = bellyZones[i] * L.halfL;
        const sl = torsoSpec.evalAtZ(zVal);
        const patch = makeMesh(
            `tiger_belly_patch_${i}`,
            makeCurvedPatch(sl.rx * 1.28, L.len * 0.24, 0.014 * S, 1.8 / S, 0.3 / S, { segX: 6, segY: 3, oval: 0.65 }),
            matBelly
        );
        patch.position.set(0, sl.botY + 0.008 * S, zVal);
        patch.rotation.x = Math.PI * 0.5;
        bodyPivot.add(patch);
    }

    const chestRuffPos = torsoSpec.evalSurfaceAt(L.halfL * 0.76, Math.PI * 0.86, 0.005 * S);
    const chestRuff = makeMesh(
        'tiger_chest_ruff',
        makeSmoothBlob(0.145 * S * L.fluff, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.12, scaleY: 0.96, scaleZ: 0.78 }),
        matBelly
    );
    chestRuff.position.set(chestRuffPos[0], chestRuffPos[1] + 0.04 * S, chestRuffPos[2] + 0.015 * S);
    bodyPivot.add(chestRuff);

    // Sculpted 3D dorsal-to-flank tiger stripes hugging torsoSpec surface
    const stripeSpecs = [
        { zFrac: 0.56, spanDeg: 102, rMid: 0.017 * S, skewZ: -0.02 * S },
        { zFrac: 0.34, spanDeg: 112, rMid: 0.019 * S, skewZ: -0.03 * S },
        { zFrac: 0.12, spanDeg: 115, rMid: 0.020 * S, skewZ: -0.02 * S },
        { zFrac: -0.10, spanDeg: 112, rMid: 0.019 * S, skewZ: 0.02 * S },
        { zFrac: -0.32, spanDeg: 108, rMid: 0.018 * S, skewZ: 0.03 * S },
        { zFrac: -0.54, spanDeg: 96, rMid: 0.016 * S, skewZ: 0.02 * S }
    ];
    for (let i = 0; i < stripeSpecs.length; i++) {
        const sp = stripeSpecs[i];
        const zCenter = sp.zFrac * L.halfL;
        const pts = [];
        const rads = [];
        const samples = 7;
        for (let k = 0; k < samples; k++) {
            const t = (k / (samples - 1)) * 2 - 1;
            const ang = (t * sp.spanDeg * Math.PI) / 180;
            const zCur = clamp(zCenter + Math.abs(t) * sp.skewZ, -L.halfL * 0.80, L.halfL * 0.80, zCenter);
            pts.push(torsoSpec.evalSurfaceAt(zCur, ang, 0.002 * S));
            const taper = Math.sin(((k + 0.5) / samples) * Math.PI);
            rads.push(Math.max(0.004 * S, sp.rMid * (0.35 + 0.65 * taper)));
        }
        const stripeGeo = makeTaperedTube(pts, rads, 14, 6, { profile: 'd_trim', aspect: 0.36, capEnds: true });
        bodyPivot.add(makeMesh(`tiger_stripe_band_${i}`, stripeGeo, matStripe));
    }

    // Neck + Head + Craniofacial Features
    const headSpec = {
        headProfile: 'feline',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.135 * S,
        snoutH: 0.11 * S,
        snoutDrop: 0.022 * S,
        browRidge: 0.10,
        orbitIndent: 0.08,
        cheekboneFlare: 0.16
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'tiger_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.145 * S,
        rMid: 0.132 * S,
        rTip: 0.118 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    // Dorsal neck ruff stripe accents mounted via evalNeckAt
    for (let i = 0; i < 2; i++) {
        const u = 0.25 + i * 0.34;
        const info = neckRes.evalNeckAt(u, 0.004 * S);
        const nStripe = makeMesh(
            `tiger_neck_stripe_${i}`,
            makeRoundedBox(0.11 * S, 0.018 * S, 0.032 * S, 0.006 * S, 1, 2.3),
            matStripe
        );
        nStripe.position.set(...info.localPos);
        info.bone.add(nStripe);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('tiger_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(
        headSpec,
        headMesh,
        headPivot,
        {
            skin: matCoat,
            primary: matCoat,
            trim: matStripe,
            nostril: matNose,
            trimDark: matStripe,
            gum: matGum,
            teeth: matTeeth,
            tongue: matNose
        },
        {
            faceHost: headOffset,
            archetypeRole: 'feline',
            irisColor: eyeHex,
            pupilShape: 'slit',
            browFierceness: 0.65,
            hasArticulatedJaw: true,
            fangPairs: 2,
            jawOpenRatio: nightMode ? 0.28 : 0.08
        }
    );

    // Forehead "王" (King) tiger markings conformed along crown
    const crownBars = [0.26, 0.38, 0.50];
    for (let i = 0; i < crownBars.length; i++) {
        const u = crownBars[i];
        const halfDeg = i === 1 ? 26 : 32;
        const pts = [];
        for (let k = -2; k <= 2; k++) {
            pts.push(evalCreatureHeadPoint(headSpec, u, (k / 2) * halfDeg, 0.002 * S));
        }
        headOffset.add(makeMesh(`tiger_wang_bar_${i}`, makeTaperedTube(pts, 0.0085 * S, 8, 5, { profile: 'd_trim', aspect: 0.42 }), matStripe));
    }
    const wangSpinePts = [
        evalCreatureHeadPoint(headSpec, 0.24, 0, 0.003 * S),
        evalCreatureHeadPoint(headSpec, 0.38, 0, 0.003 * S),
        evalCreatureHeadPoint(headSpec, 0.52, 0, 0.003 * S)
    ];
    headOffset.add(makeMesh('tiger_wang_spine', makeTaperedTube(wangSpinePts, 0.0085 * S, 8, 5, { profile: 'd_trim', aspect: 0.42 }), matStripe));

    // Articulated rounded tiger ears with iconic white back-of-ear ocelli spots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earRoot = evalCreatureHeadPoint(headSpec, 0.22, sgn * 56, -0.012 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earRoot, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: [-22, 22] }
        }));
        const earOuter = makeMesh(
            `tiger_ear_outer_${side}`,
            makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.92, scaleY: 0.96, scaleZ: 0.44 }),
            matStripe
        );
        earOuter.position.set(sgn * 0.012 * S, 0.032 * S, -0.004 * S);
        earOuter.rotation.set(-0.18, sgn * 0.22, -sgn * 0.28);
        earPivot.add(earOuter);

        const earInner = makeMesh(
            `tiger_ear_inner_${side}`,
            makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.85, scaleY: 0.88, scaleZ: 0.35 }),
            matNose
        );
        earInner.position.set(sgn * 0.014 * S, 0.028 * S, 0.010 * S);
        earInner.rotation.set(-0.18, sgn * 0.22, -sgn * 0.28);
        earPivot.add(earInner);

        const earSpot = makeMesh(
            `tiger_ear_ocellus_${side}`,
            makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.95, scaleY: 0.85, scaleZ: 0.32 }),
            matCoat
        );
        earSpot.position.set(sgn * 0.010 * S, 0.034 * S, -0.022 * S);
        earSpot.rotation.set(-0.18, sgn * 0.22, -sgn * 0.28);
        earPivot.add(earSpot);

        // Plush feline cheek ruffs & whisker tufts (subtle natural asymmetry on right cheek tuft)
        const cheekPos = evalCreatureHeadPoint(headSpec, 0.36, sgn * 96, -0.008 * S);
        const fluffBoost = side === 'r' ? 1.08 : 1.0;
        const cheekRuff = makeMesh(
            `tiger_cheek_ruff_${side}`,
            makeSmoothBlob(0.068 * S * L.fluff * fluffBoost, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 0.72, scaleY: 0.85, scaleZ: 1.05 }),
            matBelly
        );
        cheekRuff.position.set(cheekPos[0], cheekPos[1] - 0.028 * S, cheekPos[2] - 0.012 * S);
        headOffset.add(cheekRuff);

        const whiskerRoot = evalCreatureHeadPoint(headSpec, 0.74, sgn * 84, -0.004 * S);
        for (let w = 0; w < 2; w++) {
            const yOff = (w - 0.5) * 0.016 * S;
            const wPts = [
                [whiskerRoot[0], whiskerRoot[1] + yOff, whiskerRoot[2]],
                [whiskerRoot[0] + sgn * 0.055 * S, whiskerRoot[1] + yOff - 0.006 * S, whiskerRoot[2] + 0.010 * S],
                [whiskerRoot[0] + sgn * 0.105 * S, whiskerRoot[1] + yOff - 0.018 * S, whiskerRoot[2] - 0.006 * S]
            ];
            headOffset.add(makeMesh(`tiger_whisker_${side}_${w}`, makeTaperedTube(wPts, [0.0045 * S, 0.003 * S, 0.0014 * S], 6, 4), matBelly));
        }
    }

    // Quadruped Legs (Strict +X Rotation Sign Law & flat ground planting)
    const deg = Math.PI / 180;
    const legDrops = {};
    const frontLegs = [];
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
        const totalDrop = (L.hipY + originY - 0.052 * S) / Math.max(0.6, cosSum);
        legDrops[prefix] = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.095 : 0.102) * S,
                rJoint: 0.066 * S,
                rEnd: 0.054 * S,
                chubbyFlare: 0.22,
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

            // Sculpted stripe band on upper leg
            const legStripe = makeMesh(
                `tiger_leg_stripe_${prefix}${side}`,
                makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.56, clearance: 0.004 * S, flareTop: 0.002 * S, flareBot: 0.002 * S, radialSeg: 10 }),
                matStripe
            );
            leg.upperAttachFrame.add(legStripe);

            if (isFront) frontLegs.push({ side, leg });

            const paw = makeSculptedPawOrHoof(
                `paw_${prefix}${side}`,
                'feline_paw',
                { primary: matBelly, claw: matTeeth, pad: matNose },
                { scale: S * 1.05 }
            );
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);
        }
    }

    // Long expressive S-curved feline tail with dark stripe rings
    const rTailBase = 0.044 * S * Math.min(1.15, L.fluff);
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        style: 'terrestrial',
        name: 'tiger_tail',
        zAttach: -L.halfL * 0.80,
        points: [
            [0, 0, 0],
            [0, -0.09 * S, -0.28 * S],
            [0, -0.14 * S, -0.56 * S],
            [0, -0.02 * S, -0.82 * S]
        ],
        radii: [rTailBase, rTailBase * 0.88, rTailBase * 0.78, rTailBase * 0.62],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (let i = 0; i < tailRes.bones.length; i++) {
        const b = tailRes.bones[i];
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-28, 32], y: [-40, 40] }
        });
        const ring = makeMesh(
            `tiger_tail_ring_${i}`,
            makeRoundedBox(rTailBase * 1.82, rTailBase * 1.82, 0.048 * S, 0.014 * S, 1, 2.5),
            matStripe
        );
        ring.position.set(0, 0, -0.09 * S);
        b.add(ring);
    }
    const tailTip = makeMesh(
        'tiger_tail_tip',
        makeSmoothBlob(rTailBase * 0.82, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.9, scaleY: 0.9, scaleZ: 1.55 }),
        matStripe
    );
    tailTip.position.set(0, 0, 0);
    tailRes.tipBone.add(tailTip);

    // Tiered Guardian Regalia (gearTier: 1..3) with Hero Asymmetry
    if (L.gearTier >= 1) {
        const neckCollarInfo = neckRes.evalNeckSurfaceAt(0.20, Math.PI, 0.008 * S);
        const collarPts = [];
        for (let k = 0; k <= 12; k++) {
            const ang = (k / 12) * Math.PI * 2;
            const cInfo = neckRes.evalNeckSurfaceAt(0.20, ang, 0.008 * S);
            collarPts.push(cInfo.localPos);
        }
        const collarMesh = makeMesh(
            'tiger_guardian_collar',
            makeTaperedTube(collarPts, 0.022 * S, 18, 6, { closed: true }),
            matCloth
        );
        neckCollarInfo.bone.add(collarMesh);

        // Asymmetric hero brass spirit bell + crimson tassel on left chest
        const bellInfo = neckRes.evalNeckSurfaceAt(0.18, Math.PI * 0.88, 0.026 * S);
        const rBell = 0.042 * S;
        const bellProfile = [
            [0, -rBell], [rBell * 0.72, -rBell * 0.85], [rBell, -rBell * 0.2],
            [rBell * 0.92, rBell * 0.55], [rBell * 0.45, rBell * 0.92], [0, rBell]
        ];
        const bellMesh = markNamedPart(makeMesh('tiger_spirit_bell', makeLatheProfile(bellProfile, 12), matMetal));
        bellMesh.position.set(bellInfo.localPos[0] + 0.032 * S, bellInfo.localPos[1] - 0.028 * S, bellInfo.localPos[2] + 0.015 * S);
        bellInfo.bone.add(bellMesh);

        const tassel = makeMesh(
            'tiger_collar_tassel',
            makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.7, scaleY: 1.7, scaleZ: 0.7 }),
            matCloth
        );
        tassel.position.set(bellInfo.localPos[0] + 0.068 * S, bellInfo.localPos[1] - 0.065 * S, bellInfo.localPos[2] + 0.010 * S);
        tassel.rotation.z = 0.24;
        bellInfo.bone.add(tassel);

        // Hero asymmetric right brow scar
        const scarPts = [
            evalCreatureHeadPoint(headSpec, 0.42, -36, 0.003 * S),
            evalCreatureHeadPoint(headSpec, 0.50, -42, 0.003 * S),
            evalCreatureHeadPoint(headSpec, 0.58, -46, 0.003 * S)
        ];
        headOffset.add(makeMesh('tiger_brow_scar_r', makeTaperedTube(scarPts, [0.003 * S, 0.0055 * S, 0.0025 * S], 6, 4), matNose));
    }

    if (L.gearTier >= 2) {
        // Conformed ceremonial saddle cloth (seat clearance preserved)
        const saddleCloth = markNamedPart(makeMesh(
            'tiger_ceremonial_cloth',
            makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.20 * S, { spanAngleDeg: 108, thickness: 0.018 * S, clearance: 0.008 * S }),
            matCloth
        ));
        bodyPivot.add(saddleCloth);

        const trimBand = makeMesh(
            'tiger_cloth_trim',
            makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.17 * S, L.saddleZ + 0.17 * S, { spanAngleDeg: 112, thickness: 0.010 * S, clearance: 0.016 * S }),
            matMetal
        );
        bodyPivot.add(trimBand);

        // Hero asymmetric left shoulder pauldron + glowing spirit gem
        const pauldronFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.02 * S, Math.PI * 0.34, 0.014 * S);
        const pauldron = markNamedPart(makeMesh(
            'tiger_pauldron_l',
            makeCurvedPatch(0.20 * S, 0.18 * S, 0.022 * S, 2.2 / S, 1.4 / S, { segX: 8, segY: 6, oval: 0.5 }),
            matMetal
        ));
        pauldron.position.set(...pauldronFrame.pos);
        pauldron.rotation.set(0.10, Math.PI * 0.44, -0.35);
        bodyPivot.add(pauldron);

        const rGem = 0.030 * S;
        const pauldronGem = markNamedPart(makeMesh(
            'tiger_pauldron_gem_l',
            makeSmoothBlob(rGem, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.65, scaleY: 1.15, scaleZ: 1.15 }),
            matGem
        ));
        pauldronGem.position.set(pauldronFrame.pos[0] + 0.022 * S, pauldronFrame.pos[1] + 0.010 * S, pauldronFrame.pos[2]);
        bodyPivot.add(pauldronGem);
    }

    if (L.gearTier >= 3) {
        // Mythic Baihu conformed brow crown + spirit gem
        const crown = markNamedPart(makeMesh(
            'tiger_baihu_crown',
            makeConformedHeadArmor(headSpec, { tStart: 0.16, tEnd: 0.56, clearance: 0.012 * S, thickness: 0.016 * S, spanAngleDeg: 66, crestHeight: 0.022 * S }),
            matMetal
        ));
        headOffset.add(crown);

        const browGemPos = evalCreatureHeadPoint(headSpec, 0.44, 0, 0.056 * S);
        const browGem = markNamedPart(makeMesh(
            'tiger_crown_gem',
            makeRoundedBox(0.036 * S, 0.044 * S, 0.026 * S, 0.010 * S, 1, 2.5),
            matGem
        ));
        browGem.position.set(...browGemPos);
        headOffset.add(browGem);

        // Paired guardian forearm bracers
        for (const { side, leg } of frontLegs) {
            const bracer = makeMesh(
                `tiger_bracer_f${side}`,
                makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.25, yEndFrac: 0.78, clearance: 0.012 * S, flareTop: 0.010 * S, flareBot: 0.006 * S, radialSeg: 10 }),
                matMetal
            );
            leg.lowerAttachFrame.add(bracer);
        }
    }

    // Standard Quadruped Sockets & Colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (L.gearTier >= 2 ? 0.036 : 0.016) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.14 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawHost) || headOffset;
    const mouthAnchor = (faceRes && faceRes.jawMouthAnchorLocal) || [0, -0.04 * S, L.headLen * 0.82];
    addSocket('mouth_fx', mouthHost, mouthAnchor, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_tiger_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_tiger_head', type: 'sphere', parentNode: headOffset, layer: 'creature', pad: 0.02 * S });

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
            frontLegLength: Number((legDrops.f || (L.hipY - 0.06 * S)).toFixed(4)),
            rearLegLength: Number((legDrops.r || (L.hipY - 0.06 * S)).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number(((legDrops.r || L.hipY) * 0.22).toFixed(4))
        }
    });
}