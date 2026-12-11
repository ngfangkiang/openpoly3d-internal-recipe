// Asset: sabertooth_mount | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Blueprint: Muscular feline sabertooth war mount with 3-bone digitigrade legs, curved saber canines, conformed tack & tiered barding.
// Rig: quadruped_creature (hybrid_skinned) | Pivot: bottom-center | Front: +Z

export const meta = {
    id: 'sabertooth_mount',
    name: 'Sabertooth War Mount',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'sabertooth', 'feline', 'tiger', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tundra_amber', options: ['tundra_amber', 'frost_smilodon', 'obsidian_panther'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.38, max: 1.74, step: 0.06 },
        fangScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tundra War Tiger', values: { colorway: 'tundra_amber', accentColor: '', bodyLength: 1.56, fangScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Smilodon', values: { colorway: 'tundra_amber', accentColor: '', bodyLength: 1.38, fangScale: 0.85, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Armored Frost Alpha', values: { colorway: 'frost_smilodon', accentColor: '', bodyLength: 1.74, fangScale: 1.35, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Shadow Rune Stalker', values: { colorway: 'obsidian_panther', accentColor: '#00E5FF', bodyLength: 1.58, fangScale: 1.15, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Glacier Scout Mount', values: { colorway: 'frost_smilodon', accentColor: '#FF9E2C', bodyLength: 1.62, fangScale: 1.1, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['nordic_beastmaster', 'bone_war_axe', 'tundra_stable_post', 'expedition_supply_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeConformedLimbCuff,
        makeRoundedBox, makeCurvedPatch, makeSmoothBlob, makeTaperedTube,
        blendSeamNormals, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tundra_amber', 'frost_smilodon', 'obsidian_panther'], 'tundra_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.38, 1.74, 1.56);
    const fangScale = clamp(options.fangScale, 0.75, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, fangScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        tundra_amber: {
            coat: '#C87D3B', belly: '#F2E2C4', stripe: '#3A2316',
            leather: '#5A3A22', cloth: '#9E2B36', armor: '#D4A24C',
            darkMetal: '#3A414A', ivory: '#F5EBD6', gem: '#FF9E2C'
        },
        frost_smilodon: {
            coat: '#DCE4EC', belly: '#F4F8FC', stripe: '#526275',
            leather: '#4B3628', cloth: '#2B5B8C', armor: '#B8C4D0',
            darkMetal: '#353F4B', ivory: '#F7F3E8', gem: '#00E5FF'
        },
        obsidian_panther: {
            coat: '#2C303A', belly: '#474D5C', stripe: '#171920',
            leather: '#3B2820', cloth: '#6A2346', armor: '#8E99A8',
            darkMetal: '#262B33', ivory: '#ECE4D2', gem: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tundra_amber;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.34 * S,
        chestRy: 0.35 * S,
        hipY: 0.82 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: -0.02 * S,
        headLen: 0.46 * S,
        neckH: 0.32 * S,
        neckFwd: 0.36 * S,
        fangLen: 0.21 * S * fangScale,
        armorTier
    });

    const matCoat = makeMat('mat_saber_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matBelly = makeMat('mat_saber_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.72, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matStripe = makeMat('mat_saber_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.76, metalness: 0.02
    });
    const matLeather = makeMat('mat_saber_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_saber_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matArmor = makeMat('mat_saber_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_saber_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matIvory = makeMat('mat_saber_ivory', 'organic_skin', {
        color: pal.ivory, roughness: 0.28, metalness: 0.04, microKind: 'horn_bone'
    });
    const matGem = makeMat('mat_saber_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matCrestDecal = makeCanvasDecal('mat_saber_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: pal.armor, accentColor: gemHex, transparentBg: true
        });
    }, { size: 256, roughness: 0.52, metalness: 0.18, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tundra_amber;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_saber_coat) matByName.mat_saber_coat.color.set(p.coat);
        if (matByName.mat_saber_belly) matByName.mat_saber_belly.color.set(p.belly);
        if (matByName.mat_saber_stripe) matByName.mat_saber_stripe.color.set(p.stripe);
        if (matByName.mat_saber_leather) matByName.mat_saber_leather.color.set(p.leather);
        if (matByName.mat_saber_cloth) matByName.mat_saber_cloth.color.set(p.cloth);
        if (matByName.mat_saber_armor) matByName.mat_saber_armor.color.set(p.armor);
        if (matByName.mat_saber_dark_metal) matByName.mat_saber_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_saber_ivory) matByName.mat_saber_ivory.color.set(p.ivory);
        if (matByName.mat_saber_gem) {
            matByName.mat_saber_gem.color.set(g);
            setDayEmissive(matByName.mat_saber_gem, g, 0.22);
            setNightEmissive(matByName.mat_saber_gem, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.90, 0.045 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.04,
        sternalKeel: 0.14,
        bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.18, ribFluting: 0.05, flankTuck: 0.15, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('saber_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral countershading belly fur patch
    const bellyPatchGeo = makeCurvedPatch(sMid.rx * 1.15, L.halfL * 1.32, 0.018 * S, 1.45, 0.22, { segX: 6, segY: 3, oval: 0.85 });
    const bellyPatch = makeMesh('saber_belly_fur', bellyPatchGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.008 * S, 0.02 * S);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);
    bellyPatchGeo.dispose();

    // Conformed tiger stripes along flanks (clear of saddle area when saddled)
    const stripeZList = L.armorTier >= 1
        ? [L.halfL * 0.54, L.halfL * 0.36, -L.halfL * 0.38, -L.halfL * 0.58]
        : [L.halfL * 0.52, L.halfL * 0.24, -L.halfL * 0.04, -L.halfL * 0.32, -L.halfL * 0.58];
    for (let i = 0; i < stripeZList.length; i++) {
        const zS = stripeZList[i];
        const stripeGeo = makeConformedSaddlePad(torsoSpec, zS - 0.032 * S, zS + 0.032 * S, {
            segZ: 2, segA: 10, spanAngleDeg: 112, thickness: 0.006 * S, clearance: 0.004 * S
        });
        bodyPivot.add(makeMesh(`saber_stripe_${i + 1}`, stripeGeo, matStripe));
    }

    // Static muscular scapula & haunch bundles blended onto torso
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, scaleX: 0.68, scaleY: 1.15, scaleZ: 1.05, amp: 0.06, seed: 11 + sgn });
        const scapMesh = makeMesh(`saber_scapula_${side}`, scapGeo, matCoat);
        scapMesh.position.set(sgn * (sFront.rx * 0.80), sFront.cy + 0.02 * S, L.frontZ + 0.02 * S);
        bodyPivot.add(scapMesh);
        blendSeamNormals(scapMesh, null, torsoMesh, null, 0.14 * S);

        const haunchGeo = makeSmoothBlob(0.165 * S, { wSeg: 10, hSeg: 8, scaleX: 0.70, scaleY: 1.10, scaleZ: 1.18, amp: 0.06, seed: 23 + sgn });
        const haunchMesh = makeMesh(`saber_haunch_${side}`, haunchGeo, matCoat);
        haunchMesh.position.set(sgn * (sRear.rx * 0.78), sRear.cy - 0.01 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunchMesh);
        blendSeamNormals(haunchMesh, null, torsoMesh, null, 0.14 * S);
    }

    // Neck, ruff mane & head assembly
    const headSpec = {
        headProfile: 'feline',
        headLen: L.headLen,
        craniumW: 0.25 * S,
        craniumH: 0.22 * S,
        snoutW: 0.145 * S,
        snoutH: 0.115 * S,
        snoutDrop: 0.022 * S,
        browRidge: 0.024 * S,
        cheekboneFlare: 0.028 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'saber_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.185 * S, rMid: 0.155 * S, rTip: 0.125 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    // Dorsal neck ruff tufts (placed strictly via evalNeckAt on bones 0..1)
    for (const [idx, u] of [0.22, 0.46, 0.70].entries()) {
        const info = neckRes.evalNeckAt(u, 0.014 * S);
        const ruffGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, scaleX: 1.05, scaleY: 0.78, scaleZ: 1.35, amp: 0.10, seed: 40 + idx });
        const ruff = makeMesh(`saber_neck_ruff_${idx + 1}`, ruffGeo, matStripe);
        ruff.position.set(...info.localPos);
        ruff.rotation.x = -0.35 + (rand() - 0.5) * 0.06;
        info.bone.add(ruff);
    }

    // Ventral cream throat fur ruff via evalNeckSurfaceAt(u, Math.PI, ...)
    for (const [idx, u] of [0.24, 0.56].entries()) {
        const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.012 * S);
        const throatGeo = makeSmoothBlob(0.082 * S, { wSeg: 8, hSeg: 6, scaleX: 1.18, scaleY: 0.65, scaleZ: 1.25, amp: 0.08, seed: 55 + idx });
        const throat = makeMesh(`saber_throat_ruff_${idx + 1}`, throatGeo, matBelly);
        throat.position.set(...vInfo.localPos);
        throat.rotation.x = vInfo.rotX;
        vInfo.bone.add(throat);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.18, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('saber_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, trim: matStripe, teeth: matIvory, trimDark: matStripe
    }, {
        faceHost: headOffset, archetypeRole: 'feline',
        irisColor: gemHex, pupilShape: 'slit',
        hasArticulatedJaw: true, fangPairs: 1, browFierceness: 0.72, jawOpenRatio: 0.0
    });

    // Iconic curved sabertooth canines anchored into upper maxilla
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rootPt = evalCreatureHeadPoint(headSpec, 0.72, sgn * 116, -0.008 * S);
        const fangPts = [
            [rootPt[0], rootPt[1] + 0.022 * S, rootPt[2]],
            [rootPt[0] + sgn * 0.008 * S, rootPt[1] - L.fangLen * 0.34, rootPt[2] + 0.012 * S],
            [rootPt[0] + sgn * 0.004 * S, rootPt[1] - L.fangLen * 0.72, rootPt[2] - 0.014 * S],
            [rootPt[0], rootPt[1] - L.fangLen, rootPt[2] - 0.044 * S]
        ];
        const fangGeo = makeTaperedTube(fangPts, [0.022 * S, 0.020 * S, 0.013 * S, 0.003 * S], 10, 8, {
            profile: 'd_trim', aspect: 1.55, normalHint: [0, 0, 1]
        });
        headOffset.add(markNamedPart(makeMesh(`saber_fang_${side}`, fangGeo, matIvory)));
    }

    // Cheek fur ruffs
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 88, -0.010 * S);
        const cheekGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, scaleX: 0.72, scaleY: 0.85, scaleZ: 1.32, amp: 0.12, seed: 71 + sgn });
        const cheek = makeMesh(`saber_cheek_ruff_${side}`, cheekGeo, matBelly);
        cheek.position.set(...cheekPt);
        cheek.rotation.set(0.14, sgn * 0.32, -sgn * 0.18);
        headOffset.add(cheek);
    }

    // Articulated feline ears (with subtle asymmetric battle-notch tilt on right ear)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.22, sgn * 48, -0.012 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_emote', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: [-25, 25] }
        }));
        const earGeo = makeRoundedBox(0.056 * S, 0.078 * S, 0.024 * S, 0.012 * S, { segments: 2, smoothness: 2.3, taper: 0.55 });
        const earMesh = makeMesh(`saber_ear_${side}`, earGeo, matCoat);
        earMesh.position.set(sgn * 0.012 * S, 0.034 * S, -0.004 * S);
        earMesh.rotation.set(-0.18, sgn * 0.26, -sgn * (side === 'r' ? 0.38 : 0.24));
        earPivot.add(earMesh);
        earGeo.dispose();

        const innerEarGeo = makeRoundedBox(0.032 * S, 0.048 * S, 0.010 * S, 0.005 * S, { segments: 1, smoothness: 2.2, taper: 0.52 });
        const innerEar = makeMesh(`saber_ear_inner_${side}`, innerEarGeo, matStripe);
        innerEar.position.set(sgn * 0.012 * S, 0.030 * S, 0.007 * S);
        innerEar.rotation.copy(earMesh.rotation);
        earPivot.add(innerEar);
        innerEarGeo.dispose();
    }

    // Brow rune gem & Tier 2+ conformed chamfron
    if (L.armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.24, tEnd: 0.84, clearance: 0.012 * S, spanAngleDeg: 74, thickness: 0.012 * S, crestHeight: 0.016 * S
        });
        headOffset.add(markNamedPart(makeMesh('saber_chamfron', chamfronGeo, matArmor)));
    }
    const browPt = evalCreatureHeadPoint(headSpec, 0.20, 0, L.armorTier >= 2 ? 0.038 * S : 0.010 * S);
    const browSettingGeo = makeRoundedBox(0.046 * S, 0.038 * S, 0.022 * S, 0.008 * S, 1, 2.3);
    const browSetting = makeMesh('saber_brow_setting', browSettingGeo, L.armorTier >= 2 ? matDarkMetal : matArmor);
    browSetting.position.set(...browPt);
    browSetting.rotation.x = -0.35;
    headOffset.add(browSetting);
    browSettingGeo.dispose();

    const browGemGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 1.05, scaleZ: 0.65 });
    const browGem = makeMesh('saber_brow_gem', browGemGeo, matGem);
    browGem.position.set(browPt[0], browPt[1] + 0.004 * S, browPt[2] + 0.010 * S);
    headOffset.add(browGem);

    // 4 Muscular 3-bone digitigrade feline legs
    const deg = Math.PI / 180;
    let frontLegLen = L.hipY - 0.06 * S;
    let rearLegLen = L.hipY - 0.06 * S;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -15 : 40;
        const ankleX = isFront ? 4 : -20;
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
                rTop: (isFront ? 0.128 : 0.132) * S,
                chubbyFlare: 0.18,
                rJoint: 0.082 * S,
                rEnd: 0.064 * S,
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
                primary: matCoat, claw: matIvory, pad: matStripe
            }, { scale: S * 1.18 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (L.armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.80,
                    clearance: 0.012 * S, flareTop: 0.010 * S, flareBot: 0.006 * S, radialSeg: 10
                });
                leg.lowerAttachFrame.add(makeMesh(`saber_greave_${prefix}${side}`, greaveGeo, matArmor));
            }
        }
    }

    // Muscular sabertooth bobtail with tufted tip
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S, style: 'terrestrial', name: 'saber_tail',
        points: [[0, 0, 0], [0, -0.06 * S, -0.18 * S], [0, -0.18 * S, -0.34 * S]],
        radii: [0.056 * S, 0.044 * S, 0.032 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailTuftGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 0.85, scaleZ: 1.45, amp: 0.10, seed: 88 });
    const tailTuft = makeMesh('saber_tail_tuft', tailTuftGeo, matStripe);
    tailTuft.position.set(0, 0, -0.02 * S);
    tailRes.tipBone.add(tailTuft);

    // Tier 1+: Conformed saddle blanket, sculpted leather saddle, girth strap, asymmetric bedroll & satchel
    if (L.armorTier >= 1) {
        const blanketGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.28 * S, L.saddleZ + 0.28 * S, {
            segZ: 8, segA: 14, spanAngleDeg: 148, thickness: 0.014 * S, clearance: 0.008 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('saber_blanket', blanketGeo, matCloth)));

        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.20 * S, {
            segZ: 8, segA: 12, spanAngleDeg: 112, thickness: 0.020 * S, clearance: 0.024 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('saber_saddle', saddleGeo, matLeather)));

        // Pommel & cantle strictly outside |z - L.saddleZ| <= 0.14 * S
        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.20 * S, 0, 0.048 * S);
        const pommelGeo = makeRoundedBox(0.24 * S, 0.088 * S, 0.068 * S, 0.020 * S, { segments: 2, smoothness: 2.3, taper: 0.82 });
        const pommel = makeMesh('saber_saddle_pommel', pommelGeo, matLeather);
        pommel.position.set(...pommelPt);
        pommel.rotation.x = 0.24;
        bodyPivot.add(pommel);
        pommelGeo.dispose();

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.20 * S, 0, 0.056 * S);
        const cantleGeo = makeRoundedBox(0.28 * S, 0.115 * S, 0.072 * S, 0.022 * S, { segments: 2, smoothness: 2.3, taper: 0.88 });
        const cantle = makeMesh('saber_saddle_cantle', cantleGeo, matLeather);
        cantle.position.set(...cantlePt);
        cantle.rotation.x = -0.28;
        bodyPivot.add(cantle);
        cantleGeo.dispose();

        // Girth cinch strap wrapping under the barrel
        const girthPts = [];
        for (let k = 0; k <= 12; k++) {
            const ang = (-Math.PI * 0.85) + (k / 12) * (Math.PI * 1.70);
            girthPts.push(torsoSpec.evalSurfaceAt(L.saddleZ + 0.04 * S, ang, 0.012 * S));
        }
        const girthGeo = makeTaperedTube(girthPts, 0.016 * S, 16, 6, { profile: 'strap', aspect: 0.42, normalHint: [0, 0, 1] });
        bodyPivot.add(makeMesh('saber_girth_strap', girthGeo, matLeather));

        // Hero Asymmetric Accent #1: Conformed bedroll on right flank
        buildSaddleBedroll('saber_bedroll_r', torsoSpec, {
            cloth: matCloth, strap: matLeather, buckle: matArmor
        }, {
            scale: S, zCenter: L.saddleZ - 0.26 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Hero Asymmetric Accent #2: Conformed expedition satchel with tribal emblem on left flank
        const sFrameL = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.24 * S, Math.PI * 0.48, 0.028 * S);
        const satchelGeo = makeRoundedBox(0.088 * S, 0.165 * S, 0.195 * S, 0.018 * S, 2, 2.3);
        const satchelMesh = markNamedPart(makeMesh('saber_satchel_l', satchelGeo, matLeather));
        satchelMesh.position.set(...sFrameL.pos);
        satchelMesh.rotation.set(...sFrameL.rotLongitudinal);
        bodyPivot.add(satchelMesh);
        satchelGeo.dispose();

        const claspGeo = makeRoundedBox(0.022 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 2.4);
        const clasp = makeMesh('saber_satchel_clasp', claspGeo, matArmor);
        clasp.position.set(0.042 * S, -0.024 * S, 0);
        satchelMesh.add(clasp);
        claspGeo.dispose();

        mountSurfaceDecal('saber_satchel_crest', satchelMesh, matCrestDecal, [0.11 * S, 0.11 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // Tier 2+: Chest peytral breastplate + glowing rune core + shoulder pauldrons
    if (L.armorTier >= 2) {
        const chestPt = torsoSpec.evalAtZ(L.halfL * 0.84);
        const peytralGeo = makeCurvedPatch(chestPt.rx * 1.38, chestPt.ry * 0.92, 0.018 * S, 1.55, 0.45, { segX: 6, segY: 4, oval: 0.82 });
        const peytral = markNamedPart(makeMesh('saber_peytral', peytralGeo, matArmor));
        peytral.position.set(0, chestPt.cy - 0.04 * S, L.halfL * 0.88 + 0.02 * S);
        peytral.rotation.x = 0.28;
        bodyPivot.add(peytral);
        peytralGeo.dispose();

        const chestGemGeo = makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 1.15, scaleZ: 0.55 });
        const chestGem = makeMesh('saber_chest_gem', chestGemGeo, matGem);
        chestGem.position.set(0, chestPt.cy - 0.04 * S, L.halfL * 0.88 + 0.044 * S);
        bodyPivot.add(chestGem);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.03 * S, sgn * Math.PI * 0.44, 0.018 * S);
            const pauldronGeo = makeRoundedBox(0.036 * S, 0.18 * S, 0.22 * S, 0.012 * S, { segments: 2, smoothness: 2.3, taper: 0.86 });
            const pauldron = markNamedPart(makeMesh(`saber_pauldron_${side}`, pauldronGeo, matArmor));
            pauldron.position.set(...shFrame.pos);
            pauldron.rotation.set(...shFrame.rotLongitudinal);
            bodyPivot.add(pauldron);
            pauldronGeo.dispose();

            const trimGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.18 * S, 0.008 * S, 1, 2.3);
            const trim = makeMesh(`saber_pauldron_trim_${side}`, trimGeo, matDarkMetal);
            trim.position.set(0, 0.055 * S, 0);
            pauldron.add(trim);
            trimGeo.dispose();
        }
    }

    // Tier 3: Heavy croup haunch barding + armored neck collar
    if (L.armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ - 0.02 * S, sgn * Math.PI * 0.44, 0.018 * S);
            const croupGeo = makeRoundedBox(0.034 * S, 0.17 * S, 0.23 * S, 0.012 * S, { segments: 2, smoothness: 2.3, taper: 0.84 });
            const croupPlate = markNamedPart(makeMesh(`saber_croup_plate_${side}`, croupGeo, matArmor));
            croupPlate.position.set(...cFrame.pos);
            croupPlate.rotation.set(...cFrame.rotLongitudinal);
            bodyPivot.add(croupPlate);
            croupGeo.dispose();
        }
        const gorgetInfo = neckRes.evalNeckSurfaceAt(0.32, Math.PI, 0.022 * S);
        const gorgetGeo = makeRoundedBox(0.24 * S, 0.075 * S, 0.038 * S, 0.012 * S, 2, 2.3);
        const gorget = makeMesh('saber_neck_gorget', gorgetGeo, matArmor);
        gorget.position.set(...gorgetInfo.localPos);
        gorget.rotation.x = gorgetInfo.rotX;
        gorgetInfo.bone.add(gorget);
        gorgetGeo.dispose();
    }

    // Mandatory mount sockets & dynamic swinging stirrups
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, L.armorTier >= 1 ? 0.046 * S : 0.018 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.022 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (L.armorTier >= 1) {
            const strapGeo = makeRoundedBox(0.018 * S, 0.26 * S, 0.036 * S, 0.005 * S, 1, 2.4);
            const strap = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
            strap.position.set(0, -0.13 * S, 0);
            stPivot.add(strap);
            strapGeo.dispose();

            const ironGeo = makeRoundedBox(0.028 * S, 0.095 * S, 0.088 * S, 0.010 * S, 1, 2.6);
            const iron = makeMesh(`stirrup_iron_${side}`, ironGeo, matArmor);
            iron.position.set(0, -0.29 * S, 0);
            stPivot.add(iron);
            ironGeo.dispose();
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -0.33 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.082 * S, -0.035 * S, L.headLen * 0.64], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sRear.rx + 0.04 * S), sRear.cy + 0.04 * S, L.saddleZ - 0.24 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addSocket('head_top', headOffset, [0, 0.13 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', (faceRes && faceRes.jawPivot) || headOffset, [0, -0.03 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_saber_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_saber_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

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
            stirrupDropY: Number((0.33 * S).toFixed(4))
        }
    });
}