// Asset: savanna_lion | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi savanna lion with 3-zone countershaded torso, layered sculpted mane, articulated jaw & digitigrade feline paws.
export const meta = {
    id: 'savanna_lion',
    name: 'Savanna Lion',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_predator', 'equippable_sockets'],
    sceneTags: ['lion', 'feline', 'savanna', 'wildlife', 'quadruped', 'predator'],
    region: ['savanna'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_savanna', options: ['golden_savanna', 'white_barbary', 'obsidian_mane'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.36, min: 1.18, max: 1.56, step: 0.06 },
        maneVolume: { type: 'number', group: 'proportion', default: 1.0, min: 0.72, max: 1.32, step: 0.10 },
        regaliaTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Savanna Alpha', values: { colorway: 'golden_savanna', accentColor: '', bodyLength: 1.36, maneVolume: 1.0, regaliaTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Lion', values: { colorway: 'golden_savanna', accentColor: '', bodyLength: 1.18, maneVolume: 0.72, regaliaTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Barbary Sovereign', values: { colorway: 'white_barbary', accentColor: '', bodyLength: 1.56, maneVolume: 1.32, regaliaTier: 2, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Ember Nightstalker', values: { colorway: 'obsidian_mane', accentColor: '#FF9E2C', bodyLength: 1.40, maneVolume: 1.12, regaliaTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild White Lion', values: { colorway: 'white_barbary', accentColor: '#00E5FF', bodyLength: 1.44, maneVolume: 0.82, regaliaTier: 0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['savanna_lioness', 'savanna_acacia_tree', 'savanna_pride_rock', 'tribal_spear'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, blendSeamNormals,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeCurvedPatch, makeSmoothBlob, makeRoundedBox, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_savanna', 'white_barbary', 'obsidian_mane'], 'golden_savanna');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.18, 1.56, 1.36);
    const maneVolume = clamp(options.maneVolume, 0.72, 1.32, 1.0);
    const regaliaTier = clampInt(options.regaliaTier, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, maneVolume, regaliaTier, nightMode, scale: S });

    const PALETTES = {
        golden_savanna: {
            coat: '#D49A4E', belly: '#F2DCAA', mane: '#7A431D', darkMane: '#472511',
            nose: '#3A231E', claw: '#ECE1C8', leather: '#5A3620', brass: '#D4A24C',
            mantle: '#8C2F39', iris: '#D88A1E', gem: '#FF9E2C'
        },
        white_barbary: {
            coat: '#E7DFCE', belly: '#FAF5E8', mane: '#C7B697', darkMane: '#8A7960',
            nose: '#4B3632', claw: '#F4EFE4', leather: '#5B402A', brass: '#E2B653',
            mantle: '#2F5E8E', iris: '#46A6D8', gem: '#00E5FF'
        },
        obsidian_mane: {
            coat: '#9E7442', belly: '#D6B889', mane: '#2D2624', darkMane: '#1B1717',
            nose: '#231A19', claw: '#E0D6C3', leather: '#38261E', brass: '#C89646',
            mantle: '#4A243B', iris: '#F09A24', gem: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_savanna;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.275 * S,
        chestRy: 0.295 * S,
        hipY: 0.70 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.02 * S,
        headLen: 0.41 * S,
        craniumW: 0.255 * S,
        craniumH: 0.245 * S,
        snoutW: 0.140 * S,
        snoutH: 0.128 * S,
        neckH: 0.24 * S,
        neckFwd: 0.28 * S,
        maneScale: maneVolume * S,
        regaliaTier
    });

    const matCoat = makeMat('mat_lion_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_lion_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.68, metalness: 0.01, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matMane = makeMat('mat_lion_mane', 'cloth_accent', {
        color: pal.mane, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matDarkMane = makeMat('mat_lion_dark_mane', 'secondary_trim', {
        color: pal.darkMane, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matNose = makeMat('mat_lion_nose', 'secondary_trim', {
        color: pal.nose, roughness: 0.38, metalness: 0.04
    });
    const matClaw = makeMat('mat_lion_claw', 'stone_mineral', {
        color: pal.claw, roughness: 0.42, metalness: 0.04, microKind: 'horn_bone'
    });
    const matGum = makeMat('mat_lion_gum', 'organic_skin', {
        color: '#6E3238', roughness: 0.48, metalness: 0.02
    });
    const matTongue = makeMat('mat_lion_tongue', 'organic_skin', {
        color: '#B85A66', roughness: 0.44, metalness: 0.02
    });
    const matLeather = makeMat('mat_lion_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_lion_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matMantle = makeMat('mat_lion_mantle', 'cloth_accent', {
        color: pal.mantle, roughness: 0.76, metalness: 0.03, microKind: 'cloth'
    });
    const matGem = makeMat('mat_lion_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('decal_lion_sun_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = pal.mantle;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang - 0.16) * rOuter * 0.42, cy + Math.sin(ang - 0.16) * rOuter * 0.42);
            ctx.lineTo(cx + Math.cos(ang) * rOuter * 0.78, cy + Math.sin(ang) * rOuter * 0.78);
            ctx.lineTo(cx + Math.cos(ang + 0.16) * rOuter * 0.42, cy + Math.sin(ang + 0.16) * rOuter * 0.42);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.28, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.32 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_savanna;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_lion_coat) matByName.mat_lion_coat.color.set(p.coat);
        if (matByName.mat_lion_belly) matByName.mat_lion_belly.color.set(p.belly);
        if (matByName.mat_lion_mane) matByName.mat_lion_mane.color.set(p.mane);
        if (matByName.mat_lion_dark_mane) matByName.mat_lion_dark_mane.color.set(p.darkMane);
        if (matByName.mat_lion_nose) matByName.mat_lion_nose.color.set(p.nose);
        if (matByName.mat_lion_leather) matByName.mat_lion_leather.color.set(p.leather);
        if (matByName.mat_lion_brass) matByName.mat_lion_brass.color.set(p.brass);
        if (matByName.mat_lion_mantle) matByName.mat_lion_mantle.color.set(p.mantle);
        if (matByName.mat_lion_gem) {
            matByName.mat_lion_gem.color.set(g);
            setDayEmissive(matByName.mat_lion_gem, g, 0.18);
            setNightEmissive(matByName.mat_lion_gem, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.90, 0.032 * S, {
        dorsalRidge: 0.03,
        sternalKeel: 0.14,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.04, flankTuck: 0.14, haunchFlare: 0.12 }
    });
    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const torsoMesh = markNamedPart(makeMesh('lion_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.42, L.len * 0.64, 0.014 * S, 1.85, 0.28, { segX: 6, segY: 3, oval: 0.85 });
    const bellyPatch = makeMesh('lion_belly_patch', bellyGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.012 * S, -0.02 * S);
    bellyPatch.rotation.set(Math.PI * 0.5, 0, 0);
    bodyPivot.add(bellyPatch);

    const chestBibGeo = makeSmoothBlob(0.16 * L.maneScale, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 1.18, scaleY: 1.28, scaleZ: 0.85, seed: 11 });
    const chestBib = makeMesh('lion_chest_mane_bib', chestBibGeo, matMane);
    const chestPt = torsoSpec.evalSurfaceAt(L.halfL * 0.74, Math.PI * 0.82, -0.015 * S);
    chestBib.position.set(0, chestPt[1] - 0.02 * S, chestPt[2] + 0.02 * S);
    chestBib.rotation.set(-0.28, 0, 0);
    bodyPivot.add(chestBib);

    const muscleMeshes = [];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.145 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 0.72, scaleY: 1.18, scaleZ: 1.22, seed: sgn > 0 ? 17 : 19 });
        const scap = makeMesh(`lion_scapula_${side}`, scapGeo, matCoat);
        scap.position.set(sgn * (sFront.rx * 0.76), sFront.cy + sFront.ry * 0.14, L.frontZ - 0.02 * S);
        scap.rotation.set(0.16, sgn * 0.12, -sgn * 0.14);
        bodyPivot.add(scap);
        muscleMeshes.push(scap);

        const haunchGeo = makeSmoothBlob(0.155 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0, scaleX: 0.74, scaleY: 1.22, scaleZ: 1.28, seed: sgn > 0 ? 23 : 29 });
        const haunch = makeMesh(`lion_haunch_${side}`, haunchGeo, matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.76), sRear.cy + sRear.ry * 0.08, L.rearZ + 0.01 * S);
        haunch.rotation.set(-0.18, -sgn * 0.10, -sgn * 0.10);
        bodyPivot.add(haunch);
        muscleMeshes.push(haunch);
    }
    bodyPivot.updateMatrixWorld(true);
    for (const m of muscleMeshes) {
        blendSeamNormals(m, m.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.075 * S);
    }

    const headSpec = {
        headProfile: 'feline',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.022 * S,
        browRidge: 0.022 * S,
        cheekboneFlare: 0.032 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'lion_neck', zNeck: L.halfL * 0.78,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.168 * S, rMid: 0.148 * S, rTip: 0.118 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    const neckManeAngles = [0, 38, -38, 82, -82, 128, -128, 180];
    for (const [idx, degAng] of neckManeAngles.entries()) {
        const angRad = (degAng * Math.PI) / 180;
        const uPos = degAng === 180 ? 0.32 : (Math.abs(degAng) <= 45 ? 0.42 : 0.36);
        const surf = neckRes.evalNeckSurfaceAt(uPos, angRad, -0.018 * S);
        const rLock = (degAng === 180 ? 0.115 : (Math.abs(degAng) <= 45 ? 0.105 : 0.098)) * L.maneScale;
        const lockGeo = makeSmoothBlob(rLock, {
            wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.6,
            scaleX: 0.88, scaleY: 0.92, scaleZ: 1.42, seed: 41 + idx * 7
        });
        const lockMat = (idx % 3 === 1 || degAng === 180) ? matDarkMane : matMane;
        const lock = makeMesh(`lion_neck_mane_${idx}`, lockGeo, lockMat);
        lock.position.set(...surf.localPos);
        lock.rotation.set(surf.rotX - 0.22 + (rand() - 0.5) * 0.08, -Math.sin(angRad) * 0.35, -angRad * 0.25);
        surf.bone.add(lock);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_rest_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('lion_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matCoat, trim: matDarkMane, horn: matClaw, nostril: matNose, gum: matGum, teeth: matClaw, tongue: matTongue },
        { faceHost: headOffset, archetypeRole: 'feline', irisColor: pal.iris, pupilShape: 'slit', hasArticulatedJaw: true, fangPairs: 2, browFierceness: 0.68 }
    );

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const muzzlePt = evalCreatureHeadPoint(headSpec, 0.78, sgn * 108, -0.008 * S);
        const muzzleGeo = makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, amp: 0.04, freq: 2.0, scaleX: 1.05, scaleY: 0.85, scaleZ: 1.15, seed: sgn > 0 ? 61 : 67 });
        const muzzlePad = makeMesh(`lion_muzzle_pad_${side}`, muzzleGeo, matBelly);
        muzzlePad.position.set(muzzlePt[0] * 0.78, muzzlePt[1] - 0.012 * S, muzzlePt[2] + 0.006 * S);
        headOffset.add(muzzlePad);

        const earPt = evalCreatureHeadPoint(headSpec, 0.28, sgn * 48, -0.012 * S);
        const earPivot = markNamedPart(mountPivotAtLocal(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-22, 22] }
        }));
        const earOuterGeo = makeSmoothBlob(0.056 * S, { wSeg: 8, hSeg: 6, amp: 0.04, freq: 2.0, scaleX: 0.96, scaleY: 1.08, scaleZ: 0.42, seed: sgn > 0 ? 71 : 73 });
        const earOuter = makeMesh(`lion_ear_outer_${side}`, earOuterGeo, matCoat);
        earOuter.position.set(sgn * 0.016 * S, 0.036 * S, 0);
        earOuter.rotation.set(-0.14, sgn * 0.34, -sgn * 0.24);
        earPivot.add(earOuter);

        const earInnerGeo = makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, amp: 0.03, freq: 2.0, scaleX: 0.90, scaleY: 1.0, scaleZ: 0.30, seed: sgn > 0 ? 79 : 83 });
        const earInner = makeMesh(`lion_ear_inner_${side}`, earInnerGeo, matDarkMane);
        earInner.position.set(sgn * 0.018 * S, 0.034 * S, 0.012 * S);
        earInner.rotation.set(-0.14, sgn * 0.34, -sgn * 0.24);
        earPivot.add(earInner);

        if (regaliaTier >= 1 && side === 'r') {
            const earRingGeo = makeTaperedTube(
                [[0, 0.022 * S, 0], [-0.018 * S, 0.012 * S, 0.014 * S], [-0.020 * S, -0.008 * S, 0.008 * S], [-0.006 * S, -0.014 * S, -0.008 * S]],
                0.006 * S, 8, 6, { closed: true }
            );
            const earRing = makeMesh('lion_ear_ring_r', earRingGeo, matBrass);
            earRing.position.set(-0.044 * S, 0.042 * S, 0.004 * S);
            earPivot.add(earRing);
        }
    }

    const headRuffAngles = [0, 32, -32, 66, -66, 102, -102, 138, -138, 180];
    for (const [idx, degAng] of headRuffAngles.entries()) {
        const pt = evalCreatureHeadPoint(headSpec, degAng === 0 ? 0.24 : 0.20, degAng, -0.012 * S);
        const rCrown = (degAng === 0 ? 0.092 : (Math.abs(degAng) >= 130 ? 0.096 : 0.088)) * L.maneScale;
        const ruffGeo = makeSmoothBlob(rCrown, {
            wSeg: 8, hSeg: 6, amp: 0.11, freq: 2.8,
            scaleX: 0.92, scaleY: 1.02, scaleZ: 1.38, seed: 101 + idx * 5
        });
        const ruffMat = idx % 3 === 0 ? matDarkMane : matMane;
        const ruff = makeMesh(`lion_head_mane_${idx}`, ruffGeo, ruffMat);
        const angRad = (degAng * Math.PI) / 180;
        ruff.position.set(pt[0] + Math.sin(angRad) * 0.032 * L.maneScale, pt[1] + Math.cos(angRad) * 0.028 * L.maneScale, pt[2] - 0.035 * S);
        ruff.rotation.set(-0.24 * Math.cos(angRad) + (rand() - 0.5) * 0.06, Math.sin(angRad) * 0.42, -angRad * 0.35);
        headOffset.add(ruff);
    }

    const forelockPt = evalCreatureHeadPoint(headSpec, 0.34, 18, 0.008 * S);
    const forelockGeo = makeSmoothBlob(0.062 * L.maneScale, {
        wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.6, scaleX: 0.82, scaleY: 0.68, scaleZ: 1.48, seed: 151
    });
    const forelock = makeMesh('lion_mane_forelock_asym', forelockGeo, matDarkMane);
    forelock.position.set(forelockPt[0] + 0.012 * S, forelockPt[1] + 0.018 * S, forelockPt[2] + 0.016 * S);
    forelock.rotation.set(0.32, -0.26, -0.22);
    headOffset.add(forelock);

    const chinHost = (faceRes && faceRes.jawHost) ? faceRes.jawHost : headOffset;
    const chinGeo = makeSmoothBlob(0.048 * L.maneScale, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.4, scaleX: 1.05, scaleY: 0.78, scaleZ: 1.25, seed: 163 });
    const chinBeard = makeMesh('lion_chin_tuft', chinGeo, matBelly);
    chinBeard.position.set(0, -0.052 * S, L.headLen * 0.36);
    chinHost.add(chinBeard);

    if (regaliaTier >= 1) {
        const braidPts = [
            [-0.145 * L.maneScale, -0.01 * S, 0.02 * S],
            [-0.175 * L.maneScale, -0.09 * S, 0.04 * S],
            [-0.162 * L.maneScale, -0.17 * S, 0.06 * S]
        ];
        const braidMesh = makeMesh('lion_mane_braid_r', makeTaperedTube(braidPts, [0.022 * S, 0.018 * S, 0.012 * S], 8, 6), matDarkMane);
        headOffset.add(braidMesh);
        const beadGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.032 * S, 0.010 * S, 1, 2.4);
        const braidBead = makeMesh('lion_braid_bead_r', beadGeo, matBrass);
        braidBead.position.set(-0.165 * L.maneScale, -0.145 * S, 0.055 * S);
        headOffset.add(braidBead);

        const collarAnchor = neckRes.evalNeckSurfaceAt(0.24, Math.PI, 0.014 * S);
        const amuletFrameGeo = makeRoundedBox(0.072 * S, 0.072 * S, 0.024 * S, 0.014 * S, 2, 2.4);
        const amuletFrame = makeMesh('lion_chest_amulet_frame', amuletFrameGeo, matBrass);
        amuletFrame.position.set(0, collarAnchor.localPos[1] - 0.028 * S, collarAnchor.localPos[2] + 0.036 * S);
        amuletFrame.rotation.set(0.32, 0, Math.PI * 0.25);
        collarAnchor.bone.add(amuletFrame);

        const amuletGemGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.02, freq: 2.0, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.68, seed: 173 });
        const amuletGem = makeMesh('lion_chest_amulet_gem', amuletGemGeo, matGem);
        amuletGem.position.set(0, collarAnchor.localPos[1] - 0.028 * S, collarAnchor.localPos[2] + 0.048 * S);
        amuletGem.rotation.set(0.32, 0, 0);
        collarAnchor.bone.add(amuletGem);
    }

    if (regaliaTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.18, tEnd: 0.72, clearance: 0.013 * S, spanAngleDeg: 68, thickness: 0.012 * S, crestHeight: 0.016 * S
        });
        headOffset.add(markNamedPart(makeMesh('lion_royal_chamfron', chamfronGeo, matBrass)));

        const browPt = evalCreatureHeadPoint(headSpec, 0.42, 0, 0.046 * S);
        const browGemGeo = makeRoundedBox(0.034 * S, 0.034 * S, 0.020 * S, 0.008 * S, 1, 2.4);
        const browGem = makeMesh('lion_crown_gem', browGemGeo, matGem);
        browGem.position.set(browPt[0], browPt[1], browPt[2]);
        browGem.rotation.set(-0.24, 0, Math.PI * 0.25);
        headOffset.add(browGem);

        const mantleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.20 * S, {
            spanAngleDeg: 108, thickness: 0.018 * S, clearance: 0.010 * S
        });
        const mantleMesh = markNamedPart(makeMesh('lion_royal_mantle', mantleGeo, matMantle));
        bodyPivot.add(mantleMesh);

        const trimGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.215 * S, L.saddleZ - 0.165 * S, {
            spanAngleDeg: 112, thickness: 0.022 * S, clearance: 0.012 * S
        });
        bodyPivot.add(makeMesh('lion_mantle_trim_rear', trimGeo, matBrass));

        mountSurfaceDecal('lion_mantle_crest_decal', mantleMesh, matCrestDecal, [0.16 * S, 0.16 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', parent: bodyPivot
        });
    }

    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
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
                rTop: (isFront ? 0.105 : 0.112) * S,
                rJoint: 0.068 * S,
                rEnd: 0.052 * S,
                chubbyFlare: 0.20,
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
                primary: matCoat, claw: matClaw, pad: matNose
            }, { scale: S * 1.06 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (isFront) {
                const elbowTuftGeo = makeSmoothBlob(0.042 * L.maneScale, {
                    wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.5, scaleX: 0.72, scaleY: 1.25, scaleZ: 0.95, seed: sgn > 0 ? 191 : 193
                });
                const elbowTuft = makeMesh(`lion_elbow_tuft_${side}`, elbowTuftGeo, matMane);
                elbowTuft.position.set(0, -0.02 * S, -0.042 * S);
                elbowTuft.rotation.set(0.28, 0, 0);
                leg.lowerAttachFrame.add(elbowTuft);

                if (regaliaTier >= 2) {
                    const cuffGeo = makeConformedLimbCuff(leg, {
                        segment: 'lower', yStartFrac: 0.24, yEndFrac: 0.76,
                        clearance: 0.012 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
                    });
                    const cuff = makeMesh(`lion_vambrace_${side}`, cuffGeo, matBrass);
                    cuff.position.set(0, 0, 0);
                    leg.lowerAttachFrame.add(cuff);
                }
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S, style: 'terrestrial', name: 'lion_tail',
        points: [
            [0, 0, 0],
            [0, -0.14 * S, -0.22 * S],
            [0, -0.24 * S, -0.46 * S],
            [0, -0.14 * S, -0.68 * S]
        ],
        radii: [0.036 * S, 0.028 * S, 0.022 * S, 0.018 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-28, 32], y: [-40, 40] }
        });
    }
    const tailTuftMainGeo = makeSmoothBlob(0.062 * L.maneScale, {
        wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.6, scaleX: 0.85, scaleY: 0.90, scaleZ: 1.55, seed: 211
    });
    const tailTuftMain = makeMesh('lion_tail_tuft_main', tailTuftMainGeo, matDarkMane);
    tailTuftMain.position.set(...tailRes.caudalAnchorLocal);
    tailTuftMain.rotation.set(0.28, 0, 0);
    tailRes.tipBone.add(tailTuftMain);

    const tailTuftTipGeo = makeSmoothBlob(0.036 * L.maneScale, {
        wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.8, scaleX: 0.72, scaleY: 0.78, scaleZ: 1.48, seed: 223
    });
    const tailTuftTip = makeMesh('lion_tail_tuft_tip', tailTuftTipGeo, matMane);
    tailTuftTip.position.set(tailRes.caudalAnchorLocal[0], tailRes.caudalAnchorLocal[1] + 0.018 * S, tailRes.caudalAnchorLocal[2] - 0.048 * L.maneScale);
    tailTuftTip.rotation.set(0.34, 0, 0);
    tailRes.tipBone.add(tailTuftTip);

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.028 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.62, L.headLen * 0.24], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthAnchor = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.05 * S, L.headLen * 0.80];
    addSocket('mouth_fx', chinHost, mouthAnchor, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_lion_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_lion_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    const avgLegLen = (frontLegLen + rearLegLen) * 0.5;
    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLegLen.toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}