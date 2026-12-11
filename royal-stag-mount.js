// Asset: royal_stag_mount | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Royal fantasy stag mount with branching antlers, 3-bone digitigrade legs, and tiered gilded barding.

export const meta = {
    id: 'royal_stag_mount',
    name: 'Royal Stag Mount',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'stag', 'deer', 'royal', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_crown', options: ['emerald_crown', 'ivory_sovereign', 'autumn_monarch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.44, min: 1.28, max: 1.62, step: 0.06 },
        antlerScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.35, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Crown Stag',
            values: { colorway: 'emerald_crown', accentColor: '', bodyLength: 1.44, antlerScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Forest Stag',
            values: { colorway: 'autumn_monarch', accentColor: '', bodyLength: 1.28, antlerScale: 0.7, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Sovereign War Stag',
            values: { colorway: 'ivory_sovereign', accentColor: '', bodyLength: 1.62, antlerScale: 1.35, armorTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Moonlit Grove Stag',
            values: { colorway: 'emerald_crown', accentColor: '#00E5FF', bodyLength: 1.46, antlerScale: 1.15, armorTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Autumn Royal Courser',
            values: { colorway: 'autumn_monarch', accentColor: '#FF9E2C', bodyLength: 1.50, antlerScale: 1.25, armorTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['elven_forest_ranger', 'royal_hunting_bow', 'elven_hearth_stable', 'royal_heraldic_banner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, blendSeamNormals,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff,
        buildSaddleBedroll, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_crown', 'ivory_sovereign', 'autumn_monarch'], 'emerald_crown');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.28, 1.62, 1.44);
    const antlerScale = clamp(options.antlerScale, 0.7, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, antlerScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        emerald_crown: {
            coat: '#6E482C', belly: '#E8D9C0', antler: '#DDD0B8',
            cloth: '#236B48', leather: '#5A3820', armor: '#D4A24C', hoof: '#2A231E', gem: '#2CE6B5'
        },
        ivory_sovereign: {
            coat: '#EAE3D5', belly: '#FFF8EC', antler: '#E5C98B',
            cloth: '#2858B8', leather: '#6A4528', armor: '#E2B44B', hoof: '#3B322C', gem: '#FF9E2C'
        },
        autumn_monarch: {
            coat: '#8C4A27', belly: '#EFE0C4', antler: '#CFC0A6',
            cloth: '#A62B38', leather: '#4D2E1B', armor: '#C99642', hoof: '#251E19', gem: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_crown;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.275 * S,
        chestRy: 0.325 * S,
        hipY: 0.94 * S,
        frontZ: bodyLength * 0.33 * S,
        rearZ: -bodyLength * 0.33 * S,
        saddleZ: 0.01 * S,
        headLen: 0.44 * S,
        neckH: 0.56 * S,
        neckFwd: 0.32 * S,
        headPitch: 0.80,
        antlerS: antlerScale * S,
        stirrupDrop: 0.35 * S
    });

    const matCoat = makeMat('mat_stag_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matBelly = makeMat('mat_stag_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.78, metalness: 0.01, microKind: 'cloth'
    });
    const matAntler = makeMat('mat_stag_antler', 'secondary_trim', {
        color: pal.antler, roughness: 0.48, metalness: 0.04, microKind: 'horn_bone'
    });
    const matCloth = makeMat('mat_stag_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_stag_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matArmor = makeMat('mat_stag_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHoof = makeMat('mat_stag_hoof', 'secondary_trim', {
        color: pal.hoof, roughness: 0.42, metalness: 0.06, microKind: 'horn_bone'
    });
    const matGem = makeMat('mat_stag_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_stag_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.armor;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx + sgn * w * 0.04, cy + h * 0.12);
            ctx.quadraticCurveTo(cx + sgn * w * 0.24, cy + h * 0.02, cx + sgn * w * 0.22, cy - h * 0.22);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(cx + sgn * w * 0.16, cy - h * 0.04);
            ctx.lineTo(cx + sgn * w * 0.09, cy - h * 0.18);
            ctx.stroke();
        }
        ctx.fillStyle = pal.armor;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.08);
        ctx.lineTo(cx + w * 0.07, cy + h * 0.08);
        ctx.lineTo(cx, cy + h * 0.20);
        ctx.lineTo(cx - w * 0.07, cy + h * 0.08);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_crown;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_stag_coat) matByName.mat_stag_coat.color.set(p.coat);
        if (matByName.mat_stag_belly) matByName.mat_stag_belly.color.set(p.belly);
        if (matByName.mat_stag_antler) matByName.mat_stag_antler.color.set(p.antler);
        if (matByName.mat_stag_cloth) matByName.mat_stag_cloth.color.set(p.cloth);
        if (matByName.mat_stag_leather) matByName.mat_stag_leather.color.set(p.leather);
        if (matByName.mat_stag_armor) matByName.mat_stag_armor.color.set(p.armor);
        if (matByName.mat_stag_hoof) matByName.mat_stag_hoof.color.set(p.hoof);
        if (matByName.mat_stag_gem) {
            matByName.mat_stag_gem.color.set(g);
            setDayEmissive(matByName.mat_stag_gem, g, 0.22);
            setNightEmissive(matByName.mat_stag_gem, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.92, 0.045 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.045,
        sternalKeel: 0.14,
        bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.05, flankTuck: 0.10, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('stag_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 20, radialSeg: 16 }), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, scaleX: 0.62, scaleY: 1.18, scaleZ: 1.05, amp: 0.05, seed: sgn > 0 ? 11 : 17 });
        const scap = makeMesh(`stag_scapula_${side}`, scapGeo, matCoat);
        scap.position.set(sgn * (sFront.rx * 0.72), sFront.cy + 0.02 * S, L.frontZ + 0.02 * S);
        bodyPivot.add(scap);
        blendSeamNormals(scap, null, torsoMesh, null, 0.06 * S);

        const haunchGeo = makeSmoothBlob(0.135 * S, { wSeg: 10, hSeg: 8, scaleX: 0.66, scaleY: 1.15, scaleZ: 1.18, amp: 0.05, seed: sgn > 0 ? 23 : 29 });
        const haunch = makeMesh(`stag_haunch_${side}`, haunchGeo, matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.68), sRear.cy + 0.01 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.06 * S);
    }

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.12, L.halfL * 1.16, 0.014 * S, 1.85 / S, 0.25 / S, { segX: 6, segY: 3, oval: 0.72 });
    const bellyPatch = makeMesh('stag_belly_patch', bellyGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.010 * S, 0);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);

    const sTailBase = torsoSpec.evalAtZ(-L.halfL * 0.80);
    const rumpGeo = makeCurvedPatch(sTailBase.rx * 1.15, sTailBase.ry * 0.92, 0.012 * S, 2.2 / S, 1.4 / S, { segX: 6, segY: 4, oval: 0.85 });
    const rumpPatch = makeMesh('stag_rump_patch', rumpGeo, matBelly);
    rumpPatch.position.set(0, sTailBase.cy - 0.02 * S, -L.halfL * 0.88);
    rumpPatch.rotation.y = Math.PI;
    bodyPivot.add(rumpPatch);

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: 0.195 * S,
        craniumH: 0.21 * S,
        snoutW: 0.095 * S,
        snoutH: 0.10 * S,
        snoutDrop: 0.03 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'stag_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.165 * S,
        rMid: 0.122 * S,
        rTip: 0.086 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    for (const [idx, uVal] of [0.22, 0.46, 0.70].entries()) {
        const throatInfo = neckRes.evalNeckSurfaceAt(uVal, Math.PI, 0.008 * S);
        const tuftR = (0.072 - idx * 0.014) * S;
        const tuftGeo = makeSmoothBlob(tuftR, { wSeg: 8, hSeg: 6, scaleX: 1.18, scaleY: 1.45, scaleZ: 0.72, amp: 0.12, seed: 41 + idx * 7 });
        const tuft = makeMesh(`stag_chest_ruff_${idx + 1}`, tuftGeo, matBelly);
        tuft.position.set(...throatInfo.localPos);
        tuft.rotation.x = throatInfo.rotX + 0.18;
        throatInfo.bone.add(tuft);

        const maneInfo = neckRes.evalNeckAt(uVal, 0.010 * S);
        const maneGeo = makeSmoothBlob((0.048 - idx * 0.008) * S, { wSeg: 8, hSeg: 6, scaleX: 0.52, scaleY: 1.10, scaleZ: 1.35, amp: 0.10, seed: 61 + idx * 5 });
        const maneTuft = makeMesh(`stag_neck_crest_${idx + 1}`, maneGeo, matCoat);
        maneTuft.position.set(...maneInfo.localPos);
        maneInfo.bone.add(maneTuft);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('stag_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, trim: matHoof, nostril: matHoof
    }, {
        faceHost: headOffset,
        archetypeRole: 'equine_horse',
        pupilShape: 'horizontal',
        irisColor: '#3D2412',
        hasArticulatedJaw: false
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.20, sgn * 64, -0.010 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_flick', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 22], z: [-22, 22] }
        }));
        const earOff = makeBoneOffset(earPivot, `ear_${side}_offset`, [-L.headPitch * 0.78, sgn * 0.24, -sgn * 0.42], [0, 0, 0], { isPreview: false });
        const earOuterGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.028 * S, 0.075 * S, -0.010 * S], [sgn * 0.042 * S, 0.155 * S, -0.018 * S]],
            [0.028 * S, 0.036 * S, 0.008 * S],
            8, 8, { profile: 'ribbon', aspect: 0.42, normalHint: [0, 0, 1] }
        );
        earOff.add(makeMesh(`stag_ear_outer_${side}`, earOuterGeo, matCoat));
        const earInnerGeo = makeTaperedTube(
            [[0, 0.015 * S, 0.007 * S], [sgn * 0.024 * S, 0.075 * S, 0.003 * S], [sgn * 0.036 * S, 0.135 * S, -0.006 * S]],
            [0.016 * S, 0.022 * S, 0.005 * S],
            6, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1] }
        );
        earOff.add(makeMesh(`stag_ear_inner_${side}`, earInnerGeo, matBelly));
    }

    const aS = L.antlerS;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pediclePt = evalCreatureHeadPoint(headSpec, 0.26, sgn * 34, -0.012 * S);
        const antlerRoot = makeGroup(`stag_antler_${side}`);
        antlerRoot.position.set(...pediclePt);
        antlerRoot.rotation.set(-L.headPitch * 0.88, 0, 0);
        headOffset.add(antlerRoot);

        const burrGeo = makeLatheProfile([
            [0, -0.010 * S], [0.024 * S, -0.008 * S], [0.030 * S, 0.006 * S],
            [0.022 * S, 0.020 * S], [0, 0.022 * S]
        ], 10);
        antlerRoot.add(makeMesh(`stag_antler_burr_${side}`, burrGeo, matAntler));

        const beamPts = [
            [0, 0.010 * aS, 0],
            [sgn * 0.095 * aS, 0.145 * aS, -0.030 * aS],
            [sgn * 0.245 * aS, 0.305 * aS, -0.055 * aS],
            [sgn * 0.355 * aS, 0.485 * aS, 0.010 * aS],
            [sgn * 0.395 * aS, 0.655 * aS, 0.115 * aS]
        ];
        const beamRadii = [0.023 * aS, 0.020 * aS, 0.017 * aS, 0.013 * aS, 0.005 * aS];
        antlerRoot.add(markNamedPart(makeMesh(`stag_antler_beam_${side}`, makeTaperedTube(beamPts, beamRadii, 14, 7), matAntler)));

        const browTinePts = [
            [sgn * 0.045 * aS, 0.070 * aS, -0.012 * aS],
            [sgn * 0.075 * aS, 0.125 * aS, 0.095 * aS],
            [sgn * 0.065 * aS, 0.215 * aS, 0.165 * aS]
        ];
        antlerRoot.add(makeMesh(`stag_antler_brow_${side}`, makeTaperedTube(browTinePts, [0.014 * aS, 0.010 * aS, 0.004 * aS], 8, 6), matAntler));

        const trezTinePts = [
            [sgn * 0.205 * aS, 0.260 * aS, -0.045 * aS],
            [sgn * 0.255 * aS, 0.365 * aS, 0.065 * aS],
            [sgn * 0.245 * aS, 0.485 * aS, 0.145 * aS]
        ];
        antlerRoot.add(makeMesh(`stag_antler_trez_${side}`, makeTaperedTube(trezTinePts, [0.014 * aS, 0.010 * aS, 0.004 * aS], 8, 6), matAntler));

        const crownA = [
            [sgn * 0.335 * aS, 0.455 * aS, -0.005 * aS],
            [sgn * 0.455 * aS, 0.565 * aS, -0.065 * aS],
            [sgn * 0.515 * aS, 0.675 * aS, -0.045 * aS]
        ];
        antlerRoot.add(makeMesh(`stag_antler_crown_a_${side}`, makeTaperedTube(crownA, [0.012 * aS, 0.009 * aS, 0.0035 * aS], 8, 6), matAntler));

        const crownB = [
            [sgn * 0.355 * aS, 0.505 * aS, 0.025 * aS],
            [sgn * 0.315 * aS, 0.625 * aS, 0.065 * aS],
            [sgn * 0.285 * aS, 0.720 * aS, 0.095 * aS]
        ];
        antlerRoot.add(makeMesh(`stag_antler_crown_b_${side}`, makeTaperedTube(crownB, [0.011 * aS, 0.008 * aS, 0.0035 * aS], 8, 6), matAntler));

        if (armorTier >= 2) {
            const bandGeo = makeLatheProfile([
                [0, -0.014 * aS], [0.025 * aS, -0.014 * aS], [0.027 * aS, 0], [0.025 * aS, 0.014 * aS], [0, 0.014 * aS]
            ], 10);
            const band = makeMesh(`stag_antler_band_${side}`, bandGeo, matArmor);
            band.position.set(sgn * 0.065 * aS, 0.105 * aS, -0.022 * aS);
            band.rotation.z = -sgn * 0.65;
            antlerRoot.add(band);
        }

        if (armorTier >= 3 && side === 'r') {
            const charmGroup = makeGroup('stag_antler_charm_r');
            charmGroup.position.set(sgn * 0.255 * aS, 0.365 * aS, 0.065 * aS);
            antlerRoot.add(charmGroup);
            const linkGeo = makeRoundedBox(0.014 * S, 0.055 * S, 0.014 * S, 0.004 * S, 1, 2.2);
            const link = makeMesh('stag_charm_chain_r', linkGeo, matArmor);
            link.position.set(0, -0.028 * S, 0);
            charmGroup.add(link);
            const lampFrameGeo = makeLatheProfile([
                [0, -0.048 * S], [0.016 * S, -0.040 * S], [0.026 * S, -0.010 * S],
                [0.024 * S, 0.016 * S], [0.014 * S, 0.026 * S], [0, 0.030 * S]
            ], 8);
            const lampFrame = makeMesh('stag_charm_frame_r', lampFrameGeo, matArmor);
            lampFrame.position.set(0, -0.072 * S, 0);
            charmGroup.add(lampFrame);
            const lampCore = makeMesh('stag_charm_core_r', makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6 }), matGem);
            lampCore.position.set(0, -0.074 * S, 0);
            charmGroup.add(lampCore);
        }
    }

    if (armorTier >= 2) {
        headOffset.add(markNamedPart(makeMesh('stag_chamfron', makeConformedHeadArmor(headSpec, {
            tStart: 0.24, tEnd: 0.86, clearance: 0.012 * S, thickness: 0.014 * S, spanAngleDeg: 72, crestHeight: 0.014 * S
        }), matArmor)));
    }

    const browPt = evalCreatureHeadPoint(headSpec, 0.36, 0, armorTier >= 2 ? 0.044 * S : 0.008 * S);
    const browGem = makeMesh('stag_brow_gem', makeRoundedBox(0.030 * S, 0.030 * S, 0.018 * S, 0.008 * S, 1, 2.4), matGem);
    browGem.position.set(...browPt);
    browGem.rotation.z = Math.PI * 0.25;
    headOffset.add(browGem);
    if (armorTier >= 2) {
        const bezel = makeMesh('stag_brow_bezel', makeRoundedBox(0.042 * S, 0.042 * S, 0.014 * S, 0.009 * S, 1, 2.2), matArmor);
        bezel.position.set(browPt[0], browPt[1] - 0.004 * S, browPt[2] - 0.003 * S);
        bezel.rotation.z = Math.PI * 0.25;
        headOffset.add(bezel);
    }

    if (armorTier >= 1) {
        const noseBandPt = evalCreatureHeadPoint(headSpec, 0.72, 0, 0.006 * S);
        const noseBand = makeMesh('stag_bridle_noseband', makeRoundedBox(headSpec.snoutW * 1.18, headSpec.snoutH * 1.16, 0.022 * S, 0.008 * S, 2, 2.2), matLeather);
        noseBand.position.set(0, noseBandPt[1] - headSpec.snoutH * 0.45, noseBandPt[2]);
        headOffset.add(noseBand);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cheekPtA = evalCreatureHeadPoint(headSpec, 0.34, sgn * 72, 0.008 * S);
            const cheekPtB = evalCreatureHeadPoint(headSpec, 0.74, sgn * 76, 0.008 * S);
            headOffset.add(makeMesh(`stag_bridle_cheek_${side}`, makeTaperedTube([cheekPtA, cheekPtB], [0.009 * S, 0.009 * S], 6, 6, { profile: 'strap' }), matLeather));
            const ring = makeMesh(`stag_bridle_ring_${side}`, makeLatheProfile([
                [0, -0.006 * S], [0.018 * S, -0.006 * S], [0.020 * S, 0], [0.018 * S, 0.006 * S], [0, 0.006 * S]
            ], 10), matArmor);
            ring.position.set(cheekPtB[0] + sgn * 0.006 * S, cheekPtB[1], cheekPtB[2]);
            ring.rotation.z = Math.PI * 0.5;
            headOffset.add(ring);
        }
    }

    const deg = Math.PI / 180;
    let frontLegLen = 0.84 * S;
    let rearLegLen = 0.84 * S;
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
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.095 : 0.108) * S,
                rJoint: 0.058 * S,
                rEnd: 0.042 * S,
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

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', {
                primary: matCoat, claw: matHoof
            }, { scale: S * 0.88 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.82,
                    clearance: 0.010 * S, flareTop: 0.008 * S, flareBot: 0.004 * S
                });
                leg.lowerAttachFrame.add(makeMesh(`stag_greave_${prefix}${side}`, greaveGeo, matArmor));
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        style: 'terrestrial',
        name: 'stag_tail',
        points: [[0, 0, 0], [0, -0.075 * S, -0.105 * S], [0, -0.17 * S, -0.135 * S]],
        radii: [0.050 * S, 0.058 * S, 0.020 * S],
        boneCount: 2,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailTip = makeMesh('stag_tail_tuft', makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.75 }), matBelly);
    tailTip.position.set(0, -0.02 * S, 0.012 * S);
    tailRes.tipBone.add(tailTip);

    if (armorTier >= 1) {
        const caparison = markNamedPart(makeMesh('stag_saddle_blanket', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.30 * S, L.saddleZ + 0.28 * S, {
            thickness: 0.018 * S, clearance: 0.008 * S, spanAngleDeg: 112
        }), matCloth));
        bodyPivot.add(caparison);

        const saddleSeat = markNamedPart(makeMesh('stag_saddle_seat', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.19 * S, L.saddleZ + 0.19 * S, {
            thickness: 0.020 * S, clearance: 0.028 * S, spanAngleDeg: 78
        }), matLeather));
        bodyPivot.add(saddleSeat);

        const pommelZ = L.saddleZ + 0.19 * S;
        const pommelPt = torsoSpec.evalSurfaceAt(pommelZ, 0, 0.044 * S);
        const pommel = makeMesh('stag_saddle_pommel', makeRoundedBox(0.24 * S, 0.105 * S, 0.068 * S, 0.024 * S, 2, 2.3), matLeather);
        pommel.position.set(pommelPt[0], pommelPt[1] + 0.026 * S, pommelPt[2]);
        pommel.rotation.x = 0.22;
        bodyPivot.add(pommel);

        const pommelCrest = makeMesh('stag_pommel_crest', makeRoundedBox(0.18 * S, 0.032 * S, 0.044 * S, 0.010 * S, 1, 2.2), matArmor);
        pommelCrest.position.set(pommelPt[0], pommelPt[1] + 0.072 * S, pommelPt[2] + 0.010 * S);
        pommelCrest.rotation.x = 0.22;
        bodyPivot.add(pommelCrest);

        const cantleZ = L.saddleZ - 0.19 * S;
        const cantlePt = torsoSpec.evalSurfaceAt(cantleZ, 0, 0.044 * S);
        const cantle = makeMesh('stag_saddle_cantle', makeRoundedBox(0.27 * S, 0.115 * S, 0.068 * S, 0.026 * S, 2, 2.3), matLeather);
        cantle.position.set(cantlePt[0], cantlePt[1] + 0.032 * S, cantlePt[2]);
        cantle.rotation.x = -0.26;
        bodyPivot.add(cantle);

        const cantleTrim = makeMesh('stag_cantle_trim', makeRoundedBox(0.21 * S, 0.028 * S, 0.042 * S, 0.009 * S, 1, 2.2), matArmor);
        cantleTrim.position.set(cantlePt[0], cantlePt[1] + 0.082 * S, cantlePt[2] - 0.012 * S);
        cantleTrim.rotation.x = -0.26;
        bodyPivot.add(cantleTrim);

        const girthPts = [];
        for (let i = 0; i <= 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            girthPts.push(torsoSpec.evalSurfaceAt(L.saddleZ + 0.04 * S, ang, 0.010 * S));
        }
        bodyPivot.add(makeMesh('stag_saddle_girth', makeTaperedTube(girthPts, 0.016 * S, 16, 6, { profile: 'strap', closed: true }), matLeather));

        buildSaddleBedroll('stag_bedroll_r', torsoSpec, {
            cloth: matCloth, strap: matLeather, buckle: matArmor
        }, {
            scale: S, zCenter: L.saddleZ - 0.25 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    if (armorTier >= 2) {
        const sChest = torsoSpec.evalAtZ(L.halfL * 0.78);
        const peytralGeo = makeCurvedPatch(sChest.rx * 1.48, sChest.ry * 0.92, 0.018 * S, 2.15 / S, 0.95 / S, { segX: 8, segY: 4, oval: 0.78 });
        const peytral = markNamedPart(makeMesh('stag_peytral_armor', peytralGeo, matArmor));
        peytral.position.set(0, sChest.cy - 0.03 * S, L.halfL * 0.87);
        peytral.rotation.x = 0.22;
        bodyPivot.add(peytral);

        mountSurfaceDecal('stag_peytral_crest', peytral, matCrestDecal, [0.145 * S, 0.145 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: bodyPivot
        });

        const satFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.22 * S, Math.PI * 0.44, 0.022 * S);
        const satchelGroup = makeGroup('stag_satchel_l');
        satchelGroup.position.set(...satFrame.pos);
        satchelGroup.rotation.set(...satFrame.rotLongitudinal);
        bodyPivot.add(satchelGroup);

        satchelGroup.add(makeMesh('stag_satchel_body_l', makeRoundedBox(0.085 * S, 0.165 * S, 0.195 * S, 0.022 * S, 2, 2.3), matLeather));
        const flap = makeMesh('stag_satchel_flap_l', makeRoundedBox(0.095 * S, 0.078 * S, 0.190 * S, 0.018 * S, 2, 2.2), matCloth);
        flap.position.set(0.006 * S, 0.048 * S, 0);
        satchelGroup.add(flap);
        const clasp = makeMesh('stag_satchel_clasp_l', makeRoundedBox(0.020 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 2.2), matArmor);
        clasp.position.set(0.050 * S, 0.008 * S, 0);
        satchelGroup.add(clasp);
    }

    if (armorTier >= 3) {
        const crupper = makeMesh('stag_crupper_barding', makeConformedSaddlePad(torsoSpec, -L.halfL * 0.78, L.saddleZ - 0.28 * S, {
            thickness: 0.016 * S, clearance: 0.010 * S, spanAngleDeg: 108
        }), matCloth);
        bodyPivot.add(crupper);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.02 * S, sgn * Math.PI * 0.46, 0.016 * S);
            const flanchard = makeMesh(`stag_shoulder_barding_${side}`, makeCurvedPatch(0.22 * S, 0.20 * S, 0.016 * S, 1.8 / S, 1.2 / S, { segX: 6, segY: 4, oval: 0.78 }), matArmor);
            flanchard.position.set(...shFrame.pos);
            flanchard.rotation.set(0, sgn * Math.PI * 0.5, 0);
            bodyPivot.add(flanchard);
        }
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (armorTier >= 1 ? 0.052 : 0.018) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.025 * S), sMid.cy + 0.05 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (armorTier >= 1) {
            const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.016 * S, L.stirrupDrop * 0.84, 0.026 * S, 0.005 * S, 1, 2.2), matLeather);
            strap.position.set(0, -L.stirrupDrop * 0.42, 0);
            stPivot.add(strap);
            const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.028 * S, 0.088 * S, 0.095 * S, 0.012 * S, 1, 2.4), matArmor);
            iron.position.set(0, -L.stirrupDrop * 0.90, 0);
            stPivot.add(iron);
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -L.stirrupDrop, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.068 * S, -0.036 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sMid.rx + 0.04 * S), sMid.cy + 0.02 * S, L.saddleZ - 0.22 * S], [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headOffset, [0, 0.14 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.05 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_stag_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addCollider({
        name: 'col_stag_head', type: 'sphere', parentNode: headPivot,
        center: [0, 0.06 * S, 0.18 * S], radius: 0.22 * S, layer: 'creature'
    });

    const avgLegLen = (frontLegLen + rearLegLen) * 0.5;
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