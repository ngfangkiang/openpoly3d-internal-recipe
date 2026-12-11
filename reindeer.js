// Asset: reindeer | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Nordic reindeer with branching palmate antlers, winter ruff, and tiered sleigh harness.
// Rig: quadruped_creature (21-bone unified hybrid skeleton, zeroed rest pose, bottom-center).

export const meta = {
    id: 'reindeer',
    name: 'Nordic Reindeer',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['reindeer', 'caribou', 'deer', 'winter', 'arctic', 'nordic', 'holiday', 'quadruped'],
    region: ['nordic', 'arctic'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tundra_chestnut', options: ['tundra_chestnut', 'arctic_frost', 'festive_rudolph'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.24, min: 1.08, max: 1.42, step: 0.06 },
        antlerSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.35, step: 0.1 },
        harnessTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nordic Reindeer', values: { colorway: 'tundra_chestnut', accentColor: '', bodyLength: 1.24, antlerSpan: 1.0, harnessTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Tundra Fawn', values: { colorway: 'tundra_chestnut', accentColor: '', bodyLength: 1.08, antlerSpan: 0.65, harnessTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Stag Regalia', values: { colorway: 'arctic_frost', accentColor: '', bodyLength: 1.42, antlerSpan: 1.35, harnessTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Glowing Nose Guide', values: { colorway: 'festive_rudolph', accentColor: '#FF3B4E', bodyLength: 1.26, antlerSpan: 1.1, harnessTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jingle Bell Runner', values: { colorway: 'festive_rudolph', accentColor: '#FF9E2C', bodyLength: 1.30, antlerSpan: 0.9, harnessTier: 1, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['nordic_winter_sleigh', 'arctic_pine_tree', 'festive_gift_sack', 'snowy_wooden_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeTaperedTube, makeSmoothBlob, makeCurvedPatch, makeLatheProfile, makeRoundedBox,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tundra_chestnut', 'arctic_frost', 'festive_rudolph'], 'tundra_chestnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.08, 1.42, 1.24);
    const antlerSpan = clamp(options.antlerSpan, 0.65, 1.35, 1.0);
    const harnessTier = clampInt(options.harnessTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, antlerSpan, harnessTier, nightMode, scale: S });

    const PALETTES = {
        tundra_chestnut: {
            coat: '#7E5336', ruff: '#EFE5D4', antler: '#DFD1B8', hoof: '#3A2920',
            harness: '#B8323E', trim: '#F2E5C9', leather: '#5A3A22', brass: '#D9A648',
            nose: '#3B251E', glow: '#FF9E2C'
        },
        arctic_frost: {
            coat: '#B6B1A8', ruff: '#F3F7FB', antler: '#E8EEF5', hoof: '#434A54',
            harness: '#2E5FA8', trim: '#E5EFFA', leather: '#473D38', brass: '#C4D0DC',
            nose: '#383E48', glow: '#00E5FF'
        },
        festive_rudolph: {
            coat: '#6B3F24', ruff: '#F3E7D3', antler: '#E3CFA8', hoof: '#2E1F18',
            harness: '#C9323E', trim: '#2E6F40', leather: '#4F2E1A', brass: '#E5B54F',
            nose: '#D92B3A', glow: '#FF3B4E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tundra_chestnut;
    const glowHex = resolveHex(accentColor, pal.glow);
    const noseDayHex = colorway === 'festive_rudolph' ? glowHex : pal.nose;
    const noseDayEmissive = colorway === 'festive_rudolph' ? 0.35 : 0.0;

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.245 * S,
        chestRy: 0.275 * S,
        hipY: 0.78 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: -0.02 * S,
        headLen: 0.40 * S,
        craniumW: 0.185 * S,
        craniumH: 0.20 * S,
        snoutW: 0.096 * S,
        snoutH: 0.102 * S,
        neckH: 0.44 * S,
        neckFwd: 0.28 * S,
        headPitch: 0.74,
        antlerS: antlerSpan * S,
        harnessTier
    });

    const matCoat = makeMat('mat_reindeer_coat', 'organic_skin', { color: pal.coat, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm' });
    const matRuff = makeMat('mat_reindeer_ruff', 'cloth_accent', { color: pal.ruff, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm' });
    const matAntler = makeMat('mat_reindeer_antler', 'stone_mineral', { color: pal.antler, roughness: 0.72, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm' });
    const matHoof = makeMat('mat_reindeer_hoof', 'secondary_trim', { color: pal.hoof, roughness: 0.44, metalness: 0.04, aoMode: 'warm' });
    const matHarness = makeMat('mat_reindeer_harness', 'primary_surface', { color: pal.harness, roughness: 0.74, metalness: 0.02, microKind: 'cloth', aoMode: 'warm' });
    const matTrim = makeMat('mat_reindeer_trim', 'cloth_accent', { color: pal.trim, roughness: 0.78, metalness: 0.02, microKind: 'cloth', aoMode: 'warm' });
    const matLeather = makeMat('mat_reindeer_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather', aoMode: 'warm' });
    const matBrass = makeMat('mat_reindeer_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matNose = makeMat('mat_reindeer_nose', 'emissive_core', {
        color: noseDayHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : noseDayEmissive,
        dayEmissive: glowHex, dayEmissiveIntensity: noseDayEmissive,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_nordic_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = pal.harness;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.035;
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const len = i % 2 === 0 ? r * 0.68 : r * 0.46;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len);
            ctx.stroke();
        }
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tundra_chestnut;
        const g = rHex(applied.accentColor, p.glow);
        const isRudolph = applied.colorway === 'festive_rudolph';
        if (matByName.mat_reindeer_coat) matByName.mat_reindeer_coat.color.set(p.coat);
        if (matByName.mat_reindeer_ruff) matByName.mat_reindeer_ruff.color.set(p.ruff);
        if (matByName.mat_reindeer_antler) matByName.mat_reindeer_antler.color.set(p.antler);
        if (matByName.mat_reindeer_hoof) matByName.mat_reindeer_hoof.color.set(p.hoof);
        if (matByName.mat_reindeer_harness) matByName.mat_reindeer_harness.color.set(p.harness);
        if (matByName.mat_reindeer_trim) matByName.mat_reindeer_trim.color.set(p.trim);
        if (matByName.mat_reindeer_leather) matByName.mat_reindeer_leather.color.set(p.leather);
        if (matByName.mat_reindeer_brass) matByName.mat_reindeer_brass.color.set(p.brass);
        if (matByName.mat_reindeer_nose) {
            matByName.mat_reindeer_nose.color.set(isRudolph || applied.nightMode ? g : p.nose);
            setDayEmissive(matByName.mat_reindeer_nose, g, isRudolph ? 0.35 : 0.0);
            setNightEmissive(matByName.mat_reindeer_nose, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.86, 0.94, 0.045 * S, {
        proportionMode: 'chibi_steed', dorsalRidge: 0.035, sternalKeel: 0.14, bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.12, flankTuck: 0.10, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('reindeer_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.56);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.62);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.18, L.len * 0.54, 0.016 * S, 2.2 / S, 0.4 / S, { segX: 6, segY: 3, oval: 0.72 });
    const bellyPatch = makeMesh('reindeer_belly_ruff', bellyGeo, matRuff);
    bellyPatch.position.set(0, sMid.botY + 0.010 * S, -0.02 * S);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const rumpGeo = makeCurvedPatch(sRear.rx * 1.12, sRear.ry * 0.92, 0.014 * S, 2.4 / S, 1.4 / S, { segX: 6, segY: 3, oval: 0.85 });
    const rumpPatch = makeMesh('reindeer_rump_patch', rumpGeo, matRuff);
    rumpPatch.position.set(0, sRear.cy + 0.01 * S, -L.halfL * 0.82);
    rumpPatch.rotation.y = Math.PI;
    bodyPivot.add(rumpPatch);
    rumpGeo.dispose();

    for (const [idx, [ox, oy, oz, rTuft, sx, sy, sz]] of [
        [0, sFront.cy - 0.02 * S, L.halfL * 0.76, 0.14 * S, 1.12, 1.08, 0.85],
        [-0.085 * S, sFront.cy - 0.06 * S, L.halfL * 0.70, 0.105 * S, 0.95, 1.05, 0.82],
        [0.085 * S, sFront.cy - 0.06 * S, L.halfL * 0.70, 0.105 * S, 0.95, 1.05, 0.82]
    ].entries()) {
        const ruffGeo = makeSmoothBlob(rTuft, { wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 5), amp: 0.07, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + idx * 7 });
        const ruffMesh = makeMesh(`reindeer_chest_ruff_${idx}`, ruffGeo, matRuff);
        ruffMesh.position.set(ox, oy, oz);
        bodyPivot.add(ruffMesh);
        ruffGeo.dispose();
    }

    const headSpec = {
        headProfile: 'equine_horse', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: L.snoutW, snoutH: L.snoutH, snoutDrop: 0.03 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'reindeer_neck', zNeck: L.halfL * 0.82,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.145 * S, rMid: 0.115 * S, rTip: 0.085 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (const [idx, [uFrac, rThroat]] of [[0.20, 0.095 * S], [0.44, 0.082 * S], [0.66, 0.066 * S]].entries()) {
        const info = neckRes.evalNeckSurfaceAt(uFrac, Math.PI, -0.012 * S);
        const tuftGeo = makeSmoothBlob(rThroat, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.08, freq: 3.1, scaleX: 1.05, scaleY: 1.18, scaleZ: 0.78, seed: 71 + idx * 11 });
        const tuft = makeMesh(`reindeer_throat_ruff_${idx}`, tuftGeo, matRuff);
        tuft.position.set(...info.localPos);
        tuft.rotation.x = info.rotX;
        info.bone.add(tuft);
        tuftGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('reindeer_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matCoat, trim: matHoof }, {
        faceHost: headOffset, archetypeRole: 'equine_horse', pupilShape: 'horizontal', hasArticulatedJaw: false
    });

    const nosePt = evalCreatureHeadPoint(headSpec, 0.96, 0, 0.008 * S);
    const rNose = 0.036 * S;
    const noseGeo = makeSmoothBlob(rNose, { wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6), amp: 0.02, freq: 2.0, scaleX: 1.12, scaleY: 0.94, scaleZ: 0.96, seed: 13 });
    const noseMesh = markNamedPart(makeMesh('reindeer_nose', noseGeo, matNose));
    noseMesh.position.set(nosePt[0], nosePt[1] + 0.004 * S, nosePt[2] + 0.006 * S);
    headOffset.add(noseMesh);
    noseGeo.dispose();

    const earOuterGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0.015 * S], [0.034 * S, 0.055 * S], [0.026 * S, 0.105 * S], [0.009 * S, 0.135 * S], [0, 0.145 * S]
    ], lodSeg(10, 6), [1.0, 1.0, 0.42]);
    const earInnerGeo = makeLatheProfile([
        [0, 0.012 * S], [0.018 * S, 0.032 * S], [0.022 * S, 0.068 * S], [0.012 * S, 0.108 * S], [0, 0.122 * S]
    ], lodSeg(8, 6), [0.85, 1.0, 0.30]);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.16, sgn * 72, -0.010 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-25, 25] }
        }));
        const earPose = makeBoneOffset(earPivot, `ear_${side}_offset`, [-L.headPitch * 0.78, sgn * 0.22, -sgn * 0.78], [0, 0, 0], { isPreview: false });
        earPose.add(makeMesh(`reindeer_ear_outer_${side}`, earOuterGeo, matCoat));
        const earIn = makeMesh(`reindeer_ear_inner_${side}`, earInnerGeo, matRuff);
        earIn.position.set(0, 0.004 * S, 0.008 * S);
        earPose.add(earIn);
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    const burrGeo = makeLatheProfile([
        [0, -0.008 * S], [0.024 * S, -0.004 * S], [0.029 * S, 0.008 * S], [0.022 * S, 0.022 * S], [0, 0.024 * S]
    ], lodSeg(10, 6));
    const aS = L.antlerS;
    const antSegT = lodSeg(12, 8);
    const antSegR = lodSeg(7, 5);
    let leftAntlerFrame = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const asym = side === 'l' ? 1.06 : 0.96;
        const pedPt = evalCreatureHeadPoint(headSpec, 0.22, sgn * 34, -0.012 * S);
        const antGroup = markNamedPart(makeGroup(`reindeer_antler_${side}`));
        antGroup.position.set(...pedPt);
        antGroup.rotation.set(-L.headPitch, 0, 0);
        headOffset.add(antGroup);
        if (side === 'l') leftAntlerFrame = antGroup;

        antGroup.add(makeMesh(`antler_burr_${side}`, burrGeo, matAntler));

        const mainPts = [
            [0, 0.01 * S, 0],
            [sgn * 0.06 * aS, 0.14 * aS * asym, -0.05 * aS],
            [sgn * 0.16 * aS, 0.28 * aS * asym, -0.11 * aS],
            [sgn * 0.23 * aS, 0.43 * aS * asym, -0.06 * aS],
            [sgn * 0.21 * aS, 0.56 * aS * asym, 0.05 * aS]
        ];
        const mainRadii = [0.019 * S, 0.017 * S, 0.015 * S, 0.012 * S, 0.004 * S];
        const mainGeo = makeTaperedTube(mainPts, mainRadii, antSegT, antSegR);
        antGroup.add(makeMesh(`antler_beam_${side}`, mainGeo, matAntler));
        mainGeo.dispose();

        const browPts = [
            [sgn * 0.03 * aS, 0.07 * aS * asym, -0.02 * aS],
            [sgn * 0.05 * aS, 0.11 * aS * asym, 0.09 * aS],
            [sgn * (side === 'l' ? 0.02 : 0.06) * aS, 0.16 * aS * asym, 0.20 * aS * asym]
        ];
        const browGeo = makeTaperedTube(browPts, [0.013 * S, 0.012 * S, 0.004 * S], lodSeg(8, 6), antSegR);
        antGroup.add(makeMesh(`antler_brow_tine_${side}`, browGeo, matAntler));
        browGeo.dispose();

        const bezPts = [
            [sgn * 0.11 * aS, 0.21 * aS * asym, -0.08 * aS],
            [sgn * 0.15 * aS, 0.29 * aS * asym, 0.02 * aS],
            [sgn * 0.14 * aS, 0.37 * aS * asym, 0.11 * aS]
        ];
        const bezGeo = makeTaperedTube(bezPts, [0.012 * S, 0.009 * S, 0.0035 * S], lodSeg(8, 6), antSegR);
        antGroup.add(makeMesh(`antler_bez_tine_${side}`, bezGeo, matAntler));
        bezGeo.dispose();

        const crownRearPts = [
            [sgn * 0.19 * aS, 0.35 * aS * asym, -0.09 * aS],
            [sgn * 0.26 * aS, 0.45 * aS * asym, -0.12 * aS],
            [sgn * 0.28 * aS, 0.54 * aS * asym, -0.09 * aS]
        ];
        const crownRearGeo = makeTaperedTube(crownRearPts, [0.011 * S, 0.008 * S, 0.0035 * S], lodSeg(7, 5), antSegR);
        antGroup.add(makeMesh(`antler_crown_rear_${side}`, crownRearGeo, matAntler));
        crownRearGeo.dispose();

        const crownMidPts = [
            [sgn * 0.22 * aS, 0.44 * aS * asym, -0.05 * aS],
            [sgn * 0.25 * aS, 0.54 * aS * asym, 0.00 * aS],
            [sgn * 0.23 * aS, 0.61 * aS * asym, 0.03 * aS]
        ];
        const crownMidGeo = makeTaperedTube(crownMidPts, [0.010 * S, 0.007 * S, 0.003 * S], lodSeg(7, 5), antSegR);
        antGroup.add(makeMesh(`antler_crown_mid_${side}`, crownMidGeo, matAntler));
        crownMidGeo.dispose();
    }
    burrGeo.dispose();

    const deg = Math.PI / 180;
    const fetlockGeo = makeLatheProfile([
        [0, 0.012 * S], [0.044 * S, 0.018 * S], [0.052 * S, 0.042 * S], [0.038 * S, 0.068 * S], [0, 0.072 * S]
    ], lodSeg(9, 6));
    let frontLegLen = 0;
    let rearLegLen = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -8 : -20;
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
                upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
                rTop: 0.092 * S, rJoint: 0.058 * S, rEnd: 0.044 * S,
                chubbyFlare: 0.18, profile: 'anatomical_leg', isLeg: true,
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

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', { primary: matCoat, claw: matHoof }, { scale: S * 0.88 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            const fetlock = makeMesh(`fetlock_tuft_${prefix}${side}`, fetlockGeo, matRuff);
            fetlock.position.set(0, 0.022 * S, -0.006 * S);
            hoof.add(fetlock);
            leg.ankleBone.add(hoof);
        }
    }
    fetlockGeo.dispose();

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matRuff, {
        scale: S, style: 'terrestrial', name: 'reindeer_tail',
        points: [[0, 0, 0], [0, 0.02 * S, -0.10 * S], [0, -0.04 * S, -0.18 * S]],
        radii: [0.042 * S, 0.056 * S, 0.022 * S], boneCount: 2, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-35, 35] } });
    }

    const rBell = 0.026 * S;
    const bellGeo = makeLatheProfile([
        [0, -rBell], [rBell * 0.72, -rBell * 0.78], [rBell, -rBell * 0.16],
        [rBell * 0.86, 0], [rBell, rBell * 0.16], [rBell * 0.72, rBell * 0.78], [0, rBell]
    ], lodSeg(10, 6));

    if (harnessTier >= 1) {
        const collarPts = [];
        const collarCount = 14;
        for (let i = 0; i < collarCount; i++) {
            const ang = (i / collarCount) * Math.PI * 2;
            const zCol = L.halfL * (0.58 + 0.12 * Math.cos(ang));
            collarPts.push(torsoSpec.evalSurfaceAt(zCol, ang, 0.022 * S));
        }
        const collarGeo = makeTaperedTube(collarPts, 0.026 * S, lodSeg(24, 14), lodSeg(8, 6), { closed: true, profile: 'strap', aspect: 0.55 });
        bodyPivot.add(markNamedPart(makeMesh('reindeer_collar', collarGeo, matHarness)));
        collarGeo.dispose();

        for (const [bIdx, degAng] of [-145, -105, 105, 145, 180].entries()) {
            const rad = degAng * deg;
            const zBell = L.halfL * (0.58 + 0.12 * Math.cos(rad));
            const bPt = torsoSpec.evalSurfaceAt(zBell, rad, 0.046 * S);
            const bell = makeMesh(`collar_bell_${bIdx}`, bellGeo, matBrass);
            bell.position.set(bPt[0], bPt[1] - 0.012 * S, bPt[2]);
            bodyPivot.add(bell);
        }

        const crestBasePt = torsoSpec.evalSurfaceAt(L.halfL * 0.70, Math.PI, 0.036 * S);
        const crestGeo = makeLatheProfile([
            [0, -0.010 * S], [0.052 * S, -0.010 * S], [0.056 * S, 0.002 * S], [0.048 * S, 0.012 * S], [0, 0.012 * S]
        ], lodSeg(14, 10));
        const crestMesh = markNamedPart(makeMesh('reindeer_chest_medallion', crestGeo, matBrass));
        crestMesh.position.set(crestBasePt[0], crestBasePt[1] - 0.015 * S, crestBasePt[2] + 0.015 * S);
        crestMesh.rotation.x = Math.PI * 0.42;
        bodyPivot.add(crestMesh);
        mountSurfaceDecal('reindeer_crest_motif', crestMesh, matMedallionDecal, [0.084 * S, 0.084 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });
        crestGeo.dispose();
    }

    if (harnessTier >= 2) {
        const trimPadGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.25 * S, L.saddleZ + 0.23 * S, {
            thickness: 0.012 * S, clearance: 0.005 * S, spanAngleDeg: 118, segZ: 10, segA: 12
        });
        bodyPivot.add(makeMesh('reindeer_blanket_trim', trimPadGeo, matTrim));
        trimPadGeo.dispose();

        const blanketGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.21 * S, L.saddleZ + 0.19 * S, {
            thickness: 0.016 * S, clearance: 0.014 * S, spanAngleDeg: 104, segZ: 10, segA: 12
        });
        bodyPivot.add(markNamedPart(makeMesh('reindeer_saddle_blanket', blanketGeo, matHarness)));
        blanketGeo.dispose();

        const girthPts = [];
        for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            girthPts.push(torsoSpec.evalSurfaceAt(L.saddleZ + 0.02 * S, ang, 0.030 * S));
        }
        const girthGeo = makeTaperedTube(girthPts, 0.018 * S, lodSeg(24, 14), lodSeg(6, 5), { closed: true, profile: 'strap', aspect: 0.45 });
        bodyPivot.add(makeMesh('reindeer_girth_strap', girthGeo, matLeather));
        girthGeo.dispose();

        const bucklePt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.02 * S, Math.PI * 0.56, 0.036 * S);
        const buckleGeo = makeRoundedBox(0.018 * S, 0.044 * S, 0.046 * S, 0.006 * S, 1, 2.4);
        const buckle = makeMesh('reindeer_girth_buckle', buckleGeo, matBrass);
        buckle.position.set(...bucklePt);
        bodyPivot.add(buckle);
        buckleGeo.dispose();

        buildSaddleBedroll('reindeer_winter_bedroll_r', torsoSpec, { cloth: matTrim, strap: matLeather, buckle: matBrass }, {
            scale: S * 0.86, zCenter: L.saddleZ - 0.22 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    if (harnessTier >= 3) {
        const halterGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.22, tEnd: 0.72, clearance: 0.010 * S, thickness: 0.010 * S, spanAngleDeg: 66
        });
        headOffset.add(markNamedPart(makeMesh('reindeer_head_halter', halterGeo, matLeather)));
        halterGeo.dispose();

        const browStarPt = evalCreatureHeadPoint(headSpec, 0.34, 0, 0.028 * S);
        const starGeo = makeRoundedBox(0.038 * S, 0.038 * S, 0.018 * S, 0.008 * S, 1, 2.2);
        const browStar = makeMesh('reindeer_brow_ornament', starGeo, matBrass);
        browStar.position.set(...browStarPt);
        browStar.rotation.z = Math.PI * 0.25;
        headOffset.add(browStar);
        starGeo.dispose();

        const cheekRingGeo = makeLatheProfile([
            [0, -0.006 * S], [0.020 * S, -0.005 * S], [0.022 * S, 0.005 * S], [0, 0.006 * S]
        ], lodSeg(10, 6));
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const ringPt = evalCreatureHeadPoint(headSpec, 0.68, sgn * 84, 0.012 * S);
            const ring = makeMesh(`halter_ring_${side}`, cheekRingGeo, matBrass);
            ring.position.set(...ringPt);
            ring.rotation.z = Math.PI * 0.5;
            headOffset.add(ring);

            const tracePts = [
                torsoSpec.evalSurfaceAt(L.halfL * 0.56, sgn * 1.38, 0.022 * S),
                torsoSpec.evalSurfaceAt(L.halfL * 0.22, sgn * 1.44, 0.024 * S),
                torsoSpec.evalSurfaceAt(L.saddleZ - 0.14 * S, sgn * 1.36, 0.028 * S)
            ];
            const traceGeo = makeTaperedTube(tracePts, 0.014 * S, lodSeg(12, 8), lodSeg(6, 5), { profile: 'strap', aspect: 0.45 });
            bodyPivot.add(makeMesh(`harness_trace_${side}`, traceGeo, matLeather));
            traceGeo.dispose();

            const flankBellPt = torsoSpec.evalSurfaceAt(L.halfL * 0.22, sgn * 1.48, 0.040 * S);
            const flankBell = makeMesh(`flank_bell_${side}`, bellGeo, matBrass);
            flankBell.position.set(...flankBellPt);
            bodyPivot.add(flankBell);
        }
        cheekRingGeo.dispose();

        if (leftAntlerFrame) {
            const ribbonGeo = makeTaperedTube([
                [0.14 * aS, 0.26 * aS * 1.06, -0.09 * aS],
                [0.12 * aS, 0.20 * aS * 1.06, -0.14 * aS],
                [0.10 * aS, 0.13 * aS * 1.06, -0.17 * aS]
            ], [0.016 * S, 0.014 * S, 0.008 * S], lodSeg(8, 6), lodSeg(6, 4), { profile: 'ribbon', aspect: 0.35 });
            leftAntlerFrame.add(makeMesh('antler_ribbon_l', ribbonGeo, matHarness));
            ribbonGeo.dispose();

            const charmBell = makeMesh('antler_charm_bell_l', bellGeo, matBrass);
            charmBell.position.set(0.14 * aS, 0.24 * aS * 1.06, -0.09 * aS);
            leftAntlerFrame.add(charmBell);
        }
    }
    bellGeo.dispose();

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.032 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.062 * S, -0.03 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['reins_anchor'] });
    }
    addSocket('head_top', headOffset, [0, 0.12 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.05 * S, L.headLen * 0.86], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_reindeer_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4))
        }
    });
}