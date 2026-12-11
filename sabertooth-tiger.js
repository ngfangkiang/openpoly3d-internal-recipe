// Asset: sabertooth_tiger | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Prehistoric Smilodon quadruped with curved saber fangs, feline musculature, and tiered primal gear.

export const meta = {
    id: 'sabertooth_tiger',
    name: 'Sabertooth Tiger',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_predator', 'equippable_sockets'],
    sceneTags: ['sabertooth', 'tiger', 'smilodon', 'prehistoric', 'feline', 'predator', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_smilodon', options: ['golden_smilodon', 'frost_tundra', 'shadow_panther'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.24, min: 1.10, max: 1.40, step: 0.06 },
        fangScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        gearTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Smilodon', values: { colorway: 'golden_smilodon', accentColor: '', bodyLength: 1.24, fangScale: 1.0, gearTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Cub Hunter', values: { colorway: 'golden_smilodon', accentColor: '', bodyLength: 1.10, fangScale: 0.80, gearTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Alpha Frost Stalker', values: { colorway: 'frost_tundra', accentColor: '', bodyLength: 1.40, fangScale: 1.30, gearTier: 2, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Obsidian Night Prowler', values: { colorway: 'shadow_panther', accentColor: '#00E5FF', bodyLength: 1.26, fangScale: 1.15, gearTier: 2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Untamed Tundra Beast', values: { colorway: 'frost_tundra', accentColor: '#FF9E2C', bodyLength: 1.30, fangScale: 1.10, gearTier: 0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['woolly_mammoth', 'dire_wolf_alpha', 'prehistoric_bone_spear', 'glacial_ice_crag'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeRoundedBox, makeLatheProfile,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_smilodon', 'frost_tundra', 'shadow_panther'], 'golden_smilodon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.10, 1.40, 1.24);
    const fangScale = clamp(options.fangScale, 0.75, 1.30, 1.0);
    const gearTier = clampInt(options.gearTier, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, fangScale, gearTier, nightMode, scale: S });

    const PALETTES = {
        golden_smilodon: { coat: '#C8843B', belly: '#F2DEC0', stripe: '#4A2B16', dark: '#2C1B12', ivory: '#F5EEDB', leather: '#5E3B22', metal: '#C99642', eye: '#F4A623', gem: '#FF9E2C' },
        frost_tundra: { coat: '#D8DFE6', belly: '#F4F7FA', stripe: '#667586', dark: '#2F3945', ivory: '#F8F4E8', leather: '#4F3C30', metal: '#9AA8B8', eye: '#3CC8FF', gem: '#00E5FF' },
        shadow_panther: { coat: '#2D313B', belly: '#4A505E', stripe: '#181A20', dark: '#14161B', ivory: '#ECE6D6', leather: '#472E20', metal: '#B8904C', eye: '#00E5FF', gem: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_smilodon;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.245 * S,
        chestRy: 0.275 * S,
        hipY: 0.66 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.02 * S,
        headLen: 0.36 * S,
        craniumW: 0.245 * S,
        craniumH: 0.225 * S,
        snoutW: 0.155 * S,
        snoutH: 0.132 * S,
        neckH: 0.23 * S,
        neckFwd: 0.24 * S,
        fangLen: 0.175 * fangScale * S
    });

    const matCoat = makeMat('mat_saber_coat', 'organic_skin', { color: pal.coat, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matBelly = makeMat('mat_saber_belly', 'organic_skin', { color: pal.belly, roughness: 0.68, metalness: 0.01, microKind: 'cloth' });
    const matStripe = makeMat('mat_saber_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.70, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matDark = makeMat('mat_saber_dark', 'secondary_trim', { color: pal.dark, roughness: 0.78, metalness: 0.02 });
    const matIvory = makeMat('mat_saber_ivory', 'stone_mineral', { color: pal.ivory, roughness: 0.34, metalness: 0.04, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_saber_leather', 'cloth_accent', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_saber_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matScar = makeMat('mat_saber_scar', 'organic_skin', { color: '#8C4E48', roughness: 0.54, metalness: 0.02 });
    const matGum = makeMat('mat_saber_gum', 'organic_skin', { color: '#6E3538', roughness: 0.42, metalness: 0.02 });
    const matTongue = makeMat('mat_saber_tongue', 'organic_skin', { color: '#B85A5E', roughness: 0.38, metalness: 0.02 });
    const matGem = makeMat('mat_saber_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_smilodon;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_saber_coat) matByName.mat_saber_coat.color.set(p.coat);
        if (matByName.mat_saber_belly) matByName.mat_saber_belly.color.set(p.belly);
        if (matByName.mat_saber_stripe) matByName.mat_saber_stripe.color.set(p.stripe);
        if (matByName.mat_saber_dark) matByName.mat_saber_dark.color.set(p.dark);
        if (matByName.mat_saber_ivory) matByName.mat_saber_ivory.color.set(p.ivory);
        if (matByName.mat_saber_leather) matByName.mat_saber_leather.color.set(p.leather);
        if (matByName.mat_saber_metal) matByName.mat_saber_metal.color.set(p.metal);
        if (matByName.mat_saber_gem) {
            matByName.mat_saber_gem.color.set(g);
            setDayEmissive(matByName.mat_saber_gem, g, 0.18);
            setNightEmissive(matByName.mat_saber_gem, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-16, 16] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.88, 0.03 * S, {
        dorsalRidge: 0.04, sternalKeel: 0.14, bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.15, ribFluting: 0.06, flankTuck: 0.16, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('sabertooth_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral countershaded cream belly patch
    const bellyPatchGeo = makeCurvedPatch(sMid.rx * 1.42, L.len * 0.66, 0.016 * S, 1.85, 0.35, { segX: 6, segY: 3, oval: 0.85 });
    const bellyPatch = makeMesh('sabertooth_belly_patch', bellyPatchGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.014 * S, 0.02 * S);
    bellyPatch.rotation.set(Math.PI * 0.5, 0, 0);
    bodyPivot.add(bellyPatch);
    bellyPatchGeo.dispose();

    // Muscular scapula & rear haunch masses embedded cleanly into body_pivot
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.135 * S, { wSeg: 10, hSeg: 8, scaleX: 0.62, scaleY: 1.18, scaleZ: 1.05, amp: 0.04 });
        const scapMesh = makeMesh(`sabertooth_scapula_${side}`, scapGeo, matCoat);
        scapMesh.position.set(sgn * (sFront.rx * 0.72), sFront.cy + 0.03 * S, L.frontZ - 0.01 * S);
        scapMesh.rotation.set(0.12, 0, -sgn * 0.18);
        bodyPivot.add(scapMesh);
        scapGeo.dispose();

        const haunchGeo = makeSmoothBlob(0.128 * S, { wSeg: 10, hSeg: 8, scaleX: 0.64, scaleY: 1.12, scaleZ: 1.08, amp: 0.04 });
        const haunchMesh = makeMesh(`sabertooth_haunch_${side}`, haunchGeo, matCoat);
        haunchMesh.position.set(sgn * (sRear.rx * 0.72), sRear.cy + 0.01 * S, L.rearZ + 0.02 * S);
        haunchMesh.rotation.set(-0.14, 0, -sgn * 0.14);
        bodyPivot.add(haunchMesh);
        haunchGeo.dispose();
    }

    // Conformed tiger stripes along flanks & back (kept clear of z > 0.78*halfL)
    const stripeZs = [L.halfL * 0.42, L.halfL * 0.18, -L.halfL * 0.08, -L.halfL * 0.34, -L.halfL * 0.58];
    for (const [idx, zPos] of stripeZs.entries()) {
        const bandW = (idx % 2 === 0 ? 0.044 : 0.036) * S;
        const stripeGeo = makeConformedSaddlePad(torsoSpec, zPos - bandW * 0.5, zPos + bandW * 0.5, {
            segZ: 2, segA: 12, spanAngleDeg: idx === 0 ? 118 : 132, thickness: 0.008 * S, clearance: 0.004 * S
        });
        bodyPivot.add(makeMesh(`sabertooth_stripe_${idx + 1}`, stripeGeo, matStripe));
        stripeGeo.dispose();
    }

    // Skinned muscular neck with dorsal scruff & ventral chest ruff
    const headSpec = {
        headProfile: 'feline', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: L.snoutW, snoutH: L.snoutH,
        snoutDrop: 0.018 * S, browRidge: 0.024 * S, cheekboneFlare: 0.034 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'sabertooth_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.165 * S, rMid: 0.142 * S, rTip: 0.115 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (const [i, uVal] of [0.22, 0.48, 0.72].entries()) {
        const info = neckRes.evalNeckAt(uVal, 0.008 * S);
        const tuftGeo = makeSmoothBlob((0.056 - i * 0.006) * S, { wSeg: 8, hSeg: 6, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.45, amp: 0.08 });
        const tuft = makeMesh(`sabertooth_neck_scruff_${i + 1}`, tuftGeo, i === 1 ? matStripe : matCoat);
        tuft.position.set(...info.localPos);
        tuft.rotation.set(-0.35, 0, (rand() - 0.5) * 0.08);
        info.bone.add(tuft);
        tuftGeo.dispose();

        const vInfo = neckRes.evalNeckSurfaceAt(uVal, Math.PI, 0.006 * S);
        const ruffGeo = makeSmoothBlob((0.068 - i * 0.008) * S, { wSeg: 8, hSeg: 6, scaleX: 1.45, scaleY: 0.65, scaleZ: 1.25, amp: 0.07 });
        const ruff = makeMesh(`sabertooth_throat_ruff_${i + 1}`, ruffGeo, matBelly);
        ruff.position.set(...vInfo.localPos);
        ruff.rotation.set(vInfo.rotX, 0, 0);
        vInfo.bone.add(ruff);
        ruffGeo.dispose();
    }

    // Head pivot & feline skull
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 34], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('sabertooth_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, primary: matCoat, trim: matStripe, horn: matIvory,
        nostril: matDark, trimDark: matDark, gum: matGum, teeth: matIvory, tongue: matTongue
    }, {
        faceHost: headOffset, archetypeRole: 'feline', irisColor: pal.eye, pupilShape: 'slit',
        browFierceness: 0.78, hasArticulatedJaw: true, jawOpenRatio: 0.14, fangPairs: 1, attachCorrectives: true
    });

    // Iconic Twin Curved Saber Fangs anchored in upper maxilla
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fangPts = [
            [0, 0.026 * S, 0],
            [sgn * 0.004 * S, -L.fangLen * 0.36, L.fangLen * 0.09],
            [sgn * 0.002 * S, -L.fangLen * 0.74, -L.fangLen * 0.02],
            [0, -L.fangLen, -L.fangLen * 0.17]
        ];
        const fangRadii = [0.021 * S, 0.0175 * S, 0.0105 * S, 0.0022 * S];
        const fangGeo = makeTaperedTube(fangPts, fangRadii, 12, 8, { profile: 'blade_lock', aspect: 1.55, normalHint: [0, 0, 1] });
        const fangMesh = markNamedPart(makeMesh(`saber_fang_${side}`, fangGeo, matIvory));
        fangMesh.position.set(sgn * (L.snoutW * 0.34), -L.snoutH * 0.24, L.headLen * 0.64);
        headOffset.add(fangMesh);
        fangGeo.dispose();

        // Cheek fur tufts
        const cheekGeo = makeSmoothBlob(0.062 * S, { wSeg: 8, hSeg: 6, scaleX: 0.72, scaleY: 0.85, scaleZ: 1.35, amp: 0.08 });
        const cheekMesh = makeMesh(`sabertooth_cheek_ruff_${side}`, cheekGeo, matBelly);
        cheekMesh.position.set(sgn * (L.craniumW * 0.48), -L.craniumH * 0.16, L.headLen * 0.22);
        cheekMesh.rotation.set(0.12, sgn * 0.34, -sgn * 0.22);
        headOffset.add(cheekMesh);
        cheekGeo.dispose();

        // Articulated Rounded Feline Ears
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, [
            sgn * (L.craniumW * 0.38), L.craniumH * 0.42, L.headLen * 0.05
        ], {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: [-18, 18] }
        }));
        const earOuterGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 1.15, scaleZ: 0.48, amp: 0.04 });
        const earOuter = makeMesh(`sabertooth_ear_outer_${side}`, earOuterGeo, matCoat);
        earOuter.position.set(sgn * 0.01 * S, 0.034 * S, 0);
        earOuter.rotation.set(-0.18, sgn * 0.28, -sgn * 0.26);
        earPivot.add(earOuter);
        earOuterGeo.dispose();

        const earInnerGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, scaleX: 0.78, scaleY: 1.0, scaleZ: 0.32, amp: 0.02 });
        const earInner = makeMesh(`sabertooth_ear_inner_${side}`, earInnerGeo, matBelly);
        earInner.position.set(sgn * 0.01 * S, 0.032 * S, 0.012 * S);
        earInner.rotation.set(-0.18, sgn * 0.28, -sgn * 0.26);
        earPivot.add(earInner);
        earInnerGeo.dispose();

        // Hero Asymmetric Accent #1: Twin brass ear rings on left ear when gearTier >= 1
        if (side === 'l' && gearTier >= 1) {
            for (const [rIdx, rY] of [0.026 * S, 0.048 * S].entries()) {
                const ringPts = [
                    [0.032 * S, rY - 0.012 * S, 0.012 * S],
                    [0.046 * S, rY, 0.002 * S],
                    [0.032 * S, rY + 0.012 * S, -0.010 * S]
                ];
                const ringGeo = makeTaperedTube(ringPts, 0.0055 * S, 8, 6);
                earPivot.add(makeMesh(`saber_ear_ring_${rIdx + 1}`, ringGeo, matMetal));
                ringGeo.dispose();
            }
        }
    }

    // Hero Asymmetric Accent #2: Battle scar across right brow (-X)
    const scarGeo = makeRoundedBox(0.012 * S, 0.068 * S, 0.012 * S, 0.004 * S, 1, 2.2);
    const scarMesh = makeMesh('sabertooth_brow_scar_r', scarGeo, matScar);
    scarMesh.position.set(-L.craniumW * 0.26, L.craniumH * 0.14, L.headLen * 0.44);
    scarMesh.rotation.set(0.24, -0.32, 0.42);
    headOffset.add(scarMesh);
    scarGeo.dispose();

    // Optional Conformed Bone Brow Guard (gearTier >= 2)
    if (gearTier >= 2) {
        const helmGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.56, spanAngleDeg: 68, thickness: 0.014 * S, clearance: 0.012 * S, crestHeight: 0.012 * S
        });
        headOffset.add(markNamedPart(makeMesh('sabertooth_brow_plate', helmGeo, matIvory)));
        helmGeo.dispose();
    }

    // 4 Muscular Digitigrade Feline Legs (Front +X/-X, Rear -X/+X/-X)
    const deg = Math.PI / 180;
    let frontLegLen = L.hipY;
    let rearLegLen = L.hipY;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -15 : 42;
        const ankleX = isFront ? 4 : -22;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.052 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop; else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.105 : 0.098) * S, rJoint: 0.068 * S, rEnd: 0.052 * S,
                chubbyFlare: 0.22, profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'feline_paw', {
                primary: matCoat, claw: matIvory, pad: matDark
            }, { scale: S * 1.15 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);
        }
    }

    // Distinctive Muscular Bobbed Smilodon Tail
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S, style: 'terrestrial', name: 'sabertooth_tail',
        points: [[0, 0, 0], [0, -0.05 * S, -0.17 * S], [0, -0.15 * S, -0.32 * S], [0, -0.11 * S, -0.44 * S]],
        radii: [0.056 * S, 0.046 * S, 0.038 * S, 0.030 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailTipGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, scaleX: 0.9, scaleY: 0.9, scaleZ: 1.35, amp: 0.06 });
    const tailTip = makeMesh('sabertooth_tail_tuft', tailTipGeo, matDark);
    tailTip.position.set(0, 0, 0);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    // Tier 1 Structure: Primal Leather Collar, Bone Teeth & Glowing Rune Amulet
    if (gearTier >= 1) {
        const collarInfo = neckRes.evalNeckSurfaceAt(0.18, 0, 0);
        const collarPts = [];
        const rCollar = collarInfo.radius + 0.022 * S;
        for (let i = 0; i <= 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            collarPts.push([Math.sin(ang) * rCollar, Math.cos(ang) * rCollar * 0.96, 0]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.022 * S, 16, 8, { closed: true, profile: 'strap', aspect: 1.5 });
        const collarMesh = markNamedPart(makeMesh('sabertooth_collar', collarGeo, matLeather));
        collarMesh.position.set(0, 0.03 * S, 0.02 * S);
        collarMesh.rotation.set(0.38, 0, 0);
        neckRes.bones[0].add(collarMesh);
        collarGeo.dispose();

        // Pendant bone-fang charms + glowing rune core at front-ventral collar
        const amuletGeo = makeRoundedBox(0.056 * S, 0.064 * S, 0.022 * S, 0.012 * S, 1, 2.3);
        const amuletFrame = makeMesh('sabertooth_amulet_frame', amuletGeo, matMetal);
        amuletFrame.position.set(0, -rCollar * 0.92, 0.055 * S);
        amuletFrame.rotation.set(0.28, 0, 0);
        neckRes.bones[0].add(amuletFrame);
        amuletGeo.dispose();

        const gemGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, scaleX: 0.9, scaleY: 1.25, scaleZ: 0.65 });
        const gemMesh = markNamedPart(makeMesh('sabertooth_amulet_gem', gemGeo, matGem));
        gemMesh.position.set(0, -rCollar * 0.92, 0.068 * S);
        neckRes.bones[0].add(gemMesh);
        gemGeo.dispose();

        const toothGeo = makeLatheProfile([[0, 0], [0.011 * S, 0.005 * S], [0.007 * S, 0.028 * S], [0, 0.048 * S]], 8);
        for (const [tIdx, angDeg] of [-48, -24, 24, 48].entries()) {
            const rad = angDeg * deg;
            const tooth = makeMesh(`sabertooth_collar_tooth_${tIdx + 1}`, toothGeo, matIvory);
            tooth.position.set(Math.sin(rad) * (rCollar + 0.012 * S), -Math.cos(rad) * (rCollar + 0.008 * S), 0.045 * S);
            tooth.rotation.set(Math.PI + 0.25, 0, rad * 0.7);
            neckRes.bones[0].add(tooth);
        }
        toothGeo.dispose();
    }

    // Tier 2 Structure: Conformed Primal War Harness, Shoulder Bone Plates & Asymmetric Flank Pouch
    if (gearTier >= 2) {
        const harnessGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.19 * S, L.saddleZ + 0.19 * S, {
            segZ: 5, segA: 14, spanAngleDeg: 142, thickness: 0.018 * S, clearance: 0.012 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('sabertooth_war_harness', harnessGeo, matLeather)));
        harnessGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const sf = torsoSpec.evalSurfaceFrameAt(L.frontZ - 0.04 * S, sgn * 1.15, 0.010 * S);
            const plateGeo = makeCurvedPatch(0.15 * S, 0.17 * S, 0.018 * S, 1.4, 0.8, { segX: 6, segY: 4, oval: 0.78 });
            const plate = makeMesh(`sabertooth_shoulder_guard_${side}`, plateGeo, matIvory);
            plate.position.set(...sf.pos);
            plate.rotation.set(...sf.rotLongitudinal);
            bodyPivot.add(plate);
            plateGeo.dispose();
        }

        // Asymmetric right-flank leather trophy pouch
        const pouchFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.24 * S, -1.12, 0.022 * S);
        const pouchGeo = makeRoundedBox(0.08 * S, 0.13 * S, 0.16 * S, 0.018 * S, 2, 2.3);
        const pouchMesh = markNamedPart(makeMesh('sabertooth_flank_pouch_r', pouchGeo, matLeather));
        pouchMesh.position.set(...pouchFrame.pos);
        pouchMesh.rotation.set(...pouchFrame.rotLongitudinal);
        bodyPivot.add(pouchMesh);
        pouchGeo.dispose();

        const claspGeo = makeRoundedBox(0.028 * S, 0.032 * S, 0.024 * S, 0.006 * S, 1, 2.2);
        const clasp = makeMesh('sabertooth_pouch_clasp', claspGeo, matMetal);
        clasp.position.set(-0.038 * S, 0.01 * S, 0);
        pouchMesh.add(clasp);
        claspGeo.dispose();
    }

    // Standard Quadruped Sockets
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (gearTier >= 2 ? 0.032 : 0.016) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.56, L.headLen * 0.08], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -L.snoutH * 0.22, L.headLen * 0.78];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    // Analytical Physics Colliders
    addAutoCollider(torsoMesh, { name: 'col_sabertooth_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z', pad: 0.02 * S });
    addAutoCollider(headMesh, { name: 'col_sabertooth_head', type: 'sphere', parentNode: headPivot, layer: 'creature', pad: 0.02 * S });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4))
        }
    });
}