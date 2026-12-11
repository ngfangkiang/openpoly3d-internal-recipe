// Asset: ram | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Alpine Bighorn Ram (creature_mount / quadruped_creature) with spiraling ridged horns, wool tiers, and alpine bell collar.

export const meta = {
    id: 'ram',
    name: 'Alpine Bighorn Ram',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wildlife_creature', 'headbutt_charge', 'equippable_sockets'],
    sceneTags: ['ram', 'bighorn', 'sheep', 'mountain', 'wildlife', 'alpine', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_brown', options: ['alpine_brown', 'snow_ivory', 'obsidian_crag'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.06, min: 0.94, max: 1.20, step: 0.04 },
        hornCurlScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.70, max: 1.35, step: 0.05 },
        woolTrimTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alpine Bighorn', values: { colorway: 'alpine_brown', accentColor: '', bodyLength: 1.06, hornCurlScale: 1.0, woolTrimTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Shorn Yearling', values: { colorway: 'alpine_brown', accentColor: '', bodyLength: 0.94, hornCurlScale: 0.70, woolTrimTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Snow Patriarch', values: { colorway: 'snow_ivory', accentColor: '', bodyLength: 1.20, hornCurlScale: 1.35, woolTrimTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Crag Spirit Ram', values: { colorway: 'obsidian_crag', accentColor: '#00E5FF', bodyLength: 1.08, hornCurlScale: 1.15, woolTrimTier: 3, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Highland Scout', values: { colorway: 'snow_ivory', accentColor: '#FF9E2C', bodyLength: 1.12, hornCurlScale: 0.85, woolTrimTier: 1, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['mountain_goat', 'alpine_pine_tree', 'crag_boulder_cluster', 'shepherd_crook'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeSkinnedLimb, makeSculptedPawOrHoof, makeConformedLimbCuff,
        makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeRoundedBox, makeLatheProfile, blendSeamNormals,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_brown', 'snow_ivory', 'obsidian_crag'], 'alpine_brown');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.94, 1.20, 1.06);
    const hornCurlScale = clamp(options.hornCurlScale, 0.70, 1.35, 1.0);
    const woolTrimTier = clampInt(options.woolTrimTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornCurlScale, woolTrimTier, nightMode, scale: S });

    const PALETTES = {
        alpine_brown: {
            coat: '#7E6551', belly: '#D8C7B2', wool: '#E9DFCF', dark: '#3D2F26',
            muzzle: '#C4B19B', horn: '#9E8565', hornDark: '#69553E',
            hoof: '#2A2522', leather: '#5A3A22', brass: '#D4A24C', iris: '#D89B3C', glow: '#FF9E2C'
        },
        snow_ivory: {
            coat: '#DCD6CB', belly: '#F4EFE6', wool: '#F7F3EC', dark: '#4B4844',
            muzzle: '#C9BFB0', horn: '#C2A87E', hornDark: '#877050',
            hoof: '#2E2E30', leather: '#6B4423', brass: '#E0B24C', iris: '#5B9BD5', glow: '#FF9E2C'
        },
        obsidian_crag: {
            coat: '#343842', belly: '#636A78', wool: '#484E5C', dark: '#1D2028',
            muzzle: '#525866', horn: '#6E7482', hornDark: '#3E434E',
            hoof: '#1A1C22', leather: '#3B2820', brass: '#9CA8B8', iris: '#00E5FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_brown;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.25 * S,
        chestRy: 0.27 * S,
        hipY: 0.64 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.02 * S,
        neckH: 0.31 * S,
        neckFwd: 0.24 * S,
        headLen: 0.35 * S,
        headPitchRad: 0.58,
        rHornBase: 0.052 * S * Math.pow(hornCurlScale, 0.35),
        rHornTip: 0.014 * S,
        hornSpan: 0.27 * S * hornCurlScale,
        rBell: 0.042 * S
    });

    const matCoat = makeMat('mat_ram_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matBelly = makeMat('mat_ram_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.72, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matWool = makeMat('mat_ram_wool', 'cloth_accent', {
        color: pal.wool, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matDark = makeMat('mat_ram_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.70, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matMuzzle = makeMat('mat_ram_muzzle', 'organic_skin', {
        color: pal.muzzle, roughness: 0.56, metalness: 0.02
    });
    const matHorn = makeMat('mat_ram_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone'
    });
    const matHornDark = makeMat('mat_ram_horn_dark', 'secondary_trim', {
        color: pal.hornDark, roughness: 0.52, metalness: 0.04, microKind: 'horn_bone'
    });
    const matHoof = makeMat('mat_ram_hoof', 'secondary_trim', {
        color: pal.hoof, roughness: 0.34, metalness: 0.06
    });
    const matLeather = makeMat('mat_ram_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_ram_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_ram_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_brown;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ram_coat) matByName.mat_ram_coat.color.set(p.coat);
        if (matByName.mat_ram_belly) matByName.mat_ram_belly.color.set(p.belly);
        if (matByName.mat_ram_wool) matByName.mat_ram_wool.color.set(p.wool);
        if (matByName.mat_ram_dark) matByName.mat_ram_dark.color.set(p.dark);
        if (matByName.mat_ram_muzzle) matByName.mat_ram_muzzle.color.set(p.muzzle);
        if (matByName.mat_ram_horn) matByName.mat_ram_horn.color.set(p.horn);
        if (matByName.mat_ram_horn_dark) matByName.mat_ram_horn_dark.color.set(p.hornDark);
        if (matByName.mat_ram_hoof) matByName.mat_ram_hoof.color.set(p.hoof);
        if (matByName.mat_ram_leather) matByName.mat_ram_leather.color.set(p.leather);
        if (matByName.mat_ram_brass) matByName.mat_ram_brass.color.set(p.brass);
        if (matByName.mat_ram_glow) {
            matByName.mat_ram_glow.color.set(g);
            setDayEmissive(matByName.mat_ram_glow, g, 0.15);
            setNightEmissive(matByName.mat_ram_glow, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.90, 0.96, 0.03 * S, {
        dorsalRidge: 0.05,
        sternalKeel: 0.14,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.04, flankTuck: 0.08, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('ram_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matCoat));
    bodyPivot.add(torsoMesh);

    const sBelly = torsoSpec.evalAtZ(0);
    const bellyPatchGeo = makeCurvedPatch(sBelly.rx * 1.15, L.len * 0.62, 0.016 * S, 1.65, 0.28, { segX: 6, segY: 3, oval: 0.82 });
    const bellyPatch = makeMesh('ram_belly_patch', bellyPatchGeo, matBelly);
    bellyPatch.position.set(0, sBelly.botY + 0.012 * S, 0);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);

    const sRump = torsoSpec.evalAtZ(-L.halfL * 0.74);
    const rumpPatch = makeMesh('ram_rump_patch', makeSmoothBlob(sRump.rx * 0.78, {
        wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.05, scaleY: 0.92, scaleZ: 0.62, seed: 19
    }), matBelly);
    rumpPatch.position.set(0, sRump.cy + 0.01 * S, -L.halfL * 0.76);
    bodyPivot.add(rumpPatch);

    const dorsalPts = [];
    for (let i = 0; i <= 5; i++) {
        const zVal = L.halfL * (0.64 - i * 0.27);
        const pt = torsoSpec.evalSurfaceAt(zVal, 0, -0.008 * S);
        dorsalPts.push(pt);
    }
    const dorsalStripe = makeMesh('ram_dorsal_stripe', makeTaperedTube(dorsalPts, [0.024 * S, 0.032 * S, 0.028 * S, 0.024 * S, 0.022 * S, 0.016 * S], 12, 6, {
        profile: 'd_trim', normalHint: [0, 1, 0], aspect: 0.55
    }), matDark);
    bodyPivot.add(dorsalStripe);

    torsoMesh.updateMatrixWorld(true);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sFront = torsoSpec.evalAtZ(L.frontZ);
        const scap = makeMesh(`ram_scapula_${side}`, makeSmoothBlob(0.115 * S, {
            wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.72, scaleY: 1.18, scaleZ: 1.12, seed: sgn > 0 ? 31 : 37
        }), matCoat);
        scap.position.set(sgn * (sFront.rx * 0.64), sFront.cy - 0.02 * S, L.frontZ + 0.02 * S);
        bodyPivot.add(scap);
        scap.updateMatrixWorld(true);
        blendSeamNormals(scap, scap.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.045 * S);

        const sRear = torsoSpec.evalAtZ(L.rearZ);
        const haunch = makeMesh(`ram_haunch_${side}`, makeSmoothBlob(0.125 * S, {
            wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.78, scaleY: 1.16, scaleZ: 1.24, seed: sgn > 0 ? 41 : 47
        }), matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.62), sRear.cy - 0.015 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunch);
        haunch.updateMatrixWorld(true);
        blendSeamNormals(haunch, haunch.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.045 * S);
    }

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: 0.185 * S,
        craniumH: 0.195 * S,
        snoutW: 0.095 * S,
        snoutH: 0.098 * S,
        snoutDrop: 0.025 * S,
        browRidge: 0.045,
        cheekboneFlare: 0.06
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'ram_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.56,
        rMid: L.chestRy * 0.46,
        rTip: L.chestRy * 0.36,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-32, 38], y: [-48, 48], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitchRad, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('ram_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const muzzleBridge = makeMesh('ram_muzzle_patch', makeSmoothBlob(0.056 * S, {
        wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.02, scaleY: 0.86, scaleZ: 1.25, seed: 53
    }), matMuzzle);
    muzzleBridge.position.set(0, -0.022 * S, L.headLen * 0.64);
    headOffset.add(muzzleBridge);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matMuzzle, primary: matCoat, trim: matDark, nostril: matHoof
    }, {
        faceHost: headOffset,
        archetypeRole: 'equine_horse',
        pupilShape: 'horizontal',
        irisColor: pal.iris,
        hasArticulatedJaw: false
    });

    const hornBossPos = evalCreatureHeadPoint(headSpec, 0.22, 0, -0.012 * S);
    const hornBoss = makeMesh('ram_horn_boss', makeSmoothBlob(0.068 * S, {
        wSeg: 10, hSeg: 8, amp: 0.07, scaleX: 1.38, scaleY: 0.72, scaleZ: 0.88, seed: 61
    }), matHornDark);
    hornBoss.position.set(hornBossPos[0], hornBossPos[1] + 0.012 * S, hornBossPos[2]);
    headOffset.add(hornBoss);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rootPt = evalCreatureHeadPoint(headSpec, 0.22, sgn * 34, -0.015 * S);
        const span = L.hornSpan;
        const hornPts = [];
        const hornRadii = [];
        const segCount = 13;
        for (let i = 0; i <= segCount; i++) {
            const t = i / segCount;
            const theta = t * Math.PI * 1.52;
            const outFlare = (0.045 * S + span * (0.34 * Math.sin(t * Math.PI * 0.75) + 0.56 * Math.pow(t, 1.15)));
            const arcR = span * (0.48 + 0.14 * Math.sin(t * Math.PI));
            const px = rootPt[0] + sgn * outFlare;
            const py = rootPt[1] + Math.sin(theta + 0.45) * arcR * 0.92 + 0.03 * S * (1 - t);
            const pz = rootPt[2] + (Math.cos(theta + 0.45) - 0.90) * arcR * 0.88;
            hornPts.push([px, py, pz]);
            const rVal = L.rHornBase * Math.pow(1 - t * 0.76, 0.85) + L.rHornTip * t;
            hornRadii.push(rVal);
        }
        const hornMesh = markNamedPart(makeMesh(`ram_horn_${side}`, makeTaperedTube(hornPts, hornRadii, 20, 8, {
            profile: 'd_trim', normalHint: [sgn * 0.4, 0.85, 0.2], aspect: 1.16
        }), matHorn));
        headOffset.add(hornMesh);

        for (let rIdx = 1; rIdx <= 5; rIdx++) {
            const idx = rIdx * 2;
            const p0 = hornPts[idx - 1];
            const p1 = hornPts[idx];
            const p2 = hornPts[Math.min(segCount, idx + 1)];
            const ringR = hornRadii[idx] * 1.16;
            const ringGeo = makeTaperedTube([p0, p1, p2], [ringR * 0.86, ringR, ringR * 0.86], 4, 8, { profile: 'round' });
            headOffset.add(makeMesh(`ram_horn_ridge_${side}_${rIdx}`, ringGeo, matHornDark));
        }

        if (side === 'l') {
            const scarPt = hornPts[6];
            const scarChip = makeMesh('ram_horn_scar_l', makeRoundedBox(0.026 * S, 0.018 * S, 0.032 * S, 0.005 * S, 1, 2.2), matDark);
            scarChip.position.set(scarPt[0] + 0.014 * S, scarPt[1] + 0.012 * S, scarPt[2]);
            scarChip.rotation.set(0.35, 0.25, -0.45);
            headOffset.add(scarChip);

            if (woolTrimTier >= 2) {
                const bandGeo = makeTaperedTube([hornPts[7], hornPts[8], hornPts[9]], [hornRadii[7] * 1.18, hornRadii[8] * 1.20, hornRadii[9] * 1.18], 6, 10, { profile: 'round' });
                headOffset.add(makeMesh('ram_horn_band_l', bandGeo, matBrass));
            }
        }

        const earRoot = evalCreatureHeadPoint(headSpec, 0.14, sgn * 84, -0.010 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earRoot, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: sgn > 0 ? [-15, 35] : [-35, 15] }
        }));
        const earOffset = makeBoneOffset(earPivot, `ear_${side}_offset`, [-L.headPitchRad * 0.72, sgn * 0.24, sgn * -0.58], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`ram_ear_outer_${side}`, makeSmoothBlob(0.056 * S, {
            wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.45, scaleY: 0.42, scaleZ: 0.72, seed: sgn > 0 ? 71 : 73
        }), matCoat);
        earOuter.position.set(sgn * 0.055 * S, 0.008 * S, -0.008 * S);
        earOffset.add(earOuter);

        const earInner = makeMesh(`ram_ear_inner_${side}`, makeSmoothBlob(0.038 * S, {
            wSeg: 6, hSeg: 6, amp: 0.03, scaleX: 1.32, scaleY: 0.28, scaleZ: 0.56, seed: sgn > 0 ? 79 : 83
        }), matMuzzle);
        earInner.position.set(sgn * 0.056 * S, 0.003 * S, 0.006 * S);
        earOffset.add(earInner);
    }

    if (woolTrimTier >= 1) {
        for (let i = 0; i < 3; i++) {
            const uVal = 0.22 + i * 0.26;
            const info = neckRes.evalNeckSurfaceAt(uVal, Math.PI, 0.010 * S);
            const rTuft = (0.082 - i * 0.012) * S;
            const tuft = makeMesh(`ram_chest_ruff_${i + 1}`, makeSmoothBlob(rTuft, {
                wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.18, scaleY: 0.92, scaleZ: 1.05, seed: 90 + i
            }), matWool);
            tuft.position.set(...info.localPos);
            tuft.rotation.x = info.rotX;
            info.bone.add(tuft);
        }
    }

    if (woolTrimTier >= 2) {
        const beardPts = [
            [0, -0.045 * S, L.headLen * 0.42],
            [0, -0.105 * S, L.headLen * 0.48],
            [0, -0.155 * S, L.headLen * 0.44]
        ];
        const beard = makeMesh('ram_chin_beard', makeTaperedTube(beardPts, [0.032 * S, 0.038 * S, 0.012 * S], 8, 7, {
            profile: 'round'
        }), matWool);
        headOffset.add(beard);

        const fleeceSpecs = [
            { z: L.halfL * 0.48, ang: 0, r: 0.135 * S, sx: 1.35, sy: 0.68, sz: 1.15, seed: 101 },
            { z: L.halfL * 0.12, ang: 0.58, r: 0.115 * S, sx: 0.92, sy: 0.85, sz: 1.25, seed: 103 },
            { z: L.halfL * 0.12, ang: -0.58, r: 0.115 * S, sx: 0.92, sy: 0.85, sz: 1.25, seed: 107 },
            { z: -L.halfL * 0.30, ang: 0.54, r: 0.118 * S, sx: 0.95, sy: 0.82, sz: 1.18, seed: 109 },
            { z: -L.halfL * 0.30, ang: -0.54, r: 0.118 * S, sx: 0.95, sy: 0.82, sz: 1.18, seed: 113 }
        ];
        for (const [idx, fs] of fleeceSpecs.entries()) {
            const pt = torsoSpec.evalSurfaceAt(fs.z, fs.ang, -0.016 * S);
            const puff = makeMesh(`ram_fleece_mantle_${idx + 1}`, makeSmoothBlob(fs.r, {
                wSeg: 8, hSeg: 6, amp: 0.14, scaleX: fs.sx, scaleY: fs.sy, scaleZ: fs.sz, seed: fs.seed
            }), matWool);
            puff.position.set(...pt);
            puff.rotation.z = (rand() - 0.5) * 0.12;
            bodyPivot.add(puff);
        }
    }

    if (woolTrimTier >= 3) {
        const neckCollarPts = [];
        const cSegs = 12;
        for (let i = 0; i <= cSegs; i++) {
            const ang = (i / cSegs) * Math.PI * 2;
            const surf = neckRes.evalNeckSurfaceAt(0.32, ang, 0.014 * S);
            neckCollarPts.push(surf.localPos);
        }
        const collarAnchor = neckRes.evalNeckSurfaceAt(0.32, Math.PI, 0.016 * S);
        const collarStrap = makeMesh('ram_alpine_collar', makeTaperedTube(neckCollarPts, 0.022 * S, 16, 6, {
            profile: 'strap', aspect: 0.65, closed: true
        }), matLeather);
        collarAnchor.bone.add(collarStrap);

        const bellPivot = markNamedPart(mountPivotAtLocal('bell_pivot', collarAnchor.bone, [
            collarAnchor.localPos[0], collarAnchor.localPos[1] - 0.018 * S, collarAnchor.localPos[2] + 0.012 * S
        ], {
            role: 'bell_swing', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-30, 30], z: [-35, 35] }
        }));

        const bellProfile = [
            [0, 0.0],
            [L.rBell * 0.45, 0.0],
            [L.rBell * 0.56, -0.015 * S],
            [L.rBell * 0.82, -0.055 * S],
            [L.rBell * 1.0, -0.088 * S],
            [L.rBell * 0.72, -0.088 * S],
            [0, -0.072 * S]
        ];
        const bellBody = markNamedPart(makeMesh('ram_alpine_bell', makeLatheProfile(bellProfile, 12), matBrass));
        bellPivot.add(bellBody);

        const clapper = makeMesh('ram_bell_clapper', makeSmoothBlob(0.014 * S, { wSeg: 6, hSeg: 6, amp: 0.02 }), matDark);
        clapper.position.set(0, -0.086 * S, 0);
        bellPivot.add(clapper);

        const charmPos = neckRes.evalNeckSurfaceAt(0.32, Math.PI * 0.72, 0.026 * S);
        const runeCharm = makeMesh('ram_rune_charm', makeRoundedBox(0.032 * S, 0.044 * S, 0.018 * S, 0.008 * S, 1, 2.4), matGlow);
        runeCharm.position.set(...charmPos.localPos);
        runeCharm.rotation.set(0.18, 0.55, -0.22);
        charmPos.bone.add(runeCharm);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const ptFlank = torsoSpec.evalSurfaceAt(-L.halfL * 0.08, sgn * 1.15, -0.014 * S);
            const flankTuft = makeMesh(`ram_elder_flank_${side}`, makeSmoothBlob(0.105 * S, {
                wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 0.72, scaleY: 0.88, scaleZ: 1.35, seed: sgn > 0 ? 127 : 131
            }), matWool);
            flankTuft.position.set(...ptFlank);
            bodyPivot.add(flankTuft);
        }
    }

    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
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
        const totalDrop = (L.hipY + originY - 0.048 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.082 : 0.088) * S,
                rJoint: 0.052 * S,
                rEnd: 0.040 * S,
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

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', {
                primary: matDark, claw: matHoof
            }, { scale: S * 0.78 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            if (woolTrimTier >= 1) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.44,
                    clearance: 0.012 * S, flareTop: 0.014 * S, flareBot: 0.008 * S, radialSeg: 8
                });
                leg.lowerAttachFrame.add(makeMesh(`ram_leg_cuff_${prefix}${side}`, cuffGeo, matWool));
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matDark, {
        scale: S,
        style: 'terrestrial',
        name: 'ram_tail',
        points: [[0, 0, 0], [0, -0.045 * S, -0.085 * S], [0, -0.135 * S, -0.105 * S]],
        radii: [0.036 * S, 0.030 * S, 0.015 * S],
        boneCount: 2,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.032 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.13 * S, 0.03 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.04 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_ram_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addCollider({
        name: 'col_ram_head',
        type: 'sphere',
        parentNode: headPivot,
        center: [0, 0.02 * S, L.headLen * 0.34],
        radius: 0.21 * S,
        layer: 'creature'
    });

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
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}